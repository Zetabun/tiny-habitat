// Run with node phase750.cjs. Wider rooms, the view that follows the keeper, and the live bait on the table.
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
 const g0=el0(),has=l=>{draw();return hits.some(h=>h.label===l)},page0=()=>shelfPage(aisleItems(tab),8,storePage).items;
 function el0(){return document.querySelector().getContext()}
 const copy=o=>JSON.parse(JSON.stringify(o)),ok=()=>assert(valid(copy(state)),'state is valid'),quiet=()=>{panel=tool='';until=0;zoom=null;scene='home';state.ribbons=[];lull=clock+59000;if(state.moon)state.moon.news=[];if(state.cards)state.cards.news=[]};
 function home(k,name){let t=newTank(clock),p=makePet({...rollCritter(k),grown:true,seed:1,moonlit:false},clock-9*DAY);p.name=name;p.feeds=4;t.pet=p;t.ever=true;t.step=8;if(isFish(k)){t.water=1;if(isSea(k))t.salt=true}routine(t,p);initLife(p);for(let i=0;i<20;i++)t.cells[i]={g:'soil'};t.chores=[];return t}
 // One tank for each kind named, all looked after, with the sets already introduced.
 function shop(...list){clock=noon;state=blank(clock);state.muted=true;state.coins=300;state.keeper={name:'Robin',man:true};state.slots=6;state.known=['Snail','Frog','Hedgehog','Cricket','Gecko','Perch','Minnow','Toad'];state.temps=2;delete state.menus;state.wild={...wildStock(),trips:9};state.homes={news:[]};shopData().regulars=[1,1,1,0,0,0];shopData().next=clock+9e5;state.intro={toys:clock,snaps:clock,fair:clock,sets:clock};for(let [i,k] of list.entries())state.tanks.push(home(k,['Moss','Dot','Nutmeg','Pip','Bartholomew1'][i]));game=absence=practice=null;watching=false;T=5;coinSpot=null;sliding=null;quiet();return state.tanks[0]}
 // The shop floor with only the pieces given, the keeper standing still, and nobody else about.
 function room(r={},items=[]){shop('Snail','Frog');state.coins=2000;state.xp=starXP(12);let d=interiorData();d.sized=true;folk=[];camX=0;camFree=false;camSnap=true;camGo=null;arranging=null;roomSlide=null;openFloor();panel='';let q=roomNow();q.items=q.items.filter(a=>builtIn(a.k)).concat(items);Object.assign(q,r);for(let a of items)d.owned[a.k]=9;shopData().next=clock+9e6;draw();return q}
 const step=(n=60,dt=.05)=>{for(let i=0;i<n;i++){T+=dt;draw()}},me=()=>folk.find(f=>f.id===KEEPER),walk=(x,y)=>{let m=me();m.path=walkTo(m,x,y);assert(m.path.length,'A way to '+[x,y]);step(200);assert.deepEqual([round(m.x),round(m.y)],[x,y])};
 const ev=(x,y)=>({pointerId:1,button:0,preventDefault(){},clientX:(x+.5)*innerWidth/W,clientY:(y+.5)*innerHeight/H});
 // A drag in small steps, with the pointer left down if asked.
 const drag=(a,b,hold)=>{draw();canvas.onpointerdown(ev(...a));for(let i=1;i<=6;i++)canvas.onpointermove(ev(a[0]+(b[0]-a[0])*i/6,a[1]+(b[1]-a[1])*i/6));if(!hold)canvas.onpointerup(ev(...b))};
 every(()=>{});
 // ---- Making a room wider: price, rank, both steps, every room, and nothing lost.
 {let r=room(),d=state.interior;assert.equal(roomWide(r),10);delete d.sized;state.xp=starXP(3);assert(sizeNew());draw();startArranging();tap('Size');assert.equal(panel,'roomsize');assert(!sizeNew());every(layout);assert(sees('10 tiles wide'));let pieces=copy(r.items);
 state.xp=starXP(0);assert(!widenRoom(0));assert(sees('Rank 2'));state.xp=starXP(3);state.coins=249;tap('Extend shop floor');assert.equal(r.wide,undefined);assert.equal(state.coins,249);state.coins=250;tap('Extend shop floor');assert.equal(r.wide,1);assert.equal(state.coins,0);assert.deepEqual(copy(r.items),pieces);ok();
 state.coins=900;assert(!widenRoom(0),'The second step needs rank 4');state.xp=starXP(9);assert(widenRoom(0));assert.equal(state.coins,450);assert.equal(roomWide(r),20);assert(!widenRoom(0));assert.equal(state.coins,450);assert(sees('As wide as it goes'));
 d.rooms.push({paper:5,floor:4,items:[]},{paper:4,floor:5,items:[]});state.coins=999;assert(widenRoom(1));assert(widenRoom(2));assert.equal(state.coins,499);every(layout);ok();dismiss();assert(!arranging||panel==='');
 openFloorShop(1);every(layout);tap('Size');assert.equal(panel,'roomsize');tap('Done');assert.equal(panel,'furnish');quiet();console.log('Extending passed')}
 // ---- A room of the first size never moves. A wide one follows the keeper and stops at both walls.
 {room();walk(9,5);assert.equal(camX,0);room({wide:2});draw();assert.equal(camMax(),180);walk(0,5);assert.equal(camX,0);let last=0;let m=me();m.path=walkTo(m,19,5);for(let i=0;i<260;i++){T+=.05;draw();assert(camX>=last-.01&&camX-last<16,'It glides');last=camX;let [x]=cellPoint(m.x,m.y);assert(abs(x-X)<=90,'The keeper stays in view')}
 assert.equal(camX,180);every(()=>{layout();for(let h of hits)if(h.drag==='floor')assert(h.x>=X-92&&h.x+h.w<=X+92,h.label)});for(let x of [0,7,13,19]){walk(x,6);let [u,v]=cellPoint(x,6);assert.deepEqual(copy(cellAt(u,v-2)),[x,6])}
 let [u,v]=cellPoint(15,4);floorTap(u,v-3);step(160);assert.deepEqual([round(me().x),round(me().y)],[15,4],'A tap goes to the tile under the finger');console.log('Following passed')}
 // ---- A drag looks around without walking, and only changes room when there is nowhere left to go.
 {let r=room({wide:1});state.interior.rooms.push({paper:5,floor:4,items:[]});walk(1,6);assert.equal(camX,0);let y=floorPlan().y+60;drag([X+50,y],[X-10,y]);assert.equal(camX,60);assert.equal(roomID,0);assert.equal(me().path.length,0);step(40);assert.equal(camX,60,'It stays where it was left');
 drag([X+70,y],[X-60,y]);assert.equal(camX,90);assert.equal(roomID,0);drag([X+50,y],[X-40,y]);assert.equal(roomID,1,'At the wall it goes next door');step(20);drag([X-40,y],[X+50,y]);assert.equal(roomID,0);
 step(20);floorKey('ArrowLeft');step(120);let [x]=cellPoint(me().x,me().y);assert(abs(x-X)<=90,'Walking brings the view back');console.log('Looking around passed')}
 // ---- Arranging: every tile of a wide room can be used, and dragging to the side brings the rest into view.
 {let r=room({wide:2},[{k:'stool',x:5,y:5}]);draw();startArranging();let i=r.items.length-1;arranging.pick=i;draw();let [x,y]=cellPoint(5,5);drag([x,y-6],[X+80,y-6],true);step(70);assert.equal(camX,180);canvas.onpointerup(ev(X+80,y-6));assert.equal(r.items[i].x,19);ok();draw();assert(hits.some(h=>h.piece===i));
 arranging.pick=-1;drag([X-40,y+20],[X+70,y+20]);assert.equal(camX,70);assert.equal(r.items[i].x,19);step(10);assert.equal(camX,70);drag([X-60,y+20],[X+80,y+20]);assert.equal(camX,0);draw();assert(!hits.some(h=>h.piece===i),'Out of view it cannot be tapped');every(layout);
 undoRoom();assert.equal(r.items[i].x,5);ok();arranging=null;
 r=room({wide:2});state.interior.owned.lamp=3;camX=180;camFree=true;placePiece('lamp');assert(r.items.at(-1).x>10,'A new piece goes where you are looking');r=room({},[{k:'stool',x:9,y:5}]);assert(!pieceFits(r,{k:'stool',x:10,y:5}));r.wide=1;assert(pieceFits(r,{k:'stool',x:14,y:5}));assert(!pieceFits(r,{k:'stool',x:15,y:5}));console.log('Arranging passed')}
 // ---- Visitors use the whole width, and one out of view is pointed out.
 {let r=room({wide:2});let s=shopData();s.next=0;s.turn=0;refreshStreet(clock);step(300);assert.equal(caller(),0);let f=folk.find(q=>q.id===0);assert(f);walk(19,6);step(60);let [x]=cellPoint(f.x,f.y);assert(x<X-88,'The shelf is out of view');assert(has('Look along the room'));assert(!has('Talk to '+locals[0][0]));every(layout);tap('Look along the room');step(60);assert(has('Talk to '+locals[0][0]));
 r=room({wide:2});assert(state.tanks.length);let at=shelfSpot();assert.equal(at.room,0);r.items.find(a=>a.k==='bays').x=15;walk(19,6);step(30);let q=shelfMiddle();assert(abs(q.x-X)<90);changeView('bays');zoom=null;assert.equal(scene,'bays');backToFloor();zoom=null;draw();assert(abs(me().x-19)<1);console.log('Visitors passed')}
 // ---- The table: jars and cuttings before bait opens, then the real bait, and it can be changed back.
 {let r=room({},[{k:'table',x:5,y:2}]),a=r.items.at(-1),real=menuShut,shut=true,shown=[],pot=baitPot;baitPot=(...q)=>{shown.push(q[0]);return pot(...q)};menuShut=k=>k==='Bait'?shut&&'Later':real(k);draw();assert.equal(shown.length,0);usePiece(a);assert.equal(panel,'');shut=false;insectary();for(let jar of [[0,0,0],[1,2,3],[12,0,40]]){state.insects.jar=jar;shown=[];draw();assert.deepEqual(shown,[0,1,2])}
 tap('Table');assert.equal(panel,'jars');every(layout);dismiss();startArranging();arranging.pick=r.items.indexOf(a);draw();assert(sees('Show'));tap('Turn');assert.equal(a.off,true);ok();shown=[];draw();assert.equal(shown.length,0);tap('Turn');assert.equal(a.off,undefined);undoRoom();ok();arranging=null;menuShut=real;baitPot=pot;console.log('Bait table passed')}
 // A new shop has the table for nothing.
 {shop('Snail');assert(interiorData().rooms[0].items.some(a=>a.k==='table'));assert.equal(starterPieces.table,1)}
 // ---- Every wall and floor in every width, at every size, by day and by night.
 {for(let wide of [undefined,1,2])for(let k=0;k<7;k++){let r=room({wide,paper:k,floor:k});if(!wide)delete r.wide;clock=noon+(k%2?10*36e5:0);camX=k*30;camFree=true;every(layout);clock=noon}console.log('Pictures passed')}
 // ---- Saves: without the new fields, with them, and damaged.
 {let r=room({wide:2},[{k:'stool',x:19,y:8}]);ok();let s=restoreWorld(copy(state));assert.equal(s.interior.rooms[0].wide,2);assert.equal(s.interior.rooms[0].items.at(-1).x,19);for(let bad of [0,3,-1,1.5,'2',true,[]]){let q=copy(state);q.interior.rooms[0].wide=bad;assert(!valid(q),String(bad))}
 let q=copy(state);delete q.interior.rooms[0].wide;assert(!valid(q),'A piece past the wall');q.interior.rooms[0].items.pop();delete q.interior.sized;assert(valid(q));assert.equal(roomWide(restoreWorld(q).interior.rooms[0]),10);q=copy(state);q.interior.sized=3;assert(!valid(q));console.log('Saves passed')}
 console.log('Phase 75 passed')
}
