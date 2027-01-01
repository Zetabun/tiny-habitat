// Run with node phase280.cjs. The rain barrel bought in the first lesson, the end of dew, shops without a rug, and the redrawn people. Uses the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,src_:src,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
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
 const screens=[[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]],night=noon+11*HR;
 const crab='Hermit crab',near=(a,b,d=.01)=>Math.abs(a-b)<=d,day=(m,d,h=12,min=0)=>new Date(2026,m-1,d,h,min).getTime(),shoreOpen=()=>{state.known=kinds.slice(0,14);for(let a of areas)if(a.key)wildStock()[a.key]=true};
 const quiet=()=>{until=0;if(panel)dismiss();if(state.moon)state.moon.news=[];if(state.menus)state.menus.news=[];state.ribbons=[];zoom=null},every=f=>{for(let [w,h] of screens){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const evening=new Date(2026,11,26,18,30).getTime(),bar=()=>{draw();return hits.filter(h=>h.y===H-43)},shut=k=>menuShut(k),pop=()=>{for(let i=0;i<4&&(!i||!panel&&until>clock);i++){panel=tool='';until=0;zoom=null;state.ribbons=[];draw()}return panel==='menunews'?[...state.menus.news.slice(0,NEWS)]:[]};
 // A first home, finished as a new player leaves it: fed, tidied and about to look at the bays.
 function starter(kind='Woodlouse',at=noon){clock=at;state=blank(at);state.keeper={name:'Mabel',man:false};state.menus=newMenus();state.muted=true;panel=tool='';scene='home';absence=game=zoom=null;watching=false;T=5;until=0;spotID=trapID=lureID=carryID=0;mapPeek=null;
 startTrip();dismiss();state.wild.trips=1;state.wild.bait[0]=1;let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false},clock);p.held=clock;state.wild.carrier=[p];discover(kind);entry(p);firstHome();dismiss();let t=tank(),c=carriedOne();
 for(let n=0;n<40&&!eggFits(t,c.kind);n++){let k,[,go]=homeStep(t,stats(t),c,a=>()=>{k=a});go();if(!left(t,k))assert(buy(t,k));let i=[27,28,35,36,26,34,20,19,18,21,...t.cells.keys()].find(i=>!canPlace(t,k,i));assert(place(t,k,i,clock),k)}
 assert(settle(t,c));t.pet.name='Pip';dismiss();quiet();return t}
 const say=t=>{let k=T,a=[];for(let i=0;i<20;i++){T=i*10+1;a.push(guide(t,stats(t)))}T=k;return [...new Set(a)]},only=(t,s)=>{let a=say(t);assert.equal(a.length,1,a.join(' | '));assert(a[0].startsWith(s),a[0])};
 const home=(kind='Snail',known=6)=>{let t=starter('Snail');state.known=kinds.slice(0,known);if(kind!=='Snail')Object.assign(t.pet,{kind});t.step=8;t.pet.feeds=3;t.pet.food=t.pet.drink=t.pet.fun=90;t.chores=[];for(let q of t.cells)if(q.g==='soil'&&q.w>1)q.w=1;state.coins=2000;quiet();draw();dismiss();return t};
 const deg=t=>stats(t).deg;
 globalThis.prompt=()=>assert.fail('The device box must never open');
 const press=(key,o={})=>{let used=false;window.onkeydown({key,...o,preventDefault(){used=true}});return used},type=s=>{for(let k of s)press(k)},lay=(t,k,...at)=>{for(let i of at){t.bag[k]=9;assert(place(t,k,i,clock),k+i)}};
 // ---- Every pixel drawn, so two pictures can be compared.
 const picture=(w,h,f)=>{let px=new Map,old=ctx,clipBox=null,fill='',stack=[];ctx=new Proxy({},{get:(_,k)=>k==='fillRect'?(x,y,a,b)=>{for(let j=0;j<b;j++)for(let i=0;i<a;i++)px.set((x+i)+','+(y+j),fill)}:k==='fillStyle'?fill:k==='globalAlpha'?1:()=>{},set:(_,k,v)=>{if(k==='fillStyle')fill=v;return true}});try{f()}finally{ctx=old}return px};
 const differ=(a,b)=>[...new Set([...a.keys(),...b.keys()])].filter(k=>a.get(k)!==b.get(k)).map(k=>k.split(',').map(Number));
 const begin=()=>{clock=noon;reset(restoreWorld(blank(noon)));state.muted=true;T=5;state.keeper={name:'Mabel',man:false};quiet();draw()};
 const meet=kind=>{begin();startTrip();setTrap(0,0,0,clock,()=>0);state.wild.set.kind=kind;state.wild.set.critter={...rollCritter(kind),breed:0,moonlit:false};clock+=10000;checkTrap(clock);openForest();draw();tap('Open the trap');revealAt=T-9;draw();tap('Set up its home');return carriedOne()};
 // ---- The barrel comes before any building. Only a new game starts without one.
 for(let kind of starters){let p=meet(kind),coins=state.coins;assert.equal(panel,'barrel');assert.equal(state.noBarrel,true);assert.equal(capacity(),0);ok();every(layout);
 assert(sees('It fills by itself')&&sees('Pour it in the tank')&&sees('If you run out')&&sees('6 coins'));
 // Closing it changes nothing: the hint and the shop both lead back.
 dismiss();assert(guide(tank(),stats(tank())).includes('rain barrel'));every(()=>{quiet();layout()});guideStep(tank(),stats(tank()))[1]();assert.equal(panel,'barrel');dismiss();for(let k of ['soil','water','log']){openShop(k);assert.equal(panel,'barrel',k);dismiss()}
 openSupplies();assert(!has('Buy & place'));if(has('Buy supplies')){tap('Buy supplies');assert.equal(panel,'barrel')}
 tap('Buy barrel');assert.equal(state.coins,coins-25);assert(!('noBarrel' in state));assert.equal(state.barrel,3);assert.equal(capacity(),3);assert.equal(panel,'basics');assert(!has('Go back'));assert(toast.includes('3 free pours'));assert(!buyFirstBarrel());assert.equal(state.coins,coins-25,'Never paid twice');ok();
 dismiss();openShop('soil');assert.equal(panel,'shop');dismiss();
 // What is left still pays for the first home, with nothing sold.
 let need={Woodlouse:[['soil',16],['leaves',17],['twigs',18]],Snail:[['soil',16,17,18,19],['leaves',16],['water',16,17,18,19]],Cricket:[['soil',16,17],['grass',16,17],['twigs',18]]}[kind],t=tank();
 for(let [k,...at] of need)for(let i of at){if(!left(t,k))assert(buy(t,k),k);assert(place(t,k,i,clock),k+i)}assert(eggFits(t,kind),kind);assert(state.coins>20,kind+' leaves '+state.coins)}
 console.log('First lesson passed');
 // ---- It gathers from the moment it arrives, never before, and short pockets never block it.
 {meet('Snail');clock+=3*DAY;tick(clock);assert.equal(state.barrel,0);state.wet=weatherPart()-1;state.known=kinds.slice(0,9);rainFill(clock);assert.equal(state.barrel,0);state.known=['Snail'];state.coins=4;show('barrel');tap('Buy barrel');assert.equal(state.coins,0);assert.equal(state.barrel,3);state.barrel=0;clock+=4*HR+1;tick(clock);assert.equal(state.barrel,1);ok();
 begin();state.slots=2;state.coins=900;assert(!buyBarrel(),'The bigger one needs the first');buyFirstBarrel();assert(buyBarrel());ok();
 begin();visitCounter();quiet();every(layout);assert(has('Get barrel'));tap('Get barrel');assert.equal(panel,'barrel');tap('Buy barrel');assert.equal(panel,'');assert(has('Water 3/3'))}
 // Practice has the same lesson and the coins for it. The real shop is not touched.
 {begin();buyFirstBarrel();let was=copy(state);beginPractice();assert(state.noBarrel);startTank();openShop('soil');assert.equal(panel,'barrel');tap('Buy barrel');assert.equal(state.coins,80);endPractice();quiet();assert(!state.noBarrel);assert.equal(state.coins,was.coins)}
 // Older games keep the barrel they had, whether they had started or not.
 {let t=home('Snail');delete state.menus;state=restoreWorld(copy(state));assert(!state.noBarrel);assert.equal(capacity(),3);let q=blank(noon);q.menus=newMenus();q=restoreWorld(q);assert(!q.noBarrel);
 for(let bad of [1,false,'x']){let s=copy(state);s.noBarrel=bad;assert(!valid(s),String(bad))}}
 console.log('Barrel saves passed');
 // ---- Dew is gone, and every pour already saved is kept.
 {let t=home('Snail'),a=resident('Snail');let s=copy(state);s.tanks[0].dew=5;s.tanks[0].bag.water=2;assert(valid(s));s=restoreWorld(s);assert.equal(s.tanks[0].bag.water,7);assert(!('dew' in s.tanks[0]));state=s;ok();
 show('explore');every(layout);assert(!has('Catch dew'));for(let k of ['Forage','Hand feed','Play','Photo'])assert(has(k),k);assert(!has('Bug hunt'));assert.equal(new Set(hits.filter(h=>['Forage','Hand feed','Play','Photo'].includes(h.label)).map(h=>h.y)).size,2);
 show('supplyWater');every(layout);assert(!has('Catch dew'));tap('Rain barrel');assert.equal(panel,'barrel');tap('Back');assert.equal(panel,'supplyWater');
 // An undo saved by an older version gives its dew back as water.
 let q=begin()||tank();startTank();buyFirstBarrel();q=tank();state.coins=100;buy(q,'soil');q.history=[JSON.stringify([q.cells,{...q.bag,soil:0},0,3,4])];undo(q);assert.equal(q.bag.water,4);assert.equal(state.barrel,3);buy(q,'soil');place(q,'soil',9,clock);undo(q);undo(q);assert.equal(q.bag.water,4,'Only once');ok()}
 console.log('No more dew passed');
 // ---- A new shop has no rug. It is sold in Furnish, and older shops keep theirs.
 {let t=home('Snail');delete state.interior;let d=interiorData();assert(!d.rooms[0].items.some(a=>pieceLayer(a)===0),'No rugs at all');assert(!d.owned.moss);assert.equal(d.rooms[0].items.length,5);ok();for(let k in starterPieces)assert(d.rooms[0].items.some(a=>a.k===k),k);
 state.coins=100;openFloor();quiet();buyPiece('moss');assert.equal(state.coins,74);assert.equal(d.owned.moss,1);arranging=null;ok()}
 console.log('No starter rug passed');
 // ---- People. Every part exists, is made of known colours, and stands level.
 {let codes='123456789',parts=looks.flatMap(q=>[q.id+'Head',q.id+'Body']).concat(['arm0','arm1','arm2','legsStand','legsA','legsB','legsPass','legsSit']);assert.equal(looks.length,locals.length+4);
 for(let id of parts.concat(['keeper','keeperMan','bigMabel','bigKeeperMan','bigMabelBody','bigKeeperManBody','keeperArm','keeperManArm','keeperWave0','keeperWave1'])){let r=sprites[id];assert(r?.length>5,id);assert.equal(new Set(r.map(q=>q.length)).size,1,id+' has ragged rows');for(let q of r)for(let c of q)assert(c==='.'||P[c]||parts.includes(id)&&codes.includes(c)||/Arm$/.test(id)&&P[sleeveInk[c]]&&P[farSleeve[c]],id+' '+c)}
 for(let k of [...codes])for(let q of looks)assert(/^#/.test(q.swap[k])||P[q.swap[k]],q.id+k);
 // Facing left is a mirror of facing right, for a still figure looking straight ahead.
 for(let i of [0,1,2,3,4,5,6,7]){state.keeper={name:'Jo',man:i===7};let id=min(i,6);for(T=1;sin(T*.7+id*2)>.55||blinking(id)||sin(T*1.8+id)>.3;T+=.05);
 let feet=k=>max(...[...k.keys()].map(q=>+q.split(',')[1]));
 for(let [s,sit] of [[0,false],[1,false],[-1,false],[.1,false],[0,true]]){let a=picture(99,99,()=>customerArt(id,50,80,s,1,sit)),b=picture(99,99,()=>customerArt(id,50,80,s,-1,sit));let pts=[...a.keys()].map(q=>q.split(',').map(Number)),xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]);
 assert(min(...xs)>=31&&max(...xs)<=69,looks[i].id+' width '+min(...xs)+' '+max(...xs));assert(min(...ys)>=80-(sit?55:61),looks[i].id+' height '+min(...ys));assert(feet(a)<=82&&feet(a)>=80);
 // No holes: each row of the body is one solid run between the arms.
 let mid=ys.filter((_,n)=>xs[n]===50);for(let y=min(...mid);y<80-(sit?9:14);y++)assert(a.has('50,'+y),looks[i].id+' has a gap at '+y);
 assert(abs(pts.length-b.size)<=30,'Mirrored '+looks[i].id)}}}
 // ---- A blink only ever touches the eyes. It used to paint out the fringe above them.
 for(let man of [false,true]){let box=(man?[19,32]:[20,32]).map(u=>[50-28+u,(man?33:31)]),frame=(t,wave=false)=>{T=t;return picture(99,99,()=>keeperBust(50,10,man,wave))},base=null,nods=new Set,blinks=0;
 for(let t=0;t<30;t+=.02){let nod=sin(t*1.7)>.2?1:0,breath=sin(t*1.7-.6)>.2?1:0,key=nod+','+breath;(base??={});if(!base[key]){if(t%4.6<.5||sin(t*.55)>.7)continue;base[key]=frame(t);continue}nods.add(key);
 let moved=differ(base[key],frame(t));if(t%4.6<.16&&moved.length>15)blinks++;for(let [x,y] of moved)assert(box.some(([u,v])=>x>=u&&x<u+5&&y>=10+nod+v&&y<10+nod+v+7),(man?'Alfie ':'Mabel ')+x+','+y+' changed at '+t.toFixed(2))}
 assert(nods.size>=3);assert(blinks>5,'They do blink')
 // The neck, collar and body leave no gap under the chin, at every point of a breath.
 for(let t=0;t<8;t+=.1){let a=frame(t);for(let y=12;y<70;y++)for(let x of [46,50,54])if(y>18)assert(a.has(x+','+(y+10-10)),(man?'Alfie':'Mabel')+' gap at '+x+','+y)}}
 console.log('Characters passed');
 // ---- Waving: on arriving, on being picked, after helping someone, and then it stops.
 {let t=home('Snail');state.keeper={name:'Mabel',man:false};quiet();scene='home';T=100;waveAt=-99;visitCounter();assert(waving());quiet();draw();T+=2;assert(!waving());draw();visitCounter();assert(!waving(),'Only when you arrive');cheered=true;show('goals');draw();assert(!waving());dismiss();quiet();draw();assert(waving()&&!cheered);T+=9;openKeeper();assert(waving());T+=9;tap('Male shopkeeper');assert(waving());dismiss();
 for(let n=0;n<40;n++){T+=.21;quiet();draw()}
 // Everyone fits in every place they are drawn, day and night, on every screen.
 for(let man of [false,true]){state.keeper={name:'Jo',man};every(()=>{for(let id=0;id<6;id++){shopData().turn=id;quiet();scene='room';layout();show('regulars');layout();dismiss()}show('settings');layout();openKeeper();layout();nameKeeper();layout();endTyping(false);dismiss()})}}
 console.log('Phase 28 people and first barrel: passed');
}
