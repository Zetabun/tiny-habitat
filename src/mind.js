// Trust, memories, wishes, work in the habitat, and the daily routine.
let hiddenAt=0;
function background(){
 if(!hiddenAt){
 hiddenAt=now();canvas.onpointercancel();watchStamp=0;soundState='';checkSerial++;
 if(!practice)state.seenAt=hiddenAt;save()
 }
 try{audio?.suspend?.()?.catch?.(()=>{})}catch{}
}
function foreground(){
 if(document.hidden)return;
 let n=now();watchStamp=n;hiddenAt=0;
 if(!mine()){unlockAudio(false);takeOver();return draw()}
 unlockAudio(false);resumeWorld(n);if(photoOff)syncPhotos();stayAwake();
 if(!absence&&!watching&&tank()?.pet&&!tank().pet.name){scene='home';tool='';show('pet')}
 draw()
}

// A temperament sets a starting point. Trust, feeding times and places belong to the individual.
const temperaments={
 Timid:[8,'Sit quietly','A little quiet helps me feel safe.','Thanks for waiting. I can come closer now.','I peeked out while you sat with me.'],
 Curious:[28,'Show a leaf','I want to see what changed today.','I know your hand. What have you found?','I followed your leaf along the glass.'],
 Lazy:[20,'Rest together','Let me settle in my favourite spot.','Stay a while. I can relax around you.','We took a little rest together.'],
 Playful:[32,'Play peekaboo','A quick game would be lovely!','There you are! Ready for another bounce?','I bounced up to play peekaboo.'],
 Adventurous:[24,'Go exploring','I want to check the far corners.','I will show you the paths I know.','I took you on a tour of my tank.']
};
function innerLife(p){
 return p.mind??={trust:min(85,temperaments[p.trait][0]+floor((p.bond||0)*.62)),hours:[],places:[],lastCare:0,lastHello:0}
}
function kindCare(p,n){
 let m=innerLife(p);
 if(n-m.lastCare<300000&&m.lastCare)return;
 m.lastCare=n;m.trust=min(100,m.trust+3)
}
function teachTime(p,n){
 let m=innerLife(p),hr=new Date(n).getHours(),day=dateKey(n);
 if(!m.hours.some(a=>a.day===day&&a.hr===hr)){
 m.hours.push({day,hr});m.hours=m.hours.slice(-14);
 if(usualHour(p)===hr&&m.hours.filter(a=>a.hr===hr).length===3)
 thought(p,n,'I know when to look for my meal now!','food')
 }
}
function usualHour(p){
 let seen=new Map(),best=-1,count=2;
 for(let a of p.mind?.hours||[]){let v=(seen.get(a.hr)||0)+1;seen.set(a.hr,v);if(v>=count&&v>=3){best=a.hr;count=v}}
 return best
}
function attached(p){return p.mind?.places[0]?.score>=3?p.mind.places[0]:null}
function placeMemory(t,p,i,n,reason){
 if(!isTile(i)||!t.cells[i].o||!p.name)return;
 let m=innerLife(p),k=t.cells[i].o;
 let a=m.places.find(a=>a.i===i&&a.k===k);
 if(!a){a={i,k,score:0,at:0};m.places.push(a)}
 let old=attached(p);a.score=min(30,a.score+1);a.at=n;
 m.places.sort((a,b)=>b.score-a.score||b.at-a.at);m.places.length=min(8,m.places.length);
 if(attached(p)===a&&old!==a){
 thought(p,n,'I keep coming back to '+tileName(t,i)+'.','heart',6*HR);
 memory(t,10,n,'After '+reason+', I kept coming back to '+tileName(t,i)+'. This is my favourite place.',i)
 }
}
function transferMemory(t,i,j,n){
 // A critter that is away exploring still remembers this tank.
 let p=t.pet||t.gone?.pet;if(!p?.mind)return;
 let m=p.mind,a=m.places.find(a=>a.i===i);if(!a)return;
 let fav=a===attached(p);
 if(j==null){
 m.places=m.places.filter(q=>q.i!==i);
 if(fav){m.missing={k:a.k,score:a.score,at:n};thought(p,n,'Where did my '+stock[a.k][0].toLowerCase()+' go?','leaf')}
 }else{
 a.i=j;if(p.meals)p.meals=p.meals.map(v=>v===i?j:v);if(fav)thought(p,n,'Found my favourite at '+tileName(t,j)+'!','heart',HR)
 }
}
function recognise(t,i,n){
 let p=t.pet,m=p?.mind,q=m?.missing;
 if(!q||q.k!==t.cells[i].o)return;
 if(n-q.at<=3*DAY){
 m.places.unshift({k:q.k,i,score:q.score,at:n});m.places=m.places.slice(0,8);
 thought(p,n,'My '+stock[q.k][0].toLowerCase()+' is back!','heart',HR)
 }
 delete m.missing
}
function currentWish(t,p,n){
 let m=p.mind;
 if(sleepAt(p,n))return sleepsBelow(t,n)?'I am tucked up in my burrow.':'I am curled up at '+tileName(t,p.nest)+'.';
 if(p.food<30)return 'I could eat some '+favouriteFood(p).toLowerCase()+'.';
 if(p.drink<30)return 'I need fresh water to drink.';
 if(m.missing&&n-m.missing.at<=3*DAY)return 'I miss my '+stock[m.missing.k][0].toLowerCase()+'. Can we put it back?';
 if(t.soiling>=50)return 'The air feels stale in here.';
 if(p.fun<25)return 'Will you play '+profileOf(p.kind).game+' with me?';
 if(p.food<55&&typeTile(t,preferences(p).food)>=0)return 'I could go for '+favouriteFood(p).toLowerCase()+' now.';
 if(usualHour(p)===new Date(n).getHours())return 'Is it our usual mealtime yet?';
 if(m.lastHello&&n-m.lastHello<60000)return temperaments[p.trait][4];
 if(m.welcome&&n-m.welcome<120000)return 'I recognised you coming back!';
 return temperaments[p.trait][m.trust>=50?3:2]
}
let greeting=null;
function greet(t){
 let p=t.pet,n=now();if(!p||sleepAt(p,n))return notify('Let your friend sleep');
 let m=innerLife(p);if(m.lastHello&&n-m.lastHello<300000)return notify('A little rest first');
 let a=motion(t,false);m.lastHello=n;m.trust=min(100,m.trust+5);p.fun=min(100,p.fun+5);
 thought(p,n,temperaments[p.trait][4],'heart');
 if(m.trust>=50)memory(t,11,n,'I know your little greeting now. I look forward to spending that time together.',p.nest);
 dismiss();tool='';reaction=finger=investigation=null;actionUntil=0;
 greeting={p,x:a.x,y:a.y,at:T};fx('pet');save()
}
function returnGreeting(t,n,elapsed){
 let p=t.pet;if(elapsed<HR||!p?.name||p.mind.trust<50||sleepAt(p,n))return;
 p.mind.welcome=n;thought(p,n,'You came back! I recognised your steps.','heart',HR);return true
}
function greetingMotion(t,m){
 let p=t.pet,a=greeting;
 if(!a||p!==a.p||m.sleep||m.responding||tool||game||panel||T-a.at>=6)return m;
 let f=T-a.at,q=min(1,f/1.5),r=min(1,6-f),k=p.trait,w=sin(f*3),dest=attached(p)?.i??p.nest;
 let [x,y]=residentPoint(t,dest);
 if(k==='Curious'){x=X+sin(f*2)*36;y=Y-10+cos(f*2)*12}
 if(k==='Timid'){let b=p.mind.trust>=50?.86:.28;x+=(X-x)*b;y+=(Y+36-y)*b}
 if(k==='Playful'){x=X+w*22;y=Y+15-abs(w)*22}
 if(k==='Adventurous'){x=X+cos(f*1.8)*54;y=Y+sin(f*1.8)*34}
 m.x=round(m.x*(1-r)+(a.x+(x-a.x)*q)*r);m.y=round(m.y*(1-r)+(a.y+(y-a.y)*q)*r);
 m.action=-1;m.lift=0;m.greeting=k;return m
}
function mindTab(t,p,y){
 let m=innerLife(p),n=now(),a=attached(p),hr=usualHour(p);
 barLine('Trust',m.trust,X-79,y+120,'t');
 frame(X-84,y+135,168,39,'w','d','h');textBlock(currentWish(t,p,n),X,y+142,155,'b','center',10);
 txt('Favourite',X-80,y+181,'c','left');
 txt(a?tileName(t,a.i):'Still exploring',X+79,y+181,a?'j':'b','right');
 if(a){rect(X+79-tw(tileName(t,a.i)),y+190,tw(tileName(t,a.i)),1,'j');
 hit('Locate favourite',X-81,y+176,162,17,()=>markPlace(p,a.i))}
 txt('Meal hour',X-80,y+198,'c','left');let meal=hr<0?'How to teach':two(hr)+':00';
 txt(meal,X+79,y+198,'j','right');rect(X+79-tw(meal),y+207,tw(meal),1,'j');
 hit('About memories',X-81,y+194,162,18,()=>show('memories'));
 let rest=m.lastHello?m.lastHello+300000-n:0,asleep=sleepAt(p,n);
 btn(asleep?'Asleep':rest>0?'Rest '+shortWait(rest):temperaments[p.trait][1],X-84,y+214,90,26,()=>greet(t),asleep||rest>0?'off':'green');
 btn('',X+9,y+214,25,26,()=>show('wished'),'gold','heart');hits.at(-1).label='Wishes that came true';btn('Routine',X+37,y+214,47,26,()=>openClock(),'gold')
}
function markPlace(p,i){
 marker={p,index:i,key:'Favourite',start:T};tool='';dismiss()
}
function validMind(s){
 // Save validation runs before the game modules are initialised.
 const num=x=>Number.isSafeInteger(x)&&x>=0,idx=x=>num(x)&&x<120,stamp=a=>materials.includes(a.k)&&num(a.score)&&a.score<=30&&num(a.at);
 return s.tanks.every(t=>{
 let p=t.pet,m=p?.mind;
 if(t.cells.some(a=>a.boostUntil!=null&&!num(a.boostUntil)))return false;
 if(m==null)return true;
 return num(m.trust)&&m.trust<=100&&[m.lastCare,m.lastHello,m.welcome??0,m.tended??0].every(num)&&
 Array.isArray(m.hours)&&m.hours.length<=14&&m.hours.every(a=>a&&typeof a.day==='string'&&a.day.length<40&&num(a.hr)&&a.hr<24)&&
 Array.isArray(m.places)&&m.places.length<=8&&new Set(m.places.map(a=>a?.i)).size===m.places.length&&m.places.every(a=>a&&idx(a.i)&&stamp(a)&&t.cells[a.i]?.o===a.k)&&
 (!m.missing||stamp(m.missing))&&(!m.effect||idx(m.effect.i)&&num(m.effect.at)&&typeof m.effect.text==='string'&&m.effect.text.length<120)
 })
}

function memoryGuide(){
 let y=modalBox(320,'Making memories');
 let rows=[
 ['Trust','Care and greetings earn trust every five minutes. At 50%, an awake friend knows you after an hour away.'],
 ['Favourite places','After three visits for meals, rest or habitat tasks, a spot can become a favourite. Try moving the item!'],
 ['Meal hour','Feed your friend in the same hour on three different days. They learn from the last 14 meal times.']
 ];
 rows.forEach(([title,s],i)=>{
 let v=y+i*76;frame(X-83,v,166,72,'w','d','h');
 txt(title,X,v+7,'j');textBlock(s,X,v+20,151,'b','center',9)
 });
 btn('Back to Mind',X-83,y+235,166,28,()=>{show('pet');profileTab=3})
}
// A resident can help with one small local process each waking hour.
const work={
 Woodlouse:['Turning leaves','Damp leaf litter','Softens litter and feeds a nearby plant.','leaf'],
 Snail:['Tending moss','Watered moss','Spreads moss to a nearby rock or helps the moss regrow.','drop'],
 Cricket:['Scattering seed','Grass beside twigs','Scatters seeds on bare soil and helps grass regrow.','grass'],
 Ladybird:['Patrolling buds','A flower or star lily','Protects blooms and restores plant health.','flower'],
 Frog:['Hunting gnats','A clean, filled pond','Catches gnats and splashes the bank to help plants.','bug'],
 'Sand lizard':['Digging for bugs','A rock and 28°C','Uncovers insects by rocks and leaves tracks in sand.','sun'],
 Butterfly:['Pollinating','A flower and 4 light','Carries pollen so blooms and a nearby plant grow faster.','flower'],
 Hedgehog:['Rooting about','Leaves beside a log','Clears pests from the leaves and freshens the tank.','leaf'],
 Newt:['Clearing the pond','A clean, filled pond','Eats wrigglers, freshens the tank and helps plants on the bank.','drop'],
 Firefly:['Lighting the marsh','Damp reeds','Its glow helps the reeds and two nearby plants grow.','glow'],
 'Field mouse':['Burying seeds','A seed pile beside grass','Plants seeds in bare soil and helps the grass grow.','seeds'],
 Toad:['Slug patrol','A log and clean water','Eats slugs, freshens the tank and protects a nearby plant.','bug'],
 Spider:['Mending webs','A branch beside twigs','Catches pests, freshens the tank and protects a plant.','web'],
 Gecko:['Moth patrol','A branch and 28°C','Eats moths and protects two nearby plants.','moth'],
 'Hermit crab':['Beachcombing','A shell on or beside sand','Sifts the sand for scraps and freshens the tank.','shell'],
 Scorpion:['Night watch','A rock and 24°C','Catches pests under the rocks and freshens the tank.','moon'],
 Axolotl:['Lake keeping','A large, clean pond','Eats wrigglers, freshens the tank and helps plants on the bank.','drop'],
 Earthworm:['Turning soil','Damp leaves or moss','Feeds two plants, and makes a scrap for compost every few hours.','leaf'],
 'Moss sprite':['Growing moss','A patch of moss','Freshens the tank and helps the moss and three nearby plants.','note'],
 'Ember drake':['Heating stones','A hot stone and 36°C','Burns away dirt and helps a nearby plant.','flame'],
 Stickleback:['Weed picking','Pondweed on the bed','Keeps the water clearer and helps a nearby plant.','leaf'],
 Minnow:['Fly catching','Any plant in the water','Keeps the water clearer and helps two nearby plants.','drop'],
 Bullhead:['Stone keeping','Den stones on gravel','Eats scraps between the stones and keeps the water clearer.','riverstones'],
 Perch:['Patrolling','Driftwood on the bed','Chases pests off the wood and helps a nearby plant.','driftwood'],
 'Crucian carp':['Weed grazing','A floating plant','Nibbles back the weed, so the water stays clearer.','duckweed'],
 'Arctic char':['Sweeping stones','Cobbles on the bed','Sweeps the cobbles clean with its tail.','cobbles'],
 Eel:['Night cleaning','Den stones beside sand','Eats scraps on the bed by night and keeps the water clearer.','riverstones'],
 'Shore crab':['Beachcombing','Wrack beside sand','Eats scraps under the seaweed and keeps the water clearer.','wrack'],
 'Beadlet anemone':['Catching crumbs','Mussels beside a rock','Catches crumbs that drift by and keeps the water clearer.','mussels'],
 Shanny:['Barnacle picking','Barnacles beside a shelf','Nibbles the rocks clean and keeps the water clearer.','barnacles'],
 Starfish:['Mussel hunting','Mussels beside sand','Clears up old shells and keeps the water clearer.','mussels'],
 Lumpsucker:['Crumb catching','Kelp beside a rock','Snaps up crumbs from its rock and keeps the water clearer.','kelp'],
 Seahorse:['Shrimp sipping','Rope beside seaweed','Sips up drifting crumbs and keeps the water clearer.','rope'],
 'Stag beetle':['Clearing old wood','A rotting log on soil','Helps old wood turn to rich earth, which feeds a nearby plant.','rotlog'],
 'Hazel dormouse':['Carrying pollen','Hazel beside honeysuckle','Carries pollen, so the hazel and two nearby plants grow faster.','honeysuckle'],
 'Slow worm':['Turning the compost','A compost heap on soil','Mixes the heap, which clears crumbs and feeds a nearby plant.','compostheap'],
 'Leopard slug':['Clearing old leaves','Shelf fungi by a rotting log','Eats what has rotted, so the fungi and a nearby plant grow faster.','shelffungi'],
 'Dart frog':['Tending its pools','Moss beside a bromeliad','Visits each little pool, so the bromeliads and a nearby plant grow.','bromeliad'],
 'Leaf insect':['Trimming leaves','A guava beside a liana','Trims old leaves, so its guava and a nearby plant grow faster.','guava'],
 Chameleon:['Patrolling the vines','A liana in good light','Eats the pests, so its lianas and two nearby plants grow faster.','liana'],
 'Giant millipede':['Making earth','A rotting log beside leaves','Turns old leaves into rich earth, which feeds two nearby plants.','leaves'],
 'Bearded dragon':['Guarding the plants','A rock beside a desert plant','Snaps up hungry insects, so two nearby plants grow faster.','rock'],
 Jerboa:['Loosening the sand','A saltbush on sand','Digs the sand loose, so the saltbush and a nearby plant grow.','saltbush'],
 'Desert beetle':['Sweeping up','A stone ledge on sand','Eats crumbs and old leaves, which keeps the tank clean.','sandledge'],
 Tortoise:['Spreading seeds','A marigold beside a saltbush','Carries seeds from place to place, so its plants grow faster.','marigold']
};
function projectTile(t,i,n,c){
 let a=t.cells[i];
 switch(t.pet?.kind){
 case 'Woodlouse':return a.o==='leaves'&&irrigated(t,i,n)&&!hasJob(t,'Mould',i);
 case 'Snail':return a.o==='moss'&&irrigated(t,i,n);
 case 'Cricket':return a.o==='grass'&&neighbors(i,t).some(j=>t.cells[j].o==='twigs');
 case 'Ladybird':return ['flower','lily'].includes(a.o)&&a.w!==2;
 case 'Frog':return a.o==='pond'&&a.w===6&&waterSource(t,i);
 case 'Sand lizard':return a.o==='rock'&&c.deg>=28;
 case 'Butterfly':return ['flower','lily'].includes(a.o)&&a.w!==2&&c.light>=4;
 case 'Hedgehog':return a.o==='leaves'&&!hasJob(t,'Mould',i)&&neighbors(i,t).some(j=>t.cells[j].o==='log');
 case 'Newt':return a.o==='pond'&&a.w===6&&waterSource(t,i);
 case 'Firefly':return a.o==='reeds'&&a.w!==2&&irrigated(t,i,n)&&!hasJob(t,'Mould',i);
 case 'Field mouse':return a.o==='seeds'&&neighbors(i,t).some(j=>t.cells[j].o==='grass');
 case 'Toad':return a.o==='log'&&t.cells.some((_,j)=>waterSource(t,j));
 case 'Spider':return a.o==='branch'&&neighbors(i,t).some(j=>t.cells[j].o==='twigs');
 case 'Gecko':return a.o==='branch'&&c.deg>=28;
 case 'Hermit crab':return a.o==='shell'&&(a.g==='sand'||neighbors(i,t).some(j=>t.cells[j].g==='sand'));
 case 'Axolotl':return a.o==='pond'&&a.w===6&&waterSource(t,i)&&inLake(t,i);
 case 'Earthworm':return ['leaves','moss'].includes(a.o)&&irrigated(t,i,n)&&!hasJob(t,'Mould',i);
 case 'Moss sprite':return a.o==='moss';
 case 'Ember drake':return ['rock','slab'].includes(a.o)&&c.deg>=36;
 case 'Scorpion':return a.o==='rock'&&c.deg>=24;
 case 'Stag beetle':return a.o==='rotlog'&&loamy(a);
 case 'Hazel dormouse':return a.o==='hazel'&&neighbors(i,t).some(j=>t.cells[j].o==='honeysuckle');
 case 'Slow worm':return a.o==='compostheap'&&loamy(a);
 case 'Leopard slug':return a.o==='shelffungi'&&neighbors(i,t).some(j=>t.cells[j].o==='rotlog');
 case 'Dart frog':return a.o==='bromeliad'&&neighbors(i,t).some(j=>t.cells[j].o==='moss');
 case 'Leaf insect':return a.o==='guava'&&neighbors(i,t).some(j=>t.cells[j].o==='liana');
 case 'Chameleon':return a.o==='liana'&&c.light>=4;
 case 'Giant millipede':return a.o==='rotlog'&&neighbors(i,t).some(j=>t.cells[j].o==='leaves');
 case 'Bearded dragon':return a.o==='rock'&&neighbors(i,t).some(j=>dryPlants.includes(t.cells[j].o));
 case 'Jerboa':return a.o==='saltbush'&&a.g==='sand';
 case 'Desert beetle':return a.o==='sandledge'&&a.g==='sand';
 case 'Tortoise':return a.o==='marigold'&&neighbors(i,t).some(j=>t.cells[j].o==='saltbush');
 case 'Stickleback':return a.o==='pondweed';
 case 'Minnow':return weedBed.includes(a.o)||afloat.includes(a.o);
 case 'Shore crab':return a.o==='wrack'&&(a.g==='sand'||neighbors(i,t).some(j=>t.cells[j].g==='sand'));
 case 'Beadlet anemone':return a.o==='mussels'&&neighbors(i,t).some(j=>t.cells[j].o==='rock');
 case 'Shanny':return a.o==='barnacles'&&neighbors(i,t).some(j=>t.cells[j].o==='seashelf');
 case 'Starfish':return a.o==='mussels'&&(a.g==='sand'||neighbors(i,t).some(j=>t.cells[j].g==='sand'));
 case 'Lumpsucker':return a.o==='kelp'&&neighbors(i,t).some(j=>t.cells[j].o==='rock');
 case 'Seahorse':return a.o==='rope'&&neighbors(i,t).some(j=>seaPlants.includes(t.cells[j].o));
 case 'Bullhead':case 'Eel':{let g=t.pet.kind==='Eel'?'sand':'gravel';return a.o==='riverstones'&&(a.g===g||neighbors(i,t).some(j=>t.cells[j].g===g))}
 case 'Perch':return a.o==='driftwood';
 case 'Crucian carp':return afloat.includes(a.o);
 case 'Arctic char':return a.o==='cobbles'
 }
}
function nextWork(p,n){
 let d=new Date(max(n+1,p.born+HR));
 if(d.getMinutes()||d.getSeconds()||d.getMilliseconds())d.setMinutes(60,0,0);
 for(let j=0;j<24;j++){
 let at=+d+j*HR;
 if(!sleepAt(p,at-1))return at
 }
 return +d
}
function plannedSite(t,n){
 return workSite(t,n,floor(nextWork(t.pet,n)/HR))
}
function workSite(t,n,turn=0){
 let c=stats(t),options=[];
 t.cells.forEach((a,i)=>{if(a.o&&projectTile(t,i,n,c))options.push(i)});
 return options.length?options[(turn+t.pet.seed)%options.length]:-1
}
function nearbyTiles(t,i){
 let base=footprint(t.cells[i].o,i);
 return [...new Set(base.flatMap(j=>neighbors(j,t)))].filter(j=>!base.includes(j)&&t.cells[j].ref==null)
}
function tend(t,p,end){
 let d=new Date(end);
 if(!p.name||d.getMinutes()||d.getSeconds()||d.getMilliseconds()||end-p.born<HR||sleepAt(p,end-1))return;
 let m=innerLife(p);
 if(m.tended&&end<=m.tended)return;
 m.tended=end;
 let i=workSite(t,end,floor(end/HR));
 if(i<0||p.health<35||p.food<10||p.drink<10)return;
 let a=t.cells[i],ring=nearbyTiles(t,i),others=ring.map(j=>t.cells[j]);
 let plant=others.find(b=>leafy(b)&&b.w!==2),text='';
 function enrich(b){
 b.boostUntil=end+HR;b.vigour=min(100,(b.vigour??90)+6)
 }
 switch(p.kind){
 case 'Woodlouse':
 a.rot=max(0,(a.rot||0)-.6);enrich(a);if(plant)enrich(plant);
 text=plant?'I turned the leaves and fed a plant.':'I softened the damp leaves.';break;
 case 'Snail':{
 let rock=others.find(b=>b.o==='rock');enrich(a);
 if(rock)rock.mossAge=min(72,(rock.mossAge||0)+3);
 text=rock?'I carried moss onto a rock.':'I helped the moss grow back.';break
 }
 case 'Cricket':{
 let earth=others.find(b=>loamy(b)&&!b.o);enrich(a);
 if(earth)earth.sprout=min(4,(earth.sprout||0)+1);
 text=earth?'I shook seeds onto the soil.':'My grass is sprouting fresh tips.';break
 }
 case 'Ladybird':
 enrich(a);if(plant)enrich(plant);a.bud=min(96,(a.bud||0)+2);
 text=plant?'I protected two plants from aphids.':'I kept aphids away from the buds.';break;
 case 'Frog':
 t.soiling=max(0,(t.soiling||0)-1.5);
 if(plant)enrich(plant);
 text=plant?'I splashed the roots by the pond.':'I caught gnats over my pond.';break;
 case 'Sand lizard':{
 let patch=others.find(b=>b.g==='sand');
 if(patch)patch.trail=min(12,(patch.trail||0)+2);
 a.boostUntil=end+HR;
 text=patch?'I left tracks while digging for bugs.':'I found insects by the warm rock.';break
 }
 case 'Butterfly':
 enrich(a);if(plant)enrich(plant);a.bud=min(96,(a.bud||0)+3);
 text=plant?'I carried pollen between two plants.':'I dusted the flower with pollen.';break;
 case 'Hedgehog':
 t.soiling=max(0,(t.soiling||0)-1.5);a.rot=max(0,(a.rot||0)-.4);enrich(a);if(plant)enrich(plant);
 text=plant?'I cleared pests from a nearby plant.':'I turned the leaves over for beetles.';break;
 case 'Newt':case 'Axolotl':
 t.soiling=max(0,(t.soiling||0)-1.5);a.boostUntil=end+HR;if(plant)enrich(plant);
 text=plant?'I cleared the pond and splashed a plant.':'I ate the wrigglers in my pond.';break;
 case 'Firefly':{
 let near=others.filter(b=>leafy(b)&&b.w!==2).slice(0,2);enrich(a);near.forEach(enrich);
 text=near.length?'My glow woke the plants around the reeds.':'I lit up the reeds.';break
 }
 case 'Field mouse':{
 let earth=others.find(b=>loamy(b)&&!b.o),tuft=others.find(b=>b.o==='grass');a.boostUntil=end+HR;
 if(earth)earth.sprout=min(4,(earth.sprout||0)+1);if(tuft)enrich(tuft);
 text=earth?'I buried some seeds in the soil.':'I shook fresh seeds from the grass.';break
 }
 case 'Toad':
 t.soiling=max(0,(t.soiling||0)-1.5);a.boostUntil=end+HR;if(plant)enrich(plant);
 text=plant?'I ate the slugs around a plant.':'I ate the slugs under my log.';break;
 case 'Spider':
 t.soiling=max(0,(t.soiling||0)-1.5);a.boostUntil=end+HR;if(plant)enrich(plant);
 text=plant?'My web kept pests off a plant.':'I mended the web on my branch.';break;
 case 'Gecko':{
 let near=others.filter(b=>leafy(b)&&b.w!==2).slice(0,2);a.boostUntil=end+HR;near.forEach(enrich);
 text=near.length?'I chased moths away from the plants.':'I snapped up moths by my branch.';break
 }
 case 'Earthworm':{
 let near=others.filter(b=>leafy(b)&&b.w!==2).slice(0,2);enrich(a);near.forEach(enrich);if(floor(end/HR)%4===0){t.scraps=(t.scraps||0)+1;compost(t,end)}
 text=near.length?'I turned the soil around some roots.':'I pulled a leaf down into my burrow.';break
 }
 case 'Moss sprite':{
 let near=others.filter(b=>leafy(b)&&b.w!==2).slice(0,3);t.soiling=max(0,(t.soiling||0)-1.5);enrich(a);near.forEach(enrich);
 text=near.length?'I sang to the plants around my moss.':'I combed my moss until it shone.';break
 }
 case 'Stag beetle':
 t.soiling=max(0,(t.soiling||0)-1.5);a.boostUntil=end+HR;if(plant)enrich(plant);
 text=plant?'I left rich earth around a plant.':'I cleared the crumbs from my log.';break;
 case 'Slow worm':
 t.soiling=max(0,(t.soiling||0)-1.5);a.boostUntil=end+HR;if(plant)enrich(plant);
 text=plant?'I mixed the compost and fed a plant.':'I turned the compost over.';break;
 case 'Leopard slug':
 t.soiling=max(0,(t.soiling||0)-2);enrich(a);if(plant)enrich(plant);
 text=plant?'I ate old leaves and fed a plant.':'I ate the old leaves around my fungi.';break;
 case 'Dart frog':case 'Leaf insect':
 enrich(a);if(plant)enrich(plant);
 text=p.kind==='Dart frog'?plant?'I hopped from pool to pool, past a plant.':'I looked into every one of my pools.':plant?'I trimmed my guava and a plant beside it.':'I trimmed the old leaves off my guava.';break;
 case 'Jerboa':case 'Tortoise':
 enrich(a);if(plant)enrich(plant);
 text=p.kind==='Jerboa'?plant?'I dug the sand loose around two plants.':'I dug the sand loose under my saltbush.':plant?'I dropped some seeds beside a plant.':'I dropped some seeds by my marigold.';break;
 case 'Desert beetle':
 t.soiling=max(0,(t.soiling||0)-2);a.boostUntil=end+HR;
 text='I ate the crumbs under my ledge.';break;
 case 'Bearded dragon':{
 let near=others.filter(b=>leafy(b)&&b.w!==2).slice(0,2);enrich(a);near.forEach(enrich);
 text=near.length?'I caught the insects on my plants.':'I kept watch from my rock.';break
 }
 case 'Chameleon':case 'Giant millipede':{
 let near=others.filter(b=>leafy(b)&&b.w!==2).slice(0,2);if(p.kind==='Giant millipede')t.soiling=max(0,(t.soiling||0)-2);enrich(a);near.forEach(enrich);
 text=p.kind==='Chameleon'?near.length?'I caught the flies around my plants.':'I walked all the way along my liana.':near.length?'I made rich earth for the plants.':'I turned old leaves into earth.';break
 }
 case 'Hazel dormouse':{
 let near=others.filter(b=>leafy(b)&&b.w!==2).slice(0,2);enrich(a);near.forEach(enrich);
 text=near.length?'I carried pollen from flower to flower.':'I tidied the twigs in my hazel.';break
 }
 case 'Ember drake':
 t.soiling=max(0,(t.soiling||0)-3);a.boostUntil=end+HR;if(plant)enrich(plant);
 text=plant?'I warmed the roots of a plant.':'I burned the dust off my stones.';break;
 case 'Stickleback':case 'Minnow':{
 let near=others.filter(b=>leafy(b)).slice(0,p.kind==='Minnow'?2:1);t.soiling=max(0,(t.soiling||0)-1);enrich(a);near.forEach(enrich);
 text=p.kind==='Minnow'?'I snapped up flies by the leaves.':'I picked the weed clean, leaf by leaf.';break
 }
 case 'Bullhead':case 'Perch':case 'Arctic char':case 'Eel':case 'Shore crab':case 'Beadlet anemone':case 'Shanny':case 'Starfish':case 'Lumpsucker':case 'Seahorse':
 t.soiling=max(0,(t.soiling||0)-1);a.boostUntil=end+HR;if(plant)enrich(plant);text={Bullhead:'I ate the scraps under my stones.',Perch:'I chased the pests off my driftwood.','Arctic char':'I swept my stones clean with my tail.',Eel:'I ate the scraps along the river bed.','Shore crab':'I tidied up under the seaweed.','Beadlet anemone':'I caught every crumb that drifted by.',Shanny:'I picked the rocks clean.',Starfish:'I tidied up the old shells.',Lumpsucker:'I caught the crumbs from my rock.',Seahorse:'I sipped up every crumb.'}[p.kind];break;
 case 'Crucian carp':
 t.soiling=max(0,(t.soiling||0)-1.5);enrich(a);text='I nibbled the floating leaves into shape.';break;
 case 'Hermit crab':case 'Scorpion':{
 let patch=[a,...others].find(b=>b.g==='sand'),crab=p.kind==='Hermit crab';t.soiling=max(0,(t.soiling||0)-1.5);a.boostUntil=end+HR;if(patch)patch.trail=min(12,(patch.trail||0)+2);if(plant)enrich(plant);
 text=crab?patch?'I sifted the sand and left tiny tracks.':'I tidied up around my shell.':patch?'I left tracks on my night patrol.':'I caught the pests under my rock.';break
 }
 }
 m.effect={i,at:end,text};placeMemory(t,p,i,end,'helping in the tank');
 thought(p,end,text,'leaf',3*HR);countEvent(t,'tended')
}
function roleMotion(t,m){
 let p=t.pet,n=now();
 if(greeting?.p===p&&T-greeting.at<6)return greetingMotion(t,m);
 if(m.sleep||m.joy!=null||m.inspect||m.following||m.responding||game&&game.mode!=='photo'||tool||p.food<35||p.drink<25)return m;
 let f=(T+p.seed%23)%28;if(!t.water&&f>=19.5&&f<19.5+TOYTURN)return landPlay(t,m,f-19.5)||m;if(game)return m;
 if(f>=10&&f<19)return localVisit(t,m,f-10);
 if(f>=7)return m;
 let slot=daySlot(p,n),a=attached(p),i=slot===1?plannedSite(t,n):slot===2?(a?.i??p.nest):slot===0?favourite(p):-1;
 if(!isTile(i))return m;
 let [x,y]=residentPoint(t,i),r=min(1,f/1.6,(7-f)/1.6);
 if(slot===1){
 x+=sin(f*2)*6;y+=cos(f*3)*3;
 if(p.kind==='Cricket'||p.kind==='Frog')y-=abs(sin(f*4))*6
 }
 m.x=round(m.x*(1-r)+x*r);m.y=round(m.y*(1-r)+y*r);
 m.lift*=1-r;m.action=-1;m.role=slot;return m
}
function roleArt(t,m,x,z){
 if(m.greeting){spr(m.greeting==='Curious'?'leaf':'heart',x,z-18+sin(T*3)*2);return}
 if(m.role!==1)return;
 let p=t.pet;for(let j=0;j<3;j++){
 let v=(T*1.3+j/3)%1,u=x+(j-1)*13+sin(T*3+j)*4;
 if(isFish(p.kind))bubble(u,z-6-v*12,1+j%2);
 else if(['Frog','Newt','Axolotl'].includes(p.kind))oval(x,z+7,4+floor(v*12),2,'#91fcff50');
 else if(p.kind==='Snail')rect(u,z+9+v*3,3,2,'u');
 else rect(u,z+6-v*11,2,2,p.kind==='Sand lizard'?'f':'y')
 }
 spr(work[p.kind][3],x+11,z-14+sin(T*4)*2)
}
function effectArt(t){
 for(let [i,a] of t.cells.entries())if(a.o&&a.boostUntil>now()){
 let [x,y]=tilePoint(i),v=y-8-(T*6+i)%9;
 alpha(.75,()=>{rect(x-7,v,5,1,'y');rect(x-5,v-2,1,5,'y')})
 }
}

// Use wall time consistently, including across midnight and daylight-saving changes.
function two(n){return String(n).padStart(2,'0')}
function clockText(n=now()){let d=new Date(n);return two(d.getHours())+':'+two(d.getMinutes())}
function shortWait(ms){
 let s=Math.ceil(max(0,ms)/1000);return s>=3600?floor(s/3600)+'h '+floor(s%3600/60)+'m':floor(s/60)+'m '+two(s%60)+'s'
}
function daySlot(p,n){
 let span=(new Date(n).getHours()+24-(profileOf(p.kind).nocturnal?21:9))%24;
 return span<3?0:span<9?1:span<12?2:sleepAt(p,n)?3:4
}
function periods(p){return ['Exploring',work[p.kind][0],'Winding down','Sleeping','Settling in']}
function nextSwitch(p,n){
 let next=new Date(n);next.setMinutes(0,0,0);
 let slot=daySlot(p,n);
 for(let h=1;h<=26;h++){
 let time=+next+h*HR;
 if(daySlot(p,time)!==slot)return slot===4?min(p.born+HR/4,time):time
 }
 return n+HR
}
function clockFace(x,y,n){
 let k=clockPhase(n);
 if(k==='Night'){oval(x,y,5,5,'h');oval(x+2,y-2,4,4,'n');dot(x+4,y,'w')}
 else if(k==='Day')spr('sun',x,y);
 else{oval(x,y,5,4,k==='Dawn'?'y':'o');rect(x-6,y+1,13,4,'n');rect(x-7,y+1,15,1,'g');rect(x-3,y+3,8,1,'i')}
}
function timeStrip(t,quiet=false){
 let n=now(),p=t?.pet,phase=clockPhase(n),slot=p?daySlot(p,n):-1;
 let what=p?periods(p)[slot]:'Local time';
 if(slot===1){
 if(min(p.food,p.drink)<10||p.health<35)what='Needs care';
 else if(workSite(t,n)<0)what='Exploring'
 }
 let y=quiet?3:floor((tankPanel().y+9)/2);
 let w=164;
 frame(X-floor(w/2),y,w,17,'n','a','t');
 clockFace(X-floor(w/2)+11,y+9,n);
 txt(clockText(n),X-floor(w/2)+22,y+5,'w','left');
 txt(phase,X-floor(w/2)+55,y+5,'h','left');
 txt(what,X+floor(w/2)-7,y+5,slot===3?'x':'y','right');
 if(!quiet)hit('Daily routine',X-82,y-1,164,18,openClock)
}
function openClock(){show('clock')}
function compactClock(){
 let n=now();
 frame(X-46,8,39,22,'n','a','t');txt(clockText(n),X-26,15,'w');
 hit('Daily routine',X-46,8,39,22,openClock)
}
function routineView(t){
 let p=t?.pet,n=now(),y=modalBox(340,'Daily routine');
 frame(X-85,y,170,45,'n','a','t');clockFace(X-68,y+16,n);
 txt(clockText(n),X-19,y+9,'w','center',2);txt(clockPhase(n),X+49,y+13,'h');
 txt('Local time on your device',X,y+30,'x');
 if(!p){
 textBlock('Most critters wake at 09:00 and rest at 21:00. Snails keep the opposite hours.',X,y+71,145);
 textBlock('When a resident arrives, its daily routine and habitat activity will appear here.',X,y+128,145);
 btn('Done',X-82,y+251,164,29,dismiss);return
 }
 let next=nextSwitch(p,n),slot=daySlot(p,n),names=periods(p),start=profileOf(p.kind).nocturnal?21:9;
 txt((p.name||p.kind)+'  /  '+names[slot],X,y+54,'j');
 txt('Next  '+names[daySlot(p,next)]+'  '+shortWait(next-n),X,y+69,'c');
 for(let i=0;i<4;i++){
 let v=y+86+i*24,ink=i===slot?'w':'b';
 frame(X-84,v,168,22,i===slot?'j':'w',i===slot?'n':'d',i===slot?'m':'h');
 let h=j=>two((start+[0,3,9,12,24][j])%24)+':00';
 txt(h(i)+' - '+h(i+1),X-77,v+7,ink,'left');txt(names[i],X+77,v+7,ink,'right')
 }
 let site=workSite(t,n),spec=work[p.kind];
 textBlock(slot===4?'New arrivals stay awake for their first 15 minutes.':site<0?'Needs '+spec[1].toLowerCase()+' to help in this habitat.':spec[2],X,y+191,157,'b','center',10);
 btn('Habitat activity',X-84,y+228,168,25,()=>show('impact'),'green','leaf');
 btn('Profile',X-84,y+259,82,25,()=>{scene='home';tool='';show('pet')},'gold');btn('Done',X+2,y+259,82,25,dismiss,'gold')
}
function impactView(t){
 let p=t?.pet;if(!p)return dismiss();
 let y=modalBox(336,'Habitat activity'),n=now(),[label,need,desc,icon]=work[p.kind],a=p.mind.effect,i=plannedSite(t,n);
 frame(X-84,y,168,46,'w','d','g');petSprite(p,X-57,y+21,2);
 txt(p.name||p.kind,X+20,y+10,'j');txt(label,X+20,y+26,'b');
 txt('Needs  /  '+need,X,y+55,'c');
 textBlock(desc,X,y+72,152,'b','center',10);
 let ready=!p.name?'Choose a name first':i<0?'Missing habitat feature':sleepAt(p,n)?'Resting until wake-up':n-p.born<HR?'Still settling in':min(p.food,p.drink)<10||p.health<35?'Care needed first':'Ready to help';
 txt(ready,X,y+109,i<0?'r':'j');txt(i>=0&&p.name?'Next check at '+clockText(nextWork(p,n)):'Helps hourly while awake',X,y+123,'b');
 frame(X-84,y+141,168,71,'w','d','g');spr(icon,X-71,y+154);
 txt(a?'Last time   '+clockText(a.at):'No activity yet',X+6,y+150,'j');
 textBlock(a?a.text:'Keep this spot ready for the next hourly check.',X,y+168,149,'b','center',10);
 btn(i<0?'View conditions':'Find the spot',X-84,y+222,168,26,()=>{
 scene='home';tool='';if(i<0)show('stats');else markPlace(p,i)
 },'green','leaf');
 btn('Routine',X-84,y+254,82,26,openClock,'gold');btn('Done',X+2,y+254,82,26,dismiss,'gold')
}
