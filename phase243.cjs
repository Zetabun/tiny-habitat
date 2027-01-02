// Run with node phase243.cjs. The first hour, one step at a time: second trap, a game, a visitor at the counter window, and laying ground by dragging. Uses the script shipped in index.html.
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
 // ---- Feeding and tidying are explained in plain words.
 for(let [kind,at] of [['Woodlouse',noon],['Snail',noon],['Woodlouse',noon+11*HR],['Snail',noon+11*HR],['Ladybird',evening]]){let t=starter(kind,at);assert.equal(t.step,5);assert(guide(t,stats(t)).startsWith('Tap Care and feed Pip'));
 tool='food';assert(sees('Tap where to put the food.'));care(t,'food',20);assert.equal(t.pet.feeds,1,kind+' takes its first meal at any hour');assert.equal(t.step,6);assert(guide(t,stats(t)).startsWith('Pip left a dropping.'));clean(t,0);assert.equal(t.step,7);ok();
 // ---- One place opens, and Mabel says one thing until it is done.
 changeView('bays');zoom=null;assert.equal(panel,'next');assert(sees('meet someone new in about ten minutes'));assert(has('Set another trap'));every(layout);let kept=copy(state);
 dismiss();assert.deepEqual(pop(),['Map']);dismiss();changeView('home');dismiss();assert(!has('Explore')&&!has('Watch'));assert.equal(shut('Book'),'Set another trap first');assert.equal(shut('More'),'Set another trap first');assert.equal(shut('Counter'),'Set another trap first');assert.equal(state.cards,undefined,'Cards wait for the drawer they are kept in');only(t,'Let\'s find Pip a neighbour!');ok();
 state=restoreWorld(kept);t=tank();quiet();changeView('bays');show('next');tap('Set another trap');assert.equal(panel,'wild');assert(!state.menus.news.includes('Map'),'No card for a place already visited');assert(!isFresh('Map'));
 // The map opens on the spot with the best chance of somebody new.
 {let odds=i=>{let {rate,pool,weights,sum}=chances(i,0,0);return rate*pool.reduce((a,k,n)=>a+(met(kinds[k])?0:weights[n]),0)/sum};for(let i=0;i<3;i++)assert(odds(i)<=odds(spotID)+1e-9);assert(spotID<3)}
 tap('Set a trap here');tap('Set trap');assert(state.wild.set);assert(!state.wild.set.quick);if(clock-t.pet.born<HR/4)assert.deepEqual(pop(),['Book']);dismiss();assert(has('Explore')&&has('Watch'));ok();
 if(sleepAt(t.pet,clock))continue;
 assert.equal(shut('More'),'Play with your critter first');only(t,'Time to play!');guideStep(t,stats(t))[1]();assert.equal(panel,'explore');every(layout);
 let marks=0,mark=callMark;callMark=(...a)=>{marks++;return mark(...a)};draw();let before=marks;callMark=mark;assert(before>0,'Play is marked');until=0;tap('Goals');assert.equal(panel,'explore');assert.equal(toast,'Play with your critter first');
 tap('Play');winGame(game);leaveGame();dismiss();assert.deepEqual(pop(),[]);assert.equal(panel,'firstguest','The first visitor comes first');every(layout);dismiss();lull=0;assert.deepEqual(pop(),['More']);every(layout);dismiss();check2();
 // ---- The visitor is really at the counter.
 clock+=1000;t.pet.food=t.pet.drink=t.pet.fun=95;t.chores=[];if(caller()<0)shopData().next=0;assert(caller()>=0);only(t,'Someone is waiting at your shop counter.');guideStep(t,stats(t))[1]();assert.equal(scene,'room');let name=locals[caller()][0];
 every(()=>{assert(sees('Tap to help'));assert(sees(name));layout();let b=hits.find(h=>h.label==='Talk to '+name),top=hits.findLast(h=>b.x+b.w-20>=h.x&&b.x+b.w-20<h.x+h.w&&b.y+30>=h.y&&b.y+30<h.y+h.h);assert.equal(top,b,'Nothing covers the visitor')});
 tap('Talk to '+name);assert.equal(panel,'visitor');let id=caller(),task=jobFor(id,t);if(task.ok){serve(id,t,shopData().turn,task.answer);assert.equal(helped(),1);dismiss();assert.equal(scene,'room');assert(caller()<0&&!has('Talk to '+name),'The window is empty until the next one');lull=0;assert.deepEqual(pop(),[],'Live bait has a page of its own');assert.equal(panel,'baitnews');dismiss();assert(!menuShut('Bait')&&menuShut('Visitors'),'One place at a time');menuSeen('Bait');clock+=61000;assert.deepEqual(pop(),['Visitors']);dismiss();changeView('home');dismiss();assert(say(t).length>3,'After that the hints take turns again')}ok()}
 function check2(){cardsAt=-9;checkCards();assert(state.cards,'Cards start with the drawer')}
 console.log('First hour, day and night, passed');
 // ---- A critter that has gone to sleep does not keep the drawer shut.
 {let t=starter('Woodlouse',noon+11*HR);care(t,'food',20);clean(t,0);t.step=8;state.wild.trips=2;draw();assert(shut('More'));clock+=20*60000;assert(sleepAt(t.pet,clock));draw();assert.equal(shut('More'),'');assert.equal(shut('Counter'),'');ok()}
 // A second species or a second bay is enough as well.
 {let t=starter();t.step=8;draw();assert(shut('Book'));discover('Frog');draw();assert(!shut('Book')&&!shut('More'));t=starter();t.step=8;state.slots=2;draw();assert(!shut('Book')&&!shut('More'))}
 // Games begun before this version keep what they had open. Games with no menus record are untouched.
 {let t=starter();t.step=8;state.menus.open=['Shop','Care','Bays','Map','Book','More','Tank','Goals','Guide','Routine'];draw();assert(!shut('Book')&&has('Explore')&&has('Watch'));ok();delete state.menus;assert(has('Explore'));assert(!say(t).some(s=>s.startsWith('Let\'s find')||s.startsWith('Traps can take')));show('next');assert(has("Let's go!"))}
 // The first-home lessons do not come back for the next critter.
 {let t=starter();care(t,'food',20);clean(t,0);t.step=8;state.slots=2;let u=newTank(clock);state.tanks.push(u);state.current=1;let p=makePet({...rollCritter('Woodlouse'),breed:0,moonlit:false},clock);state.coins=500;build(u,'soil',1,2,3);build(u,'leaves',1,2);build(u,'twigs',9);p.held=clock;state.wild.carrier=[p];assert(settle(u,p,clock));p.name='Dot';assert.equal(u.step,8);care(u,'food',5);assert.equal(u.step,8);clean(u,0);assert.equal(u.step,8);changeView('bays');assert.notEqual(panel,'next');ok()}
 // Practice is as it was.
 {starter();beginPractice();assert.equal(firstHour(tank()||{step:9}),null);endPractice()}
 // ---- Soil and sand follow the finger.
 const px=i=>{let [x,y]=onScreen(tilePoint(i));return [x+.5,y+.5]},touch=(...at)=>{draw();let ev=([x,y])=>({pointerId:1,button:0,preventDefault(){},pointerType:'touch',clientX:x*390/W,clientY:y*844/H});canvas.onpointerdown(ev(at[0]));for(let q of at.slice(1))canvas.onpointermove(ev(q));canvas.onpointerup(ev(at.at(-1)))},laid=(t,k='soil')=>t.cells.flatMap((a,i)=>a.g===k?[i]:[]);
 {let t=fresh();state.coins=500;for(let i=0;i<4;i++)assert(buy(t,'soil'));tool='soil';let bag=t.bag.soil,past=t.history.length;assert(sees('Drag across the tank to lay it.'));
 touch(px(17),px(22));assert.deepEqual(laid(t),[17,18,19,20,21,22],'A fast swipe leaves no gaps');assert.equal(t.bag.soil,bag-6);assert.equal(t.history.length,past+1);undo(t);assert.deepEqual(laid(t),[],'One stroke, one undo');assert.equal(t.bag.soil,bag);
 tool='soil';touch(px(9));assert.deepEqual(laid(t),[9],'A tap still lays one');tool='soil';touch(px(9),px(12));assert.deepEqual(laid(t),[9,10,11,12],'It passes over ground that is there');
 tool='soil';touch(px(0),px(9),px(18),px(27));assert.deepEqual(laid(t),[0,9,10,11,12,18,27]);ok();
 t.bag.soil=3;tool='soil';touch(px(40),px(47));assert.deepEqual(laid(t).filter(i=>i>39),[40,41,42],'It stops with the bag');assert.equal(tool,'');assert.equal(down,null);
 t.bag.sand=9;tool='sand';touch(px(48),px(50));assert.deepEqual(laid(t,'sand'),[48,49,50]);
 // Everything else is still placed where the finger lifts.
 t.bag.leaves=3;tool='leaves';touch(px(9),px(11));assert.deepEqual(t.cells.flatMap((a,i)=>a.o==='leaves'?[i]:[]),[11]);t.bag.water=4;tool='water';touch(px(9),px(12));assert.equal(t.cells.filter(a=>a.w).length,1);
 // A press that starts beside the tank, or on full ground, does no harm.
 tool='soil';t.bag.soil=5;let was=laid(t).length;touch(px(9),px(10));assert.equal(laid(t).length,was);assert.equal(t.bag.soil,5);ok()}
 {let t=resident('Frog');t.ever=true;t.history=[];t.bag.soil=6;tool='soil';until=0;let n=laid(t).length,free=[8,9,10].filter(i=>!canPlace(t,'soil',i)).length;touch(px(8),px(10));assert.equal(laid(t).length,n+free);assert.equal(t.history.length,0);ok();enlarge&&(state.rack={n:1},state.coins=900,state.known=kinds.slice(),enlarge(t));if(large(t)){tool='soil';t.bag.soil=6;T+=3;draw();T+=.5;draw();let a=tileId(0,8),b=tileId(3,8);touch(px(a),px(b));for(let c=0;c<4;c++)assert.equal(t.cells[tileId(c,8)].g,'soil','Large tank')}ok()}
 // ---- The first map and catch.
 {clock=noon;state=blank(noon);state.keeper={name:'Mabel',man:false};state.menus=newMenus();state.muted=true;panel=tool='';scene='home';T=5;let signs=0,sign=daySign;daySign=(...a)=>{signs++;return sign(...a)};startTrip();draw();assert.equal(signs,0,'No sun or moon before they are explained');daySign=sign;tap('Look in the leaf litter');tap('Set trap');clock+=10000;checkTrap(clock);tap('Open the trap');revealAt=T-9;state.wild.carrier[0].moonlit=false;every(()=>{assert(sees('It dislikes:')&&sees('choose who comes'));layout()});ok()}
 // A Moonlit first catch explains itself, and still leads home.
 {clock=noon;state=blank(noon);state.keeper={name:'Mabel',man:false};state.menus=newMenus();state.muted=true;panel=tool='';scene='home';startTrip();tap('Look in the leaf litter');tap('Set trap');clock+=10000;checkTrap(clock);state.wild.set.critter.moonlit=true;tap('Open the trap');revealAt=T-9;every(()=>{assert(!has('Back to map'));assert(has('About Moonlit')&&has('Set up its home'));layout()});ok()}
 assert.equal(VERSION,CHANGES[0][0]);
 console.log('Phase 24.3 first hour: passed')
}
