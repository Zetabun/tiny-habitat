// Plays the shipped game for several weeks as several kinds of player and reports the pace.
// Run with: node tools/balance.cjs [days] [runs] [file]. It only reads the game. It is a tool, not a test.
// Players follow the hint about a fish that waits for a water tank. Run with TIP=off for players who do not.
// NEWS=on opens every page that introduces something, as the game would, and counts them by day.
// START=wood, meadow or stream plays a new game from that start, and goes back to its spot for the first few species, as the hints suggest.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),{execFile}=require('node:child_process');
const players={
 // Hours of the day they open the game, minutes they stay, pet games each time.
 light:{at:[18.5],stay:4,games:1},normal:{at:[9.5,13,18.5],stay:8,games:2},evening:{at:[21.5],stay:8,games:2},
 // Evening only ever plays after 9 pm, when day critters are asleep.
 keen:{at:[9.25,11,13,15,17,19,20.5],stay:12,games:3}
};
const [,,days='42',runs='10',file=path.join(__dirname,'../dist/index.html'),who]=process.argv;
if(!who){
 const jobs=Object.keys(players).map(k=>new Promise((ok,no)=>execFile(process.execPath,[__filename,days,runs,file,k],{maxBuffer:1e8},(e,out,err)=>e?no(new Error(err||e.message)):ok(JSON.parse(out)))));
 Promise.all(jobs).then(all=>{
 const mid=a=>{a=a.slice().sort((x,y)=>x-y);return a.length?a[floor((a.length-1)/2)]:null},floor=Math.floor,cell=(s,n=16)=>String(s).padEnd(n);
 const line=(name,f)=>console.log(cell(name,24)+all.map(r=>cell(f(r))).join(''));
 console.log(cell('Middle of '+runs+' runs',24)+all.map(r=>cell(r[0].who)).join(''));
 const steps=[...new Set(all.flatMap(r=>r.flatMap(q=>Object.keys(q.first))))].sort((a,b)=>{let d=k=>mid(all.at(-1).map(q=>q.first[k]??999));return d(a)-d(b)});
 for(const k of steps)line(k,r=>{let got=r.filter(q=>q.first[k]!=null);return got.length*2<r.length?'- ('+got.length+'/'+r.length+')':'day '+mid(r.map(q=>q.first[k]??999)).toFixed(1)});
 for(const d of [1,3,7,14,21,28,42,56,70].filter(d=>d<=days))line('coins, day '+d,r=>mid(r.map(q=>q.coins[d-1])));
 for(const d of [1,2,3,5,7,10,14,21,28,42,56,70].filter(d=>d<=days&&all[0][0].xps?.length))line('XP, day '+d,r=>mid(r.map(q=>q.xps[d-1])));
 for(const d of [1,2,3,4,5,6,7,10,14,21,28].filter(d=>d<=days&&all[0][0].news?.length))line('new things, day '+d,r=>mid(r.map(q=>q.news[d-1].length))+' '+(process.env.NAMES?r[0].news[d-1].join(','):''));
 for(const d of [7,14,28,42,56,70].filter(d=>d<=days))line('species, day '+d,r=>mid(r.map(q=>q.known[d-1])));
 for(const d of [7,14,28,42].filter(d=>d<=days))line('cards, day '+d,r=>mid(r.map(q=>q.cards[d-1])));
 const src=[...new Set(all.flatMap(r=>r.flatMap(q=>Object.keys(q.flow))))];
 for(const k of src)line('coins/day: '+k,r=>(r.reduce((n,q)=>n+(q.flow[k]||0),0)/r.length/days).toFixed(1));
 for(const k of new Set(all.flatMap(r=>r.flatMap(q=>Object.keys(q.count)))))line(k,r=>(r.reduce((n,q)=>n+(q.count[k]||0),0)/r.length).toFixed(1));
 }).catch(e=>{console.error(e.message);process.exit(1)});
}else{
 const src=fs.readFileSync(file,'utf8').split('<script>')[1].split('</script>')[0],out=[];
 for(let i=0;i<+runs;i++){
 const nil=()=>{},g={fillRect:nil,save:nil,restore:nil,drawImage:nil,beginPath:nil,clip:nil,rect:nil},el={getContext:()=>g,style:{},append:nil,replaceChildren:nil,getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),setPointerCapture:nil,setAttribute:nil};
 const box={window:{},console,innerWidth:390,innerHeight:844,requestAnimationFrame:nil,document:{querySelector:()=>el,createElement:()=>el},localStorage:{getItem:()=>null,setItem:nil},opt:{...players[who],who,garden:process.env.GARDEN!=='off',cut:process.env.CUT!=='off',tip:process.env.TIP!=='off',start:process.env.START||'',news:process.env.NEWS==='on',days:+days,seed:i+1},send:r=>out.push(JSON.parse(r))};
 vm.runInNewContext(src+'\n('+play.toString()+')()',box)
 }
 console.log(JSON.stringify(out))
}
function play(){
 let seed=opt.seed*7919,start=new Date(2026,5,1,18,30).getTime(),clock=start;
 Math.random=()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296};
 Date.now=()=>clock;save=()=>{};draw=()=>{};notify=()=>{};fx=()=>{};chime=()=>{};
 state=blank(clock);state.muted=true;state.guide=false;
 const first={},coins=[],known=[],xps=[],flow={},count={'water tanks set up':0,'water changes':0,released:0,'released for a notice':0,'babies hatched':0,'went exploring':0,'habitat work':0,'free critters':0,'packed to leave':0,'hungry on arrival, %':0,'thirsty on arrival, %':0,'health, average':0,'cosy hearts':0,'coins spent on extras':0,'Moonlit species':0,'meals from the tank':0,'meals of scraps':0,'nothing to give':0,'drinks from the tank':0,'drinks from the barrel':0,'sips':0,'extra kinds, of 21':0,'sets of four':0,'habits seen, of 32':0,'cards, of all':0,'share of catches already known, %':0,'lamps bought':0,'rare notices done':0,'waiting in the carrier':0};let seen=0,visits=0,catches=0;const cards=[],fresh=p=>!!p.breed&&typeof signatureOf==='function'&&!seenSign(idOf(p))&&!state.tanks.some(t=>[t.pet,t.mate].some(q=>q&&idOf(q)===idOf(p)));
 if(typeof gain==='function'){let real=gain;gain=(id,n)=>{let v=real(id,n);count['XP from: '+id]=(count['XP from: '+id]||0)+v;return v}}
 const rare=p=>typeof rescueOpen==='function'&&!!rescueOpen(p);
 const mark=k=>first[k]??=(clock-start)/DAY,track=(k,f)=>{let c=state.coins,r=f();flow[k]=(flow[k]||0)+state.coins-c;return r};
 // Finished homes: they suit the species, its notice where it has one, and give it a drink.
 const dish={dish:[40],water:[40]},homes={
 Woodlouse:{soil:[1,2,3],leaves:[1],twigs:[2],...dish},Snail:{soil:[1,2,3,4],leaves:[1],twigs:[5],dish:[40],water:[1,2,3,4,40]},Cricket:{soil:[1,2,3,4],grass:[1,2,3,4],twigs:[12],lamp:[13],...dish},
 Ladybird:{soil:[1,2,3,4],flower:[1,2,3],grass:[4],...dish},Frog:{soil:[1,2,3,4],pond:[33],moss:[1],leaves:[2],twigs:[3],water:[33,33,33,33,33,33,1,2,3,4]},'Sand lizard':{sand:[1,2,3,4],lamp:[1],rock:[2],twigs:[3,4],...dish},
 Butterfly:{soil:[1,2,3,4,5],flower:[1,2,3],grass:[4,5],lamp:[12],...dish},Hedgehog:{soil:[1,2,3,4],leaves:[1,2,3],log:[4],...dish},Newt:{soil:[1,2],pond:[33],reeds:[1],moss:[2],water:[33,33,33,33,33,33]},
 Firefly:{soil:[1,2,3,4,5,6,7,9,10,11],reeds:[1],moss:[2],dish:[40],water:[1,2,3,4,5,6,7,9,10,11,40]},'Field mouse':{soil:[1,2,3,4],log:[12],grass:[1,2,3],seeds:[4],...dish},Toad:{pond:[33],log:[12],water:[33,33,33,33,33,33]},
 Spider:{soil:[1,2],branch:[4],twigs:[5,6],heather:[1,2],log:[9],...dish},Gecko:{sand:[1,2,3,4],lamp:[1],burrow:[9],branch:[5],heather:[11],...dish},'Hermit crab':{sand:[17,18,19,20],shell:[18],rock:[21,30],lamp:[33],...dish},Scorpion:{sand:[17,18,19,20],rock:[18,28],lamp:[33]},
 Axolotl:{pond:[18,20],reeds:[1],water:[18,18,18,18,18,18,20,20,20,20,20,20]},Earthworm:{soil:[8,9,10,11,12,13],leaves:[9,10],moss:[11,12,13],dish:[40],water:[8,9,10,11,12,13,40]},
 'Moss sprite':{moss:[1,2,3,4,5,6],log:[12],...dish},'Ember drake':{sand:[1,2,3,4],lamp:[1,7],rock:[2],slab:[9],twigs:[3,4],...dish},
 'Stag beetle':{soil:[1,2,3,4],rotlog:[1,2],...dish},'Hazel dormouse':{soil:[1,2,3,5],hazel:[1,2],honeysuckle:[3],branch:[4],twigs:[5],...dish},
 'Slow worm':{soil:[1,2,3,4],tinsheet:[1],compostheap:[2],twigs:[5],...dish},'Leopard slug':{soil:[1,2,3,4],shelffungi:[1],rotlog:[2],moss:[3,4],...dish},
 'Dart frog':{soil:[1,2,3,4,11],mistbar:[20],bromeliad:[1,2],moss:[3],leaves:[4],lamp:[13],dish:[40],water:[1,2,4,40]},'Leaf insect':{soil:[1,2,3,4,11],mistbar:[20],guava:[1,2],liana:[3],orchid:[4],lamp:[13],...dish},Chameleon:{soil:[1,2,3,4,11],mistbar:[20],liana:[1,2],orchid:[3],guava:[4],lamp:[13,15],...dish},'Giant millipede':{soil:[1,2,3,4,11],mistbar:[20],leaves:[1,2,3],rotlog:[4],lamp:[13],...dish},
  'Bearded dragon':{sand:[1,2,3,4],dunesun:[20],rock:[1,11],saltbush:[2],marigold:[4],sandledge:[3],...dish},Jerboa:{sand:[1,2,3,4],dunesun:[20],saltbush:[1,2],marigold:[3],sandledge:[4]},'Desert beetle':{sand:[1,2,3,4],dunesun:[20],sandledge:[1],rock:[2],saltbush:[3]},Tortoise:{sand:[1,2,3,4],dunesun:[20],marigold:[1,3],saltbush:[2],sandledge:[4],...dish},
 Stickleback:{sand:[40,41,42],pondweed:[40,45],crowfoot:[50]},Minnow:{gravel:[40,41,42,43,44,45],crowfoot:[40],pondweed:[46]},Bullhead:{gravel:[40,41,42,43,44,45],riverstones:[40,50]},Perch:{gravel:[40,41,42,43],driftwood:[43],pondweed:[41,46],crowfoot:[50]},
 'Crucian carp':{sand:[40,41,42,43,44],pondweed:[41,46,52],duckweed:[3]},'Arctic char':{gravel:[40,41,42,43,44,45],cobbles:[42,50],crowfoot:[46]},Eel:{sand:[40,41,42,43,44],riverstones:[42,50],driftwood:[46]}};
 const large120=t=>t.cells.length>64;
 const wanted=k=>{let q=noticeFor(k);return q&&!noticeDone(q)?q.need-popOf(q):0},living=k=>state.tanks.reduce((n,t)=>n+[t.pet,t.mate].filter(p=>p?.kind===k).length,0)+carried().filter(p=>p.kind===k).length;
 const price=(t,k)=>{let need={};for(let [m,at] of Object.entries(homes[k]))need[m]=at.length;let n=0;for(let m in need){let short=need[m]-left(t,m);if(short>0)n+=Math.ceil(short/stock[m][2])*stock[m][1]}return n};
 function clear(t){for(let i=0;i<64;i++)for(let j=0;j<2;j++)if(!canPlace(t,'pack',i))place(t,'pack',i,clock);t.chores=[]}
 function top(t,k){for(let [i,n] of Object.entries((homes[k].water||[]).reduce((o,i)=>(o[i]=(o[i]||0)+1,o),{})))for(let j=0;j<n&&((t.cells[i].w||0)<n||t.cells[i].o==='dish'&&!canPlace(t,'water',+i));j++){if(!left(t,'water')&&!(state.coins>=16&&buy(t,'water')))return;if(canPlace(t,'water',+i)||!place(t,'water',+i,clock))break}}
 function furnish(t,k){
 if(Object.entries(homes[k]).some(([m,at])=>m!=='water'&&at.some(i=>t.cells[i].o!==m&&t.cells[i].g!==m)))clear(t);
 if(state.coins<price(t,k)+(isFish(k)&&t.water==null?WATERTANK:0)+(k==='Arctic char'&&!t.cool?110:0))return false;
 if(!!t.water!==isFish(k)){if(!track('water tanks',()=>fillTank(t)))return false;count['water tanks set up']++;mark('first water tank')}
 if(k==='Arctic char')track('water tanks',()=>{if(!t.cool)buyClimate(t,'cool');if(t.cool)t.cool.lv=3});
 for(let [m,at] of Object.entries(homes[k]))for(let i of at){if(m!=='water'&&(t.cells[i].o===m||t.cells[i].g===m)||m==='water'&&!canPlaceWater(t,i))continue;if(!left(t,m)&&!buy(t,m))return false;place(t,m,i,clock)}
 return eggFits(t,k)
 }
 const canPlaceWater=(t,i)=>{let n=homes[t.aim].water.filter(j=>j===i).length;return (t.cells[i].w||0)<n};
 const named=(t,p)=>{if(!p.name)p.name='Pip'+(count.n=(count.n||0)+1)};
 // What opens by itself while they play, at most one page a minute, as in input.js. They look at each place once it is new.
 let newsNow=[],newsDays=[];
 // A part that has to be introduced first. With NEWS=on it waits for its page, as in the game.
 function meet(k){if(!opt.news)(state.intro??={})[k]??=clock}
 function newThings(minutes){
 if(!opt.news||practice)return;let until=clock;
 for(let m=0;m<minutes;m++,until+=60000){let was=clock;clock=until;scene='home';panel='';checkMenus();
 if(state.menus?.news.length){newsNow.push(...state.menus.news.splice(0,NEWS));for(let k of [...state.menus.fresh])menuSeen(k)}else{let k=introDue();if(k){state.intro??={};state.intro[k]=clock;newsNow.push('*'+k)}}clock=was}
 }
 function visit(){
 let before=state.coins,tips=state.street?.tips||0,awards=0;
 for(let t of state.tanks)if(t.gone)t.was=true;
 for(let t of state.tanks)for(let p of [t.pet,t.mate])if(p&&p.feeds){seen++;count['hungry on arrival, %']+=min(p.food,p.drink)<10;count['thirsty on arrival, %']+=p.drink<10;count['health, average']+=p.health}
 let real=careAward;careAward=(p,id,c)=>{let a=state.coins;real(p,id,c);awards+=state.coins-a};
 tick(clock);careAward=real;let tip=(state.street?.tips||0)-tips;flow['bay tips']=(flow['bay tips']||0)+tip;flow.ribbons=(flow.ribbons||0)+awards;let prize=(state.homes?.news||[]).reduce((n,a)=>n+prizeSum(a),0);if(state.homes){if(prize)mark('first home reward');if(state.homes.news.some(a=>a.ids.includes('home')))mark('first perfect home');state.homes.news=[]}flow['home rewards']=(flow['home rewards']||0)+prize;flow['daily visit']=(flow['daily visit']||0)+state.coins-before-tip-awards-prize;
 for(let t of state.tanks)if(t.gone&&!t.was){count['went exploring']++;t.was=true}else if(!t.gone)t.was=false;
 state.ribbons=[];carried().forEach(p=>{if(p.hatched&&!p.seenHatch){count['babies hatched']++;p.seenHatch=true;mark('first baby in the carrier')}});
 // The Back Garden: whatever is scarcest in the basket first. Run with GARDEN=off to compare.
 if(opt.garden&&typeof yard==='function'&&menuInfo.Garden[2]()&&(!opt.news||!menuShut('Garden'))){growYard(clock);if(!state.yard){yard();mark('garden opens');if(typeof settlePace==='function')state.yard.pace={at:clock,open:[]}}if(typeof settlePace==='function')settlePace(clock);if(typeof hideCritter==='function')hideCritter(clock);if(typeof farOpen==='function'&&farOpen()){mark('far end open');farBook();for(let k of projectIds)for(let g=typeof builtToday==='function'?4:0;g<5&&canWork(k);g++){let c=state.coins;if(!stepPaid(k)&&canPay(k)&&state.coins-stepCost(k).coins>=60)payStep(k);flow['garden projects']=(flow['garden projects']||0)+state.coins-c;if(stepPaid(k)&&buildStep(k)&&built(k))mark('built: '+k);else if(!stepPaid(k)&&!built(k))break}if(typeof tidyNow==='function'&&tidyNow())finishTidy(tidyNow())}while(typeof yardLeft==='function'?yardLeft():true){if(typeof looseSoil==='function'){let d=digPlots.find(looseSoil);if(d!=null&&digUnder(d)){count['plots dug']=dugPlots().length;mark('garden stage '+(state.yard.tier||0));continue}}let i=state.yard.plots.map((p,i)=>i).filter(i=>yardJob(i)&&(!wildPlots.includes(i)||state.yard.plots.every((p,j)=>wildPlots.includes(j)||p.n>2))).sort((a,b)=>yardHas(yardWork[yardJob(a)][1])-yardHas(yardWork[yardJob(b)][1]))[0];if(i==null)break;workPlot(i);count['garden jobs']=(count['garden jobs']||0)+1}for(let k in yardGuests)if(yardGuests[k][1]())state.yard.seen[k]??=clock;count['garden guests met']=yardSeen();if(typeof hideCritter==='function'){let q=yardFind();if(q){count['garden finds']=(count['garden finds']||0)+1;mark('first garden find');if(!carrierFull()&&(!state.known.includes(q.kind)||state.tanks.some(t=>canPair(t,q)))){let c=state.coins;scoopUp();count['garden finds taken in']=(count['garden finds taken in']||0)+1}else leaveBe()}
 if(typeof plantPlot==='function'){for(let i of digPlots)if(growReady(i)&&!growFull(i)&&pickPlot(i))count['plots picked']=(count['plots picked']||0)+1;for(let i of barePlots())if(plantPlot(i,growIds[digPlots.indexOf(i)%4]))mark('first plot planted');count['veg in store']=vegLeft()}
 if(potsOpen()){mark('pots open');for(let i=0;i<POTS;i++){if(liftPot(i))count['pot plants grown']=(count['pot plants grown']||0)+1;potUp(i,keys(potPlants).sort((a,b)=>yardHas(a)-yardHas(b))[0])}}}if(state.yard.plots.every((p,i)=>wildPlots.includes(i)||p.n>2))mark('garden cleared')}
 if(opt.garden&&typeof crowsCome==='function'&&state.yard&&crowsCome()){mark('crows come');if(crowGift())track('crows',()=>{let g=takeGift(),k='crow finds: '+g.t;count[k]=(count[k]||0)+1});feedCrows();count['crow treasures']=treasureCount();mark('crows: '+crowNames[crowLevel()]);if(treasureCount()===12)mark('all crow treasures')}
 // Coins in the tank, about one for every two minutes of looking, and favourite things for a home that is nearly right.
 if(typeof takeCoin==='function'&&settledIn())track('tank coins',()=>{for(let i=0;i<opt.stay/2&&dugToday()<DIGS;i++){coinSpot={t:tank(),i:0,left:9,at:0,n:3+floor(Math.random()*3)};takeCoin()}});
 if(typeof homePrizes==='object')for(let t of state.tanks)if(t.pet?.feeds&&!t.won?.likes&&state.coins>250){let was=state.current;state.current=state.tanks.indexOf(t);track('supplies',()=>{for(let a of bayFit(t).likes)if(!a.done&&stock[a.item]&&a.item!=='pack'&&forSale(a.item,t)&&state.coins>200){if(left(t,a.item)||buy(t,a.item)){let i=t.cells.findIndex((_,i)=>!canPlace(t,a.item,i)&&!t.cells[i].o);if(i>=0){let q=stats(t);place(t,a.item,i,clock);if(!homeFits(t.pet.kind,stats(t),t.pet))place(t,'pack',i,clock)}}}});state.current=was}
 // Look after everyone at home.
 for(let [n,t] of state.tanks.entries()){
 state.current=n;
 if(t.gone){t.chores=[];top(t,t.gone.pet.kind);comeHome(t,clock)}
 let p=t.pet;if(!p)continue;named(t,p);if(t.mate)named(t,t.mate);
 track('chores',()=>{for(let g=0;t.chores.length&&g<20;g++)clean(t,0,clock)});
 track('supplies',()=>top(t,p.kind));if(t.water){if(t.soiling>40)track('supplies',()=>{if(!left(t,'water'))buy(t,'water');if(changeWater(t))count['water changes']++});if(!t.filter&&state.coins>300)track('water tanks',()=>{if(buyFilter(t))mark('first filter')})}
 real=careAward;careAward=(q,id,c)=>track('ribbons',()=>real(q,id,c));
 let c=state.coins,r=flow.ribbons||0;if(typeof giveMeal==='function'){let id=hungry(t)&&bestMeal(t),low=min(t.pet.food,t.mate?.food??100);if(id&&!(dozing(t)&&t.breakfast)){if(giveMeal(t,id))count[id==='scraps'?'meals of scraps':'meals from the tank']++}else if(low<25&&!t.breakfast)count['nothing to give']++;if(!dozing(t)&&thirsty(t)){let f=drinkFrom(t);if(giveDrink(t))count[f==='sip'?'sips':f==='pour'?'drinks from the barrel':'drinks from the tank']++}}else{care(t,'food');care(t,'drink');if(typeof leaveBreakfast==='function')leaveBreakfast(t)}let day=ledger();
 for(let g=0;g<(n?1:opt.games);g++){game={mode:napping(t.pet)?'search':'sport',t,seed:floor(Math.random()*1000)};winGame(game);game=null;clock+=61000}
 careAward=real;flow['gifts and games']=(flow['gifts and games']||0)+state.coins-c-(flow.ribbons||0)+r;
 if(t.brood&&!state.incubator&&state.coins>=cupCosts[0])track('helpers',buyIncubator);if(t.brood&&state.incubator){let i;if(state.incubator.eggs.slice(0,state.incubator.n).includes(null)){let k=t.brood.child.kind;moveEgg(t);dismiss();i=state.incubator.eggs.findIndex(e=>e?.child.kind===k&&!e.wet);let e=state.incubator.eggs[i];if(e)e.dial=eggWarmth[k]}}
 }
 // Water plants: one of each kind that is still missing, and cuttings used before anything is bought. Run with CUT=off to compare.
 if(typeof pondBook==='function')for(let t of state.tanks)if(t.water&&t.pet){
 let has=k=>state.tanks.some(q=>q.water&&q.cells.some(a=>a.o===k)),spot=k=>t.cells.findIndex((a,i)=>!a.o&&a.ref==null&&canPlace({...t,bag:{...t.bag,[k]:1}},k,i)==='');
 for(let k of pondIds){if(pondMet(k)||has(k)&&!yardHas(k))continue;let i=spot(k);if(i<0)break;if(yardHas(k)||left(t,k)){if(yardHas(k))count['cuttings planted']=(count['cuttings planted']||0)+1;place(t,k,i,clock)}else if(state.coins>200)track('water plants',()=>{if(buy(t,k))place(t,k,i,clock)})}
 if(opt.cut)for(let k of pondIds){let at=findCut(k);if(at&&takeCutting(at.t,at.i))count['cuttings taken']=(count['cuttings taken']||0)+1}
 count['pond plants grown, of 8']=pondIds.filter(pondMet).length;if(pondIds.some(pondMet))mark('first pond plant in the book');if(pondIds.every(pondMet))mark('all eight pond plants')
 }
 // The first trap of the day is ready before they leave.
 if(typeof dawnTrip==='function'&&dawnTrip())trap();
 for(let e of state.incubator?.eggs||[])if(e){e.wet=max(e.wet,MIST);if(eggStatus(e).turn)turnEgg(e)}
 // The day's small jobs, then the visitors.
 if(state.tanks.some(t=>t.pet)){progress('finds');progress('finds');progress('photos');track('goals',()=>(typeof openGoals==='function'?openGoals():goals).forEach(([id,,goal,pay],i)=>{let b=i<3?ledger():state.weekBook;if((b.counts[id]||0)>=goal&&!b.paid.includes(id)){b.paid.push(id);typeof gain==='function'?gain('goal'):earns(1);state.coins+=pay}}))}
 // A little wish now and then, about as often as they come up. Half of them are places, which can cost a few coins.
 if(typeof wishTrue==='function'&&state.slots>1&&state.known.length>2){meet('wish');let t=introOpen('wish')&&state.tanks.find(t=>t.pet?.name&&t.pet.trait);if(t&&clock>=(state.wishes?.next||0)&&Math.random()<.7){mark('first wish');track('wishes',()=>{if(Math.random()<.5&&state.coins>30)state.coins-=12;t.pet.wish={k:'play',at:clock};wishTrue(t,t.pet,-1,clock);wishGlad=null});count['wishes come true']=(count['wishes come true']||0)+1}}
 if(typeof fairReady==='function'&&fairReady())meet('fair');if(typeof fairCall==='function'&&fairCall()){mark('first open day');track('open days',holdFair);fairShow=null;count['open days held']=(count['open days held']||0)+1;count['open day golds']=Object.values(state.fair.best).filter(n=>n>=13).length;dismiss()}
 track('visitors',()=>{for(let end=clock+opt.stay*60000;clock<end;clock+=91000){let id=caller(clock);if(id<0)continue;let t=state.tanks.find(t=>t.pet?.name&&jobFor(id,t).ok);if(id===4&&!t){t=state.tanks.find(t=>t.pet?.name);if(t&&state.coins>=6)buy(t,'twigs')}if(!t||!jobFor(id,t).ok){passVisit?.(state.street.turn);continue}let task=jobFor(id,t);if(task.options.length&&Math.random()<.4)serve(id,t,state.street.turn,task.options.find(o=>o!==task.answer));serve(id,t,state.street.turn,task.answer);visitResult=null;dismiss()}});
 if(typeof tankSets==='object')themed();
 if(typeof weekOn==='function'&&weekOn())week();
 if(typeof seasonFind==='function'&&seasonFind()){track('season finds',takeFind);dismiss();mark('first season find');if(seasonGot(seasonOf())===4)mark('all four finds of a season')}
 if(typeof yarnsReady==='function'){for(let id of yarnsReady()){openYarn(id);yarnReply(0);dismiss();mark('first chapter');if(yarnCount(id)===4)mark('first story told')}checkFavours();if(yarnBook().n.slice(0,6).every(n=>n===4))mark('all six stories');if(typeof faceReady==='function'){if(faceReady())welcomeFace();for(let i=6;i<facesMet();i++)mark(locals[i][0]+' calls');if(yarnBook().n.length>6&&yarnBook().n.every(n=>n===4)&&yarnBook().n.length===9)mark('all nine stories')}}
 // Trips to far places: sent whenever one can be paid for without going short, and opened when Juniper is back.
 if(typeof sendJuniper==='function'){if(tripsReady())meet('trips');if(tripsOpen())mark('trips open');if(typeof desertReady==='function'&&desertReady()&&!introOpen('desert'))meet('desert');if(introOpen('desert'))mark('desert opens');if(tripsOpen()){tripTick(clock);if(tripBack()&&track('trips',openCrate)){count['trips done']=(count['trips done']||0)+1;mark('first trip home');mark('trip '+count['trips done'])}if(!tripOut()&&state.coins>=(tripsTo('rain')?TRIPPAY:TRIPFIRST)+60&&track('trips',()=>sendJuniper(tripIds.filter(r=>typeof placeOpen!=='function'||placeOpen(r)).sort((a,b)=>tripPlaces[a].kinds.filter(met).length-tripPlaces[b].kinds.filter(met).length)[0],clock)))count['trips sent']=(count['trips sent']||0)+1}dismiss()}
 trap();unlock();extras();
 // Release adults that count, or that have had their time while another species waits.
 for(let [n,t] of state.tanks.entries())for(let p of [t.pet,t.mate]){
 if(!p||!canLeave(p))continue;state.current=n;let counts=countsFor(t,p)||rare(p),friend=p.kind==='Sand lizard'&&!lizardLove()||!state.awards.includes('Best friend')&&n===0,queue=carried().some(q=>fresh(q)||q.kind!==p.kind&&!state.tanks.some(b=>b.pet?.kind===q.kind));
 if(p.farewell)count.retired=(count.retired||0)+1;if(p.farewell||counts&&!friend||queue&&!friend&&!mythic(p.kind)&&!wanted(p.kind)&&clock-p.born>7*DAY){if(t.pet!==p)[t.pet,t.mate]=[t.mate,t.pet];count.released++;if(counts)count['released for a notice']++;let done=notices.filter(noticeDone).length;if(rare(p))track('rare notices',()=>{let c=state.coins;rescueCheck?.();state.coins+=0});track('releases and notices',()=>retire(t,p,clock));mark('first release');let now=notices.filter(noticeDone).length;if(now>done)mark(now===6?'all six notices':'notice '+now)}
 }
 // Spare coins go on habitat work in the reserve.
 if(state.reserve){let n=notices.filter(noticeDone).length;if(n)mark('first green corner');if(n>3)mark('4 green corners');if(n===notices.length)mark('the valley party')}
 for(let q of notices)if(state.slots>5&&noticeDone(q)&&worksOf(q)<workCosts.length&&state.coins>workCosts[worksOf(q)]+300)track('habitat work',()=>{doWork(q);count['habitat work']++;if(worksOf(q)===workCosts.length)mark('first home finished')});
 // Move waiting critters in, new species first, then partners.
 stories();
 for(let t of state.tanks)if(!t.pet&&!t.gone&&!t.kept){
 let list=carried().filter(p=>homes[p.kind]&&!(typeof meantFor==='function'&&meantFor(p))&&(p.kind==='Axolotl'?large120(t):isFish(p.kind)?!large120(t)&&!t.sun&&(state.tanks.length>1||!t.ever):true)).sort((a,b)=>(opt.tip&&typeof fishHome==='function'&&!state.tanks.some(q=>q.water)?isFish(b.kind)-isFish(a.kind):0)||fresh(b)-fresh(a)||(living(a.kind)-living(b.kind))||(wanted(b.kind)>0)-(wanted(a.kind)>0));
 for(let p of list){t.aim=p.kind;if(track('supplies',()=>furnish(t,p.kind))&&settle(t,p,clock)){named(t,p);p.feeds||=1;care(t,'food');if(p.farewell)delete p.farewell;break}}
 }
 for(let t of state.tanks)if(t.pet&&!t.mate&&(wanted(t.pet.kind)||rare(t.pet)||state.known.length>=5||typeof seekers==='function'&&carried().some(p=>meantFor(p)===t))){let p=carried().filter(p=>canPair(t,p)&&(grown(p)||wanted(p.kind))).sort((a,b)=>(meantFor(b)===t)-(meantFor(a)===t))[0];if(p&&settle(t,p,clock)){named(t,p);mark('first pair')}}
 if(typeof surveysReady==='function'&&surveysReady()&&!introOpen('survey'))meet('survey');if(introOpen('survey'))mark('surveys open')
  while(carried().length>=5){let p=carried().find(p=>!fresh(p)&&living(p.kind)>1+wanted(p.kind))||carried().find(p=>!fresh(p))||carried()[0];if(typeof canSurvey==='function'&&canSurvey(p)){let e=track('surveys',()=>finishSurvey(p,freshName(p),clock));count.surveys=(count.surveys||0)+1;if(e.again){count['met again']=(count['met again']||0)+1;mark('first met again')}continue}count['free critters']++;track('set free',()=>setFree(p))}
 for(let a of areas)if(a.need&&state.known.length>=a.need)mark(a.name+' opens');if(state.tanks.some(t=>t.young))mark('first baby at home');if(talesOpen())mark('Deep wood opens');
 for(let r=2;r<=reputation();r++)mark('shop rank '+r);if(typeof gain==='function')count['XP']=xpNow();else count['stars']=state.rep||0;
 if(state.known.some(isFish))mark('first fish');for(let k of fishKinds)if(state.known.includes(k)&&state.tanks.some(t=>t.pet?.kind===k))count['fish kinds kept, of 13']=Math.max(count['fish kinds kept, of 13']||0,new Set([...(count.fk??=[]),k]).size),count.fk.includes(k)||count.fk.push(k);if(state.awards.includes('Growing up'))mark('first adult raised');for(let t of state.tanks)for(let p of [t.pet,t.mate])if(p&&leaving(p))count['packed to leave']++;if(state.known.length===kinds.length)mark('every species');if(state.awards.includes('Settled in'))mark('Settled in');if(state.awards.includes('Best friend'))mark('Best friend');
 if(first['SAVE REFUSED']==null&&!valid(JSON.parse(JSON.stringify(state))))mark('SAVE REFUSED')
 }
 // Old stories: an empty tank is kept ready for each one until something leaves a trail.
 // What came after 0.36: a plant or stone for each kind's own habit, watching it, a lamp for somebody awake at night, and cards.
 function extras(){
 visits++;count['waiting in the carrier']+=carried().length;
 if(state.sorts){let n=keys(breeds).reduce((n,k)=>n+breeds[k].filter(met).length,0);count['extra kinds, of 21']=n;for(let q of [1,2,4,8,12,21])if(n>=q)mark('extra kind '+q);if(state.tanks.some(t=>[t.pet,t.mate].some(p=>p?.breed)))mark('first extra kind at home');if(signatureOf&&state.tanks.some(t=>[t.pet,t.mate].some(p=>p&&signatureOf(p)&&(!signatureOf(p).at||signTile(t,p)>=0))))mark('habit could be seen');let sets=keys(breeds).filter(k=>met(k)&&sortsFound(k)>3).length;count['sets of four']=sets;if(sets)mark('first set of four kinds')}
 if(typeof signatureOf==='function'){for(let t of state.tanks)for(let p of [t.pet,t.mate]){
 if(!p||!signatureOf(p)||seenSign(idOf(p)))continue;
 if(signatureOf(p).at&&signTile(t,p)<0){let k=signatureOf(p).at.find(k=>k!=='pond'&&(stock[k]||furnishings[k])),i=t.cells.findIndex((c,i)=>i>40&&!c.o&&c.ref==null&&!canPlace(t,k,i));if(i>=0&&state.coins>60)track('habit plants',()=>{if(left(t,k)||buy(t,k)){place(t,k,i,clock);if(!eggFits(t,p.kind))count['homes a habit plant spoilt']=(count['homes a habit plant spoilt']||0)+1}})}
 else if(canSign(p)&&!sleepAt(p,clock)){signPage(p).sign=clock;mark('first habit seen')}}
 count['habits seen, of '+keys(signatures).length]=keys(signatures).filter(k=>seenSign(k)).length}
 if(typeof buyLamp==='function'&&state.coins>240)for(let t of state.tanks)if(t.pet&&!t.moonlamp&&profileOf(t.pet.kind).nocturnal){let done=track('moonlight lamps',()=>buyLamp(t));if(done)count['lamps bought']++;break}
 if(typeof rescues!=='undefined')count['rare notices done']=rescues.filter(noticeDone).length;
 }
 const cardCount=()=>typeof cardInfo==='function'?cardIds.filter(id=>{let q=cardInfo(id);return q.n>=q.of}).length:0;
 function stories(){
 if(!talesOpen())return;
 for(let k in tales)if(state.tales?.[k]?.out&&!met(k)&&!carrierFull()){track('discoveries',()=>meetTale(k));dismiss();mark(k);for(let t of state.tanks)if(t.kept===k)delete t.kept}
 if(lizardLove())mark('lizard Best friend');
 for(let k in tales)if(!met(k)&&state.known.length>=TALES+2&&(k!=='Ember drake'||lizardLove())&&!state.tanks.some(t=>t.kept===k)){let t=state.tanks.find(t=>!t.pet&&!t.gone&&!t.kept&&!large120(t));if(!t)continue;t.aim=k;if(track('supplies',()=>furnish(t,k)||homes[k]&&tales[k].rows(stats(t),t).every(taleMet)))t.kept=k}
 for(let t of state.tanks)if(t.kept){t.chores=[];t.aim=t.kept}
 }
 function trap(){
 let w=wildStock();checkTrap(clock);if(w.set?.ready){if(!carrierFull()){let z=w.set.kind&&idOf(w.set.critter),old=z&&met(z);if(z&&w.set.pair==null){catches++;count['share of catches already known, %']+=old}track('discoveries',collectTrap);caught=null;dismiss();if(state.known.length)mark(state.known.length+' species')}}
 if(w.set||carried().length>4)return;
 // A partner first for the first pair, then for a species its notice still needs.
 if(typeof seekers==='function'){let t=seekers().find(t=>!state.incubator||wanted(t.pet.kind)>living(t.pet.kind)-1);if(t&&(!state.incubator||Math.random()<.4)&&setSeek(t,clock)){mark('first partner trip');count['partner trips']=(count['partner trips']||0)+1;return}}
 let best=null,zero=!state.known.length,lean=opt.start&&leanTrip();
 if(lean){let b=max(0,w.bait.findIndex(Boolean));if(!w.bait[b])track('traps and bait',()=>buyGear(b,true));if(setTrap(lean.spot,lean.trap,b,clock))return}
 for(let s=0;s<sites.length;s++)for(let j=0;j<4;j++)for(let b=0;b<3;b++){if(spotShut(s,openAreas())||!dwellers(s,j).length||j===FISHTRAP&&!fishOpen())continue;let {rate,pool,weights,sum}=chances(s,j,b,clock),v=0;pool.forEach((i,q)=>{let k=kinds[i];v+=weights[q]/sum*(!state.known.includes(k)?10:k==='Sand lizard'&&!lizardLove()&&!living(k)&&state.known.length>9?6:wanted(k)>living(k)?3:.3)});let cost=(w.traps[j]?0:trapTypes[j][2])+(w.bait[b]?0:lures[b][2]);if(state.coins>=cost+(zero?0:6)){v*=rate/100;v-=w.traps[j]?0:.4;if(!best||v>best[0])best=[v,s,j,b]}}
 if(!best)return;let [,s,j,b]=best;track('traps and bait',()=>{if(!w.traps[j])buyGear(j,false);if(!w.bait[b])buyGear(b,true)});
 // Keeps away whoever comes most and is not needed, once there are coins to spare.
 if(typeof awayOpen==='function'&&awayOpen()){let q=chances(s,j,b,clock),sum=q.sum,k=awayHere(s,j).filter(k=>wanted(k)<=living(k)).map(k=>[q.weights[q.pool.indexOf(kinds.indexOf(k))]/sum,k]).sort((a,b)=>b[0]-a[0]).find(a=>a[0]>.2&&(awayMine(a[1])||state.coins>=AWAY+70))?.[1];if(k&&!awayMine(k)){track('keep-away items',()=>buyAway(k));count['keep-away items']=(count['keep-away items']||0)+1}pickAway(k||'')}
 setTrap(s,j,b,clock)
 }
 // Themed sets: the cheapest one that a tank can still take, once there is some money to spare.
 function themed(){
 if(setsReady())meet('sets');if(!introOpen('sets'))return;
 for(let k of setIds){
 if(setAt(k)||setWhy(k)||state.coins<250)continue;let t=setTank(k);if(!t?.pet?.name||large120(t))continue;
 for(let [o,have] of setParts(t,k))if(!have&&state.coins>120)track('tank sets',()=>{
 if(scenes[o]&&setWet(k)){if(!ownScene(o)&&scenes[o].cost>state.coins-100)return;if(!ownScene(o)){state.coins-=scenes[o].cost;(state.scenes??=[]).push(o)}t.scene=o;return}
 if(o==='soil'||o==='sand')return;let i=t.cells.findIndex((a,i)=>!a.o&&a.ref==null&&canPlace({...t,bag:{...t.bag,[o]:1}},o,i)==='');if(i>=0&&(left(t,o)||buy(t,o)))place(t,o,i,clock)});
 }
 track('tank sets',()=>checkSets(clock));if(state.sets){state.sets.news=[];count['tank sets, of 20']=setCount();mark('first tank set');if(setCount()===setIds.length)mark('all tank sets')}
 }
 // Nature Weeks: tap the wild visitors, and from Thursday buy what a step still needs if there is money for it.
 function week(){
 let w=weekOn(),q=weekTheme(),t=state.tanks.find(t=>t.pet&&!t.water);mark('first Nature Week');for(let v of visitorsOut()){spotVisitor(v);dismiss()}
 if(tripInfo[w.theme]&&w.trip!==dateKey(clock)&&(w.counts.trip||0)<2){openTrip();tripWon();dismiss()}
 if(w.end-clock<4*DAY&&t)q.steps.forEach(([id,,goal],i)=>{let k={flowers:'flower',shelter:'twigs',green:'grass',pours:'water'}[id];for(let g=0;k&&g<goal&&stepCount(i)<goal&&state.coins>60;g++){let j=t.cells.findIndex((_,j)=>canPlace(t,k,j)===''||!t.bag[k]&&k!=='water'&&canPlace({...t,bag:{...t.bag,[k]:1}},k,j)==='');if(j<0)break;track('supplies',()=>{if(!left(t,k))buy(t,k);place(t,k,j,clock);if(k==='twigs'){place(t,'pack',j,clock)}})}});
 [0,1,2].forEach(i=>track('Nature Weeks',()=>claimStep(i)));count['weeks finished']=Object.values(w.stamps).reduce((n,q)=>n+q.n,0);if(count['weeks finished'])mark('first stamp');delete w.news;if(keys(w.stamps).length===8)mark('all eight stamps');dismiss()
 }
 function unlock(){
 let bay=()=>{if(state.slots<6&&bayReady(state.slots)){let c=bayCosts[state.slots];mark('bay '+(state.slots+1)+' can be bought');if(state.coins>=c+60){state.coins-=c;flow.bays=(flow.bays||0)-c;state.slots++;mark('bay '+state.slots+' bought')}}};
 bay();if(smallTanks().length<state.slots&&state.coins>=60){flow.bays=(flow.bays||0)-20;startTank();dismiss()}
 // Helpers and cups wait until the next bay is paid for.
 let saving=state.slots<6&&bayReady(state.slots);if(saving)return;
 for(let q of helperInfo)for(let t of state.tanks)if(t.pet&&!t.help?.[q[0]]&&helperReady(q)&&state.coins>=q[3]+80){track('helpers',()=>buyHelper(t,q));mark('first '+q[1].toLowerCase())}
 for(let t of state.tanks)if(t.help?.feed&&t.help.feed.level<6&&state.coins>60)track('helpers',()=>fillHelper(t,'feed'));
 if(state.incubator&&state.incubator.n<3&&state.coins>500){track('helpers',buyCup)}
 // A large tank for the axolotl, then something new for the shop floor with half of what is left.
 if(rackReady()){mark('large tanks can be bought');if(!state.rack&&state.coins>=600)track('large tanks',buyRack);if(state.rack&&rackFree()&&state.coins>=300)track('large tanks',()=>{newLargeTank();mark('first large tank')});if(state.rack&&!rackFree()&&state.rack.n<3&&state.coins>=RACK[state.rack.n]+600)track('large tanks',buyRackSpace)}
 // The Sun shelf once there is someone to put on it, and the bigger rain barrel.
 if(sunRoomOpen()){mark('Sun shelf can be bought');let warm=()=>state.tanks.find(t=>t.pet&&!t.sun&&needsHeat(t.pet.kind)&&suitsMove(t,t.pet.kind,t.pet)),n=state.sunny?.n||0;if(warm()&&sunFree()<1&&n<3&&state.coins>=SUNSHELF[n]+250)track('Sun shelf',()=>{buySun();mark('Sun shelf bought')});let t=warm();if(t&&sunFree()>0&&moveSun(t,true))count['tanks moved to the sun']=(count['tanks moved to the sun']||0)+1}
 if(state.slots>1&&!state.bigBarrel&&state.coins>=BARREL+250)track('rain barrel',()=>{buyBarrel();mark('bigger barrel')});
 if(typeof buyCam==='function'&&!state.cam&&camReady()&&state.coins>=CAM+150)track('critter cam',()=>{buyCam();mark('critter cam')});
 for(let g=0;g<2&&state.coins>400;g++){let d=interiorData(),room=interiorRooms[d.rooms.length],was=state.coins;if(room&&reputation()>=room[2]&&state.coins>=room[1]+250){roomID=d.rooms.length;track('shop extras',openRoom);roomID=0}
 else{let k=keys(shopPieces).filter(k=>!d.owned[k]&&reputation()>=shopPieces[k][2]).sort((a,b)=>shopPieces[a][1]-shopPieces[b][1])[0];if(!k)break;track('shop extras',()=>{for(roomID=0;roomID<d.rooms.length-1&&!freeSpot(d.rooms[roomID],k);roomID++);buyPiece(k);arranging=null;roomID=0});if(!keys(shopPieces).some(k=>!d.owned[k]))mark('every shop piece')}count['coins spent on extras']+=was-state.coins}
 count['cosy hearts']=cosyLevel();count['Moonlit species']=moonCount()
 }
 // The first hour is played in one sitting.
 // A real new game gets its first tank for nothing and a little extra for the barrel. Here that is paid for in coins, so the sums are the same.
 if(opt.start){state.menus=opt.news?newMenus():{open:keys(menuInfo),fresh:[],news:[]};state.coins+=TANK+FIRSTBARREL;startTrip(opt.start);setTrap(spotID,trapID,lureID,clock);clock+=10000;checkTrap(clock);track('discoveries',collectTrap);mark('first catch');carryID=0}
 track('bays',startTank);dismiss();
 {let w=wildStock();trap();clock+=10000;checkTrap(clock);trap();mark('first catch');let t=tank(),p=carried()[0];state.noBarrel=true;track('supplies',buyFirstBarrel);t.aim=p.kind;if(track('supplies',()=>furnish(t,p.kind))&&settle(t,p,clock)){named(t,p);mark('first home');care(t,'food')}else first.brokeAtStart=1}
 visit();newThings(opt.stay);
 for(let d=0;d<opt.days;d++){for(let h of opt.at){let at=new Date(2026,5,1+d,0,0).getTime()+h*HR+floor(Math.random()*20)*60000;if(at>clock){clock=at;visit();newThings(opt.stay)}}clock=max(clock,new Date(2026,5,1+d,23).getTime());coins.push(state.coins);if(typeof xpNow==='function')xps.push(xpNow());newsDays.push(newsNow);newsNow=[];known.push(state.known.length);cards.push(cardCount())}
 count['cards, of all']=cards.at(-1);count['waiting in the carrier']/=visits;count['share of catches already known, %']*=100/max(1,catches);
 delete count.n;delete count.fk;delete count.retired;for(let k of ['hungry on arrival, %','thirsty on arrival, %','health, average'])count[k]=count[k]/max(1,seen)*(k.endsWith('%')?100:1);send(JSON.stringify({who:opt.who,first,coins,known,cards,xps,news:opt.news?newsDays:[],flow,count}))
}
