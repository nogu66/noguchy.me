// 空: 一文字ぼかし、日輪、すやり霞
import * as THREE from 'three';
import{uniforms,GLSL,rng}from'./world.js';import{PALETTE}from'./terrain.js';
Object.assign(uniforms,{uHz:{value:new THREE.Vector3(.93,.875,.765)},uHz2:{value:new THREE.Vector3(.955,.785,.640)},uSun:{value:new THREE.Vector3(.86,.16,.48).normalize()},
  uSkyA:{value:new THREE.Vector3(.60,.745,.755)},uSkyB:{value:new THREE.Vector3(.235,.435,.610)},uSkyC:{value:new THREE.Vector3(.115,.165,.330)}});
export function makeSky(){
  const m=new THREE.ShaderMaterial({uniforms,depthWrite:false,depthTest:false,vertexShader:`varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}`,
    fragmentShader:GLSL+PALETTE+/*glsl*/`varying vec3 vD;uniform vec3 uSkyA,uSkyB,uSkyC;
    void main(){vec3 d=normalize(vD);float y=d.y;vec3 h=hazeCol(d);
      vec3 c=mix(h,uSkyA,smoothstep(.015,.17,y));c=mix(c,uSkyB,smoothstep(.13,.42,y));c=mix(c,uSkyC,smoothstep(.36,.72,y));
      float s=dot(d,normalize(uSun));float r=.99925;c=mix(c,vec3(.835,.290,.215),smoothstep(r-.00006,r+.00006,s)*.94);
      c=mix(c,vec3(.98,.80,.62),smoothstep(.93,1.,s)*.28*(1.-smoothstep(.1,.35,y)));
      float g=vnoise(vec2(atan(d.x,d.z)*90.,y*900.))*.5+vnoise(vec2(atan(d.x,d.z)*14.,y*420.))*.5;c*=.982+.036*g;
      gl_FragColor=vec4(c,1.);}`});
  const s=new THREE.Mesh(new THREE.SphereGeometry(1,48,32),m);s.material.side=THREE.BackSide;s.frustumCulled=false;s.renderOrder=-10;return s;
}
// すやり霞: 指のように先の丸い帯を幾段か重ねる
export function makeKasumi(){
  const R=rng(11),g=new THREE.InstancedBufferGeometry();const q=new THREE.PlaneGeometry(1,1);g.setAttribute('position',q.attributes.position);g.setAttribute('uv',q.attributes.uv);g.setIndex(q.index);
  const N=54,a=new Float32Array(N*4),b=new Float32Array(N*4);
  for(let i=0;i<N;i++){const t=i/N*6.283+R()*.12,r=2100+R()*2600;const fj=Math.cos(t)<-.55;a.set([Math.cos(t)*r,fj?18+R()*34:30+R()*R()*170,Math.sin(t)*r,0],i*4);b.set([(fj?.7:1)*(900+R()*1300),fj?26+R()*22:46+R()*50,R()*100,.86+R()*.14],i*4);
    if(i>=30){a.set([R()*5200,24+R()*16,R()*5200,1],i*4);b.set([300+R()*420,9+R()*8,R()*100,.93],i*4)}} // 後ろの組は町の上にたなびく、土地に据えた霞
  g.setAttribute('aP',new THREE.InstancedBufferAttribute(a,4));g.setAttribute('aS',new THREE.InstancedBufferAttribute(b,4));g.instanceCount=N;
  const m=new THREE.ShaderMaterial({uniforms:{...uniforms,uK:{value:1}},transparent:true,blending:THREE.CustomBlending,blendSrc:THREE.SrcAlphaFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneMinusSrcAlphaFactor,depthWrite:false,side:THREE.DoubleSide,vertexShader:GLSL+`attribute vec4 aP,aS;varying vec2 vU;varying vec4 vS;varying vec3 vW;varying float vF;
    void main(){vU=uv;vS=aS;vec2 c=aP.xz+uCam.xz,o=normalize(aP.xz);if(aP.w>.5){vec2 q=mod(aP.xz-uCam.xz+2600.,5200.)-2600.;c=q+uCam.xz;o=normalize(q);}vF=aP.w;vec2 t=vec2(-o.y,o.x);vec3 w=vec3(c.x,aP.y,c.y)+vec3(t.x,0.,t.y)*position.x*aS.x+vec3(0.,1.,0.)*position.y*aS.y;vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
    fragmentShader:GLSL+PALETTE+`varying vec2 vU;varying vec4 vS;varying vec3 vW;varying float vF;uniform float uK;
    float bar(vec2 p,float y,float x0,float x1,float r){vec2 q=vec2(p.x-clamp(p.x,x0+r,x1-r),p.y-y);return length(q)-r;}
    void main(){vec2 p=(vU-.5)*vS.xy;float d=1e5,s=vS.z;float H=vS.y;
      for(int i=0;i<4;i++){float f=float(i);float h1=hash(vec2(s,f)),h2=hash(vec2(f+3.,s));float L=vS.x*(.16+.19*h1);float cx=(h2-.5)*vS.x*.28;float r=H*(.115+.05*h1);d=min(d,bar(p,(f-1.5)*H*.205,cx-L,cx+L,r));}
      float px=fwidth(d);float a=1.-smoothstep(-px,px,d);if(a<.01)discard;
      vec3 v=vW-uCam;vec3 h=hazeCol(v);vec3 c=mix(h,vec3(.955,.900,.785),.72);c=mix(c,vec3(.80,.72,.60),(1.-smoothstep(0.,1.2+px*1.2,-d))*.55);
      float dist=length(v.xz);float near=vF>.5?smoothstep(380.,640.,dist)*(1.-smoothstep(2000.,2500.,dist))*(1.-smoothstep(.10,.20,-v.y/dist)):smoothstep(700.,1500.,dist)*(1.-smoothstep(.2,.5,abs(v.y)/dist));gl_FragColor=vec4(c,a*vS.w*uK*near);}`});
  const mesh=new THREE.Mesh(g,m);mesh.frustumCulled=false;mesh.renderOrder=5;return mesh;
}
