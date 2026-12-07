/* 基本の定数（画面サイズ・地面の高さ・入力ビット）、キャンバス、シード固定の乱数 */
const W=960,H=540,GY=452,SL=70,SR=890,GRAV=.75,MAXHP=1000;
const U=1,D=2,L=4,R=8,BL=16,BH=32,BS=64;
const cv=document.getElementById('cv'),ov=document.getElementById('ov');let ctx=cv.getContext('2d');
let seed=20261206;const rnd=()=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
