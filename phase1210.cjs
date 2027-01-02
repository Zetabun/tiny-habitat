// Phase 121: a clearer first week. Three new things a day, one clear next step, a drawer with only what is open, and shorter first pages.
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

 const starts=keys(firstStarts),flat=s=>s.replace(/\s+/g,' '),says=s=>flat(look()).includes(s);
 const begin=()=>{clock=noon;state=blank(clock);state.menus=newMenus();state.noBarrel=true;state.coins+=FIRSTBARREL;state.keeper={name:'Mabel',man:false};state.muted=true;scene='home';state.current=carryID=0;spotID=trapID=lureID=0;mapFish=false;mapSide=0;T=5;quiet()};
 const ready=()=>{clock+=10000;checkTrap(clock);assert(trapReady(),'Within ten seconds')};
 // Sets the first trap, and makes sure it holds the one asked for.
 const cast=()=>tap(trapID===FISHTRAP?'Cast':'Set trap'),haul=()=>{if(state.wild.set.trap!==FISHTRAP)return tap('Open the trap');tap('Reel it in');tap('Reel it in for me');for(let i=0;i<200&&panel==='reel';i++)reelTime(.05);assert.equal(panel,'catch')};
 const meet=(k,kind)=>{begin();startTrip(k);openForest();draw();cast();let z=state.wild.set;assert(firstStarts[k].finds.includes(z.kind));if(kind){z.kind=kind;z.critter={...rollCritter(kind),grown:true,aged:6,moonlit:false}}ready();openForest();haul();revealAt=T-9;draw();return carried()[0]};
 const day=n=>{clock=noon+n*DAY;if(state.menus)state.menus.fresh=[]};
 // ---- No more than three new parts in a day, and the Today board keeps its place.
 {
  begin();assert.equal(newToday(),0);assert(!fullDay()&&menuRoom());countNew('Helpers');ok();assert.equal(state.menus.count,1);assert(String(state.menus.day).length>12,'A real date is saved');assert(menuRoom());countNew('Decor');assert(!menuRoom(),'One place is left for the Today board');assert(!fullDay());
  state.intro={today:clock};assert(fullDay()&&!menuRoom());assert.equal(soonSay('Opens very soon'),'Opens another day');for(let k of UNCOUNTED)countNew(k);assert.equal(state.menus.count,2,'What is about the screen in front is free');
  state.intro={xp:clock,rod:clock,letgo:clock,today:clock-3*DAY};assert.equal(newToday(),2);assert(menuRoom(),'Three once the board is known');
  clock+=DAY;assert.equal(newToday(),0,'A new day');assert.equal(soonSay('Opens very soon'),'Opens very soon');countNew('Garden');assert.equal(state.menus.count,1);ok();
  clock=new Date(2026,6,10,4,30).getTime();assert.equal(newToday(),1,'It lasts until five in the morning');clock=new Date(2026,6,10,5,30).getTime();assert.equal(newToday(),0);
  for(let bad of [['x'.repeat(20),1],[3,1],['Wed Jul 08 2026','x'],['Wed Jul 08 2026',-1]]){let s=copy(state);s.menus.day=bad[0];s.menus.count=bad[1];assert(!valid(s),bad.join())}
  let old=copy(state);delete old.menus.day;delete old.menus.count;assert(valid(old),'A save from before')
 }
 // Every introduction at once: a player who looks in all day still meets three, and everybody is met in the end.
 {
  shop('Snail','Frog');let was={...intros};for(let k in intros)if(!['xp','rod'].includes(k))intros[k]=[()=>true,was[k][1]];state.intro={xp:clock-9*DAY,rod:clock-9*DAY};
  let days=[],total=keys(intros).filter(k=>!['xp','rod'].includes(k)).length;
  for(let d=0;d<30&&introQueue().length;d++){clock=new Date(2026,6,8+d,7).getTime();let n=0;for(let i=0;i<60;i++,clock+=15*60000){quiet();let k=introDue();if(!k)continue;if(!UNCOUNTED.includes(k))n++;openIntro(k)}days.push(n)}
  quiet();assert(days.every(n=>n<=DAYNEW),days.join());assert.equal(days[0],DAYNEW);assert.equal(keys(state.intro).filter(k=>intros[k]).length,total+2,'All of them in '+days.length+' days');assert(days.length<=12,days.length);
  for(let k in was)intros[k]=was[k]
 }
 // A place whose turn has not come says so, and opens the next day.
 {
  begin();startTank();let t=tank();t.ever=true;t.step=8;t.pet=makePet({...rollCritter('Snail'),grown:true,moonlit:false},clock-9*DAY);t.pet.name='Moss';routine(t,t.pet);initLife(t.pet);state.known=['Snail','Frog','Toad'];shopData().regulars=[1,1,1,0,0,0];
  state.menus.open=keys(menuInfo).filter(k=>k!=='Helpers');state.menus.fresh=[];state.menus.at=clock-9*HR;state.intro={today:clock,wish:clock,sets:clock};assert.equal(menuShut('Helpers'),'Opens another day');checkMenus();assert.equal(menuShut('Helpers'),'Opens another day');assert(tw('Opens another day')+14<=W);
  clock+=DAY;assert.notEqual(menuShut('Helpers'),'Opens another day');checkMenus();assert.equal(menuShut('Helpers'),'');assert.equal(newToday(),1);ok();
  // Somebody led there by a hint gets in on any day, as before.
  state.menus.open=state.menus.open.filter(k=>k!=='Helpers');state.menus.count=3;show('helpers');draw();assert.equal(menuShut('Helpers'),'');quiet()
 }
 console.log('Three a day passed');

 // ---- The drawer holds only what is open, and says what comes next.
 {
  begin();startTrip('wood');startTank();let t=tank();t.step=8;t.ever=true;t.pet=makePet({...rollCritter('Snail'),grown:true,moonlit:false},clock);t.pet.name='Moss';routine(t,t.pet);initLife(t.pet);delete state.noBarrel;draw();
  every(()=>{quiet();openMenu();T+=1;layout();assert(!names(draw).includes('lock')||drawerNext(),'No padlocks but the one on what is next');for(let [,list] of openTiles())for(let a of list)assert(has(menuName(a[0])),a[0])});
  let few=openTiles().flatMap(g=>g[1]).length,all=menuGroups().flatMap(g=>g[1]).length;assert(few<all/2,few+' of '+all);openMenu();T+=1;draw();let next=drawerNext();assert(next&&says('Opens next: '+next[1])&&says(next[2]),String(next));
  for(let a of menuGroups().flatMap(g=>g[1]))assert.equal(has(menuName(a[0])),!tileShut(a),a[0]);quiet()
 }
 {shop('Snail','Frog','Newt');state.intro=Object.fromEntries(keys(intros).map(k=>[k,clock-9*DAY]));every(()=>{openMenu();T+=1;layout()});assert.equal(openTiles().length,menuGroups().length,'A full game has every row');quiet()}
 console.log('The drawer passed');

 // ---- The Today board leads with one thing to do.
 {
  shop('Snail','Frog');state.intro=Object.fromEntries(keys(intros).map(k=>[k,clock-9*DAY]));let top=(rows)=>{boardNow={s:state,at:clock,rows,next:null};panel='today';return look()};
  let went=0,a=['try','leaf','Your new frog needs a name.',()=>went++],b=['way','leaf','A trap is out.',()=>went++];
  let s=top([a,b]);assert(s.includes('A good next step')&&!s.includes(boardGroups.try[0]+' ')&&s.includes(boardGroups.way[0]),s);every(layout);tap(a[2]);assert.equal(went,1,'The whole row is the button');
  assert(!top([b]).includes('A good next step'),'Waiting is not a step');
  // Long words keep to their row, which is narrower than the others.
  for(let words of ['Your new frog needs a name.','Bartholomew1 would love a game and then something to drink.']){let open=frame,tall=0,last=0,wrapped=wrap(words,120).length;frame=(x,y,w,h,...c)=>{if(w===170&&c[0]==='j'&&!tall)tall=h;return open(x,y,w,h,...c)};top([['try','leaf',words,nil2],b]);frame=open;assert(tall>=17+wrapped*11,words+' '+tall)}
  quiet();openToday();draw();let rows=boardNow.rows;assert(rows.length&&rows.length<=5);quiet()
 }
 function nil2(){}
 console.log('One next step passed');

 // ---- The first pages: one tap sets the first trap, and nothing on a page that cannot be used yet.
 for(let k of starts){
  begin();startTrip(k);assert(has('Set a trap here')||has('Cast your rod here'));for(let l of ['Supplies','Catch bait','Carrier'])assert(!has(l),l);tap(firstStarts[k].look);assert.equal(panel,'forest');assert.equal(state.wild.set?.spot,firstStarts[k].spot);assert(!has('Set trap')&&!has('Cast'));every(layout);ok();
  state.wild.set.critter.moonlit=false;ready();openForest();haul();revealAt=T-9;every(()=>{layout();assert(says('New in the Field book')&&says('It dislikes')&&!says(statNames[0]),k+' shows no trait bars yet');let b=(draw(),hits.find(h=>h.label==='Set up its home'));assert(b)});
  // What the page says is never under its button.
  {let put=[],real=txt;txt=(s,x,y,...a)=>{put.push([String(s),y]);return real(s,x,y,...a)};draw();txt=real;let b=hits.find(h=>h.label==='Set up its home');for(let [s,y] of put)if(/New in the Field|dislikes|has a spare tank/.test(s))assert(y+7<=b.y||y>=b.y+b.h,s+' is under the button')}
  tap('Set up its home');assert.equal(panel,'barrel');assert(says('It fills by itself')&&!says('If you run out'));every(layout);tap('Buy barrel');assert.equal(panel,'basics');assert(beginner()&&!has('Tank status')&&says('see this again'));every(layout);tap('Start building');assert.equal(panel,'');
  // The welcome only asks for a name.
  let t=tank(),c=carried()[0];for(let n=0;n<60&&!eggFits(t,c.kind);n++){let q,[,go]=homeStep(t,stats(t),c,a=>()=>{q=a});go();assert(q&&(left(t,q)||buy(t,q)),q);let i=[27,28,35,36,26,34,20,19,18,21,...t.cells.keys()].find(i=>!canPlace(t,q,i));assert(place(t,q,i,clock),q)}
  assert(settle(t,c));show('pet');every(layout);assert(says('What will you call it?')&&!says('The usual colour')&&has('Choose a name'));draw();hits.find(h=>h.label.startsWith('Call it')).fn();assert(t.pet.name);quiet();
  show('care');every(layout);for(let l of ['Feed','Play','Clean'])assert(has(l),l);for(let l of ['Inspect tank items','Routine','Awards','Live bait','Helpers'])assert(!has(l),l+' waits');assert(!says('Treats unlock'));
  t.step=8;t.ever=true;assert(!beginner());show('care');every(layout);assert(has('Inspect tank items')&&has('Awards'));assert(!has('Live bait')&&!has('Helpers'));
  state.menus.open.push('Bait');assert(has('Live bait')&&!has('Helpers'));every(layout);state.menus.open.push('Helpers');assert(has('Live bait')&&has('Helpers'));every(layout);ok();quiet();
  // The map shares its row between what is open.
  state.menus.open=state.menus.open.filter(k=>!['Bait','Carrier'].includes(k));state.wild.trips=2;for(let add of ['','Carrier','Bait']){if(add)state.menus.open.push(add);state.menus.fresh=[];show('wild');every(layout);assert(has('Supplies'));assert.equal(has('Carrier'),state.menus.open.includes('Carrier'),add);assert.equal(has('Catch bait'),state.menus.open.includes('Bait'),add)}
  quiet()
 }
 // A Moonlit first catch keeps its own button on the page.
 {let p=meet('wood','Snail');p.moonlit=true;every(()=>{layout();assert(has('About Moonlit')&&has('Set up its home'))})}
 // Somebody further on sees every page as it was.
 {shop('Snail','Frog');assert(!beginner());show('care');assert(['Inspect tank items','Routine','Awards','Live bait','Helpers'].every(has));openBasics('Frog');quiet();let p=caughtOne('Toad');carryID=0;caught=p;caughtNew=true;caughtKind=false;revealAt=T-9;show('catch');assert(says(statNames[0]),'Trait bars are back');every(layout)}
 // A catch may be a slug, a snail or a fish, so nothing on the way to it may show a paw, whatever is coming.
 {let drawn=[];const os=spr,sp=spr=(k,...a)=>{drawn.push(k);return os(k,...a)};const clean=why=>{drawn=[];look();assert(!drawn.includes('paw'),why+' shows a paw');assert(!/\b(paws?|tracks|footprints?|feet)\b/i.test(words.join(' ')),why+' speaks of feet')};
 for(let k of keys(firstStarts)){assert(!/paw|track|print|feet/i.test(firstStarts[k].hush));
  state=blank(clock);state.menus=newMenus();state.muted=true;state.keeper={name:'Mabel',man:false};scene='home';panel=tool='';spotID=trapID=lureID=0;mapFish=false;mapSide=0;startTrip(k);tap(startPlan().look);let z=state.wild.set;assert(z.quick);
  for(let part of [.1,.35,.6,.95]){clock=z.start+round((z.due-z.start)*part);trapDrop=T-9;openForest();clean(k+' at '+part);if(part>.3&&k!=='stream')assert(drawn.includes('stirLeaf'))}
  clock=z.due+1000;checkTrap(clock);assert(z.ready&&z.kind);show('wild');clean(k+' ready on the map');openForest();clean(k+' ready')}
 state.known=kinds.slice(0,14);state.wild.set=null;state.menus=null;for(let a of areas)if(a.key)state.wild[a.key]=true;
 for(let n=0;n<12;n++){clock+=DAY;spotID=freshTracks().spot;mapSide=+farSide(spotID);show('wild');clean('The map');assert(drawn.includes('signLens'));show('odds');clean('The odds')}
 show('carrier');clean('The carrier');spr=os}
 console.log('Phase 121 a clearer first week: passed')
}
