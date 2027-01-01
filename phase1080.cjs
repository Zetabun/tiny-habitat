// Phase 108: twelve more fish, so perch, crucian carp, Arctic char and eels have four kinds each. Their looks, pages, cards, homes, families and saves.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const nil=()=>{},g={fillRect:nil,save:nil,restore:nil,drawImage:nil,beginPath:nil,clip:nil,rect:nil},el={getContext:()=>g,style:{},append:nil,replaceChildren:nil,getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),setPointerCapture:nil,setAttribute:nil,toDataURL:()=>'data:image/png;base64,'+Buffer.from([137,80,78,71]).toString('base64'),click(){saved.push({name:el.download,file:made.at(-1)})}};
let saved=[],made=[],paints=0,phone={};
// Every frame that is read back is a little different, as a moving tank would be.
g.getImageData=(x,y,w,h)=>{let data=new Uint8ClampedArray(w*h*4).fill(255);paints++;for(let i=0;i<400;i++){let k=(i*37+paints*w*9)%(w*h)*4;data[k]=i%9*20;data[k+1]=paints*5;data[k+2]=40}return {data}};
vm.runInNewContext(src+'\n('+run+')()',{console,assert,saved,phone,Uint8Array,Uint16Array,Uint32Array,atob,navigator:phone,Image:class{},File:class{constructor(a,name,o){this.bytes=a[0];this.name=name;this.type=o.type}},URL:{createObjectURL:f=>(made.push(f),'blob:x'),revokeObjectURL:nil},window:{},innerWidth:320,innerHeight:568,requestAnimationFrame:nil,setTimeout:nil,clearTimeout:nil,document:{querySelector:()=>el,createElement:()=>el},localStorage:{getItem:()=>null,setItem:nil}});
function run(){
 const noon=new Date(2026,6,8,13).getTime();let clock=noon;Date.now=()=>clock;
 let words=[];const ot=txt;txt=(s,...a)=>{words.push(String(s));return ot(s,...a)};
 const look=()=>{words=[];until=0;state.ribbons=[];if(state.cards)state.cards.news=[];draw();return words.join(' ')},sees=s=>look().includes(s),tap=l=>{draw();let h=hits.findLast(h=>h.label===l);assert(h,l+' missing in '+(panel||scene)+': '+hits.map(h=>h.label));h.fn();draw()};
 const layout=()=>{look();for(let h of hits)if(h.w<W-4)assert(h.x>=-1&&h.x+h.w<=W+1&&h.y>=-1&&h.y+h.h<=H+1,[panel||scene,h.label,h.x,h.y,h.w,h.h,W,H].join())};
 const every=fn=>{for(let [w,h] of [[320,568],[360,640],[375,667],[390,844],[430,932],[768,1024],[1280,720]]){innerWidth=w;innerHeight=h;resize();fn()}innerWidth=390;innerHeight=844;resize()};
 const g0=el0(),has=l=>{draw();return hits.some(h=>h.label===l)},page0=()=>shelfPage(aisleItems(tab),8,storePage).items;
 function el0(){return document.querySelector().getContext()}
 const copy=o=>JSON.parse(JSON.stringify(o)),ok=(s='')=>assert(valid(copy(state)),'state is valid '+s),quiet=()=>{panel=tool='';until=0;zoom=null;scene='home';state.ribbons=[];lull=clock+59000;if(state.moon)state.moon.news=[];if(state.cards)state.cards.news=[]};
 function home(k,name){let t=newTank(clock),p=makePet({...rollCritter(k),grown:true,seed:1,moonlit:false},clock-9*DAY);p.name=name;p.feeds=4;t.pet=p;t.ever=true;t.step=8;if(isFish(k)){t.water=1;if(isSea(k))t.salt=true}routine(t,p);initLife(p);for(let i=0;i<20;i++)t.cells[i]={g:'soil'};t.chores=[];return t}
 // One tank for each kind named, all looked after, with the sets already introduced.
 function shop(...list){clock=noon;state=blank(clock);state.muted=true;state.coins=300;state.keeper={name:'Robin',man:true};state.slots=6;state.known=['Snail','Frog','Hedgehog','Cricket','Gecko','Perch','Minnow','Toad','Newt'];state.temps=2;delete state.menus;state.wild={...wildStock(),trips:9};state.homes={news:[]};shopData().regulars=[1,1,1,0,0,0];shopData().next=clock+9e5;state.intro={toys:clock,snaps:clock,fair:clock,sets:clock,survey:clock};for(let [i,k] of list.entries())state.tanks.push(home(k,['Moss','Dot','Nutmeg','Pip','Bartholomew1'][i]));game=absence=practice=null;watching=false;T=5;coinSpot=null;sliding=null;quiet();return state.tanks[0]}
 const caughtOne=(kind,o={})=>{let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);entry(p);return p};
 const all=(t,f)=>t.cells.forEach(f),bare=()=>{shop();let t=newTank(clock);t.water=1;t.bag=newSupplies(t.bag);state.tanks=[t];state.current=0;return t},put=(t,k,...at)=>{for(let i of at){t.bag[k]=(t.bag[k]||0)+1;assert(place(t,k,i,clock),k+' at '+i)}};
 const groups=['Perch','Crucian carp','Arctic char','Eel'],fresh12=groups.flatMap(k=>breeds[k]),meetAll=()=>{state.known=kinds.slice();state.sorts=Object.fromEntries(breedNames.map(q=>[q,{at:clock}]))};
 const fishHome=(id,o={})=>{shop();let k=baseOf(id),t=home(k,'Fern');Object.assign(t.pet,{breed:breedOf(id)},o);t.bag=newSupplies(t.bag);state.tanks=[t];state.current=0;meetAll();entry(t.pet);return t};
 // ---- Twelve, each a different real species, at the end of the lists so nothing older moves.
 {assert.deepEqual(copy(keys(breeds).slice(7,11)),groups);assert.equal(fresh12.length,12);assert.deepEqual(copy(breedNames.slice(21,33)),copy(fresh12));
 assert.equal(new Set(fresh12.map(k=>nature[k][0])).size,12);for(let id of fresh12){assert(/^[A-Z][a-z]+ [a-z]+$/.test(nature[id][0]),id);assert(sprites[id]&&sprites[id+' beat']&&sprites[id+' eyes shut']&&signatures[id]&&habitArt[id]&&bodySizes[id],id);assert(aquatic.includes(kindLikes[id])&&stock[kindLikes[id]],id)}
 const want={Ruffe:'LC','Yellow perch':'LC',Asprete:'CR',Tench:'LC',Goldfish:'LC','Gengoro-buna':'EN','Brook trout':'LC','Windermere charr':'CR','Bull trout':'VU','American eel':'EN','Japanese eel':'EN','Longfin eel':'EN'};
 for(let id in want)assert.equal(redList[id][0],want[id],id);console.log('Species passed')}
 // ---- A place name keeps its capital in the middle of a sentence, and nothing else does.
 {assert.equal(lowName('American eel'),'American eel');assert.equal(lowName('Windermere charr'),'Windermere charr');assert.equal(lowName('Brook trout'),'brook trout');assert.equal(lowName('Arctic char'),'Arctic char');assert.equal(lowName('Frog'),'frog');
 shop();let said=cardIds.map(id=>{let q=cardInfo(id);return q.title+' '+q.how}).join(' ');assert(!/arctic|american|japanese|windermere|alpine/.test(said),'No place without its capital');console.log('Names passed')}
 // ---- All three pages about each, their habit both ways round, and the cards.
 {fishHome('Ruffe');for(let id of fresh12){for(factTab of [0,1,2]){openRed(id,'sorts');factTab=factTab;every(layout)}let b=baseOf(id);for(let v of [0,.2,.5,.8,1])for(let d of [1,-1])habitArt[id]({kind:b,breed:breedOf(id),coat:0,look:[0,0,2,0],seed:4},100,100,2,d,v);
 cardBook().got[id+':0']=1;openCard(id+':0');every(layout);assert(sees(id))}for(let b of groups){let id='all '+b.toLowerCase();assert(cardIds.includes('star:'+id),id);assert.equal(cardInfo('star:'+id).n,4)}
 assert.equal(cardIds.length,250);assert.equal(new Set(cardIds).size,250);assert.equal(cardIds.at(-1),'star:pondplants');dismiss();ok('cards');console.log('Pages passed')}
 // ---- The Kinds page shows five groups at a time and always opens at the one asked for.
 {shop();meetAll();let n=keys(breeds).length;for(let b in breeds){openSorts(b);every(layout);assert(has(b)||hits.some(h=>h.label.startsWith(b)),b);assert(sees('4 of 4 kinds found'),b)}
 openSorts(keys(breeds)[0]);let seen=new Set();for(let i=0;i<Math.ceil(n/5);i++){seen.add(sortPage);tap('More kinds')}assert.equal(seen.size,Math.ceil(n/5));assert(seen.has(sortPage),'It goes round');tap('Earlier kinds');every(layout);dismiss();console.log('Kinds passed')}
 // ---- Each one lives, sleeps, is fed and grows up like its group, and only its own kind can pair.
 {for(let id of fresh12){let t=fishHome(id),p=t.pet;assert.equal(idOf(p),id);for(let h of [1,8,13,22]){clock=new Date(2026,6,9,h).getTime();t.last=clock;quiet();draw();every(layout)}for(let i=0;i<30;i++){clock+=3600e3;advance(t,clock)}ok(id);
 show('likes');every(layout);dismiss();let b=baseOf(id);p.gender='Male';for(let j=0;j<4;j++)assert.equal(canPair(t,{kind:b,breed:j,gender:'Female'}),b!=='Eel'&&j===breedOf(id),id+' with '+j);
 state=restoreWorld(copy(state));assert.equal(idOf(tank().pet),id);ok(id+' again')}console.log('Homes passed')}
 // ---- A trap brings the first kind until it is known, and the others after that.
 {shop();let was=Math.random,seed=7;Math.random=()=>(seed=seed*16807%2147483647)/2147483647;try{for(let b of groups){state.known=[];state.sorts={};for(let i=0;i<40;i++)assert(!rollCritter(b).breed,b);state.known=[b];let got=new Set();for(let i=0;i<200;i++)got.add(rollCritter(b).breed||0);assert(got.size===3&&!got.has(0),b+': the first repeat is a new kind');state.sorts={[breeds[b][0]]:{at:clock}};for(let i=0;i<400;i++)got.add(rollCritter(b).breed||0);assert.equal(got.size,4,b)}}finally{Math.random=was}console.log('Finds passed')}
 // ---- A game from before: the fish it has stay who they are, with no new kinds found and no card taken away.
 {let t=fishHome('Perch');state.sorts={};state.known=['Perch','Eel'];cardBook().got={'Perch:0':5,'star:pondplants':6};delete t.pet.breed;let old=copy(state);state=restoreWorld(copy(old));ok('old');assert.equal(idOf(tank().pet),'Perch');assert.equal(keys(state.sorts).filter(k=>fresh12.includes(k)).length,0);assert(hasCard('Perch:0')&&hasCard('star:pondplants'));assert.equal(tank().pet.name,'Fern');
 let coins=state.coins;checkCards();assert.equal(state.coins,coins);openSorts('Perch');every(layout);assert(sees('1 of 4 kinds found'));dismiss();console.log('Saves passed')}
 // ---- A goldfish goes to a closed pond, with a reminder that a real one is never let go.
 for(let id of ['Goldfish','Tench']){let t=fishHome(id);show('letgo');every(layout);assert(has('Not yet'),id);assert(wrap('It gets a closed pond. In real life, never let a pet goldfish go.',164).length<=2);assert.equal(sees('closed pond'),id==='Goldfish');dismiss()}
 // ---- What a fish says about itself, its journey and its news from the wild are true of its own kind.
 {for(let id of fresh12){assert(kindSays[id]?.length===2,id);let t=fishHome(id);for(let s of kindSays[id])assert(wrap(s,150).length<=3,id+s)}
 for(let id of sortIds('Eel')){let t=fishHome(id);show('pair');every(layout);let s=look();assert.equal(/Sargasso/.test(s),['Eel','American eel'].includes(id),id);assert(wrap((lonerFacts[id])[3],158).length<=5,id);tap('Real facts');assert(sees(realName(id)),id);dismiss()}
 for(let id of breedNames){let w=lifeOf({kind:baseOf(id),breed:breedOf(id)});assert(w.length===6&&sprites[w[1]],id);for(let s of [w[2],w[3],w[5]])assert(wrap(s,150).length<=4&&/[.!]$/.test(s),id)}
 for(let id of breedNames)for(let c of [0,1,2])for(let s of [0,1,2,3]){let line=newsWords({c,s,at:clock,k:1,f:{name:'Bartholomew1',kind:baseOf(id),breed:breedOf(id),coat:0}});assert(!line.includes('NAME')&&wrap(line,160).length<=3,id+line)}
 assert.equal(lifeOf({kind:'Arctic char',breed:1})[0],'river');assert.equal(lifeOf({kind:'Arctic char'})[0],'lake');console.log('Words passed')}
 console.log('Phase 108 passed');
}
