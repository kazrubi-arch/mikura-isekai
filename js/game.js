
'use strict';
const $=id=>document.getElementById(id),c=document.querySelector('canvas'),g=c.getContext('2d'),artNames=["cover", "bg", "hero", "a", "b", "frog", "pond", "canal", "people", "island", "blade", "foes", "crew", "monsters", "shell", "guards", "officers", "beasts", "yard", "vapor0", "vapor1", "vapor2", "vapor3", "cavern", "fest", "pose5", "arena5", "foes5", "forest6", "captain6", "wood6", "deck7", "crew7", "memo7", "ruu7", "keep8", "enemy8", "down8", "lane9", "plaza9", "dew9", "locals9", "opPond", "opFlight", "titleSky","day0","plunge","become","skyReveal"],art=["assets/images/cover.webp", "assets/images/bg.webp", "assets/images/hero.webp", "assets/images/a.webp", "assets/images/b.webp", "assets/images/frog.webp", "assets/images/pond.webp", "assets/images/canal.webp", "assets/images/people.webp", "assets/images/bg.webp", "assets/images/bg.webp", "assets/images/bg.webp", "assets/images/crew.webp", "assets/images/monsters.webp", "assets/images/shell.webp", "assets/images/guards.webp", "assets/images/officers.webp", "assets/images/bg.webp", "assets/images/bg.webp", "assets/images/bg.webp", "assets/images/bg.webp", "assets/images/bg.webp", "assets/images/bg.webp", "assets/images/bg.webp", "assets/images/fest.webp", "assets/images/pose5.webp", "assets/images/bg.webp", "assets/images/bg.webp", "assets/images/bg.webp", "assets/images/bg.webp", "assets/images/bg.webp", "assets/images/bg.webp", "assets/images/bg.webp", "assets/images/bg.webp", "assets/images/bg.webp", "assets/images/keep8.webp", "assets/images/enemy8.webp", "assets/images/bg.webp", "assets/images/lane9.webp", "assets/images/bg.webp", "assets/images/bg.webp", "assets/images/locals9.webp", "assets/images/opPond.webp", "assets/images/opFlight.webp", "assets/images/titleSky.webp", "assets/images/day0.webp", "assets/images/plunge-continuity.webp", "assets/images/become.webp", "assets/images/skyReveal.webp", "assets/images/culture.webp"].map(k=>{let im=new Image();im.src=k;return im}),[cover,bg,hero,a,b,frog,pond,canal,people,island,blade,foes,crew,monsters,shell,guards,officers,beasts,yard,vapor0,vapor1,vapor2,vapor3,cavern,fest,pose5,arena5,foes5,forest6,captain6,wood6,deck7,crew7,memo7,ruu7,keep8,enemy8,down8,lane9,plaza9,dew9,locals9,opPond,opFlight,titleSky,day0,plunge,become,skyReveal,culture]=art;
let reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;const clamp=(x,lo,hi)=>Math.max(lo,Math.min(x,hi)),W=1672,H=941,TAU=Math.PI*2;
const motes=Array.from({length:36},()=>[Math.random()*1700,Math.random()*900,Math.random()*6,Math.random()*2+1]);
function glow(a,b,r,col){let f=g.createRadialGradient(a,b,0,a,b,r);f.addColorStop(0,col);f.addColorStop(1,'transparent');g.fillStyle=f;g.fillRect(a-r,b-r,2*r,2*r)}
function spark(a,b,r){g.beginPath();g.moveTo(a,b-r);g.quadraticCurveTo(a,b,a+r*.65,b);g.quadraticCurveTo(a,b,a,b+r);g.quadraticCurveTo(a,b,a-r*.65,b);g.quadraticCurveTo(a,b,a,b-r);g.fillStyle='#fffeda';g.fill()}
function air(){
if(reduced)return;g.save();g.globalCompositeOperation='lighter';
for(let [a,b,p,r] of motes){let u=a+20*Math.cos(p+t*.55),v=b+25*Math.sin(t*.8+p);g.globalAlpha=.5+.45*Math.sin(p+t*1.7);glow(u,v,r*5,'#ffcc49');spark(u,v,r*2.4)}
g.restore()}
let phase='loading',scene='cover',t=0,row=0,name='',stage=0,here=8,x=205,target=205,distance=0,dir=1,history=[],collected=[],gone=[],jump=null,lines=[],lineNo=0,after,cut=0,preview=0,previewRun=false,then=0,flash=0,steps=0,rings=[],memo='',timer=0,choice=0;
function text(id,msg){if($(id).textContent!==msg)$(id).textContent=msg}
function basePanel(who,msg,buttons=[],note=''){
text('speaker',who);text('speech',msg);text('note',note);$('namebox').hidden=true;$('buttons').replaceChildren();
for(const [label,fn,cls] of buttons){let el=document.createElement('button');el.type='button';el.textContent=label;el.className=cls||'';el.onclick=fn;$('buttons').append(el)}
}
const folios=[["炎の副会長", "炎の双剣士", "力持ち。両手で机を持ち上げ、祭りの会場を作る。", "紅蓮の双剣", "炎の二連撃", "火花のステップ"], ["氷の副会長", "氷の剣士", "子どもの目線で、道に迷いそうな角を見つける。", "氷晶の壁", "攻撃と盾１回", "雪明かりの誓い"], ["漆黒の副会長", "漆黒の大剣士", "列の最後を歩き、遅れた子がいたら一緒に行く。", "黒曜一閃", "次の一撃を倍に", "夜明けを背に"], ["雷の副会長", "雷の戦槌士", "太鼓をたたいてみんなに合図する。小さな返事も聞き逃さない。", "雷鳴の大槌", "攻撃と連携＋25", "稲妻、一直線！"], ["風の副会長", "風の薙刀使い", "足が速い。離れた場所で準備する人たちに伝言を届ける。", "若葉の追い風", "回避しやすくなる", "青葉の空へ"], ["総務部長", "地図の賢者", "地図を相手の方に向ける。古い字が好き。", "解読の魔法", "弱点を見抜く", "月明かりの古文書"], ["広報部長", "声の魔導士", "写真を撮る時、いちばん小さい子を探す。", "応援ラッパ", "攻撃と連携＋50", "風の便り"], ["会計部長", "錬金術師", "小銭も足あとも、一枚ずつ大切にしまう。", "宝箱の雨", "回復と魔力補充", "金貨の散歩道"], ["防災部長", "守護騎士", "腕章が目印。みんなが渡るまで動かない。", "大地の結界", "攻撃と盾２回", "守りの誓い"], ["体育部長", "格闘家", "鉢巻きをきゅっと。走るなら誰かと一緒。", "流星ラッシュ", "渾身の一撃", "駆け抜けろ！"], ["福祉環境部長", "治癒術士", "花と苗を育てる。小さな変化に気づく。", "花のしずく", "みんなを大回復", "木漏れ日のしずく"], ["文化部長", "召喚士", "子どもたちと一緒に、夏祭りの準備をする。", "精霊隊、突撃！", "小さな仲間を召喚", "ちびっこ行進曲"]]
const ordinary=["設営担当の副会長", "道案内担当の副会長", "見守り担当の副会長", "太鼓担当の副会長", "連絡担当の副会長", "総務部長", "広報部長", "会計部長", "防災部長", "体育部長", "福祉環境部長", "文化部長", "ミナモ", "自治会長"]
const nick=["重い荷物も軽々運ぶ", "迷いやすい角を見つける", "遅れた子に気づく", "小さな音も聞き分ける", "走ってすぐに知らせる", "町の地図", "カメラ", "小銭入れ", "腕章", "鉢巻き", "赤い苗札", "祭りの笛", "ハスの葉", "古い木箱"]
const greetings=["会場の準備は私にお任せ！　その机、向こうまで運ぶね。", "見て。ここで足あとが切れてると、まっすぐ行っちゃうでしょ？", "みんなが着くまで、最後の子と一緒に歩くのが僕の役目だよ。", "お祭りで太鼓をたたくのは私。今、向こうから小さな返事があったよ。", "今、薬師堂まで走ってきたよ。会長さんから伝言！", "地図を一緒に見ようか。東の水路で右に曲がって、谷の湧き水を通ると薬師堂だよ。", "お知らせの写真を撮るね。小さい子の目の高さから、パシャッ！", "会計部長です。はい、回復薬。領収書にお名前を。", "防災部長だ。ここは私が支える！", "体育部長です！　せーの、で押すぞ。せー……", "福祉環境部長です。あの苗、春に将軍と二人で植えたんだ。", "明日の夏祭りは薬師堂だよ。初めて来る子も迷わないように、みんなで道に足あとシールを貼ってるの。", "ぼくはミナモ。ここの田んぼの水番だよ。", "その一枚だけ、逆にしてくれんか。帰る子のぶんも、一枚。な？"]
const spells=["机を運んでたこの両手で、今度は双剣！　道をふさぐ岩は私がどかすよ！", "今度は氷の剣で、水の上に道を作るよ！", "みんなの背中は僕が守る。最後のひとりが通るまで、ここを動かない！", "太鼓の代わりに、今度は雷！　私が合図したら、一緒にいくよ！", "今度は風に乗って、みんなの声を届けるよ。ほら、何か聞こえない？", "地図を裏から見て。古い水路がある。そこへ霧を逃がそう！", "こちら広報部長！　私たちも魔法が使えるんだよ！", "みんなのために、回復薬と魔力を届けます！", "石橋を支えてるうちに渡ってくれ！", "押すの、やめ！　下から支えるぞ！", "根っこは私が守る。君は濁りを晴らして！", "みんなの声を一つに！　ちびっこ精霊たち、力を貸してくれ！", "", "はい、会長です。……今日はカメで失礼します。"]
folios.push(['ミナモ','田んぼの水番','道に迷ったカエルの最初の友だち。','御蔵水竜波','レベル２からの合体奥義','水の仲間'],['カメの会長','薬師堂の石段','金色のカエルをかばって、ひっくり返った。','甲羅','なぜか古い文字に詳しい','水鏡の声'])
folios[13][2]='薬師堂で帰り道のことを教えてくれた。大事そうに古い木箱を持っている。'
greetings[13]='帰る子のぶんも、一枚。な？'
greetings[2]='最後のひとりが無事に着くまでが、俺の仕事だよ。'
nick[11]='みんなの頼れるお兄さん'
greetings[11]='やあ、文化部長です！　明日の夏祭り、初めて薬師堂に来る子もいるだろ？　みんなで道しるべを作ってるんだ。'
folios[11][2]='片柳小学校で一緒に準備をした文化部長。にぎやかな中でも、ひとり足りないとすぐに気づく。'
greetings[12]='ぼくはミナモ。ここの田んぼの水番だよ。きみ、名前は？'
greetings[9]='体育部長です！　力仕事なら任せてくれ！'
greetings[10]='福祉環境部長です。去年は苗が流されてね。今年は将軍が自分で植え直したんだって。'
spells[2]='漆黒の大剣士。最後のひとりが通るまで、みんなの背中は俺が守る！'
spells[9]='門は俺が支える！　ちょっとずつ開けるぞ。'
spells[10]='根っこは僕の魔法で守るよ。水の濁りを晴らして！'
spells[13]='はい、会長です。……今日はカメで失礼します。'


let lineTime=0,latestPage=-1
const tuneFor=i=>i<5?10+i:i===12?0:officeTracks[i-5]??0
function skipTalk(mode){
 const group=lines[lineNo].group
 while(lineNo<lines.length&&(mode===0||(mode===1?lines[lineNo].group===group:lines[lineNo].group))){
  learn(lines[lineNo]);lineNo++
 }
 if(lineNo===lines.length)after();else showLine()
}
function meetLine(i,magic=false,pic=magic?'awakenCard':'dayCard',words=''){
 return Object.assign([magic?folios[i][0]:ordinary[i],words||(magic?spells:greetings)[i],'',pic,i],{page:i,magic})
}
function series(i,...items){return items.map(l=>Object.assign(l,{group:i+1}))}
const gal=$('gallery'),gridPages=$('cardList')
let restoreSound=false,restoreFilm=false,galFrame=0,listenId=-1
function collectedPages(){return inStory?growth:(saved?.growth||{})}
function openGallery(){
 restoreFilm=phase==='openingShow'&&!opFreeze;if(restoreFilm)opToggle()
 restoreSound=playing;gal.showModal();listPages()
}
$('albumBtn').onclick=openGallery
$('galExit').onclick=()=>gal.close()
function quietPage(){
 cancelAnimationFrame(galFrame)
 if(listenId<0)return
 listenId=-1
 if(restoreSound){playing=true;requested=soundtrack();openTrack(requested)}else soundOff()
}
gal.onclose=()=>{quietPage();if(restoreFilm&&phase==='openingShow'&&opFreeze)opToggle()}
function pageButton(label,action,style=''){
 let b=document.createElement('button');b.type='button';b.className=style;b.textContent=label;b.onclick=action;return b
}
function listPages(){
 quietPage();gridPages.hidden=false;$('galBody').hidden=true;gridPages.replaceChildren()
 let data=collectedPages(),marked=i=>!!(data.met&(1<<i)),count=ordinary.filter((_,i)=>marked(i)).length
 text('galTitle','仲間図鑑　'+count+' / 14')
 if(count>=1&&data.origin>0){let label=document.createElement('p');label.textContent='第'+data.origin+'章から開始　・　前の章の仲間も収録';gridPages.append(label)}
 if(!count){let msg=document.createElement('p');msg.textContent='学校から冒険を始めよう。出会った人の紹介をここで見返せるよ。';gridPages.append(msg)}
 for(let i of [0,1,2,3,4,5,6,7,8,9,10,11,13,12]){
  if([0,5,13].includes(i)){let h=document.createElement('h3');h.textContent=i===0?'五人の副会長':i===5?'部長':'会長と旅の仲間';gridPages.append(h)}
  let known=marked(i),awake=!!(data.awoken&(1<<i)),b=pageButton(known?(awake?folios[i][0]:ordinary[i]):'まだ会っていない',()=>viewPage(i))
  b.disabled=!known
  if(known){
   let icon=document.createElement('canvas');icon.width=icon.height=112
   drawHead(icon.getContext('2d'),i,awake,0,0,112)
   b.prepend(icon);if(i===latestPage)b.className='newest'
  }
  gridPages.append(b)
 }
 gal.scrollTop=0
}
function drawHead(ctx,i,magic,x,y,w){
 ctx.save();ctx.beginPath();ctx.arc(x+w*.5,y+w*.5,w*.5,0,Math.PI*2);ctx.clip();ctx.fillStyle='#295467';ctx.fillRect(x,y,w,w)
 const src=i===12?[frog,76,64,489,486]:i===13&&magic?[shell,275*shell.width/1350,159*shell.height/760,747*shell.width/1350,747*shell.height/760]:i===11?[culture,514,87,419,419]:i<5&&magic?[b,[29,338,673,980,1301][i],3,327,327]:i<5?[a,([111,268,440,605,777][i]-69)*a.width/900,[21,15,0,28,25][i]*a.height/392,138*a.width/900,138*a.height/392]:i<12?[crew,(i-5)%4*443.5+49,Math.floor((i-5)/4)*443.5,345,345]:[day0,496,948,706,706]
 ctx.drawImage(...src,x,y,w,w);ctx.restore()
}
function viewPage(i){
 quietPage();gridPages.hidden=true;$('galBody').hidden=false
 let data=collectedPages(),magic=!!(data.awoken&1<<i)||i===11&&data.open>=2||i===7&&data.storyChapter===2&&!!(data.met&1<<7)&&data.ch2At>=1,d=folios[i],label=magic?d[0]:ordinary[i]
 text('galTitle',label)
 const available=ordinary.map((_,n)=>n).filter(n=>collectedPages().met&1<<n),k=available.indexOf(i)
 let act=$('galActions'),cv=$('galCanvas'),ctx=cv.getContext('2d')
 function play(mode){
  cancelAnimationFrame(galFrame)
  let begin=performance.now(),trans=mode===2
  const copy=mode===1?'「'+greetings[i]+'」':mode===2?'「'+spells[i]+'」':(i===13&&magic?'薬師堂で金色のカエルをかばって、ひっくり返った会長。':(i<5?ordinary[i]+'　｜　':nick[i]+'　｜　')+d[2])
  text('galText',copy)
  function draw(now){
   let sec=reduced?3:(now-begin)/1000
   paintPage(ctx,i,trans||mode===0&&magic,trans||mode===1?sec:3,cv.width,cv.height,true)
   if(mode!==0&&sec<2.8&&gal.open)galFrame=requestAnimationFrame(draw)
  }
  draw(begin)
 }
 let listen=pageButton('♫ '+(i<12?d[5]:'テーマを聴く'),()=>{
  if(listenId===i){quietPage();listen.textContent='♫ '+(i<12?d[5]:'テーマを聴く');return}
  playing=true;enableEffects();listenId=i;openTrack(tuneFor(i));listen.textContent='■ 試聴を止める'
 })
 act.replaceChildren(pageButton('紹介を再生',()=>play(1),'alt'))
 if(magic)act.append(pageButton(i===13?'再会を再生':'変身を再生',()=>play(2),'hot'))
 act.append(listen,pageButton('普段の姿',()=>play(1)),pageButton('プロフィール',()=>play(0)),pageButton('‹ 前',()=>viewPage(available[(k+available.length-1)%available.length])),pageButton('一覧へ',listPages,'alt'),pageButton('次 ›',()=>viewPage(available[(k+1)%available.length])))
 play(0);gal.scrollTop=0
}

function paintPage(ctx,i,magic,sec,w,h,small){
 if(i===12)magic=true;let d=folios[i],r=clamp(sec/1.42,0,1),p=magic?beat0(r,.24,.74):0
 const tint=['#ff956b','#86eaff','#dec9ff','#ffda5d','#baff92','#b8acff','#ffe8b9','#ffc156','#8ac3ff','#efa785','#b5fa92','#ffca88','#91f4de','#ade9b7'][i]
 ctx.save();ctx.translate((w-1672*Math.min(w/1672,h/941))/2,(h-941*Math.min(w/1672,h/941))/2);ctx.scale(Math.min(w/1672,h/941),Math.min(w/1672,h/941))
 if(magic)ctx.drawImage(canal,0,0,1672,941);else if(i<5)atlas(ctx,revArt0,0,0,0,1672,941);else if(i!==13&&ordinaryCrop[i]){let sx=(i===6||i===10)?768:0,sy=i>=9?512:0;drawFill(ctx,civilArt,sx*2,sy*2,1536,1024,0,0,1672,941)}else if(i!==13)ctx.drawImage(culture,0,0,1672,941);else ctx.drawImage(day0,6,i===13?948:6,1658,928,0,0,1672,941)
 let shade=ctx.createLinearGradient(0,0,1630,750);shade.addColorStop(0,'#051733fa');shade.addColorStop(.56,'#052638e9');shade.addColorStop(1,'#07364596');ctx.fillStyle=shade;ctx.fillRect(0,0,1672,941)
 function circle(x,y,rx,ry,lineWidth,alpha=1){
  ctx.save();ctx.globalAlpha=alpha;ctx.strokeStyle=tint;ctx.lineWidth=lineWidth;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,TAU);ctx.stroke();ctx.restore()
 }
 let j=small?0:Math.sin(sec*2)*5,dx=1204,dy=462+j
 const light=ctx.createRadialGradient(dx,dy,20,dx,dy,516);light.addColorStop(0,tint);light.addColorStop(1,'transparent');ctx.fillStyle=light;ctx.fillRect(615,0,1057,941)
 ctx.save();ctx.translate(dx,dy);ctx.rotate(sec*.18)
 for(let k=0;k<12;k++){ctx.rotate(TAU/12);ctx.beginPath();ctx.moveTo(0,-429);ctx.lineTo(106,-334);ctx.lineTo(0,-275);ctx.lineTo(-106,-334);ctx.closePath();ctx.strokeStyle=tint+'80';ctx.lineWidth=3;ctx.stroke()}
 ctx.restore()
 circle(dx,dy,398,398,3,.6);circle(dx,dy,368,368,6)
 if(p<1){ctx.save();ctx.globalAlpha=1-p;drawHead(ctx,i,false,dx-353,dy-353,706);ctx.restore()}
 if(p>0){
  ctx.save();ctx.globalAlpha=p
  let size=810*(.67+.33*p)
  if([7,8,11].includes(i)){drawHead(ctx,i,true,dx-353,dy-353,706)}else if(i<12){
   let j=i%6,sx=j%3*512,sy=j>=3?512:0,sw=i===7?479:i===8?541:512;if(i===8)sx=995
   ctx.drawImage(i<6?guards:officers,sx,sy,sw,512,dx-size*sw/1024,dy-size/2,size*sw/512,size)
  }else drawHead(ctx,i,true,dx-353,dy-353,706)
  ctx.restore()
  if(p<1){circle(dx,dy,59+p*470,59+p*470,34,1-p);circle(dx,dy,503-p*420,503-p*420,19,1-p)}
 }
 for(let k=0;k<16;k++){
  let a=k*2.399+sec*.28,R=333+70*Math.cos(k*70+sec*2),x=dx+R*Math.cos(a),y=dy+R*Math.sin(a)
  ctx.save();ctx.translate(x,y);ctx.rotate(Math.PI/4);ctx.fillStyle=k%3?tint:'#fff';ctx.fillRect(-7,-7,14,14);ctx.restore()
 }
 function words(s,x,y,size,color,max=690){ctx.font='bold '+size+'px "Yu Mincho","Noto Serif CJK JP",serif';ctx.fillStyle=color;ctx.textAlign='left';ctx.fillText(s,x,y,max)}
 words(magic?'水 鏡 の 仲 間':'い つ も の 御 蔵',102,179,42,tint)
 ctx.fillStyle=tint;ctx.fillRect(100,228,654,3)
 words(magic?d[0]:ordinary[i],91,393,93,'#fff2cc')
 words(magic?d[1]:nick[i],98,512,62,tint)
 if(magic&&i<12){
  drawHead(ctx,i,false,102,626,161);circle(182,706,81,81,4)
  words('得意技',305,678,39,tint);words(d[3],302,763,57,'#fff5e2',469)
 }else{
  words(i<5?'中御蔵自治会　副会長':i===12?'最初の友だち':i===13&&magic?'薬師堂の石段':'中御蔵自治会',102,705,46,'#fff6db')
 }
 ctx.restore()
}
const stamp0=['星','花','しずく'],route0=[2,1,0,3],places0=['片柳小学校','東の水路','谷の湧き水','薬師堂']
const zeroTitle='第０章　いつもの御蔵'
let step0=0,age0=0,walk0=0,autoStory=false,stampTime=0,clockStart=0
let homeClock=0
const hasMark=()=>Number.isInteger(growth.mark0)&&growth.mark0>=0&&growth.mark0<3
const clues0=['腕時計','水たまり','金色のカエル']
function investigate0(){
 save0(5);set('look0','inspect0',zeroTitle)
 let k=growth.clues0||0
 setGoal('石段で異変を調べる　'+clues0.filter((_,i)=>k>>i&1).length+' / 3')
 panel('午後５時１７分','何か、おかしい。気になるところを調べてみよう。',clues0.map((s,i)=>[(k>>i&1?'✓ ':'')+s,()=>inspect0(i),k>>i&1?'alt':'hot']),'絵の中の丸を押しても調べられるよ。')
}
function inspect0(i){
 if(phase!=='look0')return
 growth.clues0=(growth.clues0||0)|(1<<i);checkpoint(0);setGoal('石段で異変を調べよう')
 scene=['watch0','sky0','reach0'][i]
 const lines0=[
 [[name,'会長さん。時計、止まってる。'],['会長','……わしのもじゃ。']],
 [[name,'空の雲は右へ行くのに、こっちは左へ流れてる。'],[name,'あれ、雲の奥に……お城？　空には何もないのに。']],
 [['水たまりのふち','黄色い足あとの横に、もっと小さな足あとがふたつ。'],[name,'金色だ。おでこに、星がついてる。']]
 ]
 talk(lines0[i],()=>growth.clues0===7?beforeOP():investigate0())
} 
const frogVoice=Symbol('主人公・カエル姿'),diveEnd=18
let divePause=false,diveExtra=false,diveShot=-1,voiceAt=0
const beat0=(v,a,b)=>{let u=clamp((v-a)/(b-a),0,1);return u*u*(3-2*u)}
function enterDive(extra=false,heroRow=row){
 diveExtra=extra
 if(extra){row=heroRow;name=row?'ソラ':'ヒナ'}
 set('portal0','portal0',extra?'特典　水たまりの向こうへ':zeroTitle)
 age0=0;diveShot=-1;divePause=false
 setGoal('午後５時１７分　薬師堂の水たまり')
 panel('','',[['一時停止',pauseDive,'alt'],['もう一度',()=>enterDive(diveExtra,row),'aid'],[extra?'特典に戻る':'転移をスキップ',extra?tryDive:beginOP0,'hot']])
 tickDive(0)
}
function pauseDive(){
 if(phase!=='portal0')return
 if(age0>=diveEnd)return enterDive(diveExtra,row)
 divePause=!divePause
 $('buttons').firstChild.textContent=divePause?'▶ 再開':'一時停止'
}
const diveCuts=[
 [0,'金色のカエル','ありがとう。つかまって！','splash'],
 [1.3,'','胸に……青い石！？','wind'],
 [3.2,'会長','まだ、その子を連れていくな！','sink'],
 [5.0,'','指のあいだに……水かき！？','magic'],
 [7.7,'','足まで……！　くつはどこ！？','wind'],
 [9.55,'','待って、からだが……小さく……！','magic'],
 [11.1,'','声が……出な……','bubble'],
 [11.95,'空の城　鎖の奥','……みくら。','bubble'],
 [13.1,'金色のカエル','上だよ！　思いっきり、足をけって！','rush'],

 [14.85,'','ぷはっ！','land'],
 [15.65,'','……ケロッ！？','croak']
]
function tickDive(dt){
 if(divePause)return
 age0=Math.min(age0+dt,diveEnd)
 if(age0>=diveEnd){
  if(!diveExtra)return beginOP0()
  return diveCoda()
 }
 if(diveShot+1<diveCuts.length&&age0>=diveCuts[diveShot+1][0]){
  const [,actor,words,fx]=diveCuts[++diveShot]
  text('speaker',actor||name);text('speech',words)
  if(['sink','bubble','rush','land','croak'].includes(fx))waterFx(fx)
  else sfx(fx)
 }
 text('note','0:'+String(Math.floor(age0)).padStart(2,'0')+'  /  0:18')
}
// Short, filtered water sounds. All share the game's sound switch.
function waterFx(kind){
 if(!playing||!audioCtx)return
 let ac=audioCtx,now=ac.currentTime
 if(kind==='croak'||kind==='bubble'){
  let frogCall=kind==='croak'
  for(let i=0;i<(frogCall?2:5);i++){
   let v=ac.createGain(),o=ac.createOscillator(),p=now+i*(frogCall?.24:.127),d=frogCall?.15:.065,h=frogCall?355-i*67:310+97*(i*7%5)
   o.type=frogCall?'triangle':'sine';o.frequency.setValueAtTime(h,p);o.frequency.exponentialRampToValueAtTime(h*1.65,p+d*.45);o.frequency.exponentialRampToValueAtTime(h*(frogCall?.69:1.9),p+d)
   v.gain.setValueAtTime(.0001,p);v.gain.linearRampToValueAtTime(.075,p+.016);v.gain.exponentialRampToValueAtTime(.0001,p+d)
   o.connect(v);v.connect(ac.destination);o.start(p);o.stop(p+d+.02)
  }
  return
 }
 let sink=kind==='sink',up=kind==='rush',d=sink?1.8:up?1.45:.72,B=ac.createBuffer(1,Math.floor(ac.sampleRate*d),ac.sampleRate),L=B.getChannelData(0)
 for(let i=0;i<L.length;i++)L[i]=Math.random()*2-1
 let o=ac.createBufferSource(),f=ac.createBiquadFilter(),v=ac.createGain()
 o.buffer=B;f.type='bandpass';f.Q.value=.73
 f.frequency.setValueAtTime(up?170:2250,now);f.frequency.exponentialRampToValueAtTime(up?2940:143,now+d)
 v.gain.setValueAtTime(.0001,now);v.gain.linearRampToValueAtTime(.24,now+(sink?.45:up?1.21:.05));v.gain.exponentialRampToValueAtTime(.0001,now+d)
 o.connect(f);f.connect(v);v.connect(ac.destination);o.start()
}
function keyArt(im,i){
 let w=im.naturalWidth/2,h=im.naturalHeight/2
 g.drawImage(im,i%2*w+3,Math.floor(i/2)*h+3,w-6,h-6,0,0,W,H)
}
function drops0(x,y,z,scale=1){
 if(reduced||z<0||z>1.6)return
 g.save();g.translate(x,y);g.scale(scale,scale)
 for(let i=0;i<54;i++){
  let d=z-i%8*.041,v=570+i*137%710,u=(i%2?1:-1)*(180+i*83%735)
  if(d<0||d>v/1000)continue
  let X=u*d,Y=d*(1000*d-v),r=3+i%9
  g.save();g.translate(X,Y);g.rotate(Math.atan2(2000*d-v,u))
  oval(0,0,r*1.88,r,'#68dfffab','#d4ffff',1.8);oval(-r*.4,-r*.42,r*.7,r*.24,'white');g.restore()
 }
 g.restore()
}
function tide0(v){
 let a=beat0(v,2.78,4.67),x=1042-196*a,y=795-315*a
 g.save();g.translate(x,y);g.scale(1,.292+.708*a)
 for(let i=0;i<53;i++){
  let q=(i*.618+v*(reduced?.035:.58))%1,r=(1-q)*565+46+a*218,theta=i*2.4+q*4
  g.globalAlpha=Math.sin(q*Math.PI)*.88;g.beginPath();g.arc(0,0,r,theta,theta+.31+q*.5);g.strokeStyle=i%3?'#fffbd0':'#72eaff';g.lineWidth=3+i%5;g.stroke()
 }
 g.globalAlpha=1
 if(a>0){
  for(let k=0;k<8;k++){
   let r=(1340-k*118)*a,angle=(reduced?0:v*3.1)-k*.38
   g.beginPath()
   for(let j=0;j<=160;j++){
    let h=j*TAU/160,R=r*(1+.11*Math.sin(h*5-angle)+.06*Math.cos(h*9+angle))
    g.lineTo(Math.cos(h)*R,Math.sin(h)*R)
   }
   g.closePath();g.fillStyle=['#edffffaf','#42c2edb8','#0c87cbea','#035398','#074786','#0a3a75','#092c64','#061d48'][k];g.fill()
   g.strokeStyle=k<3?'#c6fbff':'#5acdff77';g.lineWidth=6;g.stroke()
  }
  if(!reduced)for(let j=0;j<39;j++){
   let h=j*2.4+v*2,r=(j*947%1200)*a
   g.beginPath();g.arc(0,0,r,h,h+.44);g.strokeStyle=j%5?'#aefbff6b':'#fff9b4';g.lineWidth=j%6+1;g.stroke()
  }
 }
 g.restore()
}
function bubbles0(v,fast=1){
 g.save()
 for(let i=0;i<42;i++){
  let r=4+(i*23%31)**2/30,k=(v*(95+7*r)*fast+i*281)%1100
  let x=(i*513%1760)-40+38*Math.sin(i+k/150),y=1030-k
  g.globalAlpha=.48+.24*Math.cos(i+v)
  oval(x,y,r,r,'#7aeefe17','#baffff',2.5);oval(x-r*.36,y-r*.49,r*.25,r*.15,'#fff')
  if(i%5===0)spark(x+r*.61,y+r*.67,r*.6)
 }
 g.restore()
}
function starTurn(v){
 let q=beat0(v,8.48,10.87),k=beat0(v,10.65,11.69)
 if(!q||k===1)return
 let x=1170-332*q,y=434+35*q
 g.save()
 g.globalAlpha=(1-k)*q*.79
 g.fillStyle='#03245be6';g.fillRect(0,0,W,H)
 glow(x,y,1220,'#39bffd')
 g.globalAlpha=1-k
 for(let j=0;j<92;j++){
  let p=(j*.723+v*(reduced?.03:.52))%1,h=p*TAU+j*2.4
  let r=(1-q)*(185+j*41%410)+110+130*p
  let X=x+1.49*r*Math.cos(h),Y=y+.82*r*Math.sin(h)
  g.globalAlpha=(1-k)*Math.sin(p*Math.PI)
  if(j%3===0)glow(X,Y,57,'#ffc43b')
  spark(X,Y,7+j%20)
 }
 g.globalAlpha=(1-k)*q
 let R=84+beat0(v,9.93,10.71)*1170
 glow(x,y,R*1.4,'#ffe772')
 let core=g.createRadialGradient(x,y,0,x,y,R)
 core.addColorStop(0,'#fffee8');core.addColorStop(.72,'#fff7ca');core.addColorStop(1,'#ffdf7900')
 g.fillStyle=core;g.fillRect(0,0,W,H)
 g.restore()
}
function readyPlunge(){return plungeContinuity.complete&&plungeContinuity.naturalWidth?plungeContinuity:plunge}
function diveArt(){
 const v=age0,m=reduced?0:v
 g.save()
 if(v<1.3){
  tile0(3)
  for(let j=0;j<4;j++){
   let p=clamp((v-j*.17)/1.26,0,1)
   if(p>0)oval(721,451,716*p,212*p,null,'rgba(255,245,161,'+(1-p)+')',7)
  }
  glow(721,451,332*v,'#ffdc50');spark(721,451,116*beat0(v,.66,1.26))
 }else if(v<4.75){
  keyArt(readyPlunge(),row);for(let [x,y] of [[84,840],[142,780],[220,720]])festivalFoot(x,y,.78,.28)
  drops0(1037,800,v-1.3,1.16);drops0(1037,804,v-2.42,1.55)
  let z=beat0(v,1.6,2.9)
  glow(row?856:902,503,133*z,'#4ffeff');spark(row?856:902,503,z*47)
  tide0(v)
  if(v>3.89)bubbles0(m)
 }else if(v<7.7){
  keyArt(readyPlunge(),row+2)
  let p=beat0(v,4.86,6.18),x=1044+242*p,y=704-343*p
  glow(x,y,195,'#ffc43a99');spark(x,y,60)
  ;[[1124,329],[1289,213],[1434,276],[1494,429]].forEach(([X,Y],i)=>{
   let k=beat0(v,5.55+.17*i,6.14+.17*i)
   glow(X,Y,92*k,'#ffed7b');spark(X,Y,k*(34+15*Math.cos(m*6+i)))
  })
  bubbles0(m)
 }else if(v<13.65){
  if(v<10.72){
   keyArt(become,row)
   let p=beat0(v,7.72,9.45)
   for(let i=0;i<16;i++){
    let a=i*TAU/16+m*3,x=215+p*984+205*Math.cos(a),y=761-304*p-127*Math.cos(a)+60*Math.sin(a)
    glow(x,y,56,'#ffbd377d');spark(x,y,7+i%5*6)
   }
  }else {
   keyArt(become,2)
   let z=beat0(v,11.1,12.2)
   glow(849,435,120*z,'#42eeff');spark(849,435,z*42)
  }
  bubbles0(m,1.55);starTurn(v)
  if(v>13.04){g.globalAlpha=.55*beat0(v,13.04,13.65);g.fillStyle='#d6fcff';g.fillRect(0,0,W,H);g.globalAlpha=1}
 }else if(v<14.85){
  g.drawImage(pond,0,0,W,H)
  pad(1030,764,1.99,false,false,.58)
  let p=(v-13.65)/1.2
  oval(371,701,18+531*p,6+125*p,null,'#c0ffff',5)
  drops0(371,701,v-13.65)
  let x=371+659*p,y=716+48*p-1760*p*(1-p)
  if(reduced){sprite(2,1030,764,305)}else{
   g.save();g.translate(x,y);g.rotate(-.38+.54*p);sprite(3,0,0,146+150*p);g.restore()
  }
  g.globalAlpha=.55*(1-beat0(v,13.65,14.21));g.fillStyle='#d6fcff';g.fillRect(0,0,W,H);g.globalAlpha=1
 }else{
  keyArt(become,3)
  drops0(839,773,v-14.85,1.27)
  for(let j=0;j<3;j++){
   let p=clamp((v-14.85-.21*j)/1.31,0,1)
   if(p>0&&p<1)oval(838,781,180+p*806,40+p*143,null,'rgba(255,255,232,'+(1-p)+')',6)
  }
  if(v>=15.65)faceBubble('……ケロッ！？',1026,344,v-15.65,true,true)
 }
 // Transition handled by the continuous crossfade below.
 if(v>=11.93&&v<13.08&&!diveExtra){g.save();g.globalAlpha=beat0(v,11.93,12.11)*(1-beat0(v,12.88,13.08));court8();ripple(836,686,308);cap9('……みくら。',793);g.restore()}
 g.restore()
}
// The script tags the speaking role, even if the player typed the same name as an NPC.
function faceBubble(msg,tipX,tipY,elapsed,shock,land=false,minamo=false){
 const label=minamo?'ミナモ':(name==='ミナモ'?'ミナモ（主人公）':name)
 let parts=msg.includes('|')?[msg.slice(0,msg.indexOf('|')),msg.slice(msg.indexOf('|')+1)]:[msg],n=Math.max(...parts.map(v=>[...v].length))
 let right=tipX>1000,w=land?763:Math.min(1524,Math.max(945,345+n*69))
 if(chapter&&scene==='reflection')w=904
 if(scene==='firstSky'||scene==='noodle'||scene==='iceMagic'||scene==='ice'||scene==='teamFrog'||scene==='turtle')w=857
 let x=right?W-51-w:60,y=land?38:44,h=land?224:263
 if(scene==='five'){y=348;x=76}
 let root=clamp(tipX+(right?89:134),x+273,x+w-140)
 if(land)root=x+249;else if(chapter&&right)root=clamp(tipX-55,x+240,x+w-110)
 let u=reduced?1:beat0(elapsed,0,.16)
 g.save();g.globalAlpha=u;g.translate(0,18*(1-u));g.textBaseline='middle';g.lineJoin='round'
 let bottom=y+h
 g.shadowColor='#001a35a6';g.shadowBlur=16;g.shadowOffsetY=10
 g.beginPath();g.roundRect(x,y,w,h,68);g.fillStyle=minamo?'#ddf9d5':'#fff4d6';g.strokeStyle=minamo?'#124f44':'#603918';g.lineWidth=19;g.stroke()
 g.shadowColor='transparent'
 g.beginPath();g.moveTo(root-54,bottom-7);g.quadraticCurveTo(root-55,bottom+31,tipX,tipY);g.quadraticCurveTo(root+22,bottom+57,root+43,bottom-8)
 g.stroke();g.fill()
 g.lineWidth=6;g.strokeStyle='#f1bb5d';g.stroke()
 g.beginPath();g.roundRect(x,y,w,h,68);g.stroke();g.fill()
 g.fillRect(root-55,bottom-19,100,25)
 let R=land?97:111,X=x+R+18,Y=y+h*.5
 oval(X,Y,R+3,R+3,'#fbce69','#0b4454',6)
 g.save();g.beginPath();g.arc(X,Y,R-5,0,TAU);g.clip()
 g.fillStyle=row?'#92e4f7':'#ffd692';g.fillRect(X-R,Y-R,R*2,R*2)
 if(minamo)g.drawImage(frog,118,79,411,411,X-R,Y-R,R*2,R*2)
 else if(shock)g.drawImage(plunge,row?896:95,507,339,339,X-R,Y-R,R*2,R*2)
 else g.drawImage(people,row?455:125,row?57:89,225,225,X-R,Y-R,R*2,R*2)
 g.restore()
 let left=X+R+34,maxW=w-2*R-86
 let size=Math.floor(Math.min(land?73:parts.length===1?79:70,maxW/n))
 let bw=Math.min(565,Math.max(146,[...label].length*44+60))
 box(left,y+17,bw,62,minamo?'#226334':'#934619',29)
 g.font='bold 43px "Hiragino Sans","Noto Sans CJK JP",sans-serif'
 g.fillStyle='#fff6c8';g.textAlign='center';g.fillText(label,left+bw/2,y+46,bw-36)
 g.textAlign='left';g.font='900 '+size+'px "Hiragino Sans","Noto Sans CJK JP",sans-serif';g.fillStyle='#103248'
 parts.forEach((s,i)=>g.fillText(s,left,y+(land?143:164)+(i-(parts.length-1)*.5)*(size+9),maxW))
 g.restore()
}
const hits0=[[211,196],[930,702],[1108,298]]
function seal0(x,y,i,r){
 g.save();g.translate(x,y)
 if(i===0)star2(0,0,r,'#035378')
 if(i===1){for(let k=0;k<5;k++){oval(0,-r*.56,r*.38,r*.51,'#cd3c4d');g.rotate(TAU/5)}oval(0,0,.3*r,.3*r,'#fff8d8')}
 if(i===2){g.beginPath();g.moveTo(0,-1.1*r);g.bezierCurveTo(2.4*r,1.37*r,-2.4*r,1.37*r,0,-1.1*r);g.fillStyle='#047bb2';g.fill();oval(-r*.26,.1*r,r*.1,r*.19,'#e8feff')}
 g.restore()
}
function foot0(x,y,a,k,i){
 g.save();g.translate(x,y);g.rotate(a);g.scale(k,k)
 oval(0,37,57,81,'#ffca38','#fffae6',10);oval(5,-12,65,56,'#ffca38','#fffae6',10);oval(0,21,53,65,'#ffca38')
 for(let j=0;j<5;j++)oval(-57+j*30,-76-23*Math.sin(j*.74),16-j*1.1,18-j,'#ffce42','#fff7dc',5)
 seal0(0,56,i,32)
 g.restore()
}
function tile0(i){
 if(!i)g.drawImage(culture,0,0,W,H);else g.drawImage(day0,6+i%2*1672,6+Math.floor(i/2)*942,1658,928,0,0,W,H)
 if(i===1)sideTrail();if(i===2)stepTrail();if(i===3)puddleTrail()
 if(i===3){
 for(let [x,y] of [[1354,436],[1274,457]]){
 g.save();g.translate(x,y);g.rotate(-1.32);oval(0,4,10,13,'#ffe780','#733a0e',2)
 for(let j=-1;j<=1;j++){line(0,4,16*j,-18+6*Math.abs(j),'#ffce43',6);oval(16*j,-18+6*Math.abs(j),5,5,'#fffac8')}
 g.restore()}}

}
function watch0(x,y,s,second=0,minute=17){
 g.save();g.translate(x,y);g.scale(s,s)
 box(-68,-173,136,346,'#673d2d',23,'#f9cb82')
 for(let i=0;i<3;i++)oval(0,128+i*14,4,4,'#351e1a')
 oval(0,0,125,125,'#e4ab56','#653d28',7);oval(0,0,113,113,'#fff8dc','#152c40',6)
 for(let j=0;j<60;j++){line(0,-105,0,j%5?-100:-91,'#244150',j%5?2:5);g.rotate(TAU/60)}
 g.lineCap='round'
 for(let [a,r,col,w] of [[(5+minute/60)/12,56,'#173855',11],[minute/60,86,'#173855',7],[second/60,84,'#cf442b',3]]){
 line(0,0,Math.sin(TAU*a)*r,-Math.cos(TAU*a)*r,col,w)}
 oval(0,0,7,7,'#f79539','#874122',3);g.restore()
}
function groundMap0(){
 if(!townSheet)townSheet=town()
 g.drawImage(townSheet,0,0);g.fillStyle='#04213550';g.fillRect(0,0,W,H)
 let u=Math.min(1,walk0),cur=step0-1
 for(let k=1;k<=3;k++){
  let [x,y]=mapPos(route0[k-1]),[a,b]=mapPos(route0[k])
  line(x,y,a,b,'#052635',45);line(x,y,a,b,'#765c36',29)
  let count=Math.max(4,Math.floor(Math.hypot(b-y,a-x)/58));for(let j=1;j<count;j++){let q=j/count;foot0(x+(a-x)*q,y+(b-y)*q,Math.atan2(b-y,a-x)+Math.PI/2,.198,-1)}
 }
 for(let k=0;k<4;k++){
  let [x,y]=mapPos(route0[k]),dy=k===1?-108:116
  if(k===step0){glow(x,y,162,'#ffdf76');oval(x,y,91+6*Math.sin(t*4),91+6*Math.sin(t*4),null,'#ffefab',5)}
  oval(x,y,56,56,'#074051',k===step0?'#ffdc64':'#c0fff3',6)
  battleText(k<step0?'✓':String(k+1),x,y+19,55,'#ffe6a1')
  box(x-161,y+dy-46,322,78,'#07243fea',19,'#d9b56d')
  battleText(places0[k],x,y+dy+10,43,'#fff3d0')
 }
 let [x,y]=mapPos(route0[cur]),[a,b]=mapPos(route0[step0]),xx=x+(a-x)*u,yy=y+(b-y)*u,h=158
 g.save();g.translate(xx,yy+25-6*Math.abs(Math.sin(u*20)));g.scale(a>x?1:-1,1)
 g.drawImage(hero,384*(Math.floor(14*u)%4),row*512,384,509,-60,-h,120,h);g.restore()
 box(48,49,457,173,'#061f39ed',25,'#efca7c');battleText('薬師堂への道',276,125,57,'#ffe7ae')
 battleText('夏祭りの道しるべ',276,188,40,'#c6f8e8')
 battleText('地理院タイルを加工　© OpenStreetMap contributors',W-37,904,24,'#e7fff7','right')
}
function render0(){if(scene==="portal0"){diveArt();return true}if(scene==='firstSky'){firstSky();return true}

 switch(scene){
 case 'school0':
  tile0(0)
  if(phase==='home0'){
   let bg=g.createLinearGradient(0,464,0,H);bg.addColorStop(0,'#03142a00');bg.addColorStop(1,'#03142ae8');g.fillStyle=bg;g.fillRect(0,464,W,H-464)
   g.save();g.textAlign='center';g.font='900 105px "Yu Mincho","Noto Serif CJK JP",serif';g.strokeStyle='#1b3044';g.lineWidth=11;g.strokeText('異世界みくら冒険記',836,839);g.fillStyle='#fff1bb';g.fillText('異世界みくら冒険記',836,839);g.restore()
   for(let i of [-1,1]){line(836+i*120,693,836+i*323,693,'#ffe494',3);spark(836+i*343,693,21)}
   battleText('中御蔵',836,707,50,'#ffe5ac')
  }
  if(!reduced)for(let [x,y] of [[282,223],[494,152],[883,178],[1200,170],[1336,138],[1498,113]])glow(x,y,102+13*Math.cos(t*2+x),'#ffce5857')
  return true
 case 'paper0':case 'signed0':
  tile0(2);g.fillStyle='#051b38ae';g.fillRect(0,0,W,H)
  if(scene==='signed0'){foot0(836,458,-.21,2.53,growth.mark0);spark(1077,237,65);break}
  for(let j=0;j<3;j++){let x=285+j*551;foot0(x,418,.15*(j-1),2.22,j);battleText(stamp0[j],x,819,66,'#fff3c5')}
  break
 case 'route0':groundMap0();return true
 case 'vice0':tile0(1);break
 case 'lane0':case 'pasted0':
  g.drawImage(lane9,0,0,W,H)
laneTrail(true)
  break
 case 'chair0':tile0(2);break
 case 'last0':case 'still0':case 'clock0':
  tile0(2);foot0(1200,773,3.12,.77,growth.mark0)
  if(scene!=='last0')watch0(1386,241,1)
  break
 case 'inspect0':case 'watch0':case 'reach0':
  tile0(3)
  if(!reduced)ripple(716,453,142)
  if(scene==='watch0'){g.fillStyle='#07213c86';g.fillRect(0,0,W,H);watch0(836,433,2.16);cap9('午後５時１７分',879);return true}
  if(scene==='inspect0'){
   watch0(211,196,.94)
   hits0.forEach(([a,b],i)=>{
    let d=!!(growth.clues0&(1<<i)),r=110+10*Math.sin(3*t)
    oval(a,b,r,r,'#ffcb381b',d?'#99ffea':'#fff0aa',6);spark(a+r,b,29)
    let y=b+(i===1?-162:i===2?-172:171)
    box(a-184,y-53,368,86,'#04253bef',18,'#ffdb91');battleText((d?'✓ ':'')+clues0[i],a,y+7,43,'#fff4d1')
   })
  }
  return true
 case 'sky0':case 'returnSky0':{
  if(scene==='returnSky0'){
   g.drawImage(pond,0,0,W,H);weather.water(pond)
  }else g.drawImage(opPond,0,0,W,H)
  let direction=scene==='sky0'?-1:1
  for(let i=0;i<3;i++){
   let x=670+((t*39+122*i)%432),y=76+i*34
   g.save();g.globalAlpha=.77*Math.sin(Math.PI*(x-670)/432)
   g.drawImage(vapor2,x-120,y,253,46)
   g.translate(direction<0?1772-x:x,616-y);g.scale(1,-1);g.drawImage(vapor2,-120,0,253,46);g.restore()
  }
  ripple(1102,615,291);break
 }
 default:return false
 }
 if(!reduced)air()
 return true
}
const moodSprites={};
for(const k of ['firefly-unlit','firefly-happy','crab-happy','slime-happy']){const im=moodSprites[k]=new Image();im.src='assets/images/'+k+'.webp';art.push(im)}
function moodSprite(k,x,y,h){const im=moodSprites[k];if(!im?.complete||!im.naturalWidth)return false;const w=im.width*h/im.height;g.drawImage(im,x-w/2,y-h,w,h);return true}
function sprite(i,x,y,h,flip=false){let [a,b,w,z]=[[78,74,486,466],[738,142,365,400],[58,742,498,415],[621,711,628,432]][i];g.save();g.translate(x,y);if(flip)g.scale(-1,1);g.drawImage(frog,a,b,w,z,-h*w/z/2,-h,h*w/z,h);g.restore()}
function oval(x,y,rx,ry,fill,stroke,width=3){g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke()}}
function pad(x,y,s,lit,brittle,face=0){
g.save();g.translate(x,y);g.scale(s,s);
oval(0,12,163,62,'#082c329c');oval(0,12,156,57,null,'#86f9ef8c',3);
if(lit){oval(0,0,164+5*Math.sin(t*4),67,null,'#ffb62f',12);oval(0,0,163+5*Math.sin(t*4),67,null,'#fffabb',5)}
g.save();g.scale(1,.46);g.rotate(face);let grad=g.createLinearGradient(-90,-105,60,140);grad.addColorStop(0,brittle?'#fff4a7':'#dcf278');grad.addColorStop(.47,brittle?'#ffc448':'#79bd36');grad.addColorStop(1,brittle?'#cc6b13':'#19744c');
g.beginPath();g.arc(0,0,140,.38,TAU-.11);g.lineTo(12,3);g.closePath();g.fillStyle=grad;g.fill();g.lineWidth=5;g.strokeStyle=brittle?'#ffeda5':'#cdf7a1';g.stroke()
for(let a=.5;a<TAU-.14;a+=.44){g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(51*Math.cos(a+.17),51*Math.sin(a+.17),128*Math.cos(a),128*Math.sin(a));g.strokeStyle='#385c274a';g.lineWidth=3;g.stroke()}
g.restore();oval(-61,-26,15,7,'#dbffffa8');oval(-79,-16,7,4,'#ffffffaf');g.restore()}
function line(x,y,u,v,color,width){g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()}
function ripple(x,y,r){for(let n=0;n<3;n++){let q=(t*.43+n/3)%1;oval(x,y,25+q*r,9+q*r*.28,null,'rgba(169,243,255,'+(.65*(1-q))+')',5)}}
function star2(x,y,r,c){g.beginPath();for(let i=0;i<10;i++){let k=TAU*i/10-Math.PI/2,rad=r*(i%2?.46:1);g.lineTo(x+Math.cos(k)*rad,y+Math.sin(k)*rad)}g.closePath();g.fillStyle=c;g.fill()}
// iOS Safari requires an actual tap to unlock audio, and can interrupt it
// after switching apps, locking the screen or changing the audio route.
function syncSoundButton(){
 const on=playing&&audioCtx?.state==='running';
 text('sound',playing?(on?'音を切る':'音を再開'):'音を入れる');
 $('sound').setAttribute('aria-pressed',String(!!on));
}
function enableEffects(){
 try{
  if(navigator.audioSession){try{navigator.audioSession.type='playback'}catch{}}
  if(!audioCtx){
   const AudioEngine=window.AudioContext||window.webkitAudioContext;
   if(!AudioEngine)return;
   audioCtx=new AudioEngine();
   audioCtx.addEventListener('statechange',syncSoundButton);
  }
  if(audioCtx.state!=='running'&&audioCtx.state!=='closed'){
   // Both calls happen inside the input event, before any asynchronous fetch.
   const silent=audioCtx.createBufferSource();
   silent.buffer=audioCtx.createBuffer(1,1,audioCtx.sampleRate);
   silent.connect(audioCtx.destination);
   silent.onended=()=>silent.disconnect();
   silent.start(0);
   audioCtx.resume().then(syncSoundButton).catch(syncSoundButton);
  }
 }catch{}
 syncSoundButton();
}
function resumeGameAudio(){
 if(playing&&!document.hidden&&audioCtx&&audioCtx.state!=='running')enableEffects();
}
function sfx(type){
if(!playing||!audioCtx)return;let ac=audioCtx,now=ac.currentTime,o=ac.createOscillator(),v=ac.createGain(),[lo,hi,d]=({slice:[1100,75,.14],splash:[230,850,.22],hit:[190,35,.22],magic:[110,1400,.54],dodge:[700,1700,.12],wind:[335,95,.24]})[type]||[300,70,.2]
o.type=type==='hit'?'triangle':'sine';o.frequency.setValueAtTime(lo,now);o.frequency.exponentialRampToValueAtTime(hi,now+d);v.gain.setValueAtTime(.001,now);v.gain.linearRampToValueAtTime(.092,now+.015);v.gain.exponentialRampToValueAtTime(.001,now+d);o.connect(v);v.connect(ac.destination);o.start();o.stop(now+d+.01)
}
function battleText(s,x,y,size,col,align='center'){
g.save();g.font='900 '+size+'px "Hiragino Kaku Gothic ProN","Noto Sans CJK JP",sans-serif';g.textAlign=align;g.lineWidth=size*.14;g.lineJoin='round';g.strokeStyle='#092337';g.strokeText(s,x,y);g.fillStyle=col;g.fillText(s,x,y);g.restore()}
function box(x,y,w,h,color,r=17,stroke=''){g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=color;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=3;g.stroke()}}
function gauge(x,y,w,ratio,col){box(x,y,w,20,'#041726',10);if(ratio>0)box(x+2,y+2,Math.max(15,(w-4)*ratio),16,col,8)}
const geo={"R":[[7039,5024,7028,5025,6759,5113,6756,5119,6869,5119,6875,5112,7026,5063,7039,5061],[-1513,251,-1515,256,-1513,264,-1502,271,-1429,263,-1391,256,-1364,255,-1357,258,-1349,267,-1345,277,-1343,297,-1339,303,-1331,307,-1323,302,-1321,296,-1324,282,-1324,260,-1317,250,-1303,244,-1285,243,-1275,240,-1254,240,-1243,245,-1237,254,-1225,329,-1224,351,-1221,361,-1208,463,-1205,473,-1204,495,-1201,505,-1188,607,-1185,617,-1184,639,-1169,733,-1165,780,-1167,785,-1176,791,-1243,791,-1256,785,-1273,770,-1285,769,-1295,778,-1297,793,-1305,810,-1304,820,-1299,827,-1290,833,-1275,836,-1142,836,-1123,840,-932,840,-923,846,-921,851,-920,887,-917,897,-917,958,-913,977,-913,1038,-909,1057,-909,1122,-905,1141,-905,1202,-901,1221,-901,1286,-897,1305,-897,1366,-893,1385,-893,1418,-891,1431,-879,1465,-864,1520,-848,1562,-834,1573,-808,1579,-782,1580,-740,1587,-714,1588,-672,1595,-646,1596,-636,1599,-610,1600,-568,1607,-510,1612,-484,1623,-437,1632,-428,1637,-424,1642,-421,1658,-451,1782,-507,1920,-528,1982,-533,1987,-542,1989,-584,1976,-594,1975,-602,1979,-606,1984,-607,1996,-605,2000,-594,2008,-549,2023,-520,2038,-342,2112,-328,2109,-255,2064,-213,2022,-199,2012,-137,1949,-130,1945,-114,1944,-101,1950,-74,1976,-60,1986,-20,2027,-17,2034,-17,2056,-23,2066,-175,2143,-202,2150,-308,2207,-325,2224,-327,2236,-314,2252,-235,2316,-157,2463,-143,2479,-138,2493,-21,2727,2,2757,179,3013,193,3027,251,3097,269,3115,303,3157,345,3193,364,3229,418,3313,422,3322,422,3329,417,3336,190,3442,82,3477,67,3480,-170,3559,-183,3559,-341,3489,-414,3459,-425,3451,-432,3435,-477,3243,-483,3228,-495,3219,-502,3219,-510,3224,-515,3234,-515,3243,-474,3413,-474,3421,-478,3426,-484,3427,-509,3418,-529,3415,-643,3415,-662,3419,-757,3418,-766,3410,-781,3373,-886,3072,-977,2863,-1002,2800,-1019,2764,-1029,2757,-1042,2755,-1055,2765,-1059,2774,-1058,2785,-912,3126,-831,3359,-824,3374,-814,3409,-816,3414,-824,3419,-923,3419,-942,3423,-1067,3423,-1080,3425,-1092,3430,-1101,3442,-1105,3461,-1105,3582,-1109,3601,-1109,3688,-1114,3696,-1119,3698,-1126,3697,-1177,3677,-1183,3671,-1189,3659,-1324,3294,-1324,3270,-1341,3248,-1355,3210,-1356,3199,-1354,3194,-1346,3188,-1091,3128,-1082,3123,-1074,3114,-1072,3109,-1073,3099,-1085,3087,-1100,3085,-1342,3143,-1369,3147,-1377,3144,-1399,3118,-1461,3025,-1461,3018,-1453,3012,-1241,2967,-1225,2961,-1216,2953,-1211,2945,-1209,2933,-1248,2734,-1253,2725,-1265,2715,-1273,2712,-1287,2711,-1306,2715,-1347,2715,-1366,2719,-1411,2719,-1430,2723,-1471,2723,-1490,2727,-1535,2727,-1554,2731,-1576,2732,-1596,2742,-1601,2748,-1638,2822,-1639,2834,-1637,2841,-1626,2860,-1422,3155,-1404,3198,-1386,3250,-1388,3258,-1402,3266,-1476,3276,-1519,3285,-1529,3291,-1533,3298,-1533,3305,-1528,3313,-1518,3318,-1485,3315,-1388,3299,-1374,3299,-1365,3306,-1218,3699,-1200,3716,-1121,3744,-1110,3753,-1109,3858,-1113,3877,-1113,3960,-1120,3970,-1134,3975,-1152,3976,-1246,3991,-1268,3992,-1362,4007,-1384,4008,-1506,4027,-1528,4028,-1594,4039,-1621,4040,-1625,4038,-1632,4028,-1632,4014,-1629,4007,-1613,3994,-1607,3992,-1561,3991,-1435,3972,-1414,3971,-1400,3961,-1393,3947,-1392,3929,-1381,3871,-1372,3801,-1361,3743,-1358,3711,-1366,3701,-1377,3696,-1419,3691,-1553,3668,-1570,3667,-1582,3660,-1596,3642,-1608,3633,-1617,3633,-1627,3642,-1669,3917,-1669,3946,-1665,3965,-1665,4036,-1671,4046,-1682,4051,-1704,4052,-1742,4059,-1760,4059,-1760,4197,-1745,4193,-1739,4187,-1734,4171,-1726,4165,-1695,4160,-1676,4160,-1671,4162,-1665,4171,-1661,4197,-1661,4306,-1657,4325,-1657,4434,-1653,4453,-1653,4554,-1649,4573,-1649,4686,-1645,4705,-1645,4818,-1605,5024,-1608,5032,-1622,5043,-1730,5067,-1760,5071,-1760,5104,-1669,5087,-1623,5076,-1610,5076,-1599,5081,-1592,5091,-1589,5101,-1589,5119,-1555,5119,-1560,5090,-1560,5076,-1553,5066,-1536,5056,-1506,5052,-1325,5015,-1290,5003,-1276,5003,-1260,5008,-1250,5019,-1233,5105,-1233,5119,-1200,5119,-1226,4984,-1232,4971,-1239,4967,-1256,4968,-1546,5028,-1561,5027,-1571,5019,-1575,5010,-1608,4850,-1608,4821,-1612,4802,-1612,4737,-1616,4718,-1616,4625,-1620,4606,-1620,4554,-1612,4542,-1599,4533,-1587,4528,-1526,4528,-1507,4532,-1452,4532,-1447,4534,-1441,4543,-1441,4618,-1437,4637,-1437,4706,-1435,4717,-1425,4726,-1412,4724,-1405,4714,-1404,4653,-1408,4634,-1408,4562,-1405,4555,-1396,4546,-1389,4542,-1378,4541,-1232,4562,-1216,4575,-1213,4582,-1213,4602,-1209,4621,-1209,4670,-1205,4689,-1204,4734,-1197,4744,-1189,4747,-1174,4742,-1167,4735,-1164,4722,-1165,4704,-1168,4694,-1168,4669,-1172,4650,-1172,4625,-1176,4606,-1176,4583,-1172,4575,-1163,4570,-1126,4572,-1116,4575,-1054,4580,-1038,4585,-1029,4590,-1023,4597,-1017,4621,-1017,4646,-1013,4665,-1013,4694,-1009,4713,-1009,4742,-1005,4761,-1005,4786,-1002,4808,-1007,4817,-1018,4823,-1040,4824,-1050,4827,-1095,4827,-1114,4831,-1155,4831,-1174,4835,-1199,4835,-1209,4831,-1216,4825,-1220,4817,-1222,4795,-1227,4789,-1234,4789,-1239,4795,-1241,4805,-1240,4846,-1233,4856,-1219,4860,-1110,4860,-1091,4864,-982,4864,-971,4862,-964,4856,-962,4844,-964,4838,-965,4804,-968,4794,-968,4765,-972,4746,-972,4717,-976,4698,-976,4669,-980,4650,-980,4610,-977,4603,-964,4592,-938,4591,-933,4589,-927,4583,-924,4575,-927,4564,-934,4560,-995,4555,-1014,4551,-1031,4551,-1039,4548,-1047,4541,-1052,4530,-1053,4429,-1056,4423,-1065,4417,-1073,4419,-1078,4424,-1084,4444,-1085,4521,-1088,4528,-1104,4541,-1119,4542,-1134,4539,-1155,4539,-1193,4532,-1293,4521,-1308,4513,-1316,4501,-1316,4433,-1320,4414,-1320,4305,-1312,4288,-1302,4281,-1270,4280,-1251,4276,-1218,4276,-1199,4272,-1162,4272,-1143,4268,-1033,4267,-1015,4260,-985,4259,-979,4262,-974,4270,-968,4307,-962,4327,-954,4336,-940,4343,-878,4344,-859,4348,-734,4348,-715,4352,-594,4352,-575,4356,-556,4356,-551,4358,-545,4367,-545,4402,-549,4421,-549,4454,-553,4473,-553,4502,-557,4521,-557,4547,-563,4556,-586,4563,-655,4563,-674,4567,-743,4567,-762,4571,-796,4572,-811,4580,-820,4596,-821,4622,-817,4641,-817,4710,-813,4729,-813,4798,-809,4817,-809,4886,-805,4905,-805,5002,-801,5021,-800,5055,-797,5065,-796,5083,-789,5109,-789,5119,-760,5119,-764,5090,-757,5077,-744,5068,-636,5039,-591,5024,-579,5025,-570,5033,-553,5119,-520,5119,-536,5038,-536,5017,-531,5007,-515,4997,-412,4967,-373,4953,-363,4955,-358,4960,-353,4973,-349,5034,-345,5053,-344,5079,-341,5089,-341,5119,-304,5119,-309,5064,-312,5054,-313,5024,-316,5014,-317,4988,-320,4978,-320,4937,-315,4926,-305,4918,-280,4911,-79,4869,-67,4870,-61,4879,-61,5119,-40,5119,-40,4941,-37,4931,-35,4903,-36,4729,-32,4710,-32,4553,-28,4534,-28,4505,-24,4486,-24,4457,-18,4418,-9,4412,15,4411,25,4408,130,4408,149,4404,174,4404,193,4400,222,4400,241,4396,270,4396,289,4392,322,4392,341,4388,430,4388,449,4384,466,4384,485,4380,515,4378,531,4370,535,4361,528,4353,513,4351,494,4355,341,4355,322,4359,293,4359,274,4363,245,4363,226,4367,192,4368,182,4371,121,4371,102,4375,-5,4375,-10,4373,-15,4365,-12,4346,-12,4273,-8,4254,-8,4235,-2,4225,25,4216,74,4216,93,4212,142,4212,161,4208,194,4208,213,4204,258,4203,270,4195,273,4184,270,4177,261,4171,217,4171,198,4175,161,4175,142,4179,97,4179,78,4183,29,4183,14,4186,2,4186,-8,4181,-13,4176,-20,4158,-21,4140,-28,4102,-29,4080,-47,3970,-46,3958,-41,3953,-23,3946,-8,3943,49,3924,87,3919,119,3902,173,3888,213,3880,267,3875,361,3860,443,3851,581,3828,622,3824,632,3828,643,3837,649,3845,650,3853,591,4091,564,4176,560,4223,570,4265,599,4322,605,4345,617,4369,623,4389,633,4443,638,4455,647,4462,663,4460,668,4456,671,4445,659,4384,648,4355,629,4269,632,4262,643,4250,661,4240,674,4240,792,4263,1126,4320,1147,4330,1166,4355,1167,4378,1164,4388,1163,4414,1160,4424,1150,4528,1142,4537,1137,4539,1094,4541,1086,4548,1076,4573,1075,4594,1079,4613,1079,4678,1083,4697,1082,4743,1077,4749,1072,4751,1017,4751,998,4748,993,4750,988,4757,992,4766,1001,4771,1034,4772,1053,4776,1076,4776,1081,4778,1086,4784,1087,4838,1091,4857,1092,4882,1098,4896,1095,4922,1103,4969,1104,4991,1107,5001,1108,5023,1111,5033,1116,5079,1119,5089,1119,5119,1163,5119,1156,5094,1155,5076,1136,4962,1136,4945,1132,4926,1132,4889,1128,4870,1128,4841,1124,4822,1124,4789,1120,4770,1120,4729,1116,4710,1116,4665,1112,4646,1112,4601,1109,4582,1116,4573,1173,4579,1180,4576,1186,4569,1191,4543,1192,4517,1199,4475,1200,4449,1203,4439,1204,4413,1207,4403,1212,4349,1215,4339,1220,4278,1227,4266,1247,4250,1253,4248,1278,4248,1288,4251,1314,4252,1324,4255,1350,4256,1360,4259,1386,4260,1396,4263,1422,4264,1441,4268,1458,4268,1500,4275,1562,4280,1604,4287,1630,4288,1640,4291,1666,4292,1676,4295,1702,4296,1712,4299,1738,4300,1757,4304,1775,4303,1805,4292,1826,4292,1836,4295,1858,4296,1884,4302,1900,4312,1903,4319,1904,4378,1911,4388,1918,4390,1922,4389,1928,4381,1928,4265,1931,4255,1932,4229,1936,4210,1935,4193,1927,4183,1920,4183,1915,4187,1912,4193,1905,4252,1897,4262,1886,4267,1841,4267,1822,4263,1757,4263,1747,4260,1721,4259,1702,4255,1681,4255,1671,4252,1645,4251,1635,4248,1609,4247,1590,4243,1565,4243,1555,4240,1529,4239,1519,4236,1497,4235,1423,4224,1397,4223,1355,4216,1329,4215,1319,4212,1210,4200,1203,4203,1197,4210,1195,4233,1188,4245,1162,4266,1147,4273,1137,4273,1029,4255,999,4248,937,4239,907,4232,869,4227,839,4220,777,4211,747,4204,685,4195,661,4190,643,4182,628,4161,625,4145,652,4040,659,4020,695,3868,703,3843,716,3831,749,3809,769,3801,875,3787,885,3784,914,3784,933,3780,1054,3780,1092,3787,1114,3788,1165,3796,1182,3796,1192,3799,1322,3816,1395,3831,1482,3854,1597,3895,1679,3933,1694,3943,1827,4013,1942,4077,1968,4096,1989,4105,2030,4148,2058,4167,2164,4222,2261,4255,2330,4285,2379,4318,2387,4330,2387,4590,2390,4605,2403,4623,2407,4633,2412,4679,2438,4793,2438,4804,2427,4816,2399,4834,2383,4838,2367,4829,2345,4804,2336,4803,2331,4808,2331,4815,2346,4833,2358,4852,2357,4860,2349,4868,2291,4906,2167,5001,2087,5044,2066,5051,2049,5051,2030,5055,2009,5055,1990,5059,1965,5059,1946,5063,1931,5063,1926,5061,1920,5052,1920,5029,1923,5019,1924,4993,1920,4974,1911,4892,1908,4882,1908,4865,1900,4805,1892,4797,1883,4797,1873,4806,1870,4830,1875,4842,1876,4863,1879,4873,1879,4902,1883,4921,1883,4962,1887,4981,1887,5037,1882,5047,1866,5064,1830,5071,1801,5071,1782,5075,1745,5075,1726,5079,1689,5079,1670,5083,1637,5083,1618,5087,1581,5087,1562,5091,1528,5092,1518,5095,1485,5095,1466,5099,1433,5099,1414,5103,1381,5103,1362,5107,1337,5107,1323,5111,1319,5119,1773,5119,1776,5114,1781,5112,1822,5112,1837,5108,1876,5107,1888,5108,1893,5114,1893,5119,2136,5119,2143,5110,2193,5087,2217,5071,2257,5040,2284,5008,2339,4980,2445,4901,2467,4889,2478,4891,2487,4899,2594,5057,2614,5101,2618,5119,2657,5119,2656,5112,2623,5046,2593,4999,2565,4962,2517,4887,2509,4870,2493,4809,2500,4798,2589,4736,2640,4694,2692,4657,2773,4593,2844,4546,2853,4546,2963,4579,3012,4591,3116,4611,3222,4628,3235,4634,3249,4648,3262,4668,3269,4687,3288,4725,3298,4740,3351,4853,3351,4874,3355,4893,3355,4936,3348,4946,3290,4965,3201,4990,3193,4990,3171,4983,3127,4945,3120,4942,3115,4943,2967,5046,2886,5107,2880,5114,2879,5119,2972,5119,2972,5097,2982,5082,3041,5037,3089,5005,3107,4997,3114,4997,3136,5004,3154,5020,3177,5035,3191,5034,3294,5002,3303,5002,3311,5006,3321,5019,3322,5033,3293,5100,3288,5119,3325,5119,3328,5097,3339,5058,3387,4951,3388,4861,3387,4852,3378,4828,3296,4669,3293,4657,3301,4646,3306,4644,3346,4644,3365,4648,3406,4648,3425,4652,3562,4652,3581,4648,3634,4648,3653,4644,3686,4644,3705,4640,3726,4640,3805,4628,3827,4627,3837,4624,3858,4624,3871,4630,3879,4641,3883,4657,3883,4746,3887,4765,3887,4814,3890,4829,3899,4846,3903,4869,3903,4918,3863,5119,3900,5119,3900,5109,3911,5055,3916,5017,3926,4974,3937,4966,3955,4968,3976,4974,3986,4973,3992,4967,3990,4956,3983,4950,3957,4943,3944,4937,3939,4932,3932,4914,3932,4889,3928,4870,3928,4841,3924,4822,3924,4785,3920,4766,3920,4729,3916,4710,3916,4673,3912,4652,3916,4629,3921,4619,3933,4612,4005,4600,4042,4600,4062,4605,4079,4613,4099,4626,4113,4639,4131,4670,4147,4724,4184,4876,4200,4932,4227,5057,4228,5071,4235,5101,4235,5119,4323,5119,4295,4968,4278,4896,4232,4730,4232,4719,4235,4712,4250,4703,4267,4705,4319,4723,4406,4744,4421,4754,4542,4949,4630,5100,4635,5113,4635,5119,4674,5119,4674,5114,4609,5004,4608,4992,4614,4983,4676,4964,4744,4947,4950,4889,4978,4892,5052,4907,5067,4907,5095,4898,5105,4900,5136,4936,5174,4993,5208,5049,5238,5093,5250,5115,5250,5119,5293,5119,5289,5107,5176,4930,5132,4874,5115,4859,5101,4857,5065,4869,5053,4869,4963,4852,4948,4852,4767,4903,4699,4920,4651,4935,4627,4940,4591,4953,4585,4953,4578,4950,4569,4939,4539,4886,4461,4766,4448,4740,4449,4733,4455,4726,4593,4655,4672,4605,4765,4540,4801,4504,4804,4498,4801,4467,4805,4458,4813,4451,4832,4444,5097,4380,5115,4379,5177,4368,5194,4368,5204,4372,5262,4419,5314,4453,5375,4497,5403,4510,5412,4519,5415,4526,5415,4546,5408,4575,5202,4727,5191,4738,5187,4746,5187,4753,5194,4762,5208,4764,5221,4757,5429,4604,5445,4585,5449,4561,5453,4557,5459,4556,5471,4562,5598,4664,5753,4779,5762,4790,5760,4800,5650,4894,5570,4954,5503,4998,5494,5006,5422,5054,5327,5112,5324,5119,5406,5119,5407,5114,5417,5105,5453,5084,5596,4985,5653,4941,5674,4930,5683,4934,5691,4946,5697,4963,5763,5098,5767,5109,5767,5119,5807,5119,5794,5084,5727,4947,5714,4916,5712,4905,5714,4899,5731,4882,5745,4872,5787,4834,5812,4814,5826,4808,5853,4812,6152,4812,6159,4815,6167,4829,6180,4888,6229,5039,6259,5102,6263,5119,6331,5119,6329,5106,6313,5071,6314,5066,6321,5059,6460,5023,6475,5017,6484,5005,6484,4998,6479,4990,6469,4985,6460,4985,6351,5012,6331,5019,6297,5026,6286,5018,6274,4986,6272,4971,6278,4962,6548,4880,6558,4880,6565,4887,6637,5101,6639,5119,6679,5119,6598,4874,6595,4852,6584,4826,6567,4751,6561,4736,6552,4728,6542,4727,6534,4732,6529,4742,6529,4751,6546,4821,6546,4829,6539,4837,6420,4873,6414,4872,6408,4867,6404,4858,6395,4796,6390,4778,6378,4765,6366,4763,6356,4769,6348,4785,6363,4873,6360,4887,6342,4897,6279,4916,6260,4918,6253,4913,6236,4867,6199,4707,6154,4556,6139,4527,6134,4512,6079,4392,5995,4253,5995,4246,6000,4241,6025,4236,6251,4207,6498,4166,6507,4168,6512,4173,6659,4613,6664,4622,6676,4632,6691,4634,6886,4586,6898,4588,6905,4595,6920,4624,6925,4639,7030,4857,7034,4862,7039,4863,7039,4760,7035,4759,7025,4747,7018,4728,6945,4577,6945,4568,6950,4561,6995,4536,7002,4530,7012,4513,7021,4487,7030,4481,7039,4480,7039,4435,7011,4440,6993,4448,6982,4460,6973,4489,6962,4503,6905,4535,6715,4583,6698,4583,6692,4577,6558,4177,6557,4170,6559,4165,6567,4160,6630,4160,6649,4156,6722,4156,6741,4160,6798,4160,6817,4164,6842,4164,7011,4207,7039,4212,7039,4086,7033,4083,7028,4072,7004,3986,6872,3785,6829,3682,6820,3642,6799,3516,6786,3464,6724,3340,6715,3330,6708,3327,6695,3327,6688,3330,6682,3336,6679,3343,6679,3359,6682,3369,6738,3481,6747,3521,6752,3559,6776,3687,6827,3811,6958,4009,6982,4098,6980,4106,6975,4110,6956,4108,6859,4083,6831,4079,6809,4079,6790,4075,6733,4075,6714,4071,6657,4071,6638,4075,6569,4075,6553,4078,6545,4076,6541,4071,6536,4050,6536,3965,6532,3946,6532,3901,6529,3886,6504,3828,6456,3750,6437,3734,6422,3731,6405,3731,6386,3735,6317,3735,6298,3739,6269,3739,6254,3742,6245,3748,6236,3764,6231,3801,6231,3830,6228,3840,6227,3862,6208,3925,6198,3946,6149,4017,6133,4028,5992,4081,5962,4099,5916,4139,5910,4141,5903,4140,5897,4135,5888,4118,5612,3774,5430,3556,5415,3530,5396,3508,5393,3500,5394,3493,5399,3486,5432,3453,5442,3439,5596,3285,5608,3270,5627,3258,5712,3149,5791,3021,5837,2928,5844,2922,5852,2921,6065,3007,6076,3015,6077,3023,6075,3029,6056,3062,6000,3176,6000,3199,6004,3206,6016,3215,6035,3215,6052,3201,6077,3152,6087,3137,6127,3056,6138,3044,6144,3043,6167,3051,6260,3094,6280,3101,6299,3099,6309,3091,6312,3084,6312,3071,6307,3061,6295,3051,6265,3038,6257,3029,6260,3014,6290,2949,6290,2942,6286,2933,6276,2924,6266,2923,6250,2932,6219,3000,6213,3007,6203,3010,6139,2981,5875,2874,5870,2868,5870,2859,5879,2836,5902,2791,5911,2764,5922,2743,5943,2692,5953,2675,5960,2670,5968,2669,5977,2672,6012,2690,6027,2695,6144,2749,6158,2748,6171,2736,6172,2726,6165,2712,6157,2706,6140,2700,6103,2681,6088,2676,5997,2634,5980,2623,5979,2613,6032,2491,6041,2482,6054,2481,6152,2514,6176,2519,6218,2524,6252,2531,6278,2532,6297,2536,6318,2536,6337,2540,6358,2540,6377,2544,6402,2544,6421,2548,6491,2539,6577,2524,6595,2523,6687,2502,6698,2513,6741,2635,6750,2655,6761,2666,6773,2668,6786,2658,6789,2652,6789,2641,6741,2506,6742,2494,6749,2487,6768,2480,6885,2449,6893,2454,6896,2461,6920,2579,6932,2610,6984,2661,7011,2671,7039,2676,7039,2623,7027,2621,7012,2613,6975,2576,6968,2554,6942,2420,6934,2401,6927,2394,6918,2390,6905,2389,6759,2431,6590,2471,6544,2476,6458,2491,6443,2491,6435,2485,6436,2437,6440,2418,6440,2389,6444,2370,6444,2345,6448,2326,6448,2297,6452,2278,6452,2249,6455,2239,6456,2213,6452,2194,6451,2164,6448,2154,6448,2129,6444,2110,6444,2085,6440,2066,6439,2036,6436,2026,6436,2001,6432,1982,6431,1952,6428,1942,6427,1908,6422,1881,6417,1872,6409,1867,6402,1867,6395,1871,6388,1884,6391,1930,6395,1949,6395,1974,6399,1993,6399,2018,6403,2037,6404,2067,6407,2077,6407,2102,6411,2121,6412,2151,6415,2161,6415,2186,6419,2205,6419,2238,6415,2257,6415,2286,6411,2305,6411,2334,6408,2344,6407,2378,6403,2397,6403,2426,6399,2445,6399,2474,6396,2482,6387,2490,6369,2491,6359,2488,6329,2487,6310,2483,6285,2483,6181,2467,6079,2434,6074,2428,6077,2416,6123,2355,6137,2317,6185,2245,6247,2095,6275,1967,6275,1872,6256,1766,6255,1748,6228,1570,6228,1549,6231,1539,6236,1493,6271,1392,6291,1319,6292,1297,6296,1278,6296,1257,6300,1238,6300,1213,6303,1203,6303,1188,6299,1171,6249,1026,6156,894,5978,724,5936,666,5901,635,5879,619,5724,542,5709,532,5659,507,5552,425,5544,417,5542,405,5701,173,5724,143,5769,54,5792,37,5821,28,5882,37,6097,122,6107,122,6243,78,6323,48,6336,37,6340,29,6339,19,6329,8,6317,4,6194,50,6109,77,6098,77,5929,10,5922,5,5920,0,5703,0,5707,12,5721,35,5722,44,5674,142,5486,414,5336,623,5290,680,5282,684,5276,683,5251,665,5213,627,5199,617,5173,591,5131,557,5085,515,5069,507,5062,507,5053,514,5051,525,5055,533,5074,552,5116,586,5134,604,5176,638,5206,668,5220,678,5248,706,5255,719,5254,729,5250,738,5199,816,5138,930,5130,940,5120,944,5111,940,5044,862,4970,780,4960,766,4938,744,4928,730,4906,708,4896,694,4874,672,4864,658,4810,599,4741,506,4629,334,4567,223,4568,217,4573,212,4921,73,4929,67,4935,54,4932,34,4932,0,4902,0,4905,43,4898,52,4556,188,4549,187,4540,180,4492,105,4488,94,4469,0,4424,0,4428,27,4442,85,4440,99,4426,110,4330,164,4206,242,4184,253,4175,253,4170,248,4169,242,4208,92,4215,72,4231,7,4231,0,4171,0,4169,18,4152,75,4044,495,4008,676,3996,744,3995,762,3987,775,3886,850,3772,929,3758,931,3750,928,3742,917,3735,895,3728,882,3717,875,3704,878,3698,886,3698,893,3713,933,3715,961,3712,968,3700,981,3678,993,3558,1033,3525,1042,3515,1041,3501,1032,3492,1010,3451,756,3402,528,3397,516,3391,510,3385,507,3378,507,3368,515,3365,522,3365,531,3419,777,3462,1037,3462,1047,3459,1052,3452,1057,3421,1066,3412,1064,3404,1054,3385,974,3377,964,3365,962,3354,965,3346,974,3348,995,3363,1057,3362,1076,3355,1085,3348,1089,3314,1099,3269,1099,3218,1107,3196,1108,3186,1111,3164,1112,3154,1115,3132,1116,3122,1119,3097,1119,3078,1123,3041,1123,3022,1127,2971,1127,2966,1125,2960,1116,2960,1097,2964,1078,2967,1029,2960,1019,2947,1017,2939,1023,2936,1029,2931,1057,2931,1082,2928,1092,2927,1113,2919,1125,2898,1135,2873,1135,2854,1139,2822,1139,2814,1135,2808,1128,2787,1082,2743,1014,2676,926,2644,898,2556,837,2549,828,2554,823,2574,824,2740,855,2754,855,2762,851,2770,841,2771,821,2769,816,2762,809,2751,804,2689,795,2659,788,2557,771,2538,765,2532,757,2528,738,2528,705,2541,661,2575,579,2632,371,2638,363,2646,360,2698,360,2717,364,2762,364,2781,368,2802,368,3140,435,3154,436,3384,483,3403,482,3553,436,3559,433,3567,424,3568,414,3564,407,3553,401,3545,401,3405,444,3389,446,3059,380,3045,379,2915,352,2901,351,2821,335,2797,328,2789,319,2788,301,2805,203,2812,194,2822,188,2833,184,2849,183,2858,177,2858,170,2854,166,2823,161,2815,155,2812,148,2812,121,2823,79,2839,0,2799,0,2799,70,2767,258,2756,300,2747,313,2737,318,2669,311,2590,299,2529,295,2510,288,2504,279,2504,261,2532,141,2531,127,2524,121,2515,121,2505,130,2474,263,2469,276,2464,281,2455,285,2413,283,2394,279,2373,279,2354,275,2297,271,2149,247,2092,236,1945,197,1890,176,1882,165,1881,156,1897,129,1979,11,1982,0,1943,0,1938,16,1906,64,1897,74,1886,79,1867,77,1856,68,1821,16,1816,0,1775,0,1778,10,1850,115,1855,127,1852,140,1797,208,1781,223,1774,225,1766,222,1676,114,1659,97,1648,95,1637,104,1635,108,1637,119,1732,231,1735,238,1735,277,1732,284,1681,344,1559,466,1549,480,1523,506,1513,520,1479,557,1470,561,1456,557,1442,543,1405,495,1401,493,1392,495,1391,504,1422,553,1432,574,1439,597,1439,605,1434,618,1389,674,1358,692,1335,714,1175,908,1163,918,1148,925,1125,927,1117,924,1109,917,1013,751,1003,730,985,702,809,395,805,384,807,371,805,356,798,348,783,340,769,322,601,31,590,8,589,0,516,0,524,21,640,221,682,289,748,409,814,521,819,533,819,550,814,568,809,574,775,594,596,687,588,694,586,698,587,706,624,777,634,792,647,819,659,832,671,832,714,811,727,812,737,817,746,828,760,857,770,872,808,949,821,970,830,977,844,973,990,894,998,891,1009,891,1020,895,1034,912,1067,977,1067,1022,1063,1038,1057,1048,1041,1068,1015,1094,1005,1108,983,1130,973,1144,895,1222,885,1236,860,1261,844,1270,835,1269,823,1261,804,1238,770,1204,760,1190,726,1156,716,1142,682,1108,672,1105,660,1113,657,1120,660,1130,697,1171,775,1265,797,1287,805,1299,805,1310,764,1353,750,1363,695,1418,685,1432,651,1466,495,1661,485,1666,471,1664,459,1651,301,1410,296,1398,296,1385,302,1369,321,1353,457,1256,463,1248,463,1240,460,1234,451,1227,440,1229,294,1334,282,1339,265,1339,250,1329,173,1210,156,1173,159,1159,176,1143,237,1101,393,1000,404,988,405,980,402,973,393,966,379,970,144,1123,133,1125,126,1122,113,1106,63,1022,29,970,21,952,23,939,30,929,117,880,181,833,321,739,335,724,335,714,305,638,252,470,254,454,270,443,275,436,275,426,268,408,256,397,245,398,209,413,201,423,201,430,229,505,232,520,277,661,279,680,276,687,262,698,238,711,230,720,228,730,234,750,231,760,200,783,187,786,182,784,174,773,145,688,141,683,133,679,124,680,119,683,115,690,116,700,147,789,147,806,140,824,132,831,6,908,-3,909,-10,906,-19,895,-93,762,-175,630,-443,179,-443,174,-438,167,-420,160,-174,85,-165,87,-156,99,-83,295,-72,316,-1,483,7,492,20,494,29,485,28,476,-29,347,-69,249,-130,85,-130,76,-124,70,-115,66,-39,44,-27,44,-16,49,-8,62,39,197,47,208,60,210,68,204,70,193,32,82,32,49,38,27,42,20,59,5,60,0,-38,0,-44,7,-78,18,-90,18,-97,14,-103,5,-103,0,-133,0,-133,28,-135,33,-144,40,-289,84,-362,109,-393,116,-450,134,-461,134,-474,123,-538,21,-547,4,-547,0,-579,0,-576,11,-542,67,-542,75,-548,82,-562,87,-762,127,-779,127,-792,122,-804,113,-808,106,-826,34,-833,25,-844,22,-851,25,-859,35,-858,46,-841,105,-841,122,-848,134,-874,143,-1002,167,-1025,165,-1033,161,-1042,149,-1075,0,-1125,0,-1120,31,-1090,157,-1090,168,-1101,181,-1114,187,-1214,206,-1230,204,-1239,193,-1264,94,-1283,0,-1317,0,-1308,55,-1277,185,-1280,200,-1288,208,-1295,211,-1323,211,-1360,216,-1496,240,-1504,243],[4743,4489,4743,4511,4733,4524,4675,4562,4638,4590,4571,4630,4450,4692,4442,4698,4413,4710,4401,4710,4340,4695,4296,4680,4243,4665,4229,4663,4222,4660,4217,4654,4216,4645,4221,4625,4238,4592,4260,4570,4285,4557,4449,4528,4491,4523,4504,4518,4543,4515,4648,4491,4717,4472,4728,4472,4735,4475],[2460,4360,2495,4377,2546,4407,2696,4482,2795,4524,2804,4532,2803,4538,2798,4543,2678,4627,2651,4656,2506,4758,2490,4767,2484,4766,2476,4754,2463,4676,2448,4606,2448,4565,2452,4546,2452,4368],[6148,4761,6140,4767,6125,4767,6115,4763,6061,4711,6053,4707,6042,4709,6035,4718,6037,4730,6059,4755,6059,4762,6052,4767,5845,4767,5835,4764,5813,4763,5791,4757,5680,4674,5661,4662,5477,4515,5352,4422,5329,4408,5303,4407,5262,4380,5253,4371,5250,4362,5251,4358,5256,4353,5653,4286,5668,4288,5681,4299,5692,4304,5713,4305,5908,4256,5923,4256,5933,4264,6026,4417,6044,4452,6097,4573,6136,4712,6147,4744],[-1275,4106,-1269,4115,-1269,4220,-1272,4227,-1286,4235,-1308,4236,-1342,4242,-1351,4248,-1357,4258,-1357,4268,-1353,4281,-1353,4362,-1349,4381,-1349,4493,-1353,4501,-1364,4509,-1379,4511,-1446,4499,-1519,4499,-1538,4495,-1603,4495,-1614,4490,-1621,4482,-1624,4474,-1624,4373,-1628,4354,-1628,4253,-1632,4234,-1632,4163,-1630,4158,-1622,4152,-1603,4148,-1553,4143,-1543,4140,-1525,4139,-1431,4124,-1409,4123,-1315,4108,-1287,4105],[4218,3986,4225,3990,4230,4001,4248,4100,4290,4209,4290,4220,4279,4232,4223,4266,4194,4277,4142,4306,4134,4307,4126,4300,4120,4283,4083,4135,4076,4115,4060,4050,4060,4043,4063,4036,4073,4029,4123,4014,4141,4005],[6491,3987,6491,4038,6495,4057,6495,4072,6493,4077,6485,4083,6190,4131,6168,4132,6158,4135,6108,4140,6070,4147,6048,4148,6010,4155,5980,4156,5976,4152,5976,4147,5984,4138,6009,4121,6135,4074,6165,4060,6180,4045,6222,3984,6231,3975,6238,3972,6366,3972,6385,3976,6480,3976,6485,3978],[-87,3962,-82,3967,-77,3981,-76,4003,-61,4101,-56,4155,-45,4221,-45,4302,-49,4321,-49,4384,-52,4391,-60,4397,-82,4403,-103,4403,-122,4407,-152,4408,-162,4411,-191,4411,-210,4415,-239,4415,-258,4419,-287,4419,-306,4423,-331,4423,-368,4428,-390,4435,-411,4436,-420,4442,-421,4451,-411,4459,-379,4459,-368,4463,-353,4463,-343,4460,-314,4460,-295,4456,-266,4456,-247,4452,-218,4452,-199,4448,-170,4448,-151,4444,-122,4444,-103,4440,-62,4438,-54,4444,-53,4518,-56,4528,-57,4550,-60,4560,-61,4582,-69,4633,-69,4824,-71,4829,-79,4835,-113,4844,-337,4892,-366,4904,-386,4918,-402,4926,-493,4948,-563,4976,-662,5009,-734,5027,-750,5027,-756,5019,-757,4996,-760,4986,-760,4917,-764,4898,-764,4829,-768,4810,-768,4741,-772,4722,-772,4653,-776,4634,-775,4624,-770,4618,-751,4612,-682,4612,-663,4608,-594,4608,-575,4604,-541,4603,-525,4594,-517,4579,-512,4542,-512,4513,-508,4494,-508,4461,-504,4442,-504,4413,-501,4403,-500,4365,-497,4355,-497,4336,-500,4328,-513,4315,-530,4311,-583,4311,-602,4307,-727,4307,-746,4303,-867,4303,-886,4299,-913,4299,-920,4296,-926,4288,-933,4248,-939,4228,-947,4219,-961,4212,-980,4212,-990,4215,-1027,4215,-1046,4219,-1079,4219,-1098,4223,-1135,4223,-1154,4227,-1187,4227,-1214,4230,-1230,4222,-1236,4212,-1236,4165,-1240,4146,-1240,4126,-1235,4115,-1221,4100,-1199,4092,-1149,4087,-1139,4084,-1121,4083,-1055,4072,-1033,4071,-995,4064,-973,4063,-935,4056,-913,4055,-875,4048,-853,4047,-815,4040,-793,4039,-755,4032,-733,4031,-695,4024,-673,4023,-635,4016,-613,4015,-575,4008,-553,4007,-543,4004,-525,4003,-487,3996,-465,3995,-399,3984,-377,3983,-311,3972,-246,3972,-236,3975,-210,3976,-159,3968,-137,3967,-127,3964,-99,3961],[5061,4316,5060,4321,5055,4326,5038,4331,4756,4376,4662,4395,4524,4416,4493,4424,4472,4424,4438,4431,4392,4436,4242,4461,4230,4461,4197,4450,4162,4428,4152,4415,4141,4374,4141,4363,4148,4354,4229,4311,4361,4227,4449,4165,4652,4029,4661,4021,4845,3900,4853,3901,4870,3925,5021,4200],[6487,3905,6486,3923,6481,3929,6476,3931,6373,3931,6354,3927,6267,3927,6262,3925,6258,3920,6257,3914,6271,3867,6277,3793,6286,3785,6305,3780,6374,3780,6393,3776,6414,3776,6421,3779,6427,3784,6454,3828,6468,3856],[-1598,3713,-1579,3704,-1566,3704,-1422,3728,-1412,3733,-1405,3741,-1401,3750,-1401,3758,-1425,3910,-1431,3923,-1441,3933,-1454,3939,-1472,3940,-1510,3947,-1532,3948,-1570,3955,-1607,3955,-1620,3949,-1630,3939,-1635,3929,-1635,3917,-1604,3722],[3817,3578,3826,3584,3831,3596,3884,3812,3901,3869,3951,4069,3949,4086,3930,4102,3913,4110,3890,4109,3878,4115,3862,4132,3857,4148,3849,4161,3849,4168,3853,4172,3860,4172,3889,4153,3915,4143,3949,4121,3958,4120,3964,4124,3970,4140,4004,4280,4011,4300,4018,4329,4018,4340,3988,4387,3973,4402,3847,4451,3841,4450,3836,4444,3830,4426,3807,4319,3789,4270,3784,4250,3784,4241,3788,4227,3800,4213,3803,4206,3802,4202,3793,4196,3770,4194,3760,4187,3664,3980,3657,3972,3648,3971,3642,3977,3642,3989,3708,4136,3725,4179,3736,4200,3777,4301,3807,4421,3803,4472,3797,4481,3778,4487,3676,4504,3590,4523,3578,4522,3568,4517,3560,4508,3515,4423,3510,4408,3435,4255,3430,4240,3359,4095,3354,4080,3276,3925,3272,3913,3273,3905,3284,3895,3385,3844,3455,3774,3571,3688,3627,3674,3717,3631,3788,3589,3809,3579],[4897,3864,4903,3856,4989,3793,5212,3641,5301,3577,5328,3561,5342,3558,5357,3567,5557,3807,5827,4145,5850,4168,5857,4172,5861,4178,5850,4186,5730,4216,5715,4216,5630,4231,5612,4232,5534,4247,5472,4256,5442,4263,5380,4272,5350,4279,5134,4315,5123,4314,5116,4309,5111,4300,5090,4236,5071,4188,4897,3873],[-222,3629,-220,3654,-209,3674,-209,3709,-216,3725,-216,3734,-210,3748,-213,3769,-213,3802,-209,3821,-209,3840,-211,3845,-217,3850,-242,3855,-272,3856,-302,3863,-320,3864,-358,3871,-392,3872,-446,3883,-480,3884,-490,3887,-508,3888,-534,3895,-596,3900,-682,3915,-736,3919,-782,3927,-804,3928,-870,3939,-892,3940,-902,3943,-948,3948,-958,3951,-980,3952,-1042,3963,-1052,3962,-1059,3955,-1060,3869,-1056,3850,-1056,3593,-1052,3574,-1052,3487,-1050,3482,-1044,3477,-954,3476,-935,3472,-765,3473,-759,3478,-757,3483,-756,3591,-749,3604,-742,3608,-735,3608,-727,3603,-721,3591,-720,3483,-714,3474,-709,3472,-674,3472,-655,3468,-526,3468,-449,3499,-401,3522,-398,3530,-411,3542,-411,3549,-404,3556,-233,3620],[666,3710,665,3721,656,3727,476,3752,466,3755,412,3760,382,3767,220,3792,114,3815,64,3813,-2,3823,-24,3824,-62,3831,-84,3832,-122,3839,-135,3839,-149,3831,-160,3802,-160,3753,-164,3734,-164,3649,-168,3623,-162,3613,-147,3606,211,3490,284,3455,299,3450,344,3427,359,3422,404,3399,447,3380,455,3379,462,3382,470,3391,494,3428,590,3561,612,3605,622,3620],[4367,3283,4375,3286,4659,3493,4698,3519,4786,3569,4804,3582,4843,3623,4922,3761,4926,3777,4922,3787,4913,3796,4874,3823,4839,3853,4715,3934,4614,4006,4584,4024,4576,4023,4566,4015,4487,3890,4475,3881,4465,3884,4458,3893,4458,3903,4542,4033,4546,4042,4545,4052,4527,4068,4422,4142,4330,4200,4322,4201,4313,4195,4307,4183,4273,4094,4272,4081,4275,4071,4275,4060,4256,3962,4255,3933,4246,3920,4239,3917,4233,3918,4204,3943,4175,3955,4119,3968,4057,3986,4048,3985,4041,3979,4005,3854,3992,3836,3988,3826,3931,3603,3924,3583,3913,3533,3916,3527,3929,3517,4097,3425,4125,3416,4138,3416,4160,3422,4177,3436,4191,3458,4214,3533,4274,3677,4280,3685,4294,3692,4304,3691,4311,3686,4317,3676,4317,3662,4270,3552,4269,3545,4275,3531,4274,3526,4258,3515,4252,3506,4213,3383,4222,3367,4255,3340,4321,3307,4354,3287],[2358,4170,2349,4178,2338,4178,2330,4175,2215,4111,2187,4087,2135,4061,2120,4056,2045,4016,2023,4015,2006,4019,1985,4019,1979,4017,1921,3984,1740,3890,1725,3880,1619,3829,1539,3797,1448,3768,1339,3744,1215,3724,1193,3723,1174,3719,1149,3719,1130,3715,1081,3715,1062,3711,949,3711,930,3715,915,3715,910,3713,904,3704,905,3683,938,3643,960,3621,1007,3551,1026,3507,1055,3428,1066,3408,1084,3390,1120,3371,1170,3351,1242,3327,1257,3326,1264,3333,1267,3341,1272,3391,1281,3445,1290,3454,1301,3455,1311,3448,1312,3428,1296,3326,1298,3314,1303,3309,1321,3302,1466,3261,1471,3263,1479,3274,1503,3447,1507,3456,1511,3459,1523,3459,1532,3452,1535,3441,1524,3374,1515,3292,1512,3282,1512,3261,1519,3249,1545,3240,1583,3235,1759,3199,1957,3149,1972,3150,1980,3156,1986,3168,2028,3316,2060,3414,2061,3430,2052,3440,1974,3459,1547,3552,1532,3558,1527,3563,1525,3568,1526,3574,1531,3580,1542,3583,1955,3491,2062,3466,2071,3468,2076,3473,2145,3675,2177,3755,2221,3855,2280,3980,2285,3995,2307,4041,2315,4053,2325,4083,2356,4152,2359,4162],[1690,3159,1693,3165,1693,3172,1684,3179,1542,3211,1480,3220,1310,3273,1255,3288,1168,3317,1091,3346,1066,3363,1043,3386,1027,3408,980,3531,944,3591,917,3624,860,3681,846,3691,820,3717,808,3725,782,3731,746,3734,715,3715,705,3703,652,3597,649,3581,653,3561,659,3547,683,3522,697,3512,731,3478,745,3468,775,3438,780,3429,783,3419,792,3333,799,3295,800,3269,808,3218,808,3202,811,3195,820,3186,839,3172,844,3170,874,3172,884,3175,906,3176,1013,3192,1047,3191,1285,3140,1395,3119,1593,3072,1610,3072,1621,3077],[2622,3010,2629,3025,2681,3181,2684,3196,2716,3294,2717,3310,2709,3320,2700,3327,2686,3333,2525,3386,2515,3385,2501,3375,2496,3364,2466,3254,2461,3248,2450,3246,2438,3252,2435,3258,2435,3267,2467,3381,2465,3396,2457,3407,2449,3411,2426,3415,2404,3416,2350,3431,2334,3428,2329,3423,2324,3411,2295,3305,2288,3296,2277,3295,2266,3300,2263,3306,2263,3315,2295,3425,2295,3432,2291,3441,2284,3447,2274,3451,2207,3468,2137,3489,2128,3489,2115,3480,2109,3467,2074,3358,2017,3162,2018,3147,2028,3134,2052,3124,2284,3067,2378,3047,2395,3039,2419,3039,2563,3007,2595,2997,2604,2998],[-1258,2917,-1260,2922,-1268,2927,-1460,2968,-1486,2977,-1492,2976,-1505,2963,-1587,2844,-1591,2835,-1590,2827,-1568,2784,-1556,2776,-1543,2772,-1502,2772,-1483,2768,-1438,2768,-1419,2764,-1378,2764,-1359,2760,-1297,2758,-1289,2764,-1285,2773],[1791,2750,1799,2773,1811,2845,1809,2860,1801,2870,1782,2879,1760,2880,1621,2917,1609,2916,1597,2908,1592,2898,1592,2857,1588,2838,1588,2801,1585,2786,1585,2776,1590,2769,1601,2764,1619,2763,1757,2740,1774,2740,1784,2744],[3784,2674,3788,2678,3789,2685,3787,2722,3783,2741,3783,2778,3779,2797,3779,2842,3775,2861,3775,3058,3779,3077,3779,3098,3783,3117,3783,3138,3787,3157,3788,3183,3791,3193,3792,3215,3795,3225,3804,3299,3831,3433,3832,3447,3847,3513,3845,3524,3835,3532,3659,3630,3618,3650,3568,3663,3510,3703,3490,3719,3464,3745,3435,3769,3426,3773,3418,3771,3406,3759,3304,3618,3291,3607,3280,3609,3272,3619,3274,3632,3377,3779,3378,3790,3374,3811,3366,3820,3325,3843,3313,3847,3302,3846,3295,3842,3281,3826,3224,3742,3213,3734,3201,3737,3195,3744,3195,3752,3254,3841,3259,3854,3256,3872,3246,3884,3150,3936,3117,3957,3112,3965,3113,3970,3122,3980,3132,3983,3224,3934,3234,3935,3250,3946,3292,4028,3297,4043,3328,4104,3333,4119,3360,4172,3365,4187,3392,4240,3397,4255,3484,4432,3506,4485,3513,4509,3515,4527,3512,4533,3505,4538,3486,4543,3402,4559,3261,4559,3242,4555,3209,4555,3147,4544,3129,4543,2996,4516,2897,4486,2780,4440,2759,4429,2744,4424,2540,4322,2497,4298,2491,4292,2491,4286,2499,4280,2514,4280,2533,4284,2626,4284,2645,4288,2698,4288,2717,4292,2767,4291,2883,4254,2919,4236,2993,4183,3024,4151,3028,4134,3027,4120,3012,4066,3010,4046,3003,4038,2991,4036,2985,4041,2983,4047,2999,4117,2998,4130,2992,4144,2976,4161,2926,4199,2907,4217,2890,4225,2748,4271,2726,4267,2685,4267,2666,4263,2625,4263,2606,4259,2561,4259,2542,4255,2501,4255,2482,4251,2446,4251,2441,4249,2432,4240,2419,4215,2374,4112,2299,3955,2282,3912,2211,3755,2175,3665,2137,3554,2136,3537,2142,3524,2149,3518,2164,3513,2284,3483,2425,3444,2463,3442,2533,3417,2566,3410,2577,3419,2635,3547,2646,3560,2661,3572,2689,3626,2694,3630,2701,3630,2706,3623,2705,3614,2675,3551,2638,3464,2619,3427,2611,3406,2613,3395,2624,3389,2747,3345,2757,3335,2761,3321,2769,3306,2781,3297,2973,3236,2987,3226,2990,3214,2982,3201,2971,3199,2765,3265,2756,3265,2744,3259,2737,3249,2662,3022,2660,3002,2664,2993,2672,2984,2685,2977,2832,2943,3109,2875,3120,2875,3128,2879,3136,2891,3183,3057,3190,3067,3199,3068,3205,3062,3206,3053,3157,2882,3157,2871,3164,2862,3188,2852,3263,2830,3453,2758,3636,2711,3773,2673],[3957,2624,3969,2629,3978,2640,4004,2693,4014,2708,4036,2753,4074,2820,4104,2881,4114,2896,4144,2957,4216,3085,4326,3259,4326,3267,4320,3275,4303,3286,4274,3300,3928,3491,3910,3493,3902,3486,3899,3478,3872,3346,3852,3218,3851,3196,3844,3154,3843,3128,3840,3118,3839,3092,3836,3082,3836,3057,3832,3038,3832,2917,3836,2898,3836,2817,3840,2798,3840,2741,3844,2722,3844,2689,3850,2653,3857,2646,3872,2641,3929,2628],[2355,2550,2368,2559,2375,2576,2412,2720,2479,2960,2482,2980,2476,2990,2466,2995,2408,3008,2390,3015,2376,3016,2334,3027,2321,3027,2308,3021,2300,3010,2224,2747,2207,2679,2193,2634,2193,2622,2198,2612,2208,2604,2287,2574,2313,2561,2343,2551],[4956,2434,5098,2452,5107,2456,5112,2462,5112,2470,5107,2483,5107,2496,5112,2507,5283,2773,5294,2784,5303,2789,5314,2789,5416,2750,5428,2753,5475,2813,5501,2839,5511,2853,5569,2915,5579,2929,5594,2944,5704,3028,5709,3035,5709,3042,5670,3106,5578,3224,5574,3241,5575,3256,5568,3269,5452,3385,5438,3395,5371,3462,5361,3476,5332,3505,5198,3598,5184,3604,5176,3602,5168,3591,5102,3412,5091,3390,5013,3262,4949,3151,4958,3113,4969,3083,4993,3065,5081,3011,5088,3005,5091,2998,5090,2994,5084,2989,5074,2987,5057,2987,5047,2991,4862,3102,4842,3112,4785,3148,4773,3165,4773,3174,4782,3183,4799,3189,4808,3189,4837,3181,4876,3157,4895,3148,4905,3148,4913,3155,5077,3420,5145,3613,5147,3628,5140,3639,4994,3742,4972,3754,4965,3753,4954,3743,4876,3610,4817,3551,4708,3489,4541,3370,4383,3253,4334,3208,4314,3183,4249,3086,4243,3074,4243,3066,4251,3057,4468,2905,4633,2776,4680,2729,4690,2715,4728,2677,4738,2663,4820,2577,4830,2563,4912,2477,4922,2463,4943,2442],[5162,2470,5177,2460,5334,2460,5353,2456,5414,2456,5433,2452,5470,2452,5593,2432,5611,2431,5645,2424,5663,2423,5697,2416,5718,2416,5736,2426,5755,2449,5813,2507,5823,2521,5877,2575,5910,2615,5908,2631,5868,2723,5829,2800,5796,2875,5783,2900,5777,2906,5769,2907,5758,2900,5738,2880,5728,2866,5690,2828,5680,2814,5645,2779,5637,2775,5630,2775,5619,2786,5621,2798,5635,2817,5677,2859,5687,2873,5725,2911,5752,2943,5754,2957,5740,2988,5731,2993,5718,2988,5631,2921,5550,2832,5540,2818,5514,2792,5504,2778,5478,2752,5456,2722,5438,2705,5432,2702,5421,2702,5324,2739,5312,2737,5281,2694,5157,2500,5153,2487],[324,2229,335,2234,342,2243,347,2269,348,2306,359,2326,359,2374,363,2393,363,2590,359,2609,359,2650,355,2669,351,2738,348,2748,347,2778,343,2797,343,2822,339,2841,339,2878,335,2897,335,2938,331,2957,331,2998,327,3017,327,3058,324,3068,322,3093,318,3097,313,3097,294,3080,194,2963,29,2726,-99,2470,-116,2398,-119,2372,-113,2365,-83,2354,-68,2351,-7,2330,8,2327,209,2262,224,2259,281,2240,299,2231],[2442,2023,2450,2031,2459,2065,2478,2158,2475,2170,2464,2181,2439,2191,2350,2215,2337,2215,2329,2212,2321,2205,2317,2198,2282,2090,2280,2074,2284,2063,2291,2055,2304,2049,2408,2020,2428,2017],[314,1985,319,2005,324,2055,330,2081,331,2118,335,2137,335,2169,331,2178,324,2186,299,2199,280,2201,246,2213,231,2216,170,2237,155,2240,94,2261,79,2264,-161,2340,-170,2340,-188,2331,-194,2324,-208,2298,-258,2256,-267,2244,-267,2227,-260,2218,-179,2175,-164,2165,32,2067,286,1973,300,1974,308,1978],[2064,1890,2074,1898,2079,1909,2096,1976,2114,2037,2113,2052,2103,2065,2090,2071,1993,2097,1976,2095,1967,2090,1959,2079,1938,2028,1920,1993,1916,1982,1918,1963,1926,1953,1934,1948,1963,1938,1985,1927,2032,1897,2050,1889],[2805,1863,2817,1856,2850,1856,2869,1860,2930,1860,2949,1864,2998,1864,3013,1868,3021,1874,3023,1879,3027,1946,3031,1965,3031,1998,3035,2012,3043,2018,3050,2019,3135,1997,3145,2002,3155,2037,3216,2319,3260,2504,3266,2523,3273,2531,3280,2534,3286,2533,3294,2527,3297,2521,3297,2513,3260,2354,3219,2156,3183,2011,3181,1997,3184,1990,3194,1981,3208,1976,3264,1963,3378,1930,3396,1932,3436,1947,3451,1947,3597,1912,3637,1904,3659,1903,3701,1896,3718,1896,3729,1900,3738,1900,3749,1896,3852,1896,3857,1898,3863,1907,3863,1926,3859,1945,3859,1970,3856,1980,3851,2050,3847,2069,3847,2094,3843,2113,3843,2134,3840,2144,3835,2214,3831,2233,3831,2254,3827,2273,3827,2298,3824,2308,3819,2378,3815,2397,3815,2422,3811,2441,3811,2466,3807,2485,3807,2510,3803,2529,3799,2598,3792,2627,3782,2634,3762,2641,3687,2660,3638,2675,3619,2673,3609,2665,3602,2650,3567,2525,3560,2516,3545,2516,3536,2523,3535,2535,3575,2673,3575,2684,3569,2693,3408,2737,3198,2821,3077,2850,3068,2848,3060,2838,3025,2706,3016,2696,3008,2696,2999,2703,2997,2715,3030,2845,3029,2857,3025,2861,3011,2866,2891,2896,2874,2897,2867,2890,2864,2882,2855,2836,2828,2726,2827,2660,2804,2582,2805,2571,2815,2557,2836,2548,3041,2500,3052,2492,3054,2479,3046,2468,3040,2465,3032,2465,2814,2517,2804,2517,2791,2511,2780,2498,2772,2466,2772,2449,2777,2439,2782,2435,2841,2420,3007,2386,3019,2381,3026,2372,3026,2363,3020,2355,3014,2352,3000,2352,2782,2398,2770,2398,2759,2393,2750,2381,2740,2342,2740,2309,2775,2075,2788,1937,2800,1873],[2397,1801,2404,1813,2434,1949,2433,1960,2423,1975,2395,1987,2182,2046,2167,2045,2154,2035,2148,2022,2103,1859,2100,1841,2104,1833,2116,1830,2142,1842,2150,1843,2373,1793,2384,1794],[-487,1998,-488,1981,-465,1910,-413,1780,-383,1654,-376,1644,-362,1637,-335,1640,-278,1640,-259,1644,-206,1644,-196,1647,-138,1652,-87,1660,-58,1660,-39,1664,6,1664,25,1668,62,1668,72,1671,114,1672,133,1676,166,1676,176,1679,198,1680,208,1683,394,1708,426,1716,438,1727,439,1737,434,1750,315,1931,253,1960,45,2036,31,2038,15,2029,-118,1896,-125,1893,-135,1896,-268,2029,-309,2054,-330,2063,-363,2062,-420,2040,-475,2016,-481,2011],[2837,1485,2843,1478,2857,1472,2899,1467,3145,1412,3153,1412,3164,1416,3171,1422,3175,1430,3187,1505,3188,1523,3195,1557,3199,1597,3196,1604,3179,1618,3166,1623,3139,1628,3121,1636,3105,1652,3103,1662,3110,1668,3116,1668,3182,1650,3194,1651,3206,1661,3214,1707,3224,1717,3236,1718,3244,1712,3247,1706,3247,1692,3240,1662,3240,1649,3245,1638,3257,1629,3452,1572,3508,1559,3732,1496,3869,1468,3888,1470,3905,1483,3907,1494,3904,1504,3903,1530,3900,1540,3899,1566,3895,1585,3891,1654,3888,1664,3883,1734,3880,1744,3879,1770,3875,1789,3875,1810,3872,1820,3869,1852,3863,1860,3856,1863,3705,1863,3630,1875,3608,1876,3578,1884,3566,1884,3548,1876,3539,1876,3535,1879,3529,1890,3520,1897,3450,1914,3438,1913,3391,1896,3376,1896,3315,1915,3187,1948,3095,1975,3070,1978,3063,1973,3060,1967,3060,1941,3056,1922,3056,1893,3052,1874,3051,1849,3048,1843,3041,1837,3001,1835,2982,1831,2921,1831,2902,1827,2849,1827,2824,1822,2817,1815,2820,1790,2820,1733,2824,1714,2824,1669,2828,1650,2828,1609,2832,1590,2832,1541,2836,1522],[1995,1242,2153,1216,2176,1218,2183,1222,2190,1231,2196,1274,2200,1282,2227,1305,2315,1366,2324,1379,2327,1397,2318,1418,2238,1550,2186,1628,2174,1640,2168,1642,2160,1641,2145,1626,1996,1367,1976,1282,1977,1258,1984,1248],[3132,1164,3139,1181,3144,1235,3147,1245,3152,1295,3162,1357,3162,1368,3155,1377,3126,1387,3056,1400,2934,1427,2849,1442,2843,1441,2838,1437,2836,1432,2836,1313,2832,1294,2832,1229,2828,1210,2828,1187,2834,1178,2839,1176,2875,1175,2885,1172,2934,1172,2953,1168,2982,1168,3001,1164,3026,1164,3045,1160,3079,1159,3089,1156,3118,1156],[1853,933,1864,938,1870,944,1875,957,1936,1267,1962,1373,2084,1593,2133,1670,2142,1687,2142,1696,2123,1726,2098,1795,2073,1832,2048,1857,2014,1882,1959,1912,1878,1941,1802,1962,1772,1960,1630,1983,1612,1984,1582,1991,1510,2002,1502,1997,1496,1974,1496,1945,1492,1926,1491,1888,1488,1878,1488,1845,1484,1826,1484,1793,1480,1774,1480,1725,1476,1706,1476,1661,1472,1642,1472,1597,1468,1578,1469,1520,1477,1511,1501,1504,1534,1504,1553,1500,1590,1500,1609,1496,1642,1496,1661,1492,1694,1492,1713,1488,1734,1487,1744,1480,1747,1470,1744,1460,1735,1450,1722,1447,1698,1451,1665,1451,1646,1455,1609,1455,1590,1459,1557,1459,1538,1463,1497,1463,1482,1466,1469,1464,1463,1459,1456,1438,1456,1405,1452,1386,1452,1363,1454,1358,1463,1352,1485,1348,1518,1348,1537,1344,1578,1343,1591,1334,1594,1328,1594,1319,1585,1310,1541,1311,1522,1315,1484,1316,1474,1319,1458,1318,1449,1310,1444,1282,1444,1249,1440,1230,1440,1197,1436,1178,1436,1145,1432,1126,1431,1092,1428,1082,1428,1050,1432,1041,1442,1031,1476,1020,1548,1003,1588,991,1683,971,1792,943,1841,933],[2562,871,2610,901,2652,934,2716,1016,2754,1073,2768,1100,2781,1133,2795,1185,2795,1226,2799,1245,2799,1294,2803,1313,2803,1362,2807,1381,2807,1566,2803,1585,2803,1674,2799,1693,2799,1726,2788,1752,2787,1786,2772,1844,2771,1886,2767,1905,2767,1934,2760,1972,2759,1998,2752,2036,2735,2186,2711,2321,2712,2367,2726,2417,2726,2429,2719,2443,2709,2450,2613,2478,2599,2475,2587,2464,2578,2434,2570,2424,2563,2421,2553,2424,2547,2431,2546,2442,2563,2505,2568,2514,2577,2520,2595,2518,2718,2482,2732,2484,2744,2495,2750,2512,2795,2693,2795,2722,2800,2751,2839,2884,2841,2903,2830,2911,2682,2947,2669,2947,2653,2939,2645,2931,2640,2920,2608,2810,2608,2797,2612,2787,2619,2779,2633,2771,2636,2765,2636,2757,2632,2747,2628,2744,2611,2744,2574,2754,2565,2761,2563,2772,2612,2942,2613,2956,2608,2962,2595,2967,2546,2978,2535,2977,2522,2970,2513,2958,2500,2915,2471,2803,2420,2623,2399,2535,2389,2508,2381,2502,2374,2502,2229,2560,2180,2577,2157,2588,2150,2598,2151,2609,2169,2665,2216,2840,2263,3000,2267,3025,2262,3036,2253,3042,2107,3076,2055,3091,1979,3108,1855,3140,1779,3156,1762,3162,1747,3161,1727,3151,1714,3139,1630,3039,1619,3019,1604,2982,1605,2962,1612,2952,1629,2944,1769,2912,1823,2903,1839,2897,1846,2889,1847,2876,1836,2818,1837,2805,1842,2799,1849,2796,1911,2781,1920,2772,1920,2756,1916,2747,1909,2743,1892,2744,1846,2755,1835,2754,1825,2744,1823,2728,1817,2708,1805,2700,1740,2708,1626,2727,1603,2725,1582,2708,1580,2703,1580,2673,1576,2654,1576,2634,1588,2615,1599,2606,1635,2603,1645,2600,1722,2600,1741,2596,1822,2596,1841,2592,1866,2591,1876,2584,1878,2571,1869,2561,1853,2559,1834,2563,1769,2563,1750,2567,1685,2567,1666,2571,1617,2571,1595,2574,1584,2569,1570,2556,1564,2530,1563,2512,1548,2426,1548,2407,1555,2397,1589,2388,1687,2371,1784,2347,1811,2337,1816,2331,1816,2324,1810,2318,1800,2317,1686,2347,1672,2348,1558,2371,1545,2369,1536,2357,1535,2340,1528,2317,1527,2276,1524,2266,1523,2244,1520,2234,1519,2212,1508,2138,1508,2109,1504,2090,1505,2047,1512,2038,1525,2032,1727,1999,1841,1976,1858,1976,1872,1982,1881,1991,1946,2135,1954,2142,1971,2142,2204,2076,2223,2074,2237,2081,2246,2093,2295,2245,2300,2254,2311,2262,2322,2261,2509,2208,2520,2200,2522,2188,2472,1966,2435,1784,2426,1757,2416,1749,2408,1749,2238,1787,2179,1798,2168,1793,2159,1784,2153,1766,2153,1754,2177,1709,2243,1605,2349,1425,2417,1325,2466,1260,2511,1205,2536,1165,2543,1147,2548,1118,2548,1073,2544,1054,2544,961,2540,942,2540,893,2546,877,2553,871],[3966,848,3975,860,3975,882,3964,948,3951,1062,3944,1100,3943,1126,3940,1136,3939,1162,3935,1181,3935,1202,3932,1212,3931,1238,3928,1248,3927,1274,3923,1293,3923,1318,3919,1337,3919,1358,3915,1377,3915,1405,3908,1417,3896,1427,3878,1435,3796,1448,3766,1455,3748,1456,3576,1504,3554,1514,3303,1580,3283,1587,3257,1593,3248,1593,3239,1588,3232,1578,3228,1562,3196,1370,3187,1288,3172,1190,3172,1167,3175,1160,3189,1152,3275,1139,3321,1127,3332,1127,3343,1134,3347,1142,3348,1159,3351,1169,3352,1191,3363,1257,3364,1279,3371,1317,3380,1398,3384,1405,3390,1408,3405,1406,3412,1400,3414,1388,3400,1306,3395,1256,3380,1158,3381,1131,3398,1109,3409,1104,3511,1082,3533,1074,3604,1055,3691,1022,3720,1005,3785,957,3816,937,3945,843,3954,842],[2502,830,2507,841,2507,934,2511,953,2511,1046,2515,1065,2515,1118,2503,1159,2489,1183,2459,1218,2393,1304,2363,1335,2352,1340,2340,1341,2325,1334,2248,1280,2230,1264,2224,1234,2219,1185,2212,1176,2188,1176,1993,1208,1978,1208,1960,1197,1956,1189,1905,942,1908,927,1919,915,1941,908,2033,888,2215,863,2292,843,2329,836,2383,831,2393,828,2419,827,2429,824,2455,823,2465,820,2486,820,2494,823],[1380,725,1390,731,1395,741,1395,814,1391,833,1391,986,1395,1005,1395,1062,1399,1081,1399,1130,1415,1237,1416,1259,1419,1269,1419,1374,1423,1393,1423,1430,1427,1449,1426,1499,1420,1507,1384,1537,1381,1547,1386,1555,1396,1556,1415,1544,1425,1543,1431,1549,1435,1561,1435,1582,1439,1601,1439,1626,1443,1645,1444,1675,1447,1685,1447,1718,1451,1737,1451,1786,1455,1805,1455,1866,1459,1885,1459,1934,1453,1947,1437,1964,1350,1985,1343,1991,1341,2001,1345,2010,1354,2017,1375,2015,1450,1997,1456,1998,1461,2002,1467,2021,1467,2046,1471,2065,1472,2095,1475,2105,1475,2134,1479,2153,1479,2192,1473,2202,1462,2207,1336,2228,986,2307,967,2305,950,2293,923,2242,906,2216,901,2213,895,2213,892,2215,890,2223,938,2319,948,2329,961,2332,975,2331,1071,2311,1253,2268,1429,2232,1470,2232,1478,2235,1486,2242,1495,2261,1507,2317,1508,2339,1531,2477,1531,2498,1535,2517,1540,2575,1543,2585,1544,2611,1547,2621,1547,2698,1551,2717,1551,2794,1555,2813,1555,2858,1559,2877,1559,2901,1556,2908,1541,2926,1530,2931,1484,2936,1474,2939,1416,2944,1290,2963,1276,2962,1262,2949,1257,2947,1228,2948,1218,2951,1196,2952,1186,2955,1115,2963,1108,2960,1095,2946,1080,2944,1070,2947,1028,2948,1010,2953,1002,2962,1002,2971,1010,3001,1021,3015,1029,3019,1058,3020,1077,3016,1103,3015,1145,3008,1171,3007,1213,3000,1239,2999,1281,2992,1307,2991,1349,2984,1375,2983,1417,2976,1434,2976,1453,2972,1554,2961,1559,2963,1567,2973,1575,3005,1575,3026,1571,3036,1564,3044,1546,3051,1436,3072,1222,3119,1030,3158,929,3147,919,3144,837,3135,827,3132,799,3129,787,3131,780,3141,779,3162,776,3172,775,3194,772,3204,771,3226,768,3236,767,3258,764,3268,763,3290,760,3300,759,3322,756,3332,755,3354,752,3364,751,3386,746,3416,732,3433,718,3443,680,3481,666,3491,648,3509,623,3529,615,3532,608,3531,598,3523,565,3475,509,3402,447,3302,397,3227,377,3190,353,3134,348,3114,348,3065,352,3046,352,3025,356,3006,356,2985,360,2966,360,2945,364,2926,368,2865,376,2814,376,2781,379,2771,380,2729,384,2710,384,2673,388,2654,388,2617,392,2598,392,2561,396,2542,396,2481,392,2462,392,2425,389,2399,398,2384,408,2376,631,2294,651,2285,657,2277,657,2270,649,2256,639,2254,409,2341,399,2342,387,2335,384,2328,384,2305,380,2286,380,2257,372,2206,371,2184,368,2174,367,2148,364,2138,363,2072,348,1986,348,1957,352,1941,357,1929,396,1868,416,1847,466,1759,473,1752,481,1750,493,1758,525,1791,535,1805,569,1839,579,1853,649,1923,703,1993,717,2007,747,2045,762,2060,766,2062,775,2060,776,2052,767,2038,696,1952,693,1945,693,1935,702,1923,777,1860,867,1778,989,1676,1008,1657,1011,1647,1007,1638,980,1602,969,1593,963,1593,959,1597,959,1604,974,1627,979,1639,978,1648,972,1657,691,1897,681,1902,667,1901,655,1893,590,1824,580,1810,507,1737,500,1725,502,1707,526,1672,666,1495,700,1461,710,1447,799,1358,813,1348,992,1169,1030,1123,1052,1101,1062,1087,1084,1065,1122,1019,1172,965,1358,736,1367,728],[843,593,853,596,866,613,970,796,990,835,987,851,979,863,887,914,857,928,839,926,827,915,787,838,777,823,752,772,745,764,735,763,692,785,678,785,660,775,641,743,636,730,638,707,652,693],[5532,460,5656,556,5855,657,5909,699,5955,761,5982,788,5996,798,6062,864,6076,874,6133,932,6209,1040,6233,1105,6236,1120,6259,1189,6255,1246,6251,1265,6251,1290,6244,1327,6222,1406,6193,1488,6183,1557,6208,1747,6231,1877,6231,1962,6204,2083,6138,2239,6099,2300,6076,2317,5998,2423,5940,2557,5935,2562,5929,2564,5919,2560,5910,2551,5904,2542,5846,2484,5836,2470,5782,2416,5772,2402,5747,2376,5740,2359,5723,2291,5710,2256,5672,2172,5667,2165,5657,2159,5650,2159,5642,2164,5638,2172,5638,2180,5672,2256,5687,2296,5702,2353,5701,2365,5692,2372,5658,2379,5640,2380,5474,2407,5441,2407,5422,2411,5361,2411,5342,2415,5145,2415,5107,2408,5025,2399,5004,2394,4999,2390,4998,2382,5003,2374,5112,2249,5122,2235,5196,2157,5206,2143,5240,2109,5250,2095,5288,2057,5304,2037,5349,1957,5383,1905,5501,1701,5526,1667,5605,1574,5612,1571,5623,1574,5731,1665,5745,1668,5754,1661,5756,1650,5752,1642,5697,1591,5635,1541,5610,1516,5568,1462,5553,1447,5545,1443,5538,1443,5527,1454,5528,1467,5577,1528,5582,1539,5581,1546,5569,1564,5471,1680,5340,1904,5330,1927,5273,2024,5199,2102,5189,2116,5155,2150,5145,2164,5107,2202,5097,2216,5075,2238,5065,2252,5051,2266,4945,2392,4919,2418,4909,2432,4871,2470,4861,2484,4823,2522,4813,2536,4779,2570,4769,2584,4731,2622,4721,2636,4687,2670,4677,2684,4628,2735,4499,2837,4470,2855,4326,2962,4237,3024,4230,3027,4222,3026,4216,3020,4185,2967,4131,2862,4093,2795,4063,2734,4053,2719,4008,2629,4005,2619,4006,2614,4013,2607,4057,2580,4144,2517,4241,2436,4276,2401,4286,2387,4356,2313,4407,2249,4512,2083,4524,2069,4537,2045,4647,1881,4721,1749,4767,1673,4907,1429,4921,1401,4984,1307,5041,1200,5071,1149,5145,1004,5155,989,5233,844,5318,708,5332,696,5339,695,5347,698,5372,718,5446,788,5462,800,5470,804,5477,804,5486,797,5488,786,5484,778,5413,711,5399,701,5362,664,5361,656,5500,463,5506,457,5513,454,5519,454],[2597,355,2598,366,2568,471,2547,555,2525,616,2499,699,2499,742,2503,761,2503,773,2499,781,2492,787,2482,791,2425,791,2406,795,2360,796,2198,831,2072,848,2062,851,2008,856,1458,991,1445,991,1435,988,1426,983,1420,973,1420,818,1424,810,1431,804,1441,800,1575,783,1591,774,1602,753,1600,743,1596,739,1588,737,1577,745,1568,758,1558,763,1476,772,1466,775,1445,775,1432,769,1424,756,1428,721,1454,644,1494,584,1544,529,1554,515,1700,369,1832,211,1841,203,1849,200,1862,200,1955,235,2100,271,2220,291,2238,292,2296,303,2366,308,2376,311,2398,312,2409,316,2442,316,2452,319,2482,320,2501,324,2526,324,2545,328,2566,328,2579,334],[4459,142,4465,144,4473,152,4510,209,4584,341,4690,504,4803,657,4825,679,4835,693,4857,715,4867,729,4889,751,4899,765,4921,787,4931,801,5005,883,5067,957,5085,975,5094,987,5098,1000,5038,1119,5028,1134,4950,1279,4909,1344,4898,1353,4889,1352,4876,1345,4740,1238,4623,1155,4615,1144,4605,1116,4593,1107,4586,1107,4576,1115,4573,1122,4575,1144,4568,1157,4447,1285,4414,1307,4405,1317,4403,1329,4414,1340,4427,1339,4453,1323,4512,1265,4522,1251,4584,1189,4592,1184,4599,1184,4622,1197,4734,1277,4871,1386,4874,1396,4870,1407,4710,1686,4698,1704,4690,1709,4676,1705,4625,1659,4611,1649,4562,1600,4552,1586,4450,1484,4401,1425,4395,1407,4390,1380,4385,1368,4373,1359,4366,1359,4358,1364,4353,1373,4352,1382,4363,1429,4375,1449,4393,1467,4403,1481,4473,1551,4483,1565,4614,1696,4663,1737,4669,1745,4669,1756,4602,1874,4516,2003,4507,2013,4497,2015,4487,2009,4467,1993,4417,1943,4390,1921,4378,1919,4369,1926,4367,1937,4371,1945,4472,2042,4477,2049,4478,2056,4462,2086,4368,2232,4363,2243,4362,2269,4353,2284,4284,2353,4270,2363,4172,2461,4058,2546,4003,2578,3974,2590,3886,2615,3866,2614,3854,2607,3853,2597,3856,2582,3856,2561,3860,2542,3860,2521,3864,2502,3864,2481,3868,2462,3868,2437,3871,2427,3872,2397,3876,2378,3876,2353,3880,2334,3884,2273,3931,2075,3936,2005,3940,1986,3940,1961,3943,1951,3943,1932,3940,1922,3940,1877,3936,1858,3936,1813,3932,1794,3932,1777,3935,1767,3936,1737,3939,1727,3940,1701,3944,1682,3944,1661,3948,1642,3948,1621,3952,1602,3952,1581,3955,1571,3956,1548,3963,1540,3980,1541,3990,1537,4127,1452,4136,1440,4136,1430,4129,1421,4122,1418,4111,1419,3976,1503,3966,1504,3961,1498,3964,1474,3964,1449,3968,1430,3968,1409,3971,1399,3972,1373,3976,1354,3976,1333,3979,1323,3980,1297,3984,1278,3984,1257,3988,1238,3988,1217,3991,1207,3996,1145,3999,1135,4016,985,4056,725,4104,489,4143,341,4151,329,4161,324,4203,292,4317,221,4413,167,4441,149],[-1191,238,-1181,230,-1155,224,-1133,223,-1123,220,-1077,215,-1019,204,-1011,204,-999,208,-983,220,-977,233,-951,353,-944,362,-933,364,-925,358,-922,352,-922,344,-947,215,-941,201,-931,191,-783,156,-543,108,-531,109,-521,114,-509,127,-406,300,-399,315,-399,328,-409,341,-418,346,-638,418,-647,425,-649,430,-646,447,-637,454,-625,454,-388,375,-370,377,-355,388,-232,601,-186,673,-73,863,-53,887,56,1069,202,1304,214,1332,278,1429,344,1537,426,1657,430,1666,429,1675,422,1680,411,1680,375,1672,357,1671,319,1664,297,1663,207,1648,185,1647,166,1643,145,1643,126,1639,73,1639,54,1635,17,1635,-2,1631,-31,1631,-66,1623,-76,1617,-86,1607,-92,1594,-108,1530,-113,1492,-125,1432,-157,1292,-182,1206,-221,1043,-228,1023,-261,891,-271,864,-280,857,-287,857,-300,862,-305,867,-308,878,-200,1304,-193,1324,-160,1460,-148,1500,-129,1593,-131,1610,-143,1619,-171,1619,-190,1615,-259,1611,-269,1608,-299,1607,-318,1603,-343,1603,-356,1597,-364,1588,-372,1558,-389,1456,-419,1306,-419,1296,-410,1288,-287,1260,-281,1257,-275,1249,-277,1229,-286,1216,-292,1213,-300,1213,-413,1239,-423,1240,-431,1236,-440,1210,-464,1102,-497,929,-501,921,-512,913,-521,914,-531,921,-533,937,-485,1157,-485,1169,-490,1180,-499,1186,-566,1202,-575,1209,-577,1219,-574,1227,-569,1232,-561,1235,-495,1221,-478,1223,-468,1235,-425,1437,-420,1475,-402,1570,-403,1576,-408,1581,-414,1582,-441,1576,-467,1575,-477,1572,-535,1567,-545,1564,-603,1559,-622,1555,-639,1555,-649,1552,-707,1547,-758,1539,-775,1539,-810,1532,-815,1527,-820,1516,-848,1422,-848,1393,-852,1374,-852,1313,-856,1294,-856,1233,-860,1214,-860,1149,-864,1130,-864,1069,-868,1050,-868,985,-872,966,-872,905,-876,886,-876,851,-874,846,-865,840,-842,840,-823,844,-689,843,-674,835,-668,827,-664,810,-665,504,-673,489,-683,483,-693,484,-700,489,-708,504,-709,788,-715,797,-720,799,-831,799,-850,795,-1110,795,-1118,792,-1123,787,-1128,774,-1133,724,-1140,686,-1138,667,-1123,647,-1121,633,-1125,625,-1150,600,-1156,574,-1157,552,-1168,486,-1169,464,-1180,398,-1181,376,-1196,282,-1196,249]],"B":[-1232,24,54,78,-90,-1157,26,48,70,-14,-952,14,34,78,-90,-641,45,94,85,-23,380,16,126,110,-30,844,43,114,69,-27,1048,18,42,86,-90,1348,24,79,54,-40,1540,28,62,94,-90,1674,22,94,54,-38,1854,14,34,58,-90,2042,20,46,66,-90,2738,36,78,114,-90,3816,38,82,166,-90,6426,13,84,91,-60,-759,44,76,72,-18,120,30,74,32,-18,-454,58,76,75,-18,2426,41,58,40,-80,1201,60,90,62,-27,-1019,69,53,92,-12,1751,96,127,101,-41,2178,71,87,133,-87,4072,66,62,94,-80,452,198,266,224,-30,1397,91,85,66,-40,158,113,74,117,-27,-53,87,81,53,-17,735,100,105,67,-27,-913,100,108,66,-16,4277,108,113,52,-29,2003,129,91,121,-78,2529,98,35,50,-78,-1320,138,51,109,-13,2725,150,144,114,-80,1542,173,182,86,-43,3042,134,98,66,-90,4379,115,93,42,-29,-1127,134,52,95,-12,-1203,133,74,66,-14,1444,139,84,49,-41,-265,158,154,76,-18,1044,150,65,70,-29,1211,152,66,67,-31,6326,161,69,86,-66,-592,165,114,78,-11,6263,144,51,26,-63,4299,164,72,51,-27,-1396,185,95,66,-7,-20,192,101,70,-18,4431,203,91,68,-34,6395,190,49,46,-63,1643,231,86,72,-45,-872,228,86,70,-12,2128,214,48,44,-80,216,252,61,115,-18,2271,225,67,60,-79,3884,286,178,118,-90,-764,283,68,161,-16,-510,241,78,64,-18,-661,274,58,133,-18,112,281,64,155,-21,-1045,250,95,68,-8,-585,270,61,80,-18,-1156,275,61,73,-8,-1276,279,79,52,-10,27,307,89,77,-18,-1400,306,115,76,-5,-464,325,76,48,-18,-1026,328,94,55,-10,-855,350,87,77,-14,-795,338,27,43,-16,246,357,89,64,-27,1517,363,83,63,-45,-1270,358,62,59,-10,-550,350,90,44,-10,588,384,138,79,-30,4480,424,120,156,-36,-1122,366,50,90,-90,-660,389,85,47,-18,153,396,51,58,-18,1008,402,77,52,-30,-1022,418,59,88,-11,70,408,75,56,-18,-948,422,90,62,-90,-137,418,53,66,-27,-760,425,87,55,-16,-400,418,71,60,-18,1441,435,83,63,-45,-1255,430,74,50,-9,-1100,432,54,70,-90,925,443,82,57,-30,5632,461,53,150,-58,-227,432,91,39,-18,2664,464,80,85,-76,-852,449,82,42,-18,-489,448,70,53,-14,172,478,51,81,-18,1060,487,69,90,-27,302,480,59,73,-23,526,492,102,50,-90,-109,492,48,76,-27,4620,494,54,77,-45,-539,490,66,34,-80,82,509,106,66,-18,-1092,494,84,44,-8,-644,496,54,22,-90,969,525,100,76,-31,-186,507,93,40,-24,-1244,512,72,53,-8,-858,514,42,58,-90,4984,554,101,65,-54,-14,551,67,82,-18,5735,534,49,58,-59,-750,540,54,74,-90,-998,553,72,63,-8,-925,550,51,57,-8,-1094,562,88,52,-10,-114,588,133,67,-24,217,588,61,95,-21,331,580,65,80,-21,1553,592,128,67,-53,1118,592,74,89,-31,4526,583,58,43,-36,5053,610,104,69,-51,-842,580,46,82,-90,-618,582,50,74,-90,-546,596,78,42,-90,-1236,590,68,54,-10,146,606,66,67,-18,628,611,74,69,-27,1671,634,115,151,-74,5528,656,156,77,-54,3848,644,118,100,-79,5673,626,71,70,-56,69,628,67,60,-18,1046,652,99,94,-30,1794,618,29,76,-76,-330,675,182,113,-29,-94,663,89,71,-27,552,657,56,76,-27,5132,682,107,88,-49,438,677,114,82,-27,-852,656,62,62,-90,788,676,90,77,-28,1936,678,86,158,-79,-922,662,66,50,-90,1169,671,68,51,-34,-1226,668,54,66,-90,-987,675,56,65,-7,-762,662,42,90,-90,1515,699,78,116,-56,2590,684,86,68,-80,-1089,685,73,66,-7,2064,684,62,70,-90,-560,692,70,94,-90,-640,684,46,46,-90,3709,698,82,64,-16,190,708,51,81,-20,2156,696,54,70,-90,2667,709,78,67,-79,1129,725,44,100,-31,2751,732,72,81,-79,100,745,50,90,-18,5211,735,80,77,-45,1068,738,58,60,-31,3586,740,56,68,-14,-796,748,78,46,-90,-734,744,70,50,-90,832,760,97,73,-28,-916,750,58,72,-10,-858,752,78,50,-90,1212,765,48,101,-30,-1208,752,75,67,-5,-2,758,116,87,-27,4402,768,64,90,-32,-992,760,70,62,-90,328,795,129,99,-28,-1553,1004,511,262,-77,-1072,770,74,67,-8,539,762,69,39,-31,2052,777,72,66,-80,2852,776,62,84,-79,2162,782,66,90,-90,-536,792,62,46,-90,-616,802,50,86,-90,473,845,108,100,-38,594,817,78,60,-27,930,821,85,71,-27,1175,819,55,79,-31,1652,807,84,54,-8,3624,816,72,61,-21,4359,800,30,33,-27,1550,824,89,55,-14,1818,833,80,119,-84,5482,878,85,162,-47,1928,828,52,85,-83,1467,844,68,68,-14,1121,848,50,74,-30,219,862,100,69,-35,853,864,80,72,-27,-462,843,40,25,-18,725,866,46,58,-27,1684,880,63,75,-14,361,890,85,73,-31,3642,879,75,51,-18,3782,880,78,46,-20,-572,876,46,78,-90,4091,887,59,72,-82,4489,947,196,103,-59,-658,886,50,74,-90,670,903,52,112,-48,1562,914,65,78,-14,94,952,117,80,-32,-788,948,95,90,-10,554,974,158,78,-36,1001,962,90,113,-29,1485,937,68,66,-12,2929,943,78,82,-79,2304,970,122,70,-90,3671,953,85,76,-18,-132,974,184,99,-11,3045,961,77,135,-79,764,959,82,66,-27,1976,1038,88,242,-13,246,963,101,69,-36,2130,984,69,124,-9,3858,958,28,61,-34,4672,976,57,91,-45,-422,988,75,101,-15,2048,1001,71,124,-10,-639,993,133,76,-10,908,996,56,78,-27,1838,990,75,65,-11,3184,986,58,113,-82,3444,984,28,64,-14,3410,991,27,64,-14,667,1020,102,68,-41,3793,1007,117,68,-34,2880,998,58,46,-90,3902,1019,70,65,-37,179,1023,50,83,-41,3316,1022,70,60,-14,843,1041,36,83,-54,-774,1053,85,70,-11,126,1054,50,79,-31,409,1058,52,81,-36,755,1081,105,57,-45,1853,1063,75,64,-11,3825,1068,82,51,-37,-387,1080,118,78,-12,2876,1070,74,94,-90,4664,1092,124,78,-48,-124,1092,156,83,-14,573,1090,101,69,-37,2310,1106,130,74,-90,359,1088,51,80,-36,924,1086,66,60,-45,3231,1076,95,56,-6,4526,1080,49,60,-45,3914,1085,66,27,-39,3002,1092,62,42,-90,3096,1094,96,56,-9,4244,1196,239,128,-63,2102,1106,122,68,-9,310,1124,52,90,-36,3684,1094,54,32,-45,-638,1138,110,99,-10,4364,1108,35,40,-45,473,1133,50,86,-36,3747,1126,81,56,-40,4064,1122,49,70,-85,-755,1142,86,70,-11,3829,1198,151,102,-39,-358,1174,141,88,-12,420,1164,58,73,-36,622,1176,100,77,-45,3438,1156,88,55,-6,-32,1202,239,86,-14,262,1165,51,80,-36,1877,1190,70,97,-11,3681,1183,80,66,-39,7018,1166,51,57,-11,206,1186,50,82,-34,3307,1192,83,96,-10,4412,1193,70,94,-37,3224,1204,72,93,-8,369,1206,56,80,-36,2916,1210,66,46,-90,2300,1216,70,94,-90,2862,1214,66,50,-90,3108,1222,74,54,-90,3045,1226,52,74,-4,3468,1212,44,46,-8,317,1242,56,82,-35,2984,1235,49,78,-4,699,1254,90,77,-42,564,1244,44,83,-36,-760,1254,114,75,-12,2126,1267,85,64,-10,267,1279,52,82,-34,512,1281,62,74,-37,1696,1277,159,72,-5,-539,1288,115,76,-12,17,1307,240,85,-14,3317,1276,76,64,-9,2043,1280,68,66,-8,2902,1278,50,90,-90,2350,1289,79,60,-7,3234,1301,71,72,-6,3462,1294,74,56,-7,627,1331,88,102,-37,3721,1312,82,56,-37,-329,1322,117,83,-11,3854,1303,89,38,-27,4356,1322,153,36,-39,4116,1366,145,120,-31,1337,1332,118,74,-9,459,1325,66,74,-22,1907,1323,68,57,-11,3627,1329,68,57,-31,2964,1344,72,64,-11,-728,1358,84,70,-11,3759,1350,100,38,-27,2154,1360,68,67,-31,155,1378,129,81,-15,572,1387,56,122,-38,2888,1380,73,91,-14,3873,1364,72,46,-27,2071,1383,85,71,-30,1668,1382,82,118,-90,403,1371,58,81,-37,2270,1386,72,82,-56,3463,1369,92,48,-5,3554,1380,80,53,-34,-515,1397,114,75,-11,1523,1396,124,82,-3,3328,1388,70,62,-90,342,1402,57,83,-37,3680,1402,46,85,-34,-307,1420,140,90,-10,3799,1396,66,48,-27,2455,1464,105,170,-22,-1432,1481,232,90,-41,498,1447,67,108,-37,3256,1443,72,82,-8,3597,1441,68,61,-32,2212,1456,80,77,-30,1304,1461,54,86,-12,3504,1449,44,69,-27,-43,1473,129,80,-14,2116,1464,85,63,-30,3338,1452,59,56,-10,3430,1494,96,107,-23,408,1475,90,46,-36,874,1497,167,96,-39,-755,1479,66,75,-76,1965,1484,82,66,-22,189,1496,82,197,-82,3055,1481,72,61,-14,-676,1508,86,82,-79,1034,1526,120,91,-45,1192,1516,110,66,-34,2978,1524,72,118,-7,-584,1518,90,86,-90,1864,1516,86,126,-90,2369,1519,85,75,-23,-482,1528,90,98,-7,3778,1531,73,66,-15,3271,1537,80,71,-14,-334,1540,72,70,-6,-256,1545,69,62,-6,2166,1549,69,58,-29,3353,1541,58,50,-18,-1290,1660,83,320,-41,1578,1560,86,66,-90,1656,1574,114,62,-90,3154,1571,76,106,-10,3694,1546,66,54,-16,474,1571,79,77,-39,1509,1581,64,106,-6,1732,1564,70,70,-90,3071,1588,75,110,-4,-52,1583,79,85,-86,32,1586,74,70,-90,1999,1589,59,73,-11,113,1596,78,69,-86,2392,1599,100,61,-22,204,1598,70,68,-80,2282,1616,97,92,-13,751,1599,37,61,-40,281,1611,74,72,-80,3470,1608,71,49,-14,353,1625,76,61,-82,-668,1626,62,102,-76,3392,1640,66,72,-12,3714,1654,51,93,-14,1068,1633,41,28,-39,854,1666,75,104,-39,2058,1659,111,57,-11,3289,1667,82,76,-10,-490,1664,55,120,-78,2879,1667,65,67,-85,1248,1657,45,30,-34,2436,1668,75,53,-18,-333,1675,62,82,-68,2974,1687,82,79,-9,1547,1691,79,73,-4,1648,1688,88,65,-5,-166,1684,54,42,-90,3164,1731,70,136,-11,-256,1700,62,70,-90,2358,1704,67,66,-12,3468,1747,150,104,-32,78,1712,68,88,-85,3079,1734,68,99,-3,164,1714,50,70,-90,2067,1727,75,50,-34,-110,1715,34,48,-14,2285,1727,69,64,-11,3642,1740,110,78,-14,-522,1751,74,146,-74,271,1737,72,91,-83,2470,1735,69,58,-11,-352,1750,64,80,-76,3305,1748,80,67,-10,2212,1748,71,59,-11,392,1752,54,78,-90,-208,1794,154,84,-35,2716,1788,72,124,-86,3755,1789,73,66,-8,3832,1788,70,62,-90,2581,1794,99,73,-6,1641,1786,44,51,-6,-1152,1826,119,66,-41,1557,1798,98,54,-5,6130,1820,68,116,-76,94,1854,248,75,-20,2489,1815,74,50,-11,3315,1824,82,73,-11,473,1850,115,92,-41,3236,1836,54,82,-11,2370,1836,66,63,-14,306,1863,84,74,-79,3167,1872,72,112,-4,2300,1864,78,62,-90,1708,1870,107,73,-9,3092,1874,90,62,-90,3446,1870,122,49,-4,-381,1888,62,119,-63,2161,1887,63,71,-11,1411,1895,79,66,-22,-1008,1992,79,306,-41,-598,1900,63,87,-72,2514,1896,68,63,-11,178,1928,122,78,-21,2958,1916,86,106,-90,1576,1915,137,60,-10,2851,1920,77,96,-85,-269,1941,72,102,-25,2386,1932,64,82,-11,396,1932,86,40,-45,1335,1938,82,77,-23,2048,1940,64,68,-14,3668,1940,62,70,-90,602,1946,57,46,-45,2316,1948,64,70,-14,2626,1948,62,98,-90,66,1969,88,80,-20,-427,1974,81,84,-72,2247,1965,60,66,-11,2178,1972,61,72,-11,1974,1970,83,48,-16,2527,1969,72,49,-11,1250,1987,83,64,-27,3584,1996,77,93,-14,3501,1988,88,72,-14,-340,2003,81,81,-72,3338,1999,84,76,-12,3422,2004,64,81,-14,-124,2000,52,57,-45,3692,1997,93,47,-14,550,2006,69,57,-45,3238,2008,85,61,-14,474,2069,122,165,-40,2862,2010,66,58,-90,2065,2026,56,65,-16,256,2022,77,43,-18,1861,2035,57,76,-22,-72,2046,77,54,-45,663,2047,99,46,-60,1994,2049,74,64,-14,2539,2044,79,52,-12,-584,2052,64,58,-72,1347,2070,135,82,-12,-189,2063,69,66,-45,3099,2056,63,65,-14,1724,2067,182,79,-5,188,2071,54,90,-18,2413,2055,78,49,-16,2948,2063,96,59,-14,3474,2069,123,52,-13,3688,2086,64,104,-14,3757,2075,64,78,-12,-498,2092,76,104,-66,273,2080,76,50,-18,2836,2095,108,78,-10,3604,2094,93,70,-19,-858,2154,232,87,-41,715,2089,72,46,-45,2328,2082,58,78,-90,3252,2097,82,63,-11,1892,2105,62,62,-23,3362,2110,72,77,-14,-270,2124,86,70,-41,66,2119,62,77,-6,2209,2115,76,58,-14,2556,2120,78,52,-11,3008,2146,122,101,-12,-403,2136,78,87,-63,3128,2136,87,60,-14,7010,2156,110,58,-90,2432,2139,58,63,-14,3522,2138,69,59,-12,2130,2142,71,61,-16,-2,2152,64,68,-16,1382,2158,145,72,-5,221,2166,58,86,-18,2357,2160,79,62,-16,288,2157,60,64,-18,722,2188,160,77,-20,2042,2161,61,56,-14,-681,2192,127,63,-41,1614,2170,66,82,-90,150,2182,53,75,-18,3270,2164,46,90,-90,2834,2204,148,106,-6,-321,2185,71,51,-34,-68,2186,54,78,-18,2244,2195,53,75,-18,3392,2193,90,69,-13,1940,2190,69,57,-16,90,2206,58,76,-17,-132,2206,64,56,-18,3781,2242,68,138,-15,412,2215,52,51,-18,2590,2223,50,66,-12,21,2232,61,74,-16,3298,2236,95,71,-15,2990,2232,54,66,-11,-218,2241,64,63,-18,3153,2255,90,85,-11,3656,2241,73,60,-11,2527,2246,60,61,-16,-763,2241,23,49,-45,3526,2257,78,61,-12,1840,2263,58,76,-36,-821,2264,80,26,-39,2449,2265,58,60,-14,-66,2272,75,62,-17,1750,2286,107,86,-14,3420,2284,93,73,-14,312,2296,62,66,-18,749,2322,192,75,-18,2367,2294,56,65,-16,-156,2298,66,70,-90,3063,2302,80,72,-10,2614,2304,95,59,-14,-774,2294,52,29,-45,3316,2314,95,65,-14,888,2308,53,68,-14,2971,2309,86,58,-11,2286,2311,56,62,-18,5098,2337,105,73,-37,1871,2314,60,40,-27,2878,2322,79,60,-8,172,2331,64,69,-16,2534,2337,56,80,-15,3583,2352,70,111,-14,2792,2342,82,67,-10,2473,2356,46,82,-15,103,2352,63,78,-17,3175,2362,95,92,-13,576,2371,141,61,-21,2397,2378,99,86,-16,6194,2376,84,138,-83,-662,2530,394,226,-90,32,2368,60,77,-17,6298,2377,65,46,-82,6370,2404,109,60,-82,3682,2398,80,83,-15,2635,2397,85,66,-14,3087,2392,68,74,-23,-34,2400,61,76,-18,2296,2416,91,87,-17,4063,2439,157,102,-18,2179,2421,98,64,-14,3002,2422,58,74,-90,2065,2458,99,96,-18,2922,2440,71,58,-11,-364,2516,206,70,-90,3354,2451,100,54,-16,1939,2464,104,76,-11,2828,2466,100,69,-11,3192,2459,91,70,-14,521,2487,122,74,-16,3914,2498,122,58,-90,1800,2487,74,72,-10,6827,2508,127,76,-16,-452,2556,190,86,-90,1720,2513,75,88,-10,2518,2502,56,74,-6,2190,2508,68,61,-17,2448,2530,85,91,-9,3729,2521,116,71,-14,5240,2492,22,54,-90,3114,2523,60,62,-11,6073,2524,68,71,-56,3045,2544,74,68,-12,2700,2562,115,88,-16,3624,2548,77,71,-14,2962,2564,66,68,-14,-1546,2566,74,34,-90,5291,2584,112,128,-27,3510,2620,92,169,-14,1936,2600,110,86,-90,5818,2596,88,72,-45,2864,2582,78,55,-13,6139,2579,63,58,-56,2579,2587,82,54,-14,3733,2598,83,70,-14,6208,2602,74,56,-56,2336,2598,74,58,-18,3382,2668,142,140,-20,6036,2617,51,87,-63,5112,2667,78,138,-31,3036,2636,94,68,-14,1844,2636,70,70,-90,2253,2648,95,77,-17,1779,2648,28,88,-10,2111,2642,84,71,-16,1694,2657,129,83,-10,2624,2652,52,73,-14,2950,2660,53,80,-14,3245,2660,113,70,-11,5652,2666,52,86,-33,6836,2658,52,66,-22,5394,2663,50,86,-48,6113,2660,48,72,-63,2566,2669,48,77,-15,2729,2669,115,77,-14,-1212,2660,54,86,-90,2875,2665,79,57,-11,2489,2682,80,67,-15,-1329,2677,91,53,-6,2035,2688,76,72,-17,-1426,2690,79,62,-8,-1512,2692,75,49,-10,2363,2703,70,72,-15,1960,2703,52,67,-12,5988,2712,60,95,-66,1873,2708,94,54,-9,6936,2742,132,68,-30,3108,2744,98,79,-14,-1196,2730,83,52,-9,5541,2773,66,139,-44,2732,2746,84,60,-14,3700,2743,81,61,-13,4589,2905,654,111,-34,5314,2732,28,56,-34,-1648,2745,81,59,-10,6074,2753,49,78,-63,4657,2749,63,32,-45,2153,2771,62,90,-15,3620,2764,38,79,-14,5107,2848,350,116,-31,5978,2814,116,120,-66,2072,2792,81,75,-14,1764,2806,76,118,-10,1983,2788,58,67,-11,556,2830,259,75,-16,1659,2803,112,70,-10,2302,2804,74,74,-14,2661,2802,67,74,-16,-1311,2802,68,70,-10,2391,2800,68,56,-18,-1179,2806,84,54,-9,3174,2801,48,48,-14,-1398,2814,66,66,-90,-907,2832,63,87,-18,1910,2818,84,59,-11,2960,2830,94,74,-15,-1082,2828,66,61,-18,6250,2834,67,86,-67,2767,2844,90,70,-14,-1478,2836,62,82,-90,1477,2881,86,130,-53,2009,2914,78,146,-15,6351,2886,94,89,-63,1670,2873,94,49,-12,-1166,2872,54,98,-90,1314,2899,98,108,-4,-1310,2886,78,70,-10,2160,2896,105,77,-12,2418,2888,72,68,-18,3235,2888,73,72,-12,2694,2894,56,78,-16,-1402,2901,76,62,-10,-1041,2900,100,50,-18,1180,2911,133,86,-7,2076,2904,36,58,-14,-1496,2912,90,57,-11,2336,2934,92,75,-12,3091,2934,101,70,-16,4904,2917,72,26,-31,4626,3026,288,121,-44,6207,2954,85,69,-65,-1122,2948,54,66,-90,4767,3060,446,113,-32,-1022,2968,99,54,-18,625,2994,235,76,-17,1740,2988,62,98,-14,-1204,2972,77,54,-11,2998,2976,88,75,-4,1658,3000,82,98,-14,2857,2985,84,65,-14,3256,2980,84,64,-17,-1326,2992,82,48,-8,954,3001,66,90,-86,2728,3010,102,59,-14,2220,3010,82,56,-14,-1633,3028,92,79,-22,3651,3032,108,95,-18,-1436,3013,83,53,-10,430,3030,95,76,-14,1415,3022,87,68,-6,1513,3005,87,42,-5,-1107,3038,79,74,-11,863,3041,92,61,-82,1319,3032,83,68,-7,-742,3048,103,86,-10,791,3055,106,62,-80,3118,3039,95,54,-14,-1004,3047,89,64,-18,2134,3031,57,36,-18,-1195,3048,57,70,-11,1226,3052,78,82,-90,-1260,3065,55,80,-11,5615,3101,162,114,-45,716,3077,92,57,-82,1054,3074,82,74,-90,2040,3068,92,52,-14,2908,3067,118,56,-18,-1322,3073,45,68,-11,-1392,3088,57,82,-24,630,3098,90,98,-90,957,3096,65,82,-82,5950,3100,60,76,-61,1780,3108,78,142,-90,2760,3109,101,73,-10,2414,3111,49,75,-14,4000,3113,86,67,-21,-982,3111,102,57,-18,2297,3112,74,58,-16,2560,3161,196,130,-11,3028,3130,104,88,-10,-540,3129,178,86,-18,1550,3150,98,98,-90,522,3132,32,38,-45,2210,3148,98,61,-16,2920,3152,90,60,-17,433,3160,102,79,-23,1640,3156,70,62,-90,4060,3180,122,88,-21,-1076,3160,73,67,-11,1428,3170,84,98,-84,2096,3180,109,79,-14,4496,3234,158,142,-32,-974,3180,98,58,-18,-665,3176,52,62,-18,4180,3165,54,33,-18,2799,3197,120,71,-18,6141,3200,70,99,-60,-1156,3187,78,59,-14,1240,3191,121,54,-11,1350,3186,58,42,-90,569,3215,80,86,-32,-1454,3202,56,68,-14,-755,3197,86,42,-18,2391,3200,84,55,-16,1892,3230,117,100,-14,1972,3192,30,38,-14,299,3225,70,94,-34,-1238,3212,62,74,-90,4857,3354,281,303,-31,5706,3234,91,74,-45,-1517,3222,62,68,-14,-1320,3224,66,85,-14,109,3216,53,45,-34,848,3228,78,62,-90,918,3244,112,64,-80,1100,3240,102,126,-90,2319,3238,48,79,-14,-1578,3252,50,80,-14,988,3261,91,63,-82,5515,3250,41,71,-34,226,3259,71,61,-34,-981,3255,30,50,-16,-648,3264,74,62,-18,505,3282,101,57,-51,-895,3287,75,113,-14,2400,3271,61,60,-16,138,3283,73,79,-32,710,3272,60,102,-83,-734,3302,86,82,-18,-556,3285,70,50,-18,1577,3295,104,80,-11,4219,3290,82,55,-27,6556,3290,55,64,-27,-1026,3289,27,70,-14,-1122,3306,90,146,-90,6774,3303,70,48,-32,315,3325,115,70,-29,1704,3317,58,86,-10,3990,3330,83,123,-21,1792,3325,94,86,-10,-1408,3318,62,50,-10,1442,3357,69,117,-8,5582,3366,120,74,-45,6719,3323,31,46,-34,-610,3352,56,90,-16,73,3340,66,60,-27,616,3361,101,78,-34,2542,3338,70,60,-14,-1484,3339,74,54,-16,-520,3337,62,46,-22,865,3349,72,105,-82,2216,3346,70,56,-14,-208,3382,201,89,-15,202,3365,108,105,-30,2347,3356,64,71,-16,4582,3355,38,82,-39,-1556,3350,53,64,-14,1356,3379,70,117,-8,2420,3367,58,71,-15,4116,3344,30,30,-90,976,3364,62,70,-90,2137,3367,71,58,-14,1974,3378,98,72,-13,-964,3389,50,70,-22,1234,3401,56,85,-18,1892,3400,56,88,-12,-373,3392,74,52,-16,2723,3402,89,66,-18,1708,3423,94,100,-11,101,3422,49,92,-29,-1153,3416,58,79,-10,-505,3403,86,57,-16,2246,3418,82,65,-14,3163,3442,79,114,-53,-11,3428,111,81,-17,859,3427,74,128,-83,1811,3428,95,71,-11,3396,3456,108,83,-61,1173,3439,70,78,-18,2152,3438,76,58,-14,2514,3475,138,72,-18,-344,3472,51,67,-16,5460,3499,97,83,-49,1108,3481,39,71,-17,1395,3500,112,89,-15,1604,3491,123,80,-11,-1752,3486,42,22,-90,2761,3509,89,57,-18,1239,3535,137,92,-18,-820,3522,74,102,-90,-654,3528,84,100,-86,211,3618,102,242,-18,504,3588,153,163,-34,-972,3664,342,174,-90,758,3542,37,98,-43,2012,3538,94,69,-12,2234,3543,79,77,-11,3293,3538,91,48,-31,2590,3551,67,62,-20,2404,3590,76,113,-14,91,3582,74,87,-18,5520,3597,67,132,-41,870,3582,86,52,-45,3362,3594,108,56,-39,2785,3606,96,71,-18,1122,3616,96,193,-66,3212,3610,56,76,-34,702,3610,58,69,-40,1380,3602,58,78,-90,1620,3674,194,134,-90,1466,3614,64,79,-84,1842,3749,130,340,-13,4,3617,27,42,-18,816,3652,57,97,-45,2604,3667,132,88,-29,-532,3646,72,125,-84,-68,3660,124,98,-17,2094,3647,63,76,-16,-1493,3643,54,64,-80,-323,3674,122,168,-83,-1414,3644,54,74,-90,2042,3656,28,78,-18,3439,3678,124,74,-39,6350,3673,87,91,-10,1962,3688,130,99,-15,-1302,3656,43,88,-82,113,3697,109,111,-14,1263,3662,82,47,-12,3741,3700,83,121,-27,5600,3686,72,77,-45,6724,3654,96,26,-20,750,3688,72,60,-45,1355,3693,68,102,-73,4769,3702,121,94,-27,-1724,3738,146,78,-90,3262,3707,82,51,-34,1463,3723,56,107,-74,3150,3721,46,67,-27,-1308,3722,49,83,-80,-650,3706,26,42,-90,6554,3765,154,99,-18,3560,3747,75,52,-37,-1542,3734,41,78,-81,3102,3756,42,83,-27,2480,3765,105,66,-27,5668,3762,77,60,-45,-1456,3752,54,86,-90,-672,3808,166,94,-90,2084,3756,131,44,-10,2345,3825,160,128,-28,3319,3787,92,54,-34,3637,3806,109,60,-29,5052,3872,254,132,-30,4593,3843,199,73,-31,6124,3870,117,196,-45,-1317,3795,46,78,-80,4272,3812,75,77,-18,6346,3820,102,130,-90,-1560,3803,42,79,-81,3170,3821,66,49,-27,-1474,3823,56,64,-82,956,3852,116,64,-83,4196,3841,64,87,-18,3496,3850,98,69,-40,1218,3911,195,96,-80,4120,3891,93,145,-16,2590,3857,24,42,-34,-1228,3876,66,58,-80,-1328,3871,48,78,-80,3196,3878,72,46,-27,-1579,3890,76,80,-82,-1152,3884,63,63,-45,-1494,3894,56,79,-83,544,3958,182,164,-8,894,4048,351,458,-80,1907,3906,86,50,-10,2468,3932,97,57,-45,3622,3921,76,67,-30,6456,3916,62,54,-90,6308,3916,54,78,-90,6384,3918,50,62,-90,253,3946,134,74,-10,6902,3997,74,183,-31,4389,3954,84,75,-29,3530,3965,111,73,-39,-1343,3946,55,83,-82,4866,3969,52,101,-33,2171,3982,135,122,-62,131,3974,85,65,-17,4310,3986,62,88,-30,1750,4046,121,225,-62,3221,3980,76,66,-27,2388,4004,96,74,-50,26,4004,102,89,-18,4790,4026,125,109,-31,3772,4012,64,78,-34,296,4046,110,86,-16,3164,4020,54,54,-90,6445,4024,92,51,-4,-1530,4026,84,47,-4,4194,4062,73,114,-18,6350,4046,82,82,-90,1434,4072,130,118,-79,3602,4056,101,70,-34,2237,4050,71,42,-63,2833,4045,59,64,-31,6276,4060,94,54,-90,180,4066,109,82,-18,3257,4056,72,66,-27,6219,4070,46,90,-8,4339,4090,97,92,-31,4444,4071,71,72,-27,55,4090,99,75,-18,3068,4078,58,54,-90,6448,4070,89,30,-7,2291,4091,58,62,-60,2427,4093,72,60,-22,3187,4096,72,64,-27,4682,4125,113,92,-34,1911,4115,76,60,-70,2884,4107,76,66,-27,3815,4120,66,76,-27,6064,4114,125,62,-10,-408,4160,106,146,-8,-252,4169,97,164,-7,2639,4112,63,56,-23,3500,4139,108,76,-27,4140,4116,29,53,-14,2506,4152,184,93,-13,3303,4132,51,72,-27,3646,4128,86,49,-28,-856,4128,62,110,-90,-1052,4124,46,142,-90,3106,4140,71,58,-27,2797,4145,92,61,-22,4232,4180,84,103,-22,4522,4191,166,73,-24,1231,4160,54,85,-80,2691,4181,49,93,-22,3224,4154,66,36,-12,-1318,4180,86,82,-90,-1182,4182,90,90,-90,4340,4175,52,28,-34,3697,4222,82,116,-27,-1088,4186,42,70,-90,-996,4192,54,78,-90,1455,4192,54,61,-82,1806,4200,63,73,-76,-884,4196,46,70,-90,1874,4217,85,54,-76,-794,4210,66,82,-90,6437,4210,62,64,-14,3185,4245,154,106,-12,6372,4236,52,97,-16,-1586,4236,94,66,-90,488,4252,133,88,-10,-1698,4238,66,42,-90,-720,4246,74,46,-90,1996,4242,63,84,-76,-1412,4256,81,83,-4,6282,4256,73,78,-14,3862,4262,123,70,-14,3621,4256,48,70,-30,6078,4268,90,75,-10,6932,4271,71,72,-27,3969,4252,23,46,-18,230,4288,182,96,-4,6197,4277,82,65,-14,64,4292,115,75,-3,2107,4289,62,73,-85,-876,4292,62,70,-90,-794,4286,50,74,-90,3376,4301,67,67,-23,2244,4297,36,137,-74,-1188,4302,58,70,-90,1486,4431,299,525,-87,3521,4305,72,50,-23,-1008,4310,66,62,-90,-1268,4318,68,72,-5,-1092,4308,54,70,-90,4404,4339,80,108,-23,5796,4339,59,81,-32,-1716,4356,102,94,-90,1855,4350,87,84,-84,6774,4371,164,106,-14,6875,4332,26,54,-21,-1414,4332,94,47,-5,2962,4348,78,122,-90,3310,4418,124,194,-23,1547,4358,86,127,-86,3715,4354,116,62,-18,-486,4356,62,58,-90,6994,4377,103,74,-27,2224,4368,46,54,-90,3412,4382,58,60,-27,-1196,4384,70,54,-90,-1117,4378,55,72,-85,5383,4388,66,71,-10,2046,4390,211,62,-2,-1018,4384,47,71,-80,-612,4388,54,78,-90,2316,4402,82,110,-90,5924,4422,132,194,-42,-1276,4400,70,62,-90,-1556,4398,50,102,-90,6192,4496,160,194,-28,-1410,4406,98,49,-4,-730,4408,54,58,-90,2489,4432,83,80,-63,-872,4424,70,62,-90,-802,4422,66,58,-90,489,4433,90,87,-8,-944,4428,70,62,-90,584,4429,77,62,-6,394,4452,94,82,-90,1853,4434,54,81,-83,274,4446,66,114,-90,100,4450,66,110,-90,-480,4446,50,62,-90,3450,4455,66,49,-27,-600,4454,58,78,-90,2588,4492,114,188,-80,-1514,4462,50,90,-90,-125,4491,102,104,-6,6920,4470,48,60,-22,-1418,4468,54,82,-90,-1122,4484,78,50,-90,-1190,4488,78,66,-90,-1262,4488,70,58,-90,-1012,4492,78,46,-90,-315,4513,190,96,-6,-734,4508,70,58,-90,6743,4524,68,95,-18,-1736,4510,66,54,-90,-948,4512,70,62,-90,-876,4506,58,54,-90,-808,4508,62,54,-90,1838,4520,70,122,-90,-616,4522,50,78,-90,-482,4532,54,66,-90,2699,4562,98,76,-37,2318,4548,70,74,-90,5876,4544,57,35,-45,5946,4602,145,96,-40,565,4571,86,76,-8,2106,4592,94,98,-11,-1516,4583,84,146,-87,774,4588,86,106,-90,268,4590,114,68,-9,2502,4592,58,71,-34,-1372,4604,94,46,-90,2598,4618,106,63,-34,6300,4630,81,126,-11,-1242,4608,58,74,-6,112,4615,114,74,-10,-1694,4612,70,82,-90,6066,4598,42,42,-90,1002,4620,78,98,-90,2900,4612,64,33,-74,-1311,4624,51,74,-5,1186,4622,66,122,-90,5079,4646,158,99,-25,-1132,4620,54,62,-90,-1058,4626,58,58,-90,1318,4631,67,124,-86,2942,4636,76,41,-74,-880,4646,74,54,-90,6084,4667,74,98,-27,-940,4658,74,54,-90,3011,4694,130,84,-79,-154,4656,46,34,-90,1820,4668,70,70,-90,-1486,4666,58,82,-90,2514,4685,74,82,-27,1904,4684,60,88,-4,5407,4689,98,68,-34,5802,4679,87,50,-36,2338,4680,89,44,-11,2858,4744,151,150,-36,3171,4691,62,176,-78,4629,4680,33,42,-27,4032,4710,82,46,-90,6536,4702,66,78,-90,-1124,4700,54,70,-90,3964,4704,62,70,-90,2216,4704,94,55,-8,4552,4734,130,67,-27,-1674,4716,62,42,-90,-1235,4722,60,72,-6,-1048,4714,58,62,-90,2128,4757,74,132,-12,3386,4709,93,48,-22,3660,4740,102,102,-90,-1314,4724,82,62,-5,6364,4717,33,50,-11,-1734,4738,67,77,-12,285,4723,30,42,-11,12,4736,62,62,-90,190,4756,102,154,-90,6290,4752,98,88,-11,-1564,4752,86,78,-90,-933,4752,56,83,-6,1824,4746,74,62,-90,3083,4755,79,71,-78,-868,4756,70,54,-90,-1482,4752,54,50,-90,3407,4755,84,38,-22,1930,4768,62,42,-90,3188,4769,62,89,-79,4338,4770,102,70,-17,-1090,4788,70,74,-90,-1166,4792,70,66,-90,4046,4798,74,50,-90,3972,4790,50,86,-90,3430,4796,74,40,-23,1380,4794,41,32,-14,-1336,4816,70,94,-90,2986,4848,123,78,-37,1042,4836,94,74,-90,3281,4822,59,63,-79,-1466,4816,46,66,-90,1590,4820,54,26,-90,2263,4849,102,91,-22,5130,4820,70,73,-31,1372,4870,142,102,-14,1836,4848,78,62,-90,4376,4844,101,51,-17,87,4844,56,60,-7,3442,4842,80,40,-27,-924,4858,74,54,-90,-864,4864,49,86,-5,3110,4862,76,54,-42,662,4868,108,74,-6,-466,4881,85,91,-5,12,4868,62,62,-90,1956,4872,64,69,-8,560,4878,82,74,-6,4068,4874,66,62,-90,2186,4905,65,93,-22,3290,4892,59,103,-80,3462,4884,71,39,-29,4135,4885,38,58,-14,1568,4921,63,121,-6,3173,4903,78,55,-51,3980,4884,46,86,-90,-1426,4905,83,72,-11,318,4906,48,79,-11,-1534,4909,111,70,-11,-1136,4900,62,86,-90,4463,4892,54,40,-18,-1334,4911,69,76,-10,-1248,4904,54,70,-90,878,4910,58,90,-90,964,4924,86,62,-90,3051,4921,61,62,-34,-1030,4924,71,87,-86,173,4927,88,68,-7,1044,4916,46,78,-90,4362,4935,82,72,-15,6489,4933,81,70,-14,1844,4938,74,70,-90,3232,4948,69,65,-51,1983,4952,109,79,-8,-260,4948,54,78,-90,2992,4962,64,65,-36,6399,4964,84,74,-16,-1742,4978,98,42,-90,2458,5007,137,121,-24,3732,4982,94,52,-80,6309,4980,87,61,-17,3408,4974,52,52,-16,1680,4978,50,70,-90,2910,5023,122,84,-32,1244,4988,46,46,-90,-1110,5011,84,40,-86,-410,5007,90,58,-16,-851,5029,91,86,-6,1850,5020,70,66,-90,-1174,5021,63,63,-6,1066,5030,82,74,-90,980,5038,90,70,-90,4941,5054,128,87,-21,6513,5042,59,84,-16,-496,5034,68,63,-10,3427,5031,40,57,-18,4496,5040,91,75,-18,-260,5030,50,78,-90,882,5062,98,123,-5,-936,5042,70,56,-7,3100,5046,67,69,-48,-1298,5052,97,50,-11,1682,5046,50,66,-90,-1032,5066,104,70,-10,-1395,5078,93,77,-12,-597,5071,49,72,-11,2826,5079,63,84,-36,3157,5088,86,56,-48,6442,5080,74,62,-16,6360,5090,71,62,-18,-1500,5088,62,94,-90,3258,5085,48,68,-75,-696,5090,58,102,-90,-395,5090,87,52,-6,6721,5094,99,44,-5,-1133,5102,57,45,-11,2748,5098,42,86,-90,3424,5098,42,78,-90,4028,5098,42,142,-90,-256,5100,38,70,-90,678,5102,34,82,-90,-1638,5104,30,90,-90,-480,5104,30,62,-90,768,5104,30,78,-90,3072,5106,26,62,-90,-846,5108,22,90,-90,3472,2856,304,144,-17,3644,3452,312,224,-18,4524,4588,88,64,-6,6100,212,584,60,22,4828,908,200,184,-42,4948,1180,336,56,-54],"WE":[[600,1240,596,1268,606,1279,644,1279,643,1268,658,1260,652,1252,643,1259,635,1259,610,1237],[-286,1211,-277,1239,-260,1250,-253,1264,-233,1258,-220,1263,-209,1258,-212,1251,-253,1227,-270,1208],[799,1205,787,1193,776,1190,765,1201,749,1199,739,1214,727,1214,718,1224,696,1233,690,1257,702,1265,702,1273,693,1279,679,1271,672,1279,805,1279,814,1264,797,1253,785,1238],[-346,1197,-340,1206,-319,1207,-311,1201,-314,1194,-329,1188],[832,1229,853,1264,852,1279,931,1279,912,1264,920,1245,928,1240,950,1260,951,1279,1048,1279,1042,1263,1047,1246,1036,1228,1005,1204,1014,1186,906,1186,899,1194,880,1195,870,1207,856,1207,848,1219],[447,1186,435,1186,424,1210,420,1238,429,1247,452,1218,465,1214,463,1205,452,1197],[321,1191,327,1199,343,1193,360,1201,368,1197,357,1186,325,1186],[-372,1095,-395,1116,-413,1116,-429,1140,-440,1140,-440,1159,-418,1166,-410,1187,-395,1197,-370,1199,-364,1195,-371,1177,-361,1163,-372,1155,-370,1134,-361,1125,-361,1111],[1363,1139,1356,1134,1340,1138,1318,1120,1319,1105,1281,1079,1251,1092,1222,1094,1186,1114,1172,1137,1174,1156,1166,1161,1156,1157,1149,1164,1149,1174,1162,1197,1160,1213,1167,1221,1170,1248,1182,1257,1195,1279,1204,1279,1217,1257,1226,1251,1242,1259,1245,1279,1260,1279,1255,1250,1267,1237,1259,1223,1266,1187,1246,1178,1233,1160,1239,1141,1247,1136,1282,1151,1297,1133,1321,1149,1353,1156,1365,1148],[1750,1110,1728,1086,1721,1055,1708,1041,1696,1039,1681,1047,1662,1028,1630,1028,1609,1037,1596,1059,1567,1069,1550,1066,1532,1075,1528,1085,1520,1090,1502,1081,1494,1057,1473,1062,1469,1072,1446,1089,1431,1113,1412,1128,1397,1157,1411,1182,1444,1207,1450,1203,1449,1192,1454,1186,1467,1185,1474,1179,1464,1153,1478,1127,1500,1126,1519,1147,1512,1175,1526,1186,1534,1180,1539,1159,1528,1154,1522,1143,1532,1127,1540,1127,1552,1143,1569,1150,1578,1201,1590,1211,1591,1219,1612,1236,1615,1266,1600,1279,1694,1279,1705,1267,1705,1261,1696,1252,1692,1235,1680,1223,1685,1211,1685,1189,1677,1178,1677,1154,1670,1139,1677,1109,1664,1100,1663,1092,1678,1081,1702,1079,1712,1086,1734,1120,1747,1118],[1598,991,1589,991,1575,1000,1580,1015,1592,1014,1601,998],[-291,1022,-283,1037,-261,1051,-255,1111,-244,1108,-224,1086,-195,1083,-192,1076,-198,1069,-197,1063,-180,1055,-150,1072,-140,1088,-140,1101,-114,1125,-89,1103,-88,1097,-110,1079,-115,1062,-133,1054,-141,1028,-128,1023,-116,1031,-103,1032,-97,1039,-98,1048,-90,1053,-78,1047,-76,1028,-69,1020,-48,1024,-37,1037,-36,1053,-47,1068,-46,1088,-57,1102,-61,1133,-53,1145,-39,1145,-34,1151,-23,1197,-14,1208,-19,1218,-15,1230,-8,1235,14,1222,14,1186,-1,1185,-1,1033,-8,1025,-5,1010,-17,1001,-21,991,-48,986,-64,1005,-89,993,-108,993,-170,1013,-192,1009,-213,1027,-237,1013,-249,1014,-259,1009,-278,1013],[1149,982,1128,982,1131,998,1111,1005,1111,1015,1124,1027,1132,1028,1143,1020,1142,1003,1152,990],[1057,971,1045,983,1045,995,1051,1013,1059,1018,1065,1014,1065,1000,1058,992,1063,975],[1280,972,1272,968,1255,980,1235,975,1232,984,1237,998,1246,1006,1260,994,1275,992],[-420,937,-440,940,-440,990,-434,986,-429,966,-416,946],[1220,932,1212,924,1192,926,1181,913,1170,911,1157,897,1160,878,1150,873,1108,899,1106,912,1092,921,1074,942,1070,954,1091,979,1110,984,1124,979,1122,964,1127,958,1139,958,1146,951,1157,951,1174,964,1184,961,1192,949,1212,954],[-414,785,-440,789,-440,841,-412,822],[-27,744,-43,745,-79,760,-76,767,-63,774,-62,780,-80,810,-72,818,-56,820,-43,833,-1,795,-4,781],[1637,733,1624,735,1590,768,1566,814,1548,836,1546,858,1534,880,1542,921,1584,935,1601,955,1602,972,1609,977,1621,969,1621,942,1627,925,1606,901,1606,891,1630,876,1651,881,1663,897,1674,890,1671,873,1662,859,1658,826,1651,816,1639,815,1632,808,1632,790,1625,781,1626,772,1651,752,1648,740],[1303,650,1288,659,1290,674,1298,674,1304,668],[-180,642,-185,657,-196,662,-189,672,-172,679,-171,689,-191,703,-195,721,-181,725,-170,735,-156,732,-144,742,-130,741,-113,731,-110,723,-133,696,-146,689,-132,670,-167,660,-172,654,-171,645],[-213,629,-266,624,-318,646,-338,647,-352,656,-377,658,-394,653,-440,673,-440,716,-422,716,-413,723,-412,730,-420,742,-416,750,-407,754,-390,751,-371,759,-370,769,-359,781,-324,856,-312,872,-302,869,-312,830,-307,816,-274,800,-252,806,-229,797,-232,790,-245,785,-259,786,-272,796,-284,786,-288,761,-270,754,-262,735,-244,717,-250,709,-268,713,-283,706,-284,699,-279,693,-282,675,-277,669,-268,669,-256,691,-239,694,-230,701,-208,703,-205,696,-221,685,-219,670,-212,663,-199,661,-206,650,-202,637],[1280,611,1282,631,1300,628,1308,639,1338,634,1332,625,1318,628,1309,611,1297,613,1286,607],[-234,523,-237,535,-223,538,-219,526],[-186,522,-180,532,-165,536,-152,550,-122,556,-108,572,-104,587,-90,588,-63,616,-47,619,-32,639,-37,652,-34,665,-23,674,-17,670,-11,655,-18,638,-46,598,-63,562,-95,533,-99,522,-117,521,-136,501,-150,522,-169,518],[-247,487,-247,494,-241,498,-230,493,-218,494,-214,484,-236,474],[-1,399,-11,400,-37,386,-53,388,-60,406,-73,406,-103,430,-108,448,-101,453,-92,452,-78,436,-55,434,-41,447,-38,470,-32,470,-24,461,-1,457,-1,429,-15,432,-26,417,-25,411,-17,406,-1,415],[-135,365,-142,369,-141,379,-153,392,-153,401,-145,408,-136,402,-138,383,-129,374],[1490,366,1468,361,1460,383,1449,394,1445,404,1445,445,1432,465,1424,506,1401,518,1384,510,1359,539,1347,546,1356,559,1355,571,1328,581,1329,595,1343,600,1351,596,1350,587,1357,576,1371,577,1376,582,1379,593,1371,604,1375,622,1358,637,1367,647,1391,636,1410,652,1425,647,1411,621,1416,615,1432,614,1443,601,1436,586,1442,566,1425,555,1413,555,1408,545,1438,523,1457,519,1446,504,1451,494,1467,499,1474,494,1474,484,1480,475,1475,450,1499,402,1494,385,1496,371],[-241,308,-255,338,-248,343,-237,340,-229,345,-220,362,-224,374,-221,384,-203,377,-186,385,-181,380,-181,365,-185,354,-196,344,-196,332],[1759,197,1742,199,1712,226,1700,290,1710,319,1708,363,1701,382,1709,409,1704,449,1718,515,1716,557,1723,585,1722,605,1728,612,1727,629,1737,636,1743,632,1746,605,1754,596,1740,581,1739,571,1749,555,1759,553,1759,325,1750,318,1751,310,1759,305],[-177,187,-186,184,-205,195,-208,202,-201,207,-188,203,-177,194],[-38,87,-66,102,-62,140,-48,152,-50,171,-27,191,-14,181,-15,168,-29,164,-43,149,-50,125,-48,109,-26,97,-30,88],[-128,73,-137,76,-140,83,-131,93,-134,116,-121,122,-102,103,-113,75],[-382,34,-440,98,-440,129,-431,136,-432,147,-440,152,-440,442,-416,465,-417,493,-425,502,-427,521,-422,539,-412,558,-391,563,-384,559,-389,546,-404,539,-402,522,-393,516,-379,523,-371,522,-359,505,-366,492,-375,488,-384,495,-392,495,-397,484,-388,474,-378,472,-368,458,-341,456,-330,432,-335,422,-362,422,-370,417,-368,403,-361,394,-338,394,-330,405,-319,406,-293,422,-296,441,-310,460,-309,475,-301,486,-269,487,-261,481,-275,446,-263,419,-275,385,-284,381,-301,387,-314,363,-329,362,-334,350,-345,344,-352,349,-351,354,-332,363,-331,375,-338,384,-364,388,-377,369,-375,358,-366,348,-368,342,-376,336,-394,340,-399,334,-399,321,-389,311,-368,311,-362,307,-357,284,-372,278,-384,261,-367,244,-352,239,-355,231,-371,231,-409,205,-405,185,-381,163,-392,145,-390,126,-408,116,-407,109,-395,97,-395,78,-386,64,-386,54,-376,42],[1438,44,1407,27,1397,33,1340,125,1304,199,1253,226,1259,250,1277,250,1285,234,1303,221,1308,206,1328,196,1326,181,1334,176,1355,175,1360,159,1373,154,1381,140,1389,140,1405,153,1417,155,1423,151,1431,132,1431,75,1444,57],[1637,46,1644,50,1655,44,1665,47,1677,42,1687,29,1697,0,1633,0,1653,24,1651,32],[1467,7,1471,15,1522,35,1533,48,1550,47,1560,56,1575,55,1579,46,1592,37,1586,28,1573,31,1565,26,1559,0,1469,0],[1109,0,1052,0,1044,27,1049,47,1058,51,1063,61,1051,85,1036,91,1036,272,1051,264,1063,266,1084,288,1072,313,1052,311,1036,324,1036,385,1052,397,1065,391,1062,373,1053,359,1056,342,1069,332,1072,320,1097,311,1113,319,1123,308,1110,292,1108,277,1098,269,1087,240,1113,211,1106,194,1126,178,1123,164,1135,153,1136,142,1132,131,1108,133,1099,116,1108,109,1130,112,1169,134,1178,121,1174,113,1152,103,1149,85,1131,76,1126,50,1116,37,1116,20],[-290,0,-296,24,-280,38,-276,51,-259,58,-242,51,-242,41,-257,39,-264,31,-260,16,-268,7,-267,0]],"woods":[[[340,190],[352,240],[350,330],[318,345],[270,365],[222,346],[250,300],[300,235]],[[575,182],[622,206],[628,300],[600,330],[592,300],[584,230]],[[640,212],[688,262],[696,300],[694,438],[650,435],[628,415],[618,350],[634,300]],[[850,738],[900,748],[903,800],[896,846],[850,846],[800,850],[768,815],[800,782]],[[-5,560],[-5,700],[30,706],[66,756],[80,800],[40,815],[-5,835]],[[345,1158],[440,1150],[445,1195],[345,1195]],[[640,950],[696,962],[700,1000],[655,1000]],[[850,1080],[958,1150],[940,1195],[870,1195]],[[195,490],[245,470],[300,520],[290,560],[242,570]],[[-410,450],[-310,460],[-262,550],[-262,610],[-205,640],[-200,680],[-290,660],[-350,600],[-420,560]],[[-170,535],[-100,550],[-40,640],[-10,650],[60,740],[60,785],[-20,820],[-90,740],[-190,700],[-195,685],[-135,665],[-75,600]],[[-445,10],[-390,20],[-370,90],[-330,120],[-330,170],[-400,165],[-445,90]],[[-445,770],[-420,765],[-408,890],[-445,1000]],[[-330,330],[-290,350],[-235,400],[-262,440],[-300,410]],[[380,1180],[442,1180],[440,1240],[382,1245]],[[850,1195],[985,1200],[985,1285],[850,1285]],[[1010,108],[1060,95],[1098,105],[1104,150],[1080,195],[1010,192]],[[1300,500],[1330,480],[1400,440],[1420,400],[1480,355],[1515,385],[1545,412],[1510,435],[1490,480],[1470,530],[1440,590],[1420,585],[1300,593],[1292,540]],[[1585,110],[1640,60],[1660,100],[1700,150],[1765,120],[1765,200],[1720,260],[1705,390],[1640,420],[1590,400],[1600,330],[1625,250],[1600,190]],[[1482,132],[1520,120],[1590,105],[1590,150],[1545,180],[1505,190]],[[1610,690],[1690,690],[1690,760],[1610,765],[1575,800],[1585,850],[1570,900],[1540,905],[1500,870],[1540,830],[1590,760]],[[1300,950],[1352,930],[1362,980],[1332,1010],[1296,1000]],[[1412,1110],[1448,1098],[1452,1140],[1410,1158]],[[1600,1080],[1650,1060],[1668,1110],[1664,1150],[1640,1190],[1600,1185],[1592,1120]],[[1182,1140],[1215,1120],[1222,1190],[1190,1222],[1180,1200]],[[998,660],[1035,675],[1075,760],[1082,800],[1002,770],[990,700]],[[1088,835],[1150,860],[1196,890],[1150,905],[1085,920],[1064,866]]],"streams":[[[808,206],[811,178],[822,150],[845,126],[867,111],[892,108],[891,86],[926,64],[925,20],[921,-6]],[[1766,97],[1742,121],[1694,162],[1650,200],[1639,214],[1638,230],[1644,275],[1650,362],[1660,479],[1664,560],[1670,618]],[[1670,618],[1697,690],[1745,787],[1768,835]],[[1670,618],[1577,766],[1527,841],[1493,880],[1420,962]],[[1402,976],[1370,995],[1293,1030],[1262,1046],[1223,1062],[1173,1089]],[[1093,565],[1043,588],[1035,586],[980,602]]],"highways":[[[1040,15],[1016,110],[998,200],[985,330],[975,480],[958,650],[950,760],[965,880],[985,980],[1010,1080],[1035,1130],[1050,1180],[1062,1230],[1070,1290]],[[-446,1031],[-400,1022],[-300,1004],[-200,990],[-100,977],[0,965],[90,945],[200,932],[270,930],[360,950],[450,995],[590,1060],[680,1110],[770,1137],[860,1142],[960,1130],[1040,1122],[1100,1112],[1200,1095],[1300,1078],[1400,1063],[1485,1050],[1560,1040],[1630,1029],[1700,1029],[1768,1043]]]}
let townSheet
const mapPos=i=>[[3224,828],[6620,1760],[5010,3330],[1880,2896],[716,3206],[2440,4250]][i].map((v,j)=>j?Math.round(38+v*.17):Math.round(45+(v+1760)*.177))
function town(){
 let tmp=typeof OffscreenCanvas==='function'?new OffscreenCanvas(W,H):document.createElement('canvas')
 tmp.width=W;tmp.height=H;const d=tmp.getContext('2d')
 let paper=d.createLinearGradient(80,120,1390,960)
 paper.addColorStop(0,'#195252');paper.addColorStop(.5,'#22665b');paper.addColorStop(1,'#174c51')
 d.fillStyle=paper;d.fillRect(0,0,W,H)
 d.save();d.translate(45+1760*.177,38);d.scale(.177,.17)
 function trace(p){d.moveTo(p[0][0]*4,p[0][1]*4);for(let [x,y] of p)d.lineTo(x*4,y*4)}
 d.fillStyle='#123e42';for(let p of geo.woods){d.beginPath();trace(p);d.closePath();d.fill()}
 d.beginPath()
 for(let a of geo.R){d.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)d.lineTo(a[i],a[i+1]);d.closePath()}
 d.fillStyle='#7bafa0';d.fill('evenodd');d.strokeStyle='#0b3941';d.lineWidth=5;d.stroke()
 d.lineCap='round';d.lineJoin='round'
 for(let p of geo.highways){d.beginPath();trace(p);d.strokeStyle='#f6db8a';d.lineWidth=17;d.stroke()}
 for(let p of geo.streams){d.beginPath();trace(p);d.strokeStyle='#082f4e';d.lineWidth=53;d.stroke();d.strokeStyle='#52d4eb';d.lineWidth=30;d.stroke()}
 for(let i=0;i<geo.B.length;i+=5){let [x,y,w,h,rot]=geo.B.slice(i,i+5);d.save();d.translate(x,y);d.rotate(rot*Math.PI/180)
 d.fillStyle='#062e38';d.fillRect(-w/2-2,6-h/2,w+4,h+6)
 d.fillStyle=['#7b9d89','#769497','#72998c','#ddae67','#b2a676','#589095','#899b7c'][i%7];d.fillRect(-w/2,-h/2,w,h)
 d.fillStyle='#0f34443d';d.fillRect(-w/2,0,w,h*.5);d.restore()}
 d.restore()
 let fog=d.createRadialGradient(852,440,258,852,440,938);fog.addColorStop(0,'#00222c12');fog.addColorStop(.65,'#03163445');fog.addColorStop(1,'#001a2cf5');d.fillStyle=fog;d.fillRect(0,0,W,H)
 d.lineWidth=4;d.strokeStyle='#e3c795';d.strokeRect(19,19,W-38,H-38);d.lineWidth=1;d.strokeRect(27,27,W-54,H-54)
 return tmp
}
const trackData=["assets/audio/track-00.mp3", "assets/audio/track-01.mp3", "assets/audio/track-02.mp3", "assets/audio/track-03.mp3", "assets/audio/track-04.mp3", "assets/audio/track-05.mp3", "assets/audio/track-06.mp3", "assets/audio/track-07.mp3", "assets/audio/track-08.mp3", "assets/audio/track-09.mp3", "assets/audio/track-10.mp3", "assets/audio/track-11.mp3", "assets/audio/track-12.mp3", "assets/audio/track-13.mp3", "assets/audio/track-14.mp3", "", "", "", "assets/audio/track-18.mp3", "", "", "", "assets/audio/track-22.mp3"];
const officeTracks=[4,5,6,7,8,9,2,2]
let playing=false,disc=0,current=-1,requested=-1,waitCue=0,stamp=0,musicSource=null,studioEnd=false
const musicBuffers=new Map()
function endTrack(){
 if(!musicSource)return
 let {source,gain}=musicSource,now=audioCtx.currentTime
 try{gain.gain.cancelScheduledValues(now);gain.gain.setTargetAtTime(.0001,now,chapter===2&&[29,32].includes(musicSource.track)?.28:.085);source.stop(now+(chapter===2&&[29,32].includes(musicSource.track)?1.4:.42))}catch{}
 musicSource=null
}
async function openTrack(id){
 current=id
 let token=++stamp
 if(id<0||!playing){endTrack();return}
 try{
 let ctx=audioCtx
 if(!ctx)throw Error('audio')
 let buffer=musicBuffers.get(id)
 if(!buffer){
 const response=await fetch(id===23?sound.src:trackData[id]);
 if(!response.ok)throw Error('audio download '+response.status);
 buffer=await ctx.decodeAudioData(await response.arrayBuffer())
 if(token!==stamp||!playing)return
 musicBuffers.set(id,buffer)
 if(musicBuffers.size>3)musicBuffers.delete(musicBuffers.keys().next().value)
 }
 if(token!==stamp||!playing)return
 endTrack()
 let source=ctx.createBufferSource(),gain=ctx.createGain(),now=ctx.currentTime
 source.buffer=buffer;source.loop=phase!=='roll9'&&phase!=='openingShow';source.connect(gain);gain.connect(ctx.destination)
 gain.gain.setValueAtTime(.0001,now)
 gain.gain.linearRampToValueAtTime(id===23?.21:phase==='studio'||phase==='openingShow'?.68:id===30?.60:id===31?.34:id===25?.48:.41,now+(id===32?1.1:.32))
 if(phase==='openingShow'&&id===22){opEpoch=now-opAge;source.start(now,Math.min(51.99,opAge))}else if(phase==='roll9'&&id===21){rollClock9=now-roll9;source.start(now,Math.min(roll9,103.99))}else source.start(now)
 musicSource={source,gain,track:id}
 }catch{if(token===stamp){soundOff();text('note','音が再生できませんでした。もう一度「音を入れる」を押してね。')}}
}
function scoreAuto(dt){
 if(!playing)return
 let id=soundtrack()
 if(requested!==id){requested=id;waitCue=(scene==='call'?.42:phase==='talk'&&id>=0?.18:0)}
 if(current===id)return
 waitCue-=dt
 if(waitCue<=0)openTrack(id)
}
function soundOn(){
 playing=true;enableEffects();waitCue=0;requested=soundtrack()
 if(current!==requested||!musicSource)openTrack(requested)
}
function soundOff(){opEpoch=null;playing=false;requested=-1;openTrack(-1);syncSoundButton()}
$('sound').onclick=()=>{
 if(playing&&audioCtx?.state==='running')soundOff();
 else if(playing&&audioCtx)enableEffects();
 else soundOn();
 if(useFilm)film.muted=!playing;
 if(phase==='studio')discPanel();
};
$('sound').setAttribute('aria-pressed','false');
document.addEventListener('visibilitychange',()=>{
 if(playing&&audioCtx){
  if(document.hidden)audioCtx.suspend().catch(()=>{});
  else resumeGameAudio();
 }
});
window.addEventListener('pageshow',resumeGameAudio);
window.addEventListener('focus',resumeGameAudio);
// Do not enable sound for players who chose silence. A subsequent tap
// recovers an interrupted context even when an automatic resume was refused.
document.addEventListener('click',e=>{
 if(!e.target.closest?.('#sound'))resumeGameAudio();
},true);
function drumSound(good,bell=false){
 if(!playing||!audioCtx)return
 let ctx=audioCtx,now=ctx.currentTime
 for(let i=0;i<3;i++){
 let o=ctx.createOscillator(),v=ctx.createGain()
 o.type=i===1&&!bell?'triangle':'sine'
 let hz=bell?[1320,2630,3880][i]:[142,272,457][i]
 o.frequency.setValueAtTime(hz,now)
 if(!bell)o.frequency.exponentialRampToValueAtTime(hz*.41,now+.11)
 v.gain.setValueAtTime(.0001,now);v.gain.exponentialRampToValueAtTime((bell?.065:good?.23:.1)/(1+i*2),now+.006)
 v.gain.exponentialRampToValueAtTime(.0001,now+(bell?.94:.55)/(1+i*.66));o.connect(v);v.connect(ctx.destination);o.start(now);o.stop(now+1)
 }
}
function court8(){
 g.drawImage(keep8,0,0,W,H)
 glow(836,362,157+36*Math.sin(t*2),'#fff0908c');spark(836,362,28+18*Math.sin(t*3));air()
}
function local9(j,x,y,h){
 const u=j?724:0,w=j?376:407
 g.drawImage(locals9,u*locals9.width/1100,0,w*locals9.width/1100,locals9.height,x-h*w/1126,y-h,h*w/563,h)
}
function cap9(s,y=851,n=50,col='#fff6da'){
 g.save();let w=Math.min(W-56,s.length*n+110)
 box(836-w*.5,y-54,w,98,'#071733e8',27,'#f6cf8a')
 battleText(s,836,y+15,Math.min(n,Math.floor((W-109)/s.length)),col);g.restore()
}
const film=document.getElementById('openingFilm')
const opLength=52
let opAge=0,opWait=0,opEpoch=null,opFreeze=false,opLast=-1,opReplay=false
let useFilm=false,filmToken=0,filmBroken=false,pendingStart=0,filmTimeout=0,backgroundMoves=!reduced,titleTime=0
function stopFilm(){
 useFilm=false;filmToken++;clearTimeout(filmTimeout);film.pause();film.hidden=true
}
function fallbackFilm(){
 if(!useFilm||phase!=='openingShow')return
 stopFilm();filmBroken=true;opWait=0;opEpoch=null
 if(playing&&!opFreeze)soundOn()
 opPanel()
}
function runFilm(){
 const ticket=++filmToken
 clearTimeout(filmTimeout)
 film.muted=!playing
 try{
  if(pendingStart!==null&&film.readyState>=1){film.currentTime=pendingStart;pendingStart=null}
  film.play().catch(()=>{if(ticket===filmToken&&!opFreeze)fallbackFilm()})
  filmTimeout=setTimeout(()=>{if(ticket===filmToken&&useFilm&&!opFreeze&&(film.paused||film.readyState<2||film.currentTime===0))fallbackFilm()},4200)
 }catch{fallbackFilm()}
}
film.onloadedmetadata=()=>{
 if(useFilm&&pendingStart!==null){try{film.currentTime=pendingStart;pendingStart=null}catch{fallbackFilm()}}
}
film.onplaying=()=>{if(!useFilm||opFreeze){film.pause();return}film.hidden=false}
film.onerror=()=>{filmBroken=true;fallbackFilm()}
film.onended=()=>{if(useFilm&&film.ended)opEnd(false)}
film.onclick=opToggle
document.addEventListener('visibilitychange',()=>{if(document.hidden&&useFilm&&!opFreeze)opToggle()})
function opBegin(withSound,startAt=0){
 stopFilm();soundOff()
 inStory=false;opAge=startAt;opWait=0;opFreeze=false;opEpoch=null;opLast=-1
 set('openingShow','opFilm','オープニング　天翔ける御蔵')
 useFilm=!filmBroken&&!!film.canPlayType('video/mp4; codecs="avc1.64001f, mp4a.40.2"')
 if(withSound)soundOn()
 if(useFilm){pendingStart=startAt;runFilm()}
 opPanel()
}
function opPanel(){
 $('panel').className='opPlayer'
 panel((useFilm?'動画':'アニメ')+'　天翔ける御蔵','',[[opFreeze?'▶ 再開':'一時停止',opToggle,'alt'],['主人公のアップ',opJump,'aid'],['スキップ',()=>opEnd(true),'hot']])
 opLast=-1;opProgress()
}
function opProgress(){
 let n=Math.floor(opAge)
 if(n!==opLast){opLast=n;text('note','0:'+String(Math.min(52,n)).padStart(2,'0')+'  /  0:52')}
}
function opJump(){
 if(phase!=='openingShow')return
 opAge=41;opEpoch=null;opWait=0;opFreeze=false
 if(useFilm){pendingStart=41;runFilm()}else if(playing)openTrack(22)
 opPanel()
}
function opToggle(){
 if(phase!=='openingShow')return
 opFreeze=!opFreeze;opEpoch=null;opWait=0
 if(useFilm){
  if(opFreeze){++filmToken;clearTimeout(filmTimeout);film.pause()}
  else runFilm()
 }else if(playing)openTrack(opFreeze?-1:22)
 opPanel()
}
function opStep(dt){
 if(opFreeze)return
 if(useFilm){
  if(pendingStart===null&&!film.seeking)opAge=film.currentTime
  opProgress();return
 }
 opWait+=dt
 if(playing&&opEpoch!==null&&audioCtx?.state==='running')opAge=Math.max(opAge,audioCtx.currentTime-opEpoch)
 else if(!playing||opWait>1.6||musicSource?.track===22)opAge+=dt
 if(opAge>=opLength)return opEnd(false)
 opProgress()
}
function opEnd(skip){
 stopFilm()
 opFreeze=false;opEpoch=null
 if(playing)openTrack(-1)
finish()}
// Festival path. Same winding road, with five spaces per task.
const turnPath=[[81,827],[182,792],[272,831],[359,790],[451,824],[539,778],[625,746],[662,645],[617,557],[670,466],[699,375],[800,344],[886,386],[979,335],[1067,380],[1164,336],[1254,381],[1346,335],[1443,376],[1540,332],[1633,370]]
const valleyPath=[[55,721],[143,672],[233,720],[321,672],[408,718],[500,671],[589,716],[681,675],[766,721],[855,675],[943,720],[1034,675],[1122,720],[1215,673],[1306,712],[1395,659],[1435,572],[1394,483],[1435,392],[1388,299],[1436,210],[1393,118],[1431,28]]
const slotXY=()=>step0===1?turnPath[8+placed]:valleyPath[8+placed]
function festivalFoot(x,y,angle,size,marked=-1){
 g.save();g.translate(x,y);g.rotate(angle)
 g.scale(size,size);g.translate(0,3)
 g.fillStyle='#713e00';oval(0,7,66,77,'#7a3816a8')
 foot0(0,0,0,1,marked);g.restore()
}
function laneTrail(done){
 // Two staggered tracks shrinking towards the bend, never cover the grass.
 const strip=[[441,883,.65],[659,863,.60],[504,786,.51],[711,773,.5],[579,711,.44],[745,700,.41],[627,651,.35],[787,645,.34],[698,608,.29],[815,601,.27],[753,572,.215],[845,568,.21],[788,547,.16],[854,544,.15]]
 g.save();g.scale(1,.79)
 strip.forEach(([x,y,s],i)=>festivalFoot(x,y/.79,i<9?.26:.58,s));g.restore()
}
function sideTrail(){
 let pts=[[186,897,.57],[394,861,.53],[280,804,.46],[442,778,.423],[371,722,.35],[475,688,.34],[424,645,.29],[510,610,.27],[472,579,.23],[534,557,.197],[497,527,.16],[539,506,.16],[527,480,.12],[550,459,.11]]
 g.save();g.scale(1,.74);pts.forEach(([x,y,s],i)=>festivalFoot(x,y/.74,i<10?.29:.15,s));g.restore()
}
function stepTrail(){
 g.save();g.scale(1,.58)
 for(let j=0;j<6;j++)for(let k=0;k<2;k++){
  let y=[914,782,657,541,432,350][j]-k*17,x=1165+j*21+k*(330-30*j)
  if(!k&&j===1&&['last0','still0'].includes(scene))continue
  festivalFoot(x,y/.58,k?.13:-.07,.58-j*.056)
 }
 g.restore()
}
function puddleTrail(){
 g.save();g.scale(1,.61)
 for(let [x,y,k] of [[1476,524,.4],[1566,481,.34],[1510,425,.28],[1595,392,.29],[1512,344,.24],[1564,307,.2],[1506,271,.19],[1553,244,.16]])festivalFoot(x,y/.61,-.15,k)
 festivalFoot(1533,637/.61,3.15,.68,hasMark()?growth.mark0:-1);g.restore()
}
let trailBackground=[]
function makeFestivalLane(bridge){
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;let d=cv.getContext('2d')
 const sq=(x,y,w,h,c,r=0)=>{d.fillStyle=c;d.beginPath();d.roundRect(x,y,w,h,r);d.fill()}
 const dot=(x,y,r,c)=>{d.fillStyle=c;d.beginPath();d.arc(x,y,r,0,TAU);d.fill()}
 const road=(p,w,c)=>{d.strokeStyle=c;d.lineWidth=w;d.beginPath();for(let [x,y] of p)d.lineTo(x,y);d.stroke()}
 let seed=6329,rand=()=>((seed=seed*16807%2147483647)/2147483647)
 let base=d.createLinearGradient(0,0,W,H);base.addColorStop(0,'#295e4e');base.addColorStop(.7,'#87ac57');base.addColorStop(1,'#efbd59');sq(0,0,W,H,base)
 for(let i=0;i<3500;i++)dot(rand()*W,rand()*H,rand()*5+1,i%2?'#fff18930':'#092f2731')
 for(let i=0;i<60;i++){
   let x=rand()*W,y=rand()*H,r=rand()*38+47
   dot(x+10,y+25,r*1.1,'#244e40a6')
   for(let a=0;a<9;a++){
    let X=x+Math.cos(a*2)*r*.72,Y=y+Math.sin(a*2)*r*.72,R=r*.62
    dot(X,Y,R,'#20594c');dot(X-4,Y-6,R*.95,a%3?'#35775a':'#529055');dot(X-10,Y-12,R*.8,a%3?'#659d54':'#88af55')
    for(let k=0;k<6;k++)dot(X-R*.65+rand()*R,Y-R*.68+rand()*R*.74,rand()*6+2,'#d9dc6b85')
   }
 }
 let river=bridge?[[984,-100],[970,550],[980,1000]]:[[-66,501],[318,501],[349,469],[349,-100]]
 d.lineJoin='round';d.lineCap='round'
 for(let [w,c] of [[304,'#1b5545'],[285,'#94aa78'],[262,'#116c77'],[238,'#2b9697'],[193,'#43b6b0']])road(river,w,c)
 for(let i=0;i<180;i++){
  let y=rand()*H,x=(bridge?970:349)+rand()*189-95
  if(!bridge&&y>474){x=rand()*341;y=rand()*173+414}
  sq(x,y,rand()*22+5,rand()*41+6,'#92f7cf48',8)
 }
 let p=bridge?[[-100,697],[1340,697],[1410,630],[1410,-200]]:[[-80,810],[496,810],[641,751],[641,388],[712,358],[1800,358]]
 for(let [w,c] of [[334,'#1f393763'],[309,'#6d6851'],[294,'#f1d7a0'],[266,'#a19374'],[241,'#867c6c'],[228,'#615e5c']])road(p,w,c)
 for(let i=0;i<1700;i++){let x=rand()*W,y=rand()*H;dot(x,y,rand()*3+1,'#f9eabc30')}
 if(!bridge){
 sq(922,434,25,178,'#493527',6);sq(925,435,13,171,'#9c8864',4)
 sq(884,462,101,13,'#443c34',4);sq(908,506,53,48,'#e2d5ae',4);sq(915,515,39,8,'#69634e',2)
 }
 if(bridge){
  for(let i=0;i<10;i++){
    sq(798+36*i,553,34,283,i%2?'#a0643d':'#a97344',4)
    sq(801+36*i,579,5,226,'#efb86b9e',4)
  }
  for(let y of [552,837]){
   sq(762,y-14,427,32,'#742b21',12);sq(762,y-15,427,12,'#ee8253',6)
   for(let x of [794,976,1153]){dot(x,y,24,'#532d28');dot(x-2,y-4,20,'#df6841');dot(x-4,y-7,12,'#ffcb69')}
  }
 }
 return cv
}
function trailLabel(s,x,y,w,h=101,col='#fff3c0',size=53){
 box(x-w/2+5,y-h/2+10,w,h,'#14212480',22)
 box(x-w/2,y-h/2,w,h,'#072c39f5',22,'#fbd485')
 battleText(s,x,y+size*.35,Math.min(size,(w-35)/s.length),col)
}
function insetVillage(i,x,y,w,h){
 g.save();g.beginPath();g.roundRect(x,y,w,h,25);g.clip()
 if(!i)g.drawImage(culture,x,y,w,h);else g.drawImage(day0,6+i%2*1672,6+Math.floor(i/2)*942,1658,928,x,y,w,h)
 g.restore();g.lineWidth=6;g.strokeStyle='#ffe7b4';g.stroke()
}
function routeScene(){
 const intro=scene==='startTrail',bridge=scene==='valleyGap'||scene==='valleyDone',finished=intro||['valleyDone','curveDone','drumLane','steps0'].includes(scene)
 const path=bridge?valleyPath:turnPath,hole=8+Math.min(4,placed)
 let bgIndex=bridge?1:0
 if(!trailBackground[bgIndex])trailBackground[bgIndex]=makeFestivalLane(bridge)
 g.drawImage(trailBackground[bgIndex],0,0)
 for(let i=0;i<12;i++){
  let x=(bridge?939:300)+(i*47)%112,y=(i*101+t*48)%(bridge?514:475)
  line(x,y,x+4,y+24,'#c4ffde93',5)
 }
 let [gx,gy]=path[hole]
 for(let j=0;j<path.length;j++){
  let [x,y]=path[j],a=bridge?(j<15?1.57:0):(j<6?1.57:j<10?.05:1.57)
  if(!finished&&j>=hole&&j<13){oval(x,y,23,23,'#f6f3db46','#ffffffa6',3);continue}
  g.save();g.translate(x,y)
  if(placed&&j===7+placed&&!intro){
   let q=reduced?1:beat0(t-stampTime,0,.36)
   g.translate(0,-65*(1-q));glow(0,0,110,'#ffc533');g.scale(1.5-.5*q,1.5-.5*q)
  }
  if(j%2)g.rotate(.075);else g.rotate(-.075)
  festivalFoot(0,0,a,.352);g.restore()
 }
 if(!finished&&phase==='paste0'){
  const r=reduced?57:56+5*Math.sin(5*t)
  glow(gx,gy,112,'#ffe57aad');g.save();g.setLineDash([18,10]);oval(gx,gy,r,r,'#152c3689','#fffed8',9);g.restore()
  battleText('＋',gx,gy+23,67,'#fff')
  if(!intro){let px=bridge?gx:gx+20;let y=gy-145;line(px,y+12,gx,gy-67,'#fff6d9',7);trailLabel('ここに１枚',px,y,357,94,'#fff1ac',51)}
 }
 if(!bridge){
  insetVillage(0,31,33,422,239);trailLabel('片柳小学校',245,282,384,95)
  insetVillage(2,1222,490,416,234);trailLabel('薬師堂',1425,732,323,93)
  trailLabel(intro?'夏祭りの道しるべ':scene==='steps0'?'薬師堂に到着！':'東の水路',1264,102,614,109,'#fff0ba',59)
  if(intro)trailLabel('足あとをたどろう',1207,214,538,80,'#b4f8ed',47)
  else trailLabel('薬師堂へ →',1411,214,412,80,'#fff6c6',46)
  if(scene==='turnRoad'||scene==='curveDone'){
   drawHead(g,1,false,56,354,266);oval(189,487,133,133,null,'#fff7bd',7)
   trailLabel('道案内',193,628,267,76,'#fff5c8',43)
  }
  if(scene==='drumLane'){
   drawHead(g,3,false,76,344,268);oval(210,478,134,134,null,'#fff7bd',7)
   trailLabel('太鼓の合図',210,625,356,82)
  }
  if(scene==='steps0'){drawHead(g,2,false,66,349,271);oval(202,485,134,134,null,'#ffe99b',8);trailLabel('見守り',201,625,278,82)}
  if(intro||scene==='curveDone'||scene==='drumLane'||scene==='steps0'){
   const q=intro?.06:scene==='curveDone'&&!reduced?beat0(t-stampTime,.29,2.55):1
   const k=6+q*11,u=Math.floor(k),v=k-u,p=path[u],p2=path[u+1]
   let x=p[0]+(p2[0]-p[0])*v+50,y=p[1]+(p2[1]-p[1])*v+18
   if(intro){x=352;y=826}
   local9(1,x,y-6*Math.abs(Math.sin(42*q)),207)
  }
 }else{
  trailLabel('谷の湧き水',340,113,547,115,'#fff4c6',68);trailLabel('↑ 薬師堂へ',1017,114,397,98)
  drawHead(g,4,false,106,234,259);oval(235,363,129,129,null,'#fff4bc',7);trailLabel('連絡担当',234,513,324,88)
  if(finished){let q=reduced?1:beat0(t-stampTime,.2,2.4);local9(1,406+846*q,648-Math.abs(Math.sin(q*28))*10,202);trailLabel('つながった！',714,315,450)}
 }
}

const key='mikura.festival.story.2'+(new URLSearchParams(location.search).get('preview')==='34'?'.preview34':''), sound=$('chorus')
let audioCtx=null, saved=null, inStory=false, growth={},who=-1,placed=0,beats=0,saveOK=true
try{saved=JSON.parse(localStorage.getItem(key))}catch{saveOK=false}
const goalNames=['片柳小学校','東の水路','谷の湧き水','薬師堂へ','会長と話す','水たまりの謎','金色のカエル','第０章クリア']
function checkpoint(){
 saved=JSON.parse(JSON.stringify({name,row,growth}))
 try{localStorage.setItem(key,JSON.stringify(saved))}catch{saveOK=false}
}
function save0(n){growth.stop0=n;checkpoint()}
function setGoal(title){$('quest').hidden=!title;text('quest',title)}
function set(mode,view,title=zeroTitle){
 if(phase==='openingShow'&&mode!=='openingShow')stopFilm()
 $('panel').className='';$('speaker').className='';phase=mode;scene=view;text('chapter',title);text('status','');setGoal('')
}
function learn(l){if(!Number.isInteger(l.page))return;let bit=1<<l.page;if(!(growth.met&bit)||l.magic&&!(growth.awoken&bit)){latestPage=l.page;growth.met|=bit;if(l.magic)growth.awoken|=bit;checkpoint()}}
function talk(list,done){
 phase='talk';lines=list;lineNo=0;after=done;showLine()
}
function showLine(){
 const l=lines[lineNo], [actor,words,button,pic,focus]=l
 if(pic)scene=pic
 if(Number.isInteger(focus))who=focus
 learn(l);lineTime=t
 $('speaker').className=actor===frogVoice||(!chapter&&actor===name)?'me':actor==='ミナモ'?'water':'';if(chapter&&actor==='小さな太鼓'){drumSound(true);setTimeout(()=>{if(phase==='talk'&&lines[lineNo]?.[0]===actor)drumSound(true)},320)}
 const acts=[[button||'次へ  ›',next,'hot']]
 if(l.group)acts.push(['紹介をとばす',()=>skipTalk(1),'aid'])
 if(lines.length-lineNo>1)acts.push(['スキップ',()=>skipTalk(0),'alt'])
 panel(actor===frogVoice?name:actor,words.replaceAll('|',''),acts,l.page!=null?'仲間図鑑に登録　・　'+(l.magic?folios[l.page][1]:nick[l.page]):'画面タップでも次へ　　'+(lineNo+1)+' / '+lines.length)
}
function next(){if(phase!=='talk')return;if(++lineNo<lines.length)showLine();else after()}
function curtain0(){
 chapter=0;direct=false;fight=null;inStory=false;set('home0','school0','第０章　〜　第１章')
 let acts=[['第０章から',pick,'hot'],['第１章から',startAtOne,'alt']]
 if(saved)acts.unshift([saved.growth.episode===16?'章末の記録':'つづきから',resume,'hot'])
 panel('第０章「いつもの御蔵」／ 第１章「水鏡の声」','夏祭りの前日。黄色い足あとをたどった先には、もうひとつの御蔵が待っていた。'+(saved?'\n記録　'+saved.name+'  ·  '+(episodes[saved.growth.episode]||goalNames[saved.growth.stop0]):''),acts,saveOK?'音は右上で切り替えられます。進み具合は場面ごとに自動保存。':'このブラウザでは、画面を閉じると記録が消えます。')
}
function pick(){
 set('pick','select',direct?oneTitle:zeroTitle)
 panel('主人公を選ぼう','あなたは、どちらの子で冒険する？',[['女の子で出発',()=>start(0),'hot'],['男の子で出発',()=>start(1),'hot'],['戻る',curtain0]],saved?'出発すると前の記録を更新します。図鑑は引き継ぎます。':'名前を空欄にすると、ヒナかソラになるよ。')
 $('nm').value='';$('namebox').hidden=false
}
function start(i){
 row=i;name=$('nm').value.trim()||(row?'ソラ':'ヒナ')
 inStory=true;growth={met:saved?.growth.met||0,clues0:0,awoken:saved?.growth.awoken||0};placed=0;step0=0;if(direct)prepareOne();else intro()
}
function resume(){
 inStory=true;({name,row,growth}=JSON.parse(JSON.stringify(saved)));placed=0
 let n=growth.stop0
 if(Number.isInteger(growth.episode))runOne(growth.episode)
 else if(n===0)intro()
 else if(n<4)map0(n)
 else if(n===4)chair()
 else if(n===5&&growth.clues0!==7)investigate0()
 else if(n===7)initOne()
 else beforeOP()
}
function intro(){
 save0(0);set('talk','school0');setGoal('夏祭りの前日　｜　片柳小学校')
 talk([
 ['女の子','あっ、'+name+'！　ちょっと、こっち持って！'],
 [name,'うわ、重っ！　この箱、どこまで運ぶの？'],
 ['女の子','片柳公民館！　明日、お祭りで使うんだって。'],
 ['班長','そっちは私が持つよ。文化部長さんが、猫の手も借りたいってさ。'],
 [name,'猫の手でよければ、貸しまーす！'],
 ...series(11,meetLine(11),['文化部長','おっ、頼もしい猫の手だ！　じゃあ、さっそくお願いしようかな。']),
 ['文化部長','校門の前、見てみて。道路に黄色い足あとが並んでるでしょ？','','startTrail'],
 [name,'うん。あっちの角を曲がって……まだ続いてる！'],
 ['文化部長','明日、初めて来る子も、これをたどれば薬師堂のお祭りに着けるんだ。'],
 ['文化部長','ずいぶん貼れたけど、まだ足りないって連絡が来てね。追加で百枚、持っていってくれる？','','school0'],
 [name,'ひゃ、百枚！？　これ全部、'+(row?'ぼく':'わたし')+'が貼るの！？'],
 ['文化部長','ははっ、みんなで貼るんだよ。途中でちょっとだけ手伝ってくれるかい？'],
 [name,'……猫の手、貸すって言わなきゃよかったかな。','行き先を聞く']
 ],schoolTeam)
}
function schoolTeam(){
 setGoal('足あとシールを届けよう　｜　手元に１００枚')
 talk([
 ['総務部長','行き先なら、この地図に書いてあるよ。','','school0'],
 [name,'えーっと……学校はどこ？'],
 ['総務部長','あっ、ごめん！　そっちからだと逆さまだね。'],
 ...series(5,meetLine(5)),
 [name,'東の水路、谷の湧き水、最後が薬師堂。よし、覚えた！','','school0'],
 ...series(0,meetLine(0),[name,'えっ、机を二つも！？　一人で大丈夫？'],[ordinary[0],'うん。……あ、そこの子！　机に乗ったまま行くのは、なしね！']),
 ...series(6,meetLine(6),[name,'そういえば、広報部長さんって、いつも写真に写ってないよね。'],['広報部長','そうなの。毎年ちゃんといるのにねえ。'],[name,'じゃ、今度は'+(row?'ぼく':'わたし')+'が撮ってあげる！'],['広報部長','ほんと？　約束ね。']),
 ['理事','東の水路の角で、道案内の副会長さんが待ってるよ。まずそこへお願い！','地図を開く','startTrail']
 ],()=>map0(1))
}
const orders=['','右に曲がるところで、道案内の副会長さんに合流しよう。','残り９５枚を、谷の湧き水で待っているみんなに届けよう。','道しるべがつながったよ。薬師堂の会長さんに報告して、残り１枚を渡そう。']
function map0(k){
 step0=k;walk0=0;placed=0;save0(k);set('map0','route0');setGoal(places0[k-1]+'　→　'+places0[k])
 panel('次の行き先　・　'+places0[k],orders[k],[[places0[k]+'へ行く',depart,'hot']],'黄色い足あとをたどって進もう。')
}
function depart(){phase='move0';panel(places0[step0]+'へ','足あとをたどっています……',[['到着する',arrive,'hot']])}
function arrive(){
 if(phase!=='move0')return
 walk0=1
 if(step0===1){
  set('talk','turnRoad');setGoal('東の水路　｜　右へ曲がる目印をつけよう')
  talk([['女の子','あれ？　こっちでいいの？　このまま、まっすぐ？'],
  [name,'あっ、そこで右だよ！'],
  ...series(1,meetLine(1,false,'vice0','シールを持ってきてくれたのね！　私、道案内を担当してる副会長です。'),[ordinary[1],greetings[1],'','dayCard',1],[ordinary[1],'私はね、小さい子と同じ高さで、道を見るようにしてるの。']),
  [ordinary[1],'この角の手前から、曲がった先の電柱まで。５枚、つなげてくれる？','５枚貼る','turnRoad']],pastePanel)
 }else if(step0===2){
  set('talk','valleyGap');setGoal('谷の湧き水　｜　みんなにシールを配ろう')
  talk([['班長','待ってたよ！　太鼓の合図、聞こえたよ。'],
  [name,'シール、９５枚持ってきました！'],
  ...series(4,meetLine(4),[ordinary[4],'薬師堂から伝言です。「最後の一枚が余ったら、わしに持ってきてくれ」だって！'],
  [name,'わざわざ走ってきたの？　電話すればいいんじゃないの？'],[ordinary[4],'……走るのが好きなの！']),
  ['理事','公民館から来る道にも貼るから、ほかの班で合わせて８９枚もらうよ。','','valleyGap'],
  [name,'残りは６枚。ここも、橋のところで足あとが切れてるね。'],
  ['班長','橋の上に５枚お願い。最後の１枚は、会長さんに届けてね。','橋に貼る']],pastePanel)
 }else{
  set('talk','steps0');setGoal('薬師堂の手前　｜　最後のひとり')
  talk([['女の子','待ってーっ！　靴のひも、ほどけちゃった。'],
   [ordinary[2],'ゆっくりでいいぞ。ここで待ってるから。'],
   [name,'あれっ。もしかして、あなたも副会長さん？'],
   ...series(2,meetLine(2,false,'dayCard','ああ。これで５人全員に会えたかな。俺は見守り担当だ。'),[name,'見守りって……見てるだけ？'],[ordinary[2],greetings[2]],[name,'……かっこいいね。'],[ordinary[2],'だろ？'],[name,'自分で言わなければね。']),
   ['女の子','結べた！　副会長さん、いっしょに公民館まで帰ろ！','','steps0'],
   [ordinary[2],'おう！　'+name+'、会長さんなら石段の上だ。帰りは会長さんと一緒にな。','石段を上がる']],chair)
 }
}
function pastePanel(){
 set('paste0',step0===1?'turnRoad':'valleyGap');let left=(step0===1?100:6)-placed
 setGoal(places0[step0]+'　｜　貼った数 '+placed+' / 5　・　手元に '+left+' 枚')
 panel(step0===1?ordinary[1]:'班長',step0===1?'光っている「＋」に、黄色い足あとを貼ってね。右の道へつなげよう。':'橋の向こうまで、足あとをつなげよう。',[['１枚貼る',paste,'hot']],'絵の中の「＋」を押しても貼れるよ。')
}
function paste(){
 if(phase!=='paste0')return
 placed++;stampTime=t;drumSound(true,true)
 if(placed<5)return pastePanel()
 set('talk',step0===1?'curveDone':'valleyDone')
 if(step0===1){
 setGoal('東の水路　｜　５枚貼れた！　残り９５枚')
 talk([['女の子','あ、こっちだ！　右に曲がって……ほら、続きがあった！'],
 [ordinary[1],'ありがとう。残りは谷の湧き水へお願いね。あ、太鼓の音がする。'],
 ...series(3,meetLine(3,false,'dayCard','私、太鼓担当の副会長。谷のみんなに、シールが今から届くよって知らせたいの。')),
 [ordinary[3],'二回たたくと、向こうも二回、手をたたいて返事してくれるの。やってみる？','やってみる！','drum']],()=>{beats=0;drumPanel()})
 }else{
 setGoal('谷の湧き水　｜　５枚貼れた！　残り１枚')
 talk([['女の子','やった！　橋の向こうの足あとにつながったよ！'],
 [name,'残ったのは、ちょうど１枚。'],
 [ordinary[4],'これで学校から薬師堂まで迷わず行けるよ。会長さんにも知らせてあげて！','薬師堂の場所を見る']],()=>map0(3))
 }
}
function drumPanel(){
 set('drum','drum');setGoal('谷へ合図を送ろう　｜　'+beats+' / 2')
 panel(ordinary[3],beats?'ドン！　もう一回！':'この太鼓を２回、ドン、ドン！　いくよ。',[['太鼓をたたく',strike,'hot']],'太鼓の絵を押しても鳴らせるよ。')
}
function strike(){
 if(phase!=='drum')return
 beats++;stampTime=t;drumSound(true)
 if(beats<2)return drumPanel()
 setGoal('谷の方から、小さな返事')
 talk([[name,'……聞こえないよ？'],[ordinary[3],'しっ。水の音の、その向こう。'],['谷の子どもたち','……パン、パン！'],[name,'あっ、聞こえた！'],[ordinary[3],'ねっ。みんな待ってる。さあ、谷の湧き水へ！','地図を見る']],()=>map0(2))
}
function chair(){
 save0(4);set('talk','chair0');setGoal('薬師堂　｜　会長さんに報告しよう')
 talk([
 ['会長','……二百三十五、二百三十六。……やっぱり、ひとつ足りん。'],
 [name,'会長さーん！　何、数えてるの？'],
 ['会長','おお、'+name+'か。星を、ちょっとな。'],
 [name,'まだ明るいよ？　……あ、そうだ！　学校からここまで、足あと、全部つながったよ！'],
 ['会長','そうか、そうか。ごくろうさん。'],
 [name,'はい、これ。残った１枚。……もう、お堂の明かりつけるの？'],
 ['会長','おまえさん、夕方、家に帰るとき、自分の家の明かりが見えるとどう思う？'],
 [name,'あ、誰かいる。……って、ちょっとほっとする。'],
 ['会長','うん。じゃから、暗くなる前につけとくんじゃ。'],
 [name,'……会長さん、その木箱は？　「次の方へ」って書いてある。','','blueBox'],
 ['会長','昔、わしが預かったものじゃ。'],
 [name,'きれいな青い石。……半分に割れちゃってるの？'],
 ['会長','もう半分は、ある子が持っとる。あの子が帰ってきたら……。'],
 [name,'……誰か、待ってるの？','','chair0'],
 ['会長','……そうじゃ。さっきの一枚、ちょいと貸してくれるか。'],
 ['会長','学校から来た子は、足あとをたどればここに着く。さて、お祭りが終わったら？'],
 [name,'帰る。……あっ。足あと、全部こっち向きだ。'],
 meetLine(13,false,'chair0'),
 [name,'じゃあ、この１枚だけ、学校の方に向けて貼ろう！'],
 ['会長','そうしよう。ほかのと見分けがつくように、おまえさんの印をつけておくれ。','印を選ぶ']
 ],chooseMark)
}
function chooseMark(){
 set('mark','paper0');setGoal('最後の１枚　｜　帰り道の目印')
 panel(name,'どの印なら、明日もすぐに見つけられるかな？',stamp0.map((v,i)=>[v,()=>sign(i),'hot']))
}
function sign(i){
 growth.mark0=i;drumSound(true,true);set('sign','signed0');setGoal('帰り道の目印　｜　'+stamp0[i])
 panel('会長','そこの水たまりの手前がいい。ここから、学校へ帰る一歩目じゃ。',[['学校の方に向けて貼る',placeLast,'hot'],['選び直す',chooseMark]])
}
function placeLast(){
 if(phase!=='sign')return
 drumSound(true,true);stampTime=t;set('talk','last0');setGoal('薬師堂の石段　｜　手元のシールは０枚')
 talk([[name,'できた！　'+stamp0[growth.mark0]+'の足あと。これなら、帰るときもわかるね。'],
 ['会長','……これで、帰ってこられる。'],
 [name,'えっ？　誰が？'],
 [name,'……あれ、端っこが浮いてる。今、ちゃんと押さえたのに。'],
 ['会長','待て。……聞こえるか？','','still0'],
 [name,'何も。……あ、さっきまであんなに鳴いてたカエルが……。'],
 [name,'それに、時計の音も、しない。','まわりを調べる']],investigate0)
}
function beforeOP(){
 save0(6);set('talk','reach0');setGoal('薬師堂　｜　午後５時１７分')
 talk([['小さな声','……助けて。'],
 [name,'会長さん、今の、聞こえた？'],
 ['金色のカエル','ずっと、ひとりで待ってる子がいるの。'],
 [name,'え……今、しゃべったの、きみ？'],
 ['会長','その額の星……！　おまえ、戻ってきたのか！'],
 ['金色のカエル','あっ……！'],
 [name,'危ない！　水たまりに引っ張られてる！'],
 ['会長','いかん、手を出すんじゃない！'],
 [name,'だって、このままじゃ……！','カエルに手を伸ばす']],()=>enterDive())
}
function beginOP0(){autoStory=true;opBegin(playing)}
function soundtrack(){
 if(phase==='openingShow')return useFilm||opFreeze?-1:22
 if(scene==='dayCard'||scene==='awakenCard')return tuneFor(who)
 if(scene==='steel'||scene==='unknown')return 18
 if(scene==='pose'||scene==='five')return 14
 if(scene==='iceMagic'||scene==='ice')return 11
 if(scene==='arena'&&fight)return ['lost','won'].includes(fight.state)?2:fight.index===2?3:1
 if(scene==='cleared'||scene==='ending')return 2
 if(scene==='alone'||scene==='groundEcho')return 23
 if(phase==='portal0'||['still0','inspect0','reach0','sky0','watch0','drum'].includes(scene))return -1
 if(['chair0','last0','blueBox','signed0','paper0','lane0'].includes(scene))return 23
 return 0
}
function baseRender(){
 g.save()
 if(chapter===1)onePic()
 else if(phase==='openingShow'){
  if(!useFilm){
   let k=Math.floor(opAge/6.5),z=1+(opAge%6.5)*.012
   g.drawImage([opPond,opFlight,pond,keep8,pose5,opFlight,cover,titleSky][Math.min(7,k)],W*(1-z)/2,H*(1-z)/2,W*z,H*z)
   air();cap9(opFreeze?'一時停止':k===7?'異世界みくら冒険記':'天翔ける御蔵')
  }
 }else if(scene==='end'){
  keyArt(become,3);air();cap9('第０章　いつもの御蔵　　完')
 }else if(scene==='select'){
  tile0(0);g.fillStyle='#041f33ad';g.fillRect(0,0,W,H)
  for(let j=0;j<2;j++){
   const x=451+j*770
   oval(x,432,306,306,j?'#166578cf':'#994730bb','#ffe29e',6)
   g.drawImage(hero,384*(reduced?0:Math.floor(t*5)%4),512*j,384,509,x-212,128,424,562)
   trailLabel(j?'ソラ':'ヒナ',x,791,327,110,'#ffefb1',67)
  }
 }else if(scene==='dayCard')paintPage(g,who,false,reduced?3:t-lineTime,W,H,false)
 else if(scene==='drum'){
  tile0(0);g.fillStyle='#081c31aa';g.fillRect(0,0,W,H)
  drawHead(g,3,false,87,184,383);trailLabel('太鼓の合図',280,663,420)
  const X=955,Y=453,r=330+(reduced||beats===0?0:Math.max(0,1-(t-stampTime)*4)*28)
  oval(X,Y+48,r+32,r+32,'#7b291c','#371c16',12);oval(X,Y,r+24,r+24,'#b04c29','#ffc478',10);oval(X,Y,r,r,'#ffe1ae','#592e22',10)
  for(let i=0;i<32;i++)oval(X+(r-23)*Math.cos(i*TAU/32),Y+(r-23)*Math.sin(i*TAU/32),9,9,'#64371a')
  battleText(beats===0?'祭':beats===1?'ドン！':'ドン ドン！',X,Y+44,beats===0?242:92,'#ffbc5a')
  for(let i=0;i<2;i++)oval(X-53+106*i,871,28,28,i<beats?'#ffc12e':'#223036','#fff5cf',5)
  if(beats===2&&lineNo>=2)trailLabel('パン、パン！',1390,130,476,117)
 }else if(['startTrail','turnRoad','curveDone','steps0','valleyGap','valleyDone'].includes(scene))routeScene()
 else if(!extraScene())render0()
 g.restore()
}
function baseStep(dt){
 if(gal.open||$('journal').open||document.hidden)return
 t+=dt
 if(phase==='portal0')tickDive(dt)
 if(phase==='duel')duelTick(dt)
 if(phase==='move0'){walk0+=dt*(reduced?3:.56);if(walk0>=1)arrive()}
 if(phase==='openingShow')opStep(dt)
 scoreAuto(dt)
}
function frame(now){
 let dt=Math.min(.1,Math.max(0,(now-then)/1000))
 then=now;step(dt);if(!gal.open&&!$('journal').open)render()
 requestAnimationFrame(frame)
}
c.onclick=e=>{
 let r=c.getBoundingClientRect(),X=(e.clientX-r.left)/r.width*W,Y=(e.clientY-r.top)/r.height*H
 if(phase==='duel')block()
 else if(phase==='chooseOne')$('buttons').children[Math.min(2,Math.floor(X*3/W))].click()
 else if(phase==='talk')next()
 else if(phase==='paste0'){let [x,y]=slotXY();if(Math.hypot(X-x,Y-y)<137)paste()}
 else if(phase==='look0'){let i=hits0.findIndex(([x,y])=>Math.hypot(X-x,Y-y)<174);if(i>=0)inspect0(i)}
 else if(phase==='pick')start(X<836?0:1)
 else if(phase==='sign')placeLast()
 else if(phase==='mark')sign(Math.min(2,Math.floor(X*3/W)))
 else if(phase==='map0')depart()
 else if(phase==='drum')strike()
 else if(phase==='portal0')pauseDive()
 else if(phase==='openingShow')opToggle()
}
let bookPause=false
$('book').onclick=()=>{
 bookPause=phase==='openingShow'&&!opFreeze
 if(bookPause)opToggle()
 const z=saved?.growth
 text('subject',$('quest').textContent||(chapter?oneTitle:zeroTitle))
 text('log','片柳小学校 → 東の水路 → 谷の湧き水 → 薬師堂\n\n明日は夏祭り。初めて来る子も迷わず薬師堂まで歩けるように、みんなで黄色い足あとを貼ろう。'+(z?.stop0>=5?'\n最後の１枚は「'+stamp0[z.mark0]+'」。学校に帰る向きに貼った。':''))
 if(chapter){
 const st=stats()
 text('log','第１章　'+episodes[growth.episode]+'　｜　'+name+'　Lv.'+growth.level+'\n水門 '+growth.open+' / 3　・　最大体力 '+st.max+'　・　攻撃 '+(20+st.power)+'　・　きずな '+growth.bond+'\n\n'+(growth.episode<3?'水鏡で会長さんを探そう。':'池 → 一の田 → 二の田 → 三の田 → 池\n三つの田に水を戻して、薬師堂の会長さんを助けよう。')+'\n\n攻撃で魔力をため、吸い取りで体力を回復。白い玉が金色の帯に入ったら「かわす」で反撃！　早めに押すと守れるよ。')
 }
 $('pace').hidden=!chapter
 $('pace').textContent='ゆっくりモード　'+(slowMode?'オン':'オフ')
 $('pace').onclick=()=>{growth.slow=slowMode=!slowMode;checkpoint();$('pace').textContent='ゆっくりモード　'+(slowMode?'オン':'オフ')}
 text('access',saveOK?(z?'自動保存　'+saved.name+' ／ '+(episodes[z.episode]||goalNames[z.stop0])+'　（場面の先頭から再開）':'場面ごとに、このブラウザに記録します。'):'このブラウザでは保存できません。')
 $('journal').showModal()
}
$('routeTab').hidden=true
$('teamTab').onclick=()=>{$('journal').close();openGallery()}
$('journal').onclose=()=>{if(bookPause&&opFreeze&&phase==='openingShow'){if(gal.open)restoreFilm=true;else opToggle()}bookPause=false}
$('close').onclick=()=>$('journal').close()
$('menu').onclick=()=>{bookPause=false;$('journal').close();curtain0()}
document.addEventListener('keydown',e=>{
 if(e.repeat||gal.open||$('journal').open||e.target.tagName==='INPUT'||e.target.tagName==='BUTTON')return
 if(['Enter',' ','ArrowRight'].includes(e.key)){e.preventDefault();if(phase==='duel')block();else if(phase==='talk')next();else if(['map0','paste0','drum','portal0','openingShow'].includes(phase))$('buttons').firstChild.click()}
})

function extraScene(){
 if(scene==='blueBox'){
  tile0(2);box(824,284,727,540,'#69381b',30,'#ffcd87');box(853,315,668,372,'#1e2236',26,'#f8c990')
  glow(1188,482,191,'#00eeff');g.save();g.translate(1191,487);g.rotate(.67);g.fillStyle='#4addff';g.beginPath();g.arc(0,0,122,0,Math.PI);g.fill();g.restore();spark(1127,531,42);battleText('次の方へ',1188,781,63,'#ffde91');air();return true
 }
}
function friendArt(i,clear){
 let spec=(i<3?marshEnemies:encounters)[i%3],bg=i<3?pond:canal
 g.drawImage(bg,0,0,W,H);weather.water(bg)
 if(!clear){g.fillStyle='#1d0d4250';g.fillRect(0,0,W,H)}
 let [u,v,w,h]=spec.art
 function monster(x,y,H){g.drawImage(i<3?monsters:foes,u,v,w,h,x-H*w/h/2,y-H,H*w/h,H)}
 let z=Math.sin(3*t)*10
 ripple(1156,749,324);monster(1156,742+z,i%3===2?534:424)
 if(!clear)for(let j=0;j<12;j++){
  let ang=t*.92+j*2.4
  glow(1150+263*Math.cos(ang),471+194*Math.sin(ang*2),153,'#ae60efab')
 }
 else{air();for(let j=0;j<10;j++){spark(857+j*66,395+128*Math.sin(t+j*13),17)}}
 if(i===0){monster(clear?819:1497,757-z,124);monster(clear?962:1540,823+z,119)}
 if(i===1&&clear){glow(1143,575,250,'#ffeb63');buddy(0,790,790,270)}
 if(i===2)for(let j=0;j<6;j++){let x=733+j*86;line(x,864,x-12,799,'#53b252',10);line(x,850,x+22,811,'#c0ec54',14);if(j===1){line(x,859,x,732,'#ffeaa5',9);box(x,730,88,50,'#d04b3d',5,'#fff')}}
 if(i<3){pad(396,803,1.91,false,false,.5);sprite(2,396,790,289)}
 if(phase!=='talk'||![frogVoice,'ミナモ'].includes(lines[lineNo][0])){box(47,49,899,115,'#051831d9',25,clear?'#ffc372':'#acd6e8');battleText((clear?'救出　◆　':'')+spec.name,496,129,55,clear?'#ffd676':'#fff5e0')}
}
function firstSky(){
 g.drawImage(skyReveal,0,0,W,H)
 if(!reduced){
  for(let j=0;j<26;j++){
   let px=860+j*71%650,py=691+j*103%223
   g.save();g.globalAlpha=.22+.22*Math.cos(t*3+j)
   line(px,py+3*Math.sin(t*3+j),px+25+j%9*4,py+3*Math.sin(t*3+j),'#fffbd5',3);g.restore()
  }
  g.save()
  for(let i=0;i<3;i++){
   g.globalAlpha=.32
   g.drawImage(vapor2,803+i*326+82*Math.sin(t*.18+i),410+28*i,398,61)
  }
  g.restore();air()
  for(let [x,y] of [[1352,47],[1188,182],[1494,184]]){let r=(1+Math.sin(t*2+x))*13;glow(x,y,4*r,'#fff096');spark(x,y,r)}
 }
}
function cast(x,y,p,h){
let power=Math.sin(Math.PI*p);if(power<=0)return;
g.save();g.globalAlpha=power;glow(x,y-h*.54,h*.66,'#36dfe0');
for(let n=0;n<4;n++){let q=(p*1.5+n*.25)%1;oval(x,y-h*q,h*(.28+.10*Math.sin(q*3)),h*.087,null,n%2?'#fff2aa':'#bdfffa',6)}
for(let k=0;k<35;k++){let q=(p+k*.638)%1;star2(x+Math.cos(k*3.7+p*3)*h*.36,y-q*h,5+k%14,'#fff6c0')}
g.restore()
}
function stone(x,y,s,bright=false){
g.save();g.translate(x,y);g.scale(s,s);if(bright)glow(0,0,155,'#ffce45')
oval(0,24,154,55,'#001c2a88');oval(0,10,140,51,'#313951','#183346',6)
for(let k=-3;k<4;k++)line(k*37,10,k*37+8,53-Math.abs(k)*6,'#59677c',8)
let f=g.createLinearGradient(0,-50,0,47);f.addColorStop(0,'#c7d1c5');f.addColorStop(.65,'#879eaa');f.addColorStop(1,'#6e8191');oval(0,-8,140,50,f,bright?'#ffdd66':'#d1d5ba',bright?9:4);
oval(0,-8,116,40,null,bright?'#fff3ac':'#668190',3);g.restore()}
function duel(index,fast,first=false,practice=false){
let spec=(first?marshEnemies:encounters)[index];set('duel','arena',(fast?'お試し':practice?'特訓':first?'第１章':'第２章')+'　'+(index+1)+'戦目　'+spec.name);$('panel').className='fight'
fight={index,quick:fast,spec,life:spec.hp,hp:100+index*15,max:100+index*15,mp:2,energy:0,turn:0,frog:false,forms:0,clock:0,age:0,particles:[],labels:[],evades:0,attack:'',status:'',heals:2,flash:0,boost:false,bind:false,low:false}
let f=fight,bonus=stats(),id=index+(first?0:3)
Object.assign(f,{first,practice,frog:first,ally:allies[id],aided:false,power:fast?index*3:bonus.power,healing:fast?10:bonus.healing,bond:fast?0:bonus.bond,shield:0,unlocked:fast||growth.level>=2})
if(!fast){
 f.armor=index===2;f.hp=f.max=bonus.max
 if(!first){f.spec={...spec,hp:spec.hp+[90,110,142][index]};f.life=f.spec.hp}
 if(first&&index===2)f.heals++
 if(!practice)checkpoint()
 else setGoal('特訓　'+spec.name+'と腕試し！'+(growth.level>=10?'　最高レベル':'　勝つと経験値＋50'))
}
if(!fast&&!first&&index===0&&!practice)fight.frog=true;chooseMove(!fast&&!first&&index===0&&!practice?'橋の下へカエルで潜入！　姿はいつでも切り替えられるよ。':spec.line)

}
function battleState(state){fight.state=state;fight.age=0}
function moveName(){let f=fight;return f.spec.moves[f.turn%f.spec.moves.length]}
function burstAt(x,y,col,n=22){
for(let i=0;i<n;i++){let a=i*TAU/n+Math.random()*.3,v=80+Math.random()*395;fight.particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,k:.45+Math.random()*.32,col})}}
function labelAt(x,y,msg,col='#fff4cb'){fight.labels.push({x,y,msg,col,k:1.15})}
function chooseMove(msg){
let f=fight;battleState('choose');f.switched=false;f.response='';f.did=false;f.attack='';f.next=moveName();f.spell=false;f.bind=false;
let ready=f.energy>=100&&f.unlocked
let cmds=[[f.frog?'跳びげり':'水鏡斬り',()=>combatMove('slice'),'hot'],[f.frog?'吸い取り':'水の魔法',()=>combatMove('magic'),'cast'],[f.frog?'人間に戻る':'カエル変身',()=>combatMove('shift'),'skill'],['回復 ×'+f.heals,()=>combatMove('heal'),'alt'],[ready?'奥義！ 水竜波':'奥義 '+f.energy+'%',()=>combatMove('ult'),'fin']]
if(!f.quick){
 let help=[f.aided?'援護ずみ':f.ally.title,()=>combatMove('help'),'aid']
 if(f.first)cmds[2]=help;else cmds.push(help)
}
if(!f.unlocked)cmds[4][0]='奥義 Lv.2で解放'
let tip=f.next==='ためる'?'力をためている。今は攻撃されないよ！':f.boost?(f.frog?'大技が来る！　早めに守るのも手だよ。':'大技が来る！　水の魔法で威力を半分にしよう。'):f.frog?'跳びげりで魔力をため、吸い取りで攻撃と回復！':'剣で魔力をためよう。水の魔法で次の攻撃を半分に！'
if(f.armor)tip='霧のよろいで通常攻撃は半分。'+(f.frog?'吸い取り':'水の魔法')+'か、反撃・援護で壊せるよ。';else if(!f.quick&&!f.aided)tip+='　'+f.ally.hint+'（１戦１回）'

panel('霧の動き　◆　'+f.next,msg||tip,cmds,(msg?tip+'　':'')+(f.armor||msg?'':'魔力は通常攻撃で＋2、魔法・吸い取りで−2。'))
let btn=$('buttons').children;btn[1].disabled=f.mp<2;btn[3].disabled=f.heals===0||f.hp===f.max;btn[4].disabled=!ready;if(!f.quick)btn[f.first?2:5].disabled=f.aided
}
function combatMove(code){
let f=fight;if(!f||f.state!=='choose'||(f.first&&code==='shift')||(code==='help'&&f.aided)||code==='magic'&&f.mp<2||code==='heal'&&(!f.heals||f.hp===f.max)||code==='ult'&&f.energy<100)return
f.attack=code;f.did=false;battleState('attack');f.length=code==='help'?1.32:code==='ult'?1.6:code==='shift'?.68:code==='magic'?1.02:.83
let title=({help:f.ally.title,slice:f.frog?'水面げり':'水鏡斬り',magic:f.frog?'水気吸収':'蒼の水弾',shift:f.frog?'変身　水鏡の剣士':'変身　カエルの姿',heal:'ミナモの湧き水',ult:'合体奥義　御蔵水竜波'})[code]
panel(name+'　◇　'+title,code==='help'?f.ally.message:code==='shift'?'姿を変えて、続けて行動できる！':code==='ult'?'ミナモ「水路の水、全部借りるぞ！」':'')
sfx(code==='slice'?'slice':code==='ult'?'magic':'splash')
}
function damage(v){let f=fight;
if(f.armor){if(f.response==='dodge'||f.attack==='magic'||f.attack==='ult'||f.attack==='help'){f.armor=false;labelAt(chapter===2&&f.index===1?820:1240,255,'霧が晴れた！','#bbffd5')}else v=Math.ceil(v*.5)}
f.life=Math.max(0,f.life-v);f.flash=.18;burstAt(f.first&&f.index===0?835:chapter===2&&f.index===1?820:chapter===2&&f.index===2?1410:1210,chapter===2&&f.index===1?565:chapter===2&&f.index===2?755:500,'#ffe795',27);labelAt(f.first&&f.index===0?835:chapter===2&&f.index===1?820:chapter===2&&f.index===2?1410:1200,chapter===2&&f.index===1?390:334,'−'+v);sfx('hit')}
function recover(n){let f=fight;let v=Math.min(f.max-f.hp,n);f.hp+=v;labelAt(340,322,'＋'+v,'#a8ffb5');burstAt(342,550,'#8cffc4')}
function resolveAttack(){
let f=fight;f.did=true;
switch(f.attack){
case 'help':f.aided=true;f.ally.use(f);sfx('magic');break
case 'shift':f.frog=!f.frog;changes++;f.forms++;burstAt(370,570,'#84f9cd');break
case 'heal':f.heals--;recover(48+f.healing);f.energy+=15;break
case 'slice':damage((f.frog?20:26)+f.power);f.mp=Math.min(6,f.mp+2);f.energy+=22;break
case 'magic':f.mp-=2;damage((f.frog?25:39)+f.power);if(f.frog)recover(20+Math.floor(f.healing*.55));else f.bind=true;f.energy+=25;break
case 'ult':f.energy=0;damage(94+f.power+f.bond*6);f.bind=true;break
}
f.energy=Math.min(100,f.energy+(!['shift','ult','help'].includes(f.attack)?f.bond*5:0))
}
function incoming(){
let f=fight;f.attack='';f.response='';f.did=false
if(f.next==='ためる'){
 f.boost=true;f.turn++;battleState('charge');panel(f.spec.name,'水面がふるえている…… 次は強い一撃だ！');sfx('wind');return
}
battleState('incoming')
let fast=['突進','急降下','体当たり'].includes(f.next)
f.rush=fast;f.length=(fast?1.52:1.93)*(slowMode?1.45:1);f.window=slowMode?.52:f.frog?.40:.31
if(f.tailwind)f.window+=.15;f.hit=Math.round((f.shield>0?.35:1)*f.spec.dmg*(f.boost?1.85:1)*(f.bind?.5:1)*(slowMode?.76:1));if(f.shield>0)f.shield--;f.boost=false;f.lit=false
panel('霧の攻撃　◆　'+f.next,'金色になったら、タップして反撃！',[['守る　／　かわす',block,'guard']],'早めに押すとガード。絵をタップ、またはスペースキーでもOK。')
if(f.reflect6){text('speech','会長の甲羅が光った！　守りは任せて大丈夫。')}sfx('wind')
}
function block(){let f=fight;if(!f||f.state!=='incoming'||f.response||$('journal').open)return
let perfect=f.age>=f.length*(1-f.window);f.response=perfect?'dodge':'guard';if(perfect)sfx('dodge');let bt=$('buttons').children[0];bt.textContent=perfect?'見切った！':'ガード！';bt.disabled=true}
function hitBack(){if(fight.reflect6){let f=fight;f.reflect6=false;f.response="dodge";f.turn++;battleState("recover");f.did=true;damage(320+f.power);sfx("magic");panel("カメの会長　◆　星返し","黒い流星をはね返した！　全員、無傷だ！");labelAt(413,346,"星返し！","#ffe281");return}
let f=fight;battleState('recover');f.turn++;f.did=false
if(f.response==='dodge'){f.evades++;f.energy=Math.min(100,f.energy+28);panel('回避成功！','すきをついて反撃！');labelAt(358,375,'ひらり！','#a5ffea');sfx('dodge')}
else{
let hp=f.response==='guard'?Math.max(1,Math.round(f.hit*.30)):f.hit;f.hp=Math.max(0,f.hp-hp);f.energy=Math.min(100,f.energy+12)
labelAt(380,355,'−'+hp,'#ffdfb0');burstAt(372,590,'#ffaf66');sfx('hit');panel(f.response?'ガード成功':'霧の攻撃が当たった！',f.response?'ダメージを減らした。':'次は早めに押して守ることもできるよ。')
}}
function duelTick(dt){
let f=fight;if(!f)return;f.age+=dt;f.clock+=dt;f.flash=Math.max(0,f.flash-dt)
for(let r of f.particles){r.k-=dt;r.x+=r.vx*dt;r.y+=r.vy*dt;r.vy+=600*dt}
for(let r of f.labels){r.k-=dt;r.y-=dt*97}
f.particles=f.particles.filter(r=>r.k>0);f.labels=f.labels.filter(r=>r.k>0)
let q=f.age/f.length
switch(f.state){

case 'attack':

if(q>=.55&&!f.did)resolveAttack()
if(q>=1){if(f.life<=0)battleEnd(true);else if(['shift','help'].includes(f.attack))chooseMove();else incoming()}break
case 'charge':if(f.age>1.08)chooseMove();break
case 'incoming':
if(!f.lit&&q>=1-f.window&&!f.response){f.lit=true;let b=$('buttons').children[0];b.className='guard ready';b.textContent='今だ！ かわす';sfx('splash')}
if(q>=1)hitBack();break
case 'recover':
if(f.response==='dodge'&&f.age>.31&&!f.did){f.did=true;damage((f.frog?22:17)+Math.floor(f.power/2));sfx('slice')}
if(f.age>.98){if(f.life<=0)battleEnd(true);else if(f.hp<=0)battleEnd(false);else chooseMove()}break
}}
function battleHud(f){
for(let i of [0,1]){
let x=i?1017:30;box(x,24,625,132,'#031b29ea',30,i?'#f3af8c':'#b0e6cd')
let hp=i?f.life:f.hp,max=i?f.spec.hp:f.max
battleText(i?(f.index===2&&!f.first?'ドンヒゲの霧':f.spec.name+'の霧'):[...name].slice(0,7).join(''),x+23,82,41,'#fffbdc','left')
battleText(hp+' / '+max,x+604,82,38,'white','right')
gauge(x+25,108,575,hp/max,i?'#ff8566':hp>max*.29?'#55e5af':'#ff6144')
}
box(34,171,398,64,'#061b35ce',23)
battleText('魔力',57,216,37,'#b0edff','left')
for(let i=0;i<6;i++){let u=180+i*41;g.beginPath();g.moveTo(u,183);g.lineTo(u+15,202);g.lineTo(u,222);g.lineTo(u-15,202);g.closePath();g.fillStyle=i<f.mp?'#46e3ff':'#193952';g.fill();g.strokeStyle='#99dbe9';g.lineWidth=3;g.stroke()}
if(f.state==='choose'){box(1117,170,521,65,'#281d32e6',23);battleText((f.boost?'警戒！ ':'予告　')+f.next,1376,217,41,'#ffe086')}
}
function slashing(x,y,q,col){
g.save();g.translate(x,y);g.rotate(-1.35+2.8*q);g.globalAlpha=1-q;g.shadowColor=col;g.shadowBlur=25;g.beginPath();g.moveTo(-159,-214);g.bezierCurveTo(263,-126,244,184,-92,221);g.bezierCurveTo(122,153,194,-75,-159,-214);g.fillStyle=col;g.fill();g.restore()}
function orb(x,y,r,color){
glow(x,y,r*2.25,color);oval(x,y,r,r,color,'#ddfeff',5);oval(x-r*.33,y-r*.34,r*.27,r*.23,'#fff');spark(x+r*.52,y+r*.47,r*.26)}
function drawDuel(){
let f=fight;if(!f)return
let z=f.clock,U=f.state,V=f.attack,q=clamp(f.age/(f.length||1),0,1),atk=U==='attack',rush=U==='incoming',rec=U==='recover',ev=f.response==='dodge';
if(f.first){if(f.index===0)gatePicture(false);else fieldBG(f.index)}else{g.drawImage(canal,0,0,W,H);weather.water(canal)};g.fillStyle=['#1d214633','#04284933','#18083d68'][f.index];g.fillRect(0,0,W,H);air();
let waterFight=f.first&&f.index===0;let floor=waterFight?700:f.first?790:783,foeFloor=waterFight?710:f.first&&f.index===2?865:726,px=waterFight?329:f.first?300:359,py=floor,ex=waterFight?835:1267,ey=foeFloor+Math.sin(t*3)*10;
if(waterFight){surfaceRipples(835,708,110)}else if(!f.first){ripple(367,802,352);ripple(1260,740,345);stone(360,788,2.11);stone(1267,728,2.01)}
let lunge=atk&&V==='slice',swing=lunge||rec&&ev
if(lunge){let a=Math.sin(Math.PI*q**1.14);px+=a*a*(waterFight?460:650);py-=a*(f.frog?264:64)}
if(rec&&ev){px+=Math.sin(clamp(f.age/.8,0,1)*Math.PI)*(waterFight?440:626);py-=Math.sin(clamp(f.age/.8,0,1)*Math.PI)*125}
if(rush&&ev)py-=Math.sin(Math.PI*(1-q)*1.42)*190
if(rush&&f.rush){ex-=Math.pow(q,4)*(waterFight?445:705);ey-=Math.sin(q*Math.PI)*115}
if(rec&&f.rush)ex-=(waterFight?445:705)*Math.max(0,1-f.age*3.5)
if(rec&&!ev)px-=Math.sin(Math.PI*clamp(f.age/.43,0,1))*57
if(f.flash>0)ex+=Math.sin(f.flash*16)*52
let flip=U==='won';if(!flip){
let [sx,sy,sw,sh]=f.spec.art,h=f.spec.height,w=h*sw/sh
if(f.index===1)ey-=102+Math.sin(t*4.3)*23
if(f.index===2)ey-=12
if(f.index===0)ey-=Math.max(0,Math.sin(z*3.3))*55
if(!waterFight&&(!f.first||f.index===2))oval(ex,ey,100,15,'#061c3177');if(f.armor){glow(ex,ey-197,383,'#9414bb');for(let i=0;i<4;i++)oval(ex,ey-201,290+i*6+Math.sin(z*4)*7,264+i*7,null,'#ddaaff89',6);battleText('霧のよろい',ex,825,45,'#f5c9ff')}
if(f.boost||U==='charge'||rush){glow(ex,ey-h*.55,280,'#f25e83');for(let i=0;i<4;i++){let a=(z*1.25+i/4)%1;oval(ex,ey-h*a,190+70*a,36,null,'rgba(255,212,164,'+(1-a)+')',6)}}
g.save();if(f.flash>.09)g.globalAlpha=.73;
if(f.life>0){for(let j=0;j<8;j++){const v=t*1.3+TAU*j/8;glow(ex+h*.44*Math.sin(v),ey-h*.55+h*.36*Math.cos(v),h*.37,'rgba(150,41,223,'+(.15+.63*f.life/f.spec.hp)+')')}}if(!(f.first&&f.index===1&&moodSprite('firefly-unlit',ex,ey,h)))g.drawImage(f.first?monsters:foes,sx,sy,sw,sh,ex-w/2,ey-h,w,h);g.restore()
if(f.bind){for(let k=0;k<3;k++)oval(ex,ey-h*.3-k*35,217,42,null,'#78f0fcab',7)}
}else{
let [sx,sy,sw,sh]=f.spec.art,h=f.spec.height*.65;if(waterFight){happyTadpole(0,835,705,190,1)}else{glow(1254,612,290,'#ffe399');if(!(f.first&&f.index===1&&moodSprite('firefly-happy',1267,720,h))&&!(f.first&&f.index===2&&moodSprite('crab-happy',1267,720,h)))g.drawImage(f.first?monsters:foes,sx,sy,sw,sh,1267-h*sw/sh/2,720-h,h*sw/sh,h)}
for(let i=0;i<8;i++)spark(1260+Math.sin(i*1.3+z)*246,534+Math.cos(i*1.3+z)*173,14)
}
if(rush&&!f.rush){let v=q*q,rad=f.hit>=33?92:64,xx=(waterFight?ex:1140)-v*((waterFight?ex:1140)-px),yy=ey-138+v*(638-(ey-138))-Math.sin(v*Math.PI)*140;for(let k=4;k>=0;k--){g.save();g.globalAlpha=1-k*.19;orb(xx+k*44,yy-k*17,rad*(1-k*.11),'#cd57eb');g.restore()}}
oval(px,floor,125,23,'#0b2b395f')
if(f.frog)sprite(swing||rush&&ev?3:2,px,py,swing?217:244)
else{
 let pos=swing?1:atk&&['magic','ult','heal'].includes(V)?2:0;let [sx,sy,sw,sh]=[[12,0,450,506],[511,6,512,500],[1068,0,443,506],[16,512,426,512],[479,528,564,496],[1054,517,450,507]][row*3+pos]
 let h=pos===1?359:404,w=sw*h/sh;g.drawImage(blade,sx,sy,sw,sh,px-w/2,py-h,w,h)
}
if(atk&&V==='shift')cast(px,py,q,434)
if(swing&&(!f.frog||rec)){let a=rec?f.age/.65:(q-.29)/.55;if(a>0&&a<1)slashing(px+195,py-165,a,'#afffef')}
if(atk&&V==='magic'&&q<.7){
 let v=clamp(q/.54,0,1)
 if(f.frog){let ext=Math.sin(v*Math.PI),x2=474+ext*747,y2=py-116-extentY(ext);line(px+78,py-104,x2,y2,'#973554',30);line(px+78,py-104,x2,y2,'#ff93ad',19);oval(x2,y2,24,17,'#f490af')}
 else{let xx=px+131+v*749,yy=py-273+v*7;glow(xx,yy,174,'#25d9ff');orb(xx,yy,59,'#329bf9');for(let i=1;i<9;i++)spark(xx-i*28,yy+Math.sin(i+z*21)*25,16-i)}
}
if(atk&&V==='ult'){
g.save();g.fillStyle='rgba(6,26,68,'+.4*Math.sin(q*Math.PI)+')';g.fillRect(0,0,W,H);g.globalCompositeOperation='lighter'
for(let i=0;i<36;i++){let r=clamp(q*1.94-i*.014,0,1),xx=430+r*842,yy=553-217*Math.sin(r*Math.PI)+Math.sin(i*.35+q*17)*79;if(r>0&&r<1)glow(xx,yy,93-i,'#12dfff')}
g.restore();sprite(0,601,809,221);battleText('御蔵水竜波',834,323,79,'#c2ffff')}
if(atk&&V==='heal'){sprite(0,710,776,230);cast(360,770,q,392)}
if(rush&&f.response==='guard')oval(px+54,604,199,235,'#99e7ff43','#bdffff',12)
for(let p of f.particles){g.save();g.globalAlpha=Math.min(1,2*p.k);star2(p.x,p.y,13*p.k+4,p.col);g.restore()}
battleHud(f)
if(f.shield>0||f.tailwind)battleText(f.shield?'盾 ×'+f.shield:'追い風',210,293,39,'#b8fff2')
if(atk&&V==='help')allyArt(f,q)
for(let p of f.labels){g.save();g.globalAlpha=clamp(p.k*3,0,1);battleText(p.msg,p.x,p.y,70,p.col);g.restore()}
if(rush){
box(201,827,1270,89,'#071d34ec',30,'#ffe5b6')
let x0=250,len=1172;box(x0,857,len,27,'#5191a4',12);box(x0+len*(1-f.window),857,len*f.window,27,'#ffce51',12)
oval(x0+q*len,870,26,34,'#fffcf4','#543524',6)
if(f.lit&&!f.response)battleText('今だ！',832,799,69,'#ffe182')
}else if(U==='choose'&&f.unlocked){box(502,846,669,70,'#062331dc',28);battleText('奥義',583,895,39,'#ffe3a3');gauge(653,872,474,f.energy/100,'#ffcc56')}
}
function extentY(a){return a*126}
const marshEnemies=[
 {name:'オタマル',hp:88,dmg:17,art:[32,278,453,420],height:245,moves:['体当たり','水しぶき','ためる','突進'],line:'狙うのは霧だよ。まずは「跳びげり」！　白い玉が金色の帯に入ったら「かわす」！'},
 {name:'ほたる丸',hp:146,dmg:21,art:[502,232,522,490],height:285,moves:['光の粉','急降下','ためる','流れ星'],line:'太鼓を鳴らそう！　ゲージが100％になるとミナモとの奥義が使えるよ。'},
 {name:'カニ将軍',hp:217,dmg:26,art:[1036,185,628,600],height:420,moves:['ハサミ打ち','ためる','大ばさみ','突進','泡あらし'],line:'福祉環境部長が回復薬をくれた！　今回は回復が３回使えるよ。'}
]
const allies=[
 {title:'氷の援護',pic:1,hint:'氷で攻撃＋魔力回復',message:'氷の副会長「ひとしずくあれば十分！」',use(f){damage(22+6*f.bond);f.mp=Math.min(6,f.mp+2)}},
 {title:'ポン太の太鼓',pic:7,crew:true,hint:'太鼓で奥義＋55％以上',message:'ポン太「届け！　ぽんぽこぽんっ！」',use(f){f.energy+=55+f.bond*8;recover(12+f.bond*5)}},
 {title:'雷の援護',pic:3,hint:'雷で攻撃＋次の一撃を軽減',message:'雷の副会長「しびれるよ。どっかーん！」',use(f){damage(38+f.bond*7);f.shield=1}},
]
function mirror(id,cx,cy,r,officer){
let side=443.5,sx=(id%4)*side+4,sy=Math.floor(id/4)*side+4,w=side-8,h=w
if(!officer){sx=[0,311,634,930,1252][id];sy=0;w=h=420}
g.save();glow(cx,cy,r*1.35,'#8affef');oval(cx,cy,r+11,r+11,'#073747','#76fcf1',5)
g.beginPath();g.arc(cx,cy,r,0,TAU);g.clip()
g.drawImage(officer?crew:b,sx,sy,w,h,cx-r,cy-r,2*r,2*r);g.restore()
oval(cx,cy,r,r,null,'#ffe7a0',7)
for(let j=0;j<5;j++){let k=t*.46+j*TAU/5;spark(cx+Math.cos(k)*(r+9),cy+Math.sin(k)*(r+9),16+6*Math.cos(t*4+j))}
}
function allyArt(f,q){
let k=Math.sin(q*Math.PI)
g.save();g.globalAlpha=Math.min(1,k*3)
if(f.ally.pic<0){g.drawImage(b,0,0,W,H);for(let j=0;j<5;j++)cast(188+317*j,875,q,824);battleText('五つの水紋を、ひとつに！',836,850,66,'#fff6a1')}
else{if(f.index===1){glow(817,427,390,'#ffcd44');buddy(0,817,680,508)}else mirror(f.ally.pic,817,415,209+40*k,f.ally.crew);battleText(f.ally.title,818,737,57,'#fff7c1');cast(797,789,q,578)}
g.restore()
}
function buddy(j,x,y,h){
 const [u,v,w,b]=[[16,30,474,467],[515,1,498,498],[1025,64,496,434],[10,530,475,442],[486,517,507,500],[997,526,539,470]][j]
 g.drawImage(fest,u,v,w,b,x-w*h/(2*b),y-h,w*h/b,h)
}
function guardian8(i,x,y,h){
 let [a,b,w,z]=[[22,0,478,449],[509,0,506,410],[1023,48,513,373],[9,497,445,460],[455,413,646,611],[1112,597,410,256]][i]
 g.drawImage(enemy8,a,b,w,z,x-h*w/z/2,y-h,h*w/z,h)
}
const oneTitle='第１章　水鏡の声'
const episodes=['池の上で','見覚えのある道','水鏡の向こう','五人の副会長','空からの命令','一の田','一の田の水門','兄弟の返事','広報部長のラッパ','二の田','二の田の水門','帰り道の灯り','三の田','三の田の水門','小さな赤い札','池に帰って','水鏡の声　完']
const fields=['一の田','二の田','三の田']
const aims=['オタマルの目を覆う霧を払おう','ほたる丸を包む闇を吹き飛ばそう','苗を守りながら濁りを晴らそう']
let direct=false, fight=null,slowMode=false,journey=0,memoryLine='',chapter=0
const self=()=>row?'ぼく':'わたし'
function initOne(){
 Object.assign(growth,{stop0:7,episode:0,level:1,power:0,health:0,bond:0,open:0,evades:0})
 runOne(0)
}
function finish(){initOne()}
function startAtOne(){
 direct=true;pick()
 text('speaker','第１章から遊ぶ')
 text('speech','薬師堂で水たまりに吸い込まれた主人公を選ぼう。')
}
function prepareOne(){
 growth.met|=10367
 set('chooseOne','paper0',oneTitle);setGoal('第０章のおさらい　｜　帰り道の目印')
 panel(name,'薬師堂で会長さんと貼った、学校へ向かう最後の１枚。どの印を描いたっけ？',stamp0.map((v,i)=>[v,()=>{growth.mark0=i;initOne()},'hot']),'好きな印を選んでね。第０章で出会う９人も図鑑に入ります。')
}
function runOne(k){
 chapter=1;inStory=true;fight=null;who=-1;growth.episode=k;slowMode=!!growth.slow;checkpoint()
 const mark=stamp0[growth.mark0]
 const hr=(words,scene='',button='')=>[frogVoice,words,button,scene]
 const mi=(words,scene='',button='')=>['ミナモ',words,button,scene]
 const begin=(pic,mission,list,to=k+1)=>{
  set('talk',pic,oneTitle);setGoal(mission)
  talk(list,()=>runOne(to))
 }
 if(k===0)return begin('alone','もうひとつの御蔵　｜　池の上で',[
 hr('……ケロッ！？'),
 hr('……あれ？　会長さん？'),
 hr('会長さーーん！！'),
 hr('さっきまで、薬師堂で|一緒にいたのに……。'),
 hr('ここ、どこ……？'),
 ['となりの葉っぱ','そんなに呼んでも、ここにはいないみたいだよ。','声のする方を見る','pondPair'],
 hr('わっ！　カエルがしゃべった！'),
 mi('きみもね。'),
 hr('……え？'),
 mi('ほら。足もと、見てごらん。','pondPair','水に顔を映す'),
 hr('青い石が胸に……。|この緑の手……','reflection'),
 hr('このカエル……|'+self()+'！？'),
 mi('うん。さっきから、きみが口を開けるたびに、その子も開けてる。','pondPair'),
 hr('……あ。'),mi('ほら。'),
 hr('うわあああっ！|カエルになってる！！'),
 meetLine(12,false,'pondPair','ぼくはミナモ。ここの田んぼの水番だよ。きみ、名前は？'),
 hr('……'+name+'。人間、だったんだけど。'),
 mi('だった？'),hr('うん。ほんのちょっと前まで。'),
 mi('さっき呼んでたのは？'),
 hr('うちの自治会の会長さん。'),
 hr('二人で、帰り道のしるしを|貼ってたんだ。'),
 hr('そしたら金色のカエルが|水たまりに吸い込まれそうで……'),
 hr('手を伸ばしたら、|今度はこっちが……。'),
 mi('金色……おでこに星のある子？'),hr('そう！　知ってるの？'),
 mi('さっき、向こうの水が金色に光った。薬師堂の方だよ。'),
 hr('薬師堂？　ここ、御蔵なの？'),
 mi('そうだよ。あっちを見て。','pondPair','岸の向こうを見る')
 ])
 if(k===1)return begin('familiar','御蔵の池',[
 hr('あの道……なんだか見覚えがある。'),mi('上も見てごらん。','firstSky','空を見上げる')
 ])
 if(k===2)return begin('ice','池のほとり　｜　会長さんを探そう',[
 ['銀髪の人','……えっ。その声、'+name+'？'],
 hr('その銀色の髪……'),
 [ordinary[1],'私、東の水路で一緒に足あとを貼ったでしょ。覚えてる？','','vice0'],
 hr('あっ、道案内の|副会長さん！？','ice'),
 hr('でも……どうしてここに？'),
 [ordinary[1],'見守りの副会長から連絡があったの。薬師堂の方で、すごい光が見えたって。'],
 [ordinary[1],'５人で駆けつけたら、石段には誰もいなくてね。'],
 [ordinary[1],'でも、水たまりの中から、あなたが会長さんを呼ぶ声がしたの。'],
 hr('……聞こえたの？'),
 [ordinary[1],'うん。だから今度は、私たちが飛び込んだのよ。'],
 hr('みんな……探しに来てくれたんだ。'),
 [ordinary[1],'会えてよかった。……本当に。'],
 hr('……うん。'),
 [ordinary[1],'さあ、今度は会長さんを探そう。'],
 mi('胸の青い石を、水に映して。会いたい人の声を届けてくれるよ。','pondPair'),
 hr('波で、何も見えないよ。'),
 [ordinary[1],'波を止めればいいのね。……あれ？　手が、光って……。','光を見つめる','ice'],
 meetLine(1,true,'awakenCard','氷の聖剣……！　今度は私が、水の上に道を作るよ！'),
 hr('うわ、かっこいい……！','iceMagic'),
 hr('……しかも、カエルじゃないし。'),
 ['氷の副会長','そこ、気になる？'],hr('ものすごく。'),
 mi('ほら、剣の先から一滴。……水面が鏡みたいになった。これが水鏡だよ。','mirror'),
 hr('会長さん！　聞こえますか？'),
 ['聞き慣れた声','……もしもし、こちら中御蔵自治会長。どなたか……。','水鏡をのぞく'],
 hr('……えっ？　カメ？','turtle'),
 ['聞き慣れた声','おお、その声は、'+name+'か！'],
 hr('えっ、会長さんが……|カメ！？'),
 meetLine(13,true,'turtle','はい、会長です。……今日はカメで失礼します。'),
 hr('今日だけなの！？'),
 ['カメの会長','おまえさんのあとを追って飛び込んだら、金色のカエルがおってな。'],
 ['カメの会長','かばった拍子に、つるっと……。それっきり起き上がれん。'],
 hr('あの子は？'),['カメの会長','無事じゃよ。今は甲羅の陰で休んどる。'],
 hr('よかった……。会長さん、今どこ？'),
 mi('あの石段、薬師堂だ！　池からつながる三つの田んぼに、水が戻れば泳いでいけるよ。','pondPair'),
 ['氷の副会長','水路が、途中で干上がってる。ほかの４人も呼びましょう。','仲間を呼ぶ','iceMagic']
 ])
 if(k===3)return begin('iceMagic','池のほとり　｜　五人の副会長',[
 hr('それにしても……|なんで剣が使えるの？'),
 ['氷の副会長','私たちにも分からないの！　みんな、光に包まれたと思ったら……。'],
 mi('副会長は五人。全員戦士。常識だよ。','pondPair'),
 hr('どこの？'),mi('……異世界の？'),
 [ordinary[0],'おーい！　こっちだよ！　４人、そろってるよ！','仲間の姿を見る','teamDay'],
 ...series(0,meetLine(0,false,'dayCard','さっき学校で、机を二つ運んでたでしょ？　その両手がね……'),meetLine(0,true)),
 ...series(3,meetLine(3,false,'dayCard','私の太鼓の合図、覚えてる？'),[frogVoice,'ドン、ドン！','','pondPair'],meetLine(3,true)),
 ...series(4,meetLine(4,false,'dayCard','谷まで走った私。もっと速くなれるみたい！'),meetLine(4,true)),
 ...series(2,meetLine(2,false,'dayCard','あの子を公民館に送り届けて、振り向いたら薬師堂が光ってた。'),meetLine(2,true,'awakenCard','漆黒の大剣士。最後のひとりが通るまで、みんなの背中は俺が守る！')),
 ['氷の副会長','みんな、いくよ！','五人、集合！','five']
 ])
 if(k===4)return begin('pose','五人の副会長　｜　水路を取り戻せ！',[
 ['五人の副会長','御蔵に迷う子、ひとりも出さない！'],
 hr('で、なんで'+self()+'だけ|カエルなの！？','teamFrog'),
 ['炎の副会長','おそろいだよ。……マント。'],hr('そこだけじゃん！！'),
 ['空の城　鎧の声','御蔵ヲ、空ニツナゲ。地上ヘ戻ル道ヲ、断テ。','','steel'],
 ['鎧の声','三ツノ門ヲ、閉ジロ。'],
 mi('水門が閉まった！　これじゃ、地上とつながる水の道まで切れちゃう！','pondPair'),
 hr('あっ、門の向こうに|小さいのが二匹！','gate'),
 ['氷の副会長','水門の下に、ほんの少しすき間がある。ここを通れるのは……。'],
 hr('……この大きさなら、|通れる！'),
 mi('潜れそう？'),hr('うん。カエルだもん！'),
 ['炎の副会長','門に引っかかった枝は、私が切る！'],
 ['風の副会長','私は先に二の田へ！　向こうの様子を知らせるね。'],
 ['漆黒の副会長','こっちは任せろ。帰り道は、俺たちが守る。'],
 hr('よし。ミナモ、一緒に来て！','pondPair','一の田へ潜る')
 ])
 if(k===5)return begin('trouble','一の田　｜　'+aims[0],[
 ['オタマル','トン、トン。……おーい、返事してくれよ。霧で何にも見えないんだ。','','trouble',0],
 mi('門の向こうは弟たちだ。いつも三匹でここを通るんだよ。'),
 ['雷の副会長','聞こえた。右から一回、左から一回！　両方から返事があるよ。'],
 ['オタマル','近づくなっ！　弟たちに手を出したら、許さないぞ！'],
 hr('違うよ！　助けに来たの！'),
 mi('紫の霧が目も耳もふさいでる。あの霧だけを狙おう。'),
 hr('弟たち、そこだよ！','trouble','霧を払う')
 ])
 if([6,10,13].includes(k))return startFight([6,10,13].indexOf(k))
 if(k===7)return victory(0,[
 ['一の田　水門が開いた','兄の尾が門を押す。トン、トン。小さな尾が、一回ずつ返した。'],
 ['オタマル','……二匹、いた！'],
 ['弟たち','お兄ちゃーん！'],
 ['オタマル','怖がらせてごめん。もう大丈夫。ほら、水を流すよ！'],
 hr('カエル、意外と強い。'),
 mi('ねえ、今、ラッパの音、しなかった？'),
 ['水面から','パッパラー！　聞こえますかーっ！','耳をすます']
 ])
 if(k===8)return begin('callPR','一の田から二の田へ　｜　ラッパの声',[
 ['広報部長','こちら広報部長！　映ってる？　見える？'],
 hr('えっ、広報部長さんまで！？','pondPair'),
 ['広報部長','公民館で準備をしてたら、地図の水路が光ってね。みんなでのぞいたら、こっちの御蔵にいたの！','','callPR'],
 hr('あっ、いつも写真に|写ってない人！','pondPair'),
 meetLine(6,true,'awakenCard','今日はちゃんと映った！　ねえ、私たちも魔法が使えるんだよ！'),
 ['広報部長','昨日までエクセルしか使えなかったのに！　このラッパ、聞こえる？','','callPR'],
 hr('聞こえる！　写真を撮る約束、|帰ったら守るからね。','pondPair'),
 ['広報部長','約束ね。じゃあ、今度は地上につなぐよ！','','callPR'],
 ['女の子','水、こっちにも来た！　足あとが光ってるよ！','','groundEcho'],
 ['班長','この「'+mark+'」の印のところから、水路の方までずっとだ。'],
 hr('それ、最後に貼った１枚だ！','pondPair'),
 ['風の副会長','二の田にも同じ光が届いたよ！　あれ、誰かいる！'],
 ['文化部長','おーい！　文化部長だよ。子どもたちを数えたら、ひとり足りないんだ！','','bigBrother'],
 ['文化部長','太鼓を持った、ちびっこ精霊のポン太だ。返事が聞こえたら、教えてくれ！'],
 mi('いつも迷子を送ってくれる、ほたる丸の灯りが消えてる！','pondPair','光を追って二の田へ')
 ])
 if(k===9)return begin('trouble','二の田　｜　'+aims[1],[
 ['ほたる丸','ぼくの灯りじゃ、あの子の所まで届かない。置いて帰れないよ。','','trouble',1],
 ['文化部長','ポン太！　聞こえたら、太鼓を二回だ！','','bigBrother'],
 ['小さな太鼓','……ドン、ドン！','','trouble',1],
 hr('あっ、谷でやった合図だ！'),
 ['ポン太','ここだよ！　太鼓、聞いて！'],
 mi('光ろうとするたび、まわりの闇が大きくなる。'),
 hr('ほたる丸、ひとりで|がんばらなくていいよ。'),
 hr('あの音の方だ！|闇を吹き飛ばそう！','trouble','灯りを取り戻す')
 ])
 if(k===11)return victory(1,[
 ['二の田　小さな灯','ほたる丸の灯りが戻った。ふらふら飛んで、ポン太の頭にぽすん。'],
 ['ポン太','今日はぼくが送る番！'],
 ['ほたる丸','……じゃあ、ちょっとだけ、乗せてね。'],
 ['文化部長','ポン太、ほたる丸……よし、今度こそ全員いるぞ！','','bigBrother'],
 ['ポン太','お兄ちゃーん！　門、開けていい？','','cleared',1],
 ['文化部長','おう、頼んだ！'],
 mi('水門の縁が光ってる。……その先に、でっかいハサミ！','cleared','三の田へ')
 ])
 if(k===12)return begin('trouble','三の田　｜　'+aims[2],[
 ['カニ将軍','止まれ！　この門だけは開けさせねえぞ！','','trouble',2],
 hr('待って！　あのハサミ、|何か守ってる！'),
 ['カニ将軍','水かさが見えねえ！　門を開けたら、また苗が抜けちまう！'],
 ...series(9,meetLine(9,false,'dayCard','体育部長です！　力仕事なら任せてくれ！'),meetLine(9,true,'awakenCard','門は俺が支える！　ちょっとずつ開けるぞ。')),
 ...series(10,meetLine(10,false,'dayCard','福祉環境部長です。去年は苗が流されてね。今年は将軍が自分で植え直したんだって。'),meetLine(10,true,'awakenCard','根っこは僕の魔法で守るよ。水の濁りを晴らして！')),
 ['雷の副会長','私が合図を出すね。狙うのはハサミに巻きついた、あの紫の霧だよ！','','trouble',2],
 hr('水の濁りはまかせて！','trouble','苗を守る')
 ])
 if(k===14)return victory(2,[
 ['三の田　夕空が戻った','細く水が流れ込む。カニ将軍が、曲がった赤い札をそっと直した。'],
 ['カニ将軍','……苗は？'],hr('一本も抜けてないよ。'),
 ['カニ将軍','よかった……。ほら、あの水の筋、池までつながったぞ。'],
 ['水鏡の向こう','……ごほん。……ごほーん！','流れに乗って池へ']
 ])
 if(k===15)return begin('pondPair','池のほとり　｜　もう一度、水鏡をのぞこう',[
 mi('三つの田んぼに水が戻った！　この流れに乗れば、会長さんのところまで行けるよ。'),
 ['カメの会長','ごほん。すまんが、そろそろ起こしてくれんかね。','','turtle'],
 hr('……まだ、ひっくり返ってたの？'),
 ['カメの会長','途中で一回、横までは行ったんじゃがな。'],
 hr('すぐ行くよ！　今度は、|こっちが手を貸す番だ！','pondPair'),
 hr('……。'),mi('どうしたの？'),
 hr('……この手で、|あの甲羅を？'),
 mi('じゃあ、その手を取り戻そう。'),hr('……え？'),
 hr('人間に、戻れるの？'),mi('池の水に顔を映してごらん。','pondPair','水面をのぞく'),
 ['現実の御蔵　薬師堂','風が紙をめくる。小さな手が、かかとの「'+mark+'」の印を押さえた。','','groundEcho'],
 ['女の子','はがれちゃだめ。まだ帰ってこない子がいるんだから。'],
 ['空の城　人の声','……水門が、開いたか。','','unknown'],
 ['鎧','帰路ノ形成ヲ確認。地上ヘノ道ヲ、再ビ閉ザシマス。','','steel'],
 ['人の声','やっと……来てくれたんだな。','池のほとりへ','unknown']
 ])
 endOne()
}

function stats(){return {max:100+(growth.level-1)*8+growth.health*18,power:(growth.level-1)*2+growth.power*5,bond:growth.bond,healing:growth.health*6}}
function startFight(i){
 duel(i,false,true)
 setGoal(fields[i]+'　｜　'+aims[i])
}
function battleEnd(win){
 const f=fight,i=f.index
 battleState(win?'won':'lost');f.response='';f.attack=''
 if(!win){
  panel('ミナモ','深呼吸して、もう一度！　体力は全部戻るよ。',[['もう一度',()=>startFight(i),'hot'],['ゆっくり再挑戦',()=>{growth.slow=true;slowMode=true;checkpoint();startFight(i)},'alt']],'ゆっくりモードでは相手の攻撃が遅く、弱くなります。')
  return
 }
 growth.evades+=f.evades;growth.level=i+2;growth.open=i+1;growth.episode=[7,11,14][i];checkpoint()
 setGoal(fields[i]+'　｜　水門 '+growth.open+' / 3')
 panel('勝利！　Lv.'+(i+1)+' → Lv.'+(i+2),['霧が晴れた！　小さな尾が二つ、門の向こうで動いた。','ほたる丸に、あたたかい光が戻ってきた！','水の底まで見える！　カニ将軍がそっとハサミを開いた。'][i],[['仲間の声を聞く',()=>runOne(growth.episode),'hot']],'経験値 ＋100　・　反撃 '+f.evades+' 回　・　体力 ＋8　攻撃 ＋2')
}
function victory(i,lines){
 set('talk','cleared',oneTitle);who=i;setGoal(fields[i]+'　｜　水門 '+(i+1)+' / 3')
 talk(lines,()=>{
  set('upgrade','cleared',oneTitle)
  setGoal('Lv.'+growth.level+'　｜　'+(i===0?'ミナモと合体奥義「御蔵水竜波」を覚えた！':'水門が開いて水が戻った！'))
  panel('成長する力を一つ選ぼう',i===0?'次の戦いから、奥義が100％になると二人で水竜波を撃てるよ。':'力を選んで、'+(i===1?'三の田に向かおう。':'池へ戻ろう。'),[['攻撃 ＋5',()=>train('power'),'hot'],['体力 ＋18',()=>train('health'),'alt'],['きずな ＋1',()=>train('bond'),'aid']],'きずなを伸ばすと援護が強くなり、奥義がたまりやすくなるよ。')
 })
}
function train(key){
 if(phase!=='upgrade')return
 growth[key]++;drumSound(true,true);runOne(growth.episode+1)
}
function endOne(){
 loc='池のほとり';showClock();set('done','ending',oneTitle);setGoal('第１章　水鏡の声　・　完')
 panel('次章「人間に戻る方法」へつづく','Lv.'+growth.level+'　｜　開いた水門 3 / 3　｜　反撃 '+growth.evades+' 回',[['仲間図鑑',openGallery,'hot'],['第１章をもう一度',initOne,'alt'],['表紙へ',curtain0]],'今回遊べるのはここまで。図鑑で仲間の変身とテーマ曲を楽しめます。')
}
const weather={water(){
 if(reduced)return
 g.save()
 for(let n=0;n<51;n++){
  let x=68+n*367%1480+Math.sin(t*.58+n)*27,y=384+n*113%504+Math.sin(t*1.7+n)*7
  g.globalAlpha=.26+.24*Math.sin(n+t*2)
  line(x,y,x+15+n%39,y,'#b4f4fc',3)
 }
 g.restore()
}}
function bothFrogs(solo=false){
 g.drawImage(pond,0,0,W,H);weather.water();air()
 let z=reduced?0:Math.sin(t*2.25)*6
 ripple(410,791,371);pad(417,780+z,2.17,false,false,2.8)
 glow(408,620,274,'#ffb1178c')
 sprite(2,417,775+z,351)
 if(!solo){trailLabel(name,416,871,Math.max(286,Math.min(name.length*60+85,571)),82,'#ffd98a',50)}
 if(!solo){
  ripple(1247,775,334);pad(1244,776-z,2.18,false,false,.2)
  glow(1245,620,257,'#66f4e780')
  sprite(0,1245,769-z,350)
  trailLabel((growth.met&1<<12)||growth.episode>0?'ミナモ':'？？？',1245,871,300,82,'#b1ffca',50)
 }
}
function halo(i,x,y,r){
 glow(x,y,r*1.5,'#b6f8ff');oval(x,y,r+18,r+18,'#05335f','#8ae8fa',7)
 drawHead(g,i,false,x-r,y-r,r*2)
 oval(x,y,r,r,null,'#ffe890',6)
}
function onePic(){
 let wave=reduced?0:Math.sin(t*2.4)*8
 switch(scene){
 case 'arena':drawDuel();return
 case 'trouble':case 'cleared':friendArt(who,scene==='cleared');break
 case 'dayCard':case 'awakenCard':paintPage(g,who,scene==='awakenCard',reduced?3:t-lineTime,W,H,false);return
 case 'vice0':tile0(1);return
 case 'alone':bothFrogs(true);break
 case 'pondPair':bothFrogs();break
 case 'reflection':
  keyArt(become,3);ripple(799,774,408);air();break
 case 'mirror':case 'ice':case 'iceMagic':case 'teamFrog':
  bothFrogs(true)
  if(scene==='ice')halo(1,1238,483+wave,339)
  else if(scene==='iceMagic'){glow(1154,462,496,'#7bdaff');g.drawImage(guards,512,0,512,512,825,67+wave,770,770);cast(1145,836,(t*.51)%1,805)}
  else if(scene==='teamFrog'){g.drawImage(guards,0,0,512,512,808,121+wave,693,693);air()}
  else {glow(1094,566,404,'#a3fffc');for(let i=0;i<5;i++)oval(1108,558,401+i*11,189+i*9+wave,null,'#96ffffbb',6);spark(1111,504,66+wave)}
  break
 case 'firstSky':firstSky();break
 case 'noodle': bothFrogs();break
 case 'turtle':
  g.drawImage(shell,0,0,W,H);ripple(512,814,316);air()
  for(let n=0;n<3;n++)oval(835,440,816+n*9,436+wave+n*8,null,'#bcf1ff8c',5)
  break
 case 'teamDay':case 'five':case 'pose':
  g.drawImage(scene==='teamDay'?a:scene==='five'?b:pose5,0,0,W,H)
  if(scene==='pose'){for(let n=0;n<5;n++){spark(176+n*322,134+38*Math.sin(t+n),25+wave);cast(174+n*322,914,clamp((t-lineTime)/1.29,0,1),864)}}
  air();break
 case 'gate':
  friendArt(0,false)
  for(let j=0;j<3;j++)box(1360+37*j,20,31,770,'#533630',6,'#bc9951')
  box(1348,457,149,61,'#774c31',12,'#ffc157');break
 case 'steel':case 'unknown':
  court8();g.fillStyle='#03102d77';g.fillRect(0,0,W,H)
  if(scene==='steel'){guardian8(4,1043,868+wave,780);cap9('空の城　／　鎧の声')}
  else{ripple(841,728,392);glow(842,688,180,'#98e1de');cap9('空の城　／　鎖の奥')}
  break
 case 'groundEcho':
  g.drawImage(lane9,0,0,W,H);laneTrail(true);local9(1,962,723,385)
  foot0(1128,800,3.02,1.1,growth.mark0);ripple(1128,811,244);glow(1128,741,165,'#ffea737a');cap9('現実の御蔵　／　薬師堂の前',122);break
 case 'bigBrother':case 'callPR':
  g.drawImage(pond,0,0,W,H);weather.water();ripple(1062,812,325)
  if(scene==='bigBrother'){halo(11,1080,445+wave,368);if(growth.open>1)buddy(0,431,775,352);else{pad(398,816,1.8,false,false,.4);sprite(2,398,812,340)}}
  else {halo(6,1080,445+wave,368);pad(398,816,1.8,false,false,.4);sprite(2,398,812,340)}
  cap9(scene==='bigBrother'?'文化部長':'広報部長',855);break
 case 'ending':
  firstSky();g.fillStyle='#04182b61';g.fillRect(0,0,W,H)
  battleText('水 鏡 の 声',836,483,126,'#fff4c2')
  battleText('第 一 章　　完',836,624,57,'#befff2')
  for(let i=0;i<3;i++)spark(733+102*i,279,27);break
 }
 if(phase!=='talk')return
 let [actor,words]=lines[lineNo],m=actor==='ミナモ'
 if(actor!==frogVoice&&!m)return
 if(['firstSky','noodle','ice','iceMagic','teamFrog','turtle','gate','trouble','cleared','reflection','pondPair','alone','mirror'].includes(scene)){
  const pair=scene==='pondPair',right=pair&&m
  let x=right?1240:scene==='reflection'?817:scene==='firstSky'||scene==='noodle'?327:scene==='turtle'?243:409
  if(scene==='turtle'||(!pair&&m)){
   if(!m){pad(194,873,1.17,false,false,2);sprite(2,204,865,198)}
   else{pad(1420,886,1.1,false,false,2);sprite(0,1415,884,185);x=1420}
  }
  let msg=words
  if(!msg.includes('|')&&[...msg].length>13){let n=Math.ceil([...msg].length/2);msg=[...msg].slice(0,n).join('')+'|'+[...msg].slice(n).join('')}
  const y=pair||scene==='alone'?425:scene==='reflection'?436:scene==='turtle'||m?665:scene==='firstSky'?663:scene==='noodle'?554:scene==='iceMagic'||scene==='ice'||scene==='teamFrog'||scene==='mirror'?413:488
  faceBubble(msg,x,y,t-lineTime,words.includes('！？'),false,m)
 }
}

const civilArt=new Image();civilArt.src="assets/images/civilArt.webp";art.push(civilArt);const sceneArt=new Image();sceneArt.src="assets/images/sceneArt.webp";art.push(sceneArt);const schoolArt=new Image();schoolArt.src="assets/images/schoolArt.png";art.push(schoolArt);


/* Dialogue-first remake. Scene boundaries are saved, words stay outside art. */
const book0=parseScript(FULL0),book1=parseScript(FULL1)
let loc='片柳小学校',minutes=930,storyStage='',mapMove=null,portalAge=null,portalStart=0
const spots=[[1125, 531], [897, 571], [725, 426], [541, 470], [497, 442]]
const mapNames=['片柳小学校','東の水路','谷の湧き水','薬師堂の手前','薬師堂']
const path0=[[1125, 531], [1088, 549], [1041, 583], [955, 571], [897, 571], [892, 507], [890, 389], [820, 398], [769, 411], [725, 426], [680, 436], [623, 447], [570, 459], [541, 470], [506, 464], [497, 442]]
const wetSpots=[[1232,458],...spots.slice(1)]
const gateNames=['池のほとり','一の田','二の田','三の田','薬師堂']
const roads1=[[wetSpots[0],...path0.slice(0,5)],path0.slice(4,10),path0.slice(9,14),path0.slice(13)]
function parseScript(s){let result={},k;for(const line of s.trim().split('\n')){
 if(line.startsWith('@')){let [id,pic,clock,place,goal]=line.slice(1).split('|');k={id,pic,clock:+clock,place,goal,lines:[]};result[id]=k}
 else if(line.trim())k.lines.push(line.split('|'))
 }return result}
const seq0=['school','trail','team','east','eastDone','drumTalk','drumDone','valley','valleyDone','watch','chair','marked','last','still','clock','puddle','gold','pull','dive']
const seq1=['pond','minamo','deja','iceMeet','mirror','turtle','five','enemy','mission','field1','fight1','win1','bond','pr','echo','culture','field2','fight2','win2','field3','fight3','win3','return','echo2','endEnemy','done']
const actorId=s=>{
 if(s==='H')return chapter?frogVoice:name
 if(s==='?'||s==='M')return s==='?'?'？？？':'ミナモ'
 if(s==='G')return '女の子'
 if(s==='C')return '会長'
 if(s==='CT')return '亀の会長'
 if(/^[VAB]\d+$/.test(s)){let n=+s.slice(1);return s[0]==='A'?folios[n][0]:ordinary[n]}
 return s
}
function storyName(s){return s.replaceAll('{name}ちゃーん',name+(row?'くーん':'ちゃーん')).replaceAll('{name}ちゃん',name+(row?'くん':'ちゃん')).replaceAll('{name}',name)}
function spokenPunctuation(s){return /[。！？!?…―ー～〜♪」』）)\s]$/.test(s)?s:s+'。'}
function expand(entry){
 return entry.lines.map(([s,words,pic,focus,mod])=>{
  const i=focus==null||focus===''?undefined:Number(focus)
  const l=[actorId(s),storyName(words).replaceAll('{self}',row?'ぼく':'わたし'),' ',pic,i]
  l[2]='';l.role=s
  if(mod==='meet'||mod==='magic'){l.page=i;l.magic=mod==='magic'}
  if(mod&&Number.isFinite(+mod))l.portal=+mod
  return l
 })
}
function showClock(){const v=Math.floor(minutes),time=String(Math.floor(v/60)).padStart(2,'0')+':'+String(v%60).padStart(2,'0')
 text('clockLine',chapter?((/^(地上|現実の御蔵)/.test(loc))?loc+'　｜　17:17 のあと':loc==='空の城'?'異世界　｜　空の城':'異世界の御蔵　｜　'+loc):'夏祭りの前日　'+time+'　｜　'+loc)
 $('clockLine').hidden=!inStory&&phase!=='openingShow'
}
function saveStory(id){storyStage=id;growth.storyStage=id;growth.storyChapter=chapter;growth.minutes=minutes;checkpoint()}
function runScene(id,done,save=true){
 let entry=(chapter?book1:book0)[id];if(!entry)throw Error('Scene '+id)
 if(!chapter)minutes=entry.clock
 loc=entry.place;portalAge=null;who=chapter&&entry.clock>0?entry.clock-1:-1;if(chapter&&entry.clock>=0&&!['echo','echo2','enemy','endEnemy'].includes(id))growth.fieldAt=entry.clock
 set('talk',entry.pic,chapter?oneTitle:zeroTitle);showClock();setGoal(entry.goal)
 if(save)saveStory(id)
 // Persist the gate only at the moment the keeper actually opens it.
 talk(expand(entry),done)
}
function showLine(){
 const l=lines[lineNo], [actor,words,button,pic,focus]=l
 if(pic){scene=pic;if(pic!=='portal0')portalAge=null}
 if(Number.isInteger(focus))who=focus
 // A still portrait belongs to its speaker, never a different character.
 if(scene==='dayCard'||scene==='awakenCard'){
  const role=l.role
  if(storyStage==='field3'&&!l.magic&&lineNo<17)scene='dayCard';
  if(/^[VAB]\d+$/.test(role||'')){who=+role.slice(1);if(scene==='dayCard'&&(growth.awoken&1<<who)&&role[0]==='A')scene='awakenCard'}
 }
 if(l.portal!=null){portalAge=l.portal;portalStart=t;age0=portalAge}
 if(chapter&&['map1all','gateOpen'].includes(scene)&&/^win[123]$/.test(storyStage)){growth.waterShown=+storyStage.slice(-1);checkpoint()}
 if(storyStage==='valley'&&words.startsWith('八十九枚……')){growth.branchDone=true;checkpoint()}
 learn(l);lineTime=t
 if(l.role==='M'||l.role==='?')$('speaker').className='water';else if(l.role==='H')$('speaker').className='me';else $('speaker').className=''
 const acts=[[button||'次へ　›',next,'hot']]
 if(lineNo>0)acts.push(['一つ前',()=>{lineNo--;let e=(chapter?book1:book0)[storyStage];if(e){scene=e.pic;who=chapter&&e.clock>0?e.clock-1:-1;for(let j=0;j<lineNo;j++){if(lines[j][3])scene=lines[j][3];if(Number.isInteger(lines[j][4]))who=lines[j][4]}}showLine()},'alt'])
 if(lines.length-lineNo>1)acts.push(['この場面をスキップ',()=>skipTalk(0),'alt'])
 panel(actor===frogVoice?name+'（カエル）':actor,words.replaceAll('|',''),acts,(lineNo+1)+' / '+lines.length+(l.page!=null?'　｜　仲間図鑑に登録':''))
 portrait(l)
}
function skipTalk(mode){for(let i=lineNo;i<lines.length;i++)learn(lines[i]);if(storyStage==='valley')growth.branchDone=true;if(/^win[123]$/.test(storyStage))growth.waterShown=+storyStage.slice(-1);after()}
function portrait(l){
 const cv=$('talkPortrait'),d=cv.getContext('2d'),role=l.role
 cv.hidden=false;cv.className=role==='H'?'heroFace':role==='M'||role==='?'?'minamoFace':''
 d.clearRect(0,0,cv.width,cv.height)
 if(role==='H'){if(!chapter&&['school','trail','team','east','eastDone','drumTalk','drumDone','valley','valleyDone','watch','chair','marked','last','still','clock','puddle','gold','pull','dive'].includes(storyStage)&&!(storyStage==='dive'&&lineNo>=4))square(d,schoolArt,row?520:231,row?212:183,300,300,0,0,cv.width);else square(d,people,row?443:119,row?65:85,256,256,0,0,cv.width);return}
 if(role==='M'||role==='?'){drawHead(d,12,true,0,0,cv.width);return}
 if(role==='C'||role==='CT'){drawHead(d,13,role==='CT',0,0,cv.width);return}
 if(/^[VAB]\d+$/.test(role||'')){let i=+role.slice(1);drawHead(d,i,role[0]==='A'||role[0]==='B'&&!!(growth.awoken&1<<i),0,0,cv.width);return}
 if(role==='金色のカエル'){square(d,frog,742,113,418,418,0,0,cv.width);return}
 if(role==='G'){square(d,schoolArt,900,265,270,270,0,0,cv.width);return}if(role==='子ども'){square(d,schoolArt,520,212,300,300,0,0,cv.width);return}
 if(role==='班長'){square(d,schoolArt,1134,133,297,297,0,0,cv.width);return}
 cv.hidden=true
}
function square(ctx,img,sx,sy,sw,sh,x,y,w){
 if(img===day0||img===civilArt){sx*=2;sy*=2;sw*=2;sh*=2;}
 const fixed=img===a||img===shell,bw=fixed?1350:img.width,bh=fixed?760:img.height;
 const side=Math.min(sw,sh);sx=clamp(sx+(sw-side)/2,0,bw-side);sy=clamp(sy+(sh-side)/2,0,bh-side)
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';if(fixed)ctx.drawImage(img,sx*img.width/bw,sy*img.height/bh,side*img.width/bw,side*img.height/bh,x,y,w,w);else ctx.drawImage(img,sx,sy,side,side,x,y,w,w)
}
const ordinaryCrop={5:[155,7,460,460],6:[924,2,460,460],9:[182,514,460,460],10:[903,514,460,460]}
function drawHead(ctx,i,magic,x,y,w){
 ctx.save();ctx.beginPath();ctx.arc(x+w/2,y+w/2,w/2,0,TAU);ctx.clip();ctx.fillStyle='#295467';ctx.fillRect(x,y,w,w)
 if(!magic&&ordinaryCrop[i])square(ctx,civilArt,...ordinaryCrop[i],x,y,w)
 else if(i<5){
  let centers=magic?[210,503,811,1110,1450]:[173,403,666,901,1154]
  let side=magic?283:244,top=magic?[67,54,13,86,82][i]:[54,52,12,66,57][i]
  square(ctx,magic?b:a,centers[i]-side/2,top,side,side,x,y,w)
 }else if(i===11&&!magic)square(ctx,culture,505,48,419,419,x,y,w)
 else if(i===12)square(ctx,frog,83,72,476,476,x,y,w)
 else if(i===13){if(magic)square(ctx,shell,304,314,380,380,x,y,w);else square(ctx,day0,248,474,353,353,x,y,w)}
 else square(ctx,crew,(i-5)%4*443.5,Math.floor((i-5)/4)*443.5,443,443,x,y,w)
 ctx.restore()
}
// The in-game illustration is always rectangular and undistorted.
function drawFill(ctx,img,sx,sy,sw,sh,x,y,w,h){let scale=Math.max(w/sw,h/sh),ww=w/scale,hh=h/scale;ctx.drawImage(img,sx+(sw-ww)/2,sy+(sh-hh)/2,ww,hh,x,y,w,h)}
function drawPersonCard(i,magic){
 if(!magic&&ordinaryCrop[i]){
  let sx=(i===6||i===10)?768:0,sy=i>=9?512:0
  g.drawImage(civilArt,sx*2,sy*2,1536,1536*H/W,0,0,W,H)
  return true
 }
 if(i===11&&!magic){drawFill(g,culture,0,0,culture.width,culture.height,0,0,W,H);return true}
 if(i<5){
  const im=magic?b:a,center=(magic?[210,503,811,1110,1450]:[173,403,666,901,1154])[i]*(magic?1:im.width/1350)
  drawFill(g,im,0,0,im.width,im.height,0,0,W,H);g.fillStyle='#0a2838aa';g.fillRect(0,0,W,H)
  let sw=im.width/5.15,sh=im.height,sx=clamp(center-sw/2,0,im.width-sw),dw=sw*H/sh
  g.drawImage(im,sx,0,sw,sh,(W-dw)/2,0,dw,H)
  return true
 }
 if(magic&&i>=5&&i<12){
  let sx=(i-5)%4*443.5,sy=Math.floor((i-5)/4)*443.5
  // Square close-ups are shown within the landscape, with no forced stretch.
  drawFill(g,canal,0,0,canal.width,canal.height,0,0,W,H);g.fillStyle='#07223691';g.fillRect(0,0,W,H)
  g.drawImage(crew,sx,sy,443.5,443.5,(W-H)/2,0,H,H);return true
 }
 return false
}
function faceBubble(){} // Speech never covers an illustration.
function halo(i,x,y,r){
 let magic=!!(growth.awoken&1<<i),side=r*2,cv=i===1&&!magic?day0:i===11||i===6?crew:null
 if(!cv){drawHead(g,i,magic,x-r,y-r,side);return}
 glow(x,y,r*1.22,'#b6f8ff67')
 g.save();g.beginPath();g.roundRect(x-r,y-r,side,side,30);g.clip()
 if(i===1)drawFill(g,day0,1672,0,1672,940,x-r,y-r,side,side)
 else{let j=i-5;drawFill(g,crew,j%4*443.5,Math.floor(j/4)*443.5,443.5,443.5,x-r,y-r,side,side)}
 g.restore()
}
function tile0(i){
 if(i===0){drawFill(g,culture,0,0,culture.width,culture.height,0,0,W,H)
 let x=1054,y=149;oval(x,y,26,26,'#f4ead4','#746968',3)
 for(let j=0;j<12;j++){let a=j*TAU/12;line(x+Math.sin(a)*21,y-Math.cos(a)*21,x+Math.sin(a)*24,y-Math.cos(a)*24,'#554b40',2)}
 let hr=(minutes%720)/720*TAU,m=(minutes%60)/60*TAU
 line(x,y,x+14*Math.sin(hr),y-14*Math.cos(hr),'#3e3732',3);line(x,y,x+19*Math.sin(m),y-19*Math.cos(m),'#3e3732',2);return}
 drawFill(g,day0,i%2*1672,Math.floor(i/2)*942,1672,940,0,0,W,H)
 if(i===1)sideTrail()
 if(i===2)stepTrail()
 if(i===3)puddleTrail()
}
// One schematic map is shared by all the real-world route tasks.
function measurePath(path){let segments=[],len=0;for(let i=1;i<path.length;i++){let a=path[i-1],b=path[i],d=Math.hypot(b[0]-a[0],b[1]-a[1]);segments.push({a,b,d,start:len});len+=d}return {segments,len}}
const measured=measurePath(path0)
function along(m,d){
 const p=m.segments.find(v=>d<=v.start+v.d)||m.segments.at(-1),q=clamp((d-p.start)/p.d,0,1)
 return [p.a[0]+(p.b[0]-p.a[0])*q,p.a[1]+(p.b[1]-p.a[1])*q,Math.atan2(p.b[1]-p.a[1],p.b[0]-p.a[0])+Math.PI/2]
}
const allPrints=Array.from({length:Math.floor(measured.len/24)},(_,j)=>along(measured,12+j*24))
const eastHoles=holesAt(4),valleyHoles=holesAt(9);function holesAt(i){let d=measured.segments.find(p=>p.a===path0[i]).start,k=Math.round((d-12)/24)-2;return Array.from({length:5},(_,j)=>clamp(k+j,0,allPrints.length-1))}
const distances0=spots.map(([x,y])=>{let seg=measured.segments.find(v=>v.a[0]===x&&v.a[1]===y);return seg?seg.start:measured.len})
const branch=[[1125, 531], [1115, 577], [1131, 618], [1164, 687]]
const landmark=[[1164, 687, "片柳公民館"], [381, 566, "わが津"], [563, 634, "片柳郵便局"], [803, 773, "東新井"], [295, 608, "県道214号"]]
function road(ctx,points,w,color){ctx.save();ctx.lineWidth=w;ctx.strokeStyle=color;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();ctx.restore()}
function makeMapBackground(){
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const ctx=cv.getContext('2d')
 let grad=ctx.createLinearGradient(0,0,W,H);grad.addColorStop(0,'#d0dfb4');grad.addColorStop(1,'#a3be92');ctx.fillStyle=grad;ctx.fillRect(0,0,W,H)
 ctx.save();ctx.scale(W/1500,H/840);ctx.translate(108,-126);ctx.scale(.18,.18)
 function polygon(flat,fill,stroke){if(flat.length<6)return;ctx.beginPath();ctx.moveTo(flat[0],flat[1]);for(let j=2;j<flat.length;j+=2)ctx.lineTo(flat[j],flat[j+1]);ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke()}}
 for(let a of geo.R)polygon(a,'#f5efe0','#a7afa0')
 for(let a of geo.WE)polygon(a,'#8bc0cb','#809fa2')
 for(let i=0;i<geo.B.length;i+=5){let [x,y,w,h,r]=geo.B.slice(i,i+5);ctx.save();ctx.translate(x,y);ctx.rotate(r*Math.PI/180);ctx.fillStyle='#7b88715b';ctx.fillRect(-w/2+5,-h/2+7,w+3,h+4);ctx.fillStyle=['#8c9baa','#b29a8c','#a7a0a0','#c0aa90','#9ba49c','#8b9a9d'][i%6];ctx.fillRect(-w/2,-h/2,w,h);ctx.fillStyle='#ffffff35';ctx.fillRect(-w/2,-h/2,w,h*.46);ctx.strokeStyle='#74796e';ctx.lineWidth=1.3;ctx.strokeRect(-w/2,-h/2,w,h);ctx.restore()}
 ctx.restore()
 // Public buildings and selected paths are emphasized, with no invented broad rivers.
 ctx.strokeStyle='#fff8d9';ctx.lineWidth=3;ctx.strokeRect(8,8,W-16,H-16)
 return cv
}
let mapBg=null,mapFocus=null
function labelMap(s,x,y,color='#142e35',size=39){
 g.save();g.font='bold '+size+'px "Noto Sans CJK JP",sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=8;g.strokeStyle='#f4f3df';g.strokeText(s,x,y);g.fillStyle=color;g.fillText(s,x,y);g.restore()
}
function mapNode(x,y,label,current,index){
 oval(x,y,12,12,current?'#ff8854':'#285a77','#fff7c7',3)
 if(current){oval(x,y,30+3*Math.sin(t*5),30+3*Math.sin(t*5),null,'#f8995a',5)}
 let ox=[120,45,-45,90,-95][index]||0,oy=[-70,70,-85,95,-82][index]||0;labelMap(label,x+ox,y+oy,current?'#9a371f':'#153646',32)
}
function footDone(j){if(eastHoles.includes(j))return j-eastHoles[0]<(growth.eastCount||0);if(valleyHoles.includes(j))return j-valleyHoles[0]<(growth.valleyCount||0);return true}
function paintMap0(){
 if(!mapBg)mapBg=makeMapBackground();g.drawImage(mapBg,0,0)
 road(g,path0,27,'#bc935975');road(g,path0,16,'#fff7c9b0');road(g,branch,15,'#fff7c9b0');for(let [x,y,n] of landmark)labelMap(n,x,y,'#365949',26)
 for(let j=0;j<allPrints.length;j++){
  let [x,y,a]=allPrints[j]
  if(footDone(j)){foot0(x,y,a,.12,-1)}
  else {oval(x,y,11,11,'#716d5a5e','#fffaf0',3)}
 }
 for(let j=0;j<14;j++){let m=measurePath(branch),[x,y,a]=along(m,32+j*(m.len-50)/14);if(growth.branchDone||j<9)foot0(x,y,a,.09,-1);else oval(x,y,11,11,null,'#ffffffad',2)}
 if(growth.returnPlaced){let [x,y,a]=along(measured,measured.len-22);foot0(x,y+30,a+Math.PI,.23,growth.mark0)}
 const idx=mapMove?mapMove.to:Math.max(0,mapNames.indexOf(loc))
 spots.forEach(([x,y],i)=>mapNode(x,y,mapNames[i],i===idx,i))
 if(mapMove){const d=distances0[mapMove.from]+(distances0[mapMove.to]-distances0[mapMove.from])*mapMove.p,[x,y]=along(measured,d);positionPin(x,y)}
 else{let [x,y]=spots[idx]||spots[0];positionPin(x,y)}
 box(24,25,640,108,'#173747ed',19,'#e9ddab');battleText('夏祭り　薬師堂への道しるべ',344,94,36,'#fff1c2')
 box(23,844,980,72,'#173747eb',16);battleText('黄色：貼った足あと　　白丸：まだ貼っていない場所',513,891,35,'#fff7d1')
}
function positionPin(x,y){oval(x,y-50,28,28,'#f28445','#fff7e1',5);g.fillStyle='#f28445';g.beginPath();g.moveTo(x-15,y-34);g.lineTo(x+15,y-34);g.lineTo(x,y-8);g.fill();oval(x,y-50,10,10,'#fff5d4')}
function paintClose(){
 if(!mapBg)mapBg=makeMapBackground();let group=step0===1?eastHoles:valleyHoles
 const points=group.map(j=>allPrints[j]),[cx,cy]=points[2],scale=3.1
 // Zoom the same continuous route, not a new unconnected road.
 let dx=W/2-cx*scale,dy=H/2-cy*scale
 mapFocus={dx,dy,scale}
 g.save();g.translate(dx,dy);g.scale(scale,scale)
 g.drawImage(mapBg,0,0);road(g,path0,27,'#bc935975');road(g,path0,16,'#fff7c9b0')
 for(let j=0;j<allPrints.length;j++){let [x,y,a]=allPrints[j];if(footDone(j))foot0(x,y,a,.12,-1);else{oval(x,y,10,10,'#948a6f66','#ffffff',3);if(phase==='paste0'&&group[placed]===j){glow(x,y,42,'#ffce54');oval(x,y,13,13,null,'#ffdd53',4);battleText('＋',x,y+10,29,'#fff')}}}
 g.restore()
 box(25,25,730,110,'#173747ed',19,'#e9ddab');battleText(step0===1?'東の水路　右に曲がる角':'谷の湧き水　橋の上',390,92,45,'#fff3c8')
 box(28,817,1616,90,'#173747eb',15);battleText('黄色い足あとを５枚つなげよう　　'+(step0===1?growth.eastCount||0:growth.valleyCount||0)+' / 5',836,875,45,'#fff3c9')
}
function paintMap1(){
 if(!mapBg)mapBg=makeMapBackground();g.drawImage(mapBg,0,0);g.fillStyle='#0a386865';g.fillRect(0,0,W,H)
 let wet=growth.waterShown||0
 for(let i=0;i<4;i++){const road0=roads1[i],open=i<3?wet>=i+1:wet===3
  road(g,road0,35,'#183c54');road(g,road0,25,open?'#39cadd':'#8e8f83')
  if(open){let m=measurePath([...road0].reverse());for(let j=0;j<Math.floor(m.len/65);j++){let [x,y,a]=along(m,(j*65+(t*67)%65)%m.len);g.save();g.translate(x,y);g.rotate(a);g.fillStyle='#d5fff7';g.beginPath();g.moveTo(-7,12);g.lineTo(0,-12);g.lineTo(7,12);g.lineTo(0,5);g.fill();g.restore()}}
 }
 for(let j=1;j<=3;j++){let [x,y]=wetSpots[j];box(x+12,y-64,56,45,wet>=j?'#3da9a4':'#863b65',6,'#fff1b3');battleText(wet>=j?'開':'閉',x+40,y-32,26,'#fff')}
 let idx=mapMove?mapMove.to:Math.max(0,gateNames.indexOf(loc)>=0?gateNames.indexOf(loc):growth.fieldAt||0)
 for(let j=0;j<5;j++)mapNode(...wetSpots[j],gateNames[j],j===idx,j)
 if(mapMove){let route=mapMove.from<mapMove.to?roads1.slice(mapMove.from,mapMove.to).flat():roads1.slice(mapMove.to,mapMove.from).flat().reverse();route=route.filter((a,i)=>i===0||a[0]!==route[i-1][0]||a[1]!==route[i-1][1]);let m=measurePath(route);positionPin(...along(m,m.len*mapMove.p))}
 else positionPin(...wetSpots[idx])
 for(let [x,y,n] of landmark.slice(0,3))labelMap(n,x,y,'#21465c',25)
 box(24,25,650,107,'#11375aeb',20,'#beeaff');battleText('もうひとつの御蔵　水路地図',350,94,40,'#e6faff')
 box(28,844,1080,72,'#16364beb',16);battleText('水門 '+wet+' / 3　｜　開いた水門から池へ水が戻る',565,892,36,'#d7fffc')
}
function routeScene(){
 if(['turnRoad','curveDone','valleyGap','valleyDone'].includes(scene)){let old=step0;step0=scene.startsWith('valley')?2:1;paintClose();step0=old}
 else if(scene==='steps0'){tile0(2)}
 else paintMap0()
}
function groundMap0(){paintMap0()}
function travel(from,to,arrival,onArrive){
 const names=chapter?gateNames:mapNames,old=minutes
 loc=names[from];mapMove={from,to,p:0,old,arrival,done:onArrive,start:t}
 set('travelMap',chapter?'map1all':'route0',chapter?oneTitle:zeroTitle)
 setGoal(names[from]+'　→　'+names[to]);showClock()
 panel('移動中',chapter?'水辺の道をたどって進もう。':'黄色い足あとをたどって '+names[to]+' へ。',[['到着する',finishTravel,'hot']],'地図上を移動しています。')
}
function finishTravel(){if(!mapMove)return;let m=mapMove;mapMove=null;if(!chapter)minutes=m.arrival;loc=(chapter?gateNames:mapNames)[m.to];showClock();m.done()}
function stage0(id){
 chapter=0;growth.stop0=['school','trail','team'].includes(id)?0: ['east','eastDone','drumTalk','drumDone'].includes(id)?1:['valley','valleyDone'].includes(id)?2:id==='watch'?3:['chair','marked','last'].includes(id)?4:id==='dive'?6:5
 if(id==='team')return runScene(id,()=>travel(0,1,955,()=>stage0('east')))
 if(id==='east')return runScene(id,()=>{step0=1;placed=growth.eastCount||0;pastePanel()})
 if(id==='drumTalk')return runScene(id,()=>{beats=0;drumPanel()})
 if(id==='drumDone')return runScene(id,()=>travel(1,2,980,()=>stage0('valley')))
 if(id==='valley')return runScene(id,()=>{growth.branchDone=true;step0=2;placed=growth.valleyCount||0;pastePanel()})
 if(id==='valleyDone')return runScene(id,()=>travel(2,3,1005,()=>stage0('watch')))
 if(id==='watch')return runScene(id,()=>travel(3,4,1015,()=>stage0('chair')))
 if(id==='chair')return runScene(id,chooseMark)
 if(id==='marked')return runScene(id,()=>{set('sign','signed0');setGoal('薬師堂　｜　最後の一枚を貼ろう');panel(name,'学校の方に向けて貼ろう。',[['貼る',placeLast,'hot'],['選び直す',chooseMark,'alt']])})
 if(id==='still')return runScene(id,investigate0)
 if(id==='clock'||id==='puddle'||id==='gold')return runScene(id,()=>{if((growth.clues0||0)===7)stage0('pull');else investigate0()},false)
 if(id==='dive')return runScene(id,()=>{growth.stop0=7;saveStory('opening');beginOP0()})
 const next=seq0[seq0.indexOf(id)+1];runScene(id,()=>stage0(next))
}
function intro(){stage0('school')}
function pastePanel(){
 set('paste0',step0===1?'turnRoad':'valleyGap');let left=(step0===1?100:6)-placed
 setGoal(mapNames[step0]+'　｜　貼った数 '+placed+' / 5　・　手元に '+left+' 枚')
 panel(step0===1?ordinary[1]:'班長','白丸の「＋」を押して足あとを貼ってね。',[['１枚貼る',paste,'hot']],'地図の上でも貼れます。')
 if(placed>=5)stage0(step0===1?'eastDone':'valleyDone')
}
function paste(){if(phase!=='paste0')return;placed++;growth[step0===1?'eastCount':'valleyCount']=placed;stampTime=t;drumSound(true,true);checkpoint();if(placed>=5)return stage0(step0===1?'eastDone':'valleyDone');pastePanel()}
function strike(){if(phase!=='drum')return;beats++;stampTime=t;drumSound(true);if(beats<2)return drumPanel();stage0('drumDone')}
function sign(i){growth.mark0=i;checkpoint();stage0('marked')}
function placeLast(){if(phase!=='sign')return;growth.returnPlaced=true;growth.returnMark=true;checkpoint();drumSound(true,true);stage0('last')}
function investigate0(){loc='薬師堂';minutes=1037;showClock();saveStory('inspect');set('look0','inspect0',zeroTitle);let k=growth.clues0||0;setGoal('石段で異変を調べる　'+clues0.filter((_,i)=>k>>i&1).length+' / 3');if(k===7)return stage0('pull');panel('午後５時１７分','気になる場所を調べよう。',clues0.map((s,i)=>[(k>>i&1?'✓ ':'')+s,()=>inspect0(i),k>>i&1?'alt':'hot']))}
function inspect0(i){if(phase!=='look0')return;growth.clues0=(growth.clues0||0)|(1<<i);checkpoint();stage0(['clock','puddle','gold'][i])}
function start(i){
 row=i;name=$('nm').value.trim()||(row?'ソラ':'ヒナ');chapter=0;inStory=true
 growth={met:0,awoken:0,clues0:0,eastCount:0,valleyCount:0,branchDone:false,returnPlaced:false};placed=0;step0=0;minutes=930;loc='片柳小学校'
 if(direct)prepareOne();else intro()
}
function resume(){
 inStory=true;({name,row,growth}=JSON.parse(JSON.stringify(saved)));chapter=growth.storyChapter||0;minutes=growth.minutes||930;placed=0;mapMove=null
 const id=growth.storyStage
 if(chapter)return stage1(id||'pond')
 if(id==='inspect')return investigate0()
 if(id==='opening')return beginOP0()
 stage0(book0[id]?id:'school')
}
function initOne(){
 chapter=1;inStory=true;Object.assign(growth,{stop0:7,episode:0,level:1,power:0,health:0,bond:0,open:0,waterShown:0,evades:0,trained:[]})
 if(!growth.returnPlaced){growth.eastCount=growth.valleyCount=5;growth.branchDone=growth.returnPlaced=true;growth.met=(1<<0)|(1<<1)|(1<<2)|(1<<3)|(1<<4)|(1<<5)|(1<<6)|(1<<11)|(1<<13)}
 stage1('pond')
}
function runOne(k){stage1(({0:'pond',6:'fight1',7:'win1',10:'fight2',11:'win2',13:'fight3',14:'win3',16:'done'})[k]||'pond')}
function stage1(id){
 chapter=1;inStory=true;fight=null;slowMode=!!growth.slow
 if(id==='done'){saveStory(id);return endOne()}
 if(/^fight[123]$/.test(id)){
  let i=+id.slice(-1)-1;loc=gateNames[i+1];growth.episode=[6,10,13][i];saveStory(id);showClock();return startFight(i)
 }
 if(!book1[id])id='pond'
 growth.episode=seq1.indexOf(id)
 if(id==='mission')return runScene(id,()=>travel(0,1,minutes,()=>stage1('field1')))
 if(id==='culture')return runScene(id,()=>travel(1,2,minutes,()=>stage1('field2')))
 if(id==='win1')return runScene(id,()=>upgradeStory(0,'bond'))
 if(id==='win2')return runScene(id,()=>upgradeStory(1,'field3',()=>travel(2,3,minutes,()=>stage1('field3'))))
 if(id==='win3')return runScene(id,()=>upgradeStory(2,'return',()=>travel(3,0,minutes,()=>stage1('return'))))
 const next=seq1[seq1.indexOf(id)+1];runScene(id,()=>stage1(next))
}
function upgradeStory(i,to,done){
 if(growth.trained?.includes(i)){if(done)done();else stage1(to);return}
 growth.waterShown=i+1;growth.open=i+1;checkpoint();set('upgrade','map1all',oneTitle)
 setGoal('Lv.'+growth.level+'　｜　水門 '+growth.open+' / 3')
 panel('成長する力を一つ選ぼう',i===0?'レベル２！　奥義ゲージが100％になると、二人で「御蔵水竜波」を使えるよ。':'次の冒険に備えよう。',[['攻撃 ＋5',()=>advance('power'),'hot'],['体力 ＋18',()=>advance('health'),'alt'],['きずな ＋1',()=>advance('bond'),'aid']],'きずなを伸ばすと援護や奥義が強くなるよ。')
 function advance(key){growth[key]++;(growth.trained??=[]).push(i);checkpoint();drumSound(true,true);if(done)done();else stage1(to)}
}
function battleEnd(win){
 const f=fight,i=f.index;battleState(win?'won':'lost');f.response='';f.attack=''
 if(!win){panel('ミナモ','深呼吸して、もう一度！　体力は全部戻るよ。',[['もう一度',()=>startFight(i),'hot'],['ゆっくり再挑戦',()=>{growth.slow=true;slowMode=true;startFight(i)},'alt']]);return}
 growth.evades+=f.evades;growth.level=i+2;growth.episode=[7,11,14][i];saveStory('win'+(i+1))
 setGoal(fields[i]+'　｜　霧を払った！')
 panel('勝利！　Lv.'+(i+1)+' → Lv.'+(i+2),['霧が晴れた！　小さな尾が二つ、門の向こうで動いた。','ほたる丸に、温かな光が戻ってきた！','水の底まで見える！　カニ将軍がそっとハサミを開いた。'][i],[['仲間の声を聞く',()=>stage1('win'+(i+1)),'hot']],'経験値 ＋100　・　反撃 '+f.evades+' 回　・　体力 ＋8　攻撃 ＋2')
}
function panel(actor,msg,buttons=[],note=''){basePanel(actor,msg,buttons,note);$('talkPortrait').hidden=true}
function render(){
 if(phase!=='openingShow'||!useFilm){g.fillStyle='#092b3b';g.fillRect(0,0,W,H)}
 g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high'
 if(scene==='map1all'){g.save();paintMap1();g.restore();return}
 if(['boxHelp','tableCarry','viceMeeting'].includes(scene)||scene==='last0'&&!row){
  let i=scene==='boxHelp'?0:scene==='tableCarry'?1:scene==='viceMeeting'?2:3
  if(i===0)drawFill(g,schoolArt,0,0,schoolArt.width,schoolArt.height,0,0,W,H);else drawFill(g,sceneArt,i%2*1672,Math.floor(i/2)*942,1672,940,0,0,W,H)
  if(scene==='last0'&&growth.returnPlaced)foot0(1108,820,Math.PI/2,.45,growth.mark0)
  return
 }
 if(!chapter&&['route0','startTrail','turnRoad','curveDone','valleyGap','valleyDone','steps0'].includes(scene)){
  g.save();routeScene();g.restore();return
 }
 if(scene==='dayCard'||scene==='awakenCard'){
  g.save();if(!drawPersonCard(who,scene==='awakenCard'))paintPage(g,who,scene==='awakenCard',reduced?3:t-lineTime,W,H,false)
  if(scene==='awakenCard'&&!reduced&&lines[lineNo]?.magic){let q=clamp((t-lineTime)/1.15,0,1);if(q<1){cast(836,941,q,920);g.save();g.globalAlpha=(1-q)*.52;g.fillStyle='#f1ffe4';g.fillRect(0,0,W,H);g.restore()}}
  g.restore();return
 }
 baseRender()
}
function step(dt){
 if($('mapDialog').open)return
 baseStep(dt)
 if(gal.open||$('journal').open||document.hidden)return
 if(phase==='travelMap'&&mapMove){
  let m=mapMove;m.p=clamp((t-m.start)/(reduced?1.1:6.5),0,1)
  if(!chapter)minutes=m.old+(m.arrival-m.old)*m.p;showClock()
  if(m.p>=1)finishTravel()
 }
 if(scene==='portal0'&&portalAge!=null&&phase==='talk'){age0=portalAge+Math.min(.35,(t-portalStart)*.16)}
}
function curtain0(){
 mapMove=null;portalAge=null;chapter=0;direct=false;fight=null;inStory=false
 set('home0','school0','第０章　〜　第１章');$('clockLine').hidden=true
 let acts=[['第０章から',pick,'hot'],['第１章から',startAtOne,'alt']]
 if(saved?.growth?.storyStage)acts.unshift(['つづきから',resume,'hot'])
 panel('異世界みくら冒険記','夏祭りの前日。黄色い足あとをたどった先には、もうひとつの御蔵が待っていた。',acts,'第０章「いつもの御蔵」 → 第１章「水鏡の声」　／　場面ごとに自動保存')
}
function showRouteDialog(){
 let cv=$('mapCanvas');mapPausedFilm=phase==='openingShow'&&!opFreeze;if(mapPausedFilm)opToggle();$('mapDialog').showModal();g.save()
 if(chapter)paintMap1();else paintMap0();g.restore()
 cv.getContext('2d').drawImage(c,0,0)
 text('mapCaption',chapter?'現実の御蔵と同じ位置関係をモチーフにした、異世界の水路。':'夏祭りの道しるべ。黄色い足あとが薬師堂までつながります。')
 if(phase!=='openingShow')render()
}
let mapPausedFilm=false;$('mapDialog').onclose=()=>{if(mapPausedFilm&&phase==='openingShow'&&opFreeze)opToggle();mapPausedFilm=false};$('mapBtn').onclick=showRouteDialog;$('mapExit').onclick=()=>$('mapDialog').close()
const initialClick=c.onclick
c.onclick=e=>{
 if(phase==='paste0'){
  let r=c.getBoundingClientRect(),X=(e.clientX-r.left)/r.width*W,Y=(e.clientY-r.top)/r.height*H
  let [x,y]=allPrints[(step0===1?eastHoles:valleyHoles)[placed]],m=mapFocus
  if(m&&Math.hypot(X-(x*m.scale+m.dx),Y-(y*m.scale+m.dy))<83)paste()
  return
 }
 if(phase==='travelMap')return
 initialClick(e)
}
$('book').onclick=()=>{
 if(phase==='openingShow'&&!opFreeze){bookPause=true;opToggle()}else bookPause=false
 text('subject',$('quest').textContent||(chapter?oneTitle:zeroTitle))
 let v=chapter?'水門 '+(growth.waterShown||0)+' / 3　｜　Lv.'+(growth.level||1)+'\n池 → 一の田 → 二の田 → 三の田 → 池\n三つの水門を開け、会長さんを助けに行こう。':'片柳小学校 → 東の水路 → 谷の湧き水 → 薬師堂の手前 → 薬師堂\n\n曲がり角 '+(growth.eastCount||0)+' / 5　／　橋 '+(growth.valleyCount||0)+' / 5\n'+(growth.returnPlaced?'帰り道の目印「'+stamp0[growth.mark0]+'」は学校の方を向いている。':'百枚を届け、道しるべをつなげよう。')
 if(chapter)v+='\n\n狙うのは住民ではなく霧。攻撃・吸い取り・援護を使い、金色の帯で「かわす」を押そう。'
 text('log',v);text('access','場面の先頭から再開できます。');$('routeTab').hidden=false
 $('routeTab').onclick=()=>{$('journal').close();showRouteDialog()}
 $('pace').hidden=!chapter;$('pace').textContent='ゆっくりモード　'+(slowMode?'オン':'オフ')
 $('pace').onclick=()=>{growth.slow=slowMode=!slowMode;checkpoint();$('pace').textContent='ゆっくりモード　'+(slowMode?'オン':'オフ')}
 $('journal').showModal()
}

const revArt0=new Image();revArt0.src="assets/images/revArt0.webp";art.push(revArt0);
const revArt1=new Image();revArt1.src="assets/images/revArt1.webp";art.push(revArt1);
const revArt2=new Image();revArt2.src="assets/images/revArt2.webp";art.push(revArt2);
const revArt3=new Image();revArt3.src="assets/images/revArt3.webp";art.push(revArt3);
// Revision: the story is unchanged except the restaurant exchange. Art changes follow the dialogue.
function atlas(ctx,im,i,x=0,y=0,w=W,h=H){let sw=im.width/2,sh=im.height/2;drawFill(ctx,im,i%2*sw+4,Math.floor(i/2)*sh+4,sw-8,sh-8,x,y,w,h)}
function atlasBG(im,i){atlas(g,im,i)}
const prevRender=render,prevCard=drawPersonCard,prevHead=drawHead,prevPic=onePic,prevFriend=friendArt,prevTile=tile0
// Friendly presentation of the everyday team without an impossible sky castle.
drawPersonCard=function(i,magic){
 if(i<5&&!magic){
  atlasBG(revArt0,0);g.fillStyle='#092a3990';g.fillRect(0,0,W,H)
  let sw=revArt0.width/2,sh=revArt0.height/2;let cx=[.145,.322,.5,.69,.855][i]*sw;let w=sw*.19;drawFill(g,revArt0,Math.max(0,cx-w/2),0,w,sh,(W-w*H/sh)/2,0,w*H/sh,H)
  return true
 }
 if(i<5&&magic){
  drawFill(g,pond,0,0,pond.width,pond.height,0,0,W,H);g.fillStyle='#0b30466b';g.fillRect(0,0,W,H)
  const centers=[210,503,811,1110,1450],sw=b.width/5.15,sh=b.height,dx=sw*H/sh
  g.drawImage(b,clamp(centers[i]-sw/2,0,b.width-sw),0,sw,sh,(W-dx)/2,0,dx,H);return true
 }
 return prevCard(i,magic)
}
drawHead=function(ctx,i,magic,x,y,w){
 // Keep the original exact face portraits; no fantasy background is visible in a close crop.
 if(i===11&&magic){let sw=revArt1.width/2,sh=revArt1.height/2;let side=sh*.57;square(ctx,revArt1,sw+sw*.49-side/2,sh*.04,side,side,x,y,w);return}
 return prevHead(ctx,i,magic,x,y,w)
}
function fieldBG(i,clear=false){if(clear&&i<2)atlasBG(revArt3,i);else atlasBG(revArt2,i===2&&clear?3:i)}
friendArt=function(i,clear){
 if(i<0||i>2)return prevFriend(i,clear)
 fieldBG(i,clear&&(growth.waterShown||0)>=i+1)
 if(!clear){g.fillStyle='#20134436';g.fillRect(0,0,W,H)}
 let spec=marshEnemies[i],[u,v,w,h]=spec.art
 function monster(x,y,hh){g.drawImage(monsters,u,v,w,h,x-hh*w/h/2,y-hh,hh*w/h,hh)}
 let z=Math.sin(t*3)*7
 if(!(i===1&&moodSprite(clear?'firefly-happy':'firefly-unlit',1160,755+z,330))&&!(i===2&&clear&&moodSprite('crab-happy',1060,850+z,315)))monster(i===2?1060:1160,(i===2?850:755)+z,i===2?315:330)
 if(!clear)for(let j=0;j<9;j++){let a=t*.85+j*2.4;glow(1160+190*Math.cos(a),515+126*Math.sin(a*2),100,'#ae60ef90')}
 else for(let j=0;j<8;j++)spark(900+j*73,385+60*Math.sin(t+j),12)
 if(i===0){monster(clear?935:1470,815,105);monster(clear?1050:1560,855,95)}
 if(i===1&&clear){glow(1160,570,155,'#ffd679');buddy(0,1290,466,142)}
 sprite(2,300,820,210);sprite(0,505,860,145)
 if(phase!=='talk'||![frogVoice,'ミナモ'].includes(lines[lineNo][0])){box(38,30,610,72,'#051831e6',18,'#acdbec');battleText((clear?'救出　◆　':'')+spec.name,343,81,44,'#fff5e0')}
}
onePic=function(){
 if(scene==='teamDay'){atlasBG(revArt3,3);return}
 if(scene==='vice0'||scene==='ice'){atlasBG(revArt1,0);return}
 if(scene==='familiar'){atlasBG(revArt1,3);return}
 if(scene==='groundEcho'){
  atlasBG(revArt0,3);glow(1098,795,106,'#ffdb637c');return
 }
 if(scene==='bigBrother'){atlasBG(revArt1,1);return}
 if(scene==='callPR'||scene==='awakenCard'&&who===6){atlasBG(revArt1,2);return}
 if(scene==='fieldTeam'){if(storyStage==='field3'||storyStage==='win3'&&lineNo<=10){if(!finePaint('field-closed'))fieldBG(2,false);if(phase==='talk'){const i=lines[lineNo]?.role==='B10'?10:9;g.save();box(58,150,320,330,'#092d41d9',20,'#f5d987');drawHead(g,i,true,93,162,250);battleText(ordinary[i],218,456,32,'#ffe6a8');g.restore()}return}if(!finePaint('field-awake'))atlasBG(revArt2,3);return}
 if(scene==='gateOpen'){
  let i=+storyStage.slice(-1)-1;fieldBG(i,true)
  // Stream of light and moving ripples indicate the gate's release.
  for(let j=0;j<9;j++){let p=(t*.45+j/9)%1;g.save();g.globalAlpha=Math.sin(p*Math.PI)*.7;oval(820+Math.sin(p*2)*100,380+p*480,25+65*p,5+12*p,null,'#c4ffff',4);g.restore()}
  return
 }
 if(scene==='gate'){fieldBG(0);return}
 return prevPic()
}
// Use ordinary town backgrounds in chapter zero. Show box lid until the child asks to see the interior.
render=function(){
 if(!chapter){
  if(scene==='last0'&&row){atlasBG(revArt3,2);return}
  if(scene==='steps0'){atlasBG(revArt0,2);return}
  if(scene==='drumDay'){atlasBG(revArt0,1);return}
  if(scene==='blueBox'){prevTile(2);box(824,284,727,540,'#69381b',30,'#ffcd87');box(851,311,674,486,'#996437',24,'#f5d29a');battleText('次の方へ',1188,585,75,'#ffecaf');return}
  if(scene==='openBox'){let old=scene;scene='blueBox';baseRender();scene=old;return}
  if(scene==='drum'){
   atlasBG(revArt0,1);g.fillStyle='#071f3288';g.fillRect(0,0,W,H)
   const X=1120,Y=460,r=288+(reduced||!beats?0:Math.max(0,1-(t-stampTime)*4)*24)
   oval(X,Y+30,r+25,r+25,'#783b23','#422517',8);oval(X,Y,r+17,r+17,'#a35b37','#f6d59e',9);oval(X,Y,r,r,'#ffe2b3','#633c25',8)
   for(let i=0;i<30;i++)oval(X+(r-21)*Math.cos(i*TAU/30),Y+(r-21)*Math.sin(i*TAU/30),7,7,'#64371a')
   battleText(beats===0?'祭':beats===1?'ドン！':'ドン ドン！',X,Y+33,beats===0?200:75,'#ffd28b')
   for(let i=0;i<2;i++)oval(X-42+84*i,850,24,24,i<beats?'#ffcc38':'#223036','#fff5cf',4)
   return
  }
 }
 if(chapter&&['fieldTeam','gateOpen','familiar','callPR','bigBrother','groundEcho','vice0','ice','gate','teamDay'].includes(scene)){onePic();return}
 if(chapter&&scene==='awakenCard'&&who===6){onePic();return}
 return prevRender()
}

const shrineScene=new Image();shrineScene.src="assets/images/shrineScene.webp";art.push(shrineScene);
const shrinePeople=new Image();shrinePeople.src="assets/images/shrinePeople.webp";art.push(shrinePeople);
const greenValley=new Image();greenValley.src="assets/images/greenValley.webp";art.push(greenValley);
const relic=new Image();relic.src="assets/images/relic.webp";art.push(relic);
const plungeContinuity=new Image();plungeContinuity.src='assets/images/plunge-continuity.webp';art.push(plungeContinuity);
const vortexScene=new Image();vortexScene.src="assets/images/vortexScene.webp";art.push(vortexScene);
const taikoEncoded="assets/audio/taikoEncoded.mp3";
const transformEncoded="assets/audio/transformEncoded.mp3";
// Continuity revision: only illustrations and sound effects, never script.
const continuityRender=render,continuityPic=onePic,continuityTile=tile0,continuityHead=drawHead,continuityCard=drawPersonCard,continuityDrum=drumSound,continuityOn=soundOn,continuityLine=showLine;
function fullPicture(im){drawFill(g,im,0,0,im.width,im.height,0,0,W,H)}
function shrinePlate(){
 fullPicture(shrineScene)
 // A continuous yellow trail on the right side of the stone steps.
 g.save();g.scale(1,.62)
 for(let [x,y,s,a] of [[1480,658,.32,-.1],[1445,570,.28,.1],[1495,511,.24,.1],[1455,447,.20,-.1],[1505,393,.17,.1],[1462,344,.15,-.1],[1515,303,.12,.1],[1490,265,.10,-.1]])festivalFoot(x,y/.62,a,s)
 g.restore()
 if(growth.returnPlaced||chapter){
  g.save();g.translate(1090,814);g.scale(1,.43);foot0(0,0,-1.3,.67,hasMark()?growth.mark0:0);g.restore()
 }
}
function shrineActors(kind){
 // Use the same camera, same stone paving and same puddle in both worlds.
 const src=[[200,0,325,466],[902,0,600,467],[89,472,565,469],[893,472,663,469]][kind];
 const h=kind===0?648:kind===3?610:665,w=h*src[2]/src[3],x=kind===0?155:kind===3?365:kind===1?215:260,y=798-h;
 oval(x+w*.49,790,w*.43,26,'#16201f65');
 if(kind===3){g.save();g.translate(x+w,0);g.scale(-1,1);g.drawImage(shrinePeople,...src,0,y,w,h);g.restore()}else g.drawImage(shrinePeople,...src,x,y,w,h);
}
function shrineShot(kind=0){shrinePlate();shrineActors(kind)}
function chestShot(open){
 shrineShot(0);
 const src=open?[962,12,751,854]:[72,211,718,619];
 const w=open?575:550,h=w*src[3]/src[2],x=840,y=744-h;
 oval(x+w*.52,743,w*.44,23,'#1a1b1d60');
 g.drawImage(relic,...src,x,y,w,h);
 if(open){glow(x+w*.51,y+h*.55,72+10*Math.sin(t*2),'#48c6ff38');spark(x+w*.55,y+h*.55,9+4*Math.sin(t*2))}
 // Old inscription on a small attached label, not a screen-sized panel.
 g.save();g.translate(x+w*.47,y+h*.83);g.rotate(.13);box(-106,-25,212,50,'#b49a6e',6,'#715234');g.font='bold 36px serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#40291c';g.fillText('次の方へ',0,0);g.restore()
}
function shrinePuddle(frogVisible=false,castle=false){
 shrineShot(row?2:1)
 if(castle){
   // Reflected silhouette from the original water-mirror shot, blended within the puddle.
   g.save();g.beginPath();g.ellipse(1370,814,197,82,-.12,0,TAU);g.clip();g.globalAlpha=.72;g.drawImage(day0,2252,1442,780,400,1170,728,405,168);g.restore()
 }
 if(frogVisible){sprite(1,1200,745,96);glow(1200,684,65,'#ffcc5340')}
 if(!reduced)ripple(1360,820,167)
}
tile0=function(i){if(i===2){shrineShot(0);return}return continuityTile(i)}
drawPersonCard=function(i,magic){
 if(!magic&&i===4){fullPicture(greenValley);return true}
 if(chapter&&storyStage==='field3'&&(i===9||i===10)){
  fieldBG(2);g.fillStyle='#102b3b44';g.fillRect(0,0,W,H)
  // Actual location remains visible. The portrait is an intentional introduction cut-in.
  const cx=836,cy=458,r=335;g.save();g.beginPath();g.arc(cx,cy,r+10,0,TAU);g.clip();drawHead(g,i,magic,cx-r,cy-r,r*2);g.restore();oval(cx,cy,r+10,r+10,null,'#f8d99e',7);return true
 }
 return continuityCard(i,magic)
}
drawHead=function(ctx,i,magic,x,y,w){
 if(i===4&&!magic){ctx.save();ctx.beginPath();ctx.arc(x+w/2,y+w/2,w/2,0,TAU);ctx.clip();square(ctx,greenValley,638,12,490,490,x,y,w);ctx.restore();return}
 return continuityHead(ctx,i,magic,x,y,w)
}
function fieldPair(i,clear=true){
 fieldBG(i,clear);let z=reduced?0:Math.sin(t*2.4)*4;
 sprite(2,315,792+z,210);
 sprite(0,490,840-z,145)
}
function mirrorInset(im,index,field){
 if(field>=0)fieldPair(field,field===0);else bothFrogs(true);
 let x=825,y=94,w=765,h=575;box(x-9,y-9,w+18,h+18,'#063b55cc',22,'#95ebee');
 g.save();g.beginPath();g.roundRect(x,y,w,h,15);g.clip();if(index===-1){if(im?.complete&&im.width)drawFill(g,im,0,0,im.width,im.height,x,y,w,h);else atlas(g,revArt1,1,x,y,w,h);}else atlas(g,im,index,x,y,w,h);g.restore();
 if(!reduced){oval(x+w/2,y+h+8,w*.42,23,null,'#64f4e988',4)}
}
onePic=function(){
 if(scene==='groundEcho'){shrineShot(3);glow(1090,814,90,'#ffcf4d68');spark(1090,801,17);return}
 if(scene==='pondPair'&&storyStage==='bond'){fieldPair(0,true);return}
 if(scene==='mirror'&&storyStage==='echo'){fieldPair(0,true);glow(1102,560,240,'#8feaff68');ripple(1100,724,270);return}
 if(scene==='callPR'||(scene==='awakenCard'&&who===6&&storyStage==='pr')){mirrorInset(revArt1,2,0);return}
 if(scene==='bigBrother'&&['culture','field2','win2'].includes(storyStage)){
  if(storyStage==='culture'&&!(growth.awoken&1<<11)){fieldPair(0,true);let im=fineArt['culture-before'];let x=825,y=94,w=765,h=575;box(x-9,y-9,w+18,h+18,'#063b55cc',22,'#95ebee');g.save();g.beginPath();g.roundRect(x,y,w,h,15);g.clip();if(im?.width)drawFill(g,im,0,0,im.width,im.height,x,y,w,h);g.restore();return}
  mirrorInset(fineArt['culture-awake'], -1,storyStage==='culture'?0:1);return
 }
 if(scene==='vice0'||scene==='ice'){mirrorInset(revArt1,0,-1);return}
 return continuityPic()
}
render=function(){
 g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high'
 if(!chapter){
  if(scene==='chair0'){shrineShot(0);return}
  if(scene==='blueBox'||scene==='openBox'){chestShot(scene==='openBox');return}
  if(scene==='last0'||scene==='still0'){shrineShot(row?2:1);if(scene==='still0')watch0(170,240,.63);return}
  if(scene==='inspect0'){
   shrinePuddle(false,false);watch0(211,196,.90)
   hits0[1]=[1360,821];hits0[2]=[1198,680];sprite(1,1198,745,92)
   hits0.forEach(([a,b],i)=>{let done=!!(growth.clues0&(1<<i));oval(a,b,73,73,'#ffcb381b',done?'#99ffea':'#fff0aa',5);let y=i===1?b-91:i===2?b-89:b+112;box(a-142,y-38,284,70,'#04253bef',18,'#ffdb91');battleText((done?'✓ ':'')+clues0[i],a,y+8,38,'#fff4d1')});return
  }
  if(scene==='watch0'){shrineShot(row?2:1);g.fillStyle='#07213c66';g.fillRect(0,0,W,H);watch0(836,430,2.16);cap9('午後５時１７分',879);return}
  if(scene==='sky0'){shrinePuddle(false,true);return}
  if(scene==='reach0'){shrinePuddle(true,true);return}
 }
 if(chapter&&['groundEcho','callPR','bigBrother','vice0','ice','pondPair','mirror'].includes(scene)){onePic();return}
 if(chapter&&scene==='awakenCard'&&who===6&&storyStage==='pr'){onePic();return}
 return continuityRender()
}
// One embedded acoustic-style sample, decoded as soon as sound is enabled.
let taikoBuffer=null,taikoLoading=null,taikoVoices=new Set();
function loadTaiko(){
 if(!audioCtx)return Promise.resolve(null);if(taikoBuffer)return Promise.resolve(taikoBuffer)
 if(!taikoLoading){taikoLoading=fetch(taikoEncoded).then(r=>r.arrayBuffer()).then(b=>audioCtx.decodeAudioData(b)).then(b=>taikoBuffer=b).catch(()=>{taikoLoading=null;return null})}
 return taikoLoading
}
function playTaiko(level=1,far=false){
 if(!playing||!audioCtx)return;const ctx=audioCtx;
 const fire=b=>{
  if(!b||!playing||ctx!==audioCtx)return;const src=ctx.createBufferSource(),gain=ctx.createGain();
  src.buffer=b;src.playbackRate.value=far?1.13:.98+Math.random()*.04;gain.gain.value=level;
  if(far){const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=1500;src.connect(f);f.connect(gain)}else src.connect(gain)
  gain.connect(ctx.destination);taikoVoices.add(src);src.onended=()=>taikoVoices.delete(src);src.start()
 };if(taikoBuffer)fire(taikoBuffer);else loadTaiko().then(fire)
}
drumSound=function(good,bell=false){if(bell)return continuityDrum(good,bell);playTaiko(good?.82:.50)}
soundOn=function(){continuityOn();loadTaiko()}
const continuityOff=soundOff;soundOff=function(){for(const v of taikoVoices){try{v.stop()}catch{}}taikoVoices.clear();continuityOff()}
showLine=function(){
 continuityLine()
 // Sound cues only; keep all spoken words and order intact.
 if(chapter&&storyStage==='field2'&&[10,21].includes(lineNo)&&playing){let n=lineNo;playTaiko(.25,true);setTimeout(()=>{if(phase==='talk'&&storyStage==='field2'&&lineNo===n)playTaiko(.23,true)},320)}
 if(!chapter&&storyStage==='drumTalk'&&lineNo===0&&playing){playTaiko(.36,true);setTimeout(()=>{if(phase==='talk'&&storyStage==='drumTalk'&&lineNo===0)playTaiko(.34,true)},360)}
}
// A painted water vortex rather than concentric flat shapes.
tide0=function(v){
 const a=beat0(v,2.78,4.67),x=1042-206*a,y=795-325*a;
 g.save();
 if(a>.015){
  const rx=1550*a,ry=1070*a;
  g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.clip();
  g.globalAlpha=Math.min(1,a*4);
  g.translate(x,y);g.rotate(reduced?0:(v-3.3)*.23);
  let z=1.43+.13*a;g.drawImage(vortexScene,-W*z/2,-H*z/2,W*z,H*z);
  g.rotate(reduced?0:-(v-3.3)*.23);
  if(!reduced){
   for(let i=0;i<58;i++){
    let p=(i*.618+v*.27)%1,h=i*2.399+v*1.86+p*3,r=40+(1-p)*1170;
    let X=r*Math.cos(h),Y=.63*r*Math.sin(h);
    g.globalAlpha=Math.sin(p*Math.PI)*.68;
    g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo(X-26*Math.sin(h),Y+15*Math.cos(h),X-55*Math.sin(h),Y+33*Math.cos(h));g.strokeStyle=i%4?'#b9f8ff':'#ffe6a1';g.lineWidth=1.5+i%3;g.stroke();
    if(i%5===0)spark(X,Y,5+i%11)
   }
  }
  g.restore()
 }else{
  g.translate(x,y);for(let j=0;j<3;j++){let q=(v*.8+j/3)%1;oval(0,0,50+200*q,18+56*q,null,'rgba(183,250,255,'+(1-q)*.7+')',3)}g.restore()
 }
}
// Keep the character visible while a ring of magic builds instead of whitening the whole image.
starTurn=function(v){
 let q=beat0(v,8.48,10.87),k=beat0(v,10.65,11.69);if(!q||k===1)return;
 let x=1170-332*q,y=434+35*q;
 g.save();
 g.globalAlpha=(1-k)*q*.30;g.fillStyle='#021d47';g.fillRect(0,0,W,H);
 g.globalAlpha=(1-k)*q*.85;glow(x,y,260+200*q,'#60deff66');
 let R=310+180*q;
 for(let i=0;i<3;i++){
  g.save();g.translate(x,y);g.rotate(reduced?i*.9:i*.9+v*.63);g.scale(1,.58+i*.13);
  g.globalAlpha=(1-k)*q*.72;g.beginPath();g.arc(0,0,R+i*36,.15,TAU-.25);g.strokeStyle=i===1?'#a8f4ff':'#ffe0a0';g.lineWidth=2+i;g.shadowBlur=18;g.shadowColor=g.strokeStyle;g.stroke();g.restore()
 }
 for(let i=0;i<72;i++){
  let p=(i*.618+(reduced?0:v*.35))%1,h=i*2.4+p*TAU,r=(1-p)*R+60;
  let X=x+1.25*r*Math.cos(h),Y=y+.80*r*Math.sin(h);g.globalAlpha=(1-k)*q*Math.sin(p*Math.PI);
  if(i%6===0)glow(X,Y,40,'#ffdb7c88');spark(X,Y,4+i%11)
 }
 let b=beat0(v,10.03,10.72)*(1-k);
 if(b>0){g.globalAlpha=b*.75;let r=180+840*b,grad=g.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,'#fffdf1');grad.addColorStop(.22,'#ffe9a5bc');grad.addColorStop(.58,'#8de6ff44');grad.addColorStop(1,'#b1f6ff00');g.fillStyle=grad;g.fillRect(0,0,W,H)}
 g.restore()
}
// Dedicated generated cinematic score. Its three parts follow the player's own
// dialogue pace; dialogue can be skipped, reversed, muted or paused at any time.
let transformBuffer=null,transformLoading=null,transformSource=null,transformKey='',transformToken=0;
function loadTransform(){
 if(!audioCtx)return Promise.resolve(null);if(transformBuffer)return Promise.resolve(transformBuffer);
 if(!transformLoading){transformLoading=fetch(transformEncoded).then(r=>r.arrayBuffer()).then(b=>audioCtx.decodeAudioData(b)).then(b=>transformBuffer=b).catch(()=>{transformLoading=null;return null})}
 return transformLoading
}
function stopTransform(){
 transformToken++;transformKey='';
 if(transformSource){const {s,v}=transformSource;try{const n=audioCtx.currentTime;v.gain.cancelScheduledValues(n);v.gain.setTargetAtTime(.0001,n,.045);s.stop(n+.19)}catch{}transformSource=null}
}
function transformStage(){
 if(scene!=='portal0'||!playing||gal.open||$('journal').open||$('mapDialog').open||document.hidden||phase==='portal0'&&divePause)return '';
 let a=phase==='talk'?portalAge:age0;if(a==null)return '';
 return a<5?'rumble':a<9.9?'rise':a<13.65?'release':'';
}
function syncTransform(){
 const key=transformStage();if(key===transformKey)return;stopTransform();if(!key)return;transformKey=key;
 const token=transformToken,ctx=audioCtx;
 if(!ctx)return;
 const fire=b=>{
  if(!b||!playing||token!==transformToken||transformStage()!==key)return;
  const s=ctx.createBufferSource(),v=ctx.createGain(),now=ctx.currentTime;
  s.buffer=b;s.connect(v);v.connect(ctx.destination);v.gain.setValueAtTime(.0001,now);v.gain.linearRampToValueAtTime(key==='release'?.86:key==='rise'?.74:.70,now+.16);
  if(key==='rumble'){s.loop=true;s.loopStart=.30;s.loopEnd=2.1;s.start(now,0)}
  else if(key==='rise'){s.loop=true;s.loopStart=2.1;s.loopEnd=4.85;s.start(now,2.1)}
  else{s.start(now,4.85)}
  transformSource={s,v};s.onended=()=>{if(transformSource?.s===s)transformSource=null}
 };
 if(transformBuffer)fire(transformBuffer);else loadTransform().then(fire)
}
const oldScoreAuto=scoreAuto,oldSoundtrack=soundtrack,taikoOn=soundOn,taikoOff=soundOff,oldStep=step;
soundtrack=function(){return scene==='portal0'?-1:oldSoundtrack()}
scoreAuto=function(dt){oldScoreAuto(dt);syncTransform()}
soundOn=function(){taikoOn();syncTransform()}
soundOff=function(){stopTransform();taikoOff()}
step=function(dt){oldStep(dt);syncTransform()}

const happyTriplets=new Image();happyTriplets.src="assets/images/happyTriplets.webp";art.push(happyTriplets);
const happyTadpoleCuts=[[108, 48, 688, 620], [880, 244, 500, 408], [1530, 283, 485, 360]];
const waterEncoded="assets/audio/waterEncoded.mp3";
// Return sticker: school is in the foreground; all other arrows lead up to the shrine.
const returnX=949,returnY=825,returnAngle=Math.PI+.36;
shrinePlate=function(showReturn=true){
 fullPicture(shrineScene);
 const trail=[[611,925,.48,1.00],[723,884,.42,.91],[827,849,.39,.88],[1030,757,.34,1.0],[1165,716,.31,1.1],[1292,698,.29,1.2],[1409,660,.27,.40],[1448,570,.235,.12],[1488,510,.21,.10],[1456,448,.185,.08],[1499,393,.155,.08],[1461,345,.14,.04],[1510,302,.115,.04],[1491,265,.09,.02]];
 for(let [x,y,s,a] of trail){g.save();g.translate(x,y);g.scale(1,.50);festivalFoot(0,0,a,s);g.restore()}
 if(showReturn&&(growth.returnPlaced||chapter)){g.save();g.translate(returnX,returnY);g.scale(1,.42);foot0(0,0,returnAngle,.57,hasMark()?growth.mark0:0);g.restore()}
};
const beforeRescuePic=onePic;
onePic=function(){
 if(scene==='groundEcho'){shrineShot(3);glow(returnX,returnY,68,'#ffcf4d68');spark(returnX,returnY-6,14);return}
 if(scene==='gateOpen'&&storyStage==='win1'){otamaruScene(true,true);return}
 return beforeRescuePic();
};
chestShot=function(open){
 shrineShot(0);
 const src=open?[962,12,751,854]:[72,211,718,619],w=open?575:550,h=w*src[3]/src[2],x=840,y=744-h;
 oval(x+w*.52,743,w*.44,23,'#1a1b1d60');g.drawImage(relic,...src,x,y,w,h);
 if(open){glow(x+w*.51,y+h*.55,72+10*Math.sin(t*2),'#48c6ff38');spark(x+w*.55,y+h*.55,9+4*Math.sin(t*2))}
 // Fine antique gold inlay, engraved directly in the front wood, with no modern label.
 g.save();g.translate(x+w*.43,y+h*(open?.79:.76));g.rotate(.115);g.transform(1,0,-.13,.86,0,0);
 g.font='600 28px "Hiragino Mincho ProN","Yu Mincho","Noto Serif CJK JP",serif';g.textAlign='center';g.textBaseline='middle';
 let metal=g.createLinearGradient(0,-20,0,20);metal.addColorStop(0,'#dfbf85');metal.addColorStop(.4,'#aa8451');metal.addColorStop(.7,'#e3c58d');metal.addColorStop(1,'#88704b');
 g.strokeStyle='#342017';g.lineWidth=3;g.strokeText('次の方へ',0,1);g.fillStyle=metal;g.fillText('次の方へ',0,0);g.restore()
};
// The two matching original backgrounds are aligned. Raise the actual wooden panel
// against the open gate background, rather than switching unrelated locations.
function gateCrop(im,x,y,w,h,dx=x,dy=y,dw=w,dh=h){
 let sw=im.width/2,sh=im.height/2;g.drawImage(im,4+x/W*(sw-8),4+y/H*(sh-8),w/W*(sw-8),h/H*(sh-8),dx,dy,dw,dh);
}
function channelPath(){
 g.beginPath();g.moveTo(785,628);g.lineTo(1041,650);g.bezierCurveTo(1057,672,990,700,934,741);g.bezierCurveTo(830,814,760,872,711,941);g.lineTo(178,941);g.bezierCurveTo(353,839,434,788,497,716);g.bezierCurveTo(565,652,669,698,785,628);g.closePath()
}
function smallPool(){
 // Only a little trapped water immediately in front of/below the gate.
 g.save();channelPath();g.clip();g.beginPath();g.ellipse(820,687,220,79,.08,0,TAU);g.clip();
 g.globalAlpha=.76;gateCrop(revArt3,485,636,570,170,600,610,440,157);g.globalAlpha=1;
 if(!reduced)for(let j=0;j<9;j++){let p=(t*.22+j/9)%1;oval(810,686,37+p*164,7+p*37,null,'rgba(190,236,242,'+(.26*(1-p))+')',2)}
 g.restore()
}
let gateAge=0,gateActivated=false;
function gateProgress(){return reduced?1:beat0(gateAge,.1,2.9)}
function gatePicture(open=false){
 fieldBG(0,false);
 if(!open||gateProgress()<=.001){smallPool();return}
 const q=gateProgress();
 // Same framing: the lifted wooden gate is revealed from bottom to top.
 if(q>0){
  const lift=150*q;
  // The supporting posts and crossbeam stay fixed. Only the gate leaf slides up.
  g.save();g.beginPath();g.moveTo(789,337);g.lineTo(1042,370);g.lineTo(1041,672);g.lineTo(789,642);g.closePath();g.clip();
  gateCrop(revArt3,789,337,255,335);
  g.save();g.beginPath();g.moveTo(789,337-lift);g.lineTo(1042,371-lift);g.lineTo(1040,665-lift);g.lineTo(789,638-lift);g.closePath();g.clip();
  gateCrop(revArt2,789,337,255,330,789,337-lift,255,330);g.restore();g.restore()
 }
 // Water travels down the ditch: its wet front extends as the gate opens.
 smallPool(); const wet=beat0(gateAge,.4,3.4);g.save();channelPath();g.clip();
 let front=664+310*wet;
 g.beginPath();g.moveTo(0,0);g.lineTo(W,0);g.lineTo(W,front-45);g.quadraticCurveTo(1000,front-50,760,front+12);g.quadraticCurveTo(380,front+40,0,front+30);g.closePath();g.clip();
 g.globalAlpha=Math.min(1,wet*4);gateCrop(revArt3,0,600,W,341);g.globalAlpha=1;
 if(!reduced&&wet>.02){
  for(let i=0;i<46;i++){
   let p=(t*(.30+(i%5)*.045)+i*.381)%1;
   let yy=650+310*p,xx=900-445*p+(i*133%270-135)*(0.37+p*.9);
   let len=12+34*p;g.globalAlpha=Math.sin(Math.PI*p)*.65;g.strokeStyle=i%4===0?'#faffff':'#b5e3f2';g.lineWidth=1.5+p*2.8;
   g.beginPath();g.moveTo(xx,yy);g.quadraticCurveTo(xx-len*.32,yy+len*.2,xx-len*.75,yy+len*.44);g.stroke()
  }
  for(let i=0;i<25;i++){let p=(t*.95+i*.618)%1;g.globalAlpha=(1-p)*.7;oval(902+(i*239%205-102)-p*40,679+p*42,2+p*3,1+p*1.4,'#edfeff')}
 }
 g.restore()
}
function originalTadpole(x,y,h,under=.20){
 const [u,v,w,z]=marshEnemies[0].art,dw=h*w/z,top=y-h*(1-under)+(reduced?0:Math.sin(t*2.7)*3);
 g.save();g.beginPath();g.rect(x-dw/2-4,top-3,dw+8,y-top);g.clip();g.drawImage(monsters,u,v,w,z,x-dw/2,top,dw,h);g.restore();surfaceRipples(x,y,h*.48)
}
function surfaceRipples(x,y,r){
 if(reduced)return;
 for(let j=0;j<3;j++){let p=(t*.40+j/3)%1;oval(x,y+2,r*(.65+p*.65),r*(.10+p*.15),null,'rgba(192,242,253,'+(.55*(1-p))+')',2.1)}
}
function happyTadpole(i,x,y,h,emerge=1){
 if(emerge<.05)return;
 let b=!reduced?Math.sin(t*2.8+i*1.3)*4:0,src=happyTadpoleCuts[i],dw=h*src[2]/src[3],top=y-h*(.88*emerge)+b;
 g.save();g.beginPath();g.rect(x-dw/2-4,top-2,dw+8,Math.max(0,y-top));g.clip();
 g.drawImage(happyTriplets,...src,x-dw/2,top,dw,h);g.restore();surfaceRipples(x,y,h*.45)
}
function brothersBubble(){
 const isTheirLine=phase==='talk'&&lines[lineNo]?.[0]==='弟たち';
 const x=1250,y=284;
 // A visual sound cue, not an added dialogue line.
 g.save();g.shadowBlur=12;g.shadowColor='#15374777';box(x-225,y-54,450,96,'#fffff0ef',25,'#689aa6');g.beginPath();g.moveTo(x-93,y+38);g.lineTo(x-137,y+91);g.lineTo(x-43,y+42);g.closePath();g.fillStyle='#fffff0';g.fill();g.shadowBlur=0;
 g.font='bold '+(isTheirLine?37:34)+'px sans-serif';g.textAlign='center';g.fillStyle='#27536a';g.fillText(isTheirLine?'お兄ちゃーん！！':'…　…',x,y+8);g.restore()
}
function otamaruScene(clear,open){
 gatePicture(open);
 const emerge=open?beat0(gateAge,2.25,4.15):0;
 if(open){
  // Three distinct sprites break the water surface only once the water reaches them.
  happyTadpole(0,835-115*emerge,705+90*emerge,190+12*emerge,1);happyTadpole(1,492,890,138,emerge);happyTadpole(2,661,909,132,beat0(gateAge,2.65,4.35))
 }else{
  if(clear){happyTadpole(0,835,705,190,1)}else{originalTadpole(835,705,218);for(let j=0;j<8;j++){let a=t*.8+j*2.4;glow(835+105*Math.cos(a),607+64*Math.sin(a*2),75,'#9253be70')}}
  if(phase==='talk'&&((storyStage==='field1'&&lineNo>=6&&lineNo<=9)||(storyStage==='win1'&&lineNo>=2&&lineNo<=4)))brothersBubble()
 }
 // Hero and Minamo wait on the stone bank, not on floating leaves on land.
 sprite(2,329,700,184);sprite(0,490,673,129);
 if(!open&&phase==='talk'&&![frogVoice,'ミナモ'].includes(lines[lineNo][0])){box(38,30,610,72,'#051831e6',18,'#acdbec');battleText((clear?'救出　◆　':'')+'オタマル',343,81,44,'#fff5e0')}
}
const savedFriendArt=friendArt;
friendArt=function(i,clear){if(i!==0)return savedFriendArt(i,clear);otamaruScene(clear,clear&&storyStage==='win1'&&lineNo>=9)};
// Start the water animation on the exact original line; preserve the script and skip/back behavior.
let waterBuffer=null,waterLoading=null,waterNode=null,waterToken=0,waterRequested=false;
function loadWater(){
 if(!audioCtx)return Promise.resolve(null);if(waterBuffer)return Promise.resolve(waterBuffer);
 if(!waterLoading){waterLoading=fetch(waterEncoded).then(r=>r.arrayBuffer()).then(b=>audioCtx.decodeAudioData(b)).then(b=>waterBuffer=b).catch(()=>{waterLoading=null;return null})}return waterLoading
}
function stopWater(){
 waterRequested=false;waterToken++;if(waterNode){try{let n=audioCtx.currentTime;waterNode.v.gain.setTargetAtTime(.0001,n,.12);waterNode.s.stop(n+.6)}catch{}waterNode=null}
}
function waterActive(){return chapter&&storyStage==='win1'&&phase==='talk'&&lineNo>=9&&['cleared','gateOpen'].includes(scene)}
function syncWater(){
 let active=waterActive()&&playing&&!document.hidden&&!gal.open&&!$('journal').open&&!$('mapDialog').open;
 if(!active){if(waterRequested)stopWater();return}if(waterRequested)return;
 waterRequested=true;let token=++waterToken,ctx=audioCtx;if(!ctx)return;
 const fire=b=>{if(!b||token!==waterToken||!waterRequested||!playing)return;let s=ctx.createBufferSource(),v=ctx.createGain(),n=ctx.currentTime;s.buffer=b;s.loop=true;s.loopStart=5.4;s.loopEnd=Math.min(11.6,b.duration-.12);s.connect(v);v.connect(ctx.destination);v.gain.setValueAtTime(.0001,n);v.gain.linearRampToValueAtTime(.78,n+.28);s.start(n,Math.min(gateAge,8));waterNode={s,v}}
 if(waterBuffer)fire(waterBuffer);else loadWater().then(fire)
}
const rescueNext=next;
function gateWaiting(){return storyStage==='win1'&&waterActive()&&lineNo===9&&!reduced&&gateAge<4.4}
next=function(){if(gateWaiting())return;return rescueNext()};
const rescueLine=showLine,rescueStep=step,rescueOn=soundOn,rescueOff=soundOff,rescueRender=render,rescueStage=stage1;
showLine=function(){
 rescueLine();
 if(waterActive()){if(!gateActivated){gateAge=reduced?5:0;gateActivated=true}}
 else if(chapter&&((storyStage==='win1'&&lineNo<9)||(storyStage==='win2'&&lineNo<14)||(storyStage==='win3'&&lineNo<10))){gateActivated=false;gateAge=0}
 if(gateWaiting())$('buttons').firstChild.disabled=true;syncWater()
};
stage1=function(id){if(id==='win1'){gateActivated=false;gateAge=0}return rescueStage(id)};
step=function(dt){rescueStep(dt);if(waterActive()&&!gal.open&&!$('journal').open&&!$('mapDialog').open&&!document.hidden)gateAge=Math.min(60,gateAge+dt);if(waterActive()&&lineNo===9&&!gateWaiting()&&$('buttons').firstChild)$('buttons').firstChild.disabled=false;syncWater()};
soundOn=function(){rescueOn();loadWater();syncWater()};
soundOff=function(){stopWater();rescueOff()};
render=function(){
 if(chapter&&storyStage==='win1'&&scene==='gateOpen'){otamaruScene(true,true);return}
 if(chapter&&['win1','field1'].includes(storyStage)&&['trouble','cleared'].includes(scene)){otamaruScene(scene==='cleared',waterActive());return}
 return rescueRender()
};

// Reuse the original painted close-up, not a stretched crop of the wide shrine scene.
const mirrorTile=tile0,mirrorRender=render;
function closePuddleTrail(){
 // A close-up sees only the small dry strip at the left edge of the puddle.
 // The school is towards the near/lower-left edge; the ordinary trail points away.
 for(let [x,y,a,s] of [[32,615,.55,.245],[70,553,.55,.21]]){
  g.save();g.translate(x,y);g.scale(1,.43);foot0(0,0,a,s,-1);g.restore();
 }
 if(growth.returnPlaced||chapter){
  g.save();g.translate(119,580);g.scale(1,.43);foot0(0,0,Math.PI+.53,.40,hasMark()?growth.mark0:0);g.restore();
 }
}
function waterMirrorClose(){
 g.drawImage(day0,1672,942,1672,940,0,0,W,H);
 if(!reduced){
  // The shoreline, frog, hand and stonework never move. Only the water's
  // reflection is displaced, in shallow overlapping horizontal bands.
  g.save();g.beginPath();
  g.moveTo(299,515);g.bezierCurveTo(390,490,474,456,542,445);
  g.bezierCurveTo(594,433,691,429,778,438);
  g.bezierCurveTo(944,451,1155,480,1244,509);
  g.bezierCurveTo(1364,546,1464,567,1557,639);
  g.bezierCurveTo(1586,699,1534,754,1451,808);
  g.bezierCurveTo(1327,850,1104,842,989,869);
  g.bezierCurveTo(850,909,746,878,651,854);
  g.bezierCurveTo(515,817,414,785,379,735);
  g.bezierCurveTo(358,665,273,595,299,515);g.closePath();g.clip();
  for(let y=428;y<910;y+=9){
   let a=2.1*Math.sin(y*.027-t*1.12)+.65*Math.sin(y*.074+t*.7);
   g.drawImage(day0,1672+8,942+y*940/H,1656,11*940/H,8+a,y,W-16,11);
  }
  // Soft reflections of sunset and concentric ripples below the pointing hand.
  for(let j=0;j<3;j++){
   let p=(t*.20+j/3)%1;
   oval(660,456,32+p*168,8+p*36,null,'rgba(255,229,169,'+(.24*Math.sin(Math.PI*p))+')',2.4);
  }
  for(let j=0;j<30;j++){
   let x=339+(j*293%1163),y=490+(j*137%356),pulse=.5+.5*Math.sin(t*.85+j*1.9);
   if(pulse>.62){g.globalAlpha=(pulse-.62)*.26;oval(x,y,2.6+j%4*1.5,1.2,'#fff7ce')}
  }
  g.restore();
 }
 closePuddleTrail()
}
puddleTrail=closePuddleTrail;
tile0=function(i){if(i===3){waterMirrorClose();return}return mirrorTile(i)};
render=function(){
 if(!chapter&&['inspect0','watch0','sky0','reach0'].includes(scene)){
  g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
  if(scene==='inspect0'){
   hits0[0]=[211,196];hits0[1]=[930,702];hits0[2]=[1108,298];
   waterMirrorClose();watch0(211,196,.94);
   hits0.forEach(([a,b],i)=>{
    let d=!!(growth.clues0&(1<<i)),r=110+(reduced?0:4*Math.sin(1.5*t));
    oval(a,b,r,r,'#ffcb3810',d?'#99ffea':'#fff0aa',5);
    if(!reduced)spark(a+r,b,18);
    let y=b+(i===1?-162:i===2?-172:171);
    box(a-184,y-53,368,86,'#04253bef',18,'#ffdb91');
    battleText((d?'✓ ':'')+clues0[i],a,y+7,43,'#fff4d1')
   });return
  }
  waterMirrorClose();
  if(scene==='watch0'){
   g.fillStyle='#07213c60';g.fillRect(0,0,W,H);watch0(836,433,2.16);cap9('午後５時１７分',879)
  }
  return
 }
 return mirrorRender()
};

const portalMusicEncoded="assets/audio/portalMusicEncoded.mp3";
const portalFxEncoded="assets/audio/portalFxEncoded.mp3";
// Continuous cinematic music, independent from dialogue timing.
let portalMusicBuffer=null,portalMusicLoad=null,portalFxBuffer=null,portalFxLoad=null;
let portalSession=false, portalPlayed=0,portalNode=null,portalStartAudio=0,portalEnded=false,portalLoading=false,portalToken=0;
let portalFxNodes=new Set(),portalLastCue='',portalCueAge=-1;
function decodePortal(which){
 if(!audioCtx)return Promise.resolve(null);
 if(which==='music'){
  if(portalMusicBuffer)return Promise.resolve(portalMusicBuffer);
  if(!portalMusicLoad){portalMusicLoad=fetch(portalMusicEncoded).then(r=>r.arrayBuffer()).then(b=>audioCtx.decodeAudioData(b)).then(b=>portalMusicBuffer=b).catch(()=>{portalMusicLoad=null;return null})}
  return portalMusicLoad
 }
 if(portalFxBuffer)return Promise.resolve(portalFxBuffer);
 if(!portalFxLoad){portalFxLoad=fetch(portalFxEncoded).then(r=>r.arrayBuffer()).then(b=>audioCtx.decodeAudioData(b)).then(b=>portalFxBuffer=b).catch(()=>{portalFxLoad=null;return null})}
 return portalFxLoad
}
function inPortal(){return scene==='portal0'&&(phase==='portal0'||phase==='talk'&&!chapter&&['pull','dive'].includes(storyStage))}
function portalPaused(){return phase==='portal0'&&divePause||gal.open||$('journal').open||$('mapDialog').open||document.hidden}
function stopPortalMusic(fade=.22){
 portalLoading=false;portalToken++;
 if(!portalNode)return;
 let {source,gain}=portalNode,now=audioCtx.currentTime;
 portalPlayed=Math.min(portalMusicBuffer?.duration||60,portalPlayed+Math.max(0,now-portalStartAudio));
 portalNode=null;
 try{gain.gain.cancelScheduledValues(now);gain.gain.setTargetAtTime(.0001,now,Math.max(.025,fade/3));source.stop(now+fade)}catch{}
}
function stopPortalFx(){
 for(let n of portalFxNodes){try{n.stop()}catch{}}portalFxNodes.clear()
}
function resetPortalSession(){
 stopPortalMusic();stopPortalFx();portalSession=false;portalPlayed=0;portalEnded=false;portalLastCue='';portalCueAge=-1
}
function portalSound(i){
 if(!playing||!audioCtx||!inPortal()||portalPaused())return;
 const token=portalToken,ctx=audioCtx;
 const fire=b=>{
  if(!b||token!==portalToken||!playing||!inPortal()||portalPaused())return;
  const spans=[[0,2.35,.76],[2.5,2.05,.70],[4.8,2.18,.65]], [offset,duration,volume]=spans[i];
  let s=ctx.createBufferSource(),v=ctx.createGain(),now=ctx.currentTime;
  s.buffer=b;v.gain.setValueAtTime(volume,now);v.gain.setTargetAtTime(.0001,now+duration-.14,.04);s.connect(v);v.connect(ctx.destination);portalFxNodes.add(s);s.onended=()=>portalFxNodes.delete(s);s.start(now,offset,Math.min(duration,b.duration-offset))
 };
 if(i===2){waterFx('land');return}
 if(portalFxBuffer)fire(portalFxBuffer);else decodePortal('fx').then(fire)
}
// replaces the previous 2-second loop, keeping the existing sound toggle and all other music.
syncTransform=function(){
 let active=inPortal();
 if(!active){if(portalSession){stopPortalMusic(.85);stopPortalFx();portalSession=false;portalPlayed=0;portalEnded=false;portalLastCue='';portalCueAge=-1}return}
 if(!portalSession){portalSession=true;portalPlayed=0;portalEnded=false;portalLastCue='';portalCueAge=-1}
 if(!playing||!audioCtx||portalPaused()){if(portalNode||portalLoading)stopPortalMusic();stopPortalFx();return}
 if(!portalNode&&!portalEnded&&!portalLoading){
  let ctx=audioCtx,token=++portalToken;portalLoading=true;
  const play=b=>{
   if(token!==portalToken)return;portalLoading=false;
   if(!b||!playing||!inPortal()||portalPaused())return;
   if(portalPlayed>=b.duration-.05){portalEnded=true;return}
   let source=ctx.createBufferSource(),gain=ctx.createGain(),now=ctx.currentTime;
   source.buffer=b;source.loop=false;source.connect(gain);gain.connect(ctx.destination);
   gain.gain.setValueAtTime(.0001,now);gain.gain.linearRampToValueAtTime(.63,now+.65);
   portalNode={source,gain};portalStartAudio=now;
   source.onended=()=>{if(portalNode?.source===source){portalNode=null;portalPlayed=b.duration;portalEnded=true}};
   source.start(now,portalPlayed)
  };
  if(portalMusicBuffer)play(portalMusicBuffer);else decodePortal('music').then(play)
 }
 const v=phase==='talk'?portalAge:age0;
 if(v!=null&&phase==='talk'){
  // One sound per major threshold, never a loop; skipped cuts do not queue stale sound.
  let stage=v<4.75?0:v<10.1?-1:v<13.65?1:v<15.65?2:-1;
  if(stage>=0&&String(stage)!==portalLastCue){portalLastCue=String(stage);portalSound(stage)}
 }
};
const priorPortalOn=soundOn,priorPortalOff=soundOff,priorEnterDive=enterDive;
soundOn=function(){priorPortalOn();decodePortal('music');decodePortal('fx');syncTransform()};
soundOff=function(){stopPortalMusic();stopPortalFx();priorPortalOff()};
enterDive=function(...args){resetPortalSession();return priorEnterDive(...args)};

// A soft mask replaces the hard circular edge of the existing painted water-vortex.
let portalMask=null;
function portalCanvas(){
 if(typeof OffscreenCanvas==='function')return new OffscreenCanvas(W,H);
 let canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;return canvas
}
tide0=function(v){
 let a=beat0(v,2.78,4.67),x=1042-206*a,y=795-325*a;
 if(a<.012)return;
 if(!portalMask)portalMask=portalCanvas();
 const d=portalMask.getContext('2d');d.clearRect(0,0,W,H);
 d.save();d.translate(x,y);d.rotate(reduced?0:(v-3.3)*.23);
 let z=1.43+.13*a;d.drawImage(vortexScene,-W*z/2,-H*z/2,W*z,H*z);d.restore();
 d.save();d.globalCompositeOperation='destination-in';d.translate(x,y);d.scale(1550*a,1070*a);
 let grad=d.createRadialGradient(0,0,0,0,0,1);
 grad.addColorStop(0,'rgba(0,0,0,1)');grad.addColorStop(.72,'rgba(0,0,0,1)');grad.addColorStop(1,'rgba(0,0,0,0)');
 d.fillStyle=grad;d.fillRect(-1,-1,2,2);d.restore();
 // Canvas destination-in affects only the drawn rectangle; remove any pixels beyond its extent.
 d.save();d.globalCompositeOperation='destination-in';d.fillStyle='black';d.beginPath();d.ellipse(x,y,1550*a,1070*a,0,0,TAU);d.fill();d.restore();
 g.save();g.globalAlpha=Math.min(.65,a*2);g.drawImage(portalMask,0,0,W,H);g.restore()
};
// Keep the previous frame during a cut, without modifying any source illustration.
let portalPrevFrame=null,portalLastShot='',portalFadeStart=-100,portalFrameSeen=false,portalLastTime=-1;
function portalShot(){
 if(!inPortal())return !chapter&&scene==='reach0'?'pre':'';
 let v=age0;
 return v<1.3?'mirror':v<2.78?'pull':v<4.75?'vortex':v<7.7?'hands':v<10.72?'feet':v<13.65?'frog':v<14.85?'surface':'arrival'
}
const originalPortalRender=render;
function flowingParticles(){
 let v=age0,amount=beat0(v,.2,4.5)*(1-.82*beat0(v,14.8,17.0));
 if(reduced||amount<=0)return;
 // Global scene clock t, not dialogue number: the same paths continue through every cut.
 const time=t;
 g.save();
 for(let i=0;i<60;i++){
  let p=(i*.61803398875+time*(.065+.004*(i%5)))%1,angle=i*2.399963+time*.42+p*TAU*.8;
  let radius=75+(1-p)*1040,x=836+radius*Math.cos(angle),y=470+radius*.61*Math.sin(angle);
  let alpha=amount*Math.sin(p*Math.PI)*(.24+.36*(i%4)/3);
  g.globalAlpha=alpha;
  if(i%5===0){oval(x,y,5+i%8,5+i%8,'#a8ebff0e','#cefcff',1.4);oval(x-2,y-3,1.6,1.2,'#fff')}
  else if(i%7===0){spark(x,y,4+i%10)}
  else{g.fillStyle=i%3?'#fce5a3':'#c4f8ff';g.beginPath();g.arc(x,y,1.5+i%3,0,TAU);g.fill()}
 }
 g.restore()
}
render=function(){
 let shot=portalShot(),change=shot&&portalLastShot&&shot!==portalLastShot;
 if(change&&portalFrameSeen&&!reduced&&phase!=='talk'){
  if(!portalPrevFrame)portalPrevFrame=portalCanvas();
  let d=portalPrevFrame.getContext('2d');d.clearRect(0,0,W,H);d.drawImage(c,0,0,W,H);portalFadeStart=t;
 }
 if(phase==='talk')portalFadeStart=-100;
 if(!shot){portalFadeStart=-100;portalLastShot='';portalFrameSeen=false}
 originalPortalRender();
 if(shot){
  if(inPortal()&&!reduced&&portalPrevFrame&&t-portalFadeStart<1.05){
   let p=beat0(t-portalFadeStart,0,1.05);
   g.save();g.globalAlpha=1-p;g.drawImage(portalPrevFrame,0,0,W,H);g.restore()
  }
  if(inPortal())flowingParticles();
  portalLastShot=shot;portalFrameSeen=true;portalLastTime=t
 }
};


const ch2Bg=new Image();ch2Bg.src="assets/images/ch2Bg.webp";art.push(ch2Bg);
const ch2Cut=new Image();ch2Cut.src="assets/images/ch2Cut.webp";art.push(ch2Cut);
const ch2Blade=new Image();ch2Blade.src="assets/images/ch2Blade.webp";art.push(ch2Blade);
const ch2Foes=new Image();ch2Foes.src="assets/images/ch2Foes.webp";art.push(ch2Foes);
const ch2Office=new Image();ch2Office.src="assets/images/ch2Office.webp";art.push(ch2Office);
const ch2Extra=new Image();ch2Extra.src="assets/images/ch2Extra.webp";art.push(ch2Extra);
trackData[24]="assets/audio/track-24.mp3";
trackData[25]="assets/audio/track-25.mp3";
trackData[26]="assets/audio/track-26.mp3";
trackData[27]="assets/audio/track-27.mp3";
trackData[28]="assets/audio/track-28.mp3";
trackData[29]="assets/audio/track-29.mp3";
trackData[30]="assets/audio/track-30.mp3";
trackData[31]="assets/audio/track-31.mp3";
trackData[32]="assets/audio/track-32.mp3";
const CH2_STORY=24,CH2_BATTLE=26,CH2_END=29;
const ch2FxData={"Bridge-Shield": "assets/audio/ch2-Bridge-Shield.mp3", "Bubble-Ride": "assets/audio/ch2-Bubble-Ride.mp3", "Mirror": "assets/audio/ch2-Mirror.mp3", "River-Purify": "assets/audio/ch2-River-Purify.mp3", "Shrine-Evening": "assets/audio/ch2-Shrine-Evening.mp3", "Sword": "assets/audio/ch2-Sword.mp3", "Transform": "assets/audio/ch2-Transform.mp3", "Water-Underwater": "assets/audio/ch2-Water-Underwater.mp3", "Wind": "assets/audio/ch2-Wind.mp3"};
const fineArt={};
for(const k of ['culture-awake','field-awake','field-closed']){fineArt[k]=new Image();fineArt[k].src='assets/images/ch2-'+k+'.webp';art.push(fineArt[k]);}

fineArt["account-awake-sora"]=new Image();fineArt["account-awake-sora"].src="assets/images/ch2-account-awake-sora.png";art.push(fineArt["account-awake-sora"]);
fineArt["account-awake-hina"]=new Image();fineArt["account-awake-hina"].src="assets/images/ch2-account-awake-hina.png";art.push(fineArt["account-awake-hina"]);
fineArt["culture-before"]=new Image();fineArt["culture-before"].src="assets/images/ch2-culture-before.png";art.push(fineArt["culture-before"]);
fineArt["depart-down-sora"]=new Image();fineArt["depart-down-sora"].src="assets/images/ch2-depart-down-sora.png";art.push(fineArt["depart-down-sora"]);
fineArt["depart-down-hina"]=new Image();fineArt["depart-down-hina"].src="assets/images/ch2-depart-down-hina.png";art.push(fineArt["depart-down-hina"]);
fineArt["sky-mirror-sora"]=new Image();fineArt["sky-mirror-sora"].src="assets/images/ch2-sky-mirror-sora.png";art.push(fineArt["sky-mirror-sora"]);
fineArt["sky-mirror-hina"]=new Image();fineArt["sky-mirror-hina"].src="assets/images/ch2-sky-mirror-hina.png";art.push(fineArt["sky-mirror-hina"]);
fineArt["stairs-sora"]=new Image();fineArt["stairs-sora"].src="assets/images/ch2-stairs-sora.png";art.push(fineArt["stairs-sora"]);
fineArt["river-continuity-sora"]=new Image();fineArt["river-continuity-sora"].src="assets/images/ch2-river-continuity-sora.webp";art.push(fineArt["river-continuity-sora"]);
fineArt["stairs-hina"]=new Image();fineArt["stairs-hina"].src="assets/images/ch2-stairs-hina.png";art.push(fineArt["stairs-hina"]);
fineArt["river-continuity-hina"]=new Image();fineArt["river-continuity-hina"].src="assets/images/ch2-river-continuity-hina.webp";art.push(fineArt["river-continuity-hina"]);
fineArt["bridge-shield-hina"]=new Image();fineArt["bridge-shield-hina"].src="assets/images/ch2-bridge-shield-hina.png";art.push(fineArt["bridge-shield-hina"]);
fineArt["01-memory-01"]=new Image();fineArt["01-memory-01"].src="assets/images/ch2-01-memory-01.webp";art.push(fineArt["01-memory-01"]);
fineArt["01-memory-02"]=new Image();fineArt["01-memory-02"].src="assets/images/ch2-01-memory-02.webp";art.push(fineArt["01-memory-02"]);
fineArt["01-memory-03"]=new Image();fineArt["01-memory-03"].src="assets/images/ch2-01-memory-03.webp";art.push(fineArt["01-memory-03"]);
fineArt["01-memory-04"]=new Image();fineArt["01-memory-04"].src="assets/images/ch2-01-memory-04.webp";art.push(fineArt["01-memory-04"]);
fineArt["01-reflection-01"]=new Image();fineArt["01-reflection-01"].src="assets/images/ch2-01-reflection-01.webp";art.push(fineArt["01-reflection-01"]);
fineArt["01-reflection-02"]=new Image();fineArt["01-reflection-02"].src="assets/images/ch2-01-reflection-02.webp";art.push(fineArt["01-reflection-02"]);
fineArt["02-transform-01"]=new Image();fineArt["02-transform-01"].src="assets/images/ch2-02-transform-01.webp";art.push(fineArt["02-transform-01"]);
fineArt["02-transform-02"]=new Image();fineArt["02-transform-02"].src="assets/images/ch2-02-transform-02.webp";art.push(fineArt["02-transform-02"]);
fineArt["02-transform-03"]=new Image();fineArt["02-transform-03"].src="assets/images/ch2-02-transform-03.webp";art.push(fineArt["02-transform-03"]);
fineArt["02-transform-04"]=new Image();fineArt["02-transform-04"].src="assets/images/ch2-02-transform-04.webp";art.push(fineArt["02-transform-04"]);
fineArt["03-road-01"]=new Image();fineArt["03-road-01"].src="assets/images/ch2-03-road-01.webp";art.push(fineArt["03-road-01"]);
fineArt["03-road-02"]=new Image();fineArt["03-road-02"].src="assets/images/ch2-03-road-02.webp";art.push(fineArt["03-road-02"]);
fineArt["03-road-03"]=new Image();fineArt["03-road-03"].src="assets/images/ch2-03-road-03.webp";art.push(fineArt["03-road-03"]);
fineArt["04-account-fix-source"]=new Image();fineArt["04-account-fix-source"].src="assets/images/ch2-04-account-fix-source.png";art.push(fineArt["04-account-fix-source"]);
fineArt["04-account-sora-source"]=new Image();fineArt["04-account-sora-source"].src="assets/images/ch2-04-account-sora-source.png";art.push(fineArt["04-account-sora-source"]);
fineArt["04-bridge-01"]=new Image();fineArt["04-bridge-01"].src="assets/images/ch2-04-bridge-01.webp";art.push(fineArt["04-bridge-01"]);
fineArt["04-bridge-02"]=new Image();fineArt["04-bridge-02"].src="assets/images/ch2-04-bridge-02.webp";art.push(fineArt["04-bridge-02"]);
fineArt["04-meeting-hina-01"]=new Image();fineArt["04-meeting-hina-01"].src="assets/images/ch2-04-meeting-hina-01.webp";art.push(fineArt["04-meeting-hina-01"]);
fineArt["04-meeting-hina-02"]=new Image();fineArt["04-meeting-hina-02"].src="assets/images/ch2-04-meeting-hina-02.webp";art.push(fineArt["04-meeting-hina-02"]);
fineArt["04-meeting-hina-03"]=new Image();fineArt["04-meeting-hina-03"].src="assets/images/ch2-04-meeting-hina-03.webp";art.push(fineArt["04-meeting-hina-03"]);
fineArt["04-meeting-sora-01"]=new Image();fineArt["04-meeting-sora-01"].src="assets/images/ch2-04-meeting-sora-01.webp";art.push(fineArt["04-meeting-sora-01"]);
fineArt["04-meeting-sora-02"]=new Image();fineArt["04-meeting-sora-02"].src="assets/images/ch2-04-meeting-sora-02.webp";art.push(fineArt["04-meeting-sora-02"]);
fineArt["05-morph-01"]=new Image();fineArt["05-morph-01"].src="assets/images/ch2-05-morph-01.webp";art.push(fineArt["05-morph-01"]);
fineArt["05-morph-02"]=new Image();fineArt["05-morph-02"].src="assets/images/ch2-05-morph-02.webp";art.push(fineArt["05-morph-02"]);
fineArt["05-morph-03"]=new Image();fineArt["05-morph-03"].src="assets/images/ch2-05-morph-03.webp";art.push(fineArt["05-morph-03"]);
fineArt["05-morph-04"]=new Image();fineArt["05-morph-04"].src="assets/images/ch2-05-morph-04.webp";art.push(fineArt["05-morph-04"]);
fineArt["05-slime-01"]=new Image();fineArt["05-slime-01"].src="assets/images/ch2-05-slime-01.webp";art.push(fineArt["05-slime-01"]);
fineArt["05-slime-02"]=new Image();fineArt["05-slime-02"].src="assets/images/ch2-05-slime-02.webp";art.push(fineArt["05-slime-02"]);
fineArt["05-slime-04"]=new Image();fineArt["05-slime-04"].src="assets/images/ch2-05-slime-04.webp";art.push(fineArt["05-slime-04"]);
for(const k of ["05-relief-hina","05-happy-hina","05-relief-sora","05-happy-sora"]){const im=fineArt[k]=new Image();im.src="assets/images/ch2-"+k+".webp";art.push(im)}
fineArt["06-bubbles-01"]=new Image();fineArt["06-bubbles-01"].src="assets/images/ch2-06-bubbles-01.webp";art.push(fineArt["06-bubbles-01"]);
fineArt["06-bubbles-02"]=new Image();fineArt["06-bubbles-02"].src="assets/images/ch2-06-bubbles-02.webp";art.push(fineArt["06-bubbles-02"]);
fineArt["06-bubbles-03"]=new Image();fineArt["06-bubbles-03"].src="assets/images/ch2-06-bubbles-03.webp";art.push(fineArt["06-bubbles-03"]);
fineArt["06-bubbles-04"]=new Image();fineArt["06-bubbles-04"].src="assets/images/ch2-06-bubbles-04.webp";art.push(fineArt["06-bubbles-04"]);
fineArt["07-comms-01"]=new Image();fineArt["07-comms-01"].src="assets/images/ch2-07-comms-01.webp";art.push(fineArt["07-comms-01"]);
fineArt["07-comms-02"]=new Image();fineArt["07-comms-02"].src="assets/images/ch2-07-comms-02.webp";art.push(fineArt["07-comms-02"]);
fineArt["07-comms-03"]=new Image();fineArt["07-comms-03"].src="assets/images/ch2-07-comms-03.webp";art.push(fineArt["07-comms-03"]);
fineArt["07-sora-fix-source"]=new Image();fineArt["07-sora-fix-source"].src="assets/images/ch2-07-sora-fix-source.png";art.push(fineArt["07-sora-fix-source"]);
fineArt["08-castle-source"]=new Image();fineArt["08-castle-source"].src="assets/images/ch2-08-castle-source.png";art.push(fineArt["08-castle-source"]);
fineArt["09-dragon-01"]=new Image();fineArt["09-dragon-01"].src="assets/images/ch2-09-dragon-01.webp";art.push(fineArt["09-dragon-01"]);
fineArt["09-dragon-02"]=new Image();fineArt["09-dragon-02"].src="assets/images/ch2-09-dragon-02.webp";art.push(fineArt["09-dragon-02"]);
fineArt["09-dragon-03"]=new Image();fineArt["09-dragon-03"].src="assets/images/ch2-09-dragon-03.webp";art.push(fineArt["09-dragon-03"]);
fineArt["09-dragon-04"]=new Image();fineArt["09-dragon-04"].src="assets/images/ch2-09-dragon-04.webp";art.push(fineArt["09-dragon-04"]);
fineArt["09-rescue-01"]=new Image();fineArt["09-rescue-01"].src="assets/images/ch2-09-rescue-01.webp";art.push(fineArt["09-rescue-01"]);
fineArt["09-rescue-02"]=new Image();fineArt["09-rescue-02"].src="assets/images/ch2-09-rescue-02.webp";art.push(fineArt["09-rescue-02"]);
fineArt["09-rescue-03"]=new Image();fineArt["09-rescue-03"].src="assets/images/ch2-09-rescue-03.webp";art.push(fineArt["09-rescue-03"]);
fineArt["09-rescue-04"]=new Image();fineArt["09-rescue-04"].src="assets/images/ch2-09-rescue-04.webp";art.push(fineArt["09-rescue-04"]);
fineArt["10-hina-fix-source"]=new Image();fineArt["10-hina-fix-source"].src="assets/images/ch2-10-hina-fix-source.png";art.push(fineArt["10-hina-fix-source"]);
fineArt["10-letter-01"]=new Image();fineArt["10-letter-01"].src="assets/images/ch2-10-letter-01.webp";art.push(fineArt["10-letter-01"]);
fineArt["10-letter-02"]=new Image();fineArt["10-letter-02"].src="assets/images/ch2-10-letter-02.webp";art.push(fineArt["10-letter-02"]);
fineArt["10-letter-04"]=new Image();fineArt["10-letter-04"].src="assets/images/ch2-10-letter-04.webp";art.push(fineArt["10-letter-04"]);
fineArt["11-river-01"]=new Image();fineArt["11-river-01"].src="assets/images/ch2-11-river-01.webp";art.push(fineArt["11-river-01"]);
fineArt["11-river-02"]=new Image();fineArt["11-river-02"].src="assets/images/ch2-11-river-02.webp";art.push(fineArt["11-river-02"]);
fineArt["11-river-03"]=new Image();fineArt["11-river-03"].src="assets/images/ch2-11-river-03.webp";art.push(fineArt["11-river-03"]);
fineArt["11-river-04"]=new Image();fineArt["11-river-04"].src="assets/images/ch2-11-river-04.webp";art.push(fineArt["11-river-04"]);
fineArt["12-admin-hina-01"]=new Image();fineArt["12-admin-hina-01"].src="assets/images/ch2-12-admin-hina-01.webp";art.push(fineArt["12-admin-hina-01"]);
fineArt["12-admin-hina-02"]=new Image();fineArt["12-admin-hina-02"].src="assets/images/ch2-12-admin-hina-02.webp";art.push(fineArt["12-admin-hina-02"]);
fineArt["12-admin-hina-03"]=new Image();fineArt["12-admin-hina-03"].src="assets/images/ch2-12-admin-hina-03.webp";art.push(fineArt["12-admin-hina-03"]);
fineArt["12-admin-hina-04"]=new Image();fineArt["12-admin-hina-04"].src="assets/images/ch2-12-admin-hina-04.webp";art.push(fineArt["12-admin-hina-04"]);
fineArt["12-admin-sora-01"]=new Image();fineArt["12-admin-sora-01"].src="assets/images/ch2-12-admin-sora-01.webp";art.push(fineArt["12-admin-sora-01"]);
fineArt["12-admin-sora-02"]=new Image();fineArt["12-admin-sora-02"].src="assets/images/ch2-12-admin-sora-02.webp";art.push(fineArt["12-admin-sora-02"]);
fineArt["12-admin-sora-03"]=new Image();fineArt["12-admin-sora-03"].src="assets/images/ch2-12-admin-sora-03.webp";art.push(fineArt["12-admin-sora-03"]);
fineArt["12-admin-sora-04"]=new Image();fineArt["12-admin-sora-04"].src="assets/images/ch2-12-admin-sora-04.webp";art.push(fineArt["12-admin-sora-04"]);
fineArt["13-after-01"]=new Image();fineArt["13-after-01"].src="assets/images/ch2-13-after-01.webp";art.push(fineArt["13-after-01"]);
fineArt["13-after-02"]=new Image();fineArt["13-after-02"].src="assets/images/ch2-13-after-02.webp";art.push(fineArt["13-after-02"]);
fineArt["13-after-03"]=new Image();fineArt["13-after-03"].src="assets/images/ch2-13-after-03.webp";art.push(fineArt["13-after-03"]);
fineArt["13-after-04"]=new Image();fineArt["13-after-04"].src="assets/images/ch2-13-after-04.webp";art.push(fineArt["13-after-04"]);
fineArt["14-arrive-01"]=new Image();fineArt["14-arrive-01"].src="assets/images/ch2-14-arrive-01.webp";art.push(fineArt["14-arrive-01"]);
fineArt["14-arrive-02"]=new Image();fineArt["14-arrive-02"].src="assets/images/ch2-14-arrive-02.webp";art.push(fineArt["14-arrive-02"]);
fineArt["14-arrive-03"]=new Image();fineArt["14-arrive-03"].src="assets/images/ch2-14-arrive-03.webp";art.push(fineArt["14-arrive-03"]);
fineArt["14-arrive-04"]=new Image();fineArt["14-arrive-04"].src="assets/images/ch2-14-arrive-04.webp";art.push(fineArt["14-arrive-04"]);
fineArt["14-chair-01"]=new Image();fineArt["14-chair-01"].src="assets/images/ch2-14-chair-01.webp";art.push(fineArt["14-chair-01"]);
fineArt["14-chair-02"]=new Image();fineArt["14-chair-02"].src="assets/images/ch2-14-chair-02.webp";art.push(fineArt["14-chair-02"]);
fineArt["14-chair-03"]=new Image();fineArt["14-chair-03"].src="assets/images/ch2-14-chair-03.webp";art.push(fineArt["14-chair-03"]);
fineArt["14-chair-04"]=new Image();fineArt["14-chair-04"].src="assets/images/ch2-14-chair-04.webp";art.push(fineArt["14-chair-04"]);
fineArt["15-reflect-01"]=new Image();fineArt["15-reflect-01"].src="assets/images/ch2-15-reflect-01.webp";art.push(fineArt["15-reflect-01"]);
fineArt["15-reflect-02"]=new Image();fineArt["15-reflect-02"].src="assets/images/ch2-15-reflect-02.webp";art.push(fineArt["15-reflect-02"]);
fineArt["15-reflect-03"]=new Image();fineArt["15-reflect-03"].src="assets/images/ch2-15-reflect-03.webp";art.push(fineArt["15-reflect-03"]);
fineArt["15-reflect-04"]=new Image();fineArt["15-reflect-04"].src="assets/images/ch2-15-reflect-04.webp";art.push(fineArt["15-reflect-04"]);
fineArt["16-ground-01"]=new Image();fineArt["16-ground-01"].src="assets/images/ch2-16-ground-01.webp";art.push(fineArt["16-ground-01"]);
fineArt["16-ground-02"]=new Image();fineArt["16-ground-02"].src="assets/images/ch2-16-ground-02.webp";art.push(fineArt["16-ground-02"]);
fineArt["16-ground-03"]=new Image();fineArt["16-ground-03"].src="assets/images/ch2-16-ground-03.webp";art.push(fineArt["16-ground-03"]);
fineArt["16-ground-04"]=new Image();fineArt["16-ground-04"].src="assets/images/ch2-16-ground-04.webp";art.push(fineArt["16-ground-04"]);
fineArt["18-sky-01"]=new Image();fineArt["18-sky-01"].src="assets/images/ch2-18-sky-01.webp";art.push(fineArt["18-sky-01"]);
fineArt["18-sky-03"]=new Image();fineArt["18-sky-03"].src="assets/images/ch2-18-sky-03.webp";art.push(fineArt["18-sky-03"]);
fineArt["18-sky-04"]=new Image();fineArt["18-sky-04"].src="assets/images/ch2-18-sky-04.webp";art.push(fineArt["18-sky-04"]);
fineArt["19-depart-01"]=new Image();fineArt["19-depart-01"].src="assets/images/ch2-19-depart-01.webp";art.push(fineArt["19-depart-01"]);
fineArt["19-depart-02"]=new Image();fineArt["19-depart-02"].src="assets/images/ch2-19-depart-02.webp";art.push(fineArt["19-depart-02"]);
fineArt["19-depart-03"]=new Image();fineArt["19-depart-03"].src="assets/images/ch2-19-depart-03.webp";art.push(fineArt["19-depart-03"]);
fineArt["19-depart-04"]=new Image();fineArt["19-depart-04"].src="assets/images/ch2-19-depart-04.webp";art.push(fineArt["19-depart-04"]);
fineArt["19-team-hina-source"]=new Image();fineArt["19-team-hina-source"].src="assets/images/ch2-19-team-hina-source.png";art.push(fineArt["19-team-hina-source"]);
fineArt["19-team-sora-source"]=new Image();fineArt["19-team-sora-source"].src="assets/images/ch2-19-team-sora-source.png";art.push(fineArt["19-team-sora-source"]);
// Chapter two extension. The original zero/one books and dialogue are unchanged.
const twoTitle='第２章　人間に戻る方法';
const book2={};let twoEntry;
for(const raw of CH2_SCRIPT.trim().split('\n')){
 if(raw.startsWith('@')){let [id,pic,place,goal]=raw.slice(1).split('|');twoEntry=book2[id]={id,pic,place,goal,lines:[]};}
 else if(raw){twoEntry.lines.push(raw.split('|'))}
}
const order2=Object.keys(book2);
const encounters=[
 {name:'ぷるりん',hp:106,dmg:19,art:[1074,154,403,339],height:320,moves:['体当たり','泡','ためる','大波'],line:'橋の下へ潜ろう。カエルの吸い取りで霧を晴らせるよ！'},
 {name:'風切りトンボ',hp:145,dmg:24,art:[1039,545,470,353],height:325,moves:['風の矢','急降下','ためる','竜巻'],line:'風の副会長と連携し、手紙を守りながら霧を払おう。'},
 {name:'水路のぬし・ドンヒゲ',hp:238,dmg:29,art:[0,102,1039,816],height:462,moves:['水の砲弾','ためる','大津波','突進','あばれる'],line:'総務部長の援護で古い水路を開こう。水鏡の剣と合体奥義で霧を払え！'}
];
allies.push(
 {title:'防災部長の盾',pic:3,crew:true,hint:'橋を支え、次の攻撃を２回軽減',message:'防災部長「橋もみんなも守るぞ！」',use(f){f.shield=2;damage(29+f.bond*5);f.energy+=24}},
 {title:'風の援護',pic:4,hint:'風を抑えて回避しやすくする',message:'風の副会長「私が風を抑えるね！」',use(f){f.tailwind=true;damage(39+f.bond*5);f.energy+=22}},
 {title:'三人の連携援護',pic:0,crew:true,hint:'古い水路を開き、盾と回復で支援',message:'総務部長「水路を開けたわ！」　防災部長「盾は任せろ！」　会計部長「回復薬です！」',use(f){f.shield=2;recover(35+f.healing);damage(56+f.bond*7);f.energy+=38}}
);
let ch2At=0,ch2Travel=null,ch2Anim=null,ch2Fade=null,ch2LastScene='',ch2SceneT=0;
const oldEndOne=endOne,oldResume=resume,oldShowLine=showLine,oldRender2=render,oldStep2=step,oldTrack2=soundtrack,oldBattleEnd2=battleEnd,oldMap2=showRouteDialog,oldGallery2=listPages,oldPortrait2=portrait;
const ch2Locations=['池のほとり','石橋','薬師堂へ続く道','薬師堂の下の水路','薬師堂','片柳小学校'];
const ch2Pos=[[1232,458],[1000,580],[805,402],[639,448],[497,442],[1125,531]];
function setTwoGoal(at){ch2At=at;growth.ch2At=at}
function initTwo(){chapter=2;inStory=true;fight=null;ch2Travel=null;ch2Anim=null;growth.ch2At=0;growth.ch2Won=[];growth.ch2Trained=[];growth.ch2Human=false;setTwoGoal(0);stage2('mirror')}
endOne=function(){oldEndOne();let acts=[['第２章へ進む',initTwo,'hot'],['仲間図鑑',openGallery,'alt'],['第１章をもう一度',initOne],['表紙へ',curtain0]];panel('第２章「人間に戻る方法」へ','Lv.'+growth.level+'　｜　開いた水門 3 / 3　｜　反撃 '+growth.evades+' 回',acts,'第１章クリア！　成長と仲間を引き継いで冒険を続けよう。')};
resume=function(){
 if(saved?.growth?.storyChapter!==2)return oldResume();
 inStory=true;({name,row,growth}=JSON.parse(JSON.stringify(saved)));chapter=2;minutes=growth.minutes||1037;ch2At=growth.ch2At||0;ch2Travel=null;ch2Anim=null;fight=null;stage2(growth.storyStage||'mirror')
};
function twoExpand(entry){return entry.lines.map(([s,str,pic,idx,mod])=>{
 let role=s==='P'?'H':s,txt=spokenPunctuation(storyName(str));
 if(row&&(s==='P'||s==='H'))txt=txt.replaceAll('わたしたち','ぼくたち').replaceAll('わたし','ぼく');
 let a=(s==='B7'||s==='A7')?'会計部長':s==='P'?name:s==='H'?frogVoice:s==='HM'?name+'・ミナモ':actorId(s),i=idx!==undefined?+idx:/^[ABV]\d+$/.test(s)?+s.slice(1):undefined;
 let l=[a,txt,'',pic,i];l.role=role;l.form=s==='P'?'human':s==='H'?'frog':'';
 if(mod){l.page=i;l.magic=mod==='magic'}return l
})}
function stage2(id){
 chapter=2;inStory=true;fight=null;ch2Travel=null;ch2Anim=null;slowMode=!!growth.slow;
 if(id==='end2')return finishTwoNew();
 if(/^fight2[ABC]$/.test(id))return fightTwo('ABC'.indexOf(id.slice(-1)));
 if(!book2[id])id='mirror';
 let e=book2[id];loc=id==='together'?'薬師堂（学校へ出発）':e.place;saveStory(id);set('talk',e.pic,twoTitle);showClock();setGoal(e.goal);
 if(id==='awaken')growth.ch2Human=true;
 talk(twoExpand(e),()=>afterTwo(id))
}
function afterTwo(id){
 switch(id){
 case 'mirror':return twoAnimate('transform2',4.0,'水鏡の力が目覚める',()=>stage2('awaken'));
 case 'awaken':return stage2('road');
 case 'road':return travelTwo(1,'bridge');
 case 'slime':return twoAnimate('morph2',3,'カエルの姿で水中へ',()=>fightTwo(0));
 case 'winA':return upgradeTwo(0,()=>stage2('news'));
 case 'enemy2':return travelTwo(2,'dragon');
 case 'dragon':return fightTwo(1);
 case 'winB':return upgradeTwo(1,()=>travelTwo(3,'river'));
 case 'river':return fightTwo(2);
 case 'winC':return upgradeTwo(2,()=>travelTwo(4,'chair2'));
 case 'chair2':return stage2('lift2');
 case 'lift2':return twoAnimate('chairLift2',2.0,'会長を起こす',()=>stage2('chairUp'));
 case 'sky':return stage2('together');
 case 'together':return finishTwoNew();
 default:return stage2(order2[order2.indexOf(id)+1]);
 }
}
function travelTwo(to,id){
 ch2Travel={from:ch2At,to,start:t,done:()=>{setTwoGoal(to);stage2(id)}};set('travel2','map2',twoTitle);loc=ch2Locations[ch2At];showClock();setGoal(ch2Locations[ch2At]+' → '+ch2Locations[to]);panel('移動中','水路沿いの道を進もう。',[['到着する',arriveTwo,'hot']],'現在地を地図に表示しています。')
}
function arriveTwo(){if(!ch2Travel)return;let cb=ch2Travel.done;ch2Travel=null;cb()}
function twoAnimate(pic,duration,label,done){
 ch2Anim={start:t,duration,done};set('anim2',pic,twoTitle);setGoal(label);panel(label,'',[['演出をスキップ',endAnimTwo,'alt']])
}
function endAnimTwo(){if(!ch2Anim)return;let cb=ch2Anim.done;ch2Anim=null;cb()}
function fightTwo(i){
 chapter=2;inStory=true;let id='fight2'+'ABC'[i];loc=ch2Locations[i===0?1:i===1?2:3];saveStory(id);showClock();
 duel(i,false,false);
 fight.heals=i===2?3:2;fight.ally=allies[i+3];setGoal(encounters[i].name+'　｜　黒い霧を取り除く');chooseMove(encounters[i].line)
}
battleEnd=function(win){
 if(chapter!==2)return oldBattleEnd2(win);
 let f=fight,i=f.index;battleState(win?'won':'lost');f.response='';f.attack='';
 if(!win){panel('ミナモ','もう一度挑戦しよう！　体力は全部戻るよ。',[['もう一度',()=>fightTwo(i),'hot'],['ゆっくり再挑戦',()=>{growth.slow=true;slowMode=true;fightTwo(i)},'alt']]);return}
 let wins=growth.ch2Won??=[];if(!wins.includes(i)){wins.push(i);growth.level=(growth.level||4)+1;growth.evades=(growth.evades||0)+f.evades}
 const to='win'+'ABC'[i];saveStory(to);setGoal(f.spec.name+'　｜　霧を払った！');
 panel('勝利！　Lv.'+growth.level,'黒い霧が晴れた！',[['仲間の声を聞く',()=>stage2(to),'hot']],'経験値 ＋100　・　反撃 '+f.evades+' 回')
};
function upgradeTwo(i,done){if((growth.ch2Trained??=[]).includes(i))return done();set('upgrade','map2',twoTitle);setGoal('Lv.'+growth.level+'　｜　成長する力を選ぼう');panel('成長する力を一つ選ぼう','次の冒険に備えよう。',[['攻撃 ＋5',()=>up('power'),'hot'],['体力 ＋18',()=>up('health'),'alt'],['きずな ＋1',()=>up('bond'),'aid']]);function up(k){growth[k]=(growth[k]||0)+1;growth.ch2Trained.push(i);checkpoint();drumSound(true,true);done()}}
function finishTwoNew(){chapter=2;inStory=true;fight=null;setTwoGoal(4);loc='片柳小学校への道';saveStory('end2');set('done2','end2',twoTitle);showClock();setGoal('第２章　人間に戻る方法　・　完');panel('次回　第３章「消えた御蔵」','消えていく道。消えていく町の名前。帰る場所を、みんなで取り戻せ。',[['仲間図鑑',openGallery,'hot'],['表紙へ',curtain0,'alt']],'Lv.'+growth.level+'　｜　会長救出　｜　第３章は次回のお楽しみ')}
showLine=function(){
 if(chapter!==2)return oldShowLine();
 let l=lines[lineNo],[actor,words,button,pic,focus]=l;
 if(pic)scene=pic;if(Number.isInteger(focus))who=focus;learn(l);lineTime=t;
 $('speaker').className=l.role==='H'?'me':l.role==='M'?'water':'';
 const acts=[['次へ　›',next,'hot']];
 if(lineNo>0)acts.push(['一つ前',()=>{lineNo--;scene=book2[storyStage].pic;for(let i=0;i<=lineNo;i++){if(lines[i][3])scene=lines[i][3];if(Number.isInteger(lines[i][4]))who=lines[i][4]}showLine()},'alt']);
 if(lines.length-lineNo>1)acts.push(['この場面をスキップ',()=>skipTalk(0),'alt']);
 panel(actor===frogVoice?name+'（カエル）':actor,words,acts,(lineNo+1)+' / '+lines.length+(l.page!=null?'　｜　仲間図鑑に登録':''));
 portrait(l);
};
portrait=function(l){
 if(chapter!==2)return oldPortrait2(l);
 if(l.form==='human'||l.form==='frog'){let cv=$('talkPortrait'),d=cv.getContext('2d');cv.hidden=false;cv.className='heroFace';d.clearRect(0,0,cv.width,cv.height);square(d,people,row?443:119,row?65:85,256,256,0,0,cv.width);return}
 if(storyStage==='ground'&&l.role==='G'){let cv=$('talkPortrait'),d=cv.getContext('2d'),im=fineArt['16-ground-01'];if(im?.complete&&im.width){cv.hidden=false;cv.className='';d.clearRect(0,0,cv.width,cv.width);square(d,im,im.width*.385,im.height*.25,im.height*.27,im.height*.27,0,0,cv.width);return}}
 let en=['ぷるりん','風切りトンボ','ドンヒゲ'].indexOf(l[0]);if(en>=0){let cv=$('talkPortrait'),d=cv.getContext('2d');cv.hidden=false;cv.className='';d.clearRect(0,0,cv.width,cv.height);if(en===0&&storyStage==='winA'){const im=fineArt[lineNo<4?pair('05-relief-hina','05-relief-sora'):pair('05-happy-hina','05-happy-sora')];if(im?.complete&&im.width){square(d,im,im.width*.64,im.height*.20,im.height*.48,im.height*.48,0,0,cv.width);return}}let [x,y,w,h]=encounters[en].art;square(d,ch2Foes,x,y,w,h,0,0,cv.width);return}
 oldPortrait2(l)
};
function drawTile2(im,i){let sw=im.width/2,sh=im.height/2;drawFill(g,im,(i%2)*sw,Math.floor(i/2)*sh,sw,sh,0,0,W,H)}
function backdrop2(i){drawTile2(ch2Bg,i)}
function ch2Hero(x,y,h=620,pose=0){let [sx,sy,sw,sh]=[[12,0,450,506],[511,6,512,500],[1068,0,443,506],[16,512,426,512],[479,528,564,496],[1054,517,450,507]][row*3+pose];g.drawImage(ch2Blade,sx,sy,sw,sh,x-h*sw/sh/2,y-h,h*sw/sh,h)}
function ch2Foe(i,x,y,h,clear=false){if(i===0&&clear&&moodSprite('slime-happy',x,y,h))return;let [sx,sy,sw,sh]=encounters[i].art;if(!clear){for(let j=0;j<5;j++)glow(x+Math.cos(t+j)*h*.45,y-h*.5+Math.sin(t+j)*h*.35,h*.55,'#7c2ca166')}g.drawImage(ch2Foes,sx,sy,sw,sh,x-h*sw/sh/2,y-h,h*sw/sh,h)}
function tinyMinamo(x=675,y=850,h=210){sprite(0,x,y,h)}
function office2(i,magic,x=1170,y=500,r=280){let im=magic&&i>=5&&![7,8,11].includes(i)?crew:null;g.save();glow(x,y,r*1.35,'#9feffe77');g.beginPath();g.roundRect(x-r,y-r,r*2,r*2,28);g.clip();if(im){let j=i-5;drawFill(g,im,j%4*443.5,Math.floor(j/4)*443.5,443.5,443.5,x-r,y-r,2*r,2*r)}else{drawHead(g,i,magic,x-r,y-r,2*r)}g.restore();if(magic)cast(x,y+r,clamp((t-lineTime)/2,0,1),r*2)}
function mapTwo(lost=false){
 if(!mapBg)mapBg=makeMapBackground();g.drawImage(mapBg,0,0);g.fillStyle='#0a386854';g.fillRect(0,0,W,H);
 for(let i=0;i<4;i++){road(g,roads1[i],30,'#23435c');road(g,roads1[i],18,'#4cc5d5')}
 for(let [x,y,n] of landmark)labelMap(n,x,y,'#21465c',25);
 const pos=ch2Pos;g.save();g.lineCap='round';g.lineWidth=11;
 for(let i=0;i<4;i++){let [x,y]=pos[i],[xx,yy]=pos[i+1];g.strokeStyle=i<ch2At?'#ffc956':'#eff5b5';g.setLineDash(i<ch2At?[]:[15,12]);g.beginPath();g.moveTo(x,y);g.lineTo(xx,yy);g.stroke()}
 g.setLineDash([]);if(lost){
  g.strokeStyle='#a3a7a7';g.lineWidth=12;g.setLineDash([16,22]);g.beginPath();g.moveTo(...pos[4]);g.bezierCurveTo(550,275,995,345,...pos[5]);g.stroke();g.setLineDash([]);
  battleText('消えた道',790,315,34,'#fff1cb');
  const route=()=>{g.beginPath();g.moveTo(...pos[4]);g.bezierCurveTo(650,780,970,800,...pos[5])};
  const active=lines[lineNo]?.[1]?.includes('まだ通れる')||storyStage==='together';
  g.strokeStyle='#254a37';g.lineWidth=21;route();g.stroke();
  g.strokeStyle='#71cd94';g.lineWidth=11;route();g.stroke();
  if(active){
   const pulse=reduced?.85:.60+.32*Math.sin(t*3);
   g.save();g.globalAlpha=pulse;g.strokeStyle='#d4ff9d';g.shadowColor='#9dffaa';g.shadowBlur=22;g.lineWidth=15;route();g.stroke();g.restore();
   // Arrows travel from the shrine towards Kata Yanagi Elementary School.
   for(let j=0;j<4;j++){const u=reduced?(j+.5)/4:(j*.25+t*.19)%1,v=1-u;
    const px=v*v*v*pos[4][0]+3*v*v*u*650+3*v*u*u*970+u*u*u*pos[5][0],py=v*v*v*pos[4][1]+3*v*v*u*780+3*v*u*u*800+u*u*u*pos[5][1];
    const dx=3*v*v*(650-pos[4][0])+6*v*u*(970-650)+3*u*u*(pos[5][0]-970),dy=3*v*v*(780-pos[4][1])+6*v*u*(800-780)+3*u*u*(pos[5][1]-800);
    g.save();g.translate(px,py);g.rotate(Math.atan2(dy,dx));g.fillStyle='#f5ffbb';g.strokeStyle='#234a36';g.lineWidth=3;g.beginPath();g.moveTo(16,0);g.lineTo(-10,-10);g.lineTo(-5,0);g.lineTo(-10,10);g.closePath();g.fill();g.stroke();g.restore();
   }
  }
  battleText('残された道',900,745,33,'#dcffd9')
 }
 const labelPos=[[1250,406],[945,630],[798,352],[676,506],[470,378],[1190,562]];
 for(let i=0;i<6;i++){let [x,y]=pos[i];oval(x,y,17,17,i===ch2At?'#ffcf51':'#f2f7e2','#16374c',4);let [lx,ly]=labelPos[i];labelMap(ch2Locations[i],lx,ly,'#143e53',i===3?27:30)}
 let [px,py]=pos[Math.min(ch2At,5)];if(ch2Travel){let [xx,yy]=pos[ch2Travel.to],p=clamp((t-ch2Travel.start)/4.5,0,1);px+=(xx-px)*p;py+=(yy-py)*p}
 if(storyStage==='river'){let [rx,ry]=pos[3];g.setLineDash([8,8]);line(rx,ry,rx+66,ry+52,'#bf81e9',8);g.setLineDash([]);oval(rx+66,ry+52,12,12,'#bf81e9','#fff5cf',3);labelMap('旧水路',rx+108,ry+92,'#57326e',27)}
 if(ch2At===4&&(phase==='done2'||storyStage==='together'&&['depart2','preview2'].includes(scene))){
  const u=.19,v=1-u;px=v*v*v*pos[4][0]+3*v*v*u*650+3*v*u*u*970+u*u*u*pos[5][0];py=v*v*v*pos[4][1]+3*v*v*u*780+3*v*u*u*800+u*u*u*pos[5][1];
 }
 positionPin(px,py);g.restore();box(24,25,777,106,'#11375aeb',20,'#beeaff');battleText('もうひとつの御蔵　冒険の道しるべ',410,94,38,'#e6faff');box(24,844,1090,72,'#16364beb',16);battleText('水色：第１章の水路　黄色：今回の道　｜　物語用略図',569,892,33,'#d7fffc');
}
function ch2Particles(strength=1){if(reduced)return;g.save();g.globalCompositeOperation='screen';for(let j=0;j<48;j++){let p=(j*.618+t*.16)%1,a=j*2.399+t*.8+p*3,r=65+(1-p)*770;let xx=836+Math.cos(a)*r,yy=470+Math.sin(a)*r*.56;g.globalAlpha=Math.sin(Math.PI*p)*strength*.76;if(j%5===0)spark(xx,yy,7+j%9);else oval(xx,yy,2+j%4,2+j%4,j%2?'#ffe2a4':'#8adfff')}g.restore()}
function waters2(i){if(reduced)return;g.save();let rect=i===0?[5,490,650,390]:i===1?[0,520,380,400]:[0,570,830,290];g.beginPath();g.rect(...rect);g.clip();for(let j=0;j<24;j++){let x=rect[0]+(j*149)%rect[2],y=rect[1]+(j*53)%rect[3];g.globalAlpha=.25+.22*Math.sin(t*2+j);line(x,y,x+24+14*Math.sin(t*2+j),y+2,'#bdf2ff',2.5)}g.restore()}
function renderTwo(){
 if(scene==='arena'){drawDuel();return}
 if(['map2','map2lost'].includes(scene)){mapTwo(scene==='map2lost');return}
 if(['steel','unknown','groundEcho'].includes(scene)){onePic();return}
 if(scene==='rememberSchool'){drawFill(g,schoolArt,0,0,schoolArt.width,schoolArt.height,0,0,W,H);return}
 if(scene==='rememberTrail'){paintMap0();return}
 if(scene==='pondPair'){bothFrogs();return}
 if(scene==='reflect2'){bothFrogs();const x=835,y=450,r=220;glow(x,y,r*1.5,'#affaff');g.save();g.beginPath();g.arc(x,y,r,0,TAU);g.clip();square(g,people,row?443:119,row?65:85,256,256,x-r,y-r,r*2);g.restore();oval(x,y,r+8,r+8,null,'#a8f3ff',6);ch2Particles(.75);return}
 if(scene==='transform2'){let p=ch2Anim?clamp((t-ch2Anim.start)/ch2Anim.duration,0,1):1;drawTile2(ch2Cut,row);if(p<.6){g.save();g.globalAlpha=1-clamp((p-.12)/.48,0,1);bothFrogs();g.restore()}ch2Particles(1);if(p<1)cast(836,890,p,850);return}
 if(scene==='sword2'){drawTile2(ch2Extra,row);air();return}
 if(scene==='chairDown2'||scene==='chairLift2'){
  let p=ch2Anim?clamp((t-ch2Anim.start)/ch2Anim.duration,0,1):0;
  drawTile2(ch2Extra,2+row);if(p>0){g.save();g.globalAlpha=p;drawTile2(ch2Cut,2+row);g.restore();ch2Particles(.6)}return
 }
 if(['chairUp2','chairReflect','ancient2','newsShrine'].includes(scene)){drawTile2(ch2Cut,2+row);air();if(scene==='chairReflect'){ripple(740,864,260);glow(740,786,168,'#96ecff66')}if(scene==='ancient2'){g.save();glow(1200,679,158,'#ffe4a777');for(let i=0;i<5;i++)spark(1050+i*80,688+Math.sin(t+i)*9,8+i);g.restore()}if(scene==='newsShrine')office2(6,true,1250,330,182);return}
 if(scene==='groundMirror'){onePicGround();return}
 if(scene==='island2'||scene==='end2'){backdrop2(3);if(!reduced){for(let j=0;j<3;j++){g.save();g.globalAlpha=.15;g.drawImage(vapor2,80+j*540+Math.sin(t*.16+j)*75,780+j*21,560,85);g.restore()}}air();if(scene==='end2'){g.fillStyle='#05203977';g.fillRect(0,0,W,H);battleText('人 間 に 戻 る 方 法',836,426,100,'#ffedbb');battleText('第 二 章　完',836,580,72,'#b7f6ff')}return}
 let index=/^(bridge|slime|bubble)/.test(scene)?0:/^(road|news|dragon|wind)/.test(scene)?1:2;
 backdrop2(index);waters2(index);air();
 let z=reduced?0:Math.sin(t*3)*7;
 if(scene==='bridgeDef'||scene==='bridgeMoney'||scene==='bridgeMagic'){drawTile2(ch2Office,scene==='bridgeDef'?0:scene==='bridgeMoney'?1:2);if(scene==='bridgeMagic')ch2Particles(.65);return}
 if(scene.startsWith('bridge')){ch2Hero(825,865,465);tinyMinamo(1010,860,145);if(scene==='bridgeDef'||scene==='bridgeMagic')office2(8,scene==='bridgeMagic',1210,490,265);if(scene==='bridgeMoney')office2(7,false,1210,490,265);if(scene==='bridgeShake'){g.save();for(let j=0;j<7;j++)glow(370+j*80,360,22,'#e0d7c5');g.restore()}return}
 if(scene.startsWith('slime')||scene==='bubbleRide'){ch2Hero(835,865,450);tinyMinamo(685,862,160);ch2Foe(0,1245,800+z,360,scene!=='slimeFog');for(let j=0;j<5;j++){let p=(t*.28+j/5)%1;oval(1040+Math.sin(j)*140,750-p*420,26+p*48,26+p*48,'#c4efff33','#c8f6ffb0',3)}if(scene==='bubbleRide'){let p=(Math.sin((t-lineTime)*1.1)+1)/2;oval(540+p*490,690-160*p,140,140,'#b4f3ff44','#e0ffff',4)}return}
 if(scene==='road2'||scene==='news2'){ch2Hero(740,890,575);tinyMinamo(525,865,170);if(scene==='news2')office2(6,true,1260,365,228);return}
 if(scene.startsWith('dragon')||scene==='wind2'){ch2Hero(440,890,515);tinyMinamo(675,865,150);ch2Foe(1,1200,660+z,350,scene!=='dragonFog');if(scene==='wind2')office2(4,true,1150,350,205);return}
 if(scene==='admin2'||scene==='adminMagic'){ch2Hero(500,885,535);tinyMinamo(745,862,150);office2(5,scene==='adminMagic',1180,450,265);return}
 ch2Hero(1120,880,475);tinyMinamo(1370,864,155);
 if(scene.startsWith('catfish')){ch2Foe(2,575,820+z,490,scene==='catfishClear');ripple(530,795,319)}
 if(scene==='river2'){ch2Foe(1,635,575+z,215,true)}
}
function onePicGround(){g.drawImage(lane9,0,0,W,H);laneTrail(true);local9(1,962,723,385);foot0(1128,800,3.02,1.1,growth.mark0);ripple(1128,811,244);glow(1128,741,195,'#ffea737a');}
render=function(){if(chapter!==2)return oldRender2();g.save();g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';renderTwo();g.restore()};
step=function(dt){oldStep2(dt);if(chapter!==2||gal.open||$('journal').open||$('mapDialog').open||document.hidden)return;if(ch2Travel&&t-ch2Travel.start>(reduced?.7:4.5))arriveTwo();if(ch2Anim&&t-ch2Anim.start>(reduced?.4:ch2Anim.duration))endAnimTwo()};
soundtrack=function(){if(chapter!==2)return oldTrack2();if(scene==='arena'&&fight&&!['won','lost'].includes(fight.state))return CH2_BATTLE;if(['steel','unknown'].includes(scene))return 18;if(['chairUp2','chairReflect','ancient2','newsShrine','island2','end2','map2lost','groundEcho','groundMirror'].includes(scene))return CH2_END;return CH2_STORY};
showRouteDialog=function(){if(chapter!==2)return oldMap2();$('mapDialog').showModal();g.save();mapTwo(['sky','together','end2'].includes(storyStage));g.restore();$('mapCanvas').getContext('2d').drawImage(c,0,0);text('mapCaption','物語用の略図：池 → 石橋 → 水路 → 薬師堂 → 片柳小学校。');render()};
$('mapBtn').onclick=showRouteDialog;
listPages=function(){oldGallery2()};
const ch2HomeOld=curtain0;
curtain0=function(){ch2Travel=null;ch2Anim=null;ch2HomeOld();text('chapter','第０章　〜　第２章');text('note','第０章「いつもの御蔵」 → 第１章「水鏡の声」 → 第２章「人間に戻る方法」　／　場面ごとに自動保存')};
const ch2AllyOld=allyArt;
allyArt=function(f,q){if(chapter!==2||f.index!==2)return ch2AllyOld(f,q);g.save();g.globalAlpha=Math.min(1,Math.sin(Math.PI*q)*3);for(let [i,x] of [[5,426],[8,836],[7,1246]]){office2(i,true,x,420,190);battleText(ordinary[i],x,661,39,'#fff4cc')}battleText('三人の連携援護',836,775,62,'#fff4cc');cast(836,860,q,690);g.restore()};
let changes=0;

const ch2HeadOld=drawHead;
drawHead=function(ctx,i,magic,x,y,w){
 if([7,8].includes(i)){
  // Face-centred square crops, rather than the centre of the landscape panel.
  const face=i===7?(magic?[1255,471,314]:[1254,0,314]):(magic?[405,471,314]:[405,0,314]);
  const scale=ch2Office.width/1672;ctx.save();ctx.beginPath();ctx.arc(x+w/2,y+w/2,w/2,0,TAU);ctx.clip();
  drawFill(ctx,ch2Office,face[0]*scale,face[1]*scale,face[2]*scale,face[2]*scale,x,y,w,w);ctx.restore();return;
 }
 ch2HeadOld(ctx,i,magic,x,y,w)
};

// Chapter 2 cinematic art controller; original chapters are untouched.
const pair=(h,s)=>row?s:h;
let fineNow='',finePrev='',fineStarted=0,fxTag='',fxAudio=null,victoryCueDone=false;
const twoFineRender=render, twoFineShow=showLine, twoFineStage=stage2, twoFineFight=fightTwo;
function fineCut(){
 const l=phase==='talk'?lines[lineNo]:null, a=l?.[0]||'', w=l?.[1]||'', id=storyStage;
 const hs=pair('14-arrive-01','14-arrive-02'),hu=pair('14-chair-03','14-chair-04');
 const bridge=pair('04-meeting-hina-01','04-meeting-sora-01');
 const calm=pair('07-comms-01','07-comms-02'),road=pair('03-road-02','03-road-03');
 const admin=pair('river-continuity-hina:1','river-continuity-sora:1'),magic=pair('river-continuity-hina:1','12-admin-sora-03');
 const cat=pair('river-continuity-hina:0','river-continuity-sora:0');
 if(phase==='done2')return '19-depart-03';
 if(phase==='anim2'){
  if(scene==='transform2')return pair('02-transform-01','02-transform-02');
  if(scene==='morph2')return pair('05-morph-01','05-morph-02');
  if(scene==='chairLift2')return ch2Anim&&t-ch2Anim.start<1?pair('14-chair-01','14-chair-02'):hu;
 }
 if(phase!=='talk')return '';
 switch(id){
 case 'mirror':
  if(scene==='rememberSchool')return w.includes('夏祭り')?pair('01-memory-01','01-memory-02'):'';
  if(scene==='rememberTrail'){if(w.includes('みんな、どうしてる')||w.includes('帰りたい'))return '';return pair('01-memory-03','01-memory-04')}
  if(scene==='reflect2')return pair('01-reflection-01','01-reflection-02');
  return '';
 case 'awaken':return lineNo<2?pair('02-transform-01','02-transform-02'):scene==='sword2'?'':pair('02-transform-03','02-transform-04');
 case 'road':return lineNo===3?road:scene==='map2'?'':lineNo===0?'03-road-01':road;
 case 'bridge':
  if(scene==='bridgeMoney')return bridge;
  if(scene==='accountMagic'||scene==='accountAwaken')return pair('account-awake-hina','account-awake-sora');
  if(scene==='bridgeShake')return pair('04-bridge-01','04-bridge-02');
  if(scene==='bridgeMagic')return pair('bridge-shield-hina','04-meeting-sora-02');
  if(scene==='bridgeDef')return bridge;
  return bridge;
 case 'slime':
  if(scene==='slimeFog')return '05-slime-02';
  return pair('04-meeting-hina-03','05-slime-01');
 case 'winA':
  if(scene==='bubbleRide')return pair('06-bubbles-01','06-bubbles-02');
  if(scene==='morphBack')return lineNo===6?pair('05-morph-01','05-morph-02'):pair('05-morph-03','05-morph-04');
  return lineNo<4?pair('05-relief-hina','05-relief-sora'):lineNo<6?pair('05-happy-hina','05-happy-sora'):pair('05-morph-03','05-morph-04');
 case 'news':return scene==='news2'?pair('07-comms-03','07-sora-fix-source'):lineNo<2?pair('06-bubbles-03','06-bubbles-04'):calm;
 case 'enemy2':return lineNo===lines.length-1?'08-castle-source':'';
 case 'dragon':
  if(scene==='wind2')return pair('09-dragon-02','09-dragon-03');
  if(scene==='dragonFog')return pair('09-rescue-01','09-rescue-02');
  return '09-dragon-01';
 case 'winB':
  if(scene==='letter2'&&!w.includes('一緒に行こう')&&!w.includes('薬師堂！？'))return '10-letter-01';
  if(scene==='wind2')return pair('09-dragon-02','09-dragon-03');
  if(w.includes('一緒に行こう'))return '10-letter-02';
  return pair('09-rescue-03','09-rescue-04');
 case 'river':
  if(scene==='riverTry')return pair('11-river-01','11-river-02');
  if(scene==='oldGate2')return pair('river-continuity-hina:2','river-continuity-sora:2');
  if(scene==='map2')return '';
  if(scene==='adminMagic')return pair('river-continuity-hina:2','river-continuity-sora:2');
  if(scene==='admin2')return admin;
  if(scene==='catfishFog')return lineNo>=36?pair('river-continuity-hina:2','river-continuity-sora:2'):cat;
  return lineNo<2?pair('10-hina-fix-source','10-letter-04'):lineNo<5?pair('10-hina-fix-source','10-letter-04'):cat;
 case 'winC':return scene==='river2'?pair('stairs-hina','stairs-sora'):pair('13-after-01','13-after-02');
 case 'chair2':return lineNo<14?pair('river-continuity-hina:3','river-continuity-sora:3'):pair('14-chair-01','14-chair-02');
 case 'lift2':return pair('14-chair-01','14-chair-02');
 case 'chairUp':return scene==='chairReflect'?lineNo>=18?'15-reflect-03':pair('15-reflect-01','15-reflect-02'):hu;
 case 'ground':return scene==='groundMirror'?w.includes('声')||w.includes('……？')?'16-ground-04':'16-ground-03':lineNo===2?'16-ground-02':'16-ground-01';
 case 'ancient':return scene==='ancient2'?'15-reflect-04':scene==='newsShrine'?pair('14-arrive-03','14-arrive-04'):pair('15-reflect-01','15-reflect-02');
 case 'sky':return scene==='map2lost'?'':scene==='chairUp2'?pair('18-sky-03','18-sky-04'):pair('sky-mirror-hina','sky-mirror-sora');
 case 'together':return scene==='preview2'?'19-depart-03':scene==='depart2'?pair('depart-down-hina','depart-down-sora'):scene==='team2'?pair('19-team-hina-source','19-team-sora-source'):scene==='map2lost'&&(lineNo===0||w.includes('まだ通れる'))?'':pair('18-sky-03','18-sky-04');
 }
 return '';
}
function finePaint(key,zoom=0){
 const match=key.match(/^(river-continuity-(?:hina|sora)):(\d)$/);if(match){const sheet=fineArt[match[1]];if(!sheet?.complete||!sheet.width)return false;atlas(g,sheet,+match[2]);return true}
 const im=fineArt[key];if(!im?.complete||!im.width)return false;
 // keep proportions. Slight camera drift only, not artificial stretching.
 const z=1+zoom;drawFill(g,im,0,0,im.width,im.height,-W*(z-1)/2,-H*(z-1)/2,W*z,H*z);return true;
}
function groundReturnCut(){
 const n=lineNo,age=Math.max(0,t-lineTime),restored=n>=4||n===3&&(reduced||age>=.65);
 shrinePlate(false);
 const src=[893,472,663,469],h=610,w=h*src[2]/src[3],x=420,y=824-h;
 oval(x+w*.48,815,w*.43,25,'#16201f55');
 g.save();g.translate(x+w,0);g.scale(-1,1);g.drawImage(shrinePeople,...src,0,y,w,h);g.restore();
 // The same selected return sticker, on the same stone and with the same rotation.
 const mark=hasMark()?growth.mark0:0;
 if(restored){g.save();g.translate(returnX,returnY);g.scale(1,.42);foot0(0,0,returnAngle,.57,mark);g.restore()}
 if(!restored){
  const p=n===3?clamp(age/.65,0,1):0;
  const sx=n===3?949:1022,sy=n===3?776:866;
  let xx=sx+(returnX-sx)*p,yy=sy+(returnY-sy)*p;
  g.save();g.translate(xx,yy);g.scale(1,.42);foot0(0,0,returnAngle+.65*(1-p),.57,mark);g.restore();
  if(n===2)glow(xx,yy,60,'#ffcf4d70');
 }
 if(n===3&&age<1.1){glow(returnX,returnY,70,'#ffe28966');spark(returnX,returnY-16,14)}
 if(scene==='groundMirror'){
  const p=reduced?0:(t*.55)%1;
  glow(1370,814,110,'#a4f4ff55');
  oval(1370,814,35+100*p,12+28*p,null,'#e5ffff',3);
 }
}
function fineDust(type){
 if(reduced)return;
 g.save();g.globalCompositeOperation='screen';
 for(let j=0;j<36;j++){let q=(j*.618+t*.13)%1,x=(j*191.7+Math.sin(t*.7+j)*30)%W,y=H*(1-q);
 g.globalAlpha=.12+.42*Math.sin(q*Math.PI); if(type==='water'){oval(x,y,3+j%9,3+j%9,null,'#bbf7ff',2)}else{star2(x,y,2+j%5,j%3?'#ffdf89':'#98efff')}}
 g.restore()
}
function renderFineBattle(){
 const f=fight;if(!f)return;
 const a=f.state==='attack',q=clamp(f.age/(f.length||1),0,1),win=f.state==='won';
 let key=f.index===0?win?pair('05-happy-hina','05-happy-sora'):'05-slime-04':f.index===1?win?pair('09-rescue-03','09-rescue-04'):a&&f.attack==='help'?'09-dragon-04':pair('09-rescue-01','09-rescue-02'):win?pair('12-admin-hina-04','12-admin-sora-04'):pair('river-continuity-hina:2','river-continuity-sora:2');
 g.save();let recoil=f.state==='incoming'&&f.rush?Math.sin(q*Math.PI)*9:f.flash>0?Math.sin(f.flash*70)*6:0;g.translate(recoil,0);
 finePaint(key,.008+Math.sin(t*.7)*.005);g.restore();
 const x=f.index===1?820:f.index===2?1410:1250,y=f.index===1?565:f.index===2?755:420;
 if(!win){for(let j=0;j<5;j++){let k=t*1.4+j*1.26;glow(x+Math.sin(k)*145,y+Math.cos(k)*95,155,'rgba(135,42,211,'+(f.life/f.spec.hp*.28)+')')}}
 fineDust(f.index===0?'water':'magic');
 if(a){if(f.attack==='magic'||f.attack==='ult'){for(let j=0;j<16;j++){let d=clamp(q*1.5-j*.04,0,1);if(d>0&&d<1)glow((f.index===2?1020:380)+(x-(f.index===2?1020:380))*d,650-(650-y)*d+Math.sin(d*7+j)*43,45,'#42dfff88')}}else if(f.attack==='slice'){slashing(x,y,q,'#d8fff4')}else if(f.attack==='help'){ch2Particles(.7);battleText(f.ally.title,W/2,310,48,'#fff4ba')}else if(f.attack==='heal')cast(420,740,q,360)}
 if(f.state==='incoming'&&!f.response){let k=q*q;orb(x+((f.index===2?950:450)-x)*k,y+(645-y)*k,55,'#a34dbb')}
 if(f.response==='dodge'&&(f.state==='incoming'||f.state==='recover')){for(let j=0;j<6;j++){let p=(q+j*.08)%1;g.save();g.globalAlpha=1-p;oval(420+p*180,630-p*220,120*(1-p),40*(1-p),null,'#bdfaff',5);g.restore()}}
 if(f.response==='guard'&&(f.state==='incoming'||f.state==='recover'))oval(440,625,170,170,'#5bdfff33','#d6faff',7)
 for(let p of f.particles){if(f.index===1&&p.x>1080)continue;g.save();g.globalAlpha=Math.min(1,2*p.k);star2(p.x,p.y,13*p.k+4,p.col);g.restore()}
 battleHud(f);
 for(let p of f.labels){g.save();g.globalAlpha=clamp(p.k*3,0,1);battleText(p.msg,p.x,p.y,54,p.col);g.restore()}
 if(f.state==='incoming'){
  box(201,827,1270,89,'#071d34ec',30,'#ffe5b6');let x0=250,len=1172;
  box(x0,857,len,27,'#5191a4',12);box(x0+len*(1-f.window),857,len*f.window,27,'#ffce51',12);oval(x0+q*len,870,26,34,'#fffcf4','#543524',6);if(f.lit&&!f.response)battleText('今だ！',832,799,69,'#ffe182');
 }else if(f.state==='choose'){box(502,846,669,70,'#062331dc',28);battleText('奥義',583,895,39,'#ffe3a3');gauge(653,872,474,f.energy/100,'#ffcc56')}
}
render=function(){
 if(chapter!==2)return twoFineRender();
 if(phase==='talk'&&storyStage==='ground'){finePrev=fineNow='';groundReturnCut();return}
 if(scene==='arena'&&fight){renderFineBattle();return}
 let key=fineCut();
 if(!key){fineNow='';finePrev='';return twoFineRender()}
 if(key!==fineNow){finePrev='';fineNow=key;fineStarted=t}
 const age=t-fineStarted,p=reduced?1:clamp(age/.5,0,1);
 if(storyStage==='river'&&lineNo<5){let im=fineArt[key];if(im?.complete&&im.width){drawFill(g,im,0,im.height*.22,im.width*.83,im.height*.78,0,0,W,H)}else return twoFineRender()}else if(!finePaint(key,reduced?0:Math.min(.014,age*.0015)))return twoFineRender();
 if(finePrev&&p<1&&!(storyStage==='river'&&lineNo<5)){g.save();g.globalAlpha=1-p;finePaint(finePrev);g.restore()}
 if(storyStage==='mirror'||['transform2','morph2','chairLift2','adminMagic','team2'].includes(scene))fineDust(scene==='team2'?'magic':'water');
 if(p<1&&finePrev&&!reduced){g.save();g.globalAlpha=Math.sin(p*Math.PI)*.6;fineDust('magic');g.restore()}
 if(scene==='groundMirror'||scene==='chairReflect')fineDust('water');
 if(storyStage==='chairUp'&&scene==='chairReflect'&&lineNo>=21){glow(W*.48,H*.78,185,'#d1f9ff88');fineDust('water')}
 if(storyStage==='sky'&&scene==='island2'){fineDust('magic')}
 if(scene==='bubbleRide')fineDust('water');
 if(storyStage==='together'&&scene==='team2'){fineDust('magic');}
 if(phase==='done2')cap9('第２章　人間に戻る方法　完');
};
// Distant voices use their existing portraits; imagery stays at the shrine.
const fxFor={
 'mirror:reflect2':'Mirror','awaken:transform2':'Transform','awaken:sword2':'Sword','bridge:bridgeMagic':'Bridge-Shield','bridge:accountAwaken':'Transform',
 'slime:morph2':'Transform','winA:morphBack':'Transform','winA:bubbleRide':'Bubble-Ride','dragon:dragonFog':'Wind',
 'river:adminMagic':'River-Purify','chair2:chairDown2':'Shrine-Evening','chairUp:chairReflect':'Mirror','ground:groundMirror':'Mirror','together:team2':'Sword'
};
// Use the already unlocked Web Audio context for scene-triggered effects.
const fineFxBuffers=new Map();
function stopFineFx(){
 if(fxAudio){try{fxAudio.source?.stop();fxAudio.source?.disconnect();fxAudio.gain?.disconnect()}catch{}fxAudio=null}
 fxTag='';
}
async function cueFineFx(k,tag){
 if(!playing||!audioCtx||!k||fxTag===tag)return;
 stopFineFx();fxTag=tag;
 const fx={source:null,gain:null,ended:false};
 fxAudio=fx;
 try{
  const ctx=audioCtx;
  let buffer=fineFxBuffers.get(k);
  if(!buffer){
   const response=await fetch(ch2FxData[k]);
   if(!response.ok)throw Error('effect download '+response.status);
   buffer=await ctx.decodeAudioData(await response.arrayBuffer());
   if(fxAudio!==fx||!playing)return;
   fineFxBuffers.set(k,buffer);
   if(fineFxBuffers.size>2)fineFxBuffers.delete(fineFxBuffers.keys().next().value);
  }
  if(fxAudio!==fx||!playing)return;
  fx.source=ctx.createBufferSource();fx.gain=ctx.createGain();
  fx.source.buffer=buffer;fx.gain.gain.value=k==='Shrine-Evening'?.27:.45;
  fx.source.connect(fx.gain);fx.gain.connect(ctx.destination);
  fx.source.onended=()=>{fx.ended=true;fx.source.disconnect();fx.gain.disconnect()};
  fx.source.start();
 }catch{fx.ended=true}
}
const ch2StepFine=step;
step=function(dt){ch2StepFine(dt);if(chapter===1&&phase==='talk'&&scene==='cultureAwaken'&&playing&&t-officeStart<3){cueFineFx('Transform','culture-transform');return}if(chapter!==2||!playing){if(fxAudio)stopFineFx();return}
 let tag=storyStage+':'+scene, k=fxFor[tag];
 if(phase==='anim2'&&scene==='transform2'){tag='transform-intro';k='Transform'}
 if(phase==='duel'&&fight&&fight.state!=='won'){
  tag='battle-'+fight.index;k=['Water-Underwater','Wind','River-Purify'][fight.index];
 }
 if(k)cueFineFx(k,tag);
 else if(fxAudio&&!fxAudio.ended&&fxTag!==tag)stopFineFx();
};
soundtrack=function(){
 if(chapter!==2)return oldTrack2();
 if(phase==='duel'&&fight)return fight.state==='won'?(victoryCueDone?24:31):fight.state==='lost'?24:26+fight.index;
 if(['winA','winB','winC'].includes(storyStage))return phase==='talk'&&lineNo<4&&!victoryCueDone?31:24;
 if(['mirror'].includes(storyStage))return phase==='anim2'?25:24;
 if(['awaken','road','bridge','slime'].includes(storyStage))return 25;
 if(storyStage==='enemy2')return 30;
 if(storyStage==='dragon')return 27;
 if(storyStage==='river')return 28;
 if(['together','end2'].includes(storyStage)||phase==='done2')return 32;
 if(storyStage==='sky')return 29;
 return 24;
};
const fineChoose=chooseMove;
chooseMove=function(msg){fineChoose(msg);if(chapter===2&&fight){const f=fight,btn=$('buttons').children;
 if(f.index===0){f.frog=true;if(btn[2]){btn[2].disabled=true;btn[2].textContent='水中ではカエルの姿'}}
 else if(btn[2]){btn[2].disabled=true;btn[2].textContent='水鏡の剣士'}
 }};
const fineCombat=combatMove;combatMove=function(code){if(chapter===2&&code==='shift')return;return fineCombat(code)};
const fineFightStart=fightTwo;fightTwo=function(i){victoryCueDone=false;fineFightStart(i);fight.frog=i===0;chooseMove(encounters[i].line)};
const fineOpenTrack=openTrack;
openTrack=async function(id){
 await fineOpenTrack(id);
 if(chapter===2&&id===31&&musicSource?.track===31){
  const src=musicSource.source;src.loop=false;src.onended=()=>{if(musicSource?.source===src)victoryCueDone=true};
 }
};
// Advance time visibly during each actual journey, without moving the Chapter 0/1 clock.
const fineArrive=arriveTwo;arriveTwo=function(){if(chapter===2&&ch2Travel){minutes+=7;growth.minutes=minutes}fineArrive()};


// Continuity fixes: visual state follows the dialogue rather than advancing early.
const revisedRender=render,revisedShow=showLine,revisedFriend=friendArt;
let shownTransform=new Set(),transformAt=-100,officeTransform=-1,officeStart=-100,realmTitle='',realmAt=-100,lastRealmStage='';
function visualText(x,y,txt,tx,ty){
 g.save();let size=36;g.font='bold '+size+'px sans-serif';let w=Math.min(490,Math.max(170,g.measureText(txt).width+44));box(x-w/2,y-39,w,74,'#fffcefeb',20,'#6597a5');
 g.beginPath();g.moveTo(x-22,y+30);g.lineTo(tx,ty);g.lineTo(x+18,y+30);g.closePath();g.fillStyle='#fffcef';g.fill();g.textAlign='center';g.textBaseline='middle';g.fillStyle='#28526a';g.fillText(txt,x,y-2,w-24);g.restore()
}
friendArt=function(i,clear){
 revisedFriend(i,clear);
 if(i===1&&storyStage==='field2'&&phase==='talk'&&lineNo>=10){
  let x=1260,y=355;glow(x,y,38,'#ffdc99aa');oval(x,y,19,19,null,'#ffe9ad',3);
  visualText(1335,235,lines[lineNo]?.role==='ポン太'?'ここだよーっ！':'ポン太の声',x,y);
 }
 // The lightning vice-chair's warning is a communication cut-in, not a miniature body.
 if(i===2&&!clear&&phase==='talk'&&lines[lineNo]?.role==='A3'){
  g.save();box(55,140,360,280,'#092d41d9',20,'#f5d987');drawHead(g,3,true,116,152,232);battleText('雷の副会長',235,398,34,'#ffe6a8');g.restore()
 }
};
showLine=function(){
 let l=lines[lineNo],key=chapter+':'+storyStage+':'+l?.page;
 if(l?.magic&&!shownTransform.has(key)){shownTransform.add(key);transformAt=t;
  if((chapter===2&&storyStage==='bridge'&&[7,8].includes(l.page))||(chapter===1&&storyStage==='culture'&&l.page===11)){officeTransform=l.page;officeStart=t; if(chapter===1&&playing)cueFineFx('Transform','culture-transform')}
 }
 if(storyStage!==lastRealmStage){
  lastRealmStage=storyStage;
  realmTitle=['echo','echo2','ground'].includes(storyStage)?(storyStage==='echo'?'水鏡の向こう ― 現実の御蔵':'一方、現実世界の御蔵では……'):'';
  realmAt=t;
 }
 revisedShow();
 if(chapter===1&&storyStage==='win3'&&lineNo>=12)setGoal('三つの水門が開いた');
};
const oldWaterActive=waterActive;
waterActive=function(){return oldWaterActive()||chapter===1&&phase==='talk'&&((storyStage==='win2'&&lineNo===14)||(storyStage==='win3'&&lineNo>=10&&lineNo<=13))};
const originalStart=start;
start=function(i){shownTransform.clear();officeStart=-100;officeTransform=-1;return originalStart(i)};
const transformNext=next;
next=function(){
 if(!reduced&&phase==='talk'&&['cultureAwaken','accountAwaken','bridgeMagic'].includes(scene)&&t-officeStart<2.4&&lines[lineNo]?.magic) return;
 return transformNext();
};
function skyMirrorView(){
 if(!reduced){
  g.save();g.globalCompositeOperation='screen';
  // Only animate the actual waterfalls in the painted vision.
  const falls=[[614,352,32,111],[820,395,37,115],[1044,402,23,108],[1202,330,18,56]];
  for(let [x,y,w,h] of falls){
   g.save();g.beginPath();g.rect(x-w/2,y,w,h);g.clip();
   for(let j=0;j<20;j++){let p=(t*.82+j*.137)%1,xx=x-w/2+(j*7.1)%w,yy=y+p*h;
    g.globalAlpha=.12+.28*Math.sin(p*Math.PI);line(xx,yy,xx-3,yy+9+j%9,'#e0faff',1.8)}
   g.restore();
  }
  g.globalAlpha=.13;for(let j=0;j<9;j++){let xx=520+(j*87+t*9)%690,yy=480+Math.sin(j*4)*20;glow(xx,yy,42,'#e9d7ff80')}
  g.globalAlpha=1;
  for(let j=0;j<18;j++){let a=t*.38+j*TAU/18;let x=886+Math.cos(a)*495,y=307+Math.sin(a)*300;if(y>12&&y<618)spark(x,y,3+j%4)}
  for(let j=0;j<4;j++){let p=(t*.24+j/4)%1;g.globalAlpha=.45*(1-p);oval(883,665,40+p*170,11+p*27,null,'#c2fbff',2)}
  g.restore();
 }
 box(610,20,450,58,'#08263ac9',18,'#d4f5ff');battleText('水鏡に映る御蔵の全景',835,61,31,'#fff3ce');
}
function departureMotion(){
 if(reduced)return;
 g.save();for(let j=0;j<25;j++){let p=(t*.065+j*.137)%1,x=p*W,y=100+(j*131)%650+Math.sin(p*8+j)*32;g.globalAlpha=.25+.32*Math.sin(p*Math.PI);if(j%3===0){g.save();g.translate(x,y);g.rotate(p*8+j);oval(0,0,7,2.8,'#e9d1a0');g.restore()}else spark(x,y,2+j%3)}
 g.restore();
}
function shieldBarrier(){
 if(reduced)return;
 g.save();g.globalCompositeOperation='screen';let x=row?850:755,y=row?420:385;
 glow(x,y,90+14*Math.sin(t*4),'#39bfff95');
 for(let j=0;j<5;j++){let q=(t*.7+j/5)%1;g.globalAlpha=.25+.6*Math.sin(q*Math.PI);g.strokeStyle='#81dfff';g.lineWidth=4;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x-125-q*190,310-q*80,120+q*880,190+Math.pow(q-.52,2)*970);g.stroke()}
 g.globalAlpha=.78;g.strokeStyle='#a9edff';g.lineWidth=8;g.beginPath();g.moveTo(105,420);g.bezierCurveTo(280,170,640,130,1040,402);g.stroke();g.restore();
}
render=function(){
 // Transform once per awakening; later lines keep the completed portrait.
 if(chapter===1&&phase==='talk'&&scene==='awakenCard'&&[9,10].includes(who)){
  fieldBG(2,false);const side=580;g.save();g.beginPath();g.roundRect((W-side)/2,120,side,side,35);g.clip();
  let j=who-5;drawFill(g,crew,j%4*443.5,Math.floor(j/4)*443.5,443.5,443.5,(W-side)/2,120,side,side);g.restore();
  if(t-transformAt<1.2&&!reduced)cast(W/2,750,clamp((t-transformAt)/1.2,0,1),730);
 }else revisedRender();
 if(chapter===2&&phase==='talk'&&storyStage==='winC'&&scene==='river2'&&lineNo>=18){glow(1345,242,55,'#fff4b84f')}
 if(chapter===2&&phase==='talk'&&storyStage==='sky'&&scene==='island2'&&t-fineStarted>=.5)skyMirrorView();
 if(chapter===2&&phase==='talk'&&storyStage==='together'&&scene==='depart2')departureMotion();
 if(chapter===2&&phase==='talk'&&scene==='oldGate2'){glow(1490,515,65,'#ffcc6590');visualText(1350,350,'古い水門',1490,515)}
 if(chapter===2&&phase==='talk'&&scene==='adminMagic'&&!reduced){g.save();glow(770,470,125,'#c087ff45');if(t-transformAt<1.5)cast(770,770,clamp((t-transformAt)/1.5,0,1),480);g.restore()}
 if(chapter===2&&phase==='talk'&&storyStage==='bridge'&&scene==='bridgeMagic'&&t-fineStarted>=.5)shieldBarrier();
 if(phase==='talk'&&((chapter===2&&storyStage==='bridge'&&['bridgeMagic','accountAwaken'].includes(scene))||(chapter===1&&storyStage==='culture'&&scene==='cultureAwaken'))){
  if(scene==='cultureAwaken'){
   mirrorInset(fineArt['culture-awake'],-1,0);
   if(!reduced&&t-officeStart<1.45){let im=fineArt['culture-before'];g.save();g.globalAlpha=1-beat0((t-officeStart)/2.4,.25,.60);g.beginPath();g.roundRect(825,94,765,575,15);g.clip();drawFill(g,im,0,0,im.width,im.height,825,94,765,575);g.restore()}
  }
  let age=t-officeStart, id=scene==='cultureAwaken'?11:scene==='accountAwaken'?7:8;
  if(officeTransform===id&&age>=0&&age<2.4&&!reduced){
   let q=clamp(age/2.4,0,1),p=beat0(q,.25,.65),sz=640;g.save();g.fillStyle='#061b35c4';g.fillRect(0,0,W,H);
   if(id===11){let im=fineArt['culture-before'];g.save();g.beginPath();g.arc(836,460,sz/2,0,TAU);g.clip();drawFill(g,im,630,35,500,500,836-sz/2,460-sz/2,sz,sz);g.restore()}else drawHead(g,id,false,836-sz/2,460-sz/2,sz);g.globalAlpha=p;drawHead(g,id,true,836-sz/2,460-sz/2,sz);g.globalAlpha=1;cast(836,835,q,730);g.restore()
  }
 }
 if(chapter===1&&phase==='talk'&&storyStage==='win3'&&lineNo>=10&&lineNo<=12&&!reduced){
  g.save();g.beginPath();g.moveTo(1090,691);g.lineTo(1330,700);g.lineTo(1500,941);g.lineTo(900,941);g.closePath();g.clip();
  for(let j=0;j<24;j++){let p=(t*.75+j/24)%1,x=1115+(j*37)%190+(j%3-1)*p*100,y=705+p*240;line(x,y,x-32*p,y+25*p,'#a7e7ff77',4)}g.restore();
 }
 if(chapter===2&&phase==='talk'&&storyStage==='together'&&['B8','B7','A4','A0','A1','B6'].includes(lines[lineNo]?.role)){
  const id=Number(lines[lineNo].role.slice(1));
  g.save();box(1100,52,525,320,'#08283deb',22,'#8fe7fa');drawHead(g,id,true,1130,89,210);battleText('魔法通信',1470,120,35,'#bff5ff');battleText(folios[id][0],1470,182,31,'#fff1ba');battleText('遠くからの声',1470,246,27,'#ddfaff');g.restore();
 }
 if(realmTitle&&phase==='talk'&&t-realmAt<2.9){
  const age=t-realmAt;g.save();g.globalAlpha=reduced?1:Math.min(1,(2.9-age)*1.5);g.fillStyle='#061b35b0';g.fillRect(0,340,W,210);battleText(realmTitle,W/2,478,60,'#fff2ce');g.restore()
 }
};

// Early cinematic sequence layer: paints chronological keyframes and moves actual
// character sprites/scene objects. Dialogue, combat timing, rewards and audio tracks are unchanged.
const earlyStoryRender=render;
function earlyCrop(im,zoom=1,cx=W/2,cy=H/2,alpha=1){
 if(!im?.complete||!im.width)return false;
 const ww=W/zoom,hh=H/zoom,xx=clamp(cx-ww/2,0,W-ww),yy=clamp(cy-hh/2,0,H-hh);
 g.save();g.globalAlpha=alpha;g.drawImage(im,xx/W*im.width,yy/H*im.height,ww/W*im.width,hh/H*im.height,0,0,W,H);g.restore();return true
}
function earlyScreenFlash(p,color='#baf5ff',amount=.30){
 if(reduced||p<=0||p>=1)return;g.save();g.globalAlpha=Math.sin(p*Math.PI)*amount;g.fillStyle=color;g.fillRect(0,0,W,H);g.restore()
}
function earlyWaterBurst(x,y,p,r=220,col='#beffff'){
 if(p<=0||p>=1)return;g.save();g.globalCompositeOperation='screen';
 for(let j=0;j<22;j++){const a=j*2.39996,r0=35+(r*(.45+(j%5)/9))*p;
  let u=x+Math.cos(a)*r0,v=y+Math.sin(a)*r0*.72+30*p*p;
  g.globalAlpha=(1-p)*(.4+.6*Math.sin(j*3)**2);oval(u,v,3+j%7,5+j%7,col);spark(u,v,4+j%5)
 }
 g.globalAlpha=(1-p)*.72;oval(x,y,25+r*p,8+r*p*.28,null,col,5);g.restore()
}
function earlyGather(x,y,p,r=270,col='#c6f8ff'){
 if(reduced)return;g.save();g.globalCompositeOperation='screen';glow(x,y,105+140*p,col+'75');
 for(let j=0;j<34;j++){const a=j*2.399963+p*TAU*.48,rr=(1-p)*r*(.6+(j%5)/6)+36;
  const u=x+Math.cos(a)*rr,v=y+Math.sin(a)*rr*.82;g.globalAlpha=Math.sin(p*Math.PI)*.75;
  spark(u,v,5+j%8);g.strokeStyle=col;g.lineWidth=2;g.beginPath();g.moveTo(u,v);g.lineTo(x+(u-x)*1.12,y+(v-y)*1.12);g.stroke()
 }g.restore()
}
function earlyHeroChange(p,forward){
 const sex=row?'sora':'hina',key=forward?(row?'02-transform-02':'02-transform-01'):(row?'05-morph-02':'05-morph-01');
 const final=forward?(row?'02-transform-04':'02-transform-03'):null;
 if(reduced){if(forward)finePaint(final);else{backdrop2(0);sprite(2,690,810,280);tinyMinamo(1140,825,195)}return}
 const cx=640,feet=810;
 // The actual hero passes through three poses: original → light silhouette → changed.
 if(forward&&p<.25){earlyCrop(fineArt[row?'01-reflection-02':'01-reflection-01'],1+.08*p/.25,650,450);earlyGather(575,355,.15+.75*p/.25,310);return}
 if(!forward&&p<.22){earlyCrop(fineArt[key],1+.12*p/.22,650,520);earlyGather(640,500,.15+.75*p/.22,320);return}
 if(p<.77){
  if(forward)fullPicture(pond);else backdrop2(0);
  const u=beat0(p,.26,.65),h=forward?265+305*u:570-305*u,bob=Math.sin(Math.PI*u)*75;
  weather.water();oval(cx,feet,120+20*u,21,'#092c4860');
  tinyMinamo(1125,833,194);
  const frogAlpha=forward?1-u:u,humanAlpha=forward?u:1-u;
  g.save();g.globalAlpha=frogAlpha;sprite(2,cx,feet-bob,Math.max(230,h));g.restore();
  g.save();g.globalAlpha=humanAlpha;ch2Hero(cx,feet-bob,Math.max(260,h),2);g.restore();
  glow(cx,feet-h*.52,110+170*Math.sin(Math.PI*u),'#ccf6ff87');
  earlyGather(cx,feet-h*.55,clamp((p-.25)/.35,0,1),360);
  earlyWaterBurst(cx,feet-h*.4,clamp((p-.46)/.26,0,1),360,'#fff1b6');
  earlyScreenFlash(clamp((p-.41)/.23,0,1),'#d9fbff',.55);
  return
 }
 if(forward){earlyCrop(fineArt[final],1+.07*(1-beat0(p,.77,1)),650,470);earlyWaterBurst(650,490,(p-.77)/.23,300,'#ffe9a0')}
 else{backdrop2(0);weather.water();sprite(2,660+200*beat0(p,.82,1),815-155*Math.sin(Math.PI*beat0(p,.80,1)),265, false);tinyMinamo(1120,820,185);earlyWaterBurst(890,730,clamp((p-.77)/.23,0,1),200)}
}
function earlyBubblePart(im,sx,sy,rx,ry,x,y,scale,angle){
 g.save();g.translate(x,y);g.rotate(angle);g.scale(scale,scale);
 g.beginPath();g.ellipse(0,0,rx,ry,0,0,TAU);g.clip();
 // Keep the original painted bubble and occupant together; move as one object.
 g.drawImage(im,(sx-rx)/W*im.width,(sy-ry)/H*im.height,rx*2/W*im.width,ry*2/H*im.height,-rx,-ry,rx*2,ry*2);
 g.restore();
 g.save();g.translate(x,y);g.rotate(angle);g.scale(scale,scale);
 g.shadowColor='#bff7ff';g.shadowBlur=16;oval(0,0,rx,ry,null,'#e5f6ff',4);g.shadowBlur=0;
 g.globalAlpha=.53;oval(-rx*.42,-ry*.60,rx*.18,ry*.085,'#fffce9');g.restore()
}
function earlyBubbleRide(){
 const age=t-lineTime;
 const im=fineArt[row?'06-bubbles-02':'06-bubbles-01'];if(!im?.complete||!im.width)return false;
 if(reduced||lineNo<11){finePaint(row?'06-bubbles-02':'06-bubbles-01');return true}
 const p=clamp((age-.10)/2.2,0,1);
 if(age<.13){finePaint(row?'06-bubbles-02':'06-bubbles-01');return true}
 // A traveling shot rather than reusing the landing still: take off, cross the water, drift down.
 backdrop2(0);waters2(0);
 const u=beat0(p,0,1),heroX=460+790*u,heroY=505-175*Math.sin(u*Math.PI)-35*u,scale=.82-.22*u;
 ch2Foe(0,185,880,260,true);
 earlyBubblePart(im,665,410,278,300,heroX,heroY,scale,.07*Math.sin(p*TAU));
 earlyBubblePart(im,1120,420,143,166,heroX+245*scale,heroY-30*Math.sin(p*TAU),scale,.05);
 if(!reduced){for(let i=0;i<15;i++){let k=(i*.618+t*.65)%1,xx=heroX-70-k*270,yy=heroY+170+k*100+Math.sin(i*2)*33;g.save();g.globalAlpha=.52*(1-k);oval(xx,yy,5+i%8,5+i%8,null,'#bbf6ff',2.8);g.restore()}}
 return true
}
function earlyChairLift(p){
 const down=fineArt[row?'14-chair-02':'14-chair-01'],up=fineArt[row?'14-chair-04':'14-chair-03'];
 if(!down?.complete||!up?.complete||!down.width||!up.width)return false;
 if(reduced){fullPicture(up);return true}
 // Bracing, a shell-centred turn cut, then the group is back in frame standing safely.
 if(p<.39){earlyCrop(down,1+.15*beat0(p,0,.39),840,640);const k=beat0(p,.13,.39);if(k>0)earlyGather(830,650,k,135,'#ffecbf');return true}
 if(p<.72){const u=beat0(p,.39,.72);const im=u<.48?down:up;const z=1.18+.20*Math.sin(Math.PI*u);
  earlyCrop(im,z,810,660);
  earlyWaterBurst(830,750,clamp((p-.46)/.26,0,1),190,'#fff1c4');
  // Very short soft impact at the instant the shell settles, no looping flashes.
  earlyScreenFlash(clamp((p-.48)/.14,0,1),'#ffedc2',.18);return true
 }
 earlyCrop(up,1+.11*(1-beat0(p,.72,1)),835,640);
 return true
}
function earlyGateTwo(){
 if(reduced)return;
 const a=t-lineTime,wet=beat0(a,.20,2.45),lift=beat0(a,0,1.36);
 if(wet>=1)return;
 // Matched tiles of the same water gate. Water front advances into the bed behind the lifting gate.
 atlasBG(revArt2,1);
 g.save();g.beginPath();g.moveTo(725,210);g.lineTo(1085,210);g.lineTo(1080,712);g.lineTo(725,712);g.closePath();g.clip();
 const sx=revArt3.width/2,sy=revArt3.height/2;
 // Copy the open gate in the same framing, revealing the lifted part from bottom upward.
 g.beginPath();g.rect(725,690-490*lift,365,490*lift+22);g.clip();atlasBG(revArt3,1);g.restore();
 g.save();g.beginPath();g.moveTo(825,594);g.bezierCurveTo(932,594,1010,700,1110,941);g.lineTo(250,941);g.bezierCurveTo(440,820,610,745,825,594);g.closePath();g.clip();
 g.beginPath();g.rect(0,0,W,615+350*wet);g.clip();atlasBG(revArt3,1);g.restore();
 if(wet>.05){g.save();g.globalAlpha=.45*(1-wet);earlyWaterBurst(880,700,wet,170);g.restore()}
}
const earlyElements=['#ff985c','#b3edff','#d9b0ff','#ffdf62','#b0f5c4'];
function earlyGroupTransform(){
 const age=t-lineTime;
 if(reduced){fullPicture(b);return}
 const cutStarts=[0.1,0,0.63,.38,.23],edges=[0,350,655,965,1281,W];
 fullPicture(a);
 // Ice already awakened before the other four; the rest reveal sequentially.
 for(let i=0;i<5;i++){
  const p=i===1?1:beat0(age,cutStarts[i],cutStarts[i]+1.05);
  const x0=edges[i],x1=edges[i+1],cx=(x0+x1)/2;
  g.save();g.beginPath();g.rect(x0,0,x1-x0,H);g.clip();g.globalAlpha=p;fullPicture(b);g.restore();
  if(i!==1&&p>0&&p<1){earlyGather(cx,500,.25+.75*p,200,earlyElements[i]);earlyWaterBurst(cx,700,p,185,earlyElements[i])}
 }
 if(age>1.57)fullPicture(b)
}
function earlyGroupPose(){
 const age=t-lineTime;
 if(reduced)return;
 // A distinct, stronger wide shot of the group charging and opening their weapons upward.
 const p=beat0(age,.02,.68);fullPicture(b);
 if(p<1){earlyCrop(pose5,1.035-.035*p,W/2,H/2,p)}else fullPicture(pose5);
 for(let i=0;i<5;i++){
  const cx=[175,420,817,1133,1440][i],cy=[320,230,110,260,130][i];
  if(age<1.8){let q=clamp((age-.12-i*.035)/1.5,0,1);earlyWaterBurst(cx,cy,q,210,earlyElements[i])}
 }
}

function earlyUnderwater(){
 const sy=pond.height*.43,sh=pond.height*.54;g.drawImage(pond,0,sy,pond.width,sh,0,0,W,H);
 const shade=g.createLinearGradient(0,0,0,H);shade.addColorStop(0,'#1a7b9b55');shade.addColorStop(.65,'#073b6988');shade.addColorStop(1,'#042841b5');g.fillStyle=shade;g.fillRect(0,0,W,H);
 if(reduced)return;
 g.save();g.globalCompositeOperation='screen';
 for(let i=0;i<6;i++){const x=110+i*270+Math.sin(t*.4+i)*55;g.fillStyle='#c4f2ff12';g.beginPath();g.moveTo(x-30,0);g.lineTo(x+50,0);g.lineTo(x+245,H);g.lineTo(x+55,H);g.closePath();g.fill()}
 for(let i=0;i<20;i++){const p=(i*.618+t*.115)%1,x=60+i*83+Math.sin(p*6+i)*22,y=H*(1-p);g.globalAlpha=.22+.24*Math.sin(p*Math.PI);oval(x,y,3+i%7,5+i%7,null,'#e2ffff',2)}g.restore()
}
function earlyFogOrb(x,y,r,q,color='#8c37cf',strength=1){
 if(strength<=.01)return;
 g.save();g.globalAlpha=strength;
 const base=g.createRadialGradient(x-r*.16,y-r*.12,r*.08,x,y,r);base.addColorStop(0,'#cc78ef');base.addColorStop(.35,'#592274');base.addColorStop(.79,'#381a57d8');base.addColorStop(1,'#36163b00');
 g.fillStyle=base;g.fillRect(x-r,y-r,2*r,2*r);
 for(let j=0;j<10;j++){const a=j*2.399963+(reduced?0:q*.9),rr=r*(.45+j%3*.08);
  const u=x+Math.cos(a)*rr,v=y+Math.sin(a)*rr*.67;const rad=r*(.38+(j%4)*.035);
  let gr=g.createRadialGradient(u,v,0,u,v,rad);gr.addColorStop(0,'rgba(44,16,66,.80)');gr.addColorStop(.6,'rgba(100,37,153,.53)');gr.addColorStop(1,'rgba(123,45,197,0)');g.fillStyle=gr;g.fillRect(u-rad,v-rad,rad*2,rad*2)
 }
 g.globalCompositeOperation='screen';glow(x,y,r*.6,color+'a0');
 if(!reduced){for(let j=0;j<7;j++){const a=q*1.2+j*TAU/7;g.globalAlpha=strength*.60;g.strokeStyle='#c486ff';g.lineWidth=4;g.beginPath();g.arc(x,y,r*(.24+j%2*.12),a,a+.74);g.stroke()}}
 g.restore()
}
function earlyBattle2(){
 const f=fight;if(!f)return;
 const i=f.index,win=f.state==='won',attack=f.state==='attack',incoming=f.state==='incoming',recovering=f.state==='recover',q=clamp(f.age/(f.length||1),0,1),V=f.attack;
 const X=[400,400,965][i],Y=[785,850,850][i],TX=[1230,1125,1400][i],TY=[555,480,700][i],dir=TX>X?1:-1;
 if(win&&i!==0&&(reduced||f.age>.85)){
  const key=i===1?pair('09-rescue-03','09-rescue-04'):pair('12-admin-hina-04','12-admin-sora-04');
  finePaint(key);battleHud(f);return
 }
 let shake=(reduced?0:f.flash>0?Math.sin(f.flash*72)*7:recovering&&f.response!=='dodge'?Math.sin(f.age*45)*8*Math.max(0,1-f.age/.35):0);
 g.save();if(shake){g.translate(shake,0);g.scale(1.01,1.01)}
 if(i===0)earlyUnderwater();else{backdrop2(i);waters2(i)}
 g.fillStyle=win?'#d9f7ff10':'#1913451d';g.fillRect(0,0,W,H);
 // The creatures are drawn independently of the dark curse. Donhige remains in the river,
 // and the target is the separate mist in the old waterway, not his body.
 let foeX=i===2?397:TX,foeY=i===0?790:i===1?695:765;
 const bob=reduced?0:Math.sin(t*3.1)*(i===1?40:10);
 if(i===2){
  ripple(foeX,foeY,270);ch2Foe(2,foeX,foeY+bob,470,true);tinyMinamo(770,855,158);
 }else{
  const lean=incoming&&f.rush&&!reduced?-dir*Math.sin(q*Math.PI)*65:0;
  ch2Foe(i,foeX+lean,foeY+bob,i===0?375:360,i===0?win:true);tinyMinamo(190,845,160)
 }
 let strength=win?Math.max(0,1-f.age/.85):Math.max(.32,f.life/f.spec.hp);
 const recoil=attack&&f.did&&!reduced?Math.sin(q*14)*16*(1-q):0;
 earlyFogOrb(TX+recoil,TY+i%2*bob*.4,i===2?155:i===1?165:180,t,'#aa5cde',strength);
 // Charge warning is a growing body of fog; incoming attacks use a moving object and clear target.
 if(f.state==='charge'&&!reduced){earlyFogOrb(TX,TY,170+60*Math.sin(Math.PI*clamp(f.age/1.08,0,1)),t*2,'#d85fdb',.78);earlyGather(TX,TY,clamp(f.age/1.08,0,1),320,'#ca9cff')}
 let px=X,py=Y,pose=0;
 const lunge=attack&&V==='slice',counter=recovering&&f.response==='dodge';
 if(lunge&&!reduced){const k=Math.sin(Math.PI*q);px+=dir*(Math.abs(TX-X)-130)*k*k;py-=k*(f.frog?175:44);pose=1}
 if(counter&&!reduced){const k=Math.sin(Math.PI*clamp(f.age/.92,0,1));px+=dir*(Math.abs(TX-X)-155)*k;py-=k*(f.frog?155:42);pose=1}
 if(incoming&&f.response==='dodge'&&!reduced){const k=Math.sin(Math.PI*clamp((q-.45)/.55,0,1));px-=dir*k*100;py-=k*155}
 if(recovering&&f.response!=='dodge'&&!reduced){px-=dir*Math.sin(Math.PI*clamp(f.age/.40,0,1))*52}
 if(attack&&['magic','ult','heal'].includes(V))pose=2;
 if(lunge||counter)pose=1;
 oval(px,Y,135,19,'#0b2b395e');
 if(f.frog)sprite(lunge||counter?3:2,px,py,lunge||counter?235:270);
 else{g.save();if(dir<0){g.translate(px,0);g.scale(-1,1);g.translate(-px,0)}ch2Hero(px,py,pose===1?454:505,pose);g.restore()}
 if(attack){
  if(V==='slice'&&!reduced){const r=clamp((q-.24)/.58,0,1);if(r>0&&r<1)slashing(px+dir*135,py-185,r,'#c5faff');if(q>.52)earlyWaterBurst(TX,TY,clamp((q-.52)/.47,0,1),155)}
  if(V==='magic'&&!reduced){const u=beat0(q,.08,.65),x=px+(TX-px)*u,y=py-155+(TY-(py-155))*u-80*Math.sin(u*Math.PI);
   if(f.frog){const v=Math.sin(Math.PI*clamp(q/.88,0,1));line(px+55,py-120,px+(TX-px)*v,py-120+(TY-(py-120))*v,'#b34667',18);line(px+55,py-120,px+(TX-px)*v,py-120+(TY-(py-120))*v,'#ffabc1',10)}
   else{for(let j=5;j>=0;j--){let a=clamp(u-j*.045,0,1);orb(px+(TX-px)*a,py-175+(TY-(py-175))*a-80*Math.sin(a*Math.PI),22+8*(5-j),'#52d8fc')}}
   if(q>.55)earlyWaterBurst(TX,TY,clamp((q-.55)/.44,0,1),260)
  }
  if(V==='ult'){
   if(!reduced){const u=beat0(q,.18,.83);
    for(let j=0;j<25;j++){const k=clamp(u-j*.025,0,1),x=px+(TX-px)*k,y=(py-200)+(TY-(py-200))*k-145*Math.sin(k*TAU*.70);if(k>0)glow(x,y,50-j*.8,'#27dcff88')}
    earlyWaterBurst(TX,TY,clamp((q-.55)/.44,0,1),330,'#b2ffff');earlyScreenFlash(clamp((q-.54)/.2,0,1),'#e0ffff',.28);
   }battleText('御蔵水竜波',836,323,72,'#ceffff')
  }
  if(V==='heal'&&!reduced)cast(px,py,q,380);
  if(V==='help')allyArt(f,q)
 }
 if(incoming){
  const u=beat0(q,.07,.99),xx=TX+(X-TX)*u,yy=TY+(Y-210-TY)*u-110*Math.sin(u*Math.PI);
  if(!reduced){
   // Every attack has a visible approach toward the hero. Waves, wind, and bubbles differ in shape.
   const wave=/津波|大波|水の砲弾/.test(f.next),wind=/風|竜巻|急降下/.test(f.next),bubble=/泡/.test(f.next);
   if(wave){g.save();g.translate(xx,yy);g.scale(dir,1);for(let j=0;j<3;j++){g.fillStyle=['#633c9cad','#4c95c7b0','#c3f2ff9f'][j];g.beginPath();g.moveTo(110-j*22,80);g.bezierCurveTo(18-j*10,-155+j*30,-115,-88,-145,42);g.bezierCurveTo(-55,0,12,145,110-j*22,80);g.fill()}g.restore()}
   else if(wind){for(let j=0;j<5;j++){let k=(t*2+j*.2)%1;g.save();g.globalAlpha=.75;oval(xx+Math.sin(k*TAU)*50,yy+65*k,95-42*k,18,null,'#d5baff',5);g.restore()}}
   else if(bubble){for(let j=0;j<5;j++)orb(xx+(j-2)*36,yy+Math.sin(q*14+j)*50,27+j%2*9,'#a95dcb')}
   else{for(let j=4;j>=0;j--){const k=clamp(u-j*.055,0,1);earlyFogOrb(TX+(X-TX)*k,TY+(Y-210-TY)*k-110*Math.sin(k*Math.PI),27+(4-j)*9,t*3+j,'#aa5cde',.52+(4-j)*.08)}}
  }
  if(f.response==='guard')oval(X,Y-215,180,220,'#9ce5ff30','#bdfbff',8);
  if(f.response==='dodge'&&!reduced){for(let j=0;j<5;j++){let k=(q+j*.12)%1;g.save();g.globalAlpha=.55*(1-k);oval(X+dir*k*120,Y-k*140,105*(1-k)+12,14,null,'#b4f6ff',4);g.restore()}}
 }
 if(counter&&!reduced){let u=clamp(f.age/.62,0,1);if(u>0&&u<1)slashing(px+dir*180,py-170,u,'#fbf5b4');if(f.age>.31)earlyWaterBurst(TX,TY,clamp((f.age-.31)/.6,0,1),205)}
 if(recovering&&f.response!=='dodge'&&!reduced)earlyWaterBurst(X,Y-200,clamp(f.age/.6,0,1),140,'#facda8');
 for(let p of f.particles){if(reduced)continue;const enemy=p.x>650,oldX=enemy?[1210,820,1410][i]:372,oldY=enemy?[500,565,755][i]:590;const dx=(enemy?TX:X)-oldX,dy=(enemy?TY:Y-180)-oldY;g.save();g.globalAlpha=Math.min(1,2*p.k);star2(p.x+dx,p.y+dy,13*p.k+4,p.col);g.restore()}
 g.restore();
 battleHud(f);
 if(f.shield>0||f.tailwind)battleText(f.shield?'盾 ×'+f.shield:'追い風',210,293,39,'#b8fff2');
 for(let p of f.labels){let enemy=p.x>650;g.save();g.globalAlpha=clamp(p.k*3,0,1);battleText(p.msg,enemy?clamp(TX,600,1450):X,p.y,54,p.col);g.restore()}
 if(incoming){
  box(201,827,1270,89,'#071d34ec',30,'#ffe5b6');let x0=250,len=1172;
  box(x0,857,len,27,'#5191a4',12);box(x0+len*(1-f.window),857,len*f.window,27,'#ffce51',12);oval(x0+q*len,870,26,34,'#fffcf4','#543524',6);if(f.lit&&!f.response)battleText('今だ！',832,799,69,'#ffe182');
 }else if(f.state==='choose'){box(502,846,669,70,'#062331dc',28);battleText('奥義',583,895,39,'#ffe3a3');gauge(653,872,474,f.energy/100,'#ffcc56')}
}
renderFineBattle=earlyBattle2;
render=function(){
 if(chapter===2&&phase==='anim2'&&ch2Anim){
  const p=clamp((t-ch2Anim.start)/ch2Anim.duration,0,1);
  if(scene==='transform2'||scene==='morph2'){earlyHeroChange(p,scene==='transform2');return}
  if(scene==='chairLift2'&&earlyChairLift(p))return
 }
 if(chapter===2&&phase==='talk'&&storyStage==='winA'&&scene==='bubbleRide'&&lineNo>=12&&earlyBubbleRide())return;
 if(chapter===1&&phase==='talk'&&storyStage==='five'&&scene==='five'&&lineNo===17){earlyGroupTransform();return}
 if(chapter===1&&phase==='talk'&&storyStage==='five'&&scene==='pose'&&lineNo===35&&!reduced){earlyGroupPose();return}
 earlyStoryRender();
 if(reduced)return;
 const a=Math.max(0,t-lineTime);
 if(!chapter&&phase==='drum'&&beats>0){
  const v=clamp((t-stampTime)/.7,0,1);
  if(v<1){g.save();g.globalAlpha=(1-v)*.7;oval(1120,460,285+v*170,285+v*170,null,'#ffe8a7',9);g.restore();earlyWaterBurst(1120,460,v,260,'#ffe9b4')}
 }
 if(chapter===1&&phase==='talk'&&storyStage==='win2'&&lineNo===14)earlyGateTwo();
 if(chapter===2&&phase==='talk'&&scene==='bridgeShake'&&a<1.2){
  const p=clamp(a/1.2,0,1),key=row?'04-bridge-02':'04-bridge-01';
  const im=fineArt[key];if(im?.complete&&im.width){earlyCrop(im,1.025+Math.sin(p*Math.PI)*.025,836+Math.sin(a*30)*15*(1-p),470);
   for(let j=0;j<14;j++){let u=clamp((a-j*.018)/.95,0,1),x=650+(j*93)%355+(j%3-1)*u*120,y=325+(j*77)%206+u*u*270;
    g.save();g.globalAlpha=(1-u)*.75;g.translate(x,y);g.rotate(u*6+j);g.fillStyle=j%2?'#8e8779':'#574f48';g.fillRect(-4-j%6,-3,9+j%7,7+j%5);g.restore()}
  }
 }
};

// Keep the approach to the stopped evening clock visually continuous.
const beforeDuskRender=render;
render=function(){beforeDuskRender();
 if(chapter===0&&inStory&&minutes>=955&&minutes<1025&&['talk','drum'].includes(phase)&&['drum','drumDay','steps0','turnRoad','valleyGap','valleyDone','curveDone'].includes(scene)){
   g.save();g.globalCompositeOperation='multiply';const tint=g.createLinearGradient(0,0,0,H*.75);tint.addColorStop(0,'rgba(255,181,114,.34)');tint.addColorStop(.42,'rgba(255,207,160,.18)');tint.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=tint;g.fillRect(0,0,W,H);g.restore()
 }
};
Promise.all(art.map(i=>i.decode())).then(()=>{$('book').disabled=false;$('albumBtn').disabled=false;$('mapBtn').disabled=false;curtain0();requestAnimationFrame(frame)}).catch(()=>text('speech','画像を読み込めません。ファイルを保存してブラウザで開いてください。'))
