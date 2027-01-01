/* 体と小物の形を焼いて data/bodies.js に書き出す： node tools/bake.mjs */
import { writeFileSync } from 'node:fs';
import { geometry, LOOKS, PARTS } from '../js/body.js';
import { PROPS } from '../js/props.js';

const chunks = []; let off = 0; const meta = {};
const put = (a) => { const pad = (4 - (off % 4)) % 4; if (pad) { chunks.push(Buffer.alloc(pad)); off += pad; } const at = off, b = Buffer.from(a.buffer, a.byteOffset, a.byteLength); chunks.push(b); off += b.length; return at; };
/* 体全体を細かい升目に入れ、各頂点から周りへ線を飛ばして、どれだけ塞がれているかを測る */
function occlusion(geos) {
  const c = 0.014, key = (x, y, z) => Math.floor(x / c) * 73856093 ^ Math.floor(y / c) * 19349663 ^ Math.floor(z / c) * 83492791, solid = new Set();
  for (const g of geos) { const p = g.attributes.position.array, ix = g.index.array; for (let i = 0; i < ix.length; i += 3) for (const [a, b, d] of [[1, 0, 0], [0, 1, 0], [0, 0, 1], [1 / 3, 1 / 3, 1 / 3]]) solid.add(key(...[0, 1, 2].map((k) => p[ix[i] * 3 + k] * a + p[ix[i + 1] * 3 + k] * b + p[ix[i + 2] * 3 + k] * d))); }
  const N = 40, dirs = Array.from({ length: N }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / N, r = Math.sqrt(1 - y * y), a = i * 2.39996; return [r * Math.cos(a), y, r * Math.sin(a)]; });
  for (const g of geos) { const p = g.attributes.position.array, n = g.attributes.normal.array, ao = (g.ao = new Float32Array(p.length / 3)); for (let i = 0; i < ao.length; i++) { let hit = 0, tot = 0; const o = [0, 1, 2].map((k) => p[i * 3 + k] + n[i * 3 + k] * 0.03);
    for (const d of dirs) { const w = d[0] * n[i * 3] + d[1] * n[i * 3 + 1] + d[2] * n[i * 3 + 2]; if (w < 0.12) continue; tot += w; for (let t = 0.012; t < 0.24; t += 0.012) if (solid.has(key(o[0] + d[0] * t, o[1] + d[1] * t, o[2] + d[2] * t))) { hit += w * (1 - t / 0.26); break; } } ao[i] = 1 - hit / tot; }
    /* 升目の粗さで出る黒い点を、隣の頂点とならして消す */
    const ix = g.index.array; for (let k = 0; k < 5; k++) { const s = ao.slice(), w = new Float32Array(ao.length).fill(1); for (let i = 0; i < ix.length; i += 3) for (let e = 0; e < 3; e++) { const a = ix[i + e], b = ix[i + ((e + 1) % 3)]; s[a] += ao[b]; s[b] += ao[a]; w[a]++; w[b]++; } for (let i = 0; i < ao.length; i++) ao[i] = s[i] / w[i]; } }
}
function pack(g) {
  const p = g.attributes.position, n = p.count, lo = [9, 9, 9], hi = [-9, -9, -9]; for (let i = 0; i < n * 3; i++) { lo[i % 3] = Math.min(lo[i % 3], p.array[i]); hi[i % 3] = Math.max(hi[i % 3], p.array[i]); } const sz = hi.map((h, i) => h - lo[i]);
  const q = new Uint16Array(n * 3), o = new Int8Array(n * 4), N = g.attributes.normal.array; for (let i = 0; i < n * 3; i++) q[i] = Math.round(((p.array[i] - lo[i % 3]) / sz[i % 3]) * 65535); for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) o[i * 4 + k] = Math.round(N[i * 3 + k] * 127); o[i * 4 + 3] = g.ao ? Math.round(g.ao[i] * 127) : 127; }
  const ix = g.index.array, big = n > 65535, m = { n, k: ix.length, lo, sz, p: put(q), o: put(o), big };
  if (g.attributes.skinIndex) { const s = g.attributes.skinWeight.array, w = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { let t = 0; for (let k = 1; k < 4; k++) { w[i * 4 + k] = Math.round(s[i * 4 + k] * 255); t += w[i * 4 + k]; } w[i * 4] = 255 - t; } m.s = put(Uint8Array.from(g.attributes.skinIndex.array)); m.w = put(w); }
  m.i = put(big ? Uint32Array.from(ix) : Uint16Array.from(ix)); return m;
}
const t0 = Date.now();
for (const s of ['near', 'far']) { meta[s] = {}; const G = PARTS.map((n) => geometry(n, LOOKS[s], 0.0132)); occlusion(G); for (const [i, n] of PARTS.entries()) { meta[s][n] = pack(G[i]); console.log(s, n, meta[s][n].n); } }
meta.props = {}; for (const [n, f] of Object.entries(PROPS)) { meta.props[n] = pack(f()); console.log(n, meta.props[n].n); }
const b64 = Buffer.concat(chunks).toString('base64');
writeFileSync(new URL('../data/bodies.js', import.meta.url), '/* tools/bake.mjs の出力。手で直さない */\nexport const DATA = ' + JSON.stringify({ meta, b64 }) + ';\n');
console.log((b64.length / 1e6).toFixed(2) + ' MB', Date.now() - t0 + ' ms');
