// Run with node phase340.cjs. Real meals: live bait, food from the tank, scraps, drinks, breakfast and treats, using the script shipped in index.html.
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
 // ---- Every species: food from its own tank is a full meal and takes one ripe item. Scraps are half a meal.
 for(let kind of kinds){let t=awake(kind),p=t.pet;for(let o of keys(diets[kind])){t=awake(kind);p=t.pet;grow(t,o);if(o==='pond')continue;let a=rows(t).tank;assert(a.ok,kind+' '+o);assert(tw(a.name)<=92&&tw(a.note)<=92,a.name+' / '+a.note);assert(giveMeal(t,'tank',27));assert.equal(p.food,100);assert.equal(t.cells[20].yieldPct,0);assert(!rows(t).tank.ok);assert.equal(p.feeds,4);p.food=40;assert(!giveMeal(t,'tank',27),'Used up');ok()}
  t=awake(kind);p=t.pet;let a=rows(t).tank;assert(!a.ok&&/^Try /.test(a.note),a.note);assert(stock[growsFood(kind,preferences(p).food)]);assert.equal(!!mealRows(t).find(q=>q.bait),baitKinds.some(b=>b.eats.includes(kind)));
  assert.equal(bestMeal(t),'scraps');assert(giveMeal(t,'scraps',27));assert.equal(p.food,SCRAP);assert.equal(bestMeal(t),'');p.food=0;assert(!giveMeal(t,'scraps',27));clock+=SCRAPWAIT-1000;assert(!rows(t).scraps.ok);clock+=1000;assert(rows(t).scraps.ok,'Two hours later');assert(giveMeal(t,'scraps'));ok()}
 // ---- Scraps always come round before anybody has starved, with no plants, bait, coins or water at all.
 {let t=awake('Frog'),p=t.pet;clock=new Date(2026,11,26,9,30).getTime();t.last=clock;state.coins=0;for(let i=0;i<5;i++){giveMeal(t,bestMeal(t));giveDrink(t);assert(p.food>=SCRAP&&p.drink>=SIP,p.food+' '+p.drink);let to=clock+2*HR;run(t,to);state.barrel=0;assert(p.food>0&&p.low<1,p.food)}assert(!leaving(p));
 clock-=30*DAY;assert(rows(t).scraps.ok||p.food>=SCRAP,'A clock moved back never locks scraps away')}
 // ---- Half a meal keeps a critter well for a day. Hunger still counts, and thirst still does harm.
 {let day=(food,drink,low=0)=>{let t=awake('Frog',{health:80,food:20,fun:100}),p=t.pet;p.low=low;clock=nine(t)+HR;t.last=clock;p.food=low?0:20;if(food)assert(giveMeal(t,food,27));for(let i=0;i<9;i++){p.drink=drink;p.fun=100;clock+=HR;advance(t,clock)}return p};let kept=day('scraps',100),none=day('',100),parched=day('scraps',0),late=day('',100,WARN_HOURS),dry=day('',0,WARN_HOURS);assert(kept.food<10);for(let p of [kept,none,parched])assert(p.health>=80,'One day never harms: '+p.health);for(let p of [late,dry])assert(p.health<65,'A second day does: '+p.health)}
 // ---- Live bait: one from the jar, only for those who eat it.
 for(let kind of kinds)baitKinds.forEach((b,k)=>{let t=awake(kind),p=t.pet;insectary().jar=[2,2,2];let id='bait'+k,eats=b.eats.includes(kind);assert.equal(!!rows(t)[id],eats);assert.equal(giveMeal(t,id,27),eats);assert.equal(state.insects.jar[k],eats?1:2);assert.equal(p.food,eats?100:40);if(eats)assert(p.events.some(e=>e.s?.includes('live '+b.adult.toLowerCase())),kind);ok()});
 {let t=awake('Frog');insectary().jar=[1,0,0];grow(t,'log');assert.equal(bestMeal(t),'tank','Food that grows back goes first');t.pet.food=99;assert(!giveMeal(t,'bait0'));assert.equal(state.insects.jar[0],1,'Nothing is wasted on a full critter');assert(toast.includes('full'))}
 console.log('Meals for all twenty species passed');
 // ---- Drinks: the dish, then the free barrel, then a jug, then a sip.
 {let t=awake('Frog'),p=t.pet;state.barrel=2;t.bag.water=1;t.cells[40]={o:'dish',w:1,dry:clock+DAY};assert.equal(drinkFrom(t),'dish');assert(giveDrink(t));assert.equal(p.drink,100);assert.deepEqual([state.barrel,t.bag.water,t.cells[40].w],[2,1,1],'A dish is free');
 assert(!giveDrink(t));assert(toast.includes('Not thirsty'));dry(t);
 for(let left of [[1,1],[0,1],[0,0]]){p.drink=20;assert.equal(drinkFrom(t),'pour');assert(giveDrink(t));assert.equal(p.drink,100);assert.deepEqual([state.barrel,t.bag.water],left)}
 p.drink=20;assert.equal(drinkFrom(t),'sip');assert(giveDrink(t));assert.equal(p.drink,SIP);assert(toast.includes('sip'));assert(!giveDrink(t));assert.equal(p.drink,SIP);assert(toast.includes('No water left'));ok();
 delete state.drunk;p.drink=20;assert.equal(drinkFrom(t),'first');assert(giveDrink(t));assert.equal(p.drink,100);assert.equal(state.barrel,0);p.drink=20;assert.equal(drinkFrom(t),'sip','Only the first is free');ok();
 t=awake('Scorpion');grow(t,'rock');t.cells[20].w=0;assert.equal(drinkFrom(t),'prey')}
 // ---- A pair shares one meal and one pour.
 {let t=awake('Frog'),m=partner(t);state.barrel=3;insectary().jar=[1,0,0];assert(giveMeal(t,'bait0',27));assert(t.pet.food===100&&m.food===100);assert.equal(state.insects.jar[0],0);assert(giveDrink(t));assert(t.pet.drink===100&&m.drink===100);assert.equal(state.barrel,2);
 t.pet.food=90;m.food=20;assert(giveMeal(t,'scraps',27));assert.equal(t.pet.food,90,'Scraps never make anyone hungrier');assert.equal(m.food,SCRAP);assert(t.pet.scrapAt&&m.scrapAt);swapPair(t);t.pet.food=t.mate.food=10;assert(!rows(t).scraps.ok);ok()}
 // ---- Breakfast costs the same, and fills them only as far as it should.
 {let t=asleepFrog({food:20,drink:20});state.drunk=true;state.barrel=1;t.bag.water=0;dry(t);insectary().jar=[1,0,0];assert(giveMeal(t,'bait0'));assert.deepEqual([state.insects.jar[0],state.barrel],[0,0]);assert.deepEqual(copy(t.plate),[100,100]);assert.equal(t.pet.food,20);assert(!giveMeal(t,'scraps'),'One breakfast');ok();run(t,nine(t)+60000);assert(!t.breakfast&&!t.plate);assert(t.pet.food>95&&t.pet.drink>95);assert.equal(t.pet.feeds,4);
 t=asleepFrog({food:20,drink:20});state.drunk=true;state.barrel=0;t.bag.water=0;dry(t);t.cells.forEach(a=>{delete a.o});assert(giveMeal(t,'scraps'));assert.deepEqual(copy(t.plate),[SCRAP,SIP]);run(t,nine(t)+60000);assert(near(t.pet.food,SCRAP,1)&&near(t.pet.drink,SIP,1),t.pet.food);
 t=asleepFrog({food:99,drink:20});state.drunk=true;state.barrel=1;t.bag.water=0;dry(t);let was=t.pet.feeds;show('feed');tap('Just leave water');assert.deepEqual(copy(t.plate),[0,100]);assert.equal(state.barrel,0);t.cells.forEach(a=>{delete a.o});run(t,nine(t)+60000);assert(t.pet.food>90&&t.pet.drink>95);assert.equal(t.pet.feeds,was,'Water is not a meal');
 t=asleepFrog({food:20,drink:20});leaveBreakfast(t);ok();run(t,nine(t)+60000);assert(t.pet.food>95&&t.pet.drink>95,'An older breakfast is still a full one')}
 // ---- Treats are a snack with a wait.
 {let t=awake('Snail'),p=t.pet;p.awards.push('Well fed');care(t,'treat');assert.equal(p.food,60);assert.equal(p.fun,100);care(t,'treat');assert.equal(p.food,60);assert(toast.includes('Another treat in'));show('care');assert(sees('Next treat in'));clock+=TREATWAIT;care(t,'treat');assert.equal(p.food,80);ok()}
 console.log('Drinks, pairs, breakfast and treats passed');
 // ---- By tapping. The first meal goes straight to the tank, and later ones show the choice.
 {let t=awake('Snail',{feeds:0});show('care');tap('Feed');assert.equal(tool,'food');assert(!panel);assert(sees('Welcome meal'));hits.find(h=>h.label==='Feed here').fn(X,Y);assert.equal(t.pet.feeds,1);assert.equal(t.pet.food,100);assert.equal(tool,'');
 t.pet.food=30;show('care');tap('Feed');assert.equal(panel,'feed');assert(sees('Live bait is not on its menu'));tap('Give foraged scraps');assert.equal(tool,'food');assert(!panel);assert(sees('Foraged scraps'));assert.equal(t.pet.food,30,'Nothing is used until it is put down');hits.find(h=>h.label==='Feed here').fn(X,Y);assert.equal(t.pet.food,SCRAP);
 t=awake('Frog');insectary().jar=[0,2,3];show('feed');assert(sees('None in the jar'));tap('Give live flies');hits.find(h=>h.label==='Feed here').fn(X,Y);assert.equal(state.insects.jar[2],2);assert.equal(t.pet.food,100);t.pet.food=40;show('feed');tap('Get worms');assert.equal(panel,'jars');dismiss();
 // A pick that is gone by the time it is served goes back to the choice.
 show('feed');tap('Give live flies');state.insects.jar=[0,0,0];hits.find(h=>h.label==='Feed here').fn(X,Y);assert.equal(t.pet.food,40);assert.equal(panel,'feed');dismiss();
 state.barrel=3;t.pet.drink=20;show('care');assert(sees('3 pours left'));tap('Drink');assert.equal(tool,'drink');assert(sees('Drink  ×3'));interact(t);assert.equal(t.pet.drink,100);assert.equal(state.barrel,2);show('care');tap('Drink');assert.equal(tool,'');dismiss()}
 // ---- Hints: a jug when the water runs out, and bait that is waiting.
 {let t=awake('Snail',{drink:10,food:80});let say=()=>{let a=[],k=T;for(T=0;T<300;T+=10)a.push(guide(t,stats(t)));T=k;return a.join(' ')};assert(say().includes('water has run out'));state.barrel=1;assert(!say().includes('water has run out'));state.barrel=0;state.coins=2;assert(!say().includes('water has run out'))}
 // ---- Damaged saves are refused.
 {let t=asleepFrog({food:20});giveMeal(t,'scraps');ok();for(let f of [q=>q.tanks[0].plate='x',q=>q.tanks[0].plate=[1],q=>q.tanks[0].plate=[101,0],q=>q.tanks[0].plate=[1.5,2],q=>q.drunk=1,q=>q.tanks[0].pet.scrapAt=-1,q=>q.tanks[0].pet.treatAt='x']){let q=copy(state);f(q);assert(!valid(q),String(f))}}
 // ---- Every screen size, full and empty, day and night. Words never run under a button.
 every(()=>{for(let kind of ['Frog','Snail','Hermit crab','Moss sprite'])for(let v of [0,1,2,3]){let t=awake(kind,{name:'Bartholomew1'.slice(0,12)});if(v===1)insectary().jar=[12,12,12];if(v===2){partner(t);t.pet.food=t.mate.food=99}if(v===3){clock=profileOf(kind).nocturnal?noon:night;t.last=clock;t.pet.scrapAt=clock-1000}t.pet.awards.push('Well fed');t.pet.treatAt=clock;for(let p of ['feed','care']){show(p);layout();if(p==='feed')for(let a of mealRows(t))assert(tw(a.name)<=92&&tw(a.note)<=92,a.name+' / '+a.note)}dismiss()}});
 console.log('Tapping, hints, saves and seven screen sizes passed')
}
