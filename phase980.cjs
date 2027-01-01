// Phase 98: the Critter Cam. What it films, how a recap plays, and that it never changes the game itself.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const nil=()=>{},g={fillRect:nil,save:nil,restore:nil,drawImage:nil,beginPath:nil,clip:nil,rect:nil},el={getContext:()=>g,style:{},append:nil,replaceChildren:nil,getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),setPointerCapture:nil,setAttribute:nil,toDataURL:()=>'data:image/png;base64,'+Buffer.from([137,80,78,71]).toString('base64'),click(){saved.push({name:el.download,file:made.at(-1)})}};
const later=[];let saved=[],made=[],paints=0,phone={};
// Every frame that is read back is a little different, as a moving tank would be.
g.getImageData=(x,y,w,h)=>{let data=new Uint8ClampedArray(w*h*4).fill(255);paints++;for(let i=0;i<400;i++){let k=(i*37+paints*w*9)%(w*h)*4;data[k]=i%9*20;data[k+1]=paints*5;data[k+2]=40}return {data}};
vm.runInNewContext(src+'\n('+run+')()',{console,assert,later,made,indexedDB:undefined,saved,phone,Uint8Array,Uint16Array,Uint32Array,atob,navigator:phone,Image:class{},File:class{constructor(a,name,o){this.bytes=a[0];this.name=name;this.type=o.type}},URL:{createObjectURL:f=>(made.push(f),'blob:x'),revokeObjectURL:nil},window:{},innerWidth:320,innerHeight:568,requestAnimationFrame:nil,setTimeout:nil,clearTimeout:nil,document:{querySelector:()=>el,createElement:()=>el},localStorage:{getItem:()=>null,setItem:nil}});
(async()=>{for(const f of later)await f()})().catch(e=>{console.error(e);process.exitCode=1});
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
 const ok1=()=>assert(valid(copy(state)),'state is valid');
 let paid=[];{const og=gain;gain=(...a)=>{let v=og(...a);if(v)paid.push(a[0]);return v}}
 let rolls=0;const luck=n=>{let r=n;Math.random=()=>{rolls++;return (r=(r*16807)%2147483647)/2147483647}},chance=Math.random;
 // A shop with a camera, left alone for some hours. The pair can have an egg.
 const owned=(...list)=>{shop(...list);state.tanks.forEach(t=>{t.last=clock;t.tipDue=clock+DAY});state.seenAt=clock;state.cam={at:clock-DAY};camRolls=camPlay=absence=null;paid=[];return state.tanks[0]};
 const leave=h=>{clock+=h*HR;resumeWorld()};
 const partner=(t,name='Moss')=>{let p=makePet({...rollCritter(t.pet.kind),grown:true,seed:22,moonlit:false},clock-9*DAY);p.name=name;p.feeds=4;p.food=p.drink=p.fun=90;p.gender=t.pet.gender==='Male'?'Female':'Male';delete p.breed;if(t.pet.breed)p.breed=t.pet.breed;p.look=t.pet.look;initLife(p);t.mate=p;return p};
 const bits=j=>camRolls[j].bits.map(q=>q.s),at=k=>camPlay.parts.find(p=>p.q&&k.test(p.q.s)),put0=sec=>{camPlay.on=false;camPlay.sec=sec;panel='recap'};
 // ---- When it films: only once bought, and only after half an hour.
 {let t=owned('Snail','Frog');delete state.cam;leave(9);assert.equal(camRolls,null);assert.equal(camTape,null);assert(!has('Watch recap'));
 owned('Snail','Frog');leave(.4);assert.equal(camRolls,null);leave(.6);assert.equal(camRolls.length,2);assert(camRolls[0].frames.length>=2);assert.equal(state.cam.roll,clock);assert.equal(camTape,null);ok1();
 // A short trip out of the game keeps the last films.
 let was=camRolls;absence=null;panel='';leave(.3);assert.equal(camRolls,was);console.log('When it films passed')}
 // ---- Filming changes nothing: the same absence with the same luck ends the same, with or without it.
 {let ends=[];for(let cam of [false,true])for(let h of [9,70]){luck(77);owned('Snail','Frog','Hedgehog');partner(state.tanks[0]);if(!cam)delete state.cam;luck(5);rolls=0;leave(h);let s=copy(state);delete s.cam;ends.push([JSON.stringify(s),rolls,paid.join()])}
 assert.deepEqual(ends[0],ends[2]);assert.deepEqual(ends[1],ends[3]);Math.random=chance;console.log('Filming changes nothing passed')}
 // ---- What it catches. Big ones come from what really changed in the tank.
 {let t=owned('Snail');partner(t);let from=clock;clock+=10*HR;startCam(from,clock);advance(t,from+3*HR);t.brood={child:{...rollCritter('Snail'),seed:9},ms:0};historyEvent(t,from+3*HR,'shellEgg','The pair laid an egg!');advance(t,from+7*HR);delete t.brood;
 let b=makePet({...rollCritter('Snail'),seed:9,moonlit:false},from+6*HR);b.raise=0;b.fresh=true;advance(t,clock);t.young=b;historyEvent(t,from+6*HR,'heart','A baby has joined its parents.');stopCam(clock);
 let q=camRolls[0].bits.filter(q=>q.big);assert.deepEqual([...q.map(q=>q.s)],['The pair laid an egg!','A baby has joined its parents.']);assert(q[0].at>=from+3*HR&&q[1].at===from+6*HR);assert.equal(camRolls[0].joined.at,from+6*HR);
 // The baby is there from the moment it came, and not before. The egg shows after its moment has begun.
 openRecap(0);let who=(sec)=>{let v=camAt(camPlay,sec),t=camTank(camPlay,v);return [!!t.brood,!!t.young]},egg=at(/egg/),baby=at(/baby/);
 assert.deepEqual([...who(egg.s+.2)],[false,false]);assert.deepEqual([...who(egg.s+1.5)],[true,false]);assert.deepEqual([...who(baby.s+.2)].slice(1),[false]);assert.equal(who(baby.s+1.5)[1],true);assert.equal(who(camPlay.len)[1],true);
 for(let p of [egg,baby])for(let s of [.2,1.2,2.5]){put0(p.s+s);every(()=>{layout();assert(sees(p.q.s.split(' ').slice(0,3).join(' ')))})}
 // It ends with who has left.
 owned('Frog');t=state.tanks[0];Object.assign(t.pet,{food:0,drink:0,low:71});t.cells.forEach(a=>{a.w=0;a.o=null;delete a.ref;a.g=null});t.help={};leave(20);assert(t.gone,'It left');assert(bits(0).some(s=>/went exploring/.test(s)));openRecap(0);let g=at(/exploring/);assert(g.q.big);
 {let v=camAt(camPlay,g.s+.2);assert(camTank(camPlay,v).pet);v=camAt(camPlay,g.s+1.5);assert(!camTank(camPlay,v).pet)}put0(camPlay.len);assert(sees('Nobody is home'));every(layout);
 // Growing up counts too.
 owned('Snail');t=state.tanks[0];let from2=clock,r;clock+=5*HR;t.pet.grown=false;t.pet.awards=[];t.pet.born=from2-8*DAY;startCam(from2,clock);advance(t,from2+2*HR);t.pet.grown=true;advance(t,clock);stopCam(clock);assert(bits(0).some(s=>/is all grown up!/.test(s)),bits(0).join());console.log('Moments passed')}
 // ---- Never too many, never two of the same on top of each other, and no more than two small ones of a sort.
 {let r={from:0,to:24*HR,bits:[]};for(let i=0;i<40;i++)r.bits.push({at:i*HR/2,icon:i%2?'food':'leaf',s:'x'+i,big:i>25&&i%2===0});let k=camPick(r);assert(k.length<=CAMBITS);assert(k.every((q,i)=>!i||q.at>=k[i-1].at));assert(k.filter(q=>q.big).length>=7);
 r.bits=r.bits.map(q=>({...q,big:false}));k=camPick(r);assert.equal(k.length,4);console.log('Choosing passed')}
 // ---- The timeline: under a minute, moments at real speed, sleep faster than waking, and no flicker on long trips.
 for(let h of [.5,2,9,30,90,240,1000]){let t=owned('Snail');Object.assign(t.pet,{food:100,drink:100});let from=clock;clock+=h*HR;startCam(from,clock);advance(t,clock);stopCam(clock);openRecap(0);let c=camPlay;
 assert(c.len>=4&&c.len<=16.5+CAMBITS*3.6,h+' '+c.len);assert(camRolls[0].frames.length<=CAMSHOTS+1);let last=-1;for(let s=0;s<c.len;s+=.1){let v=camAt(c,s);assert(v.real>=last-1&&v.real<=clock+60000,h+' '+s);last=v.real-(v.p.q?4000:0);assert(c.roll.frames[v.i])}
 for(let p of c.parts)if(p.q)assert(p.len>=2&&p.pace===1);
 let dark=[...Array(floor(c.len*10))].map((_,i)=>camDark(camAt(c,i/10).show)>.5),turns=dark.filter((d,i)=>i&&d!==dark[i-1]).length;assert(turns/c.len<1.5,h+' flickers '+turns);
 if(!c.long){let race=c.parts.filter(p=>!p.q&&p.b-p.a>HR/2),speed=nap=>race.filter(p=>{let H=new Date(p.a).getHours();return (H<9||H>=21)===(nap!==c.owl)}).map(p=>(p.b-p.a)/p.len),a=speed(true),b=speed(false);if(a.length&&b.length)assert(min(...a)>max(...b)*2)}
 else assert(sees(camDay(camAt(c,c.sec).show))||c.parts[0].q)}
 assert(camDark(noon)===0&&camDark(noon+11*HR)===1&&abs(camDark(noon+6.5*HR)-.5)<.01);console.log('The timeline passed');
 // ---- Watching. The clock, the tank and the game are always put back, whatever happens while drawing.
 {let t=owned('Frog','Minnow','Hedgehog','Stickleback');partner(t);leave(14);assert.equal(panel,'away');tap('Watch recap');assert.equal(panel,'recap');
 // The usual rewards of a new test shop are out of the way after one go.
 const pass=()=>{for(let j=0;j<4;j++){openRecap(j);camPlay.on=false;let c=camPlay;for(let s=0;s<=c.len;s+=c.len/24){c.sec=s;T+=.1;draw();assert.equal(panel,'recap');assert.equal(nowIs,0);assert.equal(now(),clock);assert.equal(tank(),t);assert(!watching)}}};pass();
 let before=JSON.stringify(state),noise=0,of=fx,oc=chime,os=save,saves=0;fx=k=>{noise++};chime=()=>{noise++};save=()=>{saves++};
 pass();
 assert.equal(JSON.stringify(state),before,'Watching changed the game');assert.equal(noise,0);assert.equal(saves,0);
 // It plays by itself, sounds once for each moment, stops at the end, and can be watched again.
 openRecap(0);let c=camPlay,marks=c.parts.filter(p=>p.q).length;for(let i=0;i<c.len*10+5;i++){T+=.1;draw()}assert.equal(c.sec,c.len);assert(!c.on);assert.equal(noise,marks);fx=of;chime=oc;save=os;
 tap('Watch again');assert(c.on&&c.sec<.3);T+=.1;draw();tap('Pause');let at0=c.sec;T+=3;draw();assert.equal(c.sec,at0);tap('Play');T+=.1;draw();assert(c.sec>at0);
 // A phone that slept does not skip to the end.
 at0=c.sec;T+=500;draw();assert(c.sec-at0<.3);
 // Skipping goes from moment to moment, and back.
 c.on=false;c.sec=0;let stops=[0];for(let i=0;i<20&&c.sec<c.len;i++){tap('Next moment');stops.push(c.sec)}assert.deepEqual([...stops],[0,...c.parts.filter(p=>p.q).map(p=>p.s),c.len]);for(let i=0;i<20&&c.sec>0;i++)tap('Back a moment');assert.equal(c.sec,0);
 // The bar follows the finger, on and past its ends.
 draw();let bar=hits.findLast(h=>h.label==='Recap bar'),mid=bar.y+bar.h/2,[l,w]=camBar();finger([[l+10,mid],[l+w/2,mid]]);assert(abs(c.sec-c.len/2)<c.len/40);finger([[l+w/2,mid],[2,mid+60]]);assert.equal(c.sec,0);finger([[l+10,mid],[W-1,mid]]);assert.equal(c.sec,c.len);
 c.on=true;c.sec=1;finger([[l+30,mid],[l+60,mid]],true);let held=c.sec;T+=.2;draw();assert.equal(c.sec,held,'It waits under the finger');lift([l+60,mid]);assert(c.on);T+=.1;draw();assert(c.sec>held);
 tap('Next bay  1/4');assert.equal(camPlay.j,1);every(layout);tap('Done');assert.equal(panel,'away');
 // A film that cannot be drawn is dropped, and nothing is left behind.
 openRecap(0);camPlay.roll.frames=camPlay.roll.frames.map(([a])=>[a,'{"pet":{}}']);camPlay.made.clear();draw();assert.equal(camRolls[0],null);assert(camRolls[1]);assert.equal(nowIs,0);assert.equal(tank(),t);assert.equal(panel,'away');draw();assert(!has('Watch recap'));tap('Continue');assert.notEqual(panel,'recap');console.log('Watching passed')}
 // ---- Every kind can be filmed and played, on every size of screen.
 {for(let k of keys(species)){owned(k);leave(13);assert(camRolls?.[0],k);openRecap(0);camPlay.on=false;for(let s of [0,.3,.6,1]){camPlay.sec=camPlay.len*s;T+=.7;draw();assert.equal(panel,'recap',k)}}
 owned('Snail','Frog','Toad','Newt','Cricket','Gecko');leave(9);absence=null;panel='cam';every(layout);assert(sees('More  1/2'));tap('More  1/2');every(layout);draw();tap(hits.find(h=>/^Watch /.test(h.label)).label);assert.equal(camPlay.j,5);tap('Done');assert.equal(panel,'cam');
 for(let p of ['recap','away'])for(let calm of [false,true]){(state.comfort??={}).calm=calm;if(p==='recap')openRecap(1);else panel=p;every(layout)}delete state.comfort;console.log('Every kind passed')}
 // Pairs, and newcomers whose stills were taken before they had settled.
 {let ks=keys(species);for(let r=0;r<ks.length;r+=4){owned(...ks.slice(r,r+4));for(let q of state.tanks)if(!isLoner(q.pet.kind))partner(q);leave(7);state.tanks.forEach((q,j)=>{openRecap(j);assert(camPlay,q.pet?.kind);camPlay.on=false;let c=camPlay;for(let s=0;s<=c.len;s+=c.len/9){c.sec=s;T+=.4;draw();assert.equal(panel,'recap','Pair of '+ks[r+j])}})}console.log('Pairs passed')}
 {let q={p:{q:{icon:'leaf',s:'Pip found food at Leaves E2.'}}},c=camPlay??(owned('Snail'),leave(9),openRecap(0),camPlay);assert.equal(camSays(c,{...camAt(c,0),...q})[1],'Pip found food.')}
 // ---- Buying it, once, for good, after its introduction.
 {owned('Snail','Frog');delete state.cam;state.intro={};state.known=['Snail'];assert(!camReady());panel='explore';assert(!has('Critter Cam'));leave(9);assert(!sees('A Critter Cam'));
 owned('Snail','Frog');delete state.cam;state.intro=Object.fromEntries(keys(intros).filter(k=>k!=='cam').map(k=>[k,clock-9*DAY]));assert(camReady());assert.equal(introDue(),'cam');openIntro('cam');assert.equal(panel,'cam');every(layout);assert(sees('every bay'));
 state.coins=CAM-1;tap('Buy the Critter Cam');assert(!state.cam);assert.equal(state.coins,CAM-1);state.coins=CAM+5;tap('Later');panel='explore';every(layout);tap('Critter Cam');paid=[];tap('Buy the Critter Cam');assert.equal(state.coins,5);assert(state.cam.at);assert(!buyCam());assert.equal(state.coins,5);assert.equal(paid.length,0);ok1();
 every(layout);assert(sees('Nothing to show yet'));tap('Done');
 // Without it, the page after a break has one quiet line about it.
 delete state.cam;Object.assign(state.tanks[0],{last:clock});leave(9);if(absence.pages[awayPage].rows.length<7){assert(sees('A Critter Cam would show you'));every(layout);tap('About the Critter Cam');assert.equal(panel,'cam');tap('Later');assert.equal(panel,'away')}console.log('Buying it passed')}
 // ---- A part of it as a picture or a GIF.
 {owned('Snail','Frog');leave(10);openRecap(0);tap('Save GIF');assert.equal(panel,'picture');every(layout);let c=onCard.c;assert.equal(onCard.len,3);tap('5 seconds');assert.equal(onCard.len,5);every(layout);
 draw();let bar=hits.findLast(h=>h.label==='Choose the part'),mid=bar.y+bar.h/2,[l,w]=camBar();finger([[l+4,mid],[W-1,mid]]);assert(abs(onCard.at-(c.len-5))<.01);finger([[l+w/2,mid],[1,mid]]);assert.equal(onCard.at,0);
 tap('3 seconds');for(let n of [3,5]){made.length=0;tap(n+' seconds');tap('Make a GIF');assert.equal(gifJob.n,n*10);for(let i=0;i<400&&!gifJob.file;i++)draw();assert(gifJob.file,'The GIF is made');tap('Save GIF');assert.equal(made.length,1);let b=made[0].bytes;assert.equal(String.fromCharCode(...b.slice(0,6)),'GIF89a');assert.equal(b.at(-1),0x3b)}
 // Another part needs a new GIF.
 finger([[l+w/2,mid],[l+w/2+9,mid]]);assert.equal(gifJob,null);assert(has('Make a GIF'));tap('Go back');assert.equal(panel,'recap');assert.equal(nowIs,0);assert.equal(tank(),state.tanks[state.current]);
  // A film that cannot be drawn closes the page, and the game carries on.
  {let cs=camScene,j=camPlay?.j??0;openRecap(j);tap('Save GIF');camScene=()=>{throw Error('test')};draw();assert.notEqual(panel,'picture');assert.equal(camRolls[j],null);camScene=cs;draw();assert.equal(nowIs,0)}
  console.log('Keeping a part passed')}
 // ---- Kept on the device beside the photos, and only with the save it belongs to.
 {let box={},w=photoWork,r=readPhotos;indexedDB={};photoWork=(m,fn)=>{fn({put:(v,k)=>box[k]=v});return Promise.resolve([])};readPhotos=ids=>Promise.resolve(ids.map(k=>box[k]?.data));
 owned('Snail');leave(9);assert(box.recaps);let n=state.cam.roll,mine=state;camRolls=null;
 later.push(async()=>{state=mine;await loadCam();assert.equal(camRolls.length,1);assert(camRoll(0));camRolls=null;state.cam.roll=n-5;await loadCam();assert.equal(camRolls,null);state.cam.roll=n;box.recaps.data='{oops';await loadCam();assert.equal(camRolls,null);delete state.cam;await loadCam();photoWork=w;readPhotos=r;indexedDB=undefined;console.log('Keeping films passed')})}
 // ---- Water tanks are filmed like any other, fresh and salt, one fish or two, and the close-up finds the fish.
 {let t=owned('Perch','Shore crab','Minnow','Seahorse');partner(state.tanks[2]);ok1();leave(14);ok1();state.tanks.slice(0,4).forEach((t,j)=>{
  assert(camRoll(j),'No film in '+j);openRecap(j);assert.equal(panel,'recap');let film=camTank(camPlay,camAt(camPlay,1));assert.equal(film.water,1);assert.equal(film.pet.kind,t.pet.kind);assert.equal(!!film.mate,!!t.mate);let [x,y]=camSpot(film),A=area(film);assert(x>A.l&&x<A.l+A.w&&y>A.top&&y<A.top+A.h,t.pet.kind);
  for(let s=0;s<camPlay.len;s+=.7){camSeek(s);draw();assert.equal(panel,'recap')}ok1()});camShut();console.log('Water tanks passed')}
 // ---- Saves from before the cam are fine, and nonsense is not.
 {owned('Snail');ok1();let s=copy(state);delete s.cam;assert(valid(s));for(let bad of [{at:-1},{at:'now'},[],3,{at:5,roll:'x'},{}]){let s=copy(state);s.cam=bad;assert(!valid(s),JSON.stringify(bad))}
 // A new game starts without films from the last one.
 leave(9);assert(camRolls);let fresh=copy(state);reset(blank(clock));assert.equal(camRolls,null);assert(!camRoll(0));console.log('Saves passed')}
}
