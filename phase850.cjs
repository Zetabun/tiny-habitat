// Run with node phase850.cjs. The seven buttons, the new names, one Play, and tank labels that name everybody.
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

 const bar=()=>{look();return hits.filter(h=>h.y===H-43&&h.h===38)},WORD=24;
 const add=(t,...names)=>{let k=t.pet.kind,mk=n=>{let p=makePet({...rollCritter(k),grown:true,seed:n.length,moonlit:false},clock-9*DAY);Object.assign(p,{name:n,breed:t.pet.breed||0,feeds:3,gender:t.pet.gender==='Male'?'Female':'Male'});routine(t,p);initLife(p);return p};t.mate=mk(names[0]);if(names.length>1)t.shoal=names.slice(1).map(mk);return t};
 // ---- The bar: seven buttons, side by side, none too narrow for a finger or for its word.
 {let t=shop('Frog','Snail');state.interior=null;openFloor();dismiss();
  for(let s of ['home','bays','floor','room','yard'])every(()=>{quiet();scene=s;if(s==='yard')openYard();panel='';let b=bar();
   assert.equal(b.map(h=>h.label).join(),'Buy,Care,Shop,Map,Book,'+(s==='bays'?'Tank':'Bays')+',More',s);
   for(let i=0;i<7;i++){assert(b[i].w>=26);if(i)assert(b[i].x>=b[i-1].x+b[i-1].w,'No overlap');assert(tw(b[i].label)<=WORD,b[i].label)}layout()});
  quiet();openMenu();assert(sees('Hide')&&!sees('Close'));assert(tw('Hide')<=WORD);
  // Buy sells, Shop is the place, and tapping it there changes nothing.
  quiet();tap('Buy');assert.equal(panel,'shop');quiet();bar()[2].fn();assert.equal(scene,'floor');assert.equal(panel,'');bar()[2].fn();assert.equal(scene,'floor');
  assert(!menuGroups().flatMap(g=>g[1]).some(a=>a[0]==='Floor'),'Only on the bar');quiet();openMenu();tap('Rank');assert.equal(panel,'front');assert(has('Rank tab'))}
 // Nothing on screen still sends anybody to a "Shop" that sells things.
 {let t=shop('Frog');for(let p of ['front','goals','regulars','newfloor','shop','crate','care','menu','barrel','toys']){quiet();if(p==='toys')openToys();else show(p);let s=look();assert(!/My shop|in the Shop|the shop, under/.test(s),p+': '+s.slice(0,200))}
  state.barrel=0;t.bag.water=0;delete state.pour;state.drunk=true;quiet();tool='water';assert(sees('Empty. Tap Buy for more.'))}
 // ---- Before the shop floor opens its button is locked and says why. Then it is introduced by its new name.
 {shop('Frog');state.menus={open:['Shop','Care','Bays','Map','Book','More','Counter'],fresh:[],news:[],at:clock};shopData().regulars=[1,0,0,0,0,0];delete state.interior;quiet();
  let real=openFloor,went=0;openFloor=()=>went++;let b=bar().find(h=>h.label==='Shop');toast='';b.fn();assert.equal(went,0);assert.equal(toast,'Help 3 visitors first');openFloor=real;
  state.menus.open.push('Floor','My shop');state.menus.fresh=['Floor'];state.menus.news=['Floor','My shop'];every(()=>{show('menunews');layout();let s=look();assert(s.includes('Shop')&&s.includes('Rank')&&s.includes('in More')&&!s.includes('Floor'))});
  tap('Open Shop');assert.equal(scene,'floor');assert.equal(panel,'newfloor');every(layout);assert(sees('Tap Shop on the bar'));assert(paced('Floor'),'It still waits its turn');ok()}
 // An older save opens with the same places as before.
 {shop('Frog');state.menus={open:['Shop','Care','Floor','My shop'],fresh:[],news:[],at:clock};let s=copy(state);assert(valid(s));state=restoreWorld(s);for(let k of ['Shop','Care','Floor','My shop'])assert.equal(menuShut(k),'',k)}
 // ---- Both Play buttons start the same game, for every species.
 for(let k of kinds){let t=shop(k);if(dozing(t))clock+=9*HR;t.last=clock;t.pet.fun=30;let seen=[];
  for(let p of ['care','explore']){quiet();if(p==='care')show(p);else show('explore');tap('Play');assert(game,k+' from '+p);assert.equal(tool,'');seen.push(game.mode);if(p==='care'){let fun=t.pet.fun;winGame(game);assert.equal(t.pet.fun,100);assert(t.pet.play>0)}leaveGame()}
  assert.equal(seen[0],seen[1],k);assert.equal(seen[0],profileOf(k).style)}
 {let t=shop('Frog');t.pet.name='';show('care');draw();hits.find(h=>h.label==='Play').fn();assert.equal(game,null);assert.equal(panel,'pet','Named first')}
 {let t=shop('Frog');t.pet.food=t.pet.drink=90;t.pet.fun=10;quiet();let h=guideStep(t,stats(t));assert(h[0].includes('wants to play'));h[1]();assert(game);leaveGame()}
 // ---- Labels.
 {let t=shop('Frog','Snail');t.pet.name='Fern';assert.equal(tankName(t),'Fern');add(t,'Moss');assert.equal(tankName(t),'Fern & Moss');
  for(let [a,b] of [['Marigold','Thistledown'],['Bo','Thistledown'],['Thistledown','Bo'],['Wwwwwwwwwwww','Wwwwwwwwwwww']])for(let w of [58,60,76,80,102]){t.pet.name=a;t.mate.name=b;let s=tankName(t,w);assert(tw(s)<=w,s+' '+tw(s)+'/'+w);assert(s.includes(' & ')&&s[0]===a[0]&&s.split(' & ')[1][0]===b[0],s);if(tw(a+' & '+b)<=w)assert.equal(s,a+' & '+b)}
  t.pet.name='Marigold';t.mate.name='Thistledown';scene='bays';panel='';
  every(()=>{quiet();scene='bays';layout();tap('Who lives in bay 1');assert.equal(panel,'whohere');layout();let s=look();assert(s.includes('Marigold')&&s.includes('Thistledown'),'In full');dismiss()});
  assert(!has('Who lives in bay 2'),'One critter has nothing more to list');
  // The rest of the tank still opens the tank.
  quiet();scene='bays';draw();let b=hits.find(h=>h.label==='Bay 1');let at=hits.findLast(h=>b.x+40>=h.x&&b.x+40<h.x+h.w&&b.y+20>=h.y&&b.y+20<h.y+h.h);assert.equal(at.label,'Bay 1');
  openWho(t);tap('See Thistledown');assert.equal(panel,'pet');assert.equal(t.pet.name,'Thistledown');assert.equal(t.mate.name,'Marigold');
  quiet();show('stats');every(layout);assert(sees('Marigold'));tap('Who lives here');assert.equal(panel,'whohere');tap('Go back');assert.equal(panel,'stats');openWho(t);tap('Go to tank');assert.equal(scene,'home');assert.equal(panel,'');ok()}
 {let t=shop('Minnow');t.pet.name='Fern';add(t,'Moss','Pip','Bo');assert.equal(tankName(t),'Fern +3');t.pet.name='Wwwwwwwwwwww';assert(tw(tankName(t,60))<=60&&tankName(t,60).endsWith(' +3'));
  add(t,'Moss','Pip','Bo','Dot','Kit');assert.equal(residents(t).length,6);every(()=>{openWho(t);layout();for(let n of ['Moss','Pip','Bo','Dot','Kit'])assert(has('See '+n))});
  openWho(t);tap('See Bo');assert.equal(t.pet.name,'Bo');ok();
  // Somebody without a name yet, and a tank that has gone.
  t.mate.name='';openWho(t);assert(sees('Not named yet'));state.tanks=[];state.tanks.push(newTank(clock));draw();assert.equal(panel,'')}
 {let t=shop('Frog');t.pet.name='Fern';add(t,'Moss');show('away');t.last=clock-9*HR}
 console.log('Phase 85 passed')
}
