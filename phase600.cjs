// Run with node phase600.cjs. Garden life: who hides there, taking one in or leaving it, garden bait, the two pots and what grows in them, and the messages and help that explain it all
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
 function outside(n=9){let t=resident('Snail');t.pet=null;state.coins=500;openYard();delete state.yard.pace;dismiss();state.yard.plots.forEach((p,i)=>{if(!wildPlots.includes(i)&&n-->0)p.n=3});state.yard.find=null;return t}
 const hide=(kind='Cricket',plot=5,more={})=>{state.yard.find={plot,at:'cut',critter:{...rollCritter(kind,0),...more}}};
 // Nobody on the first visit, one for certain on the next day, then at most one a day, fixed for that day.
 {resident('Snail');openYard();assert.equal(state.yard.look,dateKey(clock));assert.equal(state.yard.find,null);dismiss();workPlot(0);clock+=DAY;openYard();let f=state.yard.find;assert(f,'The second day is certain');let was=JSON.stringify(f);for(let i=0;i<20;i++){changeView('home');openYard()}assert.equal(JSON.stringify(state.yard.find),was);
 let kept=copy(state);assert(valid(kept));leaveBe();for(let i=0;i<20;i++){changeView('home');openYard();assert.equal(state.yard.find,null,'One a day')}ok();console.log('First finds passed')}
 // Who hides depends on where, and the chance on the wild corner and the season.
 {let r=rng(9),rnd=()=>r(1e6)/1e6,count=(wild,month)=>{outside(4);clock=new Date(2027,month,12,13).getTime();let n=0;state.yard.found=1;state.yard.done=1;wildPlots.forEach((j,q)=>{state.yard.plots[j]={n:q<wild?0:1,at:clock-9*DAY}});for(let d=0;d<1500;d++){state.yard.look='x';hideCritter(clock,rnd);let f=state.yard.find;if(f){n++;assert(yardDwellers[yardJob(f.plot)].includes(f.critter.kind));assert.equal(f.at,yardJob(f.plot));if(d<40)ok()}}return n/1500};
 let none=count(0,6),full=count(3,6),cold=count(3,0);assert(abs(none-.25)<.05,none);assert(abs(full-.55)<.05,full);assert(abs(cold-.275)<.05,cold);
 outside();state.yard.plots.forEach(p=>p.n=3);state.yard.look='x';hideCritter(clock,same(0));assert.equal(state.yard.find,null,'Nowhere to hide');ok();console.log('Chances passed')}
 // A find can be taken in or left. Its plot shows it first, and work there waits.
 {for(let kind of Object.keys(dwellerFacts)){outside();state.known=['Snail'];let c=state.coins;hide(kind);every(layout);assert(!hits.some(h=>h.label.includes('undefined')));let spot=hits.filter(h=>h.label==='See who is hiding');assert.equal(spot.length,1);tap('See who is hiding');assert.equal(panel,'yardfind');every(layout);
 tap('Take it in');assert.equal(carried().length,1);let p=carried()[0];assert(p.yard&&p.kind===kind);assert.equal(state.yard.find,null);assert.equal(state.coins-c,kind==='Snail'?0:25);assert.equal(panel,kind==='Snail'?'critter':'catch');every(layout);ok();
 // Letting it go again pays nothing. One from a trap still pays 8.
 c=state.coins;assert(setFree(p));assert.equal(state.coins,c);ok()}
 outside();let p=makePet(rollCritter('Snail'),clock);bringHome(p,clock,'Hi');let c=state.coins;setFree(p);assert.equal(state.coins,c+8);
 outside();state.known=['Snail'];hide('Cricket');tap('See who is hiding');tap('Take it in');tap('Back to the garden');assert.equal(scene,'yard');assert.equal(panel,'');
 outside();hide();tap('See who is hiding');tap('Leave it be');assert.equal(state.yard.find,null);assert.equal(carried().length,0);assert.equal(panel,'');ok();
 // A full carrier keeps it waiting.
 outside();hide();while(!carrierFull())bringHome(makePet(rollCritter('Snail'),clock),clock,'Hi');show('yardfind');every(layout);assert.equal(scoopUp(),false);assert(state.yard.find);tap('Open the carrier');assert.equal(panel,'carrier');ok();
 for(let m of [{moonlit:true},{grown:true},{grown:false,aged:0}]){outside();hide('Snail',2,m);show('yardfind');every(layout);ok()}console.log('Finds passed')}
 // A garden find is an ordinary critter: it can move in, be named and saved.
 {let t=outside();hide('Snail');let p=scoopUp();assert(p);build(t,'soil',26,27,28,34,35,36);build(t,'leaves',27);for(let i of [26,27,28,34,35,36])t.cells[i].w=3;assert(eggFits(t,'Snail'));moveIn(t,p);assert.equal(t.pet,p);clock+=3*DAY;advance(t,clock);ok();console.log('Moving in passed')}
 // Bait: one a day over both kinds, and only with the tool.
 {outside(0);let a=insectary(),plot=all(12).find(i=>yardJob(i)==='cut');workPlot(plot);assert.deepEqual([...a.caught],[0,0,0]);a.gear=[true,true,false];workPlot(all(12).find(i=>yardJob(i)==='cut'));assert.deepEqual([...a.caught],[0,1,0]);let log=all(12).find(i=>yardJob(i)==='cut');workPlot(log);assert.deepEqual([...a.caught],[0,1,0]);clock+=DAY;let q=all(12).find(i=>yardPlan[i][1]==='lift');state.yard.plots[q].n=1;workPlot(q);assert.deepEqual([...a.caught],[1,1,0]);ok();console.log('Bait passed')}
 // Pots: they open with the garden, need something growing wild, and take their time.
 {outside(2);assert(!potsOpen());assert(!has('Empty pot 1'));outside(3);assert(potsOpen());every(layout);tap('Empty pot 1');assert.equal(panel,'potting');every(layout);for(let k of Object.keys(potPlants)){tap(furnishings[k][0]);every(layout)}tap('Teasel');tap('Pot it up');assert.equal(state.yard.pots[0].k,'teasel');assert.equal(panel,'');assert(!potUp(0,'foxglove'),'Already full');
 for(let h of [0,20,30,60,71]){clock=state.yard.pots[0].at+h*HR;assert(!liftPot(0));every(()=>{layout();show('potting');layout();dismiss()})}
 clock=state.yard.pots[0].at+POTTIME;assert(potReady(0));assert(navCalls().has('Garden'));assert.equal(potTip().length,1);let c=state.coins;tap('Teasel is ready');every(layout);tap('Lift it out');assert.equal(yardHas('teasel'),1);assert.equal(state.yard.pots[0],null);assert.equal(state.coins,c);assert(!liftPot(0));
 state.yard.pots[1]={k:'teasel',at:0};state.yard.basket.teasel=basketMost();assert(!liftPot(1));assert(state.yard.pots[1]);
 outside();wildPlots.forEach(i=>state.yard.plots[i].n=1);assert(!potUp(0,'teasel'));wildPlots.forEach(i=>state.yard.plots[i].n=0);assert(potUp(0,'teasel'));ok();console.log('Pots passed')}
 // What grows there is used, never sold, and feeds who it says.
 {let t=outside();build(t,'soil',...all(20));for(let k of Object.keys(potPlants)){assert(giftOnly.includes(k)&&gathered.includes(k));state.yard.basket[k]=1;let c=state.coins;assert(!buy(t,k));assert(![0,1,2,3].some(i=>aisleItems(i).includes(k)));scene='home';openSupplies(k);every(layout);assert(!hits.some(h=>h.label.startsWith('Sell')));let was=stats(t);assert(place(t,k,9,clock));let s=stats(t);for(let [e,n] of Object.entries(furnishings[k][2]))assert.equal(s[e]-was[e],n,k);assert(leafy(t.cells[9]));for(let d=0;d<6;d++){clock+=DAY;advance(t,clock);draw()}place(t,'pack',9,clock);assert.equal(yardHas(k),1);assert.equal(t.bag[k],0);assert.equal(state.coins,c);assert(tw(stock[k][0])<=50,k);ok()}
 state.yard.basket=Object.fromEntries(gathered.map(k=>[k,2]));show('gathered');every(layout);assert(sees('Grown here'));
 fillTank(t);state.yard.basket.teasel=1;assert(canPlace(t,'teasel',42),'Not under water');console.log('Plants passed')}
 // Saves, old and broken.
 {outside();hide('Snail');potUp(0,'foxglove');potUp(1,'wildBerry');let good=copy(state);assert(valid(good));for(let f of [s=>s.yard.find.plot=12,s=>s.yard.find.at='dig',s=>s.yard.find.critter.kind='Frog',s=>s.yard.find.critter.stats=[99],s=>s.yard.find.critter=null,s=>s.yard.pots=[null],s=>s.yard.pots[0].k='temple',s=>s.yard.pots[0].at=1.5,s=>s.yard.found=-1,s=>s.yard.look=4]){let s=copy(good);f(s);assert(!valid(s),String(f))}
 let s=copy(good);for(let k of ['find','pots','look','found','grown'])delete s.yard[k];for(let t of s.tanks)for(let k in potPlants)delete t.bag[k];assert(valid(s),'A save from before garden life');console.log('Saves passed')}
 // Messages: one at a time, critters first, each answered once. The strip never covers what it points to.
 {let find=yardNotes.find[0],pots=yardNotes.pots[0],strip=()=>hits.find(h=>h.label===find||h.label===pots),apart=(a,b)=>a.x+a.w<=b.x||b.x+b.w<=a.x||a.y+a.h<=b.y||b.y+b.h<=a.y;
 for(let plot of all(12)){outside(3);hide('Snail',plot);every(()=>{layout();let n=hits.filter(h=>h.label===find||h.label===pots);assert.equal(n.length,1);assert.equal(n[0].label,find);let [x,y]=plotPoint(plot);assert(apart(n[0],{x:x-14,y:y-8,w:28,h:18}),'Covers plot '+plot+' '+innerWidth);assert(hits.some(h=>h.label==='Back to the shop'&&apart(h,n[0])))})}
 tap(find);assert.equal(panel,'yardfind');draw();assert(!strip());tap('Leave it be');assert(has(pots));assert(!has(find));every(()=>{layout();for(let h of hits.filter(h=>h.label.startsWith('Empty pot')))assert(apart(h,strip()))});tap(pots);assert.equal(panel,'potting');dismiss();draw();assert(!strip());ok();
 hide();draw();assert(!strip(),'Told once');
 // Tapping the thing itself answers it as well.
 outside(3);hide();tap('See who is hiding');dismiss();draw();assert(has(pots));tap('Empty pot 2');assert.equal(potID,1);dismiss();draw();assert(!strip());ok();
 // Nothing to say before anything is there, or to someone who already knows.
 outside(0);draw();assert(!strip());outside(3);state.yard.found=2;state.yard.pots=[null,null];hide();draw();assert(!strip());
 let s=copy(state);for(let bad of [4,{crow:true},{find:1}]){s.yard.told=bad;assert(!valid(s),JSON.stringify(bad))}delete s.yard.told;assert(valid(s));console.log('Messages passed')}
 // Help: always there in the garden, and it says what opens the pots and the crows.
 {outside(0);tap('Garden help');assert.equal(panel,'yardhelp');every(layout);assert(sees('Clear 3 plots'));assert(sees('Clear 6 plots'));tap('Done');assert.equal(scene,'yard');outside(9);state.coins=9999999;every(()=>{draw();let q=hits.find(h=>h.label==='Garden help');assert(q.x>=26+tw(state.coins),'Clear of the coins');assert(!hits.some(h=>h!==q&&h.x<q.x+q.w&&q.x<h.x+h.w&&h.y<q.y+q.h&&q.y<h.y+h.h))});show('yardhelp');every(layout);assert(sees('Put out food'));assert(!sees('Clear 6'));scene='home';dismiss();assert(!has('Garden help'));ok();console.log('Help passed')}
 console.log('Phase 60 passed');
}
