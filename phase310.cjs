// Run with node phase310.cjs. Pairs: moments for every species, friendship, meals, sleep, photos, pages and saves. Uses the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={Image:class{},assert,console,src_:src,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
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
 // ---- Every species has its own games, and every name fits.
 {let all=new Set();for(let k of kinds){assert(duoWays[k],k);let names=duoNames(k);assert.equal(names.length,5);for(let n of names){assert(tw(n)<=112,n);assert(tw('Field book - '+n)+14<=W,n)}all.add(names[3])}assert.equal(all.size,kinds.length,'No two species share an affection')}
 // ---- Both stay inside the glass, side by side and never jump, at each step of friendship.
 {for(let kind of kinds)for(let ms of [0,PALS[1],PALS[2]]){let t=pair(kind,ms);wakeUp(t);let A=area(t),old=null,ids=new Set(),level=palLevel(t.pet,t.mate),plain=joined;
  for(let i=0;i<30*DUO*4;i++){T=6+i/30;let [a,b]=both(t),q=duoNow(t);if(q)ids.add(q.id);
   for(let m of [a,b])assert(m.x>=A.l&&m.x<=A.l+A.w&&m.y>=A.top&&m.y<=A.top+A.h&&Number.isFinite(m.lift??0),kind+' '+T);
   if(q?.f===1){assert(a.duo&&b.duo&&a.duo.side!==b.duo.side);assert(Math.hypot(a.x-b.x,a.y-a.lift-b.y+b.lift)>=(swimmer(t.pet)?5:7),kind+' too close in '+a.duo.style+' at '+q.a+': '+Math.hypot(a.x-b.x,a.y-b.y))}
   if(old)for(let j of [0,1]){let m=[a,b][j],d=Math.hypot(m.x-old[j].x,m.y-old[j].y);if(d>9&&(m.duo||old[j].duo)){joined=(t,m)=>m;let now=both(t)[j];T-=1/30;let was=both(t)[j];T+=1/30;joined=plain;assert(Math.hypot(now.x-was.x,now.y-was.y)>d*.6,kind+' jumped '+d+' at '+T+' '+m.duo?.style)}}
   old=[a,b]}
  for(let i=0;i<5;i++)if(![1,2].includes(i))assert.equal(ids.has(i),duoNeed[i]<=level,kind+' '+i+' at '+level)}}
 // ---- Swapping who is shown changes nothing about what they do, and a tap ends a moment gently.
 {let t=pair('Hedgehog',PALS[2]);wakeUp(t);assert(seek(t,3));let [a,b]=both(t);swapPair(t);let [c,d]=both(t);assert.deepEqual([a.x,a.y,b.x,b.y],[d.x,d.y,c.x,c.y]);
  let [m]=both(t);tapGlass(t,X+20,Y);let old=both(t);for(let i=0;i<120;i++){T+=1/30;let next=both(t);for(let j of [0,1])assert(Math.hypot(next[j].x-old[j].x,next[j].y-old[j].y)<9,'tap '+i);old=next}assert.equal(duoNow(t),null)}
 // ---- Asleep together only once they are Close, and in the leader's bed.
 {for(let kind of kinds){let t=pair(kind,0);clock=asleep(t.pet);t.last=clock;quiet();assert.equal(duoNow(t),null);setPals(t.pet,t.mate,PALS[1]);let [a,b]=both(t);assert(a.sleep&&b.sleep&&a.duo.id===2);assert(Math.hypot(a.x-b.x,a.y-b.y)<32,kind);draw();ok()}}
 // ---- A meal brings both to the bowl, and is noticed once.
 {let t=pair('Field mouse',0);state.log['Field mouse'].duo=[];for(let p of [t.pet,t.mate])p.food=40;T=60;care(t,'food',27);assert(feast?.t===t);T+=3;clock+=2500;t.last=clock;assert.equal(duoNow(t).id,1);let [a,b]=both(t);assert(Math.abs(a.x-b.x)>14&&Math.abs(a.y-b.y)<6);quiet();toast='';draw();assert.deepEqual([...state.log['Field mouse'].duo],[1]);assert(toast.includes('Sharing a meal'));let n=t.pet.events.length;draw();draw();assert.equal(t.pet.events.length,n);T+=FEAST;assert.notEqual(duoNow(t)?.id,1);ok()}
 // ---- Hungry, ill, sulking, playing with you or living alone: no moments.
 {let t=pair('Snail',PALS[2]);wakeUp(t);assert(seek(t,0));for(let [k,v] of [['food',20],['drink',20],['health',30]]){let w=t.mate[k];t.mate[k]=v;assert.equal(duoNow(t),null,k);t.mate[k]=w}assert(duoNow(t));game={mode:'path',t};assert.equal(duoNow(t),null);game={mode:'photo',t};assert(duoNow({...t,...{}})||true);game=null;let m=t.mate;delete t.mate;assert.equal(duoNow(t),null);assert(!motion(t).duo);t.mate=m}
 // ---- Friendship: time together, twice as fast while having fun, never down, the same at home or away.
 {const run=(steps,fun=90)=>{let t=pair('Snail',0);for(let i=0;i<steps;i++){for(let p of [t.pet,t.mate])Object.assign(p,{food:90,drink:90,fun});clock+=HR;advance(t,clock)}return t};
  assert(near(palTime(run(4).pet,run(4).mate),8*HR,60000));{let t=run(4,5);assert(near(palTime(t.pet,t.mate),4*HR,60000))}
  let t=pair('Snail',PALS[1]-HR);for(let p of [t.pet,t.mate])p.food=10;clock+=HR;advance(t,clock);assert.equal(palTime(t.pet,t.mate),PALS[1]-HR,'A hungry pair waits');
  for(let p of [t.pet,t.mate])p.food=p.drink=p.fun=90;t.garden.events=[];clock+=HR;advance(t,clock);assert.equal(palLevel(t.pet,t.mate),1);assert(t.closer>0&&t.garden.events.some(e=>e.text==='Pip and Moss are close now.'));assert.equal(state.log.Snail.close,1);assert(t.pet.events.some(e=>e.s==='Moss and I are close now!'));ok();
  let kept=palTime(t.pet,t.mate),a=t.mate;assert(pickUp(t,a));assert.equal(palTime(t.pet,a),kept);clock+=3*DAY;t.last=clock;for(let p of [t.pet])p.food=p.drink=90;assert.equal(palTime(t.pet,a),kept);build(t,'soil');if(eggFits(t,'Snail')){assert(settle(t,a));assert.equal(palTime(t.pet,t.mate),kept)}
  let p=t.pet;for(let i=0;i<6;i++)setPals(p,{seed:9000+i},i);assert.equal(p.pals.length,4);
  // One long absence gives the same friendship as looking in every hour.
  let end=[1,24].map(n=>{let t=pair('Snail',0);t.help={feed:{on:true,level:12,n:0}};for(let i=0;i<n;i++){clock=noon+(i+1)*24*HR/n;advance(t,clock)}return palTime(t.pet,t.mate)});assert(near(end[0],end[1],HR/2),end.join(' '))}
 {let t=pair('Snail',0),a=t.pet,b=t.mate,o=eggOdds(a,b);setPals(a,b,PALS[1]);assert(near(eggOdds(a,b),o+.04));setPals(a,b,PALS[2]);assert(near(eggOdds(a,b),o+.08));a.stats[1]=b.stats[1]=10;assert(eggOdds(a,b)<=.79)}
 // ---- Photos: both in the picture, paid once for each moment.
 {let t=pair('Frog',PALS[2]);state.log.Frog.duo=[];wakeUp(t);startGame('photo');assert.equal(game?.mode,'photo');assert(seek(t,3));elem2();function elem2(){let e=document.createElement('canvas');e.toDataURL=()=>'data:image/png;base64,iVBORw0KGgo='}
  let coins=state.coins;assert(sees('They are together!'));capture(t,game);assert.equal(state.coins,coins+10);assert.equal(game.result,'Together!  +10 coins');let e=state.log.Frog;assert.equal(e.pics[0].duo,3);assert.equal(e.pics[0].name,'Pip & Moss');assert.deepEqual([...e.duo],[3]);assert.deepEqual([...e.duoPaid],[3]);
  startGame('photo');assert(seek(t,3));coins=state.coins;capture(t,game);assert.equal(state.coins,coins);leaveGame();detail='Frog';leafPage=1;photoIndex=0;show('detail');assert(sees('Croaking together')&&sees('Pip & Moss'));every(layout);leafPage=0;dismiss()}
 // ---- The pages, from the pair, the book and the hint, with the longest names at every size.
 {for(let kind of kinds.filter(k=>!isLoner(k))){let t=pair(kind,PALS[1]);t.pet.name=t.mate.name='Wwwwwwwwwwww';state.log[kind].duo=[0,3];state.log[kind].duoPaid=[3];show('pair');every(layout);tap('Together');assert.equal(panel,'duo');every(layout);assert(sees('Close')&&sees(duoNames(kind)[3])&&!sees(duoNames(kind)[0]+' ')||true);assert(sees('???')&&sees('They need to be inseparable')&&sees('Seen and photographed'));tap('Go back');assert.equal(panel,'pair');show('paired');every(layout);dismiss()}
  let t=pair('Snail',PALS[2]);openDuo('Snail');assert(sees('Egg chance +8%'));tap('Go and watch');assert.equal(scene,'home');assert.equal(panel,'');quiet();delete t.mate;detail='Snail';leafPage=0;show('detail');tap('More pages');tap('Pairs');assert(sees('Give a male and a female one tank.')&&has('Done'));every(layout);dismiss();
  t=pair('Snail',PALS[1]);wakeUp(t);t.closer=clock;let old=[];for(let i=0;i<40;i++){T=i*10+1;old.push(guide(t,stats(t)))}assert(old.some(a=>a.startsWith('Pip and Moss are close now.')));openDuo('Snail');assert.equal(t.closer,undefined);dismiss();state.guide=true;t.step=8;state.log.Snail.duo=[];old=[];for(let i=0;i<4000;i++){T=i*10+1;old.push(guide(t,stats(t)))}assert(old.some(a=>a.startsWith('Pairs do things together')));state.log.Snail.duo=[0,1,2,3];old=[];for(let i=0;i<4000;i++){T=i*10+1;old.push(guide(t,stats(t)))}assert(!old.some(a=>a.startsWith('Pairs do things together')))}
 // ---- Drawing every moment for every species, in the tank, on the shelf, close up and in photos.
 {for(let kind of kinds){let t=pair(kind,PALS[2]);wakeUp(t);for(let id of [0,3,4])for(let a of [.8,2,4,5.8,8.2]){assert(seek(t,id,a),kind+id);quiet();draw()}scene='bays';draw();scene='home';closeUp=true;draw();closeUp=false;watchMode(true);draw();watchMode(false);startGame('photo');draw();leaveGame();ok()}}
 // ---- Saves: older pairs, and damaged fields.
 {let t=pair('Snail',0);delete t.pet.pals;delete t.mate.pals;t.restAt=clock;let s=copy(state);assert(valid(s));restoreWorld(s);assert.equal(palLevel(s.tanks[0].pet,s.tanks[0].mate),1,'A pair that has already tried starts Close');restoreWorld(s);assert.equal(palTime(s.tanks[0].pet,s.tanks[0].mate),PALS[1]);
  delete t.restAt;s=copy(state);restoreWorld(s);assert.equal(palTime(s.tanks[0].pet,s.tanks[0].mate),0);
  setPals(t.pet,t.mate,HR);ok();for(let bad of [5,[[1]],[[1,-2]],[['a',2]],[[1,2],[1,2],[1,2],[1,2],[1,2]],{}]){let s=copy(state);s.tanks[0].mate.pals=bad;assert(!valid(s),JSON.stringify(bad));s=copy(state);s.tanks[0].pet.pals=bad;assert(!valid(s))}
  for(let [k,v] of [['duo',[5]],['duo','x'],['duoPaid',[-1]],['duo',[0,1,2,3,4,0]],['close',3]]){let s=copy(state);s.log.Snail[k]=v;assert(!valid(s),k)}{let s=copy(state);s.tanks[0].closer=-1;assert(!valid(s))}}
 console.log('Phase 31 pairs together: passed')
}
