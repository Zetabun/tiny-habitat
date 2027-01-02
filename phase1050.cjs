// Phase 105: three ways to begin. The choice, each tutorial from hello to the second bay, what the shop sells, and that every start reaches everybody.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const nil=()=>{},g={fillRect:nil,save:nil,restore:nil,drawImage:nil,beginPath:nil,clip:nil,rect:nil},el={getContext:()=>g,style:{},append:nil,replaceChildren:nil,getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),setPointerCapture:nil,setAttribute:nil,toDataURL:()=>'data:image/png;base64,'+Buffer.from([137,80,78,71]).toString('base64'),click(){saved.push({name:el.download,file:made.at(-1)})}};
let saved=[],made=[],paints=0,phone={};
// Every frame that is read back is a little different, as a moving tank would be.
g.getImageData=(x,y,w,h)=>{let data=new Uint8ClampedArray(w*h*4).fill(255);paints++;for(let i=0;i<400;i++){let k=(i*37+paints*w*9)%(w*h)*4;data[k]=i%9*20;data[k+1]=paints*5;data[k+2]=40}return {data}};
vm.runInNewContext(src+'\n('+run+')()',{console,assert,saved,phone,Uint8Array,Uint16Array,Uint32Array,atob,navigator:phone,Image:class{},File:class{constructor(a,name,o){this.bytes=a[0];this.name=name;this.type=o.type}},URL:{createObjectURL:f=>(made.push(f),'blob:x'),revokeObjectURL:nil},window:{},innerWidth:320,innerHeight:568,requestAnimationFrame:nil,setTimeout:nil,clearTimeout:nil,document:{querySelector:()=>el,createElement:()=>el},localStorage:{getItem:()=>null,setItem:nil}});
function run(){
 const noon=new Date(2026,6,8,13).getTime();let clock=noon;Date.now=()=>clock;
 let words=[];const ot=txt;txt=(s,...a)=>{words.push(String(s));return ot(s,...a)};
 const look=()=>{words=[];until=0;state.ribbons=[];if(state.cards)state.cards.news=[];draw();return words.join(' ')},sees=s=>look().includes(s),tap=l=>{draw();let h=hits.findLast(h=>h.label===l);assert(h,l+' missing in '+(panel||scene)+': '+hits.map(h=>h.label));h.fn();draw()};
 const layout=()=>{look();for(let h of hits)if(h.w<W-4)assert(h.x>=-1&&h.x+h.w<=W+1&&h.y>=-1&&h.y+h.h<=H+1,[panel||scene,h.label,h.x,h.y,h.w,h.h,W,H].join())};
 const every=fn=>{for(let [w,h] of [[320,568],[360,640],[375,667],[390,844],[430,932],[768,1024],[1280,720]]){innerWidth=w;innerHeight=h;resize();fn()}innerWidth=390;innerHeight=844;resize()};
 const g0=el0(),has=l=>{draw();return hits.some(h=>h.label===l)},page0=()=>shelfPage(aisleItems(tab),8,storePage).items;
 function el0(){return document.querySelector().getContext()}
 const copy=o=>JSON.parse(JSON.stringify(o)),ok=()=>assert(valid(copy(state)),'state is valid'),quiet=()=>{panel=tool='';until=0;zoom=null;scene='home';state.ribbons=[];lull=clock+59000;if(state.moon)state.moon.news=[];if(state.cards)state.cards.news=[]};
 function home(k,name){let t=newTank(clock),p=makePet({...rollCritter(k),grown:true,seed:1,moonlit:false},clock-9*DAY);p.name=name;p.feeds=4;t.pet=p;t.ever=true;t.step=8;if(isFish(k)){t.water=1;if(isSea(k))t.salt=true}routine(t,p);initLife(p);for(let i=0;i<20;i++)t.cells[i]={g:'soil'};t.chores=[];return t}
 // One tank for each kind named, all looked after, with the sets already introduced.
 function shop(...list){clock=noon;state=blank(clock);state.muted=true;state.coins=300;state.keeper={name:'Robin',man:true};state.slots=6;state.known=['Snail','Frog','Hedgehog','Cricket','Gecko','Perch','Minnow','Toad','Newt'];state.temps=2;delete state.menus;state.wild={...wildStock(),trips:9};state.homes={news:[]};shopData().regulars=[1,1,1,0,0,0];shopData().next=clock+9e5;state.intro={toys:clock,snaps:clock,fair:clock,sets:clock,survey:clock};for(let [i,k] of list.entries())state.tanks.push(home(k,['Moss','Dot','Nutmeg','Pip','Bartholomew1'][i]));game=absence=practice=null;watching=false;T=5;coinSpot=null;sliding=null;quiet();return state.tanks[0]}
 const caughtOne=(kind,o={})=>{let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);entry(p);return p};
 const all=(t,f)=>t.cells.forEach(f),bare=()=>{shop();let t=newTank(clock);t.water=1;t.bag=newSupplies(t.bag);state.tanks=[t];state.current=0;return t},put=(t,k,...at)=>{for(let i of at){t.bag[k]=(t.bag[k]||0)+1;assert(place(t,k,i,clock),k+' at '+i)}};
 const drawn=f=>{let was=[];const os=spr;spr=(n,...a)=>{was.push([n,...a]);return os(n,...a)};try{f()}finally{spr=os}return was},names=f=>drawn(f).map(a=>a[0]);

 const starts=keys(firstStarts),flat=s=>s.replace(/\s+/g,' '),says=s=>flat(look()).includes(s);
 const begin=()=>{clock=noon;state=blank(clock);state.menus=newMenus();state.noBarrel=true;state.coins+=FIRSTBARREL;state.keeper={name:'Mabel',man:false};state.muted=true;scene='home';state.current=carryID=0;spotID=trapID=lureID=0;mapFish=false;mapSide=0;T=5;quiet()};
 const ready=()=>{clock+=10000;checkTrap(clock);assert(trapReady(),'Within ten seconds')};
 // Sets the first trap, and makes sure it holds the one asked for.
 const cast=()=>tap(trapID===FISHTRAP?'Cast':'Set trap'),haul=()=>{if(state.wild.set.trap!==FISHTRAP)return tap('Open the trap');tap('Reel it in');tap('Reel it in for me');for(let i=0;i<200&&panel==='reel';i++)reelTime(.05);assert.equal(panel,'catch')};
 const meet=(k,kind)=>{begin();startTrip(k);openForest();draw();cast();let z=state.wild.set;assert(firstStarts[k].finds.includes(z.kind));if(kind){z.kind=kind;z.critter={...rollCritter(kind),grown:true,aged:6,moonlit:false}}ready();openForest();haul();revealAt=T-9;draw();return carried()[0]};

 // ---- The question comes once, before the first trap, and can be answered again until the trap is out.
 begin();assert(says('I will lend you all you need'));tap('Find a critter');assert.equal(panel,'firststart');assert(says('You can meet all the others later'));every(layout);assert.deepEqual(hits.filter(h=>starts.some(k=>h.label===firstStarts[k].name)).length,3);
 assert.equal(state.start,undefined);tap('×');tap('Find a critter');assert.equal(panel,'firststart');
 for(let k of [...starts,...starts.slice().reverse()]){
 let q=firstStarts[k];openStart();tap(q.name);assert.equal(state.start,k);assert.equal(panel,'wild');ok();assert(says(q.go)&&has(q.look),k);
 assert.deepEqual([...state.wild.traps].map(Boolean),[0,1,2,...(k==='stream'?[3]:[])].map(i=>!i||i===q.trap),'Only what is lent for '+k);assert.equal(state.wild.bait[0],2);assert.equal(spotID,q.spot);assert.equal(state.coins,125);
 // One spot is open. The other two say when they will be.
 for(let i=0;i<3;i++)assert.equal(has(sites[i][0]),i===q.spot,k+' '+sites[i][0]);for(let i=0;i<3;i++)if(i!==q.spot){tap('Locked '+sites[i][0]);assert(says('Opens after your first catch'));every(layout)}
 tap(sites[q.spot][0]);every(layout);assert(has('Choose again'));
 // Closing the game here loses nothing, and the right trap is still in hand.
 state=restoreWorld(copy(state));spotID=trapID=lureID=0;mapFish=false;panel='';tap('Find a critter');assert.equal(panel,'firststart');assert.equal(state.start,k);dismiss();show('wild');draw();openForest();draw();assert.equal(panel,'forest');assert.equal(trapID,q.trap);assert(says(trapTypes[q.trap][0])&&says(sites[q.spot][0])&&says('First catch guaranteed'));every(layout)
 }
 for(let k of starts){begin();startTrip(k);tap(firstStarts[k].look);assert.equal(panel,'forest');assert(state.wild.set,'One tap sets it');assert(says(trapTypes[firstStarts[k].trap][0]+' at '+sites[firstStarts[k].spot][0]));every(layout);startTrip(k==='wood'?'stream':'wood');assert.equal(state.start,k,'Too late to change');openStart();assert.equal(panel,'wild');ok()}
 // A catch is always one of those who are easy to house, day or night.
 for(let k of starts)for(let h of [3,13,22]){let seen=new Set;for(let i=0;i<60;i++){begin();clock=new Date(2026,6,8,h).getTime();startTrip(k);openForest();assert(setTrap(spotID,trapID,lureID,clock));seen.add(state.wild.set.kind);assert(state.wild.set.critter.grown)}assert.deepEqual([...seen].sort(),firstStarts[k].finds.filter(a=>k!=='wood'||sites[0][3].includes(kinds.indexOf(a))).sort(),k)}
 // Older games never had the question, and a save cannot hold an answer nobody offers.
 {begin();assert(valid(copy(state)));assert.equal(startOf(),'wood');for(let bad of ['pond',5,{},[],'toString'])assert(!valid({...copy(state),start:bad}));startTrip();assert.equal(state.start,undefined);assert.equal(spotID,0);assert(!fishOpen());shop('Snail');openStart();assert.equal(panel,'wild','Never asked again')}
 console.log('The choice passed');

 // ---- Each tutorial, following nothing but the hints, for everybody who could come first.
 const spend={};let fed=null;let heard=[];const hint=()=>{let s=guide(tank(),stats(tank()));assert(wrap(s,127).length<=4,s);heard.push(s);return s};
 for(let k of starts)for(let kind of firstStarts[k].finds.filter(a=>k!=='wood'||a!=='Cricket'))for(let tries of [1,2]){
 heard=[];let p=meet(k,kind),wet=isFish(kind);assert.equal(p.kind,kind);assert(has('Set up its home'));every(layout);let coins=state.coins;
 if(tries===2){panel='';state=restoreWorld(copy(state));p=carried()[0];assert(says(wet?'already full of water':'Let\'s fill it with'));tap('Set up its home')}else tap('Set up its home');
 let t=tank();assert.equal(state.coins,coins,'The first tank is free');assert.equal(!!t.water,wet,kind);assert.equal(t.salt,undefined);assert.equal(panel,'barrel');assert.equal(says('Tap soil'),!wet,'A fish has no soil to water');every(layout);tap('Buy barrel');
 assert.equal(panel,'basics');every(layout);tap('Start building');let steps=0;
 while(!eggFits(t,kind)&&steps++<40){
 quiet();let s=hint(),item=nextSupply(t);assert(item,kind+': '+s);
 if(!left(t,item)){
 // The shop has it, marked, with everything else locked, and there are coins enough.
 openShop(item);assert.equal(panel,'shop');assert(forSale(item,t),kind+' needs '+item+', which is not sold');assert(wanted(t,p).includes(item));every(layout);tap('Buy & place');assert(left(t,item)>0,item+' was bought');assert.equal(tool,item)
 }
 let cells=[...t.cells.keys()],order=item==='water'?[...cells.filter(i=>t.cells[i].o==='leaves'&&!t.cells[i].w),...cells.filter(i=>t.cells[i].g==='soil'&&!t.cells[i].w)]:[...cells.filter(i=>['grass','flower','leaves'].includes(item)&&t.cells[i].g==='soil'),45,44,43,42,46,41,50,51,52,53,...cells],at=order.find(i=>!canPlace(t,item,i));
 assert(at>=0,'nowhere for '+item);assert(place(t,item,at,clock))
 }
 quiet();assert(eggFits(t,kind),kind+' has a home');assert(hint().includes('is ready for'));spend[k+' '+kind]=coins-state.coins;assert(state.coins>=20,kind+' leaves '+state.coins+' coins');
 openCritter(p,1);tap('Move in');assert.equal(t.pet,p);assert.equal(panel,'pet');p.name='Pip';quiet();assert(!homeless());ok();
 // A first meal, a first tidy, a look at the bays.
 assert(hint().includes('feed Pip its first meal'));show('care');every(layout);openFeed(t);assert.equal(tool,'food');serveAt(t);tick(clock);if(!p.feeds){clock+=3000;tick(clock)}assert.equal(p.feeds,1);quiet();clock+=60000;tick(clock);quiet();assert(t.chores.length,'A first job');hint();while(t.chores.length)clean(t,0,clock);assert.equal(t.step,7);quiet();assert(hint().includes('Tap Bays'));changeView('bays');assert.equal(t.step,8);assert.equal(panel,'next');every(layout);
 // The second trap goes back to the same place while somebody new lives there.
 tap('Set another trap');assert.equal(panel,'wild');assert.equal(spotID,k==='wood'?spotID:firstStarts[k].spot);assert.equal(mapFish,wet);every(layout);tap(wet?'Cast your rod here':'Set a trap here');assert.equal(trapID,k==='wood'?0:firstStarts[k].trap);every(layout);assert(soonTrip());
 assert(!heard.some(s=>wet?/soil|dish|dry tank|leaf litter|keep fish now/.test(s):/fish|Water tank/.test(s)),heard.join(' | '));ok()
 }
 console.log('Coins for a first home',JSON.stringify(spend));

 // ---- From one critter to all of them. Whoever can be met with the places open now is met, and that opens the next places. Every start gets there, in the same order.
 const needsSold=(k,t)=>{let c=stats(t);return eggNeeds(k,c).filter(a=>!a[3]).map(a=>needInfo[a[0]]?.[3]).filter(i=>i&&stock[i]&&!forSale(i,t))};
 const ways={};
 for(let k of starts)for(let kind of firstStarts[k].finds){
 begin();state.start=k;let w=wildStock();w.traps=[true,true,true,true];w.trips=3;state.known=[kind];state.slots=6;state.homes={news:[]};state.awards=['First week'];let order=[],rounds=0;
 while(rounds++<20){
 let open=areas.map((_,i)=>i).filter(i=>areaOpen(i));for(let i of open)if(!order.includes(i))order.push(i);
 let can=kinds.filter(a=>!met(a)&&!mythic(a)&&(tripMemo={},bestTrip(a)));if(!can.length)break;
 for(let a of can.slice(0,1)){
 // What its home needs is on the shelf by the time it can be caught.
 let t=newTank(clock);if(isFish(a)){t.water=1;if(isSea(a))t.salt=true}state.tanks=[t];state.current=0;assert.deepEqual([...needsSold(a,t)],[],k+': the shop has no '+needsSold(a,t)+' for a '+a+' with '+state.known.length+' species');
 // Nobody new with fewer species than an area asks for is left without a next step.
 state.known.push(a)}rounds=0
 }
 let left=kinds.filter(a=>!met(a)&&!mythic(a)&&!farHome(a));assert.deepEqual([...left],[],k+' never meets '+left);ways[k]=order.join();assert.equal(order.length,areas.length);assert(talesOpen())
 }
 assert.equal(new Set(Object.values(ways)).size,1,'Places open in the same order: '+JSON.stringify(ways));
 // And the other way about: with only who is worst placed to help, enough species are still within reach to open each next area.
 for(let k of starts){begin();startTrip(k);state.wild.trips=3;for(let i=1;i<areas.length;i++){state.wild={...wildStock(),traps:[true,true,true,true],trips:3};for(let a of areas)delete state.wild[a.key];state.known=[];state.far=0;let n=areas[i].need-1;state.known=Array(n).fill('Snail');let reach=kinds.filter(a=>!mythic(a)&&(tripMemo={},bestTrip(a)));if(k==='stream'||n>=FISHNEED)assert(fishOpen());assert(reach.length>=areas[i].need,k+' can find '+reach.length+' before '+areas[i].name)}}
 console.log('Every start reaches everybody passed');

 // ---- What the shop has on the first day of each kind of tank.
 for(let k of starts){begin();startTrip(k);state.wild.trips=2;state.known=['Snail'];let dry=newTank(clock),wet=newTank(clock);wet.water=1;state.tanks=[dry,wet];
 for(let a of ['Woodlouse','Snail','Cricket','Ladybird','Hedgehog'])assert.deepEqual([...needsSold(a,dry)],[],k+' '+a);
 if(k==='stream')for(let a of ['Stickleback','Minnow','Bullhead']){assert.deepEqual([...needsSold(a,wet)],[],a);wet.pet=makePet({...rollCritter(a),grown:true},clock);for(let q of bayFit(wet).likes)assert(!stock[q.item]||forSale(q.item,wet),a+' likes '+q.item);wet.pet=null}
 for(let t of [dry,wet]){state.current=state.tanks.indexOf(t);show('shop');for(tab=0;tab<4;tab++)every(layout);tab=0}}
 // Everybody else still waits for six species, and finds the same shelves as before.
 {begin();startTrip('meadow');state.known=['Cricket','Ladybird'];assert(!fishOpen());mapFish=true;spotID=2;state.wild.trips=2;show('wild');assert(says('Fish open at 6 species'));let t=newTank(clock);assert(!forSale('gravel',t));state.known=kinds.slice(0,6);assert(fishOpen())}

 // ---- Every visitor can be helped by a shop with only fish, or only what the meadow brings.
 // What this home still needs, then what its owner would like.
 const homeItem=(kind,t)=>eggNeeds(kind,stats(t)).filter(a=>!needMet(a)&&!a[3]).map(a=>needInfo[a[0]][3])[0]||bayFit(t).likes.find(a=>!a.done&&stock[a.item])?.item||(t.water?'pondweed':'moss');
 for(let [k,kind] of [['stream','Minnow'],['stream','Stickleback'],['meadow','Cricket'],['meadow','Ladybird'],['wood','Snail']]){
 begin();startTrip(k);state.known=[kind];let t=home(kind,'Pip');state.tanks=[t];state.coins=300;t.cells=t.cells.map(()=>({}));let wet=isFish(kind);if(!wet)put(t,'soil',33,34,35,36);Object.assign(t.pet,{food:90,drink:90,fun:90,health:100});
 state.street=null;let s=shopData();s.regulars=locals.map(()=>0);
 for(let id=0;id<locals.length;id++){
 browsingBay=bestBay(id);assert.equal(browsingBay,0);let job=jobFor(id,t);
 for(let g=0;!job.ok&&g<12;g++){let item={1:wet?'pondweed':'grass',4:wet?'pondweed':'twigs',5:wet?'':'dish',8:homeItem(kind,t)}[id];assert(item,id+' '+job.goal);assert(forSale(item,t),item);assert(buy(t,item));if(id!==4){let i=t.cells.findIndex((_,i)=>!canPlace(t,item,i));assert(place(t,item,i,clock));if(item==='dish'){t.bag.water=1;place(t,'water',i,clock)}}job=jobFor(id,t)}
 assert(job.ok,locals[id][0]+' asks a '+kind+' shop for: '+job.goal);if(wet)assert(!/twigs|dish/.test(job.goal),job.goal)
 }}
 // Ada buys weed from a water tank, and it leaves the shelf.
 {begin();startTrip('stream');state.known=['Minnow'];let t=home('Minnow','Pip');t.cells=t.cells.map(()=>({}));state.tanks=[t];t.bag.pondweed=2;let s=shopData();s.turn=locals.findIndex(a=>a[0]==='Ada');for(let g=0;g<40&&caller(clock)!==4;g++){s.turn++;s.next=0}if(caller(clock)===4){let c=state.coins;show('visitor');every(layout);serve(4,t,s.turn,'');assert.equal(t.bag.pondweed,1);assert(state.coins>c)}}
 console.log('Shop and visitors passed');

 // ---- Advice after the first home.
 // A second fish needs a second water tank, and the price says so. Somebody from the land costs what it always did.
 for(let [kind,cost] of [['Stickleback',BAY2+WATERTANK],['Snail',BAY2]]){begin();startTrip('stream');state.known=['Minnow',kind];let t=home('Minnow','Pip');state.tanks=[t];state.wild.trips=2;caughtOne(kind);state.coins=cost-1;assert(roomHint()[0].includes(cost+' coins'));carryID=0;openCritter(carried()[0],1);assert(says(cost+' coins'),look());every(layout);show('carrier');every(layout);state.coins=cost;assert(roomHint()[0].includes('You can afford'))}
 // The next trap goes back to the chosen place for the second and third species, and no longer.
 {begin();startTrip('stream');state.wild.trips=1;state.tanks=[home('Minnow','Pip')];state.known=['Minnow'];nextTrap();assert.equal(spotID,2);assert(fishTab());assert(soonTrip()&&setTrap(2,FISHTRAP,0,clock)&&state.wild.set.kind!=='Minnow');state.wild.set=null;
 state.known=['Minnow','Bullhead'];nextTrap();assert(fishTab());state.known=['Minnow','Stickleback'];nextTrap();assert(!fishTab());assert(!wetSpot(spotID));
 // Then it hears about life on land, until somebody from there has come.
 state.menus.open.push('Map');assert(landTip()[0][0].includes('on land'));landTip()[0][1]();assert.equal(spotID,0);assert.equal(trapID,0);assert.equal(panel,'wild');assert(has('Set a trap here'));tap('Set a trap here');assert(says('Willow basket'));
 state.known.push('Snail');assert.equal(landTip().length,0);state.start='meadow';state.wild.traps[1]=true;state.known=['Cricket','Hedgehog'];nextTrap();assert.equal(spotID,1);state.known=['Cricket','Ladybird'];assert.equal(leanTrip(),null);state.start='wood';state.known=['Snail'];assert.equal(leanTrip(),null);assert.equal(landTip().length,0)}
 // Nothing on the board or in the tips says a fish is thirsty for a dish, or that fish are still to come.
 for(let k of starts){begin();startTrip(k);let kind=firstStarts[k].finds.at(-1),t=home(kind,'Pip');state.tanks=[t];state.known=[kind];state.wild.trips=1;state.guide=true;t.cells=t.cells.map((a,i)=>i>40&&i<47?{g:isFish(kind)?'gravel':'soil'}:{});for(let b=0;b<90;b++){T=b*10+5;let s=guide(t,stats(t));assert(wrap(s,127).length<=4,s);if(k==='stream')assert(!/dish|keep fish now|leaf litter/.test(s),s);else assert(!/fish/.test(s),s)}T=5}
 console.log('Advice passed');

 // ---- Practice asks as well. The first tank is ready for a fish there too, for the usual price of a tank.
 for(let k of starts){begin();let real=state;beginPractice();assert(practice);draw();if(panel==='barrel')dismiss();openStart();tap(firstStarts[k].name);assert.equal(state.start,k);assert.equal(real.start,undefined);openForest();assert.equal(trapID,firstStarts[k].trap);cast();assert(firstStarts[k].finds.includes(state.wild.set.kind));ready();openForest();haul();revealAt=T-9;draw();dismiss();let c=state.coins;tap('Buy tank');assert.equal(state.coins,c-TANK);assert.equal(!!tank().water,k==='stream');endPractice();assert.equal(state,real)}
 // Starting over by refunding a build leaves the water in the tank.
 {meet('stream','Minnow');panel='';firstHome();let t=tank();dismiss();put(t,'gravel',45);assert.equal(t.water,1);assert(homeStep(t,stats(t),carried()[0],()=>()=>{}))}
 // A game that was closed with the trap in hand has still to make its first trip. One that has made it does not.
 {begin();startTrip('meadow');state=restoreWorld(copy(state));assert(firstTrip());state.wild.trips=1;state=restoreWorld(copy(state));assert(firstTrip(),'Put right if it was lost before');state.wild.trips=1;state.known=['Snail'];state=restoreWorld(copy(state));assert.equal(state.wild.trips,1)}
 console.log('Practice and returning passed');
}
