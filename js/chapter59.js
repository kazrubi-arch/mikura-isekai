/* Late chapters: independent runner; original chapters 0–4 remain untouched. */
(()=>{
'use strict';
const early={panel,render,step,next,resume,curtain0,soundtrack,map:showRouteDialog,book:$('book').onclick,gallery:listPages};
const titles={5:'第５章　五人の副会長',6:'第６章　地図にない森',7:'第７章　亀の会長の秘密',8:'第８章　空の城',9:'最終章　ただいま、御蔵'};
const objectives={5:'五つの光を追って、副会長を全員迎えに行こう。',6:'二つの灯をつないで、白竜を救おう。',7:'会長の名前と百年前の約束を取り戻そう。',8:'四つの塔と大錨を解放し、御蔵を救おう。',9:'帰り道を取り戻し、みんなと現実の御蔵へ。'};
const book=window.lateScenes;let si=0,li=0,ei=0,kind='talk',s=null,ev=null,b=null,entered=0,visual=null,fx=null,actionList=[],eventFloor=0,anim=null,completion=false,choiceAt=0,artKey='';
const loaded=new Map(),lateMet=new Set(),fallback={5:'assets/images/ch34/island.webp',6:'assets/images/ch34/sky.webp',7:'assets/images/ch34/cavern.webp',8:'assets/images/keep8.webp',9:'assets/images/lane9.webp'};
const legacyArt={
 'real-hall':['assets/images/ch34/cuts/04answer-new.webp',0],
 'real-girl':['assets/images/ch34/cuts/04answer-new.webp',2],
 'castle-interior':['assets/images/ch2-08-castle-source.png',null],
 'recap-foot':['assets/images/day0.webp',2],
 'recap-mirror':['assets/images/ch34/cuts/03shiro-team.webp',1],
 'recap-spirit':['assets/images/ch34/cuts/04home.webp',0]
};
const heroArt=()=>row?'sora':'hina';
const subst=x=>String(x??'').replaceAll('{主人公名}',name).replaceAll('{主人公}',name).replaceAll('{自称}',row?'ぼく':'わたし').replaceAll('$name',name);
const ready=im=>!!(im?.complete&&im.naturalWidth);
function img(src,key=''){const cut=legacyArt[key]?.[1],cacheKey=src+(cut!=null?'#'+cut:'');if(!loaded.has(cacheKey)){const i=new Image();i.src=src;i._lateCut=cut;i._lateKey=key;loaded.set(cacheKey,i);if(loaded.size>20)loaded.delete(loaded.keys().next().value)}return loaded.get(cacheKey)}
function artFor(k){const set=window.lateArt||{};if(legacyArt[k])return legacyArt[k][0];const v=set[k],f=v&&typeof v==='object'?(v[heroArt()]||v.common||v.hina):v;return f?'assets/images/ch59/'+f:fallback[chapter]||fallback[9]}
function artPath(q){return artFor((q===s&&artKey)||q?.id||String(chapter)+'-01')}
function resolveArt(q,L,E){if(!q)return '';let key=q.id;const map=window.lateArt||{},use=k=>{if(map[k]||legacyArt[k])key=k};
 if(q.id==='5-01'&&L===11)key='real-hall';
 if(q.id==='5-02'&&L>=6&&E>=1)use('5-02-after');
 if(q.id==='5-03'&&L>=3&&E>=1)use('5-03-after');
 if(q.id==='5-04'){if(E>=1)use('5-04-after');else if(L<4)use('5-04-before');else use('5-04')}
 if(q.id==='5-05'&&L>=2&&E>=1)use('5-05-after');
 if(q.id==='5-06'&&E<2)use('5-06-before');
 if(q.id==='5-06'&&L>=4&&E>=2)use('5-06-after');
 if(q.id==='5-06'&&L>=5)use('5-08-reunion');
 if(q.id==='5-06'&&L===8)use('5-07');
 if(q.id==='5-08'&&E===0)use('5-08-before');
 if(q.id==='5-08'&&L>=8&&E>=2)use('5-08-reunion');
 if(q.id==='5-09'&&L===8)use('5-09-star');
 if(q.id==='5-09'&&L>=9){key='castle-interior';use('5-09-castle')}
 if(q.id==='6-03'){
   if(L<4||(L===4&&E===0))use('6-03-hide');
   else if(L<6||(L===6&&E<2))use('6-03-found');
   else if(L>=9&&E>=3)use('6-03-returned');
   else if(L>=7)use('6-03-log');
 }
 if(q.id==='6-05'&&L>=6)use('6-05-memory');
 if(q.id==='6-06'){use('6-06-forest');if(L===1&&E===0)use('6-06-memory')}
 if(q.id==='6-07'){use('6-07-forest');if(L>=7&&E>=2)use('6-07-after')}
 if(q.id==='6-08'&&L>=3)key='real-girl';
 if(q.id==='6-09'&&L<5)use(L>=3?'6-09-listen':'6-06-forest');
 if(q.id==='6-09'&&L>=5)use('6-09-board');
 if(q.id==='7-03'&&L===9&&E>=2)use('7-03-shadow');
 if(q.id==='7-03'&&L>=10){key='7-01';use('7-03-sad')}
 if(q.id==='7-04'&&(L===0||L===4||L===5&&E<2))use('7-04-name');
 if(q.id==='7-04'&&L>=1&&L<4)key='real-hall';
 if(q.id==='7-04'&&L>=5&&E>=2)use('7-04-restore');
 if(q.id==='7-06'&&L>=5&&E<3)use('7-06-fallen');
 if(q.id==='7-06'&&L>=6&&L<=15&&E>=3)use('7-06-recover');
 if(q.id==='7-06'&&L>=15&&E>=4)use('7-06-released');
 if(q.id==='7-06'&&L>=18&&E>=5)use('7-06-embrace');
 if(q.id==='8-04'&&L<2){key='8-03';use('8-04-before-isekai')}
 if(q.id==='8-04'&&L>=2&&L<4)use('8-04-real');
 if(q.id==='9-01'&&L===2)use('9-01-sticker');
 if(q.id==='9-03'&&L>=1)use('9-03-landed');
 if(q.id==='9-05')use(L>=3&&E>=1?'9-05-lit':'9-05-dark');
 if(q.id==='8-08'&&E===0)use('8-08-before');
 if(q.id==='9-06'&&L>=5&&L<=11){if(E>=1)use('9-06-after');else use('9-06-stone')}
 if(q.id==='9-07'&&E>=2)use('9-07-photo');
 if(q.id==='9-10'){use('9-10-yakushi');if(E>=2)use('9-10-photo')}
 if(q.id==='8-06')use(E>=3?'8-06-open':E>=2?'8-06-lock0':'8-06-lock3');
 return key;
}
function loadScene(q){if(q){const k=resolveArt(q,0,0);img(artFor(k),k)}}
function setSceneArt(){artKey='';visual=null;syncArt();warmCinema(s);for(let x=1;x<=2;x++)loadScene(book[chapter]?.[si+x]);}
function syncArt(){if(!s)return;const key=resolveArt(s,li,ei);if(artKey!==key||!visual){artKey=key;visual=img(artFor(key),key);entered=t}
 // Warm the next few actual cuts. Never request the uncorrected scene base as a transition placeholder.
 for(const [l,e] of [[li+1,ei],[li,ei+1],[li+2,ei+1]]){if(l<=s.lines.length){const k=resolveArt(s,l,e);if(k!==key)img(artFor(k),k)}}
 if(s.id==='6-03'){for(const k of ['6-03-hide','6-03-found','6-03','6-03-log','6-03-returned'])img(artFor(k),k)}
 if(s.id==='8-06')for(const k of ['8-06-lock3','8-06-lock2','8-06-lock1','8-06-lock0','8-06-open'])img(artFor(k),k);
 if(s.id==='9-10')for(const k of ['9-10-yakushi','9-10-yakushi-strike','9-10-photo'])img(artFor(k),k);
 if(s.id==='9-09')for(const k of ['recap-foot','recap-mirror','recap-spirit','5-08-reunion','7-07','8-08','9-06-stone','9-07-photo','9-09-yakushi'])img(artFor(k),k);
}
function cueSceneAudio(){if(playing&&soundtrack()===-1&&current!==-1){requested=-1;waitCue=0;const src=musicSource;openTrack(-1);if(src&&audioCtx){try{src.gain.gain.cancelScheduledValues(audioCtx.currentTime);src.gain.gain.setValueAtTime(.0001,audioCtx.currentTime);src.source.stop(audioCtx.currentTime+.02)}catch{}}}}
function progress(){growth.storyChapter=chapter;growth.storyStage='c'+chapter+'-'+si;growth.late={si,li,ei,floor:eventFloor};growth.lateMet=[...lateMet];growth.minutes=minutes;storyStage=growth.storyStage;checkpoint()}
const currentPlace=(q=s)=>q?.id==='9-09'?'現実の御蔵・季節の移り変わり':q?.id==='5-09'&&li>=9?'異世界・空の城 鉄の胸の内側':q?.id==='6-06'&&artKey==='6-06-memory'?'百年前の異世界・星の航路':q?.id==='6-06'?'異世界の御蔵・地図にない森':q?.id==='6-09'&&li<5?'異世界の御蔵・森の出口':q?.id==='8-04'&&li>=2&&li<4?'現実の御蔵・片柳小学校 校庭':q?.id==='5-01'&&li>=12?q.place:q?.id==='5-06'&&li>=5?'異世界の御蔵・片柳小学校 校庭':q?.id==='5-08'&&li>=8&&ei>=2?'異世界の御蔵・片柳小学校 校庭':q?.id==='6-05'&&li>=6?'百年前の記憶':(q?.locations||[]).filter(v=>v.after<=li).at(-1)?.place||q?.place||'帰り道';
function setHead(q=s){const place=currentPlace(q);set(kind==='talk'?'talk':'late'+kind,'late',titles[chapter]);document.documentElement.setAttribute('data-ch34','true');$('clockLine').hidden=false;text('clockLine',(place.includes('現実')&&place.includes('異世界')?'二つの御蔵':place.includes('現実')?'現実の御蔵':place.includes('百年前')?'百年前の異世界':'異世界の御蔵')+'　｜　'+place.replace(/^現実と異世界の御蔵・|^異世界の御蔵・|^現実の御蔵・|^異世界・|^百年前の異世界・/,''));setGoal(subst(q?.title||titles[chapter]));}
const buttons=(actor,words,actions,note='')=>{actionList=actions.map(x=>x[0]);early.panel(actor,subst(words),actions,note)};
function begin(ch=5,idx=0,line=0,event=0,floor=0){chapter=ch;inStory=true;fight=null;growth.level||=5;growth.lateMet||=[];lateMet.clear();growth.lateMet.forEach(n=>lateMet.add(n));completion=false;si=idx;li=line;ei=event;eventFloor=floor;if(ch===5&&idx===0&&line===0&&event===0&&!growth.latePaceChosen){s=book[chapter][si];b=null;ev=null;anim=null;fx=null;kind='pace';setSceneArt();setHead();progress();buttons('戦闘モードを選ぼう','第５章からは敵の攻撃が強くなるよ。好きな速さで冒険しよう。',[['通常モード',()=>selectPace(false),'hot'],['ゆっくりモード',()=>selectPace(true),'alt']],'予兆を見て、金色の合図で防御・回避し、すきに反撃しよう。ゆっくりモードは旅の手帳からいつでも選べます。');return}enter(false)}
function selectPace(slow){growth.slow=slow;growth.latePaceChosen=true;checkpoint();enter(false)}
function enter(reset=true){if(reset){li=0;ei=0;eventFloor=0}b=null;ev=null;anim=null;fx=null;s=book[chapter]?.[si];if(!s)return finish();s.events||=[];s.events.sort((a,z)=>a.after-z.after);setSceneArt();show()}
function nextScene(){si++;enter()}
function finish(){if(!s){si=book[chapter].length-1;s=book[chapter][si];li=s.lines.length;}kind='complete';b=null;ev=null;anim=null;completion=true;growth.storyChapter=chapter;growth.storyStage='end'+chapter;storyStage=growth.storyStage;growth.lateMet=[...lateMet];checkpoint();setHead();setGoal(titles[chapter]+'　・　完');if(chapter<9){buttons(titles[chapter]+'　完','仲間との旅は、まだ続く。',[[''+titles[chapter+1]+'へ',()=>begin(chapter+1),'hot'],['旅の手帳',()=>$('book').click(),'alt'],['表紙へ',curtain0,'alt']],'進行状況を保存しました')}else{buttons('完','異世界みくら冒険記　―　ただいま、御蔵。',[['思い出を振り返る',()=>begin(9),'hot'],['表紙へ',curtain0,'alt']],'全１０章クリア　｜　冒険の記録を保存しました');}}
function show(){syncArt();cueSceneAudio();if(!s)return finish();if(ei<s.events.length&&li>=s.events[ei].after){return engage(s.events[ei])}if(li>=s.lines.length)return nextScene();kind='talk';b=null;ev=null;anim=null;setHead();const [speaker,raw]=s.lines[li];const who=subst(speaker)==='主人公'?name:subst(speaker);const line=subst(raw);
 if(['ルウ','コノハ','星','小さな星','ワタル','少年の影','母竜','迷子の蜂','ビリビリ蜂','風切りトンボ','宵の大角','ワタル前会長','鏡の騎士','スミの八兵衛','風折りヅル','風折りの翼','ゼンマイ大将','氷のカニ丸','三尾のおこん'].includes(speaker))lateMet.add(speaker);
 if(s.id==='9-03'&&li===2)sfx('wind');
 const acts=[['次へ　›',()=>{li++;show()},'hot']];if(li>eventFloor)acts.push(['一つ前',()=>{li--;show()},'alt']);buttons(who,line,acts,(li+1)+' / '+s.lines.length+'　｜　'+s.title);progress();
 const i=folios.findIndex(f=>f[0]===speaker),real=currentPlace().startsWith('現実の御蔵'),humanChair=chapter>7||chapter===7&&(si>3||si===3&&li>=5);const r=speaker==='主人公'||speaker==='{主人公}'||speaker==='{主人公名}'?'H':speaker==='ミナモ'?'M':(speaker==='会長'||speaker==='ワタル前会長')?(humanChair||real||speaker==='ワタル前会長'?'C':'CT'):i>=0?(real?'V':'A')+i:speaker==='班長'?'班長':speaker==='女の子'?'G':speaker==='金色のカエル'?'金色のカエル':null;
 if(r){const l=[who,line];l.role=r;try{portrait(l);if(real&&r==='H'){const cv=$('talkPortrait');square(cv.getContext('2d'),schoolArt,row?520:231,row?212:183,300,300,0,0,cv.width)}}catch{}}$('speaker').className=r==='H'?'me':r==='M'?'water':'';
}
function advanceEvent(){ei++;eventFloor=li;b=null;ev=null;anim=null;fx=null;show()}
function engage(e){ev=e;b=null;fx=null;anim=null;kind=e.kind||'cinema';entered=t;setHead();progress();cueSceneAudio();if(kind==='battle')return startBattle(e);if(kind==='choice'){choiceAt=0;return choiceStart(e)}if(kind==='cinema'){warmCinema(s);const mandatory=['9-05','9-09'].includes(s.id),secs=s.id==='9-09'?18:s.id==='9-05'?6:Math.max(.7,Math.min(8,Number(e.seconds)||3));anim={at:t,duration:mandatory?secs:reduced?Math.min(1.2,secs):secs,beat:-1};buttons(e.title||s.title,' ',[[mandatory?'早送り':'演出を進める',()=>{if(mandatory){const target=s.id==='9-09'?13.2:2.5;if(t-anim.at<target)anim.at=t-target}else advanceEvent()},'hot']],'演出');if(/全員写真/.test(e.title||''))sfx('slice');else if(/太鼓|つどい/.test(e.title||''))drumSound(true);else if(/一閃|解放|覚醒|光/.test(e.title||''))sfx('magic');return}choiceAt=0;choiceStart(e)}
function choiceStart(e){kind='choice';const opts=e.options?.length?e.options:['進む'];const pick=(o,i)=>{let pass=e.sequence?i===choiceAt:typeof o==='object'?o.correct!==false:typeof e.correct==='number'?i===e.correct:typeof e.correct==='string'?o===e.correct:true;if(pass){choiceAt++;sfx('magic');fx={type:'win',at:t};if(e.sequence&&choiceAt<opts.length){choiceStart(e);return}buttons('成功！',e.success||'つながった！',[['続ける',advanceEvent,'hot']],'');}else{sfx('hit');buttons('もう一度',e.hint||'順番を思い出してね。',[['考え直す',()=>choiceStart(e),'hot']],'ここまでの成功はそのままです。')}};
 const arr=opts.map((o,i)=>({o,i})).filter(v=>!e.sequence||v.i>=choiceAt);if(e.sequence&&arr.length>1)arr.reverse();
 buttons(e.title||s.title,e.description||e.prompt||'仲間と力を合わせよう。',arr.map(({o,i},k)=>[typeof o==='string'?o:o.label||o.text||o.action||'進む',()=>pick(o,i),k?'alt':'hot']),e.sequence?'つながった数 '+choiceAt+' / '+opts.length:'');}
/* 前半と同じ予兆→防御/見切り→反撃を使う。ボスは黒い呪具だけが攻撃対象。 */
const battleActions={attack:'剣で攻撃',guard:'防御',dodge:'回避',heal:'ミナモの回復',ally:'連携技'};
const canon=a=>{const k=String(a||'');return /防御|守|盾|ガード|受け|guard|星返し|支える/i.test(k)?'guard':/回避|よけ|避け|かわ|移動|潜る|浮く|dodge/i.test(k)?'dodge':/回復|ヒール|heal/i.test(k)?'heal':/連携|奥義|魔法|合体|一閃|天翔|水鏡|天つなぎ|ally|magic|合図|引く|追い風|光|雷を合わせ/i.test(k)?'ally':'attack'};
function normPhase(p,i){if(typeof p==='string')p={prompt:p};const raw=p.action||p.correct||p.required||p.input||p.button||['guard','dodge','attack','ally'][i%4];const actionLabel=battleActions[raw]||String(raw);return {...p,expected:actionLabel,type:canon(raw),actionLabel,prompt:p.prompt||p.telegraph||p.attack||p.description||'敵の動きを見て、仲間と連携しよう。'}}
const patterns={
 dragon:[['氷の破片','竜の翼の外で氷の盾を構えよう！','guard',1,'氷の盾'],['鎖の横薙ぎ','黒い鎖の予兆。金色の合図で回避！','dodge',1.14,'漆黒の守り'],['呪具の火花','大きな火花が降る。防御！','guard',.94,'氷の盾']],
 deer:[['黒い流星','会長の甲羅を向け、合図に合わせて星返し！','guard',1.1,'会長の星返し'],['星の横薙ぎ','黒い星が光った。黄金の合図で回避！','dodge',1.05,'角の黒い星'],['星の雨','会長の星返しで流星をはね返そう！','guard',1.15,'会長の星返し']],
 shadow:[['星の流星','会長の星返しで守ろう！','guard',.98,'会長の星返し'],['黒い鎖の突進','鎖が張った。金色の合図で回避！','dodge',1.12,'剣と会長の守り'],['錠の衝撃','呪いの錠が震える。仲間と防御！','guard',1.24,'仲間の守り']],
 giant:[['拳の風圧','拳を振り上げた。防御して衝撃を受け止めよう！','guard',1.05,'仲間の盾'],['鎖の横薙ぎ','鎖が伸びた。金色の合図で回避！','dodge',1.18,'見切り'],['連続攻撃','拳と鎖が光った。防御で耐えよう！','guard',1.26,'仲間の盾']]
};
function bossSpec(id,event){
 if(id==='5-07')return {key:'dragon',hp:340,dmg:54,finisher:'炎と雷の連携・蒼光一閃'};
 if(id==='6-07'&&event.title==='会長の星返し')return {key:'deer',hp:490,dmg:62,finisher:'会長の星返し',mustReflect:2};
 if(id==='7-06')return event.title==='最後の鎖'?{key:'shadow',hp:320,dmg:76,finisher:'全員で連携',mustUltimate:true}:{key:'shadow',hp:620,dmg:72,finisher:'剣と会長の連携'};
 if(id==='8-05')return {key:'giant',hp:810,dmg:88,finisher:'蒼光一閃'};
 if(id==='8-06')return {key:'giant',hp:500,dmg:96,finisher:'水鏡双星',mustUltimate:true};
 return null;
}
function growthStats(){const z={level:Math.max(1,Number(growth.level)||1),power:Math.max(0,Number(growth.power)||0),health:Math.max(0,Number(growth.health)||0),bond:Math.max(0,Number(growth.bond)||0)};const bonus=stats();return {level:z.level,max:Number.isFinite(bonus.max)?bonus.max:100+(z.level-1)*8+z.health*18,power:Number.isFinite(bonus.power)?bonus.power:(z.level-1)*2+z.power*5,healing:Number.isFinite(bonus.healing)?bonus.healing:z.health*6,bond:z.bond}}
function addEnergy(n){b.energy=Math.min(3,b.energy+n+(n>0&&b.bond>=3?1:0))}
function setDisabled(i,disabled){const btn=$('buttons').children[i];if(btn)btn.disabled=!!disabled}
function startBattle(e){kind='battle';const phases=(e.phases?.length?e.phases:[{prompt:'敵の動きを見て、仲間を守ろう！',action:'guard'}]).map(normPhase),spec=bossSpec(s.id,e),st=growthStats(),slow=!!growth.slow;
 const isCombo=p=>/五星天翔|水鏡双星|全員で連携/.test(p.actionLabel);
 const combo=phases.some(isCombo);
 const opts=[...new Set(phases.map(v=>v.actionLabel))];if(combo&&!opts.includes('仲間を守る'))opts.push('仲間を守る');
 for(const label of [battleActions.attack,battleActions.guard,battleActions.dodge])if(opts.length<3&&!opts.includes(label))opts.push(label);
 // Controls don't change order during combat; not the answer sequence.
 const order={attack:0,guard:1,ally:2,dodge:3,heal:4};opts.sort((a,z)=>order[canon(a)]-order[canon(z)]||a.localeCompare(z,'ja'));opts.push(battleActions.heal);
 b={major:!!spec,spec,phases,options:opts,combo,hp:st.max,max:st.max,power:st.power,healing:st.healing,bond:st.bond,slow,enemy:spec?spec.hp:phases.length,maxEnemy:spec?spec.hp:phases.length,energy:0,turn:0,mistakes:0,done:false,locked:false,at:t,stage:'windup',duration:0,cue:'',damage:0,enemyDamage:0,heals:spec?2:1,enemyAttacks:0,reflects:0,lastPattern:-1,attempts:0,selected:'',needsSupport:false,expected:'',perfect:false};
 battleWindup(true);
}
function shortPhase(){return b?.phases[b.turn]}
function shortIsCombo(p){return !!p&&/五星天翔|水鏡双星|全員で連携/.test(p.actionLabel)}
function battleReady(){if(!b||b.stage!=='windup')return b?.stage==='opening';const q=(t-b.at)/b.duration;return q>=b.windowStart&&q<1}
function battleWindup(first=false){if(!b||b.done)return;fx=null;anim=null;b.stage='windup';b.at=t;b.locked=false;b.selected='';b.selectedAt=0;b.damage=0;b.enemyDamage=0;b.perfect=false;b.cool=false;
 if(b.major){
   const arr=patterns[b.spec.key];let n=first?0:Math.floor(Math.random()*arr.length);
   if(b.spec.mustReflect&&b.reflects<b.spec.mustReflect)n=b.turn===0?0:2;
   else if(n===b.lastPattern)n=(n+1)%arr.length;
   b.lastPattern=n;b.pattern=arr[n];b.expected=battleActions[b.pattern[2]];b.enraged=b.enemy<=b.maxEnemy*.5||(b.spec.key==='giant'&&b.spec.mustUltimate);const speed={dragon:.60,deer:.65,shadow:.69,giant:.72}[b.spec.key];b.duration=(b.pattern[2]==='dodge'?2.9:3.15)*(b.enraged?(b.spec.key==='giant'?.82:.94):1)*(b.slow?1.35:1);b.windowStart=b.slow?.48:Math.min(.79,speed+(b.enraged?.035:0));b.needsSupport=false;
 } else {
   const p=shortPhase();if(!p)return winBattle();b.pattern=[p.attack||'黒い魔力',p.prompt,p.type,1,p.actionLabel];
   b.needsSupport=shortIsCombo(p)&&b.energy<3;b.expected=b.needsSupport?'仲間を守る':p.actionLabel;
   b.windowStart=b.needsSupport?.40:p.timing?(b.slow?.47:.62):0;
   b.duration=(p.timing?3.0:3.7)*(b.slow?1.3:1);
 }
 battlePanel();sfx('wind');
}
function battlePanel(){if(!b||b.done)return;
 let msg,who='戦闘　｜　'+(ev.title||s.title);
 const major=b.major,opening=b.stage==='opening',windup=b.stage==='windup';
 if(opening)msg=(b.exposure?'呪具に隙ができた！ 黒い留め具を狙おう。':'呪具の守りはまだ堅い！ 回復や次の反撃に備えよう。')+(b.energy>=3&&b.exposure?' '+b.spec.finisher+' を出せる！':'');
 else if(b.needsSupport)msg=shortPhase().prompt+' まず仲間を守って連携をためよう！';
 else msg=(major?b.pattern[1]:shortPhase()?.prompt||'仲間と力を合わせよう。')+(windup&&b.windowStart>0?'　金色の合図を待とう。':'');
 const opts=major?[battleActions.attack,battleActions.guard,battleActions.dodge,battleActions.heal,battleActions.ally]:b.options;
 const actions=opts.map(a=>[a,()=>move(a),canon(a)==='ally'?'fin':canon(a)==='guard'?'guard':canon(a)==='heal'?'alt':canon(a)==='attack'?'hot':'alt']);
 const hp='体力 '+b.hp+' / '+b.max;
 const ep=major?'呪具 '+b.enemy+' / '+b.maxEnemy:'救出の手順 '+b.turn+' / '+b.phases.length;
 const charge=major||b.combo?'　｜　連携 '+b.energy+' / 3':'';
 buttons(who,msg,actions,hp+'　｜　'+ep+charge+(b.slow?'　｜　ゆっくりモード':''));
 for(let i=0;i<opts.length;i++){const a=opts[i];setDisabled(i,b.locked||(a===battleActions.heal&&(!b.heals||b.hp===b.max))||(major&&a===battleActions.ally&&(b.energy<3||!opening||!b.exposure))||(!major&&shortIsCombo({actionLabel:a})&&b.energy<3));}
}
function hurtEnemy(v,ultimate=false){if(!b.major)return 0;const min=b.spec.mustUltimate&&!ultimate||b.spec.mustReflect&&b.reflects<b.spec.mustReflect?1:0;const before=b.enemy;b.enemy=Math.max(min,b.enemy-Math.max(0,Math.round(v)));b.enemyDamage=before-b.enemy;return b.enemyDamage}
function healHero(){if(!b.heals||b.hp>=b.max)return 0;b.heals--;const n=Math.min(b.max-b.hp,48+b.healing);b.hp+=n;return n}
function move(label){
 if(!b||b.locked||b.done)return;
 if(label===battleActions.heal&&(!b.heals||b.hp===b.max))return;
 if(b.major&&label===battleActions.ally&&(b.energy<3||b.stage!=='opening'||!b.exposure))return;
 if(!b.major&&shortIsCombo({actionLabel:label})&&b.energy<3)return;
 if(b.stage==='opening'){
   b.locked=true;b.selected=label;b.last=canon(label);b.lastLabel=label;b.damage=0;b.enemyDamage=0;
   let good=false,words='',n=0;
   if(label===battleActions.attack){n=hurtEnemy((30+b.power)*(b.exposure?1:.30));addEnergy(1);good=true;words='黒い呪具に命中！ '+n+' ダメージ';}
   else if(label===battleActions.ally){b.energy=0;n=hurtEnemy(76+b.power+b.bond*8,true);good=true;words=b.spec.finisher+'！ 黒い呪具に '+n+' ダメージ';}
   else if(label===battleActions.heal){n=healHero();addEnergy(1);good=true;words='ミナモの湧き水！ 体力 ＋'+n;}
   else{words='反撃の機会を見送った。次の攻撃が来る！';}
   b.cue=words;fx={type:b.last,at:t,correct:good,duration:.85,actionName:label===battleActions.ally?b.spec.finisher:'',heal:n&&label===battleActions.heal?n:0};
   if(good)sfx(label===battleActions.attack?'slice':label===battleActions.heal?'splash':'magic');else sfx('wind');
   battleImpact('windup',.85,words);return;
 }
 if(b.stage!=='windup')return;
 b.selected=label;b.selectedAt=t;b.locked=true;b.lastLabel=label;
 // Wind-up remains visible: action is committed, enemy impacts at its own deadline.
 const timing=battleReady();
 if(label===battleActions.heal){b.pendingHeal=healHero();sfx('splash');}
 else if(b.major&&label===battleActions.attack){hurtEnemy(3+Math.floor(b.power*.08));b.pendingAttack=b.enemyDamage;sfx('slice');}
 else if(label===battleActions.guard||canon(label)==='guard')sfx('magic');
 else if(canon(label)==='dodge')sfx('dodge');else sfx('magic');
 const word=label===battleActions.heal?'回復を受けた。敵が迫る！':b.major&&label===battleActions.attack?'呪具の守りは堅い！ 敵が反撃する！':label+'　'+(timing?'準備完了！':'構えた！');
 fx={type:canon(label),at:t,correct:label===b.expected,duration:Math.max(.6,b.duration-(t-b.at)),preparing:true};
 text('speech',word);for(let i=0;i<$('buttons').children.length;i++)setDisabled(i,true);
}
function battleImpact(next,duration,words){b.stage='impact';b.locked=true;b.at=t;b.duration=duration;b.after=next;anim=null;const actions=(b.major?[battleActions.attack,battleActions.guard,battleActions.dodge,battleActions.heal,battleActions.ally]:b.options).map(a=>[a,()=>move(a),'alt']);buttons('戦闘',words,actions,'体力 '+b.hp+' / '+b.max+(b.major||b.combo?'　｜　連携 '+b.energy+' / 3':'')+'　｜　'+(b.major?'呪具 '+b.enemy+' / '+b.maxEnemy:'救出の手順 '+b.turn+' / '+b.phases.length));for(let i=0;i<actions.length;i++)setDisabled(i,true)}
function resolveIncoming(){
 if(!b||b.done)return;const action=b.selected,type=canon(action),q=action?(b.selectedAt-b.at)/b.duration:-1,late=q>=b.windowStart&&q<1,raw= Math.round((b.major?b.spec.dmg*b.pattern[3]*(b.enraged?1.12:1):26+chapter*3)*(b.slow?.74:1));
 b.enemyAttacks++;b.attempts++;b.damage=0;b.enemyDamage=b.pendingAttack||0;b.pendingAttack=0;const heal=b.pendingHeal||0;b.pendingHeal=0;let good=false,words='',fxType='enemy',reaction='hit',progressed=false;
 if(b.major){
   const expected=b.pattern[2];
   if(action===battleActions.dodge&&late&&expected==='dodge'){good=true;b.perfect=true;b.exposure=true;reaction='dodge';fxType='dodge';addEnergy(expected==='dodge'?2:1);hurtEnemy(19+Math.floor(b.power*.62));words='見切った！ 回避して呪具に反撃！';}
   else if(action===battleActions.dodge&&late){b.exposure=false;b.damage=Math.round(raw*.65);words='範囲攻撃だ！ 次は防御で受け止めよう。';}
   else if(action===battleActions.guard){good=true;b.exposure=expected==='guard'&&late;reaction='guard';fxType='guard';const reflect=expected==='guard'&&late&&/星返し/.test(b.pattern[4]);if(reflect){b.perfect=true;b.reflects++;addEnergy(2);hurtEnemy(33+b.power);reaction='reflect';words='星返し！ 流星をはね返した！';}else{b.damage=Math.max(1,Math.round(raw*(late&&expected==='guard'?.19:expected==='dodge'?.44:.37)));addEnergy(late&&expected==='guard'?2:1);words=late&&expected==='guard'?'防御成功！ 呪具の守りが崩れた！':'ガード！ ダメージを抑えた。';}}
   else{b.exposure=false;b.damage=raw;words=action===battleActions.dodge?'回避が早すぎた！ 合図を見て次を狙おう。':action===battleActions.attack?'呪具が反撃した！ 防御・回避を使おう。':'敵の攻撃が当たった！';}
   b.turn++;
 }else{
   const p=shortPhase(),support=b.needsSupport,ok=action===b.expected&&(b.windowStart===0||late);
   if(ok){
     good=true;b.perfect=late;b.exposure=true;reaction=type==='dodge'?'dodge':type==='guard'?'guard':'hit';fxType=type;
     if(support){addEnergy(2);words='仲間の力をためた！ 連携 '+b.energy+' / 3';}
     else{if(shortIsCombo(p))b.energy=0;else if(b.combo)addEnergy(2);b.turn++;b.enemy=Math.max(0,b.phases.length-b.turn);progressed=true;words=p.success||p.result|| (type==='dodge'?'回避成功！ 次の黒い魔力が見えた！':type==='guard'?'守った！ 仲間が動ける！':s.id==='8-08'?'みんなの力がつながった！':/^8-0[23]$/.test(s.id)?'連携成功！ 次の手順へ！':'呪いをひとつ外した！');}
   }else{b.damage=type==='guard'&&action?Math.round(raw*.3):raw;if(!action)words='黒い魔力が攻めてきた！ 次の予兆を見よう。';else if(action===b.expected)words='合図がまだだよ！ 次の金色の合図を待とう。';else words='黒い魔力に押された。次は '+b.expected+'！';b.mistakes++;}
 }
 if(b.damage){b.hp=Math.max(0,b.hp-b.damage);sfx('hit');}else sfx(good&&fxType==='dodge'?'dodge':good?'magic':'wind');
 b.cue=words;fx={type:fxType,at:t,correct:good,duration:1.12,incoming:true,reaction,heal,actionName:good&&b.major&&reaction==='reflect'?'会長の星返し':good&&!b.major&&progressed&&type==='ally'?action:''};
 const next=b.major?'opening':'windup';battleImpact(next,1.12,words);
}
function battleOpening(){b.stage='opening';b.at=t;b.duration=b.slow?3.9:3;b.locked=false;b.selected='';b.damage=0;b.enemyDamage=0;b.expected=b.energy>=3&&b.exposure?battleActions.ally:battleActions.attack;fx=null;battlePanel()}
function battleTick(){if(!b||b.done||kind!=='battle')return;const elapsed=t-b.at;
 if(b.stage==='windup'){
   if(elapsed>=b.duration){resolveIncoming();return}
   if(!b.locked&&!b.cool&&battleReady()&&b.windowStart>0){b.cool=true;sfx('splash');}
 }else if(b.stage==='opening'){
   if(elapsed>=b.duration){battleWindup();return}
 }else if(b.stage==='impact'&&elapsed>=b.duration){resolved()}
}
function resolved(){anim=null;if(!b)return;b.locked=false;if(b.hp<=0){kind='retry';setHead();buttons('ミナモ','大丈夫。一緒にもう一度やろう！ 防御や回避の合図を見てね。',[['再挑戦',()=>startBattle(ev),'hot'],['ゆっくり再挑戦',()=>{growth.slow=true;checkpoint();startBattle(ev)},'alt']],'戦闘の最初から、体力が回復します。ゆっくりモードでは相手の攻撃が遅く、弱くなります。');return}
 if(b.enemy<=0)return winBattle();if(b.major&&b.after==='opening')return battleOpening();battleWindup()}
function winBattle(){b.done=true;b.stage='victory';kind='victory';setHead();growth.lateRewards||=[];const id=s.id+':'+ei;if(!growth.lateRewards.includes(id)){growth.lateRewards.push(id);growth.level=(growth.level||5)+1;growth.evades=(growth.evades||0)+b.reflects;checkpoint()}sfx('magic');fx={type:'win',at:t,correct:true,duration:1};buttons('勝利！',ev.success||'仲間の力がつながり、黒い魔力を払った！',[['続ける',advanceEvent,'hot']],'Lv.'+growth.level+'　｜　経験と成長が次の戦闘に反映されます。');}
function cover(im,dx=0,dy=0,zoom=1){if(!ready(im))return false;const cut=im._lateCut,w=cut!=null?im.width/2:im.width,h=cut!=null?im.height/2:im.height,sx=cut!=null?(cut%2)*w:0,sy=cut!=null?Math.floor(cut/2)*h:0;drawFill(g,im,sx,sy,w,h,dx+W*(1-zoom)/2,dy+H*(1-zoom)/2,W*zoom,H*zoom);
 const clocks={'8-02':[499,104,13,'#f6d78d'],'8-04-real':[261,59,8.8,'#e2e5dc'],'8-04-before':[245,60,8.7,'#e2e5dc'],'9-03-landed':[317,121,8.7,'#e2e5dc']};const face=clocks[im._lateKey];
 if(face){const [cx,cy,r,col]=face;g.save();g.translate(dx+W*(1-zoom)/2+cx*W*zoom/640,dy+H*(1-zoom)/2+cy*H*zoom/360);g.scale(W*zoom/640,H*zoom/360);g.fillStyle=col;g.beginPath();g.arc(0,0,r,0,TAU);g.fill();g.strokeStyle='#4c4137';g.lineWidth=.7;for(let j=0;j<12;j++){const a=j*TAU/12;g.beginPath();g.moveTo(Math.sin(a)*r*.74,-Math.cos(a)*r*.74);g.lineTo(Math.sin(a)*r*.9,-Math.cos(a)*r*.9);g.stroke()}for(const [a,len,weight] of [[(5+17/60)*TAU/12,.56,1.25],[17*TAU/60,.83,.85]]){g.lineWidth=weight;g.beginPath();g.moveTo(0,0);g.lineTo(Math.sin(a)*r*len,-Math.cos(a)*r*len);g.stroke()}g.restore()}return true}
function shade(a){g.fillStyle='rgba(4,20,38,'+a+')';g.fillRect(0,0,W,H)}
function particle(x,y,p,color){g.save();g.globalCompositeOperation='screen';for(let i=0;i<22;i++){const a=i*TAU/22,rr=60+p*260;const u=x+Math.cos(a)*rr,v=y+Math.sin(a)*rr;g.globalAlpha=(1-p)*.75;glow(u,v,22,color);g.fillStyle=color;g.beginPath();g.arc(u,v,4+5*(1-p),0,TAU);g.fill()}g.restore()}
function aura(x,y,r,color){g.save();g.globalCompositeOperation='screen';glow(x,y,r,color);g.restore()}
const battleTargets={'5-02':[790,195],'5-03':[1530,205],'5-05':[1500,205],'5-06':[1380,230],'5-07':[1510,390],'5-08':[1400,220],'6-03':[1090,315],'6-07':[1250,230],'7-06':[860,300],'8-02':[840,365],'8-03':[840,410],'8-05':[1280,415],'8-06':[1250,395],'8-08':[842,670]};
function darkBolt(x,y,r=42,angle=0,color='#d497ff'){
 g.save();g.translate(x,y);g.rotate(angle);g.globalCompositeOperation='screen';aura(0,0,r*2,color);g.fillStyle='#422051';g.strokeStyle=color;g.lineWidth=5;g.beginPath();g.moveTo(0,-r);g.lineTo(r*.68,-r*.25);g.lineTo(r*.43,r*.55);g.lineTo(0,r);g.lineTo(-r*.63,r*.3);g.lineTo(-r*.38,-r*.55);g.closePath();g.fill();g.stroke();g.strokeStyle='#fae6ff';g.lineWidth=2;g.beginPath();g.moveTo(0,-r*.75);g.lineTo(0,r*.68);g.stroke();g.restore();
}
function attackTrail(x0,y0,x1,y1,p,col,style='orb'){
 const q=clamp(p,0,1),x=x0+(x1-x0)*q,y=y0+(y1-y0)*q-70*Math.sin(Math.PI*q);
 g.save();g.globalCompositeOperation='screen';g.strokeStyle=col;g.lineCap='round';g.lineWidth=style==='chain'?20:9;g.globalAlpha=.8;
 g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo((x0+x)/2,(y0+y)/2-100,x,y);g.stroke();g.lineWidth=3;g.strokeStyle='#fff1ff';g.stroke();
 const dx=x-x0,dy=y-y0;if(style==='chain'){g.strokeStyle=col;g.lineWidth=8;for(let i=0;i<5;i++){const k=(i+1)/6;g.beginPath();g.ellipse(x0+dx*k,y0+dy*k,37,16,Math.atan2(dy,dx),0,TAU);g.stroke()}}
 darkBolt(x,y,style==='chain'?25:35,Math.atan2(dy,dx)-Math.PI/2,col);g.restore();
}
function curseCloud59(x,y,ratio,major,age=0){
 const radius=major?120:77;
 g.save();g.globalCompositeOperation='source-over';
 for(let i=0;i<9;i++){const a=i*TAU/9+(reduced?0:age*.42),r=radius*(.64+.40*Math.sin(i*2.3)),xx=x+Math.cos(a)*r,yy=y+Math.sin(a)*r*.75;
  const d=radius*(.46+.15*Math.sin(i+age*(reduced?0:1.3)));g.globalAlpha=(.12+.19*ratio);
  glow(xx,yy,d,'#1d0e31');g.globalAlpha=.10+.14*ratio;glow(xx+9,yy-9,d*.8,'#8e47b5');
 }
 g.restore()
}
// Airborne visual layers. Reuse each scene's original island artwork, never
// move a painted island or replace it with a different map during the battle.
// The far mist moves slowly in open sky; near wisps move faster over the edges.
// The layers and actor offsets are read-only views of existing battle state.
const skyBattles=new Set(['5-07','5-08','7-06','8-02','8-03','8-05','8-06','8-08']);
const skyCinemaModes=new Set(['dragon','ship','five','anchor']);
let mistTexture59=null;
function mistSprite59(){
 if(mistTexture59)return mistTexture59;
 const c=document.createElement('canvas');c.width=384;c.height=128;
 const d=c.getContext('2d');
 for(let i=0;i<13;i++){
   const x=42+i*25,y=65+Math.sin(i*1.9)*15,r=25+13*Math.sin(i*1.1+1);
   const grad=d.createRadialGradient(x,y-r*.19,0,x,y,r);
   grad.addColorStop(0,'rgba(245,249,255,.75)');grad.addColorStop(.45,'rgba(218,235,255,.42)');grad.addColorStop(1,'rgba(175,201,248,0)');
   d.fillStyle=grad;d.fillRect(x-r,y-r,r*2,r*2);
 }
 return mistTexture59=c;
}
function skyLayers59(id,near=false,energy=0){
 if(reduced)return;
 const cloud=mistSprite59(),speed=near?72:19,scale=near?1.8:1.15;
 const wh=near?[[390,98],[510,120],[420,107]]:[[340,83],[265,63],[365,81]];
 // Keep the moving mist away from the characters and the HUD's top and bottom bars.
 const skyY=id==='5-07'?[550,475,594]:id==='5-08'?[220,158,198]:
   id==='7-06'?[348,394,413]:id==='8-08'?[690,550,760]:
   id==='8-02'||id==='8-03'?[238,235,202]:[194,234,209];
 g.save();
 if(near){
   // Only the side edges: this is a foreground layer, not a veil over the action.
   g.beginPath();g.rect(0,155,248,626);g.rect(W-218,155,218,626);g.clip();
 }else if(id==='5-07'){
   // The open sky between the main island and dragon, above the stone terrace.
   g.beginPath();g.rect(0,360,1040,245);g.clip();
 }else if(id==='7-06'){
   g.beginPath();g.rect(220,155,410,430);g.clip();
 }else if(id==='8-08'){
   g.beginPath();g.rect(0,385,W,410);g.clip();
 }else{
   g.beginPath();g.rect(0,150,W,160);g.clip();
 }
 for(let i=0;i<3;i++){
   const [w,h]=wh[i],span=W+w*scale;
   const x=((t*(speed+i*4)+i*span/3+120)%span+span)%span-w*scale;
   const y=near?320+i*167+Math.sin(t*.7+i)*24:skyY[i]+Math.sin(t*.42+i)*14;
   g.globalAlpha=(near?.27:.30)*(1+energy*.22);
   g.drawImage(cloud,x,y,w*scale,h*scale);
 }
 g.restore();
}
function skyWake59(x,y,phase,dir=1,color='#a7e9ff',strength=1){
 if(reduced)return;
 const q=clamp(phase,0,1),fade=Math.sin(Math.PI*q)*strength;if(fade<=0)return;
 g.save();g.globalCompositeOperation='screen';g.translate(x,y);g.scale(dir,1);
 // Three tapered wake ribbons, with a broad translucent body and trailing motes.
 for(let i=0;i<3;i++){const h=26+i*23,span=230+i*49+q*145;
  g.fillStyle=color;g.globalAlpha=fade*(.24-i*.045);
  g.beginPath();g.moveTo(-25,-h);g.bezierCurveTo(-span*.20,-h-24,-span*.55,-h+16,-span,-h+54);
  g.bezierCurveTo(-span*.48,-h+1,-span*.22,-h-17,-25,-h+5);g.closePath();g.fill();
 }
 for(let i=0;i<13;i++){let k=(q+i*.071)%1;g.globalAlpha=fade*(1-k)*.64;g.fillStyle=color;g.beginPath();g.ellipse(-25-k*310,-16+Math.sin(i*2.4)*55+k*48,2+5*(1-k),1.7+2*(1-k),-.2,0,TAU);g.fill()}
 g.restore()
}
function skyImpact59(ex,ey,px,py,p){
 if(reduced||!fx||fx.preparing)return;
 const q=clamp(p,0,1),at=fx.incoming?.56:.60,hit=clamp((q-at)/(.99-at),0,1);
 // Material effects follow the existing attack pattern, not a new damage roll.
 if(fx.incoming&&q<.66){
  const type=b.pattern?.[0]||'',ice=/氷|破片/.test(type),chain=/鎖/.test(type),fire=/火花/.test(type),col=ice?'#b8e8ff':fire?'#ffd094':'#d9adff';
  const progress=clamp(q/.62,0,1),endX=s.id==='5-07'&&fx.reaction==='dodge'?380:px,endY=s.id==='5-07'&&fx.reaction==='dodge'?700:py;
  g.save();g.globalCompositeOperation='screen';
  for(let i=0;i<(chain?5:9);i++){
   const u=clamp(progress-i*.045,0,1),x=ex+(endX-ex)*u+Math.sin(i*1.7)*38*u,y=ey+(endY-ey)*u-Math.sin(Math.PI*u)*103+Math.cos(i*2.2)*61*u;
   if(u<=0||u>=1)continue;
   g.globalAlpha=.70*Math.sin(u*Math.PI);g.fillStyle=col;g.translate(x,y);g.rotate(i*.85+u*3);
   g.beginPath();g.moveTo(0,-12);g.lineTo(ice?10:5,0);g.lineTo(0,20);g.lineTo(-6,0);g.closePath();g.fill();g.rotate(-i*.85-u*3);g.translate(-x,-y);
  }g.restore();
 }
 if(hit<=0||q>=1)return;
 let x=fx.incoming?px:ex,y=fx.incoming?py:ey,col=fx.incoming?'#e7c5ff':'#b4f5ff';
 if(fx.incoming&&fx.reaction==='dodge'){if(s.id==='5-07'){x=380;y=700}col='#d9eeff'}
 if(fx.incoming&&(fx.reaction==='guard'||fx.reaction==='reflect'))col='#a3edff';
 if(!fx.incoming&&fx.type==='ally')col='#ffe6a0';
 if(!fx.incoming&&!['attack','ally'].includes(fx.type))return;
 // Impact ring + scattering luminous shards at the true impact point.
 const strength=fx.incoming&&fx.reaction==='dodge'?.4:.85;
 g.save();g.globalCompositeOperation='screen';g.globalAlpha=(1-hit)*strength*.6;
 glow(x,y,95+hit*70,col);g.restore();
 fxRing(x,y,38+hit*195,23+hit*113,col,strength*(1-hit),7);
 for(let i=0;i<12;i++){const a=i*TAU/12+.21,rad=22+hit*(92+(i%4)*32),u=x+Math.cos(a)*rad,v=y+Math.sin(a)*rad*.72;
  g.save();g.globalCompositeOperation='screen';g.translate(u,v);g.rotate(a);g.globalAlpha=(1-hit)*strength;g.fillStyle=col;
  g.beginPath();g.moveTo(-7,0);g.lineTo(8+hit*13,-2);g.lineTo(17,0);g.lineTo(0,5);g.closePath();g.fill();g.restore();
 }
}
function claspCount(){return b?Math.ceil(3*b.enemy/b.maxEnemy):3}
function renderBattle(){
 const time=fx?t-fx.at:99,p=Math.min(1,time/(fx?.duration||1.12)),showFx=!!fx&&p<1,action=fx?.type,attack=action==='attack'||action==='ally',dodge=action==='dodge';
 const [ex,ey]=battleTargets[s.id]||[1260,420];
 const sky=skyBattles.has(s.id),dragon=s.id==='5-07';
 const rescuePos={'5-02':[165,928],'5-03':[162,928],'5-05':[780,928],'5-06':[830,928],'5-08':[325,928],'6-03':[235,928],'8-02':[420,928],'8-03':[835,928],'8-08':[350,928]};
 let [xx,yy]=b.major?[380,865]:(rescuePos[s.id]||[220,928]);const ease=Math.sin(Math.PI*p);
 if(!b.major&&showFx&&!fx.preparing){if(attack&&!fx.incoming)xx+=ease*95;else if(dodge||fx.reaction==='dodge')xx-=ease*55;if(fx.incoming&&fx.reaction==='hit')xx-=ease*26;}
 if(b.major&&showFx&&attack&&!fx.preparing&&!fx.incoming)xx+=ease*180;
 if(b.major&&showFx&&dodge)xx-=ease*78;
 // The terrace is real: jump only for the action and land on the same footing.
 if(dragon&&!reduced&&showFx&&!fx.preparing){
   if(attack&&!fx.incoming){xx+=ease*80;yy-=ease*118;skyWake59(xx-28,yy-30,p,1)}
   else if(fx.reaction==='dodge'){xx-=ease*40;yy-=ease*128;skyWake59(xx+28,yy-30,p,-1,'#d6f4ff')}
   else if(fx.incoming&&b.damage&&fx.reaction==='hit'){const kick=Math.max(0,1-Math.abs(p-.65)/.30);xx-=kick*33;yy-=kick*22}
 }
 const targetPlayerX=xx,targetPlayerY=b.major?yy-165:yy-100;
 // Actor is separate from painted allies. In short rescues, don't obscure the scene illustration.
 if(b.major&&ready(ch2Blade)){g.save();g.fillStyle='#07122288';g.beginPath();g.ellipse(xx,dragon?858:yy-7,dragon?89-Math.max(0,865-yy)*.26:89,17,0,0,TAU);g.fill();ch2Hero(xx,yy,320,showFx&&attack?1:0);g.restore();}
 else if(!b.major&&ready(ch2Blade)){g.save();g.fillStyle='#07122276';g.beginPath();g.ellipse(xx,yy-5,53,10,0,0,TAU);g.fill();ch2Hero(xx,yy,205,showFx&&attack&&!fx.incoming?1:0);g.restore()}
 g.save();
 // The cursor explicitly identifies the black magic, not any nearby ally or rescued creature.
 if(!b.done){const pulse=reduced?1:.88+.12*Math.sin(t*5);if(b.enemy>0)curseCloud59(ex,ey,clamp(b.enemy/b.maxEnemy,0,1),b.major,t);g.globalCompositeOperation='screen';aura(ex,ey,70*pulse,'#d077ff');darkBolt(ex,ey,28*pulse,0);g.strokeStyle='#f6bbff';g.lineWidth=6;g.beginPath();g.arc(ex,ey,64*pulse,0,TAU);g.stroke();g.globalCompositeOperation='source-over';box(ex-75,ey+70,150,41,'#331a49ea',13,'#e8b4ff');battleText('黒い魔力',ex,ey+98,23,'#ffe3ff');}
 if(b.stage==='windup'&&!b.done){
   const progress=clamp((t-b.at)/b.duration,0,1),gold=battleReady()&&b.windowStart>0,col=gold?'#ffe69a':'#d9a6ff';const r=Math.max(52,115-progress*63);
   g.strokeStyle=col;g.lineWidth=7;g.beginPath();g.arc(ex,ey,r,-Math.PI/2,-Math.PI/2+TAU*progress);g.stroke();
   g.globalAlpha=.48+progress*.4;aura(ex,ey,92+progress*55,col);g.globalAlpha=1;
   if(!reduced){for(let i=0;i<3;i++){const a=t*1.8+i*TAU/3;darkBolt(ex+Math.cos(a)*r,ey+Math.sin(a)*r,16,a,col)}}
   if(b.selected&&canon(b.selected)==='guard'){g.strokeStyle='#8be7ff';g.lineWidth=6;g.beginPath();g.ellipse(targetPlayerX,targetPlayerY,b.major?104:66,b.major?145:50,0,0,TAU);g.stroke();}
 }
 if(showFx&&!fx.preparing){
   const col=action==='guard'?'#71e6ff':action==='dodge'?'#d9fcfe':action==='heal'?'#b7ff99':action==='ally'?'#ffec80':'#79faff';
   if(fx.incoming){
     const q=Math.min(1,p*1.65),chain=/鎖|突進/.test(b.pattern?.[0]||'');
     if(fx.reaction==='reflect'&&p>.56){attackTrail(targetPlayerX,targetPlayerY,ex,ey,clamp((p-.56)*3,0,1),'#ffe592',chain?'chain':'orb');}
     else attackTrail(ex,ey,dragon&&fx.reaction==='dodge'?380:targetPlayerX,dragon&&fx.reaction==='dodge'?700:targetPlayerY,q,'#ed9cff',chain?'chain':'orb');
     if(p>.40&&fx.reaction==='guard'||p>.40&&fx.reaction==='reflect'){g.globalCompositeOperation='screen';aura(targetPlayerX,targetPlayerY,b.major?145:85,'#8be9ff');g.strokeStyle='#dffaff';g.lineWidth=9;g.beginPath();g.ellipse(targetPlayerX,targetPlayerY,b.major?120:72,b.major?155:62,0,0,TAU);g.stroke();g.globalCompositeOperation='source-over'}
     if(fx.reaction==='dodge'&&p>.48){aura(targetPlayerX-70,targetPlayerY,77,'#cfffed');attackTrail(targetPlayerX-70,targetPlayerY,ex,ey,clamp((p-.48)*2,0,1),'#7de9ff')}
     if(b.damage&&p>.48)particle(targetPlayerX,targetPlayerY,clamp((p-.48)*2,0,1),'#ffceaa');
     // Short rescues: show ally action and magical seal dissolving rather than a strike on the ally.
     if(!b.major&&fx.correct&&(action==='attack'||action==='ally')&&p>.30){g.save();g.globalAlpha=Math.sin(p*Math.PI);attackTrail(targetPlayerX,targetPlayerY,ex,ey,Math.min(1,p*1.5),col);particle(ex,ey,p,col);g.restore()}
   }else if(attack){
   const q=clamp(p*1.5,0,1);
   attackTrail(targetPlayerX,targetPlayerY,ex,ey,q,col);
   if(!reduced&&action==='attack'){
     const sx=targetPlayerX+(ex-targetPlayerX)*q,sy=targetPlayerY+(ey-targetPlayerY)*q-70*Math.sin(Math.PI*q);
     cinemaSlice(sx,sy,p,col,-.65,b.major?190:135);
   }
   if(p>.32){particle(ex,ey,p,col);if(!reduced)fxRing(ex,ey,30+q*120,24+q*70,col,.7*(1-p),7)}
   if(action==='ally'){aura(ex,ey,150+p*100,col);for(let i=0;i<5;i++){let a=i*TAU/5;attackTrail(ex+Math.cos(a)*350,ey+Math.sin(a)*250,ex,ey,Math.min(1,p*1.3),['#ffb57c','#6de0ff','#d6a7ff','#ffe589','#7cffe5'][i])}}}
   if(action==='heal'||fx.heal){aura(targetPlayerX,targetPlayerY,95,'#9cffa9');particle(targetPlayerX,targetPlayerY,p,'#b5ffd4')}
 }
 g.restore();
 if(sky){
   if(showFx&&!fx.preparing)skyImpact59(ex,ey,targetPlayerX,targetPlayerY,p);
   skyLayers59(s.id,true,showFx?ease:0);
 }
 // HUD has permanently dedicated number positions; negative values cannot appear on character heads.
 box(40,34,620,112,'#061d31ee',18,'#d4c698');box(1012,34,620,112,'#061d31ee',18,'#d4c698');
 battleText(name+'  Lv.'+(growth.level||1)+'　'+b.hp+' / '+b.max,350,80,29,'#e6f9ec');
 const label=ev?.target||'黒い魔力';
 const tower=/^8-0[23]$/.test(s.id);const remaining=s.id==='8-02'?Math.min(2,b.enemy):b.enemy===0?0:2;
 battleText(b.major?label+'　'+b.enemy+' / '+b.maxEnemy:tower?'連携手順　残り '+b.enemy+' / '+b.maxEnemy:label+'　残り '+b.enemy+' / '+b.maxEnemy,1322,80,29,'#ffdecf');
 if(tower||s.id==='8-06'){const n=tower?remaining:claspCount(),max=tower?2:3;box(1012,221,620,52,'#102a40e9',12,'#e6d4aa');battleText((tower?'鎖':'留め具')+'　残り '+n+' / '+max,1322,257,29,'#ffe4a8');}
 gauge(80,104,540,b.hp/b.max,'#64e5ac');gauge(1052,104,540,b.enemy/b.maxEnemy,'#f58ba7');
 if(showFx&&b.enemyDamage>0){box(1090,152,464,52,'#301d44eb',14,'#e9bf86');battleText('呪具へのダメージ  −'+b.enemyDamage,1322,186,29,'#ffeaa7');}
 if(showFx&&b.damage>0){box(108,152,484,52,'#411d3ae8',14,'#ffadb0');battleText(name+' のダメージ  −'+b.damage,350,186,29,'#ffb5ac');}
 if(showFx&&fx.heal){box(108,152,484,52,'#164b43e8',14,'#b0ffd0');battleText('回復  ＋'+fx.heal,350,186,29,'#ccffd9');}
 if(!b.done){
   const q=clamp((t-b.at)/b.duration,0,1),gold=b.stage==='windup'&&battleReady()&&b.windowStart>0;
   if(b.stage==='windup'){
     box(670,34,332,112,'#071c31f0',16,gold?'#ffe29b':b.enraged?'#ff967d':'#c9a5ed');
     const txt=b.selected?'構えた！':gold?'今だ！':b.major?(b.enraged?'加速！ ':'予兆　')+b.pattern[0]:b.windowStart>0?'合図を待って！':'今のうちに行動！';
     battleText(txt,836,80,27,gold?'#ffe99d':'#e3edff');gauge(697,104,278,1-q,gold?'#ffe182':b.enraged?'#ff967d':'#b19de9');
     if(b.windowStart>0){const gx=697+278*(1-b.windowStart);g.fillStyle='#f8de80';g.fillRect(gx-3,101,5,26);}
   }else if(b.stage==='opening'){
     box(670,34,332,112,'#071c31f0',16,b.exposure?'#8bffd7':'#b9a6ea');battleText(b.exposure?'反撃のチャンス！':'呪具の守りが堅い',836,80,28,b.exposure?'#b9ffe0':'#eadcff');gauge(697,104,278,1-q,'#76e6ce');
   }else if(b.stage==='impact'&&showFx){const txt=fx.reaction==='reflect'?'星返し！':fx.reaction==='dodge'?'見切った！':fx.reaction==='guard'?'ガード！':fx.incoming&&b.damage?'敵の反撃！':fx.actionName||'';if(txt){box(670,34,332,112,'#112231eb',16,'#c4e6ed');battleText(txt,836,96,32,'#fff5c5')}}
 }
 if(b.major||b.combo){box(580,802,512,98,'#071a30e8',16,'#b8cde0');battleText(b.done?'魔力を解放！':'連携　'+b.energy+' / 3'+(b.energy===3?(b.major&&(b.stage!=='opening'||!b.exposure)?'　反撃を待とう':'　発動可能'):' '),836,840,31,b.energy===3?'#ffed8a':'#dee6eb');for(let i=0;i<3;i++){g.fillStyle=i<b.energy?'#f7dc73':'#345469';g.beginPath();g.arc(766+i*70,870,14,0,TAU);g.fill()}}
 if(showFx&&fx.actionName&&action==='ally'){box(488,290,696,99,'#12243bea',18,'#ffe79a');battleText(fx.actionName+'！',836,352,49,'#fcf4a1')}
 if(b.done){if(!reduced&&showFx&&action==='win'){fxMotes(ex,ey,p,'#b9f9ff',24,220,'rise');fxRing(ex,ey,40+p*220,30+p*120,'#e5ffde',.8*(1-p),8)}shade(.13);battleText('CLEAR！',836,310,90,'#fff1a5');}
}
// Hand-directed shot and motion cues. Every cinema in the fixed scenario has a
// separate recipe: image changes are actual keyframes, never generic filler.
const cinemaShots={
 '5-02|炎の第二覚醒':{frames:[[0,'5-02'],[.64,'5-02-after']],mode:'fire',from:[1200,690],to:[790,195],after:[420,690],col:'#ff9250',focus:[900,480]},
 '5-03|氷の第二覚醒':{frames:[[0,'5-03'],[.62,'5-03-after']],mode:'ice',from:[360,560],to:[1530,205],after:[1130,830],col:'#9eeeff',focus:[970,470]},
 '5-04|漆黒の第二覚醒':{frames:[[0,'5-04'],[.68,'5-04-after']],mode:'dark',from:[590,650],to:[1375,230],col:'#caa4ff',focus:[1020,480]},
 '5-05|雷の第二覚醒':{frames:[[0,'5-05'],[.62,'5-05-after']],mode:'thunder',from:[760,210],to:[1500,205],col:'#ffe782',focus:[1040,330]},
 '5-06|風の第二覚醒':{frames:[[0,'5-06-before'],[.64,'5-06-after']],mode:'wind',from:[580,510],to:[1380,230],after:[1250,580],col:'#a1ffd0',focus:[1150,470]},
 '5-06|竜の影':{frames:[[0,'5-08-reunion'],[.44,'5-07']],mode:'dragon',col:'#ceeeff',focus:[1240,240]},
 '5-08|五星天翔':{frames:[[0,'5-08-before'],[.35,'5-08'],[.83,'5-08-reunion']],mode:'five',from:[836,690],to:[900,175],col:'#ffe899',focus:[880,310]},
 '5-08|再会の写真':{frames:[[0,'5-08-reunion']],mode:'photo',focus:[836,440]},
 '5-09|城の声':{frames:[[0,'5-09-star'],[.52,'5-09-castle']],mode:'voice',from:[980,740],to:[1050,640],col:'#ffe79a',focus:[1060,570]},
 '6-01|森への道':{frames:[[0,'6-01']],mode:'path',from:[420,540],to:[1040,300],col:'#ffe594',focus:[1000,400]},
 '6-03|水鏡の変身':{frames:[[0,'6-03-hide'],[.52,'6-03-found']],mode:'waterChange',from:[1370,690],to:[845,720],col:'#a4f4ff',focus:[925,550]},
 '6-03|水の灯':{frames:[[0,'6-03-log'],[.58,'6-03-returned']],mode:'path',from:[830,710],to:[1220,340],col:'#ffdc75',focus:[1040,520]},
 '6-04|根の灯':{frames:[[0,'6-04']],mode:'lantern',from:[1500,800],to:[1470,280],col:'#ffdb81',focus:[1400,380]},
 '6-05|記憶の断片':{frames:[[0,'6-05'],[.46,'6-05-memory']],mode:'memory',col:'#ffdcad',focus:[900,400]},
 '6-06|星の航路':{frames:[[0,'6-06-forest'],[.38,'6-06-memory'],[.77,'6-06-forest']],mode:'path',from:[560,625],to:[1090,560],col:'#ffe58d',focus:[1080,460]},
 '6-07|水鏡双星':{frames:[[0,'6-07-forest'],[.67,'6-07-after']],mode:'double',from:[640,760],to:[1250,230],col:'#a1f1ff',focus:[1170,440]},
 '6-08|237／237':{frames:[[0,'6-08']],mode:'roll',from:[770,740],to:[1020,670],col:'#ffdc86',focus:[800,645]},
 '6-09|天の舟':{frames:[[0,'6-09-board'],[.70,'6-09']],mode:'ship',col:'#ffecbc',focus:[1000,480]},
 '7-01|青い石の秘密':{frames:[[0,'7-01']],mode:'stone',from:[1090,530],to:[1090,530],col:'#9deaff',focus:[1060,530]},
 '7-03|百年前':{frames:[[0,'7-03']],mode:'memory',col:'#ffdfac',focus:[820,470]},
 '7-03|消えた名':{frames:[[0,'7-03'],[.58,'7-03-shadow']],mode:'lost',from:[850,600],to:[580,480],col:'#caa7ff',focus:[690,470]},
 '7-03|百年':{frames:[[0,'7-03-shadow'],[.58,'7-03-sad']],mode:'years',col:'#ffd5a0',focus:[640,540]},
 '7-04|ワタル':{frames:[[0,'7-04-name'],[.48,'7-04-restore']],mode:'restore',from:[1070,510],to:[610,440],col:'#ffe9a0',focus:[660,450]},
 '7-05|名前の光':{frames:[[0,'7-05']],mode:'portal',from:[640,690],to:[1030,470],col:'#a7eaff',focus:[1080,490]},
 '7-06|第三の錠':{frames:[[0,'7-06'],[.57,'7-06-fallen']],mode:'fall',from:[860,300],to:[650,810],col:'#e9b5ff',focus:[870,380]},
 '7-06|命の水鏡':{frames:[[0,'7-06-fallen'],[.56,'7-06-recover']],mode:'healing',from:[740,590],to:[840,780],col:'#adfff4',focus:[880,580]},
 '7-06|帰ってきた心':{frames:[[0,'7-06-released'],[.40,'7-06-embrace']],mode:'embrace',from:[550,480],to:[930,540],col:'#ffe8bc',focus:[820,460]},
 '7-07|百年ぶりの抱っこ':{frames:[[0,'7-07']],mode:'embrace',from:[1010,315],to:[800,410],col:'#fff0c1',focus:[860,380]},
 '8-01|四隊出撃':{frames:[[0,'8-01']],mode:'four',from:[836,690],to:[836,335],col:'#ffe997',focus:[836,340]},
 '8-04|現実の御蔵からの援軍':{frames:[[0,'8-04-before'],[.30,'8-04-real'],[.68,'8-04']],mode:'aid',from:[835,800],to:[850,445],col:'#ffe298',focus:[860,510]},
 '8-06|生命の雨':{frames:[[0,'8-06-lock3']],mode:'rain',from:[850,260],to:[945,740],col:'#b4f7e4',focus:[980,460]},
 '8-06|胸が開く':{frames:[[0,'8-06-open']],mode:'chest',from:[1190,500],to:[1190,500],col:'#ffe392',focus:[1190,500]},
 '8-07|金色のカエル':{frames:[[0,'8-07']],mode:'starFrog',from:[1070,370],to:[1050,735],col:'#ffe28b',focus:[1060,520]},
 '8-08|御蔵・天つなぎ':{frames:[[0,'8-08-before'],[.45,'8-08'],[.77,'8-09']],mode:'anchor',from:[820,670],to:[815,585],col:'#ffe691',focus:[830,510]},
 '9-03|御蔵、着地':{frames:[[0,'9-03-landed']],mode:'landing',from:[840,725],to:[840,725],col:'#ffe7a5',focus:[840,590]},
 '9-05|時計が動く':{frames:[[0,'9-05-lit']],mode:'clock',focus:[1000,450]},
 '9-06|二つの青い石':{frames:[[0,'9-06-stone'],[.68,'9-06-after']],mode:'stone',from:[850,630],to:[1250,650],col:'#b6edff',focus:[1070,630]},
 '9-06|次の百年':{frames:[[0,'9-06-after']],mode:'inherit',from:[1050,490],to:[1170,730],col:'#b6edff',focus:[970,490]},
 '9-07|夏祭りの全員写真':{frames:[[0,'9-07'],[.75,'9-07-photo']],mode:'photo',focus:[836,440]},
 '9-08|冒険の結び':{frames:[[0,'9-08']],mode:'ending',from:[1050,820],to:[820,820],col:'#a8eaff',focus:[1020,630]},
 '9-09|思い出と季節の移行':{frames:[[0,'9-09']],mode:'recap',focus:[836,450]},
 '9-10|餅つき':{frames:[[0,'9-10-yakushi'],[.42,'9-10-yakushi-strike']],mode:'mochi',focus:[1100,570]},
 '9-10|新春の全員写真':{frames:[[0,'9-10-yakushi'],[.75,'9-10-photo']],mode:'photo',focus:[836,440]},
 '9-10|完':{frames:[[0,'9-10-photo']],mode:'end',focus:[836,470]}
};
const cinemaSpec=(q=s,e=ev)=>cinemaShots[q?.id+'|'+e?.title];
const unit=v=>Math.max(0,Math.min(1,v)),ease01=v=>{v=unit(v);return v*v*(3-2*v)};
const segment=(p,a,z)=>unit((p-a)/(z-a));
function warmCinema(q){for(const e of q?.events||[]){const v=cinemaSpec(q,e);if(v)for(const [,k] of v.frames)img(artFor(k),k)}}
function dressedFrame(key,zoom=1,focus=[836,470]){
 const dx=clamp((W/2-focus[0])*(zoom-1)*1.35,-W*(zoom-1)/2,W*(zoom-1)/2);
 const dy=clamp((H/2-focus[1])*(zoom-1)*1.35,-H*(zoom-1)/2,H*(zoom-1)/2);
 return cover(img(artFor(key),key),dx,dy,zoom);
}
function cinemaFrame(v,p){
 if(!v)return cover(visual);
 if(v.mode==='recap')return true; // existing seasonal montage below.
 const a=v.frames, idx=a.reduce((n,z,i)=>p>=z[0]?i:n,0),k=a[idx][1],prev=a[Math.max(0,idx-1)][1];
 let z=1;
 if(!reduced){
  if(['fire','ice','dark','thunder','wind','five','double','fall','anchor','four'].includes(v.mode))z=1+.07*Math.sin(Math.PI*segment(p,0,.90));
  else if(v.mode==='ship')z=1.09-.065*ease01(p);
  else if(['photo','end'].includes(v.mode))z=1.025-.025*ease01(p);
  else z=1+.055*ease01(p);
 }
 if(v.mode==='mochi'){
   const age=t-anim.at,beat=age%.9/.9,shot=age>=.75&&beat<.39?'9-10-yakushi-strike':'9-10-yakushi';
   return dressedFrame(shot,z,v.focus);
 }
 // A very short dissolve links separate painted action keyframes; always use
 // the requested new shot if the older one has already been evicted.
 const blend=idx&&!reduced?ease01((p-a[idx][0])/.065):1;
 // This memory deliberately withholds the boy's identity. The source painting
 // shows his face, so direct the later keyframe on the hands/dragon instead.
 const drawKey=(key)=>key==='6-05-memory'?dressedFrame(key,1.85,[1400,0]):dressedFrame(key,z,v.focus);
 if(blend<1&&drawKey(prev)){
   g.save();g.globalAlpha=blend;drawKey(k);g.restore();return true
 }
 return drawKey(k);
}
function fxRing(x,y,r,ry,col,alpha=1,width=4){
 g.save();g.globalAlpha=unit(alpha);g.strokeStyle=col;g.lineWidth=width;g.beginPath();g.ellipse(x,y,Math.max(1,r),Math.max(1,ry),0,0,TAU);g.stroke();g.restore()
}
function fxMotes(x,y,p,col,n=18,spread=240,kind='out'){
 g.save();g.globalCompositeOperation='screen';
 for(let i=0;i<n;i++){
   let q=(p*.9+i*.071)%1,rad=kind==='in'?spread*(1-q):spread*q;
   let a=i*2.399+q*.5,px=x+Math.cos(a)*rad,py=y+Math.sin(a)*rad*.66-(kind==='rise'?q*140:0);
   const alpha=.75*Math.sin(Math.PI*q);g.globalAlpha=alpha;
   glow(px,py,18+6*Math.sin(i),col);g.fillStyle='#fff5dd';g.beginPath();g.arc(px,py,2+4*(1-q),0,TAU);g.fill()
 }g.restore()
}
function fxFlash(p,at=.51,col='#e0f8ff',max=.35){
 if(reduced)return;const a=Math.max(0,1-Math.abs(p-at)/.09)*max;if(a){g.save();g.globalAlpha=a;g.fillStyle=col;g.fillRect(0,0,W,H);g.restore()}
}
function fxRay(x0,y0,x1,y1,p,col,width=26,curve=70){
 p=unit(p);const qx=x0+(x1-x0)*p,qy=y0+(y1-y0)*p-Math.sin(Math.PI*p)*curve;
 g.save();g.globalCompositeOperation='screen';g.lineCap='round';
 g.globalAlpha=.22;g.strokeStyle=col;g.lineWidth=width*2.7;g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo((x0+qx)/2,(y0+qy)/2-curve,qx,qy);g.stroke();
 g.globalAlpha=.72;g.lineWidth=width;g.stroke();g.globalAlpha=.94;g.strokeStyle='#fff6db';g.lineWidth=Math.max(2,width*.15);g.stroke();glow(qx,qy,width*3,col);g.restore()
}
function cinemaSlice(x,y,p,col,angle=-.9,size=270){
 // Filled crescent, with moving broad edge and scattering shards; not a line.
 p=unit(p);g.save();g.translate(x,y);g.rotate(angle);
 g.globalCompositeOperation='screen';g.globalAlpha=Math.sin(p*Math.PI)*.94;
 const d=size*(.52+p*.75);g.fillStyle=col;g.beginPath();g.moveTo(-d,0);g.bezierCurveTo(-d*.56,-d*.58,d*.48,-d*.50,d,0);g.bezierCurveTo(d*.5,-d*.22,-d*.25,-d*.14,-d,0);g.closePath();g.fill();
 g.lineWidth=5;g.strokeStyle='#f9ffff';g.beginPath();g.moveTo(-d,0);g.bezierCurveTo(-d*.56,-d*.58,d*.48,-d*.50,d,0);g.stroke();g.restore()
}
function lightning(x0,y0,x1,y1,p,col){
 const q=unit(p),x=x0+(x1-x0)*q,y=y0+(y1-y0)*q;
 g.save();g.globalCompositeOperation='screen';g.lineJoin='round';g.lineCap='round';
 for(let n=0;n<3;n++){
  g.strokeStyle=n===2?'#fff8dc':col;g.lineWidth=[25,12,3][n];g.globalAlpha=[.20,.65,.98][n];g.beginPath();g.moveTo(x0,y0);
  for(let i=1;i<8;i++){const r=i/8;g.lineTo(x0+(x-x0)*r+Math.sin(i*3.4)*33,y0+(y-y0)*r+Math.cos(i*2.2)*42)}g.lineTo(x,y);g.stroke()
 }
 g.globalAlpha=.8;glow(x,y,88,col);g.restore()
}
function cinemaFX(v,p){
 if(!v)return;
 // Essential visual information survives the reduced-motion preference.
 if(reduced){
   if(v.mode==='roll'){box(565,665,542,128,'#071c32e8',20,'#e4d99c');battleText('避難者の点呼',836,715,37,'#f6e7b8');battleText('237 / 237',836,770,53,'#b5fbd3')}
   if(v.mode==='ending'){box(312,105,1048,112,'#071d32dc',24,'#cfbd87');battleText('異世界みくら冒険記',836,181,60,'#fff0c6')}
   if(v.mode==='end'){shade(.18);box(325,112,1022,115,'#0b2338ce',20,'#dec78c');battleText('異世界みくら冒険記',836,188,59,'#fff1c9');battleText('完',836,500,100,'#fff5d5')}
   return
 }
 const m=v.mode,f=v.from||v.focus||[836,470],a=v.to||f,col=v.col||'#ffe6a3',x=f[0],y=f[1],X=a[0],Y=a[1];
 const charge=segment(p,0,.35),strike=segment(p,.28,.60),falloff=segment(p,.62,1),active=Math.sin(strike*Math.PI);
 if(['fire','ice','dark','thunder','wind','five','double'].includes(m)){
   // First: gather power at the actual spell source. Second: attack the curse
   // (never the ally) and third: dissipate it over the rescued keyframe.
   if(p<.46){aura(x,y,70+charge*125,col);fxMotes(x,y,charge,col,20,170,'in');fxRing(x,y,65+charge*70,30+charge*40,col,.55,6)}
   if(p>.26&&p<.7){
     if(m==='thunder'){lightning(x,y,X,Y,strike,col);lightning(x-65,y-42,X,Y,segment(strike,.1,1),'#ffe4a0')}
     else if(m==='fire'||m==='dark'){const q=ease01(strike);cinemaSlice(x+(X-x)*q,y+(Y-y)*q,strike,col,-1.0,m==='fire'?220:305);if(m==='fire')cinemaSlice(x+(X-x)*q-70,y+(Y-y)*q+38,strike,'#ffdf83',-.6,180);fxRay(x,y,X,Y,q,col,16)}
     else if(m==='ice'){fxRay(x,y,X,Y,strike,col,40,100);for(let i=0;i<9;i++){let u=unit(strike-i*.06),px=x+(X-x)*u,py=y+(Y-y)*u;fxRing(px,py,24+18*u,16+18*u,'#e1fcff',.6,3)}}
     else if(m==='wind'){for(let i=0;i<4;i++)fxRay(x-90*i,y+36*i,X,Y,segment(strike,i*.08,1),'#baffd7',13+4*i,65+35*i);cinemaSlice(X,Y,strike,'#c4ffdc',.2,180)}
     else if(m==='double'){fxRay(x-180,y+65,X,Y,strike,'#8cddff',29,150);fxRay(x+150,y-55,X,Y,strike,'#a7ffcd',24,-75)}
     else if(m==='five'){const cs=['#ff8b70','#9ceaff','#c6a5ff','#ffe17d','#85ffd3'];for(let i=0;i<5;i++)fxRay(250+i*290,680,X,Y,segment(strike,i*.04,.96),cs[i],30,130-48*i);aura(X,Y,100+120*active,col)}
     if(strike>.66){aura(X,Y,145+strike*135,col);fxMotes(X,Y,strike,col,24,225)}
   }
   if(p>=.58){fxFlash(p,.63,col,.27);fxMotes(X,Y,falloff,col,20,235);const end=v.after||a;if(v.after){aura(end[0],end[1],125*(1-falloff)+28,col);fxMotes(end[0],end[1],falloff,col,10,100,'rise')}}
 }else if(m==='path'||m==='four'||m==='aid'||m==='anchor'){
   const q=ease01(segment(p,.1,.75));const cs=['#9ff5d9','#ffdb82','#bbe9ff','#ffa17d','#d1bcff'];
   if(m==='path'){fxRay(x,y,X,Y,q,col,27,110);for(let i=0;i<9;i++){let r=unit(q-i*.045),u=x+(X-x)*r,w=y+(Y-y)*r-Math.sin(Math.PI*r)*110;g.save();g.globalAlpha=.6;glow(u,w,36,col);g.restore()}}
   else if(m==='aid'){for(let i=0;i<4;i++)fxRay(150+i*450,880,X,Y,segment(q,.07*i,1),col,17,0)}
   else{const n=m==='four'?4:5;for(let i=0;i<n;i++){let u=80+i*(W-160)/(n-1);fxRay(u,i%2?160:780,X,Y,segment(q,i*.06,1),cs[i],23,i%2?45:-25)}}
   if(p>.45){aura(X,Y,75+130*Math.sin(q*Math.PI),col);fxRing(X,Y,80+q*320,30+q*130,col,.65*(1-falloff),7);fxMotes(X,Y,q,col,20,210,'rise')}
   if(m==='anchor'&&p>.62){const e=segment(p,.62,.86);fxFlash(p,.77,col,.28);for(let i=0;i<10;i++){const a=i*TAU/10,u=X+Math.cos(a)*e*270,w=Y+Math.sin(a)*e*170;g.save();g.globalAlpha=1-e;g.strokeStyle='#d9beef';g.lineWidth=8;g.beginPath();g.ellipse(u,w,23,12,a,0,TAU);g.stroke();g.restore()}}
 }else if(['waterChange','restore','starFrog','stone','inherit','portal','healing','chest','lantern'].includes(m)){
   const q=ease01(segment(p,.15,.78)),r=50+q*(m==='portal'?320:190);
   if(m==='healing'||m==='inherit'||m==='starFrog'||m==='restore'||m==='lantern')fxRay(x,y,X,Y,q,col,18,75);
   const cx=x+(X-x)*q,cy=y+(Y-y)*q;
   aura(cx,cy,r,col);for(let i=0;i<3;i++){let d=(q+i*.24)%1;fxRing(cx,cy,45+d*r,12+d*r*.34,col,.72*(1-d),5)}
   fxMotes(cx,cy,p,col,22,r,'rise');if(['waterChange','restore'].includes(m))fxFlash(p,.52,'#eeffff',.4);
 }else if(m==='fall'){
   const q=segment(p,.16,.54);aura(x,y,80+q*160,col);fxRing(x,y,80+q*500,65+q*280,col,.7*(1-q),12);lightning(x,y,X,Y,q,col);
   fxFlash(p,.53,'#ead8ff',.32);if(p>.56){shade(.23*(1-falloff));fxMotes(X,Y,falloff,'#b9d9ff',12,130)}
 }else if(m==='voice'){
   const q=p<.52?segment(p,0,.52):segment(p,.52,1),cx=p<.52?x:X,cy=p<.52?y:Y;
   for(let i=0;i<3;i++){const k=(q+i*.27)%1;fxRing(cx,cy,35+k*165,20+k*90,col,.6*(1-k),4)}aura(cx,cy,80+30*Math.sin(q*Math.PI),col);
 }else if(m==='dragon'||m==='ship'){
   if(m==='dragon'&&p<.44){g.save();g.globalAlpha=.50*Math.sin(segment(p,0,.44)*Math.PI);g.fillStyle='#0b1832';g.beginPath();g.ellipse(-350+p*4800,H*.48,670,245,-.20,0,TAU);g.fill();g.restore()}
   g.save();g.globalCompositeOperation='screen';for(let i=0;i<16;i++){const q=(p+i*.083)%1;g.globalAlpha=.16*Math.sin(q*Math.PI);g.strokeStyle='#d6f5ff';g.lineWidth=4+7*q;const xx=(i*211+q*220)%W,yy=80+i*53;g.beginPath();g.moveTo(xx,yy);g.quadraticCurveTo(xx-110,yy+6,xx-245,yy+28);g.stroke()}g.restore();
 }else if(m==='memory'||m==='lost'||m==='years'||m==='embrace'){
   const q=ease01(p);if(m==='memory'||m==='years'){g.save();g.globalAlpha=.13*(1-q);g.fillStyle='#b48a56';g.fillRect(0,0,W,H);g.restore()}
   if(m==='lost'){fxFlash(p,.58,'#cba7ff',.16);fxMotes(X,Y,q,'#ba9af7',16,180,'rise');}
   else if(m==='embrace'){fxMotes(x+(X-x)*q,y+(Y-y)*q,q,col,10,120,'rise');g.save();g.globalAlpha=.24*Math.sin(p*Math.PI);aura(X,Y,135,col);g.restore()}
   else fxMotes(W*.55,H*.4,p,col,14,310,'rise');
 }else if(m==='roll'){
   aura(820,740,130+60*Math.sin(Math.PI*p),col);fxMotes(820,740,p,col,12,115,'rise');
   if(p>.48){box(565,665,542,128,'#071c32e8',20,'#e4d99c');battleText('避難者の点呼',836,715,37,'#f6e7b8');battleText('237 / 237',836,770,53,'#b5fbd3')}
 }else if(m==='photo'){
   const flashAt=.75,seconds=p<flashAt?Math.max(1,Math.ceil((flashAt-p)/.25)):0;
   if(seconds){g.save();g.globalAlpha=.88;g.strokeStyle='#fff6d7';g.lineWidth=5;for(const [xx,yy,dx,dy] of [[45,42,1,1],[W-45,42,-1,1],[45,H-42,1,-1],[W-45,H-42,-1,-1]]){g.beginPath();g.moveTo(xx+dx*80,yy);g.lineTo(xx,yy);g.lineTo(xx,yy+dy*80);g.stroke()}g.restore();battleText(String(seconds),836,145,62,'#fff7d8')}
   fxFlash(p,flashAt,'#ffffff',.68)
 }else if(m==='rain'){
   for(let i=0;i<32;i++){let q=(p*1.9+i*.091)%1,xx=(i*199)%W,yy=q*H;g.save();g.globalAlpha=.38*Math.sin(q*Math.PI);g.strokeStyle=i%2?'#d4ffe1':'#a9e9ff';g.lineWidth=4;g.beginPath();g.moveTo(xx+12,yy-70);g.lineTo(xx,yy);g.stroke();g.restore()}
   fxRing(X,Y,90+220*p,22+45*p,col,.5,6);fxMotes(X,Y,p,col,17,280,'rise')
 }else if(m==='landing'||m==='ending'){
   for(let i=0;i<3;i++){const q=(p*.9+i*.28)%1;fxRing(x,y,25+q*390,8+q*91,col,.72*(1-q),5);if(m==='ending')fxRing(X,Y,25+q*350,9+q*75,col,.6*(1-q),4)}
   if(m==='ending'&&p>.45){g.save();g.globalAlpha=ease01(segment(p,.45,.7));box(312,105,1048,112,'#071d32dc',24,'#cfbd87');battleText('異世界みくら冒険記',836,181,60,'#fff0c6');g.restore()}
 }else if(m==='mochi'){
   const q=(t-anim.at)%.9/.9;
   for(let i=0;i<11;i++){const r=(q+i*.07)%1;g.save();g.globalAlpha=.32*(1-r);g.fillStyle='#fff3df';g.beginPath();g.ellipse(950+Math.sin(i*2.1+r*2)*80,690-r*180+i*5,22+r*22,13+r*20,0,0,TAU);g.fill();g.restore()}
   if(q<.26&&t-anim.at>.7){fxRing(950,675,35+q*240,12+q*80,'#fff3d6',.34*(1-q),5)}
 }else if(m==='end'){
   const q=ease01(segment(p,.35,.8));g.save();g.globalAlpha=q;shade(.18);box(325,112,1022,115,'#0b2338ce',20,'#dec78c');battleText('異世界みくら冒険記',836,188,59,'#fff1c9');battleText('完',836,500,100,'#fff5d5');g.restore();
 }
}
function lateRender(){if(chapter<5)return early.render();g.save();g.fillStyle='#09283b';g.fillRect(0,0,W,H);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';const age=t-entered;const battle=b&&['battle','victory','retry'].includes(kind);let zoom=reduced?1:1+Math.min(.035,Math.max(0,age)*.003);if(battle)zoom=1;if(battle&&fx&&!reduced&&t-fx.at<.35&&!fx.correct){zoom=1.026}const shake=battle&&fx&&!reduced&&t-fx.at<.45?Math.sin((t-fx.at)*46)*7:0;
 const cine=kind==='cinema'&&anim,recap=s?.id==='9-09'&&cine;
 const v=cine?cinemaSpec():null,p=cine?unit((t-anim.at)/anim.duration):0;
 if(!recap&&!(cine?cinemaFrame(v,p):battle&&s?.id==='8-06'?cover(img(artFor('8-06-lock'+claspCount()),'8-06-lock'+claspCount()),shake,0,zoom):cover(visual,shake,0,zoom)))battleText('場面を読み込んでいます…',836,470,38,'#e9d8ab');
 if(s?.id==='9-09'&&kind==='cinema'&&anim){
 const a=t-anim.at,sequence=['recap-foot','recap-mirror','recap-spirit','5-08-reunion','7-07','8-08','9-06-stone','9-07-photo'];
 const frame=Math.floor(a/1.65),k=sequence[frame],q=(a%1.65)/1.65;
 if(k){
  const z=reduced?1:1.015+.06*ease01(q);
  if(!reduced&&frame>0&&q<.16&&cover(img(artFor(sequence[frame-1]),sequence[frame-1]),0,0,1.055)){
   g.save();g.globalAlpha=ease01(q/.16);cover(img(artFor(k),k),0,0,z);g.restore()
  }else if(!cover(img(artFor(k),k),0,0,z))battleText('場面を読み込んでいます…',836,470,38,'#e9d8ab')
 }else {
   const winter=window.lateArt?.['9-09-yakushi']?'9-09-yakushi':'9-09-winter';
   const z=reduced?1:1+.035*ease01((a-13.2)/4.8);
   if(!cover(a>=15.5?img(artFor(winter),winter):visual,0,0,z))battleText('場面を読み込んでいます…',836,470,38,'#e9d8ab');
   if(a>=15.5&&!reduced){g.save();for(let i=0;i<16;i++){let n=((a-15.5)*.3+i*.093)%1;g.globalAlpha=.35;g.fillStyle='#fff8ec';g.beginPath();g.arc((i*139+n*45)%W,n*H,2+i%3,0,TAU);g.fill()}g.restore()}
   box(195,680,1282,136,'#071b30db',20,'#d8c580');battleText(a<15.5?'あの冒険から、数か月が過ぎた――':'翌年１月　新春のつどい',836,761,56,'#fff0c8');
 }
 }
 if(s?.id==='9-10'&&li<3&&age<3.6){box(564,42,544,88,'#071b30e8',14,'#e6cc86');battleText('翌年１月　新春のつどい',836,100,38,'#fff0c8');}

 if(!reduced&&!battle){g.save();g.globalCompositeOperation='screen';for(let i=0;i<14;i++){let x=(i*119+t*(chapter===8?28:11))%W,y=(i*83+t*5)%H;g.globalAlpha=.18+.12*Math.sin(t+i);g.fillStyle=chapter===7?'#fbd7a2':'#c9f3ff';g.beginPath();g.arc(x,y,2.2,0,TAU);g.fill()}g.restore()}
 if(battle){
   if(skyBattles.has(s.id))skyLayers59(s.id,false,fx?Math.max(0,1-(t-fx.at)):0);
   renderBattle();
 }else if(cine){
   const aerial=v&&skyCinemaModes.has(v.mode);
   if(aerial)skyLayers59(v.mode==='dragon'?'5-07':v.mode==='five'?'5-08':v.mode==='anchor'?'8-08':'7-06',false,Math.sin(p*Math.PI));
   cinemaFX(v,p);
   if(aerial)skyLayers59(v.mode==='dragon'?'5-07':v.mode==='five'?'5-08':v.mode==='anchor'?'8-08':'7-06',true,Math.sin(p*Math.PI));
 }
 // Scene-specific visual information, not just decorative effects.
 if(!battle&&s?.id==='5-01'&&artKey==='5-01'){const colors=['#ff8b69','#a2efff','#a69cf8','#ffe56f','#90eac8'];g.save();for(let i=0;i<5;i++){const x=1050+i*105,y=135+Math.sin(i*2)*42;const q=reduced?.5:.5+.5*Math.sin(t*2+i);g.globalAlpha=.55+.35*q;glow(x,y,42,colors[i]);g.fillStyle=colors[i];g.beginPath();g.arc(x,y,8,0,TAU);g.fill()}g.restore()}
 if(!battle&&!cine&&s?.id==='6-08'&&li===2){box(565,665,542,128,'#071c32e8',20,'#e4d99c');battleText('避難者の点呼',836,715,37,'#f6e7b8');battleText('237 / 237',836,770,53,'#b5fbd3');}
 if(!battle&&s?.id==='7-04'&&li===0){box(555,700,562,110,'#081b33cc',18,'#e9d494');const n=ei>=1?3:choiceAt;const answer=['ワ','タ','ル'].map((v,i)=>i<n?v:'□').join('　');battleText(answer,836,773,64,'#ffeaa9')}
 if(!battle&&s?.id==='8-01'&&li>=4){const colors=['#84e6ab','#f9e473','#b7eaff','#ff9062'];g.save();for(let i=0;i<4;i++){glow(520+i*220,140,50,colors[i]);g.fillStyle=colors[i];g.beginPath();g.arc(520+i*220,140,12,0,TAU);g.fill()}g.restore()}
 if(!battle&&((s?.id==='6-05'&&artKey==='6-05-memory')||(s?.id==='6-06'&&artKey==='6-06-memory'))){box(610,35,452,70,'#372718dc',14,'#e8c996');battleText('百年前の記憶',836,82,36,'#ffe6b0');}
 if(!battle&&s?.id==='5-09'&&li>=9){box(600,35,472,70,'#251b36dc',14,'#e8c996');battleText(li===9?'幼い声 ― 鉄の胸の内側':'鎧の声 ― 外側',836,82,32,'#ffe6b0');}
 if((cine&&v?.mode==='years')||(!battle&&!cine&&s?.id==='7-03'&&li===10)){box(170,700,1332,100,'#12243dec',16,'#e5cc98');battleText('異世界では百年、現実では数十年',836,767,48,'#fff0c7');}
 if(!battle&&s?.id==='7-03'&&artKey==='7-03-sad'){box(570,35,532,70,'#372718dc',14,'#e8c996');battleText('何度も訪ねた記憶',836,82,36,'#ffe6b0');}

 if(!battle&&s?.id==='9-05'&&kind==='cinema'&&anim){const a=t-anim.at;if(a<3){shade(.25);watch0(836,450,2.0,a<1.4?0:1,17);}else{cover(img(artFor('9-06')));shade(.24);box(195,670,1282,142,'#071b30e8',20,'#d8c580');battleText('翌日 ― 夏祭りの日',836,755,58,'#fff0c8')}}
 if(!battle&&s?.id==='9-06'&&li===0){box(490,42,692,82,'#071b30e8',14,'#e6cc86');battleText('翌日 ― 夏祭りの日',836,96,43,'#fff0c8')}
 if(!battle&&!cine&&s?.id==='9-03'&&li===2){box(635,640,402,86,'#0b2741cb',22,'#f1d993');battleText('水鏡から　くしゅっ！',836,696,35,'#fff2cb');}
 if(!battle&&s?.id==='9-01'&&artKey==='9-01'){seal0(1015,742,growth.mark0??0,20);}
 if(!battle&&s?.id==='9-04'&&artKey==='9-04'){seal0(1290,832,growth.mark0??0,22);}
 if(!battle&&!reduced&&['6-03','9-03','9-04','9-08'].includes(s?.id)){g.save();g.strokeStyle='#c8f8ff';for(let i=0;i<5;i++){let q=(t*.34+i*.2)%1;g.globalAlpha=.12*Math.sin(q*Math.PI);g.lineWidth=2;g.beginPath();g.ellipse(760+i*95,840-i*12,50+q*95,6+q*9,0,0,TAU);g.stroke()}g.restore()}
 if(completion&&chapter===9){/* Closing title already shown once by the final cinema. */}
 g.restore()}
render=lateRender;
step=function(dt){if(chapter<5)return early.step(dt);if(gal.open||$('journal').open||$('mapDialog').open||document.hidden)return;t+=dt;scoreAuto(dt);if(kind==='battle')battleTick();else if(anim&&kind==='cinema'){const age=t-anim.at;if(s?.id==='9-05'&&age>=1.4&&anim.beat<1){anim.beat=1;sfx('slice')}if(s?.id==='9-10'&&ev?.title==='餅つき'){const beat=Math.floor(age/.9);if(beat!==anim.beat&&beat<4){anim.beat=beat;if(beat>0)sfx('hit')}}if(age>=anim.duration)advanceEvent()}};
next=function(){if(chapter<5)return early.next();if(kind==='talk'){li++;show()}};
soundtrack=function(){if(chapter<5)return early.soundtrack();if(kind==='battle'||kind==='retry')return b?.major&&window.lateAudio?.battle?35:chapter===8?28:27;if(kind==='victory')return 31;if(s?.id==='7-06'&&li>=5&&li<7)return -1;if(s?.id==='9-06'&&li>=5&&ei<2)return -1;if(s?.id==='6-09'&&li<5)return -1;if(completion)return window.lateAudio?.ending?36:32;
 const id=s?.id||'';if(chapter===9)return id==='9-10'&&li<9?34:window.lateAudio?.ending?36:32;if(chapter===8)return /8-0[1-4]/.test(id)?33:/8-0[5-8]/.test(id)?30:32;if(chapter===7)return /7-0[5-8]/.test(id)?29:18;if(chapter===6)return /6-0[89]/.test(id)?29:/6-0[567]/.test(id)?30:id==='6-03'?25:18;return /5-0[78]/.test(id)?30:id==='5-09'?29:id==='5-04'?18:33;};
panel=function(actor,msg,acts=[],note=''){if(chapter===4&&growth.storyStage==='end4'&&String(actor).includes('第４章')&&String(actor).includes('完')){acts=[['第５章へ進む',()=>begin(5),'hot'],...acts];msg='第５章「五人の副会長」へ';note='第４章までの冒険を記録しました。成長と仲間を引き継ぎます。'}return early.panel(actor,msg,acts,note)};
resume=function(){if(![5,6,7,8,9].includes(saved?.growth?.storyChapter))return early.resume();({name,row,growth}=JSON.parse(JSON.stringify(saved)));chapter=growth.storyChapter;minutes=growth.minutes||1050;const p=growth.late||{};if(growth.storyStage==='end'+chapter){si=book[chapter].length-1;s=book[chapter][si];li=s.lines.length;setSceneArt();syncArt();return finish()}begin(chapter,p.si||0,p.li||0,p.ei||0,p.floor||0)};
curtain0=function(){s=null;b=null;ev=null;anim=null;completion=false;kind='talk';early.curtain0();if(new URLSearchParams(location.search).get('preview')!=='34'){text('chapter','第０章　〜　最終章');text('note','全１０章　｜　場面ごとに自動保存');}};
showRouteDialog=function(){if(chapter<5)return early.map();const d=$('mapCanvas').getContext('2d'),cw=$('mapCanvas').width,chh=$('mapCanvas').height;d.fillStyle='#123349';d.fillRect(0,0,cw,chh);d.fillStyle='#fbe5ad';d.font='bold 56px "Noto Sans CJK JP", sans-serif';d.textAlign='center';d.fillText('道しるべ　｜　'+titles[chapter],cw/2,100);let items=book[chapter]||[];d.strokeStyle='#8baeb2';d.lineWidth=7;d.beginPath();for(let i=0;i<items.length;i++){const x=160+(i<5?i:4-i%5)*330,y=i<5?260:630;i?d.lineTo(x,y):d.moveTo(x,y)}d.stroke();for(let i=0;i<items.length;i++){const x=160+(i<5?i:4-i%5)*330,y=i<5?260:630;d.fillStyle=i===si?'#ffe28c':i<si?'#96dac8':'#344f61';d.beginPath();d.arc(x,y,34,0,TAU);d.fill();d.strokeStyle='#c3d6d2';d.stroke();d.fillStyle=i===si?'#fff0b9':'#e1edf0';d.font='bold 29px "Noto Sans CJK JP", sans-serif';const l=items[i].title||'';d.save();d.fillStyle='#123349';d.fillRect(x-158,y+44,316,76);d.restore();d.fillText(l.slice(0,11),x,y+78);if(l.length>11)d.fillText(l.slice(11,22),x,y+112);if(i===si)d.fillText('現在地',x,y-56)}$('mapDialog').showModal();text('mapCaption','現在地：'+currentPlace()+'　｜　'+(s?.title||titles[chapter]));};$('mapBtn').onclick=showRouteDialog;
$('book').onclick=()=>{if(chapter<5)return early.book();text('subject',s?.title||titles[chapter]);text('log',titles[chapter]+'　｜　'+name+'　Lv.'+growth.level+'\n現在地：'+currentPlace()+'\n\n目標：'+objectives[chapter]+'\n今回の場面：'+(s?.title||'章末'));text('access','会話は表示中のセリフ、戦闘は開始地点から再開します。');$('routeTab').hidden=false;$('routeTab').onclick=()=>{$('journal').close();showRouteDialog()};$('pace').hidden=false;const paceLabel=()=>{text('pace','戦闘モード：'+(growth.slow?'ゆっくり':'通常')+'　（押して変更）');text('access','会話は表示中のセリフ、戦闘は開始地点から再開します。'+(kind==='battle'?' 戦闘モードの変更は次の戦闘・再挑戦から反映します。':' 戦闘モードは次の戦闘から反映します。'))};paceLabel();$('pace').onclick=()=>{growth.slow=!growth.slow;growth.latePaceChosen=true;checkpoint();paceLabel()};$('journal').showModal()};
listPages=function(){if(chapter<5)return early.gallery(); // earlier gallery expects only chapters 0–4.
 const ch=chapter;chapter=4;try{early.gallery()}finally{chapter=ch}let h=document.createElement('h3');h.textContent='第５章からの仲間';gridPages.append(h);
 if(chapter===9&&completion){
  for(const [label,k] of [['新春のつどい・集合写真','9-10-photo'],['夏祭り・集合写真','9-07-photo']]){
   const f=window.lateArt?.[k];if(!f)continue;
   gridPages.append(pageButton(label,()=>{quietPage();gridPages.hidden=true;$('galBody').hidden=false;text('galTitle',label);text('galText','みんなで過ごした、御蔵の思い出。');const cv=$('galCanvas'),d=cv.getContext('2d'),im=img(artFor(k));const paint=()=>{if(ready(im))drawFill(d,im,0,0,im.width,im.height,0,0,cv.width,cv.height)};if(ready(im))paint();else im.addEventListener('load',paint,{once:true});$('galActions').replaceChildren(pageButton('図鑑に戻る',listPages,'alt'))}));
  }
 }
 for(const n of growth.lateMet||[]){const button=pageButton(n,()=>{quietPage();gridPages.hidden=true;$('galBody').hidden=false;text('galTitle',n);text('galText','冒険の中で出会った大切な仲間。');const cv=$('galCanvas'),d=cv.getContext('2d'),q=Object.values(book).flat().find(x=>x.lines.some(l=>l[0]===n));const im=q&&img(artPath(q));d.fillStyle='#123349';d.fillRect(0,0,cv.width,cv.height);if(im){const draw=()=>{if(ready(im))d.drawImage(im,0,0,cv.width,cv.height)};if(ready(im))draw();else im.addEventListener('load',draw,{once:true})}$('galActions').replaceChildren(pageButton('図鑑に戻る',listPages,'alt'))});gridPages.append(button)}};
window.chapterLateQA={start:(r=0,ch=5)=>{row=r;name=r?'ソラ':'ヒナ';growth={latePaceChosen:true,level:5,power:1,health:1,bond:1,met:16383,awoken:4095,waterShown:3,minutes:1050,ch34Met:['シロネ','ポン太','ハネ','ほたる丸','リン','祭り獅子']};minutes=1050;begin(ch)},state:()=>({chapter,scene:s?.id,id:s?.id,kind,phase,index:si,line:li,event:ei,turn:b?.turn,actions:actionList,hp:b?.hp,maxHP:b?.max,enemy:b?.enemy,maxEnemy:b?.maxEnemy,stage:b?.stage,battleStage:b?.stage,major:b?.major,energy:b?.energy,enemyAttacks:b?.enemyAttacks,level:growth.level,power:b?.power,bond:b?.bond,heals:b?.heals,windowStart:b?.windowStart,reflects:b?.reflects,done:b?.done,expected:b?.expected,timing:!!b&&b.stage==='windup'&&b.windowStart>0,timingReady:b?battleReady():false,locked:b?.locked,selected:b?.selected,damage:b?.damage,enemyDamage:b?.enemyDamage,storyStage,art:artPath(s),artReady:ready(visual),slow:!!growth.slow,battleSlow:b?.slow})};
})();
