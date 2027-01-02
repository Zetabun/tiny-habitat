// Run with node phase13.cjs. The tank shelf on the shop floor and bay 4, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){introDue=()=>'';
 checkHomes=()=>{};// A home that is just right opens a page of its own, which phase670.cjs covers.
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
 // A steady home: food, drink, health and chores are kept perfect, so only time and pairs matter.
 function spoil(t){for(let p of [t.pet,t.mate])if(p){p.food=p.drink=p.fun=90;p.health=100}t.chores=[];t.soiling=0;for(let a of t.cells)if(a.w)a.dry=clock+9*DAY}
 function hours(t,h){for(let i=0;i<h;i++){spoil(t);clock+=HR;advance(t,clock)}state.ribbons=[]}
 function pairHome(o={},q={}){
 let t=fresh();build(t,'soil',26,27,28,34);build(t,'leaves',27);build(t,'twigs',28);build(t,'nest',12);
 let a=caughtOne('Woodlouse',{gender:'Male',...o}),b=caughtOne('Woodlouse',{gender:'Female',...q});assert(settle(t,a));a.name='Pip';assert(settle(t,b));b.name='Fern';a.feeds=b.feeds=1;t.step=8;return t
 }
 const sizes=[[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]],spec=k=>helperInfo.find(q=>q[0]===k);
 const snap=()=>JSON.stringify(roomNow().items);
 // A real drag, through the same handlers a finger uses.
 function drag(label,dx,dy,cancel=false){
 draw();let h=hits.find(h=>h.label===label);assert(h,label);let ex=(x,y)=>({pointerId:1,button:0,preventDefault(){},clientX:(x+.5)*390/W,clientY:(y+.5)*844/H});
 let sx=h.x+floor(h.w/2),sy=h.y+floor(h.h/2);
 // Press somewhere on the piece that nothing else covers.
 for(let y=h.y;y<h.y+h.h;y++)for(let x=h.x;x<h.x+h.w;x++)if(find(x,y)===h){sx=x;sy=y}
 canvas.onpointerdown(ex(sx,sy));canvas.onpointermove(ex(sx+dx/2,sy+dy/2));canvas.onpointermove(ex(sx+dx,sy+dy));if(cancel)canvas.onpointercancel();else canvas.onpointerup(ex(sx+dx,sy+dy))
 }

 const names=['Pip','Fern','Basil','Dot'];
 function resident(t,kind,name){let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0},clock);Object.assign(p,{name,born:clock-3*DAY,feeds:2,food:90,drink:90,fun:90,health:100,good:90,healthy:90});discover(kind);t.pet=p;t.ever=true;t.step=8;entry(p);routine(t,p);initLife(p);t.last=clock;return p}
 // Bays with a woodlouse each in a home that suits it.
 function shop(n=4,rooms=1){
 fresh();state.coins=5000;state.xp=starXP(18);state.guide=false;state.slots=n;while(state.tanks.length<n)state.tanks.push(newTank(clock));
 state.tanks.forEach((t,i)=>{state.current=i;for(let [k,...at] of [['soil',26,27,28,34],['leaves',27],['twigs',28],['log',20]])for(let j of at){if(!left(t,k))buy(t,k);place(t,k,j,clock)}resident(t,'Woodlouse',names[i])});
 state.current=0;state.ribbons=[];state.interior=undefined;folk=[];openFloor();dismiss();for(let i=1;i<rooms;i++)state.interior.rooms.push({paper:0,floor:0,items:[]});return state.interior
 }
 const pick=()=>{arranging.pick=roomNow().items.findIndex(a=>a.k==='bays')};
 // One shelf at most, always. `there` says whether it must have a place.
 const whole=(there=true)=>{ok();let n=state.interior.rooms.flatMap(r=>r.items).filter(a=>a.k==='bays').length;assert.equal(n,there?1:0,'Exactly one shelf')};
 const drop=()=>{for(let r of state.interior.rooms)r.items=r.items.filter(a=>a.k!=='bays')};
 // ---- Every shop has the shelf, and it arrives in older ones without moving anything.
 {shop(4);whole();assert.deepEqual([shelfSpot().a.x,shelfSpot().a.y],[0,0]);assert(has('Tank shelf'));assert.equal(toast,'');assert.equal(cosyScore(),4,'The shelf is not decoration')}
 {fresh(false);openFloor();assert(sees('Tap the shelf to see your tanks'));dismiss();whole();draw()}
 // A shop nobody rearranged takes the new opening layout.
 {let d=shop(2);d.owned.moss=1;d.rooms[0].items=JSON.parse(layout12);ok();visitCounter();openFloor();assert.equal(toast,'Your tank shelf is here now!');assert.deepEqual(copy(d.rooms[0].items),[...copy(firstLayout),{k:'moss',x:4,y:4}],'A rug that came with an older shop stays');toast='';visitCounter();openFloor();assert.equal(toast,'','Only said once')}
 {let d=shop(3),old=JSON.parse(layout12);old[2].x=2;old.push({k:'stool',x:8,y:7},{k:'stool',x:4,y:6},{k:'clock',x:7,y:-1});d.owned.stool=2;d.owned.clock=1;d.owned.moss=1;d.rooms[0].items=copy(old);ok();visitCounter();openFloor();whole();assert.deepEqual(copy(d.rooms[0].items.filter(a=>a.k!=='bays')),old,'Furniture stays put');
 let a=shelfSpot().a;assert(!d.rooms[0].items.some(b=>b.y<0&&a.y<3&&b.x<a.x+4&&b.x+pieceSize(b)[0]>a.x),'Nothing on the wall is hidden')}
 console.log('Arrival and existing layouts passed');
 // ---- A tap opens the Tank bays screen, and Floor comes back to the same spot.
 for(let to of [0,1,2]){
 let d=shop(4,3),{a}=shelfSpot();drop();d.rooms[to].items.push({k:'bays',...shelfSpace(d.rooms[to])});ok();
 folk=[];roomID=to;draw();let m=folk.find(f=>f.id===KEEPER);Object.assign(m,nearestFree(to,4,5),{path:[]});let at=[m.x,m.y];tap('Tank shelf');assert.equal(scene,'bays');assert(zoom&&zoom.into);zoom=null;assert(hits.some(h=>h.label==='Shop'&&h.y<40)&&!has('Counter'));
 for(let n=0;n<4;n++){tap('Bay '+(n+1));assert.equal(scene,'home');assert.equal(state.current,n);zoom=null;show('stats');dismiss();tap('Bays');assert.equal(scene,'bays');zoom=null}
 hits.find(h=>h.label==='Shop'&&h.y<40).fn();assert.equal(scene,'floor');assert.equal(roomID,to);assert.deepEqual([folk[0].x,folk[0].y],at);assert(zoom&&!zoom.into);zoom=null;assert.equal(cameFrom,null)
 }
 {shop(2);tap('Bays');zoom=null;assert(hits.some(h=>h.label==='Shop'&&h.y<40));visitCounter();changeView('bays');zoom=null;assert(has('Counter')&&!hits.some(h=>h.label==='Shop'&&h.y<40),'The counter forgets the floor');
 openFloor();changeView('bays');reset(copy(state));assert.equal(cameFrom,null);changeView('bays');zoom=null;assert(has('Counter'));
 openFloor();changeView('bays');zoom=null;beginPractice();assert.equal(cameFrom,null);startTank();visitCounter();openFloor();dismiss();whole();changeView('bays');endPractice();whole();changeView('bays');zoom=null;assert(has('Counter'))}
 console.log('Opening the shelf and coming back passed');
 // ---- The shelf moves like furniture, but is never stored, sold, turned or copied.
 {let d=shop(4,1),g=floorPlan();tap('Arrange');drag('Tank shelf 1',4*18,0);assert.equal(shelfSpot().a.x,0,'The table is in the way');assert(toast.includes('No room'));
 drag('Tank shelf 1',2*18,3*g.th);let a=roomNow().items[arranging.pick];assert.deepEqual([a.k,a.x,a.y],['bays',2,3]);whole();assert(!has('Store')&&!has('Turn')&&!has('Furnish'));
 let was=snap();storePiece();turnPiece();assert.equal(snap(),was);tap('Move room');assert(toast.includes('Open another room'));assert.equal(snap(),was);
 tap('Undo');assert.deepEqual([shelfSpot().a.x,shelfSpot().a.y],[0,0]);pick();assert(floorKey('ArrowDown'));assert.equal(shelfSpot().a.y,1);
 for(furnishTab=0;furnishTab<5;furnishTab++){furnishPick=keys(shopPieces).find(k=>shopPieces[k][5]===furnishTab);show('furnish');draw();assert(!hits.some(h=>h.label.startsWith('Tank')))}dismiss()}
 {let d=shop(4,3);startArranging();pick();tap('To sun room');assert.equal(roomID,1);assert(arranging);assert.equal(roomNow().items[arranging.pick].k,'bays');assert.equal(arranging.undo.length,0);whole();
 tap('To snug');assert.equal(roomID,2);tap('To shop floor');assert.equal(roomID,0);whole();
 // A full room is skipped, and nowhere to go says so.
 let fill=r=>{for(let y=0;y<9;y++)for(let x=0;x<10;x++){let a={k:'stool',x,y};if(pieceFits(r.items,a))r.items.push(a)}};fill(d.rooms[1]);pick();draw();assert(has('To snug'));fill(d.rooms[2]);assert(has('Move room'));sendShelf();assert(toast.includes('are full'));assert.equal(shelfSpot().room,0)}
 // No space at first. It says so, and settles as soon as there is room.
 {let d=shop(1);d.owned.stool=60;let r=roomNow();r.items=r.items.filter(a=>a.k==='window');for(let y=0;y<9;y++)for(let x=1;x<10;x+=3)r.items.push({k:'stool',x,y});visitCounter();openFloor();assert.equal(toast,'No space for the tank shelf');whole(false);draw();
 tap('Arrange');assert(sees('The tank shelf needs 4 clear tiles'));let n=0;while(!shelfSpot()){arranging.pick=r.items.findIndex(a=>a.k==='stool');storePiece();n++}whole();assert(n<=3);assert(!sees('needs 4 clear'));
 while(arranging.undo.length)undoRoom();whole(false);assert(sees('needs 4 clear'));
 state.interior.rooms.length=1;roomID=1;arranging=null;openRoom();assert.equal(shelfSpot().room,1,'A new room gives it a place');whole()}
 // Thousands of random moves never lose, copy or overlap it.
 {let d=shop(4,3),r=rng(77),seen=new Set;for(let k of keys(shopPieces))d.owned[k]=3;startArranging();
 for(let i=0;i<4000;i++){let l=roomNow().items,op=r(9);if(!arranging)startArranging();arranging.pick=r(3)?r(l.length+1)-1:l.findIndex(a=>a.k==='bays');
 if(op<3)movePiece(arranging.pick,r(12)-1,l[arranging.pick]?.y<0?-1:r(11)-1);else if(op===3)turnPiece();else if(op===4)storePiece();else if(op===5)undoRoom();else if(op===6)placePiece(keys(shopPieces)[r(30)]);else if(op===7)sendShelf();else if(r(4)===0)changeRoom(r(2)?1:-1);
 let s=shelfSpot();assert(s,'The shelf is still here');seen.add(s.room+' '+s.a.x+' '+s.a.y);if(i%20===0)whole()}
 whole();assert(seen.size>40,seen.size)}
 console.log('Moving, rooms, no space and 4000 random changes passed');
 // ---- Damaged saves are refused, old and new ones come back.
 {let d=shop(4,2),s=copy(state),bad=f=>{let q=copy(s),l=q.interior.rooms[0].items;f(l,q);assert(!valid(q),String(f))};
 for(let f of [l=>l[0].x=7,l=>l[0].y=9,l=>l[0].y=-1,l=>l[0].x=4,l=>l.push({k:'bays',x:0,y:6}),(l,q)=>q.interior.rooms[1].items.push({k:'bays',x:0,y:0}),(l,q)=>q.interior.owned.bays=1,(l,q)=>q.slots=3,(l,q)=>q.slots=7])bad(f);
 save();let q=JSON.parse(localStorage.getItem('tinyHabitat.v1'));assert.deepEqual(q.interior,s.interior);reset(q);whole();let old=copy(s);old.interior.rooms[0].items.shift();assert(valid(old));reset(old);assert(!shelfSpot());openFloor();whole()}
 // Partners, carried critters and residents who left are all checked beside a full shop floor.
 {shop(4,2);let t=state.tanks[3],{pet}=t;resident(t,'Woodlouse','Ivy');t.mate=t.pet;t.pet=pet;t.pet.gender='Male';t.mate.gender='Female';ok();caughtOne('Snail');caughtOne('Frog');whole();state.current=3;ok()}
 console.log('Saves passed');
 // ---- The shelf shows real tanks: who lives there, the ground, plants, pond, alerts and what is locked.
 {let d=shop(3,2);state.tanks.forEach(t=>t.chores=[]);let s=refreshStreet(clock);s.next=clock+9*DAY;let icons=[],real=spr;spr=(...a)=>{icons.push(a[0]);return real(...a)};let drawn=()=>{icons=[];copyStore.clear();shelfArt(X,300);return icons},n=k=>drawn().filter(i=>i===k).length;
 assert.equal(drawn().filter(i=>i.startsWith('Woodlouse')).length,3);assert.equal(n('log'),3);assert.equal(n('lock'),3,'Bay 4 and the cupboards');
 state.awards.push('Best friend');assert.equal(n('lock'),2);state.awards.pop();state.slots=1;let keep=state.tanks;state.tanks=[keep[0]];assert.equal(n('lock'),4,'Bay 2 is ready once there is a home');state.tanks=[];assert.equal(n('lock'),5);state.slots=3;state.tanks=keep;
 pack(state.tanks[1],20);assert.equal(n('log'),2,'It follows the real habitat');
 assert.equal(bayAlert(state.tanks[0]),undefined);let p=state.tanks[1].pet;p.drink=5;assert(n('drop'));startArranging();assert(!n('drop'),'No alerts in the way while arranging');arranging=null;
 roomID=1;assert(busyRooms(-1)&&!busyRooms(1));assert(sees('!'));roomID=0;assert(!busyRooms(1)&&!busyRooms(-1));p.drink=90;p.low=0;roomID=1;assert(state.tanks.every(t=>!bayAlert(t))===!busyRooms(-1));spr=real}
 for(let kind of kinds){let t=(shop(1),tank());for(let asleep of [noon,noon+11*HR]){clock=asleep;let p=resident(t,kind,'Pip');for(let i=0;i<12;i++){T+=1.7;sideTank(t,X,200,29,30);sideTank(t,X,200,29,20)}}clock=noon}
 // The visitor waits beside the shelf, facing it, in whichever room it is.
 for(let turn=0;turn<6;turn++){let d=shop(4,2),s=refreshStreet(clock);s.next=0;s.turn=turn;state.tanks.forEach(t=>t.chores=[]);folk=[];
 for(let where of [0,1]){
 if(where){drop();d.rooms[1].items.push({k:'bays',x:3,y:3});whole()}
 let {a,room}=shelfSpot(),f,there=0;for(let i=0;i<400&&there<8;i++){T+=.2;draw();f=folk.find(f=>f.id===turn);there=f?.room===room&&!f.path.length&&abs(f.y-a.y)<=1&&f.wait>T?there+1:0}
 assert.equal(room,where);assert(f&&f.room===where,'In the right room');assert(f.x===a.x+4||f.x===a.x-1,'Beside the shelf');assert.equal(f.dir,f.x>a.x?-1:1,'Facing it')
 }
 assert(busyRooms(1));changeRoom(1);for(let i=0;i<8;i++){T+=.2;draw()}tap('Talk to '+locals[turn][0]);assert.equal(panel,'visitor');assert.equal(browsingBay,bestBay(turn));
 if(has('Visit bay')){tap('Visit bay');zoom=null;assert.equal(scene,'home');tap('Bays');zoom=null;hits.find(h=>h.label==='Shop'&&h.y<40).fn();assert.equal(roomID,1)}}
 // They manage without a way in, too.
 {let d=shop(1),s=refreshStreet(clock);s.next=0;s.turn=0;d.owned.stool=99;for(let y=0;y<9;y++)for(let x=0;x<10;x++){let a={k:'stool',x,y};if(pieceFits(roomNow().items,a)&&!(x===4&&y>4))roomNow().items.push(a)}ok();folk=[];for(let i=0;i<100;i++){T+=.2;draw()}assert(has('Talk to Poppy'))}
 console.log('Live tanks, alerts and visitors passed');
 // ---- Bay 4 needs bay 3, seven species or a Best friend, and 700 coins, and is charged once.
 {shop(3);state.coins=5000;scene='bays';zoom=null;let p=state.tanks[0].pet;state.known=kinds.slice(0,6);assert(!bayReady(3));openBay(3);assert(sees('Discover 7 species'));assert(sees('6/7')&&!sees('10 days'),'No bay waits on the calendar');assert(!has('Unlock bay'));dismiss();
 state.known=kinds.slice(0,7);assert(bayReady(3));openBay(3);assert(sees('Seven species in the field book!')&&has('Unlock bay'));dismiss();state.known=kinds.slice(0,2);
 // Play on ten days earns it through the usual care award.
 p.daysPlayed=10;p.bond=0;p.born=clock-10*DAY;state.rack={n:1};clock+=HR;advance(state.tanks[0],clock);state.ribbons=[];panel='';assert(state.awards.includes('Best friend'));assert(bayReady(3));
 state.coins=1420;openBay(3);assert(sees('You raised a Best friend'));dismiss();state.known=kinds.slice();state.coins=699;openBay(3);assert(sees('Need 1 more coins'));assert(!has('Unlock bay'));dismiss();state.coins=1420;openBay(3);draw();let go=hits.find(h=>h.label==='Unlock bay').fn;go();go();assert.equal(state.slots,4);assert.equal(state.coins,720);assert(bayReady(4));state.known=kinds.slice(0,9);assert(!bayReady(4));ok();
 openBay(3);zoom=null;assert.equal(panel,'newtank');tap('Buy tank');assert.equal(state.current,3);assert.equal(state.tanks.length,4);assert.equal(state.coins,700);resident(tank(),'Snail','Dot');state.awards=state.awards.filter(a=>a!=='Best friend');ok();
 openFloor();whole();openBay(4);assert.equal(panel,'bay');assert(sees('Discover 10 species'));dismiss()
 // Losing the friend later does not close the bay, and bay 4 waits for bay 3.
 }
 {shop(2);state.awards.push('Best friend');assert(!bayReady(3));bayID=3;show('bay');assert(!has('Unlock bay'))}
 // Four bays work everywhere else: away pages, visitors, the incubator, helpers and homes.
 {shop(4);state.seenAt=clock;for(let t of state.tanks)t.last=clock;clock+=30*HR;resumeWorld(clock);assert.equal(panel,'away');for(let s of names){let hit=false;for(let i=0;i<absence.pages.length;i++){hit||=look().includes(s);awayPage=(awayPage+1)%absence.pages.length}assert(hit,s+' is in the summary')}absence=null;panel='';ok()}
 {shop(4);let s=refreshStreet(clock);s.next=0;s.turn=0;meetCustomer();let met=new Set;for(let i=0;i<4;i++){draw();met.add(browsingBay);hits.find(h=>h.label.includes('Swap')).fn()}assert.equal(met.size,4);dismiss()}
 {shop(4);state.incubator=newIncubator(clock);state.incubator.n=3;for(let t of state.tanks){t.pet.gender='Male';let {pet}=t;resident(t,'Woodlouse','Ivy');t.mate=t.pet;t.mate.gender='Female';t.pet=pet;t.brood={ms:BROOD,at:clock,child:childOf(t.pet,t.mate)}}ok();for(let [w,h] of sizes){innerWidth=w;innerHeight=h;resize();openIncubator();layout()}innerWidth=390;innerHeight=844;resize();for(let i=1;i<5;i++)assert(has('Bay '+i+' egg'));tap('Bay 4 egg');assert(!state.tanks[3].brood);cupID=1;draw();assert(has('Bring egg from bay 3'));dismiss();ok()}
 {shop(4);state.known=kinds.slice();state.current=3;show('helpers');tap('Hire Clean-up crew');assert(state.tanks[3].help.crew);let p=caughtOne('Woodlouse');openCritter(p,1);for(let i=0;i<4;i++){draw();assert(sees('Bay '+(homeBay+1)));tap('Choose bay')}dismiss();ok()}
 console.log('Bay 4 passed');
 // ---- Every screen with four tanks fits at every size, day and night.
 let count=0;
 for(let [w,h] of sizes)for(let at of [noon,noon+11*HR]){
 innerWidth=w;innerHeight=h;let d=shop(4,3);clock=at;resize();layout();state.tanks[1].pet.food=5;state.tanks[2].pet.name='Bartholomew';state.tanks[3].pet=null;layout();
 startArranging();for(arranging.pick=0;arranging.pick<roomNow().items.length;arranging.pick++){layout();count++}for(let i=0;i<3;i++){pick();sendShelf();layout();count++}arranging=null;changeRoom(1);layout();changeRoom(1);layout();show('newfloor');layout();dismiss();
 roomID=0;d.owned.stool=99;let r=roomNow();r.items=[];for(let y=0;y<9;y++)for(let x=0;x<10;x++)r.items.push({k:'stool',x,y});startArranging();layout();arranging=null;
 changeView('bays');zoom=null;layout();for(let i=0;i<6;i++)assert(hits.some(h=>h.label==='Bay '+(i+1)));let {rows,top,height}=cabinetLayout();assert(rows[0].h>=59&&rows[1].h>=59);assert.equal(rows[2].y+rows[2].h,top+height);
 for(bayID=4;bayID<6;bayID++){show('bay');layout()}state.slots=3;state.tanks.pop();bayID=3;show('bay');layout();state.awards.push('Best friend');layout();state.coins=0;layout();dismiss();layout();state.known=kinds.slice();state.current=0;scene='home';layout();
 openFloor();openBay(1);zoom=null;layout();count++
 }
 innerWidth=390;innerHeight=844;resize();
 console.log(count+' views at seven sizes passed')
}
