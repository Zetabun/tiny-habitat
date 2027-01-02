// Run with node phase710.cjs. Open days: marks, themes, what they pay, the walk round, the awards and the introduction.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const nil=()=>{},g={fillRect:nil,save:nil,restore:nil,drawImage:nil,beginPath:nil,clip:nil,rect:nil},el={getContext:()=>g,style:{},append:nil,replaceChildren:nil,getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),setPointerCapture:nil,setAttribute:nil};
vm.runInNewContext(src+'\n('+run+')()',{console,assert,window:{},innerWidth:320,innerHeight:568,requestAnimationFrame:nil,setTimeout:nil,clearTimeout:nil,document:{querySelector:()=>el,createElement:()=>el},localStorage:{getItem:()=>null,setItem:nil}});
function run(){
 const noon=new Date(2026,6,8,13).getTime();let clock=noon;Date.now=()=>clock;
 // Later introductions have suites of their own.
 for(let k of ['calls', 'letgo', 'pals', 'party', 'neighbours'])intros[k][0]=()=>false;
 let words=[];const ot=txt;txt=(s,...a)=>{words.push(String(s));return ot(s,...a)};
 const look=()=>{words=[];until=0;state.ribbons=[];if(state.cards)state.cards.news=[];draw();return words.join(' ')},sees=s=>look().includes(s),tap=l=>{draw();let h=hits.findLast(h=>h.label===l);assert(h,l+' missing in '+(panel||scene)+': '+hits.map(h=>h.label));h.fn();draw()};
 const layout=()=>{look();for(let h of hits)if(h.w<W-4)assert(h.x>=-1&&h.x+h.w<=W+1&&h.y>=-1&&h.y+h.h<=H+1,[panel||scene,h.label,h.x,h.y,h.w,h.h,W,H].join())};
 const every=fn=>{for(let [w,h] of [[320,568],[360,640],[375,667],[390,844],[430,932],[768,1024],[1280,720]]){innerWidth=w;innerHeight=h;resize();fn()}innerWidth=390;innerHeight=844;resize()};
 const g0=el0(),has=l=>{draw();return hits.some(h=>h.label===l)},page0=()=>shelfPage(aisleItems(tab),8,storePage).items;
 function el0(){return document.querySelector().getContext()}
 const copy=o=>JSON.parse(JSON.stringify(o)),quiet=()=>{panel=tool='';until=0;zoom=null;scene='home';state.ribbons=[];lull=clock+59000;if(state.moon)state.moon.news=[];if(state.cards)state.cards.news=[]};
 function home(k,name){let t=newTank(clock),p=makePet({...rollCritter(k),grown:true,seed:1,moonlit:false},clock-9*DAY);p.name=name;p.feeds=4;t.pet=p;t.ever=true;t.step=8;routine(t,p);initLife(p);for(let i=0;i<20;i++)t.cells[i]={g:'soil'};t.chores=[];return t}
 function player(n=1){clock=noon;state=blank(clock);state.muted=true;state.coins=96;state.keeper={name:'Robin',man:true};state.slots=n;state.known=['Snail','Frog'];state.temps=2;delete state.menus;state.wild={...wildStock(),trips:3};state.homes={news:[]};for(let i=0;i<n;i++)state.tanks.push(home('Snail',i?'Pip'+i:'Marmaduke1'));game=null;absence=null;practice=null;watching=false;T=5;coinSpot=null;quiet();return state.tanks[0]}
 const shopful=(n=4)=>{player(3);state.tanks=['Frog','Snail','Hedgehog','Cricket'].slice(0,n).map((k,i)=>{let t=newTank(clock,64),p=home(k,['Moss','Dot','Nutmeg','Pip'][i]).pet;t.pet=p;t.ever=true;t.step=8;t.last=clock;p.coat=0;p.moonlit=undefined;Object.assign(p,{food:90,drink:90,fun:90,health:95,energy:90});for(let j=0;j<20;j++)t.cells[j]={g:'soil'};return t});state.slots=4;state.current=0;state.known=['Frog','Snail','Hedgehog','Cricket'];shopData().regulars=[1,1,1,0,0,0];state.intro={toys:clock,snaps:clock,fair:clock,sets:clock,xp:clock};delete state.fair;fairShow=null;quiet()};
 const theme=k=>fairThemes.find(q=>q[0]===k),mark=(k,t=tank())=>theme(k)[4](t,stats(t),bayFit(t,stats(t)).score);
 // ---- Six themes, each fair to land and water, each with words that fit.
 {assert.equal(fairThemes.length,6);shopful();for(let q of fairThemes){assert(sprites[q[2]],q[2]);assert(wrap(q[3],136).length===1,q[3]);assert(wrap(q[5],98).length<=2,q[5]);assert(tw('Next:  '+q[1])<=136);for(let a of q[6])assert(tw(a)+16<=166,a)}
 let t=tank();assert.equal(mark('green'),0);t.cells[1].o=t.cells[2].o='flower';t.cells[3].o='grass';assert.equal(mark('green'),1);for(let i=4;i<10;i++)t.cells[i].o='grass';assert.equal(mark('green'),2);
 assert.equal(mark('play'),0);t.cells[12].o='ball';assert.equal(mark('play'),1);t.cells[13].o='fountain';assert.equal(mark('play'),2);
 assert.equal(mark('water'),0);t.cells[14].w=1;assert.equal(mark('water'),1);t.cells[33]={o:'pond',w:6,at:clock};assert.equal(mark('water'),2);
 assert.equal(mark('family'),0);t.mate=home('Frog','Fern').pet;assert.equal(mark('family'),1);t.young=makePet({...rollCritter('Frog')},clock);assert.equal(mark('family'),2);
 t.pet.breed=undefined;assert.equal(mark('rare'),['VU','EN','CR'].includes(redList.Frog[0])?1:0);t.pet.coat=1;assert.equal(mark('rare'),1);t.pet.coat=3;assert.equal(mark('rare'),2);t.pet.coat=0;t.pet.moonlit=true;assert.equal(mark('rare'),2);
 let w=home('Perch','Fin');w.water=1;assert.equal(mark('water',w),2);w.cells[10]={o:'pondweed'};w.cells[11]={o:'crowfoot'};assert.equal(mark('green',w),1);for(let i of [12,13,14])w.cells[i]={o:'pondweed'};assert.equal(mark('green',w),2)}
 // ---- Five hearts at most, and a hint whenever there is something left to do. Being asleep costs nothing.
 {shopful();for(let q of fairThemes)for(let t of state.tanks){let m=fairMarks(t,q);assert(m.n===m.care+m.home+m.theme&&m.n>=0&&m.n<=5);assert.equal(!m.tip,m.n===5,q[0]);assert(wrap(m.tip||'x',98).length<=2)}
 let t=tank(),n=fairMarks(t).n;t.pet.food=10;assert.equal(fairMarks(t).n,n-1);assert.equal(fairMarks(t).tip,'It needs food, water or some fun.');t.pet.food=90;let was=clock;while(!sleepAt(t.pet,clock))clock+=HR;assert.equal(fairMarks(t).n,n);clock=was}
 // ---- The page picks the best three and lets you swap them. It never shows one tank twice.
 {shopful();openFair();draw();assert.equal(new Set(fairPicks).size,3);let best=state.tanks.map((t,i)=>[i,fairMarks(t).n]).sort((a,b)=>b[1]-a[1]);assert(fairPicks.every(i=>fairMarks(state.tanks[i]).n>=best[2][1]));
 let a=fairPicks[1];tap('Swap 2');assert.notEqual(fairPicks[1],a);assert.equal(new Set(fairPicks).size,3);for(let i=0;i<9;i++){tap('Swap '+(1+i%3));assert.equal(new Set(fairPicks).size,3)}
 shopful(3);openFair();let b=copy(fairPicks.length?fairPicks:fairLine());tap('Swap 1');assert.deepEqual(copy(fairPicks),b);assert(toast.includes('Name another'));
 for(let t of state.tanks)t.pet.name='Marmaduke123';for(let i=0;i<6;i++){state.fair={n:i,best:{}};every(()=>{openFair();layout()})}
 state.tanks[2].pet=null;every(()=>{openFair();layout()});tap('Not ready yet');assert(toast.includes('3 tanks'));assert(!fairCall()&&!holdFair())}
 // ---- Opening the doors pays once, at once, and remembers the best result.
 {shopful();let c=state.coins;openFair();draw();let n=fairPicks.reduce((a,i)=>a+fairMarks(state.tanks[i]).n,0);tap('Open the doors!');assert.equal(panel,'fairshow');assert.equal(state.coins,c+FAIRBASE+2*n+(n>=13?FAIRGOLD:0));assert.equal(state.fair.n,1);assert.equal(state.fair.best.homes,n);assert(valid(copy(state)));assert(!holdFair(),'Not twice');
 // Two days' rest, and the page says how long is left and what comes next.
 let d=state.coins;for(let i=0;i<400;i++){T+=.05;draw();assert.equal(state.coins,d)}quiet();fairShow=null;openFair();assert(sees('Next:  Green and leafy'));assert(sees('Again in 2 days'));tap('Again in 2 days');assert.equal(state.coins,d);clock+=DAY+HR;state.tanks.forEach(t=>t.last=clock);openFair();assert(sees('Again in 23 hours'));assert(!fairCall());clock+=DAY;state.tanks.forEach(t=>t.last=clock);assert(fairCall());assert(navCalls().has('Events'));
 // A clock set back never locks it for longer than the usual wait.
 clock-=30*DAY;assert(fairWait()<=FAIRREST);assert(fairCall())}
 // The most one can pay, and a first gold pays once for a theme.
 {shopful();let fm=fairMarks;fairMarks=()=>({care:1,home:2,theme:2,n:5,tip:''});let c=state.coins;assert(holdFair());assert.equal(state.coins-c,40+FAIRGOLD);assert.equal(fairShow.gold,FAIRGOLD);T=fairShow.at+99;every(layout);assert(sees('Gold rosette!'));state.fair={n:6,best:{homes:15}};c=state.coins;assert(holdFair());assert.equal(state.coins-c,40);assert(!fairShow.gold&&!fairShow.up);
 for(let [n,s] of [[0,'Thank you all for coming!'],[2,'Bronze rosette!'],[4,'Silver rosette!']]){fairMarks=()=>({care:0,home:0,theme:0,n,tip:'It needs food, water or some fun.'});state.fair={n:3,best:{}};for(let t of state.tanks)t.pet.name='Marmaduke123';holdFair();fairShow.done=true;every(layout);assert(sees(s))}fairMarks=fm}
 // ---- The walk round fits every phone at every moment, and can be skipped or closed.
 {for(let k=0;k<6;k++){shopful();state.fair={n:k,best:{}};if(k===2){let was=clock;while(!sleepAt(state.tanks[2].pet,clock))clock+=HR;state.tanks.forEach(t=>t.last=clock)}for(let t of state.tanks)t.pet.name='Marmaduke123';holdFair();let at=fairShow.at;for(let f=0;f<14;f+=.7){T=at+f;panel='fairshow';if(k<2&&f%2.1<.7)every(()=>{panel='fairshow';T=at+f;layout()});else draw()}assert(has('Done'));tap('Done');assert.equal(panel,'');assert.equal(fairShow,null)}
 shopful();holdFair();draw();tap('Skip');assert(has('Done'));quiet();shopful();holdFair();state.tanks.pop();state.tanks[0].pet=null;draw();assert(has('Done'));dismiss();fairShow=null;show('fairshow');draw();assert.equal(panel,'')}
 // ---- Awards.
 {shopful();every(()=>{show('fairbest');layout()});state.fair={n:9,best:{homes:15,green:12,water:7,play:3}};every(()=>{show('fairbest');layout()});assert(sees('Best  15/15')&&sees('Not held yet')&&sees('9 open days so far'))}
 // ---- Opening: three visitors and three named critters, then a page of its own, in old games and new.
 for(let menus of [false,true]){shopful(3);if(menus)state.menus={open:keys(menuInfo).filter(k=>k!=='Events'),fresh:[],news:[],at:clock-9*HR,guest:{n:3,at:clock}};state.intro={toys:clock-9*HR,snaps:clock-5*HR,sets:clock-9*HR,today:clock-9*HR,xp:clock-9*HR,cam:clock-9*HR,wish:clock-9*HR};shopData().regulars=[1,1,0,0,0,0];shopData().next=clock+9e5;assert.equal(introDue(),'');openMenu();draw();assert(!hits.some(h=>h.label==='Events'));assert.equal(fairShut(),'Help 3 visitors first');shopData().regulars=[1,1,1,0,0,0];state.tanks[2].pet.name='';toast='';openMenu();draw();assert(!hits.some(h=>h.label==='Events'));assert.equal(fairShut(),'Name a critter in 3 tanks first');state.tanks[2].pet.name='Nutmeg';toast='';openMenu();draw();assert(!hits.some(h=>h.label==='Events'));assert.equal(fairShut(),'Open days start very soon');quiet();
 assert.equal(introDue(),'fair');draw();quiet();lull=0;draw();assert.equal(panel,'fairnews');every(layout);tap('See the first theme');assert.equal(panel,'fair');quiet();openMenu();tap('Events');assert.equal(panel,'fair');assert(valid(copy(state)));every(()=>{openMenu();draw();let x=hits.filter(h=>['Rank','Collection','Reserve','Events'].includes(h.label));assert.equal(x.length,4);x.forEach((h,i)=>{assert(h.w>=tw(h.label)+5,h.label);if(i)assert(h.x>=x[i-1].x+x[i-1].w)});assert(x[3].x+x[3].w<=X+88)})}
 // ---- Saves: without it, with it, and damaged.
 {shopful();assert(valid(copy(state)));holdFair();assert(valid(copy(state)));assert.equal(restoreWorld(copy(state)).fair.n,1);for(let bad of [3,[],{},{n:1},{n:-1,best:{}},{n:1,best:{nope:3}},{n:1,best:{homes:99}},{n:1,at:'x',best:{}},{n:1,best:[]}]){let q=copy(state);q.fair=bad;assert(!valid(q),JSON.stringify(bad))}}
 console.log('Open days passed')
}
