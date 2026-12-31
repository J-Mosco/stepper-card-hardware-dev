# The board as pixels: which net each bit of copper on each layer belongs to.
import json,numpy as np
from PIL import Image,ImageDraw
class Board:
    def __init__(s,f,res=.05):
        g=s.g=json.load(open(f)); s.res=res; s.x0,s.y0,x1,y1=g['box']; s.w,s.h=x1-s.x0,y1-s.y0; s.nx,s.ny=round(s.w/res),round(s.h/res); s.layers=g['layers']; s.nets=['']+sorted({t[0] for t in g['tracks']+g['vias']+g['fills'] if t[0]}|{p[2] for p in g['pads'] if p[2]}); s.id={n:i for i,n in enumerate(s.nets)}
        s.z={}; z=0; cu=[x for x in g['stack'] if x[1]=='copper' or x[0] in s.layers]                              # height of every copper layer's middle, mm from the bottom
        body=[x for x in g['stack'] if 'Mask' not in x[1] and 'Mask' not in x[0]] or [[l,'copper',.035,None] if i%2==0 else ['d','core',(g['thickness']-.035*len(s.layers))/max(1,len(s.layers)-1),4.5] for i,l in enumerate(sum([[l,'d'] for l in s.layers],[])[:-1])]
        s.stack=[]
        for n,k,t,e in reversed(body):
            if n in s.layers: s.z[n]=z+t/2
            s.stack.append((n,k,t,e,z)); z+=t
        s.top=z; s.cu={n:t for n,k,t,e,_ in s.stack if n in s.layers}
        s.inside=s.paint([(o,1) for o in g['outline']],np.uint8)>0
    def paint(s,polys,dt=np.uint16,k=None):
        k=k or 1/s.res; im=Image.new('I',(round(s.w*k),round(s.h*k)),0); d=ImageDraw.Draw(im)
        for p,v in polys: d.polygon([((x-s.x0)*k-.5,(y-s.y0)*k-.5) for x,y in p],fill=int(v))
        return np.array(im).astype(dt)
    def capsule(s,x0,y0,x1,y1,w):
        a=np.arctan2(y1-y0,x1-x0); t=np.linspace(np.pi/2,3*np.pi/2,7); r=w/2
        return [(x0+r*np.cos(a+u),y0+r*np.sin(a+u)) for u in t]+[(x1+r*np.cos(a+u+np.pi),y1+r*np.sin(a+u+np.pi)) for u in t]
    def label(s,l):
        g=s.g; P=[(p,s.id.get(n,0)) for n,m,p in g['fills'] if m==l]+[(s.capsule(*t[2:]),s.id.get(t[0],0)) for t in g['tracks'] if t[1]==l]+[(p[7],s.id.get(p[2],0) or 65535) for p in g['pads'] if l in p[6] and p[7]]
        for n,x,y,d,a,b in g['vias']: P.append((s.capsule(x,y,x,y,d+.25),s.id.get(n,0)))
        return s.paint(P)
