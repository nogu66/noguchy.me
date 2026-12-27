// 仕上げ: 稜線の墨、和紙の地、ばれん跡
import * as THREE from 'three';
export function makePost(R,lite){
  const rt=new THREE.WebGLRenderTarget(4,4,{samples:0,depthBuffer:true,type:THREE.UnsignedByteType});rt.depthTexture=new THREE.DepthTexture(4,4,THREE.UnsignedIntType);
  const cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1),sc=new THREE.Scene();
  // 和紙の繊維
  const N=512,d=new Uint8Array(N*N*4);const cv=document.createElement('canvas');cv.width=cv.height=N;const g=cv.getContext('2d');g.fillStyle='#808080';g.fillRect(0,0,N,N);
  let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let i=0;i<2600;i++){const x=r()*N,y=r()*N,a=r()*6.28,l=5+r()*26,v=r()<.5?255:0;g.strokeStyle=`rgba(${v},${v},${v},${.03+r()*.07})`;g.lineWidth=.5+r()*.9;for(const ox of[0,-N,N])for(const oy of[0,-N,N]){if(x+ox<-40||x+ox>N+40||y+oy<-40||y+oy>N+40)continue;g.beginPath();g.moveTo(x+ox,y+oy);g.quadraticCurveTo(x+ox+Math.cos(a)*l*.5+(r()-.5)*0,y+oy+Math.sin(a)*l*.5+4,x+ox+Math.cos(a)*l,y+oy+Math.sin(a)*l);g.stroke()}}
  const im=g.getImageData(0,0,N,N).data;for(let i=0;i<N*N*4;i+=4){const v=im[i]+(r()-.5)*26;d[i]=d[i+1]=d[i+2]=v;d[i+3]=255}
  const paper=new THREE.DataTexture(d,N,N);paper.wrapS=paper.wrapT=THREE.RepeatWrapping;paper.minFilter=paper.magFilter=THREE.LinearFilter;paper.needsUpdate=true;
  const m=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{t:{value:rt.texture},z:{value:rt.depthTexture},pap:{value:paper},res:{value:new THREE.Vector2()},nf:{value:new THREE.Vector2()},dpr:{value:1},uVeil:{value:0}},
    vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:/*glsl*/`precision highp float;varying vec2 v;uniform sampler2D t,pap;uniform highp sampler2D z;uniform vec2 res,nf;uniform float dpr,uVeil;
    float L(vec2 o){float d=texture2D(z,v+o/res).r;return nf.x*nf.y/(nf.y-d*(nf.y-nf.x));}
    float lu(vec3 c){return dot(c,vec3(.299,.587,.114));}
    vec3 aa(vec3 m){vec2 p=1./res; // 縁をなめらかに（FXAA）。標本ごとに地面を計算する MSAA より四倍ほど軽い
      vec3 n=texture2D(t,v+vec2(0.,p.y)).rgb,s=texture2D(t,v-vec2(0.,p.y)).rgb,e=texture2D(t,v+vec2(p.x,0.)).rgb,w=texture2D(t,v-vec2(p.x,0.)).rgb;
      float M=lu(m),N=lu(n),S=lu(s),E=lu(e),W=lu(w),mx=max(M,max(max(N,S),max(E,W))),mn=min(M,min(min(N,S),min(E,W))),r=mx-mn;if(r<max(.045,mx*.11))return m;
      float NW=lu(texture2D(t,v+vec2(-p.x,p.y)).rgb),NE=lu(texture2D(t,v+p).rgb),SW=lu(texture2D(t,v-p).rgb),SE=lu(texture2D(t,v+vec2(p.x,-p.y)).rgb);
      float eh=abs(NW+SW-2.*W)+2.*abs(N+S-2.*M)+abs(NE+SE-2.*E),ev=abs(NW+NE-2.*N)+2.*abs(W+E-2.*M)+abs(SW+SE-2.*S);bool h=eh>=ev;
      float a=h?S:W,b=h?N:E,ga=abs(a-M),gb=abs(b-M);vec2 st=h?vec2(0.,p.y):vec2(p.x,0.);float la=(gb>=ga?b:a);if(ga>gb)st=-st;float lm=.5*(la+M),gs=max(ga,gb)*.25;
      vec2 q=v+st*.5,d=h?vec2(p.x,0.):vec2(0.,p.y);vec2 q1=q-d,q2=q+d;float l1=0.,l2=0.;bool k1=false,k2=false;
      for(int i=0;i<9;i++){float f=i<4?1.:i<7?2.:4.;if(!k1){l1=lu(texture2D(t,q1).rgb)-lm;k1=abs(l1)>=gs;if(!k1)q1-=d*f;}if(!k2){l2=lu(texture2D(t,q2).rgb)-lm;k2=abs(l2)>=gs;if(!k2)q2+=d*f;}if(k1&&k2)break;}
      float d1=h?v.x-q1.x:v.y-q1.y,d2=h?q2.x-v.x:q2.y-v.y;bool ne=d1<d2;float o=.5-min(d1,d2)/(d1+d2);if(((ne?l1:l2)<0.)==(M-lm<0.))o=0.;
      float sb=abs((2.*(N+S+E+W)+NW+NE+SW+SE)/12.-M)/r;sb=smoothstep(0.,1.,min(sb,1.));o=max(o,sb*sb*.60);return texture2D(t,v+st*o).rgb;}
    void main(){vec4 c4=texture2D(t,v);vec3 c=aa(c4.rgb);
      float w=max(1.,dpr*.8);float d=L(vec2(0.)),a=L(vec2(w,0.)),b=L(vec2(-w,0.)),e=L(vec2(0.,w)),f=L(vec2(0.,-w));
      float k=max(max(a+b-2.*d,0.),max(e+f-2.*d,0.))/d;k*=step(max(min(a,b)-d,min(e,f)-d),d*.004)*1.;                       // 手前側の縁にだけ線
      float far=smoothstep(1300.,2300.,d)*(1.-smoothstep(9500.,14500.,d));
      float ed=smoothstep(.05,.16,k)*far;
      c=mix(c,mix(vec3(.17,.18,.23),c,.30+.38*smoothstep(1500.,9500.,d)),ed*.85*c4.a*c4.a);
      vec2 q=v*res/dpr/512.;float p=texture2D(pap,q).r-.5;c*=1.+p*.16;c+=p*.012;
      vec2 u=v-.5;c*=1.-.10*smoothstep(.35,.8,length(u*vec2(1.,.9)));
      float sk=smoothstep(11000.,15000.,d);c=mix(c,vec3(.085,.215,.390),smoothstep(.86,1.,v.y+.012*sin(v.x*9.))*.80*sk); // 天の一文字ぼかし
      c=mix(c,vec3(.945,.905,.80),uVeil);
      gl_FragColor=vec4(c,1.);}`});
  sc.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),m));
  return{rt,m,size(w,h){rt.setSize(w,h);m.uniforms.res.value.set(w,h);m.uniforms.dpr.value=R.getPixelRatio()},
    render(scene,c){m.uniforms.nf.value.set(c.near,c.far);R.setRenderTarget(rt);R.clear();R.render(scene,c);R.setRenderTarget(null);R.render(sc,cam)}};
}
