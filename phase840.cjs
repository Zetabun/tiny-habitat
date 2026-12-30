// Run with node phase840.cjs. Barrel or jug: which one each pour comes from, the choice on every page, and old saves.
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


 const set=(barrel,jug,kind='Frog')=>{let t=shop(kind,'Snail');state.barrel=barrel;t.bag.water=jug;delete state.pour;state.drunk=true;for(let a of t.cells){delete a.w;delete a.dry}for(let p of residents(t))p.drink=20;return t},has2=()=>[state.barrel,tank().bag.water];
 // Every way to use a pour.
 const uses={
  water:t=>assert(place(t,'water',5,clock)),
  drink:t=>{t.pet.drink=20;assert.equal(drinkFrom(t),'pour');assert(giveDrink(t))},
  mister:t=>{t.help={mist:{on:true,level:helperInfo.find(q=>q[0]==='mist')[4]-1,n:0,work:0,at:0}};fillHelper(t,'mist')}
 };
 for(let [name,use] of keys(uses).map(k=>[k,uses[k]])){
  let t=set(2,8);use(t);assert.deepEqual(has2(),[1,8],name+' takes the free water first');
  t=set(2,8);state.pour='jug';use(t);assert.deepEqual(has2(),[2,7],name+' takes the jug when asked');
  t=set(0,8);use(t);assert.deepEqual(has2(),[0,7],name+' falls back to the jug');
  t=set(2,0);state.pour='jug';use(t);assert.deepEqual(has2(),[1,0],name+' falls back to the barrel');assert.equal(state.pour,'jug','and remembers');ok()
 }
 {let t=set(2,8,'Perch');t.soiling=60;assert(changeWater(t));assert.deepEqual(has2(),[1,8]);t.soiling=60;state.pour='jug';assert(changeWater(t));assert.deepEqual(has2(),[1,7]);
  t=set(0,0);assert(!spendWater(t));assert.equal(pourFrom(t),'');assert.deepEqual(has2(),[0,0]);assert(!place(t,'water',5,clock));assert.deepEqual(has2(),[0,0],'nothing goes below zero')}
 // A pond that needs more than one source has left.
 {let t=set(2,8);for(let i of [40,41])t.cells[i]={};t.bag.pond=1;t.cells[40]={o:'pond',w:0};quickWater(t,40);assert.equal(t.cells[40].w,6);assert.deepEqual(has2(),[0,4]);ok()}
 // ---- The choice shows on each page, only when there is one, and fits every screen.
 const pages={tool:t=>{panel='';tool='water'},drink:t=>{panel='';tool='drink'},dish:t=>{t.cells[30]={o:'dish',w:0};focusTile=30;show('object')},soil:t=>{focusTile=6;show('object')},pond:t=>{t.cells[40]={o:'pond',w:2,dry:clock+DAY};focusTile=40;show('object')}};
 for(let name of keys(pages))every(()=>{
  let t=set(12,28);pages[name](t);layout();assert(has('Use the jug')&&has('Use the rain barrel'),name);
  tap('Use the jug');assert.equal(state.pour,'jug');assert.equal(pourFrom(t),'jug');tap('Use the rain barrel');assert.equal(pourFrom(t),'barrel');ok();assert.deepEqual(has2(),[12,28],'choosing costs nothing');assert(sees('Barrel')&&sees('Jug'),name);
  for(let [b,j] of [[0,8],[2,0],[0,0]]){t=set(b,j);pages[name](t);layout();assert(!has('Use the jug'),name+' has no choice with '+[b,j])}
 });
 every(()=>{let t=set(12,28,'Perch');show('watercare');layout();tap('Use the jug');assert.equal(state.pour,'jug');t.bag.water=0;assert(sees('You have 12'))});
 {let t=set(3,0);pages.tool(t);assert(sees('Rain barrel  ×3'));t=set(0,8);pages.tool(t);assert(sees('Water jug  ×8'))}
 // Nothing to water, nothing to choose.
 {let t=set(2,8);t.cells[33]={o:'rock'};focusTile=33;show('object');draw();assert(!has('Use the jug'))}
 // Undo gives the pour back to where it came from.
 {let t=set(2,8);t.ever=false;t.history=[];t.pet=null;t.paid=[];place(t,'water',5,clock);assert.deepEqual(has2(),[1,8]);undo(t);assert.deepEqual(has2(),[2,8])}
 // ---- Saves: none before, either word now, nothing else.
 {set(2,8);ok();for(let v of ['jug','barrel']){state.pour=v;ok();assert.equal(restoreWorld(copy(state)).pour,v)}for(let v of ['tap',1,true])assert(!valid({...copy(state),pour:v}))}
 console.log('Phase 84 passed');
}
