// Run with node phase560.cjs. Shoals, water toys, and the snails and shrimps that clean a water tank, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){},toDataURL:()=>"data:image/png;base64,AA"};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,Image:class{},requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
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
 function caught(kind,o={}){let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);discoverKind(p,clock);entry(p);return p}
 const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
 const ok=()=>assert(valid(copy(state)),'state is valid');
 function resident(kind,o={}){let t=fresh(),p=caughtOne(kind,{name:'Fern',...o});state.wild.carrier=[];t.pet=p;if(isFish(kind)){t.water=1;if(isSea(kind))t.salt=true}t.step=8;delete p.held;p.feeds=1;p.born=clock-6*DAY;routine(t,p);initLife(p);state.ribbons=[];return t}
 const every=f=>{for(let [w,h] of [[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]]){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const log=kind=>(state.log??={})[kind]??={first:clock-60*DAY,traits:[],seen:[],stages:[],pics:[],relics:[],awards:[]};
 // Lets grown critters go on the given days before noon, through the reserve's own rules for keepsakes.
 function gone(kind,...days){let r=state.reserve??=newReserve(noon-60*DAY);for(let d of days){log(baseOf(kind)).relics.push({name:'Fern',at:clock-d*DAY,gift:'Lily pad',...(breedOf(kind)&&{breed:breedOf(kind)})});r.homes[kind]=(r.homes[kind]||0)+1}}
 const near=(a,b,e=.01)=>assert(Math.abs(a-b)<e,a+' is not '+b);

 const home={Stickleback:t=>{build(t,'sand',40,41,42);build(t,'pondweed',40,45);build(t,'crowfoot',50)},Minnow:t=>{build(t,'gravel',40,41,42,43,44,45);build(t,'crowfoot',40);build(t,'pondweed',46)},Bullhead:t=>{build(t,'gravel',40,41,42,43,44,45);build(t,'riverstones',40,50)},Perch:t=>{build(t,'gravel',40,41,42,43);build(t,'driftwood',43);build(t,'pondweed',41,46);build(t,'crowfoot',50)},'Crucian carp':t=>{build(t,'sand',40,41,42,43,44);build(t,'pondweed',41,46,52);build(t,'duckweed',3)},'Arctic char':t=>{build(t,'gravel',40,41,42,43,44,45);build(t,'cobbles',42,50);build(t,'crowfoot',46);t.cool={lv:3}},Eel:t=>{build(t,'sand',40,41,42,43,44);build(t,'riverstones',42,50);build(t,'driftwood',46)}},fish=keys(home).slice(3);
 function couple(kind,o={}){let t=resident(kind,{gender:'Male',...o}),q=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o,gender:'Female'},clock);t.pet.gender='Male';t.pet.name='Fern';q.name='Reed';q.feeds=1;q.born=clock-6*DAY;t.mate=q;routine(t,q);initLife(q);entry(q);tick(clock);return t}
 const laid=(t)=>{t.brood={ms:0,at:clock,child:{...childOf(t.pet,t.mate),kin:kinFor(t.pet,t.mate,clock)}};state.incubator??=newIncubator(clock);return t.brood};
 const world=n=>{fresh();state.known=kinds.slice(0,n);state.awards=['Settled in'];state.wild=null;let w=wildStock(),o=openAreas();for(let i=1;i<o;i++)w[areas[i].key]=true;w.trips=9;state.coins=900;delete state.menus;mapSide=0;spotID=0;dismiss();return state};
 const deep=()=>{let t=fresh();t.water=1;t.step=8;state.coins=5000;state.known=kinds.slice();state.guide=false;return t};
 const put=(t,k,i)=>{if(!left(t,k))assert(buy(t,k),k);return place(t,k,i,clock)};
 const refs=t=>t.cells.flatMap((a,i)=>a.ref!=null?[i+'>'+a.ref]:[]);

 const caughtOne=(kind,o={})=>{let p=caught(kind,o);p.name=o.name||'';return p},names=['Pip','Ivy','Bean','Moss','Bryn'],gravelly=t=>{for(let i of [40,41,42,43,44,45])t.cells[i].g='gravel';for(let i of [46,47])t.cells[i].o=i===46?'crowfoot':'pondweed',t.cells[i].at=clock-DAY;return t};
 function school(n,o={}){let t=gravelly(resident('Minnow',{gender:'Male',seed:11,...o}));for(let i=1;i<n;i++){let p=caughtOne('Minnow',{seed:11+i*37,gender:i%2?'Female':'Male',...o[i]});p.name=names[i-1];p.born=clock-6*DAY;assert(settle(t,p),'joins '+i)}ok();return t}
 const steps=(t,h)=>{for(let i=0;i<h*4;i++){clock+=HR/4;tick(clock)}ok()};
 // ---- Joining.
 {let t=school(6);assert.equal(residents(t).length,6);assert(t.mate&&t.mate.gender!==t.pet.gender);assert.equal(t.shoal.length,SHOAL);
 let p=caughtOne('Minnow',{name:'Last'});assert(!canJoin(t,p)&&!settle(t,p),'a full shoal has no more room');assert.equal(carried().length,1);
 for(let k of fishKinds.filter(k=>k!=='Minnow')){let a=resident(k,{gender:'Male'}),b=caughtOne(k,{gender:'Male'});assert(!canJoin(a,b),k+' live as they always did')}}
 {let t=school(1),dace=caughtOne('Minnow',{breed:3,gender:'Female',name:'Dace'});assert(!canPair(t,dace)&&canJoin(t,dace)&&settle(t,dace));assert(!t.mate&&t.shoal[0]===dace,'another kind joins without pairing');assert.equal(kindOf(t.shoal[0]),'Blackside dace');ok();
 let dry=resident('Frog'),fish=caughtOne('Minnow');assert(!canJoin(dry,fish))}
 // An unnamed newcomer is given a name, and a first shoal is explained once.
 {let t=school(1),p=caughtOne('Minnow',{name:'',gender:'Male'});p.name='';moveIn(t,p);assert(p.name&&t.shoal.includes(p));assert.equal(panel,'shoal');dismiss();let q=caughtOne('Minnow',{name:'',gender:'Male'});moveIn(t,q);assert.notEqual(panel,'shoal')}
 // ---- Leaving, and who comes next.
 {let t=school(4),lead=t.pet,mate=t.mate,rest=[...t.shoal];assert(pickUp(t,lead));assert.equal(t.pet,mate);assert.equal(t.mate,rest.find(p=>p.gender!==mate.gender),'the next in line pairs up');assert.equal(residents(t).length,3);assert.equal(carried()[0],lead);ok();
 while(residents(t).length)assert(pickUp(t,residents(t).at(-1)));assert(!t.shoal&&!t.pet&&!t.mate);ok()}
 {let t=school(5),all=residents(t),p=t.shoal[1],was=t.mate;t.shoal.sort((a,b)=>(a.gender===was.gender)-(b.gender===was.gender));p=t.shoal[0];assert(leadShoal(t,p));assert.equal(t.pet,p);assert.equal(residents(t).length,5);assert(all.every(a=>residents(t).includes(a)));assert.equal(t.mate,was,'it pairs with the same partner if it can');ok();
 let m=t.mate;assert(leadShoal(t,m)&&t.pet===m&&t.mate===p);
 laid(t);let q=t.shoal[0];assert(!leadShoal(t,q)&&t.pet===m,'nobody pushes in while there is an egg');ok()}
 {let t=school(5),p=t.shoal[0],n=residents(t).length,c=state.coins;p.awards.push('Growing up');assert(retire(t,p,clock));assert.equal(residents(t).length,n-1);assert(t.pet&&t.mate);assert(state.friends[0].name===p.name);assert(state.coins>=c+60);ok()}
 // An elder in the shoal says goodbye from the front, and goes by itself if nobody comes.
 {let t=school(4),p=t.shoal[0];p.aged=999;p.life=1;growOld(t,p,clock);assert(p.farewell);draw();growOld(t,p,clock+9*DAY);assert(residents(t).includes(p));retire(t,p,clock);assert(!residents(t).includes(p));ok()}
 // ---- Everyone eats, drinks and grows. Nobody is forgotten.
 {let t=school(6);for(let p of residents(t))p.food=20;assert(hungry(t));care(t,'food',undefined,'',100);assert(residents(t).every(p=>p.food>=90),'one meal feeds all');
 for(let p of residents(t))p.fun=5;care(t,'play');assert(residents(t).every(p=>p.fun===100));
 let g=t.shoal[2],was=g.healthy||0;steps(t,3);assert(g.food<100&&g.healthy>was)}
 {let t=school(3),p=t.shoal[0];p.food=3;p.low=30;assert.equal(needy(t),p,'the hungriest is the one to help')}
 // Fun lasts longer in a shoal, and longest with a loved toy.
 {const left=(n,k)=>{let t=school(n);if(k)t.cells[50]={o:k,at:clock-DAY};for(let p of residents(t))p.fun=100;clock+=HR;tick(clock);return t.pet.fun};
 let one=left(1),two=left(2),three=left(3),toy=left(1,'hoop'),love=left(1,'airstone'),best=left(3,'airstone');near(one,two,1);assert(three>one+10&&toy>one+3&&love>toy+3&&best>max(three,love));assert(best<100)}
 // Six fish cloud the water more than two, and a filter keeps up with all of them.
 {let t=school(6),two=school(2);assert(cloudRate(t,0)>cloudRate(two,0));t.filter=true;assert(cloudRate(t,0)<=1e-9)}
 // Three days without food, and the whole shoal goes and comes back together.
 {let t=school(5),all=residents(t);leaveBay(t,clock);assert(!t.pet&&!t.shoal&&t.gone.shoal.length===3);assert(goneNote(t).includes('shoal'));ok();state=restoreWorld(copy(state));t=tank();comeHome(t,clock);assert.equal(residents(t).length,all.length);assert(residents(t).every(p=>p.food===48));ok()}
 // ---- Saves. Bad ones are refused, and old ones do not need any of this.
 {let t=school(4),s=copy(state),bad=f=>{let q=copy(s);f(q.tanks[0]);assert(!valid(q),f.toString())};assert(valid(s));
 bad(q=>q.shoal=[]);bad(q=>q.shoal[0].kind='Perch');bad(q=>q.water=0);bad(q=>q.shoal=Array(5).fill(q.shoal[0]));bad(q=>q.shoal='x');bad(q=>q.shoal[0].food='lots');bad(q=>{q.mate=null;q.pet=null});
 delete s.tanks[0].shoal;assert(valid(s))}
 {let t=school(3);log('Minnow').toy='spoon';assert(!valid(copy(state)));log('Minnow').toy='airstone';ok()}
 {let t=resident('Frog');delete t.bag.hoop;state=restoreWorld(copy(state));assert.equal(tank().bag.hoop,0);ok()}
 // ---- Swimming: all inside the water, not in one heap, and quickly apart after a tap.
 {let t=school(6),A=area(t),wide=[],heap=0,n=0;for(let i=0;i<4000;i++){T+=.05;let list=shoalAt(t);n++;for(let q of list){assert(q.x>=A.l+10&&q.x<=A.l+A.w-10&&q.y>=poolRoof(t)&&q.y<=A.top+A.h,'in the water');assert(Number.isFinite(q.x+q.y))}
 for(let i=0;i<4;i++)for(let j=0;j<i;j++)if(abs(list[i].x-list[j].x)<12&&abs(list[i].y-list[j].y)<5)heap++;wide.push(max(...list.map(q=>q.x))-min(...list.map(q=>q.x)))}
 assert(heap/n<.25,'hardly ever on top of each other: '+heap/n);assert(avg(wide)<90,'they keep together: '+avg(wide));
 const spread=()=>{let l=shoalAt(t),x=avg(l.map(q=>q.x)),y=avg(l.map(q=>q.y));return avg(l.map(q=>Math.hypot(q.x-x,q.y-y)))};let calm=spread(),m=motion(t);t.pet.trait='Playful';tapGlass(t,m.x+5,m.y);for(let i=0;i<12;i++){T+=.05;shoalAt(t)}assert(spread()>calm*1.15,'they scatter: '+calm+' '+spread());
 clock=new Date(2026,11,27,2).getTime();for(let i=0;i<200;i++){T+=.05;shoalAt(t)}let l=shoalAt(t);assert(l.every(q=>q.sleep));assert(max(...l.map(q=>q.x))-min(...l.map(q=>q.x))>60,'they sleep spread along the bed')}
 console.log('Shoals passed');
 // ---- Toys.
 for(let k in toys)if(!landToys[k]){let a=sprites[k];assert(a&&a.every(r=>r.length===a[0].length),k);assert(waterOnly.includes(k)&&aquatic.includes(k)&&stock[k]);assert(aisleNames.some(s=>aisles[s].includes(k)))}
 assert(fishKinds.every(k=>toys[favToys[k]]),'every fish has a favourite');assert.equal(new Set(fishKinds.map(k=>favToys[k])).size,5);
 {let t=deep();assert(!wetPlace(t,'hoop',44)&&wetPlace(t,'hoop',12));t.water=0;assert(canPlace(t,'hoop',44))}
 for(let kind of fishKinds)for(let k in toys)if(!landToys[k]&&(!rooted({kind})||k===favToys[kind])){let t=resident(kind);if(sleepAt(t.pet,clock))clock=new Date(2026,11,26,23).getTime();assert(!sleepAt(t.pet,clock));t.cells[44]={o:k,at:clock};t.pet.food=t.pet.health=60;t.pet.fun=60;let A=area(t),low=bedFish.includes(kind),there=0,xs=[],ys=[];
 for(let i=0;i<9000;i++){T+=.1;let m=motion(t);assert(m.x>=A.l+8&&m.x<=A.l+A.w-8&&m.y>=poolRoof(t)+5&&m.y<=A.top+A.h,kind+' '+k);if(m.toy!=null){there++;assert.equal(m.toy,44);xs.push(m.x);ys.push(m.y);if(low)assert(m.y>=A.top+BED*16,'a bed fish stays low')}}
 assert(there>250,kind+' plays with '+k+': '+there);assert(max(...xs)-min(...xs)>(rooted({kind})?-1:k==='airstone'?6:20),kind+' moves at the '+k);if(k===favToys[kind])assert(there>500,kind+' loves its '+k+': '+there)}
 {let t=resident('Perch');t.cells[44]={o:'paddle',at:clock};for(let i=0;i<9000&&motion(t).toy==null;i++)T+=.1;assert.equal(doing(t,t.pet),'Playing with the wheel');look()}
 // The favourite is found after an hour together, once for each species, and never given away.
 {let t=resident('Perch');t.cells[44]={o:'hoop',at:clock};steps(t,2);assert(!log('Perch').toy);assert(aboutItem(t,'paddle').includes('Who?'));t.cells[45]={o:'paddle',at:clock};steps(t,.5);assert(!log('Perch').toy);steps(t,1);assert.equal(log('Perch').toy,'paddle');assert(aboutItem(t,'paddle').includes('Loved by perch.'));
 let n=t.log?.length;steps(t,1);assert.equal(log('Perch').toy,'paddle');for(let k of ['Crucian carp','Stickleback'])log(k).toy='hoop';assert(aboutItem(t,'hoop').endsWith('Loved by sticklebacks and crucian carp.'));dismiss();show('pet');profileTab=1;assert(sees('Favourite toy')&&sees('Water wheel'));layout()}
 console.log('Toys passed');
 // ---- Snails and shrimps.
 {let t=deep();state.known=kinds.slice();show('helpers');assert(sees('Pond snails')&&sees('River shrimps')&&!sees('Auto-mister'));every(layout);tap('Hire Pond snails');tap('Hire River shrimps');assert(t.help.snail.on&&t.help.crew.on);ok();
 let dry=fresh();state.known=kinds.slice();show('helpers');assert(sees('Auto-mister')&&sees('Clean-up crew')&&!sees('Pond snails'));every(layout)}
 {let t=resident('Stickleback');t.help={snail:{on:true,level:0,n:0,work:0,at:0}};t.chores=[{name:'Algae',i:20}];steps(t,1);assert(hasJob(t,'Algae'));steps(t,1.25);assert(!hasJob(t,'Algae'));assert.equal(t.help.snail.n,1);t.help.snail.on=false;addJob(t,'Algae',20);steps(t,4);assert(hasJob(t,'Algae'));
 t.help.snail.on=true;assert.equal(snailCount({n:0}),2);assert.equal(snailCount({n:99}),6);look()}
 {const fog=on=>{let t=resident('Stickleback');t.fog=0;if(on)t.help={snail:{on:true,level:0,n:0,work:0,at:0}};agePool(t,stats(t),5);return t.fog};assert(fog(true)<fog(false))}
 // A helper's note in the tank history must never make a save unreadable.
 {let t=resident('Stickleback');t.help={crew:{on:true,level:0,n:0,work:0,at:0}};addJob(t,'Scoop',44);steps(t,3);assert(!t.chores.some(a=>a.name==='Scoop'));assert(t.garden.events.some(e=>e.icon==='shrimp'&&e.text==='The shrimps tidied up.'));ok();historyEvent(t,clock,'not a picture','A test.');assert.equal(t.garden.events[0].icon,'leaf');ok();assert(historyIcons.every(k=>sprites[k]))}
 {let t=resident('Frog');t.help={snail:{on:true,level:0,n:0,work:0,at:0}};t.chores=[{name:'Algae',i:20}];grazeCrew(t,clock,9);assert(hasJob(t,'Algae'),'snails work only in water')}
 // ---- Screens, on every size of phone, and the ways in.
 {let t=school(6);t.help={snail:{on:true,level:0,n:9,work:0,at:0},crew:{on:true,level:0,n:0,work:0,at:0}};t.chores=[{name:'Algae',i:20}];for(let i of [48,50,52,54])t.cells[i]={o:Object.keys(toys)[(i-48)/2],at:clock-DAY};
 every(()=>{dismiss();layout();for(let i=0;i<6;i++){show('shoal');shoalPick=i;layout()}});dismiss();changeView('bays');layout();changeView('home',0);
 show('pet');tap('Shoal');assert.equal(panel,'shoal');let p=t.shoal[1];tap(p.name+' in the shoal');tap('To front');assert.equal(t.pet,p);let n=residents(t).length;tap(t.shoal[0].name+' in the shoal');tap('Carrier');assert.equal(residents(t).length,n-1);assert.equal(carried().length,1);
 assert(has('See the carrier'));openCritter(carried()[0],1);assert(sees('Shoal of 5'));tap('Join the shoal');assert.equal(residents(t).length,6);ok();
 dismiss();draw();let b=hits.find(h=>/of the shoal$/.test(h.label));b.fn();assert.equal(panel,'shoal')}
 {let t=school(1);show('shoal');assert(sees('Three minnows or more'));every(layout);assert(!shoalTip(t).length||!state.wild.shoal);state.wild.shoal=undefined;assert.equal(shoalTip(t).length,1);openShoal();assert.equal(shoalTip(t).length,0)}
 // The first photo of a game, and of the whole shoal, each pay once.
 {let t=school(4),snap=()=>{let g={mode:'photo'},c=state.coins;T+=9;while(motion(t).toy!=null)T+=.3;capture(t,g);return [state.coins-c,g.result]},all=[];for(let i=0;i<4;i++)all.push(snap());assert.equal(all.filter(a=>a[1]==='The whole shoal!  +10 coins').length,1,JSON.stringify(all));
 t=resident('Perch');t.cells[44]={o:'paddle',at:clock};let play=()=>{let g={mode:'photo'};do T+=.1;while(motion(t).toy==null);capture(t,g);return g.result};assert.equal(play(),'Playtime!  +10 coins');assert.notEqual(play(),'Playtime!  +10 coins');assert(log('Perch').toyPic)}
 console.log('Phase 56 passed');
}
