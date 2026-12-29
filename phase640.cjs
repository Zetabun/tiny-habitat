// Run with node phase640.cjs. Water plants with a job each, the Facts page and the Primrose, using the script shipped in index.html.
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
 function resident(kind,o={}){let t=fresh(),p=caughtOne(kind,{name:'Fern',...o});state.wild.carrier=[];t.pet=p;if(isFish(kind))t.water=1;t.step=8;delete p.held;p.feeds=1;p.born=clock-6*DAY;routine(t,p);initLife(p);state.ribbons=[];return t}
 const screens=[[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]],night=noon+11*HR;
 const crab='Hermit crab',near=(a,b,d=.01)=>Math.abs(a-b)<=d,day=(m,d,h=12,min=0)=>new Date(2026,m-1,d,h,min).getTime(),shoreOpen=()=>{state.known=kinds.slice(0,14);for(let a of areas)if(a.key)wildStock()[a.key]=true};
 const quiet=()=>{until=0;if(panel)dismiss();if(state.moon)state.moon.news=[];if(state.menus)state.menus.news=[];state.ribbons=[];zoom=null},every=f=>{for(let [w,h] of screens){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const check=()=>{cardsAt=-9;checkCards()},owned=()=>copy(Object.keys(state.cards?.got||{})).sort(),find=(x,y)=>hits.findLast(h=>x>=h.x&&x<h.x+h.w&&y>=h.y&&y<h.y+h.h); const asleepFrog=(o={})=>{let t=resident('Frog');clock=night;t.last=clock;Object.assign(t.pet,{name:'Pip',feeds:3,food:40,drink:40,fun:60},o);t.step=8;state.guide=false;quiet();return t};
 const nine=t=>{let d=new Date(clock);if(d.getHours()>=9)d.setDate(d.getDate()+1);d.setHours(9,0,0,0);return +d},run=(t,to)=>{for(let at=t.last+HR;at<to;at+=HR){clock=at;advance(t,at)}clock=to;advance(t,to)};
 const five=['hornwort','milfoil','waterlily','starwort','bistort'],bare=t=>{for(let a of t.cells)for(let k in a)delete a[k];return t},pool=()=>{let t=bare(fresh());t.water=1;t.step=8;state.coins=5000;state.known=kinds.slice();state.guide=false;return t};
 const lay=(t,k,g,...at)=>{for(let i of at){if(g)t.cells[i].g=g;if(k){t.cells[i].o=k;t.cells[i].at=clock-3*DAY}}};
 // In the shop: only for a water tank, all on one page, each in its own place.
 {let t=pool();assert(weedBed.length===6&&afloat.length===2&&five.every(k=>waterOnly.includes(k)&&aquatic.includes(k)&&crops.includes(k)&&sprites[k]&&!giftOnly.includes(k)));
 selected='pondweed';tab=2;show('shop');let list=aisleItems(2);assert.equal(list.length,8);for(let k of five){assert(list.includes(k));assert(has(stock[k][0]),k)}
 every(()=>{for(let k of list){selected=k;layout()}});
 for(let k of five){let low=afloat.includes(k);assert(buy(t,k));assert.equal(wetPlace(t,k,low?20:4).length>0,true);assert(!place(t,k,low?20:4,clock));assert(place(t,k,low?3:50,clock),k);let j=low?5:55,wrong=low?52:5;assert.equal(moveError(t,low?3:50,j),'');assert(moveError(t,low?3:50,wrong));assert(moveItem(t,low?3:50,j));pack(t,j);assert.equal(left(t,k),1);ok()}
 quiet();t.water=0;tab=2;for(let k of five)assert(!forSale(k)||left(t,k)>0,k);console.log('Shop and planting passed')}
 // Jobs: cover, food, greenery and real shade.
 {let t=pool(),c=stats(t);assert.equal(c.light,2);lay(t,'hornwort','',50);assert.equal(stats(t).cover,1);bare(t);lay(t,'milfoil','',50);assert.equal(stats(t).green,3);bare(t);
 let fog=()=>{let q={...t,fog:0,chores:[]};agePool(q,stats(q),10);return q.fog};let open=fog();lay(t,'waterlily','',50);assert.equal(stats(t).light,1);assert.equal(fog(),open/2);lay(t,'waterlily','',52);lay(t,'bistort','',1,3);assert.equal(stats(t).light,0,'never below nothing');
 assert.equal(stats(resident('Snail')).light,2);console.log('Jobs passed')}
 // Homes: every home that was right before still is, and any plant from the bed counts.
 {for(let [k,old,now2] of [['Perch',['pondweed','pondweed','pondweed'],['hornwort','milfoil','starwort']],['Minnow',['crowfoot','pondweed','pondweed'],['waterlily','starwort','milfoil']],['Crucian carp',['pondweed','pondweed','pondweed'],['waterlily','hornwort','milfoil']]])for(let set of [old,now2]){
 let t=resident(k);bare(t);t.soiling=0;delete t.pet.fond;if(k==='Perch')lay(t,'driftwood','',60);lay(t,'',k==='Crucian carp'?'sand':'gravel',48,49,50,51,52,53,54,55);set.forEach((q,i)=>lay(t,q,'',48+i*2));if(k==='Crucian carp')lay(t,set===old?'duckweed':'bistort','',2);
 assert(homeFits(k,stats(t),t.pet),k+' '+set);assert(bayFit(t).native,k+' '+set)}
 let t=resident('Stickleback');bare(t);lay(t,'','sand',48,49,50);lay(t,'hornwort','',52,54);assert(!homeFits('Stickleback',stats(t),t.pet),'a stickleback still wants pondweed');console.log('Homes passed')}
 // Favourites belong to fish that come after the update. Older ones keep theirs.
 {let n=0;for(let k of keys(fonds))for(let seed=0;seed<64;seed++){let p=makePet({...rollCritter(k),breed:0,seed},clock),was={...p};delete was.fond;delete p.breed;delete was.breed;if(p.fond){n++;assert(fonds[k].includes(p.fond)&&preferences(p).decor===p.fond)}assert(!five.includes(preferences(was).decor));assert.equal(preferences(p).food,preferences(was).food);assert.equal(preferences(p).lo,preferences(was).lo)}
 assert.equal(n,128,'half of them');assert(!makePet({...rollCritter('Bullhead'),seed:16},clock).fond);let b=makePet({...rollCritter('Perch'),seed:16},clock);assert(b.fond||b.breed);
 let t=resident('Perch',{seed:16});ok();assert(t.pet.fond);let s=copy(state);s.tanks[0].pet.fond='moss';assert(!valid(s));delete s.tanks[0].pet.fond;assert(valid(s));console.log('Favourites passed')}
 // Growing: starwort spreads into its own carpet, faster than weed, and never over the whole tank.
 {let t=pool();lay(t,'','sand',...Array.from({length:16},(_,i)=>48+i));lay(t,'starwort','',50,61);t.last=clock;run(t,clock+20*DAY);let star=t.cells.filter(a=>a.turf==='star').length;assert(star>3,'carpet '+star);assert(t.cells.filter(a=>a.turf).length<=Math.ceil(t.cells.length*.4)+1);state.muted=true;assert(turfNames.star&&!t.cells.some(a=>a.turf==='weed'));look();ok();console.log('Carpet passed')}
 // Meals grow on them, and every meal has a name.
 {for(let k of ['Stickleback','Minnow','Perch','Crucian carp'])assert(five.some(p=>diets[k][p]),k);console.log('Meals passed')}
 // Facts: one tap from the plant, with its place on the list, and on every screen size.
 {let t=pool();for(let k of [...five,'crowfoot','duckweed']){bare(t);let i=afloat.includes(k)?3:52;lay(t,k,'',i);focusTile=i;show('object');layout();tap('Facts');assert.equal(panel,'plantfact');assert(sees(plantFacts[k][0])&&sees('Least concern in Britain, 2025')&&sees('In real life'),k);every(layout);tap('Back');assert.equal(panel,'object')}
 bare(t);lay(t,'pondweed','',52);focusTile=52;show('object');assert(!has('Facts')&&has('Pack up'));quiet();
 t=bare(fresh());lay(t,'flower','soil',20);focusTile=20;show('object');every(layout);assert(sees('Primrose'));tap('Facts');assert(sees('Primula vulgaris'));bare(t);assert.doesNotThrow(look);console.log('Facts passed')}
 // The Primrose keeps its old key, so older saves and refunds are unchanged.
 {let t=fresh();assert.equal(stock.flower[0],'Primrose');assert.equal(stock.flower[1],18);assert(buy(t,'flower'));lay(t,'','soil',20);assert(place(t,'flower',20,clock));assert(stats(t).flower===1);ok();console.log('Primrose passed')}
 // Every plant draws at every age, day and night, small and large.
 {let t=pool();lay(t,'','gravel',48,49,50,51,52,53);for(let old of [0,.02,.5,3])for(let at of [noon,night]){clock=at;for(let [k,i] of [['hornwort',48],['milfoil',50],['waterlily',55],['starwort',57],['bistort',0],['bistort',7]]){t.cells[i].o=k;t.cells[i].at=clock-old*DAY}every(look);scene='bays';look();scene='home'}console.log('Drawing passed')}
 console.log('Phase 64 passed')
}
