// Phase 100: little wishes. Who wishes for what, how each one comes true, awake or away, the pages, and saves.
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
 const swipe=(path,hold)=>{draw();canvas.onpointerdown(ev(...path[0]));for(let i=1;i<path.length;i++)for(let q=1;q<=6;q++)canvas.onpointermove(ev(...path[i].map((v,j)=>path[i-1][j]+(v-path[i-1][j])*q/6)));if(!hold)lift(path.at(-1));draw()},lift=p=>canvas.onpointerup(ev(...p));
 const strokes=[[-20,2],[20,4],[-20,4],[20,2],[-20,3],[20,4],[-20,2],[20,4]],ok1=()=>assert(valid(copy(state)),'state is valid');
 let paid=[];{const og=gain;gain=(...a)=>{let v=og(...a);if(v)paid.push(a[0]);return v}}
 const garden=(n=0,o={})=>{shop('Snail');yard();state.yard.plots.forEach((p,i)=>{p.n=typeof n==='function'?n(i):n;p.at=clock});Object.assign(state.yard,{look:yardDay(),told:{find:true,pots:true,far:true,free:true},done:1},o);openYard();state.yard.find=null;panel='';until=0;plotFound=null;yardPops=[];paid=[];return state.yard};

 // A shop where everybody has moved in and wishes are open. what() empties the first tank and puts things on given tiles.
 const W1=(kind='Hedgehog',trait='Lazy',more=[])=>{shop(kind,...more);if(profileOf(kind).nocturnal)clock+=9*HR;for(let [k] of Object.entries(intros))state.intro[k]=clock-9*HR;delete state.wishes;wishGlad=null;wishSat=0;for(let t of state.tanks){t.last=clock;for(let p of residents(t)){p.trait=trait;p.born=clock-9*DAY;p.food=p.drink=p.fun=90;p.health=100;p.next=clock+9*DAY;initLife(p)}}return state.tanks[0]};
 const lay=(t,o)=>{for(let [i,k] of Object.entries(o)){t.cells[i]={...t.cells[i],o:k}}},wish=(t,k,p=t.pet)=>{delete p.wish;wishFor(t,p,k,clock);return p},at=(c,r)=>tileId(c,r),go=(sec=1)=>{for(let i=0;i<sec;i++){clock+=1000;T+=1;tick(clock)}};
 announceWeek=announceSeason=()=>{};
 {const oh=helpRows;helpRows=(y,rows)=>{for(let [,,s] of rows)assert(wrap(s,130).length<3,'Too long: '+s);return oh(y,rows)}}

 // ---- Every wish: its words fit, its pictures exist, and somebody can have it.
 {let t=W1();for(let k of wishKinds){let w=wishes[k];assert(w.act||w.true,k);for(let s of w.pics)assert(sprites[s],s);for(let s of w.looks)assert(stock[s]||sprites[s],k+' '+s);assert(wrap(w.thanks,130).length<3,k);assert(w.page.length<110,k);
  let who=kinds.filter(q=>(!w.kinds||w.kinds.includes(q))&&(w.wet==null||w.wet===!!isFish(q)));assert(who.length,k);
  for(let q of who.slice(0,40)){let p={...t.pet,kind:q,breed:0};if(k==='toy'&&!toyDreams[favToys[q]])assert.fail('No dream for '+q);for(let s of [wishWord(w.says,t,p),wishWord(w.answer,t,p)])assert(wrap(s,156).length<4,k+': '+s)}
  if(w.item)assert(stock[wishWord(w.item,t,t.pet)],k)}
 // Every kind of critter, with every trait, has something to wish for beyond a toy.
 for(let q of kinds)for(let tr of keys(traits))assert(wishKinds.some(k=>k!=='toy'&&(!wishes[k].kinds||wishes[k].kinds.includes(q))&&(!wishes[k].traits||wishes[k].traits.includes(tr))),q+tr)}
 console.log('Every wish passed');

 // ---- Places. Each comes true at the right moment and not before, pays once, and never pays coins.
 const places=[['shade','Frog',{[at(2,2)]:'dish'},{[at(3,3)]:'frond'},{[at(5,5)]:'frond'}],['heap','Hedgehog',{[at(1,1)]:'leaves',[at(2,1)]:'leaves'},{[at(3,2)]:'leaves'},{[at(6,6)]:'leaves'}],['blooms','Butterfly',{[at(1,1)]:'flower',[at(2,2)]:'clover'},{[at(3,3)]:'thrift'},{[at(6,3)]:'flower'}],['carpet','Snail',{[at(4,4)]:'moss',[at(4,5)]:'moss'},{[at(4,6)]:'moss'},{[at(0,0)]:'moss'}],['perch','Gecko',{[at(4,4)]:'log'},{[at(5,4)]:'branch'},{[at(1,1)]:'branch'}],['corner','Cricket',{},{[at(0,3)]:'log'},{[at(3,3)]:'log'}],['fresh','Cricket',{[at(2,2)]:'rock'},{[at(3,3)]:'log'},{[at(5,3)]:'rock'}],['toy','Hedgehog',{},{[at(3,3)]:'leafpile'},{[at(5,3)]:'ball'}]];
 for(let [k,kind,first,right,wrong] of places){
  let t=W1(kind,'Curious');for(let c of t.cells)delete c.o;lay(t,first);wish(t,k);paid=[];go(2);assert(t.pet.wish,k+' too soon');lay(t,wrong);go(2);assert(t.pet.wish,k+' wrong place');
  let coins=state.coins,bond=t.pet.bond;lay(t,right);go(2);assert(!t.pet.wish,k+' did not come true');assert.equal(paid.filter(a=>a==='wish').length,1,k);assert.equal(state.coins,coins,k);assert.equal(t.pet.bond,min(100,bond+WISHBOND));assert.equal(t.pet.wished[0][0],k);assert.equal(state.wishes.n,1);assert(shopData().pages.some(a=>a.id===12&&a.story===wishes[k].page));assert(t.pet.dream);ok1();
  assert(wishGlad.at!=null);every(()=>{layout()});go(WISHSHOW+2);assert.equal(wishGlad,null);assert(!wishNow(),'The next one waits')}
 // Under water.
 for(let [k,kind,first,right] of [['weeds','Perch',{8:'pondweed',9:'crowfoot'},{10:'milfoil'}],['dens','Bullhead',{10:'riverstones'},{11:'cobbles'}],['corner','Perch',{},{[BED*8]:'riverstones'}]]){let t=W1(kind,'Timid');for(let c of t.cells)delete c.o;let f=o=>lay(t,Object.fromEntries(Object.entries(o).map(([i,v])=>[k==='corner'?i:BED*8+ +i,v])));f(first);wish(t,k);go(2);assert(t.pet.wish,k);f(right);go(2);assert(!t.pet.wish,k+' under water');ok1();every(layout)}
 console.log('Places passed');

 // ---- Things to do together.
 {let t=W1('Hedgehog','Playful'),p=wish(t,'play');startGame('sport');let c=state.coins;winGame(game);assert(!p.wish);assert(wishGlad.at==null,'It waits for the game to end');leaveGame();dismiss();go(1);assert(wishGlad.at!=null);
  p=wish(t,'photo');startGame('photo');capture(t,game);assert(!p.wish);leaveGame();
  p=wish(t,'meal');wishAct('play',p,t);assert(p.wish,'Only what it wants');p.food=40;t.snacks=1;startGame('feed');if(game?.mode==='feed'){winGame(game);assert(!p.wish)}else wishAct('meal',p,t);leaveGame();dismiss();
  p=wish(t,'sit');watchMode(true);go(SITTIME-2);assert(p.wish);watching=false;go(1);watchMode(true);go(SITTIME-2);assert(p.wish,'Leaving starts it again');go(3);assert(!p.wish);watching=false;quiet();
  t=W1('Cricket','Curious');p=wish(t,'glass');for(let i=0;i<4;i++){finger={p,x:X,y:Y,at:T,u:X+9,v:Y};go(1)}assert(!p.wish);finger=null;ok1()}
 console.log('Doing things passed');

 // ---- One at a time, some hours apart. Asleep, hungry, unnamed and visiting critters have none.
 {let t=W1('Hedgehog','Lazy',['Frog','Snail']);clock=new Date(2026,6,8,10).getTime();for(let q of state.tanks){q.last=clock;q.pet.next=clock+9*DAY}tick(clock);
  t=W1('Cricket','Playful',['Frog','Butterfly']);go(1);let q=wishNow();assert(q);assert.equal(state.tanks.flatMap(residents).filter(p=>p.wish).length,1);go(3);assert.equal(wishNow()[1],q[1]);putOffWish();go(5);assert(!wishNow());clock+=WISHGAP-60000;for(let b of state.tanks)b.last=clock;go(1);assert(!wishNow());clock+=120000;for(let b of state.tanks){b.last=clock;b.pet.food=b.pet.drink=90}go(1);let sl=sleepAt(state.tanks[0].pet,clock);assert(sl?!wishNow():wishNow());
  t=W1();assert.equal(wishable(t,{...t.pet,name:''},clock).length,0);assert.equal(wishable(t,{...t.pet,food:9},clock).length,0);assert.equal(wishable(t,{...t.pet,farewell:clock},clock).length,0);assert.equal(wishable(t,t.pet,noon).length,0,'A hedgehog sleeps by day');
  t=W1('Cricket');delete state.intro.wish;go(3);assert(!wishNow());assert(wishReady());state.slots=1;assert(!wishReady());ok1();
  // It does not ask for what it has, nor for the same thing again at once.
  t=W1('Cricket','Lazy');state.wishes={next:0,last:['meal']};assert(!wishable(t,t.pet,clock).includes('meal'));lay(t,{[at(3,3)]:favToys.Cricket});assert(!wishable(t,t.pet,clock).includes('toy'))}
 console.log('One at a time passed');

 // ---- A wish can come true while nobody is there: only once the critter is awake, and never dated in its sleep.
 {let t=W1('Cricket','Timid');for(let c of t.cells)delete c.o;clock=new Date(2026,6,8,22).getTime();t.last=clock;let p=wish(t,'corner');lay(t,{[at(0,3)]:'log'});tick(clock+1000);assert(p.wish);state.cam={at:clock-DAY};state.seenAt=clock;clock=new Date(2026,6,9,12).getTime();resumeWorld(clock);assert(!p.wish);assert(new Date(p.wished[0][1]).getHours()>=9);assert.equal(wishGlad,null,'No party for something that is long over');assert(absence.pages.some(q=>q.rows.some(r=>r[1]==='A little wish came true!')));
  let roll=camRoll(0);assert(roll.bits.some(b=>/wish came true/.test(b.s)&&b.big),'The Critter Cam shows it at full speed');every(()=>{show('away');layout();openRecap(0);layout();camSeek(camPlay.len/2);layout()});ok1();absence=null;camPlay=null;quiet()}
 console.log('While away passed');

 // ---- The pages, on every screen, awake and asleep, for one alone and for a pair.
 {let t=W1('Cricket','Playful');t.pet.name='Bartholomew1';delete state.intro.wish;every(()=>{show('wishnews');layout()});show('wishnews');tap('Ask what it is');assert.equal(panel,'wish');assert(wishNow());
  for(let k of wishKinds)for(let hint of [false,true]){let p=wish(t,k);if(k==='toy'&&!toyDreams[favToys[p.kind]])continue;p.wish.hint=hint;every(()=>{show('wish');layout()});if(!hint){tap('Give me a hint');assert(p.wish.hint);assert(!has('Give me a hint'))}}
  wish(t,'corner').wish.hint=true;show('wish');t.bag.log=0;draw();tap('Find it in the shop');assert.equal(panel,'shop');quiet();wish(t,'corner').wish.hint=true;t.bag.log=1;show('wish');tap('Use what you have');assert.equal(tool,'log');quiet();
  wish(t,'play').wish.hint=true;show('wish');tap('Play now');assert(game);leaveGame();quiet();wish(t,'play');show('wish');tap('Another day');assert(!wishNow());assert.equal(panel,'');until=0;draw();
  // The bubble opens it, stays inside the glass, and goes while something else is going on.
  wish(t,'corner');quiet();for(let i=0;i<60;i++){T+=1.7;every(()=>{layout();let h=hits.find(h=>h.label.startsWith('What does '));if(h){let A=area(t);assert(h.x>=A.l-14&&h.x+h.w<=A.l+A.w+14,[h.x,h.w,A.l,A.w,W].join())}})}tap('What does Bartholomew1 want?');assert.equal(panel,'wish');quiet();tool='log';assert(!has('What does Bartholomew1 want?'));quiet();assert(has('What does Bartholomew1 want?'));for(let k of ['food','drink','health']){let v=t.pet[k];t.pet[k]=12;assert(!has('What does Bartholomew1 want?'),k+' comes first');t.pet[k]=v}
  t.pet.wished=wishKinds.slice(0,12).map(k=>[k,clock]);every(()=>{show('wished');layout();dismiss();t.pet.bond=60;show('pet');profileTab=3;layout()});tap('Wishes that came true');assert.equal(panel,'wished');tap('Done');assert.equal(panel,'pet');profileTab=0;quiet();t.pet.wished=[];show('wished');every(layout);quiet();
  // Its partner can have one too, and the page finds it.
  let b=makePet({...rollCritter('Cricket'),breed:0,grown:true},clock-9*DAY);Object.assign(b,{name:'Fern',trait:'Timid',food:90,drink:90,fun:90});t.pet.wish=undefined;delete t.pet.wish;t.mate=b;initLife(b);innerLife(b);wish(t,'corner',b);every(()=>{quiet();layout();show('wish');layout()});quiet();for(let c of t.cells)delete c.o;lay(t,{[at(0,2)]:'log'});go(2);assert(!b.wish);assert.equal(b.wished.length,1);assert(!t.pet.wished?.length);every(layout);go(10);ok1();
  // Today, the hint line, the help book and the XP page know about it.
  wish(t,'play');let row=boardRows().find(a=>/has a little wish/.test(a[2]));assert(row);assert.equal(wishTip().length,1);wishTip()[0][1]();assert.equal(panel,'wish');quiet();every(()=>{show('xphelp');layout()});quiet()}
 console.log('Pages passed');

 // ---- Saves. Older ones have none of this, and a damaged one is not let in.
 {let t=W1('Cricket','Timid'),p=wish(t,'fresh');assert(Array.isArray(p.wish.had));let kept=restoreWorld(copy(state));assert.equal(kept.tanks[0].pet.wish.k,'fresh');ok1();for(let [k,v] of [['wish',{k:'x',at:1}],['wish',{k:'fresh',at:1}],['wish',7],['wished',[['x',1]]],['wished',[['play',-1]]],['dream',4]]){let c=copy(state);c.tanks[0].pet[k]=v;assert(!valid(c),k+JSON.stringify(v))}for(let v of [{},{next:1},{next:-1,last:[]},{next:1,last:['x']},{next:1,last:[],seen:['x']}]){let c=copy(state);c.wishes=v;assert(!valid(c),JSON.stringify(v))}
  delete p.wish;delete state.wishes;delete state.intro.wish;ok1();
  // Looking never makes one come true.
  t=W1('Cricket','Timid');for(let c of t.cells)delete c.o;p=wish(t,'corner');lay(t,{[at(0,3)]:'log'});let had=JSON.stringify([state.coins,p.bond,p.wish,p.wished]);for(let i=0;i<9;i++){T+=1;draw()}assert.equal(JSON.stringify([state.coins,p.bond,p.wish,p.wished]),had);
  // One that has moved away takes its wish along, and the shop goes on.
  t=W1('Cricket','Timid',['Frog']);wish(t,'corner');state.tanks[0].pet=null;assert(!wishNow());go(2);ok1()}
 console.log('Saves passed');
}
