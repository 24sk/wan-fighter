/* 1フレーム進める処理とラウンドの進行 */
function step(){
  const pl=pads(),live=rs==='fight',nr=net.on?net.raw:null;
  if(rs==='match'&&rt>90&&((nr?nr[0]|nr[1]:readInput(0,pl)|readInput(1,pl))&(BL|BH)))newMatch();
  const r0=!live?0:nr?nr[0]:readInput(0,pl),r1=!live?0:nr?nr[1]:mode==='vs'?readInput(1,pl):mode==='cpu'?aiRaw(P[1],P[0]):0;
  feed(P[0],r0);feed(P[1],r1);tap.clear();
  tick++;
  if(sfz>0){sfz--;if(!sfz)cut=null;return}
  if(hitstop>0){hitstop--;tickFx();return}
  rt++;
  for(const f of P)if(f.pb&&f.pb.age>6)f.pb=null;
  for(const f of P)act(f);
  for(const f of P)phys(f);
  for(const f of P){const o=P[1-f.id];if(f.y>=GY&&(NEUT.has(f.st)||f.st==='jsq')&&o.x!==f.x)f.face=o.x>f.x?1:-1}
  separate();
  const hs=[];
  for(const a of P){const b=P[1-a.id],hb=hitb(a),hu=hurt(b);if(hb&&hu&&ovl(hb,hu))hs.push([a,b,a.MS[a.mv],hb,hu])}
  for(let [a,b,m,hb,hu] of hs){a.hitDone=true;if(m.multi){a.hits++;a.rehit=m.gap;const last=a.hits>=m.multi;m={...m,kd:last,launch:last}}apply(a,b,m,(Math.max(hb.x,hu.x)+Math.min(hb.x+hb.w,hu.x+hu.w))/2,(Math.max(hb.y,hu.y)+Math.min(hb.y+hb.h,hu.y+hu.h))/2,a.face,false)}
  updProj();
  for(const f of P)adv(f);
  tickFx();roundLogic();
}
function roundLogic(){
  if(rs==='intro'){banner=rt<60?`ROUND ${round}`:'FIGHT!';if(rt===2)snd(660,.12,'square',.04,660);if(rt===60){snd(523,.1,'square',.05,523);snd(784,.25,'square',.05,800,.1)}if(rt===66)say(P[0],'wan');if(rt===78)say(P[1],'wan');if(rt>=90){rs='fight';rt=0;banner=''}return}
  if(rs==='fight'){
    if(mode==='dummy')return;
    if(timer>0)timer--;
    const k0=P[0].hp<=0,k1=P[1].hp<=0;
    if(k0||k1||timer<=0){rs='end';rt=0;ko=k0||k1;banner=ko?'K.O.':'TIME';
      endW=k0&&k1?-1:k0?1:k1?0:P[0].hp>P[1].hp?0:P[1].hp>P[0].hp?1:-1;if(endW>=0)P[endW].wins++;if(ko){snd(520,.9,'sawtooth',.06,70);noise(.5,.25,600)}else snd(300,.4,'square',.05)}
    return}
  if(rs==='end'){
    if(rt===90){banner=endW<0?'引き分け':`${endW+1}P ${P[endW].C.name}の勝ち！`;const w=P[endW];if(w&&w.y>=GY&&w.st!=='ko'){w.st='win';w.sf=0;w.mv=null;say(w,'wanwan')}}
    if(rt>=220){if(P[0].wins>=2||P[1].wins>=2){rs='match';rt=0;const w=P[0].wins>=2?0:1;banner=`${w+1}P ${P[w].C.name} 優勝！`}else{round++;newRound()}}
  }
}
