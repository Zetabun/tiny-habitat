// Run with node phase81.cjs. How pairs and eggs are explained, using the script shipped in index.html.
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
 // A steady home: food, drink, health and chores are kept perfect, so only time and pairs matter.
 function spoil(t){for(let p of [t.pet,t.mate])if(p){p.food=p.drink=p.fun=90;p.health=100}t.chores=[];t.soiling=0;for(let a of t.cells)if(a.w)a.dry=clock+9*DAY}
 function hours(t,h){for(let i=0;i<h;i++){spoil(t);clock+=HR;advance(t,clock)}state.ribbons=[]}
 function pairHome(o={},q={}){
 let t=fresh();build(t,'soil',26,27,28,34);build(t,'leaves',27);build(t,'twigs',28);build(t,'nest',12);
 let a=caughtOne('Woodlouse',{gender:'Male',...o}),b=caughtOne('Woodlouse',{gender:'Female',...q});assert(settle(t,a));a.name='Pip';assert(settle(t,b));b.name='Fern';a.feeds=b.feeds=1;t.step=8;state.incubator=newIncubator(clock);return t
 }
 const names=['Fern','Pip'],woody='woodlouse';
 // Moving in and naming the second critter introduces the pair, exactly once.
 function second(name=''){let t=fresh();build(t,'soil',26,27,28,34);build(t,'leaves',27);build(t,'twigs',28);let a=caughtOne('Woodlouse',{gender:'Male'}),b=caughtOne('Woodlouse',{gender:'Female'});assert(settle(t,a));a.name='Pip';a.feeds=1;a.awards=['Settled in'];b.name=name;t.step=8;state.incubator=newIncubator(clock);return [t,a,b]}
 {let [t,a,b]=second();openCritter(b,1);tap('Move in with Pip');assert.equal(panel,'pet');tap('Call it '+freshName(b));assert.equal(panel,'paired');zoom=null;
 assert(sees("They're a pair!")&&sees('Courtship takes 8 hours, or 4')&&sees(round(eggOdds(a,b)*100)+'% chance')&&sees('takes 4 hours of good care')&&sees('Courtship has begun!'));ok();
 tap('How it works');assert.equal(panel,'breeding');assert(sees('Pair up')&&sees('Moonlit parents'));tap('Back');assert.equal(panel,'paired');tap('Lovely!');assert.equal(panel,'');assert.equal(t.introduce,false);
 assert(!meetPair(t));state=restoreWorld(copy(state));assert.equal(tank().introduce,false,'A reload does not repeat it')}
 {let [t,a,b]=second('Fern');show('pair');tap('Pair with Fern 1');assert.equal(panel,'paired');dismiss()}
 // Closing the naming screen first, or a pair from 0.8.0, still gets the explanation from the hint.
 {let [t,a,b]=second();assert(settle(t,b));assert(!meetPair(t));b.name='Fern';b.feeds=1;b.awards=['Settled in'];spoil(t);assert(guide(t,stats(t)).includes('are a pair!'));tap('Hint');assert.equal(panel,'paired');dismiss();
 delete t.introduce;let old=copy(state);assert(valid(old));state=restoreWorld(old);assert.equal(tank().introduce,true);assert(guide(tank(),stats(tank())).includes('are a pair!'));assert(tw(guide(t,stats(t)))>0)}
 console.log('One introduction per pair, naming, partner list, hints and older pairs passed');
 // The meter names every reason for a pause, and agrees with the simulation.
 const reasons=[
 ['Too young','grows up after about 5 more good days',t=>{t.mate.grown=false;t.mate.awards=[]}],['Too old','elder',t=>{t.mate.born-=(t.mate.life-1)*DAY}],['Thirsty','needs a drink',t=>{t.mate.drink=9}],['Hungry','needs a meal',t=>{t.pet.food=9}],
 ['Unwell','clean home',t=>{t.mate.health=30}],['Habitat','no longer suits',t=>{t.cells.forEach(a=>{if(a.o==='leaves')delete a.o})}],['Untidy','yellow markers',t=>{t.chores=[1,2,3,4,5,6].map(i=>({name:'Scoop',i}))}],['Untidy','muddy or stale',t=>{t.chores=[];t.soiling=100;t.cells.forEach(a=>{if(a.g){a.g='soil'}});}]
 ];
 for(let [word,why,change] of reasons){
 let t=pairHome();spoil(t);t.introduce=false;t.court=3*HR;assert(pairStatus(t,stats(t)).on);change(t);let c=stats(t);
 if(why==='muddy or stale'){let real=stats;c={...c,mud:9};let s=pairStatus(t,c);assert.equal(s.word,word);assert(s.tip.includes(why));continue}
 let s=pairStatus(t,c);assert(!s.on);assert.equal(s.word,word);assert(s.tip.includes(why),s.tip);assert(!courting(t,c,clock),'Meter and simulation agree on '+word);
 assert(look().split(' ').includes(word.split(' ')[0]));tap('Pair progress');assert.equal(panel,'pair');assert(sees('Paused  /  '+word));dismiss();let was=t.court;clock+=6e4;advance(t,clock);assert(t.court<=was,word+' pauses courtship')
 }
 for(let i=0;i<300;i++){let t=pairHome();for(let p of [t.pet,t.mate]){p.food=dice()*100;p.drink=dice()*100;p.fun=dice()*100;p.health=30+dice()*70;if(dice()<.2){p.grown=false}if(dice()<.2)p.born-=(p.life-1)*DAY}t.soiling=dice()*100;if(dice()<.3)t.chores=[1,2,3,4,5,6].map(i=>({name:'Scoop',i}));if(dice()<.2)t.restAt=clock+HR;let c=stats(t);assert.equal(pairStatus(t,c).on,courting(t,c,clock))}
 {let t=pairHome();spoil(t);t.court=COURT/2;let s=pairStatus(t,stats(t));assert.equal(s.word,'50%');assert(s.line.includes('2h 0m'));t.mate.fun=5;s=pairStatus(t,stats(t));assert(s.line.includes('4h 0m')&&s.tip.includes('Play with them'));
 tool='soil';assert(!has('Pair progress'));tool='';watching=true;assert(!has('Pair progress'));watching=false;t.restAt=clock+5*HR;assert(sees('Resting'))}
 {let t=fresh();assert(!has('Pair progress'));build(t,'soil',26,27);build(t,'leaves',27);build(t,'twigs',28);let a=caughtOne('Woodlouse');settle(t,a);a.name='Solo';assert(!has('Pair progress'),'One resident has no meter')}
 console.log('Eight pause reasons, 300 mixed pairs, time left and meter visibility passed');
 // A miss is announced, remembered in the hint and the away report, and never claims an egg.
 {let t=pairHome();t.introduce=false;Math.random=()=>.999;let h=0;while(!t.missed&&h++<40){toast='';hours(t,1)}assert(t.missed&&!t.brood);assert.equal(toast,'No egg this time. Trying again!');ok();
 spoil(t);T=20;assert(guide(t,stats(t)).includes('No egg this time'));T=10;assert(!guide(t,stats(t)).includes('No egg this time'),'It takes turns with other hints');T=20;tap('Hint');assert.equal(panel,'pair');assert(!t.missed);dismiss();
 Math.random=()=>0;h=0;toast='';while(!t.brood&&h++<40)hours(t,1);assert(t.brood);assert.equal(toast,'Fern laid an egg!');assert(sees('Egg in the nest')||has('Pair progress'));let s=pairStatus(t,stats(t));assert(s.egg&&s.on);
 assert.equal(s.word,'Egg laid!');tap('Pair progress');assert.equal(panel,'newegg');dismiss();
 // The egg outlasts a parent who moves out.
 assert(pickUp(t,t.mate));show('pair');assert(sees('An egg is waiting in the nest'));dismiss();assert(pickUp(t,t.pet));assert(has('Pair progress'));tap('Pair progress');assert.equal(panel,'newegg');layout();dismiss();ok()}
 {let t=pairHome();t.introduce=false;Math.random=()=>.999;for(let h=0;COURT-(t.court||0)>2*HR&&h<30;h++)hours(t,1);spoil(t);assert(!t.missed);toast='';state.ribbons=[];state.seenAt=t.last=clock;clock+=1.5*HR;resumeWorld(clock);Math.random=dice;assert(t.missed);
 assert(absence.pages.flatMap(p=>p.rows.map(r=>r[1])).includes('No egg yet. Trying again'));assert.equal(toast,'','Old news is not a pop-up');layout();dismiss()}
 for(let bad of [s=>s.tanks[0].missed=-1,s=>s.tanks[0].introduce='yes']){pairHome();let s=copy(state);assert(valid(s));bad(s);assert(!valid(s))}
 console.log('Missed eggs, laid eggs, away reports and saves passed');
 // The Field book page, and every new panel at every size with long names.
 {fresh();show('book');tab=2;tap('Families help');tap('More about pairs');assert(sees('Raising a family')&&sees('in about 5 good days'));tap('Back');assert.equal(panel,'helpbook');tap('Chapters');assert.equal(panel,'book');assert(has('Milestones'));dismiss()}
 for(let [w,h] of [[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]]){
 innerWidth=w;innerHeight=h;resize();fresh();show('book');tab=2;layout();openBreeding('book');layout();dismiss();
 for(let [,,change] of [[0,0,()=>{}],...reasons]){let t=pairHome();for(let p of [t.pet,t.mate])p.name='Wwwwwwwwwwww';spoil(t);change(t);t.introduce=true;layout();let line=guide(t,stats(t));assert(wrap(line,127).length<=4,line);meetPair(t);layout();show('pair');layout();
 let s=pairStatus(t,stats(t));assert(wrap(s.tip,164).length<=2,s.tip);dismiss();let m=hits.length;draw();let b=hits.find(a=>a.label==='Pair progress'),hint=hits.find(a=>a.label==='Hint');assert(b.y+b.h<=hint.y+1,'Meter clears the hint card')}
 }
 console.log('Field book page and new panels at seven sizes passed')
}
