// 建物: PLATEAU の箱を 2km 四方ごとに流し込む。大きい順に並ぶので、遠くは先頭だけ描く
import * as THREE from 'three';
import{uniforms,GLSL,pixels,U}from'./world.js';import{PALETTE}from'./terrain.js';
const S=200;
// 切妻にもなる箱: 位置(x,y,z) と 法線の種類、屋根の旗
export function geo(){
  const P=[],N=[],T=[],q=(a,b,c,d,n,t)=>{for(const v of[a,b,c,a,c,d]){P.push(...v);N.push(...n);T.push(t)}},tr=(a,b,c,n,t)=>{for(const v of[a,b,c]){P.push(...v);N.push(...n);T.push(t)}};
  const h=.5;// y: 0 底, 1 軒, 2 棟
  q([-h,0,h],[h,0,h],[h,1,h],[-h,1,h],[0,0,1],0);q([h,0,-h],[-h,0,-h],[-h,1,-h],[h,1,-h],[0,0,-1],0);
  q([h,0,h],[h,0,-h],[h,1,-h],[h,1,h],[1,0,0],0);q([-h,0,-h],[-h,0,h],[-h,1,h],[-h,1,-h],[-1,0,0],0);
  q([-h,1,h],[h,1,h],[h,2,0],[-h,2,0],[0,1,1],1);q([h,1,-h],[-h,1,-h],[-h,2,0],[h,2,0],[0,1,-1],1);
  tr([h,1,h],[h,1,-h],[h,2,0],[1,0,0],2);tr([-h,1,-h],[-h,1,h],[-h,2,0],[-1,0,0],2);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('aT',new THREE.Float32BufferAttribute(T,1));return g}
const vert=GLSL+/*glsl*/`
attribute float aT;attribute vec4 aA;attribute vec4 aB;attribute float aI;
uniform vec2 uO;uniform float uCut;
varying vec3 vW,vN;varying vec3 vL;varying vec3 vDim;varying float vR,vOld,vT,vThatch;uniform float uTree;
float dec(float v){v*=255.;return v<128.?v*.5:64.+(v-128.)*2.;}
void main(){vThatch=0.;
  vec2 c=uO+vec2(aA.x,-aA.y)*${S}.;float r=hash(floor(c*37.));vR=r;vT=aT;
  float w=dec(aA.z)*.1,d=dec(aA.w)*.1,ang=aB.x*3.14159265,H=dec(aB.y)*.1;
  float dist=distance(c,uCam.xz);
  float vis=1.-smoothstep(uCut*.88,uCut,aI);
  float k=ripple(c);vec4 e=eraAt(k);float now=e.x;
  float ar=w*d;float gable=step(H,1.05)*step(ar,2.2)*step(r,.72);
  float oldH=0.;float o=1.-now;
  if(o>.001){float t=0.;if(inBox(c,bA,20.)>0.)t=texture(tA_old,uvOf(c,bA)).g;else if(inBox(c,bB,20.)>0.)t=texture(tB_old,uvOf(c,bB)).g;
    float dc=distance(c,uCam.xz);float vl=smoothstep(.605,.645,villageN(c));float dens=smoothstep(.3,.5,t)*e.y/max(o,.001)*smoothstep(uTree*.80,uTree*.95,dc)+(1.-smoothstep(.2,.4,t)*e.y)*vl*.30*(e.y+e.z)/max(o,.001);dens*=1.-castle(c);dens*=1.-step(.3,max(blocked(c),plan(c).g));vThatch=vl*(1.-smoothstep(.2,.4,t));
    vec3 wt=inBox(c,bA,20.)>0.?texture(tA_water,uvOf(c,bA)).rgb:vec3(1.);float wet=dot(vec3(wt.g,wt.b,wt.b),e.yzw)/max(o,.001);
    oldH=step(ar,2.6)*step(fract(r*7.31),dens)*step(.53,wet)*.42;}
  float grow=smoothstep(.35,1.,now),og=smoothstep(.35,1.,o);
  float hh=H*1.25*grow+oldH*og;hh*=vis;vOld=o;
  // 札の土地と、そこへの見通しをふさぐ建物は沈める
  if(uSink>.01&&o<.5){vec2 f=uFocus.xy,D=uCam.xz-f;float L=max(length(D),1.),df=distance(c,f);D/=L;float t=dot(c-f,D),l=abs(dot(c-f,vec2(-D.y,D.x)));
    float line=max(uCam.y-yOf(max(metersAt(f),0.)),6.)*max(t,0.)/L*.62+.35;float in1=1.-smoothstep(uFocus.z*1.25,uFocus.z*1.7,df);float in2=(1.-smoothstep(uFocus.z*.9,uFocus.z*1.5,l))*step(0.,t)*step(t,L);
    hh=mix(hh,min(hh,mix(line,.30,in1)),uSink*max(in1,in2));}
  if(o>.5)gable=1.;
  // 昔の家は小ぶりに
  float sz=mix(1.,min(1.,1.1/max(w,d)*1.35),step(.5,o));w*=sz;d*=sz;if(o>.5){w=max(w,d*.62);d=max(d,w*.62);}
  if(hh<.03){gl_Position=vec4(2.,2.,2.,1.);return;}
  bool turn=d>w;float lx=turn?d:w,lz=turn?w:d;if(turn)ang+=1.5707963;
  float ridge=gable*lz*mix(.30,.42,o)*vis;
  vec3 p=vec3(position.x*lx,0.,position.z*lz);float body=max(hh-ridge*.5,.1);
  float ov=(aT>.5&&aT<1.5&&gable>.5)?1.10:1.;p.xz*=ov;
  p.y=position.y<.5?-1.2:(position.y<1.5?body:body+ridge);
  float ca=cos(ang),sa=sin(ang);
  vec2 xz=vec2(p.x*ca+p.z*sa,-p.x*sa+p.z*ca);
  vec3 n=normal;if(aT>.5&&aT<1.5)n=normalize(vec3(0.,1.,normal.z*(gable>.5?.75:.0)));
  vN=vec3(n.x*ca+n.z*sa,n.y,-n.x*sa+n.z*ca);
  float g=max(metersAt(c),-3.);g=boost(c,g);float y0=yOf(g);
  vec3 W=vec3(c.x+xz.x,y0+p.y,c.y+xz.y);vW=W;vL=vec3(position.x,p.y,position.z);vDim=vec3(lx,body,lz);
  gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
}`;
const frag=GLSL+PALETTE+/*glsl*/`
varying vec3 vW,vN,vL,vDim;varying float vR,vOld,vT,vThatch;
float ed(float d,float px,float w){return 1.-smoothstep(w,w+px*1.2,d);}
void main(){
  vec3 N=normalize(vN);float r2=fract(vR*91.7),r3=fract(vR*413.3);float dist=distance(vW,uCam);
  float tall=smoothstep(3.5,12.,vDim.y);
  vec3 wall=mix(vec3(.965,.930,.845),vec3(.915,.865,.765),r2);wall=mix(wall,vec3(.830,.875,.865),tall*step(.40,r3));wall=mix(wall,vec3(.915,.790,.690),(1.-tall*.6)*step(.88,r3));wall=mix(wall,vec3(.860,.875,.900),step(r3,.12));
  vec3 roof=mix(vec3(.80,.775,.715),vec3(.885,.850,.765),r2);
  if(vDim.y<1.3){roof=mix(vec3(.50,.54,.60),vec3(.66,.56,.50),step(.62,r2));roof=mix(roof,vec3(.44,.52,.56),step(.85,r3));roof=mix(roof,vec3(.80,.755,.675),step(vR,.35));}else{roof=mix(roof,vec3(.690,.735,.770),step(.80,r3));roof=mix(roof,vec3(.640,.715,.560),step(r3,.06));}
  if(vOld<.5){ // 錦絵の色数に寄せる: 藍ねず・黄土・朱・萌黄を、低い家ほど多く
    float k=fract(vR*771.3),lo=1.-smoothstep(1.2,4.,vDim.y);
    roof=mix(roof,mix(vec3(.425,.500,.590),vec3(.530,.610,.690),r2),step(k,.10+.24*lo));
    roof=mix(roof,vec3(.800,.625,.390),step(.86,k));roof=mix(roof,vec3(.740,.395,.300),step(.955,k)*lo);
    wall=mix(wall,vec3(.945,.880,.740),.45);}
  if(vOld>.5){roof=mix(mix(vec3(.43,.47,.545),vec3(.50,.53,.58),r3),vec3(.68,.57,.41),step(mix(.80,.06,step(.5,vThatch)),r2));wall=mix(vec3(.93,.88,.76),vec3(.70,.60,.48),r3*.7);}
  float isRoof=step(.5,vT)*step(vT,1.5);
  vec3 c=mix(wall,roof,isRoof);
  vec3 L=normalize(vec3(uSun.x,.75,uSun.z));float nl=dot(N,L);
  c*=mix(mix(vec3(.700,.765,.850),vec3(1.02),smoothstep(-.05,.16,nl)),vec3(1.),isRoof*.55);
  float px=length(fwidth(vW))*.75;float fade=1.-smoothstep(vOld>.5?.30:.13,vOld>.5?1.1:.55,px);
  // 階の線
  if(isRoof<.5&&vDim.y>.75&&vOld<.5){
    float side=step(.5,abs(N.x*1.)+0.);float u=(abs(vL.x)>.499?vL.z*vDim.z:vL.x*vDim.x);float W=abs(vL.x)>.499?vDim.z:vDim.x;
    float fh=.40,cw=tall>.5?.34+.3*r3:.30+.22*r2;float f=vL.y/fh,n=max(floor(W/cw),1.);float g=(u/W+.5)*n;float fy=fract(f),fx=fract(g);float pf=fwidth(f),pg=fwidth(g);
    float body=step(0.,vL.y)*step(vL.y,vDim.y-.16);bool glass=vDim.y>8.&&r3>.40;
    float wy=smoothstep(.26-pf*.5,.26+pf*.5,fy)*(1.-smoothstep(.80-pf*.5,.80+pf*.5,fy));float m=glass?.06:(r2>.72?-.1:.17);float wx=smoothstep(m-pg*.5,m+pg*.5,fx)*(1.-smoothstep(1.-m-pg*.5,1.-m+pg*.5,fx));
    float near=1.-smoothstep(.28,.62,max(pf,pg));float mid=(1.-smoothstep(.45,1.1,pf))*(1.-near);
    vec3 gl=mix(c*vec3(.62,.72,.83),vec3(.47,.60,.70)*mix(.92,1.12,hash(vec2(floor(g),floor(f)+vR*50.))),.45);
    c=mix(c,gl,wy*wx*near*body*.85);c=mix(c,mix(c,gl,.62),(1.-smoothstep(.10,.13+px,abs(fract(f)-.5)*fh))*mid*body);c=mix(c,mix(c,gl,.26),(1.-near-mid)*body);}
  // 屋上の縁と塔屋
  if(isRoof>.5&&vDim.y>1.05&&vOld<.5&&N.y>.99){vec2 q=vL.xz*vDim.xz,hf=vDim.xz*.5;float e=min(hf.x-abs(q.x),hf.y-abs(q.y));float z=1.-smoothstep(.10,.35,px);c=mix(c,INK,(1.-smoothstep(.008,.010+px,abs(e-.11)))*.42*z);c=mix(c,c*1.05,step(e,.11));
    if(min(hf.x,hf.y)>.55){vec2 o=(vec2(r2,r3)-.5)*hf*.7;vec2 b=abs(q-o)-vec2(.22,.16)*(1.+r2);float d=max(b.x,b.y);c=mix(c,vec3(.93,.90,.83),step(d,0.)*z);c=mix(c,c*.78,step(d,.10)*step(0.,d)*step(o.x,q.x)*z*.8);c=mix(c,INK,(1.-smoothstep(.008,.010+px,abs(d)))*.6*z);}}
  // 墨の輪郭
  float ex=(.5-abs(vL.x))*vDim.x,ez=(.5-abs(vL.z))*vDim.z;float e=1e3;
  if(isRoof>.5){e=min(ex,ez);}else{e=abs(N.x)+abs(N.z)>.01?min(max(ex,ez),vDim.y-vL.y):1e3;}
  c=mix(c,INK,ed(e,px,.012)*.80*fade);
  if(vOld<.5){float fr=smoothstep(.14,.62,px);vec3 w=isRoof>.5?mix(c,vec3(.900,.835,.700),.22):mix(c,vec3(.885,.850,.760),.60);c=mix(c,w,fr);} // 遠いほど線と窓を減らし、面の色で見せる
  if(vOld>.5)c=mix(c,vec3(.640,.615,.575),.62*smoothstep(.25,.9,px));
  c*=mix(1.,.80,(1.-isRoof)*(1.-smoothstep(0.,1.2,vL.y)));
  gl_FragColor=vec4(haze(c,vW),1.);
}`;
export class Buildings{
  constructor(base,index,scene,q){this.base=base;this.index=index.n;this.off=index.o;this.packs=new Map();this.g=geo();this.scene=scene;this.live=new Map();this.q=q;this.busy=0;
    this.proto=new THREE.ShaderMaterial({uniforms,vertexShader:vert,fragmentShader:frag});this.fr=new THREE.Frustum();this.m=new THREE.Matrix4();this.box=new THREE.Box3();this.count=0;this.reach=q.reach;}
  // 3x3 区画ぶんを一枚にまとめた画像。隣の区画もすぐ使うので、しばらく手元に置く
  pack(k){const[x,y]=k.split('_').map(Number),g=Math.floor(x/3)+'_'+Math.floor(y/3);let p=this.packs.get(g);if(p)this.packs.delete(g);else{p=pixels(this.base+'bp/'+g+'.webp');p.catch(()=>this.packs.delete(g))}this.packs.set(g,p);if(this.packs.size>10)this.packs.delete(this.packs.keys().next().value);return p}
  async open(k){
    const o={k,state:'load'};this.live.set(k,o);this.busy++;
    try{
      const p=await this.pack(k),n=this.index[k],o4=this.off[k]*4;const A=new Uint16Array(n*4),B=new Uint8Array(n*4),I=new Float32Array(n);
      for(let i=0;i<n;i++){const j=o4+i*12,d=p.d;A[i*4]=d[j]<<8|d[j+1];A[i*4+1]=d[j+2]<<8|d[j+4];A[i*4+2]=d[j+5]*257;A[i*4+3]=d[j+6]*257;B[i*4]=d[j+8];B[i*4+1]=d[j+9];B[i*4+2]=d[j+10];I[i]=i/n}
      const g=new THREE.InstancedBufferGeometry();for(const a of['position','normal','aT'])g.setAttribute(a,this.g.attributes[a]);
      g.setAttribute('aA',new THREE.InstancedBufferAttribute(A,4,true));g.setAttribute('aB',new THREE.InstancedBufferAttribute(B,4,true));g.setAttribute('aI',new THREE.InstancedBufferAttribute(I,1));
      const[cx,cy]=k.split('_').map(Number);const m=this.proto.clone();m.uniforms={...uniforms,uO:{value:new THREE.Vector2(cx*S,-cy*S)},uCut:{value:0}};
      o.mesh=new THREE.Mesh(g,m);o.mesh.frustumCulled=false;o.n=n;o.x=cx*S;o.z=-cy*S-S;o.cut=0;this.scene.add(o.mesh);o.state='on';
    }catch(e){o.state='bad';o.t=performance.now()}
    this.busy--;
  }
  update(cam,dt,focus){
    const cx=cam.position.x,cz=cam.position.z,R=this.reach;this.fr.setFromProjectionMatrix(this.m.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
    const want=[];const i0=Math.floor((cx-R)/S),i1=Math.floor((cx+R)/S),j0=Math.floor((-cz-R)/S),j1=Math.floor((-cz+R)/S);
    const D=(x,z)=>Math.hypot(Math.max(x-cx,0,cx-x-S),Math.max(z-cz,0,cz-z-S));
    for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const k=i+'_'+j;if(this.index[k]&&!this.live.has(k)){const d=D(i*S,-j*S-S);if(d<R){this.box.min.set(i*S,-5,-j*S-S);this.box.max.set(i*S+S,60,-j*S);want.push([d*(this.fr.intersectsBox(this.box)?1:2.2),k])}}}
    // 行き先のまわりを、着く前に読んでおく
    if(focus)for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const k=(Math.floor(focus.x/S)+i)+'_'+(Math.floor(-focus.z/S)+j);if(this.index[k]&&!this.live.has(k))want.push([Math.hypot(i,j)*S*.5,k])}
    // 手が空いたら残りも近い順に（重い端末では省く）
    if(!want.length&&this.q.all&&this.busy<2){let b=1e9,bk;for(const k in this.index)if(!this.live.has(k)){const[a,c]=k.split('_').map(Number),d=D(a*S,-c*S-S);if(d<b){b=d;bk=k}}if(bk)want.push([b,bk])}
    if(focus){const k=Math.floor(focus.x/S)+'_'+Math.floor(-focus.z/S);if(this.index[k]&&!this.live.has(k))want.push([-1,k])}
    want.sort((a,b)=>a[0]-b[0]);for(const[,k]of want){if(this.busy>=8)break;this.open(k)}
    this.count=0;
    for(const[k,o]of this.live){if(o.state==='bad'){if(performance.now()-o.t>4000)this.live.delete(k);continue}if(o.state!=='on')continue;const d=D(o.x,o.z);
      if(!this.q.all&&d>R*1.35&&!(focus&&Math.hypot(o.x+100-focus.x,o.z+100-focus.z)<400)){this.scene.remove(o.mesh);o.mesh.geometry.dispose();o.mesh.material.dispose();this.live.delete(k);continue}
      const h=Math.hypot(d,cam.position.y*.8);
      const t=h>R?0:Math.min(1,this.q.dens*Math.pow(R*.16/Math.max(h,R*.16*.6),1.35));o.cut+=(t*1.12-o.cut)*Math.min(1,dt*2.2);
      this.box.min.set(o.x,-5,o.z);this.box.max.set(o.x+S,70,o.z+S);
      const v=o.mesh.visible=o.cut>.004&&this.fr.intersectsBox(this.box);o.mesh.material.uniforms.uCut.value=o.cut;const n=Math.min(o.n,Math.ceil(o.n*o.cut));o.mesh.geometry.instanceCount=n;if(v)this.count+=n}
  }
}
