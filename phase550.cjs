// phase550.cjs. The spare save: when it is made, when it is offered, saves put aside, and photos it still needs.
// tools/browser.cjs checks the same things in real browsers.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'dist/index.html'),'utf8').split('<script>')[1].split('</script>')[0],KEY='tinyHabitat.v1';
const nil=()=>{},g={fillRect:nil,save:nil,restore:nil,drawImage:nil,beginPath:nil,clip:nil,rect:nil},later=f=>setImmediate(f);
// A browser with databases that finish later, as real ones do. off can be 'open', 'write', 'silent' or 'missing'.
function browser(){
 const b={timers:[],disk:{},dbs:{},off:'',files:[],clock:new Date(2026,11,29,12).getTime(),raw:(k,v)=>b.dbs['tinyHabitat.spare']?.get(k)};
 b.indexedDB={open(name){const q={};later(()=>{
  if(b.off==='silent')b.asleep=true;else b.asleep=false;
  if(b.off==='open'){q.error=Error('Blocked');return q.onerror()}
  b.dbs[name]??=new Map;
  q.result={createObjectStore:nil,close:nil,transaction(_,mode){
   const tx={},staged=new Map(b.dbs[name]),ops=[],put=f=>{f(staged);ops.push(f)};let open=0,done=false;
   const settle=()=>later(()=>{if(open||done||b.asleep)return;done=true;if(mode==='readwrite'){if(b.off==='write'){tx.error=Error('Full');return tx.onabort()}ops.forEach(f=>f(b.dbs[name]))}tx.oncomplete()});
   const ask=get=>{const r={};open++;later(()=>{const result=get();open--;r.onsuccess?.({target:{result}});settle()});return r};
   tx.objectStore=()=>({put:(v,k)=>ask(()=>{put(m=>m.set(k,JSON.parse(JSON.stringify(v))))}),get:k=>ask(()=>staged.get(k)),delete:k=>ask(()=>{put(m=>m.delete(k))}),
    openCursor(){const keys=[...staged.keys()],r={};let i=0;const step=()=>{open++;later(()=>{open--;const k=keys[i++];r.onsuccess({target:{result:k===undefined?null:{key:k,value:staged.get(k),delete(){put(m=>m.delete(k))},continue:step}}});settle()})};step();return r}});
   settle();return tx}};
  q.onupgradeneeded?.();q.onsuccess()});return q}};
 return b
}
const png='data:image/png;base64,iVBORw0KGgo'+'A'.repeat(400);
async function boot(b){
 const el=()=>({getContext:()=>g,style:{},append:nil,replaceChildren:nil,click:nil,getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),setPointerCapture:nil,setAttribute:nil,toDataURL:()=>png}),main=el();
 const box={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame:nil,setTimeout:f=>b.timers.push(f),document:{querySelector:()=>main,createElement:el},Image:class{},Blob:class{constructor(a){b.files.push(a[0])}},URL:{createObjectURL:()=>'',revokeObjectURL:nil},clock:()=>b.clock,
  localStorage:{getItem:k=>b.disk[k]??null,setItem:(k,v)=>b.disk[k]=String(v),removeItem:k=>delete b.disk[k]}};
 if(b.off!=='missing')box.indexedDB=b.indexedDB;
 vm.createContext(box);vm.runInContext('Date.now=clock;\n'+src,box);
 const run=async code=>{const out=vm.runInContext('('+code+')',box);await rest();return out},rest=async()=>{for(let i=0;i<60;i++)await new Promise(later)};
 run.tap=l=>run(`(()=>{draw();let h=hits.find(h=>h.label===${JSON.stringify(l)});assert(h,${JSON.stringify(l)}+' missing in '+panel+': '+hits.map(h=>h.label));h.fn();draw()})()`);
 await rest();return run
}
const play=(coins,n=3)=>`(()=>{state=blank(now());state.keeper={name:'Mabel',man:false};state.read=VERSION;state.backupAsked=now();state.muted=true;state.coins=1000;state.intro={sets:now()};startTank();state.known=kinds.slice(0,${n});state.coins=${coins};dismiss();save()})()`;
const kept=b=>{const v=b.raw('spare');return v&&JSON.parse(v.text).coins};
// Every screen fits on every phone, with nothing overlapping.
const fits=`(()=>{for(let [w,h] of [[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]]){innerWidth=w;innerHeight=h;resize();draw();for(let b of hits){assert(b.x>=0&&b.y>=0&&b.x+b.w<=W&&b.y+b.h<=H,[w,h,panel,b.label].join());for(let c of hits)if(b!==c)assert(b.x+b.w<=c.x||c.x+c.w<=b.x||b.y+b.h<=c.y||c.y+c.h<=b.y,panel+': '+b.label+' over '+c.label)}}innerWidth=390;innerHeight=844;resize()})()`;
(async()=>{
 // ---- When it is made: once there is a game, then every ten minutes, and never from a save that would not open.
 {const b=browser();let run=await boot(b);await run('keepSpare()');assert.equal(kept(b),undefined,'nothing to keep before the game starts');
 await run(play(111));await run('keepSpare()');assert.equal(kept(b),111);
 await run('(state.coins=222,save(),keepSpare())');assert.equal(kept(b),111,'still the older one');
 b.clock+=9.9*60000;await run('(save(),keepSpare())');assert.equal(kept(b),111);b.clock+=0.2*60000;await run('(save(),keepSpare())');assert.equal(kept(b),222);
 b.clock+=11*60000;await run("(state.coins=333,save(),localStorage.setItem(KEY,'{oops'),keepSpare())");assert.equal(kept(b),222,'a save that would not open never replaces it');
 await run('(save(),keepSpare(true))');assert.equal(kept(b),333);
 b.clock-=5*3600000;await run('(state.coins=334,save(),keepSpare())');assert.equal(kept(b),334,'a clock set back does not stop it');
 for(const s of ['elsewhere=true','practice=state','saveFailed=1','storageBad=true']){await run(`(state.coins=1,localStorage.setItem(KEY,packed(state)),${s},keepSpare(true))`);assert.equal(kept(b),334,s);await run('(elsewhere=false,practice=null,saveFailed=0,storageBad=false)')}
 // Opening again without trouble offers nothing. A new game takes the spare with it, and an import replaces it.
 await run('(state.coins=335,save())');run=await boot(b);assert.equal(await run('(draw(),panel)'),'');assert.equal(await run('spareNote'),'');
 await run('reset(blank(now()))');assert.equal(b.raw('spare'),undefined);run=await boot(b);assert.equal(await run('spareNote'),'','the old game does not come back uninvited')}
 console.log('Keeping passed');

 // ---- A save that cannot be read: the spare is offered, and the bad save is put aside rather than lost.
 const good=async()=>{const b=browser(),run=await boot(b);await run(play(500,4));await run('keepSpare(true)');b.clock+=23*60000;return b};
 for(const text of ['{oops','{"v":1}','null','{"v":1,"coins":5,"tanks":[{}]}']){const b=await good();b.disk[KEY]=text;let run=await boot(b);
 assert.equal(await run('storageBad'),true);await run('draw()');assert.equal(await run('panel'),'saving');await run(fits);assert.equal(b.disk[KEY],text);assert.equal(kept(b),500);
 await run.tap('Download latest save');assert.equal(b.files.at(-1),text);await run.tap('Open the spare copy');assert.equal(await run('state.coins'),500);assert.equal(await run('storageBad'),false);assert.equal(b.raw('refused').text,text);
 run=await boot(b);assert.equal(await run('(draw(),storageBad||panel)'),'');assert.equal(await run('state.known.length'),4)}
 // The bad save stays where it is if it cannot be put aside, and leaving the screen changes nothing.
 {const b=await good();b.disk[KEY]='{oops';const run=await boot(b);await run('draw()');b.off='write';await run.tap('Open the spare copy');assert.equal(b.disk[KEY],'{oops');assert.equal(await run('storageBad'),true);b.off='';await run.tap('Keep playing');await run('save()');assert.equal(b.disk[KEY],'{oops')}
 // With no spare, or one that is unreadable too, the screen is as it was before.
 for(const spare of [null,'{oops','null','{"v":1}']){const b=browser();b.disk[KEY]='{oops';b.dbs['tinyHabitat.spare']=new Map(spare?[['spare',{text:spare,at:b.clock}]]:[]);const run=await boot(b);await run('draw()');assert.equal(await run('panel'),'saving');assert(await run("hits.some(h=>h.label==='Download old save')"));assert(!await run("hits.some(h=>h.label==='Open the spare copy')"));await run(fits)}
 // Odd things in the database are ignored.
 for(const v of [5,'x',{},{text:7,at:1},null]){const b=browser();b.dbs['tinyHabitat.spare']=new Map([['spare',v],['refused',v]]);const run=await boot(b);assert.equal(await run('spareReady&&!spareGame&&!olderGame'),true)}
 console.log('Unreadable saves passed');

 // ---- The save has gone: offered at each start until the player chooses.
 {let b=await good();delete b.disk[KEY];let run=await boot(b);await run('draw()');assert.equal(await run('panel'),'spare');await run(fits);await run('save()');await run.tap('Decide later');assert.equal(kept(b),500);
 run=await boot(b);await run('draw()');assert.equal(await run('panel'),'spare');await run.tap('Open my game');assert.equal(await run('state.coins'),500);assert.equal(JSON.parse(b.disk[KEY]).coins,500);
 b=await good();delete b.disk[KEY];run=await boot(b);await run('draw()');await run.tap('Start a new game');await run(fits);await run.tap('Confirm');assert.equal(b.raw('spare'),undefined);run=await boot(b);assert.equal(await run('(draw(),panel)'),'')}
 console.log('Missing saves passed');

 // ---- A save this version cannot read, that a later one can. The player started again in the meantime.
 {const older=async()=>{const b=await good(),text=b.disk[KEY];b.disk[KEY]='{oops';b.dbs={};let run=await boot(b);await run('(draw(),show("settings"))');await run.tap('New game');await run(fits);await run.tap('Confirm');assert.equal(b.raw('refused').text,'{oops');
 await run(play(77,2));run=await boot(b);assert.equal(await run('(draw(),panel)'),'','still unreadable, so nothing is said');b.dbs['tinyHabitat.spare'].set('refused',{text,at:b.clock});return b};
 let b=await older(),run=await boot(b);await run('draw()');assert.equal(await run('panel'),'older');await run(fits);await run.tap('Decide later');run=await boot(b);await run('draw()');assert.equal(await run('panel'),'older');
 await run.tap('Open the older game');await run(fits);await run.tap('Confirm');assert.equal(await run('state.coins'),500);assert.equal(b.raw('refused'),undefined);run=await boot(b);assert.equal(await run('state.coins'),500);assert.equal(await run('(draw(),panel)'),'');
 b=await older();run=await boot(b);await run('draw()');await run.tap('Keep this one');await run.tap('Confirm');assert.equal(b.raw('refused'),undefined);assert.equal(await run('state.coins'),77)}
 console.log('Older games passed');

 // ---- Photos that only the spare or a save put aside still uses are never tidied away. Others go after a day.
 {const b=await good();b.dbs.tinyHabitat=new Map(['mine','theirs','nobody'].map(k=>[k,{data:png,at:b.clock-3*86400000}]));
 const with1=id=>JSON.stringify({log:{Frog:{pics:[{id}]}}});b.dbs['tinyHabitat.spare'].set('refused',{text:with1('theirs'),at:1});b.dbs['tinyHabitat.spare'].set('spare',{text:with1('mine'),at:1});
 await boot(b);assert.deepEqual([...b.dbs.tinyHabitat.keys()].sort(),['mine','theirs'])}
 // ---- A browser with no database, or a locked one, plays on as before.
 for(const off of ['open','missing','write']){const b=browser();b.off=off;let run=await boot(b);await run(play(900));await run('keepSpare(true)');await run('(state.coins=901,save())');run=await boot(b);assert.equal(await run('state.coins'),901);assert.equal(await run('(draw(),panel)'),'');await run('(reset(state),draw())');assert.equal(await run('storageBad'),false)}
  // ---- The browser stops answering part way. The game tries again with a new connection, and then offers the spare.
 {const b=await good();delete b.disk[KEY];b.off='silent';const run=await boot(b);assert.equal(await run('spareReady||spareNote'),'');assert.equal(await run('spareBusy'),true);b.off='';b.timers.splice(0).forEach(f=>f());await run('0');assert.equal(await run('spareBusy'),false);
 await run('findSpare()');assert.equal(await run('(draw(),panel)'),'spare');
 const c=browser();c.off='open';const stuck=await boot(c);for(let i=0;i<9;i++)await stuck('findSpare()');assert.equal(await stuck('spareTries'),6,'it does not ask for ever')}
 console.log('Phase 55 passed')
})().catch(e=>{console.error(e);process.exit(1)});
