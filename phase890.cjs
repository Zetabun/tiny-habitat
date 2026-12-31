// Run with node phase890.cjs. The bug hotel, the hedgehog house, the garden lights and their switch, their guests, and the one small thing to tidy each day.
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


 const ev=(x,y)=>({pointerId:1,button:0,buttons:1,pointerType:'touch',preventDefault(){},clientX:(x+.5)*390/W,clientY:(y+.5)*844/H});
 // A finger down, along a path, and up unless it is held.
 const finger=(path,hold)=>{draw();canvas.onpointerdown(ev(...path[0]));for(let i=1;i<path.length;i++)for(let q=1;q<=6;q++)canvas.onpointermove(ev(...path[i].map((v,j)=>path[i-1][j]+(v-path[i-1][j])*q/6)));if(!hold)lift(path.at(-1));draw()},lift=p=>canvas.onpointerup(ev(...p));
 const first=['path','bath','pond'],garden=(n=0,o={})=>{shop('Snail');yard();state.yard.plots.forEach((p,i)=>{p.n=typeof n==='function'?n(i):n;p.at=clock});Object.assign(state.yard,{look:yardDay(),told:{find:true,pots:true,far:true}},o);openYard();state.yard.find=null;panel='';until=0;return state.yard},plot=i=>plotPoint(i);
 const jobAt=(job,g)=>{let i=yardPlan.findIndex((a,j)=>a.includes(job)&&!wildPlots.includes(j)&&j>2&&j<9);g.plots[i].n=yardPlan[i].indexOf(job);return i};
 const strokes={cut:[[-24,-4],[0,4],[24,-4],[-8,0]],rake:[[-24,-4],[0,4],[24,-4],[-8,0]],pick:[[0,0],[26,-6]],lift:[[0,6],[0,-26]]};
 const ok1=()=>assert(valid(copy(state)),'state is valid');

 const far=(o={})=>{let g=garden(3,{far:o});farOn=true;return g},move={weed:[[-15,0],[15,2],[-15,4],[15,0],[-15,2],[15,4],[-15,0]],level:[[0,24],[0,-24],[4,24],[2,-24],[0,24]],dig:[[-24,0],[24,2],[-24,4],[24,0],[-24,2],[24,3]],lay:[[-20,20],[8,-20],[-6,20],[8,-20],[-6,20],[8,-20]]};
 move.lay=[[-18,4],[18,-18],[-18,4],[18,-18],[-18,4],[18,-18]];move.heap=[[-18,0],[18,2],[-18,4],[18,0],[-18,2],[18,4]];
 const later=['hotel','house','lights'],ids=copy(projectIds);let paid=[];{const og=gain;gain=(...a)=>{let v=og(...a);if(v)paid.push(a[0]);return v}}
 assert.deepEqual(ids,[...first,...later]);
 // ---- Building, by hand, a step a day.
 const base={path:{n:4,look:0}};
 for(let k of later){
  let g=far(copy(base)),steps=projects[k].steps,day=0,spent=0;state.coins=500;g.basket={grass:6,leaves:6,twigs:6,moss:6};paid=[];
  for(let [name,act,coins=0,things={}] of steps){
   g.tidy=jobDay();let [x,y]=farSpot(k),n=project(k).n;quiet();scene='yard';farOn=true;
   if(coins||keys(things).length){finger([[x,y]]);assert.equal(panel,'project',k+' '+name);every(layout);assert.equal(has(projects[k].looks[1]),n===firstLay(k),'The look is picked once');let had=state.coins,bag=copy(g.basket);tap('Get it ready');assert.equal(had-state.coins,coins);for(let t in things)assert.equal(bag[t]-g.basket[t],things[t]);assert(!payStep(k));spent+=coins;until=0;ok1()}
   let used=yardLeft();finger(move[act].map(([u,v])=>[x+u,y+v]));assert.equal(project(k).n,n+1,k+': '+name);assert.equal(yardLeft(),used-1);T+=.3;every(layout);T+=2;assert(!buildStep(k));day++;clock=noon+day*DAY;ok1()
  }
  assert(built(k));assert.equal(spent,{hotel:20,house:30,lights:40}[k]);assert.equal(state.coins,500-spent);assert.deepEqual(paid.filter(a=>a==='build'),['build']);
  openProject(k);for(let s of projects[k].looks){tap(s);every(layout);ok1()}assert.equal(farLook(k),2);dismiss()
 }
 // ---- The lights wait for the path, and every page says so.
 {let g=far({path:{n:3}});g.basket={moss:3};assert(farShut('lights'));assert(!canWork('lights'));assert(!payStep('lights'));assert(!buildStep('lights'));look();assert(!hits.some(h=>h.label.startsWith('Garden lights')));show('projects');assert(sees('Finish the garden path first'));every(layout);tap('Garden lights');assert(sees('Finish the garden path first'));assert(!has('Do it by hand')&&!has('Get it ready'));every(layout);assert.equal(farCalls(),1,'Only the path');g.far.path.n=4;assert(!farShut('lights'));assert(canWork('lights'));tap('Do it by hand')}
 // On after sunset, off by a touch, kept in the save, and moths only come to the dark.
 {const night=new Date(2026,5,14,23,30).getTime(),lit={path:{n:4},lights:{n:3}};far(copy(lit));state.yard.tidy=jobDay(night);clock=night;state.yard.tidy=jobDay();assert(lightsOn());assert(!guestsHere(true).filter(k=>yardGuests[k][1]()).includes('Elephant hawk-moth'));every(layout);until=0;tap('Garden lights');assert(!lightsOn());assert.equal(project('lights').off,true);assert.equal(toast,'Lights off');ok1();every(layout);assert(guestsHere(true).filter(k=>yardGuests[k][1]()).includes('Elephant hawk-moth'));
 openProject('lights');assert(sees('Lights are off'));every(layout);tap('Garden lights switch');assert(lightsOn());assert.equal(project('lights').off,undefined);assert(sees('Lights are on'));every(layout);dismiss();clock=noon;tap('Garden lights');until=0;tap('Garden lights');assert.equal(toast,'Lights on after sunset');
 far({lights:{n:2}});assert(!lightsOn());flipLights();assert.equal(project('lights').off,undefined);for(let bad of [{path:{n:4,off:true}},{lights:{n:3,off:1}}]){state.yard.far=bad;assert(!valid(copy(state)))}}
 // ---- Guests at their own time of year.
 {const all={path:{n:4},hotel:{n:3},house:{n:3},lights:{n:3,off:true}},who=(m,h,o=all)=>{far(copy(o));clock=new Date(2026,m,14,h).getTime();state.yard.tidy=jobDay();return guestsHere(true).filter(k=>yardGuests[k][1]()&&k!=='Pied wagtail')};
 assert.deepEqual(copy(who(3,13)),['Red mason bee']);assert.deepEqual(copy(who(6,13)),[]);assert.deepEqual(copy(who(6,23)),['Hedgehog','Elephant hawk-moth']);assert.deepEqual(copy(who(9,13)),['Seven-spot ladybird']);assert.deepEqual(copy(who(0,23)),['Seven-spot ladybird']);assert.deepEqual(copy(who(3,23)),['Hedgehog']);assert.deepEqual(copy(who(3,13,{hotel:{n:2},house:{n:2},lights:{n:2}})),[]);
 for(let [k,m,h] of [['Red mason bee',3,13],['Seven-spot ladybird',9,13],['Hedgehog',6,23],['Elephant hawk-moth',6,23]]){who(m,h);for(let q of guestsHere(true))if(q!==k)state.yard.seen[q]=clock;paid=[];T=22*9+.5;for(let q=0;q<9;q++){T+=1.37;every(layout)}tap('Look at the '+k.toLowerCase());assert.equal(panel,'guest');assert(sees(k));every(layout);meetGuest(k);assert.deepEqual(paid.filter(a=>a==='guest'),['guest']);tap('Garden guests');tap('More guests');assert(has(k)||(tap('More guests'),has(k)),k);every(layout);tap('By the shop');assert(!has('More guests'));every(layout);ok1()}}
 // No hint gives a name away, and every hint and fact stays in its box.
 {far(copy(base));guestSide=true;guestPage=0;show('guests');for(let q=0;q<3;q++){every(layout);let s=look();for(let k of guestsHere(true))assert(!s.includes(k),k);tap('More guests')}for(let k of guestsHere(true)){assert(wrap(yardGuests[k][2],134).length<3,k+' hint');assert(wrap(yardGuests[k][3],164).length<5,k+' fact')}}
 // ---- One small thing to tidy. Nothing until something is built, one a day, no job used, no coins, and no harm in leaving it.
 {let g=far({});assert.equal(tidyNow(),'');g.far={path:{n:3},pond:{n:4}};assert.equal(tidyNow(),'');
 for(let k of keys(tidyKinds)){
  let [need,act,label,gives]=tidyKinds[k];g=far({[need]:{n:projects[need].steps.length}});g.tidy='';g.basket={};delete g.crow;assert.equal(tidyNow(),k);every(layout);for(let q of guestsHere(true))g.seen[q]=clock;T=22*4+2;let [x,y]=tidySpot(k),c=state.coins,left=yardLeft();paid=[];draw();assert(has(label));
  if(act==='fill'){finger([[x,y]],true);updateDrag(x,y);clock+=1300;updateDrag(x,y);lift([x,y])}else finger([[x-22,y],[x+22,y+2],[x-22,y+4],[x+22,y],[x-22,y+3],[x+22,y]]);
  assert.equal(g.tidy,jobDay(),k);assert.equal(tidyNow(),'');assert.equal(state.coins,c);assert.equal(yardLeft(),left);assert.equal(gives?yardHas(gives):0,gives?1:0);assert.deepEqual(paid.filter(a=>a!=='card'),['jobs']);assert(!has(label));assert(!finishTidy(k));ok1();every(layout);
  clock=new Date(2026,6,9,4,50).getTime();assert.equal(tidyNow(),'');clock=new Date(2026,6,9,5,5).getTime();assert.equal(tidyNow(),k);clock+=60*DAY;let was=JSON.stringify(g.far);every(layout);assert(tidyNow());assert.equal(JSON.stringify(g.far),was,'Time away changes nothing built');
  // A full basket still lets it be tidied.
  if(gives){g.basket[gives]=BASKET;assert(finishTidy(tidyNow()));assert.equal(yardHas(gives),BASKET);assert.equal(toast,'All tidy')}clock=noon
 }
 // A bird that is new comes before topping up its bath, and one already met does not get in the way.
 {far({bath:{n:4}});T=22*4+2;let top=()=>{draw();let [x,y]=tidySpot('water');return hits.findLast(h=>x>=h.x&&x<=h.x+h.w&&y>=h.y&&y<=h.y+h.h).label};assert.equal(top(),'Look at the blackbird');state.yard.seen.Blackbird=clock;assert.equal(top(),'Top up the bird bath')}
 // Everything built: each kind has its turn, and the same day always gives the same one.
 g=far(Object.fromEntries(ids.map(k=>[k,{n:projects[k].steps.length}])));let seen={};for(let d=0;d<60;d++){clock=noon+d*DAY;let k=tidyNow();assert.equal(tidyNow(),k);seen[k]=1}assert.equal(keys(seen).length,4);clock=noon;for(let bad of [3,{}]){g.tidy=bad;assert(!valid(copy(state)))}delete g.tidy;ok1()}
 // Every stage of everything draws at every size, in each season, by day and by night, with calm motion too.
 for(let [m,h] of [[0,22],[3,13],[6,23],[9,18]])for(let n of [0,1,2,3]){far({path:{n:4},...Object.fromEntries(later.map((k,i)=>[k,{n,look:(i+n)%3}]))});clock=new Date(2026,m,14,h).getTime();state.comfort={calm:n===2};every(()=>{for(let q=0;q<3;q++){T+=22;layout()}});delete state.comfort}
 clock=noon;far(copy(base));for(let p of ['projects','farhelp','newfar','guests']){show(p);every(layout)}
 console.log('Phase 89 passed')
}
