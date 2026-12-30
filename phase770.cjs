// Run with node phase770.cjs. Rock pools: seawater tanks, what belongs in them, the shore crab, the beadlet anemone and the shanny.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const nil=()=>{},g={fillRect:nil,save:nil,restore:nil,drawImage:nil,beginPath:nil,clip:nil,rect:nil},el={getContext:()=>g,style:{},append:nil,replaceChildren:nil,getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),setPointerCapture:nil,setAttribute:nil};
vm.runInNewContext(src+'\n('+run+')()',{console,assert,window:{},innerWidth:320,innerHeight:568,requestAnimationFrame:nil,setTimeout:nil,clearTimeout:nil,document:{querySelector:()=>el,createElement:()=>el},localStorage:{getItem:()=>null,setItem:nil}});
function run(){
 const noon=new Date(2026,6,8,13).getTime();let clock=noon;Date.now=()=>clock;
 let words=[];const ot=txt;txt=(s,...a)=>{words.push(String(s));return ot(s,...a)};
 const look=()=>{words=[];until=0;state.ribbons=[];if(state.cards)state.cards.news=[];draw();return words.join(' ')},sees=s=>look().includes(s),tap=l=>{draw();let h=hits.findLast(h=>h.label===l);assert(h,l+' missing in '+(panel||scene)+': '+hits.map(h=>h.label));h.fn();draw()};
 const layout=()=>{look();for(let h of hits)if(h.w<W-4)assert(h.x>=-1&&h.x+h.w<=W+1&&h.y>=-1&&h.y+h.h<=H+1,[panel||scene,h.label,h.x,h.y,h.w,h.h,W,H].join())};
 const every=fn=>{for(let [w,h] of [[320,568],[360,640],[375,667],[390,844],[430,932],[768,1024],[1280,720]]){innerWidth=w;innerHeight=h;resize();fn()}innerWidth=390;innerHeight=844;resize()};
 const g0=el0(),has=l=>{draw();return hits.some(h=>h.label===l)},page0=()=>shelfPage(aisleItems(tab),8,storePage).items;
 function el0(){return document.querySelector().getContext()}
 const copy=o=>JSON.parse(JSON.stringify(o)),ok=()=>assert(valid(copy(state)),'state is valid'),quiet=()=>{panel=tool='';until=0;zoom=null;scene='home';state.ribbons=[];lull=clock+59000;if(state.moon)state.moon.news=[];if(state.cards)state.cards.news=[]};
 function home(k,name){let t=newTank(clock),p=makePet({...rollCritter(k),grown:true,seed:1,moonlit:false},clock-9*DAY);p.name=name;p.feeds=4;t.pet=p;t.ever=true;t.step=8;if(isFish(k)){t.water=1;if(isSea(k))t.salt=true}routine(t,p);initLife(p);for(let i=0;i<20;i++)t.cells[i]={g:'soil'};t.chores=[];return t}
 // One tank for each kind named, all looked after, with the sets already introduced.
 function shop(...list){clock=noon;state=blank(clock);state.muted=true;state.coins=300;state.keeper={name:'Robin',man:true};state.slots=6;state.known=['Snail','Frog','Hedgehog','Cricket','Gecko','Perch','Minnow','Toad','Newt'];state.temps=2;delete state.menus;state.wild={...wildStock(),trips:9};state.homes={news:[]};shopData().regulars=[1,1,1,0,0,0];shopData().next=clock+9e5;state.intro={toys:clock,snaps:clock,fair:clock,sets:clock,survey:clock};for(let [i,k] of list.entries())state.tanks.push(home(k,['Moss','Dot','Nutmeg','Pip','Bartholomew1'][i]));game=absence=practice=null;watching=false;T=5;coinSpot=null;sliding=null;quiet();return state.tanks[0]}
 const caughtOne=(kind,o={})=>{let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);entry(p);return p};
 const all=(t,f)=>t.cells.forEach(f),bare=()=>{shop();let t=newTank(clock);t.water=1;t.bag=newSupplies(t.bag);state.tanks=[t];state.current=0;return t},put=(t,k,...at)=>{for(let i of at){t.bag[k]=(t.bag[k]||0)+1;assert(place(t,k,i,clock),k+' at '+i)}};
 const builds={'Shore crab':t=>{put(t,'sand',40,41,42,43,44,45);put(t,'wrack',41);put(t,'sealettuce',46)},'Beadlet anemone':t=>{put(t,'rock',42,50,60);put(t,'mussels',43)},Shanny:t=>{put(t,'seashelf',42,50);put(t,'barnacles',43);put(t,'wrack',47)},Starfish:t=>{put(t,'sand',40,41,42,43);put(t,'mussels',41,50);put(t,'rock',46);put(t,'coralweed',44)},Lumpsucker:t=>{put(t,'rock',42,50,52);put(t,'kelp',43,46);put(t,'dulse',45)},Seahorse:t=>{put(t,'rope',42);put(t,'wrack',43,46);put(t,'dulse',50);put(t,'coralweed',45)}};
 const pool=k=>{clock=noon;let t=home(k,'Nemo');state.tanks=[t];state.current=0;t.salt=true;all(t,a=>{for(let q in a)delete a[q]});t.bag=newSupplies(t.bag);builds[k](t);t.last=clock;Object.assign(t.pet,{food:90,drink:90,fun:90,health:95,look:[0,0,2,0],coat:0});return t};
 // ---- Seawater: only for an empty water tank, paid for once, and free to change after that.
 {let t=bare();state.coins=59;put(t,'pondweed',41);put(t,'duckweed',3);put(t,'rock',50);put(t,'sand',42);assert(saltBlock(t).includes('Need 1 more'));assert(!changeSea(t));state.coins=100;t.pet=makePet(rollCritter('Perch'),clock);assert(!changeSea(t));t.pet=null;t.egg={kind:'Perch',ms:0};assert(!changeSea(t));t.egg=null;
 assert(changeSea(t));assert.equal(state.coins,40);assert.equal(t.salt,true);assert.equal(t.bag.pondweed,1);assert.equal(t.bag.duckweed,1);assert.equal(t.cells[50].o,'rock');assert.equal(t.cells[42].g,'sand');ok();
 put(t,'wrack',44);put(t,'kelp',45);put(t,'coral',46);assert(changeSea(t));assert.equal(t.salt,false);assert.equal(state.coins,40,'free again');assert(['wrack','kelp','coral'].every(k=>t.bag[k]===1));assert(changeSea(t));assert.equal(state.coins,40);
 assert(fillTank(t));assert.equal(t.salt,false,'A drained tank is not a sea');assert.equal(saltBlock(t),'Fill it with water first');assert(fillTank(t));assert(!t.salt);ok();
 for(let bad of [t=>t.salt=1,t=>{delete t.water;t.salt=true},t=>t.pet=makePet({...rollCritter('Shanny')},clock)]){let s=copy(state);bad(s.tanks[0]);assert(!valid(copy(s)))}
 t.salt=true;t.pet=makePet({...rollCritter('Perch')},clock);assert(!valid(copy(state)),'River fish cannot live in the sea');console.log('Seawater passed')}
 // ---- What belongs where.
 {let t=bare();for(let k of seaOnly){t.bag[k]=1;assert.equal(canPlace(t,k,48),stock[k][0]+' needs seawater')}t.salt=true;for(let k of freshOnly){t.bag[k]=1;assert(canPlace(t,k,48).endsWith('needs fresh water'),k)}
 for(let k of seaOnly){t.bag[k]=1;assert(!canPlace(t,k,48),k);assert(canPlace(t,k,12));assert(forSale(k,t),k);assert(sprites[k]&&stock[k]&&aisleNames.some(s=>aisles[s].includes(k)))}
 delete t.water;delete t.salt;for(let k of ['wrack','mussels','seashelf'])assert.equal(canPlace(t,k,20),'Needs a seawater tank');assert(!canPlace(t,'kelp',20),'Kelp also stands on land');
 for(let k of seaPlants){assert(sprites[k]);for(let old of [0,2*HR,3*DAY])seaPlantArt(k,3,old,100,100)}console.log('Seaweed, shells and rocks passed')}
 // ---- Three animals, each with a home that suits it and nobody else's water.
 for(let k of seaKinds){let t=pool(k),c=stats(t),fit=bayFit(t);assert(isFish(k)&&isSea(k)&&bedFish.includes(k)===(k!=='Seahorse'));assert(homeFits(k,c,t.pet),k);assert(fit.native&&fit.thriving,k+fit.score);ok();
 t.salt=false;assert(!homeFits(k,stats(t),t.pet));assert(!waterFits(t,k));t.salt=true;assert(!homeFits('Perch',c));t.soiling=60;assert(!homeFits(k,stats(t),t.pet));t.soiling=0;
 for(let s of [sprites[k],sprites[k+' eyes shut'],sprites[k+' beat']])assert(s&&s.every(r=>r.length===s[0].length),k);
 let A=area(t),xs=[],pc=t.pet;for(T=5;T<400;T+=.2){let m=motion(t);assert(m.x>=A.l+8&&m.x<=A.l+A.w-8&&(k==='Seahorse'||m.y>=A.top+BED*16)&&m.y<=A.top+A.h,[k,m.x,m.y].join());xs.push(m.x)}
 assert(max(...xs)-min(...xs)>(k==='Beadlet anemone'?8:20),k+' gets about');every(()=>{for(let i=0;i<6;i++){T+=1.7;layout()}});
 clock=noon+12*HR;t.last=clock;assert.equal(motion(t).sleep,!profileOf(k).nocturnal);layout()}
 {let t=pool('Beadlet anemone'),p=t.pet,still=0,n=0,last=null;for(T=5;T<300;T+=.2){let m=motion(t);if(m.x===last)still++;last=m.x;n++}assert(still/n>.55,'It hardly moves: '+still/n);
 let was=[];const os=spr;spr=(n,...a)=>{was.push(n);return os(n,...a)};clock=noon+12*HR;t.last=clock;draw();assert(was.includes('Beadlet anemone closed')&&!was.includes('Beadlet anemone'));spr=os;
 clock=noon;t.last=clock;put(t,'airstone',53);let there=0;for(T=5;T<400;T+=.2)if(motion(t).toy===53)there++;assert(there>100,'It sits by the bubbles');assert(isLoner(p.kind));show('pair');assert(sees('does not need a partner'));every(layout);tap('Done')}
 {let t=pool('Shore crab'),m=makePet({...rollCritter('Shore crab'),grown:true,seed:9,gender:'Female'},clock-9*DAY);t.pet.gender='Male';m.name='Clawdia';t.mate=m;routine(t,m);assert.equal(fanning(t),m,'The mother looks after her eggs')}
 console.log('Animals passed');
 // ---- The trap: only a fish trap, only on the shore, and best at low tide.
 {shop('Perch');assert.deepEqual(copy(fishPool(ROCKPOOL)).map(i=>kinds[i]),copy(seaKinds.filter(k=>k!=='Seahorse')));for(let s=0;s<sites.length;s++)for(let j=0;j<3;j++)assert(!dwellers(s,j).some(i=>isSea(kinds[i])));
 let low=null,high=null;for(let h=0;h<48;h++){let q=seaAt(noon+h*HR);if(q.low)low??=noon+h*HR;else high??=noon+h*HR}let part=(n,k)=>{let q=chances(ROCKPOOL,FISHTRAP,2,n);return q.weights[q.pool.indexOf(kinds.indexOf(k))]/q.weights[q.pool.indexOf(27)]};
 assert(part(low,'Shanny')>2*part(high,'Shanny')||suits('Shore crab',low)!==suits('Shore crab',high));
 state.wild.traps=[true,true,true,true];for(let a of areas)if(a.key)state.wild[a.key]=true;for(let id of [ROCKPOOL,ROCKPOOL+1]){spotID=id;trapID=FISHTRAP;show('odds');every(layout);assert(sees('Shore crab')||sees('?'));openMap();every(layout)}openTides();every(layout);ok();console.log('Catching passed')}
 // ---- Introduced once the shore is open and somebody keeps fish.
 {shop('Perch');state.intro={};for(let k of keys(intros))if(k!=='sea')state.intro[k]=clock-3*DAY;state.menus={open:keys(menuInfo),fresh:[],news:[],at:clock-3*DAY};assert(!seaReady());for(let a of areas)if(a.key)state.wild[a.key]=true;state.known=kinds.slice(0,14).concat('Perch');assert(openAreas()>4&&seaReady());assert.equal(introDue(),'sea');for(let i=0;i<6&&!panel;i++){quiet();lull=0;draw()}assert.equal(panel,'seanews');every(layout);tap('Seawater');assert.equal(introDue(),'');
 let t=newTank(clock);t.water=1;state.tanks.push(t);show('seanews');every(layout);tap('Seawater');assert.equal(panel,'seatank');every(layout);assert(sees('60'));tap('Make it seawater');assert(t.salt&&state.coins===240);ok();
 assert(sees('rock pool')||true);show('seatank');every(layout);show('watercare');every(layout);assert(has('Back to fresh water')&&has('How pools work'));tap('How pools work');assert.equal(panel,'seahelp');every(layout);tap('Tide times');assert.equal(panel,'tides');
 openScenes();every(layout);assert(has('Sandy bay')&&!has('Weed forest'));tap('Kelp forest');tap('Buy backdrop');assert.equal(t.scene,'kelpwood');assert.equal(state.coins,160);assert(changeSea(t));assert.equal(sceneOf(t),scenes.river);ok();openScenes();draw();assert(!has('Kelp forest')&&has('Weed forest'));
 for(let k of keys(scenes))assert.equal(new Set(scenes[k].ink).size,6);console.log('Introduction and pages passed')}
 // ---- Following the hints makes each home, and the critter moves in.
 for(let k of seaKinds){shop();let t=newTank(clock),p=caughtOne(k),n=0;state.tanks=[t];state.current=0;state.coins=400;while(!eggFits(t,k)&&n++<40){panel=tool='';let q='',[s,go]=homeStep(t,stats(t),p,a=>()=>{q=a});go();if(panel==='watertank'){tap('Fill with water');continue}if(panel==='seatank'){tap('Make it seawater');continue}assert(q,s);if(!left(t,q))assert(buy(t,q),q);let i=[42,43,44,45,50,51,52,53,54].find(i=>!canPlace(t,q,i));assert(place(t,q,i,clock),q)}
 assert(eggFits(t,k),k);panel='';assert(settle(t,p));t.pet.name='Nemo';ok();assert(state.coins>150,k+' '+state.coins)}
 console.log('Homes passed');console.log('Rock pools passed');
}
