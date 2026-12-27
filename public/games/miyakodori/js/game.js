// 遊びの流れ: 題 → 飛ぶ → 札を選ぶ → 舞い降りて見立てる → 昔の景色で答え合わせ → 帖に朱印
import * as THREE from 'three';
import{uniforms as U,ll,ground,yOf,clamp,lerp,smooth}from'./world.js';import{imgTex}from'./world.js';import{buildScene,sceneMask}from'./props.js';import{UI}from'./ui.js';import{Sound}from'./audio.js';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),ERA=[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]];
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
export class Game{
  constructor(app,places){
    this.app=app;this.places=places;this.byId=Object.fromEntries(places.map(p=>[p.id,p]));
    for(const p of places){const v=ll(p.lat,p.lon);p.x=v.x;p.z=v.y;p.y=ground(p.x,p.z)}
    this.save=this.read();this.mode='title';this.era=0;this.pos=V();this.yaw=-1;this.pitch=0;this.roll=0;this.alt=46;this.altT=46;this.v=30;this.steer=0;this.climb=0;this.keys={};
    const s=ll(35.7224,139.8252);this.pos.set(s.x,60,s.y);this.yaw=-1.02; // 白鬚橋から隅田川を下り、言問橋へ
    this.blend=0;this.orb={az:0,r:90,h:55,azT:0,zoom:1};this.camP=V();this.camT=V();this.focus=null;this.titleT=0;this.view={x:0,y:0,tx:0,ty:0};
    this.sound=new Sound(this.save.mute);this.ui=new UI(this);this.input();this.snap=true;
  }
  read(){const d={seals:{},best:0,mute:false,seen:false};try{return{...d,...JSON.parse(localStorage.getItem('miyakodori')||'{}')}}catch{return d}}
  write(){try{localStorage.setItem('miyakodori',JSON.stringify(this.save))}catch{}}
  // --- 操作
  input(){
    const el=document.getElementById('stage'),P=new Map();let pinch=0;
    el.addEventListener('pointerdown',e=>{if(e.target.closest('button,aside,dialog,a'))return;P.set(e.pointerId,{x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY});el.setPointerCapture(e.pointerId);this.drag=null;if(P.size===2)pinch=this.span(P)});
    el.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
      if(P.size===2){const s=this.span(P);if(pinch)this.zoom(pinch/s);pinch=s;return}
      if(this.mode==='place'){this.orb.azT-=dx*.006;this.orb.hk=clamp((this.orb.hk??1)+dy*.004,.35,2.2)}
      else{const k=Math.min(innerWidth,innerHeight)*.28;this.drag={x:clamp((p.x-p.x0)/k,-1,1),y:clamp((p.y-p.y0)/k,-1,1)};if(Math.hypot(p.x-p.x0,p.y-p.y0)>8)this.ui.hint('steer')}});
    const up=e=>{P.delete(e.pointerId);if(!P.size)this.drag=null;pinch=0};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
    el.addEventListener('wheel',e=>{if(e.target.closest('aside,dialog'))return;e.preventDefault();this.zoom(Math.exp(clamp(e.deltaY,-120,120)*.0022))},{passive:false});
    addEventListener('keydown',e=>{if(e.target.closest?.('dialog,input'))return;this.keys[e.code]=true;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code)&&!e.target.closest?.('button,summary,a'))e.preventDefault();if(e.code==='Escape'&&this.mode==='place')this.leave()});
    addEventListener('keyup',e=>this.keys[e.code]=false);addEventListener('blur',()=>this.keys={});
  }
  span(P){const[a,b]=[...P.values()];return Math.hypot(a.x-b.x,a.y-b.y)}
  zoom(k){if(this.mode==='place')this.orb.zoom=clamp(this.orb.zoom*k,.45,2.6);else if(this.mode==='fly'){this.altT=clamp(this.altT*k,16,900);this.ui.hint('zoom')}}
  high(){this.altT=this.altT>260?46:560}
  // 種類ごとの眺め: 札の集まりが前に広がる所まで上がる
  overview(L){let n=0,x=0,z=0;for(const p of L)if(p.x>-1500){x+=p.x;z+=p.z;n++}x/=n||1;z/=n||1;this.ov={x:x+620,z:z+40,yaw:-1.62,t:0};this.altT=620}
  // --- 進行
  start(){this.mode='fly';this.sound.start();this.save.seen=true;this.write();this.ui.play();this.altT=40;this.turn=this.camYaw??this.yaw}
  goto(p,quick){
    if(this.mode==='go')return;if(this.mode==='title')this.start();if(this.era!==0)this.setEra(0,p);
    this.target=p;this.focus=p;this.sound.wing();this.ui.leavePanel();
    this.stage(p);const from=this.pos.clone(),d=Math.hypot(p.x-from.x,p.z-from.z);const t=p.tune||{};
    this.orb.r=t.r||85;this.orb.h=t.h||46;this.orb.zoom=1;this.orb.hk=1;
    // 近づく向きのまま回り込む。向きの指定があればそちらから
    const inA=Math.atan2(from.z-p.z,from.x-p.x);this.orb.az=this.orb.azT=t.az!=null?t.az:d<30?this.orb.az:inA;
    const A=this.orb.az+.42,br=this.orb.r*.42;const to=V(p.x+Math.cos(A)*br,p.y+this.orb.h*.55,p.z+Math.sin(A)*br);
    const sp=clamp(d*.4,20,700),v0=V(Math.sin(this.yaw),0,-Math.cos(this.yaw)).multiplyScalar(sp),tan=A+1.57,v1=V(Math.cos(tan),-.25,Math.sin(tan)).multiplyScalar(Math.min(sp,120));
    this.fl={from,to,v0,v1,t:0,T:quick?.01:clamp(2.6+Math.sqrt(d)*.115,3,8.5),arch:clamp(d*.16,0,420),b0:this.blend};this.mode='go';this.ui.going(p);
  }
  async stage(p){ // その土地の細かい地図と昔の場面を支度する
    const A=this.app;this.stg=p.id;const sc=A.scenes[p.id];
    if(this.set){A.scene.remove(this.set);this.set.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});this.set=null}
    if(sc){this.set=buildScene(sc,ERA[p.era]);A.scene.add(this.set);U.tM.value?.dispose();U.tM.value=sceneMask(sc,p.x,p.z);U.uMask.value.set(p.x,p.z,120,1)}else U.uMask.value.w=0;
    try{const t=await imgTex(A.base+'patch/'+p.id+'.webp',8);if(this.stg!==p.id){t.dispose();return}const old=U.tP.value;U.uPatch.value.set(p.x,p.z,120,0);U.tP.value=t;old?.dispose();this.patchW=1}catch{this.patchW=0}
  }
  arrive(){this.mode='place';const p=this.target;this.pa=0;U.uBoost.value.set(p.x,p.z,(p.tune?.br)||160,0);this.ui.openPlace(p);this.sound.arrive()}
  leave(){if(this.mode!=='place')return;this.mode='fly';const p=this.target;this.altT=Math.max(46,this.pos.y-p.y);this.alt=this.pos.y-ground(this.pos.x,this.pos.z);if(this.era!==0&&!this.keepEra)this.setEra(0,p);this.boostT=0;this.focus=null;this.ui.leavePanel();this.ui.flying()}
  setEra(i,c){
    if(i===this.era)return;const from=ERA[this.era],to=ERA[i];U.uFrom.value.set(...from);U.uTo.value.set(...to);
    const o=c||this.target&&this.mode==='place'&&this.target||{x:this.pos.x,z:this.pos.z};U.uRc.value.set(o.x,o.z);U.uRr.value=-20;this.rip={r:-20,wait:0};this.era=i;this.sound.ripple(i);this.ui.era(i);
  }
  answer(p,ok){const s=this.save.seals[p.id];this.save.seals[p.id]={ok:s?.ok||ok,t:s?.t||Date.now()};this.write();this.setEra(p.era,p);this.boostT=p.boost||0;ok?this.sound.right():this.sound.wrong()}
  next(){ // まだ見ていない、近い所へ
    const c=this.target||{x:this.pos.x,z:this.pos.z};const rest=this.places.filter(p=>!this.save.seals[p.id]&&p!==this.target);if(!rest.length)return null;
    return rest.sort((a,b)=>Math.hypot(a.x-c.x,a.z-c.z)*(1.6-a.fame*.2)-Math.hypot(b.x-c.x,b.z-c.z)*(1.6-b.fame*.2))[0]}
  update(dt){
    const A=this.app,k=this.keys;
    if(this.rip){const r=this.rip;r.r+=dt*(26+Math.max(0,r.r)*1.15);U.uRr.value=r.r;if(r.r>4200){U.uFrom.value.copy(U.uTo.value);U.uRr.value=1e6;this.rip=null}}
    U.uBoost.value.w+=((this.boostT||0)-U.uBoost.value.w)*Math.min(1,dt*1.3);
    U.uPatch.value.w+=((this.patchW||0)-U.uPatch.value.w)*Math.min(1,dt*2.5);const fz=this.mode==='place'?1:0;U.uSink.value+=((this.mode==='place'||this.mode==='go'&&this.fl?.t>.6?1:0)-U.uSink.value)*Math.min(1,dt*1.8);U.uFocus.value.w+=(fz*(this.ui.asking||this.era===0?1:.0)-U.uFocus.value.w)*Math.min(1,dt*2.5);if(this.target)U.uFocus.value.set(this.target.x,this.target.z,(this.target.tune?.ring)||16,U.uFocus.value.w);
    // 舵
    let sx=0,sy=0;if(this.mode==='fly'){if(k.ArrowLeft||k.KeyA)sx-=1;if(k.ArrowRight||k.KeyD)sx+=1;if(k.ArrowUp||k.KeyW)sy-=1;if(k.ArrowDown||k.KeyS)sy+=1;if(this.drag){sx+=this.drag.x;sy+=this.drag.y}}
    this.steer+=(clamp(sx,-1,1)-this.steer)*Math.min(1,dt*3.2);this.climb+=(clamp(sy,-1,1)-this.climb)*Math.min(1,dt*3);
    let power=.12+.5*smooth(-.1,.6,-Math.sin(A.time*.33));
    if(this.mode==='title'||this.mode==='fly'){
      if(this.mode==='title'){this.steer=.045*Math.sin(A.time*.10);}
      if(this.turn!=null){const d=wrap(this.turn-this.yaw);if(Math.abs(sx)>.1||Math.abs(d)<.03)this.turn=null;else this.steer+=(clamp(d*1.1,-.75,.75)-this.steer)*Math.min(1,dt*2)}
      if(this.ov){const o=this.ov,q=Math.min(1,dt*1.3);o.t+=dt;this.pos.x+=(o.x-this.pos.x)*q;this.pos.z+=(o.z-this.pos.z)*q;this.yaw+=wrap(o.yaw-this.yaw)*q;if(o.t>4||Math.abs(sx)>.1)this.ov=null}
      const fast=k.Space||k.ShiftLeft?1.9:1;
      this.yaw+=this.steer*dt*1.05;const hi=smooth(120,500,this.alt);
      if(this.climb)this.altT=clamp(this.altT*Math.exp(this.climb*dt*1.1),12,900);
      const g=Math.max(ground(this.pos.x,this.pos.z),ground(this.pos.x+Math.sin(this.yaw)*40,this.pos.z-Math.cos(this.yaw)*40),0);
      this.v+=((this.mode==='title'?3:13+this.altT*.30)*fast-this.v)*Math.min(1,dt*1.2);const dv=this.v*(1-hi*.45);
      this.pos.x+=Math.sin(this.yaw)*dv*dt;this.pos.z-=Math.cos(this.yaw)*dv*dt;
      const b=this.bounds();if(b){const w=wrap(Math.atan2(-this.pos.x-0,this.pos.z+0)-this.yaw);this.yaw+=clamp(w,-1,1)*dt*b*1.4}
      const y=g+this.altT,o=this.pos.y;this.pos.y+=(y-this.pos.y)*Math.min(1,dt*1.5);this.alt=this.pos.y-g;const vy=(this.pos.y-o)/Math.max(dt,1e-3);
      this.pitch+=(clamp(vy/Math.max(this.v,8),-.6,.6)-this.pitch)*Math.min(1,dt*3);this.roll+=(-this.steer*.85-this.roll)*Math.min(1,dt*3.2);
      if(vy>2||fast>1)power=1;if(vy<-3)power=.05;this.blend=Math.max(0,this.blend-dt*.55);
    }else if(this.mode==='go'){
      const f=this.fl;f.t+=dt/f.T;const t=Math.min(1,f.t),e=t*t*t*(t*(6*t-15)+10),e2=lerp(t,e,.75);const h=(s,a)=>{const s2=s*s,s3=s2*s;return f.from[a]*(2*s3-3*s2+1)+f.v0[a]*(s3-2*s2+s)+f.to[a]*(-2*s3+3*s2)+f.v1[a]*(s3-s2)};
      const o=this.pos.clone();this.pos.set(h(e2,'x'),h(e2,'y')+f.arch*Math.pow(Math.sin(Math.PI*e2),1.5),h(e2,'z'));
      const gy=ground(this.pos.x,this.pos.z)+9;if(this.pos.y<gy)this.pos.y=gy;
      const d=this.pos.clone().sub(o),hl=Math.hypot(d.x,d.z);if(hl>1e-3){const y=Math.atan2(d.x,-d.z),dy=wrap(y-this.yaw);this.yaw+=dy*Math.min(1,dt*5);this.roll+=(clamp(-dy*6,-.9,.9)-this.roll)*Math.min(1,dt*3);this.pitch+=(clamp(Math.atan2(d.y,hl),-.7,.7)-this.pitch)*Math.min(1,dt*3)}
      power=t<.55?1:.15;this.blend=Math.max(f.b0*(1-t*3),smooth(.40,1,t));
      if(f.t>=1){this.blend=1;this.arrive()}
    }else if(this.mode==='place'){
      const p=this.target,o=this.orb;this.pa+=dt;o.azT+=dt*.013*Math.cos(this.pa*.11); // 眺めはゆっくり往復させ、選んだ構図から離れない
      o.az+=(o.azT-o.az)*Math.min(1,dt*3);this.blend=Math.min(1,this.blend+dt);
      // 鳥は手前で風に乗って止まる
      const a=o.az+.40+.10*Math.sin(this.pa*.31),br=o.r*(.50+.05*Math.sin(this.pa*.23)),q=V(p.x+Math.cos(a)*br,p.y+o.h*(.60+.05*Math.sin(this.pa*.47)),p.z+Math.sin(a)*br);
      const l=this.pos.clone();this.pos.lerp(q,Math.min(1,dt*.9));const dd=this.pos.clone().sub(l);
      const y=Math.atan2(-(p.x-this.pos.x),(p.z-this.pos.z))+Math.PI+.75;const dy=wrap(y-this.yaw);this.yaw+=dy*Math.min(1,dt*.9);this.roll+=(-clamp(dy,-.5,.5)*.6+.06*Math.sin(this.pa*.8)-this.roll)*Math.min(1,dt*2);this.pitch+=(.04-this.pitch)*Math.min(1,dt*2);power=.25+.55*smooth(0,.7,Math.sin(this.pa*.7));
    }
    const b=A.bird;b.update(dt,power);b.mesh.position.copy(this.pos);b.mesh.rotation.set(0,0,0);b.mesh.rotateY(-this.yaw);b.mesh.rotateX(this.pitch*.8);b.mesh.rotateZ(this.roll);
    this.camera(dt);this.sound.update(this.v,this.alt,dt,this.mode);
  }
  bounds(){const x=Math.max(Math.abs(this.pos.x+3000)-4700,0),z=Math.max(Math.abs(this.pos.z)-2100,0);return clamp(Math.max(x,z)/200,0,1)}
  camera(dt){
    const A=this.app,c=A.cam;let hi=smooth(70,520,this.alt);
    const portrait=A.H>A.W;const D=lerp(portrait?15:12.5,17,hi)*(1-.42*(this.tl??1)),el=lerp(.20,.52,hi)+.05-(this.tl??1)*.245-Math.min(0,this.pitch)*.9;const ti=this.tl=(this.tl??1)+((this.mode==='title'?1:0)-(this.tl??1))*Math.min(1,dt*1.1);
    const ty=this.yaw-(this.mode==='title'?1.20:0);const y=(this.camYaw=this.snap?ty:this.camYaw+wrap(ty-this.camYaw)*Math.min(1,dt*(this.mode==='title'||(this.sw=(this.sw??0)+dt)<4?.9:2.6)));
    const off=V(-Math.sin(y)*Math.cos(el)*D,Math.sin(el)*D+1.0,Math.cos(y)*Math.cos(el)*D);
    const P1=this.pos.clone().add(off);const down=lerp(.20,.40,hi)-this.pitch*.35-ti*.20;const T1=P1.clone().add(V(Math.sin(y)*Math.cos(down),-Math.sin(down),-Math.cos(y)*Math.cos(down)).multiplyScalar(60));
    let P=P1,T=T1;const w=smooth(0,1,this.blend);
    if(w>0&&this.target){const p=this.target,o=this.orb,pz=portrait?1.12:1,r=o.r*o.zoom*pz,h=(portrait?o.h:Math.min(p.tune?.st?1e3:o.h,o.r*(p.tune?.st||.40)))*o.zoom*pz*(o.hk??1);const P2=V(p.x+Math.cos(o.az)*r,p.y+h,p.z+Math.sin(o.az)*r);const g=ground(P2.x,P2.z)+5;if(P2.y<g)P2.y=g;const T2=V(p.x,p.y+2,p.z);
      const d1=T1.clone().sub(P1).normalize(),d2=T2.clone().sub(P2);const L=d2.length();d2.normalize();{const dep=Math.asin(clamp(-d2.y,-1,1)),lift=portrait?0:clamp(dep-.215,0,.17);const hz=Math.hypot(d2.x,d2.z)||1,np=dep-lift,cp=Math.cos(np);d2.set(d2.x/hz*cp,-Math.sin(np),d2.z/hz*cp)}P=P1.clone().lerp(P2,w);const y1=Math.atan2(d1.x,-d1.z),y2=y1+wrap(Math.atan2(d2.x,-d2.z)-y1)*w,q=lerp(Math.asin(clamp(d1.y,-1,1)),Math.asin(clamp(d2.y,-1,1)),w)-.05*Math.sin(Math.PI*w),d=V(Math.sin(y2)*Math.cos(q),Math.sin(q),-Math.cos(y2)*Math.cos(q)); // 向きと俯きを別々に補う（逆向きのとき真下を通らない）
      T=P.clone().add(d.multiplyScalar(60))}
    if(this.snap){this.snap=false}
    c.position.copy(P);c.lookAt(T);
    // 札や紙に隠れないよう、画面の中心をずらす
    const v=this.view;v.x+=(v.tx-v.x)*Math.min(1,dt*2.4);v.y+=(v.ty-v.y)*Math.min(1,dt*2.4);if(Math.abs(v.x)+Math.abs(v.y)>.5)c.setViewOffset(A.W,A.H,v.x,v.y,A.W,A.H);else c.clearViewOffset();c.updateProjectionMatrix();
    const f=lerp(1,1.35,hi);U.uFog.value.set(900,lerp(3400,7600,hi)*f);A.kasumi.material.uniforms.uK.value=1-.75*hi;
  }
  late(dt){this.ui.frame(dt)}
}
