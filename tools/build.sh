#!/usr/bin/env bash
# Builds the whole site from a board repo.   ./build.sh ../path/to/repo
# Needs: KiCad 10 (kicad-cli), Node 20+, Python with `pip install numpy cadquery-ocp`.
# KIPY = a Python that can `import pcbnew`.  PY = the Python with numpy and cadquery-ocp.   PAGE_ONLY=1 skips the board conversion.
set -euo pipefail; repo=$(realpath "$1"); cd "$(dirname "$0")"; PY=${PY:-python3}; KIPY=${KIPY:-python3}
pro=$(ls "$repo"/source/kicad/*.kicad_pro); pcb="${pro%.kicad_pro}.kicad_pcb"; sch="${pro%.kicad_pro}.kicad_sch"; [ -d node_modules ] || npm install --silent
if [ -z "${PAGE_ONLY:-}" ]; then
  rm -rf work; mkdir -p work/svg work/drill work/sch; pcb=$($KIPY convert/outline.py "$pcb" work/pcb); run=(); n=0
  bg(){ n=$((n+1)); "$@" >"work/log$n.txt" 2>&1 & run+=($!); }
  layers(){ for l in "$@"; do kicad-cli pcb export svg --mode-single --check-zones --black-and-white --fit-page-to-board --exclude-drawing-sheet --drill-shape-opt 0 --page-size-mode 2 -l "$l" -o "work/svg/$l.svg" "$pcb"; done; }
  bg layers F.Cu In1.Cu In2.Cu B.Cu; bg layers F.Mask B.Mask F.Paste B.Paste; bg layers F.Silkscreen B.Silkscreen Edge.Cuts
  bg kicad-cli pcb export drill --format excellon --excellon-units mm --excellon-zeros-format decimal -o work/drill/ "$pcb"
  bg kicad-cli sch export svg --exclude-drawing-sheet --no-background-color -o work/sch "$sch"
  bg kicad-cli sch export netlist --format kicadxml -o work/net.xml "$sch"
  bg $KIPY convert/nets.py "$pcb" work/nets.json
  model(){ kicad-cli pcb export step -f --subst-models --no-board-body -o work/parts.step "$pcb" && "$PY" convert/step2glb.py work/parts.step work/parts.glb 0.02 0.3; }; bg model
  for p in "${run[@]}"; do wait "$p" || { tail -n5 work/log*.txt; exit 1; }; done
  "$PY" convert/parts.py "$pcb" work/parts.glb "$repo/outputs/bom.csv" work/parts.json
  node convert/board.mjs & a=$!; node convert/schematic.mjs "$sch"; wait $a
fi
node page.mjs "$repo"
