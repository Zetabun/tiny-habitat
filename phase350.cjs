// Run with node phase350.cjs. Tabs in My shop, Collection and Reserve, the shorter drawer and the screen for an empty bay, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){introDue=()=>'';snapsShut=()=>'';
introDue=()=>''; const copy=o=>JSON.parse(JSON.stringify(o)),noon=new Date(2026,11,26,12).getTime();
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
 function caughtOne(kind,o={}){let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);entry(p);return p}
 const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
 const ok=()=>assert(valid(copy(state)),'state is valid');
 function resident(kind,o={}){let t=fresh(),p=caughtOne(kind,{name:'Fern',...o});state.wild.carrier=[];t.pet=p;if(isFish(kind)){t.water=1;if(isSea(kind))t.salt=true}t.step=8;delete p.held;p.feeds=1;p.born=clock-6*DAY;routine(t,p);initLife(p);state.ribbons=[];return t}
 const screens=[[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]],night=noon+11*HR;
 const crab='Hermit crab',near=(a,b,d=.01)=>Math.abs(a-b)<=d,day=(m,d,h=12,min=0)=>new Date(2026,m-1,d,h,min).getTime(),shoreOpen=()=>{state.known=kinds.slice(0,14);for(let a of areas)if(a.key)wildStock()[a.key]=true};
 const quiet=()=>{until=0;if(panel)dismiss();if(state.moon)state.moon.news=[];if(state.menus)state.menus.news=[];state.ribbons=[];zoom=null},every=f=>{for(let [w,h] of screens){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const check=()=>{cardsAt=-9;checkCards()},owned=()=>copy(Object.keys(state.cards?.got||{})).sort(),find=(x,y)=>hits.findLast(h=>x>=h.x&&x<h.x+h.w&&y>=h.y&&y<h.y+h.h); const asleepFrog=(o={})=>{let t=resident('Frog');clock=night;t.last=clock;Object.assign(t.pet,{name:'Pip',feeds:3,food:40,drink:40,fun:60},o);t.step=8;state.guide=false;quiet();return t};
 const nine=t=>{let d=new Date(clock);if(d.getHours()>=9)d.setDate(d.getDate()+1);d.setHours(9,0,0,0);return +d},run=(t,to)=>{for(let at=t.last+HR;at<to;at+=HR){clock=at;advance(t,at)}clock=to;advance(t,to)};
 const rows=t=>Object.fromEntries(mealRows(t).map(a=>[a.id,a])),dry=t=>t.cells.forEach(a=>{a.w=0}),awake=(kind,o={})=>{let t=resident(kind);clock=profileOf(kind).nocturnal?night:noon;t.last=clock;Object.assign(t.pet,{name:'Pip',feeds:3,food:40,drink:40,fun:60},o);t.step=8;state.guide=false;state.drunk=true;state.barrel=0;t.bag.water=0;t.cells.forEach(a=>{for(let k in a)delete a[k]});quiet();return t};
 const grow=(t,o,i=20,pct=100)=>{t.cells[i]={g:'soil',o,at:clock-DAY,growth:100,vigour:100,yieldPct:pct,w:1,dry:clock+DAY}};
 const partner=t=>{let m=caughtOne(t.pet.kind,{name:'Moss',gender:t.pet.gender==='Male'?'Female':'Male'});state.wild.carrier=[];delete m.held;m.feeds=2;m.born=clock-6*DAY;m.food=m.drink=30;routine(t,m);initLife(m);t.mate=m;return m};
 function starter(kind='Woodlouse',at=noon){clock=at;state=blank(at);state.keeper={name:'Mabel',man:false};state.menus=newMenus();state.muted=true;panel=tool='';scene='home';absence=game=zoom=null;watching=false;T=5;until=0;spotID=trapID=lureID=carryID=0;mapPeek=null;
 startTrip();dismiss();state.wild.trips=1;state.wild.bait[0]=1;let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false},clock);p.held=clock;state.wild.carrier=[p];discover(kind);entry(p);firstHome();dismiss();let t=tank(),c=carriedOne();
 for(let n=0;n<40&&!eggFits(t,c.kind);n++){let k,[,go]=homeStep(t,stats(t),c,a=>()=>{k=a});go();if(!left(t,k))assert(buy(t,k));let i=[27,28,35,36,26,34,20,19,18,21,...t.cells.keys()].find(i=>!canPlace(t,k,i));assert(place(t,k,i,clock),k)}
 assert(settle(t,c));t.pet.name='Pip';dismiss();quiet();return t}
 const second=(kind,at=noon)=>{let t=starter(kind,at);care(t,'food',20);clean(t,0);t.step=8;state.intro={...state.intro,sets:clock,survey:clock,pals:clock};quiet();draw();dismiss();return t};
 const tabs=()=>{draw();return hits.filter(h=>h.label.endsWith(' tab'))},tabOf=n=>tabs().find(h=>h.label===n+' tab'),marks=f=>{let real=callMark,got=[];callMark=(x,y,m='!')=>{got.push([round(x),round(y),m]);return real(x,y,m)};f();callMark=real;return got};
 // ---- Every tab opens its own screen, in the same place, without adding a step to the Back arrow.
 {second('Frog');delete state.menus;state.known=kinds.slice();state.reserve=newReserve(clock);
 every(()=>{for(let h in hubs){openMenu();T+=1;h==='Reserve'?openHub(h):tap(menuName(h));let where=copy(tabs().map(b=>[b.label,b.x,b.y,b.w,b.h])),close=copy(hits.find(b=>b.label==='×')),depth_=trail.length;assert.equal(where.length,hubs[h].length);assert.equal(depth_,1);
 for(let [n,,p] of [...hubs[h],...hubs[h].slice().reverse()]){tap(n+' tab');assert.equal(panel,p,h+' '+n);layout();assert.deepEqual(copy(tabs().map(b=>[b.label,b.x,b.y,b.w,b.h])),where,p);assert.equal(hits.find(b=>b.label==='×').y,close.y);assert.equal(trail.length,depth_,'Still one step');
 for(let b of tabs()){assert(b.w>=28&&b.h>=21);for(let c of hits)assert(b===c||b.x+b.w<=c.x||c.x+c.w<=b.x||b.y+b.h<=c.y||c.y+c.h<=b.y,[p,b.label,c.label].join())}}
 tap('Go back');assert.equal(panel,'menu');dismiss()}});ok()}
 // ---- Full and empty screens at every size.
 every(()=>{for(let full of [false,true]){second('Frog');delete state.menus;state.friends=[];if(full){state.known=kinds.slice();state.finds=[0,1,2,3,4,5,6,7];state.reserve=newReserve(clock);for(let q of notices)state.reserve.pop[q.id]=q.need;state.friends=[...Array(7)].map((_,i)=>({name:'Bartholomew1',kind:kinds[i],coat:0,gender:'Female',trait:'Shy',stats:[5,5,5,5,5],gen:0,at:clock,days:99}));shopData().regulars=[9,9,9,9,9,9];shopData().unread=9;state.rep=99}
 for(let h in hubs)for(let [n,,p,go,why] of hubs[h]){if(why?.())continue;go();quietTab();assert.equal(panel,p);layout()}dismiss()}});
 function quietTab(){until=0;draw()}
 console.log('Three sets of tabs passed at seven sizes');
 // ---- A new game: closed tabs are grey and say why, and a place opens on its first open tab.
 {let t=second('Woodlouse');state.intro={xp:clock};draw();assert(menuShut('Goals'));openMenu();for(let h in hubs){toast='';tap(menuName(h));assert.equal(panel,'menu',h);assert.equal(toast,hubShut(h));assert(tw(toast)+14<=W)}dismiss();
 state.wild.trips=2;ledger().plays=1;state.menus.open.push('Book');draw();assert(!menuShut('Goals')&&menuShut('My shop')&&menuShut('Visitors'));if(panel==='menunews')dismiss();
 assert(!isFresh('Guide')&&!isFresh('Routine'),'Neither is in the drawer');openMenu();tap('Rank');assert.equal(panel,'goals','The first open tab');for(let n of ['Rank','Visitors']){toast='';tap(n+' tab');assert.equal(panel,'goals');assert.equal(toast,'Help a visitor first')}layout();dismiss();
 // The first visitor opens a tab, once the page about live bait has been read. Its card says where it is, and the mark is on the tab until it is seen.
 lull=0;shopData().regulars[0]=1;let news=[];for(let i=0;i<4&&!news.length;i++){panel=tool='';until=0;zoom=null;state.ribbons=[];draw();if(panel==='baitnews'){dismiss();menuSeen('Bait');lull=0}if(panel==='menunews')news=copy(state.menus.news)}assert(news.includes('Visitors'));assert(sees('in Rank'));every(layout);dismiss();
 assert(isFresh('Visitors'));openMenu();tap('Rank');assert.equal(panel,'goals');let b=tabOf('Visitors');assert(marks(draw).some(([x,y,m])=>m==='New'&&abs(x-(b.x+b.w-10))<2&&y<b.y));tap('Visitors tab');assert.equal(panel,'regulars');assert(!isFresh('Visitors'));assert(!marks(draw).some(a=>a[0]>b.x&&a[1]<b.y&&a[2]==='New'));dismiss();ok();
 goMenu('Visitors');assert.equal(panel,'regulars');dismiss();goMenu('Goals');assert.equal(panel,'goals');dismiss()}
 // ---- A red mark leads all the way to the right tab.
 {second('Frog');delete state.menus;state.reserve=newReserve(clock);cardsAt=-9;checkCards();state.cards.news=['Frog:0'];assert(navCalls().has('Cards'));openMenu();T+=1;let tile=(draw(),hits.find(h=>h.label==='Collection'));assert(marks(draw).some(([x,y])=>x>tile.x+36&&x<tile.x+tile.w&&y<tile.y+4));tap('Collection');assert.equal(panel,'cards');tap('Finds tab');let b=tabOf('Cards');assert(marks(draw).some(([x,y])=>x>b.x&&x<b.x+b.w&&y<b.y));dismiss();
 // Choosing a card for a frame is one job, so it has no tabs.
 picking={};show('cards');assert.equal(tabs().length,0);assert(sees('Pick a card'));picking=null;dismiss()}
 // ---- The guide is in the book, and the daily routine is in Care.
 {second('Frog');delete state.menus;show('care');every(layout);tap('Routine');assert.equal(panel,'clock');tap('Go back');assert.equal(panel,'care');dismiss();tab=0;show('book');tap('Guide');assert.equal(tab,2);dismiss();tab=0;
 // Saves that already list them still open.
 let s=second('Frog');state.menus.open.push('Guide','Routine');state.menus.fresh.push('Guide','Routine');ok();assert(restoreWorld(copy(state)))}
 console.log('Locked tabs, New marks, the guide and the routine passed');
 // ---- An empty bay: what a tank costs, what you have, and never the front page.
 {let t=second('Frog');delete state.menus;state.slots=2;state.coins=8;changeView('bays');dismiss();zoom=null;tap('Bay 2');assert.equal(panel,'newtank');assert.equal(scene,'bays');assert.equal(state.current,0);assert(sees('This bay is yours')&&sees('Need 12 more coins')&&sees('You have'));assert(!has('Buy tank'));every(layout);
 toast='';hits.find(h=>h.label==='Need 12 more coins').fn();assert.equal(state.tanks.length,1);assert.equal(panel,'earn');tap('Go back');assert.equal(panel,'newtank');tap('See ways to earn');assert.equal(panel,'earn');tap('Goals');assert.equal(panel,'goals');tap('Go back');assert.equal(panel,'earn');tap('Go back');assert.equal(panel,'newtank');dismiss();assert.equal(scene,'bays');
 state.coins=19;openBay(1);assert(sees('Need 1 more coin')&&!sees('Need 1 more coins'));dismiss();state.coins=20;openBay(1);every(layout);let go=(draw(),hits.find(h=>h.label==='Buy tank').fn);go();go();assert.equal(state.tanks.length,2);assert.equal(state.coins,0);assert.equal(state.current,1);assert.equal(scene,'home');assert(tank());ok();
 // Opening a bay leads straight to its tank.
 state.known=kinds.slice(0,8);state.coins=305;openBay(2);tap('Unlock bay');assert.equal(state.slots,3);assert.equal(panel,'newtank');assert(sees('Bay 3')&&sees('Need 15 more coins'));dismiss();
 // A critter waiting for a home is named, and its Home tab does not leave you on an empty bay.
 let p=caughtOne('Snail');openBay(2);assert(sees('home for your'));every(layout);dismiss();state.coins=5;changeView('home',0);dismiss();zoom=null;openCritter(p,1);homeBay=2;toast='';tap('Buy tank');assert(toast.includes('15 more coins'));assert.equal(state.current,0);dismiss();ok();
 // A save left on an empty bay opens on the shelf.
 state.current=2;scene='home';panel='';zoom=null;draw();assert.equal(scene,'bays');assert.equal(state.current,1);assert(tank());ok()}
 // The very first tank still starts from the front page.
 {state=blank(clock);state.keeper={name:'Mabel',man:false};delete state.menus;scene='home';panel='';zoom=null;state.current=0;draw();assert(sees('Buy tank')||has('Find a critter'))}
 console.log('Empty bays passed')
}
