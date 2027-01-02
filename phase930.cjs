// Run with node phase930.cjs. Guests that come for the things put out at the far end of the garden.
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
 const here=()=>guestsHere(true).filter(k=>callers[k]&&yardGuests[k][1]());
 // Each guest: the piece, then a time when it comes and times when it does not.
 const when={'House sparrow':['hedge',[0,13],[6,23]],'Peacock butterfly':['lavender',[6,13],[0,13],[6,23]],Fieldfare:['tree',[0,13],[6,13],[0,23]],'Common toad':['compost',[8,23],[0,23],[8,13]],'Stag beetle':['logpile',[5,'Dusk'],[5,13],[8,'Dusk']],Wren:['nestbox',[0,23],[6,23],[0,13]]};
 const hourOf=(m,h)=>{if(h!=='Dusk')return h;for(let q=15;q<23;q+=.25){clock=new Date(2026,m,14,floor(q),q%1*60).getTime();if(clockPhase()==='Dusk')return q}assert.fail('no dusk')};
 const go=(list,[m,h])=>{let q=hourOf(m,h),g=out(list,m,floor(q));clock=new Date(2026,m,14,floor(q),q%1*60).getTime();g.tidy=jobDay();return g};
 assert.deepEqual(keys(when).sort().join(),keys(callers).filter(k=>!feedBirds[k]).sort().join());
 for(let [k,[piece,yes,...no]] of Object.entries(when)){
  go([],yes);assert(!here().includes(k),k+' needs its piece');for(let n of no){go([piece],n);assert(!here().includes(k),k+' '+n)}
  let g=go([piece],yes),coins=state.coins,xp=state.xp;assert(here().includes(k),k);g.lay.items=[];assert(!here().includes(k),'Not from the shed');g=go([piece],yes);coins=state.coins;xp=state.xp;
  for(let q of guestsHere(true))if(q!==k)g.seen[q]=clock;draw();xp=state.xp;coins=state.coins;assert.equal((T=22*7+1,yardGuest(true)),k,'New faces first');every(()=>{for(let q=0;q<8;q++){T=22*7+1+q*1.9;layout()}});
  T=22*7+1;draw();tap('Look at the '+k.toLowerCase());assert.equal(panel,'guest');assert(sees(k));every(layout);assert.equal(g.seen[k],clock);assert.equal(state.xp-xp,xpFor.guest[0]);assert.equal(state.coins,coins);meetGuest(k);assert.equal(state.xp-xp,xpFor.guest[0],'Once');dismiss();draw();ok1();
  // It lands on the thing it came for, wherever that has been put.
  let a=g.lay.items[0],where=()=>callerSpot(k,3).slice(0,2),one=where();a.x-=9;assert.equal(where()[0],one[0]-9);a.x+=9;
  state.comfort={calm:true};let still=JSON.stringify(callerSpot(k,1));assert.equal(JSON.stringify(callerSpot(k,1)),still);every(layout);delete state.comfort}
 // A pair on eggs keeps its box: no wren sleeps in it.
 {let g=go(['nestbox'],[0,23]);g.nest={at:clock-DAY,y:2026,eggs:8,flown:0};assert(!here().includes('Wren'))}
 // More than one place: they take turns.
 {let g=go(['hedge','picket'],[6,13]),xs=new Set();for(let q=0;q<4;q++){T=q*22+1;xs.add(floor(callerSpot('House sparrow',0)[0]/60))}assert(xs.size>1)}
 // ---- Old friends: only those already met, by day, on a real piece, and never on the main guest's own.
 {let all=['hedge','picket','lavender','tree','bench','arch','sunrow'],g=go(all,[6,13]);for(T=0;T<200;T+=3)assert.equal(friendNow(),null,'Strangers stay away');for(let k of keys(friends))g.seen[k]=1;
  draw();let who=new Set(),coins=state.coins,xp=state.xp;for(T=0;T<900;T+=3){let a=friendNow(),main=yardGuest(true);if(!a)continue;who.add(a[0]);assert.notEqual(a[0],main);assert(friends[a[0]].includes(a[3]));assert(!callers[main]?.includes(a[3]));assert(isOut(a[3]))}
  assert.deepEqual([...who].sort(),['Blackbird','Bumblebee','Robin','Song thrush']);for(T=0;T<200;T+=2.3)layout();for(T=0;!friendNow();T++);let k=friendNow()[0];draw();tap('Look at the '+k.toLowerCase()+' again');assert.equal(panel,'guest');assert(sees(k));assert.equal(state.coins,coins);assert.equal(state.xp,xp);ok1();dismiss();
  g=go(all,[9,13]);g.seen.Goldfinch=1;who=new Set();for(T=0;T<300;T+=3)who.add(friendNow()?.[0]);assert(who.has('Goldfinch'));go(all,[6,23]).seen.Robin=1;for(T=0;T<200;T+=3)assert.equal(friendNow(),null,'Asleep at night');
  g=go([],[6,13]);for(let k of keys(friends))g.seen[k]=1;for(T=0;T<200;T+=3)assert.equal(friendNow(),null);T=5}
 // Nobody lands while things are being arranged.
 {let g=go(['hedge','bench'],[6,13]);g.seen.Robin=1;startLay();for(T=0;T<90;T+=4){draw();assert(!hits.some(h=>h.label.startsWith('Look at the')))}endLay();T=5}
 // ---- Shown once, after the pieces and the useful things.
 {let g=out(['hedge']);delete g.told.callers;assert(callersNew());g.told.useful=false;delete g.told.useful;assert(!callersNew());g.told.useful=true;delete g.told.arrange;assert(!callersNew());g.told.arrange=true;every(layout);assert(sees('New'));draw();hits.find(h=>h.label.startsWith('Guests')).fn();assert.equal(panel,'callers');every(layout);ok1();tap('See the guests');assert.equal(panel,'guests');dismiss();draw();hits.find(h=>h.label.startsWith('Guests')).fn();assert.equal(panel,'guests');assert(!callersNew())}
 for(let k of keys(when)){assert(wrap(yardGuests[k][2],134).length<3,k+' hint');assert(!yardGuests[k][2].includes(k));assert(wrap(yardGuests[k][3],164).length<5,k)}
 {out([]);for(let k of pieceIds){openYardShop(yardPieces[k][6]);yardPick=k;every(layout);assert(wrap(yardPieces[k][7],164).length<3,k+' text')}}
 console.log('Phase 93 passed')
}
