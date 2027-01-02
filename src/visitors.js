// Visitors at the counter, their questions, ranks and memories.
function reputation(){let n=xpNow();return ranks.filter(q=>n>=q[1]).length}
// Requests require an explicit action, tips never spend stock.
// XP each rank starts at. Every step is bigger than the last. tools/balance.cjs shows how long each takes.
const ranks=[
 ['Newcomer',0,'Open for visitors and collect tips.'],
 ['Critter Keeper',120,'Bunting and more looks in Buy.'],
 ['Habitat Specialist',300,'Larger barrel holds 5 pours.'],
 ['Nature Expert',600,'Orchid window and brass fittings.'],
 ['Wildlife Sanctuary',1050,'Pond filters halve algae growth.'],
 ['Master Keeper',1700,'Misting boosts damp plants by 25%.'],
 // From here on a rank opens a special piece. They are in special-pieces.js.
 ['Wildlife Champion',2600,'A rose arch and a pearl clam.'],['Grand Keeper',3900,'A windmill and a ship bell.'],['Living Legend',5800,'A crystal arch for any tank.'],['Friend of Nature',8400,'A lighthouse for any tank.'],['Wild Guardian',11900,'A globe of the real moon.'],['Nature Keeper',16500,'A statue of your own critter.']
];
const locals=[
 ['Poppy','Nature writer','flower','r','f','p','I am writing about local wildlife.'],
 ['Idris','Landscape gardener','grass','t','b','#b97651','I would love to see a leafy corner.'],
 ['Mina','Wildlife artist','gem','z','A','p','Can I sketch a contented resident?'],
 ['Noah','School teacher','book','j','d','#df9963','When should our class visit?'],
 ['Ada','Florist','leaf','#99508d','D','p','Could I buy some spare twigs?'],
 ['Theo','Pond keeper','drop','s','k','#94543c','Show me a clean watering spot.']
];
// A new game has no barrel: state.noBarrel is true until it is bought, and absent in every older save. It is the first thing a new shop buys.
const FIRSTBARREL=25,firstBarrel=()=>min(FIRSTBARREL,state.coins);
// The bigger barrel holds seven more pours and gathers two at a time.
const BARREL=200;
function shopData(s=state){
 return s.street??={name:'Mosswood',styles:[0,0,0,0,0,0,0],regulars:[0,0,0,0,0,0],day:'',served:0,turn:0,next:0,tips:0,visits:0,passed:0}
}
function nextRank(){let r=reputation();return r===ranks.length?'The highest rank of all':xpLeft(r+1)+' XP to rank '+(r+1)}
// What Ada buys, which depends on what a tank's shelf can hold: [what it is, how many are spare].
const spareOf=t=>{let k=!t.water?'twigs':t.salt?'wrack':'pondweed';return [k,t.bag[k]||0]};
function bestBay(id){
 let best=-1,score=-1;
 state.tanks.forEach((t,i)=>{
 if(!t.pet?.name)return;
 let c=stats(t),v=[c.flower,c.green,t.pet.coat*4+t.pet.bond/10,t.pet.knowledge.length,spareOf(t)[1],t.water?c.clean/50:c.wet,comfort(t,c)/20,t.pet.bond/20,-t.pet.coat/9][id]+comfort(t,c)/100;
 if(v>score){best=i;score=v}
 });return best
}
function refreshStreet(n){
 let s=shopData();
 if(s.day!==dateKey(n)){s.day=dateKey(n);s.served=0;s.passed=0;s.next=0}
 return s
}
// Somebody new sets off for the shop every CALLEVERY, and up to CALLERS of them wait for you, so playing once a day misses nobody.
// They come in one at a time, a few uneven minutes apart. No page says when the next one is due: s.since is when the queue was last empty.
// A new shop's first visitors follow each other quickly, as walking around inside waits for them.
const CALLERS=4,CALLEVERY=5*HR,DAYCALLS=6;
const callersDue=(s,n)=>s.since==null?CALLERS:clamp(floor((n-min(s.since,n))/CALLEVERY),0,CALLERS);
function spendCall(s,n){s.since=max(s.since==null?0:min(s.since,n),n-CALLERS*CALLEVERY)+CALLEVERY}
// While two or more still wait they come in sooner, so a short visit once a day earns as much as it should.
const calmGap=(s,n=now())=>{if(helped()<VISITS)return 90000;let r=(Math.imul(s.turn+7,0x9e3779b1)>>>16)%4;return callersDue(s,n)>1?90000+r*20000:(3+r)*60000};
function caller(n=now()){
 let s=shopData();
 return s.served<DAYCALLS&&callersDue(s,n)>0&&n>=s.next&&state.tanks.some(t=>t.pet?.name)?s.turn%s.regulars.length:-1
}
// Each paid visit samples actual welfare at the half-hour boundary of the tank simulation.
// Independent per-bay cursors prevent duplicate tips on a second tick.
// While you are away, the first eight hours can earn tips. That is when the care you gave still shows.
function visitTip(t,p,end,began){
 if(!p.name||practice)return;
 let due=t.tipDue??=end+HR/2;
 if(end<due)return;
 t.tipDue=due+(1+floor((end-due)/(HR/2)))*HR/2;
 if(end>began+8*HR)return;
 let s=shopData();s.visits++;
 if(min(p.food,p.drink,p.fun)<25||p.health<70||comfort(t)<65)return;
 let charm=statOf(p,3)-5,pay=1+(p.coat>=3?1:0)+(p.moonlit||t.mate?.moonlit?1:0)+(reputation()>=3?1:0)+(residents(t).length>=4?1:0);
 if(charm>0&&Math.random()<charm*.2)pay++;
 if(charm<0&&pay>1&&Math.random()<-charm*.15)pay--;
 state.coins+=pay;s.tips+=pay;
 thought(p,end,'A customer left '+pay+(pay===1?' coin':' coins')+' by my bay.','heart',4*HR)
}
// Poppy and Noah ask about the resident. A regular works through a different question each visit.
const FIRST_TRY=3,quizBeds=['log','leaves','moss','grass','rock','twigs','reeds','flower'];
function quizFor(id,t){
 let p=t.pet,s=shopData(),n=s.regulars[id],mix=Math.imul(p.seed*7+s.turn*131+id*17+3,0x5bd1e995),r=rng(Math.imul(mix^mix>>>15,0x2c1b3c6d)^mix>>>9),goal,answer,wrong=[],look='';
 let shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){let j=r(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
 let other=(a,b)=>[...new Set([...shuffle(a),...shuffle(b)])].filter(q=>q!==answer);
 let topic=id===0?['food','bed'][n%2]:id===6?['warm','wake'][n%2]:id===7?['bed','trait','food'][n%3]:['wake','status','trait'][n%3],best=max(...statNames.map((_,i)=>statOf(p,i))),lower=statNames.filter((_,i)=>statOf(p,i)<best);
 // A critter whose traits are nearly all equal has no clear best one.
 if(topic==='trait'&&lower.length<2)topic='status';
 if(topic==='food'){
 goal='Which food does '+p.name+' like best?';answer=favouriteFood(p);look='habits';
 // Something else it eats comes first, so only the real favourite will do.
 let own=[...new Set(Object.values(diets[p.kind]))];wrong=[...other(own,[]).slice(0,1),...other(kinds.filter(k=>k!==p.kind).map(k=>species[k][3]),[]).filter(a=>!own.includes(a))]
 }else if(topic==='bed'){
 let pref=preferences(p),own=tastes[p.kind][1];goal='Where does '+p.name+' most like to sleep?';answer=shortItem(pref.bed);look='likes';
 wrong=[...own,...shuffle(quizBeds.filter(a=>!own.includes(a)))].map(shortItem).filter(a=>a!==answer)
 }else if(topic==='warm'){
 goal='My bus heater has a mind of its own! How warm does '+p.name+' like it?';answer=rangeText(p.kind,p);look='warm';wrong=other(kinds.filter(k=>abs(tempRange[k][0]-rangeOf(p.kind,p)[0])>3).map(k=>rangeText(k)),[])
 }else if(topic==='wake'){
 let night=profileOf(p.kind).nocturnal;goal='When does '+oneKind(p.kind)+' normally wake up?';answer=night?'After 9 pm':'After 9 am';wrong=[night?'After 9 am':'After 9 pm'];look='clock'
 }else if(topic==='status'&&mythic(p.kind)){
 goal='Where would you find a real '+lowName(p.kind)+'?';answer=redLevels.FT[0];wrong=other(p.kind==='Moss sprite'?['In damp woods','Under old logs','On mossy walls']:['Near volcanoes','In hot deserts','Deep in caves'],[]);look='status'
 }else if(topic==='status'){
 let name=redList[p.kind][1];goal='We are learning about real wildlife. How is the '+(lowName(name)===name?name:name[0].toLowerCase()+name.slice(1))+' doing?';answer=redLevels[redList[p.kind][0]][0];wrong=other(['LC','NT','VU','EN'].map(k=>redLevels[k][0]),[]);look='status'
 }else{
 answer=shuffle(statNames.filter((_,i)=>statOf(p,i)===best))[0];goal='Which of these is the strongest trait '+p.name+' has?';wrong=shuffle(lower);look='traits'
 }
 return {goal,answer,options:shuffle([answer,...wrong.slice(0,2)]),look}
}
function jobFor(id,t){
 let p=t.pet,c=stats(t),s=shopData(),goal='',ok=true,price=10,action='Show habitat';
 // Only the first answer to a question earns the bonus.
 if(id===0||id===3||id===6||id===7)return {ok,price,action,bonus:s.miss===s.turn?0:FIRST_TRY,...quizFor(id,t)};
 switch(id){
 case 1:
 goal='Grow 3 greenery in a single bay. This one has '+c.green+'.';ok=c.green>=3;price=14;break;
 case 2:
 goal='Bring food, water and fun to 60% each. Keep health at 60% too.';ok=min(p.health,p.food,p.fun,p.drink)>=60;price=13;action='Pose for Mina';break;
 case 4:
 {let [k,n]=spareOf(t);goal=(k==='twigs'?'Sell one spare set of twigs':'Sell one spare '+stock[k][0].toLowerCase())+' from My supplies. You have  '+n+'.';ok=n>0;price=16;action='Sell '+(k==='twigs'?'twigs':stock[k][0].toLowerCase())}break;
 case 5:
 goal=t.water?'Keep the water clear for '+p.name+'. It is '+round(c.clean)+'% clean, and needs to be '+CLOUDY+'%.':'Provide a clean dish or pond with water for a thirsty resident.';ok=t.water?c.clean>=CLOUDY:t.cells.some((a,i)=>waterSource(t,i));price=13;break
 case 8:
 goal='May I record '+p.name+'? It has to be calm, so the tank needs 65% comfort. It has '+round(comfort(t,c))+'%.';ok=comfort(t,c)>=65&&p.health>=60;price=13;action='Shh, recording!';break;
 }
 return {goal,ok,price,action,answer:'',options:[],bonus:0}
}
let browsingBay=0,visitResult=null,wrongTry={turn:-1,list:[]};
// ---- The first visitor. A page says somebody has called, what it pays and where the counter is. If nobody has been helped,
// it comes back up to three times, a good while apart. state.menus.guest holds how often it was shown and when.
const GUESTASKS=3,GUESTWAIT=8*HR;
function guestDue(n=now()){
 let m=state.menus;if(!m||practice||helped()||scene==='room'||menuShut('Counter')||caller(n)<0)return false;
 let g=m.guest;return !g||g.n<GUESTASKS&&(n-g.at>=GUESTWAIT||n<g.at)
}
function openFirstGuest(){let m=state.menus,g=m.guest;m.guest={n:(g?.n||0)+1,at:floor(now())};m.news=m.news.filter(k=>k!=='Counter');show('firstguest');save()}
function firstGuestView(){
 let id=caller();if(id<0)return dismiss();
 let y=modalBox(304,(state.menus?.guest?.n||1)>1?'Still waiting for you!':'Your first visitor!'),t=state.tanks[bestBay(id)],[name,role]=locals[id],pay=jobFor(id,t).price+extraPay(id),asks='They ask about '+t.pet.name+', or for a small favour.';if(wrap(asks,130).some(a=>tw(a)>130)||wrap(asks,130).length>2)asks='They ask about your critters, or for a small favour.';
 frame(X-85,y,170,58,'w','d','h');ctx.save();ctx.beginPath();ctx.rect(X-83,y+2,166,53);ctx.clip();customerArt(id,X-60,y+bust(id),0,1);ctx.restore();
 txt(name,X+17,y+7,'j');txt(role,X+17,y+20,'b');textBlock('Is at your counter now.',X+17,y+35,116,'c');
 helpRows(y+64,[['coin','It pays well','Help '+name+' for about '+pay+' coins. New faces tip extra.'],['heart','Now and then',asks],['till','Find them again','Tap More, then Counter, to see who has called.']]);
 btn('Meet '+name,X-85,y+196,170,31,()=>{menuSeen('Counter');visitCounter();meetCustomer()},'green','heart');btn('Later',X-85,y+231,170,25,()=>{lull=now()+60000;dismiss()},'gold')
}
function meetCustomer(){
 let id=caller();browsingBay=id>=0?bestBay(id):0;visitResult=clueFrom=null;show('visitor')
}
// The first time each visitor is helped they leave a one-off welcome tip. After that they are a regular and add a little each time.
const WELCOME=8;
function extraPay(id){return (shopData().regulars[id]>0?2:WELCOME)+cosyTip()}
function serve(id,t,turn,answer){
 let n=now(),s=refreshStreet(n);
 if(visitResult||caller(n)!==id||turn!==s.turn||!state.tanks.includes(t)||!t.pet?.name)return;
 let task=jobFor(id,t);if(!task.ok)return notify('Check the request first');
 if(task.answer&&answer!==task.answer){
 if(!task.options.includes(answer))return;
 if(wrongTry.turn!==turn)wrongTry={turn,list:[]};
 wrongTry.list.push(answer);s.miss=turn;fx('tap');save();return notify(NOTQUITE)
 }
 if(id===4)t.bag[spareOf(t)[0]]--;
 let meet=!s.regulars[id],bonus=extraPay(id),pay=task.price+bonus+task.bonus;
 state.coins+=pay;s.regulars[id]++;s.served++;s.turn++;spendCall(s,n);s.next=n+calmGap(s,n);
 visitResult={id,pay,first:!!task.bonus,meet};earnVisitMemory(t,id,n);visitResult.xp=gain('visitor');cheered=true;fx('win');save()
}
function passVisit(turn){
 let s=refreshStreet(now());if(caller()<0||s.turn!==turn)return;
 s.turn++;s.passed++;s.next=now()+30000;dismiss();save()
}
function waitLabel(){
 let s=shopData();
 if(!state.tanks.some(t=>t.pet?.name))return 'Name a pet to open';
 return caller()<0?'Quiet for now':'Customer waiting'
}
function remark(id,t){
 let p=t.pet,c=stats(t);
 if(p.coat>=3)return 'A '+coats[p.coat]+' '+lowName(p.kind)+'!';
 if(p.look&&p.moments?.length%2&&(p.look[0]||p.look[3]))return p.look[3]===1?'Look at those little socks!':p.look[3]===2?'Who is that behind the mask?':p.look[3]===3?'What a pretty star!':'I love those markings!';
 if(sleepAt(p,now()))return 'Shh, a sleepy little one!';
 if(t.soiling>=50)return 'Time for a tidy up?';
 return [c.flower?'Those colours!':'I love a new face.',c.green>=3?'What a lush garden!':'Room for more leaves!',p.fun>=65?'Look at that smile!':'A portrait, perhaps?',p.knowledge.length?'A well studied friend!':'So much to learn!',c.twigs?'Lovely little branches!':'I need a tiny favour.',c.wet?'What a lovely oasis!':'A drink would be nice.','Room for one on my bus!','No post for you today!','I could listen all day.'][id]
}
// Every question has a page that holds its answer, and the clue opens it. A bed is found under Personal likes, as Habits only says where
// somebody sleeps now. The clue moves to the critter's tank. Going back returns to the visitor, at the counter or on the shop floor
// (see show and goBack). Closing the page stays with the critter, and its Shop button still leads back to the same room.
const NOTQUITE='Not quite. Try the clue below',cluePages={habits:['habits',()=>{show('pet');profileTab=1}],traits:['traits',()=>{show('pet');profileTab=4}],likes:['personal likes',()=>show('likes')],clock:['daily routine',openClock],warm:['temperature',()=>show('climate')],status:['real life page',p=>openRed(p.kind)]};
const clueLine=(p,look)=>within('Tap to see '+p.name+"'s "+cluePages[look][0]+'.','Tap to see its '+cluePages[look][0]+'.',146);
let clueFrom=null;
function backToVisitor(){if(!clueFrom)return;scene=clueFrom.scene;if(scene==='floor'){roomID=clueFrom.room;folk=clueFrom.folk;cameFrom=null}clueFrom=null}
function openClue(t,look){clueFrom={scene,room:roomID,folk};if(scene==='floor')cameFrom={room:roomID,folk};state.current=state.tanks.indexOf(t);fx('tap');cluePages[look][1](t.pet);scene='home';zoom=null}
// A wrong answer is struck out. The visitor still waits and still pays the usual price.
function quizButtons(y,id,t,turn,task,repeat){
 let pay=task.price+extraPay(id);
 txt(task.bonus?'Right first time  +'+(pay+task.bonus)+' coins   +'+xpFor.visitor[0]+' XP':'Not quite. Still  +'+pay+' coins   +'+xpFor.visitor[0]+' XP',X,y+155,task.bonus?'j':'r');
 task.options.forEach((a,i)=>{let out=wrongTry.turn===turn&&wrongTry.list.includes(a);btn(a,X-84,y+169+i*25,168,23,()=>out?notify(NOTQUITE):serve(id,t,turn,a),out?'off':'green')});
 btn('Visit bay',X-84,y+246,82,24,()=>changeView('home',browsingBay),'gold');
 btn('Pass',X+2,y+246,82,24,()=>passVisit(turn),'gold');
 // The first few questions explain the clue. After that it is a button beside the shop's rank.
 if(helped()<VISITS){frame(X-84,y+272,168,26,'#dff1fb','s','w',1);txt('Not sure?',X-5,y+275,'a');txt(clueLine(t.pet,task.look),X-5,y+286,'b');spr('goto',X+76,y+285);hit('Find a clue',X-84,y+271,168,28,()=>openClue(t,task.look))}
 else{btn('Find a clue',X-84,y+273,82,23,()=>openClue(t,task.look),'gold','book');btn('Shop rank',X+2,y+273,82,23,openShopfront,'dark')}
}
function visitorView(){
 let s=shopData(),id=visitResult?.id??caller(),y=modalBox(id<0?228:340,'At the counter');
 if(id<0){spr('shop',X,y+35,3);txt(waitLabel(),X,y+74,'j');textBlock('People stop by now and then, and wait if you are out. A healthy, comfortable resident also earns a tip every half hour.',X,y+92,155);btn('Shop rank',X-80,y+150,160,28,openShopfront);return}
 let [name,role,icon,,,,hello]=locals[id],repeat=s.regulars[id],turn=s.turn;
 frame(X-85,y,170,58,'w','d','h');ctx.save();ctx.beginPath();ctx.rect(X-83,y+2,166,53);ctx.clip();customerArt(id,X-60,y+bust(id),0,1);ctx.restore();
 txt(name,X+13,y+8,'j');txt(role,X+13,y+23,'b');txt(repeat===1?'Helped once':repeat?'Helped '+repeat+' times':'First visit',X+13,y+38,'c');
 if(visitResult){
 txt('Thank you!',X,y+84,'j','center',2);
 txt('+'+visitResult.pay+' coins    +'+visitResult.xp+' XP',X,y+113,'c');let extra=[...(visitResult.meet?['First visit!  '+WELCOME+' coin welcome tip']:[]),...(visitResult.first?['Right first time!  '+FIRST_TRY+' coin bonus']:[])];extra.forEach((a,i)=>txt(a,X,y+127+i*13,'r'));
 textBlock([ 'That will go in my field guide!','I have just the spot for a garden like this.','I caught that little expression perfectly!','The class will be so excited.','Perfect for a tiny wreath!','That looks so refreshing.','I will tell everyone on the bus.','I will pass that on to the whole lane!','That will sound lovely at midnight.'][id],X,y+143+(extra.length>1?13:0),146);
 let news=yarnReady(id),seed=!news&&townCall(id);txt(news?name+' has something to tell you!':seed?name+(seed.news?' has news of the flowers!':' has a question about flowers'):waitLabel(),X,y+204,'j');if(news){btn('Listen',X-83,y+226,166,26,()=>openYarn(id),'green','heart');callMark(X+73,y+221,'New')}else if(seed){btn(seed.news?'Hear the news':'What is it?',X-83,y+226,166,26,()=>openTownCall(id),'green','flower');callMark(X+73,y+221,'New')}else btn('Shop rank',X-83,y+226,166,26,openShopfront);btn(news||seed?'Another time':'Done',X-83,y+259,166,26,dismiss,'gold');return
 }
 if(!state.tanks[browsingBay]?.pet?.name)browsingBay=bestBay(id);
 let t=state.tanks[browsingBay],task=jobFor(id,t);
 textBlock(yarnHello(id)||hello,X,y+65,161);
 let bay=bayName(browsingBay)+'  /  ',swap=state.tanks.filter(a=>a.pet?.name).length>1?'  /  Swap':'';
 btn(bay+tankName(t,138-tw(bay+swap))+swap,X-82,y+94,164,22,()=>{
 let n=state.tanks.length,i=browsingBay;do i=(i+1)%n;while(!state.tanks[i].pet?.name);
 if(i!==browsingBay)browsingBay=i;else notify('Only one resident here')
 },'gold',icon);
 textBlock(task.goal,X,y+(task.options.length?122:125),158);
 if(task.options.length)return quizButtons(y,id,t,turn,task,repeat);
 txt('+'+(task.price+extraPay(id))+' coins   +'+xpFor.visitor[0]+' XP',X,y+168,'j');
 btn(task.ok?task.action:'Visit bay to prepare',X-84,y+186,168,29,()=>task.ok?serve(id,t,turn,''):changeView('home',browsingBay),'green');
 btn('Visit bay',X-84,y+224,82,26,()=>changeView('home',browsingBay),'gold');
 btn('Pass',X+2,y+224,82,26,()=>passVisit(turn),'gold');
 btn('Shop rank',X-84,y+258,168,26,openShopfront,'dark')
}
function memory(t,id,n,story,place=-1){
 let p=t.pet;if(!p?.name||practice)return;
 let seen=p.moments??=[];if(seen.includes(id))return;
 seen.push(id);let s=shopData(),pages=s.pages??=[];
 let card={id,n,story,name:p.name,kind:p.kind,...(p.breed&&{breed:p.breed}),coat:p.coat,...(p.look&&{look:[...p.look],seed:p.seed||0}),art:isTile(place)?cell(t,place).o||'': ''};
 let index=pages.findIndex(q=>q.n<n);pages.splice(index<0?pages.length:index,0,card);
 s.unread=(s.unread||0)+1;
 thought(p,n,memoryTitles[id]+'! See our scrapbook.','book');
 if(!watching&&!panel&&!game&&n>=now()-1500)notify('Scrapbook - '+memoryTitles[id])
}
// A page about a wish. Each sort of wish has one, the first time it comes true for anybody.
function wishPage(p,n,story,k){
 let s=shopData(),pages=s.pages??=[],card={id:12,n,story,name:p.name,kind:p.kind,...(p.breed&&{breed:p.breed}),coat:p.coat,...(p.look&&{look:[...p.look],seed:p.seed||0}),art:k||''};
 let i=pages.findIndex(q=>q.n<n);pages.splice(i<0?pages.length:i,0,card);s.unread=(s.unread||0)+1
}
function littleMoments(t,p,end,sleep){
 if(!p.name||practice)return;
 if(sleep&&!p.asleep&&isTile(p.nest)){
 placeMemory(t,p,p.nest,end,'napping here');
 let key=p.nest+'-'+(cell(t,p.nest).o||'floor');
 let a=p.bedLog??={};a.count=a.key===key?a.count+1:1;a.key=key;
 if(a.count>=3)memory(t,3,end,'Three sleeps in the very same corner. '+tileName(t,p.nest)+' feels like home now.',p.nest)
 }
 if(p.bond>=12)memory(t,6,end,'The sound of your footsteps is familiar. I know who is coming to look after me.',p.nest);
 if(p.grazed>=3)memory(t,2,end,'Three meals from my own little garden. I know just where to look when I get hungry.',p.snackTile);
 if(!sleep&&clockPhase(end)==='Night'&&t.cells.some(a=>a.o==='lily'&&a.bud>=8))memory(t,9,end,'A star lily was glowing in the dark while I was out exploring.',t.cells.findIndex(a=>a.o==='lily'))
}
function earnVisitMemory(t,id,n){
 if(id===2)memory(t,8,n,'Mina stopped by with a sketchbook. I held very still so she could draw me.',t.pet.nest);
 if(shopData().regulars[id]>=2)memory(t,7,n,locals[id][0]+' came back to see our shop. I think I have a fan!',t.pet.nest)
}
function openMemories(){scrapbookIndex=0;shopData().unread=0;show('scrap')}
function scrapbookView(){
 let y=modalBox(337,'Little moments'),list=shopData().pages||[],a=list[scrapbookIndex];
 if(!a){
 spr('book',X,y+49,4);textBlock('Your first story is waiting. Try feeding a resident at the same spot three times, or let it harvest its own food.',X,y+102,145);
 }else{
 frame(X-85,y,170,106,'w','d','g');
 let dark=clockPhase(a.n)==='Night',v=y+79;
 ctx.save();ctx.beginPath();ctx.rect(X-79,y+6,158,76);ctx.clip();
 rect(X-79,y+6,158,72,dark?'z':'x');
 oval(X+39,y+26,11,11,dark?'w':'g');
 for(let j=0;j<14;j++){oval(X-73+j*11,v-8,10,round(16+sin(j)*4),dark?'n':'t');spr('grass',X-71+j*11,v-11+sin(T+j))}
 rect(X-79,v-7,158,9,'j');
 for(let d of [-1,1]){fern(X+d*64,v,8,28+d);bloom(X+d*61,v-23,d>0?'i':'h')}
 if(a.art)spr(a.art,X-37,v-16,2);
 petSprite(a,X+4,v-23+sin(T*2),3);spr(memoryIcons[a.id],X+34,v-47+sin(T*3));
 ctx.restore();
 txt(a.name+'   /   '+new Date(a.n).toLocaleDateString('en-GB'),X,y+88,'c');
 txt(memoryTitles[a.id],X,y+116,'j');textBlock(a.story,X,y+139,155);
 btn('Newer',X-84,y+208,57,24,()=>scrapbookIndex=max(0,scrapbookIndex-1),scrapbookIndex?'gold':'off');
 txt((scrapbookIndex+1)+'/'+list.length,X,y+216,'b');
 btn('Older',X+27,y+208,57,24,()=>scrapbookIndex=min(list.length-1,scrapbookIndex+1),scrapbookIndex+1<list.length?'gold':'off')
 }
 btn('Shop rank',X-84,y+253,82,26,openShopfront,'gold');btn('Done',X+2,y+253,82,26,dismiss)
}
// Called before art and shop definitions load. Validate by stable IDs, never transient UI references.
function validStreet(s){
 const nat=x=>Number.isSafeInteger(x)&&x>=0,arr=(a,n,fn)=>Array.isArray(a)&&a.length===n&&a.every(fn);
 if(s.rep!=null&&!nat(s.rep))return false;
 let d=s.street;
 // Six at first, and up to three more who come later.
 const y=d?.yarn,met=clamp(Array.isArray(d?.regulars)?d.regulars.length:6,6,locals.length);
 if(y!=null&&!(typeof y==='object'&&arr(y.n,met,a=>nat(a)&&a<=4)&&arr(y.at,met,nat)&&arr(y.r,met,Array.isArray)&&y.r.every((a,i)=>a.length===y.n[i]&&a.every(b=>b===0||b===1))&&Array.isArray(y.ok)&&new Set(y.ok).size===y.ok.length&&y.ok.every(a=>nat(a)&&a<met)))return false;
 if(d!=null&&!(typeof d.name==='string'&&d.name.length<=16&&arr(d.styles,7,nat)&&d.styles.every((x,g)=>x<(g===1||g===2?7:4))&&arr(d.regulars,met,nat)&&typeof d.day==='string'&&
 [d.served,d.turn,d.next,d.tips,d.visits,d.passed,d.unread??0,d.miss??0].every(nat)&&d.served<=6&&(d.since==null||Number.isFinite(d.since)&&d.since>=0)&&
 (d.pages==null||Array.isArray(d.pages)&&d.pages.every(a=>a&&nat(a.id)&&a.id<13&&nat(a.n)&&kinds.includes(a.kind)&&nat(a.coat)&&a.coat<6&&validLook(a.look)&&(a.seed==null||nat(a.seed))&&
 typeof a.story==='string'&&a.story.length<220&&typeof a.name==='string'&&a.name.length<=12&&(!a.art||materials.includes(a.art))))))return false;
 return s.tanks.every(t=>{
 let p=t.pet;
 return (t.tipDue==null||nat(t.tipDue))&&(!p||((p.moments==null||Array.isArray(p.moments)&&p.moments.length<=12&&p.moments.every(x=>nat(x)&&x<12))&&
 (p.bedLog==null||nat(p.bedLog.count)&&typeof p.bedLog.key==='string')))
 })
}
