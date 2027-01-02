// Water tanks for fish: buying one, the filter, clean water, how it looks and how fish swim.
// Seawater and everything else about rock pools is in sea-tank.js.
// t.water is 1 in a water tank and 0 in one that was drained again, so nobody pays twice. Ordinary tanks do not have it.
// Rows 5 to 7 of the tiles are the river bed, row 0 is the surface, and everything between is open water.
const WATERTANK=90,FILTER=80,CHANGE=40,BED=5,CLOUDY=50;
const bedTile=i=>tileRow[i]>=BED,surfaceTile=i=>tileRow[i]===0;
const FISHNEED=6,fishWait=()=>'Fish can be kept once you have found '+FISHNEED+' species',fishOpen=(s=state)=>s.known.length>=FISHNEED||s.start==='stream'||s.known.some(isFish)||s.tanks.some(t=>t.water!=null);
function validWater(s){return validScenes(s)&&s.tanks.every(t=>(t.water==null||[0,1].includes(t.water)&&!(t.water&&t.cells.length>64))&&(t.filter==null||t.filter===true)&&residents(t).every(p=>p.fond==null||fonds[p.kind]?.includes(p.fond))&&(!t.water||![...residents(t),t.young,t.gone?.pet,t.egg].some(p=>p&&!waterFits(t,p.kind)))&&(t.salt==null||typeof t.salt==='boolean'&&t.water!=null))}
// Only an empty tank can change, because everyone in it would need to move out first.
function waterBlock(t){return !t?'No tank here':large(t)?'Large tanks cannot hold water':t.pet||t.gone||t.plan?'Somebody lives here':t.egg?'An egg is inside':t.water==null&&state.coins<WATERTANK?'Need '+(WATERTANK-state.coins)+' more':''}
function fillTank(t){
 let why=waterBlock(t);if(why){notify(why);return false}
 if(t.water==null)state.coins-=WATERTANK;
 // Whatever stood in the tank goes back to its supplies.
 t.cells.forEach((a,i)=>{for(let n=0;n<2;n++)if(a.ref==null&&(a.o||a.g))pack(t,i)});
 t.displays=t.displays&&[];t.cells=t.cells.map(()=>({}));t.chores=[];t.history=[];t.soiling=0;t.fog=0;t.note='';delete t.brood;delete t.upkeep;delete t.life;delete t.den;delete t.album;
 t.water=t.water?0:1;if(t.salt)t.salt=false;tool='';fx(t.water?'splash':'tap');save();return true
}
function openWaterTank(){let t=tank();if(!t)return;show(t.water?'watercare':'watertank')}
function buyFilter(t){
 if(!t?.water||t.filter)return false;if(state.coins<FILTER){notify('Need '+(FILTER-state.coins)+' more coins');return false}
 state.coins-=FILTER;t.filter=true;historyEvent(t,now(),'filterBox','Fitted a filter.');fx('win');notify('Filter fitted!');save();return true
}
// One pour of fresh water takes out a good part of the dirt.
function changeWater(t){
 if(!t?.water)return false;if((t.soiling||0)<5){notify('The water is clean');return false}
 if(!left(t,'water')){notify('No water left. Tap Buy for a jug.');return false}
 spendWater(t);weekStep('pours');
 let fits=t.pet&&homeFits(t.pet.kind,stats(t),t.pet);t.soiling=max(0,t.soiling-CHANGE);changedAt=T;
 if(t.pet){thought(t.pet,now(),'Fresh water! That feels lovely.','drop',HR);historyEvent(t,now(),'drop','Changed some of the water.','water',HR);if(!fits&&homeFits(t.pet.kind,stats(t),t.pet))t.pet.fun=min(100,t.pet.fun+5)}
 progress('care');fx('splash');chime(840);save();return true
}
// How dirty the water gets in an hour. Fish, and any mess left lying about, cloud it. A filter clears it.
function cloudRate(t,dirt){return min(4,(t.pet?1.5:0)+(t.mate?.7:0)+((t.shoal?.length||0)+sideFolk(t).length)*.2+dirt*.8)*(1-easing(t))-(t.filter?3:0)}
const clearWord=n=>n>=75?'Clear':n>=CLOUDY?'Fair':'Cloudy';
function cloudHint(t){
 if(!t.water||!t.pet||(t.soiling||0)<40)return null;
 return [t.soiling>=100-CLOUDY?'The water is cloudy and '+petName(t.pet)+' does not like it. Tap here to change some.':'The water is getting cloudy. Tap here to change some.',openWaterTank]
}
// Algae grows on the glass, faster in bright light.
function agePool(t,c,h){
 t.fog=(t.fog||0)+h*(c.light>=4?1.5:c.light<2?.5:1)*(t.filter?.6:1)*(t.help?.snail?.on?.6:1)*(1-easing(t));
 if(t.fog>=20&&!hasJob(t,'Algae')){let i=8+floor(t.last/HR)*7%32;addJob(t,'Algae',i);t.fog=0}
 ageBed(t,h)
}
// ---- What may go where.
function wetPlace(t,k,i){
 let a=t.cells[i];
 if(k==='water')return 'Change the water in Care';
 if(!aquatic.includes(k))return 'Not for a water tank';
 if(wrongWater(t,k))return t.salt?stock[k][0]+' needs fresh water':stock[k][0]+' needs seawater';
 if(afloat.includes(k))return !surfaceTile(i)?stock[k][0]+' floats on top':a.o?'There is already an item here':'';
 if(!bedTile(i))return t.salt?'Put it on the sea bed':'Put it on the river bed';
 if(layable(k))return a.g?'Pack this ground first':'';
 let all=footprint(k,i);if(all.some(j=>!t.cells[j]))return 'Needs '+hideouts[k].w+' tiles side by side';
 if(all.some(j=>j!==i&&t.displays?.some(d=>d.i===j)))return 'Move the displayed find first';
 return all.some(j=>t.cells[j].o||t.cells[j].ref!=null)?all.length>1?'Clear '+all.length+' tiles side by side':'There is already an item here':''
}
// The tile under a tap. Things go on the bed or the surface, whichever they belong to, and a tall plant can be tapped anywhere.
function wetTile(t,x,y){
 let c=floor((x-X+80)/20),r=floor((y-Y+68)/16);if(c<0||c>7||r>7||r<-1)return -1;r=max(0,r);
 let k=tool==='move'?relocating?.k:tool;if(afloat.includes(k))return c;if(aquatic.includes(k))return max(r,BED)*8+(hideouts[k]?min(c,8-hideouts[k].w):c);
 if(r<2&&t.cells[c].o)return c;if(r>=3&&r<BED&&leafy(t.cells[BED*8+c]))return BED*8+c;
 let big=t.cells[r*8+c].o?-1:hideUnder(c,r)(t);if(big>=0)return big;
 return r*8+c
}
// ---- Drawing.
const waterInk=scenes.river.ink;
function pebbleBed(t){
 let {l,top,w,h}=area(t),r=rng(5512),y=top+BED*16-7,sea=t.salt,mud=sea?['#a5917a','#b7a288','#dcc9a4','#c4b191','#93806d','#d6c4a2','#8d8794']:['#8a7d6c','#9c8e79','#c4b596','#a99b84','#77695b','#bcae92','#6b6673'];
 rect(l,y+3,w,h-BED*16+4,mud[0]);
 for(let u=0;u<w;u++){let v=y+round(2+1.6*sin(u/13)+sin(u/5));rect(l+u,v,1,8,mud[1]);dot(l+u,v,mud[2])}
 for(let i=0;i<190;i++){let u=l+r(w),v=y+5+r(h-BED*16+2);rect(u,v,1+r(3),1,mud[3+r(4)])}
 if(sea)seaBedBits(l,y,w,h-BED*16);let dye0=gravelInk(t);
 for(let [i,a] of t.cells.entries()){
  if(!a.g||!bedTile(i))continue;
  let [x,v]=tilePoint(i),q=rng(i*91+7);x-=10;v-=8;let sand=a.g==='sand';
  // Neighbouring patches run together, and the outside corners are rounded.
  let same=(dc,dr)=>t.cells[tileId(tileCol[i]+dc,tileRow[i]+dr)]?.g===a.g;
  let base=sand?'#e8cf94':dye0[0];
  // Row by row, so the outer edges wander and the corners stay round.
  for(let n=0;n<16;n++){let L=same(-1,0)?0:q(3)+(n<3&&!same(0,-1)?4-n:n>12&&!same(0,1)?n-11:0),R=same(1,0)?0:q(3)+(n<3&&!same(0,-1)?4-n:n>12&&!same(0,1)?n-11:0);rect(x+L,v+n,20-L-R,1,base);if(!n&&!same(0,-1))for(let j=0;j<4;j++)rect(x+5+q(9),v-1,2+q(3),1,base)}
  for(let j=0;j<13;j++){let u=x+2+q(15),b=v+2+q(12);if(sand)rect(u,b,1+q(3),1,j%2?'#f6e5b4':'#cfae72');else{rect(u,b+1,3,1,dye0[1]);rect(u,b,3,1,dye0.length>4?pebbleInk(dye0,i*5+j):dye0[j%2?2:3])}}
 }
}
function ripples(l,y,w,t0=T){
 for(let u=0;u<w;u++){let v=y+round(sin(u/9+t0*1.3)+.7*sin(u/4-t0*1.9));rect(l+u,v,1,2,'#e2fbf5');dot(l+u,v+2,'#a5e8ea')}
}
function bubble(x,y,r){if(r<2){dot(x,y,'#d8fbff');return}oval(x,y,r,r,'#b9f1f7');oval(x,y,r-1,r-1,'#5dbfd6');dot(x-1,y-1,'w')}
function wetPlant(t,i,a,x,y){
 let k=a.o,old=now()-a.at,tall=old>DAY?1:old>HR?.8:.6,sway=u=>sin(T*1.2+i*.9+u*.09)*(1.2+u*.075);
 // Each stem keeps its own height, lean and rhythm, so a clump never lines up into a grid. Stems at the back are darker.
 let weed=k==='pondweed',n=weed?5:6;
 for(let j=0;j<n;j++){
  let o=weed?[3,0,4,1,2][j]:[5,0,3,1,4,2][j],back=j<2,h=round((weed?24+(i*7+o*11)%13:32+(i*5+o*13)%12)*tall),b=x-8+o*(weed?4:3)+(i+o)%2,lean=(o-(n-1)/2)*.09,cut=(i*3+o*5)%5,at=u=>b+round(sway(u+o*13)+lean*u);
  for(let u=0;u<h;u++)rect(at(u),y+5-u,1,1,back?'n':weed?'a':'j');
  if(weed)for(let u=3+cut%4;u<h;u+=4){
   // A whorl of leaves that curl up at the tips, smaller towards the top.
   let r=max(1,min(4,round((h-u)/4))),v=at(u),q=y+5-u;for(let e of [-1,1]){rect(e<0?v-r+1:v+1,q,r-1,1,back?'a':'j');if(r>1)rect(v+e*r,q-1,1,1,back?'j':'l');if(r>2)dot(v+e*(r-1),q-1,back?'j':(u+o)%3?'l':'m');if(r>3&&!back)dot(v+e*r,q-2,'m')}
   if(u+4>=h)dot(at(h),y+5-h,'m')
  }else{
   // Fine trailing threads, on one side and then the other.
   for(let u=4+cut;u<h;u+=5){let v=at(u),q=y+5-u,e=(floor(u/5)+o)%2?1:-1,ink=back?'j':'l';dot(v+e,q-1,ink);dot(v+e*2,q-2,ink);dot(v+e*3,q-2,back?'l':'m');dot(v+e*2,q,ink)}
   if(tall===1&&o%2===0){let v=at(h),q=y+4-h;rect(v-2,q,5,1,'w');rect(v-1,q-1,3,3,'w');dot(v,q,'g')}
  }
 }
}
function floaters(t,i,a,l,y){
 let x=l+10+tileCol[i]*20;
 for(let j=0;j<7;j++){let u=x-9+(j*7+i*3)%19,v=y+1+round(sin((u-l)/9+T*1.3)+.7*sin((u-l)/4-T*1.9));
  if(j%2)for(let n=0;n<5+j%3*2;n++)if(n%3<2)dot(u+1+round(sin(T+n*.5+j)*.7),v+2+n,'#8fae7a');
  rect(u,v-1,4,2,j%3?'l':'m');rect(u,v-2,3,1,j%3?'m':'y');dot(u+1,v+1,'j')}
}
function filterArt(t,l,y,h){
 if(!t.filter)return;let x=l+w0-9;
 rect(x-4,y-3,11,33,'k');rect(x-3,y-2,9,31,'#3d5566');rect(x-3,y-2,9,3,'#7f9aa6');for(let j=0;j<5;j++)rect(x-2,y+9+j*4,7,2,'#22323f');rect(x-9,y+3,6,5,'k');rect(x-8,y+4,5,3,'#7f9aa6');
 for(let j=0;j<8;j++){let f=(T*(.28+j%3*.05)+j*.137)%1;bubble(x-11-f*22-round(sin(T*3+j)*2),y+6+sin(f*3.1)*9-f*3,j%4?1:2)}
}
const w0=160;
function wetTint(t,l,y,w,h){let d=(t.soiling||0)/100;if(d>.08)alpha(min(.5,d*.55),()=>rect(l,y,w,h,'#7d8f3e'))}
function paintWater(t,c,build,mini){
 let {l,top,w,h,z}=area(t),head=top-z,y=head+max(8,round(z*.4)),deep=top+h-y,night=clockPhase()==='Night';
 still(t,'pool',JSON.stringify([build,y,t.scene||0,t.salt||0,gravelOf(t),t.cells.map(a=>a.g||0)]),l-2,head-2,w+4,z+h+6,()=>{
  rect(l,head,w,z+h+2,'#d9f3ea');
  sceneOf(t).ink.forEach((k,i)=>{let v=y+round(deep*i/6),n=Math.ceil(deep/6)+1;rect(l,v,w,n,k);if(i)for(let u=0;u<w;u+=3)rect(l+u+i%2,v-1-(u*7+i)%3,2,1,k)});
  // What is far off, from the backdrop.
  ctx.save();ctx.beginPath();ctx.rect(l,y,w,deep);ctx.clip();sceneOf(t).far(l,y,w,top+BED*16);ctx.restore();
  pebbleBed(t);
  if(build)for(let i=0;i<64;i++)if(bedTile(i)||surfaceTile(i)){let [u,v]=tilePoint(i);if(surfaceTile(i))v=y+4;alpha(.3,()=>{rect(u-10,v-8,20,1,'n');rect(u-10,v-8,1,16,'n')})}
 });
 sceneOf(t).near?.(l,y,w,top+BED*16-5);
 // Light from above falls in slow shafts and dances on the bed.
 if(!night){
  for(let i=0;i<5;i++){let u=l+12+i*33+sin(T*.21+i*1.7)*10;alpha(.07+.035*sin(T*.7+i*2),()=>{for(let n=0;n<deep-30;n+=2)rect(round(u-n*.34),y+3+n,10+n*.1,2,'#f4ffe0')})}
  alpha(.13,()=>{for(let i=0;i<11;i++){let u=l+4+(i*23)%(w-24),v=top+BED*16+3+(i*17)%41;if(!joins()){for(let n=0;n<16;n++)rect(u+n,v+round(sin(n*.34+T*.9+i)*1.7),1,1+(n>4&&n<11?1:0),'#fffbd0');continue}
   u=round(u);let at=n=>round(sin(n*.34+T*.9+i)*1.7),deep=n=>n>4&&n<11?2:1;for(let n=0;n<16;){let m=n+1;while(m<16&&at(m)===at(n)&&deep(m)===deep(n))m++;rect(u+n,v+at(n),m-n,deep(n),'#fffbd0');n=m}}});
 }
 for(let i=0;i<4;i++){let f=(T*.045+i*.29)%1;bubble(l+15+i*41+round(sin(T*1.4+i)*2),top+BED*16+8-f*(top+BED*16+4-y),i%2?1:2)}
 for(let i=0;i<9;i++)alpha(.35,()=>dot(l+(i*37+T*(1.5+i%3))%w,y+16+(i*29)%(deep-52)+round(sin(T*.6+i)*3),'w'));
 filterArt(t,l,y,h);
 // Back to front, so whatever is nearest covers the rest.
 if(!build)for(let [i,a] of tilesOf(t))if(a.turf==='weed'||a.turf==='star')shootArt(t,i,a,l,y);
 for(let [i,a] of tilesOf(t))if(a.o&&!surfaceTile(i)){
  if(hideouts[a.o]){hideArt(a.o,i);if(!build)agedArt(t,i,a);continue}
  let [x,v]=tilePoint(i);if(toys[a.o]){toyArt(a.o,x,v,i,false,mini?false:playing.get(t)===i);continue}
  alpha(.4,()=>oval(x,v+5,9,2,'#2a3442'));
  if(a.o==='pondweed'||a.o==='crowfoot')wetPlant(t,i,a,x,v);else if(seaPlants.includes(a.o)&&a.o!=='coral'||a.o==='rope')seaPlantArt(a.o,i,now()-a.at,x,v);else if(newPieces[a.o])pieceArt(a.o,x,v,i,t);else if(weedBed.includes(a.o)){ctx.save();ctx.beginPath();ctx.rect(l,head,w,z+h);ctx.clip();bedWeedArt(a.o,i,now()-a.at,x,v,y);ctx.restore()}else{let big=a.o==='rock'&&i%3!==2;spr(a.o,x,v-(big?4:2),big?2:1,i%2);if(a.o==='prism')alpha(.2,()=>oval(x,v-3,12,10,'x'));if(!build)agedArt(t,i,a)}
  if(leafy(a)&&!build&&!mini&&forageOK(t,a,i))for(let j=0;j<3;j++)rect(x+round(cos(T*2+j*2+i)*9),v-12+round(sin(T*2.6+j*2)*6),2,1,j?'h':'o')
  else if(!build&&!mini&&forageOK(t,a,i))for(let j=0;j<2;j++)rect(x+(j?7:-8)+round(sin(T*3+j)*2),v+4,2,1,'o')
 }
 if(!build)soilLifeArt(t,mini);
 for(let [i,a] of t.cells.entries())if(a.o==='duckweed')floaters(t,i,a,l,y);else if(a.turf==='float'&&!build)shootArt(t,i,a,l,y);
 if(t.brood&&!build)wetNest(t);
 ripples(l,y,w);
 for(let [i,a] of t.cells.entries())if(a.o==='bistort')bistortArt(i,now()-a.at,l+10+tileCol[i]*20,y);else if(a.o==='waterlily'&&now()-a.at>HR)lilyPads(i,now()-a.at,tilePoint(i)[0],l,y,w);
 if(!build&&(t.displays||[]).length)findArt(t);
 wetTint(t,l,y,w,deep+2);
 if(changedAt>T-1.6&&t===tank()){let f=(T-changedAt)/1.6;alpha(.5*(1-f),()=>rect(l,y,w,deep,'#d8fbff'));for(let j=0;j<12;j++)bubble(l+8+j*13,y+f*(40+j%4*13),1+j%2)}
 if(night){if(lampLit(t))lampGlow(t,l,top,w,h);else alpha(.3,()=>rect(l,head,w,z+h+2,'#141c4a'));if(moonAtHome(t)&&!build)moonlight(l,top)}
}
let changedAt=-9;
const playing=new WeakMap();
// ---- Families. The fathers of these kinds look after the eggs, in the wild as well.
// A shore crab is the one mother among them.
const eggDads=['Stickleback','Bullhead','Shanny','Shore crab','Lumpsucker','Seahorse'],nestSpot=()=>[X-52,Y+45],fanning=t=>[t.pet,t.mate].find(p=>eggDads.includes(p?.kind)&&p.gender===(p.kind==='Shore crab'?'Female':'Male'));
// Sticklebacks glue weed into a nest, minnows lay among clean gravel and bullheads use the hollow under a stone.
function wetNestArt(k,x,y,s=1){
 if(k==='Bullhead'){spr('riverstones',x,y-2*s,s);return}
 if(k==='Shanny'){spr('seashelf',x,y-2*s,s);return}
 if(k==='Lumpsucker'){oval(x,y+5*s,12*s,3*s,'#2a344266');spr('rock',x,y-2*s,s);return}
 if(k==='Shore crab'){oval(x,y+5*s,13*s,3*s,'#2a344266');for(let e of [-1,1])spr('wrack',x+e*8*s,y-s,s,e<0);return}
 // Perch and crucian carp hang their eggs on water plants.
 if(k==='Perch'||k==='Crucian carp'){oval(x,y+5*s,12*s,3*s,'#2a344266');for(let e of [-1,0,1])spr('pondweed',x+e*8*s,y-(e?1:4)*s,s);return}
 oval(x,y+3*s,13*s,4*s,'#2a344266');
 if(k==='Stickleback'){
  // A mound of woven weed with a hollow in the middle.
  oval(x,y,13*s,6*s,'k');oval(x,y,12*s,5*s,'a');oval(x,y-s,10*s,4*s,'j');
  for(let j=0;j<16;j++){let u=x+(j*7%23-11)*s,v=y+(j*5%9-4)*s;if(abs(u-x)+abs(v-y)*2<20*s)rect(u,v,(2+j%3)*s,s,j%3?'l':'m')}
  oval(x,y-s,6*s,3*s,'n');return
 }
 for(let j=0;j<13;j++){let u=x+(j*7%27-13)*s,v=y+(abs(j*7%27-13)>8?j%2-1:3+j%3-1)*s;rect(u-s,v,3*s,2*s,j%2?'#b9b4b6':'#8d8a93');rect(u-s,v,2*s,s,'#d6cfc4')}
}
function wetNest(t){
 let [x,y]=nestSpot(),k=t.brood.child.kind,low=bedFish.includes(k);if(k==='Seahorse')return;wetNestArt(k,x,y);eggArt(k,x+(low?1:0),y+(low?4:-3));
 for(let j=0;j<2;j++){let f=(T*.4+j/2)%1;alpha(1-f,()=>bubble(x+7+j*3,y-4-f*16,1))}
 if(sin(T*1.7)>.3)spr('heart',x+10,y-16-round(sin(T*1.7)*3))
}
// ---- Swimming. A fish goes from place to place, pauses there, and never leaves the water. A bullhead has no swim bladder, so it stays on the bed.
function poolRoof(t){let {top,z}=area(t);return top-z+max(8,round(z*.4))}
// Every so often it stops for the habit that is all its own, beside whatever that needs.
function swimSpot(t,p,n,sleep){
 if(rooted(p))return rockSpot(t,p,n);
 let own=!sleep&&signTurn(n,p)&&canSign(p)&&signatureOf(p);
 if(own?.at){
  let i=signTile(t,p,n);if(i<0)return swimRoute(t,p,n,sleep);
  let [x,y]=tilePoint(i),o=t.cells[i].o,A=area(t),dx=['sand','gravel'].includes(o||t.cells[i].g)&&!o?0:x>X?-8:8;
  return [clamp(x+dx,A.l+16,A.l+A.w-16),surfaceTile(i)?poolRoof(t)+15:bedFish.includes(p.kind)?y+3:y-(leafy(t.cells[i])?12:o?9:7),'sign']
 }
 let a=swimRoute(t,p,n,sleep);return own?[a[0],a[1],'sign']:a
}
function swimRoute(t,p,n,sleep){
 let A=area(t),low=bedFish.includes(p.kind),roof=poolRoof(t)+13,floorY=A.top+BED*16,at=i=>{let [x,y]=tilePoint(i),o=t.cells[i]?.o;if(hideouts[o]&&p.kind!=='Seahorse')return hideSpot(i,o,p);return surfaceTile(i)?[x,roof+2,o]:[x+(low?0:n%2?9:-9),hideouts[o]?y-26:low?y+3:y-(leafy(t.cells[i]||{})||o==='rope'?16:9),o||'']};
 if(sleep)return at(isTile(p.nest)&&bedTile(p.nest)?p.nest:BED*8+8+p.seed%8);
 if(p.food<35){let i=foodTile(t,p);if(i>=0)return at(i)}
 if(t.brood&&n%2===0&&fanning(t.host||t)===p){let [x,y]=nestSpot();return [x+15,low?y+4:y-7,'nest']}
 if(!sleep){let i=toyTile(t,p,n);if(i>=0)return toySpot(t,p,i)}
 // A seahorse is too tall for a hideout. It would rather hold on to something.
 let homes=t.cells.flatMap((a,i)=>a.o&&(hideouts[a.o]&&p.kind!=='Seahorse'||low?dens.includes(a.o)||['rock','slab','driftwood','wrack','sealettuce','dulse','coralweed','barnacles','mussels',...p.kind==='Lumpsucker'?['kelp']:[]].includes(a.o):profileOf(p.kind).home.includes(a.o)||a.o===preferences(p).decor)&&(!low||bedTile(i))?[i]:[]),spot=favourite(p);
 if(isTile(spot)&&(bedTile(spot)||surfaceTile(spot))&&n%7===3&&(!low||bedTile(spot)))return at(spot);
 if(homes.length&&(low?n%3:n%3===1))return at(homes[(n+p.seed)%homes.length]);
 let u=sin(n*2.4+p.seed),v=cos(n*3.8+p.seed);
 if(p.kind==='Crucian carp')return [X+round((A.w/2-22)*u),floorY+7+round(v*9),'open'];
 return low?[X+round((A.w/2-22)*u),floorY+17+round(v*15),'']:[X+round((A.w/2-20)*u),round((roof+floorY+14)/2+(floorY+14-roof)/2*v*(p.kind==='Minnow'?.7:.95)),'open']
}
function swim(t,close){
 let A=area(t),p=personality(t.pet),low=bedFish.includes(p.kind),pr=profileOf(p.kind),phase=(T*traits[p.trait][0]*paceBias(p)+p.seed)/pr.pace,s=floor(phase),u=phase-s,mixed=!!(t.side||t.mixed),busy=actionUntil>now()&&t===tank()&&!(mixed&&napping(p));
 if(rooted(p))return stayPut(t,p,s,u,close,busy);
 let sleep=sleepAt(p,now())&&!busy,roof=poolRoof(t)+11,keep=(x,y)=>[clamp(x,A.l+14,A.l+A.w-14),clamp(y,low?A.top+BED*16+3:roof+(p.kind==='Seahorse'?9:0),A.top+A.h-(p.kind==='Seahorse'?12:7))];
 let [x,y,,from]=swimSpot(t,p,sleep?0:s,sleep),[a,b,to,into,at]=swimSpot(t,p,s+1,sleep),e=to==='sign'?.35:to==='toy'?.3:['Bullhead','Shanny'].includes(p.kind)?.24:p.kind==='Shore crab'?.42:p.kind==='Seahorse'?.72:p.kind==='Lumpsucker'?.55:['Minnow','Eel'].includes(p.kind)?.6:.5,q=sleep?0:min(1,u/e),f=['Bullhead','Shanny'].includes(p.kind)?1-(1-q)**3:q*q*(3-2*q),flip=sleep?p.seed%2===1:a<x,go=q>0&&q<1;
 x+=(a-x)*f;y+=(b-y)*f;
 // A lumpsucker is no swimmer. It wobbles up, over and down again, and then it holds on.
 if(p.kind==='Lumpsucker'&&go){y-=sin(q*Math.PI)*13;x+=sin(q*22)*1.5}
 let sway=low?0:sleep?sin(T*.9+p.seed)*1.2:sin(T*1.7+p.seed)*2.2;
 if(!low&&!sleep&&!go&&to!=='den'){x+=sin((u-e)*9)*2.5}
 // Everybody it is inside of, or on the way into or out of. They are drawn again in front of it.
 let hid=[...new Set([q<1?from:null,sleep?null:into])].filter(i=>i!=null),inside=(q===1?into:q===0?from:null)??null;
 // Inside, it comes forward until its face is in the opening, and looks about.
 if(inside!=null){let f=sleep?1:q===1?min(1,(u-e)*5,(1-u)*5):0,long=sprites[idOf(p)][0].length*petScale(p)/2;x+=(flip?1:-1)*max(0,long-8)*f;if(!sleep)x+=sin(u*5)*3*f}
 let action=-1,sign=null,toy=null,responding=reaction?.p===p&&T-reaction.at<2.7&&!sleep;
 if(to==='toy'&&q===1&&!sleep&&!responding&&!busy){toy=at;let [dx,dy,back]=toyMove(t.cells[at].o,(u-e)/(1-e),low);x+=dx;y+=dy;flip=back;go=true}
 if(!sleep&&!go&&s%2===0&&to!=='den'&&to!=='toy'&&inside==null){let near=to&&to!=='open';action=['Stickleback','Arctic char','Eel'].includes(p.kind)?(near?0:1):near?1:0}
 if(to==='sign'&&!sleep&&!responding&&q===1&&!busy){action=2;sign=(u-e)/(1-e)}else if(to==='sign')action=-1;
 if(responding){
  let k=T-reaction.at,m=min(1,k*(low?3:2)),r=min(1,(2.7-k)*2),[u1,v1]=keep(reaction.u,reaction.v);
  x=x*(1-r)+(reaction.x+(u1-reaction.x)*m)*r;y=y*(1-r)+(reaction.y+(v1-reaction.y)*m)*r;flip=u1<reaction.x;action=-1
 }
 if(close&&!(mixed&&sleep)&&(game?.mode==='feed'||busy||tool==='drink'))return {x:X,y:low?A.top+BED*16+14:Y+2,lift:0,flip:false,sleep:false,action:-1,wet:true};
 let meal=dining(t,p);
 if(meal&&!sleep&&!responding&&!tool&&!game){
  let [m,n]=tilePoint(meal.i),k=min(1,meal.dt/650,(5200-meal.dt)/850);if(surfaceTile(meal.i))n=roof+3;else if(!low)n-=9;[m,n]=keep(m-8,n);
  return {x:round(x+(m-x)*k),y:round(y+(n-y)*k),lift:0,sleep:false,flip:false,action:-1,dining:meal,wet:true}
 }
 let out=roleMotion(t,attention(t,{x,y:y+(inside!=null?sway*.3:sway),hid,inside,lift:0,sleep,flip,action,sign,toy,u,responding,go}));
 if(out.visit&&!low)out.y-=round(11*out.visit.r);
 // Anything that calls it somewhere else brings it out.
 if(responding||out.visit||out.greeting||out.inspect||out.following||out.role!=null||abs(out.x-x)>2||abs(out.y-y)>4){out.hid=[];out.inside=null;out.toy=null}
 if(close)playing.set(rootOf(t),out.toy??(t.host?playing.get(rootOf(t)):null));
 [x,y]=keep(out.x,out.y);return {...out,x:round(x),y:round(y),lift:0,wet:true}
}
// A fish beats its tail as it swims: every other picture has the tail drawn in by a pixel.
// Those in poolKinds have pictures of their own for this.
for(let k of fishKinds.filter(k=>!poolKinds.includes(k)).flatMap(b=>[b,...breeds[b]||[]]))for(let id of [k,k+' eyes shut'])if(sprites[id])sprites[id+' beat']=sprites[id].map(r=>'.'+r[0]+r.slice(2));
function fishArt(p,x,y,s,flip,sleep,quick){
 if(poolKinds.includes(p.kind))return poolArt(p,x,y,s,flip,sleep,quick);
 let beat=!sleep&&floor(T*(quick?9:3.2)+(p.seed||0)%5)%2;
 petSprite(beat?{...p,pose:' beat'}:p,x,y,s,flip,{},sleep)
}
function fishMoves(t,m,x,z,s){
 let p=t.pet,k=p.kind,d=m.flip?-1:1,puff=(n,r)=>{for(let j=0;j<n;j++){let f=(T*.5+j/n)%1;alpha(1-f*.7,()=>bubble(x+d*(11+j%2*3)*s+round(sin(T*4+j)*1.5),z-f*24*s,r+(j%2)))}};
 let y=z;
 if(m.action===1&&k==='Stickleback'){y+=round(sin(T*7)*2);for(let j=0;j<3;j++)alpha(.5,()=>rect(x-d*(13+j*4)*s,y-3+j*3,3*s,1,'w'))}
 if(m.action===0&&k==='Minnow')for(let j=0;j<4;j++){let f=(T*1.1+j/4)%1;alpha(1-f,()=>rect(x+(j-1.5)*7*s,z-f*9,2,1,j%2?'w':'g'))}
 if(m.action===1&&k==='Bullhead'){for(let e of [-1,1])for(let j=0;j<3;j++){let f=(T*1.2+j/3)%1;alpha(.7*(1-f),()=>oval(x+e*(6+f*9)*s,z+5*s-f*3,2,1,'#c4b596'))}}
 if(m.action===0&&k==='Crucian carp')for(let j=0;j<6;j++){let f=(T*.9+j/6)%1;alpha(.7*(1-f),()=>rect(x+d*(10+(j%3-1)*4*f)*s,z+(5-f*7)*s,2,1,j%2?'#e8d9ae':'#c4b596'))}
 if(m.action===1&&k==='Eel'){y+=round(sin(T*5)*1.5);for(let j=0;j<4;j++){let f=(T*.8+j/4)%1;alpha(.5*(1-f),()=>rect(x-d*(10+f*14)*s,z+(sin(f*7+T*4)*3)*s,3,1,'w'))}}
 if(m.action===0&&k==='Arctic char')for(let j=0;j<3;j++)alpha(.45,()=>rect(x-d*(13+j*5+T*9%5)*s,y-3+j*3,4*s,1,'w'));
 if(m.action===1&&k==='Arctic char')alpha(.35+.2*sin(T*4),()=>oval(x-s,y+2*s,9*s,3*s,'o'));
 if(isSea(k))poolMoves(p,{...m,host:t.host||t},x,z,s,d);else fishArt(p,x,y,s,m.flip,m.sleep,m.go);
 // A bold perch lifts the spines on its back.
 if(k==='Perch'&&m.action===0){let up=round(2+sin(T*6)*1.4);for(let j=0;j<4;j++)rect(x+d*(j*2-4)*s,y-(6+up-abs(j-1))*s,1,(up+1)*s,j%2?'a':'j')}
 if(k==='Perch'&&m.action===1)alpha(.3,()=>{for(let j=0;j<4;j++)rect(x+(j*7-11)*s,y-9*s,2,17*s,'#1d3b3a')});
 if(k==='Bullhead'&&m.action===0){let f=.5+.5*sin(T*5);rect(x+d*3*s-s,z+3*s,3*s,round((1+f*2)*s),'f');rect(x+d*3*s-s,z+3*s+round((1+f*2)*s),3*s,1,'d')}
 if(m.action===0&&k!=='Bullhead'&&!isSea(k)||k==='Shore crab'&&m.action===1||T%7<1.6&&!m.sleep&&!rooted(p))puff(m.action===0?3:2,1);
 if(m.sleep&&T%9<3&&!rooted(p))puff(1,1);
 if(m.responding&&(p.trait==='Playful'||p.bond>=32))spr('heart',x,z-13);
 return true
}
// ---- The screens. First, turning an empty tank into a water tank.
function tankPicture(x,y,wet){
 frame(x,y,74,56,'k','k','D',2);let l=x+4,v=y+6;
 if(!wet){ctx.save();ctx.beginPath();ctx.rect(l,v,66,45);ctx.clip();rect(l,v,66,45,'#9fdcc0');for(let i=0;i<5;i++)fern(l+7+i*13,v+27,2,i+3);rect(l,v+25,66,20,'#7c5a45');rect(l,v+25,66,2,'#8f6d52');for(let i=0;i<22;i++)rect(l+(i*17)%64,v+29+(i*7)%15,2,1,i%2?'#5f4334':'#a07b5c');spr('log',l+47,v+33);spr('grass',l+20,v+31);ctx.restore();return}
 rect(l,v,66,45,'#d9f3ea');waterInk.slice(0,5).forEach((k,i)=>rect(l,v+7+i*7,66,8,k));rect(l,v+36,66,9,'#a99b84');for(let i=0;i<24;i++)rect(l+(i*13)%64,v+37+(i*5)%7,2,1,i%2?'#77695b':'#d0c3a4');
 ripples(l,v+7,66);spr('pondweed',l+10,v+30);spr('riverstones',l+53,v+34);spr('Stickleback',l+32+round(sin(T*.9)*5),v+20+round(sin(T*1.6)*2),1,cos(T*.9)<0);bubble(l+24,v+32-round(T*7%22),1)
}
function waterTankView(){
 let t=tank();if(!t)return dismiss();if(t.water)return show('watercare');
 let own=t.water===0,seaside=seaOpen(),why=waterBlock(t),y=modalBox(312,'Water tank'),x=X-85;
 frame(x,y,170,66,'w','d','g');tankPicture(x+5,y+5,false);tankPicture(x+91,y+5,true);spr('goto',X,y+33);
 textBlock(seaside?'Fill it with water for river fish. After that, sea salt can make it a rock pool.':'Fill an empty tank with water and it becomes a home for river fish.',X,y+73,162,'b');
 frame(x,y+100,170,82,'#dff0f2','s','w');
 [['drop','Clean water, so no dish to fill'],['filterBox','A filter helps to keep it clear'],['temp','Water is 2°C cooler than air'],['crate','Its items go to My supplies']].forEach(([s,a],i)=>{ctx.save();ctx.beginPath();ctx.rect(x+4,y+103+i*19,17,18);ctx.clip();spr(s,x+13,y+112+i*19);ctx.restore();txt(a,x+24,y+109+i*19,'n','left')});
 txt('For '+bayName().toLowerCase()+'. '+(own?'You already own this one.':'You have '+state.coins+' coins.'),X,y+189,'c');
 btn(why||'Fill with water',x,y+202,170,32,()=>{if(why)return notify(why);if(own){if(fillTank(t))dismiss()}else if(fillTank(t)){dismiss();scene='home';notify('Splash! A water tank.')}},why?'off':'green','drop',!own&&!why?WATERTANK:0);hits.at(-1).label='Fill with water';
 if(why&&(t.pet||t.gone||t.plan||t.egg||large(t))){let free=state.tanks.findIndex(b=>!waterBlock(b)||b.water===0&&!b.pet);if(free>=0){btn('Use '+bayName(free).toLowerCase()+' instead',x,y+239,170,24,()=>{state.current=free;fx('tap')},'gold')}else txt('Open another bay and buy a tank for it.',X,y+246,'c')}
 else txt(own?'Drain or fill it whenever it is empty.':'You can drain it again when it is empty.',X,y+246,'c');
}
// Looking after the water.
function waterCareView(){
 let t=tank();if(!t?.water)return dismiss();
 let spare=!t.pet&&!t.egg&&!t.gone&&!t.plan&&seaOpen(),n=round(100-(t.soiling||0)),y=modalBox(spare?350:326,t.salt?'Seawater':'Water'),x=X-85,rate=cloudRate(t,dirtIn(t)),mess=t.chores.length,have=left(t,'water');
 frame(x,y,170,62,'w','d','g');rect(x+5,y+6,52,50,'k');rect(x+6,y+7,50,48,'#d9f3ea');sceneOf(t).ink.slice(0,5).forEach((k,i)=>rect(x+6,y+14+i*8,50,9,k));ripples(x+6,y+14,50);
 if(t.pet)fishArt(t.pet,x+31,y+35+round(sin(T*1.7)*2),1,false,sleepAt(t.pet,now()));wetTint(t,x+6,y+15,50,40);bubble(x+14,y+50-round(T*8%30),1);
 txt(clearWord(n),x+66,y+8,n>=CLOUDY?'j':'r','left',2);rect(x+66,y+27,96,8,'b');rect(x+67,y+28,94,6,'p');rect(x+67,y+28,round(94*n/100),6,n>=CLOUDY?'q':'r');rect(x+67+round(94*CLOUDY/100),y+26,1,10,'k');
 txt(n+'% clean',x+66,y+41,'b','left');txt(rate>0?'Falling':n>=100?'Steady':'Clearing',x+162,y+41,rate>0?'c':'j','right');
 textBlock(n<CLOUDY?'Cloudy water is no fun'+(t.salt?'':' for fish')+'. It never makes them ill, but they grow more slowly until it clears.':rate>0?(t.salt?'Its animals':'Fish')+' cloud the water a little every hour. It needs to stay above 50%.':t.filter?'The filter is keeping up nicely.':t.pet?'The water is as clear as it can be.':'Fresh and ready. Once somebody moves in, it clouds the water a little every hour.',X,y+70,164,'b','center',10);
 btn(have?'Change some water':'Get water',x,y+105,170,32,()=>{if(!have)return openShop('water');changeWater(t)},n>95?'off':'green','drop');hits.at(-1).label='Change some water';
 if(!waterPick(t,x+16,y+139,138,14))txt(have?'Uses 1 pour. You have '+have+'.':'You have no water left.',X,y+142,'c');
 frame(x,y+155,170,64,t.filter?'#e8f4c8':'w',t.filter?'j':'d',t.filter?'m':'g');box(x+5,y+160,26,26,'c');box(x+6,y+161,24,24,'u');spr('filterBox',x+18,y+173);
 txt('Filter',x+37,y+160,'j','left');if(t.filter)txt('Running',x+164,y+160,'j','right');
 textBlock(t.filter?mess>2?'It is working hard. Clean the yellow markers to help it.':'Clears the water all day, even while you are away.':'Clears the water all day, even while you are away.',x+37,y+171,128,'b','left',10);
 if(!t.filter){btn('Buy',x+37,y+192,127,23,()=>buyFilter(t),state.coins>=FILTER?'green':'off','',FILTER);hits.at(-1).label='Buy filter'}
 let empty=!t.pet&&!t.egg&&!t.gone&&!t.plan;
 btn('Status',x,y+225,48,26,()=>show('stats'),'gold');hits.at(-1).label='Tank status';btn('Backdrop',x+50,y+225,62,26,openScenes,'gold');hits.at(-1).label='Backdrops';
 if(empty)btn('Drain it',x+114,y+225,56,26,()=>ask('Drain this tank? Its items go back to your supplies. You can fill it again for free.',()=>{if(fillTank(t))dismiss()}),'gold');else btn(mess?'Clean':'Tidy',x+114,y+225,56,26,()=>{if(!t.chores.length)return notify('All tidy!');task=t.chores[0];tool='brush';dismiss()},mess?'gold':'off');hits.at(-1).label=mess?'Clean up':'All tidy';
 btn(t.salt?'How pools work':'How fish live',x,y+256,84,27,()=>openHelp(t.salt?'sea':'fish'),'gold');btn('Done',X+1,y+256,84,27,dismiss,'green');
 if(spare)btn(t.salt?'Back to fresh water':'Make it seawater',x,y+285,170,23,openSeaTank,'gold','drop')
}
// Tells a keeper that fish can be kept now, and what that takes. Once seen, the hint stops.
// A fish in the carrier, when there is no water tank at all. Without a word about it, every new bay went to whoever lives on land.
const fishMet=(s=state)=>s.known.filter(isFish).length,fishWaits=()=>state.tanks.some(t=>t.water===1)?null:carried().find(p=>isFish(p.kind))||null;
// Where it could go: an empty tank, then a bay without a tank. A tank that is half built for somebody else is left alone.
function fishHome(){
 let p=fishWaits();if(!p||firstShop())return null;
 let bare=state.tanks.findIndex(t=>!large(t)&&!t.sun&&!t.pet&&!t.gone&&!t.plan&&!t.egg&&!t.cells.some(a=>a.o||a.g)),who=p.name||'Your '+lowName(p.kind),bay=smallTanks().length;
 if(bare>=0)return {p,s:who+' needs a water tank. '+bayName(bare)+' is empty.',go:()=>{changeView('home',bare);openWaterTank()}};
 if(bay<state.slots)return {p,s:who+' needs a water tank. Bay '+(bay+1)+' has room.',go:()=>openBay(bay)};
 return null
}
const fishSteps=[['waterTank','Fill an empty tank with water. It costs '+WATERTANK+' coins.'],['fishingRod','Buy a fishing rod. Cast it at any spot on the map with a fish sign.'],['pondweed','Plant weed and lay sand, gravel or stones, then move your fish in.']];
// Follows the player from the first news to the first catch, one thing at a time.
function toFish(){mapSide=0;mapFish=true;spotID=2;if(state.wild.traps[FISHTRAP])trapID=FISHTRAP;openMap()}
function openFishNews(){wildStock().fish=true;show('fishnews')}
function fishTip(){
 let home=state.guide&&fishHome();if(home)return [[home.s+' Tap here.',home.go]];
 if(!state.guide||!state.menus&&!state.known.length||!settledIn()||!fishOpen()||!noFishYet())return [];
 let owned=state.wild?.traps[FISHTRAP],wet=state.tanks.some(t=>t.water===1&&!t.salt);if(state.wild?.set&&state.wild.set.trap===FISHTRAP)return [];
 if(owned)return [['Your fishing rod is ready. Tap here to cast it at the Brook.',toFish]];
 if(wet)return [['Your water tank needs a fish. Tap here to see how to catch one.',openFishNews]];
 if(state.wild?.fish)return [];
 return [['You can keep fish now! Tap here to see how.',openFishNews]]
}
function fishNewsView(){
 let y=modalBox(341,'River fish'),x=X-85,owned=!!state.wild?.traps[3],free=state.tanks.findIndex(t=>!waterBlock(t)&&t.water!==1),wet=state.tanks.some(t=>t.water);
 frame(x,y,170,74,'k','k','D',2);waterInk.slice(0,5).forEach((k,i)=>rect(x+3,y+12+i*10,164,11,k));rect(x+3,y+3,164,9,'#d9f3ea');rect(x+3,y+60,164,11,'#a99b84');
 for(let i=0;i<56;i++)rect(x+4+(i*37)%160,y+61+(i*5)%9,2,1,i%2?'#77695b':'#d0c3a4');
 ctx.save();ctx.beginPath();ctx.rect(x+3,y+3,164,68);ctx.clip();
 for(let [u,o] of [[18,'pondweed'],[34,'crowfoot'],[146,'pondweed']])wetPlant(null,u,{o,at:0},x+u,y+61);spr('riverstones',x+112,y+59);
 fishKinds.slice(0,3).forEach((k,i)=>{let p={kind:k,coat:0,seed:i*3},u=[52,95,128][i],v=[28,38,61][i];fishArt(p,x+u+round(sin(T*.5+i*2)*(i===2?2:14)),y+v+round(sin(T*1.6+i)*(i===2?0:2)),1,cos(T*.5+i*2)<0,false,false)});
 bubble(x+78,y+58-round(T*9%42),2);bubble(x+84,y+58-round((T*9+20)%42),1);ripples(x+3,y+12,164);ctx.restore();
 textBlock('Three fish live in the Brook, and four more in the River and the Lake.',X,y+81,164,'b','center',10);
 fishSteps.forEach(([k,s],i)=>{let v=y+110+i*43;frame(x,v,170,40,'w','d','g');spr(k,x+16,v+20);txt(i+1,x+34,v+16,'j','left',1);textBlock(s,x+44,v+5,122,'b','left',10)});
 btn(owned?'To the Brook':'See the rod',x,y+243,84,28,()=>{if(!owned)return show('outfit');toFish()},'green','');
 btn('Water tank',X+1,y+243,84,28,()=>{if(wet)return changeView('home',state.tanks.findIndex(t=>t.water));if(free<0){changeView('bays');return notify(state.tanks.length<state.slots?'Buy a tank for your empty bay':'Open another bay for it first')}changeView('home',free);openWaterTank()},'gold','drop');
 btn('Got it',x,y+274,170,24,dismiss,'gold')
}
// The river as a picture, for cards.
function riverScene(x,y,w,h,dark,kind){
 if(kind&&isSea(kind))return seaScene(x,y,w,h,dark);
 waterInk.forEach((k,i)=>rect(x,y+floor(i*h/6),w,Math.ceil(h/6)+1,k));rect(x,y,w,4,'#d9f3ea');ripples(x,y+4,w);
 let bed=y+h-12;rect(x,bed,w,12,'#8a7d6c');for(let i=0;i<w;i++)rect(x+i,bed-1+round(sin(i/9)),1,2,'#a99b84');for(let i=0;i<34;i++)rect(x+(i*37)%(w-2),bed+3+(i*5)%8,2,1,i%2?'#77695b':'#c4b596');
 for(let [u,o] of [[12,'pondweed'],[w-13,'crowfoot'],[w-34,'pondweed']])wetPlant(null,u,{o,at:0},x+u,bed+2);spr('riverstones',x+38,bed+1);
 for(let i=0;i<3;i++)bubble(x+30+i*37,bed-3-round((T*7+i*19)%(h-20)),1+i%2);
 if(dark)alpha(.42,()=>rect(x,y,w,h,'#141c4a'))
}
const dirtIn=t=>t.chores.filter(j=>['Scoop','Algae'].includes(j.name)).length;
