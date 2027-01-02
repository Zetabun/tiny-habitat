// Run with node phase631.cjs. The new player check: a clear start, a finished home, clues, the wait between visitors and hints for a second bay, using the script shipped in index.html.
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
 const check=()=>{cardsAt=-9;checkCards()},owned=()=>copy(Object.keys(state.cards?.got||{})).sort(),find=(x,y)=>hits.findLast(h=>x>=h.x&&x<h.x+h.w&&y>=h.y&&y<h.y+h.h); const asleepFrog=(o={})=>{let t=resident('Frog');clock=night;t.last=clock;Object.assign(t.pet,{name:'Pip',feeds:3,food:40,drink:40,fun:60},o);t.step=8;state.guide=false;quiet();return t};
 const nine=t=>{let d=new Date(clock);if(d.getHours()>=9)d.setDate(d.getDate()+1);d.setHours(9,0,0,0);return +d},run=(t,to)=>{for(let at=t.last+HR;at<to;at+=HR){clock=at;advance(t,at)}clock=to;advance(t,to)};
 const rows=t=>Object.fromEntries(mealRows(t).map(a=>[a.id,a])),dry=t=>t.cells.forEach(a=>{a.w=0}),awake=(kind,o={})=>{let t=resident(kind);clock=profileOf(kind).nocturnal?night:noon;t.last=clock;Object.assign(t.pet,{name:'Pip',feeds:3,food:40,drink:40,fun:60},o);t.step=8;state.guide=false;state.drunk=true;state.barrel=0;t.bag.water=0;t.cells.forEach(a=>{for(let k in a)delete a[k]});quiet();return t};
 const grow=(t,o,i=20,pct=100)=>{t.cells[i]={g:'soil',o,at:clock-DAY,growth:100,vigour:100,yieldPct:pct,w:1,dry:clock+DAY}};
 const partner=t=>{let m=caughtOne(t.pet.kind,{name:'Moss',gender:t.pet.gender==='Male'?'Female':'Male'});state.wild.carrier=[];delete m.held;m.feeds=2;m.born=clock-6*DAY;m.food=m.drink=30;routine(t,m);initLife(m);t.mate=m;return m};
 // A brand new shop with its first critter waiting in the carrier.
 function starter(kind){fresh(false);state=blank(noon);state.muted=true;state.menus={open:['Shop','Care'],fresh:[],news:[],at:clock};delete state.noBarrel;startTank();let t=tank();t.last=clock;t.step=0;caughtOne(kind);state.coins=100;panel='';return t}
 function furnish(t){for(let g=0;g<30&&nextSupply(t);g++){let k=nextSupply(t);if(!left(t,k))assert(buy(t,k),k);let i=t.cells.findIndex((c,i)=>canPlace(t,k,i)==='');assert(i>=0&&place(t,k,i,clock),k)}tool=''}
 const beat=n=>{T=n*10+1},hint=(t=tank())=>guide(t,stats(t));
 // ---- The title starts the game in plain words.
 fresh(false);state=blank(noon);state.muted=true;panel='welcome';draw();assert(has('Start playing')||has('Next'));assert(!has('Choose shopkeeper'));
 // ---- For all three starters a finished home leads to Move in, from the hint and from the shop, with one choice on the page.
 for(let kind of ['Woodlouse','Snail','Cricket']){
  let t=starter(kind);assert(!homeReady(t),kind);openShop('soil');assert.equal(panel,'shop');panel='';furnish(t);assert(homeReady(t),kind);
  assert(hint(t).includes('is ready for your '+kind.toLowerCase()));openShop('soil');assert.equal(panel,'critter',kind);every(()=>{layout();assert(!has('Set free')&&!has('Carrier')&&has('Move in'))});tap('Move in');assert(t.pet&&!homeReady(t));ok();
  // Another critter later still has every choice.
  t.pet.name='Fern';t.pet.feeds=1;t.ever=true;panel='';let p=caughtOne('Ladybird');openCritter(p);if(!firstShop())assert(has('Set free')&&has('Carrier'));every(layout)
 }
 // ---- The placing card says when enough has been laid.
 {let t=starter('Woodlouse');assert(buy(t,'soil'));tool='soil';scene='home';assert(sees('Drag across the tank'));let i=0;while(nextSupply(t)==='soil'){place(t,'soil',i++,clock)}if(left(t,'soil')){assert(sees('Enough! Lay more or tap Done.'));assert(!sees('Drag across the tank'))}tool=''}
 // ---- After the first visitor: a drink of its own first, then a cosier home. Both take turns with the other hints.
 {let t=resident('Snail');t.pet.name='Fern';state.menus={open:Object.keys(menuInfo),fresh:[],news:[],at:clock};state.guide=true;state.known=['Snail'];shopData().regulars=[1,0,0,0,0,0];shopData().next=clock+9*6e4;t.cells.forEach((a,i)=>{for(let k in a)delete a[k];if(i<6)Object.assign(a,{g:'soil',w:1,dry:clock+DAY})});build(t,'leaves',1);quiet();
  let ask=n=>{beat(n);return cosyHint(t)};
  assert(ask(3)[0].includes('nowhere to drink'));assert.equal(ask(1),null);assert.equal(ask(2),null);ask(3)[1]();assert.equal(panel,'shop');assert.equal(selected,'dish');panel='';
  build(t,'dish',40);t.bag.water=2;assert(ask(3)[0].includes('Now fill it up'));ask(3)[1]();assert.equal(tool,'water');assert.equal(cosyHint(t),null,'Never over a tool');place(t,'water',40,clock);tool='';
  let s=bayFit(t).score;assert(s<80);assert(ask(3)[0].includes('A perfect home earns 115 coins!'));ask(3)[1]();assert.equal(panel,'likes');every(layout);panel='';
  t.won={likes:1};assert(ask(3)[0].includes(s+'% right for Fern. A perfect home earns 75 coins!'));ask(3)[1]();assert.equal(panel,'fit');panel='';t.won={likes:1,home:1};assert(ask(3)[0].includes('Tap here to make it cosier'));delete t.won;
  state.known=kinds.slice(0,5);assert.equal(ask(3),null,'Only for a new shop');state.known=['Snail'];t.water=1;assert(!/drink|dish/.test(ask(3)[0]),'A fish needs no dish, and still hears about its home');delete t.water}
 // ---- A second critter with nowhere to live asks for bay 2, and the price always includes a tank.
 {let t=resident('Snail');t.pet.name='Fern';state.menus={open:Object.keys(menuInfo),fresh:[],news:[],at:clock};let p=caughtOne('Ladybird');state.slots=1;quiet();assert.equal(BAY2,bayCosts[1]+20);
  if(bayReady(1)&&noHome(p)&&!meantFor(p)){state.coins=BAY2-1;assert(roomHint()[0].includes('Your ladybird needs a home. Bay 2 and a tank cost 170 coins.'));state.coins=BAY2;assert(roomHint()[0].includes('You can afford a home'));roomHint()[1]();assert.equal(scene,'bays');quiet()}
  else assert.fail('The second critter needs a bay');
  state.coins=150;assert(!/ready/.test(nextGoal().s),'150 coins would leave no money for the tank');assert.equal(nextGoal().of,170);state.slots=2;assert.equal(roomHint(),null)}
 // ---- The first few questions say where to look. Later ones leave it to a wrong guess.
 {let t=resident('Snail');t.pet.name='Fern';t.pet.name='Pip';quiet();let seen=0;
  for(let turn=0;turn<30;turn++){Object.assign(shopData(),{turn,served:0,next:0,regulars:[0,0,0,0,0,0]});visitResult=null;show('visitor');if(caller()<0||!sees('Not sure?'))continue;seen++;every(layout);assert(has('Find a clue'));assert(!has('Shop rank'));shopData().regulars=[3,0,0,0,0,0];assert(!sees('Not sure?'));if(panel==='visitor')assert(has('Shop rank'))}
  assert(seen>4,'clues seen '+seen)}
 // ---- The clue opens the page that holds the answer, and going back returns to the same question at the counter.
 {let seen=new Set;const pages=['Snail','Frog','Hedgehog','Sand lizard'];
  for(let kind of pages)for(let turn=0;turn<30;turn++)for(let old of [0,1]){
   let t=resident(kind);t.pet.name='Fern';delete t.pet.breed;t.pet.stats=[9,3,4,2,5];discover(kind);entry(t.pet);quiet();if(state.cards)state.cards.news=[];visitCounter();Object.assign(shopData(),{turn,served:0,next:0,regulars:old?[1+floor(turn/6)%2,1,1,1+floor(turn/6)%3,1,1]:[0,0,0,0,0,0]});if(![0,3].includes(caller()))continue;
   meetCustomer();let id=caller(),job=jobFor(id,t),wealth=[state.coins,state.xp,state.street.served].join();seen.add(job.look);assert.equal(sees('Not sure?'),!old);assert.equal(has('Shop rank'),!!old);
   draw();hits.findLast(h=>h.label==='Find a clue').fn();if(turn<6)every(layout);let page=look();
   if(job.look==='clock')assert(page.includes(profileOf(kind).nocturnal?'21:00':'09:00'),page);else if(job.look==='traits')assert(page.includes(job.answer));else assert(page.includes(job.answer),kind+' '+job.goal+' '+job.answer+' not on '+panel);
   assert.equal(scene,'home');assert(hasBack());goBack();assert.equal(panel,'visitor');assert.equal(scene,'room');assert.deepEqual(copy(jobFor(id,t)),copy(job),'the same question');assert.equal([state.coins,state.xp,state.street.served].join(),wealth)}
  assert.equal([...seen].sort().join(),'clock,habits,likes,status,traits');
  // Closing the page leaves the player with the critter. Once the visitor has been helped there is nothing to go back to.
  let t=resident('Snail');t.pet.name='Fern';quiet();visitCounter();Object.assign(shopData(),{turn:0,served:0,next:0,regulars:[0,0,0,0,0,0]});meetCustomer();draw();hits.findLast(h=>h.label==='Find a clue').fn();dismiss();assert.equal(scene,'home');assert.equal(panel,'');visitResult=null;
  // A visitor met on the shop floor is still there, in the same room, whichever way the player comes back.
  for(let seat of [{},{answered:1}]){openFloor();dismiss();meetCustomer();let room=roomID;draw();let people=folk;hits.findLast(h=>h.label==='Find a clue').fn();assert.equal(scene,'home');goBack();assert.equal(panel,'visitor');assert.equal(scene,'floor');assert.equal(roomID,room);assert.equal(folk,people);assert.equal(cameFrom,null);
   if(seat.answered){tap(jobFor(0,tank()).answer);assert.equal(shopData().served,1);assert.equal(scene,'floor');dismiss();assert.equal(scene,'floor')}else{draw();hits.findLast(h=>h.label==='Find a clue').fn();dismiss();assert.equal(scene,'home');assert.equal(cameFrom.room,room);backToFloor();assert.equal(scene,'floor')}}visitResult=null}
 // ---- An empty tank while a trap is out. It never sends the player to a trap that has nothing to show, and it points to other things to do.
 {let home=resident('Snail');home.pet.name='Fern';state.menus={open:Object.keys(menuInfo),fresh:[],news:[],at:clock};let t=newTank(clock);t.bag=newSupplies(t.bag);t.bag.soil=t.bag.sand=0;state.tanks.push(t);state.slots=2;state.current=1;state.guide=true;quiet();state.current=1;
  Object.assign(wildStock(),{trips:4,set:{kind:'Frog',spot:0,bait:0,trap:0,start:clock-600000,due:clock+3600000}});state.wild.set.critter=rollCritter('Frog');
  let lines=(n=24)=>{let k=T,o=[];for(let i=0;i<n;i++){T=i*10+1;o.push(guideStep(t,stats(t)))}T=k;return o},all=lines(),text=[...new Set(all.map(a=>a[0]))];
  assert(!text.some(s=>/check on it|take a look/.test(s)),'no loop to an empty trap');assert(all.every(a=>a[1]!==openForest));assert(all.some(a=>a[0].startsWith('Your trap keeps working')&&a[1]===null));assert(all.some(a=>a[0]==='Fern is at home in Bay 1. Tap here to visit while you wait.'));
  for(let a of all)assert.equal(!!a[1],a[0].includes('Tap here'),a[0]);for(let s of text)assert(wrap(s,127).length<=4,s);
  let buyMark=()=>{let n=0,o=oval;oval=(...a)=>{if(a[4]==='r'&&a[1]===H-37)n++;return o(...a)};drawLesson(t);oval=o;return n};
  T=1;every(layout);quiet();state.current=1;draw();assert.equal(panel,'');assert(!hits.some(h=>h.label==='Hint'),'nothing to open, nothing to tap');assert.equal(buyMark(),0,'no nudge to shop yet');quiet();state.current=1;T=11;draw();assert(hits.some(h=>h.label==='Hint'),panel+' '+scene+' '+guideStep(t,stats(t))[0]);
  let visit=all.find(a=>a[0].startsWith('Fern is'));visit[1]();assert.equal(state.current,0);assert.equal(scene,'home');quiet();state.current=1;
  // Once it is ready the message does lead there, and so does the very first trap, which only takes seconds.
  state.wild.set.quick=true;assert(lines().every(a=>a[1]===openForest&&a[0].includes('watch it')));delete state.wild.set.quick;state.wild.set.ready=true;assert(lines().every(a=>a[1]===openForest&&a[0].startsWith('Something is in your trap!')));assert(navCalls().has('Map'),'a red ! on Map');
  state.wild.set=null;assert.equal(buyMark(),1);T=0}
 // ---- Everyone in the shop has a jaw that narrows to a rounded chin and never spreads out again, and nothing hangs below it.
 for(let {id} of looks){let r=sprites[id+'Head'],ends=[28,29,30].map(j=>r[j].search(/k(?=[126])/)),chin=r[31];if(!['idris','noah','ellis'].includes(id)){assert(/k{10}/.test(chin),id+' has a chin');for(let j of [32,33])assert(!/[12]/.test(r[j])&&!/k/.test(r[j].slice(14,24)),id+' has nothing under the chin')}assert(ends.length)}
 // ---- Each forearm at the counter is the colour of the sleeve it grows from, for both shopkeepers.
 for(let man of [false,true]){let id=man?'keeperManArm':'keeperArm',body=sprites[(man?'bigKeeperMan':'bigMabel')+'Body'];assert.equal(sprites[id].length,16);assert(sprites[id].every(q=>q.length===26&&/^[.kwDpe12345]+$/.test(q)));
 // The outside of the arm leans out to the elbow a step at a time, and never jumps.
 {let edge=sprites[id].slice(0,11).map(q=>q.indexOf('k'));for(let i=1;i<11;i++)assert([0,1].includes(edge[i-1]-edge[i]),id+' elbow '+i);assert(edge[0]>edge[10]);assert.equal(body[15].indexOf('k')-3,edge[0],'starts on the shoulder')};assert(body[18].includes(sleeveInk[2].repeat(3)));assert(body[18].includes(farSleeve[2].repeat(4)));{let was=rect,got=new Set;rect=(x,y,w,h,c)=>{for(let i=0;i<w;i++)got.add(x+i+','+y)};keeperArms(X,60,man,false);rect=was;
 // The sleeve is solid where it crosses the edge of the worktop, on both sides, so that edge cannot show through it.
 for(let y of [124,125,126])for(let d of [8,11,45,47])assert(got.has(X-28+d+','+y),'the worktop shows through a sleeve')}keeperArms(X,60,man,true)}
 // ---- The marks for how far along a new tank is keep clear of the XP bar at every size.
 {let t=resident('Snail');t.pet=null;t.step=2;state.guide=true;quiet();for(let bar of [0,1]){state.intro??={};if(bar)state.intro.xp=clock;else delete state.intro.xp;every(()=>{let marks=[],o=rect;rect=(...a)=>{if(a[4]==='j'||a[4]==='p')marks.push(a);return o(...a)};drawLesson(t);rect=o;assert.equal(marks.length,8);for(let [x,y,w,h] of marks){assert(x>=X-90&&x+w<X-45);assert(y>=Y+(bar?86:78)+2,'below the bar');assert(y+h<H-46,'inside the box')}})}}
 // ---- The counter says when somebody is coming, and a shut drawer wears a padlock.
 {let t=resident('Snail');t.pet.name='Fern';quiet();scene='room';shopData().next=clock+9*6e4;assert(sees('Quiet for now'));every(layout);shopData().served=6;assert(sees('Quiet for now'));shopData().served=0;shopData().next=0;draw();assert(!sees('Quiet for now'));
  let locks=0,print1=spr;spr=(k,...a)=>{if(k==='lock')locks++;return print1(k,...a)};state.menus={open:Object.keys(menuInfo).filter(k=>k!=='Decor'),fresh:[],news:[],at:clock};draw();let shut=locks;locks=0;state.menus.open.push('Decor');draw();assert.equal(shut-locks,1,'One padlock on the Decor drawer');spr=print1}
 // ---- Messages that open by themselves keep a minute apart, whatever the clock does.
 {let t=resident('Snail');t.pet.name='Fern';state.log.Snail.first=clock-2*DAY;state.backupAt=state.backupAsked=0;lull=0;assert(backupDue());panel='away';dismiss();assert(!backupDue()&&!calm());clock+=59000;assert(!calm());clock+=1000;assert(calm()&&backupDue());
  lull=clock+60000;clock-=2*DAY;assert(calm(),'A clock put back never holds a message for days');clock+=2*DAY;
  state.menus={open:['Shop'],fresh:[],news:['Shop'],at:clock};panel='';scene='home';lull=clock+60000;draw();assert.notEqual(panel,'menunews');clock+=60000;draw();assert.equal(panel,'menunews');dismiss();assert(!calm()&&!backupDue(),'The backup waits its turn');ok()}
 console.log('Phase 63.1 new player check: passed')
}
