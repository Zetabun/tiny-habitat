// Run with node phase540.cjs. The four Nature Weeks with a small game: that they can always be won, count once a day and pay nothing more, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,Image:class{},requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
 const copy=o=>JSON.parse(JSON.stringify(o)),noon=new Date(2027,0,6,12).getTime();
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

 const start=(n=9,theme)=>{let t=resident('Snail');state.known=kinds.slice(0,n);state.reserve=newReserve(clock-40*DAY);state.menus=undefined;checkWeek();if(theme){state.weeks.theme=theme;state.weeks.counts={};state.weeks.paid=[]}return t};
 const finish=()=>{for(let [i,[id,,goal]] of weekTheme().steps.entries()){weekStep(id,goal);claimStep(i)}};
 const at=(d,h=12)=>new Date(2027,0,d,h).getTime(); // 4 January 2027 is a Monday.

 const begin=k=>{start(9,k);state.weeks.intro=true;openTrip();draw();return trip};
 const solveEels=g=>{ // Looks for a way by trying every turn of the pieces a path would use.
  let n=g.tiles.n,shape=v=>[0,1,2,3].map(i=>{let q=v;while(i--)q=rampTurn(q);return q}),found=null,seen=new Set;
  (function go(x,y,from,way){if(found)return;let i=y*RAMP+x;for(let q of new Set(shape(n[i])))if(q&from&&!found)for(let [bit,dx,dy,back] of [[1,0,-1,4],[2,1,0,8],[4,0,1,1],[8,-1,0,2]])if(q&bit&&bit!==from){let next=[...way,[i,q]],u=x+dx,v=y+dy;if(v<0){if(x===g.tiles.out)found=next;continue}if(u<0||u>=RAMP||v>=RAMP||next.some(a=>a[0]===v*RAMP+u))continue;go(u,v,back,next)}})(g.tiles.inn,RAMP-1,4,[]);return found};

 // ---- The themes: eight now, each with a game where it should be, and none before it can be done.
 assert.equal(themeKeys.length,8);assert.deepEqual(Object.keys(tripInfo).sort(),themeKeys.filter(k=>weekThemes[k].steps[1][0]==='trip').sort());
 assert.equal(new Set(themeKeys.flatMap(k=>weekThemes[k].wild.map(a=>a[0]))).size,24,'24 different visitors');for(let k of themeKeys){assert(stampInks[k]);for(let [,icon,fact] of weekThemes[k].wild)assert(art&&fact.length<90)}
 {state=blank(clock);state.known=kinds.slice(0,5);state.weeks={stamps:{},wild:[],help:[]};let n=clock,seen=new Set;for(let i=0;i<10;i++){startWeek(n);seen.add(weekOn().theme);n+=7*DAY}assert(!seen.has('river')&&!seen.has('eels'),'fish weeks wait for water tanks');assert.equal(seen.size,6)}
 {state=blank(clock);state.known=kinds.slice(0,9);state.weeks={stamps:{},wild:[],help:[]};let n=clock,seen=new Set;for(let i=0;i<8;i++){startWeek(n);seen.add(weekOn().theme);n+=7*DAY}assert.equal(seen.size,8,'eight weeks, eight themes')}

 // ---- Every ramp and every street can be done, by tapping what is on the screen.
 for(let i=0;i<150;i++){let g=begin('eels');assert(!wetTiles(g.tiles).out,'not done at the start');let way=solveEels(g);assert(way,'a ramp that cannot be built');for(let [j,q] of way)for(let c=0;g.tiles.n[j]!==q&&g.won==null;c++){assert(c<4);turnTile(j)}assert(g.won!=null)}
 for(let i=0;i<150;i++){let g=begin('hedgehogs'),free=g.fences.filter((_,j)=>!g.walls.includes(j)),stops=[...g.spots,g.home];assert.equal(new Set([0,...stops]).size,5,'five different gardens');assert.equal(g.walls.length,4);
  // Joins the nearest place to what is already joined. That must fit the gaps allowed most of the time, and the hidden way always does.
  let used=new Set;for(let s of stops){let best=null;for(let from of new Set([0,...[...used].flatMap(j=>g.fences[j])])){let w=yardWay(free,from,s);if(w&&(!best||w.length<best.length))best=w}assert(best,'a garden nobody can reach');best.forEach((a,j)=>{if(j)used.add(g.fences.findIndex(f=>f.includes(a)&&f.includes(best[j-1])))})}
  if(used.size>g.gaps)continue;for(let j of used)if(g.won==null)cutFence(j);assert(g.won!=null&&g.walk[0]===0&&g.walk.at(-1)===g.home&&g.spots.every(s=>g.walk.includes(s)))}
 // Walls stay shut, gaps close again and no more than allowed can be open.
 {let g=begin('hedgehogs');cutFence(g.walls[0]);assert.equal(g.open.length,0);assert(sees('brick'));let j=g.fences.findIndex((_,i)=>!g.walls.includes(i));cutFence(j);cutFence(j);assert.equal(g.open.length,0);g.gaps=0;cutFence(j);assert.equal(g.open.length,0);assert(sees('No gaps left'))}

 // ---- Toads wait for the bucket, and the bucket waits for the cars.
 {let g=begin('toads');T+=30;draw();for(let i=1;i<6;i++)tap('Toad '+i);assert.equal(g.held,5);tap('Toad 6');assert.equal(g.held,5,'full');assert(sees('full'));
  while(carAt()==null)T+=.1;tap('Bucket');assert.equal(g.n,0,'not while a car passes');assert(sees('Wait for the car'));while(carAt()!=null)T+=.1;tap('Bucket');assert.equal(g.n,5);liftToad(5);assert.equal(g.held,0,'the bucket is away');T+=4;draw();
  liftToad(5);while(carAt()!=null)T+=.1;tap('Bucket');assert.equal(g.n,5,'half empty');for(let i=7;i<11;i++)tap('Toad '+i);while(carAt()!=null)T+=.1;let c=state.coins;tap('Bucket');assert.equal(g.n,10);assert(g.won!=null);assert.equal(state.coins,c);every(layout);T+=4;assert(sees('Ten toads')&&has('Play again'));every(layout)}

 // ---- Rubbish comes round again. Animals and plants stay.
 {let g=begin('river');for(let i=0;i<13;i++)if(!LITTER.includes(g.bits[i].id)){netBit(i);assert(!g.bits[i].got)}assert.equal(g.n,0);
  for(let s=0;s<400&&g.won==null;s++){T+=.5;draw();let b=hits.find(h=>h.label.startsWith('Rubbish'));if(b)b.fn()}assert.equal(g.n,PIECES);assert(g.won!=null);T+=3;assert(sees('clean again'))}

 // ---- Every scene at every size, at the start, in play and at the end.
 for(let k of Object.keys(tripInfo)){let g=begin(k);every(()=>{for(let i=0;i<4;i++){T+=1.7;layout()}});if(k==='hedgehogs')g.walk=[0,1,2];tripWon();every(()=>{T+=.8;layout()});T+=20;every(layout);tap('Play again');assert(trip!==g&&trip.won==null);tap('Stop for now');assert.equal(panel,'natureweek')}

 // ---- One trip a day counts, two in all, and only for the week that is on.
 {begin('toads');let w=weekOn(),c=state.coins;tripWon();tripWon();assert.equal(w.counts.trip,1);openTrip();tripWon();assert.equal(w.counts.trip,1,'once a day');T+=9;assert(sees('Just for fun'));clock+=DAY;openTrip();tripWon();assert.equal(w.counts.trip,2);assert.equal(state.coins,c,'games pay nothing themselves');clock+=DAY;openTrip();tripWon();assert.equal(w.counts.trip,2);ok();
  T+=9;draw();tap('This week');tap('Claim step 2');assert.equal(state.coins,c+WEEKPAY);checkWeek(w.end+HR);assert.equal(weekOn().trip,undefined);ok()}
 {begin('toads');state.weeks.theme='pond';tripWon();assert(!weekOn().counts.trip,'the theme has changed')}
 start(9,'pond');openTrip();assert.equal(panel,'natureweek','no game this week');trip=null;show('trip');draw();assert.equal(panel,'');
 // A saved game never holds a trip, and leaving one is safe.
 begin('river');assert(!JSON.stringify(state).includes('"bits"'));dismiss();draw();
 {start(9,'toads');let s=copy(state);s.weeks.trip=5;assert(!valid(s))}
 for(let k of themeKeys){start(9,k);openStamps(k);every(layout);state.weeks.wild=themeKeys.flatMap(k=>weekThemes[k].wild.map(a=>a[0]));for(let k of themeKeys)state.weeks.stamps[k]={n:3,at:clock};every(layout);ok()}
 console.log('Phase 54 passed');
}
