// Run with node phase621.cjs. The first home: the shop sells only what is marked, nobody can get stuck, Move in is marked, and no dust on top of pages
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
 const copy=o=>JSON.parse(JSON.stringify(o)),noon=new Date(2026,11,27,12).getTime();
 let clock=noon,words=[],inside=false;Date.now=()=>clock;
 const open=modalBox,paint=draw,print=txt;
 modalBox=(...a)=>{inside=true;return open(...a)};draw=()=>{inside=false;paint();inside=false};
 txt=(s,x,...rest)=>{words.push(String(s));let w=tw(String(s))*(rest[3]||1),l=rest[2]==='left'?x:rest[2]==='right'?x-w:x-w/2;if(inside)assert(l>=X-92&&l+w<=X+92,panel+' text too wide: '+s);return print(s,x,...rest)};
 const sizes=[[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]];
 function look(){words=[];draw();return words.join(' ')}
 const has=l=>{draw();return hits.some(h=>h.label===l)};
 function tap(label){draw();let b=hits.filter(h=>h.label===label).at(-1);assert(b,label+' missing in '+panel+': '+hits.map(h=>h.label));b.fn();draw()}
 function layout(){draw();for(let b of hits)assert(b.x>=0&&b.y>=0&&b.x+b.w<=W&&b.y+b.h<=H,[innerWidth,innerHeight,scene,panel,b.label].join(' '))}
 function everywhere(){for(let [w,h] of sizes){innerWidth=w;innerHeight=h;resize();layout()}innerWidth=390;innerHeight=844;resize()}
 const ok=()=>assert(valid(copy(state)),'state is valid');
 const quiet=()=>{toast='';until=0;zoom=null;state.ribbons=[];if(state.moon)state.moon.news=[]};
 // Looks in once with nothing open, so a waiting card appears. A card waits for any message on screen to fade.
 const rest=()=>{for(let i=0;i<4&&(!i||!panel&&until>clock);i++){panel=tool='';quiet();draw()}return panel==='menunews'?[...state.menus.news.slice(0,NEWS)]:[]};
 const bar=()=>{draw();return hits.filter(h=>h.y===H-43)},all=()=>menuGroups().flatMap(g=>g[1].map(a=>a[0]));
 const shut=()=>[...barMenus,...all()].filter(k=>menuShut(k)).sort();

 const sees=s=>look().replace(/\s+/g,' ').includes(s),spots=[...sites.keys()].filter(i=>!wetSpot(i)),unlit=p=>p.replace('Locked ','');
 function begin(){clock=noon;reset(blank(noon));state.keeper={name:'Mabel',man:false};state.muted=true;spotID=trapID=lureID=carryID=tab=0;T=5;quiet();draw()}
 function meet(kind){begin();startTrip();setTrap(0,0,0,clock);state.wild.set.kind=kind;state.wild.set.critter=rollCritter(kind);state.wild.set.critter.moonlit=false;clock+=10000;checkTrap(clock);openForest();draw();tap('Open the trap');revealAt=T-9;draw();return carried()[0]}
 const pool=starters;let marks=0,ring=ringMark;ringMark=(...a)=>{marks++;return ring(...a)};
 const lit=()=>{marks=0;draw();return marks};
 // Every critter that can come first gets a home through the shop's own buttons, on a new player's coins.
 {begin();assert(firstShop());assert(!firstBuild(null));
 for(let kind of pool){let p=meet(kind);assert(p,kind);panel='';if(!state.tanks.length)firstHome();assert(!state.noBarrel||panel==='barrel');if(state.noBarrel){state.barrel=max(state.barrel,4);delete state.noBarrel}dismiss();let t=tank(),c=carriedOne(),n=0;assert(firstBuild(t),kind);assert.equal(lit(),0);
 while(!eggFits(t,c.kind)&&n++<60){
 let k=nextSupply(t);assert(k,kind+' has a next step');
 if(!left(t,k)){let need=wanted(t,c);assert(need.includes(k),kind+' '+k);openShop(k);draw();assert.equal(selected,k);assert(has('Buy & place'),kind+' can buy '+k);
 if(n<3){everywhere();assert(wrap('Buy the marked items for your '+kind.toLowerCase()+'. The rest can wait.',130).length<3,kind);for(let i=0;i<aisleNames.length;i++)for(let q of aisleItems(i)){pickItem(q,false);draw();assert.equal(has('Buy & place'),need.includes(q),q);if(!need.includes(q)){let had=state.coins;tap('Not needed yet');assert.equal(state.coins,had);assert(need.includes(selected))}}pickItem(k,false)}
 assert(state.coins>=stock[k][1],kind+' can afford '+k);tap('Buy & place');assert.equal(tool,k);assert.equal(panel,'')}
 let i=[27,28,35,36,26,34,20,19,18,21,...t.cells.keys()].find(i=>!canPlace(t,k,i));assert(i!=null,kind+' '+k);assert(place(t,k,i,clock),k);tool=''}
 assert(eggFits(t,c.kind),kind+' has a home');assert(lit()>0,'The needs bar is marked');openBasics();assert(lit()>0,'Move in is marked');everywhere();openCritter(c,1);draw();assert(has('Move in'));assert(lit()>0);everywhere();
 openShop('soil');draw();assert.equal(panel,'critter','A finished home leads to Move in');everywhere();assert(!has('Set free')&&!has('Carrier'));tap('Move in');assert(t.pet);assert(!firstShop());panel='';assert.equal(lit(),0);
 openShop('flower');draw();assert(has('Buy & place'),'Everything is for sale afterwards');panel=''}
 console.log('First homes passed: '+pool.join(', '))}
 // Something bought but not placed leads back to the tank, and turning hints off lifts the limit.
 {meet(pool[0]);panel='';if(!state.tanks.length)firstHome();delete state.noBarrel;state.barrel=4;dismiss();let t=tank();for(let k of [...new Set(['soil',...wanted(t,carriedOne())])]){t.bag[k]=9}assert.equal(wanted(t,carriedOne()).length,0);openShop('soil');draw();everywhere();tap('Back to the tank');assert.equal(panel,'');assert(tool);tool='';
 t.bag=Object.fromEntries(keys(t.bag).map(k=>[k,0]));openShop('flower');pickItem('bigLog'in stock?'lantern':'flower',false);state.guide=false;draw();assert(has('Buy & place'));state.guide=true;panel='';console.log('Limits passed')}
 // Dust is drawn in the tank, and never over a page.
 {let count=()=>{let n=0,old=rect;rect=(x,y,w,h,c)=>{if(w===2&&h===2&&c==='h'&&x>=X-9&&x<=X+9&&y>=Y-20&&y<=Y+9)n++;return old(x,y,w,h,c)};draw();rect=old;return n};
 begin();startTank();panel='';particles=[];let none=count();dust(X,Y);assert(count()>=none+7);show('settings');let bare=count();particles=[];assert.equal(count(),bare);console.log('Dust passed')}
 console.log('Phase 62.1 passed');
}
