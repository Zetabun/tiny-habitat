// Run with node phase730.cjs. Feeding by hand uses live bait or ripe food, Bug hunt is gone, and nobody can be stuck without a meal.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const nil=()=>{},g={fillRect:nil,save:nil,restore:nil,drawImage:nil,beginPath:nil,clip:nil,rect:nil},el={getContext:()=>g,style:{},append:nil,replaceChildren:nil,getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),setPointerCapture:nil,setAttribute:nil};
vm.runInNewContext(src+'\n('+run+')()',{console,assert,window:{},innerWidth:320,innerHeight:568,requestAnimationFrame:nil,setTimeout:nil,clearTimeout:nil,document:{querySelector:()=>el,createElement:()=>el},localStorage:{getItem:()=>null,setItem:nil}});
function run(){
 const noon=new Date(2026,6,8,13).getTime();let clock=noon;Date.now=()=>clock;
 let words=[];const ot=txt;txt=(s,...a)=>{words.push(String(s));return ot(s,...a)};
 const look=()=>{words=[];until=0;state.ribbons=[];if(state.cards)state.cards.news=[];draw();return words.join(' ')},sees=s=>look().includes(s),tap=l=>{draw();let h=hits.findLast(h=>h.label===l);assert(h,l+' missing in '+(panel||scene)+': '+hits.map(h=>h.label));h.fn();draw()};
 const layout=()=>{look();for(let h of hits)if(h.w<W-4)assert(h.x>=-1&&h.x+h.w<=W+1&&h.y>=-1&&h.y+h.h<=H+1,[panel||scene,h.label,h.x,h.y,h.w,h.h,W,H].join())};
 const every=fn=>{for(let [w,h] of [[320,568],[360,640],[375,667],[390,844],[430,932],[768,1024],[1280,720]]){innerWidth=w;innerHeight=h;resize();fn()}innerWidth=390;innerHeight=844;resize()};
 const g0=el0(),has=l=>{draw();return hits.some(h=>h.label===l)},page0=()=>shelfPage(aisleItems(tab),8,storePage).items;
 function el0(){return document.querySelector().getContext()}
 const copy=o=>JSON.parse(JSON.stringify(o)),quiet=()=>{panel=tool='';until=0;zoom=null;scene='home';state.ribbons=[];lull=clock+59000;if(state.moon)state.moon.news=[];if(state.cards)state.cards.news=[]};
 function home(k,name){let t=newTank(clock),p=makePet({...rollCritter(k),grown:true,seed:1,moonlit:false},clock-9*DAY);p.name=name;p.feeds=4;t.pet=p;t.ever=true;t.step=8;routine(t,p);initLife(p);for(let i=0;i<20;i++)t.cells[i]={g:'soil'};t.chores=[];return t}
 function player(n=1){clock=noon;state=blank(clock);state.muted=true;state.coins=96;state.keeper={name:'Robin',man:true};state.slots=n;state.known=['Snail','Frog'];state.temps=2;delete state.menus;state.wild={...wildStock(),trips:3};state.homes={news:[]};for(let i=0;i<n;i++)state.tanks.push(home('Snail',i?'Pip'+i:'Marmaduke1'));game=null;absence=null;practice=null;watching=false;T=5;coinSpot=null;quiet();return state.tanks[0]}
 const shopful=(n=4)=>{player(3);state.tanks=['Frog','Snail','Hedgehog','Cricket'].slice(0,n).map((k,i)=>{let t=newTank(clock,64),p=home(k,['Moss','Dot','Nutmeg','Pip'][i]).pet;t.pet=p;t.ever=true;t.step=8;t.last=clock;p.coat=0;p.moonlit=undefined;Object.assign(p,{food:90,drink:90,fun:90,health:95,energy:90});for(let j=0;j<20;j++)t.cells[j]={g:'soil'};return t});state.slots=4;state.current=0;state.known=['Frog','Snail','Hedgehog','Cricket'];shopData().regulars=[1,1,1,0,0,0];state.intro={toys:clock,snaps:clock,fair:clock,sets:clock};delete state.fair;fairShow=null;quiet()};

 const feedOne=(k,food=40)=>{player(1);let t=home(k,'Moss');state.tanks=[t];state.known=[k];t.last=clock;t.pet.food=food;insectary().jar=[0,0,0];for(let i=0;i<24&&dozing(t);i++)clock+=HR;t.last=clock;assert(!dozing(t),k);quiet();return t};
 const drop=t=>{let m=motion(t);gameEnd({drag:'snack'},m.x,m.y-m.lift)},eats=k=>baitKinds.findIndex(b=>b.eats.includes(k));
 // ---- Explore has four things to do, in two tidy rows, and no free food.
 {feedOne('Frog');show('explore');every(layout);assert(!has('Bug hunt')&&!sees('Snacks'));let a=['Forage','Hand feed','Play','Photo'].map(l=>hits.find(h=>h.label===l));assert(a.every(Boolean));assert.equal(new Set(a.map(h=>h.w)).size,1);assert.equal(new Set(a.map(h=>h.y)).size,2);assert(sees('Live bait'));
 assert(!activities.some(a=>a[2]==='bugs'));assert(goals.find(g=>g[0]==='finds')[1]==='Forage or catch bait');dismiss()}
 // ---- Every species can be fed by hand with what it eats, once for each piece of food.
 {let baited=0,planted=0;for(let kind of keys(species)){let k=eats(kind),t=feedOne(kind),p=t.pet;t.cells.forEach(c=>{delete c.o});assert.equal(handMeal(t),null,kind);
 startGame('feed');assert.equal(game,null,kind);assert(toast.length>4);assert.equal(panel,k>=0?'jars':'feed',kind);every(layout);quiet();
 if(k>=0){baited++;insectary().jar[k]=1;for(let o=0;o<3;o++)if(o!==k&&!baitKinds[o].eats.includes(kind))insectary().jar[o]=1}
 else{planted++;let i=t.cells.findIndex((c,i)=>!c.ref),o=growsFood(kind,preferences(p).food);t.cells[i]={g:t.water?'sand':'soil',o,growth:100,vigour:100,yieldPct:100,w:1,at:clock,dry:clock+DAY};if(!handMeal(t))for(let q of materials){t.cells[i].o=q;if(foodTile(t,p)>=0)break}assert.equal(handMeal(t)?.id,'tank',kind)}
 let bond=p.bond||0,feeds=p.feeds,had=[...insectary().jar];startGame('feed');assert(game,kind);every(layout);drop(t);assert(game.done,kind);assert.equal(p.food,100,kind);assert.equal(p.feeds,feeds+1,'One meal is counted once');assert(p.bond>bond);layout();leaveGame();
 if(k>=0)assert.equal(insectary().jar[k],0,'It is used up');else assert(foodTile(t,p)<0,'It is used up');assert(insectary().jar.reduce((a,b)=>a+b,0)===had.reduce((a,b)=>a+b,0)-(k>=0?1:0));
 let c=insectary().jar;startGame('feed');assert.equal(game,null);assert.equal(toast,'Already full');assert(valid(copy(state)),kind)}
 assert(baited>5&&planted>2,[baited,planted].join())}
 console.log('Every species fed by hand passed');
 // ---- A near miss costs nothing, sleepers are left alone, and leaving part way gives the bait back.
 {let t=feedOne('Frog'),k=eats('Frog');insectary().jar[k]=2;startGame('feed');gameEnd({drag:'snack'},2,2);assert(!game.done);assert.equal(insectary().jar[k],2);leaveGame();assert.equal(insectary().jar[k],2);
 startGame('feed');insectary().jar[k]=0;drop(t);assert.equal(game,null,'Gone from the jar while it was held');assert.equal(t.pet.food,40)}
 // ---- Before live bait opens, and with an empty jar, there is always a free way to eat.
 {let t=feedOne('Frog',30);state.menus={open:keys(menuInfo).filter(k=>k!=='Bait'),fresh:[],news:[],at:clock};shopData().regulars=[0,0,0,0,0,0];panel='';startGame('feed');assert.equal(game,null);assert.equal(panel,'');assert.equal(toast,'Live bait opens later');assert(mealRows(t).some(a=>a.id==='scraps'&&a.ok));assert(giveMeal(t,'scraps'));assert(t.pet.food>30);delete state.menus;
 t=feedOne('Frog',30);t.pet.feeds=0;startGame('feed');assert.equal(game.meal.id,'welcome');drop(t);assert.equal(t.pet.food,100)}
 // ---- Snacks from an older save can be finished, and no more are made.
 {let t=feedOne('Snail',30);t.snacks=2;for(let i of [1,0]){t.pet.food=30;t.cells.forEach(c=>{c.yieldPct=0});startGame('feed');assert.equal(game.meal.id,'snack');drop(t);assert.equal(t.snacks,i);assert.equal(t.pet.food,65);leaveGame()}t.pet.food=30;startGame('feed');assert.equal(game,null)}
 console.log('Misses, locked bait, first meals and old snacks passed');
 // ---- The goal counts foraging and catching.
 {let t=feedOne('Frog');t.cells[3].o='rock';ledger().counts.finds=0;startGame('search');winGame(game);leaveGame();assert.equal(ledger().counts.finds,1);let a=insectary(),k=0;a.gear=[true,true,true];let s;for(let i=0;i<40&&!(s=sighting(k,clock));i++)clock+=700;assert(catchYoung(k,s.slot,clock));assert.equal(ledger().counts.finds,2);show('goals');every(layout);assert(sees('Forage or catch bait'));dismiss()}
 console.log('Real food by hand passed');
}
