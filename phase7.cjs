// Run with node phase7.cjs. The Wetland, the newt and the firefly, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
 const copy=o=>JSON.parse(JSON.stringify(o)),noon=new Date(2026,11,26,12).getTime(),night=noon+11*HR;
 let clock=noon,words=[],glows=[],inside=false;Date.now=()=>clock;
 const open=modalBox,paint=draw,print=txt,shine=glowArt;
 modalBox=(...a)=>{inside=true;return open(...a)};draw=()=>{inside=false;paint();inside=false};
 glowArt=(x,y,s,power)=>{glows.push(power);shine(x,y,s,power)};
 txt=(s,x,...rest)=>{words.push(String(s));let w=tw(String(s))*(rest[3]||1),l=rest[2]==='left'?x:rest[2]==='right'?x-w:x-w/2;if(inside)assert(l>=X-92&&l+w<=X+92,panel+' text too wide: '+s);return print(s,x,...rest)};
 function fresh(){clock=noon;state=blank(noon);state.muted=true;panel=tool='';scene='home';absence=game=zoom=reaction=null;watching=false;T=0;trapDrop=-99;startTank();tank().last=noon;state.coins=900;wildStock().trips=1;spotID=trapID=lureID=eggID=0;return tank()}
 function look(){words=[];draw();return words}
 const sees=s=>look().some(w=>w.includes(s));
 function tap(label){draw();let b=hits.find(h=>h.label===label);assert(b,label+' missing in '+hits.map(h=>h.label));b.fn();draw()}
 function layout(){draw();for(let b of hits)assert(b.x>=0&&b.y>=0&&b.x+b.w<=W&&b.y+b.h<=H,[innerWidth,panel,b.label].join(' '))}
 function build(t,k,...at){for(let i of at){if(!left(t,k))assert(buy(t,k),k);assert(place(t,k,i,clock),k+' @ '+i)}}
 function resident(t,kind){t.nursery=true;t.egg={kind,ms:0};hatchEgg(t,clock);Object.assign(t.pet,{name:'Fern',born:noon-3*DAY});return t.pet}
 // Every site belongs to an area and offers a trap that suits it best.
 assert.equal(sites.length,3*areas.length);
 for(let s=0;s<sites.length;s++){assert(areas[areaOf(s)]);let best=[0,1,2].sort((a,b)=>chances(s,b,0).rate-chances(s,a,0).rate)[0];assert.equal(best,s%3);assert(sites[s][3].length<=4)}
 for(let table of [foodBias,trapBias])for(let row of table)assert.equal(row.length,kinds.length);
 for(let k of kinds)assert.equal(sites.some((a,s)=>[0,3].some(j=>dwellers(s,j).includes(kinds.indexOf(k)))),!mythic(k)&&!farHome(k),k+' has a wild egg, unless it is from a story');
 // Locked below four species, announced once, then open for good.
 fresh();state.known=kinds.slice(0,3);show('wild');assert(sees('Wetland opens at 4 species'));tap('Locked Moss bog');assert.equal(panel,'wild');assert.equal(spotID,0);assert(sees('3/4')&&sees('Locked'));assert.equal(openAreas(),1);
 state.known.push(kinds[3]);assert(newArea());assert(sees('The Wetland is open!'));show('explore');assert(sees('Wetland open!'));
 tap('Wildlife map');tap('Moss bog');assert.equal(spotID,3);tap('Set a trap here');assert.equal(panel,'forest');assert(sees('Moss bog'));assert(!newArea());
 state.known=[];assert.equal(openAreas(),2,'A visited area stays open');state.known=kinds.slice(0,4);
 for(let name of ['Reed bed','Quiet pool','Moss bog']){tap('Next Spot');assert(sees(name))}
 tap('Previous Spot');assert.equal(spotID,5);tap('See catch odds');assert(sees('Quiet pool')&&sees('Not found yet')&&sees('Moonlit'));state.known.push('Newt');assert(sees('Newt'));state.known.pop();tap('To the wetland');
 // One trap covers both areas, and the map leads back to it.
 tap('Get supplies');assert(sees('Best in Quiet pool'));buyGear(2,false);buyGear(2,true);tap('To wetland');tap('Set trap');
 assert(sees('Reed box at Quiet pool'));assert.equal(state.wild.set.spot,5);assert(valid(copy(state)));
 tap('Back to map');assert(sees('Trap set at Quiet pool'));tap('Leaf litter');assert(sees('Trap set at Quiet pool'));tap('Watch your trap');assert(sees('Reed box at Quiet pool'));
 let saved=copy(state);for(let bad of [sites.length,-1,1.5,'5']){let s=copy(saved);s.wild.set.spot=bad;assert(!valid(s),'spot '+bad)}
 {let s=copy(saved);s.wild.set.spot=0;s.wild.set.kind='Newt';assert(!valid(s));s=copy(saved);s.wild.wetland='yes';assert(!valid(s))}
 state=restoreWorld(saved);spotID=0;clock=noon+WINDOW_MS;checkTrap(clock);assert(trapReady());openForest();state.wild.set.kind='Newt';state.wild.set.critter=rollCritter('Newt');tap('Open the trap');assert.equal(carried()[0].kind,'Newt');assert.equal(panel,'catch');assert.equal(spotID,5);
 console.log('Areas, unlock, notices, one shared trap and saved spots passed');
 // Both arrive in habitats built from shop supplies, and an egg hatches in the same place.
 for(let [kind,name,parts] of [
 ['Newt','Ripple',[['pond',0],['water',0,0,0,0,0,0],['reeds',2],['moss',3]]],
 ['Firefly','Glimmer',[['reeds',0,1,2],['moss',3,4,5]]]
 ]){
 let t=fresh(),before=state.coins;for(let [k,...at] of parts)build(t,k,...at);
 console.log(kind,'habitat',before-state.coins,'coins');assert.equal(species[kind][2],name);
 advance(t,noon+41000);assert(!t.pet&&!t.plan);let c=makePet(rollCritter(kind),clock);c.held=clock;wildStock().carrier=[c];assert(settle(t,c,noon+41000));assert.equal(t.pet.kind,kind);assert(valid(copy(state)));
 for(let set of [species,profiles,diets,influences,speciesFacts,tastes,relics,work,lids])assert(set[kind],kind);
 assert(eggNeeds(kind,stats(t)).every(([,n,goal,low])=>low?n<=goal:n>=goal));
 }
 {let t=fresh();build(t,'pond',0);build(t,'water',0,0,0,0,0,0);build(t,'reeds',2);build(t,'moss',3);assert(eggFits(t,'Newt'));build(t,'rock',10);assert(!eggFits(t,'Newt'),'Newts need it cool')}
 // Behaviours, by day for the newt and at night for the firefly.
 for(let kind of ['Newt','Firefly']){
 let t=fresh(),p;build(t,'pond',0);build(t,'reeds',2);build(t,'moss',3,20);p=resident(t,kind);clock=kind==='Firefly'?night:noon;
 let seen=new Set;for(T=0;T<900;T+=.4){let m=motion(t);assert(!m.sleep);seen.add(m.action);if(floor(T*5)%60===0||m.action>=0&&!state.log[kind].seen.includes(m.action))draw()}
 assert(seen.has(0)&&seen.has(1),kind+' '+[...seen]);assert(state.log[kind].seen.length,kind+' was observed');
 }
 // Habits differ, but every newt can be seen swimming.
 for(let trait of keys(traits))for(let seed=0;seed<20;seed++){let t=fresh(),seen=new Set;build(t,'pond',0);build(t,'reeds',2);build(t,'moss',3);Object.assign(resident(t,'Newt'),{trait,seed:seed*13+seed%7});for(T=0;T<240;T+=.5)seen.add(motion(t).action);assert(seen.has(1),trait+' '+seed)}
 // A firefly shines only while awake, in every view.
 {let t=fresh(),p=resident(t,'Firefly');
 for(let at of [night,noon])for(let view of ['home','bays','pet']){
 clock=at;panel='';scene=view==='bays'?'bays':'home';if(view==='pet')show('pet');glows=[];for(T=0;T<12;T+=.6)draw();
 assert(glows.length);assert(at===night?max(...glows)>.5:glows.every(v=>v===0),view+' '+at)
 }
 glows=[];petSprite({kind:'Firefly',coat:0},X,Y);assert.equal(glows.length,0)
 }
 console.log('Arrivals, habitats, behaviours and the firefly light passed');
 // Each pet game can be won.
 for(let [kind,style] of [['Newt','path'],['Firefly','sequence']]){
 let t=fresh(),p=resident(t,kind);if(kind==='Firefly')clock=night;startGame('sport');assert.equal(game.mode,style);
 for(let round=0;round<3;round++){
 let g=game;draw();
 if(style==='sequence'){let order=[g.pick,(g.pick+1+g.seed%2)%4,(g.pick+3)%4];T=g.step+2;for(let i of order){draw();hits.find(h=>h.label==='Choose '+i).fn()}}
 else{let path=g.path,d={drag:'path'};g.idx=0;for(let [x,v] of path)gameMove(d,x,v);gameEnd(d,...path[4])}
 T+=1
 }
 assert(game.done,kind+' game');draw();leaveGame()
 }
 // Panels at every size, with every species in the basket, the book and the odds.
 let t=fresh();state.known=kinds.slice();for(let k of kinds)wildStock().eggs[k]=12;resident(t,'Newt');
 for(let [w,h] of [[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]]){
 innerWidth=w;innerHeight=h;resize();
 for(let k of kinds){t.pet.kind=k;for(let p of ['pet','fit','likes','jars','care','impact','clock']){show(p);layout()}}
 t.pet.kind='Newt';for(let s=0;s<sites.length;s++)for(let p of ['wild','forest','odds','outfit','basket','explore']){spotID=s;show(p);layout()}spotID=3;
 show('basket');draw();let tabs=hits.filter(b=>b.label.endsWith(' eggs'));assert.equal(tabs.length,kinds.filter(k=>!isFish(k)&&!farHome(k)).length);
 for(let a of tabs)for(let b of tabs)assert(a===b||a.x+a.w<=b.x||b.x+b.w<=a.x||a.y+a.h<=b.y||b.y+b.h<=a.y);
 for(let k of kinds.filter(k=>!isFish(k)&&!farHome(k))){tap(k+' eggs');assert.equal(kinds[eggID],k)}
 for(tab=0;tab<3;tab++){show('book');layout()}tab=0;dismiss();T+=1
 }
 console.log('Pet games, every-species panels and seven sizes passed')
}
