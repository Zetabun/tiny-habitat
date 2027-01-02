// Run with node phase680.cjs. Ways to earn, the one-off welcome tip from each visitor, and the hints that lead there.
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
 function home(k,name){let t=newTank(clock),p=makePet({...rollCritter(k),grown:true,seed:1},clock-9*DAY);p.name=name;p.feeds=4;t.pet=p;t.ever=true;t.step=8;routine(t,p);initLife(p);for(let i=0;i<20;i++)t.cells[i]={g:'soil'};t.chores=[];return t}
 function player(n=1){clock=noon;state=blank(clock);state.muted=true;state.coins=96;state.keeper={name:'Robin',man:true};state.slots=n;state.known=['Snail','Frog'];state.temps=2;delete state.menus;state.wild={...wildStock(),trips:3};state.homes={news:[]};for(let i=0;i<n;i++)state.tanks.push(home('Snail',i?'Pip'+i:'Marmaduke1'));game=null;absence=null;practice=null;watching=false;T=5;coinSpot=null;quiet();return state.tanks[0]}
 const row=s=>earnRows().find(a=>a[1].startsWith(s)),open=()=>{quiet();show('earn');draw()};
 // ---- The page fits every screen, says how far bay 2 is, and lists what is ready first.
 {player();open();assert(sees('Bay 2 and a tank  96/170'));for(let s of ['Goals','A perfect home','+115','Coins in the tank','5 left to spot in it today','Play a game','Find a new species','Tidy a tank','All clean for now'])assert(sees(s),s);
 assert(sees('Make it right for')||sees('Once for each tank'));let r=earnRows().map(a=>a[4]);assert.deepEqual(copy(r),[...r].sort((a,b)=>b-a),'Ready ones first');every(layout);
 state.slots=2;assert(sees('You have 96 coins'));every(layout);state.slots=6;state.known=kinds.slice();assert(!row('Find'),'Nothing left to find');every(layout)}
 // ---- Each row goes where it says, and drawing the page never changes the coins.
 {let t=player();shopData().next=0;assert(caller()>=0);let c=state.coins;open();for(let i=0;i<5;i++)draw();assert.equal(state.coins,c);
 assert(sees('First visit, so 8 extra coins'));tap(row('Help')[1]);assert.equal(scene,'room');
 open();tap('Goals');assert.equal(panel,'goals');tap('Go back');assert.equal(panel,'earn');tap('A perfect home');assert.equal(panel,'likes');t.won={likes:1};assert.equal(row('A perfect')[3],'+75');open();tap('A perfect home');assert.equal(panel,'fit');t.won.home=1;assert(!row('A perfect'));delete t.won;
 open();tap('Coins in the tank');assert.equal(scene,'home');assert.equal(panel,'');open();tap('Play a game');assert.equal(panel,'explore');open();tap('Find a new species');assert.equal(panel,'wild');
 t.chores=[{i:3,name:'Scoop'}];assert.equal(row('Tidy')[3],'+3');open();assert(sees('1 yellow marker to clean'));tap('Tidy a tank');assert.equal(tool,'brush');assert.equal(panel,'');t.chores=[];tool='';toast='';open();tap('Tidy a tank');assert.equal(panel,'earn');assert(toast)}
 // ---- What is used up for today waits, greyed, with the reason.
 {let t=player();state.dug={day:dateKey(clock),n:DIGS};shopData().served=6;ledger().plays=PLAYS;state.wild.set={spot:0,trap:0,bait:0,start:clock,due:clock+HR};open();
 for(let [s,w] of [['Coins','You spotted them all today'],['Help','Quiet for now'],['Play','Coins again tomorrow'],['Find','Your trap is out in the wild']]){assert(!row(s)[4],s);assert(sees(w),w)}every(layout);
 state.wild.set.ready=true;assert(row('Find')[4]&&sees(state.wild.set.kind?'Something is in your trap!':'Your trap is ready to check'));state.wild.set=null;
 let day=ledger(),[id,,goal]=openGoals()[0];day.counts[id]=goal;assert(sees('1 reward ready to claim'));day.paid.push(id);assert(sees('Small jobs with rewards'))}
 // ---- In a new game, whatever has not opened yet says what opens it.
 {state=blank(clock);state.muted=true;state.tanks=[home('Snail','Moss')];state.tanks[0].pet.feeds=0;state.tanks[0].step=6;state.known=['Snail'];state.menus=newMenus();T=5;quiet();assert(menuShut('Goals')&&menuShut('Counter'));open();assert(sees(menuShut('Goals')));toast='';tap('Goals');assert.equal(panel,'earn');assert.equal(toast,menuShut('Goals'));tap('Help visitors');assert.equal(panel,'earn');every(layout)}
 // ---- Every way into it.
 {player();state.coins=100;openBay(1);assert(sees('Tap below for ways to earn.'));tap('Need 50 more coins');assert.equal(panel,'earn');dismiss();let g=nextGoal();assert(g.s.includes('Save 170'));g.go();assert.equal(panel,'earn');dismiss();
 state.slots=2;state.coins=8;bayID=1;show('newtank');tap('See ways to earn');assert.equal(panel,'earn');tap('Go back');assert.equal(panel,'newtank');dismiss();
 state.tanks=[];open();every(layout)}
 // ---- Each visitor leaves the welcome tip once, for a wrong answer too, and the price shown is the price paid.
 {let t=player(),s=shopData();for(let round of [0,1])for(let i=0;i<6;i++){clock+=2*HR;s=refreshStreet(clock);if(s.served>=6)clock+=DAY;s=refreshStreet(clock);s.next=0;delete s.since;let id=caller();if(id<0){i--;continue}
  t.pet.fun=t.pet.food=t.pet.drink=90;t.pet.health=100;t.bag.twigs=3;t.soiling=0;let tip=cosyTip(),was=s.regulars[id];assert.equal(extraPay(id),(was?2:WELCOME)+tip);
  let j=jobFor(id,t);if(!j.ok){s.turn++;continue}let c=state.coins;visitCounter();meetCustomer();let price=j.price+extraPay(id)+(j.bonus||0);assert(sees('+'+price+' coins'));serve(id,t,s.turn,j.answer||'');assert.equal(state.coins,c+price);assert.equal(visitResult.meet,!was);
  assert.equal(sees('First visit!  '+WELCOME+' coin welcome tip'),!was);every(layout);dismiss()}
 assert(s.regulars.filter(Boolean).length>=4);assert(valid(copy(state)))}
 console.log('Ways to earn and welcome tips passed')
}
