// Run with node phase510.cjs. Large hiding places and backdrops for water tanks, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,Image:class{},requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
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
 function caughtOne(kind,o={}){let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);discoverKind(p,clock);entry(p);return p}
 const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
 const ok=()=>assert(valid(copy(state)),'state is valid');
 function resident(kind,o={}){let t=fresh(),p=caughtOne(kind,{name:'Fern',...o});state.wild.carrier=[];t.pet=p;if(isFish(kind)){t.water=1;if(isSea(kind))t.salt=true}t.step=8;delete p.held;p.feeds=1;p.born=clock-6*DAY;routine(t,p);initLife(p);state.ribbons=[];return t}
 const every=f=>{for(let [w,h] of [[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]]){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const log=kind=>(state.log??={})[kind]??={first:clock-60*DAY,traits:[],seen:[],stages:[],pics:[],relics:[],awards:[]};
 // Lets grown critters go on the given days before noon, through the reserve's own rules for keepsakes.
 function gone(kind,...days){let r=state.reserve??=newReserve(noon-60*DAY);for(let d of days){log(baseOf(kind)).relics.push({name:'Fern',at:clock-d*DAY,gift:'Lily pad',...(breedOf(kind)&&{breed:breedOf(kind)})});r.homes[kind]=(r.homes[kind]||0)+1}}
 const near=(a,b,e=.01)=>assert(Math.abs(a-b)<e,a+' is not '+b);

 const home={Stickleback:t=>{build(t,'sand',40,41,42);build(t,'pondweed',40,45);build(t,'crowfoot',50)},Minnow:t=>{build(t,'gravel',40,41,42,43,44,45);build(t,'crowfoot',40);build(t,'pondweed',46)},Bullhead:t=>{build(t,'gravel',40,41,42,43,44,45);build(t,'riverstones',40,50)},Perch:t=>{build(t,'gravel',40,41,42,43);build(t,'driftwood',43);build(t,'pondweed',41,46);build(t,'crowfoot',50)},'Crucian carp':t=>{build(t,'sand',40,41,42,43,44);build(t,'pondweed',41,46,52);build(t,'duckweed',3)},'Arctic char':t=>{build(t,'gravel',40,41,42,43,44,45);build(t,'cobbles',42,50);build(t,'crowfoot',46);t.cool={lv:3}},Eel:t=>{build(t,'sand',40,41,42,43,44);build(t,'riverstones',42,50);build(t,'driftwood',46)}},fish=keys(home).slice(3);
 function couple(kind,o={}){let t=resident(kind,{gender:'Male',...o}),q=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o,gender:'Female'},clock);t.pet.gender='Male';t.pet.name='Fern';q.name='Reed';q.feeds=1;q.born=clock-6*DAY;t.mate=q;routine(t,q);initLife(q);entry(q);tick(clock);return t}
 const laid=(t)=>{t.brood={ms:0,at:clock,child:{...childOf(t.pet,t.mate),kin:kinFor(t.pet,t.mate,clock)}};state.incubator??=newIncubator(clock);return t.brood};
 const world=n=>{fresh();state.known=kinds.slice(0,n);state.awards=['Settled in'];state.wild=null;let w=wildStock(),o=openAreas();for(let i=1;i<o;i++)w[areas[i].key]=true;w.trips=9;state.coins=900;delete state.menus;mapSide=0;spotID=0;dismiss();return state};
 const deep=()=>{let t=fresh();t.water=1;t.step=8;state.coins=5000;state.known=kinds.slice();state.guide=false;return t};
 const put=(t,k,i)=>{if(!left(t,k)){if(locked(k))t.bag[k]=(t.bag[k]||0)+1;else assert(buy(t,k),k)}return place(t,k,i,clock)};
 const refs=t=>t.cells.flatMap((a,i)=>a.ref!=null?[i+'>'+a.ref]:[]);
 // ---- The pictures: whole, wide enough, and open where the fish looks out.
 for(let k of bigHomes){let h=hideouts[k],a=sprites[k+' big'],f=sprites[k+' front'];assert(h&&a&&f&&sprites[k],k);assert(a.every(r=>r.length===a[0].length));assert(a[0].length<=h.w*20+2&&a[0].length>=h.w*20-4,k+' fills its tiles');assert.equal(a.at(-1).includes('k'),true);
 let u=floor(a[0].length/2)+h.dx,v=a.length+h.dy;for(let [x,y] of [[0,0],[3,0],[-3,0],[0,-2],[0,2]])assert.equal(a[v+y][u+x],'n',k+' is open at '+x+', '+y);assert.equal(f[v][u],'.');assert(!f.join('').includes('n'));assert(waterOnly.includes(k)&&aquatic.includes(k)&&dens.includes(k)&&furnishings[k][2].cover>=3);assert(sprites[k][0].length<=22&&sprites[k].length<=19)}
 console.log('Pictures passed');
 // ---- Placing, moving and packing. All the tiles are taken, and all of them are given back.
 for(let k of bigHomes){let w=hideouts[k].w,t=deep();if(seaOnly.includes(k))t.salt=true;assert.equal(put(t,k,20),false,'Not in open water');assert.equal(put(t,k,48-w+1),false,'Not off the edge');assert.equal(refs(t).length,0);assert(put(t,k,42),k);assert.equal(refs(t).length,w-1);
 for(let i=42;i<42+w;i++){assert.equal(cell(t,i).o,k);assert.equal(put(t,'rock',i),false,'taken');assert(canPlace(t,'pondweed',i));examine(t,i);assert.equal(focusTile,42)}
 dismiss();for(let i=43-w;i<42+w;i++)assert(canPlace(t,k,i),k+' does not overlap at '+i);assert.equal(put(t,'rock',42+w),true);
 assert.equal(stats(t).cover,furnishings[k][2].cover+1);assert.equal(moveItem(t,42,20),false);assert.equal(moveItem(t,42,42+w),false,'the rock is in the way');assert(moveItem(t,42,49),k);assert.equal(refs(t).length,w-1);assert.equal(cell(t,50).o,k);assert(!t.cells[43].ref&&!t.cells[42].o);assert(moveItem(t,49,50),'one step along, over its own tiles');assert.deepEqual(refs(t),Array.from({length:w-1},(_,n)=>51+n+'>50'));
 t.cells[51].g='sand';ok();pack(t,51);assert.equal(refs(t).length,0);assert.equal(t.bag[k],1);assert.equal(t.cells[51].g,'sand');
 t.ever=true;assert(put(t,k,42));assert(fillTank(t),'drained');assert.equal(t.bag[k],1);assert.equal(refs(t).length,0);assert.equal(canPlace(t,k,42),seaOnly.includes(k)?'Needs a seawater tank':'Needs a water tank');assert(!forSale('bigLog',newTank(clock)))}
 {let t=deep();assert(put(t,'rock',45));assert.equal(moveItem(t,45,12),false,'A stone stays on the bed');assert(put(t,'duckweed',3));assert.equal(moveItem(t,3,45),false);assert(moveItem(t,3,5));let c=state.coins;assert(put(t,'grotto',50));undo(t);undo(t);assert.equal(refs(t).length,0);assert(!t.cells[50].o)}
 // Taps on the tall part reach it, and a finger that places one never leaves the bed.
 {let t=deep();state.current=0;put(t,'temple',58);let [x,y]=hideFoot(58,'temple');tool='';assert.equal(tileAt(x,y-30,t),58);assert.equal(tileAt(x-4,y-3,t),58);assert.equal(tileAt(x+40,y-34,t)>=0&&!t.cells[tileAt(x+40,y-34,t)].o,true);for(let k of ['grotto','bigLog']){tool=k;for(let c=0;c<8;c++)for(let r=0;r<8;r++){let i=tileAt(X-70+c*20,Y-60+r*16,t);assert(footprint(k,i).every(j=>t.cells[j]&&bedTile(j)))}}tool='move';relocating={k:'grotto',i:58};assert.equal(tileAt(X+70,Y-50,t),45);tool='';relocating=null;every(layout)}
 console.log('Placing passed');
 // ---- Fish go in, stay at the opening, and come out again. Everybody can, awake or asleep.
 for(let id of [...fishKinds.filter(k=>!['Beadlet anemone','Starfish','Seahorse'].includes(k)),'Greek stickleback','Lez bullhead'])for(let k of bigHomes){if((isSea(id)?freshOnly:seaOnly).includes(k))continue;let b=baseOf(id),t=resident(b,{breed:breedOf(id),look:[0,0,2,0],grown:true}),p=t.pet;clock=new Date(2027,3,14,profileOf(b).nocturnal?22:12).getTime();t.last=clock;p.born=clock-9*DAY;p.food=p.drink=p.fun=p.health=90;p.seed=11;put(t,k,42);let [hx,hy]=hideSpot(42,k,p),far=max(0,sprites[id][0].length*petScale(p)/2-8),was=0,went=0,out=0;
 for(T=20;T<260;T+=.25){let m=motion(t);assert(m.hid&&m.x>=area(t).l&&m.x<=area(t).l+area(t).w);if(m.inside!=null){assert.equal(m.inside,42);assert(m.hid.includes(42)&&m.action<0);assert(abs(m.x-hx)<=5+far&&abs(m.y-hy)<=5,[id,k,m.x-hx,m.y-hy].join());if(!was){went++;assert.equal(doing(t,p),'Hiding in the '+hideouts[k].say)}was=1}else{if(was)out++;was=0}}
 assert(went>1&&out>1,id+' '+k+' '+went);clock=new Date(2027,3,14,profileOf(b).nocturnal?12:23).getTime();t.last=clock;p.nest=42;let m=motion(t);assert(m.sleep&&m.inside===42&&abs(m.y-hy)<=5,id+' sleeps in the '+k);draw()}
 // It is drawn in between the back and the front, and a tap on the glass brings it out.
 {let t=resident('Perch',{grown:true}),p=t.pet;state.current=0;clock=new Date(2027,3,14,12).getTime();t.last=clock;p.born=clock-9*DAY;p.food=p.drink=p.fun=p.health=90;put(t,'grotto',42);for(T=20;motion(t).inside==null;T+=.2);let log=[],was=[spr,petSprite];spr=(k,...a)=>{log.push(k);return was[0](k,...a)};petSprite=(...a)=>{log.push('fish');return was[1](...a)};draw();[spr,petSprite]=was;let a=log.indexOf('grotto big'),b=log.indexOf('fish',a),c=log.indexOf('grotto front');assert(a>=0&&b>a&&c>b,[a,b,c].join());
 tapGlass(t,X-60,Y-40);T+=.5;assert(!motion(t).hid.length);T+=9;
 let q=copy(p);q.gender=p.gender==='Male'?'Female':'Male';q.seed=5;q.name='Ivy';t.mate=q;for(let i=0;i<300;i++){T+=.3;draw()}}
 console.log('Hiding passed');
 // ---- Backdrops: bought once, for every water tank, and nothing changes but the looks.
 {let t=deep(),names=sceneFor({}),before=JSON.stringify(stats(t));assert.equal(names.length,8);show('watercare');tap('Backdrops');assert.equal(panel,'scenes');every(layout);assert(sees('Only for looks.'));
 for(let k of names.slice(1)){let q=scenes[k],c=state.coins;assert.equal(new Set(q.ink).size,6);tap(q.name);every(layout);assert(sees(q.about.split(' ')[0]));state.coins=q.cost-1;tap('Buy backdrop');assert(!ownScene(k)&&!t.scene===!t.scene&&t.scene!==k);state.coins=c;tap('Buy backdrop');assert(ownScene(k)&&t.scene===k);assert.equal(state.coins,c-q.cost);tap('Use backdrop');assert.equal(state.coins,c-q.cost);ok();for(let h of [3,12]){clock=new Date(2027,3,14,h).getTime();T+=3;let on=panel;panel='';every(layout);panel=on}}
 assert.equal(JSON.stringify(stats(t)),before);tap('Clear river');let c=state.coins;tap('Use backdrop');assert.equal(t.scene,undefined);assert.equal(state.coins,c);dismiss();openShop('fishsign');every(layout);tap('Backdrops');assert.equal(panel,'scenes','A water tank has its own backdrops');dismiss();
 changeView?.('bays');every(layout);scene='home';t.scene='nope';assert(!valid(state));t.scene='deep';state.scenes=['deep','deep'];assert(!valid(state));state.scenes=['deep'];assert(valid(state));delete state.scenes;delete t.scene;assert(valid(state));
 // The still part never uses the clock, and works at any size.
 for(let k of names){let logs=[];for(let at of [3,777]){T=at;let list=[],was=rect;rect=(...a)=>list.push(a.join());for(let [w,h] of [[160,96],[76,28],[33,13]])scenes[k].far(10,10,w,10+h);rect=was;logs.push(list.join('|'))}assert.equal(logs[0],logs[1],k)}
 delete t.water;openScenes();assert.notEqual(panel,'scenes')}
 // A critter that is away still remembers its tank. Packing or moving its favourite item keeps a game that opens again.
 {let t=resident('Woodlouse',{grown:true}),p=t.pet;p.name='Fern';build(t,'rock',44);build(t,'log',46);for(let i=0;i<4;i++)placeMemory(t,p,44,clock,'a rest');placeMemory(t,p,46,clock,'a rest');assert.equal(attached(p).i,44);
 leaveBay(t,clock);assert(t.gone&&!t.pet);ok();assert(moveItem(t,46,49));ok();assert(p.mind.places.some(a=>a.i===49));pack(t,44);ok();assert(!p.mind.places.some(a=>a.i===44)&&p.mind.missing.k==='rock');
 // A game that was already in that state opens too.
 let s=copy(state);s.tanks[0].gone.pet.mind.places.push({i:44,k:'rock',score:4,at:clock});assert(!valid(copy(s)));assert(valid(mended(copy(s))));assert.deepEqual(mended(copy(state)),copy(state));comeHome(t,clock);ok()}
 // Refunding a build in the Sun room keeps the tank there, with its backdrop. A game that lost it opens again.
 {let t=fresh();state.sunny={n:1};state.slots=1;t.ever=true;state.coins=500;assert(newSunTank());let q=tank();assert(q.sun);q.scene='deep';state.scenes=['deep'];ok();build(q,'soil',26);openShop('soil');tap('Refund build');tap('Confirm');assert(tank().sun&&tank().scene==='deep');ok();
 let s=copy(state);delete s.tanks[1].sun;assert(!valid(copy(s)));let m=mended(copy(s));assert(m.tanks[1].sun&&!m.tanks[0].sun);assert(valid(m))}
 console.log('Phase 51 passed');
}
