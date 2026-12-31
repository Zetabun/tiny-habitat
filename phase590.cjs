// Run with node phase590.cjs. The crows: when they come, trust, one meal a day, their finds, treasures and tank gifts, using the script shipped in index.html.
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
 const all=(n,k)=>[...Array(n).keys()].map(k||(i=>i));
 function outside(n=9){let t=resident('Snail');t.pet=null;state.coins=500;openYard();delete state.yard.pace;dismiss();state.yard.plots.forEach((p,i)=>{if(!wildPlots.includes(i)&&n-->0){p.n=3;(state.yard.dug??=[]).push(i)}});state.yard.tier=state.yard.tierSeen=gardenTier();return t}
 const same=x=>()=>x;
 // They wait until there is open ground, say so once, and a first visit explains them.
 {outside(CROWPLOTS-1);assert(!crowsCome());assert.equal(crowTip().length,0);assert(!has('Meet the crows'));outside(CROWPLOTS);assert(crowsCome());assert.equal(crowTip().length,1);crowTip()[0][1]();assert.equal(scene,'yard');assert.equal(panel,'crows');assert.equal(crowTip().length,0);every(layout);assert(sees('Wary'));assert(sees('mealworms once a day'));dismiss();tap('Meet the crows');assert.equal(panel,'crows');ok();console.log('Arrival passed')}
 // One meal a day, trust grows with days fed, and days missed cost nothing.
 {outside();show('crows');tap('Put out mealworms');assert.equal(state.crows.fed,1);assert.equal(panel,'');show('crows');tap('Fed today');assert.equal(state.crows.fed,1);assert(!feedCrows());let names=[];for(let d=0;d<30;d++){clock+=DAY;takeGift();assert(feedCrows(clock,same(.99)));assert(!feedCrows());let n=crowNames[crowLevel()];if(names.at(-1)!==n)names.push(n);ok()}
 assert.deepEqual([...names],['Wary','Curious','Familiar','Friends','Family']);assert.equal(flock(),5);clock+=200*DAY;assert.equal(crowNames[crowLevel()],'Family');assert(feedCrows(clock,same(.99)));for(let n of [0,3,7,14,28]){state.crows.fed=n;every(()=>{show('crows');layout();dismiss();layout()})}ok();console.log('Trust passed')}
 // A find takes hours, is decided when the food goes out, and waits for as long as it needs to.
 {outside();assert(feedCrows(clock,same(0)));let q=state.crows,g=copy(q.wait);assert.equal(g.t,'treasure','The first find is a treasure');assert(q.due>clock&&q.due<=clock+HR);assert.equal(crowGift(),null);assert(!has('See what the crows left'));clock=q.due;assert(crowGift());assert.equal(crowTip().length,1);assert(navCalls().has('Garden'));every(layout);clock+=30*DAY;assert.deepEqual(copy(crowGift()),g);
 tap('See what the crows left');assert.equal(panel,'crowgift');every(layout);assert(q.got[g.id]);assert.equal(q.wait,null);tap('Treasures');assert.equal(panel,'treasures');every(layout);tap('The crows');dismiss();assert.equal(takeGift(),null,'Only once');
 // Food can go out again while a find is still on its way, but that never adds a second one.
 clock+=DAY;feedCrows(clock,same(0));let due=q.due;clock+=1000;q.day='';feedCrows(clock,same(0));assert.equal(q.due,due);ok();console.log('Finds passed')}
 // Each kind of find gives what it says.
 {for(let g of [{t:'coins',n:7},{t:'coins',n:25},{t:'twig',id:'twigs'},...Object.keys(crowGifts).map(id=>({t:'tank',id})),...trinkets.map(a=>({t:'treasure',id:a[0]}))]){let t=outside();crowBook();state.crows.wait=copy(g);state.crows.due=clock;state.yard.basket={};let c=state.coins;ok();tap('See what the crows left');assert.equal(state.coins-c,g.n||0);if(g.id&&g.t!=='treasure')assert.equal(yardHas(g.id),1);every(layout);ok();tap('Thank you!')}
 {outside();state.yard.basket={twigs:basketMost()};crowBook().wait={t:'twig',id:'twigs'};state.crows.due=1;takeGift();assert.equal(yardHas('twigs'),basketMost())}console.log('Every find passed')}
 // Tank gifts are placed for free, go back to the basket, and are never for sale in either direction.
 {let t=outside();build(t,'soil',...all(20));for(let k of Object.keys(crowGifts)){state.yard.basket[k]=1;let c=state.coins;assert(!buy(t,k));assert(!aisleItems(3).includes(k),k+' is not in the shop');assert(ownedItems(t).includes(k));scene='home';openSupplies(k);every(layout);assert(!hits.some(h=>h.label.startsWith('Sell')));assert(place(t,k,9,clock),k);assert(t.cells[9].picked);assert(tw(stock[k][0])<=40,k);let s=stats(t);for(let [e,n] of Object.entries(furnishings[k][2]))assert(s[e]>=n);place(t,'pack',9,clock);assert.equal(yardHas(k),1);assert.equal(t.bag[k],0);assert.equal(state.coins,c);ok()}
 show('gathered');every(layout);assert(sees('from the crows'));dismiss();
 t=outside();state.yard.basket={marble:2,toyBoat:1};fillTank(t);assert(t.water);state.coins=900;assert(!canPlace(t,'marble',42),canPlace(t,'marble',42));place(t,'marble',42,clock);assert(t.cells[42].picked);every(()=>{scene='home';layout()});ok();console.log('Tank gifts passed')}
 // Over a year of daily visits: everything turns up, gifts stop at their share, and coins stay small.
 {let r=rng(5),days=[],coins=[],early=[];for(let run=0;run<30;run++){outside();let q=crowBook(),done=0,c0=0;for(let d=1;d<=365;d++){clock+=DAY;let g=takeGift();if(g?.t==='treasure'&&!done&&treasureCount()===12)done=d;assert(Object.values(q.took).every(n=>n<=GIFTSHARE));feedCrows(clock,()=>r(1e6)/1e6);if(d===14)c0=q.coins}assert(done);assert.equal(q.took.crowNest,1);assert.equal(gathered.slice(4).reduce((n,k)=>n+yardHas(k),0),11);days.push(done);coins.push(q.coins/365);early.push(c0/14);ok()}
 console.log('Treasures done after',Math.round(avg(days)),'days; coins a day',avg(early).toFixed(1),'then',avg(coins).toFixed(1));assert(avg(days)>28&&avg(days)<75,'days '+avg(days));assert(avg(early)<4&&avg(coins)<8);console.log('A year of crows passed')}
 // At night they roost. Food put out late is there for the morning.
 {outside();clock=new Date(2026,11,26,22).getTime();assert(crowsRoost());every(()=>{show('crows');layout()});assert(feedCrows());dismiss();every(layout);ok();
 state.crows.fed=8;show('crows');tap('Name one');assert.equal(panel,'naming');typing.text='Jet';every(layout);console.log('Night and names passed')}
 // The treasure page answers for found and missing ones at every step.
 {outside();crowBook().got={trKey:clock};for(let n of [0,3,7,14,28]){state.crows.fed=n;show('treasures');for(let i of all(12)){trinket=i;every(layout)}}tap('Tiny key');assert(sees('small door'));dismiss();console.log('Treasure page passed')}
 // Saves.
 {outside();feedCrows(clock,same(0));let good=copy(state);assert(valid(good));for(let f of [s=>s.crows.fed=-1,s=>s.crows.wait={t:'coins',n:900},s=>s.crows.wait={t:'tank',id:'temple'},s=>s.crows.got.gem=1,s=>s.crows.took.marble=9,s=>s.crows.due=1.5,s=>s.crows.name=5,s=>s.crows=7]){let s=copy(good);f(s);assert(!valid(s),String(f))}
 let s=copy(good);delete s.crows;for(let t of s.tanks)for(let k in crowGifts)delete t.bag[k];assert(valid(s),'A save from before the crows');console.log('Saves passed')}
 console.log('Phase 59 passed');
}
