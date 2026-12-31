/* 距離関数（SDF）で形を作り、滑らかなメッシュに起こす。素材ファイルを使わずに一体感のある体を作るため */
import * as THREE from '../lib/three.module.min.js';

const { sqrt, abs, max, min, floor, ceil, hypot } = Math;
export const cl = (v, a, b) => (v < a ? a : v > b ? b : v);

export const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * 0.25; };
export const smax = (a, b, k) => -smin(-a, -b, k);
/* 太さの変わる棒 */
export const cone = (a, b, r1, r2) => {
  const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], L = bx * bx + by * by + bz * bz;
  return (x, y, z) => {
    const px = x - a[0], py = y - a[1], pz = z - a[2];
    const h = cl((px * bx + py * by + pz * bz) / L, 0, 1);
    return hypot(px - bx * h, py - by * h, pz - bz * h) - (r1 + (r2 - r1) * h);
  };
};
export const ball = (c, r) => {
  const [rx, ry, rz] = Array.isArray(r) ? r : [r, r, r], m = min(rx, ry, rz);
  return (x, y, z) => {
    const px = (x - c[0]) / rx, py = (y - c[1]) / ry, pz = (z - c[2]) / rz;
    const k0 = sqrt(px * px + py * py + pz * pz);
    if (k0 < 1e-4) return -m;
    const k1 = sqrt((px / rx) ** 2 + (py / ry) ** 2 + (pz / rz) ** 2);
    return (k0 * (k0 - 1)) / k1;
  };
};
export const rbox = (c, h, r) => (x, y, z) => {
  const qx = abs(x - c[0]) - h[0] + r, qy = abs(y - c[1]) - h[1] + r, qz = abs(z - c[2]) - h[2] + r;
  return hypot(max(qx, 0), max(qy, 0), max(qz, 0)) + min(max(qx, qy, qz), 0) - r;
};
export const blend = (k, ...fs) => (x, y, z) => { let d = fs[0](x, y, z); for (let i = 1; i < fs.length; i++) d = smin(d, fs[i](x, y, z), k); return d; };
export const cut = (f, n, o, k = 0.004) => (x, y, z) => smax(f(x, y, z), n[0] * x + n[1] * y + n[2] * z - o, k);
export const mirror = (f) => (x, y, z) => f(abs(x), y, z);

/* Naive surface nets */
export function sculpt(f, lo, hi, cell) {
  const nx = ceil((hi[0] - lo[0]) / cell) + 1, ny = ceil((hi[1] - lo[1]) / cell) + 1, nz = ceil((hi[2] - lo[2]) / cell) + 1;
  const v = new Float32Array(nx * ny * nz).fill(1), id = (i, j, k) => i + nx * (j + ny * k);
  const B = 4, half = (B * cell * 1.7321) / 2 + cell * 2;
  for (let k0 = 0; k0 < nz; k0 += B) for (let j0 = 0; j0 < ny; j0 += B) for (let i0 = 0; i0 < nx; i0 += B) {
    const c = f(lo[0] + (i0 + 1.5) * cell, lo[1] + (j0 + 1.5) * cell, lo[2] + (k0 + 1.5) * cell);
    if (abs(c) > half * 1.35) { if (c < 0) for (let k = k0; k < min(k0 + B, nz); k++) for (let j = j0; j < min(j0 + B, ny); j++) for (let i = i0; i < min(i0 + B, nx); i++) v[id(i, j, k)] = -1; continue; }
    for (let k = k0; k < min(k0 + B, nz); k++) for (let j = j0; j < min(j0 + B, ny); j++) for (let i = i0; i < min(i0 + B, nx); i++) v[id(i, j, k)] = f(lo[0] + i * cell, lo[1] + j * cell, lo[2] + k * cell);
  }
  const pos = [], idx = [], vi = new Int32Array(nx * ny * nz).fill(-1);
  const E = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]], c = new Float32Array(8);
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let mask = 0;
    for (let q = 0; q < 8; q++) { c[q] = v[id(i + (q & 1), j + ((q >> 1) & 1), k + (q >> 2))]; if (c[q] < 0) mask |= 1 << q; }
    if (mask === 0 || mask === 255) continue;
    let sx = 0, sy = 0, sz = 0, n = 0;
    for (const [a, b] of E) if ((c[a] < 0) !== (c[b] < 0)) {
      const t = c[a] / (c[a] - c[b]);
      sx += (a & 1) + ((b & 1) - (a & 1)) * t; sy += ((a >> 1) & 1) + (((b >> 1) & 1) - ((a >> 1) & 1)) * t; sz += (a >> 2) + ((b >> 2) - (a >> 2)) * t; n++;
    }
    vi[id(i, j, k)] = pos.length / 3;
    pos.push(lo[0] + (i + sx / n) * cell, lo[1] + (j + sy / n) * cell, lo[2] + (k + sz / n) * cell);
  }
  const quad = (a, b, cc, d, flip) => { if (a < 0 || b < 0 || cc < 0 || d < 0) return; if (flip) idx.push(a, cc, b, a, d, cc); else idx.push(a, b, cc, a, cc, d); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s = v[id(i, j, k)] < 0;
    if (s !== v[id(i + 1, j, k)] < 0) quad(vi[id(i, j - 1, k - 1)], vi[id(i, j, k - 1)], vi[id(i, j, k)], vi[id(i, j - 1, k)], !s);
    if (s !== v[id(i, j + 1, k)] < 0) quad(vi[id(i - 1, j, k - 1)], vi[id(i - 1, j, k)], vi[id(i, j, k)], vi[id(i, j, k - 1)], !s);
    if (s !== v[id(i, j, k + 1)] < 0) quad(vi[id(i - 1, j - 1, k)], vi[id(i, j - 1, k)], vi[id(i, j, k)], vi[id(i - 1, j, k)], !s);
  }
  // 面の上へ寄せて、法線は勾配から（段差が出ない）
  const N = new Float32Array(pos.length), e = cell * 0.35;
  for (let q = 0; q < pos.length; q += 3) {
    for (let it = 0; it < 2; it++) {
      const x = pos[q], y = pos[q + 1], z = pos[q + 2], d = f(x, y, z);
      let gx = f(x + e, y, z) - f(x - e, y, z), gy = f(x, y + e, z) - f(x, y - e, z), gz = f(x, y, z + e) - f(x, y, z - e);
      const l = hypot(gx, gy, gz) || 1; gx /= l; gy /= l; gz /= l;
      if (it === 0) { const m = cl(d, -cell * 0.6, cell * 0.6); pos[q] -= gx * m; pos[q + 1] -= gy * m; pos[q + 2] -= gz * m; }
      else { N[q] = gx; N[q + 1] = gy; N[q + 2] = gz; }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(N, 3));
  geo.setIndex(idx);
  return geo;
}
export function paint(geo, fn) {
  const p = geo.attributes.position, c = new Float32Array(p.count * 3), col = new THREE.Color();
  for (let i = 0; i < p.count; i++) { fn(col, p.getX(i), p.getY(i), p.getZ(i)); c[i * 3] = col.r; c[i * 3 + 1] = col.g; c[i * 3 + 2] = col.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return geo;
}
void floor;
