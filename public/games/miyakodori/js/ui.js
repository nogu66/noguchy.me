// 紙の部分: 札、問い、帖
import * as THREE from 'three';import{groundSeen,clamp,smooth,ground}from'./world.js';
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// 読みにくい語には、その文章で最初に出たときだけふりがなを付ける
const RUBY={摂津国:'せっつのくに',鉄砲洲:'てっぽうず',木挽町:'こびきちょう',蛎殻町:'かきがらちょう',若一王子:'にゃくいちおうじ',牛頭天王:'ごずてんのう',棟札:'むなふだ',下文:'くだしぶみ',判物:'はんもつ',書上:'かきあげ',奥書:'おくがき',知行:'ちぎょう',小田原衆所領役帳:'おだわらしゅうしょりょうやくちょう',慶長見聞集:'けいちょうけんもんしゅう',新編武蔵風土記稿:'しんぺんむさしふどきこう',御府内備考:'ごふないびこう',吾妻鏡:'あずまかがみ',延慶本平家物語:'えんぎょうぼんへいけものがたり',江戸往古図説:'えどおうこずせつ',台地:0,茅:'かや',萱:'かや',勧請:'かんじょう',井桁:'いげた',紀伊国坂:'きのくにざか',入会地:'いりあいち'};
const rubi=s=>{for(const k in RUBY)if(RUBY[k])s=s.replace(k,`<ruby>${k}<rt>${RUBY[k]}</rt></ruby>`);return s};
export const ERAS=[['今','2026年'],['明治','1880年代'],['江戸初め','1590年ごろ'],['縄文','約7千年前']];
export const KINDS={地形:'谷、台、坂。土地の形がそのまま名になりました。',水辺:'海、川、池、洲。今は水が見えない所にも名が残ります。',人:'住んだ人、治めた人の名が土地に移りました。',仕事:'そこで営まれた仕事や役目が名になりました。',寺社:'寺や社、まつられた神仏にちなみます。',道と宿:'街道、宿場、橋。人が行き交った跡です。',草木:'目印になった木や、一面に茂った草から。',合成:'二つの名を合わせて新しく作られました。',願い:'こうあってほしいという願いを込めた名です。'};
const CERT={定説:'ほぼ定まった説',有力:'有力とされる説',諸説:'説が分かれています',伝承:'土地の言い伝え'};
const nc=n=>[...n].length;
export const seal=(p,s,c='')=>`<span class="in n${Math.min(5,nc(p.name)===4?3:nc(p.name))} ${s&&!s.ok?'b':''} ${c}" style="${nc(p.name)===4?'font-size:calc(var(--s)*.36);white-space:pre':''}">${esc(sealText(p.name))}</span>`;
const sealText=n=>{const a=[...n];return a.length===4?a[0]+a[1]+'\n'+a[2]+a[3]:n};
export class UI{
  constructor(g){this.g=g;this.v=new THREE.Vector3();this.hints={};this.tipT=0;this.rub();
    const L=$('#labels');for(const p of g.places){const b=document.createElement('button');b.className='fuda';b.innerHTML=`<i>${esc(p.name)}</i>`;b.setAttribute('aria-label',`${p.name}（${p.yomi}）へ飛ぶ`);b.tabIndex=-1;b.onclick=e=>{e.stopPropagation();this.pick(p)};L.append(b);p.el=b;p.w=15+Math.max(0,0);p.nh=nc(p.name)*21+20;this.mark(p)}
    $('#start').disabled=false;$('#start').onclick=()=>{g.start()};
    $('#eras').innerHTML=ERAS.map(([a,b],i)=>`<button role="radio" aria-checked="${i===0}" data-i="${i}">${a}<small>${b}</small></button>`).join('');
    $('#eras').onclick=e=>{const b=e.target.closest('button');if(b){g.sound.tap();g.setEra(+b.dataset.i)}};
    $('#b-book').onclick=()=>this.book();$('#b-high').onclick=()=>{g.sound.tap();g.high()};$('#b-snd').onclick=e=>{g.save.mute=g.sound.toggle();g.write();this.snd()};$('#b-quest').onclick=()=>this.quest?this.endQuest():this.startQuest();
    for(const d of document.querySelectorAll('dialog')){d.addEventListener('click',e=>{if(e.target===d&&!('closedBy'in HTMLDialogElement.prototype)){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})}
    this.snd();this.count();
  }
  rub(){ // 印のかすれ
    const c=document.createElement('canvas');c.width=c.height=180;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,180,180);x.globalCompositeOperation='destination-out';for(let i=0;i<900;i++){x.globalAlpha=Math.random()*.55;x.beginPath();x.arc(Math.random()*180,Math.random()*180,Math.random()*1.5,0,7);x.fill()}document.documentElement.style.setProperty('--rub',`url(${c.toDataURL()})`)}
  snd(){const e=$('#b-snd'),m=!!this.g.save.mute;e.setAttribute('aria-pressed',!m);e.querySelector('span').textContent=m?'切':'入'}
  mark(p){const s=this.g.save.seals[p.id];p.el.classList.toggle('done',!!s);p.el.classList.toggle('miss',!!s&&!s.ok)}
  count(){const n=Object.keys(this.g.save.seals).length;$('#cnt').textContent=n+'/'+this.g.places.length}
  play(){document.body.classList.add('playing');$('#hud').hidden=false;for(const p of this.g.places)p.el.tabIndex=0;setTimeout(()=>this.g.mode==='fly'&&this.tip(this.g.app.touch?'指で引くと曲がります。気になる札を押してください':'引くか矢印キーで曲がります。気になる札を押してください',7),1600)}
  tip(t,s=4){const e=$('#tip');e.textContent=t;e.classList.add('on');this.tipT=s}
  hint(k){this.hints[k]=1}
  flying(){}
  era(i){for(const b of $('#eras').children)b.setAttribute('aria-checked',+b.dataset.i===i);const n=$('#p-era');if(n)n.textContent=i?'今の景色':'昔の景色'}
  going(p){this.tipT=0;$('#tip').classList.remove('on');this.notes(p);document.body.classList.add('placing');const pn=$('#panel');this.asking=true;const g=this.g,A=g.app;const mob=innerWidth<=760;g.view.tx=mob?0:Math.min(230,innerWidth*.17);g.view.ty=mob?A.H*.25:0}
  leavePanel(){const pn=$('#panel');pn.classList.add('off');document.body.classList.remove('placing');this.g.view.tx=this.g.view.ty=0;clearTimeout(this.pt);this.pt=setTimeout(()=>{pn.hidden=true},420);this.asking=false}
  head(p){return`<h2 class="na l${nc(p.name)}">${esc(p.name)}</h2>`}
  openPlace(p){
    const g=this.g,pn=$('#panel'),s=g.save.seals[p.id];clearTimeout(this.pt);pn.hidden=false;void pn.offsetWidth;
    if(this.quest?.found===p){this.quest.found=null}
    if(s){this.tell(p,null);g.setEra(p.era,p);g.boostT=p.boost||0;pn.classList.remove('off');return}
    const o=p.choices.map((t,i)=>({t,ok:i===0}));let h=0;for(const c of p.id)h=(h*31+c.charCodeAt(0))>>>0;for(let i=2;i>0;i--){h=(h*1103515245+12345)>>>0;const j=(h>>>8)%(i+1);[o[i],o[j]]=[o[j],o[i]]}
    pn.innerHTML=`<div class="sheet">${this.head(p)}<p class="yo">${esc(p.yomi)}　${esc(p.ward)}</p><p class="q">この名の由来と伝わるのは、どれでしょう</p><div class="op">${o.map((c,i)=>`<button data-i="${i}">${esc(c.t)}</button>`).join('')}</div><button class="lk" id="p-peek">先に昔の景色をのぞく</button></div>`;
    pn.classList.remove('off');this.asking=true;
    $('#p-peek').onclick=()=>{const old=g.era!==0;g.setEra(old?0:p.era,p);g.boostT=old?0:(p.boost||0);$('#p-peek').textContent=old?'先に昔の景色をのぞく':'今の景色に戻す'};
    pn.querySelector('.op').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const c=o[b.dataset.i];for(const x of pn.querySelectorAll('.op button')){x.disabled=true;if(o[x.dataset.i].ok)x.classList.add('ok');else if(x===b)x.classList.add('ng')}$('#p-peek').hidden=true;this.asking=false;g.answer(p,c.ok);setTimeout(()=>{if(g.target===p&&g.mode==='place'){this.tell(p,c.ok);this.mark(p);this.count()}},c.ok?900:1300)};
  }
  tell(p,ok){
    const g=this.g,pn=$('#panel'),s=g.save.seals[p.id],nx=g.next();this.asking=false;
    const yr=ERAS[p.era];
    pn.innerHTML=`<div class="sheet">${this.head(p)}<div class="res"><div><p class="v">${ok===true?'見立てどおりです':ok===false?'こちらが伝わる由来です':esc(p.yomi)+'　'+esc(p.ward)}</p><p class="s">${esc(p.short)}</p></div>${seal(p,s,ok===null?'':'new')}</div>
    <p class="st">${rubi(esc(p.story))}</p>${p.look?`<p class="lo"><b>景色を見る</b>　${esc(p.look)}</p>`:''}
    <dl class="fc"><dt>確かさ</dt><dd>${esc(p.certainty)}（${CERT[p.certainty]||''}）</dd>${p.others?`<dt>別の話</dt><dd>${esc(p.others)}</dd>`:''}${p.first?`<dt>初出</dt><dd>${esc(p.first)}</dd>`:''}<dt>時期</dt><dd>${esc(p.yearLabel)}</dd><dt>景色</dt><dd>土地は${yr[0]}（${yr[1]}）の${p.era===1?'地図から':'想定図'}。建物や人は${p.past?`${p.past}の姿を`:''}想像で描いています</dd></dl>
    <details><summary>調べた資料</summary><ul>${p.sources.map(q=>`<li><a href="${esc(q.url)}" target="_blank" rel="noopener">${esc(q.title)}</a></li>`).join('')}</ul></details>
    <div class="bt">${this.quest?'<button class="pri" id="p-q">次の問いへ</button>':nx?`<button class="pri" id="p-next">次は${esc(nx.name)}へ</button>`:''}<button class="sec" id="p-era">${g.era?'今の景色':'昔の景色'}</button><button class="sec" id="p-fly">空へ戻る</button></div></div>`;
    if($('#p-next'))$('#p-next').onclick=()=>g.goto(nx);if($('#p-q'))$('#p-q').onclick=()=>{g.leave();this.ask()};
    $('#p-fly').onclick=()=>g.leave();$('#p-era').onclick=()=>{const old=g.era!==0;g.setEra(old?0:p.era,p);g.boostT=old?0:(p.boost||0)};
    if(Object.keys(g.save.seals).length===g.places.length&&ok!==null)setTimeout(()=>this.tip('七十五の名、すべてに朱印がそろいました',8),1800);
  }
  notes(p){const sc=this.g.app.scenes[p.id],L=sc?.n||[];const TALL={hall:1.7,hallred:1.7,hallthatch:1.5,shrine:1.3,pagoda7:4.6,pagoda:3.4,gate:1.2,minka2:1,hokora:.8,station:1.4,momi:3,brewery:3};
    const top=(x,z)=>{let h=0;for(const i of sc.i)if(TALL[i[0]]&&Math.hypot(i[1]-x,i[2]-z)<i[4]*1.5)h=Math.max(h,TALL[i[0]]*i[4]);return h}; // 社や塔の札は、屋根の上に立てる
    $('#notes').replaceChildren(...(this.nt=L.map(([t,x,z])=>{const e=document.createElement('span');e.className='nt';e.textContent=t;return{e,x,z,t:top(x,z),w:0}})).map(o=>o.e))}
  placeNotes(){const g=this.g,A=g.app,c=A.cam,on=g.mode==='place'&&g.era!==0&&g.era===g.target?.era&&!(g.rip&&g.rip.r<60)&&!this.asking;const B=[];
    for(const n of this.nt||[]){let v=on;if(v){this.v.set(n.x,groundSeen(n.x,n.z)+n.t+2.6,n.z).project(c);const x=(this.v.x*.5+.5)*A.W,y=(-this.v.y*.5+.5)*A.H;n.w||=n.e.offsetWidth;const R=A.W>760?A.W-460:A.W,Bt=A.W>760?A.H-78:A.H*.46;v=x>n.w/2+8&&x<R-n.w/2-8&&y>40&&y<Bt&&this.v.z<1;let yy=y;
        if(v){for(let k=0;k<4;k++){const h=B.find(b=>Math.abs(b.x-x)<(b.w+n.w)/2+6&&Math.abs(b.y-yy)<29);if(!h)break;yy=h.y-30}B.push({x,y:yy,w:n.w});n.e.style.transform=`translate(${(x-n.w/2).toFixed(1)}px,${(yy-26).toFixed(1)}px)`;n.e.style.setProperty('--h',(12+y-yy).toFixed(0)+'px')}}
      if(v!==n.on){n.on=v;n.e.classList.toggle('on',v)}}}
  pick(p){if(this.quest){this.judge(p);return}this.g.goto(p)}
  // --- 言問い: 由来だけを聞いて、その土地を空から探す
  startQuest(){const g=this.g;g.sound.tap();const seen=g.places.filter(p=>p.fame>=2),r=[...seen].sort(()=>Math.random()-.5).slice(0,7);this.quest={list:r,i:-1,score:0};$('#b-quest').setAttribute('aria-pressed',true);$('#b-quest b').textContent='やめる';if(g.mode==='place')g.leave();this.ask()}
  ask(){const q=this.quest,g=this.g;q.i++;q.try=0;if(q.i>=q.list.length){const s=q.score;g.save.best=Math.max(g.save.best,s);g.write();$('#ask').hidden=false;$('#ask').innerHTML=`<p class="n">言問い、おしまい</p><p>21点のうち ${s}点。${s>=18?'都鳥も脱帽です':s>=11?'空からの土地勘がついてきました':'札を巡ってから、もう一度どうぞ'}</p><p class="n">これまでの最高 ${g.save.best}点</p><button id="q-x">閉じる</button>`;$('#q-x').onclick=()=>this.endQuest();return}
    const p=q.p=q.list[q.i];$('#ask').hidden=false;$('#ask').innerHTML=`<p class="n">言問い　${q.i+1}／${q.list.length}</p><p>${esc(p.clue)}</p><p class="f" id="q-f"></p><button id="q-h">ヒント</button>`;$('#q-h').onclick=()=>{q.try++;this.dir(p,'')}}
  dir(p,pre){const g=this.g,dx=p.x-g.pos.x,dz=p.z-g.pos.z,d=Math.hypot(dx,dz)*10/1000,a=['北','北東','東','南東','南','南西','西','北西'][Math.round(Math.atan2(dx,-dz)/(Math.PI/4)+8)%8];$('#q-f').textContent=pre+(d<.8?'すぐ近くです':`ここから${a}へ約${d<10?d.toFixed(1):Math.round(d)}キロです`)}
  judge(p){const q=this.quest;if(!q.p||q.i>=q.list.length)return;if(p===q.p){q.score+=Math.max(0,3-q.try);this.g.sound.right();$('#ask').hidden=true;const s=this.g.save.seals[p.id];this.g.save.seals[p.id]=s||{ok:q.try===0,t:Date.now()};this.g.write();this.mark(p);this.count();q.found=p;this.g.goto(p)}else{q.try++;this.g.sound.wrong();this.dir(q.p,`${p.name}ではありません。`)}}
  endQuest(){this.quest=null;$('#ask').hidden=true;$('#b-quest').setAttribute('aria-pressed',false);$('#b-quest b').textContent='言問い';if(this.g.mode==='place')this.g.leave()}
  // --- 地名帖
  book(k=this.bk||''){this.bk=k;const g=this.g,d=$('#book'),S=g.save.seals,n=Object.keys(S).length;const L=g.places.filter(p=>!k||p.kind===k);g.sound.tap();
    const cnt=Object.fromEntries(Object.keys(KINDS).map(x=>[x,g.places.filter(p=>p.kind===x).length]));
    d.innerHTML=`<div class="dh"><h2 id="book-t">地名帖</h2><p>${n} / ${g.places.length} 印。朱は見立てどおり、藍は後から知った名です。</p><button class="lk" id="k-ab">この作品について</button><button class="x" id="k-x">閉じる</button></div>
    <div class="kd"><button aria-pressed="${!k}" data-k="">すべて</button>${Object.keys(KINDS).filter(x=>cnt[x]).map(x=>`<button aria-pressed="${k===x}" data-k="${x}">${x} ${cnt[x]}</button>`).join('')}</div>
    ${k?`<p class="ks"><span>${KINDS[k]}</span><button class="sec" id="k-see">空から見渡す</button></p>`:''}
    <div class="gr">${L.map(p=>`<button data-p="${p.id}">${S[p.id]?seal(p,S[p.id]):`<span class="e">未踏</span>`}<span>${esc(p.name)}</span></button>`).join('')}</div>`;
    if(!d.open)d.showModal();$('#k-x').onclick=()=>d.close();$('#k-ab').onclick=()=>{d.close();this.about()};
    d.querySelector('.kd').onclick=e=>{const b=e.target.closest('button');if(b)this.book(b.dataset.k)};
    d.querySelector('.gr').onclick=e=>{const b=e.target.closest('button');if(b){d.close();this.endLens();this.quest&&this.endQuest();g.goto(g.byId[b.dataset.p])}};
    if($('#k-see'))$('#k-see').onclick=()=>{d.close();if(g.mode==='place')g.leave();if(g.mode==='title')g.start();this.lens=k;g.overview(g.places.filter(p=>p.kind===k));this.tip(`「${k}」にまつわる名だけを残しました。高みへを押すと戻ります`,8)}}
  endLens(){this.lens=null}
  about(){const d=$('#about');d.innerHTML=`<div class="dh"><h2 id="about-t">この作品について</h2><p></p><button class="x" id="a-x">閉じる</button></div><div class="ab">
    <p>題は『伊勢物語』九段の歌から採りました。隅田川で都鳥の名を聞いた旅人が、その名を負うならと都の便りを尋ねる歌です。都鳥はユリカモメのこととされ、東京都の鳥でもあります。</p>
    <h3>景色の作り方</h3><p>地形の起伏は国土地理院の標高データです。低い土地ほど高さを強め、台地と谷を見分けやすくしています（低地で約3倍）。今の建物は PLATEAU の建築物モデルから起こした箱で、高さは1.25倍にしています。遠くの町並みは一軒ずつではなく、実際の建て込み具合と高さから模様で表しています。富士山は遠目にも分かるよう大きく描きました。土地を選ぶと、その周りの建物は見通しのために低く沈みます。</p>
    <p>「明治」の水面、田、湿地は、国土地理院「明治期の低湿地データ」（明治前期の測量図による）に拠ります。原図の継ぎ目で途切れる川は、今の川筋で補いました。「江戸初め」の田や川も、多くはこの明治の図を下敷きにしています。「江戸初め」の日比谷入江や江戸前島は、通説の復元をもとに手で描いた想定図で、岸の細部は確かではありません。「縄文」は海が最も広がった頃の目安で、今の標高から低い土地を沈めています。後から積もった土や盛り土は差し引いていません。</p>
    <p>昔の家並みの区割り、林、畑、集落の置き方と、名所の小さな模型は想像です。見やすさのため、社や橋、人や舟は実際より大きくしています。建物は由来の話が語る時代の姿なので、札の年代と合わない所があります。桜や紅葉や稲を一緒に描き、季節もそろえていません。</p>
    <h3>由来の扱い</h3><p>地名の由来には、確かな記録のないものが多くあります。各地名に「定説・有力・諸説・伝承」の別と、調べた資料を添えました。三択の答えは、自治体などがまず挙げる説です。正解は、確かめられた事実という意味ではありません。外れの選択肢は、この作品のための作り話です。</p>
    <h3>出典</h3><ul><li>国土地理院 地理院タイル（標高タイル、ベクトルタイル、明治期の低湿地）を加工して作成</li><li>国土交通省 Project PLATEAU 建築物モデル（東京都、2025年度）を加工して作成</li><li>緑地の形、線路: <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a>（ODbL）</li><li>書体: Yuji Syuku、Shippori Mincho（SIL Open Font License）</li><li>描画: three.js（MIT License）</li></ul></div>`;d.showModal();$('#a-x').onclick=()=>d.close()}
  // --- 毎コマ
  frame(dt){
    const g=this.g,A=g.app,c=A.cam;if(this.tipT>0&&(this.tipT-=dt)<=0)$('#tip').classList.remove('on');
    this.placeNotes();if(g.mode==='title')return;
    const hi=g.altT>260;const bh=$('#b-high');if(this.hi!==hi){this.hi=hi;bh.setAttribute('aria-pressed',hi);bh.querySelector('b').textContent=hi?'低みへ':'高みへ';if(!hi)this.endLens()}
    const L=[],fly=g.mode==='fly',W=A.W,H=A.H;const reach=700+g.alt*7;let near=null,nd=1e9;
    for(const p of g.places){const dx=p.x-c.position.x,dz=p.z-c.position.z,d=Math.hypot(dx,dz);const q=Math.hypot(p.x-g.pos.x,p.z-g.pos.z);if(q<nd){nd=q;near=p}
      p.sc=0;if(!fly)continue;if(this.lens&&p.kind!==this.lens)continue;if(d>reach*(1+p.fame*.12))continue;
      const pole=5+d*.022;this.v.set(p.x,p.y+pole,p.z).project(c);if(this.v.z>1||Math.abs(this.v.x)>1.02||this.v.y>1.25||this.v.y<-1)continue;
      const x=(this.v.x*.5+.5)*W,y=(-this.v.y*.5+.5)*H;this.v.set(p.x,p.y,p.z).project(c);const y2=(-this.v.y*.5+.5)*H;
      p.sc=clamp(1.18-d/(reach*1.5),.62,1.12);p.sx=x;p.sy=y;p.ph=Math.max(8,y2-y);p.d=d;L.push(p)}
    // 重なる札は、近くて名高いものを残す
    L.sort((a,b)=>(a.d*(1.5-a.fame*.17)*(a.vis?.8:1))-(b.d*(1.5-b.fame*.17)*(b.vis?.8:1)));const B=[];
    {const s=g.pos.clone().project(c),x=(s.x*.5+.5)*W,y=(-s.y*.5+.5)*H,r=W>800?1:.6;B.push([x-120*r,y-48*r,x+120*r,y+42*r],[W-(W>800?245:200),0,W,W>800?135:118],[0,0,W>800?235:190,W>800?112:92],[W/2-(W>800?200:175),H-(W>800?150:132),W/2+(W>800?200:175),H])} // 鳥と道具には重ねない
    for(const p of L){const w=17*p.sc+4,h=p.nh*p.sc;const b=[p.sx-w,p.sy-h-4,p.sx+w,p.sy+6];let ok=b[1]>6||p.vis;if(this.g.app.touch||W>800)for(const r of B)if(b[0]<r[2]&&b[2]>r[0]&&b[1]<r[3]&&b[3]>r[1]){ok=false;break}if(ok&&B.length<38)B.push(b);else p.sc=0}
    for(const p of g.places){const on=p.sc>0;if(on){p.el.style.transform=`translate(${(p.sx-14.5).toFixed(1)}px,${(p.sy-p.nh).toFixed(1)}px) scale(${p.sc.toFixed(3)})`;p.el.style.setProperty('--h',(p.ph/p.sc).toFixed(0)+'px');p.el.style.zIndex=10000-Math.round(p.d)}if(on!==!!p.vis){p.vis=on;p.el.classList.toggle('on',on)}}
    // 今どのあたりを飛んでいるか
    if((this.wt=(this.wt||0)-dt)<0){this.wt=.5;const w=$('#where');const t=fly&&near&&nd<900?`${esc(near.ward)}<small>${esc(near.name)}の${nd<60?'上空':['北','北東','東','南東','南','南西','西','北西'][Math.round(Math.atan2(g.pos.x-near.x,-(g.pos.z-near.z))/(Math.PI/4)+8)%8]+'側'}<span>　高さ約${Math.round(g.alt)*10}m</span></small>`:'';if(w.dataset.t!==t){w.dataset.t=t;w.innerHTML=t}}
  }
}
