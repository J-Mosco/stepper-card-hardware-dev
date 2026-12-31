# Temperatures of the board and its parts, for every setting.   heat.py repo geometry.json parts.json circuit_dir out.npz
# Heat spreads through the real copper of every layer, the vias and the glass fibre, and leaves by air and radiation.
import sys,os,re,json,time,numpy as np,scipy.sparse as sp,scipy.sparse.linalg as sl,pyamg,concurrent.futures as cf,multiprocessing as mp
from copper import Board
if __name__=='__main__' or True:
    repo,geo,partf,runs,out=sys.argv[1:6]
S=json.load(open(repo+'/source/sims/setup.json')); Q=S.get('heat',{}); AIR=Q.get('air',25); RJ=Q.get('junction_to_board',{}); lay=float(os.environ.get('CELL',.25))
KCU,KZ,KXY,WALL=390.,.3,.8,.020                      # W/mK: copper, glass fibre through and along the board. mm: via wall
B=Board(geo); k=round(lay/B.res); nx,ny=B.nx//k,B.ny//k; nl=len(B.layers); N=nx*ny; mmk=1e-3
def cells(a): return a[:ny*k,:nx*k].reshape(ny,k,nx,k)
inside=cells(B.inside).mean((1,3)); on=inside>.5
z=[B.z[l] for l in B.layers]; gap=[z[i]-z[i+1]-(B.cu[B.layers[i]]+B.cu[B.layers[i+1]])/2 for i in range(nl-1)]; half=[((gap[i-1] if i else 0)+(gap[i] if i<nl-1 else 0))/2 for i in range(nl)]
I=[];J=[];G=[]; idx=np.arange(N).reshape(ny,nx)
def link(a,b,g): m=g>0; I.append(a[m]);J.append(b[m]);G.append(g[m])
frac=[]
for l,name in enumerate(B.layers):
    L=B.label(name); t=B.cu[name]; cu=L>0; frac.append(cells(cu).mean((1,3)))
    for ax in (0,1):                                     # between the middles of two cells, sub-row by sub-row: copper and gaps in series, sub-rows in parallel
        a=(cu if ax==1 else cu.T)[:(ny if ax==1 else nx)*k,:(nx if ax==1 else ny)*k]; lab=(L if ax==1 else L.T)[:a.shape[0],:a.shape[1]]; m=a.shape[1]//k; h=k//2
        cut=(lab[:,1:]!=lab[:,:-1]); gapn=np.concatenate([(~a),np.zeros((a.shape[0],1),bool)],1).cumsum(1); c=np.arange(m-1)*k+h
        miss=(gapn[:,c+k-1]-np.where(c>0,gapn[:,c-1],0)).astype(float); both=np.stack([cut[:,j:j+k-1].any(1) for j in c],1)&(miss==0); miss+=both*.5       # touching but different nets: treat as a hair gap
        r=(k-miss)/k/KCU+miss/k/KXY; g=(1/r).reshape(-1,k,m-1).mean(1)*t*mmk+KXY*half[l]*mmk; o=on if ax==1 else on.T; g=g*(o[:,1:]&o[:,:-1]); id_=idx if ax==1 else idx.T
        link((l*N+id_[:,:-1]).ravel(),(l*N+id_[:,1:]).ravel(),g.ravel())
A=lay*lay*1e-6
for l in range(nl-1): link((l*N+idx).ravel(),((l+1)*N+idx).ravel(),(KZ*A/(gap[l]*mmk)*on).ravel())
def cell(x,y): i,j=int((x-B.x0)/lay),int((y-B.y0)/lay); return min(max(j,0),ny-1)*nx+min(max(i,0),nx-1)
def barrel(x,y,d,a,b,solder):
    c=cell(x,y); area=np.pi*d*WALL*KCU+(np.pi*d*d/4*50 if solder else 0)                                             # mm2 W/mK
    for l in range(B.layers.index(a),B.layers.index(b)): link(np.array([l*N+c]),np.array([(l+1)*N+c]),np.array([area*1e-6/(gap[l]*mmk)]))
for n,x,y,d,a,b in B.g['vias']: barrel(x,y,d,a,b,False)
for p in B.g['pads']:
    if p[5]>0 and len(p[6])>1: barrel(p[3],p[4],p[5],p[6][0],p[6][-1],True)

# ---- parts: one node each, joined to the copper under its pads, open to the air on top ----
D=json.load(open(partf)); size={p[0]:p for p in D['parts']}; cover=[np.zeros(N),np.zeros(N)]; refs=[r for r in size if r in B.g['parts']]; at={r:nl*N+i for i,r in enumerate(refs)}; pad={}; top=np.zeros(len(refs))
for p in B.g['pads']:
    if p[0] in at and p[6]: pad.setdefault(p[0],[]).append(p)
def spread(p,l):                                     # the cells a pad covers, with the share in each
    q=np.array(p[7]); x0,y0,x1,y1=q[:,0].min(),q[:,1].min(),q[:,0].max(),q[:,1].max(); xs=np.arange(int((x0-B.x0)/lay),int((x1-B.x0-1e-6)/lay)+1); ys=np.arange(int((y0-B.y0)/lay),int((y1-B.y0-1e-6)/lay)+1); xs=xs[(xs>=0)&(xs<nx)]; ys=ys[(ys>=0)&(ys<ny)]
    c=(ys[:,None]*nx+xs[None]).ravel(); w=np.outer(np.minimum(ys*lay+lay+B.y0,y1)-np.maximum(ys*lay+B.y0,y0),np.minimum(xs*lay+lay+B.x0,x1)-np.maximum(xs*lay+B.x0,x0)).ravel(); return l*N+c,w
def rjb(r,p):
    for key in (p[2],re.sub(r'\d.*','',r)):
        if key in RJ: return RJ[key]
    return 30.
for i,r in enumerate(refs):
    p=size[r]; a=(p[6]-p[4])*(p[7]-p[5]); hgt=abs(p[9]-p[8]); top[i]=(a+hgt*2*(p[6]-p[4]+p[7]-p[5]))*1e-6; side=B.g['parts'][r]['side']; bx=spread([0]*7+[[[p[4],p[5]],[p[6],p[7]]]],0); cover[side][bx[0]]+=bx[1]/lay**2
    if r not in pad: top[i]=0; continue
    C=[spread(q,B.layers.index(q[6][-1 if side else 0])) for q in pad[r]]; c=np.concatenate([x[0] for x in C]); w=np.concatenate([x[1] for x in C]); link(c,np.full(len(c),at[r]),w/w.sum()/rjb(r,p))
n=nl*N+len(refs); I,J,G=map(np.concatenate,(I,J,G)); L=sp.coo_matrix((np.r_[-G,-G],(np.r_[I,J],np.r_[J,I])),(n,n)).tocsr(); L=L+sp.diags(-np.asarray(L.sum(1)).ravel())
free=np.zeros(n); free[idx.ravel()]=on.ravel()*np.clip(1-cover[0],0,1)*A; free[(nl-1)*N+idx.ravel()]+=on.ravel()*np.clip(1-cover[1],0,1)*A; free[nl*N:]=top                 # m2 open to the air
dead=np.asarray(abs(L).sum(1)).ravel()==0; keep=np.where(~dead)[0]; L=L[keep][:,keep]; free=free[keep]; HGT=max(B.w,B.h)*1e-3
def coef(T): d=np.maximum(T,.5); K=AIR+273.15; return 1.42*(d/HGT)**.25+.9*5.67e-8*((T+K)**2+K*K)*(T+2*K)                                      # still air up a vertical card, plus radiation
def prepare():
    global ML; M=L+sp.diags(free*11.+1e-12); ML=pyamg.smoothed_aggregation_solver(M.tocsr(),strength=('symmetric',{'theta':.03}),max_coarse=400).aspreconditioner()
def solve(tag):
    d=np.load(f'{runs}/{tag}.npz',allow_pickle=False); q=np.zeros(n); lost=0
    for r,w in zip(d['parts'],d['P']):
        if r in at: q[at[r]]+=max(w,0)
        else: lost+=w
    q=q[keep]; T=np.full(len(q),q.sum()/(free.sum()*11)) ; its=0
    for it in range(12):
        h=coef(T); M=L+sp.diags(free*h+1e-12); c=[0]; T2,info=sl.cg(M,q,x0=T,rtol=1e-7,M=ML,maxiter=400,callback=lambda _:c.__setitem__(0,c[0]+1)); its+=c[0]; e=abs(T2-T).max(); T=T2
        if e<.02: break
    bal=(free*coef(T)*T).sum()/max(q.sum(),1e-9); F=np.full(n,np.nan); F[keep]=T; return tag,F[:N].reshape(ny,nx),F[(nl-1)*N:nl*N].reshape(ny,nx),F[nl*N:],q.sum(),bal,it+1,its,f'{info}, {lost:.2f} W from parts that are not on the board left out' if lost>.005 else info
if __name__=='__main__':
    t=time.time(); prepare(); print(f'{len(keep)} cells, {len(G)} links, {len(refs)} parts, ready in {time.time()-t:.1f} s; air side {free.sum()*1e4:.0f} cm2',flush=True)
    tags=os.environ['ONLY'].split() if 'ONLY' in os.environ else [f'{a}-{b}' for a in S['type']['options'] for b in range(S['count']['max']+1)]; R={}
    with cf.ProcessPoolExecutor(min(len(tags),8),mp_context=mp.get_context('fork')) as e:
        for tag,a,b,P,q,bal,it,its,info in e.map(solve,tags):
            j=np.nanargmax(P); R[tag+':top']=a.astype(np.float32);R[tag+':bottom']=b.astype(np.float32);R[tag+':parts']=P.astype(np.float32); print(f'{tag:9} {q:5.2f} W  hottest {refs[j]} {P[j]+AIR:.1f} C, board {np.nanmax(a)+AIR:.1f} C, mean {np.nanmean(a[on])+AIR:.1f} C, heat out/in {bal:.4f}, {it} rounds {its} steps {info}',flush=True)
    np.savez_compressed(out,refs=refs,cell=lay,air=AIR,on=on,**R)
