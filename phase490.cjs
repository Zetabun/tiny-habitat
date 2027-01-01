// Run with node phase490.cjs. The River and the Lake, four more fish, eels that live alone and the album's water page, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,Image:class{},requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
 const copy=o=>JSON.parse(JSON.stringify(o)),noon=new Date(2026,11,26,12).getTime();
 let clock=noon,words=[],inside=false;Date.now=()=>clock;
 const open=modalBox,paint=draw,print=txt,dice=Math.random;
 modalBox=(...a)=>{inside=true;return open(...a)};draw=()=>{inside=false;paint();inside=false};
 txt=(s,x,...rest)=>{words.push(String(s));let w=tw(String(s))*(rest[3]||1),l=rest[2]==='left'?x:rest[2]==='right'?x-w:x-w/2;if(inside)assert(l>=X-92&&l+w<=X+92,panel+' text too wide: '+s);return print(s,x,...rest)};
 function fresh(tankToo=true){clock=noon;state=blank(noon);state.muted=true;panel=tool='';scene='home';absence=game=zoom=reaction=null;watching=false;T=5;until=0;spotID=trapID=lureID=eggID=carryID=0;profileTab=0;trapDrop=-99;if(tankToo){startTank();tank().last=noon;state.coins=900;wildStock().trips=1}return tank()}
 function look(){words=[];draw();return words.join(' ')}
 const sees=s=>look().includes(s),has=l=>{draw();return hits.some(h=>h.label===l)};
 function tap(label){draw();let b=hits.find(h=>h.label===label);assert(b,label+' missing in '+panel+': '+hits.map(h=>h.label));b.fn();draw()}
 function layout(){draw();for(let b of hits)assert(b.x>=0&&b.y>=0&&b.x+b.w<=W&&b.y+b.h<=H,[innerWidth,innerHeight,scene,panel,b.label].join(' '))}
 function build(t,k,...at){for(let i of at){if(!left(t,k))assert(buy(t,k),k);assert(place(t,k,i,clock),k+' @ '+i)}}
 function caughtOne(kind,o={}){let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);discoverKind(p,clock);entry(p);return p}
 const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
 const ok=()=>assert(valid(copy(state)),'state is valid');
 function resident(kind,o={}){let t=fresh(),p=caughtOne(kind,{name:'Fern',...o});state.wild.carrier=[];t.pet=p;if(isFish(kind)){t.water=1;if(isSea(kind))t.salt=true}t.step=8;delete p.held;p.feeds=1;p.born=clock-6*DAY;routine(t,p);initLife(p);state.ribbons=[];return t}
 const every=f=>{for(let [w,h] of [[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]]){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const log=kind=>(state.log??={})[kind]??={first:clock-60*DAY,traits:[],seen:[],stages:[],pics:[],relics:[],awards:[]};
 // Lets grown critters go on the given days before noon, through the reserve's own rules for keepsakes.
 function gone(kind,...days){let r=state.reserve??=newReserve(noon-60*DAY);for(let d of days){log(baseOf(kind)).relics.push({name:'Fern',at:clock-d*DAY,gift:'Lily pad',...(breedOf(kind)&&{breed:breedOf(kind)})});r.homes[kind]=(r.homes[kind]||0)+1}}
 const near=(a,b,e=.01)=>assert(Math.abs(a-b)<e,a+' is not '+b);

 const home={Stickleback:t=>{build(t,'sand',40,41,42);build(t,'pondweed',40,45);build(t,'crowfoot',50)},Minnow:t=>{build(t,'gravel',40,41,42,43,44,45);build(t,'crowfoot',40);build(t,'pondweed',46)},Bullhead:t=>{build(t,'gravel',40,41,42,43,44,45);build(t,'riverstones',40,50)},Perch:t=>{build(t,'gravel',40,41,42,43);build(t,'driftwood',43);build(t,'pondweed',41,46);build(t,'crowfoot',50)},'Crucian carp':t=>{build(t,'sand',40,41,42,43,44);build(t,'pondweed',41,46,52);build(t,'duckweed',3)},'Arctic char':t=>{build(t,'gravel',40,41,42,43,44,45);build(t,'cobbles',42,50);build(t,'crowfoot',46);t.cool={lv:3}},Eel:t=>{build(t,'sand',40,41,42,43,44);build(t,'riverstones',42,50);build(t,'driftwood',46)}},fish=keys(home).slice(3);
 function couple(kind,o={}){let t=resident(kind,{gender:'Male',...o}),q=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o,gender:'Female'},clock);t.pet.gender='Male';t.pet.name='Fern';q.name='Reed';q.feeds=1;q.born=clock-6*DAY;t.mate=q;routine(t,q);initLife(q);entry(q);tick(clock);return t}
 const laid=(t)=>{t.brood={ms:0,at:clock,child:{...childOf(t.pet,t.mate),kin:kinFor(t.pet,t.mate,clock)}};state.incubator??=newIncubator(clock);return t.brood};
 const world=n=>{fresh();state.known=kinds.slice(0,n);state.awards=['Settled in'];state.wild=null;let w=wildStock(),o=openAreas();for(let i=1;i<o;i++)w[areas[i].key]=true;w.trips=9;state.coins=900;delete state.menus;mapSide=0;spotID=0;dismiss();return state};
 // ---- The River and the Lake open on their own count, once fish can be kept, and never close again.
 {assert.equal(LANDS,5);assert.equal(sites.length,24);assert.deepEqual(copy(sites.map((_,i)=>i).filter(wetSpot)),[15,16,17,18,19,20]);
 for(let n=1;n<=16;n++){world(n);assert.equal(areaOpen(5),n>=8,'river at '+n);assert.equal(areaOpen(6),n>=11,'lake at '+n);assert.equal(openAreas(),[4,6,9,12].filter(q=>n>=q).length+1);for(let s of [15,16,17])assert.equal(spotShut(s),n<8);for(let s of [18,19,20])assert.equal(spotShut(s),n<11)}
 world(11);wildStock().river=wildStock().lake=true;state.known=kinds.slice(0,7);assert(areaOpen(5)&&areaOpen(6));let old=copy(state);state=restoreWorld(old);assert(areaOpen(5)&&areaOpen(6));ok();
 world(8);let bare=copy(state);assert(!('river' in bare.wild));assert(valid(bare));state=restoreWorld(bare);assert(areaOpen(5)&&!areaOpen(6));
 // Land and water never mix up their traps.
 world(20);let w=wildStock();w.traps=[true,true,true,true];w.bait=[9,9,9];for(let s=0;s<21;s++)for(let j=0;j<4;j++){let who=dwellers(s,j).map(i=>kinds[i]);if(wetSpot(s))assert.equal(who.length>0,j===FISHTRAP);assert(who.every(k=>isFish(k)===(j===FISHTRAP)),s+' '+j)}
 for(let s=15;s<21;s++){w.set=null;assert(!setTrap(s,0,0,clock));assert(!w.set);assert(setTrap(s,FISHTRAP,0,clock));assert.equal(w.set.spot,s);ok()}w.set=null;
 for(let k of fish){let homes=spotsFor(kinds.indexOf(k));assert(homes.length>=1&&homes.every(wetSpot),k)}for(let s=15;s<21;s++)assert(fishPool(s).length>=2);
 console.log('Opening passed')}
 // ---- Every fish of a place really turns up there, and nobody else.
 {world(20);let w=wildStock();w.traps=[true,true,true,true];wildStock().carrier=[];
 for(let s=15;s<21;s++){let got=new Set();for(let i=0;i<220;i++){w.set=null;w.carrier=[];w.bait=[9,9,9];assert(setTrap(s,FISHTRAP,i%3,clock));clock=w.set.due;checkTrap(clock);if(w.set.kind)got.add(w.set.kind);collectTrap()}assert.deepEqual([...got].sort(),fishPool(s).map(i=>kinds[i]).sort(),sites[s][0])}ok();clock=noon;console.log('Catching passed')}
 // ---- The map turns over, explains what is locked, and leads to all six places at every size.
 {world(7);show('wild');assert(has('River and lake'));tap('River and lake');assert.equal(mapSide,1);assert(sees('River opens at 8 species'));every(layout);for(let s=15;s<21;s++){tap('Locked '+sites[s][0]);assert(sees('Locked')&&sees(areas[areaOf(s)].name)&&sees('Find '+areas[areaOf(s)].need));every(layout)}tap('Back to the land');assert.equal(mapSide,0);assert.equal(spotID,0);assert(has('Leaf litter'));
 world(8);assert.equal(areas[newArea()].name,'River');show('wild');assert(sees('The River is open!'));tap('River and lake');assert.equal(spotID,15);
 world(20);wildStock().traps=[true,false,false,true];wildStock().bait=[9,9,9];show('wild');tap('River and lake');let names=hits.filter(h=>sites.slice(15,21).some(a=>a[0]===h.label));assert.equal(names.length,6);for(let a of names)for(let b of names)assert(a===b||a.x+a.w<=b.x||b.x+b.w<=a.x||a.y+a.h<=b.y||b.y+b.h<=a.y,a.label+' '+b.label);
 for(let s=15;s<21;s++){mapSide=0;openMap();if(!mapSide)tap('River and lake');tap(sites[s][0]);assert.equal(spotID,s);every(layout);tap('Cast your rod here');assert.equal(panel,'forest');assert.equal(trapID,FISHTRAP);assert(sees(sites[s][0])&&sees('Fishing rod'));tap('Next Rod');assert.equal(trapID,FISHTRAP);
 for(let p of ['forest','odds','outfit','wild'])for(let z of [0,1]){show(p);T+=z*3;every(layout)}dismiss();assert(wildStock()[areas[areaOf(s)].key],'visited')}
 spotID=20;show('forest');draw();tap('Next Spot');assert.equal(spotID,18);tap('Cast');assert.equal(state.wild.set.spot,18);every(layout);openMap();assert.equal(mapSide,1);every(layout);ok();clock=state.wild.set.due;checkTrap(clock);mapSide=0;show('wild');every(layout);clock=noon;
 // A fish trap never comes back to dry land with nothing to catch.
 state.wild.set=null;spotID=0;trapID=FISHTRAP;show('forest');draw();openForest();assert.notEqual(trapID,FISHTRAP);
 // Everywhere looks right in all seasons, weathers, by day and by night.
 for(let m of [0,3,6,9])for(let h of [12,23]){clock=new Date(2026,m,15,h).getTime();for(let s of [15,16,17,18,19,20]){spotID=s;mapSide=1;for(let p of ['wild','forest']){T+=1.7;show(p);layout()}}}clock=noon;dismiss();console.log('Map passed')}
 // ---- Goals mention the water between the land areas, in the order they open.
 {world(6);state.slots=3;while(state.tanks.length<3)state.tanks.push(newTank(clock));assert(nextGoal().s.includes('7 species to unlock bay 4'));state.slots=4;state.tanks.push(newTank(clock));assert(nextGoal().s.includes('8 species to open the River'));state.known=kinds.slice(0,8);state.slots=6;while(state.tanks.length<6)state.tanks.push(newTank(clock));assert(nextGoal().s.includes('Heather hill'));state.rack={n:1};state.known=kinds.slice(0,10);assert(nextGoal().s.includes('11 species to open the Lake'));state.known=kinds.slice(0,11);assert(nextGoal().s.includes('Rocky shore'))}
 // ---- Homes: each new fish needs its own things, and the hints reach them.
 for(let k of fish){let t=resident(k,{seed:12,stats:[3,3,3,3,3]}),empty=eggNeeds(k,stats(t));assert(!homeFits(k,stats(t),t.pet),k);for(let [l] of empty)assert(needInfo[l]&&sprites[needInfo[l][0]],l);home[k](t);t.last=clock;let f=bayFit(t);assert(f.native&&f.thriving,k+JSON.stringify(f.rows.filter(a=>!a.done)));for(let o of fish)if(o!==k)assert(!homeFits(o,stats(t),null)||o==='Eel'&&k==='Eel',o+' in the home of '+k);
 for(let v of ['fit','stats','likes','care','feed','pet','temp','watercare','basics'])for(let h of [12,23]){clock=new Date(2027,0,15,h).getTime();t.last=clock;show(v);every(layout)}clock=noon;dismiss()}
 {let t=resident('Arctic char');home['Arctic char'](t);let c=stats(t);assert(c.deg<=14);t.cool.lv=0;assert(!homeFits('Arctic char',stats(t),t.pet));assert(/cooler/.test(heatTip(t,stats(t),1,'Arctic char').tip))}
 console.log('Homes passed');
 // ---- They swim, show both habits, and stay in the water. Eels are up at night.
 for(let k of fish){let t=resident(k),p=t.pet,A=area(t),roof=poolRoof(t),low=bedFish.includes(k),seen=new Set();home[k](t);for(let h of [12,23]){clock=new Date(2027,0,15,h).getTime();t.last=clock;for(p.seed of [1,2,3])for(T=60;T<400;T+=.25){let m=motion(t);assert(m.x>=A.l&&m.x<=A.l+A.w&&m.y>roof+4&&m.y<=A.top+A.h-5,[k,h,T,m.x,m.y].join());if(low)assert(m.y>=A.top+BED*16-5,k+' left the bed');if(!m.sleep)seen.add(m.action);if(T%5===0)draw()}assert.equal(sleepAt(p,clock),k==="Eel"?h===12:h===23,k+h+JSON.stringify([p.seed,p.late,p.trait]))}assert(seen.has(0)&&seen.has(1),k+' habits '+[...seen]);clock=noon;T=5}
 console.log('Swimming passed');
 // ---- Eels live alone. No partner, no search, no egg, and a page that says why.
 {let t=resident('Eel',{gender:'Male'});home.Eel(t);t.pet.name='Wwwwwwwwwwww';let q=caughtOne('Eel',{name:'Reed',gender:'Female'});t.pet.gender='Male';q.gender='Female';assert(!canPair(t,q));assert(!lonely(t)&&!seekPlan(t));show('pair');assert(sees('Happy alone')&&sees('Sargasso Sea'));every(layout);tap('Real facts');assert.equal(panel,'redcard');dismiss();
 show('pet');profileTab=4;draw();tap('Why eels live alone');assert.equal(panel,'pair');dismiss();profileTab=0;detail='Eel';show('detail');tap('More pages');assert(!has('Pairs'));every(layout);dismiss();state.wild.carrier=[];show('pair');tap('To carrier');assert(carried().some(p=>p.kind==='Eel'));ok()}
 for(let k of ['Perch','Crucian carp','Arctic char']){let t=couple(k);assert(canPair({...t,mate:null},t.mate));assert(wrap(nestFacts[k],164).length<=3)}
 console.log('Eels passed');
 // ---- The Moonlit album has a page for land and one for water.
 {world(27);openAlbum();assert.equal(albumWet,false);let n=()=>hits.filter(h=>h.label.startsWith('Moonlit ')&&h.label!=='Moonlit tab').length;draw();assert.equal(n(),24);every(layout);tap('Water critters');assert.equal(n(),13);every(layout);tap('Land critters');assert.equal(n(),24);openAlbum('','Eel');draw();assert(has('Moonlit Eel'));dismiss()}
 // ---- Real maps, facts and the graph.
 for(let k of fishKinds){let on=id=>rangeRuns(k,id).filter(a=>a[3]==='on').reduce((n,a)=>n+a[2],0);assert(on('world')>(isSea(k)?35:40)&&on('europe')>300,k+' maps');assert(redList[k]&&reserveSpots[k]&&groupFor(k));for(let q of nature[k].slice(0,3))assert(q)}
 assert.equal(redList.Eel[0],'CR');for(let k of fish){fresh();state.known=kinds.slice();let q=groupFor(k),r=state.reserve??=newReserve(noon-60*DAY),was=storyAt(q,clock);log(k).relics.push({name:'Fern',at:clock-9*DAY,gift:'Lily pad'});r.homes[k]=(r.homes[k]||0)+3;assert(storyAt(q,clock)>=was,k);openHistory(q);every(layout);openRed(k);for(factTab of [0,1,2])every(layout);factTab=0;dismiss()}
 // ---- Every coat shows on every critter: at least a third of the body changes, and no two coats look alike.
 for(let id of kinds){let body=sprites[id].join('').replace(/[.kw]/g,''),seen=[0,1,2,3,4,5].map(coat=>[...body].map(c=>({...tints[id],...palette(coat)})[c]||P[c]).join());
 assert.equal(new Set(seen).size,6,id+' has six coats');for(let c=1;c<6;c++)assert([...body].filter(q=>palette(c)[q]).length>body.length/3,id+' shows its coat')}
 console.log('Phase 49 passed');
}
