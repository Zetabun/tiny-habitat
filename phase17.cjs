// Run with node phase17.cjs. The Moonlit collection: odds, statues, rewards, album and telescope, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){introDue=()=>'';
 const copy=o=>JSON.parse(JSON.stringify(o)),noon=new Date(2026,11,26,12).getTime();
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
 const sizes=[[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]],night=noon+11*HR;
 const find=k=>{(state.log??={})[k]??={first:clock,traits:[],seen:[],stages:[],pics:[],relics:[],awards:[],colours:[0],coat:0};state.log[k].moonlit=true;if(!state.known.includes(k))state.known.push(k)},found=n=>{fresh();state.known=kinds.slice();kinds.slice(0,n).forEach(find);tick();moonBook().news=[]};
 const pct=()=>Math.round(moonChance()*100);
 // ---- One in fifty for twenty catches, then a point more each time, then back to the start.
 {fresh();for(let [miss,n] of [[0,2],[1,2],[19,2],[20,3],[21,4],[30,13],[69,52],[117,100],[400,100]]){moonBook().miss=miss;assert.equal(pct(),n,miss+' misses');assert(moonChance()<=1)}
 moonBook().miss=0;let w=wildStock();w.trips=3;w.bait=[99,99,99];w.traps=[true,true,true];
 // Roll against the chance itself, so nothing here depends on luck.
 for(let miss of [0,19,20,45]){moonBook().miss=miss;let c=moonChance();Math.random=()=>c-.0001;assert(rollCritter('Frog',moonChance()).moonlit);Math.random=()=>c+.0001;assert(!rollCritter('Frog',moonChance()).moonlit);Math.random=dice}
 moonBook().miss=0;let p=0;for(let shiny of [false,false,true,false]){state.wild.carrier=[];let kind='Snail';state.wild.set=null;setTrap(0,0,0);let z=state.wild.set;assert(z,'Trap is set');z.kind=kind;z.critter={...rollCritter(kind),breed:0,moonlit:shiny};clock+=3*DAY;tick();spotID=0;collectTrap();assert.equal(carried().length,1,'Caught');p=shiny?0:p+1;assert.equal(state.moon.miss,p,'Misses after '+shiny);ok()}
 assert.deepEqual(copy(state.moon.got),['Snail']);
 // An empty trap is not a catch, so it does not count.
 state.wild.carrier=[];state.wild.set=null;setTrap(0,0,0);state.wild.set.kind=null;delete state.wild.set.critter;clock+=3*DAY;tick();let m=state.moon.miss;collectTrap();assert.equal(state.moon.miss,m)
 }
 console.log('Rising odds, resets and catches passed');
 // ---- Every new species pays once, however it was found.
 {fresh();let c=state.coins;tick();c=state.coins;find('Frog');moonRewards();assert.equal(state.coins,c+100);assert.deepEqual(copy(state.moon.news),['Frog','moonvine']);assert(fitted('moonvine'));for(let i=0;i<5;i++)moonRewards();assert.equal(state.coins,c+100,'Paid once');
 state=restoreWorld(copy(state));moonRewards();assert.equal(state.coins,c+100,'Not again after a reload');assert.deepEqual(copy(state.moon.got),['Frog']);ok();
 let tiers={3:'moonpool',16:'goldmoon'};kinds.forEach(k=>{let had=moonCount();find(k);moonRewards();let n=moonCount();if(n===had)return;assert.equal(fitted('moonpool'),n>=3);assert.equal(fitted('goldmoon'),n>=16);assert.equal(moonOpen('nightsky'),n>=6);assert.equal(pieceOwned('telescope'),n>=10?1:0);ok()});assert.equal(state.coins,c+100*kinds.length);
 // A stored decoration stays stored.
 design().placed=design().placed.filter(k=>k!=='moonpool');tick();moonRewards();assert(!fitted('moonpool'));ok()}
 {let t=resident('Frog',{moonlit:true});let c=state.coins;moonRewards();assert.equal(state.coins,c+100,'A Moonlit resident counts');
 let baby=makePet({...rollCritter('Snail'),breed:0,moonlit:true},clock);entry(baby);moonRewards();assert.equal(moonCount(),2,'So does a baby');
 let c2=state.coins;beginPractice();find('Newt');moonRewards();tick();assert.equal(moonCount(),0,'Practice earns nothing');endPractice();assert.equal(moonCount(),2);assert.equal(state.coins,c2)}
 // ---- Saves from before the collection.
 {fresh();['Frog','Newt','Toad'].forEach(find);state.wild.tally={Frog:30};delete state.moon;tank().ever=true;assert(valid(copy(state)));let c=state.coins;state=restoreWorld(copy(state));tick();assert.equal(state.coins,c+300);assert.equal(state.moon.miss,0);assert(fitted('moonvine')&&fitted('moonpool'));ok();
 tank().ever=false;until=0;draw();assert.notEqual(panel,'moongift','A first home comes before the celebration');tank().ever=true;let shown=[];for(let i=0;i<12&&(state.moon.news.length||state.ribbons?.length);i++){until=0;draw();if(panel==='moongift'){shown.push(state.moon.news[0]);layout();tap('Lovely!')}else if(panel)dismiss()}assert.deepEqual(shown,['Frog','moonvine','Newt','Toad','moonpool'],'Each is shown once');assert.equal(state.moon.news.length,0);
 fresh();state.wild.tally={Frog:25,Snail:8};delete state.moon;state=restoreWorld(copy(state));assert.equal(state.moon.miss,33,'Earlier catches count');fresh();state.wild.tally={Frog:500};delete state.moon;state=restoreWorld(copy(state));assert.equal(state.moon.miss,40,'Up to forty of them')}
 {found(10);let s=copy(state);for(let f of [m=>m.miss=-1,m=>m.miss=1.5,m=>m.miss='3',m=>delete m.miss,m=>delete m.got,m=>m.got='Frog',m=>m.got.push('Dragon'),m=>m.got.push(m.got[0]),m=>m.news=null,m=>m.news=['constructor'],m=>m.got={}]){let q=copy(s);f(q.moon);assert.equal(valid(q),false,String(f))}for(let v of ['x',3,true]){let q=copy(s);q.moon=v;assert.equal(valid(q),false)}}
 console.log('Payments, milestones, practice and older or damaged saves passed');
 // ---- Statues and the telescope on the shop floor.
 {found(10);state.xp=starXP(18);openAlbum();tap('Moonlit Frog');assert(sees('Statue in storage'));let hearts;tap('Place');assert.equal(scene,'floor');assert(arranging&&roomNow().items[arranging.pick].k==='statue Frog');ok();arranging=null;
 let base=cosyScore();for(let k of state.moon.got.slice(0,6)){let k2=statueOf(k);if(inStore(k2)){placePiece(k2);arranging=null}}placePiece('telescope');arranging=null;assert.equal(cosyScore(),base,'Statues add no hearts');ok();layout();
 let n=roomNow().items.length;assert(!placePiece('statue Frog'),'Only one of each');assert(!placePiece('statue Gecko'),'Not one you have not earned');assert.equal(roomNow().items.length,n);
 startArranging();arranging.pick=roomNow().items.findIndex(a=>a.k==='statue Frog');turnPiece();ok();storePiece();assert.equal(inStore('statue Frog'),1);ok();undoRoom();assert.equal(inStore('statue Frog'),0);ok();arranging=null;
 for(furnishTab=0;furnishTab<5;furnishTab++){furnishPick=keys(shopPieces).find(k=>shopPieces[k][5]===furnishTab);let s=(show('furnish'),look());assert(!s.includes('statue')&&!s.includes('Telescope'),'Not for sale')}tap('Moonlit album');assert.equal(panel,'moonalbum');tap('Back');assert.equal(panel,'furnish');dismiss();
 usePiece(roomNow().items.find(a=>a.k==='statue Frog'));assert(toast.includes('Moonlit frog'));usePiece(roomNow().items.find(a=>a.k==='telescope'));assert.equal(panel,'sky');layout();
 let q=copy(state);q.moon.got=q.moon.got.filter(k=>k!=='Frog');assert(!valid(q),'A statue on show must be earned');q=copy(state);q.interior.rooms[0].items.push({...q.interior.rooms[0].items.find(a=>a.k==='telescope'),x:0,y:9});assert(!valid(q));
 dismiss();state.interior.rooms[0].items=state.interior.rooms[0].items.filter(a=>a.k!=='telescope');openAlbum('','telescope');tap('Place');assert(roomNow().items.some(a=>a.k==='telescope'));arranging=null;openAlbum('','telescope');tap('See it');assert.equal(scene,'floor');assert.equal(panel,'')}
 // Night sky walls and floor wait for six species.
 {found(5);state.coins=9999;let c=state.coins;assert(!takeLook(1,6,roomNow()));assert.equal(panel,'moonalbum');assert.equal(state.coins,c);assert(!ownsLook(1,6)&&!ownsLook(2,6));found(6);state.xp=starXP(0);c=state.coins;assert(ownsLook(1,6)&&ownsLook(2,6));assert(takeLook(1,6,roomNow()));assert.equal(state.coins,c,'It is never sold');
 openAlbum('','nightsky');tap('Use it');assert.equal(roomNow().paper,6);assert.equal(roomNow().floor,6);ok();dismiss();draw();assert.equal(wallpapers.length,7);assert.equal(floorings.length,7);assert.equal(paperRank.length,7);assert.equal(floorRank.length,7)}
 console.log('Statues, telescope and night sky rooms passed');
 // ---- The pages say what is true.
 {found(2);moonBook().miss=33;openMoon('odds');assert(sees('Now 16%'),look());assert(sees('You have found 2 of '+kinds.length));tap('Moonlit album');assert(sees('2 of '+kinds.length+' found')&&sees('Next catch  16%')&&sees('1 more for the Moon pool'));tap('What Moonlit means');assert.equal(panel,'moonlit');tap('Moonlit album');tap('Back');assert.equal(panel,'moonlit');tap('Back');assert.equal(panel,'odds');assert(sees('up to 16%'));moonBook().miss=0;assert(sees('1 catch in 50 is Moonlit'));
 tab=0;show('book');tap('Moonlit album');tap('Back');assert.equal(panel,'book');openCounterShop('moonpool');assert(sees('3 Moonlit species'));tap('Find');draw();ok();
 openAlbum('decor','goldmoon');assert(sees('14 more'));tap('Back');assert.equal(panel,'decor');found(kinds.length);openAlbum();assert(sees('You found them all!'));tap('Moon pool');tap('See it');assert.equal(panel,'');assert.equal(scene,'home');openAlbum('','moonvine');tap('Moonflowers');assert(sees('Up in every tank already!'));design().placed=[];tap('Put up');assert(fitted('moonvine'));assert(T<bloomUntil);assert.equal(toast,'They open like this after dark');openAlbum('','goldmoon');tap('Golden moon');tap('Put up');assert(fitted('goldmoon'));assert.equal(scene,'room');found(1);state.menus={open:[],fresh:[],news:[],at:clock};panel='';openAlbum('','Woodlouse');draw();tap('Place');assert.equal(panel,'moonalbum');assert(toast.length>8);delete state.menus;ok()}
 // The real moon: new on 6 January 2000, full on 21 January 2000 and on 29 July 2026.
 {let q=(...a)=>moonAge(Date.UTC(...a));assert(q(2000,0,6,18,14)<.001);for(let a of [[2000,0,21,5],[2026,6,29,15],[2024,8,18,3]])assert(Math.abs(q(...a)-.5)<.03,'Full '+q(...a));assert(q(1999,5,1)>=0&&q(1999,5,1)<1)
 for(let k of kinds){let m=starMap(k);assert(m.length>=6&&m.length<=11,k+' has '+m.length+' stars')}}
 console.log('Album, links, chance and the real moon passed');
 // ---- Everything fits at every size, day and night.
 for(let [w,h] of sizes)for(let at of [noon,night]){innerWidth=w;innerHeight=h;resize();
 for(let n of [0,1,5,14,16]){found(n);clock=at;let q=['Frog','Field mouse','Sand lizard',...moonTiers.map(a=>a[1])];for(let k of q){openAlbum('',k);layout();if(state.moon.got.includes(k)||moonTiers.some(a=>a[1]===k)){state.moon.news=[k];show('moongift');giftAt=T-1;layout();state.moon.news=[]}}
 moonBook().miss=200;for(let p of ['moonlit','odds','book','decor'])for(counterPage=0;counterPage<2;counterPage++){tab=0;show(p);layout()}counterPage=0;for(skyPick=0;skyPick<Math.max(1,n);skyPick++){show('sky');layout()}dismiss()}
 let t=resident('Frog',{moonlit:true});state.known=kinds.slice();kinds.forEach(find);clock=at;tick();state.moon.news=[];state.ribbons=[];build(t,'soil',18,19);build(t,'pond',30);for(let i=0;i<6;i++)build(t,'water',30);build(t,'dish',34);build(t,'water',34);layout();scene='bays';layout();scene='room';layout();
 state.xp=starXP(18);state.decor.placed=keys(decor).filter(k=>state.decor.owned.includes(k));openFloor();dismiss();roomNow().paper=roomNow().floor=6;for(let k of keys(moonPieces))if(placePiece(k)){arranging=null}layout();startArranging();for(arranging.pick=0;arranging.pick<roomNow().items.length;arranging.pick++)layout();arranging=null;ok()}
 innerWidth=390;innerHeight=844;resize();
 console.log('Seven sizes by day and night passed')
}
