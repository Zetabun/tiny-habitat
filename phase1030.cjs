// Phase 103: walking round the nature reserve, the friends who live there, and the warden.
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
 const friend=(k,name,days=3,x={})=>{let f={name,kind:k,coat:0,gender:'Female',trait:'Calm',stats:[5,5,5,5,5],gen:0,at:clock-days*DAY-(state.friends?.length||0),days:9,...x};(state.friends??=[]).push(f);state.reserve.homes[idOf(f)]=(state.reserve.homes[idOf(f)]||0)+1;return f};
 const reserve=()=>{shop('Snail');state.known=kinds.slice();state.reserve=newReserve(clock-20*DAY);state.friends=[];lastRelease=null;landMan=null;landCard=null;landCast=null;wardenSaid=0};
 const walkOn=(s=9)=>{for(let i=0;i<s*10;i++){T+=.1;draw()}};
 // ---- Before the first release there is only the page that explains it.
 shop('Snail');delete state.reserve;visitReserve();assert.equal(panel,'reserve');assert.notEqual(scene,'valley');assert(!walkTip().length);dismiss();
 // ---- The first visit: the warden says hello, once. It costs and pays nothing.
 reserve();friend('Frog','Lily');assert.equal(walkTip().length,1);assert(boardRows().some(a=>a[2].includes('walk round the nature reserve')));
 let coins=state.coins,xp=state.xp;visitReserve();assert.equal(scene,'valley');assert.equal(panel,'walknews');assert(sees('I am Ellis, the warden'));every(layout);assert.equal(state.reserve.walk,clock);ok();
 tap('Look around');assert.equal(panel,'');assert(!walkTip().length);every(layout);backToTank();zoom=null;visitReserve();assert.equal(panel,'','the page comes once');tap('About the reserve');assert.equal(panel,'walknews');dismiss();
 // The saved date has to be a date.
 for(let bad of [-1,1.5,'x',{},NaN]){let s=copy(state);s.reserve.walk=bad;if(bad!==bad)s.reserve.walk='NaN';assert(!valid(s),String(bad))}{let s=copy(state);delete s.reserve.walk;assert(valid(s))}
 // ---- Every kind has a corner, and a way to sleep and to be drawn.
 for(let k of [...kinds,...breedNames]){assert(cornerIds.includes(friendCorner(k)),k);assert(wildLife[baseOf(k)],k)}
 for(let q of notices)assert.equal(friendCorner(q.kind),q.id);for(let q of notices)assert(corners[q.id],q.id);
 for(let s of [0,1,2,3])for(let h of [3,13,23]){clock=new Date(2026,[3,6,9,0][s],15,h).getTime();for(let k of [...kinds.filter(k=>wildLife[k])]){reserve();friend(k,'Pip');state.reserve.walk=clock;visitReserve();let q=castLand()[0],p=whereNow(q);assert(Number.isFinite(p.x)&&p.x>20&&p.x<LANDW,k+' '+p.x);assert(p.v>0&&p.v<1.05,k+' '+p.v);assert(!friendSays(q).includes('NAME')&&friendSays(q).includes('Pip'));landX=clamp(p.x-W/2,0,LANDW-W);landFree=true;landSnap=false;draw();assert(has('Pip'),k+' is there')}}
 clock=new Date(2026,6,14,13).getTime();
 // ---- Crowds: three to a corner at most, the newest always there, and everybody gets a turn.
 reserve();state.reserve.walk=clock;for(let i=0;i<9;i++)friend('Hedgehog','H'+i,i+1);visitReserve();let seen=new Set;
 for(let d=0;d<9;d++){let l=castLand().filter(q=>q.k==='hedgehog');assert.equal(l.length,3);assert(l.some(q=>q.f.name==='H0'));l.forEach(q=>seen.add(q.f.name));clock+=DAY}assert.equal(seen.size,9,[...seen].join());
 clock-=9*DAY;meetFriend(state.friends[7]);assert.equal(landCard.q.f.name,'H7','anybody can be found');
 // Those let go without a name are there too.
 reserve();state.reserve.walk=clock;state.reserve.homes.Snail=4;visitReserve();assert(friendSays(castLand()[0]).includes('One of 4 snails'));every(layout);
 // ---- Saying hello: the keeper walks over, the card tells of it, and the pictures are one tap away.
 reserve();state.reserve.walk=clock;let lily=friend('Hedgehog','Bramble',5),gone=friend('Starfish','Star',2);visitReserve();coins=state.coins;
 let q=castLand().find(a=>a.f===lily);landX=q.x-W/2;landFree=true;landSnap=false;draw();tap('Bramble');assert.equal(landCard.q,q);assert(sees('Free for 5 days'));every(layout);walkOn();assert(abs(landMan.x-whereNow(q).x)<90,'the keeper went over');assert.equal(landMan.path.length,0);
 tap('Pictures');assert.equal(panel,'newsbook');dismiss();assert.equal(scene,'valley');tap('Close');assert(!landCard);
 // The keeper never ends up in the pond or the sea.
 for(let x=0;x<=LANDW;x+=20)for(let v of [0,.3,.6,.9,1.2]){let [a,b]=dryLand(x,v);assert(a>=40&&a<=LANDW-46&&b>=.3&&b<=1);for(let k of ['frog','shore']){let [c,d,w,h]=corners[k];assert(!(abs(a-c)<w&&abs(b-d)<h),x+' '+v)}}
 // ---- Signs say how each corner is doing.
 for(let k of cornerIds){landCard={corner:k};landMan.x=corners[k][0];landFree=false;landSnap=true;every(layout);if(k!=='shore'){tap('Notice');assert.equal(panel,'notice');assert.equal(noticeID,k);dismiss()}}
 for(let n of [0,1,2,3]){for(let a of notices)state.reserve.pop[a.id]=n===3?a.need:min(n,a.need-1);landCard={corner:'butterfly'};landSnap=true;every(layout)}
 // ---- The warden has something to say about what is going on.
 state.reserve.pop.frog=1;let said=new Set;for(let i=0;i<12;i++){talkWarden();draw();assert(sees('Ellis, the warden'));every(layout);said.add(wardenLines()[landCard.warden%wardenLines().length][0])}assert(said.size>=4);
 assert.equal(new Set(Array.from({length:12},(_,i)=>{clock+=2*HR;return wardenSpot().x})).size>1,true,'the warden walks round');
 // ---- A friend with a family brings its young ones. One just let go runs home from the gate.
 lily.news=[3,clock];state.post={next:clock+DAY,got:[{c:2,s:1,at:clock,k:lily.at,f:{...lily}}]};landCast=null;assert(castLand().find(a=>a.f===lily).kin);every(layout);
 clock=new Date(2026,6,14,13).getTime();reserve();state.reserve.walk=clock;let t=home('Frog');t.pet.name='Hop';t.pet.born=clock-20*DAY;t.pet.held=clock;releaseResident(t,t.pet);assert.equal(panel,'released');assert(has('Visit the reserve'));tap('Visit the reserve');
 if(scene!=='valley'){dismiss();visitReserve()}quiet();scene='valley';assert(homecoming);draw();let hop=castLand().find(a=>a.f.name==='Hop'),start=whereNow(hop).x;assert(start<80);walkOn(8);assert(!homecoming);assert(abs(whereNow(hop).x-start)>120);visitReserve();assert(!homecoming,'only once');
 // ---- Nothing here pays, and dragging looks around without a walk.
 reserve();state.reserve.walk=clock;friend('Frog','Lily');visitReserve();coins=state.coins;xp=state.xp;draw();let d={sx:150,sy:200,moved:true,drag:'valley'};panValley(d,60);assert.equal(round(landX),90);assert(landFree);panValley(d,5000);assert.equal(landX,0);
 for(let l of ['Walk right','Walk left','Map of the reserve','Leave by the gate']){if(has(l))tap(l);walkOn(3)}assert.equal(state.coins,coins);
 // A long stretch of touching anything at all, at several sizes. Nothing breaks, and nothing ends up off the screen.
 {reserve();state.reserve.walk=clock;for(let [i,k] of ['Frog','Hedgehog','Butterfly','Starfish','Minnow','Snail','Cricket'].entries())friend(k,'P'+i,i);visitReserve();let r=rng(5),been=new Set;for(let i=0;i<500;i++){if(i%90===0){[innerWidth,innerHeight]=[[320,568],[390,844],[768,1024],[844,390],[2560,1000],[1280,720]][i/90];resize()}T+=.15;clock+=7e4;if(scene!=='valley'){panel='';visitReserve()}draw();layout();let a=hits[r(hits.length)];been.add((panel||scene)+a.label);if(!/Download|Save|backup/i.test(a.label))a.fn(a.x+r(round(a.w)),a.y+r(round(a.h)));if(confirmation)confirmation=null;if(panel==='confirm')panel='';if(panel&&i%4===0)dismiss();draw()}assert(been.size>60,been.size);ok();innerWidth=390;innerHeight=844;resize()}
 state.comfort={calm:true};visitReserve();strollTo(700,.5);draw();assert.equal(landMan.path.length,0);every(layout);ok();
 console.log('Phase 103 passed')
}
