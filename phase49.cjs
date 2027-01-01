// Run with node phase49.cjs. Use the same simulation and controls shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
 const noon=new Date(2026,11,26,12).getTime(),copy=o=>JSON.parse(JSON.stringify(o));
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
 function setup(t){
 if(isFish(t.pet.kind)){let k=t.pet.kind,g=['Eel','Crucian carp'].includes(k)?'sand':'gravel',a=t.cells[9]={o:{Bullhead:'riverstones',Eel:'riverstones',Perch:'driftwood','Crucian carp':'duckweed','Arctic char':'cobbles','Shore crab':'wrack','Beadlet anemone':'mussels',Shanny:'barnacles',Starfish:'mussels',Lumpsucker:'kelp',Seahorse:'rope'}[k]||'pondweed',at:clock,g:isSea(k)?'sand':g,vigour:60};t.soiling=20;t.cells[8]={g:isSea(k)?'sand':g,at:clock,...({'Beadlet anemone':{o:'rock'},Shanny:{o:'seashelf'},Lumpsucker:{o:'rock'},Seahorse:{o:'wrack'}}[k])};return a}
 let k=t.pet.kind,main={Cricket:'grass',Frog:'pond',Ladybird:'flower',Snail:'moss',Woodlouse:'leaves','Sand lizard':'rock',Butterfly:'flower',Hedgehog:'leaves',Newt:'pond',Firefly:'reeds','Field mouse':'seeds',Toad:'log',Spider:'branch',Gecko:'branch','Hermit crab':'shell',Scorpion:'rock',Axolotl:'pond',Earthworm:'leaves','Moss sprite':'moss','Ember drake':'rock','Stag beetle':'rotlog','Hazel dormouse':'hazel','Slow worm':'compostheap','Leopard slug':'shelffungi','Dart frog':'bromeliad','Leaf insect':'guava',Chameleon:'liana','Giant millipede':'rotlog','Bearded dragon':'rock',Jerboa:'saltbush','Desert beetle':'sandledge',Tortoise:'marigold'}[k];
 let a=t.cells[9]={o:main,at:clock,g:'soil',w:1,dry:clock+DAY,vigour:60};
 let b=t.cells[8]={g:'soil',o:'grass',at:clock,vigour:60};
 if(k==='Cricket'){delete b.o;t.cells[10].o='twigs'}
 if(k==='Snail')b.o='rock';
 if(k==='Frog'||k==='Newt'){a.w=6;t.soiling=20;for(let i of [10,17,18])t.cells[i]={ref:9}}
 if(k==='Axolotl'){while(t.cells.length<120)t.cells.push({});a.w=6;t.soiling=20;for(let i of [10,17,18])t.cells[i]={ref:9};t.cells[11]={o:'pond',at:clock,w:6,dry:clock+DAY};for(let i of [12,19,20])t.cells[i]={ref:11}}
 if(k==='Butterfly')t.cells[10].o='lantern';
 if(k==='Toad'){t.cells[20]={o:'dish',w:1,dry:clock+DAY};t.soiling=20}
 if(k==='Spider'){t.cells[10].o='twigs';t.soiling=20}
 if(k==='Hazel dormouse')t.cells[10].o='honeysuckle';if(k==='Leopard slug')t.cells[10].o='rotlog';if(k==='Dart frog')t.cells[10].o='moss';if(k==='Leaf insect')t.cells[10].o='liana';if(k==='Chameleon')t.cells[10].o=t.cells[11].o='lantern';if(k==='Giant millipede')t.cells[10].o='leaves';if(k==='Bearded dragon'||k==='Tortoise')t.cells[10].o='saltbush';if(k==='Jerboa'||k==='Desert beetle'){a.g='sand';t.soiling=20}
 if(k==='Gecko')t.cells[10].o=t.cells[11].o='lamp';
 if(k==='Hermit crab'){t.soiling=20;t.cells[10]={g:'sand'}}
 if(k==='Scorpion'){t.soiling=20;t.cells[10].o=t.cells[11].o='lamp'}
 if(k==='Moss sprite')t.soiling=20;
 if(k==='Ember drake'){t.soiling=20;t.cells[10].o=t.cells[11].o='lamp';t.cells[12]={o:'lamp',at:clock}}
 if(k==='Hedgehog'){t.cells[10].o='log';t.soiling=20}
 if(k==='Sand lizard'){t.cells[10].o=t.cells[11].o='lamp';t.cells[8]={g:'sand'}}
 return a
 }
 let t=fresh(),p=t.pet;
 p.born=noon-3*DAY;
 for(let [h,slot] of [[8,3],[9,0],[12,1],[18,2],[21,3],[24,3]]){
 let at=noon+(h-12)*HR;assert.equal(daySlot(p,at),slot);assert.equal(daySlot({...p,kind:'Snail'},at+12*HR),slot)
 }
 assert.equal(nextWork(p,noon+9*HR),noon+22*HR);
 assert.equal(nextWork({...p,kind:'Snail'},noon+11.9*HR),noon+12*HR);
 assert.equal(nextWork({...p,born:noon+1},noon+HR),noon+2*HR);
 assert.equal(clockText(noon-3*HR),'09:00');assert.equal(nextSwitch(p,noon-1),noon);
 assert.equal(nextSwitch({...p,kind:'Snail'},noon+11.5*HR),noon+12*HR);
 p.born=noon+10*HR;assert.equal(daySlot(p,p.born),4);assert.equal(nextSwitch(p,p.born),p.born+HR/4);
 assert.equal(daySlot(p,p.born+HR/4),3);
 for(let trait of keys(traits)){
 t=fresh();p=t.pet;p.trait=trait;delete p.mind;
 let m=innerLife(p),base=temperaments[trait][0];assert.equal(m.trust,base);
 tap('Ash');tap('Mind');tap(temperaments[trait][1]);T+=2;
 assert.equal(m.trust,base+5);assert.equal(motion(t).greeting,trait);assert.equal(p.bond,0);
 greet(t);assert.equal(m.trust,base+5);T+=5;assert.equal(motion(t).greeting,undefined);
 clock+=300000;greet(t);assert.equal(m.trust,base+10);
 care(t,'drink');care(t,'play');assert.equal(m.trust,base+13);assert.ok(p.bond>0);
 clock+=10*HR;greet(t);assert.equal(m.trust,base+13)
 }
 t=fresh();p=t.pet;p.trait='Timid';p.mind.trust=50;tapGlass(t,X+35,Y);assert.equal(reaction.u,X+35);
 greet(t);assert.ok(p.moments.includes(11));assert.ok(valid(copy(state)));
 console.log('Clock, settling period, midnight, five temperaments, trust and greeting cooldowns passed');
 t=fresh();p=t.pet;t.bag.twigs=1;assert.ok(place(t,'twigs',5));
 for(let j=0;j<3;j++)mealAt(t,p,5,clock+j);
 assert.equal(usualHour(p),-1);assert.equal(attached(p).i,5);assert.ok(p.moments.includes(10));
 for(let j=1;j<=2;j++)mealAt(t,p,5,clock+=DAY);
 assert.equal(usualHour(p),12);assert.equal(memoryStop(t,p,2,clock),5);
 assert.ok(moveItem(t,5,6));assert.equal(attached(p).i,6);assert.equal(memoryStop(t,p,1),6);assert.equal(favourite(p),6);
 assert.ok(valid(state));pack(t,6);assert.equal(attached(p),null);assert.ok(currentWish(t,p,clock).includes('miss'));
 assert.ok(place(t,'twigs',7));assert.equal(attached(p).i,7);assert.ok(valid(state));
 state=restoreWorld(copy(state));p=tank().pet;assert.equal(attached(p).i,7);assert.equal(usualHour(p),12);
 for(let change of [m=>m.trust=110,m=>m.places[0].i=32,m=>m.hours[0].hr=24,m=>m.places.push(m.places[0]),m=>m.effect={i:-1},m=>m.lastHello=-1]){
 let s=copy(state);change(s.tanks[0].pet.mind);assert.ok(!valid(s))
 }
 pack(tank(),7);clock+=4*DAY;assert.ok(place(tank(),'twigs',6));assert.equal(attached(p),null);
 let old=copy(state);delete old.tanks[0].pet.mind;assert.ok(valid(old));state=restoreWorld(old);assert.equal(tank().pet.trait,p.trait);assert.ok(valid(state));
 console.log('Meal learning, preferred item moves, packing, recognition, migration and malformed imports passed');
 for(let k of kinds){
 let n=profileOf(k).nocturnal?noon+12*HR:noon;
 t=fresh(k,n);p=t.pet;assert.equal(workSite(t,n),-1);let a=setup(t),b=t.cells[8];
 assert([9,11].includes(workSite(t,n)),k);if(k==='Axolotl')for(p.seed=0;plannedSite(t,n)!==9;)p.seed++;T=28-p.seed%23+3;assert.equal(motion(t).role,1,k);
 advance(t,n+HR-1);assert.ok(!p.mind.effect);advance(t,n+HR);
 assert.equal(t.totals.tended,1,k);assert.equal(p.mind.effect.i,9,k);
 tend(t,p,n+HR);assert.equal(t.totals.tended,1);
 if(k==='Woodlouse'||k==='Frog'||k==='Ladybird'||k==='Butterfly'||k==='Hedgehog'||k==='Newt'||k==='Firefly'||k==='Field mouse'||k==='Toad'||k==='Spider'||k==='Gecko'||k==='Hermit crab'||k==='Scorpion'||k==='Axolotl'||k==='Earthworm'||k==='Moss sprite'||k==='Ember drake')assert.equal(b.boostUntil,n+2*HR,k);
 if(k==='Snail')assert.ok(b.mossAge>=3);
 if(['Frog','Hedgehog','Newt','Axolotl','Toad'].includes(k))assert.ok(t.soiling<12);
 if(['Spider','Hermit crab','Scorpion','Moss sprite','Ember drake'].includes(k))assert.ok(t.soiling<20);
 if(k==='Hermit crab')assert.ok(t.cells[10].trail>=2);
 if(k==='Ladybird'||k==='Butterfly')assert.ok(a.bud>=2);
 if(k==='Cricket')assert.ok(b.sprout>=1);
 if(k==='Sand lizard')assert.ok(b.trail>=2);
 if(k!=='Frog')assert.equal(a.boostUntil,n+2*HR,k);
 assert.ok(valid(copy(state)),k);
 t=fresh(k,n+12*HR);setup(t);advance(t,clock+HR);assert.ok(!t.pet.mind.effect);
 t=fresh(k,n);advance(t,clock+HR);assert.ok(!t.pet.mind.effect)
 }
 console.log('All twelve habitat tasks, movement, local effects, sleep and missing conditions passed');
 t=fresh();setup(t);p=t.pet;p.mind.trust=51;
 state.slots=2;state.tanks.push(copy(t));state.tanks[1].pet.mind.trust=12;
 let initial=copy(state);
 for(let j=1;j<=120;j++)tick(clock=noon+j*60000);
 let live=copy(state);state=restoreWorld(initial);resumeWorld(clock);
 for(let i=0;i<2;i++){
 let q=state.tanks[i],other=live.tanks[i];assert.equal(q.totals.tended,2);
 assert.equal(q.totals.tended,other.totals.tended);assert.equal(q.cells[9].boostUntil,other.cells[9].boostUntil);
 assert.ok(abs(q.cells[9].yieldPct-other.cells[9].yieldPct)<.01);
 assert.equal(q.pet.mind.welcome,i?undefined:clock)
 }
 assert.ok(absence.pages[0].rows.some(row=>row[1].includes('Habitat tasks')));
 resumeWorld(clock);assert.equal(tank().totals.tended,2);assert.ok(valid(state));
 tap('Continue');assert.equal(greeting.p,tank().pet);assert.equal(tank().pet.mind.trust,51);
 assert.equal(tank().pet.mind.lastHello,0);
 for(let k of kinds){
 assert.ok(tw('00:00 - 00:00')+tw(work[k][0])<152,k);
 assert.ok(tw('Needs  /  '+work[k][1])<=170,k)
 }
 for(let [w,h] of [[320,568],[375,667],[393,852],[768,1024],[844,390],[1280,720]]){
 innerWidth=w;innerHeight=h;t=fresh();setup(t);resize();check();tap('Daily routine');check();tap('Habitat activity');check();
 tap('Find the spot');assert.equal(marker.index,9);tap('Ash');tap('Mind');check();tap('About memories');check();
 tap('Back to Mind');assert.equal(profileTab,3);tap('Routine');tap('Done');tap('Watch');check();
 assert.equal(hits.length,1);tap('Exit watch mode');check()
 }
 console.log('Two bays, offline versus live activity, return recognition, repeat resume and six screen sizes passed')
}
