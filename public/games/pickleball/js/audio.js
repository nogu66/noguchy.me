/* 効果音は WebAudio で合成（音声ファイルなし） */
/* 打球音の響き：[高さ, 2 次の比, 強さ, 3 次の比, 強さ, 長さ] */
const POP = [[1, 1.94, 0.2, 3.1, 0.07, 0.052], [1.045, 2.12, 0.15, 3.35, 0.1, 0.046], [0.965, 1.83, 0.24, 2.9, 0.05, 0.06], [1.02, 2.3, 0.17, 3.6, 0.06, 0.05], [0.985, 2.05, 0.11, 2.75, 0.11, 0.055], [1.075, 1.88, 0.18, 3.2, 0.04, 0.044]];

/* 拍手：一人ずつ、手の大きさと叩く速さを決めて重ねる */
function applause(c) {
  const sr = c.sampleRate, len = Math.floor(sr * 4), buf = c.createBuffer(2, len, sr), L = buf.getChannelData(0), R = buf.getChannelData(1);
  for (let p = 0; p < 34; p++) {
    const w = (2 * Math.PI * (850 + Math.random() * 1500)) / sr, r = 0.965 + Math.random() * 0.015, a1 = 2 * r * Math.cos(w), a2 = -r * r, pan = Math.random(), amp = (0.05 + Math.random() * 0.12) * (1 - r) * 22, gap = 0.19 + Math.random() * 0.12, n = Math.floor(sr * 0.022);
    for (let t = Math.random() * 0.3; t < 3.95; t += gap * (0.93 + Math.random() * 0.14)) { let y1 = 0, y2 = 0; const at = Math.floor(t * sr), a = amp * (0.7 + Math.random() * 0.5); for (let i = 0; i < n && at + i < len; i++) { const y = (Math.random() * 2 - 1) * Math.exp(-i / (sr * 0.0035)) + a1 * y1 + a2 * y2; y2 = y1; y1 = y; L[at + i] += y * a * (1 - pan * 0.8); R[at + i] += y * a * (0.2 + pan * 0.8); } }
  }
  return buf;
}

export class Sfx {
  constructor() { this.ctx = null; this.on = true; }
  unlock(ctx) {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC && !ctx) return;
      const c = (this.ctx = ctx || new AC()); this.master = c.createGain(); this.master.gain.value = 0.95;
      const comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4; comp.attack.value = 0.002; comp.release.value = 0.12; this.master.connect(comp); comp.connect(c.destination);
      const n = c.sampleRate * 2, buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; this.noise = buf;
      // 客席と幕からの短い反射
      const m = Math.floor(c.sampleRate * 0.55), ir = c.createBuffer(2, m, c.sampleRate); for (let k = 0; k < 2; k++) { const q = ir.getChannelData(k); for (let i = 0; i < m; i++) q[i] = (Math.random() * 2 - 1) * Math.exp(-i / (c.sampleRate * 0.085)) * (i < c.sampleRate * 0.022 ? 0 : 1); }
      this.rev = c.createConvolver(); this.rev.buffer = ir; const rg = c.createGain(); rg.gain.value = 0.3; this.rev.connect(rg); rg.connect(this.master);
      this.claps = [0, 1].map(() => applause(c)); this.turn = { near: -1, far: -1 };
      if (this.want) this.ambience(true);
    }
    if (this.ctx.resume && this.ctx.state !== 'running' && !ctx) this.ctx.resume();
  }
  sleep() { if (this.ctx?.suspend) this.ctx.suspend(); }
  wake() { if (this.ctx?.resume) this.ctx.resume(); }
  /* far: 手前 1、奥 0.6 前後。遠い音は小さいだけでなく、高い音が減り、響きが増える */
  out(pan = 0, wet = 0.5, far = 1) { const c = this.ctx, g = c.createGain(); let h = g; if (far < 1) { h = c.createBiquadFilter(); h.type = 'lowpass'; h.frequency.value = 4200; h.Q.value = 0.3; g.connect(h); wet *= 1.5; } const g0 = h; if (c.createStereoPanner) { h = c.createStereoPanner(); h.pan.value = pan; g0.connect(h); } h.connect(this.master); if (wet) { const w = c.createGain(); w.gain.value = wet; h.connect(w); w.connect(this.rev); } return g; }
  tone(f0, f1, dur, type, vol, when = 0, dst = null, att = 0.001) {
    if (!this.ctx || !this.on) return; const c = this.ctx, t = c.currentTime + when, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + att); g.gain.exponentialRampToValueAtTime(0.0001, t + att + dur); o.connect(g); g.connect(dst || this.master); o.start(t); o.stop(t + att + dur + 0.02);
  }
  burst(freq, q, dur, vol, when = 0, type = 'bandpass', dst = null) {
    if (!this.ctx || !this.on) return; const c = this.ctx, t = c.currentTime + when, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise; f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(f); f.connect(g); g.connect(dst || this.master); s.start(t, Math.random() * 1.5); s.stop(t + dur + 0.02);
  }
  /* 硬い面と穴あき球の「ポコッ」。響きの違う 6 通りを、直前と重ならない順で使い、二人のパドルで高さも変える */
  hit(type, q, smash, pan = 0, far = 1, side = 'near') {
    if (!this.ctx || !this.on) return; const v = (type === 'drop' ? 0.55 : type === 'drive' ? 1 : 0.8) * (0.7 + 0.3 * q) * far * (smash ? 1.25 : 1) * 1.75, o = this.out(pan, 0.5, far);
    const k = (this.turn[side] = (this.turn[side] + 1 + Math.floor(Math.random() * (POP.length - 1))) % POP.length), [f, r2, a2, r3, a3, len] = POP[k];
    const b = { drive: 1180, drop: 985, lob: 1070, serve: 1110 }[type] * f * (side === 'far' ? 1.1 : 1) * (0.985 + Math.random() * 0.03) * (0.94 + 0.06 * q), d = len * (type === 'drop' ? 1.25 : 1), soft = type === 'drop' ? 0.45 : 1;
    this.tone(b * 1.2, b, d, 'sine', v * 0.6, 0, o); this.tone(b * r2, b * r2 * 0.94, d * 0.5, 'sine', v * a2 * soft, 0, o); this.tone(b * r3, b * r3 * 0.97, d * 0.28, 'sine', v * a3 * soft, 0, o);
    this.tone(b * 0.4, b * 0.31, 0.07, 'sine', v * (q < 0.5 ? 0.46 : 0.32), 0, o); this.burst(2300 + k * 190, 0.8, 0.014, v * 0.48 * soft, 0, 'bandpass', o); if (smash) { this.burst(900, 0.6, 0.09, 0.35, 0, 'bandpass', o); this.tone(210, 90, 0.11, 'sine', 0.3, 0, o); }
  }
  /* 足音と、急に止まったときの靴のきしみ */
  foot(v, pan = 0, far = 1) { if (!this.ctx || !this.on) return; const o = this.out(pan, 0.2, far), a = v * far * (0.8 + Math.random() * 0.4); this.burst(300 + Math.random() * 160, 0.7, 0.05, 1.1 * a, 0, 'bandpass', o); this.burst(2400 + Math.random() * 900, 0.6, 0.022, 0.16 * a, 0.006, 'bandpass', o); }
  squeak(v, pan = 0, far = 1) {
    if (!this.ctx || !this.on) return; const c = this.ctx, t = c.currentTime; if (t < (this.sq || 0)) return; this.sq = t + 1.6;
    const o = this.out(pan, 0.35, far), f = 1500 + Math.random() * 900, d = 0.05 + Math.random() * 0.06, a = 0.06 * v * far, up = Math.random() < 0.5 ? 1.16 : 0.88; this.tone(f, f * up, d, 'triangle', a, 0, o, 0.008); this.tone(f * 1.51, f * 1.51 * up, d * 0.8, 'sine', a * 0.5, 0.004, o, 0.008); this.burst(f * 1.6, 3, d, a * 1.4, 0, 'bandpass', o);
  }
  bounce(v = 1, pan = 0, far = 1) { if (!this.ctx || !this.on) return; const o = this.out(pan, 0.35, far), a = v * far * 1.6, r = 0.94 + Math.random() * 0.12; this.tone(760 * r, 520 * r, 0.035, 'sine', 0.24 * a, 0, o); this.tone(1750 * r, 1500 * r, 0.014, 'sine', 0.07 * a, 0, o); this.burst(3200, 0.7, 0.012, 0.12 * a, 0, 'bandpass', o); }
  net() { if (!this.ctx || !this.on) return; const o = this.out(0, 0.3); this.burst(700, 0.6, 0.16, 0.42, 0, 'lowpass', o); this.tone(150, 95, 0.14, 'sine', 0.3, 0, o); this.burst(2400, 0.8, 0.07, 0.08, 0.02, 'bandpass', o); }
  whiff() { this.burst(1100, 0.7, 0.13, 0.13); this.burst(2300, 0.9, 0.08, 0.06, 0.03); }
  click() { this.tone(980, 860, 0.03, 'sine', 0.16); }
  win(d = 0) { [659, 988].forEach((f, i) => { this.tone(f, f, 0.34, 'triangle', 0.13, d + i * 0.1, null, 0.006); this.tone(f * 2, f * 2, 0.2, 'sine', 0.04, d + i * 0.1, null, 0.006); }); }
  lose(d = 0) { [440, 349].forEach((f, i) => this.tone(f, f, 0.3, 'triangle', 0.1, d + i * 0.13, null, 0.008)); }
  fanfare() { [[523, 0], [659, 0.13], [784, 0.26], [1047, 0.42], [784, 0.42], [659, 0.42]].forEach(([f, t]) => { this.tone(f, f, t > 0.4 ? 1.1 : 0.26, 'triangle', 0.12, 0.25 + t, null, 0.01); }); }
  /* 拍手と歓声 */
  crowd(k = 1, hits = 3) {
    if (!this.ctx || !this.on) return; const c = this.ctx, dur = 1.5 + Math.min(1.6, hits * 0.1), t = c.currentTime + 0.08, v = Math.min(1.4, k * (0.75 + hits * 0.03));
    for (const [f, q, a, pan] of [[620, 0.8, 0.13, -0.5], [980, 0.9, 0.12, 0.45], [1700, 0.8, 0.045, 0]]) { const s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.noise; s.loop = true; b.type = 'bandpass'; b.frequency.setValueAtTime(f * 0.85, t); b.frequency.linearRampToValueAtTime(f * 1.12, t + 0.35); b.frequency.linearRampToValueAtTime(f * 0.9, t + dur); b.Q.value = q; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(a * v, t + 0.22); g.gain.setValueAtTime(a * v, t + 0.4); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(b); b.connect(g); g.connect(this.out(pan, 0.4)); s.start(t, Math.random()); s.stop(t + dur + 0.05); }
    const s = c.createBufferSource(), g = c.createGain(); s.buffer = this.claps[Math.random() < 0.5 ? 0 : 1]; s.playbackRate.value = 0.94 + Math.random() * 0.12; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.06 * v, t + 0.3); g.gain.setValueAtTime(0.06 * v, t + dur * 0.5); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(g); g.connect(this.out(0, 0.35)); s.start(t, Math.random() * 0.4); s.stop(t + dur + 0.05);
  }
  /* 惜しい球への「おぉ…」。少しずつ高さの違う声を、母音の響きに通す */
  ooh(k = 1) {
    if (!this.ctx || !this.on) return; const c = this.ctx, t = c.currentTime + 0.12, o = this.out(0, 0.9), g = c.createGain(), dur = 0.95;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.8 * k, t + 0.16); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    for (const [f, q, a] of [[430, 4, 1], [820, 5, 0.5], [2500, 3, 0.05]]) { const b = c.createBiquadFilter(), w = c.createGain(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; w.gain.value = a; g.connect(b); b.connect(w); w.connect(o); }
    for (let i = 0; i < 12; i++) { const s = c.createOscillator(), a = c.createGain(), f = (i % 3 ? 128 : 215) * (0.86 + Math.random() * 0.3), w = Math.random() * 0.14; s.type = 'sawtooth'; s.frequency.setValueAtTime(f * 1.02, t); s.frequency.linearRampToValueAtTime(f * 1.12, t + 0.22 + w); s.frequency.linearRampToValueAtTime(f * 0.84, t + dur); a.gain.value = 0.055; s.connect(a); a.connect(g); s.start(t + w); s.stop(t + dur + 0.02); }
    const n = c.createBufferSource(), a = c.createGain(); n.buffer = this.noise; a.gain.value = 0.22; n.connect(a); a.connect(g); n.start(t, Math.random()); n.stop(t + dur);
  }
  /* 遠くの鳥。間をあけて、ときどき */
  bird() { if (!this.ctx || !this.on) return; const o = this.out(Math.random() * 1.6 - 0.8, 1, 0.5), f = 2900 + Math.random() * 1300, n = 2 + Math.floor(Math.random() * 4), gap = 0.09 + Math.random() * 0.08, up = Math.random() < 0.5 ? 1.22 : 0.82; for (let i = 0; i < n; i++) this.tone(f * (1 + i * 0.02), f * up, 0.05, 'sine', 0.014, i * gap, o, 0.012); }
  /* 客席のざわめき */
  ambience(on) {
    this.want = on; if (!this.ctx) return; const c = this.ctx;
    if (!this.amb) { const s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(), l = c.createOscillator(), lg = c.createGain(); s.buffer = this.noise; s.loop = true; b.type = 'bandpass'; b.frequency.value = 480; b.Q.value = 0.5; g.gain.value = 0; l.frequency.value = 0.13; lg.gain.value = 110; l.connect(lg); lg.connect(b.frequency); s.connect(b); b.connect(g); g.connect(this.master); s.start(); l.start(); this.amb = g; }
    this.amb.gain.setTargetAtTime(on ? 0.022 : 0, c.currentTime, 0.5); clearTimeout(this.birds);
    const next = () => { this.birds = setTimeout(() => { if (c.state === 'running') this.bird(); next(); }, 5000 + Math.random() * 9000); }; if (on) next();
  }
}
