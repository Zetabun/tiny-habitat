// Run with node phase380.cjs. The four kinds of spider, lizard, butterfly and frog, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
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
 const steady=f=>{let seed=11;Math.random=()=>(seed=seed*16807%2147483647)/2147483647;try{return f()}finally{Math.random=dice}};
 // ---- Every kind has its own art, closed eyes, colours, markings, status, facts, map and work in the reserve.
 {assert.equal(breedNames.length,51);assert.equal(new Set([...kinds,...breedNames]).size,96);
 for(let b in breeds){assert(kinds.includes(b));breeds[b].forEach((k,i)=>{
 assert.equal(baseOf(k),b);assert.equal(breedOf(k),i+1);assert.equal(idOf({kind:b,breed:i+1}),k);assert.equal(idOf({kind:b}),b);
 let rows=sprites[k],wide=max(...rows.map(r=>r.length));assert(wide<=22&&rows.length<=(isSea(b)?20:16),k);assert.notEqual(rows.join(),sprites[b].join(),k+' has its own art');for(let r of rows)for(let c of r)assert(c==='.'||P[c],k+' uses known colours: '+c);
 for(let [y,x,l] of lids[k])assert(rows[y]&&x+l.length<=wide,k+' closes its eyes');assert(hide[k]&&hide[k].body.length,k);assert(tints[k],k);
 assert(redLevels[redList[k][0]]&&nature[k].length>=9&&workNames[k]&&reserveSpots[k],k);assert(realKinds.includes(k)&&groupFor(k),k)})
 assert.equal(new Set(sortIds(b).map(k=>nature[k][0])).size,4,'Four different species')}
 for(let k of breeds.Butterfly)assert(sprites[k+' rest']&&lids[k+' rest'],k+' rests');
 // The male moor frog is blue in spring and brown for the rest of the year.
 let he={kind:'Frog',breed:3,gender:'Male',born:noon-20*DAY,grown:true,aged:9};clock=new Date(2027,3,15,12).getTime();assert.equal(seasonOf(clock),0);he.born=clock-20*DAY;assert.equal(tintId(he),'Moor frog');assert.equal(tintId({...he,gender:'Female'}),'Moor frog brown');clock=new Date(2027,6,15,12).getTime();assert.equal(tintId(he),'Moor frog brown');
 console.log('Art, colours and facts passed')}
 // ---- The first catch is always the kind the critter is named after. After that, the ones still to find are likelier.
 steady(()=>{fresh();for(let b in breeds)for(let i=0;i<60;i++)assert(!rollCritter(b).breed,'The first one is the usual kind');
 state.known=kinds.slice();for(let k of kinds)if(!breeds[k])for(let i=0;i<20;i++)assert(!('breed' in rollCritter(k)));
 for(let b in breeds){state.sorts=undefined;for(let i=0;i<80;i++)assert(rollBreed(b)>0,'The first repeat is always a new kind');state.sorts={[breeds[b==='Frog'?'Spider':'Frog'][0]]:{at:clock}};let n=[0,0,0,0];for(let i=0;i<4000;i++)n[rollBreed(b)]++;assert(n[0]>1500&&n[0]<1950,n.join());for(let i of [1,2,3])assert(n[i]>620&&n[i]<920,n.join())}
 state.sorts={'Pool frog':{at:clock}};let n=[0,0,0,0];for(let i=0;i<6000;i++)n[rollBreed('Frog')]++;assert(n[1]<n[2]*.8&&n[1]<n[3]*.8,'Found kinds come less often');ok()});
 console.log('Which kind turns up passed');
 // ---- Finding a kind pays once, and all three pay a little more.
 {fresh();let c=state.coins,p=caughtOne('Frog',{breed:0});assert.equal(state.coins,c+25);assert.equal(state.sorts,undefined);assert.equal(kindOf(p),'Frog');
 let q=caughtOne('Frog',{breed:1});assert.equal(state.coins,c+50);assert(met('Pool frog')&&!met('Tree frog'));assert.equal(kindOf(q),'Pool frog');assert.equal(kindOf(p),'Common frog','The first kind gets its full name once there is another');
 assert(!discoverKind(q));assert.equal(state.coins,c+50);caughtOne('Frog',{breed:2});caughtOne('Frog',{breed:3});assert.equal(state.coins,c+100+SORTPAY);assert.equal(sortsFound('Frog'),4);ok();
 // Through a real trap: the catch screen names the kind and shows its reward.
 resident('Snail');state.known=['Frog','Snail','Newt','Toad'];let w=wildStock();w.carrier=[];w.traps[0]=true;w.bait[0]=1;assert(setTrap(0,0,0,clock));w.set.kind='Spider';state.known.push('Spider');w.set.critter={...rollCritter('Spider'),breed:2,moonlit:false};clock+=2*DAY;checkTrap(clock);assert(trapReady());openForest();tap('Open the trap');revealAt=T-9;assert(sees('You caught a wasp spider!')&&sees('Kind 2 of 4 found  +25 coins'));every(layout);ok();
 console.log('Finds and rewards passed')}
 // ---- Only the same kind can pair, the partner search brings the same kind, and young take after both.
 steady(()=>{for(let b in breeds)for(let i=0;i<4;i++){let t=resident(b,{breed:i,gender:'Male'}),id=idOf(t.pet);
 for(let j=0;j<4;j++)assert.equal(canPair(t,{kind:b,breed:j,gender:'Female'}),!isLoner(b)&&i===j,id+' with '+j);
 if(isLoner(b))continue;let kid=childOf(t.pet,{...t.pet,gender:'Female',name:'Dot'});assert.equal(idOf(kid),id);assert(validGenes(makePet(kid,clock)));
 if(seekPlan(t)){assert(setSeek(t));assert.equal(idOf(state.wild.set.critter),id);assert.equal(state.wild.set.critter.gender,'Female')}ok()}
 let t=resident('Frog',{breed:1,gender:'Male'}),bad=copy(state);bad.tanks[0].mate={...copy(t.pet),breed:2,gender:'Female'};assert(!valid(bad),'Two kinds never share a tank as a pair')});
 console.log('Pairs and young passed');
 // ---- Old saves stay as they were, and broken ones are turned away.
 {let t=resident('Butterfly',{breed:0}),old=copy(state);delete old.sorts;delete old.tanks[0].pet.breed;assert(valid(old));state=restoreWorld(copy(old));assert.equal(idOf(tank().pet),'Butterfly');assert(!tank().pet.breed);ok();
 for(let b of [4,-1,1.5,'1',true]){let s=copy(old);s.tanks[0].pet.breed=b;assert(!valid(s),'breed '+b)}
 resident('Snail');let s=copy(state);s.tanks[0].pet.breed=1;assert(!valid(s),'A snail has one kind');
 for(let bad of [[],'x',{Snail:{at:1}},{Frog:null},{'Pool frog':{at:-1}},{'Pool frog':{at:1.5}},{'Pool frog':{at:1,moon:1}}]){s=copy(old);s.sorts=bad;assert(!valid(s),JSON.stringify(bad))}
 s=copy(old);s.sorts={'Pool frog':{at:noon,moon:true},Frog:{at:noon,moon:true}};assert(valid(s));console.log('Saves passed')}
 // ---- Moonlit finds are remembered for each kind.
 {fresh();caughtOne('Butterfly',{breed:0});caughtOne('Butterfly',{breed:2,moonlit:true});assert(state.sorts['Large blue'].moon);assert(sortMoon('Large blue')&&!sortMoon('Butterfly'));caughtOne('Butterfly',{breed:0,moonlit:true});assert(sortMoon('Butterfly'));ok();
 fresh();caughtOne('Frog',{breed:0});log('Frog').moonlit=clock-9*DAY;assert(sortMoon('Frog'),'One found before kinds were kept still counts')}
 // ---- Each kind has a story of its own. Letting one go helps that kind and no other.
 {for(let b in breeds)for(let i=0;i<4;i++){let t=resident(b,{breed:i,gender:'Male'}),id=idOf(t.pet);state.known=kinds.slice();state.reserve=newReserve(clock-30*DAY);
 let was=Object.fromEntries(sortIds(b).map(k=>[k,storyAt(groupFor(k),clock)-storyAlone(groupFor(k),clock)]));t.pet.born=clock-20*DAY;t.pet.good=20*DAY;t.pet.grown=true;let q=countsFor(t,t.pet);if(i)assert.equal(q,null,'Notices ask for the first kind');
 show('letgo');every(layout);let go=hits.find(h=>h.label.startsWith('Release '));assert(go,id);go.fn();draw();assert.equal(panel,'released');every(layout);assert.equal(copy(state.reserve.homes)[id],1);
 for(let k of sortIds(b)){let d=storyAt(groupFor(k),clock)-storyAlone(groupFor(k),clock);if(k===id)assert(d>was[k],id+' is helped');else near(d,was[k])}
 assert.equal(state.friends[0].breed||0,i);ok()}
 console.log('Stories passed')}
 // ---- Screens: secret until found, then open, with nothing outside its page.
 {fresh();state.menus=null;state.known=['Frog','Snail','Newt','Toad'];openSorts('Pool frog');assert.equal(sortKind,'Frog');assert(sees('1 of 4 kinds found')&&!sees('Moor frog'));every(layout);tap('Kind 2 not found');assert.equal(panel,'sorts');openRed('Pool frog');assert.equal(panel,'sorts','Unfound kinds stay secret');
 tap('Mystery 1 kinds');assert(sees('Find this critter first')||sees('Find your first one'));every(layout);
 state.known=kinds.slice();state.sorts=Object.fromEntries(breedNames.map(k=>[k,{at:clock,moon:true}]));for(let b in breeds){openSorts(b);every(layout);assert(sees('You have found them all!'));for(let k of sortIds(b)){openSorts(b);tap(realName(k)+' facts');assert.equal(redID,k);for(factTab=0;factTab<3;){let f=factTab;every(layout);assert.equal(factTab,f);factTab++}tap('Kinds');assert.equal(panel,'sorts');state.reserve??=newReserve(clock);openHistory(groupFor(k));every(layout)}}
 for(let i=0;i<4;i++){show('status');statusPage=i;every(layout)}ok();
 for(let b in breeds)for(let i=0;i<4;i++)for(let moonlit of [false,true]){let p=caughtOne(b,{breed:i,moonlit,gender:'Female',parents:['Buttercup','Marmalade'],gen:3});wildStock().carrier=[p];openCritter(p,0);every(layout);show('carrier');every(layout)}
 for(let b in breeds)for(let i=0;i<4;i++){let t=resident(b,{breed:i,moonlit:i===2,name:'Marmaladetoo'});for(let p of ['pet','board','care','journal']){show(p);every(layout)}panel='';for(let h of [2,12]){clock=new Date(2026,11,27,h).getTime();t.last=clock;every(layout)}ok()}
 console.log('Screens passed')}
 console.log('Phase 38 passed')
}
