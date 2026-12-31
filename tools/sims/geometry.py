# Everything the field and heat sims need to know about the board, straight from KiCad.   geometry.py board.kicad_pcb out.json
import sys,json,re,pcbnew as K
b=K.LoadBoard(sys.argv[1]); K.ZONE_FILLER(b).Fill(b.Zones()); mm=lambda v:round(v/1e6,4)
L=[l for l in b.GetEnabledLayers().CuStack()]; name={l:b.GetLayerName(l) for l in L}; std={l:K.LayerName(l) if hasattr(K,'LayerName') else b.GetStandardLayerName(l) for l in L}; std={l:b.GetStandardLayerName(l) for l in L}
def poly(ps): return [[[mm(o.CPoint(k).x),mm(o.CPoint(k).y)] for k in range(o.PointCount())] for o in ([ps.Outline(i) for i in range(ps.OutlineCount())])]
def solid(ps): ps=K.SHAPE_POLY_SET(ps); ps.Fracture(); return poly(ps)
ps=K.SHAPE_POLY_SET(); b.GetBoardPolygonOutlines(ps,True) if 'aInferOutline' in (b.GetBoardPolygonOutlines.__doc__ or '') else b.GetBoardPolygonOutlines(ps); outline=solid(ps); bb=[mm(v) for v in (ps.BBox().GetLeft(),ps.BBox().GetTop(),ps.BBox().GetRight(),ps.BBox().GetBottom())]
tracks=[];vias=[]
for t in b.GetTracks():
    n=t.GetNetname()
    if t.Type()==K.PCB_VIA_T: c=t.GetPosition(); vias.append([n,mm(c.x),mm(c.y),mm(t.GetDrill()),std[t.TopLayer()],std[t.BottomLayer()]])
    else: a,e=t.GetStart(),t.GetEnd(); tracks.append([n,std[t.GetLayer()],mm(a.x),mm(a.y),mm(e.x),mm(e.y),mm(t.GetWidth())])
pads=[];parts={}
for f in b.GetFootprints():
    r=f.GetReference(); q=f.GetBoundingBox(False); parts[r]={'side':1 if f.IsFlipped() else 0,'at':[mm(f.GetPosition().x),mm(f.GetPosition().y)]}
    for p in f.Pads():
        c=p.GetPosition(); d=p.GetDrillSize(); on=[std[l] for l in L if p.IsOnLayer(l) and p.FlashLayer(l)]; s=K.SHAPE_POLY_SET()
        if on: p.TransformShapeToPolygon(s,b.GetLayerID(on[0]) if b.GetLayerID(on[0])>=0 else L[0],0,5000,K.ERROR_INSIDE)
        pads.append([r,p.GetNumber(),p.GetNetname(),mm(c.x),mm(c.y),mm(min(d.x,d.y)),on,(solid(s) or [[]])[0] if on else []])
fills=[]
for z in list(b.Zones())+[z for f in b.GetFootprints() for z in f.Zones()]:
    if z.GetIsRuleArea(): continue
    for l in L:
        if z.IsOnLayer(l) and z.HasFilledPolysForLayer(l):
            for o in solid(z.GetFilledPolysList(l)): fills.append([z.GetNetname(),std[l],o])
# stackup: [name, kind, thickness mm]
t=open(sys.argv[1]).read(); m=re.search(r'\(stackup(.*?)\n\t\t\)',t,re.S); stack=[]
if m:
    for x in re.split(r'\(layer ',m[1])[1:]:
        n=re.match(r'"([^"]+)"',x)[1]; th=re.search(r'\(thickness ([\d.]+)',x); ty=re.search(r'\(type "([^"]+)"',x); er=re.search(r'\(epsilon_r ([\d.]+)',x)
        if th: stack.append([n,ty[1] if ty else '',float(th[1]),float(er[1]) if er else None])
json.dump({'box':bb,'outline':outline,'layers':[std[l] for l in L],'stack':stack,'thickness':mm(b.GetDesignSettings().GetBoardThickness()),'tracks':tracks,'vias':vias,'pads':pads,'fills':fills,'parts':parts},open(sys.argv[2],'w'))
print(bb,[std[l] for l in L],stack,len(tracks),len(vias),len(pads),len(fills))
