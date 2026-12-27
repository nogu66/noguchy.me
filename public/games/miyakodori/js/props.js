// 模型を景色に置く: 今の名所、昔の場面、船と電車
import * as THREE from 'three';
import{uniforms,GLSL,ll,ground,rng,yOf,meters,clamp}from'./world.js';import{PALETTE}from'./terrain.js';import{TREE,planted}from'./trees.js';import{G,KIT,C,hall,pagoda,boat}from'./kit.js';
const vs=GLSL+/*glsl*/`
attribute vec3 color;attribute vec4 aE,aC;uniform vec4 uVis;uniform float uFree;varying vec3 vC,vN,vW;varying vec4 vE;varying float vL;
void main(){vC=color;vE=aE;vec3 w;vL=position.y;
  if(uFree>.5){w=(modelMatrix*vec4(position,1.)).xyz;vN=mat3(modelMatrix)*normal;}
  else{vec2 c=aC.xy;vec4 e=eraAt(ripple(c));float s=smoothstep(.45,1.,dot(e,uVis));s*=1.+.18*sin(s*3.1416);if(s<.02){gl_Position=vec4(2.,2.,2.,1.);return;}
    float h=max(metersAt(c),-3.);if(aC.z>.5)h=min(h,.4);h=boost(c,h);vN=normal;vec3 p=position;
    if(aC.z>1.5){float t=uTime*.6+aC.w*6.28;p.y+=.05*sin(t*1.7);p.x+=aC.w>.0?sin(t*.21)*1.6:0.;}
    w=vec3(c.x+p.x*s,yOf(h)+p.y*s,c.y+p.z*s);}
  vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
const fs=GLSL+PALETTE+/*glsl*/`
varying vec3 vC,vN,vW;varying vec4 vE;varying float vL;
void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;float nl=dot(N,normalize(vec3(uSun.x,.85,uSun.z)));
  vec3 c=vC*mix(vec3(.64,.69,.80),vec3(1.03),smoothstep(-.12,.34,nl));
  float px=length(fwidth(vW))*.7;float e=min(min(vE.x,vE.y),min(vE.z,vE.w));c=mix(c,INK,(1.-smoothstep(.008,.008+px*1.25,e))*.78*(1.-smoothstep(.25,.9,px)));
  c*=mix(.84,1.,smoothstep(0.,.5,vL));gl_FragColor=vec4(haze(c,vW),1.);}`;
export const propMat=(vis,free=0)=>new THREE.ShaderMaterial({uniforms:{...uniforms,uVis:{value:new THREE.Vector4(...vis)},uFree:{value:free}},vertexShader:vs,fragmentShader:fs,side:THREE.DoubleSide});
export function mesh(g,cs){const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.Float32BufferAttribute(g.p,3));b.setAttribute('normal',new THREE.Float32BufferAttribute(g.n,3));b.setAttribute('color',new THREE.Float32BufferAttribute(g.c,3));b.setAttribute('aE',new THREE.Float32BufferAttribute(g.e,4));if(cs)b.setAttribute('aC',new THREE.Float32BufferAttribute(cs,4));return b}
const cache={};const part=k=>cache[k]??=(()=>{const g=new G();if(!KIT[k])throw new Error('部品なし: '+k);KIT[k](g.at(0,0,0));return g})();
const WATER=new Set(['hibi','hobune','choki','niwatashi','ikada','daiba','hull','toro']),SWIM=new Set(['hobune','choki','niwatashi']);
// 場面 {i:[[部品,x,z,向き,倍率]…],l:[[種類,幅,[x,z…]]…]}
export function buildScene(sc,vis){
  const P=[],N=[],K=[],E=[],Cc=[],T=[];let t=0;
  for(const[k,x,z,r,s,y=0]of sc.i){if(LAND[k]||k==='clear')continue;if(TREE[k]){T.push(x,z,TREE[k][0],TREE[k][1]*s);continue}const g=part(k),n=g.p.length/3,c=Math.cos(r),q=Math.sin(r);const w=WATER.has(k)?(SWIM.has(k)?2:1):0,ph=w===2?((t++*.37)%1)+.01:0;
    for(let i=0;i<n;i++){const a=g.p[i*3]*s,b=g.p[i*3+1]*s,d=g.p[i*3+2]*s;P.push(a*c+d*q,b+y,-a*q+d*c);const u=g.n[i*3],v=g.n[i*3+2];N.push(u*c+v*q,g.n[i*3+1],-u*q+v*c);K.push(g.c[i*3],g.c[i*3+1],g.c[i*3+2]);for(let j=0;j<4;j++)E.push(k==='sarashi'||k==='akane'||k==='kaya'||k==='ashi'||k==='asa'?9:g.e[i*4+j]*s);Cc.push(x,z,w,ph)}}
  const grp=new THREE.Group();if(P.length){const m=new THREE.Mesh(mesh({p:P,n:N,c:K,e:E},Cc),propMat(vis));m.frustumCulled=false;grp.add(m)}
  if(T.length)grp.add(planted(T,vis));let ri=0;for(const l of sc.l||[]){const o=ribbon(...l,vis);if(o){o.position.y=.018*ri;o.renderOrder=2+ri++*.01;grp.add(o)}}
  return grp}
// 場面の物が占める所を塗った図。町家や木はここを避ける
const LAND={marsh:'#ff0',lagoon:'#fff',ta:'#0f0',tagold:'#0f0',tamizu:'#0f0',hatake:'#00f'};
const FREE=new Set([...Object.keys(TREE),...SWIM,'hibi','uma','umani','shirouma','umakaya','toro','ikada','shima','hito','hito2','hito3','hito4']);
export function sceneMask(sc,cx,cz,half=120){const n=512,c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d'),k=n/(half*2);g.fillStyle='#000';g.fillRect(0,0,n,n);g.translate(n/2,n/2);g.scale(k,k);g.translate(-cx,-cz);g.fillStyle=g.strokeStyle='#f00';g.lineCap='round';
  for(const[k,x,z,r,s]of sc.i){if(FREE.has(k))continue;if(k==='clear'){g.beginPath();g.ellipse(x,z,s,s*.8,-r,0,7);g.fill();continue}if(LAND[k]){g.globalCompositeOperation='lighter';g.fillStyle=LAND[k];g.beginPath();g.ellipse(x,z,k==='marsh'||k==='lagoon'?s:1.9*s,k==='marsh'||k==='lagoon'?s*.7:1.5*s,k==='marsh'||k==='lagoon'?-r:.4,0,7);g.fill();g.globalCompositeOperation='source-over';g.fillStyle='#f00';continue}const q=part(k);q.bb??=(()=>{let a=0,b=0;for(let i=0;i<q.p.length;i+=3){a=Math.max(a,Math.abs(q.p[i]));b=Math.max(b,Math.abs(q.p[i+2]))}return[a,b]})();const w=q.bb[0]*s+.55,d=q.bb[1]*s+.55;g.save();g.translate(x,z);g.rotate(-r);g.fillRect(-w,-d,w*2,d*2);g.restore()}
  for(const[kd,w,p]of sc.l||[]){if(kd==='mark'||kd==='edge')continue;g.lineWidth=w+1.3;g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()}
  const t=new THREE.CanvasTexture(c);t.flipY=false;t.colorSpace=THREE.NoColorSpace;t.generateMipmaps=false;t.minFilter=t.magFilter=THREE.LinearFilter;return t}
// 地面に沿う帯（川筋、街道、境）
const RC={river:[.30,.58,.68],road:[.93,.86,.70],mark:[.75,.25,.20],edge:[.20,.32,.50],rail:[.24,.24,.28]};
function ribbon(kind,w,pts,vis){
  const Q=[];for(let i=0;i<pts.length;i+=2)Q.push(new THREE.Vector3(pts[i],0,pts[i+1]));if(Q.length<2)return;const cv=new THREE.CatmullRomCurve3(Q,false,'centripetal'),L=cv.getLength(),n=Math.max(8,Math.round(L/2.2));const P=[],U=[],I=[];
  const S=cv.getSpacedPoints(n);let l=0;for(let i=0;i<=n;i++){const a=S[Math.max(0,i-1)],b=S[Math.min(n,i+1)],dx=b.x-a.x,dz=b.z-a.z,m=Math.hypot(dx,dz)||1;if(i)l+=S[i].distanceTo(S[i-1]);for(const s of[-1,1]){P.push(S[i].x-dz/m*w*.5*s,0,S[i].z+dx/m*w*.5*s);U.push(l,s*w*.5)}if(i<n){const k=i*2;I.push(k,k+1,k+2,k+1,k+3,k+2)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('aU',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);
  const m=new THREE.ShaderMaterial({uniforms:{...uniforms,uVis:{value:new THREE.Vector4(...vis)},uCol:{value:new THREE.Vector3(...RC[kind])},uW:{value:w*.5},uL:{value:l},uK:{value:{river:0,road:1,mark:2,edge:2,rail:3}[kind]}},side:THREE.DoubleSide,transparent:true,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-6,
    vertexShader:GLSL+`attribute vec2 aU;uniform vec4 uVis;varying vec2 vU;varying float vS;varying vec3 vW;void main(){vU=aU;vec2 p=position.xz;vS=smoothstep(.5,1.,dot(eraAt(ripple(p)),uVis));float h=boost(p,max(metersAt(p),-3.));vec3 w=vec3(p.x,yOf(h)+.10+modelMatrix[3].y,p.y);vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
    fragmentShader:GLSL+PALETTE+`uniform vec3 uCol;uniform float uW,uL,uK;varying vec2 vU;varying float vS;varying vec3 vW;void main(){float wob=(vnoise(vU.xx*.35)-.5)*uW*.5;float d=uW*(uK<.5?.66+.32*vnoise(vU.xx*.22+9.):.82)-abs(vU.y+wob*(uK<.5?1.:.3));float px=fwidth(vU.y);float a=smoothstep(-px,px,d);vec3 c=uCol;if(uK>.5&&uK<1.5&&inBox(vW.xz,bA,20.)>0.){vec3 w=texture(tA_water,uvOf(vW.xz,bA)).rgb;a*=smoothstep(.49,.52,dot(eraAt(1.),vec4(w,w.g)));}
      if(uK<1.5){c=mix(INK,c,smoothstep(.02,.05+px*1.4,d));if(uK<.5){float q=d/uW;vec3 rv=mix(W1,W2,smoothstep(.12,.75,q)*.55);rv=mix(rv,W2,smoothstep(.80,.96,sin(vU.x*1.1-uTime*1.6+vU.y*4.+vnoise(vU*vec2(.5,2.))*3.))*.45*smoothstep(.2,.5,q));c=mix(INK,rv,smoothstep(.02,.05+px*1.4,d));}}
      else if(uK<2.5){a*=smoothstep(.0,.06,fract(vU.x/2.6-uTime*.12)-.0)*step(fract(vU.x/2.6-uTime*.12),.66);}
      else{a*=.9;c=mix(c,vec3(.86,.80,.70),step(abs(vU.y),uW*.45)*step(.35,fract(vU.x*1.4)));}
      float end=smoothstep(0.,uK<.5?5.:1.5,min(vU.x,uL-vU.x));gl_FragColor=vec4(haze(c,vW),a*vS*end);}`});
  const o=new THREE.Mesh(g,m);o.frustumCulled=false;o.renderOrder=2;return o}
// --- 今の名所
function lattice(g,x,z,prof,n,cols,r=.05){for(let i=0;i<prof.length-1;i++){const[a,y]=prof[i],[b,Y]=prof[i+1],c=cols[i%cols.length];for(let j=0;j<n;j++){const t=(j+.5)/n*6.2832,u=(j+1.5)/n*6.2832;const A=[x+Math.cos(t)*a,y,z+Math.sin(t)*a],B=[x+Math.cos(u)*a,y,z+Math.sin(u)*a],D=[x+Math.cos(t)*b,Y,z+Math.sin(t)*b],E=[x+Math.cos(u)*b,Y,z+Math.sin(u)*b];g.pole(A,D,r,c);g.pole(A,E,r*.7,c);g.pole(B,D,r*.7,c);g.pole(D,E,r*.7,c)}}}
export function landmarks(scene){
  const g=new G(),Cc=[];const put=(la,lo,r,s,f,w=0)=>{const n0=g.p.length/3;f(g.at(0,0,0,r,s));const v=ll(la,lo);for(let i=n0;i<g.p.length/3;i++)Cc.push(v.x,v.y,w,0)};
  // 東京スカイツリー（634m。建物と同じ 1.25 倍）
  put(35.71006,139.8107,0,1.25,g=>{const pr=[];for(let i=0;i<=15;i++){const t=i/15;pr.push([3.4*Math.pow(1-t,1.25)+.95,t*34.5])}lattice(g,0,0,pr,9,[C.steel],.13);g.lathe(0,0,[[1.0,0],[.8,34]],10,[.80,.86,.88],false);
    g.lathe(0,0,[[1.0,33.8],[2.1,35.3],[2.1,36.6],[1.5,37.0]],20,[C.steel,C.glass,C.white]);g.lathe(0,0,[[.8,37],[.75,44.4]],10,[.80,.86,.88],false);lattice(g,0,0,[[1.1,37],[1.05,39],[1.0,41],[.95,43],[.9,44.6]],8,[C.steel],.09);g.lathe(0,0,[[.8,44.4],[1.5,45.2],[1.5,46.0],[.8,46.5]],18,[C.steel,C.glass,C.white]);g.lathe(0,0,[[.55,46.5],[.42,50],[.30,55],[.16,60],[.05,63.4]],8,[C.white,C.steel],false);g.box(3,0,3,9,3.2,4,C.white)});
  // 東京タワー（333m）
  put(35.65858,139.74543,.78,1.25,g=>{const pr=[[4.6,0],[3.5,3],[2.75,6],[2.15,9],[1.7,12]];lattice(g,0,0,pr,4,[C.red],.20);g.box(0,12,0,3.1,1.5,3.1,C.white,C.white);g.box(0,12.45,0,3.16,.5,3.16,C.glass);lattice(g,0,0,[[1.35,13.5],[1.12,16],[.92,18.5],[.74,21],[.60,23],[.52,25]],4,[C.red,C.white],.13);g.lathe(0,0,[[.95,22.3],[.95,23.2]],8,C.white);lattice(g,0,0,[[.38,25],[.28,28],[.14,31]],4,[C.white,C.red],.07);g.pole([0,31,0],[0,33.3,0],.05,C.red)});
  // 東京駅丸の内駅舎
  put(35.68118,139.76590,Math.PI/2+.33,1.15,g=>{g.box(0,0,0,33,1.7,2.6,C.brick,C.tile2);g.gable(0,1.7,0,33,2.6,.75,.1,C.tile2,C.brick);for(let i=-16;i<=16;i++)if(Math.abs(i)%2){g.box(i,.5,1.31,.36,.9,.03,C.white)}for(const x of[-10.5,10.5]){g.box(x,0,.2,4.2,2.3,3.4,C.brick);g.lathe(x,.2,[[1.9,2.3],[1.75,3.0],[1.15,3.8],[.35,4.1],[.3,4.6],[.02,5.2]],8,[C.tile2,C.tile2,C.tile2,C.copper,C.copper])}g.box(0,0,.2,4.0,2.4,3.2,C.brick);g.hip(0,2.4,.2,4,3.2,1.3,.1,C.tile2,.5)});
  // 国会議事堂
  put(35.67590,139.74496,Math.PI/2-.35,1.15,g=>{const s=[.90,.86,.78];g.box(0,0,0,20.6,2.1,5.2,s,C.stone);for(let i=-9;i<=9;i++)g.box(i*1.05,.3,2.62,.22,1.5,.05,C.stone2);g.box(0,0,.3,4.2,3.4,5.4,s);g.box(0,3.4,0,3.0,1.2,3.0,s);g.lathe(0,0,[[2.1,4.6],[1.75,5.1],[1.3,5.6],[.8,6.1],[.55,6.4]],4,[C.stone,C.stone2],true);g.pole([0,6.4,0],[0,6.9,0],.12,C.stone)});
  // 浅草寺 本堂・五重塔・雷門
  put(35.71476,139.79665,-.07,1.7,g=>hall(g,3.2,2.9,.8,1.9,C.red,C.tile2));put(35.71445,139.79560,-.07,1.75,g=>pagoda(g,5,1.05,.58,C.red,C.tile2));put(35.71382,139.79665,-.07,1.45,g=>hall(g,2.1,1.0,1.0,1.1,C.red,C.tile2));put(35.71108,139.79636,-.07,1.3,g=>{hall(g,1.3,.7,.55,.6,C.red,C.tile2);g.lathe(0,.1,[[.12,.16],[.17,.26],[.17,.44],[.12,.54]],10,C.red,true)});
  // 江戸城の名残: 富士見櫓・伏見櫓・大手門
  put(35.68480,139.75345,.4,1.25,g=>KIT.yagura(g));put(35.67985,139.75135,.2,1.1,g=>KIT.yagura(g));put(35.68555,139.76080,Math.PI/2,1.4,g=>KIT.gate(g));put(35.67745,139.75285,.1,1.3,g=>KIT.gate(g));
  // 日本武道館・東京ドーム・国立競技場・両国国技館
  put(35.69332,139.74982,.39,1.2,g=>{g.lathe(0,0,[[4.3,0],[4.3,1.7]],8,C.white,false);g.lathe(0,0,[[5.0,1.6],[3.2,2.6],[1.5,3.8],[.3,4.7]],8,C.copper,true);g.lathe(0,0,[[.25,4.6],[.32,4.9],[.02,5.4]],8,C.gold,false)});
  put(35.70563,139.75190,.2,1.2,g=>{g.lathe(0,0,[[10.4,0],[10.8,2.4]],26,C.white,false);g.lathe(0,0,[[10.8,2.4],[8.6,3.9],[5.4,5.0],[2.2,5.5],[.05,5.6]],26,[.955,.935,.875],false)});
  put(35.67785,139.71450,.0,1.15,g=>{const o=new THREE.Vector2();for(const[a,b,y,Y,c]of[[14.2,14.2,0,1.5,C.wood],[14.6,14.4,1.7,2.6,C.earth],[14.8,13.8,2.8,3.9,C.white],[13.8,8.4,3.9,4.2,[.93,.90,.82]]])g.lathe(0,0,[[a,y],[b,Y]],32,c,false,.82);g.lathe(0,0,[[8.6,.3],[13.6,3.6]],32,C.stone2,false,.82);g.lathe(0,0,[[.05,.32],[8.6,.33]],32,[.55,.66,.45],false,.82)});
  put(35.69690,139.79350,.1,1.2,g=>{g.box(0,0,0,9.6,1.6,9.6,C.white);g.hip(0,1.6,0,9.4,9.4,2.3,.5,C.copper,.12)});
  // 築地本願寺・増上寺・明治神宮・大鳥居・ニコライ堂
  put(35.66655,139.77215,2.25,1.2,g=>{g.box(0,0,0,8.4,1.5,3.6,C.stone,C.stone);g.box(0,0,.4,2.8,2.2,3.8,C.stone);g.lathe(0,.6,[[1.4,2.2],[1.35,2.9],[.95,3.7],[.02,4.3]],14,C.copper,false);for(const s of[-1,1]){g.box(s*3.6,1.5,.8,.8,.8,.8,C.stone);g.lathe(s*3.6,.8,[[.42,2.3],[.36,2.7],[.02,3.2]],8,C.copper,false)}});
  put(35.65740,139.74845,Math.PI/2,2.0,g=>hall(g,3.3,2.8,.8,1.7,C.wall,C.tile2));put(35.67635,139.69930,0,1.9,g=>hall(g,2.6,1.7,.55,1.2,C.wood,C.copper));put(35.67415,139.69975,0,1.9,g=>KIT.toriiwood(g));
  put(35.69800,139.76590,.1,1.35,g=>{g.box(0,0,0,2.6,1.5,2.2,C.white);g.lathe(0,0,[[.9,1.5],[.9,2.1],[.72,2.7],[.02,3.1]],12,[C.white,C.copper,C.copper],false);g.box(-1.4,0,0,.8,2.5,.8,C.white);g.lathe(-1.4,0,[[.4,2.5],[.02,3.4]],8,C.copper,false)});
  // 都庁第一本庁舎
  put(35.68958,139.69165,.13,1.25,g=>{const s=[.80,.80,.78];g.box(0,0,0,10.5,16,3.2,s,C.stone2);for(const x of[-3.6,3.6]){g.box(x,16,0,3.0,4.5,3.0,s,C.stone2);const q=g.at(x,20.5,0,.785);q.box(0,0,0,2.3,3.8,2.3,s,C.stone2)}});
  // レインボーブリッジ
  put(35.63660,139.76330,0,1,g=>{const a=ll(35.64130,139.75700),b=ll(35.63310,139.76900),c=ll(35.63660,139.76330);const A=[a.x-c.x,a.y-c.y],B=[b.x-c.x,b.y-c.y],P=t=>[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t],D=t=>5.4*Math.min(1,Math.sin(Math.PI*Math.min(Math.max(t,.0),1))*2.4+.12);const L=Math.hypot(B[0]-A[0],B[1]-A[1]),n=[-(B[1]-A[1])/L,(B[0]-A[0])/L],N=28,w=1.4;
    const at=(t,o,y)=>[P(t)[0]+n[0]*o,y,P(t)[1]+n[1]*o];for(let i=0;i<N;i++){const s=i/N,u=(i+1)/N;for(const o of[-w,w]){g.quad(at(s,o,D(s)-.5),at(u,o,D(u)-.5),at(u,o,D(u)+.15),at(s,o,D(s)+.15),C.white,'u')}g.quad(at(s,-w,D(s)),at(u,-w,D(u)),at(u,w,D(u)),at(s,w,D(s)),C.stone,'u')}
    for(const t of[.30,.70]){for(const o of[-w,w])g.pole(at(t,o,-.3),at(t,o,14.5),.32,C.white);g.pole(at(t,-w,14.2),at(t,w,14.2),.3,C.white);g.pole(at(t,-w,9.5),at(t,w,9.5),.22,C.white)}
    const cab=t=>t<.3?14.3-(14.3-D(0)-.2)*Math.pow((.3-t)/.3,1.25):t>.7?14.3-(14.3-D(1)-.2)*Math.pow((t-.7)/.3,1.25):6.3+8*Math.pow((t-.5)/.2,2);for(let i=0;i<40;i++){const s=i/40,u=(i+1)/40;for(const o of[-w,w]){g.pole(at(s,o,cab(s)),at(u,o,cab(u)),.09,C.white);if(i%2)g.pole(at(s,o,cab(s)),at(s,o,D(s)),.035,C.white)}}for(const t of[.05,.15,.85,.95])g.pole(at(t,0,-.3),at(t,0,D(t)),.4,C.stone)},1);
  // お台場の球体展望室
  put(35.62690,139.77460,.6,1.25,g=>{g.box(-3.6,0,0,3.2,12,4,C.steel);g.box(4.2,0,0,3,9.5,4,C.steel);for(const y of[2.5,5,7.5,10])g.box(.3,y,0,5.6,.5,1.6,C.white);g.lathe(.6,0,[[.05,7.2],[1.1,7.5],[1.6,8.8],[1.1,10.1],[.05,10.4]],14,C.silver,false)});
  // 多摩の名所: 高尾山薬王院、大國魂神社、国立駅旧駅舎、井の頭
  put(35.62560,139.24990,.3,1.5,g=>KIT.hallred(g));put(35.66750,139.47890,0,1.7,g=>KIT.hall(g));put(35.66880,139.47890,0,1.7,g=>KIT.toriiwood(g));put(35.69850,139.44620,0,1.2,g=>KIT.station(g));put(35.7017,139.0,0,0.01,g=>KIT.hyo(g));
  const m=new THREE.Mesh(mesh(g,Cc),propMat([1,0,0,0]));m.frustumCulled=false;scene.add(m);return m}
// --- 船と電車
export class Traffic{
  constructor(scene,rails){this.t=0;
    const car=new G();car.at(0,0,0).box(0,.25,0,2.05,.40,.34,[.93,.92,.88],[.78,.79,.78]);car.at(0,0,0).box(0,.36,0,2.08,.10,.36,[1,1,1]);const cg=mesh(car);const col={yamanote:[.50,.72,.30],chuo:[.88,.46,.20],yurikamome:[.30,.55,.72],sobu:[.92,.78,.28]};this.tr=[];
    for(const k in rails){const P=rails[k].p,n=P.length/2,N=k==='yamanote'?8:k==='yurikamome'?4:7,cars=k==='yurikamome'?4:9;const g=cg.clone();const c=g.attributes.color.array;for(let i=0;i<c.length;i+=3)if(c[i]===1){c[i]=col[k][0];c[i+1]=col[k][1];c[i+2]=col[k][2]}
      const m=new THREE.InstancedMesh(g,this.im(),N*cars);m.frustumCulled=false;scene.add(m);this.tr.push({P,n,N,cars,m,loop:rails[k].loop,h:k==='yurikamome'?1.5:.35,v:k==='yurikamome'?.10:.16,d:[]})}
    // 水上の船
    const R=(...a)=>a.map(([x,y])=>ll(x,y)),river=R([35.7265,139.8078],[35.7175,139.8060],[35.7118,139.8003],[35.7040,139.7940],[35.6985,139.7922],[35.6925,139.7898],[35.6865,139.7895],[35.6812,139.7905],[35.6745,139.7857],[35.6690,139.7800],[35.6620,139.7730],[35.6530,139.7680],[35.6440,139.7665],[35.6370,139.7700]),bay=R([35.6420,139.7690],[35.6250,139.7620],[35.6050,139.7660],[35.5950,139.7880],[35.6100,139.8200],[35.6280,139.8050],[35.6330,139.7850]);
    const b1=new G(),q=b1.at(0,0,0);boat(q,2.6,.9,C.white);q.box(-.1,.22,0,1.8,.34,.70,C.glass,C.white);q.box(-.5,.56,0,.7,.2,.5,C.white);const b2=new G(),y=b2.at(0,0,0);boat(y,2.2,.66,C.wood);y.box(-.1,.18,0,1.6,.26,.5,C.wall);y.gable(-.1,.44,0,1.7,.56,.2,.08,C.tile2,C.wall);for(let i=0;i<6;i++)y.box(-.8+i*.28,.34,.31,.07,.09,.05,C.red);
    for(const b of[q,y])for(const s of[-1,1])for(let i=0;i<5;i++){const a=-1.0-i*.9,o=.35+i*.30;b.quad([a,.03,s*o],[a-.7,.03,s*(o+.24)],[a-.7,.03,s*(o+.24)+s*.07],[a,.03,s*o+s*.09],[.93,.95,.90],'uv')}
    this.bo=[];const mk=(g,path,t,v)=>{const m=new THREE.Mesh(mesh(g),propMat([1,0,0,0],1));m.frustumCulled=false;scene.add(m);this.bo.push({m,c:new THREE.CatmullRomCurve3(path.map(p=>new THREE.Vector3(p.x,0,p.y))),t,v})};
    for(let i=0;i<5;i++)mk(i%2?b2:b1,river,i/5,.0052*(i%2?-.7:1));for(let i=0;i<5;i++)mk(i%2?b2:b1,bay,i/5,.0036*(i%2?-1:1));
    this.a=new THREE.Vector3();this.b=new THREE.Vector3();this.o=new THREE.Object3D()}
  im(){return new THREE.ShaderMaterial({uniforms:{...uniforms},side:THREE.DoubleSide,vertexShader:GLSL+`attribute vec3 color;attribute vec4 aE;varying vec3 vC,vN,vW;varying vec4 vE;varying float vL;void main(){vC=color;vE=aE;vL=1.;vec4 w=instanceMatrix*vec4(position,1.);vec2 c=instanceMatrix[3].xz;float s=smoothstep(.6,1.,eraAt(ripple(c)).x);if(s<.05){gl_Position=vec4(2.,2.,2.,1.);return;}vN=mat3(instanceMatrix)*normal;w.y+=yOf(boost(c,max(metersAt(c),-3.)));vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:fs})}
  update(dt,cam,now){this.t+=dt;const o=this.o;
    for(const r of this.tr){for(let i=0;i<r.N;i++){const dir=i%2?-1:1;for(let c=0;c<r.cars;c++){let u=(i/r.N*r.n+dir*this.t*r.v*6-dir*c*.355);u=((u%(r.n-1))+(r.n-1))%(r.n-1);const k=Math.floor(u),f=u-k,x=r.P[k*2],z=r.P[k*2+1],X=r.P[k*2+2],Z=r.P[k*2+3],l=Math.hypot(X-x,Z-z)||1;const s=dir*.28;o.position.set(x+(X-x)*f-(Z-z)/l*s,r.h,z+(Z-z)*f+(X-x)/l*s);o.rotation.set(0,-Math.atan2(Z-z,X-x),0);o.updateMatrix();r.m.setMatrixAt(i*r.cars+c,o.matrix)}}r.m.instanceMatrix.needsUpdate=true}
    for(const b of this.bo){b.t=((b.t+dt*b.v)%1+1)%1;const tt=.02+.96*(.5-.5*Math.cos(b.t*Math.PI*2));const back=(b.t>.5?-1:1)*Math.sign(b.v);b.c.getPointAt(tt,this.a);b.c.getTangentAt(tt,this.b).multiplyScalar(back);b.m.position.copy(this.a);b.m.position.y=yOf(.2)+.04*Math.sin(this.t*1.3+b.t*50);b.m.position.x+=-this.b.z*1.6;b.m.position.z+=this.b.x*1.6;b.m.rotation.set(0,Math.atan2(-this.b.z,this.b.x),0);b.m.visible=now>.5&&this.a.distanceTo(cam.position)<900}
  }
}
