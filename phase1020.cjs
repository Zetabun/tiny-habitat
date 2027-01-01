// Phase 102: news from the wild. When pictures come, what is on them, the pages, keepsakes, old saves and broken ones.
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
 const friend=(k,name='Fern',days=9,o={})=>({name,kind:k,coat:0,gender:'Male',trait:'Calm',stats:[5,5,5,5,5],gen:0,seed:31,at:clock-days*DAY,days:12,...o});
 const half=()=>.5,told=()=>{(state.intro??={}).post=clock};
 // Every species has its own words, a place, and something to stand beside. Nothing is too long for the page.
 assert.deepEqual(keys(wildLife).filter(k=>!breedNames.includes(k)).sort(),[...kinds].sort(),'every species has a story');
 for(let k of kinds){let w=wildLife[k];assert(w.length===6&&sprites[w[1]],k);for(let s of [w[2],w[3],w[5]])assert(!/undefined|  /.test(s)&&/[.!]$/.test(s),k+s)
  for(let c of [0,1,2])for(let s of [0,1,2,3]){let q={c,s,at:clock,k:1,f:friend(k,'Bartholomew1')},line=newsWords(q);assert(!line.includes('NAME')&&wrap(line,160).length<=3,[k,line,wrap(line,160).length].join())}}
 for(let k of keys(keepsakeList)){assert(sprites[k]&&wrap(keepsakeList[k][2],160).length<=3,k);assert(!crowGifts[k]&&furnishings[k][1]===0&&giftOnly.includes(k),k);assert(sprites[k][0].length<=16,k)}
 // Nobody has gone yet: nothing is saved and nothing comes.
 shop('Snail');newsTick(clock+5*DAY);assert(!state.post,'nothing without old friends');
 // The first comes soon after the feature starts, for somebody who left a while ago.
 state.friends=[friend('Frog')];newsTick(clock,half);assert.equal(state.post.next,clock+NEWSFIRST);assert.equal(state.post.got.length,0);
 newsTick(clock+NEWSFIRST,half);let q=state.post.got[0];assert(q&&q.c===0&&q.new&&q.f.name==='Fern'&&state.friends[0].news[0]===1,'the first picture');
 assert(!('days' in q.f)&&!('news' in q.f)&&q!==state.friends[0]);assert.equal(state.post.next,clock+NEWSFIRST+32*HR,'the next is a day or so later');ok();
 // A friend who has only just gone is given time to settle in.
 shop('Snail');state.friends=[friend('Frog','New',0)];state.post={next:clock,got:[]};newsTick(clock,half);assert.equal(state.post.got.length,0);ok();
 // A long time away: three wait at most, none of them lost, and the rest come later.
 shop('Snail');state.friends=['Frog','Snail','Perch','Shanny'].map((k,i)=>friend(k,'F'+i,20+i));state.post={next:clock,got:[]};
 for(let d=0;d<40;d++){newsTick(clock+d*DAY);assert(newsWaiting().length<=NEWSWAIT,'never a pile')}ok();
 for(let d=40;d<90;d++){newsTick(clock+d*DAY);state.post.got.forEach(a=>delete a.new)}
 assert.equal(state.post.got.length,12,'everybody gets three, and no more');for(let f of state.friends)assert.deepEqual(newsOf(f).map(a=>a.c).join(),'2,1,0',f.name);assert(state.post.got.every((a,i,l)=>!i||a.at<=l[i-1].at),'newest first');ok();
 // One long jump in the clock sends at most three at once, and never crowds the next day.
 shop('Snail');state.friends=['Frog','Snail','Perch','Shanny'].map((k,i)=>friend(k,'F'+i,20));state.post={next:clock,got:[]};clock+=30*DAY;newsTick(clock);assert(state.post.got.length<=3&&state.post.next>clock-30*DAY);
 // A clock that was put back does not silence the reserve.
 shop('Snail');state.friends=[friend('Frog')];state.post={next:clock+90*DAY,got:[]};newsTick(clock,half);assert(state.post.next<=clock+2*DAY);
 // The same pace from real time, through the game's own clock.
 shop('Snail');state.friends=[friend('Frog')];clock+=HR;tick(clock);assert(state.post,'the game keeps the time');ok();

 // ---- Opening one. Coins never change; a family gives XP once, and a keepsake once.
 shop('Snail');told();state.friends=[friend('Hedgehog'),friend('Perch','Zip'),friend('Seahorse','Curl')];state.post={next:clock+9e8,got:[]};let coins=state.coins;
 newsSend(state.friends[0],clock,half);settleXP();draw();let xp=xpNow();openNews();assert.equal(panel,'news');assert(sees('A place to live')&&sees('Hedgehog'));assert.equal(xpNow(),xp,'only a family gives XP');assert.equal(newsWaiting().length,0);layout();
 newsSend(state.friends[0],clock,half);newsSend(state.friends[0],clock,half);let fam=state.post.got[0];assert(fam.c===2&&keepsakeList[fam.keep],'a family brings a keepsake');
 assert.equal(newsWaiting().at(-1).c,1,'oldest first');openNews();openNews();assert.equal(newsNow,fam);assert(sees(keepsakeList[fam.keep][0])&&sees('My supplies'));assert.equal(yardHas(fam.keep),1,'it is in My supplies');assert(!state.yard&&menuShut('Garden')!==undefined,'the garden stays as it was');assert(xpNow()>xp);assert.equal(state.coins,coins,'no coins');
 xp=xpNow();openNews(fam);assert.equal(xpNow(),xp,'once only');assert(!sees('My supplies'),'and the gift is told once');assert(newsAbout(fam.keep).startsWith('Sent by Fern.'));ok();
 // It goes in a tank and comes back out, and there is only ever the one.
 {let t=tank(),k=fam.keep,i=[...t.cells.keys()].find(i=>!canPlace(t,k,i));assert(!buy(t,k));assert(place(t,k,i,clock)&&t.cells[i].picked);assert.equal(yardHas(k),0);ok();let j=[...t.cells.keys()].find(j=>j!==i&&!t.cells[j].o);assert(!place(t,k,j,clock),'only one');returnGathered(k);delete t.cells[i].o;delete t.cells[i].picked;assert.equal(yardHas(k),1);selected=k;openSupplies(k);assert(!sees('from your garden'));assert(!state.yard);yard();show('gathered');assert(!sees('x1'),'not in the garden basket');delete state.yard;panel='';ok()}
 // Each keepsake is found once, and suits where its sender lives.
 for(let i=0;i<40;i++)for(let k of ['Hedgehog','Perch','Seahorse'])newsSend({...friend(k,'X'+i),news:[2,clock]},clock);
 let gifts=state.post.got.map(a=>a.keep).filter(Boolean);assert.equal(new Set(gifts).size,gifts.length);assert.equal(gifts.length,keys(keepsakeList).length,'all of them turn up');
 for(let a of state.post.got)if(a.keep){let w=keepsakeList[a.keep][1];assert(w==='any'||w===(isSea(a.f.kind)?'sea':isFish(a.f.kind)?'fresh':'land'),a.f.kind+a.keep)}
 assert(keys(keepsakeList).length===8);for(let a of state.post.got)delete a.new;ok();
 let wanted=kinds.map(k=>{let t=home(k,'A');return JSON.stringify([bayFit(t),preferences(t.pet)])}).join();
 // No shop sells one, no critter needs one, and there is nothing to be had for giving it back.
 for(let k of keys(keepsakeList)){assert(!stock[k][1]&&gathered.includes(k));assert(!wanted.includes('"'+k+'"'),k)}

 // ---- Pages at every size.
 const pages=()=>{
  shop('Snail');told();let l=['Frog','Hedgehog','Perch','Slow worm'];state.friends=l.map((k,i)=>friend(k,i===1?'Bartholomew1':'F'+i,20,i===1?{moonlit:true}:{}));state.post={next:clock+9e8,got:[]};
  for(let f of state.friends)for(let i=0;i<3;i++)newsSend(f,clock-DAY*(3-i),half);state.post.got.forEach((a,i)=>{if(i>1)delete a.new});
  show('postnews');layout();assert(sees('News from the wild!'));newsAlbum();layout();assert(has('New 2')||hits.some(h=>h.label.startsWith('New')));newsPage=1;layout();newsPage=0;
  newsAlbum(state.friends[1]);layout();assert(sees('whole story'));state.friends[2].news=[1,clock];state.post.got=state.post.got.filter(a=>a.f.kind!=='Perch'||!a.c);newsAlbum(state.friends[2]);layout();assert(sees('?')&&sees('Nothing is missed'));
  friendPage=0;show('friends');layout();assert(has('News of Bartholomew1')&&has('News from the wild')&&has('Family trees'));tap('News of Bartholomew1');assert.equal(panel,'newsbook');
  for(let a of state.post.got.slice(0,12)){openNews(a);layout()}
  tap('Keep a picture');layout();assert(sees('Bartholomew1')||sees('F0'))
 };
 every(pages);
 // Nothing to show is explained.
 shop('Snail');newsAlbum();assert(sees('Release a grown critter'));layout();state.friends=[friend('Frog')];assert(sees('before long'));
 // Every picture can be drawn, big and small, in every season. A winter sleeper is asleep, and a family has small ones in it.
 for(let k of kinds)for(let c of [0,1,2])for(let s of [0,1,2,3])for(let w of [160,74]){let naps=[],small=0;const op=petSprite;petSprite=(p,x,y,z,f,sw,nap)=>{naps.push(!!nap);if(p.born)small++;return op(p,x,y,z,f,sw,nap)};try{newsArt({c,s,at:clock+c,k:1,f:friend(k,'A',9,{coat:3,moonlit:s===1})},10,10,w,w===160?102:46)}finally{petSprite=op}
  assert.equal(naps.includes(true),c===1&&s===3&&wildLife[k][4],k+c+s);if(c===2)assert(small>=2,k+w)}
 state.calm=true;newsArt({c:1,s:3,at:clock,k:1,f:friend('Snail')},10,10,160,102);state.calm=false;

 // ---- How a player hears about it.
 shop('Snail');assert(!newsTip().length);state.friends=[friend('Frog')];state.post={next:clock+9e8,got:[]};newsSend(state.friends[0],clock,half);assert(newsReady(),'the introduction is ready');assert(!newsTip().length&&!navCalls().has('Friends'),'nothing is said before it');
 told();assert(newsTip()[0][0].includes('Fern'));assert(navCalls().has('Friends'));newsTip()[0][1]();assert.equal(panel,'news');assert(!newsTip().length&&!navCalls().has('Friends'));
 // Practice never sends any.
 shop('Snail');state.friends=[friend('Frog')];practice={};newsTick(clock+DAY);assert(!state.post);practice=null;

 // ---- Saves. An older one has none of this, and a broken one is refused.
 shop('Snail');state.friends=[friend('Frog')];ok();state.post={next:clock,got:[]};newsSend(state.friends[0],clock,half);state.post.keeps={antler:{name:'Fern',at:clock}};ok();
 const bad=f=>{let s=copy(state);f(s);assert(!valid(s),String(f))};
 for(let f of [s=>s.post=5,s=>s.post.next='x',s=>s.post.got=3,s=>s.post.got[0].c=3,s=>s.post.got[0].s=9,s=>s.post.got[0].f.kind='Dragon',s=>s.post.got[0].f.stats=[1],s=>s.post.got[0].keep='worm',s=>s.post.got[0].f=null,s=>s.post.keeps={worm:{name:'a',at:1}},s=>s.post.keeps={antler:3},s=>s.post.own={worm:1},s=>s.post.own={antler:-1},s=>s.friends[0].news=[4,1],s=>s.friends='x',s=>s.friends=[null],s=>s.friends[0].news='x',s=>s.post.got=Array(NEWSMAX+1).fill(s.post.got[0])])bad(f);
 console.log('Phase 102 passed')
}
