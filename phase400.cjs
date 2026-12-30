// Run with node phase400.cjs. The moonlight lamp: buying it, when it shines, what it must never change, hints and saves, using the script shipped in index.html.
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
 function caughtOne(kind,o={}){let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);discoverKind(p,clock);entry(p);return p}
 const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
 const ok=()=>assert(valid(copy(state)),'state is valid');
 function resident(kind,o={}){let t=fresh(),p=caughtOne(kind,{name:'Fern',...o});state.wild.carrier=[];t.pet=p;if(isFish(kind)){t.water=1;if(isSea(kind))t.salt=true}t.step=8;delete p.held;p.feeds=1;p.born=clock-6*DAY;routine(t,p);initLife(p);state.ribbons=[];return t}
 const every=f=>{for(let [w,h] of [[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]]){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const log=kind=>(state.log??={})[kind]??={first:clock-60*DAY,traits:[],seen:[],stages:[],pics:[],relics:[],awards:[]};
 // Lets grown critters go on the given days before noon, through the reserve's own rules for keepsakes.
 function gone(kind,...days){let r=state.reserve??=newReserve(noon-60*DAY);for(let d of days){log(baseOf(kind)).relics.push({name:'Fern',at:clock-d*DAY,gift:'Lily pad',...(breedOf(kind)&&{breed:breedOf(kind)})});r.homes[kind]=(r.homes[kind]||0)+1}}
 const near=(a,b,e=.01)=>assert(Math.abs(a-b)<e,a+' is not '+b);
 const fill=(t,k,n,from=0)=>{for(let i=from;i<from+n;i++){if(!left(t,k))assert(buy(t,k),k);assert(place(t,k,i,clock),k+' @ '+i)}},rich=()=>{let t=fresh();state.coins=9000;return t};
 const at=(h,m=0)=>new Date(2026,11,26,h,m).getTime(),glows=t=>{let n=0,was=lampGlow;lampGlow=(...a)=>{n++;return was(...a)};try{draw()}finally{lampGlow=was}return n};
 // ---- Bought once for each tank, from Tank status, and only with enough coins.
 {let t=resident('Hedgehog');delete state.menus;show('stats');every(layout);tap('Moonlight lamp');assert.equal(panel,'moonlamp');every(layout);assert(sees('It only helps you see'));
 state.coins=MOONLAMP-1;assert(sees('Need 1 more'));tap('Buy moonlight lamp');assert(!t.moonlamp);assert.equal(state.coins,MOONLAMP-1);until=0;
 state.coins=MOONLAMP+5;tap('Buy moonlight lamp');assert.deepEqual(copy(t.moonlamp),{on:true});assert.equal(state.coins,5);assert(!buyLamp(t),'Never charged twice');assert.equal(state.coins,5);every(layout);ok();
 tap('Lamp off');assert(!t.moonlamp.on);tap('Lamp on');assert(t.moonlamp.on);tap('Go back');assert.equal(panel,'stats');assert(sees('Moonlight lamp   On'));every(layout);dismiss();
 every(()=>{layout();assert(has('Moonlight lamp'),'The lamp itself can be tapped')});tap('Moonlight lamp');assert.equal(panel,'moonlamp');dismiss();
 assert(!hits.some(h=>h.label==='Buy moonlight lamp'));state.tanks.push(newTank(clock));assert(!state.tanks[1].moonlamp,'Another tank needs its own');state.tanks.pop();console.log('Buying passed')}
 // ---- It shines from 9 pm to 6 am, only when it is on, and only in its own tank.
 {let t=resident('Hedgehog');t.moonlamp={on:true};for(let [h,lit] of [[20.99,0],[21,1],[23,1],[3,1],[5.98,1],[6,0],[12,0]]){clock=at(floor(h),round(h%1*60));t.last=clock;assert.equal(lampLit(t),!!lit,h+'');assert.equal(glows(t)>0,!!lit,h+' drawn')}
 clock=at(23);t.last=clock;t.moonlamp.on=false;assert.equal(glows(t),0);delete t.moonlamp;assert.equal(glows(t),0);t.moonlamp={on:true};every(layout);watchMode(true);assert(glows(t)>0);every(layout);watchMode(false);for(let s of ['bays','floor','room']){scene=s;every(layout)}scene='home';t.mate=null;delete t.mate;tool='soil';every(layout);tool='';console.log('Light passed')}
 // ---- It changes nothing a critter can feel: the same readings, fit, mood, growth and sleep, hour by hour.
 {for(let kind of ['Firefly','Toad','Scorpion','Frog']){let out=[];for(let lamp of [false,true]){let t=resident(kind),p=t.pet;p.seed=5;p.trait=0;p.gender=0;p.stats=[5,5,5,5,5];p.look=[0,0,2,0];p.life=lifeSpan(kind,5);if(lamp)t.moonlamp={on:true};
 let seed=11;Math.random=()=>(seed=seed*16807%2147483647)/2147483647;routine(t,p);fill(t,'soil',12);let log=[];for(let i=0;i<30;i++){clock+=HR;advance(t,clock);let c=stats(t);log.push([c.light,c.warm,c.deg,c.moist,comfort?.(t,c)??0,bayFit(t,c)?.score,p.food,p.fun,p.energy,p.health,p.good,sleepAt(p,clock)])}Math.random=dice;out.push(JSON.stringify(log))}assert.equal(out[0],out[1],kind)}
 clock=noon;let p=rollCritter('Frog');assert(!('moonlamp' in p));console.log('No effect passed')}
 // ---- One gentle hint at night, gone for good once the lamp has been looked at.
 {let t=resident('Hedgehog');clock=at(23);t.last=clock;state.awards=['Settled in'];state.slots=2;let ready=settledIn();if(ready){assert(lampHint(t));clock=at(12);assert(!lampHint(t),'Not by day');clock=at(23);t.moonlamp={on:false};assert(!lampHint(t));delete t.moonlamp}
 let q=resident('Frog');clock=at(23);assert(!lampHint(q),'A sleeper needs no light');t=resident('Hedgehog');clock=at(23);openLamp();assert.equal(state.lampSeen,true);dismiss();assert(!lampHint(t));ok();assert(ready,'The hint can appear');console.log('Hint passed')}
 // ---- Saves: optional, checked, kept through a refund, a larger tank and a reload.
 {let t=resident('Hedgehog');ok();assert(!('moonlamp' in copy(t)));t.moonlamp={on:false};ok();for(let bad of [{},{on:1},{on:'yes'},true,'on',[]]){let s=copy(state);s.tanks[0].moonlamp=bad;assert(!valid(s),JSON.stringify(bad))}let s=copy(state);s.lampSeen='x';assert(!valid(s));
 state=restoreWorld(copy(state));assert.deepEqual(copy(tank().moonlamp),{on:false});state.rack={n:2};state.coins=9000;assert(enlarge(tank()));assert.deepEqual(copy(tank().moonlamp),{on:false});ok();clock=at(23);tank().last=clock;tank().moonlamp.on=true;every(layout);assert(glows(tank())>0,'It reaches a large tank');
 t=rich();t.moonlamp={on:true};build(t,'soil',3);let coins=state.coins;show('crate');tap('Refund build');draw();let yes=hits.find(h=>/^(Yes|Confirm)/.test(h.label))||hits.find(h=>h.label!=='×'&&!/no|keep|cancel/i.test(h.label));yes.fn();assert(!tank().cells[3].g,'Refunded');assert.deepEqual(copy(tank().moonlamp),{on:true},'A refund keeps the lamp');ok();console.log('Saves passed')}
 console.log('Phase 40 passed');
}
