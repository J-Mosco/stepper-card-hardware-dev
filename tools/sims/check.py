# Checks the EMI solver against answers that can be worked out by hand.   check.py
# The test board is one straight track, 60 mm long, over a solid ground plane.
import sys,os,json,tempfile,runpy,numpy as np
T=tempfile.mkdtemp(); os.makedirs(T+'/source/sims'); os.makedirs(T+'/run'); W_,L_=100.,60.; bad=0
def say(n,got,want,tol): global bad; e=got/want-1; bad+=abs(e)>tol; print(f"{'ok  ' if abs(e)<=tol else 'FAIL'} {n}: {got:.4g}, by hand {want:.4g} ({e*100:+.1f}%)")
sq=lambda x,y,r=.5:[[x-r,y-r],[x+r,y-r],[x+r,y+r],[x-r,y+r]]
geo=dict(box=[0,0,W_,L_],outline=[[[0,0],[W_,0],[W_,L_],[0,L_]]],layers=['F.Cu','B.Cu'],thickness=1.6,stack=[['F.Cu','copper',.035,None],['d','core',1.53,4.5],['B.Cu','copper',.035,None]],tracks=[['SIG','F.Cu',20,30,80,30,1.]],vias=[['GND',18,30,.4,'F.Cu','B.Cu'],['GND',82,30,.4,'F.Cu','B.Cu']],fills=[['GND','B.Cu',[[0,0],[W_,0],[W_,L_],[0,L_]]]],
    pads=[['U1','1','SIG',20,30,0,['F.Cu'],sq(20,30)],['U1','2','GND',18,30,0,['F.Cu'],sq(18,30)],['U2','1','SIG',80,30,0,['F.Cu'],sq(80,30)],['U2','2','GND',82,30,0,['F.Cu'],sq(82,30)]],parts={'U1':dict(side=0,at=[19,30]),'U2':dict(side=0,at=[81,30])})
json.dump(geo,open(T+'/geo.json','w')); json.dump({},open(T+'/source/sims/setup.json','w'))
node=lambda r,p:f'<node ref="{r}" pin="{p}"/>'; open(T+'/net.xml','w').write('<export><components>'+''.join(f'<comp ref="{r}"><value>x</value><sheetpath names="/"/></comp>' for r in('U1','U2'))+f'</components><nets><net name="SIG">{node("U1",1)}{node("U2",1)}</net><net name="GND">{node("U1",2)}{node("U2",2)}</net></nets></export>')
here=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,here); sys.argv=['emi.py',T,T+'/geo.json',T+'/net.xml',T+'/run',T+'/e.npz']; M=runpy.run_path(here+'/emi.py'); f=M['solve'].__globals__; g=f['Grid'](f['vx'],f['vy'],np.array([1.6+u for u in (2,3,5,10)]+[-5.])); f['FACES'][:]=[g]; f['SPACE'][:]=[]; f['prepare']()
B,N,it,lost=f['solve'](['U1.1','U1.2','U2.1','U2.2'],np.array([[-1.],[1.],[1.],[-1.]])); N=N[...,0]; B=np.sqrt((B[0][0]**2).sum(0)); vx,vy,vz,Z=g.x,g.y,g.z,f['Z']

# ---- close by: 1 A in the track. The plane should answer with a mirror image of the track ----
def wire(a,b,p):                                             # uT at p from 1 A along the straight line a to b
    a,b,p=map(np.array,(a,b,p)); u=(b-a)/np.linalg.norm(b-a); r=p-a-u*((p-a)@u); d=np.linalg.norm(r); return .1e3/d*(((b-p)@u)/np.linalg.norm(b-p)+((p-a)@u)/np.linalg.norm(p-a))*np.cross(u,r/d)
def loop(p): z0,z1=Z[0],2*Z[1]-Z[0]; c=[(20,30,z0),(80,30,z0),(81,30,z0),(81,30,z1),(19,30,z1),(19,30,z0),(20,30,z0)]; return np.linalg.norm(sum(wire(c[i],c[i+1],p) for i in range(6)))      # the track, its mirror image, and the ends that join them
i=int(np.argmin(abs(vx-50))); j=int(np.argmin(abs(vy-30)))
for k in range(4): say(f'magnetic field {vz[k]-1.6:.0f} mm above the track, uT',B[k,j,i],loop((vx[i],vy[j],vz[k])),.06)
print(f'     below the plane it drops to {B[4,j,i]/B[2,j,i]*100:.0f}% of the field above')

# ---- far away: a loop much smaller than a wave radiates by its area alone ----
c=[(20,Z[0]),(80,Z[0]),(80,Z[0]+.8),(82,Z[0]+.8),(82,Z[1]),(18,Z[1]),(18,Z[0]+.8),(20,Z[0]+.8)]; area=abs(sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(c,c[1:]+c[:1])))/2*1e-6
for mhz in (30,60,120): w=2*np.pi*mhz*1e6/2.998e8; say(f'at 3 m, {mhz} MHz, uV/m',abs(f['at_line'](N,np.array([mhz*1e6]))).max(),2*376.7*w*w*area/(4*np.pi*3)*1e6,.12)
print('all good' if not bad else f'{bad} FAILED'); sys.exit(int(bad>0))
