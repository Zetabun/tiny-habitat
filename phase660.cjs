// Run with node phase660.cjs. Live bait opens after the first guest with a page of its own, and traps that keep working while the game is closed.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const nil=()=>{},g={fillRect:nil,save:nil,restore:nil,drawImage:nil,beginPath:nil,clip:nil,rect:nil},el={getContext:()=>g,style:{},append:nil,replaceChildren:nil,getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),setPointerCapture:nil,setAttribute:nil};
vm.runInNewContext(src+'\n('+run+')()',{console,assert,window:{},innerWidth:320,innerHeight:568,requestAnimationFrame:nil,setTimeout:nil,clearTimeout:nil,document:{querySelector:()=>el,createElement:()=>el},localStorage:{getItem:()=>null,setItem:nil}});
function run(){
 const HR=36e5,noon=new Date(2026,11,26,12).getTime();let clock=noon;Date.now=()=>clock;
 let words=[];const ot=txt;txt=(s,...a)=>{words.push(String(s));return ot(s,...a)};
 const look=()=>{words=[];until=0;state.ribbons=[];if(state.cards)state.cards.news=[];draw();return words.join(' ')},sees=s=>look().includes(s),find=l=>{draw();return hits.findLast(h=>h.label===l)},has=l=>!!find(l);
 const tap=l=>{let h=find(l);assert(h,l+' missing in '+(panel||scene)+': '+hits.map(h=>h.label));h.fn();draw()};
 // The whole of every button can be tapped, and nothing leaves the screen.
 const layout=()=>{look();for(let h of hits)if(h.w<W-4)assert(h.x>=-1&&h.x+h.w<=W+1&&h.y>=-1&&h.y+h.h<=H+1,[panel||scene,h.label,h.x,h.y,h.w,h.h,W,H].join())};
 const every=fn=>{for(let [w,h] of [[320,568],[360,640],[375,667],[390,844],[430,932],[768,1024],[1280,720]]){innerWidth=w;innerHeight=h;resize();fn()}innerWidth=390;innerHeight=844;resize();draw()};
 const quiet=()=>{until=0;state.ribbons=[];lull=0;panel=tool='';zoom=null;if(state.cards)state.cards.news=[]};
 // A player whose first home is done, with everything opened that opens before the first guest.
 function player(kind='Snail',{pace=true}={}){
  clock=noon;state=blank(clock);state.muted=true;state.guide=true;state.coins=900;state.keeper={name:'Robin',man:true};if(pace)state.menus=newMenus();scene='home';game=null;absence=null;watching=false;T=5;quiet();startTank();
  let t=tank(),p=makePet({...rollCritter(kind),grown:true},clock);p.name='Pip';p.feeds=3;t.pet=p;t.ever=true;t.step=8;routine(t,p);initLife(p);entry(p);discover(kind);let w=wildStock();w.traps[0]=true;w.bait[0]=5;w.trips=2;state.awards.push('Settled in');quiet();draw();if(pace){state.menus.news=[];state.menus.fresh=[];state.menus.guest={n:GUESTASKS,at:clock}}quiet();return t}
 const help=()=>{shopData().regulars[2]++;quiet();draw()};

 // ---- Shut everywhere until the first guest has been helped, and each place says so.
 {player();assert.equal(menuShut('Bait'),'Help a visitor first');
 show('wild');assert(!sees('Catch bait')&&sees('Live bait'));tap('Catch bait');assert.equal(panel,'wild');assert.equal(toast,'Help a visitor first');every(()=>{show('wild');layout()});
 show('outfit');tap('Tools');assert.equal(panel,'outfit');assert.equal(toast,'Help a visitor first');every(()=>{show('outfit');layout()});
 spotID=0;openForest();assert(!has('Catch bait'));dismiss();
 changeView('bays');quiet();tap('Bait tank 1');assert.equal(panel,'');assert.equal(toast,'Help a visitor first');
 tab=2;show('book');tap('Catching help');tap('Page 1/2');assert(!has('More about live bait')&&sees('Help a visitor first'));dismiss();
 assert(!state.insects?.gear.some(Boolean),'No tool yet');assert.deepEqual([...baitTip(tank())],[])}

 // ---- The guest leaves a trowel, and the page about bait opens by itself. The other places wait.
 {let t=player(),coins=state.coins;help();assert.equal(panel,'baitnews');assert.equal(state.coins,coins);assert.deepEqual([...state.insects.gear],[true,false,false]);
 assert(sees('Mina left you a trowel')||sees('Mina left'));assert(sees('Pip does not eat bugs'));every(()=>{layout();for(let l of ['Catch my first bug','Later'])assert(has(l))});
 assert(menuShut('Visitors')&&menuShut('My shop')&&menuShut('Garden')&&menuShut('Decor'));
 // Closing the game on this page brings it back, and the trowel is given once.
 let kept=JSON.stringify(state);state=restoreWorld(JSON.parse(kept));quiet();draw();assert.equal(panel,'baitnews');assert(sees('left you a trowel'));assert.deepEqual([...state.insects.gear],[true,false,false]);
 tap('Later');assert.equal(panel,'');quiet();for(let i=0;i<3;i++)draw();assert.notEqual(panel,'baitnews','It is told once');assert(isFresh('Bait'),'The red mark stays until bait is visited');assert(!menuShut('Bait'));
 // Two hours later the shop goes on opening, whether or not bait was visited.
 clock+=2*HR+1;quiet();draw();assert.equal(panel,'menunews');assert.deepEqual([...state.menus.news],['Visitors']);dismiss()}

 // ---- From the page to a tank of worms, by tapping only what is on the screen.
 {player();help();tap('Catch my first bug');assert.equal(panel,'hunt');assert(!isFresh('Bait'));assert(has('Bait tanks'));
 const grab=()=>{for(let i=0;i<40&&!has('Catch Young worm');i++)clock+=500;tap('Catch Young worm')};
 grab();assert(sees('One more, and you can start a tank.'));layout();grab();assert(sees('That is enough to start a tank!'));every(layout);
 tap('Start a bait tank');assert.equal(panel,'bed');for(let l of ['Add Soil','Add Leaf litter','Water bait tank','Add two youngsters'])tap(l);assert.equal(insectary().beds[0].ages.length,2);
 openHunt(0);assert(has('Bait tanks')&&!sees('start a tank'),'After that the hunt is back to normal');dismiss();
 // The next place comes a minute after the page was read, not on top of the catch.
 clock+=61000;let l=lull;quiet();lull=l;draw();assert.equal(panel,'xpnews','XP is a minute after bait');dismiss();clock+=61000;l=lull;quiet();lull=l;draw();assert.equal(panel,'menunews');assert.deepEqual([...state.menus.news],['Visitors']);dismiss()}

 // ---- The page names somebody who would love a bug, and a hint leads there.
 {let t=player('Frog');help();assert(sees('Pip would love one!'));tap('Later');let tip=baitTip(t);assert.equal(tip.length,1);assert.equal(tip[0][0],'Pip loves live worms. Tap here to catch some.');tip[0][1]();assert.equal(panel,'hunt');dismiss();
 insectary().jar[1]=1;assert.equal(baitTip(t).length,0,'Only for somebody new to it')}
 for(let k of kinds){let t=player(k);help();if(panel!=='baitnews')continue;let eats=baitKinds.some(b=>b.eats.includes(k));assert.equal(sees('would love one!'),eats,k);assert.equal(sees('does not eat bugs'),!eats,k);assert(baitTip(t).length===+eats)}

 // ---- Other ways in: three species without a guest, and players who already own a tool.
 {player();let more=kinds.filter(k=>k!=='Snail');discover(more[0]);assert(menuShut('Bait'));discover(more[1]);delete state.menus.guest;quiet();draw();assert(!menuShut('Bait'));assert.equal(panel,'firstguest','A waiting visitor comes first');tap('Later');quiet();draw();assert.equal(panel,'baitnews');assert(sees('I found my old trowel'));dismiss()}
 {player();insectary().gear[2]=true;quiet();draw();assert(!menuShut('Bait'));assert.equal(panel,'baitnews');assert(!sees('trowel')&&sees('Live bugs make a full meal'));assert.deepEqual([...insectary().gear],[false,false,true],'No second tool');tap('Catch my first bug');assert.equal(baitIndex,2);dismiss()}
 // Saves without paced menus have everything open and never see the page by surprise.
 {player('Snail',{pace:false});assert.equal(menuShut('Bait'),'');help();assert.notEqual(panel,'baitnews');show('wild');assert(sees('Catch bait'));tab=2;show('book');tap('Catching help');tap('Page 1/2');tap('More about live bait');assert.equal(panel,'baitnews');every(layout);assert(has('Catch bait')&&has('Done'));tap('Go back');assert.equal(panel,'helpbook');tap('Chapters');assert.equal(panel,'book');dismiss()}
 console.log('Live bait waits for the first guest: passed');

 // ---- The game says that traps keep working while it is closed, where a player waits for one.
 {player();spotID=trapID=lureID=0;assert(setTrap(0,0,0,clock));show('forest');assert(sees('working while the game is closed.'));every(layout);
 player();state.wild.trips=0;state.wild.set=null;state.wild.carrier=[];assert(!settledIn());assert(firstHour(tank())[0].includes('keep working while the game is closed'));show('next');assert(sees('while the game')&&!sees('three hours'));tank().pet.name='Marmaduke123';assert(wrap(tank().pet.name+' is home! The next catch takes longer, but traps work while the game is closed.',158).length<4,'Room above the goal');every(layout);
 // And it is true: a trap set before the game was closed is ready afterwards.
 player();assert(setTrap(0,0,0,clock,()=>0));let kept=JSON.parse(JSON.stringify(state));clock+=4*HR;state=restoreWorld(kept);resumeWorld();checkTrap(clock);assert(state.wild.set.ready||state.wild.carrier?.length)}
 console.log('Phase 66 passed')
}
