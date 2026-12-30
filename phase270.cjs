// Run with node phase270.cjs. The Sun shelf, moving tanks, temperature tags, the bigger rain barrel and typing names inside the game. Uses the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,src_:src,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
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
 const quiet=()=>{until=0;if(panel)dismiss();if(state.moon)state.moon.news=[];if(state.menus)state.menus.news=[];state.ribbons=[];zoom=null},every=f=>{for(let [w,h] of screens){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const evening=new Date(2026,11,26,18,30).getTime(),bar=()=>{draw();return hits.filter(h=>h.y===H-43)},shut=k=>menuShut(k),pop=()=>{for(let i=0;i<4&&(!i||!panel&&until>clock);i++){panel=tool='';until=0;zoom=null;state.ribbons=[];draw()}return panel==='menunews'?[...state.menus.news.slice(0,NEWS)]:[]};
 // A first home, finished as a new player leaves it: fed, tidied and about to look at the bays.
 function starter(kind='Woodlouse',at=noon){clock=at;state=blank(at);state.keeper={name:'Mabel',man:false};state.menus=newMenus();state.muted=true;panel=tool='';scene='home';absence=game=zoom=null;watching=false;T=5;until=0;spotID=trapID=lureID=carryID=0;mapPeek=null;
 startTrip();dismiss();state.wild.trips=1;state.wild.bait[0]=1;let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false},clock);p.held=clock;state.wild.carrier=[p];discover(kind);entry(p);firstHome();dismiss();let t=tank(),c=carriedOne();
 for(let n=0;n<40&&!eggFits(t,c.kind);n++){let k,[,go]=homeStep(t,stats(t),c,a=>()=>{k=a});go();if(!left(t,k))assert(buy(t,k));let i=[27,28,35,36,26,34,20,19,18,21,...t.cells.keys()].find(i=>!canPlace(t,k,i));assert(place(t,k,i,clock),k)}
 assert(settle(t,c));t.pet.name='Pip';dismiss();quiet();return t}
 const say=t=>{let k=T,a=[];for(let i=0;i<20;i++){T=i*10+1;a.push(guide(t,stats(t)))}T=k;return [...new Set(a)]},only=(t,s)=>{let a=say(t);assert.equal(a.length,1,a.join(' | '));assert(a[0].startsWith(s),a[0])};
 const home=(kind='Snail',known=6)=>{let t=starter('Snail');state.known=kinds.slice(0,known);if(kind!=='Snail')Object.assign(t.pet,{kind});t.step=8;t.pet.feeds=3;t.pet.food=t.pet.drink=t.pet.fun=90;t.chores=[];for(let q of t.cells)if(q.g==='soil'&&q.w>1)q.w=1;state.coins=2000;quiet();draw();dismiss();return t};
 const deg=t=>stats(t).deg;
 globalThis.prompt=()=>assert.fail('The device box must never open');
 const press=(key,o={})=>{let used=false;window.onkeydown({key,...o,preventDefault(){used=true}});return used},type=s=>{for(let k of s)press(k)},lay=(t,k,...at)=>{for(let i of at){t.bag[k]=9;assert(place(t,k,i,clock),k+i)}};
 // Four tanks: a snail, a lizard that is cold on the shelf, an empty one and a newt.
 function shop(n=2){let t=home('Snail',9);state.menus=null;delete state.menus;state.slots=4;state.xp=starXP(18);state.temps=2;state.coins=5000;state.awards=['Settled in','Best friend'];state.interior=newInterior();state.interior.rooms.push({paper:5,floor:4,items:[]});
 let add=(k,f)=>{let q=newTank(clock);state.tanks.push(q);if(k){f(q);let p=makePet({...rollCritter(k),breed:0,stats:[5,5,5,5,5],moonlit:false,grown:true},clock-6*DAY);p.name=k.slice(0,5);p.feeds=3;q.pet=p;q.step=8;q.ever=true;routine(q,p);initLife(p);entry(p)}return q};
 add('Sand lizard',q=>{lay(q,'sand',...Array(16).keys());lay(q,'rock',3);lay(q,'cave',20)});add();add('Newt',q=>{lay(q,'pond',16);for(let i=0;i<6;i++)lay(q,'water',16);lay(q,'reeds',20);lay(q,'moss',21)});
 for(let q of state.tanks)q.last=clock;if(n)state.sunny={n};state.ribbons=[];quiet();ok();return state.tanks}
 // ---- Buying: only with the Sun room open, once per space, never for less.
 {shop(0);state.interior.rooms.length=1;assert(!buySun());openSun();assert(sees('First open the Sun room')&&!has('Buy the shelf'));every(layout);tap('Go to the Sun room');assert.equal(scene,'floor');assert.equal(roomID,1);quiet();assert(has('Open the sun room'));tap('Open the sun room');assert(sunRoomOpen());ok();
 state.coins=199;openSun();tap('Need 1 more');assert(!state.sunny&&state.coins===199);state.coins=200+350+500;every(layout);tap('Buy the shelf');assert.deepEqual(copy(state.sunny),{n:1});assert.equal(state.coins,850);ok();
 assert(shelfSpot('sunshelf')?.room===1,'It arrives in the Sun room');assert(moveSun(state.tanks[1],true));openSun();tap('Open another space');assert.equal(state.coins,500);assert(buySun()&&!buySun());assert.equal(state.sunny.n,3);assert.equal(state.coins,0);ok()}
 console.log('Buying the shelf passed');
 // ---- Moving a tank warms it by six degrees, frees its bay, keeps everything in it, and gives every tank the right name.
 {let [a,b,c,d]=shop(),was=[deg(a),deg(b),deg(d)];assert.equal(tempOff('Sand lizard',stats(b),b.pet),-1);assert.equal(movedDeg(b),was[1]+6);let pet=copy(b.pet),cells=copy(b.cells),coins=state.coins;
 assert(moveSun(b,true));assert.equal(deg(b),was[1]+6);assert.equal(tempOff('Sand lizard',stats(b),b.pet),0);assert.equal(b.pet.name,pet.name);assert.deepEqual(copy(b.cells).map(q=>[q.g,q.o]),cells.map(q=>[q.g,q.o]));assert.equal(state.coins,coins,'Moving is free');assert.equal(deg(a),was[0]);
 assert.deepEqual([0,1,2,3].map(i=>bayName(i)),['Bay 1','Sun 1','Bay 2','Bay 3']);assert.equal(smallTanks().length,3);assert.equal(shelfTank(3),4,'The freed bay takes a new tank');assert.deepEqual([copy(heatParts(b)[0]),copy(heatParts(a)[0])],[['Sun room',26,1],['Room',20,1]]);assert.equal(heatParts(b).reduce((n,q)=>n+q[1],0),deg(b));ok();
 assert(!moveSun(b,true)&&!moveSun(a,false),'Already there');assert(moveSun(c,true)&&!moveSun(d,true),'Two spaces');
 state.current=4;startTank();state.current=smallTanks().length+2;startTank();assert.equal(smallTanks().length,4);assert.equal(state.tanks.length,6);ok();assert(!moveSun(b,false),'No free bay to go back to');openSun();tap('Move back Sun 1');assert(b.sun);
 state.tanks.pop();state.current=0;assert(moveSun(b,false)&&!('sun' in b));assert.equal(deg(b),was[1]);ok();
 let e=newTank(clock);for(let i=64;i<120;i++)e.cells.push({});state.rack={n:1};state.tanks.push(e);assert(!moveSun(e,true),'Large tanks stay on the rack');ok()}
 // A heater or cooler is set again for the new shelf, when the move would otherwise be wrong for who lives there.
 {let b=shop()[1];b.heat={lv:1};assert.equal(tempOff('Sand lizard',stats(b),b.pet),0);let was=deg(b);b.heat.lv=2;was=deg(b);assert.equal(movedDeg(b),deg(b)-8+6);assert.equal(b.heat.lv,2,'Looking changes nothing');openSun();tap('Move Bay 2');assert(b.sun&&b.heat.lv===0);assert.equal(tempOff('Sand lizard',stats(b),b.pet),0);assert(sees('heater off'));tap('Move back Sun 1');assert(!b.sun&&b.heat.lv===1);assert.equal(tempOff('Sand lizard',stats(b),b.pet),0);ok();
 let a=state.tanks[0];a.cool={lv:0};assert(moveSun(a,true));assert(a.cool.lv>0&&!tempOff('Snail',stats(a),a.pet));ok();let c=state.tanks[2];c.heat={lv:2};moveSun(c,true);assert.equal(c.heat.lv,2,'An empty tank keeps its setting');ok()}
 // Water keeps its share of time, there and back.
 {let d=shop()[3],q=d.cells.find(q=>q.w&&q.dry>clock);let left=q.dry-clock;moveSun(d,true);assert(q.dry-clock<left);moveSun(d,false);assert(Math.abs(q.dry-clock-left)<5)}
 // Enlarging a tank from the Sun shelf takes it back to the cooler shop.
 {let b=shop()[1];moveSun(b,true);state.rack={n:1};state.current=1;let to=movedDeg(b);show('enlarge');assert(sees('at '+to+'°C'));every(layout);tap('Enlarge');assert(large(b)&&!b.sun);assert.equal(deg(b),to);assert.equal(bayName(1),'Rack 1');ok()}
 console.log('Moving tanks passed');
 // ---- A new tank starts there, and a wrong temperature points at whichever shelf would help.
 {let [a,b]=shop();quiet();openSun();tap('Start a new tank here');assert.equal(bayName(),'Sun 1');assert.equal(deg(tank()),26);assert.equal(state.coins,4980);ok();
 let tip=heatTip(b,stats(b),-1,'Sand lizard',b.pet);assert.equal(tip.item,'sunshelf');assert(tip.tip.includes('6°C warmer'));state.current=1;scene='home';let i=bayFit(b).rows.findIndex(r=>r.item==='sunshelf');assert(i>=0);openAdvice(i,false);tap('See the Sun shelf');assert.equal(panel,'sunshelf');tap('Move Bay 2');assert(b.sun);
 assert.equal(moveSun(a,true),false);state.sunny.n=3;moveSun(a,true);assert.equal(tempOff('Snail',stats(a),a.pet),1);assert.equal(heatTip(a,stats(a),1,'Snail',a.pet).item,'sunshelf');assert(moveSun(a,false));
 delete state.sunny;for(let t of state.tanks)delete t.sun;assert.notEqual(heatTip(b,stats(b),-1,'Sand lizard',b.pet).item,'sunshelf','Never points at a shelf you do not own');
 state.coins=100;let g;state.slots=6;while(state.tanks.length<6)state.tanks.push(newTank(clock));state.known=kinds.slice(0,13);state.rack={n:1};delete state.reserve;state.reserve=null;g=nextGoal();assert(g.s.includes('Sun shelf'),g.s);g.go();assert.equal(panel,'sunshelf')}
 // Someone still in the carrier is shown the warm shelf too.
 {shop();let t=state.tanks[2];state.current=2;lay(t,'sand',...Array(16).keys());lay(t,'branch',20);lay(t,'burrow',30);let p=caughtOne('Gecko');carryID=0;dismiss();let [s,go]=homeStep(t,stats(t),p,()=>()=>{});assert(s.includes('Sun shelf is 6°C warmer'),s);go();assert.equal(panel,'sunshelf');moveSun(t,true);assert(eggFits(t,'Gecko'));ok()}
 console.log('Hints passed');
 // ---- The Bays screen: three tabs, the shelf itself, and a temperature on every tank.
 {let [a,b]=shop();moveSun(b,true);changeView('bays',1);zoom=null;assert(sunSide&&!rackSide);assert(has('Sun 1')&&has('Sun 2')&&has('Sun 3')&&!has('Bay 1'));assert(sees(deg(b)+'°'));tap('Tank shelf');assert(!sunSide&&has('Bay 1'));for(let t of [a,state.tanks[2],state.tanks[3]])assert(sees(deg(t)+'°'));
 tap('Large rack');assert.equal(panel,'bigrack');dismiss();state.rack={n:1};tap('Large rack');assert(rackSide&&!sunSide&&has('Rack 1'));tap('Sun shelf');assert(sunSide&&!rackSide);tap('Sun 1');zoom=null;assert.equal(tank(),b);assert.equal(scene,'home');tap('Bays');zoom=null;assert(sunSide);tap('Sun 2');assert.equal(panel,'sunshelf');dismiss();tap('Sun 3');assert.equal(panel,'sunshelf');tap('See the shelf');zoom=null;assert(sunSide);
 for(let q of [noon,night]){clock=q;for(let t of state.tanks)t.last=q;every(()=>{quiet();setSide('sunshelf');scene='bays';layout();for(let i=1;i<4;i++){let h=hits.find(h=>h.label==='Sun '+i);assert(h&&h.h>=44)}setSide('');layout();openSun();layout();state.current=1;openTemp();layout();dismiss()})}
 clock=noon;state.slots=6;state.sunny.n=3;while(smallTanks().length<6)state.tanks.push(newTank(clock));openSun();tap('More tanks');every(layout);ok();
 state.known=['Snail'];state.temps=1;delete state.sunny;for(let t of state.tanks)delete t.sun;state.interior=null;let small=home('Snail',1);state.temps=1;scene='bays';setSide('');assert(!sees('°'),'No temperatures before the thermometer opens');assert(!has('Sun shelf'))}
 console.log('Bays screen passed');
 // ---- On the shop floor it stands in the Sun room only, and cannot be stored, sold or sent away.
 {shop();buySun();openFloor();quiet();let at=shelfSpot('sunshelf');assert.equal(at.room,1);changeRoom(1);every(layout);usePiece(at.a);zoom=null;assert(sunSide&&scene==='bays');openFloor();quiet();roomID=1;let r=roomNow(),n=r.items.length;arranging={pick:r.items.indexOf(at.a),at:null,undo:[]};storePiece();sendShelf();assert.equal(roomNow(),r);assert.equal(r.items.length,n);layout();arranging=null;assert(!settleSun());ok();
 let s=copy(state);s.interior.rooms[0].items=[s.interior.rooms[1].items.pop()];assert(!valid(s),'Not in another room');s=copy(state);delete s.sunny;assert(!valid(s));
 r.items=[];state.interior.owned.patch=9;for(let y=0;y<9;y++)for(let x=0;x<10;x+=2)r.items.push({k:'bench',x,y});state.interior.owned.bench=99;ok();assert(!settleSun());openFloor();quiet();r.items.splice(0,2);assert(settleSun());ok()}
 console.log('Shop floor passed');
 // ---- Saves: older ones are untouched, and damaged ones are refused.
 {let [a,b]=shop();moveSun(b,true);let s=restoreWorld(copy(state));assert(valid(s)&&s.tanks[1].sun&&s.sunny.n===2);
 for(let bad of [{n:0},{n:4},{n:1.5},{},'x']){let q=copy(state);q.sunny=bad;assert(!valid(q),JSON.stringify(bad))}for(let f of [q=>delete q.sunny,q=>q.tanks[0].sun=1,q=>{for(let t of q.tanks)t.sun=true},q=>q.bigBarrel=1,q=>{for(let i=64;i<120;i++)q.tanks[1].cells.push({})}]){let q=copy(state);f(q);assert(!valid(q),String(f))}
 let old=home('Snail');assert(!('sunny' in state)&&!('bigBarrel' in state));ok();assert.equal(deg(old),deg(restoreWorld(copy(state)).tanks[0]))}
 console.log('Saves passed');
 // ---- The bigger barrel: bay 2 first, bought once, two pours at a time, full after rain.
 {home('Snail');state.slots=1;state.coins=500;let small=capacity();show('barrel');every(layout);tap('Buy bigger barrel');assert(!state.bigBarrel);state.slots=2;state.coins=199;tap('Buy bigger barrel');assert(!state.bigBarrel&&state.coins===199);state.coins=200;tap('Buy bigger barrel');assert(state.bigBarrel&&state.coins===0);assert.equal(capacity(),small+7);assert(!buyBarrel());every(layout);ok();
 state.barrel=0;state.rain=clock;state.wet=weatherPart();let n=clock+4*HR;clock=n;state.wet=weatherPart();tick(n);assert.equal(state.barrel,2);clock+=3*DAY;state.wet=weatherPart();tick(clock);assert.equal(state.barrel,capacity());
 quiet();visitCounter();every(()=>{quiet();scene='room';for(let b of [0,5,capacity()]){state.barrel=b;layout()}})}
 console.log('Rain barrel passed');
 // ---- Names are typed on the game's own keys, or on a real keyboard.
 {let t=home('Snail'),p=t.pet;p.name='Pip';show('pet');tap('Rename');assert.equal(panel,'naming');every(layout);tap('M');tap('O');tap('Space');tap('J');tap('Rub out');assert.equal(typing.text,'Mo ');tap('Cancel');assert.equal(p.name,'Pip');assert.equal(panel,'pet');
 tap('Rename');for(let k of 'BEAN')tap(k);assert.equal(typing.text,'Bean','Only the first letter is a capital');tap('Numbers');every(layout);tap('7');tap('Numbers');tap('Use this name');assert.equal(p.name,'Bean7');assert.equal(typing,null);ok();
 rename(p);press('Backspace');assert.equal(typing.text,'','The old name goes in one press');tap('Use this name');assert.equal(panel,'naming');assert(sees('Type a name first'));type(' <b>&;');assert.equal(typing.text,'b');type('aaaaaaaaaaaaaaaaaaaa');assert.equal(typing.text.length,12);assert(sees('No more room'));type('  ');press('Escape');assert.equal(p.name,'Bean7');
 rename(p);assert(press('D'));assert(press('o')&&press('t')&&press('Enter'));assert.equal(p.name,'Dot');rename(p);assert(!press('r',{ctrlKey:true}));assert(!press('Shift'));assert.equal(typing.text,'Dot');
 for(let i=0;i<30;i++){let was=typing.text;tap('Idea');assert(ideasFor(p).includes(typing.text)&&typing.text!==was&&typing.text.length<=12)}tap('×');assert.equal(p.name,'Dot');
 show('front');tap('Rename');type('Fern & Co 2');every(layout);tap('Use this name');assert.equal(shopData().name,'Fern & Co 2');assert.equal(panel,'front');ok();renameShop();type('WWWWWWWWWWWWWWWW');assert(tw(typing.text)<=81);for(let s of typing.ideas)assert(s.length<=16&&tw(s)<=81,s);press('Escape');
 for(let man of [false,true]){openKeeper();hiring.man=man;nameKeeper();for(let s of typing.ideas)assert.equal(cleanKeeper(s),s);assert(!has('Numbers'));every(layout);type("-O'Neil 5");assert.equal(typing.text,"O'Neil ");tap('Use this name');assert.equal(hiring.name,"O'Neil");dismiss()}
 // A brand new critter: naming it for the first time leads on as before.
 p.name='';let offer=freshName(p);show('pet');tap('Choose a name');tap('Use this name');assert.equal(p.name,offer);assert(panel!=='naming');quiet();
 // Typing never moves the shop floor, and a lost panel closes by itself.
 openFloor();quiet();show('front');renameShop();press('ArrowLeft');assert.equal(panel,'naming');dismiss();typing=null;panel='naming';draw();assert.equal(panel,'');assert(!src_.includes('prompt('))}
 console.log('Typing names passed');
 // ---- Every tip comes round, whatever the length of the list.
 for(let L=1;L<40;L++)for(let gap of [2,3]){let seen=new Set;for(let beat=0;beat<6000;beat++){if(beat%4===3||beat%5===4||beat%gap===1)continue;let n=beat-floor(beat/4)-floor(beat/5)+floor(beat/20);seen.add((n+floor(n/L))%L)}assert.equal(seen.size,L,L+' tips, gap '+gap)}
 console.log('Phase 27 Sun shelf: passed');
}
