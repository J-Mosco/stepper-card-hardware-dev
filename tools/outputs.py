# KiCad project -> outputs/: gerbers.zip, schematic.pdf, 3d-model.step and the assembly files.   outputs.py repo [out]
# bom.csv is kept by hand (makers, order numbers, prices). It is checked against the board here, and the assembly BOM is made from it.
import sys,os,re,csv,glob,shutil,zipfile,tempfile,subprocess as sp,concurrent.futures as cf
repo=os.path.abspath(sys.argv[1]); out=os.path.abspath(sys.argv[2]) if len(sys.argv)>2 else repo+'/outputs'; pro=glob.glob(repo+'/source/kicad/*.kicad_pro')[0][:-10]; pcb,sch=pro+'.kicad_pcb',pro+'.kicad_sch'; T=tempfile.mkdtemp(); os.makedirs(out+'/assembly',exist_ok=True); os.makedirs(T+'/g')
def kicad(*a):
    p=sp.run(['kicad-cli',*a],capture_output=True,text=True)
    if p.returncode: raise SystemExit(' '.join(a[:3])+': '+(p.stdout+p.stderr)[-600:])
def split(s):
    for x in re.split(r'[,\s]+',s):
        m=re.match(r'^([A-Z]+)(\d+)-[A-Z]*(\d+)$',x)
        if m: yield from (m[1]+str(i) for i in range(int(m[2]),int(m[3])+1))
        elif x: yield x
with cf.ThreadPoolExecutor(5) as e:
    J=[e.submit(kicad,'pcb','export','gerbers','--subtract-soldermask','-l','*.Cu,*.Mask,*.Paste,*.Silkscreen,Edge.Cuts','-o',T+'/g/',pcb),e.submit(kicad,'pcb','export','drill','--format','excellon','--excellon-units','mm','--excellon-separate-th','--generate-map','--map-format','gerberx2','-o',T+'/g/',pcb),e.submit(kicad,'sch','export','pdf','-o',T+'/s.pdf',sch),*([] if 'step' in os.environ.get('SKIP','') else [e.submit(kicad,'pcb','export','step','-f','--subst-models','-o',T+'/b.step',pcb)]),e.submit(kicad,'pcb','export','pos','--format','csv','--units','mm','--side','both','--exclude-dnp','-o',T+'/p.csv',pcb)]
    [j.result() for j in J]
with zipfile.ZipFile(T+'/g.zip','w',zipfile.ZIP_DEFLATED,compresslevel=9) as z: [z.write(f,os.path.basename(f)) for f in sorted(glob.glob(T+'/g/*'))]
for a,b in (('g.zip','gerbers.zip'),('s.pdf','schematic.pdf'),('b.step','3d-model.step')): os.path.exists(T+'/'+a) and shutil.move(T+'/'+a,out+'/'+b)
pos=list(csv.DictReader(open(T+'/p.csv'))); placed={r['Ref'] for r in pos}; order=lambda r:(re.sub(r'\d','',r),int(re.sub(r'\D','',r) or 0))
bom=repo+'/outputs/bom.csv'; B=list(csv.DictReader(open(bom))) if os.path.exists(bom) else []; have={x for r in B for x in split(r['Reference'])}
with open(out+'/assembly/positions-jlcpcb.csv','w',newline='') as f:
    w=csv.writer(f); w.writerow(['Designator','Mid X','Mid Y','Layer','Rotation']); w.writerows([r['Ref'],f"{float(r['PosX']):.4f}mm",f"{float(r['PosY']):.4f}mm",r['Side'].title(),f"{float(r['Rot'])%360:g}"] for r in sorted((r for r in pos if not B or r['Ref'] in have),key=lambda r:order(r['Ref'])))
if B:
    print('in the BOM but not placed:',' '.join(sorted(have-placed)) or 'none','| placed but not in the BOM:',' '.join(sorted(placed-have)) or 'none')
    with open(out+'/assembly/bom-jlcpcb.csv','w',newline='') as f: w=csv.writer(f); w.writerow(['Comment','Designator','Footprint','LCSC Part #']); w.writerows([r['Part number'] or r['Value'],','.join(split(r['Reference'])),r['Footprint'],r['LCSC']] for r in B)
shutil.rmtree(T); print('done:',out)
