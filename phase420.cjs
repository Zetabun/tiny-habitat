// Run with node phase420.cjs. One visit a day is enough, the first trap each day, the first new kind, quiet short breaks and backgrounds that are drawn once, using the script shipped in index.html.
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
 function resident(kind,o={}){let t=fresh(),p=caughtOne(kind,{name:'Fern',...o});state.wild.carrier=[];t.pet=p;if(isFish(kind)){t.water=1;if(isSea(kind))t.salt=true}t.step=8;delete p.held;p.feeds=1;p.name='Fern';p.born=clock-6*DAY;routine(t,p);initLife(p);state.ribbons=[];return t}
 const every=f=>{for(let [w,h] of [[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]]){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const log=kind=>(state.log??={})[kind]??={first:clock-60*DAY,traits:[],seen:[],stages:[],pics:[],relics:[],awards:[]};
 // Lets grown critters go on the given days before noon, through the reserve's own rules for keepsakes.
 function gone(kind,...days){let r=state.reserve??=newReserve(noon-60*DAY);for(let d of days){log(baseOf(kind)).relics.push({name:'Fern',at:clock-d*DAY,gift:'Lily pad',...(breedOf(kind)&&{breed:breedOf(kind)})});r.homes[kind]=(r.homes[kind]||0)+1}}
 const near=(a,b,e=.01)=>assert(Math.abs(a-b)<e,a+' is not '+b);
 const fill=(t,k,n,from=0)=>{for(let i=from;i<from+n;i++){if(!left(t,k))assert(buy(t,k),k);assert(place(t,k,i,clock),k+' @ '+i)}},rich=()=>{let t=fresh();state.coins=9000;return t};
 const day=(d,h=12)=>new Date(2026,5,1+d,h).getTime();
 // ---- One good visit a day keeps everybody well, whatever it is and whenever it is up.
 {for(let kind of kinds)for(let hour of [18,22]){let t=resident(kind),p=t.pet,low=100;clock=day(0,hour);t.last=clock;p.born=clock-6*DAY;p.life=60;state.barrel=0;t.bag.water=0;
 for(let d=1;d<=14;d++){t.pet.food=t.pet.drink=t.pet.fun=55;t.chores=[];t.soiling=0;if(dozing(t))leaveBreakfast(t,[SCRAP,SIP]);let to=day(d,hour);while(clock<to){clock+=HR;advance(t,clock)}assert(t.pet===p,kind+' stays');low=Math.min(low,p.health)}
 assert(low>=90,kind+' at '+hour+' stays well: '+low);ok()}
 // Filth and hunger still do harm on a second day, and three days still end with an adventure.
 {let t=resident('Woodlouse'),p=t.pet;t.cells.forEach(a=>{delete a.o});t.chores=Array.from({length:12},(_,i)=>({name:'Scoop',i}));p.health=100;let at=[];for(let h=1;h<=60;h++){p.food=p.drink=p.fun=90;clock+=HR;advance(t,clock);while(t.chores.length<12)t.chores.push({name:'Scoop',i:t.chores.length});at[h]=p.health}
 assert.equal(at[20],100,'A messy day');assert(at[40]<at[24]-30,'A messy second day '+at[40]);assert(p.grim>=24);ok();for(let bad of [-1,'x',1.5]){let s=copy(state);s.tanks[0].pet.grim=bad;if(bad!==1.5)assert(!valid(s),String(bad))}
 t.chores=[];clock+=1;p.food=p.drink=90;advance(t,clock+=HR);assert.equal(p.grim,0)}
 {let t=resident('Woodlouse'),p=t.pet,h=0;t.cells.forEach(a=>{delete a.o;delete a.g});p.food=p.drink=0;p.low=0;let first=0;while(t.pet&&h<200){clock+=HR;h++;t.chores=[];let was=p.health;advance(t,clock);if(!first&&p.health<was)first=h}assert(first>=24&&first<40,'Harm starts after a day: '+first);assert(h>=LEAVE_HOURS&&h<=LEAVE_HOURS+2,'Leaves after three: '+h);assert(t.gone)}
 console.log('One visit a day passed')}
 // ---- The first ordinary trap of each day is quick and sure. The rest are as they were.
 const stocked=()=>{let t=resident('Snail');clock=day(3);t.last=clock;state.known=kinds.slice(0,6);let w=wildStock();w.trips=5;w.traps=[true,true,true];w.bait=[50,50,50];w.set=null;delete w.dawn;return w};
 {for(let r of [0,.3,.6,.999]){let w=stocked();assert(dawnTrip());for(let s=0;s<3;s++)for(let j=0;j<3;j++)for(let b=0;b<3;b++)assert.equal(oddsAt(s,j,b).rate,100);
 assert(setTrap(0,0,0,clock,()=>r));let z=w.set;assert(z.dawn&&z.kind&&!z.quick&&!z.short);assert(Number.isInteger(z.due)&&z.due-z.start>=60000&&z.due-z.start<=DAWN_MS);assert.equal(trapSpan(z),DAWN_MS);ok();
 clock+=DAWN_MS;checkTrap(clock);assert(z.ready);assert(collectTrap());assert(!dawnTrip());ok();
 assert(setTrap(0,0,0,clock,()=>.999));assert(!w.set.dawn&&!w.set.kind,'The second can come back empty');assert.equal(trapSpan(w.set),WINDOW_MS);assert(oddsAt(0,0,0).rate<100);ok();
 w.set=null;clock=day(4,0)+60000;assert(dawnTrip(),'A new day');ok()}
 let w=stocked();setTrap(0,0,0,clock,()=>.5);for(let bad of [z=>z.dawn=1,z=>z.dawn=false,z=>{z.kind=null;delete z.critter;z.due=z.start+WINDOW_MS},z=>z.due=z.start+HR]){let s=copy(state);bad(s.wild.set);assert(!valid(s),String(bad))}
 for(let bad of [5,'x'.repeat(30),{}]){let s=copy(state);s.wild.dawn=bad;assert(!valid(s))}
 // A new game has two quick traps on its first day already, so this starts on the second.
 w=stocked();w.trips=0;w.dawn=undefined;state.known=[];assert(firstTrip()&&!dawnTrip());setTrap(0,0,0,clock);assert(w.set.quick&&!w.set.dawn);assert.equal(w.dawn,dateKey(clock));
 // A trip for a partner leaves it alone.
 w=stocked();state.log??={};let t=tank();if(setSeek(t)){assert(!w.set.dawn);assert(dawnTrip());w.set=null}
 practice=true;assert(!dawnTrip());practice=false;
 // What the pages and the hint say.
 every(()=>{let w=stocked();show('forest');assert(sees('First today: sure catch in 2 min'));layout();show('odds');assert(sees('The first trap today always works'));layout();show('forest');tap('Set trap');T+=3;assert(sees('The first trap each day is a quick one.'));layout();dismiss();
 w.set=null;delete w.dawn;state.guide=true;let t=tank(),said=new Set;for(let i of [26,27,28,34,35,36])Object.assign(t.cells[i],{g:'soil',placed:clock,w:1,dry:clock+DAY});t.cells[27].o='leaves';assert(eggFits(t,'Snail'));Object.assign(t.pet,{food:90,drink:90,fun:90});t.chores=[];for(T=0;T<200;T+=10)said.add(guide(t,stats(t)));T=5;assert([...said].some(s=>s.includes('first trap each day')),[...said].join('\n'));for(let s of said)assert(wrap(s,127).length<=4,s);
 w.dawn=dateKey(clock);said.clear();for(T=0;T<200;T+=10)said.add(guide(t,stats(t)));T=5;assert(![...said].some(s=>s.includes('first trap each day')))});
 console.log('Daily trap passed')}
 // ---- The first repeat brings another kind, once.
 {fresh();state.known=kinds.slice();for(let b in breeds){state.sorts=undefined;for(let i=0;i<200;i++)assert(rollBreed(b)>0);let n=0;state.sorts={[breeds[b][0]]:{at:clock}};for(let i=0;i<400;i++)n+=!rollBreed(b);assert(n>100,'Then the usual one is common again')}
 state.known=[];state.sorts=undefined;for(let b in breeds)for(let i=0;i<40;i++)assert.equal(rollBreed(b),0,'The first of a species is the usual kind');console.log('First new kind passed')}
 // ---- A short break needs no page unless something matters.
 {let away=(ms,set)=>{let t=resident('Snail');Object.assign(t.pet,{food:90,drink:90,fun:90});state.known=['Snail'];set?.(t);tick();state.seenAt=clock;t.last=clock;dismiss();absence=null;clock+=ms;resumeWorld(clock);return t};
 for(let ms of [61000,2*60000,20*60000]){away(ms);assert.equal(panel,'');assert.equal(absence,null);assert.equal(state.seenAt,clock);ok()}
 away(31*60000);assert.equal(panel,'away');layout();dismiss();
 away(5*60000,t=>{t.pet.low=30;t.pet.food=t.pet.drink=0});assert.equal(panel,'away');assert(sees('May leave in'));dismiss();
 away(3*60000,()=>{let w=wildStock();w.traps[0]=true;w.bait[0]=3;w.trips=5;state.known=['Snail','Frog'];delete w.dawn;assert(setTrap(0,0,0,clock));assert(w.set.dawn)});assert.equal(panel,'');assert(trapReady(),'The trap is still checked');console.log('Short breaks passed')}
 // ---- Backgrounds are drawn once, and again only when the ground, the season of the soil or the size changes.
 {let t=resident('Frog'),drawn=0,copied=0,part=(k,n)=>{for(let i of n)Object.assign(t.cells[i],{g:k,placed:clock})};part('soil',[1,2,3,9,10]);
 let real=rect,pic=graphics2=>graphics2;rect=(...a)=>{drawn++;return real(...a)};let shot=()=>{drawn=0;let {l,top}=area(t);T=5;paintHabitat(t,stats(t),false);return drawn};
 shot();let base=shot();assert.equal(shot(),base,'The same every time');for(let f of [()=>part('sand',[20]),()=>t.cells[1].w=1,()=>t.cells[1].w=2,()=>delete t.cells[20].g]){f();let first=shot(),next=shot();assert(first>next+500,first+' then '+next)}
 let k=groundKey(t,'a',true,false);t.cells[2].placed=clock-2*DAY;assert.notEqual(groundKey(t,'a',true,false),k,'Old soil cracks');assert.notEqual(groundKey(t,'a',false,false),groundKey(t,'a',true,false));assert.notEqual(groundKey(t,'a',true,true),groundKey(t,'a',true,false));
 // A finer canvas or a dyed picture is always drawn in full.
 let n=0,go=()=>still(t,'x','k',0,0,9,9,()=>n++);go();go();assert.equal(n,1);fine(2,go);assert.equal(n,2);assert.throws(()=>still(t,'y','k',0,0,9,9,()=>{throw Error('no')}));let main=ctx;still(t,'y','k',0,0,9,9,()=>n++);assert.equal(n,3,'A picture that failed is drawn again');assert.equal(ctx,main);rect=real;console.log('Backgrounds passed')}
 // ---- Every page of the change log fits its box.
 for(let [v,title,lines] of CHANGES){let n=lines.reduce((n,s)=>n+11*wrap(s,148).length+6,0);assert(n<=188,v+' is too long for its page: '+n)}
 console.log('Phase 42 passed')
}
