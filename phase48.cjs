// Run with node phase48.cjs. Use the same simulation and controls shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
 const n=new Date(2026,11,26,10).getTime(),copy=o=>JSON.parse(JSON.stringify(o));
 let clock=n;Date.now=()=>clock;
 function fresh(kind='Cricket'){
 clock=n;panel=tool='';scene='home';watching=false;game=absence=null;visitResult=null;state=blank(n);state.muted=true;startTank();
 let t=tank();t.plan={kind};arrive(t,n);t.pet.name='Ash';t.pet.seed=1234;t.step=8;
 t.cells[5]={o:'twigs',at:n};t.cells[2]={o:'flower',g:'soil',w:1,at:n,dry:n+DAY};
 for(let j of [3,4])t.cells[j]={o:'grass',g:'soil',w:1,at:n,dry:n+DAY,growth:0};
 t.cells[6]={o:'dish',w:1,dry:n+DAY};t.bag.twigs=1;t.pet.food=t.pet.drink=t.pet.fun=100;
 tick(n);return t
 }
 function tap(label){draw();let b=hits.find(q=>q.label===label);assert.ok(b,label+' absent '+hits.map(h=>h.label));b.fn();draw()}
 function check(){draw();for(let b of hits)assert.ok(b.x>=0&&b.y>=0&&b.x+b.w<=W&&b.y+b.h<=H,panel+' '+b.label+' out of bounds')}
 let t=fresh(),p=t.pet,s=shopData();
 scene='bays';tap('Talk to Poppy');let c=state.coins;
 {let q=jobFor(0,t);assert.equal(q.options.length,3);assert.equal(q.answer,'Grass tips');tap(q.options.find(a=>a!==q.answer))}assert.equal(state.coins,c);tap('Grass tips');assert.equal(state.coins,c+10+WELCOME);
 serve(0,t,0,'Grass tips');assert.equal(state.coins,c+10+WELCOME);assert.equal(s.served,1);
 tap('Done');assert.equal(caller(),-1);clock+=89999;assert.equal(caller(),-1);clock++;
 for(let id=1;id<6;id++){
 assert.equal(caller(),id);meetCustomer();let job=jobFor(id,t);c=state.coins;
 if(id===2){p.fun=58;serve(id,t,id,'');assert.equal(state.coins,c);p.fun=90}
 if(id===4){t.bag.twigs=0;serve(id,t,id,'');assert.equal(state.coins,c);t.bag.twigs=1}
 if(id===5){t.cells[6].w=0;assert.ok(!jobFor(id,t).ok);t.cells[6].w=1}
 tap(job.answer||job.action);assert.equal(state.coins,c+job.price+job.bonus+WELCOME);
 serve(id,t,id,job.answer);assert.equal(state.coins,c+job.price+job.bonus+WELCOME);
 assert.equal(t.cells[5].o,'twigs');assert.equal(p,t.pet);tap('Done');clock=s.next;delete s.since
 }
 clock+=DAY/4;assert.equal(caller(),-1,'Six is the most in one day');assert(state.xp>=6*xpFor.visitor[0]);assert.equal(capacity(),3);state.xp=starXP(6);assert.equal(capacity(),5);assert.equal(t.bag.twigs,0);assert.equal(caller(),-1);
 assert.ok(s.regulars.every(x=>x===1));assert.ok(p.moments.includes(8));
 refreshStreet(clock+=DAY*3/4);meetCustomer();c=state.coins;tap(jobFor(0,t).answer);assert.equal(state.coins,c+15);
 assert.ok(p.moments.includes(7));clock=s.next;meetCustomer();tap('Pass');assert.equal(caller(),-1);clock+=30000;assert.equal(caller(),2);
 console.log('Six customers, repeat visits, daily cap, cooldown, wrong answers, sale safety and duplicate payments passed');
 t=fresh();p=t.pet;s=shopData();
 let old=copy(state);delete old.street;delete old.tanks[0].tipDue;delete old.xp;old.rep=12;assert.ok(valid(old));
 state=restoreWorld(old);assert.equal(reputation(),5);assert.equal(tank().tipDue,n+HR/2);assert.equal(shopData().name,'Mosswood');
 for(let [points,r] of [[0,1],[3,2],[6,3],[9,4],[12,5],[18,6],[29,6],[30,7],[50,8],[80,9],[120,10],[170,11],[230,12],[900,12]]){
 state.xp=starXP(points);assert.equal(reputation(),r);
 for(let g=0;g<7;g++){shopData().styles[g]=0;state.looks=[];state.coins=9999;for(let k=1;k<4;k++){takeLook(g,k);assert.equal(ownsLook(g,k),finishRank(g,k)<=r);assert.ok(finishRank(g,pick(g))<=r)}}
 }
 t=tank();p=t.pet;c=state.coins;window.prompt=()=>null;
 state.xp=starXP(0);let speed=bedRate(t,stats(t),t.cells[3],3,n);
 state.xp=starXP(18);assert.equal(bedRate(t,stats(t),t.cells[3],3,n),speed*1.25);
 t.cells[12]={o:'pond',w:6,at:n,dry:n+DAY};t.cells[11]={o:'lamp',at:n};
 ageWorld(t,stats(t),n,22,0);assert.equal(t.cells[12].bloom,11);assert.ok(!hasJob(t,'Algae',12));
 state.rain=n-24*HR;tick(n);assert.equal(state.barrel,5);
 for(let i=0;i<3;i++)mealAt(t,p,3,n+i);assert.ok(p.moments.includes(1));
 for(let i=0;i<3;i++){p.asleep=false;littleMoments(t,p,n+i*DAY,true)}
 assert.ok(p.moments.includes(3));memory(t,3,n,'Duplicate');assert.equal(shopData().pages.filter(a=>a.id===3).length,1);
 let page=shopData().pages[0];p.name='Finch';assert.equal(page.name,'Ash');
 let keep=copy(state);assert.ok(valid(keep));
 for(let f of [s=>s.street.styles[1]=88,s=>s.street.pages[0].kind='bad',s=>s.tanks[0].pet.moments.push(12),s=>s.street.served=22,s=>s.rep=-2,s=>s.tanks[0].tipDue=-1]){
 let bad=copy(keep);f(bad);assert.ok(!valid(bad))
 }
 scene='bays';openShopfront();tap('Visitors tab');tap('Rank tab');assert.ok(p.moments.includes(10));tap('Scrapbook +3');tap('Older');tap('Newer');tap('Done');
 meetCustomer();
 for(let [w,h] of [[320,568],[375,667],[393,852],[430,932],[768,1024],[1363,936]]){
 innerWidth=w;innerHeight=h;resize();
 for(let setting of ['', 'front','decor','furnish','ranks','regulars','visitor','scrap','settings','room']){
 scene=setting==='room'?'room':'bays';panel=setting==='room'?'':setting;check()
 }}
 console.log('Old rank and save migration, all perks, customisation, scrapbook retention, invalid saves and six screen sizes passed');
 t=fresh();p=t.pet;s=shopData();p.food=p.drink=35;t.cells[3].yieldPct=100;
 state.slots=2;let other=copy(t);other.pet.name='Bert';other.pet.health=5;state.tanks.push(other);
 let balance=state.coins;p.coat=3;show('settings');document.hidden=true;document.onvisibilitychange();window.onpagehide();
 clock+=HR;document.hidden=false;document.onvisibilitychange();window.onpageshow({persisted:true});
 assert.equal(panel,'away');assert.equal(s.visits,4);assert.equal(s.tips,4);assert.equal(state.coins,balance+4);
 assert.equal(t.totals.ate,1);assert.equal(t.totals.drank,1);assert.equal(other.totals.ate,1);
 assert.ok(s.pages.some(a=>a.id===4));assert.ok(absence.pages.some(a=>a.rows.some(r=>r[1].includes('Tips'))));
 tap('Continue');assert.equal(panel,'settings');resumeWorld();assert.equal(state.coins,balance+4);assert.equal(absence,null);
 dismiss();watchMode(true);learn(t,p,1200,clock);document.hidden=true;document.onvisibilitychange();clock+=HR;document.hidden=false;document.onvisibilitychange();assert.equal(p.studied,1200);assert.equal(panel,'');watchMode(false);assert.equal(panel,'away');tap('Continue');
 t=fresh();s=shopData();clock+=11*HR;resumeWorld(clock);assert.equal(s.visits,16);assert.ok(s.tips<=16);assert.equal(state.barrel,2);
 let tips=s.tips;resumeWorld(clock);assert.equal(s.tips,tips);
 t=fresh();p=t.pet;p.food=31;t.cells[3].yieldPct=100;let start=copy(state);
 clock+=3600000;resumeWorld(clock);let snap=[p.grazed,p.food,p.drink,shopData().tips,shopData().visits,state.coins];
 state=restoreWorld(start);absence=null;dismiss();
 for(let j=1;j<=60;j++)tick(n+j*60000);
 let live=tank().pet;assert.deepEqual([live.grazed,round(live.food),round(live.drink),shopData().tips,shopData().visits,state.coins],snap.map(round));
 console.log('Hidden tab, page restore, two bays, Watch suspension, eight-hour tip limit and live versus elapsed progress passed');
 let played=0,closed=0,resumed=0;
 class Context{
 constructor(){this.state='suspended';this.currentTime=1;this.destination={}}
 resume(){this.state='running';resumed++;return Promise.resolve()}
 suspend(){this.state='suspended';return Promise.resolve()}
 close(){this.state='closed';closed++;return Promise.resolve()}
 createOscillator(){return {frequency:{setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){},start(){played++},stop(){}}}
 createGain(){return {gain:{setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){}}}
 }
 window.AudioContext=Context;state.muted=false;unlockAudio();chime();assert.equal(played,1);
 audio.state='interrupted';unlockAudio();assert.equal(audio.state,'running');assert.equal(resumed,2);
 document.hidden=true;document.onvisibilitychange();assert.equal(audio.state,'suspended');chime();assert.equal(played,1);
 document.hidden=false;document.onvisibilitychange();assert.equal(audio.state,'running');
 toggleAudio();assert.equal(closed,1);unlockAudio();assert.ok(!audio);toggleAudio();assert.equal(played,2);
 let prev=audio;audio.state='closed';unlockAudio();assert.notEqual(prev,audio);
 closeSound();delete window.AudioContext;soundTest();assert.equal(soundState,'Audio unavailable');
 console.log('Web Audio unlock, interruption, mute, wake, closed context and no-audio fallback passed');
 t=fresh();p=t.pet;shopData().name='Juniper';state.coins+=100;takeLook(0,1);p.food=20;t.cells[3].yieldPct=100;save()
}
// No internet APIs, build dependencies, or external assets. Re-open with a running saved habitat.
const html=fs.readFileSync(__dirname+'/dist/index.html','utf8');
const icons=/<link rel="(?:apple-touch-icon|icon|manifest)"[^>]* href="[a-z0-9-]+\.(?:png|webmanifest)">/g;assert.equal(html.match(icons).length,3);
 // Two requests are allowed, both to this page's own address: the version number and the page itself (Phase 35.1).
 const own=["fetch('version.json',{cache:'no-store'})","fetch(home,{cache:'reload'})",'let home=new URL(\'./\',location).href'];for(let a of own)assert.equal(html.split(a).length,2,a);
assert.ok(!/(?:<script[^>]+src=|<link|<img|\bfetch\(|\bimport\(|https?:\/\/)/.test(own.reduce((s,a)=>s.replace(a,''),html.replace(icons,''))));
vm.runInNewContext('let stored=JSON.parse(localStorage.getItem("tinyHabitat.v1"));Date.now=()=>stored.seenAt+3600000;\n'+src+'\nassert.ok(!storageBad);assert.equal(panel,"away");assert.equal(tank().totals.ate,1);assert.equal(shopData().name,"Juniper");assert.equal(pick(0),1);assert.equal(shopData().visits,2);', {...sandbox});
vm.runInNewContext('let stored=JSON.parse(localStorage.getItem("tinyHabitat.v1"));Date.now=()=>stored.seenAt;\n'+src+'\nassert.ok(!storageBad);assert.ok(!absence);assert.equal(tank().totals.ate,1);assert.equal(shopData().visits,2);', {...sandbox});
console.log('Self-contained file, offline reload and second cold start passed');
