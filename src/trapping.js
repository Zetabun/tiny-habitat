// Traps, bait, odds, tides and partner trips.
function wildStats(){return statNames.map(()=>1+floor((Math.random()+Math.random())*4))}
// Store a single result and its absolute resolution time as soon as bait is spent.
function validWild(s){
 if(s.wild&&!validAway(s.wild.away,s.wild.set))return false;
 const a=s.wild,num=n=>Number.isSafeInteger(n)&&n>=0,list=(x,len,test)=>Array.isArray(x)&&x.length===len&&x.every(test);
 if(a!=null){
 if(a.sky!=null&&typeof a.sky!=='boolean'||!(Array.isArray(a.traps)&&[3,4].includes(a.traps.length)&&a.traps.every(n=>typeof n==='boolean'))||a.fish!=null&&typeof a.fish!=='boolean'||!list(a.bait,3,num)||areas.some(q=>q.key&&a[q.key]!=null&&typeof a[q.key]!=='boolean')||!a.eggs||typeof a.eggs!=='object'||Array.isArray(a.eggs)||!Object.entries(a.eggs).every(([k,v])=>kinds.includes(k)&&num(v))||!num(a.trips??0)||!num(a.seeks??0)||a.dawn!=null&&(typeof a.dawn!=='string'||a.dawn.length>20)||a.tally!=null&&!Object.entries(a.tally).every(([k,v])=>kinds.includes(k)&&num(v)))return false;
 let z=a.set;
 if(z!=null&&(z.pair!=null&&!num(z.pair)||z.marks!=null&&!num(z.marks)||z.quick!=null&&typeof z.quick!=='boolean'||z.live!=null&&(!num(z.live)||z.live>2||z.trap!==FISHTRAP)||z.short!=null&&(z.short!==true||!z.kind||z.due>z.start+SOON_MS)||z.dawn!=null&&(z.dawn!==true||!z.kind||z.due>z.start+DAWN_MS)||z.critter!=null&&(z.critter.kind!==z.kind||!validGenes(z.critter,true))||!(num(z.trap)&&z.trap<a.traps.length&&num(z.bait)&&z.bait<3)||!num(z.spot)||z.spot>=sites.length||!a.traps[z.trap]||!num(z.start)||!num(z.due)||z.due<=z.start||z.due>z.start+WINDOW_MS||typeof z.ready!=='boolean'||!(z.kind===null?[WINDOW_MS,RATE_MS].includes(z.due-z.start):dwellers(z.spot,z.trap).some(i=>kinds[i]===z.kind))))return false
 }
 return s.tanks.every(t=>(t.nursery==null||typeof t.nursery==='boolean')&&(!t.nursery||!t.pet&&!t.plan)&&(!t.egg||!t.pet)&&
 (t.egg==null||t.nursery&&kinds.includes(t.egg.kind)&&num(t.egg.ms)&&t.egg.ms<=HATCH)&&
 keys(furnishings).every(k=>t.bag?.[k]===undefined||num(t.bag[k])))
}
function wildStock(){return state.wild??={traps:[false,false,false],bait:[0,0,0],eggs:{},set:null}}
// Areas open as species are found. Visiting one, or leaving a trap there, keeps it open.
function openAreas(){
 let w=state.wild,i=LANDS-1;
 while(i&&!(state.known.length>=areas[i].need||(state.far||0)>=i||w?.[areas[i].key]||w?.set?.spot>=i*3&&!farSide(w.set.spot)))i--;
 return i+1
}
// The River and the Lake need somebody who can keep fish. All three places on the far side need enough species of any kind.
function areaOpen(i,open=openAreas()){
 if(i<LANDS)return i<open;
 let w=state.wild;return (i===OLDAREA||fishOpen())&&state.known.length>=areas[i].need||!!w?.[areas[i].key]||w?.set!=null&&areaOf(w.set.spot)===i
}
// The first open area nobody has visited yet, or 0.
function newArea(){let open=openAreas();return max(0,areas.findIndex((a,i)=>i&&areaOpen(i,open)&&!state.wild?.[a.key]))}
let mapPeek=null;
// A new player starts with one spot. The rest of the forest opens with the first catch.
const oneSpot=()=>!!state.menus&&!state.known.length;
const spotShut=(s,open=openAreas())=>!areaOpen(areaOf(s),open)||oneSpot()&&s!==startPlan().spot;
let spotID=0,trapID=0,lureID=0,eggID=0;
// Water spots only take the rod, and most spots on land never do.
function fitTrap(s){
 if(wetSpot(s))trapID=FISHTRAP;
 else if(trapID===FISHTRAP&&!(fishOpen()&&fishPool(s).length))landTrap()
}
function landTrap(){trapID=max(0,wildStock().traps.findIndex((a,i)=>a&&i!==FISHTRAP))}
function buyGear(i,isBait){
 let w=wildStock(),cost=(isBait?lures:trapTypes)[i][2];
 if(!isBait&&w.traps[i])return false;
 if(state.coins<cost){notify('Need '+(cost-state.coins)+' more coins');return false}
 state.coins-=cost;
 if(isBait){w.bait[i]++;lureID=i}else{w.traps[i]=true;trapID=i;if(i===FISHTRAP)rodKnown()}
 chime(805);save();return true
}
// One spot has fresh signs of somebody each day. The same day gives every trip the same signs.
function freshTracks(n=now()){
 let r=rng([...dateKey(n)].reduce((a,ch)=>a*31+ch.charCodeAt(0)|0,7)),open=openAreas(),spots=sites.map((_,i)=>i).filter(i=>!wetSpot(i)&&areaOpen(areaOf(i),open)),s=spots[r(spots.length)],pool=sites[s][3];r();
 return {spot:s,kind:kinds[pool[r(pool.length)]]}
}
// ---- Tides. The moon raises the sea twice in each lunar day, and pulls hardest when it is new or full.
const ROCKPOOL=12;
function seaLevel(n){let d=new Date(n),hour=d.getHours()+d.getMinutes()/60+d.getSeconds()/3600,age=moonAge(n);return (.75+.25*cos(age*4*Math.PI))*cos(4*Math.PI*((hour-12)/24-age))}
function seaPull(n){return .75+.25*cos(moonAge(n)*4*Math.PI)}
// Low tide is the lowest third of the curve, about four hours. Spring tides around a new or full moon go out furthest.
function seaAt(n=now()){let pull=seaPull(n),level=seaLevel(n);return {level,pull,low:level<-.5*pull,spring:pull>.9}}
// Whoever is easier to find at the Rock pool while the tide is out.
const tideKinds=['Hermit crab','Beadlet anemone','Shanny','Starfish','Lumpsucker'];
const crabLuck=(n=now())=>{let q=seaAt(n);return q.low?q.spring?5:3:1};
let tideMemo=null;
// The next times low tide starts or ends, to the nearest minute.
function tideTurns(n=now(),count=5){
 let at=floor(n/60000);if(tideMemo?.at===at&&tideMemo.list.length>=count)return tideMemo.list;
 let list=[],low=seaAt(at*60000).low;
 for(let m=1;m<3600&&list.length<count;m++){let q=seaAt((at+m)*60000).low;if(q!==low){low=q;list.push({at:(at+m)*60000,low})}}
 tideMemo={at,list};return list
}
function tideNote(short=false){let q=seaAt(),t=clockText(tideTurns()[0].at);return q.low?(short?'Low tide to ':'Low tide until ')+t:(short?'Low tide ':'Next low tide at ')+t}
// `away` is a kind that an item keeps from this trap. It only takes that one out: the chance of a catch stays the same.
function chances(s,j,b,n=now(),away=''){
 let site=sites[s],pool=dwellers(s,j),fresh=freshTracks(n);
 let rate=48+(j===FISHTRAP?25:[25,11,0][(j-s%3+3)%3])+(isLive(b)?20:[20,10,0][site[2].indexOf(b)]);
 let weights=pool.map(i=>kinds[i]===away?0:(isLive(b)?3:foodBias[b][i])*liveWeight(kinds[i],b)*trapBias[j][i]*(fresh.spot===s&&kinds[i]===fresh.kind?3:1)*(s===ROCKPOOL&&tideKinds.includes(kinds[i])?crabLuck(n):1)*(suits(kinds[i],n)?SKYBOOST:1)*(inPrime(kinds[i],n)?SEASONBOOST:1)*weekBoost(kinds[i])),sum=weights.reduce((a,b)=>a+b,0);
 return {rate,pool,weights,sum}
}
// A trap can catch somebody at any moment, and the odds of it climb the longer it is out. `rate` in chances is the chance within
// two hours, and the third hour adds to it. chanceBy gives the chance (0 to 1) after a time, and catchTime turns a random number into a moment.
const RATE_MS=7200000,CLIMB=1.5;
const chanceBy=(rate,ms=WINDOW_MS)=>1-(1-rate/100)**((ms/RATE_MS)**CLIMB),fullRate=rate=>round(chanceBy(rate)*100);
const catchTime=(rate,u)=>clamp(Math.ceil(RATE_MS*(Math.log(1-u*chanceBy(rate))/Math.log(1-rate/100))**(1/CLIMB)),1,WINDOW_MS);
// The first trip always works within ten seconds. A brand new player meets a critter that is easy to house.
const starters=['Woodlouse','Snail','Cricket'];
const firstTrip=()=>!state.wild?.trips&&!state.wild?.set;
// In a new game the second trap is short and always brings somebody new, so the first visit has a second surprise.
const SOON_MS=600000;
const soonTrip=()=>!!state.menus&&!practice&&state.wild?.trips===1&&!state.wild.set&&state.known.length===1&&state.slots<3;
// The first ordinary trap of each day is quick and always works, so even one short visit a day brings somebody home.
const DAWN_MS=120000,dawnTrip=(n=now())=>!practice&&!firstTrip()&&!soonTrip()&&state.known.length>0&&state.wild?.dawn!==dateKey(n);
const trapSpan=z=>z.dawn?DAWN_MS:z.short?SOON_MS:WINDOW_MS;
function oddsAt(s,j,b,n=now(),away=''){
 let q=chances(s,j,b,n,away);if(!soonTrip())return {...q,rate:dawnTrip(n)?100:fullRate(q.rate)};
 let weights=q.weights.map((v,i)=>met(kinds[q.pool[i]])?0:v);return {...q,rate:100,weights,sum:weights.reduce((a,b)=>a+b)}
}
function setTrap(s,j,b,n=now(),random=Math.random,away=awayFor(s,j)){
 let w=wildStock();
 if(w.set||!w.traps[j]||!lureLeft(b)||isLive(b)&&j!==FISHTRAP||!dwellers(s,j).length)return false;
 let {rate,pool,weights,sum}=oddsAt(s,j,b,n,away),base=chances(s,j,b,n).rate,kind=null,due=n+WINDOW_MS,quick=!w.trips,short=soonTrip(),dawn=dawnTrip(n);
 if(quick&&!state.known.length){weights=firstWeights(pool,weights);sum=weights.reduce((a,b)=>a+b)}
 if(quick||dawn||short||random()<chanceBy(base)){
 let v=random()*sum,i=0;
 while(i<pool.length-1&&v>=weights[i]){v-=weights[i];i++}
 while(!weights[i])i--;
 kind=kinds[pool[i]];due=quick?n+4500+floor(random()*4000):short?n+SOON_MS*.8+floor(random()*SOON_MS*.2):dawn?n+DAWN_MS-36000+floor(random()*36000):n+catchTime(base,random())
 }
 let live=isLive(b);live?state.insects.jar[b-3]--:w.bait[b]--;w.trips=(w.trips||0)+1;w.set={spot:s,trap:j,bait:live?2:b,start:n,due,kind,ready:false};if(live)w.set.live=b-3;if(away)w.set.away=away;
 if(kind){let c=rollCritter(kind,moonChance(),live);w.set.critter=quick||short?c:maybeKnown(c,n,w.set)}
 // The very first critter is already grown up, so it can have a family soon.
 if(quick){w.set.quick=true;let c=w.set.critter;if(!c.grown){c.grown=true;c.aged=6+floor(Math.random()*5)}}
 if(short)w.set.short=true;if(dawn)w.set.dawn=true;w.dawn=dateKey(n);
 save();return true
}
function trapReady(){return !!state.wild?.set?.ready}
// ---- Partner trips. A lone adult's own bedding goes in the trap, so only its species answers, and only a match for it.
// The first one is short and certain. `pair` on the trap and `meant` on the catch hold the seed of the one it is for.
const SEEK=85,seekOpen=()=>!practice&&!firstTrip()&&!soonTrip()&&state.known.length>1;
function suitors(t){
 let list=[];carried().forEach(a=>{if(canPair(t,a))list.push([a,'carrier'])});
 state.tanks.forEach((b,i)=>{if(b!==t)for(let a of residents(b))if(canPair(t,a))list.push([a,bayName(i).toLowerCase(),b])});
 return list
}
const lonely=t=>{let p=t?.pet;return !!p?.name&&!t.mate&&!t.egg&&!sideBusy(t)&&!mythic(p.kind)&&grown(p,now())&&!isElder(p,now())&&!p.farewell&&!isLoner(p.kind)};
function seekPlan(t){
 if(!seekOpen()||!lonely(t)||farHome(t.pet.kind))return null;
 let q=bestTrip(t.pet.kind),w=wildStock();if(!q)return null;
 return {spot:q.s,trap:w.traps[q.j]?q.j:isFish(t.pet.kind)?-1:w.traps.findIndex((a,i)=>a&&i!==FISHTRAP),sure:!w.seeks}
}
const seekers=()=>state.tanks.filter(t=>seekPlan(t)&&!suitors(t).length);
function setSeek(t,n=now()){
 let w=wildStock(),q=seekPlan(t),p=t?.pet;if(!q||w.set||q.trap<0)return false;
 let kind=q.sure||Math.random()<chanceBy(SEEK)?p.kind:null,due=!kind?n+WINDOW_MS:q.sure?n+SOON_MS*.8+floor(Math.random()*SOON_MS*.2):n+catchTime(SEEK,Math.random());
 w.trips=(w.trips||0)+1;w.seeks=(w.seeks||0)+1;w.set={spot:q.spot,trap:q.trap,bait:0,start:n,due,kind,ready:false,pair:p.seed};
 if(kind){
 let c=rollCritter(kind,moonChance());c.gender=p.gender==='Male'?'Female':'Male';if(p.breed)c.breed=p.breed;else delete c.breed;if(!c.grown){c.grown=true;c.aged=6+floor(Math.random()*5)}
 w.set.critter=c;if(q.sure)w.set.short=true
 }
 let place=areas[areaOf(q.spot)];if(place.key)w[place.key]=true;
 save();return true
}
const seekFor=z=>z?.pair!=null&&state.tanks.flatMap(t=>[t.pet,t.side?.pet]).find(p=>p&&p.seed===z.pair&&(!z.kind||p.kind===z.kind))||null;
const meantFor=p=>p?.meant!=null&&state.tanks.find(t=>t.pet?.seed===p.meant&&canPair(t,p)||t.side?.pet.seed===p.meant&&sideMatch(t,p))||null;
function openSeek(t){let i=state.tanks.indexOf(t);if(i<0)return;if(i!==state.current||scene!=='home')changeView('home',i);show('pair')}
// The home it was caught for, or its page if that home needs work first.
function takeHome(p){let t=meantFor(p);if(!t)return openCritter(p,1);if(eggFits(t,p.kind))moveIn(t,p);else openCritter(p,1)}
function checkTrap(n){
 let z=state.wild?.set;
 if(!z||z.ready||n<z.due)return;
 z.ready=true;
 if(panel==='forest'&&!document.hidden)fx(z.trap===FISHTRAP?'tug':'trap');
 else if(!watching&&!game&&!panel&&!document.hidden)notify(z.kind?saysAt(z).told:saysAt(z).still)
}
let caught=null,caughtNew=false,caughtKind=false,revealAt=-99;
// Every wild find ends here, whether it came to a trap or was met on a trail.
function bringHome(p,n,words){
 let w=wildStock(),m=moonBook();p.held=n;caughtNew=discover(p.kind);caughtKind=discoverKind(p,n);
 (w.carrier??=[]).push(p);(w.tally??={})[p.kind]=(w.tally[p.kind]||0)+1;entry(p);thought(p,n,words,'leaf');m.miss=p.moonlit?0:m.miss+1;moonRewards();
 caught=p;carryID=w.carrier.length-1
}
function collectTrap(){
 let w=wildStock(),z=w.set,n=now();
 if(!z?.ready||z.kind&&carrierFull())return false;
 w.set=null;spotID=z.spot;weekStep('traps');
 if(z.kind){
 let p=makePet(z.critter||rollCritter(z.kind),n);p.from=z.spot;if(z.pair!=null)p.meant=z.pair;surveyArrive(p,z);gain('catch');bringHome(p,n,p.name?'I remember this place!':'I came in from the wild.');revealAt=T
 }else chime(420);
 save();return true
}
// Presentation only. The clock counts up, and the steps cover the whole search window. Neither may ever give away the hidden catch time.
let trapDrop=-99;
const trapOut=(z,n=now())=>clamp(n-z.start,0,trapSpan(z)),trapClock=z=>wildTime(floor(trapOut(z)/1000)*1000);
const trapSure=z=>!!(z.quick||z.short||z.dawn),trapStep=z=>min(5,floor(trapOut(z)/trapSpan(z)*6));
const trapMood=z=>trapSure(z)?'Sure to catch somebody':'Catch chance now:  '+['low','fair','good','high','very high','the best'][trapStep(z)];
function trapBadge(x,y){
 let z=state.wild?.set;if(!z)return;
 if(z.ready){frame(x,y,11,12,'r','k','o');txt('!',x+5,y+2,'w')}
 else{frame(x-1,y,13,12,'g','d','h');spr(z.trap===FISHTRAP?'rodMini':'trapMini',x+5,y+6)}
}
function trapSign(y,z){
 let label=!z?trapID===FISHTRAP?'Nothing set':'No trap set':z.ready?saysAt(z)[z.kind?'yes':'no']:saysAt(z).sign,w=tw(label)+(z?22:14);
 frame(X-82,y+4,w,19,!z?'D':z.ready?'r':'j',!z?'C':z.ready?'b':'n',!z?'w':z.ready?'o':'m');
 if(z)z.ready?txt('!',X-74,y+10,'w'):spr('tick',X-73,y+13);
 txt(label,X-82+(z?16:7),y+10,z?'w':'b','left')
}
// Six steps that climb with the odds, h pixels tall at the end. Each fills as its time passes.
function trapBar(z,x,y,w,h=14){
 let part=(w+2)/6,at=trapOut(z)/trapSpan(z)*6;
 for(let i=0;i<6;i++){
 let u=round(x+i*part),v=round(x+(i+1)*part)-2-u,q=round(5+(h-5)*i/5),f=clamp(at-i,0,1);
 rect(u,y+h-q,v,q,'k');rect(u+1,y+h-q+1,v-2,q-2,'a');if(f){let r=max(1,round((v-2)*f));rect(u+1,y+h-q+1,r,q-2,i>3?'o':i>1?'y':'m');rect(u+1,y+h-q+1,r,1,'w')}
 }
}
function wildTime(ms){
 let t=max(0,Math.ceil(ms/1000));
 return floor(t/3600)+':'+String(floor(t/60)%60).padStart(2,'0')+':'+String(t%60).padStart(2,'0')
}
