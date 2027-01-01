// Run with node phase241.cjs. The night critter guide, day and night signs, and leaving sleepers unfed, using the script shipped in index.html.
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
 const check=()=>{cardsAt=-9;checkCards()},owned=()=>copy(Object.keys(state.cards?.got||{})).sort(),find=(x,y)=>hits.findLast(h=>x>=h.x&&x<h.x+h.w&&y>=h.y&&y<h.y+h.h); const asleepFrog=(o={})=>{let t=resident('Frog');clock=night;t.last=clock;Object.assign(t.pet,{name:'Pip',feeds:3,food:40,drink:40,fun:60},o);t.step=8;state.guide=false;quiet();return t};
 // ---- Nobody is fed by hand while it sleeps, whichever way it is tried.
 {let t=asleepFrog(),p=t.pet;assert(sleepAt(p,clock)&&dozing(t));let bag=insectary();bag.jar=[2,2,2];t.snacks=2;p.awards=['Well fed'];let was=JSON.stringify([p.food,p.drink,p.feeds,p.bond,bag.jar,t.snacks]),same=()=>assert.equal(JSON.stringify([p.food,p.drink,p.feeds,p.bond,bag.jar,t.snacks]),was);
 for(let k of ['food','drink','treat']){care(t,k,20);same();assert(toast.includes('Pip sleeps until 9 am'),toast)}assert(!offerBait(t,2));same();startGame('feed');assert(!game);same();
 show('care');assert(sees('Asleep until 9 am'));for(let l of ['Drink','Offer a treat']){tool='';show('care');tap(l);assert(!['food','drink'].includes(tool),l);same()}
 dismiss();show('explore');assert(sees('Asleep'));tap('Hand feed');assert(!game);same();dismiss();show('jars');draw();assert(!hits.some(h=>h.label.startsWith('Feed ')));dismiss();
 show('back');assert(sees('Pip is asleep until 9 am')&&!has('Feed Pip'));dismiss();tool='food';let [a,b]=[X,Y];care(t,'food',tileAt(a,b));same();assert.equal(tool,'');
 // Play and cleaning still work, and it looks awake while you play.
 assert(motion(t).sleep);care(t,'play');assert.equal(p.fun,100);assert(!motion(t).sleep,'Up for a game');actionUntil=0;assert(motion(t).sleep);ok()}
 // ---- The same critter eats as normal once it is up.
 {let t=asleepFrog();clock+=11*HR;assert(!dozing(t));t.last=clock;t.pet.food=t.pet.drink=40;care(t,'food',20);care(t,'drink');assert.equal(t.pet.food,100);assert.equal(t.pet.drink,100);t.pet.food=40;show('care');tap('Feed');assert.equal(panel,'feed');tap('Give foraged scraps');assert.equal(tool,'food');tool='';ok()}
 // Night critters are the other way round.
 {let t=resident('Snail');Object.assign(t.pet,{name:'Sid',feeds:2,food:40});clock=noon;t.last=clock;care(t,'food',20);assert.equal(t.pet.food,40);assert(toast.includes('until 9 pm'));clock=night;care(t,'food',20);assert.equal(t.pet.food,100)}
 // ---- A first meal and an emergency are always possible, so no one can be stuck or lost.
 {let t=asleepFrog({feeds:0});assert(!dozing(t));care(t,'food',20);assert.equal(t.pet.food,100,'First meal');
 t=asleepFrog({low:WARN_HOURS,food:0,drink:0});assert(leaving(t.pet)&&!dozing(t));care(t,'food',20);care(t,'drink');advance(t,clock+=HR);assert.equal(t.pet.low,0);assert(dozing(t))}
 // A pair sleeps together. While a newcomer is still up, a meal serves both.
 {let t=asleepFrog(),m=caughtOne('Frog',{name:'Moss',gender:t.pet.gender==='Male'?'Female':'Male'});state.wild.carrier=[];delete m.held;m.feeds=1;m.born=clock;m.food=40;routine(t,m);initLife(m);t.mate=m;assert(!dozing(t));care(t,'food',20);assert.equal(m.food,100);m.born=clock-DAY;m.food=t.pet.food=40;care(t,'food',20);assert.equal(m.food,40);assert(toast.includes('They sleep'));}
 // ---- Hunger harms nobody who cannot be fed, and nothing asks for a meal that would be refused.
 {let t=asleepFrog({food:0,drink:0,health:80});for(let i=0;i<8;i++)advance(t,clock+=HR);assert(t.pet.health>=80,'Asleep '+t.pet.health);assert.equal(bayAlert(t)?.[1]==='Hungry'||bayAlert(t)?.[1]==='Thirsty',false);for(T=0;T<200;T+=10)assert(!guide(t,stats(t)).includes('Open Care'),guide(t,stats(t)));T=5;
 clock=noon+30*HR;t.last=clock;assert(!sleepAt(t.pet,clock));t.pet.low=WARN_HOURS;let h=t.pet.health;advance(t,clock+=HR);assert(t.pet.health<h,'Awake and starving still hurts');assert(['Hungry','Thirsty','Leaving'].includes(bayAlert(t)[1]))}
 console.log('Sleeping critters, first meals, emergencies, pairs and hunger passed');
 // ---- The guide lists every night critter with the best open spot, and only real places.
 {assert.deepEqual(copy(nightOwls()),['Snail','Hedgehog','Firefly','Toad','Spider','Scorpion','Axolotl','Earthworm','Ember drake','Bullhead','Eel','Stag beetle','Hazel dormouse','Leopard slug','Leaf insect','Giant millipede','Jerboa']);for(let k of kinds)assert.equal(sleepAt({kind:k,born:0},night),!nightOwls().includes(k),k);
 for(let n of [1,3,4,6,8,10,12,20]){fresh();state.known=kinds.slice(0,n);tripMemo={};let open=openAreas();for(let k of nightOwls()){let q=bestTrip(k),id=kinds.indexOf(k),homes=sites.flatMap((a,s)=>(a[3].includes(id)||fishOpen()&&fishPool(s).includes(id))&&areaOpen(areaOf(s),open)?[s]:[]);assert.equal(!!q,homes.length>0,k+n);if(!q)continue;assert(homes.includes(q.s));assert.equal(q.more,homes.length-1);
  let top=0;for(let s of homes)for(let j=0;j<4;j++)if(dwellers(s,j).includes(id))for(let b=0;b<3;b++){let c=chances(s,j,b);top=max(top,c.rate*c.weights[c.pool.indexOf(id)]/c.sum)}assert(near(q.odds,top),k)}}}
 // ---- Reaching it from the map, and Go sets everything up.
 {fresh();state.known=['Snail','Woodlouse','Frog'];state.guide=false;quiet();show('wild');assert(!wildStock().owls);assert.equal(almanac().length,2);tap('Almanac');assert.equal(panel,'weather');tap('Night');assert.equal(panel,'night');assert(wildStock().owls);assert(sees('nocturnal')&&sees('at any'));tap('Where to look');assert(sees('1 of 17 found')&&sees('Mystery critter')&&!sees('Hedgehog')&&!sees('Ember drake'));assert(!hits.some(h=>h.label.includes('Hedgehog')));
 assert(sees('Opens at 4 species'));tap('Find Mystery critter 2');assert.equal(panel,'forest');let q=bestTrip('Hedgehog');assert.deepEqual([spotID,trapID,lureID],[q.s,q.j,q.b]);ok();tap('Go back');assert.equal(panel,'night');
 tap('More night critters');assert(sees('Deep wood')&&sees('Opens at 14 species'));tap('Go back');assert.equal(panel,'wild');
 // With a trap already out, Go shows the map and changes nothing.
 let w=wildStock();w.traps=[true,true,true];w.bait=[2,2,2];spotID=trapID=lureID=0;assert(setTrap(0,0,0));let set=JSON.stringify(w.set);goTrip('Snail');assert.equal(panel,'wild');assert.equal(JSON.stringify(state.wild.set),set);
 state.known=kinds.slice();state.wild.set=null;nightTab=1;nightPage=1;show('night');tap('Find Ember drake');assert.equal(panel,'tales');ok()}
 // Older saves have not seen it, and a first trip is left simple.
 {let s=copy(state);delete s.wild.owls;assert(valid(s));state=blank(noon);state.muted=true;state.keeper={name:'R',man:true};startTank();state.menus=newMenus();wildStock();show('wild');draw();if(firstTrip()&&state.menus)assert(!has('Almanac'))}
 // A sleeping day critter points to the guide until it has been opened.
 {let t=asleepFrog({food:90,drink:90,fun:90});t.chores=[];build(t,'pond',0);for(let i=0;i<6;i++)build(t,'water',0);state.known=['Frog'];let words=()=>{let a=[];for(T=0;T<400;T+=10)a.push(guide(t,stats(t)));T=5;return a.join(' ')};if(species.Frog[4](stats(t))){assert(words().includes('wake up at 9 pm'));openNight();dismiss();assert(!words().includes('wake up at 9 pm'))}}
 // ---- Every page fits every screen, by day and by night, with and without old eggs.
 every(()=>{for(let at of [noon,night])for(let n of [2,9,20]){fresh();clock=at;state.known=kinds.slice(0,n);wildStock().eggs=n>2?{Frog:12}:{};for(nightTab=0;nightTab<2;nightTab++)for(nightPage=0;nightPage<2;nightPage++){show('night');layout()}nightTab=nightPage=0;for(spotID=0;spotID<openAreas()*3;spotID++){show('wild');layout()}spotID=0;dismiss()}
 asleepFrog();for(let p of ['care','explore','jars','back']){show(p);layout()}dismiss()});
 console.log('Night guide, best spots, map signs and every screen size passed')
}
