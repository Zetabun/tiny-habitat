// Run with node phase440.cjs. Family trees: records at laying, hatching and goodbyes, what was passed down, long lines, older saves, damaged saves and every page, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,Image:class{},requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src.replace('const courting=','let courting=')+'\n('+run.toString()+')()',sandbox);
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
 function caughtOne(kind,o={}){let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);discoverKind(p,clock);entry(p);return p}
 const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
 const ok=()=>assert(valid(copy(state)),'state is valid');
 function resident(kind,o={}){let t=fresh(),p=caughtOne(kind,{name:'Fern',...o});state.wild.carrier=[];t.pet=p;if(isFish(kind)){t.water=1;if(isSea(kind))t.salt=true}t.step=8;delete p.held;p.feeds=1;p.name='Fern';p.born=clock-6*DAY;routine(t,p);initLife(p);state.ribbons=[];return t}
 const every=f=>{for(let [w,h] of [[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]]){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const log=kind=>(state.log??={})[kind]??={first:clock-60*DAY,traits:[],seen:[],stages:[],pics:[],relics:[],awards:[]};
 // Lets grown critters go on the given days before noon, through the reserve's own rules for keepsakes.
 function gone(kind,...days){let r=state.reserve??=newReserve(noon-60*DAY);for(let d of days){log(baseOf(kind)).relics.push({name:'Fern',at:clock-d*DAY,gift:'Lily pad',...(breedOf(kind)&&{breed:breedOf(kind)})});r.homes[kind]=(r.homes[kind]||0)+1}}
  const fill=(t,k,n,from=0)=>{for(let i=from;i<from+n;i++){if(!left(t,k))assert(buy(t,k),k);assert(place(t,k,i,clock),k+' @ '+i)}},rich=()=>{let t=fresh();state.coins=9000;return t};
 const day=(d,h=12)=>new Date(2026,5,1+d,h).getTime(); const dice1=n=>()=>{n=n*16807%2147483647;return n/2147483647};
 const stocked=()=>{let t=resident('Snail');clock=day(3);t.last=clock;state.known=kinds.slice(0,6);let w=wildStock();w.trips=5;w.traps=[true,true,true];w.bait=[5000,5000,5000];w.set=null;w.dawn=dateKey(clock);return w};
 const near=(a,b,e,s='')=>assert(Math.abs(a-b)<=e,s+' '+a+' is not '+b);
 const wild=(kind,o={})=>{let p=makePet({...rollCritter(kind),breed:0,moonlit:false,grown:true,aged:8,...o},clock-9*DAY);if(!p.breed)delete p.breed;p.name=o.name||'';return p};
 // A baby born by the game's own steps: an egg laid by the pair, taken to the incubator and hatched.
 function pairUp(t,a,b){t.pet=a;t.mate=b;t.step=8;for(let p of [a,b]){delete p.held;routine(t,p);initLife(p);entry(p)}delete t.young;delete t.brood;t.restAt=0;return t}
 function lay(t){t.court=COURT-1;let was=courting;courting=()=>true;for(let i=0;i<99&&!t.brood;i++){t.court=COURT-1;courtship(t,stats(t),clock,1)}courting=was;assert(t.brood);ok()}
 function born(t,name){lay(t);state.incubator??=newIncubator(clock);assert(moveEgg(t));let w=state.incubator,i=w.eggs.findIndex(Boolean);clock+=HR;hatchCup(i,clock,false);let p=t.young;assert(p,'A baby');if(name){p.name=name;entry(p)}dismiss();ok();return p}
 const list=()=>state.tree?.list||[];
 // ---- Nobody has a record until there is an egg. Then both parents do, and the baby when it hatches.
 {let t=fresh(),a=wild('Snail',{gender:'Male',name:'Pip',coat:1}),b=wild('Snail',{gender:'Female',name:'Fern',coat:2});state.known=['Snail'];pairUp(t,a,b);ok();assert.equal(state.tree,undefined);assert.equal(a.tid,undefined);
 show('pet');profileTab=4;assert(sees('Caught in the wild')&&!has('Family tree'));dismiss();
 lay(t);assert.equal(list().length,2);assert.deepEqual(copy(t.brood.child.kin),[a.tid,b.tid]);delete t.brood;t.restAt=0;
 let c=born(t,'Moss');assert.equal(list().length,3);let r=recordOf(c.tid);assert.deepEqual(copy(r.kin),[a.tid,b.tid]);assert.equal(r.name,'Moss');assert.equal(r.gen,1);assert.deepEqual(copy(r.look),copy(c.look));assert.deepEqual(copy(r.stats),copy(c.stats));
 assert.deepEqual(parentsOf(r).map(q=>q.name),['Fern','Pip'],'Mother first');assert.deepEqual(youngOf(a.tid).map(q=>q.name),['Moss']);assert.equal(youngOf(c.tid).length,0);
 let d=born((delete t.young,t),'Dew');assert.equal(list().length,4,'Parents are not written down twice');
 // Names follow, and records outlive the critter.
 c.name='Mossy';entry(c);assert.equal(recordOf(c.tid).name,'Mossy');c.held=clock;(state.wild??=wildStock()).carrier=[c];delete t.young;state.tree.list.forEach(q=>assert(!q.went));
 assert(retire(t,a,clock));let gone=recordOf(a.tid);assert(gone.went&&gone.name==='Pip'&&!livingRecord(a.tid));ok();assert(whereIs(gone).startsWith('Back in the wild since'));assert(setFree(c));assert(recordOf(c.tid).went);ok();
 openTree(d.tid);assert(sees("Dew's family")&&sees('Pip')&&sees('Fern'));let s=restoreWorld(copy(state));assert.deepEqual(copy(s.tree),copy(state.tree),'Loading changes nothing');console.log('Records passed')}
 // ---- Three generations, seen on every screen size, by tapping.
 {let t=fresh(),mk=(n,g,o={})=>wild('Frog',{name:n,gender:g,...o});state.known=['Frog'];
 pairUp(t,mk('Bramblewoods','Male'),mk('Marigoldlily','Female'));let e=born(t,'Clover');e.gender='Female';recordOf(e.tid).gender='Female';delete t.young;
 pairUp(t,mk('Pip','Male'),mk('Fern','Female'));let f=born(t,'Moss');f.gender='Male';recordOf(f.tid).gender='Male';delete t.young;
 let before=state.coins;pairUp(t,f,e);let g=born(t,'Sorrel');assert.equal(g.gen,2);assert.equal(state.coins,before+40,'Three generations');assert(newLine.tid===g.tid&&newLine.gen===3);
 caught=g;revealAt=T-9;show('catch');assert(sees('Generation 3 of the family!  +40 coins'));every(layout);dismiss();
 let kids=[g];for(let n of ['Dew','Tansy','Rue','Teasel']){delete t.young;kids.push(born(t,n))}delete t.young;wildStock().carrier=kids.slice(0,2);for(let k of kids)k.held=clock;assert.equal(state.coins,before+40,'Only once');ok();
 every(()=>{openTree(g.tid);draw();for(let n of ['Bramblewoods','Marigoldlily','Pip','Fern','Clover','Moss'])assert(hits.some(h=>h.label.includes(n)),n);layout();assert(sees('No young yet')&&sees('In your carrier'));
 tap('Parent Moss '+f.tid);assert.equal(treeID,f.tid);assert(sees('Young  ×5')&&sees('Lives in bay 1'));layout();tap('More 1/2');layout();assert(sees('Sorrel'));tap('Passed down');assert.equal(panel,'passed');layout();for(let s of ['Coat','Pattern','Markings','Shade','Detail','Nature',...statNames])assert(sees(s),s);
 tap('Family tree');tap('Families');layout();assert(sees('3 generations')&&sees('Reach 5 for 80 coins'));tap('Page 1/3');layout();dismiss()});
 // From the critter's own page and back.
 state.current=0;show('pet');profileTab=4;tap('Family tree');assert.equal(panel,'tree');assert(hasBack());tap('Passed down');tap('Go back');assert.equal(panel,'tree');tap('Go back');assert.equal(panel,'pet');assert.equal(profileTab,4);dismiss();
 carryID=0;show('critter');critterTab=0;tap('Family tree');assert.equal(treeID,g.tid);tap('Find Sorrel');assert.equal(panel,'critter');dismiss();
 openTree(f.tid);tap('Find Moss');assert.equal(panel,'pet');assert.equal(tank().pet,f);dismiss();openTree(e.tid);tap('Find Clover');assert.equal(tank().pet,e,'The mate comes to the front');dismiss();ok();
 t.young=kids[2];t.young.raise=HR;delete state.wild.carrier;delete kids[2].fresh;state.family=true;openYoung(t);every(layout);tap('Tree');assert.equal(treeID,kids[2].tid);tap('Find Tansy');assert.equal(panel,'young');dismiss();
 // The hint shows until the pages have been opened.
 delete state.tree.seen;state.guide=true;assert(treeTip().length);treeTip()[0][1]();assert.equal(panel,'families');assert.equal(treeTip().length,0);dismiss();console.log('Tree pages passed')}
 // ---- What was passed down.
 {let base={kind:'Snail',gender:'Male',trait:'Lazy',coat:1,seed:1,gen:0,at:1,name:'A',look:[1,1,2,0],stats:[5,5,5,5,5]},a={...base},b={...base,gender:'Female',trait:'Timid',coat:2,look:[2,1,3,0],stats:[8,3,5,1,10]},c={...base,gen:1,trait:'Curious',coat:2,look:[1,1,0,0],stats:[9,3,5,3,10]};
 let q=Object.fromEntries(passedRows(c,a,b).map(r=>[r.name,r]));assert(!q.Coat.a&&q.Coat.b&&!q.Coat.fresh);assert(q.Pattern.a&&!q.Pattern.b);assert(q.Markings.a&&q.Markings.b);assert(q.Shade.fresh&&q.Nature.fresh);assert(q.Vitality.up&&q.Vitality.b&&!q.Vitality.a);assert(!q.Fertility.up&&q.Fertility.b&&!q.Fertility.a);assert(q.Hardiness.a&&q.Hardiness.b);assert(q.Charm.a&&q.Charm.b,'As near to both');
 for(let [x,y] of [[null,b],[a,null],[{id:1,kind:'Snail',faint:true,name:'',gen:0},b],[{...a,look:undefined},b]])for(let r of passedRows(c,x,y)){assert(r.v!=null);if(!x||!y||x.faint)assert(!r.fresh&&!r.up)}
 console.log('Passed down passed')}
 // ---- Long lines pay at 3, 5, 8, 12 and 20, once each, and the list never grows without end.
 {let t=fresh();state.known=['Woodlouse'];let start=state.coins,a=wild('Woodlouse',{gender:'Male',name:'A'});for(let i=0;i<21;i++){let b=wild('Woodlouse',{gender:a.gender==='Male'?'Female':'Male',name:'B'});pairUp(t,a,b);a=born(t,'N'+i);delete t.young}
 assert.equal(state.tree.best,22);assert.equal(state.coins-start,40+80+150+250+400);t.pet=a;routine(t,a);delete t.mate;show('families');assert(sees('Every line reward earned!'));every(layout);dismiss();
 for(let i=0;i<700;i++){let r=copy(recordOf(a.tid));delete r.id;addRecord(state,{...r,went:clock})}assert(list().length<=TREEMAX);assert(recordOf(a.tid),'Those at home are never forgotten');ok();openTree(a.tid);every(layout);assert(JSON.stringify(state.tree).length<110000,'Small enough to save '+JSON.stringify(state.tree).length);dismiss()
 // Somebody whose parents have been forgotten still has a page.
 let r=recordOf(a.tid);assert(r.kin.some(i=>!recordOf(i)));show('tree');treeID=a.tid;look();show('passed');draw();console.log('Long lines passed')}
 // ---- Older saves: families are worked out from seeds, names and old friends.
 {let t=fresh(),a=wild('Frog',{gender:'Male',name:'Pip'}),b=wild('Frog',{gender:'Female',name:'Fern'}),old=wild('Frog',{gender:'Female',name:'Ivy'});state.known=['Frog'];pairUp(t,a,b);
 let mk=(x,y,name,o={})=>{let c=makePet({...childOf(x,y),grown:true},clock-3*DAY);c.name=name;c.hatched=true;c.held=clock-DAY;Object.assign(c,o);return c};
 let one=mk(a,b,'One'),two=mk(a,old,'Two'),three=mk(one,two,'Three'),four=mk({...a,name:'Nobody',seed:77},b,'Four');
 remind(old,clock-DAY,'Lily pad');let five=mk(a,b,'Five');delete five.folk;wildStock().carrier=[three,one,two,four,five];t.brood={ms:0,at:clock,child:childOf(a,b)};state.incubator=newIncubator(clock);state.incubator.eggs[0]={child:childOf(a,b),ms:0,wet:0,dial:3,turns:0,turnMs:0};
 let s=copy(state);delete s.tree;assert(valid(s));state=restoreWorld(s);ok();let by=n=>list().find(r=>r.name===n),[p3,p1,p2,p4,p5]=carried(),names=r=>parentsOf(r).map(q=>q.name).sort().join();
 assert.equal(names(by('One')),'Fern,Pip');assert.equal(names(by('Two')),'Ivy,Pip');assert.equal(names(by('Three')),'One,Two');assert.equal(names(by('Four')),'Fern,Nobody');assert.equal(names(by('Five')),'Fern,Pip');assert(by('Nobody').faint&&!by('Ivy').faint&&by('Ivy').went);assert.equal(by('Three').gen,2);assert.equal(state.tree.best,3);
 assert.equal(list().filter(r=>r.name==='Pip').length,1);assert(p3.tid&&state.tanks[0].brood.child.kin.length===2&&state.incubator.eggs[0].child.kin.length===2);
 let coins=state.coins;openFamilies();assert.equal(state.coins,coins+40,'Lines from before are paid on the first look');openFamilies();assert.equal(state.coins,coins+40);for(let r of list()){openTree(r.id);every(layout);if(parentsOf(r).some(q=>q&&!q.faint)){show('passed');every(layout)}}tap('Done');
 openTree(by('Nobody').id);assert(sees('Only the name is known'));assert(!has('Passed down'));tap('Find Nobody');dismiss();
 hatchCup(0,clock+DAY,false);let baby=list().at(-1);assert.equal(names(baby),'Fern,Pip');ok();
 // Seeds that clash cannot send it round in a circle.
 fresh();state.known=['Frog'];let x=wild('Frog',{name:'X',gender:'Male'}),y=wild('Frog',{name:'Y',gender:'Female'});x.parents=['Y','Y'];x.folk=[y.seed,y.seed];y.parents=['X','X'];y.folk=[x.seed,x.seed];x.held=y.held=clock;state.wild={...wildStock(),carrier:[x,y]};growTree(state);ok();assert(list().every(r=>!r.kin||r.kin.every(i=>i<r.id)));
 // Without a family there is nothing to keep.
 fresh();let q=copy(state);restoreWorld(q);assert.equal(q.tree,undefined);openFamilies();assert(sees('When a pair has a baby'));every(layout);tap('How pairs work');dismiss();console.log('Older saves passed')}
 // ---- Damaged trees are refused.
 {let t=fresh();state.known=['Snail'];pairUp(t,wild('Snail',{gender:'Male',name:'A'}),wild('Snail',{gender:'Female',name:'B'}));born(t,'C');ok();
 for(let bad of [w=>w.list=null,w=>w.n=1,w=>w.paid=9,w=>w.best=-1,w=>w.list[2].kin=[3,1],w=>w.list[2].kin=[1],w=>w.list[0].kind='Dragon',w=>w.list[1].id=1,w=>w.list[0].coat=9,w=>w.list[0].name=5,w=>w.list[0].stats=[1],w=>delete w.list[0].gender,w=>w.seen='x',w=>w.list[0].went=-4,w=>w.list[0].look=[9,9,9,9]]){let s=copy(state);bad(s.tree);assert(!valid(s),String(bad))}
 for(let bad of [p=>p.tid=-1,p=>p.tid='x']){let s=copy(state);bad(s.tanks[0].pet);assert(!valid(s),String(bad))}
 // A number that points at nobody is harmless.
 {let s=copy(state);s.tanks[0].pet.tid=99;assert(valid(s));state=restoreWorld(s);show('pet');profileTab=4;assert(!has('Family tree'));dismiss();openTree(99);assert.equal(panel,'families');dismiss()}console.log('Damaged trees passed')}
 // A small stand-in for Web Audio that remembers what was asked of it.
 let made=[];
 class Node{constructor(kind){this.kind=kind;this.to=[];this.gain=this.param(1);this.frequency=this.param(0);this.Q=this.param(1);this.delayTime=this.param(0);made.push(this)}
 param(v){return {value:v,setValueAtTime(){},linearRampToValueAtTime(a){this.peak=a},exponentialRampToValueAtTime(){},setTargetAtTime(a){this.value=a}}}connect(n){this.to.push(n)}start(at){this.at=at}stop(at){this.end=at}}
 class Context{constructor(){this.state='running';this.currentTime=0;this.sampleRate=100;this.destination={}}resume(){}suspend(){}close(){}createOscillator(){return new Node('osc')}createGain(){return new Node('gain')}createBiquadFilter(){return new Node('filter')}createDelay(){return new Node('delay')}createBufferSource(){return new Node('noise')}createBuffer(){return {getChannelData:()=>new Float32Array(9)}}}
 // ---- Rain and wind are one unbroken sound. Short bursts, repeated, sounded like a broom.
 {fresh();window.AudioContext=Context;state.muted=false;unlockAudio();let sky='rain',was=weatherAt;weatherAt=()=>sky;nextCall=1e9;nextAmbience=0;made=[];let noise=()=>made.filter(a=>a.kind==='noise'),run=s=>{for(let i=0;i<s*4;i++){audio.currentTime+=.25;T+=.25;ambience()}};
 run(60);assert.equal(noise().length,1,'One sound for a minute of rain');let r=noise()[0];assert(r.loop&&r.end===undefined);let level=()=>blowing.rain.g.gain.value;for(let i=0;i<40;i++){run(2);assert(level()>=airs.rain.gain*airs.rain.calm-1e-9&&level()<=airs.rain.gain+1e-9)}
 sky='wind';run(5);assert.equal(noise().length,2);assert(blowing.rain.end,'The rain fades out');sky='rain';run(2);assert.equal(noise().length,2,'The same rain comes back');assert(!blowing.rain.end&&level()>.01);sky='sun';run(20);assert.deepEqual(keys(blowing),[]);assert(noise().every(a=>a.end>0));run(60);assert.equal(noise().length,2,'Calm weather has no hiss');
 sky='wind';run(3);closeSound();assert.deepEqual(keys(blowing),[]);weatherAt=was;delete window.AudioContext;state.muted=true;console.log('Weather sounds passed')}
 // ---- A new critter's page says what each fact is about, and no page shows a bare percentage for a colour.
 {assert.deepEqual(coatOdds.map(oneIn),['2 in 3','1 in 4','1 in 11','1 in 40','1 in 400','1 in 400']);
 for(let coat=0;coat<6;coat++)for(let o of [{},{moonlit:true},{parents:['Pip','Fern']},{hatched:true}])for(let reward of [true,false]){let t=fresh(),p=wild('Woodlouse',{coat,...o});state.known=['Woodlouse'];t.pet=p;t.step=8;routine(t,p);p.reward=reward;entry(p);show('pet');
 assert(sees(p.moonlit?'Real colour':'Colour')&&sees('Traits')&&sees(coats[coat])&&sees('What will you call it?')&&has('Choose a name')&&has('Call it '+freshName(p)));assert(!words.some(s=>/%/.test(s)&&/chance/.test(s)));if(coat===2&&!o.parents)assert(sees('Rare find! Only 1 in 11 in the wild.'));if(reward&&!coat)every(layout);else layout();
 if(coat===3){p.name='Bob';openLook(p);assert(sees('1 in 40')||p.moonlit);assert(!words.includes('2.5%'));layout()}dismiss()}
 show('colours');assert(sees('1 in 11'));layout();dismiss();console.log('Naming page passed')}
 for(let [v,title,lines] of CHANGES){let n=lines.reduce((n,s)=>n+11*wrap(s,148).length+6,0);assert(n<=188,v+' is too long for its page: '+n)}
 console.log('Phase 44 passed')
}
