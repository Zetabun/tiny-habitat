// Run with node phase20.cjs. Larger tanks, the camera, large ponds, the axolotl and the longer lists, using the script shipped in index.html.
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
 function resident(kind,o={}){let t=fresh(),p=caughtOne(kind,{name:'Fern',...o});state.wild.carrier=[];t.pet=p;if(isFish(kind)){t.water=1;if(isSea(kind))t.salt=true}t.step=8;delete p.held;p.feeds=1;p.born=clock-6*DAY;routine(t,p);initLife(p);state.ribbons=[];return t}
 const sizes=[[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]],night=noon+11*HR;
 const crab='Hermit crab',day=(m,d,h=12,min=0)=>new Date(2026,m-1,d,h,min).getTime(),shoreOpen=()=>{state.known=kinds.slice(0,14);for(let a of areas)if(a.key)wildStock()[a.key]=true};
 const axo='Axolotl',lake=[18,20],near=(a,b,d=.01)=>Math.abs(a-b)<=d;
 function quiet(){until=0;if(panel)dismiss();state.moon&&(state.moon.news=[]);state.ribbons=[];greeting=reaction=finger=null}
 function grow(t){state.coins=max(state.coins,900);state.rack={n:6};assert(enlarge(t));return t}
 function filled(t,...at){for(let i of at)build(t,'pond',i);for(let i of at)build(t,'water',i,i,i,i,i,i)}
 // ---- Every tile has one place. The first 64 are exactly where they always were.
 {let t=fresh(),seen=new Set(),at=t.cells.map((_,i)=>[...tilePoint(i)]);for(let i=0;i<64;i++){assert.deepEqual(at[i],[X-70+i%8*20,Y-60+floor(i/8)*16]);assert.equal(tileAt(...at[i]),i)}
 assert.equal(tileAt(X-90,Y),-1,'Nothing outside a small tank');grow(t);assert.equal(t.cells.length,120);
 for(let i=0;i<120;i++){let p=tilePoint(i);seen.add(p+'');assert.equal(tileAt(...p),i);let q=area(t);assert(p[0]-10>=q.l&&p[0]+10<=q.l+q.w&&p[1]-8>=q.top&&p[1]+8<=q.top+q.h);
 for(let j of neighbors(i,t))assert(neighbors(j,t).includes(i)&&Math.hypot(tilePoint(j)[0]-p[0],tilePoint(j)[1]-p[1])<=20)}
 assert.equal(seen.size,120);assert.equal(new Set(t.cells.map((_,i)=>tileRef(t,i))).size,120);assert.equal(tileRef(t,tileId(-2,-1)),'A1');assert.equal(tileRef(t,tileId(9,8)),'L10');
 let edges=t.cells.reduce((n,_,i)=>n+neighbors(i,t).length,0);assert.equal(edges,2*(11*10+12*9));ok()}
 console.log('Tile positions, names and neighbours passed');
 // ---- Enlarging: once, paid for, and nothing inside moves.
 {let t=resident('Frog');build(t,'soil',0,7,8,27,28,56,63);build(t,'grass',7,27);build(t,'pond',36);build(t,'water',36,36,36);build(t,'log',63);let before=copy(t.cells),c0=stats(t),p=t.pet;state.coins=199;state.rack={n:1};
 show('stats');tap('Tank size');assert(sees('12 by 10')&&has('Need 1 more'));tap('Need 1 more');assert(!large(t));for(let [w,h] of sizes){innerWidth=w;innerHeight=h;resize();layout()}innerWidth=390;innerHeight=844;resize();
 state.coins=205;tap('Enlarge');assert(large(t)&&state.coins===5&&panel==='');assert.deepEqual(copy(t.cells.slice(0,64)),before);let c1=stats(t);assert.equal(c1.big,1);delete c0.big;delete c1.big;assert.deepEqual(copy(c1),copy(c0));assert.equal(t.pet,p);ok();
 state.coins=900;assert(!enlarge(t));assert.equal(state.coins,900,'Never charged twice');show('enlarge');assert(sees('is a large tank')&&!has('Enlarge'));dismiss();
 state=restoreWorld(copy(state));t=tank();assert(large(t));assert.deepEqual(copy(t.cells.slice(0,64)),before);
 // Undo, packing and moving all work on the new tiles.
 let i=tileId(-2,-1),j=tileId(9,8);build(t,'soil',i,j);build(t,'log',j);assert(!moveError(t,j,i));moveItem(t,j,i);assert.equal(t.cells[i].o,'log');pack(t,i);assert(!t.cells[i].o);ok();
 // A pond crosses the old edge, but never the glass.
 assert(canPlace(t,'pond',tileId(9,2))&&canPlace(t,'pond',tileId(2,8)));let e=tileId(7,3);build(t,'pond',e);let foot=footprint('pond',e);assert(foot.every(q=>q>=0));assert.equal(foot.filter(q=>q>=64).length,2);for(let q of foot.slice(1))assert.equal(t.cells[q].ref,e);state=restoreWorld(copy(state));t=tank();pack(t,e);assert(foot.every(q=>t.cells[q].ref==null));ok();
 for(let bad of [t=>t.cells.pop(),t=>t.cells.push({}),t=>t.cells.length=100,t=>t.pet.nest=120]){let s=copy(state);bad(s.tanks[0]);assert(!valid(s),bad+'')}
 // Undo works on the new tiles, but nothing from before the change of size, so it can never shrink a tank.
 t=fresh();build(t,'soil',3);grow(t);build(t,'soil',i);undo(t);assert(!t.cells[i].g);for(let n=0;n<9;n++)undo(t);assert(large(t)&&t.cells[3].g==='soil');ok()}
 console.log('Enlarging, building and saves passed');
 // ---- Refunding a build keeps the size. A critter that moves to a small tank forgets the far tiles.
 {let t=fresh();grow(t);build(t,'soil',70,71);openShop('soil');if(has('Refund build')){tap('Refund build');draw();let yes=hits.find(h=>['Yes','Confirm','Refund','OK'].includes(h.label));if(yes){yes.fn();draw()}assert(large(tank()),'Refund keeps the size')}ok()}
 {let t=resident('Woodlouse');grow(t);for(let i of [70,71,72,73])build(t,'soil',i);build(t,'leaves',70,71);t.pet.nest=71;t.pet.mind.places=[{i:71,k:'leaves',score:4,at:clock}];ok();let p=t.pet;assert(pickUp(t,p,clock));assert(!isTile(p.nest));state.slots=2;let u=newTank(clock);state.tanks.push(u);state.current=1;build(u,'soil',1,2);build(u,'leaves',1,2);assert(settle(u,p,clock));assert(p.nest==null||p.nest<64);clock+=HR;tick();ok();for(T=0;T<60;T+=1.3)draw()}
 console.log('Refunds and moving house passed');
 // ---- The camera shows the whole floor, and a tap reaches the tile under the finger at any zoom.
 for(let [w,h] of sizes){innerWidth=w;innerHeight=h;resize();let t=resident('Frog');build(t,'soil',27,28);build(t,'pond',36);grow(t);quiet();T=5;
 assert.equal((draw(),grain),3);for(let q of ['build','far','near']){tool=q==='build'?'soil':'';closeUp=q==='near';if(q==='build')t.bag.soil=9;T+=3;draw();T+=.5;draw();let z=lens.s;assert(near(z,q==='near'?1:2/3),q+' '+z);
 for(let i of [0,63,tileId(-2,-1),tileId(9,8),tileId(9,-1),tileId(-2,8)]){let [x,y]=onScreen(tilePoint(i));assert.equal(tileAt(...inTank([x,y])),i);if(q!=='near')assert(x>X-80&&x<X+80&&y>Y-68&&y<Y+60,w+' '+q+' tile '+i+' in view')}
 for(let b of hits)assert(b.x>=-.01&&b.y>=-.01&&b.x+b.w<=W+.01&&b.y+b.h<=H+.01,[w,h,q,b.label])
 if(q==='build'){let b=hits.find(h=>h.label==='Place soil'&&h.drag==='tile'),i=tileId(9,8),[x,y]=onScreen(tilePoint(i));assert(b&&x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h);tool='inspect';draw();b=hits.find(h=>h.label==='Choose tile');let was=examine,got;examine=(q,j)=>{got=j};b.fn(x,y);examine=was;assert.equal(got,i,'The corner tile takes the tap');tool=''}
 if(q==='near'){let m=motion(t),[x,y]=onScreen([m.x,m.y]);assert(abs(x-X)<=71&&y>Y-68&&y<Y+60,'The critter stays in the frame');assert(has('See the whole tank'));tap('See the whole tank');assert(!closeUp)}}
 tool='';scene='bays';until=0;draw();assert.equal(grain,3,'Shelf critters need the finer canvas');scene='home';state.tanks.push(newTank(clock));state.current=1;state.slots=2;draw();assert.equal(grain,2);assert.equal(lens,null);state.tanks.pop();state.current=0}
 innerWidth=390;innerHeight=844;resize();
 console.log('Camera, taps and zoom passed');
 // ---- Two full ponds that touch make a large pond, and only in a large tank.
 {let t=fresh();state.coins=900;filled(t,...lake);assert.equal(stats(t).lake,0,'Not in a small tank');assert.equal(stats(t).warm,2);grow(t);assert.equal(stats(t).lake,1);assert.equal(stats(t).warm,1);assert(inLake(t,18)&&inLake(t,20));t.cells[20].w=5;assert.equal(stats(t).lake,0,'Both must be full');assert.equal(touching(t,false).length,1);t.cells[20].w=6;moveItem(t,20,22);assert.equal(stats(t).lake,0,'A gap keeps them apart');moveItem(t,22,34);assert.equal(stats(t).lake,1,'One above the other works too');draw();ok()}
 // ---- The axolotl: a rare catch, a home it can only have in a large tank, and a life in the water.
 {for(let s=0;s<sites.length;s++)assert.equal(sites[s][3].includes(kinds.indexOf(axo)),s===5);let best=0;for(let j=0;j<3;j++)for(let b=0;b<3;b++){let {pool,weights,rate,sum}=chances(5,j,b,noon),i=pool.indexOf(kinds.indexOf(axo)),q=rate*weights[i]/sum;best=max(best,q);assert(q>1&&q<27,'odds '+q)}assert(best>20);
 for(let at of [noon,night]){let t=fresh();clock=at;t.last=at;filled(t,...lake);let p=caughtOne(axo,{name:'Coral'});assert(!eggFits(t,axo));assert(!settle(t,p,clock));grow(t);assert(eggFits(t,axo));build(t,'rock',40);assert(!eggFits(t,axo),'A rock is too warm');pack(t,40);assert(settle(t,p,clock));p.feeds=1;p.born=clock-6*DAY;routine(t,p);initLife(p);quiet();ok();
 assert.equal(sleepAt(p,at),at===noon,'Awake at night');
 let wet=(x,y)=>[18,19,20,21,26,27,28,29].includes(tileAt(x,y,t)),acts=new Set;
 for(let mate of [false,true]){if(mate){let b=makePet({...rollCritter(axo),breed:0,grown:true},clock);b.name='Reef';b.feeds=1;b.born=clock-6*DAY;routine(t,b);initLife(b);p.gender='Male';b.gender='Female';t.mate=b;ok()}
 for(T=1;T<200;T+=.37){let m=motion(t);assert(wet(m.x,m.y),'Dry land at '+[m.x-X,m.y-Y,T]);acts.add(m.action);if(mate){let b=motion(partnerView(t));assert(wet(b.x,b.y),'Partner on land')}if(floor(T*3)%9===0)draw()}}
 if(at===night){assert(acts.has(0)&&acts.has(1));for(let i=1;i<200;i++){followFinger(t,...onScreen([X+100,Y+60]));T+=.05;let m=motion(t);assert(wet(m.x,m.y),'It does not leave the water for a finger')}}
 delete t.mate;for(let h=0;h<30;h++){clock+=HR;for(let i of lake)Object.assign(t.cells[i],{w:6,dry:clock+DAY});t.chores=[];advance(t,clock)}assert(t.pet===p&&p.food>30&&p.drink>60,'It feeds and drinks in its pond');ok();
 for(let k of ['pet','fit','likes','stats'])for(let [w,h] of sizes){innerWidth=w;innerHeight=h;resize();show(k);layout()}innerWidth=390;innerHeight=844;resize();dismiss();
 t.pet.feeds=0;startGame('sport');draw();assert(sees('wriggle'));leaveGame();
 // Without its pond it still has somewhere to be, and says what is wrong.
 pack(t,20);pack(t,18);for(T=1;T<30;T+=1)draw();assert(!eggFits(t,axo));assert(bayFit(t).rows[0].tip.includes('ponds side by side'))}
 assert.equal(redList[axo][0],'CR');discover(axo);state.ribbons=[];openRed(axo,'status');layout();assert(sees('Critically endangered'));dismiss()}
 console.log('Large ponds and the axolotl passed');
 // ---- Everything drawn in a large tank, day and night, at every size.
 {let t=resident('Snail');grow(t);t.cells.forEach((a,i)=>{if(i%3)build(t,i%5?'soil':'sand',i)});state.coins=9999;filled(t,18);for(let k of materials.filter(k=>!['soil','sand','water','pond',...waterOnly].includes(k)&&!decorPieces[k])){t.bag[k]=(t.bag[k]||0)+1;let free=()=>t.cells.findLastIndex((a,i)=>!a.o&&!canPlace(t,k,i)),i=free();if(i<0){draw();for(let a of t.cells)if(a.ref!=null&&t.cells[a.ref].o!=='pond')delete a.ref;for(let a of t.cells)if(a.o&&a.o!=='pond')delete a.o;i=free()}assert(i>=0,k);assert(place(t,k,i,clock),k)}t.soiling=60;
 for(let [w,h] of sizes){innerWidth=w;innerHeight=h;resize();for(let at of [noon,night]){clock=at;t.last=at;closeUp=!closeUp;quiet();layout();T+=2;layout();watchMode(true);draw();watchMode(false);quiet();for(let v of ['bays','shop','room']){scene=v;zoom=null;draw()}scene='home';for(let g of ['photo','search','feed']){t.snacks=9;startGame(g);draw();if(game)leaveGame()}quiet()}}ok()}
 console.log('A full large tank in every scene passed');
 // ---- The lists have room for every species, and for the three still to come.
 {fresh();state.known=kinds.slice();wildStock().eggs={Frog:12};let rows=l=>hits.filter(h=>h.label.endsWith(l)&&keys(redList).some(k=>h.label.includes(k)));
 for(let [p,l,below] of [['status',' status','Page 1/10'],['basket',' eggs','Critter carrier']]){show(p);draw();let a=rows(l);if(p==='status'){assert.equal(a.length,10);for(let i=1;i<10;i++){tap('Page '+i+'/10');assert.equal(rows(l).length,i<9?10:6);layout()}tap('Page 10/10');a=rows(l)}else assert.equal(a.length,kinds.filter(k=>!isFish(k)&&!farHome(k)).length);let end=hits.find(h=>h.label===below).y;for(let b of a){assert(b.y+b.h<=end-1,p);for(let c of a)assert(b===c||b.x+b.w<=c.x||c.x+c.w<=b.x||b.y+b.h<=c.y||c.y+c.h<=b.y,p+' overlap')}}
 dismiss();for(let k of kinds)assert(sprites[k][0].length<=22,k);openAlbum();draw();assert(has('Water critters'));let cells=hits.filter(h=>h.label.startsWith('Moonlit ')&&h.label!=='Moonlit tab'||h.label==='What Moonlit means');assert.equal(cells.length,kinds.filter(k=>!isFish(k)&&!farHome(k)).length+1);for(let b of cells)for(let c of cells)assert(b===c||b.x+b.w<=c.x||c.x+c.w<=b.x||b.y+b.h<=c.y||c.y+c.h<=b.y,'album overlap')}
 console.log('Lists for seventeen species passed');
}
