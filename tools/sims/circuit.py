# The whole schematic as one SPICE circuit, solved for every setting.   circuit.py repo net.xml geometry.json out_dir [type:count ...]
import sys,os,re,json,collections,multiprocessing as mp,subprocess as sp,concurrent.futures as cf,xml.etree.ElementTree as ET
import numpy as np
repo,netfile,geo,out=sys.argv[1:5]; only=sys.argv[5:]; S=json.load(open(repo+'/source/sims/setup.json')); lib=open(repo+'/source/sims/parts.lib').read(); C=S['circuit']; os.makedirs(out,exist_ok=True)
BAND=(30e6,6e9); NB=46; STEP=float(os.environ.get('STEP',.0997123)); KEEP=os.environ.get('RAW'); MP=mp.get_context('fork'); DESK=MP.Semaphore(8)      # Hz: what the EMI sim needs, in this many bands. STEP in ns: .4 is four times faster and fine below 400 MHz. An odd number, so that steps never end right beside a clock edge: the solver cannot take the sliver in between. RAW = a folder: keep the waveforms there, or read them if they are there already
NG=os.environ.get('NGSPICE','ngspice'); GROUND=S.get('ground','GND')

# ---- the netlist ----
root=ET.parse(netfile).getroot(); comp={}; pins=collections.defaultdict(dict); full=[]
for c in root.find('components'): comp[c.get('ref')]=dict(value=c.findtext('value') or '',part=(c.find('libsource').get('part') if c.find('libsource') is not None else ''),foot=c.findtext('footprint') or '',dnp=any(p.get('name')=='dnp' for p in c.findall('property')))
for n in root.find('nets'):
    full.append(n.get('name'))
    for p in n: pins[p.get('ref')][p.get('pin')]=n.get('name')
short={}
for n in full: short.setdefault(n.split('/')[-1],[]).append(n)
def net(k):                                                  # a net by its full name or the end of it
    if k in short and len(short[k])==1: return short[k][0]
    if k in full: return k
    m=[n for n in full if n.endswith('/'+k)]
    if len(m)==1: return m[0]
    raise SystemExit(f'net {k}: {m or "not in the schematic"}')
node={}; used=set()
for n in full:
    s=n.split('/')[-1]; s=n if len(short[s])>1 else s; s=re.sub(r'^Net-\((.*)\)$',r'\1',s); s=re.sub(r'(?<=\w)\+(?=_|$)','_p',s); s=re.sub(r'(?<=\w)-(?=_|$)','_n',s); s=re.sub(r'^\+','v',s); s=re.sub(r'\W+','_',s).strip('_').lower(); s='0' if n==GROUND else s
    assert s not in used,s; used.add(s); node[n]=s
subs={m[1].upper():m[2].split() for m in re.finditer(r'(?im)^\.subckt\s+(\S+)\s+(.*)$',lib)}
for k,v in subs.items(): subs[k]=[p for p in v if '=' not in p]
num=lambda v:(lambda m:float(m[1] or 0)*{'':1,'p':1e-12,'n':1e-9,'u':1e-6,'m':1e-3,'k':1e3,'M':1e6}[m[2]] if m else None)(re.match(r'^([\d.]+)\s*(p|n|u|m|k|M|)',v.replace('µ','u')))

# ---- supply rails: the copper between two parts is a small coil, so fast current comes from the nearest capacitors ----
GEO=json.load(open(geo)); spot={}; poured={f[0] for f in GEO['fills']}; local={}; rails=[]
for p in GEO['pads']: spot.setdefault((p[0],p[2]),[]).append(p[3:5])
for n in full:
    on={r for r,P in pins.items() if n in P.values() and (r,n) in spot}
    if n==GROUND or sum(r[0]=='C' and r[1:].isdigit() and GROUND in pins[r].values() for r in on)<3: continue
    on=sorted(on,key=lambda r:(r[0]!='J',r)); X=np.array([np.mean(spot[r,n],0) for r in on]); D=np.hypot(*(X[:,None]-X[None]).transpose(2,0,1)); best=D[0].copy(); via=np.zeros(len(on),int); todo=set(range(1,len(on))); b=node[n]; local[on[0],n]=b      # the shortest tree that joins them all, from the connector outwards
    while todo:
        i=min(todo,key=lambda i:best[i]); todo.remove(i); local[on[i],n]=f'{b}_at_{on[i]}'.lower(); a=local[on[via[i]],n]; k=f'{b}_{on[i]}'.lower(); rails.append((n,local[on[i],n])); h=max(best[i],1)*(.08 if n in poured else .4)
        body_=f'Lw{k} {a} {local[on[i],n]} {h:.3g}n\nRw{k} {a} {local[on[i],n]} {max(1,h):.3g}'; rails[-1]+=(body_,); 
        for j in todo:
            if D[i,j]<best[j]: best[j]=D[i,j]; via[j]=i
at=lambda ref,n:local.get((ref,n),node[n])

# ---- parts that are the same in every run. Every pin has an ammeter: that is where power and field currents come from ----
body=[x[2] for x in rails]; meters=[]; left=[]; have=set()
def meter(ref,pin,n): m=f'{ref}_{pin}'.lower(); body.append(f'V{m} {at(ref,n)} {m}_ 0'); meters.append((ref,pin,n,m)); return m+'_'
for ref,c in sorted(comp.items(),key=lambda x:(re.sub(r'\d','',x[0]),int(re.sub(r'\D','',x[0]) or 0))):
    if c['dnp'] or not pins[ref]: continue
    P=pins[ref]; k=next((x.upper() for x in (c['value'],c['part']) if x.upper() in subs),None); kind=re.sub(r'\d.*','',ref); v=num(c['value'])
    if k: 
        a=[]
        for p in subs[k]: a.append(meter(ref,p,P[p]) if p in P else f'nc_{ref}_{p}'.lower())
        body.append(f'X{ref} {" ".join(a)} {k}')
    elif kind in 'RCL' and v and len(P)==2:
        a,b=meter(ref,'1',P['1']),at(ref,P['2']); r=ref.lower()
        body.append({'R':f'R{r} {a} {b} {v:g}','C':f'C{r} {a} {r}_e {v:g}\nL{r} {r}_e {r}_f {8 if "Elec" in c["foot"] else 1}n\nR{r} {r}_f {b} {.3 if v>5e-5 else .005}','L':f'L{r} {a} {r}_e {v:g}\nR{r} {r}_e {b} 0.04'}[kind])
    else: left.append(ref); continue
    have.add(ref)
chip={}                                                     # which unmodelled chip pin feeds a net from outside
for ref in left:
    if ref[0]=='U':
        for p,n in pins[ref].items(): chip.setdefault(n,(ref,p))
touch={n for _,_,n,_ in meters}|{pins[r]['2'] for r in have if r[0] in 'RCL' and len(pins[r])==2 and '2' in pins[r]}

def bits(rate,win,settle,seed):                             # random data that repeats once per window, so its spectrum is exact
    n=round(rate*win); b=win/n; q=np.random.default_rng(seed).integers(0,2,n); k0=-int(np.ceil(settle/b))-1; v=int(q[k0%n]); o=[f'0 {v}']
    for k in range(k0,n+1):
        t=settle+(k+.35)*b; w=int(q[k%n])
        if t>0 and w!=v: o+=[f'{t*1e9:.2f}n {v}',f'{t*1e9+2:.2f}n {w}']
        elif t<=0: o=[f'0 {w}']
        v=w
    return 'PWL('+' '.join(o)+')'
def drives(t,n):
    D=dict(C.get('always',{})); o=S['type']['options'][t]
    if n: D.update(C.get('power',{}).get(o.get('power'),{}))
    for i in range(1,n+1):
        def put(d):
            for k,v in d.items():
                k=k.replace('{power}','{'+o.get('power','')+'}'); k=re.sub(r'\{(\w+)\}',lambda m:str(i) if m[1]=='n' else C['lists'][m[1]][i-1],k); D[k]=v
        put(C.get('active',{})); [put(C['send'][str(p)]) for p in o.get('send',[])]; [put(C['receive'][str(p)]) for p in o.get('receive',[])]; put(o.get('drive',{}))
    return D
def deck(t,n,step):
    o=S['type']['options'][t]; settle=1e-6; win=C.get('window_ns',10000)*1e-9; T=settle+win; L=[f'* {S.get("name","board")}: {o["name"]}, {n} in use',lib,'\n* ---- the board, from the KiCad netlist ----',*body,'\n* ---- supplies and settings ----']; fed=[]
    ext={}
    def outside(k): 
        try: return net(k)
        except SystemExit:
            if re.search(r'^ENC_|^X_',k): ext[k]=k.lower(); return None
            raise
    for k,v in C['supplies'].items(): b=node[net(k)]; L+=[f'Vs_{b} s_{b} 0 {v}',f'Rs_{b} s_{b} c_{b} 0.02',f'Ls_{b} c_{b} {b} 50n']              # through the connector
    for k,v in drives(t,n).items():
        a=outside(k); b=node[a] if a else ext[k]; w=None
        if isinstance(v,str) and v.split()[0] in('clock','data'):
            kind,rate=v.split(); f=round(num(rate)*win)/win; w=f'PULSE(0 3.3 {.25/f*1e9:.1f}n 2n 2n {.5/f*1e9-2:.2f}n {1e9/f:.3f}n)' if kind=='clock' else bits(f,win,settle,[ord(x) for x in b])
        if isinstance(v,str) and w is None: src=net(v); L.append(f'Rd_{b} d_{b} {b} 45\nVd_{b} {node[src]} d_{b} 0'); fed.append((a,b,src)); continue
        L.append(f'Vd_{b} d_{b} 0 {w or v}\nRd_{b} d_{b} {b} 25'); 
        if a: fed.append((a,b,None))
    L.append('\n* ---- what is plugged in ----')
    for i in range(1,n+1):
        for j,x in enumerate(o.get('load',[])):
            w=x.replace('{n}',str(i)).split(); a=[]
            for q in w[1:]:
                if '=' in q: a.append(q)
                else: m=outside(q); a.append(node[m] if m else ext[q])
            L.append(f'Xp{i}_{j} {" ".join(q for q in a if "=" not in q)} {w[0]} {" ".join(q for q in a if "=" in q)}')
    V=[node[x] for x in full if x in touch and node[x]!='0']; G={node[net(k)]:v for k,v in {**C['supplies'],**C.get('guess',{})}.items()}; G.update({b:(v if isinstance(v,(int,float)) else 0) for k,v in drives(t,n).items() if not k.startswith('ENC_') for b in [node[net(k)]] if not isinstance(v,str) or v[0]!='+'})
    L.append('.nodeset '+' '.join(f'v({b})={v}' for b,v in G.items())+' '+' '.join(f'v({m[3]}_)={G[node[m[2]]]}' for m in meters if node[m[2]] in G)+' '+' '.join(f'v({q})={G[node[n]]}' for n,q,_ in rails if node[n] in G))
    L+=[f'\n.options rshunt=1e9 {os.environ.get("TOL","reltol=5e-3 abstol=1e-6 vntol=1e-3 trtol=20")} method=gear itl1=2000 itl4=60','.save '+' '.join(f'v({v})' for v in V)+' '+' '.join(f'i(v{m[3]})' for m in meters)+' '+' '.join(f'i(vd_{b})' for _,b,_ in fed)+' '+' '.join(f'i(vs_{node[net(k)]})' for k in C['supplies']),f'.tran 1n {T*1e9:.1f}n {settle*1e9:.0f}n {step:.7f}n','.end']
    return '\n'.join(L),fed,settle,win
def split(I,fr):                                            # a setting's pin currents as a mix of a few patterns: I = U @ C. Every band counts the same, so the quiet ones are kept too
    ed=np.geomspace(*BAND,NB+1); bn=np.clip(np.searchsorted(ed,fr,'right')-1,0,NB-1); e=np.array([(abs(I[:,bn==b])**2).sum() for b in range(NB)])+1e-30; G=np.zeros((len(I),)*2)
    for b in range(NB): x=I[:,bn==b]; x=np.c_[x.real,x.imag]; G+=(x@x.T)/e[b]
    w,U=np.linalg.eigh(G); U=U[:,::-1][:,:256].astype(np.float32); C_=np.empty((U.shape[1],I.shape[1]),np.complex64); u=np.ascontiguousarray(U.T); C_.real=u@I.real.copy(); C_.imag=u@I.imag.copy(); p=abs(C_)**2
    miss=1-np.cumsum(np.array([p[:,bn==b].sum(1) for b in range(NB)]),1)/e[:,None]; m=int(np.argmax(np.r_[miss.max(0)<.02**2,True]))+1; m=min(m,U.shape[1]); return U[:,:m],C_[:m],np.sqrt(max(miss[:,m-1].max(),0))
def raw(f):
    m=np.memmap(f,np.uint8,'r'); h=bytes(m[:1<<20]); i=h.index(b'Binary:\n'); h=h[:i].decode(); nv=int(re.search(r'No\. Variables:\s*(\d+)',h)[1]); names=[l.split()[1].lower() for l in h[h.index('Variables:\n',h.index('No. Points'))+11:].strip().splitlines()]; d=m[i+8:]; n=len(d)//(8*nv); d=np.array(d[:n*8*nv].view('<f8').reshape(n,nv),np.float64).T; return names,d[:,np.r_[True,np.diff(d[0])>0]]

def run(job):
    t,n=job; tag=f'{t}-{n}'; f=f'{out}/{tag}'; w=f'{KEEP}/{tag}.raw' if KEEP else f+'.raw'; have_=KEEP and os.path.exists(w)
    for step in (STEP,STEP*.9371,STEP*.8713):                   # now and then the solver trips over one exact moment. Slightly other steps walk past it
        text,fed,settle,win=deck(t,n,step); open(f+'.cir','w').write(text)
        if have_: break
        p=sp.run([NG,'-b','-r',w+'_',f+'.cir'],stdin=sp.DEVNULL,capture_output=True,text=True,timeout=float(os.environ.get('LIMIT',14400)),env={**os.environ,'OMP_NUM_THREADS':'1'}); log=p.stdout+p.stderr; open(f+'.log','w').write(log)
        if not p.returncode and 'aborted' not in log: os.rename(w+'_',w); break
        print(f'{tag}: step {step:g} ns failed: {(re.findall("Timestep too small.*",log) or [log[-300:]])[0]}',flush=True)
    else: raise RuntimeError(f'{tag}: ngspice failed')
    with DESK: r=read(tag,f,w,fed,settle,win)
    if not KEEP: os.remove(w)
    return r
metered={r+'.'+p for r,p,_,_ in meters}
def read(tag,f,w,fed,settle,win):
    names,d=raw(w); t0=d[0]; step=float(np.median(np.diff(t0))); ix={k:i for i,k in enumerate(names)}; NS=1<<18; g=settle+np.arange(NS)*win/NS; fr=np.arange(NS//2+1)/win; keep=(fr>=BAND[0])&(fr<=BAND[1]); fix=np.sqrt(2)/NS/np.sinc(np.minimum(fr[keep]*step,.6))**2      # straight lines between the solver's steps lose some of the top end: put it back
    if t0[-1]<settle+win*.98: raise RuntimeError(f'{tag}: stopped at {t0[-1]*1e6:.2f} us')
    I={}; mean=lambda k:np.trapezoid(d[ix[k]],t0)/(t0[-1]-t0[0])
    def wave(i): x=np.interp(g,t0,i); e=np.interp(settle+win,t0,i)-x[0]; return (np.fft.rfft(x-e*np.arange(NS)/NS)[keep]*fix).astype(np.complex64)      # each line of the spectrum, RMS amps. A slow drift over the window is taken out first
    P=collections.defaultdict(float); integ=lambda a,b:np.trapezoid(a*b,t0)/(t0[-1]-t0[0]); vv=lambda x:d[ix[f'v({node[x]})']] if node[x]!='0' else 0*t0
    for ref,pin,x,m in meters:
        i=d[ix[f'i(v{m})']]; P[ref]+=integ(i,vv(x)); I[ref+'.'+pin]=wave(i)
        if ref[0] in 'RCL' and not ref[1:2].isalpha() and comp[ref]['value'] and len(pins[ref])==2 and '2' in pins[ref] and ref+'.2' not in metered: I[ref+'.2']=-I[ref+'.1']; r0={'C':.3 if num(comp[ref]['value'])>5e-5 else .005,'L':.04}.get(ref[0]); P[ref]=integ(i,i)*r0 if r0 else integ(i,vv(x)-vv(pins[ref]['2']))   # coils and capacitors only heat through their resistance
       
    for a,b,src in fed:                                        # a chip output that was set from outside: put its current on that chip's pin
        i=d[ix[f'i(vd_{b})']]
        if a in chip: r,p=chip[a]; k=r+'.'+p; I[k]=I.get(k,0)+(wave(i) if src is None else -wave(i))
    supply={k:-mean(f'i(vs_{node[net(k)]})')*v for k,v in C['supplies'].items()}
    volts={x:float(np.trapezoid(d[ix[f'v({node[x]})']],t0)/(t0[-1]-t0[0])) for x in full if x in touch and node[x]!='0'}
    pin=list(I); U,C_,_=split(np.array(list(I.values())),fr[keep]); np.savez(f+'.npz',f=fr[keep],pins=pin,U=U,C=C_,nets=list(volts),V=list(volts.values()),parts=list(P),P=np.array(list(P.values())),supply=json.dumps(supply))
    return tag,supply,sum(P.values()),max(P,key=P.get),max(P.values()),len(t0)
jobs=[(t,n) for t in S['type']['options'] for n in range(S['count']['max']+1)]
if only: jobs=[(x.split(':')[0],int(x.split(':')[1])) for x in only]
print(len(have),'parts simulated,',len(left),'left out:',' '.join(sorted(left)))
with cf.ProcessPoolExecutor(min(len(jobs),max(1,(os.cpu_count() or 4)*3//4)),mp_context=MP) as e:
    for f in cf.as_completed([e.submit(run,j) for j in jobs]):
        t,s,p,m,mp,k=f.result(); print(f'{t:9} in {sum(s.values()):6.2f} W {({a:round(float(b),2) for a,b in s.items()})} on board {p:.2f} W, most {m} {mp:.3f} W, {k} steps',flush=True)
