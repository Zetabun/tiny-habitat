// The bottom bar, the More drawer, and the welcome and first home.
// Messages that open by themselves keep a minute apart, so a new day never starts with a pile of them.
let lull=0;
const calm=(n=now())=>n>=lull||lull-n>60000;
function waitFor(){let m=state.menus,k=m?.fresh.find(paced),gap=now()-(m?.at||0);return k&&gap>=0&&gap<PACE?k:''}
function menuShut(k){let m=state.menus;if(!m||m.open.includes(k))return '';let first=paced(k)&&k!=='Bait'&&menuInfo[k][2]()&&waitFor();if(first)return 'Take a look at '+first+' first';if(paced(k)&&!UNCOUNTED.includes(k)&&menuInfo[k][2]()&&!menuRoom())return 'Opens another day';let why=menuInfo[k][3];return typeof why==='function'?why():why}
function menuSeen(k){let m=state.menus;if(m){m.fresh=m.fresh.filter(a=>a!==k);if(panel!=='menunews')m.news=m.news.filter(a=>a!==k)}}
function checkMenus(){
 let m=state.menus;if(!m||practice)return;
 let done=homeDone(),at=panel?panel==='book'?tab===2?'Guide':'Book':menuPanels[panel]:menuScenes[scene];
 for(let k in menuInfo)if(!m.open.includes(k)&&(menuInfo[k][2]()||done&&k===at)){
 if(k!==at&&paced(k)){if(k!=='Bait'&&waitFor()||!UNCOUNTED.includes(k)&&!menuRoom())continue;m.at=floor(now());countNew(k)}
 m.open.push(k);
 // Until the first home is done, Mabel's hints and her pointer explain the shop, care and bays.
 if(!done||['Tank','Guide','Routine'].includes(k)||k===at)continue;
 m.fresh.push(k);if(!barMenus.includes(k)&&!isFresh('More'))m.fresh.push('More');
 if(menuInfo[k][1])m.news.push(k)
 }
 if(at&&isFresh(at))menuSeen(at)
}
function doorBtn(k,s,x,y,w,h,fn,colour='gold',sym=''){let shut=menuShut(k);btn(s,x,y,w,h,door(k,fn),shut?'off':colour,shut?tw(s)+22<=w?'lock':'':sym)}
function beginPractice(){
 if(practice)return;
 leaveGame();save();cameFrom=null;practice=state;state=blank(now());state.noBarrel=true;state.coins+=FIRSTBARREL;scene='home';tool='';dismiss()
}
function endPractice(){
 if(!practice)return;
 leaveGame();cameFrom=null;state=practice;practice=null;scene='home';tool='';dismiss();tick();save();notify('Back to your habitat')
}
function firstHome(){
 if(!homeless())return;
 actionUntil=0;reaction=null;state.tanks.push(firstTank());state.current=carryID=0;tool=panel='';scene='home';state.noBarrel?show('barrel'):openBasics();chime(885);dust(X,Y);save()
}
function startTank(){
 if(state.coins<20)return notify('A tank costs 20 coins');
 actionUntil=0;reaction=null;state.coins-=20;state.tanks.push(firstTank());tool='';scene='home';dismiss();chime(885);dust(X,Y);save()
}
function welcome(){
 let z=state.wild?.set,p=carriedOne(),none=!state.tanks.length;
 logo(X,round((Y-38)/2));displayTank();
 let [s,label,go,icon,cost]=unstaffed()?['Raise little creatures and meet the real ones: where they live, how they are doing and how to help.','Start playing',openKeeper,'shop',0]:none&&z?z.trap===FISHTRAP?z.ready?[z.kind?'There is a bite on your rod! Let\'s see who it is.':'Your line has been very quiet.','Go to your rod',openForest,'fishingRod',0]:['Your line is in the water. I think I saw a ripple!','Watch your line',openForest,'fishingRod',0]:z.ready?[z.kind?'There is something in your trap! Let\'s see who it is.':'Your trap is ready to check.','Open the trap',openForest,'basketTrap',0]:['Your trap is set. I think I heard a rustle!','Watch the trap',openForest,'basketTrap',0]:
 homeless()?['Your '+lowName(p.kind)+' needs a home, and I have a spare tank'+(isFish(p.kind)?', already full of water. Let\'s add':'. Let\'s fill it with')+' things it loves.','Set up its home',firstHome,'leaf',0]:
 none&&!p&&!state.known.length?['Hello, I\'m '+keeperName()+'! Let\'s catch your first critter. I will lend you all you need.','Find a critter',openStart,'basketTrap',0]:
 [p&&none?'Your '+lowName(p.kind)+' needs a home. Buy a tank and we will fill it with things it loves.':state.current?'Room for another home! Buy an empty tank for this bay.':'Every critter needs a home. Start with an empty tank.','Buy tank',startTank,'',20];
 dialogue(s,Y+75,51,false,unstaffed()?'Frog':'');
 if(unstaffed()){btn(label,X-91,Y+134,124,29,go,'green',icon,cost);btn('About',X+35,Y+134,56,29,()=>show('about'),'gold','leaf')}else btn(label,X-63,Y+134,126,29,go,'green',icon,cost);
 {let v='Version '+VERSION,w=tw(v)+14,x=unstaffed()?X-88+w/2:X;frame(x-w/2,H-18,w,15,'d','b','e');txt(v,x,H-14,'h');if(unstaffed())btn('Bring my game',X+3,H-20,86,18,bringGame,'gold')}
 if(state.current)btn('Bays',X-89,36,40,20,()=>{scene='bays'},'gold')
}
// What the game is, for anyone who has just opened it. Settings has it too.
const aboutLines=[['basketTrap','Catch little creatures, build them a home and raise their young.'],['book','Read about the real ones: where they live, how many are left and how they are doing.'],['heart','Find out which species need help, and small things you can do for them.']],
aboutFaces=['Hedgehog','Axolotl','Frog','Field mouse','Butterfly','Newt'];
function aboutView(){
 let y=modalBox(342,'About Tiny Habitat'),x=X-85,k=aboutFaces[floor(T/5)%aboutFaces.length],h=maps.world.h;
 rangeMap(k,'world',X-84,y+2);let s=redList[k][1],v=y+h+7;
 frame(X-81,y+h-23,30,22,'w','d','g');spr(k,X-66,y+h-12,1,false,tints[k]||{});txt(s,X,v+2,'j');txt(redLevels[redList[k][0]][0]+'  /  '+redList[k][2],X,v+13,'c');
 aboutLines.forEach(([icon,line],i)=>{let u=v+26+i*41;frame(x,u,170,39,'w','d','g');spr(icon,x+17,u+19);textBlock(line,x+36,u+20-wrap(line,128).length*5,128,'b','left',10)});
 textBlock('Statuses are Red List categories. Facts come from published work. Story creatures and reserves are made up.',X,v+153,166,'c','center',10);
 btn(unstaffed()?'Back':'Done',x,y+269,109,28,dismiss,'green');btn('Credits',x+111,y+269,59,28,()=>{creditPage=0;show('credits')},'gold')
}
// Who the real information comes from. The game is meant to be sold, so docs/SOURCES.md says what may be used and how.
let creditPage=0;
const credits=[
 ['Status words',['Words such as Endangered are Red List categories, from The IUCN Red List of Threatened Species (iucnredlist.org) or a national or European red list.','Each status shows its place and the year it was published. Things change, so look up the latest before you rely on one.','British lists have a page of their own. It is next.']],
 ['British lists',['We checked these against the GB Red List data of June 2026, used under the Open Government Licence v3.','Contains JNCC/NE/NRW/NatureScot data © copyright and database right 2026.','The lists are the work of Amphibian and Reptile Conservation, British Arachnological Society, British Myriapod and Isopod Group, Butterfly Conservation and the Mammal Society.']],
 ['Facts and numbers',['We write every fact in our own words, from studies, governments and nature groups. They include:','Buglife, Froglife, Freshwater Habitats Trust, ICES, JNCC, Natural England, The Wildlife Trusts, Canal & River Trust and RAVON.','US Geological Survey, US Fish and Wildlife Service, state wildlife agencies, the Government of Yukon, INPN in France, the University of Exeter and the Max Planck Society.']],
 ['More sources',['Bat Conservation Trust, BTO, Butterfly Conservation, PTES, RSPB, Thames21, UCL, Wildlife Online and ZSL.','For the Back Garden: Barn Owl Trust, British Dragonfly Society, British Hedgehog Preservation Society, Buglife, GWCT, Plantlife, RHS, Scottish Wildlife Trust, UKMoths, Woodland Trust and the National Bumblebee Nest Survey of 2004.','For the plants: JNCC, BSBI, Garden Organic, Oxford University and RHS.']],
 ['Fish of the world',['The British fish list is the work of Andy Nunn and others, funded by Natural England.','For the fish: Freshwater Biological Association, UK Centre for Ecology & Hydrology, Canal & River Trust, Sea Grant, US National Park Service and the Eastern Brook Trout Joint Venture.','NIWA and the Department of Conservation in New Zealand, and the National Museum of Nature and Science in Tokyo.']],
 ['Rock pools of the world',['For the shore: MarLIN at the Marine Biological Association, Marine Conservation Society, The Wildlife Trusts and the Galapagos Conservation Trust.','Oregon Coast Aquarium, Oregon State University, University of Washington, Birch Aquarium and the US National Park Service.','For the seahorses: Project Seahorse, the Australian Museum, South African National Parks and the government of New South Wales.']],
 ['Crows, burrows, finds',['For the crows: Audubon, the National Wildlife Federation and the University of Washington. For tracks: BBC Wildlife and Countryfile.','For the burrows: Mammal Society, Orthoptera Recording Scheme, University of Lancashire and USDA.','For the finds: British Geological Survey, Natural History Museum, Florida Museum, Portable Antiquities Scheme, Museum of Gloucester and Science Museum Group.']],
 ['Maps and the game',['Map outlines: Natural Earth, public domain, by way of world-atlas by Michael Bostock (ISC licence).','Home areas are rough sketches of where each animal lives, not survey maps.','Your reserve, its graphs and your wild patches are a story. They are not real counts.','Nobody named in these credits has made, checked or endorsed Tiny Habitat.']]
];
function creditsView(){
 let [title,lines]=credits[creditPage],y=modalBox(310,'Credits'),n=credits.length;
 frame(X-85,y,170,20,'n','a','t');txt(title,X,y+6,'y');
 frame(X-85,y+24,170,190,'w','d','g');let u=y+33;
 for(let a of lines){oval(X-77,u+3,2,2,'m');u+=11*textBlock(a,X-70,u,150,'b','left')+6}
 txt((creditPage+1)+' of '+n,X,y+219,'c');
 btn('Previous',X-85,y+232,84,27,()=>{if(creditPage)creditPage--},creditPage?'gold':'off');btn('Next',X+1,y+232,84,27,()=>{if(creditPage<n-1)creditPage++},creditPage<n-1?'gold':'off')
}
// A trolley for Buy. The shop front is only ever the way into the shop itself.
art('trolley','.............. kkk........... .kdkkkkkkkkkk. ..kdfgffgffek. ..kdfgffgffek. ...kdgffgfek.. ...kdgffgfek.. ...kkkkkkkkk.. ...kd......... ...kkkkkkkkk.. ....kck..kck.. ....kkk..kkk..')
// ---------- One bar, the same in every scene. The arrow at the end opens a drawer with everything else.
// A tool or a game only makes sense at the tank, so draw() goes there if either starts somewhere else.
let menuAt=-9;
const needTank=fn=>()=>tank()?fn():notify('Buy a tank first');
function openMap(){if(!state.tanks.length&&!state.known.length&&!wildStock().set)return openStart();mapSide=+farSide(state.wild?.set?.spot??spotID);show('wild')}
function openMenu(){state.menu=true;menuSeen('More');menuAt=T;show('menu')}
function backToTank(){if(scene==='home')dismiss();else changeView('home')}
// What needs the player now, by button name.
function navCalls(){
 let out=new Set(),t=tank(),p=t?.pet&&!t.gone&&needy(t),n=now();
 if(trapReady()||tripBack())out.add('Map');
 if(p?.name&&!napping(p)&&(p.health<40||min(p.food,p.drink,p.fun)<25))out.add('Care');
 if(crowGift()||potCalls()||bedCalls()||growCalls()&&!state.yard.picked||farCalls())out.add('Garden');if(state.reserve?.news.length||state.reserve?.ups?.length||state.reserve&&!state.reserve.walk)out.add('Reserve');if(state.cards?.news.length)out.add('Cards');if(introOpen('post')&&newsWaiting().length)out.add('Friends');if(trailOut())out.add('Map');if(yarnsReady().length)out.add('Visitors');
 if(!helped()&&caller()>=0)out.add('Counter');
 if(carried().some(a=>a.fresh||a.flown))out.add('Carrier');
 if(eggCall())out.add('Eggs');
 if(t?.help?.mist?.on&&!t.help.mist.level||t?.help?.feed?.on&&!t.help.feed.level)out.add('Helpers');
 if(weekCall()||openGoals().some(([id,,goal],i)=>{let b=i<3?state.dayBook:state.weekBook;return b?.id===(i<3?dateKey(n):weekKey(n))&&(b.counts[id]||0)>=goal&&!b.paid.includes(id)}))out.add('Goals');
 if(fairCall())out.add('Events');
 if(!state.interior&&state.known.length)out.add('Floor');
 return out
}
// Name, icon, action, and why it is closed if it is.
function menuGroups(){
 let none=!state.tanks.length&&'Buy a tank first',hub=(h,id,line)=>[h,id,()=>openHub(h),hubShut(h),line];
 return [
 ['Places',[['Today','goalList',openToday,todayShut()],['Tank','tankIcon',backToTank],['Counter','till',()=>scene==='room'?dismiss():visitCounter()],['Garden','snip',()=>scene==='yard'?dismiss():openYard()]]],
 ['Critters',[['Carrier','carrier',()=>show('carrier'),!openedUp()&&'Catch a critter first'],['Eggs','shellEgg',()=>openIncubator(),none],['Helpers','crew',()=>show('helpers'),none],['Bait','blueFly',openJars,none]]],
 ['More to explore',[hub('My shop','xpStar',42),hub('Collection','cardIcon',49),['Reserve','leaf',()=>scene==='valley'?dismiss():visitReserve(),hubShut('Reserve'),42],['Events','ribbon',()=>openFair(),fairShut(),36]]]
 ]
}
// The drawer shows only what is open. What comes next, and what opens it, has one line under the rest.
const tileShut=([s,,,old])=>hubs[s]?old:menuShut(s)||old;
function openTiles(){return menuGroups().map(([title,list])=>[title,list.filter(a=>!tileShut(a))]).filter(g=>g[1].length)}
const drawerNext=()=>menuGroups().some(g=>g[1].some(tileShut))?nextDoor():null;
// Every row of menuInfo that a tile in the drawer leads to.
const tileKeys=s=>hubs[s]?.map(a=>a[1])||[s];
function callMark(x,y,s='!'){let w=max(13,tw(s)+7);frame(x-round(w/2),y,w,13,'r','k','o',2);txt(s,x+1,y+3,'w')}
function chevron(x,y,up,c='b'){for(let j=0;j<5;j++)for(let d of [-1,1])rect(x+d*j-1,y+(up?j:4-j),2,3,c)}
function menuLock(id,x,y){if(id)spr(id,x,y,1,false,Object.fromEntries(keys(P).map(c=>[c,'C'])));spr('lock',x,y-1)}
function nav(){
 let y=H-43,open=panel==='menu',calls=navCalls(),food=['food','brush','drink'].includes(tool);
 frame(X-93,y,186,40,'d','b','e',3);
 let bay=scene==='bays',items=[
 ['Shop','trolley',needTank(()=>{scene='home';openShop(nextSupply(tank())||'soil')}),tool&&!food],
 ['Care','care',needTank(()=>{scene='home';show('care')}),food],
 ['Floor','shop',()=>scene==='floor'?dismiss():openFloor(),scene==='floor'&&!open],
 ['Map','map',openMap],
 ['Book','book',()=>{tab=0;show('book')}],
 bay?['Tank','tankIcon',()=>changeView('home')]:['Bays','bays',()=>changeView('bays')],
 ['More','',()=>open?dismiss():openMenu(),open]
 ];
 items.forEach(([s,id,fn,active],i)=>{
 let x=X-91+i*26,shut=s!=='Tank'&&menuShut(s);
 frame(x,y+3,25,33,active?'y':shut?'D':'h',active?'j':shut?'B':'c',active?'m':shut?'C':'w');
 if(shut)menuLock(id,x+12,y+14);else if(id)spr(id,x+12,y+14);else chevron(x+13,y+10,!open);
 txt(id?menuName(s):open?'Hide':'More',x+13,y+23,shut?'B':'k');
 if(shut){}else if(isFresh(s||'More')||s==='Shop'&&isFresh('Decor'))callMark(x+13,y-6,'New');
 else if(s==='Bays'){let n=state.tanks.filter((b,j)=>j!==state.current&&bayAlert(b)).length+(state.insects?.beds.filter(b=>adultCount(b)||b.ages.length&&b.wet<=now()).length||0);if(n)callMark(x+19,y-1,n)}
 else if(!id){if(!open){let n=menuGroups().flatMap(g=>g[1]).flatMap(a=>tileKeys(a[0])).filter(a=>calls.has(a)&&!menuShut(a)).length;if(!state.menus&&!state.menu&&openedUp())callMark(x+13,y-6,'New');else if(n)callMark(x+19,y-1,n)}}
 else if(calls.has(s))callMark(x+19,y-1);
 hit(id?menuName(s):open?'Close menu':'More',x,y,26,38,s==='Tank'?fn:door(s,fn))
 })
}
// Each newly opened place is introduced once, a few at a time. Tapping a row goes there.
const NEWS=3;
function goMenu(k){
 menuSeen(k);dismiss();
 if(k==='Map')openMap();else if(k==='Book'){tab=0;show('book')}else if(k==='More')openMenu();else if(k==='Floor')openFloor();else if(k==='Decor')openCounterShop();
 else (hubTab(k)?.[3]||menuGroups().flatMap(g=>g[1]).find(a=>a[0]===k)[2])()
}
function menuNewsView(){
 let list=state.menus?.news.slice(0,NEWS)||[],tall=list.map(k=>max(39,24+11*wrap(menuInfo[k][1],116).length)),sum=tall.reduce((a,b)=>a+b+4,0);
 let y=modalBox(sum+93,list.length>1?'New places to visit!':'A new place to visit!'),v=y+15,more=list.some(k=>!barMenus.includes(k));
 txt('Tap one to take a look',X,y+1,'c');
 list.forEach((k,i)=>{
 let h=tall[i],b=floor(h/2);frame(X-85,v,170,h,'w','d','g');
 frame(X-81,v+b-16,32,32,'y','j','m',3);if(menuInfo[k][0])spr(menuInfo[k][0],X-65,v+b);else chevron(X-65,v+b-3,true);
 txt(menuName(k),X-43,v+7,'j','left');if(!barMenus.includes(k))txt('in '+(k==='Decor'?'Buy':menuName(keys(hubs).find(h=>h!==k&&tileKeys(h).includes(k))||'More')),X+79,v+7,'c','right');
 textBlock(menuInfo[k][1],X-43,v+19,116,'b','left');hit('Open '+menuName(k),X-85,v,170,h,()=>goMenu(k));v+=h+4
 });
 btn('Got it',X-85,v+3,170,29,dismiss,'green','tick')
}
function menuView(){
 let groups=openTiles(),next=drawerNext(),h=7+49*groups.length+(next?34:0),f=calmOn()?1:clamp((T-menuAt)/.16,0,1),top=H-43-h,y=top+round((1-f)*(1-f)*h),calls=navCalls(),here={home:'Tank',room:'Counter',yard:'Garden'}[scene];
 hits=[];alpha(.45*f,()=>rect(0,0,W,H,'k'));hit('Close menu',0,0,W,top-2,dismiss);
 frame(X-92,y,184,h+8,'h','c','g',4);
 groups.forEach(([title,list],g)=>{
 let v=y+6+g*49;txt(title,X-84,v,'c','left');rect(X-80+tw(title),v+3,164-tw(title),1,'p');
 list.forEach(([s,id,fn,old,line],i)=>{
 let w=line||42,x=X-86+list.slice(0,i).reduce((n,a)=>n+(a[4]||42)+1,0),on=s===here,ks=tileKeys(s),mid=x+floor(w/2),fresh=ks.some(isFresh),call=ks.some(k=>calls.has(k));
 frame(x,v+10,w,35,on?'y':'w',on?'j':'d',on?'m':'g');
 spr(id,mid,v+22);
 txt(menuName(s),mid,v+33,'b');
 if(fresh)oval(x+w-6,v+14,4,4,'k'),oval(x+w-6,v+14,3,3,'r'),dot(x+w-7,v+13,'w');
 else if(call)callMark(x+w-7,v+7);
 hit(menuName(s),x,top+16+g*49,w,35,()=>{if(!hubs[s])menuSeen(s);fn()})
 })
 });
 if(next){let v=y+6+49*groups.length;frame(X-86,v,172,30,'p','d','i');menuLock(next[0],X-70,v+16);txt('Opens next: '+next[1],X-52,v+6,'c','left');txt(next[2],X-52,v+17,'b','left')}
 nav()
}
// The first trip opens the map, Explore and Watch.
function openedUp(){return state.known.length>0||!!state.wild}
// The next thing worth working towards, with its progress.
// The River and the Lake open between two areas on land, so each has its turn as the next step.
const wetNext=i=>fishOpen()&&!areaOpen(i)&&state.known.length<areas[i].need;
function nextGoal(){
 if(practice||!state.tanks.length)return null;
 let found=state.known.length,bays=()=>changeView('bays'),book=()=>{tab=0;show('book')};
 if(state.slots===1){
 if(bayReady(1))return state.coins>=BAY2?{s:'Bay 2 is ready! Open it on the Bays shelf.',n:BAY2,of:BAY2,icon:'coin',go:bays}:{s:'Save '+BAY2+' coins for bay 2 and a tank.',n:state.coins,of:BAY2,icon:'coin',go:()=>show('earn')};
 return null
 }
 if(smallTanks().length<state.slots)return {s:'Set up a habitat in bay '+(smallTanks().length+1)+'.',n:smallTanks().length,of:state.slots,icon:'bays',go:bays};
 let up=state.slots,cost=bayCosts[up];
 if(up>2&&bayReady(up))return {s:state.coins>=cost?'Bay '+(up+1)+' is ready! Open it on the Bays shelf.':'Save '+cost+' coins to open bay '+(up+1)+'.',n:min(state.coins,cost),of:cost,icon:'coin',go:bays};
 if(openAreas()<=1)return {s:'Find '+areas[1].need+' species to open the Wetland.',n:found,of:areas[1].need,icon:'leaf',go:book};
 if(state.slots===2){
 if(found<BAYNEED[2])return {s:'Find '+BAYNEED[2]+' species to unlock bay 3.',n:found,of:BAYNEED[2],icon:'leaf',go:book};
 return {s:state.coins>=bayCosts[2]?'Bay 3 is ready! Open it on the Bays shelf.':'Save '+bayCosts[2]+' coins to open bay 3.',n:min(state.coins,bayCosts[2]),of:bayCosts[2],icon:'coin',go:bays}
 }
 if(openAreas()<=2)return {s:'Find '+areas[2].need+' species to open the Orchard.',n:found,of:areas[2].need,icon:'leaf',go:book};
 if(state.slots===3&&!bayGoal(3))return {s:'Find '+BAYNEED[3]+' species to unlock bay 4.',n:found,of:BAYNEED[3],icon:'leaf',go:book};
 if(state.reserve){
 let q=followed(),a=q&&candidate(q);
 if(q&&!met(q.kind))return {s:'Find new species to help the nature reserve.',n:pins.filter(b=>met(b.kind)).length,of:pins.length,icon:'leaf',go:()=>show('wild')};
 if(q)return {s:a&&canLeave(a.p)?petName(a.p)+' is ready for the '+q.title+' notice.':'Release '+(q.need-popOf(q))+' more '+groupOf(q,q.need-popOf(q))+' for '+q.title+'.',n:popOf(q),of:q.need,icon:'leaf',go:()=>openNotice(q)}
 }
 let water=i=>({s:'Find '+areas[i].need+' species to open '+placeName(i)+'.',n:found,of:areas[i].need,icon:'fishingRod',go:book});
 if(wetNext(5))return water(5);
 if(openAreas()<=3)return {s:'Find '+areas[3].need+' species to open Heather hill.',n:found,of:areas[3].need,icon:'leaf',go:book};
 if(!state.rack&&rackReady())return {s:state.coins>=RACK[0]?'The large tank rack is ready to buy!':'Save '+RACK[0]+' coins for the large tank rack.',n:min(state.coins,RACK[0]),of:RACK[0],icon:'bays',go:()=>show('bigrack')};
 if(!state.sunny&&sunRoomOpen()&&state.tanks.some(t=>t.pet&&!large(t)&&needsHeat(t.pet.kind)))return {s:state.coins>=SUNSHELF[0]?'The Sun shelf is ready to buy! It keeps tanks warm.':'Save '+SUNSHELF[0]+' coins for a warm Sun shelf.',n:min(state.coins,SUNSHELF[0]),of:SUNSHELF[0],icon:'sun',go:openSun};
 if(wetNext(6))return water(6);
 if(openAreas()<=4)return {s:'Find '+areas[4].need+' species to open the Rocky shore.',n:found,of:areas[4].need,icon:'leaf',go:book};
 if(up===5&&found<15)return {s:'Find 15 species to unlock bay 6.',n:found,of:15,icon:'leaf',go:book};
 if(!areaOpen(OLDAREA))return {s:'Find '+areas[OLDAREA].need+' species to open the Old Wood.',n:found,of:areas[OLDAREA].need,icon:'oakleaf',go:book};
 if(found<kinds.length&&kinds.every(k=>met(k)||mythic(k)||farHome(k)))return {s:trailOut()?'Follow the lights in the Deep wood.':'Follow the old stories of the Deep wood.',n:found,of:kinds.length,icon:'book',go:()=>openTales()};
 if(found<kinds.length)return {s:'Find all '+kinds.length+' species.',n:found,of:kinds.length,icon:'book',go:book};
 let grow=state.reserve&&groups.filter(q=>noticeDone(q)&&worksOf(q)<workCosts.length).sort((a,b)=>worksOf(a)-worksOf(b)||!!a.free-!!b.free)[0];
 if(grow){let c=workCosts[worksOf(grow)];return {s:workNames[grow.id]+' to help the reserve '+plural(grow.kind,2)+'.',n:min(state.coins,c),of:c,icon:'coin',go:()=>openHistory(grow)}}
 return null
}
function nextView(){
 let g=nextGoal(),p=tank()?.pet,y=modalBox(286,'First habitat complete!');
 box(X-46,y+3,92,58,'a');box(X-45,y+4,90,55,'t');oval(X,y+50,32,5,'j');
 if(p)petSprite(p,X,y+33+sin(T*2),2,false,{},false);
 for(let i=0;i<12;i++)rect(X-42+i*37%84,y+7+(i*11+T*9)%46,2,2,['g','r','q','m'][i%4]);
 let trap=state.menus&&!practice&&!settledIn();
 textBlock((p?.name||'Your critter')+(trap?soonTrip()?' is settling in. '+(leanTrip()?.trap===FISHTRAP?'Cast your line again':'Set another trap')+', and meet someone new in about ten minutes.':' is home! The next catch takes longer, but '+(leanTrip()?.trap===FISHTRAP?'your line stays out':'traps work')+' while the game is closed.':' is settling in. Catch more critters, play games and forage in Explore.'),X,y+69,158,'b');
 if(g){
 frame(X-85,y+112,170,62,'w','j','m');txt('Next goal',X,y+118,'j');
 textBlock(g.s,X,y+130,154,'b');
 rect(X-70,y+158,100,8,'b');rect(X-69,y+159,98,6,'p');rect(X-69,y+159,round(98*g.n/g.of),6,'l');txt(goalCount(g),X+73,y+158,'b','right')
 }
 if(trap)btn('Set another trap',X-85,y+182,170,31,()=>{changeView('home');nextTrap()},'green','basketTrap');
 else btn('Let\'s go!',X-85,y+182,170,31,()=>changeView('home'),'green','leaf');
 btn('See the bays',X-85,y+218,170,25,dismiss,'gold','bays')
}
