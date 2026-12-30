// Run with node phase810.cjs. Year in the wild: what goes in the album, its photos, older saves, the end of a month, and its pages.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const nil=()=>{},g={fillRect:nil,save:nil,restore:nil,drawImage:nil,beginPath:nil,clip:nil,rect:nil},el={getContext:()=>g,style:{},append:nil,replaceChildren:nil,getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),setPointerCapture:nil,setAttribute:nil};
vm.runInNewContext(src+'\n('+run+')()',{console,assert,Image:class{},window:{},innerWidth:320,innerHeight:568,requestAnimationFrame:nil,setTimeout:nil,clearTimeout:nil,document:{querySelector:()=>el,createElement:()=>el},localStorage:{getItem:()=>null,setItem:nil}});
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
 const builds={'Shore crab':t=>{put(t,'sand',40,41,42,43,44,45);put(t,'wrack',41);put(t,'sealettuce',46)},'Beadlet anemone':t=>{put(t,'rock',42,50,60);put(t,'mussels',43)},Shanny:t=>{put(t,'seashelf',42,50);put(t,'barnacles',43);put(t,'wrack',47)},Starfish:t=>{put(t,'sand',40,41,42,43);put(t,'mussels',41,50);put(t,'rock',46);put(t,'coralweed',44)},Lumpsucker:t=>{put(t,'rock',42,50,52);put(t,'kelp',43,46);put(t,'dulse',45)},Seahorse:t=>{put(t,'rope',42);put(t,'wrack',43,46);put(t,'dulse',50);put(t,'coralweed',45)}};
 const pool=k=>{clock=noon;let t=home(k,'Nemo');state.tanks=[t];state.current=0;t.salt=true;all(t,a=>{for(let q in a)delete a[q]});t.bag=newSupplies(t.bag);builds[k]?.(t);t.last=clock;Object.assign(t.pet,{food:90,drink:90,fun:90,health:95,look:[0,0,2,0],coat:0});return t};
 const drawn=f=>{let was=[];const os=spr;spr=(n,...a)=>{was.push(n);return os(n,...a)};try{f()}finally{spr=os}return was};
 const dry=kind=>{shop();for(let k of ['Snail','Newt'])discover(k);wildStock().trips=9;let t=pool('Minnow');t.pet=null;delete t.water;delete t.salt;for(let a of t.cells)for(let q in a)delete a[q];let p=makePet({...rollCritter(kind),grown:true,moonlit:false},clock-9*DAY);p.name='Sunny';t.pet=p;routine(t,p);initLife(p);innerLife(p);entry(p);return t};
 const rankAt=r=>ranks[r-1][1];
 const july='2026-07',page=()=>state.year.m[monthKey(clock)],types=()=>page().list.map(a=>a.t).join(),photo=(kind,when,o={})=>{let e=state.log[kind],q={data:'data:image/png;base64,iVBORw0KGgo'+btoa2(when),when,act:-1,name:'Moss',...o};e.pics.unshift(q);if(e.pics.length>4)e.pics.pop();yearPhoto(q,kind);return q},btoa2=n=>String(n).padStart(16,'A');
 // ---- What goes in. Each thing is written down once, in the month it happened.
 {let t=shop('Frog','Snail');state.known=['Frog'];delete state.year;state.xp=5000;discover('Snail');discover('Snail');assert.equal(types(),'met');assert.deepEqual(copy(page().n),{met:1});
 let p=makePet({...rollCritter('Frog'),breed:1,moonlit:false},clock);p.name='Fern';discoverKind(p,clock);assert.equal(types(),'met,sort');assert.equal(page().list[1].breed,1);assert.equal(momentWords(page().list[1])[0],breeds.Frog[0]);
 hatchCount({...p,born:clock});gain('set');gain('care');gain('visitor');assert.equal(types(),'met,sort,baby,set','Everyday things are left out');
 t.pet.born-=9*DAY;let who=t.pet.name;assert(retire(t,t.pet,clock));let free=page().list.find(a=>a.t==='free');assert.equal(free.name,who);assert.equal(momentWords(free)[0],who);ok();
 state.xp=rankAt(4)-1;gain('visitor');assert.equal(page().list.at(-1).t,'rank');assert.equal(page().list.at(-1).n,4);
 // Another month has a page of its own, by the player's own calendar.
 clock=new Date(2026,7,1,0,5).getTime();discover('Toad');assert.equal(monthKey(clock),'2026-08');assert.equal(types(),'met');assert.equal(keys(state.year.m).length,2);clock-=10*60000;discover('Newt');assert.equal(monthKey(clock),july);
 // A practice habitat writes nothing.
 let was=JSON.stringify(state.year);practice=copy(state);discover('Gecko');hatchCount(p);yearPhoto({when:clock,act:0,name:'x'},'Frog');practice=null;assert.equal(JSON.stringify(state.year),was);
 // A very full month still counts everything, and keeps its critters.
 shop('Frog');delete state.year;for(let i=0;i<30;i++)gain('set');for(let i=0;i<50;i++)hatchCount(state.tanks[0].pet);assert.equal(page().list.length,MOMENTS);assert.equal(page().n.baby,50);assert.equal(page().list.filter(a=>a.t==='baby').length,50);ok();
 // Every kind of moment has words that fit and a picture.
 page().list=[];for(let t of [...keys(critterMoments),...keys(thingMoments)])yearMark(state,clock,t,critterMoments[t]?{kind:'Field mouse',coat:0,name:'Bartholomew1'}:null,t==='rank'?{n:12}:{});monthShown=july;show('moments');every(()=>{for(momentPage=0;momentPage<4;momentPage++)layout()});for(let a of page().list)assert(tw(momentWords(a)[0])<=124||critterMoments[a.t],momentWords(a)[0]);ok();console.log('Moments passed')}
 // ---- Photos. The best is kept, even after the Book has let it go, until the player picks another.
 {shop('Frog');entry(state.tanks[0].pet);delete state.year;photoOff=false;let a=photo('Frog',clock+1),best=photo('Frog',clock+2,{act:2});assert.equal(page().photo.when,best.when);photo('Frog',clock+3,{act:1});assert.equal(page().photo.when,best.when);
 for(let i=4;i<9;i++)photo('Frog',clock+i);assert(!state.log.Frog.pics.includes(best));assert.equal(monthPhoto(july).when,best.when);assert(photoList().some(q=>q.when===best.when),'Storage must not tidy it away');assert(page().photo.id);assert.equal(page().n.pics,8);ok();
 state.intro.year=clock;openMonth(july);every(layout);tap('Photo');assert.equal(panel,'monthphoto');every(layout);tap('Next');let pick=bookPhotos(july)[photoPick].q;tap('Use this photo');assert.equal(panel,'confirm');assert.equal(page().photo.when,best.when);every(layout);tap('Cancel');assert.equal(panel,'monthphoto');tap('Use this photo');tap('Confirm');assert.equal(panel,'month');assert.equal(page().photo.when,pick.when);assert(page().own);
 photo('Frog',clock+20,{duo:1});assert.equal(page().photo.when,pick.when,'The choice stays');ok();
 // A backup carries it. Without its pixels it is left out, and the month falls back on the Book.
 let back=JSON.parse(backupText(state));assert(valid(back));assert.equal(back.year.m[july].photo.data,page().photo.data);assert.equal(back.year.m[july].photo.id,undefined);
 let gone=copy(state);delete gone.year.m[july].photo.data;assert(valid(gone));let text=JSON.parse(backupText(gone));assert.equal(text.year.m[july].photo,undefined);assert(valid(text));
 // The main save leaves out pixels that are stored elsewhere.
 photoIds.add(page().photo.id);assert.equal(JSON.parse(packed(state)).year.m[july].photo.data,undefined);photoIds.clear();
 // Where photos cannot be stored apart, the album does not write a second copy.
 photoOff=true;delete state.year;state.log.Frog.pics=[];let only=photo('Frog',clock+30);assert.equal(page().photo,undefined);assert.equal(monthPhoto(july).when,only.when);photoOff=false;console.log('Photos passed')}
 // ---- Older saves fill in what they have a date for, once.
 {shop('Frog','Snail');for(let t of state.tanks)entry(t.pet);let at=new Date(2026,4,3,12).getTime();state.log.Frog.first=at;state.friends=[{name:'Old Pip',kind:'Frog',coat:0,gender:'Male',trait:'Lazy',stats:[5,5,5,5,5],gen:0,at,days:4}];state.crows={got:{}};state.sets={done:{woodland:at},news:[]};
 state.log.Frog.pics=[{data:'data:image/png;base64,iVBORw0KGgoAAAA',when:at,act:0,name:'Old Pip'}];delete state.year;let old=copy(state);delete old.crows;assert(valid(old));state=restoreWorld(copy(old));
 let may=state.year.m['2026-05'];assert.equal(may.list.map(a=>a.t).sort().join(),'free,met,set');assert.equal(may.photo.when,at);assert.equal(may.n.pics,1);assert.equal(state.year.from,clock);let once=JSON.stringify(state.year);state=restoreWorld(copy(state));assert.equal(JSON.stringify(state.year),once);ok();
 assert.equal(monthDue(),'','Months from before the album are not marked');clock=noon;
 state=restoreWorld(blank(clock));assert.deepEqual(copy(state.year),{m:{}});ok();
 for(let bad of [[],{m:[]},{m:{july:{n:{},list:[]}}},{m:{'2026-13':{n:{},list:[]}}},{m:{[july]:{n:{met:-1},list:[]}}},{m:{[july]:{n:{},list:[{t:'odd',at:1}]}}},{m:{[july]:{n:{},list:[{t:'met',at:1,kind:'Dragon',coat:0}]}}},{m:{[july]:{n:{},list:[],photo:{when:1}}}},{m:{},told:'soon'}]){let s=copy(state);s.year=bad;assert(!valid(s),JSON.stringify(bad))}console.log('Older saves passed')}
 // ---- Introduced after a week, in the Book from then on.
 {shop('Frog');delete state.year;tab=0;show('book');assert(!has('Year in the wild'));discover('Hermit crab');assert(!yearReady());clock+=6*DAY;assert(!yearReady());clock+=DAY+1;assert(yearReady());for(let k of keys(intros))if(k!=='year')state.intro[k]=noon;assert.equal(introDue(),'year');quiet();lull=0;for(let i=0;i<9&&panel!=='yearnews';i++){quiet();lull=0;draw()}assert.equal(panel,'yearnews');every(layout);assert.equal(state.year.told,july);assert.equal(monthDue(),'');
 tap('Open the album');assert.equal(panel,'year');every(layout);tap('July 2026');assert.equal(panel,'month');every(layout);tap('Whole year');assert.equal(panel,'year');show('');tab=0;show('book');tap('Year in the wild');assert.equal(panel,'year');tap('Go back');assert.equal(panel,'book');
 for(let theme of [0,1]){state.weeks=theme?{theme:'hedgehogs',end:clock+DAY,stamps:{},wild:[],help:[],counts:{},paid:[],day:'',seen:0}:undefined;show('book');every(layout);assert(has('Year in the wild')&&has('Nature Week stamps')===!!theme)}
 // Months to come and months with nothing in them do not open.
 openYear();tap('December 2026');assert.equal(panel,'year');tap('January 2026');assert.equal(panel,'year');
 // Years are pages too, across new year.
 yearMark(state,new Date(2025,11,31,23).getTime(),'met',{kind:'Toad',coat:0});openYear();assert(has('Previous')&&!has('Next'));tap('Previous');assert(sees('2025'));tap('December 2025');assert(sees('December 2025'));assert(!has('Previous'));tap('Next');assert(sees('July 2026'));console.log('Pages passed')}
 // ---- The end of a month pays XP once, never coins, however its page is closed and however long the player was away.
 for(let close of ['Lovely!   +40 XP','See the page','×']){shop('Frog');delete state.year;for(let k of keys(intros))state.intro[k]=clock;settleXP();discover('Hermit crab');yearBook().told=july;assert.equal(monthDue(),'');clock=new Date(2026,9,5,12).getTime();for(let t of state.tanks)t.last=clock;assert.equal(monthDue(),july);
 for(let i=0;i<9&&panel!=='monthdone';i++){quiet();lull=0;draw()}assert.equal(panel,'monthdone');assert(sees('Goodbye, July!'));every(layout);let xp=state.xp,coins=state.coins;quiet();panel='monthdone';tap(close);assert.equal(state.xp-xp,xpFor.month[0],close);assert.equal(state.coins,coins);assert.equal(monthDue(),'');closeMonth();assert.equal(state.xp-xp,xpFor.month[0]);assert.equal(panel,close==='See the page'?'month':'');
 for(let i=0;i<5;i++){quiet();lull=0;draw();assert.notEqual(panel,'monthdone')}
 // A month with nothing in it goes by quietly.
 clock=new Date(2026,11,5,12).getTime();assert.equal(monthDue(),state.year.m['2026-10']?.list.length?'2026-10':'');ok()}
 console.log('The end of a month passed');console.log('Phase 81 passed');
}
