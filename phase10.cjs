// Run with node phase10.cjs. Conservation status and the nature reserve, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
// The home screen icon: every linked file exists, is the size it claims and is an opaque PNG.
{const html=fs.readFileSync(__dirname+'/dist/index.html','utf8'),manifest=JSON.parse(fs.readFileSync(__dirname+'/dist/manifest.webmanifest','utf8'));
for(const link of ['rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png"','rel="manifest" href="manifest.webmanifest"','name="apple-mobile-web-app-title" content="Tiny Habitat"'])assert(html.includes(link),link);
for(const [file,size] of [['apple-touch-icon.png',180],...manifest.icons.map(a=>[a.src,parseInt(a.sizes)])]){const png=fs.readFileSync(__dirname+'/dist/'+file);assert.equal(png.toString('latin1',1,4),'PNG');assert.equal(png.readUInt32BE(16),size,file);assert.equal(png.readUInt32BE(20),size,file);assert.equal(png[25],2,file+' has no transparency');
 const parts=[];for(let i=8;i<png.length;){const n=png.readUInt32BE(i);if(png.toString('latin1',i+4,i+8)==='IDAT')parts.push(png.subarray(i+8,i+8+n));i+=n+12}
 // Leaves fill the top corner. White there means something was printed over the art.
 const [,r,g,b]=require('node:zlib').inflateSync(Buffer.concat(parts));assert(r<120&&g<160&&b<140,file+' starts with leaves '+[r,g,b])}
assert.equal(manifest.start_url,'./');console.log('Home screen icons and manifest passed')}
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
 // A steady home: food, drink, health and chores are kept perfect, so only time and pairs matter.
 function spoil(t){for(let p of [t.pet,t.mate])if(p){p.food=p.drink=p.fun=90;p.health=100}t.chores=[];t.soiling=0;for(let a of t.cells)if(a.w)a.dry=clock+9*DAY}
 function hours(t,h){for(let i=0;i<h;i++){spoil(t);clock+=HR;advance(t,clock)}state.ribbons=[]}
 function pairHome(o={},q={}){
 let t=fresh();build(t,'soil',26,27,28,34);build(t,'leaves',27);build(t,'twigs',28);build(t,'nest',12);
 let a=caughtOne('Woodlouse',{gender:'Male',...o}),b=caughtOne('Woodlouse',{gender:'Female',...q});assert(settle(t,a));a.name='Pip';assert(settle(t,b));b.name='Fern';a.feeds=b.feeds=1;t.step=8;return t
 }
 const sizes=[[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]],spec=k=>helperInfo.find(q=>q[0]===k);
 // A finished habitat that suits both the species and its notice, built only from shop supplies.
 const homes={Frog:{soil:[1,2,3,4,5,6],pond:[33],moss:[1],leaves:[2],twigs:[3],water:[33,33,33,33,33,33,1,2,3,4]},Hedgehog:{soil:[1,2,3,4],leaves:[1,2,3],log:[4]},
 Butterfly:{soil:[1,2,3,4,5],flower:[1,2,3],grass:[4,5],lamp:[12]},Firefly:{soil:[1,2,3,4,5,6,7,9,10,11],reeds:[1],moss:[2],water:[1,2,3,4,5,6,7,9,10,11]},
 'Sand lizard':{sand:[1,2,3,4],lamp:[1],rock:[2],twigs:[3,4]},Cricket:{soil:[1,2,3,4],grass:[1,2,3,4],twigs:[12],lamp:[13]},Woodlouse:{soil:[1,2,3],leaves:[1],twigs:[2]},
 Spider:{soil:[1,2,3],heather:[1,2],branch:[4],twigs:[5,6],log:[9]}};
 function home(kind,o={}){let t=tank();Object.assign(t,newTank(clock),{help:t.help});delete t.gone;state.coins+=900;let c=state.coins;for(let [k,at] of Object.entries(homes[kind]))build(t,k,...at);state.coins=c;
 let p=caughtOne(kind,o);assert(settle(t,p),kind+' fits its own home');p.name='Fern';p.feeds=1;p.born=clock-6*DAY;t.step=8;spoil(t);state.ribbons=[];panel='';return t}
 const by=id=>notices.find(q=>q.id===id),leave=t=>{show('letgo');layout();let b=hits.find(h=>h.label.startsWith('Release '));b.fn();draw();assert.equal(panel,'released');layout()};
 // ---- Every species has one honest status, shown the same way everywhere.
 {assert.deepEqual(keys(redList).sort(),[...kinds,...breedNames].sort());for(let k of keys(redList)){let [code,name,where,fact,tip]=redList[k];assert(redLevels[code]&&name&&where&&fact&&tip);assert(wrap(fact,150).length<=3&&wrap(tip,146).length<=2,k)}
 fresh();caughtOne('Newt');show('status');layout();let kept=state.known;state.known=kinds.slice();for(let k of kinds){show('status');statusPage=floor(kinds.flatMap(a=>breeds[a]?sortIds(a):[a]).indexOf(k)/10);tap(k+' status');assert.equal(panel,'redcard');assert(sees(redLevels[redList[k][0]][0])&&sees(redList[k][1]));layout();tap('Back from status');assert.equal(panel,'status')}state.known=kept;
 openCritter(carried()[0],0);assert(sees('Real life:  Least concern'));tap('Red List status');tap('Back from status');assert.equal(panel,'critter');
 detail='Newt';show('detail');leafPage=0;tap('Status');assert(sees('Great crested newt'));state.known.push('Hedgehog');detail='Hedgehog';show('detail');tap('Status');assert.equal(redID,'Hedgehog');tap('Back from status');assert.equal(panel,'detail');
 state.known=kinds.slice();tab=0;show('book');for(let q of ['LC','VU','NE','EN'])assert(sees(q),q)}
 // ---- Closed until the first release, which counts when the home is right.
 {let t=fresh();show('goals');tap('Reserve');assert.equal(panel,'reserve');assert(sees('first release opens the')||sees('Your first release opens'));layout();assert.equal(state.reserve,undefined);tap('Map');tap('Nature reserve');assert.equal(panel,'reserve');dismiss();
 t=home('Frog');let p=t.pet;p.born=clock-2*DAY;p.grown=true;assert(!canLeave(p));show('letgo');draw();assert.equal(panel,'');show('diary');tap('Release locked');assert(t.pet);p.born=clock-6*DAY;show('diary');tap('Release into the wild');assert(sees('This one counts!'));tap('Not yet');assert(t.pet===p);
 let coins=state.coins;leave(t);assert.equal(state.coins,coins+60);assert(!t.pet);assert.equal(popOf(by('frog')),1);assert.equal(state.reserve.homes.Frog,1);assert.equal(state.friends[0].name,'Fern');assert(sees('A few'));ok();tap('Visit the reserve');assert.equal(panel,'walknews');dismiss();assert.equal(scene,'valley');tap('Notices');assert.equal(panel,'reserve');assert(sees('1 critter lives here'));layout()}
 // ---- What does not count: wrong home, poor health. It still joins the reserve.
 {let t=home('Frog');t.chores=[{name:'Algae',i:33}];assert(!countsFor(t,t.pet));show('letgo');assert(has('Release anyway')&&sees('will not count'));t.chores=[];t.pet.health=69;assert(!countsFor(t,t.pet));t.pet.health=70;assert(countsFor(t,t.pet));t.cells[33].w=5;assert(!countsFor(t,t.pet));leave(t);assert.equal(popOf(by('frog')),1);assert.equal(state.reserve.homes.Frog,2);ok()}
 // ---- All six notices can be finished from a home that also suits the species, and each pays once.
 {fresh();for(let q of notices){let levels=[];for(let i=0;i<q.need;i++){let t=home(q.kind),coins=state.coins;assert(countsFor(t,t.pet)===q,q.id+JSON.stringify(releaseRows(q,t,t.pet)));openNotice(q);layout();assert.equal(popOf(q),i);tap('Release Fern');assert.equal(panel,'letgo');leave(t);levels.push(popLevel(q));
 assert.equal(state.coins-coins,60+(i===q.need-1&&q.coins||0));ok()}
 assert.equal(levels.at(-1),3);assert(noticeDone(q));assert.deepEqual(copy(state.reserve.news),[q.id]);if(q.gift)assert(fitted(q.gift));
 dismiss();let t=home('Woodlouse');assert(guide(t,stats(t)).includes(q.title+' is complete'));tap('Hint');assert.equal(panel,'restored');assert(sees(giftText(q)));layout();assert.equal(state.reserve.news.length,0);tap('Nature reserve');layout();
 t=home(q.kind);let coins=state.coins;assert.equal(countsFor(t,t.pet),null);leave(t);assert.equal(popOf(q),q.need);assert.equal(state.coins,coins+60);assert.equal(state.reserve.news.length,0);openNotice(q);assert(sees('Thank you'));layout()}
 assert.equal(notices.filter(noticeDone).length,7);assert.equal(followed(),undefined);show('reserve');assert(sees('7 of 9 thriving'));state.rack={n:1};state.slots=6;while(state.tanks.length<6)state.tanks.push(newTank(clock));state.known=kinds.slice();assert(nextGoal().s.includes('to help the reserve'));state.reserve.work=Object.fromEntries(notices.map(q=>[q.id,workCosts.map(()=>clock)]));ok();assert.equal(nextGoal(),null)}
 // ---- Gifts can be stored, and unfinished ones lead to their notice.
 {openCounterShop();assert(sees('Pads'));tap('Pond garden');layout();tap('Store');assert(!fitted('pads'));tap('Place');assert(fitted('pads'));fresh();openCounterShop('pads');assert(sees('A gift for'));tap('Find');assert.equal(panel,'notice');assert.equal(noticeID,'frog');layout();ok()}
 console.log('Statuses, first release, all six notices, rewards and gifts passed');
 // ---- Following, goals and choosing the best resident in any bay.
 {let t=home('Woodlouse');leave(t);dismiss();state.slots=3;state.tanks.push(newTank(clock),newTank(clock));assert.equal(followed().id,notices[0].id);state.known=['Woodlouse','Hedgehog','Snail','Newt','Ladybird'];assert(nextGoal().s.includes('6 species to open the Orchard'));state.known.push('Firefly');assert(nextGoal().s.includes('7 species to unlock bay 4'));state.slots=4;state.tanks.push(newTank(clock));assert.equal(followed().id,'hedgehog');assert(nextGoal().s.includes('Release 2 more hedgehogs for Hedgehog haven.'));nextGoal().go();assert.equal(panel,'notice');
 openNotice(by('cricket'));tap('Follow');assert.equal(state.reserve.follow,'cricket');assert.equal(followed().id,'cricket');ok();draw();tap(hits.find(h=>/^Find a|^Search/.test(h.label)).label);assert.equal(panel,'wild');
 t=home('Cricket');openNotice(by('cricket'));t.pet.born=clock-DAY;assert(has('Visit Fern'));t.pet.born=clock-6*DAY;state.current=1;assert(nextGoal().s.includes('Fern is ready'));openNotice(by('cricket'));tap('Release Fern');assert.equal(state.current,0);assert.equal(panel,'letgo');dismiss()}
 // ---- A pair: the partner stays behind, whichever one leaves.
 {let t=home('Woodlouse',{gender:'Male'}),b=caughtOne('Woodlouse',{gender:'Female'});assert(settle(t,b));b.name='Moss';b.born=clock-6*DAY;swapPair(t);let a=t.pet,m=t.mate;leave(t);assert.equal(t.pet,m);assert(!t.mate);assert.equal(state.friends[0].name,a.name);ok()}
 // ---- Elders count too, by hand or while the player is away.
 {fresh();let t=home('Hedgehog');t.pet.farewell=clock;show('farewell');tap('Say goodbye');assert.equal(panel,'released');assert.equal(popOf(by('hedgehog')),1);
 t=home('Hedgehog');t.pet.farewell=clock;t.pet.health=20;show('farewell');tap('Say goodbye');assert.equal(panel,'letgo');assert(sees('will not count'));dismiss();assert(t.pet);
 t.pet.health=100;t.pet.food=t.pet.drink=100;t.pet.born=clock-t.pet.life*DAY-9*DAY;t.pet.farewell=clock-FAREWELL+1000;state.seenAt=t.last=clock;clock+=2*HR;state.ribbons=[];resumeWorld(clock);assert(!t.pet);assert(noticeDone(by('hedgehog')));let rows=absence.pages.flatMap(p=>p.rows.map(r=>r[1])).join('|');assert(rows.includes('Hedgehog haven complete!'),rows);layout();dismiss();show('wild');tap('Nature reserve');assert.equal(panel,'restored');layout();ok()}
 console.log('Following, goals, pairs, elders and time away passed');
 // ---- Older saves keep earlier releases. A golden heart is not a release. Damaged saves are refused.
 {let t=home('Frog');leave(t);dismiss();let old=copy(state);delete old.reserve;old.log.Frog.relics.push({name:'x',at:1,gift:'Golden heart'});assert(valid(old));let n=old.log.Frog.relics.length-1;state=restoreWorld(old);assert.equal(state.reserve.homes.Frog,n);assert.equal(popOf(by('frog')),0);ok();
 let clean=blank(clock);assert(valid(copy(clean)));assert.equal(restoreWorld(clean).reserve,undefined);let good=copy(state);
 for(let bad of [s=>s.reserve='x',s=>s.reserve=[],s=>s.reserve.at=-1,s=>s.reserve.homes=null,s=>s.reserve.homes.Dragon=1,s=>s.reserve.homes.Frog=1.5,s=>s.reserve.pop.frog=4,s=>s.reserve.pop.dragon=1,s=>s.reserve.pop.frog='2',s=>s.reserve.follow='dragon',s=>delete s.reserve.follow,s=>s.reserve.news=['x'],s=>s.reserve.news=null]){let s=copy(good);bad(s);assert(!valid(s),bad.toString())}}
 // ---- Every panel, day and night, at seven sizes and every stage of recovery.
 for(let [w,h] of sizes){innerWidth=w;innerHeight=h;resize();
 for(let hour of [12,23])for(let full of [0,1,2,3]){fresh();let t=home('Frog');clock=new Date(2026,11,26,hour).getTime();t.pet.born=clock-6*DAY;t.last=clock;
 if(full){state.reserve=newReserve(clock);for(let k of kinds)state.reserve.homes[k]=full*40;for(let q of notices)state.reserve.pop[q.id]=full===3?q.need:full-1}
 for(let known of [['Frog'],kinds.slice()]){state.known=known;show('reserve');layout();show('status');layout();show('goals');layout();show('wild');layout();for(let q of notices){openNotice(q);layout();doneID=q.id;if(full){show('restored');layout()}}}
 for(let k of kinds){openRed(k,'pet');layout();t.pet.kind=k;t.pet.name='Wwwwwwwwwwww';show('letgo');layout();profileTab=0;show('pet');profileTab=4;layout();if(state.log[k]){detail=k;show('detail');leafPage=3;layout();leafPage=0}}
 for(let k of ['pads','goldbloom','glowcap'])unlockDecor(k);openCounterShop('glowcap');layout();dismiss();layout()}}
 console.log('Older saves, damaged saves and all new panels at seven sizes passed')
}
