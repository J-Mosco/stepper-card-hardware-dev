# A draft may have no board outline yet. Then this makes a copy with a rectangle around all parts, for the 3D view only. usage: outline.py board.kicad_pcb folder   prints the file to use
import sys,os,shutil,pcbnew as K
p=os.path.abspath(sys.argv[1]); b=K.LoadBoard(p); E=lambda x:x.IsOnLayer(K.Edge_Cuts)
if any(E(d) for d in b.GetDrawings()) or any(E(g) for f in b.GetFootprints() for g in f.GraphicalItems()): print(p); sys.exit()
x=[f.GetBoundingBox(False) for f in b.GetFootprints()]; m=K.FromMM(3); s=K.PCB_SHAPE(b,K.SHAPE_T_RECT); s.SetLayer(K.Edge_Cuts); s.SetWidth(K.FromMM(.05))
s.SetStart(K.VECTOR2I(min(r.GetLeft() for r in x)-m,min(r.GetTop() for r in x)-m)); s.SetEnd(K.VECTOR2I(max(r.GetRight() for r in x)+m,max(r.GetBottom() for r in x)+m)); b.Add(s)
d=os.path.abspath(sys.argv[2]); os.makedirs(d); lib=os.path.dirname(p)+'/lib'
if os.path.exists(lib): os.symlink(lib,d+'/lib')
shutil.copy(p.replace('.kicad_pcb','.kicad_pro'),d); o=d+'/'+os.path.basename(p); K.SaveBoard(o,b); print(o)
