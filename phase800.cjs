// Run with node phase800.cjs. XP: what earns it, the bar under the tank, ranks that need more each time, older saves, and the pages that explain it.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const nil=()=>{},g={fillRect:nil,save:nil,restore:nil,drawImage:nil,beginPath:nil,clip:nil,rect:nil},el={getContext:()=>g,style:{},append:nil,replaceChildren:nil,getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),setPointerCapture:nil,setAttribute:nil};
vm.runInNewContext(src+'\n('+run+')()',{console,assert,window:{},innerWidth:320,innerHeight:568,requestAnimationFrame:nil,setTimeout:nil,clearTimeout:nil,document:{querySelector:()=>el,createElement:()=>el},localStorage:{getItem:()=>null,setItem:nil}});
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
 // A critter may show its habit at any moment, and that earns XP too, so here they have all been seen already.
 function shop(...list){clock=noon;state=blank(clock);state.muted=true;state.coins=300;state.keeper={name:'Robin',man:true};state.slots=6;state.known=['Snail','Frog','Hedgehog','Cricket','Gecko','Perch','Minnow','Toad','Newt'];state.temps=2;delete state.menus;state.wild={...wildStock(),trips:9};state.homes={news:[]};shopData().regulars=[1,1,1,0,0,0];shopData().next=clock+9e5;state.intro={toys:clock,snaps:clock,fair:clock,sets:clock,survey:clock};for(let [i,k] of list.entries())state.tanks.push(home(k,['Moss','Dot','Nutmeg','Pip','Bartholomew1'][i]));game=absence=practice=null;watching=false;T=5;coinSpot=null;sliding=null;quiet();for(let t of state.tanks)signPage(t.pet).sign=clock;return state.tanks[0]}
 const caughtOne=(kind,o={})=>{let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);entry(p);return p};
 const all=(t,f)=>t.cells.forEach(f),bare=()=>{shop();let t=newTank(clock);t.water=1;t.bag=newSupplies(t.bag);state.tanks=[t];state.current=0;return t},put=(t,k,...at)=>{for(let i of at){t.bag[k]=(t.bag[k]||0)+1;assert(place(t,k,i,clock),k+' at '+i)}};
 const builds={'Shore crab':t=>{put(t,'sand',40,41,42,43,44,45);put(t,'wrack',41);put(t,'sealettuce',46)},'Beadlet anemone':t=>{put(t,'rock',42,50,60);put(t,'mussels',43)},Shanny:t=>{put(t,'seashelf',42,50);put(t,'barnacles',43);put(t,'wrack',47)},Starfish:t=>{put(t,'sand',40,41,42,43);put(t,'mussels',41,50);put(t,'rock',46);put(t,'coralweed',44)},Lumpsucker:t=>{put(t,'rock',42,50,52);put(t,'kelp',43,46);put(t,'dulse',45)},Seahorse:t=>{put(t,'rope',42);put(t,'wrack',43,46);put(t,'dulse',50);put(t,'coralweed',45)}};
 const pool=k=>{clock=noon;let t=home(k,'Nemo');state.tanks=[t];state.current=0;t.salt=true;all(t,a=>{for(let q in a)delete a[q]});t.bag=newSupplies(t.bag);builds[k]?.(t);t.last=clock;Object.assign(t.pet,{food:90,drink:90,fun:90,health:95,look:[0,0,2,0],coat:0});return t};
 const drawn=f=>{let was=[];const os=spr;spr=(n,...a)=>{was.push(n);return os(n,...a)};try{f()}finally{spr=os}return was};
 const dry=kind=>{shop();for(let k of ['Snail','Newt'])discover(k);wildStock().trips=9;let t=pool('Minnow');t.pet=null;delete t.water;delete t.salt;for(let a of t.cells)for(let q in a)delete a[q];let p=makePet({...rollCritter(kind),grown:true,moonlit:false},clock-9*DAY);p.name='Sunny';t.pet=p;routine(t,p);initLife(p);innerLife(p);entry(p);return t};
 const rankAt=r=>ranks[r-1][1];
 // A message can come first, so give the page a few chances.
 const wait=p=>{for(let i=0;i<9&&panel!==p;i++){quiet();lull=0;draw()}assert.equal(panel,p)},never=p=>{for(let i=0;i<4;i++){quiet();draw();assert.notEqual(panel,p,'once')}};
 // ---- Each rank needs more than the one before it.
 {assert.equal(ranks.length,12);assert.equal(rankAt(1),0);for(let r=3;r<=12;r++)assert(rankAt(r)-rankAt(r-1)>rankAt(r-1)-rankAt(r-2),'rank '+r+' needs more than rank '+(r-1));
 for(let r=1;r<=12;r++){state.xp=rankAt(r);assert.equal(reputation(),r);if(r>1){state.xp--;assert.equal(reputation(),r-1);assert.equal(xpLeft(r),1)}}
 for(let i=1;i<12;i++){state.xp=null;delete state.xp;for(let n=STARS_AT[i];n<(STARS_AT[i+1]??900);n++){state.rep=n;assert.equal(reputation(),i+1,n+' stars')}}delete state.rep;console.log('Ranks passed')}
 // ---- Older saves. Stars become XP without losing a rank, and what was already done counts when that is more.
 {shop('Frog');delete state.xp;delete state.intro.xp;state.rep=30;state.known=['Snail'];let old=copy(state);assert(valid(old));state=restoreWorld(old);assert.equal(reputation(),7);let coins=state.coins;settleXP();assert.equal(reputation(),7);assert.equal(state.xpFrom,30);assert.equal(state.coins,coins);let v=state.xp;settleXP();assert.equal(state.xp,v,'once');ok();
 wait('xpnews');assert(sees('30 stars are now '+state.xp+' XP'));every(layout);tap('Lovely!');assert.equal(state.xpFrom,undefined);never('xpnews');ok();
 shop('Frog');delete state.xp;state.rep=4;state.known=kinds.slice(0,20);state.tanks[0].won={likes:1,home:1};settleXP();assert(state.xp>=20*xpFor.species[0]+xpFor.home[0]+xpFor.likes[0]);assert(reputation()>2,'What was done counts');
 shop('Frog');delete state.xp;settleXP();assert.equal(state.xpFrom,undefined,'No stars, so nothing to explain');
 for(let bad of [-1,1.5,'9',1e10])for(let k of ['xp','xpFrom']){let s=copy(state);s[k]=bad;assert(!valid(s),k+' '+bad)}console.log('Older saves passed')}
 // ---- What earns it. Each milestone pays once.
 {let was,up=()=>state.xp-was,at=()=>was=state.xp;shop('Frog','Snail');state.known=['Frog'];
 at();discover('Snail');assert.equal(up(),xpFor.species[0]);at();discover('Snail');assert.equal(up(),0);
 let t=state.tanks[0];at();careAward(t.pet,'Well fed',5);careAward(t.pet,'Well fed',5);assert.equal(up(),xpFor.ribbon[0]);
 at();hatchCount();assert.equal(up(),xpFor.baby[0]);
 at();t.pet.born-=9*DAY;assert(retire(t,t.pet,clock));assert(up()>=xpFor.release[0]);ok();
 shop('Frog');let b=ledger();b.counts.photos=1;show('goals');at();draw();let claims=hits.filter(h=>h.label==='Claim');assert(claims.length>2);claims[0].fn();assert.equal(up(),0,'Foraging is not done yet');claims[1].fn();claims[1].fn();assert.equal(up(),xpFor.goal[0]);assert(sees(xpFor.goal[0]+' XP each'));
 shop('Frog');state.street.next=0;state.street.regulars=[0,0,0,0,0,0];at();meetCustomer();while(caller()>=0&&!visitResult){let id=caller(),j=jobFor(id,state.tanks[0]);if(!j.ok){passVisit(shopData().turn);clock+=31000;meetCustomer();continue}serve(id,state.tanks[0],shopData().turn,j.answer)}assert.equal(up(),xpFor.visitor[0]);assert(sees('+'+xpFor.visitor[0]+' XP'));
 // Small things stop at a daily limit, and start again the next day.
 shop('Frog');at();for(let i=0;i<200;i++)gain('jobs');assert.equal(up(),SMALLCAP);at();gain('care');assert.equal(up(),0);gain('visitor');assert.equal(up(),xpFor.visitor[0]);clock+=DAY;at();gain('care');assert.equal(up(),xpFor.care[0]);ok();
 // Never in a practice habitat, and never by spending or refunding.
 at();practice=copy(state);gain('species');practice=null;assert.equal(up(),0);at();let u=newTank(clock);state.tanks.push(u);buy(u,'soil');buy(u,'soil');assert.equal(up(),0);
 // Only a finished achievement card or a habit that has just been spotted is noticed while drawing, and each only once.
 shop('Frog','Perch');state.intro.xp=clock;settleXP();{let real=gain,got=[];gain=(id,n)=>{got.push(id);return real(id,n)};for(let i=0;i<120;i++){T+=1;quiet();draw()}gain=real;assert(got.every(k=>k==='card'||k==='habit'),got.join());assert(got.filter(k=>k==='card').length<=2&&got.filter(k=>k==='habit').length<=1,got.join())}console.log('Earning passed')}
 // ---- The bar. It is there once introduced, gives way to a held tool, and shows what was just earned.
 {shop('Frog');draw();assert(!has('Shop rank and XP'));state.intro.xp=clock;let earn=gain;gain=()=>0;state.xp=rankAt(3)+10;xpSeen.s=null;every(()=>{quiet();layout();let q=xpPart();assert(sees('Rank 3')&&sees(q.n+'/'+q.of+' XP'));let bar=hits.find(h=>h.label==='Shop rank and XP'),hint=hits.find(h=>h.label==='Hint');assert(bar.y+bar.h<=hint.y+1,'bar over the hint');for(let h of hits)if(h!==bar&&h.label!=='Hint'&&h.y<bar.y+bar.h&&h.y+h.h>bar.y+1&&h.x<bar.x+bar.w&&h.x+h.w>bar.x&&h.w<W-4&&h.h<120)assert(false,h.label+' over the bar '+[h.y,h.h,bar.y])});
 gain=earn;tap('Shop rank and XP');assert.equal(panel,'ranks');quiet();tool='brush';assert(!has('Shop rank and XP'));quiet();
 for(let [w,h] of [[320,568],[390,844]]){innerWidth=w;innerHeight=h;resize();state.xp=rankAt(3)+10;for(let i=0;i<9;i++){quiet();T+=.5;draw()}xpSeen.s=null;draw();T+=5;panel='care';gain('species');draw();T+=5;assert(!sees('+'+xpFor.species[0]+' XP  New'),'waits for the page to close');quiet();draw();T+=.4;assert(sees('+'+xpFor.species[0]+' XP  New species'));T+=.2;gain('visitor');draw();T+=.2;assert(sees('+'+(xpFor.species[0]+xpFor.visitor[0])+' XP'));T+=9;assert(!sees('XP  New species'));assert.equal(xpShown(),state.xp)}
 state.xp=rankAt(12)+500;xpSeen.s=null;assert(sees('Top rank'));assert.equal(nextRank(),'The highest rank of all');every(()=>{quiet();layout();show('ranks');layout();show('front');layout()});
 // The longest label still fits the smallest phone.
 innerWidth=320;innerHeight=568;resize();for(let k in xpFor){let s='+999 XP  '+xpFor[k][1];assert(tw(s)+29<=W-4,s)}console.log('The bar passed')}
 // ---- A new player meets it right after the first visitor, and then again when a rank comes.
 {shop('Frog');delete state.intro;for(let k of ['sets','snaps','survey'])delete state.intro?.[k];delete state.menus;shopData().regulars=[0,0,0,0,0,0];state.xp=25;assert(!xpDue());shopData().regulars=[1,0,0,0,0,0];lull=clock+30000;assert(!xpDue(),'A calm minute first');lull=0;assert(xpDue());wait('xpnews');assert(sees('You are earning XP!')&&!sees('stars'));every(layout);tap('See the ranks');assert.equal(panel,'ranks');every(layout);tap('Earn XP');assert.equal(panel,'xphelp');every(layout);assert(sees('Find a new species')&&!sees('photo challenge'));{let k=state.known;state.known=['Frog'];state.menus=newMenus();assert(!sees('Moonlit')&&!sees('Survey'));state.known=k;delete state.menus}tap('Done');assert.equal(panel,'ranks');
 state.known=kinds.slice();state.reserve=newReserve(clock);state.intro={xp:clock,sets:clock,survey:clock,snaps:clock};state.weeks={theme:'gardens',end:clock+DAY,stamps:{},wild:[],help:[],counts:{},paid:[],day:'',seen:0};if(!weekThemes.gardens)state.weeks.theme=themeKeys[0];show('xphelp');every(layout);xpPage=0;assert(sees('Finish a reserve notice'));if(hits.some(h=>h.label==='More ways'))xpPage++;assert(sees('Do a photo challenge'));xpPage=0;
 // A rank with its page.
 shop('Frog');state.intro.xp=state.intro.special=clock;state.xp=rankAt(2)-1;gain('visitor');assert.equal(state.rankUp,2);wait('rankpage');every(layout);ok();
  // The first tap pours the finished rank's XP into the bar, with its own tune, and the button then moves on. Nothing is earned or lost by it.
  {const ofan=fanfare,played=[];for(let i=0;i<6;i++){T+=5;look()}panel='';state.rankUp=2;fanfare=n=>{played.push(n);return true};let xp=state.xp,coins=state.coins,span=ranks[1][1],bar=()=>{let was=[],ot=txt;txt=(s,...a)=>{was.push(String(s));return ot(s,...a)};draw();txt=ot;return was.findLast(s=>/^\d+\/\d+ XP$/.test(s))};
   openRank(2);assert.equal(bar(),'0/'+span+' XP');assert(sees(span+' XP earned. Add it to your bar!'));assert(has('Lovely!')&&!has('Continue')&&has('All ranks'));tap('Lovely!');assert.equal(panel,'rankpage','still here');assert.deepEqual([...played],['climb']);
   let seen=[],at=T;for(let i=0;i<=24;i++){T=at+i*.1;seen.push(bar());if(i%4===0)every(layout)}T=at+2.4;let first=seen.filter(s=>s.endsWith('/'+span+' XP')).map(s=>+s.split('/')[0]);
   assert(first.length>9&&first.every((n,i)=>!i||n>=first[i-1]));assert.equal(first.at(-1),span,'it fills right up');let q=xpPart();assert.equal(q.r,2);assert.equal(seen.at(-1),q.n+'/'+q.of+' XP');assert(has('Continue')&&!has('Lovely!'));
   assert.equal(state.xp,xp);assert.equal(state.coins,coins);assert.equal(state.rankUp,2);tap('Continue');assert.equal(panel,'');assert.equal(state.rankUp,null);assert.deepEqual([...played],['climb']);
   // A second tap skips to the end, calm motion goes straight there, and closing early keeps everything.
   state.rankUp=2;openRank(2);tap('Lovely!');T+=.2;draw();tap('Lovely!');draw();assert(has('Continue'));assert.equal(played.length,2);dismiss();
   state.comfort={...state.comfort,calm:true};state.rankUp=2;openRank(2);tap('Lovely!');draw();assert(has('Continue'));assert.equal(bar(),q.n+'/'+q.of+' XP');dismiss();delete state.comfort.calm;
   state.rankUp=2;openRank(2);tap('Lovely!');T+=.3;draw();dismiss();assert.equal(state.rankUp,null);assert.equal(state.xp,xp);
   // Every rank, and a rank looked up later has no bar to fill.
   let keep=state.xp;for(let r=2;r<=RANKS;r++){state.xp=ranks[r-1][1]+7;state.rankUp=r;openRank(r);every(layout);tap('Lovely!');T+=1.3;every(layout);T+=3;every(layout);assert(has('Continue'));dismiss();openRank(r);draw();assert(!has('Lovely!')&&!has('Continue')&&has('Done'));dismiss()}state.xp=keep;fanfare=ofan;
   for(let n of fanfares.climb.notes)assert(n[0]>=0&&n[3]<=.8);assert(fanfares.climb.notes.filter(n=>n[0]<FILLTIME).length>9);ok()}
  console.log('Pages passed')}
 console.log('XP passed');
}
