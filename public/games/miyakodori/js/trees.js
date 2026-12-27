// 木: 葉のかたまりを数枚の筆あとで重ねる。鳥のまわりは地図の緑と昔の林を読んで生やし、場面の木は一覧から植える
import * as THREE from 'three';
import{uniforms,GLSL}from'./world.js';import{PALETTE}from'./terrain.js';
const NB=6;
function geo(nb){const P=[],I=[];for(let b=0;b<=nb;b++){const k=P.length/3,z=b===nb?9:b;for(const[x,y]of[[-1,-1],[1,-1],[1,1],[-1,1]])P.push(x,y,z);I.push(k,k+1,k+2,k,k+2,k+3)}
  const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);return g}
const vs=GLSL+/*glsl*/`
#ifdef LIST
attribute vec4 iT;uniform vec4 uVis;
#else
uniform float uN,uSp,uR0,uR1,uBig;uniform vec2 uDir;
#endif
uniform float uNB;varying vec3 vW;varying vec2 vU;varying vec4 vS; // 種, 種類, 塊の高さ, 種2
varying float vK;
void main(){
  gl_Position=vec4(2.,2.,2.,1.);vec2 c;float ty,H,r,r2,r3,h;
#ifdef LIST
  c=iT.xy;r=hash(c*3.1);r2=hash(c*1.7+4.);r3=hash(c*2.3+8.);float s=smoothstep(.45,1.,dot(eraAt(ripple(c)),uVis));if(s<.02)return;ty=iT.z;H=iT.w*s*(.86+.28*r2);h=max(metersAt(c),-3.);
#else
  float id=float(gl_InstanceID);vec2 ij=vec2(mod(id,uN),floor(id/uN))-uN*.5;
  vec2 c0=floor((uCam.xz+uDir*uR1*.62)/uSp)+ij;r=hash(c0+.5);r2=hash(c0+71.3);r3=hash(c0+13.7);
  c=(c0+.5+(vec2(r,r2)-.5)*.95)*uSp;float d=distance(c,uCam.xz);if(d>uR1||d<uR0-uSp*2.)return;
  vec4 e=eraAt(ripple(c));float a=inBox(c,bA,60.),b=inBox(c,bB,60.);if(b<=0.)return;
  float g=0.,w=1e3,pad=0.,tn=0.,op=.5;
  if(a>.5){vec2 u=uvOf(c,bA);vec3 q=texture(tA_water,u).rgb;w=(dot(e,vec4(q,q.g))*2.-1.)*80.;g=texture(tA_line,u).b;vec2 o=texture(tA_old,u).rg;pad=o.x;tn=o.y;op=texture(tA_shade,u).g;}
  else{vec2 u=uvOf(c,bB);vec3 q=texture(tB_water,u).rgb;w=(dot(e,vec4(q,q.g))*2.-1.)*200.;g=texture(tB_line,u).b;vec2 o=texture(tB_old,u).rg;pad=o.x;tn=o.y;op=texture(tB_shade,u).g;}
  if(w<9.)return;
  h=max(metersAt(c),-3.);if(e.w>.5&&h<6.)return;
  float mount=smoothstep(110.,260.,h),vn=villageN(c),vl=smoothstep(.605,.645,vn);
  float pNow=smoothstep(.30,.75,g)*.95+.02;pNow=max(pNow,mount*.9);
  float pd=smoothstep(.2,.34,pad),tw=smoothstep(.3,.6,tn)*e.y/max(1.-e.x,.001);
  float pOld=oldWood(c,op,mount)*.95*(1.-pd)*(1.-tw);pOld=max(pOld,max(vl*.30,smoothstep(.57,.60,vn)*(1.-vl)*.55)*(1.-pd)*(1.-tw)*(1.-mount));pOld=max(pOld,.022*(1.-pd)*(1.-tw)+.018*tw);{float bk=buke(c,h)*tw,cs=castle(c)*(1.-e.x);pOld=max(pOld,bk*.20);pOld=max(pOld,cs*.62);}pOld=max(pOld,mount*.95);
  if(e.x<.5&&max(blocked(c),plan(c).g)>.3)return;
  float p=mix(pOld,pNow,e.x);
  float s=smoothstep(0.,.2,p-r3);if(s<=0.)return;
  s*=smoothstep(uR0-uSp*2.,uR0,d+.001)*(1.-smoothstep(uR1*.86,uR1,d))*smoothstep(4.,14.,d);if(s<.02)return;
  ty=r<.16?1.:0.;if(e.x<.5&&r<.36)ty=1.;if(h>130.)ty=(vnoise(c*.045)+.25*(r-.5)>.52)?2.:r<.12?1.:0.;
  H=(ty==1.?2.1:ty==2.?2.5:1.75)*(.72+.55*r2)*(.55+.45*s)*uBig;
#endif
  float y0=yOf(boost(c,h));vec3 B=vec3(c.x,y0,c.y);
  vec3 vd=normalize(uCam-(B+vec3(0.,H*.5,0.)));float top=abs(vd.y);
  vec3 R=normalize(vec3(vd.z,0.,-vd.x)),Up=cross(vd,R);
  float bi=position.z;vec2 u=position.xy;vU=u;vS=vec4(fract(r*7.3+bi*.37),ty,.5,r2);
  float lean=(r3-.5)*.34;vec3 P;float sw=sin(uTime*1.1+c.x*.7+c.y*.4)*.012*H;
  if(bi>8.5){float tw=H*(ty==1.?.030:ty==5.?.05:.028),th=ty==2.||ty==7.?.4:ty==1.?.86:.52;P=B+vec3(lean*H*(u.y*.5+.5)*(ty==1.?1.:.2),(u.y*.5+.5)*H*th-.06,0.)+R*u.x*tw;vS.y=20.;}
  else if(bi>uNB-.5)return;
  else{vec3 o;vec2 rd;float an=bi*2.4+r*6.28;
    if(ty==1.){float k=bi<.5?.96:.44+.11*bi;float ds=bi<.5?0.:.20+.10*fract(r2*5.+bi*.6);rd=vec2(bi<.5?.23:.31-.02*bi)*(uNB<4.?1.35:1.);o=vec3(cos(an)*ds+lean*k,k,sin(an)*ds);rd.y*=mix(.40,.85,top);vS.z=k;}
    else if(ty==2.||ty==7.){float n=uNB;float k=(bi+.5)/n;rd=vec2(.30*(1.-k*.80),.62/n+.09);o=vec3(0.,.12+k*.80,0.);rd.y=mix(rd.y,rd.x,top*.7);vS.z=k;}
    else{float f=ty>2.5&&ty<5.5?1.15:1.;if(bi<.5){o=vec3(0.,.76,0.);rd=vec2(.27);}else if(bi<1.5){o=vec3(0.,.52,0.);rd=vec2(.34*f);}else{o=vec3(cos(an)*.25*f,.44+.10*fract(bi*.7+r2),sin(an)*.25*f);rd=vec2(.23+.06*fract(r3*9.+bi*.3));}if(uNB<4.)rd*=1.12;rd.y*=.90;vS.z=o.y;}
    P=B+vec3(o.x*H+sw*o.y,o.y*H,o.z*H)+(R*u.x*rd.x+Up*u.y*rd.y+vd*rd.x*.55)*H;}
  vK=H;vW=P;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`;
const fs=GLSL+PALETTE+/*glsl*/`
varying vec3 vW;varying vec2 vU;varying vec4 vS;varying float vK;
void main(){
  float d=distance(uCam,vW),ty=vS.y,sd=vS.x;
  if(ty>10.){gl_FragColor=vec4(haze(vec3(.34,.28,.255)*mix(1.12,.8,step(0.,vU.x)),vW),1.);return;}
  vec2 u=vU;float r=length(u),th=atan(u.y,u.x),E,k;
  float px=max(fwidth(u.x),fwidth(u.y));float fine=1.-smoothstep(.10,.34,px);
  if(ty==2.||ty==7.){float yy=u.y*.5+.5;float w=(1.-yy*.92)*(.86+.16*abs(sin(yy*9.+sd*9.)));float bt=-.86+.20*abs(sin(u.x*5.5+sd*20.));k=min(w-abs(u.x),u.y-bt);E=k*.9;}
  else{float n=ty==1.?4.5:3.5;float sc=abs(sin(th*n+sd*17.));float amp=ty==1.?.12:.13;E=.985-amp*(1.-sc)-.05*vnoise(vec2(th*2.,sd*40.));if(ty==1.&&u.y<0.)E*=1.-.20*smoothstep(0.,-.8,u.y);k=E-r;}
  float al=clamp(k/px+.5,0.,1.);if(al<.5)discard;al=1.;
  vec3 dk=mix(vec3(.215,.365,.335),vec3(.27,.41,.31),vS.w),lt=mix(vec3(.490,.615,.425),vec3(.63,.675,.420),vS.w*vS.w);
  if(vS.w>.982&&ty<.5){float mj=fract(vS.w*911.);dk=mix(vec3(.560,.270,.190),vec3(.600,.400,.210),mj);lt=mix(vec3(.775,.455,.290),vec3(.835,.640,.350),mj);}
  if(ty==1.){dk=vec3(.150,.300,.295);lt=vec3(.330,.500,.400);}if(ty==2.||ty==7.){dk=vec3(.155,.290,.300);lt=vec3(.310,.465,.405);}
  if(ty==3.){dk=vec3(.880,.720,.700);lt=vec3(.985,.925,.885);}if(ty==4.){dk=vec3(.835,.590,.590);lt=vec3(.960,.790,.760);}if(ty==5.){dk=vec3(.840,.760,.740);lt=vec3(.985,.955,.905);}if(ty==6.){dk=vec3(.36,.46,.27);lt=vec3(.68,.71,.42);}
  float ls=(uSun.x*viewMatrix[0][0]+uSun.z*viewMatrix[2][0]);
  float nz=vnoise(u*3.6+sd*50.);
  float t=u.y*.62+u.x*ls*.45+(vS.z-.45)*1.0+(nz-.5)*.75*fine;t=smoothstep(-.10,.34,t);
  vec3 c=mix(dk,lt,t);
  // 葉のひとかたまりごとの弧
  if(fine>.01){vec2 g=u*vec2(3.1,3.4)+sd*13.;g.x+=.5*mod(floor(g.y),2.);vec2 f=fract(g)-vec2(.5,.30);float a=abs(length(f)-.42);float ln=(1.-smoothstep(.03,.05+px*3.6,a))*step(0.,f.y+.05);c=mix(c,dk*.80,ln*.42*fine*(.5+.5*t));}
  vec3 ink=ty>2.5&&ty<5.5?mix(INK,dk,.55):mix(INK,dk*.55,.45);
  c=mix(c,ink,(1.-smoothstep(.035,.045+px*1.2,k))*.80*(1.-smoothstep(.12,.45,px)));
  c*=mix(.86,1.,smoothstep(.2,.6,vS.z));
  gl_FragColor=vec4(haze(c,vW),al);
}`;
const mat=(u,def)=>new THREE.ShaderMaterial({uniforms:{...uniforms,...u},defines:def||{},vertexShader:vs,fragmentShader:fs,side:THREE.DoubleSide});
export class Trees{
  constructor(scene,q){const mk=(n,sp,r0,r1,big,nb)=>{const g=geo(nb);g.instanceCount=n*n;const o=new THREE.Mesh(g,mat({uN:{value:n},uSp:{value:sp},uR0:{value:r0},uR1:{value:r1},uBig:{value:big},uDir:{value:new THREE.Vector2()},uNB:{value:nb}}));o.frustumCulled=false;scene.add(o);return o};
    const k=q.tree;this.a=mk(Math.round(k*150),1.75,-10,k*118,1,NB);this.b=mk(Math.round(k*150),4.0,k*111,k*285,1.55,3)}
  update(cam){const d=cam.getWorldDirection(new THREE.Vector3());const l=Math.hypot(d.x,d.z)||1,f=Math.min(1,l*1.4);for(const o of[this.a,this.b])o.material.uniforms.uDir.value.set(d.x/l*f,d.z/l*f)}
}
export const TREE={tree:[0,1.9],pine:[1,1.9],bigpine:[1,3.6],cedar:[2,2.6],momi:[7,5.2],sakura:[3,1.75],momo:[4,1.15],ume:[5,1.15],saikachi:[6,1.9]};
export function planted(L,vis){const g=geo(NB);g.setAttribute('iT',new THREE.InstancedBufferAttribute(new Float32Array(L),4));g.instanceCount=L.length/4;const o=new THREE.Mesh(g,mat({uVis:{value:new THREE.Vector4(...vis)},uNB:{value:NB}},{LIST:1}));o.frustumCulled=false;return o}
