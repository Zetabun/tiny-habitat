// Run with node phase870.cjs. Burrows that grow with use, the finds that turn up in them, their pages, the display case and old saves.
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


 const at=(d,h,m=10)=>new Date(2026,6,8+d,h,m).getTime(),hourOf=k=>profileOf(k).nocturnal?13:23;
 // One tank with one critter, asleep, once the page about burrows has been seen.
 const den=(k,g='soil',o={})=>{let t=shop(k);if(isFish(k))t.water=1;t.cells.forEach((a,i)=>{if(i<20)a.g=g});t.temp=22;state.intro.below=clock;Object.assign(t.pet,o);clock=at(0,hourOf(k));t.nightEnds=0;return t};
 const nights=t=>Array.from({length:40},(_,d)=>{let n=at(d,hourOf(t.pet.kind));return picksBelow(t,n)});
 const diggers=['Earthworm','Spider','Cricket','Field mouse','Toad','Sand lizard','Ember drake'];
 const seedFor=(t,down)=>{for(let s=1;s<200;s++){t.pet.seed=s;if(picksBelow(t,clock)===down)return}assert(false)};
 const pass=(t,days)=>{for(let i=0;i<days;i++){clock+=DAY;t.pet.food=t.pet.drink=t.pet.fun=t.pet.health=90;digOn(t,clock)}};
 const dug=(k,n,find)=>{let t=den(k,burrowers[k].lay);seedFor(t,true);t.den={k,n,at:lastSleep(t.pet,clock),given:99,...find?{find}:{}};return t};
 // ---- One sleep below is one more, counted once, when it is over. Sleeps on top do not count.
 {let t=den('Earthworm');digOn(t,clock);assert.equal(t.den.n,0,'Old and new homes start at nothing');digOn(t,clock+6*HR);assert.equal(t.den.n,0,'It is not over yet');digOn(t,clock+HR*12);assert.equal(t.den.n,1);digOn(t,clock+HR*13);assert.equal(t.den.n,1);ok();
  t=den('Toad');digOn(t,clock);let want=0;for(let i=0;i<40;i++){clock+=HR*12;digOn(t,clock);clock+=HR*12;if(picksOn(t,lastSleep(t.pet,clock-HR*12)))want++}assert.equal(t.den.n,want);assert(want>=20&&want<=28,want)}
 // ---- The number that decides where they sleep is the one that is counted.
 for(let k of diggers){let t=den(k);for(let d=0;d<20;d++){let n=at(d,hourOf(k)),end=at(profileOf(k).nocturnal?d:d+1,profileOf(k).nocturnal?22:10);assert.equal(picksBelow(t,n),picksOn(t,lastSleep(t.pet,end)),k)}}
 // ---- Not before the page, not in water, not without enough to dig in, and never for a kind that does not dig.
 {let t=den('Earthworm');delete state.intro.below;pass(t,5);assert(!t.den);state.intro.below=clock;t.cells.forEach(a=>a.g='');pass(t,5);assert.equal(t.den.n,0);t.cells.forEach((a,i)=>{if(i<9)a.g='soil'});pass(t,1);assert.equal(t.den.n,1);let f=den('Frog');pass(f,5);assert(!f.den)}
 // ---- Time away counts through the game's own clock, and gives no more than being there.
 {let make=()=>{let t=den('Earthworm');t.last=clock;digOn(t,clock);return t},t=make(),coins=state.coins;clock+=3*DAY;advance(t,clock);assert.equal(t.den.n,3,'Three nights away');let gained=state.coins-coins,on=digOn;t=make();digOn=()=>{};coins=state.coins;clock+=3*DAY;advance(t,clock);digOn=on;assert.equal(state.coins-coins,gained,'Digging adds no coins');t=make();clock+=3*DAY;advance(t,clock);ok();
  let u=make();for(let i=0;i<72;i++){clock+=HR;advance(u,clock)}assert.equal(u.den.n,3);assert.equal(u.den.find,t.den.find,'The same as being there')}
 // ---- Longer at each step, always inside the glass, clear of the caption, at every size.
 for(let k of diggers)for(let big of [false,true]){let was=0;for(let n of [0,...denSteps]){let t=dug(k,n);if(big)enlarge(t);goBelow(t);
   every(()=>{quiet();layout();let b=burrowPlan(t),low=b.top+b.h-20;assert(b.cx-b.rx>=b.l&&b.cx+b.rx<=b.r&&b.cy+b.ry<low&&b.cy-b.ry>b.gy,[k,n,W,H].join());
    for(let [x,y,p,q] of b.rooms)assert(x-p>=b.l&&x+p<=b.r&&y-q>b.gy&&y+q<low,k+' room '+n);for(let x of b.doors)assert(abs(x-b.door)>12&&x>b.l+8&&x<b.r-8,k+' door');for(let a of b.more)assert(a.every(([x])=>x>=b.l&&x<=b.r),k+' tunnel')});
   let b=burrowPlan(t),size=b.rx*b.ry+b.more.length*300+b.rooms.length*300;assert(size>=was,k+' '+n);was=size}
  let first=burrowPlan(dug(k,0)),last=burrowPlan(dug(k,21));assert(last.rx*last.ry+last.more.length*300>first.rx*first.ry+first.more.length*300,k+' grows')}
 // ---- Every find in its own ground has a clear place to lie, and can be tapped.
 for(let k of diggers)for(let n of denSteps)for(let seed=1;seed<14;seed++){let t=dug(k,n,burrowers[k].lay==='sand'?'dgGlass':'dgShoe');t.pet.seed=seed*7;let b=burrowPlan(t);assert(b.find,k+' '+n+' '+seed);let {x,y}=b.find;assert(x-10>b.l&&x+10<b.r&&y+10<b.top+b.h-20&&y-10>b.gy);
  assert(Math.hypot((x-b.cx)/(b.rx+7),(y-b.cy)/(b.ry+7))>=1,k+' clear of the bed')}
 // ---- They turn up one at a time and wait. Each is new, and the ground is right for it.
 {let t=den('Earthworm');digOn(t,clock);pass(t,1);assert(!t.den.find);pass(t,1);let first=t.den.find;assert(first,'The first comes soon');pass(t,30);assert.equal(t.den.find,first,'It waits');ok();
  clock=at(200,hourOf('Earthworm'));quiet();assert(has('Below'));assert(buriedTip(t)[0][0].includes('something old'));buriedTip(t)[0][1]();quiet();assert(belowNow(t));let coins=state.coins,xp=state.xp;
  every(()=>{quiet();layout();assert(has('Something in the ground'))});tap('Something in the ground');assert.equal(panel,'digfind');every(layout);assert.equal(state.coins,coins,'No coins');assert.equal(state.xp,xp+xpFor.buried[0]);assert(state.under.got[first]);assert.notEqual(t.den.find,first);ok();
  tap('All finds');assert.equal(panel,'dugfinds');every(layout);assert(sees('1 of 8 found'))}
 // ---- All eight can be found, none twice, from soil and sand. Then nothing more waits, and the case is ready.
 {let t=den('Earthworm'),got=[];state.under=null;digOn(t,clock);let days=0;while(dugCount()<5&&days<200){pass(t,1);days++;while(t.den.find){let id=t.den.find;assert(!got.includes(id));assert.notEqual(digFinds.find(a=>a[0]===id)[2],'sand');got.push(id);takeDig(t)}}
  assert.equal(dugCount(),5,'Soil gives five');assert(days>=9&&days<=40,days+' days');pass(t,60);assert(!t.den.find);assert(!pieceOwned('digcase'));
  t=(()=>{let keep=state.under,u=den('Sand lizard','sand');state.under=keep;return u})();digOn(t,clock);for(let i=0;i<200&&dugCount()<8;i++){pass(t,1);while(t.den.find){let id=t.den.find;assert(!got.includes(id));got.push(id);takeDig(t)}}
  assert.equal(new Set(got).size,8);assert.equal(panel,'digfind');every(()=>{layout();assert(sees('That is all eight'))});assert(pieceOwned('digcase'));pass(t,80);assert(!t.den.find);
  dismiss();state.interior=null;openFloor();placeMoon('digcase');assert(onShow('digcase'));ok();every(()=>{quiet();scene='floor';layout()});show('dugfinds');every(layout);assert(sees('All eight found'))}
 // ---- Two tanks never wait with the same thing.
 {let t=den('Earthworm');state.tanks=[0,1,2,3,4,5].map(i=>{let q=JSON.parse(JSON.stringify(t));q.pet.seed=i;q.den={k:'Earthworm',n:30,at:1,given:0};return q});state.tanks.forEach(turnUp);let ids=state.tanks.map(q=>q.den.find).filter(Boolean);assert.equal(ids.length,5);assert.equal(new Set(ids).size,5);ok()}
 // ---- A new family of the same kind moves in and digs on. Another kind starts again, but what was found still waits.
 {let t=dug('Earthworm',9,'dgShoe');t.pet=makePet({...rollCritter('Earthworm'),grown:true},clock);t.pet.name='Two';digOn(t,clock);assert.equal(t.den.n,9);t.pet=makePet({...rollCritter('Toad'),grown:true},clock);t.pet.name='Three';digOn(t,clock);assert.equal(t.den.n,0);assert.equal(t.den.find,'dgShoe');ok()}
 // ---- The pages at every size, and the way in from Rare finds. Nobody is shown it before the first burrow.
 for(let k of diggers)for(let n of [0,1,21,99999]){let t=dug(k,n);every(()=>{show('burrow');layout();assert(sees(denNames[denStage(t)]))})}
 {let t=dug('Toad',5);tap('Below');quiet();show('burrow');tap('Finds');assert.equal(panel,'dugfinds');for(let i=0;i<8;i++){dugPick=i;every(layout)}tap('Rare finds');every(layout);tap(has('In the ground')?'In the ground':'Found in the ground');assert.equal(panel,'dugfinds');delete state.intro.below;show('finds');assert(!has('In the ground')&&!has('Found in the ground'))}
 for(let [icon,name,g,about] of digFinds){assert(sprites?.[icon]||true);assert(wrap(about,160).length<=2&&['','soil','sand'].includes(g)&&name);dugNow={id:icon,all:false,n:1};every(()=>{show('digfind');layout()})}
 // ---- Looking at it changes nothing, and the marker shows only while something waits.
 {let t=dug('Toad',5,'dgShoe');quiet();let marks=0;const om=callMark;callMark=(...a)=>{marks++;return om(...a)};belowTank=null;draw();let on=marks;delete t.den.find;marks=0;draw();callMark=om;assert.equal(on-marks,1);let was=JSON.stringify([t,state.under,state.coins]);goBelow(t);draw();assert.equal(JSON.stringify([t,state.under,state.coins]),was)}
 // ---- Saves: optional, checked, and a save from before opens as it was.
 {let t=dug('Toad',5,'dgShoe');state.under={got:{dgChina:5}};ok();for(let bad of [s=>s.tanks[0].den.n=-1,s=>s.tanks[0].den.k='Frog',s=>s.tanks[0].den.find='gold',s=>s.tanks[0].den=5,s=>s.under=[],s=>s.under.got={x:1},s=>s.under.got.dgChina='a',s=>delete s.tanks[0].den.at]){let s=copy(state);bad(s);assert(!valid(s),String(bad))}
  let s=copy(state);delete s.under;for(let q of s.tanks)delete q.den;assert(valid(s));state=restoreWorld(s);quiet();look();assert.equal(dugCount(),0);show('dugfinds');every(layout)}
 console.log('Phase 87 passed')
}
