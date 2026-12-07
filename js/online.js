/* オンライン対戦（PeerJS によるロックステップ） */
/*
   PeerJS（WebRTC）で2台を直接つなぎ、毎フレームの入力だけを送り合う。入力は net.delay フレーム先の分として送り、
   両方の入力がそろったフレームだけ進める。乱数は種を合わせてあるので、同じ入力なら両方で同じ試合になる。 */
const nst=document.getElementById('nst'),nMsg=document.getElementById('nMsg'),nCode=document.getElementById('nCode');let nstT=0;
function nSay(html,ms){nst.innerHTML=html;nst.hidden=!html;clearTimeout(nstT);if(html&&ms)nstT=setTimeout(()=>{nst.hidden=true},ms)}
function nInfo(html){nMsg.innerHTML=html}
function nUi(){root.classList.toggle('net',net.on);root.classList.toggle('nete',!!net.peer);root.classList.toggle('neth',!!net.peer&&net.host&&!net.on&&!!net.code)}
function nLib(){return window.Peer?Promise.resolve():new Promise((ok,ng)=>{const s=document.createElement('script');s.src='https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js';s.integrity='sha384-nlUQ8ZqCbvStErob+biJNzSgltf6urV3VGqhfIfzhmg9RXmpeRm76ELw0pYnKlTR';s.crossOrigin='anonymous';s.onload=()=>ok();s.onerror=()=>ng(new Error('lib'));document.head.appendChild(s)})}
function nSend(m){try{if(net.conn&&net.conn.open)net.conn.send(m)}catch(e){}}
function nClose(){const p=net.peer;net.peer=null;net.conn=null;net.code='';try{if(p)p.destroy()}catch(e){}}
function nEnd(msg){const was=net.on;net.on=false;nClose();if(was){if(net.prev){mode=net.prev.mode;sel=net.prev.sel;stage=net.prev.stage;easy=net.prev.easy;net.prev=null}newMatch();sync();renderMoves()}nUi();nInfo(msg||'オンライン対戦を終了しました。');nSay(msg||'',msg?3500:0)}
function nErr(e){const t=e&&e.type;nEnd(t==='peer-unavailable'?'その部屋が見つかりません。コードを確かめてください。':t==='network'||t==='server-error'||t==='socket-error'||t==='socket-closed'?'接続サーバーにつながりません。通信環境を確かめてください。':t==='browser-incompatible'?'このブラウザはオンライン対戦に対応していません。':'接続できませんでした。もう一度試してください。')}
function nWire(c){net.conn=c;
  c.on('open',()=>{if(!net.host){nInfo('部屋に入りました。対戦の準備をしています…');c.send({t:'hello',ch:sel[0]})}});
  c.on('data',nData);c.on('close',()=>{if(net.conn===c)nEnd('相手との接続が切れました。')});c.on('error',()=>{if(net.conn===c)nEnd('相手との接続が切れました。')})}
async function nHost(){if(net.peer)return;begin();net.host=true;nInfo('部屋を作っています…');nSay('部屋を作っています…');
  try{await nLib()}catch(e){nEnd('オンライン対戦の部品を読み込めませんでした。通信環境を確かめてください。');return}
  const AB='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let code='';for(let i=0;i<5;i++)code+=AB[Math.random()*AB.length|0];
  const p=net.peer=new Peer('wanfighter-'+code);nUi();
  p.on('open',()=>{if(net.peer!==p)return;net.code=code;nUi();nInfo(`部屋コード <b>${code}</b> ／ 相手にこのコードか招待リンクを伝えてください。相手が入ると対戦が始まります。`);nSay(`部屋コード <b style="font-size:24px;letter-spacing:.14em">${code}</b><br>相手を待っています…`)});
  p.on('connection',c=>{if(net.peer!==p)return;if(net.conn){try{c.close()}catch(e){}return}nWire(c)});
  p.on('error',e=>{if(net.peer!==p)return;if(e.type==='unavailable-id'){nClose();nHost()}else nErr(e)});
  p.on('disconnected',()=>{if(net.peer===p&&!net.on){try{p.reconnect()}catch(e){}}})}
async function nJoin(code){code=(code||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(net.peer)return;if(code.length!==5){nInfo('5文字の部屋コードを入れてください。');return}
  begin();net.host=false;nInfo('部屋につないでいます…');nSay('部屋につないでいます…');
  try{await nLib()}catch(e){nEnd('オンライン対戦の部品を読み込めませんでした。通信環境を確かめてください。');return}
  const p=net.peer=new Peer();nUi();
  p.on('open',()=>{if(net.peer===p)nWire(p.connect('wanfighter-'+code,{reliable:true}))});
  p.on('error',e=>{if(net.peer===p)nErr(e)})}
const nCh=k=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(CHARS,k),nInt=(v,lo,hi)=>Number.isInteger(v)&&v>=lo&&v<=hi;
function nData(m){if(!m||typeof m!=='object')return;
  if(m.t==='i'){if(m.e===net.ep&&net.on&&nInt(m.f,net.f,net.f+600)&&nInt(m.r,0,127))net.in[1-net.me][m.f]=m.r;return}
  if(m.t==='c'){if(m.e===net.ep&&net.on&&nInt(m.f,net.f-1200,net.f+1200)&&m.f%120===0&&typeof m.h==='number'){net.rh[m.f]=m.h;nCheck(m.f)}return}
  if(net.host){
    if(m.t==='hello'){net.gch=nCh(m.ch)?m.ch:'tenten';nSend({t:'p',ts:performance.now()})}
    else if(m.t==='q'&&!net.on&&typeof m.ts==='number'){nStart(Math.max(0,Math.min(2000,performance.now()-m.ts)))}
  }else{
    if(m.t==='p')nSend({t:'q',ts:m.ts});
    else if(m.t==='start'&&Array.isArray(m.sel)&&nCh(m.sel[0])&&nCh(m.sel[1])&&nInt(m.delay,3,12)&&nInt(m.e,net.ep+1,net.ep+1000))nBegin(1,m)}
}
function nStart(rtt){const d=Math.max(3,Math.min(12,Math.ceil((rtt||0)/2/16.7)+2)),cfg={t:'start',e:net.ep+1,sel:[net.prev?net.prev.sel[0]:sel[0],net.gch],stage:net.prev?net.prev.stage:stage,easy:net.prev?net.prev.easy:easy,delay:d};nSend(cfg);nBegin(0,cfg)}
function nBegin(me,c){
  if(!net.prev)net.prev={mode,sel:sel.slice(),stage,easy};
  net.on=true;net.me=me;net.ep=c.e;net.delay=c.delay;net.f=0;net.sent=c.delay-1;net.in=[{},{}];net.hs={};net.rh={};net.stall=0;
  for(let i=0;i<c.delay;i++){net.in[0][i]=0;net.in[1][i]=0}
  mode='vs';sel=c.sel.slice();stage=['chigasaki','dogrun'].includes(c.stage)?c.stage:'chigasaki';easy=!!c.easy;
  seed=20261206;tick=0;sfz=0;cut=null;hitstop=0;shake=0;acc=0;ai.q=[];ai.hold=0;held.clear();tap.clear();
  newMatch();sync();renderMoves();if(!started){started=true;ov.hidden=true}lsMenu(false);nUi();
  nInfo(`オンライン対戦中です。あなたは ${me+1}P（${me?'右':'左'}側の${CHARS[sel[me]].name}）。操作はいつもの 1P と同じです。`);
  nSay(`対戦開始！ あなたは ${me+1}P（${me?'右':'左'}側の${CHARS[sel[me]].name}）`,2600)}
function nHash(){let h=net.f|0;for(const f of P){h=(Math.imul(h,31)+Math.round(f.x*8))|0;h=(Math.imul(h,31)+Math.round(f.y*8))|0;h=(Math.imul(h,31)+f.hp)|0;h=(Math.imul(h,31)+f.sf)|0}return (Math.imul(h,31)+timer)|0}
function nCheck(f){if(net.hs[f]===undefined||net.rh[f]===undefined)return;const bad=net.hs[f]!==net.rh[f];delete net.hs[f];delete net.rh[f];
  if(bad&&net.host){nSay('試合の内容がずれたため、最初からやり直します',2600);nStart((net.delay-2)*2*16.7)}}
/* 1フレーム進める。相手の入力がまだ届いていなければ進めずに待つ */
function netStep(){const N=net.f;
  if(net.sent<N+net.delay){const r=readInput(0,pads(),KM1A);tap.clear();net.sent=N+net.delay;net.in[net.me][net.sent]=r;nSend({t:'i',e:net.ep,f:net.sent,r})}
  const a=net.in[0][N],b=net.in[1][N];
  if(a===undefined||b===undefined){if(++net.stall===40)nSay('相手の通信を待っています…');return false}
  if(net.stall>=40)nSay('');net.stall=0;net.raw[0]=a;net.raw[1]=b;step();delete net.in[0][N];delete net.in[1][N];net.f++;
  if(net.f%120===0){const h=nHash();net.hs[net.f]=h;nSend({t:'c',e:net.ep,f:net.f,h});nCheck(net.f)}
  return true}
document.getElementById('nHost').addEventListener('click',()=>{if(net.on||net.peer)nInfo('すでに部屋があります。やり直すときは「切断」を押してください。');else nHost()});
document.getElementById('nJoin').addEventListener('click',()=>{if(net.on||net.peer)nInfo('すでに接続中です。やり直すときは「切断」を押してください。');else nJoin(nCode.value)});
nCode.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')document.getElementById('nJoin').click()});nCode.addEventListener('keyup',e=>e.stopPropagation());
document.getElementById('nQuit').addEventListener('click',()=>nEnd('オンライン対戦を終了しました。'));
document.getElementById('nShare').addEventListener('click',async()=>{const url=location.origin+location.pathname+'?room='+net.code;
  try{if(navigator.share){await navigator.share({title:'わんわんファイター',text:'わんわんファイターで対戦しよう！',url});return}}catch(e){if(e&&e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(url);nInfo(`招待リンクをコピーしました。部屋コード <b>${net.code}</b>`)}catch(e){nInfo(`このリンクを相手に送ってください：${url}`)}});
/* オンライン対戦中は、試合の内容が変わる設定を変えられないようにする（両方の端末で同じ試合にするため） */
document.addEventListener('click',e=>{if(!net.on)return;const t=e.target.closest&&e.target.closest('[data-p1],[data-p2],[data-st],[data-mode],[data-lv],#easy,#rst');if(t){e.stopPropagation();e.preventDefault();nInfo('オンライン対戦中は、キャラ・ステージ・モードなどは変えられません。「切断」すると変えられます。')}},true);
if(netRoom){nCode.value=netRoom;ov.querySelector('b').textContent=(coarse?'タップ':'クリック')+'してオンライン対戦に参加';ov.querySelector('span').textContent=`部屋 ${netRoom} に入ります。自分の犬は「1P」で選んだキャラになります`;
  ov.addEventListener('click',()=>{const r=netRoom;netRoom='';if(r)nJoin(r)})}
