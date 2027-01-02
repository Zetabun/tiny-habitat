// Run with node phase910.cjs. Arranging the far end, the garden shop, edging, fence and lawn, the keeper outside, and the rain barrel seen from both sides of the door.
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
 const ok1=()=>assert(valid(copy(state)),'state is valid');
 const F={path:{n:4,look:0},bath:{n:4,look:0},pond:{n:5,look:0},hotel:{n:3,look:0},house:{n:3,look:0},lights:{n:3,look:0}};
 const far=(o={})=>{let g=garden(3,{far:copy(o)});farOn=true;g.tidy=jobDay();walker=null;arranging=null;layHide=null;return g},ready=(o=F)=>{let g=far(o);g.told.arrange=g.told.useful=g.told.winter=true;g.tidy=jobDay();return g};
 const at=k=>farThings().find(a=>a.k===k),gone=()=>{let v=state.coins;return ()=>v-state.coins};
 // ---- One barrel, seen from the counter and from the garden.
 {garden(0);state.barrel=2;state.known=['Snail'];every(()=>{layout();assert(has('Rain barrel, 2 of '+capacity()))});assert(sees('2/'+capacity()));
  state.barrel=1;assert(sees('1/'+capacity()));tap('Rain barrel, 1 of '+capacity());assert.equal(panel,'barrel');assert.equal(scene,'yard');assert(sees('1 of '+capacity()));dismiss();
  state.bigBarrel=true;state.barrel=capacity();assert.equal(capacity(),capacity());every(layout);assert(sees(capacity()+'/'+capacity()));visitCounter();quiet();scene='room';assert(sees('Water '+capacity()+'/'+capacity()));delete state.bigBarrel;
  let t=tank();garden(0);state.barrel=0;assert(sees('0/'+capacity()));state.noBarrel=true;assert(has('Rain barrel, not yours yet'));every(layout);delete state.noBarrel}
 // ---- Opening. Nothing until a project is finished, then a page that explains it, once.
 {far({path:{n:3}});draw();assert(!canArrange());assert(!has('Arrange'));openDesign();assert(!arranging);show('farhelp');assert(sees('Finish a project, and'));dismiss();show('yardhelp');assert(!has('Garden style'));dismiss();
  let g=far({path:{n:4}});farOn=true;assert(sees('New'));tap('Arrange');assert.equal(panel,'newlay');every(layout);ok1();assert(g.told.arrange);tap('Start arranging');assert(arranging.far);assert.equal(panel,'');every(layout);tap('Done');assert.equal(arranging,null);
  g.lay=undefined;delete g.lay;assert(!designNew());tap('Arrange');assert(arranging.far);assert(!g.lay,'Looking changes nothing');tap('Done');farOn=false;show('yardhelp');every(layout);tap('Garden style');assert.equal(panel,'yardshop');assert.equal(yardTab,4);every(layout)}
 // ---- An older garden looks just as it did: every project where it always was.
 {ready();delete state.yard.lay;assert.deepEqual(copy(movable.map(k=>farSpot(k))),copy([[X-55,farY(.3)],[X+48,farY(.63)],[X+60,farY(.25)],[X-63,farY(.82)]]));assert.deepEqual([trimNow(0),trimNow(1),trimNow(2)],[0,0,0])}
 // ---- Moving a project by hand, at every size.
 every(()=>{let g=ready();tap('Arrange');let a=at('bath'),to=[X-50,farY(.5)];assert(layFits('bath',...to,'bath'));finger([[a.x,a.y-14],[to[0],to[1]-14]],true);assert.equal(layHide,'bath');assert.deepEqual(copy(arranging.at.map(round)),copy(to.map(round)));lift([to[0],to[1]-14]);draw();assert.equal(layHide,null);
  let b=at('bath');assert(abs(b.x-to[0])<=1&&abs(b.y-to[1])<=1,[b.x,b.y,to].join());assert.deepEqual(copy(farSpot('bath')),[b.x,b.y]);ok1();layout();
  // Onto the path, or onto the pond, is refused, and it stays where it was.
  until=0;moveThing('bath',pathX(.5),farY(.5));assert.equal(toast,'No room there');moveThing('bath',at('pond').x,at('pond').y);assert.equal(at('bath').x,b.x);
  tap('Undo');assert.equal(round(at('bath').x),X-55);assert.equal(at('bath').y,farY(.3));ok1();tap('Done')});
 // The jobs, the tidying and the guests go with it.
 {let g=ready({...F,bath:{n:3}});layBook().at.bath=[-50,500];let [x,y]=farSpot('bath');assert.equal(y,farY(.5));delete g.tidy;assert(farWork('bath').box[1]<y&&farWork('bath').box[1]+farWork('bath').box[3]>y-23);assert.equal(tidySpot('water')[1],y-23);
  layBook().at.house=[-63,300];assert(tidySpot('twigs')[1]<farY(.3)&&tidySpot('twigs')[1]>=farTop()+16);every(layout)}
 // A tap picks, a tap on the lawn sends it there, arrows nudge, and Escape lets go and then leaves.
 {let g=ready();tap('Arrange');tap('Hedgehog house');assert.equal(arranging.pick,'house');every(layout);layTap(X-60,farY(.6));assert.equal(at('house').y,farY(layV(farY(.6))/1000));let x=at('house').x;assert(yardKey('ArrowLeft'));assert.equal(at('house').x,x-4);
  tap('Change look');assert.equal(panel,'project');assert.equal(projectID,'house');dismiss();assert(arranging.far);yardKey('Escape');assert.equal(arranging.pick,null);yardKey('Escape');assert.equal(arranging,null);assert(!yardKey('Escape'))}
 // Leaving the garden any other way ends it, so the shop floor never sees it.
 {ready();tap('Arrange');scene='home';draw();assert.equal(arranging,null);ready();tap('Arrange');openFloor();assert.equal(arranging,null);quiet()}
 // The cards banner drops below the button, so both can be touched.
 every(()=>{ready();cardBook().news=['Snail:0'];bannerAt=T-1;draw();let a=hits.findLast(h=>h.label==='Arrange'),b=hits.findLast(h=>h.label==='New cards');assert(a&&b);assert(b.y>=a.y+a.h,'Banner clear of Arrange');state.cards.news=[]});
 // ---- The garden shop. Each piece is paid for once, and nothing gives coins back.
 state.coins=0;let total=0;
 for(let k of pieceIds){
  let [name,cost,rank,,,,page,about,turns]=yardPieces[k],g=ready();total+=cost;state.xp=0;let low=reputation();openYardShop(page);assert.equal(yardPieces[yardPick][6],page);yardPick=k;every(layout);assert(sees(name),name);
  if(rank>low){assert(sees('Opens at rank '+rank));state.coins=999;buyOut(k);assert.equal(state.coins,999);assert.equal(toast,'Opens at shop rank '+rank)}
  const rep=reputation;reputation=()=>6;state.coins=cost-1;buyOut(k);assert.equal(toast,'Save 1 more coins');state.coins=cost+7;let paid=gone();tap('Buy the '+name.toLowerCase());assert.equal(paid(),cost);assert.equal(panel,'');assert(arranging.far);assert.equal(layItems().length,1,k);assert.equal(putOut(k),1);assert.equal(inShed(k),0);every(layout);ok1();
  let a=farThings().find(a=>a.id===0);assert(layFits(k,a.x,a.y,0),k+' lands somewhere it fits');if(k==='arch')assert.equal(a.x,pathX(a.y>=0?layItems()[0].v/1000:0));
  layTurn();assert.equal(!!layItems()[0].f,!!turns);ok1();paid=gone();tap('Store');assert.equal(layItems().length,0);assert.equal(inShed(k),1);assert.equal(paid(),0,'The shed gives nothing back');ok1();
  openYardShop(page);yardPick=k;every(layout);assert(sees('Shed 1'));tap('Put it out');assert.equal(putOut(k),1);assert.equal(paid(),0);assert(!placeOut(k),'Only what is owned');reputation=rep;ok1()
 }
 assert.equal(pieceIds.length,26);assert.equal(total,1333);for(let i of [0,1,2,3,USEFUL,WINTER])assert(pieceIds.filter(k=>yardPieces[k][6]===i).length<=6);
 // A full garden says so, and never takes a piece away.
 {ready();let d=layBook();d.own.pot=LAYMOST+2;let n=0;while(n<40&&placeOut('pot'))n++;assert(n>=12,'Room for '+n);assert(['No room for it here','That is plenty for one garden'].includes(toast));assert.equal(d.items.length,n);ok1();every(layout);d.items=Array.from({length:LAYMOST},(_,i)=>({k:'pot',x:-80,v:i*20}));assert(!placeOut('pot'));assert.equal(toast,'That is plenty for one garden')}
 // ---- Looks. Bought once, then free to swap.
 {let g=ready();layBook();const rep=reputation;reputation=()=>6;state.coins=1000;let paid=gone(),sum=0;
  trims.forEach(([,list],i)=>list.forEach(([name,cost],j)=>{openYardShop(4);tap(trims[i][0]+': '+name);if(trimNow(i)!==j)tap((cost?'Buy ':'Use ')+name.toLowerCase());sum+=cost;assert.equal(paid(),sum,name);assert.equal(g.lay.on[i],j);assert(sees('In use'));ok1();every(layout);
   for(let [m,h] of [[0,13],[3,13],[6,23],[9,13]]){clock=new Date(2026,m,14,h).getTime();dismiss();for(let [w,h] of [[320,568],[1280,720]]){innerWidth=w;innerHeight=h;resize();farOn=true;layout();farOn=false;g.plots.forEach((p,q)=>p.n=q%4||h===720?3:q%3);layout();g.plots.forEach(p=>p.n=3)}innerWidth=390;innerHeight=844;resize();farOn=true}clock=noon;g.tidy=jobDay()}));
  takeTrim(0,2);takeTrim(1,1);assert.equal(paid(),sum,'Never paid for twice');reputation=()=>1;delete g.lay;takeTrim(0,5);assert.equal(toast,'Opens at shop rank 4');assert.equal(trimNow(0),0);reputation=rep;
  // The free one is there for everybody. It only edges the outside.
  let bits=0;const ob=trimBit;trimBit=(...a)=>{bits++;return ob(...a)};farOn=false;yardArt=null;draw();let all12=bits;takeTrim(0,1);assert.equal(toast.slice(0,9),'Open lawn');bits=0;yardArt=null;draw();trimBit=ob;assert(bits<all12*.6,[bits,all12].join())}
 // ---- The keeper walks there, goes round things, sits down, and gets up again.
 every(()=>{ready();let d=layBook();d.own={bench:1,swing:1};d.items=[{k:'bench',x:-60,v:560},{k:'swing',x:60,v:440}];draw();let w=walker;assert(w.path.length,'Comes in by the gate');
  const go=(n=400)=>{for(let i=0;i<n&&walker.path.length;i++){T+=.1;draw();let feet=farThings().filter(a=>a.k!=='lamp').flatMap(a=>footOf(a.k,a.x,a.y));if(!walker.sit&&i>2)assert(!feet.some(([l,t,r,b])=>X+walker.x>l+1&&X+walker.x<r-1&&walker.y>t+1&&walker.y<b-1),'Never through things')}assert(!walker.path.length)};
  go();sendKeeper(X-80,farY(.95));go();assert(walker.y>farY(.82),'Round the house');finger([[X+8,farTop()+30]]);
  tap('Garden bench');go();assert(walker.sit);assert.equal(walker.y,at('bench').y);layout();tap('Swing seat');assert(!walker.sit);go();assert(walker.sit);assert.equal(X+walker.x,at('swing').x);layout();
  d.items.pop();draw();assert(!walker.sit,'Gets up when the seat is put away');layout()});
 {ready();draw();walker.path=[];walker.wait=T-1;T+=.1;draw();assert(walker.path.length||walker.wait>T,'Wanders off');state.comfort={calm:true};walker=null;draw();assert(!walker.path.length,'Calm motion keeps still');walker.wait=T-1;draw();assert(!walker.path.length);delete state.comfort;
  tap('Robin');assert(tw(toast)<190);let said=new Set();for(T=0;T<200;T+=5)said.add(outsideSays());assert(said.size>3)}
 // Every piece can be touched.
 for(let k of pieceIds){ready();let d=layBook();d.own={[k]:1};let p=openGround(k);d.items=[{k,x:round(p[0]-X),v:layV(p[1])}];draw();until=0;usePieceOut(farThings().find(a=>a.id===0));draw();assert(walker);ok1()}
 // ---- Nothing here is needed, pays, or brings anybody.
 {ready();let before=[state.xp,state.coins,guestsHere(true).filter(k=>yardGuests[k][1]()).join()];let d=layBook();d.own={roses:3,bench:1};d.items=[{k:'roses',x:-80,v:480}];draw();assert.deepEqual([state.xp,state.coins,guestsHere(true).filter(k=>yardGuests[k][1]()).join()],before)}
 // ---- Saves. A garden from another screen always opens, and nonsense never does.
 {let g=ready(),good={at:{pond:[-40,300]},items:[{k:'pot',x:5,v:20},{k:'hare',x:9,v:700,f:true}],own:{pot:2,hare:1},on:[1,1,0],has:[11]};g.lay=copy(good);ok1();every(layout);
  for(let bad of [3,{...good,at:{path:[0,0]}},{...good,at:{pond:[0,1001]}},{...good,at:{pond:[200,1]}},{...good,items:[{k:'cow',x:0,v:0}]},{...good,items:[{k:'pot',x:.5,v:0}]},{...good,own:{pot:2}},{...good,own:{pot:2,hare:1,cow:1}},{...good,on:[1,1]},{...good,on:[1,2,0]},{...good,on:[9,0,0]},{...good,has:[11,11]},{...good,has:[14]},{...good,items:'x'}]){g.lay=copy(bad);assert(!valid(copy(state)),JSON.stringify(bad))}delete g.lay;ok1()}
 console.log('Phase 91 passed')
}
