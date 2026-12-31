// The board: one scene that can turn, pull apart into its layers, or lie flat.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { TOP, U, lin, flat, layer, face, slab, barrels, makeParts, markings, bakeShade, netAt, netShapes, drop, rampTex, faceTex, volume } from './gfx.js';

export const LAYERS = { 'F.Paste': 'Top paste', 'F.Silkscreen': 'Top silkscreen', 'F.Mask': 'Top mask', 'F.Cu': 'Top copper', 'In1.Cu': 'Inner 1', 'In2.Cu': 'Inner 2', 'B.Cu': 'Bottom copper', 'B.Mask': 'Bottom mask', 'B.Silkscreen': 'Bottom silkscreen' };
export const HUE = { 'F.Cu': '#ff5a4a', 'In1.Cu': '#18b87c', 'In2.Cu': '#b57bec', 'B.Cu': '#4f7dff' };   // one colour per copper layer, only where a net crosses several
const COPPER = '#c9793f', TIN = '#c9c6bb', MASK = '#0d5a34', SILK = '#eceade', CARD = '#121314';
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2, mix = (a, b, t) => a + (b - a) * t;

export function boardView(host, D, on) {
  U.size.value.set(D.w, D.h); U.ramp.value ??= rampTex('heat'); U.heat0.value ??= U.heat1.value ??= faceTex(new Uint8Array(1), 1, 1);
  const R = new THREE.WebGLRenderer({ antialias: true, stencil: true, alpha: true, powerPreference: 'high-performance' }), cv = R.domElement; host.prepend(cv); R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.debug.checkShaderErrors = false; R.autoClear = true; R.setClearColor(0, 0); R.sortObjects = true;
  const S = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(26, 1, 1, 9000), ctl = new OrbitControls(cam, cv); ctl.enableDamping = !calm; ctl.dampingFactor = .11; ctl.zoomToCursor = true; ctl.minDistance = 8; ctl.maxDistance = 9000; ctl.zoomSpeed = 1.4;
  const root = new THREE.Group(); root.position.set(-D.e[0] - D.w / 2, 0, -D.e[1] - D.h / 2); S.add(root);
  const flatRoot = new THREE.Group(); flatRoot.position.set(D.e[0], 0, D.e[1]); root.add(flatRoot);

  // ---- parts ----
  const lift = new THREE.Group(), parts = makeParts(D); lift.add(parts); root.add(lift); let marks = null; const addMarks = () => { marks = markings(D, R.capabilities.getMaxAnisotropy()); marks.visible = !U.sim.value; lift.add(marks); draw() };

  // ---- the layers, as sheets that sit exactly where the real ones do ----
  // y: where it sits in the board. slot: where it goes when pulled apart.
  const SHEETS = [['F.Paste', TOP, 4.6, 1], ['F.Silkscreen', TOP, 3.7, 1], ['F.Mask', TOP, 2.8, 1], ['F.Cu', TOP, 1.75, 1], ['In1.Cu', TOP - .22, .6, 1], ['In2.Cu', .22, -.6, 1], ['B.Cu', 0, -1.75, -1], ['B.Mask', 0, -2.8, -1], ['B.Silkscreen', 0, -3.7, -1]].filter(s => D.layers[s[0]]);
  const hot = { value: -1 }, plates = {}, xray = new THREE.Group(); flatRoot.add(xray);
  const body = new THREE.Mesh(slab(D, 0, TOP), flat(D, '#31402c', { gloss: 8, shine: .02, solid: true, top: 0 })); flatRoot.add(body);
  const wall = { span: { value: new THREE.Vector2(0, TOP) }, op: { value: 1 } }, holes = barrels(D, wall.span, wall.op); flatRoot.add(holes);
  const edge = new THREE.EdgesGeometry(slab(D, 0, .001), 30);
  SHEETS.forEach(([l, y, slot, side], i) => {
    const g = new THREE.Group(), f = new THREE.Group(), op = { value: 1 }, p = plates[l] = { l, y, slot, side, g, op, i, lazy: [], key: i + 2 }; g.add(f); f.scale.y = side; g.position.y = y; flatRoot.add(g);
    const put = (m, h) => { m.position.y = h; f.add(m); return m }, cu = l.endsWith('.Cu'), k = l.endsWith('Mask'), top = side > 0 && !l.startsWith('In') ? 1 : 0, o = { op, top }; p.f = f;
    p.back = put(new THREE.Mesh(face(D), flat(D, CARD, { op: p.backOp = { value: 1 }, lit: 0 })), -.004); p.back.visible = false;                                            // plain card behind a single layer
    p.rim = new THREE.LineSegments(edge, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: .28, depthWrite: false })); p.rim.visible = false; g.add(p.rim);
    p.build = () => { if (p.ready) return; p.ready = true;
      if (cu) { const m = D.layers[l[0] + '.Mask'] && !l.startsWith('In') ? l[0] + '.Mask' : null; if (m) { const q = put(layer(D, m, '#fff', 1, { ...o, write: 20 + i }), .004); q.children.forEach(c => c.material.colorWrite = false) } put(layer(D, l, COPPER, 2, { ...o, hot, role: 1, gloss: 26, shine: .5 }), .006); if (m) put(layer(D, l, TIN, 3, { ...o, hot, role: 1, only: 20 + i, gloss: 16, shine: .55 }), .008) }
      else if (k) { const q = put(layer(D, l, '#fff', 1, { ...o, write: 40 + i }), .010); q.children.forEach(c => c.material.colorWrite = false); p.film = { value: 1 }; const s = put(new THREE.Mesh(face(D), flat(D, MASK, { op: p.film, top, not: 40 + i, gloss: 42, shine: .3 })), .012); s.renderOrder = 2 }
      else if (l.endsWith('Paste')) put(layer(D, l, '#b9bcc0', 2, { ...o, gloss: 12, shine: .2 }), .026); else put(layer(D, l, SILK, 2, { ...o, gloss: 8, shine: .03 }), .022);
      order() };
  });
  let above = true; const order = () => { for (const p of Object.values(plates)) { const r = 10 * (above ? SHEETS.length - p.i : p.i + 1); p.g.traverse(m => { if (m.isMesh || m.isLine) m.renderOrder = r + (m.userData.o ??= m.renderOrder) }) } holes.renderOrder = above ? 5 : 5; if (marks) marks.renderOrder = 200 };
  for (const l of ['F.Cu', 'F.Mask', 'F.Silkscreen', 'B.Cu', 'B.Mask', 'B.Silkscreen']) plates[l]?.build();

  // ---- bench grid ----
  const grid = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { op: { value: 1 } }, vertexShader: 'varying vec2 vP; void main(){ vP=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'uniform float op; varying vec2 vP; float g(float s){ vec2 q=abs(fract(vP/s-.5)-.5)/fwidth(vP/s); return clamp(1.1-min(q.x,q.y)*1.4,0.,1.); } void main(){ float r=length(vP),f=1.-smoothstep(60.,330.,r),sh=exp(-pow(length(max(abs(vP)-vec2(34.,42.),0.))/26.,2.))*.55; float a=max(g(10.)*.045,g(50.)*.1)*f; gl_FragColor=vec4(vec3(a),max(a,sh*.8))*op; }' })); grid.material.blending = THREE.CustomBlending; grid.material.blendSrc = THREE.OneFactor; grid.material.blendDst = THREE.OneMinusSrcAlphaFactor; grid.rotation.x = -Math.PI / 2; grid.renderOrder = -5; S.add(grid);

  // ---- where everything is right now, and where it is heading ----
  const st = { open: calm ? 0 : .55, spread: 1, layer: null, mode: '3d', back: false }, now = { open: st.open, fade: {} }, GAP = 13; let motion = [];
  const animate = (ms, f) => { if (calm || !shown) { f(1); draw(); return } let t0, n = 0; const m = { f: t => { if (n++ < 2) t0 = t; const k = Math.min(1, (t - t0) / ms); f(ease(Math.max(0, k))); return k < 1 } }; motion.push(m); draw(); return m };
  const visible = l => !st.layer ? true : st.layer == l;
  function lay() {
    const e = now.open, pull = e > .002, solo = st.layer; for (const p of Object.values(plates)) {
      const k = now.fade[p.l] ?? 1, cu = p.l.endsWith('.Cu'), inner = p.l.startsWith('In'), paste = p.l.endsWith('Paste'), want = solo ? (pull ? true : solo == p.l) : pull || (!inner && !paste); p.g.visible = want && k > .01; if (p.g.visible) p.build();
      p.g.position.y = p.y + (p.slot * GAP - (p.y - TOP / 2)) * e; p.op.value = k * (paste && !solo ? Math.min(1, e * 4) : 1); const alone = solo == p.l; p.back.visible = alone || (cu && pull); p.backOp.value = alone ? 1 : k * Math.min(.62, e * 3); p.rim.visible = pull || alone; p.rim.material.opacity = (alone ? .5 : .22) * (alone ? 1 : k) * (alone && !pull ? 1 : Math.min(1, e * 5)); if (p.film) p.film.value = k * (alone && !pull ? .92 : mix(.76, .55, Math.min(1, e * 3)));
    }
    const whole = !solo && now.open < .02 || (!solo && !pull); body.visible = !solo && !pull; const fadeP = now.fade.parts ?? 1; lift.visible = fadeP > .5; lift.position.y = 6.1 * GAP * e; wall.span.value.set(pull ? plates['B.Cu'].g.position.y : 0, pull ? plates['F.Cu'].g.position.y : TOP); holes.visible = !solo || pull; wall.op.value = pull ? (solo ? .12 : .5) : 1;
    if (trace) settleX(trace.m); U.shadeOn.value = shadeReady * (1 - Math.min(1, e * 6)) * (solo ? 0 : 1); const low = Math.min(...Object.values(plates).map(p => p.g.position.y)); grid.position.y = Math.min(-16, low - 14); if (fog) fog.visible = U.sim.value == 2 && !solo && !pull;
  }

  // ---- sims ----
  let fog = null, vox = null;
  function sim(k, x) {   // every part gets a colour. heat: so do both faces of the board. emi: the field around it is drawn as shells
    const n = { heat: 1, emi: 2 }[k] ?? 0, was = U.sim.value; U.sim.value = n; if (n && sim.k != k) { U.ramp.value.dispose(); U.ramp.value = rampTex(k); if (fog) fog.u.ramp.value = U.ramp.value } sim.k = k;
    if (n == 1) for (const [t, a] of [['heat1', x.top], ['heat0', x.bottom]]) { U[t].value.dispose(); U[t].value = faceTex(a, x.nx, x.ny) }
    if (n == 2) { const v = x.vox; vox = { nx: v.nx, ny: v.ny, nz: v.down + v.up + v.fill, d: v.d, x0: D.e[0] + v.x0 - v.d / 2, y0: D.e[1] + v.y0 - v.d / 2, z0: -v.near - (v.down - .5) * v.d }; if (!fog) { fog = volume(D); S.add(fog); fog.u.ramp.value = U.ramp.value } fog.fill(x.vol, vox, root.position, 6) }
    if (n) parts.warm(i => x.part(D.parts[i][0])); if (marks) marks.visible = !n; if (was != n) lay(); draw(); return was != n }
  // the line of sight under the pointer, from where it enters the field to where it meets the board or leaves
  function sight(x, y) { if (!vox) return null; ray.setFromCamera(m2.set(x / W * 2 - 1, 1 - y / H * 2), cam); const o = ray.ray.origin, r = ray.ray.direction, lo = [vox.x0 + root.position.x, vox.z0, vox.y0 + root.position.z], hi = [lo[0] + vox.nx * vox.d, lo[1] + vox.nz * vox.d, lo[2] + vox.ny * vox.d]; let a = 0, b = 1e9; for (const [i, k] of ['x', 'y', 'z'].entries()) { const p = (lo[i] - o[k]) / r[k], q = (hi[i] - o[k]) / r[k]; a = Math.max(a, Math.min(p, q)); b = Math.min(b, Math.max(p, q)) } if (b <= a) return null; const t = ((r.y < 0 ? TOP : 0) - o.y) / r.y, at = t => [o.x + r.x * t + D.w / 2, o.z + r.z * t + D.h / 2, o.y + r.y * t], h = at(t); if (t > a && t < b && h[0] > 0 && h[1] > 0 && h[0] < D.w && h[1] < D.h) b = t; return [at(a), at(b)] }
  function probe(x, y, h = TOP) { ray.setFromCamera(m2.set(x / W * 2 - 1, 1 - y / H * 2), cam); const o = ray.ray.origin, r = ray.ray.direction, t = (h - o.y) / r.y; return t > 0 ? [o.x + r.x * t + D.w / 2, o.z + r.z * t + D.h / 2, r.y < 0] : null }   // where the pointer meets a height, in mm from the board's corner
  let shadeReady = 0, baked = false, sel = null, hov = null, trace = null;

  // ---- camera: angles, a target, and how much of the board to show ----
  const deg = Math.PI / 180, sph = new THREE.Spherical(), v = new THREE.Vector3(); let inset = { l: 0, r: 0, t: 0, b: 0 }, W = 1, H = 1;
  const hull = []; for (const p of D.parts) for (const i of [4, 6]) for (const j of [5, 7]) for (const k of [8, 9]) hull.push([p[i] + root.position.x, p[k], p[j] + root.position.z]);
  const corners = () => { const x = D.w / 2, z = D.h / 2, e = st.open > .01 ? st.open : 0, a = []; for (const i of [-x, x]) for (const k of [-z, z]) a.push([i, e ? -3.7 * GAP * e : 0, k], [i, e ? 4.6 * GAP * e : TOP, k]); if (!st.layer) for (const p of hull) a.push([p[0], p[1] + 6.1 * GAP * e, p[2]]); if (U.sim.value == 2 && vox && !e && !st.layer) for (const i of [-1, 1]) for (const j of [-1, 1]) a.push([i * (x + 12), TOP + 6, j * (z + 12)]); return a };
  function fit(theta, phi, fov, pts = corners(), pad = 1.07) {    // the closest camera that still shows every point
    const f = new THREE.Vector3().setFromSphericalCoords(1, Math.max(phi, 1e-4), theta), rt = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), f).normalize(), up = new THREE.Vector3().crossVectors(f, rt), t = Math.tan(fov * deg / 2), ex = st.open > .01 && W >= 340 && pts.length > 60 ? 118 : 0, w = Math.max(80, W - inset.l - inset.r - ex) / H, ey = ex && W < H * 1.4 && W < 900 ? 34 : 0, h = Math.max(80, H - inset.t - inset.b - ey) / H; let lo = [1e9, 1e9], hi = [-1e9, -1e9];
    const P = pts.map(p => { v.set(...p); return [v.dot(rt), v.dot(up), v.dot(f)] }); for (const p of P) { lo = [Math.min(lo[0], p[0]), Math.min(lo[1], p[1])]; hi = [Math.max(hi[0], p[0]), Math.max(hi[1], p[1])] } let cx = (lo[0] + hi[0]) / 2, cy = (lo[1] + hi[1]) / 2, d = 0; for (let i = 0; i < 6; i++) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; d = 0; for (const p of P) d = Math.max(d, Math.abs(p[0] - cx) * pad / (t * w) + p[2], Math.abs(p[1] - cy) * pad / (t * h) + p[2]); for (const p of P) { const q = 1 / (d - p[2]); x0 = Math.min(x0, (p[0] - cx) * q); x1 = Math.max(x1, (p[0] - cx) * q); y0 = Math.min(y0, (p[1] - cy) * q); y1 = Math.max(y1, (p[1] - cy) * q) } cx += (x0 + x1) / 2 * d; cy += (y0 + y1) / 2 * d }
    cx += ex * d * t / H; cy += ey * d * t / H; return { theta, phi, fov, d, at: rt.multiplyScalar(cx).add(up.multiplyScalar(cy)) };
  }
  const where = () => { sph.setFromVector3(v.copy(cam.position).sub(ctl.target)); return { theta: sph.theta, phi: sph.phi, fov: cam.fov, d: sph.radius, at: ctl.target.clone() } };
  const setCam = c => { cam.fov = c.fov; ctl.target.copy(c.at); cam.position.setFromSphericalCoords(c.d, Math.min(Math.max(c.phi, 1e-4), Math.PI - 1e-4), c.theta).add(c.at); cam.lookAt(c.at); cam.updateProjectionMatrix() };
  let flight = null; function fly(to, ms = 900) { const a = where(); let dt = (to.theta - a.theta) % (2 * Math.PI); if (dt > Math.PI) dt -= 2 * Math.PI; if (dt < -Math.PI) dt += 2 * Math.PI; const size = c => c.d * Math.tan(c.fov * deg / 2), s0 = size(a), s1 = size(to); if (flight) motion = motion.filter(m => m != flight); ctl.enabled = false; const step = t => { const fov = mix(a.fov, to.fov, t), s = Math.exp(mix(Math.log(s0), Math.log(s1), t)); setCam({ theta: a.theta + dt * t, phi: mix(a.phi, to.phi, t), fov, d: s / Math.tan(fov * deg / 2), at: a.at.clone().lerp(to.at, t) }); if (t >= 1) { flight = null; ctl.enabled = true; ctl.update() } }; flight = animate(ms, step) }
  const LOOK = { '3d': [37, 44, 26], explode: [-38, 66, 20], flat: [0, 0, 2.2] }; const aim = () => { const [a, b, f] = LOOK[st.mode]; return st.back ? [(st.mode == 'flat' ? 180 : 180 + a) * deg, (180 - b) * deg, f] : [a * deg, b * deg, f] };
  const home = (ms = 900) => { if (W) fly(fit(...aim()), ms) };   // a hidden view is framed when it is shown again
  function mode(m) { const was = st.mode; st.mode = m; const f = m == 'flat'; ctl.enableRotate = !f; ctl.mouseButtons = { LEFT: f ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: f ? THREE.MOUSE.ROTATE : THREE.MOUSE.PAN }; ctl.touches = { ONE: f ? THREE.TOUCH.PAN : THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN }; open(m == 'explode' ? st.spread : 0); if (was != m) home() }
  function open(to, ms = 1100) { st.open = to; const a = now.open; if (Math.abs(a - to) < 1e-4) { lay(); draw(); return } animate(ms, t => { now.open = mix(a, to, t); lay() }) }
  function show(l) { const was = st.layer; st.layer = l; if (l && st.mode == '3d') { st.back = l[0] == 'B'; mode('flat') } else if (l && st.mode == 'flat' && st.back != (l[0] == 'B') && !l.startsWith('In')) { st.back = l[0] == 'B'; home() } else if (!l && was && st.mode == 'flat' && st.back) { st.back = false; home() }
    const from = { ...now.fade }, to = {}; for (const k of Object.keys(plates)) to[k] = !l || k == l ? 1 : now.open > .01 || st.mode == 'explode' ? .1 : 0; to.parts = l ? 0 : 1; animate(420, t => { for (const k in to) now.fade[k] = mix(from[k] ?? 1, to[k], t); lay() }); glow(sel) }

  // ---- selection ----
  const index = new Map(D.parts.map((p, i) => [p[0], i]));
  function glow(s) {   // s: { parts:[ref], nets:[number], main }
    sel = s; const lit = new Map(); if (s) for (const r of s.parts ?? []) if (index.has(r)) lit.set(index.get(r), s.nets?.length ? .45 : .9); if (hov?.part) { const i = index.get(hov.part); if (i != null) lit.set(i, 1) } parts.light(lit);
    if (trace?.key != (s?.nets?.join() ?? '') + st.layer) { if (trace) { for (const m of trace.m) { m.parent?.remove(m); drop(m.geometry); m.material.dispose() } trace = null } if (s?.nets?.length) trace = draught(s.nets) }
    const d = s ? (s.nets?.length ? .3 : .42) : 1, a = U.dim.value; if (Math.abs(a - d) > .01) animate(260, t => { U.dim.value = mix(a, d, t) }); draw(); }
  function draught(nets) {   // the net's own copper, drawn over everything else
    const want = new Set(nets), m = []; for (const l of Object.keys(HUE)) { if (!plates[l] || (st.layer && st.layer != l && st.mode != 'explode')) continue; const g = netShapes(D, l, want), p = plates[l], area = l.startsWith('In'); for (const k of ['p', 's']) if (g[k]) { const q = new THREE.Mesh(g[k], flat(D, HUE[l], { stroke: k == 's', lit: 0, role: 2 })); q.material.depthTest = false; q.material.uniforms.dim = { value: 1 }; q.frustumCulled = false; q.renderOrder = 400 + (l == 'F.Cu' ? 4 : l == 'B.Cu' ? 1 : 2); q.userData.o = 9; q.userData.keep = 1; q.material.uniforms.op = { value: k == 'p' && area ? .42 : 1 }; q.userData.at = p; xray.add(q); m.push(q) } }
    settleX(m); return { key: nets.join() + st.layer, m } }
  const settleX = m => { for (const q of m) q.position.y = q.userData.at.g.position.y + .03 * q.userData.at.side };
  const hover = h => { const a = hov?.part ?? hov?.net, b = h?.part ?? h?.net; hot.value = h?.net ?? -1; if (a === b) return; hov = h; glow(sel) };

  // ---- what is under the pointer ----
  const ray = new THREE.Raycaster(), bx = new THREE.Box3(), hit = new THREE.Vector3(), m2 = new THREE.Vector2();
  function pick(x, y) {
    ray.setFromCamera(m2.set(x / W * 2 - 1, 1 - y / H * 2), cam); const o = ray.ray.origin, dx = root.position.x, dz = root.position.z, px = cam.fov * deg / H * o.distanceTo(ctl.target); let best = 1e9, got = null; const solo = st.layer, ex = lift.position.y;
    if (lift.visible) for (const p of D.parts) { bx.min.set(p[4] + dx, Math.min(p[8], p[9] - .15) + ex, p[5] + dz); bx.max.set(p[6] + dx, p[9] + ex, p[7] + dz); if (ray.ray.intersectBox(bx, hit)) { const t = hit.distanceTo(o); if (t < best) { best = t; got = { part: p[0] } } } }
    for (const p of Object.values(plates)) { if (!p.g.visible || (solo && solo != p.l)) continue; const Y = p.g.position.y, t = (Y - o.y) / ray.ray.direction.y; if (!(t > 0) || t >= best) continue; if (now.open < .01 && !solo && (ray.ray.direction.y < 0) != (p.side > 0)) continue; const u = o.x + ray.ray.direction.x * t + D.w / 2, w = o.z + ray.ray.direction.z * t + D.h / 2; if (u < 0 || w < 0 || u > D.w || w > D.h) continue; if (p.l.endsWith('.Cu')) { const n = netAt(D, p.l, u, w, Math.max(.02, px * 3)); if (n) { best = t; got = { net: n, layer: p.l }; continue } if (now.open < .01 && !solo) { best = t; got = null } } }
    if (!got && solo && !solo.endsWith('.Cu')) { const Y = plates[solo].g.position.y, t = (Y - o.y) / ray.ray.direction.y, u = o.x + ray.ray.direction.x * t - dx, w = o.z + ray.ray.direction.z * t - dz, c = D.parts.filter(p => p[3] == (solo[0] == 'B' ? 1 : 0) && u >= p[4] && u <= p[6] && w >= p[5] && w <= p[7]).sort((a, b) => (a[6] - a[4]) * (a[7] - a[5]) - (b[6] - b[4]) * (b[7] - b[5]))[0]; if (c) got = { part: c[0] } }
    return got; }
  // move the camera so some parts, or a net, fill the view
  function goto({ parts: P = [], nets = [] }, ms = 1000) { if (!shown && P.length) aimed = t => goto({ parts: P }, t); const pts = []; for (const r of P) { const p = D.parts[index.get(r)]; if (p) for (const i of [4, 6]) for (const j of [5, 7]) for (const k of [8, 9]) pts.push([p[i] + root.position.x, p[k] + lift.position.y * (st.open ? 1 : 0), p[j] + root.position.z]) } if (!W || !pts.length || st.open > .01) return; const c = [0, 2].map(i => [Math.min(...pts.map(p => p[i])), Math.max(...pts.map(p => p[i]))]), g = Math.max(3, 16 - .2 * Math.max(c[0][1] - c[0][0], c[1][1] - c[1][0])); pts.push([c[0][0] - g, TOP, c[1][0] - g], [c[0][1] + g, TOP, c[1][1] + g]); if (st.mode == 'flat') { fly(fit(...aim(), pts, 1.1), ms); return }
    const w = where(), under = P.every(r => D.parts[index.get(r)]?.[3]), p0 = under ? Math.PI - 46 * deg : Math.min(Math.max(w.phi > 80 * deg ? 46 * deg : w.phi, 20 * deg), 56 * deg); let best = null, low = 1e9;   // of the angles near this one, the first where nothing tall is in the way
    for (const da of [0, 25, -25, 50, -50, 80, -80, 115, -115, 150, -150, 180]) for (const p of under ? [p0] : [p0, Math.min(p0, 34 * deg)]) { const c = fit(w.theta + da * deg, p, LOOK['3d'][2], pts, 1.1), cost = hidden(c, P) * 400 + Math.abs(da) + (p == p0 ? 0 : 12); if (cost < low) { low = cost; best = c } } fly(best, ms) }
  const tall = D.parts.filter(p => p[9] - TOP > 5 && !p[3]);
  function hidden(c, P) { const o = new THREE.Vector3().setFromSphericalCoords(c.d, c.phi, c.theta).add(c.at), step = Math.max(1, Math.floor(P.length / 24)); let n = 0, m = 0; for (let i = 0; i < P.length; i += step) { const p = D.parts[index.get(P[i])]; if (!p) continue; m++; const e = new THREE.Vector3((p[4] + p[6]) / 2 + root.position.x, p[9], (p[5] + p[7]) / 2 + root.position.z), L = e.distanceTo(o); ray.ray.origin.copy(o); ray.ray.direction.copy(e).sub(o).normalize(); for (const q of tall) { if (q == p) continue; bx.min.set(q[4] + root.position.x, q[8], q[5] + root.position.z); bx.max.set(q[6] + root.position.x, q[9], q[7] + root.position.z); if (ray.ray.intersectBox(bx, hit) && hit.distanceTo(o) < L - .3) { n++; break } } } return m ? n / m : 0 }

  // ---- pointer ----
  let aimed = null, down = null, want = null, queued = 0; const xy = e => [e.offsetX, e.offsetY];
  cv.addEventListener('pointerdown', e => { down = e.isPrimary ? [...xy(e), performance.now()] : null; want = null; on.hover(null); hover(null); if (flight) { motion = motion.filter(m => m != flight); flight = null; ctl.enabled = true } });
  cv.addEventListener('pointermove', e => { if (e.pointerType != 'mouse' || e.buttons) return; want = xy(e); queued ||= requestAnimationFrame(() => { queued = 0; if (!want || flight) return; const h = pick(...want); cv.style.cursor = h ? 'pointer' : st.mode == 'flat' ? 'move' : 'grab'; hover(h); on.hover(h, want) }) });
  cv.addEventListener('pointerleave', () => { want = null; hover(null); on.hover(null) }); cv.addEventListener('webglcontextrestored', () => location.reload());   // everything on screen is in the address
  cv.addEventListener('pointerup', e => { if (!down || !e.isPrimary || e.button || Math.hypot(e.offsetX - down[0], e.offsetY - down[1]) > 6) return; on.pick(pick(...xy(e)), xy(e)) }); cv.addEventListener('dblclick', () => home());

  // ---- drawing: only when something changes ----
  let due = 0, shown = false, off = false; function draw() { if (!off) due ||= requestAnimationFrame(frame) }
  let last = 0, pace = 16, scale = 1, rest = 0; const full = Math.min(devicePixelRatio, 2), detail = s => { if (s == scale) return; scale = s; R.setPixelRatio(full * s) };
  function keepUp(t) { const dt = t - last; last = t; if (dt < 400) pace += (dt - pace) * .25; else pace = Math.min(pace, 24); if (pace > 36 && scale > .5) { detail(Math.max(.5, scale * .8)); pace = 26 } clearTimeout(rest); rest = 0; if (scale < 1) rest = setTimeout(() => { rest = 0; const s = scale; detail(1); paint(); detail.was = s; last = 0 }, 180) }
  function frame(t) { due = 0; if (!W) { motion = motion.filter(m => m.f(1e12)); return } keepUp(t); motion = motion.filter(m => m.f(t)); if (!flight) ctl.update(); paint(); if (motion.length) draw() }
  function paint() { if (!W || !H) return; const a = cam.position.y > (st.open > .01 ? lift.position.y * .1 : 0); if (a != above) { above = a; order() } if (now.open <= .002 && !st.layer) for (const p of Object.values(plates)) if (!p.l.startsWith('In') && !p.l.endsWith('Paste')) p.g.visible = (p.side > 0) == above; const d = cam.position.distanceTo(ctl.target), r = 190 + ctl.target.length() + 120 * now.open; cam.near = Math.max(d - r, d * .02, .5); cam.far = d + r + 260; cam.updateProjectionMatrix(); grid.visible = st.mode != 'flat' && cam.position.y > grid.position.y + 4 && !flight?.flat; grid.material.uniforms.op.value = Math.min(1, Math.max(0, (cam.fov - 3) / 12)); R.render(S, cam); on.frame?.() }
  ctl.addEventListener('change', draw);
  const size = () => { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) { W = H = 0; return } const first = !W || !shown, big = Math.abs(w / W - 1) > .04 || Math.abs(h / H - 1) > .04; W = w; H = h; inset = on.inset?.() ?? inset; R.setSize(W, H); cam.aspect = W / H; cam.setViewOffset(W, H, (inset.r - inset.l) / 2, (inset.b - inset.t) / 2, W, H); cam.updateProjectionMatrix(); if (first || big) { if (flight) { motion = motion.filter(m => m != flight); flight = null; ctl.enabled = true } setCam(fit(...aim())); ctl.update() } paint() }; new ResizeObserver(size).observe(host);
  const labels = () => { if (now.open < .2 || W < 340) return []; const q = new THREE.Vector3(), t = where().theta, c = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([i, j]) => [i * D.w / 2, j * D.h / 2]).sort((a, b) => b[0] * Math.cos(t) - b[1] * Math.sin(t) - a[0] * Math.cos(t) + a[1] * Math.sin(t))[0]; return Object.values(plates).map(p => { v.set(c[0], p.g.position.y, c[1]); v.project(cam); return { l: p.l, x: (v.x + 1) / 2 * W, y: (1 - v.y) / 2 * H, on: visible(p.l) } }) };

  order(); lay(); size();
  return { idle: () => !due && !rest && !motion.length && !flight && (off || baked), draw, paint, st, now, fly, home, mode, show, open, glow, pick, goto, labels, addMarks, sim, probe, sight, busy: () => !!flight || motion.length > 0, R, S, cam, ctl, plates, size,
    pause(p) { off = p; if (!p) { size(); draw() } }, flip() { st.back = !st.back; home() }, spread(v) { st.spread = v; now.open = st.open = v; lay(); draw() },
    ready: () => R.compileAsync(S, cam).catch(() => { }),
    start() { shown = true; if (!calm && st.mode != 'explode') { st.open = 0; const c = fit(...aim()); setCam({ ...c, theta: c.theta - .55, phi: c.phi + .22, d: c.d * 1.5 }); open(0, 1500); if (aimed) { aimed(1700) } else fly(c, 1700) } aimed = null; requestAnimationFrame(() => bakeShade(R, D, parts, () => { baked = true; animate(500, t => { shadeReady = t; lay() }) })) },
    at(ref) { const p = D.parts[index.get(ref)]; v.set((p[4] + p[6]) / 2 + root.position.x, (p[3] ? p[8] : p[9]) + lift.position.y, (p[5] + p[7]) / 2 + root.position.z).project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H] },
    lengths(nets) { const w = new Set(nets), o = {}; for (const l of Object.keys(HUE)) if (plates[l]) { const g = netShapes(D, l, w); if (g.length > .05 || g.area > 12) o[l] = [g.length, g.area]; drop(g.s); drop(g.p) } return o } };
}
