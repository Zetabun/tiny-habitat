// The saved game: a new one, checking one, keeping it, and two open copies.
function blank(now){return {v:1,coins:100,xp:0,tanks:[],slots:1,current:0,known:[],notes:[],barrel:0,rain:now,day:dateKey(now),muted:false,guide:true,awards:[],temps:1,far:0,looks:[]}}
function newTank(now,size=64){return {scraps:0,bin:[],fertiliser:0,cells:Array.from({length:size},()=>({})),bag:Object.fromEntries(materials.map(k=>[k,0])),paid:0,ever:false,last:now,plan:null,pet:null,chores:[],history:[],step:0,refund:0}}
let state=blank(Date.now()),storageBad=false;
const tank=()=>state.tanks[state.current],cell=(t,i)=>t.cells[t.cells[i]?.ref??i];
// ---- Tank sizes. A large tank keeps the first 64 tiles where they always were and adds a ring of 56 around them,
// so nothing already placed, remembered or saved has to move. Tile positions run from column -2 to 9 and row -1 to 8.
const LARGE=120,ENLARGE=200,tileCol=[],tileRow=[],tileIds=new Map();
for(let i=0;i<64;i++){tileCol[i]=i%8;tileRow[i]=floor(i/8)}
for(let r=-1;r<9;r++)for(let c=-2;c<10;c++)if(c<0||c>7||r<0||r>7){tileCol.push(c);tileRow.push(r)}
for(let i=0;i<LARGE;i++)tileIds.set(tileCol[i]+','+tileRow[i],i);
const tileId=(c,r)=>tileIds.get(c+','+r)??-1,large=t=>t?.cells.length>64;
const nearby=n=>Array.from({length:n},(_,i)=>[[0,-1],[0,1],[-1,0],[1,0]].map(([a,b])=>tileId(tileCol[i]+a,tileRow[i]+b)).filter(j=>j>=0&&j<n));
const nearSmall=nearby(64),nearLarge=nearby(LARGE),neighbors=(i,t)=>(large(t)?nearLarge:nearSmall)[i]||[];
// Back to front, so plants in front always cover the ones behind.
const rowOrder=[...Array(LARGE).keys()].sort((a,b)=>tileRow[a]-tileRow[b]||tileCol[a]-tileCol[b]);
const tilesOf=t=>large(t)?rowOrder.map(i=>[i,t.cells[i]]):t.cells.entries();
const tileRef=(t,i)=>'ABCDEFGHIJKL'[tileCol[i]+(large(t)?2:0)]+(tileRow[i]+(large(t)?2:1));
// The floor of a tank in its own space, and how much of the backdrop above it can be seen.
const area=t=>large(t)?{l:X-120,top:Y-84,w:240,h:160,z:Math.ceil(depth()*1.5)+33}:{l:X-80,top:Y-68,w:160,h:128,z:depth()};
const goodPhoto=d=>typeof d==='string'&&d.length<=130000&&/^data:image\/png;base64,iVBORw0KGgo[A-Za-z0-9+\/=]+$/.test(d),photoId=id=>typeof id==='string'&&/^[\w-]{1,40}$/.test(id);
// These fields are optional on saves from older builds. Keep validation safe at startup.
function validExtras(s,num){
 const list=(a,f)=>Array.isArray(a)&&a.every(f),str=x=>typeof x==='string';
 const obj=x=>x&&typeof x==='object'&&!Array.isArray(x);
 const kin=(k,id)=>!!breeds[k]&&(id===k||breeds[k].includes(id));
 const record=b=>obj(b)&&str(b.id)&&obj(b.counts)&&Object.values(b.counts).every(num)&&list(b.paid,str);
 if(s.log!=null&&(!obj(s.log)||!Object.entries(s.log).every(([kind,e])=>
 kinds.includes(kind)&&obj(e)&&num(e.first)&&list(e.traits,str)&&list(e.stages,str)&&list(e.seen,num)&&
 list(e.awards,str)&&list(e.relics,r=>r&&str(r.name)&&str(r.gift))&&(!e.paid||list(e.paid,num))&&[e.duo,e.duoPaid].every(q=>q==null||list(q,i=>Number.isInteger(i)&&i>=0&&i<5)&&q.length<=5)&&(e.close==null||[0,1,2].includes(e.close))&&
 list(e.pics,p=>p&&num(p.when)&&str(p.name)&&Number.isInteger(p.act)&&(p.duo==null||Number.isInteger(p.duo)&&p.duo>=0&&p.duo<5)&&(p.id==null||photoId(p.id))&&(p.data==null?photoId(p.id):goodPhoto(p.data))&&(p.sort==null||kin(kind,p.sort)))&&(breeds[kind]?[kind,...breeds[kind]]:[kind]).every(id=>e.pics.filter(p=>(p.sort||kind)===id).length<=4)&&
 (e.sign==null||num(e.sign))&&(e.toy==null||Object.hasOwn(toys,e.toy))&&[e.toyPic,e.shoalPic].every(q=>q==null||q===true)&&(e.kin==null||obj(e.kin)&&Object.entries(e.kin).every(([id,q])=>kin(kind,id)&&obj(q)&&num(q.first)&&Number.isInteger(q.coat)&&q.coat>=0&&q.coat<6&&(q.bond==null||num(q.bond))&&(q.sign==null||num(q.sign))&&[q.name,q.trait].every(a=>a==null||str(a)))))))return false;
 if(s.sound!=null&&(!obj(s.sound)||['music','nature','fx'].some(k=>!Number.isInteger(s.sound[k])||s.sound[k]<0||s.sound[k]>3)))return false;
 if(s.backupAt!=null&&!num(s.backupAt)||s.backupAsked!=null&&!num(s.backupAsked))return false;
 if(s.decor&&(!list(s.decor.owned,str)||!list(s.decor.placed,str)))return false;
 if(s.read!=null&&!str(s.read))return false;
 if(s.menus!=null&&(!obj(s.menus)||!['open','fresh','news'].every(k=>list(s.menus[k],a=>str(a)&&Object.hasOwn(menuInfo,a)))||s.menus.at!=null&&!Number.isFinite(s.menus.at)||s.menus.day!=null&&!(str(s.menus.day)&&s.menus.day.length<20&&num(s.menus.count))||s.menus.guest!=null&&!(num(s.menus.guest.n)&&num(s.menus.guest.at))))return false;
 if(s.dayBook&&(!record(s.dayBook)||!num(s.dayBook.digs)||!num(s.dayBook.plays)))return false;
 if(s.weekBook&&!record(s.weekBook))return false;
 if(!validWeeks(s.weeks,num)||!validIntro(s,num)||!validCam(s,num)||!validWish(s,num)||!validNews(s)||!validTrips(s,num)||!validWatch(s)||!validCalls(s)||!validPals(s)||!validGood(s)||!validLookout(s)||!validRankUp(s)||!validXP(s,num)||!validSets(s,num)||s.nested!=null&&s.nested!==true||!validSnaps(s,num)||!validSurveys(s,num)||!validComfort(s)||!validFair(s,num)||!validYear(s,num)||!validDug(s)||!validLooks(s.looks))return false;
 if(s.ribbons&&!list(s.ribbons,r=>r&&kinds.includes(r.kind)&&str(r.who)&&['Settled in','Well fed','Growing up','First week','Best friend'].includes(r.id)))return false;
 return list(s.tanks,t=>t&&(!t.bin||list(t.bin,num))&&num(t.scraps??0)&&(t.scraps??0)<10000&&num(t.snacks??0)&&num(t.dew??0)&&num(t.pet?.bond??0)&&['low','glum','grim','home'].every(k=>num(t.pet?.[k]??0))&&num(t.pet?.seed??0)&&Number.isSafeInteger(t.pet?.seed??0)&&
 (t.pet?.nest==null||Number.isInteger(t.pet.nest)&&t.pet.nest>=0&&t.pet.nest<t.cells.length)&&
 (t.pet?.meals==null||list(t.pet.meals,i=>Number.isInteger(i)&&i>=0&&i<t.cells.length)&&t.pet.meals.length<=8)&&
 ['restHours','visits','lastMeal'].every(k=>num(t.pet?.[k]??0))&&
 list(t.cells,a=>a&&['trail','mossAge','caps','bud','litter','wild'].every(k=>num(a[k]??0))))
}
// Before 0.13.2 a drying tile could date a memory part way through a millisecond, and the save was then refused.
function mendTimes(v){
 if(v&&typeof v==='object')for(let k of keys(v)){let x=v[k];if(typeof x==='number'){if(x>1e11&&!Number.isInteger(x))v[k]=floor(x)}else mendTimes(x)}
 return v
}
// Repairs two things older versions could save. A critter may remember a favourite item that is no longer on its tile,
// and a refunded Sun room tank may have lost its place there.
function mended(s){
 mendTimes(s);
 if(Array.isArray(s?.tanks))for(let t of s.tanks)for(let p of [t?.pet,t?.gone?.pet])if(Array.isArray(p?.mind?.places)&&Array.isArray(t.cells))p.mind.places=p.mind.places.filter(a=>a&&t.cells[a.i]?.o===a.k);
 if(s?.sunny&&Array.isArray(s.tanks)){let plain=s.tanks.filter(t=>t&&!t.sun&&!(s.rack&&large(t))),free=s.sunny.n-s.tanks.filter(t=>t?.sun).length;for(let t of plain.reverse())if(plain.length>s.slots&&free>0&&!t.ever&&!large(t)){t.sun=true;free--;plain=plain.filter(a=>a!==t)}}
 return s
}
function valid(s){return validCore(s)&&validGone(s)&&validCritters(s)&&validHelpers(s)&&validReserve(s)&&validTales(s)&&validClimate(s)&&validLamps(s)&&validWater(s)&&validHomes(s)&&validPrizes(s)&&validFishCare(s)}
function validCore(s){
 const num=x=>Number.isFinite(x)&&x>=0;
 return s&&s.v===1&&(s.start==null||Object.hasOwn(firstStarts,s.start))&&(s.wet==null||Number.isSafeInteger(s.wet)&&s.wet>=0)&&validKeeper(s.keeper)&&validCards(s)&&validSorts(s)&&validTree(s)&&validMoon(s)&&validGarden(s)&&validExtras(s,num)&&validStreet(s)&&validSeason(s)&&validMind(s)&&validGardenBook(s)&&validWild(s)&&validInsects(s)&&validInterior(s)&&validYard(s)&&validPond(s)&&validCrows(s)&&validGardenLife(s)&&validBeds(s)&&num(s.coins)&&[1,2,3,4,5,6].includes(s.slots)&&Number.isInteger(s.current)&&s.current>=0&&s.current<s.slots+(s.rack?.n||0)+(s.sunny?.n||0)&&(s.sunny==null||[1,2,3].includes(s.sunny.n))&&(s.bigBarrel==null||s.bigBarrel===true)&&(s.pour==null||s.pour==='barrel'||s.pour==='jug')&&(s.noBarrel==null||s.noBarrel===true)&&(s.rack==null||Number.isInteger(s.rack.n)&&s.rack.n>0&&s.rack.n<7)&&num(s.rain)&&num(s.barrel)&&
 Array.isArray(s.known)&&s.known.every(k=>kinds.includes(k))&&Array.isArray(s.awards)&&Array.isArray(s.notes)&&Array.isArray(s.tanks)&&s.tanks.every(t=>t&&(t.sun==null||t.sun===true&&!large(t)))&&s.tanks.filter(t=>t.sun).length<=(s.sunny?.n||0)&&s.tanks.filter(t=>!t.sun&&!(s.rack&&large(t))).length<=s.slots&&(!s.rack||s.tanks.filter(large).length<=s.rack.n)&&s.tanks.every(t=>t&&num(t.last)&&num(t.paid)&&Array.isArray(t.history)&&t.history.every(item=>{let a=JSON.parse(item);return Array.isArray(a)&&a[0]?.length===t.cells.length&&a[0].every(x=>x&&typeof x==='object')&&materials.slice(0,13).every(k=>num(a[1][k]))&&num(a[2])&&num(a[3])})&&Array.isArray(t.chores)&&t.chores.every(a=>a&&t.cells[a.i]&&['Scoop','Trim','Rake','Mould','Algae','Refill','Weed','Trail','Wipe','Sift','Rinse','Prune'].includes(a.name))&&Array.isArray(t.cells)&&[64,LARGE].includes(t.cells.length)&&materials.slice(0,13).every(k=>num(t.bag[k]))&&t.cells.every(c=>c&&(!c.g||layable(c.g))&&(!c.o||materials.includes(c.o))&&(c.ref==null||t.cells[c.ref]?.o==='pond'||bigHomes.includes(t.cells[c.ref]?.o)))&&(!t.pet||(kinds.includes(t.pet.kind)&&typeof t.pet.name==='string'&&Array.isArray(t.pet.awards)&&num(t.pet.energy)&&num(t.pet.health)&&num(t.pet.born)&&num(t.pet.food)&&num(t.pet.fun)&&num(t.pet.drink)))&&(!t.plan||kinds.includes(t.plan.kind)))
}
// storageBad protects a save that cannot be read. saveFailed is the time writing started to fail, and is retried.
// loadSave is called once, from the end of input.js. The rules use values from every other file, so checking a save any
// earlier throws, and a good save is then refused.
let hadSave=false,saveFailed=0,savingShown=false;
function loadSave(){
 try{let data=localStorage.getItem(KEY);if(data){hadSave=true;try{let s=mended(JSON.parse(data));if(valid(s))state=s;else storageBad=true}catch{storageBad=true}}}catch{saveFailed=Date.now()}
}
let practice=null;
// ---- One copy of the game saves at a time. The newest one opened, or returned to, takes over. Any other stops
// saving and reads the save again before it carries on, so an old tab never writes over newer progress.
// WEB is false in tests and when the page is opened as a file, where there are no other copies to find.
const WEB=typeof location==='object'&&/^http/.test(location.protocol)&&typeof window.addEventListener==='function';
// Every claim has a new mark, so an older one is never written again. Safari can restart its storage while the game is
// open, which brings back an earlier state. Finding the mark this copy replaced means that, not another tab, and the game
// carries on from what it has in memory.
const TAB='tinyHabitat.tab';
let tabID='',tabWas='',elsewhere=false;
function claim(){if(WEB)try{tabWas=localStorage.getItem(TAB);tabID=Math.random().toString(36).slice(2);localStorage.setItem(TAB,tabID)}catch{}}
function mine(){
 if(!WEB)return true;
 try{
 let id=localStorage.getItem(TAB);if(!id||id===tabID)return true;
 if(!tabID||elsewhere||id!==tabWas)return false;
 localStorage.setItem(TAB,tabID);return true
 }catch{return true}
}
let tookAt=-1e9,tookText='';
function takeOver(){
 claim();elsewhere=false;
 try{
 tookAt=Date.now();tookText=localStorage.getItem(KEY);let s=mended(JSON.parse(tookText));
 if(valid(s)){practice=hiring=typing=null;tookSeen=s.seenAt||0;reset(s);return}
 }catch{}
 // A newer version may have written it. Opening the page again brings that version with it.
 location.reload()
}
// Safari can take a moment to pass a save from one tab to the next. If the other tab's last one gets here just after this one took over,
// the game carries on from that instead.
let tookSeen=0;
function lateSave(text){
 if(elsewhere||practice||!text||text===tookText||Date.now()-tookAt>4000)return;
 try{let s=mended(JSON.parse(text));if(!valid(s)||(s.seenAt||0)<=tookSeen)return;tookText=text;tookSeen=s.seenAt;reset(s);save();draw()}catch{}
}
function save(){
 if(practice||storageBad||elsewhere)return;
 if(!mine()){elsewhere=!document.hidden;return}
 try{if(!document.hidden)state.seenAt=now();localStorage.setItem(KEY,packed(state));saveFailed=0;savingShown=false}catch{saveFailed||=now()}
}
function savingView(){
 if(storageBad&&spareGame)return refusedView();
 let y=modalBox(236,storageBad?'Save not readable':'Game not saving');
 spr('book',X-66,y+24,2);
 txt(storageBad?'Progress is not kept':'Storage problem',X+14,y+20,'r');
 textBlock(storageBad?'Your saved game could not be read. It has been left untouched and new progress is not being saved. Download it, then import a backup or start a new game in Settings.':'New progress is not being saved. Storage for this site may be full or switched off. Download a backup now, and avoid closing the game until saving works again.',X,y+50,156,'b');
 btn(storageBad?'Download old save':'Download backup',X-82,y+130,164,27,()=>storageBad?saveRefused():exportSave(),'green');
 btn(storageBad?'Settings':'Try again',X-82,y+162,80,26,()=>{
 if(storageBad)return show('settings');
 save();if(!saveFailed){dismiss();notify('Saving again')}else notify('Still not saving')
 },'gold');
 btn('Keep playing',X+2,y+162,80,26,dismiss,'gold')
}
function restoreWorld(s){
 // Babies stayed with their parents for two days until 1.12.2.
 for(let t of s.tanks)if(t.young?.raise>FAMILY)t.young.raise=FAMILY;
 // Tanks enlarged before the rack existed get their spaces on it for free.
 {let n=s.tanks.filter(large).length;if(n&&(s.rack?.n||0)<n)s.rack={n}}
 for(let p of s.wild?.carrier||[])giveStats(p,p.held);
 // Homes from before temperature ranges stay right for everyone already living in them.
 if(!s.temps){
 for(let t of s.tanks){let c=stats(t);for(let p of [...residents(t),...residents(t.gone),t.egg])if(p&&tempOff(p.kind,c))p.used=c.deg}
 s.temps=1
 }
 // Areas opened sooner until 0.33.0. Anything open then stays open. 5 is the Deep wood.
 s.far??=[4,6,8,10,12].filter(q=>s.known.length>=q).length;
 // Anyone who owned a trap before critters could be caught has already had a first trip.
 if(s.wild&&s.wild.trips==null&&(s.wild.set||s.wild.traps.some(Boolean)))s.wild.trips=1;
 // A first trip always brings somebody home. So a new game with nobody yet has still to make one, even if it was closed on the way, with the trap in hand.
 if(s.menus&&s.wild?.trips&&!s.wild.set&&!s.known.length&&!s.wild.carrier?.length)delete s.wild.trips;
 if(!s.nested&&s.tanks.some(t=>t.brood))s.incubator??=newIncubator(s.tanks[0].last);
 // Critters released before the reserve existed already live there.
 if(!s.reserve){
 let gone=Object.entries(s.log||{}).map(([k,e])=>[k,e.relics.filter(a=>a.gift!=='Golden heart').length]).filter(a=>a[1]);
 if(gone.length){s.reserve=newReserve(s.tanks[0]?.last??s.rain);s.reserve.homes=Object.fromEntries(gone)}
 }
 // Releases from before the graphs existed are dated by their keepsakes, or by the day the reserve opened.
 if(s.reserve&&!s.reserve.past){
 let r=s.reserve;r.past={};
 for(let q of notices){
 let c=r.pop[q.id]||0;if(!c)continue;
 let list=(s.log?.[q.kind]?.relics||[]).filter(a=>a.gift!=='Golden heart'&&a.at>=r.at).map(a=>floor(a.at)).sort((a,b)=>a-b).slice(c<q.need?-c:-99);
 while(list.length<c)list.unshift(r.at);r.past[q.id]=list
 }
 }
 s.looks??=firstLooks(s);
 if(s.reserve)s.reserve.work??={};
 if(s.wild)s.moon??=newMoon(s);
 fillKin(s);growTree(s);fillYear(s);
 // Only a shop that has not started yet opens its menus step by step.
 if(!s.tanks.length&&!s.known.length&&!s.log){if(!s.menus){s.menus=newMenus();s.noBarrel=true}s.read??=VERSION}
 for(let t of s.tanks){
 // Dew was a separate bottle until 0.28.0.
 if(t.dew)t.bag.water+=t.dew;delete t.dew;
 for(let p of [...residents(t),...residents(t.gone)])giveStats(p,t.last);
 for(let p of [t.young,t.gone?.young])if(p)initLife(p);
 // Nurseries only ever hold an egg now, and an arrival already on its way keeps its promise.
 if(t.nursery&&!t.egg)t.nursery=false;
 if(t.plan&&!t.plan.back&&!t.plan.critter)t.plan.critter=rollCritter(t.plan.kind);
 // Pairs from 0.8.0 were never told how eggs work.
 if(t.mate)t.introduce??=true;
 // Pairs from before friendship was counted start Close if they have already tried for an egg.
 if(t.mate&&!t.pet.pals&&!t.mate.pals)setPals(t.pet,t.mate,t.restAt!=null?PALS[1]:0);
 if(t.mate){routine(t,t.mate);initLife(t.mate);t.mate.healthy??=t.mate.good||0}
 for(let a of [...(t.shoal||[]),...sideFolk(t)]){routine(t,a);initLife(a);a.healthy??=a.good||0}
 if(t.pet){entry(t.pet,s);t.tipDue??=t.last+HR/2}
 t.bag.lily??=0;newSupplies(t.bag);
 if(t.pet){routine(t,t.pet);initLife(t.pet)}
 if(t.pet)t.pet.healthy??=t.pet.good||0;
 for(let a of t.cells)if(a.o==='pond'&&a.w>0&&a.w<6&&t.ever&&a.wasFull)addJob(t,'Refill',t.cells.indexOf(a));
 compost(t,t.last)
 }
 return s
}
function initialiseBed(a){
 if(leafy(a))a.vigour??=90;
 a.yieldPct??=0
}
function validGarden(s){
 const num=x=>Number.isFinite(x)&&x>=0,optional=x=>x==null||num(x),index=i=>Number.isInteger(i)&&i>=0&&i<120,coat=i=>Number.isInteger(i)&&i>=0&&i<6;
 const messages=(a,limit)=>a==null||Array.isArray(a)&&a.length<=limit&&a.every(e=>e&&num(e.n)&&typeof e.s==='string'&&e.s.length<=160&&typeof e.icon==='string'&&['gem','leaf','book','food','drop','brush','heart'].includes(e.icon));
 if(!optional(s.seenAt)||!optional(s.misses))return false;
 if(s.finds!=null&&(!Array.isArray(s.finds)||new Set(s.finds).size!==s.finds.length||!s.finds.every(i=>index(i)&&i<8)))return false;
 if(s.log&&Object.values(s.log).some(e=>!e||e.coat!=null&&!coat(e.coat)||e.colours!=null&&(!Array.isArray(e.colours)||!e.colours.every(coat))))return false;
 let shown=new Set();
 return Array.isArray(s.tanks)&&s.tanks.every(t=>{
 if(!t||!optional(t.soiling)||t.soiling>100||!Array.isArray(t.cells)||t.cells.some(a=>!a||!['soaked','vigour','yieldPct'].every(k=>optional(a[k]))||(a.vigour??0)>100||(a.yieldPct??0)>100)||!validLiving(t))return false;
 if(t.totals&&(!Object.values(t.totals).every(num)||typeof t.totals!=='object'))return false;
 if(t.displays!=null&&(!Array.isArray(t.displays)||new Set(t.displays.map(d=>d?.i)).size!==t.displays.length||!t.displays.every(d=>{if(!d||!index(d.i)||!t.cells[d.i]||t.cells[d.i].o||t.cells[d.i]?.ref!=null||!s.finds?.includes(d.id)||shown.has(d.id))return false;shown.add(d.id);return true})))return false;
 let p=t.pet;return !p||(p.coat==null||coat(p.coat))&&messages(p.events,32)&&messages(p.knowledge,8)&&optional(p.readyAt)&&optional(p.studied)&&(p.studied??0)<=45000&&optional(p.grazed)
 })
}
