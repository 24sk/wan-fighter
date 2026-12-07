/* 試合の状態：選んだキャラ・ファイター・ラウンド・オンライン対戦の状態・CPU の強さ */
let sel=['honyo','tenten'],stage='chigasaki';
const mkF=id=>{const ch=sel[id],C=CHARS[ch];return{id,ch,C,MS:{...BASEMV,...C.sp},v:id===1&&sel[0]===sel[1]?'alt':'n',x:id?660:300,y:GY,vx:0,vy:0,face:id?-1:1,hp:MAXHP,hpShow:MAXHP,st:'idle',sf:0,mv:null,hitDone:false,stun:0,low:false,buf:[],log:[],prev:0,pb:null,airUsed:false,jd:5,lag:0,combo:0,comboT:0,cxT:0,cx:'',tL:-99,tH:-99,hits:0,rehit:0,superUsed:false,spH:0,flash:0,idleT:0,wins:0,}};
let P=[mkF(0),mkF(1)],projs=[],fx=[],hitfx=[],hitstop=0,shake=0,mode='cpu',debug=false,sound=true,voiceOn=true,started=false,easy=true,cpuLv='normal',bgmOn=true;
let rs='intro',rt=0,round=1,timer=99*60,banner='',ko=false,endW=-1,fc=0,ac=null;
const ai={q:[],hold:0,cur:0};
/* オンライン対戦の状態。両方の端末で同じ入力を同じフレームに流して、同じ試合を再現する（ロックステップ方式） */
const net={on:false,me:0,delay:4,ep:0,f:0,sent:0,in:[{},{}],raw:[0,0],hs:{},rh:{},stall:0,conn:null,peer:null,code:'',host:false,gch:'',prev:null};
const AIL={easy:{cc:.1,blk:.1,aa:.04,fb:.012,inc:.05,hold:1.6},normal:{cc:.45,blk:.3,aa:.14,fb:.025,inc:.12,hold:1},hard:{cc:.85,blk:.6,aa:.35,fb:.035,inc:.3,hold:.7}};
function newRound(){const w=[P[0].wins,P[1].wins];P=[mkF(0),mkF(1)];P[0].wins=w[0];P[1].wins=w[1];projs=[];fx=[];hitfx=[];hitstop=0;rt=0;timer=99*60;ko=false;banner='';ai.q=[];ai.hold=0;rs=mode==='dummy'?'fight':'intro'}
function newMatch(){P=[mkF(0),mkF(1)];round=1;newRound()}
