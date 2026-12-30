// Run with node phase671.cjs. Tanks on the shop floor: critters and plants in proportion, water for fish, and small badges.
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
 const copy=o=>JSON.parse(JSON.stringify(o)),quiet=()=>{panel=tool='';until=0;zoom=null;scene='home';state.ribbons=[];lull=clock+59000;if(state.moon)state.moon.news=[];if(state.cards)state.cards.news=[]};
 function home(k,big=false,mate=false){
  let t=newTank(clock,big?120:64);if(isFish(k)){t.water=1;if(isSea(k))t.salt=true}t.cells=t.cells.map(()=>isFish(k)?{}:{g:'soil'});let p=makePet({...rollCritter(k),grown:true},clock-9*DAY);p.name='Moss';p.feeds=4;t.pet=p;t.ever=true;t.step=8;routine(t,p);initLife(p);
  if(mate){t.mate=makePet({...rollCritter(k),grown:true},clock-9*DAY);t.mate.name='Fern';t.mate.feeds=3;routine(t,t.mate);initLife(t.mate)}return t}
 function player(list){clock=noon;state=blank(clock);state.muted=true;state.keeper={name:'Robin',man:true};state.slots=6;state.known=kinds.slice();state.tanks=list;state.current=0;state.homes={news:[]};game=null;absence=null;watching=false;T=5;quiet()}
 // ---- Nobody fills more than a third of a common tank, and everyone stays inside the glass, awake, asleep and in pairs.
 player([home('Snail')]);changeView('floor');quiet();scene='floor';draw();assert.equal(grain,2,'The shop floor uses the finer canvas');
 {let drawn=[],old=petSprite,plants=[],oldSpr=spr;petSprite=(p,x,y,s,...a)=>{drawn.push([p,x,y,s,fineness]);return old(p,x,y,s,...a)};
 spr=(id,x,y,s=1,...a)=>{plants.push([id,x,y,s]);return oldSpr(id,x,y,s,...a)};
 for(let k of kinds)for(let [w,h] of [[29,30],[29,20],[46,38]])for(let hour of [13,23]){let t=home(k,w>40,true);clock=new Date(2026,6,8,hour).getTime();
  for(let i=0;i<14;i++){T+=1.7;drawn=[];sideTank(t,100,200,w,h);assert.equal(drawn.length,2,k);
   for(let [p,x,y,s,f] of drawn){let rows=sprites[idOf(p)],wide=max(...rows.map(r=>r.length))*s,tall=rows.length*s;assert.equal(s,.5);assert.equal(f,2);assert(wide<=(w-4)*.55,k+' is '+wide+' wide in '+(w-4));assert(x-wide/2>=101&&x+wide/2<=99+w+1,k+' leaves the side '+x);assert(y-tall/2>=205&&y+tall/2<=200+h+1,[k,hour,w,h,y,tall].join(' '))}}}
 // ---- What grows in a tank stands in its own place, one of each kind first.
 clock=noon;{let t=home('Frog');for(let i=0;i<20;i++)t.cells[i]={g:'soil',o:'grass',at:clock};t.cells[63]={g:'soil',o:'log',at:clock};t.cells[56]={g:'soil',o:'rock',at:clock};
 let l=sidePlants(t,8);assert.equal(l.length,8);assert(l.includes(63)&&l.includes(56),'One of each kind');assert.equal([...l].sort((a,b)=>a-b).join(),l.join(),'Back row first');
 plants=[];sideTank(t,100,200,29,30);let log=plants.find(a=>a[0]==='log'),rock=plants.find(a=>a[0]==='rock');assert(log[1]>rock[1]+15,'Left and right as in the tank');assert(plants.filter(a=>['log','rock','grass'].includes(a[0])).every(a=>a[3]===.5))}
 // ---- A fish tank has water and its fish swim above the bed.
 {let t=home('Minnow'),inks=[],old=rect;rect=(x,y,w,h,c)=>{inks.push(c);return old(x,y,w,h,c)};sideTank(t,100,200,29,30);assert(inks.includes('#8fd0d6')&&inks.includes('#d9f3ea'));assert(!inks.includes('#6b4230'),'No soil');inks=[];sideTank(home('Snail'),100,200,29,30);assert(!inks.includes('#8fd0d6'));rect=old}
 // ---- Empty tanks, ponds and every size draw too.
 for(let t of [newTank(clock),newTank(clock,120),Object.assign(newTank(clock),{water:1})]){sideTank(t,100,200,29,30);sideTank(t,100,200,46,38)}
 petSprite=old;spr=oldSpr}
 player(['Snail','Minnow','Butterfly','Hedgehog'].map(k=>home(k)));every(()=>{scene='floor';panel='';layout()});scene='home';draw();assert.equal(grain,2);scene='room';draw();assert.equal(grain,1);
 // ---- The Field book settles its tab before it chooses its height.
 player([home('Snail')]);state.known=['Snail'];assert(!bookTabs().some(a=>a[1]===3));tab=3;let made=[],oldBox=modalBox;modalBox=(h,s)=>{made.push(h);return oldBox(h,s)};show('book');tab=3;draw();assert.equal(tab,0);assert.equal(made.at(-1),322);modalBox=oldBox;
 console.log('Tanks on the shop floor passed')
}
