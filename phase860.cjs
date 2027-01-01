// Run with node phase860.cjs. Burrows: who digs, when they sleep below, the side view, and its pages.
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
 const diggers=['Earthworm','Spider','Cricket','Field mouse','Toad','Sand lizard','Stag beetle','Slow worm','Jerboa','Ember drake'];
 // ---- Only the kinds that really dig, each with somewhere to be and a fact that fits its box.
 {assert.equal(keys(burrowers).join(),diggers.join());for(let k of diggers){let b=burrowers[k];assert(species[k]&&['soil','sand'].includes(b.lay)&&b.home&&b.fact);assert(wrap(b.fact,130).length<=3,k+' fact is too long')}
  for(let k of keys(species))if(!diggers.includes(k)){let t=den(k);assert(!burrowOf(t),k);assert(!sleepsBelow(t),k);assert(!motion(t,false).under,k)}}
 // ---- Two always go down. The rest choose, never the same for long, and do not change their mind at midnight.
 for(let k of diggers){let t=den(k),list=nights(t),down=list.filter(Boolean).length;
  if(burrowers[k].always)assert.equal(down,40,k);else{assert(down>=20&&down<=28,k+' '+down);let run=1,most=1;for(let i=1;i<40;i++){run=list[i]===list[i-1]?run+1:1;most=max(most,run)}assert(most<=4,k+' '+most)}
  if(!profileOf(k).nocturnal)for(let d=0;d<30;d++)assert.equal(picksBelow(t,at(d,23,50)),picksBelow(t,at(d+1,5)),'The same all night');
  else for(let d=0;d<30;d++)assert.equal(picksBelow(t,at(d,9,30)),picksBelow(t,at(d,20,30)),'The same all day')}
 const add=(t,n)=>{let p=makePet({...rollCritter(t.pet.kind),grown:true,seed:n.length,moonlit:false},clock-9*DAY);Object.assign(p,{name:n,breed:t.pet.breed||0,feeds:3,gender:t.pet.gender==='Male'?'Female':'Male'});routine(t,p);initLife(p);t.mate=p;return t};
 // ---- A pair goes together, whichever of them is picked.
 {let t=den('Field mouse');add(t,'Bo');t.mate.seed=77;t.pet.seed=400;for(let d=0;d<30;d++){let n=at(d,hourOf('Field mouse')),a=picksBelow(t,n);[t.pet,t.mate]=[t.mate,t.pet];assert.equal(picksBelow(t,n),a)}}
 const seedFor=(t,down)=>{for(let s=1;s<200;s++){t.pet.seed=s;if(picksBelow(t,clock)===down)return}assert(false)};
 // ---- Too little to dig in, not told yet, awake, or in a photo or a game: it is on top.
 {let t=den('Earthworm');assert(motion(t,false).under);assert.equal(doing(t),'Asleep below');
  picturing=true;assert(!motion(t,false).under);picturing=false;
  delete state.intro.below;assert(!sleepsBelow(t));assert(!has('Below'));state.intro.below=clock;
  t.cells.forEach((a,i)=>{a.g=i<2?'soil':''});assert(!canDig(t)&&!motion(t,false).under&&!has('Below'));assert(digTip(t)[0][0].includes('three tiles'));digTip(t)[0][1]();assert.equal(panel,'shop');quiet();
  t.cells[2].g='coir';assert(canDig(t)&&!digTip(t).length);clock=at(0,23);assert(!motion(t,false).under,'Up at night');quiet();assert(has('Below'))}
 // ---- The first time, a page explains it, but only when somebody is down there to see.
 {let t=den('Toad');delete state.intro.below;seedFor(t,false);assert(!belowReady());seedFor(t,true);assert(belowReady());
  every(()=>{show('belownews');layout();assert(sees('Gone underground!'))});t.pet.name='Bartholomew Longnm';every(()=>{show('belownews');layout()});t.pet.name='Mo';
  state.intro.below=clock;show('belownews');tap('Take a look');assert.equal(panel,'');assert(belowNow(t));assert(has('Above'))}
 // ---- Down by the button or the mound, up again, at every size and in both tank sizes. Looking changes nothing.
 for(let k of diggers)for(let big of [false,true]){let t=den(k,burrowers[k].lay);seedFor(t,true);if(big)enlarge(t);belowTank=null;quiet();look();let was=JSON.stringify([t,state.coins,state.xp,state.stats]);
  every(()=>{belowTank=null;quiet();layout();assert(has('Below'),k);goBelow(t);quiet();layout();let s=look();assert(s.includes('asleep'),k+': '+s);
   let b=burrowPlan(t);assert(b.cx-b.rx>=b.l&&b.cx+b.rx<=b.r&&b.cy-b.ry>b.gy&&b.cy+b.ry<b.top+b.h-20,k+' fits');assert(b.path.every(([x])=>x>=b.l&&x<=b.r))});
  tap('Above');assert(!belowNow(t));look();assert.equal(JSON.stringify([t,state.coins,state.xp,state.stats]),was,k);ok()}
 // ---- A family fits in one bed, and a tap opens the one tapped.
 {let t=den('Field mouse');t.pet.name='Moss';add(t,'Fern');t.mate.grown=true;seedFor(t,true);goBelow(t);quiet();assert(sees('Moss & Fern are asleep'));let b=burrowPlan(t);assert.equal(b.folk.length,2);
  tap('Fern');assert.equal(panel,'pet');assert.equal(t.pet.name,'Fern');quiet();tap('Look at the burrow');assert.equal(panel,'burrow');every(layout);tap('Back to the burrow');assert(belowNow(t))}
 // ---- Awake or sleeping on top, the room is empty and the note says so.
 {let t=den('Toad');seedFor(t,false);goBelow(t);quiet();assert(sees('Sleeping above today'));clock=at(0,23);assert(sees('is up above'));
  // Tools, Watch and other tanks show the surface.
  tool='soil';assert(!belowNow(t));tool='';watching=true;assert(!belowNow(t));watching=false;assert(belowNow(t));t.cells.forEach(a=>a.g='');assert(!belowNow(t),'The ground is gone')}
 // ---- The page about each burrow.
 for(let k of diggers){let t=den(k,burrowers[k].lay);every(()=>{show('burrow');layout();let s=look();assert(s.includes(burrowers[k].home)&&s.includes('In real life'));assert.equal(s.includes('Always'),!!burrowers[k].always)})}
 // ---- A big fish in cold water has five needs. They still leave the button on its new home's page clear.
 {const os=stats;stats=(...a)=>({...os(...a),deg:2});let five=[];
  for(let k of keys(species)){shop('Frog');let t=newTank(clock);if(isFish(k))t.water=1;if(isSea(k))t.salt=true;let n=eggNeeds(k,stats(t)).length;assert(n<=5&&(n<5||isFish(k)),k+' '+n);if(n<5)continue;five.push(k);
   caughtOne(k);carryID=0;state.tanks[0]=t;every(()=>{show('critter');homeBay=0;critterTab=1;let rows=[];const of=frame;frame=(x,y,w,h,...a)=>{if(w===170&&(h===16||h===20))rows.push(y+h);return of(x,y,w,h,...a)};layout();frame=of;
    let low=max(...rows),under=hits.filter(h=>h.w===170&&h.h===30);assert(new Set(rows).size>=5,k);assert(under.length&&under.every(h=>h.y>=low),k+' '+low+' '+under.map(h=>h.y))})}
  stats=os;assert(five.includes('Perch'),'Some have five')}
 // ---- The shelves show a heap, not the sleeper, in the bays and on the shop floor.
 {let t=den('Toad');state.interior=null;openFloor();for(let down of [true,false]){seedFor(t,down);for(let s of ['bays','floor']){quiet();scene=s;let toads=0;const op=petSprite;petSprite=(p,...a)=>{if(p===t.pet)toads++;return op(p,...a)};look();petSprite=op;assert.equal(toads>0,!down,s+' '+down)}}}
 // ---- Every page of the credits still fits its box.
 {let h=credits.map(([,l])=>l.reduce((u,a)=>u+11*wrap(a,150).length+6,9)-6);assert(max(...h)<=190,'Credits heights '+h)}
 // ---- An old save needs nothing: nobody goes below before the page.
 {let t=den('Earthworm');delete state.intro.below;let s=copy(state);assert(valid(s));state=restoreWorld(s);assert(!motion(state.tanks[0],false).under)}
 console.log('Phase 86 passed')
}
