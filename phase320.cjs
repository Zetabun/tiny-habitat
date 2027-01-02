// Run with node phase320.cjs. Families: hatching at home, following, growing, habits, leaving, parents who move, pages, reports and saves. Uses the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={Image:class{},assert,console,src_:src,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
introDue=()=>''; const copy=o=>JSON.parse(JSON.stringify(o)),noon=new Date(2026,11,26,12).getTime();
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
 const home=(kind='Snail',known=6)=>{let t=starter('Snail');state.known=kinds.slice(0,known);if(kind!=='Snail')Object.assign(t.pet,{kind});t.step=8;t.pet.feeds=3;t.pet.food=t.pet.drink=t.pet.fun=90;t.chores=[];for(let q of t.cells)if(q.g==='soil'&&q.w>1)q.w=1;state.coins=2000;quiet();draw();dismiss();return t};
 const deg=t=>stats(t).deg;
 globalThis.prompt=()=>assert.fail('The device box must never open');
 const press=(key,o={})=>{let used=false;window.onkeydown({key,...o,preventDefault(){used=true}});return used},type=s=>{for(let k of s)press(k)},lay=(t,k,...at)=>{for(let i of at){t.bag[k]=9;assert(place(t,k,i,clock),k+i)}};
 // Two adults of one species in a tank with something for every game. The first has the lower seed, so it leads.
 function pair(kind='Snail',ms=0,o={}){
  clock=noon;T=5;let t=home('Snail',20);delete state.menus;for(let a of areas)if(a.key)wildStock()[a.key]=true;if(kind==='Axolotl'){let q=newTank(clock,LARGE);state.tanks[0]=Object.assign(q,{ever:true,step:8})}t=tank();t.pet=null;t.mate=null;delete t.mate;delete t.introduce;
  t.cells.forEach((c,i)=>{c.o=null;c.g=i%2?'soil':'sand'});if(kind==='Axolotl'){for(let i of [tileId(3,3),tileId(5,3)]){t.bag.pond=9;t.bag.water=99;assert(place(t,'pond',i,clock));t.cells[i].w=6}}else{lay(t,'leaves',10);lay(t,'rock',30);lay(t,'log',50);if(o.pond!==false){t.bag.pond=9;let i=36;assert(place(t,'pond',i,clock));t.cells[i].w=6}}
  for(let [name,gender,seed] of [['Pip','Male',101],['Moss','Female',205]]){let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,trait:'Curious',gender,seed,grown:true,aged:0},clock-6*DAY);Object.assign(p,{name,feeds:3,food:90,drink:90,fun:90});routine(t,p);initLife(p);if(t.pet)t.mate=p;else t.pet=p;entry(p)}
  setPals(t.pet,t.mate,ms);t.last=clock;t.chores=[];greeting=reaction=finger=investigation=feast=null;actionUntil=0;tool=panel='';resize();quiet();return t}
 const asleep=p=>profileOf(p.kind).nocturnal?noon:night,awake=k=>profileOf(k).nocturnal?night:noon,wakeUp=t=>{clock=awake(t.pet.kind);t.last=clock;for(let p of [t.pet,t.mate])p.born=clock-6*DAY;quiet()};
 const both=t=>[motion(t),motion(partnerView(t))],seek=(t,id,a=4)=>{for(let i=1;i<60;i++){T=i*DUO-20+t.pet.seed%5+a;if(duoNow(t)?.id===id)return true}return false};
 // A baby in its parents' tank, for looking at.
 function family(kind='Snail',ms=PALS[1],o={}){let t=pair(kind,ms);wakeUp(t);let b=makePet({...rollCritter(kind),breed:0,stats:[4,5,6,7,8],moonlit:false,coat:1,seed:303,grown:false,...o},clock);b.raise=0;b.hatched=true;t.young=b;state.family=true;entry(b);return t}
 // A pair in a home that truly suits them, for growing up in.
 function house(){let t=starter('Woodlouse'),a=t.pet;state.known=kinds.slice(0,6);state.menu=true;Object.assign(a,{gender:'Male',seed:101,grown:true,born:clock-6*DAY,feeds:3});let b=makePet({...rollCritter('Woodlouse'),breed:0,stats:[5,5,5,5,5],moonlit:false,gender:'Female',seed:205,grown:true},clock-6*DAY);
  Object.assign(b,{name:'Moss',feeds:3});routine(t,b);initLife(b);t.mate=b;t.step=8;t.introduce=false;t.last=clock;state.coins=2000;delete state.menus;state.incubator=newIncubator(clock);good(t);quiet();return t}
 function good(t){for(let p of [t.pet,t.mate])if(p)Object.assign(p,{food:95,drink:95,fun:95,health:100,low:0,glum:0});t.chores=[];t.soiling=0;for(let c of t.cells)if(c.g==='soil'&&c.dry){c.w=max(c.w||0,1);c.dry=clock+DAY}}
 function hours(t,n){for(let i=0;i<n;i++){good(t);clock+=HR;advance(t,clock)}quiet()}
 function egg(t,o={}){let c={...childOf(t.pet,t.mate),moonlit:false,...o};state.incubator.eggs[0]={child:c,ms:INCUBATE,wet:MIST,dial:eggWarmth[c.kind],turns:0,turnMs:0};state.incubator.last=clock;return state.incubator.eggs[0]}
 const hatch=(t,o)=>{egg(t,o);clock+=1000;advance(t,clock);advanceIncubator(clock);quiet()};
 // ---- Every baby keeps inside the glass and never jumps, whatever its parents are doing, and small views agree.
 {let slowest=9;for(let kind of kinds){let t=family(kind,PALS[2]),A=area(t),old=null,far=0,seen=new Set();
  for(let i=0;i<24*70;i++){T=6+i/24;let m=youngAt(t);assert(m.x>=A.l&&m.x<=A.l+A.w&&m.y-m.lift>=A.top-22&&m.y<=A.top+A.h,kind+' '+T);
   if(old)assert(Math.hypot(m.x-old.x,m.y-old.y)<=6,kind+' jumped at '+T);if(m.fed!=null)seen.add('fed');if(m.go)seen.add('go');assert(!m.sleep);old=m;
   let near=Math.min(...both(t).map(a=>Math.hypot(a.x-m.x,a.y-m.y)));if(near<34)far++;if(i%12===0){let s=youngAt(t,false);assert(s.x>=A.l&&s.x<=A.l+A.w)}}
  assert(seen.has('fed')&&(seen.has('go')),kind);slowest=Math.min(slowest,far/1680);assert(far/1680>.6,kind+' is left behind '+far/1680);
  for(let p of [t.pet,t.mate,t.young])p.born-=DAY;clock=asleep(t.pet);t.last=clock;quiet();for(let i=0;i<24*9;i++){T+=1/24;youngAt(t)}let m=youngAt(t),[a,b]=both(t);assert(m.sleep,kind+' naps');assert(m.x>=Math.min(a.x,b.x)-2&&m.x<=Math.max(a.x,b.x)+2,kind+' sleeps between them');draw();ok()}
  console.log('Followed closely '+Math.round(slowest*100)+'% of the time or more')}
 // ---- Swapping who is shown changes nothing for the baby, and it stays beside one parent when the other has gone.
 {let t=family('Hedgehog');T=20;youngAt(t);T+=.05;let a=youngAt(t);swapPair(t);T+=.05;let b=youngAt(t);assert(Math.hypot(a.x-b.x,a.y-b.y)<5);let m=t.mate;assert(pickUp(t,m));let close=0;for(let i=0;i<900;i++){T+=1/30;let k=youngAt(t),p=motion(t);close+=Math.hypot(k.x-p.x,k.y-p.y)<40}assert(close>600,'Beside the parent that stayed '+close);draw();ok()}
 // ---- An egg hatches at home, even with a full carrier. The pair wait, the baby grows and learns, then it moves out.
 {let t=house();for(let i=0;i<CARRIER;i++)caughtOne('Frog');assert(pairStatus(t,stats(t)).on);hatch(t);let b=t.young;assert(b&&b.fresh&&b.hatched&&!state.incubator.eggs[0]);assert.equal(carried().length,CARRIER);assert.equal(b.held,undefined);ok();
  assert(!courting(t,stats(t),clock));let s=pairStatus(t,stats(t));assert(!s.on&&s.rest);assert.equal(s.word,'Raising');assert(s.tip.includes('another egg'));
  t.court=0;hours(t,20);assert.equal(t.court,0,'The pair wait');assert(!t.brood);assert.equal(b.learnt,undefined);assert(near(b.raise,20*HR,1001));assert(b.healthy>19.5&&b.healthy<=20.1,b.healthy);assert.equal(stage(b),'Young');
  hours(t,8);assert(b.learnt>=0&&b.learnt<5);assert(['Pip','Moss'].includes(b.taught));let from=[t.pet,t.mate].find(p=>p.name===b.taught);assert.equal(habitOf(b),habitOf(from));assert(b.events.some(q=>q.s.includes('taught me a habit')));assert.equal(stage(b),'Juvenile');ok();
  hours(t,12);assert(t.young===b,'A full carrier keeps it safe');assert.equal(b.raise,FAMILY);let grown0=b.healthy;assert(Math.abs(grown0-36)<.6,grown0);hours(t,5);assert.equal(b.healthy,grown0,'Growing waits for its own home');assert(pairStatus(t,stats(t)).tip.includes('Make room'));
  good(t);only(t,'A baby woodlouse has hatched!');delete b.fresh;assert(say(t).some(q=>q.includes('ready to move out')));setFree(carried()[0]);hours(t,1);assert(!t.young);let out=carried().at(-1);assert(out===b&&out.flown);assert(out.held>0&&out.raise===undefined&&out.used===undefined);ok();
  assert(courting(t,stats(t),clock)||pairStatus(t,stats(t)).rest);good(t);t.restAt=0;assert(pairStatus(t,stats(t)).on,'Now they may try again');hours(t,2);assert(t.court>0);
  // It settles like any other critter and finishes growing up in three more good days.
  b.name='Dot';let q=newTank(clock);state.slots=2;q.cells=copy(t.cells);state.tanks.push(q);let old=ageText(b);clock+=5*DAY;assert.equal(ageText(b),old,'Time stops in the carrier');t.last=q.last=clock;assert(settle(q,b,clock));assert(!b.flown&&!b.held);assert(b.healthy>=35);
  let was=t.last;for(let i=0;i<86;i++){good(q);clock+=HR;advance(q,clock)}assert.equal(stage(b),'Adult');assert.equal(b.learnt!=null,true);t.last=clock;ok()}
 // ---- One long wait gives the same as many short ones.
 {let end=n=>{let t=house();hatch(t);let b=t.young;good(t);for(let i=0;i<n;i++){clock+=12*HR/n;advance(t,clock)}return [b.raise,Math.round(b.healthy*100)/100]};assert.deepEqual(end(1),end(48));assert.equal(end(1)[0],12*HR+0)}
 // ---- Neglect never touches the baby. It goes exploring with its parents and comes home with them.
 {let t=house();hatch(t);let b=t.young;delete b.fresh;for(let p of [t.pet,t.mate])Object.assign(p,{food:0,drink:0,fun:0});clock+=20*HR;advance(t,clock);assert(b.food===100&&b.health===100&&!b.low&&b.healthy>10);ok();
  t.pet.low=LEAVE_HOURS;clock+=14*HR;advance(t,clock);for(let i=0;i<4&&!t.gone;i++){t.pet.low=LEAVE_HOURS;clock+=HR;advance(t,clock)}assert(t.gone,'They went exploring');assert(t.gone.young===b&&!t.young);let r=b.raise;ok();draw();clock+=DAY;advance(t,clock);assert.equal(b.raise,r,'Its time with them waits too');
  let kept=copy(state);comeHome(t,clock);assert(t.young===b&&t.pet&&t.mate);ok();
  // Giving the bay away brings the baby to the carrier, and never without room.
  state=restoreWorld(copy(kept));t=tank();for(let i=0;i<CARRIER;i++)caughtOne('Frog');let done=0;letGo(t,()=>done++);assert.notEqual(panel,'confirm');assert(toast.includes('room for the baby'));setFree(carried()[0]);letGo(t,()=>done++);assert.equal(panel,'confirm');assert(sees('The baby will come to your'));layout();tap('Confirm');assert.equal(done,1);assert(!t.gone&&carried().at(-1).kind==='Woodlouse');ok()}
 // ---- Parents can move out one at a time. The last one takes the baby along, if there is room for both.
 {let t=house();hatch(t);let b=t.young;delete b.fresh;for(let i=0;i<4;i++)caughtOne('Frog');show('pair');assert(has('Baby'));let m=t.mate;assert(pickUp(t,m));assert(t.young===b&&t.pet&&!t.mate);ok();assert.equal(pairStatus(t,stats(t)),null);hours(t,3);assert(b.raise>3*HR-1);draw();
  assert(!pickUp(t,t.pet));moveOut(t,t.pet);assert(toast.includes('room for the baby too'));assert(t.pet&&t.young);setFree(carried()[0]);assert(pickUp(t,t.pet));assert(!t.pet&&!t.young);assert(carried().includes(b)&&carried().length===CARRIER);ok()}
 // ---- Nor can the last parent go home to the wild without a place for its baby.
 {let t=house();hatch(t);let b=t.young,p=t.pet;t.mate.farewell=p.farewell=clock;for(let i=0;i<CARRIER;i++)caughtOne('Frog');releaseResident(t,p);assert(t.young===b&&t.pet!==p);p=t.pet;dismiss();releaseResident(t,p);assert(t.pet===p&&toast.includes('room for the baby'));
  p.life=1;p.farewell=clock-9*DAY;clock+=HR;advance(t,clock);assert(t.pet===p,'It waits for as long as it takes');setFree(carried()[0]);clock+=HR;advance(t,clock);assert(t.pet===p);releaseResident(t,p);dismiss();assert(!t.pet&&!t.young&&carried().at(-1)===b);ok()}
 // ---- Parents who have moved apart, a second egg, and eggs from before families.
 {let t=house(),e=egg(t);let m=t.mate;pickUp(t,m);clock+=1000;advanceIncubator(clock);assert(!t.young&&carried().at(-1).hatched&&carried().at(-1).held);ok();
  t=house();hatch(t);let b=t.young;hatch(t);assert(t.young===b);assert.equal(carried().length,1,'A second baby goes to the carrier');ok();
  t=house();let c=copy(childOf(t.pet,t.mate));delete c.folk;hatch(t,{...c,folk:undefined});assert(t.young,'Older eggs know their parents by name');t=house();hatch(t,{folk:undefined,parents:undefined});assert(!t.young&&carried().length===1,'A wild egg has no parents here');
  t=house();state.slots=2;state.tanks.unshift(newTank(clock));state.current=1;hatch(t);assert(t.young&&!state.tanks[0].young,'It finds them wherever their tank stands')}
 // ---- Too warm or too cold pauses growth, and nothing else.
 {let t=house();hatch(t);let b=t.young;state.temps=2;let real=t.cells[63].o;for(let i of [56,58,60,62]){t.bag.lamp=9;if(!canPlace(t,'lamp',i))place(t,'lamp',i,clock)}assert(tempOff(b.kind,stats(t),b)>0,deg(t));let h=b.healthy||0;hours(t,6);assert.equal(b.healthy||0,h);assert(b.raise>6*HR-1&&b.health===100);delete b.fresh;state.family=true;openYoung(t);assert(sees('Too warm to grow'));layout();ok()}
 // ---- Meeting it: from the incubator, one explanation, its own page, a name, and an early move.
 {let t=house();egg(t).ms-=500;openIncubator(0);T=50;clock+=1000;advance(t,clock);advanceIncubator(clock);assert.equal(panel,'catch');T+=3;assert(sees('Hello, little one!'));every(layout);tap('See it with its parents');assert.equal(panel,'family');assert(sees('A little family!')&&sees('How sweet!'));every(layout);assert(!t.young.fresh&&state.family===true);tap('See the baby');assert.equal(panel,'young');every(layout);
  assert(sees('Fed by Pip and Moss')&&sees('Learns a habit in'));tap('Name it');assert.equal(panel,'naming');for(let i=0;i<14;i++)press('Backspace');type('Dot');tap('Use this name');assert.equal(panel,'young','Back to its page');assert.equal(t.young.name,'Dot');assert(sees('Dot')&&has('Rename'));tap('Done');quiet();T=61;
  tap('Dot');assert.equal(panel,'young','A tap on the baby opens its page, and explains only once');tap('How it works');assert.equal(panel,'family');dismiss();let coins=state.coins;tap('Dot');tap('To carrier');assert.equal(panel,'confirm');tap('Cancel');assert(t.young);show('young');tap('To carrier');tap('Confirm');assert.equal(panel,'carrier');assert(!t.young&&carried().at(-1).name==='Dot'&&carried().at(-1).flown);assert.equal(state.coins,coins);assert(sees('New'));every(layout);tap('Dot 1');assert.equal(panel,'critter');assert(!carried()[0].flown);ok()}
 // ---- Hints and signs, while playing and while away.
 {let t=house();hatch(t);good(t);only(t,'A baby woodlouse has hatched!');tap('Hint');assert.equal(panel,'catch');T+=3;tap('Later');quiet();T=62;assert(!t.young.fresh);t.young.fresh=true;draw();assert.equal(bayAlert(t)?.[1],'Baby');tap('Their baby');assert.equal(panel,'catch');dismiss();
  tool='food';draw();let b=t.young;hits.filter(h=>h.label==='Their baby').at(-1).fn();assert.equal(tool,'','A meal goes to its parents');quiet();state.family=true;assert(say(t).length>0);for(let q of say(t))assert(wrap(q,127).length<=4,q);
  state.seenAt=t.last=state.incubator.last=clock;b.raise=FAMILY-HR;good(t);clock+=5*HR;resumeWorld(clock);let rows=absence.pages.flatMap(p=>p.rows.map(r=>r[1]));assert(rows.includes('A baby moved to the carrier'),rows.join('|'));layout();dismiss();absence=null;quiet();good(t);assert(say(t).some(q=>q.includes('has left its parents')));
  t=house();egg(t).ms-=2*HR;state.incubator.eggs[0].wet=MIST;state.seenAt=t.last=state.incubator.last=clock;clock+=4*HR;resumeWorld(clock);rows=absence.pages.flatMap(p=>p.rows.map(r=>r[1]));assert(t.young&&rows.includes('Babies hatched  +1'),rows.join('|'));absence=null;ok()}
 // ---- Every page and view fits, for long names, one parent, a Moonlit baby and a baby that waits. Photos include it.
 {for(let kind of ['Woodlouse','Hermit crab','Sand lizard','Axolotl'])for(let o of [0,1,2]){let t=family(kind,PALS[1],{moonlit:o===1});t.pet.name='WWWWWWWWWWWW';if(o)t.mate.name='MMMMMMMMMMMM';let b=t.young;if(o===1)Object.assign(b,{name:'WWWWWWWWWWWW',learnt:2,taught:'MMMMMMMMMMMM',raise:FAMILY,healthy:48});if(o===2)pickUp(t,t.mate);
  for(let p of ['young','family',...(o===2?[]:['pair'])]){show(p);every(layout)}show('young');if(b.taught)tap('Who taught it');dismiss();for(let s of ['home','bays','room']){scene=s;every(layout)}scene='home';ok()}
  let t=family('Frog');game={mode:'photo'};draw();game=null;watching=true;draw();watching=false;assert.equal(moonAtHome(t),false);t.young.moonlit=true;assert.equal(moonAtHome(t),true)}
 // ---- Saves: kept whole, older ones still open, broken ones refused.
 {let t=house();hatch(t);hours(t,30);let kept=copy(state);assert(valid(copy(kept)));state=restoreWorld(copy(kept));t=tank();assert.equal(t.young.raise,kept.tanks[0].young.raise);assert(t.young.taught);draw();ok();
  {let old=copy(kept);old.tanks[0].young.raise=47*HR;assert(valid(copy(old)),'two days with its parents, before 1.12.2');let now1=restoreWorld(old);assert.equal(now1.tanks[0].young.raise,FAMILY);assert(valid(copy(now1)))}
  let plain=copy(kept);delete plain.tanks[0].young;delete plain.family;assert(valid(plain));
  for(let bad of [s=>s.tanks[0].young.raise=2*DAY+1,s=>s.tanks[0].young.raise=-1,s=>delete s.tanks[0].young.raise,s=>s.tanks[0].young.kind='Frog',s=>s.tanks[0].young.learnt=5,s=>s.tanks[0].young.taught=9,s=>s.tanks[0].young.held=5,s=>s.tanks[0].young='x',s=>s.tanks[0].young.fresh=2,s=>s.tanks[0].young.flown=1,s=>s.family=2,s=>{s.tanks[0].pet=null;delete s.tanks[0].mate},s=>{s.tanks[0].gone={pet:s.tanks[0].pet,at:5,young:'x'}},s=>{s.incubator.eggs[0]={child:{...copy(childOf(t.pet,t.mate)),folk:[1]},ms:0,wet:0,dial:3,turns:0,turnMs:0}}]){let s=copy(kept);bad(s);let v;try{v=valid(s)}catch{v=false}assert(!v,bad.toString())}
  assert.equal(CHANGES[0][0],VERSION);assert(!grown(t.young,clock));assert.equal(adultHere(),true)}
 console.log('Hatching at home, following, growing, habits, moving out, reports, pages and saves passed');
}
