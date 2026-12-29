// Run with node phase670.cjs. Rewards for favourite things and a perfect home, once per tank and for older saves too, and coins that turn up in a tank.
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
 const copy=o=>JSON.parse(JSON.stringify(o)),quiet=()=>{panel=tool='';until=0;zoom=null;scene='home';state.ribbons=[];lull=clock+59000;if(state.moon)state.moon.news=[];if(state.cards)state.cards.news=[]};
 // A snail whose home has everything. Taking its rock away, or its log, spoils it.
 function perfect(name='Moss'){
  let t=newTank(clock),p=makePet({...rollCritter('Snail'),grown:true,seed:1},clock-9*DAY);p.name=name;p.feeds=4;t.pet=p;t.ever=true;t.step=8;routine(t,p);initLife(p);
  for(let i=0;i<20;i++)t.cells[i]={g:'soil'};let f=preferences(p);[['leaves',10],['moss',11],[f.food,2],[f.bed,4],[f.decor,6]].forEach(([k,i])=>{t.cells[i].o=k;t.cells[i].at=clock-9*DAY;initialiseBed(t.cells[i]);t.cells[i].yieldPct=100});
  for(let i of [1,3,5,7,11]){t.cells[i].w=1;t.cells[i].dry=clock+9*DAY}t.cells[40]={o:'dish',at:clock,w:1,dry:clock+9*DAY};let c=()=>stats(t).warm;for(let i=21;c()<f.lo&&i<30;i++)t.cells[i]={o:'rock',at:clock};t.chores=[];t.soiling=0;return t}
 function player(n=1){clock=noon;state=blank(clock);state.muted=true;state.guide=true;state.coins=100;state.keeper={name:'Robin',man:true};state.slots=max(2,n);state.known=['Snail','Frog'];state.awards=['Settled in'];state.temps=2;for(let i=0;i<n;i++)state.tanks.push(perfect(i?'Pip'+i:'Moss'));game=null;absence=null;practice=null;watching=false;T=5;coinSpot=null;quiet();state.homes={news:[]};return state.tanks[0]}
 // ---- Every tank earns each reward once.
 {let t=player(),f=bayFit(t);assert.equal(f.score,100,JSON.stringify([...f.rows,...f.likes].filter(a=>!a.done).map(a=>a.title)));
 let rock=t.cells.findIndex(a=>a.o==='leaves'),kept=t.cells[rock];t.cells[rock]={g:'soil'};let c=state.coins;checkHomes();
 if(bayFit(t).likes.every(a=>a.done)){assert.equal(state.coins,c+25,'Favourites first');assert(t.won.likes&&!t.won.home);checkHomes();assert.equal(state.coins,c+25,'Only once')}
 t.cells[rock]=kept;checkHomes();assert.equal(state.coins,c+100,'Both together are 100');assert(t.won.home);for(let i=0;i<5;i++)checkHomes();assert.equal(state.coins,c+100);
 assert(t.garden.events.some(e=>e.text==='A perfect home for Moss!'));
 // Spoiling and mending it, or a new resident, pays nothing more.
 t.cells[rock]={g:'soil'};checkHomes();t.cells[rock]=kept;checkHomes();assert.equal(state.coins,c+100);let p=t.pet;t.pet=null;checkHomes();t.pet={...p,name:'Fern'};checkHomes();assert.equal(state.coins,c+100,'Belongs to the tank');
 // It is a save that opens again, with the page still waiting.
 let s=restoreWorld(copy(state));assert(valid(s));assert(s.tanks[0].won.home&&s.homes.news.length);
 for(let bad of [{won:3},{won:{home:'x'}},{won:{likes:-1}}]){let q=copy(state);Object.assign(q.tanks[0],bad);assert(!valid(q),JSON.stringify(bad))}
 for(let bad of [{homes:{}},{homes:{news:[{who:'A',kind:'Snail',look:'Snail',ids:[]}]}},{homes:{news:[{who:'A',kind:'Dragonet',look:'Snail',ids:['home']}]}},{dug:{day:'x',n:6}},{dug:{n:1}}])assert(!valid({...copy(state),...bad}),JSON.stringify(bad))}
 // ---- Nobody is paid for an empty tank, before a name and a first meal, or in practice.
 {let t=player();t.pet.name='';checkHomes();t.pet.name='Moss';t.pet.feeds=0;checkHomes();t.pet.feeds=1;practice={};checkHomes();practice=null;assert(!t.won&&state.coins===100);checkHomes();assert(t.won.home)}
 // ---- The page shows by itself, and only once.
 {player();checkHomes();quiet();draw();assert.equal(panel,'homeprize');assert(sees('Perfect home!')&&sees('+100 coins')&&sees('Moss'));every(layout);assert(!hasBack());let c=state.coins;tap('Lovely!');assert.equal(state.coins,c,'Already paid');assert.equal(state.homes.news.length,0);quiet();draw();assert.notEqual(panel,'homeprize');
 state.homes.news=[{who:'Marmaduke123',kind:'Snail',look:'Snail',ids:['likes']}];quiet();draw();assert.equal(panel,'homeprize');assert(sees('Favourite things!')&&sees('+25 coins')&&sees('earn 75 more'));every(layout);dismiss();assert.equal(state.homes.news.length,0)}
 // ---- An older save: every home that already qualifies is paid at once, on one page. The others can still earn it.
 for(let n of [1,3,6]){player(n);let bare=state.tanks[1];if(bare)bare.cells=bare.cells.map(()=>({}));delete state.homes;let s=copy(state);assert(valid(s),'Older saves have none of this');state=restoreWorld(s);let c=state.coins,right=n-(n>1);checkHomes();
 assert.equal(state.coins,c+100*right);assert.equal(state.homes.news.length,right);assert(state.homes.news.every(a=>a.old));if(bare)assert(!state.tanks[1].won);quiet();draw();assert.equal(panel,'homeprize');assert(sees('Rewards for your homes')&&sees('had already')&&sees('+'+100*right+' coins in all'));every(layout);
 dismiss();checkHomes();assert.equal(state.coins,c+100*right,'Paid once');quiet();draw();assert.notEqual(panel,'homeprize')}
 {player(6);state.homes.news=Array.from({length:8},(_,i)=>({who:'Marmaduke12'+i,kind:'Frog',look:'Frog',ids:['likes','home'],old:true}));quiet();draw();assert(sees('and 3 more')&&sees('+800 coins in all'));every(layout);dismiss()}
 // A new game never gets the page for older saves.
 {state=blank(clock);checkHomes();assert(state.homes&&!state.homes.news.length);assert(valid(copy(state)))}
 // ---- Where it is explained: both fit pages, the tips and the next goal.
 {let t=player();show('fit');assert(sees('Reach 100% to earn 75 coins'));every(layout);show('likes');assert(sees('Find all four to earn 25 coins'));every(layout);checkHomes();state.homes.news=[];assert(sees('Favourite things reward earned'));show('fit');assert(sees('Perfect home reward earned'));dismiss();
 assert.equal(homeTip(t).length,0);assert.equal(homeGoal(),null);delete t.won;let leaves=t.cells.findIndex(a=>a.o==='dish');t.cells[leaves]={};let f=bayFit(t);assert(f.score>=88&&f.score<100,f.score);
 let [say,go]=homeTip(t)[0];assert(say.includes('4 of 4 favourites'));t.won={likes:1};[say,go]=homeTip(t)[0];assert(say.includes(f.score+'% right'));go();assert.equal(panel,'fit');dismiss();let q=homeGoal();assert(q.s.includes('Moss')&&q.n===f.score&&goalCount(q)===f.score+'/100%');assert(!nextGoal()?.s.includes('perfect home'),'It never hides the other goals');{let said=new Set;for(let i=0;i<96;i++){T=i*10+1;let s=guideStep(t,stats(t))[0];if(s.startsWith('Next goal'))said.add(s.includes('perfect home'))}T=5;assert.equal(said.size,2,'They take turns')}changeView('bays');q.go();assert.equal(panel,'fit');dismiss()}
 // ---- Coins in the tank. They come while the player looks, wait twenty seconds, and cost nothing when missed.
 {let t=player(),wait=s=>{for(let i=0;i<s*10;i++){digTime(.1);T+=.1}};coinWait=5;wait(4);assert(!coinSpot);wait(2);assert(coinSpot);let c=state.coins;look();assert(hits.some(h=>h.label==='Pick up the coin'));
 assert(guideStep(t,stats(t))[0].includes('a coin'),'The first one is explained');every(layout);
 // Reading a page, holding a tool or watching stops its clock.
 let left=coinSpot.left;show('fit');wait(30);assert.equal(coinSpot.left,left);look();assert(!hits.some(h=>h.label==='Pick up the coin'));dismiss();tool='soil';wait(30);assert.equal(coinSpot.left,left);tool='';wait(21);assert(!coinSpot,'It sinks back in');assert.equal(state.coins,c);assert(!state.dug);assert(coinWait>58&&coinWait<=120);
 let got=0;for(let n=1;n<=5;n++){coinWait=0;wait(.2);assert(coinSpot,'Coin '+n);let a=coinSpot;assert(a.n>=3&&a.n<=5);assert(!t.chores.some(j=>j.i===a.i));quiet();tap('Pick up the coin');got+=a.n;assert.equal(state.dug.n,n);assert(!coinSpot)}
 assert.equal(state.coins,c+got);coinWait=0;wait(60);assert(!coinSpot,'Five a day');takeCoin();assert.equal(state.coins,c+got);assert(valid(copy(state)));clock+=DAY;coinWait=0;wait(.2);assert(coinSpot,'More tomorrow');assert(!coinHint(t),'Explained once');
 // Another tank, a hint while cleaning, and the places it never shows.
 state.tanks.push(perfect('Fern'));state.current=1;wait(.1);assert(!coinSpot,'It stays behind');coinWait=0;wait(.2);t=tank();t.chores=[{name:'Scoop',i:coinSpot.i}];wait(.1);assert(!t.chores.some(j=>j.i===coinSpot.i),'It moves out from under a mess');
 for(let [on,off] of [[()=>scene='bays',()=>scene='home'],[()=>practice={},()=>practice=null],[()=>watching=true,()=>watching=false],[()=>game={mode:'x'},()=>game=null],[()=>t.pet.feeds=0,()=>t.pet.feeds=4],[()=>storageBad=true,()=>storageBad=false]]){on();assert(!digReady(tank()));off();assert(digReady(tank()))}
 // A brand new player finds none until the first home is done and a second trip is made.
 state.slots=1;state.known=['Snail'];state.wild=null;state.tanks.length=1;state.current=0;assert(!digReady(tank()))}
 // In water it lies on the bed, and a full tank still has room for one.
 {let t=player();t.water=1;t.cells=t.cells.map(()=>({}));for(let i=0;i<30;i++)assert(bedTile(digSpot(t)));t=player();t.cells=t.cells.map(()=>({g:'soil',o:'grass',at:clock}));assert(digSpot(t)>=0);t.chores=t.cells.map((_,i)=>({name:'Weed',i}));assert.equal(digSpot(t),-1);coinSpot=null;coinWait=0;digTime(.1);assert(!coinSpot)}
 console.log('Home rewards and tank coins passed')
}
