// The Today board: a few things worth doing now, from every tank and every corner of the game, each one tap away.
// It is only a guide. It pays nothing, counts nothing and keeps no streak, and a day without it costs nothing. Keep it that way.
// To add a line, add it to boardRows: [group, icon, what it says, where it goes]. Say it in two lines or fewer, and only once its menu is open.
// Nothing here is saved but when it was introduced. That is in state.intro, with every other introduction.
const BOARD=5,boardGroups={need:['Needs you','r'],wait:['Ready for you','j'],try:['Worth doing','z'],way:['On its way','c']},boardShare={need:2,wait:2,try:2,way:1},
todayReady=()=>helped()>0&&madeFriends()&&state.known.length>1,todayShut=()=>introOpen('today')?'':helped()?state.known.length>1?soonSay('The board opens very soon'):'Find 2 species first':'Help a visitor first';
const andMore=(p,n)=>petName(p)+(n>1?' and '+(n-1)+(n>2?' others':' other'):''),
// Goes to a tank first, for anything that is done there.
atTank=(i,fn)=>()=>{changeView('home',i);fn?.()},
petLines={Leaving:[' may leave soon',' may leave soon'],Health:[' does not feel well',' do not feel well'],Thirsty:[' is thirsty',' need care'],Hungry:[' is hungry',' need care'],Sulking:[' is sulking',' need care'],Bored:[' wants to play',' need care']},
homeLines={'Too warm':' is too warm','Too cold':' is too cold',Cloudy:' has cloudy water',Habitat:' wants a better home'};
// Everything there is to say just now, most important first within each group.
function boardRows(){
 if(practice)return [];
 let list=[],add=(...a)=>list.push(a),open=k=>!menuShut(k),tanks=state.tanks.map((t,i)=>({t,i,k:bayAlert(t)?.[1]||''})),w=state.wild,n=now(),first=f=>tanks.find(f);
 // The tanks. The same readings as the marks on the Bays shelf, worst first.
 let poor=keys(petLines).flatMap(k=>tanks.filter(a=>a.k===k));if(poor.length){let a=poor[0];add('need',a.k==='Thirsty'?'drop':a.k==='Hungry'?'food':a.k==='Leaving'?'alert':'heart',andMore(needy(a.t),poor.length)+petLines[a.k][poor.length>1?1:0]+'.',atTank(a.i,()=>show('care')))}
 let low=first(a=>a.t.help&&(!a.t.water&&a.t.help.mist?.on&&!a.t.help.mist.level||a.t.help.feed?.on&&!a.t.help.feed.level));if(low&&open('Helpers'))add('need','crew','A helper is empty.',atTank(low.i,()=>show('helpers')));
 for(let k of ['Too warm','Too cold','Cloudy','Habitat']){let a=first(a=>a.k===k);if(a){add(k==='Habitat'?'try':'need',a.k==='Cloudy'?'drop':a.k==='Habitat'?'leaf':'temp',petName(a.t.pet)+homeLines[a.k]+'.',atTank(a.i,()=>/^Too/.test(a.k)?openTemp():a.k==='Cloudy'?0:show('fit')));break}}
 let mess=tanks.filter(a=>dueJobs(a.t).length&&!a.t.egg);if(mess.length){let c=mess.reduce((s,a)=>s+dueJobs(a.t).length,0),v=mess.length;add('need','brush',c+(c>1?' things':' thing')+' to tidy up in '+(v>1?v+' tanks':petName(mess[0].t.pet||{name:'one tank'})+(mess[0].t.pet?'\'s tank':''))+'.',atTank(mess[0].i))}
 // Things that wait, and never spoil.
 let bye=first(a=>a.k==='Goodbye');if(bye){let p=residents(bye.t).find(freeToGo);add('wait','leaf',petName(p)+' may go back to the wild, or stay.',atTank(bye.i,()=>{if(leadShoal(bye.t,p))show('farewell')}))}
 let named=first(a=>a.k==='New'&&a.t.pet&&!a.t.pet.name);if(named)add('wait','heart','Your new '+lowName(kindOf(named.t.pet))+' needs a name.',atTank(named.i,()=>show('pet')));
 let baby=state.tanks.find(b=>b.young?.fresh)?.young||carried().find(a=>a.fresh);if(baby)add('wait','heart','A baby '+lowName(baby.kind)+' has hatched!',()=>meetBaby(baby));
 if(tripBack()&&open('Map'))add('wait','travelCrate','Juniper is back with somebody new!',openTrips);
 if(trapReady()&&open('Map'))add('wait',kitOf(w.set)[1],w.set.kind?saysAt(w.set).told:saysAt(w.set).still+'.',openForest);
 if(caller()>=0&&open('Counter'))add('wait','caller','Someone is waiting at the counter.',visitCounter);
 let nest=first(a=>a.t.brood),egg=eggCall();if(nest)add('wait','shellEgg','There is an egg in '+petName(nest.t.pet||nest.t.gone?.pet||{})+'\'s nest!',atTank(nest.i,()=>show('newegg')));
 else if(egg)add('wait','shellEgg',egg.s.full?'An egg is ready to hatch, but the carrier is full.':!egg.s.on?'An egg in the incubator needs you.':'An egg is ready to be '+(isFish(egg.e.child.kind)?'fanned':'turned')+'.',egg.s.full?()=>show('carrier'):()=>openIncubator(egg.i));
 let fin=open('Carrier')&&fishHome();if(fin)add('wait','waterTank',fin.s,fin.go);
 let guest=!fin&&carried().find(p=>!p.fresh&&!noHome(p));if(guest&&open('Carrier'))add('wait','carrier',(guest.name||(/^[aeiou]/i.test(kindOf(guest))?'An ':'A ')+lowName(kindOf(guest)))+' in your carrier can move in.',()=>show('carrier'));
 let bed=open('Bait')?(state.insects?.beds||[]).findIndex(b=>adultCount(b)):-1;if(bed>=0)add('wait','blueFly','Live bait is ready to collect.',()=>openBed(bed));
 if(open('Garden')&&state.yard){
 if(crowGift())add('wait','crowStand','The crows have left you something.',openYard);
 if(potCalls())add('wait','plantPot','A plant is ready to lift from its pot.',()=>{openYard();if(!potReady(0)&&!potReady(1))openFar()});
 if(isOut('compost')&&heapReady())add('wait','leaf','The compost is ready.',()=>{openYard();openFar();show('heap')});
 if(denFresh())add('wait','leaves',denNow().stage==='woke'?'It is spring. Look inside the winter shelter.':'Somebody has moved into the winter shelter.',()=>{openYard();openFar();openDen()});
 if(growCalls())add('wait','snip','Something is ready to pick in the garden.',openYard);
 if(bedCalls())add('wait','snip','Rare plants need a visit.',openYard)
 }
 let dug=first(a=>digWaits(a.t)&&a.t.pet?.name);if(dug)add('wait','twigs',petName(dug.t.pet)+' has dug up something old.',atTank(dug.i,()=>goBelow(dug.t)));
 if(open('Goals')){
 let day=ledger(),jobs=openGoals().slice(0,3);
 if(jobs.some(([id,,goal])=>(day.counts[id]||0)>=goal&&!day.paid.includes(id)))add('wait','goalList','You have finished a goal. Collect your reward!',()=>show('goals'));
 if(weekReady())add('wait','paw','A Nature Week step is done!',openWeek)
 }
 if((state.reserve?.news.length||state.reserve?.ups?.length)&&open('Reserve'))add('wait','leaf','Good news from the reserve!',openReserve);
 if(introOpen('post')&&newsWaiting().length)add('wait','wildPic','There is a picture of '+newsWaiting().at(-1).f.name+' from the wild.',()=>openNews());
 if(trailOut()&&open('Map'))add('wait','book',tales[trailOut()].sign+'.',()=>openTales());
 let yarn=yarnsReady();if(yarn.length&&open('Visitors'))add('wait','caller',locals[yarn[0]][0]+' has something to tell you.',()=>openYarn(yarn[0]));
 if(fairCall()&&open('Events'))add('wait','ribbon','You can hold an open day.',()=>openFair());
 // Good things to do when nothing is waiting.
 if(hideTip().length)add('try','camera','The hide at the reserve is open now.',openHide);
 if(tripTip().length)add('try','tripPlane',tripNew()==='desert'?'Juniper can visit the desert.':'Juniper can go on a trip for you.',tripTip()[0][1]);
 if(walkTip().length)add('try','leaf','You can walk round the nature reserve now.',visitReserve);
 if(open('Map')&&!firstTrip()&&!w?.set&&!carrierFull())add('try','basketTrap',dawnTrip()?'The first trap of the day is quick, and always works.':'No trap is out. Set one, and see who comes.',nextTrap);
 let goal=nextGoal();if(goal)add('try',goal.icon,goal.s,goal.go);
 let home=homeGoal();if(home)add('try',home.icon,home.s,home.go);
 if(open('Goals')){let paid=openGoals().slice(0,3).filter(([id])=>ledger().paid.includes(id)).length;if(paid<3)add('try','goalList','Today\'s goals: '+paid+' of 3.',()=>show('goals'))}
 if(open('Garden')&&state.yard){
 if(trackDue()&&toSolve().length)add('try','snowPrint','There are tracks in the snow at the far end.',()=>{openYard();openFar()});
 let fresh=[false,true].find(far=>(!far||farOpen()&&state.yard.far)&&guestsHere(far).some(k=>!state.yard.seen[k]&&yardGuests[k][1]()));
 if(fresh!=null)add('try','robinBird','Someone new may be about in the garden.',()=>{openYard();if(fresh)openFar()});
 if(looseCount())add('try','trowel','Something is under the loose soil in the garden.',openYard);
 else if(toClear())add('try','snip','Clear a plot in the garden.',openYard);else if(farCalls())add('try','rakeTool','A garden project can go on.',()=>{openYard();openFar()})
 }
 if(open('Map')&&weekOn()&&visitorsOut().length)add('try','signLens','A wild visitor is on the Wildlife map.',()=>goStep('spot'));
 if(open('Photos')&&introOpen('snaps')&&snapCount()<ROLL){let a=first(a=>a.t.pet?.name&&!napping(a.t.pet)&&snapNow(a.t).some(k=>k!=='act'&&k!=='toy'));if(a){let k=snapNow(a.t).find(k=>k!=='act'&&k!=='toy');add('try','camera','Photo challenge: "'+snaps[k][0]+'", with '+petName(a.t.pet)+'.',atTank(a.i,()=>startGame('photo')))}}
 let want=wishNow();if(want&&!napping(want[1]))add('try','heart',petName(want[1])+' has a little wish.',openWish);
 let calmTank=first(a=>a.t.pet?.name&&!napping(a.t.pet))||first(a=>a.t.pet?.name);if(calmTank)add('try','heart','Sit and watch '+petName(calmTank.t.pet)+'.',atTank(calmTank.i,()=>watchMode(true)));
 // Nothing to do about these but look forward to them. A trap says how long it has been out, never how long is left.
 if(tripOut()&&!tripBack())add('way','tripPlane','Juniper is away, back in about '+tripTime(tripOut().due-now())+'.',openTrips);
 if(w?.set&&!w.set.ready&&open('Map'))add('way',kitOf(w.set)[1],saysAt(w.set).sign.replace('set','out')+' for '+elapsedText(max(60000,trapOut(w.set)))+'.',openForest);
 let warm=(state.incubator?.eggs||[]).map((e,i)=>e&&{i,e,s:eggStatus(e)}).filter(a=>a&&a.s.on)[0];if(warm&&!egg)add('way','shellEgg','The '+lowName(warm.e.child.kind)+' egg hatches in '+warm.s.word+'.',()=>openIncubator(warm.i));
 let pot=open('Garden')&&state.yard?potSpots().find(i=>state.yard.pots?.[i]&&!potReady(i)):null;if(pot!=null&&pot!==false)add('way','plantPot','A plant is growing in the garden.',()=>{openYard();if(pot===FRAMEPOT)openFar();potID=pot;show('potting')});
 let rest=open('Events')&&introOpen('fair')&&fairWait();if(rest)add('way','ribbon','The next open day can be in '+waitWords(rest)+'.',()=>openFair());
 return list
}
// Five at most. Each group has its share first, so a pile of chores never hides good news. Then any room left goes in order.
function boardPick(list=boardRows()){
 // Nothing waiting: a short list, and always the most restful idea on it. The first line is the one shown as the next step.
 if(allWell(list)){let rest=list.filter(a=>a[0]==='try'),sit=rest.find(a=>a[2].startsWith('Sit and watch')),tries=rest.filter(a=>a!==sit).slice(0,2);return [...tries.slice(0,1),...sit?[sit]:[],...tries.slice(1),...list.filter(a=>a[0]==='way').slice(0,1)]}
 let had={},main=list.filter(a=>(had[a[0]]=(had[a[0]]||0)+1)<=boardShare[a[0]]).slice(0,99),order=keys(boardGroups);
 let share=order.flatMap(g=>main.filter(a=>a[0]===g)),picks=share.slice(0,BOARD);
 for(let a of order.flatMap(g=>list.filter(a=>a[0]===g)))if(picks.length<BOARD&&!picks.includes(a))picks.push(a);
 return order.flatMap(g=>picks.filter(a=>a[0]===g))
}
// The next locked place and what opens it: menus first, then the wild and everything after it.
function nextDoor(){
 let had=k=>menuInfo[k][2]()||state.menus?.open.includes(k),k=keys(menuInfo).filter(k=>!['Tank','Guide','Routine','Today'].includes(k)&&(state.menus||['Events','Photos','Sets','Surveys'].includes(k))).find(k=>!had(k));
 if(k){let why=menuInfo[k][3];return [menuInfo[k][0]||'book',{Events:'Open days',Photos:'Photo challenges',Sets:'Tank sets',Surveys:'Wildlife surveys'}[k]||menuName(k),(typeof why==='function'?why():why).replace(/.* (very soon|another day)$/,(_,s)=>s==='very soon'?'Very soon!':'Another day')]}
 // Then whichever of these needs the fewest species. The desert comes after the trips.
 let i=areas.findIndex((a,i)=>i&&!areaOpen(i)&&state.known.length<a.need),late=[];if(i>0)late.push([areas[i].need,'map',placeName(i).replace(/^./,c=>c.toUpperCase()),'Find '+areas[i].need+' species first']);
 if(!lookoutOpen())late.push([HIDENEED,'camera','The hide',hideShut()]);if(!tripsOpen())late.push([TRIPNEED,'tripPlane','Trips',introShut('trips','Find '+TRIPNEED+' species first')]);
 else if(!introOpen('desert'))late.push([99,'tripCactus','The desert',introShut('desert','After '+DESERTNEED+' rainforest trips')]);
 late.sort((a,b)=>a[0]-b[0]);return late[0]?.slice(1)||null
}
const allWell=list=>!list.some(a=>['need','wait'].includes(a[0]));
let boardNow=null;
function openToday(){boardNow=null;show('today')}
// Some places close the board by themselves. Any that do not have opened a page over it, with a way back.
function boardGo(go){boardNow=null;fx('tap');go();if(panel==='today')dismiss()}
function todayView(){
 if(boardNow?.s!==state||abs(now()-boardNow.at)>900)boardNow={s:state,at:now(),rows:boardPick(),next:nextDoor()};
 let {rows,next}=boardNow,quiet=allWell(rows),tall=rows.map((a,i)=>max(33,18+11*wrap(a[2],i?124:120).length)),sum=tall.reduce((a,b)=>a+b+3,0),d=new Date(now()),y=modalBox(sum+(next?39:0)+(quiet?123:92),'Today'),x=X-85,v=y+15;
 txt(d.toLocaleDateString('en-GB',{weekday:'long'})+' '+d.getDate()+' '+d.toLocaleDateString('en-GB',{month:'long'}),x+2,y+1,'c','left');if(weatherOpen())txt(skyName(weatherPart()),X+83,y+1,'c','right');
 if(quiet){frame(x,v,170,28,'n','a','t');spr('heart',x+17,v+14);txt('All is well',x+36,v+5,'h','left');txt('Nothing needs you just now.',x+36,v+16,'w','left');v+=31}
 rows.forEach(([g,icon,s,go],i)=>{
 let h=tall[i],[name,ink]=boardGroups[g],mid=v+floor(h/2);// The first is the best next step, so it looks like a button. Anything on its way is only to look forward to.
 let best=!i&&g!=='way';if(best){frame(x,v,170,h,'j','k','m');txt('A good next step',x+36,v+6,'y','left');textBlock(s,x+36,v+17,120,'w','left')}else frame(x,v,170,h,'w','d','h');
 frame(x+4,mid-13,26,26,g==='need'?'E':g==='way'?'D':'y',ink);spr(icon,x+17,mid);
 if(!best){txt(name,x+36,v+6,ink,'left');textBlock(s,x+36,v+17,124,'b','left')}spr('goto',X+79,mid,1,false,best?{j:'y',n:'y'}:{});hit(s,x,v,170,h,()=>boardGo(go));v+=h+3
 });
 if(next){frame(x,v+2,170,34,'p','d','i');menuLock(next[0],x+17,v+20);txt('Opens next: '+next[1],x+36,v+8,'c','left');txt(next[2],x+36,v+20,'b','left');v+=39}
 btn('Help book',x,v+2,84,27,()=>show('help'),'gold','book');btn('Done',X+1,v+2,84,27,dismiss,'gold')
}
// Shown once, a while after the first visitor, in new games and in old ones.
function todayNewsView(){
 let y=modalBox(292,'What shall we do today?'),x=X-85;frame(x,y,170,62,'f','c','g');box(X-23,y+5,46,46,'c');box(X-22,y+6,44,44,'g');keeperArt(X,y+50);todayPlate(X-22,y+48,44);
 helpRows(y+68,[['goalList','A few good ideas','What needs you, what is ready, and what is worth a try.'],['goto','Tap to go','Each one takes you straight to the right place.'],['heart','Only if you like','It is a guide, not a chore. Leave it whenever you like.']]);
 btn('Show me',x,y+201,170,30,openToday,'green','goalList')
}
function todayPlate(x,y,w){box(x,y,w,11,'k');box(x+1,y+1,w-2,9,'j');rect(x+2,y+1,w-4,1,'m');txt('Today',x+floor(w/2),y+2,'w')}
