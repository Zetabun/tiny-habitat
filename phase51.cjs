// Run with node phase51.cjs. Use the same simulation and controls shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
 const n=Math.floor(new Date(2026,11,26,12).getTime()/8500)*8500,copy=o=>JSON.parse(JSON.stringify(o));
 let clock=n;Date.now=()=>clock;
 function fresh(kind){
 clock=n;state=blank(n);state.muted=true;panel=tool='';scene='home';absence=game=zoom=null;watching=false;spotID=0;
 startTank();let t=tank();t.step=8;
 if(kind){t.plan={kind};arrive(t,n);Object.assign(t.pet,{name:'Ash',food:40,fun:60,born:n-3*HR});t.step=8}
 return t
 }
 function tap(label){
 draw();let h=hits.find(b=>b.label===label);assert(h,label+' missing in '+hits.map(b=>b.label));
 assert.equal(find(h.x+h.w/2,h.y+h.h/2).label,label);h.fn();draw()
 }
 function layout(){
 draw();for(let h of hits)assert(h.x>=0&&h.y>=0&&h.x+h.w<=W&&h.y+h.h<=H,panel+' '+h.label)
 }
 function setUp(j,k){for(let a of ['base','food','wet'])assert(prepareBed(j,k,a))}
 for(let k=0;k<3;k++){
 fresh();let a=insectary(),b=a.beds[0],q=baitKinds[k],target=sighting(k),other=(k+1)%3;
 assert(!catchYoung(k,target.slot));let c=state.coins;state.coins=0;assert(!buyKit(k));state.coins=c;
 assert(buyKit(k));assert(!buyKit(k));assert.equal(state.coins,c-q.cost);
 assert(!catchYoung(other,sighting(other).slot));
 assert(catchYoung(k,target.slot));assert(!catchYoung(k,target.slot));assert(!sighting(k));
 {let was=[],ot=txt,seen=new Set;txt=(s,...a)=>{was.push(String(s));return ot(s,...a)};let at=clock;for(let i=0;i<60;i++){clock=at+i*900;was=[];openHunt(k);if(sighting(k))continue;draw();assert(!was.some(s=>/\d+s\b|sighting/i.test(s)),'no countdown');let l=was.find(s=>waitLines.includes(s));assert(l&&tw(l)<=170,'a word while waiting');seen.add(l)}assert(seen.size>1);clock=at;txt=ot;dismiss()}
 setUp(1,k);assert(!stockBed(1,k));assert.equal(a.caught[k],1);
 assert(!sighting(k,n+6700-k*2700));clock+=8500;
 assert(!catchYoung(k,target.slot));assert(catchYoung(k,sighting(k).slot));assert.equal(a.caught[k],2);
 assert(!stockBed(0,k));assert(prepareBed(0,k,'base'));assert(!prepareBed(0,other,'food'));
 assert(!stockBed(0,k));assert(prepareBed(0,k,'food'));assert(!stockBed(0,k));assert(prepareBed(0,k,'wet'));
 assert(!stockBed(0,other));assert(stockBed(0,k));assert.equal(a.caught[k],0);assert(!clearBed(0));assert(!stockBed(0,k));
 let limit=q.minutes*60000,start=clock,online=copy(b),offline=copy(b);
 advanceBed(b,start+limit-1);assert(!takeAdult(0,start+limit-1));assert.equal(adultCount(b),0);
 for(let i=1;i<=360;i++)advanceBed(online,start+i*60000);
 advanceBed(offline,start+7*HR);advanceBed(online,start+7*HR);
 assert.deepEqual(offline,online);assert.equal(adultCount(offline),6);
 advanceBed(b,clock=start+limit);assert.equal(adultCount(b),2);
 assert(takeAdult(0));assert.equal(a.jar[k],1);assert.equal(b.ages.length,1);
 advanceBed(b,clock+=limit);assert.equal(b.ages.length,1);a.caught[k]=1;assert(stockBed(0,k));
 assert(!takeAdult(1));assert(takeAdult(0));assert(!takeAdult(0));assert.equal(a.jar[k],2);
 advanceBed(b,clock+=limit);assert(takeAdult(0));assert(clearBed(0));assert.equal(a.beds[0].kind,null);
 assert(prepareBed(0,other,'base'));assert(valid(state))
 }
 console.log('All three tools, sightings, pairs, environments, capacity, exact growth and individual harvest passed');
 let t=fresh(),a=insectary(),b=a.beds[0];
 a.caught=[2,2,0];setUp(0,0);setUp(1,1);assert(stockBed(0,0));assert(stockBed(1,1));
 b.wet=n+HR/2;resumeWorld(clock=n+7*HR);
 assert.equal(b.ages[0],HR/2);assert.equal(adultCount(a.beds[1]),6);
 let rows=absence.pages.flatMap(p=>p.rows.map(r=>r[1]));assert(rows.some(s=>s.includes('Aphids ready')));assert(rows.includes('Bait tank 1 needs water'));
 let before=copy(a);resumeWorld(clock);assert.deepEqual(copy(a),before);
 prepareBed(0,0,'wet');advanceBed(b,clock+=HR/2);assert.equal(adultCount(b),2);
 advanceBed(b,clock+=HR);assert.equal(b.ages.length,3);assert.equal(b.ages[2],0);
 assert(takeAdult(0));assert.equal(b.ages.length,2);assert.equal(a.jar[0],1);assert.equal(a.jar[1],0);
 assert(valid(state));for(let bad of [x=>x.jar[1]=-1,x=>x.caught[2]=.1,x=>x.beds.pop(),x=>x.gear[0]=1,x=>x.beds[0].kind=9,x=>x.beds[0].base=false,x=>x.beds[0].ages[0]=HR*2,x=>x.beds[0].cycle=HR]){
 let s=copy(state);bad(s.insects);assert(!valid(s))
 }
 for(let kind of kinds){
 t=fresh(kind);if(profileOf(kind).nocturnal)clock=n+12*HR;let p=t.pet,gender=p.gender;assert(['Male','Female'].includes(gender));
 p.name='Ivy';personality(p);assert.equal(p.gender,gender);
 let old=copy(state);delete old.tanks[0].pet.gender;delete old.insects;
 assert(valid(old));restoreWorld(old);assert.equal(old.tanks[0].pet.gender,gender);old.tanks[0].pet.gender='invalid';assert(!valid(old));
 let bag=insectary();bag.jar=[2,2,2];let snacks=t.snacks;
 for(let k of [0,1,2]){
 let can=k===1?['Ladybird','Hazel dormouse','Dart frog'].includes(kind):kind==='Chameleon'||kind==='Jerboa'?k===2:kind==='Bearded dragon'?k!==1:['Desert beetle','Tortoise'].includes(kind)?false:['Dart frog','Leaf insect','Giant millipede'].includes(kind)?false:['Perch','Crucian carp'].includes(kind)?true:['Eel','Shore crab','Beadlet anemone','Shanny','Starfish','Lumpsucker'].includes(kind)?k===0:kind==='Seahorse'?false:kind==='Arctic char'?k===2:['Hedgehog','Newt','Hermit crab','Axolotl'].includes(kind)?k===0:['Spider','Gecko','Scorpion','Minnow','Bullhead'].includes(kind)?k===2:kind==='Hazel dormouse'?false:['Stickleback','Frog','Sand lizard','Toad'].includes(kind)||kind==='Slow worm'&&k===0;
 p.food=40;assert.equal(offerBait(t,k),can);assert.equal(p.food,can?100:40);assert.equal(bag.jar[k],can?1:2);
 assert(!offerBait(t,k));if(can)assert(p.events.some(e=>e.s.includes('live '+baitKinds[k].adult.toLowerCase())));
 assert.equal(t.snacks,snacks)
 }
 t=fresh();t.egg={kind,ms:0};t.nursery=true;hatchEgg(t,n);assert(['Male','Female'].includes(t.pet.gender));
 assert(valid(restoreWorld(copy(state))))
 }
 console.log('Moisture pause and catch-up, return messages, invalid saves, gender migration, hatching and all twelve diets passed');
 for(let [width,height] of [[320,568],[375,667],[390,844],[430,932],[844,390],[1200,900]]){
 t=fresh('Frog');innerWidth=width;innerHeight=height;resize();tap('Explore');tap('Wildlife map');tap('Catch bait');layout();tap('Tools');layout();
 tap('Buy Trowel');tap('Catch Worms');tap('Catch Young worm');clock+=8500;tap('Catch Young worm');
 assert(!hits.some(h=>h.label==='Bait tanks'),'Two worms lead straight to a tank');tap('Start a bait tank');assert.equal(panel,'bed');tap('Worms');tap('Add Soil');tap('Add Leaf litter');tap('Water bait tank');tap('Add two youngsters');layout();
 assert.equal(insectary().beds[0].ages.length,2);tap('Top up water');
 tap('Both tanks');tap('View shelf');layout();tap('Bait tank 2');tap('Flies');layout();tap('×');
 clock+=HR;advanceBait(clock);tap('Bait tank 1');layout();tap('Store one Worm');tap('Bait jar');layout();tap('Feed Worms');assert.equal(t.pet.food,100);
 tap('Care');tap('Live bait');layout();assert.equal(insectary().jar[0],0);
 }
 t=fresh('Frog');a=insectary();a.caught=[2,0,1];a.jar[1]=3;buyKit(0);setUp(0,0);stockBed(0,0);save()
}
vm.runInNewContext('let saved=JSON.parse(localStorage.getItem("tinyHabitat.v1"));Date.now=()=>saved.seenAt+3600000;\n'+src+'\nassert(!storageBad);assert.equal(tank().pet.gender,saved.tanks[0].pet.gender);let a=insectary();assert(a.gear[0]);assert.equal(a.jar[1],3);assert.equal(a.caught[2],1);assert.equal(adultCount(a.beds[0]),2);assert(takeAdult(0));save()',{...sandbox});
vm.runInNewContext('let saved=JSON.parse(localStorage.getItem("tinyHabitat.v1"));Date.now=()=>saved.seenAt;\n'+src+'\nassert(!storageBad);assert.equal(adultCount(insectary().beds[0]),1);assert.equal(insectary().jar[0],1)',{...sandbox});
console.log('Six screen sizes, catch to feed via real controls and two cold reloads passed')
