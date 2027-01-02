// The shop floor: rooms, furniture, arranging, and people walking about.
function pieceInfo(k){return k==='bays'?bayShelf:k==='rack'?rackShelf:k==='sunshelf'?sunShelf:moonPieces[k]||giftPieces[k]||seasonPieces[k]||weekPieces[k]||plantPieces[k]||digPieces[k]||shopPieces[k]}
function pieceOwned(k,s=state){return digPieces[k]?+(dugCount(s)===digFinds.length):plantPieces[k]?+(plantsMet(s)===plantIds.length):weekPieces[k]?+!!s.weeks?.stamps[weekOfPiece(k)]:seasonPieces[k]?+(seasonGot(seasonKeys.indexOf(k),s)===4):giftPieces[k]?+(s.street?.yarn?.n[giftKeys.indexOf(k)]===4):moonPieces[k]?+(k==='telescope'?moonOpen(k,s):!!s.moon?.got.includes(k.slice(7))):s.interior?.owned[k]||0}
function newInterior(){
 return {rooms:[{paper:state.street?.styles[1]||0,floor:state.street?.styles[2]||0,items:firstLayout.map(a=>({...a}))}],owned:{...starterPieces},found:''}
}
// A turned rug swaps its sides. Everything else keeps its footprint.
function pieceSize(a){let [,,,w,d,tab]=pieceInfo(a.k);return tab===3&&a.f?[d,w]:[w,d]}
function pieceLayer(a){let q=pieceInfo(a.k);return q[5]===3?0:q[4]?1:2}
// Takes a room, or only its list of pieces for a room of the first size.
function pieceFits(r,a,skip=-1){
 let [w,d]=pieceSize(a),layer=pieceLayer(a),items=r.items||r;
 if(a.x<0||a.x+w>roomWide(r)||(layer===2?a.y!==-1:a.y<0||a.y+d>ROOM_D))return false;
 return items.every((b,i)=>{
 if(i===skip||pieceLayer(b)!==layer)return true;
 let [u,v]=pieceSize(b);return a.x+w<=b.x||b.x+u<=a.x||layer<2&&(a.y+d<=b.y||b.y+v<=a.y)
 })
}
function validInterior(s){
 let d=s.interior;if(d==null)return true;
 const nat=x=>Number.isSafeInteger(x)&&x>=0;
 if(typeof d!=='object'||!Array.isArray(d.rooms)||!d.rooms.length||d.rooms.length>interiorRooms.length||typeof d.found!=='string'||d.sized!=null&&d.sized!==true||!d.owned||typeof d.owned!=='object')return false;
 if(!Object.entries(d.owned).every(([k,n])=>Object.hasOwn(shopPieces,k)&&nat(n)&&n<=99))return false;
 let count={};
 return d.rooms.every((r,room)=>r&&(r.wide==null||r.wide===1||r.wide===2)&&nat(r.paper)&&r.paper<7&&nat(r.floor)&&r.floor<7&&Array.isArray(r.items)&&r.items.every(a=>a&&typeof a.k==='string'&&(a.k==='bays'||a.k==='rack'&&!!s.rack||a.k==='sunshelf'&&room===1&&!!s.sunny||Object.hasOwn(moonPieces,a.k)||Object.hasOwn(giftPieces,a.k)||Object.hasOwn(seasonPieces,a.k)||Object.hasOwn(weekPieces,a.k)||Object.hasOwn(plantPieces,a.k)||Object.hasOwn(digPieces,a.k)||Object.hasOwn(shopPieces,a.k))&&Number.isInteger(a.x)&&Number.isInteger(a.y)&&(a.f==null||a.f===true)&&(a.off==null||a.off===true)&&validHolder(a,s))&&r.items.every((a,i)=>{
 count[a.k]=(count[a.k]||0)+1;return pieceFits(r,a,i)
 }))&&Object.entries(count).every(([k,n])=>n<=(builtIn(k)?1:pieceOwned(k,s)))
}

// ---- The shop interior. Rooms hold shopPieces on a 10 by 9 grid, seen from the front.
// state.interior keeps the rooms, how many of each piece is owned and the day of the last shiny find.
let roomID=0,arranging=null,folk=[],floorStamp=0,tuneUntil=0,furnishTab=0,furnishPick='stool',roomSlide=null;
const wallpapers=['Timber','Herringbone','Berry leaf','Fern print','Sky stripe','Garden glass','Night sky'],floorings=['Pine','Chequer','Rose tiles','Slate','Grass mat','Parquet','Starlight'];
const paperRank=[1,1,2,3,2,2,1],floorRank=[1,1,2,3,2,3,1],furnishTabs=['Seats','Show','Plants','Rugs','Wall','Cards'];
function interiorData(){return state.interior??=newInterior()}
function roomNow(){return interiorData().rooms[roomID]}
function floorPlan(){
 let base=H-48,th=clamp(floor((base-128)/ROOM_D),16,22);
 return {top:36,base,th,y:base-th*ROOM_D,l:X-90-round(camX)}
}
function cellPoint(x,y){let g=floorPlan();return [g.l+round(18*(x+.5)),g.y+round(g.th*(y+1))-3]}
function cellAt(x,y){let g=floorPlan();return [clamp(floor((x-g.l)/18),0,roomWide(roomNow())-1),clamp(floor((y-g.y)/g.th),0,ROOM_D-1)]}
// ---- Looking along a wide room. The view stays as wide as ever, and camX is how far it has moved to the right.
// It follows the keeper. A drag along the floor looks around, until the keeper next walks into view.
let camX=0,camFree=false,camSnap=true,camGo=null;
const camMax=()=>18*(roomWide(roomNow())-ROOM_W);
function moveCam(dt){
 let end=camMax();if(!end){camX=0;camFree=camSnap=false;camGo=null;return}
 let ease=(to,v)=>{to=clamp(to,0,end);let d=to-camX;camX=abs(d)<.6||calmOn()?to:camX+d*min(1,dt*v);return camX===to};
 if(down?.drag==='floor'&&down.moved)return;
 if(arranging?.at&&down?.moved&&down.px!=null){
 let way=down.px>X+66?1:down.px<X-66?-1:0;if(way){camX=clamp(camX+way*dt*100,0,end);dragPiece(down,down.px,down.py)}return
 }
 if(camGo!=null){if(ease(camGo,7))camGo=null;return}
 let m=folk.find(f=>f.id===KEEPER&&f.room===roomID);if(!m||arranging){camX=clamp(camX,0,end);return}
 let at=18*(m.x+.5)-camX;if(camSnap){camX=clamp(camX+at-90,0,end);camSnap=camFree=false;return}
 if(camFree){if(!m.path.length||at<20||at>160)return;camFree=false}
 ease(at<72?camX+at-72:at>108?camX+at-108:camX,6)
}
function panRoom(d,x){if(!camMax()||panel)return;d.cam??=camX;if(!d.moved||abs(x-d.sx)<6)return;camX=clamp(d.cam-x+d.sx,0,camMax());camFree=true;camGo=null}
// Turns the view to a piece that has just been put somewhere out of sight.
function showSpot(a){let x=18*a.x+9*pieceSize(a)[0]-camX;if(camMax()&&(x<16||x>164)){camGo=x+camX-90;camFree=true}}
// Something to tap in the room. Only the part that can be seen counts.
function roomHit(s,x,y,w,h,fn,drag){
 if(camMax()){let b=min(x+w,X+92);x=max(x,X-92);w=b-x;if(w<4)return false}
 hit(s,x,y,w,h,fn,drag);return true
}
// Where a piece is drawn from: the middle of its front edge.
function piecePoint(a){
 let g=floorPlan(),[w,d]=pieceSize(a);
 return [g.l+18*a.x+9*w,a.y<0?g.y-58:g.y+g.th*(a.y+d)-2]
}
function pieceBox(a){
 let g=floorPlan(),[w,d]=pieceSize(a),[x,y]=piecePoint(a),l=g.l+18*a.x;
 if(a.y<0)return [l,y-18,18*w,37];
 if(pieceLayer(a)===0)return [l,g.y+g.th*a.y,18*w,g.th*d];
 if(builtIn(a.k)){let h=shelfHeight(a.k);return [l,y+1-h,18*w,h]}
 let h=max(g.th*d,{books:44,finds:44,palm:42,lamp:42,easel:38,armchair:31,music:36,stove:40,stand:40,fountain:44,pen:44,telescope:42,cardstand:34,cardcase:42,poppybook:32,idristub:36,theoboat:38,blossomtree:46,sunflowers:46,pumpkins:38,starfir:48,flutterhouse:48,owllamp:46,bughotel:44,pondtub:36}[a.k]||(moonPieces[a.k]?34:26));
 return [l,y+2-h,18*w,h]
}
// ---- How cosy it is. Each different piece on show counts once, so variety matters more than numbers.
const cosySteps=[4,8,13,19,26];
function cosyScore(){return new Set((state.interior?.rooms||[]).flatMap(r=>r.items.filter(a=>!builtIn(a.k)&&!moonPieces[a.k]).map(a=>a.k))).size}
function cosyLevel(){let n=cosyScore();return cosySteps.filter(a=>n>=a).length}
function cosyTip(){let n=cosyLevel();return n>=4?2:n>=2?1:0}
function hearts(x,y,n){for(let i=0;i<5;i++)spr('heart',x+i*10,y,1,false,i<n?{}:{r:'C',o:'D',i:'D',b:'B'})}
// ---- Pieces. Everything is drawn from the middle of its front edge upwards.
// ---- The tank shelf: the Tank bays screen in miniature, with the same rows in the same order: two tanks, the live bait and incubator, then the rest.
function shelfSpot(k='bays'){for(let [room,r] of (state.interior?.rooms||[]).entries()){let a=r.items.find(a=>a.k===k);if(a)return {room,a}}}
// Against the wall it reaches up to the nameplate and no further.
function shelfHeight(k='bays'){let g=floorPlan(),full=state.slots>4;return clamp(g.y+g.th-(k==='bays'?full?57:61:full?57:63),69,(full?100:94)+(k==='bays'?19:0))}
function shelfSpace(r,k='bays'){
 let list=[],wide=pieceSize({k})[0],side=(b,x)=>b.x<x+wide&&b.x+pieceSize(b)[0]>x;
 for(let y=0;y<ROOM_D;y++)for(let x=0;x<=roomWide(r)-wide;x++)if(pieceFits(r,{k,x,y})){
 // It is tall, so avoid hiding wall pieces and furniture, and keep the front and the doorway clear.
 let near=r.items.filter(b=>b.k!==k&&side(b,x)),hides=near.filter(b=>b.y<0?y<3:pieceLayer(b)&&b.y<y&&b.y>y-5).length;
 list.push([y*3+hides*20+near.filter(b=>pieceLayer(b)===1&&b.y===y+1).length*8+(y===ROOM_D-1?40:0)+min(x,roomWide(r)-wide-x),x,y])
 }
 let at=list.sort((a,b)=>a[0]-b[0])[0];return at&&{x:at[1],y:at[2]}
}
// Finds the shelf a place in shops furnished before it existed. Returns true when it has just arrived.
function settleShelf(){
 let d=interiorData();if(shelfSpot())return false;
 if(JSON.stringify(d.rooms[0].items)===layout12){d.rooms[0].items=[...firstLayout.map(a=>({...a})),{k:'moss',x:4,y:4}];return true}
 for(let r of d.rooms){let at=shelfSpace(r);if(at){r.items.push({k:'bays',...at});return true}}
 return false
}
// The rack stands beside the shelf when it can, or in the next room with space.
function settleSun(){
 if(!state.sunny||!sunRoomOpen()||shelfSpot('sunshelf'))return false;
 let r=state.interior.rooms[1],at=shelfSpace(r,'sunshelf');if(at)r.items.push({k:'sunshelf',...at});return !!at
}
function settleRack(){
 if(!state.rack||shelfSpot('rack'))return false;
 for(let r of interiorData().rooms){let at=shelfSpace(r,'rack');if(at){r.items.push({k:'rack',...at});return true}}
 return false
}
// Moves the shelf to the next open room with space, and follows it there.
function nextShelfRoom(k='bays'){let rooms=interiorData().rooms;for(let i=1;i<rooms.length;i++){let to=(roomID+i)%rooms.length;if(shelfSpace(rooms[to],k))return to}return -1}
function sendShelf(){
 let i=arranging.pick,a=roomNow().items[i];if(!builtIn(a?.k))return;if(a.k==='sunshelf')return notify('It stays by the glass in here');let to=nextShelfRoom(a.k);
 if(to<0)return notify(interiorData().rooms.length<2?'Open another room first':'The other rooms are full');
 let r=interiorData().rooms[to];roomNow().items.splice(i,1);Object.assign(a,shelfSpace(r,a.k));r.items.push(a);
 changeRoom(to-roomID);arranging={pick:r.items.indexOf(a),at:null,undo:[]};chime(700);save()
}
function shelfArt(x,y){
 let h=shelfHeight(),l=x-36,top=y+1-h,[base,dark,light]=swatches[pick(0)],full=state.slots>4,short=h<105,bait=short?13:15,less=h-bait-4,slim=full?floor((less-21)/3):short?9:13,tall=full?slim:floor((less-9-slim-12)/2),v=top+8;
 rect(l,top+3,72,h-3,'k');rect(l+2,top+5,68,h-7,'#42252c');
 for(let r=0;r<3;r++){
 let rh=r<2?tall:slim,plank=()=>{rect(l,v,72,4,'k');rect(l+1,v,70,3,base);rect(l+1,v,70,1,light);rect(l+1,v+2,70,1,dark);v+=4};for(let j=0;j<2;j++)bayCell(2*r+j,l+4+j*33,v,31,rh);
 v+=rh;plank();if(!r){baitCells(l+4,v,bait);v+=bait;plank()}
 }
 for(let u of [l,l+68]){rect(u,top+5,4,h-4,'k');rect(u+1,top+5,2,h-5,base);rect(u+1,top+5,1,h-5,light)}
 rect(l-2,top+1,76,5,'k');for(let i=0;i<12;i++){let u=l-1+i*6+(i>5?1:0);rect(u,top+2,6,4,i%2?'w':'l');rect(u,top+2,6,1,i%2?'h':'m');rect(u+1,top+6,4,2,i%2?'w':'l');rect(u+1,top+8,4,1,'k')}
 vine(l-1,top+8,13,38);vine(l+72,top+8,9,304)
}
// The live bait and the incubator, painted by the same code as on the Bays shelf at half the size.
function baitCells(x,y,h){
 let cups=state.incubator,shut=menuShut('Bait'),w=cups?20:31,half=(u,wide,fn)=>{ctx.save();ctx.translate?.(u,y);ctx.scale?.(.5,.5);fine(max(1,grain/2),()=>fn(wide*2,h*2));ctx.restore()};
 rect(x,y,64,h,'#42252c');
 for(let j=0;j<2;j++){
 let u=x+j*(64-w);
 if(shut){rect(u,y,w,h,'k');rect(u+1,y+1,w-2,h-1,'c');rect(u+1,y+1,w-2,1,'d');rect(u+3,y+3,w-6,h-5,'#7d4632');spr('lock',u+floor(w/2),y+floor(h/2)+1);continue}
 let b=state.insects?.beds[j];half(u,w,(a,c)=>bedGlass(b,2,1,a-4,c-3))
 }
 if(!cups)return;
 half(x+22,20,(a,c)=>cupGlass(cups,1,1,a-2,c-3));let call=eggCall();if(call&&floor(T*2)%2)rect(x+38,y+1,3,3,call.s.on?'y':'r')
}
function bayCell(i,x,y,w,h){
 let t=state.tanks[shelfTank(i)],cx=x+floor(w/2),own=i<state.slots,ready=bayReady(i);
 rect(x,y,w,h,'#42252c');
 if(h<17){
 // The bottom row is a cupboard until its bays can be opened.
 rect(x,y,w,h,'k');rect(x+1,y+1,w-2,h-1,'c');rect(x+1,y+1,w-2,1,'d');rect(x+3,y+3,w-6,h-5,'#7d4632');rect(x+3,y+3,w-6,1,'b');spr('lock',cx,y+floor(h/2)+1);return
 }
 if(t)return sideTank(t,x+1,y+3,w-2,h-3);
 let v=y+3,q=h-3;rect(x+1,v,w-2,q,'k');rect(x+2,v+4,w-4,q-6,own||ready?'#8fc4bd':'#3a3644');rect(x+3,v+5,1,q-9,own||ready?'w':'#5a5566');rect(x+1,v+1,w-2,2,own?'a':'#2b2735');
 if(own)txt('+',cx+1,v+floor(q/2)-3,'w');else spr(ready?'leaf':'lock',cx,v+floor(q/2)+1)
}
// A tank from the front, as in a pet shop: lit hood, ground, a few of its real plants and whoever lives there.
// Everything inside is drawn small, so the tank looks as roomy as it is. The canvas is finer here (setGrain in input.js).
const sideOrder=['log','burrow','castle','shell','driftwood','branch','slab','heather','thrift','kelp','coral','oldwall','applebox','reeds','flower','lily','grass','rock','moss','leaves','twigs'];
function sideSize(){return grain===3?2/3:grain===2?1/2:1}
// What stands in a tank: one of each kind first, then more of the same, back row first.
function sidePlants(t,n){
 let all=t.cells.map((a,i)=>i).filter(i=>{let o=t.cells[i].o;return o&&o!=='pond'&&sprites[o]&&!['water','dish','bowl'].includes(o)}),rank=i=>{let q=sideOrder.indexOf(t.cells[i].o);return q<0?0:q},seen=new Set(),first=[],rest=[];
 for(let i of all.sort((a,b)=>rank(a)-rank(b)||a-b)){let o=t.cells[i].o;(seen.has(o)?rest:first).push(i);seen.add(o)}
 return [...first,...rest].slice(0,n).sort((a,b)=>a-b)
}
function sideTank(t,x,y,w,h){
 let c=stats(t),wide=w-4,l=x+2,top=y+5,deep=h-8,ground=max(6,round(deep*.3)),floorY=top+deep-ground,sandy=c.sand>c.soil,wet=c.moist>=5,warn=bayAlert(t),s=sideSize(),small=fn=>fine(s<1?grain:1,fn),cols=t.cells.length>64?12:8,rows=t.cells.length/cols,lowBy=i=>floorY+2+round(tileRow[i]/(rows-1)*(ground-5));
 let [back,far,earth,crust]=t.water?['#8fd0d6','#5fb0bf','#8a7d6c','#c4b596']:sandy?['#f0cf8e','#dba65f','#c98c4c','#f3d591']:wet?['#7fcac1','#3f8f86','#5b3a32','#4f9a55']:['#a9d6a2','#5da36b','#6b4230','#6fb356'];
 let pond=t.cells.findIndex(a=>a.o==='pond'),full=pond>=0&&t.cells[pond].w>=6,plants=sidePlants(t,wide>40?12:8);
 // The ground and the plants are the same picture until something is planted, watered or moved.
 let look=['side',w,h,s,back,earth,t.water?floor(T*1.5)%wide:0,pond,full&&round(sin(T)),plants.map(i=>i+t.cells[i].o)].join();
 copyOf(look,[x,y-4,w,h+4],()=>fine(1,()=>{
 rect(x,y,w,h,'k');rect(l,top,wide,deep,back);rect(l,top,wide,2,'w');alpha(.4,()=>rect(l,top+2,wide,3,'w'));
 ctx.save();ctx.beginPath();ctx.rect(l,top,wide,deep);ctx.clip();
 if(t.water){alpha(.35,()=>rect(l,top+round(deep*.45),wide,deep,far));rect(l,top,wide,4,'#d9f3ea');rect(l,top+4,wide,1,'w');for(let i=0;i<3;i++)rect(l+(i*13+floor(T*1.5))%wide,top+5,4,1,'#c9f1f0')}
 else for(let i=0;i<wide;i+=5)oval(l+i+1,floorY,4,3+(i*7+w)%4,far);
 rect(l,floorY,wide,ground,earth);rect(l,floorY,wide,2,crust);for(let i=0;i<wide/3;i++)dot(l+(i*11+3)%wide,floorY+3+(i*5)%max(1,ground-3),i%3?'k':'d');
 if(pond>=0){let px,q=round(wide*.44);px=tileCol[pond]<4?l:l+wide-q;rect(px,floorY,q,ground-1,full?'z':'#4a4a5a');if(full){rect(px,floorY,q,1,'w');rect(px+2+round(sin(T)*1),floorY+2,5,1,'q')}}
 // Each stands where it does in the tank, from left to right and back to front.
 for(let i of plants){let k=t.cells[i].o,tall=sprites[k].length*s,u=l+round((tileCol[i]+.5)*wide/cols),v=t.water&&surfaceTile(i)?top+5:lowBy(i);small(()=>spr(k,u,v-(t.water&&surfaceTile(i)?0:tall/2-1),s))}
 ctx.restore()
 }));
 ctx.save();ctx.beginPath();ctx.rect(l,top,wide,deep);ctx.clip();
 if(c.lamp){rect(l+wide-9,top,1,3,'k');rect(l+wide-12,top+3,7,3,'r');rect(l+wide-11,top+6,5,1,'g');alpha(.25,()=>{for(let j=0;j<deep-ground-4;j++)rect(l+wide-11-floor(j/3),top+7+j,5+2*floor(j/3),1,'g')})}
 for(let v of viewsOf(t)){
 let m=motion(v,false);if(m.under&&v.host)continue;let p=v.pet,rows=sprites[idOf(p)]||[],half=Math.ceil((rows[0]?.length||14)*s/2),tall=rows.length*s/2;
 let q=area(t),u=clamp(l+round((m.x-q.l-12)*wide/(q.w-24)),l+min(half,floor(wide/2)),l+wide-min(half,floor(wide/2))),low=floorY+3+round((m.y-q.top-11)/(q.h-20)*(ground-4)),up=profileOf(p.kind).mode==='fly'&&!m.sleep?deep*.3+sin(T*2)*2:m.lift/4;
 if(m.under){small(()=>moundArt(u,floorY,sandyAt(t,moundTile(t)),s<1?.45:.7));txt('z',u+4,max(top+1,floorY-13),'w');continue}
 if(t.water){let roof=poolRoof(t);low=top+7+tall+round(clamp((m.y-roof)/(q.top+q.h-roof),0,1)*(deep-10-2*tall))+tall;up=0}
 else if(s<1)small(()=>oval(u,low,max(2,half-1),1,'#24152f55'));
 let mid=max(top+1+tall,low-tall-up);small(()=>petSprite(p,u,mid,s,m.flip,{},m.sleep));
 if(m.sleep)small(()=>{let a=u+half-1,b=mid-tall-3;rect(a,b,2.5,s,'k');rect(a+1.5,b+s,s,s,'k');rect(a+1,b+2*s,s,s,'k');rect(a+.5,b+3*s,s,s,'k');rect(a,b+4*s,2.5,s,'k')})
 }
 if(lampLit(t))for(let k of [1,.6])alpha(.13,()=>{for(let j=0;j<deep;j++){let q=round((3+wide*.36*j/deep)*k);rect(l+round(wide/2)-q,top+j,2*q,1,'x')}});
 if(moonAtHome(t)&&clockPhase()==='Night'){for(let q of [11,6])alpha(.16,()=>{for(let j=0;j<deep;j++)rect(l+wide-8-floor(j*.5)-q,top+j,q+floor(j*.3),1,'#cfdcff')});for(let i=0;i<5;i++)if(sin(T*2.3+i*1.8)>0)dot(l+3+(i*13)%(wide-5),top+4+(i*7)%max(1,deep-8),i%2?'x':'w')}
 ctx.restore();
 rect(x-1,y,w+2,4,'k');rect(x,y+1,w,2,'a');rect(x,y+1,w,1,'t');rect(x+3,y+4,w-6,1,'h');
 for(let u of [x+1,x+w-2])rect(u,y+4,1,h-6,'u');rect(x,y+h-3,w,3,'k');rect(x+1,y+h-2,w-2,1,'n');
 alpha(.55,()=>{line(x+6,top+2,x+3,top+8,'w',1);line(x+9,top+2,x+5,top+10,'w',1)});
 if(warn&&!arranging){let bad=urgent(warn[1]);if(s<1)small(()=>{frame(x+w-8,y-2,10,10,bad?'r':'h',bad?'b':'d',bad?'o':'w',2);spr(warn[0],x+w-3,y+3,s)});else{frame(x+w-11,y-3,13,13,bad?'r':'h',bad?'b':'d',bad?'o':'w',2);spr(warn[0],x+w-4,y+4)}}
}
function legs(x,y,w,h,c='c'){for(let d of [-1,1]){let u=x+d*w-(d>0?3:0);rect(u-1,y-h,5,h+1,'k');rect(u,y-h,3,h,c);rect(u,y-h,1,h,'e')}}
function newestPhoto(){return photoList().filter(q=>q.data).sort((a,b)=>b.when-a.when)[0]}
function photoIn(x,y,w,h){
 let pic=newestPhoto();rect(x,y,w,h,'x');
 if(pic){if(!prints.has(pic.data)){let img=new Image();img.src=pic.data;prints.set(pic.data,img)}let img=prints.get(pic.data);if(img.complete&&img.naturalWidth){ctx.drawImage(img,x,y,w,h);return}}
 rect(x,y+h-5,w,5,'j');rect(x,y+h-6,w,1,'l');oval(x+w-6,y+5,2,2,'g');spr('leaf',x+floor(w/2)-1,y+floor(h/2)+1)
}
function litPiece(a){return a.k==='lamp'&&!a.off||a.k==='stove'&&!a.off||a.k==='glow'||!!moonPieces[a.k]&&a.k!=='telescope'}
function rugArt(k,x,y,w,h){
 let l=x-floor(w/2),t=y-h;
 if(k==='round'){oval(x,t+h/2+1,floor(w/2)-1,floor(h/2)-1,'k');[['r',2],['h',5],['t',7],['h',12],['r',14]].forEach(([c,i])=>{if(w/2-i>2&&h/2-i*.8>1)oval(x,t+h/2,floor(w/2)-i,round(h/2-i*.8),c)});return}
 if(k==='leafy'){
 let m=t+floor(h/2);for(let i=0;i<w-4;i++){let f=i/(w-5),q=round((h/2-2)*Math.pow(sin(Math.PI*min(1,f*.94+.03)),.7));rect(l+2+i,m-q-1,1,2*q+3,'k');rect(l+2+i,m-q,1,2*q+1,i%2?'j':'#3a7d4a');rect(l+2+i,m-q,1,max(1,floor(q*.55)),'l')}
 rect(l+4,m,w-10,1,'m');for(let i=10;i<w-14;i+=9)for(let d of [-1,1])for(let j=0;j<h/3-1;j++){let u=i+j-2,q=(h/2-2)*Math.pow(max(0,sin(Math.PI*min(1,u/(w-5)*.94+.03))),.7);if(j<q-1)dot(l+i+j,m+d*j,'m')}return
 }
 let [edge,body,pat]={mat:['c','e','d'],runner:['#2f5f7d','s','x'],moss:['a','j','l'],patch:['b','h','d']}[k];
 for(let j=2;j<h-1;j+=3){rect(l,t+j,2,1,'h');rect(x+floor(w/2)-2,t+j,2,1,'h')}
 rect(l+2,t+1,w-4,h-1,'k');rect(l+3,t+2,w-6,h-3,edge);rect(l+5,t+4,w-10,h-7,body);
 if(k==='moss'){let r=rng(w*7+h);for(let i=0;i<w*h/26;i++){let u=l+6+r(w-14),v=t+5+r(h-10);rect(u,v,2,1,r(2)?pat:'m')}for(let i=0;i<4;i++)bloom(l+10+r(w-20),t+8+r(max(1,h-14)),'w')}
 else if(k==='runner')for(let i=0;i<max(w,h)-16;i+=9){let u=w>h?l+10+i:x,v=w>h?t+floor(h/2):t+10+i;for(let j=0;j<4;j++)rect(u-j,v-3+j,2*j+1,1,pat);for(let j=0;j<3;j++)rect(u-2+j,v+1+j,5-2*j,1,pat)}
 else if(k==='mat'){for(let i=0;i<w-12;i+=3)rect(l+6+i,t+5,1,h-9,pat);spr('leaf',x,t+h/2)}
 else for(let i=0;i<w-10;i+=10)for(let j=0;j<h-7;j+=10){let u=l+5+i,v=t+4+j,p=min(9,l+w-5-u),q=min(9,t+h-3-v),c=['#c9744f','g','t','i','l','#8d79b8'][(i/10*2+j/10*5)%6];rect(u,v,p,q,c);if(p>6&&q>6){rect(u+1,v+1,p-2,1,'w');rect(u+3,v+4,3,1,'w')}}
}
function furnishArt(a,x,y,mini=false){
 let k=a.k,dir=a.f?-1:1,night=clockPhase()==='Night';
 if(pieceLayer(a)===0){
 let g=floorPlan(),[w,d]=pieceSize(a),q=mini?min(1,46/(18*w),38/(18*d)):1;
 return rugArt(k,x,mini?y-floor((44-18*d*q)/2):y+2,round(18*w*q),round((mini?18:g.th)*d*q))
 }
 if(pieceLayer(a)===1&&k!=='pen')oval(x,y,9*pieceInfo(k)[3]-1,3,'#24152f55');
 if(Object.hasOwn(cardSlots,k))return holderArt(a,x,y);
 if(k==='bays')return shelfArt(x,y);if(k==='rack')return bigRackArt(x,y);if(k==='sunshelf')return bigRackArt(x,y,true);
 if(k==='telescope')return telescopeArt(x,y,dir);
 if(giftPieces[k])return giftArt(k,x,y,dir);if(seasonPieces[k])return seasonArt(k,x,y,dir);if(weekPieces[k])return weekArt(k,x,y,dir);if(plantPieces[k])return plantArt(k,x,y);if(digPieces[k])return caseArt(x,y);
 if(moonPieces[k])return statueArt(k.slice(7),x,y,1,a.f);
 switch(k){
 case 'stool':legs(x,y,7,11);oval(x,y-11,9,4,'k');oval(x,y-12,8,3,'r');oval(x-1,y-13,6,1,'o');break;
 case 'bench':legs(x,y,15,24);frame(x-17,y-25,34,8,'d','b','e');legs(x,y,16,11);frame(x-18,y-14,36,7,'e','c','f');for(let i=0;i<4;i++)rect(x-13+i*8,y-11,5,1,'d');box(x+3,y-20,11,8,'k');box(x+4,y-19,9,6,'t');rect(x+5,y-18,4,1,'u');break;
 case 'armchair':legs(x,y,13,4);box(x-13,y-31,27,28,'k',5);box(x-12,y-30,25,26,'#8f4050',4);box(x-11,y-29,23,11,'#b8596a',4);rect(x-7,y-27,8,2,'#d98491');box(x-10,y-15,21,9,'k');box(x-9,y-14,19,7,'#d98491');rect(x-7,y-13,13,1,'i');for(let d of [-1,1]){box(x+d*13-4,y-19,9,16,'k',3);box(x+d*13-3,y-18,7,14,'#b8596a',3);rect(x+d*13-2,y-17,4,2,'#d98491')}break;
 case 'tea':rect(x-3,y-11,7,11,'k');rect(x-2,y-11,5,10,'c');oval(x,y-1,7,2,'k');oval(x,y-2,6,1,'d');oval(x,y-12,17,5,'k');oval(x,y-13,16,4,'e');oval(x,y-14,14,3,'f');{let u=x-5*dir;oval(u,y-18,6,5,'k');oval(u,y-18,5,4,'x');oval(u,y-20,3,1,'w');rect(u-1,y-24,3,2,'k');line(u+5*dir,y-18,u+8*dir,y-21,'k',2);for(let i=0;i<3;i++)alpha(.5-.13*i,()=>rect(u+8*dir+sin(T*3+i)*2,y-25-i*4,2,2,'w'));oval(x+8*dir,y-15,4,2,'k');rect(x+8*dir-3,y-18,6,4,'w');rect(x+8*dir-2,y-18,4,1,'c')}break;
 case 'lamp':oval(x,y-1,6,2,'k');oval(x,y-2,5,1,'d');rect(x-1,y-30,3,28,'k');rect(x,y-30,1,28,'f');for(let j=0;j<12;j++){let w=5+floor(j*.4);rect(x-w-1,y-42+j,2*w+3,1,'k');rect(x-w,y-42+j,2*w+1,1,a.off?(j<3?'C':'B'):j<3?'w':j<8?'g':'f')}rect(x-10,y-30,21,1,'k');break;
 case 'stove':rect(x-4,y-42,9,16,'k');rect(x-3,y-42,7,15,'A');rect(x-2,y-42,2,15,'B');for(let d of [-1,1])rect(x+d*11-2,y-4,4,5,'k');frame(x-16,y-29,32,26,'A','k','B');rect(x-17,y-30,34,3,'k');rect(x-16,y-30,32,1,'C');box(x-10,y-23,21,14,'k');rect(x-9,y-22,19,12,a.off?'n':'#7a2a24');if(!a.off)for(let i=0;i<5;i++){let h=4+round(3*sin(T*7+i*2)+2);rect(x-7+i*3,y-10-h,3,h,'o');rect(x-6+i*3,y-10-max(1,h-3),2,max(1,h-3),'g')}rect(x+8,y-17,2,4,'f');break;
 case 'table':legs(x,y,16,12);frame(x-18,y-16,36,7,'e','c','f');rect(x-14,y-11,28,2,'d');if(baitTable(a)){[0,1,2].forEach(i=>baitPot(i,x-12+i*12,y-14));break}jar(x-10*dir,y-14,'l',16);jar(x+1*dir,y-14,'o',13);spr('flower',x+11*dir,y-20);break;
 case 'books':case 'finds':frame(x-18,y-44,36,43,k==='books'?'c':'d','b','e');for(let j=0;j<3;j++){let v=y-41+j*13;rect(x-15,v,30,11,k==='books'?'b':'#dff3ee');if(k==='books'){let r=rng(71+j*13);for(let u=0;u<27;){let w=2+r(3),h=6+r(4);rect(x-14+u,v+11-h,w,h,['r','t','g','s','h','#8d79b8','m'][r(7)]);rect(x-14+u,v+12-h,w,1,'w');u+=w+(r(5)?0:2)}}rect(x-16,v+11,32,2,'e')}
 if(k==='finds'){(state.finds||[]).slice(0,6).forEach((id,i)=>findIcon(id,x-7+i%2*15,y-34+floor(i/2)*13));alpha(.35,()=>{line(x-12,y-32,x-4,y-40,'w',2);line(x+2,y-8,x+12,y-20,'w',2)});rect(x-1,y-42,2,38,'e')}break;
 case 'easel':line(x-3,y-34,x-10,y-1,'b',3);line(x+3,y-34,x+9,y-1,'b',3);line(x,y-34,x,y-4,'c',2);frame(x-12,y-36,25,21,'h','c','f');photoIn(x-9,y-33,19,14);rect(x-11,y-14,23,3,'k');rect(x-10,y-14,21,1,'f');break;
 case 'music':legs(x,y,7,5);frame(x-9,y-17,18,14,'d','b','e');rect(x-5,y-12,10,5,'c');dot(x,y-10,'g');rect(x-8,y-19,16,2,'k');oval(x-1,y-20,6,1,'n');{let u=x-4*dir;line(u,y-20,u-1*dir,y-25,'k',2);for(let j=0;j<11;j++){let w=1+floor(j*.55);rect(u+(j-1)*dir-(dir<0?1:0),y-26-w,1,2*w+1,'k');rect(u+(j-1)*dir-(dir<0?1:0),y-25-w,1,max(1,2*w-1),j>8?'h':j%3?'g':'f')}}
 if(tuneUntil>T&&!mini)for(let i=0;i<3;i++){let f=(T*.6+i/3)%1;alpha(1-f,()=>{let u=x+6+sin(f*6+i*2)*6,v=y-32-f*18;rect(u,v,1,6,'k');oval(u-1,v+6,1,1,'k');rect(u,v,3,1,'k')})}break;
 case 'pen':{let w=54,h=mini?26:floorPlan().th*2-8,l=x-27,t=y-h;
 if(mini){w=46;l=x-23}
 rect(l+1,t,w-2,h,'j');rect(l+2,t+1,w-4,h-3,'l');for(let i=0;i<16;i++)rect(l+4+(i*17)%(w-9),t+4+(i*11)%(h-8),2,1,i%2?'m':'j');bloom(l+8,t+7,'w');spr('log',l+w-10,t+7);
 let f=(u,v)=>{rect(u-1,v-10,5,11,'k');rect(u,v-9,3,9,'h');rect(u,v-9,1,9,'w')};for(let i=0;i<w-2;i+=7)f(l+i,t+2);rect(l,t-4,w,1,'k');
 let t0=tank(),p=t0?.pet;if(!mini&&p?.name&&!sleepAt(p,now())&&p.health>=40){let q=sin(T*.35+p.seed%9),u=x+q*15,v=t+h*.52+sin(T*.6)*3;oval(u,v+7,7,2,'#24472c88');petSprite(p,u,v-abs(sin(T*4))*1.5,1,cos(T*.35+p.seed%9)<0,{},false)}
 for(let i=0;i<w-2;i+=7)f(l+i,y);rect(l,y-6,w,2,'k');rect(l+1,y-6,w-2,1,'w')}break;
 case 'fern':pot(x,y,6,a.f?907:882);break;
 case 'palm':frame(x-8,y-13,16,12,'d','b','e');rect(x-9,y-14,18,3,'k');rect(x-8,y-14,16,1,'f');for(let j=0;j<15;j++){rect(x-2+round(sin(j/6)*2*dir),y-15-j,4,1,'k');rect(x-1+round(sin(j/6)*2*dir),y-15-j,2,1,j%3?'c':'e')}{let u=x+round(sin(14/6)*2*dir),v=y-29,b=sin(T*.9)*.8;for(let d of [-1,1])for(let j=0;j<4;j++)for(let i=0;i<11;i++){let px=u+d*i,py=v-round((9-j*4)*sin(i/10*2.4)-i*j*.32+b*i/11);rect(px,py-1,1,3,'n');rect(px,py-1,1,2,i%3===0?'m':j%2?'l':'j')}}break;
 case 'tub':frame(x-17,y-12,34,11,'d','b','e');for(let i=0;i<4;i++)rect(x-13+i*8,y-8,1,6,'c');for(let i=0;i<11;i++)leaf(x-14+i*3,y-12-i%3*2,i%2?1:-1,6,'j','l');['r','w','g','i','w','r'].forEach((c,i)=>bloom(x-13+i*5+round(sin(T+i)*.6),y-18-(i%2)*4,c));break;
 case 'stand':for(let d of [-1,1]){rect(x+d*15-1,y-37,4,37,'k');rect(x+d*15,y-37,2,36,'d')}for(let j=0;j<2;j++){let v=y-7-j*18;rect(x-18,v,37,4,'k');rect(x-17,v,35,2,'e');['grass','flower','reeds'].forEach((q,i)=>{let u=x+(i-1)*11*dir;frame(u-4,v-6,8,6,j%2?'t':'d','b',j%2?'v':'e',1);spr(j?q:['flower','moss','grass'][i],u,v-11)})}break;
 case 'glow':frame(x-8,y-11,16,10,'A','k','B');[[-4,8],[4,10],[0,15]].forEach(([d,h],i)=>{rect(x+d-1,y-10-h+3,3,h-2,'w');oval(x+d,y-10-h+2,5,4,'k');oval(x+d,y-11-h+2,4,3,night?'u':'q');rect(x+d-2,y-13-h+3,2,1,'w')});break;
 case 'fountain':oval(x,y-6,18,8,'k');oval(x,y-8,17,8,'C');oval(x,y-9,16,7,'B');oval(x,y-10,14,5,'s');oval(x,y-11,12,3,'q');for(let i=0;i<3;i++){let f=(T*.7+i/3)%1;alpha(1-f,()=>{rect(x-3-f*9,y-10+i%2,3,1,'w');rect(x+1+f*9,y-10+i%2,3,1,'w')})}
 rect(x-3,y-29,7,19,'k');rect(x-2,y-29,5,18,'C');rect(x-2,y-29,2,18,'D');oval(x,y-29,10,3,'k');oval(x,y-30,9,2,'C');oval(x,y-31,7,1,'q');spr('Frog',x,y-37);for(let d of [-1,1])for(let i=0;i<5;i++){let f=((T*1.2+i/5)%1);rect(x+d*(9+f*3),y-29+f*18,1,3,i%2?'w':'x')}break;
 case 'window':{let l=x-26,t=y-17,w=52,h=34,q=clockPhase(),rain=raining(),grey=rain||weatherAt()==='cloud';frame(l,t,w,h,'b','k','e');ctx.save();ctx.beginPath();ctx.rect(l+4,t+4,w-8,h-9);ctx.clip();rect(l+4,t+4,w-8,h,q==='Night'?'z':rain?'B':grey?'C':q==='Day'?'q':'i');rect(l+4,t+16,w-8,h,q==='Night'?'A':q==='Day'?'x':'f');
 if(weatherAt()==='wind')blownLeaves(l+4,t+6,w-8,h-14,4);if(grey)for(let i=0;i<3;i++)oval(l+10+i*16,t+7+i%2*2,10,4,q==='Night'?'A':'D');else{oval(l+38,t+11,4,4,q==='Night'?'w':'g');oval(l+4+(T*2+9)%64-6,t+10,6,2,q==='Night'?'A':'w')}inSeason(()=>{for(let i=0;i<7;i++)foliage(i,()=>oval(l+3+i*8,t+h-5,7,6+i%3*2,q==='Night'?'n':i%2?'j':'t'))});if(seasonOf()!==1&&!rain)drift(l+4,t+4,w-8,h-9,seasonOf()===3?9:4);if(rain)for(let i=0;i<14;i++){let u=l+4+i*17%46,v=t+(i*11+T*70)%h;line(u,v,u-1,v+3,'x')}ctx.restore();
 rect(x-1,t+3,3,h-6,'b');rect(x,t+3,1,h-6,'e');rect(l+3,t+15,w-6,2,'b');rect(l-1,t+h-3,w+2,4,'k');rect(l,t+h-3,w,2,'e')}break;
 case 'clock':{oval(x,y,9,9,'k');oval(x,y,8,8,'d');oval(x,y,6,6,'w');let d=new Date(now()),q=(d.getHours()%12+d.getMinutes()/60)*Math.PI/6,m=d.getMinutes()*Math.PI/30;line(x,y,x+sin(q)*3,y-cos(q)*3,'k');line(x,y,x+sin(m)*5,y-cos(m)*5,'r');dot(x,y,'k')}break;
 case 'photo':frame(x-16,y-14,32,27,'g','c','h');photoIn(x-13,y-11,26,20);break;
 case 'chart':frame(x-16,y-17,32,34,'h','c','w');rect(x-17,y-18,34,4,'k');rect(x-16,y-18,32,2,'e');['Snail','Frog','Ladybird','Newt'].forEach((q,i)=>spr(q,x-7+i%2*15,y-6+floor(i/2)*13));rect(x-12,y+13,24,1,'d');break;
 case 'herbs':rect(x-17,y+3,34,5,'k');rect(x-16,y+3,32,3,'e');jar(x-10,y+3,'m',15);jar(x+1,y+3,'f',13);frame(x+7,y-7,9,10,'t','n','u',1);leaf(x+11,y-8,1,7,'j','m');leaf(x+11,y-8,-1,7,'j','l');for(let i=0;i<4;i++){rect(x-13+i*9,y+7,1,4,'h');for(let j=0;j<5;j++)rect(x-14+i*9-(j>1&&j<4?1:0),y+10+j,j>1&&j<4?5:3,1,i%2?'l':'#8d79b8')}break;
 case 'moon':rect(x-16,y-17,33,3,'k');rect(x-15,y-17,31,1,'g');for(let j=0;j<30;j++){let c=j>22?j-22:0;rect(x-14,y-14+j,29,1,'k');if(c<8){rect(x-13,y-14+j,13-c,1,'#33407c');rect(x+c+1,y-14+j,13-c,1,'#33407c')}}oval(x,y-3,7,7,'w');oval(x+3,y-5,6,6,'#33407c');for(let [u,v] of [[-9,-9],[9,3],[-8,6]])rect(x+u,y+v+round(sin(T*2+u)),2,2,'g');break
 }
}
// ---- Drawing a room
// Statues keep the critter's own shape, carved in five shades of moonstone.
const marble=Object.fromEntries(keys(P).map(k=>{let v=parseInt(P[k].slice(1),16),l=(v>>16)*.3+(v>>8&255)*.59+(v&255)*.11;return [k,['#2c3163','#6673b4','#93a6e0','#c3d4fb','#f1f7ff'][k==='k'?0:l<70?1:l<120?2:l<185?3:4]]}));
function statueArt(kind,x,y,s=1,flip=false){
 kind=moonFace(kind);
 let b=(u,v,w,h,c)=>rect(x+u*s,y+v*s,w*s,h*s,c),night=clockPhase()==='Night'||s>1,rows=sprites[kind].length,beat=kind.length*1.7;
 b(-9,-4,18,5,'k');b(-8,-3,16,3,'#6673b4');b(-8,-3,16,1,'#c3d4fb');
 b(-7,-13,14,10,'k');b(-6,-12,12,9,'#7f8fd0');b(-6,-12,3,9,'#a9b9ef');b(4,-12,2,9,'#56629f');
 b(-9,-16,18,4,'k');b(-8,-15,16,2,'#c3d4fb');b(-8,-15,16,1,'#f1f7ff');
 // A golden crescent on the front.
 b(-1,-11,3,1,'g');b(-2,-10,2,1,'h');b(-2,-9,1,3,'g');b(-2,-6,2,1,'h');b(-1,-5,3,1,'g');b(2,-6,1,1,'f');b(2,-10,1,1,'f');
 let v=y-16*s-rows*s/2+s;
 if(night)alpha(.24+.06*sin(T*2+beat),()=>{oval(x,v,13*s,10*s,'#c9d4ff');oval(x,v,9*s,7*s,'#f4fbff')});
 spr(kind,x,v,s,flip,marble);
 if(night)for(let i=0;i<3;i++)if(sin(T*2.2+i*2.1+beat)>.3){let u=x+[-11,10,2][i]*s,q=v+[-3,-6,-10][i]*s;rect(u-1,q,3,1,'x');rect(u,q-1,1,3,'x');dot(u,q,'w')}
}
function telescopeArt(x,y,d=1){
 for(let q of [-1,0,1]){line(x,y-19,x+q*9,y-(q?1:4),'k',4);line(x,y-19,x+q*9,y-(q?1:4),q>0?'c':'e',2)}
 for(let i=0;i<30;i++){let u=x+d*(i-13),v=y-17-round(i*.62),w=i<6?2:i<20?3:4,c=i<3||i>5&&i<8||i>18&&i<21||i>27;
 rect(u,v-w-1,1,2*w+3,'k');rect(u,v-w,1,2*w+1,c?'f':'#33407c');rect(u,v-w,1,2,c?'h':'#6673b4');rect(u,v+w-1,1,2,c?'e':'#232c5e')}
 let u=x+d*17,v=y-36;for(let j=-4;j<5;j++)rect(u,v+j,1,1,abs(j)>3?'k':'x');rect(x-3,y-23,6,6,'k');rect(x-2,y-22,4,4,'g');dot(x-1,y-22,'w')
}
function roomPaper(k,x,y,w,h){
 if(k===6){
 let a=['#141a44','#1a2355','#222e69','#2c3a7d'],b=h/4,q=rng(611);a.forEach((c,i)=>rect(x,y+floor(i*b),w,Math.ceil(b)+1,c));
 for(let i=1;i<4;i++)for(let j=0;j<2;j++)for(let u=j;u<w;u+=2+j*2)rect(x+u,y+floor(i*b)-2+j,1,1,a[i]);
 for(let i=0;i<70*w/186;i++){let u=x+3+q(w-6),v=y+3+q(max(1,h-18)),t=i%9;if(sin(T*1.6+i*1.9)>-.75)rect(u,v,1,1,t===0?'g':t<4?'#8fa4ea':'w');if(t===1&&sin(T*1.6+i*1.9)>.2){rect(u-1,v,3,1,'x');rect(u,v-1,1,3,'x')}}
 // The moon through its month.
 for(let i=0;i<7;i++)moonDisc(x+w/2+(i-3)*25,y+34+round(abs(i-3)**2*.9),6,(i+1)/8);
 for(let i=0;i<w;i++){let v=round(5+3*sin(i/13)+2*sin(i/5+2));rect(x+i,y+h-v-9,1,v+9,'#10153a');if(i%3===0)rect(x+i,y+h-v-9,1,1,'#3d4c96')}return
 }
 if(k<4)return paper(x,y,w,h,k);
 if(k===4){rect(x,y,w,h,'#9fd3dd');for(let i=0;i<w;i+=16){rect(x+i,y,min(8,w-i),h,'#c4e7e3');rect(x+i,y,1,h,'w')}for(let i=4;i<w-6;i+=16)for(let j=6+(i%32?9:0);j<h-6;j+=18)bloom(x+i,y+j,'w');return}
 // Garden glass looks out on the trees and the real weather.
 let q=clockPhase(),night=q==='Night',rain=raining(),grey=rain||weatherAt()==='cloud';rect(x,y,w,h,night?'z':rain?'B':grey?'C':q==='Day'?'q':'i');rect(x,y+h*.45,w,h*.55,night?'A':q==='Day'?'x':'f');
 if(!grey)oval(x+w-34,y+17,7,7,night?'w':'g');
 ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
 for(let j=0;j<3;j++){let u=x+(T*(j+1)*1.5+67*j)%(w+40)-20,v=y+10+j*9;oval(u,v,11,3,night?'A':'w');oval(u+3,v-2,5,3,night?'A':'w')}
 inSeason(()=>{for(let i=0;i<w/15+1;i++){oval(x+i*15,y+h-9,14,16+i%4*4,night?'n':'t');grove(x+i*15,y+h-6,9,500+i)}});if(seasonOf()!==1&&!rain)drift(x,y,w,h,weatherAt()==='cloud'&&seasonOf()===3?30:6);
 if(night)alpha(.4,()=>rect(x,y,w,h,'#201947'));if(rain)for(let i=0;i<40;i++){let u=x+i*41%w,v=y+(i*17+T*84)%h;line(u,v,u-2,v+5,'x')}if(weatherAt()==='wind'){gusts(x,y,w,h);blownLeaves(x,y,w,h)}ctx.restore();
 for(let i=0;i<=w;i+=31){rect(x+min(i,w-4)-1,y,5,h,'k');rect(x+min(i,w-4),y,3,h,'w');rect(x+min(i,w-4),y,1,h,'D')}
 for(let j of [round(h*.42)]){rect(x,y+j,w,4,'k');rect(x,y+j,w,2,'w')}
}
function roomFloor(k,x,y,w,h){
 if(k===6){
 rect(x,y,w,h,'#1a2150');for(let j=0;j*16<h;j++)for(let i=0;i*18<w;i++){
 let u=x+3+i*18,v=y+j*16,p=min(17,x+w-u),q=min(15,y+h-v),c=(i+j)%2;if(p<4)continue;rect(u,v,p,q,c?'#33407c':'#3d4b8d');rect(u,v,p,1,c?'#46559a':'#5565ae');
 if(q<13||p<16)continue;if(c&&(i*3+j)%4===0){rect(u+7,v+4,3,7,'g');rect(u+5,v+6,7,3,'g');dot(u+8,v+7,'w')}else if(!c)for(let e=0;e<3;e++)dot(u+3+(i*7+e*5+j*3)%12,v+3+(j*5+e*4+i)%10,e?'#8fa4ea':'w')
 }return
 }
 if(k<4)return tiles(x,y,w,h,k);
 if(k===4){rect(x,y,w,h,'#7da05a');let r=rng(91);for(let j=0;j<h;j+=6)for(let i=(j/6)%2*6;i<w;i+=12)rect(x+i,y+j,min(6,w-i),min(6,h-j),'#8caf63');for(let i=0;i<150*w/186;i++)rect(x+r(w-3),y+r(h-2),2,1,r(2)?'#a4c675':'#6b8d4c');return}
 rect(x,y,w,h,'b');for(let j=0;j*9<h;j++)for(let i=0;i*18<w;i++){let u=x+i*18,v=y+j*9,c=(i+j)%2;rect(u,v,min(17,w-i*18),min(8,h-j*9),c?'d':'#9b5238');if(c)for(let q=0;q<3;q++)rect(u,v+q*3,min(17,w-i*18),1,'e');else for(let q=0;q<4;q++)if(i*18+q*5<w)rect(u+q*5,v,1,min(8,h-j*9),'e')}
}
function roomShell(r){
 let g=floorPlan(),a=swatches[pick(0)],l=g.l-3,w=6+18*roomWide(r);
 rect(X-95,g.top-2,190,g.base-g.top+4,'k');ctx.save();ctx.beginPath();ctx.rect(X-93,g.top,186,g.base-g.top);ctx.clip();roomPaper(r.paper,l,g.top,w,g.y-g.top);
 rect(l,g.y-9,w,9,'k');rect(l,g.y-8,w,7,a[0]);rect(l,g.y-8,w,2,a[2]);
 roomFloor(r.floor,l,g.y,w,g.base-g.y);alpha(.2,()=>rect(l,g.y,w,4,'k'));ctx.restore();
 for(let x of [l,l+w-4]){if(x<X-94||x>X+90)continue;rect(x-1,g.top,5,g.base-g.top,'k');rect(x,g.top,3,g.base-g.top,a[0]);rect(x,g.top,1,g.base-g.top,a[2])}
}
function arrow(x,y,d){for(let j=0;j<5;j++)rect(d>0?x-2+j:x+2-j,y-4+j,1,9-2*j,'k')}
// Whether a visitor or a tank needs you at the shelf, in a room further that way.
function busyRooms(s){
 let room=shelfSpot()?.room??0;return (s<0?room<roomID:room>roomID)&&(caller()>=0||state.tanks.some(t=>bayAlert(t)))
}
function roomPlate(){
 let d=interiorData(),name=interiorRooms[roomID][0];
 frame(X-62,38,124,20,'a','n','t');txt(name,X-55,44,'w','left');hearts(X+11,48,cosyLevel());hit('How cosy it is',X-62,37,124,22,()=>show('cosy'));
 for(let s of [-1,1]){
 let i=roomID+s;if(i<0||i>=interiorRooms.length||i>d.rooms.length)continue;
 let x=X+s*77-12;frame(x,38,24,20,'g','c','h');if(i<d.rooms.length){arrow(x+12,48,s);if(!arranging&&busyRooms(s)){frame(x+14,33,11,13,'r','k','o');txt('!',x+20,36,'w')}}else spr('lock',x+12,48);hit(s<0?'Previous room':'Next room',x-2,34,28,28,()=>changeRoom(s))
 }
}
function interior(){
 let d=interiorData(),g=floorPlan();
 if(!arranging){
 if(roomID<d.rooms.length){btn('Arrange',X-46,8,43,22,startArranging,'green');if(sizeNew())callMark(X-12,3,'New')}else{btn('Back',X-46,8,43,22,()=>changeRoom(-1),'green');hits.at(-1).label='Back to '+interiorRooms[roomID-1][0].toLowerCase()}
 btn('Counter',X-2,8,45,22,visitCounter,'gold')
 }
 if(roomID>=d.rooms.length)return lockedRoom();
 let r=d.rooms[roomID],night=clockPhase()==='Night';
 stepFolk();g=floorPlan();let long=camMax(),tilesWide=roomWide(r);
 roomShell(r);if(long){ctx.save();ctx.beginPath();ctx.rect(X-93,g.top,186,g.base-g.top);ctx.clip()}
 if(fitted('bunting'))for(let n=1+(r.wide||0),i=0;i<n;i++)bunting(g.top+23,[11,9,8][n-1],round(g.l+18*tilesWide*(i+.5)/n));
 if(arranging)for(let j=0;j<ROOM_D;j++)for(let i=0;i<tilesWide;i++)if(abs(g.l+18*i+9-X)<100)alpha(.16,()=>rect(g.l+1+18*i,g.y+g.th*j+1,16,g.th-2,'w'));
 let held=arranging?.at,shown=r.items.map((a,i)=>({a:arranging?.pick===i&&held?{...a,x:held.x,y:held.y}:a,i}));
 hit(arranging?'Empty floor':'Walk around',X-92,g.top+24,184,g.base-g.top-24,floorTap,'floor');
 let put=({a,i})=>{
 let on=arranging?.pick===i,[x,y]=piecePoint(a);if(long&&abs(x-X)>98+9*pieceSize(a)[0])return;
 if(on){let [l,t,w,h]=pieceBox(a),bad=held&&!pieceFits(r,a,i);let q=pieceLayer(a)===1?g.y+g.th*a.y:t,qh=pieceLayer(a)===1?g.th*pieceSize(a)[1]:h;alpha(.55,()=>rect(l,q,w,qh,bad?'r':'y'))}
 furnishArt(a,x,y);
 if(on){let [l,t,w,h]=pieceBox(a),c=held&&!pieceFits(r,a,i)?'r':'w';for(let u of [l,l+w-5])for(let v of [t,t+h-1])rect(u,v,5,1,c);for(let u of [l,l+w-1])for(let v of [t,t+h-5])rect(u,v,1,5,c)}
 let [l,t,w,h]=pieceBox(a),name=pieceInfo(a.k)[0];
 if(arranging){if(roomHit(name+' '+(i+1),l,t,w,h,()=>arranging.pick=arranging.pick===i?-1:i,'piece'))hits.at(-1).piece=i}
 else if(pieceLayer(a))roomHit(name,l,t,w,h,()=>usePiece(a),'floor')
 };
 shown.filter(q=>pieceLayer(q.a)===2).forEach(put);shown.filter(q=>pieceLayer(q.a)===0).forEach(put);
 let sparkle=shinyAt(),list=shown.filter(q=>pieceLayer(q.a)===1).map(q=>({y:piecePoint(q.a)[1],draw:()=>put(q)}));
 if(!arranging){
 for(let f of folk)if(f.room===roomID){let [x,y]=cellPoint(f.x,f.y);list.push({y:f.sit?y+1:y,draw:()=>person(f,x,y)})}
 if(sparkle){let [x,y]=cellPoint(...sparkle);list.push({y:y-6,draw:()=>{let s=1+round(abs(sin(T*3)));oval(x,y-1,3,1,'#24152f55');rect(x-1,y-4,3,3,'g');dot(x,y-4,'w');rect(x-3-s,y-3,2,1,'w');rect(x+2+s,y-3,2,1,'w');rect(x,y-7-s,1,2,'w');roomHit('Something shiny',x-9,y-12,19,18,takeShiny,'floor')}})}
 }
 let pal=!arranging&&roomID===0&&palHere();if(pal){let at=palFloorSpot();if(at){let [x,y]=cellPoint(at.x,at.y);list.push({y:y-1,draw:()=>{palFloorArt(pal,x,y);roomHit('Visit '+pal.name,x-15,y-26,40,30,openGuest,'floor')}})}}
 list.sort((a,b)=>a.y-b.y).forEach(q=>q.draw());
 if(night)alpha(.34,()=>rect(X-93,g.top,186,g.base-g.top,'#141a44'));
 for(let a of r.items)if(litPiece(a)&&(night||a.k!=='glow'&&!moonPieces[a.k])){let [x,y]=piecePoint(a),v=y-(a.k==='lamp'?32:a.k==='stove'?14:18);let moon=moonPieces[a.k];for(let j=0;j<(moon?2:3);j++)alpha(moon?.06:night?.1:.045,()=>oval(x,v,13+j*9,11+j*7,moon?'x':a.k==='glow'?'u':a.k==='stove'?'o':'g'))}
 if(long)ctx.restore();roomPlate();
 if(!arranging){
 for(let f of folk)if(f.room===roomID&&f.id===caller()){let [x,y]=cellPoint(f.x,f.y);if(long&&abs(x-X)>88){farCall(f,x>X?1:-1,y);continue}frame(x-7,y-66+round(sin(T*3)*1.5),15,15,'w','d','h');txt('!',x+1,y-62+round(sin(T*3)*1.5),'r')}
 nav()
 }else{arrangeBar(r);if(!shelfSpot()){frame(X-84,61,168,17,'r','b','o');txt('The tank shelf needs 4 clear tiles',X,66,'w')}}
 if(roomSlide){let f=(T-roomSlide.at)/.22;if(f>=1||f<0)roomSlide=null;else alpha(1-f,()=>rect(X-93,g.top,186,g.base-g.top,'k'))}
}
// Somebody who wants help, further along than the view reaches.
function farCall(f,way,y){
 let x=X+way*82-10,v=y-52+round(sin(T*3)*1.5);frame(x,v,21,17,'w','d','h');txt('!',x+(way>0?7:14),v+5,'r');arrow(x+(way>0?14:7),v+8,way);
 hit('Look along the room',x-2,v-4,25,26,()=>{camGo=18*(f.x+.5)-90;camFree=true})
}
function lockedRoom(){
 camX=0;camSnap=true;camGo=null;let g=floorPlan(),[name,cost,rank,paperID,floorID,blurb]=interiorRooms[roomID],ready=reputation()>=rank;
 roomShell({paper:paperID,floor:floorID});alpha(.62,()=>rect(X-93,g.top,186,g.base-g.top,'#1d1730'));
 // Dust sheets and boxes, waiting for someone to clear them.
 for(let [x,y,w,h] of [[-62,g.th*9-8,30,28],[52,g.th*9-14,40,22],[-14,g.th*9-4,24,18],[-70,16,28,34],[64,14,30,26]]){let u=X+x,v=g.y+y;oval(u,v,w/2+2,3,'#00000066');for(let j=0;j<h;j++){let q=round(w/2-6+6*(j/h)+sin(j/3)*1.2);rect(u-q-1,v-h+j,2*q+3,1,'k');rect(u-q,v-h+j,2*q+1,1,j<4?'w':'D')}for(let i=-1;i<2;i++)rect(u+i*w/4,v-h+6,1,h-7,'C')}
 roomPlate();
 let y=round((g.top+g.base)/2)-38;frame(X-80,y,160,102,'h','c','w');spr('lock',X,y+13);txt(name,X,y+24,'j');textBlock(blurb,X,y+38,146,'c');
 btn(ready?'Open the '+name.toLowerCase():'Needs shop rank '+rank,X-74,y+68,148,26,()=>{if(!ready)return notify('Help visitors to rank up');openRoom()},ready&&state.coins>=cost?'green':'off','',cost);
 nav()
}
function openRoom(){
 let d=interiorData(),i=d.rooms.length,q=interiorRooms[i];
 if(!q||roomID!==i||reputation()<q[2])return;
 if(state.coins<q[1])return notify('Save '+(q[1]-state.coins)+' more coins');
 state.coins-=q[1];d.rooms.push({paper:q[3],floor:q[4],items:[]});settleShelf();folk=[];fanfare('grand');notify(q[0]+' is open!');save()
}
function openFloor(){
 let first=!state.interior;leaveGame();dismiss();cameFrom=null;interiorData();let arrived=settleShelf(),rackIn=settleRack(),sunIn=settleSun();scene='floor';tool='';zoom=null;arranging=null;roomID=min(roomID,state.interior.rooms.length-1);folk=[];floorStamp=T;save();
 if(first)show('newfloor');
 else if(arrived)notify('Your tank shelf is here now!');
 else if(rackIn)notify('Your large rack is here!');
 else if(sunIn)notify('Your Sun shelf is in the Sun room!');
 else if(!shelfSpot())notify('No space for the tank shelf');
 else if(state.rack&&!shelfSpot('rack'))notify('Clear 3 tiles for the large rack');
 else if(state.sunny&&!shelfSpot('sunshelf'))notify('Clear 3 tiles for the Sun shelf')
}
function changeRoom(s){
 let i=roomID+s;if(i<0||i>=interiorRooms.length||i>interiorData().rooms.length)return;
 arranging=null;roomID=i;roomSlide={at:T};fx('tap');
 let m=folk.find(f=>f.id===KEEPER);if(m&&i<state.interior.rooms.length)Object.assign(m,{room:i,...nearestFree(i,s>0?0:roomWide(state.interior.rooms[i])-1,5),path:[],sit:false,seat:null});camSnap=true;camGo=null
}
function newFloorView(){
 let y=modalBox(282,'Your shop floor');
 [['shop','Tap the floor and '+keeperName()+' walks there. Tap the shelf to see your tanks.'],['crate','Tap Arrange to move the furniture, buy more, or make the room wider.'],['heart','A cosier shop earns bigger thank-yous from visitors.'],['shop','Come back any time. Tap Shop on the bar at the bottom.']].forEach(([k,s],i)=>{frame(X-84,y+i*46,168,43,'w','d','h');spr(k==='shop'&&!i?'armchair':k,X-68,y+21+i*46);textBlock(s,X-52,y+7+i*46,130,'b','left',10)});
 btn('Look around',X-74,y+194,148,30,dismiss)
}
function cosyView(){
 let y=modalBox(222,'How cosy it is'),n=cosyScore(),l=cosyLevel();
 hearts(X-20,y+10,l);txt(n+' different piece'+(n===1?'':'s')+' on show',X,y+24,'j');
 txt(l<5?(cosySteps[l]-n)+' more to the next heart':'As cosy as can be!',X,y+38,'c');
 [['2 hearts','+1 coin from each visitor',2],['4 hearts','+2 coins from each visitor',4]].forEach(([a,b,q],i)=>{frame(X-84,y+55+i*29,168,26,l>=q?'y':'w','d','h');txt(a,X-77,y+64+i*29,l>=q?'j':'c','left');txt(b,X+77,y+64+i*29,'b','right')});
 textBlock('A second copy of the same piece does not count.',X,y+119,154,'c');btn('Done',X-74,y+148,148,26,dismiss)
}
// ---- People. Mabel goes where you tap. Visitors wander, look at things and sit down.
function blocked(r,x,y){return x<0||y<0||x>=roomWide(r)||y>=ROOM_D||r.items.some(a=>{if(pieceLayer(a)!==1)return false;let [w,d]=pieceSize(a);return x>=a.x&&x<a.x+w&&y>=a.y&&y<a.y+d})}
function nearestFree(room,x,y){
 let r=interiorData().rooms[room],best=null,score=99;
 for(let j=0;j<ROOM_D;j++)for(let i=0;i<roomWide(r);i++)if(!blocked(r,i,j)){let q=abs(i-x)+abs(j-y);if(q<score){score=q;best={x:i,y:j}}}
 return best||{x:4,y:ROOM_D-1}
}
// The shortest way round the furniture. If nothing gets there, stop at the closest spot.
function walkTo(f,x,y){
 let r=interiorData().rooms[f.room],sx=round(f.x),sy=round(f.y);if(!r)return [];let wide=roomWide(r);
 let key=(a,b)=>b*wide+a,from=new Map([[key(sx,sy),-1]]),queue=[[sx,sy]],best=[sx,sy],score=abs(sx-x)+abs(sy-y);
 for(let i=0;i<queue.length&&score;i++){let [a,b]=queue[i];for(let [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){let p=a+u,q=b+v;if(blocked(r,p,q)||from.has(key(p,q)))continue;from.set(key(p,q),key(a,b));queue.push([p,q]);let n=abs(p-x)+abs(q-y);if(n<score){score=n;best=[p,q]}}}
 let path=[],k=key(...best);while(from.get(k)!==-1){path.unshift([k%wide,floor(k/wide)]);k=from.get(k)}
 return path
}
const seats=['stool','bench','armchair'];
function headFor(f,a){
 let [w,d]=pieceSize(a);f.sit=false;f.face=0;f.seat=seats.includes(a.k)&&!folk.some(q=>q!==f&&q.seat===a)?a:null;
 // Stand beside the shelf, so nobody hides the tanks.
 let r=interiorData().rooms[f.room],wide=pieceSize(a)[0],side=builtIn(a.k)&&[[a.x+wide,a.y,-1],[a.x-1,a.y,1],[a.x+wide,a.y+1,-1],[a.x-1,a.y+1,1]].find(([x,y])=>!blocked(r,x,y)&&!folk.some(q=>q!==f&&q.room===f.room&&round(q.x)===x&&round(q.y)===y));
 if(side){f.path=walkTo(f,side[0],side[1]);f.face=side[2];if(!f.path.length)f.dir=f.face;return}
 f.path=walkTo(f,a.x+floor((w-1)/2),min(ROOM_D-1,a.y+(a.y<0?1:d)))
}
function person(f,x,y){
 let walking=f.path.length>0,seat=f.sit&&f.seat;if(camMax()&&abs(x-X)>112)return;
 if(seat){let [u,v]=piecePoint(seat);x=u;y=v-1}
 customerArt(f.id,x,y,walking?sin(T*11):0,f.dir||1,!!seat);
 if(f.id===caller())roomHit('Talk to '+locals[f.id][0],x-14,y-62,29,62,meetCustomer,'floor');
 else if(f.id===KEEPER)roomHit(keeperName(),x-12,y-46,25,46,()=>notify(mabelSays()),'floor');
 else roomHit(locals[f.id][0],x-13,y-46,27,46,()=>notify(folkSays(f)),'floor')
}
function mabelSays(){let n=cosyLevel();return state.interior.found!==dateKey(now())?'I dropped something shiny':n>=5?'It feels like home!':n?'What shall we add next?':'Let us make it cosy'}
function folkSays(f){
 let pal=palHere();if(pal&&f.room===0&&(f.id+floor(now()/3e5))%2)return locals[f.id][0]+' has made friends with '+pal.name;
 let l=roomNow().items.filter(a=>!starterPieces[a.k]),a=l[(f.id*7+floor(now()/9e5))%max(1,l.length)];
 if(builtIn(a?.k)){let l=state.tanks.filter(t=>t.pet?.name&&(large(t)?'rack':t.sun?'sunshelf':'bays')===a.k),t=l[(f.id+floor(now()/3e5))%max(1,l.length)];return locals[f.id][0]+' likes '+(t?.pet.name||'the tanks')}
 return a?locals[f.id][0]+' likes the '+pieceInfo(a.k)[0].toLowerCase():locals[f.id][0]+' is just looking'
}
// Someone you have helped before may drop in to browse. Who and where changes every ten minutes.
function browser(n=now()){
 let s=shopData(),slot=floor(n/6e5),list=[...locals.keys()].filter(i=>s.regulars[i]>0&&i!==caller(n));
 if(!list.length||slot%3===2||clockPhase(n)==='Night')return null;
 return {id:list[slot%list.length],room:slot%interiorData().rooms.length}
}
function stepFolk(){
 let dt=clamp(T-floorStamp,0,.2);floorStamp=T;
 let guest=browser(),shelf=shelfSpot(),want=[[KEEPER,roomID],...(caller()>=0?[[caller(),shelf?.room??0]]:[]),...(guest?[[guest.id,guest.room]]:[])];
 for(let [id,room] of want)if(!folk.some(f=>f.id===id)){if(id===KEEPER)camSnap=true;folk.push({id,room,...nearestFree(room,id===KEEPER?5:4,id===KEEPER?5:ROOM_D-1),path:[],dir:1,wait:T+(id===KEEPER?0:1),seat:null,sit:false})}
 for(let f of folk){
 let r=state.interior.rooms[f.room];if(!r)continue;
 let staying=want.some(([id,room])=>id===f.id&&(id===KEEPER||room===f.room));
 if(!staying&&!f.leaving){f.leaving=true;f.sit=false;f.seat=null;f.path=walkTo(f,4,ROOM_D-1)}
 if(f.seat&&!r.items.includes(f.seat)){f.seat=null;f.sit=false}
 if(!f.path.length&&!f.sit&&blocked(r,round(f.x),round(f.y)))Object.assign(f,nearestFree(f.room,round(f.x),round(f.y)));
 let go=dt*(f.id===KEEPER?5:2.6);
 while(go>0&&f.path.length){
 let [x,y]=f.path[0];if(blocked(r,x,y)){f.path=[];break}
 let dx=x-f.x,dy=y-f.y,l=abs(dx)+abs(dy);if(dx)f.dir=dx>0?1:-1;
 if(l<=go){f.x=x;f.y=y;go-=l;f.path.shift();if(!f.path.length){if(f.face)f.dir=f.face;f.wait=T+4+(f.id*3+floor(T))%5;if(f.seat){let [w,d]=pieceSize(f.seat);f.sit=abs(f.x-f.seat.x-floor((w-1)/2))+abs(f.y-f.seat.y-d)<=1;if(f.sit)f.wait+=10;else f.seat=null}}}
 else{f.x+=Math.sign(dx)*min(go,abs(dx));f.y+=Math.sign(dy)*min(go,abs(dy));go=0}
 }
 if(!f.path.length&&f.leaving)f.gone=true;
 else if(!f.path.length&&f.id!==KEEPER&&T>f.wait){
 let list=r.items.filter(a=>pieceLayer(a)),n=floor(T*7)+f.id*5;f.wait=T+6;
 // Whoever is asking about a critter waits by the shelf.
 if(f.id===caller()&&shelf?.room===f.room){if(!f.face||blocked(r,round(f.x),round(f.y))||abs(f.y-shelf.a.y)>1||f.x!==shelf.a.x+4&&f.x!==shelf.a.x-1)headFor(f,shelf.a);f.wait=T+2}
 else if(list.length&&n%4)headFor(f,list[n%list.length]);else{f.sit=false;f.seat=null;f.face=0;f.path=walkTo(f,(n*3)%roomWide(r),2+(n*5)%(ROOM_D-2))}
 }
 }
 folk=folk.filter(f=>!f.gone&&f.room<state.interior.rooms.length);moveCam(dt)
}
function floorTap(x,y){
 let g=floorPlan();
 if(arranging){
 let r=roomNow(),a=r.items[arranging.pick];if(!a||x==null){arranging.pick=-1;return}
 let [w]=pieceSize(a),[u,v]=cellAt(x,y);movePiece(arranging.pick,clamp(u-floor((w-1)/2),0,roomWide(r)-w),a.y<0?-1:v);return
 }
 let m=folk.find(f=>f.id===KEEPER);if(!m||x==null)return;
 m.sit=false;m.seat=null;m.path=walkTo(m,...(y<g.y?[cellAt(x,y)[0],0]:cellAt(x,y)))
}
// ---- One small thing to find each day, on a free tile in any open room.
function shinyAt(room=roomID){
 let d=interiorData(),day=dateKey(now());if(d.found===day)return null;
 let seed=[...day].reduce((n,c)=>n*31+c.charCodeAt(0)>>>0,7);if(seed%d.rooms.length!==room)return null;
 let free=[];for(let j=0;j<ROOM_D;j++)for(let i=0;i<roomWide(d.rooms[room]);i++)if(!blocked(d.rooms[room],i,j))free.push([i,j]);
 return free.length?free[(seed>>>3)%free.length]:null
}
function takeShiny(){
 let at=shinyAt();if(!at)return;let [x,y]=cellPoint(...at);floorTap(x,y);
 interiorData().found=dateKey(now());state.coins+=4;dust(x,y);chime(1180);notify('A lost button!  +4 coins');save()
}
function playTune(){
 if(tuneUntil>T){tuneUntil=0;return}
 tuneUntil=T+7;if(state.muted||!audio||audio.state!=='running')return;
 try{[...theme[3].bars.slice(0,4),[0,12]].forEach((bar,i)=>{for(let j=0;j<bar.length;j+=2){let f=392*2**(bar[j+1]/12);blip(f,f*.998,.6,.045,(i*3+bar[j])*.44,'triangle')}})}catch{}
}
function usePiece(a){
 if(builtIn(a.k)){changeView('bays');setSide(a.k);if(cameFrom)zoom={start:T,...shelfMiddle(a.k),into:true};return}
 let m=folk.find(f=>f.id===KEEPER),name=pieceInfo(a.k)[0],p=tank()?.pet,[x,y]=piecePoint(a);if(m)headFor(m,a);
 if(Object.hasOwn(cardSlots,a.k))return openHolder(a);
 if(seasonPieces[a.k]){fx('win');return openSeason(seasonKeys.indexOf(a.k))}
 if(weekPieces[a.k]){fx('win');return openStamps(weekOfPiece(a.k))}
 if(digPieces[a.k]){fx('win');return show('dugfinds')}
 if(plantPieces[a.k]){fx('win');tab=3;bookPond=false;return show('book')}
 if(giftPieces[a.k]){fx('win');return openRegular(giftKeys.indexOf(a.k))}
 if(a.k==='telescope')return openSky();if(moonPieces[a.k]){let q=a.k.slice(7);fx('win');for(let i=0;i<3;i++)dust(x,y-24);return notify('Your first Moonlit '+callKind(moonFace(q)).toLowerCase())}
 switch(a.k){
 case 'lamp':case 'stove':if(a.off)delete a.off;else a.off=true;fx('tap');save();return;
 case 'books':tab=0;return show('book');
 case 'finds':return show('finds');
 case 'chart':return show('status');
 case 'music':return playTune();
 case 'fountain':fx('pour');dust(x,y-20);return;
 case 'fern':case 'palm':case 'tub':case 'stand':fx('leaves');for(let i=0;i<2;i++)dust(x,y-18);return;
 case 'clock':return notify('It is '+clockText());
 case 'window':return notify({rain:'Rain on the glass',cloud:seasonOf()===3?'Snow is falling outside':'Soft grey clouds today',wind:'Leaves are blowing past'}[weatherAt()]||{Night:'A quiet night',Dawn:'The sun is coming up',Day:'A lovely day out',Dusk:'The sun is going down'}[clockPhase()]);
 case 'easel':case 'photo':return notify(newestPhoto()?'Your newest photo':'Take a photo in Explore');
 case 'pen':return notify(!p?.name?'Nobody to play here yet':sleepAt(p,now())?p.name+' is asleep in its bay':p.name+' is having a wander');
 case 'table':return baitTable(a)?show('jars'):notify('Jars and cuttings from the shop');
 case 'stool':case 'bench':case 'armchair':return;
 default:notify(name+(a.k==='tea'?'  /  A nice cup of tea':a.k==='glow'?'  /  Brightest at night':''))
 }
}
// ---- Arrange mode
function startArranging(){camFree=true;arranging={pick:-1,at:null,undo:[]};fx('tap')}
function rememberRoom(){let u=arranging?.undo;if(!u)return;u.push(JSON.stringify(roomNow().items));if(u.length>12)u.shift()}
function movePiece(i,x,y){
 let r=roomNow(),a=r.items[i];if(!a||a.x===x&&a.y===y)return false;
 let [w,d]=pieceSize(a),b={...a,x:clamp(x,0,roomWide(r)-w),y:a.y<0?-1:clamp(y,0,ROOM_D-d)};
 if(!pieceFits(r,b,i)){notify('No room there');return false}
 rememberRoom();a.x=b.x;a.y=b.y;settleShelf();settleSun();showSpot(a);chime(560);save();return true
}
function dragPiece(d,x,y){
 let r=roomNow(),a=r?.items[d.piece];if(!a)return;d.cam??=camX;d.px=x;d.py=y;let g=floorPlan(),[w,q]=pieceSize(a);
 if(!d.moved)return;arranging.pick=d.piece;
 arranging.at={x:clamp(a.x+round((x-d.sx+camX-d.cam)/18),0,roomWide(r)-w),y:a.y<0?-1:clamp(a.y+round((y-d.sy)/g.th),0,ROOM_D-q)}
}
function dropPiece(d){let at=arranging?.at;if(!at)return;arranging.at=null;movePiece(d.piece,at.x,at.y)}
function turnPiece(){
 let r=roomNow(),i=arranging.pick,a=r.items[i];if(!a)return;
 if(a.k==='table'&&!menuShut('Bait')){rememberRoom();if(a.off)delete a.off;else a.off=true;chime(620);notify(a.off?'Jars and cuttings on show':'Live bait on show');return save()}
 if(!pieceInfo(a.k)[7])return notify('It looks the same turned');
 let b={...a};if(b.f)delete b.f;else b.f=true;
 let [w,d]=pieceSize(b);b.x=clamp(b.x,0,roomWide(r)-w);if(b.y>=0)b.y=clamp(b.y,0,ROOM_D-d);
 if(!pieceFits(r,b,i))return notify('No room to turn');
 rememberRoom();r.items[i]=b;settleShelf();chime(620);save()
}
function storePiece(){let r=roomNow(),i=arranging.pick;if(!r.items[i]||builtIn(r.items[i].k))return;rememberRoom();let [a]=r.items.splice(i,1);settleShelf();settleRack();settleSun();arranging.pick=-1;fx('tap');notify(pieceInfo(a.k)[0]+' stored');save()}
function undoRoom(){let u=arranging.undo.pop();if(!u)return;roomNow().items=JSON.parse(u);tidyCards();settleShelf();settleSun();arranging.pick=-1;chime(440);save()}
function arrangeBar(r){
 let on=!!r.items[arranging.pick],y=H-40;
 if(builtIn(r.items[arranging.pick]?.k)){let k=r.items[arranging.pick].k,to=k==='sunshelf'?-1:nextShelfRoom(k);btn(to<0?'Move room':'To '+interiorRooms[to][0].toLowerCase(),X-92,y,90,32,sendShelf,to<0?'off':'gold')}
 else if(on){btn(r.items[arranging.pick].k==='table'&&!menuShut('Bait')?'Show':'Turn',X-92,y,44,32,turnPiece,pieceInfo(r.items[arranging.pick].k)[7]?'gold':'off');hits.at(-1).label='Turn';btn('Store',X-46,y,44,32,storePiece,'gold')}
 else{btn('Furnish',X-92,y,46,32,()=>openFloorShop(furnishTab>5?0:furnishTab),'green');btn('Style',X-45,y,34,32,()=>openFloorShop(6),'gold');btn('Size',X-10,y,30,32,()=>openSize(),'gold');if(sizeNew())callMark(X+14,y-7,'New')}
 btn('Undo',on?X:X+21,y,on?44:34,32,undoRoom,arranging.undo.length?'gold':'off');btn('Done',on?X+46:X+56,y,on?46:36,32,()=>{arranging=null;fx('tap')},on?'green':'dark')
}
function floorKey(k){
 if(k==='Escape'){if(!arranging)return false;if(arranging.pick>=0)arranging.pick=-1;else arranging=null;return true}
 let step={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[k];if(!step||roomID>=interiorData().rooms.length)return false;
 if(arranging){let a=roomNow().items[arranging.pick];if(!a)return false;movePiece(arranging.pick,a.x+step[0],a.y<0?-1:a.y+step[1]);return true}
 let m=folk.find(f=>f.id===KEEPER);if(!m)return false;m.sit=false;m.seat=null;camFree=false;camGo=null;let x=round(m.x)+step[0],y=round(m.y)+step[1];if(!blocked(roomNow(),x,y))m.path=[[x,y]];return true
}
// ---- Buying, selling and storage
// ---- Making a room wider. The page lists every open room, and what the next step costs.
const sizeStep=r=>WIDEN[r?.wide||0],sizeNew=()=>!!state.interior&&!state.interior.sized&&reputation()>=WIDEN[0][1];
function openSize(){interiorData().sized=true;show('roomsize')}
function widenRoom(i){
 let r=interiorData().rooms[i],q=sizeStep(r);if(!q)return false;
 if(reputation()<q[1]){notify('Opens at shop rank '+q[1]);return false}
 if(state.coins<q[0]){notify('Save '+(q[0]-state.coins)+' more coins');return false}
 state.coins-=q[0];r.wide=(r.wide||0)+1;settleShelf();settleRack();settleSun();if(arranging)arranging.undo=[];fanfare('grand');notify('The '+interiorRooms[i][0].toLowerCase()+' is wider!');save();return true
}
function sizeView(){
 let d=interiorData(),y=modalBox(80+d.rooms.length*62+33,'Room size'),x=X-85;
 textBlock('A wider room has more space to furnish. Walk to the side and the view follows you.',X,y+2,164,'b');
 d.rooms.forEach((r,i)=>{
 let v=y+38+i*62,q=sizeStep(r),shut=q&&reputation()<q[1],n=1+(r.wide||0);frame(x,v,170,59,'w','d','g');
 txt(interiorRooms[i][0],x+8,v+8,'j','left');txt(roomWide(r)+' tiles wide',x+162,v+8,'c','right');
 // The room from above, with the parts still to be built in outline.
 for(let j=0;j<3;j++){let u=x+8+j*24,own=j<n;rect(u,v+24,23,24,own?'b':'p');rect(u+1,v+25,21,22,own?swatches[pick(0)][0]:'w');if(own){for(let a=0;a<3;a++)rect(u+1,v+31+a*7,21,1,'c');rect(u+1,v+25,21,3,'h')}else txt('+',u+12,v+33,'c')}
 btn(!q?'As wide as it goes':shut?'Rank '+q[1]:'Extend',x+86,v+23,78,27,()=>{if(q)widenRoom(i)},!q||shut||state.coins<q[0]?'off':'green','',q&&!shut?q[0]:0);hits.at(-1).label='Extend '+interiorRooms[i][0].toLowerCase()
 });
 btn('Done',x,y+40+d.rooms.length*62,170,28,()=>hasBack()?goBack():dismiss(),'gold')
}
// ---- The table can show the live bait: three pots with what is really in the jars.
const baitTable=a=>a.k==='table'&&!a.off&&!menuShut('Bait');
function baitPot(k,x,y){
 let n=state.insects?.jar[k]||0,s=sideSize(),small=fn=>fine(s<1?grain:1,fn);
 rect(x-5,y-13,10,14,'k');rect(x-4,y-12,8,12,'#cfeee6');rect(x-4,y-4,8,4,['d','m','f'][k]);rect(x-4,y-4,8,1,['e','l','h'][k]);
 small(()=>{for(let i=0;i<min(n,3);i++){let u=x+[0,-1.5,1.5][i]+(k===2?sin(T*5+i*2)*1.2:0),v=y-[5,8,10][i]+(k===2?cos(T*4+i)*1:0);spr(baitKinds[k].icon,u,v,s<1?s:.5)}});
 rect(x-3,y-11,1,8,'w');rect(x-5,y-16,10,4,'k');rect(x-4,y-15,8,2,['r','l','s'][k]);rect(x-4,y-15,8,1,'w')
}
function onShow(k){return interiorData().rooms.reduce((n,r)=>n+r.items.filter(a=>a.k===k).length,0)}
function inStore(k){interiorData();return pieceOwned(k)-onShow(k)}
// Try the open middle of the room first, then anywhere it fits.
function freeSpot(r,k){
 let a={k,x:0,y:0},[w,d]=pieceSize(a),list=[],wall=pieceLayer(a)===2,mid=r===roomNow()?round(camX/18)+5:5;
 for(let y=wall?-1:0;y<=(wall?-1:ROOM_D-d);y++)for(let x=0;x+w<=roomWide(r);x++)list.push([abs(x+w/2-mid)+abs(y+d/2-4),x,y]);
 list.sort((p,q)=>p[0]-q[0]);let at=list.find(([,x,y])=>pieceFits(r,{k,x,y}));return at&&{x:at[1],y:at[2]}
}
function placePiece(k){
 if(inStore(k)<1)return false;if(scene!=='floor')openFloor();let r=roomNow();if(!r||inStore(k)<1)return false;let at=freeSpot(r,k);if(!at){notify('No room for it here');return false}
 arranging??={pick:-1,at:null,undo:[]};rememberRoom();r.items.push({k,...at});arranging.pick=r.items.length-1;showSpot({k,...at});dismiss();chime(830);notify('Drag it into place');save();return true
}
function buyPiece(k){
 let [name,cost,rank]=shopPieces[k],d=interiorData();
 if(reputation()<rank)return notify('Opens at shop rank '+rank);
 if(state.coins<cost)return notify('Save '+(cost-state.coins)+' more coins');
 if((d.owned[k]||0)>=99)return;
 state.coins-=cost;d.owned[k]=(d.owned[k]||0)+1;fx('win');if(!placePiece(k))notify(name+' is in storage');save()
}
// Pieces sell for half price. The ones that came with the shop are not for sale.
function sellPiece(k){
 let d=interiorData();if(inStore(k)<1||d.owned[k]<=(starterPieces[k]||0))return notify(inStore(k)<1?'Store it first':'It came with the shop');
 d.owned[k]--;state.coins+=floor(shopPieces[k][1]/2);if(arranging)arranging.undo=[];chime(920);save()
}
