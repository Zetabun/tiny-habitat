// Themed tank sets: pieces that belong together. A tank that has all of them wears a brass plaque.
// Each set pays once, with the clock and never while drawing. state.sets holds when each was finished, and the news to show.
// A set is [name, its ground or its water backdrop, the pieces, a line about it]. New ones go at the end of their half.
const tankSets={
 woodland:['Woodland floor','soil',['leaves','frond','log'],'Ferns and fallen leaves around an old log.'],
 meadow:['Summer meadow','soil',['flower','clover','nest'],'Flowers and clover, with a warm nest between them.'],
 desert:['Desert den','sand',['cactus','slab','cave'],'Hot stones, a cactus and a cave for the shade.'],
 village:['Toadstools','soil',['moss','shroom','caphouse'],'A little house where the toadstools grow.'],
 bog:['Misty bog','soil',['cotton','reeds','pond'],'Cotton grass and reeds around a dark pool.'],
 orchard:['Old orchard','soil',['grass','windfall','applebox'],'Fallen apples in long grass, and a box to hide in.'],
 moor:['Heather moor','soil',['heather','branch','cobbles'],'Purple heather on a high and stony hill.'],
 cove:['Seaside cove','sand',['thrift','kelp','castle'],'Cliff flowers, seaweed and a grand sandcastle.'],
 copse:['Hazel copse','soil',['bluebell','honeysuckle','hazel'],'Bluebells under the hazel, and a climber in flower.'],
 deadwood:['Beetle bank','bark',['shroom','stump','rotlog'],'Old wood left where it fell, for all who live in it.'],
 rain:['Rainforest','soil',['bromeliad','orchid','liana'],'Pools in the leaves, and flowers up among the vines.'],
 dune:['Desert garden','sand',['aloe','saltbush','marigold'],'Everything here grows without a drop of water.'],
 river:['Clear river','river',['crowfoot','duckweed','riverstones'],'White river flowers over a den of stones.'],
 forest:['Weed forest','weeds',['pondweed','milfoil','bigLog'],'Tall weeds that close over a sunken log.'],
 chalk:['Chalk stream','chalk',['crowfoot','starwort','oldJar'],'Bright water, green stars and an old jar.'],
 autumn:['Autumn pool','autumn',['bistort','hornwort','driftwood'],'Still brown water and wood that fell long ago.'],
 falls:['Under the falls','gorge',['pondweed','starwort','grotto'],'A stone cave beside a waterfall.'],
 wreck:['Lost rowboat','deep',['hornwort','milfoil','rowboatWreck'],'A rowboat at rest in the deepest water.'],
 willow:['Willow pool','willow',['waterlily','duckweed','bigRoots'],'Lilies in the shade, and roots to hide in.'],
 ruins:['Sunken ruins','village',['milfoil','bistort','temple'],'A temple in a village under the lake.'],
 pool:['Still rock pool','tidepool',['wrack','barnacles','seashelf'],'Everything the tide leaves behind.'],
 beach:['Sandy bay','sandbay',['sealettuce','mussels','castle'],'A sandcastle that the sea came to visit.'],
 kelp:['Kelp forest','kelpwood',['kelp','dulse','rowboatWreck'],'A lost rowboat under a roof of golden weed.'],
 harbour:['Old harbour','harbour',['rope','coralweed','lobsterPot'],'Rope and a lost pot, where the boats tie up.']
},setIds=keys(tankSets),SETLAND=12,SETWATER=8,SETGROUND=8,SETPAY=[20,30],SETPIECES=4,setFar=['rain','dune'];
// Twelve sets for land, eight for fresh water, and then the ones for seawater.
const setGroup=k=>{let i=setIds.indexOf(k);return i<SETLAND?0:i<SETLAND+SETWATER?1:2},tankSide=t=>!t?.water?0:t.salt?2:1,setWet=k=>setGroup(k)>0,setPay=k=>SETPAY[+setWet(k)],setAt=k=>state.sets?.done[k],setCount=()=>setIds.filter(setAt).length;
const setsReady=()=>settledIn()&&state.known.length>3,setsShut=()=>introOpen('sets')?'':state.known.length>3?soonSay('Tank sets open very soon'):'Find 4 species first';
// The ground or backdrop first, then the pieces, each with whether this tank has it.
function setParts(t,k){
 let [,base,parts]=tankSets[k],own=new Set(t?.cells.map(a=>a.o)),wet=setWet(k),fits=t&&tankSide(t)===setGroup(k);
 return [[base,!!fits&&(wet?sceneOf(t)===scenes[base]:t.cells.filter(a=>base==='soil'?loamy(a):a.g===base).length>=SETGROUND)],...parts.map(o=>[o,!!fits&&own.has(o)])]
}
const setHas=(t,k)=>setParts(t,k).filter(a=>a[1]).length,setOf=t=>t?.pet?.name&&introOpen('sets')?setIds.find(k=>setGroup(k)===tankSide(t)&&setHas(t,k)===SETPIECES)||'':'';
// Why a set cannot be made yet. Its pieces reach the shop with the places they come from.
function setWhy(k){
 if(setAt(k))return '';if(setGroup(k)===2)return seaOpen()?'':'Rock pools come first';if(setWet(k))return fishOpen()?'':'Fish tanks come first. Find 6 species';
 let need=max(0,...tankSets[k][2].map(o=>arrived(o)?0:arrivals[o]||0));return need?'Opens with the '+areas[need].name:tankSets[k][2].some(o=>!arrived(o))?'Opens with a trip to the '+tripPlaces[afarOf(tankSets[k][2].find(o=>!arrived(o)))].name.toLowerCase():''
}
// The tank to talk about: the one in view if it can take the set, or the one that is closest to it.
function setTank(k){
 let list=state.tanks.filter(t=>tankSide(t)===setGroup(k)&&t.pet),here=tank(),best=list.includes(here)?here:list[0];
 for(let t of list)if(setHas(t,k)>setHas(best,k))best=t;
 return best
}
function checkSets(n=now()){
 if(practice||storageBad||!introOpen('sets'))return;
 for(let t of state.tanks){
  if(!t.pet?.name||!t.pet.feeds)continue;
  for(let k of setIds)if(setGroup(k)===tankSide(t)&&!setAt(k)&&setHas(t,k)===SETPIECES){
   state.sets??={done:{},news:[]};state.sets.done[k]=floor(n);state.sets.news.push(k);state.coins+=setPay(k);gain('set');historyEvent(t,n,'ribbon','This tank earned the '+tankSets[k][0]+' plaque.')
  }
 }
}
const validSets=(s,num)=>s.sets==null||!!s.sets.done&&typeof s.sets.done==='object'&&Object.entries(s.sets.done).every(([k,v])=>Object.hasOwn(tankSets,k)&&num(v)&&v>0)&&Array.isArray(s.sets.news)&&s.sets.news.every(k=>Object.hasOwn(tankSets,k));
const setNewsMet=()=>state.sets?.news.shift();
// ---- Pictures. A finished set, painted with the game's own tank for land and its own backdrop for water.
const setModels={};
function setModel(k){
 if(setModels[k])return setModels[k];
 let [,base,[a,b,c]]=tankSets[k],t={...newTank(now()),pet:null,ever:true,chores:[],displays:[]},old=now()-5*DAY,put=(o,...at)=>at.forEach(i=>{t.cells[i].o=o;t.cells[i].growth=9;t.cells[i].bud=60;if(o==='pond')for(let j of footprint(o,i)){t.cells[j].w=6;if(j!==i)t.cells[j].ref=i}});
 t.cells.forEach((q,i)=>{q.g=base;q.at=old;q.placed=old;});
 put(a,8,14,17,23,26);put(b,9,13,22,25);put(c,c==='pond'?11:19);if(c==='pond')for(let i of [13])delete t.cells[i].o;
 return setModels[k]=t
}
function setPicture(k,x,y,w,h){
 let [,base,[a,b,c]]=tankSets[k];
 if(!setWet(k)){let t=setModel(k),image=shelfSurface(t),q=area(t),sh=min(h,image.height-1);ctx.drawImage(image,floor((q.w-w)/2),max(0,q.z-22),w,sh,x,y,w,sh);return}
 ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();scenePicture(base,x,y,w,h);
 let foot=y+h-7,big=sprites[c+' big'],mid=x+floor(w/2),swim=o=>afloat.includes(o);
 for(let [o,at] of [[a,[.1,.24,.9]],[b,[.17,.79,.94]]])at.forEach((f,j)=>{let u=x+round(w*f),rows=sprites[o].length;spr(o,u,swim(o)?y+6+floor(rows/2):o==='rope'?foot-4:foot-rows+j%2*2,swim(o)||o==='rope'?1:2,!!(j%2))});
 if(big)spr(c+' big',mid,foot-floor(big.length/2)+4);else spr(c,mid,foot-sprites[c].length+3,2);ctx.restore()
}
const setIcon=k=>tankSets[k][2][2],baseIcon=k=>setWet(k)?'drop':tankSets[k][1],baseName=k=>setWet(k)?scenes[tankSets[k][1]].name:'8 tiles of '+tankSets[k][1];
// The plaque hangs on the top edge of the tank. Beside a pair's meter only its badge shows. tankSigns puts it in place.
function setPlaque(k,x,y,small){
 let name=tankSets[k][0],w=small?17:tw(name)+22;
 frame(x,y,w,14,'g','c','y',2);spr('ribbon',x+8,y+7);if(!small)txt(name,x+16,y+3,'b','left');
 hit('Plaque: '+name,x-1,y-1,w+2,16,()=>openSet(k))
}
// The page a set is on. Sets for critters from far places have a page of their own, so each page fits the screen.
let setPick='woodland',setHalf=0;const setPage=k=>setFar.includes(k)?3:setGroup(k);
function openSets(side=tankSide(tank())){setHalf=side;show('sets')}
function openSet(k){let why=setsShut()||setWhy(k);if(why)return notify(why);setPick=k;setHalf=setPage(k);show('tankset')}
function setsView(){
 if(setsShut())return show('menu');
 let y=hubBox(326,'Tank sets'),x=X-85,ids=setIds.filter(k=>setPage(k)===setHalf),step=ids.length>8?41:52,up=(52-step)/2|0;
 txt(setCount()+' of '+setIds.length+' plaques',x+2,y+1,'j','left');txt(setPay(ids[0])+' coins each',X+83,y+1,'c','right');
 ids.forEach((k,i)=>{
  let u=x+i%2*86,v=y+13+floor(i/2)*step,why=setWhy(k),won=setAt(k),n=why?0:setHas(setTank(k),k);frame(u,v,84,step-2,won?'y':why?'p':'w',won?'j':'d',won?'m':'g');
  if(why)menuLock(setIcon(k),u+42,v+16-up);else{spr(setIcon(k),u+42,v+16-up);if(won)spr('ribbon',u+12,v+13)}
  txt(tankSets[k][0],u+42,v+(up?20:28),why?'c':won?'j':'b');
  if(!why)for(let j=0;j<SETPIECES;j++){rect(u+24+j*9,v+(up?31:39),8,5,'b');rect(u+25+j*9,v+(up?32:40),6,3,j<n?'l':'p')}else txt('Locked',u+42,v+(up?29:38),'c');
  hit(tankSets[k][0],u,v,84,step-2,()=>openSet(k))
 });
 if(setHalf===2)textBlock('These four are for seawater tanks. Their backdrops are under Views, in the shop.',X,y+134,160,'c');
 if(setHalf===3)textBlock('These two are for critters from far places. Juniper brings the supplies on the first trip to each.',X,y+84,160,'c');
 ['Land','Water','Sea','Far'].forEach((s,i)=>{btn(s,x+i*34,y+224,33,27,()=>setHalf=i,setHalf===i?'green':'gold');hits.at(-1).label=s+' sets'});btn('Done',x+136,y+224,34,27,()=>hasBack()?goBack():dismiss(),'gold')
}
// Goes to the tank first, so a piece is always bought for the right one.
function setShop(k,o){
 let t=setTank(k);if(!t)return notify(setGroup(k)===2?'Make a home in seawater first':setWet(k)?'Give a fish a home first':'Give a land critter a home first');
 let i=state.tanks.indexOf(t);if(scene!=='home'||i!==state.current)changeView('home',i);
 if(scenes[o]&&setWet(k)){openScenes();scenePick=o}else openShop(o)
}
function setView(){
 let k=setPick;if(setsShut()||!tankSets[k])return dismiss();
 let y=modalBox(322,tankSets[k][0]),x=X-85,t=setTank(k),won=setAt(k),parts=setParts(t,k);
 frame(x,y,170,86,'n','a','t');setPicture(k,x+3,y+3,164,80);
 textBlock(tankSets[k][3],X,y+91,166,'b','center',10);
 txt(won?'Plaque earned on '+new Date(won).toLocaleDateString('en-GB',{day:'numeric',month:'long'}):t?(t.pet.name||callKind(idOf(t.pet)))+' has '+parts.filter(a=>a[1]).length+' of '+SETPIECES:setGroup(k)===2?'You have no rock pool yet':setWet(k)?'You have no fish tank yet':'No tank to use yet',X,y+114,'j');
 parts.forEach(([o,have],i)=>{
  let v=y+126+i*29,base=!i,name=base?baseName(k):stock[o][0],cost=base&&setWet(k)?ownScene(o)?'':scenes[o].cost:stock[o][1],own=!base&&t&&left(t,o)>0;
  frame(x,v,170,27,have?'#e1f3bc':'w',have?'j':'d',have?'m':'g');spr(base?baseIcon(k):o,x+17,v+13);txt(name,x+34,v+10,have?'j':'b','left');
  if(have)spr('tick',X+74,v+13);else{if(own)txt('Place it',X+66,v+10,'j','right');else if(cost){txt(cost,X+66,v+10,'c','right');spr('coin',X+56-tw(cost),v+13)}else txt('Use it',X+66,v+10,'j','right');spr('goto',X+75,v+13)}
  hit((have?'Has ':'Get ')+name,x,v,170,27,()=>have?notify(name+' is in place'):setShop(k,o))
 });
 let v=y+246;btn('All sets',x,v,84,28,()=>openSets(setPage(k)),'gold','ribbon');
 btn(t?'Go to the tank':'Done',X+1,v,84,28,()=>{if(!t)return dismiss();let i=state.tanks.indexOf(t);scene==='home'&&i===state.current?dismiss():changeView('home',i)},'green')
}
function setWonView(){
 let k=state.sets?.news[0];if(!k)return dismiss();
 let y=modalBox(262,'A new plaque!'),x=X-85;frame(x,y,170,86,'n','a','t');setPicture(k,x+3,y+3,164,80);
 for(let i=0;i<20;i++)rect(x+6+i*41%158,y+5+(i*7+T*16)%74,2,3,['e','l','r','q'][i%4]);
 let name=tankSets[k][0],w=tw(name)+38;frame(X-floor(w/2),y+76,w,21,'g','c','y',2);spr('ribbon',X-floor(w/2)+13,y+86);txt(name,X+8,y+83,'b');
 txt('+'+setPay(k)+' coins',X,y+108,'j','center',2);textBlock('Everything here belongs together. The plaque stays on the tank as long as the pieces do.',X,y+133,162,'b');
 btn('Lovely!',x,y+188,84,30,dismiss);btn('All sets',X+1,y+188,84,30,()=>{let side=setPage(k);dismiss();openSets(side)},'gold','ribbon')
}
function setsNewsView(){
 let y=modalBox(323,'Themed tank sets!'),x=X-85,isNew=!hasBack();
 frame(x,y,170,62,'n','a','t');setPicture('woodland',x+3,y+3,164,56);
 helpRows(y+68,[['log','Pieces that match','Each set is a ground, two plants and a hideaway.'],['ribbon','A brass plaque','Finish a set and the tank wears a plaque for it.'],['coin',SETPAY[0]+' coins or more','Each set pays once. It works in any tank you like.']]);
 textBlock('Find them under More, in Rank.',X,y+203,166,'c');
 btn(isNew?'See the sets':'Go to the sets',x,y+217,170,31,()=>openSets(),'green','ribbon');btn(isNew?'Later':'Done',x,y+252,170,25,()=>hasBack()?goBack():dismiss(),'gold')
}
// A hint for a tank that is one piece short, or for somebody who has not finished a set yet.
function setTip(t){
 if(!introOpen('sets')||!t.pet?.name)return [];
 let k=setIds.find(k=>setWet(k)===!!t.water&&!setAt(k)&&!setWhy(k)&&setHas(t,k)===SETPIECES-1);
 if(k)return [['One more piece makes this tank a '+tankSets[k][0]+'. Tap here to see it.',()=>openSet(k)]];
 return setCount()?[]:[['Matching pieces make a themed tank set. Tap here to see them.',()=>openSets()]]
}
