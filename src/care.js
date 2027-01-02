// Feeding, drinking, treats, breakfast and the Care menu.
function serveMeal(t,end,wake){
 let k=t.help?.feed;if(!wake||!k?.on||!k.level)return;
 let list=residents(t),up=t.side?list.filter(p=>!sleepAt(p,end-1)):list;if(!up.length||min(...up.map(p=>p.food))>=30)return;
 k.level--;k.n++;k.at=floor(end);for(let p of list)if(up.includes(p))p.food=min(100,p.food+55);else keepShare(p,55,0,true);
 if(!k.level)historyEvent(t,end,'food','The feeder served its last meal.','feeder',HR)
}
const paleHeart={r:'B',o:'C',w:'D'};
function interact(t){
 if(tool==='food')return serveAt(t);if(tool==='drink')return giveDrink(t);
 show('pet')
}
// An empty bay leads to a waiting critter, or to the map to catch one.
function invite(t){t.note='';show(carried().length?'carrier':'wild')}
function recordMeal(t,p){
 p.feeds++;if(p.feeds===1){addJob(t,'Scoop',spot(t,42));t.step=max(6,t.step)}
 if(p.feeds>=10)careAward(p,'Well fed',25)
}
// One visit looks after both partners.
function shareCare(t,m,k,fill=100){
 if(k==='food'||k==='treat'){m.food=k==='treat'?min(100,m.food+20):max(m.food,fill);m.lastMeal=now();recordMeal(t,m)}
 if(k==='drink')m.drink=max(m.drink,fill);
 if(k==='play'||k==='treat'){m.fun=100;m.glum=0}
 if(k==='play'){m.play++;if(m.playDay!==dateKey(now())){m.daysPlayed=(m.daysPlayed||0)+1;m.playDay=dateKey(now())}}
 kindCare(m,now());bondGain(m,k==='play'?2:1)
}
// Nobody can be fed by hand while it sleeps. A newcomer still wakes for its first meal, and so does anyone hungry enough to be close to leaving.
function napping(p){return !!p&&sleepAt(p,now())&&(p.feeds||0)>0&&!leaving(p)}
function dozing(t){let list=residents(t);return list.length>0&&list.every(napping)}
function napNote(t,p){return 'Shh! '+(!p&&mates(t).length?'They sleep':petName(p||t.pet)+' sleeps')+' until '+wakeHour(t.pet)}
// Food and water can be left out for a sleeper. It is eaten at the first waking moment, in ageing time, so it works while the game is closed.
// plate holds how full the food and the water will leave it. Without one, both are a full helping.
function leaveBreakfast(t,plate){
 if(!dozing(t)||t.breakfast)return false;
 t.breakfast=now();if(plate)t.plate=plate;tool='';historyEvent(t,now(),'food','Breakfast was left out.');fx('feed');
 notify('Breakfast is out for '+wakeHour(t.pet)+'!');save();return true
}
// ---- What there is to eat and drink. care() only does the eating. giveMeal and giveDrink pay for it first.
// Scraps are always free, so a critter can never be stuck without food. They are half a meal, take a while to
// gather, and hunger cannot lower the health of anyone who had some in the last day.
const SCRAP=55,SCRAPWAIT=2*HR,TREATWAIT=4*HR,SIP=50;
let serving='';
const both=t=>residents(t),hungry=t=>both(t).some(p=>max(p.food,p.later?.[0]||0)<=95),thirsty=t=>both(t).some(p=>max(p.drink,p.later?.[1]||0)<=95);
// A clock that was moved back never makes anyone wait longer than once round.
function untilNext(at,wait){let ms=at==null?0:wait-(now()-at);return ms>0&&ms<=wait?ms:0}
// The first thing in the shop today that grows food for this species, its favourite before the rest.
function growsFood(kind,first){return [first,...keys(diets[kind])].find(k=>aisleNames.some((_,i)=>aisleItems(i).includes(k)))||first}
function mealRows(t){
 let p=t.pet,rows=[];if(!p)return rows;
 if(!p.feeds)return [{id:'welcome',name:'Welcome meal',note:'The first one is free',icon:'food',ok:true}];
 baitKinds.forEach((b,k)=>{if(!b.eats.includes(p.kind))return;let n=state.insects?.jar[k]||0;rows.push({id:'bait'+k,k,name:'Live '+b.name.toLowerCase(),note:n?'Full meal.  '+n+' in jar':menuShut('Bait')?'Live bait opens later':'None in the jar',icon:b.icon,ok:n>0,bait:true})});
 let at=foodTile(t,p),ripe=t.cells.filter((a,i)=>forageOK(t,a,i)).length,best=-1;
 t.cells.forEach((a,i)=>{if(source(t,a)&&(best<0||(a.yieldPct||0)>(t.cells[best].yieldPct||0)))best=i});
 let i=at>=0?at:best,add=i<0?growsFood(p.kind,preferences(p).food):'';
 rows.push({id:'tank',at,name:i<0?'Food from its tank':source(t,t.cells[i]),note:at>=0?'Full meal.  '+ripe+' in tank':i>=0?'Growing back.  '+floor(min(99,t.cells[i].yieldPct||0))+'%':'Try '+stock[add][0].toLowerCase(),icon:i<0?add:t.cells[i].o,ok:at>=0});
 if(vegFor[p.kind]&&state.yard?.picked?.veg){let n=vegLeft();rows.push({id:'veg',name:'Garden veg',note:n?'Full meal.  '+n+' left':'More is growing outside',icon:cropOf(),ok:n>0})}
 let ms=max(...both(t).map(q=>untilNext(q.scrapAt,SCRAPWAIT))),peckish=both(t).some(q=>q.food<SCRAP);
 rows.push({id:'scraps',name:'Foraged scraps',note:ms?'More in '+timeToGrow(ms/HR):peckish?'Free.  Half a meal':'Not hungry enough',icon:'scrapBowl',ok:!ms&&peckish});
 return rows
}
// What a sensible keeper would pick: food that grows back first, then the bait jar, then scraps.
function bestMeal(t){let r=mealRows(t).filter(a=>a.ok);return (r.find(a=>a.id==='welcome')||r.find(a=>a.id==='tank')||r[0])?.id||''}
function giveMeal(t,id,i){
 let p=t.pet,nap=dozing(t);if(!p)return false;if(!p.name){show('pet');return false}
 if(nap&&t.breakfast){notify('Breakfast is already out');return false}
 if(!hungry(t)){tool='';notify('Already full');return false}
 let a=mealRows(t).find(q=>q.id===id);if(!a?.ok||nap&&id==='welcome')return false;
 let fill=100,live='',say='';
 if(a.bait){state.insects.jar[a.k]--;live=baitKinds[a.k].adult}
 else if(id==='tank'){t.cells[a.at].yieldPct=0;say='You picked me '+a.name.toLowerCase()+' from my own tank.'}
 else if(id==='veg'){state.yard.veg--;say='You brought me something fresh from your garden!'}
 else if(id==='scraps'){fill=SCRAP;for(let q of both(t))q.scrapAt=floor(now());say='You foraged some scraps for me. That will keep me going.'}
 serving='';
 if(nap)return leaveBreakfast(t,[fill,pourDrink(t)]);
 care(t,'food',i,live,fill,say);return true
}
// Where the next drink comes from: its own dish or pond, a jug or the barrel, or a sip when there is nothing at all.
function drinkFrom(t){
 if(t.water)return 'pool';
 if(t.cells.some((_,i)=>waterSource(t,i)))return 'dish';
 if(t.pet&&dryLife(t.pet.kind)&&juicy(t)>=0)return 'prey';
 return !state.drunk?'first':left(t,'water')?'pour':'sip'
}
const drinkNote=t=>({pool:round(100-(t.soiling||0))+'% clean',dish:'From its tank',prey:'From its food',first:'First one free',pour:left(t,'water')+(left(t,'water')===1?' pour left':' pours left'),sip:'Only a sip'})[drinkFrom(t)];
// Takes the water and says how full it leaves them.
function pourDrink(t){
 if(!thirsty(t))return 0;
 let from=drinkFrom(t);
 if(from==='first')state.drunk=true;
 if(from==='dish')drinkSome(t,t.cells.findIndex((_,i)=>waterSource(t,i)),now(),both(t).filter(p=>p.drink<=95).length);
 if(from==='pour'){weekStep('pours');spendWater(t)}
 return from==='sip'?SIP:100
}
function giveDrink(t){
 let p=t.pet;if(!p)return false;if(!p.name){show('pet');return false}
 if(dozing(t)){tool='';notify(napNote(t));return false}
 if(!thirsty(t)){tool='';notify('Not thirsty');return false}
 let from=drinkFrom(t),dry=from==='sip';
 if(dry&&both(t).every(q=>q.drink>=SIP)){tool='';notify('No water left. Tap Buy for a jug.');return false}
 care(t,'drink',undefined,'',pourDrink(t),dry?'You found me the last few drops.':'');
 if(dry)notify('Just a sip. The water has run out.');else if(from==='pour')notify(left(t,'water')?left(t,'water')+(left(t,'water')===1?' pour':' pours')+' of water left':'That was the last of the water');
 return true
}
// The first meal is on the house, so a new keeper goes straight to it. After that, Feed shows what there is.
function openFeed(t){
 let p=t?.pet;if(!p)return notify('No resident yet');if(!p.name)return show('pet');
 if(!p.feeds&&!dozing(t)){serving='welcome';dismiss();tool='food';return}
 if(t.breakfast&&dozing(t))return notify('Breakfast is already out');
 show('feed')
}
function serveAt(t,i){
 if(!serving&&!t.pet?.feeds)serving='welcome';
 if(giveMeal(t,serving,i)||!tool)return;
 tool='';serving='';if(!panel)openFeed(t)
}
function feedView(){
 let t=tank(),p=t.pet;if(!p?.name)return dismiss();
 let nap=dozing(t),rows=mealRows(t),full=!hungry(t),bait=rows.some(a=>a.bait),x=X-85,h=34+rows.length*41+96,y=modalBox(h,nap?'Leave breakfast':'Feed '+p.name);
 let food=min(...both(t).map(q=>q.food));
 spr('food',x+9,y+8);txt('Food',x+20,y+4,'b','left');rect(x+48,y+4,86,8,'b');rect(x+49,y+5,84,6,'p');rect(x+49,y+5,floor(84*food/100),6,food<25?'r':'l');txt(floor(food)+'%',x+168,y+4,'b','right');
 textBlock(full?'Full up for now.':nap?'Pick a meal to leave out for '+wakeHour(p)+'.':t.side?residents(t).some(napping)?'Sleepers get their share later.':'One meal feeds everybody here.':t.shoal?'One meal feeds the whole shoal.':t.mate?'One meal feeds them both.':'Pick a meal, then tap where to put it.',X,y+17,168,'c');
 rows.forEach((a,i)=>{
  let v=y+31+i*41,on=a.ok&&!full;
  frame(x,v,170,38,on?'#e1f3bd':'w',on?'j':'d',on?'m':'g');
  if(a.bait)baitSprite(a.k,true,x+17,v+19,1,a.k);else{ctx.save();ctx.beginPath();ctx.rect(x+3,v+3,29,31);ctx.clip();spr(a.icon,x+17,v+19);ctx.restore()}
  txt(a.name,x+34,v+8,'b','left');txt(a.note,x+34,v+21,on?'j':'c','left');
  if(a.bait&&!a.ok){btn('Get',x+127,v+6,38,25,door('Bait',openJars),menuShut('Bait')?'off':'gold');hits.at(-1).label='Get '+baitKinds[a.k].name.toLowerCase()}
  else{btn(nap?'Leave':'Give',x+127,v+6,38,25,()=>{if(full)return notify('Already full');if(!a.ok)return notify(a.note);if(nap){if(giveMeal(t,a.id))dismiss();return}serving=a.id;dismiss();tool='food'},on?'green':'off');hits.at(-1).label=(nap?'Leave ':'Give ')+a.name.toLowerCase()}
 });
 let v=y+34+rows.length*41;
 textBlock(bait?'Raise live bait in the bait tanks on the Bays screen.':'Live bait is not on its menu. It likes food that grows in its tank.',X,v,166,'c','center',10);
 if(nap&&full&&thirsty(t))btn('Just leave water',x,v+25,170,27,()=>{leaveBreakfast(t,[0,pourDrink(t)]);dismiss()},'green','drop');
 else btn('Done',x,v+25,170,27,dismiss,'gold')
}
function eatBreakfast(t,end,wake){
 if(!t.breakfast||!wake)return;
 let [food,drink]=t.plate||[100,100];delete t.breakfast;delete t.plate;
 for(let p of residents(t)){p.food=max(p.food,food);p.drink=max(p.drink,drink);p.low=0;if(food){p.lastMeal=floor(end);recordMeal(t,p)}bondGain(p,1);thought(p,end,'I woke up to breakfast. You thought of me!','food')}
 historyEvent(t,end,'food',(mates(t).length?'They':petName(t.pet))+' ate the breakfast you left.')
}
function care(t,k,i,live='',fill=100,say=''){
 let p=t.pet;if(!p)return;
 if(!p.name)return show('pet');
 // In a shared tank one may be asleep. Nobody is woken: its share is put aside.
 let asleep=t.side?residents(t).filter(napping):[],nap=asleep.includes(p),m=t.mate,others=mates(t).filter(a=>!asleep.includes(a));
 if(k==='food'||k==='drink')for(let a of asleep)keepShare(a,k==='food'?fill:0,k==='drink'?fill:0);
 if(k!=='play'&&dozing(t)){tool='';return notify(napNote(t))}
 if(k==='food'&&!nap){if(p.food>95&&!asleep.length&&!others.some(a=>a.food<=95))return notify('Already full');mealAt(t,p,i);p.food=max(p.food,fill);recordMeal(t,p)}
 if(k==='play'){if(sulking(p)){thought(p,now(),'You came to play! I forgive you.','heart');bondGain(p,1)}p.fun=100;p.glum=0;p.play++;if(p.playDay!==dateKey(now())){p.daysPlayed=(p.daysPlayed||0)+1;p.playDay=dateKey(now())}}
 if(k==='drink'&&!nap)p.drink=max(p.drink,fill);
 if(k==='treat'){if(!p.awards.includes('Well fed'))return;let ms=untilNext(p.treatAt,TREATWAIT);if(ms)return notify('Another treat in '+timeToGrow(ms/HR));p.treatAt=floor(now());mealAt(t,p,i);p.food=min(100,p.food+20);p.fun=100;p.feeds++}
 for(let a of others)shareCare(t,a,k,fill);if(m&&(k==='food'||k==='treat')&&isTile(p.meals?.at(-1)))feast={t,at:T,i:p.meals.at(-1)};
 if(p.food>65&&p.drink>65&&p.fun>65&&comfort(t)>70){
 let day=dateKey(now());if(p.giftDay!==day){p.giftDay=day;p.gifts=0}
 if(p.gifts<3&&(!p.giftAt||now()-p.giftAt>=3*HR)){p.gifts++;p.giftAt=now();let gift=(p.bond>=32?8:5)+floor(Math.random()*11);state.coins+=gift;notify('A happy gift!  +'+gift+' coins')}
 }
 if(!nap)thought(p,now(),live?'I ate a live '+live.toLowerCase()+' from the bait jar.':say||({food:'You fed me. That hit the spot!',drink:'You gave me a drink.',play:'We played together!',treat:'My favourite treat!'})[k],k==='drink'?'drop':k==='play'?'heart':'food');
 if(!nap){kindCare(p,now());bondGain(p,k==='play'?2:1)}progress('care');if(asleep.length&&k!=='play')notify('A share is kept for '+petName(asleep[0]));fx(k==='play'?'pet':'feed');
 petAction=k==='food'||k==='treat'?'food':k==='play'?'heart':'drop';actionUntil=now()+2000;chime(790);tool='';dismiss();save()
}
function controls(t,c){
 let y=Y+78,h=H-49-y;
 // The bar sits close under the tank. While a tool is held its card needs the room.
 if(xpOn()&&!tool){xpBar(Y+71);y+=8;h-=8}
 if(h>=95){
 let gap=h-59;h=57;
 let items=materials.filter(k=>left(t,k)>0&&(t.water?aquatic:materials).includes(k)&&!wrongWater(t,k)&&!(waterOnly.includes(k)&&!t.water)).slice(0,5);
 let v=y+h+round((gap-32)*.5);frame(X-91,v,182,32,'c','b','e');
 if(!items.length){txt('Supplies',X-81,v+12,'w','left');txt('Tap to buy more',X+23,v+12,'h');hit('Buy supplies',X-90,v,152,32,()=>openShop(t.water?'gravel':'soil'))}
 items.forEach((k,i)=>{let x=X-87+i*30;frame(x,v+3,28,25,tool===k?'y':'h','d','w');spr(k,x+14,v+10);txt('×'+left(t,k),x+14,v+17);hit('Use '+k,x,v,29,31,()=>{tool=k},'item-'+k)});
 btn('+',X+63,v+3,24,25,()=>openShop(t.water?'gravel':'soil'),'green')
 }
 if(['move','display','inspect'].includes(tool))return placementHint(y,h);
 if(tool==='feedplant')return plantInfo(t,y,h);
 let careTool=['food','drink','brush'].includes(tool);
 if(!tool){
 let [msg,go]=guideStep(t,c);
 if(!state.guide&&!t.pet&&!t.plan&&!t.note&&!carried().length)[msg,go]=['Tap Tank status for details. Tap Buy to build.',()=>show('stats')];
 dialogue(msg,y,h,!!go);
 if(go)hit('Hint',X-91,y,182,h,go);
 // Tapping the keeper asks what else there is to do.
 if(introOpen('today')&&!practice){let v=y+floor(h/2);todayPlate(X-86,v+9,35);hit('Today',X-88,y,41,h,openToday)}
 }else{
 frame(X-92,y,184,h,'h','c','w');
 let packMode=tool==='pack',chore=tool==='brush'&&activeJob(t)?chores[task.name]:null,id=chore?chore[4]:careTool?(tool==='drink'?'drop':tool):packMode?'crate':tool;
 frame(X-87,y+5,33,h-11,'g','d','w');spr(id,X-70,y+h/2,2);
 hit('Drag '+tool,X-87,y+4,34,h-8,()=>{if(!careTool&&materials.includes(tool))return openSupplies(tool);show('care')},careTool?'':'held');
 let label=careTool?tool==='brush'?chore?chore[3]:'Clean':tool==='drink'?'Drink'+(drinkFrom(t)==='pour'?'  ×'+left(t,'water'):''):mealRows(t).find(a=>a.id===serving)?.name||'Feed':packMode?'Pack up':stock[tool][0]+'  ×'+left(t,tool);
 let picks=(tool==='water'||tool==='drink'&&drinkFrom(t)==='pour')&&waterPick(t,X-51,y+3,137,14);if(!picks)txt(tool==='water'&&pourFrom(t)==='barrel'?'Rain barrel  ×'+state.barrel:label,X-49,y+6,'b','left');
 let help=careTool?tool==='brush'?(chore?chore[0]:'Choose a yellow marker.'):tool==='food'?'Tap where to put the food.':'Tap your resident.':packMode?'Tap a tile to lift an item.':tool==='water'?'Pour on soil, plants or ponds.':tool==='pond'?'Green corners start a pond.':layable(tool)?firstBuild(t)&&nextSupply(t)!==tool?'Enough! Lay more or tap Done.':'Drag across the tank to lay it.':'Green marks show free spots.';
 if(hover>=0&&!careTool)help=down?.laid?'Keep going, or let go.':canPlace(t,tool,hover)||'Release to place.';
 if(!packMode&&!careTool&&!left(t,tool))help='Empty. Tap Buy for more.';
 txt(help,X-49,y+(picks?21:18),'k','left');
 let v=y+h-25;
 btn('Done',X+41,v,46,20,()=>{tool=''});
 if(!careTool){btn('Pack',X-49,v,41,20,()=>{tool='pack'},'gold');if(!t.ever&&t.history.length)btn('Undo',X-5,v,42,20,()=>undo(t),'gold')}
 else btn('Care',X-49,v,62,20,()=>show('care'),'gold')
 }
}
function careView(){
 let t=tank(),p=t.pet,brief=beginner(),live=!menuShut('Bait'),crew=!menuShut('Helpers'),y=modalBox(brief?214:live||crew?337:308,'Care belt');compost(t,now());
 if(p){petSprite(p,X,y+24,2);txt(p.name||p.kind,X,y+45,'c');txt(dozing(t)?t.breakfast?'Asleep. Breakfast is out for '+wakeHour(p)+'.':'Asleep until '+wakeHour(p)+'. Needs are paused.':'Forage - '+favouriteFood(p),X,y+62,dozing(t)?'j':'b')}
 else if(t.egg)btn('Check egg',X-84,y+20,166,32,openBasket,'green','shellEgg');
 else textBlock('When a critter moves in, you can feed it and play here.',X,y+20,146);
 ['food','drink','play','brush'].forEach((k,i)=>{
 let x=X-84+i%2*85,v=y+84+floor(i/2)*43;
 let rest=i<2&&dozing(t)||i===2&&napping(p),meal=rest&&!i;
 btn(meal?'Breakfast':['Feed',t.water?'Water':'Drink','Play','Clean'][i],x,v,82,38,()=>{if(i===1&&t.water)return openWaterTank();if(i<3&&!p)return notify('No resident yet');if(i===3&&!t.chores.length)return notify('All tidy!');if(i<3&&!p.name)return show('pet');if(!i)return openFeed(t);if(k==='play')return startGame('sport');if(rest)return notify(napNote(t));if(k==='drink'&&!thirsty(t))return notify('Not thirsty');task=i===3?t.chores[0]:null;tool=k;dismiss()},meal&&!t.breakfast?'green':t.water&&i===1?'gold':!p&&i<3||rest?'off':'gold',['food','drop','heart','brush'][i]);
 if(meal&&t.breakfast)spr('tick',x+72,v+8);
 if(i===1&&(t.water||p?.name&&!rest))txt(drinkNote(t),x+41,v+27,'c')
 });
 // The four things to do come first. The rest joins them once the first home is finished, and live bait and helpers once they are open.
 if(brief)return;
 let clockOpen=!menuShut('Routine');btn('Inspect tank items',X-84,y+174,clockOpen?103:166,22,()=>{dismiss();tool='inspect'},'gold');if(clockOpen)doorBtn('Routine','Routine',X+21,y+174,61,22,openClock);
 btn('Compost '+(t.fertiliser?'×'+t.fertiliser:t.bin.length?'on':t.scraps+'/3'),X-84,y+201,103,25,()=>show('bin'),'gold','feedplant');
 btn('Awards',X+21,y+201,61,25,()=>show('journal'),'gold');
 if(p?.awards.includes('Well fed')){let ms=untilNext(p.treatAt,TREATWAIT);btn(ms?'Next treat in '+timeToGrow(ms/HR):'Offer a treat',X-84,y+230,166,25,()=>care(t,'treat'),dozing(t)||ms?'off':'green','food');hits.at(-1).label='Offer a treat'}
 else txt('Treats unlock at 10 feeds.',X,y+238,'c');
 if(live)doorBtn('Bait','Live bait',X-84,y+261,crew?82:166,27,openJars,'green','blueFly');if(crew)doorBtn('Helpers','Helpers',live?X:X-84,y+261,live?82:166,27,()=>show('helpers'),'green','crew')
}
