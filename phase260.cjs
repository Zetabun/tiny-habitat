// Run with node phase260.cjs. Tank temperature: ranges, what warms a tank, heaters and coolers, what a wrong temperature does, older homes, the thermometer and its panel. Uses the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
introDue=()=>'';guestDue=()=>false; const copy=o=>JSON.parse(JSON.stringify(o)),noon=new Date(2026,11,26,12).getTime();
 let clock=noon,words=[],inside=false;Date.now=()=>clock;
 const open=modalBox,paint=draw,print=txt,dice=Math.random;
 modalBox=(...a)=>{inside=true;return open(...a)};draw=()=>{inside=false;paint();inside=false};
 txt=(s,x,...rest)=>{words.push(String(s));let w=tw(String(s))*(rest[3]||1),l=rest[2]==='left'?x:rest[2]==='right'?x-w:x-w/2;if(inside)assert(l>=X-92&&l+w<=X+92,panel+' text too wide: '+s);return print(s,x,...rest)};
 function fresh(tankToo=true){clock=noon;state=blank(noon);state.intro={xp:noon};state.muted=true;panel=tool='';scene='home';absence=game=zoom=reaction=null;watching=false;T=5;until=0;spotID=trapID=lureID=eggID=carryID=0;profileTab=0;trapDrop=-99;if(tankToo){startTank();tank().last=noon;state.coins=900;wildStock().trips=1}return tank()}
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
 // ---- Every species has a range on the scale, and its rule, its words and its likes agree with it.
 assert.deepEqual(keys(tempRange).sort(),kinds.slice().sort());
 for(let k of kinds){let [lo,hi]=tempRange[k],seen=[];assert(lo<hi&&lo>=(isFish(k)?4:10),k);
 for(let seed=0;seed<16;seed++){let q=preferences({kind:k,seed});assert(q.lo<=q.hi&&degrees(q.lo)>=lo&&degrees(q.hi)<=hi,k+' likes '+[degrees(q.lo),degrees(q.hi)]);seen.push(q.lo)}
 for(let d=6;d<=60;d+=2){let c={...stats(newTank(clock)),warm:(d-16)/2,deg:d};assert.equal(tempOff(k,c),d<lo?-1:d>hi?1:0);
 let row=eggNeeds(k,c).filter(a=>a[0]==='Warmth');assert(row.length<2);if(tempOff(k,c)){assert.equal(row.length,1,k);assert(!needMet(row[0]),k+' '+d);assert.equal(!!row[0][3],d>hi)}else if(row[0])assert(needMet(row[0]),k+' '+d);
 assert(eggNeeds(k,c).length<5,k+' needs fit on the screen')}
 let said=species[k][1].match(/(\d+)°C/);if(needsHeat(k))assert.equal(+said[1],lo,k);if(k==='Newt'||k==='Axolotl')assert.equal(+said[1],hi,k)}
 assert.equal(rangeText('Ember drake'),'36°C or more');assert.equal(rangeText('Snail'),'14-24°C');
 // ---- What adds up: the panel's list always equals the reading, whatever is in the tank.
 {let t=fresh();state.coins=9000;assert.equal(deg(t),20);let want=20,put=(k,at,d)=>{build(t,k,at);want+=d;assert.equal(deg(t),want,k);assert.equal(heatParts(t).reduce((n,a)=>n+a[1],0),want,k)};
 build(t,'sand',0,1,2);assert.equal(deg(t),20);put('sand',3,2);[['rock',10,2],['lamp',12,6],['slab',14,4],['cave',16,2],['pot',18,2],['cactus',20,2],['burrow',22,2],['tinsheet',28,2],['compostheap',30,2],['lantern',24,0],['log',26,0],['dunesun',34,6]].forEach(a=>put(...a));
 for(let k of ['heat','cool']){assert(buyClimate(t,k));for(let lv of [1,2,3,0]){setClimate(t,k,lv);assert.equal(deg(t),want+climateInfo[k][4]*2*lv);assert.equal(heatParts(t).reduce((n,a)=>n+a[1],0),deg(t));ok()}}
 for(let k of materials)if((furnishings[k]?.[2].warm||0)>0)assert(heatParts(t).some(a=>stock[k][0].includes(a[0])||a[0].includes(stock[k][0])),k+' is listed')}
 // ---- Heater and cooler: price, one at a time, moving, a sensible first setting, and water that dries at the new pace.
 {let t=home();state.coins=50;assert(!buyClimate(t,'heat'));assert(!t.heat);state.coins=300;let was=state.coins;assert(buyClimate(t,'heat'));assert.equal(was-state.coins,90);assert.equal(t.heat.lv,0,'A snail needs no heat');assert(!buyClimate(t,'heat'));assert(buyClimate(t,'cool'));assert.equal(was-state.coins,200);
 setClimate(t,'heat',2);setClimate(t,'cool',1);assert.equal(t.heat.lv,0,'Never both');assert.equal(deg(t),18);ok();
 let b=newTank(clock);state.slots=2;state.tanks.push(b);assert(moveClimate(t,b,'cool'));assert(!t.cool&&b.cool.lv===0&&deg(t)===20);assert(!moveClimate(t,b,'cool'));ok();
 let wet=t.cells.find(a=>a.w&&a.g==='soil');wet.dry=clock+10*HR;setClimate(t,'heat',3);assert(wet.dry<clock+10*HR,'Warm soil dries sooner');setClimate(t,'heat',0);assert(Math.abs(wet.dry-clock-10*HR)<5);
 for(let [k,item,lv] of [['Gecko','heat',2],['Axolotl','cool',1],['Ember drake','heat',0]]){let q=home(k);buyClimate(q,item);assert.equal(q[item].lv,lv,k)}}
 // ---- Too warm or too cold: comfort drops and growth and pairs pause, but health never falls. Putting it right brings everything back.
 {const run=(lv,k='heat')=>{let t=home();t.pet.health=80;t.pet.born=clock-5*DAY;t[k]={lv};let good=t.pet.good,healthy=t.pet.healthy||0;for(let i=0;i<10;i++){clock+=HR;t.pet.food=t.pet.drink=t.pet.fun=90;t.chores=[];t.soiling=0;advance(t,clock)}t.chores=[];t.soiling=0;return {t,good:t.pet.good-good,health:t.pet.health,healthy:(t.pet.healthy||0)-healthy,cosy:comfort(t),fit:bayFit(t)}};
 let fine=run(1),hot=run(2),cold=run(3,'cool');assert(fine.good>8&&fine.cosy===100,JSON.stringify([fine.good,fine.cosy,deg(fine.t)]));assert.equal(deg(cold.t),14);assert.equal(cold.cosy,100,'14 is still in range');
 assert.equal(hot.cosy,57);assert.equal(hot.good,0);assert.equal(hot.healthy,0);assert(hot.health>=80,'Nobody gets ill from heat');assert(!hot.fit.native&&hot.fit.hot);assert(hot.fit.rows[0].tip.includes('Turn the heater down'));assert.equal(bayAlert(hot.t)?.[1],'Too warm');setClimate(hot.t,'heat',0);assert.equal(comfort(hot.t),100);assert.equal(bayAlert(hot.t),undefined);
 let w=home('Hedgehog');w.cool={lv:3};let a=bayFit(w).rows[0].tip;assert(tempOff('Hedgehog',stats(w))<0);w.cool.lv=0;
 let t=home(),m=makePet({...rollCritter('Snail'),breed:0,moonlit:false,gender:t.pet.gender==='Male'?'Female':'Male'},clock-9*DAY);m.name='Bean';t.mate=m;for(let p of [t.pet,m]){p.grown=true;p.healthy=200;p.good=200;p.born=clock-9*DAY;p.health=90;p.food=p.drink=p.fun=90;p.aged=0}routine(t,m);initLife(m);
 assert(courting(t,stats(t),clock),pairStatus(t,stats(t)).word);t.heat={lv:3};let s=pairStatus(t,stats(t));assert.equal(s.word,'Too warm');assert(s.tip.includes('32°C'));t.pet.used=32;assert.equal(comfort(t),57,'Both of a pair count');m.used=32;assert(courting(t,stats(t),clock))}
 // ---- A critter moves in only when the temperature is right, and hints lead there.
 {for(let [k,lv,item] of [['Snail',3,'heat'],['Newt',2,'heat']]){let t=fresh();state.temps=2;t.heat={lv};let p=caughtOne(k);assert(!eggFits(t,k));assert(!settle(t,p));let row=eggNeeds(k,stats(t)).find(a=>a[0]==='Warmth');assert(row[3]);
 if(k==='Snail'){build(t,'soil',...[...Array(12).keys()]);build(t,'leaves',1,2);build(t,'water',3,4,5,6,1,2);let step=homeStep(t,stats(t),p,a=>()=>a);assert(step[0].includes('Turn the heater down'),step[0]);step[1]();assert.equal(panel,'climate');t.heat.lv=0;assert(eggFits(t,k));assert(settle(t,p))}}
 let t=fresh(),p=caughtOne('Gecko');build(t,'sand',...[...Array(8).keys()]);build(t,'branch',9);build(t,'burrow',10);assert.equal(deg(t),24);assert(homeStep(t,stats(t),p,a=>()=>a)[0].includes('28°C'));t.heat={lv:1};assert(eggFits(t,'Gecko'),'A heater will do instead of a lamp')}
 // ---- Homes from before this update stay right for everyone in them, and only for them.
 {let t=home();state.known=kinds.slice(0,8);build(t,'lamp',50);build(t,'rock',52,54);let m=copy(t.pet);assert.equal(deg(t),30);delete state.temps;state=restoreWorld(copy(state));t=tank();assert.equal(state.temps,1);assert.equal(t.pet.used,30);assert(homeFits('Snail',stats(t),t.pet));assert.equal(comfort(t),100);assert(!eggFits(t,'Snail'),'A new snail would mind');assert(bayFit(t).native);assert(preferences(t.pet).hi<=7);ok();
 build(t,'rock',56);assert(!homeFits('Snail',stats(t),t.pet),'Hotter still is too hot');state=restoreWorld(copy(state));assert.equal(tank().pet.used,30,'Only once');
 let s=blank(noon);assert.equal(s.temps,1);let u=home();delete state.temps;state=restoreWorld(copy(state));assert.equal(tank().pet.used,undefined,'In range, so nothing to remember')}
 // ---- The thermometer waits for the fourth species, or for somebody who needs it.
 {let t=home('Snail',3);state.temps=1;quiet();assert(!has('Thermometer. 20°C'));state.known.push(kinds[3]);assert(has('Thermometer. 20°C'));assert(sees('New'));shopData().regulars=[3,3,3,3,3,3];assert(say(t).some(s=>s.includes('thermometer on the tank')));delete state.menus;quiet();tap('Thermometer. 20°C');assert.equal(panel,'climate');assert.equal(state.temps,2);ok();dismiss();assert(!say(t).some(s=>s.includes('thermometer on the tank')));
 state.temps=1;state.known=['Snail'];t.heat={lv:3};assert(thermoOpen(t));t=fresh();state.known=['Newt'];assert(!thermoOpen(t));caughtOne('Newt');assert(thermoOpen(t));assert(has('Thermometer. 20°C'))}
 // ---- The hint leads to the thermometer.
 {let t=home();state.temps=2;t.heat={lv:3};let [line,go]=guideStep(t,stats(t));assert(line.includes('too warm at 32°C'),line);go();assert.equal(panel,'climate');dismiss();setClimate(t,'heat',0);assert(!guide(t,stats(t)).includes('too warm'))}
 // ---- Panel: every button, at seven sizes, for nobody, a snail, a crowded hot tank and a large one.
 every(()=>{for(let make of [()=>fresh(),()=>home(),()=>{let t=home('Ember drake');t.pet.name='Wwwwwwwwwwww';[['rock',50],['rock',51],['slab',52],['cave',53],['pot',54],['cactus',55],['lamp',56],['lamp',57],['burrow',58]].forEach(a=>build(t,...a));return t},()=>{let t=home();t.heat={lv:3};return t},()=>{let t=home('Gecko');t.pet.name='Wwwwwwwwwwww';return t}]){let t=make();state.coins=900;state.slots=3;state.temps=2;state.tanks.push({...newTank(clock),heat:{lv:1},cool:{lv:0}});quiet();layout();openTemp();layout();look();
 if(!t.heat)tap('Move Tank heater');tap('Tank heater +4°');layout();tap('Move Tank cooler');tap('Tank cooler -2°');layout();ok()}});
 {let t=home();state.temps=2;state.slots=2;openTemp();tap('Buy Tank heater');for(let lv of [1,2,3]){tap('Tank heater +'+lv*4+'°');assert.equal(t.heat.lv,lv)}assert(sees('too warm'));tap('Tank heater off');assert.equal(t.heat.lv,0);tap('Buy Tank cooler');tap('Tank cooler -4°');assert.equal(deg(t),16);ok();tap('Tank status');assert.equal(panel,'stats');assert(sees('16°C'));tap('Temperature');assert.equal(panel,'climate');dismiss();assert(sees('16°C'),'The strip shows it too');
 state.tanks.push(newTank(clock));state.current=1;openTemp();tap('Move Tank cooler');assert(state.tanks[1].cool&&!state.tanks[0].cool);ok()}
 // ---- Refunding a build keeps what is fitted to the tank.
 {let t=fresh();build(t,'soil',1);buyClimate(t,'heat');show('shop');draw();let b=hits.find(h=>h.label==='Refund build');b.fn();draw();hits.find(h=>/Yes|OK|Return|Confirm/i.test(h.label))?.fn();assert(tank().heat,'The heater stays')}
 // ---- Damaged saves.
 {let t=home();t.heat={lv:1};t.cool={lv:0};ok();for(let bad of [t=>t.heat.lv=4,t=>t.heat.lv=-1,t=>t.heat=1,t=>t.cool.lv=1,t=>t.cool={},t=>t.pet.used='x',t=>t.pet.used=1.5]){let s=copy(state);bad(s.tanks[0]);assert(!valid(s),bad.toString())}for(let v of [0,3,'1',true]){let s=copy(state);s.temps=v;assert(!valid(s))}let s=copy(state);delete s.temps;delete s.tanks[0].heat;delete s.tanks[0].cool;assert(valid(s))}
 assert.equal(VERSION,CHANGES[0][0]);
 console.log('Phase 26 temperature: passed')
}
