// 1.11.0: live bait from the jars, used with the rod and the net.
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
 const copy=o=>JSON.parse(JSON.stringify(o)),ok=(s='')=>assert(valid(copy(state)),'state is valid '+s),quiet=()=>{panel=tool='';until=0;zoom=null;scene='home';state.ribbons=[];lull=clock+59000;if(state.moon)state.moon.news=[];if(state.cards)state.cards.news=[]};
 function home(k,name){let t=newTank(clock),p=makePet({...rollCritter(k),grown:true,seed:1,moonlit:false},clock-9*DAY);p.name=name;p.feeds=4;t.pet=p;t.ever=true;t.step=8;if(isFish(k)){t.water=1;if(isSea(k))t.salt=true}routine(t,p);initLife(p);for(let i=0;i<20;i++)t.cells[i]={g:'soil'};t.chores=[];return t}
 // One tank for each kind named, all looked after, with the sets already introduced.
 function shop(...list){clock=noon;state=blank(clock);state.muted=true;state.coins=300;state.keeper={name:'Robin',man:true};state.slots=6;state.known=['Snail','Frog','Hedgehog','Cricket','Gecko','Perch','Minnow','Toad','Newt'];state.temps=2;delete state.menus;state.wild={...wildStock(),trips:9};state.homes={news:[]};shopData().regulars=[1,1,1,0,0,0];shopData().next=clock+9e5;state.intro={toys:clock,snaps:clock,fair:clock,sets:clock,survey:clock};for(let [i,k] of list.entries())state.tanks.push(home(k,['Moss','Dot','Nutmeg','Pip','Bartholomew1'][i]));game=absence=practice=null;watching=false;T=5;coinSpot=null;sliding=null;quiet();return state.tanks[0]}
 const caughtOne=(kind,o={})=>{let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);entry(p);return p};
 const all=(t,f)=>t.cells.forEach(f),bare=()=>{shop();let t=newTank(clock);t.water=1;t.bag=newSupplies(t.bag);state.tanks=[t];state.current=0;return t},put=(t,k,...at)=>{for(let i of at){t.bag[k]=(t.bag[k]||0)+1;assert(place(t,k,i,clock),k+' at '+i)}};
 const fishSpots=sites.map((_,i)=>i).filter(i=>fishPool(i).length),dice=Math.random;
 const field=(s,o={})=>{shop('Snail');let w=wildStock();w.traps=[true,true,true,true];w.bait=[9,9,9];w.carrier=[];w.trips=5;w.dawn=dateKey(clock);for(let a of areas)if(a.key)w[a.key]=true;state.known=kinds.slice();rodKnown();spotID=s;trapID=FISHTRAP;lureID=0;mapSide=+farSide(s);
 if(o.kind!==undefined){w.set={spot:s,trap:FISHTRAP,bait:0,start:clock-36e5,due:o.ready?clock-1:clock+36e5,kind:o.kind,ready:!!o.ready};if(o.kind)w.set.critter={...rollCritter(o.kind),moonlit:false}}return w};
 // Plays the reel in steps of a twentieth of a second. `hand` says whether the button is held.
 const play=(hand,most=60)=>{let n=0;while(panel==='reel'&&n<most*20){down=hand(reel)?{label:shoreSpot(reel.z.spot)?LIFT:HOLD,drag:''}:null;reelTime(.05);n++;if(n%40===0&&panel==='reel')draw()}down=null;return n/20};
 const jars=(...a)=>{insectary().jar=a;return state.insects};
 // ---- Only the rod and the net take it, and only once catching bait is open.
 {field(2);jars(2,0,3);assert(liveOpen());assert.equal(lureCount(FISHTRAP),6);assert.equal(lureCount(0),3);show('forest');every(layout);
 let seen=[];for(let i=0;i<6;i++){seen.push(lureOf(lureID)[0]);every(layout);tap('Next Bait')}assert.equal(new Set(seen).size,6);assert(seen.includes('Live worms')&&seen.includes('Live flies'));assert.equal(lureID,0);
 lureID=3;show('forest');draw();assert(sees('2 in the jar')&&sees('Live worms'));trapID=0;spotID=0;show('forest');draw();assert(!isLive(lureID),'A basket never takes live bait');
 assert(!setTrap(0,0,3,clock),'not even if asked');assert.equal(state.insects.jar[0],2);ok('kit');console.log('Choice passed')}
 // ---- One is used for each cast, the shop bait is left alone, and an empty jar uses nothing.
 {for(let s of fishSpots)for(let b of [3,4,5]){let w=field(s);jars(1,1,1);assert(setTrap(s,FISHTRAP,b,clock,()=>.01));assert.equal(state.insects.jar[b-3],0);assert.deepEqual([...w.bait],[9,9,9]);assert.equal(w.set.live,b-3);show('forest');every(layout);assert(sees(lureOf(b)[0]+' used as bait'));ok('out '+b);
 state=restoreWorld(copy(state));assert.equal(state.wild.set.live,b-3);state.wild.set=null;assert(!setTrap(s,FISHTRAP,b,clock));assert(!state.wild.set)}
 field(2);jars(0,0,0);lureID=4;show('forest');every(layout);assert(sees('jar empty')&&sees('Catch first / live aphids'));tap('Catch some');assert.equal(panel,'hunt');assert.equal(baitIndex,1);
 for(let bad of [3,-1,.5,'1']){field(2,{kind:'Minnow'}).set.live=bad;assert(!valid(copy(state)),'live '+bad)}field(0);state.wild.set={...copy(state.wild.set||{}),spot:0,trap:0,bait:0,start:clock,due:clock+9e5,kind:null,ready:false,live:1};assert(!valid(copy(state)),'never in a basket');console.log('Casts passed')}
 // ---- Who it draws. As good as the best bait for the spot, those who like it come more, and so does somebody new. Nobody is shut out.
 {for(let s of fishSpots){field(s);let best=max(...[0,1,2].map(b=>chances(s,FISHTRAP,b,clock).rate));for(let b of [3,4,5]){let q=chances(s,FISHTRAP,b,clock);assert.equal(q.rate,best,sites[s][0]);assert(q.weights.every(w=>w>0))}}
 field(16);let share=(k,b)=>{let q=chances(16,FISHTRAP,b,clock),sum=q.weights.reduce((a,c)=>a+c,0);return q.weights[q.pool.indexOf(kinds.indexOf(k))]/sum};
 let pool=fishPool(16).map(i=>kinds[i]),fan=pool.find(k=>liveFans[0].includes(k)),other=pool.find(k=>!liveFans[0].includes(k));if(fan&&other)assert(liveWeight(fan,3)>liveWeight(other,3));
 let lost=pool[0],was=share(lost,3);state.known=state.known.filter(k=>k!==lost);assert(share(lost,3)>was*1.2,lost+' comes more while unmet');
 state.known=kinds.slice();assert(fan&&breeds[fan],'A fish with other kinds');let count=live=>{let n=0;state.sorts={};state.tanks=[newTank(clock)];state.tanks[0].pet=makePet(rollCritter(fan),clock);state.tanks[0].pet.breed=0;for(let i=0;i<4000;i++)if(rollBreed(fan,live))n++;return n/4000};let a=count(false),b=count(true);assert(a>.1&&b>a+.05,'new kinds '+a+' '+b);
 let moon=live=>{let real=Math.random,i=0;Math.random=()=>((i++*.6180339)%1);let n=0;for(let j=0;j<6000;j++)if(rollCritter(fan,MOONLIT,live).moonlit)n++;Math.random=real;return n/6000};assert(Math.abs(moon(true)-moon(false))<.01,'Moonlit stays the same');console.log('Odds passed',a.toFixed(2),b.toFixed(2))}
 // ---- Told once, when there is a rod, a fish has been met, and something is in a jar.
 {field(2);delete state.intro?.livebait;jars(0,0,0);state.wild.set=null;assert(!liveBaitReady());jars(0,2,0);assert(liveBaitReady());quiet();openIntro('livebait');assert.equal(panel,'livebaitnews');every(layout);tap('Go fishing');assert.equal(panel,'wild');assert.equal(lureID,4);assert.notEqual(introDue(),'livebait');
 field(2);state.known=['Frog'];jars(1,1,1);assert(!liveBaitReady());field(0);state.wild.traps=[true,false,false];jars(1,1,1);assert(!liveBaitReady());show('livebaitnews');every(layout);tap('Got it');ok('told');
 for(let n of [0,7,99])for(let p of ['forest','odds','livebaitnews']){field(12);jars(n,n,n);lureID=3;show(p);every(layout)}console.log('Introduction passed')}
 console.log('Phase 111 passed');
}
