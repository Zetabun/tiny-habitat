// Run with node phase370.cjs. Fact pages, native maps and the story of each real species, using the script shipped in index.html.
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
 function caughtOne(kind,o={}){let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);entry(p);return p}
 const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
 const ok=()=>assert(valid(copy(state)),'state is valid');
 function resident(kind,o={}){let t=fresh(),p=caughtOne(kind,{name:'Fern',...o});state.wild.carrier=[];t.pet=p;if(isFish(kind)){t.water=1;if(isSea(kind))t.salt=true}t.step=8;delete p.held;p.feeds=1;p.born=clock-6*DAY;routine(t,p);initLife(p);state.ribbons=[];return t}
 const every=f=>{for(let [w,h] of [[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]]){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const log=kind=>(state.log??={})[kind]??={first:clock-60*DAY,traits:[],seen:[],stages:[],pics:[],relics:[],awards:[]};
 // Lets grown critters go on the given days before noon, through the reserve's own rules for keepsakes.
 function gone(kind,...days){let r=state.reserve??=newReserve(noon-60*DAY);for(let d of days){log(baseOf(kind)).relics.push({name:'Fern',at:clock-d*DAY,gift:'Lily pad',...(breedOf(kind)&&{breed:breedOf(kind)})});r.homes[kind]=(r.homes[kind]||0)+1}}
 const near=(a,b,e=.01)=>assert(Math.abs(a-b)<e,a+' is not '+b);
 // ---- Facts: every species has a full page, and nothing is claimed for creatures from stories.
 {assert.deepEqual(Object.keys(nature).sort(),[...kinds,...breedNames].sort());assert.equal(realKinds.length,94);
 for(let k of kinds){let [sci,size,eats,trend,where,count,home,note,range]=nature[k];assert(home&&Array.isArray(range)&&range.length,k);
 if(mythic(k)){assert(!sci&&!trend&&!count);continue}
 assert(/^[A-Z][a-z]+ [a-z]+$/.test(sci),k+' has a scientific name');assert(size&&eats&&count&&trendInfo[trend],k);assert(trend==='none'||trend==='mix'?!where:where,k+' says where its trend was measured')}
 fresh();state.known=kinds.slice();
 every(()=>{for(let k of kinds)for(factTab=0;factTab<(mythic(k)?2:3);){let f=factTab;openRed(k,'status');factTab=f;layout();assert.equal(factTab,f);factTab++}});
 openRed('Hedgehog','status');assert(sees('Vulnerable'));tap('Where it lives');assert(sees('Western and northern Europe')&&sees('Native home'));tap('Facts page');assert(sees('Erinaceus europaeus')&&sees('Falling in the British'));tap('Red List status page');assert(sees('You can help'));
 openRed('Snail');tap('Facts page');assert(sees('Not known'));openRed('Moss sprite');assert(!has('Facts page')&&!has('Your story')&&has('Reserve'));tap('Where it lives');assert(sees('Not a real animal'));
 state.known=['Snail'];panel='';openRed('Hedgehog');assert.notEqual(panel,'redcard','Unknown species stay secret');
 console.log('Fact pages passed')}
 // ---- Maps: every native home can be seen, in the right countries and never on the wrong side of a coast.
 {const at=(k,lat,lon,id='europe')=>{let m=maps[id];return nativeAt(k,id,floor((m.t-lat)/m.dy)*m.w+floor((lon-m.l)/m.dx))};
 for(let id in maps){let m=maps[id],a=rangeGrid(id);assert.equal(a.length,m.w*m.h);assert(a.every(c=>c>=0&&c<mapCodes.length));let land=a.filter(Boolean).length/a.length;assert(land>(id==='newzealand'?.04:.25)&&land<(id==='nile'?.8:.75),id)}
 for(let k of kinds)for(let id of ['world',nature[k][9]||'europe']){let n=rangeRuns(k,id).filter(a=>a[3]==='on').reduce((s,a)=>s+a[2],0);if(nature[k][8][0][0]==='@')assert.equal(n,0);else if(id!=='world')assert(n>40,k+' shows on '+id);else assert(n>0,k+' shows on the world map')}
 for(let [k,yes,no] of [['Frog',[[52,-1],[61,15],[53,-8]],[[38,-4],[33,3],[36,-30]]],['Hedgehog',[[52,-1],[40,-4],[47,2]],[[55,60],[33,3]]],['Sand lizard',[[52,10],[50,30]],[[56,-4],[40,-4]]],['Gecko',[[40,-4],[35,3]],[[52,-1],[52,10]]],['Newt',[[52,-1],[52,10]],[[53,-8],[40,-4]]],['Toad',[[52,-1],[52,20]],[[53,-8]]],['Spider',[[52,10]],[[55,-4],[40,-4]]],['Scorpion',[[43,11]],[[52,-1]]]]){for(let [a,b] of yes)assert(at(k,a,b),k+' lives at '+a+', '+b);for(let [a,b] of no)assert(!at(k,a,b),k+' does not live at '+a+', '+b)}
 {let m=maps.europe,a=rangeGrid('europe');for(let i=0;i<a.length;i++)if(a[i])assert(!nativeAt('Hermit crab','europe',i),'A sea animal stays in the sea');else assert(!nativeAt('Frog','europe',i))}
 {let m=maps.mexico,[,lat,lon]=nature.Axolotl[8][0],[u,v]=rangeSpot(m,lat,lon);assert(rangeGrid('mexico')[v*m.w+u]===mapCodes.indexOf('MX'))}
 console.log('Native maps passed')}
 // ---- The story starts at the real status, follows the real trend alone, and only ever climbs with help.
 {fresh();state.known=kinds.slice();state.reserve=newReserve(clock);let start={CR:0,EN:1,VU:2,NE:3,DD:3,NT:3,LC:4};
 assert.equal(groups.length,94);for(let q of groups){assert.equal(storyBand(storyAt(q,clock)),start[redList[q.kind][0]],q.kind);let t=nature[q.kind][3],later=storyAlone(q,clock+400*DAY),now=storyAlone(q,clock);assert(t==='down'?later<now:t==='up'?later>now:later===now,q.kind);assert(later>0&&later<6)}
 let before=JSON.stringify(redList),q=groupFor('Hedgehog');gone('Hedgehog',0);let one=storyAt(q,clock);near(one,2.7);assert(storyAt(q,clock+30*DAY)>one);
 for(let k of realKinds){fresh();state.known=kinds.slice();gone(k,58,50,41,33,20,12,5,1);let q=groupFor(k),last=0;for(let d=-58;d<200;d++){let v=storyAt(q,clock+d*DAY);assert(v>=last-1e-9&&v<6,k);last=v}assert(storyAt(q,clock)>storyAlone(q,clock)+1)}
 // Twelve releases or so bring even the axolotl back.
 fresh();state.known=kinds.slice();gone('Axolotl',...Array.from({length:12},(_,i)=>55-i*4));assert.equal(storyBand(storyAt(groupFor('Axolotl'),clock)),5);assert.equal(JSON.stringify(redList),before,'Real statuses never change');
 console.log('Real starts, trends and releases passed')}
 // ---- Good news is paid once for each step, kept until it is opened, and never paid for slipping back.
 {fresh();state.known=kinds.slice();gone('Hedgehog',50,40,30,20);gone('Frog',9);storyCheck();assert.deepEqual(copy(state.reserve.ups),[['Hedgehog',2,3]].map(a=>[a[0],a[1],storyBand(storyAt(groupFor('Hedgehog'),clock))]));ok();
 let c=state.coins,steps=state.reserve.ups[0][2]-2;storyCheck();assert.equal(state.reserve.ups.length,1);openReserve();assert.equal(panel,'better');assert.equal(state.coins,c+steps*STORYPAY);assert(sees('Good news!'));every(layout);tap('Hedgehogs story');assert.equal(panel,'history');openReserve();assert.equal(panel,'reserve');storyCheck();assert.equal(state.reserve.ups.length,0);ok();
 // More than four species at once take turns.
 state.reserve.best={};for(let k of realKinds)gone(k,55,50,45,40,35,30,25,20);
 // The two rare kinds pay for their own notices first.
 for(let q of rescues){openReserve();assert.equal(panel,'restored');every(layout)}dismiss();storyCheck();let n=state.reserve.ups.length;assert(n>8);let paid=state.coins;for(let i=0;i<Math.ceil(n/4);i++){openReserve();assert.equal(panel,'better');every(layout)}openReserve();assert.equal(panel,'reserve');assert(state.coins>paid);ok();
 // A real release from a tank is dated once and never counted as older than it is.
 let t=fresh();t=resident('Snail');state.known=kinds.slice();state.reserve=newReserve(clock-300*DAY);let p=t.pet;assert(canLeave(p));releaseResident(t,p);assert.equal(storyEvents(groupFor('Snail')).length,1);assert.equal(storyEvents(groupFor('Snail'))[0].at,clock);assert(!state.reserve.ups?.length);ok();
 console.log('Good news passed')}
 // ---- Habitat work is open to every real species after three releases, and each job is paid once.
 {fresh();state.known=kinds.slice();gone('Newt',9,6);let q=groupFor('Newt');state.coins=9000;assert(!doWork(q));openHistory(q);assert(has('Release 1 more to start work'));gone('Newt',3);let v=storyAt(q,clock);openHistory(q);
 for(let i=0;i<5;i++){let b=hits.find(h=>h.label.startsWith('Dig a newt pool'))||(draw(),hits.find(h=>h.label.startsWith('Dig a newt pool')));b.fn();assert.equal(panel,'confirm');tap('Confirm');assert.equal(panel,'history');every(layout)}
 assert.equal(state.coins,9000-6750);assert(!doWork(q));assert(has('Home complete!'));assert(storyAt(q,clock)>v+.4);assert.equal(state.reserve.work.newt,undefined);ok();
 for(let q of groups)assert(workNames[q.id],q.id);
 for(let bad of [r=>r.care={Newt:[1,2,3,4,5,6]},r=>r.care={Frog:[1]},r=>r.care={'Moss sprite':[1]},r=>r.best={Newt:6},r=>r.best={Dragon:1},r=>r.ups=[['Newt',3,2]],r=>r.ups=[['Newt',1]],r=>r.ups='x']){let s=copy(state);bad(s.reserve);assert(!valid(s),bad.toString())}
 console.log('Habitat work and damaged saves passed')}
 // ---- Saves from before the story start it from their keepsakes.
 {fresh();state.known=kinds.slice();gone('Toad',30,20,10);gone('Frog',12);let old=copy(state);delete old.reserve.care;delete old.reserve.best;delete old.reserve.ups;assert(valid(copy(old)));state=restoreWorld(copy(old));assert.equal(storyEvents(groupFor('Toad')).length,3);old.log.Toad.relics=[];assert(valid(copy(old)));state=restoreWorld(copy(old));assert.equal(storyEvents(groupFor('Toad')).length,3);ok()}
 // ---- Every graph fits, from nothing released to a full history.
 {for(let mode of [0,1,2,3]){fresh();state.known=mode===1?['Snail']:kinds.slice();state.reserve=newReserve(clock-[0,3,60,900][mode]*DAY);state.coins=9000;if(mode>1)for(let k of realKinds)gone(k,...Array.from({length:mode===3?60:3},(_,i)=>(mode===3?14:9)*(i+1)));if(mode===3)for(let q of groups){if(!q.free){state.reserve.pop[q.id]=q.need;state.reserve.past[q.id]=Array(q.need).fill(clock-9*DAY)}for(let i=0;i<4;i++)doWork(q)}state.reserve.ups=[];state.coins=9000;ok();
 every(()=>{for(trendPage=0;trendPage<3;){let n=trendPage;show('trends');layout();assert(sees('Game numbers, not real counts'));trendPage=n+1}trendPage=0;for(let q of groups){if(!met(q.kind))continue;openHistory(q);layout();tap('Earlier');layout();historyAt=null}})}
 openRed('Toad','status');tap('Your story');assert.equal(panel,'history');assert(sees('a story, not real counts'));tap('Real life');assert.equal(redID,'Toad');delete state.reserve;openRed('Toad');tap('Your story');assert.equal(panel,'redcard');
 console.log('Every story graph passed')}
}
