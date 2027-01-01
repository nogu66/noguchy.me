/* 焼き込んだメッシュを読む */
import * as THREE from '../lib/three.module.min.js';
import { DATA } from '../data/bodies.js';

const bin = Uint8Array.from(atob(DATA.b64), (c) => c.charCodeAt(0)).buffer;
export function unpack(group) {
  const out = {};
  for (const [name, m] of Object.entries(DATA.meta[group])) {
    const g = new THREE.BufferGeometry(), q = new Uint16Array(bin, m.p, m.n * 3), p = new Float32Array(m.n * 3);
    for (let i = 0; i < p.length; i++) p[i] = m.lo[i % 3] + (q[i] / 65535) * m.sz[i % 3];
    g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(bin, m.o, m.n * 4), 4, true)); // 4 番目は、周りに塞がれていない度合い
    { const s = new Int8Array(bin, m.o, m.n * 4), a = new Uint8Array(m.n); for (let i = 0; i < m.n; i++) a[i] = Math.max(0, s[i * 4 + 3]) * 2; g.setAttribute('ao', new THREE.BufferAttribute(a, 1, true)); }
    if (m.s != null) { g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(bin, m.s, m.n * 4), 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(new Uint8Array(bin, m.w, m.n * 4), 4, true)); }
    g.setIndex(new THREE.BufferAttribute(m.big ? new Uint32Array(bin, m.i, m.k) : new Uint16Array(bin, m.i, m.k), 1));
    out[name] = g;
  }
  return out;
}
