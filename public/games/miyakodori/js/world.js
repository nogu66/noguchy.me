// 地図の読み込みと、CPU・GPU 共通の高さの計算。単位: 1 = 10m。X=東、Z=南、Y=上
import * as THREE from 'three';
export const LON0=139.741,LAT0=35.668,KX=111320*Math.cos(LAT0*Math.PI/180)*1.00113,KY=110948,U=.1;
export const BOX={A:[-18000,-18000,18000,18000],B:[-78000,-24000,18000,24000],C:[-158000,-128000,98000,128000]};
export const ll=(lat,lon)=>new THREE.Vector2((lon-LON0)*KX*U,-(lat-LAT0)*KY*U);
export const toLL=(x,z)=>[LAT0-z/U/KY,LON0+x/U/KX];
export const yOf=h=>U*(1.4*h+96*(1-Math.exp(-Math.max(h,-15)/60))); // 低い土地ほど起伏を強める（約3倍→1.4倍）
export const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,smooth=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export async function get(url,n=3){for(;;)try{const r=await fetch(url);if(!r.ok)throw new Error(url+' '+r.status);return await r.blob()}catch(e){if(--n<=0)throw e;await new Promise(f=>setTimeout(f,500))}}
async function pixels(url){
  const b=await createImageBitmap(await get(url),{colorSpaceConversion:'none',premultiplyAlpha:'none'});
  const c=typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(b.width,b.height):Object.assign(document.createElement('canvas'),{width:b.width,height:b.height});
  const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(b,0,0);const w=b.width,h=b.height;b.close();
  return{d:g.getImageData(0,0,w,h).data,w,h};
}
export{pixels};
export const uniforms={
  uTime:{value:0},uCam:{value:new THREE.Vector3()},
  uFrom:{value:new THREE.Vector4(1,0,0,0)},uTo:{value:new THREE.Vector4(1,0,0,0)},   // 今・明治・江戸初め・縄文
  uRc:{value:new THREE.Vector2()},uRr:{value:1e6},
  uBoost:{value:new THREE.Vector4(0,0,1,0)}, // x,z,半径,強さ（谷を際立たせる）
  uFog:{value:new THREE.Vector2(900,9000)},
  uFocus:{value:new THREE.Vector4(0,0,0,0)},uTree:{value:280},tP:{value:null},uPatch:{value:new THREE.Vector4(0,0,120,0)},uReach:{value:800},uSink:{value:0},tM:{value:null},uRes:{value:new THREE.Vector3(1,1,1)},uMask:{value:new THREE.Vector4(0,0,120,0)},
};
export const maps={};
const table=(()=>{const t=new Uint16Array(65536);for(let i=0;i<65536;i++)t[i]=THREE.DataUtils.toHalfFloat(i/16-20);return t})();
function heightTex(p){
  const n=p.w*p.h,f=new Float32Array(n),half=new Uint16Array(n);
  for(let i=0,j=0;i<n;i++,j+=4){const q=p.d[j]<<8|p.d[j+1];f[i]=q/16-20;half[i]=table[q]}
  const t=new THREE.DataTexture(half,p.w,p.h,THREE.RedFormat,THREE.HalfFloatType);
  t.minFilter=t.magFilter=THREE.LinearFilter;t.flipY=false;t.needsUpdate=true;
  return{tex:t,f,w:p.w,h:p.h};
}
export async function imgTex(url,aniso,keep){
  const b=await createImageBitmap(await get(url),{colorSpaceConversion:'none',premultiplyAlpha:'none'});
  const t=new THREE.Texture(b);t.flipY=false;t.colorSpace=THREE.NoColorSpace;t.generateMipmaps=true;
  t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=aniso;t.needsUpdate=true;return t;
}
export async function load(base,lite,aniso,tick){
  const tw=await imgTex(base+'map/town.webp',aniso);tw.wrapS=tw.wrapT=THREE.RepeatWrapping;uniforms.tTown={value:tw};
  const names=['A_water','A_line','A_shade','A_old','B_water','B_line','B_shade','B_old','C_c'];let k=0;const N=names.length+3;
  const done=x=>{tick(++k/N);return x};const sfx=lite?'_half':'';
  const big=new Set(['A_water','A_line','B_water','B_line']);
  await Promise.all([...names.map(async n=>{uniforms['t'+n]={value:done(await imgTex(base+'map/'+n+(big.has(n)?sfx:'')+'.webp',aniso))}}),
    ...['A','B','C'].map(async n=>{const p=await pixels(base+'map/'+n+'_h.webp');maps[n]=heightTex(p);uniforms['t'+n+'_h']={value:maps[n].tex};
      if(n==='C'){const s=new Uint8Array(p.w*p.h);for(let i=0;i<s.length;i++)s[i]=p.d[i*4+2];const t=new THREE.DataTexture(s,p.w,p.h,THREE.RedFormat);t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.needsUpdate=true;uniforms.tC_s={value:t}}done()})]);
}
// 画素を CPU で読むための小さな地図（木の配置など）
export async function cpuMap(url){const p=await pixels(url);return p}
const bil=(m,u,v)=>{const x=clamp(u*m.w-.5,0,m.w-1.001),y=clamp(v*m.h-.5,0,m.h-1.001),i=x|0,j=y|0,a=x-i,b=y-j,k=j*m.w+i,f=m.f;return(f[k]*(1-a)+f[k+1]*a)*(1-b)+(f[k+m.w]*(1-a)+f[k+m.w+1]*a)*b};
const edge=(px,py,b,w)=>clamp(Math.min(px-b[0],b[2]-px,py-b[1],b[3]-py)/w,0,1);
export function meters(x,z){ // その地点の標高(m)
  const px=x/U,py=-z/U,uv=b=>[(px-b[0])/(b[2]-b[0]),(b[3]-py)/(b[3]-b[1])];
  const a=edge(px,py,BOX.A,1200),bb=edge(px,py,BOX.B,2500);let h=0;
  if(a<1){if(bb<1)h=bil(maps.C,...uv(BOX.C));if(bb>0)h=lerp(h,bil(maps.B,...uv(BOX.B)),bb)}
  if(a>0)h=lerp(h,bil(maps.A,...uv(BOX.A)),a);return h}
export const ground=(x,z)=>yOf(Math.max(meters(x,z),-3));
// 起伏を強めて見せている間の、見た目の地面
export const groundSeen=(x,z)=>{const b=uniforms.uBoost.value,d=Math.hypot(x-b.x,z-b.y),t=clamp((d-b.z*.35)/(b.z*.65),0,1);return yOf(Math.max(meters(x,z),-3)*(1+b.w*(1-t*t*(3-2*t))))};
export const GLSL=/*glsl*/`
precision highp float;precision highp sampler2D;
uniform float uTime,uRr,uSink;uniform vec3 uCam;uniform vec4 uFrom,uTo,uBoost,uFocus;uniform vec2 uRc,uFog;
uniform sampler2D tA_water,tA_line,tA_shade,tA_old,tA_h,tB_water,tB_line,tB_shade,tB_old,tB_h,tC_h,tC_c,tC_s;
const vec4 bA=vec4(-1800.,-1800.,1800.,1800.),bB=vec4(-7800.,-2400.,1800.,2400.),bC=vec4(-15800.,-12800.,9800.,12800.);
// 箱は (x0, z0, x1, z1)。z は南向き
vec2 uvOf(vec2 p,vec4 b){return (p-b.xy)/(b.zw-b.xy);}
float inBox(vec2 p,vec4 b,float w){vec2 a=min(p-b.xy,b.zw-p);return clamp(min(a.x,a.y)/w,0.,1.);}
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vnoise(p);p=p*2.03+17.1;a*=.5;}return s;}
float yOf(float h){return .1*(1.4*h+96.*(1.-exp(-max(h,-15.)/60.)));}
float metersAt(vec2 p){
  float a=inBox(p,bA,120.),b=inBox(p,bB,250.),h=0.;
  if(a<1.){if(b<1.)h=texture(tC_h,uvOf(p,bC)).r;if(b>0.)h=mix(h,texture(tB_h,uvOf(p,bB)).r,b);}
  if(a>0.)h=mix(h,texture(tA_h,uvOf(p,bA)).r,a);return h;}
// 時代の波紋: 0=前の時代, 1=次の時代
float ripple(vec2 p){float d=distance(p,uRc);float w=(vnoise(p*.035)-.5)*26.+(vnoise(p*.11)-.5)*9.;return 1.-smoothstep(uRr-14.,uRr,d+w);}
vec4 eraAt(float k){return mix(uFrom,uTo,k);}
uniform sampler2D tM,tTown;uniform vec3 uRes;uniform vec4 uMask; // 場面の物が占める所
float blocked(vec2 p){if(uMask.w<=0.)return 0.;vec2 q=(p-uMask.xy)/(uMask.z*2.)+.5;if(min(q.x,q.y)<0.||max(q.x,q.y)>1.)return 0.;return textureLod(tM,q,0.).r*uMask.w;}
vec3 plan(vec2 p){if(uMask.w<=0.)return vec3(0.);vec2 q=(p-uMask.xy)/(uMask.z*2.)+.5;if(min(q.x,q.y)<0.||max(q.x,q.y)>1.)return vec3(0.);return textureLod(tM,q,0.).rgb*uMask.w;}
// 江戸城の内（林）と、台地の武家地
float castle(vec2 p){vec2 q=(p-vec2(94.,-184.))/vec2(66.,72.);return 1.-smoothstep(.92,1.02,length(q)+.10*(vnoise(p*.05)-.5));}
float buke(vec2 p,float h){float d=length((p-vec2(190.,-120.))/vec2(38.,78.));return max(smoothstep(7.,11.,h),1.-smoothstep(.9,1.05,d));}
float villageN(vec2 p){return vnoise(p*.023+5.3)*.8+vnoise(p*.071+1.7)*.2;}
float oldWood(vec2 p,float open,float mount){float nz=fbm(p*.02);return smoothstep(.49,.58,nz+.18*(open-.5)+.15*mount-.10*smoothstep(.52,.66,villageN(p))*(1.-mount));}
float boost(vec2 p,float h){float w=uBoost.w*(1.-smoothstep(uBoost.z*.35,uBoost.z,distance(p,uBoost.xy)));return h*(1.+w);}
`;
