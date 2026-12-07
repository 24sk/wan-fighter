/* 当たり判定：やられ判定・攻撃判定・ガード・ダメージ処理と飛び道具 */
const wb=(f,b)=>({x:f.face>0?f.x+b.x:f.x-b.x-b.w,y:f.y+b.y,w:b.w,h:b.h});
const ovl=(a,b)=>a.x<b.x+b.w&&b.x<a.x+a.w&&a.y<b.y+b.h&&b.y<a.y+a.h;
const crouching=f=>f.st==='crouch'||(f.st==='attack'&&!!f.MS[f.mv].crouch)||((f.st==='bstun'||f.st==='hitstun')&&f.low);
function hurt(f){if(['down','getup','ko','fall'].includes(f.st))return null;if(f.st==='attack'&&f.MS[f.mv].inv&&f.sf<f.MS[f.mv].inv)return null;return wb(f,f.y<GY?HURT.air:crouching(f)?HURT.cr:HURT.st)}
function hitb(f){if(f.st!=='attack'||f.hitDone)return null;const m=f.MS[f.mv];if(!m.hit||f.sf<m.su||f.sf>=m.su+m.ac)return null;return wb(f,m.hit)}
function blocks(f,lv){
  if(f.y<GY||!['idle','walkB','walkF','crouch','bstun'].includes(f.st))return false;
  const d=f.buf[f.buf.length-1];if(d!==4&&d!==1)return false;
  return lv==='low'?d===1:lv==='over'?d===4:true}
function apply(a,f,m,px,py,dir,isProj){
  const wasHit=f.st==='hitstun'||f.st==='fall',floor=mode==='dummy'?1:0;
  if(blocks(f,m.lv)){
    f.low=f.buf[f.buf.length-1]===1;f.hp=Math.max(floor,f.hp-(m.chip||0));f.st='bstun';f.stun=m.bs;f.sf=0;f.mv=null;f.vx=dir*m.push*.9;
    hitstop=Math.max(hitstop,6);burst(px,py,'#9fd8ff',6);noise(.05,.18,3200);snd(760,.04,'square',.025);
    if(f.hp<=0){f.st='fall';f.vy=-7;f.vx=dir*3;f.y=Math.min(f.y,GY-1)}
  }else{
    a.combo=wasHit?a.combo+1:1;a.comboT=a.combo>1?70:0;
    const dmg=m.super?m.dmg:Math.round(m.dmg*Math.max(.4,1-.12*(a.combo-1)));
    f.low=crouching(f);f.hp=Math.max(floor,f.hp-dmg);f.flash=6;
    if(m.kd||f.y<GY||f.hp<=0){f.st='fall';f.vy=m.launch?-11:-7.5;f.vx=dir*3;f.y=Math.min(f.y,GY-1)}
    else{f.st='hitstun';f.stun=m.hs;f.vx=dir*m.push}
    f.sf=0;f.mv=null;const big=m.dmg>=80;if(big||m.kd||f.hp<=0)say(f,f.hp<=0?'kyain':'kyan');hitstop=Math.max(hitstop,big?11:8);shake=Math.max(shake,big?8:4);
    hitfx.push({ch:a.ch,n:m.fx||'fxLP',x:px,y:py,face:dir,l:14});burst(px,py,'#ffd23f',big?10:6);noise(big?.18:.1,big?.4:.28,big?900:1800);snd(big?120:200,big?.16:.09,'square',.06);
  }
  if(!isProj&&a.y>=GY&&(f.x<=SL+2||f.x>=SR-2))a.vx=-dir*m.push*.8;
}
function spawn(f,p){projs.push({o:f.id,x:f.x+f.face*(p.big?95:80),y:f.y-64,vx:p.vx*f.face,t:0,m:p,hits:0,cd:0});noise(.25,.1,1400);snd(420,.18,'triangle',.05,900)}
function updProj(){
  for(const p of projs){p.x+=p.vx;p.t++}
  for(let i=0;i<projs.length;i++)for(let j=i+1;j<projs.length;j++){const a=projs[i],b=projs[j];if(a.o!==b.o&&Math.abs(a.x-b.x)<(a.m.big||b.m.big?70:40)&&Math.abs(a.y-b.y)<40){if(!a.m.big)a.dead=1;if(!b.m.big)b.dead=1;burst((a.x+b.x)/2,a.y,'#fff',12);snd(420,.1,'triangle',.05)}}
  for(const p of projs){if(p.dead)continue;const f=P[1-p.o],hu=spinning(f)?null:hurt(f);
    const pb=p.m.big?{x:p.x-42,y:p.y-38,w:84,h:76}:{x:p.x-26,y:p.y-24,w:52,h:48};
    if(p.m.multi){if(p.cd>0)p.cd--;else if(hu&&ovl(pb,hu)){p.hits++;p.cd=p.m.gap;const last=p.hits>=p.m.multi;apply(P[p.o],f,{...p.m,kd:last,launch:last},p.x,p.y,Math.sign(p.vx),true);if(last)p.dead=1}}
    else if(hu&&ovl(pb,hu)){p.dead=1;apply(P[p.o],f,p.m,p.x,p.y,Math.sign(p.vx),true)}
    if(p.x<-60||p.x>W+60)p.dead=1}
  projs=projs.filter(p=>!p.dead)}
