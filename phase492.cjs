// Run with node phase492.cjs. Use the same simulation and controls shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
 const noon=new Date(2026,11,27,12).getTime(),copy=o=>JSON.parse(JSON.stringify(o));
 let clock=noon;Date.now=()=>clock;
 function fresh(kind='Cricket',at=noon){
 clock=at;panel=tool='';scene='home';watching=false;game=absence=reaction=greeting=investigation=null;
 actionUntil=0;T=30;state=blank(clock);state.muted=true;startTank();
 let t=tank();t.plan={kind};arrive(t,clock);t.step=8;
 Object.assign(t.pet,{name:'Ash',seed:1234,born:clock-3*HR,food:98,drink:98,fun:98});
 tick(clock);return t
 }
 function tap(label){draw();let b=hits.find(q=>q.label===label);assert.ok(b,label+' absent '+hits.map(h=>h.label));b.fn();draw()}
 function check(){draw();for(let b of hits)assert.ok(b.x>=0&&b.y>=0&&b.x+b.w<=W&&b.y+b.h<=H,panel+' '+b.label+' out of bounds')}
 function ready(kind,seed,at=noon){
 let t=fresh(kind,at),p=t.pet;
 p.seed=seed;
 const obj=(i,o,w=0)=>Object.assign(t.cells[i],{o,at:clock-7*HR,w,dry:clock+DAY,vigour:100,yieldPct:100});
 if(isFish(kind)){
 t.water=1;t.cells.forEach((a,i)=>a.g=i<8?'sand':'gravel');obj(1,'pondweed');obj(2,'crowfoot');obj(3,'pondweed');obj(4,'duckweed');obj(9,'riverstones');obj(10,'riverstones');obj(11,'cobbles');obj(12,'slab');obj(5,'driftwood');obj(6,'rock');obj(14,'shell');if(kind==='Crucian carp'){obj(13,'pondweed');obj(16,'pondweed')}if(kind==='Arctic char'){t.cool={lv:3};obj(13,'cobbles')}
 if(isSea(kind)){for(let a of t.cells)delete a.o;t.salt=true;t.cells.forEach((a,i)=>a.g=i<8?'sand':'gravel');({Starfish:['mussels','coralweed','rock','mussels','barnacles','sealettuce','seashelf'],Lumpsucker:['rock','kelp','rock','kelp','dulse','mussels','coral','seashelf'],Seahorse:['rope','wrack','dulse','kelp','coralweed','coral','seashelf']}[kind]||['wrack','sealettuce','rock','mussels','rock','seashelf','barnacles','seashelf']).forEach((o,i)=>obj(i+1,o))}
 }else if(kind==='Spider'){
 obj(1,'branch');obj(2,'twigs');obj(3,'heather');obj(4,'log');obj(5,'leaves');obj(6,'log')
 }else if(kind==='Gecko'){
 for(let i=0;i<3;i++)t.cells[i].g='sand';
 obj(7,'slab');obj(1,'branch');obj(2,'burrow');obj(3,'rock');obj(4,'lamp');obj(5,'twigs');obj(6,'heather')
 }else if(kind==='Hermit crab'){
 for(let i=0;i<8;i++)t.cells[i].g='sand';
 obj(1,'shell');obj(2,'driftwood');obj(3,'kelp');obj(4,'thrift');obj(5,'coral');obj(6,'lamp')
 }else if(kind==='Scorpion'){
 for(let i=0;i<8;i++)t.cells[i].g='sand';
 obj(1,'rock');obj(2,'rock');obj(3,'driftwood');obj(4,'lamp');obj(5,'slab');obj(6,'seaglass')
 }else if(kind==='Ember drake'){
 for(let i=0;i<8;i++)t.cells[i].g='sand';
 obj(1,'rock');obj(2,'rock');obj(3,'log');obj(4,'lamp');obj(5,'slab');obj(6,'twigs')
 }else if(kind==='Ember drake'){
 for(let i=0;i<8;i++)t.cells[i].g='sand';
 obj(1,'rock');obj(2,'rock');obj(3,'log');obj(4,'lamp');obj(5,'slab');obj(6,'twigs')
 }else if(kind==='Axolotl'){
 while(t.cells.length<120)t.cells.push({});for(let i of [18,20]){obj(i,'pond',6);for(let j of [i+1,i+8,i+9])t.cells[j]={ref:i}}
 obj(1,'reeds',1);obj(2,'moss',1);obj(3,'flower');obj(4,'log');obj(5,'leaves')
 }else if(kind==='Sand lizard'){
 for(let i=0;i<8;i++)t.cells[i].g='sand';
 obj(1,'rock');obj(2,'log');obj(3,'twigs');obj(4,'lamp')
 }else{
 for(let a of t.cells)Object.assign(a,{g:'soil',placed:clock});
 ['leaves','moss','log','twigs','grass','grass','grass','grass','flower','flower','flower','rock'].forEach((k,i)=>obj(i,k,i<4?1:0));
 if(['Frog','Newt','Toad'].includes(kind)){
 obj(36,'pond',6);for(let j of [37,44,45])t.cells[j]={ref:36}
 }}
 if(kind==='Butterfly'){obj(13,'lantern');obj(14,'clover')}
 if(kind==='Newt'){delete t.cells[11].o;obj(13,'reeds',1)}
 if(kind==='Firefly'){obj(13,'reeds',1);obj(14,'reeds',1);obj(16,'moss',1);obj(17,'moss',1)}
 if(kind==='Field mouse')obj(13,'seeds');
 if(kind==='Stag beetle'){obj(13,'rotlog');obj(14,'rotlog');obj(16,'stump');obj(17,'shroom')}
 if(kind==='Slow worm'){obj(13,'tinsheet');obj(14,'compostheap');obj(16,'nettle',1);obj(18,'leaves')}
 if(kind==='Leopard slug'){obj(13,'shelffungi',1);obj(14,'rotlog');obj(16,'shroom',1);obj(17,'stump');obj(18,'leaves')}
 if(kind==='Hazel dormouse'){obj(13,'hazel',1);obj(14,'honeysuckle',1);obj(16,'hazel',1);obj(17,'berry',1);obj(18,'branch');obj(19,'bluebell',1)}
 if(kind==='Dart frog'){obj(13,'mistbar');obj(14,'bromeliad',1);obj(22,'moss',1);obj(16,'bromeliad',1);obj(17,'orchid',1);obj(18,'frond',1)}
 if(kind==='Leaf insect'){obj(13,'mistbar');obj(14,'guava',1);obj(22,'liana',1);obj(16,'guava',1);obj(17,'orchid',1);obj(18,'berry',1);obj(19,'frond',1)}
 if(kind==='Chameleon'){obj(13,'mistbar');obj(14,'liana',1);obj(22,'liana',1);obj(16,'orchid',1);obj(17,'guava',1);obj(18,'lamp');obj(21,'lantern');obj(19,'branch');obj(20,'windfall')}
 if(farHome(kind)==='desert'){for(let i=0;i<8;i++)t.cells[i]={g:'sand'};for(let i=8;i<t.cells.length;i++)t.cells[i]={};obj(13,'dunesun');obj(5,'sandledge');obj(6,'cactus');obj(7,'aloe');if(kind==='Bearded dragon'){obj(1,'rock');obj(2,'saltbush',1);obj(3,'marigold',1);obj(4,'rock');obj(9,'marigold',1)}if(kind==='Jerboa'){obj(1,'saltbush',1);obj(2,'marigold',1);obj(3,'saltbush',1)}if(kind==='Desert beetle'){obj(1,'rock');obj(2,'sandledge');obj(3,'saltbush');obj(4,'sandledge')}if(kind==='Tortoise'){obj(6,'rock');obj(1,'marigold',1);obj(2,'saltbush',1);obj(3,'marigold',1)}}
 if(kind==='Giant millipede'){obj(13,'mistbar');obj(14,'leaves',1);obj(22,'rotlog');obj(16,'leaves',1);obj(17,'leaves',1)}
 if(kind==='Earthworm'){obj(13,'moss',1);obj(14,'leaves',1)}
 if(kind==='Moss sprite')for(let i of [13,14,16,17,18])obj(i,'moss');
 if(kind==='Earthworm'){obj(13,'moss',1);obj(14,'leaves',1)}
 if(kind==='Moss sprite')for(let i of [13,14,16,17,18])obj(i,'moss');
 if(kind==='Hedgehog'){obj(8,'leaves');obj(10,'leaves')}
 if(kind!=='Scorpion'&&!isFish(kind))obj(12,'dish',1);if(stats(t).warm<preferences(p).lo)obj(15,'rock');
 routine(t,p);return t
 }
 for(let kind of kinds)for(let seed=0;seed<16;seed++){
 let t=ready(kind,seed),p=t.pet,pref=preferences(p),fit=bayFit(t);
 assert(fit.native);assert(fit.thriving);assert.equal(fit.score,100,kind+seed+JSON.stringify(fit.rows.filter(a=>!a.done)));
 assert.equal(t.cells[p.nest].o,pref.bed);
 assert.equal(jobFor(0,t).answer,diets[kind][pref.food]);
 assert(lessons(t,p)[0].includes(shortItem(pref.bed).toLowerCase()));
 assert(lessons(t,p)[1].includes(favouriteFood(p).toLowerCase()));
 assert.deepEqual(preferences({...copy(p),name:'New'}),pref);
 assert(valid(copy(state)),kind);
 p.food=20;p.fun=60;assert.equal(bayAlert(t)[1],'Hungry');freeRange(t,p,noon,1);
 assert.equal(t.cells[p.snackTile].o,pref.food);assert.equal(p.fun,64);
 p.drink=35;
 let m=localVisit(t,{x:X,y:Y,lift:0},4);if(kind==='Scorpion'||isFish(kind))assert.equal(t.cells.findIndex((_,i)=>waterSource(t,i)),-1);else{assert.equal(m.visit.act,'At the water');assert(waterSource(t,m.visit.i))}
 p.drink=90;t.soiling=51;m=localVisit(t,{x:X,y:Y,lift:0},4);assert.equal(m.visit.act,'Hiding');
 assert.equal(bayFit(t).score,isFish(kind)?81:88,kind)
 }
 let t=ready('Sand lizard',0),p=t.pet;
 assert.equal(bayFit(t).score,100);pack(t,12);assert.equal(bayFit(t).score,88);
 assert.equal(bayFit(t).rows[3].item,'dish');
 pack(t,2);pack(t,3);pack(t,7);
 assert.equal(bayFit(t).rows[0].item,'log');assert(!bayFit(t).native);
 assert.equal(bayAlert(t)[1],'Habitat');
 t.garden.hours=6-1/HR;advance(t,noon+HR);assert.equal(gardenStage(t),0);
 t=ready('Frog',0);let i=t.pet.nest;
 assert(moveItem(t,i,19));assert.equal(t.pet.nest,19);assert.match(t.garden.events[0].text,/Moved/);
 assert(moveError(t,36,7));assert(moveItem(t,36,27));assert.equal(t.cells[36].ref,27);
 assert.equal(bayFit(t).score,100);t.chores.push({i:27,name:'Algae'});
 assert.equal(bayFit(t).rows[1].points,0);assert.equal(bayFit(t).rows[4].points,0);
 assert.equal(bayAlert(t)[1],'1 job');
 for(let i=0;i<60;i++)historyEvent(t,noon+i,'flower','Flower '+i);
 assert.equal(t.garden.events.length,48);assert(valid(copy(state)));
 let s=copy(state),a=s.tanks[0].garden;
 a.hours=73;assert(!valid(s));a.hours=1;a.events[0].icon='unknown';assert(!valid(s));
 delete s.tanks[0].garden;assert(valid(s));assert.equal(gardenStage(s.tanks[0]),0);
 // Compare elapsed and minute-by-minute overnight progress across each threshold.
 const night=noon+9*HR;
 for(let stage=1;stage<=3;stage++){
 function simulate(step){
 let t=ready('Sand lizard',15,night);
 t.garden.hours=gardenHours[stage]-.5;
 let a=t.cells[1],rate=bedRate(t,stats(t),a,1,night);a.yieldPct=0;
 for(let j=step;j<=120;j+=step)advance(t,night+j*60000);
 assert.equal(gardenStage(t),stage);let before=copy(t.garden);advance(t,night+2*HR);assert.deepEqual(t.garden,before);
 assert.equal(t.garden.events.filter(e=>e.text.startsWith('Reached')).length,1);
 assert(Math.abs(bedRate(t,stats(t),a,1,night+2*HR)/rate-(1+stage*.05)/(1+(stage-1)*.05))<1e-8);
 return [t.garden.hours,a.yieldPct,t.garden.events.find(e=>e.text.startsWith('Reached')).at]
 }
 let slow=simulate(1),fast=simulate(120);slow.forEach((n,i)=>assert(Math.abs(n-fast[i])<1e-6,n+' vs '+fast[i]))
 }
 t=ready('Sand lizard',15);t.soiling=60;advance(t,noon+HR/4);assert.equal(t.garden.hours,0);
 t=ready('Sand lizard',15);let trust=t.pet.mind.trust;advance(t,noon+2*HR);
 assert.equal(t.pet.mind.trust,trust+2);assert.equal(t.garden.events.filter(a=>a.text.includes('felt at home')).length,1);
 for(let [w,h] of [[320,568],[375,667],[393,852],[430,932],[844,390],[1363,936]]){
 innerWidth=w;innerHeight=h;t=ready('Sand lizard',0);resize();check();
 tap('Ash');tap('Fit 100%');check();tap('Personal likes');check();tap('Forage / Rock');check();
 tap('Back');tap('Habitat fit');tap('History');check();tap('Stages');check();tap('Habitat fit');tap('Tank status');check();
 tap('Habitat fit   100%');tap('History');
 for(let j=0;j<6;j++)historyEvent(t,noon+j,'grass','Event '+j);
 tap('Older');assert.equal(historyPage,1);tap('Newer');assert.equal(historyPage,0);
 dismiss();tool='pond';t.bag.pond=1;check();placementPreview(t,7,'pond',true);placementPreview(t,24,'pond',false)
 }
 console.log('Phase 4.9.2 passed for all taste combinations, actions, history, saves, growth milestones, resuming and panel bounds.')
}
