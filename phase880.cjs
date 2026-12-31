// Run with node phase880.cjs. Garden jobs done by hand, the far end and its projects, its guests, old saves, and where to find fish on the map.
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
 const first=['path','bath','pond'],garden=(n=0,o={})=>{shop('Snail');yard();state.yard.plots.forEach((p,i)=>{p.n=typeof n==='function'?n(i):n;p.at=clock});Object.assign(state.yard,{look:yardDay(),told:{find:true,pots:true,far:true}},o);openYard();state.yard.find=null;panel='';until=0;return state.yard},plot=i=>plotPoint(i);
 const jobAt=(job,g)=>{let i=yardPlan.findIndex((a,j)=>a.includes(job)&&!wildPlots.includes(j)&&j>2&&j<9);g.plots[i].n=yardPlan[i].indexOf(job);return i};
 const strokes={cut:[[-24,-4],[0,4],[24,-4],[-8,0]],rake:[[-24,-4],[0,4],[24,-4],[-8,0]],pick:[[0,0],[26,-6]],lift:[[0,6],[0,-26]]};
 const ok1=()=>assert(valid(copy(state)),'state is valid');

 // ---- Each job gives way to its own movement, once, and pays the basket and never coins.
 for(let [job,path] of Object.entries(strokes)){
  let g=garden(),i=jobAt(job,g),n=g.plots[i].n,[x,y]=plot(i),coins=state.coins,k=yardWork[job][1];
  finger(path.map(([u,v])=>[x+u,y+v]));assert.equal(g.plots[i].n,n+1,job);assert.equal(yardHas(k),1,job);assert.equal(g.used,1);assert.equal(state.coins,coins);assert.equal(workLeft,null);ok1();
  // A tap says how, and does nothing.
  g=garden();i=jobAt(job,g);n=g.plots[i].n;finger([[x,y]]);assert.equal(g.plots[i].n,n,job+' tap');assert.equal(toast,workActs[plotActs[job]][1]);assert.equal(g.used,0)
 }
 // Rubbing is remembered between strokes. Pulling is not, and a pull the wrong way does not lift a log.
 {let g=garden(),i=jobAt('cut',g),n=g.plots[i].n,[x,y]=plot(i);finger([[x-18,y],[x+18,y]]);assert.equal(g.plots[i].n,n);assert(workLeft);draw();finger([[x+18,y],[x-18,y]]);assert.equal(g.plots[i].n,n+1)}
 {let g=garden(),i=jobAt('pick',g),n=g.plots[i].n,[x,y]=plot(i);for(let q=0;q<4;q++)finger([[x,y],[x+14,y]]);assert.equal(g.plots[i].n,n);assert.equal(workLeft,null)}
 {let g=garden(),i=jobAt('lift',g),n=g.plots[i].n,[x,y]=plot(i);finger([[x,y-4],[x,y+30]]);assert.equal(g.plots[i].n,n)}
 // One finger does one job, however far it goes.
 {let g=garden(),i=jobAt('cut',g),[x,y]=plot(i);finger([[x-24,y],[x+24,y],[x-24,y],[x+24,y],[x-24,y]]);assert.equal(g.used,1)}
 // Six a day, back at 5 in the morning. The seventh says when.
 assert.equal(YARDJOBS,6);
 {let g=garden();for(let q=0;q<6;q++)assert(workPlot(q));assert(!workPlot(7));let i=jobAt('cut',g),n=g.plots[i].n,[x,y]=plot(i);finger(strokes.cut.map(([u,v])=>[x+u,y+v]));assert.equal(g.plots[i].n,n);assert.equal(toast,RESTED);clock=new Date(2026,6,9,4,50).getTime();assert.equal(yardLeft(),0);clock=new Date(2026,6,9,5,5).getTime();assert.equal(yardLeft(),6)}
 // Every moment of every job draws at every size, with calm motion too.
 every(()=>{for(let calm of [false,true])for(let [job,path] of Object.entries(strokes)){let g=garden();state.comfort={calm};let i=jobAt(job,g),[x,y]=plot(i),half=path.length>2?path.slice(0,2):[path[0],path[0].map((v,j)=>v+(path[1][j]-v)*.4)];finger(half.map(([u,v])=>[x+u,y+v]),true);assert(down?.progress>0&&!down.spent,job);assert(workNow());layout();lift([x,y]);finger(path.map(([u,v])=>[x+u,y+v]));for(let q=0;q<9;q++){T+=.13;layout()}}delete state.comfort});

 // ---- The gate. The sign always says what is missing.
 {let g=garden(i=>i<5&&!wildPlots.includes(i)?3:0);assert(!farOpen());tap('The far end is shut');assert.equal(toast,'Clear 5 plots to reach the old gate');assert(!g.far&&!farOn);
 let open=yardPlan.map((_,i)=>i).filter(i=>!wildPlots.includes(i)).slice(0,5);g.plots.forEach((p,i)=>p.n=open.includes(i)?3:0);delete g.told.far;assert(farOpen());assert.equal(yardNote(),'far');until=0;every(layout);
 seeYard('far');assert(farOn);assert.equal(panel,'newfar');every(layout);assert(g.told.far);tap('Take a look');assert.equal(yardNote()==='far',false);assert(sees('Projects'));tap('Garden help');assert.equal(panel,'farhelp');every(layout);dismiss();tap('Back to the garden');assert(!farOn);tap('The far end');assert(farOn);assert.equal(panel,'');ok1();
 // It stays open if a plot is lost to an older save, and leaving by any door starts by the shop next time.
 g.plots.forEach(p=>p.n=0);assert(farOpen());openYard();assert(!farOn)}
 // ---- Building. One step a day for each, one garden job a step, paid for once, and never a coin back.
 const far=(o={})=>{let g=garden(3,{far:o});farOn=true;return g},move={weed:[[-15,0],[15,2],[-15,4],[15,0],[-15,2],[15,4],[-15,0]],level:[[0,24],[0,-24],[4,24],[2,-24],[0,24]],dig:[[-24,0],[24,2],[-24,4],[24,0],[-24,2],[24,3]],lay:[[-20,20],[8,-20],[-6,20],[8,-20],[-6,20],[8,-20]]};
 let paid=[];{const og=gain;gain=(...a)=>{let v=og(...a);if(v)paid.push(a[0]);return v}}
 for(let k of first){
  let g=far(),steps=projects[k].steps,day=0,spent=0;state.coins=500;g.basket={grass:6,leaves:6,twigs:6,moss:6};paid=[];
  for(let [name,act,coins=0,things={}] of steps){
   let [x,y]=farSpot(k),n=project(k).n,label=projects[k].name+': '+name;quiet();scene='yard';farOn=true;
   if(coins||Object.keys(things).length){
    // Touching the spot opens its page, which takes payment once.
    finger([[x,y]]);assert.equal(panel,'project');assert.equal(project(k).n,n);every(layout);let had=state.coins,bag=copy(g.basket);tap('Get it ready');assert.equal(had-state.coins,coins);for(let t in things)assert.equal(bag[t]-g.basket[t],things[t]);assert(!payStep(k));assert.equal(had-state.coins,coins);spent+=coins;until=0;ok1()
   }
   let used=yardLeft();
   if(act==='fill'){finger([[x,k==='bath'?y-22:y+4]],true);assert(workNow());clock+=700;updateDrag(x,k==='bath'?y-22:y+4);layout();assert.equal(project(k).n,n);clock+=700;updateDrag(x,k==='bath'?y-22:y+4);lift([x,y])}
   else finger(move[act].map(([u,v])=>[x+u,y+v]));
   assert.equal(project(k).n,n+1,label);assert.equal(yardLeft(),used-1);assert(!project(k).paid);T+=.3;every(layout);T+=2;
   // No more here today, by hand or by any button.
   assert(!buildStep(k));if(!built(k)){until=0;finger([[x,k==='path'?y:y+4]]);assert.equal(toast,'More to do here from 5 am');openProject(k);every(layout);assert(!has('Do it by hand')&&!has('Get it ready'))}
   day++;clock=noon+day*DAY;ok1()
  }
  assert(built(k));assert.equal(state.coins,500-spent);assert.equal(spent,{path:25,bath:30,pond:45}[k]);assert.deepEqual(paid.filter(a=>a==='build'),['build']);assert(state.year.m['2026-07'].list.some(a=>a.t==='build'));
  dismiss();until=0;k==='path'?openProject('path'):tap(projects[k].name);assert.equal(panel,'project');for(let s of projects[k].looks){tap(s);every(layout);ok1()}assert.equal(farLook(k),2);dismiss()
 }
 // Not enough, and no jobs left, both say so. Paid steps keep.
 {let g=far({bath:{n:2}});state.coins=10;openProject('bath');assert(sees('You need a few more coins'));state.coins=50;assert(sees('Clear plots in the garden'));g.basket={grass:1};assert(payStep('bath'));assert.equal(state.coins,20);for(let i=0;i<6;i++)useJob();openProject('bath');assert(sees("All of today's garden jobs"));assert(!buildStep('bath'));assert(project('bath').paid);clock+=DAY;assert(buildStep('bath'));ok1()}
 // The page with all three, in every state.
 for(let n of [0,1,3,5]){far({path:{n:min(n,4)},bath:{n:min(n,4)},pond:{n}});show('projects');every(layout);for(let k of first){show('projects');tap(projects[k].name);assert.equal(projectID,k);every(layout)}}
 // Day, dusk, night and every season draw.
 for(let [m,h] of [[0,9],[3,13],[6,19],[9,23]])for(let n of [0,2,5]){far({path:{n:min(n,4),look:1},bath:{n:min(n,4),look:1},pond:{n,look:1}});clock=new Date(2026,m,14,h).getTime();every(()=>{for(let q=0;q<4;q++){T+=22;layout()}})}
 clock=noon;
 // ---- Guests. Each place shows its own, and a guest needs its project and its time of year.
 {let who=(o,m,h)=>{far(o);clock=new Date(2026,m,14,h).getTime();return guestsHere(true).filter(k=>yardGuests[k][1]())},all3={path:{n:4},bath:{n:4},pond:{n:5}};
 assert.deepEqual(copy(who({},6,13)),[]);assert.deepEqual(copy(who({path:{n:4}},6,13)),['Pied wagtail']);assert.deepEqual(copy(who({path:{n:3},bath:{n:3},pond:{n:4}},6,13)),[]);
 assert.deepEqual(copy(who(all3,6,13)),['Pied wagtail','Blackbird','Common frog','Southern hawker']);assert.deepEqual(copy(who(all3,0,13)),['Pied wagtail','Blackbird','Grey heron']);assert.deepEqual(copy(who(all3,0,23)),['Blackbird']);assert.deepEqual(copy(who(all3,3,13)),['Pied wagtail','Blackbird','Common frog']);
 for(let k of guestsHere(true).slice(0,5)){let m=k==='Grey heron'?9:6;far(all3);clock=new Date(2026,m,14,13).getTime();for(let q of guestsHere(true))if(q!==k)state.yard.seen[q]=clock;T=22*7+1;paid=[];every(layout);tap('Look at the '+k.toLowerCase());assert.equal(panel,'guest');assert(sees(k));every(layout);meetGuest(k);assert.deepEqual(paid.filter(a=>a==='guest'),['guest']);tap('Garden guests');assert(has(k));every(layout);tap('By the shop');assert(!has(k));every(layout);ok1()}}
 clock=noon;T=5;assert.equal(guestsHere(false).length,6);assert.equal(guestsHere(true).length,15);
 for(let k of keys(yardGuests))assert(sprites[yardGuests[k][0]],k);
 // Before the gate opens, the page is as it was.
 {garden();show('guests');assert(!has('By the shop'));every(layout)}
 // The garden calls once there is something ready to do, and not before anything is started.
 {let g=far({});assert.equal(farCalls(),0);g.far.path={n:1};assert.equal(farCalls(),1);g.far.path={n:2};state.coins=0;assert.equal(farCalls(),0);state.coins=90;assert.equal(farCalls(),1);g.far.path.day=jobDay();assert.equal(farCalls(),0)}
 // ---- Saves. No far end is fine, and nonsense is not.
 {let g=far({pond:{n:2,day:'x',paid:true,look:1}});ok1();delete g.far;ok1();for(let bad of [{hut:{n:1}},{path:{n:5}},{path:{n:-1}},{path:{n:1.5}},{pond:{n:1,look:3}},{pond:{n:1,paid:1}},{pond:null},3]){g.far=bad;assert(!valid(copy(state)),JSON.stringify(bad))}}

 // ---- Where fish live. The map shows it at a glance, says what opens them, and leads to the first one.
 const fishMap=(n,trap=false)=>{shop('Snail');state.known=kinds.filter(k=>!isFish(k)&&!mythic(k)).slice(0,n);let w=wildStock();w.traps=[true,false,false,...trap?[true]:[]];w.set=null;w.bait=[1,1,1];delete w.fish;mapSide=0;mapFish=false;mapPeek=null;spotID=2;trapID=0;openMap()};
 assert.deepEqual(copy(sites.map((_,i)=>i).filter(bothAt)),[2,5,12,13]);
 fishMap(3);assert(names(()=>draw()).includes('fishBadge'));assert(has('Set a trap here'));tap('Fish at Brook');every(layout);tap('Fish open at 6 species');assert.equal(toast,'Fish can be kept once you have found 6 species');until=0;assert(!has('Set a trap here'));tap('Critters at Brook');assert.equal(panel,'wild');tap('Land critters at Brook');tap('Set a trap here');assert.equal(panel,'forest');
 fishMap(8);assert(sees('Fish 0/3'));tap('Fish at Brook');every(layout);tap('How to catch fish');assert.equal(panel,'fishnews');every(layout);
 fishMap(8,true);tap('Fish at Brook');tap('Set a fish trap here');assert.equal(panel,'forest');assert.equal(trapID,FISHTRAP);every(layout);show('wild');tap('Land critters at Brook');tap('Set a trap here');assert.notEqual(trapID,FISHTRAP);
 fishMap(8,true);tap('Fish at Brook');tap('Critters at Brook');assert.equal(panel,'odds');assert.equal(trapID,FISHTRAP);every(layout);
 fishMap(14,true);for(let s of [5,12,13]){tap(sites[s][0]);assert.equal(spotID,s);for(let l of ['Fish at ','Land critters at ']){tap(l+sites[s][0]);every(layout)}}
 // The Rock pool still says when the tide is out, and a find to pick up is never hidden by the fish line.
 fishMap(14,true);for(let a of areas)if(a.key)state.wild[a.key]=true;state.tales={};spotID=ROCKPOOL;T=0;assert(sees(freshTracks().spot===ROCKPOOL?'Fresh tracks here':tideNote()));spotID=0;T=0;{let f=seasonFind();if(f)assert(sees('Something to pick up at'))}
 // Every locked tile can be looked at with the Fish tab showing.
 for(let n of [3,4,8]){fishMap(n);state.menus=undefined;tap('Fish at Brook');draw();let shut=hits.map(h=>h.label).filter(l=>l.startsWith('Locked ')||l==='Nature reserve');assert(shut.length>1);for(let l of shut){panel='wild';tap('Brook');tap('Fish at Brook');tap(l);every(layout)}for(let k of ['reserve','tales']){show('wild');mapPeek=k;every(layout)}mapPeek=null}
 // Reminders go one step at a time, and stop at the first catch or while the trap is out.
 fishMap(8);state.guide=true;const tip=()=>fishTip()[0]?.[0]||'';assert(tip().startsWith('You can keep fish now'));openFishNews();assert.equal(tip(),'');state.tanks[0].water=1;assert(tip().startsWith('Your water tank needs a fish'));state.wild.traps[3]=true;assert(tip().startsWith('Your fish trap is ready'));fishTip()[0][1]();assert.equal(panel,'wild');assert(has('Set a fish trap here'));state.wild.set={trap:3};assert.equal(tip(),'');state.wild.set=null;state.known.push('Minnow');assert.equal(tip(),'');
 console.log('Phase 88 passed')
}
