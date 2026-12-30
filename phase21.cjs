// Run with node phase21.cjs. The large tank rack, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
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
 const screens=[[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]],night=noon+11*HR;
 const crab='Hermit crab',near=(a,b,d=.01)=>Math.abs(a-b)<=d,day=(m,d,h=12,min=0)=>new Date(2026,m-1,d,h,min).getTime(),shoreOpen=()=>{state.known=kinds.slice(0,14);for(let a of areas)if(a.key)wildStock()[a.key]=true};
 const axo='Axolotl',both=()=>[smallTanks().length,largeTanks().length];
 function quiet(){until=0;if(panel)dismiss();state.moon&&(state.moon.news=[]);state.ribbons=[];greeting=reaction=finger=zoom=null}
 function shop(n=3,known=8){resident('Frog');state.coins=5000;state.guide=false;state.xp=starXP(18);state.awards=['Settled in'];state.known=kinds.slice(0,known);state.slots=n;while(state.tanks.length<n)state.tanks.push(newTank(clock));quiet();return state.tanks}
 const every=f=>{for(let [w,h] of screens){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 // ---- What opens it: three bays, eight species and the coins, charged once.
 {shop(2,8);scene='bays';assert(!has('Large rack'),'Nothing extra on the sign before bay 3');show('bigrack');assert(sees('2 / 3')&&has('Not ready yet'));tap('Not ready yet');assert(!state.rack);
 shop(3,7);show('bigrack');assert(sees('7 / 8'));assert(!buyRack());every(layout);
 shop();state.coins=RACK[0]-1;scene='bays';tap('Large rack');assert.equal(panel,'bigrack');tap('Need 1 more');assert(!state.rack&&state.coins===RACK[0]-1);
 state.coins=RACK[0];every(layout);tap('Buy the rack');assert.deepEqual(copy(state.rack),{n:1});assert.equal(state.coins,0);assert(!buyRack());assert.equal(state.coins,0,'Never charged twice');ok()}
 console.log('Rack unlock passed');
 // ---- A tank that moves keeps everything, frees its bay, and every tank keeps the right name.
 {let [a,b,c]=shop();b.title='Second';c.title='Third';assert(!enlarge(a),'No rack, no large tank');assert.equal(state.coins,5000);buyRack();state.current=0;let p=copy(a.pet),coins=state.coins;
 show('bigrack');every(layout);tap('Choose tank');assert(sees('Bay 2'));tap('Choose tank');tap('Choose tank');assert(sees('Bay 1'));tap('Move and enlarge');assert.equal(panel,'enlarge');assert(sees('For bay 1'));tap('Enlarge');quiet();assert(large(a));assert.equal(state.coins,coins-ENLARGE);assert.deepEqual(copy(a.pet),p);
 assert.deepEqual(both(),[2,1]);assert.deepEqual([0,1,2].map(i=>bayName(i)),['Rack 1','Bay 1','Bay 2']);assert.equal(state.current,0);assert(sees('Rack 1'));ok();
 assert.equal(shelfTank(0),1);assert.equal(shelfTank(1),2);assert.equal(shelfTank(2),3);
 changeView('bays');zoom=null;assert(rackSide,'Leaving a large tank shows the rack');assert(has('Rack 1')&&!has('Bay 1'));tap('Tank shelf');assert(!rackSide&&has('Bay 3'));
 tap('Bay 1');zoom=null;assert.equal(tank(),b);tap('Bays');zoom=null;assert(!rackSide);let was=state.current;tap('Bay 3');zoom=null;assert.equal(panel,'newtank');assert.equal(bayID,2);assert.equal(state.current,was);assert.equal(scene,'bays');ok();if(state.coins<20)state.coins=20;tap('Buy tank');assert.equal(state.current,3);assert.deepEqual(both(),[3,1]);assert.equal(bayName(3),'Bay 3');ok();
 changeView('bays',0);zoom=null;tap('Rack 1');zoom=null;assert.equal(tank(),a);
 // A full rack asks for another space first.
 state.current=1;show('enlarge');assert(!has('Enlarge')&&has('The rack needs a space'));assert(!enlarge(b));tap('The rack needs a space');assert(has('Open a space'));state.coins=RACK[1]-1;tap('Need 1 more');assert.equal(state.rack.n,1);
 state.coins=RACK[1]+ENLARGE+20;tap('Open a space');assert.equal(state.rack.n,2);tap('New large tank');quiet();assert.equal(state.coins,0);assert.deepEqual(both(),[3,2]);assert.equal(bayName(),'Rack 2');assert(large(tank())&&!tank().pet);assert(!newLargeTank());ok();
 state.coins=9999;assert(buyRackSpace());assert(newLargeTank());assert(!buyRackSpace()&&!newLargeTank());show('bigrack');assert(sees('Your rack is full'));every(layout);dismiss();ok()}
 console.log('Moving, naming and new spaces passed');
 // ---- Every rack state draws, and can be tapped, on every screen and at every time of day.
 {shop();buyRack();for(let n=1;n<=3;n++){state.rack.n=n;state.coins=5000;if(n>1)newLargeTank();for(let q of [noon,night]){clock=q;for(let t of state.tanks)t.last=q;every(()=>{quiet();scene='bays';rackSide=true;layout();for(let i=0;i<3;i++){let h=hits.find(h=>h.label==='Rack '+(i+1));assert(h&&h.h>=44&&h.w>=150)}rackSide=false;layout()})}}
 clock=noon;state.rack.n=5;state.tanks=state.tanks.filter(t=>!large(t));state.current=0;while(rackFree())state.tanks.push(newTank(clock,LARGE));ok();scene='bays';rackSide=true;rackPage=0;tap('More rack spaces');assert(has('Rack 5'));every(layout);state.current=6;scene='home';changeView('bays');zoom=null;assert.equal(rackPage,1)}
 console.log('Rack drawing passed');
 // ---- The rack stands on the shop floor once, opens the rack, and cannot be stored.
 {shop();openFloor();quiet();assert(!shelfSpot('rack'));changeView('bays');buyRack();openFloor();quiet();let at=shelfSpot('rack');assert(at);ok();every(layout);assert(!settleRack());
 usePiece(at.a);zoom=null;assert(rackSide&&scene==='bays');openFloor();quiet();usePiece(shelfSpot().a);zoom=null;assert(!rackSide);openFloor();quiet();
 let r=roomNow(),i=r.items.indexOf(at.a),n=r.items.length;arranging={pick:i,at:null,undo:[]};storePiece();assert.equal(r.items.length,n);layout();arranging=null;
 let s=copy(state);s.interior.rooms[0].items.push({k:'rack',x:7,y:6});assert(!valid(s));s=copy(state);delete s.rack;assert(!valid(s),'No rack piece without a rack')}
 console.log('Shop floor rack passed');
 // ---- Saves from 0.20 keep every large tank, and get its space free.
 {let [a,b]=shop();for(let t of [a,b])for(let i=64;i<120;i++)t.cells.push({});let s=copy(state);assert(valid(s));s=restoreWorld(s);assert.equal(s.rack.n,2);assert(valid(s));state=s;assert.deepEqual([0,1,2].map(i=>bayName(i)),['Rack 1','Rack 2','Bay 1']);assert.equal(state.coins,5000);assert.equal(smallTanks().length,1);
 let six=copy(state);delete six.rack;six.slots=6;six.tanks=Array.from({length:6},()=>copy(six.tanks[1]));assert(valid(six));six=restoreWorld(six);assert.equal(six.rack.n,6);assert(valid(six));
 for(let bad of [{n:0},{n:7},{n:1.5},{n:1},'x',{}]){let q=copy(state);q.rack=bad;assert(!valid(q),JSON.stringify(bad))}let q=copy(state);q.tanks.push(...Array.from({length:4},()=>newTank(clock)));assert(!valid(q),'Too many small tanks');
 shop(1,1);s=restoreWorld(copy(state));assert(!s.rack)}
 console.log('Older saves passed');
 // ---- A species that needs a large tank points to the rack, and a guest can move in there.
 {let t=shop()[1];state.current=1;let p=caughtOne(axo);dismiss();until=0;let [s,go]=homeStep(t,stats(t),p,()=>()=>{});assert(s.includes('see the rack'));go();assert.equal(panel,'bigrack');dismiss();
 openBasics();tap('See the large rack');assert.equal(panel,'bigrack');tap('Buy the rack');dismiss();openBasics();tap('Enlarge the tank');assert.equal(panel,'enlarge');dismiss();newLargeTank();quiet();openCritter(p,1);layout();let seen=new Set;for(let i=0;i<4;i++){let s=look();for(let n of ['Bay 1','Bay 2','Bay 3','Rack 1'])if(s.includes(n+'  /'))seen.add(n);tap('Choose bay')}assert.equal(seen.size,4,[...seen].join())}
 console.log('Large tank hints passed');
}
