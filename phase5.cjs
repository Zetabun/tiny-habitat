// Run with node phase5.cjs. Use the same simulation and controls shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
 const n=Date.now(),copy=o=>JSON.parse(JSON.stringify(o));
 let clock=n;Date.now=()=>clock;
 function fresh(){
 clock=n;state=blank(n);state.muted=true;panel=tool='';scene='home';absence=game=zoom=null;watching=false;
 startTank();state.coins=500;wildStock().trips=1;spotID=trapID=lureID=eggID=0;return tank()
 }
 function tap(label){
 draw();let b=hits.find(h=>h.label===label);assert(b,label+' missing in '+hits.map(h=>h.label));b.fn();draw()
 }
 function layout(){
 draw();for(let b of hits)assert(b.x>=0&&b.y>=0&&b.x+b.w<=W&&b.y+b.h<=H,panel+' '+b.label)
 }
 function add(t,k,...ids){for(let i of ids){if(!left(t,k))locked(k)?t.bag[k]=1:giftOnly.includes(k)?returnGathered(k):assert(buy(t,k));assert(place(t,k,i,clock),k+' at '+i)}}
 function prepare(t,k){
 switch(k){
 case 'Woodlouse':add(t,'soil',0);add(t,'leaves',0);add(t,'nest',1);break;
 case 'Snail':add(t,'soil',0,1,2,3);add(t,'leaves',0);add(t,'water',0,1,2,3);break;
 case 'Cricket':add(t,'soil',0,1);add(t,'grass',0,1);add(t,'tent',2);break;
 case 'Ladybird':add(t,'flower',0);add(t,'frond',1,2);add(t,'dish',3);add(t,'water',3);break;
 case 'Frog':add(t,'pond',0);add(t,'water',0,0,0,0,0,0);add(t,'reeds',3,4);add(t,'stump',5);break;
 case 'Butterfly':add(t,'soil',0,1,2,3,4);add(t,'flower',0,1,2);add(t,'grass',3,4);add(t,'soil',9,10);add(t,'lamp',9,10);break;
 case 'Hedgehog':add(t,'leaves',0,1,2);add(t,'log',3);break;
 case 'Newt':add(t,'pond',0);add(t,'water',0,0,0,0,0,0);add(t,'reeds',2);add(t,'moss',3);break;
 case 'Firefly':add(t,'reeds',0,1,2);add(t,'moss',3,4,5);break;
 case 'Field mouse':add(t,'soil',0,1,2);add(t,'grass',0,1,2);add(t,'log',3);add(t,'seeds',4);break;
 case 'Toad':add(t,'pond',0);add(t,'water',0,0,0,0,0,0);add(t,'log',3);break;
 case 'Spider':add(t,'branch',0);add(t,'twigs',1,2);add(t,'log',3);break;
 case 'Gecko':add(t,'sand',0,1,2,3);add(t,'lamp',0);add(t,'burrow',4);add(t,'branch',5);break;
 case 'Hermit crab':add(t,'sand',0,1,2,3);add(t,'lamp',0);add(t,'shell',1);add(t,'dish',5);add(t,'water',5);break;
 case 'Axolotl':state.coins+=500;state.rack={n:6};assert(enlarge(t));add(t,'pond',0,2);add(t,'water',0,0,0,0,0,0,2,2,2,2,2,2);break;
 case 'Earthworm':add(t,'soil',0,1,2,3,4,5);add(t,'leaves',0);add(t,'water',0,1,2,3,4,5);add(t,'moss',1,2);break;
 case 'Moss sprite':add(t,'moss',0,1,2,3,4,5);add(t,'log',16);break;
 case 'Ember drake':add(t,'sand',0,1,2,3);add(t,'lamp',0);add(t,'rock',1,5);add(t,'slab',16);break;
 case 'Stag beetle':add(t,'soil',0,1,2,3);add(t,'rotlog',0,1);break;
 case 'Slow worm':add(t,'soil',0,1,2,3);add(t,'tinsheet',0);add(t,'compostheap',1);break;
 case 'Leopard slug':add(t,'soil',0,1,2,3);add(t,'shelffungi',0);add(t,'rotlog',1);add(t,'moss',2,3);break;
 case 'Hazel dormouse':add(t,'soil',0,1,2);add(t,'hazel',0,1);add(t,'honeysuckle',2);add(t,'branch',5);add(t,'twigs',6);break;
 case 'Dart frog':state.trips={done:{rain:1}};state.coins+=500;add(t,'soil',0,1,2,3);add(t,'mistbar',12);add(t,'bromeliad',0,1);add(t,'moss',3);add(t,'water',0,1);add(t,'soil',6);add(t,'lamp',6);break;
 case 'Leaf insect':state.trips={done:{rain:1}};state.coins+=500;add(t,'soil',0,1,2,3);add(t,'mistbar',12);add(t,'guava',0,1);add(t,'soil',6);add(t,'lamp',6);break;
 case 'Chameleon':state.trips={done:{rain:1}};state.coins+=500;add(t,'soil',0,1,2,3);add(t,'mistbar',12);add(t,'liana',0,1);add(t,'soil',9,10);add(t,'lamp',9,10);break;
 case 'Bearded dragon':state.trips={done:{desert:1}};state.coins+=500;add(t,'sand',0,1,2,3);add(t,'dunesun',12);add(t,'rock',0,1);add(t,'sandledge',5);break;
 case 'Jerboa':state.trips={done:{desert:1}};state.coins+=500;add(t,'sand',0,1,2,3);add(t,'dunesun',12);add(t,'saltbush',0,1);break;
 case 'Desert beetle':state.trips={done:{desert:1}};state.coins+=500;add(t,'sand',0,1,2,3);add(t,'dunesun',12);add(t,'sandledge',5);break;
 case 'Tortoise':state.trips={done:{desert:1}};state.coins+=500;add(t,'sand',0,1,2,3);add(t,'dunesun',12);add(t,'marigold',0,1);add(t,'saltbush',5);break;
 case 'Giant millipede':state.trips={done:{rain:1}};state.coins+=500;add(t,'soil',0,1,2,3);add(t,'mistbar',12);add(t,'leaves',0,1,2);add(t,'rotlog',5);break;
 case 'Scorpion':add(t,'sand',0,1,2,3);add(t,'lamp',0);add(t,'rock',1,5);break;
 case 'Sand lizard':add(t,'sand',0,1,2,3);add(t,'lamp',0);add(t,'cave',1);break
 }}
 let t=fresh();state.known=['Woodlouse'];tap('Explore');tap('Wildlife map');
 let land=sites.filter((_,i)=>!farSide(i)),names=land.map(a=>a[0]),hex=hits.filter(h=>names.includes(h.label.replace('Locked ','')));assert.equal(hex.length,land.length);
 assert.equal(hex.filter(h=>h.label.startsWith('Locked')).length,land.length-3);
 for(let a of hex)for(let b of hex)assert(a===b||a.x+a.w<=b.x||b.x+b.w<=a.x||a.y+a.h<=b.y||b.y+b.h<=a.y,a.label+' overlaps '+b.label);
 for(let x of hex){tap(x.label);assert.equal(panel,'wild');assert(!x.label.startsWith('Locked')||spotID<3)}
 tap('Leaf litter');assert.equal(spotID,0);tap('Critters at Leaf litter');tap('To the forest');tap('See catch odds');tap('To the forest');tap('Next Spot');tap('Previous Spot');
 tap('Get supplies');tap('Buy Willow basket');tap('Buy Berries');assert.equal(state.coins,488);
 assert(!buyGear(0,false));assert.equal(state.coins,488);tap('To forest');tap('Set trap');
 assert.equal(state.wild.bait[0],0);assert(state.wild.set);assert(!setTrap(0,0,0));assert(!collectTrap());
 t=fresh();state.coins=0;assert(!buyGear(0,true));assert(!setTrap(0,0,0));
 console.log('Map tiles, locks, shop, no double charge and trap setup passed');
 let outcomes=new Set(),rates=new Set();
 for(let s=0;s<sites.length;s++)for(let j=0;j<4;j++)for(let b=0;b<3;b++){if(!dwellers(s,j).length)continue;
 let {rate,pool,sum,weights}=chances(s,j,b);rates.add(rate);
 assert(rate>0&&rate<100);assert.notEqual(rate,chances(s,j,(b+1)%3).rate);if(!wetSpot(s)&&j<3)assert.notEqual(rate,chances(s,(j+1)%3,b).rate);
 let offset=0;
 for(let i=0;i<pool.length;i++){
 fresh();buyGear(j,false);buyGear(b,true);
 let r=[0,(offset+weights[i]*.5)/sum,[0,.5,.999999999,.25,.7][i]];offset+=weights[i];
 assert(setTrap(s,j,b,n,()=>r.shift()));let z=copy(state.wild.set);
 assert.equal(z.kind,kinds[pool[i]]);outcomes.add(z.kind);
 assert(z.due>n&&z.due<=n+3*HR);assert(valid(copy(state)));
 state=restoreWorld(copy(state));checkTrap(z.due-1);assert(!trapReady());assert.deepEqual(z,state.wild.set);
 checkTrap(z.due);assert(trapReady());assert(collectTrap());checkTrap(n+DAY);assert(!collectTrap());
 assert.equal(carried().length,1);assert.equal(carried()[0].kind,z.kind);assert.deepEqual(copy(carried()[0].stats),z.critter.stats);assert.equal(carried()[0].gender,z.critter.gender);assert.equal(state.wild.tally[z.kind],1);assert(state.known.includes(z.kind));assert(state.wild.traps[j]);assert(valid(copy(state)))
 }
 fresh();buyGear(j,false);buyGear(b,true);setTrap(s,j,b,n,()=>.999999);
 assert.equal(state.wild.set.kind,null);checkTrap(n+3*HR-1);assert(!trapReady());checkTrap(n+3*HR);
 assert(collectTrap());assert.equal(carried().length,0);assert(state.wild.traps[j])
 }
 assert.equal(outcomes.size,kinds.filter(k=>!mythic(k)&&!farHome(k)).length);assert(rates.size>=5);
 console.log('All 108 spot, trap and bait choices passed for every possible critter, early and late catches, misses, persistence and one-time collection');
 for(let k of kinds.filter(k=>!isFish(k))){
 t=fresh();wildStock().eggs[k]=2;assert(!placeEgg(t,k));assert.equal(wildStock().eggs[k],2);
 prepare(t,k);assert(!t.plan&&eggFits(t,k),k+JSON.stringify(stats(t)));
 assert(eggNeeds(k,stats(t)).every(([,v,g,low])=>low?v<=g:v>=g));
 advance(t,clock=n+HR);assert(!t.pet&&!t.plan);assert(placeEgg(t,k));assert(!placeEgg(t,k));assert(!reserveBay(t));
 assert.equal(state.wild.eggs[k],1);draw();scene='bays';draw();scene='home';
 advance(t,clock+=HATCH-1);assert(!t.pet);assert(valid(copy(state)));
 state=restoreWorld(copy(state));t=tank();let before=state.coins;advance(t,++clock);
 assert.equal(t.pet.kind,k);assert(t.pet.hatched&&t.pet.mind&&t.pet.trait);assert.equal(t.pet.born,clock);
 assert(!t.nursery&&!t.egg);assert(!placeEgg(t,k));assert.equal(state.wild.eggs[k],1);
 advance(t,clock);assert.equal(state.coins,before+25);assert(valid(copy(state)));show('pet');layout()
 }
 t=fresh();prepare(t,'Woodlouse');wildStock().eggs.Woodlouse=1;openBasket();tap('Place egg');assert(!t.plan);
 advance(t,clock=n+150000);pack(t,1);advance(t,clock+=HR);assert.equal(t.egg.ms,150000);assert.equal(bayAlert(t)[1],'Paused');
 add(t,'nest',1);advance(t,clock+=449999);assert(!t.pet);advance(t,++clock);assert(t.pet.hatched);
 t=fresh();prepare(t,'Frog');wildStock().eggs.Frog=1;placeEgg(t,'Frog');
 t.cells[0].dry=n+120000;advance(t,clock=n+HR);assert.equal(t.egg.ms,120000);assert(!t.pet);
 add(t,'water',0);advance(t,clock+=480000);assert.equal(t.pet.kind,'Frog');
 t=fresh();prepare(t,'Woodlouse');wildStock().eggs.Woodlouse=1;placeEgg(t,'Woodlouse');returnEgg(t);returnEgg(t);
 assert.equal(state.wild.eggs.Woodlouse,1);assert(placeEgg(t,'Woodlouse'));openShop('nest');tap('Refund build');tap('Confirm');
 assert.equal(state.wild.eggs.Woodlouse,1);assert(!tank().egg);assert.equal(state.coins,500);
 console.log('Species checks, occupied bays, incubation, evaporation, paused growth, safe refunds and unique hatching passed');
 for(let k of keys(furnishings)){
 t=fresh();assert(sprites[k]&&Math.max(...sprites[k].map(r=>r.length))<=(bigHomes.includes(k)||k==='claypipe'?21:newPieces[k]||['rotlog','sandledge','claycamel'].includes(k)?18:16),k);
 let at=18;if(waterOnly.includes(k)){t.water=1;if(seaOnly.includes(k))t.salt=true;at=afloat.includes(k)?3:43}state.xp=starXP(999);add(t,k,at);assert.equal(t.cells[at].o,k);assert(valid(copy(state)));draw();examine(t,at);layout();dismiss();
 let a=stats(t),before=stats(newTank(n));
 for(let [stat,count] of Object.entries(furnishings[k][2]))assert.equal(a[stat],before[stat]+count);
 assert(moveItem(t,at,at+1));pack(t,at+1);assert.equal(left(t,k),1);
 if(dens.includes(k)){let den=t.water?45:37;add(t,k,den);t.plan={kind:t.water?'Bullhead':'Woodlouse'};arrive(t,n);assert.equal(t.pet.nest,den)}
 if(gardenPlants.includes(k))assert(kinds.some(kind=>diets[kind][k]))
 }
 t=fresh();for(let k of keys(furnishings))delete t.bag[k];
 assert(valid(copy(state)));state=restoreWorld(copy(state));t=tank();assert.equal(t.bag.cave,0);
 buyGear(0,false);buyGear(0,true);setTrap(0,0,0,n,()=>.25);
 for(let mutate of [s=>s.wild.bait[1]=-1,s=>s.wild.set.due+=3*HR,s=>s.wild.set.kind='Frog',s=>s.wild.traps[0]=false,s=>s.wild.eggs.Frog=.5,s=>s.tanks[0].egg={kind:'Frog',ms:0},s=>s.tanks[0].bag.cave=-1]){
 let bad=copy(state);mutate(bad);assert(!valid(bad))
 }
 resumeWorld(clock=n+3*HR);assert(trapReady());assert(absence.pages[0].rows.some(([,s])=>s.includes('your trap')));
 assert(collectTrap());resumeWorld(clock);assert(!collectTrap());assert.equal(carried().length,1);assert.equal(carried()[0].kind,'Woodlouse');
 console.log('18 furnishing sprites, placement, inspection, movement, effects, packing, shelter, save upgrades and away recap passed');
 for(let [width,height] of [[320,568],[375,667],[390,844],[430,932],[844,390],[1200,900]]){
 t=fresh();innerWidth=width;innerHeight=height;resize();
 for(let name of ['shop','crate'])for(let i=0;i<4;i++){openShop(aisles[aisleNames[i]][0]);show(name);layout()}
 for(let name of ['explore','wild','outfit','forest','odds','basket']){show(name);layout()}
 for(eggID=0;eggID<kinds.length;eggID++)layout();eggID=0;
 buyGear(0,false);buyGear(0,true);setTrap(0,0,0,n,()=>.1);openForest();layout();checkTrap(n+3*HR);layout();tap('Open the trap');layout();T+=2;layout();tap('Find it a home');layout();dismiss()
 }
 t=fresh();state.slots=2;state.tanks.push(newTank(n));let two=state.tanks[1];
 prepare(t,'Woodlouse');wildStock().eggs.Woodlouse=1;placeEgg(t,'Woodlouse');
 prepare(two,'Frog');wildStock().eggs.Frog=1;placeEgg(two,'Frog');advance(t,n+HATCH);assert(!two.pet&&two.egg);
 advance(two,n+HATCH);assert.equal(two.pet.kind,'Frog');assert.equal(t.pet.kind,'Woodlouse');
 t=fresh();prepare(t,'Woodlouse');wildStock().eggs.Woodlouse=1;placeEgg(t,'Woodlouse');
 resumeWorld(clock=n+HR);assert(t.pet.hatched);assert.equal(t.pet.born,n+HATCH);
 assert(absence.pages.some(p=>p.rows.some(([,label])=>label.includes('hatched'))));
 let balance=state.coins;resumeWorld(clock);assert.equal(state.coins,balance);
 t=fresh();prepare(t,'Snail');wildStock().eggs.Snail=1;placeEgg(t,'Snail');
 buyGear(1,false);buyGear(1,true);setTrap(1,1,1,n,()=>.5);save()
}
vm.runInNewContext(src+'\nassert(!storageBad&&tank().egg.kind==="Snail"&&state.wild.set.trap===1&&state.wild.bait[1]===0)',{...sandbox});
console.log('Phone layouts, two independent nurseries and a cold restart with a trap and an incubating egg passed')
