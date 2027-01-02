// Run with node phase950.cjs. The help book: every part of the game can be looked up, in words that fit, and shut parts say what opens them.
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

 const chapter=n=>helpBook.findIndex(a=>a[0]===n),rowsOf=()=>helpBook.flatMap(([name,,list])=>list().map(r=>[name,...r])),line=t=>rowsOf().find(r=>r[2]===t);
 const ready=(...k)=>{shop(...k);state.intro.today=clock;quiet();draw();quiet();return state.tanks[0]};
 // Every menu and every one-time page has a line of its own. Something new in the game must be added here and to the book.
 {
  ready('Frog','Snail');
  const menus={Guests:'Guests from friends',Shop:'Food',Care:'Looking after it',Bays:'More tanks',Map:'Catching',Book:0,More:0,Tank:'Habitat fit',Goals:'What to do next',Guide:0,Routine:'Sleep',Counter:'Visitors',Bait:'Live bait',Visitors:'Visitors','My shop':'XP and ranks',Garden:'Clearing it up',Decor:'Your shop floor',Floor:'Your shop floor',Carrier:'Moving in',Helpers:'Helpers',Eggs:'The incubator',Reserve:'Letting go',Graphs:'Your story',Cards:'Cards',Moonlit:'Moonlit critters',Finds:'Finds',Status:'Real life',Kinds:'Colours and kinds',Events:'Open days',Photos:'Photo challenges',Sets:'Tank sets',Surveys:'Surveys',Today:'What to do next',Friends:'Growing old'};
  const pages={party:'The valley party',neighbours:'Good neighbours',pals:'Guests from friends',calls:'Calls',letgo:'Letting go',hide:'The hide',away:'Keep somebody away',longwatch:'Watching',rod:'Fishing',livebait:'Bait for fishing',faces:'New faces',xp:'XP and ranks',today:'What to do next',toys:'Toys',special:'Special pieces',snaps:'Photo challenges',fair:'Open days',sets:'Tank sets',below:'Underground',survey:'Surveys',sea:'Rock pools',year:'Year in the wild',cam:'The Critter Cam',wish:'Little wishes',post:'News from the wild',fishcare:'Gentle fish care',trips:'Trips to far places',desert:'The desert'};
  for(let k of keys(menuInfo)){assert(k in menus,k+' has no help');if(menus[k])assert(line(menus[k]),k)}
  for(let k of keys(intros)){assert(k in pages,k+' has no help');assert(line(pages[k]),k)}
  assert.equal(helpBook.length,14);assert.equal(new Set(rowsOf().map(r=>r[2])).size,rowsOf().length,'no title twice');
 }
 // Every page at every size, in new games, small ones and real ones. Words fit two lines, shut lines say why, and links open.
 let checked=0;
 const read=()=>{
  for(let i=0;i<helpBook.length;i++){
   let [name,icon,list]=helpBook[i],rows=list();assert(sprites[icon],icon);assert(tw(name)<=58,name);assert(rows.length>3);
   for(let [pic,title,s,why,go] of rows){checked++;assert(sprites[pic],pic);assert(wrap(s,130).length<3,s);assert(tw(title)<118,title);assert(why===undefined||typeof why==='string',title);if(why)assert(wrap(why,130).length<3,why);assert(!/undefined|NaN|three hours|3 hours/.test(s+(why||"")),s);assert(go==null||typeof go==='function')}
   if(chapterShut(i)){assert(rows.every(r=>r[3]));continue}
   for(let q=0;q*6<rows.length;q++){quiet();openChapter(i,q);look();layout();
    rows.slice(q*6,q*6+6).forEach(([,title,s,why,go])=>{let all=look(),link='More about '+title.toLowerCase();assert(all.includes(wrap(why||s,130)[0]),title);assert.equal(has(link),!!go&&!why,link);
     if(go&&!why){let before=JSON.stringify([state.coins,state.xp]);tap(link);assert(panel&&panel!=='helpbook',link+' opens something');layout();assert.equal(JSON.stringify([state.coins,state.xp]),before);assert(hasBack(),link+' has a way back');goBack();assert.equal(panel,'helpbook',link);assert.equal(helpChapter,i);helpPage=q;draw()}})}
  }
  quiet()
 };
 {
  ready('Frog','Snail');read();
  every(()=>{for(let i=0;i<helpBook.length;i++)for(let q of [0,1]){quiet();openChapter(i,q);layout()}quiet();show('help');layout();quiet();tab=2;show('book');layout();quiet();show('settings');layout();quiet();openToday();layout()});
  for(let q of games){if(watching)watchMode(false);clock=q.at;state=restoreWorld(typeof q.save==='string'?JSON.parse(q.save):copy(q.save));state.muted=true;(state.intro??={}).today=clock;tick();absence=null;quiet();state.current=max(0,state.tanks.findIndex(t=>t.pet?.name));read();ok()}
  state=blank(clock);state.muted=true;quiet();show('help');look();layout();for(let i=0;i<helpBook.length;i++){let why=chapterShut(i);tap(helpBook[i][0]+' help');assert.equal(panel,why?'help':'helpbook');if(why){assert.equal(toast,why)}else goBack();until=0}
  console.log('Pages passed')
 }
 // A page that is ready, and only waits its turn to be introduced, never says to do what has been done already.
 {
  ready('Frog','Snail');let was={...intros};
  const rows={away:0,longwatch:0,rod:0,livebait:0,faces:0,xp:0,today:0,toys:'Toys',special:'Special pieces',below:'Underground',sea:'Rock pools',year:'Year in the wild',cam:'The Critter Cam',wish:'Little wishes',fishcare:'Gentle fish care',trips:'Trips to far places',desert:'The desert'};
  state.intro={};state.known=['Snail','Frog'];for(let k in rows)if(rows[k]){intros[k]=[()=>true,was[k][1]];if(!['toys','special','desert'].includes(k))assert(/very soon/.test(line(rows[k])[4]),k+': '+line(rows[k])[4]);intros[k]=[()=>false,was[k][1]];assert(line(rows[k])[4]&&!/very soon/.test(line(rows[k])[4]),k);state.intro[k]=clock;assert(!line(rows[k])[4],k);delete state.intro[k];intros[k]=was[k]}
  // The hide asks for the first thing that is really missing.
  const hut=()=>line('The hide')[4];state.known=kinds.slice(0,5);state.reserve=null;assert.equal(hut(),'Find '+HIDENEED+' species first');state.known=kinds.slice(0,HIDENEED);assert.equal(hut(),'Release an adult first');state.reserve=newReserve(clock);assert.equal(hut(),'Walk round the reserve first');state.reserve.walk=clock;assert.equal(hut(),'Opens very soon');state.intro.hide=clock;assert.equal(hut(),'');
  assert(line('Buried finds')&&line('Your counter')&&line('Things that help'));console.log('Reasons passed')
 }
 // Introductions: what is on the screen comes first, and somebody with a few waiting may see a second one in a visit.
 {
  ready('Frog','Snail');let was={...intros};for(let k in intros)intros[k]=[()=>false,was[k][1]];const on=(...list)=>list.forEach(k=>intros[k]=[()=>true,was[k][1]]),off=k=>intros[k]=[()=>false,was[k][1]];
  delete state.menus;state.intro={};on('toys','fair');assert.equal(introDue(),'fair');on('fishcare','below');assert.equal(introDue(),'below');off('below');assert.equal(introDue(),'fishcare');
  state.intro={today:clock};assert.equal(introDue(),'','one at a time');clock+=CATCHUP+1;assert.equal(introDue(),'','not on the first day');clock+=PACE;assert.equal(introDue(),'fishcare');
  state.intro={today:clock-2*DAY,away:clock};assert.equal(introDue(),'');clock+=CATCHUP+1;assert.equal(introQueue().length,3);assert.equal(introDue(),'fishcare');openIntro('fishcare');clock+=CATCHUP+1;on('sets');assert.equal(introQueue().length,3);assert.equal(introDue(),'','never three');clock+=PACE;assert.equal(introDue(),'fair');
  state.intro={today:clock-2*DAY,away:clock-CATCHUP-1,fishcare:clock-3*DAY};off('sets');assert.equal(introDue(),'','two can wait');
  for(let k in was)intros[k]=was[k];console.log('Queue passed')
 }
 // Juniper, and what opens late in the game, are never forgotten.
 {
  ready('Frog','Snail');state.known=kinds.filter(k=>!farHome(k)).slice(0,TRIPNEED);state.trips=null;delete state.intro.trips;delete state.intro.desert;state.coins=900;assert(!tripTip().length);state.intro.trips=clock;assert.equal(tripNew(),'rain');assert.equal(tripTip().length,1);assert(boardRows().some(r=>r[2]==='Juniper can go on a trip for you.'));tripTip()[0][1]();assert.equal(panel,'fartrip');quiet();
  state.coins=10;assert(!tripTip().length);state.coins=900;assert(sendJuniper('rain',clock));assert(!tripTip().length);state.trips={done:{rain:2}};assert(!tripTip().length);state.intro.desert=clock;assert.equal(tripNew(),'desert');tripTip()[0][1]();assert.equal(tripTo,'desert');every(layout);quiet();state.trips.done.desert=1;assert(!tripTip().length);
  // Everything else is open: the board still says what comes next, until there is nothing left.
  state.menus={open:keys(menuInfo),fresh:[],news:[],at:clock};for(let k of ['fair','snaps','sets','survey','today'])state.intro[k]=clock;for(let a of areas)if(a.key)state.wild[a.key]=true;state.trips=null;delete state.intro.trips;delete state.intro.desert;delete state.intro.hide;state.reserve=newReserve(clock);state.reserve.walk=clock;
  const next=()=>nextDoor();state.known=kinds.slice(0,13);let seen=[];for(let n=13;n<=30;n++){state.known=kinds.slice(0,n);if(n>=HIDENEED)state.intro.hide=clock;let q=next();assert(!q||q.every(v=>typeof v==='string')&&sprites[q[0]],n+'');if(q){seen.push(q[1]);boardNow=null;show('today');every(layout);assert(sees('Opens next: '+q[1]));quiet()}}
  assert(seen.includes('The hide')&&seen.includes('Trips'),seen.join());state.intro.trips=clock;state.known=[...kinds];assert.equal(next()[1],'The desert');state.intro.desert=clock;assert.equal(next(),null);console.log('Late game passed')
 }
 // The ways in: the Guide, Settings and the Today board. Each goes back to where it came from.
 {
  ready('Frog');tab=2;show('book');assert(has('Milestones')&&has('Replay tutorial')&&(has('Hide hints')||has('Show hints')));tap('Health help');assert(sees('A missed meal'));tap('Chapters');assert.equal(panel,'book');assert.equal(tab,2);dismiss();
  show('settings');tap('Help book');assert.equal(panel,'help');tap('Catching help');tap('Page 1/2');assert(sees('Night critters'));tap('Chapters');assert.equal(panel,'help');tap('Done');assert.equal(panel,'settings');dismiss();
  openToday();tap('Help book');assert.equal(panel,'help');tap('Done');assert.equal(panel,'today');dismiss();
  openChapter(2);tap('Chapters');assert.equal(panel,'help','opened by a tip');tap('Done');assert.equal(panel,'');
  beginPractice();quiet();tab=2;show('book');look();layout();endPractice();
  console.log('Ways in passed')
 }
 // Tips come when a rule starts to matter, and stop once the page has been read. They never hide what a critter needs now.
 {
  let t=ready('Frog','Snail');t.pet.health=60;let h=healthHint(t);assert(h[0].includes('health works'));assert.equal(helpHint(t)[0],h[0]);h[1]();assert.equal(panel,'helpbook');assert(sees('Gone exploring'));dismiss();assert.equal(healthHint(t),null);assert.equal(bookTips(t).length,0,'the book is known now');ok();
  ready('Frog','Snail');t=state.tanks[0];t.pet.health=100;t.pet.aged=t.pet.life-2;assert(isElder(t.pet,now()));h=bookTips(t)[0];assert(h[0].includes('elder'));h[1]();assert(sees('Growing old'));dismiss();
  ready('Frog','Snail');t=state.tanks[0];t.pet.health=100;h=bookTips(t)[0];assert(h[0].includes('help book'));h[1]();assert.equal(panel,'help');dismiss();assert.equal(bookTips(t).length,0);ok();
  let was=copy(state);delete was.pond.told;assert(valid(was));was.pond.told={other:true};assert(!valid(was));
  console.log('Tips passed')
 }
 // The words match the rules: what a missed meal does, when somebody leaves, the first trap of a day, prizes and goodbyes.
 {
  assert.equal(WARN_HOURS,24);assert.equal(LEAVE_HOURS,72);assert(line('A missed meal')[3].includes('a day'));assert(line('Gone exploring')[3].includes('3 hungry days'));
  assert.equal(DAWN_MS,120000);assert(line('First trap of the day')[3].includes('two minutes'));assert.equal(FAMILY,36*HR);
  let t=ready('Frog'),p=t.pet;p.born=clock-6*DAY;assert(canLeave(p)===(stage(p)==='Adult'));p.born=clock-2*DAY;assert(!canLeave(p));
  assert(line('Habitat fit')[3].includes(homePrizes.home[1]+' coins')&&line('Personal likes')[3].includes(homePrizes.likes[1]+' coins'));
  state.known=['Frog'];delete state.intro;assert.equal(line('Toys')[4],'Find 4 species first');state.known=['Frog','Snail','Toad','Newt','Cricket'];assert.equal(line('Toys')[4],SOON);
  // Somebody who caught a shore animal before the page about rock pools came still finds it here.
  state.known.push('Shore crab');assert.equal(line('Rock pools')[4],'');
  console.log('Rules passed')
 }
 console.log('Phase 95 checks passed: '+rowsOf().length+' lines of help in '+helpBook.length+' chapters, '+checked+' read in '+games.length+' real games')
}
