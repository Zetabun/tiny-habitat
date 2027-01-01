// Phase 102.1: a first home for fish. Bay 4 opens with two kinds of fish, and a fish that waits is not forgotten.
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
 const swipe=(path,hold)=>{draw();canvas.onpointerdown(ev(...path[0]));for(let i=1;i<path.length;i++)for(let q=1;q<=6;q++)canvas.onpointermove(ev(...path[i].map((v,j)=>path[i-1][j]+(v-path[i-1][j])*q/6)));if(!hold)lift(path.at(-1));draw()},lift=p=>canvas.onpointerup(ev(...p));
 const strokes=[[-20,2],[20,4],[-20,4],[20,2],[-20,3],[20,4],[-20,2],[20,4]],ok1=()=>assert(valid(copy(state)),'state is valid');
 let paid=[];{const og=gain;gain=(...a)=>{let v=og(...a);if(v)paid.push(a[0]);return v}}
 const carry=(...k)=>{state.wild.carrier=[];return k.map(a=>{let p=caughtOne(a);p.name='';return p})},word=()=>fishTip()[0]?.[0]||'';
 // ---- Bay 4: two kinds of fish, or a Best friend as before. It costs the same.
 shop('Snail','Frog','Toad');state.slots=3;state.awards=[];state.known=['Snail','Frog','Hedgehog','Cricket','Gecko','Toad','Newt','Spider'];state.coins=5000;
 assert(fishOpen()&&!bayReady(3));assert.equal(nextGoal().s,'Find two kinds of fish to unlock bay 4.');nextGoal().go();assert.equal(panel,'fishnews');openBay(3);assert(sees('Find two kinds of fish (0/2)')&&sees('Best friend'));
 state.known.push('Minnow');assert(!bayReady(3));openBay(3);assert(sees('(1/2)'));state.known.push('Perch');assert(bayReady(3));openBay(3);assert(sees('You have found two kinds of fish!'));every(layout);
 tap('Unlock bay');assert.equal(state.slots,4);assert.equal(state.coins,4300);assert.equal(panel,'newtank');ok();
 state.slots=3;state.known=['Snail'];assert(!bayReady(3));state.awards=['Best friend'];assert(bayReady(3),'the old way still works');openBay(3);assert(sees('You raised a Best friend!'));state.awards=[];
 // Before fish can be kept, nobody is told about them.
 state.known=['Snail','Frog'];for(let t of state.tanks)delete t.water;openBay(3);assert(!sees('fish')&&sees('Raise a Best friend'));

 // ---- A new bay offers a water tank, but only when a fish waits and there is no water tank yet.
 shop('Snail','Frog');state.slots=3;state.coins=300;carry('Toad');bayID=2;show('newtank');assert(!has('Buy a water tank'));assert(sees('toad'));
 carry('Toad','Minnow');show('newtank');assert(has('Buy a water tank')&&has('Buy tank')&&sees('Your minnow is waiting'));every(layout);
 tap('Buy a water tank');assert.equal(state.tanks.length,3);assert.equal(state.coins,300-TANK-WATERTANK);assert.equal(tank().water,1);assert.equal(scene,'home');ok();
 carry('Minnow');assert(!fishWaits(),'there is a water tank now');assert(!fishHome());
 // A dry tank can still be bought, and too few coins say so without charging.
 shop('Snail','Frog');state.slots=3;state.coins=60;carry('Minnow');bayID=2;show('newtank');tap('Buy a water tank');assert.equal(state.tanks.length,2);assert.equal(state.coins,60);assert(toast.includes('50 more coins'));
 every(layout);state.coins=12345;every(layout);tap('Buy tank');assert.equal(state.tanks.length,3);assert(tank().water==null);

 // ---- The reminder: an empty tank first, then a bay with room, and silence when there is nowhere.
 shop('Snail','Frog');state.guide=true;state.slots=2;let [fin]=carry('Minnow');assert(!fishHome(),'nowhere to put it');
 state.slots=3;assert(word().includes('Bay 3 has room'));fishTip()[0][1]();assert.equal(panel,'newtank');
 state.tanks.push(newTank(clock));fin.name='Fin';assert.equal(word(),'Fin needs a water tank. Bay 3 is empty. Tap here.');fishTip()[0][1]();assert.equal(state.current,2);assert.equal(panel,'watertank');
 assert(boardRows().some(a=>a[2]==='Fin needs a water tank. Bay 3 is empty.'),'it is on the Today board');assert(!boardRows().some(a=>a[2].includes('in your carrier can move in')),'and only once');
 // Somebody else's half-built home is left alone.
 state.tanks[2].cells[3].g='soil';assert(!fishHome());state.tanks[2].cells[3]={};state.tanks[2].egg={at:1};assert(!fishHome());delete state.tanks[2].egg;
 state.tanks[2].water=1;assert(!fishHome());state.wild.carrier=[];state.tanks[2].water=0;assert(!fishHome());
 console.log('Phase 102.1 passed')
}
