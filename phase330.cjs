// Run with node phase330.cjs. Partner trips, the quick first family, a grown first catch, and areas that open a little later without closing for older saves. Uses the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
 const copy=o=>JSON.parse(JSON.stringify(o)),noon=new Date(2026,11,26,12).getTime();
 let clock=noon,words=[],inside=false;Date.now=()=>clock;
 // Later introductions have suites of their own.
 for(let k of ['calls', 'letgo', 'pals', 'party', 'neighbours'])intros[k][0]=()=>false;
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
 function resident(kind,o={}){let t=fresh(),p=caughtOne(kind,{name:'Fern',...o});state.wild.carrier=[];t.pet=p;if(isFish(kind)){t.water=1;if(isSea(kind))t.salt=true}t.step=8;delete p.held;p.feeds=1;p.born=clock-6*DAY;routine(t,p);initLife(p);state.ribbons=[];return t}
 const screens=[[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]],night=noon+11*HR;
 const crab='Hermit crab',near=(a,b,d=.01)=>Math.abs(a-b)<=d,day=(m,d,h=12,min=0)=>new Date(2026,m-1,d,h,min).getTime(),shoreOpen=()=>{state.known=kinds.slice(0,14);for(let a of areas)if(a.key)wildStock()[a.key]=true};
 const quiet=()=>{until=0;if(panel)dismiss();if(state.moon)state.moon.news=[];if(state.menus)state.menus.news=[];state.ribbons=[];zoom=null},every=f=>{for(let [w,h] of screens){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const evening=new Date(2026,11,26,18,30).getTime(),bar=()=>{draw();return hits.filter(h=>h.y===H-43)},shut=k=>menuShut(k),pop=()=>{for(let i=0;i<4&&(!i||!panel&&until>clock);i++){panel=tool='';until=0;zoom=null;state.ribbons=[];draw()}return panel==='menunews'?[...state.menus.news.slice(0,NEWS)]:[]};
 // A first home, finished as a new player leaves it: fed, tidied and about to look at the bays.
 function starter(kind='Woodlouse',at=noon){clock=at;state=blank(at);state.keeper={name:'Mabel',man:false};state.menus=newMenus();state.muted=true;panel=tool='';scene='home';absence=game=zoom=null;watching=false;T=5;until=0;spotID=trapID=lureID=carryID=0;mapPeek=null;
 startTrip();dismiss();state.wild.trips=1;state.wild.bait[0]=1;let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false},clock);p.held=clock;state.wild.carrier=[p];discover(kind);entry(p);firstHome();dismiss();let t=tank(),c=carriedOne();
 for(let n=0;n<40&&!eggFits(t,c.kind);n++){let k,[,go]=homeStep(t,stats(t),c,a=>()=>{k=a});go();if(!left(t,k))assert(buy(t,k));let i=[27,28,35,36,26,34,20,19,18,21,...t.cells.keys()].find(i=>!canPlace(t,k,i));assert(place(t,k,i,clock),k)}
 assert(settle(t,c));t.pet.name='Pip';dismiss();quiet();return t}
 const say=t=>{let k=T,a=[];for(let i=0;i<20;i++){T=i*10+1;a.push(guide(t,stats(t)))}T=k;return [...new Set(a)]},only=(t,s)=>{let a=say(t);assert.equal(a.length,1,a.join(' | '));assert(a[0].startsWith(s),a[0])};
 const second=(kind,at=noon)=>{let t=starter(kind,at);care(t,'food',20);clean(t,0);t.step=8;quiet();draw();dismiss();return t};
 // ---- The very first critter is grown up, at every dice roll.
 for(let i=0;i<60;i++){fresh(false);state.menus=newMenus();startTrip();spotID=trapID=lureID=0;assert(setTrap(0,0,0,clock));let c=state.wild.set.critter;assert(c.grown&&c.aged>=6&&c.aged<=10);assert(starters.includes(c.kind));if(!i)ok()}
 // A lone adult with a second species found, as a new player has it.
 const lone=(kind='Snail',o={})=>{let t=resident(kind,{name:'Pip',grown:true,gender:'Female',...o});t.pet.name='Pip';state.known=[...new Set([kind,'Woodlouse','Frog'])];let w=wildStock();w.traps=[true,false,false];w.bait=[0,0,0];w.trips=2;state.guide=true;return t};
 // ---- When a search is offered.
 {let t=lone();assert(seekPlan(t).sure);assert.equal(seekers().length,1);
 t.pet.grown=false;assert(!seekPlan(t));show('pair');assert(sees('more good days. Then you'));assert(!has('Set the trap')&&has('Wildlife map'));every(layout);dismiss();t.pet.grown=true;
 t.pet.name='';assert(!seekPlan(t));t.pet.name='Pip';state.known=['Snail'];assert(!seekPlan(t));state.known=['Snail','Frog'];state.wild.trips=0;assert(!seekPlan(t));state.wild.trips=2;
 let born=t.pet.born;t.pet.born-=(t.pet.life-2)*DAY;assert(!seekPlan(t));show('pair');assert(sees('elder'));dismiss();t.pet.born=born;
 caughtOne('Snail',{gender:'Male'}).name='Bo';assert(!seekers().length,'One is already waiting');show('pair');assert(has('Pair with Bo 1')&&!has('Set the trap'));dismiss();state.wild.carrier=[];
 state.wild.traps=[false,false,false];assert(!setSeek(t));show('pair');assert(sees('You need a trap first'));tap('Get a trap');assert.equal(panel,'outfit');dismiss();
 beginPractice();assert(!seekers().length);endPractice()}
 for(let k of kinds){let t=lone(k==='Axolotl'?'Snail':k);if(k==='Axolotl')continue;state.known=kinds.slice();wildStock().traps[FISHTRAP]=isFish(k);if(mythic(k)){assert(!seekPlan(t),k);show('pair');assert(sees('Follow its story'));dismiss();continue}
 let q=seekPlan(t);if(farHome(k)){assert(!q);continue}if(isLoner(k)){assert(!q);show('pair');assert(sees('Happy alone'));every(layout);dismiss();continue}assert(q,k);assert(spotsFor(kinds.indexOf(k)).includes(q.spot));assert.equal(q.trap,isFish(k)?FISHTRAP:0);show('pair');every(layout);dismiss()}
 // An animal from a place that is not open yet has nowhere to search.
 {let t=lone('Scorpion');state.known=['Scorpion','Frog','Snail'];assert(!seekPlan(t));show('pair');assert(sees('areas you have not opened'));dismiss()}
 console.log('When to search passed');
 // ---- The first search is short and certain. Every catch is a grown match, whoever asked.
 for(let i=0;i<200;i++){let g=i%2?'Male':'Female',t=lone(['Snail','Frog','Woodlouse','Cricket'][i%4],{gender:g});let coins=state.coins;assert(setSeek(t));let z=state.wild.set;
 assert(z.short&&z.kind===t.pet.kind&&z.pair===t.pet.seed);assert(z.due-z.start>=8*60000&&z.due-z.start<=10*60000);assert.equal(z.critter.gender,g==='Male'?'Female':'Male');assert(z.critter.grown&&z.critter.aged>=6);assert.equal(state.coins,coins);assert.deepEqual(copy(state.wild.bait),[0,0,0]);assert(!setSeek(t),'One trap at a time');if(i<8)ok()}
 // Later ones are ordinary waits with a known chance.
 {let n=0;for(let i=0;i<3000;i++){let t=i%50?tank():lone();state.wild.set=null;state.wild.seeks=1;assert(setSeek(t));let z=state.wild.set;assert(!z.short);if(z.kind){n++;assert(z.due>z.start&&z.due<=z.start+WINDOW_MS)}else assert.equal(z.due,z.start+WINDOW_MS);if(i<12)ok()}assert(near(n/3000,chanceBy(SEEK),.02),n/3000);
 state.wild.set=null;show('pair');assert(sees('97% chance in 3 hours'));every(layout);dismiss()}
 // ---- From the hint to the pair, by tapping only.
 const cosy=t=>{build(t,'soil',26,27,28,34);build(t,'leaves',27);build(t,'twigs',28);for(let i of [26,27,28,34]){t.bag.water=9;place(t,'water',i,clock)}assert(eggFits(t,'Snail'));Object.assign(t.pet,{food:90,drink:90,fun:90})};
 for(let away of [false,true]){let t=lone();cosy(t);quiet();T=20;assert(guide(t,stats(t)).startsWith('Pip is all grown up'));tap('Hint');assert.equal(panel,'pair');assert(sees("Pip's bedding")&&sees('only a grown male will come')&&sees('Sure to work in ten minutes'));every(layout);
 tap('Set the trap');assert.equal(panel,'forest');assert(sees('With bedding from Pip')&&sees('Later catches can take a while longer.'));every(layout);show('pair');assert(sees('The trap is out')&&sees('Out for'));every(layout);tap('Watch your trap');assert.equal(panel,'forest');dismiss();
 T=20;assert(!guide(t,stats(t)).includes('might like a partner'),'Not while a trap is out');ok();
 if(away){state=restoreWorld(copy(state));t=tank()}clock+=10*60000;t.last=clock;checkTrap(clock);assert(trapReady());quiet();show('pair');assert(sees('Go and see who came'));tap('Check your trap');assert(sees('Could this be a partner for Pip?'));every(layout);
 state.wild.set.critter.moonlit=false;tap('Open the trap');revealAt=T-9;let p=caught;assert.equal(p.meant,t.pet.seed);assert.equal(meantFor(p),t);assert(has('Take it to Pip'));every(layout);ok();
 dismiss();quiet();T=20;assert(guide(t,stats(t)).startsWith('Pip has company waiting'),guide(t,stats(t)));
 for(let q of [t.pet])Object.assign(q,{food:90,drink:90,fun:90});
 assert(eggFits(t,'Snail'));takeHome(p);assert.equal(t.pet,p);assert.equal(p.meant,undefined);assert(t.mate);assert.equal(panel,'pet');assert(!has('Call it Pip'));p.name='Moss';dismiss();meetPair(t);assert.equal(panel,'paired');assert(sees('Courtship takes 2 hours, or 1')&&sees('sure to lay an egg')&&sees('just an hour'));every(layout);dismiss();ok()}
 // A home that no longer suits is shown first.
 {let t=lone(),p=caughtOne('Snail',{gender:'Male'});p.meant=t.pet.seed;takeHome(p);assert.equal(panel,'critter');assert.equal(homeBay,0);assert(has('Restore the habitat first'));every(layout);dismiss()}
 // The heart on the trap screen leads to the one who is asking, in whichever bay.
 {let t=lone();state.slots=2;state.tanks.push(newTank(clock));state.current=1;tank().last=clock;show('forest');assert(has('Find a partner'));every(layout);tap('Find a partner');assert.equal(state.current,0);assert.equal(panel,'pair');dismiss();state.current=0;t.pet.grown=false;show('forest');assert(!has('Find a partner'));dismiss()}
 // Nobody came, or the one it was for has gone.
 {let t=lone();state.wild.seeks=1;Math.random=()=>.99;assert(setSeek(t));Math.random=dice;assert.equal(state.wild.set.kind,null);clock+=3*HR;t.last=clock;checkTrap(clock);show('forest');assert(sees('Bedding costs nothing'));every(layout);tap('Reset trap');assert(!state.wild.set);ok();
 t=lone();setSeek(t);clock+=HR;checkTrap(clock);t.pet=null;assert(!seekFor(state.wild.set));show('forest');assert(sees('Two bright eyes'));state.wild.set.critter.moonlit=false;tap('Open the trap');revealAt=T-9;assert(!meantFor(caught));assert(!has('Take it to Pip'));every(layout);ok();dismiss()}
 console.log('Partner trips passed');
 // ---- A first family: two hours at most, a certain egg and an hour in the incubator. Then the usual rules.
 const pair=(first,kind='Woodlouse')=>{let t=lone(kind);build(t,'soil',26,27,28,34);build(t,'leaves',27);build(t,'twigs',28);if(!first)state.incubator=newIncubator(clock);let b=makePet({...rollCritter(kind),breed:0,gender:'Male',moonlit:false,grown:true,aged:0,stats:[1,1,1,1,1]},clock-6*DAY);b.name='Moss';b.feeds=1;b.awards=['Settled in'];t.pet.awards=['Settled in'];b.seed=t.pet.seed+7;t.mate=b;t.pet.stats=[1,1,1,1,1];routine(t,b);initLife(b);setPals(t.pet,b,0);t.introduce=false;return t};
 const spoil=t=>{for(let p of [t.pet,t.mate])Object.assign(p,{food:95,drink:95,fun:95,health:100});t.chores=[];t.soiling=0},pass=(t,min)=>{for(let i=0;i<min;i++){spoil(t);clock+=60000;advance(t,clock)}};
 for(let bored of [false,true]){let t=pair(true);spoil(t);assert(pairStatus(t,stats(t)).on);Math.random=()=>.9999;let n=0;while(!t.brood&&n++<200){spoil(t);if(bored)t.pet.fun=9;let s=pairStatus(t,stats(t));assert(s.f>=0&&s.f<=1);clock+=60000;advance(t,clock)}Math.random=dice;assert(t.brood,'A certain egg');assert(near(n,bored?120:60,2),n);ok();
 assert(!firstPair());show('newegg');assert(sees('needs an incubator'));every(layout);assert(!moveEgg(t));state.coins=99;assert(buyIncubator());assert(sees('hatch in about an hour'));every(layout);assert(moveEgg(t));let e=state.incubator.eggs[0];assert.equal(INCUBATE-e.ms,HR);assert(eggStatus(e).turn,'One turn to try');turnEgg(e);assert.equal(e.turns,1);assert(!eggStatus(e).turn);e.dial=eggWarmth.Woodlouse;mistEgg(e);assert(sees('1h 0m'));every(layout);ok();
 let bond=0;clock+=61*60000;advanceIncubator(clock);assert(t.young,'Home with its parents');ok();dismiss()}
 // Asleep, away for a day, the egg still comes, once.
 {let t=pair(true);spoil(t);state.seenAt=t.last=clock;clock+=10*HR;resumeWorld(clock);assert(t.brood);absence=null;quiet();ok()}
 {let t=pair(false);spoil(t);show('pair');assert(sees('Egg chance '+round(eggOdds(t.pet,t.mate)*100)+'%'));dismiss();assert.equal(courtTime(),COURT);let n=0;Math.random=()=>0;while(!t.brood&&n++<400)pass(t,1);Math.random=dice;assert(near(n,240,3),n);assert.equal(t.brood.ms,0);moveEgg(t);assert.equal(state.incubator.eggs[0].ms,0);assert.equal(state.incubator.eggs[0].turnMs,0);ok()}
 {let t=pair(true);spoil(t);show('pair');assert(sees('Egg chance 100%'));dismiss();
 // A pair from an older save, past two hours already, lays at the next step and never shows more than full.
 t.court=7*HR;let s=pairStatus(t,stats(t));assert.equal(s.f,1);assert(s.line.includes('0'));ok();pass(t,2);assert(t.brood)}
 console.log('First family passed');
 // ---- Areas open later, but never close for a shop that had them.
 assert.deepEqual(copy(areas.map(a=>a.need)),[0,4,6,9,12,8,11,16]);assert.equal(TALES,14);
 for(let n=0;n<=20;n++){fresh();state.known=kinds.slice(0,n);let now=openAreas();assert.equal(now,[4,6,9,12].filter(q=>n>=q).length+1);assert.equal(talesOpen(),n>=14);let old=copy(state);delete old.far;state=restoreWorld(old);assert.equal(openAreas(),[4,6,8,10].filter(q=>n>=q).length+1,n);assert.equal(talesOpen(),n>=12,n);ok();
 let again=copy(state);again.known=[];state=restoreWorld(again);assert.equal(openAreas(),[4,6,8,10].filter(q=>n>=q).length+1);show('wild');for(let i=0;i<4;i++){T=i*5+1;layout()}dismiss();if(state.tanks.length){state.slots=3;nextGoal()}}
 // The goal never asks for an area that is open.
 {fresh();let t=resident('Snail');state.known=kinds.slice(0,8);state.far=3;state.slots=3;state.tanks.push(newTank(clock),newTank(clock));assert(!nextGoal().s.includes('Heather'));state.far=0;state.slots=6;while(state.tanks.length<6)state.tanks.push(newTank(clock));assert(nextGoal().s.includes('9 species to open Heather hill'))}
 // Nobody is offered a name that is already taken.
 {let t=lone();t.pet.name=species.Snail[2];let p=caughtOne('Snail',{gender:'Male'}),a=freshName(p);assert(a!==t.pet.name&&ideasFor(p).includes(a));assert.equal(freshName(p),a);for(let s of ideasFor(p).slice(1))caughtOne('Frog').name=s;assert.equal(freshName(p),species.Snail[2],'Every name is taken');state.wild.carrier=[]}
 // Damaged records are refused.
 {let t=lone();setSeek(t);ok();for(let bad of [s=>s.wild.set.pair='x',s=>s.wild.set.pair=-1,s=>s.wild.seeks='a',s=>s.far=6,s=>s.far=-1,s=>s.far='2',s=>{s.wild.set.critter.gender='x'}]){let s=copy(state);bad(s);assert(!valid(s),bad)}}
 {let t=lone();let p=caughtOne('Snail',{gender:'Male'});p.meant=t.pet.seed;ok();p.meant=-1;assert(!valid(copy(state)));p.meant=99999;assert(!meantFor(p));ok()}
 assert.equal(VERSION,CHANGES[0][0]);
 console.log('Phase 33 families sooner: passed')
}
