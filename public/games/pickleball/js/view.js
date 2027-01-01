/* カメラ、球、地面の目印、演出。ゲームの状態を受け取って 1 フレーム描く */
import * as THREE from '../lib/three.module.min.js';
import { C, advance } from './game.js';
import { buildStage, SUN, skyMaterial } from './stage.js';
import { Athlete } from './athlete.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const cl = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
const _d = new THREE.Vector3();
const BALL_R = 0.068; // 見やすさのため実寸（3.7cm）より大きく描く

/* 色の仕上げ。別の描画を足さず、最後の色変換に組み込む：影は青みへ、光は暖かく、中間の締まりを少し強く */
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }', `vec3 CustomToneMapping( vec3 color ) {
  vec3 c = NeutralToneMapping( color ); float l = dot( c, vec3( .2126, .7152, .0722 ) ), s = sqrt( clamp( l, 0., 1. ) );
  c *= mix( vec3( .955, .99, 1.06 ), vec3( 1.03, 1.005, .965 ), smoothstep( .18, .86, s ) );
  float k = mix( s * s * ( 3. - 2. * s ), s, .82 ); c *= ( k * k ) / max( l, 1e-4 ) * step( 1e-4, l ) + step( l, 1e-4 );
  return clamp( mix( vec3( dot( c, vec3( .2126, .7152, .0722 ) ) ), c, 1.02 ), 0., 1. );
}`);

export function createView(canvas, popup) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.toneMapping = THREE.CustomToneMapping; r.toneMappingExposure = 0.9;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 1, 0.3, 140);
  const makeEnv = () => { const es = new THREE.Scene(); es.add(new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), skyMaterial())); const fl = new THREE.Mesh(new THREE.CircleGeometry(9.5, 32), new THREE.MeshBasicMaterial({ color: '#5a86a8' })); fl.rotation.x = -Math.PI / 2; fl.position.y = -0.6; es.add(fl); const pm = new THREE.PMREMGenerator(r); scene.environment = pm.fromScene(es, 0.03).texture; scene.environmentIntensity = 0.7; pm.dispose(); }; makeEnv();
  let lost = false; canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); lost = true; canvas.dispatchEvent(new CustomEvent('gone')); }); canvas.addEventListener('webglcontextrestored', () => { lost = false; makeEnv(); st.repaintSky(); canvas.dispatchEvent(new CustomEvent('back')); });
  const st = buildStage(scene, r), men = { near: new Athlete('near'), far: new Athlete('far') }; scene.add(men.near.group, men.far.group);

  /* 球：穴を描いた地図を貼る */
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 256; { const x = cv.getContext('2d'); x.fillStyle = '#e9f03a'; x.fillRect(0, 0, 512, 256); for (let i = 0; i < 40; i++) { const y = 1 - (2 * (i + 0.5)) / 40, la = Math.acos(y), lo = (i * 2.39996) % 6.28318, px = (lo / 6.28318) * 512, py = (la / Math.PI) * 256, s = 1 / Math.max(0.3, Math.sin(la)); for (const o of [-512, 0, 512]) { x.fillStyle = '#6d7414'; x.beginPath(); x.ellipse(px + o, py, 9.5 * s, 9.5, 0, 0, 7); x.fill(); x.fillStyle = '#3f4410'; x.beginPath(); x.ellipse(px + o + 1, py + 1.5, 7 * s, 7, 0, 0, 7); x.fill(); } } }
  const btx = new THREE.CanvasTexture(cv); btx.colorSpace = THREE.SRGBColorSpace; btx.anisotropy = 4;
  const bm = new THREE.Mesh(new THREE.SphereGeometry(BALL_R, 28, 20), new THREE.MeshStandardMaterial({ map: btx, roughness: 0.42, emissive: '#c9d400', emissiveMap: btx, emissiveIntensity: 0.34 })); scene.add(bm); // 太陽の影は落とさない。真下の丸い影だけにして、位置を迷わせない
  const rim = new THREE.Mesh(new THREE.SphereGeometry(BALL_R * 1.17, 20, 14), new THREE.MeshBasicMaterial({ color: '#1b2a4c', side: THREE.BackSide })); bm.add(rim);
  /* 真下の影：高さを読む手がかり */
  const soft = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.45, 'rgba(255,255,255,.62)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const flat = (geo, color, op, ord) => { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -8, polygonOffsetUnits: -16 })); m.rotation.x = -Math.PI / 2; m.position.y = 0.008; m.renderOrder = ord; m.visible = false; scene.add(m); return m; };
  const pl = new THREE.PlaneGeometry(1, 1), drop = flat(pl, '#0a1430', 0.5, 5); drop.material.map = soft; drop.visible = true;
  const ao = {}; for (const k of ['near', 'far']) ao[k] = [0, 1].map(() => { const m = flat(pl, '#0a1430', 0.4, 4); m.material.map = soft; m.scale.set(0.34, 0.46, 1); m.visible = true; return m; });
  const ring = (a, b) => new THREE.RingGeometry(a, b, 64);
  const land = flat(ring(0.26, 0.325), '#ffffff', 1, 5), landDot = flat(new THREE.CircleGeometry(0.07, 32), '#ffe14d', 1, 5), landT = flat(ring(0.945, 1), '#ffe14d', 0.8, 5);
  const reach = flat(ring(0.49, 0.555), '#f2ff5a', 1, 5), aim = flat(ring(0.24, 0.3), '#ffe14d', 1, 5), aimDot = flat(new THREE.CircleGeometry(0.06, 24), '#ffffff', 1, 5), boxM = flat(pl, '#ffe14d', 0.2, 4);
  const boxL = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints([V(-0.5, 0, -0.5), V(0.5, 0, -0.5), V(0.5, 0, 0.5), V(-0.5, 0, 0.5)]), new THREE.LineBasicMaterial({ color: '#ffe14d', toneMapped: false, transparent: true })); boxM.material.blending = THREE.AdditiveBlending; boxM.material.color.set('#8a7f2e'); boxL.visible = false; boxL.position.y = 0.012; scene.add(boxL);
  const marks = Array.from({ length: 6 }, () => ({ m: flat(ring(0.8, 1), '#ffffff', 0, 5), t: 9 })); let mi = 0;
  const puffs = Array.from({ length: 28 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, transparent: true, depthWrite: false, opacity: 0 })); s.visible = false; s.renderOrder = 8; scene.add(s); return { s, v: V(), t: 9, d: 1 }; }); let pi = 0;
  const star = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.translate(64, 64); x.fillStyle = '#fff'; for (let i = 0; i < 10; i++) { x.rotate(Math.PI / 5); x.beginPath(); x.moveTo(-3.2, 20); x.lineTo(0, i % 2 ? 46 : 62); x.lineTo(3.2, 20); x.fill(); } return new THREE.CanvasTexture(c); })();
  const flash = new THREE.Sprite(new THREE.SpriteMaterial({ map: star, transparent: true, depthWrite: false, depthTest: false, toneMapped: false })); flash.visible = false; flash.renderOrder = 9; scene.add(flash); let flashT = 9, flashS = 1;
  /* 軌跡 */
  const TN = 18, tr = [], tg = new THREE.BufferGeometry(); tg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(TN * 6), 3)); tg.setAttribute('a', new THREE.BufferAttribute(new Float32Array(TN * 2), 1)); { const ix = []; for (let i = 0; i < TN - 1; i++) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); tg.setIndex(ix); }
  const trail = new THREE.Mesh(tg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { c: { value: new THREE.Color('#f4ffb0') } }, vertexShader: 'attribute float a;varying float v;void main(){v=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float v;uniform vec3 c;void main(){gl_FragColor=vec4(c,v);\n#include <colorspace_fragment>\n}' })); trail.frustumCulled = false; trail.renderOrder = 7; scene.add(trail);

  /* ---- カメラ ---- */
  const vw = { W: 1, H: 1, pr: 1, mode: 'title', blend: 1, shake: 0, pos: V(0, 1.5, 12), tgt: V(0, 1, 0), fov: 36, fx: 0, fz: 0, punch: 0, ui: {}, override: null, cp: V(), ct: V(), t: 0 };
  function fit() { // 競技中の画角：必要な点がすべて安全な枠に入る最小の画角を探す
    const asp = vw.W / vw.H, k = cl((1.05 - asp) / 0.6, 0, 1); vw.gp = V(0, lerp(4.15, 9.6, k), lerp(14.9, 13.6, k)); vw.gt = V(0, lerp(0.75, 0, k), lerp(-1.6, -0.3, k));
    const px = lerp(3.9, 3.45, k); const pts = [V(-px, 0, 7.4), V(px, 0, 7.4), V(0, 0, 8.4), V(-3.4, 0, -6.9), V(3.4, 0, -6.9), V(0, 2.35, -7.4), V(0, 3.05, -12.4)], top = (vw.ui.top || 60) / vw.H, bot = (vw.ui.bot || 20) / vw.H; let lo = 12, hi = 100;
    for (let i = 0; i < 24; i++) { const f = (lo + hi) / 2; cam.fov = f; cam.aspect = asp; cam.clearViewOffset(); cam.position.copy(vw.gp); cam.lookAt(vw.gt); cam.updateMatrixWorld(); cam.updateProjectionMatrix(); let y0 = 9, y1 = -9, x1 = 0; for (const p of pts) { const q = p.clone().project(cam); y0 = Math.min(y0, q.y); y1 = Math.max(y1, q.y); x1 = Math.max(x1, Math.abs(q.x)); } if (x1 <= 0.98 && (y1 - y0) / 2 <= 1 - top - bot) { hi = f; vw.off = ((1 - top * 2) - y1 + (y0 - (-1 + bot * 2)) * -1) / 2; } else lo = f; }
    vw.gfov = hi;
  }
  function resize(ui = {}) { const b = canvas.getBoundingClientRect(); vw.ui = ui; vw.W = Math.max(50, b.width); vw.H = Math.max(50, b.height); const cap = Math.sqrt(2.6e6 / (vw.W * vw.H)); vw.pr = Math.min(window.devicePixelRatio || 1, 2, cap) * vw.q; r.setPixelRatio(vw.pr); r.setSize(vw.W, vw.H, false); fit(); }
  vw.q = 1;
  function setMode(m, snap) { if (m !== vw.mode || snap) { vw.cp.copy(vw.pos); vw.ct.copy(vw.tgt); vw.cf = vw.fov; vw.mode = m; vw.blend = snap ? 1 : 0; } }
  function camera(dt, game) {
    vw.t += dt; const n = game.pl.near, b = game.ball, asp = vw.W / vw.H; let p, t, f, off = 0;
    if (vw.mode === 'title') { // 中継のように 2 つの視点を切り替える
      const lap = asp > 1 ? 21 : 19, u = (vw.t + (asp > 1 ? 0 : 0)) % lap, wide = asp > 1 ? u < 12 : u > 11, a = vw.calm ? 0 : Math.sin(vw.t * 0.12) * 0.16, F = game.pl.far; vw.nx = (vw.nx ?? n.x) + (n.x - (vw.nx ?? n.x)) * (1 - Math.exp(-1.6 * dt)); vw.gx = (vw.gx ?? F.x) + (F.x - (vw.gx ?? F.x)) * (1 - Math.exp(-2.4 * dt)); vw.gz = (vw.gz ?? F.z) + (F.z - (vw.gz ?? F.z)) * (1 - Math.exp(-2.4 * dt));
      if (wide) { if (asp > 1) { p = V(vw.nx - 2.5 + a * 2, 1.45, 12.2); t = V(p.x + 3.3 - vw.nx * 0.25, 1.15, -1.5); f = 37; } else { p = V(-2.6 + a * 2 + vw.nx * 0.5, 1.5, 13.2); t = V(-0.35 + vw.nx * 0.6, -0.55, -1.5); f = 54; } }
      else if (asp > 1) { p = V(vw.gx - 1.0 + a, 1.25, vw.gz + 4.7); t = V(vw.gx - 0.95, 1.12, vw.gz); f = 32; } else { p = V(vw.gx + 0.9 + a, 1.2, vw.gz + 5.0); t = V(vw.gx, 0.42, vw.gz); f = 40; }
    }
    else {
      const kx = asp > 1 ? 0.34 : 0.12; vw.fx += (n.x * kx - vw.fx) * (1 - Math.exp(-3.2 * dt)); const zz = cl(7.4 - n.z, 0, 5) * (asp > 1 ? 0.14 : 0.04); vw.fz += (zz - vw.fz) * (1 - Math.exp(-2.2 * dt));
      p = vw.gp.clone().add(V(vw.fx, vw.fz * 1.15, -vw.fz * 0.55)); t = vw.gt.clone().add(V(vw.fx * 0.72, 0, -vw.fz * 0.1)); /* 前へ出たら少し高くして、自分の体で相手と球を隠さない */ f = vw.gfov - vw.punch * 1.6; off = vw.off || 0;
      if (vw.mode === 'win') { const w = game.pl[game.winner || 'near'], s = w.s; p = V(w.x + 1.7, 1.55, w.z - s * 3.1); t = V(w.x + (asp > 1 ? 0.75 * s : 0), asp > 1 ? 1.12 : 0.75, w.z); f = asp > 1 ? 34 : 46; off = 0; }
    }
    vw.blend = Math.min(1, vw.blend + dt / (vw.mode === 'win' ? 1.3 : 1.25)); const e = vw.blend < 0.5 ? 4 * vw.blend ** 3 : 1 - (-2 * vw.blend + 2) ** 3 / 2;
    if (vw.blend < 1) { p.lerpVectors(vw.cp, p, e); t.lerpVectors(vw.ct, t, e); f = lerp(vw.cf, f, e); } vw.o = (vw.o ?? off) + (off - (vw.o ?? off)) * (1 - Math.exp(-5 * dt)); if (vw.blend >= 1) vw.o = off;
    vw.pos.copy(p); vw.tgt.copy(t); vw.fov = f; vw.shake = Math.max(0, vw.shake - dt * 3.2); vw.punch = Math.max(0, vw.punch - dt * 4); const sh = vw.calm ? 0 : vw.shake ** 2 * 0.05;
    cam.position.copy(p).add(V(Math.sin(vw.t * 71) * sh, Math.sin(vw.t * 83 + 1) * sh, 0)); cam.fov = f; cam.aspect = asp; cam.lookAt(t); if (vw.override) { cam.position.fromArray(vw.override.p); cam.fov = vw.override.f || 30; cam.lookAt(V().fromArray(vw.override.t)); vw.o = 0; } st.back.visible = cam.getWorldDirection(_d).z > 0.1; cam.updateProjectionMatrix(); cam.projectionMatrix.elements[9] -= vw.o || 0; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); cam.updateMatrixWorld(); sunFollow(); void b;
  }
  const sunFollow = () => {};
  const scr = (v) => { const q = v.clone().project(cam); return [(q.x * 0.5 + 0.5) * vw.W, (-q.y * 0.5 + 0.5) * vw.H]; };
  const puff = (x, y, z, n, c, spd) => { for (let i = 0; i < n; i++) { const q = puffs[pi++ % puffs.length], a = Math.random() * 6.28; q.s.position.set(x, y, z); q.v.set(Math.cos(a) * spd * (0.5 + Math.random()), 0.25 + Math.random() * 0.4, Math.sin(a) * spd * (0.5 + Math.random())); q.t = 0; q.d = 0.3 + Math.random() * 0.2; q.s.material.color.set(c); q.s.visible = true; } };
  function onEvent(e, game, live) {
    if (e.t === 'hit') { const big = e.smash ? 1.7 : e.type === 'drive' ? 1.15 : 0.75; flash.position.set(e.x, e.y, e.z); flashT = 0; flashS = big * (e.side === 'near' ? 0.5 : 0.62); flash.material.rotation = Math.random() * 6; tr.length = 0; vw.punch = Math.max(vw.punch, e.smash ? 1 : e.type === 'drive' ? 0.5 : 0); if (e.smash) vw.shake = 0.8; men[e.side === 'near' ? 'far' : 'near'].split();
      if (live && e.side === 'near' && e.type !== 'serve' && popup) { const [x, y] = scr(V(e.x, e.y + 0.55, e.z)); if (e.smash) popup('SMASH!', x, y, 'hot'); else if (e.q > 0.97) popup('NICE', x, y, ''); } }
    else if (e.t === 'bounce') { if (!e.dead) { const k = marks[mi++ % marks.length]; k.t = 0; k.m.position.x = e.x; k.m.position.z = e.z; k.m.material.color.set(e.ok ? '#ffffff' : '#ff6a4a'); } puff(e.x, 0.03, e.z, e.dead ? 1 : 4, '#cfe3f2', 0.5); }
    else if (e.t === 'net') { st.netHit(game.ball.x, game.ball.last === 'near' ? -0.14 : 0.14); vw.shake = 0.35; }
    else if (e.t === 'point') { st.cheer = e.hits > 8 ? 1.5 : 1; const w = e.winner; men[w].celebrate(true); men[w === 'near' ? 'far' : 'near'].celebrate(false); }
    else if (e.t === 'serve') { men.near.mood = men.far.mood = 0; }
  }
  const spin = V(1, 0, 0), qs = new THREE.Quaternion(); let gHold = true;
  /* 端末が追いつかないときは解像度を下げ、余裕が続けば戻す（描く前に変えるので、ちらつかない） */
  let ema = 0, okT = 0, hold = 0;
  function pace(real) {
    if (!(real > 0) || real > 0.2) return; ema = ema ? ema + (real - ema) * 0.04 : real; hold += real; if (hold < 2.5) return;
    if (ema > 0.0255 && vw.q > 0.72) { const was = ema; vw.q = Math.max(0.72, vw.q * 0.85); resize(vw.ui); hold = okT = 0; vw.was = was; } else if (ema < 0.0178 && vw.q < 1) { okT += real; if (okT > 12) { vw.q = Math.min(1, vw.q / 0.85); resize(vw.ui); hold = okT = 0; } } else okT = 0;
  }
  function draw(game, dt, events, o = {}) {
    if (o.real) pace(o.real);
    for (const e of events) onEvent(e, game, o.live);
    st.update(dt); men.near.update(dt, game); men.far.update(dt, game); camera(dt, game);
    // 遠くても見失わない大きさ（画面上で直径 14px 以上）を保つ
    const bs = vw.mode === 'play' ? cl(7 / ((BALL_R * vw.H * 0.5) / (Math.tan((cam.fov * Math.PI) / 360) * Math.max(1, cam.position.distanceTo(bm.position)))), 1, 1.9) : 1; bm.scale.setScalar(bs); const b = game.ball, by = Math.max(b.y, BALL_R * bs); bm.position.set(b.x, by, b.z);
    if (b.hold && !game.windup) { const h = men[game.server], s = h.s; bm.position.set(s * h.j.wrL.x, 0, s * h.j.wrL.z); bm.position.y = h.j.wrL.y + 0.075; bm.position.x += s * 0.0; bm.position.z -= s * 0.075; }
    const sp = Math.hypot(b.vx, b.vz); if (!b.hold && !b.rest) { spin.set(b.vz, 0, -b.vx).normalize(); bm.quaternion.premultiply(qs.setFromAxisAngle(spin, sp * dt * 1.6)); } gHold = b.hold; void gHold;
    drop.position.x = bm.position.x; drop.position.z = bm.position.z; const ds = 0.2 + by * 0.06; drop.scale.set(ds * 1.5, ds * 1.5, 1); drop.material.opacity = cl(0.72 - by * 0.13, 0.25, 0.7); drop.visible = !b.hold; bm.visible = vw.mode !== 'win'; if (vw.mode === 'win') drop.visible = false;
    for (const k of ['near', 'far']) men[k].feet.forEach((f, i) => { const m = ao[k][i], s = men[k].s; m.position.x = s * f.x; m.position.z = s * f.z - s * 0.04; m.material.opacity = cl(0.42 - f.y * 2.2, 0, 0.42); });
    /* 着地点 */
    const human = game.controls.near === 'human'; let L = null;
    if (human && game.phase === 'rally' && !b.dead && b.ground === 0 && b.last === 'far') { const c = { ...b }; for (let i = 0; i < 400; i++) if (advance(c, 1 / 120)) { L = { x: c.x, z: c.z, t: i / 120 }; break; } if (L && (L.z < 0.05 || Math.abs(L.x) > 6)) L = null; }
    for (const m of [land, landDot, landT]) m.visible = !!L; if (L) { const out = Math.abs(L.x) > C.HW + 0.05 || Math.abs(L.z) > C.HL + 0.05; for (const m of [land, landDot, landT]) { m.position.x = L.x; m.position.z = L.z; } land.material.color.set(out ? '#ff7a5c' : '#ffffff'); landT.material.color.set(out ? '#ff7a5c' : '#ffe14d'); const s = 0.32 + Math.min(1.0, L.t * 0.95); landT.scale.set(s, s, 1); landT.material.opacity = cl(1 - L.t * 0.45, 0.35, 1); }
    reach.visible = false; if (human && game.phase === 'rally') { const q = game.status('near'); if (q.reach) { const bad = q.volley && (b.hits < 3 || Math.abs(game.pl.near.z) < C.NVZ); reach.visible = true; reach.position.x = game.pl.near.x; reach.position.z = game.pl.near.z; reach.material.color.set(bad ? '#ff5a3a' : '#f2ff5a'); } }
    const sv = human && game.phase === 'serve' && game.server === 'near' && !game.windup; aim.visible = aimDot.visible = boxM.visible = boxL.visible = sv && !!o.live;
    if (sv) { const cx = game.tgtSign * C.HW / 2, cz = -(C.KITCHEN + C.HL) / 2, h = C.HL - C.KITCHEN, pu = 0.5 + 0.5 * Math.sin(vw.t * 6); boxM.position.x = boxL.position.x = cx; boxM.position.z = boxL.position.z = cz; boxM.scale.set(C.HW, h, 1); boxL.scale.set(C.HW, 1, h); boxM.material.opacity = 0.42 + pu * 0.28; for (const m of [aim, aimDot]) { m.position.x = game.aim.x; m.position.z = -game.aim.d; } const s = 1.25 + pu * 0.15; aim.scale.set(s, s, 1); aimDot.scale.set(1.3, 1.3, 1); }
    for (const k of marks) { k.t += dt; const u = k.t / 0.45; k.m.visible = u < 1; if (u < 1) { const s = 0.1 + u * 0.32; k.m.scale.set(s, s, 1); k.m.material.opacity = 0.8 * (1 - u); } }
    for (const q of puffs) { if (!q.s.visible) continue; q.t += dt; const u = q.t / q.d; if (u >= 1) { q.s.visible = false; continue; } q.s.position.addScaledVector(q.v, dt); q.v.multiplyScalar(Math.exp(-4 * dt)); const s = 0.06 + u * 0.16; q.s.scale.set(s, s, 1); q.s.material.opacity = 0.4 * (1 - u); }
    flashT += dt; { const u = flashT / 0.11; flash.visible = u < 1; if (u < 1) { const s = flashS * (0.5 + 0.7 * Math.sqrt(u)); flash.scale.set(s, s, 1); flash.material.opacity = 1 - u * u; } }
    if (!b.hold && !b.rest && dt > 0) { tr.unshift(bm.position.clone()); if (tr.length > TN) tr.pop(); } else if (b.hold) tr.length = 0;
    { const a = tg.attributes.position, al = tg.attributes.a, w = V(), d = V(), n = tr.length; for (let i = 0; i < TN; i++) { const q = tr[Math.min(i, n - 1)] || bm.position; d.subVectors(tr[Math.max(0, Math.min(i, n - 1) - 1)] || q, tr[Math.min(i + 1, n - 1)] || q); w.subVectors(cam.position, q).cross(d); if (w.lengthSq() < 1e-9) w.set(0, 1, 0); w.setLength(BALL_R * bs * 0.82 * (1 - i / TN)); a.setXYZ(i * 2, q.x + w.x, q.y + w.y, q.z + w.z); a.setXYZ(i * 2 + 1, q.x - w.x, q.y - w.y, q.z - w.z); al.setX(i * 2, i < n - 1 ? 0.5 * (1 - i / TN) ** 1.6 * cl(sp / 9, 0.15, 1) : 0); al.setX(i * 2 + 1, al.getX(i * 2)); } a.needsUpdate = al.needsUpdate = true; }
    if (!lost) r.render(scene, cam);
  }
  void SUN;
  const reset = () => { for (const k of ['near', 'far']) { men[k].first = true; men[k].mood = 0; } tr.length = 0; };
  return { reset, resize, draw, setMode, vw, men, scene, renderer: r, cam, stage: st, screen: scr };
}
