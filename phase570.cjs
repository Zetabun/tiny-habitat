// Run with node phase570.cjs. Living terrariums: what tanks grow by themselves, ageing wood, tiny life, less care, and the picture album, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){},toDataURL:()=>"data:image/png;base64,AA"};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,Image:class{},requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
 const copy=o=>JSON.parse(JSON.stringify(o)),noon=new Date(2026,11,26,12).getTime();
 let clock=noon,words=[],inside=false;Date.now=()=>clock;
 const open=modalBox,paint=draw,print=txt;let luck=7;Math.random=()=>(luck=luck*16807%2147483647)/2147483647;const dice=Math.random;
 modalBox=(...a)=>{inside=true;return open(...a)};draw=()=>{inside=false;paint();inside=false};
 txt=(s,x,...rest)=>{words.push(String(s));let w=tw(String(s))*(rest[3]||1),l=rest[2]==='left'?x:rest[2]==='right'?x-w:x-w/2;if(inside)assert(l>=X-92&&l+w<=X+92,panel+' text too wide: '+s);return print(s,x,...rest)};
 function fresh(tankToo=true){clock=noon;state=blank(noon);state.muted=true;panel=tool='';scene='home';absence=game=zoom=reaction=null;watching=false;T=5;until=0;spotID=trapID=lureID=eggID=carryID=0;profileTab=0;trapDrop=-99;if(tankToo){startTank();tank().last=noon;state.coins=900;wildStock().trips=1}return tank()}
 function look(){words=[];draw();return words.join(' ')}
 const sees=s=>look().includes(s),has=l=>{draw();return hits.some(h=>h.label===l)};
 function tap(label){draw();let b=hits.find(h=>h.label===label);assert(b,label+' missing in '+panel+': '+hits.map(h=>h.label));b.fn();draw()}
 function layout(){draw();for(let b of hits)assert(b.x>=0&&b.y>=0&&b.x+b.w<=W&&b.y+b.h<=H,[innerWidth,innerHeight,scene,panel,b.label].join(' '))}
 function build(t,k,...at){for(let i of at){if(!left(t,k))assert(buy(t,k),k);assert(place(t,k,i,clock),k+' @ '+i)}}
 function caught(kind,o={}){let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);discoverKind(p,clock);entry(p);return p}
 const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
 const ok=()=>assert(valid(copy(state)),'state is valid');
 function resident(kind,o={}){let t=fresh(),p=caught(kind,{name:'Fern',...o});state.wild.carrier=[];t.pet=p;if(isFish(kind)){t.water=1;if(isSea(kind))t.salt=true}t.step=8;delete p.held;p.feeds=1;p.born=clock-6*DAY;routine(t,p);initLife(p);state.ribbons=[];return t}
 const every=f=>{for(let [w,h] of [[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]]){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const log=kind=>(state.log??={})[kind]??={first:clock-60*DAY,traits:[],seen:[],stages:[],pics:[],relics:[],awards:[]};
 // Lets grown critters go on the given days before noon, through the reserve's own rules for keepsakes.
 function gone(kind,...days){let r=state.reserve??=newReserve(noon-60*DAY);for(let d of days){log(baseOf(kind)).relics.push({name:'Fern',at:clock-d*DAY,gift:'Lily pad',...(breedOf(kind)&&{breed:breedOf(kind)})});r.homes[kind]=(r.homes[kind]||0)+1}}
 const near=(a,b,e=.01)=>assert(Math.abs(a-b)<e,a+' is not '+b);


 const days=(t,n)=>{for(let k=0;k<n*4;k++){clock+=6*HR;for(let q of t.cells){if(q.w)q.dry=clock+DAY;q.rot=q.scuff=0}for(let p of residents(t))p.food=p.drink=p.fun=p.health=100;t.chores=[];t.soiling=0;advance(t,clock)}state.ribbons=[]};
 const all=(n,k)=>[...Array(n).keys()].map(k||(i=>i));
 function garden(){let t=resident('Snail');state.coins=9e4;t.cells=all(64,()=>({}));build(t,'soil',...all(56,i=>i+8));build(t,'grass',18);build(t,'moss',36);build(t,'log',42);build(t,'rock',29);build(t,'leaves',50,51);for(let i of [10,20,34,52])t.cells[i].w=1;return t}
 function desert(){let t=resident('Sand lizard');state.coins=9e4;t.cells=all(64,()=>({}));build(t,'sand',...all(64));build(t,'rock',20);build(t,'driftwood',42);build(t,'cactus',30);return t}
 function pool(){let t=resident('Perch');state.coins=9e4;t.cells=all(64,()=>({}));build(t,'gravel',40,41,42);build(t,'pondweed',43,57);build(t,'driftwood',51);build(t,'rock',60);build(t,'duckweed',2);return t}

 // Cover starts beside what was planted, creeps out over days, and always leaves open ground.
 {let t=garden(),fit=JSON.stringify(stats(t)),turf=()=>t.cells.filter(a=>a.turf).length;days(t,1);let one=turf();assert(one<=8,'slow start '+one);days(t,20);
 let n=turf();assert(n>one&&n<=22,'spread '+n);assert(t.cells.every(a=>!a.turf||!a.o));assert(t.cells.some(a=>a.turf==='grass'&&covered(a)));ok();
 let now0=stats(t),was=JSON.parse(fit);for(let k of ['green','cover','grass','moss','warm','light','soil'])assert.equal(now0[k],was[k],k+' is unchanged by what grows itself');console.log('Spreading passed')}
 // It cannot be packed, sold or turned into coins, and building over it is always allowed.
 {let t=garden();days(t,16);let i=t.cells.findIndex(covered),coins=state.coins,own=JSON.stringify(state.stock||state.items||{});assert(i>=0);spotID=i;examine(t,i);assert(sees('grew by'),words.join('|'));layout();tap('Clear this patch');
 assert(!t.cells[i].turf);assert.equal(state.coins,coins);assert.equal(JSON.stringify(state.stock||state.items||{}),own);
 t.chores=[];i=t.cells.findIndex(a=>covered(a)&&!a.w);build(t,'rock',i);assert(!t.cells[i].turf&&t.cells[i].o==='rock');
 i=t.cells.findIndex(a=>covered(a));pack(t,i);assert(!t.cells[i].turf);assert(!t.cells[i].g);ok();console.log('Not an item passed')}
 // Keep it short stops the spread and wears it back, and nothing planted is touched.
 {let t=garden();days(t,12);let planted=t.cells.filter(a=>a.o).length;show('living');layout();tap('Keep it short');assert(t.life.trim);ok();days(t,20);assert.equal(t.cells.filter(a=>a.turf).length,0);assert.equal(t.cells.filter(a=>a.o).length,planted);tap('Let it spread');days(t,12);assert(t.cells.some(a=>a.turf));console.log('Trimming passed')}
 // Wood ages in damp through three steps, keeps its age when moved, loses it when packed, and never disappears.
 {let t=garden(),log=t.cells[42];days(t,.75);assert.equal(ageStep(log),0);days(t,1);assert.equal(ageStep(log),1);days(t,2);assert.equal(ageStep(log),2);assert(!richSoil(t,43));days(t,6);assert.equal(ageStep(log),3);assert(richSoil(t,43));days(t,40);assert.equal(t.cells[42].o,'log');assert(growthNote(t,42,log).includes('Feeds'));
 assert(t.garden.events.some(h=>h.text.includes('Seedlings sprouted')));let to=t.cells.findIndex((a,i)=>!a.o&&loamy(a)&&a.ref==null);let age=log.age;t.chores=[];assert(moveItem(t,42,to)!==false);assert(!t.cells[to].turf);assert.equal(t.cells[to].age,age);pack(t,to);assert(!('age' in t.cells[to]));ok();console.log('Old wood passed')}
 // Dry tanks weather to lichen and silver, and undisturbed sand forms a living crust.
 {let t=desert();days(t,14);assert.equal(tankStyle(t,stats(t)),'dry');assert(t.cells[20].grey>=100&&!t.cells[20].age);assert(growthNote(t,20,t.cells[20]).includes('Lichen'));assert(growthNote(t,42,t.cells[42]).includes('silver'));let n=crusts(t);assert(n>=6&&n<=22,'crust '+n);assert(t.cells.every(a=>!a.turf||a.turf==='crust'));
 let i=t.cells.findIndex(a=>a.turf==='crust'&&covered(a));t.cells[i].trail=9;for(let k=0;k<4*24;k++){clock+=HR;t.cells[i].trail=9;advance(t,clock)}assert(!t.cells[i].turf,'Walking breaks the crust');ok();console.log('Living crust passed')}
 // Fish tanks: shoots on the bed only, drifting leaves on top only, green stones.
 {let t=pool();days(t,14);for(let [i,a] of t.cells.entries())if(a.turf)assert(a.turf==='float'?surfaceTile(i):a.turf==='weed'&&bedTile(i),a.turf+i);assert(t.cells.some(a=>a.turf==='weed'));assert(ageStep(t.cells[60])===3);assert(growthNote(t,60,t.cells[60]).includes('Water moss'));assert(t.life.tiny>=SETTLED);
 let c=cloudRate(t,0),bal=t.life.bal;t.life.bal=0;assert(cloudRate(t,0)>c);t.life.bal=bal;ok();console.log('Fish tanks passed')}
 // Balance moves slowly, has a ceiling, and eases drying and dirt by at most 35%.
 {let t=garden();days(t,1);assert(t.life.bal>5&&t.life.bal<=13,'day one '+t.life.bal);days(t,30);let b=t.life.bal;assert(b>=60&&b<=100,'settled '+b);near(easing(t),.35*b/100);let c=stats(t);near(c.ease,easing(t));let a=t.cells[10];assert(evap(c,a)>evap({...c,ease:0},a));t.life.bal=100;near(evap(stats(t),a)/evap({...stats(t),ease:0},a),1.35,.001);assert(t.life.tiny>=SETTLED);
 let parts=lifeParts(t);assert.equal(parts.length,4);assert(parts.every(p=>p.n>=0&&p.n<=25));t.life.bal=b;console.log('Balance passed')}
 // An empty tank never starts a clock, and a tank with nothing living in it says so kindly.
 {let t=fresh();clock+=3*DAY;advance(t,clock);assert(!t.life);show('living');layout();assert(sees('Settling in'));tap('Keep it short');assert(!t.life);show('lookback');assert(sees('Today'));layout();console.log('New tanks passed')}
 // One long step gives the same as many short ones.
 {let t=garden(),u=copy(t),from=clock;t.pet=null;u.pet=null;t.last=u.last=from;advance(t,from+5*DAY);for(let k=1;k<=60;k++)advance(u,from+k*2*HR);clock=from+5*DAY;for(let i=0;i<64;i++)assert.equal(t.cells[i].turf,u.cells[i].turf,'tile '+i);near(t.life.bal,u.life.bal,1.6);console.log('Time away passed')}
 // The album keeps the first day and later ones, stays small, and can be drawn in any size of tank.
 for(let make of [garden,desert,pool]){let t=make();days(t,70);assert.equal(t.album.length,albumDays.filter(d=>d<70).length);assert(JSON.stringify(t.album).length<11e3);let q=printTank(t,t.album[0]);assert.equal(q.cells.length,64);assert.equal(q.cells.filter(a=>a.o).length,t.cells.filter(a=>a.o).length);assert(printTank(t,t.album.at(-1)).cells.some(a=>a.turf));
 every(()=>{changeView('home',0);show('living');layout();show('lookback');backPage=-1;layout();for(let i=0;i<t.album.length;i++){backPage=i;layout()}});backPage=-1;show('lookback');tap('Earlier');assert(!sees('Today'));tap('Later');assert(sees('Today'));tap('Living tank');assert.equal(panel,'living');ok();dismiss()}
 {let t=garden();days(t,4);state.coins=9e4;if(enlarge(t)!==false){days(t,5);assert(t.album.some(e=>e.c.length===768));assert(t.album.some(e=>e.c.length===1440));show('lookback');for(let i=0;i<t.album.length;i++){backPage=i;layout()}ok()}console.log('Album passed')}
 // Every line on the page fits inside its own card, for every state a tank can be in.
 {let t=garden();for(let make of [garden,desert,pool]){t=make();for(let bal of [0,30,60,100])for(let tiny of [0,40,100])for(let dirt of [0,45,95])for(let wet of [0,1]){t.life={bal,tiny,at:clock};t.soiling=dirt;for(let a of t.cells)if(!wet)delete a.w;for(let p of lifeParts(t))assert(tw(p.next)<=139&&tw(p.name)+tw(p.word)<134,p.next)}t.cells=t.cells.map(()=>({}));for(let p of lifeParts(t))assert(tw(p.next)<=139,p.next)}console.log('Page passed')}
 // The tip shows once something has grown, and only until the page has been opened.
 {let t=garden();assert.equal(livingTip(t).length,0);days(t,2);assert.equal(livingTip(t).length,1);livingTip(t)[0][1]();assert.equal(panel,'living');assert.equal(livingTip(t).length,0);dismiss();show('stats');tap('Living tank');assert.equal(panel,'living');ok();console.log('Introduction passed')}
 // Saves: old ones without any of this load, broken values are refused.
 {let t=garden();days(t,6);let good=copy(state);assert(valid(good));for(let f of [s=>s.tanks[0].life.bal=120,s=>s.tanks[0].life.at=1.5,s=>s.tanks[0].cells[0].turf='gold',s=>s.tanks[0].cells[0].lush=-1,s=>s.tanks[0].album[0].k=['nope'],s=>s.tanks[0].album[0].c='zz',s=>s.tanks[0].album='x']){let s=copy(good);f(s);assert(!valid(s),String(f))}
 let s=copy(good);delete s.tanks[0].life;delete s.tanks[0].album;for(let a of s.tanks[0].cells){delete a.turf;delete a.lush;delete a.age;delete a.grey}assert(valid(s));t.water=0;console.log('Saves passed')}
 console.log('Phase 57 passed');
}
