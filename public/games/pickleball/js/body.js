/* 体の形。tools/bake.mjs がこれを使ってメッシュを作り、data/bodies.js に焼き込む（実行時は焼いたものを読む） */
import * as THREE from '../lib/three.module.min.js';
import { sculpt, cone, ball, rbox, blend, cut, mirror, smin, smax, cl } from './sculpt.js';

const ss = (a, b, x) => { const t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
/* 基本姿勢（腕を下げ気味に開いた形）。ネット側が -z、右手が +x */
export const J = {
  hips: [0, 0.93, 0], spine: [0, 1.05, 0.005], chest: [0, 1.22, 0.01], neck: [0, 1.46, 0.015], head: [0, 1.56, 0.0],
  sh: [0.178, 1.405, 0.012], el: [0.335, 1.185, 0.02], wr: [0.475, 0.985, -0.005], hd: [0.52, 0.92, -0.012],
  hp: [0.092, 0.9, 0], kn: [0.108, 0.495, -0.012], an: [0.112, 0.085, 0.022], toe: [0.118, 0.03, -0.13],
};
export const L_ARM = [Math.hypot(0.157, 0.22, 0.008), Math.hypot(0.14, 0.2, 0.025)];
export const L_LEG = [Math.hypot(0.016, 0.405, 0.012), Math.hypot(0.004, 0.41, 0.034)];
export const NAMES = ['hips', 'spine', 'chest', 'neck', 'head', 'uaR', 'faR', 'hdR', 'uaL', 'faL', 'hdL', 'thR', 'shR', 'ftR', 'thL', 'shL', 'ftL'];
export const B = Object.fromEntries(NAMES.map((n, i) => [n, i]));
export const mx = (p, m) => (m ? [-p[0], p[1], p[2]] : p);
/* 重み付けに使う線分 */
const SEG = {
  hips: [[0, 0.86, 0], [0, 0.99, 0]], spine: [[0, 1.05, 0], [0, 1.15, 0]], chest: [[0, 1.24, 0], [0, 1.42, 0]], neck: [[0, 1.46, 0.015], [0, 1.54, 0]], head: [[0, 1.6, 0], [0, 1.75, 0]],
};
for (const m of [0, 1]) {
  const k = m ? 'L' : 'R';
  SEG['ua' + k] = [mx([0.21, 1.36, 0.012], m), mx(J.el, m)]; SEG['fa' + k] = [mx(J.el, m), mx(J.wr, m)]; SEG['hd' + k] = [mx(J.wr, m), mx(J.hd, m)];
  SEG['th' + k] = [mx([0.095, 0.84, 0], m), mx(J.kn, m)]; SEG['sh' + k] = [mx(J.kn, m), mx(J.an, m)]; SEG['ft' + k] = [mx([0.112, 0.05, 0.03], m), mx(J.toe, m)];
}
function segD(s, x, y, z) {
  const [a, b] = s, bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2];
  const h = cl(((x - a[0]) * bx + (y - a[1]) * by + (z - a[2]) * bz) / (bx * bx + by * by + bz * bz), 0, 1);
  return Math.hypot(x - a[0] - bx * h, y - a[1] - by * h, z - a[2] - bz * h);
}
function skin(geo, names, pow = 5) {
  const p = geo.attributes.position, si = new Uint16Array(p.count * 4), sw = new Float32Array(p.count * 4);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), w = [];
    for (const n of names) {
      if (/[LR]$/.test(n) && (n.endsWith('R') ? x < -0.015 : x > 0.015)) continue; // 反対側の手足に引っぱられない
      w.push([B[n], 1 / (segD(SEG[n], x, y, z) + 0.012) ** pow]);
    }
    w.sort((a, b) => b[1] - a[1]);
    let t = 0; for (let q = 0; q < 4 && q < w.length; q++) t += w[q][1];
    for (let q = 0; q < 4 && q < w.length; q++) { si[i * 4 + q] = w[q][0]; sw[i * 4 + q] = w[q][1] / t; }
  }
  geo.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); geo.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
  return geo;
}


export const LOOKS = {
  near: { skin: '#d09a74', shirt: ['#7fe0cf', '#b3a2ec', '#ffab9a'], short: '#20232e', trim: '#7fe0cf', cap: '#fbfaf6', hair: '#54382a', shoe: '#fafaf8', sole: '#3a78ff', sock: '#20232e', female: false, paddle: ['#1b1e29', '#ff6f42'] },
  far: { skin: '#e8b793', shirt: ['#ff7a5a', '#ff6748', '#fb5a42'], short: '#fbf9f4', trim: '#ff6a4a', cap: '#fbfaf6', hair: '#7a4526', shoe: '#ffffff', sole: '#ff6a4a', sock: '#fbfaf6', female: true, paddle: ['#22366b', '#ffd84a'] },
};
export const PARTS = ['skin', 'shirt', 'low', 'shoe', 'sock', 'hair', 'cap'];
/* 画素ごとの塗り分け。P は基本姿勢での位置 */
export const PAINT = {
  skin: 'float ck=exp(-pow((abs(P.x)-.05)/.026,2.)-pow((P.y-1.618)/.024,2.))*step(P.z,-.05)*step(1.5,P.y);float kn=exp(-pow((P.y-.5)/.045,2.))*step(P.y,.8);float hn=exp(-pow((length(vec2(abs(P.x)-.5,P.y-.93)))/.05,2.));vec3 c=mix(uA,uA*vec3(1.05,.72,.64),ck*.55+kn*.22+hn*.25);',
  shirt: 'float t=clamp((1.44-P.y)/.5,0.,1.);vec3 c=mix(mix(uA,uB,smoothstep(.12,.52,t)),uC,smoothstep(.5,.95,t));float e=fwidth(P.y)*.7+.0004;float cr=length(vec2(P.x,(P.z-.018)*.95));c=mix(c,vec3(.97),smoothstep(.083+e,.083,cr)*step(1.43,P.y));c*=1.-.22*exp(-pow((P.y-uH-.022)/.0013,2.))*step(abs(P.x),.2);float bk=smoothstep(.0,.004,.036-length(vec2(P.x,(P.y-1.375)*1.0)))*step(0.02,P.z);c=mix(c,vec3(.97),bk*uK);',
  low: 'vec3 c=uA;float e=fwidth(P.x)+.0006;float hem=smoothstep(uH+.017+e,uH+.017,P.y);c=mix(c,uB,hem*uK);float sd=smoothstep(.0,.35,abs(P.x)/(length(vec2(P.x,P.z*1.6))+.001)-.9)*4.;c=mix(c,uB,clamp(smoothstep(.013+e,.013,abs(P.z-.004))*step(.12,abs(P.x))*(1.-uK),0.,1.));c*=1.-.3*exp(-pow((P.y-uH-.012)/.0014,2.))*(1.-uK);',
  shoe: 'vec3 c=uA;float e=.0012;float f=abs(P.z-(-.022-(P.y-.05)*.8));c=mix(c,uB,smoothstep(.0105+e,.0105,f)*step(.036,P.y)*step(P.y,.09));c=mix(c,vec3(.80,.82,.86),smoothstep(-.1,.4,sin(P.z*320.))*step(P.z,-.036)*step(-.098,P.z)*step(.045,P.y)*smoothstep(.019,.016,abs(abs(P.x)-.114)));c=mix(c,uB,smoothstep(.0125,.0105,P.y));c*=1.-.25*exp(-pow((P.y-.027)/.0022,2.));',
  sock: 'vec3 c=uA*(.94+.06*sin(P.y*900.));c=mix(c,uB,smoothstep(.0062,.0052,abs(P.y-uH)));',
  hair: 'float a=atan(P.x,P.z-.01);vec3 c=uA*(.80+.34*abs(sin(a*17.+sin(P.y*38.)*.9))*(.7+.3*sin(a*41.)));',
  cap: 'vec3 c=uA;float s=abs(sin(atan(P.x,P.z-.004)*3.));c*=1.-.16*smoothstep(.035,.0,s)*step(1.725,P.y)*(1.-uK);c*=1.-.12*exp(-pow((P.y-1.7+P.z*.1)/.0016,2.))*(1.-uK);',
};
function join(a, b) {
  const g = new THREE.BufferGeometry(), n = a.attributes.position.count;
  for (const k of Object.keys(a.attributes)) { const p = a.attributes[k], q = b.attributes[k], r = new p.array.constructor(p.array.length + q.array.length); r.set(p.array); r.set(q.array, p.array.length); g.setAttribute(k, new THREE.BufferAttribute(r, p.itemSize)); }
  g.setIndex([...a.index.array, ...Array.from(b.index.array, (i) => i + n)]); return g;
}
/* 表面の凹凸と、つや。h は高さ（m）。fuzz は布の縁の柔らかい光 */
export const RELIEF = `
float hs3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float ns3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hs3(i),hs3(i+vec3(1,0,0)),f.x),mix(hs3(i+vec3(0,1,0)),hs3(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs3(i+vec3(0,0,1)),hs3(i+vec3(1,0,1)),f.x),mix(hs3(i+vec3(0,1,1)),hs3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float ridge(vec3 p){float a=1.-abs(ns3(p)*2.-1.);return a*a*(3.-2.*a);}
float vis(float px,float w){return 1.-smoothstep(w*.22,w*.5,px);}
float weave(vec3 P,float w){float a=atan(P.x,P.z)*.14;vec2 q=vec2(a,P.y)*6.2832/w;return sin(q.x)*sin(q.y);}
float gv(float d,float w,float px){float W=max(w,px*1.5);return -exp(-d*d/(W*W))*w/W;} /* 1 画素より細い溝は、幅を広げて浅くする */
#define groove(d,w) gv(d,w,px)
vec3 reliefN(vec3 n,vec3 p,float h,float fd){vec3 sx=dFdx(p),sy=dFdy(p),r1=cross(sy,n),r2=cross(n,sx);float dt=dot(sx,r1)*fd;vec3 g=sign(dt)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(dt)*n-g);}
`;
const WRINKLE = '(ridge(vec3(P.x*9.+P.y*7.,P.y*17.-abs(P.x)*13.,P.z*9.))*.0125*smoothstep(1.34,1.0,P.y)+ridge(vec3(P.x*13.,P.y*9.+P.x*sign(P.x)*18.,P.z*13.)+4.)*.0085*smoothstep(.1,.19,abs(P.x))*smoothstep(1.12,1.24,P.y))';
export const SURFACE = {
  skin: { rough: '.5+.14*ns3(P*60.)+.1*step(P.y,.8)-.07*step(1.5,P.y)', bump: 'ns3(P*240.)*.00012*vis(px,.006)', fuzz: '.05' },
  shirt: { rough: '.86-.1*ridge(P*40.)', bump: WRINKLE + '+weave(P,.0052)*.00032*vis(px,.0052)+groove(P.y-uH-.022,.0016)*.0009+groove(abs(P.x)-.142,.0016)*.0008*step(1.2,P.y)', fuzz: '.2' },
  low: { rough: '.82+.1*ns3(P*50.)', bump: '(ridge(vec3(P.x*12.+P.y*10.,P.y*15.-abs(P.x)*8.,P.z*12.))*.0115*(1.-uK)*smoothstep(1.0,.86,P.y))+weave(P,.004)*.0002*vis(px,.004)+groove(P.y-uH-.012,.0016)*.0009*(1.-uK)+groove(P.x,.002)*.001*(1.-uK)', fuzz: '.22' },
  shoe: { rough: 'mix(.92,.46+.2*ns3(P*90.),smoothstep(.026,.031,P.y))', bump: 'sin(P.x*900.)*sin(P.z*900.)*.00022*vis(px,.007)*step(.034,P.y)+groove(P.y-.028,.0016)*.0016+groove(abs(P.z-(-.022-(P.y-.05)*.8))-.0125,.0011)*.0006*step(.036,P.y)', fuzz: '.05' },
  sock: { rough: '.96', bump: 'sin(atan(abs(P.x)-.112,P.z-.022)*30.)*.0004*vis(px,.006)', fuzz: '.25' },
  hair: { rough: '.42+.25*ns3(P*vec3(70.,18.,70.))', bump: 'sin(atan(P.x,P.z-.01)*58.+sin(P.y*46.)*1.3)*.0009*vis(px,.009)', fuzz: '.12' },
  cap: { rough: '.84', bump: 'weave(P,.004)*.00016*vis(px,.004)+groove(abs(sin(atan(P.x,P.z-.004)*3.))*.034,.0016)*.0009*step(1.727,P.y)*(1.-uK)+groove(length(vec2(P.x/.092,(P.z+.1)/.098))*.09-.078,.001)*.0005*step(P.z,-.09)+groove(length(vec2(P.x/.092,(P.z+.1)/.098))*.09-.07,.001)*.0005*step(P.z,-.09)', fuzz: '.18' },
};
export function geometry(name, look, cell) {
  const f = look.female, all = (a) => a.concat(a.filter((n) => n.endsWith('R')).map((n) => n.slice(0, -1) + 'L')), hs = f ? 0.96 : 1, lr = f ? 0.9 : 1;
  const sh = f ? [0.158, 1.4, 0.012] : [0.176, 1.402, 0.012];
  if (name === 'skin') {
    const face = blend(0.05, ball([0, 1.668, 0.004], [0.099 * hs, 0.116, 0.113]), ball([0, 1.602, -0.028], [0.07 * hs, 0.066, 0.078]), ball([0, 1.566, -0.05], [f ? 0.03 : 0.04, 0.026, 0.036]), mirror(ball([0.045, 1.622, -0.066], [0.034, 0.03, 0.03])));
    const brow = mirror(cone([0.018, 1.684, -0.1], [0.056, 1.682, -0.086], 0.011, 0.008));
    const nose = cone([0, 1.66, -0.108], [0, 1.624, -0.128], 0.0085, f ? 0.013 : 0.016), ear = ball([0.1 * hs, 1.636, 0.012], [0.013, 0.031, 0.02]);
    const headF = blend(0.02, blend(0.03, face, brow), nose, mirror(ear)), neckF = cone([0, 1.38, 0.022], [0, 1.57, 0.008], f ? 0.048 : 0.057, f ? 0.043 : 0.051), ar = f ? 0.84 : 1;
    const armF = blend(0.05, cone(sh, J.el, 0.051 * ar, 0.039 * ar), cone([0.22, 1.335, -0.004], [0.29, 1.245, 0.004], 0.046 * ar, 0.036 * ar), cone(J.el, [0.385, 1.115, 0.012], 0.038 * ar, 0.0395 * ar), cone([0.385, 1.115, 0.012], J.wr, 0.039 * ar, 0.0285 * ar));
    const hx = 0.5, hy = 0.945, hz = -0.008, palm = ball([hx, hy, hz], [0.03, 0.045, 0.04]), fs = [0, 1, 2, 3].map((i) => { const z = hz + (i - 1.5) * 0.0175; return blend(0.006, cone([hx + 0.024, hy - 0.012, z], [hx + 0.03, hy - 0.04, z], 0.0098, 0.0095), cone([hx + 0.03, hy - 0.04, z], [hx + 0.004, hy - 0.05, z], 0.0095, 0.0085)); });
    const thumb = blend(0.01, cone([hx - 0.012, hy + 0.014, hz - 0.03], [hx - 0.006, hy - 0.022, hz - 0.046], 0.0135, 0.011), cone([hx - 0.006, hy - 0.022, hz - 0.046], [hx + 0.012, hy - 0.042, hz - 0.042], 0.011, 0.009));
    const handF = blend(0.009, palm, ...fs, thumb);
    const legF = blend(0.075, cone([0.1, 0.84, 0.004], J.kn, 0.082 * lr, 0.053 * lr), cone([0.1, 0.72, -0.018], [0.106, 0.58, -0.016], 0.064 * lr, 0.05 * lr), cone([0.108, 0.46, 0.002], [0.112, 0.345, 0.02], 0.046 * lr, 0.0475 * lr), cone([0.112, 0.34, 0.018], J.an, 0.047 * lr, 0.035 * lr), ball([0.108, 0.502, -0.026], [0.034, 0.042, 0.03]));
    const limbs = mirror((x, y, z) => Math.min(armF(x, y, z), legF(x, y, z)));
    // 服の下になる所は作らない（動いたときに突き抜けて見えるため）
    const d = f ? [0.62, -0.785] : [0.58, -0.81], c0 = f ? [0.232, 1.29] : [0.262, 1.255], sl = d[0] * c0[0] + d[1] * c0[1] - 0.028, lt = f ? 0.7 : 0.622;
    const bare = (x, y, z) => { const a = Math.abs(x); return Math.max(limbs(x, y, z), y > 0.88 ? sl - (d[0] * a + d[1] * y) : y - lt); };
    const main = skin(sculpt((x, y, z) => Math.min(bare(x, y, z), Math.max(smin(headF(x, y, z), neckF(x, y, z), 0.035), 1.425 - y)), [-0.58, 0.03, -0.17], [0.58, 1.8, 0.15], cell), all(['neck', 'head', 'uaR', 'faR', 'thR', 'shR', 'ftR', 'chest']));
    // 手は別の塊にして手の骨だけに付ける（ひねったときに手首が絞れないように、手首は球でつなぐ）
    const hand = skin(sculpt(mirror(blend(0.012, handF, cone(J.wr, [0.492, 0.96, -0.007], 0.0285 * ar, 0.025 * ar))), [-0.56, 0.86, -0.08], [0.56, 1.03, 0.06], cell * 0.62), ['hdR', 'hdL']);
    return join(main, hand);
  }
  if (name === 'shirt') {
    const tw = f ? 0.86 : 1, torso = blend(0.11, ball([0, 1.3, 0.008], [0.176 * tw, 0.165, 0.118 * (f ? 0.95 : 1)]), ball([0, 1.1, 0.004], [f ? 0.122 : 0.152, 0.17, f ? 0.097 : 0.112]), ball([0, 0.96, 0.004], [f ? 0.146 : 0.158, 0.12, 0.12]));
    const yoke = cone([-0.125 * tw, 1.398, 0.014], [0.125 * tw, 1.398, 0.014], f ? 0.05 : 0.058, f ? 0.05 : 0.058), trap = mirror(cone([0.03, 1.445, 0.026], [0.13 * tw, 1.405, 0.018], 0.04, 0.04));
    const bust = f ? blend(0.06, mirror(ball([0.055, 1.285, -0.062], [0.062, 0.058, 0.052])), ball([0, 1.285, -0.056], [0.07, 0.05, 0.045])) : blend(0.05, mirror(ball([0.07, 1.325, -0.06], [0.08, 0.055, 0.048])), mirror(ball([0.09, 1.31, 0.07], [0.08, 0.09, 0.045])));
    const d = f ? [0.62, -0.785, 0] : [0.58, -0.81, 0], c0 = f ? [0.232, 1.29] : [0.262, 1.255], slv = cut(cone(sh, f ? [0.262, 1.262, 0.016] : [0.31, 1.215, 0.016], f ? 0.055 : 0.063, f ? 0.057 : 0.07), d, d[0] * c0[0] + d[1] * c0[1], 0.012);
    const collar = cut(cone([0, 1.42, 0.022], [0, 1.5, 0.015], 0.074, f ? 0.05 : 0.062), [0, 1, -0.25], 1.474, 0.01), all0 = blend(0.018, blend(0.06, torso, yoke, trap, bust, mirror(slv)), collar);
    const fold = (x, y, z) => { const w = ss(1.3, 1.02, y); return (Math.sin(y * 58 + x * 22 + Math.sin(z * 26 + x * 9) * 1.4) * 0.0024 + Math.sin(y * 31 - x * 37 + z * 14) * 0.0018) * w + Math.sin(x * 60 + y * 30) * 0.0008 * ss(0.15, 0.24, Math.abs(x)); };
    return skin(sculpt(cut((x, y, z) => all0(x, y, z) + fold(x, y, z), [0, -1, 0], f ? -0.95 : -0.872, 0.012), [-0.36, 0.84, -0.17], [0.36, 1.54, 0.17], cell), ['hips', 'spine', 'chest', 'uaR', 'uaL'], 4);
  }
  if (name === 'low') {
    let low;
    if (f) { const pleat = (x, z) => Math.cos(Math.atan2(z, x) * 13) * 0.0068; low = (x, y, z) => { const t = cl((1.0 - y) / 0.32, 0, 1), rx = 0.136 + t * 0.112, rz = 0.108 + t * 0.118, k = Math.hypot(x / rx, (z - 0.006) / rz); return smax(smax((k - 1) * rz * 0.86 + pleat(x, z) * t * t, y - 0.985, 0.012), 0.672 - y, 0.012); }; } else {
      const leg = cone([0.084, 0.88, 0.004], [0.117, 0.56, -0.004], 0.1, 0.107), hipB = ball([0, 0.93, 0.006], [0.156, 0.1, 0.119]), sideL = (x, y, z) => smax(leg(x, y, z), 0.007 - x - ss(0.74, 0.82, y) * 0.2, 0.012);
      low = cut((x, y, z) => { const a = Math.abs(x); return smin(hipB(x, y, z), smin(sideL(x, y, z), sideL(-x, y, z), 0.004), 0.05) + (Math.sin(y * 42 + a * 34 + z * 20) * 0.002 + Math.sin(y * 23 - z * 40) * 0.0016) * ss(0.9, 0.8, y); }, [0, -1, 0], -0.6, 0.012);
    }
    const a = SEG.thR, b = SEG.thL; if (f) { SEG.thR = [[0.1, 0.8, 0], [0.108, 0.6, 0]]; SEG.thL = [[-0.1, 0.8, 0], [-0.108, 0.6, 0]]; }
    const g = skin(sculpt(low, [-0.27, 0.55, -0.24], [0.27, 1.05, 0.24], cell), ['hips', 'spine', 'thR', 'thL'], f ? 3.0 : 5); SEG.thR = a; SEG.thL = b; return g;
  }
  if (name === 'shoe') {
    const out = (x, z) => { const t = (z + 0.05) / 0.122, w = 0.0405 * Math.sqrt(Math.max(0.0001, 1 - Math.min(1, Math.abs(t)) ** 3.2)) * (1 - 0.1 * ss(-0.1, 0.8, t)), cx = 0.115 + 0.006 * Math.sin((z + 0.05) * 14); return Math.max(Math.abs(x - cx) - w, Math.abs(t) * 0.122 - 0.122); };
    const upper = blend(0.045, ball([0.114, 0.047, -0.118], [0.0395, 0.035, 0.056]), ball([0.114, 0.062, 0.008], [0.0395, 0.052, 0.062]), cone([0.114, 0.066, -0.06], [0.113, 0.1, 0.008], 0.032, 0.0385)), hole = cone([0.113, 0.1, 0.014], [0.113, 0.14, 0.022], 0.033, 0.036);
    return skin(sculpt(mirror((x, y, z) => smin(smax(smax(upper(x, y, z), 0.02 - y, 0.006), -hole(x, y, z), 0.008), smax(out(x, z), Math.abs(y - 0.0135) - 0.0145, 0.01), 0.006)), [-0.18, -0.01, -0.2], [0.18, 0.16, 0.1], cell * 0.68), ['ftR', 'ftL']);
  }
  if (name === 'sock') return skin(sculpt(mirror(cut(cone([0.112, 0.3, 0.022], [0.112, 0.07, 0.022], 0.049 * lr + 0.0035, 0.0385), [0, 1, 0], f ? 0.165 : 0.205, 0.008)), [-0.18, 0.05, -0.05], [0.18, 0.24, 0.1], cell * 0.8), ['shR', 'shL', 'ftR', 'ftL'], 6);
  const skull = ball([0, 1.672, 0.008], [0.108 * hs, 0.124, 0.124]);
  if (name === 'hair') {
    const strand = (x, y, z) => Math.sin(Math.atan2(x, z - 0.01) * 26 + Math.sin(y * 40)) * 0.0011, curl = (x, y, z) => Math.sin(x * 88 + 1) * Math.sin(y * 80 + z * 30) * Math.sin(z * 86) * 0.0058;
    const F = f ? (x, y, z) => smax(skull(x, y, z) + strand(x, y, z), Math.min(1.728 - y, -(z + 0.048 + (1.7 - y) * 0.3)), 0.02)
      : (x, y, z) => smax(blend(0.03, skull, ball([0, 1.588, 0.07], [0.082, 0.055, 0.05]))(x, y, z) + curl(x, y, z), Math.max(-(z - 0.004 + (1.66 - y) * 0.3), y - 1.72, 1.54 - y), 0.012);
    return skin(sculpt(F, [-0.14, 1.5, -0.15], [0.14, 1.83, 0.17], cell * 0.7), ['head']);
  }
  const capY = 1.7, dome = ball([0, 1.692, 0.004], [0.1125 * hs, 0.114, 0.131]);
  const capF = f ? (x, y, z) => smax(skull(x, y, z) - 0.0085, Math.abs(y - 1.714 - z * 0.12) - 0.018, 0.006) : (x, y, z) => smax(smax(dome(x, y, z), capY - z * 0.1 - y, 0.008), -(ball([0, 1.7, 0.135], [0.04, 0.026, 0.05])(x, y, z)), 0.006);
  const brim = (x, y, z) => { const k = Math.hypot(x / 0.092, (z + 0.1) / 0.098), yy = y - (capY + 0.006 - x * x * 2.2 + (z + 0.11) * 0.05); return smax(smax((k - 1) * 0.085, Math.abs(yy) - 0.0042, 0.004), z + 0.08, 0.004); };
  return skin(sculpt((x, y, z) => Math.min(smin(capF(x, y, z), brim(x, y, z), 0.007), f ? 1 : ball([0, 1.806, 0.004], [0.009, 0.006, 0.009])(x, y, z)), [-0.14, 1.64, -0.22], [0.14, 1.83, 0.16], cell * 0.48), ['head']);
}
