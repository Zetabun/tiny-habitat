// Run with node phase15.cjs. One bottom bar and its drawer in every scene, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
introDue=()=>''; const copy=o=>JSON.parse(JSON.stringify(o)),noon=new Date(2026,11,26,12).getTime();
 let clock=noon,words=[],inside=false;Date.now=()=>clock;
 const open=modalBox,paint=draw,print=txt,dice=Math.random;
 modalBox=(...a)=>{inside=true;return open(...a)};draw=()=>{inside=false;paint();inside=false};
 txt=(s,x,...rest)=>{words.push(String(s));let w=tw(String(s))*(rest[3]||1),l=rest[2]==='left'?x:rest[2]==='right'?x-w:x-w/2;if(inside)assert(l>=X-92&&l+w<=X+92,panel+' text too wide: '+s);return print(s,x,...rest)};
 function fresh(tankToo=true){clock=noon;state=blank(noon);state.intro={xp:noon};state.muted=true;panel=tool='';scene='home';absence=game=zoom=reaction=null;watching=false;T=5;until=0;spotID=trapID=lureID=eggID=carryID=0;profileTab=0;trapDrop=-99;if(tankToo){startTank();tank().last=noon;state.coins=900;wildStock().trips=1}return tank()}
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
 'Sand lizard':{sand:[1,2,3,4],lamp:[1],rock:[2],twigs:[3,4]},Cricket:{soil:[1,2,3,4],grass:[1,2,3,4],twigs:[12],lamp:[13]},Woodlouse:{soil:[1,2,3],leaves:[1],twigs:[2]}};
 function home(kind,o={}){let t=tank();Object.assign(t,newTank(clock),{help:t.help});delete t.gone;state.coins+=900;let c=state.coins;for(let [k,at] of Object.entries(homes[kind]))build(t,k,...at);state.coins=c;
 let p=caughtOne(kind,o);assert(settle(t,p),kind+' fits its own home');p.name='Fern';p.feeds=1;p.born=clock-6*DAY;t.step=8;spoil(t);state.ribbons=[];panel='';return t}
 const by=id=>notices.find(q=>q.id===id),leave=t=>{show('letgo');layout();let b=hits.find(h=>h.label.startsWith('Release '));b.fn();draw();assert.equal(panel,'released');layout()};
 const scenes={home:()=>{changeView('home')},bays:()=>changeView('bays'),room:()=>visitCounter(),floor:()=>openFloor(),yard:()=>openYard(),valley:()=>{if(state.reserve)state.reserve.walk??=clock;visitReserve()}},enter=k=>{scenes[k]();dismiss();zoom=null;draw();assert.equal(scene,k)};
 const bar=()=>{draw();return hits.filter(h=>h.y===H-43)},names=()=>bar().map(h=>h.label);
 // A shop with a resident, a release and an incubator, so nothing in the drawer is closed.
 function ready(){fresh();let t=home('Woodlouse');state.known=kinds.slice(0,8);state.slots=2;state.reserve=newReserve(clock);state.incubator=newIncubator(clock);state.menu=true;state.barrel=3;wildStock();yard();fairShut=()=>'';(state.intro??={}).today=clock;dismiss();return t}
 const all=()=>menuGroups().flatMap(g=>g[1]),opens={Today:'today',Tank:'home',Counter:'room',Garden:'yard',Carrier:'carrier',Eggs:'incubator',Helpers:'helpers',Bait:'jars',Rank:'front',Collection:'cards',Reserve:'valley',Events:'fair'};
 // ---- The bar has the same buttons in the same places in every scene.
 {ready();let where;for(let k in scenes){enter(k);assert.deepEqual([...names()],['Buy','Care','Shop','Map','Book',k==='bays'?'Tank':'Bays','More'],k);let at=copy(bar().map(h=>[h.x,h.y,h.w,h.h]));where??=at;assert.deepEqual(at,where,k);
 state.interior??=(openFloor(),dismiss(),state.interior);for(let [l,p,s] of [['Buy','shop','home'],['Shop','','floor'],['Care','care','home'],['Map','wild',k],['Book','book',k]]){enter(k);bar().find(h=>h.label===l).fn();assert.equal(panel,p,k+' '+l);assert.equal(scene,s,k+' '+l);layout()}
 enter(k);bar().find(h=>['Bays','Tank'].includes(h.label)).fn();assert.equal(scene,k==='bays'?'home':'bays');zoom=null}}
 // ---- Everything in the drawer opens from every scene, and closing it changes nothing.
 {assert.equal(all().length,12);assert.deepEqual([...all().map(a=>menuName(a[0]))],Object.keys(opens));
 for(let k in scenes)for(let [l] of all()){ready();enter(k);tap('More');assert.equal(panel,'menu');for(let [n,,,,line] of all()){assert(tw(menuName(n))<=(line?52:38),n);if(line)assert(tw(line)<=52,line)};l=menuName(l);tap(l);let to=opens[l];if(scenes[to]){assert.equal(scene,to,k+' '+l);dismiss()}else{assert.equal(panel,to,k+' '+l);assert.equal(scene,k,k+' '+l);layout();dismiss();assert.equal(scene,k)}zoom=null;ok()}
 for(let k in scenes){ready();enter(k);tap('More');tap('Close menu');assert.equal(panel,'');assert.equal(scene,k);tap('More');let b=bar();assert.equal(b.length,7);b.at(-1).fn();assert.equal(panel,'');tap('More');bar()[3].fn();assert.equal(panel,'wild');tap('×');assert.equal(scene,k)}}
 console.log('One bar and all twelve drawer buttons passed in five scenes');
 // ---- Closed tiles say why. Nothing breaks before the first tank or in practice.
 {fresh(false);state.wild=null;visitCounter();for(let [l,why] of [['Buy','Buy a tank first'],['Care','Buy a tank first']]){toast='';bar().find(h=>h.label===l).fn();assert.equal(toast,why);assert.equal(scene,'room')}
 for(let [l,why] of [['Carrier','Catch a critter first'],['Eggs','Buy a tank first'],['Helpers','Buy a tank first'],['Bait','Buy a tank first']]){openMenu();draw();assert(!hits.some(h=>h.label===l),l+' waits out of sight');assert.equal(tileShut(menuGroups().flatMap(g=>g[1]).find(a=>a[0]===l)),why)}
 toast='';openReserve();tap('Graphs tab');assert.equal(toast,'Release an adult to start the graphs');assert.equal(panel,'reserve');
 for(let l of Object.keys(opens).filter(l=>{let tile=menuGroups().flatMap(g=>g[1]).find(a=>a[0]===l);return !tile||!tileShut(tile)})){visitCounter();openMenu();tap(l);layout();dismiss();zoom=null}
 visitCounter();bar().find(h=>h.label==='Map').fn();assert.equal(panel,'firststart');draw();hits.find(h=>h.label==='Woodland floor').fn();assert.equal(panel,'wild');assert(wildStock().traps[0],'Mabel lends her basket');ok();
 ready();beginPractice();for(let k in scenes){scenes[k]();dismiss();zoom=null;if(k!=='home'){assert.equal(bar().length,7);for(let l of ['Reserve','Rank','Collection']){openMenu();tap(l);dismiss()}}}endPractice();assert(tank().pet);ok()}
 // ---- Red marks: only what needs doing, counted on More until the drawer opens.
 {let t=ready();if(state.reserve)state.reserve.walk=clock;let only=(...a)=>assert.deepEqual([...navCalls()].sort(),a.sort());shopData().regulars[0]=1;state.interior=undefined;interiorData();only();enter('home');
 t.pet.food=20;only('Care');t.pet.food=90;t.pet.health=30;only('Care');t.pet.health=100;wildStock().set={spot:0,trap:0,bait:0,due:clock,ready:true,kind:'Snail'};only('Map');state.wild.set=null;
 state.reserve.news=['frog'];only('Reserve');words=[];draw();assert(words.includes('1'));state.reserve.news=[];ledger().counts[goals[0][0]]=99;only('Goals');state.dayBook.paid.push(goals[0][0]);only();
 t.help={mist:{on:true,level:0,n:0,work:0,at:0}};only('Helpers');t.help.mist.on=false;only();let p=caughtOne('Snail');p.fresh=true;only('Carrier');state.reserve.news=['frog'];words=[];draw();assert(words.includes('2'));
 state.menu=false;words=[];draw();assert(words.includes('New'));tap('More');assert(state.menu);ok();dismiss();state.temps=2;words=[];draw();assert(!words.includes('New'))}
 console.log('Locks, practice and red marks passed');
 // ---- Shop and crate are one screen. A tool or game started anywhere continues at the tank.
 {let t=ready();openShop('twigs');if(!left(t,'twigs'))buy(t,'twigs');assert(has('My supplies'));tap('My supplies');assert.equal(panel,'crate');assert.equal(selected,'twigs');layout();tap('Buy supplies');assert.equal(panel,'shop');assert.equal(selected,'twigs');
 for(let k of ['bays','room','floor']){enter(k);show('crate');selected='twigs';if(!left(t,'twigs'))buy(t,'twigs');tap('Place');assert.equal(scene,'home',k);assert.equal(tool,'twigs');assert(has('Place twigs'));tool='';
 enter(k);if(k==='floor'){startArranging();draw()}t.pet.food=40;delete t.pet.scrapAt;show('care');tap('Feed');assert.equal(panel,'feed');tap('Give foraged scraps');assert.equal(scene,'home',k);assert.equal(tool,'food');assert.equal(arranging,null);tool=''}
 enter('floor');tap('Arrange');assert(!has('More')&&has('Done'),'Arranging has its own bar');tap('Done');assert(has('More'));
 let q=caughtOne('Woodlouse',{gender:t.pet.gender==='Male'?'Female':'Male'});enter('room');tap('More');tap('Carrier');layout()}
 // ---- Every size: the bar and drawer fit, never overlap each other and every button can be tapped.
 for(let [w,h] of sizes){innerWidth=w;innerHeight=h;resize();for(let k in scenes){ready();enter(k);layout();tap('More');T+=1;layout();
 let a=hits.filter(b=>b.label!=='Close menu'||b.y>0);assert.equal(a.length,19);for(let c of a){assert.equal(find(c.x+c.w/2,c.y+c.h/2),c,c.label);for(let d of a)assert(c===d||c.x+c.w<=d.x||d.x+d.w<=c.x||c.y+c.h<=d.y||d.y+d.h<=c.y,[w,h,c.label,d.label].join(' '))}
 openShop('soil');layout();let tabs=hits.filter(b=>['Buy supplies','My supplies','×'].includes(b.label));for(let c of tabs)assert.equal(find(c.x+c.w/2,c.y+c.h/2),c);dismiss()}}
 console.log('Shared shop screen, tools from anywhere and seven sizes passed')
}
