// Run with node phase630.cjs. What rare plants lead to: Field book pages, graphs, cards, Moonlit blooms, pressed flowers, seed for the town, and saves
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){},toDataURL:()=>"data:image/png;base64,AA"};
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
 function caught(kind,o={}){let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);discoverKind(p,clock);entry(p);return p}
 const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
 const ok=()=>assert(valid(copy(state)),'state is valid');
 function resident(kind,o={}){let t=fresh(),p=caught(kind,{name:'Fern',...o});state.wild.carrier=[];t.pet=p;if(isFish(kind)){t.water=1;if(isSea(kind))t.salt=true}t.step=8;delete p.held;p.feeds=1;p.born=clock-6*DAY;routine(t,p);initLife(p);state.ribbons=[];return t}
 const every=f=>{for(let [w,h] of [[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]]){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const log=kind=>(state.log??={})[kind]??={first:clock-60*DAY,traits:[],seen:[],stages:[],pics:[],relics:[],awards:[]};
 const all=(n,k)=>[...Array(n).keys()].map(k||(i=>i)),same=x=>()=>x;
 function outside(n=9){let t=resident('Snail');t.pet=null;state.coins=500;openYard();delete state.yard.pace;dismiss();state.yard.plots.forEach((p,i)=>{if(!wildPlots.includes(i)&&n-->0){p.n=3;(state.yard.dug??=[]).push(i)}});state.yard.tier=state.yard.tierSeen=gardenTier();state.yard.find=null;return t}
 const hide=(kind='Cricket',plot=5,more={})=>{state.yard.find={plot,at:'cut',critter:{...rollCritter(kind,0),...more}}};
 const days=n=>{clock+=n*DAY},plants=()=>state.yard.beds.plants,rich=()=>JSON.stringify([state.coins,state.yard.basket,tank()?.bag]);
 const settle=k=>{let q=plants()[k];while(q.s<3){state.yard.used=0;assert(tendRare(k,rarePlants[k][7][q.s][0],clock),k);clock+=rarePlants[k][3]*DAY;growBeds()}return q};
 const flower=(k,ago=20,sent=0,more={})=>{let q=bedBook().plants[k]={plot:bedPlots[rareIds.indexOf(k)],s:3,at:clock-DAY,fed:false,met:true,sent,f:clock-ago*DAY,sends:all(sent,i=>clock-(ago-3-i*3)*DAY),...more};return q};
 const plain=k=>{let q=plants()[k];for(let i=0;i<9999&&moonBloom(k);i++)q.f-=1000;assert(!moonBloom(k))},moonly=k=>{let q=plants()[k];for(let i=0;i<9999&&!moonBloom(k);i++)q.f-=1000;assert(moonBloom(k))};
 // Lists agree, and every letter used has a shape.
 {assert.deepEqual([...plantIds],[...rareIds]);assert.equal(new Set(cardIds).size,cardIds.length);assert.deepEqual(copy(cardIds.slice(248,257)),[...copy(rareIds).map(k=>'plant:'+k),'star:rareplants']);
 for(let k in townFlowers)assert(sprites[k],k);for(let ch of [...Object.values(townFlowers),...townSpots].flat().filter(a=>typeof a==='string').join(''))assert(F[ch],'No letter for '+ch);
 for(let [k,rows] of [...rareIds,...keys(townFlowers)].map(k=>[k,sprites[k]]))assert(rows.every(r=>r.length===rows[0].length),k+' is ragged');console.log('Lists passed')}
 // The book: no Plants tab before the beds, and an old save that opens on it lands on Critters.
 {resident('Snail');tab=0;show('book');assert(!has('Plants'));tab=3;draw();assert.equal(tab,0);outside(9);tab=0;show('book');tap('Plants');assert(sees('0 of 8 in flower'));every(layout);tap('Mystery plant 1');assert.equal(panel,'book');
 rareIds.slice(0,5).forEach((k,i)=>flower(k,20,i%4));moonly('scabious');plain('globeflower');assert(sees('5 of 8 in flower'));every(layout);for(let s of ['Critters','Notes','Guide','Plants']){tap(s);every(layout)}
 tap('Globeflower page');assert.equal(panel,'rareplant');every(layout);tap('Your plant');every(layout);assert(sees('First flower')&&sees('Each new flower has a 1 in 20 chance'));tap('Graph');assert.equal(panel,'plantstory');every(layout);tap('About it');tap('Card');assert.equal(panel,'cardhint');every(layout);
 for(let k of rareIds){if(!plants()[k])flower(k,30,3);for(let t of [0,1]){rareID=k;plantTab=t;show('rareplant');every(layout)}}ok();console.log('Field book passed')}
 // Graphs: a real start, a fall without help, and a steady climb with three patches. No coins.
 {outside();for(let k of rareIds){flower(k,60,0);plain(k);let s=plantStory(k),base=storyStart[rarePlants[k][2]];assert.equal(s.line(s.start),base);assert(k==='ladysSlipper'?s.line(clock)===base:s.line(clock)<base,k);
 flower(k,60,3);let q=plantStory(k),last=0;for(let i=0;i<=60;i++){let v=q.line(clock-(60-i)*DAY);if(i>3)assert(v>=last-1e-9,k+' never falls after help');last=v;assert(v>=.08&&v<=5.95)}assert(last-q.lone(clock)>2.5,k);assert(plantBand(k)>storyBand(base)+1,k)}
 let had=rich();openPlantStory('marshMarigold');every(layout);assert(sees('Thriving'));tap('Earlier');assert(sees('Wild patch 3 of 3'));tap('Earlier');tap('Earlier');assert(sees('Wild patch 1 of 3'));tap('Earlier');tap('Later');draw();let g=hits.find(h=>h.label.startsWith('Plant graph'));for(let i=0;i<=g.w;i+=7){g.fn(g.x+i);draw()}g.fn();every(layout);assert.equal(rich(),had);
 delete plants().scabious;assert.equal(openPlantStory('scabious'),undefined);assert.notEqual(rareID,'scabious');plants().scabious={plot:bedPlots[1],s:1,at:clock,fed:false,met:false,sent:0};rareID='scabious';plantTab=1;show('rareplant');tap('Graph');assert.equal(panel,'rareplant');ok();console.log('Graphs passed')}
 // Moonlit: one flower in twenty, decided by the first flower's time, for good, and worth nothing but the look.
 {outside();let n=0,hits1=0,at0=0;for(let i=0;i<4000;i++){let k=rareIds[i%8];flower(k,0,0,{f:clock-i*7919000-3*DAY});let m=moonBloom(k,plants()[k].f);hits1++;if(m)at0++;let by=moonBloom(k,plants()[k].f+59*DAY);if(by)n++;assert.equal(moonBloom(k,plants()[k].f+59*DAY),by)}
 let one=at0/hits1,twenty=n/4000,want=1-.95**20;assert(abs(one-.05)<.012,'One in twenty, not '+one);assert(abs(twenty-want)<.04,twenty+' in 20 flowers, not '+want);console.log('Moonlit rate passed, '+(one*100).toFixed(1)+'% a flower, '+round(twenty*100)+'% in two months');
 let q=flower('globeflower',90,3);moonly('globeflower');let when=moonBloom('globeflower'),had=rich();{let beds=state.yard.beds,luck=moonChance(),find=findChance();delete state.yard.beds;assert.equal(moonChance(),luck);assert.equal(findChance(),find);state.yard.beds=beds}assert(freshGlow('globeflower'));assert(bedCalls()>0);assert(rareTip()[0][0].includes('glowing'));openRarePlot(q.plot);assert(q.glow);assert(!freshGlow('globeflower'));every(layout);assert(sees('Moonlit bloom'));
 let s=copy(state);assert(valid(s));state=s;days(30);assert.equal(moonBloom('globeflower'),when,'It stays Moonlit');assert.equal(rich(),had);dismiss();clock=new Date(2026,11,26,23).getTime();for(let i=0;i<20;i++){T+=.37;draw()}clock=noon;console.log('Moonlit passed')}
 // Cards come with each first flower, and all eight bring the set card and the pressed flowers.
 {outside();state.known=copy(kinds.slice(0,3));state.menus=undefined;let coins=()=>state.coins,had;state.slots=2;rareIds.slice(0,7).forEach(k=>flower(k,20,1));flower('ladysSlipper',5,0,{met:false});panel='';cardsAt=-9;cardBook();had=coins();checkCards();assert(hasCard('plant:marshMarigold'));assert(!hasCard('plant:ladysSlipper'));assert(!hasCard('star:rareplants'));assert.equal(pieceOwned('pressed'),0);
 openRarePlot(plants().ladysSlipper.plot);dismiss();T+=1;cardsAt=-9;checkCards();assert(hasCard('plant:ladysSlipper')&&hasCard('star:rareplants'));assert.equal(coins(),had,'Cards pay nothing');assert.equal(pieceOwned('pressed'),1);
 cardPage=plantPage();show('cards');assert(sees('Rare plants'));every(layout);for(let id of cardIds.slice(248,257)){openCard(id);every(layout);assert.equal(pageOf(id),plantPage())}for(let k of rareIds)assert(wrap(rarePlants[k][6],128).length<=4,k+' card text');for(cardPage=0;cardPage<cardPages();cardPage++){show('cards');layout()}
 state.cards.got={};state.cards.news=[];for(let k of ['plant:marshMarigold','star:rareplants']){cardID=k;show('cardhint');every(layout)}state.yard.beds.plants={};cardID='plant:scabious';draw();assert(sees('Mystery card'));cardPage=plantPage();show('cards');every(layout);
 rareIds.forEach(k=>flower(k,20,1));show('rareplants');every(layout);tap('Hang the flowers');assert.equal(scene,'floor');draw();assert.equal(onShow('pressed'),1);ok();let bad=copy(state);bad.yard.beds.plants.scabious.met=false;assert.equal(pieceOwned('pressed',bad),0);show('rareplants');assert(has('Pressed flowers'));usePiece({k:'pressed',x:0,y:-1});assert.equal(panel,'book');assert(sees('in flower'));console.log('Cards and pressed flowers passed')}
 // Seed for the town: one gift a day, news three days later, then the second place. Only visits are earned.
 {outside(0);assert(!townOpen());assert.equal(townCall(0),null);outside(3);assert(townOpen());tank().pet=caught('Snail',{name:'Fern'});state.wild.carrier=[];let had=rich(),given=0,heard=0,reg=copy(shopData().regulars);
 for(let d=0;d<200&&heard<12;d++){for(let id=0;id<6;id++){let a=townCall(id);if(!a)continue;let was=shopData().regulars[id];openTownCall(id);every(layout);if(a.news){assert.equal(panel,'seednews');heard++;assert.equal(townCall(id)?.news,townCall(id)?false:undefined)}
 else{assert.equal(panel,'seedgift');let [,want]=townSpots[a.i],list=townChoices(a.i);assert.equal(list.length,3);assert.equal(new Set(list).size,3);assert(list.includes(want));for(let k of list)if(k!==want){tap('Give '+townFlowers[k][0]);assert.equal(townAt(a.i),0)}every(layout);assert.equal(shopData().regulars[id],was);tap('Give '+townFlowers[want][0]);assert(townAt(a.i));assert.equal(shopData().regulars[id],was+1);assert.equal(giveSeed(want),false);every(layout);given++;for(let o=0;o<6;o++)assert(townCall(o)?.news!==false,'One gift a day')}ok()}
 show('town');layout();days(1)}
 assert.equal(given,12);assert.equal(heard,12);assert.equal(townCount(),12);assert.equal(rich(),had,'No coins and no items');assert.equal(shopData().regulars.reduce((a,b)=>a+b,0),reg.reduce((a,b)=>a+b,0)+12);every(layout);for(let i=0;i<12;i++){townSpot=i;show('seednews');every(layout)}ok();console.log('Town passed')}
 // At the counter: a story comes first, then flowers, and nothing at all before the garden has pots.
 {outside(3);tank().pet=caught('Snail',{name:'Fern'});state.wild.carrier=[];tank().pet.feeds=1;for(let id=0;id<6;id++){shopData().regulars[id]=1;visitResult={id,pay:9};show('visitor');every(layout);assert(has('What is it?'),id);tap('What is it?');assert.equal(panel,'seedgift');dismiss()}
 shopData().regulars[0]=2;visitResult={id:0,pay:9};show('visitor');if(yarnReady(0)){assert(has('Listen'));assert(!has('What is it?'))}state.yard=undefined;show('visitor');assert(!has('What is it?'));visitResult=null;console.log('Counter passed')}
 // Saves from 0.62 load and get sensible dates. Damaged ones are refused.
 {outside();bedBook().plants={scabious:{plot:3,s:3,at:clock-DAY,fed:false,met:true,sent:2}};assert(valid(copy(state)));growBeds();let q=plants().scabious;assert.equal(q.f,clock-DAY-2*RIPEN);let d=plantSends('scabious');assert.equal(d.length,2);assert(d[0]<d[1]&&d[0]>=q.f);openPlantStory('scabious');every(layout);days(3);assert(sendRare('scabious'));assert.equal(q.sends.length,3);ok();
 for(let f of [q=>q.f=-1,q=>q.f='x',q=>q.glow=1,q=>q.sends=[1],q=>q.sends='no',q=>q.s=2]){let c=copy(state);f(c.yard.beds.plants.scabious);assert(!valid(c),f.toString())}
 townBook();ok();for(let f of [g=>g.at.pop(),g=>g.at[0]=-1,g=>g.told[0]=true,g=>g.told[0]=1,g=>g.day=3]){let c=copy(state);f(c.yard.town);assert(!valid(c),f.toString())}{let c=copy(state);delete c.yard.beds;assert(valid(c));c.yard.town.day=9;assert(!valid(c))}
 clock-=60*DAY;growBeds();assert(plants().scabious.f<=clock);draw();ok();console.log('Saves passed')}
 console.log('Phase 63 passed');
}
