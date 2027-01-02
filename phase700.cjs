// Run with node phase700.cjs. Photo challenges: what counts, the prints, the page, the introduction and the photo string.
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
 const awake=t=>{for(let i=0;i<24&&sleepAt(t.pet,clock);i++)clock+=HR;t.last=clock;assert(!sleepAt(t.pet,clock))},glad=p=>p.food=p.drink=p.health=p.energy=90;
 const one=(k,n='Pip')=>{player(2);let t=newTank(clock,64),p=home(k,n).pet;t.pet=p;t.ever=true;t.step=8;if(isFish(k)){t.water=1;if(isSea(k))t.salt=true}routine(t,p);for(let i=0;i<20;i++)t.cells[i]={g:'soil'};let u=home('Snail','Dot');state.tanks=[t,u];state.slots=2;state.current=0;state.known=[...new Set(['Snail','Frog',k])];state.intro={toys:clock,snaps:clock};delete state.snaps;glad(p);p.fun=60;p.coat=0;awake(t);return t};
 const doc0=document.createElement,shoot=(t,pose)=>{document.createElement=()=>({...doc0(),getContext:()=>g0,toDataURL:()=>'data:image/png;base64,iVBORw0KGgoAAAA'});let mo=motion;if(pose)motion=(...a)=>({...mo(...a),action:-1,toy:null,duo:null,sleep:false,...pose});let g={mode:'photo',t,done:false};game=g;capture(t,g);motion=mo;document.createElement=doc0;game=null;return g};
 const fill=n=>{state.snaps={};snapIds.slice(0,n).forEach((k,i)=>state.snaps[k]={kind:kinds[i],coat:i%4,seed:i,at:clock-i*DAY,name:i%3?'Bramble':''})};
 // ---- Twelve, four to a roll, each explained in the space it has.
 {assert.equal(snapIds.length,12);for(let k of snapIds){let [n,icon,how]=snaps[k];assert(sprites[icon],icon);assert(tw(n)<=78,n);assert(wrap(how,156).length<=3,how)}}
 // ---- Each counts for its own moment and not for others.
 {const wx=weatherAt,ph=clockPhase;let still={action:-1,sleep:false},only=(t,m)=>[...snapIds].filter(k=>snaps[k][3](t.pet,{...still,...m},t));weatherAt=()=>'sun';clockPhase=()=>'Day';
 let t=one('Snail');t.pet.grown=true;assert.deepEqual(only(t,{}),['smile']);assert.deepEqual(only(t,{action:0}),['smile','act']);assert.deepEqual(only(t,{action:2}),['smile','act','sign']);assert.deepEqual(only(t,{sleep:true}),['nap']);assert.deepEqual(only(t,{toy:20}),['smile','toy']);assert.deepEqual(only(t,{duo:{f:1}}),['smile','pair']);assert.deepEqual(only(t,{duo:{f:.4}}),['smile']);
 t.pet.coat=2;assert.deepEqual(only(t,{}),['smile','colour']);t.pet.coat=0;weatherAt=()=>'rain';assert.deepEqual(only(t,{}),['smile','rain']);weatherAt=()=>'sun';clockPhase=()=>'Night';assert.deepEqual(only(t,{}),['smile','night']);assert.deepEqual(only(t,{sleep:true}),['nap']);clockPhase=()=>'Day';
 t.pet.grown=false;t.pet.awards=[];t.pet.born=clock-5*60000;t.last=clock;assert.deepEqual(only(t,{}),['smile','baby']);t.pet.grown=true;t.young=makePet({...rollCritter('Snail')},clock);assert.deepEqual(only(t,{}),['smile','baby']);
 for(let k of kinds){let t=one(k);t.pet.grown=true;let a=only(t,{});assert.equal(a.includes('fish'),isFish(k),k);assert.equal(a.includes('rare'),['VU','EN','CR'].includes(redList[idOf(t.pet)][0]),k)}assert(redOf('Hedgehog')&&['VU','EN','CR'].includes(redList.Hedgehog[0])&&['VU','EN','CR'].includes(redList.Eel[0]));weatherAt=wx;clockPhase=ph}
 // ---- A photo ticks off everything it shows, once, pays for each, and leaves a print.
 const wx1=weatherAt,ph1=clockPhase;weatherAt=()=>'sun';clockPhase=()=>'Day';
 {let t=one('Snail'),c=state.coins;t.pet.coat=1;t.pet.name='Clover';let e=entry(t.pet);e.paid=[0,1,2,3,4,5];e.pics=[];let g=shoot(t,{});assert.deepEqual(keys(state.snaps),['smile','colour']);assert.equal(state.coins,c+2*SNAPCOINS);assert.equal(g.result,'2 challenges done!  +16 coins');assert.equal(state.snaps.smile.name,'Clover');assert.equal(state.snaps.smile.coat,1);
 let d=state.coins;g=shoot(t,{});assert.equal(state.coins,d,'Only once');assert.equal(g.result,'Photo saved');assert(!g.snap);
 g=shoot(t,{action:0});assert.equal(g.result,'In the act!  +8 coins');assert(!state.decor?.owned?.includes('prints'));assert(rollOpen(1)&&!rollOpen(2));
 g=shoot(t,{sleep:true});assert(state.decor.owned.includes('prints')&&state.decor.placed.includes('prints'));assert(rollCount(0)===4);assert(valid(copy(state)));
 // A rare moment and a challenge together say the whole sum.
 t.cells[20]={o:'fountain',at:clock};e.paid=[];e.pics=[];d=state.coins;g=shoot(t,{action:2,sign:0});assert.equal(g.result,snapSay(['sign'])+'  +'+(state.coins-d)+' coins');assert.equal(state.coins-d,5+SNAPCOINS)}
 // A closed roll never counts, nor anything before the introduction.
 {let t=one('Snail');shoot(t,{toy:20});assert.deepEqual(keys(state.snaps),['smile']);t=one('Snail');state.intro={};shoot(t,{});assert(!state.snaps);assert.deepEqual(snapNow(t),[])}
 weatherAt=wx1;clockPhase=ph1;
 // ---- The camera says when a moment counts, at every size, and leads to the page.
 {let t=one('Snail');every(()=>{game=null;panel='';startGame('photo');layout();assert(sees('Say cheese!')||sees('Challenges 0/12')||sees('In the act!'))});
 fill(12);startGame('photo');draw();assert(sees('Challenges 12/12'));leaveGame();delete state.snaps;
 startGame('photo');let g=game;document.createElement=()=>({...doc0(),getContext:()=>g0,toDataURL:()=>'data:image/png;base64,iVBORw0KGgoAAAA'});tap('Shutter');document.createElement=doc0;assert(g.done&&g.snap);tap('See it');assert.equal(panel,'snaps');assert.equal(game,null);assert(snapOf(snapPick))}
 // ---- The page: every roll, every state, every size. Locked rolls say how to open them.
 {one('Snail');openSnaps();tap('Roll 2');assert.equal(toast,'Take 3 photos from roll 1 first');assert.equal(snapRoll,0);
 for(let n of [0,3,7,12]){fill(n);if(n===12)for(let k of snapIds)state.snaps[k].name='Marmaduke & Bartholomew';every(()=>{for(let k of snapIds){if(!rollOpen(floor(snapIds.indexOf(k)/4)))continue;openSnaps(k);layout();tap(snaps[k][0]);assert.equal(snapPick,k);assert(sees(snapOf(k)?snapOf(k).name||callKind(snapOf(k).kind):wrap(snaps[k][2],156)[0]))}})}
 fill(3);assert(rollOpen(1)&&!rollOpen(2));openSnaps();tap('Take a photo');assert.equal(game?.mode,'photo');leaveGame();
 state.tanks[0].pet=null;openSnaps();tap('Take a photo');assert.equal(state.current,1);assert.equal(game?.mode,'photo');leaveGame()}
 // ---- Its tab: closed with a reason, then open, for games with and without menu records.
 for(let menus of [false,true]){one('Snail');if(menus)state.menus={open:keys(menuInfo).filter(k=>k!=='Photos'),fresh:[],news:[],at:clock-9*HR,guest:{n:3,at:clock}};state.intro={};let t=state.tanks[1];state.tanks=[state.tanks[0]];show('finds');tap('Photos tab');assert.equal(panel,'finds');assert.equal(toast,'Name two critters first');
 state.tanks.push(t);toast='';tap('Photos tab');assert.equal(toast,'Photo challenges open very soon');dismiss();state.intro={toys:clock-9*HR};state.known=['Snail','Frog'];assert.equal(introDue(),'snaps');quiet();lull=0;shopData().next=clock+9e5;draw();assert.equal(panel,'snapsnews');assert(introOpen('snaps')&&sees('Photo challenges!'));every(layout);tap('See the challenges');assert.equal(panel,'snaps');if(menus){checkMenus();assert(state.menus.open.includes('Photos'))}show('finds');tap('Photos tab');assert.equal(panel,'snaps');assert(valid(copy(state)));
 every(()=>{show('friends');layout();let x=hits.filter(h=>h.label.endsWith(' tab')).sort((a,b)=>a.x-b.x);assert.equal(x.length,5);x.forEach((h,i)=>{assert(h.w>=tw(h.label.replace(' tab',''))+5,h.label);if(i)assert(h.x>=x[i-1].x+x[i-1].w)});assert(x[4].x+x[4].w<=X+86)})}
 // One critter is not enough, and unnamed ones do not count.
 {one('Snail');state.intro={};state.tanks[1].pet.name='';assert(!snapsReady());assert.equal(introDue(),'');state.tanks[1].pet.name='Dot';assert(snapsReady())}
 // ---- The string of prints: hung, stored, and pointed to from Decor.
 {one('Snail');openCounterShop('prints');assert(sees('Photo string')&&sees('photo challenges'));every(()=>{openCounterShop('prints');layout()});for(let n of [4,9]){fill(n);unlockDecor('prints');every(()=>{scene='room';panel='';layout()});scene='home'}openCounterShop('prints');assert(has('Store'))}
 // ---- The hint: only for something that counts now, only while roll 1 is new.
 {let t=one('Snail');t.pet.name='Marmaduke123';let s=snapTip(t);assert(s[0][0].includes('would make a good photo'));assert(wrap(s[0][0],127).length<=4,s[0][0]);s[0][1]();assert.equal(game?.mode,'photo');leaveGame();fill(4);assert.equal(snapTip(t).length,0);delete state.snaps;state.intro={};assert.equal(snapTip(t).length,0)}
 // ---- Saves without it, with it, and damaged.
 {one('Snail');assert(valid(copy(state)));fill(12);assert(valid(copy(state)));state.snaps.nap.moon=true;assert(valid(copy(state)));let s=restoreWorld(copy(state));assert.equal(keys(s.snaps).length,12);for(let bad of [3,[],{nope:{}},{smile:null},{smile:{kind:'Dodo',coat:0,seed:0,at:1,name:''}},{smile:{kind:'Frog',coat:9,seed:0,at:1,name:''}},{smile:{kind:'Frog',coat:0,seed:0,at:'x',name:''}},{smile:{kind:'Frog',coat:0,seed:0,at:1}}]){let q=copy(state);q.snaps=bad;assert(!valid(q),JSON.stringify(bad))}}
 console.log('Photo challenges passed')
}
