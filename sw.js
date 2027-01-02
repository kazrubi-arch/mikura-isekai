// Change VERSION with each release. Scope stays inside this game.
const VERSION = 'pwa-20270102-continuity1';
const PREFIX = 'mikura-isekai-';
const SHELL = PREFIX + 'shell-' + VERSION;
const MEDIA = PREFIX + 'media-' + VERSION;
const CORE = ['./','./index.html','./css/game.css','./css/mobile.css','./js/game.js','./js/pwa.js','./chapters/chapter0.js','./chapters/chapter1.js','./chapters/chapter2.js','./chapters/chapter34.js','./chapters/chapter34-cuts.js','./js/chapter34.js','./chapters/chapter59.js','./chapters/chapter59-assets.js','./js/chapter59.js','./js/chapter59-audio.js','./manifest.webmanifest','./assets/icons/icon-192.png','./assets/icons/icon-512.png','./assets/icons/icon-maskable.png','./assets/icons/apple-touch-icon.png'];
const MAX_BYTES=120*1024*1024, MAX_ITEMS=120;
const root = new URL(self.registration.scope);
const scopeContains = url => url.origin === root.origin && url.pathname.startsWith(root.pathname);
self.addEventListener('install', event => {
  event.waitUntil(caches.open(SHELL).then(cache=>cache.addAll(CORE)));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(PREFIX)&&key!==SHELL&&key!==MEDIA).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
let writes=Promise.resolve();
function storeMedia(request,response) {
  const bytes=Number(response.headers.get('content-length'));
  if(!Number.isFinite(bytes)||bytes<=0||bytes>8*1024*1024)return Promise.resolve();
  const task=async()=>{
    const cache=await caches.open(MEDIA);
    const keys=await cache.keys();
    let size=0;
    for(const key of keys){const old=await cache.match(key);size+=Number(old?.headers.get('content-length'))||0;}
    const old=await cache.match(request);
    if(old)size-=Number(old.headers.get('content-length'))||0;
    let count=keys.length-(old?1:0);
    for(const key of keys){
      if(size+bytes<=MAX_BYTES&&count<MAX_ITEMS)break;
      if(key.url===request.url)continue;
      const item=await cache.match(key);
      size-=Number(item?.headers.get('content-length'))||0;
      await cache.delete(key);count--;
    }
    await cache.put(request,response);
  };
  writes=writes.then(task,task).catch(()=>{});
  return writes;
}
self.addEventListener('fetch', event => {
  const request=event.request, url=new URL(request.url);
  if(request.method!=='GET'||!scopeContains(url)||request.headers.has('range'))return;
  const path=url.pathname.slice(root.pathname.length);
  const media=/^assets\/(images|audio)\//.test(path);
  const shell=request.mode==='navigate'||CORE.some(p=>new URL(p,root).pathname===url.pathname);
  if(!media&&!shell)return;
  // Network-first: a new illustration or script must not be masked by old cached files.
  if(media){
    const result=fetch(request).catch(async()=>await caches.match(request)||Response.error());
    event.respondWith(result);
    event.waitUntil(result.then(response=>response.ok&&response.type==='basic'?storeMedia(request,response.clone()):undefined).catch(()=>{}));
  }else{
    event.respondWith((async()=>{
      try{
        const response=await fetch(request,{cache:'no-cache'});
        if(!response.ok)throw Error('network');
        return response;
      }catch{
        return await caches.match(request,{ignoreSearch:true})||(request.mode==='navigate'?await caches.match(new URL('./',root)):null)||Response.error();
      }
    })());
  }
});
