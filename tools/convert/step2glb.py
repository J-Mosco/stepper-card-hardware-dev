import sys,time
from OCP.STEPCAFControl import STEPCAFControl_Reader
from OCP.TDocStd import TDocStd_Document
from OCP.TCollection import TCollection_ExtendedString, TCollection_AsciiString
from OCP.XCAFDoc import XCAFDoc_DocumentTool
from OCP.BRepMesh import BRepMesh_IncrementalMesh
from OCP.RWGltf import RWGltf_CafWriter
from OCP.collections import IndexedDataMap_TCollection_AsciiString_TCollection_AsciiString as TColStd_IndexedDataMapOfStringString
from OCP.Message import Message_ProgressRange
t=time.time(); d=TDocStd_Document(TCollection_ExtendedString('x')); r=STEPCAFControl_Reader(); r.SetColorMode(True); r.SetNameMode(True)
r.ReadFile(sys.argv[1]); r.Transfer(d); st=XCAFDoc_DocumentTool.ShapeTool_s(d.Main())
try:
    from OCP.TDF import TDF_LabelSequence as LS
except ImportError:
    from OCP.collections import Sequence_TDF_Label as LS
q=LS(); st.GetFreeShapes(q)
for i in range(1,q.Length()+1): BRepMesh_IncrementalMesh(st.GetShape_s(q.Value(i)),float(sys.argv[3]),False,float(sys.argv[4]),True)
w=RWGltf_CafWriter(TCollection_AsciiString(sys.argv[2]),True); w.Perform(d,TColStd_IndexedDataMapOfStringString(),Message_ProgressRange()); print(sys.argv[2],time.time()-t)
