// 1.10.0: the fishing rod, the rock pool net, reeling in, and games that had a fish trap.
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
 const good=q=>!q.pull&&!q.end,always=()=>true,never=()=>false;
 // ---- One thing to buy. Fresh water has the rod and salt water the net, and every spot has a float on the water or a net.
 {assert(fishSpots.length>8);for(let s of fishSpots){let sea=shoreSpot(s);assert.equal(kitAt(FISHTRAP,s)[1],sea?'poolNet':'fishingRod');assert(sea||floatAt[s],sites[s][0]);assert(fishPool(s).every(i=>isSea(kinds[i])===sea),'Never both at once')}
 assert.equal(kitAt(0,0)[0],'Willow basket');for(let a of Object.values(kitSays))assert.deepEqual(keys(a),keys(kitSays.trap));
 field(2);state.wild.traps=[true,false,false];delete state.intro.rod;state.coins=18;show('outfit');every(layout);tap('Buy Fishing rod');assert.equal(state.coins,0);assert(state.wild.traps[FISHTRAP]&&introOpen('rod')&&!rodDue());ok('bought');console.log('Kit passed')}
 // ---- Every spot, while it is out, with a bite and with none. The words fit, and nobody reads about a trap.
 {for(let s of fishSpots)for(let [kind,ready] of [[null,false],[kinds[fishPool(s)[0]],true],[null,true]]){field(s,{kind,ready});for(let p of ['forest','wild','odds','explore']){show(p);for(let t of [0,.4,3]){T+=t;draw()}every(layout)}
 show('forest');assert(!/\btrap/i.test(look()),sites[s][0]+': '+look());show('wild');assert(!/your trap|trap set/i.test(look()));let rows=boardRows().map(a=>a[2]||'').join(' ');assert(!/your trap|trap out/i.test(rows),rows);assert(earnRows().every(a=>!/your trap/i.test(a[2])))}
 field(2);show('forest');every(layout);assert(has('Cast'));tap('Cast');assert.equal(state.wild.set.trap,FISHTRAP);for(let i=0;i<8;i++){T+=.1;draw()}assert(sees('Line cast!'));field(12);show('forest');draw();tap('Lower net');assert(sees('Net down!'));every(layout);console.log('Spots passed')}
 // ---- The same timer and the same odds as before: the rod is only a new way to bring somebody home.
 {let w=field(2);w.dawn=dateKey(clock);let q=chances(2,FISHTRAP,0,clock);assert(q.rate>=73);assert(setTrap(2,FISHTRAP,0,clock,()=>.3));let z=w.set;assert(z.due>clock&&z.due<=clock+WINDOW_MS);show('forest');draw();let a=look();z.kind=z.kind==='Minnow'?'Bullhead':'Minnow';draw();assert.equal(look(),a,'Nothing gives the catch away');console.log('Odds passed')}
 // ---- Reeling in. Good play is short, letting go never loses anybody, and pulling too hard only takes longer.
 {let times=[];for(let s of fishSpots)for(let j=0;j<4;j++){clock+=7777e3;let k=kinds[fishPool(s)[j%fishPool(s).length]];field(s,{kind:k,ready:true});show('forest');draw();tap(shoreSpot(s)?'Lift the net':'Reel it in');assert.equal(panel,'reel');every(layout);let t=play(good);assert.equal(panel,'catch',sites[s][0]);assert.equal(carried()[0].kind,k);assert(!state.wild.set&&!reel);times.push(t);ok(k)}
 assert(max(...times)<22&&min(...times)>6,'Good play '+min(...times)+' to '+max(...times));
 field(2,{kind:'Minnow',ready:true});openReel();draw();assert.equal(play(never),60);assert(reel&&state.wild.set.ready,'It waits');assert.equal(reel.far,1);
 let rough=play(always,120);assert.equal(panel,'catch','Held down all the time it still comes in');assert(rough>max(...times)*.8,'but is no quicker: '+rough);
 field(16,{kind:'Perch',ready:true});openReel();let low=1;for(let i=0;i<4000&&panel==='reel';i++){down=reel.pull?{label:HOLD,drag:''}:null;reelTime(.05);if(reel){low=min(low,reel.strain);assert(reel.strain<=1&&reel.far<=1&&reel.strain>=0)}}down=null;assert.equal(panel,'reel');assert(state.wild.set.kind==='Perch');every(layout);
 tap('Reel it in for me');every(layout);let auto=play(never);assert.equal(panel,'catch');assert(auto<7&&auto>3,'By itself '+auto);revealAt=T-9;every(layout);console.log('Reeling passed',times.length,rough,auto)}
 // ---- Every look of the page fits, and the pulls and the picture never depend on who it is.
 {let run=(s,k)=>{field(s,{kind:k,ready:true});clock+=0;openReel();let log=[];for(let i=0;i<300&&panel==='reel';i++){down=good(reel)?{label:shoreSpot(s)?LIFT:HOLD,drag:''}:null;reelTime(.05);if(reel)log.push([reel.pull,round(reel.far*1000)].join());if(i%60===0)log.push(look())}down=null;return log.join(';')};
 for(let [s,a,b] of [[16,'Perch','Roach'],[12,'Shore crab','Starfish']]){let list=fishPool(s).map(i=>kinds[i]),t=T,one=null;for(let k of list){T=t;let q=run(s,k);if(one===null)one=q;else assert.equal(q,one,k+' pulls the same')}}
 field(2,{kind:'Minnow',ready:true});openReel();for(let o of [{},{pull:true,strain:.5},{slip:1},{far:.1},{auto:true},{end:.3,far:0}]){Object.assign(reel,{far:.5,strain:0,pull:false,slip:0,auto:false,end:0},o);every(layout)}
 for(let calm of [true,false]){state.comfort={...(state.comfort||{}),calm};Object.assign(reel,{far:.5,end:0,pull:true});every(layout)}delete state.comfort;console.log('Picture passed')}
 // ---- Leaving, a full carrier and an empty hook.
 {let w=field(2,{kind:'Minnow',ready:true});openReel();draw();reel.far=.3;tap('Later');reelTime(.05);assert(!reel&&w.set.ready&&w.set.kind==='Minnow');ok('left');openForest();draw();tap('Reel it in');assert.equal(reel.far,1);dismiss();reelTime(.05);assert(!reel);
 state=restoreWorld(copy(state));assert.equal(state.wild.set.kind,'Minnow');while(!carrierFull())state.wild.carrier.push(makePet(rollCritter('Snail'),clock));show('forest');every(layout);assert(sees('Your carrier is full'));tap('Open carrier');assert.equal(panel,'carrier');openReel();assert.equal(panel,'carrier');assert(state.wild.set.kind);
 for(let s of [2,12]){w=field(s,{kind:null,ready:true});show('forest');draw();tap(s===2?'Wind in the line':'Lift the net');assert(!w.set);assert.equal(panel,'forest')}ok('empty');
 w=field(2,{kind:'Minnow'});w.set.due=clock-1;quiet();checkTrap(clock);assert(w.set.ready);assert.equal(saysReady(w.set),'There is a bite on your rod!');console.log('Waiting passed')}
 // ---- A game that had the fish trap is told once. A trap it left out goes on as a line, with the same time and the same catch.
 {field(5,{kind:'Stickleback'});delete state.intro;let old=copy(state);state=restoreWorld(copy(old));assert(rodDue());quiet();assert.equal(introDue(),'rod');openIntro('rod');assert.equal(panel,'rodnews');every(layout);assert(sees('Your fish trap is now a rod')&&sees('The one you left out is a line now'));tap('Got it');assert.equal(panel,'');assert(!rodDue()&&introDue()!=='rod');assert.deepEqual(copy(state.wild.set),old.wild.set);ok('told');
 state=restoreWorld(copy(state));assert(!rodDue());state.wild.set.due=clock-1;checkTrap(clock);openForest();draw();tap('Reel it in');tap('Reel it in for me');play(never);assert.equal(carried()[0].kind,'Stickleback');
 field(0);delete state.intro;state.wild.traps=[true,false,false];assert(!rodDue());openRodHelp();every(layout);assert(sees('How to fish')&&sees('no barb'));
 state=blank(clock);state.menus=newMenus();startTrip('stream');assert(state.wild.traps[FISHTRAP]&&!rodDue(),'A new game with a rod has nothing to be told');console.log('Old games passed')}
 // ---- The Critter Cam is in the Buy menu, at once in an old save, with no wait for the page that introduces it.
 {field(0);state.coins=5000;state.slots=3;delete state.cam;state.intro={xp:clock,today:clock};state.awards=[...new Set([...state.awards,'Settled in'])];assert(camReady()&&!camOpen());
 let extras=()=>{pickItem(aisleItems(3)[0],false);show('shop');storePage=0;draw()};extras();assert.equal(aisleNames[tab],'Extras');every(layout);tap('The Critter Cam');assert.equal(panel,'cam');every(layout);assert(introOpen('cam')&&introDue()!=='cam');
 let c=state.coins;tap('Buy the Critter Cam');assert(state.cam);assert.equal(state.coins,c-CAM);ok('cam');extras();assert(sees('Yours'));tap('The Critter Cam');assert.equal(panel,'cam');
 delete state.cam;delete state.intro.cam;state.slots=1;state.known=['Snail'];extras();assert(sees('Locked'));tap('The Critter Cam');assert.equal(panel,'shop');assert.equal(camWait(),'Opens with a second bay and 4 species');state.slots=2;assert.equal(camWait(),'Opens with 4 species');every(layout);
 state=blank(clock);state.menus=newMenus();startTrip('wood');state.tanks=[newTank(clock)];state.current=0;assert(!settledIn()&&!aisleDoors(3).includes('*cam'),'Not while the first home is built');console.log('Camera passed')}
 console.log('Phase 110 passed');
}
