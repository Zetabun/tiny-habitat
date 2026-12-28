// Run with node phase61.cjs. Photo storage and saving failures, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
const later=f=>setImmediate(f);
// A small stand-in for a browser. fail can be 'open', 'write', 'silent' or 'missing'.
function browser(){
 const b={save:undefined,db:new Map,fail:'',full:false,writes:0,files:[]};
 b.indexedDB={open(){
 const q={};later(()=>{
 if(b.fail==='open'){q.error=Error('Blocked');q.onerror();return}
 q.result={createObjectStore(){},close(){},transaction(name,mode){
 const tx={},staged=new Map(b.db);let open=0,done=false;
 const settle=()=>later(()=>{if(open||done)return;done=true;if(b.fail==='write'&&mode==='readwrite'){tx.error=Error('Full');tx.onabort();return}if(mode==='readwrite'&&b.fail!=='silent')b.db=staged;tx.oncomplete()});
 const ask=(get,again)=>{const r={};open++;later(()=>{open--;const result=get();r.onsuccess?.({target:{result}});settle()});return r};
 tx.objectStore=()=>({put(v,k){b.writes++;return ask(()=>staged.set(k,JSON.parse(JSON.stringify(v)))&&k)},get:k=>ask(()=>staged.get(k)),
 openCursor(){const keys=[...staged.keys()];let i=0;const r={};const step=()=>{open++;later(()=>{open--;const k=keys[i++];r.onsuccess({target:{result:k===undefined?null:{key:k,value:staged.get(k),delete(){staged.delete(k)},continue:step}}});settle()})};step();return r}});
 settle();return tx
 }};q.onupgradeneeded?.();q.onsuccess()
 });return q
 }};
 b.localStorage={getItem:()=>b.save,setItem:(k,v)=>{if(b.full===true||b.full&&v.length>b.full)throw Error('Quota');b.save=v}};
 return b
}
let made=0;
const png=()=>'data:image/png;base64,iVBORw0KGgo'+('photo'+made++).padEnd(400,'A');
function boot(b,extra=''){
 const elem=()=>({getContext:()=>graphics,style:{},append(){},replaceChildren(){},click(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){},toDataURL:png});
 const main=elem(),box={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>main,createElement:elem},localStorage:b.localStorage,
 setTimeout:()=>0,Image:class{},Blob:class{constructor(a){b.files.push(a[0])}},URL:{createObjectURL:()=>'',revokeObjectURL(){}}};
 if(b.fail!=='missing')box.indexedDB=b.indexedDB;
 vm.runInNewContext(src+`
 ;globalThis.api={get state(){return state},get panel(){return panel},get bad(){return storageBad},get failed(){return saveFailed},get off(){return photoOff},
 wait:async()=>{for(let i=0;i<4;i++)await syncPhotos()},boot:photoBusy,save,photoList,exportSave,reset,valid,draw,hits:()=>hits,panelTo:p=>{panel=p},ids:photoIds,lost:lostPhotos,background,foreground,
 tap(l){draw();let h=hits.find(a=>a.label===l);assert(h,l+' missing in '+hits.map(a=>a.label));let r=h.fn();draw();return r},
 snap(kind='Frog'){if(!tank()){state.coins=500;startTank()}let t=tank();if(!t.pet||t.pet.kind!==kind){t.pet=null;t.nursery=true;t.egg={kind,ms:0};hatchEgg(t,now());delete t.pet.breed;t.pet.name='Fern'}dismiss();startGame('photo');capture(t,game);leaveGame();state.ribbons=[];absence=null},
 page(kind,i=0){detail=kind;show('detail');leafPage=1;photoIndex=i;draw()}};${extra}`,box);
 return box.api
}
const saved=b=>JSON.parse(b.save),pics=s=>Object.values(s.log||{}).flatMap(e=>e.pics);
// Built the way 0.6.0 stored it: pixels inside the main save, no ids.
async function oldSave(n=4){
 const b=browser();b.fail='missing';const g=boot(b);
 for(const k of ['Frog','Hedgehog'])for(let i=0;i<n;i++)g.snap(k);
 g.save();const s=saved(b);for(const p of pics(s))delete p.id;assert.equal(pics(s).length,2*n);assert(pics(s).every(p=>p.data));return s
}
(async()=>{
 const old=await oldSave(),before=pics(old).map(p=>p.data);
 {// Move, reload, look, reload again.
 const b=browser();b.save=JSON.stringify(old);let g=boot(b);await g.boot;await g.wait();
 assert.equal(b.db.size,8);assert(pics(saved(b)).every(p=>p.id&&!('data' in p)));// Weigh the photos alone. The rest of a save varies with names and traits.
 {const size=s=>JSON.stringify(pics(s)).length,gap=size(old)-size(saved(b));if(process.env.GAP)console.log('GAP',gap);assert(gap>8*340,gap+' characters saved')}
 assert.deepEqual(pics(saved(b)).map(p=>b.db.get(p.id).data),before);
 assert.deepEqual(pics(saved(b)).map(p=>[p.when,p.act,p.name]),pics(old).map(p=>[p.when,p.act,p.name]));
 for(let i=0;i<2;i++){g=boot(b);assert(!g.bad);g.page('Frog');g.save();await g.boot;await g.wait();assert.deepEqual(pics(g.state).map(p=>p.data),before);g.page('Frog',3);assert.equal(b.writes,8,'Nothing is rewritten')}
 // A backup is whole, and works in another browser and in the same one.
 g.exportSave();const file=JSON.parse(b.files.at(-1));assert.deepEqual(pics(file).map(p=>p.data),before);assert(pics(file).every(p=>!p.id));
 for(const c of [browser(),b]){const h=boot(c);await h.wait();const copy=JSON.parse(b.files[0]);assert(h.valid(copy));h.reset(copy);await h.wait();assert.deepEqual(pics(saved(c)).map(p=>c.db.get(p.id).data),before);const k=boot(c);await k.wait();assert.deepEqual(pics(k.state).map(p=>p.data),before)}
 console.log('Moving old photos, reloads and complete backups passed')
 }
 {// Export before the photos have loaded waits for them.
 const b=browser();b.save=JSON.stringify(old);await boot(b).wait();const g=boot(b),p=g.exportSave();assert.equal(b.files.length,0);await p;assert.deepEqual(pics(JSON.parse(b.files[0])).map(a=>a.data),before)
 }
 for(const fail of ['missing','open','write','silent']){
 const b=browser();b.save=JSON.stringify(old);b.fail=fail;let g=boot(b);await g.boot;await g.wait();g.save();
 assert.deepEqual(pics(saved(b)).map(p=>p.data),before,fail+' must keep the pixels in the save');assert(!g.bad&&!g.failed);g.snap();g.page('Frog');
 assert.equal(pics(saved(b)).filter(p=>p.data).length,8);
 if(fail==='missing')continue;
 b.fail='';const now=pics(saved(b)).map(p=>p.data);g=boot(b);await g.wait();assert(pics(saved(b)).every(p=>!p.data));assert.deepEqual(pics(saved(b)).map(p=>b.db.get(p.id).data),now)
 }
 console.log('Missing, blocked, full and faulty photo storage keep every photo passed');
 {// Photos that cannot be reached are kept on record and return later.
 const b=browser();b.save=JSON.stringify(old);await boot(b).wait();b.fail='open';let g=boot(b);await g.wait();assert(g.off);g.page('Frog');g.save();assert.equal(pics(saved(b)).length,8);
 b.fail='';g.panelTo('');g.background();g.foreground();await g.wait();assert.deepEqual(pics(g.state).map(p=>p.data),before);
 const kept=b.db;b.db=new Map;g=boot(b);await g.wait();assert.equal(g.lost.size,8);g.page('Hedgehog');g.save();g.snap();await g.wait();await g.exportSave();assert.equal(pics(JSON.parse(b.files.at(-1))).length,1);
 b.db=new Map([...kept,...b.db]);g=boot(b);await g.wait();assert.equal(g.lost.size,0);assert.equal(pics(g.state).filter(p=>p.data).length,8)
 }
 {// The fifth photo replaces the oldest. Leftovers go after a day, never sooner, and never with an unreadable save.
 const b=browser();b.save=JSON.stringify(old);let g=boot(b);await g.wait();g.snap('Hedgehog');await g.wait();assert.equal(pics(g.state).length,8);assert.equal(b.db.size,9);
 await boot(b).wait();assert.equal(b.db.size,9);for(const v of b.db.values())v.at-=2*864e5;
 const good=b.save;b.save='{broken';g=boot(b);assert(g.bad);await g.wait();g.save();assert.equal(b.save,'{broken');assert.equal(b.db.size,9);
 g.draw();assert.equal(g.panel,'saving');await g.tap('Download old save');assert.equal(b.files.at(-1),'{broken');g.tap('Settings');assert.equal(g.panel,'settings');
 b.save=undefined;await boot(b).wait();assert.equal(b.db.size,9);
 b.save=good;g=boot(b);await g.wait();assert.equal(b.db.size,8);assert(pics(g.state).every(p=>p.data))
 }
 console.log('Unreachable photos, replacements, tidying and unreadable saves passed');
 {// A failed save is announced, keeps the last good save and recovers by itself.
 const b=browser();let g=boot(b,'let clock=Date.now();Date.now=()=>clock;api.pass=n=>clock+=n;');g.snap();await g.wait();const last=b.save;
 b.full=true;g.state.coins=77;g.save();assert(g.failed&&!g.bad);g.draw();assert.notEqual(g.panel,'saving');g.pass(6000);g.save();g.draw();assert.equal(g.panel,'saving');assert.equal(b.save,last);
 g.tap('Try again');assert.equal(g.panel,'saving');g.tap('Download backup');assert.equal(JSON.parse(b.files.at(-1)).coins,77);g.tap('Keep playing');g.pass(6000);g.draw();assert.equal(g.panel,'');
 g.tap('Saving problem');b.full=false;g.tap('Try again');assert.equal(g.panel,'');assert.equal(saved(b).coins,77);g.pass(9000);g.draw();assert(!g.hits().some(h=>h.label==='Saving problem'));
 // Nearly full: the picture fits only once its pixels have moved.
 b.full=b.save.length+300;g.snap();await g.wait();assert(!g.failed);assert.equal(pics(saved(b)).length,2);assert(pics(saved(b)).every(p=>!p.data))
 }
 for(const id of ['','a b','<x>','x'.repeat(41),5]){const s=JSON.parse(JSON.stringify(old));delete s.log.Frog.pics[0].data;s.log.Frog.pics[0].id=id;const b=browser();b.save=JSON.stringify(s);assert(boot(b).bad,'Bad id '+id)}
 console.log('Full storage, warnings, recovery and invalid photo records passed')
})().catch(e=>{console.error(e);process.exit(1)});
