# Solved sims -> outputs/sims: small files for the viewer and a results table.   pack.py repo geometry.json parts.json circuit_dir heat.npz emi.npz
import sys,os,re,json,csv,gzip,numpy as np,multiprocessing as mp,concurrent.futures as cf
repo,geo,partf,runs,hf,ef=sys.argv[1:7]; S=json.load(open(repo+'/source/sims/setup.json')); out=repo+'/outputs/sims'; T=S['type']['options']; N=S['count']['max']; os.makedirs(out+'/viewer',exist_ok=True); Q=S.get('emi',{}); LINES=240; TEST=Q.get('limit',{}).get('test_to',6000)      # MHz: how far up the law asks for a test. It depends on the board's fastest clock
class Pack:
    def __init__(s): s.b=[]; s.n=0
    def add(s,a,delta=()):                                  # delta: store differences along these axes, they squeeze far better
        a=np.asarray(a)
        for x in delta: a=np.diff(a.astype(np.int16),axis=x,prepend=0).astype(np.uint8)
        b=a.tobytes(); b+=b'\0'*(-len(b)%4); r=[s.n,a.size]; s.b.append(b); s.n+=len(b); return r
    def save(s,name,head): j=json.dumps(head,separators=(',',':'),ensure_ascii=False).encode(); j+=b' '*(-len(j)%4); b=gzip.compress(len(j).to_bytes(4,'little')+j+b''.join(s.b),9,mtime=0); open(f'{out}/viewer/{name}.bin','wb').write(b); return len(b)
P0=json.load(open(partf)); box=json.load(open(geo))['box']; size={p[0]:p for p in P0['parts']}; LIM=S.get('heat',{}).get('max_temp',{})
def limit(r):                                               # what a part can take: by its value, then its kind, then the cautious default
    return next((LIM[k] for k in (size[r][2],re.sub(r'\d.*','',r)) if k in LIM),LIM.get('*',85))
def one(t):
    table=[]; sizes={}
    for n in range(N+1):
        d=np.load(f'{runs}/{t}-{n}.npz'); table.append({'Connection':T[t]['name'],S['count']['label']:n,'Power in (W)':round(sum(json.loads(str(d['supply'])).values()),2),'Lost on the board (W)':round(float(sum(max(x,0) for x in d['P'])),2)})
    # ---- heat: the board's two faces and every part ----
    p=Pack(); cell,air=float(H['cell']),float(H['air']); refs=[str(x) for x in H['refs']]; hi=float(np.ceil(max(np.nanmax(H[k]) for k in H if ':' in k)/5)*5); cases=[]; on=H['on']; lim=[limit(r) for r in refs]
    for n in range(N+1):
        c={}
        for k in ('top','bottom'): g=H[f'{t}-{n}:{k}'].copy(); m=~np.isfinite(g); g[m]=np.nanmean(g); c[k]=p.add(np.round(np.clip(g/hi,0,1)*255).astype(np.uint8),(1,0))
        P=H[f'{t}-{n}:parts']; ok=np.isfinite(P); P=np.where(ok,P,0); c['parts']=p.add(np.round(P/hi*65535).astype(np.uint16)); j=int(P.argmax()); room=np.where(ok,np.array(lim)-P,1e9); i=int(room.argmin()); c.update(safe=int(np.floor(room[i])),first=refs[i]); cases.append(c)      # parts get hotter with the air, degree for degree
        table[n].update({'Hottest part':refs[j],'Hottest part (°C)':round(float(P[j])+air,1),'Hottest safe air (°C)':c['safe'],'First part to reach its limit':refs[i]})
    sizes['heat-'+t]=p.save('heat-'+t,dict(cell=cell,air=air,hi=hi,nx=int(on.shape[1]),ny=int(on.shape[0]),parts=refs,limit=lim,cases=cases))
    # ---- noise: a chart, how loud each part is in every band, and how much of each shape in SHAPES the field around the board holds. The viewer adds up whatever bands are asked for ----
    p=Pack(); F=E['f']; L=E['limit']; ed=E['bands']; NB=len(ed)-1; bn=np.clip(np.searchsorted(ed,F,'right')-1,0,NB-1); g=ed[0]*(ed[-1]/ed[0])**(np.arange(LINES+1)/LINES); mid=(g[1:]+g[:-1])/2; half=np.maximum((g[1:]-g[:-1])/2,.6e6); sl=[np.where((F>=a-b)&(F<=a+b))[0] for a,b in zip(mid,half)]; src=Q.get('sources',{}); step=F[1]-F[0]; who=np.zeros(len(F),int)      # each step of the chart is at least 1.2 MHz wide, so it follows the peaks and not the gaps between them
    for i,mhz in enumerate(src.values()): who[np.abs(F/(mhz*1e6)-np.round(F/(mhz*1e6)))*mhz*1e6<step*.4]=i+1
    names=[Q.get('others','Everything else'),*src]; levels=np.zeros((N+1,LINES),np.uint16); at=np.zeros((N+1,LINES),np.uint16); loud=np.zeros((N+1,NB,len(refs)),np.uint8); share=np.zeros((N+1,NB,len(names))); peak=np.zeros((N+1,NB,E[f'{t}-0:peak'].shape[1]),np.uint16)
    for n in range(N+1):
        v=20*np.log10(E[f'{t}-{n}:level']+1e-9); faces=E[f'{t}-{n}:faces'].astype(np.float32); ny,nx=faces.shape[2:]; k=[q[v[q].argmax()] for q in sl]; at[n]=k; levels[n]=np.round(np.clip((v[k]-YR[0])/(YR[1]-YR[0]),0,1)*65535); peak[n]=E[f'{t}-{n}:peak']; share[n]=np.array([np.bincount(bn,10**(v/10)*(who==w),NB) for w in range(len(names))]).T
        for a,r in enumerate(refs):                         # a chip shows the loudest thing under it. A big connector's housing makes no noise itself
            z=size[r]; x0,y0,x1,y1=[int(round(w)) for w in (z[4]-box[0],z[5]-box[1],z[6]-box[0],z[7]-box[1])]; g_=faces[:,1 if z[8]<-.05 else 0,max(0,y0):max(y0+1,y1),max(0,x0):max(x0+1,x1)].reshape(NB,-1)
            if g_.size: loud[n,:,a]=np.round(np.clip(np.percentile(g_,90 if g_.shape[1]<300 else 10,axis=1)+20,0,170)*1.5)
        d=np.where(F<=TEST*1e6,v-L,-1e9); i=int(d.argmax()); table[n].update({'Noise closest to the limit (MHz)':round(float(F[i])/1e6,1),'Noise there (dBµV/m at 3 m)':round(float(v[i]),1),'Under the limit (dB)':round(float(-d[i]),1)})
    ends=np.searchsorted(F,ed); first=np.array([np.where(bn==b)[0][0] for b in range(NB)]); W=MIX[t]; wt=20*np.log10(np.maximum(W,1e-30))/2
    sizes['emi-'+t]=p.save('emi-'+t,dict(near=float(E['near_mm']),edges=[round(float(x)/1e6,3) for x in ed],f0=float(F[0])/1e6,df=float(step)/1e6,limit=Q['limit']['steps'],test=TEST,sources=names,parts=refs,lines=LINES,y=YR,first=first.tolist(),tile=int(E['tile']),tiles=[int(x) for x in E['tiles']],top=round(TOPP,1),lift=[round(float(x),1) for x in LIFT],
        level=p.add(levels),at=p.add(at),loud=p.add(loud.transpose(2,1,0),(2,1)),peak=p.add(peak),share=[[[float(f'{x:.3g}') for x in b] for b in a] for a in share],mix=p.add(np.round(np.clip((wt+100)*200,0,65535)).astype(np.uint16))))
    return table,sizes
def shapes(X,some,k=36):                                     # every field, for every setting and band, as a sum of k shapes: X = V @ W, nothing negative. Fitted so that errors are even in dB. Found on a quarter of the points and some of the settings, then stretched to all
    m=X.max(0); X=np.maximum((X/m).astype(np.float32),1e-7); q=X[::4]; Y=np.ascontiguousarray(q[:,some]); u=Y/np.linalg.norm(Y,axis=0); pick=[int(Y.sum(0).argmax())]; far_=1-u.T@u[:,pick[0]]
    while len(pick)<k: pick.append(int(far_.argmax())); far_=np.minimum(far_,1-u.T@u[:,pick[-1]])
    def fit(X,V,W,rounds,v=True,w=True):
        P=np.empty_like(X); A=np.empty_like(X)
        for _ in range(rounds):
            for do,side in ((w,0),(v,1)):
                if not do: continue
                np.matmul(V,W,out=P); np.reciprocal(P,out=P); np.multiply(P,P,out=A); np.multiply(A,X,out=A)
                if side: V*=np.sqrt((A@W.T)/(P@W.T))
                else: W*=np.sqrt((V.T@A)/(V.T@P))
        return V,W
    start=lambda n:np.full((k,n),1/k,np.float32); V,W=fit(Y,Y[:,pick]+1e-6,start(Y.shape[1]),160); full=np.ascontiguousarray(X[:,some]); V,_=fit(full,np.repeat(V,4,0)[:len(X)],W,30,w=False); _,W=fit(q,V[::4],start(X.shape[1]),60,v=False); s=V.max(0)
    e=10*np.log10((V[1::4]@W)/X[1::4]); h=X[1::4]>1e-4; return V/s,(W*s[:,None])*m,np.median(abs(e[h])),np.percentile(abs(e[h]),95)      # checked on points it was not found on
if __name__=='__main__':
    H,E=[dict(np.load(f)) for f in (hf,ef)]; pk=20*np.log10(max(E[k].max() for k in E if k.endswith(':level'))); YR=[0,int(max(60,np.ceil((pk+3)/10)*10))]; NB=len(E['bands'])-1; cases=[(t,n) for t in T for n in range(N+1)]      # one scale for every setting, so they can be compared
    mid=np.sqrt(E['bands'][1:]*E['bands'][:-1]); sp=np.stack([E[f'{t}-{n}:space'] for t,n in cases]).astype(np.float32); nz,ny,nx=sp.shape[2:]; V,W,e50,e95=shapes(10**(sp.reshape(len(cases)*NB,-1).T/10),[i*NB+b for i,(_,n) in enumerate(cases) if n in (0,1,(N+1)//2,N) for b in range(NB)]); K=V.shape[1]; W=W.reshape(K,len(cases),NB); MIX={t:np.stack([W[:,cases.index((t,n))] for n in range(N+1)]).transpose(0,2,1) for t in T}
    # how loud a spot counts, per band: the field there, plus how well that band gets from the board to the test distance. So the colours and the chart agree
    bn=np.clip(np.searchsorted(E['bands'],E['f'],'right')-1,0,NB-1); far_=20*np.log10(np.array([[E[f'{t}-{n}:level'][bn==b].max() for b in range(NB)] for t,n in cases])+1e-9); fc=np.stack([E[f'{t}-{n}:faces'] for t,n in cases]).astype(np.float32); near_=np.percentile(fc.reshape(len(cases),NB,-1),99,axis=2); g=np.median(far_-near_,0); LIFT=np.convolve(np.pad(g,1,'edge'),[.25,.5,.25],'valid')
    loud_=10*np.log10((10**((sp+LIFT[None,:,None,None,None])/10)).sum(1)); TOPS=float(np.percentile(loud_,99.9)); rim=np.concatenate([loud_[:,:,0].ravel(),loud_[:,:,-1].ravel(),loud_[:,:,:,0].ravel(),loud_[:,:,:,-1].ravel(),loud_[:,0].ravel(),loud_[:,-1].ravel()]); SPAN=float(np.clip((TOPS-rim.max())*1.2,30,60)); TOPP=float((np.percentile(fc.reshape(len(cases),NB,-1),99.9,axis=2)+LIFT).max()); print(f'shells: {SPAN:.0f} dB, top {TOPS:.0f}, at the edge of the box {rim.max():.0f}; lift {LIFT[::5].round(0)}')
    D=90; q=np.round(np.clip(1+10*np.log10(np.maximum(V,1e-12))/D,0,1)*255).astype(np.uint8).T.reshape(K,nz,ny,nx); z=E['heights']; dn=int((z<0).sum()); p=Pack()
    size_=p.save('emi',dict(vox=dict(nx=nx,ny=ny,down=dn,up=nz-dn,d=float(E['step']),x0=float(E['origin'][0]),y0=float(E['origin'][1]),near=float(E['near_mm'])),shapes=K,decibels=D,top=round(TOPS,1),span=round(SPAN,1),vol=[p.add(a,(2,1)) for a in q])); print(f'{K} shapes hold every field to {e50:.1f} dB (95 % within {e95:.1f} dB)')
    with mp.get_context('fork').Pool(min(len(T),8)) as e: R=e.map(one,T)
    table=[r for a,_ in R for r in a]; sizes={'emi':size_,**{k:v for _,b in R for k,v in b.items()}}
    with open(out+'/results.csv','w',newline='') as f: w=csv.DictWriter(f,list(table[-1])); w.writeheader(); w.writerows(table)
    print(', '.join(f'{k} {v/1024:.0f} KB' for k,v in sizes.items()),'| total',sum(sizes.values())//1024,'KB')
