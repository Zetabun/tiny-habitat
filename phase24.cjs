// Run with node phase24.cjs. The earthworm, the Deep wood, its old stories and the two critters in them, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
// A story that comes true while the game is closed is ready at the next cold start.
assert(sandbox.closed,'A save with a story under way');data=sandbox.closed;const later={...sandbox,closed:undefined};
vm.runInNewContext(src+"\nassert.equal(storageBad,false);assert(state.tales['Moss sprite'].out>0);assert.equal(trailOut(),'Moss sprite');assert(!state.tanks.some(t=>t.tale?.['Moss sprite']));assert(valid(JSON.parse(JSON.stringify(state))));draw();console.log('A trail found while away passed')",later);
function run(){
 // A Moonlit arrival has a different title, so leave that to phase17.cjs.
 moonChance=()=>0;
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
 function caughtOne(kind,o={}){let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);entry(p);return p}
 const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
 const ok=()=>assert(valid(copy(state)),'state is valid');
 function resident(kind,o={}){let t=fresh(),p=caughtOne(kind,{name:'Fern',...o});state.wild.carrier=[];t.pet=p;if(isFish(kind)){t.water=1;if(isSea(kind))t.salt=true}t.step=8;delete p.held;p.feeds=1;p.born=clock-6*DAY;routine(t,p);initLife(p);state.ribbons=[];return t}
 const screens=[[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]],night=noon+11*HR;
 const crab='Hermit crab',near=(a,b,d=.01)=>Math.abs(a-b)<=d,day=(m,d,h=12,min=0)=>new Date(2026,m-1,d,h,min).getTime(),shoreOpen=()=>{state.known=kinds.slice(0,14);for(let a of areas)if(a.key)wildStock()[a.key]=true};
 const quiet=()=>{until=0;if(panel)dismiss();if(state.moon)state.moon.news=[];if(state.menus)state.menus.news=[];state.ribbons=[];zoom=null},every=f=>{for(let [w,h] of screens){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const check=()=>{cardsAt=-9;checkCards()},owned=()=>copy(Object.keys(state.cards?.got||{})).sort(),find=(x,y)=>hits.findLast(h=>x>=h.x&&x<h.x+h.w&&y>=h.y&&y<h.y+h.h);
 const sprite='Moss sprite',drake='Ember drake',row=(a,n)=>Array.from({length:n},(_,i)=>a+i),wood=()=>{state.known=kinds.slice(0,TALES);for(let a of areas)if(a.key)wildStock()[a.key]=true};
 // Run a tank forward in steps, tidying up as a keeper would unless told not to.
 const pass=(t,ms,step=HR,tidy=true)=>{for(let end=clock+ms;clock<end;){clock=Math.min(end,clock+step);if(tidy){t.chores=[];t.soiling=0;for(let a of t.cells)if(a.o)a.weed=a.rot=a.bloom=0}advance(t,clock)}};
 const mossy=()=>{let t=fresh();state.coins=9000;build(t,'moss',0,1,2,3,4,5);build(t,'log',16);t.last=clock;return t};
 const stones=()=>{let t=fresh();state.coins=9000;build(t,'sand',0,1,2,3);build(t,'lamp',0);build(t,'rock',1,5);build(t,'slab',16);t.last=clock;return t};
 const loved=()=>{discover('Sand lizard');entry(caughtOne('Sand lizard',{name:'Sunny'}));state.wild.carrier=[];state.log['Sand lizard'].awards=['Best friend']};
 // ---- Every table knows all 23 species.
 {assert.equal(kinds.length,35);assert.deepEqual(copy(kinds.slice(17,20)),['Earthworm',sprite,drake]);assert.deepEqual(copy(kinds.filter(mythic)),[sprite,drake]);assert.deepEqual(copy(keys(tales)),[sprite,drake]);
 for(let k of kinds){assert(sprites[k]&&sprites[k+' eyes shut']&&relics[k]&&diets[k]&&speciesFacts[k].length===2&&lifeDays[k]&&eggWarmth[k]!=null&&redList[k].length===5&&profileOf(k).acts.length===2,k);assert(sprites[profileOf(k).token],k+' token');assert(eggNeeds(k,stats(newTank(noon))).length,k)}
 for(let k of ['Earthworm long','Worm head','flame','note'])assert(sprites[k],k);assert.equal(new Set(keys(relics).map(k=>relics[k])).size,35)}
 // ---- The earthworm comes to traps by the water, at fair odds.
 {fresh();wood();let id=kinds.indexOf('Earthworm'),best=0,homes=sites.filter(a=>a[3].includes(id)).map(a=>a[0]);assert.deepEqual(copy(homes),['Brook','Moss bog','Bluebell dell']);
 for(let s=0;s<sites.length;s++)for(let j=0;j<3;j++)for(let b=0;b<3;b++)for(let at of [noon,night]){let {pool,weights,rate,sum}=chances(s,j,b,at),i=pool.indexOf(id);if(i>=0){assert(weights[i]>0);best=max(best,rate*weights[i]/sum)}assert(!pool.some(i=>mythic(kinds[i])),'Nobody from a story comes to a trap')}assert(best>10&&best<70,'Best worm odds '+best);
 let t=resident('Earthworm');clock=night;t.pet.name='Wriggle';t.last=clock;build(t,'soil',...row(8,12));build(t,'leaves',9,10);build(t,'moss',11,12,13);t.cells.forEach((a,i)=>{if(i>=8&&i<20){a.w=1;a.dry=clock+9*DAY}});assert(eggFits(t,'Earthworm'));
 for(let i=0;i<12;i++){let at=clock+HR;clock=at;t.pet.food=t.pet.drink=t.pet.fun=90;tend(t,t.pet,at)}
 assert(t.totals.tended>0,'It turns the soil');build(t,'lamp',30);build(t,'lantern',31);build(t,'lamp',32);assert(!eggFits(t,'Earthworm'),'Too bright');ok()}
 // ---- The Deep wood is locked below 14 species, says so, then opens for good reading.
 {fresh();wood();state.known=kinds.slice(0,TALES-1);show('wild');tap('Locked Deep wood');assert(sees('Deep wood')&&sees('Find 14 species to')&&sees('13/14'));openTales();assert.equal(panel,'wild');dismiss();
 let t=mossy();wood();state.known=kinds.slice(0,TALES-1);t.last=clock;pass(t,DAY);assert(!t.tale,'Nothing counts before the wood opens');
 state.known=kinds.slice(0,TALES);show('wild');assert(!has('Locked Deep wood'));assert(sees('old stories'));tap('Deep wood');assert.equal(panel,'tales');assert(sees('Never seen')&&sees('spotless'));ok();show('wild');assert(!sees('has old stories'))}
 // ---- A mossy, spotless home for three days. A mess pauses the count and never undoes it.
 {let t=mossy();wood();pass(t,DAY);assert.equal(t.tale[sprite],DAY);t.chores=[{i:16,name:'Scoop',at:clock}];pass(t,5*HR,HR,false);assert.equal(t.tale[sprite],DAY,'A mess pauses it');openTales(sprite);assert(sees('to clean')&&sees('Kept for 1d'));dismiss();
 pass(t,DAY);assert(t.tale[sprite]>=2*DAY-HR);let m=t.cells.findIndex(a=>a.o==='moss');pack(t,m);let was=t.tale[sprite];pass(t,4*HR);assert.equal(t.tale[sprite],was,'Five moss is not enough');build(t,'moss',m);t.last=clock;
 pass(t,DAY-2*HR);assert(!trailOut());pass(t,4*HR);assert.equal(trailOut(),sprite);assert(!t.tale[sprite]);ok();
 let out=state.tales[sprite].out;pass(t,2*DAY);assert.equal(state.tales[sprite].out,out,'One trail at a time');assert(!t.tale[sprite])}
 // Big steps and small steps agree.
 {let a=[HR,HR/12].map(step=>{let t=mossy();wood();pass(t,20*HR,step);return t.tale[sprite]});assert.equal(a[0],a[1])}
 console.log('Species tables, earthworm, Deep wood and the green folk passed');
 // ---- The old fire needs hot stones and a lizard who is a Best friend.
 {let t=stones();wood();state.known=state.known.filter(k=>k!=='Sand lizard').concat('Toad');pass(t,DAY);assert(!t.tale?.[drake]);openTales(drake);assert(sees('A basking friend')&&!sees('Sand lizard'),'It never names someone you have not met');dismiss();
 loved();t.last=clock;pass(t,DAY-HR);assert(!trailOut());assert.equal(t.tale[drake],DAY-HR);openTales(drake);assert(sees('Best friend')&&sees('Kept for 23h'));dismiss();pass(t,2*HR);assert.equal(trailOut(),drake);ok()}
 // ---- Following a trail always works, is never missed and never skips the carrier.
 {let t=mossy();wood();state.tales={[sprite]:{out:clock,n:0},[drake]:{out:clock,n:2,last:'Male'}};quiet();check();state.cards.news=[];let coins=state.coins;
 let hint=guideStep(t,stats(t));assert(hint[0].includes('Deep wood'),hint[0]);hint[1]();assert.equal(panel,'tales');dismiss();show('wild');assert(sees('Lights in the Deep wood!'));tap('Deep wood');tap('Follow the lights');assert.equal(panel,'trail');
 for(let i=0;i<2;i++){tap('Follow it');assert.equal(trailStep,i,'A light must arrive first');T+=1;tap('Follow it');assert.equal(trailStep,i+1)}T+=1;tap('Say hello');
 assert.equal(panel,'catch');assert(sees('You met a moss sprite!'));assert.equal(carried().length,1);let p=carried()[0],first=p.gender;assert.equal(p.kind,sprite);assert(met(sprite));assert.equal(state.coins,coins+25);assert.equal(state.tales[sprite].out,0);assert.equal(state.tales[sprite].n,1);assert(!meetTale(sprite),'Only once for each trail');ok();dismiss();
 for(let i=0;i<4;i++){state.tales[sprite].out=clock;state.wild.carrier=[];assert(meetTale(sprite));assert.notEqual(carried()[0].gender,first,'The next can pair with the last');first=carried()[0].gender}
 dismiss();state.wild.carrier=[];while(!carrierFull())caughtOne('Snail');assert(!meetTale(drake));followTrail(drake);assert.notEqual(panel,'trail');assert(state.tales[drake].out,'It waits for room');state.wild.carrier=[];assert(meetTale(drake));assert.equal(carried()[0].gender,'Female');assert(sees('You met an ember drake!'));ok()}
 // ---- Each can live here: home, job, sleep, pairs and eggs.
 {for(let [k,make] of [[sprite,mossy],[drake,stones]]){let t=make();wood();let p=caughtOne(k,{name:'Pip'});state.wild.carrier=[];homeWith(t,p,clock);p.name='Pip';p.born=clock-6*DAY;t.step=8;assert(eggFits(t,k),k);
 let at=profileOf(k).nocturnal?night:noon;clock=at;t.last=at;t.soiling=30;t.chores=[];tend(t,p,at+HR);assert.equal(t.totals.tended,1,k);assert(t.soiling<30,k);
 for(let a of [-1,0,1])for(T=0;T<4;T+=.3){let m={...motion(t,clock),action:a,sleep:false,flip:T%2>1};specialArt(t,m,X,Y,1)}T=5;
 assert(!mythic('Frog'));let q=copy(state);assert(valid(q));restoreWorld(q)}}
 // ---- Folklore is never dressed up as science.
 {resident('Frog');state.known=kinds.slice();for(let k of [sprite,drake]){openRed(k,'status');assert(sees('Only in stories')&&sees('Not on the Red List')&&!sees('Least concern'));dismiss();state.known=kinds.filter(a=>a!==k);detail=k;show('detail');assert(!sees(k)&&sees('Never comes to a trap'));tap('Its story');assert.equal(panel,'tales');assert.equal(taleKind,k);dismiss();state.known=kinds.slice()}
 openRed('Earthworm','status');assert(sees('Not evaluated')&&!sees('Not on the Red List'));dismiss();
 state.known=kinds.slice(0,3);detail=sprite;show('detail');assert(sees('Find 14 species'));dismiss();
 state.known=kinds.filter(k=>!mythic(k));let g=nextGoal();assert(g.s.includes('Deep wood')||!g.s.includes('Find all'),g.s)}
 // ---- Saves. Older ones know nothing of this, and nonsense is refused.
 {let t=mossy();wood();pass(t,HR);let s=copy(state);delete s.tales;for(let t of s.tanks)delete t.tale;assert(valid(s));
 for(let bad of [{tales:[]},{tales:{Frog:{out:0,n:0}}},{tales:{[sprite]:{out:-1,n:0}}},{tales:{[sprite]:{out:0,n:1.5}}},{tales:{[sprite]:null}},{tales:{[sprite]:{out:0,n:0,last:'Cat'}}}])assert(!valid({...copy(state),...bad}),JSON.stringify(bad));
 for(let bad of [[],{Frog:1},{[sprite]:-1},{[sprite]:4*DAY}]){let q=copy(state);q.tanks[0].tale=bad;assert(!valid(q),JSON.stringify(bad))}
 state.tales={[sprite]:{out:5,n:1,last:'Male'}};ok()}
 console.log('The old fire, trails, homes, folklore labels and saves passed');
 // ---- Every new page fits every screen.
 every(()=>{let t=mossy();wood();for(let k of [sprite,drake]){for(let set of [()=>{delete state.tales;t.tale={}},()=>{t.tale={[sprite]:2*DAY+23*HR,[drake]:HR};t.chores=[{i:16,name:'Mould',at:clock}]},()=>{state.tales={[k]:{out:clock,n:0}}},()=>{discover(k);state.tales[k].n=3}]){set();openTales(k);layout();show('wild');layout()}followTrail(k);for(trailStep=0;trailStep<3;trailStep++)for(let d of [0,.4,2]){trailAt=T-d;layout()}trailStep=0;dismiss();state.wild.carrier=[];quiet()}
 state.known=kinds.slice();for(let k of kinds.slice(17,20)){for(let p of ['detail']){detail=k;show(p);layout()}openRed(k,'status');layout();dismiss()}for(bookPage=0;bookPage<4;bookPage++){tab=0;show('book');layout()}bookPage=0;show('changes');layout();dismiss()});
 // Mini-games for the three newcomers start and draw.
 for(let k of kinds.slice(17,20)){let t=resident(k);t.pet.fun=30;dismiss();startGame('sport');assert(game,k);for(let i=0;i<40;i++){T+=.2;draw()}game=null;dismiss();ok()}
 console.log('Every size and the new games passed');
 // For the cold start above: two days and 23 hours already kept, and the shop shut for five hours.
 {let t=mossy();wood();t.tale={[sprite]:3*DAY-HR};t.last=clock;globalThis.closed=JSON.stringify(state)}
}
