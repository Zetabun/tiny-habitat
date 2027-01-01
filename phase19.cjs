// Run with node phase19.cjs. The guided first catch, what each species needs, the way back and the change log, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
 const copy=o=>JSON.parse(JSON.stringify(o)),noon=new Date(2026,11,27,12).getTime();
 let clock=noon,words=[],inside=false;Date.now=()=>clock;
 const open=modalBox,paint=draw,print=txt;
 modalBox=(...a)=>{inside=true;return open(...a)};draw=()=>{inside=false;paint();inside=false};
 txt=(s,x,...rest)=>{words.push(String(s));let w=tw(String(s))*(rest[3]||1),l=rest[2]==='left'?x:rest[2]==='right'?x-w:x-w/2;if(inside)assert(l>=X-92&&l+w<=X+92,panel+' text too wide: '+s);return print(s,x,...rest)};
 const sizes=[[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]];
 function look(){words=[];draw();return words.join(' ')}
 const has=l=>{draw();return hits.some(h=>h.label===l)};
 function tap(label){draw();let b=hits.filter(h=>h.label===label).at(-1);assert(b,label+' missing in '+panel+': '+hits.map(h=>h.label));b.fn();draw()}
 function layout(){draw();for(let b of hits)assert(b.x>=0&&b.y>=0&&b.x+b.w<=W&&b.y+b.h<=H,[innerWidth,innerHeight,scene,panel,b.label].join(' '))}
 function everywhere(){for(let [w,h] of sizes){innerWidth=w;innerHeight=h;resize();layout()}innerWidth=390;innerHeight=844;resize()}
 const ok=()=>assert(valid(copy(state)),'state is valid');
 const quiet=()=>{toast='';until=0;zoom=null;state.ribbons=[];if(state.moon)state.moon.news=[]};
 // Looks in once with nothing open, so a waiting card appears. A card waits for any message on screen to fade.
 const rest=()=>{for(let i=0;i<4&&(!i||!panel&&until>clock);i++){panel=tool='';quiet();draw()}return panel==='menunews'?[...state.menus.news.slice(0,NEWS)]:[]};
 const bar=()=>{draw();return hits.filter(h=>h.y===H-43)},all=()=>menuGroups().flatMap(g=>g[1].map(a=>a[0]));
 const shut=()=>[...barMenus,...all()].filter(k=>menuShut(k)).sort();

 const sees=s=>look().replace(/\s+/g,' ').includes(s),spots=[...sites.keys()].filter(i=>!farSide(i)),unlit=p=>p.replace('Locked ','');
 function begin(){clock=noon;reset(blank(noon));state.intro={sets:noon};state.keeper={name:'Mabel',man:false};state.muted=true;spotID=trapID=lureID=carryID=tab=0;T=5;quiet();draw()}
 function meet(kind){begin();startTrip();setTrap(0,0,0,clock);state.wild.set.kind=kind;state.wild.set.critter=rollCritter(kind);state.wild.set.critter.moonlit=false;clock+=10000;checkTrap(clock);openForest();draw();tap('Open the trap');revealAt=T-9;draw();return carried()[0]}
 // ---- The version is written once and shown on the first screen and in Settings.
 {begin();assert(sees('Version '+VERSION));everywhere();assert.deepEqual([...hits.map(h=>h.label)],['Sound off','Settings','Find a critter']);
 tap('Settings');assert(sees('Tiny Habitat  v'.replace(/\s+/g,' ')+VERSION));everywhere();assert(!unread(),'A new game has nothing to catch up on');
 assert.equal(CHANGES[0][0],VERSION,'The newest page is this release');let last=[Infinity];
 for(let [v,title,lines] of CHANGES){let n=v.split('.').map(Number);assert(n.length===3&&n.every(Number.isInteger));let c=n[0]-last[0]||n[1]-last[1]||n[2]-last[2];assert(c<0,v+' is out of order');last=n;assert(title&&lines.length&&lines.length<7)}
 tap("What's new");assert.equal(panel,'changes');for(let i=0;i<CHANGES.length;i++){
 changePage=i;let bottom=0,paintText=txt,top=round((H-330)/2)+34;txt=(s,x,y,...a)=>{if(CHANGES[i][2].some(l=>l.includes(String(s)))&&String(s).length>2)bottom=max(bottom,y+9);return paintText(s,x,y,...a)};draw();txt=paintText;
 assert(bottom<=top+233,CHANGES[i][0]+' overflows its page by '+(bottom-top-233));assert(sees('Version '+CHANGES[i][0]))}
 changePage=0;everywhere();tap('Older');assert.equal(changePage,1);tap('Newer');tap('Newer');assert.equal(changePage,0);changePage=CHANGES.length-1;tap('Older');assert.equal(changePage,CHANGES.length-1);tap('Go back');assert.equal(panel,'settings');assert(!has('Go back'));ok();
 for(let bad of [5,{},[]])assert(!valid({...copy(state),read:bad}));
 // An older save gets a mark until the page has been opened.
 let old=blank(noon);old.tanks=[newTank(noon)];old.known=['Snail'];reset(old);draw();assert(unread());openChanges();assert(!unread());ok();state.read='0.0.1';beginPractice();assert(!unread());endPractice();assert(unread())}
 console.log('Version and change log passed');
 // ---- One spot at the start. Everything else says what opens it.
 {begin();tap('Find a critter');tap('Woodland floor');draw();for(let i of spots)assert.equal(has(sites[i][0]),i===0,sites[i][0]);
 for(let i of spots.slice(1)){tap('Locked '+sites[i][0]);assert.equal(spotID,0);let a=areas[areaOf(i)];assert(sees('Locked'));if(a.need)assert(sees(a.name)&&sees('0/'+a.need)&&sees('Find '+a.need),a.name);else assert(sees(sites[i][0])&&sees('after your'),sites[i][0]);everywhere()}
 tap('Nature reserve');assert.equal(panel,'wild');assert(sees('Nature reserve')&&sees('Raise a'));everywhere();
 tap('Leaf litter');assert(has('Critters at Leaf litter'));spotID=4;draw();assert.equal(spotID,0,'A closed spot cannot stay chosen');
 tap('Locked Brook');tap('Look in the leaf litter');for(let l of ['Next Spot','Previous Spot','Next Trap','Next Bait','Spot','See catch odds','Buy'])assert(!has(l),l);assert(sees('Leaf litter')&&sees('First catch guaranteed'));everywhere();
 tap('Set trap');assert.equal(state.wild.set.spot,0);assert(starters.includes(state.wild.set.kind));show('wild');assert(has('Locked Brook'));everywhere();ok();
 // The first catch opens the rest of the forest.
 clock+=10000;checkTrap(clock);openForest();draw();tap('Open the trap');revealAt=T-9;draw();show('wild');for(let i of spots)assert.equal(has(sites[i][0]),i<3,sites[i][0]);tap('Brook');assert.equal(spotID,2);tap('Locked Moss bog');assert(sees('1/4'));tap('Clearing');assert(has('Critters at Clearing'));
 // Older saves and practice keep all three.
 let old=blank(noon);reset(old);delete state.menus;startTrip();draw();assert(has('Clearing')&&has('Brook'));begin();beginPractice();startTrip();draw();assert(has('Brook'));endPractice()}
 console.log('One spot, then the forest passed');
 // ---- The first catch leads to its tank, whichever way the card is closed.
 for(let how of ['Set up its home','×']){let p=meet('Snail'),coins=state.coins;everywhere();assert(!has('Find it a home'));tap(how);assert.equal(scene,'home');assert.equal(state.coins,coins,'The first tank is free');assert.equal(panel,'barrel');everywhere();tap('Buy barrel');assert.equal(panel,'basics');assert(!has('Go back'),'Nothing to go back to');assert.equal(state.tanks.length,1);assert.equal(carriedOne(),p);ok();
 assert(sees('Every species needs')&&sees('How to find this again')&&sees('These are for a snail.'));everywhere();tap('Tank status');tap('Go back');assert.equal(panel,'basics');tap('Start building');assert.equal(panel,'');quiet();draw();everywhere()}
 {meet('Woodlouse');panel='';let saved=copy(state);state=restoreWorld(saved);draw();assert(sees('I have a spare tank'));everywhere();tap('Set up its home');assert.equal(state.tanks.length,1);firstHome();assert.equal(state.tanks.length,1,'Only one gift')}
 // ---- The bar and the shop follow the build of every species, then hand over to moving in.
 for(let kind of kinds){let p=meet('Snail');state.wild.carrier=[];p=makePet({...rollCritter(kind),breed:0,moonlit:false},clock);p.held=clock;state.wild.carrier.push(p);carryID=0;discover(kind);entry(p);state.known=kinds.slice();state.coins=5000;wildStock();panel='';startTank();delete state.menus;
 let t=tank(),steps=0;const bar=()=>{draw();return hits.find(h=>h.label.startsWith(kind+' needs.'))};
 for(let [l,,,low] of eggNeeds(kind,stats(t))){assert(needInfo[l]&&sprites[needInfo[l][0]]&&(['Large tank','Water tank'].includes(l)||materials.includes(needInfo[l][3])),l);if(low)assert(needInfo[l][4],l)}
 openBasics();everywhere();dismiss();quiet();
 while(!eggFits(t,kind)&&steps++<60){assert(bar(),kind);if(isFish(kind)&&!t.water){assert.equal(nextSupply(t),'');openWaterTank();everywhere();tap('Fill with water');dismiss();quiet();continue}if(isSea(kind)&&!t.salt){assert.equal(nextSupply(t),'');openSeaTank();everywhere();tap('Make it seawater');dismiss();quiet();continue}if(kind==='Axolotl'&&!large(t)){assert.equal(nextSupply(t),'');state.rack??={n:1};openBasics();tap('Enlarge the tank');assert.equal(panel,'enlarge');tap('Enlarge');dismiss();quiet();continue}if(kind==='Arctic char'&&!t.cool&&stats(t).cobbles>=2&&stats(t).gravel>=6){assert.equal(nextSupply(t),'');openBasics();everywhere();tap('Set the temperature');assert.equal(panel,'climate');everywhere();tap('Buy Tank cooler');dismiss();quiet();continue}let k=nextSupply(t);assert(materials.includes(k),kind+' next supply');if(!left(t,k)){assert(wanted(t,p).includes(k));let shop=hits.filter(h=>h.y===H-43)[0];shop.fn();assert.equal(selected,k,'Shop opens at the next supply');draw();assert(buy(t,k));dismiss();quiet()}
 let at=[...(kind==='Axolotl'?[2,4]:[]),27,28,35,36,26,34,20,19,18,21,...t.cells.keys()].filter(i=>!canPlace(t,k,i));if(k==='water'&&kind!=='Axolotl')at.sort((a,b)=>(t.cells[b].o==='leaves')-(t.cells[a].o==='leaves')||(t.cells[a].w||0)-(t.cells[b].w||0));assert(at.length,kind+' '+k);assert(place(t,k,at[0],clock),k)}
 assert(eggFits(t,kind),kind+' home finished');quiet();assert(sees('ready to move in!'));assert.equal(nextSupply(t),'');everywhere();let b=bar();b.fn();draw();assert.equal(panel,'critter');tap('Move in');assert.equal(t.pet,p);dismiss();draw();assert(!hits.some(h=>h.label.includes(' needs. ')));assert(hits.some(h=>h.label.includes('tank status')))
 // Its needs stay in the Field book.
 detail=kind;leafPage=0;show('detail');tap('More pages');tap('Its basics');assert.equal(panel,'basics');assert(sees(kind+' basics'));everywhere();tap('Go back');assert.equal(panel,'detail')}
 console.log('First tank, needs bar and shop marks for every species passed');
 // ---- Back goes to the screen before, on the page it was left at. Closing always closes.
 {meet('Snail');firstHome();let t=tank();state.known=kinds.slice();delete state.menus;wildStock().traps=[true,true,true];panel='';quiet();
 tab=0;show('book');bookPage=1;assert(!has('Go back'));detail='Toad';show('detail');tap('Status');assert.equal(panel,'redcard');tap('Go back');assert.equal(panel,'detail');assert.equal(detail,'Toad');tap('Go back');assert.equal(panel,'book');assert.equal(bookPage,1);assert(!has('Go back'));
 tab=2;tap('Families help');tap('More about pairs');tap('Go back');assert.equal(panel,'helpbook');tap('Chapters');assert.equal(panel,'book');assert.equal(tab,2);dismiss();
 openMenu();tap('Rank');tap('Goals tab');tap('Go back');assert.equal(panel,'menu');tap('Rank');tap('×');assert.equal(panel,'');assert.equal(trail.length,0);
 show('wild');openForest();show('outfit');assert.equal(trail.length,2);tap('Go back');assert.equal(panel,'forest');show('wild');assert.equal(trail.length,0,'Returning by a button shortens the way back');dismiss();
 buyFirstBarrel();openShop('twigs');tap('Wildlife supplies');tap('Go back');assert.equal(panel,'shop');assert.equal(selected,'twigs');show('crate');assert.equal(trail.length,0,'Shop and crate are one place');everywhere();dismiss();
 show('outfit');openShop('soil');assert(has('Go back')&&has('Buy supplies')&&has('My supplies'));everywhere();dismiss();
 // A page that no longer makes sense is skipped.
 show('carrier');openCritter(carriedOne());show('odds');state.wild.carrier=[];draw();tap('Go back');assert.equal(panel,'carrier');dismiss();
 show('settings');ask('Sure?',()=>{});assert(!has('Go back'));tap('Cancel');assert.equal(panel,'settings');assert(!has('Go back'));dismiss();
 // Any two screens in a row can be left without an error.
 let list=[...needsTank,...noTank].filter(k=>!['critter','rack','bed'].includes(k));let p=makePet({...rollCritter('Snail'),breed:0},clock);p.held=clock;state.wild.carrier=[p];state.reserve=newReserve(clock);state.incubator=newIncubator(clock);t.pet=null;
 for(let a of list)for(let b of ['book','goals','carrier','settings','wild']){dismiss();quiet();show(a);draw();if(panel!==a)continue;show(b);draw();if(panel!==b||a===b||hubOf(a)&&hubOf(a)===hubOf(b))continue;assert(has('Go back')||b==='menu',a+' > '+b);tap('Go back');assert.equal(panel,a,a+' > '+b)}
 dismiss()}
 console.log('Back buttons passed');
}
