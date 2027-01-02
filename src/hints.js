// What to do next: the first hour, guides and tank readings.
const goalCount=g=>g.n+'/'+g.of+(g.unit||'');
// Whichever partner is worse off speaks for both.
function needy(t){let low=p=>min(p.food,p.drink,p.fun);return mates(t).reduce((a,b)=>b.low>a.low||b.low===a.low&&low(b)<low(a)?b:a,t.pet)}
// Every hint comes with the action it describes, so tapping it always helps.
function guide(t,c){return guideStep(t,c)[0]}
// The open spot most likely to hold somebody new, for the trap and bait the player owns.
function likelySpot(){
 let w=wildStock(),open=openAreas(),j=max(0,w.traps.findIndex((a,i)=>a&&i!==FISHTRAP)),b=max(0,w.bait.findIndex(Boolean)),best=0,top=-1;
 sites.forEach((q,i)=>{if(wetSpot(i)||spotShut(i,open))return;let {rate,pool,weights,sum}=chances(i,j,b),v=rate*pool.reduce((a,k,n)=>a+(met(kinds[k])?0:weights[n]),0)/sum;if(v>top){top=v;best=i}});
 return best
}
function nextTrap(){let q=leanTrip();mapFish=q?.trap===FISHTRAP;spotID=q?q.spot:likelySpot();if(q)trapID=q.trap;openMap()}
// One steady hint at a time, from the first home to the first visitor.
function firstHour(t){
 if(!state.menus||!state.guide||practice||t.step<8)return null;
 if(!settledIn())return [soonTrip()?'Let\'s find '+t.pet.name+' a neighbour! Tap here to '+(leanTrip()?.trap===FISHTRAP?'cast your line again':'set another trap')+'. It takes about ten minutes.':leanTrip()?.trap===FISHTRAP?'Later catches take longer, but your line stays out while the game is closed. Tap here to cast it.':'Later catches take longer, but traps keep working while the game is closed. Tap here to set one.',nextTrap];
 if(menuShut('Counter'))return ['Time to play! Tap here, then pick Play for a game with '+t.pet.name+'.',()=>show('explore')];
 return !helped()&&caller()>=0?['Someone is waiting at your shop counter. Tap here to go and help.',visitCounter]:(floor(T/10)%4===0&&roomHint())||cosyHint(t)
}
// The first tanks start with the bare basics. A drink of its own comes first, then whatever else would make the home cosier.
function cosyHint(t){
 let p=t.pet,beat=floor(T/10);if(!p?.name||state.known.length>4||tool||beat%3)return null;
 if(!t.water&&!t.cells.some(a=>a.o==='dish'||a.o==='pond'))return [p.name+' has nowhere to drink. Tap here for a water dish.',()=>{if(left(t,'dish'))tool='dish';else openShop('dish')}];
 if(!t.water&&left(t,'water')&&!t.cells.some((a,i)=>waterSource(t,i)))return ['Now fill it up. Tap here, then tap the '+(t.cells.some(a=>a.o==='dish')?'dish':'pond')+'.',()=>{tool='water'}];
 let score=bayFit(t).score;if(!prizeLeft(t)&&score>=80)return null;
 return prizeLeft(t)?[(t.won?.likes?'This home is '+score+'% right for '+p.name:p.name+' has a few favourite things')+'. A perfect home earns '+prizeLeft(t)+' coins! Tap here to see how.',()=>show(t.won?.likes?'fit':'likes')]:['This home is '+score+'% right for '+p.name+'. Tap here to make it cosier.',()=>show('fit')]
}
// Somebody is in the carrier and the only bay is taken. A fish needs its new tank filled with water as well.
const roomCost=p=>BAY2+(p&&isFish(p.kind)?WATERTANK:0);
function roomHint(){
 let p=state.slots===1&&bayReady(1)&&state.menus&&carried().find(p=>!meantFor(p)&&noHome(p));if(!p)return null;
 let who='your '+lowName(p.kind),cost=roomCost(p);return state.coins>=cost?['You can afford a home for '+who+'! Tap here to open bay 2.',()=>changeView('bays')]:[who[0].toUpperCase()+who.slice(1)+' needs a home. Bay 2 and a '+(isFish(p.kind)?'water ':'')+'tank cost '+cost+' coins.',()=>show('earn')]
}
// Someone caught as a partner comes first. Then, until a shop has had its first pair, a lone adult asks for company on every other beat.
function seekHint(){
 let match=!menuShut('Carrier')&&carried().find(p=>meantFor(p)),beat=floor(T/10);
 if(match&&beat%2===0)return [petName(meantFor(match).pet)+' has company waiting in the carrier! Tap here to bring them together.',()=>takeHome(match)];
 if(!state.guide||!firstPair()||state.wild?.seeks||state.wild?.set||carrierFull()||beat%2||state.tanks.some(t=>t.mate))return null;
 let t=seekers()[0];return t?[petName(t.pet)+' is all grown up and might like a partner. Tap here to find one.',()=>openSeek(t)]:null
}
// What opens the next part of the shop.
function menuNudge(){
 if(!state.menus)return null;
 let n=helped(),here=caller()>=0;
 return n<VISITS&&here?['Help '+(VISITS-n)+' more visitor'+(VISITS-n>1?'s':'')+' and you can walk around inside your shop.',visitCounter]:null
}
// An empty tank while a trap is out. There is nothing to see at the trap yet, so it never sends anybody there. It says how they will hear,
// and between times points to something else to do. A line with nothing to open has no arrow and cannot be tapped.
function whileOut(){
 let beat=floor(T/10),more=[];
 if(caller()>=0&&!menuShut('Counter'))more.push(['Someone is waiting at your shop counter. Tap here to go and help.',visitCounter]);
 let i=state.tanks.findIndex(t=>t.pet?.name);if(i>=0)more.push([within(state.tanks[i].pet.name,'Somebody',90)+' is at home in '+bayName(i)+'. Tap here to visit while you wait.',()=>changeView('home',i)]);
 if(introOpen('today')&&!practice)more.push(['There is more to do while you wait. Tap here for some ideas.',openToday]);
 if(beat%2&&more.length)return more[(beat>>1)%more.length];
 return ['Your trap keeps working, even while the game is closed. '+(menuShut('Map')?'I will tell you when it is ready.':'A red ! on Map means it is ready.'),null]
}
function guideStep(t,c){
 if(state.noBarrel)return ['First, a rain barrel! Every home needs water. Tap here to get yours.',()=>show('barrel')];
 let p=t.pet,care=()=>show('care'),clean=()=>{task=dueJobs(t)[0]||t.chores[0];tool='brush'},get=k=>()=>{if(left(t,k))tool=k;else openShop(k)},bays=()=>changeView('bays');
 if(t.egg)return [t.egg.kind+' egg. '+(eggFits(t,t.egg.kind)?'Hatches in '+wildTime(HATCH-t.egg.ms)+'.':'Paused. Tap here for habitat needs.'),openBasket];
 if(t.note)return [t.note,()=>answerNote(t)];
 let q=p&&needy(t);
 if(q?.name&&leaving(q))return [q.name+' may leave in '+leaveTime(q)+'! It needs '+lacking(q)+'. Tap here to help.',care];
 let murk=cloudHint(t);if(murk)return murk;
 if(t.soiling>=50&&t.chores.length)return [t.water?'The water is cloudy. Clean the yellow markers to clear it.':'Stale air has slowed growth. Clean yellow markers to clear it.',clean];
 if(!p&&!t.plan&&dueJobs(t).length)return [chores[dueJobs(t)[0].name][0]+' at the yellow marker for coins.',clean];
 if(p){
 if(!p.name)return ['Your critter has moved in! Tap to give it a name.',()=>show('pet')];
 let old=residents(t).find(freeToGo);if(old)return [petName(old)+' can go back to the wild now, or stay with you. Tap here to choose.',()=>{if(leadShoal(t,old))show('farewell')}];
 let coin=coinHint(t);if(coin)return coin;
 if(!p.feeds&&state.guide)return ['Tap Care and feed '+p.name+' its first meal. This one is free.',care];
 if(t.step===7&&state.guide)return ['Tap Bays to see the whole shop and your next expansion.',bays];
 if(!napping(q)&&q.drink<25&&q.drink<=q.food&&drinkFrom(t)==='sip'&&state.coins>=6)return [petName(q)+' is thirsty and the water has run out. Tap here for a jug.',()=>openShop('water')];
 if(!napping(q)&&q.drink<25&&q.drink<=q.food)return [petName(q)+' needs water. Open Care for a drink.',care];
 if(!napping(q)&&q.food<25)return [petName(q)+' needs food. Open Care for a meal.',care];
 if(sulking(q)&&!sleepAt(q,now()))return [petName(q)+' is sulking. Tap here for a quick game to win it over.',()=>startGame('sport')];
 if(q.fun<25&&!napping(q))return [petName(q)+' wants to play. Tap here for a game.',()=>startGame('sport')];
 if(dueJobs(t).length)return [t.step===6?p.name+' left a dropping. Tap the yellow marker to scoop it up and earn coins.':chores[dueJobs(t)[0].name][0]+' at the yellow marker to earn coins.',clean];
 if(tempOff(p.kind,c,p)&&thermoOpen(t)&&bayFit(t,c).hot)return [petName(p)+' is '+(tempOff(p.kind,c,p)>0?'too warm':'too cold')+' at '+c.deg+'°C. Tap here to put it right.',openTemp];
 if(!homeFits(p.kind,c,p))return [bayFit(t,c).rows[0].tip,()=>show('fit')];
 if(t.mate&&t.introduce)return [petName(p)+' and '+petName(t.mate)+' are a pair! Tap here to see how they can raise a family.',()=>meetPair(t)];
 let baby=state.tanks.find(b=>b.young?.fresh)?.young||carried().find(a=>a.fresh);
 if(baby)return ['A baby '+lowName(baby.kind)+' has hatched! Tap here to meet it.',()=>meetBaby(baby)];
 if(state.reserve?.ups?.length&&!state.reserve.news.length)return [plural(state.reserve.ups[0][0],2).replace(/^./,a=>a.toUpperCase())+' are doing better in your story! Tap here for the good news.',openReserve];
 if(state.reserve?.news.length)return [pins.find(q=>q.id===state.reserve.news[0]).title+' is complete! Tap here to see the reserve.',openReserve];
 let stuck=state.tanks.find(b=>b.young?.raise>=FAMILY);if(stuck)return [youngName(stuck.young)+' is ready to move out. Tap here to make room in your carrier.',()=>show('carrier')];
 let grown1=carried().find(a=>a.flown);if(grown1&&floor(T/10)%2===0)return [youngName(grown1)+' has left its parents. Tap here to find it a home.',()=>openCritter(grown1)];
 let egg=eggHint(t)||helperHint(t);if(egg)return egg;
 if(trailOut()&&floor(T/10)%3!==1&&!menuShut('Map'))return [tales[trailOut()].sign+'! Tap here to follow them.',()=>openTales()];
 if(tripBack()&&tripsOpen()&&floor(T/10)%2===1)return ['Juniper is back from the trip! Tap here to open the crate.',openTrips];
 if(trapReady()&&floor(T/10)%2===0)return [(state.wild.set.kind?'Something is in your trap!':'Your trap is ready.')+' Tap here to take a look.',openForest];
 if(t.mate&&t.missed&&now()-t.missed<DAY&&floor(T/10)%2===0)return ['No egg this time, but the pair are trying again. Tap here to see how they are doing.',()=>openPair(t)];
 let aid=floor(T/10)%2===1&&helpHint(t);if(aid&&state.guide)return aid;
 // Never on a beat that divides by three: goals, weather and the thermometer already take the rest, and the round of tips needs those.
 let fish=t.step>=8&&floor(T/10)%4===2&&floor(T/10)%3!==0&&fishTip()[0];if(fish)return fish;
 if(t.mate&&t.closer&&now()-t.closer<DAY&&floor(T/10)%2===0)return [petName(t.pet)+' and '+petName(t.mate)+' are '+palNames[palLevel(t.pet,t.mate)].toLowerCase()+' now. Tap here to see what they do together.',()=>openDuo(t.pet.kind)];
 let lead=firstHour(t);if(lead)return lead;
 let lone=seekHint();if(lone)return lone;
 let told=yarnsReady();if(told.length&&!menuShut('Visitors')&&floor(T/10)%3===0)return [locals[told[0]][0]+' has something to tell you. Tap here to listen.',()=>openYarn(told[0])];
 let nudge=state.guide&&t.step>=8&&floor(T/10)%2===1&&menuNudge();if(nudge)return nudge;
 let beat=floor(T/10),goal=t.step>=8&&state.guide&&beat%4===0&&(floor(beat/4)%2&&homeGoal()||nextGoal());
 if(goal)return ['Next goal ('+goalCount(goal)+'): '+goal.s,goal.go];
 if(state.guide&&beat%5===0)return ['Tap Tank status to see habitat fit, personal likes and bay history.',()=>show('stats')];
 if(dozing(t)&&!t.breakfast&&min(q.food,q.drink)<50&&floor(T/10)%3!==1)return [(mates(t).length?'They are':p.name+' is')+' asleep. Tap here to leave breakfast out.',care];
 if(state.guide&&thermoOpen(t)&&state.temps===1&&floor(T/10)%3===1)return ['There is a thermometer on the tank now. Tap here to read it.',openTemp];
 if(state.guide&&weatherOpen()&&!state.wild?.sky&&!menuShut('Map')&&floor(T/10)%3===2)return ['The weather changes who comes to your traps. Tap here to see how.',openWeather];
 if(state.guide&&dawnTrip()&&!state.wild?.set&&!carrierFull()&&!menuShut('Map')&&floor(T/10)%4===1)return ['The first trap each day is quick and always works. Tap here to set it.',nextTrap];
 let lamp=floor(T/10)%2===1&&lampHint(t);if(lamp)return lamp;
 if(sleepAt(p,now())&&!profileOf(p.kind).nocturnal&&!state.wild?.owls&&!menuShut('Map')&&floor(T/10)%2===1)return ['Some critters wake up at 9 pm. Tap here to see where to find them.',openNight];
 if(sleepAt(p,now()))return [p.name+' is asleep until '+wakeHour(p)+'. '+(t.breakfast?'Breakfast is ready for it.':'Needs pause during sleep.'),()=>show('clock')];
 if(state.guide&&t.step>=8&&min(p.food,p.fun,p.drink)>=30){
 let ask=openFavour(),tips=[...tellTip(),...partyTip(),...sideTip(t),...lodgeTip(),...landTip(),...walkTip(),...hideTip(),...palTip(),...tripTip(),...weekTips(),...bookTips(t),...surveyTip(),...shoalTip(t),...livingTip(t),...yardTip(),...crowTip(),...potTip(),...growTip(),...rareTip(),...treeTip(),...signTip(t),...(p.food<=60&&mealRows(t).some(a=>a.bait&&a.ok)?[['The live bait in your jar makes a full meal for '+p.name+'. Tap here to feed it.',()=>openFeed(t)]]:[]),...baitTip(t),...homeTip(t),...toyTip(t),...prizeTip(),...gentleTip(t),...gravelTip(t),...snapTip(t),...setTip(t),...digTip(t),...wishTip(),...newsTip(),...buriedTip(t),...swipeTip(),...keepTip(t),...(t.young?[[youngName(t.young)+' is learning from its parents. Tap here to see how it is doing.',()=>openYoung(t)]]:[]),['Tap the clock for daily routines and habitat tasks.',()=>show('clock')],...(t.mate?.name&&duoNeed.some((k,i)=>k<=palLevel(p,t.mate)&&!(state.log?.[p.kind]?.duo||[]).includes(i))?[['Pairs do things together when both are fed. Tap here to see what to look for.',()=>openDuo(p.kind)]]:[]),...(ask>=0?[[locals[ask][0]+' asked for a favour. Tap here to see what it was.',()=>openRegular(ask)]]:[]),...(seasonFind()&&!menuShut('Map')?[['Something is lying on the Wildlife map. Tap here to go and look.',openMap]]:[]),...(state.known.length>2?[['Silvery critters with stars are called Moonlit. Tap here to see what that means.',()=>openMoon('')]]:[]),...(state.rack?rackFree()>0&&!large(t)?[['Your rack has space for a large tank. Tap here to see.',()=>show('bigrack')]]:[]:state.slots>2?[['Large tanks have a rack of their own. Tap here to see what opens it.',()=>show('bigrack')]]:[]),...(!state.sunny&&!menuShut('Floor')&&state.known.some(needsHeat)?[['Some critters love heat. A shelf in the Sun room keeps tanks at 26°C. Tap here to see.',openSun]]:[]),...(!state.bigBarrel&&state.slots>1&&state.coins>=BARREL&&!menuShut('Counter')?[['A bigger rain barrel holds more and fills faster. Tap here to see.',()=>show('barrel')]]:[]),['Try the Mind tab to greet your resident.',()=>{show('pet');profileTab=3}],(t.mate||grown(p,now()))&&[t.mate?'A happy pair may lay an egg. Tap here to see how they are getting on.':'An adult may like company. Tap here to find '+p.name+' a partner.',()=>openPair()],...(openAreas()>4&&seaAt().low&&!state.wild?.set&&!state.known.includes('Hermit crab')?[['Low tide until '+clockText(tideTurns()[0].at)+'! The Rock pool is uncovered. Tap here to set a trap.',()=>{spotID=ROCKPOOL;show('wild')}]]:[]),...(state.cards?.news.length?[['You have new cards to open! Tap here to see your folder.',openFolder]]:[]),...(!practice&&!state.keeper?[['You can now choose who runs the shop, and name them. Tap here.',openKeeper]]:[]),['Set a trap on the Wildlife map to meet someone new.',()=>show('wild')],weatherOpen()&&[weatherLine()+'. Tap here to see who comes out in this weather.',openWeather],helperInfo.some(helperReady)&&['Helpers can mist, tidy up and serve meals. Tap here to see them.',()=>show('helpers')],(t.mate||state.incubator)&&['Eggs hatch in an incubator. Tap here to see how families grow.',()=>openBreeding('')],(state.reserve||grown(p,now()))&&[state.reserve?'Tap here to see how your releases have helped the reserve.':'Released adults live in the nature reserve. Tap here to see it.',state.reserve?()=>show('trends'):openReserve],['How rare is '+(tw(p.kind)>40?'this one':'a real '+lowName(p.kind))+'? Tap here for its Red List status.',()=>openRed(p.kind)],['Open Log to read your scrapbook.',()=>{logTab=0;logPage=0;show('log')}],['Tap Bays to chat with a customer or style your shop.',bays],['Watch to learn a new fact. Tap once to return.',()=>watchMode(true)],['Pick Feed and tap a spot in the tank to serve a meal.',care],['Tap Explore to play or take a photo for the Field book.',()=>show('explore')],['Tap the arrow in the corner for goals, helpers and more.',openMenu],['Tap a plant to see what grows and who can eat it.',()=>tool='inspect']].filter(Boolean);
 // Goals and other news take some beats. Each round of tips is shuffled afresh, so no tip can fall on a taken beat every time.
 let n=tips.length,r=rng(floor(beat/n)*7919+31),order=tips.map((_,i)=>i);r(9);for(let i=n-1;i;i--){let j=r(i+1);[order[i],order[j]]=[order[j],order[i]]}return tips[order[beat%n]]
 }
 return [p.name+(p.food<30?' is hungry. Offer a meal in Care.':p.fun<30?' wants to play. Try Care.':p.drink<30?' needs a drink. Try Care.':' looks happy! Tap your resident to check its needs.'),min(p.food,p.fun,p.drink)<30?care:()=>show('pet')]
 }
 if(t.plan){let leftSec=max(1,Math.ceil((t.plan.due-now())/1000)),wait=leftSec>60?Math.ceil(leftSec/60)+' min':leftSec+'s';return [t.plan.back?petName(t.gone.pet)+' is on the way home! Keep things as they are for '+wait+'.':'Something stirred! Keep things as they are for '+wait+' to meet it.',()=>show('stats')]}
 let egg=eggHint(t)||helperHint(t);if(egg)return egg;
 let z=state.wild?.set,next=guestFor(t);
 if(next)return homeStep(t,c,next,get);
 if(trailOut())return [tales[trailOut()].sign+'! Tap here to follow them.',()=>openTales()];
 if(z)return z.ready?[(z.kind?'Something is in your trap!':'Your trap is ready.')+' Tap here to take a look.',openForest]:z.quick?['Your trap is out in the wild. Tap here to watch it.',openForest]:whileOut();
 let fishy=fishStep(t);if(fishy)return fishy;
 return ['This home is empty. Tap here to catch a critter for it.',()=>firstTrip()&&!state.known.length?canStart()?openStart():startTrip():show('wild')]
}
// One set of labels and readings for the strip, its accessible control and the detail sheet.
function readings(c){
 return [
 c.water?['drop','Water','Water',c.clean,clearWord(c.clean)]:['drop','Moisture','Moisture',c.moist,['Dry','Damp','Wet']],
 ['log','Cover','Cover',c.cover,['Bare','Cosy','Dense']],
 ['leaf','Plants','Greenery',c.green,['Sparse','Fresh','Lush']],
 ['temp','Heat','Warmth',c.deg-(c.dunesun&&!c.water&&!dunesunLit()?NIGHTCOOL:0),c.deg<20?'Cool':c.deg<25?'Mild':c.deg<31?'Warm':'Hot'],
 ['sun','Light','Light',c.light,['Dim','Lit','Bright']]
 ].map(([icon,short,name,n,levels])=>({icon,short,name,n,word:Array.isArray(levels)?levels[n>=5?2:n>0?1:0]:levels}))
}
const meterWidths=[40,32,34,31,33];
function tankPanel(){
 let bottom=Y-78-depth(),slim=bottom<98,h=slim?39:51;
 return {x:X-87,y:bottom-h,w:174,h,slim,top:bottom-37}
}
// A short screen has no room for a clock and a title, so they share one bar and the icons keep their place.
function slimBar(title,ink,score,link,fn){
 let y=tankPanel().y-17,x=X-87,n=now();
 frame(x,y,174,18,'n','a','t');clockFace(x+12,y+9,n);txt(clockText(n),x+22,y+5,'w','left');rect(x+51,y+4,1,9,'t');
 txt(title,x+57,y+5,ink,'left');if(score)txt(score,x+63+tw(title),y+5,'y','left');
 if(link){txt(link,x+167,y+5,'h','right');rect(x+167-tw(link),y+13,tw(link),1,'f')}
 hit('Daily routine',x,y-1,52,18,openClock);hit('About this tank',x+52,y-1,122,18,fn)
}
// Every need in eggNeeds has an icon, a short name, how to meet it, the supply that helps and, for a limit, how to stay under it.
const needInfo={
 Soil:['soil','Soil','Lay soil on the floor','soil'],Sand:['sand','Sand','Lay sand on the floor','sand'],
 'Leaf litter':['leaves','Leaves','Add leaf litter','leaves'],Cover:['log','Cover','Add twigs, logs or leaves','twigs'],
 Moisture:['drop','Moisture','Water the soil and leaves','water','Keep it dry'],'Wet tiles':['drop','Water','Water some soil','water'],
 'Grass tufts':['grass','Grass','Plant grass on bare soil','grass'],Flower:['flower','Flower','Plant a primrose','flower'],Flowers:['flower','Flowers','Plant primroses','flower'],
 Greenery:['leaf','Plants','Plant grass, moss or flowers','grass'],'Full pond':['pond','Pond','Fill a pond with six pours','pond'],
 Warmth:['temp','Warmth','Add rocks, a lamp or a heater','rock','Keep it cool'],Light:['sun','Light','Add a lamp or a lantern','lantern','Keep it dim'],
 Log:['log','Log','Add a log','log'],'Seed pile':['seeds','Seeds','Put down a seed pile','seeds'],Branch:['branch','Branch','Add a branch','branch'],
 Burrow:['burrow','Burrow','Add a burrow','burrow'],Twigs:['twigs','Twigs','Add twigs','twigs'],Reeds:['reeds','Reeds','Plant reeds','reeds'],
 'Water tank':['waterTank','Water tank','Fill this empty tank with water',''],'Dry tank':['waterTank','Dry tank','Drain this one, or use another',''],Pondweed:['pondweed','Pondweed','Plant pondweed on the bed','pondweed'],
 Seawater:['seaTank','Seawater','Turn it into a rock pool',''],'Fresh water':['waterTank','Fresh water','Change it back to fresh water',''],
 Seaweed:['wrack','Seaweed','Plant any seaweed on the bed','wrack'],'Mussel bed':['mussels','Mussels','Put a mussel bed down','mussels'],'Rock shelves':['seashelf','Shelves','Put rock shelves on the bed','seashelf'],Barnacles:['barnacles','Barnacles','Add a barnacle rock','barnacles'],Kelp:['kelp','Kelp','Plant kelp on the bed','kelp'],'Mooring rope':['rope','Rope','Add a mooring rope','rope'],'Rotting logs':['rotlog','Old logs','Put down two rotting logs','rotlog'],'Rotting log':['rotlog','Old log','Put down a rotting log','rotlog'],'Tin sheet':['tinsheet','Tin','Put down a tin sheet','tinsheet'],Compost:['compostheap','Compost','Add a compost heap','compostheap'],'Shelf fungi':['shelffungi','Fungi','Add shelf fungi','shelffungi'],Hazel:['hazel','Hazel','Plant two hazels','hazel'],Honeysuckle:['honeysuckle','Honeysuckle','Plant some honeysuckle','honeysuckle'],
 Driftwood:['driftwood','Wood','Sink driftwood on the bed','driftwood'],'Floating plant':['duckweed','Floating','Float duckweed on top','duckweed'],Cobbles:['cobbles','Cobbles','Put cobbles on the bed','cobbles'],
 'Water plants':['crowfoot','Plants','Plant any weed on the bed','crowfoot'],Gravel:['gravel','Gravel','Lay gravel on the bed','gravel'],'Den stones':['riverstones','Stones','Put den stones on the bed','riverstones'],'Clean water':['drop','Clean','Change some of the water',''],
 'Desert lamp':['dunesun','Desert lamp','Add a desert lamp','dunesun'],'Stone ledge':['sandledge','Ledge','Add a stone ledge','sandledge'],Saltbushes:['saltbush','Saltbush','Plant saltbushes','saltbush'],Marigolds:['marigold','Marigolds','Plant desert marigolds','marigold'],
 'Mist machine':['mistbar','Mist','Add a mist machine','mistbar'],Bromeliads:['bromeliad','Bromeliad','Plant two bromeliads','bromeliad'],Guavas:['guava','Guava','Plant two guavas','guava'],Lianas:['liana','Lianas','Hang up two lianas','liana'],
 Moss:['moss','Moss','Add moss','moss'],'Large tank':['bays','Large tank','Give it a space on the rack',''],'Large pond':['pond','Large pond','Fill two ponds side by side','pond'],Shell:['shell','Shell','Add a spare shell','shell'],Rocks:['rock','Rocks','Add rocks','rock'],'Hot stones':['rock','Hot stones','Add rocks or slabs','rock'],Water:['dish','Water','Fill a water dish','dish']
};
// The carried critter an empty tank is being built for.
// Who a tank would suit. Nobody is told to drain a water tank for a land critter, or to flood a dry one while a water tank stands empty.
function guestFor(t){
 let p=carriedOne();if(!p||waterFits(t,p.kind))return p;
 let other=carried().find(q=>waterFits(t,q.kind));if(other)return other;
 // The wrong kind of water can be changed for free or a few coins, unless a better tank stands empty.
 if(t.water&&isFish(p.kind))return state.tanks.some(q=>q!==t&&q.water&&!q.pet&&!q.gone&&!q.plan&&!q.egg&&waterFits(q,p.kind))?undefined:p;
 return t.water||state.tanks.some(q=>q.water===1&&!q.pet&&!q.gone&&!q.plan&&!q.egg)?undefined:p
}
const moving=t=>t&&!t.pet&&!t.egg&&!t.plan&&!t.gone&&!t.nursery?guestFor(t):null;
const needMet=([,n,goal,low])=>low?n<=goal:n>=goal,oneKind=k=>(/^[AEIOU]/.test(k)?'an ':'a ')+lowName(k);
// The next supply Mabel would ask for, and everything still missing from the crate.
function nextSupply(t){let p=moving(t);return p&&homeStep(t,stats(t),p,k=>({k}))[1]?.k||''}
// Building the very first home. The shop sells only what this critter needs, so that nobody can spend their coins on the wrong things and get stuck.
const firstShop=()=>!!state.guide&&(!!state.menus||!!practice)&&!state.tanks.some(a=>a.ever),firstBuild=t=>firstShop()&&!!moving(t);
// A red ring and a mark on the one thing to tap next.
function ringMark(x,y,w,h,mark=true){if(sin(T*5)>-.2)for(let [a,b,c,d] of [[0,0,w,2],[0,h-2,w,2],[0,0,2,h],[w-2,0,2,h]])rect(x+a,y+b,c,d,'r');if(mark)callMark(x+w-6,y-3)}
let basicsKind='';
function tankStatus(t,c){
 let guest=!game&&!watching&&moving(t);if(guest)return needsBar(t,c,guest);
 let {x,y,w,h,slim,top}=tankPanel(),rows=readings(c),bay=bayName(),far=large(tank())?6:0;
 let preview=hover>=0&&tool&&!['food','drink','brush'].includes(tool)&&!canPlace(t,tool,hover);
 let targets={sand:['temp'],water:['drop'],rock:['log','temp'],log:['log'],twigs:['log'],leaves:['log'],flower:['leaf'],lily:['leaf'],feedplant:['leaf'],grass:['leaf'],moss:['leaf','drop'],lamp:['temp','sun']};
 if(preview&&furnishings[tool])targets[tool]=keys(furnishings[tool][2]).map(k=>({cover:'log',moist:'drop',green:'leaf',warm:'temp',light:'sun'})[k]);
 frame(x,y,w,h+2,'n','k','t',2);
 let score=t.pet?bayFit(t,c).score+'%':'',l=x+2;
 if(!slim){
 txt(bay,x+6,y+4,'y','left');rect(x+35+far,y+4,1,7,'t');
 txt('Tank status',x+41+far,y+4,'w','left');
 if(score)txt(score,x+117+far,y+4,'y','right');
 if(!game){txt('Details',x+w-7,y+4,'h','right');rect(x+w-7-tw('Details'),y+12,tw('Details'),1,'f')}
 }else if(!game)slimBar(bay,'w',score,'Details',()=>show('stats'));
 rect(x+2,top,170,37,'w');
 rows.forEach(({icon,short,word,n},i)=>{
 let width=meterWidths[i],u=l+floor(width/2),on=preview&&targets[tool]?.includes(icon);
 if(on)rect(l,top,width,37,'y');
 if(i)rect(l,top+2,1,33,'p');
 spr(icon,u,top+8);
 txt(short,u,y+h-21,'c');txt(icon==='temp'?n+'°C':word,u,y+h-11,'n');l+=width
 });
 if(!game)hit(bay+' tank status. '+rows.map(r=>r.name+' '+r.word+(r.icon==='temp'?' '+r.n+'°C':'')).join(', ')+'. Details',x,y,w,h,()=>show('stats'))
}
function tilePoint(i){return [X-70+tileCol[i]*20,Y-60+tileRow[i]*16]}
function tileAt(x,y,t=tank()){if(t?.water)return wetTile(t,x,y);let i=tileId(floor((x-X+80)/20),floor((y-Y+68)/16));return i<(t?.cells.length??64)?i:-1}
