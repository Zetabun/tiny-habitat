// Run with node phase681.cjs. The page for the first visitor, its reminders and marks, and coins in Watch mode.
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
 const counterOpen=()=>{state.menus={open:keys(menuInfo),fresh:[],news:['Counter']};shopData().regulars.fill(0);shopData().next=0;shopData().turn=0;lull=0},calmly=()=>{until=0;state.ribbons=[];if(state.cards)state.cards.news=[];if(state.homes)state.homes.news=[];lull=0;absence=null;draw()};
 // ---- It opens by itself once somebody is at the counter, instead of the plain row, and leads straight to them.
 {player();counterOpen();assert(guestDue());calmly();assert.equal(panel,'firstguest');assert(sees('Your first visitor!')&&sees('Poppy')&&sees('Is at your counter now.'));assert(!state.menus.news.includes('Counter'));every(layout);assert(!hasBack());
 let pay=jobFor(0,tank()).price+extraPay(0);assert(sees('for about '+pay)||look().includes(pay+' coins'));let c=state.coins;for(let i=0;i<5;i++)draw();assert.equal(state.coins,c);assert.equal(state.menus.guest.n,1);assert(valid(copy(state)));
 tap('Meet Poppy');assert.equal(scene,'room');assert.equal(panel,'visitor');assert(sees('Poppy'));let t=tank();serve(0,t,shopData().turn,jobFor(0,t).answer);assert.equal(helped(),1);dismiss();changeView('home');dismiss();zoom=null;clock+=3*DAY;tick(clock);shopData().next=0;assert(!guestDue(),'Never again once somebody is helped');calmly();assert.notEqual(panel,'firstguest')}
 // ---- Later: it waits eight hours, comes three times in all, and the marks show the way meanwhile.
 {player();counterOpen();calmly();tap('Later');assert.equal(panel,'');assert(calm()===false);assert(!guestDue());assert(navCalls().has('Counter'));clock+=GUESTWAIT-1000;assert(!guestDue());
 for(let n=2;n<=GUESTASKS;n++){clock+=GUESTWAIT;quiet();shopData().next=0;assert(guestDue(),'Time '+n);calmly();assert.equal(panel,'firstguest');assert(sees('Still waiting for you!'));assert.equal(state.menus.guest.n,n);every(layout);dismiss()}
 clock+=9*DAY;shopData().next=0;assert(!guestDue(),'Three times at most')}
 // ---- Never in practice, at the counter, with nobody there, before the counter opens, or in an older shop.
 {player();counterOpen();assert(guestDue());practice={};assert(!guestDue());practice=null;scene='room';assert(!guestDue());scene='home';shopData().next=clock+9e5;assert(!guestDue());calmly();assert.equal(panel,'menunews','The plain row still works');dismiss();shopData().next=0;state.menus.open=state.menus.open.filter(k=>k!=='Counter');state.menus.news=[];assert(!guestDue());delete state.menus;assert(!guestDue());assert(valid(copy(state)))}
 // ---- Visitors queue: up to four wait, each comes in after an uneven few minutes, and a new one sets off every five hours. No page shows a clock.
 {let t=player(),s=shopData();assert(valid(copy(state)));s.regulars[0]=VISITS;s.next=0;let gaps=[],help=()=>{let id=caller(),j=jobFor(id,t);assert(id>=0);if(!j.ok){s.turn++;return help()}visitResult=null;serve(id,t,s.turn,j.answer);gaps.push(s.next-clock);visitResult=null;assert.equal(caller(),-1,'Never two at once');for(let at of ['room','home']){quiet();scene=at;draw();assert(!/Next visit|visitors? tomorrow/i.test(look()))}quiet();clock=s.next};
  for(let i=0;i<CALLERS;i++)help();assert.equal(caller(),-1,'The queue is empty');assert(gaps.every((g,i)=>i<2?g>=9e4&&g<=15e4:g>=3*6e4&&g<=6*6e4)&&new Set(gaps).size>1,gaps.join());
  let from=clock;while(caller()<0)clock+=6e4;assert(clock-from>4*HR&&clock-from<=CALLEVERY);help();assert.equal(caller(),-1);
  for(let [days,n] of [[1,CALLERS],[30,CALLERS]]){clock+=days*DAY;refreshStreet(clock);s.next=0;assert.equal(callersDue(s,clock),n,'Nobody is missed, and no more than four wait')}
  s.since=clock+9*DAY;assert.equal(callersDue(s,clock),0);spendCall(s,clock);assert(s.since<=clock+CALLEVERY,'A clock set back mends itself');
  for(let bad of ['x',-1,null]){let q=copy(state);q.street.since=bad;assert.equal(valid(q),bad===null)}
  delete s.since;assert.equal(callersDue(s,clock),CALLERS,'An older shop starts with a full queue');
  s.served=0;s.next=clock+9e5;quiet();scene='room';meetCustomer();assert(sees('Quiet for now')&&sees('wait if you are out'));every(layout);quiet();openShopfront();assert(sees('Helped today'));every(layout);quiet();
  state.street.regulars.fill(0);assert.equal(calmGap(s),90000,'A new shop is not kept waiting');console.log('Queue passed')}
 // ---- Every visitor's page fits, whoever is first, and somebody who leaves closes it.
 {player();counterOpen();for(let i=0;i<6;i++){shopData().turn=i;quiet();show('firstguest');for(let n of ['Nutmeg','Wwwwwwwwwwww','Marmaduke of']){tank().pet.name=n;assert(sees(locals[i][0]));every(layout)}}shopData().next=clock+9e5;draw();assert.equal(panel,'')}
 // ---- A damaged count is refused, a save without one is fine.
 {player();counterOpen();assert(valid(copy(state)));for(let bad of [{n:-1,at:1},{n:1},{at:1},3]){let q=copy(state);q.menus.guest=bad;assert(!valid(q),JSON.stringify(bad))}state.menus.guest={n:1,at:clock};assert(valid(restoreWorld(copy(state))))}
 // ---- Coins turn up in Watch mode. A tap on one keeps watching, a tap anywhere else leaves.
 {let t=player();watchMode(true);draw();assert(watching&&digReady(t));coinWait=1;for(let i=0;i<20;i++){T+=.1;digTime(.1)}assert(coinSpot);
 for(let [w,h] of [[320,568],[390,844],[1280,720]]){innerWidth=w;innerHeight=h;resize();draw();let b=hits.find(h=>h.label==='Pick up the coin');assert(b,w);assert(b.x>=0&&b.x+b.w<=W&&b.y>=0&&b.y+b.h<=H);assert.equal(find(b.x+b.w/2,b.y+b.h/2).label,'Pick up the coin');assert.equal(find(2,H-2).label,'Exit watch mode')}
 let c=state.coins,n=coinSpot.n;draw();hits.find(h=>h.label==='Pick up the coin').fn();assert.equal(state.coins,c+n);assert(watching);words=[];draw();assert(words.join(' ').includes('+'+n+' coins!'));assert.equal(hits.length,1);
 state.dug.n=DIGS;coinWait=0;digTime(.1);assert(!coinSpot,'Five a day in all');watchMode(false);assert(!watching)}
 console.log('The first visitor and coins in Watch mode passed')
}
