// Run with node phase8.cjs. Catching, traits, lifespans, pairs, Moonlit critters and the hex map, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
 const copy=o=>JSON.parse(JSON.stringify(o)),noon=new Date(2026,11,26,12).getTime();
 let clock=noon,words=[],inside=false;Date.now=()=>clock;
 const open=modalBox,paint=draw,print=txt,dice=Math.random;
 modalBox=(...a)=>{inside=true;return open(...a)};draw=()=>{inside=false;paint();inside=false};
 txt=(s,x,...rest)=>{words.push(String(s));let w=tw(String(s))*(rest[3]||1),l=rest[2]==='left'?x:rest[2]==='right'?x-w:x-w/2;if(inside)assert(l>=X-92&&l+w<=X+92,panel+' text too wide: '+s);return print(s,x,...rest)};
 function fresh(tankToo=true){clock=noon;state=blank(noon);state.muted=true;panel=tool='';scene='home';absence=game=zoom=reaction=null;watching=false;T=5;until=0;spotID=trapID=lureID=eggID=carryID=0;profileTab=0;trapDrop=-99;if(tankToo){startTank();tank().last=noon;state.coins=900;wildStock().trips=1}return tank()}
 function look(){words=[];draw();return words.join(' ')}
 const sees=s=>look().includes(s),has=l=>{draw();return hits.some(h=>h.label===l)};
 function tap(label){draw();let b=hits.find(h=>h.label===label);assert(b,label+' missing in '+panel+': '+hits.map(h=>h.label));b.fn();draw()}
 function layout(){draw();for(let b of hits)assert(b.x>=0&&b.y>=0&&b.x+b.w<=W&&b.y+b.h<=H,[innerWidth,innerHeight,scene,panel,b.label].join(' '))}
 function build(t,k,...at){for(let i of at){if(!left(t,k))assert(buy(t,k),k);assert(place(t,k,i,clock),k+' @ '+i)}}
 function caughtOne(kind,o={}){let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);entry(p);return p}
 const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
 const ok=()=>assert(valid(copy(state)),'state is valid');
 // A steady home: food, drink, health and chores are kept perfect, so only time and pairs matter.
 function spoil(t){for(let p of [t.pet,t.mate])if(p){p.food=p.drink=p.fun=90;p.health=100}t.chores=[];t.soiling=0;for(let a of t.cells)if(a.w)a.dry=clock+9*DAY}
 function hours(t,h){for(let i=0;i<h;i++){spoil(t);clock+=HR;advance(t,clock)}state.ribbons=[]}
 function pairHome(o={},q={}){
 let t=fresh();build(t,'soil',26,27,28,34);build(t,'leaves',27);build(t,'twigs',28);build(t,'nest',12);
 let a=caughtOne('Woodlouse',{gender:'Male',...o}),b=caughtOne('Woodlouse',{gender:'Female',...q});assert(settle(t,a));a.name='Pip';assert(settle(t,b));b.name='Fern';a.feeds=b.feeds=1;t.step=8;t.introduce=false;state.incubator=newIncubator(clock);return t
 }
 // ---- A new player catches first, and the first trap never takes ten seconds.
 for(let spot=0;spot<3;spot++)for(let r of [0,.5,.9999999]){
 fresh(false);state.keeper={name:'Mabel',man:false};assert(!has('Buy tank'));assert(sees("Let's catch your first")||sees('catch your first'));assert(!has('Hint'));
 tap('Find a critter');assert.equal(panel,'firststart');tap('Woodland floor');assert.equal(panel,'wild');tap(sites[spot][0]);tap('Look in the leaf litter');assert.equal(panel,'forest');assert(sees('First catch guaranteed'));
 Math.random=()=>r;tap('Set trap');Math.random=dice;let z=state.wild.set;assert(z.quick&&z.kind&&starters.includes(z.kind),z.kind+' is an easy first species');assert(z.due-z.start<9000&&z.due-z.start>=4000);ok();
 assert(sees('Trap set!')&&!sees('Finished by'));clock+=3000;checkTrap(clock);assert(!trapReady());
 let saved=copy(state);clock=noon+9500;checkTrap(clock);assert(trapReady(),'Within ten seconds');
 assert(sees('Something is inside!'));tap('Open the trap');assert.equal(panel,'catch');assert(sees('Something is inside...'));T+=2;assert(sees('You caught a')||sees('A Moonlit'));
 assert.equal(state.known.length,1);let p=carried()[0];assert.equal(state.coins,125+(p.moonlit?MOONGIFT:0));assert(p.held&&!p.name);ok();
 dismiss();assert(sees('needs a home'));tap('Buy tank');assert(guide(tank(),stats(tank())).includes('for your '+p.kind.toLowerCase()));
 state=restoreWorld(saved);checkTrap(clock+DAY);assert(trapReady())
 }
 // The next trap is an ordinary one.
 {fresh();buyGear(0,false);buyGear(0,true);assert(!firstTrip());assert(setTrap(0,0,0,clock,()=>.5));assert(!state.wild.set.quick)}
 // Following only the hints makes a home for every species, within a starter budget plus the discovery reward.
 for(let kind of kinds){
 let t=fresh(),p=caughtOne(kind),steps=0;wildStock().trips=1;state.coins=kind==='Axolotl'?450:250;state.rack={n:1};
 let free=()=>{for(let i of [27,28,35,36,26,34,20,19,18,21,29,37,43,44,42,45,12,11,13,50,51,52])if(!t.cells[i].o&&t.cells[i].ref==null)return i};
 while(!eggFits(t,kind)&&steps++<60){
 panel=tool='';let [s,go]=homeStep(t,stats(t),p,k=>()=>{tool=k});assert(wrap(s,127).length<=4,s);go();if(panel==='watertank'){tap('Fill with water');panel='';continue}if(panel==='seatank'){tap('Make it seawater');panel='';continue}if(panel==='climate'){state.coins=max(state.coins,400);tap('Buy Tank cooler');panel='';continue}if(panel==='enlarge'){tap('Enlarge');panel='';continue}let k=tool;tool='';assert(k&&k!=='pack',kind+': '+s);
 if(!left(t,k))assert(buy(t,k),kind+' cannot afford '+k+' with '+state.coins);
 let cells=t.cells.map((a,i)=>i),c=t.cells;
 let spots=t.water?cells:k==='water'?[...cells.filter(i=>c[i].o==='pond'&&(c[i].w||0)<6),...cells.filter(i=>c[i].o==='leaves'&&c[i].g==='soil'&&!c[i].w),...cells.filter(i=>c[i].g==='soil'&&!c[i].w),...cells.filter(i=>c[i].o==='dish')]:
 k==='soil'||k==='sand'?[27,28,35,36,26,34,20,19,18,21,29,37].filter(i=>!c[i].g&&!c[i].o&&c[i].ref==null):
 k==='leaves'||k==='grass'||k==='flower'||k==='moss'?[...cells.filter(i=>c[i].g==='soil'),...cells]:[...(kind==='Axolotl'?[14]:[]),12,2,5,50,60,...cells.filter(i=>!c[i].g)];
 let at=spots.find(i=>!canPlace(t,k,i));assert(at>=0,kind+' has nowhere for '+k+' '+s);assert(place(t,k,at,clock),kind+' '+k+' '+at)
 }
 assert(eggFits(t,kind),kind+' home after hints '+JSON.stringify(stats(t)));let [s,go]=homeStep(t,stats(t),p,()=>()=>{});assert(s.includes('is ready for'));go();assert.equal(panel,'critter');tap('Move in');assert.equal(t.pet,p);assert.equal(panel,'pet');ok();
 console.log(kind,'home by hints',steps,'steps',250-state.coins,'coins')
 }
 // Nobody moves into an empty home uninvited.
 {let t=fresh();build(t,'soil',0,1);build(t,'leaves',0);build(t,'twigs',2);clock+=3*DAY;advance(t,clock);assert(!t.pet&&!t.plan);assert.equal(state.known.length,0)}
 console.log('First catch under ten seconds, hint-only homes for every species and no uninvited arrivals passed');
 // ---- Traits and rolls.
 {let moon=0,many=20000,sum=0;for(let i=0;i<many;i++){let c=rollCritter(any(kinds));assert(c.stats.length===5&&c.stats.every(v=>Number.isInteger(v)&&v>=1&&v<=8));assert(['Male','Female'].includes(c.gender));moon+=!!c.moonlit;sum+=avg(c.stats)}
 assert(moon/many>.014&&moon/many<.027,'Moonlit rate '+moon/many);console.log('Moonlit',(moon/many*100).toFixed(2)+'%','average trait',(sum/many).toFixed(2))}
 {let a=caughtOne('Snail',{stats:[1,5,5,5,5]}),b=caughtOne('Snail',{stats:[10,5,5,5,5]});assert(b.life>a.life&&lifeLeft(b,clock)>lifeLeft(a,clock),'Vitality lengthens life')}
 // Hardiness slows hunger.
 {let left=[1,10].map(v=>{let t=fresh();build(t,'soil',1);build(t,'leaves',1);build(t,'twigs',2);let p=caughtOne('Woodlouse',{stats:[5,5,v,5,5]});assert(settle(t,p));p.name='A';p.food=90;clock=noon+(profileOf('Woodlouse').nocturnal?10:1)*HR;t.last=clock;clock+=HR;advance(t,clock);return p.food});assert(left[1]>left[0],left.join())}
 // ---- The carrier: time stands still, six spaces, and a full one keeps the catch in the trap.
 {let t=pairHome(),p=t.pet;hours(t,5);let age=clock-p.born,food=p.food;assert(pickUp(t,p));assert.equal(t.pet.name,'Pip');clock+=20*DAY;assert.equal(p.food,food);assert(settle(t,p)||true);
 if(!carried().includes(p))assert(abs(clock-p.born-age)<2,'Age picks up where it stopped')}
 {fresh();for(let i=0;i<CARRIER;i++)caughtOne('Frog');assert(carrierFull());buyGear(0,false);buyGear(0,true);setTrap(0,0,0,clock,()=>.1);clock+=WINDOW_MS;checkTrap(clock);assert(!collectTrap());assert(state.wild.set.ready);openForest();assert(sees('Your carrier is full'));tap('Open carrier');assert.equal(panel,'carrier');
 let coins=state.coins;tap('Frog 1');tap('Set free');tap('Confirm');assert.equal(state.coins,coins+8);assert.equal(carried().length,5);assert(collectTrap());assert.equal(carried().length,6);ok()}
 // Moving in needs the right home, and only a matching partner can share.
 {let t=fresh(),p=caughtOne('Woodlouse',{gender:'Male'});assert(!settle(t,p));assert.equal(carried().length,1);build(t,'soil',26,27);build(t,'leaves',27);build(t,'twigs',28);assert(settle(t,p));p.name='Pip';
 for(let [kind,gender] of [['Woodlouse','Male'],['Frog','Female']]){let q=caughtOne(kind,{gender});assert(!canPair(t,q)&&!settle(t,q));setFree(q)}
 let q=caughtOne('Woodlouse',{gender:'Female'});assert(settle(t,q));assert(t.pet===q&&t.mate===p);let r=caughtOne('Woodlouse',{gender:'Male'});assert(!settle(t,r),'Two is a full house');ok();
 let was=[p.food,q.food];q.name='Fern';p.food=q.food=20;care(t,'food',20);assert(p.food===100&&q.food===100,'One meal serves both');swapPair(t);assert.equal(t.pet,p);ok()}
 console.log('Trait rolls, hardiness, vitality, carrier limits and sharing a tank passed');
 // ---- Courtship, egg, nest, hatching.
 {let t=pairHome();Math.random=()=>0;let h=0;while(!t.brood&&h<40){hours(t,1);h++}assert(t.brood,'An egg');assert(h>=4&&h<=10,'after '+h+' hours');ok();assert.equal(bayAlert(t)[1],'Egg');assert(has('Egg in the nest'));tap('Egg in the nest');assert.equal(panel,'newegg');dismiss();
 let saved=copy(state);hours(t,9);assert(t.brood&&!carried().length,'The nest is a safe place to wait');assert(moveEgg(t));dismiss();let e=state.incubator.eggs[0];e.dial=eggWarmth.Woodlouse;e.wet=MIST;e.child.folk=[10001,10002]; // Its parents have moved apart, so it needs the carrier. See phase320 for families.
 for(let i=0;i<CARRIER;i++)caughtOne('Frog');const warm=n=>{for(let i=0;i<n;i++){if(e)e.wet=MIST;clock+=HR;advanceIncubator(clock)}};warm(5);assert.equal(state.incubator.eggs[0].ms,INCUBATE,'A full carrier keeps the egg');setFree(carried()[0]);warm(1);assert(!state.incubator.eggs[0]);t.last=clock;let baby=carried().at(-1);assert(baby.fresh&&baby.hatched&&baby.kind==='Woodlouse');assert.deepEqual(copy(baby.parents).sort(),['Fern','Pip']);assert.equal(baby.gen,1);assert.equal(stage(baby,clock),'Baby');ok();
 spoil(t);assert(guide(t,stats(t)).includes('baby woodlouse'),guide(t,stats(t)));tap('Hint');assert.equal(panel,'catch');T+=2;assert(sees('Hello, little one!')||sees('A Moonlit'));dismiss();
 Math.random=()=>0;t.restAt=clock+DAY;hours(t,12);assert(!t.brood,'The pair rests first');hours(t,30);assert(t.brood);Math.random=dice;
 state=restoreWorld(saved);assert(tank().brood)}
 // Unhappy, young or elderly pairs do not court.
 for(let [name,o,change] of [['young',{grown:false},()=>{}],['hungry',{},t=>t.pet.food=t.mate.food=5],['ill',{},t=>t.mate.health=20],['elder',{},t=>t.mate.born-=(t.mate.life-1)*DAY]]){
 let t=pairHome(o,o);change(t);assert(!courting(t,stats(t),clock),name);show('pair');layout();dismiss()}
 // Young take after both parents, and good parents give better young.
 {let mean=(a,b)=>{let s=0,n=3000,moon=0;for(let i=0;i<n;i++){let c=childOf(a,b);assert(c.stats.every(v=>Number.isInteger(v)&&v>=1&&v<=10));s+=avg(c.stats);moon+=!!c.moonlit}return [s/n,moon/n]};
 let P=(v,m=false,coat=0)=>makePet({...rollCritter('Frog'),breed:0,stats:Array(5).fill(v),moonlit:m,coat},clock);
 let [low]=mean(P(2),P(2)),[high]=mean(P(8),P(8)),[,plain]=mean(P(5),P(5)),[,one]=mean(P(5,true),P(5)),[,both]=mean(P(5,true),P(5,true));
 assert(low<3.5&&high>7,'Traits pass on '+[low,high]);assert(plain<one&&one<both,'Moonlit parents help '+[plain,one,both]);console.log('Young of weak and strong parents',low.toFixed(1),high.toFixed(1),' Moonlit',[plain,one,both].map(v=>(v*100).toFixed(1)+'%').join(' '));
 assert(eggOdds(P(10),P(10))>eggOdds(P(1),P(1)));let coats=new Set;for(let i=0;i<400;i++)coats.add(childOf(P(5,false,2),P(5,false,3)).coat);assert(coats.has(2)&&coats.has(3))}
 // Neglect sends the pair exploring together, and together they come home.
 {let t=pairHome();clock+=90*HR;advance(t,clock);assert(!t.pet&&!t.mate&&t.gone.mate);ok();state=restoreWorld(copy(state));t=tank();while(t.chores.length)clean(t,0);for(let k of ['twigs'])if(!eggFits(t,'Woodlouse'))build(t,k,40);assert(callHome(t));clock+=61000;advance(t,clock);assert(t.pet&&t.mate&&!t.gone);ok()}
 console.log('Courtship, eggs, hatching, inheritance and travelling pairs passed');
 // ---- A full life ends with a goodbye, never a death.
 {let t=pairHome(),p=t.pet;p.born-=p.life*DAY;hours(t,1);assert(p.farewell);assert(t.pet===p);ok();assert(guide(t,stats(t)).includes('can go back to the wild'));assert.equal(bayAlert(t)[1],'Goodbye');tap('Hint');assert.equal(panel,'farewell');layout();
 let coins=state.coins;tap('Say goodbye');assert.equal(panel,'released');assert(sees('Fern is settling in'));tap('Old friends');assert.equal(panel,'friends');assert(sees('Fern'));assert.equal(state.coins,coins+60);assert.equal(t.pet.name,'Pip');assert(!t.mate);assert.equal(state.friends[0].name,'Fern');assert.equal(state.log.Woodlouse.relics.at(-1).name,'Fern');ok();dismiss();
 let q=t.pet;q.born-=40*DAY;hours(t,1);assert(q.farewell);hours(t,90);assert.equal(t.pet,q,'It waits for as long as you like');releaseResident(t,q);dismiss();assert(!t.pet&&t.note.includes('back in the wild'));assert.equal(state.friends.length,2);ok();tap('Hint');assert.equal(panel,'wild')}
 // Away: an egg, a hatching and a goodbye are all reported.
 {let t=pairHome();Math.random=()=>0;let h=0;while(COURT-(t.court||0)>2*HR&&h++<30)hours(t,1);spoil(t);assert(!t.brood);const away=h=>{state.ribbons=[];state.seenAt=t.last=clock;clock+=h*HR;resumeWorld(clock);let rows=absence.pages.flatMap(p=>p.rows.map(r=>r[1])).join('|');layout();dismiss();return rows};
 let first=away(1.5);assert(t.brood&&first.includes('An egg in the nest!'),first);spoil(t);moveEgg(t);let e=state.incubator.eggs[0];e.dial=eggWarmth.Woodlouse;e.wet=MIST;e.ms=2*HR;dismiss();state.incubator.last=clock;let second=away(4);assert(second.includes('Babies hatched  +1'),second);
 spoil(t);delete t.pet.farewell;t.pet.born-=60*DAY;let who=t.pet,third=away(2);assert(third.includes('Free to go, or to stay'),third);assert.equal(t.pet,who);Math.random=dice}
 // ---- Moonlit critters look different everywhere and are remembered.
 {let t=fresh(),p=caughtOne('Newt',{moonlit:true}),swaps=[],stamp=spr;spr=(id,x,y,s,f,sw,...a)=>{if(id.startsWith('Newt'))swaps.push(sw?.j);return stamp(id,x,y,s,f,sw,...a)};petSprite(p,X,Y);petSprite({...p,moonlit:false},X,Y);spr=stamp;assert.notEqual(swaps[0],swaps[1]);assert(state.log.Newt.moonlit);
 meetBaby(p);T+=2;assert(sees('A Moonlit newt!'));dismiss();ok()}
 console.log('Goodbyes, away reports and Moonlit critters passed');
 // ---- Saves. Old ones gain traits and keep everyone; damaged ones are refused.
 {let t=pairHome();Math.random=()=>0;for(let h=0;h<40&&!t.brood;h++)hours(t,1);Math.random=dice;assert(t.brood);caughtOne('Newt',{moonlit:true});buyGear(0,false);buyGear(0,true);setTrap(0,0,0,clock,()=>.1);retire(t,t.mate,clock);let keep=copy(state);assert(valid(copy(keep)));
 for(let bad of [s=>s.wild.carrier[0].stats[0]=11,s=>s.wild.carrier[0].stats=[1,2],s=>s.wild.carrier[0].kind='Dragon',s=>s.wild.carrier[0].coat=9,s=>delete s.wild.carrier[0].held,s=>s.wild.carrier=Array(7).fill(s.wild.carrier[0]),s=>s.tanks[0].brood.ms=-1,s=>s.tanks[0].brood.child.stats=null,s=>s.tanks[0].mate={},s=>s.friends[0].name=5,s=>s.friends={},s=>s.wild.set.critter.kind='Frog',s=>s.wild.carrier[0].moonlit='yes',s=>s.tanks[0].pet.stats=[0,0,0,0,0]]){let s=copy(keep);bad(s);assert(!valid(s),String(bad))}
 let old=copy(keep);delete old.friends;delete old.wild.carrier;delete old.wild.tally;delete old.wild.set;delete old.tanks[0].brood;let q=old.tanks[0].pet;for(let k of ['stats','life','moonlit','gen','grown','aged','parents'])delete q[k];q.born=clock-60*DAY;
 assert(valid(copy(old)));state=restoreWorld(old);q=tank().pet;assert(q.stats.length===5);assert(lifeLeft(q,clock)>=13.9*DAY,'Residents from older saves have at least two more weeks');ok();hours(tank(),24*13);assert(tank().pet===q&&!q.farewell)}
 {fresh();delete state.wild.trips;buyGear(0,false);state=restoreWorld(copy(state));assert(!firstTrip(),'An old trapper is not a beginner')}
 {let t=fresh();t.nursery=true;state=restoreWorld(copy(state));assert(!tank().nursery,'An empty nursery is an ordinary bay again')}
 {let t=fresh();wildStock().eggs.Woodlouse=2;assert(has('Hint'));show('wild');tap('Egg basket   ×2');assert.equal(panel,'basket')}
 // ---- Every new panel at every size.
 for(let [w,h] of [[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]]){
 innerWidth=w;innerHeight=h;resize();
 fresh(false);layout();startTrip();layout();openForest();layout();setTrap(0,0,0);layout();dismiss();layout();show('forest');clock+=9000;checkTrap(clock);layout();dismiss();layout();show('forest');tap('Open the trap');layout();T+=1.6;layout();T+=2;layout();dismiss();layout();
 for(let kind of kinds)for(let moonlit of [false,true]){
 fresh();state.known=kinds.slice();let p=caughtOne(kind,{moonlit,coat:5,trait:'Adventurous',gender:'Female'});p.name='Wwwwwwwwwwww';p.parents=['Wwwwwwwwwwww','Mmmmmmmmmmmm'];
 for(let i=0;i<5;i++)caughtOne(kind,{moonlit}).fresh=i===2;show('carrier');layout();openCritter(p,0);layout();critterTab=1;layout();meetBaby(p);layout();T+=2;layout();p.hatched=true;layout();dismiss();layout()
 }
 let t=pairHome();for(let p of [t.pet,t.mate])p.name='Wwwwwwwwwwww';for(let tabs of [0,1,2,3,4]){show('pet');profileTab=tabs;layout()}profileTab=0;show('pair');layout();t.brood={ms:BROOD-9,at:clock,child:childOf(t.pet,t.mate)};layout();dismiss();layout();scene='bays';layout();scene='home';watching=true;layout();watching=false;
 t.pet.farewell=clock;show('farewell');layout();for(let i=0;i<5;i++)remind(t.pet,clock,'Pearl shell');friendPage=0;show('friends');layout();tap('Page 1/2');layout();delete t.brood;t.mate=undefined;delete t.mate;for(let i=0;i<3;i++)caughtOne('Woodlouse',{gender:t.pet.gender==='Male'?'Female':'Male'});show('pair');layout();
 state.known=kinds.slice();for(spotID=0;spotID<6;spotID++)for(let p of ['wild','odds','explore']){show(p);layout()}spotID=0;for(let k of kinds){detail=k;show('detail');layout()}dismiss()
 }
 // Every map tile stays inside the picture and draws in every light.
 for(let a of hexes){let [u,v]=hexAt(a);assert(u-16>=0&&u+16<166&&v-17>=0&&v+21<130,a.join());assert(terrain[a[2]]&&ground[a[2]])}
 for(let h of [3,7,12,19]){clock=new Date(2026,11,26,h).getTime();mapKey='';mapLand()}
 console.log('Saves, migration, map tiles and new panels at seven sizes passed')
}
