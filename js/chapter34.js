/* Chapters 3–4: shared scene runner and lightweight interactive encounters.
   The dialogue is maintained separately in chapters/chapter34.js. */
(()=>{
'use strict';
const old={render,step,resume,curtain0,finishTwoNew,showLine,next,soundtrack,showRouteDialog,listPages};
if(typeof trackData!=='undefined'){trackData[33]='assets/audio/ch34-Flight-Adventure.mp3';trackData[34]='assets/audio/ch34-Spirit-Team.mp3';}
const titles={3:'第３章　消えた御蔵',4:'第４章　ちびっこ軍団出撃！'};
const books={};
for(const ch of [3,4]){
 let nodes=[],meta=null,buf=[];
 const flush=()=>{if(buf.length){nodes.push({...meta,kind:'talk',lines:buf});buf=[]}};
 for(const ln of chapter34Script[ch].split('\n')){
  if(ln.startsWith('@')){flush();let [title,place,art]=ln.slice(1).split('|');meta={title,place,art:+art,sceneId:ln.slice(1).split('|')[3]}}
  else if(ln.startsWith('!')){flush();nodes.push({...meta,kind:ln.slice(1)})}
  else{const p=ln.indexOf('|');buf.push([ln.slice(0,p),ln.slice(p+1)])}
 }
 flush();books[ch]=nodes;
}
const imgs={};
function asset(id){if(!imgs[id]){const im=new Image();im.src='assets/images/ch34/'+id+'.webp';imgs[id]=im}return imgs[id]}
const ready=im=>im.complete&&(im.naturalWidth||im.width)>0;
const artFor=n=>chapter===3?['sky','sky','sky','sky'][n.art]:['festival','festival','festival','festival','plaza9','island','keep8'][n.art];
const genderSheets34=['03flight-party','03landing','04last-party','03walk-party','03arrival-party','03rescue-party','03doubt-road','03doubt-decision','03shiro-attack','03shiro-team','03shiro-relief','03echo-world'];
const preload=ch=>{for(const id of ch===3?['sky','island','beasts','climax','festival','flight-bg','flight-party-sprites','boss-continuity','watergame-bg','watergame-states','raven-sprite']:['festival','cavern','plaza9','island','climax','beasts'])asset(id)};asset('sky');
// A freshly resumed Chapter 4 may not have decoded Shirone's earlier sprite yet.
function afterImage34(im,draw){
 if(ready(im)){draw();return}
 im.addEventListener('load',()=>{if(ready(im))draw()},{once:true});
}
let ix=0,node=null,game=null,entered=0,fx=null,paused=false;
const cutImages=new Map();
let lastVisual='',visualAt=0,sfx34=null,skyAudio34=null,skyToken34=0,skyPending34=false,skyKind34='',sceneCue34='';
const fxBuffers34=new Map();
const fxPath34=k=>'assets/audio/'+(['Cliff-Collapse','Wingbeats'].includes(k)?'ch34-':'ch2-')+k+'.mp3';
function stopFx34(){
 if(!sfx34)return;try{sfx34.element?.pause();sfx34.source?.stop();sfx34.gain?.disconnect()}catch{}sfx34=null;
}
async function sound34(k,volume=.45){
 if(typeof playing==='undefined'||!playing)return;
 stopFx34();const cue={};sfx34=cue;
 try{
  if(typeof audioCtx!=='undefined'&&audioCtx){
   let buffer=fxBuffers34.get(k);
   if(!buffer){const r=await fetch(fxPath34(k));if(!r.ok)throw Error('effect');buffer=await audioCtx.decodeAudioData(await r.arrayBuffer());fxBuffers34.set(k,buffer);while(fxBuffers34.size>4)fxBuffers34.delete(fxBuffers34.keys().next().value)}
   if(sfx34!==cue||!playing||document.hidden)return;
   const source=audioCtx.createBufferSource(),gain=audioCtx.createGain();source.buffer=buffer;gain.gain.value=volume;
   source.connect(gain);gain.connect(audioCtx.destination);cue.source=source;cue.gain=gain;
   source.onended=()=>{try{source.disconnect();gain.disconnect()}catch{}if(sfx34===cue)sfx34=null};source.start();
  }else if(typeof Audio!=='undefined'){const a=new Audio(fxPath34(k));cue.element=a;a.volume=volume;a.play().catch(()=>{})}
 }catch{}
}
function stopSky34(){skyToken34++;skyPending34=false;skyKind34='';if(skyAudio34){try{skyAudio34.source.stop();skyAudio34.gain.disconnect()}catch{}skyAudio34=null}}
function stop34(){stopFx34();stopSky34();sceneCue34=''}
function syncSky34(){
 const enabled=chapter===3&&typeof playing!=='undefined'&&playing&&!document.hidden&&!gal.open&&!$('journal').open&&!$('mapDialog').open;
 const kind=!enabled?'':game?.kind==='flight'&&!game.done?'wind':node?.sceneId==='sky'&&node?.kind==='talk'&&activeCut()?.id==='03sky'&&activeCut()?.tile===0?'water':node?.sceneId==='water'?'water':'';
 if(!kind){if(skyKind34||skyAudio34||skyPending34)stopSky34();return}
 if(kind!==skyKind34){stopSky34();skyKind34=kind;}
 if(skyAudio34||skyPending34||typeof audioCtx==='undefined'||!audioCtx||(kind==='water'&&typeof loadWater!=='function'))return;
 skyPending34=true;const token=++skyToken34;
 const bufferPromise=kind==='water'?loadWater():fxBuffers34.has('Wind')?Promise.resolve(fxBuffers34.get('Wind')):fetch(fxPath34('Wind')).then(r=>{if(!r.ok)throw Error('wind');return r.arrayBuffer()}).then(buf=>audioCtx.decodeAudioData(buf)).then(buf=>{fxBuffers34.set('Wind',buf);return buf});
 bufferPromise.then(buffer=>{if(token!==skyToken34)return;skyPending34=false;if(!buffer||!playing||chapter!==3||document.hidden)return;
  try{const source=audioCtx.createBufferSource(),gain=audioCtx.createGain();source.buffer=buffer;source.loop=true;
   source.loopStart=kind==='water'?5.4:Math.min(.8,buffer.duration*.1);source.loopEnd=kind==='water'?Math.min(buffer.duration-.12,11.6):Math.max(source.loopStart+.2,buffer.duration-.4);
   gain.gain.value=kind==='water'?.26:.19;source.connect(gain);gain.connect(audioCtx.destination);source.start(0,source.loopStart);skyAudio34={source,gain}}catch{}
 }).catch(()=>{if(token===skyToken34)skyPending34=false});
}
function talkCue34(){
 if(chapter<3||node?.kind!=='talk'||typeof playing==='undefined'||!playing||document.hidden)return;
 const a=activeCut();if(!a?.effect)return;
 const key=chapter+':'+ix+':'+a.first;
 if(key===sceneCue34)return;sceneCue34=key;
 if(a.effect==='drum'||a.effect==='bell'){drumSound(true,a.effect==='bell');return}
 sound34(a.effect,a.effect==='Cliff-Collapse'?.8:a.effect==='Wind'?.38:.45);
}
const cutName=id=>id.replace('$',row?'sora':'hina');
function cutImage(id){
 const key=cutName(id);
 if(cutImages.has(key)){const im=cutImages.get(key);cutImages.delete(key);cutImages.set(key,im);return im}
 const im=new Image();im.onerror=()=>{im.failed=true};im.src=key.startsWith('full:')?'assets/images/ch2-'+key.slice(5)+'.png':'assets/images/ch34/cuts/'+key+'.webp';cutImages.set(key,im);
 while(cutImages.size>8)cutImages.delete(cutImages.keys().next().value);
 return im;
}
function prefetchCuts(ch,i){
 if(typeof cuts34==='undefined')return;
 const used=[];
 for(let j=i;j<=i+2;j++){
  for(const v of cuts34[ch]?.[j]||[])if(!used.includes(v[1]))used.push(v[1]);
  const k=books[ch][j]?.kind,d=eventCuts34[ch]?.[k];if(d&&!used.includes(d[0]))used.push(d[0]);if(k==='blueFinish'&&!used.includes('03shiro-team'))used.push('03shiro-team');if(k==='chain')used.push('04chain-release');
 }
 used.reverse().forEach(cutImage);
 const needed={flightCinema:['03flight-party','03landing'],waterCinema:['03thorn','34audit-a'],shiroBlast:['03shiro-$','03shiro2','03school-finish-$'],blueFinish:['03school-finish-$','03shiro-team','03shiro-relief'],chainCinema:['04chain-release'],lionFinish:['04lion','04courage-$'],arrows:['04ending-new','34audit-c']}[books[ch][i]?.kind]||[];
 needed.forEach(cutImage);
}
function activeCut(){
 if(typeof cuts34==='undefined')return null;
 const seq=cuts34[chapter]?.[ix];
 if(!seq||node?.kind!=='talk')return null;
 let shot=seq[0];for(const candidate of seq){if(candidate[0]<=lineNo)shot=candidate;else break}
 return shot?{id:shot[1],tile:shot[2]+((shot[1]==='34audit-a'||shot[1]==='34audit-b')&&shot[2]===0?row:genderSheets34.includes(shot[1])?2*row:0),camera:shot[3],first:shot[0],track:shot[4],effect:shot[5],bubble:shot[6],overlay:shot[7]}:null;
}
/* Moving water follows the painted falls; cloud layers are feathered crops of
   the actual art. Coordinates correspond to one 836x470 atlas tile. No new media. */
let cloudLayers34=null;
function makeCloud34(im,sx,sy,w,h,x,y,cw,ch){
 if(typeof document.createElement!=='function')return null;
 const cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const ctx=cv.getContext('2d');if(!ctx)return null;
 ctx.drawImage(im,sx+x*w/836,sy+y*h/470,cw*w/836,ch*h/470,0,0,cw,ch);
 ctx.globalCompositeOperation='destination-in';
 ctx.save();ctx.translate(cw/2,ch/2);ctx.scale(cw/2,ch/2);
 const mask=ctx.createRadialGradient(0,0,0,0,0,1);
 mask.addColorStop(0,'rgba(255,255,255,1)');mask.addColorStop(.52,'rgba(255,255,255,.97)');mask.addColorStop(1,'rgba(255,255,255,0)');
 ctx.fillStyle=mask;ctx.fillRect(-1,-1,2,2);ctx.restore();
 return {cv,x,y,cw,ch};
}
const falls34=[
 [[82,213],[101,204],[101,217],[96,237],[95,279],[81,280]],
 [[125,227],[145,221],[143,246],[141,320],[127,339],[120,332]],
 [[449,319],[474,307],[485,318],[483,365],[480,430],[452,435],[446,405]],
 [[665,219],[684,223],[687,239],[686,299],[670,303],[667,271]],
 [[318,110],[334,110],[338,130],[325,139]]
];
function waterfall34(poly,i){
 g.save();g.beginPath();poly.forEach(([x,y],j)=>j?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.clip();
 const xs=poly.map(a=>a[0]),ys=poly.map(a=>a[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),len=y1-y0;
 g.lineCap='round';
 // Bright and darker streams move independently through each painted fall.
 // Long moving highlights make the downward motion visible even on a phone.
 for(let j=0;j<24;j++){
  const phase=(t*(.80+(j%5)*.12)+j*.618+i*.2)%1,y=y0+phase*(len+44)-22,x=x0+((j*.381966)%1)*(x1-x0)+1.4*Math.sin(t*2+j);
  const length=13+(j%5)*6,shine=g.createLinearGradient(x,y,x,y+length);
  const color=j%5===0?'39,134,221':'235,253,255';
  shine.addColorStop(0,'rgba('+color+',0)');shine.addColorStop(.27,'rgba('+color+',.95)');shine.addColorStop(.68,'rgba('+color+',.83)');shine.addColorStop(1,'rgba('+color+',0)');
  g.strokeStyle=shine;g.globalAlpha=.67+.33*Math.sin(Math.PI*phase);g.lineWidth=j%4===0?3.2:1.65;
  g.beginPath();g.moveTo(x,y);g.lineTo(x+.5*Math.sin(j),y+length);g.stroke();
 }
 g.restore();
}
function skyLife34(im,sx,sy,w,h){
 if(reduced)return;
 // Extract soft clouds from cloud-only portions of the original art, then
 // move the isolated layers independently rather than panning the painting.
 if(!cloudLayers34)cloudLayers34=[
  [277,7,120,48],[345,392,102,74],[690,319,99,53],[132,344,105,53]
 ].map(a=>makeCloud34(im,sx,sy,w,h,...a)).filter(Boolean);
 const clock=Math.max(0,t-visualAt);
 for(let i=0;i<cloudLayers34.length;i++){
  const a=cloudLayers34[i],amp=[33,61,39,37][i],speed=[.39,.47,.52,.43][i];
  const dx=amp*Math.sin(clock*speed+i*.7),dy=5*Math.sin(clock*.45+i);
  g.save();g.globalAlpha=.92;g.drawImage(a.cv,a.x+dx,a.y+dy,a.cw,a.ch);g.restore()
 }
 falls34.forEach(waterfall34);
 // Foam and fine spray drift horizontally at the feet of the waterfalls.
 for(const [bx,by,spread] of [[465,429,30],[131,329,14],[678,300,15],[87,276,11]]){
  for(let i=0;i<9;i++){const p=(clock*.78+i*.173)%1,x=bx+spread*p+7*Math.sin(i*2),y=by-14*p+i%3*3;g.save();g.globalAlpha=.30*Math.sin(Math.PI*p);const r=8+spread*.35*p,m=g.createRadialGradient(x,y,0,x,y,r);m.addColorStop(0,'#f0ffff');m.addColorStop(1,'transparent');g.fillStyle=m;g.fillRect(x-r,y-r,2*r,2*r);g.restore()}
 }
 // Only a few loose petals, drifting at different depths.
 for(let i=0;i<16;i++){let p=(t*(.046+i%3*.012)+i*.618)%1,x=-30+p*895,y=(i*73%435)+12*Math.sin(p*10+i);g.save();g.translate(x,y);g.rotate(t*.9+i);g.globalAlpha=.4+.32*Math.sin(Math.PI*p);g.fillStyle=i%3?'#f9a4d1':'#ffdeeb';g.beginPath();g.ellipse(0,0,2.7+i%3,.9+i%2,0,0,TAU);g.fill();g.restore()}
}
function iceLife34(){
 if(reduced)return;
 const age=Math.max(0,t-visualAt),h=row?[371,136]:[480,144];
 g.save();g.globalCompositeOperation='screen';
 for(let i=0;i<14;i++){const p=(t*.8+i*.618)%1,a=-1.5+i*2.4+p*.7,r=13+p*100,x=h[0]+Math.cos(a)*r,y=h[1]+Math.sin(a)*r*.7;g.globalAlpha=.1+.76*Math.sin(Math.PI*p);g.strokeStyle='#bcf4ff';g.lineWidth=1.2;g.beginPath();g.moveTo(x-3,y);g.lineTo(x+3,y);g.moveTo(x,y-3);g.lineTo(x,y+3);g.stroke()}
 if(age<.75){let a=1-age/.75;g.globalAlpha=a*.65;const l=g.createRadialGradient(h[0],h[1],0,h[0],h[1],35+age*65);l.addColorStop(0,'#d7faff');l.addColorStop(1,'transparent');g.fillStyle=l;g.fillRect(h[0]-100,h[1]-100,200,200)}
 g.restore();
}
function routeLife34(){
 const p=reduced?.5:(.5+.5*Math.sin(t*3.5));
 for(const [x,y] of [[492,235],[670,246],[298,409],[531,426]]){
  g.save();g.globalAlpha=.45+p*.42;g.strokeStyle='#ffd7aa';g.lineWidth=2;g.beginPath();g.arc(x,y,8+5*p,0,TAU);g.stroke();g.fillStyle='#ff7b83';g.beginPath();g.arc(x,y,2.8,0,TAU);g.fill();g.restore();
 }
 g.save();g.fillStyle='rgba(21,27,63,.87)';g.fillRect(414,57,323,30);g.font='bold 18px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#ffe5a6';g.fillText('御蔵の外へ続く道路が途切れている',575,72);g.restore();
}
function composedCut(id,tile,zoom=1,offset=0){
 const im=cutImage(id);if(!ready(im))return false;
 if(id.startsWith('full:')||id==='04rin-comfort-$'){imageWhole(im);return true}
 const sx=2*Math.floor(im.width/4),sy=2*Math.floor(im.height/4),w=sx-8,h=sy-8;
 if(id==='03shiro2'&&tile===3&&row){zoom=Math.max(zoom,1.26);offset=W*.13}
 const dw=W*zoom,dh=H*zoom;
 g.save();const x=(W-dw)/2+offset,y=(H-dh)/2,px=(tile%2)*sx+4,py=Math.floor(tile/2)*sy+4;
 drawFill(g,im,px,py,w,h,x,y,dw,dh);
 if((id==='03sky'&&(tile===0||tile===1))||(id==='03open-$'&&tile===2)||(id==='03continuity-$'&&(tile===2||tile===3))){
  g.translate(x,y);g.scale(dw/836,dh/470);
  if(id==='03sky'&&tile===0)skyLife34(im,px,py,w,h);
  else if(id==='03sky')routeLife34();
  else iceLife34();
 }
 g.restore();return true;
}
// Ch.3/4 only: short, precisely timed emotion cues in the image, in addition
// to the unchanged dialogue below. No new bitmap and no global speech changes.
// Each bubble has an approved shot and an exact first line; keep full dialogue below.
function emotionBubble34(shot){
 if(!shot.bubble||lineNo!==shot.first)return;
 const words=node?.lines?.[lineNo]?.[1];if(!words)return;
 const msg=words.split('　')[0],font=57,w=Math.min(660,Math.max(300,[...msg].length*font*.94+74)),h=103;
 const flightHero=shot.id==='03flight-party'&&lineNo===12;
 const right=flightHero||shot.bubble==='right',bx=right?W-w-45:45,y=flightHero?30:18,tipX=flightHero?W*(row?.78:.76):right?W*.66:W*.28,tipY=flightHero?H*.385:right?172:210;
 g.save();g.lineJoin='round';g.fillStyle='#fff7df';g.strokeStyle='#593b27';g.lineWidth=6;
 const root=clamp(tipX,bx+45,bx+w-45);
 g.beginPath();g.roundRect(bx,y,w,h,30);g.fill();g.stroke();g.beginPath();g.moveTo(root-20,y+h-3);g.lineTo(tipX,tipY);g.lineTo(root+21,y+h-3);g.closePath();g.fill();g.stroke();g.fillRect(root-20,y+h-9,42,10);
 g.font='900 '+font+'px "Hiragino Kaku Gothic ProN","Noto Sans CJK JP",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#7b301d';g.fillText(msg,bx+w/2,y+h/2+2,w-28);g.restore();
}
let storyMotionKey='',storyMotionAt=0;
function storyCut(){
 const a=activeCut();if(!a)return false;
 const key=cutName(a.id)+':'+a.tile+':'+(a.camera||'')+':'+a.first;
 if(key!==lastVisual){lastVisual=key;visualAt=t}
 const age=Math.max(0,t-visualAt),beat=a.camera==='detail'?1.13:a.camera==='reaction'?1.07:1;
 const drift=reduced||a.overlay?.startsWith('map')?0:Math.min(.035,age*.006),zoom=beat+drift+(a.id==='04home'&&a.tile===1&&chapter===4&&!reduced?.055*Math.exp(-age*.7):0);
 const crisis=chapter===3&&ix===12;
 const cue=(crisis||chapter===4&&ix===9)?chapter+':'+ix+':'+lineNo:'';
 if(cue!==storyMotionKey){storyMotionKey=cue;storyMotionAt=t}
 const motionAge=Math.max(0,t-storyMotionAt);
 const impact=crisis&&lineNo<=2&&!reduced?Math.max(0,1-motionAge/.72):0;
 const ok=composedCut(a.id,a.tile,zoom+impact*.025,impact*Math.sin(motionAge*43)*13);
 if(!ok&&!cutImage(a.id).failed){g.fillStyle='#08243a';g.fillRect(0,0,W,H);battleText('場面を読み込み中…',W/2,H/2,46,'#fff3dc');return true}
 if(ok&&!reduced&&age<.26){g.save();g.fillStyle='rgba(8,19,35,'+(.26-age)*1.25+')';g.fillRect(0,0,W,H);g.restore()}
 if(ok){
  if(a.id==='04spirits-coherent'&&a.tile===0&&ready(monsters)){const [u,v,w,h]=marshEnemies[1].art;const y=180+(reduced?0:10*Math.sin(t*2));glow(1410,y+63,76,'#ffeaa777');g.drawImage(monsters,u,v,w,h,1345,y,130,130*h/w)}
  if(a.id==='04home'&&a.tile===1&&!reduced)wideIslandMotion34(chapter===4,age);
  if(chapter===4&&ix===9&&!reduced){const q=(t-storyMotionAt)%1.6/1.6;for(let i=0;i<3;i++){const r=(q+i/3)%1;g.save();g.globalAlpha=.65*Math.sin(Math.PI*r);g.strokeStyle='#ffdc93';g.lineWidth=3;g.beginPath();g.ellipse(W*.61,H*.82,55+r*260,10+r*60,0,0,TAU);g.stroke();g.restore()}}
  if(crisis&&!reduced){
   const q=motionAge,early=lineNo<=2,awake=lineNo>=7;
   if(early){
    g.save();g.globalCompositeOperation='screen';const x=W*.81,y=H*.39;
    glow(x,y,100+35*Math.sin(t*5),'#bc55ff75');
    for(let i=0;i<9;i++){const f=(q*.68+i/9)%1;g.globalAlpha=.5*Math.sin(f*Math.PI);glow(x+Math.sin(i*2)*85-f*220,y-f*145,18+f*35,'#c182ff')}
    if(q<.45){g.globalAlpha=.22*Math.sin(q/.45*Math.PI);g.fillStyle='#d8a6ff';g.fillRect(0,0,W,H)}g.restore();
   }else if(awake){
    const x=W*(row?.48:.47),y=H*.49;g.save();g.globalCompositeOperation='screen';glow(x,y,150+40*Math.sin(t*4),'#75e9ff80');for(let i=0;i<10;i++){let f=(q*.8+i/10)%1;g.globalAlpha=.8*Math.sin(f*Math.PI);glow(x+Math.cos(i*2)*f*155,y-f*175,12,'#a1ffff')}g.restore();
   }
  }
  emotionBubble34(a)
 }
 return ok;
}
function eventCut(kind,alpha=1){
 if(typeof eventCuts34==='undefined')return false;
 const shot=eventCuts34[chapter]?.[kind];if(!shot)return false;
 g.save();g.globalAlpha=alpha;const ok=composedCut(shot[0],shot[1]+(genderSheets34.includes(shot[0])?2*row:0),1);g.restore();return ok;
}
const actorMap=Object.fromEntries(folios.map((f,i)=>[f[0],'A'+i]));
const pets=['ポン太','ハネ','リン','わたぐも丸','ちょうちん王','祭り獅子'];
const petRects=[[16,30,474,467],[515,1,498,498],[1025,64,496,434],[10,530,475,442],[486,517,507,500],[997,526,539,470]];
function role(a){return a==='主人公'?'H':a==='ミナモ'?'M':a==='会長'?'CT':a==='女の子'?'G':actorMap[a.replace(/の声$/,'')]||a}
function expand34(a,s){const r=role(a),l=[a==='主人公'?name:a,((a==='主人公'&&row)?s.replaceAll('わたし','ぼく'):s).replaceAll('$name',name)];l.role=r;return l}
function begin(ch){chapter=ch;inStory=true;fight=null;growth.level ||= 4;growth.power ||= 0;growth.health ||= 0;growth.bond ||= 0;growth.ch34Rewards ||= [];growth.ch34Line=0;growth.ch34Version=4;preload(ch);go(0)}
function go(i,line=0){
 stop34();ix=i;node=books[chapter][i];game=null;fx=null;entered=t;
 if(!node)return finish();
 preload(chapter);prefetchCuts(chapter,i);lastVisual='';loc=node.place;growth.ch34Line=line;saveStory('c'+chapter+'-'+i);
 set('ch34','ch34',titles[chapter]);document.documentElement.setAttribute('data-ch34','true');clock34();setGoal(node.title.replaceAll('主人公',name));
 if(node.kind==='talk'){
  talk(node.lines.map(([a,s])=>expand34(a,s)),()=>go(ix+1));
  if(line>0){lineNo=Math.min(line,lines.length-1);showLine()}
 }else if(node.kind==='flight')flightStart();
 else if(node.kind==='water')waterStart();
 else if(node.kind==='rhythm')rhythmStart();
 else if(node.kind==='cloud')cloudStart();
 else if(node.kind==='lantern')lanternStart();
 else if(node.kind==='chain')chainStart();
 else if(node.kind==='defend')defendStart();
 else if(node.kind==='unlock'){growth.blueFlash=true;checkpoint();set('ch34','ch34',titles[chapter]);setGoal('新しい剣技');panel('蒼光一閃　習得','次の冒険から、仲間との連携で黒い魔法を斬ることができます。',[['進む',advance,'hot']],'新しい剣技を記録しました')}
 else if(['flightCinema','waterCinema','chainCinema','shiroBlast','blueFinish','lionFinish','arrows'].includes(node.kind))cinemaStart();
 else fightStart();
}
function previewStart(r){if(location.protocol==='file:'&&!playing)soundOn();row=r;name=r?'ソラ':'ヒナ';growth={level:4,power:1,health:1,bond:1,met:16383,awoken:4095,waterShown:3,minutes:1050};minutes=1050;begin(3)}
function advance(){go(ix+1)}
function award(){const id=chapter+':'+node.kind;if(!growth.ch34Rewards.includes(id)){growth.ch34Rewards.push(id);growth.level++;checkpoint()}}
function victory(msg){game.done=true;award();panel('クリア！',msg,[['続ける',advance,'hot']],'Lv.'+growth.level+'　｜　進行状況を自動保存')}
function finish(){
 game=null;node=null;saveStory('end'+chapter);set('ch34End','ch34',titles[chapter]);document.documentElement.setAttribute('data-ch34','true');clock34();setGoal(titles[chapter]+'　・　完');
 if(chapter===3)panel('第３章　完','第４章「ちびっこ軍団出撃！」へ',[['第４章へ進む',()=>begin(4),'hot'],['仲間図鑑',openGallery,'alt'],['表紙へ',curtain0,'alt']],'成長・剣技を引き継ぎます');
 else panel('第４章　完','次回　第５章「五人の副会長」',[['仲間図鑑',openGallery,'hot'],['表紙へ',curtain0,'alt']],'第４章までの冒険を記録しました');
}
const oldNodes34={3:['road','sky','flight','flight','flight','thorn','thorn','thorn','water','water','water','wing','wing','wing','doubt','shiro','shiro','shiro','shiro','shiro','shiro','awaken','awaken','awaken','awaken','awaken','echo'],4:['spirits','stairs','festival','cloud','cloud','cloud','lantern','lantern','lantern','lion','attack','attack','attack','attack','drum','drum','ground','answer','descend','castle','defence','defence','missing']};
const oldEvents34={3:{3:'flight',6:'thorn',9:'water',12:'wing',16:'shiroFront',18:'shiroRing'},4:{4:'cloud',7:'lantern',10:'lion',15:'rhythm'}};
function migrate34(){
 if(growth.ch34Version===4)return;
 if(growth.ch34Version===3){const m=/^c[34]-(\d+)$/.exec(growth.storyStage||'');const shifts={3:{6:[2,1],9:[4,2]},4:{0:[6,1],9:[5,1],13:[5,2]}};const pair=m&&shifts[chapter]?.[+m[1]];if(pair&&(growth.ch34Line||0)>=pair[0])growth.ch34Line+=pair[1];growth.ch34Version=4;checkpoint();return}
 growth.ch34Rewards=(growth.ch34Rewards||[]).map(k=>{const [ch,n]=k.split(':');return oldEvents34[ch]?.[n]?ch+':'+oldEvents34[ch][n]:k});
 const m=/^c[34]-(\d+)$/.exec(growth.storyStage||'');
 if(m){growth.storyStage='c'+chapter+'-0';growth.ch34Line=0}
 growth.ch34Version=4;checkpoint();
}
resume=function(){if(![3,4].includes(saved?.growth?.storyChapter))return old.resume();({name,row,growth}=JSON.parse(JSON.stringify(saved)));chapter=growth.storyChapter;inStory=true;minutes=growth.minutes||1050;growth.ch34Rewards||=[];fight=null;migrate34();preload(chapter);const id=growth.storyStage;if(id==='end'+chapter)return finish();const m=/^c[34]-(\d+)$/.exec(id);go(m?+m[1]:0,growth.ch34Line||0)};
finishTwoNew=function(){prefetchCuts(3,0);old.finishTwoNew();panel('第２章　完','第３章「消えた御蔵」へ',[['第３章へ進む',()=>begin(3),'hot'],['仲間図鑑',openGallery,'alt'],['表紙へ',curtain0,'alt']],'Lv.'+growth.level+'　｜　成長と仲間を引き継ぎます')};
curtain0=function(){document.documentElement.setAttribute('data-ch34','false');stop34();node=null;game=null;old.curtain0();text('chapter','第０章　〜　第４章');text('note','第０章から第４章まで　｜　場面ごとに自動保存');if(new URLSearchParams(location.search).get('preview')==='34'){panel('第３章・第４章 試遊','第２章までのセーブには影響しません。',[...(saved?[['つづきから',resume,'hot']]:[]),['ヒナで第３章から',()=>previewStart(0),'hot'],['ソラで第３章から',()=>previewStart(1),'hot']],'試遊専用の保存領域を使用します')}};
showLine=function(){
 if(chapter<3||!node||node.kind!=='talk')return old.showLine();
 const l=lines[lineNo],a=node.lines[lineNo][0];lineTime=t;growth.ch34Line=lineNo;if(extra34[a]&&!growth.ch34Met?.includes(a)){growth.ch34Met=[...(growth.ch34Met||[]),a]}checkpoint();
 $('speaker').className=l.role==='H'?'me':l.role==='M'?'water':'';
 const actions=[['次へ　›',next,'hot']];
 if(lineNo)actions.push(['一つ前',()=>{lineNo--;showLine()},'alt']);
 // Do not offer an accidental whole-scene skip during first play.
 panel(l[0],spokenPunctuation(l[1]),actions,(lineNo+1)+' / '+lines.length+'　｜　'+node.title);
 if(pets.includes(a)||a==='シロネ'||a==='ほたる丸'){
  const cv=$('talkPortrait'),ctx=cv.getContext('2d');cv.hidden=false;cv.className='';ctx.clearRect(0,0,cv.width,cv.height);
  const im=a==='シロネ'?asset('beasts'):a==='ほたる丸'?monsters:fest,rect=a==='シロネ'?[1399,0,773,721]:a==='ほたる丸'?marshEnemies[1].art:petRects[pets.indexOf(a)];
  afterImage34(im,()=>{if(chapter>=3&&node?.kind==='talk'&&node.lines[lineNo]?.[0]===a){ctx.clearRect(0,0,cv.width,cv.height);square(ctx,im,...rect,0,0,cv.width)}});
 }else portrait(l);
 talkCue34();syncSky34();
};
next=function(){if(chapter>=3&&node?.kind==='talk'&&phase==='talk'){if(++lineNo<lines.length)showLine();else advance()}else old.next()};
// Re-use the existing original MP3s: 18 mystery, 25 adventure, 29 reflection,
 // 30 danger/reveal, 27/28 active battle, 32 closing. Hold music across related lines.
soundtrack=function(){
 if(chapter<3)return old.soundtrack();
 if(game?.kind==='flight')return game.arrived?31:33;
 if(game?.kind==='rhythm'||game?.kind==='cloudBeat')return -1;
 if(game?.kind==='lanternWind')return game.done?31:25;
 if(game?.kind==='battle')return game.done?31:chapter===3?27:28;
 if(game?.kind==='defend')return game.done?31:28;
 if(game?.kind==='chain')return game.done?31:30;
 if(game?.kind==='cinema'&&node.kind==='flightCinema')return 33;
 if(game?.kind==='cinema'&&node.kind==='waterCinema')return 27;
 if(game?.kind==='cinema'&&node.kind==='chainCinema')return 32;
 if(game?.kind==='cinema')return node.kind==='arrows'&&t-game.start>game.duration*.74?-1:node.kind==='blueFinish'?27:node.kind==='lionFinish'?28:30;
 if(!node)return chapter===3?34:32;
 return activeCut()?.track??24;
};
function flightStart(){
 game={kind:'flight',age:0,y:470,target:470,hits:0,passed:0,done:false,obstacles:[0,1,2,0,2,1,0].map((lane,i)=>({x:1900+i*430,lane,hit:false}))};
 syncSky34();set('ch34','ch34',titles[chapter]);setGoal('風の道　｜　障害物をよけて渡ろう');
 panel('風の力で空を渡れ！','上下に移動して、浮かぶ岩をよけよう。',[['上へ',()=>steer(-1),'hot'],['下へ',()=>steer(1),'hot'],['ゆっくり飛ぶ',()=>{game.slow=true},'aid']],'上下キーでも操作できます。');
}
function steer(d){if(game?.kind==='flight'&&!game.done)game.target=clamp(game.target+d*220,250,690)}
function flightTick(dt){
 if(game.done)return;game.age+=dt;game.distance=(game.distance||0)+dt*(game.slow?190:330);game.y+=(game.target-game.y)*Math.min(1,dt*8);
 const x=360;for(const o of game.obstacles){o.x-=dt*(game.slow?190:330);if(!o.hit&&Math.abs(o.x-x)<135&&Math.abs(250+220*o.lane-game.y)<90){o.hit=true;game.hits++;fx={at:t,color:'#ffa15a'};drumSound(false)}if(!o.passed&&o.x<x-120){o.passed=true;game.passed++}}
 if(game.passed===game.obstacles.length){if(game.hits>3&&!game.slow){game.done=true;panel('もう一度、空の道へ','風の操作を練習しよう。',[['再挑戦',flightStart,'hot'],['ゆっくり再挑戦',()=>{flightStart();game.slow=true},'aid']]);}else {game.arrived=true;victory('向こう岸へ到着！　回避 '+(game.passed-game.hits)+' / '+game.passed);}}
}
function waterStart(){sound34('Water-Underwater',.28);asset('watergame-bg');game={kind:'water',valves:[true,false,true],attempt:0};setGoal('田んぼに水を戻そう');waterPanel()}
function waterPanel(){
 const v=game.valves,field=v[0]&&v[1],leak=v[0]&&v[2];
 const tip=!v[0]?'水源が閉じているよ。水を流してね。':leak?'水が崖の下に流れ落ちているよ。崖側を閉じよう！':!field?'今度は田んぼ側の水門を開けよう！':'水が田んぼへ！　この流れで大丈夫かな？';
 const labels=['水源 A','田んぼ B','崖側 C'];
 panel('田んぼに水を戻そう',tip,[...labels.map((name,i)=>[name+'　'+(v[i]?'開':'閉'),()=>toggle(i),i===1?'hot':'alt']),['流れを確認',waterCheck,'aid']],'水門を押すと開・閉が切り替わるよ。');
}
function toggle(i){game.valves[i]=!game.valves[i];drumSound(true,true);waterPanel()}
function waterCheck(){if(game.valves[0]&&game.valves[1]&&!game.valves[2])victory('水が田んぼに戻った！');else{game.attempt++;panel('水路を確認',game.valves[0]&&game.valves[2]?'まだ崖から水が流れ落ちているよ。':'田んぼまで水が届いていないよ。',[['もう一度操作',waterPanel,'hot']],'水源と田んぼをつなぎ、崖側を閉じよう。')}}
const fights={
 thorn:{name:'黒茨の巨人',hp:120,ally:'炎と氷の連携',color:'#ffb873',art:'thorn'},
 wing:{name:'カラスを捕らえた黒い糸',thread:true,hp:135,ally:'雷と漆黒の連携',color:'#b398ff',art:'wing'},
 shiroFront:{name:'シロネ',hp:75,ally:'氷の盾',color:'#aceaff',art:'shiro',front:true},
 shiroRing:{name:'シロネの黒い呪印',hp:105,ally:'風の援護',color:'#a0efb7',art:'shiro',ring:true},
 cloud:{name:'わたぐも丸',hp:110,ally:'ポン太の太鼓',color:'#f7b75e',art:3},
 lantern:{name:'ちょうちん王',hp:135,ally:'ハネのそよ風',color:'#ffcc70',art:4},
 lion:{name:'祭り獅子の霧',hp:132,ally:'精霊隊の連携',color:'#ffa9ff',art:5}
};
// Real-time attacks in the chapter 3/4 story encounters. The chapter 1/2
// and chapter 5–final combat engines are independent and are not changed.
const attackNames34=['狐火','突進','衝撃波'];
function fightStart(easy=false){
 let f=fights[node.kind];if(!f)throw Error(node.kind);
 const max=Math.max(100,stats().max);
 game={kind:'battle',f,hp:max,max,enemy:f.hp,turn:0,charge:0,pos:0,guard:false,done:false,waiting:false,log:'',attempt:0,remaining:3.6,easy:easy===true,cool:0,open:0,heals:2,usedAlly:false,attackCount:0,moveSafe:0};
 setGoal(f.name+'　｜　黒い魔法を払おう');battlePanel();
}
function battlePanel(){
 const b=game,f=b.f;
 let acts=[[f.thread?'黒い糸を斬る':'剣で攻撃',()=>action('sword'),'hot'],['防御',()=>action('guard'),'alt'],[f.ally+(b.charge<3?'（'+b.charge+'/3）':''),()=>action('ally'),'aid']];
 if(f.front)acts=[['防御',()=>action('guard'),'hot'],['攻撃の様子を見る',()=>action('scout'),'alt'],['氷の盾',()=>action('ally'),'aid']];
 if(f.ring)acts.splice(1,0,['回り込む',()=>action('move'),'hot']);
 if(b.hp<b.max*.65&&b.heals>0)acts.push(['回復（残り'+b.heals+'）',()=>action('heal'),'alt']);
 const guide=f.thread?'カラスではなく黒い糸を狙おう。':f.ring?'背後の黒い呪印だけが弱点。':f.front?'敵の攻撃を防いで３回見極めよう。':'予兆に合わせて防御し、連携を３つためよう。';
 panel('戦闘ガイド｜'+f.name,b.log||guide,acts,'体力 '+b.hp+' / '+b.max+'　｜　'+(f.front?'見極め '+Math.min(3,b.turn)+'/3':'黒い魔力 '+b.enemy+' / '+f.hp)+'　｜　'+(b.guard?'盾を構えた':f.front?'次の攻撃に備えよう':'連携 '+b.charge+'/3'));
}
function finishBattle34(b){
 if(b.waiting||b.done)return;b.waiting=true;b.winDelay=b.f.front?1.15:.65;
}
function loseBattle34(b){
 b.done=true;b.waiting=false;b.guard=false;
 panel('再挑戦','体力を戻してもう一度。',[['再挑戦',()=>fightStart(false),'hot'],['やさしく再挑戦',()=>fightStart(true),'aid']]);
}
function action(type){
 const b=game;if(!b||b.done||b.waiting||b.cool>0)return;
 if(type==='ally'&&!b.f.front&&b.charge<3){b.log='連携はまだ使えない。敵の攻撃を防御して３つためよう！';battlePanel();return}
 if(type==='heal'&&b.heals<=0)return;
 b.cool=b.easy?.45:.70;let dmg=0;b.log='';
 if(type==='guard'||type==='scout'||(type==='ally'&&b.f.front)){
  b.guard=true;b.log=b.f.front?'氷の盾を構えた。敵の攻撃を見極めよう！':'盾を構えた。次の攻撃を防ぐ！';fx={at:t,color:'#aceaff',type:'guard',dmg:0};sound34('Bridge-Shield',.30);battlePanel();return;
 }
 if(type==='move'){
  b.moveFrom=b.pos;b.moveAt=t;b.pos=(b.pos+1)%4;b.moveSafe=b.easy?1.65:1.0;
  b.log=['正面','右側へ移動','背後に回った！','左側へ移動'][b.pos];b.guard=false;
 }
 if(type==='heal'){b.heals--;b.hp=Math.min(b.max,b.hp+Math.round(b.max*.42));b.log='体力を回復した';b.guard=false;}
 const pow=Math.min(12,(growth.power||0)*2+Math.max(0,(growth.level||4)-4));
 if(type==='sword'){
  b.guard=false;
  dmg=b.f.ring?(b.pos===2?23+pow:0):node.kind==='lion'?(b.open>0?22+pow:7):b.open>0?25+pow:12+Math.floor(pow/2);
  b.log=b.f.ring&&b.pos!==2?'正面や横からは呪印に届かない！':(b.f.thread?'黒い糸を斬った！　':'剣撃！　')+dmg;
 }
 if(type==='ally'){
  if(b.f.ring&&b.pos!==2){b.log='まず背後の呪印に回り込もう！';battlePanel();return}
  b.charge=0;b.usedAlly=true;b.guard=false;dmg=44+pow;b.open=2.8;b.log=b.f.ally+'！　'+dmg;
 }
 b.enemy=Math.max(node.kind==='lion'&&!b.usedAlly?1:0,b.enemy-dmg);
 if(node.kind==='lion'&&!b.usedAlly&&b.enemy===1)b.log+='　最後は精霊隊の連携で！';
 fx={at:t,color:type==='ally'?b.f.color:'#7ceaff',type,dmg};
 if(type==='sword')sound34('Sword',.38);else if(type==='ally')sound34('Transform',.32);
 if(b.enemy<=0){finishBattle34(b);return}
 battlePanel();
}
function tickBattle34(dt){
 const b=game;if(b.done)return;
 if(b.waiting){b.winDelay-=dt;if(b.winDelay<=0){if(b.f.front)advance();else victory(b.f.thread?'黒い糸が切れた！　カラスと手紙は無事だ。':b.f.ring?'呪印の守りが弱くなった！':node.kind==='lion'?'隙ができた！　今だ！':'黒い魔法を払った！')}return}
 b.cool=Math.max(0,b.cool-dt);b.open=Math.max(0,b.open-dt);b.moveSafe=Math.max(0,b.moveSafe-dt);
 b.remaining-=dt;if(b.remaining>0)return;
 const k=b.attackCount++%3,attack=b.f.front||b.f.ring?attackNames34[k]:['黒い魔力弾','突進','衝撃波'][k];
 const evaded=b.moveSafe>0,guarded=b.guard,protectedHit=guarded||evaded;
 const damage=protectedHit?0:Math.max(1,Math.round((k===2?30:19)*(b.easy?.55:1)));
 b.hp=Math.max(0,b.hp-damage);b.attackAt=t;b.attackKind=k;b.attackGuard=protectedHit;b.attackHit=damage;b.attackMiss=evaded;b.attackSound=0;
 b.attackResult=damage?'−'+damage:evaded?'回避成功！':'防御成功！';b.log=attack+'！　'+b.attackResult;
 if(guarded){b.charge=Math.min(3,b.charge+1);b.open=b.easy?3.6:2.4;if(b.f.front){b.turn++;b.enemy=Math.max(0,b.f.hp-b.turn*25);b.log+='　見極め '+b.turn+'/3';if(b.turn>=3)finishBattle34(b)}else b.log+='　連携 '+b.charge+'/3'}
 b.guard=false;b.remaining=b.easy?5.2:3.65;
 if(b.hp===0){loseBattle34(b);return}battlePanel();
}
function cloudStart(){
 game={kind:'cloudBeat',score:0,miss:0,epoch:t,period:1.65,assist:false,done:false};
 setGoal('わたぐも丸と太鼓の息を合わせよう');cloudPanel();
}
function cloudPanel(){const b=game;panel('ポン太の太鼓','光が金色の輪に重なったとき、太鼓をたたこう。',[['太鼓をたたく',cloudStrike,'hot'],['ゆっくり合わせる',()=>{b.assist=true;b.period=2.35;cloudPanel()},'aid']],'成功 '+b.score+' / 3　｜　力ではなくタイミング')}
function cloudStrike(){
 let b=game;if(b.done)return;let p=((t-b.epoch)%b.period)/b.period;
 let ok=b.assist||Math.abs(p-.52)<.17;drumSound(ok);
 fx={at:t,color:ok?'#ffe2a0':'#c2b3d8',type:'beat'};
 if(ok){b.score++;if(b.score===3){victory('太鼓の音がそろった！');return}}
 else {b.miss++;if(b.miss>=3)b.assist=true}
 cloudPanel();
}
function cloudPaint(){
 const b=game;if(b.done&&composedCut('04cloud',3,1))return;shade(.2);board();drawPet(0,410,820,420);drawPet(3,1240,790,470);
 const p=((t-b.epoch)%b.period)/b.period;
 g.strokeStyle='#9defff88';g.lineWidth=14;g.beginPath();g.moveTo(400,400);g.lineTo(1270,400);g.stroke();
 glow(853,400,72,'#ffd86f');g.strokeStyle='#ffe18d';g.lineWidth=8;g.beginPath();g.arc(853,400,61,0,TAU);g.stroke();
 glow(400+870*p,400,48,'#b8ffff');battleText('太鼓を合わせよう',W/2,240,56,'#fff6d4');
 for(let i=0;i<3;i++){g.fillStyle=i<b.score?'#ffe18d':'#665675';g.beginPath();g.arc(690+i*98,820,25,0,TAU);g.fill()}
 if(fx&&t-fx.at<.5)spark(850,400,fx.color,(t-fx.at)/.5);
}
function lanternStart(){
 game={kind:'lanternWind',level:3,saved:0,target:[2,1,3],miss:0,done:false};setGoal('提灯の火を守ろう');lanternPanel();
}
function lanternPanel(){let b=game;panel('ハネのそよ風','炎の様子を見て、光る目印に風の強さを合わせよう。',[['風を弱める',()=>{b.level=Math.max(0,b.level-1);lanternPanel()},'alt'],['風を強める',()=>{b.level=Math.min(4,b.level+1);lanternPanel()},'alt'],['そっと扇ぐ',lanternFan,'hot']],'灯り '+b.saved+' / 3　｜　風の強さ '+b.level+' / 4')}
function lanternFan(){let b=game;if(b.done)return;let ok=b.level===b.target[b.saved];fx={at:t,color:ok?'#ffe49b':'#f49c68',type:'fan'};sound34('Wind',.25);if(ok){b.saved++;if(b.saved===3){victory('すべての灯りを守った！');return}}else b.miss++;lanternPanel()}
function lanternPaint(){const b=game;if(b.done&&composedCut('04lantern',3,1))return;shade(.25);board();drawPet(1,350,830,430);drawPet(4,1300,810,475);
 const target=b.target[Math.min(b.saved,2)];
 for(let i=0;i<5;i++){let x=590+i*125,y=470;g.strokeStyle=i===target?'#ffe5a4':'#9fd4e7';g.lineWidth=i===target?8:3;g.strokeRect(x-37,y-30,74,70);g.fillStyle=i<=b.level?'#8de8df':'#2d5165';g.fillRect(x-29,y-22,58,54);if(i===target)glow(x,y,52,'#ffe3a368')}
 battleText('灯りの強さに合わせて',W/2,250,52,'#fff2bf');battleText('光る枠が目印',W/2,570,37,'#fff1be');
 for(let i=0;i<3;i++)glow(720+i*115,770,46,i<b.saved?'#ffbd57':'#645365');
 if(fx&&t-fx.at<.65)spark(1200,520,fx.color,(t-fx.at)/.65)
}
function rhythmStart(){game={kind:'rhythm',age:0,round:0,stage:0,at:0,score:0,miss:0,assist:false};setGoal('御蔵の大太鼓　｜　音をつなごう');rhythmPanel()}
function rhythmPanel(){const b=game;panel('太鼓と鈴のリレー',b.stage===0?'ポン太の小太鼓で合図しよう。':'光が鈴に届いたら、鈴を鳴らそう。',[['太鼓',()=>rhythmHit(0),'hot'],['鈴',()=>rhythmHit(1),'hot'],['ゆっくりモード',()=>{b.assist=true;rhythmPanel()},'aid']],'成功 '+b.score+' / 4　｜　太鼓 → 待つ → 鈴')}
function rhythmHit(k){const b=game;if(b.done)return;if(k===0&&b.stage===0){b.stage=1;b.at=t;drumSound(true);rhythmPanel()}else if(k===1&&b.stage===1){const age=t-b.at;if(b.assist||age>=.65&&age<2.5){drumSound(true,true);b.score++;if(b.score===4){victory('リンの鈴の合図を、向こうの御蔵へ届けた！');return}b.stage=0;rhythmPanel()}else{b.miss++;b.stage=0;drumSound(false);if(b.miss>=2)b.assist=true;rhythmPanel()}}}
// Short player-directed escape and a single sword action, avoiding filler battles.
function defendStart(){
 game={kind:'defend',saved:0,targets:[1,0,2],done:false,miss:0};
 setGoal('子どもたちを校舎へ誘導しよう');defendPanel();
}
function defendPanel(){
 const b=game,labels=['左の道','中央の道','右の道'];
 panel('避難路を守ろう','光っている安全な道を選び、子どもたちを校舎へ誘導しよう。',labels.map((l,i)=>[l,()=>defendMove(i),'hot']),'避難 '+b.saved+' / 3');
}
function defendMove(i){
 const b=game;if(b.done)return;
 if(i!==b.targets[b.saved]){b.miss++;sound34('Bridge-Shield',.22);panel('ミナモ','そこは魔法が来ているよ！　光る道を選ぼう。',[['もう一度',defendPanel,'hot']],'避難 '+b.saved+' / 3');return}
 b.saved++;sound34('Bridge-Shield',.42);fx={at:t,type:'escort',color:'#86eec3'};
 if(b.saved===3){victory('子どもたち全員が校舎へ避難した！');return}defendPanel();
}
function defendPaint(){
 const b=game;
 if(!composedCut('34audit-c',b.done?1:2,1))shade(.15);
 if(b.done)return;
 const x0=130,y=H-155,w=(W-2*x0-60)/3;
 for(let i=0;i<3;i++){const x=x0+i*(w+30),good=i===b.targets[b.saved];g.save();g.fillStyle=good?'#0c604dde':'#271c40db';g.strokeStyle=good?'#a6fce2':'#ba96dc';g.lineWidth=good?7:3;g.beginPath();g.roundRect(x,y,w,104,18);g.fill();g.stroke();battleText(['左の道','中央の道','右の道'][i],x+w/2,y+61,43,good?'#e8ffdf':'#eadcf5');if(good){g.strokeStyle='#d3ffed';g.lineWidth=6;g.beginPath();g.moveTo(x+w/2,y-18);g.lineTo(x+w/2,y-80);g.lineTo(x+w/2-17,y-60);g.moveTo(x+w/2,y-80);g.lineTo(x+w/2+17,y-60);g.stroke()}g.restore()}
 hud('避難 '+b.saved+' / 3',W/2-240,70,480,b.saved/3,'#9ce6c4');
}
function chainStart(){game={kind:'chain',done:false};setGoal('大太鼓を縛る黒い鎖だけを斬ろう');panel('黒い鎖を断つ','太鼓を傷つけないように、弱まった鎖を水鏡の剣で斬ろう。',[['鎖を斬る',chainStrike,'hot']],'返事の力で鎖が弱まっている')}
function chainStrike(){const b=game;if(b.done)return;sound34('Sword',.6);b.cutAt=t;b.done=true;award();panel('鎖がほどけた！','大太鼓の響きが、現実の御蔵まで届いた！',[['続ける',advance,'hot']],'')}
function chainPaint(){
 const b=game;
 if(b.done){composedCut('04chain-release',1,1);let p=clamp((t-b.cutAt)/1.3,0,1);if(p<1&&!reduced)spark(W*.68,H*.36,'#e9d39a',p);return}
 composedCut('04chain-release',0,1);
 const x=W*.71,y=H*.29;g.save();g.strokeStyle='#ffe599';g.lineWidth=5;g.globalAlpha=.75+.2*Math.sin(t*4);g.beginPath();g.arc(x,y,64+Math.sin(t*3)*5,0,TAU);g.stroke();g.restore();
}
function cinemaStart(){if(node.kind==='blueFinish'){growth.blueFlash=true;award();checkpoint();sound34('Transform',.55);}else if(node.kind==='flightCinema')sound34('Wind',.6);else if(node.kind==='waterCinema')sound34('River-Purify',.5);else if(node.kind==='chainCinema'){}else if(node.kind==='lionFinish'){}else if(node.kind==='shiroBlast')sound34('Wind',.55);else if(node.kind==='arrows')sound34('Cliff-Collapse',.8);set('ch34Cinema','ch34',titles[chapter]);clock34();let duration={flightCinema:5,waterCinema:4,chainCinema:3.5,shiroBlast:3,blueFinish:6,lionFinish:3.5,arrows:5.5}[node.kind];game={kind:'cinema',start:t,duration};setGoal(node.kind==='blueFinish'?name+'の剣':node.kind==='arrows'?'五人の副会長':node.title);panel(node.kind==='arrows'?'五人の副会長':node.title.replaceAll('主人公',name),'',[],'演出中');}
function imageWhole(im,x=0,y=0,w=W,h=H){if(ready(im))drawFill(g,im,0,0,im.width,im.height,x,y,w,h)}
function bg34(n){
 const id=artFor(n),im=id==='keep8'?keep8:asset(id);
 if(id==='sky'||id==='festival'){
  const a=chapter===3?[1,0,2,3][n.art]:n.art;
  if(ready(im)){let sw=im.width/2,sh=2*Math.floor(im.height/4);drawFill(g,im,a%2*sw,Math.floor(a/2)*sh,sw,sh,0,0,W,H)}
  else imageWhole(chapter===3?skyReveal:keep8)
 }else imageWhole(im);
}
function drawPet(i,x,y,h){const [sx,sy,sw,sh]=petRects[i];g.drawImage(fest,sx,sy,sw,sh,x-h*sw/sh/2,y-h,h*sw/sh,h)}
function drawEnemy(art,x,y,h,view='default'){
 if(typeof art==='number')return drawPet(art,x,y,h);
 if(art==='wing'){const im=asset('raven-sprite');if(ready(im)){const ww=h*im.width/im.height;g.drawImage(im,x-ww/2,y-h,ww,h);return}}
 const boss=asset('boss-continuity');const tile=art==='thorn'?0:art==='wing'?1:art==='shiro'&&view==='front'?2:art==='shiro'&&view==='back'?3:-1;
 if(tile>=0&&ready(boss)){const sw=boss.width/2,sh=boss.height/2,ww=h*sw/sh;g.drawImage(boss,(tile%2)*sw+3,Math.floor(tile/2)*sh+3,sw-6,sh-6,x-ww/2,y-h,ww,h);return}
 let im=art==='thorn'?enemy8:asset('beasts'),r=art==='thorn'?[480,507,555,510]:art==='wing'?[669,24,728,684]:[1399,0,773,721];
 if(art==='thorn'){g.save();const a=g.createRadialGradient(x,y-h*.5,h*.24,x,y-h*.5,h*.68);a.addColorStop(0,'rgba(130,48,190,.26)');a.addColorStop(1,'transparent');g.fillStyle=a;g.fillRect(x-h*.7,y-h*1.2,h*1.4,h*1.4);g.restore()}
 if(ready(im)){let [a,b,w,z]=r;g.drawImage(im,a,b,w,z,x-h*w/z/2,y-h,h*w/z,h)}
}
function shade(alpha=.2){g.fillStyle='rgba(6,16,39,'+alpha+')';g.fillRect(0,0,W,H)}
function hud(s,x,y,w,p,col){g.fillStyle='#06172be0';g.fillRect(x,y,w,25);g.fillStyle=col;g.fillRect(x+3,y+3,(w-6)*clamp(p,0,1),19);battleText(s,x+w/2,y-12,34,'#fff8e2')}
function board(){g.fillStyle='#08182bba';g.fillRect(0,0,W,108);battleText(node.title,W/2,72,49,'#fff4cd')}
function spark(x,y,color,p){g.save();g.globalAlpha=Math.max(0,1-p);g.globalCompositeOperation='screen';for(let i=0;i<18;i++){let a=i*2.4,r=p*(90+i*17);glow(x+Math.cos(a)*r,y+Math.sin(a)*r,18+9*(1-p),color)}g.restore()}
function talkPaint(){
 if(storyCut())return;
 bg34(node);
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
// Cloud parallax for the existing flying sequence. No changes to lanes or hit tests.
let flightCloud34=null;
function flightCloudLayer34(age,front=false){
 if(reduced)return;
 if(!flightCloud34){
  const c=document.createElement('canvas');c.width=320;c.height=112;const d=c.getContext('2d');
  for(let i=0;i<11;i++){const x=38+i*24,y=58+12*Math.sin(i*1.9),r=25+8*Math.cos(i*1.6);
   const grad=d.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,'rgba(246,253,255,.68)');grad.addColorStop(.48,'rgba(214,235,255,.38)');grad.addColorStop(1,'rgba(186,217,255,0)');d.fillStyle=grad;d.fillRect(x-r,y-r,2*r,2*r)}
  flightCloud34=c;
 }
 g.save();
 // The near layer is limited to the image edges so obstacles and player stay clear.
 if(front){g.beginPath();g.rect(0,108,W,112);g.rect(0,805,W,136);g.clip()}
 const speed=front?160:50,span=W+620;
 for(let i=0;i<4;i++){const x=W+100-((age*(speed+i*9)+i*span*.29)%span+span)%span,y=front?(i%2?825:115)+Math.sin(i+age*.5)*20:250+i*133+Math.sin(age*.7+i)*18;
  g.globalAlpha=front?.42:.31;g.drawImage(flightCloud34,x,y,front?510:350,front?140:95)}
 g.restore()
}
function flightPaint(){const b=game,sky=asset('flight-bg'),sprites=asset('flight-party-sprites');
 const timing=b.slow?.58:1,travel=Math.min(1,b.age*timing/15),v=b.done?0:1;
 if(ready(sky)){
  const dw=W*1.28,dh=H*1.28;drawFill(g,sky,0,0,sky.width,sky.height,-(dw-W)*travel,-(dh-H)*.5,dw,dh);
 }
 if(!b.arrived&&!b.done)flightCloudLayer34(b.age*timing,false);
 // Foreground rush lines provide motion parallax. Illustrated boulders and
 // a single transparent party sprite replace the old polygons and portraits.
 if(!reduced&&!b.done){g.save();g.strokeStyle='#f3ffff';g.lineCap='round';for(let j=0;j<23;j++){const k=(b.age*(.65+j%5*.045)*timing+j*.618)%1,x=W+160-k*(W+340),y=150+(j*137)%690;g.globalAlpha=.12+.18*Math.sin(Math.PI*k);g.lineWidth=2+j%3;g.beginPath();g.moveTo(x,y);g.lineTo(x-70-j%4*26,y+2*Math.sin(j));g.stroke()}g.restore()}
 if(b.arrived){if(composedCut('03landing',row?2:0,1)){/* approved landing art, no obstacles */}else if(composedCut('03flight-party',row?3:1,1)){/* while loading */}}
 else if(ready(sprites)){
  const sw=sprites.width/2,sh=sprites.height/2;
  for(const o of b.obstacles){if(o.x<-180||o.x>W+180||o.hit)continue;const y=250+220*o.lane;g.save();g.translate(o.x,y);g.rotate(reduced?0:Math.sin(b.age*.8+o.lane)*.12);const split=o.lane===1?1:0,ww=split?245:260,hh=ww*sh/sw;g.drawImage(sprites,split*sw+2,sh+2,sw-4,sh-4,-ww/2,-hh/2,ww,hh);g.restore()}
  const bob=reduced?0:Math.sin(b.age*4)*6,ww=510,hh=ww*sh/sw;
  glow(365,b.y+35,120,'#9cfde02e');g.save();g.translate(360,b.y+bob);g.rotate(reduced?0:clamp((b.target-b.y)*.00035,-.07,.07));g.drawImage(sprites,row*sw+2,2,sw-4,sh-4,-ww/2,-hh/2,ww,hh);g.restore();
 }
 if(!b.arrived&&!b.done)flightCloudLayer34(b.age*timing,true);
 // Lightweight dedicated arcade HUD, not the narrative scene heading.
 g.fillStyle='#081d32b5';g.fillRect(0,0,W,104);battleText('風の道',167,55,45,'#fff6d7');
 hud('向こう岸まで',1110,64,480,b.arrived?1:clamp((b.distance||0)/4240,0,1),'#83e4cd');
 if(b.arrived){battleText('到着！',W/2,800,75,'#fff7d8');}else{battleText('回避 '+Math.max(0,b.passed-b.hits),845,55,39,'#fff8df');if(b.slow)battleText('ゆっくり飛行中',W/2,895,34,'#ecfaff');}
}

function waterPaint(){
 const b=game,bg=asset('watergame-bg'),alt=asset('watergame-states');if(b.done&&composedCut('03water',3,1))return;
 if(!ready(bg)||!ready(alt)){shade(.38);battleText('田んぼの水路を読み込み中…',W/2,H/2,48,'#fff6d7');return}
 imageWhole(bg);
 const A=b.valves[0],B=A&&b.valves[1],C=A&&b.valves[2];
 const region=pts=>{g.save();g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.clip();imageWhole(alt);g.restore()};
 if(!A)region([[480,352],[810,352],[810,415],[480,415]]);
 if(!B)region([[(A?1000:810),352],[1180,352],[1180,414],[(A?1000:810),414]]);
 if(!C)region([[780,A?525:396],[865,A?525:396],[865,679],[905,730],[930,941],[710,941],[722,731],[780,679]]);
 if(B)region([[1100,228],[1645,228],[1664,502],[1090,502]]);
 const gate=(x,y,open,vertical,txt)=>{g.save();g.translate(x,y);if(vertical)g.rotate(Math.PI/2);
  g.strokeStyle='#542e1d';g.lineWidth=11;g.beginPath();g.moveTo(-13,-35);g.lineTo(-13,35);g.moveTo(13,-35);g.lineTo(13,35);g.stroke();
  g.strokeStyle=open?'#49ddbc':'#e35e47';g.lineWidth=14;g.beginPath();g.moveTo(0,-32);g.lineTo(0,open?-13:32);g.stroke();g.restore();
  battleText(txt+' '+(open?'開':'閉'),x+(vertical?130:0),y-60,37,open?'#dcffee':'#ffd3b3');
 };
 if(!reduced){g.save();g.strokeStyle='#ecffff';g.lineWidth=4;g.globalAlpha=.8;g.setLineDash([13,34]);g.lineDashOffset=-t*75;
  const flow=(x,y,X,Y)=>{g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()};
  flow(335,378,A?815:480,378);if(A){flow(835,378,B?1125:1000,378);flow(821,410,821,C?690:525);}g.restore()}
 gate(480,378,b.valves[0],false,'A 水源');gate(1000,378,b.valves[1],false,'B 田んぼ');gate(821,525,b.valves[2],true,'C 崖側');
 g.fillStyle='#081d32c9';g.fillRect(0,0,W,92);battleText('田んぼに水を届けよう',W/2,48,48,'#fff6d7');
 battleText(B?'水が届いた！':'水がない！',1370,550,43,B?'#d9ffb2':'#ffe0bc');
 battleText(C?'崖へ流出中！':'流出を止めた！',815,825,45,C?'#ffc7b8':'#dbfff0');
}
function shiroAttack34(b,cx,cy,px,py){
 if(b.attackAt==null||reduced)return;
 const age=t-b.attackAt,p=clamp(age/1.1,0,1);if(age<0||age>1.15)return;
 const fromX=cx,fromY=cy-180,toX=b.attackMiss?px+(b.pos===1?-145:145):px,toY=b.attackMiss?py-65:py-125;
 const v=p<.22?0:clamp((p-.22)/.58,0,1),fade=Math.min(1,(1-p)*5);
 g.save();g.globalCompositeOperation='screen';g.globalAlpha=fade;
 if(p<.26){glow(fromX,fromY,65+160*p,'#c36cffbb');for(let i=0;i<8;i++){const a=t*8+i*TAU/8;glow(fromX+Math.cos(a)*75,fromY+Math.sin(a)*55,18,'#f5bfff')}}
 else if(b.attackKind===0){
  for(let i=0;i<3;i++){const q=clamp(v-i*.09,0,1),x=fromX+(toX-fromX)*q+Math.sin(q*Math.PI)*(i-1)*160,y=fromY+(toY-fromY)*q;
   const r=53+20*Math.sin(q*Math.PI);glow(x,y,r*2,'#b74bff99');g.strokeStyle='#f1b5ff';g.lineWidth=12;g.beginPath();g.moveTo(x-(toX-fromX)*.12,y-(toY-fromY)*.12);g.quadraticCurveTo(x-40,y-24,x,y);g.stroke();glow(x,y,r,'#ffdcff')}
 }else if(b.attackKind===1){const x=fromX+(toX-fromX)*v,y=fromY+(toY-fromY)*v;glow(x,y,100,'#d49cff88');for(let i=0;i<9;i++){g.strokeStyle=i%2?'#dabbff':'#f4dbff';g.lineWidth=5+i%3*3;g.beginPath();g.moveTo(fromX+(x-fromX)*.55+(i-4)*20,fromY+(y-fromY)*.55);g.lineTo(x+(i-4)*15,y);g.stroke()}}
 else {for(let i=0;i<3;i++){const q=clamp(v-i*.12,0,1);g.strokeStyle=i===0?'#fff1ff':'#c77aff';g.lineWidth=12-i*3;g.beginPath();g.ellipse(fromX,fromY,30+q*(Math.hypot(toX-fromX,toY-fromY)),20+q*220,Math.atan2(toY-fromY,toX-fromX),-.65,.65);g.stroke()}}
 if(v>.76){glow(toX,toY,140,b.attackGuard?'#9ef5ff':'#ffbaff');spark(toX,toY,b.attackGuard?'#d2f8ff':'#ff9cd4',Math.min(1,(v-.76)*4));if(b.attackGuard&&!b.attackMiss){g.strokeStyle='#d8faff';g.lineWidth=11;g.beginPath();g.ellipse(toX,toY,115,145,0,0,TAU);g.stroke()}}
 g.restore();
 if(p>.7&&b.attackResult)battleText(b.attackResult,clamp(px,250,W-250),Math.max(235,py-280),42,b.attackHit?'#ffada7':'#d1ffcc');
}
// The drum remains physically bound until chainCinema. Render metal links rather
// than an abstract line over the drum face. Four runs connect the outer rim.
function drumChains34(){
 g.save();
 const chains=[[310,76,654,364],[620,40,701,190],[1360,76,1020,362],[1070,40,975,190]];
 for(const [ax,ay,bx,by] of chains){
  const length=Math.hypot(bx-ax,by-ay),angle=Math.atan2(by-ay,bx-ax),count=Math.ceil(length/37);
  for(let i=0;i<=count;i++){
   const p=i/count,x=ax+(bx-ax)*p,y=ay+(by-ay)*p;
   g.save();g.translate(x,y);g.rotate(angle);const ry=i%2?8:15;
   g.lineWidth=12;g.strokeStyle='#170f25';g.beginPath();g.ellipse(0,0,25,ry,0,0,TAU);g.stroke();
   g.lineWidth=7;g.strokeStyle=i%2?'#564365':'#735483';g.stroke();
   g.lineWidth=2.5;g.strokeStyle='#b096c3';g.beginPath();g.ellipse(0,-1,23,Math.max(4,ry-2),0,Math.PI*1.05,Math.PI*1.9);g.stroke();g.restore();
  }
 }
 g.restore();
}
// Swirling, semi-transparent black magic wraps the entire festival lion, not
// its HP label. The body remains visible so the player knows who is being rescued.
let mistTexture34=null;
function mistBrush34(){
 if(mistTexture34)return mistTexture34;
 const c=document.createElement('canvas');c.width=192;c.height=192;const h=c.getContext('2d');
 for(let i=0;i<24;i++){const a=i*2.39996,r=68*(.25+(i%7)/10),x=96+Math.cos(a)*r,y=96+Math.sin(a)*r,z=26+(i%5)*5;
  const f=h.createRadialGradient(x,y,1,x,y,z);f.addColorStop(0,i%3===0?'rgba(115,45,151,.35)':'rgba(24,10,40,.40)');f.addColorStop(.45,'rgba(57,19,86,.25)');f.addColorStop(1,'rgba(34,5,65,0)');h.fillStyle=f;h.fillRect(x-z,y-z,z*2,z*2)}
 mistTexture34=c;return c;
}
function lionMist34(x,y,h,p,front){
 if(p<=0)return;
 const base=Math.max(.15,Math.pow(p,.7)),clock=reduced?0:t,im=mistBrush34();g.save();
 const count=front?22:14;
 for(let i=0;i<count;i++){let a=i*TAU/count+clock*(front?.52:-.24), rx=h*(.58+.10*Math.sin(i*2)), ry=h*(.48+.10*Math.cos(i*3));
  const xx=x+Math.cos(a)*rx, yy=y-h*.5+Math.sin(a)*ry;const z=h*(.34+.15*(.5+.5*Math.sin(clock*1.2+i)));
  g.save();g.translate(xx,yy);g.rotate(a+clock*.3);g.globalAlpha=base*(front?.48:.9);g.drawImage(im,-z/2,-z/2,z,z);g.restore();
 }
 // Thin, curling ribbons of violet in the black smoke: all around the silhouette.
 g.lineCap='round';g.globalAlpha=base*(front?.45:.62);
 for(let i=0;i<6;i++){const a=i*TAU/6+clock*.45,xx=x+Math.cos(a)*h*.59,yy=y-h*.52+Math.sin(a)*h*.48;
  g.strokeStyle=i%2?'#3d1a55':'#824db2';g.lineWidth=front?9:16;g.beginPath();g.moveTo(xx,yy);
  g.bezierCurveTo(xx+Math.sin(a)*62,yy-75,xx-Math.cos(a)*72,yy-45,xx+Math.sin(a)*28,yy-100);g.stroke()}
 g.restore();
}
function wideIslandMotion34(descending,age){
 // Same establishing illustration: waterfall spray and distant foreground clouds move at separate speeds.
 g.save();g.globalCompositeOperation='screen';const q=reduced?0:t;
 for(const [x,y,w,h] of [[.28,.57,.045,.11],[.40,.70,.06,.10],[.59,.71,.07,.13],[.72,.53,.035,.08]]){
  for(let i=0;i<8;i++){const f=(q*.8+i/8)%1;g.globalAlpha=.30*Math.sin(f*Math.PI);g.strokeStyle='#c9faff';g.lineWidth=2.5;g.beginPath();g.moveTo(W*(x+(i/8-.5)*w),H*(y+f*h));g.lineTo(W*(x+(i/8-.5)*w),H*(y+f*h+.026));g.stroke()}
 }
 if(descending){for(let i=0;i<3;i++){const f=(age*.28+i/3)%1;g.globalAlpha=.28*Math.sin(Math.PI*f);glow(W*(.24+i*.24),H*(.90-f*.24),140,'#dceeff')}}
 g.restore();
}
function magicalShock34(x,y,p,color,a=1){
 if(reduced||p<0||p>1)return;
 g.save();g.globalCompositeOperation='screen';g.globalAlpha=a*(1-p);
 glow(x,y,80+240*p,color);g.strokeStyle=color;g.lineWidth=22*(1-p)+3;
 for(let i=0;i<3;i++){const f=clamp(p-i*.10,0,1);g.beginPath();g.ellipse(x,y,30+f*530,15+f*230,0,0,TAU);g.stroke()}
 for(let i=0;i<24;i++){const a=i*2.39996,d=55+p*(170+i%5*50),u=x+Math.cos(a)*d,v=y+Math.sin(a)*d*.64;g.fillStyle=color;g.beginPath();g.moveTo(u,v);g.lineTo(u+Math.cos(a)*25*(1-p),v+Math.sin(a)*25*(1-p));g.lineTo(u+7,v+5);g.fill()}
 g.restore();
}
function heroArc34(x,y,dx,dy,p,color){
 if(reduced||p<0||p>1)return;
 g.save();g.translate(x+(dx-x)*p,y+(dy-y)*p);g.rotate(Math.atan2(dy-y,dx-x));g.globalCompositeOperation='screen';
 const a=Math.sin(p*Math.PI);g.globalAlpha=.84*a;const z=120+190*a;
 for(let i=0;i<3;i++){g.strokeStyle=i===1?'#f8ffff':color;g.lineWidth=[45,10,22][i]*a+2;g.beginPath();g.moveTo(-z,-90+i*24);g.quadraticCurveTo(z*.5,-150+i*18,z*.7,25);g.quadraticCurveTo(z*.5,90,-z*.8,100-i*20);g.stroke()}
 for(let i=0;i<18;i++){g.globalAlpha=(1-p)*.8;glow(-i*18,Math.sin(i*2)*70,9+i%3*4,color)}g.restore();
}
function battlePaint(){let b=game;if(chapter===4&&node.kind==='lion')drumChains34();shade(.22);board();let cx=1120,cy=760,px=405,py=850;const age=fx?t-fx.at:99;const strike=fx?.type==='sword'&&(!b.f.ring||fx.dmg>0)&&age<.65?Math.sin(Math.PI*age/.65):0;if(!b.f.ring&&!b.f.front){px+=strike*200;cy-=strike*25}
 if(b.f.front){cx=836;cy=650;px=836;py=887-strike*150;g.save();g.strokeStyle='#dcf4ff88';g.lineWidth=9;g.setLineDash([20,16]);g.beginPath();g.moveTo(836,540);g.lineTo(836,875);g.stroke();g.restore();if(age<.6&&fx?.type==='sword')glow(836,560,110,'#bfeeff')}
 if(b.f.ring){
  cx=840;cy=675;
  // Ground-level waypoints on the schoolyard, placed away from the fox's silhouette.
  const progress=reduced||b.moveAt==null?1:clamp((t-b.moveAt)/.55,0,1);
  const pos=[[840,865],[1360,735],[1165,565],[320,735]];
  const from=b.moveFrom??b.pos,to=b.pos;
  const curve=[[1190,865],[1370,595],[690,515],[320,865]];
  const point=(i,p)=>{const a=pos[i],z=pos[(i+1)%4],c=curve[i],q=1-p;return [q*q*a[0]+2*q*p*c[0]+p*p*z[0],q*q*a[1]+2*q*p*c[1]+p*p*z[1]]};
  [px,py]=progress>=1?pos[to]:point(from,progress);
  g.save();g.strokeStyle='#d3efff99';g.lineWidth=5;g.beginPath();g.moveTo(...pos[0]);for(let i=0;i<4;i++)g.quadraticCurveTo(...curve[i],...pos[(i+1)%4]);g.closePath();g.stroke();
  for(let i=0;i<4;i++){const [x,y]=pos[i];g.strokeStyle=i===b.pos?'#ffeb9e':'#8dc6d0';g.lineWidth=i===b.pos?5:3;g.beginPath();g.ellipse(x,y,36,13,0,0,TAU);g.stroke();}
  g.restore();
 }
 if((b.f.front||b.f.ring||chapter===4)&&b.attackAt!=null&&b.attackKind===1&&!reduced){const q=clamp((t-b.attackAt-.2)/.8,0,1),lunge=Math.sin(q*Math.PI)*.30;cx+=(px-cx)*lunge;cy+=(py-cy)*lunge;}
 const heroH=b.f.ring?210+clamp((py-565)/300,0,1)*125:b.f.front?310:430;
 if(b.f.ring){g.save();g.fillStyle='rgba(26,20,36,.34)';g.beginPath();g.ellipse(px,py-3,heroH*.22,heroH*.052,0,0,TAU);g.fill();g.restore()}
 const lion=chapter===4&&node.kind==='lion',enemyH=b.f.ring?390:b.f.front?380:470,mistP=b.enemy/b.f.hp;
 if(lion)lionMist34(cx,cy,enemyH,mistP,false);
 drawEnemy(b.f.art,cx,cy,enemyH,b.f.ring&&b.pos===2?'back':b.f.ring||b.f.front?'front':'default');
 if(lion)lionMist34(cx,cy,enemyH,mistP,true);
 // A successful sword strike advances briefly toward the target; a missed swing never creates target impact.
 const thrust=b.f.ring&&b.pos===2&&fx?.type==='sword'&&fx.dmg&&!reduced?Math.sin(Math.PI*clamp(age/.6,0,1))*.23:0;
 ch2Hero(px+(cx-px)*thrust,py+(cy-py)*thrust,heroH,fx&&t-fx.at<.45?1:0);
 if(b.f.ring){for(const [i,x,y] of [[0,840,910],[1,1450,773],[2,1265,595],[3,225,773]])battleText(['正面','右','背後','左'][i],x,y,32,i===b.pos?'#ffed98':'#fff5cf')}
 shiroAttack34(b,cx,cy,px,py);
 if(fx?.type==='guard'&&age<.7){g.save();g.strokeStyle='#bdedff';g.lineWidth=9;g.beginPath();g.ellipse(px,py-215,150+age*60,210+age*50,0,0,TAU);g.stroke();g.restore()}
 if(b.f.ring&&fx?.type==='sword'&&!fx.dmg&&age<.9)battleText('呪印に届かない！',clamp(px,260,W-260),Math.max(265,py-240),37,'#ffe7bf');
 if(fx?.dmg>0&&age<.8)battleText('−'+fx.dmg,b.f.thread?cx-160:cx,b.f.thread?cy-65-age*50:cy-440-age*50,58,'#fff4b0');
 if(b.f.ring&&b.pos===2&&!b.done){battleText('黒い呪印が見えた！',850,240,35,'#e6bdff')}
 if(chapter===4){drawPet(0,170,850,210);drawPet(1,340,915,180);drawPet(2,570,910,155);if(ready(monsters)){const [u,v,w,h]=marshEnemies[1].art;glow(270,540,90,'#ffeaa777');g.drawImage(monsters,u,v,w,h,205,465,130,130*h/w)}}else if(!b.f.ring&&!b.f.front){let ids=b.f.art==='thorn'?[0,1]:[3,2];for(let j=0;j<ids.length;j++)drawHead(g,ids[j],true,60+j*145,220,135)}
 hud(name,80,160,510,b.hp/b.max,'#72e5b3');hud(b.f.front?'守りの見極め':b.f.thread?'黒い糸の魔力':b.f.name+'・黒い魔力',1080,160,510,b.f.front?b.turn/3:b.enemy/b.f.hp,'#f381a1');
 if(!b.done&&!b.waiting){
  const k=b.attackCount%3, label=b.f.front||b.f.ring?attackNames34[k]:['黒い魔力弾','突進','衝撃波'][k], imminent=b.remaining<=1.5;
  box(590,93,492,60,'#152138eb',15,imminent?'#ffd77a':'#9bb4cc');
  battleText((imminent?'予兆！ ':'次の攻撃：')+label,836,133,34,imminent?'#ffe19a':'#e6e8f5');
  box(655,157,362,12,'#20364c',6);box(655,157,Math.max(1,362*(1-clamp(b.remaining/(b.easy?5.2:3.65),0,1))),12,imminent?'#ffca6b':'#8cb9d5',6);
  if(b.guard)battleText('盾を構えた',clamp(px,200,W-200),Math.max(265,py-heroH-25),30,'#b9f9ff');
 }
 if(fx?.dmg>0&&age<.85){const q=age/.85,tx=b.f.thread?cx-150:b.f.ring?cx-30:cx,ty=b.f.thread?cy-80:b.f.ring?cy-245:cy-220;
  if(q<.58)heroArc34(px,py-heroH*.5,tx,ty,clamp(q/.58,0,1),fx.color);
  if(q>.22)magicalShock34(tx,ty,clamp((q-.22)/.78,0,1),fx.color,.72);
 }else if(fx?.type==='guard'&&age<.7)magicalShock34(px,py-heroH*.48,age/.7,'#aceaff',.25);
 if(fx?.type==='ally'&&t-fx.at<1.2&&!reduced){
  const p=(t-fx.at)/1.2,opacity=Math.min(1,p*7,(1-p)*5);
  if(eventCut(node.kind,opacity)){
   g.save();g.globalAlpha=opacity;battleText(b.f.ally,W/2,824,62,'#fff2be');g.restore();
  }
 }
}
function rhythmPaint(){const b=game;if(b.done&&composedCut('04drum-chain',2,1))return;drumChains34();shade(.22);board();drawPet(0,420,810,460);drawPet(2,1260,815,420);let p=b.stage?clamp((t-b.at)/.8,0,1):0;g.strokeStyle='#fff0a2';g.lineWidth=6;g.beginPath();g.moveTo(430,480);g.lineTo(1250,480);g.stroke();glow(430+820*p,480,85,b.stage&&p===1?'#c8ffff':'#ffc45f');battleText(b.stage?(p===1?'鈴！':'音が届くまで待とう'):'太鼓！',836,260,68,'#fff3c3');for(let i=0;i<4;i++){g.fillStyle=i<b.score?'#fff0a2':'#605267';g.beginPath();g.arc(685+i*100,780,28,0,TAU);g.fill()}}
function keyframe34(i,zoom=1,topCrop=0){const im=asset('climax');if(!ready(im))return false;const sw=im.width/2,sh=2*Math.floor(im.height/4);const sy=Math.floor(i/2)*sh;g.save();drawFill(g,im,i%2*sw+2,sy+2,sw-4,sh-4-topCrop,W*(1-zoom)/2,H*(1-zoom)/2,W*zoom,H*zoom);g.restore();return true}
// Ch.3/4 movie direction: each shot is a separate beat, with independent
// moving characters, energy and impact layers. The authored pictures stay intact.
function cinemaPaint(){
 const b=game,k=node.kind,p=clamp((t-b.start)/(reduced?Math.min(2,b.duration):b.duration),0,1),m=reduced?0:1;
 const shot=(id,tile,z=1,dx=0)=>composedCut(id,tile,z,dx);
 const flash=(a,col='#ecfaff')=>{if(!m||a<=0)return;g.save();g.globalAlpha=Math.min(.52,a);g.fillStyle=col;g.fillRect(0,0,W,H);g.restore()};
 if(k==='flightCinema'){
  const bg=asset('flight-bg'),spr=asset('flight-party-sprites');
  if(p<.22){shot('03flight-party',2*row,1+m*p*.3);magicalShock34(W*.57,H*.66,p/.22,'#a9ffd0',.55);}
  else if(p<.80&&ready(bg)&&ready(spr)){
   const q=(p-.22)/.58,ww=W*1.28,hh=H*1.28;
   drawFill(g,bg,0,0,bg.width,bg.height,-(ww-W)*q,-(hh-H)*.5,ww,hh);
   flightCloudLayer34((t-b.start)*1.1,false);
   const sw=spr.width/2,sh=spr.height/2,r=510+m*80*Math.sin(q*Math.PI),h=r*sh/sw;
   const x=W*(.30+.39*q),y=H*(.56-.10*Math.sin(q*Math.PI))+m*12*Math.sin(t*6);
   g.save();g.translate(x,y);g.rotate(m*.06*Math.sin(q*TAU));g.drawImage(spr,row*sw+2,2,sw-4,sh-4,-r/2,-h/2,r,h);g.restore();
   if(m){g.save();g.globalCompositeOperation='screen';for(let i=0;i<28;i++){let f=(q*2.8+i*.618)%1,xx=W*(1-f),yy=100+i*113%(H-160);g.globalAlpha=.36*Math.sin(Math.PI*f);g.strokeStyle=i%3?'#b9fbe1':'#fff7ce';g.lineWidth=3+i%4;g.beginPath();g.moveTo(xx,yy);g.quadraticCurveTo(xx-105,yy+40,xx-210,yy+16);g.stroke()}g.restore()}
   flightCloudLayer34((t-b.start)*1.1,true);
  }else if(p>=.80){shot('03landing',2*row,1+m*.06*Math.exp(-(p-.8)*14));magicalShock34(W*.55,H*.84,(p-.8)/.2,'#b8f5c8',.35);}
  else shot('03flight-party',1+2*row,1+m*.10*p);
  return;
 }
 if(k==='waterCinema'){
  if(p<.20){shot('03thorn',1,1+m*.04*p);if(m)glow(W*.32,H*.36,100+100*p,'#ff823f95')}
  else if(p<.59){shot('03thorn',2,1+m*.045*Math.sin(p*TAU));const q=(p-.20)/.39;heroArc34(W*.22,H*.46,W*.59,H*.36,q,'#ffb65b');magicalShock34(W*.58,H*.37,q,'#dcfaff',.6)}
  else {shot('34audit-a',3,1+m*.04*(1-p));if(m){for(let i=0;i<14;i++){let q=((p-.59)*2.5+i/14)%1,x=W*(.12+.65*q),y=H*(.74-.17*q);g.save();g.globalAlpha=.6*Math.sin(q*Math.PI);glow(x,y,12,'#b8ffff');g.restore()}}}
  return;
 }
 if(k==='chainCinema'){
  if(p<.36){shot('04chain-release',0,1+m*.045*p);if(m)glow(W*.58,H*.36,60+190*p,'#d9ffffaa');}
  else if(p<.52){shot('04chain-release',0,1+m*.06,m*8*Math.sin(p*140));const q=(p-.36)/.16;heroArc34(W*.22,H*.71,W*.64,H*.32,q,'#a5ffff');magicalShock34(W*.61,H*.34,q,'#d9ffff',.8);flash(.42*Math.sin(q*Math.PI))}
  else {shot('04chain-release',1,1+m*.04*Math.sin(p*Math.PI));const q=clamp((p-.52)/.48,0,1);magicalShock34(W*.5,H*.44,q,'#ffdc8c',.7);if(m){for(let i=0;i<18;i++){const a=i*2.4,x=W*.52+Math.cos(a)*(50+q*430),y=H*.42+Math.sin(a)*q*320+q*q*140;g.save();g.translate(x,y);g.rotate(a+q*4);g.globalAlpha=(1-q)*.75;g.strokeStyle='#48304e';g.lineWidth=8;g.beginPath();g.ellipse(0,0,17,9,0,0,TAU);g.stroke();g.restore()}}}
  if(b.drumStruck)battleText('ドーーーン！！',W/2,H*.80,104,'#fff4ba');
  return;
 }
 if(k==='shiroBlast'){
  if(p<.25){shot('03shiro-$',2,1+m*.06*p);if(m){glow(W*.72,H*.50,100+220*p,'#b95affbb');magicalShock34(W*.72,H*.50,p/.25,'#d580ff',.45)}}
  else if(p<.82){shot('03shiro2',3,1+m*.05,m*12*Math.sin(p*110)*Math.max(0,1-p));const q=(p-.25)/.57;heroArc34(W*.74,H*.43,W*.22,H*.67,q,'#ca68ff');magicalShock34(W*.24,H*.67,clamp(q,0,1),'#edb0ff',.65);flash(.35*Math.sin(q*Math.PI),'#f1caff')}
  else {shot('03school-finish-$',0,1+m*.035*(1-p));if(m)glow(W*.80,H*.39,110,'#ab56ff75')}
  return;
 }
 if(k==='blueFinish'){
  if(p<.22){shot('03school-finish-$',1,1+m*.08*p/.22);if(m){const q=p/.22;for(let i=0;i<15;i++){const a=i*2.4+q*1.8,r=(1-q)*220+32;glow(W*.75+Math.cos(a)*r,H*.40+Math.sin(a)*r,13,'#b9ffff')}glow(W*.75,H*.40,120+q*170,'#b4f9ffaa')}}
  else if(p<.44){shot('03shiro-team',2*row,1+m*.025);if(m){const q=(p-.22)/.22;for(const [x,y,col] of [[.18,.35,'#aceaff'],[.46,.21,'#baffb3'],[.76,.27,'#ffe29b']]){heroArc34(x*W,y*H,W*.55,H*.51,q,col)}magicalShock34(W*.55,H*.51,q,'#c6ffff',.45)}}
  else if(p<.70){shot('03shiro-team',1+2*row,1+m*.06,m*10*Math.sin(p*120)*(1-p));const q=(p-.44)/.26;heroArc34(W*.30,H*.60,W*.72,H*.43,q,'#73eaff');magicalShock34(W*.70,H*.43,q,'#c3ffff',.8);flash(.49*Math.sin(q*Math.PI));battleText('蒼光一閃',W/2,H*.85,92,'#bff8ff')}
  else if(p<.84){shot('03school-finish-$',2,1+m*.055*(1-p));const q=(p-.70)/.14;magicalShock34(W*.70,H*.42,q,'#efc4ff',.9);if(m)for(let j=0;j<19;j++){let a=j*2.4,d=70+q*290;g.save();g.globalAlpha=1-q;g.fillStyle='#b477d5';g.translate(W*.70+Math.cos(a)*d,H*.42+Math.sin(a)*d);g.rotate(a);g.fillRect(-5,-9,9,17);g.restore()}}
  else {shot('03shiro-relief',2*row,1+m*.025*(1-p));if(m)glow(W*.66,H*.54,70,'#fff0c65c')}
  return;
 }
 if(k==='lionFinish'){
  if(p<.25){shot('04lion',2,1+m*.05*p);magicalShock34(W*.51,H*.62,p/.25,'#ffe7a0',.65)}
  else if(p<.72){shot('04courage-$',1,1+m*.06,m*7*Math.sin(p*130));const q=(p-.25)/.47;heroArc34(W*.22,H*.67,W*.73,H*.40,q,'#92eeff');magicalShock34(W*.70,H*.45,q,'#e1b2ff',.85);flash(.44*Math.sin(q*Math.PI));battleText('蒼光一閃',W/2,H*.85,92,'#c1ffff')}
  else {shot('04lion',3,1+m*.03*(1-p));const q=(p-.72)/.28;lionMist34(W*.58,H*.77,H*.58,1-q,true);magicalShock34(W*.61,H*.50,q,'#ffdfa0',.55)}
  return;
 }
 if(k==='arrows'){
  if(p<.26){shot('04ending-new',0,1+m*.05*p);if(m)for(let i=0;i<6;i++){const q=(p/.26+i/6)%1;heroArc34(W*(.08+i*.14),-120,W*(.24+i*.09),H*.6,q,'#b365ff')}}
  else if(p<.74){shot('34audit-c',2,1+m*.065*Math.sin(p*Math.PI));const q=(p-.26)/.48;for(let i=0;i<5;i++){const cols=['#ff765c','#9fe7ff','#d8a6ff','#ffe56e','#9bffb9'];magicalShock34(W*(.16+i*.17),H*.46,clamp(q*1.4-i*.08,0,1),cols[i],.55);}flash(.38*Math.max(0,1-Math.abs(q-.85)*6));}
  else {shot('04ending-new',2,1+m*.10*(1-p));const q=(p-.74)/.26;for(let i=0;i<5;i++){const a=-2.85+i*.63,r=80+q*690;g.save();g.globalAlpha=1-q*.7;glow(W*.50+Math.cos(a)*r,H*.48+Math.sin(a)*r,48,['#ff835d','#b2e4ff','#d0a4ff','#ffe26c','#80ffaf'][i]);g.restore()}flash(.4*(1-q))}
  return;
 }
}

let prewarm34=-1;
render=function(){if(chapter<3){document.documentElement.setAttribute('data-ch34','false');if(chapter===2&&storyStage==='together'&&prewarm34!==row){prewarm34=row;prefetchCuts(3,0)}return old.render();}g.save();g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.fillStyle='#08243a';g.fillRect(0,0,W,H);
 if(!node){imageWhole(asset(chapter===3?'island':'cavern'));shade(.22);battleText(titles[chapter]+'　完',W/2,460,75,'#fff4cc');g.restore();return}
 if(!game){talkPaint();g.restore();return}bg34(node);if(game.kind==='flight')flightPaint();else if(game.kind==='water')waterPaint();else if(game.kind==='battle')battlePaint();else if(game.kind==='rhythm')rhythmPaint();else if(game.kind==='cloudBeat')cloudPaint();else if(game.kind==='lanternWind')lanternPaint();else if(game?.kind==='cinema')cinemaPaint();else if(game.kind==='defend')defendPaint();else if(game.kind==='chain')chainPaint();g.restore()};
step=function(dt){old.step(dt);if(chapter>=3){if(typeof playing!=='undefined'&&(!playing||document.hidden))stopFx34();syncSky34();talkCue34()}if(chapter<3||!game||gal.open||$('journal').open||$('mapDialog').open||document.hidden)return;if(game.kind==='flight')flightTick(dt);if(game.kind==='battle')tickBattle34(dt);if(game?.kind==='battle'&&game.attackAt!=null){const age=t-game.attackAt;if(age>=.2&&game.attackSound===0){game.attackSound=1;sound34(game.attackKind===1?'Wind':'Transform',.56)}if(age>=.84&&game.attackSound===1){game.attackSound=2;sound34(game.attackGuard?'Bridge-Shield':'Cliff-Collapse',.5)}}if(game?.kind==='cinema'&&['blueFinish','chainCinema','lionFinish'].includes(node.kind)&&!game.struck&&t-game.start>(reduced?.45:game.duration*({blueFinish:.44,chainCinema:.36,lionFinish:.25}[node.kind]))){game.struck=true;sound34('Sword',.85)}if(game?.kind==='cinema'&&node.kind==='chainCinema'&&!game.drumStruck&&t-game.start>(reduced?1.5:game.duration*.53)){game.drumStruck=true;playTaiko(.95)}if(game?.kind==='cinema'&&t-game.start>(reduced?Math.min(2,game.duration):game.duration))advance();if(game?.kind==='rhythm'&&!game.done&&game.stage===1&&!game.assist&&t-game.at>3.1){game.stage=0;game.miss++;if(game.miss>=2)game.assist=true;rhythmPanel()}};
document.addEventListener('keydown',e=>{if(chapter>=3&&game?.kind==='flight'&&['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();steer(e.key==='ArrowUp'?-1:1)}});
// Chapter 3/4 location, route map, journal and gallery. All earlier chapters retain their existing UI.
function clock34(){
 const place=node?.place|| (chapter===3?'片柳小学校・地下への入口':'片柳小学校・校庭');
 text('clockLine',place.startsWith('現実の御蔵')?place.replace('・','　｜　'):place.startsWith('異世界の御蔵')?place.replace('・','　｜　'):place==='空の城'?'異世界　｜　空の城':'異世界の御蔵　｜　'+place);
 $('clockLine').hidden=false;
}
const route34={
 3:[['薬師堂から学校への道',0,0,180,450],['大断崖・空の道',1,3,515,310],['水路・田んぼ',4,6,845,490],['片柳小学校・校門',7,14,1170,300],['地下への入口',15,15,1490,510]],
 4:[['地下への入口',0,0,180,320],['大太鼓の間',1,8,580,560],['現実・片柳公民館',9,9,580,235],['大太鼓の間',10,11,580,560],['片柳小学校',12,12,1030,560],['空の城',13,13,1030,235],['片柳小学校・校庭',14,16,1470,550]]
};
function where34(){const items=route34[chapter],p=node?ix:books[chapter].length-1;return items.findIndex(v=>p>=v[1]&&p<=v[2])}
function map34(){
 const cv=$('mapCanvas'),d=cv.getContext('2d'),items=route34[chapter],at=where34();
 d.fillStyle='#082c40';d.fillRect(0,0,W,H);
 const grad=d.createLinearGradient(0,0,W,H);grad.addColorStop(0,'#173e55');grad.addColorStop(1,'#092a3c');d.fillStyle=grad;d.fillRect(24,24,W-48,H-48);
 d.strokeStyle='#bca66e';d.lineWidth=3;d.strokeRect(24,24,W-48,H-48);
 const label=(v,x,y,size=36,col='#f2e4bb')=>{d.fillStyle=col;d.font='700 '+size+'px "Noto Sans CJK JP", sans-serif';d.textAlign='center';d.textBaseline='middle';d.fillText(v,x,y)};
 label(titles[chapter]+'　道しるべ',W/2,76,48);label('物語の移動経路（地形の縮尺ではありません）',W/2,127,26,'#a5c6cc');
 const edges=chapter===3?[[0,1],[1,2],[2,3],[3,4]]:[[0,1],[1,2],[1,4],[4,5],[4,6]];
 for(const [a,b] of edges){const p=items[a],q=items[b];d.strokeStyle=Math.min(a,b)<=at?'#9ec8c6':'#566a76';d.lineWidth=10;d.setLineDash(a===1&&b===2||a===4&&b===5?[14,14]:[]);d.beginPath();d.moveTo(p[3],p[4]);d.lineTo(q[3],q[4]);d.stroke()}
 d.setLineDash([]);
 const drawn=new Set();for(let i=0;i<items.length;i++){
  const [title,st,en,x,y]=items[i],key=x+':'+y;if(drawn.has(key))continue;drawn.add(key);
  const indices=items.map((v,k)=>v[3]===x&&v[4]===y?k:-1).filter(k=>k>=0);
  const current=indices.includes(at),visited=indices.some(k=>k<at);
  d.fillStyle=current?'#ffcf72':visited?'#8bc7bd':'#354d60';d.strokeStyle=current?'#fff4ca':'#96b1b9';d.lineWidth=current?7:3;d.beginPath();d.arc(x,y,current?32:23,0,TAU);d.fill();d.stroke();
  // The upper branch's dashed route passes behind its name: mask that small area.
  if(chapter===4&&y===235){d.font='700 28px "Noto Sans CJK JP", sans-serif';const tw=d.measureText(title).width;d.fillStyle='#123548';d.fillRect(x-tw/2-7,y+48,tw+14,37)}
  label(title,x,y+66,28,current?'#ffe7a4':'#d6e6e5');if(current)label('現在地',x,y-57,31,'#ffda83');
 }
 label('● 現在地　　● 通過済み　　○ この先（物語上の道しるべ）',W/2,855,29,'#d4e8e3');
 $('mapDialog').showModal();
 text('mapCaption','現在地：'+(node?.place||'章末')+'　｜　'+(node?.title||titles[chapter]));
}
showRouteDialog=function(){if(chapter<3)return old.showRouteDialog();map34()};$('mapBtn').onclick=showRouteDialog;
function objective34(){
 if(!node)return chapter===3?'第３章クリア。地下へ進もう。':'第４章クリア。行方不明の副会長たちを迎えに行こう。';
 if(chapter===3){if(ix<=3)return '仲間の力で崩れた道を渡り、学校へ向かおう。';if(ix<=6)return '水路を取り戻し、学校へ急ごう。';if(ix<=13)return 'シロネを操る黒い魔力を断ち、助けよう。';if(ix===14)return 'シロネを救出した！　学校の地下への入口を探そう。';return '大太鼓の音を手がかりに、地下へ進もう。'}
 if(ix<=2)return '精霊隊と大太鼓の間へ。祭り獅子に何が起きたか確かめよう。';
 if(ix<=5)return '仲間と連携して祭り獅子の黒い魔力に立ち向かおう。';
 if(ix<=8)return 'リンと力を合わせ、太鼓と鈴の音をつなごう。';
 if(ix===9)return '現実の御蔵からの返事を見届けよう。';
 if(ix<=11)return '返事の力で弱まった鎖を断ち切ろう。';
 if(ix===12)return '御蔵の変化を確かめよう。';
 if(ix<=15)return '空からの攻撃を防ぎ、みんなを守ろう。';
 return '五人の副会長の行方を確かめ、迎えに行こう。';
}
const book34Old=$('book').onclick;
$('book').onclick=()=>{if(chapter<3)return book34Old();text('subject',node?.title||titles[chapter]);text('log',titles[chapter]+'　｜　'+name+'　Lv.'+growth.level+'\n現在地：'+(node?.place||'章末')+'\n\n目標：'+objective34()+(growth.blueFlash?'\n習得：蒼光一閃':''));text('access','会話は表示中のセリフから、戦闘は開始地点から再開します。');$('routeTab').hidden=false;$('routeTab').onclick=()=>{$('journal').close();showRouteDialog()};$('pace').hidden=true;$('journal').showModal()};
const extra34={
 'シロネ':['学校を守る精霊。黒い魔力に操られていた。','shiro'],
 'ポン太':['太鼓の精霊。力強い音で仲間を励ます。',0],
 'ハネ':['扇の精霊。風を起こして仲間を助ける。',1],
 'ほたる丸':['小さな光で暗い場所を照らす精霊。','firefly'],
 'リン':['鈴の精霊。小さな音と返事を大切にしている。',2],
 '祭り獅子':['大太鼓の間に現れる精霊。帰る場所を探している。',5]
};
function discover34(){const seen=new Set(growth.ch34Met||[]);for(let ch=3;ch<=chapter;ch++){const end=ch<chapter||!node?books[ch].length:ix+1;for(let j=0;j<end;j++){const n=books[ch][j],limit=ch===chapter&&node&&j===ix&&n.kind==='talk'?lineNo+1:n.lines?.length||0;for(const [a] of (n.lines||[]).slice(0,limit))if(extra34[a])seen.add(a)}}return [...seen]}
function extraArt34(n){const id=extra34[n][1];return id==='shiro'?[asset('beasts'),[1399,0,773,721]]:id==='firefly'?[monsters,marshEnemies[1].art]:[fest,petRects[id]]}
function extraPortrait34(ctx,n,size){const [im,rect]=extraArt34(n);
 if(!ready(im)){ctx.fillStyle='#295467';ctx.fillRect(0,0,size,size);ctx.font='bold 24px sans-serif';ctx.fillStyle='#dce9ef';ctx.textAlign='center';ctx.fillText('読込中',size/2,size/2+8)}
 afterImage34(im,()=>{ctx.clearRect(0,0,size,size);square(ctx,im,...rect,0,0,size)})
}
function extraPage34(n){quietPage();gridPages.hidden=true;$('galBody').hidden=false;text('galTitle',n);text('galText',extra34[n][0]);const cv=$('galCanvas'),ctx=cv.getContext('2d'),[im,rect]=extraArt34(n);ctx.fillStyle='#123c50';ctx.fillRect(0,0,cv.width,cv.height);afterImage34(im,()=>{if(!gal.open||$('galBody').hidden||$('galTitle').textContent!==n)return;ctx.fillStyle='#123c50';ctx.fillRect(0,0,cv.width,cv.height);const [x,y,w,h]=rect,scale=Math.min(cv.width*.78/w,cv.height*.91/h);ctx.drawImage(im,x,y,w,h,(cv.width-w*scale)/2,(cv.height-h*scale)/2,w*scale,h*scale)});$('galActions').replaceChildren(pageButton('図鑑に戻る',listPages,'alt'));}
listPages=function(){old.listPages();if(chapter<3)return;const names=discover34(),h=document.createElement('h3');h.textContent='第３章・第４章で出会った仲間';gridPages.append(h);for(const n of Object.keys(extra34)){const known=names.includes(n),b=pageButton(known?n:'まだ会っていない',()=>extraPage34(n));b.disabled=!known;if(known){const cv=document.createElement('canvas');cv.width=cv.height=112;extraPortrait34(cv.getContext('2d'),n,112);b.prepend(cv)}gridPages.append(b)}text('galTitle','仲間図鑑　'+(ordinary.filter((_,i)=>!!(growth.met&(1<<i))).length+names.length)+' / '+(14+Object.keys(extra34).length))};
window.chapter34QA={cut:()=>activeCut(),state:()=>({kind:node?.kind,scene:node?.sceneId,game:game&&{...game}}),counts:()=>Object.fromEntries([3,4].map(x=>[x,{nodes:books[x].length,lines:books[x].reduce((s,n)=>s+(n.lines?.length||0),0),events:books[x].filter(n=>n.kind!=='talk').map(n=>n.kind)}]))};
})();
