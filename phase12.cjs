// Run with node phase12.cjs. The shop interior: rooms, furnishing, layout, people and saves, using the script shipped in index.html.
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
 // A steady home: food, drink, health and chores are kept perfect, so only time and pairs matter.
 function spoil(t){for(let p of [t.pet,t.mate])if(p){p.food=p.drink=p.fun=90;p.health=100}t.chores=[];t.soiling=0;for(let a of t.cells)if(a.w)a.dry=clock+9*DAY}
 function hours(t,h){for(let i=0;i<h;i++){spoil(t);clock+=HR;advance(t,clock)}state.ribbons=[]}
 function pairHome(o={},q={}){
 let t=fresh();build(t,'soil',26,27,28,34);build(t,'leaves',27);build(t,'twigs',28);build(t,'nest',12);
 let a=caughtOne('Woodlouse',{gender:'Male',...o}),b=caughtOne('Woodlouse',{gender:'Female',...q});assert(settle(t,a));a.name='Pip';assert(settle(t,b));b.name='Fern';a.feeds=b.feeds=1;t.step=8;return t
 }
 const sizes=[[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]],spec=k=>helperInfo.find(q=>q[0]===k);
 // The tank shelf has its own suite. Here the floor holds the 0.12.0 furniture alone.
 settleShelf=()=>false;newInterior=()=>({rooms:[{paper:state.street?.styles[1]||0,floor:state.street?.styles[2]||0,items:JSON.parse(layout12)}],owned:{...starterPieces,moss:1},found:''});
 const pieces=keys(shopPieces),snap=()=>JSON.stringify(roomNow().items);
 function floorOpen(o={}){fresh();state.coins=o.coins??5000;state.xp=starXP(o.rep??18);openFloor();dismiss();zoom=null;return state.interior}
 function piece(k){return roomNow().items.findIndex(a=>a.k===k)}
 // A real drag, through the same handlers a finger uses.
 function drag(label,dx,dy,cancel=false){
 draw();let h=hits.find(h=>h.label===label);assert(h,label);let ex=(x,y)=>({pointerId:1,button:0,preventDefault(){},clientX:(x+.5)*390/W,clientY:(y+.5)*844/H});
 let sx=h.x+floor(h.w/2),sy=h.y+floor(h.h/2);
 // Press somewhere on the piece that nothing else covers.
 for(let y=h.y;y<h.y+h.h;y++)for(let x=h.x;x<h.x+h.w;x++)if(find(x,y)===h){sx=x;sy=y}
 canvas.onpointerdown(ex(sx,sy));canvas.onpointermove(ex(sx+dx/2,sy+dy/2));canvas.onpointermove(ex(sx+dx,sy+dy));if(cancel)canvas.onpointercancel();else canvas.onpointerup(ex(sx+dx,sy+dy))
 }
 // ---- Older saves have no interior until the first visit, which explains itself once.
 fresh();state.menu=true;assert.equal(state.interior,undefined);ok();assert.equal(cosyTip(),0);visitCounter();assert(sees('New'));tap('Shop floor');assert.equal(panel,'newfloor');assert(sees('Tap the floor and Mabel walks'));tap('Look around');assert.equal(scene,'floor');ok();
 visitCounter();assert(!sees('New'));tap('Shop floor');assert.equal(panel,'');assert.equal(state.interior.rooms.length,1);assert.equal(state.interior.rooms[0].items.length,5);
 {fresh();shopData().styles[1]=2;shopData().styles[2]=3;openFloor();assert.equal(roomNow().paper,2);assert.equal(roomNow().floor,3)}
 show('front');tap('Shop floor');assert.equal(scene,'floor');show('front');tap('Tank bays');assert.equal(scene,'bays');openFloor();dismiss();tap('Bays');assert.equal(scene,'bays');zoom=null;
 console.log('First visit, ways in and matching first styles passed');
 // ---- Every piece can be bought, shown, moved, stored and sold, and money always adds up.
 for(let k of pieces){
 let [name,cost,rank]=shopPieces[k],d=floorOpen({rep:18});roomNow().items=[];let had=d.owned[k]||0,c=state.coins;buyPiece(k);assert.equal(state.coins,c-cost,k);assert.equal(d.owned[k],had+1);assert(arranging&&arranging.pick===0,k+' is picked up');ok();draw();
 let a=roomNow().items[0];assert(pieceFits(roomNow().items,a,0));turnPiece();ok();draw();storePiece();assert.equal(inStore(k),had+1);sellPiece(k);assert.equal(state.coins,c-cost+floor(cost/2));assert.equal(d.owned[k]||0,had);
 let left=state.coins;if(had&&!starterPieces[k]){sellPiece(k);assert.equal(d.owned[k]||0,0,'A rug can be sold');assert.equal(state.coins,left+floor(cost/2))}else if(had){sellPiece(k);assert.equal(d.owned[k],had,'Starter pieces stay');assert.equal(state.coins,left)}else{sellPiece(k);assert.equal(state.coins,left)}ok();
 if(rank>1){floorOpen({rep:0});c=state.coins;buyPiece(k);assert.equal(state.coins,c,k+' needs a rank')}
 floorOpen({coins:cost-1});c=state.coins;buyPiece(k);assert.equal(state.coins,c);assert.equal(state.interior.owned[k]||0,had)
 }
 {let d=floorOpen({coins:99999});for(let i=0;i<120;i++)buyPiece('stool');let on=onShow('stool');assert(on<90);assert.equal(d.owned.stool,99);assert.equal(inStore('stool'),99-on);ok();draw()}
 console.log('Buying, ranks, turning, storage and selling passed');
 // ---- Layout: dragging, blocked spots, tapping, undo and keys.
 {floorOpen();tap('Arrange');let i=piece('bench'),a=roomNow().items[i],g=floorPlan(),was=snap();
 drag('Bench '+(i+1),36,2*g.th);assert.deepEqual([a.x,a.y],[3,3]);assert.equal(arranging.pick,i);assert.equal(panel,'');ok();
 tap('Undo');assert.equal(snap(),was);i=piece('bench');a=roomNow().items[i];
 drag('Bench '+(i+1),5*18,-g.th);assert.deepEqual([a.x,a.y],[1,1],'The table is in the way');assert(toast.includes('No room'));
 drag('Bench '+(i+1),-400,900);assert.deepEqual([a.x,a.y],[0,8],'Pieces stay in the room');
 drag('Bench '+(i+1),50,-60,true);assert.deepEqual([a.x,a.y],[0,8]);assert.equal(arranging.at,null);
 // Rugs slide under furniture, and the window never leaves the wall.
 let m=piece('moss');drag('Moss rug '+(m+1),-4*18,4*g.th);assert.deepEqual([roomNow().items[m].x,roomNow().items[m].y],[0,7]);
 let w=piece('window');drag('Window '+(w+1),36,120);assert.deepEqual([roomNow().items[w].x,roomNow().items[w].y],[5,-1]);
 arranging.pick=piece('fern');let [x,y]=cellPoint(8,6);floorTap(x,y-4);assert.deepEqual([roomNow().items[piece('fern')].x,roomNow().items[piece('fern')].y],[8,6]);
 assert(floorKey('ArrowUp'));assert.equal(roomNow().items[piece('fern')].y,5);assert(floorKey('Escape'));assert.equal(arranging.pick,-1);assert(floorKey('Escape'));assert.equal(arranging,null);assert(!floorKey('Escape'));ok();
 startArranging();for(let j=0;j<30;j++){arranging.pick=piece('fern');movePiece(arranging.pick,j%2?8:9,5)}assert(arranging.undo.length<=12);while(arranging.undo.length)undoRoom();ok();
 // A turned rug swaps its sides and refuses to turn into another.
 let r=roomNow();r.items=[{k:'runner',x:6,y:0}];arranging.pick=0;turnPiece();assert.deepEqual(copy(pieceSize(r.items[0])),[1,4]);r.items.push({k:'moss',x:7,y:0});assert(pieceFits(r.items,r.items[1],1));arranging.pick=0;turnPiece();assert.equal(r.items[0].f,true);assert(toast.includes('No room to turn'));
 // Selling clears undo, so nothing can be brought back after it is sold.
 state.interior.owned={...state.interior.owned,stool:1,runner:1};r.items.push({k:'stool',x:0,y:0});arranging.pick=2;storePiece();sellPiece('stool');assert.equal(arranging.undo.length,0);ok()}
 console.log('Dragging, limits, undo, keyboard and turned rugs passed');
 // ---- Rooms open in order, at the right rank and price.
 {let d=floorOpen({coins:1000,rep:0});changeRoom(1);assert(sees('Needs shop rank 2'));let c=state.coins;tap('Needs shop rank 2');assert.equal(state.coins,c);assert.equal(d.rooms.length,1);state.xp=starXP(3);state.coins=100;tap('Open the sun room');assert.equal(d.rooms.length,1);assert(toast.includes('150 more'));
 state.coins=1000;tap('Open the sun room');assert.equal(state.coins,750);assert.equal(d.rooms.length,2);assert.equal(roomNow().paper,5);openRoom();assert.equal(state.coins,750);ok();
 changeRoom(1);assert.equal(roomID,2);changeRoom(1);assert.equal(roomID,2);tap('Back to sun room');assert.equal(roomID,1);tap('Previous room');assert.equal(roomID,0);
 // A swipe changes room, a short slide does not, and arranging never swipes.
 let e=x=>({pointerId:1,button:0,preventDefault(){},clientX:x,clientY:600});let swipe=(a,b)=>{draw();canvas.onpointerdown(e(a));canvas.onpointermove(e(b));canvas.onpointerup(e(b))};
 roomNow().items=[];folk=[];swipe(300,120);assert.equal(roomID,1);swipe(120,300);assert.equal(roomID,0);swipe(200,230);assert.equal(roomID,0);startArranging();swipe(300,120);assert.equal(roomID,0);arranging=null}
 // Each room keeps its own look. Locked styles are skipped.
 {let d=floorOpen({rep:0});startArranging();state.looks=[];state.coins=5000;for(let g of [1,2])for(let k=1;k<6;k++){let done=takeLook(g,k,roomNow());assert.equal(!!done,lookRank(g,k)<=1);ok()}state.xp=starXP(18);let a=new Set,b=new Set;for(let k=0;k<6;k++){takeLook(1,k,roomNow());takeLook(2,k,roomNow());a.add(roomNow().paper);b.add(roomNow().floor);draw()}assert.equal(a.size,6);assert.equal(b.size,6);assert.equal(shopData().styles[1],0,'The bays keep their wallpaper')}
 console.log('Rooms, swiping and styles passed');
 // ---- Mabel walks round furniture and never through it.
 {let d=floorOpen({coins:99999});for(let k of ['books','stove','fountain','pen','palm','tub','armchair'])buyPiece(k);arranging=null;let r=roomNow();folk=[];T=10;draw();let m=folk.find(f=>f.id===KEEPER);assert(m);
 for(let j=0;j<ROOM_D;j++)for(let i=0;i<ROOM_W;i++){let [x,y]=cellPoint(i,j);floorTap(x,y-4);for(let q=0;q<140&&m.path.length;q++){T+=.05;draw();assert(!blocked(r,round(m.x),round(m.y)),'Mabel is on open floor')}assert(!m.path.length);if(!blocked(r,i,j)&&walkTo({...m,x:4,y:8},i,j).length)assert.deepEqual([m.x,m.y],[i,j])}
 // Boxed in, she stays put and nothing breaks.
 r.items=[];Object.assign(m,{x:4,y:4,path:[]});for(let [x,y] of [[3,4],[5,4],[4,3],[4,5]])r.items.push({k:'stool',x,y});floorTap(...cellPoint(9,8));assert.equal(m.path.length,0);T+=.05;draw();
 // Something put down on top of her moves her aside.
 r.items.push({k:'stool',x:4,y:4});T+=.05;draw();assert(!blocked(r,m.x,m.y));
 let s=r.items[0];usePiece(s);for(let q=0;q<200;q++){T+=.05;draw()}assert(m.sit&&m.seat===s,'Mabel sits down');floorTap(...cellPoint(9,8));assert(!m.sit)}
 // A full room still leaves everyone somewhere to stand.
 {floorOpen();let r=roomNow();r.items=[];for(let y=0;y<9;y++)for(let x=0;x<10;x++)r.items.push({k:'stool',x,y});folk=[];for(let i=0;i<40;i++){T+=.1;draw()}assert.equal(shinyAt(),null)}
 console.log('Walking, sitting and crowded rooms passed');
 // ---- Visitors come in, wander, can be served here, and leave.
 {floorOpen();let t=tank(),p=makePet({...rollCritter('Woodlouse'),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0},clock);Object.assign(p,{name:'Fern',born:noon-3*DAY});t.pet=p;entry(p);routine(t,p);initLife(p);
 let s=refreshStreet(clock);s.next=0;s.turn=0;folk=[];for(let i=0;i<900;i++){T+=.1;draw();let f=folk.find(f=>f.id===0);assert(f);assert(!blocked(roomNow(),round(f.x),round(f.y)))}
 assert(folk.find(f=>f.id===0).room===0);tap('Talk to Poppy');assert.equal(panel,'visitor');tap(jobFor(0,t).answer);assert.equal(s.served,1);dismiss();assert.equal(caller(),-1);
 s.regulars[0]=0;for(let i=0;i<200;i++){T+=.1;draw()}assert(!folk.some(f=>f.id===0),'Poppy went home');
 // Someone helped before may browse, by day only.
 s.regulars=[0,0,1,0,0,0];let seen=0;for(let i=0;i<9;i++){clock=noon+i*6e5;let b=browser();if(b){seen++;assert.equal(b.id,2)}}assert(seen>=5&&seen<9);clock=noon+11*HR;assert.equal(browser(),null);clock=noon}
 // A cosier shop pays a little more, and the offer always matches the payment.
 for(let [n,tip] of [[0,0],[7,0],[8,1],[18,1],[19,2],[30,2]]){
 let d=floorOpen();d.rooms.push({paper:0,floor:0,items:[]},{paper:0,floor:0,items:[]});d.rooms[0].items=[];roomID=0;for(let k of pieces.slice(0,n)){d.owned[k]=1;for(let r of d.rooms){let at=freeSpot(r,k);if(at){r.items.push({k,...at});break}}}ok();assert.equal(cosyScore(),n);assert.equal(cosyTip(),tip,n+' pieces');
 let t=tank(),p=makePet({...rollCritter('Cricket'),breed:0,stats:[8,2,3,4,5]},clock);Object.assign(p,{name:'Fern',born:noon-3*DAY});t.pet=p;entry(p);routine(t,p);initLife(p);let s=refreshStreet(clock);s.next=0;s.turn=0;meetCustomer();let c=state.coins;assert(sees('+'+(13+WELCOME+tip)+' coins'));tap(jobFor(0,t).answer);assert.equal(state.coins,c+13+WELCOME+tip);dismiss()
 }
 {let d=floorOpen();d.owned.stool=5;d.rooms[0].items=[0,1,2,3,4].map(x=>({k:'stool',x,y:3}));assert.equal(cosyScore(),1,'Copies count once');show('cosy');assert(sees('1 different piece on show'))}
 console.log('Visitors, browsers and cosy tips passed');
 // ---- One shiny find a day, in one open room.
 {let d=floorOpen();d.rooms.push({paper:0,floor:0,items:[]},{paper:0,floor:0,items:[]});let rooms=new Set;
 for(let day=0;day<14;day++){clock=noon+day*DAY;let at=[0,1,2].filter(i=>shinyAt(i));assert.equal(at.length,1);rooms.add(at[0]);roomID=at[0];folk=[];let c=state.coins;tap('Something shiny');assert.equal(state.coins,c+4);takeShiny();assert.equal(state.coins,c+4);assert(!has('Something shiny'));ok()}assert(rooms.size===3);clock=noon}
 // Things do what their descriptions say.
 {let d=floorOpen({coins:99999});let r=roomNow();r.items=[];for(let k of pieces)d.owned[k]=1;let put=k=>{r.items=[];r.items.push({k,...freeSpot(r,k)});arranging=null;panel='';folk=[];draw();return r.items[0]};
 for(let k of ['lamp','stove']){let a=put(k);tap(shopPieces[k][0]);assert.equal(a.off,true);ok();tap(shopPieces[k][0]);assert(!a.off);ok()}
 for(let [k,p] of [['books','book'],['finds','finds'],['chart','status'],['table','jars']]){put(k);tap(shopPieces[k][0]);assert.equal(panel,p);dismiss();assert.equal(scene,'floor')}
 put('clock');tap('Clock');assert(toast.includes('12:00'));put('music');tap('Music box');assert(tuneUntil>T);draw();tap('Music box');assert.equal(tuneUntil,0);
 for(let k of pieces)if(pieceLayer({k})&&!['books','finds','chart','table'].includes(k)){put(k);tap(shopPieces[k][0]);assert.equal(panel,'',k)}
 let t=tank(),p=makePet({...rollCritter('Frog'),breed:0},clock);Object.assign(p,{name:'Fern',born:noon-3*DAY});t.pet=p;entry(p);routine(t,p);initLife(p);put('pen');tap('Playpen');assert(toast.includes('wander'));clock=noon+11*HR;draw();tap('Playpen');assert(toast.includes('asleep'));clock=noon}
 console.log('Daily find and every use passed');
 // ---- Damaged saves are refused, and good ones come back exactly.
 {let d=floorOpen({coins:9999});buyPiece('books');buyPiece('runner');turnPiece();ok();let s=copy(state),bad=f=>{let q=copy(s);f(q.interior);assert(!valid(q),String(f))};
 for(let f of [d=>d.rooms=[],d=>d.rooms=null,d=>d.rooms[0].paper=7,d=>d.rooms[0].floor=-1,d=>d.rooms[0].items[0].k='throne',d=>d.rooms[0].items[0].k='constructor',d=>d.rooms[0].items[1].x=9,d=>d.rooms[0].items[1].x=.5,d=>d.rooms[0].items[0].y=2,d=>d.rooms[0].items[2].y=-1,d=>Object.assign(d.rooms[0].items[2],{x:6,y:0}),d=>d.owned.books=0,d=>d.owned.throne=1,d=>d.owned.books='1',d=>d.found=3,d=>d.rooms[0].items[0].f=1,d=>d.rooms[0].items[0].off='x',d=>d.rooms=Array(4).fill({paper:0,floor:0,items:[]}),d=>d.rooms[0].items.push(null),d=>delete d.owned])bad(f);
 {let q=copy(s);q.interior='x';assert(!valid(q))}
 save();let q=JSON.parse(localStorage.getItem('tinyHabitat.v1'));assert.deepEqual(q.interior,s.interior);reset(copy(s));assert.deepEqual(copy(state.interior),s.interior);assert.equal(scene,'home')}
 {let d=floorOpen();let real=JSON.stringify(state.interior);beginPractice();visitCounter();openFloor();dismiss();startArranging();arranging.pick=0;storePiece();endPractice();assert.equal(JSON.stringify(state.interior),real,'Practice leaves the shop alone')}
 // ---- Every screen fits at every size, by day and night, in the rain and after dark.
 let count=0;
 for(let [w,h] of sizes)for(let at of [noon,noon+11*HR,noon-5*HR]){
 innerWidth=w;innerHeight=h;let d=floorOpen({coins:99999});clock=at;resize();let g=floorPlan();assert(g.y-g.top>=80&&g.y-g.top<=170,'Wall height '+(g.y-g.top)+' at '+w+' by '+h);assert(g.base<=H-46);
 d.rooms.push({paper:5,floor:4,items:[]},{paper:4,floor:5,items:[]});for(let k of pieces){d.owned[k]=2;for(let r of d.rooms){let at=freeSpot(r,k);if(at){r.items.push({k,...at});break}}}
 for(roomID=0;roomID<3;roomID++){folk=[];arranging=null;layout();startArranging();layout();for(arranging.pick=0;arranging.pick<roomNow().items.length;arranging.pick++){layout();count++}arranging.pick=-1;openFloorShop(6);layout();dismiss();show('cosy');layout();dismiss();arranging=null}
 roomID=0;for(furnishTab=0;furnishTab<5;furnishTab++)for(let k of pieces.filter(k=>shopPieces[k][5]===furnishTab)){furnishPick=k;show('furnish');layout()}dismiss();show('newfloor');layout();dismiss();show('front');layout();dismiss();visitCounter();layout();
 state.interior.rooms.length=1;openFloor();changeRoom(1);layout();state.xp=starXP(0);layout();state.xp=starXP(0);roomID=0;for(furnishTab=0;furnishTab<5;furnishTab++){furnishPick=pieces.find(k=>shopPieces[k][5]===furnishTab);show('furnish');layout()}dismiss()
 }
 innerWidth=390;innerHeight=844;resize();
 console.log(count+' arranged views, damaged saves, practice and seven sizes passed')
}
