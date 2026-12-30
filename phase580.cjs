// Run with node phase580.cjs. The Back Garden: plots, the day's jobs, the basket that can never become coins, wild guests and saves, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){},toDataURL:()=>"data:image/png;base64,AA"};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,Image:class{},requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
 const copy=o=>JSON.parse(JSON.stringify(o)),noon=new Date(2026,11,26,12).getTime();
 let clock=noon,words=[],inside=false;Date.now=()=>clock;
 const open=modalBox,paint=draw,print=txt,dice=Math.random;
 modalBox=(...a)=>{inside=true;return open(...a)};draw=()=>{inside=false;paint();inside=false};
 txt=(s,x,...rest)=>{words.push(String(s));let w=tw(String(s))*(rest[3]||1),l=rest[2]==='left'?x:rest[2]==='right'?x-w:x-w/2;if(inside)assert(l>=X-92&&l+w<=X+92,panel+' text too wide: '+s);return print(s,x,...rest)};
 function fresh(tankToo=true){clock=noon;state=blank(noon);state.muted=true;panel=tool='';scene='home';absence=game=zoom=reaction=null;watching=false;T=5;until=0;spotID=trapID=lureID=eggID=carryID=0;profileTab=0;trapDrop=-99;if(tankToo){startTank();tank().last=noon;state.coins=900;wildStock().trips=1}return tank()}
 function look(){words=[];draw();return words.join(' ')}
 const sees=s=>look().includes(s),has=l=>{draw();return hits.some(h=>h.label===l)};
 function tap(label){draw();let b=hits.find(h=>h.label===label);assert(b,label+' missing in '+panel+': '+hits.map(h=>h.label));b.fn();draw()}
 function layout(){draw();for(let b of hits)assert(b.x>=0&&b.y>=0&&b.x+b.w<=W&&b.y+b.h<=H,[innerWidth,innerHeight,scene,panel,b.label].join(' '))}
 function build(t,k,...at){for(let i of at){if(!left(t,k))assert(buy(t,k),k);assert(place(t,k,i,clock),k+' @ '+i)}}
 function caught(kind,o={}){let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);discoverKind(p,clock);entry(p);return p}
 const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
 const ok=()=>assert(valid(copy(state)),'state is valid');
 function resident(kind,o={}){let t=fresh(),p=caught(kind,{name:'Fern',...o});state.wild.carrier=[];t.pet=p;if(isFish(kind)){t.water=1;if(isSea(kind))t.salt=true}t.step=8;delete p.held;p.feeds=1;p.born=clock-6*DAY;routine(t,p);initLife(p);state.ribbons=[];return t}
 const every=f=>{for(let [w,h] of [[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]]){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const log=kind=>(state.log??={})[kind]??={first:clock-60*DAY,traits:[],seen:[],stages:[],pics:[],relics:[],awards:[]};
 const all=(n,k)=>[...Array(n).keys()].map(k||(i=>i));
 function outside(){let t=resident('Snail');t.pet=null;state.coins=500;openYard();dismiss();return t}
 const next=()=>state.yard.plots.findIndex((p,i)=>p.n<3&&!wildPlots.includes(i));
 // Everything a player could turn into coins, if they sold it at full price on the spot.
 const worth=()=>state.coins+state.tanks.reduce((n,t)=>n+gathered.reduce((m,k)=>m+t.bag[k]*stock[k][1]/stock[k][2],0),0);
 const held=()=>gathered.reduce((n,k)=>n+yardHas(k),0)+state.tanks.reduce((n,t)=>n+t.cells.filter(a=>a.picked).length,0);
 const fill=(...n)=>gathered.forEach((k,i)=>state.yard.basket[k]=n[i]??0);
 // It opens after the first visitor has been helped, with a page that explains it once.
 {fresh();state.menus=newMenus();assert.equal(menuInfo.Garden[2](),false);assert(menuShut('Garden'));assert.equal(yardTip().length,0);
 let t=outside();delete state.yard;state.menus=undefined;assert.equal(yardTip().length,1);yardTip()[0][1]();assert.equal(scene,'yard');assert.equal(panel,'newyard');every(layout);assert(sees('not to sell'));tap('Start gardening');assert.equal(panel,'');dismiss();changeView('home');openYard();assert.equal(panel,'','Explained once');ok();console.log('Opening passed')}
 // Four jobs a day, from any mix of plots. The rest of the day it only says to rest.
 {outside();assert.equal(yardLeft(),4);for(let i=0;i<4;i++)assert(workPlot(next()));assert.equal(yardLeft(),0);assert.equal(yardTip().length,0);let was=JSON.stringify(state.yard);assert(!workPlot(next()));assert(!workPlot(1));assert.equal(JSON.stringify(state.yard),was);assert(sees('Rest now'));clock+=DAY;assert.equal(yardLeft(),4);assert.equal(yardTip().length,1);ok();
 // A clock put back does not give a second day's worth for free more than once.
 let n=held();for(let d=0;d<30;d++){clock+=DAY;while(yardLeft()&&next()>=0)workPlot(next())}assert.equal(next(),-1);assert(state.yard.plots.every((p,i)=>wildPlots.includes(i)||p.n===3));clock+=90*DAY;growYard();assert(state.yard.plots.every((p,i)=>wildPlots.includes(i)?p.n===0:p.n===3),'Cleared plots stay clear and the wild corner returns');assert(n>0&&held()<=BASKET*4,'The basket has a limit');ok();console.log('A day in the garden passed')}
 // The day turns at 5 in the morning, so gardening past midnight never costs the morning. A day saved before 0.87.1 does not count.
 {const at=(d,h,m=0)=>+new Date(2026,6,20+d,h,m),four=()=>{for(let i=0;i<4;i++)assert(workPlot(next()));assert(!workPlot(next()))};
  for(let [d,h,m] of [[0,22,0],[1,0,30],[1,4,59]]){clock=at(0,12);outside();clock=at(d,h,m);four();clock=at(1,4,59);assert.equal(yardLeft(),0);clock=at(1,5);assert.equal(yardLeft(),4,h+' at night');clock=at(1,9);assert.equal(yardLeft(),4)}
  clock=at(0,12);outside();state.crows={...crowBook()};clock=at(1,0,30);assert(feedCrows(clock,()=>.99));assert(!feedCrows(clock,()=>.99));clock=at(1,9);assert(!crowFed(),'The crows are hungry again');
  outside();four();state.yard.day=dateKey(clock);assert(valid(copy(state)));assert.equal(yardLeft(),4,'Nobody is left without jobs by the update');assert(tw(RESTED)<=176,'The message fits '+tw(RESTED));four();workPlot(next());every(()=>{notify(RESTED);layout()});ok()}
 // Every plot lists its jobs from the top down, every job gives what it says, and tapping a plot does it.
 {outside();for(let i of all(12)){state.yard.used=0;for(let n of all(3)){state.yard.used=0;fill();let job=yardJob(i),k=yardWork[job][1];tap(yardWork[job][0]+', plot '+(i+1));assert.equal(yardHas(k),1,job);assert.equal(held(),1)}assert.equal(yardJob(i),null);tap('Cleared plot '+(i+1))}ok();console.log('Plots passed')}
 // The wild corner grows back a job at a time, never past its start.
 {outside();for(let q of all(3)){state.yard.used=0;workPlot(1)}assert.equal(state.yard.plots[1].n,3);clock+=REGROW-1;growYard();assert.equal(state.yard.plots[1].n,3);clock+=1;growYard();assert.equal(state.yard.plots[1].n,2);clock+=50*DAY;growYard();assert.equal(state.yard.plots[1].n,0);clock-=100*DAY;growYard();ok();console.log('Wild corner passed')}
 // Garden things are used first, are free, and go back to the basket when packed.
 {let t=outside();fill(2,1);t.bag.grass=1;t.bag.twigs=0;build(t,'soil',...all(20));let w=worth();assert(place(t,'grass',3,clock));assert(t.cells[3].picked);assert.equal(yardHas('grass'),1);assert.equal(t.bag.grass,1);assert.equal(worth(),w);place(t,'grass',4,clock);place(t,'grass',5,clock);assert(!t.cells[5].picked,'Then bought ones');assert.equal(t.bag.grass,0);
 pack(t,3);assert.equal(yardHas('grass'),1);assert.equal(t.bag.grass,0);assert(!t.cells[3].picked);pack(t,5);assert.equal(t.bag.grass,1);assert.equal(yardHas('grass'),1);
 // Moved to another tile it is still a garden one.
 assert(moveItem(t,4,8)!==false);assert(t.cells[8].picked&&!t.cells[4].picked);pack(t,8);assert.equal(yardHas('grass'),2);ok();console.log('Basket passed')}
 // Selling is offered for bought things only.
 {let t=outside();fill(3,0,0,2);for(let k of gathered)t.bag[k]=0;scene='home';openSupplies('grass');every(layout);assert(sees('not to sell'));assert(!hits.some(h=>h.label.startsWith('Sell')));tap('Place');assert.equal(tool,'grass');tool='';t.bag.grass=1;openSupplies('grass');assert(has('Sell 1'));tap('Sell 1');assert.equal(yardHas('grass'),3);assert.equal(t.bag.grass,0);assert(!has('Sell 1'));ok();
 openShop('grass');assert(sees('free to place'));every(layout);dismiss();console.log('Never sold passed')}
 // Whatever is done, in any order, garden things never add a coin and none are made or lost.
 {let r=rng(41),seenKinds=new Set();
 for(let g of all(40)){let t=outside();fill(r(7),r(7),r(7),r(7));t.ever=r(2);for(let i of all(40))t.cells[i]={g:'soil',at:clock};state.coins=300;let start=worth(),have=held();
 for(let n of all(60)){let k=gathered[r(4)],i=r(40),act=r(8);seenKinds.add(act);
 if(act<3){if(left(t,k)&&!canPlace(t,k,i))place(t,k,i,clock)}else if(act===3){if(t.cells[i].o&&!canPlace(t,'pack',i))place(t,'pack',i,clock)}else if(act===4){let to=r(40);if(t.cells[i].o)moveItem(t,i,to)}else if(act===5)undo(t);else if(act===6){selected=k;scene='home';openSupplies(k);draw();hits.find(h=>/^Sell/.test(h.label))?.fn();dismiss()}else buy(t,k);
 assert.equal(held(),have,'none made or lost, act '+act);assert(worth()<=start+1e-6,'never worth more, act '+act+' '+worth()+' '+start);assert(gathered.every(k=>yardHas(k)>=0))}ok()}
 assert.equal(seenKinds.size,8);console.log('Coins are safe passed')}
 // Refunding a build, making a fish tank and buying a large tank all give garden things back.
 {let t=outside();fill(2,1);build(t,'soil',...all(10));place(t,'grass',1,clock);place(t,'twigs',2,clock);let have=held();t.ever=false;scene='home';openShop('grass');tap('Refund build');let c=state.coins,paid=t.paid;tap('Confirm');t=tank();assert.equal(state.coins,c+paid);assert.equal(held(),have);assert.equal(yardHas('grass'),2);assert(t.cells.every(a=>!a.o&&!a.picked));ok();
 t=outside();fill(2,1);build(t,'soil',...all(10));place(t,'grass',1,clock);place(t,'twigs',2,clock);have=held();state.coins=900;fillTank(t);assert(t.water);assert.equal(held(),have);assert.equal(yardHas('grass'),2);assert.equal(t.bag.grass+t.bag.twigs,0);ok();
 t=outside();fill(2,1);build(t,'soil',...all(10));place(t,'grass',1,clock);have=held();state.coins=9e4;state.slots=6;enlarge(t);assert.equal(held(),have);ok();console.log('Clearing a tank passed')}
 // Undo gives back what it took, and refuses when it is now somewhere else.
 {let t=outside();fill(1);t.ever=false;t.history=[];build(t,'soil',...all(6));place(t,'grass',1,clock);undo(t);assert.equal(yardHas('grass'),1);assert(!t.cells[1].o);place(t,'grass',1,clock);place(t,'pack',1,clock);assert.equal(yardHas('grass'),1);
 let u=newTank(clock);state.tanks.push(u);state.slots=2;u.cells[1].g='soil';place(u,'grass',1,clock);assert.equal(yardHas('grass'),0);let before=JSON.stringify(t.cells);undo(t);assert.equal(JSON.stringify(t.cells),before,'It is in the other tank');assert.equal(yardHas('grass'),0);ok();console.log('Undo passed')}
 // One young worm a day, only for somebody who keeps worms, and never past a full jar.
 {outside();let logs=()=>{let i=state.yard.plots.findIndex((p,i)=>yardJob(i)==='lift');if(i<0){state.yard.plots.forEach((p,i)=>p.n=yardPlan[i].includes('lift')?yardPlan[i].indexOf('lift'):3);i=state.yard.plots.findIndex((p,i)=>yardJob(i)==='lift')}state.yard.used=0;return workPlot(i)};
 logs();assert.equal(insectary().caught[0]||0,0,'No jar');insectary().gear[0]=true;let was=insectary().caught[0]||0;logs();logs();logs();assert.equal(insectary().caught[0],was+1);for(let d of all(9)){clock+=DAY;logs()}assert(insectary().caught[0]<=4);ok();console.log('Worms passed')}
 // Each guest comes for its own reason, once met stays met, and pays nothing.
 {let list=Object.keys(yardGuests),meet=(m,f)=>{outside();clock=new Date(2026,m,12,12).getTime();state.yard.plots.forEach(p=>{p.n=0;p.at=clock});f(state.yard);return list.filter(k=>yardGuests[k][1]())},old=d=>g=>wildPlots.forEach(i=>g.plots[i].at=clock-d*DAY);
 assert.deepEqual([...meet(5,()=>{})],[]);assert.deepEqual([...meet(5,g=>g.last='lift')],['Robin']);assert.deepEqual([...meet(5,g=>[0,3,4].forEach(i=>g.plots[i].n=3))],['Song thrush']);assert.deepEqual([...meet(3,old(2))],['Bumblebee']);assert.deepEqual([...meet(6,old(4))].sort(),['Bumblebee','Field vole','Ringlet']);assert.deepEqual([...meet(0,old(4))].sort(),['Field vole','Goldfinch']);assert.deepEqual([...meet(6,g=>{old(9)(g);wildPlots.forEach(i=>g.plots[i].n=1)})],[],'Cutting the wild corner sends them off');
 for(let k of list){outside();clock=new Date(2026,k==='Goldfinch'?10:6,12,12).getTime();state.yard.plots.forEach(p=>p.at=clock-9*DAY);state.yard.last=k==='Robin'?'lift':'';if(k==='Song thrush')[0,3,4].forEach(i=>state.yard.plots[i].n=3);for(let o of list)if(o!==k)state.yard.seen[o]=clock;let c=state.coins;T=3;every(layout);tap('Look at the '+k.toLowerCase());assert.equal(panel,'guest');assert(state.yard.seen[k]);assert.equal(state.coins,c);every(layout);assert(sees(k));tap('Garden guests');every(layout);tap(k);assert.equal(panel,'guest');dismiss();ok()}
 outside();show('guests');assert.equal(look().split('Not met yet').length-1,6);every(layout);console.log('Guests passed')}
 // Every season, hour and state of the garden draws and fits on every screen.
 {for(let m of [0,3,6,9])for(let h of [5,12,19,23])for(let n of [0,1,2,3]){outside();clock=new Date(2027,m,12,h).getTime();state.yard.plots.forEach(p=>{p.n=n;p.at=clock});every(layout);ok()}every(()=>{show('gathered');layout();dismiss()});outside();tap('Basket');assert.equal(panel,'gathered');fill(1);tap('Use them');assert.equal(scene,'home');assert.equal(panel,'crate');dismiss();openYard();tap('Back to the shop');assert.equal(scene,'room');console.log('Every season passed')}
 // Saves: old ones without a garden load, and broken values are refused.
 {let t=outside();fill(1,2);build(t,'soil',1);place(t,'grass',1,clock);workPlot(0);let good=copy(state);assert(valid(good));for(let f of [s=>s.yard.plots.pop(),s=>s.yard.plots[0].n=4,s=>s.yard.plots[0].at=1.5,s=>s.yard.basket.gem=1,s=>s.yard.basket.grass=-1,s=>s.yard.used=-1,s=>s.yard.last='dig',s=>s.yard.seen.Eagle=1,s=>s.tanks[0].cells[1].picked=2,s=>s.tanks[0].cells[2].picked=true,s=>s.yard='x']){let s=copy(good);f(s);assert(!valid(s),String(f))}
 let s=copy(good);delete s.yard;delete s.tanks[0].cells[1].picked;assert(valid(s));console.log('Saves passed')}
 console.log('Phase 58 passed');
}
