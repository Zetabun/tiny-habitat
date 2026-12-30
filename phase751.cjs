// Run with node phase751.cjs. Real finger gestures: moving an item, and dragging, swiping and cancelling at random. Also how often the small tanks are painted.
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
 function shop(...list){clock=noon;state=blank(clock);state.muted=true;state.coins=300;state.keeper={name:'Robin',man:true};state.slots=6;state.known=['Snail','Frog','Hedgehog','Cricket','Gecko','Perch','Minnow','Toad'];state.temps=2;delete state.menus;state.wild={...wildStock(),trips:9};state.homes={news:[]};shopData().regulars=[1,1,1,0,0,0];shopData().next=clock+9e5;state.intro={toys:clock,snaps:clock,fair:clock,sets:clock};for(let [i,k] of list.entries())state.tanks.push(home(k,['Moss','Dot','Nutmeg','Pip','Bartholomew1'][i]));game=absence=practice=null;watching=false;T=5;coinSpot=null;sliding=null;quiet();return state.tanks[0]}
 const ev=(x,y,id=1)=>({pointerId:id,button:0,pointerType:'touch',preventDefault(){},clientX:(x+.5)*innerWidth/W,clientY:(y+.5)*innerHeight/H});
 // ---- Moving an item: the hint, and everything drawn after it, stays while the finger is over any tile.
 for(let kind of ['Hedgehog','Perch']){let t=shop(kind),k=kind==='Perch'?'pondweed':'log',at=kind==='Perch'?50:20;t.cells[at].o=k;if(!t.water)t.cells[at].g='soil';ok();relocating={i:at,k};tool='move';draw();let all=hits.map(h=>h.label);assert(all.includes('Cancel'));
 for(let h of ['Cancel',...all.filter(l=>/^(Shop|Care|Map|Book|Bays|More)$/.test(l))])assert(all.includes(h));let A=area(t);canvas.onpointerdown(ev(A.l+A.w/2,A.top+A.h/2));
 for(let x=A.l+4;x<A.l+A.w;x+=14)for(let y=A.top+4;y<A.top+A.h;y+=14){canvas.onpointermove(ev(x,y));let s=look();assert(/Release to move|Pick a different|Try a green|move|tile|only|need|here/i.test(s));assert.deepEqual(hits.map(h=>h.label).filter(l=>!/ [A-H]\d$/.test(l)).length>0,true);assert(hits.some(h=>h.label==='Cancel'));assert.equal(hits.some(h=>h.label==='More'),all.includes('More'))}
 canvas.onpointercancel();tap('Cancel');assert.equal(tool,'');assert.equal(relocating,null);assert.equal(t.cells[at].o,k);ok()}console.log('Moving an item passed');
 // ---- A full shelf paints its small tanks in turns, and each one still 8 times a second.
 {shop('Snail','Frog','Hedgehog','Cricket','Gecko','Toad');let n=0,most=0,total=0,real=paintHabitat;paintHabitat=(...a)=>{n++;return real(...a)};changeView('bays');zoom=null;for(let i=0;i<9;i++){T+=.04;draw()}for(let i=0;i<100;i++){n=0;T+=.04;draw();most=max(most,n);total+=n}paintHabitat=real;
 assert(most<=3,'At most '+most+' in one frame');assert(total>=6*28&&total<=6*34,'In four seconds: '+total);quiet();console.log('Shelf in turns passed')}
 // ---- Gestures at random. The order is always the same, and the save is checked after every one.
 {let seed=7;const rnd=n=>{seed=(seed*16807+11)%2147483647;return seed%n},dice=Math.random;let ds=99;Math.random=()=>{ds=(ds*48271)%2147483647;return ds/2147483647};
 shop('Snail','Frog','Perch','Gecko');state.coins=4000;state.xp=starXP(12);state.tanks[1].cells[33].o='log';interiorData();state.interior.rooms.push({paper:5,floor:4,items:[]});state.interior.rooms[0].wide=2;let log=[],moved=0;
 const steps=800;for(let i=0;i<steps;i++){
  if(i%150===0){let q=[[320,568],[390,844],[844,390],[1363,936]][i/150%4];innerWidth=q[0];innerHeight=q[1];resize()}
  if(i%25===0){let go=[()=>{scene='home';state.current=rnd(4)},()=>openFloor(),()=>{openFloor();startArranging()},()=>changeView('bays'),()=>{scene='home';tool='soil'},()=>openYard(),()=>visitCounter(),()=>{scene='home';state.current=1;relocating={i:33,k:state.tanks[1].cells[33].o};if(relocating.k)tool='move';else relocating=null}][i/25%8];panel='';tool='';relocating=null;arranging=null;game=null;watching=false;zoom=null;go();if(panel&&rnd(2))panel=''}
  T+=.05+rnd(9)/10;clock+=200+rnd(3000);if(i%60===59)tick(clock);until=0;draw();let list=hits.filter(h=>h.fn&&!/New game|Start over|Erase/i.test(h.label)),d=list.filter(h=>h.drag&&h.drag!=='button'),f=d.length&&rnd(3)?d[rnd(d.length)]:list[rnd(list.length)];if(!f)continue;
  let lim=(v,m)=>max(0,min(m-1,v)),x=lim(f.x+rnd(max(1,f.w)),W),y=lim(f.y+rnd(max(1,f.h)),H),flat=rnd(2),way=rnd(2)?1:-1;log.push((panel||scene)+': '+f.label);
  try{canvas.onpointerdown(ev(x,y));for(let j=0,n=rnd(8);j<n;j++){moved++;x=lim(x+(flat?way*(8+rnd(30)):rnd(81)-40),W);y=lim(y+(flat?rnd(7)-3:rnd(81)-40),H);canvas.onpointermove(ev(x,y));if(rnd(3)===0){T+=.05;clock+=40+rnd(400);draw()}}
  if(rnd(12)===0){canvas.onpointerdown(ev(rnd(W),rnd(H),2));canvas.onpointerup(ev(1,1,2))}if(rnd(9)===0)canvas.onpointercancel(ev(x,y));else canvas.onpointerup(ev(x,y));
  if(rnd(20)===0)window.onkeydown({key:['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Escape','Enter'][rnd(6)],preventDefault(){}});draw()}catch(e){e.message+=' after '+log.slice(-5).join(' > ');throw e}
  assert(!down,'The finger is up again after '+log.at(-1));assert(state.coins>=0);assert(state.tanks[state.current],'A tank is in view');if(i%3===0)assert(valid(copy(state)),'The save is good after '+log.slice(-4).join(' > '))
 }
 Math.random=dice;assert(moved>steps*2);console.log(steps+' gestures passed')}
 console.log('Phase 75.1 passed')
}
