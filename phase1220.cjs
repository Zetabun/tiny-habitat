// Run with node phase1220.cjs. Winter in the garden: the feeders, tracks in the snow, and the winter shelter.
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
 const first=['path','bath','pond'],garden=(n=0,o={})=>{shop('Snail');yard();state.yard.plots.forEach((p,i)=>{p.n=typeof n==='function'?n(i):n;p.at=clock});let dug=digPlots.filter(i=>state.yard.plots[i].n>2);Object.assign(state.yard,{look:yardDay(),told:{find:true,pots:true,far:true,free:true},...dug.length?{dug}:{},done:1,tier:5,tierSeen:5},o);openYard();state.yard.find=null;panel='';until=0;return state.yard},plot=i=>plotPoint(i);
 const jobAt=(job,g)=>{let i=yardPlan.findIndex((a,j)=>a.includes(job)&&!wildPlots.includes(j)&&j>2&&j<9);g.plots[i].n=yardPlan[i].indexOf(job);return i};
 const strokes={cut:[[-24,-4],[0,4],[24,-4],[-8,0]],rake:[[-24,-4],[0,4],[24,-4],[-8,0]],pick:[[0,0],[26,-6]],lift:[[0,6],[0,-26]]};
 const ok1=()=>assert(valid(copy(state)),'state is valid'),F={path:{n:4},bath:{n:4},pond:{n:5}};
 const at={hedge:[70,120],picket:[-70,110],lavender:[60,860],tree:[-70,960],compost:[62,470],logpile:[-68,520],nestbox:[-30,480],bench:[65,640],arch:[0,300],sunrow:[62,980]};
 const out=(list,m=6,h=13)=>{let g=garden(3,{far:copy(F)});clock=new Date(2026,m,14,h).getTime();farOn=true;g.tidy=jobDay();g.told.arrange=g.told.useful=g.told.callers=true;g.lay={at:{},items:list.map(k=>({k,x:at[k][0],v:at[k][1]})),own:Object.fromEntries(list.map(k=>[k,1])),on:[0,0,0],has:[]};walker=arranging=layHide=gnomeAt=null;return g};
 const winter=(d=10,h=13,m=0)=>{clock=new Date(2027,m,d,h).getTime()};
 const ready=(o={},items=['feeders','den'])=>{let g=garden(3,{far:copy(F)});winter();farOn=true;g.tidy=jobDay();for(let k of ['arrange','useful','callers','winter','free','grow'])g.told[k]=true;g.basket={grass:6,leaves:6,twigs:6,moss:6};
  let at={feeders:[-70,120],den:[62,870]};g.lay={at:{},items:items.map(k=>({k,x:at[k][0],v:at[k][1]})),own:Object.fromEntries(items.map(k=>[k,1])),on:[0,0,0],has:[]};Object.assign(g,o);walker=arranging=layHide=gnomeAt=null;dismiss();return g};
 const texts=(w,n)=>s=>assert(wrap(s,w).length<=n,s);
 // ---- Introduced once, on a visit in the colder half of the year, and after the other garden pages.
 {let g=ready();delete g.told.winter;clock=new Date(2027,5,10,13).getTime();openFar();assert.notEqual(panel,'newwinter','Not in June');assert(winterNew());
  winter();delete g.told.useful;openFar();assert.notEqual(panel,'newwinter','One page at a time');g.told.useful=true;openFar();assert.equal(panel,'newwinter');every(layout);assert(g.told.winter);ok1();tap('See the winter pieces');assert.equal(panel,'yardshop');assert.equal(yardTab,WINTER);assert(['feeders','den'].includes(yardPick));
  dismiss();openFar();assert.equal(panel,'');delete g.told.winter;openYardShop(0);assert(sees('New'));tap('Winter');assert.equal(panel,'newwinter','Or from the shop, at any time');ok1()}
 // Every page of the garden shop still fits, with seven to choose from.
 {let g=ready({},[]);state.coins=500;for(let i of [USEFUL,0,1,2,WINTER,3,4]){openYardShop(i);every(layout);assert(has(yardTabs[i]))}
  openYardShop(WINTER);yardPick='feeders';let c=state.coins;tap('Buy the bird feeders');assert.equal(state.coins,c-40);assert(isOut('feeders'));endLay();assert(!buyOut('feeders'),'One is enough');ok1()}
 // ---- Feeders. The food costs nothing, lasts for ever, and brings its own birds by day.
 {let g=ready();openYard();openFar();draw();assert(!feedOut());assert(!guestsHere(true).some(k=>feedBirds[k]&&yardGuests[k][1]()),'Nobody without food');
  tap('Bird feeders');assert.equal(panel,'feeders');every(layout);let c=state.coins,x=state.xp;
  for(let f of keys(feedFoods)){tap(feedFoods[f][0]);assert.equal(g.feed,f);every(layout);ok1();assert.deepEqual([...guestsHere(true).filter(k=>feedBirds[k]&&yardGuests[k][1]())].sort().join(),[...feedFoods[f][2]].sort().join());texts(162,3)(feedFoods[f][4]);
   winter(10,23);assert(!guestsHere(true).some(k=>feedBirds[k]&&yardGuests[k][1]()),'Asleep at night');every(layout);winter()}
  assert.equal(state.coins,c);assert.equal(state.xp,x,'Hanging food up pays nothing');
  // Seed and peanuts rest from May to October, and come back without a word.
  for(let [m,rest] of [[3,false],[4,true],[9,true],[10,false]])for(let f of keys(feedFoods)){clock=new Date(2027,m,15,13).getTime();g.feed=f;let shut=rest&&['hearts','nuts'].includes(f);assert.equal(feedOut(),shut?'':f,f+m);show('feeders');every(layout);assert.equal(sees('put away'),shut)}
  clock=new Date(2027,6,15,13).getTime();g.feed='suet';show('feeders');tap('Peanuts');assert.equal(g.feed,'suet','Cannot be hung up in July');g.feed='nuts';winter();assert.equal(feedOut(),'nuts');
  // Meeting each bird, once.
  for(let b of keys(feedBirds)){g=ready({feed:feedBirds[b]});for(let q of guestsHere(true))if(q!==b)g.seen[q]=clock;T=22*7+1;assert.equal(yardGuest(true),b);state.comfort={calm:true};every(layout);delete state.comfort;every(()=>{for(let q=0;q<8;q++){T=22*7+1+q*1.9;layout()}});T=22*7+1;let y=state.xp;c=state.coins;tap('Look at the '+b.toLowerCase());assert.equal(panel,'guest');every(layout);assert.equal(state.xp-y,xpFor.guest[0]);assert.equal(state.coins,c);meetGuest(b);assert.equal(state.xp-y,xpFor.guest[0]);show('feeders');every(layout);ok1();
   texts(134,2)(yardGuests[b][2]);assert(!yardGuests[b][2].includes(b));texts(164,4)(yardGuests[b][3])}
  g.lay.items=[];assert(!feedOut(),'Not from the shed');show('feeders');draw();assert.equal(panel,'')}
 // ---- Tracks.
 {let g=ready(),c=state.coins;clock=new Date(2027,6,10,13).getTime();layTracks();assert(!g.track,'Only in winter');winter();delete g.told.winter;layTracks();assert(!g.track,'Not before they are explained');g.told.winter=true;assert(trackDue());assert(!practice);
  let found=[];
  for(let d=0;d<6;d++){
   winter(10+d);g.tidy='';openFar();assert(g.track,'A new one each winter day until all are known');assert(!g.track.done);ok1();let was=g.track;openFar();assert.equal(g.track,was);winter(10+d,20);openFar();assert.equal(g.track,was);assert(!tidyNow(),'Raking waits');assert.equal(seasonOf(),3);
   every(layout);draw();T=3;tap('Tracks in the snow');assert.equal(panel,'track');every(layout);let right=was.k,list=trackChoices();assert.equal(new Set(list).size,3);assert(list.includes(right));assert(!sees('It was'));let x=state.xp;
   for(let k of list.filter(k=>k!==right)){tap(k);assert(!was.done);assert.equal(state.xp,x);every(layout)}
   tap(right);assert(was.done);assert.equal(state.xp-x,xpFor.track[0]);every(layout);assert(!nameTrack(right));assert.equal(state.xp-x,xpFor.track[0]);found.push(right);assert(tidyNow());ok1();tap('All tracks');assert.equal(panel,'tracks');every(layout);dismiss();
   // The same day brings no more.
   openFar();assert.equal(g.track,was);draw();tap('Tracks in the snow');assert(sees('It was'));dismiss()}
  assert.equal(new Set(found).size,6);assert(!toSolve().length);winter(25);layTracks();assert(!g.track.done);let x=state.xp;nameTrack(g.track.k);assert.equal(state.xp,x,'Known ones are just for fun');assert.equal(state.coins,c);ok1();
  // They wait for as long as it is winter, then melt.
  winter(26);layTracks();let was=g.track;winter(20,13,1);layTracks();assert.equal(g.track,was);assert(trackNow());winter(2,13,2);assert(!trackNow());show('track');draw();assert.equal(panel,'');draw();assert(!has('Tracks in the snow'));openTracks();assert.equal(panel,'');
  // The right answer is not always in the same place.
  let spots=new Set;winter();for(let s=0;s<60;s++)spots.add(trackChoices({k:'Fox',s}).indexOf('Fox'));assert.equal(spots.size,3);
  for(let k of keys(trackKinds)){assert(sprites[trackFaces[k]],k);assert(gaits[k]&&printRows[k],k);assert.equal(new Set(printRows[k].map(r=>r.length)).size,1,k);for(let s of trackKinds[k])texts(160,3)(s);assert(!trackKinds[k][0].includes(k))}}
 // ---- The shelter.
 {let g=ready(),c=state.coins;openFar();draw();
  // Filled in summer: nobody until December, then one, two and three, and they all wait to be seen.
  clock=new Date(2027,6,10,13).getTime();openDen();assert.equal(panel,'den');every(layout);g.basket.leaves=2;assert(!fillDen('leaves'));every(layout);g.basket.leaves=3;tap('Dry leaves');assert.equal(g.den.k,'leaves');assert.equal(yardHas('leaves'),0);assert.equal(yardHas('twigs'),5);assert(!fillDen('logs'),'One filling at a time');every(layout);ok1();assert.equal(denNow().stage,'ready');
  clock=new Date(2027,10,30,23).getTime();assert.equal(denNow().stage,'ready');assert(!denFresh());assert(!stuckHere('den'));
  for(let [d,n] of [[1,0],[3,1],[6,2],[12,3]]){clock=new Date(2027,11,d,13).getTime();assert.equal(denNow().who.length,n,'December '+d);every(layout);if(!n)continue;assert(denFresh());assert(stuckHere('den'));let x=state.xp;openDen();assert.equal(state.xp-x,xpFor.sleeper[0]);assert(!denFresh());every(layout);openDen();assert.equal(state.xp-x,xpFor.sleeper[0],'Once');ok1();dismiss()}
  // It cannot be moved or put away while somebody sleeps in it.
  farOn=true;startLay();let i=g.lay.items.findIndex(a=>a.k==='den');arranging.pick=i;layStore();assert(isOut('den'));assert(!moveThing(i,X+40,farY(.5)));endLay();
  clock=new Date(2028,2,1,13).getTime();assert.equal(denNow().stage,'woke');assert(denFresh());openDen();assert(!g.den);every(layout);assert(sees('woken up'));ok1();dismiss();openDen();every(layout);assert(sees('Nothing inside'));assert.equal(g.slept.length,3);
  // Away all winter: everybody is still there to be met. Nothing is lost.
  clock=new Date(2028,8,1,13).getTime();g.basket={leaves:6,twigs:6,moss:6,grass:0};assert(fillDen('logs'));clock=new Date(2029,7,1,13).getTime();assert.equal(denNow().who.length,3);openDen();assert.equal(g.slept.length,6);every(layout);ok1();
  // Filled on the last day of winter: it waits for the next one.
  g.basket={leaves:6,twigs:6};clock=new Date(2030,1,28,20).getTime();fillDen('leaves');assert.equal(denNow().stage,'ready');clock=new Date(2030,11,20).getTime();assert.equal(denNow().who.length,3);assert.equal(state.coins,c);
  // Filled in the middle of winter: a day or so, and somebody comes.
  delete g.den;winter(10);g.basket={twigs:6,moss:6};fillDen('logs');assert.equal(denNow().stage,'asleep');assert(!denAsleep());openDen();every(layout);assert(sees('Nobody just yet'));winter(12);assert(denAsleep());
  for(let k of keys(denFills)){assert.equal(denFills[k][2].length,DENDAYS.length);for(let a of denFills[k][2]){assert(denGuests[a],a);assert(sprites[denFaces[a]],a);texts(160,3)(denGuests[a])}}
  state.comfort={calm:true};every(layout);openDen();every(layout);delete state.comfort}
 // ---- The Today board points at what is new, and never at nothing.
 {let g=ready({den:{k:'leaves',at:new Date(2027,0,1).getTime()}});let rows=()=>boardRows().map(a=>a[2]).join(' ');{assert(rows().includes('winter shelter'));assert(rows().includes('tracks in the snow'));openFar();nameTrack(g.track.k);openDen();assert(!rows().includes('winter shelter'));assert(!rows().includes('tracks in the snow'))}}
 // ---- Saves: fine without any of it, and refused when it is nonsense.
 {let g=ready({feed:'nuts',track:{k:'Fox',day:yardDay(),s:4},tracks:['Cat'],den:{k:'logs',at:clock,seen:1},slept:['Ladybirds']});ok1();let bad=(k,v)=>{let was=g[k];g[k]=v;assert(!valid(copy(state)),k+' '+JSON.stringify(v));g[k]=was;ok1()};
  bad('feed','cake');bad('feed','toString');bad('track',{k:'Wolf',day:'',s:1});bad('track',{k:'Fox',day:5,s:1});bad('track',{k:'Fox',day:'x',s:-1});bad('tracks',['Cat','Cat']);bad('tracks',['Yeti']);bad('tracks','Cat');bad('den',{k:'straw',at:1});bad('den',{k:'logs',at:'x'});bad('den',{k:'logs',at:1,seen:9});bad('slept',['Bear']);for(let k of ['feed','track','tracks','den','slept'])delete g[k];ok1()}
 console.log('Phase 122 passed')
}
