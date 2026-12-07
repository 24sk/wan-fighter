/* 状態遷移：技の開始、待機・歩き・ジャンプ・攻撃・のけぞり・ダウンなどのステートマシンと物理 */
const NEUT=new Set(['idle','walkF','walkB','crouch']);
function start(f,k){let m=f.MS[k];f.mv=k;f.st='attack';f.sf=0;f.hitDone=false;f.hits=0;f.rehit=0;if(m.hv){f.spH=f.pb&&f.pb.b===BL?0:1;if(!m.proj)m=f.MS[k]={...m,...(f.spH?m.hv:f.C.sp[k])}}f.pb=null;if(m.air)f.airUsed=true;else f.vx=0;if(k==='fb'||k==='up'||k==='dp'||k==='sup')f.buf=[];
  if(m.super){f.superUsed=true;sfz=50;cut={f,name:m.n};say(f,'howl');snd(220,.6,'sawtooth',.05,880)}}
function act(f){
  const d=f.buf[f.buf.length-1]||5,pr=f.pb&&f.pb.age<=5?f.pb.b:0,m=f.mv&&f.MS[f.mv];
  if(f.st==='jsq'){if(d===9||d===6||d===3)f.jd=9;else if(d===7||d===4||d===1)f.jd=7;return}
  if(pr&&f.y>=GY&&(NEUT.has(f.st)||(f.st==='attack'&&!m.super&&!m.air&&(f.sf<=3||(m.cancel&&f.hitDone&&f.sf<m.su+m.ac+8))))&&superReq(f,pr)){const wc=f.st==='attack'&&m.cancel&&f.hitDone;start(f,'sup');if(wc){f.cxT=60;f.cx='超必殺キャンセル！！'}return}
  if(f.st==='attack'&&m.cancel&&f.hitDone&&pr&&f.sf<m.su+m.ac+8){
    const s=pick(f,pr,d);
    if(s){start(f,s);f.cxT=50;f.cx='必殺技キャンセル！';return}
    if(m.chain&&pr===BL&&f.sf>=m.su+m.ac-1){start(f,d<=3?'cL':'sL');f.cxT=40;f.cx='連打キャンセル';return}
  }
  if(NEUT.has(f.st)){
    if(pr){const s=pick(f,pr,d);if(!s&&pr===BS)f.pb=null;else{start(f,s||(d<=3?(pr===BH?'cH':'cL'):(pr===BH?'sH':'sL')));return}}
    if(d>=7){f.st='jsq';f.sf=0;f.jd=d;f.vx=0;return}
    if(d<=3){if(f.st!=='crouch'){f.st='crouch';f.sf=0}f.vx=0;return}
    if(d===6){f.st='walkF';f.vx=f.C.walk*f.face}else if(d===4){f.st='walkB';f.vx=-f.C.back*f.face}else{f.st='idle';f.vx=0}
    return}
  if(f.st==='air'&&pr&&pr!==BS&&!f.airUsed)start(f,pr===BH?'jH':'jL');
}
function adv(f){
  f.sf++;if(f.flash>0)f.flash--;if(f.comboT>0)f.comboT--;if(f.cxT>0)f.cxT--;
  const m=f.mv&&f.MS[f.mv];
  switch(f.st){
    case 'jsq':if(f.sf>=4){snd(240,.09,'square',.025,520);f.st='air';f.sf=0;f.vy=-15;f.vx=(f.jd===9?4.2:f.jd===7?-4.2:0)*f.face;f.airUsed=false;f.y=GY-1}break;
    case 'attack':
      if(f.sf===1){if(f.mv==='fb')say(f,f.C.vo?.fb||'wan');else if(f.mv==='up')say(f,f.C.vo?.up||'grr');else if(f.mv==='dp')say(f,f.C.vo?.dp||'arf');else if(f.mv==='sH'&&rnd()<.35)say(f,'arf')}
      if(m.proj&&f.sf===m.su)spawn(f,m.hv&&f.spH?{...m.proj,...m.hv}:m.proj);
      if(m.rise&&f.sf===m.su){f.vy=-m.rise;f.vx=m.fwd*f.face;f.y=GY-1;noise(.12,.16,2400);snd(300,.18,'square',.04,1100)}
      if(m.dash){if(f.sf>=m.su&&f.sf<m.su+m.ac)f.vx=m.dash*f.face;else if(f.sf===m.su+m.ac)f.vx=m.float?f.vx*.3:0}
      if(m.float&&f.sf===m.su){f.y=GY-1;noise(.3,.14,900)}
      if(m.multi&&f.hitDone&&f.hits<m.multi&&--f.rehit<=0)f.hitDone=false;
      if(m.air){if(f.sf>=m.su+m.ac){f.st='air';f.mv=null}}
      else if(f.sf>=m.su+m.ac+m.rc&&f.y>=GY){f.st='idle';f.mv=null}
      break;
    case 'hitstun':case 'bstun':if(--f.stun<=0){f.st='idle';f.sf=0}break;
    case 'down':if(f.sf>=36){f.st='getup';f.sf=0}break;
    case 'getup':if(f.sf>=14){f.st='idle';f.sf=0}break;
    case 'land':if(f.sf>=f.lag){f.st='idle';f.sf=0}break;
  }
  if(f.st==='idle'){if(++f.idleT>50&&mode==='dummy')f.hp=MAXHP}else f.idleT=0;
  if(!['hitstun','fall','bstun'].includes(f.st))f.hpShow+=(f.hp-f.hpShow)*.08;
}
function phys(f){
  const walking=f.st==='walkF'||f.st==='walkB';
  f.x+=f.vx;
  /* 竜巻スピン中は重力をかけず、float の高さまで浮いたまま進む */
  if(spinning(f)){f.y+=(GY-f.MS[f.mv].float-f.y)*.35;f.vy=0;f.x=Math.max(SL,Math.min(SR,f.x));return}
  if(f.y<GY){f.vy+=GRAV;f.y+=f.vy;if(f.y>=GY){f.y=GY;f.vy=0;land(f)}}
  else if(!walking)f.vx*=.8;
  f.x=Math.max(SL,Math.min(SR,f.x));
}
const spinning=f=>{if(f.st!=='attack'||!f.mv)return false;const m=f.MS[f.mv];return !!m.float&&f.sf>=m.su&&f.sf<m.su+m.ac};
function land(f){
  if(f.st==='fall'){f.st=f.hp<=0?'ko':'down';f.sf=0;f.vx=0;shake=Math.max(shake,5);snd(80,.12,'triangle',.12);noise(.14,.22,400);return}
  if(f.st==='attack'||f.st==='air'){const lm=f.mv&&f.MS[f.mv];f.lag=lm&&(lm.rise||lm.float)?lm.rc:3;f.st='land';f.sf=0;f.mv=null;f.vx=0}
}
function separate(){
  const [a,b]=P;if(['down','ko'].includes(a.st)||['down','ko'].includes(b.st)||Math.abs(a.y-b.y)>95)return;
  const dx=b.x-a.x,ov=92-Math.abs(dx);if(ov<=0)return;
  const s=dx>0?1:dx<0?-1:a.face;a.x-=s*ov/2;b.x+=s*ov/2;
  if(a.x<SL||a.x>SR){a.x=Math.max(SL,Math.min(SR,a.x));b.x=a.x+s*92}
  if(b.x<SL||b.x>SR){b.x=Math.max(SL,Math.min(SR,b.x));a.x=b.x-s*92}
}
