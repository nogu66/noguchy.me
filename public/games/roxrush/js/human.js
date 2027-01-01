// ===== human.js : 人体（スキニング + 手続きシェーダー + IK ポーズ）=====
(function(){
const T=window.THREE, G=window.G=window.G||{};
const dec=(s,C)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new C(u.buffer);};
const geos={};
G.bodyGeo=function(n){ if(geos[n]) return geos[n]; const B=window.BODY[n], g=new T.BufferGeometry(); const q=dec(B.p,Int16Array), P=new Float32Array(q.length); for(let i=0;i<q.length;i++)P[i]=q[i]/16000;
  g.setAttribute('position',new T.BufferAttribute(P,3)); g.setAttribute('normal',new T.BufferAttribute(dec(B.n,Int8Array),3,true)); g.setAttribute('aoV',new T.BufferAttribute(dec(B.ao,Uint8Array),1,true));
  g.setAttribute('skinIndex',new T.BufferAttribute(dec(B.si,Uint8Array),4)); g.setAttribute('skinWeight',new T.BufferAttribute(dec(B.sw,Uint8Array),4,true));
  g.setIndex(new T.BufferAttribute(dec(B.i,B.i32?Uint32Array:Uint16Array),1)); g.boundingSphere=new T.Sphere(new T.Vector3(0,1,0),2.2); g.J=B.J; return geos[n]=g; };

// ---- 部位色を rest 座標から決めるシェーダー ----
G.HUMAN_GLSL=`
float ssm(float a,float b,float x){return smoothstep(a,b,x);}
float hh(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}
void bodyCol(vec3 r, float fem, float det, out vec3 col, out float rough, out float cloth){
  vec3 p=vec3(abs(r.x),r.yz); float shx=mix(.188,.165,fem); vec2 ad=vec2(.7,-.714);
  float s=dot(vec2(p.x-shx,p.y-1.445),ad); float pd=abs(dot(vec2(p.x-shx,p.y-1.445),vec2(.714,.7))); bool arm=s>.085&&pd<.10&&p.x>.2;
  col=uSkin; rough=.52; cloth=0.;
  float bl=vn(r*22.)*.6+vn(r*70.)*.4; col*=.93+.13*bl; // 肌むら
  col=mix(col,col*vec3(1.08,.86,.82),.35*(ssm(.03,.0,length(p-vec3(.043,1.655,.07)))+ssm(.05,.0,abs(p.y-.51))*float(p.y<.6)));
  if(p.y>1.5&&p.x<.070||p.y>1.56){ // 頭
    float eye=length(p-vec3(.031,1.684,.068)); 
    if(eye<.0150&&p.z>.072){ vec2 e=(p.xy-vec2(.0305,1.6845)); float a=length(e); float lid=e.y*1.0-(.0043-30.*e.x*e.x), lid2=-e.y-(.0050-30.*e.x*e.x);
      if(lid<0.&&lid2<0.){ col=mix(vec3(.86,.85,.83),uEye,ssm(.0056,.0050,a)); col=mix(col,vec3(.02),ssm(.0026,.0021,a)); rough=.08; if(length(e-vec2(.0018,.0020))<.0011)col=vec3(1.6); col*=.72+.28*ssm(.0,-.004,lid); }
      else if(lid<.0016&&lid>=0.) { col=uHair*.35; } }
    vec2 b=vec2(p.x-.031,p.y-1.7045+.9*(p.x-.031)*(p.x-.031)*9.); if(p.z>.05&&abs(b.x)<.0175&&abs(b.y)<.0034*(1.-.5*ssm(.0,.017,b.x)))col=mix(col,uHair*.8,.82);
    float lp=length(vec2(p.x/.024,(p.y-1.622)/.0085)); if(p.z>.075&&lp<1.)col=mix(col,mix(vec3(.60,.24,.21),vec3(.66,.16,.17),fem)*(.55+.6*uSkin.r),.60*ssm(1.,.7,lp)); 
    float line; if(fem<.5) line=1.716+(p.x>.06?-.004:0.)+.028*ssm(.02,.085,p.z)-.075*ssm(0.,-.07,p.z)-.024*(ssm(-.030,-.008,p.z)*ssm(.020,.004,p.z))*ssm(.05,.07,p.x);
    else line=1.722+.030*ssm(.02,.085,p.z)-.085*ssm(0.,-.075,p.z);
    float hd=ssm(line-.001,line+.0035,p.y); if(fem>.5&&length(p-vec3(0.,1.755,-.118))<.032)hd=1.;
    float st=vn(fem>.5?vec3(p.x*190.,p.y*16.,p.z*22.):vec3(p.x*150.,p.y*60.,p.z*150.)); vec3 hc=uHair*(.55+.9*st); if(fem<.5){ float fd=ssm(line+.052,line+.004,p.y); hc=mix(hc,uSkin*.42+uHair*.35,fd*.75); } 
    if(uBand.a>.5){ float yb=1.742-.022*ssm(.05,-.1,p.z)-.0; if(abs(p.y-yb)<.0135){ hd=0.; col=uBand.rgb*(.92+.08*sin(p.y*2400.)); rough=.85; cloth=1.; } }
    col=mix(col,hc,hd); rough=mix(rough,.48,hd);
    if(fem<.5) col=mix(col,col*.80+uHair*.10,uBeard*ssm(1.655,1.625,p.y)*ssm(-.0,.03,p.z)*(1.-step(lp,1.05)));
    return; }
  if(arm){ // 時計（左腕）
    float fs=dot(p.xy-vec2(shx+.1995,1.445-.2035),ad); if(r.x>0.&&abs(fs-.225)<.0125){ col=vec3(.03); rough=.35; cloth=1.; } 
    if(uSleeve>.5&&s<.155){ col=uTop; rough=.8; cloth=1.; if(s>.149)col*=.75; } return; }
  float mk,nk,ah; if(fem<.5){ nk=(p.z>0.?1.412:1.462)+.22*pow(ssm(0.,.092,p.x),1.6); ah=p.y>1.338?p.x-.136:-1.; mk=step(.928,p.y)*step(p.y,nk)*step(ah,0.); if(uSleeve>.5){mk=step(.928,p.y)*step(p.y,nk);ah=-1.;} }
  else { nk=(p.z>0.?1.372:1.400)+.26*pow(ssm(0.,.085,p.x),1.5); ah=p.y>1.312?p.x-.05*ssm(1.38,1.30,p.y)-.109:-1.; mk=step(1.239,p.y)*step(p.y,nk)*step(ah,0.); if(uSleeve>.5){mk=step(1.02,p.y)*step(p.y,nk+.05);ah=-1.;} }
  float hem=mix(.660,.735,fem), top=mix(1.010,1.028,fem);
  if(p.y>hem&&p.y<top&&(p.y<mix(.94,2.,fem)||mk<.5)){ col=uShort; rough=.82; cloth=1.; float sd=abs(p.z+.012); if(p.x>.13&&sd<.011&&fem<.5)col=uTrim; if(p.y>top-.030)col*=1.35; if(p.y<hem+.006)col*=.7; 
     if(r.x>0.&&p.z>.02&&length(vec2((r.x-.115)*1.,(p.y-hem-.05)))<.0)col=uTrim; }
  else if(mk>.5){ col=uTop; rough=.80; cloth=1.; 
     if(fem<.5){ if((ah>-.007&&ah<=0.)||nk-p.y<.008)col=uTrim; if(abs(p.z+.005-.04*(p.y-1.1))<.016&&p.y<1.27)col=uTrim;} else { if((p.y<1.262&&uSleeve<.5)||(ah>-.005&&ah<=0.)||nk-p.y<.005)col=uTrim; }
     if(uPrint>.5&&p.z<0.){ vec2 u=vec2(.5-r.x/.23,(p.y-1.175)/.23); if(fem>.5)u=vec2(.5-r.x/.17,(p.y-1.255)/.17); if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){ vec4 t=texture2D(uPrintTex,u); col=mix(col,t.rgb,t.a);} } 
     if(uPrint>.5&&p.z>0.&&fem<.5){ vec2 u=vec2(.5+r.x/.16,(p.y-1.235)/.16); if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){ vec4 t=texture2D(uPrintTex,u); col=mix(col,t.rgb,t.a);} } }
  if(p.y<.2025&&p.y>.09){ col=uSock; rough=.9; cloth=1.; if(p.y>.176&&p.y<.188)col=uTrim; if(r.x<0.&&p.y>.128&&p.y<.146){col=vec3(.95,.72,.02);rough=.5;} }
  if(p.y<.110){ float z=p.z; vec3 up=uShoe; float zz=z+.022; float sl=.034+.020*pow(ssm(.12,.2,zz),1.6)+.006*ssm(-.03,-.075,zz);
     if(p.y<sl){ col=mix(vec3(.93),uShoe2,step(p.y,sl-.021)); rough=.6; } else { col=up; rough=.62; float sw=abs((p.y-.055)-(zz-.03)*.35); if(p.x>.12&&sw<.0045&&zz>-.03&&zz<.09)col=uShoe2; if(p.x<.128&&p.x>.10&&zz>.045&&zz<.12&&fract(zz*62.)<.42)col=vec3(.95); if(zz<-.055)col=uShoe2; } cloth=.6; }
}`;
const UN='uniform vec3 uSkin,uHair,uTop,uShort,uTrim,uSock,uShoe,uShoe2,uEye;uniform vec4 uBand;uniform float uSleeve,uFem,uBeard,uPrint,uSweat,uGlow;uniform sampler2D uPrintTex;\n';
const C=h=>new T.Color(h);
G.humanMat=function(look,far){
  const m=new T.MeshStandardMaterial({roughness:.6,metalness:0}); const f=look.f?1:0;
  const u={uSkin:{value:C(look.skin)},uHair:{value:C(look.hair)},uTop:{value:C(look.top)},uShort:{value:C(look.short)},uTrim:{value:C(look.trim)},uSock:{value:C(look.sock||'#e9e9e6')},uShoe:{value:C(look.shoe)},uShoe2:{value:C(look.shoe2)},uEye:{value:C(look.eye||'#3b2413')},uBand:{value:new T.Vector4(0,0,0,0)},uSleeve:{value:look.sleeve?1:0},uFem:{value:f},uBeard:{value:look.beard||0},uPrint:{value:look.print?1:0},uPrintTex:{value:look.print||G.blankTex()},uSweat:{value:0},uGlow:{value:0}};
  if(look.band){ const c=C(look.band); u.uBand.value.set(c.r,c.g,c.b,1); } m.userData.u=u;
  m.onBeforeCompile=s=>{ Object.assign(s.uniforms,u);
    s.vertexShader='attribute float aoV;varying float vAo;varying vec3 vRest;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvRest=position;vAo=aoV;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vAo;varying vec3 vRest;\n'+UN+G.HUMAN_GLSL+'\nfloat gCloth;float gRough;')
     .replace('#include <color_fragment>','vec3 bc;bodyCol(vRest,uFem,1.,bc,gRough,gCloth);diffuseColor.rgb=bc;')
     .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(mix(gRough,.24,uSweat*(1.-gCloth)*(.4+.6*vn(vRest*60.))),gRough,gCloth);')
     .replace('#include <normal_fragment_maps>',far?'':`{ float dz=length(vViewPosition); float amp=ssm(7.,1.5,dz); if(amp>0.){ vec3 q=vRest*mix(420.,900.,step(.5,gCloth)); float e=.6; float n0=vn(q); vec3 gr=vec3(vn(q+vec3(e,0,0))-n0,vn(q+vec3(0,e,0))-n0,vn(q+vec3(0,0,e))-n0); normal=normalize(normal-(viewMatrix*vec4(gr,0.)).xyz*mix(.10,.28,gCloth)*amp); } }`)
     .replace('#include <aomap_fragment>',`float aoF=mix(.30,1.,vAo); reflectedLight.indirectDiffuse*=aoF; reflectedLight.directDiffuse*=mix(.72,1.,vAo); reflectedLight.indirectSpecular*=aoF*aoF;
        float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.); vec3 sss=(1.-gCloth)*diffuseColor.rgb*vec3(1.,.45,.3)*fr*.22; reflectedLight.indirectDiffuse+=sss*vAo; reflectedLight.indirectDiffuse+=gCloth*diffuseColor.rgb*fr*.10; totalEmissiveRadiance+=uGlow*vec3(1.,.50,.02)*(1.1*pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.4));`); };
  m.customProgramCacheKey=()=>'hum'+(far?1:0); return m; };
let _b; G.blankTex=()=>_b||(_b=new T.DataTexture(new Uint8Array([0,0,0,0]),1,1),_b.needsUpdate=true,_b);

// ---- 数学 ----
const v=(x,y,z)=>new T.Vector3(x,y,z), Qe=(p,y,r)=>new T.Quaternion().setFromEuler(new T.Euler(p,y,r,'YXZ'));
const _x=v(),_y=v(),_z=v(),_m=new T.Matrix4();
function frame(d,s,q){ _x.copy(d).normalize(); _y.copy(s).addScaledVector(_x,-s.dot(_x)); if(_y.lengthSq()<1e-7){ _y.set(.13,.2,1).addScaledVector(_x,-_x.dot(_y.set(.13,.2,1))); } _y.normalize(); _z.crossVectors(_x,_y); _m.makeBasis(_x,_y,_z); return q.setFromRotationMatrix(_m); }
G.frame=frame;
const N=['pelvis','spine','chest','neck','head','clavL','uarmL','farmL','handL','clavR','uarmR','farmR','handR','thighL','shinL','footL','toeL','thighR','shinR','footR','toeR','finL','finR'];
class Human{
  constructor(look,lod){
    this.look=look; const key=(look.f?'f':'m')+(lod||0); const g=G.bodyGeo(key), J=g.J; this.scale=look.scale||(look.f?.945:1);
    this.root=new T.Group(); this.root.scale.setScalar(this.scale); this.b={}; const bones=N.map(n=>{const b=new T.Bone();b.name=n;this.root.add(b);return this.b[n]=b;});
    const V3=a=>v(a[0],a[1],a[2]), M=a=>v(-a[0],a[1],a[2]); const R=this.R={pelvis:V3(J.pelvis),spine:V3(J.spine),chest:V3(J.chest),neck:V3(J.neck),head:V3(J.head)};
    for(const [s,F] of [['L',V3],['R',M]]) Object.assign(R,{['clav'+s]:F(J.clav),['uarm'+s]:F(J.sh),['farm'+s]:F(J.el),['hand'+s]:F(J.wr),['thigh'+s]:F(J.hip),['shin'+s]:F(J.kn),['foot'+s]:F(J.an),['toe'+s]:F(J.toe),['grip'+s]:F(J.hand),['fin'+s]:F([0,1,2].map(i=>J.wr[i]+(J.hand[i]-J.wr[i])*.86))});
    N.forEach(n=>this.b[n].position.copy(R[n])); this.root.updateMatrixWorld(true);
    this.mat=G.humanMat(look,!!lod); this.u=this.mat.userData.u; this.mesh=new T.SkinnedMesh(g,this.mat); this.mesh.castShadow=!!lod; this.mesh.receiveShadow=!lod; this.mesh.frustumCulled=false; this.root.add(this.mesh);
    const inv=bones.map(b=>new T.Matrix4().makeTranslation(-b.position.x,-b.position.y,-b.position.z)); this.sk=new T.Skeleton(bones,inv); this.mesh.bind(this.sk,new T.Matrix4());
    if(!lod){ // 影は軽量メッシュで落とす
      const m=new T.SkinnedMesh(G.bodyGeo((look.f?'f':'m')+1),new T.MeshBasicMaterial({colorWrite:false,depthWrite:false})); m.castShadow=true;m.frustumCulled=false;m.bind(this.sk,new T.Matrix4());this.root.add(m); }
    this.lodn=lod;
    // rest フレーム
    this.F={}; for(const s of ['L','R']){ const a=R['farm'+s].clone().sub(R['uarm'+s]), b=R['hand'+s].clone().sub(R['farm'+s]), c=R['shin'+s].clone().sub(R['thigh'+s]), d=R['foot'+s].clone().sub(R['shin'+s]);
      this.F['ua'+s]=a.length(); this.F['fa'+s]=b.length(); this.F['th'+s]=c.length(); this.F['sh'+s]=d.length();
      this.F['qua'+s]=frame(a,v(0,0,-1),new T.Quaternion()).clone().invert(); this.F['qfa'+s]=frame(b,v(0,0,-1),new T.Quaternion()).clone().invert(); this.F['qha'+s]=frame(R['grip'+s].clone().sub(R['hand'+s]),v(0,0,1),new T.Quaternion()).clone().invert();
      this.F['qth'+s]=frame(c,v(0,0,1),new T.Quaternion()).clone().invert(); this.F['qsh'+s]=frame(d,v(0,0,1),new T.Quaternion()).clone().invert(); }
    this.grip={L:v(),R:v()};
    if(look.f){ this.tail=G.makeTail(look.hair); this.root.add(this.tail); this.tv=v(); this.tp=null; }
  }
  // P: ポーズ（ローカル m, +z 前, L=+x）
  pose(P,dt){
    const b=this.b,R=this.R,F=this.F; const E=(a)=>Qe(a[0]||0,a[1]||0,a[2]||0);
    const pq=E(P.pel), sq=pq.clone().multiply(E(P.tor.map(a=>a*.45))), cq=sq.clone().multiply(E(P.tor.map(a=>a*.55)));
    b.pelvis.position.set(...P.hip); b.pelvis.quaternion.copy(pq);
    const off=(n,p,par,q)=>b[n].position.copy(R[n]).sub(R[p]).applyQuaternion(q).add(b[p].position);
    off('spine','pelvis',0,pq); b.spine.quaternion.copy(sq); off('chest','spine',0,sq); b.chest.quaternion.copy(cq);
    const nq=cq.clone().multiply(E(P.nk.map(a=>a*.45))), hq=nq.clone().multiply(E(P.nk.map(a=>a*.55))); off('neck','chest',0,cq); b.neck.quaternion.copy(nq); off('head','neck',0,nq); b.head.quaternion.copy(hq);
    for(let i=0;i<2;i++){ const s=i?'R':'L', sg=i?-1:1;
      // 肩甲帯: 手が高い/前にあるほど肩が動く
      off('clav'+s,'chest',0,cq); const sh0=R['uarm'+s].clone().sub(R.chest).applyQuaternion(cq).add(b.chest.position); const tg=v(...P.hand[i]);
      const l=tg.clone().sub(sh0).applyQuaternion(cq.clone().invert()).normalize(); const up=T.MathUtils.clamp((l.y+.25)*.42,-.03,.50), fw=T.MathUtils.clamp(l.z*.26,-.12,.26);
      const kq=cq.clone().multiply(Qe(0,-sg*fw,sg*up)); b['clav'+s].quaternion.copy(kq); off('uarm'+s,'clav'+s,0,kq); const S=b['uarm'+s].position;
      // 腕 IK（P.hand は握りの中心）
      const pol=P.elb?v(...P.elb[i]):v(sg*.5,-.4,-1).applyQuaternion(cq); const gl=R['grip'+s].distanceTo(R['hand'+s])*.80; let D=tg.clone().sub(S), dl=D.length(); const L1=F['ua'+s],L2=F['fa'+s]+gl; const mx=(L1+L2)*.9985; if(dl>mx){D.multiplyScalar(mx/dl);dl=mx;} const mn=Math.abs(L1-L2)+.09; if(dl<mn){ if(dl<1e-4)D.set(0,0,1); D.normalize().multiplyScalar(mn);dl=mn;}
      const u=D.clone().normalize(); const pp=pol.clone().addScaledVector(u,-pol.dot(u)); if(pp.lengthSq()<1e-6)pp.set(0,-1,0).addScaledVector(u,u.y); pp.normalize(); const a=(L1*L1-L2*L2+dl*dl)/(2*dl), h=Math.sqrt(Math.max(0,L1*L1-a*a));
      const el=S.clone().addScaledVector(u,a).addScaledVector(pp,h); const g=S.clone().add(D); const fd=g.clone().sub(el).normalize();
      b['uarm'+s].quaternion.copy(frame(el.clone().sub(S),pp,new T.Quaternion())).multiply(F['qua'+s]);
      b['farm'+s].position.copy(el); const th=P.thumb&&P.thumb[i]?v(...P.thumb[i]):null; let sec=pp.clone(); if(th){ const t=th.clone().addScaledVector(fd,-th.dot(fd)).normalize().negate(); sec.lerp(t,.55); if(sec.lengthSq()<.02)sec.copy(pp).cross(fd).multiplyScalar(sg); }
      b['farm'+s].quaternion.copy(frame(fd,sec,new T.Quaternion())).multiply(F['qfa'+s]); b['hand'+s].position.copy(el).addScaledVector(fd,F['fa'+s]);
      const wf=P.wrist?P.wrist[i]:0; const hd=fd.clone(); const ts=th||pp.clone().negate(); if(wf){ const ax=ts.clone().cross(fd).normalize(); hd.applyAxisAngle(ts.clone().normalize(),wf*sg); }
      b['hand'+s].quaternion.copy(frame(hd,ts,new T.Quaternion())).multiply(F['qha'+s]); this.grip[s].copy(g);
      { const hq2=b['hand'+s].quaternion,op=P.open||0; off('fin'+s,'hand'+s,0,hq2); if(!this.fx)this.fx={}; const ax=this.fx[s]||(this.fx[s]=R['grip'+s].clone().sub(R['hand'+s]).normalize().cross(v(0,0,1)).cross(R['grip'+s].clone().sub(R['hand'+s]).normalize()).normalize()); b['fin'+s].quaternion.copy(hq2).multiply(new T.Quaternion().setFromAxisAngle(ax,sg*op*1.25)); }
      // 脚 IK
      off('thigh'+s,'pelvis',0,pq); const Hp=b['thigh'+s].position, ft=P.foot[i]; const A=v(...ft.p); D=A.clone().sub(Hp); dl=D.length(); const l1=F['th'+s],l2=F['sh'+s]; const m2=(l1+l2)*.9985; if(dl>m2){D.multiplyScalar(m2/dl);dl=m2;}
      const uu=D.clone().normalize(), kp=P.knee?v(...P.knee[i]):v(sg*.16,0,1).applyQuaternion(Qe(0,P.pel[1]*.5,0)); const k2=kp.addScaledVector(uu,-kp.dot(uu)).normalize(); const aa=(l1*l1-l2*l2+dl*dl)/(2*dl), hh=Math.sqrt(Math.max(0,l1*l1-aa*aa)); const kn=Hp.clone().addScaledVector(uu,aa).addScaledVector(k2,hh); const an=Hp.clone().add(D);
      b['thigh'+s].quaternion.copy(frame(kn.clone().sub(Hp),k2,new T.Quaternion())).multiply(F['qth'+s]); b['shin'+s].position.copy(kn); b['shin'+s].quaternion.copy(frame(an.clone().sub(kn),k2,new T.Quaternion())).multiply(F['qsh'+s]);
      const fq=Qe(ft.pitch||0,(ft.yaw===undefined?sg*.10:ft.yaw),0); b['foot'+s].position.copy(an); b['foot'+s].quaternion.copy(fq); off('toe'+s,'foot'+s,0,fq); b['toe'+s].quaternion.copy(fq).multiply(Qe(-(ft.toe||0),0,0));
    }
    if(this.tail){ const h=v(0,1.752,-.135).sub(R.head).applyQuaternion(hq).add(b.head.position); this.tail.position.copy(h); const w=this.root.localToWorld(h.clone()); if(!this.tp)this.tp=w.clone(); const d=dt||.016; const vel=w.clone().sub(this.tp).divideScalar(Math.max(d,.004)); this.tp.copy(w); vel.applyQuaternion(this.root.getWorldQuaternion(new T.Quaternion()).invert());
      this.tt=this.tt||v(0,-1,-.25); this.tw=this.tw||v(); const want=v(0,-1,-.28).addScaledVector(vel,-.10).clampLength(0,2.2); this.tw.addScaledVector(want.sub(this.tt),d*90).multiplyScalar(Math.exp(-7*d)); this.tt.addScaledVector(this.tw,d); this.tail.quaternion.setFromUnitVectors(v(0,-1,0),this.tt.clone().normalize()); }
  }
  setFar(d){ if(!this.lodn)return; const n=d>6.5?2:1; if(n!==this.cur){this.cur=n;this.mesh.geometry=G.bodyGeo((this.look.f?'f':'m')+n);} this.mesh.castShadow=d<10.5; }
  dispose(){ this.mat.dispose(); this.sk.dispose&&this.sk.dispose(); }
}
G.makeTail=c=>{ const g=new T.SphereGeometry(1,14,12); const p=g.attributes.position; for(let i=0;i<p.count;i++){ const y=p.getY(i), t=(1-y)/2; const w=(.55+.75*Math.sin(Math.min(1,t*1.15)*Math.PI*.8))*(1-t*t*.45); p.setXYZ(i,p.getX(i)*.030*w,-t*.235+.006,p.getZ(i)*.027*w-.02*Math.sin(t*3)); } g.computeVertexNormals(); const m=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:.45})); m.castShadow=true; return m; };
G.Human=Human; G.v=v; G.Qe=Qe;
G.basePose=()=>({hip:[0,.975,0],pel:[0,0,0],tor:[0,0,0],nk:[0,0,0],hand:[[.27,.80,.06],[-.27,.80,.06]],elb:[[.45,-.2,-1],[-.45,-.2,-1]],foot:[{p:[.10,.088,-.02]},{p:[-.10,.088,-.02]}]});
})();
