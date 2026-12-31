/* 体と小物の形を焼いて data/bodies.js に書き出す： node tools/bake.mjs */
import { writeFileSync } from 'node:fs';
import { geometry, LOOKS, PARTS } from '../js/body.js';
import { PROPS } from '../js/props.js';

const chunks = []; let off = 0; const meta = {};
const put = (a) => { const pad = (4 - (off % 4)) % 4; if (pad) { chunks.push(Buffer.alloc(pad)); off += pad; } const at = off, b = Buffer.from(a.buffer, a.byteOffset, a.byteLength); chunks.push(b); off += b.length; return at; };
function pack(g) {
  const p = g.attributes.position, n = p.count, lo = [9, 9, 9], hi = [-9, -9, -9]; for (let i = 0; i < n * 3; i++) { lo[i % 3] = Math.min(lo[i % 3], p.array[i]); hi[i % 3] = Math.max(hi[i % 3], p.array[i]); } const sz = hi.map((h, i) => h - lo[i]);
  const q = new Uint16Array(n * 3), o = new Int8Array(n * 4), N = g.attributes.normal.array; for (let i = 0; i < n * 3; i++) q[i] = Math.round(((p.array[i] - lo[i % 3]) / sz[i % 3]) * 65535); for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) o[i * 4 + k] = Math.round(N[i * 3 + k] * 127);
  const ix = g.index.array, big = n > 65535, m = { n, k: ix.length, lo, sz, p: put(q), o: put(o), big };
  if (g.attributes.skinIndex) { const s = g.attributes.skinWeight.array, w = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { let t = 0; for (let k = 1; k < 4; k++) { w[i * 4 + k] = Math.round(s[i * 4 + k] * 255); t += w[i * 4 + k]; } w[i * 4] = 255 - t; } m.s = put(Uint8Array.from(g.attributes.skinIndex.array)); m.w = put(w); }
  m.i = put(big ? Uint32Array.from(ix) : Uint16Array.from(ix)); return m;
}
const t0 = Date.now();
for (const s of ['near', 'far']) { meta[s] = {}; for (const n of PARTS) { meta[s][n] = pack(geometry(n, LOOKS[s], 0.0132)); console.log(s, n, meta[s][n].n); } }
meta.props = {}; for (const [n, f] of Object.entries(PROPS)) { meta.props[n] = pack(f()); console.log(n, meta.props[n].n); }
const b64 = Buffer.concat(chunks).toString('base64');
writeFileSync(new URL('../data/bodies.js', import.meta.url), '/* tools/bake.mjs の出力。手で直さない */\nexport const DATA = ' + JSON.stringify({ meta, b64 }) + ';\n');
console.log((b64.length / 1e6).toFixed(2) + ' MB', Date.now() - t0 + ' ms');
