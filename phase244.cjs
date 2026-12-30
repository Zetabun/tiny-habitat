// Run with node phase244.cjs. The second trap of a new game is short and always brings somebody new, and a catch with nowhere to live says when a home will open. Uses the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
 checkHomes=()=>{};// A home that is just right opens a page of its own, which phase670.cjs covers.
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
 // ---- Every spot, trap, bait and dice roll: ten minutes at most, and never a species already met.
 for(let kind of starters)for(let at of [noon,evening,noon+11*HR])for(let s=0;s<3;s++)for(let j=0;j<3;j++)for(let b=0;b<3;b++)for(let r of [0,.2,.5,.8,.9999]){
 let t=second(kind,at),w=wildStock();w.traps=[true,true,true];w.bait=[1,1,1];assert(soonTrip());assert(setTrap(s,j,b,clock,()=>r));let z=w.set;assert(z.short&&!z.quick);assert(z.kind&&z.kind!==kind,[kind,z.kind,s,j,b,r].join());assert(sites[s][3].includes(kinds.indexOf(z.kind)));let wait=z.due-z.start;assert(wait>=8*60000&&wait<=10*60000,wait);if(r===.5)ok()}
 // Odds shown add up, with nothing for the one already met.
 for(let kind of starters)for(let s=0;s<3;s++){second(kind);spotID=s;trapID=lureID=0;let {pool,weights}=oddsAt(s,0,0);pool.forEach((k,i)=>assert.equal(!weights[i],kinds[k]===kind));show('odds');words=[];draw();let list=words.filter(a=>/^\d+%$/.test(a)).map(a=>parseInt(a)).slice(-pool.length);assert.equal(list.reduce((a,b)=>a+b,0),100,list.join());pool.forEach((k,i)=>{if(kinds[k]===kind)assert.equal(list[i],0)});assert(sees('This catch is always someone new'));every(layout);show('forest');assert(sees('A new species, guaranteed')&&sees('In about ten minutes'));every(layout)}
 console.log('Second trap passed');
 // ---- The countdown, closing the game, and the way home.
 for(let away of [false,true]){let t=second('Snail');changeView('bays');dismiss();changeView('home');dismiss();nextTrap();tap('Set a trap here');tap('Set trap');let z=state.wild.set;assert(sees('Out for')&&sees('0:00:00')&&sees('Sure to catch somebody')&&sees('Later catches can take a while longer.'));every(layout);assert.equal(trapOut(z,z.start+4*60000),4*60000);assert.equal(trapOut(z,z.start+HR),10*60000);dismiss();ok();
 let kept=copy(state);if(away){state=restoreWorld(kept);z=state.wild.set;t=tank()}clock=z.start+7.9*60000;checkTrap(clock);assert(!z.ready);clock=z.start+10*60000;tick();checkTrap(clock);assert(z.ready&&trapReady());absence=null;quiet();
 z.critter.moonlit=false;openForest();tap('Open the trap');revealAt=T-9;assert.equal(state.known.length,2);assert(sees('New species'));assert(!has('Find it a home'));assert(sees('Bay 2 and a tank cost 170 coins'));every(layout);
 tap('Keep it in the carrier');assert.equal(panel,'carrier');assert(sees('Bay 2 and a tank cost 170 coins'));every(layout);let p=carried()[0];tap(p.kind+' 1');openCritter(p,1);assert(!has('This bay is taken'));assert(has('Bay 2 and a tank cost 170 coins'));every(layout);tap('Bay 2 and a tank cost 170 coins');assert.equal(scene,'bays');ok();
 // The next trap is an ordinary one.
 dismiss();changeView('home');dismiss();wildStock().bait=[1,1,1];assert(!soonTrip());assert(setTrap(0,0,0,clock,()=>.5));assert(!state.wild.set.short);assert.equal(trapSpan(state.wild.set),3*HR);ok();state.wild.set=null;
 // What the line says as the first home settles.
 t.pet.good=0;assert(!state.awards.includes('Settled in'));state.coins=20;assert.equal(roomSoon(),'Bay 2 and a tank cost 170 coins');state.coins=200;assert.equal(roomSoon(),'Bay 2 is ready to open!');
 state.slots=2;assert(!noHome(p),'A bay is free');openCritter(p,1);assert(has('Buy tank'));dismiss();show('carrier');assert(!sees('Bay 2'))}
 // A match for the one at home can always move in with it.
 {let t=second('Snail'),p=caughtOne('Snail',{gender:t.pet.gender==='Male'?'Female':'Male'});assert(!noHome(p));p.gender=t.pet.gender;assert(noHome(p));state.slots=3;state.tanks.push(newTank(clock),newTank(clock));for(let u of state.tanks.slice(1)){u.pet=makePet({...rollCritter('Woodlouse'),breed:0,moonlit:false},clock);u.pet.name='Bo'}assert(noHome(p));assert.equal(roomSoon(),'Every bay is full for now');caught=p;caughtNew=false;revealAt=T-9;show('catch');every(layout);tap('Keep it in the carrier');every(layout)}
 // ---- Only for a new game's second trap.
 {second('Snail');delete state.menus;assert(!soonTrip());second('Snail');state.known.push('Frog');assert(!soonTrip());second('Snail');state.slots=2;assert(soonTrip(),'Bay 2 can be bought first');state.slots=3;assert(!soonTrip());second('Snail');state.wild.trips=0;assert(!soonTrip());second('Snail');state.wild.trips=2;assert(!soonTrip());assert(guide(tank(),stats(tank())));second('Snail');beginPractice();assert(!soonTrip());endPractice()}
 // Damaged records are refused.
 {second('Snail');assert(setTrap(0,0,0,clock));ok();for(let bad of [z=>z.short=1,z=>z.short='yes',z=>z.short=false,z=>{z.kind=null;delete z.critter;z.due=z.start+WINDOW_MS},z=>z.due=z.start+HR]){let s=copy(state);bad(s.wild.set);assert(!valid(s))}}
 assert.equal(VERSION,CHANGES[0][0]);
 console.log('Phase 24.4 quick second catch: passed')
}
