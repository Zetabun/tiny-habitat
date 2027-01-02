// Buying, placing, moving, packing and undoing things in a tank.
const matches=c=>kinds.filter(k=>homeFits(k,c));
// Critters only come from the wild or from a pair, so a finished habitat waits for its player. An explorer on its way home needs one that fits.
function recheck(t){
 if(t.gone&&t.plan&&!homeFits(t.gone.pet.kind,stats(t),t.gone.pet)){t.plan=null;t.note=goneNote(t)}
}
function note(id){if(!state.notes.includes(id)){state.notes.push(id);notify('Field note added!')}}
function tick(n=Date.now()){
 checkTrap(n);advanceBait(n);
 refreshStreet(n);
 if(state.noBarrel)state.rain=n;let free=floor((n-state.rain)/(4*HR));if(free>0){state.barrel=min(capacity(),state.barrel+free*(state.bigBarrel?2:1));state.rain+=free*4*HR}
 rainFill(n);
 if(state.day!==dateKey(n)){state.day=dateKey(n);state.coins+=10;notify('Daily visit  +10 coins')}
 settleXP();state.tanks.forEach(t=>{advance(t,n);compost(t,n)});advanceIncubator(n);if(n-storySeen>10*60000||n<storySeen)storyCheck(n);moonRewards();checkFavours();checkWeek(n);announceSeason();announceWeek();checkHomes(n);checkSets(n);checkPals(n);checkPrizes(n);settlePace(n);wishTick(n);newsTick(n);tripTick(n)
}
// ---- Water in a dish or pond. a.w counts whole pours, and a.dry is when the next one is gone. Each drink brings that nearer.
const DRINK=HR/2,TOPUP=.75;
const dryDish={x:'C',q:'C',s:'B',w:'D'};
function remember(t){if(t.ever)return;t.history.push(JSON.stringify([t.cells,t.bag,t.paid,state.barrel]));if(t.history.length>80)t.history.shift()}
function undo(t){if(t.ever)return;let item=t.history.pop();if(!item)return;let [cells,bag,paid,rain,dew]=JSON.parse(item);if(!squareBasket(t.cells,cells)){t.history.push(item);return notify('That garden item is in use elsewhere')}if(state.coins+t.paid<paid){t.history.push(item);return notify('Not enough coins to undo')}state.coins+=t.paid-paid;Object.assign(t,{cells,bag:newSupplies({lily:0,...bag}),paid});state.barrel=rain;t.bag.water+=dew||0;if(t.displays)t.displays=t.displays.filter(d=>!t.cells[d.i].o&&t.cells[d.i].ref==null);t.chores=t.chores.filter(j=>jobFits(t,j));recheck(t,Date.now());tool='';save();notify('Undone')}
function buy(t,k){if(giftOnly.includes(k)||locked(k))return false;if(k==='lily'&&!state.awards.includes('First week'))return false;let [name,cost,n]=stock[k];if(state.coins<cost){notify('Need '+(cost-state.coins)+' more coins');return false}remember(t);state.coins-=cost;t.bag[k]+=n;t.paid+=cost;return true}
function left(t,k){return (t.bag[k]||0)+(k==='water'?state.barrel:0)+yardHas(k)}
function canPlace(t,k,i){
 if(!t.cells[i])return 'Choose a tile';
 let a=t.cells[i],b=cell(t,i);
 if(k==='feedplant')return !t.fertiliser?'Compost is still brewing':!['grass','flower','moss','lily'].includes(a.o)?'Choose a plant':a.fed>now()?'Already fed':'';
 if(k==='pack')return a.g||b.o?'':'Nothing here';
 if(!left(t,k))return 'Your supply is empty';
 if(t.water)return t.displays?.some(d=>d.i===i)&&!layable(k)?'Move the displayed find first':wetPlace(t,k,i);
 if(waterOnly.includes(k))return seaOnly.includes(k)?'Needs a seawater tank':'Needs a water tank';
 if(k==='water'){
 if(b.o==='dish')return waterLevel(t,b)>TOPUP?'Already full':'';
 if(b.o==='pond')return b.w>=6?'Already full':'';
 if(leafy(a)&&!loamy(a))return a.soaked>now()?'Already watered':'';
 if(a.g&&!loamy(a))return ({sand:'Sand',gravel:'Gravel',bark:'Bark'})[a.g]+' drains instantly';
 if(!loamy(a))return 'Water soil, a dish or a pond';
 return a.w>=2?'Already muddy':''
 }
 if(t.displays?.some(d=>footprint(k,i).includes(d.i))&&!layable(k))return 'Move the displayed find first';
 if(hasJob(t,'Weed',i))return 'Pull the weed first';
 if(neighbors(i,t).some(j=>hasJob(t,'Trim',j)))return 'Trim the grass first';
 if(a.ref!=null||a.o==='pond')return 'A pond is here';
 if(layable(k))return a.g?'Pack this ground first':a.o==='grass'?'Move the grass first':'';
 if(a.o)return 'There is already an item here';
 if(k==='grass'&&!loamy(a))return 'Grass needs soil';
 if(k==='pond'&&footprint(k,i).slice(1).some(j=>!t.cells[j]||t.cells[j].o||t.cells[j].ref!=null))return 'Find a clear 2 by 2 space';
 return ''
}
function pack(t,i){
 let a=cell(t,i),k=a.o||a.g;
 if(a.o){transferMemory(t,t.cells.indexOf(a),null,now());delete a.boostUntil}
 if(k==='pond'||hideouts[k])for(let j of footprint(k,t.cells.indexOf(a)).slice(1))delete t.cells[j].ref;
 if(['pond','dish','soil','coir'].includes(k)){t.bag.water+=k==='dish'&&waterLevel(t,a)<.5?0:a.w||0;delete a.w;delete a.dry}
 delete a.soaked;delete a.vigour;delete a.yieldPct;delete a.mossAge;delete a.caps;delete a.bud;delete a.wild;delete a.trail;delete a.litter;
 if(a.o){for(let prop of ['age','grey','o','growth','rot','bloom','scuff','fed','at','wasFull'])delete a[prop]}else{delete a.g;delete a.turf;delete a.lush;delete a.weed;delete a.scuff}if(a.picked&&a.o!==k&&gathered.includes(k)){delete a.picked;returnGathered(k)}else t.bag[k]++;if(t.pet)den(t,t.pet);
 t.chores=t.chores.filter(j=>j.i!==t.cells.indexOf(a)||j.name==='Scoop')
}
function place(t,k,i,now=Date.now()){
 let why=canPlace(t,k,i);if(why){notify(why);return false}
 remember(t);let a=t.cells[i],b=cell(t,i),before=stats(t),old=b.o||b.g;
 if(k==='feedplant'){t.fertiliser--;a.vigour=100;a.fed=now+DAY;if(a.o==='grass')a.growth=max(12,a.growth||0);notify('Plant fed! +1 greenery')}
 else if(k==='pack')pack(t,i);
 else{
 let free=takeGathered(k);if(free);else if(k==='water')spendWater(t);else t.bag[k]--;
 if(layable(k)){a.g=k;a.placed=now}
 else if(k==='water'){
 if(leafy(b)){b.vigour=min(100,(b.vigour??90)+12)}
 if(leafy(b)&&!loamy(b))b.soaked=now+evap(stats(t),b);
 else{b.w=b.o==='dish'?1:(b.w||0)+1;b.dry=now+evap(stats(t),b);
 }if(b.o==='pond'&&b.w===6)b.wasFull=true;
 if(b.o==='pond')notify(b.w===6&&inLake(t,t.cells.indexOf(b))?'A large pond! It keeps the tank cool':'Pond  '+b.w+'/6 pours');
 if(b.o==='dish'||b.o==='pond'&&b.w===6){let j=t.chores.findIndex(j=>j.name==='Refill'&&j.i===t.cells.indexOf(b));if(j>=0)clean(t,j)}
 }else{
 if(['dish','pond'].includes(k)){for(let j of footprint(k,i)){let q=t.cells[j];t.bag.water+=q.w||0;delete q.w;if(j!==i)q.ref=i}}
 if(hideouts[k])for(let j of footprint(k,i).slice(1))t.cells[j].ref=i;
 for(let j of footprint(k,i))if(t.cells[j]){delete t.cells[j].turf;delete t.cells[j].lush}
 a.o=k;a.at=now;if(free)a.picked=true;initialiseBed(a);recognise(t,i,now);a.weed=0;delete a.wild;delete a.caps;delete a.litter;if(k==='flower'||k==='lily')a.bud=0;inspectNew(t,i);if(k==='grass')a.growth=0
 }
 }
 t.chores=t.chores.filter(j=>jobFits(t,j));
 let c=stats(t);
 if(c.warm!==before.warm)for(let q of t.cells)if(q.w&&q.dry>now)q.dry=now+(q.dry-now)*evap(c,q)/evap(before,q);
 if(c.damp)note('damp');if(c.mud)note('mud');if(c.humus)note('humus');if(c.pool)note('pool');if(c.rock&&c.lamp)note('bask');
 if(k==='water')weekStep('pours');else if(weekFlowers.includes(k))weekStep('flowers');else if(weekShelter.includes(k))weekStep('shelter');
 if(!practice){ledger();state.weekBook.counts.green=max(state.weekBook.counts.green||0,c.green)}
 if(t.ever){
 if(k==='pack'&&old)historyEvent(t,now,'leaf','Packed '+shortItem(old).toLowerCase()+'.','pack'+old,60000);
 else if(k==='water'&&b.o==='pond'&&b.w===6)historyEvent(t,now,'drop','Filled the pond.','water',60000);
 else if(!['pack','water','feedplant'].includes(k))historyEvent(t,now,k==='lamp'?'lamp':'leaf','Added '+shortItem(k).toLowerCase()+' at '+tileRef(t,i)+'.','place'+k,60000);
 if(t.pet&&!homeFits(t.pet.kind,before,t.pet)&&homeFits(t.pet.kind,c,t.pet))historyEvent(t,now,'heart','Restored the right habitat for '+(t.pet.name||t.pet.kind)+'.','restore',60000)
 }
 if(!t.note)recheck(t);return true
}
const notes={damp:['water','Damp soil','Each pair of damp soil tiles adds 1 moisture.'],mud:['soil','Mud','A second pour makes mud. Plants prefer a single pour.'],humus:['leaves','Humus','Leaf litter on damp soil adds an extra point of moisture.'],pool:['pond','Full pond','Six pours fill a pond and add 3 moisture.'],bask:['rock','Basking','A heat lamp turns a rock into a warm spot for a reptile.']};

// Local-clock life cycle. Only exposure to the right conditions advances each chore.
// What to do, the coins, the tool under the finger, the name on the card, and the picture on the marker. No two markers share a picture.
const chores={
 Scoop:['Tap to scoop',3,'scoop','Droppings','dropping'],Trim:['Snip back and forth',4,'snip','Long grass','snip'],Mould:['Tap to remove mould',3,'brush','Mould','mouldPatch'],
 Algae:['Rub back and forth',5,'sponge','Algae','sponge'],Wipe:['Rub the foggy glass',4,'squeegee','Foggy glass','squeegee'],Weed:['Pull the weed upwards',3,'weed','Weeds','weed'],
 Rake:['Drag down to rake',2,'rake','Loose leaves','rake'],Refill:['Hold to refill',2,'drop','Low water','drop'],Trail:['Rub the snail trail',2,'sponge','Snail trail','trailShell'],
 Sift:['Rub the dusty bed',5,'siphon','Dusty bed','siphon'],Rinse:['Rub the filter',5,'filterSponge','Busy filter','filterSponge'],Prune:['Snip the old leaves',4,'snip','Old leaves','oldLeaf']
};
const rewards={
 'Settled in':[30,'24 comfortable hours','A First home medal'],
 'Well fed':[25,'10 meals','Treats in Care'],
 'Growing up':[100,'5 days of good care','Adult appearance'],
 'First week':[75,'7 days in residence','Star lily in Extras'],
 'Best friend':[150,'10 days of regular play','A new greeting']
};
// Tap a tile directly or use Inspect to reach objects hidden beneath a resident or a chore.
let focusTile=0,relocating=null;
function targetObjects(t){
 t.cells.forEach((a,i)=>{
 if(!a.o)return;
 let [x,y]=tilePoint(i);
 if(hideouts[a.o]){let [u,v]=hideFoot(i,a.o),w=hideouts[a.o].w*20-4,n=sprites[a.o+' big'].length;hit(tileName(t,i),u-w/2,v-n,w,n,()=>examine(t,i),'glass');return}
 let h=['flower','lily','lamp'].includes(a.o)?18:['log','grass','rock'].includes(a.o)?12:8;
 hit(tileName(t,i),x-9,y-h,18,h+7,()=>examine(t,i),'glass')
 });
 for(let d of t.displays||[]){
 let [x,y]=tilePoint(d.i);
 hit(treasures[d.id][0],x-10,y-11,20,20,()=>{findID=d.id;show('find')},'glass')
 }
}
function examine(t,i){
 if(!isTile(i)||!t.cells[i])return;
 let d=t.displays?.find(q=>q.i===i);
 if(d&&!t.cells[i].g){tool='';findID=d.id;show('find');return}
 focusTile=t.cells[i].ref??i;
 if(!cell(t,i).o&&!cell(t,i).g)return notify('Choose an item or soil');
 tool='';show('object')
}
function tileTap(t,x,y){
 let i=tileAt(x,y);if(!isTile(i))return;
 let a=cell(t,i);
 if(a.o||a.g||a.wild>=24)examine(t,i);
 else if(t.note)answerNote(t);
 else if(t.pet)tapGlass(t,x,y);
 else openShop(t.water?'gravel':'soil')
}
function barLine(label,n,x,y,ink='l'){
 txt(label,x,y,'b','left');rect(x+44,y,78,8,'b');rect(x+45,y+1,76,6,'p');rect(x+45,y+1,floor(76*clamp(n,0,100)/100),6,ink);txt(floor(n)+'%',x+158,y,'b','right')
}
function timeToGrow(h){
 let m=Math.ceil(h*60);return m<60?m+' min':floor(m/60)+'h '+m%60+'m'
}
function itemPanel(t){
 let i=focusTile,a=t.cells[i],k=a.o||a.g;
 if(!k)return dismiss();
 let y=modalBox(321,({soil:'Soil',sand:'Sand',pond:'Pond'})[k]||stock[k][0]),plant=leafy(a),drink=['pond','dish'].includes(k),food=source(t,a),c=stats(t);
 let wet=irrigated(t,i,now()),cap=k==='pond'?6:1,n=a.w||0,free=left(t,'water'),level=drink?waterLevel(t,a):0;
 let bad=hasJob(t,'Mould',i)||hasJob(t,'Algae',i),job=t.chores.find(j=>j.i===i),status=bad?'Needs cleaning':k==='dish'?!n?'Empty':level>TOPUP?'Full':level>.4?'Half full':'Nearly empty':drink?n+' of '+cap+' pours':n>1?'Muddy':loamy(a)||plant?wet?'Watered':'Dry':stock[k][0];
 frame(X-85,y,170,43,'w','d','g');if(k==='dish')spr(dishLook(t,a),X-62,y+22,2,false,n?{}:dryDish);else spr(k,X-62,y+22,2);
 let wetWeed=plant&&t.water;txt(wetWeed&&!bad?a.vigour>=80?'Thriving':'Could be healthier':status,X+19,y+9,bad?'r':'j');if(wetWeed||!(!t.water&&(drink||plant||loamy(a)))||!waterPick(t,X-38,y+22,118))txt(wetWeed?'Needs no watering':'Water you have  '+free,X+19,y+25,'c');
 let value0=a.yieldPct||0,desc='',rate=bedRate(t,c,a,i,now());
 if(plant||food){
 let value=a.yieldPct||0;barLine(plant?'Growth':'Food',value,X-79,y+53);
 if(plant)barLine('Health',a.vigour??90,X-79,y+69,'t');
 else txt(drink&&!food?'Pond flies':food,X,y+69,'c');
 desc=food?(forageOK(t,a,i)?food+' ready. Your resident can eat when hungry.':'At 100% your resident can eat '+food.toLowerCase()+' when hungry.'):'At 100% this plant is mature. '+(t.pet?'Not food for this resident.':'It may feed a future guest.');
 if(k==='pond')desc=bad?'Algae blocks drinking and flies. Scrub it clean.':inLake(t,i)?'Part of a large pond, which keeps the tank 2°C cooler.':n?'Clean drinking water. Flies are edible at 100%.':'Fill to provide water and attract flies.';
 if(bad)desc='Clean this spot to restore its food supply.';
 textBlock(desc,X,y+86,160);
 txt(bad?'Clean to resume':n>1&&!drink?'Wait for mud to dry':rate<=0?'Growth paused':value>=100?'Fully grown':'Ready in about '+timeToGrow((100-value)/rate),X,y+124,'j')
 }else{
 if(drink){
 barLine('Water',100*level/cap,X-79,y+54,'q');
 desc=bad?'Algae blocks drinking. Scrub the pond to restore it.':k==='pond'&&inLake(t,i)?'Part of a large pond, which keeps the tank 2°C cooler. Drinks and warmth use up the water.':n?'Your resident drinks here by itself. Each drink uses a little, and some dries up.':'Fill with water so a thirsty resident can drink here.'
 }else if(loamy(a)&&!a.o)desc=k==='coir'&&n<2?n?'Damp coir helps plants grow and stays damp for about two days.':'Works like soil and stays damp twice as long. Tap Water soil to add one pour.':n>1?'Muddy soil slows plants. Let the extra water dry out.':n?'Damp soil helps plants grow. Every two damp tiles add one moisture.':'Tap Water soil to add one pour. Damp soil helps plants grow and keeps the tank moist.';
 else desc=aboutItem(t,k);
 textBlock(desc,X,y+(drink?76:54),155);
 txt(t.soiling>=50?(t.water?'Cloudy water slows growth':'Stale air slows growth'):a.wild>=24?'A wildflower grew here':growthNote(t,i,a)||(a.caps>=14?'Mushrooms growing':tileName(t,i)),X,y+126,'j')
 }
 if(a.boostUntil>now())txt('Growth +30% until '+clockText(a.boostUntil),X,y+141,'j');
 else if(t.soiling>=50)txt('Clean up for faster growth',X,y+141,'r');
 else if(plant&&!wet)txt('Water for healthier growth',X,y+141,'c');
 else if(pondIds.includes(k)&&t.water){let why=cutBlock(t,i);if(value0>=100||cutWait(k))txt(why||'Ready for a cutting',X,y+141,why?'c':'j')}
 else if(drink&&n&&!bad)txt('Lasts '+lastsFor(waterLasts(t,i)),X,y+141,'j');
 else if(a.o&&a.g)txt('On '+stock[a.g][0].split(' ')[0].toLowerCase(),X,y+141,'c');
 let waterable=!t.water&&(drink||plant||loamy(a)),full=k==='dish'?level>TOPUP:n>=cap||!drink&&a.soaked>now();
 let label=drink?k==='pond'?'Fill pond':'Fill dish':plant?'Water plant':'Water soil';
 if(waterable){
 if(full)label=drink?'Full':n>1?'Muddy':'Already watered';
 else if(!free)label='Get water';else label=k==='dish'&&n?'Top up  ×1':label+'  ×'+min(cap-n,free);
 btn(label,X-84,y+156,168,26,()=>{if(!full)quickWater(t,i)},full?'off':'green','drop')
 }else if(pondIds.includes(k)&&t.water&&!cutBlock(t,i))btn('Take a cutting',X-84,y+156,168,26,()=>{takeCutting(t,i)},'green','snip');
 else btn('View conditions',X-84,y+156,168,26,()=>show('stats'),'green','leaf');
 let facts=!!plantFacts[k]||pondIds.includes(k),wide=facts?54:82;
 btn('Move',X-84,y+188,wide,26,()=>{relocating={t,i,k};tool='move';dismiss()},'gold');
 btn('Pack up',facts?X-27:X+2,y+188,wide,26,()=>{if(place(t,'pack',i)){dismiss();notify('Back in My supplies')}},'gold',facts?'':'crate');
 if(facts)btn('Facts',X+30,y+188,54,26,()=>pondIds.includes(k)?openPond(k,{t,i}):show('plantfact'),'gold');
 if(job)btn(chores[job.name][0],X-84,y+220,168,25,()=>{dismiss();activateJob(t,job)},'green',chores[job.name][4]);
 else if(!a.o&&a.turf&&a.lush>=6)btn('Clear this patch',X-84,y+220,168,25,()=>{delete a.turf;delete a.lush;fx('snip');dust(...tileDust(i));save();dismiss();notify('Cleared')},'gold','snip');
 else if(a.o&&a.g)btn('Inspect ground',X-84,y+220,168,25,()=>show('ground'),'gold');
 else btn('My supplies',X-84,y+220,168,25,()=>openSupplies('water'),'gold');
 btn('Done',X-84,y+250,168,25,dismiss,'green')
}
function groundPanel(t){
 let a=t.cells[focusTile],y=modalBox(203,'Ground');
 spr(a.g,X,y+13,2);
 textBlock(t.water?aboutItem(t,a.g):a.g==='sand'?'Sand adds warmth and drains quickly.':!loamy(a)?stock[a.g][3]:a.o==='pond'||a.o==='dish'?'The container covers this soil. Move the container to water the soil.':a.w?'Watered soil helps roots grow. Move the object to pack the ground.':'Use Water soil or Water plant in the item menu. Move the object to pack the soil.',X,y+39,155);
 if(a.g==='gravel'&&settledIn()){btn('Back to item',X-80,y+120,79,26,()=>show('object'));btn('Colours',X+1,y+120,79,26,openGravel,'green')}else btn('Back to item',X-80,y+120,160,26,()=>show('object'))
}
const objectFields=['boostUntil','o','at','growth','rot','bloom','fed','wasFull','vigour','yieldPct','soaked','mossAge','bud','age','grey','picked'];
function footprint(k,i){let c=tileCol[i],v=tileRow[i];return k==='pond'?[i,tileId(c+1,v),tileId(c,v+1),tileId(c+1,v+1)]:hideouts[k]?Array.from({length:hideouts[k].w},(_,n)=>tileId(c+n,v)):[i]}
function moveError(t,i,j){
 if(!t.cells[i]||!t.cells[j]||i===j)return 'Pick a different tile';
 let a=t.cells[i],b=t.cells[j],k=a.o||a.g;
 if(!k)return 'Nothing to move';
 if(!a.o)return b.g||b.o||b.ref!=null?'Choose an empty tile':'';
 if(k==='grass'&&!loamy(b))return 'Grass needs soil';
 if(t.water){if(afloat.includes(k)?!surfaceTile(j):!bedTile(j))return afloat.includes(k)?stock[k][0]+' floats on top':'Put it on the river bed'}
 if(footprint(k,j).some(u=>!t.cells[u]))return hideouts[k]?'Needs '+hideouts[k].w+' tiles side by side':'Find a clear 2 by 2 space';
 for(let u of footprint(k,j)){
 if(t.displays?.some(d=>d.i===u))return 'Move the displayed find first';
 let c=t.cells[u];if((c.o||c.ref!=null)&&(c.ref??u)!==i)return 'This space is occupied';
 if(hasJob(t,'Weed',u))return 'Pull the weed first'
 }
 return ''
}
function moveItem(t,i,j){
 let bad=moveError(t,i,j);if(bad){notify(bad);return false}
 remember(t);let a=t.cells[i],b=t.cells[j],k=a.o||a.g,isWater=k==='pond'||k==='dish',ground=!a.o;
 let fields=ground?['g','placed','turf','lush','sprout','trail','wild','caps','litter','weed','scuff','w','dry']:objectFields.slice();
 if(isWater)fields.push('w','dry');
 if(k==='leaves')fields.push('scuff');
 if(k==='pond'||hideouts[k])for(let u of footprint(k,i).slice(1))delete t.cells[u].ref;
 let moved={};for(let key of fields){if(a[key]!=null)moved[key]=a[key];delete a[key]}
 for(let u of footprint(k,j)){
 let v=t.cells[u];
 if(isWater){t.bag.water+=v.w||0;delete v.w;delete v.dry}
 if((isWater||hideouts[k])&&u!==j)v.ref=j;
 if(!ground){delete v.turf;delete v.lush;delete v.sprout;delete v.wild;delete v.litter;delete v.caps}
 }
 Object.assign(b,moved);if(!ground)transferMemory(t,i,j,now());
 for(let q of t.chores)if(q.i===i&&(ground?['Weed','Rake','Sift']:['Mould','Trim','Prune','Algae','Refill',...(k==='leaves'?['Rake']:[])]).includes(q.name))q.i=j;
 let p=t.pet;if(p){if(p.nest===i)p.nest=j;den(t,p);if(!ground)inspectNew(t,j)}
 t.chores=t.chores.filter(q=>jobFits(t,q));
 if(!t.note)recheck(t);
 if(t.ever)historyEvent(t,now(),'leaf','Moved '+shortItem(k).toLowerCase()+' to '+tileRef(t,j)+'.');
 relocating=null;tool='';dust(...tileDust(j));notify('Moved '+stock[k][0]);save();return true
}
function placementHint(y,h){
 let t=tank(),label=tool==='move'?'Move '+stock[relocating.k][0]:tool==='display'?'Place your find':'Inspect tank';
 frame(X-91,y,182,h,'w','d','g');txt(label,X-81,y+6,'j','left');
 txt(tool==='inspect'?'Tap any item or soil.':tool==='move'&&hover>=0?moveError(t,relocating.i,hover)||'Release to move.':'Try a green mark.',X-81,y+20,'b','left');
 btn('Cancel',X+32,y+h-26,52,22,()=>{tool='';relocating=null},'gold')
}
// Arrival rolls are made exactly once. Each palette keeps the sprite's eyes and silhouette.
const coats=['Classic','Copper','Azure','Golden','Albino','Midnight'];
const coatOdds=[65,23,9,2.5,.25,.25];
// A share of a hundred, in plain words. A bare percentage reads like the odds of something about to happen.
const oneIn=n=>n>60?'2 in 3':'1 in '+round(100/n);
// Mark legal starts and the entire proposed footprint. A pond never wraps onto another row.
function placementGrid(t){
 let moving=tool==='move',display=tool==='display',k=moving?relocating?.k:tool;
 if(!k||tool==='inspect'||tool==='pack')return;
 for(let i=0;i<t.cells.length;i++){
 let ok=moving?!moveError(t,relocating.i,i):display?(!t.cells[i].o&&t.cells[i].ref==null&&!t.displays?.some(a=>a.i===i)):!canPlace(t,k,i);
 if(!ok)continue;
 let [u,v]=tilePoint(i);
 if(k==='pond'){rect(u-8,v-6,6,2,'m');rect(u-8,v-6,2,6,'m')}
 else {rect(u-2,v,5,1,'m');rect(u,v-2,1,5,'m');dot(u,v,'w')}
 }
}
function placementPreview(t,i,k,bad){
 for(let j of footprint(k,i)){
 if(!t.cells[j])continue;
 let [x,y]=tilePoint(j),c=bad?'r':'m';
 alpha(.46,()=>rect(x-10,y-8,20,16,c));
 rect(x-10,y-8,20,1,c);rect(x-10,y+7,20,1,c);rect(x-10,y-8,1,16,c);rect(x+9,y-8,1,16,c);tileMark(x,y,bad)
 }
}
