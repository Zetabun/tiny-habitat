// Run with node phase410.cjs. The theme tune, the habit each extra kind has of its own, clues, photos, the two rare notices and saves, using the script shipped in index.html.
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
 function resident(kind,o={}){let t=fresh(),p=caughtOne(kind,{name:'Fern',...o});state.wild.carrier=[];t.pet=p;t.step=8;delete p.held;p.feeds=1;p.born=clock-6*DAY;routine(t,p);initLife(p);state.ribbons=[];return t}
 const every=f=>{for(let [w,h] of [[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]]){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const log=kind=>(state.log??={})[kind]??={first:clock-60*DAY,traits:[],seen:[],stages:[],pics:[],relics:[],awards:[]};
 // Lets grown critters go on the given days before noon, through the reserve's own rules for keepsakes.
 function gone(kind,...days){let r=state.reserve??=newReserve(noon-60*DAY);for(let d of days){log(baseOf(kind)).relics.push({name:'Fern',at:clock-d*DAY,gift:'Lily pad',...(breedOf(kind)&&{breed:breedOf(kind)})});r.homes[kind]=(r.homes[kind]||0)+1}}
 const near=(a,b,e=.01)=>assert(Math.abs(a-b)<e,a+' is not '+b);
 const fill=(t,k,n,from=0)=>{for(let i=from;i<from+n;i++){if(!left(t,k))assert(buy(t,k),k);assert(place(t,k,i,clock),k+' @ '+i)}},rich=()=>{let t=fresh();state.coins=9000;return t};
 const kindsOf=k=>[k,...breeds[k]],meet=(id,o={})=>{let k=baseOf(id);discover(k);let p=caughtOne(k,{breed:breedOf(id),...o});Object.assign(p,o);entry(p);return p};
 const spring=h=>new Date(2026,3,14,h).getTime(),nightly=id=>!!profileOf(baseOf(id)).nocturnal,dice1=n=>()=>{n=n*16807%2147483647;return n/2147483647};
 // A grown critter of one kind at home, awake and content, with the first thing its habit needs.
 function home(id,{o=signatures[id].at?.[0],at=spring(nightly(id)?22:12),...rest}={}){
 let t=resident(baseOf(id),{breed:breedOf(id),gender:'Male',look:[0,0,2,0],...rest}),p=t.pet;clock=at;t.last=clock;p.born=clock-9*DAY;p.seed=7;p.trait='Curious';p.food=p.drink=p.fun=p.health=90;
 for(let c of t.cells){c.g='soil';delete c.o;delete c.w;delete c.ref}
 if(o==='pond'){t.cells[26].o='pond';t.cells[26].w=6;for(let j of [27,34,35])t.cells[j].ref=26}else if(o)t.cells[26].o=o;
 p.name='Fern';state.sorts??={};state.sorts[id]={at:clock-DAY};state.known=kinds.slice(0,13);entry(p);initLife(p);state.guide=false;return t
 }
 // Every moment of ten minutes when the habit is on.
 function moments(t,secs=600,step=.1){let list=[];for(T=40;T<40+secs;T+=step){let m=motion(t);if(m.action===2)list.push([T,m])}return list}
 const ids=keys(signatures);
 // ---- One theme for every mood: the hook comes back in each piece, note for note, and only what is around it changes.
 {assert.deepEqual(copy(keys(moods)),['day','evening','night','rain','shop']);
 for(let n of [4,3]){assert.equal(theme[n].bars.length,8);for(let set of [theme[n],...bridges[n]]){assert.equal(set.chords.length,set.bars.length);assert(set.chords.every(c=>harmony[c]));for(let b of set.bars)for(let j=0;j<b.length;j+=2)assert(b[j]>=0&&b[j]<n&&(!j||b[j]>b[j-2])&&[0,2,4,5,7,9,11,12,14,16].includes(b[j+1]),b.join())}
 assert.deepEqual(copy(theme[n].bars[4]),copy(theme[n].bars[0]),'The hook comes twice in each verse')}
 for(let name in moods){let m=moods[name],whole=theme[m.bar].bars.flatMap(b=>b.filter((_,j)=>j%2)).join(),bridge=new Set;
 for(let i=1;i<=24;i++)for(let shift of [0,-3]){
 // The tune is the loudest part of its voice, so it can be told from the notes underneath.
 let p=compose(name,shift,dice1(i*7919+5)),tune=p.notes.filter(a=>a[4]===m.lead&&a[3]>.5).map(a=>a[2]-m.root-shift-12).join();
 assert.equal(tune.split(whole).length-1,m.form.length-1,name+' plays the theme in every A');bridge.add(tune.split(whole).join('|'));assert(p.notes.every((a,j)=>!j||a[0]>=p.notes[j-1][0]))}
 assert.equal(bridge.size,2,name+' has two bridges')}
 fresh();scene='home';let was=clock,got={};for(let h=0;h<24*20;h++){clock=new Date(2026,6,14,h).getTime();if(!raining())(got[clockPhase()]??=new Set).add(moodNow());else assert.equal(moodNow(),'rain')}
 for(let [part,mood] of [['Day','day'],['Dusk','evening'],['Night','night']])assert.deepEqual([...got[part]],[mood],part);clock=was;console.log('Theme passed')}
 // ---- Twelve habits, one for each extra kind. Each happens now and then, in the right place, and can be watched from start to end.
 {assert.deepEqual(ids.slice().sort(),breedNames.slice().sort());let names=new Set;
 for(let id of ids){let g=signatures[id];names.add(g.name);assert(g.hint.length<75&&g.fact.length<75,id);for(let o of g.at||[]){assert(stock[o]||furnishings[o],id+' '+o);assert(o==='pond'||breedOf(id)&&baseOf(id)==='Spider'||id==='Moor frog'||signUp[o]>0,id+' on '+o)}
 for(let o of g.at||[undefined]){let t=home(id,{o}),list=moments(t,240,.15),share=list.length/1600;
 assert(share>.02&&share<.2,id+' '+o+' '+share);let A=area(t),s=list.map(a=>a[1].sign);assert(s.every(a=>a>=0&&a<=1));assert(Math.min(...s)<.2&&Math.max(...s)>.8,id+' from start to end');
 for(let [,m] of list)assert(m.x>=A.l&&m.x<=A.l+A.w&&m.y>=A.top&&m.y<=A.top+A.h&&!m.sleep&&!m.dining,id);
 if(o&&o!=='pond'){let [x,y]=residentPoint(t,26);assert(list.filter(a=>!a[1].visit).every(([,m])=>Math.abs(m.x-x)<12&&y-m.y>=-1&&y-m.y<=24),id+' is on the '+o)}
 for(let [at,m] of list.slice(0,3)){T=at;assert.equal(doing(t,t.pet),g.name);draw()}}
 // Without what it needs, asleep, hungry or thirsty, there is nothing to see.
 if(g.at){assert.equal(moments(home(id,{o:null}),240,.2).length,0,id+' needs a place')}
 for(let [k,v] of [['food',20],['drink',15]]){let t=home(id);t.pet[k]=v;assert.equal(moments(t,120,.2).length,0,id+' '+k)}
 assert.equal(moments(home(id,{at:spring(nightly(id)?12:22)}),120,.2).length,0,id+' asleep')}
 assert.equal(names.size,12);
 for(let k of keys(breeds)){let t=home(breeds[k][0]);delete t.pet.breed;assert.equal(moments(t,240,.2).length,0,'Not the first kind')}
 let dry=home('Pool frog');dry.cells[26].w=0;assert.equal(moments(dry,240,.2).length,0,'A dry pond will not do');
 // The moor frog is only blue as a grown male in spring.
 for(let [o,yes] of [[{},1],[{gender:'Female'},0],[{moonlit:true},0],[{at:new Date(2026,6,14,12).getTime()},0]]){let t=home('Moor frog',o);assert.equal(moments(t,240,.2).length>0,!!yes,JSON.stringify(o))}
 // In a large tank, with a partner, Moonlit, marked and from the other side.
 for(let id of ids){let t=home(id,{look:[3,2,4,2],moonlit:id!=='Moor frog',coat:2});for(let [at] of moments(t,120,.3).slice(0,4)){T=at;draw()}let q=copy(t.pet);q.gender='Female';q.seed=20;q.name='Ivy';t.mate=q;for(T=40;T<100;T+=.7)draw();
 t=home(id);state.rack={n:1};state.coins=9999;enlarge(t);assert(large(t),id);for(let c of t.cells)c.g='soil';if(signatures[id].at){let i=t.cells.findIndex(c=>c.o);assert(i>=0||signatures[id].at[0]==='pond',id)}let list=moments(t,300,.2);assert(list.length,id+' in a large tank');let A=area(t);for(let [at,m] of list)assert(m.x>=A.l&&m.x<=A.l+A.w&&m.y>=A.top&&m.y<=A.top+A.h,id);T=list[0][0];every(layout)}
 console.log('Habits passed')}
 // ---- Seeing one fills in that kind's page. Until then the page has a clue.
 {for(let id of ids){let t=home(id),g=signatures[id],p=t.pet;assert(!seenSign(id));detail=id;leafPage=0;show('detail');every(layout);let page=look();assert(page.includes('A habit all its own'),id);assert(page.includes(g.hint.split(' ').slice(0,3).join(' ')),id);assert(!page.includes(g.name));
 dismiss();state.guide=true;t.step=8;let tip=signTip(t);assert.equal(tip.length,1);tip[0][1]();assert.equal(panel,'detail');assert.equal(detail,id);dismiss();state.guide=false;
 let coins=state.coins,[at]=moments(t,240)[2];T=at;draw();assert.equal(seenSign(id),clock,id);assert.equal(state.coins,coins,'No coins from drawing');ok();clock+=HR;draw();assert.equal(seenSign(id),clock-HR,'Only the first time');
 assert.equal(signTip(t).length,0);detail=id;show('detail');every(layout);page=look();assert(page.includes(g.name),id);assert(page.includes(g.fact.split(' ').slice(0,3).join(' ')));dismiss();
 for(let other of breeds[baseOf(id)])if(other!==id)assert(!seenSign(other));
 // The first photo of a habit pays once for each kind.
 T=at;coins=state.coins;let old=document.createElement;let snap=g=>{document.createElement=()=>({getContext:()=>({drawImage(){}}),toDataURL:()=>'data:image/png;base64,iVBORw0KGgo'});capture(t,g);document.createElement=old};t.pet=p;clock-=HR;T=at;assert.equal(motion(t).action,2);let g1={mode:'photo'};game=null;snap(g1);assert.equal(g1.result,'Rare moment!  +5 coins',id);assert.equal(state.coins,coins+5);let e=entry(p),pic=e.pics[0];assert.equal(pic.act,2);assert.equal(pic.sort,id);
 let g2={mode:'photo'};T=at;snap(g2);assert.equal(g2.result,'Photo saved');assert.equal(state.coins,coins+5);for(let q of e.pics)q.data='data:image/png;base64,iVBORw0KGgo=';detail=id;leafPage=1;photoIndex=0;show('detail');assert(sees(g.name));every(layout);leafPage=0;dismiss();e.pics=[];ok()}
 // The first kind keeps its page as it was.
 let t=resident('Frog');detail='Frog';show('detail');assert(sees('Observed'));assert(!sees('habit'));every(layout);dismiss();assert.equal(signTip(t).length,0);
 let bad=home('Tree frog');entry(bad.pet).kin['Tree frog'].sign='x';assert(!valid(copy(state)));console.log('Pages passed')}
 // ---- Two notices for rare kinds. Any home counts, they pay once, and nothing about the older seven has changed.
 {assert.equal(notices.length,7);assert.deepEqual(copy(pins.map(q=>q.id).slice(7)),['Pool frog','Swallowtail']);assert.equal(groups.length,realKinds.length);
 for(let q of rescues){let k=baseOf(q.kind),t=home(q.kind);state.reserve=newReserve(clock-20*DAY);for(let c of t.cells){delete c.o;delete c.ref}let p=t.pet;
 assert(!countsFor(t,p),'Not for the older notice');show('reserve');every(layout);assert(sees('of 9 thriving'));tap(q.title);assert.equal(panel,'notice');every(layout);assert(sees('Any healthy adult counts'));
 tap('Release Fern');assert.equal(panel,'letgo');every(layout);assert(sees('It will count for'));let coins=state.coins;tap('Release Fern');assert.equal(panel,'released');every(layout);assert.equal(popOf(q),1);assert.equal(popOf(noticeFor(k)),0);assert.equal(state.coins,coins+60);ok();
 dismiss();state.reserve.homes[q.kind]=2;state.reserve.follow=q.id;assert.equal(followed(),q);ok();
 let t2=home2(q.kind);show('letgo');coins=state.coins;tap('Release Fern');assert.equal(state.coins,coins+60+400);assert.deepEqual(copy(state.reserve.rescued),[q.id]);assert.equal(state.reserve.follow,null);assert.deepEqual(copy(state.reserve.news),[q.id]);ok();coins=state.coins;
 openReserve();assert.equal(panel,'restored');every(layout);assert(sees('400 coins'));assert(!state.reserve.news.length);dismiss();rescueCheck();openReserve();rescueCheck();dismiss();assert(state.coins-coins<400,'Paid once');assert(noticeDone(q));noticeID=q.id;show('notice');every(layout);assert(sees('All done'));dismiss();
 historyID=q.id;show('history');every(layout);dismiss();ok()}
 // Releases from before the notice was pinned count when the reserve is opened. An unmet kind stays a mystery, and goals never wait for one.
 fresh();state.known=kinds.slice();state.reserve=newReserve(clock-20*DAY);state.reserve.homes['Pool frog']=4;state.sorts={'Pool frog':{at:clock}};let coins=state.coins;openReserve();assert.equal(state.coins,coins+400);assert.equal(panel,'restored');dismiss();ok();
 for(let q of notices)state.reserve.pop[q.id]=q.need;assert.equal(followed(),undefined);noticeID='Swallowtail';show('notice');every(layout);assert(sees('Mystery notice')&&!sees('Swallowtail'));dismiss();show('reserve');every(layout);assert(!sees('Swallowtails'));dismiss();
 for(let r of [{rescued:['Frog']},{rescued:['Pool frog','Pool frog']},{rescued:'x'},{follow:'Tree frog'},{news:['Moor frog']}]){let s=copy(state);Object.assign(s.reserve,r);assert(!valid(s),JSON.stringify(r))}
 let s=copy(state);delete s.reserve.rescued;assert(valid(s),'An older save');console.log('Notices passed')}
 function home2(id){let keep=state.reserve,coins=state.coins,log1=state.log,t=home(id);state.reserve=keep;state.coins=coins;for(let c of t.cells){delete c.o;delete c.ref}return t}
 console.log('Phase 41 passed');
}
