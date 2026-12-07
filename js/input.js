/* 入力：キーボード・ゲームパッドの読み取り、入力履歴、コマンド判定 */
const KM=[{u:['KeyW','TouchU'],d:['KeyS','TouchD'],l:['KeyA','TouchL'],r:['KeyD','TouchR'],a:['KeyF','TouchA'],b:['KeyG','TouchB'],s:['KeyH','TouchS']},{u:['ArrowUp'],d:['ArrowDown'],l:['ArrowLeft'],r:['ArrowRight'],a:['KeyK','Period','Numpad1'],b:['KeyL','Slash','Numpad2'],s:['Semicolon','Numpad3']}];
/* 1人で遊ぶとき（CPU対戦・練習）は、矢印キー＋Z/X/C でも 1P を操作できる */
const KM1A={u:['KeyW','TouchU','ArrowUp'],d:['KeyS','TouchD','ArrowDown'],l:['KeyA','TouchL','ArrowLeft'],r:['KeyD','TouchR','ArrowRight'],a:['KeyF','TouchA','KeyZ','KeyK','Period'],b:['KeyG','TouchB','KeyX','KeyL','Slash'],s:['KeyH','TouchS','KeyC','Semicolon','Numpad3']};
const GK=new Set([...KM.flatMap(m=>Object.values(m).flat()),...Object.values(KM1A).flat()]),held=new Set(),tap=new Set();
function pads(){try{return navigator.getGamepads?[...navigator.getGamepads()].filter(Boolean):[]}catch(e){return[]}}
/* 必殺技ショートカット：1つのキーで、その必殺技のコマンド入力を数フレームかけて自動で流す。
   ボタン入力として流すだけなので、コマンド入力と同じ判定・キャンセルが効き、オンライン対戦でもずれない。
   SCM の並び順が設定画面の行の順番。b は弱（BL）か強（BH） */
const SCM=[{k:'fb',b:BL,n:'飛び道具・弱'},{k:'fb',b:BH,n:'飛び道具・強'},{k:'up',b:BL,n:'スピン・弱'},{k:'up',b:BH,n:'スピン・強'},{k:'dp',b:BL,n:'ライジング・弱'},{k:'dp',b:BH,n:'ライジング・強'},{k:'su',b:BH,n:'超必殺技'}];
const SC_DEF=[['Digit1','Digit2','Digit3','Digit4','Digit5','Digit6','Digit7'],['Numpad4','Numpad5','Numpad6','Numpad7','Numpad8','Numpad9','Numpad0']];
let scKeys=SC_DEF.map(a=>a.slice());
const scQ=[{pend:null,list:[]},{pend:null,list:[]}];
/* fw＝前、bk＝後ろ（押した時の向きで決まる） */
function scSeq(k,b,fw,bk){return k==='fb'?[D,D|fw,fw,fw|b]:k==='up'?[D,D|bk,bk,bk|b]:k==='dp'?[fw,D,D|fw,D|fw|b]:[D,D|fw,fw,D,D|fw,fw|b]}
function readInput(i,pl,mm){
  const q=scQ[i];
  if(q.pend){const f=net.on?P[net.me]:P[i],fw=f.face>0?R:L,bk=f.face>0?L:R;q.list=scSeq(q.pend.k,q.pend.b,fw,bk);q.pend=null}
  if(q.list.length)return q.list.shift();
  const m=mm||(i===0&&mode!=='vs'?KM1A:KM[i]),h=k=>m[k].some(c=>held.has(c)||tap.has(c));
  let r=(h('u')?U:0)|(h('d')?D:0)|(h('l')?L:0)|(h('r')?R:0)|(h('a')?BL:0)|(h('b')?BH:0)|(h('s')?BS:0);
  const p=pl[i];
  if(p){const ax=p.axes[0]||0,ay=p.axes[1]||0,b=n=>!!(p.buttons[n]&&p.buttons[n].pressed);
    if(ax<-.5||b(14))r|=L;if(ax>.5||b(15))r|=R;if(ay<-.5||b(12))r|=U;if(ay>.5||b(13))r|=D;if(b(0)||b(2))r|=BL;if(b(1)||b(3))r|=BH;if(b(4)||b(5))r|=BS}
  if((r&(L|R))===(L|R))r&=~(L|R);if((r&(U|D))===(U|D))r&=~(U|D);return r}
const npad=(r,f)=>{let h=(r&R?1:0)-(r&L?1:0);if(f<0)h=-h;return 5+h+((r&U?1:0)-(r&D?1:0))*3};
function feed(f,raw){
  const d=npad(raw,f.face);f.buf.push(d);if(f.buf.length>30)f.buf.shift();
  const pr=(raw&BS&&!(f.prev&BS))?BS:(raw&BH&&!(f.prev&BH))?BH:(raw&BL&&!(f.prev&BL))?BL:0;
  if(pr)f.pb={b:pr,age:0};else if(f.pb&&!hitstop)f.pb.age++;
  const last=f.log[0];
  if(last&&last.d===d&&!pr)last.n++;else{f.log.unshift({d,b:pr,n:1});if(f.log.length>14)f.log.pop()}
  if(raw&BL&&!(f.prev&BL))f.tL=tick;if(raw&BH&&!(f.prev&BH))f.tH=tick;
  f.prev=raw}
const SEQ={up:[2,1,4],fb:[2,3,6],dp:[6,2,3],su:[2,3,6,2,3,6]};
let tick=0,sfz=0,cut=null;
const canSuper=f=>mode==='dummy'||(f.hp<=MAXHP*.3&&!f.superUsed);
function superReq(f,pr){if(!pr||!canSuper(f))return false;
  if(pr!==BS&&cmdAt(f,SEQ.su,easy?50:40)>=0)return true;
  return easy&&Math.abs(f.tL-f.tH)<=3&&tick-Math.max(f.tL,f.tH)<=3}
function cmdAt(f,seq,w){let i=seq.length-1,end=-1;const n=f.buf.length;for(let k=n-1;k>=Math.max(0,n-w);k--){if(f.buf[k]===seq[i]){if(end<0)end=k;if(--i<0)return end}}return -1}
/* いちばん新しく完成したコマンドを選ぶ（前歩きからの ↓↘→ が昇り技に、→↓↘ が飛び道具に化けない） */
function special(f){const w=easy?28:20,a=cmdAt(f,SEQ.up,w),c=cmdAt(f,SEQ.dp,w);let b=-1;if(!projs.some(p=>p.o===f.id)){b=cmdAt(f,SEQ.fb,w);if(easy)b=Math.max(b,cmdAt(f,[2,6],w))}const t=Math.max(a,b,c);if(t<0)return null;return t===c?'dp':t===a?'up':'fb'}
function bsMove(f,d){if(!easy)return null;if(d<=3)return 'dp';if(d===6||d===9)return 'up';return projs.some(p=>p.o===f.id)?null:'fb'}
const pick=(f,pr,d)=>pr===BS?bsMove(f,d):special(f);
