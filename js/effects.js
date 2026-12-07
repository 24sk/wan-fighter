/* 演出：パーティクル、効果音、鳴き声の合成、BGM */
function burst(x,y,c,n){for(let i=0;i<n;i++){const a=Math.random()*6.283,s=2+Math.random()*5;fx.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:16+Math.random()*6,c})}}
function tickFx(){for(const p of fx){p.x+=p.vx;p.y+=p.vy;p.vx*=.86;p.vy*=.86;p.l--}fx=fx.filter(p=>p.l>0);for(const h of hitfx)h.l--;hitfx=hitfx.filter(h=>h.l>0);for(const f of P)if(f.say&&--f.say.l<=0)f.say=null;if(shake>0)shake--}
function snd(fr,d,type,v,to,dl){if(!ac||!sound)return;try{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+(dl||0);o.type=type;o.frequency.setValueAtTime(fr,t);o.frequency.exponentialRampToValueAtTime(Math.max(40,to||fr*.5),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.02)}catch(e){}}
let nb=null;
/* 鳴き声：のこぎり波を声道っぽいフィルタ（フォルマント）に通して、短い息の音を重ねる */
function bark(f0,dur,v,dl,shape){
  if(!ac||!voiceOn)return;
  try{const t=ac.currentTime+(dl||0),o=ac.createOscillator(),g=ac.createGain(),b1=ac.createBiquadFilter(),b2=ac.createBiquadFilter();
    o.type='sawtooth';const fq=o.frequency;
    if(shape==='kyan'){fq.setValueAtTime(f0*1.3,t);fq.linearRampToValueAtTime(f0*2.1,t+dur*.3);fq.exponentialRampToValueAtTime(f0*1.2,t+dur)}
    else if(shape==='kyain'){fq.setValueAtTime(f0*1.4,t);fq.linearRampToValueAtTime(f0*2.2,t+.12);for(let k=1;k<9;k++)fq.linearRampToValueAtTime(f0*(2.1-k*.13)*(k%2?1.04:.96),t+.12+k*(dur-.12)/8)}
    else if(shape==='grr'){fq.setValueAtTime(f0*.32,t);fq.linearRampToValueAtTime(f0*.28,t+dur)}
    else if(shape==='howl'){fq.setValueAtTime(f0*.75,t);fq.linearRampToValueAtTime(f0*1.45,t+.28);for(let k=1;k<10;k++)fq.linearRampToValueAtTime(f0*(1.45-k*.045)*(k%2?1.03:.97),t+.28+k*(dur-.28)/9)}
    else{fq.setValueAtTime(f0*.85,t);fq.linearRampToValueAtTime(f0*1.3,t+dur*.22);fq.exponentialRampToValueAtTime(f0*.62,t+dur)}
    b1.type='bandpass';b1.frequency.setValueAtTime(shape==='grr'?500:f0*2.3,t);b1.Q.value=2.2;b2.type='bandpass';b2.frequency.value=shape==='grr'?1200:f0*4.4;b2.Q.value=3;
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(v*.55,t+dur*.55);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    if(shape==='grr'){const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=28;lg.gain.value=v*.5;l.connect(lg).connect(g.gain);l.start(t);l.stop(t+dur)}
    o.connect(b1).connect(g);o.connect(b2).connect(g);g.connect(ac.destination);o.start(t);o.stop(t+dur+.02);
    if(!nb){nb=ac.createBuffer(1,ac.sampleRate*.5|0,ac.sampleRate);const a=nb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
    const n=ac.createBufferSource(),hp=ac.createBiquadFilter(),ng=ac.createGain();n.buffer=nb;hp.type='highpass';hp.frequency.value=1800;
    ng.gain.setValueAtTime(v*.45,t);ng.gain.exponentialRampToValueAtTime(.0001,t+.05);n.connect(hp).connect(ng).connect(ac.destination);n.start(t);n.stop(t+.06)
  }catch(e){}}
/* 「ニョ」「ホ」の合成。声道の共鳴（フォルマント）を動かして作る。
   ニョ：小さくこもった n（基音だけの鼻声）→ 第2共鳴が高い y → o へ滑らせる。ホ：息の音のあとに o。
   tail は最後を伸ばし、ゆっくりしたビブラートで下げる（細かく揺らすと巻き舌のガルルに聞こえるため） */
function nyo(f0,dur,v,dl,syl,tail){
  if(!ac||!voiceOn)return;
  try{const t=ac.currentTime+(dl||0),o=ac.createOscillator(),g=ac.createGain(),fq=o.frequency,ho=syl==='ho',vs=ho?.035:.06;o.type='sawtooth';
    fq.setValueAtTime(f0,t);fq.linearRampToValueAtTime(f0*1.06,t+vs+.04);
    if(tail){fq.linearRampToValueAtTime(f0*1.1,t+dur*.35);fq.exponentialRampToValueAtTime(f0*.82,t+dur);
      const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=5.5;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f0*.025,t+dur*.5);l.connect(lg).connect(fq);l.start(t);l.stop(t+dur+.02)}
    else fq.exponentialRampToValueAtTime(f0*.94,t+dur);
    const of1=Math.max(560,f0*.9);
    /* [n, y, o, Q, 音量]。高い声でも o が出るよう第1共鳴は基音の近くに置く */
    for(const [a,b,c,q,lv] of [[f0,320,of1,2.5,1.1],[1200,2500,950,5,1.4],[2900,3000,2800,8,.35]]){
      const bp=ac.createBiquadFilter(),bg=ac.createGain(),bf=bp.frequency;bp.type='bandpass';bp.Q.value=q;bg.gain.value=lv;
      if(ho)bf.setValueAtTime(c,t);else{bf.setValueAtTime(a,t);bf.setValueAtTime(a,t+.04);bf.linearRampToValueAtTime(b,t+.065);bf.setValueAtTime(b,t+.08);bf.linearRampToValueAtTime(c,t+.13)}
      o.connect(bp).connect(bg).connect(g)}
    const gg=g.gain;gg.setValueAtTime(.0001,t);
    if(ho)gg.setValueAtTime(.0001,t+.03);else{gg.exponentialRampToValueAtTime(v*.18,t+.012);gg.setValueAtTime(v*.18,t+.04)}
    gg.exponentialRampToValueAtTime(v,t+vs+.025);gg.exponentialRampToValueAtTime(v*.65,t+dur*.75);gg.exponentialRampToValueAtTime(.0001,t+dur);
    g.connect(ac.destination);o.start(t);o.stop(t+dur+.02);
    if(ho){if(!nb){nb=ac.createBuffer(1,ac.sampleRate*.5|0,ac.sampleRate);const a=nb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
      const n=ac.createBufferSource(),bp=ac.createBiquadFilter(),ng=ac.createGain();n.buffer=nb;bp.type='bandpass';bp.frequency.value=1100;bp.Q.value=1.2;
      ng.gain.setValueAtTime(.0001,t);ng.gain.exponentialRampToValueAtTime(v*.9,t+.015);ng.gain.exponentialRampToValueAtTime(.0001,t+.06);n.connect(bp).connect(ng).connect(ac.destination);n.start(t);n.stop(t+.07)}
  }catch(e){}}
/* ニョ系の声は [遅れ, 長さ, 音節, 高さの倍率] */
const VOICE={nyo:['ニョ！',[[0,.2,'nyo',1.15]]],honyonyonyo:['ホニョニョニョ〜',[[0,.12,'ho',1],[.13,.12,'nyo',1.08],[.26,.12,'nyo',1.16],[.39,.6,'nyo',1.26]]],
  honyo:['ホニョッ！',[[0,.1,'ho',1],[.11,.2,'nyo',1.22]]],wan:['ワン！',[[0,.17]]],wanwan:['ワンワン！',[[0,.15],[.2,.17]]],kyan:['キャン！',[[0,.12]]],kyain:['キャイーン…',[[0,.75]]],grr:['ガルル…',[[0,.4]]],howl:['ワオーン！',[[0,1.1]]],arf:['ワウッ！',[[0,.13]]]};
function say(f,kind){const [txt,parts]=VOICE[kind],f0=f.C.voice*(f.v==='alt'?.88:1);
  f.say={t:txt,l:kind==='kyain'?80:kind==='honyonyonyo'?60:40};
  if(parts[0][2]){parts.forEach(([dl,d,syl,pm],i)=>nyo(f0*.75*pm,d,.28,dl,syl,parts.length>1&&i===parts.length-1));return}
  for(const [dl,d] of parts)bark(f0,d,kind==='grr'?.28:.22,dl,kind==='wanwan'||kind==='arf'?'wan':kind)}
function noise(d,v,fq){if(!ac||!sound)return;try{if(!nb){nb=ac.createBuffer(1,ac.sampleRate*.5|0,ac.sampleRate);const a=nb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}const src=ac.createBufferSource(),bp=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime;src.buffer=nb;bp.type='bandpass';bp.frequency.value=fq;bp.Q.value=.8;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);src.connect(bp).connect(g).connect(ac.destination);src.start(t);src.stop(t+d+.02)}catch(e){}}
/* BGM：小さなチップチューンを先読みでスケジュール */
const MEL=[12,null,15,12,10,null,7,10,12,null,15,17,19,null,17,15,12,null,15,12,10,null,7,5,7,null,10,7,3,null,null,null];
const BASS=[0,null,12,null,0,null,12,null,-4,null,8,null,-2,null,10,null];
let bgmNext=0,bgmStep=0;
function tone(fr,t,d,type,v){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(fr,t);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.02)}
setInterval(()=>{if(!ac||!bgmOn||!started||document.hidden)return;try{const now=ac.currentTime,sp=60/148/2;if(bgmNext<now)bgmNext=now+.05;while(bgmNext<now+.25){const m=MEL[bgmStep%32],b=BASS[bgmStep%16];if(m!=null)tone(220*2**(m/12),bgmNext,sp*.85,'square',.016);if(b!=null)tone(110*2**(b/12),bgmNext,sp*.9,'triangle',.06);bgmNext+=sp;bgmStep++}}catch(e){}},60);
