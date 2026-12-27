// 音: 風、羽音、箏（カープラス・ストロング）。すべてその場で合成
export class Sound{
  constructor(m){this.mute=m}
  start(){if(this.c)return;try{const c=this.c=new(window.AudioContext||window.webkitAudioContext)();this.out=c.createGain();this.out.gain.value=this.mute?0:.8;const cp=c.createDynamicsCompressor();this.out.connect(cp).connect(c.destination);
    const n=c.createBuffer(1,c.sampleRate*4,c.sampleRate),d=n.getChannelData(0);let b=0;for(let i=0;i<d.length;i++){b=.985*b+.015*(Math.random()*2-1);d[i]=b*6}for(let i=0;i<4000;i++){const t=i/4000;d[i]=d[i]*t+d[d.length-4000+i]*(1-t)}
    const s=c.createBufferSource();s.buffer=n;s.loop=true;s.loopEnd=4-4000/c.sampleRate;this.wf=c.createBiquadFilter();this.wf.type='bandpass';this.wf.frequency.value=420;this.wf.Q.value=.6;this.wg=c.createGain();this.wg.gain.value=0;s.connect(this.wf).connect(this.wg).connect(this.out);s.start();
    // 残響
    const ir=c.createBuffer(2,c.sampleRate*2.4,c.sampleRate);for(let h=0;h<2;h++){const e=ir.getChannelData(h);let l=0;for(let i=0;i<e.length;i++){l=.55*l+.45*(Math.random()*2-1);e[i]=l*Math.pow(1-i/e.length,3.2)}}
    const rv=this.rv=c.createConvolver();rv.buffer=ir;const rg=c.createGain();rg.gain.value=.28;rv.connect(rg).connect(this.out)}catch{this.c=null}}
  toggle(){this.mute=!this.mute;if(this.c){this.c.resume();this.out.gain.setTargetAtTime(this.mute?0:.8,this.c.currentTime,.05)}return this.mute}
  koto(f,t=0,g=.35,dec=.996){const c=this.c;if(!c)return;const sr=c.sampleRate,N=Math.round(sr/f),L=Math.round(sr*2.6);const key=f.toFixed(1)+dec;this.kb??={};let b=this.kb[key];
    if(!b){b=this.kb[key]=c.createBuffer(1,L,sr);const d=b.getChannelData(0),r=new Float32Array(N);let p=0;for(let i=0;i<N;i++){p=.35*p+.65*(Math.random()*2-1);r[i]=p}const pk=Math.floor(N*.14);const q=r.slice();for(let i=0;i<N;i++)r[i]=q[i]-q[(i+pk)%N]*.8;for(let i=0,j=0;i<L;i++){const k=(j+1)%N;d[i]=r[j];r[j]=(r[j]*.52+r[k]*.48)*dec;j=k}for(let i=0;i<60;i++)d[i]*=i/60;for(let i=0;i<2000;i++)d[L-1-i]*=i/2000}
    const s=c.createBufferSource();s.buffer=b;const a=c.createGain();a.gain.value=g;s.connect(a);a.connect(this.out);a.connect(this.rv);s.start(c.currentTime+t)}
  // 都節音階（ミ・ファ・ラ・シ・ド）
  note(i,t,g){const S=[0,1,5,7,8],o=Math.floor(i/5);this.koto(164.81*Math.pow(2,o+S[((i%5)+5)%5]/12),t,g)}
  noise(f,q,t,d,g,f2){const c=this.c;if(!c)return;const n=c.createBufferSource(),L=c.sampleRate*d,b=c.createBuffer(1,L,c.sampleRate),e=b.getChannelData(0);for(let i=0;i<L;i++)e[i]=(Math.random()*2-1);n.buffer=b;const h=c.createBiquadFilter();h.type='bandpass';h.Q.value=q;h.frequency.setValueAtTime(f,c.currentTime+t);if(f2)h.frequency.exponentialRampToValueAtTime(f2,c.currentTime+t+d);const a=c.createGain();a.gain.setValueAtTime(0,c.currentTime+t);a.gain.linearRampToValueAtTime(g,c.currentTime+t+d*.3);a.gain.linearRampToValueAtTime(0,c.currentTime+t+d);n.connect(h).connect(a).connect(this.out);n.start(c.currentTime+t)}
  wing(){for(let i=0;i<4;i++)this.noise(520,.8,i*.17,.16,.32-.05*i,240)}
  arrive(){this.note(5,0,.28);this.note(7,.16,.24);this.note(10,.34,.26)}
  tap(){this.note(8,0,.14)}
  right(){[5,6,7,8,9,10,12].forEach((n,i)=>this.note(n,i*.075,.26));this.note(15,.75,.3);this.stamp(.45)}
  wrong(){this.note(6,0,.26);this.note(5,.22,.26);this.stamp(.45)}
  stamp(t){this.noise(130,.9,t,.09,1.1,70)}
  ripple(i){this.noise(180,.5,0,2.6,.5,1300);if(i)[12,11,10,8,7,6,5].forEach((n,k)=>this.note(n,.1+k*.09,.12));else[5,6,7,8,10].forEach((n,k)=>this.note(n,.1+k*.09,.12))}
  update(v,alt,dt,mode){if(!this.c)return;const t=this.c.currentTime;this.wg.gain.setTargetAtTime(mode==='place'?.10:clampv(.10+v*.0016,.1,.34),t,.6);this.wf.frequency.setTargetAtTime(260+Math.min(v,160)*4+Math.sin(t*.7)*60,t,.5);
    // ときおり箏が独り言のように鳴る
    this.nx=(this.nx??3)-dt;if(this.nx<0){this.nx=3.5+Math.random()*5;const a=5+Math.floor(Math.random()*6);this.note(a,0,.085);if(Math.random()<.6)this.note(a+(Math.random()<.5?1:-1),.34+Math.random()*.2,.07);if(Math.random()<.3)this.note(a-5,.9,.09)}}
}
const clampv=(x,a,b)=>Math.min(b,Math.max(a,x));
