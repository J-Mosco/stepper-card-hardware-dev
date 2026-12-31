// The schematic as data: every sheet's drawing, real text, traced nets and links to parts.
// usage: node schematic.mjs <main .kicad_sch>     reads work/sch/*.svg and work/nets.json, writes ../schematic.bin
//
// KiCad's own SVG export supplies the drawing and the exact place of every text. The .kicad_sch files supply meaning:
// which wire touches which pin. A sheet used eight times is stored once, plus eight short lists of names.
import fs from 'fs'; import path from 'path'; import zlib from 'zlib';

const root = process.argv[2], dir = path.dirname(root), base = path.basename(root, '.kicad_sch');
const board = JSON.parse(fs.readFileSync('work/nets.json')), netIndex = new Map(board.nets.map((n, i) => [n, i]));

// ---- reading .kicad_sch ----
const parse = t => { const k = t.match(/"(?:[^"\\]|\\.)*"|[()]|[^\s()"]+/g); let i = 0; const read = () => { if (k[i] == '(') { i++; const a = []; while (k[i] != ')') a.push(read()); i++; return a } const s = k[i++]; return s[0] == '"' ? s.slice(1, -1).replace(/\\(.)/g, (_, c) => c == 'n' ? '\n' : c) : s }; return read() };
const all = (e, k) => e.filter(x => Array.isArray(x) && x[0] == k), one = (e, k) => all(e, k)[0], prop = (e, k) => all(e, 'property').find(p => p[1] == k)?.[2] ?? '';
const files = new Map(), load = f => { if (!files.has(f)) files.set(f, { name: f, tree: parse(fs.readFileSync(path.join(dir, f), 'utf8')), index: files.size }); return files.get(f) };
const clean = s => s.replace(/\{slash\}/g, '/').replace(/\{space\}/g, ' ');
const U = v => Math.round(v * 100), key = (x, y) => Math.round(x * 1000) + ',' + Math.round(y * 1000);

// ---- the sheet tree ----
const sheets = [];
const instance = (e, p) => all(one(e, 'instances') ?? [], 'project').flatMap(q => all(q, 'path')).find(q => q[1] == p);
(function walk(f, p, svg, name, parent, box) {
  const file = load(f), me = { file, p, svg, name, parent, box, index: sheets.length }; sheets.push(me);
  const kids = all(file.tree, 'sheet').map((s, i) => ({ s, i, page: +(one(instance(s, p) ?? [], 'page')?.[1] ?? 999) })).sort((a, b) => a.page - b.page);
  for (const { s, i } of kids) { const n = prop(s, 'Sheetname'); walk(prop(s, 'Sheetfile'), p + '/' + one(s, 'uuid')[1], svg + '-' + n.replace(/[\/\\:]/g, '_'), n, me.index, i) }
})(base + '.kicad_sch', '/' + one(load(base + '.kicad_sch').tree, 'uuid')[1], base, 'Overview', -1, -1);

// ---- which things are joined, inside one sheet ----
class Sets { constructor() { this.up = new Map() } find(k) { let r = k; while (this.up.has(r) && this.up.get(r) != r) r = this.up.get(r); if (!this.up.has(k)) this.up.set(k, k); this.up.set(k, r); return r } join(a, b) { this.up.set(this.find(a), this.find(b)) } }
const place = (s, [x, y]) => { const [X, Y, R = 0] = one(s, 'at').slice(1).map(Number), m = one(s, 'mirror')?.[1], c = Math.round(Math.cos(R * Math.PI / 180)), z = Math.round(Math.sin(R * Math.PI / 180)); let a = c * x - z * y, b = z * x + c * y; if (m == 'x') b = -b; if (m == 'y') a = -a; return [X + a, Y - b] };
for (const F of files.values()) {
  const e = F.tree, S = new Sets(), lib = new Map(all(one(e, 'lib_symbols') ?? [], 'symbol').map(s => [s[1], s])), xy = q => q.slice(1, 3).map(Number);
  F.wires = all(e, 'wire').map(w => all(one(w, 'pts'), 'xy').map(xy)); for (const [a, b] of F.wires) S.join(key(...a), key(...b));
  const on = ([x, y], [[a, b], [c, d]]) => Math.abs((c - a) * (y - b) - (d - b) * (x - a)) < 1e-3 && x >= Math.min(a, c) - 1e-3 && x <= Math.max(a, c) + 1e-3 && y >= Math.min(b, d) - 1e-3 && y <= Math.max(b, d) + 1e-3;
  const attach = p => { for (const w of F.wires) if (on(p, w)) S.join(key(...p), key(...w[0])) };
  F.dots = all(e, 'junction').map(j => xy(one(j, 'at'))); F.dots.forEach(attach);
  F.labels = ['label', 'hierarchical_label', 'global_label'].flatMap(k => all(e, k).map(l => ({ kind: k, name: clean(l[1]), at: xy(one(l, 'at')) }))); const local = new Map();
  for (const l of F.labels) { attach(l.at); S.find(key(...l.at)); if (local.has(l.name)) S.join(local.get(l.name), key(...l.at)); else local.set(l.name, key(...l.at)) }
  F.boxes = all(e, 'sheet').map(s => ({ at: xy(one(s, 'at')), size: xy(one(s, 'size')), name: prop(s, 'Sheetname'), pins: all(s, 'pin').map(p => ({ name: clean(p[1]), at: xy(one(p, 'at')) })) })); for (const b of F.boxes) for (const p of b.pins) S.find(key(...p.at));
  F.syms = all(e, 'symbol').map(s => { const L = lib.get(one(s, 'lib_name')?.[1] ?? one(s, 'lib_id')[1]), style = +(one(s, 'body_style')?.[1] ?? 1), units = new Set(), read = unit => { const pts = [], pins = []; if (!L) throw Error('no symbol ' + one(s, 'lib_id')[1]);
    for (const u of all(L, 'symbol')) { const [, a, b] = u[1].match(/_(\d+)_(\d+)$/); if (+a) units.add(+a); if ((+a && +a != unit) || (+b && +b != style)) continue; for (const g of u) if (Array.isArray(g)) { const q = k => one(g, k) && xy(one(g, k)); if (g[0] == 'rectangle' || g[0] == 'arc') pts.push(q('start'), q('end')); else if (g[0] == 'polyline' || g[0] == 'bezier') pts.push(...all(one(g, 'pts'), 'xy').map(xy)); else if (g[0] == 'circle') { const c = q('center'), r = +one(g, 'radius')[1]; pts.push([c[0] - r, c[1] - r], [c[0] + r, c[1] + r]) } else if (g[0] == 'pin') { const [x, y, r] = one(g, 'at').slice(1).map(Number), l = +one(g, 'length')[1]; pins.push({ n: one(g, 'number')[1], name: clean(one(g, 'name')[1]), at: place(s, [x, y]) }); pts.push([x, y], [x + l * Math.cos(r * Math.PI / 180), y + l * Math.sin(r * Math.PI / 180)]) } } } return { pts, pins } };
    const first = sheets.find(q => q.file == F), unitIn = p => +(one(instance(s, p) ?? [], 'unit')?.[1] ?? one(s, 'unit')?.[1] ?? 1), unit = unitIn(first.p), { pts, pins } = read(unit); for (const p of pins) S.find(key(...p.at)); const w = pts.map(p => place(s, p)), X = w.map(p => p[0]), Y = w.map(p => p[1]);
    return { s, unit, unitIn, pinsOf: u => u == unit ? pins : pins.map(p => read(u).pins.find(q => key(...q.at) == key(...p.at)) ?? p), many: units.size > 1, pins, power: !!one(L, 'power'), box: w.length ? [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)] : null } });
  const id = new Map(); F.group = p => { const r = S.find(key(...p)); if (!id.has(r)) id.set(r, id.size); return id.get(r) };
  for (const w of F.wires) F.group(w[0]); for (const l of F.labels) l.g = F.group(l.at); for (const b of F.boxes) for (const p of b.pins) p.g = F.group(p.at); for (const s of F.syms) for (const p of s.pins) p.g = F.group(p.at); F.dots = F.dots.map(d => [...d, F.group(d)]); F.groups = id.size;
}

// ---- which things are joined, across sheets; then each net gets its name from the board ----
const G = new Sets(), pinNet = new Map(), xml = fs.readFileSync('work/net.xml', 'utf8'), un = s => s.replace(/&(amp|lt|gt|quot|apos);/g, (_, c) => ({ amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" })[c]);
for (const m of xml.matchAll(/<net [^>]*name="([^"]*)"[^>]*>([\s\S]*?)<\/net>/g)) for (const n of m[2].matchAll(/<node ref="([^"]*)" pin="([^"]*)"/g)) pinNet.set(n[1] + '.' + n[2], un(m[1]));
for (const s of sheets) { s.refs = s.file.syms.map(y => { const q = instance(y.s, s.p); return q ? one(q, 'reference')[1] : prop(y.s, 'Reference') }); s.pins = s.file.syms.map(y => y.pinsOf(y.unitIn(s.p)));
  for (const l of s.file.labels) { if (l.kind == 'global_label') G.join('g/' + l.name, s.index + '/' + l.g); if (l.kind == 'hierarchical_label' && s.parent >= 0) { const p = sheets[s.parent].file.boxes[s.box].pins.find(p => p.name == l.name); if (p) G.join(s.parent + '/' + p.g, s.index + '/' + l.g) } }
  s.file.syms.forEach(y => { if (y.power && prop(y.s, 'Value') != 'PWR_FLAG') G.join('g/' + prop(y.s, 'Value'), s.index + '/' + y.pins[0].g) }) }
const names = new Map(); let pins = 0, lost = 0; for (const s of sheets) s.file.syms.forEach((y, i) => { if (y.power || s.refs[i][0] == '#') return; y.pins.forEach((p, j) => { const n = pinNet.get(s.refs[i] + '.' + s.pins[i][j].n); if (!n) { lost++; return } pins++; const r = G.find(s.index + '/' + p.g); (names.get(r) ?? names.set(r, new Set()).get(r)).add(n) }) });
const mixed = [...names.values()].filter(v => v.size > 1), home = new Map(); for (const [r, v] of names) for (const n of v) (home.get(n) ?? home.set(n, []).get(n)).push(r);
const split = [...home].filter(([, r]) => r.length > 1); if (mixed.length || split.length) console.log('NETS DISAGREE', mixed.slice(0, 5).map(s => [...s]), split.slice(0, 5));
for (const s of sheets) s.nets = Array.from({ length: s.file.groups }, (_, g) => { const n = names.get(G.find(s.index + '/' + g)); return n ? netIndex.get([...n][0]) ?? -1 : -1 });

// ---- the drawing ----
const KIND = { '#840000': 'a', '#ffffc2': 'b', '#a90000': 'n', '#006464': 'f', '#725600': 'h', '#0f0f0f': 'l', '#0000c2': 't', '#939390': 'd', '#000084': 'x', '#009600': 'w', '#ffffff': 'b', '#848484': 'd', '#840084': 'f' };
function drawing(svg) {
  const t = fs.readFileSync(`work/sch/${svg}.svg`, 'utf8').replace(/<g class="stroked-text">[\s\S]*?<\/g>/g, ''), stack = [{}], art = [], text = [];
  const attr = (g, k) => g.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"'))?.[1], style = (b, g) => { const o = { ...b }; for (const m of (attr(g, 'style') ?? '').matchAll(/([\w-]+)\s*:\s*([^;]+)/g)) o[m[1]] = m[2].trim(); const r = attr(g, 'transform')?.match(/rotate\((-?[\d.]+) (-?[\d.]+) (-?[\d.]+)\)/); if (r) o.turn = r.slice(1).map(Number); return o };
  const kind = c => { return KIND[c.toLowerCase()] ?? 'd' };
  for (const m of t.matchAll(/<(\/?)(g|path|circle|rect|line|text)\b([^>]*?)(\/?)>([^<]*)/g)) { const [, end, tag, g, self, body] = m; if (tag == 'g') { if (end) stack.pop(); else if (!self) stack.push(style(stack.at(-1), g)); continue } if (end) continue;
    const s = style(stack.at(-1), g), fill = s.fill && s.fill != 'none' ? kind(s.fill) : '', line = s.stroke && s.stroke != 'none' ? kind(s.stroke) : '', w = U(+(s['stroke-width'] ?? 0)), n = k => +attr(g, k), put = (p, closed) => { if (fill == 'w' || line == 'w') return; if (p.length < 2 || (p.length == 2 && p[0] + '' == p[1] + '')) return; art.push([line, fill, w, closed ? 1 : 0, ...p.flat().map(U)]) };
    if (tag == 'text') { if (/^File: /.test(body)) continue; let x = n('x'), y = n('y'), r = 0; if (s.turn) { const [a, cx, cy] = s.turn, c = Math.cos(a * Math.PI / 180), z = Math.sin(a * Math.PI / 180), dx = x - cx, dy = y - cy; x = cx + c * dx - z * dy; y = cy + z * dx + c * dy; r = Math.round(a) } text.push({ s: un(body), x: U(x), y: U(y), size: U(n('font-size') * .75), len: U(n('textLength')), a: { start: 0, middle: 1, end: 2 }[attr(g, 'text-anchor')], r, k: line }); continue }
    if (tag == 'circle') { if (fill == 'w' || line == 'w') continue; const N = n('r') > 1 ? 28 : 14; put(Array.from({ length: N }, (_, i) => [n('cx') + n('r') * Math.cos(i / N * 2 * Math.PI), n('cy') + n('r') * Math.sin(i / N * 2 * Math.PI)]), 1); continue }
    if (tag == 'rect') { const [x, y, a, b] = ['x', 'y', 'width', 'height'].map(n); put([[x, y], [x + a, y], [x + a, y + b], [x, y + b]], 1); continue }
    if (tag == 'line') { put([[n('x1'), n('y1')], [n('x2'), n('y2')]]); continue }
    const k = attr(g, 'd').match(/[MLAZ]|-?[\d.]+/g); let i = 0, c = '', p = [], z = 0; while (i < k.length) { if (/[A-Z]/.test(k[i])) c = k[i++]; if (c == 'Z') { z = 1; c = ''; continue } if (c == 'A') { const [x0, y0] = p.at(-1), [rx, , , big, sw, x1, y1] = k.slice(i, i + 7).map(Number); i += 7; const dx = x1 - x0, dy = y1 - y0, d = Math.hypot(dx, dy); if (d < 1e-6) continue; const R = Math.max(rx, d / 2), h = Math.sqrt(Math.max(0, R * R - d * d / 4)), q = big == sw ? -1 : 1, cx = (x0 + x1) / 2 - q * h * dy / d, cy = (y0 + y1) / 2 + q * h * dx / d; let a = Math.atan2(y0 - cy, x0 - cx), b = Math.atan2(y1 - cy, x1 - cx); if (sw && b < a) b += 2 * Math.PI; if (!sw && b > a) b -= 2 * Math.PI; const N = Math.max(4, Math.ceil(Math.abs(b - a) / .25)); for (let j = 1; j <= N; j++) p.push([cx + R * Math.cos(a + (b - a) * j / N), cy + R * Math.sin(a + (b - a) * j / N)]); continue } if (c == 'M' && p.length) { put(p, z); p = []; z = 0 } p.push([+k[i], +k[i + 1]]); i += 2; if (c == 'M') c = 'L' } put(p, z) }
  return { art, text } }

let differ = 0; const untraced = [];
for (const F of files.values()) { const uses = sheets.filter(s => s.file == F), D = drawing(uses[0].svg), refs = uses[0].refs, inside = (b, x, y, g = 60) => b && x >= U(b[0]) - g && x <= U(b[2]) + g && y >= U(b[1]) - g && y <= U(b[3]) + g, area = b => (b[2] - b[0]) * (b[3] - b[1]);
  const owner = (x0, y0, x1, y1) => { let r = -1; F.syms.forEach((s, i) => { if (inside(s.box, x0, y0, 12) && inside(s.box, x1, y1, 12) && (r < 0 || area(s.box) < area(F.syms[r].box))) r = i }); return r };
  F.art = D.art.map(a => { const X = a.slice(4).filter((_, i) => !(i % 2)), Y = a.slice(4).filter((_, i) => i % 2); let g = -1; if (a[0] == 'h' || a[0] == 'a' || a[0] == 'f') { const l = [...F.labels, ...F.boxes.flatMap(b => b.pins)].find(l => X.some((x, i) => Math.abs(x - U(l.at[0])) < 3 && Math.abs(Y[i] - U(l.at[1])) < 3)); const o = owner(Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)); if (l && o < 0) g = l.g } return [a[0], a[1], a[2], a[3], owner(Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)), g, ...a.slice(4)] });
  const tag = (i, r) => r[i] + (F.syms[i].many ? String.fromCharCode(64 + F.syms[i].unit) : ''); const used = new Set();
  F.text = D.text.map(q => { let s = q.s, sym = -1, g = -1; const c = F.syms.findIndex((y, i) => !used.has(i) && refs[i][0] != '#' && tag(i, refs) == s && q.k != 'n'); if (c >= 0) { used.add(c); sym = c; s = F.syms[c].many ? String.fromCharCode(64 + F.syms[c].unit) : '' }
    else if ('lh'.includes(q.k) || q.k == 'a' || q.k == 'f') { let d = 1e9; for (const l of [...F.labels, ...F.boxes.flatMap(b => b.pins)]) if (l.name == clean(q.s)) { const v = Math.hypot(q.x - U(l.at[0]), q.y - U(l.at[1])); if (v < d && v < 700) { d = v; g = l.g } } if (g < 0) F.syms.forEach(y => { if (y.power && prop(y.s, 'Value') == q.s) { const v = Math.hypot(q.x - U(y.pins[0].at[0]), q.y - U(y.pins[0].at[1])); if (v < d && v < 1200) { d = v; g = y.pins[0].g } } }) }
    if ('lha'.includes(q.k) && g < 0) untraced.push(q.s); return [s, q.x, q.y, q.size, q.a, q.r, sym >= 0 ? 'r' : g >= 0 && q.k == 'f' ? 'p' : q.k, sym, g, q.s.replace(/~\{|\}/g, '').length * q.size * .83 > q.len * 1.03 ? q.len : 0] });
  for (const s of uses.slice(1)) { const at = q => [q.x, q.y, q.r, q.k, q.a].join(), left = new Map(), sorted = A => A.map(a => a.join()).sort().join(';'), E = drawing(s.svg), real = E.text; for (const q of real) (left.get(at(q)) ?? left.set(at(q), []).get(at(q))).push(q); const exact = D.text.map(q => left.get(at(q))?.shift()), rest = [...left.values()].flat(); /* KiCad nudges auto-placed names by their length */ E.text = D.text.map((q, i) => { if (exact[i]) return exact[i]; const j = rest.findIndex(o => o.r == q.r && o.k == q.k && Math.hypot(o.x - q.x, o.y - q.y) < 100); return j < 0 ? { s: '?' } : rest.splice(j, 1)[0] }); s.text = {}; E.text.forEach((t, i) => { const w = F.text[i], had = w && (w[7] >= 0 ? s.refs[w[7]] + w[0] : w[0]); if (t.s != had) s.text[i] = w[7] >= 0 && t.s.startsWith(s.refs[w[7]]) ? t.s.slice(s.refs[w[7]].length) : t.s });
    if (real.length != D.text.length || E.text.some(t => t.x == null) || sorted(E.art) != sorted(D.art)) { differ++; console.log('sheet differs from its twin', s.name) } }
  const X = [], Y = []; for (const a of F.art) for (let i = 6; i < a.length; i += 2) { X.push(a[i]); Y.push(a[i + 1]) } for (const w of F.wires) for (const p of w) { X.push(U(p[0])); Y.push(U(p[1])) } for (const t of F.text) { X.push(t[1]); Y.push(t[2]) } const lo = v => v.reduce((a, b) => Math.min(a, b), 1e9), hi = v => v.reduce((a, b) => Math.max(a, b), -1e9); F.box = [lo(X) - 200, lo(Y) - 200, hi(X) + 200, hi(Y) + 200] }

// ---- facts about each part ----
const parts = {}; for (const s of sheets) s.file.syms.forEach((y, i) => { const r = s.refs[i]; if (r[0] == '#' || parts[r]) return; const P = k => { const v = prop(y.s, k); return v == '~' ? '' : v }; const url = P('Datasheet'); parts[r] = [P('Value'), P('Description').replace(/, script generated.*/, ''), url.startsWith('http') ? url : '', P('Manufacturer'), s.index, one(y.s, 'dnp')?.[1] == 'yes' ? 1 : 0] });
const out = { files: [...files.values()].map(F => ({ box: F.box, wires: F.wires.map(([a, b]) => [F.group(a), U(a[0]), U(a[1]), U(b[0]), U(b[1])]), dots: F.dots.map(([x, y, g]) => [g, U(x), U(y)]), art: F.art.map(a => a.map((v, i) => i < 8 ? v : v - a[i - 2])), text: F.text, syms: F.syms.map(y => [y.power ? 1 : 0, ...(y.box ?? [0, 0, 0, 0]).map(U), y.pins.map(p => [p.n, p.name == '~' ? '' : p.name, p.g, U(p.at[0]), U(p.at[1])])]), boxes: F.boxes.map(b => [U(b.at[0]), U(b.at[1]), U(b.size[0]), U(b.size[1])]) })), sheets: sheets.map(s => ({ f: s.file.index, name: s.name, up: s.parent, box: s.box, nets: s.nets, refs: s.refs.map(r => r[0] == '#' ? '' : r), ...(Object.keys(s.text ?? {}).length ? { text: s.text } : {}), ...((q => q.length ? { pins: Object.fromEntries(q) } : {})(s.pins.flatMap((v, i) => v == s.file.syms[i].pins ? [] : [[i, v.map(p => [p.n, p.name == '~' ? '' : p.name])]]))) })), parts };
if (untraced.length) console.log([...new Set(untraced)].join(' | ').slice(0, 600)); const z = zlib.gzipSync(JSON.stringify(out), { level: 9 }); fs.writeFileSync('../schematic.bin', z);
console.log(`schematic: ${sheets.length} sheets from ${files.size} drawings, ${pins} pins traced, ${lost} without a net, ${mixed.length + split.length} net conflicts, ${untraced.length} labels untraced, ${differ} odd twins, ${(z.length / 1024).toFixed(0)} KB`);
