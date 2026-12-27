// 都鳥（ユリカモメの冬羽）: 白い体、淡い灰の背、黒い翼端、赤い嘴と脚、目の後ろの黒い斑
import * as THREE from 'three';
import{uniforms,GLSL,rng}from'./world.js';import{PALETTE}from'./terrain.js';
const Q=()=>({p:[],n:[],c:[],s:[],u:[],i:[]});
function add(q,v,c,s=[0,0,0,0],u=[-1,-1]){q.p.push(...v);q.c.push(...c);q.s.push(...s);q.u.push(...u);return q.p.length/3-1}
function tube(q,rings,seg,col,flag=0){ // rings: [z,y,rx,ry]
  const st=q.p.length/3;for(const[z,y,rx,ry]of rings)for(let j=0;j<=seg;j++){const a=j/seg*6.2832;const x=Math.cos(a)*rx,yy=y+Math.sin(a)*ry;add(q,[x,yy,z],col(z,Math.sin(a),x),[0,0,0,flag])}
  for(let i=0;i<rings.length-1;i++)for(let j=0;j<seg;j++){const a=st+i*(seg+1)+j,b=a+1,c=a+seg+1,d=c+1;q.i.push(a,b,c,b,d,c)}}
const W=[.965,.945,.895],GR=[.665,.715,.765],BK=[.13,.13,.17],RD=[.80,.22,.17],mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t),ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
// 輪切りの間をなめらかに補う
const fine=(r,m=4)=>{const o=[];for(let i=0;i<r.length-1;i++){const a=r[Math.max(0,i-1)],b=r[i],c=r[i+1],d=r[Math.min(r.length-1,i+2)];for(let k=0;k<m;k++){const t=k/m;o.push(b.map((_,j)=>{const v=.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);return j===0?b[0]+(c[0]-b[0])*t:j>1?Math.max(.001,v):v}))}}o.push(r[r.length-1]);return o};
export function birdGeo(){
  const q=Q();const SL=z=>z>-.30?.84:.92; // 体は細めに
  // 体: 頭が -z（前）
  tube(q,fine([[-.47,.05,.001,.001],[-.462,.05,.030,.028],[-.44,.055,.050,.050],[-.405,.060,.062,.064],[-.36,.056,.064,.067],[-.31,.040,.066,.068],[-.25,.022,.086,.082],[-.16,.005,.112,.103],[-.05,-.002,.122,.110],[.07,.002,.112,.098],[.19,.014,.084,.070],[.30,.026,.050,.040],[.38,.032,.030,.018],[.40,.033,.001,.001]].map(([z,y,a,b])=>[z,y,a*SL(z),b*SL(z)])),24,
    (z,s,x)=>{let c=mix(W,GR,ss(.35,.75,s)*ss(-.27,-.16,z)*(1-ss(.17,.27,z)));const e=Math.hypot((z+.355)/.022,(s-.18)/.42);c=mix(c,BK,(1-ss(.7,1.2,e))*.85*(Math.abs(x)>.02?1:0));return c});
  // 目
  for(const sd of[-1,1]){const b=q.p.length/3;for(let j=0;j<8;j++){const a=j/8*6.283;add(q,[sd*(.0585),.078+Math.sin(a)*.010,-.412+Math.cos(a)*.011],BK)}for(let j=1;j<7;j++)q.i.push(b,sd>0?b+j+1:b+j,sd>0?b+j:b+j+1)}
  tube(q,[[-.565,.024,.001,.001],[-.555,.028,.007,.008],[-.52,.040,.012,.014],[-.48,.046,.018,.022],[-.455,.048,.022,.026]],8,z=>mix(RD,BK,ss(-.53,-.56,z)*.7));
  // 尾
  {const n=9,b=q.p.length/3;for(let i=0;i<=n;i++){const t=i/n*2-1;add(q,[t*.030,.034,.29],W,[0,0,0,0],[2,0]);add(q,[t*.125,.030,.565-.022*t*t+(i%2?-.008:.006)],W,[0,0,0,0],[2+(i/n),1])}for(let i=0;i<n;i++){const a=b+i*2;q.i.push(a,a+1,a+2,a+1,a+3,a+2,a,a+2,a+1,a+1,a+2,a+3)}}
  // 脚（後ろへ畳む）
  for(const sd of[-1,1])tube(q,[[.27,-.016,.001,.001],[.30,-.012,.003,.003],[.345,-.002,.004,.003],[.375,.002,.008,.003],[.40,.006,.001,.001]].map(([z,y,a,b])=>[z,y,a,b]),6,()=>RD),q.p.splice(0,0);
  {const k=q.p.length/3,m=7*5;for(let i=k-m*2;i<k;i++)q.p[i*3]+=(i<k-m?-1:1)*.030}
  // 翼
  const SN=34,CN=7;
  for(const sd of[-1,1]){
    const b=q.p.length/3;
    for(let i=0;i<=SN;i++){const t=i/SN;
      const wr=.40;const lead=t<wr?-.165-.105*Math.sin(t/wr*1.5708):-.27+.30*Math.pow((t-wr)/(1-wr),1.45);
      let ch=t<wr?.355-.085*t/wr:.270*Math.pow(1-Math.pow((t-wr)/(1-wr),1.45),.78);
      const ft=t*17;const sc=Math.abs((ft%1)-.5)*2;ch+=(t>.05&&t<.97?-.020*sc*(t>wr?1.6:1):0);
      for(let j=0;j<=CN;j++){const v=j/CN;const x=.055+t*1.03,z=lead+Math.max(ch,.006)*v;
        const camber=.034*Math.sin(Math.min(1,v*1.15)*3.0)*(1-t*.6);
        let c=mix(GR,W,ss(.86,.99,v)*.75*(1-ss(.5,.6,t)));
        const outer=ss(wr+.02,.62,t);c=mix(c,W,outer*(1-ss(.35,.72,v))*.95);           // 初列の白い楔
        const tip=ss(.80,.88,t+.10*v);c=mix(c,BK,Math.max(tip,ss(.80,.93,v)*ss(.52,.62,t)));
        add(q,[sd*x,.045+camber,z],c,[sd,t,v,1],[t,v])}}
    for(let i=0;i<SN;i++)for(let j=0;j<CN;j++){const a=b+i*(CN+1)+j,c=a+CN+1;const f=sd>0?[a,a+1,c,a+1,c+1,c]:[a,c,a+1,a+1,c,c+1];q.i.push(...f)}
  }
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(q.p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(q.c,3));g.setAttribute('aS',new THREE.Float32BufferAttribute(q.s,4));g.setAttribute('aU',new THREE.Float32BufferAttribute(q.u,2));g.setIndex(q.i);g.computeVertexNormals();return g}
const FLAP=/*glsl*/`
// 羽ばたき: 肩と手首の二つの関節。打ち下ろしで伸び、打ち上げで畳む
vec3 flap(vec3 p,vec4 s,float ph,float amp,float glide){
  if(s.w<.5)return p+vec3(0.,-sin(ph)*.020*amp,0.);
  float x=abs(p.x),sd=s.x,t=s.y;
  float a=sin(ph)*.62*amp+.10+glide*.05,b=sin(ph-1.05)*.55*amp-.07-glide*.10;
  float up=max(0.,cos(ph))*amp; // 打ち上げ
  float w=.055+.40*1.03;vec2 q;
  float k=smoothstep(-.06,.06,x-w);
  vec2 d1=vec2(cos(a),sin(a)),d2=vec2(cos(a+b),sin(a+b));
  float ax=min(x-.055,w-.055),bx=max(0.,x-w);
  q=vec2(.055,0.)+d1*ax+d2*bx;
  float z=p.z+up*.16*smoothstep(.40,1.,t)*t;q.x-=up*.12*smoothstep(.4,1.,t);
  z+=-.03*glide*smoothstep(.2,.5,t);
  float tw=(-.30*cos(ph))*amp*t;float y=(p.y)-(p.z+.1)*tw*.5;
  return vec3(sd*q.x,q.y+y-sin(ph)*.020*amp,z);}
`;
const vs=GLSL+FLAP+/*glsl*/`
attribute vec3 color;attribute vec4 aS;attribute vec2 aU;
#ifdef INST
attribute vec4 iP,iQ;
#endif
uniform float uPh,uAmp,uGlide,uOut;varying vec3 vC,vN,vW;varying vec2 vU;varying float vS;
void main(){
  vec3 p=position,n=normal;float ph=uPh,am=uAmp,gl=uGlide;
  #ifdef INST
  ph=uTime*(7.5+iQ.y*2.5)+iQ.x*6.283;float gg=smoothstep(.1,.5,sin(uTime*.35+iQ.x*20.));am=mix(1.,.12,gg);gl=gg;
  #endif
  vec3 q=flap(p,aS,ph,am,gl);
  if(aS.w>.5){vec3 q1=flap(p+vec3(sign(p.x)*.02,0.,0.),aS+vec4(0.,.02,0.,0.),ph,am,gl)-q,q2=flap(p+vec3(0.,0.,.02),aS,ph,am,gl)-q;n=normalize(cross(q2,q1))*sign(p.x);if(n.y<0.)n=-n;}
  #ifdef INST
  float an=iQ.z+uTime*iQ.w;vec2 c=iP.xy+vec2(cos(an),sin(an))*iP.w;float ya=-an;mat2 R=mat2(cos(ya),-sin(ya),sin(ya),cos(ya));
  if(iQ.w<0.)q.xz=-q.xz;q.xy=mat2(.92,-.38*sign(iQ.w),.38*sign(iQ.w),.92)*q.xy;q*=1.6;q.xz=R*q.xz;vec4 w=vec4(vec3(c.x,iP.z+sin(uTime*.5+iQ.x*9.)*1.2,c.y)+q,1.);n.xz=R*n.xz;
  #else
  if(uOut>0.&&aS.w<.5)q+=n*uOut;vec4 w=modelMatrix*vec4(q,1.);n=mat3(modelMatrix)*n;
  #endif
  vC=color;vU=aU;vS=aS.w;vN=n;vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;
}`;
const fs=GLSL+PALETTE+/*glsl*/`
uniform float uOut;varying vec3 vC,vN,vW;varying vec2 vU;varying float vS;
float ln(float d,float w){float p=fwidth(d);return 1.-smoothstep(w,w+p*1.3,abs(d));}
void main(){
  if(uOut>0.){if(vU.x>=2.||vS>.5)discard;gl_FragColor=vec4(INK,1.);return;}
  vec3 N=normalize(vN);if(vS>.5&&!gl_FrontFacing)N.y=-abs(N.y);vec3 L=normalize(vec3(uSun.x,.9,uSun.z));float nl=dot(N,L);
  vec3 c=vC;float under=vS>.5&&dot(normalize(uCam-vW),vec3(0.,1.,0.))<-.05?1.:0.;
  c*=mix(vec3(.70,.76,.86),vec3(1.),smoothstep(-.15,.12,nl));
  if(vS>.5){float t=vU.x,v=vU.y;
    // 風切羽の墨線、雨覆の鱗
    float f=t*17.;float g=abs(fract(f)-.5);float a=ln(.5-g,.035)*smoothstep(.42,.50,v);
    float row=v*9.;vec2 q=vec2(t*20.+.5*mod(floor(row),2.),row);float sc=length(vec2((fract(q.x)-.5)*1.1,fract(q.y)-.15));a=max(a,ln(sc-.62,.03)*step(v,.42)*step(t,.62)*.55);
    float ed=min(v,1.-v)*.28;float te=1.-t;a=max(a,1.-smoothstep(.004,.004+fwidth(ed)*1.4,ed));
    c=mix(c,INK,a*.62);}
  else if(vU.x>=2.){float g=abs(fract((vU.x-2.)*9.)-.5);c=mix(c,INK,ln(.5-g,.05)*.35*vU.y);c=mix(c,INK,smoothstep(.955,.985,vU.y)*.28);}
  gl_FragColor=vec4(haze(c,vW),1.);
}`;
export class Bird{
  constructor(){
    const g=this.geo=birdGeo();const u={...uniforms,uPh:{value:0},uAmp:{value:1},uGlide:{value:0},uOut:{value:0}};
    const m=new THREE.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:fs,side:THREE.DoubleSide});const o=new THREE.ShaderMaterial({uniforms:{...u,uOut:{value:.0065}},vertexShader:vs,fragmentShader:fs,side:THREE.BackSide});
    this.u=u;this.mesh=new THREE.Group();const a=new THREE.Mesh(g,m),b=new THREE.Mesh(g,o);a.frustumCulled=b.frustumCulled=false;this.mesh.add(a,b);this.ph=0;this.amp=1;
  }
  // power: 羽ばたきの強さ 0..1
  update(dt,power){this.amp+=(power-this.amp)*Math.min(1,dt*2.2);this.ph+=dt*(6.4+3.6*this.amp);this.u.uPh.value=this.ph;this.u.uAmp.value=.10+.90*this.amp;this.u.uGlide.value=1-this.amp}
}
export function flock(geo,spots){ // 遠くを舞う仲間
  const R=rng(5),P=[],Qv=[];for(const[x,z,y,n]of spots)for(let i=0;i<n;i++){P.push(x+(R()-.5)*22,z+(R()-.5)*22,y+R()*7,5+R()*15);Qv.push(R(),R(),R()*6.283,(R()<.5?-1:1)*(.22+R()*.18))}
  const g=new THREE.InstancedBufferGeometry();for(const a of['position','normal','color','aS','aU'])g.setAttribute(a,geo.attributes[a]);g.setIndex(geo.index);
  g.setAttribute('iP',new THREE.InstancedBufferAttribute(new Float32Array(P),4));g.setAttribute('iQ',new THREE.InstancedBufferAttribute(new Float32Array(Qv),4));
  const m=new THREE.ShaderMaterial({uniforms:{...uniforms,uPh:{value:0},uAmp:{value:1},uGlide:{value:0},uOut:{value:0}},defines:{INST:1},vertexShader:vs,fragmentShader:fs,side:THREE.DoubleSide});
  const o=new THREE.Mesh(g,m);o.frustumCulled=false;return o}
