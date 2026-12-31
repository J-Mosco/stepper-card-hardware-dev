# Tools

These turn a board's `source` into its `outputs` and its 3D view. They work for any board that uses this layout:

```
source/kicad/           the KiCad 10 project
source/board.json       the text in the 3D view
source/sims/setup.json  what the sims change
source/sims/parts.lib   chip models
outputs/bom.csv         parts list, kept by hand
outputs/                everything else is made by the tools
```

## Run

```
python outputs.py path/to/repo    gerbers, schematic, 3D model, assembly files
sims/run.sh path/to/repo          solves the sims, about an hour for the serial module
./build.sh path/to/repo           the 3D view
```

Run `build.sh` once before the first `sims/run.sh`, and again after it. `PAGE_ONLY=1 ./build.sh path/to/repo` is enough when only text or sims changed. What each one needs is listed at its top.

## Add a board

1. Make a repo with the layout above. Only `name`, `what`, `repo` and `view` are needed in `board.json`. Leave out `source/sims` if there are no sims. For a board that is not finished, put a sentence in `draft`: the view shows it, opens next to the schematic, and only links the outputs that exist.
2. In `setup.json`, name the two controls: `count` (how many are in use) and `type` (what kind). Say which nets each one drives and what is plugged in. `heat.max_temp` is what each part can take, and `emi.sources` is how fast each supply switches, in MHz. The serial module's file is a full example.
3. In `parts.lib`, add one model per chip. Its name is the chip's KiCad value and its pins are the KiCad pin numbers. Resistors, capacitors and coils need nothing.
4. Run the three commands.

`python sims/check.py` compares the EMI solver with hand calculations.
