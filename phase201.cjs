// Run with node phase201.cjs. Mystery species, hidden lifespans, critter size, My supplies and shop pages, using the script shipped in index.html.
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
 // ---- A species that has not been found is never named or described by its status.
 {let t=resident('Frog');for(let a of areas)if(a.key)wildStock()[a.key]=true;state.known=['Frog'];state.reserve=null;
 let leaks=()=>{let s=look();for(let k of kinds)if(!met(k))assert(!new RegExp('\\b'+k+'s?\\b','i').test(s),panel+' names '+k+': '+s);return s};
 for(let k of kinds.filter(k=>k!=='Frog')){detail=k;show('detail');let s=leaks();assert(s.includes('Mystery critter')&&!has('Status')&&has('Back to book'));layout();openRed(k);assert.equal(panel,'detail','The status stays closed')}
 for(statusPage=0;statusPage<2;statusPage++){show('status');let s=leaks();assert(s.includes('Not found yet'));if(statusPage)assert(!s.includes('Critically'));layout()}statusPage=0;tap('Snail status');assert.equal(panel,'status');tap('Frog status');assert.equal(panel,'redcard');
 tab=0;show('book');for(bookPage=0;bookPage<3;bookPage++)leaks();bookPage=0;
 for(let q of notices){openNotice(q);leaks();layout()}
 state.reserve={at:clock-9*DAY,counts:{},news:[],follow:''};if(typeof initReserve==='function')initReserve();
 for(let p of ['tides','odds'])for(spotID=0;spotID<15;spotID++){show(p);leaks();layout()}spotID=0;show('status');dismiss();t=tank();
 state.known.push('Toad');detail='Toad';show('detail');tap('Status');assert(sees('Common toad'))}
 console.log('Mystery species passed');
 // ---- Age shows in words only, from young to the goodbye.
 {let t=resident('Frog'),p=t.pet,seen=new Set;for(let d=0;d<=p.life+1;d++){p.born=clock-d*DAY;p.farewell=undefined;delete p.farewell;let s=lifeLine(p,clock);assert(s&&!/\d/.test(s),s);seen.add(s);profileTab=1;show('pet');assert(!/days? left|days before it goes/.test(look()));layout()}
 assert.equal(seen.size,4,[...seen].join());p.farewell=clock;show('farewell');let s=look();assert(s.includes('a little longer for you')&&!/another \d/.test(s));p.farewell=clock-2.5*DAY;assert(sees('before long'));layout();dismiss()}
 console.log('Hidden lifespans passed');
 // ---- Critters are smaller, with even pixels at every size of canvas.
 {let t=resident('Frog'),art=petSprite,sizes=[];petSprite=(p,x,y,s,...a)=>{if(p===t.pet&&!panel)sizes.push([s,grain,fineness,eye?.s||1]);return art(p,x,y,s,...a)};
 let check=(name,want)=>{sizes=[];T+=3;draw();T+=.5;sizes=[];draw();assert(sizes.length,name);let [s,g,f,e]=sizes.at(-1);assert(near(s,want),name+' '+s);assert(near(s*g*e%1,0)||near(s*g*e%1,1),name+' has uneven pixels '+s*g*e)};
 check('small tank',1.5);state.rack={n:1};assert(enlarge(t));check('large tank',1.5);closeUp=true;check('close up',5/3);closeUp=false;scene='bays';rackSide=true;check('rack',1);t.cells.length=64;state.rack=null;rackSide=false;check('shelf',2/3);scene='home';t.pet.growth=t.pet.grown=0;t.pet.born=clock;delete t.pet.grown;if(ageFactor(t.pet,clock)===0)check('young',1);
 petSprite=art;assert.equal(fineness,1,'Fine drawing always ends');try{fine(3,()=>{throw Error('x')})}catch{}assert.equal(fineness,1)}
 console.log('Critter sizes passed');
 // ---- Every supply has one aisle, and aisles and My supplies turn into pages when they are long.
 {let t=fresh(),all=aisleNames.flatMap(a=>aisles[a]);assert.equal(new Set(all).size,all.length);assert.deepEqual(copy(all.slice().sort()),copy(materials.slice().sort()));
 openShop('soil');assert(!has('More items'));state.known=kinds.slice();state.awards.push('First week');
 for(let wet of [0,1]){t.water=wet;openShop(wet?'riverstones':'soil');for(let a of aisleNames.filter(a=>aisles[a].some(k=>forSale(k)))){tap(a);let found=new Set,turns=0;do{layout();for(let k of aisles[a])if(forSale(k)&&has(stock[k][0]))found.add(k);assert(has(stock[selected][0]),'The chosen item is on this page');if(!has('More items'))break;tap('More items')}while(++turns<9&&storePage);assert.deepEqual([...found].sort(),aisles[a].filter(k=>forSale(k)).sort(),a)}
 for(let k of materials.filter(k=>forSale(k))){openShop(k);assert(has(stock[k][0]),k);assert.equal(selected,k)}}
 t.water=0;assert(!forSale('riverstones')&&materials.every(k=>forSale(k)!==(waterOnly.includes(k)||giftOnly.includes(k)||!!afarOf(k)||k in landToys||k in showRank||lateItem(k)&&!t.ever)));
 openSupplies();assert(sees('Nothing here yet')===!ownedItems(t).length);layout();state.barrel=0;t.dew=0;for(let k of materials)t.bag[k]=0;openSupplies();assert(sees('Nothing here yet'));layout();
 t.bag.log=2;t.bag.kelp=1;openSupplies();assert(has('Log')&&has('Kelp')&&!has('Twigs')&&sees('×2'));tap('Kelp');tap('Place');assert.equal(tool,'kelp');tap('Drag kelp');assert.equal(panel,'crate');assert.equal(selected,'kelp');assert(has('Kelp'));tool='';
 for(let k of materials)t.bag[k]=1;openSupplies('coral');assert(has('Coral')&&has('More items'));let n=new Set;for(let i=0;i<Math.ceil(materials.length/7);i++){for(let k of materials)if(has(stock[k][0]))n.add(k);layout();tap('More items')}assert.equal(n.size,materials.length);
 let q=shelfPage([1,2,3,4,5,6,7,8],8,5);assert.equal(q.pages,1);q=shelfPage([1,2,3,4,5,6,7,8,9],8,3);assert.equal(q.pages,2);assert.deepEqual(copy(q.items),[8,9]);
 // What a waiting critter needs is one tap away, whichever page holds it.
 fresh();state.known=kinds.slice();for(let kind of kinds){let u=fresh();state.known=kinds.slice();if(farHome(kind))state.trips={done:{[farHome(kind)]:1}};caughtOne(kind);let p=moving(u);if(!p)continue;for(let k of wanted(u,p)){openShop('soil');tap(aisleNames[aisleOf(k)]);let tries=0;while(!has(stock[k][0])&&tries++<12)tap('More items');assert(has(stock[k][0]),kind+' '+k)}}dismiss();
 for(let [w,h] of screens){innerWidth=w;innerHeight=h;resize();fresh();state.known=kinds.slice();for(let k of ['soil','castle','kelp','seaglass']){openShop(k);layout()}openSupplies();layout();furnishTab=0;for(let i=0;i<furnishTabs.length;i++){furnishTab=i;furnishPick=keys(shopPieces).find(k=>shopPieces[k][5]===i);show('furnish');layout()}openCounterShop();layout();tap(hits.find(b=>b.label.startsWith('More')).label);layout();dismiss()}}
 console.log('Supplies and shop pages passed')
}
