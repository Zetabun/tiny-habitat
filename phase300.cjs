// Run with node phase300.cjs. Seasons: the calendar, recoloured land, finds, odds, pages, prizes and saves. Uses the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,src_:src,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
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
 const home=(kind='Snail',known=6)=>{let t=starter('Snail');state.known=kinds.slice(0,known);if(kind!=='Snail')Object.assign(t.pet,{kind});t.step=8;t.pet.feeds=3;t.pet.food=t.pet.drink=t.pet.fun=90;t.chores=[];for(let q of t.cells)if(q.g==='soil'&&q.w>1)q.w=1;state.coins=2000;quiet();draw();dismiss();return t};
 const deg=t=>stats(t).deg;
 globalThis.prompt=()=>assert.fail('The device box must never open');
 const press=(key,o={})=>{let used=false;window.onkeydown({key,...o,preventDefault(){used=true}});return used},type=s=>{for(let k of s)press(k)},lay=(t,k,...at)=>{for(let i of at){t.bag[k]=9;assert(place(t,k,i,clock),k+i)}};
 const at=(m,d=12,h=13,y=2027)=>new Date(y,m-1,d,h,0).getTime(),mid=[4,7,10,1],spring=at(4);
 const year=(s,known=6)=>{let t=home('Snail',known);clock=at(mid[s]);state.day=dateKey(clock);t.last=clock;state.menus=null;delete state.menus;delete state.season;for(let a of areas)if(a.key)wildStock()[a.key]=true;wildStock().trips=9;quiet();resize();dismiss();quiet();return t};
 // ---- The calendar, for three years.
 for(let d=0;d<1100;d++){let n=new Date(2026,0,1+d,12),m=n.getMonth(),s=seasonOf(+n);assert.equal(s,[3,3,0,0,0,1,1,1,2,2,2,3][m]);let e=seasonEnds(+n);assert(e>+n&&e-n<93*DAY);assert.equal(seasonOf(e-1),s);assert.equal(seasonOf(e),(s+1)%4);assert.equal(new Date(e).getHours(),0);assert.equal(seasonKey(e-1),seasonKey(+n));assert.notEqual(seasonKey(e),seasonKey(+n))}
 assert.equal(seasonKey(at(12,5)),seasonKey(at(2,5,12,2028)),'One winter runs over new year');assert.notEqual(seasonKey(at(1)),seasonKey(at(12)));
 clock=spring;assert.equal(seasonStarts(3),new Date(2027,11,1).getTime());assert.equal(seasonStarts(1),new Date(2027,5,1).getTime());assert.equal(dateWords(seasonEnds()-1),'31 May');
 console.log('Calendar passed');
 // ---- The recolouring: real colours only, summer untouched, and never left switched on.
 for(let s of [0,2,3])for(let as of Object.keys(seasonInks))inSeason(()=>{dyeAs=as;for(let r=0;r<256;r+=17)for(let g=0;g<256;g+=17)for(let b=0;b<256;b+=17){let c='#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('');assert(/^#[0-9a-f]{6}$/i.test(dyeInk(c)),c+' '+dyeInk(c))}},s);
 inSeason(()=>assert.equal(dye,-1),1);assert.throws(()=>inSeason(()=>{throw Error('stop')},3));assert.equal(dye,-1,'Put back after an error');
 for(let s=0;s<4;s++){let t=year(s);assert.equal(seasonOf(),s);draw();assert.equal(backSeason,s,'The garden is repainted');
 for(let kind of ['sun','cloud','rain','wind']){let old=weatherAt;weatherAt=()=>kind;try{for(let h of [8,13,20,23]){clock=at(mid[s],12,h);state.day=dateKey(clock);t.last=clock;quiet();T+=3;for(let go of [()=>dismiss(),()=>{dismiss();scene='room'},()=>{dismiss();scene='home';show('wild')},()=>openWeather()]){go();draw();assert.equal(dye,-1)}scene='home';dismiss();
 for(let i=0;i<sites.length;i++){forestBanner(20,i,null);assert.equal(dye,-1)}}}finally{weatherAt=old}}
 clock=at(mid[s]);dismiss();openFloor();interiorData().rooms[0].paper=5;draw();assert.equal(dye,-1);dismiss();scene='home';ok()}
 {let t=year(1);draw();clock=seasonEnds()+HR*12;t.last=clock;quiet();draw();assert.equal(backSeason,2,'It changes while the game is open')}
 assert.equal(skyName(evenCloud(at(1))),'Snowy');assert.equal(skyName(evenCloud(at(7))),'Cloudy');
 function evenCloud(n){let id=weatherPart(n);while(weatherOf(id)!=='cloud')id++;return id}
 {let seen=new Set();for(let s=0;s<4;s++){year(s);let was=rect,log=[];T=2;try{rect=(...a)=>{log.push(dye<0?a[4]:dyeInk(a[4]))};furnishArt({k:'window',x:0,y:0},60,60)}finally{rect=was}assert(log.length);seen.add(log.join())}assert.equal(seen.size,4,'The shop window follows the season')}
 console.log('Colours passed');
 // ---- Odds: every trap species has one season, half as likely again, and nothing is ever locked out.
 assert.deepEqual(Object.keys(seasonLikes).sort(),kinds.filter(k=>!mythic(k)).sort());for(let s=0;s<4;s++)assert(Object.values(seasonLikes).filter(a=>a===s).length>3);
 for(let s=0;s<4;s++){year(s,20);let n=clock,lift=[];for(let i=0;i<sites.length;i++)for(let j=0;j<3;j++)for(let b=0;b<3;b++){
 let q=chances(i,j,b,n),keep=state.known;state.known=kinds.slice(0,4);let plain=chances(i,j,b,n);state.known=keep;assert.equal(q.rate,plain.rate,'The chance of a catch stays the same');
 q.pool.forEach((id,k)=>{let r=(q.weights[k]/q.sum)/(plain.weights[k]/plain.sum||1);if(!plain.weights[k])return;assert(q.weights[k]>0);if(seasonLikes[kinds[id]]===s){assert(r>.999&&r<1.501);lift.push(r)}else assert(r>.66&&r<1.001)})}
 assert(avg(lift)>1.08,'It is worth knowing: '+avg(lift))}
 year(1,4);assert(!inPrime('Cricket'));year(1,5);assert(inPrime('Cricket')&&!inPrime('Frog')&&!inPrime('Moss sprite'));
 console.log('Odds passed');
 // ---- The finds. One waits on an open tile, the next comes three days later, and four earn the prizes.
 {const known=new Set(Object.keys(F));assert.equal(seasonFinds.length,16);assert.equal(new Set(seasonFinds.map(q=>q[0])).size,16);for(let [n,icon,s] of seasonFinds){assert(sprites[icon],icon);assert([...n+s].every(c=>known.has(c)),n);assert(tw(n)*2<172,n);assert(wrap(s,160).length<4,n)}}
 {let t=year(3,4);assert.equal(seasonFind(),null,'Not before five species');openSeason();assert.notEqual(panel,'season');show('wild');assert(!almanac().some(a=>a[1]==='season')&&!has('Pick up the find'));dismiss()}
 for(let s=0;s<4;s++)for(let known of [5,20]){let t=year(s,known);quiet();
 for(let n=0;n<4;n++){
 let q=seasonFind();assert(q,'A find is waiting');assert.equal(q.id,s*4+n);assert(!spotShut(q.spot,openAreas()));assert.deepEqual(copy(seasonFind(clock+20*DAY>seasonEnds()?clock:clock+20*DAY)),copy(q),'It waits');
 show('wild');every(layout);T=0;assert(sees('Something to pick up at '+sites[q.spot][0]));let coins=state.coins;tap('Pick up the find');assert.equal(panel,'seasonfound');assert.equal(state.coins,coins+10);assert(sees(seasonFinds[q.id][0]));every(layout);takeFind();assert.equal(state.coins,coins+10,'Once only');assert.equal(seasonGot(s),n+1);
 tap(n===3?'Lovely!':'Seasons');if(n<3){assert.equal(panel,'season');every(layout);assert(sees(' days.')||sees('1 day'));tap(seasonFinds[q.id][0]);assert(findPick===q.id);every(layout);assert(sees(seasonFinds[q.id][2].split(' ')[0]));tap(seasonFinds[q.id][0]);tap('Missing find '+(n+2));assert(toast.includes('map'));quiet();show('wild')}
 assert(!has('Pick up the find'));clock+=2*DAY;t.last=clock;assert.equal(seasonFind(),null);clock+=DAY;t.last=clock;ok();quiet()}
 assert.equal(seasonFind(),null,'Nothing more this season');assert.equal(pieceOwned(seasonKeys[s]),1);for(let k of seasonKeys)if(k!==seasonKeys[s])assert.equal(pieceOwned(k),0);
 cardsAt=-9;checkCards();assert(hasCard('star:'+['spring','summer','autumn','winter'][s]));let cosy=cosyScore();interiorData();cosy=cosyScore();openSeason();every(layout);assert(sees('You have found all four!'));tap('Place');assert.equal(scene,'floor');assert(onShow(seasonKeys[s]));assert.equal(cosyScore(),cosy+1);every(layout);ok();
 let a=roomNow().items.find(a=>a.k===seasonKeys[s]);assert(a);panel='';scene='home';dismiss();clock+=366*DAY;t.last=clock;if(seasonOf()===s)assert.equal(seasonFind(),null,'Not again next year');ok()}
 {let t=year(0);takeFind();dismiss();clock=at(7);t.last=clock;assert.equal(seasonFind().id,4,'A new season starts at once');clock=at(4,20,13,2028);t.last=clock;assert.equal(seasonFind().id,1,'Missed finds come back');
 state.season.at=clock+90*DAY;assert(seasonFind(),'A clock put back does not lock them');ok();practice=copy(state);assert.equal(seasonFind(),null);show('wild');layout();assert(!almanac().some(a=>a[1]==='season'));practice=null;dismiss()}
 {let t=year(2);wildStock().set={spot:seasonFind().spot,trap:0,bait:0,start:clock,due:clock+HR,ready:false,kind:'Snail'};show('wild');draw();assert(has('Pick up the find'),'A trap on the same tile does not hide it')}
 console.log('Finds passed');
 // ---- A new season is announced once, when nothing else is going on.
 {let t=year(1);until=0;show('wild');announceSeason();assert(!state.season?.told);dismiss();until=0;announceSeason();assert(toast.includes('Summer is here!'));toast='';until=0;announceSeason();assert.equal(toast,'');clock=at(9,2);t.last=clock;announceSeason();assert(toast.includes('Autumn is here!'));ok();
 openWeather();tap('Seasons');assert.equal(state.season.seen,seasonKey());for(let n of seasonNames){tap(n);every(layout);assert(sees(n+' ends on ')||sees('Starts on '))}show('finds');tap('Seasons');assert.equal(panel,'season');tap('Go and look');assert.equal(panel,'wild');dismiss()}
 // Cards, odds and the hints.
 {year(0,20);cardPage=starPage()+1;show('cards');every(layout);assert(sees('Spring')&&sees('Seasons'));tap('Seasons');assert.equal(panel,'season');dismiss();for(let i=0;i<sites.length;i++){spotID=i;show('odds');every(layout)}assert(assertOdds());dismiss();spotID=0}
 function assertOdds(){let hit=false;for(let i=0;i<sites.length;i++){spotID=i;show('odds');hit||=sees('Loves spring')}return hit}
 {let t=home('Snail',6);clock=noon;state.menus=null;delete state.menus;state.guide=true;wildStock().trips=9;let seen=new Set();for(let i=0;i<3000;i++){T=i*10+.5;seen.add(guide(t,stats(t)))}let s=[...seen].join('|');for(let q of ['Something is lying on the Wildlife map','Tap the clock','Mind tab','Moonlit','Helpers can'])assert(s.includes(q),q)}
 // ---- The map names the season and explains it, before and after the Seasons page opens.
 for(let s=0;s<4;s++)for(let known of [1,4,5,20])for(let egg of [0,1]){year(s,known);quiet();if(egg)wildStock().eggs.Snail=1;show('wild');every(layout);assert(sees(seasonNames[s]+' wildlife map'));assert(sees(known+'/'+kinds.length));assert(egg||sees(seasonNames[s]+' until '+dateWords(seasonEnds()-1)));
 tap('About the season');assert.equal(panel,'seasonwhy');every(layout);let words=look().replace(/\s+/g,' ');assert(words.includes(seasonNames[(s+1)%4]+' starts on'),words);assert.equal(has('Seasons'),known>4);tap('Wildlife map');assert.equal(panel,'wild');tap('Species found');assert(toast.includes(known+' of'));if(known>4){tap('About the season');tap('Seasons');assert.equal(panel,'season')}quiet()}
 // ---- Saves.
 {year(3);ok();takeFind();ok();for(let bad of [{got:[1,1],at:0,seen:'',told:''},{got:[16],at:0,seen:'',told:''},{got:[-1],at:0,seen:'',told:''},{got:'1',at:0,seen:'',told:''},{got:[],at:-1,seen:'',told:''},{got:[],at:0,seen:4,told:''},{got:[],at:0,seen:''},'x',7]){let s=copy(state);s.season=bad;assert(!valid(s),JSON.stringify(bad))}let s=copy(state);delete s.season;assert(valid(s),'Older saves open')}
 {year(0);state.season={got:[0,1,2,3],at:clock,seen:'',told:''};dismiss();for(let k of seasonKeys){furnishArt({k,x:0,y:0},100,100,true);furnishArt({k,x:0,y:0,f:true},100,100)}openFloor();placeMoon('blossomtree');draw();assert(!Object.hasOwn(shopPieces,'blossomtree'));ok()}
 console.log('Phase 30 seasons: passed')
}
