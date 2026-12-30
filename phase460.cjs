// Run with node phase460.cjs. Water tanks and the three river fish: buying, draining, placing, clean water, filters, catching, care, cards, Moonlit looks, saves and every screen size, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,Image:class{},requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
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
 function caughtOne(kind,o={}){let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);discoverKind(p,clock);entry(p);return p}
 const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
 const ok=()=>assert(valid(copy(state)),'state is valid');
 function resident(kind,o={}){let t=fresh(),p=caughtOne(kind,{name:'Fern',...o});state.wild.carrier=[];t.pet=p;if(isFish(kind)){t.water=1;if(isSea(kind))t.salt=true}t.step=8;delete p.held;p.feeds=1;p.born=clock-6*DAY;routine(t,p);initLife(p);state.ribbons=[];return t}
 const every=f=>{for(let [w,h] of [[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]]){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const log=kind=>(state.log??={})[kind]??={first:clock-60*DAY,traits:[],seen:[],stages:[],pics:[],relics:[],awards:[]};
 // Lets grown critters go on the given days before noon, through the reserve's own rules for keepsakes.
 function gone(kind,...days){let r=state.reserve??=newReserve(noon-60*DAY);for(let d of days){log(baseOf(kind)).relics.push({name:'Fern',at:clock-d*DAY,gift:'Lily pad',...(breedOf(kind)&&{breed:breedOf(kind)})});r.homes[kind]=(r.homes[kind]||0)+1}}
 const near=(a,b,e=.01)=>assert(Math.abs(a-b)<e,a+' is not '+b);

 const fish=[...fishKinds],home={Stickleback:t=>{build(t,'sand',40,41,42);build(t,'pondweed',40,45);build(t,'crowfoot',50)},Minnow:t=>{build(t,'gravel',40,41,42,43,44,45);build(t,'crowfoot',40);build(t,'pondweed',46)},Bullhead:t=>{build(t,'gravel',40,41,42,43,44,45);build(t,'riverstones',40,50)},Perch:t=>{build(t,'gravel',40,41,42,43);build(t,'driftwood',43);build(t,'pondweed',41,46);build(t,'crowfoot',50)},'Crucian carp':t=>{build(t,'sand',40,41,42,43,44);build(t,'pondweed',41,46,52);build(t,'duckweed',3)},'Arctic char':t=>{build(t,'gravel',40,41,42,43,44,45,47,51);build(t,'cobbles',42,50);build(t,'crowfoot',46);t.cool={lv:3}},Eel:t=>{build(t,'sand',40,41,42,43,44);build(t,'riverstones',42,50);build(t,'driftwood',46)},'Shore crab':t=>{build(t,'sand',40,41,42,43,44,45);build(t,'wrack',41);build(t,'sealettuce',46)},'Beadlet anemone':t=>{build(t,'rock',42,50,52);build(t,'mussels',43)},Shanny:t=>{build(t,'seashelf',42,50);build(t,'wrack',46);build(t,'barnacles',43)},Starfish:t=>{build(t,'sand',40,41,42,43,44);build(t,'mussels',41,50);build(t,'rock',46);build(t,'coralweed',44)},Lumpsucker:t=>{build(t,'rock',42,50,52);build(t,'kelp',43,46);build(t,'dulse',45);build(t,'mussels',48)},Seahorse:t=>{build(t,'rope',42);build(t,'wrack',43,46);build(t,'dulse',50);build(t,'coralweed',45);build(t,'kelp',52)}};
 const river=(kind,o)=>{let t=resident(kind,o);state.coins=900;home[kind](t);state.barrel=5;t.pet.name='Fern';t.last=clock;return t};
 // ---- Buying, draining and what may change.
 {let t=fresh();build(t,'soil',26);build(t,'log',30);let own=[left(t,'soil'),left(t,'log')];state.coins=WATERTANK-1;assert(!fillTank(t));assert.equal(t.water,undefined);assert(toast.includes('Need 1 more'));
 state.coins=200;assert(fillTank(t));assert.equal(state.coins,200-WATERTANK);assert.equal(t.water,1);assert(t.cells.every(a=>!a.o&&!a.g));assert(left(t,'log')===own[1]+1&&left(t,'soil')>own[0]-6);ok();
 assert(fillTank(t),'Draining is free');assert.equal(t.water,0);assert.equal(state.coins,110);assert(fillTank(t));assert.equal(state.coins,110,'Nobody pays twice');ok();
 for(let [change,why] of [[t=>t.cells.length=120,'Large tanks'],[t=>t.pet=makePet(rollCritter('Snail'),clock),'Somebody'],[t=>t.egg={kind:'Snail',ms:0},'An egg']]){let u=fresh();while(u.cells.length<120&&why==='Large tanks')u.cells.push({});change(u);assert(waterBlock(u).startsWith(why),why);let c=state.coins;assert(!fillTank(u));assert.equal(state.coins,c)}
 console.log('Buying and draining passed')}
 // ---- Water things only go in water, on the bed or the surface, and land things only on land.
 {let t=fresh();for(let k of waterOnly)assert(canPlace(t,k,40),k);fillTank(t);t.bag.pondweed=t.bag.duckweed=t.bag.riverstones=t.bag.log=t.bag.water=t.bag.sand=9;
 assert(canPlace(t,'log',40)&&canPlace(t,'water',40)&&canPlace(t,'pondweed',20)&&canPlace(t,'duckweed',40));assert(!canPlace(t,'pondweed',40)&&!canPlace(t,'duckweed',2)&&!canPlace(t,'sand',63));assert(place(t,'sand',40,clock)&&place(t,'pondweed',40,clock)&&canPlace(t,'riverstones',40));ok();
 for(let k of materials){t.bag[k]=9;assert.equal(!canPlace(t,k,48)||!canPlace(t,k,5),aquatic.includes(k)&&!seaOnly.includes(k),k)}
 for(let x=X-79;x<X+80;x+=7)for(let y=Y-70;y<Y+59;y+=5){tool='pondweed';let i=tileAt(x,y);if(i>=0)assert(bedTile(i));tool='duckweed';i=tileAt(x,y);if(i>=0)assert(surfaceTile(i))}tool='';console.log('Placing passed')}
 // ---- Homes: only the right fish in the right water.
 // Each one has its own tastes, picked by the last four bits of its seed. A good home must suit them all.
 for(let k of fish)for(let seed=1;seed<=16;seed++){let t=river(k,{seed});assert(bayFit(t).native&&bayFit(t).thriving,k+' '+seed+' '+bayFit(t).score)}
 for(let k of fish){let t=river(k);assert(bayFit(t).native,k);assert(bayFit(t).thriving,k);assert(!eggFits(t,'Snail')&&!eggFits(t,'Frog'));t.water=0;assert(!homeFits(k,stats(t),t.pet));t.water=1;t.soiling=55;assert(!homeFits(k,stats(t),t.pet));assert(changeWater(t));assert.equal(t.soiling,15);assert(homeFits(k,stats(t),t.pet));ok();
 let land=resident('Snail');assert(!eggFits(land,k));assert(!canPair(land,makePet({...rollCritter(k),grown:true},clock)));layout()}
 // ---- Clean water: slow to cloud, never harmful, and a filter keeps up by itself.
 {let days=(t,n)=>{for(let i=0;i<n*24;i++){clock+=HR;t.pet.food=t.pet.drink=t.pet.fun=90;t.chores=[];advance(t,clock)}},t=river('Minnow');days(t,1);let one=t.soiling;assert(one>20&&one<50,'One day stays fair: '+one);days(t,2);assert(stats(t).clean<CLOUDY);let hp=t.pet.health;t.pet.health=80;days(t,3);assert(t.pet.health>=80,'Cloudy water never makes a fish ill: '+t.pet.health);
 t=river('Minnow');state.coins=FILTER-1;assert(!buyFilter(t));state.coins=FILTER;assert(buyFilter(t));assert.equal(state.coins,0);assert(!buyFilter(t));ok();days(t,5);assert(t.soiling<5,'The filter keeps up: '+t.soiling);
 t=river('Bullhead');t.soiling=50;state.barrel=0;t.bag.water=0;assert(!changeWater(t));state.barrel=3;assert(changeWater(t));assert.equal(state.barrel,2);t.soiling=2;assert(!changeWater(t));assert.equal(state.barrel,2);
 t=river('Stickleback');for(let i=0;i<48;i++){clock+=HR;t.pet.food=t.pet.fun=90;advance(t,clock)}assert(t.pet.drink>=90,'Fish are never thirsty: '+t.pet.drink);console.log('Clean water passed')}
 // ---- Catching. The fish trap only works in water, and the other traps never bring a fish.
 {fresh();state.known=kinds.slice(0,5);assert(!fishOpen());state.known=kinds.slice(0,6);assert(fishOpen());let w=wildStock();w.traps=[true,true,true,true];w.bait=[99,99,99];
 for(let s=0;s<sites.length;s++){assert(!dwellers(s,0).some(i=>isFish(kinds[i])));if(!fishPool(s).length)assert(!setTrap(s,FISHTRAP,0,clock,()=>.1),sites[s][0])}
 let got={};steady(()=>{for(let i=0;i<90;i++){w.set=null;w.carrier=[];w.bait=[9,9,9];assert(setTrap(2,FISHTRAP,i%3,clock));ok();clock=w.set.due;checkTrap(clock);if(w.set.kind)got[w.set.kind]=(got[w.set.kind]||0)+1;collectTrap()}});assert.deepEqual(keys(got).sort(),['Bullhead','Minnow','Stickleback']);
 function steady(f){let seed=7;Math.random=()=>(seed=(seed*16807)%2147483647)/2147483647;try{f()}finally{Math.random=dice}}console.log('Fish trap passed',JSON.stringify(got))}
 // ---- From the carrier to a new water tank, by tapping only.
 {let t=fresh(),p=caughtOne('Minnow',{name:'Dart'});state.known=kinds.slice(0,8);carryID=0;critterTab=1;show('critter');every(layout);tap('Make it a water tank');assert.equal(panel,'watertank');every(layout);tap('Fill with water');assert.equal(t.water,1);home.Minnow(t);clock+=1;openCritter(p,1);every(layout);tap('Move in');assert.equal(t.pet,p);ok();console.log('Moving in passed')}
 // ---- Food, sleep, games, work and pictures.
 for(let k of fish){let t=river(k),p=t.pet;clock=profileOf(k).nocturnal?noon+12*HR:noon;t.last=clock;assert(sprites[k+' eyes shut']);p.food=40;assert(giveMeal(t,'scraps',27),k+toast+JSON.stringify(mealRows(t))+sleepAt(p,clock));assert(p.food>40);
 for(let g of ['photo','search','feed']){t.snacks=9;startGame(g);for(let i=0;i<30;i++){T+=.3;draw()}if(game)leaveGame()}panel='';
 let hour=nextWork(p,clock);clock=hour+HR;t.last=hour-1;advance(t,clock);assert(t.totals?.tended>=1,k+' works');
 for(let i=0;i<200;i++){T+=1.3;let m=motion(t);assert(m.x>=X-86&&m.x<=X+86&&m.y>=Y-80&&m.y<=Y+66,[k,m.x-X,m.y-Y].join())}
 assert(cardIds.includes(k+':0')&&cardIds.includes(k+':3'));for(let e=0;e<4;e++){cardBook().got[k+':'+e]=clock;openCard(k+':'+e);every(layout)}
 detail=k;for(leafPage=0;leafPage<4;leafPage++){show('detail');every(layout);assert(sees(callKind(k)))}leafPage=0;for(factTab=0;factTab<3;factTab++){let f=factTab;openRed(k,'status');factTab=f;every(layout)}factTab=0;dismiss();ok()}
 // ---- Moonlit fish: their own colours, their place in the album, and a statue.
 {fresh();for(let k of fish){caughtOne(k,{moonlit:true});state.wild.carrier=[];state.log[k].moonlit=true}moonRewards();assert.equal(moonCount(),fish.length);assert(fish.every(k=>state.moon.news.includes(k)));openAlbum();every(layout);for(let k of fish)assert(has('Moonlit '+k));for(let k of fish){assert.equal(furOf({kind:k,coat:3,moonlit:true}),moonFur);openAlbum('',k);every(layout)}dismiss();ok()}
 // ---- Every screen for a fish, clear and cloudy, day and night.
 for(let k of fish){let t=river(k);state.known=kinds.slice();delete state.menus;for(let soil of [0,70])for(let at of [noon,noon+12*HR]){clock=at;t.last=at;t.soiling=soil;addJob(t,'Algae',20);every(()=>{for(let v of ['','care','feed','stats','fit','watercare','temp','pair','lamp','impact','critters','pet','clock','fishnews','map','outfit','odds','night']){panel=v;layout()}panel='';for(let v of ['bays','shop','room']){scene=v;layout()}scene='home'})}dismiss()}
 // ---- Older saves have no water, and broken ones are refused.
 {let t=river('Stickleback'),s=copy(state);assert(valid(s));state=restoreWorld(s);assert.equal(tank().water,1);for(let bad of [s=>s.tanks[0].water=2,s=>s.tanks[0].filter=1,s=>s.tanks[0].pet.kind='Snail',s=>s.tanks[0].cells=Array.from({length:120},()=>({}))]){let q=copy(state);bad(q);assert(!valid(q),bad.toString())}
 t=resident('Snail');s=copy(state);assert(!('water' in s.tanks[0]));assert(valid(s))}
 // ---- The news about fish shows once, among the other tips.
 {let t=resident('Snail');state.known=kinds.slice(0,6);state.guide=true;Object.assign(t.pet,{food:90,drink:90,fun:90});assert.equal(fishTip().length,1);openFishNews();every(layout);assert.equal(fishTip().length,0);tap('See the fish trap');assert.equal(panel,'outfit');dismiss();ok()}
 console.log('Phase 46 passed')
}
