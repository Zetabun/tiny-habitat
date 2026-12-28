// Keeps a copy of the game on the device, so it opens without a connection. It never sees or stores a player's save.
// Online, the newest page always wins. The copy is used when there is no reply, or a slow one.
// These names are shared with every other project on this address, so only touch caches that begin with PREFIX.
const PREFIX='tiny-habitat-',NAME=PREFIX+'1',WAIT=2500;
const home=new URL('./',self.location).href;
const extras=['manifest.webmanifest','apple-touch-icon.png','icon-192.png','icon-512.png'].map(f=>new URL(f,home).href);

self.addEventListener('install',e=>{
 e.waitUntil(caches.open(NAME).then(c=>c.addAll([home,...extras].map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))
});
self.addEventListener('activate',e=>{
 e.waitUntil(caches.keys().then(all=>Promise.all(all.filter(k=>k.startsWith(PREFIX)&&k!==NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
});

// Fetches the page and keeps it. A failure to keep it must not stop it from opening.
async function newest(){
 const r=await fetch(home,{cache:'no-cache'});
 if(!r.ok||r.redirected)throw Error('No page: '+r.status);
 const copy=r.clone();
 try{await (await caches.open(NAME)).put(home,copy)}catch{}
 return r
}
async function page(fresh){
 const saved=await caches.match(home,{cacheName:NAME});
 if(!saved)return fresh;
 return Promise.race([fresh.catch(()=>saved),new Promise(ok=>setTimeout(()=>ok(saved),WAIT))])
}
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=e.request.url.split(/[?#]/)[0];
 if(e.request.mode==='navigate'&&(url===home||url===home+'index.html')){
 const fresh=newest();e.waitUntil(fresh.catch(()=>{}));e.respondWith(page(fresh))
 }else if(extras.includes(url))e.respondWith(caches.match(url,{cacheName:NAME}).then(r=>r||fetch(e.request)))
 // Everything else, version.json included, goes straight to the network.
});
