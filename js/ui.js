/* メインループと画面まわりの操作：設定ボタン、設定の保存、タッチパッド、スマホ横向き */
let acc=0,last=performance.now();
let lsPause=false;
function loop(now){
  const dt=Math.min(100,now-last);last=now;
  if(started&&(!lsPause||net.on)){acc+=dt;let n=0;while(acc>=1000/60&&n<5){acc-=1000/60;n++;fc++;if(!(rs==='end'&&ko&&rt<45&&fc%3)){if(!net.on)step();else if(!netStep()){acc=Math.min(acc,50);break}}}}else fc++;
  draw();if(fc%3===0)portrait();requestAnimationFrame(loop)}
function begin(){if(!started){started=true;ov.hidden=true}if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){ac=null}}if(ac&&ac.state==='suspended')ac.resume().catch(()=>{});try{cv.focus({preventScroll:true})}catch(e){}}
addEventListener('keydown',e=>{if(GK.has(e.code)){e.preventDefault();held.add(e.code);if(!e.repeat)tap.add(e.code);begin()}});
addEventListener('keyup',e=>held.delete(e.code));
addEventListener('blur',()=>held.clear());
ov.addEventListener('click',begin);cv.addEventListener('click',begin);
const p1b=[...document.querySelectorAll('[data-p1]')],p2b=[...document.querySelectorAll('[data-p2]')],stb=[...document.querySelectorAll('[data-st]')];
for(const b of p1b)b.addEventListener('click',()=>{sel[0]=b.dataset.p1;sync();newMatch();begin()});
for(const b of p2b)b.addEventListener('click',()=>{sel[1]=b.dataset.p2;sync();newMatch();begin()});
for(const b of stb)b.addEventListener('click',()=>{stage=b.dataset.st;sync();begin()});
const mb=[...document.querySelectorAll('[data-mode]')],lb=[...document.querySelectorAll('[data-lv]')];
const easyB=document.getElementById('easy'),dbgB=document.getElementById('dbg'),mute=document.getElementById('mute'),bgmB=document.getElementById('bgm'),voiceB=document.getElementById('voice');
const SK='wanfighter-settings';
try{const v=JSON.parse(localStorage.getItem(SK)||'{}');if(CHARS[v.p1])sel[0]=v.p1;if(CHARS[v.p2])sel[1]=v.p2;if(['chigasaki','dogrun'].includes(v.stage))stage=v.stage;if(['cpu','vs','dummy'].includes(v.mode))mode=v.mode;if(AIL[v.lv])cpuLv=v.lv;if(typeof v.easy==='boolean')easy=v.easy;if(typeof v.sound==='boolean')sound=v.sound;if(typeof v.bgm==='boolean')bgmOn=v.bgm;if(typeof v.voice==='boolean')voiceOn=v.voice}catch(e){}
function save(){if(net.on)return;try{localStorage.setItem(SK,JSON.stringify({mode,lv:cpuLv,easy,sound,bgm:bgmOn,voice:voiceOn,p1:sel[0],p2:sel[1],stage}))}catch(e){}}
function sync(){for(const x of p1b)x.setAttribute('aria-pressed',String(x.dataset.p1===sel[0]));for(const x of p2b)x.setAttribute('aria-pressed',String(x.dataset.p2===sel[1]));for(const x of stb)x.setAttribute('aria-pressed',String(x.dataset.st===stage));card();
  for(const x of mb)x.setAttribute('aria-pressed',String(x.dataset.mode===mode));for(const x of lb)x.setAttribute('aria-pressed',String(x.dataset.lv===cpuLv));
  easyB.setAttribute('aria-pressed',String(easy));dbgB.setAttribute('aria-pressed',String(debug));mute.setAttribute('aria-pressed',String(sound));bgmB.setAttribute('aria-pressed',String(bgmOn));voiceB.setAttribute('aria-pressed',String(voiceOn));save()}
for(const b of mb)b.addEventListener('click',()=>{mode=b.dataset.mode;sync();newMatch();begin()});
for(const b of lb)b.addEventListener('click',()=>{cpuLv=b.dataset.lv;sync();if(mode!=='cpu'){mode='cpu';sync()}newMatch();begin()});
easyB.addEventListener('click',()=>{easy=!easy;sync();begin()});
dbgB.addEventListener('click',()=>{debug=!debug;sync();begin()});
mute.addEventListener('click',()=>{sound=!sound;sync();begin()});
bgmB.addEventListener('click',()=>{bgmOn=!bgmOn;sync();begin()});
voiceB.addEventListener('click',()=>{voiceOn=!voiceOn;sync();begin();if(voiceOn)say(P[0],'wan')});
document.getElementById('rst').addEventListener('click',()=>{newMatch();begin()});
sync();
let netRoom=(new URLSearchParams(location.search).get('room')||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,5);
/* タッチ操作：十字キーとボタンを 1P の仮想キーとして入力に流す */
const pad=document.getElementById('pad'),dp=document.getElementById('dp'),knob=document.getElementById('knob'),DIRK=['TouchU','TouchD','TouchL','TouchR'];
const tpress=k=>{if(!held.has(k))tap.add(k);held.add(k)};
let dpId=null;
function dpSet(e){const r=dp.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,dist=Math.hypot(x,y),lim=r.width*.3;
  for(const k of DIRK)held.delete(k);
  if(dist>r.width*.12){const s8=Math.round(Math.atan2(y,x)/(Math.PI/4)),cx=Math.round(Math.cos(s8*Math.PI/4)),cy=Math.round(Math.sin(s8*Math.PI/4));if(cx>0)tpress('TouchR');if(cx<0)tpress('TouchL');if(cy<0)tpress('TouchU');if(cy>0)tpress('TouchD')}
  const k=Math.min(dist,lim)/(dist||1);knob.style.transform=`translate(${x*k}px,${y*k}px)`}
function dpEnd(e){if(e.pointerId!==dpId)return;dpId=null;for(const k of DIRK)held.delete(k);knob.style.transform=''}
dp.addEventListener('pointerdown',e=>{e.preventDefault();dpId=e.pointerId;try{dp.setPointerCapture(e.pointerId)}catch(_){}dpSet(e);begin()});
dp.addEventListener('pointermove',e=>{if(e.pointerId===dpId)dpSet(e)});
dp.addEventListener('pointerup',dpEnd);dp.addEventListener('pointercancel',dpEnd);
for(const b of document.querySelectorAll('.tbtn')){const k=b.dataset.k,up=()=>{held.delete(k);b.classList.remove('on')};
  b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(_){}tpress(k);b.classList.add('on');begin()});
  b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up)}
pad.addEventListener('contextmenu',e=>e.preventDefault());
const coarse=matchMedia('(pointer:coarse)').matches,padB=document.getElementById('padB');
padB.addEventListener('click',()=>{if(pad.hidden)showPad();else pad.hidden=true;padB.setAttribute('aria-pressed',String(!pad.hidden));begin()});
function showPad(){pad.hidden=false;padB.setAttribute('aria-pressed','true');if(netRoom)return;ov.querySelector('b').textContent='タップしてスタート';ov.querySelector('span').textContent='十字キーとボタンで操作します。必殺ボタンだけで飛び道具、前＋必殺でスピンアタック。スマホは横向きにすると全画面で遊べます'}
if(coarse)showPad();addEventListener('touchstart',showPad,{once:true,passive:true});
/* スマホ横向きの全画面モード：「設定」で対戦を一時停止して設定パネルを重ねる。縦向きに戻すと通常表示 */
const lsM=matchMedia('(orientation:landscape) and (pointer:coarse) and (max-height:540px)'),root=document.documentElement;
function lsMenu(open){lsPause=open&&root.classList.contains('ls');root.classList.toggle('lsmenu',lsPause);if(lsPause){document.querySelector('.optsh b').textContent=net.on?'設定（対戦は続いています）':'設定（一時停止中）';held.clear();document.getElementById('opts').scrollTop=0}}
function lsSync(){const on=lsM.matches;root.classList.toggle('ls',on);if(on){showPad();scrollTo(0,0)}else lsMenu(false)}
lsM.addEventListener('change',lsSync);lsSync();
document.getElementById('lsX').addEventListener('click',e=>{e.stopPropagation();lsMenu(true)});
document.getElementById('lsClose').addEventListener('click',()=>{lsMenu(false);begin()});
