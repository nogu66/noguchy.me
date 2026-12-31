/* 効果音は WebAudio で合成（音声ファイルなし） */
export class Sfx {
  constructor() { this.ctx = null; this.on = true; }
  unlock(ctx) {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC && !ctx) return;
      const c = (this.ctx = ctx || new AC()); this.master = c.createGain(); this.master.gain.value = 0.62;
      const comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4; comp.attack.value = 0.002; comp.release.value = 0.12; this.master.connect(comp); comp.connect(c.destination);
      const n = c.sampleRate * 2, buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; this.noise = buf;
      // 客席と幕からの短い反射
      const m = Math.floor(c.sampleRate * 0.55), ir = c.createBuffer(2, m, c.sampleRate); for (let k = 0; k < 2; k++) { const q = ir.getChannelData(k); for (let i = 0; i < m; i++) q[i] = (Math.random() * 2 - 1) * Math.exp(-i / (c.sampleRate * 0.085)) * (i < c.sampleRate * 0.022 ? 0 : 1); }
      this.rev = c.createConvolver(); this.rev.buffer = ir; const rg = c.createGain(); rg.gain.value = 0.3; this.rev.connect(rg); rg.connect(this.master);
      if (this.want) this.ambience(true);
    }
    if (this.ctx.resume && this.ctx.state !== 'running' && !ctx) this.ctx.resume();
  }
  sleep() { if (this.ctx?.suspend) this.ctx.suspend(); }
  wake() { if (this.ctx?.resume) this.ctx.resume(); }
  out(pan = 0, wet = 0.5) { const c = this.ctx, g = c.createGain(); let h = g; if (c.createStereoPanner) { h = c.createStereoPanner(); h.pan.value = pan; g.connect(h); } h.connect(this.master); if (wet) { const w = c.createGain(); w.gain.value = wet; h.connect(w); w.connect(this.rev); } return g; }
  tone(f0, f1, dur, type, vol, when = 0, dst = null, att = 0.001) {
    if (!this.ctx || !this.on) return; const c = this.ctx, t = c.currentTime + when, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + att); g.gain.exponentialRampToValueAtTime(0.0001, t + att + dur); o.connect(g); g.connect(dst || this.master); o.start(t); o.stop(t + att + dur + 0.02);
  }
  burst(freq, q, dur, vol, when = 0, type = 'bandpass', dst = null) {
    if (!this.ctx || !this.on) return; const c = this.ctx, t = c.currentTime + when, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise; f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(f); f.connect(g); g.connect(dst || this.master); s.start(t, Math.random() * 1.5); s.stop(t + dur + 0.02);
  }
  /* 硬い面と穴あき球の「ポコッ」：1.2kHz 前後の短い響きに、当たりの破裂を重ねる */
  hit(type, q, smash, pan = 0, far = 1) {
    if (!this.ctx || !this.on) return; const v = (type === 'drop' ? 0.55 : type === 'drive' ? 1 : 0.8) * (0.7 + 0.3 * q) * far * (smash ? 1.25 : 1) * 1.75, b = { drive: 1240, drop: 1020, lob: 1120, serve: 1160 }[type] * (0.97 + Math.random() * 0.06), o = this.out(pan, 0.55);
    this.tone(b * 1.25, b, 0.055, 'sine', v * 0.62, 0, o); this.tone(b * 2.35, b * 2.1, 0.024, 'sine', v * 0.2, 0, o); this.tone(b * 0.42, b * 0.34, 0.07, 'sine', v * 0.34, 0, o); this.burst(2600, 0.8, 0.016, v * 0.5, 0, 'bandpass', o); if (smash) this.burst(900, 0.6, 0.09, 0.35, 0, 'bandpass', o);
  }
  bounce(v = 1, pan = 0, far = 1) { if (!this.ctx || !this.on) return; const o = this.out(pan, 0.35), a = v * far * 1.6; this.tone(760, 520, 0.035, 'sine', 0.24 * a, 0, o); this.tone(1750, 1500, 0.014, 'sine', 0.07 * a, 0, o); this.burst(3200, 0.7, 0.012, 0.12 * a, 0, 'bandpass', o); }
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
    const n = Math.floor(46 * v), o = [-0.6, 0, 0.6].map((p) => this.out(p, 0.3)); for (let i = 0; i < n; i++) { const w = 0.1 + Math.random() ** 1.3 * dur; this.burst(1100 + Math.random() * 1500, 1.1, 0.022, 0.075 * v * (1 - w / (dur * 1.3)), w, 'bandpass', o[i % 3]); }
  }
  /* 客席のざわめき */
  ambience(on) {
    this.want = on; if (!this.ctx) return; const c = this.ctx;
    if (!this.amb) { const s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(), l = c.createOscillator(), lg = c.createGain(); s.buffer = this.noise; s.loop = true; b.type = 'bandpass'; b.frequency.value = 480; b.Q.value = 0.5; g.gain.value = 0; l.frequency.value = 0.13; lg.gain.value = 110; l.connect(lg); lg.connect(b.frequency); s.connect(b); b.connect(g); g.connect(this.master); s.start(); l.start(); this.amb = g; }
    this.amb.gain.setTargetAtTime(on ? 0.022 : 0, c.currentTime, 0.5);
  }
}
