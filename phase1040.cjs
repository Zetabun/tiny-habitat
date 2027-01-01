// Phase 104: three newcomers who call once the first stories are told, with stories, requests and gifts of their own.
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
 // So many of the first six stories are finished, in a shop where everything asked for can be done.
 const told=n=>{shop('Snail','Hedgehog');let s=shopData();s.regulars=[9,9,9,9,9,9];s.yarn={n:[0,1,2,3,4,5].map(i=>i<n?4:1),r:[0,1,2,3,4,5].map(i=>i<n?[0,1,0,1]:[0]),at:[1,2,3,4,5,6],ok:[0,1,2,3,4,5].filter(i=>i<n)};s.served=0;s.next=0;s.day=dateKey(clock);state.intro={};visitResult=null;return s};
 const names9=locals.map(a=>a[0]);assert.equal(locals.length,9);assert.equal(yarns.length,9);assert.equal(giftKeys.length,9);yarns.forEach((q,i)=>assert.equal(giftKeys[i],q.gift));
 assert.equal(looks[KEEPER].id,'mabel');assert.equal(looks[ELLIS].id,'ellis');[6,7,8].forEach((i,k)=>assert.equal(looks[i].id,['otis','pia','nell'][k]));
 // ---- Nobody new before three stories are finished, and never in practice.
 for(let n of [0,1,2]){let s=told(n);assert(!faceReady());assert.equal(s.regulars.length,6);assert(!intros.faces[0]());assert.equal(welcomeFace(),-1);ok()}
 {let s=told(3);practice=true;assert(!faceReady());practice=false}
 // ---- The page comes once, brings Otis, and Otis is next at the counter.
 {let s=told(3),turn=s.turn;assert(intros.faces[0]());openIntro('faces');assert.equal(panel,'facesnews');every(layout);assert(sees('Otis'));assert.equal(s.regulars.length,7);assert.equal(s.yarn.n.length,7);assert(s.turn>=turn&&s.turn<turn+7);ok();assert(!intros.faces[0]());
 tap('Meet Otis');assert.equal(scene,'room');assert.equal(panel,'visitor');assert(sees('Bus driver'));every(layout);assert.equal(caller(),6)}
 // ---- Everybody gets a turn, whatever the number of regulars.
 for(let n of [6,7,8,9]){let s=told(6);widen(s,n);let met=new Set;for(let i=0;i<n;i++){met.add(caller());s.turn++}assert.equal(met.size,n);ok()}
 // ---- The others follow one at a time: after enough stories, and once the last newcomer has told a chapter.
 {let s=told(6);welcomeFace();assert.equal(s.regulars.length,7);laterFace();assert.equal(s.regulars.length,7);assert(faceWait(7).includes('chapter 1 from Otis'));assert(faceWait(8).includes('Meet Pia'));
 const hear=id=>{let n=s.yarn.n[id];s.regulars[id]=max(s.regulars[id],YARNAT[n],s.yarn.at[id]+1);if(n===2&&!s.yarn.ok.includes(id))s.yarn.ok.push(id);assert(yarnReady(id),id+' '+n);openYarn(id);assert.equal(panel,'yarn');every(layout);let l=yarns[id].parts[n][2];tap(l[n%2]);assert.equal(s.yarn.n[id],n+1);every(layout);ok();dismiss()};
 hear(6);assert.equal(s.regulars.length,8);hear(7);assert.equal(s.regulars.length,9);laterFace();assert.equal(s.regulars.length,9);
 for(let id of [6,7,8])while(s.yarn.n[id]<4)hear(id);
 // Each gift is owned once its story is over, can be put out, and leads back to the story.
 for(let id of [6,7,8]){let k=yarns[id].gift;assert.equal(pieceOwned(k),1,k);openRegular(id);every(layout);openYarn(id,3);tap('Place it');assert(onShow(k)||arranging,k);arranging=null;dismiss();for(let d of [1,-1]){drawn(()=>giftArt(k,90,90,d))}}ok()}
 {let s=told(3);welcomeFace();s.yarn.n[6]=1;s.yarn.r[6]=[0];assert(!faceReady());assert(faceWait(7).includes('Finish 1 more'));s.yarn.n[3]=4;s.yarn.r[3]=[0,0,0,0];assert(faceReady())}
 // ---- No chapter runs into its buttons, with either reply.
 {let s=told(6);widen(s,9);for(let id of [6,7,8])for(let n=0;n<4;n++)for(let r of [0,1])for(let done of [0,1]){s.regulars[id]=9;s.yarn.n[id]=n+done;s.yarn.r[id]=Array(n+done).fill(r);s.yarn.at[id]=0;s.yarn.ok=[id];yarnID=id;yarnPart=n;panel='yarn';every(()=>{let y=0,om=modalBox;modalBox=(...a)=>y=om(...a);let end;try{end=yarnView()}finally{modalBox=om}assert(end<=y+(done?276:236),[id,n,r,done,end-y].join());layout()})}}
 // ---- Their favours count what they say.
 {let s=told(6);let f=i=>yarns[i].favour[3]();state.reserve=null;assert.equal(f(6),0);state.reserve=newReserve(clock);state.reserve.homes={Frog:2,Snail:1};assert.equal(f(6),3);state.known=['Snail'];assert.equal(f(7),0);state.known.push('Hedgehog');assert.equal(f(7),1);shop('Snail');let n=f(8);home('Hedgehog');shop('Hedgehog');assert.equal(f(8),1)}
 // ---- What they ask for: always answerable, with one right answer, and paid like the rest.
 for(let k of kinds){shop(k);let t=state.tanks[0];if(!t)continue;let s=shopData();s.regulars=Array(9).fill(3);for(let id of [6,7])for(let n=0;n<3;n++){s.regulars[id]=n;let j=jobFor(id,t);assert(j.ok);assert(j.options.length>=2&&j.options.length<=3,k+id+n);assert.equal(new Set(j.options).size,j.options.length);assert.equal(j.options.filter(a=>a===j.answer).length,1);assert(cluePages[j.look]);if(j.goal.includes('How warm'))assert.equal(j.answer,rangeText(k,t.pet))}let j=jobFor(8,t);assert(!j.options.length);assert.equal(j.ok,comfort(t,stats(t))>=65&&t.pet.health>=60)}
 {let s=told(6),oc=comfort;widen(s,9);for(let id of [6,7,8]){comfort=id===8?()=>50:oc;if(id===8){while(s.turn%9!==8)s.turn++;s.next=0;visitResult=null;scene='room';meetCustomer();assert(sees('65% comfort')&&has('Visit bay to prepare'));every(layout);comfort=()=>90}while(s.turn%9!==id)s.turn++;s.next=0;s.served=0;visitResult=null;scene='room';meetCustomer();every(layout);let t=state.tanks[browsingBay],j=jobFor(id,t),c=state.coins;if(j.options.length){let bad=j.options.find(a=>a!==j.answer);tap(bad);assert.equal(state.coins,c);tap(j.answer)}else tap(j.action);assert(state.coins>c&&state.coins-c<=30,locals[id][0]+' '+(state.coins-c));assert.equal(s.regulars[id],1);every(layout);ok();
 if(j.look==='warm'){visitResult=null;s.turn+=8;s.next=0}dismiss()}comfort=oc;
 // The clue about warmth opens the temperature, and goes back to the visitor.
 s.regulars[6]=2;while(s.turn%9!==6)s.turn++;s.next=0;visitResult=null;scene='room';meetCustomer();assert(sees('How warm'));tap('Find a clue');assert.equal(panel,'climate');goBack();assert.equal(panel,'visitor');assert.equal(scene,'room');dismiss()}
 // ---- The book has a second page, which says what each is waiting for.
 {let s=told(1);facePage=0;show('regulars');every(layout);tap('New faces');every(layout);assert(sees('Finish 2 more stories'));tap('The first six');welcomeFace();s=told(0);facePage=0;show('regulars');assert(!has('New faces'));dismiss()}
 // ---- Saves. Six is still fine, and so is anything up to nine, as long as the story keeps the same length.
 {let s=told(6);ok();let a=copy(state);for(let n of [7,8,9]){widen(s,n);ok();assert.deepEqual(copy(restoreWorld(copy(state)).street.regulars).length,n)}
 for(let f of [d=>d.regulars.push(0),d=>d.regulars.pop(),d=>{d.regulars=[1,2,3]},d=>d.yarn.n.pop(),d=>{d.yarn.r=5},d=>{d.regulars='x'},d=>d.yarn.ok.push(9)]){let b=copy(state);f(b.street);assert(!valid(b),f+'')}a.street.yarn.ok=[6];assert(!valid(a),'nobody six yet')}
 // ---- They walk the shop floor too, and the keeper is still the keeper.
 {let s=told(6);widen(s,9);s.regulars=Array(9).fill(2);let seen=new Set;for(let i=0;i<90;i++){let b=browser(clock+i*6e5);if(b)seen.add(b.id)}assert(seen.has(6)||seen.has(7)||seen.has(8));openFloor();folk=[];draw();assert(folk.some(f=>f.id===KEEPER&&f.room===roomID));every(layout)}
 console.log('Phase 104 passed')
}
