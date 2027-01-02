// Run with node phase940.cjs. The Today board: what it says, where each line goes, and that it only ever guides.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),zlib=require('node:zlib');
const games=fs.readdirSync(__dirname+'/saves').flatMap(f=>JSON.parse(zlib.gunzipSync(fs.readFileSync(__dirname+'/saves/'+f))));
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const nil=()=>{},g={fillRect:nil,save:nil,restore:nil,drawImage:nil,beginPath:nil,clip:nil,rect:nil},el={getContext:()=>g,style:{},append:nil,replaceChildren:nil,getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),setPointerCapture:nil,setAttribute:nil,toDataURL:()=>'data:image/png;base64,'+Buffer.from([137,80,78,71]).toString('base64'),click(){saved.push({name:el.download,file:made.at(-1)})}};
let saved=[],made=[],paints=0,phone={};
// Every frame that is read back is a little different, as a moving tank would be.
g.getImageData=(x,y,w,h)=>{let data=new Uint8ClampedArray(w*h*4).fill(255);paints++;for(let i=0;i<400;i++){let k=(i*37+paints*w*9)%(w*h)*4;data[k]=i%9*20;data[k+1]=paints*5;data[k+2]=40}return {data}};
vm.runInNewContext(src+'\n('+run+')()',{console,assert,games,saved,phone,Uint8Array,Uint16Array,Uint32Array,atob,navigator:phone,Image:class{},File:class{constructor(a,name,o){this.bytes=a[0];this.name=name;this.type=o.type}},URL:{createObjectURL:f=>(made.push(f),'blob:x'),revokeObjectURL:nil},window:{},innerWidth:320,innerHeight:568,requestAnimationFrame:nil,setTimeout:nil,clearTimeout:nil,document:{querySelector:()=>el,createElement:()=>el},localStorage:{getItem:()=>null,setItem:nil}});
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

 const rows=()=>boardRows().map(a=>a[2]),row=s=>boardRows().find(a=>a[2].includes(s)),nap=()=>{state.intro.today=clock;quiet();draw();quiet();return state.tanks[0]};
 const ready=(...k)=>{if(watching)watchMode(false);shop(...k);return nap()},wealth=()=>[state.coins,state.xp??0,state.rep].join();
 // [name, set it up, words on the board, group, what is open afterwards]. The board must say it, and the tap must get there.
 const far={path:{n:4},bath:{n:4},pond:{n:5}},yardOut=(n=3,o={})=>{yard();state.yard.plots.forEach(p=>{p.n=n;p.at=clock});Object.assign(state.yard,{look:yardDay(),told:{find:true,pots:true,far:true,arrange:true,useful:true,callers:true,free:true},tidy:jobDay(),dug:n>2?copy(digPlots):[],tier:5,tierSeen:5},o);return state.yard};
 const snare=(o={})=>{let w=wildStock();w.set=null;w.traps[0]=true;w.bait[0]=3;assert(setTrap(0,0,0,clock,()=>.3));let p=w.set;p.start=clock-HR;p.due=clock+HR;delete p.dawn;delete p.short;delete p.quick;return Object.assign(p,o)};
 const pal=o=>caughtOne('Frog',o),cases=[
  ['hungry',t=>t.pet.food=10,'Moss is hungry.','need',()=>panel==='care'],
  ['thirsty',t=>t.pet.drink=10,'Moss is thirsty.','need',()=>panel==='care'],
  ['bored',t=>t.pet.fun=15,'Moss wants to play.','need',()=>panel==='care'],
  ['leaving',t=>{t.pet.food=0;t.pet.low=WARN_HOURS},'Moss may leave soon.','need',()=>panel==='care'],
  ['two at once',()=>state.tanks.forEach(t=>t.pet.food=10),'Moss and 1 other need care.','need',()=>panel==='care'],
  ['another tank',()=>state.tanks[1].pet.food=10,'Dot is hungry.','need',()=>state.current===1&&panel==='care'],
  ['jobs',t=>t.chores=[{name:'Scoop',i:3},{name:'Algae',i:9}],'2 things to tidy up in Moss\'s tank.','need',()=>scene==='home'&&!panel],
  ['helper',t=>t.help={feed:{on:true,level:0,n:0,work:0,at:0}},'A helper is empty.','need',()=>panel==='helpers'],
  ['unnamed',t=>{t.pet.name='';t.pet.breed=0;delete t.pet.breed},'Your new frog needs a name.','wait',()=>panel==='pet'],
  ['trap ready',()=>{let p=snare({ready:true,due:clock-1});assert(p.kind)},'Something is in your trap!','wait',()=>panel==='forest'],
  ['trap set',()=>snare({start:clock-40*6e4}),'Trap out for 40 min.','way',()=>panel==='forest'],
  ['caller',()=>shopData().next=clock-1,'Someone is waiting at the counter.','wait',()=>scene==='room'],
  ['carrier',()=>{pal()},'A frog in your carrier can move in.','wait',()=>panel==='carrier'],
  ['crows',()=>{yardOut();crowBook();state.crows.wait={t:'coins',n:5};state.crows.due=clock-1},'The crows have left you something.','wait',()=>scene==='yard'&&!farOn],
  ['compost',()=>{let g=yardOut(3,{far:copy(far)});g.lay={at:{},items:[{k:'compost',x:62,v:470}],own:{compost:1},on:[0,0,0],has:[]};g.heap={n:HEAPFILL,at:clock-HEAPTIME-1,lots:0}},'The compost is ready.','wait',()=>farOn&&panel==='heap'],
  ['loose soil',()=>yardOut(3,{dug:[0]}),'Something is under the loose soil in the garden.','try',()=>scene==='yard'&&!farOn],
  ['garden jobs',()=>yardOut(0),'Clear a plot in the garden.','try',()=>scene==='yard'&&!farOn],
  ['goals',()=>0,'Today\'s goals: 0 of 3.','try',()=>panel==='goals'],
  ['goal done',()=>{let [id,,n]=openGoals()[0];ledger().counts[id]=n},'You have finished a goal. Collect your reward!','wait',()=>panel==='goals'],
  ['watch',()=>0,'Sit and watch Moss.','try',()=>watching],
  ['no trap out',()=>{state.wild.set=null},' trap ','try',()=>panel==='forest'||panel==='wild'||panel==='trapshop'||panel==='map']
 ];
 for(let [name,set,words,group,there] of cases){
  let t=ready('Frog','Cricket');set(t);assert(valid(copy(state)),name+' makes a valid game');let a=row(words);assert(a,name+': '+rows());assert.equal(a[0],group,name);
  let was=wealth();boardNow={s:state,at:clock,rows:[a],next:nextDoor()};panel='today';assert(sees(group==='way'?boardGroups[group][0]:'A good next step'));every(layout);tap(a[2]);assert(there(),name+' went to '+[panel,scene]);assert.notEqual(panel,'today');assert.equal(wealth(),was,name+' pays nothing');look();ok()
 }
 // The home itself. Too hot, too cold or cloudy needs the player; a better home is only an idea.
 {const real=bayAlert;try{for(let [k,words,group,at] of [['Too warm','Moss is too warm.','need','climate'],['Too cold','Moss is too cold.','need','climate'],['Cloudy','Moss has cloudy water.','need',''],['Habitat','Moss wants a better home.','try','fit']]){ready('Frog');bayAlert=()=>['leaf',k];let a=row(words);assert(a,words);assert.equal(a[0],group);a[3]();assert.equal(panel,at,k)}}finally{bayAlert=real}}
 // Every line is short enough for its box, and each has a picture.
 const check=()=>{for(let [g,icon,s,go] of boardRows()){assert(boardGroups[g],s);assert(sprites[icon]||icon==='map',icon);assert(wrap(s,124).length<=2,'Too long: '+s);assert(/[.!?"]$/.test(s),s);assert.equal(typeof go,'function')}};
 // Real games, at several times of day: every line works, five at most, and it all fits.
 let lines=0,kindsSeen=new Set;
 for(let q of games)for(let gap of [0,3,9,30]){
  const open=()=>{if(watching)watchMode(false);clock=q.at+gap*HR;Date.now=()=>clock;state=restoreWorld(typeof q.save==='string'?JSON.parse(q.save):copy(q.save));state.muted=true;(state.intro??={}).today=clock;game=absence=practice=null;watching=farOn=false;tick();absence=null;quiet()};
  open();draw();quiet();check();let was=wealth(),saved=JSON.stringify(state);boardRows();nextDoor();assert.equal(JSON.stringify(state).length,saved.length,'Looking changes nothing');
  let n=boardRows().length;openToday();look();assert.equal(panel,'today');assert.equal(wealth(),was);assert(boardNow.rows.length<=BOARD&&boardNow.rows.length>=min(3,n));if(gap<9)every(layout);else layout();
  assert(!/\b(streak|left to go|minutes left)\b/i.test(words.join(' ')));
  for(let i=0;i<n;i++){open();let a=boardRows()[i];if(!a)continue;panel='today';boardGo(a[3]);assert.notEqual(panel,'today',a[2]);look();layout();lines++;kindsSeen.add(a[2].replace(/[A-Z][\w']+|\d+/g,'#'));assert(valid(copy(state)),a[2])}
 }
 assert(lines>150&&kindsSeen.size>12,[lines,kindsSeen.size].join());clock=noon;Date.now=()=>clock;
 // The trap never tells who is in it, how long is left, or that nobody came.
 for(let kind of [1,0]){ready('Cricket');let z=snare();if(!kind){z.kind=null;delete z.critter}let s=rows().join(' ');assert(!/snail|toad|frog|left|ready to check|Something/i.test(s),s);state.wild.set.ready=true;assert(!/snail|toad|frog/i.test(rows().join(' ')))}
 // Only what is open. A shut menu is never mentioned, and what opens next says how.
 ready('Snail','Frog');state.known=['Snail','Frog'];state.menus=newMenus();state.menus.open=['Shop','Care','Counter','Bays'];yardOut(0);state.menus.open=state.menus.open.filter(k=>k!=='Garden');
 assert(!rows().some(s=>/garden|crow|goal|trap/i.test(s)),rows().join());let next=nextDoor();assert(next&&next[2],'Something opens next');openToday();assert(sees('Opens next: '+next[1])&&sees(next[2]));every(layout);
 state.known=[...kinds];for(let k in menuInfo)if(!state.menus.open.includes(k))state.menus.open.push(k);state.intro=Object.fromEntries(keys(intros).map(k=>[k,clock]));shopData().regulars=[4,4,4,4,4,4];assert(!nextDoor()||!/undefined/.test(nextDoor().join()));
 // A share for each group: chores never hide good news.
 const many=['need','wait','try','way'].flatMap(g=>[1,2,3,4].map(i=>[g,'leaf',g+i,()=>0]));assert.equal(boardPick(many).map(a=>a[2]).join(),'need1,need2,wait1,wait2,try1');assert.equal(boardPick(many.slice(0,4)).length,4);
 assert.equal(boardPick([many[0],...many.slice(8)]).map(a=>a[2]).join(),'need1,try1,try2,try3,way1');
 // Nothing waiting: it says so, and always has something restful.
 ready('Frog');state.tanks[0].chores=[];snare();shopData().next=clock+HR;state.intro={today:clock};let list=boardPick();if(!allWell(list))assert.fail(list.map(a=>a[2]).join());
 openToday();assert(sees('All is well')&&sees('Nothing needs you just now.')&&sees('Sit and watch Moss.'));assert(boardNow.rows.length<=4);every(layout);tap('Done');assert(!panel);state.tanks[0].pet.food=5;openToday();assert(!sees('All is well'));
 // It changes with the game, not from one frame to the next.
 let before=boardNow;draw();assert.equal(boardNow,before);clock+=1000;draw();assert.notEqual(boardNow,before);clock=noon;
 // Introduced once, after a first visitor and a second species, and open for good from then on.
 shop('Snail','Frog');delete state.intro.today;state.known=['Snail'];assert(!todayReady());assert.equal(todayShut(),'Find 2 species first');state.known=['Snail','Frog'];shopData().regulars=[0,0,0,0,0,0];assert(!todayReady());assert.equal(todayShut(),'Help a visitor first');
 draw();assert(!has('Today'),'No Today on the keeper yet');shopData().regulars=[1,0,0,0,0,0];state.intro={};for(let k in intros)if(k!=='today')state.intro[k]=clock-9*DAY;assert(todayReady());assert.equal(introDue(),'today');
 openIntro('today');every(layout);assert(sees('Only if you like'));tap('Show me');assert.equal(panel,'today');assert(introOpen('today')&&!todayShut());assert.equal(introDue(),'');ok();dismiss();
 // From the keeper, from the More drawer, and from the welcome back.
 every(()=>{quiet();state.tanks[0].step=8;layout();tap('Today');assert.equal(panel,'today');dismiss();openMenu();menuAt=-9;layout();tap('Today');assert.equal(panel,'today');dismiss()});
 let hint=()=>{draw();return hits.findLast(h=>h.label==='Hint')};quiet();assert(hint(),'The hint still opens from its words');tool='food';draw();assert(!has('Today'),'Not while something is held');tool='';
 absence={elapsed:9*HR,pages:[{name:'Moss',rows:[['food','Food is low']]}]};awayPage=0;show('away');every(layout);tap('Today');assert.equal(panel,'today');assert.equal(absence,null);dismiss();
 // Older games have no record of it, and still open. A practice tank has no board.
 delete state.intro;ok();draw();beginPractice();assert.equal(boardRows().length,0);assert(!has('Today'));endPractice();ok();
 console.log('Phase 94 checks passed: '+cases.length+' kinds of line, '+lines+' taps in real games, only what is open, nothing given away and nothing paid')
}
