// Phase 96: the garden without a daily limit. What lies under the plots, the bar, and the gifts it brings.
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
 const copy=o=>JSON.parse(JSON.stringify(o)),ok=()=>assert(valid(copy(state)),'state is valid'),quiet=()=>{panel=tool='';until=0;zoom=null;scene='home';state.ribbons=[];lull=clock+59000;if(state.moon)state.moon.news=[];if(state.cards)state.cards.news=[]};
 function home(k,name){let t=newTank(clock),p=makePet({...rollCritter(k),grown:true,seed:1,moonlit:false},clock-9*DAY);p.name=name;p.feeds=4;t.pet=p;t.ever=true;t.step=8;if(isFish(k)){t.water=1;if(isSea(k))t.salt=true}routine(t,p);initLife(p);for(let i=0;i<20;i++)t.cells[i]={g:'soil'};t.chores=[];return t}
 // One tank for each kind named, all looked after, with the sets already introduced.
 function shop(...list){clock=noon;state=blank(clock);state.muted=true;state.coins=300;state.keeper={name:'Robin',man:true};state.slots=6;state.known=['Snail','Frog','Hedgehog','Cricket','Gecko','Perch','Minnow','Toad','Newt'];state.temps=2;delete state.menus;state.wild={...wildStock(),trips:9};state.homes={news:[]};shopData().regulars=[1,1,1,0,0,0];shopData().next=clock+9e5;state.intro={toys:clock,snaps:clock,fair:clock,sets:clock,survey:clock};for(let [i,k] of list.entries())state.tanks.push(home(k,['Moss','Dot','Nutmeg','Pip','Bartholomew1'][i]));game=absence=practice=null;watching=false;T=5;coinSpot=null;sliding=null;quiet();return state.tanks[0]}
 const caughtOne=(kind,o={})=>{let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);entry(p);return p};
 const all=(t,f)=>t.cells.forEach(f),bare=()=>{shop();let t=newTank(clock);t.water=1;t.bag=newSupplies(t.bag);state.tanks=[t];state.current=0;return t},put=(t,k,...at)=>{for(let i of at){t.bag[k]=(t.bag[k]||0)+1;assert(place(t,k,i,clock),k+' at '+i)}};
 const drawn=f=>{let was=[];const os=spr;spr=(n,...a)=>{was.push([n,...a]);return os(n,...a)};try{f()}finally{spr=os}return was},names=f=>drawn(f).map(a=>a[0]);


 const ev=(x,y)=>({pointerId:1,button:0,buttons:1,pointerType:'touch',preventDefault(){},clientX:(x+.5)*390/W,clientY:(y+.5)*844/H});
 const finger=(path,hold)=>{draw();canvas.onpointerdown(ev(...path[0]));for(let i=1;i<path.length;i++)for(let q=1;q<=6;q++)canvas.onpointermove(ev(...path[i].map((v,j)=>path[i-1][j]+(v-path[i-1][j])*q/6)));if(!hold)lift(path.at(-1));draw()},lift=p=>canvas.onpointerup(ev(...p));
 const strokes=[[-20,2],[20,4],[-20,4],[20,2],[-20,3],[20,4],[-20,2],[20,4]],ok1=()=>assert(valid(copy(state)),'state is valid');
 let paid=[];{const og=gain;gain=(...a)=>{let v=og(...a);if(v)paid.push(a[0]);return v}}
 const garden=(n=0,o={})=>{shop('Snail');yard();state.yard.plots.forEach((p,i)=>{p.n=typeof n==='function'?n(i):n;p.at=clock});Object.assign(state.yard,{look:yardDay(),told:{find:true,pots:true,far:true,free:true},done:1},o);openYard();state.yard.find=null;panel='';until=0;plotFound=null;yardPops=[];paid=[];return state.yard};
 const digs=i=>'Dig the loose soil, plot '+(i+1),pay=()=>paid.filter(k=>k==='under'||k==='bloom');
 // ---- The table: nine finds for nine plots, with letters that exist and text that fits.
 {assert.equal(plotFinds.length,9);assert.deepEqual(copy(digPlots),[0,3,4,6,7,8,9,10,11]);
 for(let [icon,name,sort,about,season] of plotFinds){assert(sprites[icon],icon);assert(['keep','bulb','animal'].includes(sort));assert.equal(sort==='bulb',season!=null,name);assert(wrap(about,160).length<5,name);for(let ch of name+about)assert(F[ch],'No letter for '+ch)}
 for(let [need,name,icon,gift] of gardenTiers.slice(1)){assert(sprites[icon],icon);assert(tw(name)<130&&tw(gift)<137,gift)}
 assert.equal(gardenTiers.at(-1)[0],27+18+projectIds.reduce((n,k)=>n+projects[k].steps.length,0)+16,'The last stage is everything there is')}
 // ---- Loose soil: only once a plot is clear, never in the wild corner, and gone for good once dug.
 for(let w of [[320,568],[390,844],[768,1024]]){
  let g=garden(i=>i===4||wildPlots.includes(i)?3:0,{tier:5,tierSeen:5});innerWidth=390;innerHeight=844;resize();for(let i=0;i<12;i++)assert.equal(has(digs(i)),i===4,'plot '+i);let [x,y]=patchAt(4),c=state.coins;
  finger([[x,y]]);assert(!g.dug);assert.equal(toast,workActs.dig[1]);until=0;
  finger(strokes.slice(0,2).map(([u,v])=>[x+u,y+v]));assert(!g.dug,'It takes a few strokes');finger(strokes.map(([u,v])=>[x+u,y+v]));assert.deepEqual(copy(g.dug),[4]);assert.deepEqual(pay(),['under']);assert.equal(state.coins,c);assert.equal(panel,'');assert(!has(digs(4)));
  // The page comes a moment later, once.
  T+=.5;every(layout);assert.equal(panel,'');T+=1;draw();assert.equal(panel,'plotfind');assert(sees('Bottle marble'));every(layout);tap('Lovely!');T+=9;draw();assert.equal(panel,'');assert(!digUnder(4));assert.equal(g.dug.length,1);ok1();break
 }
 // A page that was already open does not lose the find.
 {let g=garden(3,{tier:5,tierSeen:5});assert(digUnder(0));panel='guests';T+=30;draw();assert.equal(panel,'guests');panel='';draw();assert.equal(panel,'plotfind');ok1()}
 // All nine, whichever order the plots go in, and the rare seeds only after the last.
 for(let order of [digPlots,[...digPlots].reverse()]){
  let g=garden(3,{tier:5,tierSeen:5});assert(!bedsOpen());assert.equal(looseCount(),9);for(let [n,i] of order.entries()){assert(!bedsOpen());assert(digUnder(i));T+=2;draw();assert.equal(panel,'plotfind');assert(sees(plotFinds[n][1]));every(layout);assert.equal(sees('The last one!'),n===8);tap('All finds '+(n+1)+'/9');every(layout);assert.equal(sees('All nine found!'),n===8);dismiss();ok1()}
  // The first seeds come the next morning, and the last find says so.
  assert(!bedsOpen());openYard();tap('Garden help');assert(sees('The first seeds come tomorrow'));every(layout);dismiss();clock=new Date(2026,6,9,5,1).getTime();assert(bedsOpen());clock=noon;g.beds={at:0,plants:{}};assert(bedsOpen());assert.equal(looseCount(),0);assert.equal(pay().length,9);show('plotfinds');for(let [,name] of plotFinds){tap(name);assert(sees(name));every(layout)}dismiss()
 }
 // Bulbs show in their own season, in the plot they came from.
 {let g=garden(3,{dug:copy(digPlots),tier:5,tierSeen:5});assert.deepEqual(digPlots.map(bulbSeason),[null,0,null,null,2,null,null,3,null])}
 // ---- The bar. Every kind of garden work moves it, and the wild corner does not.
 {let g=garden(0,{tier:5,tierSeen:5}),v=()=>gardenPoints();assert.equal(v(),0);workPlot(0);assert.equal(v(),1);workPlot(1);assert.equal(v(),1);workPlot(0);workPlot(0);assert.equal(v(),3);digUnder(0);assert.equal(v(),5);g.far={path:{n:0}};buildStep('path');assert.equal(v(),6);
 g.beds={at:clock,plants:{marshMarigold:{plot:0,s:3,at:clock,fed:false,met:true,sent:3,f:clock}}};assert.equal(v(),8);
 for(let [a,want] of [[0,0],[7,0],[8,1],[23,1],[24,2],[45,3],[66,4],[82,4],[83,5]])assert.equal(gardenTier(a),want,a+' points');assert(tierPart(83).top)}
 // ---- Gifts: given once, as the work is done, and never for looking.
 {let g=garden(0,{far:{}}),fruit=()=>yardHas('wildBerry')+yardHas('moonDaisy');assert.equal(basketMost(),6);for(let i of [0,3])for(let n=0;n<3;n++)workPlot(i);assert.equal(g.tier||0,0);workPlot(4);assert.equal(g.tier||0,0);workPlot(4);assert.equal(g.tier,1);assert.equal(basketMost(),10);
 g.pots=[{k:'teasel',at:0},null];g.basket.teasel=6;assert(liftPot(0));assert.equal(yardHas('teasel'),7,'The bigger basket is for everything');g.basket.teasel=0;delete g.pots;assert.deepEqual(pay(),['bloom']);
 T+=3;until=0;draw();assert.equal(panel,'gardenup');assert(sees('Waking up'));every(layout);tap('Lovely!');assert.equal(g.tierSeen,1);T+=9;draw();assert.equal(panel,'');ok1();
 let had=JSON.stringify([state.coins,state.xp,g]);for(let i=0;i<9;i++){T+=1;draw()}settleGarden();openYard();dismiss();assert.equal(JSON.stringify([state.coins,state.xp,g]),had,'Looking gives nothing');
 for(let i of digPlots){while(workPlot(i));digUnder(i)}assert(g.tier>=2);assert.equal(fruit(),4);let c=state.coins;for(let k of projectIds){g.far[k]={n:projects[k].steps.length-1,paid:true};buildStep(k)}assert.equal(g.tier,4);for(let k of ['bench','sundial'])assert.equal(inShed(k),1,k);assert.equal(inShed('swing'),0);assert.equal(state.coins,c);
 g.beds={at:clock,plants:{}};bedPlots.forEach((p,i)=>g.beds.plants[rareIds[i]]={plot:p,s:3,at:clock-9*DAY,fed:false,met:true,sent:2,f:clock-40*DAY});ok1();for(let k of rareIds)sendRare(k);assert.equal(g.tier,5);assert.equal(inShed('swing'),1);assert.equal(fruit(),4);assert.equal(pay().filter(k=>k==='bloom').length,5);ok1();
 plotFound=null;until=0;T+=9;draw();assert.equal(panel,'gardenup');every(layout);assert(sees('Loved again')&&sees('A swing seat'));tap('Lovely!');tap('How the garden is doing');assert.equal(panel,'gardenbar');assert(sees('is done!'));every(layout)}
 // Crows come the next morning too, unless they already know the garden. An older garden has no wait.
 {let g=garden(i=>wildPlots.includes(i)?0:i===11?2:i>4&&i<11?3:0,{tier:5,tierSeen:5,dug:[]});g.plots[10].n=2;assert.equal(plotsClear(),CROWPLOTS-2);workPlot(10);workPlot(11);assert.equal(plotsClear(),CROWPLOTS);assert(!crowsCome());assert.equal(crowTip().length,0);tap('Garden help');assert(sees('Look again tomorrow'));every(layout);dismiss();ok1();clock=new Date(2026,6,9,4,59).getTime();assert(!crowsCome());clock=new Date(2026,6,9,5,0).getTime();assert(crowsCome());clock=noon;assert(!crowsCome());delete g.eve;assert(crowsCome())}
 // A finished garden still has somewhere to hide, even with the wild corner cut, but never in a rare bed or with the crows.
 {let g=garden(3,{dug:copy(digPlots),tier:5,tierSeen:5,found:1}),was=new Set;for(let d=1;d<90;d++){let q=0;hideCritter(noon+d*DAY,()=>q++?(d*.137)%1:0);if(g.find){was.add(g.find.plot);ok1();assert(yardFind())}}assert(was.size>3);assert(!was.has(11)&&![...was].some(i=>wildPlots.includes(i)));assert.equal(g.find===null||g.find.at==='cut',true);g.beds={at:clock,plants:{marshMarigold:{plot:0,s:0,at:clock,fed:false,met:false,sent:0}}};for(let d=100;d<150;d++){hideCritter(noon+d*DAY,()=>0);assert.notEqual(g.find.plot,0)}g.find.plot=3;every(layout);tap('See who is hiding');every(layout);assert(yardGuests.Robin[1](),'The robin follows digging')}
 // ---- An older garden: one page about the changes, then every gift it has earned on one page, and the soil still to dig.
 {let g=garden(3,{far:{path:{n:4}}});delete g.tier;delete g.tierSeen;delete g.told.free;delete g.lay;g.done=40;g.used=6;g.day=jobDay();ok1();state=restoreWorld(copy(state));paid=[];scene='home';openYard();g=state.yard;assert.equal(panel,'gardennews');every(layout);assert(sees('No more daily limit'));tap('Get digging');assert(g.told.free);assert.equal(g.tier,2);g.find=null;if(state.cards)state.cards.news=[];until=0;T+=9;draw();assert.equal(panel,'gardenup');assert(sees('Waking up')&&sees('Taking shape'));every(layout);tap('Lovely!');assert.equal(looseCount(),9);assert(workPlot(1)===false);openYard();assert.notEqual(panel,'gardennews');ok1()}
 // With rare beds or the crows already in a plot, the soil is at one side, and both can still be used.
 {let g=garden(3,{tier:5,tierSeen:5,far:{},beds:{at:clock,plants:{}}});assert(bedsOpen());draw();for(let i of digPlots){let [x,y]=patchAt(i),top=(u,v)=>hits.findLast(h=>u>=h.x&&u<=h.x+h.w&&v>=h.y&&v<=h.y+h.h)?.label;assert.equal(top(x,y),digs(i));if(bedPlots.includes(i))assert(/^Empty bed/.test(top(plotPoint(i)[0]+12,plotPoint(i)[1])))}
 let [x,y]=patchAt(3);finger([[-10,0],[10,2],[-10,4],[10,0],[-10,2],[10,3],[-10,0]].map(([u,v])=>[x+u,y+v]));assert.deepEqual(copy(g.dug),[3]);every(layout)}
 // A new garden is told by its first page, and nothing else.
 {shop('Snail');delete state.yard;openYard();assert.equal(panel,'newyard');assert(sees('Dig over each clear plot'));every(layout);dismiss();assert(!gardenNews());workPlot(0);openYard();assert.equal(panel,'');ok1()}
 // ---- Everything draws at every size, stage, season and hour, with calm motion too.
 for(let [m,h] of [[0,9],[3,13],[6,23],[9,18]])for(let s=0;s<6;s++){clock=noon;let g=garden(3,{dug:copy(digPlots).slice(0,s*2),tier:s,tierSeen:s});state.comfort={calm:s===3};clock=new Date(2026,m,14,h).getTime();every(()=>{for(let q=0;q<2;q++){T+=7;layout()}});for(let p of ['gardenbar','plotfinds','gardennews']){show(p);every(layout);dismiss()}g.tierSeen=0;if(s){show('gardenup');every(layout)}delete state.comfort}
 // ---- Saves. Nonsense is refused.
 clock=noon;{let g=garden(3,{dug:[0,3],tier:2,tierSeen:1});ok1();for(let bad of [{dug:[0,0]},{dug:[1]},{dug:[12]},{dug:'x'},{dug:[...digPlots,1]},{tier:6},{tier:-1},{tierSeen:1.5}]){let c=copy(state);Object.assign(c.yard,bad);assert(!valid(c),JSON.stringify(bad))}}
 console.log('Phase 96 passed')
}
