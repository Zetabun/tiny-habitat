// Discovering critters, letting them go, and full lives.
function newReserve(n){return {at:floor(n),homes:{},pop:{},follow:null,news:[],past:{},work:{}}}
function validReserve(s){
 const r=s.reserve,nat=x=>Number.isSafeInteger(x)&&x>=0,obj=x=>!!x&&typeof x==='object'&&!Array.isArray(x),id=x=>notices.some(q=>q.id===x),pin=x=>pins.some(q=>q.id===x);
 return r==null||obj(r)&&nat(r.at)&&obj(r.homes)&&Object.entries(r.homes).every(([k,n])=>(kinds.includes(k)||breedNames.includes(k))&&nat(n))&&
 obj(r.pop)&&Object.entries(r.pop).every(([k,n])=>id(k)&&nat(n)&&n<=notices.find(q=>q.id===k).need)&&
 // Habitat work for species without a notice, the best status each has reached, and good news not opened yet.
 (r.care==null||obj(r.care)&&Object.entries(r.care).every(([k,a])=>groupFor(k)?.free&&Array.isArray(a)&&a.length<=5&&a.every(nat)))&&
 (r.best==null||obj(r.best)&&Object.entries(r.best).every(([k,n])=>realKinds.includes(k)&&nat(n)&&n<6))&&
 (r.ups==null||Array.isArray(r.ups)&&r.ups.length<=99&&r.ups.every(a=>Array.isArray(a)&&a.length===3&&realKinds.includes(a[0])&&nat(a[1])&&nat(a[2])&&a[1]<a[2]&&a[2]<6))&&
 // Dates of each release and of paid habitat work. Only a finished notice can have more releases than its count, or any work.
 [r.past,r.work].every((o,w)=>o==null||obj(o)&&Object.entries(o).every(([k,a])=>id(k)&&Array.isArray(a)&&a.length<=(w?5:99)&&a.every(nat)&&(a.length<=(w?0:r.pop[k]||0)||r.pop[k]===notices.find(q=>q.id===k).need)))&&(r.follow===null||pin(r.follow))&&Array.isArray(r.news)&&r.news.length<=pins.length&&r.news.every(pin)&&
 validWalk(r,nat)&&(r.rescued==null||Array.isArray(r.rescued)&&new Set(r.rescued).size===r.rescued.length&&r.rescued.every(x=>rescues.some(q=>q.id===x)))
}
// Kinds found so far, and which have been met as Moonlit: {'Wasp spider':{at,moon}}. The first kind only has an entry once it needs a moon.
function validSorts(s){
 let a=s.sorts;return a==null||typeof a==='object'&&!Array.isArray(a)&&Object.entries(a).every(([k,q])=>(breedNames.includes(k)||!!breeds[k])&&!!q&&Number.isSafeInteger(q.at)&&q.at>=0&&(q.moon==null||q.moon===true))
}
function discoverKind(p,n=now()){
 if(!p.breed||state.sorts?.[idOf(p)])return false;
 (state.sorts??={})[idOf(p)]={at:floor(n)};state.coins+=25;gain('kind',1,p);
 if(breeds[p.kind].every(k=>state.sorts[k]))state.coins+=SORTPAY;
 return true
}
function discover(kind){
 if(state.known.includes(kind))return false;
 state.known.push(kind);state.coins+=25;gain('species',1,{kind,coat:0});return true
}
function arrive(t,now){
 let {kind,critter,egg}=t.plan,p=makePet(critter||{kind},now);
 if(!egg)historyEvent(t,now,'leaf',oneKind(kind).replace('a','A')+' moved into this bay.');
 if([discover(kind),discoverKind(p,now)].some(Boolean))p.reward=25;
 homeWith(t,p,now)
}
// Places belong to one tank. A critter that moves keeps everything else it knows.
function uproot(p){
 delete p.nest;delete p.snackTile;delete p.sipTile;delete p.snackAt;delete p.sipAt;delete p.bedLog;delete p.asleep;delete p.reward;p.meals=[];
 if(p.mind){p.mind.places=[];delete p.mind.missing;delete p.mind.effect}
}
function tidyPlaces(t,p){if(p?.mind)p.mind.places=p.mind.places.filter(a=>t.cells[a.i]?.o===a.k)}
// A permanent page for every named critter that returns to the wild.
function remind(p,n,gift){
 leaveTree(p,n);
 let f={name:p.name,kind:p.kind,...(p.breed&&{breed:p.breed}),coat:p.coat,gender:p.gender,trait:p.trait,stats:[...(p.stats||[5,5,5,5,5])],gen:p.gen||0,at:n,days:max(0,floor(((p.held??n)-p.born)/DAY))+(p.aged||0)};
 if(p.moonlit)f.moonlit=true;if(gift)f.gift=gift;if(p.look){f.look=[...p.look];f.seed=p.seed||0}
 let list=state.friends??=[];list.unshift(f);list.length=min(list.length,60)
}
function retire(t,p,n){
 let extra=!!t.shoal?.includes(p)||sideFolk(t).includes(p);if(!extra&&!t.mate&&!freeYoung(t,n))return false;
 let gift=relics[p.kind]||'Leaf print',who=p.name||p.kind;
 joinReserve(t,p,n);
 entry(p).relics.push({name:who,at:n,gift,...(p.breed&&{breed:p.breed})});storyCheck(n);remind({...p,name:who},n,gift);
 historyEvent(t,n,'heart',who+' returned to the wild.');state.coins+=60;gain('release',1,{...p,name:who});
 if(extra)return leaveSide(t,p)||leaveShoal(t,p);
 if(p===t.pet)t.pet=t.mate||null;
 delete t.mate;delete t.court;fillIn(t,n);t.plan=null;t.step=8;tidyPlaces(t,t.pet);
 if(!t.pet)t.note=who+' is back in the wild. Tap here when the tank is ready for another critter.';
 return true
}
// ---------- The nature reserve. It opens with the first release. A notice counts a healthy adult that leaves from the right habitat.
const popOf=q=>(q.free?state.reserve?.homes[q.kind]:state.reserve?.pop[q.id])||0,noticeDone=q=>popOf(q)>=q.need;
function levelFor(q,n){return !n?0:n>=q.need?3:n*2>=q.need?2:1}
function canLeave(p,n=now()){return !!p&&(!!p.farewell||stage(p)==='Adult'&&n-p.born>=STAY)}
function releaseRows(q,t,p){return [...q.rows(stats(t),t),['Health',floor(p?.health??0),70]]}
const rowMet=([,n,goal,low])=>low?n<=goal:n>=goal;
function countsFor(t,p){let q=noticeFor(p.kind);return q&&!noticeDone(q)&&releaseRows(q,t,p).every(rowMet)?q:null}
// Pays for a rare kind's own notice once, including for releases from before it was pinned.
function rescueCheck(){
 let r=state.reserve;if(!r)return;
 for(let q of rescues)if(noticeDone(q)&&!r.rescued?.includes(q.id)){(r.rescued??=[]).push(q.id);r.news.push(q.id);state.coins+=q.coins;gain('notice');if(r.follow===q.id)r.follow=null}
}
const rescueOpen=p=>{let q=rescueFor(idOf(p));return q&&!noticeDone(q)?q:null};
let lastRelease=null;
const plural=(k,n)=>n===1?lowName(k):k==='Hazel dormouse'?'hazel dormice':k==='Field mouse'?'field mice':k==='Woodlouse'?'woodlice':/(perch|carp|dace|tench|trout|charr?|fish|buna)$/i.test(k)?lowName(k):lowName(k).replace(/y$/,'ie')+'s';
// A notice counts every kind of its species. Each kind still has its own graph.
const groupOf=(q,n)=>plural(q.kind==='Sand lizard'&&sortsFound(q.kind)>1?'Lizard':q.kind,n),anyKind=q=>breeds[q.kind]&&sortsFound(q.kind)>1?' of any kind':'';
function joinReserve(t,p,n){
 let first=!state.reserve,q=countsFor(t,p),r=state.reserve??=newReserve(n);
 r.homes[idOf(p)]=(r.homes[idOf(p)]||0)+1;
 let rare=rescueFor(idOf(p));rescueCheck();
 lastRelease={p:{kind:p.kind,breed:p.breed,coat:p.coat,moonlit:p.moonlit,look:p.look,seed:p.seed},name:p.name||kindOf(p),first,id:q?.id,rare:rare?.id,start:T};
 // Anyone who joins a thriving group still adds to its graph.
 let all=noticeFor(p.kind);if(all&&(q||noticeDone(all))){let list=(r.past??={})[all.id]??=[];if(list.length<99)list.push(floor(n))}
 if(!q)return;
 r.pop[q.id]=popOf(q)+1;
 if(!noticeDone(q))return;
 if(r.follow===q.id)r.follow=null;
 r.news.push(q.id);gain('notice');if(q.coins)state.coins+=q.coins;if(q.gift)unlockDecor(q.gift)
}
// ---------- Populations over time. Nothing is stored but dates, so a graph can never disagree with the notices.
// The numbers belong to the game's reserve. They are not real counts and never change a species' real Red List status.
const popBands=[0,10,25,50],POP_TOP=230,workCosts=[250,500,1000,2000,3000],
workNames={frog:'Dig a pond',hedgehog:'Build log piles',butterfly:'Sow wildflowers',glow:'Plant reeds',lizard:'Lay warm sand',cricket:'Grow long grass',spider:'Plant heather',Woodlouse:'Stack dead wood',Snail:'Plant a hedge',Ladybird:'Leave wild corners',Newt:'Dig a newt pool','Field mouse':'Plant hazel trees',Toad:'Build toad tunnels',Gecko:'Build stone walls','Hermit crab':'Clean the beach',Scorpion:'Mend old walls',Axolotl:'Clean the canals',Earthworm:'Rest the soil',Stickleback:'Plant pondweed',Minnow:'Clean the gravel',Bullhead:'Put back stones',Perch:'Sink old branches','Crucian carp':'Restore farm ponds','Arctic char':'Cool the lakes',Eel:'Build eel ladders','Shore crab':'Tidy the harbour','Beadlet anemone':'Clear old nets',Shanny:'Guard the pools',Starfish:'Seed a mussel bed',Lumpsucker:'Shelter the kelp',Seahorse:'Move the moorings','Stag beetle':'Leave dead wood','Hazel dormouse':'Link up the hedges','Slow worm':'Keep warm banks','Leopard slug':'Leave logs to rot','Dart frog':'Add rain pipes','Leaf insect':'Plant guava trees',Chameleon:'Hang up lianas','Giant millipede':'Fill a leaf bed','Bearded dragon':'Stack warm rocks',Jerboa:'Dig soft dunes','Desert beetle':'Sweep up dry leaves',Tortoise:'Sow marigolds','Garden spider':'Grow tall plants','Wasp spider':'Leave long grass','Zebra spider':'Build a sunny wall','Common lizard':'Pile up logs','Wall lizard':'Stack warm rocks','Green lizard':'Plant sunny scrub','Small tortoiseshell':'Grow nettles','Large blue':'Plant wild thyme',Swallowtail:'Restore the fens','Pool frog':'Dig sunny pools','Tree frog':'Plant pond bushes','Moor frog':'Rewet the bog','Ninespine stickleback':'Grow weedy edges','Greek stickleback':'Guard the springs','Brook stickleback':'Keep marshes wet','Swamp minnow':'Dig mossy ponds','Fathead minnow':'Mend pond banks','Blackside dace':'Plant shady trees','Alpine bullhead':'Cool the streams','Mottled sculpin':'Clear the silt','Lez bullhead':'Protect the river',Ruffe:'Rest the lake bed','Yellow perch':'Replant lake edges',Asprete:'Guard the last river',Tench:'Grow weedy pools',Goldfish:'Mend a slow river','Gengoro-buna':'Bring back reeds','Brook trout':'Shade the brooks','Windermere charr':'Clean the lake','Bull trout':'Open the streams','American eel':'Take out a dam','Japanese eel':'Soften the banks','Longfin eel':'Fit a fish ramp','Edible crab':'Rest the crab beds','Velvet crab':'Keep the kelp wild','Sally Lightfoot':'Clean the rocks','Snakelocks anemone':'Keep pools sunny','Dahlia anemone':'Mark a safe path','Starlet anemone':'Save a salt lagoon','Tompot blenny':'Protect a reef','Montagu\'s blenny':'Spare the barnacles','Butterfly blenny':'Leave big shells','Cushion star':'Put stones back','Ochre star':'Watch the mussels','Sunflower star':'Raise young stars','Pacific lumpsucker':'Tidy the shoreline','Spiny lumpsucker':'Study the cold sea','Smooth lumpsucker':'Stop lost balloons','Knysna seahorse':'Mend a river mouth','White\'s seahorse':'Build sea hotels','Big-belly seahorse':'Plant a sea meadow'};
const workDates=q=>state.reserve?.[q.free?'care':'work']?.[q.id]||[],worksOf=q=>workDates(q).length;
const storyFrom=q=>min(state.reserve.at,storyEvents(q)[0]?.at??Infinity);
const storyBand=v=>clamp(floor(v+1e-9),0,5),storyBest=q=>max(state.reserve?.best?.[q.kind]??0,storyBand(storyStart[redList[q.kind][0]]));
// Reaching a better status for the first time is good news. It waits at the reserve, with its coins.
let storySeen=0;
const bandOf=v=>v>=50?3:v>=25?2:v>=10?1:0;
function releaseResident(t,p){
 if(t.pet!==p||!canLeave(p))return;
 if(!retire(t,p,now()))return notify('Make room for the baby first');
 tool='';show('released');fanfare('goodbye');save()
}
function letGoView(){
 let t=tank(),p=t?.pet;if(!canLeave(p))return dismiss();
 let q=noticeFor(p.kind),live=q&&!noticeDone(q),rows=live?releaseRows(q,t,p):[],ok=live&&rows.every(rowMet),rare=rescueOpen(p),pond=idOf(p)==='Goldfish',y=modalBox((live?318:222)+(pond?26:0),'Release '+petName(p)+'?');
 frame(X-85,y,170,58,'#d6eed8','j','w');petSprite(p,X-55,y+27,2,false,{},false);textBlock('It will live in the nature reserve for good. This cannot be undone.',X+24,y+9,104,'b');
 txt('Leaves a '+(relics[p.kind]||'Leaf print').toLowerCase()+' and 60 coins',X,y+66,'c');let v=y+82;
 // Its own page says never to set a pet goldfish free, so the reserve keeps this one apart.
 if(pond){textBlock('It gets a closed pond. In real life, never let a pet goldfish go.',X,v,164,'c');v+=26}
 if(live){
 txt(q.title+'   '+popOf(q)+'/'+q.need,X,v,'j');rows.forEach((row,i)=>{let [s,n,goal,low]=row,good=rowMet(row),a=v+12+i*21;frame(X-85,a,170,20,good?'#e1f3bc':'w',good?'j':'r',good?'m':'g');txt(s,X-76,a+6,'b','left');txt(n+' / '+(low?goal?'max '+goal:'none':goal),X+76,a+6,good?'j':'r','right')});
 textBlock(rare?ok?'This one counts here, and for '+rare.title+' too!':'It will count for '+rare.title+', but not for this notice yet.':ok?'Everything is ready. This one counts!':'It can still go, but it will not count for the notice yet.',X,v+101,164,ok||rare?'j':'r');v+=126
 }else{textBlock(rare?'It counts for '+rare.title+'.  '+popOf(rare)+' of '+rare.need+' so far.':q||p.breed?'It will help the '+plural(kindOf(p),2)+' there. One more is always welcome.':'It will settle in with the others there.',X,v,164,'j');v+=30}
 btn(live&&!ok&&!rare?'Release anyway':'Release '+petName(p),X-85,v,170,30,()=>releaseResident(t,p),live&&!ok&&!rare?'red':'green','leaf');
 btn('Not yet',X-85,v+34,170,26,dismiss,'gold')
}
function releasedView(){
 let a=lastRelease;if(!a)return openReserve();
 let q=pins.find(b=>b.id===(a.rare||a.id)),y=modalBox(groupFor(idOf(a.p))?307:278,'Welcome home!'),graph=groupFor(idOf(a.p))?29:0;reserveScene(y,a,a.start);
 txt(a.name+' is settling in.',X,y+114,'j');txt('Keepsake saved  /  +60 coins',X,y+128,'c');
 if(q)popMeter(q,y+146);else textBlock(a.first?'The nature reserve is open! Nine notices are waiting for you.':'The warden will send you a picture now and then.',X,y+147,156,'b');
 let news=state.reserve.news.length+(state.reserve.ups?.length||0);
 btn(news?'See the good news!':'Visit the reserve',X-85,y+176,170,30,visitReserve,'green',news?'heart':'leaf');
 if(graph)btn('How did that help?',X-85,y+211,170,25,()=>openLift(idOf(a.p)),'gold','graphIcon');
 btn('Old friends',X-85,y+211+graph,84,25,()=>{friendPage=0;show('friends')},'gold','heart');btn('Done',X+1,y+211+graph,84,25,dismiss,'gold')
}
function restoredView(){
 let q=pins.find(a=>a.id===doneID),y=modalBox(288,q.title);reserveScene(y);
 txt('Rare',X-56,y+115,'r');rect(X-28,y+118,54,2,'j');for(let j=0;j<4;j++)rect(X+22+j,y+115+j,1,7-2*j,'j');txt('Thriving',X+56,y+115,'j');
 textBlock('The '+groupOf(q,2)+' are thriving, thanks to you and '+q.need+' brave critters.',X,y+132,152,'b');
 frame(X-85,y+162,170,43,'#fff1b2','e','w');spr(q.coins?'coin':decor[q.gift][2],X-66,y+182,2);txt('From the warden',X+14,y+169,'c');txt(giftText(q),X+14,y+180,'j');txt(q.coins?'Added to your jar':'Now in your tanks',X+14,y+191,'b');
 btn('Nature reserve',X-85,y+212,112,30,visitReserve,'green','leaf');btn('Done',X+29,y+212,56,30,dismiss,'gold')
}
