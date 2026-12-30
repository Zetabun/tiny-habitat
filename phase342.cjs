// Run with node phase342.cjs. The live bait jars: what is inside them, choosing one and feeding from it, using the script shipped in index.html.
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
 const check=()=>{cardsAt=-9;checkCards()},owned=()=>copy(Object.keys(state.cards?.got||{})).sort(),find=(x,y)=>hits.findLast(h=>x>=h.x&&x<h.x+h.w&&y>=h.y&&y<h.y+h.h); const asleepFrog=(o={})=>{let t=resident('Frog');clock=night;t.last=clock;Object.assign(t.pet,{name:'Pip',feeds:3,food:40,drink:40,fun:60},o);t.step=8;state.guide=false;quiet();return t};
 const nine=t=>{let d=new Date(clock);if(d.getHours()>=9)d.setDate(d.getDate()+1);d.setHours(9,0,0,0);return +d},run=(t,to)=>{for(let at=t.last+HR;at<to;at+=HR){clock=at;advance(t,at)}clock=to;advance(t,to)};
 const rows=t=>Object.fromEntries(mealRows(t).map(a=>[a.id,a])),dry=t=>t.cells.forEach(a=>{a.w=0}),awake=(kind,o={})=>{let t=resident(kind);clock=profileOf(kind).nocturnal?night:noon;t.last=clock;Object.assign(t.pet,{name:'Pip',feeds:3,food:40,drink:40,fun:60},o);t.step=8;state.guide=false;state.drunk=true;state.barrel=0;t.bag.water=0;t.cells.forEach(a=>{for(let k in a)delete a[k]});quiet();return t};
 const grow=(t,o,i=20,pct=100)=>{t.cells[i]={g:'soil',o,at:clock-DAY,growth:100,vigour:100,yieldPct:pct,w:1,dry:clock+DAY}};
 const partner=t=>{let m=caughtOne(t.pet.kind,{name:'Moss',gender:t.pet.gender==='Male'?'Female':'Male'});state.wild.carrier=[];delete m.held;m.feeds=2;m.born=clock-6*DAY;m.food=m.drink=30;routine(t,m);initLife(m);t.mate=m;return m};
 // ---- The jar that opens first is one this resident eats, with something in it if there is one.
 for(let [kind,jar,first] of [['Frog',[0,5,2],2],['Frog',[3,5,2],0],['Frog',[0,9,0],0],['Ladybird',[4,0,4],1],['Snail',[0,3,0],1],['Spider',[9,9,0],2]]){awake(kind);insectary().jar=jar;openJars();draw();assert.equal(jarPick,first,kind+' '+jar)}
 // ---- Every species and every jar: the card says who eats it and only feeds those who do.
 for(let kind of kinds)baitKinds.forEach((q,k)=>{let t=awake(kind),p=t.pet;insectary().jar=[2,2,2];openJars();tap(q.name+' jar');assert.equal(jarPick,k);assert(sees('2 in the jar')&&sees('Who eats them?'));
  if(q.eats.includes(kind)){assert(sees('Feed Pip'));tap('Feed '+q.name);assert.equal(p.food,100);assert.deepEqual(copy(state.insects.jar),[0,1,2].map(i=>i===k?1:2));assert.equal(scene,'home');ok()}
  else{assert(sees("Not on Pip's menu"));assert(!has('Feed '+q.name));hits.find(h=>h.label.startsWith('Not on')).fn();assert.deepEqual(copy(state.insects.jar),[2,2,2]);assert.equal(p.food,40)}});
 // ---- Nothing is used up when it is full, asleep, empty or there is nobody home.
 {let t=awake('Frog');insectary().jar=[1,0,0];t.pet.food=99;openJars();assert(sees('Already full'));hits.find(h=>h.label==='Already full Worms').fn();assert.equal(state.insects.jar[0],1);t.pet.food=40;tap('Flies jar');assert(sees('Empty jar')&&sees('None left'));
 t=asleepFrog();insectary().jar=[1,0,0];openJars();assert(sees('Asleep until 9 am'));hits.find(h=>h.label.startsWith('Asleep')).fn();assert.equal(state.insects.jar[0],1);
 t=awake('Frog');t.pet=null;openJars();assert(sees('Nobody here to feed'));ok();
 awake('Frog');openJars();tap('Aphids jar');tap('Catch bait');assert.equal(panel,'hunt')}
 // ---- The jars hold what the label says, up to the seven that fit, and nothing is drawn outside the shelf.
 {awake('Frog');let real=spr,seen={},ids=['worm','aphid','blueFly'];spr=(id,x,y,...q)=>{if(ids.includes(id)){(seen[id]??=[]).push([x,y])}return real(id,x,y,...q)};
 for(let n of [0,1,3,7,60])for(let k of [0,1,2])for(let at of [0,1.7,4.4,9.1,33]){T=at;jarTap={k,at:T-.1};seen={};jarLife(k,100,200,n);let got=seen[ids[k]]||[];assert.equal(got.length,min(n,7),ids[k]+' '+n);for(let [x,y] of got)assert(abs(x-100)<20&&y<200&&y>126,[ids[k],x,y].join())}spr=real;T=5}
 // ---- Every screen size, with big numbers and long names.
 every(()=>{for(let kind of ['Frog','Snail','Hermit crab','Moss sprite','Ladybird'])for(let jar of [[0,0,0],[1,2,3],[999,999,999]]){let t=awake(kind,{name:'Bartholomew1'});insectary().jar=jar;openJars();for(let k of [0,1,2]){jarPick=k;layout();assert.equal(hits.filter(h=>/ jar$/.test(h.label)&&h.w===56).length,3)}dismiss()}});
 console.log('Bait jars, feeding from them and seven screen sizes passed')
 // ---- Bay 2: 150 coins once the first habitat is done, with no wait.
 function starter(kind='Woodlouse',at=noon){clock=at;state=blank(at);state.keeper={name:'Mabel',man:false};state.menus=newMenus();state.muted=true;panel=tool='';scene='home';absence=game=zoom=null;watching=false;T=5;until=0;spotID=trapID=lureID=carryID=0;mapPeek=null;
 startTrip();dismiss();state.wild.trips=1;state.wild.bait[0]=1;let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false},clock);p.held=clock;state.wild.carrier=[p];discover(kind);entry(p);firstHome();dismiss();let t=tank(),c=carriedOne();
 for(let n=0;n<40&&!eggFits(t,c.kind);n++){let k,[,go]=homeStep(t,stats(t),c,a=>()=>{k=a});go();if(!left(t,k))assert(buy(t,k));let i=[27,28,35,36,26,34,20,19,18,21,...t.cells.keys()].find(i=>!canPlace(t,k,i));assert(place(t,k,i,clock),k)}
 assert(settle(t,c));t.pet.name='Pip';dismiss();quiet();return t}
 const second=(kind,at=noon)=>{let t=starter(kind,at);care(t,'food',20);clean(t,0);t.step=8;quiet();draw();dismiss();return t};
 {let t=starter();assert(!homeDone()&&!bayGoal(1)&&!bayReady(1));assert.equal(nextGoal(),null);state.coins=500;openBay(1);assert(sees('Finish your first habitat'));assert(!has('Unlock bay'));every(layout);dismiss();assert.equal(roomSoon(),'Finish your first habitat first');
 t=second('Woodlouse');t.pet.good=0;assert(!state.awards.includes('Settled in'));assert(bayReady(1)&&!bayReady(2));
 state.coins=149;openBay(1);assert(sees('Tap below for ways to earn.')&&sees('Need 1 more coins'));assert(!has('Unlock bay'));every(layout);dismiss();
 state.coins=150;openBay(1);assert(sees('This shelf space is ready.'));every(layout);let go=hits.find(h=>h.label==='Unlock bay').fn;go();go();assert.equal(state.slots,2);assert.equal(state.coins,0,'Paid once');ok();
 // The quick second trap is still there for whoever buys the bay first.
 assert(soonTrip());assert(setTrap(0,0,0,clock,()=>.5));assert(state.wild.set.short);ok()}
 // Menus still open one at a time: a home that could buy bay 2 has not opened More by itself.
 {let t=second('Woodlouse');state.coins=500;assert(bayReady(1));draw();for(let k of ['Book','More','Goals','Guide','Routine','Counter'])assert(menuShut(k),k);let g=nextGoal();assert(g.s.includes('Bay 2 is ready'));state.coins=20;g=nextGoal();assert(g.s.includes('Save 170')&&g.n===20);g.go();assert.equal(panel,'earn','It lists ways to earn');assert(sees('Bay 2 and a tank  20/170'));every(layout);{let g=hits.find(h=>h.label==='Goals').fn;g();assert.equal(panel,'earn','Goals is still closed')}dismiss();changeView('bays');dismiss();zoom=null;checkMenus();assert(menuShut('Goals'));
 state.wild.trips=2;assert(!madeFriends());state.awards.push('Settled in');assert(madeFriends())}
 // Anyone who earned it the old way keeps it, whatever their tank says.
 {let t=starter();state.awards=['Settled in'];state.known=[];t.step=3;assert(!homeDone()&&bayReady(1))}
 console.log('Bay 2 without the wait, menus and older saves passed')
}
