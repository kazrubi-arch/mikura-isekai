const fs=require('fs'),vm=require('vm'),assert=require('assert');
const root=require('path').resolve(__dirname,'..')+'/';
const dummy=new Proxy({}, {get:(o,k)=>k==='createRadialGradient'?()=>({addColorStop(){}}):()=>{}});
const el={};const elements=id=>el[id]||=( {textContent:'',hidden:false,open:false,width:300,height:300,getContext:()=>dummy} );
let buttons=[],errors=[],savedStates=[];
function Img(){this.complete=true;this.naturalWidth=1672;this.width=1672;this.height=941}
const ctx={console,Image:Img,URLSearchParams,location:{search:'?preview=34'},document:{hidden:false,addEventListener(){}},window:{},g:dummy,W:1672,H:941,TAU:Math.PI*2,chapter:0,phase:'',scene:'',name:'ヒナ',row:0,inStory:false,fight:null,growth:{},saved:null,minutes:1050,loc:'',t:0,lineTime:0,lineNo:0,lines:[],after:null,reduced:false,gal:{open:false},fest:new Img(),keep8:new Img(),enemy8:new Img(),c:{},folios:['炎の副会長','氷の副会長','漆黒の副会長','雷の副会長','風の副会長','総務部長','広報部長','会計部長','防災部長','体育部長','福祉環境部長','文化部長'].map(a=>[a]),$:elements,clamp:(x,a,b)=>Math.max(a,Math.min(b,x)),text:(id,s)=>elements(id).textContent=s,setGoal(){},showClock(){},set(a,b){ctx.phase=a;ctx.scene=b},panel(a,s,b=[],n){buttons=b;ctx.actor=a;ctx.speech=s},checkpoint(){ctx.saved=JSON.parse(JSON.stringify({name:ctx.name,row:ctx.row,growth:ctx.growth}));savedStates.push(ctx.saved)},saveStory(id){ctx.storyStage=id;ctx.growth.storyStage=id;ctx.growth.storyChapter=ctx.chapter;ctx.checkpoint()},talk(l,done){ctx.phase='talk';ctx.lines=l;ctx.lineNo=0;ctx.after=done;ctx.showLine()},stats:()=>({max:118,power:5}),render(){},step(dt){ctx.t+=dt},resume(){},curtain0(){ctx.chapter=0},finishTwoNew(){ctx.chapter=2},showLine(){},next(){},soundtrack(){return 0},showRouteDialog(){},portrait(){},square(){},drawFill(){},drawHead(){},battleText(){},glow(){},tinyMinamo(){},ch2Hero(){},drumSound(){},openGallery(){},setTimeout(f){f()}};
vm.createContext(ctx);for(const f of ['chapters/chapter34.js','chapters/chapter34-cuts.js','js/chapter34.js'])vm.runInContext(fs.readFileSync(root+f,'utf8'),ctx,{filename:f});
console.log('COUNTS',JSON.stringify(ctx.window.chapter34QA.counts()));
const click=(x)=>{const a=buttons.find(b=>b[0]===x);assert(a,'missing '+x+' '+buttons.map(b=>b[0]));a[1]()};
const hero=process.argv.includes('--sora')?'ソラ':'ヒナ';
ctx.curtain0();click(hero+'で第３章から');
const seen=[],moved=new Set(),actual=[];
for(let i=0;i<1500;i++){
 ctx.render();let id=ctx.storyStage;if(!seen.includes(id)){seen.push(id);console.log(id,ctx.actor)}
 const names=buttons.map(b=>b[0]);
 if(id==='end4')break;
 if(names.includes('第４章へ進む'))click('第４章へ進む');
 else if(names.some(x=>x.startsWith('次へ'))){assert(ctx.window.chapter34QA.cut(),'missing visual mapping '+id+' line '+ctx.lineNo);actual.push([ctx.chapter,ctx.actor,ctx.speech]);click(names.find(x=>x.startsWith('次へ')))}
 else if(names.includes('上へ')){click('ゆっくり飛ぶ');for(let j=0;j<450;j++)ctx.step(.1)}
 else if(names.includes('水門 A　閉'))click('水門 A　閉');
 else if(names.includes('水門 B　閉'))click('水門 B　閉');
 else if(names.includes('流れを確認'))click('流れを確認');
 else if(names.includes('回り込む')&&!moved.has(id)){click('回り込む');click('回り込む');moved.add(id)}
 else if(names.includes('剣で攻撃'))click(names.includes('回復')?'回復':names.includes('回り込む')?'剣で攻撃':(i%3===0?'防御':i%3===1?'剣で攻撃':names[2]));
 else if(names.includes('続ける'))click('続ける');
 else if(names.includes('演出をスキップ')){for(let j=0;j<65;j++)ctx.step(.1)}
 else if(names.includes('進む'))click('進む');
 else if(names.includes('太鼓をたたく')){click('ゆっくり合わせる');for(let j=0;j<4;j++)click('太鼓をたたく')}
 else if(names.includes('そっと扇ぐ')){let m=ctx.window.chapter34QA;let targets=[2,1,3,2],levels=3;for(let target of targets){while(levels>target){click('風を弱める');levels--}while(levels<target){click('風を強める');levels++}click('そっと扇ぐ')}}
 else if(names.includes('太鼓')){click('ゆっくりモード');for(let j=0;j<4;j++){click('太鼓');click('鈴')}}
 else throw Error('stalled '+id+' '+names);
}
assert.equal(ctx.storyStage,'end4');assert(ctx.growth.blueFlash);
let approved=vm.runInContext('chapter34Script',ctx);
for(const ch of [3,4]){
 const want=approved[ch].split('\n').filter(l=>!l.startsWith('@')&&!l.startsWith('!')).map(l=>l.split('|'));
 const got=actual.filter(a=>a[0]===ch).map(a=>[a[1]===hero?'主人公':a[1],a[2]]);
 assert.deepStrictEqual(got,want);console.log('DIALOGUE VERIFIED',ch,got.length)
}
ctx.resume();assert.equal(ctx.storyStage,'end4');console.log('PASS',seen.length,'checkpoints',savedStates.length,'level',ctx.growth.level,'blueFlash',ctx.growth.blueFlash);
