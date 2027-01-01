/* 会場。写真資料（大会のセンターコート）を手がかりに、青いコート、紺の幕、青い椅子のスタンド、椰子を組む */
import * as THREE from '../lib/three.module.min.js';
import { C, netH } from './game.js';
import { cl } from './sculpt.js';
import { unpack } from './pack.js';

export const SUN = new THREE.Vector3(7.5, 12.5, 6.5).normalize();
let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.8, metalness: 0, ...o });
export function merge(list) { // [geometry, Matrix4?, color?]
  let nv = 0, ni = 0; for (const [g] of list) { nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
  const p = new Float32Array(nv * 3), n = new Float32Array(nv * 3), c = new Float32Array(nv * 3), ix = new Uint32Array(ni); let o = 0, q = 0; const v = V(0, 0, 0), nm = new THREE.Matrix3();
  for (const [g, m, col] of list) {
    const a = g.attributes, k = a.position.count; if (m) nm.getNormalMatrix(m);
    for (let i = 0; i < k; i++) { v.fromBufferAttribute(a.position, i); if (m) v.applyMatrix4(m); v.toArray(p, (o + i) * 3); v.fromBufferAttribute(a.normal, i); if (m) v.applyMatrix3(nm).normalize(); v.toArray(n, (o + i) * 3); if (col) col.toArray(c, (o + i) * 3); else if (a.color) { c[(o + i) * 3] = a.color.getX(i); c[(o + i) * 3 + 1] = a.color.getY(i); c[(o + i) * 3 + 2] = a.color.getZ(i); } else c.fill(1, (o + i) * 3, (o + i) * 3 + 3); }
    if (g.index) for (let i = 0; i < g.index.count; i++) ix[q++] = g.index.getX(i) + o; else for (let i = 0; i < k; i++) ix[q++] = i + o;
    o += k;
  }
  const r = new THREE.BufferGeometry(); r.setAttribute('position', new THREE.BufferAttribute(p, 3)); r.setAttribute('normal', new THREE.BufferAttribute(n, 3)); r.setAttribute('color', new THREE.BufferAttribute(c, 3)); r.setIndex(new THREE.BufferAttribute(ix, 1)); return r;
}
const M = (x, y, z, sx = 1, sy = 1, sz = 1, ry = 0, rx = 0, rz = 0) => new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), V(sx, sy, sz));
const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14);
const bar = (a, b, r) => { const d = V(...b).sub(V(...a)), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize()); return [cyl, new THREE.Matrix4().compose(V(...a).addScaledVector(d, 0.5), q, V(r, d.length(), r))]; };
/* 遠くの物は軽い材質にする */
const lam = (o) => { const m = new THREE.MeshLambertMaterial(o); m.color.multiplyScalar(1.22); return m; };
const col = (h) => new THREE.Color(h);

function grain(size, amp, blot) {
  const cv = document.createElement('canvas'); cv.width = cv.height = size; const x = cv.getContext('2d'), im = x.createImageData(size, size);
  const W = 16, lat = Array.from({ length: W * W }, rnd), sm = (t) => t * t * (3 - 2 * t);
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    const fx = (i / size) * W, fy = (j / size) * W, a = Math.floor(fx), b = Math.floor(fy), u = sm(fx - a), w = sm(fy - b), g = (p, q) => lat[(p % W) + (q % W) * W];
    const lo = (g(a, b) * (1 - u) + g(a + 1, b) * u) * (1 - w) + (g(a, b + 1) * (1 - u) + g(a + 1, b + 1) * u) * w;
    const v = 255 - (rnd() * amp + lo * blot), k = (i + j * size) * 4; im.data[k] = im.data[k + 1] = im.data[k + 2] = v; im.data[k + 3] = 255;
  }
  x.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
}
/* 砂を混ぜた塗装の細かいざらつき（法線マップ） */
function grit() {
  const n = 256, h = Float32Array.from({ length: n * n }, () => rnd() ** 3), cv = document.createElement('canvas'); cv.width = cv.height = n; const x = cv.getContext('2d'), im = x.createImageData(n, n), at = (i, j) => h[((i + n) % n) + ((j + n) % n) * n];
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const dx = at(i - 1, j) - at(i + 1, j) + (at(i - 1, j + 1) - at(i + 1, j + 1)) * 0.5, dy = at(i, j - 1) - at(i, j + 1) + (at(i + 1, j - 1) - at(i + 1, j + 1)) * 0.5, l = Math.hypot(dx, dy, 1.4), k = (i + j * n) * 4; im.data[k] = (dx / l * 0.5 + 0.5) * 255; im.data[k + 1] = (dy / l * 0.5 + 0.5) * 255; im.data[k + 2] = (1.4 / l * 0.5 + 0.5) * 255; im.data[k + 3] = 255; }
  x.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
}
/* 靴の擦れ跡。よく動くベースラインとキッチン際に集める */
function scuffs() {
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 1536; const x = cv.getContext('2d'), px = (a) => (a / 16.8 + 0.5) * 1024, pz = (a) => ((a + 11.6) / 25.1) * 1536; x.fillStyle = '#fff'; x.fillRect(0, 0, 1024, 1536); x.lineCap = 'round';
  for (let i = 0; i < 90; i++) { const s = rnd() < 0.5 ? -1 : 1, near = rnd() < 0.55, z = s * (near ? 6.9 + (rnd() - 0.5) * 1.7 : 2.6 + (rnd() - 0.4) * 1.3), a = (rnd() - 0.5) * 5.4, th = rnd() * 6.3, l = 6 + rnd() * 16; x.strokeStyle = 'rgba(28,38,62,' + (0.05 + rnd() * 0.12) + ')'; x.lineWidth = 0.9 + rnd() * 1.8; x.beginPath(); x.moveTo(px(a), pz(z)); x.quadraticCurveTo(px(a) + Math.cos(th) * l * 0.5 + 2, pz(z) + Math.sin(th) * l * 0.5 + 2, px(a) + Math.cos(th) * l, pz(z) + Math.sin(th) * l); x.stroke(); }
  const t = new THREE.CanvasTexture(cv); t.flipY = false; t.anisotropy = 8; return t;
}
function plane(x0, z0, x1, z1, y, mat, order, tile) {
  const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0); g.rotateX(-Math.PI / 2); g.translate((x0 + x1) / 2, y, (z0 + z1) / 2);
  if (tile) { const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / tile, p.getZ(i) / tile); }
  const m = new THREE.Mesh(g, mat); m.receiveShadow = true; m.renderOrder = order; return m;
}
export function skyMaterial(bake = false) {
  return new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { t: { value: 0 }, sun: { value: SUN } },
    vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
    fragmentShader: `varying vec3 d;uniform float t;uniform vec3 sun;
float h(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
void main(){vec3 v=normalize(d);float y=max(v.y,0.);
vec3 c=mix(vec3(.50,.73,.93),vec3(.06,.235,.62),pow(clamp(y*1.25,0.,1.),.62));
c=mix(c,vec3(.80,.89,.96),exp(-y*7.5)*.75);
vec2 q=v.xz/(y+.22)*1.5+vec2(t*.004,0.);
float er=fb(q*6.5+7.)-.5;float cu=fb(q*1.25+vec2(3.7,1.2))+er*.17,de=smoothstep(.545,.625,cu+.05*sin(q.x*.7));
float li=clamp((cu-er*.17-fb(q*1.25+vec2(3.7,1.2)+normalize(sun.xz)*.11))*3.2+.66+er*.5,0.,1.);
vec3 cc=mix(vec3(.60,.69,.80),vec3(1.0,.985,.96),li);
c=mix(c,cc,de*smoothstep(.015,.12,y)*.96);
float ci=smoothstep(.48,.9,fb(q*vec2(.35,1.5)+9.))*.3;c=mix(c,vec3(.95,.97,1.),ci*smoothstep(.1,.4,y)*(1.-de));
float sd=max(dot(v,sun),0.);c+=vec3(1.,.86,.62)*(pow(sd,420.)*3.+pow(sd,9.)*.09);
gl_FragColor=vec4(c,1.);
${bake ? 'gl_FragColor=sRGBTransferOETF(gl_FragColor);' : '#include <colorspace_fragment>'}
}` });
}
/* 雲の計算は重いので、最初に 1 度だけ立方体の絵に焼く。毎フレームは、それを引くだけにする */
function bakedSky(renderer) {
  const rt = new THREE.WebGLCubeRenderTarget(1024, { generateMipmaps: false, minFilter: THREE.LinearFilter }), sc = new THREE.Scene(), m = skyMaterial(true); sc.add(new THREE.Mesh(new THREE.SphereGeometry(10, 32, 20), m));
  const paint = () => new THREE.CubeCamera(0.1, 50, rt).update(renderer, sc); paint();
  const mat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { m: { value: rt.texture }, t: m.uniforms.t },
    vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
    fragmentShader: 'varying vec3 d;uniform samplerCube m;void main(){gl_FragColor=textureCube(m,d);}' });
  return { mat, paint };
}
function sign(text, w, h, font, colr = '#f4f6fb') {
  const cv = document.createElement('canvas'), k = 256; cv.width = Math.round(w * k); cv.height = Math.round(h * k); const x = cv.getContext('2d');
  x.fillStyle = colr; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = font.replace('$', Math.round(cv.height * 0.8)); const m = x.measureText(text).width; if (m > cv.width) x.font = font.replace('$', Math.round(cv.height * 0.8 * cv.width / m));
  x.fillText(text, cv.width / 2, cv.height / 2); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const me = new THREE.Mesh(new THREE.PlaneGeometry(w, h), std({ map: t, transparent: true, roughness: 0.9, depthWrite: false })); me.renderOrder = 3; return me;
}
const DISP = '900 $px "Avenir Next","Futura","Helvetica Neue","Arial Black",sans-serif', DISPI = 'italic 900 $px "Avenir Next","Futura","Helvetica Neue","Arial Black",sans-serif';

/* 椅子：角を落とした背もたれと座面（数が多いので面は最小限） */
function seatGeo() {
  const s = new THREE.Shape(), w = 0.215, h = 0.33, r = 0.055; s.moveTo(-w, 0); s.lineTo(w, 0); s.lineTo(w, h - r); s.quadraticCurveTo(w, h, w - r, h); s.lineTo(-w + r, h); s.quadraticCurveTo(-w, h, -w, h - r);
  const o = { depth: 0.03, bevelEnabled: false, curveSegments: 2 }, b = new THREE.ExtrudeGeometry(s, o), c = new THREE.ExtrudeGeometry(s, o), wh = col('#ffffff'), dim = col('#b4bccb'); // 座面と脚は、隙間の暗さを見込んで落とす
  return merge([[b, M(0, 0.47, -0.25, 1, 1, 1, 0, -0.12), wh], [c, M(0, 0.42, -0.22, 1, 1.2, 1, 0, Math.PI / 2), dim], [box, M(0, 0.2, -0.1, 0.05, 0.4, 0.26), col('#5d6675')]]);
}

/* 椰子：幹と、小葉まで分けた葉 */
function palm() {
  const L = [], tr = col('#8d7a63'), pts = [V(0, 0, 0), V(0.12, 2.2, 0.05), V(0.42, 4.6, 0.12), V(0.62, 6.6, 0.1)], cu = new THREE.CatmullRomCurve3(pts), tg = new THREE.TubeGeometry(cu, 26, 0.13, 9);
  { const p = tg.attributes.position, cs = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const k = 0.8 + 0.28 * ((Math.floor(p.getY(i) / 0.25) * 0.37) % 1); cs[i * 3] = tr.r * k; cs[i * 3 + 1] = tr.g * k; cs[i * 3 + 2] = tr.b * k; } tg.setAttribute('color', new THREE.BufferAttribute(cs, 3)); } L.push([tg]);
  const pos = [], nor = [], cc = [], top = V(0.62, 6.6, 0.1);
  const g1 = col('#4f7f38'), g2 = col('#8bab4c'), dry = col('#a98f55');
  for (let f = 0; f < 21; f++) {
    const a = f * 2.39996, el = f < 6 ? 1.15 : f < 14 ? 0.55 : -0.05, len = 2.1 + rnd() * 0.55, dir = V(Math.cos(a), 0, Math.sin(a)), sd = V(-dir.z, 0, dir.x), base = f > 18 ? dry : g1.clone().lerp(g2, rnd() * 0.7);
    const at = (t) => top.clone().addScaledVector(dir, len * t * Math.cos(el) * 0.95).add(V(0, len * (Math.sin(el) * t - t * t * (0.62 + (el < 0.2 ? 0.3 : 0))), 0));
    for (let i = 1; i < 26; i++) { const t = i / 26, p = at(t), nx = at(Math.min(1, t + 0.04)).sub(p).normalize(), ll = 0.52 * Math.sin(Math.PI * Math.min(1, t * 0.86 + 0.13)) + 0.06;
      for (const m of [-1, 1]) { const tip = p.clone().addScaledVector(sd, m * ll * 0.86).addScaledVector(nx, ll * 0.5).add(V(0, -ll * (0.3 + rnd() * 0.25), 0)), w = nx.clone().multiplyScalar(0.034), nn = V(0, 1, 0).addScaledVector(sd, -m * 0.45).addScaledVector(dir, 0.2).normalize(), k = base.clone().multiplyScalar(0.85 + rnd() * 0.3);
        for (const q of [p.clone().sub(w), p.clone().add(w), tip]) { pos.push(q.x, q.y, q.z); nor.push(nn.x, nn.y, nn.z); cc.push(k.r, k.g, k.b); } } }
  }
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); lg.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); lg.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3)); L.push([lg]);
  return merge(L);
}
/* 広葉樹：葉の小片を房ごとに集める。法線は房の中心から外向きにして、丸く陰影を付ける */
function tree(kind) {
  const L = [], pos = [], nor = [], cc = [], H = kind ? 6.4 : 5.4, trc = col('#5b4a3a');
  L.push([...bar([0, 0, 0], [0.1, H * 0.6, 0], 0.13), trc]); for (let i = 0; i < 5; i++) { const a = i * 1.3; L.push([...bar([0.05, H * 0.42 + i * 0.12, 0], [Math.cos(a) * 1.1, H * 0.66 + i * 0.12, Math.sin(a) * 1.1], 0.05), trc]); }
  const cl2 = []; for (let i = 0; i < 17; i++) { const a = i * 2.4, r = Math.sqrt((i + 0.5) / 17) * (kind ? 1.35 : 1.75), y = H * 0.74 + (1 - (r / 1.8) ** 2) * (kind ? 1.6 : 1.05) * (rnd() * 0.8 + 0.3) - 0.3; cl2.push([V(Math.cos(a) * r, y, Math.sin(a) * r), 0.62 + rnd() * 0.34]); }
  const a0 = col(kind ? '#3f6b35' : '#4c7a35'), a1 = col(kind ? '#6b9447' : '#86a548'), mid = V(0, H * 0.78, 0);
  const core = new THREE.IcosahedronGeometry(1, 1), dk = col(kind ? '#38602a' : '#436a2c'); for (const [c, r] of cl2) L.push([core, M(c.x, c.y, c.z, r * 0.8, r * 0.74, r * 0.8), dk]); // 葉の奥の暗がり
  for (const [c, r] of cl2) for (let i = 0; i < 80; i++) {
    const u = rnd() * 2 - 1, th = rnd() * 6.283, s = Math.sqrt(1 - u * u), d = V(s * Math.cos(th), u, s * Math.sin(th)), p = c.clone().addScaledVector(d, r * (0.76 + rnd() * 0.15));
    const nn = d.clone().multiplyScalar(0.7).add(p.clone().sub(mid).normalize().multiplyScalar(0.7)).normalize(), t1 = V(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).cross(nn).normalize(), t2 = nn.clone().cross(t1), z = 0.09 + rnd() * 0.075;
    const k = a0.clone().lerp(a1, cl(0.45 + d.y * 0.4 + (rnd() - 0.5) * 0.5, 0, 1)).multiplyScalar(cl(0.62 + (p.y - H * 0.6) * 0.2, 0.55, 1.05));
    const A = p.clone().addScaledVector(t1, -z), Bq = p.clone().addScaledVector(t2, -z * 0.55), Cq = p.clone().addScaledVector(t1, z), Dq = p.clone().addScaledVector(t2, z * 0.55);
    for (const q of [A, Bq, Cq, A, Cq, Dq]) { pos.push(q.x, q.y, q.z); nor.push(nn.x, nn.y, nn.z); cc.push(k.r, k.g, k.b); }
  }
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); lg.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); lg.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3)); L.push([lg]); return merge(L);
}

export function buildStage(scene, renderer) {
  const PR = unpack('props'), S = { t: 0, cheer: 0 };
  /* 光 */
  const sun = new THREE.DirectionalLight('#fff1da', 3.3); sun.position.copy(SUN).multiplyScalar(26); sun.target.position.set(0, 0, -1.2); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 12, bottom: -10, near: 4, far: 46 }); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.018; sun.shadow.radius = 2.4;
  scene.add(sun, sun.target); S.sun = sun;
  scene.add(new THREE.HemisphereLight('#d3e4ff', '#a9b7b4', 1.0));
  /* 空 */
  const bs = bakedSky(renderer), sky = new THREE.Mesh(new THREE.SphereGeometry(60, 32, 20), bs.mat); S.repaintSky = bs.paint; sky.renderOrder = 5; /* 手前の物に隠れる所は描かない */ sky.frustumCulled = false; scene.add(sky); S.sky = sky;

  /* 床 */
  const gr = grain(512, 30, 7);
  scene.add(plane(-60, -60, 60, 40, -0.02, new THREE.MeshLambertMaterial({ color: '#c9c4b8', map: gr }), 0, 5));
  /* 競技面は 1 枚の板。色分けと線は画素ごとに計算して、どの距離でもくっきり出す */
  const fm = std({ map: gr, roughness: 0.83, normalMap: grit(), normalScale: new THREE.Vector2(0.55, 0.55) }); fm.normalMap.repeat.set(4, 4);
  fm.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { cO: { value: col('#83bdb1') }, cC: { value: col('#4c74b4') }, cK: { value: col('#7ba4d8') }, cL: { value: col('#f6f7f5') }, uS: { value: scuffs() } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vG;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvG=position.xz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec2 vG;uniform vec3 cO,cC,cK,cL;uniform sampler2D uS;
float ins(float d,float w){return clamp(.5-d/max(w,1e-5),0.,1.);}
float bnd(float d,float h,float w){return clamp((min(d+h+w*.5,w)-max(d-h+w*.5,0.))/max(w,1e-5),0.,1.);}`).replace('#include <map_fragment>', `{vec2 p=vG,a=abs(p),w=fwidth(p);const float W=${C.HW.toFixed(3)},L=${C.HL.toFixed(3)},K=${C.KITCHEN.toFixed(3)},H=.0254;
float ix=ins(a.x-W,w.x),iz=ins(a.y-L,w.y);vec3 c=mix(cO,cC,ix*iz);c=mix(c,cK,ix*ins(a.y-K,w.y));
float l=max(bnd(a.x-W+H,H,w.x)*iz,max(bnd(a.y-L+H,H,w.y),bnd(a.y-K+H,H,w.y))*ix);l=max(l,bnd(p.x,H,w.x)*ins(K-a.y,w.y)*iz);float wr=texture2D(map,p*.37).r*texture2D(map,p*1.9+.3).r;c=mix(c,cL,l*(.8+.2*smoothstep(.70,.84,wr)));c*=.965+.07*texture2D(map,p*.06).r;float wd=min(8.5-a.x,min(p.y+11.7,length(max(abs(p-vec2(-7.4,p.y<0.?-2.6:2.4))-vec2(.2,.85),0.))+.12));c*=1.-.42*exp(-max(wd,0.)*2.6);
diffuseColor.rgb=c*texture2D(map,vMapUv).rgb*texture2D(uS,vec2(p.x/16.8+.5,(p.y+11.6)/25.1)).rgb;}`);
  };
  scene.add(plane(-8.4, -11.6, 8.4, 13.5, 0, fm, 0, 3.1));
  // コート脇の会場名
  for (const [x, r] of [[-5.2, Math.PI / 2], [5.2, -Math.PI / 2]]) { const t = sign('KITCHEN CUP', 4.6, 0.72, DISPI, '#e9f6f2'); t.material.opacity = 0.62; t.rotation.set(-Math.PI / 2, 0, r); t.position.set(x, 0.004, 3.7); t.receiveShadow = true; scene.add(t); }

  /* 幕：奥はゆるく曲げてつなぐ */
  const navy = '#2a3c68', wz = -11.7, wx = 8.5, wh = 1.95, cr = 2.2, path = [V(-wx, 0, 6.5), V(-wx, 0, wz + cr)]; for (let i = 1; i < 9; i++) { const a = Math.PI + (i / 9) * Math.PI / 2; path.push(V(-wx + cr + Math.cos(a) * cr, 0, wz + cr + Math.sin(a) * cr)); } path.push(V(-wx + cr, 0, wz), V(wx - cr, 0, wz)); for (let i = 1; i < 9; i++) { const a = -Math.PI / 2 + (i / 9) * Math.PI / 2; path.push(V(wx - cr + Math.cos(a) * cr, 0, wz + cr + Math.sin(a) * cr)); } path.push(V(wx, 0, wz + cr), V(wx, 0, 6.5));
  { const p = [], ix = [], hs = (q) => (q.z > wz + cr + 0.2 ? 1.05 : wh), H = path.map(hs); let n = 0; for (let i = 0; i < path.length - 1; i++) { const a = path[i], b = path[i + 1], h = Math.max(Math.min(H[i], H[i + 1]), 1.05); const hh = a.z > wz + cr + 0.01 || b.z > wz + cr + 0.01 ? 1.05 : wh; void h; p.push(a.x, 0, a.z, b.x, 0, b.z, b.x, hh, b.z, a.x, hh, a.z); ix.push(n, n + 1, n + 2, n, n + 2, n + 3); n += 4; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); const m = new THREE.Mesh(g, std({ color: navy, roughness: 0.92, side: THREE.DoubleSide })); m.receiveShadow = true; m.castShadow = true; scene.add(m); }
  const trim = []; for (let i = 0; i < path.length - 1; i++) { const a = path[i], b = path[i + 1], hh = a.z > wz + cr + 0.01 || b.z > wz + cr + 0.01 ? 1.05 : wh; trim.push([...bar([a.x, hh, a.z], [b.x, hh, b.z], 0.028), col('#1b2a50')]); trim.push([...bar([a.x, 0.03, a.z], [b.x, 0.03, b.z], 0.03), col('#0b132a')]); }
  { const t = sign('KITCHEN CUP', 4.4, 0.62, DISPI); t.position.set(0, 1.22, wz + 0.02); scene.add(t); const a = sign('DINK & DRIVE', 2.1, 0.34, DISP, '#8fd6ca'); a.position.set(-4.3, 1.2, wz + 0.02); scene.add(a); const b = sign('noguchy.me', 2.0, 0.42, '700 $px "Avenir Next","Helvetica Neue",sans-serif', '#ffd84a'); b.position.set(4.3, 1.2, wz + 0.02); scene.add(b); }
  [['DINK & DRIVE', -1, -6], ['KITCHEN CUP', -1, -1.4], ['noguchy.me', -1, 3], ['noguchy.me', 1, -6], ['KITCHEN CUP', 1, -1.4], ['DINK & DRIVE', 1, 3]].forEach(([t, sd, z]) => { const a = sign(t, 2.3, 0.4, DISP, t[0] === 'n' ? '#ffd84a' : '#e9eefb'); a.position.set(sd * (wx - 0.02), 0.56, z); a.rotation.y = -sd * Math.PI / 2; scene.add(a); });

  /* スタンド */
  const far = [], alu = col('#c3c8cf'), alu2 = col('#9aa2ad'), seats = [], people = [];
  const stand = (cx, cz, ry, rows, wide, y0) => {
    const base = new THREE.Matrix4().compose(V(cx, 0, cz), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), ry), V(1, 1, 1)), add = (g, m, c) => far.push([g, base.clone().multiply(m), c]);
    for (let r = 0; r < rows; r++) { const y = y0 + r * 0.42, z = -r * 0.82 - 0.5; add(box, M(0, y - 0.03, z, wide, 0.06, 0.84), alu); add(box, M(0, y - 0.24, z + 0.4, wide, 0.38, 0.03), alu2);
      const n = Math.floor(wide / 0.56); for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * 0.56; if (Math.abs(Math.abs(x) - wide * 0.27) < 0.42) continue; seats.push(base.clone().multiply(M(x, y, z - 0.05))); if (rnd() < 0.5) people.push(base.clone().multiply(M(x + (rnd() - 0.5) * 0.06, y + 0.4, z - 0.02, 1, 0.92 + rnd() * 0.16, 1, (rnd() - 0.5) * 0.9, (rnd() - 0.35) * 0.3, (rnd() - 0.5) * 0.14))); } }
    const f = y0 - 0.02; for (let i = 0; i <= wide / 1.6; i++) { const x = -wide / 2 + i * 1.6; add(...bar([x, f, 0], [x, f + 0.95, 0], 0.022), alu); } for (const h of [0.95, 0.5]) add(...bar([-wide / 2, f + h, 0], [wide / 2, f + h, 0], 0.024), alu);
    for (const sx of [-1, 1]) for (let r = 0; r <= rows; r++) { const y = y0 + r * 0.42; add(...bar([sx * wide / 2, y - 0.4, -r * 0.82], [sx * wide / 2, y + 0.9, -r * 0.82], 0.02), alu); if (r) add(...bar([sx * wide / 2, y + 0.48, -(r - 1) * 0.82], [sx * wide / 2, y + 0.9, -r * 0.82], 0.022), alu); }
    add(box, M(0, y0 / 2 - 0.05, -0.05, wide, y0 - 0.1, 0.05), col('#263760')); const bh = y0 + rows * 0.42; add(box, M(0, bh / 2 + 0.3, -rows * 0.82 - 0.12, wide, bh + 0.6, 0.06), col('#2f4675'));
  };
  stand(0, wz - 0.5, 0, 6, 15.4, 1.5); stand(-wx - 1.5, -3.2, Math.PI / 2, 5, 13, 1.0); stand(wx + 1.5, -3.2, -Math.PI / 2, 5, 13, 1.0);
  const im = (g, m, list, cast) => { const q = new THREE.InstancedMesh(g, m, list.length); list.forEach((x, i) => q.setMatrixAt(i, x)); q.castShadow = !!cast; q.receiveShadow = !!cast; q.computeBoundingSphere(); scene.add(q); return q; };
  const side = (m) => (m.elements[12] < -9 ? 0 : m.elements[12] > 9 ? 2 : 1), split = (l) => [0, 1, 2].map((k) => l.filter((m) => side(m) === k)); // スタンドごとに分けて、画面に入らない分を描かない
  { const seat = seatGeo(); const sm = lam({ vertexColors: true, color: '#3f78dd' }); for (const l of split(seats)) im(seat, sm, l); }
  /* 観客 */
  { const body = PR.body, hd = PR.head, hr = PR.hair, lg = PR.legs;
    S.stands = split(people).map((group) => {
    const mk = (g, pal) => { const q = im(g, lam({}), group); group.forEach((_, i) => q.setColorAt(i, col(pal[Math.floor(rnd() * pal.length)]).multiplyScalar(0.85 + rnd() * 0.2))); return q; };
    const crowd = [mk(body, ['#f3f1ea', '#e8e4da', '#d95b4a', '#3e6fc4', '#25304d', '#e6b84a', '#78b9ac', '#8a93a3', '#f0a89a', '#5c7f58', '#b9cbe6', '#2f3138'], 0.9), mk(hd, ['#e3b08c', '#c98c66', '#8a5a3e', '#f0c6a5', '#6b4430'], 0.65), mk(hr, ['#2a1c14', '#4a3020', '#8a5e35', '#16120f', '#c9a063', '#f4f3ee', '#d5d3ce', '#3b5fae'], 0.8), mk(lg, ['#27304a', '#cfc7b6', '#4b5872', '#1d1f26', '#e7e3da'], 0.9)];
    return { crowd, people: group.map((m) => ({ m, o: rnd() * 6.28, r: rnd() })) }; }); }
  /* 照明塔、審判台、ベンチ */
  for (const [x, z] of [[-13.6, -15], [13.6, -15]]) { trim.push([...bar([x, 0, z], [x, 11, z], 0.11), alu2]); for (let i = -1; i < 2; i++) trim.push([box, M(x + i * 0.62, 11 + 0.1, z + 0.1, 0.5, 0.34, 0.16, 0, 0.5), col('#e8ecf2')]); trim.push([box, M(x, 10.9, z, 2, 0.08, 0.08), alu2]); }
  { const cx = 5.15, wd = col('#24407e'), w = (a, b, r = 0.026) => trim.push([...bar(a, b, r), alu]); w([cx, 0, -0.42], [cx + 0.25, 1.5, -0.27]); w([cx, 0, 0.42], [cx + 0.25, 1.5, 0.27]); w([cx + 1.05, 0, -0.42], [cx + 0.75, 1.5, -0.27]); w([cx + 1.05, 0, 0.42], [cx + 0.75, 1.5, 0.27]); for (let i = 1; i < 5; i++) w([cx + i * 0.055, i * 0.31, -0.42 + i * 0.03], [cx + i * 0.055, i * 0.31, 0.42 - i * 0.03], 0.02);
    trim.push([box, M(cx + 0.5, 1.52, 0, 0.52, 0.06, 0.58), wd], [box, M(cx + 0.76, 1.86, 0, 0.05, 0.62, 0.56), wd]); w([cx + 0.25, 1.75, -0.29], [cx + 0.76, 1.75, -0.29], 0.02); w([cx + 0.25, 1.75, 0.29], [cx + 0.76, 1.75, 0.29], 0.02); }
  for (const sx of [-1]) for (const z of [-2.6, 2.4]) { const x = sx * 7.4; trim.push([box, M(x, 0.44, z, 0.42, 0.05, 1.7), col('#f0f1ef')], [box, M(x + sx * 0.24, 0.74, z, 0.05, 0.36, 1.7), col('#f0f1ef')]); for (const o of [-0.7, 0.7]) trim.push([box, M(x, 0.21, z + o, 0.38, 0.42, 0.05), alu2]); }
  for (const [x, z, c1] of [[-7.35, -2.1, '#f0ece2'], [-7.4, 1.9, '#1f2c4d']]) { trim.push([PR.bag, M(x, 0.46, z, 1, 1, 1, 0.12), col(c1)]); trim.push([cyl, M(x + 0.55, 0.11, z + 0.3, 0.036, 0.22, 0.036), col('#dff1ff')], [cyl, M(x + 0.55, 0.24, z + 0.3, 0.02, 0.05, 0.02), col('#ff6a4a')]); }
  const tm = new THREE.Mesh(merge(trim), std({ vertexColors: true, roughness: 0.5, metalness: 0.1 })); tm.castShadow = true; tm.receiveShadow = true; scene.add(tm);
  { const m = new THREE.Mesh(merge(far), lam({ vertexColors: true })); m.receiveShadow = true; scene.add(m); } // スタンドは影の範囲の外なので、影は落とさない

  /* 手前側（勝利の場面で振り返ったときだけ見せる） */
  { const back = new THREE.Group(), t = []; const g = (geo, m, c) => t.push([geo, m, c]); g(box, M(0, wh / 2, 13.1, 17, wh, 0.05), col(navy)); for (const s of [-1, 1]) g(box, M(s * wx, 0.52, 9.8, 0.04, 1.05, 6.6), col(navy));
    const st2 = [], pp = []; for (let r = 0; r < 6; r++) { const y = 1.5 + r * 0.42, z = 13.9 + r * 0.82; g(box, M(0, y - 0.03, z, 15.4, 0.06, 0.84), alu); g(box, M(0, y - 0.24, z - 0.4, 15.4, 0.38, 0.03), alu2); for (let i = 0; i < 27; i++) { const x = (i - 13) * 0.56; if (Math.abs(Math.abs(x) - 4.1) < 0.42) continue; st2.push(M(x, y, z + 0.05, 1, 1, 1, Math.PI)); if (rnd() < 0.55) pp.push(M(x, y + 0.4, z + 0.02, 1, 0.92 + rnd() * 0.16, 1, Math.PI + (rnd() - 0.5) * 0.9, (rnd() - 0.65) * 0.3, (rnd() - 0.5) * 0.14)); } }
    for (const h of [0.95, 0.5]) g(...bar([-7.7, 1.5 + h, 13.4], [7.7, 1.5 + h, 13.4], 0.024), alu); for (let i = 0; i < 10; i++) g(...bar([-7.2 + i * 1.6, 1.4, 13.4], [-7.2 + i * 1.6, 2.45, 13.4], 0.022), alu);
    const mm = new THREE.Mesh(merge(t), std({ vertexColors: true, roughness: 0.7 })); mm.receiveShadow = true; back.add(mm); const q = (geo, l, pal, ro) => { const a = new THREE.InstancedMesh(geo, lam({}), l.length); void ro; l.forEach((x, i) => { a.setMatrixAt(i, x); a.setColorAt(i, col(pal[Math.floor(rnd() * pal.length)])); }); a.frustumCulled = false; back.add(a); };
    q(seatGeo(), st2, ['#3f78dd'], 0.5); q(PR.bodyF, pp, ['#f3f1ea', '#d95b4a', '#3e6fc4', '#e6b84a', '#78b9ac', '#f0a89a'], 0.9); q(PR.headF, pp, ['#e3b08c', '#c98c66', '#8a5a3e', '#f0c6a5'], 0.65); q(PR.hairF, pp, ['#2a1c14', '#4a3020', '#8a5e35', '#c9a063'], 0.8); q(PR.legsF, pp, ['#27304a', '#cfc7b6', '#4b5872'], 0.9);
    for (const [s2, z] of [['KITCHEN CUP', 13.06]]) { const a = sign(s2, 4.4, 0.62, DISPI); a.position.set(0, 1.2, z); a.rotation.y = Math.PI; back.add(a); } back.visible = false; scene.add(back); S.back = back; }
  /* 遠くの生け垣と芝 */
  scene.add(plane(-60, -60, 60, -17.6, -0.012, new THREE.MeshLambertMaterial({ color: '#8fb06e', map: gr }), 0, 4));
  { const h = [], g0 = col('#4d6f3f'); const bush = new THREE.IcosahedronGeometry(1, 1), g1 = col('#6b8f4c'); h.push([box, M(0, 0.95, -24.4, 80, 1.9, 0.7), g0]); for (const s of [-1, 1]) h.push([box, M(s * 16.8, 0.95, -8, 0.7, 1.9, 34), g0]);
    const tuft = (x, z) => { for (let q = 0; q < 2; q++) h.push([bush, M(x + (rnd() - 0.5) * 0.4, q ? 1.75 + rnd() * 0.3 : 0.7 + rnd() * 0.5, z + 0.35 * q * 0 + (rnd() - 0.5) * 0.3, 0.62 + rnd() * 0.2, 0.55 + rnd() * 0.22, 0.58 + rnd() * 0.2, rnd() * 3), g0.clone().lerp(g1, 0.25 + rnd() * 0.6)]); };
    for (let x = -26; x < 26; x += 0.85) tuft(x, -24.1); for (const s of [-1, 1]) for (let z = -23; z < 8; z += 0.9) tuft(s * 16.5, z); const m = new THREE.Mesh(merge(h), lam({ vertexColors: true })); scene.add(m); }

  /* 木立 */
  const leafM = lam({ vertexColors: true, side: THREE.DoubleSide });
  const place = (g, l) => l.map(([x, z, s2, r]) => M(x, 0, z, s2, s2, s2, r)).forEach((m) => { const q = new THREE.Mesh(g, leafM); q.matrixAutoUpdate = false; q.matrix.copy(m); scene.add(q); }); // 1 本ずつ、画面に入るものだけ描く
  place(palm(), [[-11.5, -19.5, 1.18, 0.4], [-7.6, -20.5, 0.98, 2.1], [9.6, -20, 1.22, 3.6], [6.2, -21.4, 0.95, 5.1], [15.2, -17, 1.15, 1.2], [-15.8, -16, 1.1, 4.2], [0.8, -22.5, 1.06, 2.9]]);
  const A = [], Bt = []; for (let i = 0; i < 21; i++) { const x = -31 + i * 3.1 + (rnd() - 0.5) * 1.4; (rnd() < 0.5 ? A : Bt).push([x, -25.5 - rnd() * 4, 0.82 + rnd() * 0.42, rnd() * 6]); } for (let i = 0; i < 9; i++) for (const sx of [-1, 1]) (rnd() < 0.5 ? A : Bt).push([sx * (17.5 + rnd() * 3), -18 + i * 3 + rnd(), 0.8 + rnd() * 0.4, rnd() * 6]);
  place(tree(0), A); place(tree(1), Bt);

  /* ネット */
  const NX = 60, NY = 7, px = C.POST_X - 0.05, ng = new THREE.PlaneGeometry(1, 1, NX, NY), nuv = ng.attributes.uv;
  for (let i = 0; i < nuv.count; i++) nuv.setXY(i, (nuv.getX(i) * 2 * px) / 0.045, (nuv.getY(i) * 0.8) / 0.045);
  const cvn = document.createElement('canvas'); cvn.width = cvn.height = 64; { const x = cvn.getContext('2d'); x.fillStyle = 'rgba(16,18,26,0)'; x.fillRect(0, 0, 64, 64); x.strokeStyle = 'rgb(16,18,26)'; x.lineWidth = 9; x.strokeRect(0, 0, 64, 64); x.fillStyle = 'rgb(16,18,26)'; for (const [a, b] of [[0, 0], [64, 0], [0, 64], [64, 64]]) { x.beginPath(); x.arc(a, b, 8, 0, 7); x.fill(); } }
  const ntx = new THREE.CanvasTexture(cvn); ntx.wrapS = ntx.wrapT = THREE.RepeatWrapping; ntx.anisotropy = 16; ntx.colorSpace = THREE.SRGBColorSpace;
  const net = new THREE.Mesh(ng, new THREE.MeshStandardMaterial({ map: ntx, transparent: true, side: THREE.DoubleSide, depthWrite: false, roughness: 0.9 })); net.renderOrder = 6; net.frustumCulled = false; scene.add(net);
  const tg = new THREE.PlaneGeometry(1, 1, NX, 1), tape = new THREE.Mesh(tg, std({ color: '#f7f7f4', roughness: 0.85, side: THREE.DoubleSide })); tape.castShadow = true; tape.frustumCulled = false; tape.renderOrder = 7; scene.add(tape);
  const strap = new THREE.Mesh(new THREE.PlaneGeometry(0.05, C.NET_MID - 0.02), std({ color: '#f1f1ee', side: THREE.DoubleSide })); strap.position.set(0, (C.NET_MID - 0.02) / 2, 0.006); strap.renderOrder = 7; scene.add(strap);
  { const l = [], bk = col('#20232c'); for (const s of [-1, 1]) { l.push([box, M(s * C.POST_X, 0.47, 0, 0.075, 0.94, 0.075), bk], [box, M(s * C.POST_X, 0.05, 0, 0.09, 0.06, 0.9), bk]); for (const z of [-0.4, 0.4]) l.push([cyl, M(s * C.POST_X, 0.045, z, 0.045, 0.03, 0.045, 0, 0, Math.PI / 2), col('#3a3e4a')]); } l.push([box, M(0, 0.075, 0, C.POST_X * 2, 0.05, 0.05), bk]); const m = new THREE.Mesh(merge(l), std({ vertexColors: true, roughness: 0.45 })); m.castShadow = true; m.receiveShadow = true; scene.add(m); }
  { const o = V(-SUN.x / SUN.y, 0, -SUN.z / SUN.y).multiplyScalar(0.86), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-px, 0.005, 0, px, 0.005, 0, px + o.x, 0.005, o.z, -px + o.x, 0.005, o.z], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: '#0b1838', transparent: true, opacity: 0.17, side: THREE.DoubleSide, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -12 })); m.renderOrder = 4; scene.add(m); }
  let hitX = 0, hitA = 0, hitT = 9; S.netHit = (x, a) => { hitX = x; hitA = a; hitT = 0; };
  const shape = () => {
    const a = ng.attributes.position, b = tg.attributes.position, amp = hitA * Math.exp(-hitT * 3.4) * Math.cos(hitT * 17);
    const zf = (x, v) => (Math.sin(x * 2.3) * 0.006 + Math.sin(S.t * 1.3 + x * 1.7) * 0.004) * v * (1 - v) * 4 + amp * Math.exp(-(((x - hitX) / 0.75) ** 2)) * Math.sin(Math.PI * Math.min(1, 0.12 + v * 0.75));
    for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) { const x = (i / NX * 2 - 1) * px, v = 1 - j / NY; a.setXYZ(j * (NX + 1) + i, x, 0.1 + v * (netH(x) - 0.12), zf(x, v)); }
    for (let j = 0; j <= 1; j++) for (let i = 0; i <= NX; i++) { const x = (i / NX * 2 - 1) * px; b.setXYZ(j * (NX + 1) + i, x, netH(x) - j * 0.055, zf(x, 1) + 0.004); }
    a.needsUpdate = b.needsUpdate = true;
  };
  shape(); ng.computeVertexNormals(); tg.computeVertexNormals();
  const tmp = new THREE.Matrix4(), up = new THREE.Matrix4(); let calm = false;
  S.update = (dt) => {
    S.t += dt; hitT += dt; sky.rotation.y = S.t * 0.0006; shape();
    S.cheer = Math.max(0, S.cheer - dt * 0.42);
    if (S.cheer > 0 || !calm) { for (const st of S.stands) { st.people.forEach((p, i) => { const act = p.r < 0.75 ? 1 : 0.2, y = Math.abs(Math.sin(S.t * (6.5 + p.r * 3) + p.o)) * 0.16 * Math.min(1, S.cheer * 1.6) * act; tmp.multiplyMatrices(up.makeTranslation(0, y, 0), p.m); for (const c of st.crowd) c.setMatrixAt(i, tmp); }); for (const c of st.crowd) c.instanceMatrix.needsUpdate = true; } calm = S.cheer <= 0; }
  };
  return S;
}
