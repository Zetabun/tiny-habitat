// Run with node phase47.cjs. Use the same simulation and controls shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
 const n=new Date(2026,11,26,12).getTime(),copy=o=>JSON.parse(JSON.stringify(o));
 Date.now=()=>n;
 function fresh(kind='Cricket'){
 state=blank(n);state.muted=true;absence=null;startTank();let t=tank();t.last=n;t.plan={kind};arrive(t,n);t.pet.name='Twig';t.step=8;return t
 }
 function tap(label,...args){draw();let b=hits.find(x=>x.label===label);assert.ok(b,label+' in '+hits.map(x=>x.label));b.fn(...args);draw()}
 function checkLayout(){
 draw();for(let {x,y,w,h,label} of hits)assert.ok(x>=0&&y>=0&&x+w<=W&&y+h<=H,label+' at '+[x,y,w,h,W,H])
 }
 for(let k of kinds){
 let t=fresh(k),p=t.pet;
 assert.ok(influences[k]&&diets[k]&&speciesFacts[k]);
 assert.equal(lessons(t,p).length,8);assert.equal(new Set(lessons(t,p)).size,8);
 for(let o of keys(diets[k])){
 let a=t.cells[0]={o,g:'soil',w:1,vigour:95,yieldPct:99};
 p.food=20;p.drink=100;freeRange(t,p,n,1);assert.equal(p.food,20);
 a.yieldPct=100;freeRange(t,p,n,0);assert.equal(p.food,20);
 freeRange(t,p,n,1);assert.equal(p.food,74,k+' '+o);assert.equal(a.yieldPct,0);
 assert.equal(p.events[0].icon,'food');assert.equal(p.feeds,0);
 ecosystem(t,stats(t),n+HR,1);assert.ok(a.yieldPct>0&&a.yieldPct<100)
 }
 let a=t.cells[0]={o:'pond',w:1,yieldPct:100};p.drink=22;addJob(t,'Algae',0);freeRange(t,p,n,1);assert.equal(p.drink,22);assert.ok(!forageOK(t,a,0));
 clean(t,0,n);freeRange(t,p,n,1);assert.equal(p.drink,100);assert.equal(p.events[0].icon,'drop');
 p.drink=5;a.w=0;freeRange(t,p,n,1);assert.equal(p.drink,5)
 }
 let t=fresh(),p=t.pet;t.cells[8]={o:'grass',g:'soil',w:1};
 let rate=()=>bedRate(t,stats(t),t.cells[8],8,n),r=rate();
 t.cells[9]={o:'twigs'};assert.ok(rate()>r);let healthy=rate();
 for(let i=0;i<3;i++)addJob(t,'Scoop',20+i);
 ecosystem(t,stats(t),n+7*HR,7);assert.ok(t.soiling>50&&rate()<healthy);
 while(t.chores.length)clean(t,0);assert.ok(t.soiling<50&&rate()===healthy);
 t.cells[8].vigour=20;assert.equal(rate(),0);
 console.log('All twelve diets, ripeness, regrowth, clean water, sleep, habitat bonuses and dirt passed');
 t=fresh('Frog');p=t.pet;
 t.bag.pond=1;t.bag.water=3;t.bag.soil=4;t.bag.flower=1;
 assert.ok(place(t,'pond',0));examine(t,9);assert.equal(focusTile,0);tap('Fill pond  ×3');assert.equal(t.cells[0].w,3);assert.equal(left(t,'water'),0);
 tap('Get water');let coins=state.coins;tap('Buy jug and water');assert.equal(t.cells[0].w,6);assert.equal(left(t,'water'),5);assert.equal(state.coins,coins-6);tap('Full');assert.equal(left(t,'water'),5);
 tap('Move');tap('Choose tile',...tilePoint(7));assert.equal(tool,'move');assert.equal(t.cells[0].w,6);
 tap('Choose tile',...tilePoint(1));assert.equal(tool,'');assert.equal(cell(t,10).w,6);assert.ok(t.cells[8].ref==null);
 assert.ok(place(t,'soil',35));assert.ok(place(t,'soil',36));examine(t,35);tap('Water soil  ×1');tap('Already watered');assert.equal(t.cells[35].w,1);assert.equal(left(t,'water'),4);
 dismiss();assert.ok(place(t,'flower',35));Object.assign(t.cells[35],{yieldPct:64,vigour:86});
 tap('Care');tap('Inspect tank items');tap('Choose tile',...tilePoint(35));tap('Move');tap('Choose tile',...tilePoint(36));
 assert.equal(t.cells[36].yieldPct,64);assert.equal(t.cells[36].vigour,86);assert.equal(t.cells[35].w,1);assert.ok(!t.cells[36].w);
 examine(t,36);tap('Water plant  ×1');assert.equal(t.cells[36].w,1);assert.equal(left(t,'water'),3);assert.ok(valid(copy(state)));tap('Done');
 console.log('Direct care, jug purchase, refill limits, overlapping pond moves and plant transfers passed');
 watchMode(true);learn(t,p,10000,n);document.hidden=true;learn(t,p,45000,n+45000);document.hidden=false;
 watchMode(false);learn(t,p,45000,n+90000);assert.equal(p.studied,10000);
 state=restoreWorld(copy(state));t=tank();p=t.pet;watchMode(true);learn(t,p,35000,n+125000);assert.equal(p.knowledge.length,1);assert.equal(p.studied,0);
 let next=p.readyAt;assert.equal(next,n+245000);learn(t,p,60000,next-1);assert.equal(p.studied,0);
 learn(t,p,5000,next+1000);assert.equal(p.studied,1000);
 for(let j=0;j<9;j++)learn(t,p,45000,p.readyAt+45000);
 assert.equal(new Set(p.knowledge.map(a=>a.s)).size,8);watchMode(false);
 for(let i=0;i<35;i++)thought(p,n+i,'Hello '+i);assert.equal(p.events.length,32);
 tap('Twig');tap('Log');tap('Older');assert.equal(logPage,1);tap('Watch notes');assert.equal(logPage,0);tap('Older');tap('Profile');dismiss();
 console.log('Visible Watch time, resuming, cooldown, full collection and personal log pages passed');
 let old=copy(state);delete old.tanks[0].pet.coat;delete old.log.Frog.colours;delete old.tanks[0].pet.knowledge;delete old.tanks[0].pet.events;
 assert.ok(valid(old));restoreWorld(old);assert.equal(old.tanks[0].pet.coat,0);assert.ok(old.log.Frog.colours.includes(0));
 assert.deepEqual([0,.65,.88,.97,.995,.9975,.99999].map(rollColour),[0,1,2,3,4,5,5]);
 assert.ok(searchFind(t,n,'forage'));assert.equal(state.finds.length,1);findID=state.finds[0];placeFind(t,63);assert.equal(storedAt(findID),0);
 assert.ok(moveError(t,36,63));draw();assert.equal(find(...tilePoint(63)).label,treasures[findID][0]);tap(treasures[findID][0]);assert.equal(panel,'find');tap('Move to this tank');tap('Choose tile',...tilePoint(62));assert.equal(t.displays.length,1);
 state.slots=2;state.tanks.push(newTank(n));placeFind(state.tanks[1],61);assert.equal(storedAt(findID),1);assert.equal(t.displays.length,0);
 assert.ok(valid(copy(state)));save();
 for(let mutate of [s=>s.tanks[0].pet.coat=6,s=>s.tanks[0].pet.events[0].icon='bad',s=>s.tanks[0].cells[36].yieldPct=104,s=>s.tanks[0].displays=[{i:1,id:findID}],s=>s.finds.push(findID)]){
 let bad=copy(state);mutate(bad);assert.ok(!valid(bad))
 }
 for(let [w,h] of [[320,568],[375,667],[393,852],[430,932]]){
 innerWidth=w;innerHeight=h;resize();
 for(let key of ['object','ground','supplyWater','stats','log','find','finds','colours','care','pet','book']){show(key);checkLayout()}
 dismiss()
 }
 console.log('Classic migration, colour odds, unique displays, import rejection and phone bounds passed');
 t=fresh();p=t.pet;let start=n-300000;p.born=t.last=state.seenAt=start;p.food=p.drink=25;
 t.cells[4]={g:'soil',o:'grass',at:start,yieldPct:100};t.cells[1]={o:'dish',w:1,dry:n+DAY};
 state.slots=2;let other=newTank(start);state.tanks.push(other);
 other.plan={kind:'Snail'};arrive(other,start);other.pet.name='Cloud';
 resumeWorld(n);assert.equal(panel,'away');assert.equal(absence.pages.length,2);
 assert.ok(absence.pages[0].rows.some(([,s])=>s.includes('Meals found')));assert.equal(t.totals.drank,1);assert.ok(!other.totals?.ate);
 assert.equal(p.knowledge.length,0);assert.ok(!other.pet.events.some(e=>e.icon==='food'));
 checkLayout();tap('Next page   1/2');tap('Continue');assert.equal(absence,null);
 let balance=state.coins;resumeWorld(n+1000);assert.equal(absence,null);assert.equal(t.totals.ate,1);assert.equal(state.coins,balance);
 assert.ok(valid(copy(state)));searchFind(t,n,'forage');save();
 console.log('Per-bay offline changes, automatic meals, no duplicate recap or rewards passed')
}
// Execute the script a second time with the actual save, including a gem in the resident log.
// Its clock starts where the save stopped: the log keeps 32 lines, so days later the gem would have scrolled away.
vm.runInNewContext('let stored=JSON.parse(localStorage.getItem());Date.now=()=>stored.seenAt;\n'+src+'\nassert.ok(!storageBad && tank()?.pet?.events.some(e=>e.icon==="gem"))',{...sandbox});

const guide=fs.readFileSync(__dirname+'/AGENTS.md','utf8');
const version=src.match(/VERSION='([0-9.]+)'/)[1];
assert.ok(guide.includes('Game version '+version+' ·'),'Update AGENTS.md before release');
assert.ok(guide.includes('Standing release rule'));console.log('Reload and guide version '+version+' passed');
