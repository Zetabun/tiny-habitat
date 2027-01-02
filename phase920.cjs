// Run with node phase920.cjs. The useful garden pieces: compost, the cold frame, the log pile, the weather vane, the nest box and the gnome.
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
 const ok1=()=>assert(valid(copy(state)),'state is valid'),F={path:{n:4,look:0},bath:{n:4,look:0},pond:{n:5,look:0},hotel:{n:3,look:0},house:{n:3,look:0},lights:{n:3,look:0}};
 const spots={logpile:[-68,520],compost:[68,440],nestbox:[-30,480],vane:[35,60],coldframe:[60,880],gnome:[-25,250]},useful=keys(spots);
 // The far end with some of the useful pieces out, at the time asked for.
 const out=(list=useful,o=F,when=noon)=>{clock=when;let g=garden(3,{far:copy(o)});farOn=true;g.tidy=jobDay();g.told.arrange=g.told.useful=true;g.lay={at:{},items:list.map(k=>({k,x:spots[k][0],v:spots[k][1]})),own:Object.fromEntries(list.map(k=>[k,1])),on:[0,0,0],has:[]};walker=arranging=layHide=gnomeAt=null;g.basket={grass:0,leaves:0,twigs:0,moss:0};return g};
 const day=(m,d,h=13)=>new Date(2026,m,d,h).getTime();
 assert.deepEqual(pieceIds.slice(18,24).sort().join(),useful.slice().sort().join());assert.equal(pieceIds.filter(k=>yardPieces[k][6]===USEFUL).length,6);
 // ---- Opening: a mark on Arrange, then on Add, then one page that says what each does.
 {let g=out([]);delete g.told.useful;delete g.lay;assert(sees('New'));tap('Arrange');assert(arranging.far);assert(sees('New'));tap('Add');assert.equal(panel,'newuse');every(layout);assert(!g.lay,'Looking changes nothing');ok1();tap('Have a look');assert.equal(panel,'yardshop');assert.equal(yardTab,USEFUL);assert.equal(yardPieces[yardPick][6],USEFUL);g.told.winter=true;assert(!sees('New'));
  for(let s of yardTabs){tap(s);every(layout);assert.equal(yardTab,yardTabs.indexOf(s))}
  dismiss();endLay();delete g.told.arrange;delete g.told.useful;assert(!usefulNew(),'One new thing at a time');farOn=true;tap('Arrange');assert.equal(panel,'newlay')}
 // One of each is enough, and it can go to the shed and come back.
 {const rep=reputation;reputation=()=>6;out([]);state.coins=900;let spent=0;for(let k of useful){openYardShop(USEFUL);yardPick=k;every(layout);tap('Buy the '+yardPieces[k][0].toLowerCase());spent+=yardPieces[k][1];assert.equal(900-state.coins,spent);buyOut(k);assert.equal(900-state.coins,spent,'Only one');openYardShop(USEFUL);yardPick=k;assert(sees('One is enough'));tap('Done');arranging.pick=layItems().findIndex(a=>a.k===k);tap('Store');openYardShop(USEFUL);yardPick=k;tap('Put it out');assert.equal(putOut(k),1);assert.equal(900-state.coins,spent);ok1()}
  assert.equal(spent,265);reputation=rep;endLay()}
 // ---- Compost: four handfuls, two days, one lot.
 {let g=out(['compost']),coins=state.coins,xp=state.xp;tap('Compost heap');assert.equal(panel,'heap');every(layout);assert(!addHeap('grass'),'Nothing spare');assert(!g.heap);tap('Add grass (0)');assert.equal(toast,'No spare grass. Cut some first');
  g.basket={grass:3,leaves:3,twigs:3,moss:3};assert(!addHeap('twigs'));tap('Add grass (3)');tap('Add grass (2)');tap('Add leaves (3)');assert.equal(g.heap.n,3);assert.equal(g.heap.at,0);tap('Add leaves (2)');assert.equal(g.heap.at,clock);assert.deepEqual(copy(g.basket),{grass:1,leaves:1,twigs:3,moss:3});assert(!addHeap('grass'),'Full');every(layout);assert(!takeHeap());ok1();
  clock+=HEAPTIME-1;assert(!heapReady());clock++;assert(heapReady());draw();tap('Take the compost');assert.deepEqual(copy(g.heap),{n:0,at:0,lots:1});ok1();g.heap={n:4,at:0,lots:3};assert(!takeHeap());assert.equal(g.heap.lots,3);assert.equal(toast,'Use some of your compost first');clock+=90*DAY;assert(heapReady(),'It waits');
  // One lot for a growing pot, once.
  clock=noon;g.heap={n:0,at:0,lots:2};g.pots=[{k:'teasel',at:clock},{k:'teasel',at:clock-3*DAY}];assert(!feedPot(1),'It is ready already');assert(!feedPot(2));potID=0;show('potting');every(layout);tap('Add compost');assert.equal(g.heap.lots,1);assert.equal(g.pots[0].at,clock-DAY);assert(g.pots[0].rich);assert(!feedPot(0),'Once for each plant');assert(sees('With compost: about 24 hours to go')||sees('With compost: About 24 hours to go'));every(layout);ok1();
  clock+=DAY;assert(potReady(0));assert.equal(liftPot(0),'teasel');assert.equal(g.pots[0],null);g.heap.lots=0;g.pots[0]={k:'teasel',at:clock};draw();assert(!has('Add compost'));assert.equal(state.coins,coins);assert.equal(state.xp,xp);
  // Rare flowers never get it: many of them need poor soil.
  assert(!/heap/.test(String(tendRare)+String(growBeds)))}
 // ---- The cold frame is a third pot, only while it stands there.
 {let g=out(['coldframe']);g.basket={};g.plots[1].n=0;assert.deepEqual(copy(potSpots()),[0,1,2]);tap('Cold frame');assert.equal(panel,'potting');every(layout);tap('Pot it up');assert.equal(g.pots.length,3);assert.equal(g.pots[2].k,potPick);ok1();every(layout);
  startLay();arranging.pick=0;tap('Store');assert.equal(toast,'Something is growing in it');assert.equal(putOut('coldframe'),1);toast='';moveThing(0,X+58,farY(.86));assert.equal(toast,'','It can still be moved');endLay();farOn=true;
  clock+=POTTIME;assert.equal(potCalls(),1);draw();potTip()[0][1]();assert(farOn,'The tip goes to the far end');tap('Cold frame');tap('Lift it out');assert.equal(yardHas(potPick),1);assert.equal(potCalls(),0);ok1();
  startLay();arranging.pick=0;tap('Store');assert.equal(putOut('coldframe'),0);assert.deepEqual(copy(potSpots()),[0,1]);assert(!potUp(2,'teasel'));endLay();g.pots=[{k:'teasel',at:0},null];assert(potTip().length);ok1()}
 // ---- The log pile: a small, honest nudge.
 {let g=out([]);let a=findChance();g=out(['logpile']);assert(abs(findChance()-a-LOGLUCK)<1e-9);assert(findChance()<.6);clock=day(0,14);let cold=findChance();g.lay.items=[];assert(cold>findChance());clock=noon;out(['logpile']);tap('Log pile');assert(tw(toast)<190)}
 // ---- The weather vane shows the three days that the map does not.
 for(let h of [7,13,23]){out(['vane']);clock=day(6,14,h);tap('Weather vane');assert.equal(panel,'vane');every(layout);let shown=[0,1,2,3].map(i=>weatherPart()+i),ids=[0,1,2].map(vaneDay);for(let id of ids){assert.equal(abs(id%2),0,'Starts by day');assert(sees(new Date(partStart(id)).toLocaleDateString('en-GB',{weekday:'long'})))}assert(ids[0]<=shown[3]+1,'No gap after the map');assert(ids[0]+1>shown[3],'And no more than half a day twice');state.known=['Snail'];every(layout)}
 // ---- The nest, from the pair moving in to the chicks flying, once a year.
 {let g=out(['nestbox'],F,day(1,20));openFar();assert(!g.nest,'Not in winter');clock=day(3,2);openFar();assert.equal(g.nest.y,2026);assert(g.nest.eggs>=7&&g.nest.eggs<=10);ok1();let start=clock,coins=state.coins,xp=state.xp;
  for(let [d,s,head] of [[0,'build','A pair is moving in!'],[3,'eggs',g.nest.eggs+' eggs'],[6,'chicks','They have hatched!']]){clock=start+d*DAY;panel='';openFar();assert.equal(nestStage(),s);assert(nestFresh());every(layout);tap('Nest box');assert.equal(panel,'nest');assert(sees(head));every(layout);assert(!nestFresh());ok1();
   dismiss();startLay();arranging.pick=0;until=0;moveThing(0,X-40,farY(.5));assert.equal(toast,'Shh! Leave the nest in peace');tap('Store');assert.equal(putOut('nestbox'),1);endLay();farOn=true}
  assert.equal(state.xp,xp);clock=start+200*DAY;openFar();assert.equal(nestStage(),'flown','They wait to be seen');dismiss();tap('Nest box');assert(sees('They have flown!'));every(layout);assert.equal(state.xp-xp,xpFor.brood[0]);assert.equal(g.nest.flown,g.nest.eggs);assert.equal(state.coins,coins);dismiss();tap('Nest box');assert.equal(state.xp-xp,xpFor.brood[0],'Paid once');assert(!sees('They have flown!'));ok1();
  clock=day(4,30);g.nest.at=day(3,2);openFar();assert.equal(nestStage(),'','One family a year');clock=new Date(2027,2,20,13).getTime();openFar();assert.equal(g.nest.y,2027);assert.equal(nestStage(),'build');assert(g.nest.flown>0);ok1();
  // Without the box nobody comes, and the page has something to say in every season.
  g=out([],F,day(3,2));openFar();assert(!g.nest);for(let m of [0,3,6,9])for(let h of [13,23]){out(['nestbox'],F,day(m,14,h));nestShown='';every(()=>{T+=1.3;layout()});openNest();every(layout)}}
 // ---- The gnome is somewhere else each time, always on free ground, and goes home to be arranged.
 {clock=noon;let g=out(),i=g.lay.items.findIndex(a=>a.k==='gnome'),spotsSeen=new Set(),does=new Set();for(let q=0;q<40||does.size<5&&q<900;q++){openFar();let a=farThings().find(a=>a.k==='gnome');assert(layFits('gnome',a.x,a.y,i));spotsSeen.add([a.x,a.y].join());does.add(gnomeAt.does);draw();let b=farThings().find(a=>a.k==='gnome');assert.deepEqual([b.x,b.y],[a.x,a.y],'Still while watched');T+=9}assert(spotsSeen.size>30);assert.equal(does.size,5);
  assert.deepEqual(copy(g.lay.items[i]),{k:'gnome',x:spots.gnome[0],v:spots.gnome[1]});tap('Garden gnome');assert(tw(toast)<190);every(layout);startLay();draw();assert.equal(farThings().find(a=>a.k==='gnome').x,X+spots.gnome[0]);endLay()}
 // ---- Every state draws, everywhere.
 for(let [m,h] of [[0,22],[3,13],[6,23],[9,18]])for(let n of [0,2,4]){let g=out(useful,F,day(m,14,h));g.heap={n,at:n===4?clock-m*DAY:0,lots:n?2:0};g.pots=[null,null,n?{k:'foxglove',at:max(0,clock-n*DAY)}:null];g.nest={at:clock-n*2*DAY,y:2026,eggs:9,flown:0};state.comfort={calm:n===2};sendGnome();every(()=>{for(let q=0;q<4;q++){T+=1.9;layout()}});for(let p of ['heap','vane','newuse']){show(p);every(layout)}delete state.comfort}
 // ---- Saves, old and new.
 {clock=noon;let g=out();delete g.heap;delete g.nest;ok1();g.pots=[null,null];ok1();g.pots=[null,{k:'teasel',at:5,rich:true},null];ok1();for(let bad of [[null],[null,null,null,null],[null,{k:'teasel',at:5,rich:1}]]){g.pots=bad;assert(!valid(copy(state)))}g.pots=[null,null];
  for(let bad of [3,{n:5,at:0,lots:0},{n:0,at:-1,lots:0},{n:0,at:0,lots:4},{n:.5,at:0,lots:0}]){g.heap=bad;assert(!valid(copy(state)),JSON.stringify(bad))}delete g.heap;
  let good={at:5,y:2026,eggs:8,flown:3,done:2026,seen:'flown'};g.nest=copy(good);ok1();for(let bad of [3,{...good,eggs:40},{...good,seen:'cow'},{...good,y:-1},{...good,flown:'2'}]){g.nest=bad;assert(!valid(copy(state)),JSON.stringify(bad))}delete g.nest;ok1()}
 console.log('Phase 92 passed')
}
