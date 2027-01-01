// Run with node phase500.cjs. Nine more kinds of fish, a habit for every fish, their maps and cards, using the script shipped in index.html.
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
 function resident(kind,o={}){let t=fresh(),p=caughtOne(kind,{name:'Fern',...o});state.wild.carrier=[];t.pet=p;if(isFish(kind)){t.water=1;if(isSea(kind))t.salt=true}t.step=8;delete p.held;p.feeds=1;p.born=clock-6*DAY;routine(t,p);initLife(p);state.ribbons=[];return t}
 // The garden behind the tank is painted once for each size and season. Painting it again for every page is most of the work.
 {const paint=greenhouse,seen={};greenhouse=()=>{let k=[W,H,seasonOf()].join();if(seen[k])return;seen[k]=1;paint()}}
 const every=f=>{for(let [w,h] of [[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]]){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const log=kind=>(state.log??={})[kind]??={first:clock-60*DAY,traits:[],seen:[],stages:[],pics:[],relics:[],awards:[]};
 // Lets grown critters go on the given days before noon, through the reserve's own rules for keepsakes.
 function gone(kind,...days){let r=state.reserve??=newReserve(noon-60*DAY);for(let d of days){log(baseOf(kind)).relics.push({name:'Fern',at:clock-d*DAY,gift:'Lily pad',...(breedOf(kind)&&{breed:breedOf(kind)})});r.homes[kind]=(r.homes[kind]||0)+1}}
 const near=(a,b,e=.01)=>assert(Math.abs(a-b)<e,a+' is not '+b);

 const home={Stickleback:t=>{build(t,'sand',40,41,42);build(t,'pondweed',40,45);build(t,'crowfoot',50)},Minnow:t=>{build(t,'gravel',40,41,42,43,44,45);build(t,'crowfoot',40);build(t,'pondweed',46)},Bullhead:t=>{build(t,'gravel',40,41,42,43,44,45);build(t,'riverstones',40,50)},Perch:t=>{build(t,'gravel',40,41,42,43);build(t,'driftwood',43);build(t,'pondweed',41,46);build(t,'crowfoot',50)},'Crucian carp':t=>{build(t,'sand',40,41,42,43,44);build(t,'pondweed',41,46,52);build(t,'duckweed',3)},'Arctic char':t=>{build(t,'gravel',40,41,42,43,44,45);build(t,'cobbles',42,50);build(t,'crowfoot',46);t.cool={lv:3}},Eel:t=>{build(t,'sand',40,41,42,43,44);build(t,'riverstones',42,50);build(t,'driftwood',46)}},fish=keys(home).slice(3);
 function couple(kind,o={}){let t=resident(kind,{gender:'Male',...o}),q=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o,gender:'Female'},clock);t.pet.gender='Male';t.pet.name='Fern';q.name='Reed';q.feeds=1;q.born=clock-6*DAY;t.mate=q;routine(t,q);initLife(q);entry(q);tick(clock);return t}
 const laid=(t)=>{t.brood={ms:0,at:clock,child:{...childOf(t.pet,t.mate),kin:kinFor(t.pet,t.mate,clock)}};state.incubator??=newIncubator(clock);return t.brood};
 const world=n=>{fresh();state.known=kinds.slice(0,n);state.awards=['Settled in'];state.wild=null;let w=wildStock(),o=openAreas();for(let i=1;i<o;i++)w[areas[i].key]=true;w.trips=9;state.coins=900;delete state.menus;mapSide=0;spotID=0;dismiss();return state};
 const ids=fishKinds.flatMap(k=>[k,...breeds[k]||[]]),extra=ids.filter(k=>breedOf(k)),nightly=id=>!!profileOf(baseOf(id)).nocturnal,bed=k=>['sand','gravel'].includes(k);
 const steadyDice=f=>{let seed=11;Math.random=()=>(seed=seed*16807%2147483647)/2147483647;try{return f()}finally{Math.random=dice}};
 // One fish of one kind at home, awake and content, with the first thing its habit needs.
 function tankOf(id,{o=signatures[id].at?.[0],hour=nightly(id)?22:12,...rest}={}){
  let k=baseOf(id),t=resident(k,{breed:breedOf(id),gender:signatures[id].only||'Male',look:[0,0,2,0],...rest}),p=t.pet;clock=new Date(2027,3,14,hour).getTime();t.last=clock;p.born=clock-9*DAY;p.seed=7;p.trait='Curious';p.food=p.drink=p.fun=p.health=90;
  for(let c of t.cells){c.g='bark';delete c.o;delete c.w;delete c.ref}if(bed(o))t.cells[50].g=o;else if(o)t.cells[50].o=o;
  p.name='Fern';state.known=kinds.slice();state.sorts=Object.fromEntries(breedNames.map(q=>[q,{at:clock}]));entry(p);initLife(p);state.guide=false;return t
 }
 function moments(t,secs=300,step=.15){let list=[];for(T=40;T<40+secs;T+=step){let m=motion(t);if(m.action===2)list.push([T,m])}return list}
 // ---- Nine kinds, with everything a kind needs.
 {assert.equal(ids.length,52);assert.equal(extra.length,39);assert.equal(keys(breeds).length,17);
 for(let id of extra){assert(isFish(id)&&sprites[id+' beat']&&(sprites[id+' eyes shut beat']||poolKinds.includes(baseOf(id))&&sprites[id+' beat eyes shut']),id);assert.equal(sprites[id].join('').replace(/[^w]/g,'').length>2||['Starfish','Beadlet anemone'].includes(baseOf(id)),true,id+' has an eye');assert.equal(sprites[id][0].length,sprites[baseOf(id)][0].length,id+' is as wide as its group');
 assert(aquatic.includes(kindLikes[id]),id+' likes something that goes under water');assert.notEqual(sprites[id].join(),sprites[id+' eyes shut'].join())}
 // Each coat shows on each kind, and the natural colours too.
 for(let id of [...kinds,...breedNames]){let body=sprites[id].join('').replace(/[.kw]/g,''),seen=[0,1,2,3,4,5].map(coat=>[...body].map(c=>({...tints[id],...palette(coat)})[c]||P[c]).join());assert.equal(new Set(seen).size,6,id);for(let c=1;c<6;c++)assert([...body].filter(q=>palette(c)[q]).length>body.length*.3,id+' shows its coat')}
 assert.deepEqual(['EN','EN','CR'],['Greek stickleback','Blackside dace','Lez bullhead'].map(k=>redList[k][0]));console.log('Kinds passed')}
 // ---- Maps: in the right countries, on both sides of the ocean.
 {const at=(k,lat,lon,id='europe')=>{let m=maps[id];return nativeAt(k,id,floor((m.t-lat)/m.dy)*m.w+floor((lon-m.l)/m.dx))},on=(k,id)=>rangeRuns(k,id).filter(a=>a[3]==='on').reduce((n,a)=>n+a[2],0);
 assert.equal(rangeGrid('america').length,maps.america.w*maps.america.h);
 const coast=['Starlet anemone','Ochre star'];for(let id of extra){let close=nature[id][9]||'europe',spot=nature[id][8].find(a=>a[0]==='@');if(!spot){assert(on(id,'world')>(close==='newzealand'||coast.includes(id)?8:12)&&on(id,close)>(coast.includes(id)?40:120),id);continue}for(let k of ['world',close]){let m=maps[k],[u,v]=rangeSpot(m,spot[1],spot[2]);assert(u>2&&v>2&&u<m.w-3&&v<m.h-3,id+' has its mark on '+k);let a=rangeGrid(k);assert([0,1,-1].some(d=>[0,1,-1].some(e=>a[(v+d)*m.w+u+e])),id+' is on land')}}
 for(let [k,yes,no,id] of [['Brook stickleback',[[50,-100],[45,-90]],[[35,-90],[60,-135]],'america'],['Fathead minnow',[[40,-95],[52,-105]],[[40,-120],[60,-140]],'america'],['Mottled sculpin',[[43,-88],[40,-80]],[[31,-90],[45,-115]],'america'],['Swamp minnow',[[52,20],[56,40]],[[52,-1],[45,2]]],['Alpine bullhead',[[49.2,20],[65,18]],[[52,-1],[52,10]]],['Ninespine stickleback',[[60,15],[62,40]],[[40,-4],[45,10]]]]){for(let [a,b] of yes)assert(at(k,a,b,id),k+' lives at '+a+', '+b);for(let [a,b] of no)assert(!at(k,a,b,id),k+' does not live at '+a+', '+b)}
 fresh();state.known=kinds.slice();state.sorts=Object.fromEntries(breedNames.map(q=>[q,{at:clock}]));
 for(let id of extra){openRed(id,'sorts');every(()=>{for(factTab=0;factTab<3;){let f=factTab;layout();factTab=f+1}factTab=0});factTab=1;assert(sees('Native home'));factTab=2;assert(sees(nature[id][0].split(' ')[0]));factTab=0}
 console.log('Maps passed')}
 // ---- The graph starts at the real status and releases lift it.
 for(let id of extra){fresh();state.known=kinds.slice();state.sorts={[id]:{at:clock-50*DAY}};state.reserve=newReserve(noon-60*DAY);let q=groupFor(id),was=storyAt(q,clock);assert.equal(was,storyStart[redList[id][0]]+(nature[id][3]==='down'?was-storyStart[redList[id][0]]:0));gone(id,30,20,10);assert(storyAt(q,clock)>was+.3,id);ok()}
 console.log('Graphs passed');
 // ---- Sixteen habits. Each happens now and then, in the right place, and can be watched from start to end.
 {let names=new Set(keys(signatures).map(k=>signatures[k].name));assert.equal(names.size,keys(signatures).length,'No two habits share a name');assert.deepEqual(keys(signatures).sort(),[...kinds,...breedNames].sort());
 for(let id of ids){let g=signatures[id];assert(habitArt[id]&&g.hint.length<75&&g.fact.length<75,id);for(let a of profileOf(baseOf(id)).acts)assert.notEqual(a,g.name);
 for(let o of g.at||[undefined]){if(o)assert(aquatic.includes(o),id+' '+o);let t=tankOf(id,{o}),list=moments(t,400),share=list.length/2667,A=area(t);assert(share>.015&&share<.25,id+' '+o+' '+share);
 let s=list.map(a=>a[1].sign);assert(s.every(a=>a>=0&&a<=1)&&min(...s)<.2&&max(...s)>.8,id+' from start to end');for(let [,m] of list)assert(m.wet&&!m.sleep&&!m.dining&&m.x>=A.l&&m.x<=A.l+A.w&&m.y>=A.top&&m.y<=A.top+A.h,id);
 if(o){let [x,y]=tilePoint(50);assert(list.filter(a=>!a[1].visit).every(([,m])=>abs(m.x-x)<14&&y-m.y>=-6&&y-m.y<=16),id+' is by the '+o)}
 for(let [when,m] of list.slice(0,3)){T=when;assert.equal(doing(t,t.pet),g.name);draw()}
 let rest=new Set;for(T=40;T<400;T+=.2)rest.add(motion(t).action);if(!o||!bed(o)){t.cells[42].o=profileOf(t.pet.kind).home[0];for(T=40;T<900;T+=.2)rest.add(motion(t).action);assert(rest.has(0)&&rest.has(1),id+' still shows both other habits')}}
 if(g.at)assert.equal(moments(tankOf(id,{o:null})).length,0,id+' needs a place');if(g.only)assert.equal(moments(tankOf(id,{gender:g.only==='Male'?'Female':'Male'})).length,0,id+' '+g.only);
 let t=tankOf(id);t.pet.food=20;assert.equal(moments(t,120).length,0,id+' hungry');assert.equal(moments(tankOf(id,{hour:nightly(id)?12:23}),120).length,0,id+' asleep');
 // Moonlit, marked, near each wall, at every size, and with a partner.
 t=tankOf(id,{look:[3,2,4,2],moonlit:true,coat:2});for(let v=0;v<=1.001;v+=.05)for(let x of [area(t).l+13,X,area(t).l+area(t).w-13])for(let flip of [false,true])for(let s of [.5,1,1.5,2])signArt(t,{action:2,sign:min(1,v),flip},x,Y,s);
 let q=copy(t.pet);q.gender=q.gender==='Male'?'Female':'Male';q.seed=20;q.name='Ivy';t.mate=q;for(T=40;T<80;T+=.7)draw()}
 console.log('Habits passed')}
 // ---- Seeing one fills in the page, once, and the clue is there until then.
 for(let id of ids){let t=tankOf(id),g=signatures[id];detail=id;leafPage=0;show('detail');every(layout);let page=look();assert(page.includes(g.hint.split(' ').slice(0,3).join(' '))&&!page.includes(g.name),id);dismiss();let [when]=moments(t,400)[0];T=when;draw();assert(seenSign(id),id);detail=id;leafPage=0;show('detail');every(layout);assert(look().includes(g.name),id);dismiss();ok()}
 console.log('Watching passed');
 // ---- Pairs, young, cards and the Kinds page.
 steadyDice(()=>{for(let id of extra.filter(k=>!isLoner(baseOf(k)))){let k=baseOf(id),t=couple(k,{breed:breedOf(id)});assert(canPair({...t,mate:null},t.mate),id);assert(!canPair({...t,mate:null},{...t.mate,breed:breedOf(id)%3+1}),id);let kid=childOf(t.pet,t.mate);assert.equal(idOf(kid),id);laid(t);every(layout);for(let v of ['pet','care','stats','fit','likes','journal','tree','mate']){show(v);every(layout)}dismiss();ok()}});
 {fresh();state.known=kinds.slice();for(let k of ['Stickleback','Minnow','Bullhead']){state.sorts={};openSorts(k);assert(sees('1 of 4 kinds found'));let c=state.coins;for(let i of [1,2,3])caughtOne(k,{breed:i});state.wild.carrier=[];assert.equal(state.coins,c+75+SORTPAY);openSorts(k);assert(sees('4 of 4 kinds found'));every(layout);if(sortPage)tap('Earlier kinds');tap('Frog kinds');assert.equal(sortKind,'Frog');cardsAt=-99;dismiss();draw()}
 checkCards();show('cards');cardPage=kindPages();assert(sees('Kinds 1/'+sortPages()));tap('Next page');assert(sees('Kinds 2/'+sortPages()));every(layout);tap('Next page');for(let i=3;i<=sortPages();i++){assert(sees('Kinds '+i+'/'+sortPages()));every(layout);tap('Next page')}assert.equal(cardPage,starPage());tap('Previous page');assert(sees('Kinds '+sortPages()+'/'));
 for(let id of extra){assert.equal(pageOf(id+':0'),kindPages()+floor(keys(breeds).indexOf(baseOf(id))/4));cardID=id+':0';state.cards.got[cardID]??=1;openCard(id+':0');every(layout)}assert.equal(pageOf('star:all frog'),kindPages());assert.equal(pageOf('star:all minnow'),kindPages()+1);assert.equal(cardIds.length,266);ok()}
 console.log('Phase 50 passed');
}
