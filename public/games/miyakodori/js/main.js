import * as THREE from 'three';
import{uniforms as U_,load,get,ll,ground,meters,yOf,clamp,lerp,smooth,cpuMap,maps}from'./world.js';
import{Terrain}from'./terrain.js';import{makeSky,makeKasumi}from'./sky.js';import{Buildings}from'./buildings.js';import{Bird,flock}from'./bird.js';
import{Trees}from'./trees.js';import{Town}from'./town.js';import{landmarks,Traffic}from'./props.js';import{makePost}from'./post.js';import{Game}from'./game.js';
const Q=new URLSearchParams(location.search);THREE.ColorManagement.enabled=false;
const touch=matchMedia('(pointer:coarse)').matches,lite=Q.has('lite')||(touch&&!Q.has('full'));
const canvas=document.getElementById('c');
const R=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:Q.has('dev')});
R.outputColorSpace=THREE.LinearSRGBColorSpace;R.autoClear=false;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(46,1,1,16000);
export const app={R,scene,cam,uniforms:U_,lite,touch,time:0,quality:lite?{reach:460,dens:.42,px:1.6,lod:2.0,tree:.62}:{reach:860,dens:.8,px:2,lod:2.8,tree:1}};
window.app=app;
const post=makePost(R,lite);app.post=post;
function size(){const w=innerWidth,h=innerHeight,s=getComputedStyle(document.documentElement);const el=document.getElementById('stage').getBoundingClientRect();
  const W=Math.round(el.width),H=Math.round(el.height);R.setPixelRatio(Math.min(Math.max(devicePixelRatio,app.lite?1:1.6),app.quality.px)*(app.scale??1));R.setSize(W,H,false);cam.aspect=W/H;app.W=W;app.H=H;app.fov=W<H?56:44;cam.fov=app.fov;cam.updateProjectionMatrix();post.size(R.domElement.width,R.domElement.height);U_.uRes.value.set(R.domElement.width,R.domElement.height,R.getPixelRatio())}
app.resize=size;
const bar=document.getElementById('bar');
async function boot(){
  const base='./';
  const J=async u=>JSON.parse(await(await get(base+u)).text());const[idx,places,rails,scenes]=await Promise.all([J('bp/index.json'),J('data/places.json'),J('data/rails.json'),J('data/scenes.json'),load(base,lite,R.capabilities.getMaxAnisotropy()>4?8:4,f=>{bar.style.setProperty('--f',f)})]);
  app.sky=makeSky();scene.add(app.sky);app.terrain=new Terrain();scene.add(app.terrain.mesh);app.kasumi=makeKasumi();scene.add(app.kasumi);
  U_.uTree.value=280*app.quality.tree;U_.uReach.value=app.quality.reach;app.trees=new Trees(scene,app.quality);app.town=new Town(scene,app.quality);app.bld=new Buildings(base,idx,scene,app.quality);app.bird=new Bird();app.bird.mesh.scale.setScalar(2.05);scene.add(app.bird.mesh);
  const spots=[[35.7105,139.8040,14,16],[35.6630,139.7700,16,14],[35.6300,139.7750,14,16],[35.7125,139.7705,10,12],[35.6890,139.7880,12,10],[35.6440,139.8540,14,12],[35.5480,139.7600,14,12]].map(([a,o,y,n])=>{const v=ll(a,o);return[v.x,v.y,y,n]});
  app.flock=flock(app.bird.geo,spots);scene.add(app.flock);
  size();addEventListener('resize',size);
  landmarks(scene);app.traffic=new Traffic(scene,rails);app.scenes=scenes;app.base=base;app.game=new Game(app,places);app.ready=true;document.body.classList.add('ready');
  let last=performance.now();
  const loop=t=>{const raw=(t-last)/1000,dt=Math.min(.05,raw);last=t;if(!app.manual){step(dt);tune(raw)}requestAnimationFrame(loop)};requestAnimationFrame(loop);
}
// 遅い機械では解像度を少しずつ下げ、余裕が出たら戻す
let av=.016,hold=2;app.scale=1;
function tune(d){if(d>.25)return;av+=(d-av)*.04;hold-=d;if(hold>0)return;const s=app.scale;if(av>.0225&&s>.55){app.scale=Math.max(.55,s*(av>.034?.75:.87));hold=1.6;app.drops=(app.drops||0)+1}else if(av<.0135&&s<1&&(app.drops||0)<4){app.scale=Math.min(1,s*1.12);hold=5}else return;app.resize()}
export function step(dt){
  app.time+=dt;U_.uTime.value=app.time;app.game.update(dt);
  cam.updateMatrixWorld();cam.matrixWorldInverse.copy(cam.matrixWorld).invert();U_.uCam.value.copy(cam.position);
  app.terrain.update(cam,app.quality.lod);app.trees.update(cam);app.town.update(cam);app.traffic.update(dt,cam,app.game.era===0?1:0);app.bld.update(cam,dt,app.game.focus);
  post.render(scene,cam,app.time);app.game.late(dt);
}
app.step=step;
boot().catch(e=>{console.error(e);document.getElementById('err').hidden=false;document.getElementById('err').textContent='読み込みに失敗しました。ページを開き直してください。（'+e.message+'）'});

// 描画が落ちたら、進みぐあいは保存済みなので読み直して戻る（続けて落ちるときは繰り返さない）
R.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();try{const n=+(sessionStorage.miyakoLost||0);if(n<2){sessionStorage.miyakoLost=n+1;setTimeout(()=>location.reload(),600)}}catch{}});
