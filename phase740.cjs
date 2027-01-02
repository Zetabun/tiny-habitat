// Run with node phase740.cjs. Themed tank sets, swiping between tanks, the price of the incubator and the shelf on the shop floor.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const nil=()=>{},g={fillRect:nil,save:nil,restore:nil,drawImage:nil,beginPath:nil,clip:nil,rect:nil},el={getContext:()=>g,style:{},append:nil,replaceChildren:nil,getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),setPointerCapture:nil,setAttribute:nil};
vm.runInNewContext(src+'\n('+run+')()',{console,assert,window:{},innerWidth:320,innerHeight:568,requestAnimationFrame:nil,setTimeout:nil,clearTimeout:nil,document:{querySelector:()=>el,createElement:()=>el},localStorage:{getItem:()=>null,setItem:nil}});
function run(){
 const noon=new Date(2026,6,8,13).getTime();let clock=noon;Date.now=()=>clock;
 // Later introductions have suites of their own.
 for(let k of ['calls', 'letgo', 'pals', 'party', 'neighbours'])intros[k][0]=()=>false;
 let words=[];const ot=txt;txt=(s,...a)=>{words.push(String(s));return ot(s,...a)};
 const look=()=>{words=[];until=0;state.ribbons=[];if(state.cards)state.cards.news=[];draw();return words.join(' ')},sees=s=>look().includes(s),tap=l=>{draw();let h=hits.findLast(h=>h.label===l);assert(h,l+' missing in '+(panel||scene)+': '+hits.map(h=>h.label));h.fn();draw()};
 const layout=()=>{look();for(let h of hits)if(h.w<W-4)assert(h.x>=-1&&h.x+h.w<=W+1&&h.y>=-1&&h.y+h.h<=H+1,[panel||scene,h.label,h.x,h.y,h.w,h.h,W,H].join())};
 const every=fn=>{for(let [w,h] of [[320,568],[360,640],[375,667],[390,844],[430,932],[768,1024],[1280,720]]){innerWidth=w;innerHeight=h;resize();fn()}innerWidth=390;innerHeight=844;resize()};
 const g0=el0(),has=l=>{draw();return hits.some(h=>h.label===l)},page0=()=>shelfPage(aisleItems(tab),8,storePage).items;
 function el0(){return document.querySelector().getContext()}
 const copy=o=>JSON.parse(JSON.stringify(o)),ok=()=>assert(valid(copy(state)),'state is valid'),quiet=()=>{panel=tool='';until=0;zoom=null;scene='home';state.ribbons=[];lull=clock+59000;if(state.moon)state.moon.news=[];if(state.cards)state.cards.news=[]};
 function home(k,name){let t=newTank(clock),p=makePet({...rollCritter(k),grown:true,seed:1,moonlit:false},clock-9*DAY);p.name=name;p.feeds=4;t.pet=p;t.ever=true;t.step=8;if(isFish(k)){t.water=1;if(isSea(k))t.salt=true}routine(t,p);initLife(p);for(let i=0;i<20;i++)t.cells[i]={g:'soil'};t.chores=[];return t}
 // One tank for each kind named, all looked after, with the sets already introduced.
 function shop(...list){clock=noon;state=blank(clock);state.muted=true;state.coins=300;state.keeper={name:'Robin',man:true};state.slots=6;state.known=['Snail','Frog','Hedgehog','Cricket','Gecko','Perch','Minnow','Toad'];state.temps=2;delete state.menus;state.wild={...wildStock(),trips:9};state.homes={news:[]};shopData().regulars=[1,1,1,0,0,0];shopData().next=clock+9e5;state.intro={toys:clock,snaps:clock,fair:clock,sets:clock,xp:clock};for(let [i,k] of list.entries())state.tanks.push(home(k,['Moss','Dot','Nutmeg','Pip','Bartholomew1'][i]));game=absence=practice=null;watching=false;T=5;coinSpot=null;sliding=null;quiet();return state.tanks[0]}
 // Everything a set asks for, put straight into the tank.
 function dress(t,k){let [,base,parts]=tankSets[k];if(setWet(k))t.scene=base;else for(let i=0;i<20;i++)t.cells[i]={g:base};let at=[21,24,42];parts.forEach((o,j)=>{t.cells[at[j]]={...t.cells[at[j]],o,...(o==='pond'?{w:6}:{})}})}
 // ---- Every set can be made: real pieces the shop sells, a backdrop that exists, words and pictures that fit.
 {assert.equal(setIds.length,24);let seen=new Set();for(let k of setIds){let [name,base,parts,about]=tankSets[k];assert(!seen.has(name));seen.add(name);assert.equal(parts.length,3);assert.equal(new Set(parts).size,3);assert(tw(name)<=80,name);assert(wrap(about,166).length<=2,about);
 for(let o of parts){assert(stock[o]?.[1]>0,k+' '+o);assert(sprites[o],o);if(setWet(k))assert(aquatic.includes(o),k+' '+o)}assert(setWet(k)?scenes[base]:['soil','sand','bark'].includes(base),k);
 shop(setGroup(k)===2?'Shanny':setWet(k)?'Perch':'Snail');let t=tank();state.finds=[0,1,2,3,4,5,6,7];state.known=kinds.slice();state.trips={done:{rain:2,desert:1}};for(let o of parts){t.bag[o]=1;let i=t.cells.findIndex((_,i)=>canPlace(t,o,i)==='');assert(i>=0,k+' has no place for '+o);assert.equal(place(t,o,i,clock),true,k+' '+o)}
 assert.equal(setHas(t,k),setWet(k)&&sceneOf(t)!==scenes[base]||['sand','bark'].includes(base)?3:4,k);if(setWet(k))t.scene=base;else for(let i=0;i<8;i++)t.cells[i].g=base;assert.equal(setHas(t,k),4,k);assert.equal(setOf(t),k);ok();
 openSet(k);assert.equal(panel,'tankset',k);every(layout);quiet()}
 console.log('Twenty sets passed')}
 // ---- Paid once, by the clock, never while drawing, and never for a home that is not ready.
 {let t=shop('Snail','Frog');dress(t,'woodland');draw();draw();assert.equal(state.coins,300);let was=copy(state);t.pet.name='';checkSets();assert(!state.sets);t.pet.name='Moss';t.pet.feeds=0;checkSets();assert(!state.sets);t.pet.feeds=1;state.intro={xp:clock-9*HR};checkSets();assert(!state.sets);state=was;t=tank();
 practice={};checkSets();assert(!state.sets);practice=null;checkSets();assert.equal(state.coins,320);assert.deepEqual(state.sets.news,['woodland']);checkSets();assert.equal(state.coins,320);ok();
 quiet();draw();assert.equal(panel,'setwon');assert(sees('+20 coins'));every(layout);tap('Lovely!');assert.equal(panel,'');assert.equal(state.sets.news.length,0);
 dress(state.tanks[1],'woodland');checkSets();assert.equal(state.coins,320,'The second tank wears it, but it pays once');assert.equal(setOf(state.tanks[1]),'woodland');
 // More things in the tank never spoil it. One piece less does, and it comes back with the piece.
 t.cells[30].o='twigs';t.cells[31].o='flower';assert.equal(setOf(t),'woodland');quiet();assert(has('Plaque: Woodland floor'));every(layout);tap('Plaque: Woodland floor');assert.equal(panel,'tankset');assert(sees('Plaque earned on'));quiet();
 delete t.cells[21].o;assert.equal(setOf(t),'');assert(!has('Plaque: Woodland floor'));t.cells[21].o='leaves';assert.equal(setOf(t),'woodland');
 // Two finished at once are shown one after the other.
 let s=shop('Snail','Perch');dress(s,'meadow');dress(state.tanks[1],'forest');checkSets();assert.equal(state.coins,350);quiet();draw();assert.equal(panel,'setwon');assert(sees('Summer meadow'));tap('All sets');assert.equal(panel,'sets');dismiss();quiet();draw();assert.equal(panel,'setwon');assert(sees('Weed forest'));dismiss();draw();assert.notEqual(panel,'setwon');ok();
 let sum=setIds.reduce((n,k)=>n+setPay(k),0);assert.equal(sum,600);console.log('Rewards passed')}
 // ---- The page, what is locked and why, and the way to the shop.
 {let t=shop('Snail');state.known=['Snail','Frog','Newt','Toad'];state.known.length=4;openSets();assert.equal(panel,'sets');every(layout);for(let k of setIds)assert.equal(!!setWhy(k),setWet(k)||tankSets[k][2].some(o=>!!afarOf(o)||(arrivals[o]||0)>=openAreas()),k);toast='';tap('Desert den');assert(/^Opens with the /.test(toast),toast);assert.equal(panel,'sets');tap('Water sets');tap('Clear river');assert(/Fish tanks come first/.test(toast));every(layout);tap('Land sets');tap('Woodland floor');assert.equal(panel,'tankset');assert(sees('Moss has 1 of 4'));
 tap('Get Log');assert.equal(panel,'shop');assert.equal(selected,'log');quiet();
 shop('Snail','Perch');state.current=0;openSet('forest');assert(sees('Dot has 0 of 4'));tap('Get Weed forest');assert.equal(state.current,1);assert.equal(panel,'scenes');assert.equal(scenePick,'weeds');quiet();
 shop('Snail');state.known=kinds.slice();openSet('forest');assert(sees('You have no fish tank yet'));toast='';tap('Get Pondweed');assert(/Give a fish a home first/.test(toast));every(layout);quiet();
 openMenu();tap('Rank');tap('Sets tab');assert.equal(panel,'sets');dismiss();
 // Introduced with the fourth species, once.
 let u=shop('Snail','Frog');state.intro={toys:clock-9*HR,today:clock-9*HR,xp:clock-9*HR};state.known=['Snail','Frog','Toad'];assert(!setsReady());assert.equal(setsShut(),'Find 4 species first');openSets();draw();assert.notEqual(panel,'sets');state.known.push('Newt');assert(setsReady());assert.equal(setsShut(),'Tank sets open very soon');state.intro.snaps=state.intro.fair=clock-9*HR;assert.equal(introDue(),'sets');quiet();lull=0;draw();assert.equal(panel,'setsnews');every(layout);tap('See the sets');assert.equal(panel,'sets');assert(introOpen('sets'));ok();quiet();
 assert(setTip(u)[0][0].includes('themed tank set'));dress(u,'woodland');delete u.cells[42].o;let tip=setTip(u);assert(tip[0][0].includes('Woodland floor'));assert(wrap(tip[0][0],127).length<=4);tip[0][1]();assert.equal(panel,'tankset');quiet();
 for(let k of setIds)assert(wrap('One more piece makes this tank a '+tankSets[k][0]+'. Tap here to see it.',127).length<=4,k);console.log('Pages and introduction passed')}
 // ---- Swiping. A quick level flick turns to the next tank, goes round, and nothing else sets it off.
 {shop('Snail','Frog','Perch');let at=(x,y)=>({pointerId:1,button:0,preventDefault(){},pointerType:'touch',clientX:(x+.5)*390/W,clientY:(y+.5)*844/H}),flick=(dx,dy=0,ms=150)=>{draw();let h=hits.findLast(h=>['glass','pet'].includes(h.drag)),x=h.x+h.w/2,y=h.y+h.h/2;canvas.onpointerdown(at(x,y));clock+=ms;canvas.onpointermove(at(x+dx/2,y+dy/2));canvas.onpointermove(at(x+dx,y+dy));canvas.onpointerup(at(x+dx,y+dy));let r=state.current;T+=1;draw();return r};
 assert(sees('Swipe across the glass')||swipeTip().length===1);let seen=[flick(-60),flick(-60),flick(-60),flick(60),flick(60)];assert.deepEqual(copy(seen),[1,2,0,2,1]);assert(state.wild.swiped);assert.equal(swipeTip().length,0);ok();
 assert.equal(flick(-20),1,'too short');assert.equal(flick(-50,60),1,'too steep');assert.equal(flick(-60,0,900),1,'too slow, a finger for a curious critter');panel='';tool='twigs';state.tanks[1].bag.twigs=1;assert(!nextTank(1));quiet();show('care');assert(!nextTank(1));quiet();watching=true;assert(!nextTank(1));watching=false;
 for(let k of ['ArrowRight','ArrowLeft']){window.onkeydown({key:k,preventDefault(){}})}assert.equal(state.current,1);
 nextTank(1);assert(sliding);T+=.1;every(layout);T+=1;draw();assert(!sliding);every(()=>{draw();layout()});
 state.tanks[0].pet.name='';nextTank(1);assert.equal(state.current,0);assert.equal(panel,'pet','A new friend still needs a name');quiet();
 shop('Snail');assert(!nextTank(1));assert.equal(swipeTip().length,0);
 // The order is the shelf's: small tanks, then the rack, then the Sun shelf, each once.
 shop('Snail','Frog','Gecko','Toad');state.tanks[1].cells=newTank(clock,120).cells;let o=copy(tankOrder());assert.equal(new Set(o).size,4);assert.equal(o.at(-1),1);console.log('Swiping passed')}
 // ---- The incubator costs coins, the egg waits, and nobody who has one pays again.
 {let t=shop('Frog');delete state.incubator;assert(firstPair());t.mate=home('Frog','Fern').pet;t.pet.gender='Male';t.mate.gender='Female';t.introduce=false;t.mate.seed=2;for(let k of ['breed','sort'])if(t.pet[k]==null)delete t.mate[k];else t.mate[k]=t.pet[k];setPals(t.pet,t.mate,0);t.brood={ms:0,at:clock,child:{...childOf(t.pet,t.mate),kin:kinFor(t.pet,t.mate,clock)}};state.nested=true;assert(!firstPair());ok();
 assert(!moveEgg(t));assert(t.brood);state.coins=12;show('newegg');assert(has('Need 18 more coins'));every(layout);tap('Need 18 more coins');assert.equal(panel,'earn');quiet();assert(!buyIncubator());assert.equal(state.coins,12);
 clock+=30*DAY;assert(t.brood,'The egg waits');clock=noon;state.coins=100;show('newegg');every(layout);tap('Buy an incubator');assert.equal(state.coins,70);assert(!t.brood);assert.equal(state.incubator.eggs.filter(Boolean).length,1);assert.equal(panel,'incubator');assert(!buyIncubator());assert.equal(state.coins,70);ok();quiet();
 for(let has_ of [false,true]){t=shop('Frog');delete state.incubator;if(has_){t.mate=home('Frog','Fern').pet;t.brood={ms:0,at:clock,child:childOf(t.pet,t.mate)}}openIncubator();assert.equal(panel,has_?'newegg':'breeding');every(layout);quiet()}
 // A save from before this kept its incubator, or is given the one it was owed.
 let old=copy(state);delete old.nested;let s=restoreWorld(old);assert(s.incubator,'An older egg brings its incubator');state.nested=true;s=restoreWorld(copy(state));assert(!s.incubator);old.incubator=newIncubator(clock);assert(restoreWorld(old).incubator);console.log('Incubator passed')}
 // ---- The shelf on the shop floor has the bait tanks and the incubator, like the one in Bays.
 {let drawn=[],b0=bedGlass,c0=cupGlass;bedGlass=(b,...a)=>{drawn.push('bed');return b0(b,...a)};cupGlass=(...a)=>{drawn.push('cups');return c0(...a)};let floorArt=()=>{interiorData();openFloor();panel='';drawn=[];draw();return drawn.sort().join()};
 shop('Snail','Frog','Perch');state.incubator=undefined;state.insects=undefined;insectary();assert.equal(floorArt(),'bed,bed');Object.assign(state.insects.beds[0],{kind:0,base:true,food:true,wet:80,ages:[0,0]});state.incubator=newIncubator(clock);let art=floorArt();assert(art.includes('cups'));
 for(let slots of [2,3,4,5,6]){state.slots=slots;every(()=>{layout();let h=shelfHeight();assert(h>=88&&h<=119,h);assert(floorPlan().y+floorPlan().th-h>=26,'Below the title')})}bedGlass=b0;cupGlass=c0;console.log('Shelf passed')}
 // ---- The Journal button stays with the critter it was opened from, whoever was looked after last.
 {let t=shop('Frog');t.mate=home('Frog','Fern').pet;t.pet.name='Moss';t.pet.bond=70;t.mate.bond=5;delete t.pet.breed;delete t.mate.breed;for(let [me,other] of [['Moss','Fern'],['Fern','Moss']]){if(t.pet.name!==me)swapPair(t);entry(t.pet);entry(t.mate);show('pet');show('diary');tap('Journal');assert.equal(panel,'detail');assert(sees(me),me);assert(!sees(other),me+' became '+other);assert(sees(bondLevel(t.pet.bond)));every(layout);
 tap('Status');tap('Profile');assert(sees(me)&&!sees(other));goBack();assert.equal(panel,'diary');dismiss()}entry(t.pet);show('book');detail=idOf(t.mate);leafPage=0;show('detail');assert(sees(t.pet.name),'From the Field book it is the latest of its kind');quiet();console.log('Journal passed')}
 // ---- Saves: without the new fields, with them, and damaged.
 {let t=shop('Snail');assert(valid(copy(state)));dress(t,'woodland');checkSets();ok();assert.deepEqual(copy(restoreWorld(copy(state)).sets.done),copy(state.sets.done));for(let bad of [3,[],{},{done:{}},{done:{nope:1},news:[]},{done:{woodland:'x'},news:[]},{done:{},news:['nope']},{done:[],news:3}]){let q=copy(state);q.sets=bad;assert(!valid(q),JSON.stringify(bad))}for(let bad of [false,1,'yes']){let q=copy(state);q.nested=bad;assert(!valid(q))}console.log('Saves passed')}
}
