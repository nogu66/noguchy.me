/* ピックルボール — ルールと物理（DOM なし。node でもそのまま動く） */
export const C = {
  HW: 3.048, HL: 6.706, KITCHEN: 2.134, // コート半幅 / 半長 / キッチン（ノンボレーゾーン）
  NET_POST: 0.914, NET_MID: 0.864, POST_X: 3.35,
  G: 9.81, R: 0.037, E: 0.78, KEEP: 0.6, DRAG: 0.35, // 重力 / 球半径 / 反発 / 地面でのヨコ速度の残り / 空気抵抗
  REACH: 1.4, WIN: { sideout: 11, rally: 15 }, // 得点方式ごとの先取点
  NVZ: 2.234, // 足がキッチンの線に触れる位置。つま先のぶん（10cm）だけ線より手前
};
const DIFF = {
  easy: { speed: 3.7, err: 1.7, react: 0.42, volley: 0.0, slip: 0.1, smart: 0, smash: 0.2 },
  normal: { speed: 4.4, err: 1.05, react: 0.3, volley: 0.3, slip: 0.14, smart: 0.3, smash: 0.65 },
  hard: { speed: 4.9, err: 0.85, react: 0.21, volley: 0.4, slip: 0.1, smart: 0.5, smash: 0.85 },
};
const SHOT = {
  drive: { dmin: 2.8, dmax: 6.2, sig: 0.62, clear: 0.14 },
  drop: { dmin: 0.45, dmax: 1.9, sig: 0.3, clear: 0.2 },
  lob: { dmin: 5.0, dmax: 6.4, sig: 0.62, clear: 0.5 },
  serve: { sig: 0.28, clear: 0.2 },
};
export const PLAYER_SPEED = 5.4;
const DASH = 2.8; // これより速く前へ走りながらボレーすると、勢いで流れる
export const SERVE_WIND = 0.46; // サーブの振り出しから当たるまで
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
export const netH = (x) => C.NET_MID + (C.NET_POST - C.NET_MID) * Math.min(1, Math.abs(x) / C.POST_X);
const other = (side) => (side === 'near' ? 'far' : 'near');

function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* 抵抗つきの弾道。着地点 (tx,tz) に T 秒で届く初速を返す */
function solve(b, tx, tz, T) {
  const k = C.DRAG, f = (1 - Math.exp(-k * T)) / k;
  return { vx: (tx - b.x) / f, vz: (tz - b.z) / f, vy: (C.R - b.y + 0.5 * C.G * T * T) / T };
}
/* ネット面を通る高さ − ネットの高さ。届かないなら負 */
function clearance(b, v) {
  const k = C.DRAG, ratio = (-b.z * k) / v.vz;
  if (!(ratio > 0 && ratio < 1)) return -1;
  const t = -Math.log(1 - ratio) / k;
  const y = b.y + v.vy * t - 0.5 * C.G * t * t;
  const x = b.x + (v.vx * (1 - Math.exp(-k * t))) / k;
  return y - netH(x);
}
/* 1 ステップ進める（ネット判定なし）。バウンドしたら true */
export function advance(b, h) {
  b.vy -= C.G * h;
  const d = Math.exp(-C.DRAG * h);
  b.vx *= d; b.vz *= d;
  b.x += b.vx * h; b.y += b.vy * h; b.z += b.vz * h;
  if (b.y <= C.R && b.vy < 0) {
    b.y = C.R; b.vy = -b.vy * C.E; b.vx *= C.KEEP; b.vz *= C.KEEP;
    return true;
  }
  return false;
}

export class Game {
  constructor({ difficulty = 'normal', scoring = 'sideout', controls = { near: 'human', far: 'ai' }, seed = 1 } = {}) {
    this.rng = mulberry32(seed);
    this.diff = DIFF[difficulty] || DIFF.normal;
    this.controls = controls;
    this.scoring = scoring;
    this.score = { near: 0, far: 0 };
    this.server = this.rng() < 0.5 ? 'near' : 'far'; // 最初のサーブはコイントスで決める
    this.first = true;
    this.events = [];
    this.t = 0;
    this.winner = null;
    const mk = (s) => ({
      s, x: 0, z: s * 7.3, vx: 0, vz: 0, 
      run: 0, sw: null, cool: 0,
      ai: { seen: -1, wait: 0, plan: null, planT: 0, volley: false, serveT: 0 },
    });
    this.pl = { near: mk(1), far: mk(-1) };
    this.ball = { x: 0, y: 1, z: 0, vx: 0, vy: 0, vz: 0, last: null, hits: 0, ground: 0, dead: true, serve: false, age: 0 };
    this.aim = { x: 0, d: 4.8 };
    this.reason = '';
    this.pointWinner = null;
    this.startServe(true);
  }
  emit(e) { this.events.push(e); }
  g() { return (this.rng() + this.rng() + this.rng() - 1.5) * 2; }

  startServe(snap = false) {
    const sv = this.server, rc = other(sv), sp = this.pl[sv], rp = this.pl[rc], s = sp.s;
    const sx = (this.score[sv] % 2 === 0 ? 1 : -1) * s * 1.5;
    this.spot = { sv: { x: sx, z: s * 7.4 }, rc: { x: -Math.sign(sx) * 1.5, z: -s * 7.4 } };
    this.tgtSign = -Math.sign(sx);
    this.aim = { x: this.tgtSign * 1.7, d: 4.8 };
    if (snap) { sp.x = this.spot.sv.x; sp.z = this.spot.sv.z; rp.x = this.spot.rc.x; rp.z = this.spot.rc.z; }
    const b = this.ball;
    Object.assign(b, { vx: 0, vy: 0, vz: 0, last: null, hits: 0, ground: 0, dead: false, serve: false, age: 0, hold: true, rest: false });
    sp.ai.serveT = 0; sp.sw = null; rp.sw = null; this.windup = null;
    this.phase = 'serve'; this.timer = 0;
    this.holdBall();
    this.emit({ t: 'serve', side: sv, first: this.first }); this.first = false;
  }
  /* 左手に持ち、振り出しに合わせて右腰の前へ落とす */
  holdBall() {
    const sp = this.pl[this.server], b = this.ball, s = sp.s, w = this.windup;
    const k = w ? clamp((w.t - 0.12) / (SERVE_WIND - 0.12), 0, 1) : 0;
    b.x = sp.x + s * lerp(-0.12, 0.36, k); b.y = lerp(1.0, 0.74, k * k) + Math.sin(Math.PI * k) * 0.1; b.z = sp.z - s * lerp(0.42, 0.5, k);
  }

  /* ---------- 打球 ---------- */
  status(side) {
    const p = this.pl[side], b = this.ball, s = p.s;
    const d = Math.hypot(b.x - p.x, b.z - p.z);
    const own = b.z * s > 0;
    const reach = this.phase === 'rally' && own && d < C.REACH + (p.sw ? 0.2 : 0) && b.y < 2.3 && b.last !== side && !b.dead && b.ground < 2;
    return { reach, d, own, volley: b.ground === 0 };
  }
  /* これから tmax 秒のうち、いちばん良く当たる瞬間を探す */
  bestContact(side, tmin, tmax, allowVolley = true) {
    const p = this.pl[side], s = p.s, src = this.ball;
    if (this.phase !== 'rally' || src.last === side || src.dead) return null;
    const b = { ...src }; let gr = src.ground, best = null, early = null;
    for (let t = 1 / 120; t <= tmax; t += 1 / 120) {
      if (advance(b, 1 / 120)) gr++;
      if (gr >= 2) break;
      if (b.z * s < 0.05 || b.y > 2.3 || t < tmin) continue;
      const px = p.x + p.vx * t * 0.3, pz = p.z + p.vz * t * 0.3;
      const d = Math.hypot(b.x - px, b.z - pz);
      if (d > C.REACH) continue;
      const volley = gr === 0;
      if (volley && src.hits < 3) { early ||= { t, x: b.x, y: b.y, z: b.z, volley }; continue; }
      if (volley && !allowVolley) continue;
      const kitchen = volley && Math.abs(pz) < C.NVZ;
      const v = 1 - 0.7 * Math.max(0, Math.abs(d - 0.72) - 0.35) - 0.7 * Math.max(0, Math.abs(b.y - 0.95) - 0.3) - (t - tmin) * 1.1 - (kitchen ? 5 : 0);
      if (!best || v > best.v) best = { v, t, x: b.x, y: b.y, z: b.z, volley };
    }
    return best || early; // はずむ前にしか打てないなら、そのまま打って反則になる（ツーバウンドルール）
  }
  beginSwing(side, type, c, aim) {
    const p = this.pl[side];
    p.sw = { type, t: 0, tc: c.t, x: c.x, y: c.y, z: c.z, aim, done: false, volley: c.volley, v0: -p.s * p.vz, out: Math.abs(p.z) >= C.NVZ };
    this.emit({ t: 'swing', side, type });
  }
  whiff(side, type) {
    const p = this.pl[side], s = p.s;
    p.sw = { type, t: 0, tc: 0.12, x: p.x + s * 0.6, y: 0.95, z: p.z - s * 0.45, done: true, miss: true };
    p.cool = 0.28; this.emit({ t: 'whiff', side });
  }
  tickSwing(side, dt, input) {
    const p = this.pl[side], w = p.sw; if (!w) return;
    w.t += dt;
    if (!w.done && w.t >= w.tc) {
      w.done = true;
      const m = (input && input.move) || { x: 0, fwd: 0 };
      const a = w.aim || { x: m.x * 2.5, d: (m.fwd + 1) / 2, err: (input && input.slip) ? 3.2 : 1 };
      const r = this.strike(side, w.type, a.x, a.d, a.err);
      if (r !== 'ok' && r !== 'fault') { w.miss = true; p.cool = 0.2; this.emit({ t: 'whiff', side }); }
    }
    if (w.t > w.tc + 0.5) p.sw = null;
  }
  /* aimX: 着地させたい x(m)、aimD: 0(ネット際)〜1(奥) */
  strike(side, type, aimX, aimD, errScale = 1) {
    const st = this.status(side);
    if (!st.reach) return 'far';
    const p = this.pl[side], b = this.ball, s = p.s;
    if (st.volley) {
      if (b.hits < 3) { this.fault(side, 'early'); return 'fault'; }
      if (Math.abs(p.z) < C.NVZ) { this.fault(side, 'kitchen'); return 'fault'; }
    }
    const sp = Math.hypot(p.vx, p.vz);
    const q = clamp(1 - 0.9 * Math.max(0, Math.abs(st.d - 0.72) - 0.43) - 0.6 * Math.max(0, Math.abs(b.y - 0.9) - 0.35) - clamp((sp - 2.5) / 3.5, 0, 1) * 0.22, 0.2, 1);
    this.launch(side, type, clamp(aimX, -C.HW + 0.2, C.HW - 0.2), -s * lerp(SHOT[type].dmin, SHOT[type].dmax, clamp(aimD, 0, 1)), q, errScale);
    return 'ok';
  }
  launch(side, type, tx, tz, q, errScale) {
    const p = this.pl[side], b = this.ball, s = p.s, sh = SHOT[type];
    const sg = sh.sig * (1.6 - q) * errScale;
    tx += this.g() * sg; tz += this.g() * sg;
    const dist = Math.hypot(tx - b.x, tz - b.z);
    const smash = type === 'drive' && b.y > 1.3;
    let T = type === 'drive' ? clamp(dist / (smash ? 15 : 11), smash ? 0.42 : 0.55, 1.4)
      : type === 'drop' ? clamp(dist / 5, 0.8, 1.7)
      : type === 'lob' ? 1.3 + this.rng() * 0.08
      : clamp(dist / 8, 0.85, 1.5);
    const sloppy = q < 0.6 && this.rng() < (0.6 - q) * 1.6;
    let v = solve(b, tx, tz, T);
    if (!sloppy) for (let i = 0; i < 12 && clearance(b, v) < sh.clear; i++) { T *= 1.06; v = solve(b, tx, tz, T); }
    Object.assign(b, { vx: v.vx, vy: v.vy, vz: v.vz, last: side, hits: b.hits + 1, ground: 0, age: 0, hold: false, serve: type === 'serve' });
    if (p.sw) { p.sw.hx = b.x; p.sw.hy = b.y; p.sw.hz = b.z; }
    this.emit({ t: 'hit', side, type, q, smash, x: b.x, y: b.y, z: b.z, sp: Math.hypot(v.vx, v.vy, v.vz) });
  }
  doServe(aimX, depth, errScale = 1) {
    const sv = this.server, p = this.pl[sv], s = p.s;
    const b = this.ball;
    this.phase = 'rally';
    const lo = Math.min(this.tgtSign * 0.3, this.tgtSign * 2.9), hi = Math.max(this.tgtSign * 0.3, this.tgtSign * 2.9);
    this.launch(sv, 'serve', clamp(aimX, lo, hi), -s * depth, 0.95, errScale);
  }

  /* ---------- 得点 ---------- */
  fault(side, reason) { this.point(other(side), reason); }
  point(winner, reason) {
    if (this.phase !== 'rally') return;
    this.ball.dead = true; this.phase = 'point'; this.timer = 0;
    // サイドアウト：点が入るのはサーブ側だけで、受けた側が勝つとサーブ権だけが移る。ラリーポイント：勝った側に必ず点が入る
    const scored = this.scoring === 'rally' || winner === this.server; if (scored) this.score[winner]++;
    this.pointWinner = winner; this.reason = reason; this.server = winner; this.maxHits = Math.max(this.maxHits || 0, this.ball.hits);
    const a = this.score.near, c = this.score.far;
    const over = Math.max(a, c) >= C.WIN[this.scoring] && Math.abs(a - c) >= 2;
    this.over = over; if (over) this.winner = a > c ? 'near' : 'far';
    this.emit({ t: 'point', winner, reason, scored, hits: this.ball.hits, over });
  }

  /* ---------- 毎フレーム ---------- */
  update(dt, input = {}) {
    dt = Math.min(dt, 1 / 20);
    this.t += dt; this.timer += dt;
    for (const side of ['near', 'far']) {
      const p = this.pl[side];
      p.cool = Math.max(0, p.cool - dt);
    }
    if (this.phase === 'serve') this.updateServe(dt, input);
    else if (this.phase === 'rally') this.updateRally(dt, input);
    else this.updatePoint(dt);
    this.physics(dt);
  }
  moveToward(p, tx, tz, dt, speed) {
    if (p.sw && this.phase === 'rally' && p.sw.t < p.sw.tc + 0.22) speed *= 0.3;
    const dx = tx - p.x, dz = tz - p.z, d = Math.hypot(dx, dz);
    const sp = Math.min(speed, d / 0.08);
    this.drive(p, d > 0.02 ? (dx / d) * sp : 0, d > 0.02 ? (dz / d) * sp : 0, dt);
  }
  drive(p, wx, wz, dt) {
    const k = 1 - Math.exp(-11 * dt);
    p.vx += (wx - p.vx) * k; p.vz += (wz - p.vz) * k;
    p.x = clamp(p.x + p.vx * dt, -3.7, 3.7);
    let z = clamp((p.z + p.vz * dt) * p.s, 0.75, 7.9);
    const w = p.sw;
    if (w && w.volley && w.out && w.t < w.tc + 0.4) {
      if (w.v0 <= DASH) z = Math.max(z, C.NVZ); // ゆっくりなら線の手前で踏みとどまれる
      else if (w.done && !w.miss) z -= w.v0 * 0.9 * Math.exp(-7 * (w.t - w.tc)) * dt; // 走り込んだ勢いは止まらない
    }
    p.z = Math.max(z, 0.75) * p.s;
  }
  humanMove(side, input, dt) {
    const p = this.pl[side], s = p.s, m = input.move || { x: 0, fwd: 0 };
    let mx = m.x, mf = m.fwd; const l = Math.hypot(mx, mf); if (l > 1) { mx /= l; mf /= l; }
    const v = PLAYER_SPEED * (p.sw && p.sw.t < p.sw.tc + 0.2 ? 0.28 : 1); // 振っている間は踏ん張る
    this.drive(p, mx * v, -s * mf * v, dt);
  }
  updateServe(dt, input) {
    const sv = this.server, rc = other(sv);
    const sp = this.pl[sv], rp = this.pl[rc];
    this.moveToward(sp, this.spot.sv.x, this.spot.sv.z, dt, 7);
    this.moveToward(rp, this.spot.rc.x, this.spot.rc.z, dt, 7);
    const ready = Math.hypot(sp.x - this.spot.sv.x, sp.z - this.spot.sv.z) < 0.12 && this.timer > 0.9;
    if (this.windup) {
      const w = this.windup; w.t += dt; sp.sw.t = w.t; this.holdBall();
      if (w.t >= SERVE_WIND) { this.windup = null; sp.sw.done = true; this.doServe(w.x, w.d, w.err); }
      return;
    }
    this.holdBall();
    if (this.controls[sv] === 'human') {
      const i = input[sv] || {}, m = i.move || { x: 0, fwd: 0 };
      this.aim.x = clamp(this.aim.x + m.x * dt * 2.4, this.tgtSign > 0 ? 0.35 : -2.55, this.tgtSign > 0 ? 2.55 : -0.35);
      this.aim.d = clamp(this.aim.d + m.fwd * dt * 3.2, 3.0, 6.3);
      if (ready && i.strike) this.startWindup(this.aim.x, this.aim.d, 1);
    } else {
      sp.ai.serveT += dt;
      if (ready && sp.ai.serveT > 1.0 + this.rng() * 0.5) {
        const ax = this.tgtSign * (0.7 + this.rng() * 2.0), ad = 3.6 + this.rng() * 2.6;
        this.startWindup(ax, ad, this.diff.err);
      }
    }
  }
  startWindup(x, d, err) {
    const sp = this.pl[this.server], s = sp.s;
    this.windup = { t: 0, x, d, err };
    sp.sw = { type: 'serve', t: 0, tc: SERVE_WIND, x: sp.x + s * 0.36, y: 0.74, z: sp.z - s * 0.5, done: false };
  }
  updatePoint(dt) {
    for (const side of ['near', 'far']) { const p = this.pl[side]; this.drive(p, 0, 0, dt); this.tickSwing(side, dt); }
    if (this.timer > 2.4 && !this.over) { this.startServe(false); }
  }
  updateRally(dt, input) {
    for (const side of ['near', 'far']) {
      const p = this.pl[side];
      if (this.controls[side] === 'human') {
        const i = input[side] || {};
        this.humanMove(side, i, dt);
        if (i.strike && p.cool <= 0 && (!p.sw || p.sw.t > p.sw.tc + 0.2)) {
          const c = this.bestContact(side, 0.083, 0.32);
          if (c) this.beginSwing(side, i.strike, c);
          else if (this.ball.last !== side) this.whiff(side, i.strike);
        }
        this.tickSwing(side, dt, i);
      } else { this.ai(side, dt); this.tickSwing(side, dt); }
      if (this.phase !== 'rally') break;
      { const w = p.sw; if (w && w.volley && w.done && !w.miss && w.out && w.t < w.tc + 0.4 && Math.abs(p.z) < C.NVZ - 0.001) { this.fault(side, 'momentum'); break; } }
    }
    if (this.phase === 'rally' && this.ball.age > 9) { const b = this.ball; this.point(b.ground > 0 ? b.last : other(b.last), 'out'); }
  }

  /* ---------- 物理 ---------- */
  physics(dt) {
    const b = this.ball;
    if (b.hold || b.rest) return;
    b.age += dt;
    const n = Math.max(1, Math.ceil(dt / (1 / 180))), h = dt / n;
    for (let i = 0; i < n; i++) {
      const px = b.x, py = b.y, pz = b.z;
      b.vy -= C.G * h;
      const dr = Math.exp(-C.DRAG * h);
      b.vx *= dr; b.vz *= dr;
      b.x += b.vx * h; b.y += b.vy * h; b.z += b.vz * h;
      if (this.phase === 'rally' && !b.dead && pz !== 0 && Math.sign(pz) !== Math.sign(b.z)) {
        const f = pz / (pz - b.z);
        const yAt = py + (b.y - py) * f, xAt = px + (b.x - px) * f;
        if (Math.abs(xAt) < C.POST_X && yAt < netH(xAt) + C.R * 0.6) {
          b.x = xAt; b.y = Math.max(yAt, C.R); b.z = Math.sign(pz) * 0.05;
          b.vz = -b.vz * 0.12; b.vx *= 0.3; b.vy = Math.min(b.vy, 0);
          this.emit({ t: 'net' });
          this.fault(b.last, 'net');
        }
      }
      if (b.y <= C.R && b.vy < 0) {
        b.y = C.R; b.vy = -b.vy * C.E; b.vx *= C.KEEP; b.vz *= C.KEEP;
        this.onGround();
        if (Math.abs(b.vy) < 0.5) { b.vy = 0; if (b.dead) { b.vx = b.vz = 0; b.rest = true; break; } }
      }
    }
    if (this.phase === 'rally' && (Math.abs(b.z) > 18 || Math.abs(b.x) > 14)) {
      this.point(b.ground > 0 ? b.last : other(b.last), 'out');
    }
  }
  onGround() {
    const b = this.ball;
    if (b.dead || this.phase !== 'rally') { this.emit({ t: 'bounce', x: b.x, z: b.z, dead: true }); return; }
    b.ground++;
    const inB = Math.abs(b.x) <= C.HW + 0.04 && Math.abs(b.z) <= C.HL + 0.04;
    this.emit({ t: 'bounce', x: b.x, z: b.z, ok: inB });
    const hs = this.pl[b.last].s;
    if (b.ground === 1) {
      if (!inB) return this.fault(b.last, 'out');
      if (b.z * hs > 0) return this.fault(b.last, 'net');
      if (b.serve) {
        if (Math.abs(b.z) <= C.KITCHEN + 0.03) return this.fault(b.last, 'serve-kitchen');
        if (b.x * this.tgtSign < -0.04) return this.fault(b.last, 'serve-box');
      }
    } else {
      this.point(b.last, 'twobounce');
    }
  }

  /* ---------- AI ---------- */
  /* ボールの今後を先読みして、この側で打つべき点を返す */
  predict(side, volleyMode) {
    const s = this.pl[side].s, p = this.pl[side];
    const b = { ...this.ball };
    let best = null, apex = null;
    for (let t = 0; t < 4; t += 1 / 90) {
      const bounced = advance(b, 1 / 90);
      if (bounced) b.g = (b.g || this.ball.ground) + 1; else b.g = b.g || this.ball.ground;
      if (b.g >= 2) break;
      const own = b.z * s > 0.25;
      if (!own) continue;
      if (volleyMode && p.ai.high && b.g === 0 && b.vy < 0 && b.y < 2.0 && b.y > 1.2 && b.z * s > C.NVZ && b.z * s < 7.2) return { x: b.x, z: b.z, y: b.y, t };
      if (volleyMode && b.g === 0 && b.z * s < p.z * s + 0.1 && b.y > 0.5 && b.y < 1.7 && b.z * s > C.KITCHEN + 0.2) return { x: b.x, z: b.z, y: b.y, t };
      if (b.g >= 1) {
        if (b.y > 0.55 && b.y < 1.25 && b.vy <= 0) return { x: b.x, z: b.z, y: b.y, t };
        if (!apex || b.y > apex.y) apex = { x: b.x, z: b.z, y: b.y, t };
      }
    }
    return best || apex;
  }
  ai(side, dt) {
    const p = this.pl[side], s = p.s, b = this.ball, D = this.diff, a = p.ai;
    const opp = this.pl[other(side)];
    if (b.last === side) {
      // 自分が打った後。構えに戻る（3 球目以降はキッチン際へ詰める）
      const tz = b.hits >= 2 ? s * 3.2 : s * 6.9;
      this.moveToward(p, clamp(b.x * 0.45, -1.8, 1.8), tz, dt, D.speed);
      a.seen = -1;
      return;
    }
    if (a.seen !== b.hits) {
      a.seen = b.hits; a.wait = D.react * (0.7 + 0.6 * this.rng());
      // 高く上がった球は叩きにいく。低い球をノーバウンドで打つかは強さしだい
      const high = b.y + Math.max(0, b.vy) ** 2 / (2 * C.G) > 2.15;
      a.volley = b.hits >= 3 && this.rng() < (high ? D.smash : D.volley); a.high = high && a.volley; a.plan = null; a.planT = 0;
    }
    a.wait -= dt;
    if (a.wait > 0) { this.drive(p, 0, 0, dt); return; }
    a.planT -= dt;
    if (a.planT <= 0) { a.plan = this.predict(side, a.volley); a.planT = 0.07; }
    if (a.plan) {
      // 球の正面ではなく横に立つ。フォア側（右手側）を優先し、遠ければバック
      const fh = a.plan.x - s * 0.62, bh = a.plan.x + s * 0.55;
      const tx = Math.abs(fh - p.x) < Math.abs(bh - p.x) + 0.7 ? fh : bh;
      this.moveToward(p, tx, a.plan.z + s * 0.4, dt, D.speed);
    }
    else this.moveToward(p, clamp(b.x * 0.4, -1.8, 1.8), s * 6.0, dt, D.speed);
    const st = this.status(side);
    if (!st.reach || p.sw) return;
    const ok = st.volley
      ? a.volley && b.hits >= 3 && Math.abs(p.z) - (-s * p.vz > DASH ? -s * p.vz * 0.14 : 0) >= C.NVZ + 0.06 && b.y > 0.5 && b.y < (a.high ? 2.15 : 1.7)
      : (b.y > 0.3 && b.y < 1.6 && (b.vy <= 0.3 || st.d < 1.0)) || (b.y <= 0.45 && b.vy < 0);
    if (!ok) return;
    const dn = Math.abs(p.z), r = this.rng();
    const tired = 1 + 0.08 * Math.min(8, Math.max(0, b.hits - 6)); // 長いラリーほど雑になる
    const attack = b.hits > 8 ? 0.45 : 0;
    let type;
    if (dn > 5.0) {
      type = b.hits === 1 ? (r < 0.65 ? 'drive' : 'drop') : (r < 0.5 ? 'drop' : r < 0.6 && Math.abs(opp.z) < 3.6 ? 'lob' : 'drive');
    } else if (dn > 3.3) type = r < 0.55 - attack ? 'drop' : 'drive';
    else type = b.y > 0.8 ? (r < 0.6 ? 'drive' : 'drop') : r < 0.85 - attack ? 'drop' : 'drive';
    const side2 = Math.abs(opp.x) < 0.6 ? (this.rng() < 0.5 ? -1 : 1) : -Math.sign(opp.x);
    let ax = side2 * (1.0 + this.rng() * 1.5);
    let ad = type === 'drop' ? this.rng() * 0.7 : type === 'lob' ? 0.8 : 0.25 + this.rng() * 0.65;
    if (this.rng() < D.smart) {
      // 相手の位置を見て、一番いやな所へ：前にいれば頭上のロブか足元、後ろにいれば手前の隅へ落とす
      if (Math.abs(opp.z) < 3.6) {
        if (dn > 3.3 && r < 0.55) { type = 'lob'; ad = 0.9; ax = side2 * 1.2; }
        else { type = 'drive'; ad = 0.0 + this.rng() * 0.15; ax = side2 * 1.8; }
      } else if (dn > 3.3) { type = 'drop'; ad = 0.05 + this.rng() * 0.2; ax = side2 * (2.2 + this.rng() * 0.4); }
      else { type = b.y > 0.85 && st.volley ? 'drive' : 'drop'; ad = type === 'drive' ? 0.1 : 0.1; ax = side2 * 2.3; }
    }
    if (b.y > 1.3 && st.volley) { type = 'drive'; ad = 0.35 + this.rng() * 0.5; ax = side2 * (1.4 + this.rng() * 0.9); }
    // ときどき凡ミス（ネット・アウト）。長いラリーほど増える
    const slip = this.rng() < D.slip + 0.01 * Math.min(8, Math.max(0, b.hits - 4)) ? 3.2 : 1;
    const c = this.bestContact(side, 0.083, 0.17, a.volley);
    if (c && !(c.volley && b.hits < 3)) this.beginSwing(side, type, c, { x: ax, d: ad, err: D.err * tired * slip });
  }
}
export const REASONS = {
  early: 'はずむ前に打った', momentum: '勢いでキッチンに入った',
  out: 'アウト', net: 'ネット', twobounce: 'ツーバウンド', kitchen: 'キッチンでボレー',
  'serve-kitchen': 'サーブがキッチンに入った', 'serve-box': 'サーブが対角のコートに入らず',
};
