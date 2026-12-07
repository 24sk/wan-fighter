/* 必殺技キーの設定：必殺技（弱・強別）ごとにキーを割り当てる表と、押されたキーから必殺技を出す処理 */
const SCK='wanfighter-keys';
try{const v=JSON.parse(localStorage.getItem(SCK)||'null');
  if(Array.isArray(v)&&v.length===2)scKeys=v.map((a,i)=>SCM.map((_,j)=>Array.isArray(a)&&(a[j]===null||typeof a[j]==='string'&&/^[A-Za-z0-9]{1,24}$/.test(a[j])&&!GK.has(a[j]))?a[j]:SC_DEF[i][j]))}catch(e){}
function scSave(){try{localStorage.setItem(SCK,JSON.stringify(scKeys))}catch(e){}}
/* キーの表示名：KeyQ→Q、Digit1→1、Numpad4→テンキー4 */
const keyName=c=>!c?'なし':/^Key.$/.test(c)?c.slice(3):/^Digit.$/.test(c)?c.slice(5):/^Numpad/.test(c)?'テンキー'+c.slice(6).replace('Add','+').replace('Subtract','-').replace('Multiply','*').replace('Divide','/').replace('Decimal','.').replace('Enter','Enter'):({Space:'スペース',ShiftLeft:'左Shift',ShiftRight:'右Shift',ControlLeft:'左Ctrl',ControlRight:'右Ctrl',AltLeft:'左Alt',AltRight:'右Alt',BracketLeft:'[',BracketRight:']',Backquote:'`',Minus:'-',Equal:'=',Quote:"'",Comma:',',Backslash:'\\',IntlRo:'ろ',IntlYen:'￥'})[c]||c;
const sckT=document.getElementById('sckT'),sckM=document.getElementById('sckM');
let scCap=null;/* キー入力待ちの欄 {p,j} */
function scRender(){
  sckT.innerHTML=`<thead><tr><th>必殺技</th><th>1P</th><th>2P</th></tr></thead><tbody>${SCM.map((s,j)=>`<tr><td>${s.n}</td>${[0,1].map(p=>`<td><button class="bt solo sckb" data-p="${p}" data-j="${j}" aria-pressed="${!!(scCap&&scCap.p===p&&scCap.j===j)}">${scCap&&scCap.p===p&&scCap.j===j?'キーを押す…':keyName(scKeys[p][j])}</button></td>`).join('')}</tr>`).join('')}</tbody>`}
function scMsg(t){sckM.textContent=t}
const SC_MSG='欄を押してから、割り当てたいキーを押してください。Delete か Backspace で外す、Esc でやめる。2P の欄は2人対戦のときに使えます。';
sckT.addEventListener('click',e=>{const b=e.target.closest('.sckb');if(!b)return;const p=+b.dataset.p,j=+b.dataset.j;
  scCap=scCap&&scCap.p===p&&scCap.j===j?null:{p,j};held.clear();scRender();scMsg(scCap?`「${SCM[j].n}」（${p+1}P）に割り当てるキーを押してください。`:SC_MSG);if(scCap)sckT.querySelector(`[data-p="${p}"][data-j="${j}"]`).focus()});
document.getElementById('sckR').addEventListener('click',()=>{scKeys=SC_DEF.map(a=>a.slice());scCap=null;scSave();scRender();scMsg('最初の割り当てに戻しました。')});
/* ゲームのキー処理より先に受け取る（入力待ちのときは、ゲームにキーを渡さない） */
addEventListener('keydown',e=>{
  if(scCap){e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;const {p,j}=scCap,c=e.code;
    if(c==='Escape'){scCap=null;scMsg(SC_MSG)}
    else if(c==='Delete'||c==='Backspace'){scKeys[p][j]=null;scCap=null;scSave();scMsg(`「${SCM[j].n}」（${p+1}P）のキーを外しました。`)}
    else if(GK.has(c)||['Tab','Enter','MetaLeft','MetaRight','CapsLock'].includes(c)||!/^[A-Za-z0-9]{1,24}$/.test(c)){scMsg(`${keyName(c)} は移動・攻撃に使っているか、割り当てられないキーです。別のキーを押してください。`);return}
    else{for(const a of scKeys)for(let k=0;k<a.length;k++)if(a[k]===c)a[k]=null;scKeys[p][j]=c;scCap=null;scSave();scMsg(`「${SCM[j].n}」（${p+1}P）を ${keyName(c)} にしました。`)}
    scRender();return}
  if(e.target&&e.target.closest&&e.target.closest('input,textarea'))return;
  /* 1P のキーはいつでも、2P のキーは同じ端末での2人対戦のときだけ */
  for(const p of net.on||mode!=='vs'?[0]:[0,1]){const j=scKeys[p].indexOf(e.code);if(j<0)continue;
    e.preventDefault();if(!e.repeat){scQ[p].pend=SCM[j];scQ[p].list=[]}begin();return}
},true);
scRender();scMsg(SC_MSG);
