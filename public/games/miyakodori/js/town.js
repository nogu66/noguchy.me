// 江戸・明治の町割り: 通りに沿って瓦屋根を並べる。升目は町の向きに合わせて傾ける
import * as THREE from 'three';
import{uniforms,GLSL}from'./world.js';import{PALETTE}from'./terrain.js';import{geo}from'./buildings.js';
const PV=4.7;
const vs=GLSL+/*glsl*/`
attribute float aT;uniform float uN,uM,uSp,uR0,uR1,uAng,uSide;uniform vec2 uDir;varying vec3 vW,vN,vL,vD;varying float vT;varying vec2 vR;
void main(){
  gl_Position=vec4(2.,2.,2.,1.);float id=float(gl_InstanceID);float ca=cos(uAng),sa=sin(uAng);
  vec2 o=uCam.xz+uDir*uR1*.62;vec2 q=vec2(o.x*ca-o.y*sa,o.x*sa+o.y*ca);
  float i=mod(id,uN)-uN*.5+floor(q.x/uSp),j=floor(id/uN)-uM*.5+2.*floor(q.y/${PV});float pr=floor(j*.5),sd=j-pr*2.;
  float per=floor(12./uSp+.5);if(mod(i,per)<.5)return;
  float r=hash(vec2(i,j)),r2=hash(vec2(j,i)+3.7);
  // 間口は隣との境を揺らして不ぞろいに。十数軒ごとに路地
  float b0=i+(hash(vec2(i,pr*2.+sd)+.5)-.5)*.66,b1=i+1.+(hash(vec2(i+1.,pr*2.+sd)+.5)-.5)*.66;float mw=b1-b0;
  vec2 p=vec2((b0+b1)*.5*uSp,pr*${PV}+(sd<.5?.95:2.62));vec2 c=vec2(p.x*ca+p.y*sa,-p.x*sa+p.y*ca);
  float side=smoothstep(-6.,6.,c.x-420.-c.y*.12)>.5?1.:0.;if(side!=uSide)return;
  float d=distance(c,uCam.xz);if(d>uR1||d<uR0)return;
  vec4 e=eraAt(ripple(c));if(e.y<.35||inBox(c,bA,40.)<=0.)return;
  vec2 u=uvOf(c,bA);float t=texture(tA_old,u).g;if(t<.30+.25*r)return;if((texture(tA_water,u).g*2.-1.)*80.<11.)return;if(r2<.05||hash(vec2(floor((i+3.*sd)/(uSp>2.?5.:9.)),pr)+1.3)*9.<.0||blocked(c)>.25)return;
  float hm=metersAt(c);if(castle(c)>.3)return;float bk=buke(c,hm);bool big=false;
  if(bk>.5){float q=mod(pr,2.);if(q+sd>.5){if(q<.5||sd>.5||mod(i,3.)>.5||r>.62)return;big=true;}}
  float g=smoothstep(.35,1.,e.y)*(1.-smoothstep(uR1*.93,uR1,d));
  float w=uSp*mw*(.93+.05*r),dp=1.22+.40*r2,H=(.34+.16*r+.24*step(.70,fract(r*7.3)))*g,rh=dp*(.30+.12*fract(r2*5.1))*g;
  if(big){w=uSp*(1.5+.6*r2);dp=2.0+.5*r;H=.62*g;rh=1.05*g;}
  vec3 v=vec3(position.x*w,0.,position.z*dp);bool roof=aT>.5&&aT<1.5;if(roof)v.xz*=vec2(1.03,1.13);
  v.y=position.y<.5?-.6:(position.y<1.5?H-(roof?.045:0.):H+rh);v.z+=(r-.5)*.26;
  vec3 n=normal;if(roof)n=normalize(vec3(0.,1.,normal.z*.72));
  vN=vec3(n.x*ca+n.z*sa,n.y,-n.x*sa+n.z*ca);vL=vec3(position.x,v.y,position.z);vD=vec3(w,H,dp);vT=aT;vR=vec2(r,big?.5:r2);if(!big&&fract(r2*17.3)<.055&&bk<.5){vR.y=-1.;vD.y=H;}
  float y=yOf(boost(c,max(metersAt(c),-3.)));vW=vec3(c.x+v.x*ca+v.z*sa,y+v.y,c.y-v.x*sa+v.z*ca);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
}`;
const fs=GLSL+PALETTE+/*glsl*/`
varying vec3 vW,vN,vL,vD;varying float vT;varying vec2 vR;
void main(){
  vec3 N=normalize(vN);float roof=step(.5,vT)*step(vT,1.5);float r3=fract(vR.x*37.7+vR.y*11.);float px=length(fwidth(vW))*.75;
  float zn=vnoise(vW.xz*.055);vec3 rf=mix(vec3(.350,.400,.490),vec3(.540,.575,.620),smoothstep(.1,.9,r3*.6+zn*.4));rf=mix(rf,mix(vec3(.610,.520,.400),vec3(.730,.645,.500),r3),step(.985-.62*smoothstep(.42,.72,zn),vR.y));
  vec3 wl=mix(vec3(.560,.450,.350),vec3(.915,.865,.745),step(.42,r3));if(vR.y<0.){wl=vec3(.985,.955,.880);rf=vec3(.36,.40,.48);}vec3 c=mix(wl,rf,roof);
  float nl=dot(N,normalize(vec3(uSun.x,.75,uSun.z)));c*=mix(vec3(.80,.83,.90),vec3(1.05),smoothstep(-.05,mix(.2,.95,roof),nl));
  if(roof>.5){float f=vL.x*vD.x/.17;float z=1.-smoothstep(.02,.07,px);c=mix(c,c*vec3(.76,.80,.86),(1.-smoothstep(.10,.24,abs(fract(f)-.5)))*z*.6);
    float rg=(.5-abs(vL.z))*vD.z;c=mix(c,vec3(.82,.81,.77),smoothstep(vD.z*.5-.07-px,vD.z*.5-.07,rg)*.55*(1.-smoothstep(.1,.35,px)));}
  else if(abs(vL.z)>.49&&vR.y>=0.){c=mix(c,vec3(.27,.22,.21),smoothstep(.20,.17,vL.y)*step(.0,vL.y)*.85);float nr=step(vL.y,.27)*step(.19,vL.y)*step(abs(vL.x),.36);c=mix(c,r3<.30?vec3(.16,.30,.47):r3<.42?vec3(.70,.24,.18):vec3(.82,.74,.58),nr*step(r3,.75));}
  float ex=(.5-abs(vL.x))*vD.x,ez=(.5-abs(vL.z))*vD.z;float e=roof>.5?min(ex,ez):min(max(ex,ez),abs(vD.y-vL.y));
  c=mix(c,INK,(1.-smoothstep(.010,.010+px*1.2,e))*.70*(1.-smoothstep(.22,.8,px)));
  c*=mix(1.,.84,(1.-roof)*(1.-smoothstep(0.,.4,vL.y)));gl_FragColor=vec4(haze(c,vW),1.);
}`;
export class Town{
  constructor(scene,q){this.o=[];const k=q.tree;for(const[ang,side]of[[.58,0],[.10,1]])for(const[sp,r0,r1]of[[1.2,0,k*112],[2.4,k*112,k*270]]){
      const n=Math.round(r1*1.75/sp),m=2*Math.round(r1*1.75/PV);const b=geo(),g=new THREE.InstancedBufferGeometry();for(const a of['position','normal','aT'])g.setAttribute(a,b.attributes[a]);g.instanceCount=n*m;
      const o=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:{...uniforms,uN:{value:n},uM:{value:m},uSp:{value:sp},uR0:{value:r0},uR1:{value:r1},uAng:{value:ang},uSide:{value:side},uDir:{value:new THREE.Vector2()}},vertexShader:vs,fragmentShader:fs}));o.frustumCulled=false;scene.add(o);this.o.push(o)}}
  update(cam){const on=uniforms.uFrom.value.y+uniforms.uTo.value.y>0,d=cam.getWorldDirection(new THREE.Vector3()),l=Math.hypot(d.x,d.z)||1,f=Math.min(1,l*1.4);for(const o of this.o){o.visible=on;o.material.uniforms.uDir.value.set(d.x/l*f,d.z/l*f)}}
}
