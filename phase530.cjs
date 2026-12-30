// Run with node phase530.cjs. Nature Weeks: when they open, what counts, sightings, stamps, the graph and old saves, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,Image:class{},requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
 const copy=o=>JSON.parse(JSON.stringify(o)),noon=new Date(2027,0,6,12).getTime();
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
 function caughtOne(kind,o={}){let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);discoverKind(p,clock);entry(p);return p}
 const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
 const ok=()=>assert(valid(copy(state)),'state is valid');
 function resident(kind,o={}){let t=fresh(),p=caughtOne(kind,{name:'Fern',...o});state.wild.carrier=[];t.pet=p;if(isFish(kind)){t.water=1;if(isSea(kind))t.salt=true}t.step=8;delete p.held;p.feeds=1;p.born=clock-6*DAY;routine(t,p);initLife(p);state.ribbons=[];return t}
 const every=f=>{for(let [w,h] of [[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]]){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const log=kind=>(state.log??={})[kind]??={first:clock-60*DAY,traits:[],seen:[],stages:[],pics:[],relics:[],awards:[]};
 // Lets grown critters go on the given days before noon, through the reserve's own rules for keepsakes.
 function gone(kind,...days){let r=state.reserve??=newReserve(noon-60*DAY);for(let d of days){log(baseOf(kind)).relics.push({name:'Fern',at:clock-d*DAY,gift:'Lily pad',...(breedOf(kind)&&{breed:breedOf(kind)})});r.homes[kind]=(r.homes[kind]||0)+1}}
 const near=(a,b,e=.01)=>assert(Math.abs(a-b)<e,a+' is not '+b);

 const start=(n=9,theme)=>{let t=resident('Snail');state.known=kinds.slice(0,n);state.reserve=newReserve(clock-40*DAY);state.menus=undefined;checkWeek();if(theme){state.weeks.theme=theme;state.weeks.counts={};state.weeks.paid=[]}return t};
 const finish=()=>{for(let [i,[id,,goal]] of weekTheme().steps.entries()){weekStep(id,goal);claimStep(i)}};
 const at=(d,h=12)=>new Date(2027,0,d,h).getTime(); // 4 January 2027 is a Monday.

 // ---- Opening: the day after the fifth species, or at once for a keeper who already has more.
 resident('Snail');state.known=kinds.slice(0,4);checkWeek();assert(!state.weeks,'nothing at four');
 state.known=kinds.slice(0,5);checkWeek();assert(!weekOn()&&state.weeks.wait,'waits a day');ok();clock+=2*HR;checkWeek();assert(!weekOn());clock+=DAY;checkWeek();assert(weekOn(),'open the next day');ok();
 start(6);assert(weekOn(),'an older game opens at once');assert.equal(openGoals().length,3);
 // A goal of the old kind that was finished and never claimed is paid.
 resident('Snail');ledger();state.weekBook.counts={jobs:9,green:2};state.known=kinds.slice(0,9);{let c=state.coins;checkWeek();assert.equal(state.coins,c+35);assert.deepEqual(copy(state.weekBook.paid),['jobs'])}
 // Until then the two old weekly goals stay.
 resident('Snail');assert.equal(openGoals().length,5);show('goals');assert(sees('Tend 8 chores'));every(layout);

 // ---- Weeks end on Monday at midnight. A short first week carries on through the next.
 clock=at(6);state=blank(clock);state.known=kinds.slice(0,9);checkWeek();assert.equal(new Date(weekOn().end).getDate(),11,'Wednesday to Monday');assert.equal(new Date(weekOn().end).getHours(),0);
 clock=at(8);state=blank(clock);state.known=kinds.slice(0,9);checkWeek();assert.equal(new Date(weekOn().end).getDate(),18,'a Friday start gets the whole next week');
 {let seen=[],n=at(6);state=blank(n);state.known=kinds.slice(0,9);checkWeek(n);seen.push(weekOn().theme);for(let i=0;i<8;i++){n=weekOn().end+HR;checkWeek(n);seen.push(weekOn().theme);assert.equal(new Date(weekOn().end).getDay(),1)}assert.equal(new Set(seen.slice(0,4)).size,4,'four weeks, four themes');seen.forEach((k,i)=>i&&assert.notEqual(k,seen[i-1]))}
 // Clock changes in spring and autumn, and a phone clock that was wrong.
 for(let [m,d] of [[2,24],[9,27],[10,3]]){let n=new Date(2027,m,d,12).getTime();state=blank(n);state.known=kinds.slice(0,9);checkWeek(n);let e=new Date(weekOn().end);assert.equal(e.getDay()+' '+e.getHours(),'1 0')}
 start();weekOn().end=clock+90*DAY;checkWeek();assert(weekOn().end-clock<8*DAY,'a wrong clock mends itself');

 // ---- What counts.
 {let t=start(9,'butterflies'),w=weekOn();build(t,'soil',0,1,2,3,4,5);build(t,'flower',0,1);assert.equal(w.counts.flowers,2);build(t,'twigs',9);build(t,'soil',6);assert.equal(w.counts.shelter,1);build(t,'water',2);assert.equal(w.counts.pours,1);assert.equal(stepCount(2),min(6,stats(t).green));
  progress('photos');progress('finds');progress('jobs');for(let k of ['photos','finds','jobs'])assert.equal(w.counts[k],1);
  state.wild.set={spot:0,trap:0,start:clock-HR,due:clock-1,ready:true,kind:null};let c=w.counts.traps||0;assert(collectTrap());assert.equal(w.counts.traps,c+1);ok()}
 {let t=resident('Minnow');state.known=kinds.slice(0,9);checkWeek();t.soiling=80;t.bag.water=3;let c=weekOn().counts.pours||0;assert(changeWater(t));assert.equal(weekOn().counts.pours,c+1)}
 for(let k of [...weekFlowers,...weekShelter])assert(stock[k],k+' is a real supply');assert(!weekFlowers.some(k=>weekShelter.includes(k)));
 for(let k of themeKeys){let q=weekThemes[k];assert.equal(q.steps.length,3);assert.equal(q.steps[0][0],'spot');assert(P&&weekPieces[q.piece]);for(let k of kinds)q.likes(k);assert(kinds.some(q.likes))}
 // Practice never counts.
 start();{let w=weekOn(),c=JSON.stringify(w);practice=state;state=blank(clock);checkWeek();weekStep('spot');assert(!weekOn());state=practice;practice=null;assert.equal(JSON.stringify(state.weeks),c)}

 // ---- Paying: once for each step, never early, and nothing is lost when a week ends.
 start(9,'night');{let w=weekOn(),c=state.coins;claimStep(1);assert.equal(state.coins,c,'not early');weekStep('traps',3);assert(weekCall()&&navCalls().has('Goals'));claimStep(1);claimStep(1);assert.equal(state.coins,c+WEEKPAY,'once');openWeek();assert(!navCalls().has('Goals'),'the mark goes');
  weekStep('photos',2);c=state.coins;clock=w.end+DAY;checkWeek();assert.equal(state.coins,c+WEEKPAY,'an unclaimed step is paid');assert(!state.weeks.stamps.night);assert.deepEqual(copy(weekOn().paid),[])}
 start(9,'night');{let w=weekOn();weekStep('spot',4);weekStep('traps',3);weekStep('photos',2);clock=w.end+5*DAY;checkWeek();assert.equal(state.weeks.stamps.night.n,1,'a finished week still earns its stamp');dismiss();until=0;state.weeks.intro=true;announceWeek();assert.equal(panel,'stamped');ok()}

 // ---- Sightings: two a day, four in all, on open land only.
 start(9,'bugs');{let w=weekOn();state.wild.trips=9;for(let d=0;d<2;d++){for(let i=0;i<2;i++){let l=visitorsOut();assert.equal(l.length,2-i);for(let q of l)assert(!wetSpot(q.spot)&&!spotShut(q.spot));if(l[1])assert.notEqual(l[0].spot,l[1].spot);mapSide=0;show('wild');tap('Spot the wild visitor');assert.equal(panel,'sighted');every(layout);dismiss()}assert.equal(visitorsOut().length,0,'no more today');clock+=DAY}
  assert.equal(w.counts.spot,4);assert.equal(visitorsOut().length,0);assert.equal(w.wild.length,3,'all three kinds met');ok()}
 start(6,'pond');for(let d=0;d<5;d++){clock+=DAY;assert(visitorsOut().length,'room for a visitor even with few places open')}

 // ---- The boost, and the words that explain it.
 {start(9,'butterflies');state.wild.trips=9;let odds=()=>{let o=oddsAt(4,0,0),i=o.pool.findIndex(j=>baseOf(kinds[j])==='Butterfly');return i<0?null:o.weights[i]};let s=sites.findIndex((_,i)=>oddsAt(i,0,0).pool.some(j=>kinds[j]==='Butterfly')),w=()=>{let o=oddsAt(s,0,0);return o.weights[o.pool.findIndex(j=>kinds[j]==='Butterfly')]},a=w();state.weeks.theme='night';near(a/w(),WEEKBOOST);assert.equal(weekBoost('Hedgehog'),2);assert.equal(weekBoost('Butterfly'),1);assert(easyNow('Hedgehog'));state.weeks=undefined;assert.equal(weekBoost('Hedgehog'),1)}

 // ---- A stamp, its piece for the shop floor, and help for one species.
 for(let k of themeKeys){start(27,k);state.sorts=undefined;let w=weekOn(),kind=helpedKind(k),q=groupFor(kind),was=storyAt(q,clock),pop=populationAt(q,clock+9*DAY),alone=storyAlone(q,clock+30*DAY);assert(weekThemes[k].likes(kind),k+' helps '+kind);
  for(let i=0;i<3;i++){let [id,,goal]=weekTheme().steps[i];weekStep(id,goal);show('natureweek');every(layout);tap('Claim step '+(i+1))}
  assert.equal(panel,'stamped');every(layout);assert.equal(w.stamps[k].n,1);near(storyAt(q,clock),was+.1);assert(storyAt(q,clock+30*DAY)>alone+.19,'grows a little');near(populationAt(q,clock+9*DAY),pop,1e-9);ok();
  let piece=weekThemes[k].piece;assert.equal(pieceOwned(piece),1);tap('Place it');assert.equal(scene,'floor');assert.equal(onShow(piece),1);ok();every(layout);assert(!state.weeks.news);
  scene='home';openStamps(k);assert(sees('Earned on')&&has('See it'));every(layout);tap('This week');assert.equal(panel,'natureweek');tap('Real story');every(layout);tap('Back to the week');
  let r=state.reserve;historyID=q.id;historyAt=clock;show('history');assert(sees('A Nature Week helped them'));every(layout);dismiss();
  for(let i=0;i<8;i++){w.paid=[];w.counts={};finish()}assert.equal(w.stamps[k].n,9);assert(weekHelps(kind).length<=5,'five at most for one species');show('stamped');assert(sees('Another stamp'));every(layout);ok()}
 // It works before the reserve opens, and the help is there when it does.
 start(9,'pond');state.reserve=null;finish();assert(state.weeks.help.length);assert.deepEqual(storyEvents(groupFor(state.weeks.help[0][0])).length,0);every(layout);state.reserve=newReserve(clock+DAY);assert.equal(storyEvents(groupFor(state.weeks.help[0][0]))[0].at,clock+DAY);ok();

 // ---- Introductions come once, and never over anything else.
 start();dismiss();until=0;panel='goals';announceWeek();assert.equal(panel,'goals');dismiss();until=0;state.menus={open:[],fresh:[],news:['Map']};announceWeek();assert.equal(panel,'','news of a menu goes first');state.menus=undefined;
 announceWeek();assert.equal(panel,'newweeks');every(layout);tap('Later');assert.equal(panel,'');until=0;announceWeek();assert.equal(panel,'','only once');
 clock=weekOn().end+HR;checkWeek();until=0;announceWeek();assert.equal(panel,'');assert(toast.includes('has begun'));assert(navCalls().has('Goals'));toast='';until=0;announceWeek();assert.equal(toast,'');
 start();announceWeek();tap('See this week');assert.equal(panel,'natureweek');every(layout);for(let i=1;i<4;i++){show('natureweek');tap('Go to step '+i);every(layout)}
 for(let k of themeKeys)for(let i=1;i<4;i++){start(9,k);show('natureweek');tap('Go to step '+i);assert(panel!=='natureweek')}
 // The Noticeboard, the Field book and the tips.
 start(9,'pond');show('goals');assert(!sees('Tend 8 chores')&&sees('Pond Dip')&&sees('Take a photo'));every(layout);tap('Nature Week');assert.equal(panel,'natureweek');tap('Go back');assert.equal(panel,'goals');
 tab=0;show('book');every(layout);tap('Nature Week stamps');every(layout);tap('Go back');assert.equal(panel,'book');state.weeks=undefined;show('book');assert(!has('Nature Week stamps'));
 start(9,'pond');assert(weekTips()[0][0].includes('wild visitor'));weekStep('pours',6);assert(weekTips()[0][0].includes('done'));
 // Every page works with no week on.
 fresh();for(let p of ['natureweek','weekstory','newweeks','sighted','stamped','stamps']){show(p);draw()}

 // ---- Saves: broken ones are refused, and older ones still open.
 start(9,'pond');finish();ok();let good=copy(state);for(let bad of [w=>w.theme='x',w=>w.end='x',w=>w.paid=[0,0],w=>w.stamps.pond.n=0,w=>w.help=[['x',5]],w=>w.wild=[5],w=>w.news={theme:'x'},w=>w.counts=null]){let s=copy(good);bad(s.weeks);assert(!valid(s),String(bad))}
 {let s=copy(good);delete s.weeks;assert(valid(s))}
 console.log('Phase 53 passed');
}
