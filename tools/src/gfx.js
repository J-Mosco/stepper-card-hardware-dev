// Flat vector shapes and parts, drawn exactly at any zoom.
import * as THREE from 'three';
import { MeshoptDecoder } from 'meshoptimizer/decoder';

export const TOP = 1.55;                                   // top of the bare board, mm
export const U = { dim: { value: 1 }, shade: { value: null }, shadeOn: { value: 0 }, size: { value: new THREE.Vector2(1, 1) },
  sim: { value: 0 }, ramp: { value: null }, heat0: { value: null }, heat1: { value: null } };   // shared by everything on the board
export const lin = c => new THREE.Color().setStyle(c, THREE.LinearSRGBColorSpace);

// ---- the packed board file ----
export async function unpack(url) {
  const r = await fetch(url); if (!r.ok) throw Error(url); await MeshoptDecoder.ready;
  const u = new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), n = new DataView(u.buffer).getUint32(0, true), d = JSON.parse(new TextDecoder().decode(u.subarray(4, 4 + n))), B = u.subarray(4 + n);
  d.bytes = ([o, l]) => B.subarray(o, o + l);
  d.vb = ([o, l, c, s]) => { const t = new Uint8Array(c * s); MeshoptDecoder.decodeVertexBuffer(t, c, s, B.subarray(o, o + l)); return t.buffer };
  d.ib = ([o, l, c]) => { const t = new Uint8Array(c * 4); MeshoptDecoder.decodeIndexBuffer(t, c, 4, B.subarray(o, o + l)); return new Uint32Array(t.buffer) };
  d.geo = {}; return d;
}

// ---- geometry: strokes are single quads, shaped in the shader. Areas are outlines, filled here. ----
const Q = new THREE.BufferGeometry(); Q.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1], 3)); Q.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3)); Q.setIndex([0, 2, 1, 0, 3, 2]);
export function strokeGeo(S, W, K) { const g = new THREE.InstancedBufferGeometry(); g.index = Q.index; g.attributes.position = Q.attributes.position; g.attributes.normal = Q.attributes.normal; g.setAttribute('seg', new THREE.InstancedBufferAttribute(S, 4)); g.setAttribute('wid', new THREE.InstancedBufferAttribute(W, 1)); g.setAttribute('net', new THREE.InstancedBufferAttribute(K, 1)); g.instanceCount = W.length; return g }
export function areaGeo(P, K, X) { const g = new THREE.BufferGeometry(), N = new Float32Array(P.length); for (let i = 1; i < N.length; i += 3) N[i] = 1; g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('net', new THREE.BufferAttribute(K, 1)); g.setIndex(new THREE.BufferAttribute(X, 1)); return g }
function strokes(d, b) { const a = new Uint16Array(d.vb(b)), n = b[2], S = new Float32Array(n * 4), W = new Float32Array(n), K = new Float32Array(n), k = d.q / 65535; for (let i = 0; i < n; i++) { for (let j = 0; j < 4; j++) S[i * 4 + j] = a[i * 6 + j] * k - 2; W[i] = a[i * 6 + 4] / 1000; K[i] = a[i * 6 + 5] } return strokeGeo(S, W, K) }
function areas(d, L) {
  const b = d.bytes(L.p), n = b.length / 4, R = new Uint32Array(d.vb(L.r)), A = new Uint16Array(d.vb(L.a)), k = d.q / 65535, step = i => { const z = b[i] | b[i + 2 * n] << 8; return z & 1 ? -(z + 1) / 2 : z / 2 }, shapes = []; let at = 0, nv = 0, ni = 0;
  for (let r = 0; r < R.length; r += 2) { const c = R[r], v = []; for (let i = 0, x = 0, y = 0; i < c; i++, at++) v.push(new THREE.Vector2(x += step(at), y += step(at + n))); const f = THREE.ShapeUtils.triangulateShape(v.slice(), []); shapes.push([v, f, R[r + 1]]); nv += c * R[r + 1]; ni += f.length * 3 * R[r + 1] }
  const P = new Float32Array(nv * 3), K = new Float32Array(nv), X = new Uint32Array(ni); let p = 0, x = 0, a = 0;
  for (const [v, f, m] of shapes) for (let t = 0; t < m; t++, a += 4) { const ox = A[a] * k - 2, oy = A[a + 1] * k - 2, p0 = p; for (const c of v) { P[p * 3] = c.x * k + ox; P[p * 3 + 2] = c.y * k + oy; K[p++] = A[a + 2] } for (const [i, j, l] of f) { X[x++] = i + p0; X[x++] = j + p0; X[x++] = l + p0 } }
  return areaGeo(P, K, X);
}
export function layerGeo(d, l) { return d.geo[l] ??= l == 'holes' ? { s: strokes(d, d.holes) } : (L => L ? { s: L.s && strokes(d, L.s), p: L.p && areas(d, L) } : {})(d.layers[l]) }
export const outline = d => { const s = new THREE.Shape(); d.o.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); return s };
export const face = d => d.geo.face ??= (() => { const g = new THREE.ShapeGeometry(outline(d)); g.rotateX(Math.PI / 2); const n = g.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, 1, 0); g.setAttribute('net', new THREE.BufferAttribute(new Float32Array(n.count), 1)); return g })();
export const slab = (d, y0, y1) => { const g = new THREE.ExtrudeGeometry(outline(d), { depth: y1 - y0, bevelEnabled: false }); g.rotateX(Math.PI / 2); g.translate(0, y1, 0); g.setAttribute('net', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count), 1)); return g };

// ---- holes: a small grid tells each pixel which drills are near, so every flat surface has real openings ----
function holeMap(d) {
  const g = layerGeo(d, 'holes').s, S = g.attributes.seg.array, R = g.attributes.wid.array, C = 1.25, nx = Math.ceil((d.w + 2) / C), ny = Math.ceil((d.h + 2) / C), cell = Array.from({ length: nx * ny }, () => []), k = (v, n) => Math.max(0, Math.min(n - 1, Math.floor((v + 1) / C)));
  for (let i = 0; i < R.length; i++) { const r = R[i] / 2 + .25, a = S.subarray(i * 4, i * 4 + 4); for (let y = k(Math.min(a[1], a[3]) - r, ny); y <= k(Math.max(a[1], a[3]) + r, ny); y++) for (let x = k(Math.min(a[0], a[2]) - r, nx); x <= k(Math.max(a[0], a[2]) + r, nx); x++) cell[y * nx + x].push(i) }
  const G = new Float32Array(nx * ny * 4), W = 256, H = Math.max(1, Math.ceil(cell.reduce((a, c) => a + c.length, 0) * 2 / W)), I = new Float32Array(W * H * 4); let n = 0;
  cell.forEach((c, j) => { G[j * 4] = n; G[j * 4 + 1] = c.length; for (const i of c) { I.set(S.subarray(i * 4, i * 4 + 4), n * 8); I[n * 8 + 4] = R[i] / 2; n++ } });
  const T = (a, w, h) => { const t = new THREE.DataTexture(a, w, h, THREE.RGBAFormat, THREE.FloatType); t.needsUpdate = true; return { value: t } }; return { hg: T(G, nx, ny), hi: T(I, W, H), hc: { value: C } };
}
const CUT = `uniform highp sampler2D hg,hi; uniform float hc; varying vec2 vB;
float cut(){ ivec2 c=ivec2(floor((vB+1.)/hc)),z=textureSize(hg,0); if(c.x<0||c.y<0||c.x>=z.x||c.y>=z.y) return 1.; vec4 g=texelFetch(hg,c,0); float m=1e3; for(int i=0;i<int(g.y);i++){ int k=(int(g.x)+i)*2; vec4 s=texelFetch(hi,ivec2(k%256,k/256),0); float r=texelFetch(hi,ivec2(k%256+1,k/256),0).x; vec2 u=s.zw-s.xy,p=vB-s.xy; m=min(m,length(p-u*clamp(dot(p,u)/max(dot(u,u),1e-9),0.,1.))-r); } return clamp(.5+m/max(length(fwidth(vB))*.7,1e-6),0.,1.); }`;

// ---- light. One key light and one soft box, so flat surfaces catch a sheen as they turn. ----
export const LIGHT = `
uniform float dim,shadeOn; uniform sampler2D shade; uniform vec2 size;
vec3 light(vec3 c,vec3 n,vec3 w,float gloss,float shine,float occ){ vec3 v=normalize(cameraPosition-w); if(dot(n,v)<0.) n=-n; float d=max(dot(n,normalize(vec3(-.45,.85,.35))),0.)+.35*max(dot(n,normalize(vec3(.3,-.9,-.3))),0.); vec3 r=reflect(-v,n); float s=pow(max(dot(r,normalize(vec3(-.35,.75,-.55))),0.),gloss)+.5*pow(max(dot(r,normalize(vec3(.6,.7,.1))),0.),gloss*1.6); return c*(.42+.66*d)*occ+shine*s*occ*mix(vec3(1.),c*1.6,.55); }`;
// what a sim paints on the board. sim 1, heat: one number per spot, as a colour. sim 2, noise: the board steps back, the shells show the field. role: 0 board, 1 copper, 2 a net picked out
const PAINT = `uniform float sim,role; uniform sampler2D ramp,heat0,heat1;
vec3 paint(vec3 c,float k,vec2 b,float up){ if(role>1.5) return c; float l=dot(c,vec3(.3,.55,.15)); if(sim>1.5) return vec3(l*.34+.02); float t=(up>0.?texture2D(heat1,b/size):texture2D(heat0,b/size)).r; return texture2D(ramp,vec2(t*.996+.002,.5)).rgb*(.76+.5*l); }`;
const NEAR = `float occ(vec2 b){ return mix(1.,texture2D(shade,b/size).r,shadeOn); }`;

// one material for every flat thing. lit: 0 plain colour, 1 lit. hot: the net to brighten. key: stencil role.
export function flat(d, color, { stroke = false, lit = 1, gloss = 30, shine = .1, top = 0, op = { value: 1 }, hot = { value: -1 }, write = 0, only = 0, not = 0, solid = false, role = 0 } = {}) {
  d.hu ??= holeMap(d);
  const m = new THREE.ShaderMaterial({ side: 2, transparent: !solid, depthWrite: solid, uniforms: { color: { value: lin(color) }, lit: { value: lit }, gloss: { value: gloss }, shine: { value: shine }, top: { value: top }, role: { value: role }, op, hot, ...d.hu, ...U },
    vertexShader: stroke
      ? `attribute vec4 seg; attribute float wid,net; varying vec2 vB,vP; varying float vK,vL,vR; varying vec3 vN,vW; void main(){ vK=net; vec2 a=seg.xy,b=seg.zw,d=b-a; float L=length(d); vec2 u=L>1e-5?d/L:vec2(1.,0.); vR=wid*.5; vL=L; float e=vR*1.06+.004,x=position.x<.5?-e:L+e,y=(position.z-.5)*2.*e; vP=vec2(x,y); vec2 p=a+u*x+vec2(-u.y,u.x)*y; vB=p; vN=mat3(modelMatrix)*vec3(0.,1.,0.); vec4 w=modelMatrix*vec4(p.x,0.,p.y,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`
      : `attribute float net; varying vec2 vB; varying float vK; varying vec3 vN,vW; void main(){ vK=net; vB=position.xz; vN=mat3(modelMatrix)*normal; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `uniform vec3 color; uniform float lit,gloss,shine,top,op,hot; varying float vK; varying vec3 vN,vW; ${stroke ? 'varying vec2 vP; varying float vL,vR;' : ''} ${CUT} ${LIGHT} ${NEAR} ${PAINT}
      void main(){ float al=1.; ${stroke ? 'float q=length(vec2(vP.x-clamp(vP.x,0.,vL),vP.y))-vR; al=clamp(.5-q/max(fwidth(q),1e-5),0.,1.);' : ''} al*=cut(); if(al<.02) discard; vec3 c=color; float o=top>.5?occ(vB):1.; bool h=hot>.5&&abs(vK-hot)<.5; if(h) c=mix(c,vec3(1.),.6); if(lit>.5) c=light(c,normalize(vN),vW,gloss,shine,o); if(sim>.5){ c=paint(c,vK,vB,vN.y); if(h) c=mix(c,vec3(1.),.5); } gl_FragColor=vec4(c*dim,al*op); }` });
  if (solid) m.alphaToCoverage = true;
  if (write) { m.stencilWrite = true; m.stencilRef = write; m.stencilZPass = THREE.ReplaceStencilOp }
  if (only || not) { m.stencilWrite = true; m.stencilRef = only || not; m.stencilFunc = only ? THREE.EqualStencilFunc : THREE.NotEqualStencilFunc }
  return m;
}
export function layer(d, l, color, order, o = {}) { const g = new THREE.Group(), G = layerGeo(d, l); for (const k of ['p', 's']) if (G[k]) { const m = new THREE.Mesh(G[k], flat(d, color, { ...o, stroke: k == 's' })); m.frustumCulled = false; m.renderOrder = order; g.add(m) } return g }

// plated walls inside the holes. They stretch when the board is pulled apart: that is what a via is.
export function barrels(d, span, op) {
  const g = new THREE.InstancedBufferGeometry(), N = 18, p = [], ix = [], h = layerGeo(d, 'holes').s; for (let i = 0; i <= N; i++) { const a = i / N * 2 * Math.PI; p.push(Math.cos(a), 0, Math.sin(a), Math.cos(a), 1, Math.sin(a)); if (i < N) ix.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 1, 2 * i + 3, 2 * i + 2) }
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); for (const k of ['seg', 'wid', 'net']) g.setAttribute(k, h.attributes[k]); g.instanceCount = h.instanceCount;
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: 2, transparent: true, uniforms: { span, op, ...U }, vertexShader: `attribute vec4 seg; attribute float wid,net; uniform vec2 span; varying vec3 vN,vW; varying float vK; void main(){ vK=net; vec2 u=seg.zw-seg.xy,q=position.xz,c=dot(q,u)>0.?seg.zw:seg.xy,p=c+q*wid*.5; vN=vec3(-q.x,0.,-q.y); float y=mix(span.x,span.y,position.y); if(vK<.5&&span.y-span.x>3.) p=vec2(-1e4); vec4 w=modelMatrix*vec4(p.x,y,p.y,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `uniform float op; varying vec3 vN,vW; varying float vK; uniform float sim; ${LIGHT} void main(){ vec3 c=vK>.5?vec3(.78,.76,.70):vec3(.55,.52,.36); c=light(c,normalize(vN),vW,20.,.25,.8); if(sim>.5) c=vec3(dot(c,vec3(.33))*.4); gl_FragColor=vec4(c*dim,op); }` })); m.frustumCulled = false; return m;
}

// ---- parts: one mesh per shape, drawn as instances ----
const tone = ([r, g, b]) => { const v = Math.max(r, g, b) / 255, s = v ? 1 - Math.min(r, g, b) / 255 / v : 0, gold = s > .38 && s < .85 && v > .8 && v < .9 && r > g && g > b && g > .6 * r; return gold || (s < .17 && v > .5 && v < .9) ? 1 : 0 };
const STUDIO = `
float soft(vec2 p,vec2 c,vec2 h,float b){ vec2 q=(h-abs(p-c))/b; return smoothstep(-1.,1.,q.x)*smoothstep(-1.,1.,q.y); }
vec3 room(vec3 r,float b){ float s=mix(.10,.62,smoothstep(-.7,.95,r.y)); if(r.y>.02){ vec2 p=r.xz/r.y; s+=1.45*soft(p,vec2(-.55,-.75),vec2(.55,.8),b)*smoothstep(.02,.25,r.y); s+=.9*soft(p,vec2(1.5,.3),vec2(.35,1.4),b)*smoothstep(.02,.25,r.y); } float a=atan(r.x,r.z); s+=.55*soft(vec2(a,r.y),vec2(-.9,.12),vec2(.42,.5),b*.6)+.35*soft(vec2(a,r.y),vec2(1.7,.1),vec2(.3,.45),b*.6); return s*mix(vec3(.94,.97,1.05),vec3(1.05,1.,.94),smoothstep(-.4,.9,r.y)); }`;
function partMaterial() {   // painted plastic or bare metal, under two soft boxes
  return new THREE.ShaderMaterial({ side: 2, transparent: false, uniforms: { ...U },
    vertexShader: `attribute float hl,tv; attribute vec4 color; varying vec4 vC; varying float vH,vT; varying vec3 vN,vW; void main(){ vH=hl; vT=tv; vC=color; vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=mat3(modelMatrix)*mat3(instanceMatrix)*normal; vec4 q=viewMatrix*w; q.xyz*=1.-dot(sqrt(color.rgb),vec3(.3,.55,.15))*.05/max(1.,length(q.xyz)); gl_Position=projectionMatrix*q; }`,   // surfaces that touch exactly never flicker
    fragmentShader: `uniform float dim,shadeOn; uniform sampler2D shade; uniform vec2 size; uniform float sim; uniform sampler2D ramp; varying vec4 vC; varying float vH,vT; varying vec3 vN,vW; ${STUDIO}
      void main(){ vec3 n=normalize(vN),v=normalize(cameraPosition-vW); if(dot(n,v)<0.) n=-n;
        if(sim>.5){ float d=.42+.45*max(dot(n,normalize(vec3(-.42,.8,.42))),0.)+.2*max(dot(n,normalize(vec3(.7,.25,.55))),0.),r=pow(1.-max(dot(n,v),0.),3.); vec3 b=texture2D(ramp,vec2(vT*.996+.002,.5)).rgb*(.42+.68*d)+r*.07; gl_FragColor=vec4(b*mix(dim,1.,min(vH*2.,1.))+vH*(.07+.16*max(n.y,0.)),1.); return; }
        float m=vC.a,rough=mix(.42,.2,m),nv=max(dot(n,v),0.); vec3 c=vC.rgb,f0=mix(vec3(.045),c,m);
        float up=smoothstep(.5,.9,n.y),o=texture2D(shade,(vW.xz+size*.5+n.xz*.4*(1.-up))/size).r; o=mix(1.,mix(mix(o,1.,smoothstep(0.,4.5,abs(vW.y-.8)-.8)),o,up),shadeOn);
        vec3 d=mix(vec3(.20,.21,.23),vec3(.72,.72,.70),n.y*.5+.5)+vec3(1.02,1.,.95)*max(dot(n,normalize(vec3(-.42,.8,.42))),0.)+.28*max(dot(n,normalize(vec3(.7,.25,.55))),0.);
        vec3 f=f0+(1.-f0)*pow(1.-nv,5.)*(1.-rough)*.8; vec3 e=c*d*(1.-m*.82)*o+room(reflect(-v,n),rough)*f*mix(.35,1.,o);
        e*=mix(dim,1.,min(vH*2.,1.)); float g=dot(e,vec3(.3,.55,.15)); e=mix(e,vec3(.30+.62*g/(g+.35)+.12*max(n.y,0.)),vH*.92); e=(e*(2.51*e+.03))/(e*(2.43*e+.59)+.14); gl_FragColor=vec4(pow(clamp(e,0.,1.),vec3(1./2.2)),1.); }` });
}
const box = new THREE.BoxGeometry(1, 1, 1);
function shape(d, i) {
  const p = d.protos[i], b = d.vb(p.v), n = p.v[2], A = new Uint16Array(b), S = new Int8Array(b), P = new Float32Array(n * 3), N = new Int8Array(n * 4), C = new Uint8Array(n * 4), t = d.lin ??= d.pal.map(c => [...new THREE.Color(c[0] / 255, c[1] / 255, c[2] / 255).convertSRGBToLinear().toArray().map(v => Math.round(Math.min(1, v) * 255)), tone(c) * 255]);
  for (let k = 0; k < n; k++) { for (let j = 0; j < 3; j++) { P[k * 3 + j] = A[k * 6 + j] / 65535 * p.s + p.lo[j]; N[k * 4 + j] = S[k * 12 + 8 + j] } C.set(t[A[k * 6 + 3]], k * 4) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 4, true)); g.setAttribute('color', new THREE.BufferAttribute(C, 4, true)); g.setIndex(new THREE.BufferAttribute(d.ib(p.i), 1)); return g;
}
export function makeParts(d) {
  const g = new THREE.Group(), M = partMaterial(), slot = new Map(), warm = new Map();
  const add = (geo, list) => { const h = new THREE.InstancedBufferAttribute(new Float32Array(list.length), 1); geo.setAttribute('hl', h); const tv = new THREE.InstancedBufferAttribute(new Float32Array(list.length), 1); geo.setAttribute('tv', tv); list.forEach(([q], i) => { if (q >= 0) (warm.get(q) ?? warm.set(q, []).get(q)).push([tv, i]) }); const im = new THREE.InstancedMesh(geo, M, list.length); list.forEach(([r, m], i) => { im.setMatrixAt(i, m); if (r >= 0) (slot.get(r) ?? slot.set(r, []).get(r)).push([h, i]) }); im.computeBoundingSphere(); g.add(im) };
  d.protos.forEach((p, i) => add(shape(d, i), p.at.map(a => [a[0], new THREE.Matrix4().set(a[1], a[4], a[7], a[10], a[2], a[5], a[8], a[11], a[3], a[6], a[9], a[12], 0, 0, 0, 1)])));
  const B = d.parts.map((p, i) => [p, i]).filter(([p]) => !p[10] && p[9] - p[8] > .1); if (B.length) { const q = box.clone(), n = q.attributes.position.count, c = new Float32Array(n * 4).fill(.022); for (let i = 3; i < c.length; i += 4) c[i] = 0; q.setAttribute('color', new THREE.BufferAttribute(c, 4)); add(q, B.map(([p, i]) => [i, new THREE.Matrix4().makeScale(p[6] - p[4], p[9] - p[8], p[7] - p[5]).setPosition((p[4] + p[6]) / 2, (p[8] + p[9]) / 2, (p[5] + p[7]) / 2)])) }
  let lit = new Map(); g.light = want => { for (const [i, v] of lit) if (want.get(i) !== v) for (const [a, j] of slot.get(i) ?? []) { a.setX(j, 0); a.needsUpdate = true } for (const [i, v] of want) if (lit.get(i) !== v) for (const [a, j] of slot.get(i) ?? []) { a.setX(j, v); a.needsUpdate = true } lit = want }; g.warm = f => { for (const [i, a] of warm) for (const [t, j] of a) { t.setX(j, f(i)); t.needsUpdate = true } }; return g;
}
// part numbers printed on the chips, as on the real ones
export function markings(d, maxAniso) {
  const P = d.parts.filter(p => p[0][0] == 'U' && p[2] && (p[6] - p[4]) * (p[7] - p[5]) > 10 && p[10]), names = [...new Set(P.map(p => p[2]))], H = 48, W = 768, c = document.createElement('canvas'); if (!P.length) return new THREE.Group(); c.width = W; c.height = H * names.length; const x = c.getContext('2d'); x.font = '400 34px "Roboto Mono",monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; const wide = names.map((n, i) => { x.fillText(n, W / 2, (i + .5) * H, W - 8); return Math.min(x.measureText(n).width + 8, W) });
  const t = new THREE.CanvasTexture(c); t.anisotropy = maxAniso; const pos = [], uv = [], ix = []; for (const p of P) { const i = names.indexOf(p[2]), w = p[6] - p[4], h = p[7] - p[5], turn = h > w * 1.05, body = turn ? w : h, s = Math.min(body * .7 / wide[i], body * .2 / H), a = wide[i] * s / 2, b = H * s / 2, cx = (p[4] + p[6]) / 2, cz = (p[5] + p[7]) / 2, y = p[9] + .012, k = pos.length / 3; for (const [u, v] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) { pos.push(cx + (turn ? v * b : u * a), y, cz + (turn ? -u * a : v * b)); uv.push(.5 + u * wide[i] / W / 2, 1 - (i + .5 + v * .5) / names.length) } ix.push(k, k + 1, k + 2, k, k + 2, k + 3) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix);
  return new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: 2, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4, uniforms: { map: { value: t }, dim: U.dim }, vertexShader: 'varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'uniform sampler2D map; uniform float dim; varying vec2 vU; void main(){ float a=texture2D(map,vU).a; if(a<.02) discard; gl_FragColor=vec4(vec3(.72)*dim,a*.8); }' }));
}

// ---- soft shadow: how much sky each spot on the board can see, worked out once from the heights of the parts ----
export function bakeShade(R, d, parts, done) {
  const k = Math.min(9, 1024 / Math.max(d.w, d.h)), W = Math.round(d.w * k), H = Math.round(d.h * k), hi = Math.max(...d.parts.map(p => p[9])) + 1, opt = { depthBuffer: true, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }, A = new THREE.WebGLRenderTarget(W, H, { ...opt, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }), B = new THREE.WebGLRenderTarget(W, H, { ...opt, depthBuffer: false }), cam = new THREE.OrthographicCamera(0, d.w, -d.h, 0, 0, hi + 5), sc = new THREE.Scene(), old = parts.parent;
  cam.position.set(d.e[0], hi + 2, d.e[1]); cam.rotation.set(-Math.PI / 2, 0, 0); cam.updateMatrixWorld();
  const save = [R.getRenderTarget(), R.getClearColor(new THREE.Color()), R.getClearAlpha()]; sc.overrideMaterial = new THREE.ShaderMaterial({ side: 2, uniforms: { hi: { value: hi } }, vertexShader: 'varying float vY; void main(){ vec4 p=vec4(position,1.);\n#ifdef USE_INSTANCING\np=instanceMatrix*p;\n#endif\nvY=p.y; gl_Position=projectionMatrix*viewMatrix*p; }', fragmentShader: 'uniform float hi; varying float vY; void main(){ float h=clamp((vY-1.6)/hi,0.,.999)*255.; gl_FragColor=vec4(floor(h)/255.,fract(h),0.,1.); }' }); sc.add(parts);
  R.setRenderTarget(A); R.setClearColor(0, 1); R.clear(); R.render(sc, cam); old.add(parts);
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { t: { value: A.texture }, hi: { value: hi }, mm: { value: new THREE.Vector2(1 / d.w, 1 / d.h) } }, vertexShader: 'varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: `uniform sampler2D t; uniform float hi; uniform vec2 mm; varying vec2 vU; float h(vec2 u){ vec2 c=texture2D(t,u).rg; return (c.r*255.+c.g)/255.*hi; }
    void main(){ float h0=h(vU),s=0.,n=0.,j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453); for(int i=0;i<20;i++){ float a=(float(i)+j)*.31416,m=0.; vec2 v=vec2(cos(a),sin(a)); for(int k=1;k<=9;k++){ float r=.16*pow(1.62,float(k)+j-1.); vec2 u=vU+v*r*mm; if(u.x<0.||u.y<0.||u.x>1.||u.y>1.) break; m=max(m,(h(u)-h0)/r); } float w=1.+.7*dot(v,normalize(vec2(-.6,.45))); s+=w*(1.-m/sqrt(1.+m*m)); n+=w; } gl_FragColor=vec4(vec3(mix(.12,1.,pow(s/n,1.15))),1.); }` })), qs = new THREE.Scene(); qs.add(q); q.frustumCulled = false; B.scissorTest = true;
  // done in strips, so the page never stalls
  R.setRenderTarget(B); R.setClearColor(0xffffff, 1); B.scissor.set(0, 0, W, H); R.clear(); R.setRenderTarget(save[0]); R.setClearColor(save[1], save[2]); const N = 12; let i = 0; const strip = () => { const a = Math.floor(H * i / N), b = Math.floor(H * (i + 1) / N); B.scissor.set(0, a, W, b - a); const was = R.getRenderTarget(), ac = R.autoClear; R.autoClear = false; R.setRenderTarget(B); R.render(qs, cam); R.setRenderTarget(was); R.autoClear = ac; if (++i < N) requestAnimationFrame(strip); else { A.dispose(); q.material.dispose(); done() } };
  B.texture.flipY = false; U.shade.value = B.texture; U.size.value.set(d.w, d.h); requestAnimationFrame(strip);
}

// ---- what is under a point on a copper layer: the net's number, or 0 ----
export function netAt(d, l, x, y, g) {
  const G = layerGeo(d, l); let best = g, n = 0;
  if (G.s) { const S = G.s.attributes.seg.array, W = G.s.attributes.wid.array, K = G.s.attributes.net.array; for (let i = 0, j = 0; i < W.length; i++, j += 4) { const r = W[i] / 2 + best, ax = S[j], ay = S[j + 1], bx = S[j + 2], by = S[j + 3]; if (x < Math.min(ax, bx) - r || x > Math.max(ax, bx) + r || y < Math.min(ay, by) - r || y > Math.max(ay, by) + r) continue; const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / L)) : 0, q = Math.hypot(x - ax - t * dx, y - ay - t * dy) - W[i] / 2; if (q < best) { best = q; n = K[i]; if (q <= 0) return n } } }
  if (G.p) { const P = G.p.attributes.position.array, K = G.p.attributes.net.array, X = G.p.index.array; for (let i = 0; i < X.length; i += 3) { const a = X[i] * 3, b = X[i + 1] * 3, c = X[i + 2] * 3, ax = P[a], bx = P[b], cx = P[c]; if ((ax < x && bx < x && cx < x) || (ax > x && bx > x && cx > x)) continue; const ay = P[a + 2], by = P[b + 2], cy = P[c + 2], u = (bx - ax) * (y - ay) - (by - ay) * (x - ax), v = (cx - bx) * (y - by) - (cy - by) * (x - bx), w = (ax - cx) * (y - cy) - (ay - cy) * (x - cx); if ((u >= 0 && v >= 0 && w >= 0) || (u <= 0 && v <= 0 && w <= 0)) return K[X[i]] } }
  return n;
}
// only the copper of some nets, and how long their tracks are
export function netShapes(d, l, want) {
  const G = layerGeo(d, l), out = { length: 0, area: 0 }; if (G.s) { const S = G.s.attributes.seg.array, W = G.s.attributes.wid.array, K = G.s.attributes.net.array, s = [], w = [], k = []; for (let i = 0; i < W.length; i++) if (want.has(K[i])) { const a = S.subarray(i * 4, i * 4 + 4), L = Math.hypot(a[2] - a[0], a[3] - a[1]); s.push(...a); w.push(W[i]); k.push(K[i]); out.length += L } if (w.length) out.s = strokeGeo(new Float32Array(s), new Float32Array(w), new Float32Array(k)) }
  if (G.p) { const P = G.p.attributes.position.array, K = G.p.attributes.net.array, X = G.p.index.array, x = []; for (let i = 0; i < X.length; i += 3) if (want.has(K[X[i]])) { const [a, b, c] = [X[i] * 3, X[i + 1] * 3, X[i + 2] * 3]; out.area += Math.abs((P[b] - P[a]) * (P[c + 2] - P[a + 2]) - (P[c] - P[a]) * (P[b + 2] - P[a + 2])) / 2; x.push(X[i], X[i + 1], X[i + 2]) } if (x.length) { const map = new Map(), p = [], k = [], y = new Uint32Array(x.length); x.forEach((v, i) => { let n = map.get(v); if (n == null) { map.set(v, n = k.length); p.push(P[v * 3], 0, P[v * 3 + 2]); k.push(K[v]) } y[i] = n }); out.p = areaGeo(new Float32Array(p), new Float32Array(k), y) } } return out;
}
export const drop = g => { if (!g) return; if (g.isInstancedBufferGeometry) { g.index = null; delete g.attributes.position; delete g.attributes.normal } g.dispose() };   // those three are shared

// ---- sims: colour ramps, and a face of the board ----
export const RAMPS = { heat: ['#1b0c2e', '#4a1259', '#8c1f5c', '#c93b45', '#f0702c', '#fbb041', '#fdf3b0'], emi: ['#10142e', '#22377c', '#2b68bb', '#3fa6dc', '#8fdfee', '#f2fdff'] };
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); export const rampAt = (k, t) => { const c = RAMPS[k], x = Math.min(1, Math.max(0, t)) * (c.length - 1), i = Math.min(c.length - 2, Math.floor(x)), a = rgb(c[i]), b = rgb(c[i + 1]); return a.map((v, j) => Math.round(v + (b[j] - v) * (x - i))) };
const tex = (a, w, h, fmt) => { const t = new THREE.DataTexture(a, w, h, fmt); t.minFilter = t.magFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; return t };
export const rampTex = k => tex(new Uint8Array(Array.from({ length: 256 }, (_, i) => [...rampAt(k, i / 255), 255]).flat()), 256, 1, THREE.RGBAFormat);
export const faceTex = (a, nx, ny) => tex(a, nx, ny, THREE.RedFormat);
// The stored field has 255 steps. Away from the copper it is smooth, so the steps are smoothed out there; close to it nothing is touched.
function soften(a, v) { const n = a.length, sx = 1, sy = v.nx, sz = v.nx * v.ny, w = Float32Array.from({ length: v.nz }, (_, k) => { const z = v.z0 + (k + .5) * v.d, h = Math.max(z - TOP, -z); return Math.min(1, Math.max(0, (h - 1.2) / 2.5)) }); let A = Float32Array.from(a), B = new Float32Array(n); for (let pass = 0; pass < 2; pass++) for (const s of [sx, sy]) { for (let i = 0; i < n; i++) { const t = w[(i / sz) | 0], x = s == 1 ? i % sy : ((i % sz) / sy) | 0, m = s == 1 ? v.nx : v.ny; B[i] = !t || !x || x == m - 1 ? A[i] : A[i] * (1 - t / 2) + (A[i - s] + A[i + s]) * t / 4 } [A, B] = [B, A] } const H = new Uint16Array(n), f = THREE.DataUtils.toHalfFloat, T = softTable ??= Uint16Array.from({ length: 4081 }, (_, i) => f(i / 4080)); for (let i = 0; i < n; i++) H[i] = T[Math.round(A[i] * 16)]; return H }
let softTable = null;
// The field as nested shells, each one a fixed step stronger than the last.
export function volume(d) {
  const u = { vol: { value: null }, lo: { value: new THREE.Vector3() }, sz: { value: new THREE.Vector3(1, 1, 1) }, bd: { value: new THREE.Vector4() }, steps: { value: 7 }, ramp: U.ramp, op: { value: 1 } };
  const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.ShaderMaterial({ side: THREE.BackSide, transparent: true, depthTest: false, depthWrite: false, uniforms: u, vertexShader: 'varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader: `precision highp sampler3D; uniform sampler3D vol; uniform sampler2D ramp; uniform vec3 lo,sz; uniform vec4 bd; uniform float steps,op; varying vec3 vW;
    float F(vec3 w){ vec3 q=(w-lo)/sz; return texture(vol,q.xzy).r; } vec3 C(float s){ return texture2D(ramp,vec2(s*.996+.002,.5)).rgb; }
    void main(){ vec3 o=cameraPosition,r=normalize(vW-o),a=(lo-o)/r,b=(lo+sz-o)/r,p=min(a,b),q=max(a,b); float t0=max(max(p.x,p.y),max(p.z,0.)),t1=min(q.x,min(q.y,q.z)); if(t1<=t0) discard;
      for(int i=0;i<2;i++){ float y=i==0?${TOP}:0.; if((i==0)==(r.y<0.)){ float t=(y-o.y)/r.y; vec2 g=(o+r*t).xz; if(t>t0&&t<t1&&g.x>bd.x&&g.y>bd.y&&g.x<bd.z&&g.y<bd.w)t1=t; } }
      const int N=110; float dt=(t1-t0)/float(N),was=F(o+r*t0),A=0.; vec3 c=vec3(0.);
      for(int i=1;i<=N;i++){ float t=t0+dt*float(i),s=F(o+r*t),n0=floor(min(was,s)*steps),n1=floor(max(was,s)*steps);
        if(n1>n0){ vec3 w=o+r*(t-dt*.5),g=vec3(F(w+vec3(1.,0.,0.))-F(w-vec3(1.,0.,0.)),F(w+vec3(0.,1.,0.))-F(w-vec3(0.,1.,0.)),F(w+vec3(0.,0.,1.))-F(w-vec3(0.,0.,1.))); g=normalize(g+1e-6); float f=1.-abs(dot(g,r)),k=n1/steps,e=min(min(min(w.x-lo.x,lo.x+sz.x-w.x),min(w.z-lo.z,lo.z+sz.z-w.z)),min(w.y-lo.y,lo.y+sz.y-w.y)),al=(.05+.34*f*f)*(.55+.75*k)*smoothstep(0.,5.,e); c+=(1.-A)*al*(C(k)*(.8+.5*max(-g.y,0.))+.06); A+=(1.-A)*al; if(A>.97) break; }
        was=s; }
      if(A<.004) discard; gl_FragColor=vec4(c/A,A*op); }` })); m.frustumCulled = false; m.renderOrder = 600; m.visible = false;
  let t3 = null; m.fill = (a, v, root, levels) => { a = soften(a, v); if (!t3) { t3 = new THREE.Data3DTexture(a, v.nx, v.ny, v.nz); t3.format = THREE.RedFormat; t3.type = THREE.HalfFloatType; t3.minFilter = t3.magFilter = THREE.LinearFilter; t3.unpackAlignment = 1; u.vol.value = t3 } t3.image.data = a; t3.needsUpdate = true; u.steps.value = levels; u.lo.value.set(v.x0 + root.x, v.z0, v.y0 + root.z); u.sz.value.set(v.nx * v.d, v.nz * v.d, v.ny * v.d); u.bd.value.set(d.e[0] + root.x, d.e[1] + root.z, d.e[2] + root.x, d.e[3] + root.z); m.scale.copy(u.sz.value); m.position.copy(u.lo.value).addScaledVector(u.sz.value, .5) };
  m.u = u; return m;
}
