// Run with node phase820.cjs. Cleaning jobs worked by a real finger, swipes that start on a marker, and the signs on the top edge of a tank.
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
 const copy=o=>JSON.parse(JSON.stringify(o)),ok=()=>assert(valid(copy(state)),'state is valid'),quiet=()=>{panel=tool='';until=0;zoom=null;scene='home';state.ribbons=[];lull=clock+59000;if(state.moon)state.moon.news=[];if(state.cards)state.cards.news=[]};
 function home(k,name){let t=newTank(clock),p=makePet({...rollCritter(k),grown:true,seed:1,moonlit:false},clock-9*DAY);p.name=name;p.feeds=4;t.pet=p;t.ever=true;t.step=8;if(isFish(k)){t.water=1;if(isSea(k))t.salt=true}routine(t,p);initLife(p);for(let i=0;i<20;i++)t.cells[i]={g:'soil'};t.chores=[];return t}
 // One tank for each kind named, all looked after, with the sets already introduced.
 function shop(...list){clock=noon;state=blank(clock);state.muted=true;state.coins=300;state.keeper={name:'Robin',man:true};state.slots=6;state.known=['Snail','Frog','Hedgehog','Cricket','Gecko','Perch','Minnow','Toad','Newt'];state.temps=2;delete state.menus;state.wild={...wildStock(),trips:9};state.homes={news:[]};shopData().regulars=[1,1,1,0,0,0];shopData().next=clock+9e5;state.intro={toys:clock,snaps:clock,fair:clock,sets:clock,survey:clock};for(let [i,k] of list.entries())state.tanks.push(home(k,['Moss','Dot','Nutmeg','Pip','Bartholomew1'][i]));game=absence=practice=null;watching=false;T=5;coinSpot=null;sliding=null;quiet();return state.tanks[0]}
 const caughtOne=(kind,o={})=>{let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);entry(p);return p};
 const all=(t,f)=>t.cells.forEach(f),bare=()=>{shop();let t=newTank(clock);t.water=1;t.bag=newSupplies(t.bag);state.tanks=[t];state.current=0;return t},put=(t,k,...at)=>{for(let i of at){t.bag[k]=(t.bag[k]||0)+1;assert(place(t,k,i,clock),k+' at '+i)}};
 const drawn=f=>{let was=[];const os=spr;spr=(n,...a)=>{was.push([n,...a]);return os(n,...a)};try{f()}finally{spr=os}return was},names=f=>drawn(f).map(a=>a[0]);
 canvas.getBoundingClientRect=()=>({width:innerWidth,height:innerHeight,left:0,top:0});
 const ev=(x,y,id=1)=>({pointerId:id,button:0,pointerType:'touch',preventDefault(){},clientX:(x+.5)*innerWidth/W,clientY:(y+.5)*innerHeight/H});
 // Touches a job and moves along the path given. Each step takes `ms`. The finger stays down unless `up` is set.
 const setup=(name,i)=>{let t=tank();if(['Trim','Weed','Rake'].includes(name))t.cells[i]={g:name==='Rake'?'sand':'soil',...(name==='Trim'?{o:'grass',growth:30,at:clock-DAY}:{})};if(name==='Mould')t.cells[i]={g:'soil',o:'log',rot:30,at:clock-DAY};t.chores=[{name,i}];quiet();draw();return t.chores[0]};
 let at=[0,0];const press=j=>{draw();let h=hits.findLast(h=>h.job===j);assert(h,j.name+' has a marker');at=[floor(h.x+h.w/2),floor(h.y+h.h-6)];canvas.onpointerdown(ev(...at));assert(down?.job===j)},go=(path,ms=60)=>{for(let [u,v] of path){clock+=ms;T+=ms/1000;canvas.onpointermove(ev(at[0]+u,at[1]+v));draw()}at.last=path.at(-1)||[0,0]},lift=()=>{let [u,v]=at.last||[0,0];canvas.onpointerup(ev(at[0]+u,at[1]+v));at.last=null;draw()};
 const strokes={Weed:[[0,-5],[0,-11],[1,-15],[1,-19]],Trim:[[7,2],[-5,3],[7,4],[-7,4]],Rake:[[0,6],[1,12],[1,18]],Trail:[[9,1],[-6,2],[8,3],[-4,1]],Algae:[[9,1],[-6,2],[8,3],[-4,1]],Wipe:[[9,1],[-6,2],[8,3],[-4,1]]};
 // ---- Each job ends while the finger is still down, pays once, and leaves nothing behind.
 for(let [name,path] of keys(strokes).map(k=>[k,strokes[k]]))for(let many of [1,3])every(()=>{
  shop(...['Frog','Snail','Toad'].slice(0,many));let t=tank(),j=setup(name,27),coins=state.coins;press(j);assert(t.chores.includes(j),name+' waits for the stroke');go(path);
  assert(!t.chores.includes(j),name+' is done with the finger down, '+many);assert.equal(state.coins,coins+chores[name][1]);assert(down?.spent);
  go([[14,0],[-14,0],[0,-20]]);lift();assert(!down);assert.equal(state.coins,coins+chores[name][1],'It pays once');assert.equal(tool,'');assert.equal(state.current,0,'and the tank stays');ok()});
 // Scoop and mould are a tap. A finger that wandered off is not one.
 for(let name of ['Scoop','Mould']){shop('Frog');let t=tank(),j=setup(name,27),coins=state.coins;press(j);assert(t.chores.includes(j));go([[3,-30]]);lift();assert(t.chores.includes(j),name+' was not meant');assert.equal(tool,'');press(j);lift();assert(!t.chores.includes(j));assert.equal(state.coins,coins+3);ok()}
 console.log('Jobs under the finger passed');
 // ---- What the player sees.
 {shop('Frog');let t=tank(),j=setup('Weed',27),top=()=>drawn(()=>mess(t)).find(a=>a[0]==='weedTop')[2],rest=top();press(j);let last=rest;for(let p of [[0,-5],[0,-10],[0,-15]]){go([p]);let y=top();assert(y<last,'The weed follows the finger');last=y}assert(!names(()=>mess(t)).includes('weed'),'The marker steps aside');
 lift();assert(t.chores.includes(j),'It was let go too soon');assert.equal(tool,'','and the tool is not picked up');T+=.2;let y=top();assert(abs(y-rest)<abs(last-rest),'It springs back');T+=.5;assert(abs(top()-rest)<=1);
 press(j);go(strokes.Weed);let was=names(()=>mess(t));assert(was.includes('weed'),'It flies out, roots and all');T+=1.1;assert(!names(()=>mess(t)).includes('weed'),'and is gone');lift();
 // Rubbing takes away only what was rubbed, and strokes add up.
 for(let name of ['Trail','Algae']){if(name==='Algae')t.water=1;let j=setup(name,27),count=()=>{let n=0,or=rect;rect=(...a)=>{n++;return or(...a)};try{jobArt(t,j,...tilePoint(27))}finally{rect=or}return n},full=count();press(j);go([[8,0],[9,1]]);let left=count();assert(left<full&&left>0,name+' is partly gone: '+left+' of '+full);lift();assert.equal(tool,'');assert(t.chores.includes(j));assert.equal(count(),left,'It stays gone');press(j);go([[-6,0],[6,2],[-6,2]]);assert(!t.chores.includes(j),name+' ends on the second stroke');lift()}t.water=0;
 // Long blades fall where the snips have been.
 j=setup('Trim',27);let [x]=tilePoint(27),short=()=>{let n=0;for(let b=0;b<13;b++)n+=snipped(t,27,x+round((b-6)*.74),b);return n};assert.equal(short(),0);press(j);go([[4,1],[6,2]]);assert(short()>0);lift();quiet();
 // A tap still picks a job up, and it can then be done anywhere from its marker.
 t.chores=[];j=setup('Rake',27);press(j);lift();assert.equal(tool,'brush');assert.equal(task,j);assert(sees('Drag down to rake'));press(j);go([[20,1]],30);assert(!t.chores.includes(j),'With the rake in hand any way will do');lift();assert.equal(tool,'');
 // Calm motion: nothing flies or shakes.
 state.comfort={calm:true};j=setup('Weed',27);press(j);go(strokes.Weed.slice(0,3));assert(top()<rest);go(strokes.Weed.slice(3));assert(!names(()=>mess(t)).includes('weed'));lift();delete state.comfort;ok();console.log('The mess answers passed')}
 // Every ending is drawn for a whole second, in every size and in both kinds of tank.
 for(let kind of ['Frog','Perch'])every(()=>{shop(kind);let t=tank();for(let name of keys(chores)){jobPops=[];jobPop(t,{name,i:27});for(let u=0;u<1.1;u+=.07){T+=.07;draw()}assert.equal(drawn(()=>popArt(t)).length,0)}});
 {shop('Frog');jobPops=[];for(let i=0;i<40;i++)jobPop(tank(),{name:'Weed',i});assert(jobPops.length<=6);console.log('Endings passed')}
 // ---- A quick, level stroke that starts on a marker goes to the next tank and leaves the job alone.
 for(let name of keys(chores))for(let way of [1,-1])every(()=>{
  shop('Frog','Snail','Toad');let t=tank(),j=setup(name,27),coins=state.coins;t.bag.water=2;press(j);go([[way*12,1],[way*26,2],[way*44,3]],30);lift();assert(t.chores.includes(j),name+' is still there');assert.equal(state.coins,coins);assert.equal(state.current,way>0?2:1,'The tank changed');assert.equal(tool,'');assert.equal(task,null)});
 // With one tank there is nowhere to go, so nothing is held back. A slow level stroke is work, not a swipe.
 {shop('Frog');let t=tank(),j=setup('Trim',27);press(j);go([[12,1],[26,1]],20);assert(!t.chores.includes(j));lift();shop('Frog','Snail');t=tank();j=setup('Trim',27);press(j);go([[10,1],[16,1]],100);assert(t.chores.includes(j));go([[19,1]],600);assert(!t.chores.includes(j));lift();assert.equal(state.current,0);
 // A short, level snip is work too.
 j=setup('Trim',27);press(j);go([[10,0],[19,0]],30);assert(t.chores.includes(j));lift();assert(!t.chores.includes(j));assert.equal(state.current,0);
 // Nothing opens under a finger.
 j=setup('Weed',27);press(j);let was=panel;draw();announceWeek();assert.equal(panel,was);lift();console.log('Swiping past a job passed')}
 // ---- The signs hang from the top edge: over no tile, clear of the XP bar and the help card, and side by side.
 const LONG=['0%','100%','Raising','Resting','Egg laid!','Too young','Thirsty','Unwell','Too warm','Too cold','Habitat','Untidy'];
 for(let n of [1,2,6])every(()=>{
  shop(...['Frog','Frog','Frog','Frog','Frog','Frog'].slice(0,n));let t=tank();state.tanks.forEach((q,i)=>{q.pet.name='Frog '+i;for(let k=0;k<20;k++)q.cells[k]={g:'soil'}});['leaves','frond','log'].forEach((k,i)=>{t.cells[2+i*2].o=k;t.cells[2+i*2].at=clock-DAY});assert.equal(setOf(t),'woodland');state.intro.xp=clock;
  const sign=l=>hits.find(h=>h.label.startsWith(l)),fits=h=>{let i=tilePoint(0)[1]-8;assert(h.y+h.h<=i+2,'It covers no tile: '+(h.y+h.h)+' '+i);assert(h.x>=X-81&&h.x+h.w<=X+81,h.label+' is inside the frame: '+h.x+' '+h.w);assert(h.y>tankPanel().y+tankPanel().h-4,'and below the panel')};
  quiet();draw();fits(sign('Plaque'));assert(sees('Woodland floor'));
  let p=makePet({...rollCritter('Frog'),grown:true,seed:2},clock-9*DAY);p.name='Two';t.pet.gender='Male';p.gender='Female';for(let k of ['breed','sort'])if(t.pet[k]==null)delete p[k];else p[k]=t.pet[k];t.mate=p;setPals(t.pet,p,0);routine(t,p);initLife(p);
  for(let help of [null,{mist:{on:true,level:3},feed:{on:true,level:3}}])for(let word of LONG){t.help=help||undefined;if(!help)delete t.help;const real=pairStatus;pairStatus=()=>({f:.5,on:true,word,line:'',tip:''});try{quiet();draw();let m=sign('Pair progress'),k=sign('Plaque');fits(m);fits(k);assert(k.x+k.w<=m.x+3,'The two sit side by side');if(help)assert(m.x+m.w<=X+59+(n>5?14:0),'clear of the feeder: '+(m.x+m.w-X)+' '+word)}finally{pairStatus=real}}
  delete t.help;quiet();draw();assert(!sees('Woodland floor'),'Only the badge is left');tap('Plaque: Woodland floor');assert.equal(panel,'tankset');quiet();tap('Pair progress');assert.equal(panel,'pair');quiet();
  let bar=hits.find(h=>/rank/i.test(h.label));draw();for(let l of ['Pair progress','Plaque'])assert(sign(l).y+sign(l).h<Y,'far from the XP bar');tool='soil';draw();assert(!sign('Pair')&&!sign('Plaque'));tool='';layout();ok()});
 console.log('Signs passed');console.log('Phase 82 passed');
}
