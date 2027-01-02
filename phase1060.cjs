// Phase 106: decorations to buy, to open by shop rank and to earn, castles that fish sleep in, and what the shop shows for each start.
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
 const drawn=f=>{let was=[];const os=spr;spr=(n,...a)=>{was.push([n,...a]);return os(n,...a)};try{f()}finally{spr=os}return was},names=f=>drawn(f).map(a=>a[0]);

 const flat=s=>s.replace(/\s+/g,' '),says=s=>flat(look()).includes(s),starts=keys(firstStarts),pieces=keys(decorPieces),late=[...pieces,...homeList],day=()=>clockPhase();
 const begin=k=>{clock=noon;state=blank(clock);state.menus=newMenus();state.noBarrel=true;state.coins+=FIRSTBARREL;state.keeper={name:'Mabel',man:false};state.muted=true;scene='home';state.current=0;if(k)state.start=k;T=5;quiet()};
 const wetTank=(k='Perch')=>{let i=state.tanks.findIndex(t=>t.water!=null);if(i<0){state.tanks.push(home(k,'Gill'));i=state.tanks.length-1}state.current=i;return tank()},clear=t=>{for(let a of t.cells)for(let q in a)delete a[q]};
 // ---- The lists agree with each other.
 assert.equal(pieces.length,39);assert.equal(homeList.length,5);assert.equal(prizePieces.length,20);
 for(let k of late){assert(furnishings[k]&&stock[k]&&sprites[k],k);assert.equal(stock[k][0],(decorPieces[k]||fishHomes[k])[0],k+' is not hidden by another piece');assert.equal(Object.values(aisles).flat().filter(a=>a===k).length,1,k);
 assert([!!openRankOf(k),!!decorPrizes[k]].filter(Boolean).length<2,k+' has one way to open');assert(!/reward|rank/i.test(stock[k][3]),k);for(let w of Object.values(kindLikes))assert.notEqual(w,k,'No critter asks for it')}
 assert.equal(late.filter(k=>!openRankOf(k)&&!decorPrizes[k]).length,13);assert.equal(late.filter(openRankOf).length,11);for(let k of prizePieces)assert(gathered.includes(k)&&!giftOnly.includes(k),k);
 for(let r=2;r<=ranks.length;r++){let rows=[...showPieces,...homeList].filter(k=>openRankOf(k)===r).length+(r<7)+(rankOpens(r).length>0);assert(rows<5,'The page for rank '+r+' has room')}
 // ---- All of them look right by day and by night, in each weather, and the lively ones move.
 shop('Frog');let dry=tank();
 for(let hour of [7,13,19,23]){clock=new Date(2026,6,8,hour).getTime();for(let t of state.tanks)t.last=clock;for(let w of ['sun','wind','rain']){let was=weatherAt;weatherAt=()=>w;try{for(let set of [pieces.filter(k=>!waterOnly.includes(k)).slice(0,14),pieces.filter(k=>!waterOnly.includes(k)).slice(14)]){clear(dry);set.forEach((k,i)=>put(dry,k,i*2+2));for(let i=0;i<9;i++){T+=.7;draw()}ok()}}finally{weatherAt=was}}}
 clock=noon;assert(names(()=>livelyDecor.carvedowl(0,0,0,(k='x')=>spr(k,0,0),true)).includes('carvedowl'));assert(names(()=>livelyDecor.carvedowl(0,0,0,(k='x')=>spr(k,0,0),false)).includes('carvedowl sleepy'));
 // ---- Every start: nothing extra during the first home, then a shelf of decorations, and locked ones once the shop has settled.
 for(let k of starts){
 begin(k);assert(!prizesOpen());let wet=k==='stream',t=home(firstStarts[k].finds[0],'Bean');t.cells=newTank(clock).cells;
 state.tanks=[t];t.ever=false;state.known=[t.pet.kind];assert(late.every(q=>!forSale(q)),k+' builds first');t.ever=true;delete t.pet.leaves;
 let list=()=>aisles.Decor.concat(aisles.Homes).filter(q=>late.includes(q)&&forSale(q)),first=list();assert(first.every(q=>!locked(q)),k+' sees no locks yet');assert(first.length>=(wet?6:9),k+' has '+first.length);assert(first.every(q=>wet?aquatic.includes(q):!waterOnly.includes(q)));
 assert(first.some(q=>stock[q][1]<11),'Something cheap');
 delete state.noBarrel;state.awards.push('Settled in');wildStock().trips=3;state.known.push('Frog');assert(prizesOpen(),k);let more=list();assert(more.filter(locked).length>=(wet?9:12),k+' can look forward to '+more.filter(locked).length);
 // What is open comes first, then what opens next.
 for(let i of [1,4]){let o=aisleItems(i).map(lockOrder);assert(o.every((n,j)=>!j||n>=o[j-1]),k)}
 state.coins=99999;for(let q of more){let c=state.coins,n=t.bag[q]||0;t.bag[q]=n;assert.equal(buy(t,q),!locked(q),q);assert.equal(state.coins,c-(locked(q)?0:stock[q][1]));if(!locked(q)){assert.equal(canPlace(t,q,42),'',q);t.bag[q]=0}}
 // Each one on the shelf opens its own page, with what it takes to unlock it.
 for(let q of more.filter(locked)){openShop(q);assert.equal(selected,q);assert(names(draw).includes('lock'));if(decorPrizes[q]){assert(says(decorPrizes[q][1].split(' ').slice(0,3).join(' ')),q);assert(says('The first one is free'));tap('See all the rewards');assert.equal(panel,'rewards');assert(says(decorPrizes[q][0]),q)}else{assert(says('Rank '+openRankOf(q)),q);tap('Opens at shop rank '+openRankOf(q));assert.equal(panel,'rankpage');assert(says(stock[q][0]),q)}quiet()}
 ok()}
 console.log('Lists, pictures and three starts passed');
 // ---- The aisle: five tabs, doors to the rewards and to the views, and all of it fits.
 shop('Frog');wetTank();state.intro.special=clock;checkPrizes(clock);quiet();state.prizes.news=[];
 for(let i of [0,1]){state.current=i;every(()=>{for(let k of ['soil',i?'fishsign':'toadstools']){openShop(k);layout();for(let n=0;n<12;n++){if(has('More items'))tap('More items');layout();assert(hits.filter(h=>h.w===41&&h.h===43).length>0)}}});openShop(i?'fishsign':'toadstools');assert.equal(aisleNames[tab],'Decor');
 tap('Rewards');assert.equal(panel,'rewards');every(()=>{for(let n=0;n<3;n++){prizePage=n;layout()}});tap('Back');assert.equal(panel,'shop');tap(i?'Backdrops':'Views');if(i)assert.equal(panel,'scenes');else{assert.equal(tab,VIEWTAB);every(layout);tap('Decor');assert(!has('Use look'))}quiet()}
 // ---- Rewards: each one comes when its deed is done, once, and can be placed but never sold.
 const deeds={valleyoak:()=>{state.reserve??=newReserve(clock);state.reserve.party=clock},pillarbox:()=>{let p=palLooks({...tank().pet,name:'Dot'});palBook().book=[{...p,id:5,note:1,from:'Mei',at:clock,day:0,met:null}]},dragonfly:()=>{state.known=['Snail','Frog','Toad','Newt','Hedgehog']},welly:()=>{shopData().regulars=[4,3,3,0,0,0]},stonefrog:()=>{tank().won={home:1}},pumpkin:()=>state.awards.push('Growing up'),submarine:()=>{state.known.push('Perch','Minnow','Stickleback')},letterbottle:()=>{shopData().regulars=[9,1,0,0,0,0];let y=yarnBook();y.n[0]=4;y.r[0]=[0,0,0,0];y.at[0]=9;y.ok=[0]},
 musicbox:()=>{state.calls={got:Object.fromEntries(voiceKeys.slice(0,4).map(k=>[k,clock])),news:[]}},gramophone:()=>{state.calls={got:Object.fromEntries(voiceKeys.slice(0,12).map(k=>[k,clock])),news:[]}},
 binoculars:()=>{state.lookout={at:clock,got:Object.fromEntries(guestIds.slice(0,4).map(id=>[id,{n:1,first:clock,a:{at:clock,s:1,p:'Day'}}]))}},woodotter:()=>{state.lookout={at:clock,got:Object.fromEntries(guestIds.slice(0,6).map(id=>[id,{n:2,first:clock,a:{at:clock,s:1,p:'Day'},b:{at:clock,s:1,p:'Day'}}]))}},barrowful:()=>{state.reserve={...newReserve(clock),homes:{Frog:2,Snail:1}}},scarecrow:()=>{yard().plots.forEach((p,i)=>{if(!wildPlots.includes(i))p.n=3})},deckchair:()=>{state.slots=4},shipwheel:()=>{state.known=[...new Set([...state.known,...kinds.slice(0,12)])]},bigTeapot:()=>{let w=home('Perch','Gill');w.won={home:1};state.tanks.push(w)},fairydoor:()=>{state.moon={got:['Frog'],news:[],miss:0}},spyglass:()=>{for(let k of momentKeys.slice(0,4))startMoment(k==='pair'?'snow':k)},snugchair:()=>{for(let k of momentKeys)if(k!=='pair')startMoment(k)}};
 assert.deepEqual(keys(deeds).sort(),prizePieces.slice().sort());
 const plain=()=>{shop('Frog');state.slots=2;state.known=['Snail','Frog'];shopData().regulars=[0,0,0,0,0,0];delete state.yard;delete state.reserve;delete state.moon;delete state.watch;state.awards=['Settled in'];quiet()};
 for(let k of prizePieces){
 plain();checkPrizes(clock);assert.equal(prizesWon(),0,prizePieces.filter(q=>prizeMine(q)).join());assert(locked(k));let was=decorPrizes[k][3](state);assert(was<decorPrizes[k][2]);deeds[k]();let coins=state.coins;checkPrizes(clock);assert(prizeMine(k),k);assert.equal(state.coins,coins,'A reward is not coins');assert(state.prizes.news.includes(k));assert.equal(yardHas(k),1);checkPrizes(clock+9);assert.equal(yardHas(k),1,'Only once');ok(k);
 state.prizes.news=[k];lull=0;panel='';draw();until=0;draw();assert.equal(panel,'prize',k+' '+panel+' '+scene);assert(says(stock[k][0]));assert(says('free to place'));every(layout);
 let wet=waterOnly.includes(k);if(wet&&!state.tanks.some(t=>t.water!=null))state.tanks.push(home('Perch','Gill'));state.current=wet?0:state.tanks.length-1;tap('Place it');assert.equal(panel,'crate');assert.equal(selected,k);assert.equal(!!tank().water,wet||!!tank().water);assert(!prizeDue());
 let t=tank();assert(!hits.some(h=>h.label?.startsWith('Sell')),'It can not be sold');clear(t);assert(place(t,k,42,clock));assert.equal(yardHas(k),0);assert(t.cells[42].picked);ok('placed '+k);pack(t,42);assert.equal(yardHas(k),1,'Packed away, it is a gift still');assert(!t.bag[k]);
 state.coins=500;assert(buy(t,k),'A second one is for sale');assert.equal(t.bag[k],1);ok('bought '+k)}
 console.log('The aisle and every reward passed');
 // ---- An older shop gets everything it has earned at once, on one page, and never again.
 plain();assert.equal(state.prizes,undefined);for(let k in deeds)if(k!=='dragonfly')deeds[k]();state.reserve.party=clock;delete state.prizes;let before=state.coins;checkPrizes(clock);assert.equal(prizesWon(),20,'Missing '+prizePieces.filter(k=>!prizeMine(k)));assert.equal(state.coins,before);lull=0;panel='';draw();until=0;draw();assert.equal(panel,'prize','Instead '+panel);assert(says('These 20 are gifts'));every(layout);tap('Lovely!');assert(!prizeDue());draw();assert.notEqual(panel,'prize');
 state=restoreWorld(copy(state));assert.equal(prizesWon(),20);checkPrizes(clock+DAY);assert(!prizeDue());ok();
 // It waits for a quiet moment, and a practice game gives nothing.
 plain();deeds.fairydoor();state.slots=4;practice={};checkPrizes(clock);practice=null;assert.equal(state.prizes,undefined);checkPrizes(clock);lull=clock+30000;panel='';draw();assert.notEqual(panel,'prize');lull=0;until=0;draw();until=0;draw();assert.equal(panel,'prize');quiet();
 // A save from before has no list at all, and a broken list is refused.
 plain();ok();for(let bad of [{got:{nobody:1},own:{},news:[]},{got:{welly:0},own:{},news:[]},{got:{welly:5},own:{welly:-1},news:[]},{got:{},own:{},news:['welly']},{got:{},own:{}},[]]){state.prizes=bad;assert(!valid(copy(state)),JSON.stringify(bad))}state.prizes={got:{welly:5},own:{welly:1},news:['welly']};ok();
 assert(prizeTip().length===1&&prizeTip()[0][0].includes('planted boot'));state.prizes.own.welly=0;assert(prizeTip()[0][0].includes('rewards'));
 // ---- Homes for fish: they go in at the gate, sleep there, and only what shows through an opening can be seen.
 for(let k of homeList){shop('Perch');let t=tank();clear(t);for(let i=40;i<46;i++)t.cells[i].g='gravel';put(t,k,42);assert.equal(t.cells[43].ref,42);if(hideouts[k].w>2)assert.equal(t.cells[44].ref,42);t.pet.nest=42;clock=new Date(2026,6,8,23).getTime();t.last=clock;assert(sleepAt(t.pet,clock));
 let s=swimRoute(t,t.pet,3,true);assert.equal(s[2],'den');assert.equal(s[3],42);every(()=>{T+=3;layout()});let a=names(draw);assert(a.includes(k+' big')&&a.includes(k+' front'),k);assert(!sprites[k+' front'].join('').includes('n'));ok();
 // Looking a home over never draws the small shop picture on top of the fish.
 assert(!names(()=>visitArt(t,{visit:{act:'Hiding',i:42,r:1}},X,Y,1)).includes(k));assert(stats(t).cover>=fishHomes[k][2].cover);
 pack(t,42);assert(t.cells.every(c=>c.ref!==42));assert(!t.cells[42].o)}
 // A longer list of homes never changes where anybody sleeps: with every piece of furniture about, the favourite bed still wins.
 for(let kind of kinds)for(let seed=0;seed<8;seed++){let p=makePet({...rollCritter(kind),grown:true,seed},clock-9*DAY),t=newTank(clock),bed=preferences(p).bed;t.pet=p;
  [...dens.filter(k=>!homeList.includes(k)).slice(0,40),bed].forEach((k,i)=>{t.cells[i]={o:k}});personality(p);delete p.nest;den(t,p);assert.equal(t.cells[p.nest].o,bed,kind+' '+seed+' left its favourite bed')}
 console.log('Older shops, saves and fish homes passed');
}
