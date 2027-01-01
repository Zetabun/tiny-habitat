// Phase 107: gravel colours for every tank, and the three gentle jobs in a water tank: dusty beds, the filter and old leaves.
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
 const drawn=f=>{let was=[];const os=spr;spr=(n,...a)=>{was.push([n,...a]);return os(n,...a)};try{f()}finally{spr=os}return was},names=f=>drawn(f).map(a=>a[0]);

 const flat=s=>s.replace(/\s+/g,' '),says=s=>flat(look()).includes(s),ids=keys(gravelLook),clear=t=>{for(let a of t.cells)for(let q in a)delete a[q]};
 // A water tank with a bed of gravel, one old plant and a filter.
 const wet=(k='Perch',o={})=>{shop(k);let t=tank();t.last=clock;clear(t);for(let i=40;i<56;i++)t.cells[i].g=isSea(k)?'sand':'gravel';t.cells[45].o=isSea(k)?'wrack':'pondweed';t.cells[45].at=clock-5*DAY;t.filter=true;t.chores=[];t.pet.food=t.pet.drink=t.pet.fun=90;t.pet.next=clock+99*DAY;routine(t,t.pet);Object.assign(t,o);state.intro.fishcare=clock;return t};
 const gentle=t=>t.chores.filter(isGentle),live=(t,h)=>{for(let i=0;i<h;i++){clock+=HR;for(let p of residents(t)){p.food=p.drink=p.fun=90;p.health=95}advance(t,clock)}};
 const ev=(x,y)=>({pointerId:1,button:0,buttons:1,pointerType:'touch',preventDefault(){},clientX:(x+.5)*390/W,clientY:(y+.5)*844/H}),
 finger=path=>{draw();canvas.onpointerdown(ev(...path[0]));for(let i=1;i<path.length;i++)for(let q=1;q<=6;q++)canvas.onpointermove(ev(...path[i].map((v,j)=>path[i-1][j]+(v-path[i-1][j])*q/6)));canvas.onpointerup(ev(...path.at(-1)));draw()};
 const rub=(t,j)=>{let [x,y]=onScreen(tilePoint(j.i));finger([[x,y],[x-10,y],[x+10,y],[x-10,y],[x+10,y],[x-10,y],[x+10,y]])};
 // ---- Gravel colours.
 assert.equal(ids.length,9);assert.equal(ids[0],'natural');assert.equal(new Set(ids.map(k=>gravelLook[k][3].join())).size,9);for(let k of ids)for(let c of gravelLook[k][3])assert.match(c,/^#[0-9a-f]{6}$/);
 {let t=wet();assert(ids.every(k=>gravelOwned(k)===(k==='natural')));openGravel();assert.equal(panel,'gravels');every(layout);assert(says('In use here'));
 for(let k of ids){gravelPick=k;every(layout);assert(has(gravelLook[k][0]+' gravel'))}
 // Each is paid for once, and then free in every tank.
 state.coins=100;let was=stats(t);openGravel();tap('Ocean gravel');assert.equal(state.coins,100,'Looking is free');assert(!t.stones);tap('Buy ocean');assert.equal(state.coins,70);assert.equal(t.stones,'ocean');assert.deepEqual(state.gravels,['ocean']);ok('ocean');
 assert.deepEqual(stats(t),was,'A colour changes nothing for the fish');tap('Natural gravel');tap('Use in this tank');assert.equal(t.stones,undefined);assert.equal(state.coins,70);tap('Ocean gravel');tap('Use in this tank');assert.equal(state.coins,70);assert.equal(state.gravels.length,1);
 // A rank or a few more coins may be needed.
 state.coins=5;assert(!useGravel(t,'jade'));assert.equal(state.coins,5);assert.equal(t.stones,'ocean');state.coins=500;let xp=state.xp;const rep=reputation;
 reputation=()=>2;openGravel();gravelPick='rose';assert(says('Rose opens at shop rank 3.'));assert(!useGravel(t,'rose'));assert.equal(state.coins,500);reputation=()=>3;assert(useGravel(t,'rose'));assert.equal(state.coins,460);reputation=rep;
 // The bed is drawn in its colour, in water and on land, and the picture changes at once.
 const inks=f=>{let s=new Set,o=rect;rect=(x,y,w,h,c)=>{s.add(c);return o(x,y,w,h,c)};try{f()}finally{rect=o}return s};
 quiet();for(let k of ids){t.stones=k==='natural'?undefined:k;let s=inks(()=>{draw()});assert(s.has(gravelLook[k][3][0]),k)}
 shop('Snail');let land=tank();land.cells[20]={g:'gravel'};for(let k of ids.slice(1)){land.stones=k;assert(inks(draw).has(gravelLook[k][3][0]),'land '+k)}ok('land');
 // The way in: the Decor shelf, the ground itself, and the help book.
 land.stones=undefined;delete land.stones;openShop('toadstools');tap('Gravel colours');assert.equal(panel,'gravels');every(layout);dismiss();focusTile=20;show('ground');every(layout);tap('Colours');assert.equal(panel,'gravels');
 assert.equal(gravelTip(land).length,1);state.gravels=['jade'];assert.equal(gravelTip(land).length,0);console.log('Gravel colours passed')}
 for(let k of gentleJobs){let s=sprites[chores[k][4]];assert(s.length<=11&&s.every(r=>r.length===s[0].length&&r.length<=11),k+' fits its marker')}
 // ---- The jobs turn up now and then, one at a time.
 {let t=wet();live(t,48);assert.equal(gentle(t).length,0,'Nothing in the first two days');live(t,24);assert.equal(gentle(t).length,1);assert.equal(gentle(t)[0].name,'Sift');ok('sift');
 // Left alone for two more weeks there is still only one, and nobody is worse off for it.
 let twin=wet();live(twin,14*24);assert.equal(gentle(twin).length,1);assert(twin.pet.health>90);
 // Over six weeks of doing each as it comes, there are fewer than one a day, and every kind is seen.
 // One tank can have a quiet or a busy spell, so this looks at the average of eight.
 const TANKS=8;let seen={},n=0;for(let i=0;i<TANKS;i++){t=wet();let own=0;for(let d=0;d<42;d++){live(t,24);for(let j of gentle(t)){seen[j.name]=(seen[j.name]||0)+1;own++;clean(t,t.chores.indexOf(j))}}assert(own>0&&own<42,own+' jobs in one tank');n+=own/TANKS}
 assert.deepEqual(keys(seen).sort(),[...gentleJobs].sort());assert(n>=12&&n<=30,n+' jobs on average in six weeks');ok('six weeks');
 // No filter, no filter job. No bed or plants, no work at all. And an empty tank stays quiet.
 t=wet('Perch',{filter:undefined});delete t.filter;seen=new Set;for(let d=0;d<30;d++){live(t,24);for(let j of gentle(t)){seen.add(j.name);clean(t,t.chores.indexOf(j))}}assert(!seen.has('Rinse')&&seen.size===2);
 t=wet();delete t.filter;clear(t);live(t,20*24);assert.equal(gentle(t).length,0);t=wet();t.pet=null;live(t,10*24);assert.equal(gentle(t).length,0);
 // Sea tanks have them too, on sand. Land tanks never do.
 t=wet('Shore crab');live(t,80);assert.equal(gentle(t)[0].name,'Sift');shop('Snail');t=tank();t.cells[20]={g:'gravel'};live(t,10*24);assert.equal(gentle(t).length,0);console.log('Timing passed')}
 // ---- Each is done with a finger, pays a few coins, and starts a rest.
 for(let [name,i] of [['Sift',51],['Rinse',FILTERTILE],['Prune',45]]){let t=wet();t.upkeep={silt:60,grime:132,leaf:96,rest:0};t.soiling=40;t.chores=[{name,i}];let coins=state.coins;quiet();state.ribbons=[];every(()=>{draw();layout()});
 assert(names(draw).includes(chores[name][4]),name+' has its own marker');rub(t,t.chores[0]);assert.equal(gentle(t).length,0,name);assert.equal(state.coins,coins+chores[name][1]);assert.equal(t.soiling,22);
 assert.equal(t.upkeep[{Sift:'silt',Rinse:'grime',Prune:'leaf'}[name]],0);assert.equal(t.upkeep.rest,CAREREST);assert(JSON.stringify(t).includes(gentleWords[name]),'The diary says so');ok(name);for(let u=0;u<12;u++){T+=.09;draw()}
 live(t,24);assert.equal(gentle(t).length,0,'A rest after '+name);live(t,12);assert.equal(gentle(t).length,1,'Then the next')}
 assert.equal(new Set(Object.values(chores).map(c=>c[4])).size,keys(chores).length,'no two markers share a picture');
 // A job goes when what it was about goes.
 {let t=wet();t.chores=[{name:'Prune',i:45}];assert(place(t,'pack',45,clock));assert.equal(t.chores.filter(j=>jobFits(t,j)).length,t.chores.length);assert.equal(gentle(t).length,0)}
 console.log('Doing each job passed');
 // ---- Leaving one is fine: no alert, nothing on the Today board, and the keeper still has other things to say.
 {let t=wet();t.chores=[{name:'Sift',i:51}];assert.notEqual(bayAlert(t)?.[0],'brush');assert.equal(dueJobs(t).length,0);assert.equal(gentleTip(t).length,1);gentleTip(t)[0][1]();assert.equal(activeJob(t),t.chores[0]);quiet();task=null;
 t.chores.push({name:'Scoop',i:50});assert.equal(dueJobs(t).length,1);assert.deepEqual([...bayAlert(t)],['brush','1 job']);console.log('Never urgent passed')}
 // ---- Explained once, when the first turns up. Then it is in the help book.
 {let t=wet();delete state.intro.fishcare;assert(!careReady());t.chores=[{name:'Sift',i:51}];assert(careReady());openIntro('fishcare');assert.equal(panel,'carenews');every(layout);tap('Show me');assert.equal(panel,'');assert.equal(activeJob(t),t.chores[0]);
 t.chores=[];task=null;tool='';show('carenews');every(layout);tap('Gravel colours');assert.equal(panel,'gravels');quiet();ok('intro')}
 // Colours are for every tank, so that help page sits with the tanks. Fish help stays shut until something in it is open.
 {let rows=n=>helpBook.find(a=>a[0]===n)[2]();assert(rows('Tanks').some(r=>r[1]==='Gravel colours'));assert(!rows('Fish').some(r=>r[1]==='Gravel colours'));assert(rows('Fish').some(r=>r[1]==='Gentle fish care'))}
 // ---- Older saves are fine without any of it, and nonsense is turned away.
 {let t=wet();assert(valid(copy(state)));for(let [k,v] of [['gravels',['natural']],['gravels',['mud']],['gravels',['jade','jade']],['gravels','jade']]){let s=copy(state);s[k]=v;assert(!valid(s),k+v)}
 for(let [k,v] of [['stones','mud'],['stones',3],['upkeep',{silt:-1}],['upkeep',{silt:1,grime:'x',leaf:0,rest:0}],['upkeep',5]]){let s=copy(state);s.tanks[0][k]=v;assert(!valid(s),k+JSON.stringify(v))}
 let s=copy(state);s.tanks[0].upkeep={silt:1.5,grime:0,leaf:3,rest:2};s.tanks[0].stones='rose';s.gravels=['rose'];assert(valid(s));
 // Draining a tank forgets its upkeep and keeps its colour.
 t.pet=null;t.upkeep={silt:9,grime:0,leaf:0,rest:0};t.stones='rose';state.coins=900;fillTank(t);assert(!t.upkeep);assert.equal(t.stones,'rose');console.log('Saves passed')}
}
