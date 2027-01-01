// Phase 99: a calmer first day. When the garden opens, one new part of it at a time, a rest between pages, and closing the stage page for good.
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
 const finger=(path,hold)=>{draw();canvas.onpointerdown(ev(...path[0]));for(let i=1;i<path.length;i++)for(let q=1;q<=6;q++)canvas.onpointermove(ev(...path[i].map((v,j)=>path[i-1][j]+(v-path[i-1][j])*q/6)));if(!hold)lift(path.at(-1));draw()},lift=p=>canvas.onpointerup(ev(...p));
 const strokes=[[-20,2],[20,4],[-20,4],[20,2],[-20,3],[20,4],[-20,2],[20,4]],ok1=()=>assert(valid(copy(state)),'state is valid');
 let paid=[];{const og=gain;gain=(...a)=>{let v=og(...a);if(v)paid.push(a[0]);return v}}
 const garden=(n=0,o={})=>{shop('Snail');yard();state.yard.plots.forEach((p,i)=>{p.n=typeof n==='function'?n(i):n;p.at=clock});Object.assign(state.yard,{look:yardDay(),told:{find:true,pots:true,far:true,free:true},done:1},o);openYard();state.yard.find=null;panel='';until=0;plotFound=null;yardPops=[];paid=[];return state.yard};

 // A brand new player: menus open one at a time, one critter at home, nothing in the garden yet.
 // Every row of help has room for two lines.
 {const oh=helpRows;helpRows=(y,rows)=>{for(let [,,s] of rows)assert(wrap(s,130).length<3,'Too long: '+s);return oh(y,rows)}}
 const fresh=()=>{shop('Snail');state.slots=1;state.known=['Snail'];state.menus=newMenus();delete state.dayBook;ledger().plays=1;delete state.yard;delete state.crows;return state.tanks[0]};
 const begin=()=>{fresh();delete state.menus;state.slots=2;openYard();assert.equal(panel,'newyard');dismiss();state.yard.find=null;lull=0;return state.yard};
 const clearAll=()=>{for(let i of digPlots)while(yardJob(i))assert(workPlot(i));yardPops=[]},digAll=()=>{for(let i of digPlots)if(looseSoil(i)){assert(digUnder(i));plotFound=null}},later=h=>{clock+=h*HR;tick(clock);until=0;state.yard.find=null;state.tanks[0].chores=[]},calmly=()=>{if(state.prizes)state.prizes.news=[];state.yard.tierSeen=state.yard.tier;state.ribbons=[];panel=''};

 // ---- The garden opens with the second bay, or a third species. It used to come right after the first visitor.
 fresh();assert(helped()>0);assert.equal(menuShut('Garden'),'Open your second bay first');assert.equal(yardTip().length,0);every(()=>{openMenu();layout();dismiss()});
 state.known=['Snail','Frog'];assert(menuShut('Garden'));state.known.push('Newt');assert(menuInfo.Garden[2]());state.known=['Snail'];state.slots=2;assert(menuInfo.Garden[2]());
 // Once it has been visited it never shuts.
 state.slots=1;assert(!menuInfo.Garden[2]());yard();assert(menuInfo.Garden[2]());ok1();console.log('Opening passed');

 // ---- The work never waits. The bigger parts come one at a time, in order, each once the last has been seen.
 {let g=begin();assert(g.pace&&!g.pace.open.length);clearAll();assert.equal(plotsClear(),9);digAll();assert.equal(dugPlots().length,9);ok1();calmly();
  assert.equal(g.pace.open.length,0);assert(!crowsCome()&&!farOpen()&&!potsOpen()&&!bedsOpen()&&!townOpen());assert.equal(yardNote(),'');
  // Everything that is still to come says so, on every size of screen.
  every(()=>{panel='';layout();show('yardhelp');layout();dismiss()});show('yardhelp');for(let s of ['Once the soil settles','Two pots will be put out','Look again later','The first seeds come soon'])assert(sees(s),s);dismiss();
  draw();tap('Dug plot 1');assert.equal(panel,'');assert.equal(toast,soilRests);assert(!has('Plant plot 1'));assert(!plantPlot(0,'flowers'));tap('The far end is shut');assert.equal(toast,'The old gate is stiff. Try again later');assert(!farOn);assert(!has('Empty pot 1')&&!has('Meet the crows'));
  every(()=>{for(let i=0;i<helpBook.length;i++){openChapter(i);layout();dismiss()}scene='yard'});
  later(2);assert.equal(g.pace.open.length,0);later(1.01);assert.deepEqual([...g.pace.open],['grow']);scene='yard';calmly();assert.equal(yardNote(),'grow');assert(has('Plant plot 1'));every(layout);
  // It waits for as long as the last one has not been looked at.
  later(99);assert.deepEqual([...g.pace.open],['grow']);scene='yard';calmly();seeYard('grow');assert.equal(panel,'growpick');tap('Later');assert(!panel);later(.1);assert.deepEqual([...g.pace.open],['grow','far']);
  assert(farOpen()&&!crowsCome()&&!potsOpen());scene='yard';calmly();assert.equal(yardNote(),'far');seeYard('far');assert.equal(panel,'newfar');dismiss();later(1);assert(!crowsCome(),'A gap after each');later(2.1);assert(crowsCome()&&!potsOpen());ok1();
  crowBook();later(3.1);assert(potsOpen()&&!bedsOpen());scene='yard';farOn=false;calmly();assert.equal(yardNote(),'pots');seeYard('pots');dismiss();later(3.1);assert(bedsOpen());assert.equal(g.pace.open.length,5);ok1();
  later(99);assert.equal(g.pace.open.length,5);let kept=restoreWorld(copy(state));assert.equal(kept.yard.pace.open.length,5)}
 // A part that the garden is not ready for is passed over, and comes when it is.
 {let g=begin();for(let i of digPlots.slice(0,3))while(yardJob(i))workPlot(i);later(4);assert.deepEqual([...g.pace.open],['pots']);(g.told??={}).pots=true;digAll();assert.deepEqual([...g.pace.open],['pots']);later(4);assert.deepEqual([...g.pace.open],['pots','grow']);ok1();
  // A clock that was put back does not hold it up for longer than one gap.
  g.told.grow=true;for(let i of digPlots.slice(3))while(yardJob(i))workPlot(i);clock-=9*DAY;tick(clock);assert(g.pace.at<=clock);later(3.1);assert(farOpen())}
 console.log('One part at a time passed');

 // ---- A garden from before has no pace, and everything in it stays open.
 {let g=garden(3,{dug:[...digPlots]});assert.equal(g.pace,undefined);assert(farOpen()&&crowsCome()&&potsOpen()&&bedsOpen()&&partOpen('grow'));assert(plantPlot(0,'veg'));settlePace();assert.equal(g.pace,undefined);state=restoreWorld(copy(state));openYard();assert.equal(state.yard.pace,undefined);ok1()}
 for(let pace of [{},{at:-1,open:[]},{at:1,open:['x']},{at:1,open:['grow','grow']},{at:1,open:'grow'},7]){begin();state.yard.pace=pace;assert(!valid(copy(state)),JSON.stringify(pace))}
 console.log('Older gardens passed');

 // ---- However the stage page is closed, it does not come back.
 for(let how of ['×','Lovely!']){let g=garden(i=>i<1?3:0);for(let i of [3,4])while(yardJob(i))workPlot(i);yardPops=[];lull=0;T+=9;until=0;draw();assert.equal(panel,'gardenup');tap(how);assert.equal(g.tierSeen,g.tier);for(let i=0;i<5;i++){T+=2;clock+=9000;until=0;draw();assert.equal(panel,'')}}
 for(let how of ['×','Get digging']){let g=garden(3);delete g.told.free;openYard();assert.equal(panel,'gardennews');tap(how);assert(g.told.free);openYard();assert.equal(panel,'')}
 console.log('Closing passed');

 // ---- A minute to look around between pages that come by themselves, once the first visitor has been helped.
 {shop('Snail');state.menus={open:keys(menuInfo),fresh:[],news:['Reserve'],at:clock-9*HR,guest:{n:3,at:clock}};state.intro=Object.fromEntries(keys(intros).map(k=>[k,clock-9*HR]));lull=0;until=0;state.rankUp=2;draw();assert.equal(panel,'rankpage');clock+=20000;dismiss();for(let i=0;i<5;i++){clock+=9000;T+=9;until=0;draw();assert.equal(panel,'','Too soon')}clock+=16000;until=0;draw();assert.equal(panel,'menunews');dismiss();ok1();
  // The first steps of a new game follow straight on.
  shopData().regulars=[0,0,0,0,0,0];lull=0;panel='menunews';state.menus.news=[];dismiss();assert(calm())}
 console.log('Rests passed');
}
