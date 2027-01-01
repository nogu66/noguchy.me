/* 選手。骨は平らに並べ（親子なし）、関節の位置を毎フレーム計算して、2 節の逆運動学で手足を届かせる */
import * as THREE from '../lib/three.module.min.js';
import { cl } from './sculpt.js';
import { J, L_ARM, L_LEG, NAMES, B, mx, LOOKS, PARTS, PAINT, SURFACE, RELIEF } from './body.js';
import { unpack } from './pack.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const Q = () => new THREE.Quaternion();
const lerp = (a, b, t) => a + (b - a) * t;
const ss = (a, b, x) => { const t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
/* 基本姿勢での位置をもとに、画素ごとに模様を塗る材質 */
function paintMat(name, look) {
  const f = look.female, col = (h) => new THREE.Color(h), L = look;
  const [a, b, c, k, h, ro] = { skin: [L.skin, L.skin, L.skin, 0, 0, 0.56], shirt: [...L.shirt, 1, f ? 0.95 : 0.872, 0.84], low: [L.short, L.trim, L.short, f ? 1 : 0, f ? 0.672 : 0.6, 0.88], shoe: [L.shoe, L.sole, L.shoe, 0, 0, 0.5], sock: [L.sock, L.trim, L.sock, 0, f ? 0.148 : 0.186, 0.95], hair: [L.hair, L.hair, L.hair, 0, 0, 0.55], cap: [L.cap, L.cap, L.cap, f ? 1 : 0, 0, 0.8] }[name];
  const m = new THREE.MeshStandardMaterial({ roughness: ro, side: name === 'low' ? THREE.DoubleSide : THREE.FrontSide });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uA: { value: col(a) }, uB: { value: col(b) }, uC: { value: col(c) }, uK: { value: k }, uH: { value: h } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;attribute float ao;varying float vAo;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;vAo=ao;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;varying float vAo;uniform vec3 uA,uB,uC;uniform float uK,uH;\n' + RELIEF).replace('#include <color_fragment>', '{vec3 P=vP;' + PAINT[name] + 'diffuseColor.rgb=c;}')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n{vec3 P=vP;roughnessFactor=clamp(' + SURFACE[name].rough + ',.05,1.);}')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n{vec3 P=vP;float px=length(fwidth(P));float h=' + SURFACE[name].bump + ';normal=reliefN(normal,-vViewPosition,h,faceDirection);}')
      .replace('#include <aomap_fragment>', '{float q=smoothstep(.1,.95,vAo);reflectedLight.indirectDiffuse*=mix(.32,1.,q);reflectedLight.indirectSpecular*=q*q;reflectedLight.directDiffuse*=mix(.72,1.,q);}') // 脇の下、あご、つばの下、裾の奥を暗くする
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);totalEmissiveRadiance+=diffuseColor.rgb*fr*' + SURFACE[name].fuzz + ';}');
  };
  if (name === 'skin') { m.emissive.set(a).multiply(col('#ff9d7a')); m.emissiveIntensity = 0.13; } // 日陰でも肌が濁らないように
  m.customProgramCacheKey = () => 'paint-' + name; return m;
}
const HEAD = 1.1; // 遠目にも表情が分かるよう、頭を少し大きく
/* 目と眉と口 */
function faceDecal(look) {
  const g = new THREE.Group(), blk = new THREE.MeshStandardMaterial({ color: '#1d1512', roughness: 0.25 }), wh = new THREE.MeshStandardMaterial({ color: '#fbfaf7', roughness: 0.35 });
  const br = new THREE.MeshStandardMaterial({ color: look.hair, roughness: 0.8 }), lip = new THREE.MeshStandardMaterial({ color: look.female ? '#c4574f' : '#a5604b', roughness: 0.6 });
  const s = new THREE.SphereGeometry(1, 16, 12);
  for (const m of [-1, 1]) {
    const w = new THREE.Mesh(s, wh); w.scale.set(0.0195, 0.0175, 0.008); w.position.set(m * 0.039, 1.654, -0.0985); w.rotation.y = -m * 0.35;
    const p = new THREE.Mesh(s, blk); p.scale.set(0.0118, 0.0142, 0.0055); p.position.set(m * 0.0368, 1.654, -0.1052);
    const h = new THREE.Mesh(s, wh); h.scale.setScalar(0.0034); h.position.set(m * 0.0368 + 0.0035, 1.6595, -0.1105);
    const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.0046, 0.026, 4, 8), br); b.position.set(m * 0.04, 1.6805, -0.1085); b.name = 'brow' + (m > 0 ? 'R' : 'L'); b.rotation.set(0, -m * 0.35, Math.PI / 2 + m * 0.12);
    g.add(w, p, h, b);
  }
  const mo = new THREE.Mesh(new THREE.TorusGeometry(0.0255, 0.0036, 6, 16, Math.PI * 0.62), lip); mo.position.set(0, 1.609, -0.1085); mo.rotation.set(0.12, 0, Math.PI + Math.PI * 0.19); mo.name = 'smile'; g.add(mo);
  const op = new THREE.Group(); op.name = 'open'; const hole = new THREE.Mesh(s, new THREE.MeshStandardMaterial({ color: '#5b1c1c', roughness: 0.7 })), tooth = new THREE.Mesh(s, wh); hole.scale.set(0.031, 0.019, 0.011); tooth.scale.set(0.024, 0.0065, 0.0085); tooth.position.set(0, 0.0085, -0.0062); op.add(hole, tooth); op.position.set(0, 1.598, -0.1035); op.rotation.x = 0.16; op.visible = false; g.add(op);
  return g;
}
/* パドル。握りの中心が原点、面は +y 方向、面の法線は -z */
export function makePaddle(cols) {
  const g = new THREE.Group();
  const sh = new THREE.Shape(), w = 0.098, y0 = 0.085, y1 = 0.335, r = 0.045;
  sh.moveTo(-0.017, y0 - 0.03); sh.quadraticCurveTo(-0.02, y0, -w + 0.028, y0 + 0.028); sh.quadraticCurveTo(-w, y0 + 0.045, -w, y0 + 0.085); sh.lineTo(-w, y1 - r); sh.quadraticCurveTo(-w, y1, -w + r, y1);
  sh.lineTo(w - r, y1); sh.quadraticCurveTo(w, y1, w, y1 - r); sh.lineTo(w, y0 + 0.085); sh.quadraticCurveTo(w, y0 + 0.045, w - 0.028, y0 + 0.028); sh.quadraticCurveTo(0.02, y0, 0.017, y0 - 0.03);
  const core = new THREE.ExtrudeGeometry(sh, { depth: 0.011, bevelEnabled: true, bevelSize: 0.0025, bevelThickness: 0.0025, bevelSegments: 2, curveSegments: 8 }); core.translate(0, 0, -0.0055);
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 320; const x = cv.getContext('2d');
  x.fillStyle = cols[0]; x.fillRect(0, 0, 256, 320);
  x.strokeStyle = 'rgba(255,255,255,.045)'; for (let i = 0; i < 320; i += 5) { x.beginPath(); x.moveTo(0, i); x.lineTo(256, i); x.stroke(); }
  x.fillStyle = cols[1]; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(52 + i * 48, 250 - i * 8); x.bezierCurveTo(40 + i * 48, 170, 120 + i * 40, 150, 100 + i * 48, 56 + i * 16); x.bezierCurveTo(140 + i * 44, 130, 90 + i * 52, 180, 84 + i * 48, 250 - i * 8); x.fill(); }
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
  const uv = core.attributes.uv, ps = core.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, (ps.getX(i) + w) / (2 * w), (ps.getY(i) - 0.055) / 0.28);
  const face = new THREE.MeshStandardMaterial({ map: tx, roughness: 0.62 }), edge = new THREE.MeshStandardMaterial({ color: '#e9ebef', roughness: 0.5 });
  g.add(new THREE.Mesh(core, [face, edge]));
  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.0165, 0.0165, 0.13, 12), new THREE.MeshStandardMaterial({ color: '#f1f0ec', roughness: 0.9 })); grip.scale.z = 0.82; grip.position.y = -0.005;
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.0175, 0.02, 0.014, 12), new THREE.MeshStandardMaterial({ color: '#1a1c22', roughness: 0.7 })); cap.position.y = -0.072; g.add(grip, cap);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; } });
  return g;
}

const _m = new THREE.Matrix4(), _x = V(), _y = V(), _z = V(), _a = V(), _b = V(), _c = V(), _q = Q(), _q2 = Q();
/* y 軸 = 骨の向き、z 軸 = 折れる向き（pole） */
function basis(q, dir, pole) {
  _y.copy(dir).normalize(); _x.crossVectors(_y, pole).normalize(); _z.crossVectors(_x, _y);
  _m.makeBasis(_x, _y, _z); return q.setFromRotationMatrix(_m);
}
function ik(a, t, l1, l2, pole, mid, end) {
  _a.subVectors(t, a); let d = _a.length(); const mxl = (l1 + l2) * 0.999; if (d > mxl) { _a.multiplyScalar(mxl / d); d = mxl; } if (d < 0.08) { _a.multiplyScalar(0.08 / d); d = 0.08; }
  end.copy(a).add(_a); _a.divideScalar(d);
  _b.copy(pole).addScaledVector(_a, -pole.dot(_a)).normalize();
  const c = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), s = Math.sqrt(Math.max(0, 1 - c * c));
  mid.copy(a).addScaledVector(_a, c * l1).addScaledVector(_b, s * l1);
}

export class Athlete {
  constructor(side) {
    this.side = side; this.s = side === 'near' ? 1 : -1; const look = (this.look = LOOKS[side]);
    this.group = new THREE.Group(); // 皮（スキン）は回さない。骨だけを相手側の向きへ回す
    this.root = new THREE.Group(); this.root.rotation.y = this.s > 0 ? 0 : Math.PI; this.group.add(this.root);
    this.bones = NAMES.map((n) => { const b = new THREE.Bone(); b.name = n; b.position.fromArray(n.length === 3 && /[LR]$/.test(n) ? mx({ ua: J.sh, fa: J.el, hd: J.wr, th: J.hp, sh: J.kn, ft: J.an }[n.slice(0, 2)], n.endsWith('L')) : J[n]); this.root.add(b); return b; });
    this.group.updateMatrixWorld(true);
    const inv = this.bones.map((b) => new THREE.Matrix4().makeTranslation(-b.position.x, -b.position.y, -b.position.z));
    const sk = new THREE.Skeleton(this.bones, inv.map((m) => m.multiply(new THREE.Matrix4())));
    this.mats = [];
    const packs = unpack(side); for (const n of PARTS) { const g = packs[n], m = paintMat(n, look); const k = new THREE.SkinnedMesh(g, m); k.bindMode = 'detached'; k.bind(sk, new THREE.Matrix4()); k.frustumCulled = false; k.castShadow = n !== 'sock' && n !== 'hair'; k.receiveShadow = true; this.mats.push(m); this.group.add(k); }
    this.face = faceDecal(look); this.face.position.fromArray(J.head).negate(); this.fh = new THREE.Group(); this.fh.add(this.face); this.root.add(this.fh);
    this.paddle = makePaddle(look.paddle); this.root.add(this.paddle);
    // 骨ごとの基本の向き
    this.rest = {};
    const lim = (n, a, b, pole) => { this.rest[n] = basis(Q(), V().fromArray(b).sub(V().fromArray(a)), V().fromArray(pole)).invert(); };
    for (const m of [0, 1]) { const k = m ? 'L' : 'R'; lim('ua' + k, mx(J.sh, m), mx(J.el, m), [0, 0, 1]); lim('fa' + k, mx(J.el, m), mx(J.wr, m), [0, 0, 1]); lim('th' + k, mx(J.hp, m), mx(J.kn, m), [0, 0, -1]); lim('sh' + k, mx(J.kn, m), mx(J.an, m), [0, 0, -1]); }
    // 手の基本の向き：指の付け根方向＝y、握りの軸＝z（前後）
    this.restHand = [0, 1].map((m) => basis(Q(), V().fromArray(mx(J.hd, m)).sub(V().fromArray(mx(J.wr, m))), V(0, 0, 1)).invert());
    if (look.female) {
      this.tail = []; const hm = new THREE.MeshStandardMaterial({ color: look.hair, roughness: 0.6 });
      const rs = [0.03, 0.038, 0.036, 0.03, 0.021, 0.009];
      this.tailPts = rs.map((_, i) => V(0, 1.7 - i * 0.055, 0.15)); this.tailVel = rs.map(() => V());
      this.tailMesh = new THREE.Mesh(new THREE.BufferGeometry(), hm); this.tailMesh.castShadow = true; this.tailMesh.frustumCulled = false; this.tailR = rs; this.root.add(this.tailMesh); this.initTail();
      const tie = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.0075, 8, 16), new THREE.MeshStandardMaterial({ color: '#ff6a4a', roughness: 0.7 })); tie.position.set(0, 1.722 - J.head[1], 0.135); tie.rotation.x = 0.35; this.fh.add(tie);
    }
    this.pos = V(0, 0, 7); this.vel = V(); this.phase = 0; this.hop = 0; this.yaw = 0; this.cyaw = 0; this.pitch = 0.3; this.roll = 0; this.hipY = 0.86; this.shift = V();
    this.feet = [V(0.24, 0, 7), V(-0.24, 0, 7)]; this.from = [V(), V()]; this.swing = [0, 0]; this.lift = [0, 0]; this.fyaw = [-0.25, 0.25]; this.stepT = [1, 1];
    this.hand = V(0.12, 1.05, 6.6); this.axis = V(-0.3, 0.85, -0.3).normalize(); this.nrm = V(0, 0, -1); this.lh = V(-0.05, 1.05, 6.6); this.sw = null; this.mood = 0; this.moodT = 0; this.look2 = V(0, 1, 0); this.gazeY = 0; this.gazeP = 0; this.prep = 0; this.t = side === 'near' ? 0 : 1.7;
    this.j = Object.fromEntries(['hips', 'spine', 'chest', 'neck', 'head', 'shR', 'shL', 'elR', 'elL', 'wrR', 'wrL', 'hpR', 'hpL', 'knR', 'knL', 'anR', 'anL'].map((n) => [n, V()]));
    this.qh = Q(); this.qc = Q(); this.first = true;
  }
  initTail() {
    const n = this.tailR.length, seg = 10, g = this.tailMesh.geometry, idx = [];
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((n * seg + 1) * 3), 3));
    for (let i = 0; i < n - 1; i++) for (let k = 0; k < seg; k++) { const a = i * seg + k, b = i * seg + ((k + 1) % seg); idx.push(a, a + seg, b, b, a + seg, b + seg); }
    for (let k = 0; k < seg; k++) idx.push((n - 1) * seg + k, n * seg, (n - 1) * seg + ((k + 1) % seg));
    g.setIndex(idx);
  }
  celebrate(win) { this.mood = win ? 1 : -1; this.moodT = 0; }
  split() { if (this.hop <= 0) this.hop = 0.26; }

  update(dt, game) {
    dt = Math.min(dt, 1 / 20); const s = this.s, p = game.pl[this.side], b = game.ball; this.t += dt; this.moodT += dt;
    { const h = this.mood > 0 && this.moodT > 0.1, f = (n) => this.face.getObjectByName(n); f('open').visible = h; f('smile').visible = !h && this.mood >= 0; for (const [n, m] of [['browR', 1], ['browL', -1]]) { const q = f(n); q.position.y = 1.6805 + (h ? 0.006 : 0); q.rotation.z = Math.PI / 2 + m * (this.mood < 0 ? -0.3 : 0.12); } }
    const X = s * p.x, Z = s * p.z, bx = s * b.x, by = b.y, bz = s * b.z;
    const vx = s * p.vx, vz = s * p.vz;
    if (this.first || Math.hypot(X - this.pos.x, Z - this.pos.z) > 1.5) { this.pos.set(X, 0, Z); this.feet[0].set(X + 0.24, 0, Z); this.feet[1].set(X - 0.24, 0, Z); this.hand.set(X + 0.12, 1.05, Z - 0.4); this.lh.set(X - 0.05, 1.05, Z - 0.4); if (this.tailPts) this.tailPts.forEach((q, i) => q.set(X, 1.7 - i * 0.055, Z + 0.15)); this.first = false; }
    const P = this.pos; P.x = X; P.z = Z;
    this.vel.x = damp(this.vel.x, vx, 18, dt); this.vel.z = damp(this.vel.z, vz, 18, dt);
    const sp = Math.hypot(this.vel.x, this.vel.z), run = ss(0.6, 4.2, sp);
    const w = p.sw; if (game.phase === 'serve' && !w) this.mood = 0;
    if (w && w !== this.swRef) { this.swRef = w; this.h0 = this.hand.clone().sub(P); this.ax0 = this.axis.clone(); this.n0 = this.nrm.clone(); }
    if (!w) this.swRef = null;

    /* 次に来る球の横位置から、フォアかバックかを決めて早めに構える */
    let prepT = 0, side = 1;
    const coming = game.phase === 'rally' && !b.dead && b.last !== this.side && b.vz * s > 0;
    if (w) { if (w !== this.sideOf) { this.sideOf = w; this.sideHold = w.type === 'serve' ? 1 : s * w.x - X > -0.1 ? 1 : -1; } side = this.sideHold; } // 振り始めに決めたら、振り終わるまで変えない
    else if (coming) {
      const tt = Math.max(0, (Z - 0.4 - bz) / Math.max(1.5, b.vz * s)); const fx = bx + b.vx * s * tt * 0.9;
      const want = fx - X > (this.sideHold > 0 ? -0.22 : 0.05) ? 1 : -1; this.sideHold = want; side = want;
      prepT = ss(1.0, 0.3, tt) * (by < 2.6 ? 1 : 0.7);
    } else side = this.sideHold || 1;
    if (game.phase === 'serve' && game.server === this.side) prepT = 0;
    this.prep = damp(this.prep, w ? (w.t < w.tc ? 1 : 0) : prepT, 11, dt);
    const pr = this.prep;

    /* スイングの進み具合。0→1 で当たり、1→2 で振り抜き */
    let u = -1; if (w) u = w.t < w.tc ? w.t / w.tc : 1 + (w.t - w.tc) / 0.42;
    const serve = w && w.type === 'serve';
    const cx = w ? s * (w.hx ?? w.x) - X : 0, cy = w ? (w.hy ?? w.y) : 1, cz = w ? s * (w.hz ?? w.z) - Z : 0;
    const inSw = w ? ss(0, 0.7, u) * (1 - ss(1.35, 2.1, u)) : 0;

    /* 腰：低い球は沈み、遠い球へは踏み込む */
    const want = V();
    if (w && !serve) {
      const ax = Math.abs(cx); const need = ax - 0.68; // 腕とラケットで届く距離との差
      want.x = Math.sign(cx || 1) * cl(need, -0.38, 0.72) * inSw; want.z = cl(cz + 0.38, -0.55, 0.3) * inSw;
    } else if (serve) { want.z = -0.12 * ss(0.4, 1.1, u) * (1 - ss(1.4, 2, u)); }
    { const k = w && u < 1.2 ? 38 : 12; this.shift.x = damp(this.shift.x, want.x, k, dt); this.shift.z = damp(this.shift.z, want.z, k, dt); }
    let hy = lerp(0.845, 0.885, run); if (game.phase === 'serve' || game.phase === 'point') hy = 0.905;
    if (coming && by < 1) hy -= 0.03;
    if (w) hy = lerp(hy, serve ? 0.87 : cl(0.6 + cy * 0.26, 0.64, 0.9), inSw);
    if (this.mood < 0 && this.moodT > 0.3) hy = 0.88;
    this.hipY = damp(this.hipY, hy, 14, dt);
    /* 相手が打つ瞬間の小さな跳ね（スプリットステップ） */
    let hop = 0; if (this.hop > 0) { this.hop -= dt; const k = 1 - Math.max(0, this.hop) / 0.26; hop = Math.sin(Math.PI * k) * 0.055 * (1 - run); }
    if (this.mood > 0) { const k = this.moodT; if (k > 0.15 && k < 1.35) hop = Math.abs(Math.sin((k - 0.15) * Math.PI / 0.4)) * 0.1 * (1.35 - k); }

    /* 脚：接地した足は動かさない */
    const hz = lerp(1.7, 2.75, ss(0.5, 5, sp)), duty = lerp(0.62, 0.42, run);
    const yawT = sp > 0.8 ? cl(Math.atan2(-this.vel.x, Math.max(0.6, -this.vel.z + 1.2)), -0.9, 0.9) * run * 0.8 : 0;
    const swYaw = w ? (serve ? lerp(-0.45, 0.35, ss(0.5, 1.3, u)) : side * lerp(-0.45, 0.3, ss(0.5, 1.4, u))) * (1 - ss(1.5, 2.1, u)) : -side * 0.5 * pr;
    this.yaw = damp(this.yaw, w || pr > 0.4 ? swYaw : yawT, 12, dt);
    const planted = w && u < 1.5, moving = sp > 0.35 && !planted, off = (i) => { const F = this.feet[i]; return ((P.x + this.shift.x - F.x) * this.vel.x + (P.z + this.shift.z - F.z) * this.vel.z) / (sp || 1); };
    if (moving) {
      if (!this.wasMoving) { this.phase = off(0) > off(1) ? duty : (duty + 0.5) % 1; this.swing[0] = this.swing[1] = 0; } // 遅れている足から踏み出す
      this.phase = (this.phase + dt * hz) % 1;
      for (let i = 0; i < 2; i++) { const ph = (this.phase + (i ? 0.5 : 0)) % 1; if (ph < duty && off(i) > 0.52 && !this.swing[1 - i]) this.phase = (duty + (i ? 0.5 : 0) + 0.001) % 1; }
    }
    this.wasMoving = moving;
    const hipX = P.x + this.shift.x, hipZ = P.z + this.shift.z;
    const cyw = Math.cos(this.yaw), syw = Math.sin(this.yaw);
    for (let i = 0; i < 2; i++) {
      const sg = i ? -1 : 1, F = this.feet[i];
      let wd = lerp(0.235, 0.125, run), fw = 0; if (w && !serve) { wd = 0.27; fw = (sg === side ? 0.1 : -0.16) * inSw; if (Math.sign(cx) === sg) wd += cl(Math.abs(this.shift.x), 0, 0.35) * 0.7; }
      if (game.phase === 'serve' && game.server === this.side || serve) { fw = i ? -0.17 : 0.16; wd = 0.14; }
      if (this.mood < 0) wd = 0.14;
      const hx = hipX + sg * wd * cyw + fw * syw * 0, hzz = hipZ - sg * wd * syw + fw;
      if (moving) {
        const ph = (this.phase + (i ? 0.5 : 0)) % 1;
        if (ph < duty) { this.lift[i] = 0; this.swing[i] = 0; F.y = 0; this.stepT[i] = 1; }
        else {
          const k = (ph - duty) / (1 - duty); if (!this.swing[i]) { this.swing[i] = 1; this.from[i].copy(F); this.k0 = k; }
          const rem = (1 - k) * (1 - duty) / hz, st = duty / hz * 0.5;
          const tx = hx + this.vel.x * (rem + st), tz = hzz + this.vel.z * (rem + st), e = ss(0, 1, k);
          F.x = lerp(this.from[i].x, tx, e); F.z = lerp(this.from[i].z, tz, e); F.y = Math.sin(Math.PI * Math.min(1, k * 1.05)) * lerp(0.06, 0.17, run); if (k > 0.98) F.y = 0; this.lift[i] = Math.sin(Math.PI * k) * run; this.stepT[i] = 1;
        }
      } else {
        const d = Math.hypot(F.x - hx, F.z - hzz), o = 1 - i;
        if (this.stepT[i] >= 1) { F.y = 0; this.swing[i] = 0; this.lift[i] = 0; if (d > (inSw > 0.1 ? 0.1 : 0.075) && this.stepT[o] >= (inSw > 0.1 ? 0.5 : 1)) { this.stepT[i] = 0; this.from[i].copy(F); } }
        if (this.stepT[i] < 1) { this.stepT[i] = Math.min(1, this.stepT[i] + dt / (inSw > 0.1 ? 0.13 : 0.2)); const e = ss(0, 1, this.stepT[i]); F.x = lerp(this.from[i].x, hx, e); F.z = lerp(this.from[i].z, hzz, e); F.y = Math.sin(Math.PI * this.stepT[i]) * cl(d * 0.35, 0.02, 0.09); if (this.stepT[i] >= 1) F.y = 0; }
      }
      this.fyaw[i] = damp(this.fyaw[i], this.yaw * 0.8 - sg * lerp(0.28, 0.05, run), 10, dt);
    }
    const bobP = moving ? Math.cos(this.phase * 4 * Math.PI + 0.9) * 0.022 * run : Math.sin(this.t * 2.1) * 0.004;

    /* 上半身 */
    let pit = lerp(0.3, 0.2, run) + (coming ? 0.06 : 0), rol = -this.vel.x * 0.022;
    if (game.phase === 'serve' || game.phase === 'point') pit = 0.12;
    if (w && !serve) { pit = lerp(pit, cl(0.62 - cy * 0.32, 0.1, 0.55), inSw); rol += -Math.sign(cx) * cl(Math.abs(cx) - 0.55, 0, 0.6) * 0.45 * inSw; }
    if (serve) pit = lerp(0.2, 0.05, ss(0.8, 1.6, u));
    if (this.mood < 0) pit = lerp(pit, 0.42, ss(0.2, 0.7, this.moodT)); if (this.mood > 0) pit = lerp(pit, -0.05, ss(0.1, 0.4, this.moodT));
    this.pitch = damp(this.pitch, pit, 13, dt); this.roll = damp(this.roll, rol, 13, dt);
    let cyT = -side * 0.85 * pr + (moving && !w ? Math.sin(this.phase * 2 * Math.PI) * 0.16 * run : 0);
    if (w) cyT = (serve ? lerp(-0.75, 0.6, ss(0.45, 1.3, u)) : side * lerp(-0.95, 0.62, ss(0.3, 1.55, u)) * (w.type === 'drop' ? 0.5 : 1)) * (1 - ss(1.6, 2.2, u));
    this.cyaw = damp(this.cyaw, cyT, w ? 30 : 12, dt);

    const j = this.j, qh = this.qh.setFromEuler(new THREE.Euler(-this.pitch * 0.35, this.yaw, this.roll * 0.5, 'YXZ')), qc = this.qc.setFromEuler(new THREE.Euler(-this.pitch, this.yaw * 0.6 + this.cyaw, this.roll, 'YXZ'));
    j.hips.set(hipX, this.hipY + hop + bobP, hipZ + this.pitch * 0.12);
    // 脚が伸び切るときは腰を下げる（急に落とさず、なめらかに）
    let need = 0; for (let i = 0; i < 2; i++) { if (this.lift[i] > 0.05 || this.feet[i].y > 0.01) continue; const F = this.feet[i], dx = F.x - j.hips.x - (i ? -0.09 : 0.09), dz2 = F.z - j.hips.z; need = Math.max(need, this.hipY + bobP - (Math.sqrt(Math.max(0.16, 0.655 - dx * dx - dz2 * dz2)) + 0.115)); }
    this.sag = damp(this.sag || 0, cl(need, 0, 0.26), need > (this.sag || 0) ? 26 : 12, dt); j.hips.y -= this.sag;
    const qs = _q2.copy(qh).slerp(qc, 0.5).clone();
    const at = (o, base, q, from, to) => o.set(to[0] - from[0], to[1] - from[1], to[2] - from[2]).applyQuaternion(q).add(base);
    at(j.spine, j.hips, qh, J.hips, J.spine); at(j.chest, j.spine, qs, J.spine, J.chest); at(j.neck, j.chest, qc, J.chest, J.neck);
    const setB = (n, o, q) => { const bn = this.bones[B[n]]; bn.position.copy(o); bn.quaternion.copy(q); };
    setB('hips', j.hips, qh); setB('spine', j.spine, qs); setB('chest', j.chest, qc);
    /* 視線は球へ */
    const tg = _c.set(bx, by, bz); if (this.mood && this.moodT > 0.35) tg.set(P.x, this.mood > 0 ? 1.9 : 0.1, P.z - 2.2);
    const gy = cl(Math.atan2(-(tg.x - j.neck.x), -(tg.z - j.neck.z) + 0.001), -1.25, 1.25), gp = 0.75 * cl(Math.atan2(tg.y - 1.6, Math.hypot(tg.x - j.neck.x, tg.z - j.neck.z)), -0.62, 0.55);
    this.gazeY = damp(this.gazeY, gy, 12, dt); this.gazeP = damp(this.gazeP, gp, 12, dt);
    const qhd = Q().setFromEuler(new THREE.Euler(this.gazeP * 0.8, this.gazeY, this.roll * 0.3, 'YXZ')), qn = Q().copy(qc).slerp(qhd, 0.5);
    at(j.head, j.neck, qn, J.neck, J.head); setB('neck', j.neck, qn); setB('head', j.head, qhd); this.bones[B.head].scale.setScalar(HEAD); this.fh.scale.setScalar(HEAD); this.fh.position.copy(j.head); this.fh.quaternion.copy(qhd);

    /* ラケットを持つ手 */
    const shR = at(j.shR, j.chest, qc, J.chest, J.sh), shL = at(j.shL, j.chest, qc, J.chest, mx(J.sh, 1));
    const H = V(), A = V(), Nn = V(), bodyRel = (x, y, z) => V(x, y - J.chest[1], z).applyQuaternion(qc).add(j.chest).sub(P);
    const armSw = Math.sin(this.phase * 2 * Math.PI) * run;
    const ready = () => { H.copy(bodyRel(0.13, 1.1 + Math.sin(this.t * 2.1) * 0.006, -0.42)); A.set(-0.42, 0.82, -0.32); Nn.set(-0.1, 0.1, -1); if (run > 0.02 && pr < 0.5) { H.lerp(bodyRel(0.27, 1.1 + armSw * 0.06, -0.24 - armSw * 0.2), run * 0.8); A.lerp(_a.set(0.05, 0.75, -0.6), run * 0.7); } };
    const back = (ty) => { // テイクバック
      if (side > 0) { H.copy(bodyRel(0.52, lerp(1.0, 1.16, ty), 0.02)); A.set(0.62, 0.42, 0.42); Nn.set(0.35, 0.12, -0.9); }
      else { H.copy(bodyRel(-0.16, lerp(0.98, 1.12, ty), -0.34)); A.set(-0.82, 0.42, 0.1); Nn.set(-0.25, 0.1, -0.95); }
    };
    ready();
    if (game.phase === 'serve' && game.server === this.side && !w) { H.copy(bodyRel(0.4, 0.98, -0.16)); A.set(0.25, -0.35, -0.75); Nn.set(-0.6, 0.3, -0.7); }
    if (!w) { if (pr > 0.01) { const h1 = H.clone(), a1 = A.clone(), n1 = Nn.clone(); back(cl(by, 0.3, 1.5)); H.lerpVectors(h1, H, pr); A.lerpVectors(a1, A, pr); Nn.lerpVectors(n1, Nn, pr); }
      if (this.mood > 0) { const k = ss(0.05, 0.3, this.moodT); H.lerp(bodyRel(0.36, 0.95, -0.2), k); A.lerp(V(0.35, -0.6, -0.7), k); }
      if (this.mood < 0) { const k = ss(0.2, 0.7, this.moodT); H.lerp(bodyRel(0.27, 0.86, -0.1), k); A.lerp(V(0.08, -0.95, -0.25), k); Nn.lerp(V(-1, 0, 0), k); }
      const kH = this.mood ? 9 : lerp(13, 20, pr);
      this.hand.sub(this.lastP || P).add(P); const rel = this.hand.clone().sub(P);
      rel.set(damp(rel.x, H.x, kH, dt), damp(rel.y, H.y, kH, dt), damp(rel.z, H.z, kH, dt)); this.hand.copy(rel).add(P);
      const ka = 1 - Math.exp(-kH * dt); this.axis.lerp(A.normalize(), ka).normalize(); this.nrm.lerp(Nn.normalize(), ka).normalize();
    } else {
      // 当たる点から逆算して、手の位置とラケットの向きを決める
      const con = V(cx, cy, cz), root = shR.clone().sub(P).add(V(0, serve ? -0.1 : -0.3, 0.06));
      const axC = con.clone().sub(root); if (side < 0) axC.y += 0.12; if (cy > 1.35) axC.set(axC.x * 0.5, 0.9, axC.z * 0.5); axC.normalize(); if (serve) axC.set(0.45, -0.72, -0.5).normalize();
      const open = { drive: cy > 1.3 ? -0.22 : 0.1, drop: 0.42, lob: 0.85, serve: 0.45 }[w.type];
      const nC = V(0, open, -1).normalize(), hC = con.clone().addScaledVector(axC, -0.235).addScaledVector(nC, -0.02);
      const pB = V(), aB = V(), nB = V(); { const h = H.clone(); if (serve) { pB.copy(bodyRel(0.44, 0.92, 0.34)); aB.set(0.2, -0.45, 0.85); nB.set(0.1, -0.7, -0.6); } else { back(cl(cy, 0.4, 1.7)); pB.copy(H); if (cy > 1.35) pB.y += 0.25; aB.copy(A); nB.copy(Nn); if (w.type === 'drop') pB.lerp(hC, 0.55); } H.copy(h); }
      const big = w.type === 'drop' ? 0.45 : 1;
      if (u <= 1) {
        const e = serve ? u : u, q = serve ? ss(0, 0.55, e) : 0; // 1 度引いてから前へ
        if (serve) { if (e < 0.6) { const k = ss(0, 0.6, e); H.lerpVectors(this.h0, pB, k); A.lerpVectors(this.ax0, aB, k); Nn.lerpVectors(this.n0, nB, k); } else { const k = ((e - 0.6) / 0.4) ** 1.5; H.lerpVectors(pB, hC, k); H.y -= Math.sin(Math.PI * k) * 0.08; A.lerpVectors(aB, axC, k); Nn.lerpVectors(nB, nC, k); } }
        else { const k = e * e * (2.2 - 1.2 * e), o = (1 - k) ** 2, m2 = 2 * k * (1 - k), z2 = k * k; H.set(0, 0, 0).addScaledVector(this.h0, o).addScaledVector(pB, m2).addScaledVector(hC, z2); A.copy(this.ax0).lerp(axC, k); Nn.copy(this.n0).lerp(nC, k); }
        void q;
      } else {
        const k = 1 - (1 - cl((u - 1) / 0.75, 0, 1)) ** 2.4, r = ss(1.75, 2.2, u);
        const f1 = hC.clone().add(V(-side * 0.1 * big, { drive: 0.12, drop: 0.13, lob: 0.42, serve: 0.3 }[w.type], -0.42 * big));
        const f2 = side > 0 ? bodyRel(lerp(0.12, -0.34, big), { drive: 1.32, drop: 1.1, lob: 1.6, serve: 1.36 }[w.type], lerp(-0.45, -0.22, big)) : bodyRel(lerp(0.2, 0.52, big), { drive: 1.4, drop: 1.12, lob: 1.6, serve: 1.4 }[w.type], -0.36);
        if (cy > 1.35 && w.type === 'drive') { f1.y = cy - 0.35; f2.y = 0.95; }
        const o = (1 - k) ** 2, m2 = 2 * k * (1 - k), z2 = k * k; H.set(0, 0, 0).addScaledVector(hC, o).addScaledVector(f1, m2).addScaledVector(f2, z2);
        const aF = V(side > 0 ? -0.62 * big : 0.62 * big, 0.72, 0.1 - 0.4 * (1 - big)), nF = V(side > 0 ? -0.6 * big : 0.6 * big, 0.45, -0.6); if (w.type === 'drive' && cy > 1.35) aF.set(-0.3 * side, -0.55, -0.7);
        A.lerpVectors(axC, aF, k); Nn.lerpVectors(nC, nF, k);
        if (r > 0) { const h2 = H.clone(), a2 = A.clone(), n2 = Nn.clone(); ready(); H.lerpVectors(h2, H, r); A.lerpVectors(a2, A.normalize(), r); Nn.lerpVectors(n2, Nn, r); }
      }
      this.hand.copy(H).add(P); this.axis.copy(A).normalize(); this.nrm.copy(Nn).normalize();
    }
    this.lastP = (this.lastP || V()).copy(P);
    // 握り→手首
    basis(_q, this.axis, _a.copy(this.nrm).negate()); this.paddle.quaternion.copy(_q); this.paddle.position.copy(this.hand);
    const fore = _b.subVectors(this.hand, shR).normalize().clone();
    const wr = this.hand.clone().addScaledVector(fore, -0.062);
    const elP = V(0.55, -0.8, 0.35).applyQuaternion(qc); if (side < 0 && (w || pr > 0.4)) elP.set(0.75, -0.6, -0.1).applyQuaternion(qc);
    ik(shR, wr, L_ARM[0], L_ARM[1], elP, j.elR, j.wrR);
    this.limb('uaR', 'faR', shR, j.elR, j.wrR, elP);
    { const d = fore; const hq = basis(Q(), d, _a.copy(this.axis).negate()).multiply(this.restHand[0]); setB('hdR', j.wrR, hq); }
    // 腕が届かないときは、ラケットも手に付いてくる
    const lack = _c.subVectors(wr, j.wrR); if (lack.lengthSq() > 1e-5) this.paddle.position.sub(lack);

    /* 左手 */
    const Lh = V(); let kl = 14;
    Lh.copy(bodyRel(-0.09, 1.1, -0.43));
    if (run > 0.02) Lh.lerp(bodyRel(-0.29, 1.1 - armSw * 0.06, -0.2 + armSw * 0.24), run * 0.85);
    if (pr > 0.01 || w) { const k = w ? inSw : pr; if (side > 0) Lh.lerp(bodyRel(-0.42, 1.2, -0.42), k); else Lh.lerp(w && u > 0.6 ? bodyRel(-0.5, 1.12, 0.1) : bodyRel(-0.2, 1.08, -0.38), k); }
    if (game.phase === 'serve' && game.server === this.side) { if (!w || u < 0.3) { Lh.set(bx, by - 0.045, bz + 0.02).sub(P); kl = 60; } else Lh.copy(bodyRel(-0.3, 1.2, -0.45)); }
    if (this.mood > 0) { const k = ss(0.05, 0.25, this.moodT), pump = Math.sin(Math.max(0, this.moodT - 0.2) * Math.PI / 0.2) * (this.moodT < 1.0 ? 0.09 : 0); Lh.lerp(bodyRel(-0.3, 1.5 + pump, -0.3), k); kl = 22; }
    if (this.mood < 0) Lh.lerp(bodyRel(-0.25, 0.84, -0.05), ss(0.2, 0.7, this.moodT));
    { const rel = this.lh.sub(this.lastL || P); rel.set(damp(rel.x, Lh.x, kl, dt), damp(rel.y, Lh.y, kl, dt), damp(rel.z, Lh.z, kl, dt)); rel.add(P); this.lastL = (this.lastL || V()).copy(P); }
    const elL = V(-0.6, -0.8, 0.3).applyQuaternion(qc); ik(shL, this.lh, L_ARM[0], L_ARM[1], elL, j.elL, j.wrL); this.limb('uaL', 'faL', shL, j.elL, j.wrL, elL);
    { const d = _b.subVectors(j.wrL, j.elL).normalize().clone(); setB('hdL', j.wrL, basis(Q(), d, _a.set(0, 0.2, 1).applyQuaternion(qc)).multiply(this.restHand[1])); }

    /* 脚の骨 */
    for (let i = 0; i < 2; i++) {
      const k = i ? 'L' : 'R', F = this.feet[i], sg = i ? -1 : 1; const hp = at(j['hp' + k], j.hips, qh, J.hips, mx(J.hp, i));
      const toe = this.lift[i] * 0.75, fq = Q().setFromEuler(new THREE.Euler(-toe * (F.y > 0.02 ? 1 : 0), this.fyaw[i], 0, 'YXZ'));
      // かかとの浮き：後ろに残った足はつま先立ち
      const heel = cl((F.z - hipZ - 0.22) * 1.6, 0, 0.7) * (F.y < 0.01 ? 1 : 0); if (heel > 0) fq.multiply(Q().setFromAxisAngle(_a.set(1, 0, 0), -heel));
      const an = V(0, 0.085, 0).add(V(F.x, F.y, F.z)); if (heel > 0) { an.y += Math.sin(heel) * 0.14; an.z -= (1 - Math.cos(heel)) * 0.14; }
      an.y += hop * 0.75;
      const pole = V(sg * 0.2, 0, -1).applyAxisAngle(_a.set(0, 1, 0), lerp(this.yaw, this.fyaw[i], 0.5));
      ik(hp, an, L_LEG[0], L_LEG[1], pole, j['kn' + k], j['an' + k]); this.limb('th' + k, 'sh' + k, hp, j['kn' + k], j['an' + k], pole); setB('ft' + k, j['an' + k], fq);
    }
    if (this.tailMesh) this.updateTail(dt, qhd, j.head);
  }
  limb(a, b, p0, p1, p2, pole) {
    const A = this.bones[B[a]], C2 = this.bones[B[b]];
    A.position.copy(p0); A.quaternion.copy(basis(_q, _b.subVectors(p1, p0), pole)).multiply(this.rest[a]);
    C2.position.copy(p1); C2.quaternion.copy(basis(_q, _b.subVectors(p2, p1), pole)).multiply(this.rest[b]);
  }
  updateTail(dt, qh, head) {
    const T = this.tailPts, n = T.length, L = 0.052, root = V(0, 1.722 - J.head[1], 0.13).applyQuaternion(qh).add(head), out = V(0, 0.1, 1).applyQuaternion(qh);
    const N = 3, h = dt / N;
    for (let k = 0; k < N; k++) {
      T[0].copy(root); T[1].copy(root).addScaledVector(out, L * 0.9);
      for (let i = 2; i < n; i++) { const v = this.tailVel[i]; v.y -= 7 * h; v.multiplyScalar(Math.exp(-3.2 * h)); const old = T[i].clone(); T[i].addScaledVector(v, h); const d = T[i].clone().sub(T[i - 1]); d.setLength(L); T[i].copy(T[i - 1]).add(d); const cz = V(0, 1.66 - J.head[1], 0.01).applyQuaternion(qh).add(head), e = T[i].clone().sub(cz); if (e.length() < 0.15) T[i].copy(cz).add(e.setLength(0.15)); if (h > 0) v.copy(T[i]).sub(old).divideScalar(h).clampLength(0, 5); }
    }
    const pa = this.tailMesh.geometry.attributes.position, seg = 10, t = V(), a = V(), b2 = V();
    for (let i = 0; i < n; i++) { t.subVectors(T[Math.min(n - 1, i + 1)], T[Math.max(0, i - 1)]).normalize(); a.crossVectors(t, V(1, 0, 0.01)).normalize(); b2.crossVectors(t, a); for (let k = 0; k < seg; k++) { const g = (k / seg) * Math.PI * 2, r = this.tailR[i]; pa.setXYZ(i * seg + k, T[i].x + (a.x * Math.cos(g) + b2.x * Math.sin(g)) * r, T[i].y + (a.y * Math.cos(g) + b2.y * Math.sin(g)) * r, T[i].z + (a.z * Math.cos(g) + b2.z * Math.sin(g)) * r); } }
    const e = T[n - 1]; pa.setXYZ(n * seg, e.x + t.x * 0.02, e.y + t.y * 0.02, e.z + t.z * 0.02); pa.needsUpdate = true; this.tailMesh.geometry.computeVertexNormals();
  }
}

