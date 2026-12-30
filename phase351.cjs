// Run with node phase351.cjs. Offline play, new versions, two open copies and moving a game, using the script shipped in index.html and sw.js.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm'),D=__dirname+'/dist/';
const src=fs.readFileSync(D+'index.html','utf8').split('<script>')[1].split('</script>')[0],worker=fs.readFileSync(D+'sw.js','utf8');
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}},home='https://example.test/tiny-habitat/';
const settle=async()=>{for(let i=0;i<12;i++)await new Promise(r=>setImmediate(r))};
// Copies of the game that share one browser. Each has its own memory and window.
const disk=new Map(),tabs=[],shelf=new Map();let latest='',down=false,reloads=0,shared=[],shareFails='',downloads=0;
function openTab({hidden=false,agent='Test',standalone=false,web=true}={}){
 const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},click(){},getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),setPointerCapture(){}},listeners={},t={};
 const document={hidden,querySelector:()=>elem,createElement:()=>({...elem,click(){downloads++}})};
 const storage={getItem:k=>disk.has(k)?disk.get(k):null,removeItem:k=>disk.delete(k),setItem(k,v){disk.set(k,String(v));for(let o of tabs)if(o!==t&&o.listeners.storage)o.listeners.storage({key:k})}};
 const reply=text=>({ok:true,clone(){return this},text:async()=>text,json:async()=>JSON.parse(text)});
 Object.assign(t,{document,listeners,box:vm.createContext({assert,console,setTimeout,URL:Object.assign(class extends URL{},{createObjectURL:()=>'blob:',revokeObjectURL(){}}),Blob,File,document,localStorage:storage,innerWidth:390,innerHeight:844,requestAnimationFrame(){},
 window:web?{addEventListener:(k,f)=>listeners[k]=f}:{},location:{protocol:'https:',href:home,reload(){reloads++},toString:()=>home},matchMedia:()=>({matches:standalone}),
 navigator:{userAgent:agent,standalone,canShare:()=>true,share:async o=>{if(shareFails)throw Object.assign(Error(),{name:shareFails});shared.push(o.files[0].name)},serviceWorker:{register:async()=>{if(down)throw Error()},ready:Promise.resolve()}},
 caches:{match:async u=>shelf.get(String(u)),open:async()=>({put:async(u,r)=>shelf.set(String(u),r)})},
 fetch:async u=>{if(down)throw Error('offline');return reply(String(u).includes('version.json')?JSON.stringify({version:latest}):"const VERSION='"+latest+"'")}})});
 t.run=(f,...a)=>vm.runInContext('('+f+')(...'+JSON.stringify(a)+')',t.box);
 vm.runInContext(src,t.box);tabs.push(t);
 t.run(()=>{globalThis.hasBtn=l=>{draw();return hits.some(h=>h.label===l)};globalThis.tap=l=>{draw();let b=hits.find(h=>h.label===l);assert(b,l+' missing in '+panel+': '+hits.map(h=>h.label));b.fn();draw()};
 globalThis.every=()=>{let print=txt,inside=false,open=modalBox;modalBox=(...a)=>{inside=true;return open(...a)};txt=(s,x,...r)=>{let w=tw(String(s)),l=r[2]==='left'?x:r[2]==='right'?x-w:x-w/2;if(inside)assert(l>=X-92&&l+w<=X+92,panel+': '+s);return print(s,x,...r)};
 for(let [w,h] of [[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]]){innerWidth=w;innerHeight=h;inside=false;resize();inside=false;draw();for(let b of hits){assert(b.x>=0&&b.y>=0&&b.x+b.w<=W&&b.y+b.h<=H,[w,h,panel,b.label].join());for(let c of hits)if(b!==c&&panel)assert(b.x+b.w<=c.x||c.x+c.w<=b.x||b.y+b.h<=c.y||c.y+c.h<=b.y,[w,h,panel,b.label,c.label].join())}}
 inside=false;txt=print;modalBox=open;innerWidth=390;innerHeight=844;resize()}});
 return t
}
const begin=t=>t.run(()=>{state=blank(now());state.keeper={name:'Mabel',man:false};state.read=VERSION;state.backupAsked=now();state.muted=true;startTank();dismiss();save()});
const coins=()=>JSON.parse(disk.get('tinyHabitat.v1')).coins,close=()=>{tabs.length=0};
(async()=>{
 // ---- The files that go out together.
 const version=src.match(/VERSION='([\d.]+)'/)[1];latest=version;
 assert.equal(JSON.parse(fs.readFileSync(D+'version.json','utf8')).version,version,'version.json matches the game');
 for(let f of [...worker.match(/extras=\[(.*?)\]/)[1].matchAll(/'(.*?)'/g)].map(m=>m[1]))assert(fs.existsSync(D+f),f);
 assert.equal(src.match(/SHELF='(.*?)'/)[1],'tiny-habitat-1');assert(/PREFIX='tiny-habitat-',NAME=PREFIX\+'1'/.test(worker),'Both use the same shelf');
 // ---- Playing without a connection. The save never depends on one.
 {let t=openTab();begin(t);await settle();assert.equal(t.run(()=>offline),'none','Nothing kept yet');shelf.set(home,{});await t.run(()=>goOffline());assert.equal(t.run(()=>offline),'ready');
 down=true;t.run(()=>{state.coins=432;checkedAt=0;checkVersion();save()});await settle();assert.equal(t.run(()=>fresh),'');close();
 let u=openTab();assert.equal(u.run(()=>state.coins),432,'Opened again offline');u.run(()=>{state.coins=555;save()});close();down=false;
 let v=openTab();await settle();assert.equal(v.run(()=>state.coins),555,'Back online');assert.equal(coins(),555);close()}
 // ---- Two copies open. Only the newest saves, and the other reads the save again before it carries on.
 {let a=openTab(),b=openTab();assert.equal(a.run(()=>elsewhere),true);b.run(()=>{state.coins=700;save()});a.run(()=>{state.coins=1;save();window.onkeydown({key:'Escape'})});assert.equal(coins(),700);
 a.run(()=>{every();draw();assert.equal(hits.map(h=>h.label).join(),'Play here');tap('Play here');assert.equal(state.coins,700);assert.equal(elsewhere,false)});assert.equal(b.run(()=>elsewhere),true);
 // Safari can pass on the other copy's last save a moment late. It still counts, but not an older one, a broken one or one much later.
 {let was=JSON.parse(disk.get('tinyHabitat.v1'));was.seenAt=a.run(()=>tookSeen);const late=o=>JSON.stringify({...was,...o}),send=v=>a.listeners.storage({key:'tinyHabitat.v1',newValue:v});send(late({coins:5,seenAt:was.seenAt-1}));assert.equal(a.run(()=>state.coins),700);send('{');send(null);assert.equal(a.run(()=>state.coins),700);
 send(late({coins:777,seenAt:Date.now()+50}));assert.equal(a.run(()=>state.coins),777);assert.equal(coins(),777);a.run(()=>{tookAt-=9000});send(late({coins:6,seenAt:was.seenAt+9e6}));assert.equal(a.run(()=>state.coins),777);a.run(()=>{state.coins=700;save()})}
 // Going away and coming back takes over by itself.
 a.run(()=>{state.coins=710;save();document.hidden=true;background()});b.run(()=>{tap('Play here');state.coins=720;save();document.hidden=true;background()});assert.equal(coins(),720);
 a.run(()=>{save()});assert.equal(coins(),720,'A hidden copy cannot save');a.run(()=>{document.hidden=false;foreground();assert.equal(state.coins,720);assert.equal(elsewhere,false);state.coins=730;save()});assert.equal(coins(),730);
 // A copy that never heard about the other still checks before it writes.
 b.document.hidden=false;b.run(()=>{hiddenAt=0;elsewhere=false;state.coins=2;save();assert.equal(elsewhere,true)});assert.equal(coins(),730);
 // The practice habitat is left behind, not saved.
 a.run(()=>{beginPractice()});b.run(()=>{takeOver();state.coins=740;save()});a.run(()=>{assert.equal(elsewhere,true);tap('Play here');assert.equal(practice,null);assert.equal(state.coins,740)});
 // A save this version cannot read opens the page again.
 b.run(()=>takeOver());disk.set('tinyHabitat.v1','{"v":9}');let n=reloads;a.run(()=>takeOver());assert.equal(reloads,n+1);close();disk.clear();
 // Opened in the background, a copy waits its turn.
 let c=openTab();begin(c);let d=openTab({hidden:true});assert.equal(c.run(()=>elsewhere),false);c.run(()=>{state.coins=60;save()});d.run(()=>save());assert.equal(coins(),60);d.run(()=>{document.hidden=false;foreground();assert.equal(state.coins,60)});assert.equal(c.run(()=>elsewhere),true);close();
 // One copy that is closed and opened again needs no asking.
 let e=openTab();assert.equal(e.run(()=>elsewhere),false);e.run(()=>{state.coins=61;save()});assert.equal(coins(),61);close()}
 console.log('Offline progress and two open copies passed');
 // ---- A new version is offered once, saved first, and only opened when all of it has arrived.
 {let t=openTab();t.run(()=>{assert(newer('0.35.10','0.35.9')&&newer('0.36','0.35.9')&&newer('1.0.0','0.99.9')&&!newer('0.35.1','0.35.1')&&!newer('0.34.9','0.35'))});
 await settle();latest='0.1.0';t.run(()=>{checkedAt=0;checkVersion()});await settle();assert.equal(t.run(()=>fresh),'','Never goes back');
 latest='9.9.9';t.run(()=>checkVersion());await settle();assert.equal(t.run(()=>fresh),'','Once an hour');t.run(()=>{checkedAt=now()-HR;checkVersion()});await settle();assert.equal(t.run(()=>fresh),'9.9.9');
 t.run(()=>{scene='home';dismiss();until=0;zoom=null;absence=null;state.ribbons=[];lastSave=now()-2000;last=0;loop(5000);assert.equal(panel,'update');every();tap('Later');assert.equal(panel,'');lastSave=now()-2000;last=0;loop(9000);assert.notEqual(panel,'update','Asked once');show('settings');every();tap('Get version 9.9.9');assert.equal(panel,'update')});
 let n=reloads;down=true;t.run(()=>{state.coins=77;tap('Update now')});await settle();assert.equal(reloads,n);assert.equal(coins(),77);assert.equal(t.run(()=>updating),false);down=false;
 latest='9.9.8';t.run(()=>tap('Update now'));await settle();assert.equal(reloads,n,'The page has not changed yet');latest='9.9.9';shelf.clear();t.run(()=>{state.coins=78;tap('Update now')});await settle();assert.equal(reloads,n+1);assert.equal(coins(),78);assert(shelf.has(home));
 latest='<b>';t.run(()=>{fresh='';checkedAt=0;checkVersion()});await settle();assert.equal(t.run(()=>fresh),'');latest=version;close()}
 console.log('New versions passed');
 // ---- Moving to the Home Screen app.
 {const iphone='Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)';let t=openTab({agent:iphone});await settle();
 t.run(()=>{dismiss();show('settings');every();tap('Play offline');assert.equal(panel,'offline');for(let s of ['','ready','none']){offline=s;every()}});let n=downloads;t.run(()=>{tap('Save a copy');assert(state.backupAt)});assert.equal(downloads,n+1);assert.equal(shared.length,0,'A browser downloads');
 t.run(()=>{tap('I have moved my game');every();tap('Not yet');assert.equal(panel,'offline');assert(!hasMoved());tap('I have moved my game');tap('Yes, it is all there');assert(hasMoved())});close();
 let u=openTab({agent:iphone});u.run(()=>{assert(moveNote);dismiss();absence=null;until=0;zoom=null;state.ribbons=[];lastSave=now()-2000;last=0;loop(5000);assert.equal(panel,'moved');every();tap('Look around here');assert(hasMoved());show('moved');tap('I still play here');assert(!hasMoved())});close();assert(!openTab({agent:iphone}).run(()=>moveNote));close();
 // The app itself: a new game can bring the old one, and copies go through the share sheet.
 disk.clear();let a=openTab({agent:iphone,standalone:true});a.run(()=>{assert(unstaffed());every();assert(hasBtn('Bring my game')&&hasBtn('Start playing'));show('offline');every();assert(hasBtn('Bring my game')&&!hasBtn('I have moved my game'));dismiss()});begin(a);a.run(()=>{assert(!hasBtn('Bring my game'))});
 n=downloads;await a.run(()=>exportSave());assert.equal(shared.join(),'Tiny-Habitat.json');assert.equal(downloads,n);assert(a.run(()=>state.backupAt));
 a.run(()=>{delete state.backupAt});shareFails='AbortError';await a.run(()=>exportSave());assert.equal(a.run(()=>state.backupAt),undefined,'Cancelled, so no backup');assert.equal(downloads,n);shareFails='NotAllowedError';await a.run(()=>exportSave());assert.equal(downloads,n+1,'Falls back to a download');shareFails='';close();
 let p=openTab({agent:'Mozilla/5.0 (Linux; Android 15)'});p.run(()=>{show('offline');every();assert(!hasBtn('I have moved my game'))});close();
 // Opened as a file, none of this runs.
 disk.clear();let f=openTab({web:false});await settle();assert.equal(f.run(()=>offline),'');assert.equal([...disk.keys()].includes('tinyHabitat.tab'),false);close()}
 console.log('Moving to the Home Screen app passed');
 // ---- sw.js: the newest page online, the kept copy when there is no reply, a bad reply or a slow one.
 {const on={},kept=new Map([['kerbside-1',new Map()],['tiny-habitat-0',new Map()]]);let net=async()=>({ok:true,body:'new',clone(){return {body:this.body}}}),asked=[],fullUp=false;
 const box=vm.createContext({URL,Error,Promise,setTimeout:(f)=>setTimeout(f,30),Request:class{constructor(u){this.url=u}},fetch:(u,o)=>{asked.push(u.url||u);return net(u,o)},self:{location:home+'sw.js',addEventListener:(k,f)=>on[k]=f,skipWaiting:async()=>{},clients:{claim:async()=>{}}},
 caches:{open:async n=>{if(!kept.has(n))kept.set(n,new Map());let m=kept.get(n);return {addAll:async a=>{for(let r of a)m.set(r.url,{body:'kept'})},put:async(u,r)=>{if(fullUp)throw Error('full');m.set(u,r)}}},match:async(u,o)=>kept.get(o.cacheName)?.get(u),keys:async()=>[...kept.keys()],delete:async n=>kept.delete(n)}});
 vm.runInContext(worker,box);const wait=async(k,e={})=>{let jobs=[],answer;on[k]({waitUntil:p=>jobs.push(p),respondWith:p=>answer=p,...e});if(answer)jobs.push(answer.catch(()=>{}));await Promise.all(jobs);return answer},go=(url,mode='navigate',method='GET')=>wait('fetch',{request:{url,mode,method}});
 await wait('install');await wait('activate');assert.deepEqual([...kept.keys()].sort(),['kerbside-1','tiny-habitat-1'],'Only its own old copies are removed');const mineOnly=kept.get('tiny-habitat-1');assert.equal(mineOnly.size,5);
 assert.equal((await (await go(home+'?x=3'))).body,'new');assert.equal(mineOnly.get(home).body,'new');
 net=async()=>{throw Error('offline')};assert.equal((await go(home+'index.html')).body,'new');net=async()=>({ok:false,status:503,clone(){return {}}});assert.equal((await go(home)).body,'new');assert.equal(mineOnly.get(home).body,'new','A bad page is never kept');
 let slow;net=()=>new Promise(r=>slow=r);let jobs=[],answer;on.fetch({request:{url:home,mode:'navigate',method:'GET'},waitUntil:p=>jobs.push(p),respondWith:p=>answer=p});assert.equal((await answer).body,'new');slow({ok:true,body:'late',clone(){return {body:'late'}}});await Promise.all(jobs);assert.equal(mineOnly.get(home).body,'late','A slow page is kept for next time');
 net=async()=>({ok:true,body:'newer',clone(){return {}}});fullUp=true;assert.equal((await go(home)).body,'newer','Opens with no room to keep it');
 assert.equal((await go(home+'icon-192.png','no-cors')).body,'kept');for(let r of [[home+'version.json','cors'],['https://example.test/kerbside/','navigate'],[home+'other.html','navigate'],[home,'navigate','POST']])assert.equal(await go(...r),undefined,r.join())}
 console.log('The offline copy passed');process.exit()
})().catch(e=>{console.error(e);process.exit(1)});
