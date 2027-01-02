const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname,'..');
const ctx=vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(root,'chapters/chapter34-cuts.js'),'utf8'),ctx);
const keys=vm.runInContext(`Array.from(new Set([...Object.values(cuts34).flatMap(c=>Object.values(c).flatMap(a=>a.map(s=>s[1]))),...Object.values(eventCuts34).flatMap(c=>Object.values(c).map(s=>s[0])),'34fix'].flatMap(v=>v.includes('$')?[v.replace('$','hina'),v.replace('$','sora')]:[v])))`,ctx);
let bytes=0;
for(const name of keys){let full=name.startsWith('full:');let file=full?path.join(root,'assets/images','ch2-'+name.slice(5)+'.png'):path.join(root,'assets/images/ch34/cuts',name+'.webp');assert(fs.existsSync(file),'missing '+name);const data=fs.readFileSync(file);if(full){assert.equal(data.toString('hex',0,8),'89504e470d0a1a0a')}else{assert.equal(data.toString('ascii',0,4),'RIFF');assert.equal(data.toString('ascii',8,12),'WEBP')}bytes+=data.length}
console.log('PASS',keys.length,'WebP atlases,',Math.round(bytes/1024/1024*10)/10,'MiB');
