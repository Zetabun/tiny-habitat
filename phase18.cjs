// Run with node phase18.cjs. The Rocky shore, its tides, the hermit crab, the scorpion and bays five and six, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
introDue=()=>''; const copy=o=>JSON.parse(JSON.stringify(o)),noon=new Date(2026,11,26,12).getTime();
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
 const sizes=[[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]],night=noon+11*HR;
 const crab='Hermit crab',day=(m,d,h=12,min=0)=>new Date(2026,m-1,d,h,min).getTime(),shoreOpen=()=>{state.known=kinds.slice(0,14);for(let a of areas)if(a.key)wildStock()[a.key]=true};
 // Six bays, each with someone at home.
 function shop(n=6){
 fresh();state.coins=5000;state.xp=starXP(18);state.guide=false;state.known=kinds.slice();state.slots=n;while(state.tanks.length<n)state.tanks.push(newTank(clock));
 state.tanks.forEach((t,i)=>{state.current=i;build(t,'soil',26,27,28,34);build(t,'leaves',27);build(t,'log',20);let p=caughtOne(['Woodlouse','Snail',crab,'Scorpion','Frog','Gecko'][i],{name:'Pal '+(i+1)});state.wild.carrier=[];delete p.held;t.pet=p;t.ever=true;t.step=8;p.feeds=1;p.born=clock-6*DAY;t.last=clock;routine(t,p);initLife(p)});
 state.current=0;state.ribbons=[];panel='';return state
 }
 // ---- The shore opens at twelve species, stays open and has no misty tiles left behind it.
 {fresh();state.known=kinds.slice(0,11);for(let a of areas.filter(a=>a.key&&a.key!=='shore'))wildStock()[a.key]=true;assert.equal(openAreas(),4);show('wild');assert(sees('Rocky shore at 12 species'));for(let s of ['Rock pool','Sandy cove','Sunny cliff'])assert(has('Locked '+s));tap('Locked Rock pool');assert(sees('12 species'));assert(!setTrap(ROCKPOOL,0,0),'No trap on a locked shore');dismiss();
 state.known=kinds.slice(0,12);assert.equal(openAreas(),5);show('wild');draw();assert.deepEqual(copy(hits.filter(h=>h.label.startsWith('Locked')).map(h=>h.label)),['Locked Deep wood']);for(let s of [12,13,14]){tap(sites[s][0]);assert.equal(spotID,s);tap('Critters at '+sites[s][0]);assert(sees(sites[s][0]));tap('To the rocky shore');assert.equal(panel,'forest');layout();show('wild')}
 state.known=[];assert.equal(openAreas(),5,'It never closes again');ok();
 // An older save knows nothing about it.
 let old=copy(state);delete old.wild.shore;old.known=kinds.slice(0,9);assert(valid(old));state=restoreWorld(old);assert.equal(openAreas(),4);draw();
 for(let k of [crab,'Scorpion']){let best=0;for(let s=12;s<15;s++)for(let j=0;j<3;j++)for(let b=0;b<3;b++){let {pool,weights,rate,sum}=chances(s,j,b,day(12,20)),i=pool.indexOf(kinds.indexOf(k));if(i>=0)best=max(best,rate*weights[i]/sum)}assert(best>12&&best<75,k+' best odds '+best);for(let s=0;s<12;s++)assert(!chances(s,0,0).pool.includes(kinds.indexOf(k)),k+' lives only on the shore')}}
 console.log('Rocky shore unlock, map and odds passed');
 // ---- The tide follows the moon: two low tides a day, an hour or so later each day, furthest out at new and full moon.
 {let n=day(6,1,0);assert(tideTurns(n,5).every((a,i,l)=>!i||a.at>l[i-1].at&&a.low!==l[i-1].low));
 for(let d=0;d<30;d++){let start=n+d*DAY,lows=0,total=0,last=seaAt(start).low;for(let m=0;m<1440;m+=5){let q=seaAt(start+m*60000);assert(Math.abs(q.level)<=1);if(q.low){total+=5;if(!last)lows++}last=q.low}assert(lows>=1&&lows<=2,'Low tides on day '+d+': '+lows);assert(total>=5.5*60&&total<=10.5*60,'Minutes of low tide '+total)}
 let a=tideTurns(n,1)[0],b=tideTurns(a.at-60000+DAY+20*60000,1)[0];assert(Math.abs(b.at-a.at-DAY-50*60000)<25*60000,'About fifty minutes later each day: '+(b.at-a.at-DAY)/60000);
 // Known moons in 2026: full on 29 July and new on 12 August, with quarters on 21 July and 6 August.
 for(let [m,d] of [[7,29],[8,12]])assert(seaPull(day(m,d))>.95,'Spring tide '+m+'/'+d);for(let [m,d] of [[7,21],[8,6]])assert(seaPull(day(m,d))<.55,'Neap tide '+m+'/'+d);
 assert.equal(crabLuck(day(1,1)+0)>=1,true);
 // At new and full moon the sea is highest around noon and midnight, so it is low around six.
 let q=seaAt(day(8,12,18,30));assert(q.low&&q.spring);assert.equal(crabLuck(day(8,12,18,30)),5);assert(!seaAt(day(8,12,12)).low);assert.equal(crabLuck(day(8,12,12)),1);
 // The turns agree with the sea itself.
 for(let t of [day(3,4,9),day(8,12,18,30),day(11,20,23,59)])for(let a of tideTurns(t,4)){assert.equal(seaAt(a.at).low,a.low);assert.equal(seaAt(a.at-60000).low,!a.low)}}
 // Low tide brings crabs to the rock pool, and nowhere else.
 {fresh();shoreOpen();let low=day(8,12,18,30),high=day(8,12,12),odd=(s,n)=>{let {pool,weights,rate,sum}=chances(s,2,0,n);return rate*weights[pool.indexOf(14)]/sum};
 let base=copy(chances(12,2,0,high)),wet=copy(chances(12,2,0,low));assert.equal(base.rate,wet.rate);assert(odd(12,low)>odd(12,high)*1.6,odd(12,high)+' '+odd(12,low));
 {let fresh=freshTracks(high),same=freshTracks(low);assert.deepEqual(copy(fresh),copy(same));assert.equal(odd(13,low),odd(13,high))}
 for(let [at,s,no] of [[low,'Low tide until','under water'],[high,'Next low tide at','times as likely']]){clock=at;spotID=ROCKPOOL;show('odds');assert(sees(s));assert(!sees(no));layout();tap('Tide times');assert.equal(panel,'tides');layout();tap('Back');assert.equal(panel,'odds');openForest();tap('Tide times');tap('Back');assert.equal(panel,'forest');tap('Tide times');tap('Rock pool');assert.equal(panel,'forest');assert.equal(spotID,ROCKPOOL);show('wild');assert(sees('Fresh tracks here')||sees(at===low?'Low tide until':'Next low tide'))}
 // A trap already out keeps its own spot when the tide table is opened.
 state.wild.traps=[true,true,true];state.wild.bait=[5,5,5];spotID=3;assert(setTrap(3,0,0));openTides();tap('Rock pool');assert.equal(panel,'wild');assert.equal(state.wild.set.spot,3);dismiss();ok()}
 console.log('Tides, turns, tables and crab odds passed');
 // ---- Both newcomers live, behave, rest and help as described.
 for(let [kind,parts,at] of [[crab,{sand:[17,18,19,20],shell:[18],dish:[12],water:[12],rock:[21,30],lamp:[33]},noon],['Scorpion',{sand:[17,18,19,20],rock:[18,28],lamp:[33]},night]]){
 let t=fresh();clock=at;t.last=at;for(let [k,a] of Object.entries(parts))build(t,k,...a);assert(eggFits(t,kind),kind+JSON.stringify(eggNeeds(kind,stats(t)))+JSON.stringify(stats(t)));
 let p=caughtOne(kind);assert(settle(t,p));p.name='Fern';p.born=at-3*DAY;ok();
 for(let trait of keys(traits))for(let seed=0;seed<8;seed++){Object.assign(p,{trait,seed:seed*13+seed%7,food:90,drink:90,fun:90});let seen=new Set;for(T=0;T<240;T+=.5){let m=motion(t);assert(!m.sleep);seen.add(m.action)}assert(seen.has(0)&&seen.has(1),kind+' '+trait+' '+seed)}
 for(T=0;T<200;T+=.7)draw();assert.deepEqual(copy(state.log[kind].seen).sort(),[0,1],kind+' was observed');
 clock=at===noon?night:noon;assert(sleepAt(p,clock));draw();assert(lids[kind].every(([y,x,s])=>x+s.length<=sprites[kind][y].length),'Closed eyes fit the face');clock=at;
 assert(redList[kind]&&reserveSpots[kind]&&relics[kind]&&work[kind]&&influences[kind]&&lifeDays[kind]&&eggWarmth[kind]);assert(Math.max(...sprites[kind].map(r=>r.length))<=22,kind+' fits its frames');
 startGame('sport');assert.equal(game.mode,profiles[kind].style);draw();layout();leaveGame();for(let coat=0;coat<6;coat++){p.coat=coat;draw()}p.moonlit=true;draw();ok()
 }
 {let t=resident(crab);build(t,'sand',17,18,19,20);build(t,'rock',21,30);build(t,'lamp',33);build(t,'dish',12);build(t,'water',12);assert(!eggFits(t,crab),'Crabs need a spare shell');build(t,'shell',18);assert(eggFits(t,crab));t.cells[12].w=0;assert(!eggFits(t,crab),'Crabs need water')}
 // Scorpions stay dry and drink from their prey, awake or while the shop is closed.
 {let t=resident('Scorpion');build(t,'sand',17,18,19,20);build(t,'lamp',33);build(t,'rock',18);assert(!eggFits(t,'Scorpion'),'One rock is not enough');build(t,'rock',28);assert(eggFits(t,'Scorpion'));
 let row=()=>bayFit(t).rows.find(r=>r.title==='Drinking water'),p=t.pet;assert(row().done,'Beetles count as a drink');build(t,'dish',12);build(t,'water',12);assert(!eggFits(t,'Scorpion'),'A full dish is too damp');pack(t,12);
 for(let a of t.cells)if(a.o)Object.assign(a,{at:clock-7*HR,yieldPct:100});p.drink=30;p.food=90;p.fun=90;clock=night;t.last=night;p.lastDrink=0;advance(t,clock+3*HR);assert(p.drink>45,'It drank '+p.drink);assert(p.events.some(e=>e.s.includes('as good as a drink')),'It says so');
 let frog=resident('Frog');build(frog,'rock',18,28);assert(!bayFit(frog).rows.find(r=>r.title==='Drinking water').done,'Nobody else drinks beetles')}
 assert(baitKinds[0].eats.includes(crab)&&baitKinds[2].eats.includes('Scorpion'));
 // Every shore supply is on its own shelf of the shop, which appears once the shore is open.
 {fresh();state.coins=500;openShop('soil');assert(!forSale('kelp'));shoreOpen();draw();assert(forSale('kelp'));for(let k of ['shell','driftwood','castle','thrift','kelp','coral','seaglass','bucket']){assert(sprites[k]);assert(furnishings[k]);openShop(k);assert(aisles[aisleNames[tab]].includes(k)&&has(furnishings[k][0]));assert(sees(furnishings[k][0]));layout()}assert.equal(materials.length-giftOnly.length,123);for(let s of aisleNames)tap(s);dismiss()}
 console.log('Hermit crab and scorpion homes, actions, drinks, games and supplies passed');
 // ---- Bays five and six: ten and fifteen species, in order, charged once.
 {shop(4);state.known=kinds.slice(0,9);state.coins=1099;openBay(4);assert(sees('Progress 9/10'));assert(!has('Unlock bay'));openBay(5);assert(sees('Open bay 5 first')&&sees('Progress 9/15'));dismiss();
 state.known=kinds.slice(0,10);openBay(4);assert(sees('Need 1 more coins'));state.coins=3000;draw();let go=hits.find(h=>h.label==='Unlock bay').fn;go();go();assert.equal(state.slots,5);assert.equal(state.coins,1900);ok();openBay(4);zoom=null;tap('Buy tank');assert.equal(state.tanks.length,5);assert.equal(state.coins,1880);
 state.known=kinds.slice();openBay(5);assert(sees('Fifteen species'));tap('Unlock bay');assert.equal(state.slots,6);assert.equal(state.coins,280);assert(!bayReady(6));ok();state.known=kinds.slice(0,3);ok();state=restoreWorld(copy(state));assert.equal(state.slots,6);state.slots=7;assert(!valid(copy(state)))}
 {shop(5);state.known=kinds.slice(0,14);state.rack={n:1};assert(nextGoal().s.includes('15 species to unlock bay 6'));state.coins=9999;bayID=5;show('bay');assert(!has('Unlock bay'))}
 // Six tanks everywhere: the summary, visitors, eggs, helpers and a day away.
 {shop();state.seenAt=clock;clock+=30*HR;resumeWorld(clock);assert.equal(panel,'away');let names=new Set;for(let i=0;i<absence.pages.length;i++){let s=look();for(let j=1;j<7;j++)if(s.includes('Bay '+j+'  /'))names.add(j);awayPage=(awayPage+1)%absence.pages.length}assert.equal(names.size,6);absence=null;panel='';ok()}
 {shop();state.current=5;for(let p of ['care','stats','fit','helpers','clock','away']){if(p!=='away'){show(p);layout()}}dismiss();state.incubator=newIncubator(clock);state.incubator.n=3;state.tanks.forEach((t,i)=>{let a=t.pet,b=makePet({...rollCritter(a.kind),breed:0,grown:true},clock);b.name='Mate';b.feeds=1;b.born=clock-6*DAY;routine(t,b);initLife(b);a.gender='Male';b.gender='Female';t.mate=b;t.brood={ms:BROOD,at:clock,child:childOf(a,b)}});ok();for(let [w,h] of sizes){innerWidth=w;innerHeight=h;resize();openIncubator();layout();changeView('bays');zoom=null;layout()}innerWidth=390;innerHeight=844;resize()}
 console.log('Bays five and six passed');
 // ---- The golden moon needs sixteen species, but nobody loses one they earned.
 {fresh();state.known=kinds.slice();let find=k=>{(state.log??={})[k]??={first:clock,traits:[],seen:[],stages:[],pics:[],relics:[],awards:[],colours:[0],coat:0};state.log[k].moonlit=true};kinds.slice(0,14).forEach(find);moonRewards();assert(!fitted('goldmoon'));openAlbum();assert(sees('14 of 35 found')&&sees('2 more for the Golden moon'));
 // The same save as it stood in the last version, with the golden moon already hung.
 (state.decor??={owned:[],hidden:[]});design().owned.push('goldmoon');moonBook().news=[];state=restoreWorld(copy(state));ok();assert(design().owned.includes('goldmoon'));openAlbum();assert(sees('21 more to find them all'));assert(!sees('for the Golden moon'));
 let c=state.coins;find(crab);moonRewards();find('Scorpion');moonRewards();assert.equal(state.coins,c+200);find('Axolotl');moonRewards();assert.deepEqual(copy(state.moon.news),[crab,'Scorpion','Axolotl'],'The golden moon is not given twice');assert.equal(design().owned.filter(k=>k==='goldmoon').length,1);for(let k of kinds.slice(17))find(k);moonRewards();for(let k of kinds.slice(17))find(k);moonRewards();openAlbum();assert(sees('You found them all!'));ok()}
 console.log('Moonlit album passed');
 // ---- Everything fits at every size, at both tides, by day and night.
 for(let [w,h] of sizes){innerWidth=w;innerHeight=h;
 for(let at of [day(8,12,12),day(8,12,18,30),day(8,12,23)]){for(let n of [4,5,6]){shop(n);clock=at;resize();for(let t of state.tanks)t.last=at;scene='bays';zoom=null;layout();for(let i=0;i<6;i++)assert(hits.some(h=>h.label==='Bay '+(i+1)),n+' bays: '+(i+1));let {rows,top,height}=cabinetLayout();assert.equal(rows[2].y+rows[2].h,top+height);
 for(let i=0;i<n;i++){let b=hits.find(h=>h.label==='Bay '+(i+1));assert(b.h>=30&&b.w>=60,'Bay '+(i+1)+' is easy to tap')}
 for(let a of hits)for(let b of hits)if(a!==b&&/^(Bay|Bait tank|Incubator)/.test(a.label)&&/^(Bay|Bait tank|Incubator)/.test(b.label))assert(a.x+a.w<=b.x||b.x+b.w<=a.x||a.y+a.h<=b.y||b.y+b.h<=a.y,a.label+' overlaps '+b.label+' at '+[w,h,n]);
 state.interior=undefined;folk=[];openFloor();dismiss();layout();for(bayID=4;bayID<6;bayID++){show('bay');layout()}dismiss()}
 shoreOpen();state.known=kinds.slice();for(spotID=12;spotID<15;spotID++)for(let p of ['wild','forest','odds','tides','basket','status']){show(p);layout()}spotID=0;for(let k of [crab,'Scorpion']){openRed(k,'status');layout()}dismiss()}}
 innerWidth=390;innerHeight=844;resize();
 console.log('Shore, tides and six bays at seven sizes passed')
}
