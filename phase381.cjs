// Run with node phase381.cjs. New grounds, wild plants and shelters, and the favourite of each kind, using the script shipped in index.html.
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
 const every=f=>{for(let [w,h] of [[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]]){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const log=kind=>(state.log??={})[kind]??={first:clock-60*DAY,traits:[],seen:[],stages:[],pics:[],relics:[],awards:[]};
 // Lets grown critters go on the given days before noon, through the reserve's own rules for keepsakes.
 function gone(kind,...days){let r=state.reserve??=newReserve(noon-60*DAY);for(let d of days){log(baseOf(kind)).relics.push({name:'Fern',at:clock-d*DAY,gift:'Lily pad',...(breedOf(kind)&&{breed:breedOf(kind)})});r.homes[kind]=(r.homes[kind]||0)+1}}
 const near=(a,b,e=.01)=>assert(Math.abs(a-b)<e,a+' is not '+b);
 const fill=(t,k,n,from=0)=>{for(let i=from;i<from+n;i++){if(!left(t,k))assert(buy(t,k),k);assert(place(t,k,i,clock),k+' @ '+i)}},rich=()=>{let t=fresh();state.coins=9000;return t};
 const news=['coir','gravel','bark','nettle','sage','thyme','parsley','cotton','ivy','cork','cobbles'];
 // ---- The shop: new things wait for the second area, fit their tiles, and every one can be bought and placed.
 {let t=rich();for(let k of news){assert(stock[k]&&sprites[k],k);assert(!forSale(k)||k===selected,k+' waits');assert(aislesOf(k)===1,k+' is in one aisle')}
 function aislesOf(k){return aisleNames.filter(a=>aisles[a].includes(k)).length}
 selected='soil';assert.deepEqual([...aisleItems(0)],['soil','sand','water','pond','dish','twigs','leaves','rock'],'A new shop is as simple as before');
 for(let a of areas)if(a.key)wildStock()[a.key]=true;assert(openAreas()>1);for(let k of news)assert(forSale(k),k);
 every(()=>{for(let k of [...grounds,...news]){openShop(k);layout();assert(sees(stock[k][0]));assert(tw(stock[k][0].split(' ')[0])<=39,k+' fits its tile');assert(wrap(stock[k][3],157).length<=3,k)}});
 for(let k of news){let i=news.indexOf(k)*2;t=rich();for(let a of areas)if(a.key)wildStock()[a.key]=true;openShop(k);tap('Buy & place');assert.equal(tool,k);assert(place(t,k,i,clock));tool='';ok();for(let build of [false,true]){tool=build?k:'';every(layout)}tool='';focusTile=i;show('object');every(layout);tap('Pack up');assert(!t.cells[i].o&&!t.cells[i].g);assert.equal(t.bag[k],stock[k][2]);ok()}
 console.log('Shop passed')}
 // ---- Coir is soil in every way, and stays damp twice as long.
 {let t=rich();fill(t,'coir',6);let c=stats(t);assert.equal(c.soil,6);assert.equal(c.coir,6);build(t,'grass',2);build(t,'water',0,1);assert.equal(stats(t).damp,2);assert.equal(stats(t).moist,1);
 build(t,'soil',10);build(t,'water',10);assert.equal((t.cells[0].dry-clock)/(t.cells[10].dry-clock),2);build(t,'dish',4);build(t,'dish',14);build(t,'water',4,14);assert.equal(t.cells[4].dry,t.cells[14].dry,'A dish does not care what is under it');
 let bag=t.bag.water;assert(place(t,'pack',1,clock));assert.equal(t.bag.water,bag+1,'Packing damp coir returns its water');build(t,'leaves',3);build(t,'water',3);assert.equal(stats(t).humus,1);ok();
 for(let kind of ['Woodlouse','Snail','Earthworm'])assert(eggNeeds(kind,stats(t)).some(a=>a[0]==='Soil'&&a[1]>0),kind+' accepts coir');console.log('Coir passed')}
 // ---- Gravel cools, bark shelters, and neither holds water or grass.
 {let t=rich();fill(t,'gravel',3);let d=stats(t).deg;fill(t,'gravel',1,3);assert.equal(stats(t).deg,d-2);assert(heatParts(t).some(a=>a[0]==='Gravel'&&a[1]===-2));fill(t,'gravel',4,4);assert.equal(stats(t).deg,d-2,'Only once');fill(t,'sand',4,20);assert.equal(stats(t).deg,d);
 t=rich();fill(t,'bark',2);assert.equal(stats(t).cover,0);fill(t,'bark',1,2);assert.equal(stats(t).cover,1);fill(t,'bark',4,3);assert.equal(stats(t).cover,2);build(t,'gravel',30);buy(t,'water');
 for(let i of [0,30]){assert(/drains instantly$/.test(canPlace(t,'water',i)));buy(t,'grass');buy(t,'soil');buy(t,'water');assert.equal(canPlace(t,'grass',i),'Grass needs soil');assert.equal(canPlace(t,'soil',i),'Pack this ground first')}
 build(t,'nettle',0);build(t,'water',0);assert(t.cells[0].soaked>clock,'Plants can still be watered');focusTile=0;show('ground');every(layout);assert(sees('Every three tiles'));ok();
 // A tank a little too warm is told about gravel, and four tiles put it right.
 t=resident('Newt',{});for(let a of areas)if(a.key)wildStock()[a.key]=true;state.coins=900;let [lo,hi]=rangeOf('Newt',t.pet);let p=t.pet,c=()=>stats(t);build(t,'sand',40,41,42,43);p.stats[2]=1;[lo,hi]=rangeOf('Newt',p);assert.equal(c().deg,22);assert(tempOff('Newt',c(),p)>0,'22 is too warm for this one: '+hi);assert.equal(heatTip(t,c(),1,'Newt',p).item,'gravel');build(t,'rock',44);assert.notEqual(heatTip(t,c(),1,'Newt',p).item,'gravel','Two degrees would not be enough');assert(place(t,'pack',44,clock));build(t,'gravel',50,51,52,53);assert(!tempOff('Newt',c(),p),'Gravel puts it right');ok();
 console.log('Gravel and bark passed')}
 // ---- Every kind has one favourite of its own that the shop always sells to its keeper. The first kinds keep their old tastes.
 {assert.deepEqual(Object.keys(kindLikes).sort(),breedNames.slice().sort());for(let b in breeds)for(let i=0;i<4;i++)for(let seed=0;seed<16;seed++){let p={kind:b,seed,...(i&&{breed:i})},f=preferences(p),old=preferences({kind:b,seed});if(i){assert.equal(f.decor,kindLikes[idOf(p)]);assert(stock[f.decor])}else assert(tastes[b][2].includes(f.decor));for(let q of ['food','bed','lo','hi'])assert.equal(f[q],old[q],q+' stays the same')}
 for(let b in breeds)for(let i of [1,2,3]){let t=resident(b,{breed:i,gender:'Male'}),k=kindLikes[idOf(t.pet)];state.coins=900;selected='soil';assert(forSale(k),k+' is on the shelf for its keeper');let row=()=>bayFit(t).likes.find(a=>a.item===k&&a.title.startsWith('Decor'));assert.equal(row().points,0);if(k==='grass')build(t,'soil',30);build(t,k,k==='duckweed'?2:isFish(b)?42:30);assert.equal(row().points,6);show('likes');every(layout);panel='';for(let h of [2,12]){clock=new Date(2026,11,27,h).getTime();every(layout)}ok()}
 console.log('Favourites passed')}
 // ---- Older saves: tanks without the new bags load, play on and undo.
 {let t=resident('Snail'),old=copy(state);for(let a of old.tanks)for(let k of news)delete a.bag[k];assert(valid(old));state=restoreWorld(old);t=tank();for(let k of news)assert.equal(left(t,k),0,k);state.coins=500;for(let k of news)assert(buy(t,k)&&t.bag[k]===stock[k][2]);ok();
 t=rich();for(let k of news)delete t.bag[k];remember(t);t.bag.coir=0;assert(buy(t,'coir'));undo(t);undo(t);assert(news.every(k=>t.bag[k]===0));ok()}
 // ---- Mixed floors draw at every size, wet or dry, with a critter awake or asleep.
 {let t=resident('Sand lizard',{breed:2,gender:'Male'});t.cells.forEach((a,i)=>{if(!a.o){a.g=grounds[i%5];a.placed=clock-3*DAY;if(loamy(a)&&i%2)Object.assign(a,{w:1,dry:clock+DAY})}});for(let h of [2,12]){clock=new Date(2026,11,27,h).getTime();t.last=clock;every(layout);tool='gravel';every(layout);tool=''}changeView('bays');every(layout);ok();for(let i=0;i<72;i++){clock+=HR;advance(t,clock)}ok()}
 console.log('Phase 38.1 passed')
}
