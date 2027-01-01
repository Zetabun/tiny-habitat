// Phase 104.1: what a quality check with real, busy saves found: an egg left alone in its nest, a list taller than the screen, and a game on a phone that is turned.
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
 const pair=(t,k)=>{t.mate=makePet({...rollCritter(k),grown:true,moonlit:false},clock-9*DAY);t.mate.name='Dot';if(t.pet.breed)t.mate.breed=t.pet.breed;else delete t.mate.breed;t.mate.gender=t.pet.gender==='Male'?'Female':'Male';t.mate.feeds=4;initLife(t.mate);routine(t,t.mate)},
 egg=(t,a=t.pet,b=t.mate)=>t.brood={ms:HR,at:clock-HR,child:{...childOf(a,b),kin:kinFor(a,b,clock)}};
 // ---- A hungry pair goes exploring and leaves its egg in the nest. The board still opens, and says whose egg it is.
 for(let k of ['Snail','Minnow']){shop(k);let t=state.tanks[0];pair(t,k);egg(t);let who=t.pet.name;
 t.pet.low=t.mate.low=LEAVE_HOURS-1;t.pet.food=t.pet.drink=t.mate.food=t.mate.drink=0;t.cells=t.cells.map(()=>({}));state.barrel=0;clock+=9*HR;tick(clock);if(!t.gone)advance(t,clock+30*HR);
 assert(t.gone&&!t.pet&&t.brood,k+' left an egg');ok();let row=boardRows().find(a=>/egg in/.test(a[2]));assert(row&&row[2].includes(who),row?.[2]);every(()=>{boardNow=null;openToday();layout();assert(sees(who));dismiss()});openToday();boardGo(row[3]);every(layout);quiet()}
 // ---- Every main page opens with every awkward kind of tank in the shop.
 const odd={
 'an empty tank':t=>{t.pet=null;delete t.mate},'an empty tank to tidy':t=>{t.pet=null;t.chores=[{name:'Scoop',i:3}]},'no name yet':t=>{t.pet.name='';t.pet.feeds=0},'a pair with an egg':t=>{pair(t,t.pet.kind);egg(t)},
 'gone':t=>{t.gone={pet:t.pet,at:clock};t.pet=null},'a pair gone, with an egg':t=>{pair(t,t.pet.kind);egg(t);t.gone={pet:t.pet,mate:t.mate,at:clock};t.pet=null;delete t.mate},
 'poorly':t=>{t.pet.health=12;t.pet.food=t.pet.drink=0;t.pet.low=40},'ready to go':t=>{t.pet.farewell=clock-HR}};
 const pagesOf=['today','care','stats','fit','clock','pet','diary','pair','carrier','helpers','earn','goals','front','ranks','regulars','xphelp','cards','finds','friends','impact','explore','cam','help','helpbook','reserve','trends','status'];
 for(let [name,make] of keys(odd).map(k=>[k,odd[k]]))for(let k of ['Snail','Minnow']){let set=()=>{shop(k,'Frog');state.intro={...state.intro,today:clock,wish:clock,cam:clock,post:clock,below:clock};make(state.tanks[0]);state.reserve=newReserve(clock)};
 set();let fine=valid(copy(state));
 for(let p of pagesOf){set();if(needsPet.includes(p)&&!state.tanks[0].pet)continue;boardNow=null;try{show(p);draw();layout()}catch(e){e.message=name+' / '+k+' / '+p+': '+e.message;throw e}}
 for(let s of ['home','bays','floor','room']){set();scene=s;panel='';if(s==='floor')openFloor();try{draw();layout()}catch(e){e.message=name+' / '+k+' / '+s+': '+e.message;throw e}}
 if(!/gone|awkward|tidy/.test(name))assert(fine,name)}
 // ---- All the ways to earn XP, when every part of the game is open: on two pages, and every row on one of them.
 {shop(...kinds.slice(0,6));state.known=kinds.slice();delete state.menus;let was=xpRows.map(q=>q[1]);xpRows.forEach(q=>q[1]=null);try{xpPage=0;every(()=>{show('xphelp');layout();let all=look();tap('More ways');layout();all+=look();for(let [id] of xpRows)assert(all.includes(xpNames[id]),id);tap('More ways');dismiss()})}finally{xpRows.forEach((q,i)=>q[1]=was[i])}
 shop('Snail');state.known=['Snail'];state.intro={xp:clock};show('xphelp');every(layout);dismiss()}
 // ---- Each need says how in one line that fits its row.
 for(let k of keys(needInfo))for(let s of [needInfo[k][2],needInfo[k][4]])if(s)assert(tw(s)<=136,k+': '+s+' '+tw(s));
 // ---- Its basics, read from the Field book, lists all a fish needs and not only the tank. It always fits.
 for(let k of kinds){shop('Snail');state.known=kinds.slice();let list=bookNeeds(k);assert(list.length<=5,k);assert.equal(new Set(list.map(a=>a[0])).size,list.length);if(isFish(k)){assert(list.length>1,k);assert.equal(list[0][0],isSea(k)?'Seawater':'Water tank')}every(()=>{openBasics(k);layout();for(let [l] of list)assert(sees(l),k+' '+l);dismiss()})}
 for(let k in bookHow)assert(tw(bookHow[k])<=136,k);
 // ---- A phone that is turned in the middle of a game keeps every place on the screen.
 {shop('Snail');for(let mode of ['memory','sequence','path','feed']){for(let [[a,b],[c,d]] of [[[430,932],[320,568]],[[320,568],[844,390]],[[844,390],[375,667]]]){innerWidth=a;innerHeight=b;resize();quiet();startGame(mode==='feed'?'memory':mode);draw();if(!game)continue;if(mode==='feed'){game.px=X+9;game.py=Y+9}let was=(game.points||game.path).map(p=>[p[0]-X,p[1]-Y]);innerWidth=c;innerHeight=d;resize();draw();(game.points||game.path).forEach((p,i)=>assert.deepEqual([p[0]-X,p[1]-Y],was[i]));if(mode==='feed')assert.deepEqual([game.px-X,game.py-Y],[9,9]);T+=3;layout();leaveGame()}}innerWidth=390;innerHeight=844;resize()}
 console.log('Phase 104.1 passed')
}
