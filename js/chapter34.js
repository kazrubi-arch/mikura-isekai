/* Chapters 3–4: shared scene runner and lightweight interactive encounters.
   The dialogue is maintained separately in chapters/chapter34.js. */
(()=>{
'use strict';
const old={render,step,resume,curtain0,finishTwoNew,showLine,next,soundtrack,showRouteDialog};
const titles={3:'第３章　消えた御蔵',4:'第４章　ちびっこ軍団出撃！'};
const books={};
for(const ch of [3,4]){
 let nodes=[],meta=null,buf=[];
 const flush=()=>{if(buf.length){nodes.push({...meta,kind:'talk',lines:buf});buf=[]}};
 for(const ln of chapter34Script[ch].split('\n')){
  if(ln.startsWith('@')){flush();let [title,place,art]=ln.slice(1).split('|');meta={title,place,art:+art}}
  else if(ln.startsWith('!')){flush();nodes.push({...meta,kind:ln.slice(1)})}
  else{const p=ln.indexOf('|');buf.push([ln.slice(0,p),ln.slice(p+1)])}
 }
 flush();books[ch]=nodes;
}
const imgs={};
function asset(id){if(!imgs[id]){const im=new Image();im.src='assets/images/ch34/'+id+'.webp';imgs[id]=im}return imgs[id]}
const ready=im=>im.complete&&(im.naturalWidth||im.width)>0;
const artFor=n=>chapter===3?['sky','sky','sky','sky'][n.art]:['festival','festival','festival','festival','plaza9','island','keep8'][n.art];
const preload=ch=>{for(const id of ch===3?['sky','island','beasts','climax','festival']:['festival','cavern','plaza9','island','climax'])asset(id)};asset('sky');
let ix=0,node=null,game=null,entered=0,fx=null,paused=false;
const cutImages=new Map();
let lastVisual='',visualAt=0,sfx34=null;
function sound34(k,volume=.45){
 if(typeof Audio==='undefined'||typeof playing==='undefined'||!playing)return;
 try{if(sfx34)sfx34.pause();sfx34=new Audio('assets/audio/ch2-'+k+'.mp3');sfx34.volume=volume;sfx34.play().catch(()=>{});}catch{}
}
function stop34(){if(sfx34){try{sfx34.pause()}catch{}sfx34=null}}

const cutName=id=>id.replace('$',row?'sora':'hina');
function cutImage(id){
 const key=cutName(id);
 if(cutImages.has(key)){const im=cutImages.get(key);cutImages.delete(key);cutImages.set(key,im);return im}
 const im=new Image();im.onerror=()=>{im.failed=true};im.src='assets/images/ch34/cuts/'+key+'.webp';cutImages.set(key,im);
 while(cutImages.size>6)cutImages.delete(cutImages.keys().next().value);
 return im;
}
function prefetchCuts(ch,i){
 if(typeof cuts34==='undefined')return;
 const used=[];
 for(let j=i;j<=i+2;j++){
  for(const v of cuts34[ch]?.[j]||[])if(!used.includes(v[1]))used.push(v[1]);
  const k=books[ch][j]?.kind,d=eventCuts34[ch]?.[k];if(d&&!used.includes(d[0]))used.push(d[0]);if(k==='blueFinish'&&!used.includes('34fix'))used.push('34fix');
 }
 used.reverse().forEach(cutImage);
}
function activeCut(){
 if(typeof cuts34==='undefined')return null;
 const seq=cuts34[chapter]?.[ix];
 if(!seq||node?.kind!=='talk')return null;
 let shot=seq[0];for(const candidate of seq){if(candidate[0]<=lineNo)shot=candidate;else break}
 return shot?{id:shot[1],tile:shot[2],camera:shot[3],first:shot[0]}:null;
}
function composedCut(id,tile,zoom=1,offset=0){
 const im=cutImage(id);if(!ready(im))return false;
 const sx=Math.floor(im.width/2),sy=Math.floor(im.height/2),w=sx-4,h=sy-4;
 if(id==='03shiro2'&&tile===3&&row){zoom=Math.max(zoom,1.26);offset=W*.13}
 const dw=W*zoom,dh=H*zoom;
 g.save();drawFill(g,im,(tile%2)*sx+2,Math.floor(tile/2)*sy+2,w,h,(W-dw)/2+offset,(H-dh)/2,dw,dh);g.restore();return true;
}
function storyCut(){
 const a=activeCut();if(!a)return false;
 const key=cutName(a.id)+':'+a.tile+':'+(a.camera||'')+':'+a.first;
 if(key!==lastVisual){lastVisual=key;visualAt=t}
 const age=Math.max(0,t-visualAt),beat=a.camera==='detail'?1.13:a.camera==='reaction'?1.07:1;
 const drift=reduced?0:Math.min(.035,age*.006),zoom=beat+drift;
 const ok=composedCut(a.id,a.tile,zoom,0);
 if(!ok&&!cutImage(a.id).failed){shade(.75);battleText('場面を読み込み中…',W/2,H/2,46,'#fff3dc');return true}
 if(ok&&!reduced&&age<.26){g.save();g.fillStyle='rgba(8,19,35,'+(.26-age)*1.25+')';g.fillRect(0,0,W,H);g.restore()}
 return ok;
}
function eventCut(kind,alpha=1){
 if(typeof eventCuts34==='undefined')return false;
 const shot=eventCuts34[chapter]?.[kind];if(!shot)return false;
 g.save();g.globalAlpha=alpha;const ok=composedCut(shot[0],shot[1],1);g.restore();return ok;
}
const actorMap=Object.fromEntries(folios.map((f,i)=>[f[0],'A'+i]));
const pets=['ポン太','ハネ','リン','わたぐも丸','ちょうちん王','祭り獅子'];
const petRects=[[16,30,474,467],[515,1,498,498],[1025,64,496,434],[10,530,475,442],[486,517,507,500],[997,526,539,470]];
function role(a){return a==='主人公'?'H':a==='ミナモ'?'M':a==='会長'?'CT':actorMap[a.replace(/の声$/,'')]||a}
function expand34(a,s){const r=role(a),l=[a==='主人公'?name:a,s];l.role=r;return l}
function begin(ch){chapter=ch;inStory=true;fight=null;growth.level ||= 4;growth.power ||= 0;growth.health ||= 0;growth.bond ||= 0;growth.ch34Rewards ||= [];growth.ch34Line=0;preload(ch);go(0)}
function go(i,line=0){
 stop34();ix=i;node=books[chapter][i];game=null;fx=null;entered=t;
 if(!node)return finish();
 preload(chapter);prefetchCuts(chapter,i);lastVisual='';loc=node.place;growth.ch34Line=line;saveStory('c'+chapter+'-'+i);
 set('ch34','ch34',titles[chapter]);showClock();setGoal(node.title);
 if(node.kind==='talk'){
  talk(node.lines.map(([a,s])=>expand34(a,s)),()=>go(ix+1));
  if(line>0){lineNo=Math.min(line,lines.length-1);showLine()}
 }else if(node.kind==='flight')flightStart();
 else if(node.kind==='water')waterStart();
 else if(node.kind==='rhythm')rhythmStart();
 else if(node.kind==='cloud')cloudStart();
 else if(node.kind==='lantern')lanternStart();
 else if(node.kind==='unlock'){growth.blueFlash=true;checkpoint();set('ch34','ch34',titles[chapter]);setGoal('新しい剣技');panel('蒼光一閃　習得','次の冒険から、仲間との連携で黒い魔法を斬ることができます。',[['進む',advance,'hot']],'新しい剣技を記録しました')}
 else if(['shiroBlast','blueFinish','lionFinish','arrows'].includes(node.kind))cinemaStart();
 else fightStart();
}
function previewStart(r){row=r;name=r?'ソラ':'ヒナ';growth={level:4,power:1,health:1,bond:1,met:16383,awoken:4095,waterShown:3,minutes:1050};minutes=1050;begin(3)}
function advance(){go(ix+1)}
function award(){const id=chapter+':'+ix;if(!growth.ch34Rewards.includes(id)){growth.ch34Rewards.push(id);growth.level++;checkpoint()}}
function victory(msg){game.done=true;award();panel('クリア！',msg,[['続ける',advance,'hot']],'Lv.'+growth.level+'　｜　進行状況を自動保存')}
function finish(){
 game=null;node=null;saveStory('end'+chapter);set('ch34End','ch34',titles[chapter]);showClock();setGoal(titles[chapter]+'　・　完');
 if(chapter===3)panel('第３章　完','第４章「ちびっこ軍団出撃！」へ',[['第４章へ進む',()=>begin(4),'hot'],['仲間図鑑',openGallery,'alt'],['表紙へ',curtain0,'alt']],'成長・剣技を引き継ぎます');
 else panel('第４章　完','次回　第５章「五人の副会長」',[['仲間図鑑',openGallery,'hot'],['表紙へ',curtain0,'alt']],'第４章までの冒険を記録しました');
}
resume=function(){if(![3,4].includes(saved?.growth?.storyChapter))return old.resume();({name,row,growth}=JSON.parse(JSON.stringify(saved)));chapter=growth.storyChapter;inStory=true;minutes=growth.minutes||1050;growth.ch34Rewards||=[];fight=null;preload(chapter);const id=growth.storyStage;if(id==='end'+chapter)return finish();const m=/^c[34]-(\d+)$/.exec(id);go(m?+m[1]:0,growth.ch34Line||0)};
finishTwoNew=function(){old.finishTwoNew();panel('第２章　完','第３章「消えた御蔵」へ',[['第３章へ進む',()=>begin(3),'hot'],['仲間図鑑',openGallery,'alt'],['表紙へ',curtain0,'alt']],'Lv.'+growth.level+'　｜　成長と仲間を引き継ぎます')};
curtain0=function(){stop34();node=null;game=null;old.curtain0();text('chapter','第０章　〜　第４章');text('note','第０章から第４章まで　｜　場面ごとに自動保存');if(new URLSearchParams(location.search).get('preview')==='34'){panel('第３章・第４章 試遊','第２章までのセーブには影響しません。',[...(saved?[['つづきから',resume,'hot']]:[]),['ヒナで第３章から',()=>previewStart(0),'hot'],['ソラで第３章から',()=>previewStart(1),'hot']],'試遊専用の保存領域を使用します')}};
showLine=function(){
 if(chapter<3||!node||node.kind!=='talk')return old.showLine();
 const l=lines[lineNo],a=node.lines[lineNo][0];lineTime=t;growth.ch34Line=lineNo;checkpoint();
 $('speaker').className=l.role==='H'?'me':l.role==='M'?'water':'';
 const actions=[['次へ　›',next,'hot']];
 if(lineNo)actions.push(['一つ前',()=>{lineNo--;showLine()},'alt']);
 if(lineNo+1<lines.length)actions.push(['この場面をスキップ',advance,'alt']);
 panel(l[0],l[1],actions,(lineNo+1)+' / '+lines.length+'　｜　'+node.title);
 if(pets.includes(a)||a==='シロネ'){
  const cv=$('talkPortrait'),ctx=cv.getContext('2d');cv.hidden=false;cv.className='';ctx.clearRect(0,0,cv.width,cv.height);
  const im=a==='シロネ'?asset('beasts'):fest,rect=a==='シロネ'?[1399,0,773,721]:petRects[pets.indexOf(a)];
  if(ready(im))square(ctx,im,...rect,0,0,cv.width);
 }else portrait(l);
};
next=function(){if(chapter>=3&&node?.kind==='talk'&&phase==='talk'){if(++lineNo<lines.length)showLine();else advance()}else old.next()};
soundtrack=function(){if(chapter<3)return old.soundtrack();if(game?.kind==='rhythm'||game?.kind==='cloudBeat')return -1;if(game?.kind==='lanternWind')return 24;if(game?.kind==='battle')return game.done?31:chapter===3?27:28;if(game?.kind==='cinema')return 30;if(chapter===3)return ix<2?29:ix<5?25:ix<14?24:ix===14?29:ix<26?30:32;return ix<3?14:ix<9?24:ix<14?30:ix<18?29:ix===19?18:32};
function flightStart(){
 sound34('Wind',.32);game={kind:'flight',age:0,y:470,target:470,hits:0,passed:0,done:false,obstacles:[0,1,2,0,2,1,0].map((lane,i)=>({x:1900+i*430,lane,hit:false}))};
 set('ch34','ch34',titles[chapter]);setGoal('風の道　｜　障害物をよけて渡ろう');
 panel('風の力で空を渡れ！','上下に移動して、浮かぶ岩をよけよう。',[['上へ',()=>steer(-1),'hot'],['下へ',()=>steer(1),'hot'],['ゆっくり飛ぶ',()=>{game.slow=true},'aid']],'上下キーでも操作できます。');
}
function steer(d){if(game?.kind==='flight'&&!game.done)game.target=clamp(game.target+d*220,250,690)}
function flightTick(dt){
 if(game.done)return;game.age+=dt;game.y+=(game.target-game.y)*Math.min(1,dt*8);
 const x=360;for(const o of game.obstacles){o.x-=dt*(game.slow?190:330);if(!o.hit&&Math.abs(o.x-x)<85&&Math.abs(250+220*o.lane-game.y)<90){o.hit=true;game.hits++;fx={at:t,color:'#ffa15a'};drumSound(false)}if(!o.passed&&o.x<x-120){o.passed=true;game.passed++}}
 if(game.passed===game.obstacles.length){if(game.hits>3&&!game.slow){game.done=true;panel('もう一度、空の道へ','風の操作を練習しよう。',[['再挑戦',flightStart,'hot'],['ゆっくり再挑戦',()=>{flightStart();game.slow=true},'aid']]);}else victory('向こう岸へ到着！　回避 '+(game.passed-game.hits)+' / '+game.passed);}
}
function waterStart(){sound34('Water-Underwater',.28);game={kind:'water',valves:[false,false,false],attempt:0};setGoal('水路をつなごう');waterPanel()}
function waterPanel(){panel('水門を操作しよう','田んぼへの水路だけを開き、崖へ流れる水を止めよう。',[['水門 A　'+(game.valves[0]?'開':'閉'),()=>toggle(0),'hot'],['水門 B　'+(game.valves[1]?'開':'閉'),()=>toggle(1),'hot'],['水門 C　'+(game.valves[2]?'開':'閉'),()=>toggle(2),'hot'],['流れを確認',waterCheck,'aid']],'青い水路を田んぼにつなぐ。崖側の C は閉じる。')}
function toggle(i){game.valves[i]=!game.valves[i];drumSound(true,true);waterPanel()}
function waterCheck(){if(game.valves[0]&&game.valves[1]&&!game.valves[2])victory('水が田んぼに戻った！');else{game.attempt++;panel('水路を確認','まだ田んぼに水が届かないか、崖へ水が流れています。',[['もう一度操作',waterPanel,'hot']],'A・Bを開き、Cを閉じよう')}}
const fights={
 thorn:{name:'黒茨の巨人',hp:120,ally:'炎と氷の連携',color:'#ffb873',art:'thorn'},
 wing:{name:'黒翼の監視者',hp:135,ally:'雷と漆黒の連携',color:'#b398ff',art:'wing'},
 shiroFront:{name:'シロネ',hp:75,ally:'氷の盾',color:'#aceaff',art:'shiro',front:true},
 shiroRing:{name:'シロネの黒い紋章',hp:150,ally:'風の援護',color:'#a0efb7',art:'shiro',ring:true},
 cloud:{name:'わたぐも丸',hp:110,ally:'ポン太の太鼓',color:'#f7b75e',art:3},
 lantern:{name:'ちょうちん王',hp:135,ally:'ハネのそよ風',color:'#ffcc70',art:4},
 lion:{name:'祭り獅子の霧',hp:190,ally:'精霊隊の連携',color:'#ffa9ff',art:5}
};
function fightStart(){
 let f=fights[node.kind];if(!f)throw Error(node.kind);
 game={kind:'battle',f,hp:Math.max(100,stats().max),max:Math.max(100,stats().max),enemy:f.hp,turn:0,charge:0,pos:0,guard:false,done:false,waiting:false,log:'',attempt:0};
 setGoal(f.name+'　｜　黒い魔法を払おう');battlePanel();
}
function battlePanel(){
 const b=game, f=b.f;
 let acts=[['剣で攻撃',()=>action('sword'),'hot'],['防御',()=>action('guard'),'alt'],[f.ally,()=>action('ally'),'aid']];
 if(f.ring)acts.splice(1,0,['回り込む',()=>action('move'),'hot']);
 if(b.hp<b.max*.45)acts.push(['回復',()=>action('heal'),'alt']);
 const guide=f.ring?'背後の黒い紋章を狙おう。':f.front?'正面の守りを確かめよう。':'敵の溜め攻撃は防御、仲間の援護で隙を作ろう。';
 panel(f.name,b.log||guide,acts,'体力 '+b.hp+' / '+b.max+'　｜　敵 '+b.enemy+' / '+f.hp+'　｜　'+(b.turn%3===2?'次は強い攻撃！':'連携 '+b.charge+'/3'));
}
function action(type){
 const b=game;if(!b||b.done||b.waiting)return;let dmg=0,hit=0,shield=false;b.log='';b.turn++;
 const pow=Math.min(12,growth.power*2+Math.max(0,growth.level-4));
 if(type==='move'){b.moveFrom=b.pos;b.moveAt=t;b.pos=(b.pos+1)%4;b.log=['正面','右側へ移動','背後に回った！','左側へ移動'][b.pos];shield=true}
 if(type==='guard'){shield=true;b.charge=Math.min(3,b.charge+1);b.log='防御成功！　連携ゲージが上昇'}
 if(type==='heal'){b.hp=Math.min(b.max,b.hp+Math.round(b.max*.5));shield=true;b.log='体力を回復した'}
 if(type==='ally'){const strong=b.charge>0||b.turn===1;dmg=b.f.ring?(b.pos===2?42:14):strong?36+pow:18+pow;shield=strong;b.charge=Math.max(0,b.charge-1);b.log=b.f.ally+'！'+(strong?'':'　防御で連携をためよう')}
 if(type==='sword'){dmg=24+pow+(b.charge===3?23:0);if(b.charge===3)b.charge=0;else b.charge=Math.min(3,b.charge+1);if(b.f.ring&&b.pos!==2){dmg=5;b.log='正面や横からは紋章に届かない！'}else if(b.f.front){dmg=17;b.log='シロネの守りは固い！'}else b.log='剣撃！　'+dmg}
 b.enemy=Math.max(0,b.enemy-dmg);fx={at:t,color:type==='ally'?b.f.color:'#7ceaff',type,dmg};if(type==='sword')sound34('Sword',.38);else if(type==='guard')sound34('Bridge-Shield',.3);else if(type==='ally')sound34('Transform',.32);
 if(b.enemy<=0){b.waiting=true;setTimeout(()=>{if(game===b)victory(b.f.front?'正面の守りを見極めた！':'黒い魔法を払った！')},600);return}
 hit=shield?0:(b.turn%3===0?28:14);b.hp=Math.max(0,b.hp-hit);
 if(hit)b.log+='　反撃 −'+hit;
 if(b.hp===0){b.done=true;panel('再挑戦','体力を戻してもう一度。',[['再挑戦',fightStart,'hot'],['やさしく再挑戦',()=>{fightStart();game.max*=2;game.hp=game.max;battlePanel()},'aid']]);return}
 battlePanel();
}
function cloudStart(){
 game={kind:'cloudBeat',score:0,miss:0,epoch:t,period:1.65,assist:false,done:false};
 setGoal('わたぐも丸と太鼓の息を合わせよう');cloudPanel();
}
function cloudPanel(){const b=game;panel('ポン太の太鼓','光が金色の輪に重なったとき、太鼓をたたこう。',[['太鼓をたたく',cloudStrike,'hot'],['ゆっくり合わせる',()=>{b.assist=true;b.period=2.35;cloudPanel()},'aid']],'成功 '+b.score+' / 4　｜　力ではなくタイミング')}
function cloudStrike(){
 let b=game;if(b.done)return;let p=((t-b.epoch)%b.period)/b.period;
 let ok=b.assist||Math.abs(p-.52)<.17;drumSound(ok);
 fx={at:t,color:ok?'#ffe2a0':'#c2b3d8',type:'beat'};
 if(ok){b.score++;if(b.score===4){victory('太鼓の音がそろった！');return}}
 else {b.miss++;if(b.miss>=3)b.assist=true}
 cloudPanel();
}
function cloudPaint(){
 const b=game;shade(.2);board();drawPet(0,410,820,420);drawPet(3,1240,790,470);
 const p=((t-b.epoch)%b.period)/b.period;
 g.strokeStyle='#9defff88';g.lineWidth=14;g.beginPath();g.moveTo(400,400);g.lineTo(1270,400);g.stroke();
 glow(853,400,72,'#ffd86f');g.strokeStyle='#ffe18d';g.lineWidth=8;g.beginPath();g.arc(853,400,61,0,TAU);g.stroke();
 glow(400+870*p,400,48,'#b8ffff');battleText('太鼓を合わせよう',W/2,240,56,'#fff6d4');
 for(let i=0;i<4;i++){g.fillStyle=i<b.score?'#ffe18d':'#665675';g.beginPath();g.arc(690+i*98,820,25,0,TAU);g.fill()}
 if(fx&&t-fx.at<.5)spark(850,400,fx.color,(t-fx.at)/.5);
}
function lanternStart(){
 game={kind:'lanternWind',level:3,saved:0,target:[2,1,3,2],miss:0,done:false};setGoal('提灯の火を守ろう');lanternPanel();
}
function lanternPanel(){let b=game;panel('ハネのそよ風','炎の様子を見て、光る目印に風の強さを合わせよう。',[['風を弱める',()=>{b.level=Math.max(0,b.level-1);lanternPanel()},'alt'],['風を強める',()=>{b.level=Math.min(4,b.level+1);lanternPanel()},'alt'],['そっと扇ぐ',lanternFan,'hot']],'灯り '+b.saved+' / 4　｜　風の強さ '+b.level+' / 4')}
function lanternFan(){let b=game;if(b.done)return;let ok=b.level===b.target[b.saved];fx={at:t,color:ok?'#ffe49b':'#f49c68',type:'fan'};sound34('Wind',.25);if(ok){b.saved++;if(b.saved===4){victory('すべての灯りを守った！');return}}else b.miss++;lanternPanel()}
function lanternPaint(){const b=game;shade(.25);board();drawPet(1,350,830,430);drawPet(4,1300,810,475);
 const target=b.target[Math.min(b.saved,3)];
 for(let i=0;i<5;i++){let x=590+i*125,y=470;g.strokeStyle=i===target?'#ffe5a4':'#9fd4e7';g.lineWidth=i===target?8:3;g.strokeRect(x-37,y-30,74,70);g.fillStyle=i<=b.level?'#8de8df':'#2d5165';g.fillRect(x-29,y-22,58,54);if(i===target)glow(x,y,52,'#ffe3a368')}
 battleText('灯りの強さに合わせて',W/2,250,52,'#fff2bf');battleText('光る枠が目印',W/2,570,37,'#fff1be');
 for(let i=0;i<4;i++)glow(665+i*115,770,46,i<b.saved?'#ffbd57':'#645365');
 if(fx&&t-fx.at<.65)spark(1200,520,fx.color,(t-fx.at)/.65)
}
function rhythmStart(){game={kind:'rhythm',age:0,round:0,stage:0,at:0,score:0,miss:0,assist:false};setGoal('御蔵の大太鼓　｜　音をつなごう');rhythmPanel()}
function rhythmPanel(){const b=game;panel('太鼓と鈴のリレー',b.stage===0?'太鼓を一回鳴らそう。':'光が鈴に届いたら、鈴を鳴らそう。',[['太鼓',()=>rhythmHit(0),'hot'],['鈴',()=>rhythmHit(1),'hot'],['ゆっくりモード',()=>{b.assist=true;rhythmPanel()},'aid']],'成功 '+b.score+' / 4　｜　太鼓 → 待つ → 鈴')}
function rhythmHit(k){const b=game;if(b.done)return;if(k===0&&b.stage===0){b.stage=1;b.at=t;drumSound(true);rhythmPanel()}else if(k===1&&b.stage===1){const age=t-b.at;if(b.assist||age>=.65&&age<2.5){drumSound(true,true);b.score++;if(b.score===4){victory('太鼓と鈴の音が、向こうの御蔵に届いた！');return}b.stage=0;rhythmPanel()}else{b.miss++;b.stage=0;drumSound(false);if(b.miss>=2)b.assist=true;rhythmPanel()}}}
function cinemaStart(){set('ch34Cinema','ch34',titles[chapter]);showClock();let duration={shiroBlast:3,blueFinish:6,lionFinish:3.5,arrows:5.5}[node.kind];game={kind:'cinema',start:t,duration};setGoal(node.kind==='blueFinish'?'主人公の剣':node.kind==='arrows'?'五人の副会長':node.title);panel('演出', '',[['演出をスキップ',advance,'alt']],'');}
function imageWhole(im,x=0,y=0,w=W,h=H){if(ready(im))drawFill(g,im,0,0,im.width,im.height,x,y,w,h)}
function bg34(n){
 const id=artFor(n),im=id==='keep8'?keep8:asset(id);
 if(id==='sky'||id==='festival'){
  const a=chapter===3?[1,0,2,3][n.art]:n.art;
  if(ready(im)){let sw=im.width/2,sh=Math.floor(im.height/2);drawFill(g,im,a%2*sw,Math.floor(a/2)*sh,sw,sh,0,0,W,H)}
  else imageWhole(chapter===3?skyReveal:keep8)
 }else imageWhole(im);
}
function drawPet(i,x,y,h){const [sx,sy,sw,sh]=petRects[i];g.drawImage(fest,sx,sy,sw,sh,x-h*sw/sh/2,y-h,h*sw/sh,h)}
function drawEnemy(art,x,y,h){
 if(typeof art==='number')return drawPet(art,x,y,h);
 let im=art==='thorn'?enemy8:asset('beasts'),r=art==='thorn'?[480,507,555,510]:art==='wing'?[669,24,728,684]:[1399,0,773,721];
 if(ready(im)){let [a,b,w,z]=r;g.drawImage(im,a,b,w,z,x-h*w/z/2,y-h,h*w/z,h)}
 if(art==='thorn'){g.save();g.strokeStyle='#2e174c';g.lineWidth=14;for(let i=0;i<6;i++){g.beginPath();g.moveTo(x-220+i*84,y);g.bezierCurveTo(x-350+i*60,y-100,x+160-i*50,y-300,x-160+i*70,y-h);g.stroke()}g.restore()}
}
function shade(alpha=.2){g.fillStyle='rgba(6,16,39,'+alpha+')';g.fillRect(0,0,W,H)}
function hud(s,x,y,w,p,col){g.fillStyle='#06172be0';g.fillRect(x,y,w,25);g.fillStyle=col;g.fillRect(x+3,y+3,(w-6)*clamp(p,0,1),19);battleText(s,x+w/2,y-12,34,'#fff8e2')}
function board(){g.fillStyle='#08182bba';g.fillRect(0,0,W,108);battleText(node.title,W/2,72,49,'#fff4cd')}
function spark(x,y,color,p){g.save();g.globalAlpha=Math.max(0,1-p);g.globalCompositeOperation='screen';for(let i=0;i<18;i++){let a=i*2.4,r=p*(90+i*17);glow(x+Math.cos(a)*r,y+Math.sin(a)*r,18+9*(1-p),color)}g.restore()}
function talkPaint(){
 if(storyCut())return;
 const a=node.lines?.[lineNo]?.[0],r=role(a||''),bob=reduced?0:Math.sin(t*2)*5;
 const isSchool=chapter===3&&node.art===3;
 shade(.08);
 if(chapter===4&&node.title==='御蔵の大太鼓'&&phase==='talk'&&keyframe34(2,1.0)){return}
 if(chapter===4&&node.art<4){for(let i=0;i<3;i++)drawPet(i,760+i*250,865+bob,215+(a===pets[i]?65:0))}
 ch2Hero(285,870+bob,440,a==='主人公'?1:0);tinyMinamo(510,867,155);
 if(/^A\d+$/.test(r)){let i=+r.slice(1);drawHead(g,i,true,1110,175,370);battleText(a,1295,590,42,'#fff4d9')}
 else if(pets.includes(a)&&pets.indexOf(a)>2){drawPet(pets.indexOf(a),1250,820,480)}
 else if(a==='シロネ'||isSchool&&[ '校門の守護者','主人公の剣'].includes(node.title))drawEnemy('shiro',1250,840,510);
 else if(r==='CT')drawHead(g,13,true,1135,210,310);
 if(chapter===4&&node.art>=4){shade(.1)}
}
function flightPaint(){const b=game;
 const sky=asset('sky');if(ready(sky)){const sw=sky.width/2,sh=Math.floor(sky.height/2);const shift=reduced?0:Math.min(90,b.age*3);drawFill(g,sky,0,0,sw-3,sh-3,-shift,-30,W+180,H+60)}
 shade(.06);board();for(let j=0;j<3;j++){g.strokeStyle='#ddfaff55';g.setLineDash([24,20]);g.beginPath();g.moveTo(0,250+220*j);g.lineTo(W,250+220*j);g.stroke()}g.setLineDash([]);for(const o of b.obstacles){if(o.x<-160||o.x>W+150)continue;let y=250+220*o.lane;g.save();g.translate(o.x,y);g.rotate(Math.sin(t+o.lane)*.12);g.fillStyle='#503950';g.strokeStyle='#a1a1c7';g.lineWidth=7;g.beginPath();for(let k=0;k<8;k++){let a=k*Math.PI/4,r=70+13*Math.sin(k*7);g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.fill();g.stroke();g.restore()}
 glow(360,b.y,145,'#78fff066');g.save();g.strokeStyle='#d5fff2b0';g.lineWidth=9;g.beginPath();g.ellipse(365,b.y+97,200,40,0,0,TAU);g.stroke();g.restore();ch2Hero(360,b.y+115,230,0);tinyMinamo(485,b.y+60,110);drawHead(g,4,true,92,b.y-125,153);drawHead(g,13,true,498,b.y+8,90);hud('到着まで',1120,155,430,b.passed/b.obstacles.length,'#7de5d2');battleText('岩をかわした数 '+Math.max(0,b.passed-b.hits),1320,222,34,'#fff3ce');
}
function waterPaint(){const b=game;shade(.42);board();g.lineCap='round';const edges=[[250,320,810,320],[810,320,1400,320],[810,320,810,740]];for(let i=0;i<3;i++){let [x,y,X,Y]=edges[i];g.strokeStyle='#575960';g.lineWidth=50;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();g.strokeStyle=b.valves[i]?'#43d5f3':'#251d38';g.lineWidth=28;g.stroke();let mx=(x+X)/2,my=(y+Y)/2;g.fillStyle=b.valves[i]?'#c8fff0':'#e78a6b';g.fillRect(mx-22,my-35,44,70);battleText('水門 '+['A','B','C'][i],mx,my-64,40,'#fff4dd')}
 battleText('水源',247,240,43,'#b9f9ff');battleText('田んぼ',1400,240,43,'#c8ff8d');battleText('崖',810,815,43,'#ffb3af');ch2Hero(260,855,310,0)
}
function battlePaint(){let b=game;shade(.22);board();let cx=1120,cy=760,px=405,py=850;const age=fx?t-fx.at:99;const strike=fx?.type==='sword'&&age<.65?Math.sin(Math.PI*age/.65):0;if(!b.f.ring&&!b.f.front){px+=strike*200;cy-=strike*25}
 if(b.f.front){cx=836;cy=515;px=836;py=887-strike*150;g.save();g.strokeStyle='#dcf4ff88';g.lineWidth=9;g.setLineDash([20,16]);g.beginPath();g.moveTo(836,540);g.lineTo(836,875);g.stroke();g.restore();if(age<.6&&fx?.type==='sword')glow(836,560,110,'#bfeeff')}
 if(b.f.ring){cx=850;cy=625;const progress=b.moveAt==null?1:clamp((t-b.moveAt)/.55,0,1),angle=Math.PI/2-((b.moveFrom??b.pos)+(progress<1?progress:1))*Math.PI/2;const pos=[[850,870],[1350,680],[850,355],[350,680]][b.pos];[px,py]=progress===1?pos:[850+500*Math.cos(angle),615+255*Math.sin(angle)];g.strokeStyle='#ccefff88';g.lineWidth=5;g.beginPath();g.ellipse(850,645,525,237,0,0,TAU);g.stroke();for(let i=0;i<4;i++){const [x,y]=[[850,870],[1350,680],[850,355],[350,680]][i];glow(x,y-18,45,i===b.pos?'#fff0a2':'#95e3ff44');battleText(['正面','右','背後','左'][i],x,y+19,32,'#fff5cf')}}
 if(b.f.ring&&b.pos===2)ch2Hero(px,py,250,1);drawEnemy(b.f.art,cx,cy,b.f.ring?390:b.f.front?440:470);if(!b.f.ring||b.pos!==2)ch2Hero(px,py,b.f.ring?310:b.f.front?310:430,fx&&t-fx.at<.45?1:0);
 if(fx?.type==='guard'&&age<.7){g.save();g.strokeStyle='#bdedff';g.lineWidth=9;g.beginPath();g.ellipse(px,py-215,150+age*60,210+age*50,0,0,TAU);g.stroke();g.restore()}
 if(fx?.dmg>0&&age<.8)battleText('−'+fx.dmg,cx,cy-440-age*50,58,'#fff4b0');
 if(b.f.ring){glow(850,390,55,'#9a4cff');battleText('黒い紋章',850,330,34,'#e6bdff')}
 if(chapter===4){drawPet(0,220,850,210);drawPet(1,1400,850,200);drawPet(2,1540,850,155)}else if(!b.f.ring&&!b.f.front){let ids=b.f.art==='thorn'?[0,1]:[3,2];for(let j=0;j<ids.length;j++)drawHead(g,ids[j],true,60+j*145,220,135)}
 hud('主人公',80,160,510,b.hp/b.max,'#72e5b3');hud(b.f.name,1080,160,510,b.enemy/b.f.hp,'#f381a1');
 if(fx&&t-fx.at<.65){let p=(t-fx.at)/.65;spark(cx,cy-220,fx.color,p);g.save();g.globalAlpha=1-p;g.strokeStyle=fx.color;g.lineWidth=18*(1-p)+3;g.beginPath();g.moveTo(cx-220,cy-70);g.lineTo(cx+190,cy-420);g.stroke();g.restore()}
 if(fx?.type==='ally'&&t-fx.at<1.2&&!reduced){
  const p=(t-fx.at)/1.2,opacity=Math.min(1,p*7,(1-p)*5);
  if(eventCut(node.kind,opacity)){
   g.save();g.globalAlpha=opacity;battleText(b.f.ally,W/2,824,62,'#fff2be');g.restore();
  }
 }
}
function rhythmPaint(){const b=game;shade(.22);board();drawPet(0,420,810,460);drawPet(2,1260,815,420);let p=b.stage?clamp((t-b.at)/.8,0,1):0;g.strokeStyle='#fff0a2';g.lineWidth=6;g.beginPath();g.moveTo(430,480);g.lineTo(1250,480);g.stroke();glow(430+820*p,480,85,b.stage&&p===1?'#c8ffff':'#ffc45f');battleText(b.stage?(p===1?'鈴！':'音が届くまで待とう'):'太鼓！',836,260,68,'#fff3c3');for(let i=0;i<4;i++){g.fillStyle=i<b.score?'#fff0a2':'#605267';g.beginPath();g.arc(685+i*100,780,28,0,TAU);g.fill()}}
function keyframe34(i,zoom=1,topCrop=0){const im=asset('climax');if(!ready(im))return false;const sw=im.width/2,sh=Math.floor(im.height/2);const sy=Math.floor(i/2)*sh;g.save();drawFill(g,im,i%2*sw+1,sy+1,sw-2,sh-2-topCrop,W*(1-zoom)/2,H*(1-zoom)/2,W*zoom,H*zoom);g.restore();return true}
function cinemaPaint(){const b=game,p=clamp((t-b.start)/b.duration,0,1),k=node.kind;shade(.3);
 if(k==='shiroBlast'&&p>.05&&eventCut(k)){if(p>.4){spark(840,400,'#dca6ff',p);g.fillStyle='rgba(255,231,255,'+Math.max(0,.4-Math.abs(p-.6)*2)+')';g.fillRect(0,0,W,H)}return}
 if(k==='lionFinish'&&eventCut(k)){spark(950,400,'#9afaff',p);if(p>.45)battleText('蒼光一閃',W/2,805,92,'#c1ffff');return}
 if(k==='arrows'&&typeof eventCuts34!=='undefined'&&composedCut('04guard',p<.52?0:p<.8?1:2,1)){
  if(p>.3&&p<.82){g.save();g.globalAlpha=Math.sin(Math.PI*p);spark(836,300,'#fcceff',p);g.restore()}return
 }
 if(k==='blueFinish'&&p<.30&&eventCut(k)){glow(950,460,180,'#92eaff88');return}
 if(k==='blueFinish'&&p>.30&&composedCut('34fix',row,1+Math.min(.13,(p-.3)*.15))){
   if(p<.65){g.save();g.globalCompositeOperation='screen';g.strokeStyle='#b6f6ff';g.lineWidth=18;g.beginPath();g.moveTo(700,520);g.lineTo(1420,280);g.stroke();spark(1220,350,'#bafaff',p);g.restore()}
   if(p>.6)battleText('蒼光一閃',836,810,105,'#bff8ff');return}
 if(k==='arrows'&&keyframe34(3,1.07,Math.floor(asset('climax').height*.09))){
   for(let i=0;i<5;i++)if(p<.85){g.save();g.globalAlpha=.45+.35*Math.sin(t*9+i);g.strokeStyle='#c0a2ff';g.lineWidth=6;g.beginPath();g.moveTo(175+i*315,0);g.lineTo(200+i*310,380);g.stroke();g.restore()}
   if(p>.77){g.fillStyle='rgba(252,244,255,'+(1-p)*1.8+')';g.fillRect(0,0,W,H)}return}
if(k==='arrows'){for(let i=0;i<5;i++){let x=230+i*303;drawHead(g,i,true,x-105,410,210);glow(x,515,160,['#ff7059','#7fdfff','#bc7cff','#fff57f','#7ce8a6'][i]);if(p>.6){g.strokeStyle='#e4c5ff';g.lineWidth=7;g.beginPath();g.moveTo(836,60);g.lineTo(x,500);g.stroke()}}battleText('五人の副会長',836,785,70,'#fff4cc')}
 else {const q=Math.min(1,p*1.7);drawEnemy(k==='lionFinish'?5:'shiro',1200,815,500);ch2Hero(300+q*570,870-q*100,630,p>.34?1:0);if(p>.32){g.save();g.globalCompositeOperation='screen';g.strokeStyle=k==='shiroBlast'?'#b588ff':'#6ceeff';g.lineWidth=40*(1-p)+5;g.beginPath();g.moveTo(180,780);g.lineTo(1480,170);g.stroke();spark(1150,420,k==='shiroBlast'?'#e3b5ff':'#bafaff',p);g.restore()}if(k!=='shiroBlast'&&p>.45)battleText('蒼光一閃',836,760,102,'#bff8ff')}
 if(!reduced&&p>.4&&p<.55){g.fillStyle='rgba(220,250,255,'+(.55-p)*1.2+')';g.fillRect(0,0,W,H)}
}
render=function(){if(chapter<3)return old.render();g.save();g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.fillStyle='#08243a';g.fillRect(0,0,W,H);
 if(!node){imageWhole(asset(chapter===3?'island':'cavern'));shade(.22);battleText(titles[chapter]+'　完',W/2,460,75,'#fff4cc');g.restore();return}
 bg34(node);if(!game)talkPaint();else if(game.kind==='flight')flightPaint();else if(game.kind==='water')waterPaint();else if(game.kind==='battle')battlePaint();else if(game.kind==='rhythm')rhythmPaint();else if(game.kind==='cloudBeat')cloudPaint();else if(game.kind==='lanternWind')lanternPaint();else if(game.kind==='cinema')cinemaPaint();g.restore()};
step=function(dt){old.step(dt);if(chapter<3||!game||gal.open||$('journal').open||$('mapDialog').open||document.hidden)return;if(game.kind==='flight')flightTick(dt);if(game.kind==='cinema'&&t-game.start>(reduced?Math.min(2,game.duration):game.duration))advance();if(game?.kind==='rhythm'&&!game.done&&game.stage===1&&!game.assist&&t-game.at>3.1){game.stage=0;game.miss++;if(game.miss>=2)game.assist=true;rhythmPanel()}};
document.addEventListener('keydown',e=>{if(chapter>=3&&game?.kind==='flight'&&['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();steer(e.key==='ArrowUp'?-1:1)}});
showRouteDialog=function(){old.showRouteDialog();if(chapter>=3)text('mapCaption','異世界の御蔵　｜　現在地：'+(node?.place||titles[chapter]))};$('mapBtn').onclick=showRouteDialog;
const book34Old=$('book').onclick;
$('book').onclick=()=>{if(chapter<3)return book34Old();text('subject',node?.title||titles[chapter]);text('log',titles[chapter]+'　｜　'+name+'　Lv.'+growth.level+'\n現在地：'+(node?.place||'章末')+'\n\n'+(chapter===3?'風の移動、水門操作、仲間の援護を使って学校へ。':'精霊隊と一緒に、音のつながりを取り戻そう。')+(growth.blueFlash?'\n習得：蒼光一閃':''));text('access','会話は表示中のセリフから、ミニゲームは開始地点から再開します。');$('routeTab').hidden=false;$('routeTab').onclick=()=>{$('journal').close();showRouteDialog()};$('pace').hidden=true;$('journal').showModal()};
window.chapter34QA={cut:()=>activeCut(),counts:()=>Object.fromEntries([3,4].map(x=>[x,{nodes:books[x].length,lines:books[x].reduce((s,n)=>s+(n.lines?.length||0),0),events:books[x].filter(n=>n.kind!=='talk').map(n=>n.kind)}]))};
})();
