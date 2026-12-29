// Run with node phase9.cjs. Helpers and the incubator, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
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
 // A steady home: food, drink, health and chores are kept perfect, so only time and pairs matter.
 function spoil(t){for(let p of [t.pet,t.mate])if(p){p.food=p.drink=p.fun=90;p.health=100}t.chores=[];t.soiling=0;for(let a of t.cells)if(a.w)a.dry=clock+9*DAY}
 function hours(t,h){for(let i=0;i<h;i++){spoil(t);clock+=HR;advance(t,clock)}state.ribbons=[]}
 function pairHome(o={},q={}){
 let t=fresh();build(t,'soil',26,27,28,34);build(t,'leaves',27);build(t,'twigs',28);build(t,'nest',12);
 let a=caughtOne('Woodlouse',{gender:'Male',...o}),b=caughtOne('Woodlouse',{gender:'Female',...q});assert(settle(t,a));a.name='Pip';assert(settle(t,b));b.name='Fern';a.feeds=b.feeds=1;t.step=8;return t
 }
 const sizes=[[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]],spec=k=>helperInfo.find(q=>q[0]===k);
 function lay(t=tank()){t.brood={ms:0,at:clock,child:childOf(t.pet,t.mate)};state.incubator??=newIncubator(clock);state.incubator.last=clock;t.introduce=false}
 function cup(o={}){let t=pairHome();lay(t);assert(moveEgg(t));dismiss();let e=state.incubator.eggs[0];Object.assign(e,{dial:eggWarmth.Woodlouse,wet:MIST},o);e.child.folk=[10001,10002];return e} // Hatches into the carrier. Families are in phase320.
 const go=ms=>{clock+=ms;advanceIncubator(clock)};
 // ---- The nest is safe, and moving the egg is one tap.
 {let t=pairHome();lay(t);assert(guide(t,stats(t)).includes('Tap here to take it to the incubator'));tap('Hint');assert.equal(panel,'newegg');assert(sees('A new egg!')&&sees('Turn it three times'));tap('See the pair');assert.equal(panel,'pair');dismiss();
 let child=copy(t.brood.child);hours(t,40);assert(t.brood,'The nest never loses an egg');tap('Egg in the nest');tap('Take it to the incubator');assert.equal(panel,'incubator');assert(!t.brood);let e=state.incubator.eggs[0];assert.deepEqual(copy(e.child),child);assert.equal(e.ms,0);assert(sees('Paused'));ok();
 dismiss();spoil(t);assert(guide(t,stats(t)).includes('woodlouse egg is too hot'));tap('Hint');assert.equal(panel,'incubator');tap('Cool');assert(sees('Too dry'));tap('Mist');assert(sees('Hatches in 4h 0m'));T+=3;layout();
 lay(t);assert(!moveEgg(t),'One cup holds one egg');assert(t.brood);show('newegg');assert(has('The incubator is full'));tap('The incubator is full');assert.equal(panel,'incubator');
 state.coins=149;tap('Add cup 2');tap('Confirm');assert.equal(state.incubator.n,1);state.coins=460;tap('Add cup 3');assert.equal(state.incubator.n,1);tap('Add cup 2');tap('Cancel');assert.equal(panel,'incubator');assert.equal(state.coins,460);tap('Add cup 2');tap('Confirm');assert.equal(state.coins,310);assert.equal(state.incubator.n,2);
 assert.equal(cupID,1);tap('Bring egg from bay 1');assert(state.incubator.eggs[1]&&!t.brood);tap('Cup 1');assert.equal(cupID,0);tap('Add cup 3');tap('Confirm');assert.equal(state.coins,10);assert.equal(state.incubator.n,3);assert(!buyCup());tap('Cup 3');layout();assert(sees('Empty cup'));ok()}
 console.log('Eggs wait in the nest, move to the incubator and cups open in order');
 // ---- Every species names its warmth, and only the right one works.
 for(let k of kinds.filter(k=>!isLoner(k))){assert(eggWarmth[k]>=1&&eggWarmth[k]<=5,k);for(let d=1;d<=5;d++){let e=cup({dial:d});e.child.kind=k;let s=eggStatus(e);go(HR);assert.equal(e.ms,d===eggWarmth[k]?HR:0);assert.equal(s.on,d===eggWarmth[k]);if(!s.on){assert.equal(s.word,d<eggWarmth[k]?'Too cold':'Too hot');assert(s.tip.includes(warmths[eggWarmth[k]-1].toLowerCase()))}}}
 // ---- Mist, pauses and progress. One long gap equals many short ones.
 {let e=cup();go(10*HR);assert.equal(e.ms,MIST,'Growth stops when the mist runs out');assert.equal(e.wet,0);assert.equal(eggStatus(e).word,'Too dry');let ms=e.ms;go(9*DAY);assert.equal(e.ms,ms,'Nothing is ever lost');
 let f=cup();for(let i=0;i<600;i++)go(60000);assert.equal(f.ms,MIST);let back=clock;clock-=5*HR;advanceIncubator(clock);assert.equal(f.ms,MIST);clock=back}
 // ---- Turning is spaced out, limited to three and never needed.
 {let e=cup();openIncubator(0);turnEgg(e);assert.equal(e.turns,0,'Too early');go(HR);assert(eggStatus(e).turn);T=20;spoil(tank());dismiss();assert(guide(tank(),stats(tank())).includes('ready to be turned'));tap('Hint');tap('Turn');assert.equal(e.turns,1);turnEgg(e);assert.equal(e.turns,1);go(HR);turnEgg(e);go(HR-1);mistEgg(e);go(1);turnEgg(e);assert.equal(e.turns,3);turnEgg(e);assert.equal(e.turns,3);
 e.child.stats=[6,3,7,3,9];ok();T+=1;let was=e.child.stats;go(HR-1000);go(1000);assert.equal(panel,'catch','Watching the egg shows it hatch');let p=carried().at(-1);assert.deepEqual(copy(p.stats),[6,4,7,3,9]);assert.equal(p.lift,1);assert.deepEqual(copy(was),[6,3,7,3,9]);T+=3;assert(sees('Three gentle turns  /  Fertility +1'));layout();ok();
 let bond=p.bond;e=cup();e.child.stats=[6,3,7,3,9];go(MIST);mistEgg(e);dismiss();go(HR);let q=carried().at(-1);assert(q&&q!==p&&q.fresh);assert.deepEqual(copy(q.stats),[6,3,7,3,9]);assert(q.lift==null);assert.equal(bond-q.bond,9,'Care builds early trust');
 e=cup({turns:3});e.child.stats=[10,10,10,10,10];go(MIST);e.wet=MIST;go(HR);assert.deepEqual(copy(carried().at(-1).stats),[10,10,10,10,10])}
 // ---- Candling changes nothing.
 for(let f of [0,.2,.5,.9])for(let moonlit of [true,false]){let e=cup({ms:round(INCUBATE*f)});e.child.moonlit=moonlit;openIncubator(0);cardsAt=-9;draw();let was=JSON.stringify(state);tap('Candle');for(let i=0;i<8;i++){T+=.4;layout()}assert.equal(JSON.stringify(state),was)}
 // ---- A full carrier holds the finished egg.
 {let e=cup({ms:INCUBATE-1000});for(let i=0;i<CARRIER;i++)caughtOne('Frog');go(DAY);assert.equal(state.incubator.eggs[0],e);assert(eggStatus(e).full);spoil(tank());for(let p of carried())delete p.fresh;assert(guide(tank(),stats(tank())).includes('carrier is full'));tap('Hint');assert.equal(panel,'carrier');layout();setFree(carried()[0]);go(1000);assert(!state.incubator.eggs[0]);ok()}
 // ---- Eggs begun in a 0.8 nest keep their progress and the incubator arrives on loading.
 {let t=pairHome();t.brood={ms:BROOD/2,at:clock,child:childOf(t.pet,t.mate)};let old=copy(state);delete old.incubator;assert(valid(old));state=restoreWorld(old);assert(state.incubator);assert(moveEgg(tank()));assert.equal(state.incubator.eggs[0].ms,INCUBATE/2);assert.equal(state.incubator.eggs[0].turnMs,INCUBATE/2);ok();state=restoreWorld(copy(state));assert.equal(state.incubator.eggs[0].ms,INCUBATE/2)}
 // ---- Shelf, badge and away report.
 {let e=cup({wet:0});scene='bays';assert(sees('Incubator')&&sees('Dry'));tap('Incubator');assert.equal(panel,'incubator');dismiss();scene='home';e.wet=HR;state.ribbons=[];spoil(tank());state.seenAt=tank().last=state.incubator.last=clock;clock+=3*HR;resumeWorld(clock);let rows=absence.pages.flatMap(p=>p.rows.map(r=>r[1]));assert(rows.includes('An egg is too dry'),rows.join('|'));layout();dismiss();
 fresh();scene='bays';assert(!has('Incubator'));assert(has('Bait tank 1'))}
 console.log('Warmth, mist, turning, candling, hatching, older eggs and reports passed');
 // ---- Helpers: unlocks, prices, one per bay.
 function crewHome(...list){let t=pairHome();state.known=kinds.slice(0,6);state.awards.push('Growing up');state.coins=3000;for(let k of list)assert(buyHelper(t,spec(k)),k);t.introduce=false;t.tipDue=t.restAt=clock+99*DAY;for(let p of [t.pet,t.mate])p.awards=['Settled in','Growing up'];return t}
 {let t=pairHome();state.known=['Woodlouse','Snail'];state.coins=5000;show('helpers');for(let k of ['mist','crew','feed'])assert(!buyHelper(t,spec(k)));assert(!has('Hire Auto-mister')&&sees('Discover 3 species')&&sees('2/3'));layout();state.known.push('Frog');tap('Hire Auto-mister');assert.equal(state.coins,4750);assert(!buyHelper(t,spec('mist')));assert.equal(t.help.mist.level,5);
 state.known=kinds.slice(0,5);tap('Hire Clean-up crew');assert(!has('Hire Timed feeder'));state.awards.push('Growing up');state.coins=299;tap('Hire Timed feeder');assert(!t.help.feed);state.coins=300;tap('Hire Timed feeder');assert.equal(state.coins,0);assert.equal(t.help.feed.level,12);ok();dismiss();
 for(let l of ['Auto-mister','Timed feeder','Clean-up crew']){tap(l);assert.equal(panel,'helpers');dismiss()}tap('Care');tap('Helpers');assert.equal(panel,'helpers');dismiss();openShop('soil');tap('Helpers');assert.equal(panel,'helpers');dismiss();
 tool='soil';assert(!has('Auto-mister'));tool='';watching=true;assert(!has('Auto-mister'));watching=false}
 {let t=crewHome('mist');t.help.mist.level=2;state.slots=2;let u=newTank(clock);state.tanks.push(u);state.current=1;show('helpers');tap('Move Auto-mister');assert(!t.help.mist&&u.help.mist.level===2);assert.equal(state.coins,2750);ok();dismiss()}
 // ---- Mister: soil stays damp for as long as it has water, and nothing else is watered.
 const damp=t=>t.cells.filter(a=>a.g==='soil'&&a.w).length;
 function dry(mist){let t=fresh();state.known=kinds.slice(0,6);state.coins=3000;build(t,'soil',26,27,28,34,35,36);build(t,'water',26,27,28);build(t,'dish',50);build(t,'water',50);build(t,'pond',5);for(let i=0;i<6;i++)build(t,'water',5);if(mist)assert(buyHelper(t,spec('mist')));return t}
 {let t=dry(false);clock+=3*DAY;advance(t,clock);assert.equal(damp(t),0);
 t=dry(true);let k=t.help.mist,c=0;for(let d=1;d<=5;d++){clock+=DAY;advance(t,clock);assert.equal(damp(t),3,'day '+d)}assert.equal(k.n+k.level,5);assert(k.n>=4,'A settled tank may save one refill');assert(!t.cells[50].w,'Dishes are left to you');assert(!t.cells[5].w);clock+=2*DAY;advance(t,clock);assert.equal(damp(t),0);ok();
 t.chores=[];t.soiling=0;T=20;assert(guide(t,stats(t)).includes('out of water'));tap('Hint');state.barrel=2;t.bag.water=0;t.dew=0;tap('Fill Auto-mister');assert.equal(k.level,2);assert.equal(state.barrel,0);tap('Fill Auto-mister');assert.equal(k.level,2);t.bag.water=9;tap('Fill Auto-mister');assert.equal(k.level,5);assert.equal(t.bag.water,6);tap('Auto-mister on');dismiss();build(t,'water',26);clock+=3*DAY;advance(t,clock);assert.equal(damp(t),0,'Off means off');assert.equal(k.level,5);
 let a=dry(true),b=copy(a);clock+=4*DAY;let end=clock;advance(a,end);for(let q=b.last;q<end;q+=7*60000)advance(b,q);advance(b,end);assert.equal(damp(a),damp(b));assert.equal(a.help.mist.level,b.help.mist.level,'Away and at home agree')}
 // ---- Crew: droppings and mould only, one an hour, no coins or credit.
 {let t=crewHome('crew'),coins=state.coins;t.chores=[{name:'Scoop',i:1},{name:'Weed',i:30},{name:'Mould',i:27},{name:'Scoop',i:3}];t.cells[27].rot=30;t.soiling=40;let jobs=copy(state.dayBook||{});const h=()=>{for(let p of [t.pet,t.mate]){p.food=p.drink=p.fun=90;p.next=clock+9*DAY}clock+=HR;advance(t,clock)};
 h();assert.equal(t.chores.filter(j=>j.name==='Scoop').length,1);assert(t.chores.some(j=>j.name==='Mould'));h();assert(!t.chores.some(j=>j.name==='Mould'));assert(t.cells[27].rot<5);h();assert(!t.chores.some(j=>j.name==='Scoop'));assert(t.chores.some(j=>j.name==='Weed'));assert.equal(t.help.crew.n,3);assert.equal(state.coins,coins);assert.deepEqual(copy(state.dayBook||{}),jobs);ok();
 t.help.crew.on=false;t.chores=[{name:'Scoop',i:1}];h();h();assert.equal(t.chores.length,1)}
 // ---- Feeder: one portion feeds the bay when hunger is low. No trust, feeds or coins.
 {let t=crewHome('feed'),k=t.help.feed,[p,m]=[t.pet,t.mate];t.cells.forEach(a=>{if(a.o)a.yieldPct=0});let feeds=p.feeds,bond=p.bond,coins=state.coins;
 let day=()=>{for(let i=0;i<24;i++){for(let a of [p,m]){a.drink=a.fun=95}t.chores=[];t.cells.forEach(a=>a.yieldPct=0);clock+=HR;advance(t,clock);if(k.level)assert(min(p.food,m.food)>=5,'food '+p.food)}};day();let used=12-k.level;assert(used>=3&&used<=8,'portions a day '+used);assert.equal(k.n,used);assert.equal(p.feeds,feeds);assert.equal(p.bond,bond);assert.equal(state.coins,coins);day();day();day();assert.equal(k.level,0);assert(min(p.food,m.food)<20);ok();
 p.food=m.food=p.drink=m.drink=p.fun=m.fun=90;p.low=m.low=0;p.health=m.health=100;t.chores=[];T=20;assert(guide(t,stats(t)).includes('feeder is empty'),guide(t,stats(t)));tap('Hint');state.coins=5;tap('Fill Timed feeder');assert.equal(k.level,5);assert.equal(state.coins,0);tap('Fill Timed feeder');assert.equal(k.level,5);state.coins=50;tap('Fill Timed feeder');assert.equal(k.level,12);assert.equal(state.coins,43);dismiss()}
 // ---- With all three helpers and a pond of drinking water, a pair stays well for days and is reported on return.
 {let t=crewHome('mist','crew','feed');build(t,'dish',50);build(t,'water',50);spoil(t);state.ribbons=[];state.seenAt=t.last=clock;clock+=20*HR;resumeWorld(clock);let rows=absence.pages.flatMap(p=>p.rows.map(r=>r[1])).join('|');assert(/Meals served  ×\d/.test(rows)||/Meals found/.test(rows),rows);assert(rows.includes('Messes cleared  ×'),rows);layout();dismiss();ok();
 let c=copy(state);state=restoreWorld(copy(c));assert.deepEqual(copy(state.tanks[0].help),c.tanks[0].help)}
 console.log('Mister, crew and feeder rules, prices, moving, refills and reports passed');
 // ---- A refunded build keeps its helpers. Damaged saves are refused.
 {let t=fresh();state.known=kinds.slice(0,6);state.coins=900;build(t,'soil',26);buyHelper(t,spec('mist'));openShop('soil');tap('Refund build');tap('Confirm');assert(tank().help?.mist,'Helpers are never refunded away')}
 {cup();let t=tank();state.known=kinds.slice(0,6);state.coins=900;buyHelper(t,spec('mist'));let good=copy(state);assert(valid(copy(good)));
 for(let bad of [s=>s.incubator.n=4,s=>s.incubator.eggs=[],s=>s.incubator.eggs[1]=copy(s.incubator.eggs[0]),s=>s.incubator.eggs[0].dial=6,s=>s.incubator.eggs[0].ms=INCUBATE+1,s=>s.incubator.eggs[0].wet=-1,s=>s.incubator.eggs[0].turns=4,s=>s.incubator.eggs[0].turnMs=9e9,s=>s.incubator.eggs[0].child.kind='Dragon',s=>s.incubator.eggs[0]={},s=>s.incubator.last=null,s=>s.incubator='x',s=>s.tanks[0].help='x',s=>s.tanks[0].help.mist.level=6,s=>s.tanks[0].help.mist.on=1,s=>s.tanks[0].help.mist.work=2,s=>s.tanks[0].pet.lift=5]){let s=copy(good);bad(s);assert(!valid(s),bad.toString())}
 let old=copy(good);delete old.incubator;for(let q of old.tanks)delete q.help;assert(valid(old))}
 // ---- Every panel and control at seven sizes.
 for(let [w,h] of sizes){innerWidth=w;innerHeight=h;resize();
 let e=cup();for(let k of kinds.filter(k=>!isLoner(k)))for(let o of [{dial:1},{dial:5},{dial:eggWarmth[k],wet:0},{dial:eggWarmth[k],wet:MIST,ms:HR},{dial:eggWarmth[k],wet:HR,turnMs:0,ms:100},{ms:INCUBATE}]){Object.assign(e,{ms:0,turnMs:0,turns:0,wet:MIST},o);e.child.kind=k;show('incubator');layout();let s=eggStatus(e);assert(wrap(s.tip,166).length<=2,s.tip);dismiss();spoil(tank());for(T of [20,30]){let line=guide(tank(),stats(tank()));assert(wrap(line,127).length<=4,line)}}
 state.incubator.n=3;state.incubator.eggs=[e,copy(e),copy(e)];show('incubator');layout();show('carrier');layout();dismiss();state.slots=3;state.tanks.push(newTank(clock),newTank(clock));scene='bays';layout();scene='home';state.incubator.eggs=[null,null,null];for(let b of state.tanks)b.brood={ms:0,at:clock,child:copy(e.child)};show('incubator');layout();assert(has('Bring egg from bay 3'));show('newegg');layout();dismiss();
 let t=crewHome('mist','crew','feed');layout();show('helpers');layout();t.help.mist.level=t.help.feed.level=0;t.help.crew.n=99999;layout();dismiss();layout();show('care');layout();openShop('soil');layout();state.slots=2;state.tanks.push(newTank(clock));state.current=1;state.coins=99999;show('helpers');layout();dismiss()}
 console.log('Refunds, damaged saves and all new panels at seven sizes passed')
}
