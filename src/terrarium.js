// Living terrariums: what a tank grows by itself, how wood and stone age, the tiny life in it, and its picture album.
// Nothing here is an item. It is never packed, sold or counted in stats(), so it cannot spoil a habitat or earn coins.
// a.turf is the ground cover on an empty tile and a.lush its hours of growth. a.age counts damp hours of wood and stone, a.grey dry ones.
const turfNames={grass:'Young grass',moss:'Moss',clover:'Clover',fern:'Little ferns',crust:'Living crust',weed:'Water weed shoots',float:'Floating leaves',star:'Starwort carpet'},turfKinds=keys(turfNames),
turfFrom={grass:'grass',moss:'moss',clover:'clover',frond:'fern',pondweed:'weed',crowfoot:'weed',hornwort:'weed',milfoil:'weed',starwort:'star',duckweed:'float'},
woody=['log','rotlog','shelffungi','twigs','branch','stump','driftwood','applebox','cork','burrow','bigLog','bigRoots','rowboatWreck'],stony=['rock','slab','oldwall','cobbles','cave','arch','pot','riverstones','temple','grotto','oldJar'],
FULLTURF=72,OLDWOOD=240,DRYWOOD=120,ageSteps=[24,72,168],SETTLED=25,EASE=.35,albumDays=[0,1,3,7,14,30,60,120,240];
const ages=k=>woody.includes(k)||stony.includes(k),ageStep=a=>ageSteps.filter(h=>(a.age||0)>=h).length,covered=a=>!!a.turf&&a.lush>=36;
const tankStyle=(t,c)=>t.water?'water':c.sand+c.gravel>=4&&c.moist<=3?'dry':'damp';
// How much a settled tank eases your care: up to 35% slower dirt and drying.
const easing=t=>EASE*(t.life?.bal||0)/100;
// Self-sown cover never takes more than a third of a land tank, so critters keep room to walk and be seen.
const roomToGrow=t=>t.cells.filter(a=>a.turf).length<t.cells.length*(t.water?.4:.34);
// Seeds only take now and then: each empty tile has a turn every fourth day.
const seedDay=(i,end)=>(i*5+floor(end/DAY)*3)%4===0,staysBare=(k,i)=>(i*37+11)%10<({crust:3,weed:5,float:3,star:1}[k]??3);
function seedNear(t,i){
 let bed=bedTile(i);
 return neighbors(i,t).flatMap(j=>{let b=t.cells[j],k=turfFrom[b.o]||(b.lush>=36?b.turf:'');return k&&(!t.water||(k==='float'?surfaceTile(i)&&surfaceTile(j):bed))?[k]:[]})
}
function growTurf(t,c,i,a,end,style){
 if(a.o||a.ref!=null||a.wild>=24||t.water&&!bedTile(i)&&!surfaceTile(i)){delete a.turf;delete a.lush;return}
 let crust=style==='dry'&&a.g==='sand'&&!a.w,near=t.water||loamy(a)?seedNear(t,i):crust?['crust']:[],k=a.turf;
 if(k&&(k==='crust'?a.g!=='sand':!t.water&&!loamy(a))){delete a.turf;delete a.lush;k=null}
 if(!k){
 if(t.life.trim||!near.length||!seedDay(i,end)||hasJob(t,'Weed',i)||!roomToGrow(t))return;
 let pick=near[(i*7+floor(end/DAY))%near.length];if(staysBare(pick,i))return;
 a.turf=k=pick;a.lush=0
 }
 let was=a.lush||0,damp=t.water||!!a.w||c.moist>=4||neighbors(i,t).some(j=>t.cells[j].w);
 let rate=t.life.trim?-4:k==='crust'?!crust||a.trail>=3?-1:.35:!damp?-.25:!near.length&&was<36?-.5:k==='moss'&&c.light<=3?.8:.6;
 // A path that is walked every day stays short.
 if(k!=='crust'&&!t.water&&a.trail>=4&&rate>0)rate=was>24?-1:was>=23?0:rate;
 a.lush=clamp(was+rate,0,FULLTURF);
 if(a.lush<=0){delete a.turf;delete a.lush;return}
 if(was<36&&a.lush>=36)historyEvent(t,end,'grass',turfNames[k]+' spread to '+tileRef(t,i)+' by '+(k==='fern'||k==='float'||k==='weed'?'themselves':'itself')+'.','turf'+k,3*DAY)
}
function growOlder(t,c,i,a,end){
 let k=a.o;if(!ages(k))return;
 let damp=t.water||!!a.w||c.moist>=4||neighbors(i,t).some(j=>t.cells[j].w),was=ageStep(a);
 if(!damp){a.grey=min(DRYWOOD,(a.grey||0)+1);return}
 a.age=min(OLDWOOD,(a.age||0)+1);if(a.grey)a.grey=max(0,a.grey-2);
 let now=ageStep(a),where=' '+tileRef(t,i)+'.',what=shortItem(k).toLowerCase();if(now===was)return;
 if(t.water){if(now<3)historyEvent(t,end,'leaf',(now===1?'A soft green coat grew on the ':'Water moss took hold on the ')+what+' at'+where,'coat'+now,DAY);return}
 if(stony.includes(k)){if(now===1)historyEvent(t,end,'leaf','Moss found the '+what+' at'+where,'stone',DAY);return}
 historyEvent(t,end,'leaf',['','Moss crept over the ','Bracket fungi grew on the ','Seedlings sprouted from the '][now]+what+' at'+where,'wood'+now,DAY)
}
// Old wood crumbles into the ground and feeds the plants next to it.
const richSoil=(t,i)=>!t.water&&neighbors(i,t).some(j=>woody.includes(t.cells[j].o)&&t.cells[j].age>=ageSteps[2]);
const greens=t=>t.cells.filter(a=>a.o&&(leafy(a)&&a.o!=='leaves'||furnishings[a.o]?.[2].green)).length;
function litterFood(t){return t.cells.reduce((n,a)=>n+(a.o==='leaves'?2:woody.includes(a.o)&&a.age>=24?2:a.litter>=12?.5:covered(a)?.25:0),0)}
const crusts=t=>t.cells.filter(a=>a.turf==='crust'&&a.lush>=12).length;
const tinyHome=(t,c,style)=>style==='water'?greens(t)>=2:style==='dry'?crusts(t)>=3:c.moist>=3&&litterFood(t)>=3;
const tinyNames={water:'Water fleas',dry:'Living crust',damp:'Springtails'};
// The four parts of a living tank, each worth up to 25, with the next thing that would help it.
function lifeParts(t,c=stats(t)){
 let style=tankStyle(t,c),tiles=t.cells.filter(covered).length,n=greens(t),top=x=>clamp(round(x),0,25),tiny=t.life?.tiny||0;
 let old=t.cells.reduce((s,a)=>s+(ages(a.o)?4+(style==='dry'?4*(a.grey||0)/DRYWOOD:2*ageStep(a)):a.o==='leaves'&&style==='damp'?4:0),0);
 let plants=top(n*(style==='dry'?5:3)+tiles),wood=top(old),water,wet;
 if(style==='water'){water=top(25*(1-(t.soiling||0)/100));wet=water>=20?'Clear':water>=12?'Fair':'Cloudy'}
 else if(style==='dry'){let dish=t.cells.some(a=>a.o==='dish'&&a.w);water=dish?25:12;wet=dish?'Just right':'No drink'}
 else{water=c.moist<1?0:c.moist<3?12:c.moist>9||c.mud>3?14:25;wet=water===25?'Just right':c.moist<3?'Too dry':'Too wet'}
 let stage=v=>v>=20?'Rich':v>=10?'Growing':v?'A little':'None yet';
 return [
 {id:'plants',icon:'grass',name:'Plants',n:plants,word:stage(plants),next:tiles?'Spreading by itself on '+tiles+(tiles===1?' tile':' tiles'):n?style==='dry'?'More dry plants would help':'Watered plants slowly spread':'Add plants to begin'},
 {id:'wood',icon:style==='dry'?'rock':'log',name:style==='dry'?'Weathered things':style==='water'?'Wood and stone':'Wood and leaves',n:wood,word:stage(wood),next:wood>=20?'Getting older every day':style==='dry'?'Add rocks, slabs or driftwood':style==='water'?'Add stones or sunken wood':'Add logs, twigs or leaf litter'},
 {id:'water',icon:'drop',name:'Water',n:water,word:wet,next:water>=20?style==='water'?'Clear right to the far side':style==='dry'?'Dry air, and a dish to drink from':'It rises as mist and falls again':style==='water'?'Change some of the water':style==='dry'?'Fill a water dish':c.moist<3?'Water more soil or add a pond':'Let some of the mud dry out'},
 {id:'tiny',icon:style==='water'?'shrimp':style==='dry'?'sand':'bug',name:tinyNames[style],n:style==='dry'?top(crusts(t)*2.5):top(tiny/4),word:stage(style==='dry'?crusts(t)*2.5:tiny/4),next:tinyHome(t,c,style)?style==='dry'?'It holds the sand together':style==='water'?'They filter the water all day':'They eat mould as it starts':style==='water'?'They need two plants to hide in':style==='dry'?'It forms on undisturbed sand':'They need damp and old leaves'}
 ]
}
const lifeWords=['Settling in','Waking up','Growing together','In balance'],lifeLevel=t=>min(3,floor((t.life?.bal||0)/25));
// One step for every hour that passes, whether or not anybody is looking.
function liveOn(t,c,at,end){
 if(floor(at/HR)===floor(end/HR))return;
 if(!t.life){if(t.cells.filter(a=>a.o||a.g).length<4)return;t.life={bal:0,tiny:0,at:floor(end)}}
 let life=t.life,style=tankStyle(t,c),level=lifeLevel(t);
 for(let [i,a] of t.cells.entries()){growTurf(t,c,i,a,end,style);growOlder(t,c,i,a,end)}
 let had=life.tiny;life.tiny=clamp(had+(style!=='dry'&&tinyHome(t,c,style)?1.5:-1),0,100);
 if(had<SETTLED&&life.tiny>=SETTLED)historyEvent(t,end,'leaf',style==='water'?'Water fleas moved into the plants.':'Springtails moved into the leaves.','tiny',7*DAY);
 let goal=lifeParts(t,c).reduce((n,a)=>n+a.n,0),d=goal-life.bal;life.bal=clamp(life.bal+clamp(d,-1,.5),0,100);
 if(lifeLevel(t)>level)historyEvent(t,end,'heart',['','The tank is waking up.','Everything here is growing together.','This tank is in balance now.'][lifeLevel(t)],'life'+lifeLevel(t),7*DAY);
 let album=t.album??=[];if(album.length<albumDays.length&&end-life.at>=albumDays[album.length]*DAY)album.push(tankPrint(t,floor(end)))
}
// ---- The album. A print is short text, not a photo, so it takes very little of the save: twelve letters for each tile.
const digit=(v,most)=>clamp(floor(9.99*(v||0)/most),0,9);
function tankPrint(t,at){
 let k=[],two=a=>{if(!a.o)return '00';let i=k.indexOf(a.o);if(i<0)i=k.push(a.o)-1;return (i+1).toString(36).padStart(2,'0')};
 let c=t.cells.map(a=>two(a)+(a.g?grounds.indexOf(a.g)+1:0)+min(6,a.w||0)+(a.turf?turfKinds.indexOf(a.turf)+1:0)+digit(a.lush,FULLTURF)+digit(a.age,OLDWOOD)+digit(a.grey,DRYWOOD)+(a.o==='rock'?digit(a.mossAge,72):a.o==='grass'?digit(a.growth,24):digit(a.bud,96))+digit(a.litter,48)+digit(a.caps,42)+(a.o?at-a.at>DAY?2:at-a.at>HR?1:0:0)).join('');
 return {at,k,c}
}
const tankPrints=new WeakMap();
function printTank(t,e){
 let q=tankPrints.get(e);if(q)return q;
 let n=e.c.length/12,back=(s,most)=>(+s+.5)*most/10*(s!=='0');
 q={cells:Array.from({length:n},()=>({})),pet:null,plan:null,chores:[],displays:[],history:[],soiling:0,last:e.at,water:t.water||0,ever:true,...(t.water&&t.scene&&{scene:t.scene}),...(t.water&&t.salt&&{salt:true}),...(t.stones&&{stones:t.stones})};
 for(let i=0;i<n;i++){
 let s=e.c.slice(i*12,i*12+12),a=q.cells[i],k=e.k[parseInt(s.slice(0,2),36)-1];
 if(+s[2])a.g=grounds[s[2]-1];if(+s[3])a.w=+s[3];if(+s[4]){a.turf=turfKinds[s[4]-1];a.lush=back(s[5],FULLTURF)}
 a.age=back(s[6],OLDWOOD);a.grey=back(s[7],DRYWOOD);a.litter=back(s[9],48);a.caps=back(s[10],42);a.placed=now();
 if(k){a.o=k;a.at=now()-[0,2*HR,2*DAY][+s[11]];if(k==='rock')a.mossAge=back(s[8],72);else if(k==='grass')a.growth=back(s[8],24);else a.bud=back(s[8],96)}
 }
 q.cells.forEach((a,i)=>{if(a.o==='pond'||hideouts[a.o])for(let j of footprint(a.o,i).slice(1))if(q.cells[j])q.cells[j].ref=i});
 tankPrints.set(e,q);return q
}
function validLiving(t){
 const num=(x,most)=>x==null||Number.isFinite(x)&&x>=0&&x<=most,life=t.life;
 return t.cells.every(a=>(a.turf==null||turfKinds.includes(a.turf))&&num(a.lush,FULLTURF)&&num(a.age,OLDWOOD)&&num(a.grey,DRYWOOD))&&
 (life==null||typeof life==='object'&&num(life.bal,100)&&num(life.tiny,100)&&Number.isSafeInteger(life.at)&&life.at>=0&&(life.trim==null||typeof life.trim==='boolean'))&&
 (t.album==null||Array.isArray(t.album)&&t.album.length<=albumDays.length&&t.album.every(e=>e&&Number.isSafeInteger(e.at)&&e.at>=0&&Array.isArray(e.k)&&e.k.every(k=>Object.hasOwn(stock,k))&&typeof e.c==='string'&&[768,1440].includes(e.c.length)&&/^[0-9a-z]+$/.test(e.c)&&[...Array(e.c.length/12).keys()].every(i=>parseInt(e.c.slice(i*12,i*12+2),36)<=e.k.length&&+e.c[i*12+2]<=grounds.length&&+e.c[i*12+4]<=turfKinds.length)))
}
// ---- Pictures.
const coverStage=a=>a.turf&&a.lush>=6?a.lush<18?1:a.lush<36?2:a.lush<60?3:4:0;
function coverArt(t,l,top){
 if(!t.cells.some(coverStage))return;let {w,h}=area(t);
 still(t,'cover',t.cells.map(a=>coverStage(a)?a.turf[0]+a.turf[1]+coverStage(a):'').join(),l-4,top-14,w+8,h+20,()=>{for(let [i,a] of tilesOf(t))turfArt(t,i,a)})
}
function turfArt(t,i,a){
 let n=coverStage(a),k=a.turf;if(!n||['weed','float','star'].includes(k))return;
 let [x,y]=tilePoint(i),r=rng(i*613+97),spots=[];
 // Patches reach out to a neighbour with the same cover, so that they join into one carpet.
 for(let j=0;j<[0,2,5,8,11][n];j++)spots.push([x-8+r(17),y-5+r(12)]);
 if(n>2)for(let j of neighbors(i,t))if(t.cells[j].turf===k&&coverStage(t.cells[j])>2){let [u,v]=tilePoint(j);spots.push([round((x*3+u*2)/5)+r(5)-2,round((y*3+v*2)/5)+r(3)-1])}
 spots.sort((p,q)=>p[1]-q[1]);
 if(k==='moss'){
 for(let [u,v] of spots){let s=n>2?4:3;oval(u,v+1,s,2,'a');oval(u,v,s,2,'j')}
 for(let [u,v] of spots){oval(u,v-1,n>2?3:2,1,'l');rect(u-2+r(3),v-2,2,1,'m');if(!r(4)){line(u+1,v-2,u+1,v-5,'j');dot(u+1,v-6,'f')}}
 }else if(k==='clover'){
 for(let [u,v] of spots){oval(u,v+1,3,1,'j');for(let [p,q] of [[-2,0],[1,0],[0,-2]]){rect(u+p,v+q,2,2,'l');dot(u+p,v+q,'m')}dot(u,v+1,'a')}
 if(n>3)for(let j=0;j<2;j++){let [u,v]=spots[(j*5+i)%spots.length];line(u,v,u,v-5,'j');oval(u,v-6,1,1,'w');dot(u,v-5,'i')}
 }else if(k==='grass'){
 for(let [u,v] of spots)for(let j=0;j<3+n;j++){let b=u-3+j+r(2),z=2+n+r(3),e=r(3)-1;for(let q=0;q<z;q++)rect(b+round(e*q*q/z/z*2),v+2-q,1,1,q>z-2?'m':q<2?'a':j%2?'l':'j')}
 }else if(k==='fern'){
 for(let [u,v] of spots.filter((_,j)=>j%2===0))for(let e of [-1,1]){let z=3+n+r(2);for(let q=0;q<z;q++){let b=u+e*q,c=v+1-round(q*1.1-q*q*.09);dot(b,c,'j');if(q){dot(b,c-1,'l');if(q<z-1)dot(b,c+1,q%2?'l':'a')}}}
 }else if(k==='crust'){
 // Knobbly and dotted with lichen, a little darker than the sand and never one solid blot.
 for(let [u,v] of spots){let s=2+r(2);for(let q=-s;q<=s;q++)if(r(4))rect(u+q,v-(abs(q)<s?1:0)+r(2),1,1+r(2),n>2?'#b08a5a':'#cda566')}
 for(let [u,v] of spots){dot(u-1+r(3),v,'#8a6a4c');if(n>1)dot(u+r(5)-2,v-1,['#9aa86a','#c9d6a0','#7f8f5c'][r(3)]);if(n>2){rect(u+r(4)-2,v+r(2),2,1,['#9aa86a','D','#c9d6a0'][r(3)]);dot(u+r(5)-2,v,['g','w','#7f8f5c'][r(3)])}}
 }
}
// Where an object's picture sits, so that growth can follow its real outline.
function outlineOf(t,i,a){
 let k=a.o,[x,y]=tilePoint(i);
 if(hideouts[k]){let [u,v]=hideFoot(i,k),rows=sprites[k+' big'];return [rows,u,v-floor(rows.length/2),1,false]}
 if(t.water){let big=k==='rock'&&i%3!==2;return [sprites[k],x,y-(big?4:2),big?2:1,!!(i%2)]}
 if(newPieces[k])return [sprites[k],x,y+6-Math.ceil(sprites[k].length/2),1,!!(i%2)];
 if(k==='log')return [sprites.log,x,y-3,2,!!(i%2)];if(k==='rock')return [sprites.rock,x,y-4,i%3===2?1:2,!!(i%2)];
 if(k==='twigs')return [sprites.twigs,x+1,y-1,1,i%3===1];return [sprites[k],x,y-1,1,!!(i%2)]
}
function agedArt(t,i,a){
 if(!ages(a.o))return;let step=ageStep(a),grey=(a.grey||0)/DRYWOOD;if(!step&&grey<.2)return;
 let [rows,cx,cy,s,flip]=outlineOf(t,i,a),w=max(...rows.map(q=>q.length)),x=round(cx-w*s/2),y=round(cy-rows.length*s/2),r=rng(i*431+53),wood=woody.includes(a.o);
 let tops=[];for(let c=0;c<w;c++){let b=rows.findIndex(q=>(q[c]||'.')!=='.');if(b>=0)for(let e=0;e<s;e++)tops.push([x+(flip?w-c-1:c)*s+e,y+b*s])}
 tops.sort((p,q)=>p[0]-q[0]);let full=grey>=.2&&!t.water?0:[0,.45,.7,.85][step],lie=u=>.5+.27*sin(u*.41+i*2.1)+.23*sin(u*.97+i);
 if(full){for(let [u,v] of tops)if(lie(u)<full){
 let deep=1+(lie(u)<full-.3?1:0)+(step>2&&lie(u)<full-.5?1:0);
 rect(u,v+1,1,deep+1,t.water?'a':'j');rect(u,v,1,1,t.water?'j':'l');if(!r(3))dot(u,v-1,t.water?'l':'m');
 // Water moss trails up from the wood and stones and sways.
 if(t.water&&step>1&&!((u+i)%4)){let z=3+(u*7+i)%(step>2?6:4);for(let q=1;q<z;q++)dot(u+round(sin(T*1.1+u*.5+q*.4)*q*.22),v-q,q>z-2?'m':q%2?'l':'j')}
 }}
 else for(let [u,v] of tops)if(lie(u)<.25+grey*.6){if(wood){rect(u,v+s,1,1,'D');continue}
  // Lichen: flat round spots of yellow and grey-green.
  if(!((u*7+i*3)%5)){let z=v+s+2+(u*5+i)%7,q=['g','#b9c79a','#e0a24a'][(u+i)%3];rect(u,z,3,1,q);rect(u,z+1,2,1,q);dot(u+1,z,(u+i)%3?'w':'y')}}
 if(t.water||!wood||grey>=.2||!tops.length)return;
 let at=f=>tops[clamp(floor(f*tops.length),0,tops.length-1)],low=y+rows.length*s;
 if(step>1)for(let j=0;j<(step>2?3:2);j++){let [u,v]=at(.2+j*.3+(i%3)*.04),z=min(v+3+j%2*3,low-3);rect(u-2,z,5,1,'h');rect(u-3,z+1,7,1,'o');rect(u-2,z+2,5,1,'c');dot(u-1,z,'w')}
 if(step>2){
 for(let j=0;j<9;j++)rect(cx-w*s/2-1+r(w*s+2),low-2+r(4),1+r(2),1,['b','c','e'][r(3)]);
 let [u,v]=at(.62-(i%2)*.24);line(u,v,u,v-6,'j');for(let q=0;q<3;q++){leaf(u,v-2-q*2,1,4-q,'j','m');leaf(u,v-2-q*2,-1,4-q,'l','m')}
 }
}
// Tiny life: springtails hop about in the litter, and water fleas bob between the plants.
function soilLifeArt(t,mini){
 let n=t.life?.tiny||0;if(mini||n<SETTLED||tool)return;
 let at=t.cells.flatMap((a,i)=>(t.water?leafy(a):a.o==='leaves'||woody.includes(a.o)&&a.age>=24||a.litter>=12||covered(a))?[i]:[]);if(!at.length)return;
 let many=min(9,2+floor(n/14));
 for(let j=0;j<many;j++){
 let slow=floor(T/7+j*.31),i=at[(j*5+slow*3)%at.length],[x,y]=tilePoint(i),r=rng(j*97+slow*31+i),u=x-8+r(17),v=y+r(7)-1;
 if(t.water){let f=(T*.9+j*.4)%1,up=f<.3?f/.3:1-(f-.3)/.7;v=y-9-r(18)-round(up*4);u+=round(sin(T*.5+j)*3);rect(u,v,2,2,'#f3d8b0');dot(u,v-1,'e');dot(u+1,v,'b');continue}
 let f=(T*.45+j*.37)%1,hop=f<.12?sin(f/.12*Math.PI)*6:0,go=f<.12?f/.12:1;u+=round(go*5);
 dot(u,v+1,'#30212d80');rect(u,v-round(hop),2,1,j%3?'w':'D');dot(u+2,v-round(hop),'C')
 }
}
// Warm damp air turns to beads on cool glass, and to a low mist at first light.
function glassMist(t,c){
 if(t.water||tankStyle(t,c)!=='damp'||c.moist<4||(t.life?.bal||0)<20)return;
 let {l,top,w,h}=area(t),phase=clockPhase(),full=phase==='Dawn'?1:phase==='Night'?.8:.35,r=rng(4711);
 alpha(.5*full,()=>{for(let j=0;j<26;j++){let e=j%2,u=e?l+w-4-r(20):l+3+r(20),v=top+3+r(38);rect(u,v,1,j%3?1:2,'x');if(j%5===0)dot(u,v-1,'w')}});
 if(phase==='Dawn')for(let j=0;j<6;j++)alpha(.1,()=>{let u=l+((j*47+T*2.2)%(w+50))-25,v=top+22+j*17;ctx.save();ctx.beginPath();ctx.rect(l,top,w,h);ctx.clip();oval(u,v,24,3,'w');oval(u+9,v-2,15,2,'w');ctx.restore()})
}
// New shoots on a river bed, and leaves that drift away from the duckweed.
function shootArt(t,i,a,l,y){
 let n=coverStage(a);if(!n)return;
 if(a.turf==='float'){let x=l+10+tileCol[i]*20;for(let j=0;j<n+1;j++){let u=x-8+(j*7+i*5)%17,v=y+1+round(sin((u-l)/9+T*1.3)+.7*sin((u-l)/4-T*1.9));rect(u,v-1,3,2,j%2?'l':'m');dot(u+1,v-2,'y');if(j%2)dot(u+1,v+2,'#8fae7a')}return}
 let [x,v]=tilePoint(i);
 // Starwort stays low and closes up into a bright carpet.
 if(a.turf==='star'){for(let j=0;j<1+n*2;j++)starTuft(x-7+(j*6+i*3)%16,v+(j%2?1:5),1+(j+i)%2,j);return}
 for(let j=0;j<n+1;j++){
 let b=x-7+(j*5+i*3)%15,z=2+n*3+(j*7+i)%4;
 for(let q=0;q<z;q++){let u=b+round(sin(T*1.2+i+j+q*.12)*q*.09);dot(u,v+4-q,j%2?'a':'j');if(q%3===2)for(let e of [-1,1])dot(u+e,v+4-q,q>z-4?'m':'l')}
 }
}
// ---- Screens.
let backPage=-1;
const lifeStarted=t=>t.cells.some(a=>a.lush>=12||a.age>=24||a.grey>=24)||(t.life?.tiny||0)>=SETTLED;
function openLiving(){wildStock().living=true;show('living')}
function livingTip(t){return t.pet&&!state.wild?.living&&lifeStarted(t)?[['Something in this tank is growing by itself. Tap here to see what.',openLiving]]:[]}
function livingView(){
 let t=tank(),c=stats(t),parts=lifeParts(t,c),bal=t.life?.bal||0,y=modalBox(331,'Living tank'),p=round(100*easing(t));
 frame(X-85,y,170,33,'n','a','t');txt(lifeWords[lifeLevel(t)],X-77,y+7,'h','left');txt(floor(bal)+'%',X+77,y+7,'w','right');
 rect(X-77,y+20,154,6,'k');rect(X-76,y+21,152,4,'a');rect(X-76,y+21,round(152*bal/100),4,'m');for(let j=1;j<4;j++)rect(X-76+j*38,y+20,1,6,'k');
 parts.forEach((q,j)=>{
 let v=y+37+j*41;frame(X-85,v,170,39,'w','d','h');spr(q.icon,X-73,v+13);
 txt(q.name,X-60,v+5,'k','left');txt(q.word,X+79,v+5,q.n>=10?'j':'c','right');
 rect(X-60,v+16,139,6,'b');rect(X-59,v+17,137,4,'p');rect(X-59,v+17,round(137*q.n/25),4,q.id==='water'?'q':q.id==='wood'?'e':'l');
 txt(q.next,X-60,v+26,'c','left')
 });
 textBlock(p?'Water lasts '+p+'% longer here, and dirt builds up '+p+'% more slowly.':'As a tank finds its balance, it needs less care from you.',X,y+205,164,'j');
 btn('Look back',X-85,y+234,84,25,()=>{backPage=-1;show('lookback')},t.album?.length?'gold':'off','book');
 btn(t.life?.trim?'Let it spread':'Keep it short',X+1,y+234,84,25,()=>{
 if(!t.life)return notify('Nothing has grown yet');t.life.trim=!t.life.trim;save();notify(t.life.trim?'Only what you planted will grow':'Plants will spread again')},'gold');
 btn('Tank status',X-85,y+263,84,25,()=>show('stats'),'gold');btn('Done',X+1,y+263,84,25,dismiss)
}
function lookBackView(){
 let t=tank(),list=t.album||[],n=list.length,i=backPage<0||backPage>=n?n:backPage,live=i===n,e=list[i];
 let y=modalBox(300,'Look back'),day=k=>floor((k-(t.life?.at??k))/DAY),when=live?now():e.at,src=live?t:printTank(t,e);
 let image=shelfSurface(src),q=area(src),k=min(164/q.w,170/image.height),w=round(q.w*k),h=round(image.height*k);
 frame(X-w/2-3,y-1,w+6,h+6,'n','a','t');ctx.imageSmoothingEnabled=k<1;ctx.drawImage(image,0,0,q.w,image.height,X-round(w/2),y+2,w,h);ctx.imageSmoothingEnabled=false;
 txt(live?'Today':day(when)?'Day '+day(when):'The first day',X,y+181,'j');txt(new Date(when).toLocaleDateString('en-GB'),X,y+193,'c');
 btn('Earlier',X-85,y+182,50,24,()=>backPage=max(0,i-1),i?'gold':'off');btn('Later',X+35,y+182,50,24,()=>backPage=i+1>=n?-1:i+1,live?'off':'gold');
 for(let j=0;j<=n;j++)rect(X-(n+1)*4+j*8,y+212,5,5,j===i?'j':'g');
 btn('Living tank',X-85,y+224,84,25,()=>show('living'),'gold','leaf');btn('Done',X+1,y+224,84,25,dismiss)
}
// The line about a tile's own growth in its panel, or '' if there is none.
function growthNote(t,i,a){
 if(a.o)return !ages(a.o)?'':a.grey>=24&&!t.water?woody.includes(a.o)?'Bleached silver by dry air':'Lichen is growing on it':['',t.water?'A soft green coat':'Moss is creeping over it',t.water?'Water moss lives on it':stony.includes(a.o)?'Covered in moss':'Home to bracket fungi',t.water?'Water moss lives on it':stony.includes(a.o)?'Covered in moss':'Feeds the plants beside it'][ageStep(a)];
 return a.turf&&a.lush>=6?turfNames[a.turf]+', grew by '+(['fern','weed','float'].includes(a.turf)?'themselves':'itself'):''
}
