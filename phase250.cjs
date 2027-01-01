// Run with node phase250.cjs. Weather: the forecast, what it does to traps and the rain barrel, every picture that shows it, and saves. Uses the script shipped in index.html.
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
 const screens=[[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]],night=noon+11*HR;
 const crab='Hermit crab',near=(a,b,d=.01)=>Math.abs(a-b)<=d,day=(m,d,h=12,min=0)=>new Date(2026,m-1,d,h,min).getTime(),shoreOpen=()=>{state.known=kinds.slice(0,14);for(let a of areas)if(a.key)wildStock()[a.key]=true};
 const quiet=()=>{until=0;if(panel)dismiss();if(state.moon)state.moon.news=[];if(state.menus)state.menus.news=[];state.ribbons=[];zoom=null},every=f=>{for(let [w,h] of screens){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const evening=new Date(2026,11,26,18,30).getTime(),bar=()=>{draw();return hits.filter(h=>h.y===H-43)},shut=k=>menuShut(k),pop=()=>{for(let i=0;i<4&&(!i||!panel&&until>clock);i++){panel=tool='';until=0;zoom=null;state.ribbons=[];draw()}return panel==='menunews'?[...state.menus.news.slice(0,NEWS)]:[]};
 // A first home, finished as a new player leaves it: fed, tidied and about to look at the bays.
 function starter(kind='Woodlouse',at=noon){clock=at;state=blank(at);state.keeper={name:'Mabel',man:false};state.menus=newMenus();state.muted=true;panel=tool='';scene='home';absence=game=zoom=null;watching=false;T=5;until=0;spotID=trapID=lureID=carryID=0;mapPeek=null;
 startTrip();dismiss();state.wild.trips=1;state.wild.bait[0]=1;let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false},clock);p.held=clock;state.wild.carrier=[p];discover(kind);entry(p);firstHome();dismiss();let t=tank(),c=carriedOne();
 for(let n=0;n<40&&!eggFits(t,c.kind);n++){let k,[,go]=homeStep(t,stats(t),c,a=>()=>{k=a});go();if(!left(t,k))assert(buy(t,k));let i=[27,28,35,36,26,34,20,19,18,21,...t.cells.keys()].find(i=>!canPlace(t,k,i));assert(place(t,k,i,clock),k)}
 assert(settle(t,c));t.pet.name='Pip';dismiss();quiet();return t}
 const say=t=>{let k=T,a=[];for(let i=0;i<20;i++){T=i*10+1;a.push(guide(t,stats(t)))}T=k;return [...new Set(a)]},only=(t,s)=>{let a=say(t);assert.equal(a.length,1,a.join(' | '));assert(a[0].startsWith(s),a[0])};
 const kindsOf=['sun','cloud','rain','wind'],DAYS=DAY;
 const on=(kind,h=14)=>{for(let d=25;d<60;d++){let n=new Date(2026,6,d,h,30).getTime();if(weatherOf(weatherPart(n))===kind)return n}};
 const world=(kind='rain',h=14,known=5)=>{let t=starter('Snail',on(kind,h));state.known=kinds.slice(0,known);t.step=8;t.pet.feeds=3;t.pet.food=t.pet.drink=t.pet.fun=90;t.chores=[];let w=wildStock();w.trips=9;w.traps=[true,true,true];w.bait=[5,5,5];state.wet=weatherPart();quiet();draw();dismiss();return t};
 // ---- Every set of four holds one of each. Nothing runs on for more than one spell, and night follows day at 9.
 {let last='',id=weatherPart(noon)-weatherPart(noon)%4;for(let b=0;b<400;b++){let set=[0,1,2,3].map(j=>weatherOf(id+b*4+j));assert.equal(new Set(set).size,4);for(let k of set){assert(k!==last,'No repeats');last=k}}
 for(let d=0;d<370;d++)for(let [h,m,back] of [[8,59,-1],[9,0,0],[20,59,0],[21,0,1],[0,0,-1]]){let n=new Date(2026,0,1+d,h,m).getTime(),p=weatherPart(n);assert.equal(p%2,back?1:0);assert(partStart(p)<=n&&n<partStart(p+1));assert([9,21].includes(new Date(partStart(p)).getHours()));assert.equal(weatherPart(partStart(p)),p)}
 for(let n=noon;n<noon+3*DAYS;n+=37*60000)assert.equal(raining(n),weatherOf(weatherPart(n))==='rain')}
 // Every critter that comes to a trap has a favourite. The two from old stories do not.
 for(let k of kinds)assert.equal(!!skyLikes[k],!mythic(k),k);for(let q of kindsOf)assert(Object.values(skyLikes).filter(v=>v===q).length>=4);
 console.log('Forecast passed');
 // ---- Traps. Liked weather helps wherever there is somebody else to outnumber, and the chance of a catch stays the same.
 // The same odds with the weather taken out.
 const calm=(s,j,b,n=clock)=>{let q=chances(s,j,b,n),weights=q.weights.map((v,i)=>v/(suits(kinds[q.pool[i]],n)?SKYBOOST:1));return {...q,weights,sum:weights.reduce((a,b)=>a+b,0)}};
 {for(let kind of kindsOf){let n=on(kind);clock=n;world(kind,14,20);let gain=0;for(let s=0;s<3*LANDS;s++)for(let j=0;j<3;j++)for(let b=0;b<3;b++){let wet=chances(s,j,b,n),dry=calm(s,j,b,n);assert(wet.rate>=48&&wet.rate<=93);wet.pool.forEach((i,k)=>{let a=wet.weights[k]/wet.sum,d=dry.weights[k]/dry.sum;if(skyLikes[kinds[i]]===kind){assert(a>=d-1e-9);gain=max(gain,a/d)}else assert(a<=d+1e-9)})}assert(gain>2,kind+' '+gain)}
 for(let k of keys(skyLikes)){world(skyLikes[k],14,20);if(farHome(k))continue;let id=kinds.indexOf(k),best=0;sites.forEach((q,s)=>{for(let j=0;j<4;j++)if(dwellers(s,j).includes(id))for(let b=0;b<3;b++){let a=chances(s,j,b),i=a.pool.indexOf(id),d=calm(s,j,b);best=max(best,a.weights[i]/a.sum/(d.weights[i]/d.sum))}});assert(best>1.25,k+' gains '+best)}}
 // Nothing changes until the third species.
 {world('rain',14,2);assert(!weatherOpen()&&!suits('Frog'));show('wild');draw();assert(!almanac().some(a=>a[1]==='weather'));state.barrel=0;state.wet=weatherPart()-4;state.rain=clock;tick();assert.equal(state.barrel,0)}
 // The weather that counts is the weather when the trap is set.
 {world('rain');assert(setTrap(2,2,2,clock));let kept=copy(state.wild.set);clock=partStart(weatherPart()+1)+1000;assert(!raining());checkTrap(clock);assert.equal(state.wild.set.kind,kept.kind);ok()}
 // ---- Rain fills the barrel once a spell, here or away.
 {world('rain');state.wet=weatherPart()-1;state.barrel=1;state.rain=clock;let sea=toast;tick();assert.equal(state.barrel,capacity());assert(toast.includes('Rain has filled'));state.barrel=0;tick();assert.equal(state.barrel,0,'Once a spell');ok();
 // Away for a while, across a spell of rain.
 let t=world('rain');clock=partStart(weatherPart())-HR;state.wet=weatherPart();state.barrel=0;state.rain=clock;clock+=2*HR;assert(raining());tick();assert.equal(state.barrel,3);
 // A dry spell adds nothing beyond the usual drip.
 world('sun');let n=weatherPart();state.wet=n-1;state.barrel=0;state.rain=clock;tick();assert.equal(state.barrel,0);assert.equal(state.wet,n);
 // An older save starts counting quietly, and a clock put back is safe.
 world('rain');delete state.wet;state.barrel=0;state.rain=clock;tick();assert.equal(state.barrel,0);assert.equal(state.wet,weatherPart());ok();state.wet=weatherPart()+40;tick();assert.equal(state.wet,weatherPart());assert.equal(state.barrel,0);
 // A year away takes no time.
 state.wet=weatherPart()-730;state.barrel=0;let from=Date.now();rainFill(clock);assert.equal(state.barrel,3);assert(Date.now()-from<200)}
 console.log('Traps and barrel passed');
 // ---- Pictures: every weather, by day and night, at seven sizes.
 for(let kind of kindsOf)for(let h of [14,22,7,19]){world(kind,h);let w=wildStock();show('wild');every(layout);assert(has('Almanac'));assert(!w.sky);
 tap('Almanac');assert.equal(panel,'weather');assert(w.sky);words=[];draw();assert(sees('until '+(h>=9&&h<21?'21:00':'09:00')));every(layout);
 let labels=['Now','Tonight','Today','Tomorrow','Tomorrow night'],cards=hits.filter(a=>labels.includes(a.label)||/day$/.test(a.label)).map(a=>a.label);assert.equal(cards.length,4,cards.join());assert.equal(new Set(cards).size,4);
 for(let c of cards){tap(c);every(layout);let list=kinds.filter(k=>skyLikes[k]===weatherOf(weatherPart()+spellPick));assert(list.length>=4)}
 tap('Go back');assert.equal(panel,'wild');spotID=kind==='sun'||kind==='wind'?1:0;show('odds');words=[];draw();let liked=sites[spotID][3].filter(i=>skyLikes[kinds[i]]===kind);assert.equal(sees(likesLine())||sees('Just the time for it!'),liked.some(i=>!(freshTracks().spot===spotID&&freshTracks().kind===kinds[i])),kind+h);every(layout);openForest();every(layout);dismiss();
 visitCounter();draw();changeView('bays');draw();changeView('home');draw();watchMode(true);draw();watchMode(false);ambience();ok()}
 // The hint shows until the sign has been read. A trap out in the wild leads back to it.
 {let t=world('wind');shopData().regulars=[3,3,3,3,3,3];let said=()=>{let k=T,o=[];for(let i=0;i<60;i++){T=i*10+1;o.push(guide(t,stats(t)))}T=k;return o};assert(said().some(a=>a.startsWith('The weather changes who comes')));openWeather();dismiss();assert(!said().some(a=>a.startsWith('The weather changes who comes')));openWeather();draw();tap('Night');assert.equal(panel,'night')}
 // Practice games and new games are left alone.
 {let t=starter('Snail',on('rain'));draw();assert(!weatherOpen());beginPractice();draw();endPractice();ok()}
 // ---- Damaged saves.
 {world();openWeather();ok();for(let bad of [s=>s.wet='x',s=>s.wet=-1,s=>s.wet=1.5,s=>s.wild.sky=1]){let s=copy(state);bad(s);assert(!valid(s))}let s=copy(state);delete s.wet;delete s.wild.sky;assert(valid(s))}
 assert.equal(VERSION,CHANGES[0][0]);
 console.log('Phase 25 weather: passed')
}
