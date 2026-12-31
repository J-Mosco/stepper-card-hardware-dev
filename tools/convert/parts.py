# every part: name, value and the box it fills. usage: parts.py board.kicad_pcb parts.glb parts.csv out.json
import re,json,struct,csv,sys,numpy as np
def sexp(t):
    st=[[]]
    for m in re.finditer(r'"((?:[^"\\]|\\.)*)"|([()])|([^\s()"]+)',t):
        if m[2]=='(': st.append([])
        elif m[2]==')': x=st.pop(); st[-1].append(x)
        else: st[-1].append(m[1] if m[1] is not None else m[3])
    return st[0][0]
def get(x,k): return next((c for c in x if isinstance(c,list) and c and c[0]==k),None)
def boxes(path):
    d=open(path,'rb').read(); n=struct.unpack('<I',d[12:16])[0]; j=json.loads(d[20:20+n]); N=j['nodes']
    def loc(x):
        if 'matrix' in x: return np.array(x['matrix']).reshape(4,4).T
        M=np.eye(4); a,b,c,w=x.get('rotation',[0,0,0,1]); R=np.array([[1-2*(b*b+c*c),2*(a*b-c*w),2*(a*c+b*w)],[2*(a*b+c*w),1-2*(a*a+c*c),2*(b*c-a*w)],[2*(a*c-b*w),2*(b*c+a*w),1-2*(a*a+b*b)]])
        M[:3,:3]=R*np.array(x.get('scale',[1]*3)); M[:3,3]=x.get('translation',[0]*3); return M
    B={}; st=[(r,np.eye(4),None) for r in j['scenes'][0]['nodes']]
    while st:
        i,P,ref=st.pop(); x=N[i]; M=P@loc(x); nm=x.get('name') or ''
        if not ref and re.fullmatch(r'(U|J|CN|SW|K|C|R|D|L|Q|T|X|Y|F|FB|JP|LED|RN|RP|M)\d+[A-Z]?',nm): ref=nm
        st+=[(c,M,ref) for c in x.get('children',[])]
        if ref and 'mesh' in x:
            for p in j['meshes'][x['mesh']]['primitives']:
                a=j['accessors'][p['attributes']['POSITION']]; lo,hi=a['min'],a['max']
                C=np.array([[ (lo,hi)[k&1][0],(lo,hi)[k>>1&1][1],(lo,hi)[k>>2&1][2]] for k in range(8)])@M[:3,:3].T+M[:3,3]
                o=B.setdefault(ref,[C.min(0),C.max(0),nm]); o[0]=np.minimum(o[0],C.min(0)); o[1]=np.maximum(o[1],C.max(0))
    # STEP is z up, y away. The page is y up, z toward the viewer.
    return {k:([round(1000*float(q),2) for q in (a[0],a[2],-b[1])],[round(1000*float(q),2) for q in (b[0],b[2],-a[1])]) for k,(a,b,_) in B.items()}
CHIP=[('STM32','Microcontroller'),('LCMXO2','FPGA'),('THVD1420','RS-485'),('SP491','RS-485'),('74HC595','Shift register'),('74HC165','Shift register'),('74HCS596','Shift register'),('TPS274160','Power switch'),('TPS272','Power switch'),('LMR51420','Buck converter'),('TPS54202','Buck converter'),('HT7533','3.3 V regulator'),('74ACT125','Buffer'),('74LVC125','Buffer'),('74LVC1G126','Buffer'),('74LVC1G3157','Analog switch'),('1T45','Level shifter'),('INA18','Current sensor'),('D1213','ESD protection'),('TVS','Surge protection'),('EL3H7','Optocoupler'),('ISO1228','Isolated inputs'),('DRV8844','Motor driver'),('CA-IS','Isolator'),('ULN2803','Relay driver'),('74AHC1G14','Inverter'),('LMV331','Comparator')]
def kind(ref,v,fp):
    p=re.match(r'[A-Z]+',ref); p=p[0] if p else ''
    if p in('U','D'):
        for k,n in CHIP:
            if k in v: return n
    if p=='D':
        if 'LED' in v or '22-23C' in v: return 'LED'
        if v.startswith(('SM712','SMAJ','5.0SMDJ')): return 'Surge protection'
        return 'Diode'
    if 'agConnect' in fp or 'Tag-Connect' in fp: return 'Programming port'
    if 'RJ45' in fp: return 'RJ45 ports'
    if 'KF2EDG' in fp: return 'Terminal'
    if 'FPC' in v: return 'Flat cable connector'
    if v.startswith('BB05'): return 'Board connector'
    if '16x_modular' in fp: return 'Card connector'
    if 'PinSocket_2x25' in fp: return 'Card socket'
    if '2x40' in fp or '2x40' in v: return 'Z-Turn connector'
    if '1x08' in fp: return 'StepStick socket'
    if 'HC-1.25' in fp: return 'LED header'
    return dict(R='Resistor',C='Capacitor',L='Inductor',FB='Ferrite',F='Fuse',Q='Transistor',K='Relay',X='Oscillator',J='Connector',CN='Connector',JP='Jumper',M='Fan header',SW='Switch',TP='Test point',H='Hole',MH='Hole').get(p,'Chip' if p=='U' else '')
def exp(s):
    for a in s.split(','):
        m=re.fullmatch(r'([A-Z]+)(\d+)-[A-Z]+(\d+)',a)
        if m: yield from (m[1]+str(k) for k in range(int(m[2]),int(m[3])+1))
        else: yield a
def one(p,glb,bom):
    t=sexp(open(p).read()); xs=[];ys=[]
    for g in t:
        if isinstance(g,list) and g[0].startswith('gr_') and (get(g,'layer') or [0,0])[1]=='Edge.Cuts':
            q=[c for c in g if isinstance(c,list) and c[0] in('start','end','mid')]
            for c in q: xs.append(float(c[1])); ys.append(float(c[2]))
            pt=get(g,'pts')
            if pt:
                for c in pt[1:]: xs.append(float(c[1])); ys.append(float(c[2]))
    if not xs:
        for f in t:
            if isinstance(f,list) and f[0]=='footprint':
                at=[float(z) for z in get(f,'at')[1:]]+[0]; c,s_=np.cos(np.radians(at[2])),np.sin(np.radians(at[2]))
                for g in f:
                    if isinstance(g,list) and g[0].startswith('fp_') and (get(g,'layer') or [0,0])[1]=='Edge.Cuts':
                        for q in g:
                            for z in ([q] if isinstance(q,list) and q[0] in('start','end','mid') else q[1:] if isinstance(q,list) and q[0]=='pts' else []):
                                x,y=float(z[1]),float(z[2]); xs.append(at[0]+x*c+y*s_); ys.append(at[1]-x*s_+y*c)
    E=[min(xs),min(ys),max(xs),max(ys)]; B=boxes(glb); M={}
    for r in csv.DictReader(open(bom)):
        for k in exp(r['Reference']): M[k]=r['Part number']
    out=[]
    for f in t:
        if not(isinstance(f,list) and f[0]=='footprint'): continue
        pr={c[1]:c[2] for c in f if isinstance(c,list) and c[0]=='property'}; ref=pr.get('Reference',''); v=pr.get('Value',''); fp=f[1]; at=[float(z) for z in get(f,'at')[1:]]; at+=[0]*(3-len(at)); back=get(f,'layer')[1]=='B.Cu'
        if not re.fullmatch(r'[A-Z]+\d+',ref) or ref.startswith(('H','MH','TP','REF')): continue
        th=np.radians(at[2]); c,s=np.cos(th),np.sin(th); P=[]
        def add(x,y): P.append((at[0]+x*c+y*s,at[1]-x*s+y*c))
        for g in f:
            if not isinstance(g,list): continue
            if g[0]=='pad':
                a2=get(g,'at'); w,h=map(float,get(g,'size')[1:3]); r=np.radians((float(a2[3]) if len(a2)>3 else 0)-at[2]); W=abs(w*np.cos(r))+abs(h*np.sin(r)); H=abs(w*np.sin(r))+abs(h*np.cos(r)); x,y=float(a2[1]),float(a2[2])
                for i in(-.5,.5):
                    for k in(-.5,.5): add(x+W*i,y+H*k)
            elif g[0] in('fp_line','fp_rect','fp_poly','fp_arc') and get(g,'layer')[1].endswith('.Fab'):
                for q in g:
                    if isinstance(q,list) and q[0] in('start','end','mid'): add(float(q[1]),float(q[2]))
                    if isinstance(q,list) and q[0]=='pts':
                        for z in q[1:]:
                            if z[0]=='xy': add(float(z[1]),float(z[2]))
        if not P: continue
        P=np.array(P); x0,y0=P.min(0); x1,y1=P.max(0); m=1
        if ref in B: (bx0,z0,by0),(bx1,z1,by1)=B[ref]; x0,y0,x1,y1=bx0,by0,bx1,by1
        else:
            m=0; h=16 if ref[0]=='K' else 8 if 'KF2EDG' in fp else 2 if 'FPC' in v else 2.2 if v.startswith('BB0500220') else 1 if v.startswith('BB0500100') else 5 if ref[0]=='J' and 'onnect' in fp else .8
            if 'agConnect' in fp or 'Tag-Connect' in fp: h=.05
            z0,z1=(-h,0) if back else (1.51,1.51+h)
        k=kind(ref,v,fp); mp=M.get(ref) or ''
        lab=mp if (mp and (v.startswith(('Conn','D_','Jumper','LED','TVS')) or not v)) else v
        if v=='~': lab=''
        if v.startswith(('Jumper','TC20','Conn')) and not mp: lab=''
        out.append([ref,k,lab,int(back),*[round(float(q),2) for q in(x0,y0,x1,y1,z0,z1)],m])
    return {'e':[round(q,3) for q in E],'parts':out}
d=one(*sys.argv[1:4]); json.dump(d,open(sys.argv[4],'w'),separators=(',',':')); print(len(d['parts']),'parts, no 3D model:',[p[0] for p in d['parts'] if not p[-1]])
