import { Game, C, REASONS } from './game.js';
import { createView } from './view.js';
import { Sfx } from './audio.js';

const $ = (id) => document.getElementById(id), qa = (s) => [...document.querySelectorAll(s)];
const params = new URLSearchParams(location.search), body = document.body, sfx = new Sfx();
const store = (() => { try { return JSON.parse(localStorage.getItem('pickleball:v1')) || {}; } catch { return {}; } })();
const save = () => { try { localStorage.setItem('pickleball:v1', JSON.stringify(store)); } catch { /* 保存できなくても遊べる */ } };
const LEVEL = { easy: 'やさしい', normal: 'ふつう', hard: 'つよい' };
sfx.on = store.sound !== false;
const SCORING = { sideout: '<b>点が入るのはサーブ側だけ</b>受ける側が勝つと、点は入らずサーブ権が移る。先に 11 点を取り、2 点差をつけたら勝ち。', rally: '<b>勝てば必ず 1 点</b>サーブ側でも受ける側でも、ラリーに勝つと点が入り、次のサーブを打つ。先に 15 点を取り、2 点差をつけたら勝ち。' };
let diff = LEVEL[store.diff] ? store.diff : 'normal', scoring = SCORING[store.scoring] ? store.scoring : 'sideout', mode = 'load', isTouch = matchMedia('(pointer: coarse)').matches, view = null;
const demo = () => new Game({ difficulty: 'normal', controls: { near: 'ai', far: 'ai' }, seed: params.has('seed') ? +params.get('seed') : (Math.random() * 1e9) | 0 });
let game = demo();
const touch = (on) => { isTouch = on; body.classList.toggle('touch', on); };
touch(isTouch); addEventListener('touchstart', () => { if (!isTouch) { touch(true); layout(); } }, { passive: true });

/* ---------- 入力 ---------- */
const keys = new Set(), stick = { x: 0, y: 0, id: null, ox: 0, oy: 0 }, RAD = 50;
const pad = $('pad'), knob = $('knob'), zone = $('stickzone');
let strikeReq = null;
const KEYMAP = { drive: ['Space', 'KeyJ'], drop: ['KeyK', 'KeyZ'], lob: ['KeyL', 'KeyX'] };
const press = (type) => { strikeReq = { type, until: performance.now() + 350 }; }; // サーブの準備中に押しても取りこぼさない
function dropStick() { stick.id = null; stick.x = stick.y = 0; pad.className = ''; pad.style.cssText = ''; knob.style.transform = ''; }
function resetInput() { keys.clear(); strikeReq = null; dropStick(); }
addEventListener('keydown', (e) => {
  if (e.metaKey) keys.clear(); // macOS は Cmd 中の keyup が届かないことがある
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (mode === 'play' && ['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  if (!$('how').hidden) { if (e.code === 'Escape') how(false); return; }
  if (e.code === 'Enter' && mode === 'over' && $('over').hidden) return e.preventDefault();
  if (e.code === 'Enter' && (mode === 'title' || mode === 'over')) { const a = document.activeElement; if (a && a !== body && a.id !== 'start' && a.id !== 'again' && !a.dataset.diff && !a.dataset.scoring) return; e.preventDefault(); if (!e.repeat) startMatch(); return; }
  keys.add(e.code); if (e.repeat) return; sfx.unlock();
  if (e.code === 'KeyP' || e.code === 'Escape') return pause();
  if (e.code === 'KeyM') return setSound(!sfx.on);
  if (mode === 'play') for (const [t, cs] of Object.entries(KEYMAP)) if (cs.includes(e.code)) press(t);
});
addEventListener('keyup', (e) => keys.delete(e.code));
const away = () => { resetInput(); if (mode === 'play') pause(true); };
addEventListener('blur', away); document.addEventListener('visibilitychange', () => { if (document.hidden) { away(); sfx.sleep(); } else if (mode !== 'pause') sfx.wake(); });
const has = (...k) => k.some((q) => keys.has(q));
function readMove() {
  let x = has('ArrowRight', 'KeyD') - has('ArrowLeft', 'KeyA'), f = has('ArrowUp', 'KeyW') - has('ArrowDown', 'KeyS');
  if (stick.id !== null) { x += stick.x; f += stick.y; }
  const l = Math.hypot(x, f); return l > 1 ? { x: x / l, fwd: f / l } : { x, fwd: f };
}
zone.addEventListener('pointerdown', (e) => {
  if (stick.id !== null) return; sfx.unlock(); stick.id = e.pointerId; stick.ox = e.clientX; stick.oy = e.clientY; zone.setPointerCapture(e.pointerId);
  const r = zone.getBoundingClientRect(); pad.className = 'on'; pad.style.left = e.clientX - r.left + 'px'; pad.style.top = e.clientY - r.top + 'px';
});
zone.addEventListener('pointermove', (e) => {
  if (e.pointerId !== stick.id) return; let dx = e.clientX - stick.ox, dy = e.clientY - stick.oy; const l = Math.hypot(dx, dy); if (l > RAD) { dx *= RAD / l; dy *= RAD / l; }
  const m = Math.hypot(dx, dy) / RAD, k = m < 0.16 ? 0 : 1 / RAD; stick.x = dx * k; stick.y = -dy * k; knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
});
for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) zone.addEventListener(t, (e) => { if (e.pointerId === stick.id) dropStick(); });
for (const b of qa('[data-shot]')) {
  let down = 0;
  b.addEventListener('pointerdown', (e) => { e.preventDefault(); down = performance.now(); sfx.unlock(); if (mode === 'play') press(b.dataset.shot); b.classList.add('on'); });
  b.addEventListener('click', () => { if (performance.now() - down > 700 && mode === 'play') press(b.dataset.shot); }); // 補助技術からの操作
  for (const t of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(t, () => b.classList.remove('on'));
}

/* 遊んでいる間に画面が拡大しないようにする。iOS は viewport の指定を無視するので、操作そのものを止める */
for (const t of ['gesturestart', 'gesturechange', 'gestureend']) document.addEventListener(t, (e) => e.preventDefault(), { passive: false });
document.addEventListener('touchmove', (e) => { if (e.touches.length > 1 && e.cancelable) e.preventDefault(); }, { passive: false }); // 2 本指のピンチ
for (const el of [zone, ...qa('[data-shot]')]) el.addEventListener('touchstart', (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false }); // 連打の拡大と、長押しの虫眼鏡
document.addEventListener('dblclick', (e) => e.preventDefault());

/* ---------- 画面の出し入れ ---------- */
const show = (id, on) => { $(id).hidden = !on; const top = !$('how').hidden ? 'how' : !$('pause').hidden ? 'pause' : ''; for (const e of ['title', 'hud', 'over', 'pause', 'stage', 'shots']) $(e).inert = !!top && top !== e; };
const ICON = { on: '<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>', off: '<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5"/></svg>' };
function setSound(on) { sfx.on = on; store.sound = on; save(); sfx.ambience(on && (mode === 'play' || mode === 'over')); for (const b of qa('.snd')) { b.innerHTML = on ? ICON.on : ICON.off; b.setAttribute('aria-pressed', on); } }
function setDiff(d) { diff = d; store.diff = d; save(); for (const b of qa('[data-diff]')) { b.setAttribute('aria-checked', b.dataset.diff === d); b.tabIndex = b.dataset.diff === d ? 0 : -1; } record(); }
const statKey = () => diff + (scoring === 'rally' ? '-rally' : ''); // 戦績は得点方式ごとに分けて数える
function record() { const s = store.stats?.[statKey()]; $('record').textContent = s && s.w + s.l ? LEVEL[diff] + 'の戦績　' + s.w + ' 勝 ' + s.l + ' 敗' : ''; }
function setScoring(v) { scoring = v; store.scoring = v; save(); for (const b of qa('[data-scoring]')) { b.setAttribute('aria-checked', b.dataset.scoring === v); b.tabIndex = b.dataset.scoring === v ? 0 : -1; } $('how-score').innerHTML = SCORING[v]; record(); }
let helpLeft = 3;
function startMatch() {
  if (!view) return; sfx.unlock(); sfx.click(); sfx.ambience(sfx.on); resetInput();
  game = new Game({ difficulty: diff, scoring, controls: { near: 'human', far: 'ai' }, seed: (Math.random() * 1e9) | 0 }); view.reset();
  mode = body.dataset.mode = 'play'; banner(); for (const id of ['title', 'over', 'pause', 'how']) show(id, false); show('hud', true); shown = {}; score(); layout(); view.setMode('play'); helpLeft = 3; $('keys').classList.add('on');
}
function toTitle() { resetInput(); sfx.wake(); sfx.ambience(false); game = demo(); view.reset(); mode = body.dataset.mode = 'title'; banner(); rule(); for (const id of ['over', 'pause', 'hud']) show(id, false); show('title', true); $('keys').classList.remove('on'); setDiff(diff); layout(); view.setMode('title'); }
function pause(force) { resetInput(); if (mode === 'play') { mode = 'pause'; sfx.sleep(); show('pause', true); $('resume').focus({ preventScroll: true }); } else if (mode === 'pause' && force !== true) { mode = 'play'; sfx.wake(); show('pause', false); document.activeElement?.blur(); } }
let from = null;
function how(on) { if (on) from = document.activeElement; show('how', on); if (mode === 'pause') show('pause', !on); if (on) $('howClose').focus({ preventScroll: true }); else from?.focus({ preventScroll: true }); }
const on = (id, f) => $(id).addEventListener('click', f);
on('start', startMatch); on('again', startMatch); on('toTitle', toTitle); on('quit', toTitle); on('resume', () => pause()); on('btnPause', () => pause()); on('howto', () => how(true)); on('howto2', () => how(true)); on('howClose', () => how(false));
for (const b of qa('.snd')) b.addEventListener('click', () => { sfx.unlock(); setSound(!sfx.on); b.blur(); });
for (const [key, set] of [['diff', setDiff], ['scoring', setScoring]]) qa('[data-' + key + ']').forEach((b, i, all) => { b.addEventListener('click', () => { sfx.unlock(); sfx.click(); set(b.dataset[key]); }); b.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.code]; if (d) { e.preventDefault(); const q = all[(i + d + all.length) % all.length]; set(q.dataset[key]); q.focus(); } }); });

/* ---------- 情報表示 ---------- */
let bT = 0;
function banner(main, sub, cls = '', sec = 0) { const e = $('banner'); if (!main) { e.classList.remove('on'); bT = 0; return; } $('bmain').textContent = main; $('bsub').textContent = sub || ''; $('bsub').hidden = !sub; e.className = 'on ' + cls; bT = sec; }
let shown = {};
function score() { for (const [id, s] of [['sNear', 'near'], ['sFar', 'far']]) { const e = $(id), v = game.score[s]; if (shown[s] !== undefined && shown[s] !== v) { e.classList.remove('up'); void e.offsetWidth; e.classList.add('up'); } shown[s] = v; e.textContent = v; } }
const serving = () => { $('pNear').classList.toggle('sv', game.server === 'near'); $('pFar').classList.toggle('sv', game.server === 'far'); };
function popup(text, x, y, cls) { if (mode !== 'play') return; const e = document.createElement('i'); e.textContent = text; e.className = cls; e.style.left = Math.max(60, Math.min(innerWidth - 60, x)) + 'px'; e.style.top = Math.max(60, y) + 'px'; $('pops').append(e); setTimeout(() => e.remove(), 800); }
let ruleKey = '';
function rule(txt = '', cls = '') { if (txt === ruleKey) return; ruleKey = txt; const e = $('rule'); if (txt) e.textContent = txt; e.className = txt ? 'on ' + cls : ''; }
function updateRule(dt) {
  void dt; const b = game.ball, p = game.pl.near;
  if (game.phase === 'serve' && game.server === 'near' && !game.windup) return rule(isTouch ? '左をドラッグで狙い、「打つ」でサーブ' : '矢印で狙い、Space でサーブ');
  if (game.phase === 'rally' && b.last === 'far' && b.ground === 0) { if (b.hits < 3) return rule('はずむまで待つ', 'warn'); if (Math.abs(p.z) < C.NVZ) return rule('キッチンの中：はずむまで待つ', 'warn'); const q = game.status('near'); if (q.reach) return rule('ノーバウンドでも打てる', 'ok'); }
  rule();
}
const WHY = { early: ['はずむ前に打った'], momentum: ['勢いでキッチンに入った'], out: ['アウト', 'アウト'], net: ['ネット', 'ネット'], kitchen: ['キッチンでノーバウンド', 'キッチンでノーバウンド'], 'serve-kitchen': ['サーブがキッチンに入った', 'サーブがキッチンに入った'], 'serve-box': ['サーブが枠の外', 'サーブが枠の外'] };
void REASONS;
let lastHits = 0;
function handle(ev) {
  for (const e of ev) {
    const pan = e.x != null ? Math.max(-0.7, Math.min(0.7, e.x / 5)) : 0, far = e.z != null ? (e.z < 0 ? 0.62 : 1) : 1;
    if (e.t === 'hit') { sfx.hit(e.type, e.q, e.smash, pan, far, e.side); lastHits = game.ball.hits; }
    else if (e.t === 'bounce') { if (!e.dead || Math.abs(game.ball.vy) > 0.9) sfx.bounce(e.dead ? 0.5 : 1, pan, far); }
    else if (e.t === 'net') sfx.net();
    else if (e.t === 'whiff') { if (e.side === 'near') sfx.whiff(); }
    else if (e.t === 'serve') { serving(); { const me = e.side === 'near', s = game.score; banner(me ? 'あなたのサーブ' : 'CPU のサーブ', e.first ? 'コイントスで決定' : me ? s.near + ' – ' + s.far : s.far + ' – ' + s.near, '', 1.6); } /* 得点はサーブ側から読む */ if (--helpLeft < 0) $('keys').classList.remove('on'); }
    else if (e.t === 'point') {
      score(); const me = e.winner === 'near', who = me ? 'CPU' : 'あなた';
      const why = e.reason === 'twobounce' ? (e.hits >= 8 ? e.hits + ' 球のラリーを制した' : me ? '決まった' : '返せなかった') : WHY[e.reason][0] + '（' + who + '）';
      const txt = e.reason === 'twobounce' && !me ? '返せなかった' : why;
      banner(e.scored ? (me ? 'ポイント' : 'CPU のポイント') : me ? 'サーブ権を獲得' : 'サーブ権が CPU へ', txt, me ? 'win' : 'lose'); sfx.crowd((me ? 1 : 0.55) * (e.scored ? 1 : 0.7), e.hits); if (e.hits >= 5 && (e.reason === 'out' || e.reason === 'net')) sfx.ooh(Math.min(1, 0.55 + e.hits * 0.03)); if (me) sfx.win(0.12); else sfx.lose(0.12); }
  }
}
/* 足音：描いている足が着いた瞬間に鳴らす。速さが急に変わったら、靴がきしむ */
const gait = { near: { y: [0, 0], x: 0, z: 0 }, far: { y: [0, 0], x: 0, z: 0 } };
function footsteps(dt) {
  for (const k of ['near', 'far']) {
    const a = view.men[k], g = gait[k], v = a.vel, sp = Math.hypot(v.x, v.z), far = k === 'far' ? 0.55 : 1, pan = Math.max(-0.7, Math.min(0.7, a.pos.x / 5)), cut = Math.hypot(v.x - g.x, v.z - g.z) / Math.max(dt, 1 / 120);
    for (let i = 0; i < 2; i++) { const y = a.feet[i].y; if (y <= 0.004 && g.y[i] > 0.004 && sp > 0.9) { sfx.foot(Math.min(1, 0.35 + sp * 0.14), pan, far); if (cut > 22 && Math.random() < 0.4) sfx.squeak(Math.min(1, cut / 30), pan, far); } g.y[i] = y; }
    const e = 1 - Math.exp(-dt * 14); g.x += (v.x - g.x) * e; g.z += (v.z - g.z) * e;
  }
}
function finish(w) {
  if (mode !== 'play') return; mode = body.dataset.mode = 'over'; banner(); rule(); $('keys').classList.remove('on'); show('hud', false);
  const all = (store.stats ||= {}), r = (all[statKey()] ||= { w: 0, l: 0 }); if (w === 'near') r.w++; else r.l++; save(); view.setMode('win'); view.men[w].celebrate(true); sfx.crowd(1.3, 20); if (w === 'near') sfx.fanfare();
  $('overTitle').textContent = w === 'near' ? 'あなたの勝ち' : 'CPU の勝ち'; $('overScore').textContent = game.score.near + '–' + game.score.far;
  $('overStats').innerHTML = [['最長ラリー', (game.maxHits || 0) + ' 球'], [LEVEL[diff] + 'の戦績', r.w + ' 勝 ' + r.l + ' 敗']].map(([a, b]) => '<div><dt>' + a + '</dt><dd>' + b + '</dd></div>').join('');
  setTimeout(() => { if (mode === 'over') { show('over', true); $('again').focus({ preventScroll: true }); } }, 900);
}

/* ---------- ループ ---------- */
function layout() { if (!view) return; const port = innerWidth < innerHeight, low = innerHeight < 480; view.resize(mode === 'title' || mode === 'load' ? { top: 0, bot: 0 } : { top: port ? 96 : low ? 6 : 10, bot: port ? (isTouch ? 170 : 24) : low ? 4 : 18 }); }
addEventListener('resize', () => { layout(); if (view && (mode === 'pause' || window.__pbFrozen)) view.draw(game, 0, [], { live: mode !== 'title' }); });
let last = 0, stop = 0; // stop: 強く当たった瞬間の、ごく短い「ため」
function frame(now) { requestAnimationFrame(frame); try { step(now); } catch (err) { console.error(err); } } // 例外が出てもループは止めない
function step(now) {
  const real = last ? (now - last) / 1000 : 1 / 60; last = now; if (window.__pbFrozen) return; let dt = Math.min(0.1, real);
  if (mode === 'pause') return;
  if (stop > 0) { stop -= dt; dt *= 0.12; }
  const t = performance.now(), sr = strikeReq && t < strikeReq.until ? strikeReq.type : null;
  const sw0 = game.pl.near.sw, mv = readMove();
  for (let left = dt; left > 1e-6; left -= 1 / 40) game.update(Math.min(left, 1 / 40), mode === 'play' ? { near: { move: mv, strike: sr && game.pl.near.sw === sw0 ? sr : null } } : {}); // 遅い端末でも試合の速さは変えない
  if (strikeReq && (game.phase === 'point' || game.windup || game.pl.near.sw !== sw0 || t >= strikeReq.until - (game.phase === 'rally' ? 180 : 0))) strikeReq = null;
  const ev = game.events; game.events = [];
  if (mode === 'play') { handle(ev); updateRule(dt); if (bT > 0 && (bT -= dt) <= 0) banner(); if (game.over && game.timer > 1.7) finish(game.winner); }
  else if (mode === 'title' && game.over) { game.over = false; game.score = { near: 0, far: 0 }; }
  if (mode === 'play') for (const e of ev) if (e.t === 'hit' && e.side === 'near') stop = e.smash ? 0.085 : e.type === 'drive' ? 0.045 : 0;
  view.draw(game, dt, ev, { live: mode === 'play', real }); if (mode === 'play') footsteps(dt);
}
setSound(sfx.on); setDiff(diff); setScoring(scoring); body.classList.add('wait');
requestAnimationFrame(() => setTimeout(() => {
  try { view = createView($('c'), popup); } catch (e) { console.error(e); $('err').textContent = 'この端末では 3D の表示（WebGL 2）を始められませんでした。ブラウザを更新するか、別の端末で開いてください。'; show('err', true); $('start').textContent = '表示できません'; return; }
  view.vw.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  $('c').addEventListener('gone', () => { away(); $('err').textContent = '表示が中断されました。戻るまで少しお待ちください。'; show('err', true); }); $('c').addEventListener('back', () => { show('err', false); view.draw(game, 0, [], { live: mode === 'pause' }); });
  mode = 'title'; layout(); view.setMode('title', true); for (let i = 0; i < 40; i++) game.update(1 / 60, {}); game.events = [];
  requestAnimationFrame((n) => { frame(n); body.classList.remove('wait'); $('start').disabled = false; $('start').textContent = '試合をはじめる'; });
  if (params.has('debug')) window.__pb = { get game() { return game; }, get mode() { return mode; }, view, startMatch, toTitle, finish, tick(n, inp) { for (let i = 0; i < n; i++) { game.update(1 / 60, inp || {}); const ev = game.events; game.events = []; if (mode === 'play') { handle(ev); updateRule(1 / 60); if (bT > 0 && (bT -= 1 / 60) <= 0) banner(); } view.draw(game, 1 / 60, ev, { live: mode === 'play' }); } } };
}, 30));
