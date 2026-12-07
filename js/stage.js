/* ステージの背景（ドッグラン・茅ヶ崎の海辺） */
function stageDogrun(){const bg=document.createElement('canvas');bg.width=W;bg.height=H;const g=bg.getContext('2d');
  const sky=g.createLinearGradient(0,0,0,GY);sky.addColorStop(0,'#ff9a5c');sky.addColorStop(.55,'#ffc888');sky.addColorStop(1,'#ffe6b8');g.fillStyle=sky;g.fillRect(0,0,W,GY);
  const sun=g.createRadialGradient(700,250,20,700,250,160);sun.addColorStop(0,'#fff6d8');sun.addColorStop(.35,'#fff1c4cc');sun.addColorStop(1,'#fff1c400');g.fillStyle=sun;g.fillRect(500,80,400,340);
  g.fillStyle='#ffffffaa';for(const [x,y,s] of [[150,110,1],[420,70,.7],[820,130,.85]]){g.beginPath();g.ellipse(x,y,60*s,16*s,0,0,7);g.ellipse(x+30*s,y-12*s,36*s,18*s,0,0,7);g.fill()}
  const hills=(y,amp,col,ph)=>{g.fillStyle=col;g.beginPath();g.moveTo(0,GY);for(let x=0;x<=W;x+=16)g.lineTo(x,y-Math.sin(x/140+ph)*amp-Math.sin(x/53+ph*2)*amp*.3);g.lineTo(W,GY);g.fill()};
  hills(330,28,'#de9a72',0);hills(368,22,'#93b56c',1.7);
  for(const [x,y,r] of [[90,330,30],[250,346,22],[560,338,28],[880,342,24]]){g.fillStyle='#6b4a32';g.fillRect(x-4,y,8,40);g.fillStyle='#5f9548';g.beginPath();g.arc(x,y-6,r,0,7);g.fill();g.fillStyle='#78ad58';g.beginPath();g.arc(x-r*.3,y-r*.45,r*.55,0,7);g.fill()}
  hills(404,12,'#71a052',3.1);
  g.fillStyle='#c48250';for(let x=10;x<W;x+=64){g.fillRect(x,396,10,56);g.fillStyle='#e0a06c';g.fillRect(x,396,10,4);g.fillStyle='#c48250'}
  g.fillRect(0,410,W,7);g.fillRect(0,432,W,7);
  g.fillStyle='#8a5a36';g.fillRect(64,352,6,48);g.fillStyle='#fff3df';g.fillRect(30,330,90,32);g.fillStyle='#5a3a24';g.font='18px DotGothic16, sans-serif';g.textAlign='center';g.fillText('ドッグラン',75,353);
  for(let i=0;i<6;i++){g.fillStyle=i%2?'#64a24e':'#5a9445';g.fillRect(0,GY+i*15,W,15)}g.fillStyle='#4f8a3d';g.fillRect(0,GY+90,W,H);g.fillStyle='#8cc66b';g.fillRect(0,GY,W,3);
  g.fillStyle='#ffffff18';for(const [x,y] of [[140,500],[180,488],[760,505],[800,492],[480,520]]){g.beginPath();g.ellipse(x,y,7,5,0,0,7);g.fill();for(const k of [-7,0,7]){g.beginPath();g.arc(x+k,y-8,2.6,0,7);g.fill()}}
  return bg}
/* 茅ヶ崎の海辺：320×180 で描いて 3 倍に拡大（ドット絵風） */
function stageChigasaki(){
  const c=document.createElement('canvas');c.width=320;c.height=180;const g=c.getContext('2d'),R=(col,x,y,w,h)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
  ['#3d8be6','#4797ee','#53a3f3','#62aff7','#74baf9','#89c6fb','#a2d3fc','#bfe2fd'].forEach((col,i)=>R(col,0,i*12,320,12));
  const cloud=(x,y,s)=>{g.fillStyle='#fff';for(const [dx,dy,r] of [[0,0,5],[7,-3,7],[15,-1,6],[22,1,4]]){g.beginPath();g.arc(Math.round(x+dx*s),Math.round(y+dy*s),Math.round(r*s),0,7);g.fill()}R('#d6ebff',Math.round(x-4*s),Math.round(y+3*s),Math.round(30*s),2)};
  cloud(36,26,1);cloud(150,16,1.2);cloud(262,34,.9);cloud(205,54,.6);
  g.fillStyle='#8aa3dc';g.beginPath();g.moveTo(0,96);g.lineTo(52,60);g.lineTo(62,60);g.lineTo(118,96);g.fill();
  g.fillStyle='#f3f7ff';g.beginPath();g.moveTo(43,66);g.lineTo(52,60);g.lineTo(62,60);g.lineTo(71,66);g.lineTo(66,65);g.lineTo(61,69);g.lineTo(57,65);g.lineTo(52,69);g.lineTo(48,65);g.fill();
  g.fillStyle='#7f9bd6';g.beginPath();g.moveTo(140,96);g.quadraticCurveTo(195,80,245,91);g.quadraticCurveTo(285,82,320,88);g.lineTo(320,96);g.fill();
  ['#2a78cf','#2f84d8','#3690de','#3f9be3','#49a6e8'].forEach((col,i)=>R(col,0,96+i*6,320,6));
  for(let i=0;i<70;i++)R(i%4?'#d8f0ff':'#ffffff',(i*53)%320,98+(i*29)%27,(i%3)+2,1);
  g.fillStyle='#3f8a52';g.beginPath();g.ellipse(258,97,22,6,0,Math.PI,0);g.fill();R('#57a865',248,92,12,1);
  g.fillStyle='#4a4652';g.beginPath();g.moveTo(184,101);g.lineTo(189,88);g.lineTo(192,79);g.lineTo(195,85);g.lineTo(198,76);g.lineTo(201,86);g.lineTo(205,101);g.fill();
  R('#6a6672',191,81,1,10);R('#6a6672',197,79,1,8);R('#4a4652',207,98,6,3);R('#4a4652',178,99,4,2);R('#ffffff',182,101,26,1);
  R('#ecd7a0',0,126,320,6);R('#d9bf82',0,131,320,1);
  R('#8c949e',0,132,320,4);R('#b1b9c1',0,132,320,1);
  const rows=[136,141,147,154,162,171,180];
  for(let r=0;r<rows.length-1;r++){const y0=rows[r],h=rows[r+1]-y0;R(r%2?'#a3abb4':'#9aa2ac',0,y0,320,h);R('#7c848e',0,y0,320,1);const tw=18+r*6,off=r%2?tw/2:0;for(let x=-tw+off;x<320;x+=tw)R('#838b95',Math.round(x),y0,1,h)}
  for(let y=96;y<132;y+=6)for(let x=262-((y/6)%2)*6;x<320;x+=12){R('#8a857c',x,y,11,5);R('#a39d93',x,y,11,1)}
  R('#6e6a62',258,92,62,4);R('#e2c48a',266,104,50,12);R('#a8834c',266,115,50,1);R('#a8834c',315,104,1,12);
  g.fillStyle='#5a3d1f';g.font='8px DotGothic16, monospace';g.textAlign='center';g.textBaseline='middle';g.fillText('CHIGASAKI',291,110);
  const palm=(x,base,h,lean)=>{for(let i=0;i<h;i++){const t=i/h;R(i%4===0?'#6d4520':'#8b5a2b',Math.round(x+lean*t*t*h*.35),base-i,3,1)}
    const tx=Math.round(x+lean*h*.35)+1,ty=base-h;
    for(const [ang,len] of [[-2.7,20],[-2.1,22],[-1.3,18],[-0.5,22],[0.15,18],[2.9,17],[0.5,14]])for(let k=0;k<len;k++)R(k%3?'#2f8a3c':'#45a852',Math.round(tx+Math.cos(ang)*k),Math.round(ty+Math.sin(ang)*k*.6+k*k*.03),2,2);
    R('#5a3a1a',tx-2,ty,2,2);R('#5a3a1a',tx+1,ty+1,2,2)};
  palm(16,134,72,1);palm(42,132,52,-.6);palm(244,134,66,1);
  const big=document.createElement('canvas');big.width=W;big.height=H;const G=big.getContext('2d');G.imageSmoothingEnabled=false;G.drawImage(c,0,0,W,H);return big}
const STG={};function stageCanvas(){if(!STG[stage])STG[stage]=stage==='dogrun'?stageDogrun():stageChigasaki();return STG[stage]}
if(document.fonts)document.fonts.ready.then(()=>{for(const k in STG)delete STG[k]});
