// Run with node phase242.cjs. Breakfast left out for a sleeper, and all five stages of habitat work, using the script shipped in index.html.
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
 // ---- Left out while asleep, eaten on waking, once.
 for(let steps of [true,false]){let t=asleepFrog({food:20,drink:20,bond:4}),p=t.pet,feeds=p.feeds;assert(leaveBreakfast(t));ok();assert.equal(p.food,20,'Nothing is eaten yet');assert(toast.includes('9 am'));assert(!leaveBreakfast(t),'Only one');
 let to=nine(t);if(steps)run(t,to-60000);else{clock=to-60000;advance(t,clock)}assert(t.breakfast&&p.food===20);clock=to+20*60000;advance(t,clock);assert(!t.breakfast);assert(p.food>85&&p.drink>85,p.food);assert.equal(p.feeds,feeds+1);assert(p.bond>4);ok();
 let after=p.feeds;clock+=3*DAY;advance(t,clock);assert.equal(p.feeds,after,'Eaten once')}
 // Never for one that is awake, new, or about to leave. Those can be fed.
 {let t=asleepFrog();clock+=11*HR;assert(!leaveBreakfast(t));t=asleepFrog({feeds:0});assert(!leaveBreakfast(t));t=asleepFrog({low:WARN_HOURS,food:0});assert(!leaveBreakfast(t));care(t,'food',20);assert.equal(t.pet.food,100)}
 // ---- With breakfast waiting it rests as if fed. Without it, hunger stops the healing.
 {let night8=b=>{let t=asleepFrog({food:0,drink:0,health:62,healthy:10,low:20});if(b)assert(leaveBreakfast(t));run(t,clock+8*HR);return t};let a=night8(true),b=night8(false);assert(a.pet.health>95,a.pet.health);assert.equal(b.pet.health,62);assert.equal(a.pet.low,0);assert(b.pet.low>=28);
 let grew=t=>t.pet.healthy-10;if(comfort(a)>=40)assert(grew(a)>=grew(b));assert(!a.gone&&!b.gone)}
 // Nobody packs up with breakfast on the way, even after a very long time.
 {let t=asleepFrog({food:0,drink:0,low:LEAVE_HOURS-1});t.breakfast=clock;run(t,nine(t)+HR);assert(t.pet&&!t.gone);assert(t.pet.low<1)}
 // A pair shares it, and courts through the night.
 {let t=asleepFrog({food:10,drink:10,healthy:200,grown:true}),m=caughtOne('Frog',{name:'Moss',grown:true,gender:t.pet.gender==='Male'?'Female':'Male'});state.wild.carrier=[];delete m.held;Object.assign(m,{feeds:3,born:clock-6*DAY,food:10,drink:10,healthy:200});routine(t,m);initLife(m);t.mate=m;
 let fed=()=>pairNeeds(t,stats(t),clock).find(a=>a[1]==='Fed and watered')[0];assert(!fed());assert(leaveBreakfast(t));assert(fed());assert(!['Hungry','Thirsty'].includes(pairStatus(t,stats(t))?.word));run(t,nine(t)+HR/2);assert(m.food>80&&t.pet.food>80);assert.equal(m.feeds,4);ok()}
 // Night critters have theirs at 9 pm. The timed feeder saves its meals.
 {let t=resident('Snail');clock=noon;t.last=clock;Object.assign(t.pet,{name:'Sid',feeds:2,food:12,drink:12});t.help={feed:{on:true,level:5,n:0,work:0,at:0}};assert(leaveBreakfast(t));assert(toast.includes('9 pm'));run(t,clock+9.5*HR);assert(!t.breakfast&&t.pet.food>70);assert.equal(t.help.feed.level,5)}
 // An empty tank keeps nothing, and damaged saves are refused.
 {let t=asleepFrog();assert(leaveBreakfast(t));let s=copy(state);assert(valid(s));for(let bad of ['x',-1,1.5,{}]){let q=copy(s);q.tanks[0].breakfast=bad;assert(!valid(q),String(bad))}delete s.tanks[0].breakfast;assert(valid(s));t.pet=null;clock+=HR;advance(t,clock);assert(!t.breakfast)}
 // ---- Every way in.
 {let t=asleepFrog({food:20});show('care');assert(sees('Asleep until 9 am'));tap('Breakfast');assert(!t.breakfast&&panel==='feed');tap('Leave foraged scraps');assert(t.breakfast&&!panel);show('care');assert(sees('Breakfast is out for 9 am'));let at=t.breakfast;tap('Breakfast');assert.equal(t.breakfast,at);dismiss();draw();
 t=asleepFrog({food:20});show('back');assert(sees('Leave breakfast out'));tap('Leave breakfast');assert.equal(panel,'feed');tap('Leave foraged scraps');assert(t.breakfast&&!panel);show('back');assert(sees('Breakfast is out')&&!has('Leave breakfast'));dismiss();
 t=asleepFrog({food:20,drink:20});t.chores=[];let words=()=>{let a=[];for(T=0;T<200;T+=10)a.push(guide(t,stats(t)));T=5;return a.join(' ')};build(t,'pond',0);build(t,'water',0,0,0,0,0,0);build(t,'log',20);build(t,'soil',30,31,32,33);build(t,'water',30,31,32,33);t.chores=[];
 if(species.Frog[4](stats(t))){assert(words().includes('leave breakfast out'),words());leaveBreakfast(t);assert(!words().includes('leave breakfast out'))}}
 console.log('Breakfast, rest, pairs, night critters, the feeder and saves passed');
 // ---- Habitat work has five stages, and the graph and reserve still fit.
 {fresh();state.known=kinds.slice();state.coins=20000;let q=notices[0];state.reserve=newReserve(clock-40*DAY);state.reserve.pop.frog=q.need;state.reserve.homes.Frog=q.need;state.reserve.past.frog=[1,2,3].map(n=>clock-n*DAY).sort();assert(valid(copy(state)));let spent=0;
 for(let c of workCosts){assert(doWork(q));spent+=c;assert.equal(state.coins,20000-spent);ok()}assert.equal(workCosts.length,5);assert(!doWork(q));assert.equal(state.coins,20000-spent);
 let peak=populationAt(q,clock+900*DAY);assert(peak>190&&peak<=POP_TOP);assert(storyAt(q,clock+900*DAY)<6);let bad=copy(state);bad.reserve.work.frog.push(clock);assert(!valid(bad));openHistory(q);assert(has('Home complete!'));
 state.reserve.work.frog.length=3;assert(valid(copy(state)));openHistory(q);assert(sees('4/5'))}
 every(()=>{for(let b of [0,1]){let t=asleepFrog({food:20});if(b)leaveBreakfast(t);for(let p of ['care','back']){show(p);layout()}dismiss();draw()}
 fresh();state.known=kinds.slice();state.reserve=newReserve(clock-90*DAY);for(let q of notices){state.reserve.pop[q.id]=q.need;state.reserve.homes[q.kind]=9;state.reserve.past[q.id]=[...Array(9)].map((_,i)=>clock-(50-i)*DAY);state.reserve.work[q.id]=[5,4,3,2,1].map(d=>clock-d*DAY)}ok();for(let q of notices){openHistory(q);layout()}for(let p of ['reserve','trends']){show(p);layout()}dismiss()});
 console.log('Habitat work, graphs and every screen size passed')
}
