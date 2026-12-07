/* フレームデータ：全キャラ共通の通常技（BASEMV）と、キャラごとのデータ・必殺技（CHARS） */
const BASEMV={
  sL:{n:'弱パンチ',c:'弱',su:4,ac:3,rc:7,dmg:40,hs:16,bs:10,push:4,lv:'any',cancel:1,chain:1,hit:{x:30,y:-86,w:50,h:28}},
  sH:{n:'強パンチ',c:'強',su:8,ac:4,rc:17,dmg:85,hs:19,bs:13,push:9,lv:'any',cancel:1,fx:'fxHP',hit:{x:44,y:-92,w:64,h:32}},
  cL:{n:'弱キック',c:'↓＋弱',su:5,ac:3,rc:8,dmg:35,hs:16,bs:10,push:4,lv:'low',cancel:1,chain:1,crouch:1,hit:{x:30,y:-56,w:46,h:30}},
  cH:{n:'強キック（対空）',c:'↓＋強',su:7,ac:5,rc:20,dmg:80,hs:19,bs:13,push:8,lv:'any',cancel:1,fx:'fxHK',hit:{x:30,y:-140,w:72,h:70}},
  jL:{n:'空中弱パンチ',c:'ジャンプ中に弱',su:4,ac:8,rc:0,dmg:45,hs:14,bs:10,push:4,lv:'over',air:1,hit:{x:20,y:-72,w:58,h:40}},
  jH:{n:'空中強パンチ',c:'ジャンプ中に強',su:7,ac:6,rc:0,dmg:80,hs:18,bs:12,push:5,lv:'over',air:1,fx:'fxHP',hit:{x:30,y:-76,w:76,h:44}}
};
/* キャラごとのデータ：必殺技（sp）だけ差し替えれば、技の性能も名前も変えられる。
   飛び道具（fb）とスピン（up）は、そのままの値が弱ボタン版で、強ボタン・必殺ボタン版は hv の値で上書きする
   （fb は弾速 vx と威力 dmg、up は進む速さ dash・威力 dmg・回数 multi・持続 ac、dp は跳び上がる強さ rise・前への速さ fwd・威力 dmg・無敵 inv）。
   dp（昇り技）は跳び上がって攻撃し、着地後に rc フレーム動けない。
   up（竜巻スピン）は float の高さまで浮いて回転しながら前へ進み、何回か当たる。浮いている間は飛び道具をすり抜け、着地後に rc フレーム動けない */
const CHARS={
  honyo:{name:'ホニョ',en:'HONYO',atlas:'assets/sprites/honyo_atlas.png',portrait:'assets/portraits/honyo_portrait.jpg',walk:3.2,back:2.6,voice:680,vo:{fb:'nyo',up:'honyonyonyo',dp:'honyo'},alt:'キャラメル色',
    prof:['ポメラニアン×マルチーズ','2歳の男の子','白いふわふわの毛と、銀色まじりの長い垂れ耳。背中に乗るしっぽ。'],
    spDesc:'超必殺技ホニョ・メガ波（巨大な肉球弾が5回ヒット）、ホニョ波（重くて遅い肉球弾）、ホニョスピンアタック（浮いて回る連続キック）、ホニョ・ライジング（出始め無敵の対空技）',
    note:{fb:'重くて遅い肉球弾。威力が高い。弱は遅く、強は速くて威力も上がる',up:'少し浮いて、くるくる回りながら前へ進む連続キック。浮いている間は飛び道具をすり抜ける。弱は2回、強は3回当たって遠くまで進む',dp:'跳び上がりながら肉球で突き上げる対空技。出始めが無敵で、強は高く跳んで威力と無敵が増える。外すと着地のすきが大きい',sup:'巨大な肉球弾が5回ヒット。普通の飛び道具は打ち消して進む'},style:'じっくり型。重い飛び道具で相手を押さえ、飛び道具には浮いて回るスピンで飛び越えて近づき、飛び込んできたら無敵のライジングで落とす。',
    tint:(a,i,l)=>{if(l>70){a[i]=Math.min(255,a[i]*.9+8);a[i+1]=a[i+1]*.64;a[i+2]=a[i+2]*.5}},
    sp:{fb:{n:'ホニョ波',c:'↓↘→＋弱か強',su:13,ac:0,rc:30,dmg:65,lv:'any',proj:{vx:5.5,dmg:65,hs:20,bs:16,chip:9,push:7,lv:'any'},hv:{vx:7.5,dmg:80}},
        sup:{n:'ホニョ・メガ波',c:'↓↘→↓↘→＋弱か強',su:14,ac:0,rc:36,dmg:60,lv:'any',super:1,proj:{vx:7,dmg:60,hs:18,bs:14,chip:12,push:3,lv:'any',multi:5,gap:7,big:1,super:1,fx:'fxHP'}},
        up:{n:'ホニョスピンアタック',c:'↓↙←＋弱か強',su:9,ac:22,rc:14,dmg:45,hs:15,bs:12,chip:6,push:2,lv:'any',kd:1,launch:1,multi:2,gap:9,float:40,dash:4.5,fx:'fxHK',hit:{x:-30,y:-100,w:132,h:76},hv:{dash:6,dmg:40,multi:3,ac:32}},
        dp:{n:'ホニョ・ライジング',c:'→↓↘＋弱か強',su:3,ac:12,rc:16,dmg:75,bs:16,chip:10,push:4,lv:'any',kd:1,launch:1,inv:7,rise:12,fwd:1.5,fx:'fxHK',hit:{x:0,y:-160,w:80,h:150},hv:{rise:14.5,fwd:2.2,dmg:110,inv:11}}}},
  tenten:{name:'テンテン',en:'TENTEN',atlas:'assets/sprites/tenten_atlas.png',portrait:'assets/portraits/tenten_portrait.jpg',walk:3.6,back:2.9,voice:540,alt:'シルバー',
    prof:['プードル×マルチーズ','4歳の男の子','アプリコット色のくるくる巻き毛と、首輪の丸いタグ。歩くのが速い。'],
    spDesc:'超必殺技テンテン・ハリケーン（無敵つきの竜巻突進が6回ヒット）、テンテンウェーブ（速くて軽い肉球弾）、テンテンスピンアタック（遠くまで飛んでいく回転キック）、テンテン・ライジング（出の速い対空技）',
    note:{fb:'速くて軽い肉球弾。出も速い。弱は遅く、強は速くて威力も上がる',up:'浮いて回りながら遠くまで飛んでいく連続キック。浮いている間は飛び道具をすり抜ける。弱は2回、強は3回当たって画面の半分近く進む',dp:'前へ大きく跳びながら突き上げる対空技。出が速く、強は出始めが少しだけ無敵。弱は無敵がないかわりにすきが小さい',sup:'出始めから長く無敵の竜巻突進。6回ヒットして吹き飛ばす'},style:'スピード型。歩きと飛び道具の速さで攻め、遠くからのスピンで一気に距離を詰める。',
    tint:(a,i,l)=>{if(l>70){const v=Math.min(255,l*1.08);a[i]=v*.84;a[i+1]=v*.9;a[i+2]=Math.min(255,v*1.02)}},
    sp:{fb:{n:'テンテンウェーブ',c:'↓↘→＋弱か強',su:10,ac:0,rc:25,dmg:48,lv:'any',proj:{vx:8,dmg:48,hs:17,bs:14,chip:7,push:6,lv:'any'},hv:{vx:11,dmg:62}},
        sup:{n:'テンテン・ハリケーン',c:'↓↘→↓↘→＋弱か強',su:12,ac:44,rc:22,dmg:55,hs:16,bs:12,chip:10,push:2,lv:'any',super:1,multi:6,gap:7,dash:8,inv:22,fx:'fxHK',hit:{x:-40,y:-112,w:144,h:106}},
        up:{n:'テンテンスピンアタック',c:'↓↙←＋弱か強',su:7,ac:26,rc:16,dmg:40,hs:14,bs:11,chip:5,push:2,lv:'any',kd:1,launch:1,multi:2,gap:9,float:36,dash:6,fx:'fxHK',hit:{x:-30,y:-98,w:132,h:74},hv:{dash:8,dmg:34,multi:3,ac:38}},
        dp:{n:'テンテン・ライジング',c:'→↓↘＋弱か強',su:2,ac:10,rc:12,dmg:60,inv:0,bs:14,chip:8,push:5,lv:'any',kd:1,launch:1,rise:12.5,fwd:3,fx:'fxHK',hit:{x:4,y:-156,w:84,h:146},hv:{rise:14,fwd:4,dmg:90,inv:6,rc:16}}}}
};
const HURT={st:{x:-48,y:-108,w:104,h:108},cr:{x:-48,y:-86,w:104,h:86},air:{x:-44,y:-104,w:96,h:92}};
const LV={any:'上段',low:'下段',over:'中段'};
