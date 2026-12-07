/* 描画：スプライトの切り出し、ファイター・HUD・カットインなど見た目はここに集約 */
const ARW=['↙','↓','↘','←','・','→','↖','↑','↗'];
function rr(x,y,w,h,r){ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,w,h,r);else ctx.rect(x,y,w,h)}
function paw(x,y,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}
/* ---------- スプライト：各キャラのドット絵シート（assets/sprites/*_atlas.png）から切り出して描く ---------- */
const ATL={honyo:{"idle0":[0,0,89,81,43],"idle1":[91,0,88,79,43],"walk0":[181,0,89,78,43],"walk1":[272,0,89,78,43],"walk2":[363,0,89,77,43],"back0":[454,0,95,79,43],"back1":[551,0,94,78,43],"crouch":[647,0,87,64,43],"jump0":[736,0,78,79,43],"jump1":[816,0,91,78,43],"jump2":[909,0,85,73,43],"lp0":[0,83,88,80,43],"lp1":[90,83,98,78,43],"hp0":[190,83,96,82,43],"hp1":[288,83,118,81,43],"lk0":[408,83,88,81,43],"lk1":[498,83,95,80,43],"hk0":[595,83,97,82,43],"hk1":[694,83,117,98,43],"spin0":[813,83,105,80,43],"spin1":[0,183,134,99,67],"spin2":[136,183,150,104,75],"spin3":[288,183,130,92,65],"wave0":[420,183,102,81,43],"wave1":[524,183,149,90,43],"ball":[675,183,186,78,146],"hit0":[863,183,104,89,43],"hit1":[0,289,103,87,43],"down0":[105,289,99,81,49],"down1":[206,289,111,61,55],"down2":[319,289,113,51,56],"win":[434,289,120,123,60],"fxLP":[556,289,31,45,15],"fxHP":[589,289,71,84,35],"fxHK":[662,289,75,93,37],"face0":[739,289,95,95,47],"face1":[836,289,95,95,47],"face2":[0,414,95,95,47],"face3":[97,414,95,95,47],"face4":[194,414,95,95,47],"face5":[291,414,95,95,47]},tenten:{"idle0":[0,0,90,82,43],"idle1":[92,0,90,89,43],"walk0":[184,0,89,82,43],"walk1":[275,0,88,82,43],"walk2":[365,0,94,82,43],"crouch":[461,0,97,68,43],"jump0":[560,0,86,81,43],"jump1":[648,0,99,78,43],"jump2":[749,0,88,80,43],"lp0":[839,0,96,83,43],"lp1":[0,91,105,85,43],"hp0":[107,91,97,83,43],"hp1":[206,91,116,86,43],"lk0":[324,91,94,84,43],"lk1":[420,91,104,86,43],"hk0":[526,91,96,85,43],"hk1":[624,91,130,98,43],"spin0":[756,91,97,86,43],"spin1":[855,91,136,101,68],"spin2":[0,194,148,120,74],"spin3":[150,194,164,114,82],"wave0":[316,194,117,88,43],"wave1":[435,194,171,91,43],"ball":[608,194,207,105,163],"hit0":[817,194,99,93,43],"hit1":[918,194,104,85,43],"down0":[0,316,110,90,55],"down1":[112,316,110,62,55],"down2":[224,316,115,55,57],"win":[341,316,125,128,62],"fxLP":[468,316,32,41,16],"fxHP":[502,316,60,86,30],"fxHK":[564,316,67,95,33],"face0":[633,316,91,92,45],"face1":[726,316,90,92,45],"face2":[818,316,90,92,45],"face3":[910,316,92,92,46],"face4":[0,446,92,92,46],"face5":[94,446,90,92,45]}},SC=1.4,SHEETS={};
const FLASH=(a,i,l)=>{if(l>60){a[i]=255;a[i+1]=Math.min(255,a[i+1]*.35+175);a[i+2]=Math.min(255,a[i+2]*.25+95)}};
for(const [ch,C] of Object.entries(CHARS)){const im=new Image();
  im.onload=()=>{const mk=fn=>{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.drawImage(im,0,0);
    if(fn){try{const d=g.getImageData(0,0,c.width,c.height),a=d.data;for(let i=0;i<a.length;i+=4)if(a[i+3])fn(a,i,(a[i]+a[i+1]+a[i+2])/3);g.putImageData(d,0,0)}catch(e){}}return c};
    SHEETS[ch+'n']=mk(null);SHEETS[ch+'alt']=mk(C.tint);SHEETS[ch+'fl']=mk(FLASH)};
  im.src=C.atlas;C.pimg=new Image();C.pimg.src=C.portrait}
function spr(g,ch,v,n,x,y,face,sc){const m=ATL[ch][n],sh=SHEETS[ch+v];if(!m||!sh)return;g.save();g.translate(Math.round(x),Math.round(y));g.scale(face,1);g.imageSmoothingEnabled=false;
  g.drawImage(sh,m[0],m[1],m[2],m[3],-Math.round(m[4]*sc),-Math.round(m[3]*sc),Math.round(m[2]*sc),Math.round(m[3]*sc));g.restore()}
function poseOf(f){
  const m=f.mv&&f.MS[f.mv];
  switch(f.st){
    case 'idle':return Math.floor((fc+f.id*10)/24)%2?'idle1':'idle0';
    case 'walkF':return 'walk'+Math.floor(fc/7)%3;
    case 'walkB':return 'walk'+(2-Math.floor(fc/8)%3);
    case 'crouch':case 'getup':return 'crouch';
    case 'jsq':return 'jump0';case 'air':return 'jump1';case 'land':return 'jump2';
    case 'attack':{
      const on=f.sf>=m.su&&(m.air||f.sf<m.su+m.ac+(m.rc>>1));
      if(f.mv==='fb'||(f.mv==='sup'&&m.proj))return f.sf>=m.su-3&&f.sf<m.su+(m.super?20:12)?'wave1':'wave0';
      if(f.mv==='sup')return f.sf<m.su?'spin0':f.sf<m.su+m.ac?'spin'+(1+Math.floor(f.sf/2)%3):'jump2';
      if(f.mv==='dp')return f.sf<m.su?'crouch':f.y<GY&&f.vy<2?'hk1':'jump2';
      if(f.mv==='up')return f.sf<m.su?'spin0':f.sf<m.su+m.ac?'spin'+(1+Math.floor(f.sf/3)%3):'jump2';
      if(f.mv==='jL')return on?'lp1':'jump1';
      if(f.mv==='jH')return on?'hp1':'jump1';
      const k={sL:'lp',sH:'hp',cL:'lk',cH:'hk'}[f.mv];return k+(on?'1':'0')}
    case 'hitstun':return f.sf<6?'hit1':'hit0';
    case 'fall':return 'down0';
    case 'down':return f.sf<8?'down1':'down2';
    case 'ko':return 'down2';
    case 'bstun':return 'idle1';
    case 'win':return 'win';
  }
  return 'idle0'}
function drawF(f){
  /* 昇り技の上昇中は、突き上げる前足のまわりに炎の弧を重ねる */
  if(f.st==='attack'&&f.mv==='dp'&&f.sf>=f.MS.dp.su&&f.sf<f.MS.dp.su+f.MS.dp.ac){ctx.save();ctx.globalAlpha=.75;spr(ctx,f.ch,f.v,'fxHK',f.x+f.face*36,f.y-40,f.face,SC*.9);ctx.restore()}
  spr(ctx,f.ch,f.flash>0?'fl':f.v,poseOf(f),f.x,f.y,f.face,SC);
  if(f.st==='bstun'){ctx.save();ctx.translate(f.x,f.y);ctx.scale(f.face,1);ctx.globalAlpha=.75;ctx.strokeStyle='#8fd6ff';ctx.lineWidth=5;ctx.beginPath();ctx.arc(30,-58,58,-1,1);ctx.stroke();ctx.restore()}}
function faceOf(f){return f.st==='ko'?5:f.st==='win'?2:['hitstun','fall','down','bstun'].includes(f.st)?4:f.st==='attack'?3:f.hp<MAXHP*.25?4:0}
function bone(p){const o=P[p.o],sc=p.m.big?1.2:.75;if(p.m.big){ctx.globalAlpha=.35+.15*Math.sin(p.t*.6);ctx.fillStyle='#bfe6ff';ctx.beginPath();ctx.arc(p.x,p.y,52,0,7);ctx.fill();ctx.globalAlpha=1}spr(ctx,o.ch,o.v,'ball',p.x+Math.sign(p.vx)*(p.m.big?24:14),p.y+78*sc/2,Math.sign(p.vx),sc)}
function txt(s,x,y,size,align,fill,stroke){ctx.font=`${size}px DotGothic16, sans-serif`;ctx.textAlign=align;ctx.lineJoin='round';if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=Math.max(3,size/7);ctx.strokeText(s,x,y)}ctx.fillStyle=fill;ctx.fillText(s,x,y)}
function hud(){
  const bw=330,by=22,bh=22;
  for(const f of P){
    const left=f.id===0,x0=left?104:W-104-bw,r=Math.max(0,f.hp/MAXHP),rs2=Math.max(0,f.hpShow/MAXHP);
    ctx.fillStyle='#2a1d17';rr(x0-4,by-4,bw+8,bh+8,8);ctx.fill();ctx.fillStyle='#5c2a20';ctx.fillRect(x0,by,bw,bh);
    ctx.fillStyle='#ff6b4a';ctx.fillRect(left?x0+bw-bw*rs2:x0,by,bw*rs2,bh);
    const ready=rs==='fight'&&canSuper(f)&&mode!=='dummy';ctx.fillStyle=ready?(fc%20<10?'#ff5a3c':'#ffb03d'):r<.3?'#ff9b3d':'#ffd23f';ctx.fillRect(left?x0+bw-bw*r:x0,by,bw*r,bh);
    ctx.fillStyle='#ffffff40';ctx.fillRect(x0,by,bw,5);
    const ix=left?40:W-96;ctx.fillStyle='#2a1d17';rr(ix-3,11,62,62,8);ctx.fill();spr(ctx,f.ch,f.v,'face'+faceOf(f),ix+28,70,1,.63);
    txt(`${f.id+1}P ${f.C.name}`,left?x0:x0+bw,by+bh+26,20,left?'left':'right','#fff','#2a1d17');
    for(let i=0;i<2;i++){const cx=left?x0+bw-10-i*24:x0+10+i*24;ctx.fillStyle='#2a1d17';ctx.beginPath();ctx.arc(cx,by+bh+18,9,0,7);ctx.fill();if(f.wins>i)paw(cx,by+bh+18,6,'#ffd23f')}
    if(ready&&fc%40<28)txt('超必殺OK！',left?x0+bw-60:x0+60,by+bh+26,20,left?'right':'left','#ffe27a','#a3200c');
    if(f.comboT>0)txt(`${f.combo} HIT!`,left?60:W-60,130,30,left?'left':'right','#fff3c4','#a3361d');
    if(f.cxT>0){ctx.globalAlpha=Math.min(1,f.cxT/10);txt(f.cx,left?60:W-60,164,22,left?'left':'right','#bff0ff','#123a5c');ctx.globalAlpha=1}
  }
  ctx.fillStyle='#2a1d17';rr(W/2-34,12,68,46,10);ctx.fill();
  txt(mode==='dummy'?'∞':String(Math.ceil(timer/60)),W/2,48,32,'center','#fff3df');
  if(banner)txt(banner,W/2,H/2-20,banner.length>8?52:72,'center','#fff6e0','#6b2a12');
  if(rs==='match'&&rt>90)txt('弱か強ボタンで、もう一度',W/2,H/2+36,22,'center','#fff','#2a1d17');
  if(mode==='dummy')txt('練習モード：相手は動きません。体力は自動で戻ります',W/2,H-16,16,'center','#fff','#2a1d17');
  if(debug){for(const f of P){const left=f.id===0;let y=150;txt('入力（→＝前）',left?44:W-44,y-8,13,left?'left':'right','#fff','#000');
    for(const e of f.log.slice(0,12)){y+=19;txt(`${ARW[e.d-1]}${e.b===BL?' 弱':e.b===BH?' 強':e.b===BS?' 必殺':''}  ${Math.min(e.n,99)}`,left?44:W-44,y,15,left?'left':'right','#fff','#000')}}}
}
function boxes(){
  for(const f of P){const hu=hurt(f);if(hu){ctx.fillStyle='rgba(40,120,255,.3)';ctx.fillRect(hu.x,hu.y,hu.w,hu.h);ctx.strokeStyle='#2a78ff';ctx.lineWidth=1.5;ctx.strokeRect(hu.x,hu.y,hu.w,hu.h)}
    const hb=hitb(f);if(hb){ctx.fillStyle='rgba(255,40,40,.45)';ctx.fillRect(hb.x,hb.y,hb.w,hb.h);ctx.strokeStyle='#ff2a2a';ctx.strokeRect(hb.x,hb.y,hb.w,hb.h)}
    ctx.strokeStyle='#2ecc71';ctx.strokeRect(f.x-46,f.y-60,92,60);
    txt(`${f.st}${f.mv?'：'+f.MS[f.mv].n:''} ${f.sf}F`,f.x,f.y-150-f.id*18,14,'center','#fff','#000')}
  for(const p of projs){ctx.fillStyle='rgba(255,40,40,.45)';if(p.m.big)ctx.fillRect(p.x-42,p.y-38,84,76);else ctx.fillRect(p.x-26,p.y-24,52,48)}
}
function draw(){
  const sx=shake?(Math.random()-.5)*shake:0,sy=shake?(Math.random()-.5)*shake:0;
  ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#4f8a3d';ctx.fillRect(0,0,W,H);
  ctx.setTransform(1,0,0,1,sx,sy);ctx.drawImage(stageCanvas(),-6,-6,W+12,H+12);
  for(const f of P){const s=Math.max(.5,1-(GY-f.y)/300);ctx.fillStyle='rgba(30,50,20,.3)';ctx.beginPath();ctx.ellipse(f.x,GY+4,34*s,7*s,0,0,7);ctx.fill()}
  if(sfz>0){ctx.fillStyle='rgba(8,10,30,.55)';ctx.fillRect(-10,-10,W+20,H+20)}
  for(const p of projs)bone(p);
  for(const i of P[0].st==='attack'?[1,0]:[0,1])drawF(P[i]);
  for(const h of hitfx){ctx.globalAlpha=Math.min(1,h.l/6);const m=ATL[h.ch][h.n];spr(ctx,h.ch,'n',h.n,h.x,h.y+m[3]*.55,h.face,1.1)}
  for(const p of fx){ctx.globalAlpha=Math.min(1,p.l/10);paw(p.x,p.y,3+p.l/6,p.c)}ctx.globalAlpha=1;
  if(debug)boxes();
  ctx.setTransform(1,0,0,1,0,0);hud();
  if(sfz>0&&cut){const t=50-sfz,k=Math.min(1,t/8),o=Math.min(1,sfz/8),left=cut.f.id===0,C=cut.f.C,by=170,bh=190;
    ctx.globalAlpha=o;ctx.fillStyle='rgba(12,14,36,.9)';ctx.fillRect(0,by,W,bh);ctx.fillStyle='#ffd23f';ctx.fillRect(0,by,W,4);ctx.fillRect(0,by+bh-4,W,4);
    ctx.strokeStyle='rgba(255,210,63,.3)';ctx.lineWidth=2;for(let i=0;i<12;i++){const y=by+12+((i*41+t*13)%(bh-24));ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}
    const pw=200,ph=bh-16,px=left?-pw+(pw+40)*k:W-40-pw*k;
    if(C.pimg&&C.pimg.naturalWidth){ctx.save();ctx.beginPath();ctx.rect(px,by+8,pw,ph);ctx.clip();if(!left){ctx.translate(px*2+pw,0);ctx.scale(-1,1)}ctx.drawImage(C.pimg,px,by+8,pw,ph);ctx.restore()}
    const tx=left?W/2+90:W/2-90;txt('超必殺技',tx,by+66,26,'center','#ffd23f','#5a1a0a');
    txt(cut.name,tx+(left?1:-1)*(1-k)*80,by+128,cut.name.length>8?50:58,'center','#fff6e0','#c2321a');ctx.globalAlpha=1}
}
