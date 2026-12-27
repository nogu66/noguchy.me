// 地形: CDLOD の四分木 + 錦絵の摺り色
import * as THREE from 'three';
import{uniforms,GLSL,meters,yOf,BOX,U}from'./world.js';
export const PALETTE=/*glsl*/`
const vec3 INK=vec3(.165,.165,.205),CREAM=vec3(.945,.895,.775),TOWN=vec3(.922,.862,.735),
 G1=vec3(.780,.800,.600),G2=vec3(.545,.655,.480),G3=vec3(.285,.440,.390),PAD=vec3(.858,.838,.590),
 W1=vec3(.730,.845,.810),W2=vec3(.420,.655,.735),W3=vec3(.120,.320,.535),W4=vec3(.070,.225,.415),SHADE=vec3(.46,.52,.62);
uniform vec3 uHz,uHz2,uSun;uniform float uTree,uReach;uniform sampler2D tP;uniform vec4 uPatch; // 地平の色（北側・日の側）
vec3 hazeCol(vec3 v){float s=pow(max(dot(normalize(vec3(v.x,0.,v.z)),normalize(vec3(uSun.x,0.,uSun.z))),0.),2.5);return mix(uHz,uHz2,s);}
float hazeAmt(vec3 w){vec3 v=w-uCam;float d=length(v.xz);
  float base=1.-exp(-pow(d/uFog.y,1.6));
  float low=exp(-max(w.y,0.)/26.)*(1.-exp(-pow(d/(uFog.y*.42),2.)));
  return clamp(max(base,low*.86),0.,1.);}
vec3 haze(vec3 c,vec3 w){vec3 v=w-uCam;float a=hazeAmt(w);
  vec3 h=hazeCol(v);float dd=length(v.xz);h=mix(h,vec3(.535,.655,.715),smoothstep(25.,330.,w.y)*smoothstep(1500.,5200.,dd)*.74);c=mix(c,mix(vec3(dot(c,vec3(.3,.55,.15))),h,.55)*vec3(.93,.99,1.05),a*.35*(1.-a));return mix(c,h,a);}
`;
const vert=GLSL+/*glsl*/`
attribute vec4 aN; // x,z,大きさ,段
uniform float uMorph;varying vec3 vW;varying float vH;
void main(){
  vec2 g=position.xz;float s=aN.z;vec2 p=aN.xy+g*s;
  float r=s*uMorph;float d=distance(vec3(p.x,0.,p.y),vec3(uCam.x,uCam.y*.0,uCam.z));
  float m=clamp((d/r-.72)/.26,0.,1.);
  vec2 q=fract(g*GRID*.5)*2./GRID;p-=q*s*m;
  float h=metersAt(p);
  float a=inBox(p,bA,120.);
  if(a>0.){vec4 e=eraAt(ripple(p));if(e.x<.999){vec3 w=texture(tA_water,uvOf(p,bA)).rgb;float o=dot(vec3(w.g,w.b,w.b),e.yzw)/max(1.-e.x,.001);
    h=mix(h,h<7.?min(h,mix(h,.4,smoothstep(.52,.44,o))):h-1.2*smoothstep(.52,.46,o),(1.-e.x)*a);}}
  h=max(h,-3.);h=boost(p,h);{float fd=distance(p,vec2(-9167.,3398.));h*=1.+.75*(1.-smoothstep(900.,2000.,fd));}
  vH=h;vec3 w=vec3(p.x,yOf(h),p.y);vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`;
const frag=GLSL+PALETTE+/*glsl*/`
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
// 不揃いな小区画。x=縁までの距離 y=区画の乱数 z=畝の向きの座標 w=道
vec4 plots(vec2 p,float S,vec2 sz,float sd){
  p+=vec2(vnoise(p*.10+sd)-.5,vnoise(p*.10+sd+9.)-.5)*3.2;
  vec2 g=p/S;vec2 i=floor(g),f=fract(g);float path=min(min(f.x,1.-f.x),min(f.y,1.-f.y))*S;
  vec2 q=rot(hash(i+sd)*1.3-.65)*(p-(i+.5)*S);float row=floor(q.y/sz.y);float w=sz.x*(.7+.75*hash(vec2(row,i.x+i.y*7.+sd)));float o=hash(vec2(row+3.,i.x*3.+i.y))*w;
  float cx=floor((q.x+o)/w);vec2 u=vec2((q.x+o)/w-cx,q.y/sz.y-row);float e=min(min(u.x,1.-u.x)*w,min(u.y,1.-u.y)*sz.y);
  return vec4(min(e,path-.25),hash(vec2(cx,row)+i*13.+sd),q.y,path);}
varying vec3 vW;varying float vH;
float line(float d,float w,float px){return 1.-smoothstep(w-px*.6,w+px*.6,abs(d));}
// 波の筆: 広重の海にならい、細く短い墨の弧を二筋ずつ。画面上の密度が一定になるよう段を替える
float stroke(vec2 p,float t){
  vec2 i=floor(p),f=fract(p)-.5;float h=hash(i),h2=hash(i+7.7),h3=hash(i+3.1);
  if(h<.50)return 0.;f+=vec2(h2-.5,h3-.5)*vec2(.34,.55);
  float life=smoothstep(-.1,.8,sin(6.283*(h*3.+t*(.045+.04*h2))));
  float L=.15+.15*h2,r=0.;float px=fwidth(p.y)*.8+1e-4;
  for(int n=0;n<2;n++){float m=float(n);vec2 q=f-vec2(m*L*.55,m*.115);float x=q.x/(L*(1.-.3*m));
    float y=q.y-.060*(1.-x*x)+.028*x;float th=.0135*(1.-x*x);r=max(r,(1.-smoothstep(th-px*.5,th+px*.7,abs(y)))*step(abs(x),1.)*min(1.,.0135/px*1.6));}
  return r*life;}
// 一つ一つの波は「へ」の字。位置は海に固定し、向きだけ見る人に合わせて水平に保つ
float he(vec2 p,float k,float m){vec2 q=p/k,i=floor(q),f=q-i-.5;float h=hash(i+3.),h2=hash(i+7.7),h3=hash(i+3.1);float cl=smoothstep(.42,.60,vnoise(i*.17+5.));if(h>cl*m)return 0.;
  f-=(vec2(h2,h3)-.5)*.42;vec2 r=normalize(vec2(viewMatrix[0].x,viewMatrix[2].x));float a=(h3-.5)*.24;r=vec2(r.x*cos(a)-r.y*sin(a),r.x*sin(a)+r.y*cos(a));vec2 u=vec2(dot(f,r),dot(f,vec2(-r.y,r.x)));
  float L=.17+.13*h2,x=u.x/L;float y=u.y-(x<.25?-(x-.25)*(x-.25)*.05:-(x-.25)*(x-.25)*.16)*-1.2;float w=.020*(1.-x*x)+.003;float px=fwidth(u.y);return(1.-smoothstep(w-px*.5,w+px*.7,abs(y)))*step(abs(x),1.)*min(1.,w*2.2/px);}
float waves(vec2 p,float d,float m){float l=log2(max(d,16.)*.075);float i=floor(l),f=smoothstep(.2,.8,l-i),k=exp2(i);p.x+=uTime*.12;return he(p,k*1.15,m)*(1.-f)+he(p+31.,k*2.3,m)*f;}
// 森の点苔
float dabs(vec2 p,float d){
  float l=log2(max(d,16.)*.10);float i=floor(l),f=l-i;float r=0.;
  for(int n=0;n<2;n++){float k=exp2(-i-float(n))*1.5;vec2 q=p*k+float(n)*5.3+i*1.7;q.y+=.5*step(1.,mod(q.x,2.));vec2 c=floor(q),g=fract(q)-.5;float h=hash(c);
    g+=vec2(h-.5,hash(c+9.)-.5)*.42;float e=length(g*vec2(1.,1.25));float px=fwidth(q.x)+.02;
    float b=smoothstep(.36+px,.36-px,e)*(.55+.45*smoothstep(-.25,.25,g.y-g.x*.4));
    r+=b*(n==0?1.-f:f);}
  return r;}
// 遠くの町並み: 屋根の寄せ木。画面上の細かさを保つよう段を替える
vec3 townCol(vec3 q,float cv,float tp){vec3 t=mix(mix(vec3(.330,.345,.420),vec3(.690,.700,.735),smoothstep(.2,.66,q.r)),vec3(.945,.905,.820),smoothstep(.66,.97,q.r));
  t=mix(t,mix(vec3(.170,.260,.420),mix(vec3(.420,.550,.710),vec3(.720,.800,.860),q.b),smoothstep(.2,.55,q.r)),smoothstep(tp+.08,tp-.08,q.g));
  return mix(t,vec3(.930,.885,.775),smoothstep(cv-.10,cv+.10,q.b));}
vec3 cityTex(vec2 p,float d,vec2 gx,vec2 gy,float cv,float ht){float l=log2(max(d,260.)*.0030);float i=floor(l),f=smoothstep(.25,.75,l-i);float k=exp2(-i)/115.;float tp=smoothstep(.22,.55,ht)*.85-.08;cv=.22+cv*.95;
  mat2 R=mat2(.819,.574,-.574,.819);vec3 a=textureGrad(tTown,p*k,gx*k,gy*k).rgb,b=textureGrad(tTown,R*p*k*.5+.37,R*gx*k*.5,R*gy*k*.5).rgb;return mix(townCol(a,cv,tp),townCol(b,cv,tp),f);}
void main(){
  vec2 p=vW.xz;vec3 V=vW-uCam;float dist=length(V);float px=max(length(dFdx(p)),length(dFdy(p)));float pxm=px*10.;
  float a=inBox(p,bA,120.),b=inBox(p,bB,250.);
  vec2 ua=uvOf(p,bA),ub=uvOf(p,bB),uc=uvOf(p,bC);vec2 ax=dFdx(ua),ay=dFdy(ua),bx=dFdx(ub),by=dFdy(ub),cx=dFdx(uc),cy=dFdy(uc);
  float k=ripple(p);vec4 era=eraAt(k);
  vec3 wide=vec3(200.);vec3 w=vec3(200.);vec3 ln=vec3(200.,200.,0.);vec2 sh=vec2(.7,.5);vec2 old=vec2(0.);
  if(a<1.){
    if(b<1.){vec2 c=textureGrad(tC_c,uc,cx,cy).rg;w=vec3((c.r*2.-1.)*2000.);sh=vec2(textureGrad(tC_s,uc,cx,cy).r,c.g);ln.z=smoothstep(60.,240.,vH);}
    if(b>0.){vec3 wb=(textureGrad(tB_water,ub,bx,by).rgb*2.-1.)*200.;vec3 l=textureGrad(tB_line,ub,bx,by).rgb;l.xy=(l.xy*2.-1.)*100.;
      vec2 s=textureGrad(tB_shade,ub,bx,by).rg;vec2 o=textureGrad(tB_old,ub,bx,by).rg;w=mix(w,wb,b);wide=mix(w,wb,b);ln=mix(ln,l,b);sh=mix(sh,s,b);old=o*b;}
  }
  if(a>0.){vec3 wa=(textureGrad(tA_water,ua,ax,ay).rgb*2.-1.)*80.;vec3 l=textureGrad(tA_line,ua,ax,ay).rgb;l.xy=(l.xy*2.-1.)*40.;
    vec2 s=textureGrad(tA_shade,ua,ax,ay).rg;vec2 o=textureGrad(tA_old,ua,ax,ay).rg;w=mix(w,wa,a);ln=mix(ln,l,a);sh=mix(sh,s,a);old=mix(old,o,a);}
  float pt=0.,rw=.6;
  if(uPatch.w>0.){vec2 q=(p-uPatch.xy)/(uPatch.z*2.)+.5;vec2 qx=dFdx(q),qy=dFdy(q);vec2 m=min(q,1.-q);pt=clamp(min(m.x,m.y)*18.,0.,1.)*uPatch.w;
    if(pt>0.){vec3 t=textureGrad(tP,q,qx,qy).rgb*2.-1.;ln.x=mix(ln.x,t.r*20.,pt);ln.y=mix(ln.y,t.g*20.,pt);w.x=mix(w.x,t.b*60.*(t.b<-.9?1.4:1.),smoothstep(0.,.5,pt)*(w.x<-70.?0.:1.));}}
  float jom=min((vH-4.2-1.6*(vnoise(p*.05)-.5))*26.,w.g+0.);if(vH>12.)jom=w.g;
  float now=era.x;float wd=dot(era,vec4(w,jom));
  // --- 陸
  float grn=ln.z,mount=smoothstep(110.,260.,vH);
  float nz=fbm(p*.02),nf=vnoise(p*.35);
  vec3 cNow=mix(TOWN,CREAM,.35*nz);
  cNow=mix(cNow,G1,smoothstep(.12,.36,grn));cNow=mix(cNow,G2,smoothstep(.36,.62,grn));
  float oz=1.-now,mr=0.,oldF=0.,pad=0.,town=0.;vec3 cOld=vec3(0.);
  if(oz>0.){
  oldF=oldWood(p,sh.g,mount);      // 昔の雑木林
  cOld=mix(vec3(.875,.840,.660),G1,.40+.35*nz);
  {{float gb=smoothstep(.42,.72,vnoise(p*.021+7.)*.6+vnoise(p*.063+3.)*.4);cOld=mix(cOld,mix(G1,G2,.62),gb*.34);float gy=smoothstep(.55,.78,vnoise(p*.034+81.));cOld=mix(cOld,vec3(.865,.790,.560),gy*.30);} // 原の濃淡
  float gr=dabs(p*1.9+11.,dist*.8);cOld=mix(cOld,mix(G1,G2,.55),gr*.10*smoothstep(.35,.6,vnoise(p*.05+3.)));float gz=1.-smoothstep(.12,.34,px);if(gz>0.){gz*=smoothstep(.44,.66,vnoise(p*.11+40.))*1.35;float gs=max(stroke(p.yx*vec2(.62,.80)+3.,40.),stroke(p.yx*vec2(.55,.7)+vec2(9.3,4.1),90.));cOld=mix(cOld,mix(G2,G3,.5),gs*gz*.62);}}
  vec3 plq=plan(p);
  pad=smoothstep(.30,.42,old.x*1.3+.12*(nf-.5));mr=smoothstep(.35,.6,min(plq.r,plq.g)+.35*(vnoise(p*.16)-.5)*min(plq.r,plq.g));pad=max(pad,smoothstep(.40,.60,plq.g+.25*(nf-.5)*plq.g))*(1.-mr);town=smoothstep(.25,.7,old.y);float twn=town*(era.y+era.z*.10)/max(oz,.001);
  float cst=castle(p);twn*=1.-cst;cOld=mix(cOld,G1,cst);float farm=smoothstep(.50,.53,villageN(p))*(1.-pad)*(1.-twn)*(1.-mount)*(1.-oldF);farm=max(farm,smoothstep(.45,.55,plq.b)*(1.-pad))*(1.-mr);
  if(pad>.01){vec4 q=plots(p,34.,vec2(2.7,1.55),1.);float h=q.y;vec3 t=mix(vec3(.800,.800,.530),vec3(.690,.750,.480),smoothstep(.2,.8,h));t=mix(t,vec3(.885,.800,.500),step(.80,h));t=mix(t,vec3(.660,.800,.770),step(h,.17));
    float z=1.-smoothstep(.35,1.6,px);t=mix(mix(vec3(.775,.785,.545),t,.35),t,z);t=mix(t,mix(G2,G3,.35),(1.-smoothstep(.05,.05+px*1.3,q.x))*.85*z);t=mix(t,CREAM,(1.-smoothstep(.2,.2+px,q.w))*z);cOld=mix(cOld,t,pad);}
  if(farm>.01){vec4 q=plots(p,27.,vec2(4.4,2.5),5.);float h=q.y;vec3 t=h<.22?vec3(.795,.700,.530):h<.45?vec3(.640,.700,.455):h<.62?vec3(.870,.800,.560):h<.8?vec3(.560,.650,.455):vec3(.845,.830,.655);
    float z=1.-smoothstep(.5,2.2,px),z2=1.-smoothstep(.06,.22,px);float fw=abs(fract(q.z/.46)-.5);t=mix(t,t*vec3(.80,.86,.80),(1.-smoothstep(.13,.20,fw))*z2*.8*step(h,.8));t=mix(vec3(.760,.755,.560),t,.45+.55*z);t=mix(t,mix(G2,INK,.25),(1.-smoothstep(.04,.04+px*1.3,q.x))*.50*z);t=mix(t,CREAM,(1.-smoothstep(.26,.26+px,q.w))*z);cOld=mix(cOld,t,farm);}
  cOld=mix(cOld,G2,oldF*(1.-pad)*(1.-smoothstep(.2,.8,max(plq.r,plq.b))));
  if(mr>.01){float n=fbm(p*.13+vec2(7.,3.));n+=.30*min(plq.b,1.)*smoothstep(.55,.95,min(plq.r,plq.g));float wl=smoothstep(.470,.478+px*.02,n);vec3 t=mix(vec3(.735,.765,.520),vec3(.560,.665,.435),dabs(p*2.6+3.,dist*.7)*.8);
    vec3 wt=mix(W1,W2,smoothstep(.49,.66,n)*.80);t=mix(t,wt,wl);t=mix(t,INK,(1.-smoothstep(.0,.004+px*.022,abs(n-.474)))*.60*(1.-smoothstep(.4,1.4,px)));cOld=mix(cOld,t,mr);}
  cOld=mix(cOld,mix(mix(TOWN,G1,buke(p,vH)*.42),vec3(.86,.80,.68),.3),twn);
  }
  vec3 c=mix(cOld,cNow,now);
  float wood=mix(oldF*(1.-max(pad,mr))*(1.-town*(era.y+.1*era.z)),smoothstep(.45,.8,grn),now);wood=max(wood,mount*(1.-pad));
  // 山: 尾根は濃く、谷は霧で白む
  if(mount>.01){float rdg=smoothstep(.42,.62,sh.g);c=mix(c,mix(G3,vec3(.20,.36,.40),.5),mount*.55*rdg);}
  float hi=smoothstep(1750.,2350.,vH);
  float db=wood>.01?dabs(p,dist):0.;float fd=smoothstep(uTree*.55,uTree,dist);
  if(mount>.01){float d2=dabs(p*1.7+5.,dist*.42);db=mix(db,.30+.70*d2,mount);fd=mix(fd,1.,mount*.85);}c=mix(c,mix(mix(G2,G3,.42),mix(G2,G3,.25+.62*db),fd),wood*.92*(1.-hi));
  float city=now*(1.-smoothstep(.10,.30,grn))*(1.-mount)*smoothstep(uReach*.24,uReach*.80,length(vec2(length(V.xz),uCam.y*.8)));
  vec2 gdx=dFdx(p)*.6,gdy=dFdy(p)*.6;
  if(city>.01){ // 実際の建て込み具合と高さで、区画ごとに屋根・高い建物・地の色を配る
    float cv=.42,ht=.18;if(b>0.){cv=mix(cv,textureGrad(tB_shade,ub,bx,by).b,b);ht=mix(ht,textureGrad(tB_old,ub,bx,by).b,b);}
    c=mix(c,cityTex(p,dist,gdx,gdy,cv,ht)*mix(.95,1.03,vnoise(p*.02)),city*.94);}
  // 街道（今の大通り・線路）
  float rf=now*(1.-smoothstep(28.,75.,pxm))*(1.-grn*.6);
  float rd=1.-smoothstep(-pxm*.6,pxm*.6,ln.x);c=mix(c,vec3(.972,.940,.850),rd*rf*.95);
  float re=line(ln.x,.6+pxm*.35,pxm);c=mix(c,INK,re*rf*.30*(1.-smoothstep(7.,22.,pxm)));
  float rl=1.-smoothstep(-pxm*.5,pxm*.8,ln.y);{float tr=abs(fract(ln.y/5.2)-.5);float z=1.-smoothstep(1.2,3.6,pxm);vec3 bed=mix(vec3(.640,.605,.585),mix(vec3(.800,.755,.680),vec3(.30,.29,.33),1.-smoothstep(.13,.20+pxm*.12,tr)),z);c=mix(c,bed,rl*now*.95*(1.-smoothstep(24.,70.,pxm)));c=mix(c,INK,line(ln.y,.5+pxm*.3,pxm)*now*.5*(1.-smoothstep(6.,20.,pxm)));}
  // 陰影は色版を重ねるように段で
  float hs=sh.r;float sd=smoothstep(.66,.56,hs)*.42+smoothstep(.56,.40,hs)*.40;float val=smoothstep(.47,.26,sh.g);
  c=mix(c,c*mix(SHADE*1.35,vec3(.70,.80,.80),oz),clamp((sd*(1.-.35*oz)+val*.30),0.,.80));c=mix(c,CREAM,smoothstep(.76,.90,hs)*.32);
  if(hi>0.){float sn=smoothstep(.25,.55,hi+.35*(nf-.5)+.25*(sh.g-.5));c=mix(c,mix(vec3(.60,.70,.80),vec3(.985,.965,.915),smoothstep(.52,.70,hs)),sn);}
  float mst=mount*smoothstep(.44,.27,sh.g)*smoothstep(60.,260.,dist)*(1.-hi);c=mix(c,vec3(.800,.860,.815),mst*.62);
  // --- 水
  float aw=smoothstep(max(pxm*.6,.8),-max(pxm*.6,.8),wd);
  if(aw>0.){
    // 岸は淡く、中ほどは浅葱、沖は藍。三段の平摺りにし、むらは付けない
    float dp=-wd,wdp=max(dp,-dot(era,vec4(wide,wide.g>jom?jom:wide.g))+0.);if(jom<0.&&era.w>.5)wdp=dp;float sw=6.*(vnoise(p*.03)-.5);
    vec3 s=mix(W1,W2,smoothstep(3.,46.,dp+sw));s=mix(s,W3,smoothstep(62.,190.,wdp+sw*3.)*.86);
    // 岸に沿う水紋は、広い水面だけに。細い川では閉じた輪になるので描かない
    float aw2=a>0.?dot(era,vec4(textureLod(tA_water,ua,4.).rgb,.5))*-160.+80.:80.;float wdq=smoothstep(4.,16.,aw2);
    float e1=line(dp-10.,.45+pxm*.22,pxm)*smoothstep(.30,.42,vnoise(p*.09+uTime*.05))+.6*line(dp-19.,.38+pxm*.18,pxm)*smoothstep(.42,.54,vnoise(p*.07+9.));
    s=mix(s,W3,e1*.42*wdq*(1.-smoothstep(4.,12.,pxm)));
    float gz=clamp(-normalize(V).y,0.,1.);s=mix(s,vec3(.80,.87,.83),(1.-smoothstep(.015,.13,gz))*.50);
    float wv=waves(p,dist,mix(.75,.10,smoothstep(70.,190.,wdp)))*smoothstep(9.,22.,dp);s=mix(s,mix(INK,W4,.35),wv*.80*(1.-smoothstep(1200.,3200.,dist)));
    s*=.985+.03*vnoise(gl_FragCoord.xy*vec2(.006,.42)); // 版木の目
    s=mix(s,W4,(1.-smoothstep(.0,.20,gl_FragCoord.y/uRes.y))*.72*smoothstep(20.,60.,dp)); // 手前の一文字ぼかし
    float br=max(1.-smoothstep(-pxm*.6,pxm*.6,ln.x),1.-smoothstep(-pxm*.6,pxm*.6,ln.y-1.))*now*(1.-smoothstep(28.,75.,pxm));
    float bs=(1.-smoothstep(0.,5.+pxm,max(min(ln.x,ln.y),0.)))*now*(1.-smoothstep(18.,40.,pxm));s=mix(s,W4,bs*.45);
    c=mix(c,s,aw*(1.-br));
  }
  float gw=max(fwidth(wd),1e-3),lw=mix(1.25,.55,smoothstep(120.,900.,dist))*uRes.z;float sl=1.-smoothstep(lw-.6,lw+.6,abs(wd)/gw);c=mix(c,mix(INK,mix(W3,W4,.6),smoothstep(95.,420.,dist)),sl*mix(.80,.36,smoothstep(110.,600.,dist))*(1.-smoothstep(16.,60.,pxm)));
  // 波紋の縁に金泥
  float rr=k*(1.-k)*4.;c=mix(c,vec3(.93,.76,.42),rr*.85*step(length(uFrom-uTo),9.)*step(.01,length(uFrom-uTo)));
  // 選んだ土地の輪
  if(uFocus.w>0.){float d=distance(p,uFocus.xy);float e=line(d-uFocus.z,.32+px*.5,px);c=mix(c,vec3(.80,.25,.20),e*uFocus.w*.9);}
  c*=.972+.056*vnoise(p*1.7+nz*3.)+.02*(vnoise(vec2(p.x*.12,p.y*2.6))-.5); // 木目とむら
  vec3 hc=haze(c,vW);if(dist>5000.&&vH>3000.){float sl_=vH+1500.*(vnoise(vec2(atan(p.x+9177.,p.y-3410.)*9.,vH*.0004))-.5);hc=mix(hc,vec3(.975,.955,.905),smoothstep(4300.,4420.,sl_)*.92);}
  gl_FragColor=vec4(hc,mix(1.,smoothstep(35.,110.,vH),smoothstep(1200.,2000.,dist)));
}`;
const GRID=32,LEAF=50,LV=9;
export class Terrain{
  constructor(){
    const n=GRID,pos=new Float32Array((n+1)**2*3),ix=[];
    for(let j=0,k=0;j<=n;j++)for(let i=0;i<=n;i++,k+=3){pos[k]=i/n;pos[k+2]=j/n}
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+1,c=a+n+1,d=c+1;if((i+j)&1)ix.push(a,c,b,b,c,d);else ix.push(a,c,d,a,d,b)}
    const g=this.g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setIndex(ix);
    this.max=900;this.arr=new Float32Array(this.max*4);this.at=new THREE.InstancedBufferAttribute(this.arr,4).setUsage(THREE.DynamicDrawUsage);g.setAttribute('aN',this.at);
    this.mat=new THREE.ShaderMaterial({uniforms:{...uniforms,uMorph:{value:2.6}},vertexShader:vert.replaceAll('GRID',n+'.'),fragmentShader:frag});
    this.mesh=new THREE.Mesh(g,this.mat);this.mesh.frustumCulled=false;this.mesh.renderOrder=1;this.box=new THREE.Box3();this.fr=new THREE.Frustum();this.m=new THREE.Matrix4();
  }
  update(cam,q=2.6){
    this.mat.uniforms.uMorph.value=q;this.fr.setFromProjectionMatrix(this.m.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
    const S=LEAF*2**LV,cx=cam.position.x,cz=cam.position.z;let n=0;
    const rec=(x,z,s,l)=>{
      this.box.min.set(x,-3,z);this.box.max.set(x+s,s>800?620:s>200?420:320,z+s);if(!this.fr.intersectsBox(this.box))return;
      const dx=Math.max(x-cx,0,cx-x-s),dz=Math.max(z-cz,0,cz-z-s),d=Math.hypot(dx,dz);
      if(l>0&&d<s*.5*q){const h=s/2;rec(x,z,h,l-1);rec(x+h,z,h,l-1);rec(x,z+h,h,l-1);rec(x+h,z+h,h,l-1);return}
      if(n<this.max){this.arr.set([x,z,s,l],n*4);n++}
    };
    rec(-15800,-12800,S,LV);this.g.instanceCount=n;this.at.needsUpdate=true;this.n=n;
  }
}
