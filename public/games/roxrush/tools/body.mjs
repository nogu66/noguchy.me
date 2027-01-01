// 人体を SDF で彫刻 → surface nets でメッシュ化 → スキンウェイト計算 → assets/*.js
// 使い方: node body.mjs <m|f> <LOD 0..3> <格子 m>  例: m 0 .0105 / m 1 .0165 / m 2 .0235 / m 3 .018
// 座標: y上 / +z 前 / +x = 本人の左。単位 m。A ポーズ。
import fs from 'node:fs';
const V=(x,y,z)=>[x,y,z], sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]], add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]], mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s], dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2], len=a=>Math.hypot(a[0],a[1],a[2]), nrm=a=>mul(a,1/(len(a)||1)), lerp=(a,b,t)=>a+(b-a)*t, mix=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)];
const cl=(v,a,b)=>v<a?a:v>b?b:v, ss=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t);};
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25;};
const smax=(a,b,k)=>-smin(-a,-b,k);
// round cone segment
const cone=(a,b,r0,r1)=>{const d=sub(b,a),L2=dot(d,d);return p=>{const q=sub(p,a),t=cl(dot(q,d)/L2,0,1);return Math.hypot(q[0]-d[0]*t,q[1]-d[1]*t,q[2]-d[2]*t)-(r0+(r1-r0)*t);};};
// ellipsoid with axis frame (up axis dir u, forward hint f)
const ell=(c,r,u=[0,1,0],f=[0,0,1])=>{const Y=nrm(u);let X=nrm(cross(Y,f));const Z=cross(X,Y);return p=>{const q=sub(p,c);const x=dot(q,X)/r[0],y=dot(q,Y)/r[1],z=dot(q,Z)/r[2];const k0=Math.hypot(x,y,z),k1=Math.hypot(x/r[0],y/r[1],z/r[2]);return k0<1e-6?-Math.min(...r):k0*(k0-1)/k1;};};
const box=(c,h,r,yaw=0)=>{const cs=Math.cos(yaw),sn=Math.sin(yaw);return p=>{const q=sub(p,c);const x=Math.abs(q[0]*cs-q[2]*sn)-h[0]+r,y=Math.abs(q[1])-h[1]+r,z=Math.abs(q[0]*sn+q[2]*cs)-h[2]+r;return Math.hypot(Math.max(x,0),Math.max(y,0),Math.max(z,0))+Math.min(Math.max(x,y,z),0)-r;};};

export function rig(f){ // 関節位置
  const w=f?.165:.188, hx=f?.092:.09;
  const sh=V(w,1.445,-.008), ad=nrm(V(1,-1.02,.02));
  const el=add(sh,mul(ad,.285)), wr=add(el,mul(nrm(V(1,-1.02,.10)),.255));
  return {pelvis:V(0,.985,0),spine:V(0,1.09,-.005),chest:V(0,1.24,-.015),neck:V(0,1.50,-.018),head:V(0,1.585,.0),top:V(0,1.80,.0),
    clav:V(.03,1.45,.0),sh,el,wr,hand:add(wr,mul(nrm(V(1,-1.05,.16)),.10)),hip:V(hx,.925,.0),kn:V(hx+.012,.505,.008),an:V(hx+.016,.088,-.022),toe:V(hx+.030,.028,.105),tip:V(hx+.04,.025,.185)};
}
function build(f,crowd){
  const J=rig(f), m=f?.0:1; const g=f?.90:1; // 筋量
  const A=[],add1=(fn,k)=>A.push([fn,k]); const S=(a,b)=>f?b:a;
  const ad=nrm(sub(J.el,J.sh)), fd=nrm(sub(J.wr,J.el)); const af=nrm(cross(cross(ad,[0,0,1]),ad)); // arm-forward ≒ +z
  const L=(a,b,t,o)=>add(mix(a,b,t),o);
  // --- 胴 ---
  add1(ell(V(0,1.285,-.012),V(S(.158,.138),.195,S(.108,.098))),.03);
  add1(ell(V(0,1.10,.0),V(S(.128,.108),.15,S(.090,.082))),.06);
  add1(ell(V(0,.965,-.006),V(S(.152,.162),.10,S(.102,.106))),.07);
  add1(ell(V(S(.082,.07),1.265,-.052),V(S(.082,.068),.155,S(.058,.05)),V(.28,1,-.05)),.035);       // 広背筋
  add1(ell(V(.055,1.385,-.082),V(.075,.085,.040),V(.15,1,.12)),.04);                               // 肩甲・菱形
  if(!f) add1(ell(V(.080,1.352,.070),V(.090,.062,.045),V(-.10,1,-.16)),.022);                     // 大胸筋
  else { add1(ell(V(.0,1.35,.06),V(.12,.06,.04)),.05); add1(ell(V(.066,1.315,.078),V(.064,.066,.052)),.028); }
  add1(cone(V(.028,1.555,-.032),V(J.sh[0]*.80,1.482,-.022),S(.046,.034),S(.034,.026)),.05);        // 僧帽筋
  add1(cone(V(.03,1.462,.045),V(J.sh[0]*.86,1.468,.018),.016,.016),.035);                          // 鎖骨
  if(!crowd)for(const [y,s] of [[1.215,1],[1.155,1],[1.095,.95]]) add1(ell(V(.034,y,S(.080,.076)),V(.033,.029,S(.020,.0165)*s)),S(.012,.018)); // 腹直筋
  add1(ell(V(.034,1.02,.078),V(.036,.052,.022)),.02);
  add1(ell(V(S(.112,.095),1.09,.018),V(.036,.095,.060),V(.12,1,0)),.035);                          // 腹斜筋
  add1(ell(V(.030,1.11,-.074),V(.027,.13,.024)),.02);                                              // 脊柱起立筋
  add1(ell(V(S(.076,.082),.925,-.066),V(S(.084,.090),.092,S(.078,.084)),V(.1,1,.12)),.035);        // 大臀筋
  // --- 首・頭 ---
  add1(cone(V(0,1.46,-.022),V(0,1.60,-.006),S(.059,.047),S(.053,.043)),.04); add1(ell(V(.075,1.468,-.008),V(.05,.030,.034)),.035);
  add1(cone(V(.028,1.475,.038),V(.052,1.60,-.012),.014,.014),.03);
  // --- 腕 ---
  add1(cone(J.sh,J.el,S(.047,.037),S(.038,.031)),.035);
  add1(ell(L(J.sh,J.el,.10,V(.010,.012,.0)),V(S(.060,.048),S(.088,.076),S(.064,.052)),ad),.03);    // 三角筋
  add1(ell(L(J.sh,J.el,.56,mul(af,.017*g)),V(.033*g,.085,.031*g),ad),.02);                          // 上腕二頭
  add1(ell(L(J.sh,J.el,.48,mul(af,-.017*g)),V(.036*g,.095,.031*g),ad),.02);                         // 三頭
  add1(cone(J.el,J.wr,S(.037,.031),S(.0255,.0215)),.03);
  add1(ell(L(J.el,J.wr,.26,V(.008,.010,.006)),V(S(.041,.033),.085,S(.036,.030)),fd),.025);          // 前腕
  // --- 脚 ---
  add1(cone(J.hip,J.kn,S(.076,.077),S(.051,.047)),.05);
  add1(ell(L(J.hip,J.kn,.40,V(.004,0,.030)),V(S(.050,.048),.175,.043),sub(J.hip,J.kn)),.03);        // 大腿直筋
  add1(ell(L(J.hip,J.kn,.56,V(.036,0,.016)),V(.040,.155,.043),sub(J.hip,J.kn)),.025);               // 外側広筋
  add1(ell(L(J.hip,J.kn,.72,V(-.030,0,.020)),V(.034,.085,.036),V(-.12,1,0)),.022);                  // 内側広筋
  add1(ell(L(J.hip,J.kn,.45,V(.006,0,-.032)),V(S(.054,.053),.165,.042),sub(J.hip,J.kn)),.03);       // ハム
  add1(ell(L(J.hip,J.kn,.16,V(-.030,0,-.004)),V(.046,.12,.056)),.04);                               // 内転筋
  add1(ell(V(J.kn[0],J.kn[1]+.012,J.kn[2]+.036),V(.029,.034,.022)),.022);                           // 膝蓋骨
  add1(cone(J.kn,J.an,S(.047,.043),S(.032,.0285)),.035);
  add1(ell(L(J.kn,J.an,.27,V(.017,0,-.030)),V(.034*S(1,.94),.098,.034),V(0,1,-.03)),.02);           // 腓腹筋 外
  add1(ell(L(J.kn,J.an,.31,V(-.019,0,-.029)),V(.035*S(1,.94),.105,.036),V(0,1,-.03)),.02);          // 腓腹筋 内
  add1(ell(L(J.kn,J.an,.34,V(.010,0,.017)),V(.026,.13,.024)),.025);                                 // 前脛骨筋
  const prims=A;
  // 手: 握りかけ（親指・4本指）
  const hd=nrm(sub(J.hand,J.wr)), pn=nrm(cross(hd,[0,0,1])), hz=cross(pn,hd); // pn: 手の甲側 / hz ≒ 前(親指側)
  const HP=(a,b,c)=>add(J.wr,add(mul(hd,a),add(mul(pn,b),mul(hz,c))));
  const hs=S(1,.9), hand=[[ell(HP(.050*hs,.0,.0),V(.018,.050*hs,.038*hs),hd,hz),.012]];
  for(let i=0;i<4;i++){ const c=(.028-.0185*i)*hs, l=(i===1?1:i===3?.84:.95)*hs; const a=HP(.088*l,.004,c),b=HP(.112*l,-.018,c*.98),d=HP(.094*l,-.040,c*.96),e=HP(.070*l,-.036,c*.95);
    hand.push([cone(a,b,.0100*hs,.0092*hs),.006],[cone(b,d,.0092*hs,.0088*hs),.004],[cone(d,e,.0088*hs,.0080*hs),.004]); }
  hand.push([cone(HP(.026,-.006,.028*hs),HP(.062*hs,-.026,.046*hs),.0135*hs,.0105*hs),.012],[cone(HP(.062*hs,-.026,.046*hs),HP(.088*hs,-.040,.030*hs),.0105*hs,.0088*hs),.004]);
  // 頭部
  const headD=p=>{ const q=p; let d=ell(V(0,1.695,-.012),V(.076,.098,.094))(q);
    d=smin(d,ell(V(0,1.640,.034),V(S(.054,.0495),S(.070,.066),.055))(q),.045);                      // 顔面
    d=smin(d,ell(V(0,S(1.590,1.594),.054),V(S(.031,.023),.020,.027))(q),.030);                      // 顎
    d=smin(d,cone(V(S(.044,.037),1.622,.002),V(.017,1.588,.054),S(.017,.013),.013)(q),.028);                 // 下顎骨
    if(f)d=smin(d,ell(V(.030,1.628,.040),V(.026,.034,.034))(q),.03);
    d=smin(d,ell(V(.040,1.658,.062),V(.024,.017,.018))(q),.02);                            // 頬
    d=smin(d,cone(V(.012,1.706,.081),V(.044,1.704,.062),.009,.009)(q),.018);               // 眉弓
    d=smax(d,-ell(V(.031,1.685,.092),V(.018,.012,.017))(q),.016);                          // 眼窩
    d=smin(d,ell(V(.031,1.684,.068),V(.0135,.0125,.0125))(q),.005);                        // 眼球
    d=smin(d,cone(V(0,1.698,.080),V(0,1.655,.105),.008,.0115)(q),.012);                    // 鼻梁
    d=smin(d,ell(V(.010,1.653,.092),V(.009,.008,.011))(q),.007);
    d=smin(d,ell(V(0,1.622,.082),V(.024,.0075,.013))(q),.008);                             // 唇
    d=smax(d,-ell(V(0,1.6235,.099),V(.026,.0022,.012))(q),.005);
    const ear=smax(ell(V(.079,1.672,-.012),V(.009,.032,.020),V(.12,1,-.2))(q),-ell(V(.088,1.674,-.008),V(.006,.020,.011),V(.12,1,-.2))(q),.006);
    d=smin(d,ear,.007); return d; };
  const hairD=p=>{ const x=p[0],y=p[1],z=p[2]; if(y<1.60) return 9; let line;
    if(!f) line=1.716+(x>.06?-.004:0)+.028*ss(.02,.085,z)-.075*ss(.0,-.07,z)-.024*(ss(-.030,-.008,z)*ss(.020,.004,z))*ss(.05,.07,x);
    else line=1.722+.030*ss(.02,.085,z)-.085*ss(-.0,-.075,z);
    const t=ss(line-.002,line+(f?.022:.050),y); if(t<=0) return 9;
    const st=f?(Math.sin(x*210+Math.sin(z*26)*2.2)*.0011+Math.sin(x*95+y*20)*.0010):(Math.sin(x*165+z*70+Math.sin(z*60+x*20)*1.7)*.0017+Math.sin(z*150-x*60+Math.sin(x*80)*1.3)*.0015);
    const th=f?.0075*t:(.0035+.0085*t+.013*ss(1.752,1.795,y)*(.7+.5*ss(-.05,.07,z)));
    let d=headD(p)-(th+st*t); if(f) d=smin(d,ell(V(0,1.755,-.118),V(.022,.021,.022))(p),.014); return d; };
  // シューズ
  const fz=J.toe[2], fx=J.toe[0]; const shoe=p=>{ const yaw=.10, cs=Math.cos(yaw), sn=Math.sin(yaw); let x=p[0]-J.an[0], z=p[2]-J.an[2]; const xx=x*cs-z*sn, zz=x*sn+z*cs; // ローカル
      const t=cl((zz+.075)/.275,0,1); const w=lerp(.034,.047,ss(.1,.62,t))*(1-.30*ss(.84,1,t))*S(1,.93); const cx=.006*Math.sin(t*3.0);
      const lift=.020*Math.pow(ss(.72,1,t),1.6)+.010*ss(.10,0,t);
      const outl=Math.hypot(Math.max(Math.abs(xx-cx)-w+.022,0),Math.max(Math.abs(zz-.0625)-.1375+.022,0))-.022; // 足型
      const sy=p[1]-lift; const sole=smax(outl-.004*ss(.034,.0,sy),Math.abs(sy-.0165)-.0165,.007);
      const top=lerp(.098,.050,ss(.30,.80,t))*(1-.10*ss(.85,1,t)); const up=smax(outl+.0025+.018*ss(.045,.10,sy),smax(sy-top,-sy+.02,.01),.024);
      let d=smin(sole,up,.004); const coll=smax(cone(V(J.an[0],.085,J.an[2]-.004),V(J.an[0],.112,J.an[2]-.006),.041,.040)(p),p[1]-.108,.006); d=smin(d,coll,.016);
      return d; };
  const armAx=p=>dot(sub(p,J.sh),ad);
  function body(px,py,pz){ const p=[Math.abs(px),py,pz]; let d=9; // 左右対称
    for(const [fn,k] of prims) d=smin(d,fn(p),k);
    d=smax(d,-cone(V(0,1.02,-.108),V(0,1.36,-.128),.010,.012)(p),.035);                 // 背骨の溝
    if(!f) d=smax(d,-cone(V(0,1.24,.118),V(0,1.40,.112),.008,.006)(p),.02);
    let h=9; if(p[0]>.40&&p[1]<1.2) { for(const [fn,k] of hand) h=smin(h,fn(p),k); d=smin(d,h,.014); }
    // --- 衣類の厚み ---
    const s=armAx(p); const pd=len(sub(sub(p,J.sh),mul(ad,s))); const nA=1-ss(.07,.085,s)*(1-ss(.085,.105,pd))*ss(.19,.2,p[0]);
    if(!f){ // タンクトップ
      const neck=(p[2]>0?1.412:1.462)+.22*Math.pow(ss(.0,.092,p[0]),1.6);
      const mk=ss(.925,.931,p[1])*ss(neck+.004,neck-.004,p[1])*(1-ss(1.334,1.342,p[1])*ss(.133,.139,p[0])); const fold=.0016*Math.sin(p[1]*70+p[0]*38+Math.sin(p[2]*30)*1.6)*ss(1.24,1.02,p[1]);
      d-=nA*mk*(.0055+fold+.007*ss(1.16,.98,p[1])); }
    else { const neck=(p[2]>0?1.372:1.400)+.26*Math.pow(ss(.0,.085,p[0]),1.5); const mk=ss(1.236,1.242,p[1])*ss(neck+.004,neck-.004,p[1])*(1-ss(1.308,1.316,p[1])*ss(.106,.112,p[0]-.05*ss(1.38,1.30,p[1]))); d-=nA*mk*.0045; }
    // ショーツ（裾が開く）
    const hem=S(.660,.735); { let sh=9; const fl=S(.011,.0045);
      const lg=smin(cone(V(J.hip[0]-.002,.93,-.004),V(J.kn[0]+.004,hem-.02,.004),S(.098,.095)+fl*.3,S(.082,.079)+fl)(p),9,.01); const pv=ell(V(0,.965,-.012),V(S(.166,.174),.112,S(.120,.126)))(p); const gl=ell(V(S(.076,.082),.918,-.066),V(.094,.10,S(.086,.092)))(p);
      sh=smin(smin(lg,pv,.05),gl,.04); sh+=.0022*Math.sin(p[1]*48+p[0]*60+p[2]*34)*ss(.95,.75,p[1])*S(1,.25); sh=smax(sh,hem-p[1],.004); sh=smax(sh,p[1]-S(1.012,1.03),.004); sh=smax(sh,.012-p[0]-1*ss(.86,.875,p[1]),.012); d=Math.min(d,sh); }
    if(crowd){ const tee=smin(smin(ell(V(0,1.27,.004),V(S(.185,.160),.26,S(.140,.128)))(p),ell(V(0,1.06,.004),V(S(.168,.150),.17,S(.128,.118)))(p),.08),cone(J.sh,mix(J.sh,J.el,.55),S(.074,.060),S(.064,.052))(p),.05); d=Math.min(d,smax(smax(tee,.95-p[1],.01),p[1]-1.475-.05*ss(.05,.12,p[0]),.012)); }
    // ソックス
    d-=.0028*ss(.205,.199,p[1])*ss(.05,.1,p[1]);
    if(p[1]<.16) d=smin(d,shoe(p),.003);
    if(p[1]>1.5){ let hD=headD(p); d=smin(d,hD,.022); d=Math.min(d,hairD(p)); }
    return d; }
  return {J,body};
}
// --- surface nets ---
function mesh(sdf,h,mn,mx){
  const n=[0,1,2].map(i=>Math.ceil((mx[i]-mn[i])/h)+1); const N=n[0]*n[1]*n[2], F=new Float32Array(N), I=(x,y,z)=>x+n[0]*(y+n[1]*z);
  const c=4; // 粗い判定で遠方スキップ
  for(let z=0;z<n[2];z+=c)for(let y=0;y<n[1];y+=c)for(let x=0;x<n[0];x+=c){ const d=sdf(mn[0]+(x+c/2)*h,mn[1]+(y+c/2)*h,mn[2]+(z+c/2)*h); const far=Math.abs(d)>h*c*1.35+.02;
    for(let k=z;k<Math.min(z+c,n[2]);k++)for(let j=y;j<Math.min(y+c,n[1]);j++)for(let i=x;i<Math.min(x+c,n[0]);i++) F[I(i,j,k)]=far?d:sdf(mn[0]+i*h,mn[1]+j*h,mn[2]+k*h); }
  const id=new Int32Array(N).fill(-1), P=[],T=[];
  for(let z=0;z<n[2]-1;z++)for(let y=0;y<n[1]-1;y++)for(let x=0;x<n[0]-1;x++){ let m=0,sx=0,sy=0,sz=0,ct=0; const v=[];for(let i=0;i<8;i++){const f=F[I(x+(i&1),y+(i>>1&1),z+(i>>2))];v.push(f);if(f<0)m|=1<<i;} if(m===0||m===255)continue;
    for(const [a,b] of E){ if((v[a]<0)!==(v[b]<0)){const t=v[a]/(v[a]-v[b]);sx+=lerp(a&1,b&1,t);sy+=lerp(a>>1&1,b>>1&1,t);sz+=lerp(a>>2,b>>2,t);ct++;} }
    id[I(x,y,z)]=P.length/3; P.push(mn[0]+(x+sx/ct)*h,mn[1]+(y+sy/ct)*h,mn[2]+(z+sz/ct)*h); }
  const q=(a,b,c,d,fl)=>{ if(a<0||b<0||c<0||d<0)return; fl?T.push(a,c,b,b,c,d):T.push(a,b,c,b,d,c); };
  for(let z=1;z<n[2]-1;z++)for(let y=1;y<n[1]-1;y++)for(let x=1;x<n[0]-1;x++){ const s=F[I(x,y,z)]<0;
    if(s!==(F[I(x+1,y,z)]<0)) q(id[I(x,y-1,z-1)],id[I(x,y,z-1)],id[I(x,y-1,z)],id[I(x,y,z)],!s);
    if(s!==(F[I(x,y+1,z)]<0)) q(id[I(x-1,y,z-1)],id[I(x,y,z-1)],id[I(x-1,y,z)],id[I(x,y,z)],s);
    if(s!==(F[I(x,y,z+1)]<0)) q(id[I(x-1,y-1,z)],id[I(x,y-1,z)],id[I(x-1,y,z)],id[I(x,y,z)],!s); }
  return {P:new Float32Array(P),T:new Uint32Array(T)};
}
const E=[];for(let i=0;i<8;i++)for(const b of [1,2,4])if(!(i&b))E.push([i,i|b]);
export const BONES=['pelvis','spine','chest','neck','head','clavL','uarmL','farmL','handL','clavR','uarmR','farmR','handR','thighL','shinL','footL','toeL','thighR','shinR','footR','toeR','finL','finR'];
function weights(P,T,J){ const M=v=>[-v[0],v[1],v[2]]; const seg=[[J.pelvis,V(0,1.04,0)],[J.spine,V(0,1.17,-.01)],[J.chest,V(0,1.44,-.015)],[J.neck,V(0,1.56,-.01)],[V(0,1.63,0),J.top]];
  const Ls=[[J.clav,mix(J.clav,J.sh,.75)],[mix(J.sh,J.el,.06),J.el],[J.el,J.wr],[J.wr,add(J.hand,mul(sub(J.hand,J.wr),.4))]], Lg=[[J.hip,J.kn],[J.kn,J.an],[J.an,J.toe],[J.toe,J.tip]];
  const segs=[...seg,...Ls,...Ls.map(s=>s.map(M)),...Lg,...Lg.map(s=>s.map(M))]; const R=[.13,.12,.15,.055,.10,.06,.05,.036,.03,.06,.05,.036,.03,.082,.046,.036,.03,.082,.046,.036,.03];
  const nV=P.length/3,nB=21,NB=23; let W=new Float32Array(nV*nB);
  const D=segs.map(s=>cone(s[0],s[1],0,0));
  for(let i=0;i<nV;i++){ const p=[P[i*3],P[i*3+1],P[i*3+2]]; let sum=0; for(let b=0;b<nB;b++){ if((b>=5&&b<=8||b>=13&&b<=16)&&p[0]<-.004)continue; if((b>=9&&b<=12||b>=17)&&p[0]>.004)continue; if(b>=13&&p[1]>1.0)continue; if(b<=2&&(p[1]<.80||Math.abs(p[0])>.40))continue; if(p[1]>1.60&&b!==4&&b!==3)continue; if(b===4&&p[1]<1.565)continue;
      let d=D[b](p)/R[b]; if((b===6||b===10)&&p[1]>1.2)d*=1+3.2*ss(.185,.10,Math.abs(p[0])); if((b===5||b===9)&&p[1]<1.42)d*=1+2.5*ss(1.42,1.30,p[1]); const w=1/Math.pow(d+.05,6); W[i*nB+b]=w; sum+=w; } for(let b=0;b<nB;b++)W[i*nB+b]/=sum; }
  // 隣接平滑化で関節をなめらかに
  const nb=Array.from({length:nV},()=>[]); for(let i=0;i<T.length;i+=3){const a=T[i],b=T[i+1],c=T[i+2];nb[a].push(b);nb[b].push(c);nb[c].push(a);}
  const edge=Math.hypot(P[T[0]*3]-P[T[1]*3],P[T[0]*3+1]-P[T[1]*3+1],P[T[0]*3+2]-P[T[1]*3+2]); const it=Math.round(Math.min(26,.0016/(edge*edge)*.55+3));
  for(let k=0;k<it;k++){ const Q=new Float32Array(W.length); for(let i=0;i<nV;i++){ const l=nb[i]; for(let b=0;b<nB;b++){ let s=0; for(const j of l)s+=W[j*nB+b]; Q[i*nB+b]=W[i*nB+b]*.4+.6*s/l.length; } } W=Q; }
  const si=new Uint8Array(nV*4),sw=new Uint8Array(nV*4); for(let i=0;i<nV;i++){ const px=Math.abs(P[i*3]),q=[px,P[i*3+1],P[i*3+2]]; const hd=nrm(sub(J.hand,J.wr)),al=dot(sub(q,J.wr),hd),pn=nrm(cross(hd,[0,0,1])),bk=dot(sub(q,J.wr),pn),hz=cross(pn,hd),sd=dot(sub(q,J.wr),hz); const fw=px>.42&&P[i*3+1]<1.15&&sd<.037?Math.max(ss(.080,.094,al),ss(-.021,-.028,bk)*ss(.058,.066,al)):0; const o=[...Array(nB).keys()].sort((a,b)=>W[i*nB+b]-W[i*nB+a]).slice(0,4); let s=0;o.forEach(b=>s+=W[i*nB+b]); let r=255; o.forEach((b,k)=>{ si[i*4+k]=(fw>.5&&(b===8||b===12))?(P[i*3]>0?21:22):b; const v=k===3?r:Math.min(r,Math.round(W[i*nB+b]/s*255)); sw[i*4+k]=v; r-=v; }); if(r>0)sw[i*4]+=r; }
  return {si,sw}; }
function normals(P,sdf,h){ const N=new Int8Array(P.length); const e=h*.6; for(let i=0;i<P.length;i+=3){ const x=P[i],y=P[i+1],z=P[i+2]; const g=nrm([sdf(x+e,y,z)-sdf(x-e,y,z),sdf(x,y+e,z)-sdf(x,y-e,z),sdf(x,y,z+e)-sdf(x,y,z-e)]); N[i]=g[0]*127;N[i+1]=g[1]*127;N[i+2]=g[2]*127; } return N; }
const b64=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength).toString('base64');
const [,,sex,lod,size]=process.argv; const f=sex==='f', h=+size; const {J,body}=build(f,lod==='3');
const m=mesh(body,h,[-.72,-.012,-.19],[.72,1.83,.25]);
// SDF へ射影して精度を上げる
for(let k=0;k<2;k++)for(let i=0;i<m.P.length;i+=3){ const x=m.P[i],y=m.P[i+1],z=m.P[i+2],e=.002; const d=body(x,y,z); const g=nrm([body(x+e,y,z)-d,body(x,y+e,z)-d,body(x,y,z+e)-d]); const s=cl(d,-h*.35,h*.35); m.P[i]-=g[0]*s;m.P[i+1]-=g[1]*s;m.P[i+2]-=g[2]*s; }
const N=normals(m.P,body,Math.min(h,.012)), {si,sw}=weights(m.P,m.T,J);
// SDF から焼き込み AO
const AO=new Uint8Array(m.P.length/3); for(let i=0;i<AO.length;i++){ const o=i*3; const n=[N[o]/127,N[o+1]/127,N[o+2]/127]; let a=0,w=1; for(const t of [.012,.028,.055,.095]){ a+=w*Math.max(0,t-body(m.P[o]+n[0]*t,m.P[o+1]+n[1]*t,m.P[o+2]+n[2]*t))/t; w*=.72; } AO[i]=Math.round(255*cl(1-a*.42,0,1)); }
const q=new Int16Array(m.P.length); for(let i=0;i<q.length;i++)q[i]=Math.round(m.P[i]*16000);
const nv=m.P.length/3; const name=sex+lod;
fs.writeFileSync(new URL('../assets/body_'+name+'.js',import.meta.url),`(window.BODY=window.BODY||{}).${name}=${JSON.stringify({nv,nt:m.T.length/3,p:b64(q),n:b64(N),ao:b64(AO),i:nv<65536?b64(Uint16Array.from(m.T)):b64(m.T),i32:nv>=65536,si:b64(si),sw:b64(sw),J})};`);
console.log(name,'verts',nv,'tris',m.T.length/3,(fs.statSync(new URL('../assets/body_'+name+'.js',import.meta.url)).size/1e6).toFixed(2)+'MB');
