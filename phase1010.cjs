// Phase 101: the Old Wood, its stag beetle and hazel dormouse, the grub, the curled sleep, the new pieces and two sets. Then the slow worm and the leopard slug.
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
 const swipe=(path,hold)=>{draw();canvas.onpointerdown(ev(...path[0]));for(let i=1;i<path.length;i++)for(let q=1;q<=6;q++)canvas.onpointermove(ev(...path[i].map((v,j)=>path[i-1][j]+(v-path[i-1][j])*q/6)));if(!hold)lift(path.at(-1));draw()},lift=p=>canvas.onpointerup(ev(...p));
 const strokes=[[-20,2],[20,4],[-20,4],[20,2],[-20,3],[20,4],[-20,2],[20,4]],ok1=()=>assert(valid(copy(state)),'state is valid');
 let paid=[];{const og=gain;gain=(...a)=>{let v=og(...a);if(v)paid.push(a[0]);return v}}
 const garden=(n=0,o={})=>{shop('Snail');yard();state.yard.plots.forEach((p,i)=>{p.n=typeof n==='function'?n(i):n;p.at=clock});Object.assign(state.yard,{look:yardDay(),told:{find:true,pots:true,far:true,free:true},done:1},o);openYard();state.yard.find=null;panel='';until=0;plotFound=null;yardPops=[];paid=[];return state.yard};

 // A shop where everybody has moved in and wishes are open. what() empties the first tank and puts things on given tiles.
 const W1=(kind='Hedgehog',trait='Lazy',more=[])=>{shop(kind,...more);if(profileOf(kind).nocturnal)clock+=9*HR;for(let [k] of Object.entries(intros))state.intro[k]=clock-9*HR;delete state.wishes;wishGlad=null;wishSat=0;for(let t of state.tanks){t.last=clock;for(let p of residents(t)){p.trait=trait;p.born=clock-9*DAY;p.food=p.drink=p.fun=90;p.health=100;p.next=clock+9*DAY;initLife(p)}}return state.tanks[0]};
 const lay=(t,o)=>{for(let [i,k] of Object.entries(o)){t.cells[i]={...t.cells[i],o:k}}},wish=(t,k,p=t.pet)=>{delete p.wish;wishFor(t,p,k,clock);return p},at=(c,r)=>tileId(c,r),go=(sec=1)=>{for(let i=0;i<sec;i++){clock+=1000;T+=1;tick(clock)}};
 announceWeek=announceSeason=()=>{};
 {const oh=helpRows;helpRows=(y,rows)=>{for(let [,,s] of rows)assert(wrap(s,130).length<3,'Too long: '+s);return oh(y,rows)}}

 // ---- The area: when it opens, its spots and its place on the second side of the map.
 {const world=(n,fish)=>{shop('Snail');state.known=kinds.filter(k=>!mythic(k)&&(fish||!isFish(k))&&!['Stag beetle','Hazel dormouse','Slow worm','Leopard slug'].includes(k)).slice(0,n);for(let a of areas)if(a.key)delete wildStock()[a.key];spotID=0;mapSide=0;mapPeek=null};
 assert.equal(sites.length,24);assert.deepEqual(copy(sites.slice(21).map(a=>a[0])),['Ancient oak','Hazel copse','Bluebell dell']);for(let s=0;s<24;s++){assert.equal(farSide(s),s>14);assert.equal(wetSpot(s),s>14&&s<21)}
 for(let n of [12,15,16,18]){world(n);assert.equal(areaOpen(7),n>=16,n);for(let s of [21,22,23])assert.equal(spotShut(s),n<16)}
 world(16);wildStock().oldwood=true;state.known=state.known.slice(0,9);assert(areaOpen(7),'Once open it stays open');state=restoreWorld(copy(state));assert(areaOpen(7));ok();
 world(14);show('wild');tap('River and lake');every(layout);tap('Locked Ancient oak');assert(sees('Old Wood')&&sees('Find 16 species')&&sees('14/16'));every(layout);quiet();
 world(16,true);wildStock().river=wildStock().lake=true;state.wild.wetland=state.wild.orchard=state.wild.heather=state.wild.shore=state.wild.coast=true;for(let a of areas)if(a.key&&a.key!=='oldwood')state.wild[a.key]=true;assert.equal(newArea(),7);show('wild');assert(sees('The Old Wood is open!'));tap('River and lake');assert.equal(mapSide,1);for(let s of [21,22,23]){tap(sites[s][0]);assert.equal(spotID,s);every(layout)}tap('Back to the land');assert.equal(spotID,0);quiet();
 for(let s of [21,22,23])for(let p of ['forest','outfit','odds']){spotID=s;show(p);every(layout);assert(!/undefined|NaN/.test(look()))}quiet();console.log('The area passed')}
 // ---- Who lives there. Both can be caught, never by a fish trap, and every stag beetle that is caught is grown.
 {shop('Snail');state.known=kinds.slice();let w=wildStock();w.oldwood=true;w.traps=[true,true,true,true];let seed=5,dice=Math.random;Math.random=()=>(seed=seed*16807%2147483647)/2147483647;
 let got={};for(let s of [21,22,23])for(let i=0;i<160;i++){w.set=null;w.carrier=[];w.bait=[9,9,9];assert(setTrap(s,i%3,i%3,clock));let c=w.set.critter;clock=w.set.due;checkTrap(clock);if(w.set.kind){(got[s]??=new Set).add(w.set.kind);if(w.set.kind==='Stag beetle')assert(w.set.critter.grown)}collectTrap()}
 Math.random=dice;w.set=null;w.bait=[9,9,9];assert(!setTrap(21,FISHTRAP,0,clock));for(let [s,k] of [[21,'Stag beetle'],[22,'Hazel dormouse'],[22,'Slow worm'],[21,'Leopard slug'],[23,'Stag beetle'],[23,'Hazel dormouse'],[23,'Slow worm'],[23,'Leopard slug']])assert(got[s].has(k),s+' '+k);for(let s of [21,22,23])for(let k of got[s])assert(!isFish(k)&&sites[s][3].includes(kinds.indexOf(k)),k);ok();console.log('Catching passed')}
 // ---- A home built from the hints alone suits each one, and its needs page fits.
 for(let [k,a] of [['Stag beetle',{rotlog:[1,2]}],['Hazel dormouse',{hazel:[1,2],honeysuckle:[3],branch:[4],twigs:[5]}],['Slow worm',{tinsheet:[1],compostheap:[2]}],['Leopard slug',{shelffungi:[1],rotlog:[2],moss:[3,4]}]]){
  shop();let t=newTank(clock),p=makePet({...rollCritter(k),grown:true},clock);t.pet=null;state.tanks=[t];state.known=kinds.slice();for(let i=0;i<6;i++)t.cells[i]={g:'soil',at:clock};assert(eggNeeds(k,stats(t)).some(r=>!needMet(r)),k);let first=eggNeeds(k,stats(t)).find(r=>!needMet(r));assert(needInfo[first[0]]);
  for(let o in a)put(t,o,...a[o]);assert(eggNeeds(k,stats(t)).every(needMet),k+JSON.stringify(eggNeeds(k,stats(t))));assert(species[k][4](stats(t)),k);assert(tw(barName(k)+' is ready!')<130,k);assert(redList[k][1]===k&&/^Great Britain, 20\d\d$/.test(redList[k][2]))}
 assert.equal(redList['Stag beetle'][0],'LC');assert.equal(redList['Hazel dormouse'][0],'VU');assert.equal(redList['Slow worm'][0],'LC');assert.equal(redList['Leopard slug'][0],'LC');console.log('Homes passed');
 // ---- A young stag beetle is a grub, a grown one is not, and a dormouse curls up to sleep.
 {let p={...makePet({...rollCritter('Stag beetle'),grown:false},clock),coat:0,moonlit:false,awards:[]};delete p.held;const at=(h)=>names(()=>{p.born=clock-h*HR;petSprite(p,X,Y,1,false,{},false)});p.grown=false;
 assert(at(.2).some(n=>n.startsWith('Stag beetle grub')));assert(at(5).some(n=>n.startsWith('Stag beetle grub')));assert(!at(30).some(n=>n.includes('grub')),'A juvenile is a beetle');p.grown=true;assert(!at(.2).some(n=>n.includes('grub')));
 p.grown=false;p.born=clock;assert(names(()=>petSprite(p,X,Y,1,false,{},true)).some(n=>n==='Stag beetle grub eyes shut'));p.moonlit=true;petSprite(p,X,Y,2,true,{},false);
 let d={...makePet({...rollCritter('Hazel dormouse'),grown:true},clock),coat:0,moonlit:false};assert(names(()=>petSprite(d,X,Y,1,false,{},true)).some(n=>n.startsWith('Hazel dormouse curled')));assert(!names(()=>petSprite(d,X,Y,1,false,{},false)).some(n=>n.includes('curled')));
 for(let k of ['Slow worm','Leopard slug'])for(let moonlit of [false,true]){let q={...makePet({...rollCritter(k),grown:true},clock),moonlit};assert(names(()=>petSprite(q,X,Y,1,false,{},true)).some(n=>n.startsWith(k+' curled')),k);assert(!names(()=>petSprite(q,X,Y,1,false,{},false)).some(n=>n.includes('curled')))}
 {let p=W1('Slow worm').pet,seen=names(()=>{for(let v of [.1,.2,.3,.42,.5,.65,.9])habitArt['Slow worm'](p,X,Y,1,1,v)});assert(seen.some(n=>n.startsWith('Slow worm eyes shut'))&&seen.includes('heart'));assert(!seen.some(n=>n.includes('curled')),'It blinks, it does not go to sleep')}
 console.log('Grubs and sleep passed')}
 // ---- Both things each one does can be drawn anywhere, by a grub too, and both work out of their home.
 for(let k of ['Stag beetle','Hazel dormouse','Slow worm','Leopard slug']){let t=W1(k);lay(t,{9:'rotlog',10:'honeysuckle',11:'hazel',12:'tinsheet',13:'compostheap',14:'shelffungi'});let m=motion(t);for(let a of [0,1])for(let s of [.5,1,2])for(let flip of [false,true])for(T=0;T<4;T+=.31)assert.equal(specialArt(t,{...m,action:a,flip},X,Y,s),true,k);every(()=>{layout();for(let p of ['pet','care','mind','detail','fit','likes'])try{detail=k;show(p);layout()}finally{quiet()}})}
 {let t=W1('Stag beetle');t.pet.grown=false;t.pet.awards=[];t.pet.born=clock-HR/2;assert(isGrub(t.pet));assert.equal(specialArt(t,{...motion(t),action:0},X,Y,1),true);assert(burrowers['Stag beetle']);console.log('Habits passed')}
 // ---- The four pieces wait for the area, then sell. The two sets pay once, as the other land sets do.
 {shop('Snail');state.known=kinds.slice(0,8);for(let k of ['rotlog','hazel','honeysuckle','bluebell','tinsheet','compostheap','shelffungi']){assert(!arrived(k),k);assert(!aisleItems(0).concat(aisleItems(1),aisleItems(2),aisleItems(3)).includes(k),k)}assert.equal(setWhy('copse'),'Opens with the Old Wood');assert.equal(setWhy('woodland'),'');
 wildStock().oldwood=true;for(let k of ['rotlog','hazel','honeysuckle','bluebell','tinsheet','compostheap','shelffungi']){assert(arrived(k),k);assert(aisleItems(0).concat(aisleItems(1),aisleItems(2),aisleItems(3)).includes(k),k);openShop(k);every(layout)}assert.equal(setWhy('copse'),'');quiet();
 assert.equal(setIds.length,24);assert.equal([0,1,2].map(g=>setIds.filter(k=>setGroup(k)===g).length).join(),'12,8,4');state.intro.sets=1;for(let g of [0,1,2,3]){openSets(g);every(layout);let n=hits.filter(h=>Object.values(tankSets).some(a=>a[0]===h.label)).length;assert.equal(n,[10,8,4,2][g])}quiet();
 let t=state.tanks[0],coins=state.coins;for(let i=0;i<20;i++)t.cells[i]={g:'soil',at:clock};put(t,'hazel',1);put(t,'honeysuckle',2);put(t,'bluebell',3);checkSets();assert.equal(state.coins,coins+20);assert.equal(setOf(t),'copse');show('setwon');every(layout);checkSets();assert.equal(state.coins,coins+20);ok();console.log('Pieces and sets passed')}
 // ---- A critter that lives in many places still has all of them on its page.
 {shop('Snail');state.known=['Snail'];state.log={};for(let k of kinds.filter(k=>k!=='Snail')){detail=k;show('detail');look();let h=hits.find(h=>h.label==='Back to book'),n=wrap(mythic(k)?'':spotsFor(kinds.indexOf(k)).map(s=>sites[s][0]).join(', ')+(isFish(k)?'. Use your rod.':''),160).length,y=h.y-194-max(0,n-2)*11;assert(y+170+n*11<=h.y+1,k);every(layout)}quiet()}
 // ---- In the Moonlit album no critter is hidden under a button.
 {shop('Snail');state.known=kinds.slice();for(let wet of ['Perch','Hazel dormouse']){openAlbum('',wet);every(layout);draw();let list=hits.filter(h=>/^Moonlit (?!tab)|^(Land|Water) critters|^What Moonlit/.test(h.label));assert.equal(list.length,kinds.filter(k=>albumSide(k)===albumSide(wet)).length+2);for(let a of list)for(let b of list)assert(a===b||a.x+a.w<=b.x||b.x+b.w<=a.x||a.y+a.h<=b.y||b.y+b.h<=a.y,a.label+' '+b.label)}quiet()}
 // ---- The egg basket has a place for each land critter, clear of everything else on the page.
 {shop('Snail');state.known=kinds.slice();wildStock().eggs={'Stag beetle':2,'Hazel dormouse':12};show('basket');every(layout);draw();let list=hits.filter(h=>h.label.endsWith(' eggs')),y=list[0].y;assert.equal(list.length,kinds.filter(k=>!isFish(k)&&!farHome(k)).length);for(let a of list)assert(a.y+a.h<=y+51,a.label);tap('Hazel dormouse eggs');assert(sees('Hazel dormouse egg'));every(layout);quiet()}
 // ---- The credits still fit, and the help book says how to turn the map.
 for(creditPage=0;creditPage<credits.length;creditPage++){let u=33;for(let a of credits[creditPage][1])u+=11*wrap(a,150).length+6;assert(u<=216,credits[creditPage][0]+' '+u)}creditPage=0;
 console.log('Phase 101 the Old Wood: passed');
}
