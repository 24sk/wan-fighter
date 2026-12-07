/* CPU の思考 */
function aiRaw(f,o){
  const fw=f.face>0?R:L,bk=f.face>0?L:R,Q=AIL[cpuLv];
  if(ai.q.length)return ai.q.shift();
  if(ai.hold>0){ai.hold--;return ai.cur}
  const dist=Math.abs(o.x-f.x),om=o.st==='attack'?o.MS[o.mv]:null,mine=projs.some(p=>p.o===f.id);
  if(f.st==='attack'&&f.hitDone&&f.MS[f.mv].cancel&&rnd()<Q.cc){if(f.MS[f.mv].chain&&rnd()<.5){ai.q=[D|BL,D,D];return D}ai.q=[D|fw,fw,fw|BH,0];return D}
  if(!NEUT.has(f.st))return 0;
  if(canSuper(f)&&mode!=='dummy'&&dist<340&&rnd()<.03){ai.q=[D|fw,fw,D,D|fw,fw|BH,0];return D}
  const inc=projs.find(p=>p.o===o.id&&Math.sign(f.x-p.x)===Math.sign(p.vx)&&Math.abs(p.x-f.x)<260);
  if(inc&&rnd()<Q.inc){const r=rnd();if(r<.35){ai.q=[U|fw,U|fw,U|fw];return 0}ai.cur=bk;ai.hold=22;return bk}
  if(om&&dist<240&&rnd()<Q.blk){ai.cur=om.lv==='low'?D|bk:bk;ai.hold=16;return ai.cur}
  if(o.y<GY-30&&dist<200&&rnd()<Q.aa){if(rnd()<.5){ai.q=[D,D|fw|(rnd()<.5?BL:BH),0];return fw}ai.q=[D|BH,D,0];return D}
  if(dist>150&&dist<320&&rnd()<Q.fb*.6){ai.q=[D|bk,bk,bk|BH,0];return D}
  if(dist>330&&!mine&&rnd()<Q.fb){ai.q=[D|fw,fw,fw|BL,0];return D}
  if(dist>110){const r=rnd();if(r<.012){ai.q=[U|fw,U|fw];return U|fw}ai.cur=r<.8?fw:r<.92?0:bk;ai.hold=Math.round((6+rnd()*10)*Q.hold);return ai.cur}
  const r=rnd();
  if(r<.22)ai.q=[BL,0,0];else if(r<.4)ai.q=[D|BL,D,D];else if(r<.5)ai.q=[BH,0];else if(r<.58)ai.q=[D|BH,D];
  else if(r<.7){ai.cur=bk;ai.hold=10}else if(r<.8){ai.cur=D|bk;ai.hold=12}else{ai.cur=0;ai.hold=Math.round(6*Q.hold)}
  return 0}
