// Run with node phase181.cjs. Menus that open one at a time in a new game, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
 // Closing a page about new places leaves a minute before the next one.
 const got=()=>{tap('Got it');clock+=61000};
introDue=()=>''; // Moonlit catches have their own buttons. phase243.cjs covers a Moonlit first catch.
 moonChance=()=>0;
 const copy=o=>JSON.parse(JSON.stringify(o)),noon=new Date(2026,11,27,12).getTime();
 let clock=noon,words=[],inside=false;Date.now=()=>clock;
 const open=modalBox,paint=draw,print=txt;
 modalBox=(...a)=>{inside=true;return open(...a)};draw=()=>{inside=false;paint();inside=false};
 txt=(s,x,...rest)=>{words.push(String(s));let w=tw(String(s))*(rest[3]||1),l=rest[2]==='left'?x:rest[2]==='right'?x-w:x-w/2;if(inside)assert(l>=X-92&&l+w<=X+92,panel+' text too wide: '+s);return print(s,x,...rest)};
 const sizes=[[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]];
 function look(){words=[];draw();return words.join(' ')}
 const has=l=>{draw();return hits.some(h=>h.label===l)};
 function tap(label){draw();let b=hits.filter(h=>h.label===label).at(-1);assert(b,label+' missing in '+panel+': '+hits.map(h=>h.label));b.fn();draw()}
 function layout(){draw();for(let b of hits)assert(b.x>=0&&b.y>=0&&b.x+b.w<=W&&b.y+b.h<=H,[innerWidth,innerHeight,scene,panel,b.label].join(' '))}
 function everywhere(){for(let [w,h] of sizes){innerWidth=w;innerHeight=h;resize();layout()}innerWidth=390;innerHeight=844;resize()}
 const ok=()=>assert(valid(copy(state)),'state is valid');
 const quiet=()=>{toast='';until=0;zoom=null;state.ribbons=[];if(state.moon)state.moon.news=[]};
 // Looks in once with nothing open, so a waiting card appears. A card waits for any message on screen to fade.
 const rest=()=>{for(let i=0;i<4&&(!i||!panel&&until>clock);i++){state.rankUp=null;panel=tool='';quiet();draw()}return panel==='menunews'?[...state.menus.news.slice(0,NEWS)]:[]};
 const bar=()=>{draw();return hits.filter(h=>h.y===H-43)},tiles=()=>menuGroups().flatMap(g=>g[1]),all=()=>[...tiles().flatMap(a=>tileKeys(a[0])),'Guide','Routine','Decor'];
 const shut=()=>[...barMenus,...all()].filter(k=>menuShut(k)).sort();
 // ---- A brand new game: one thing to do, and no way into the shelf or anything else.
 const names=[...barMenus,...all()];
 assert.deepEqual([...names].sort(),Object.keys(menuInfo).sort(),'Every button has a rule');
 function begin(){clock=noon;reset(blank(noon));state.keeper={name:'Mabel',man:false};state.muted=true;spotID=trapID=lureID=carryID=tab=0;T=5;quiet();draw()}
 begin();assert(state.menus);ok();
 assert.deepEqual([...hits.map(h=>h.label)],['Sound off','Settings','Find a critter']);everywhere();
 tap('Find a critter');tap('Woodland floor');assert.equal(panel,'wild');for(let l of ['Supplies','Catch bait','Carrier'])assert(!has(l),l+' waits');everywhere();
 tap('Wildlife supplies');assert.equal(panel,'wild');tap('Nature reserve');assert.equal(panel,'wild');assert(look().includes('Locked'));tap('Leaf litter');
 tap('Set a trap here');assert.equal(panel,'forest');assert(!has('Buy')&&!has('Catch bait')&&has('Back to map'));everywhere();clock+=10000;checkTrap(clock);tap('Open the trap');revealAt=T-9;draw();assert(!has('Back to map'));tap('Set up its home');tap('Buy barrel');assert.equal(panel,'basics');tap('Start building');quiet();
 // ---- The bar is all there, with only Shop open, and every closed button says why.
 const reasons=o=>{for(let [k,why] of Object.entries(o)){panel='';quiet();bar().find(h=>h.label===k).fn();assert.equal(toast,why,k);assert.equal(panel,'',k);assert.equal(scene,'home')}};
 const reasons2=o=>{for(let [k,why] of Object.entries(o)){changeView('home');panel='';quiet();bar().find(h=>h.label===k).fn();assert.equal(toast,why,k);assert.equal(panel,'',k)}};
 {panel='';assert.deepEqual([...bar().map(h=>h.label)],['Buy','Care','Shop','Map','Book','Bays','More']);assert.deepEqual([...state.menus.open],['Shop']);everywhere();
 reasons({Care:'Move your critter in first',Map:'Care for your first critter first',Book:'Care for your first critter first',Bays:'Feed your critter and tidy up first',More:'Care for your first critter first'});
 assert(!has('Watch')&&!has('Explore'));bar()[0].fn();assert.equal(panel,'shop');assert(!has('Wildlife supplies')&&!has('Helpers'));everywhere();dismiss();assert.deepEqual([...rest()],[])}
 // ---- Its first home, by following the hints.
 {let t=tank(),c=carriedOne();for(let n=0;n<40&&!eggFits(t,c.kind);n++){let k,[,go]=homeStep(t,stats(t),c,a=>()=>{k=a});go();assert(k,'A hint names a supply');assert(left(t,k)||buy(t,k),k);let i=[27,28,35,36,26,34,20,19,18,21,...t.cells.keys()].find(i=>!canPlace(t,k,i));assert(place(t,k,i,clock),k)}
 assert(settle(t,c));t.pet.name='Pip';panel='';quiet();draw();assert.equal(menuShut('Care'),'');assert(menuShut('Bays'));
 bar()[1].fn();assert.equal(panel,'care');everywhere();for(let [k,l,why] of [['Bait','Live bait','Help a visitor first'],['Helpers','Helpers','Find 3 species first']]){assert(!has(l),l+' stays out of the way');assert.equal(menuShut(k),why)}
 dismiss();care(t,'food');assert.equal(t.step,6);draw();assert(menuShut('Bays'));clean(t,0);assert.equal(t.step,7);panel=tool='';quiet();draw();assert.equal(menuShut('Bays'),'');
 assert.equal(menuShut('Map'),'Tap Bays first');assert.equal(state.menus.news.length,0,'No cards during the first home');assert.equal(state.menus.fresh.length,0,'No New marks beside the pointer');ok()}
 // ---- One step at a time: the map, then the book once a second trap is out. An adult first catch adds nothing.
 {tank().pet.good=40*DAY;tank().pet.grown=true;assert.equal(menuShut('Reserve'),'Find 2 species first');
 bar().find(h=>h.label==='Bays').fn();draw();assert.equal(panel,'next');dismiss();assert.deepEqual([...rest()],['Map']);let s=look();assert(s.includes('A new place to visit!'));everywhere();ok();
 let saved=copy(state);assert(valid(saved));tap('Got it');assert.equal(state.menus.news.length,0);assert.deepEqual([...rest()],[],'A card is shown once');
 state=restoreWorld(saved);assert.deepEqual([...rest()],['Map'],'A card survives closing the app');tap('Open Map');assert.equal(panel,'wild');assert(!isFresh('Map'));assert.deepEqual([...rest()],[]);
 reasons2({Book:'Set another trap first',More:'Set another trap first'});assert(!has('Watch')&&!has('Explore'));
 wildStock().bait[0]=max(1,wildStock().bait[0]);assert(setTrap(0,0,0,clock,()=>.9999));assert(state.wild.set.short&&!met(state.wild.set.kind),'The second trap is quick and brings someone new');assert.deepEqual([...rest()],['Book']);tap('Got it');reasons2({More:'Play with your critter first'});
 changeView('home');panel='';quiet();for(let [l,p] of [['Book','book']]){bar().find(h=>h.label===l).fn();draw();assert.equal(panel,p);assert(!isFresh(l));dismiss()}
 assert(has('Watch')&&has('Explore'));
 assert.deepEqual([...shut()],['Bait','Cards','Carrier','Counter','Decor','Eggs','Events','Finds','Floor','Friends','Garden','Goals','Graphs','Guests','Guide','Helpers','Kinds','Moonlit','More','My shop','Photos','Reserve','Routine','Sets','Status','Surveys','Today','Visitors'])}
 // ---- Every closed tile keeps its place and says how to open it.
 {for(let [k] of tiles()){let why=hubs[k]?hubShut(k):menuShut(k);if(!why)continue;assert(tw(why)+14<=W,why);openMenu();quiet();draw();assert(!has(menuName(k)),k+' waits out of sight')}everywhere();dismiss();
 show('explore');quiet();for(let l of ['Counter','Carrier']){tap(l);assert.equal(panel,'explore');assert.equal(toast,menuShut(l))}everywhere();
 show('goals');tap('Counter');assert.equal(panel,'goals');everywhere();changeView('bays');panel='';quiet();assert(!has('Counter')&&!has('Go to your shop'));tap('Visitors');assert.equal(toast,'Play with your critter first');everywhere();for(let [l,why] of [['Bait tank 1','Help a visitor first'],['Shop rank','Help a visitor first']]){quiet();tap(l);assert.equal(toast,why);assert.equal(panel,'')}changeView('home')}
 // ---- Visitors after a game, the shop after a visit, the floor after three.
 {let t=tank();panel=tool='';quiet();T=10;t.chores=[];t.pet.food=t.pet.drink=t.pet.fun=90;assert(guide(t,stats(t)).startsWith('Time to play!'),guide(t,stats(t)));guideStep(t,stats(t))[1]();assert.equal(panel,'explore');dismiss();
 startGame('sport');winGame(game);leaveGame();quiet();draw();assert.equal(panel,'firstguest','The first visitor has a page of their own');assert(look().includes('Your first visitor!'));everywhere();tap('Meet Poppy');assert.equal(scene,'room');assert.equal(panel,'visitor');dismiss();assert(!isFresh('Counter'));
 quiet();tap('Shop floor');assert.equal(scene,'room');assert.equal(toast,'Help 3 visitors first');tap('Decor');assert.equal(panel,'');everywhere();
 changeView('home');dismiss();quiet();T=10;t.pet.food=t.pet.drink=t.pet.fun=90;t.chores=[];
 if(caller()>=0){let g=guideStep(t,stats(t));assert(g[0].startsWith('Someone is waiting'),g[0]);g[1]();assert.equal(scene,'room');changeView('home')}
 shopData().regulars[0]++;assert.deepEqual([...rest()],[]);assert.equal(panel,'baitnews','Live bait comes first, with its own page');everywhere();assert.equal(menuShut('Visitors'),'Take a look at Bait first');tap('Catch my first bug');assert.equal(panel,'hunt');dismiss();assert.deepEqual([...rest()],[],'The next place waits a minute');clock+=61000;assert.deepEqual([...rest()],[]);assert.equal(panel,'xpnews','Then XP');everywhere();tap('Lovely!');assert.deepEqual([...rest()],[],'And another minute');clock+=61000;assert.deepEqual([...rest()],['Visitors']);everywhere();assert.equal(menuShut('My shop'),'Take a look at Visitors first');assert(tw(menuShut('My shop'))+14<=W);tap('Open Visitors');assert.equal(panel,'regulars');dismiss();clock+=61000;assert.deepEqual([...rest()],['My shop'],'The next opens once the last is visited');got();
 state.menus.at=clock-PACE+1000;assert.deepEqual([...rest()],[]);state.menus.at=clock-PACE;assert.deepEqual([...rest()],['Decor'],'Or after two hours');got();menuSeen('Decor');state.menus.at=clock-PACE;assert.deepEqual([...rest()],[],'The garden waits for a second bay');state.slots=2;assert.deepEqual([...rest()],['Garden']);menuSeen('Garden');state.slots=1;ok();state.menus.at=clock+DAY;assert.equal(waitFor(),'','A clock put back never holds a place shut');dismiss();draw();if(panel==='menunews')dismiss();menuSeen('Decor');menuSeen('My shop');assert(menuShut('Floor'));
 T=10;shopData().next=0;assert(guide(t,stats(t)).startsWith('Help 2 more visitors'));shopData().regulars[1]++;assert(guide(t,stats(t)).startsWith('Help 1 more visitor '));
 shopData().regulars[2]++;clock+=61000;assert.deepEqual([...rest()],[],'Two new places today is enough before the Today board');assert.equal(menuShut('Floor'),'Opens another day');state.menus.day='';assert.deepEqual([...rest()],['Floor']);tap('Open Shop');assert.equal(scene,'floor');dismiss();changeView('home')}
 // ---- Critters open the rest, and never more than three on a card.
 // How many come in a day is tested above, so each of these is a new day.
 const fresh=()=>{state.menus.day='';return rest()};
 {clock+=61000;let t=tank();t.pet.good=0;t.pet.grown=false;let more=kinds.filter(k=>!state.known.includes(k));discover(more[0]);assert.deepEqual([...fresh()],['Carrier']);got();discover(more[1]);assert.deepEqual([...fresh()],['Helpers']);got();
 for(let k in menuInfo)if(['Counter','Carrier','Helpers'].includes(k)){state.menus.open=state.menus.open.filter(a=>a!==k)}
 menuSeen('Helpers');menuSeen('Bait');state.menus.day='';state.incubator=newIncubator(clock);assert.equal(fresh().length,NEWS);everywhere();got();assert.deepEqual([...fresh()],['Eggs'],'The fourth waits for the next card');got();menuSeen('Helpers');assert.deepEqual([...fresh()],[]);
 state.menus.open=state.menus.open.filter(a=>a!=='Reserve');t.pet.good=0;t.pet.grown=false;assert(!adultHere());assert.equal(menuShut('Reserve'),'Raise a critter to adult first');t.pet.good=40*DAY;t.pet.grown=true;assert(adultHere(),'An adult lives here');assert.deepEqual([...fresh()],['Reserve']);got();menuSeen('Reserve');
 state.reserve??=newReserve(clock);assert(fresh().includes('Graphs'));got();menuSeen('Graphs');(state.friends??=[]).push({kind:'Snail',name:'Moss',at:clock});draw();assert.equal(menuShut('Friends'),'');assert.deepEqual([...shut()],['Events','Finds','Guests','Kinds','Photos','Sets','Surveys','Today']);state.intro={snaps:clock-9*DAY,fair:clock-9*DAY};draw();assert.equal(menuShut('Photos'),'');assert.equal(menuShut('Kinds'),'Find 4 species first');state.known=['Snail','Newt','Toad','Gecko'];draw();assert.equal(menuShut('Kinds'),'Keep catching critters first');(state.intro??={}).xp=clock;assert.deepEqual([...fresh()],['Friends']);got();menuSeen('Friends');discover('Frog');assert.deepEqual([...fresh()],['Kinds']);assert(look().includes('A new place to visit!'));got();menuSeen('Kinds');state.finds=[0];draw();assert.deepEqual([...shut()],['Guests','Sets','Surveys','Today']);state.intro.pals=state.intro.sets=state.intro.survey=state.intro.today=clock-9*DAY;draw();assert.deepEqual([...shut()],[]);state.friends=[];ok();
 // Nothing closes again.
 state.incubator=undefined;state.known=state.known.slice(0,1);draw();assert.deepEqual([...shut()],[])}
 // ---- A hint or a link that leads somewhere opens it.
 {begin();startTank();let t=tank();t.step=8;t.ever=true;draw();assert(menuShut('Helpers'));show('helpers');draw();assert.equal(menuShut('Helpers'),'');assert(!isFresh('Helpers'));dismiss()}
 // ---- Letting the first critter go never leaves a player stuck.
 {begin();startTank();buyFirstBarrel();discover('Woodlouse');draw();assert.equal(menuShut('Map'),'');assert(!shut().includes('Shop'));let g=guideStep(tank(),stats(tank()));g[1]();assert.equal(panel,'wild')}
 // ---- Shops that had already started keep every button, with no cards. So does practice.
 {let old=blank(noon);old.tanks=[newTank(noon)];old.known=['Snail'];reset(old);assert.equal(state.menus,undefined);assert.deepEqual([...shut()],[]);assert.deepEqual([...rest()],[]);ok();
 begin();beginPractice();assert.deepEqual([...shut()],[]);changeView('bays');assert.equal(scene,'bays');endPractice();assert(state.menus);assert(shut().length>10)}
 // ---- Only known names are accepted from a save.
 {begin();for(let bad of [{open:['Nope'],fresh:[],news:[]},{open:['toString'],fresh:[],news:[]},{open:[],fresh:[]},{open:[1],fresh:[],news:[]},[]]){let s=copy(state);s.menus=bad;assert(!valid(s),JSON.stringify(bad))}ok()}
 console.log('Phase 18.1 menus open step by step: passed')
}
