// Run with node phase480.cjs. Fish pairs, nests, eggs and young, the front page, the About page and paid games, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,Image:class{},requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
 checkHomes=()=>{};// A home that is just right opens a page of its own, which phase670.cjs covers.
 const copy=o=>JSON.parse(JSON.stringify(o)),noon=new Date(2026,11,26,12).getTime();
 let clock=noon,words=[],inside=false;Date.now=()=>clock;
 const open=modalBox,paint=draw,print=txt,dice=Math.random;
 modalBox=(...a)=>{inside=true;return open(...a)};draw=()=>{inside=false;paint();inside=false};
 txt=(s,x,...rest)=>{words.push(String(s));let w=tw(String(s))*(rest[3]||1),l=rest[2]==='left'?x:rest[2]==='right'?x-w:x-w/2;if(inside)assert(l>=X-92&&l+w<=X+92,panel+' text too wide: '+s);return print(s,x,...rest)};
 function fresh(tankToo=true){clock=noon;state=blank(noon);state.intro={sets:noon};state.muted=true;panel=tool='';scene='home';absence=game=zoom=reaction=null;watching=false;T=5;until=0;spotID=trapID=lureID=eggID=carryID=0;profileTab=0;trapDrop=-99;if(tankToo){startTank();tank().last=noon;state.coins=900;wildStock().trips=1}return tank()}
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

 const home={Stickleback:t=>{build(t,'sand',40,41,42);build(t,'pondweed',40,45);build(t,'crowfoot',50)},Minnow:t=>{build(t,'gravel',40,41,42,43,44,45);build(t,'crowfoot',40);build(t,'pondweed',46)},Bullhead:t=>{build(t,'gravel',40,41,42,43,44,45);build(t,'riverstones',40,50)},Perch:t=>{build(t,'gravel',40,41,42,43);build(t,'driftwood',43);build(t,'pondweed',41,46);build(t,'crowfoot',50)},'Crucian carp':t=>{build(t,'sand',40,41,42,43,44);build(t,'pondweed',41,46,52);build(t,'duckweed',3)},'Arctic char':t=>{build(t,'gravel',40,41,42,43,44,45);build(t,'cobbles',42,50);build(t,'crowfoot',46);t.cool={lv:3}},Eel:t=>{build(t,'sand',40,41,42,43,44);build(t,'riverstones',42,50);build(t,'driftwood',46)}},fish=keys(home).filter(k=>!isLoner(k));
 function couple(kind,o={}){let t=resident(kind,{gender:'Male',...o}),q=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o,gender:'Female'},clock);t.pet.gender='Male';t.pet.name='Fern';q.name='Reed';q.feeds=1;q.born=clock-6*DAY;t.mate=q;routine(t,q);initLife(q);entry(q);tick(clock);return t}
 const laid=(t)=>{t.brood={ms:0,at:clock,child:{...childOf(t.pet,t.mate),kin:kinFor(t.pet,t.mate,clock)}};state.incubator??=newIncubator(clock);return t.brood};
 // ---- Pairing: the same kind, opposite genders, and only one of each.
 for(let k of fish){let t=resident(k,{gender:'Male'}),p=t.pet;p.gender='Male';home[k](t);
 let q=caughtOne(k,{name:'Reed'});q.gender='Male';assert(!canPair(t,q),k+' two males');q.gender='Female';assert(canPair(t,q),k);
 for(let o of fish)if(o!==k){let r=caughtOne(o,{name:'Odd'});r.gender='Female';assert(!canPair(t,r),o+' with '+k)}
 state.wild.carrier=[q];assert(settle(t,q,clock),k);assert.equal(t.mate,p);assert.equal(t.pet,q);assert(!canPair(t,p));ok();
 assert(!(resident('Frog'),canPair(tank(),q)))}
 // ---- The search: only a fish trap will do, and the page says so.
 for(let k of fish){let t=resident(k,{grown:true,aged:9});home[k](t);t.pet.name='Fern';state.known=kinds.slice();let w=wildStock();w.traps=[true,true,true,false];
 let q=seekPlan(t);if(!seekOpen()){assert.fail('search closed')}assert.equal(q.trap,-1,k);show('pair');assert(has('Get a trap'));assert(sees('a fishing rod first'));every(layout);
 w.traps[FISHTRAP]=true;q=seekPlan(t);assert.equal(q.trap,FISHTRAP);assert(spotsFor(kinds.indexOf(k)).includes(q.spot));assert(sees('jar of water'));every(layout);
 let out=setSeek(t,clock);assert(out);assert.equal(w.set.trap,FISHTRAP);assert.equal(w.set.kind,k);assert.notEqual(w.set.critter.gender,t.pet.gender);show('pair');every(layout);ok()}
 console.log('Pairs passed');
 // ---- Both swim, and stay in the water, awake, asleep, together and with young.
 for(let k of fish){let t=couple(k);home[k](t);let low=bedFish.includes(k),A=area(t),roof=poolRoof(t),spots=new Set(),apart=0;t.young=makePet({...childOf(t.pet,t.mate),kin:null},clock);t.young.raise=0;t.young.name='Bit';t.young.fresh=false;
 for(let level of [0,1,2])for(let hour of [12,23]){t.pet.pals=[[t.mate.seed,PALS[level]]];t.mate.pals=[[t.pet.seed,PALS[level]]];clock=new Date(2026,11,26,hour).getTime();for(let p of [t.pet,t.mate])Object.assign(p,{food:90,drink:100,fun:90,health:100});
 for(T=60;T<600;T+=.25){let a=motion(t),b=motion(partnerView(t)),c=youngAt(t);for(let [m,who] of [[a,'one'],[b,'two'],[c,'young']]){assert(m.x>=A.l&&m.x<=A.l+A.w&&m.y>roof+4&&m.y<=A.top+A.h-5,[k,who,hour,T,m.x,m.y].join(' '));if(low&&who!=='young')assert(m.y>=A.top+BED*16-5,k+' left the bed '+m.y)}let q=duoNow(t);if(q)spots.add(q.id);if(Math.hypot(a.x-b.x,a.y-b.y)>12)apart++}}
 assert(spots.size>=4,k+' moments '+[...spots]);assert(apart>9000,k+' overlap too often '+apart);T=5;clock=noon}
 {let dads=0,mums=0;for(let q=0;q<16;q++){let t=couple('Stickleback');home.Stickleback(t);t.brood={ms:0,at:clock,child:childOf(t.pet,t.mate)};let near=v=>{let n=0;for(T=5;T<200;T+=1){let m=motion(v),[x,y]=nestSpot();if(Math.hypot(m.x-x,m.y-y)<30)n++}return n};let dad=near(t),mum=near(partnerView(t));dads+=dad;mums+=mum;T=5}
  globalThis.console.log('Nests '+dads+' '+mums);assert(dads>16*30&&dads>mums*2,'Fathers guard their nests '+dads+' '+mums)}
 console.log('Swimming together passed');
 // ---- Eggs: courtship, the nest, a jar of water, and a baby at home.
 for(let k of fish){let t=couple(k);home[k](t);t.mate.fun=t.pet.fun=100;let s=pairStatus(t,stats(t));assert(s.on,k+' '+s.word);
 for(let h=0;h<80&&!t.brood;h++){for(let p of [t.pet,t.mate])Object.assign(p,{food:95,drink:100,fun:95,health:100});t.soiling=0;t.chores=[];clock+=HR/2;tick(clock)}assert(t.brood,k+' never laid');ok();
 dismiss();draw();assert(has('Egg in the nest'));show('newegg');every(layout);assert(sees('fresh water')&&sees('In the wild'));assert(wrap(nestFacts[k],164).length<=3,k);
 let near=t.brood.ms;state.incubator??=newIncubator(clock);assert(moveEgg(t));assert(!t.brood);let e=state.incubator.eggs[cupID];assert.equal(e.child.kind,k);assert.equal(eggStatus(e).on,false);
 e.dial=eggWarmth[k];assert.equal(eggStatus(e).word,'Too stale');assert.equal(eggWoe(e,eggStatus(e)),'needs fresh water');show('incubator');every(layout);assert(has('Water')&&has('Fan')&&!has('Mist')&&!has('Turn'));assert(sees('Stale water'));
 dismiss();assert(/needs fresh water/.test(eggHint(t)[0]));show('incubator');tap('Water');assert.equal(e.wet,MIST);assert(eggStatus(e).on);for(let c of [true,false]){candle=c;every(layout)}
 e.turnMs=e.ms-HR;assert(eggStatus(e).turn);assert(sees('Time to fan'));tap('Fan');assert.equal(e.turns,1);
 for(let i=0;i<8&&state.incubator.eggs.includes(e);i++){clock+=HR;e.wet=MIST;tick(clock)}assert(!state.incubator.eggs.includes(e),k+' did not hatch');
 let b=t.young;assert(b,k+' baby not at home');assert.equal(b.kind,k);assert(b.tid!=null&&recordOf(b.tid),'in the tree');assert.deepEqual([...recordOf(b.tid).kin].sort().join(),[t.pet.tid,t.mate.tid].sort().join(),'both parents');ok();
 for(let v of ['pair','young','family','duo','tree','breeding','newegg']){if(v==='newegg')continue;detail=k;if(v==='tree')openTree(b.tid);else show(v);every(layout)}dismiss();changeView('bays');draw();changeView('home');draw();
 clock+=1000;for(let h=0;h<140&&t.young;h++){clock+=HR;for(let p of [t.pet,t.mate])Object.assign(p,{food:95,drink:100,fun:95,health:100});t.soiling=0;tick(clock)}assert(!t.young);assert(carried().includes(b));ok();let old=copy(state);assert(valid(old))}
 // Dry eggs keep their own words.
 {let t=couple('Stickleback');delete t.water;laid(t);t.brood.child.kind='Frog';moveEgg(t);let e=state.incubator.eggs[0];e.dial=eggWarmth.Frog;assert.equal(eggStatus(e).word,'Too dry');show('incubator');draw();assert(has('Mist')&&has('Turn')&&!has('Fan'))}
 // Two cloud the water faster than one, and a filter still keeps up.
 {let t=couple('Minnow');let two=cloudRate(t,0),m=t.mate;t.mate=null;assert(two>cloudRate(t,0));t.mate=m;t.filter=true;assert(cloudRate(t,0)<0)}
 console.log('Eggs and young passed');
 // ---- The profile leads to the pair, and the species page to Together.
 for(let k of fish){let t=resident(k);t.pet.name='Fern';show('pet');profileTab=4;draw();assert(has('Find a partner'));profileTab=0;detail=k;show('detail');tap('More pages');tap('Pairs');assert.equal(panel,'duo');every(layout)}
 // ---- Real homes, facts and the player's own graph, reached from the species page of every critter. Fish count like anybody else.
 {for(let k of kinds){fresh();state.known=kinds.slice();entry(makePet({...rollCritter(k),grown:true},clock));detail=k;leafPage=3;show('detail');every(layout);tap('World map');assert.equal(panel,'redcard');assert(sees(mythic(k)?'Not a real animal':'Native home'),k);tap('Back from status');assert.equal(panel,'detail');assert.equal(has('Population graph'),!mythic(k))}
 for(let k of fishKinds){let on=id=>rangeRuns(k,id).filter(a=>a[3]==='on').reduce((n,a)=>n+a[2],0);assert(on('world')>(isSea(k)?35:40)&&on(nature[k][9]||'europe')>300,k+' on the maps');assert(realKinds.includes(k)&&reserveSpots[k]&&groupFor(k),k);
 let t=resident(k,{grown:true,aged:9});if(home[k])home[k](t);let p=t.pet;p.name='Fern';p.healthy=200;p.born=clock-9*DAY;let q=groupFor(k),was=popOf(q);assert(canLeave(p),k);clock+=1000;releaseResident(t,p);assert(state.reserve,k);assert.equal(popOf(q),was+1,k+' counts');assert.equal(storyEvents(q).length,1);
 let up=storyAt(q,clock+DAY)-storyAlone(q,clock+DAY);assert(up>0,k+' lifts its graph');clock+=2*DAY;if(state.reserve.news.length)state.reserve.news=[];state.reserve.ups=[];
 detail=k;leafPage=3;show('detail');draw();tap('Facts and numbers');assert(sees(nature[k][0]),k);tap('Back from status');tap('Population graph');assert.equal(panel,'history');every(layout);assert(sees('In your story:'));
 let marks=0,old=popMark;popMark=(...a)=>{marks++;return old(...a)};draw();popMark=old;assert(marks>=2,k+' release is marked');ok()}leafPage=0}
 console.log('Real world passed');
 // ---- Short screens keep the icons, and one bar holds the clock and the title.
 {let size=(w,h)=>{innerWidth=w;innerHeight=h;resize();draw()};for(let [w,h] of [[320,568],[360,640],[375,553],[375,629],[390,664],[393,659],[402,714],[390,844],[430,932]])for(let mode of [0,1,2]){
 let t=fresh();if(mode===1)state.wild.carrier=[caughtOne('Hermit crab',{name:'Bo'})];if(mode===2){t=resident('Frog');t.pet.name='Fern'}panel='';let seen=[],old=spr;spr=(k,x,y,...a)=>{seen.push([k,x,y]);return old(k,x,y,...a)};size(w,h);spr=old;
 let b=tankPanel();for(let r of mode===1?eggNeeds('Hermit crab',stats(t)).map(a=>needInfo[a[0]][0]):readings(stats(t)).map(r=>r.icon))assert(seen.some(([k,x,y])=>k===r&&y>b.top&&y<b.top+16),[w,h,mode,r].join(' '));
 let clockHit=hits.find(h=>h.label==='Daily routine'),card=hits.find(h=>/tank status|needs\. /.test(h.label));assert(clockHit&&clockHit.y>=24&&clockHit.y+clockHit.h<=card.y,[w,h].join());layout();
 if(b.slim){tap('About this tank');assert(['stats','basics'].includes(panel),panel);dismiss()}tap('Daily routine');assert.equal(panel,'clock');dismiss()}
 for(let k of kinds)for(let s of [' needs',' is ready!'])assert(tw(barName(k)+s)<=tw('Hermit crab is ready!')+14,k);size(390,844)}
 console.log('Short screens passed');
 // ---- The front page explains the game, and About goes further.
 {state=blank(noon);state.intro={sets:noon};state.keeper=null;panel='';scene='home';T=5;assert(unstaffed());every(layout);let s=look();assert(/real ones/.test(s)&&/how to help/.test(s));assert(has('Start playing')&&has('About'));
 let a=wrap('Raise little creatures and meet the real ones: where they live, how they are doing and how to help.',127);assert(a.length<=4);
 tap('About');assert.equal(panel,'about');for(T=5;T<36;T+=5)every(()=>{layout();assert(sees('Red List')&&sees('made up'))});for(let k of aboutFaces)assert(redList[k]&&nature[k]&&!mythic(k),k);for(let [,l] of aboutLines)assert(wrap(l,128).length<=3,l);T=5;tap('Back');assert.equal(panel,'');
 fresh();show('settings');draw();tap('About');assert(has('Done'));tap('Go back');assert.equal(panel,'settings')}
 console.log('Front page passed');
 // ---- Games: coins once every three hours for each critter, five a day in all, and no end to playing for fun.
 {let t=resident('Frog');t.pet.name='Fern';let win=()=>{let g={mode:'sport',t,seed:7},was=state.coins;t.pet.gifts=3;t.pet.giftDay=dateKey(clock);game=g;winGame(g);game=null;panel=tool='';return state.coins-was};
 clock=new Date(2026,11,26,0,5).getTime();state.dayBook=null;t.pet.playPaid=undefined;assert(win()>=2);for(let i=0;i<50;i++)assert.equal(win(),0,'paid twice');assert(playRest(t.pet).includes('Coins again in'));t.pet.feeds=0;show('explore');every(layout);assert(sees('Coins again in'));
 clock+=3*HR-1000;assert.equal(win(),0);clock+=1000;assert(win()>0);for(let i=0;i<6;i++){clock+=3*HR;win()}let paid=ledger().plays;assert(paid<=5);
 clock=new Date(2026,11,27,0,5).getTime();let sum=0;for(let i=0;i<8;i++){t.pet.playPaid=undefined;if(win()>0)sum++}assert.equal(sum,5);assert.equal(playRest(t.pet),'Coins again tomorrow');assert(ledger().counts.games>=8,'fun still counts for goals');
 // A clock set back never locks a critter out, and saves keep the time.
 t.pet.playPaid=clock+9*DAY;state.dayBook=null;assert.equal(playRest(t.pet),'');ok();let s=copy(state);s.tanks[0].pet.playPaid=-4;assert(!valid(s));s.tanks[0].pet.playPaid='x';assert(!valid(s));for(let k of kinds)for(let w of ['Win for coins','Coins again tomorrow','Coins again in 2h 59m'])assert(tw(profileOf(k).game+'  /  '+w)<=184,k)}
 console.log('Paid games passed');
 console.log('Phase 48 passed')
}
