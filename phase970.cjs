// Phase 97: what each dug plot of the garden grows, what picking it gives, and who comes for it.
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
 const full=(o={})=>garden(3,{dug:[...digPlots],tier:5,tierSeen:5,beds:{at:clock+9e9,plants:{}},far:{},...o,told:{find:true,pots:true,far:true,free:true,arrange:true,useful:true,callers:true,...o.told}}),
 grown=(i,k,days=9)=>{(state.yard.grow??={})[i]={k,at:clock-days*DAY}},cutName=(k,i)=>(k==='veg'?'Pull up ':'Cut ')+growPlans[k][5]+', plot '+(i+1),
 top=(x,y)=>hits.findLast(h=>x>=h.x&&x<=h.x+h.w&&y>=h.y&&y<=h.y+h.h)?.label;
 // ---- The table. Everything can be drawn and read.
 {assert.deepEqual(copy(growIds),['flowers','veg','herbs','meadow']);
 for(let k of growIds){let [name,days,icon,gives,act,word]=growPlans[k];assert(sprites[icon]&&workActs[act]&&growArts[k],k);assert(days>=2&&days<=3);assert(wrap(gives,138).length<3,k);for(let c of name+gives+word)assert(F[c],c)}
 for(let k in growGuests){let [icon,,how,fact]=yardGuests[k];assert(sprites[icon]);assert(growPlans[growGuests[k]]);assert(wrap(how,134).length<3,how);assert(wrap(fact,158).length<6,fact);for(let c of k+how+fact)assert(F[c],c)}
 for(let k of ['posy','herbpot']){assert(giftOnly.includes(k)&&gathered.includes(k)&&stock[k]&&furnishings[k][1]===0);assert.equal(sprites[k].length,14)}
 for(let k in vegFor)assert(species[k]&&!isFish(k),k);assert(keys(vegFor).length>=5);console.log('The table passed')}
 // ---- Only a plot that has been dug can be planted.
 {let g=garden(i=>i===0||i===3?3:0,{dug:[0],tier:5,tierSeen:5});assert(has('Plant plot 1'));assert(!has('Plant plot 4'));assert(!plantPlot(3,'veg'));assert(!plantPlot(1,'veg'));assert(!plantPlot(0,'oak'));
 assert.equal(yardNote(),'grow');assert(sees('choose what grows there'));every(layout);tap(yardNotes.grow[0]);assert.equal(panel,'growpick');assert(sees('What shall grow here'));every(layout);for(let k of growIds){assert(sees(growPlans[k][0]));tap(growPlans[k][0]);assert.equal(growPick,k)}
 // Putting it off is an answer too, and the plot can still be planted.
 tap('Later');assert.equal(panel,'');assert.notEqual(yardNote(),'grow');ok1();tap('Plant plot 1');tap('Veg patch');let c=state.coins;tap('Plant it');assert.equal(panel,'');assert.equal(g.grow[0].k,'veg');assert.equal(state.coins,c);assert(!has('Plant plot 1'));T+=.4;every(layout);T+=2;every(layout);assert.equal(growNew,null);ok1();
 // Nothing is offered while the note about a critter or the moment of a find is up.
 g=garden(i=>i===0?3:0,{dug:[0],told:{},tier:5,tierSeen:5});g.find={plot:1,at:'cut',critter:rollCritter('Snail')};assert.equal(yardNote(),'find');console.log('Choosing passed')}
 // ---- Growing takes its days and no longer, waits for ever, and needs nobody there.
 for(let k of growIds){let g=full();plantPlot(3,k,clock);let from=clock,days=growPlans[k][1];assert.equal(growStage(3),0);assert(!pickPlot(3));clock=from+days*DAY*.5;assert.equal(growStage(3),1);clock=from+days*DAY-1;assert(!growReady(3));assert(!has(cutName(k,3)));tap(growPlans[k][0]+', plot 4');assert.equal(panel,'plotpage');assert(sees('Ready in'));every(layout);tap('Done');
 clock=from+days*DAY;assert(growReady(3));clock+=400*DAY;g.look=yardDay();assert(growReady(3));assert.equal(growAge(3),1);clock=noon}
 // ---- Picked by hand on every size of screen: a tap only says how, and the plot starts again.
 for(let [w,h] of [[320,568],[390,844],[768,1024]])for(let k of growIds){
 full();grown(3,k);grown(6,k);let g=state.yard,[x,y]=plotPoint(3),c=state.coins,got=()=>k==='veg'?vegLeft():k==='meadow'?yardHas('grass'):yardHas(growPlans[k][2]),was=got();g.basket.grass=0;was=got();
 every(layout);assert(has(cutName(k,3)));finger([[x,y+6]]);assert.equal(toast,workActs[growPlans[k][4]][1]);assert.equal(got(),was);until=0;
 finger(k==='veg'?[[x,y+6],[x,y-24]]:strokes.map(([u,v])=>[x+u,y+v]));assert.equal(got(),was+(k==='veg'||k==='meadow'?2:1),k);assert.equal(state.coins,c);assert.equal(growStage(3),0);assert.equal(g.grow[3].k,k);assert(paid.includes('grown'),'The first of each kind is a milestone');assert(!paid.includes('jobs'));
 paid=[];assert(pickPlot(6));assert(!paid.includes('grown'));assert.equal(g.picked[k],2);assert.equal(state.coins,c);yardPops=[];every(layout);ok1()}
 console.log('Growing and picking passed');
 // ---- A full basket loses nothing: the plot simply waits.
 {let g=full();grown(3,'flowers');g.basket.posy=basketMost();assert(growFull(3));assert.equal(growCalls(),0);assert(!pickPlot(3));assert(growReady(3));assert(!has(cutName('flowers',3)));tap('Flower bed, plot 4');assert(sees('you have plenty for now'));tap('Done');g.basket.posy=0;assert.equal(growCalls(),1);assert(pickPlot(3));
 grown(3,'veg');g.veg=VEGMOST-1;assert(pickPlot(3));assert.equal(g.veg,VEGMOST);grown(3,'veg');assert(!pickPlot(3));g.basket.grass=basketMost();grown(4,'meadow');assert(pickPlot(4));assert.equal(yardHas('grass'),basketMost());ok1()}
 // ---- Changing is free. What was ready is picked first, so it is never lost.
 {let g=full();grown(3,'herbs');let c=state.coins;tap('Herb corner, plot 4');}
 {let g=full();grown(3,'herbs');plotID=3;show('plotpage');tap('Change it');assert(sees('Grow something else'));tap('Herb corner');assert(has('Growing here now'));tap('Mini meadow');tap('Plant it');assert.equal(g.grow[3].k,'meadow');assert.equal(yardHas('herbpot'),1);assert.equal(growStage(3),0);ok1()}
 // Compost brings it a day nearer, once.
 {let g=full();g.heap={n:0,at:0,lots:2};plantPlot(3,'flowers',clock);tap('Flower bed, plot 4');tap('Add compost');assert(g.grow[3].rich);assert.equal(g.heap.lots,1);assert(!has('Add compost'));assert(!feedPlot(3));assert(sees('With compost'));clock+=2*DAY;assert(growReady(3));assert(!feedPlot(3));dismiss();assert(pickPlot(3));assert(!g.grow[3].rich);ok1();clock=noon}
 console.log('Full baskets, changing and compost passed');
 // ---- What it is for. Veg is a full meal for those who eat it, and only for them. Pots go into land tanks and are never sold.
 for(let k of kinds.filter(k=>!isFish(k))){shop(k);yard();state.yard.veg=3;state.yard.picked={veg:1};state.yard.dug=[];state.yard.beds={at:clock,plants:{}};let t=tank();if(dozing(t))clock=noon+10*HR;t.pet.food=20;t.pet.giftAt=clock;let row=mealRows(t).find(a=>a.id==='veg');assert.equal(!!row,!!vegFor[k],k);show('feed');draw();for(let h of hits)assert(h.y+h.h<=H,k);if(!row)continue;assert(row.ok);let c=state.coins;every(layout);t.cells.forEach(a=>a.yieldPct=0);assert(giveMeal(t,'veg',9));assert.equal(vegLeft(),2);assert(t.pet.food>90);assert.equal(state.coins,c);if(k==='Snail'){let s=copy(state);t.pet.food=20;clock=noon;if(!dozing(t))clock=noon+10*HR;if(dozing(t)){assert(giveMeal(t,'veg'));assert(t.breakfast);assert.equal(vegLeft(),1)}state=s;t=tank()}t.pet.food=20;state.yard.veg=0;assert(!giveMeal(t,'veg',9));assert(!mealRows(t).find(a=>a.id==='veg').ok);ok1();delete state.yard.picked;assert(!mealRows(t).some(a=>a.id==='veg'),'Not listed before any was grown')}
 {let t=shop('Snail','Perch');yard();for(let k of ['posy','herbpot']){state.yard.basket[k]=1;let c=state.coins;assert(!buy(t,k));let i=[...t.cells.keys()].find(i=>!canPlace(t,k,i));assert(i!=null,k);assert(place(t,k,i,clock));assert.equal(t.cells[i].o,k);assert.equal(yardHas(k),0);assert.equal(state.coins,c);state.yard.basket[k]=1;assert([...t.cells.keys()].every(i=>canPlace(state.tanks[1],k,i)),'Not under water');state.yard.basket[k]=0}state.yard.basket.posy=2;state.yard.veg=5;show('gathered');for(let k of gathered)if(!pondIds.includes(k))state.yard.basket[k]=2;every(layout);assert(sees('x5'));ok1()}
 console.log('Meals and tanks passed');
 // ---- Sharing. A rare plant, a packet and the crows keep the middle, and what grows keeps the left edge.
 {let g=full({beds:{at:0,plants:{[rareIds[0]]:{plot:4,s:3,at:clock,fed:false,sent:0,met:true}}}});state.yard.told.grow=true;assert(packetIn());let p=packetPlot();assert(p>=0&&p!==4);assert(growSide(4)&&growSide(p)&&growSide(crowPlot()));for(let i of [4,p,crowPlot()])grown(i,'veg');
 every(()=>{draw();let a=yardArea();for(let i of [4,packetPlot(),crowPlot()]){if(!plantedAt(i))continue;let [x,y]=plotPoint(i);assert.equal(top(x-a.pw/2+8,y),cutName('veg',i));assert.equal(top(x+6,y),i===4?rarePlants[rareIds[0]][0]:i===crowPlot()?'Meet the crows':'Empty bed '+(i+1))}});
 // With other plots free, the packet waits in one of those.
 assert.notEqual(packetPlot(),p);for(let i of bedPlots)if(!bedAt(i))grown(i,'herbs');assert(packetSpot(packetPlot()));assert(packetPlot()>=0);let i=packetPlot();dismiss();plotID=i;show('plotpage');every(layout);tap('Sow the rare seeds here');assert.equal(panel,'rareplot');tap('Sow them here');assert(bedAt(i));assert(plantedAt(i),'Both live there');quiet();scene='yard';every(layout);
 plotID=4;show('plotpage');tap(rarePlants[rareIds[0]][0]);assert.equal(panel,'rareplot');ok1();
 // All eight rare plants still fit, with something growing beside every one of them.
 g=full();rareIds.forEach((k,j)=>g.beds.plants[k]={plot:bedPlots[j],s:3,at:clock,fed:false,sent:3,met:true});digPlots.forEach((i,j)=>grown(i,growIds[j%4],j));assert.equal(packetPlot(),-1);every(layout);ok1();console.log('Sharing a plot passed')}
 // ---- A meadow hides more critters, up to three of them, and nobody is asked to cut it.
 {full();let was=findChance();for(let i of [0,3,4,6,7])grown(i,'meadow');assert(Math.abs(findChance()-was-3*MEADOWLUCK)<1e-9);assert.equal(growCalls(),0);assert(pickPlot(0));assert(pickPlot(3));assert(pickPlot(4));assert(Math.abs(findChance()-was-2*MEADOWLUCK)<1e-9);assert.equal(trayless(),0);function trayless(){return growCalls()}}
 // ---- Guests: each comes for its own plot, in its own season, and stands there.
 {let at=(m,h=13)=>new Date(2026,m,8,h).getTime();for(let [k,plan,m,off] of [['Red admiral','flowers',7,0],['Wood pigeon','veg',0,null],['Marmalade hoverfly','herbs',5,10],['Slow worm','meadow',4,0]]){full();clock=at(m);assert(!yardGuests[k][1](),k);grown(6,plan);assert(yardGuests[k][1](),k);assert.equal(guestSpot(k),6);for(let q of guestsHere(false))if(q!==k)state.yard.seen[q]=clock;T=5;assert.equal(yardGuest(),k);every(layout);tap('Look at the '+k.toLowerCase());assert.equal(panel,'guest');every(layout);assert(state.yard.seen[k]);dismiss();if(off!=null){clock=at(off);grown(6,plan);assert(!yardGuests[k][1](),k+' out of season')}clock=at(m,23);assert(!yardGuests[k][1](),k+' at night')}
 clock=noon;full();show('guests');guestSide=false;every(layout);assert(has('More guests'));tap('More guests');every(layout);assert(sees('Grow a'));console.log('Meadows and guests passed')}
 // ---- Told once. After the first harvest nothing nags, and the Today board only says that it is there.
 {let g=full();state.menus=undefined;delete state.menus;grown(3,'veg');assert.equal(growTip().length,1);assert(navCalls().has('Garden'));state.yard.crows=0;pickPlot(3);grown(3,'veg');assert.equal(growTip().length,0);show('yardhelp');every(layout);assert(sees('Growing'));dismiss();ok1()}
 // ---- Saves. Old ones have none of this, damaged ones are refused, and a clock that went back is put right.
 {let g=full();ok1();delete g.grow;delete g.veg;delete g.picked;ok1();g.grow={3:{k:'veg',at:clock}};g.veg=3;g.picked={veg:2};ok1();
 for(let bad of [{grow:[]},{grow:{1:{k:'veg',at:1}}},{grow:{3:{k:'oak',at:1}}},{grow:{3:{k:'veg',at:-1}}},{grow:{3:{k:'veg',at:1,rich:1}}},{grow:{3:null}},{veg:99},{veg:-1},{picked:{oak:1}},{picked:{veg:.5}}]){let s=copy(state);Object.assign(s.yard,bad);assert(!valid(s),JSON.stringify(bad))}
 {let s=copy(state);s.yard.dug=s.yard.dug.filter(i=>i!==3);assert(!valid(s),'Only a dug plot can be planted')}
 g.grow[3].at=clock+50*DAY;openYard();assert.equal(g.grow[3].at,clock);ok1();console.log('Tips and saves passed')}
}
