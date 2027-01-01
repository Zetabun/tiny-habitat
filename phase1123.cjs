// 1.12.3: an item for each kind that keeps it away from a trap, a rod or a net.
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
 const fishSpots=sites.map((_,i)=>i).filter(i=>fishPool(i).length),dice=Math.random;
 const field=(s,o={})=>{shop('Snail');let w=wildStock();w.traps=[true,true,true,true];w.bait=[9,9,9];w.carrier=[];w.trips=5;w.dawn=dateKey(clock);for(let a of areas)if(a.key)w[a.key]=true;state.known=kinds.slice();rodKnown();spotID=s;trapID=FISHTRAP;lureID=0;mapSide=+farSide(s);
 if(o.kind!==undefined){w.set={spot:s,trap:FISHTRAP,bait:0,start:clock-36e5,due:o.ready?clock-1:clock+36e5,kind:o.kind,ready:!!o.ready};if(o.kind)w.set.critter={...rollCritter(o.kind),moonlit:false}}return w};
 // Plays the reel in steps of a twentieth of a second. `hand` says whether the button is held.
 const play=(hand,most=60)=>{let n=0;while(panel==='reel'&&n<most*20){down=hand(reel)?{label:shoreSpot(reel.z.spot)?LIFT:HOLD,drag:''}:null;reelTime(.05);n++;if(n%40===0&&panel==='reel')draw()}down=null;return n/20};
 const jars=(...a)=>{insectary().jar=a;return state.insects};
 const real=kinds.filter(k=>!mythic(k)&&!farHome(k)),land=(s=0,j=0)=>{field(2);spotID=s;trapID=j;mapSide=+farSide(s);let w=wildStock();w.tally={};w.away={own:real.slice(),pick:''};state.intro.away=clock;state.coins=300;return w};
 // ---- One item for every kind that can be caught, each with a picture, a name of its own and a reason that fits.
 {assert.deepEqual(keys(keepAway).sort(),real.slice().sort());assert.equal(new Set(real.map(k=>keepAway[k][0])).size,real.length);assert.equal(new Set(real.map(k=>keepAway[k][1])).size,real.length);
 for(let k of real){let [name,icon,why]=keepAway[k];assert(sprites[icon],icon);assert(sprites[icon].length<=13&&sprites[icon][0].length<=13,icon);assert(tw(name)<127,name);assert(wrap(why,127).length<4,why);assert(tw('It dislikes:  '+name)<132,name);assert(/[.]$/.test(why))}console.log('Items passed, '+real.length)}
 // ---- The chosen kind never comes, somebody always can, and neither the catch chance nor the Moonlit chance changes.
 {let n=0;for(let s=0;s<sites.length;s++)for(let j=0;j<4;j++){if(!dwellers(s,j).length)continue;land(s,j);let here=awayHere(s,j),pool=dwellers(s,j);assert(pool.length<2||here.length===pool.filter(i=>keepAway[kinds[i]]).length);
 for(let k of here)for(let b=0;b<3;b++){n++;let a=chances(s,j,b,clock),q=chances(s,j,b,clock,k);assert.equal(a.rate,q.rate);assert(q.sum>0);assert.equal(q.weights[q.pool.indexOf(kinds.indexOf(k))],0);assert(q.weights.filter(Boolean).length===q.pool.length-1);
 pickAway(k);assert.equal(awayFor(s,j),k);for(let u of [0,.3,.7,.999999]){let w=wildStock();w.set=null;w.dawn='';w.bait=[9,9,9];assert(setTrap(s,j,b,clock,()=>u));assert(w.set.kind&&w.set.kind!==k,k+' came to '+sites[s][0]);assert.equal(w.set.away,k)}ok(k)}}
 let m=moonChance();pickAway('');assert.equal(moonChance(),m);console.log('Odds passed, '+n)}
 // ---- Only what is owned, met and at home there counts, and a choice for one spot does nothing at another.
 {let w=land();w.away.own=['Snail'];pickAway('Woodlouse');assert.equal(w.away.pick,'');pickAway('Snail');assert.equal(awayFor(0,0),'Snail');assert.equal(awayFor(4,1),'');w.bait=[9,9,9];w.set=null;assert(setTrap(4,1,0,clock));assert.equal(w.set.away,undefined);w.set=null;state.known=state.known.filter(k=>k!=='Snail');assert.equal(awayFor(0,0),'');ok()}
 // ---- Buying: once, for its price, and never on credit.
 {let w=land();w.away=undefined;delete w.away;state.coins=AWAY-1;assert(!buyAway('Snail'));assert.equal(state.coins,AWAY-1);assert(!awayMine('Snail'));state.coins=60;assert(buyAway('Snail'));assert.equal(state.coins,60-AWAY);assert(!buyAway('Snail'));assert(!buyAway('Moss sprite'));assert.equal(state.coins,60-AWAY);ok();
 openAway(true);every(layout);assert(sees('Leaf litter'));tap('Snail dislikes');tap('Use it here');assert.equal(panel,'forest');assert.equal(w.away.pick,'Snail');assert(sees('Keep away / Snail')&&sees('Coffee grounds'));every(layout);
 tap('Next Keep');assert.equal(w.away.pick,'');assert(sees('Nobody'));tap('Previous Keep');assert.equal(w.away.pick,'Snail');tap('Keep away');assert.equal(panel,'keepaway');tap('Put it away');assert.equal(w.away.pick,'');
 tap('Keep away');tap('Woodlouse dislikes');tap('Buy and use');assert.equal(panel,'forest');assert.equal(w.away.pick,'Woodlouse');assert.equal(state.coins,60-2*AWAY);ok('bought here');
 show('odds');every(layout);assert(sees('Kept away this time')&&look().includes('0%'));show('forest');tap('Set trap');assert(sees('Woodlouse kept away'));every(layout);w.set.ready=true;show('forest');every(layout);console.log('Buying passed')}
 // ---- Every spot, trap and bait fits with the fourth row, on every screen.
 {for(let s=0;s<sites.length;s++)for(let j=0;j<4;j++){if(!dwellers(s,j).length)continue;for(let k of ['',...awayHere(s,j)]){land(s,j);pickAway(k);show('forest');layout();openAway(true);layout();if(k&&s%5===0){every(layout);show('forest');every(layout)}show('odds');layout();let w=wildStock();w.bait=[9,9,9];spotID=s;if(setTrap(s,j,0,clock)){show('forest');layout()}}}
 land();openAway();for(let i=0;i<8;i++){every(layout);tap('More to keep away')}for(let k of real){awayShown=k;keepPage=floor(awayList().indexOf(k)/5);layout()}for(let k of real){state.wild.tally[k]=99;basicsKind=k;show('basics');every(layout);assert(sees('It dislikes:'),k)}
 land();state.wild.away={own:[],pick:''};state.known=['Frog'];openAway(true);every(layout);assert(sees('Catch somebody here first'));tap('Back to the trap');console.log('Pages passed')}
 // ---- It opens with the second of a kind, never before, and tells of itself once. A new kind then brings its dislike.
 {let w=land();delete state.intro.away;delete w.away;state.known=['Snail'];w.tally={Snail:2};assert(!awayReady());state.known=['Snail','Woodlouse'];w.tally={Snail:1,Woodlouse:1};assert(!awayReady());assert(!awayOpen());show('forest');draw();assert(!has('Keep away'));
 tab=3;storePage=0;quiet();state.slots=3;show('shop');draw();if(has('Keep somebody away')){tap('Keep somebody away');assert.equal(toast,AWAYLOCK);assert.equal(panel,'shop')}
 w.tally.Snail=2;assert(awayReady());quiet();openIntro('away');assert.equal(panel,'awaynews');every(layout);tap('See them');assert.equal(panel,'keepaway');assert(sees('What each one dislikes'));assert.notEqual(introDue(),'away');ok('told');show('awaynews');tap('Got it');
 // Before it opens a new catch still says it, and the line tells what opens it. A repeat says nothing yet.
 {let hold=(k,fresh,o={})=>{let p=caughtOne(k,o);caught=p;caughtNew=fresh;caughtKind=false;revealAt=T-9;show('catch');every(layout);return p};
 field(2);state.known=['Snail','Spider'];state.wild.tally={Snail:1,Spider:1};delete state.intro.away;hold('Spider',true);assert(sees('It dislikes:  mint oil'));tap('What it dislikes');assert.equal(toast,AWAYLOCK);assert.equal(panel,'catch');
 hold('Snail',false);assert(!has('What it dislikes'));
 land();state.wild.tally={Snail:9,Frog:1};for(let k of ['Snail','Gecko','Eel']){hold(k,false);assert(sees('Seen enough? Keep this kind away'));tap('What it dislikes');assert.equal(panel,'keepaway');assert.equal(awayShown,k);every(layout);assert.equal(awayShown,k)}
 hold('Snail',false,{moonlit:true});assert(!has('What it dislikes'));
 shop('Snail');state.known=['Snail'];state.tanks=[];state.log={};if(homeless()){hold('Snail',true);assert(!has('What it dislikes'))}}
 for(let full of [false,true])for(let moonlit of [false,true]){land();let p=caughtOne('Spider',{moonlit});caught=p;caughtNew=true;revealAt=T-9;if(full)state.slots=state.tanks.length;show('catch');every(layout);assert(sees('It dislikes:  mint oil'))}console.log('Introduction passed')}
 // ---- Saves. What was kept away stays so after loading, and a broken list is refused.
 {let w=land();pickAway('Snail');w.bait=[9,9,9];w.set=null;setTrap(0,0,0,clock);let kept=copy(state);assert(valid(copy(kept)));state=restoreWorld(copy(kept));assert.equal(awayFor(0,0),'Snail');assert.equal(state.wild.set.away,'Snail');
 for(let bad of [a=>a.away.own=['Dragon'],a=>a.away.own=['Snail','Snail'],a=>a.away.pick='Frogg',a=>a.away={},a=>a.away=3,a=>a.set.away='Dragon',a=>a.set.away=a.set.kind||'Nobody']){let s=copy(kept);bad(s.wild);assert(!valid(s),String(bad))}
 let old=copy(kept);delete old.wild.away;delete old.wild.set.away;delete old.intro.away;assert(valid(old));console.log('Saves passed')}
 console.log('Phase 112.3 passed');
}
