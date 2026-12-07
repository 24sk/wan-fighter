/* キャラクター紹介カードと技表（ページ下部） */
/* キャラクター紹介：全キャラ分のカードを作り、ゲームと同じスプライトで動かす */
const cardsEl=document.getElementById('cards'),esc=v=>String(v).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
cardsEl.innerHTML=Object.entries(CHARS).map(([ch,C])=>`<div class="ch"><div class="ptw"><canvas data-ch="${ch}" width="960" height="400" aria-label="${esc(C.name)}のキャラクターシート"></canvas></div><div>
  <h2>${esc(C.name)}（${esc(C.en)}）</h2><dl class="pf">
  <dt>犬種</dt><dd>${esc(C.prof[0])}のミックス</dd><dt>年齢・性別</dt><dd>${esc(C.prof[1])}</dd><dt>見た目</dt><dd>${esc(C.prof[2])}</dd>
  <dt>戦い方</dt><dd>${esc(C.style)}</dd>
  <dt>必殺技</dt><dd><b>${esc(C.sp.fb.n)}</b>（${esc(C.sp.fb.c)}）：${esc(C.note.fb)}<br><b>${esc(C.sp.up.n)}</b>（${esc(C.sp.up.c)}）：${esc(C.note.up)}<br><b>${esc(C.sp.dp.n)}</b>（${esc(C.sp.dp.c)}）：${esc(C.note.dp)}</dd>
  <dt>超必殺技</dt><dd><b>${esc(C.sp.sup.n)}</b>（${esc(C.sp.sup.c)}、体力3割以下で1ラウンド1回）：${esc(C.note.sup)}</dd>
  <dt>2Pカラー</dt><dd>${esc(C.alt)}</dd></dl></div></div>`).join('');
const PTS=[...cardsEl.querySelectorAll('canvas')].map(c=>({ch:c.dataset.ch,g:c.getContext('2d')}));
function portrait(){for(const {ch,g:g2} of PTS){const C=CHARS[ch];
  g2.setTransform(1,0,0,1,0,0);const gr=g2.createLinearGradient(0,0,0,400);gr.addColorStop(0,'#1c1f3a');gr.addColorStop(1,'#2b2346');g2.fillStyle=gr;g2.fillRect(0,0,960,400);
  if(C.pimg&&C.pimg.complete&&C.pimg.naturalWidth){g2.fillStyle='#f6c64a';g2.fillRect(20,26,328,348);g2.drawImage(C.pimg,24,30,320,340)}
  g2.textAlign='left';g2.fillStyle='#ffd23f';g2.font='52px DotGothic16, sans-serif';g2.fillText(C.en,388,86);
  g2.fillStyle='#fff3df';g2.font='20px DotGothic16, sans-serif';g2.fillText(`${C.name} ／ ${C.prof[0]} ／ ${C.prof[1]}`,390,122);
  /* 待機・3つの必殺技・勝利を並べる。スピンとライジングは浮いた高さで描き、地面に影を落とす。
     技名はキャラ名を省いても5文字以上残るときだけ省く（ホニョスピンアタック→スピンアタック、ホニョ波はそのまま） */
  const sn=n=>{const t=n.replace(C.name,'').replace(/^・/,'');return t.length>=5?t:n},sc=.72,
    bob=Math.abs(Math.sin(fc/14)),
    poses=[['待機','idle'+Math.floor(fc/24)%2,425,0],[sn(C.sp.fb.n),'wave1',535,0],[sn(C.sp.up.n),'spin'+(1+Math.floor(fc/5)%3),690,C.sp.up.float*.7],
      [sn(C.sp.dp.n),'hk1',815,18+bob*26],['勝利','win',915,0]];
  for(const [lb,n,x,up] of poses){const y=318-up;
    g2.fillStyle='#00000040';g2.beginPath();g2.ellipse(x,318,40*(1-up/160),6,0,0,7);g2.fill();
    if(n==='hk1'){g2.save();g2.globalAlpha=.75;spr(g2,ch,'n','fxHK',x+26,y-28,1,sc*.9);g2.restore()}
    spr(g2,ch,'n',n,x,y,1,sc);
    g2.font='16px DotGothic16, sans-serif';g2.textAlign='center';g2.fillStyle='#fff3df';g2.fillText(lb,x,356)}}
}
function card(){renderMoves()}
const dmgOf=m=>{const x=m.proj||m;return x.dmg+(x.multi?'×'+x.multi:'')};
function renderMoves(){const C=CHARS[sel[0]];document.getElementById('mv-name').textContent=C.name;
  document.getElementById('mvt').innerHTML=Object.values({...BASEMV,...C.sp}).map(m=>`<tr><td>${m.n}</td><td>${m.c}</td><td class="n">${m.su+1}F</td><td class="n">${m.hv&&m.hv.ac?`${m.ac}／${m.hv.ac}`:m.ac||'—'}</td><td class="n">${m.air?'着地まで':m.rc}</td><td class="n">${m.hv?`弱${dmgOf(m)}／強${dmgOf({...m,...m.hv})}`:dmgOf(m)}</td><td>${LV[m.lv]}</td><td>${m.chain?'連打・必殺技':m.cancel?'必殺技':'—'}</td></tr>`).join('')}
