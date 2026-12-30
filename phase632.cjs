// Run with node phase632.cjs. The calmer counter: light walls, few shelves, tidy buttons, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
 const copy=o=>JSON.parse(JSON.stringify(o)),noon=new Date(2026,11,26,12).getTime();
 let clock=noon,words=[],inside=false;Date.now=()=>clock;
 const open=modalBox,paint=draw,print=txt,dice=Math.random;
 modalBox=(...a)=>{inside=true;return open(...a)};draw=()=>{inside=false;paint();inside=false};
 txt=(s,x,...rest)=>{words.push(String(s));let w=tw(String(s))*(rest[3]||1),l=rest[2]==='left'?x:rest[2]==='right'?x-w:x-w/2;if(inside)assert(l>=X-92&&l+w<=X+92,panel+' text too wide: '+s);return print(s,x,...rest)};
 function fresh(tankToo=true){clock=noon;state=blank(noon);state.muted=true;panel=tool='';scene='home';absence=game=zoom=reaction=null;watching=false;T=5;until=0;spotID=trapID=lureID=eggID=carryID=0;profileTab=0;trapDrop=-99;if(tankToo){startTank();tank().last=noon;state.coins=900;wildStock().trips=1}return tank()}
 function look(){words=[];draw();return words.join(' ')}
 const sees=s=>look().includes(s),has=l=>{draw();return hits.some(h=>h.label===l)};
 function tap(label){draw();let b=hits.find(h=>h.label===label);assert(b,label+' missing in '+panel+': '+hits.map(h=>h.label));b.fn();draw()}
 function layout(){draw();for(let b of hits)assert(b.x>=0&&b.y>=0&&b.x+b.w<=W&&b.y+b.h<=H,[innerWidth,innerHeight,scene,panel,b.label].join(' '))}
 function build(t,k,...at){for(let i of at){if(!left(t,k))assert(buy(t,k),k);assert(place(t,k,i,clock),k+' @ '+i)}}
 function caughtOne(kind,o={}){let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);entry(p);return p}
 const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
 const ok=()=>assert(valid(copy(state)),'state is valid');
 function resident(kind,o={}){let t=fresh(),p=caughtOne(kind,{name:'Fern',...o});state.wild.carrier=[];t.pet=p;if(isFish(kind)){t.water=1;if(isSea(kind))t.salt=true}t.step=8;delete p.held;p.feeds=1;p.born=clock-6*DAY;routine(t,p);initLife(p);state.ribbons=[];return t}
 const screens=[[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]],night=noon+11*HR;
 const crab='Hermit crab',near=(a,b,d=.01)=>Math.abs(a-b)<=d,day=(m,d,h=12,min=0)=>new Date(2026,m-1,d,h,min).getTime(),shoreOpen=()=>{state.known=kinds.slice(0,14);for(let a of areas)if(a.key)wildStock()[a.key]=true};
 const quiet=()=>{until=0;if(panel)dismiss();if(state.moon)state.moon.news=[];if(state.menus)state.menus.news=[];state.ribbons=[];zoom=null},every=f=>{for(let [w,h] of screens){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const check=()=>{cardsAt=-9;checkCards()},owned=()=>copy(Object.keys(state.cards?.got||{})).sort(),find=(x,y)=>hits.findLast(h=>x>=h.x&&x<h.x+h.w&&y>=h.y&&y<h.y+h.h); const asleepFrog=(o={})=>{let t=resident('Frog');clock=night;t.last=clock;Object.assign(t.pet,{name:'Pip',feeds:3,food:40,drink:40,fun:60},o);t.step=8;state.guide=false;quiet();return t};
 const nine=t=>{let d=new Date(clock);if(d.getHours()>=9)d.setDate(d.getDate()+1);d.setHours(9,0,0,0);return +d},run=(t,to)=>{for(let at=t.last+HR;at<to;at+=HR){clock=at;advance(t,at)}clock=to;advance(t,to)};
 const rows=t=>Object.fromEntries(mealRows(t).map(a=>[a.id,a])),dry=t=>t.cells.forEach(a=>{a.w=0}),awake=(kind,o={})=>{let t=resident(kind);clock=profileOf(kind).nocturnal?night:noon;t.last=clock;Object.assign(t.pet,{name:'Pip',feeds:3,food:40,drink:40,fun:60},o);t.step=8;state.guide=false;state.drunk=true;state.barrel=0;t.bag.water=0;t.cells.forEach(a=>{for(let k in a)delete a[k]});quiet();return t};
 const grow=(t,o,i=20,pct=100)=>{t.cells[i]={g:'soil',o,at:clock-DAY,growth:100,vigour:100,yieldPct:pct,w:1,dry:clock+DAY}};
 const partner=t=>{let m=caughtOne(t.pet.kind,{name:'Moss',gender:t.pet.gender==='Male'?'Female':'Male'});state.wild.carrier=[];delete m.held;m.feeds=2;m.born=clock-6*DAY;m.food=m.drink=30;routine(t,m);initLife(m);t.mate=m;return m};
 const lum=c=>{let n=parseInt(c.slice(1),16);return (n>>16)*.3+(n>>8&255)*.59+(n&255)*.11};
 // ---- Every wallpaper is light and quiet: the seam is close to the wall, the band behind the counter a little deeper.
 assert.equal(roomWalls.length,wallpapers.length);
 for(let [base,seam,band,line] of roomWalls){assert(lum(base)>170,'light '+base);assert(lum(base)-lum(seam)<20,'quiet '+seam);assert(lum(base)>lum(band)&&lum(band)>lum(line))}
 // ---- One Shop button, on the bar below, and the rest in two tidy columns. Every size, hour and decoration.
 {let t=resident('Snail');t.pet.name='Fern';quiet();
  let seen=0;for(let full of [false,true])for(let hour of [12,23]){if(full){state.heart=true;for(let k of keys(decor))unlockDecor(k)}clock=new Date(2026,11,26,hour).getTime();
   for(let style=0;style<4;style++){shopData().styles=shopData().styles.map(()=>style);every(()=>{panel='';scene='room';state.ribbons=[];let shelves=0,own=wallShelf;wallShelf=(...a)=>{shelves++;return own(...a)};layout();wallShelf=own;
    assert(shelves===2||shelves===4,'shelves '+shelves);if(panel)return;seen++;
    assert.equal(hits.filter(h=>h.label==='Shop').length,1);let at=l=>hits.find(h=>h.label===l||h.label.startsWith(l));
    for(let [l,r] of [['Supplies','Decor'],['Water ','Compost']]){let a=at(l),b=at(r);assert(a&&b,l);assert.equal(a.w,b.w);assert(abs(a.y-b.y)<=1&&a.x+a.w<=b.x)}
    assert(abs(at('Supplies').x-at('Water ').x)<=1)})}}
  assert(seen>90,'screens checked '+seen);clock=noon}
 // ---- They still go where they say, and a shut drawer says why.
 {let t=resident('Snail');t.pet.name='Fern';quiet();for(let [l,p] of [['Goals','goals'],['Book','book'],['Decor','decor'],['Compost','bin'],['Water ','barrel']]){scene='room';panel='';draw();let b=hits.find(h=>h.label.startsWith(l));b.fn();assert.equal(panel,p,l);panel=''}
  scene='room';tap('Supplies');assert.equal(scene,'home');assert(panel);dismiss();scene='room';tap('Shop');assert.equal(scene,'home');assert.equal(panel,'shop');panel='';ok();
  scene='room';state.menus={open:Object.keys(menuInfo).filter(k=>k!=='Decor'),fresh:[],news:[],at:clock};toast='';tap('Decor');assert.equal(panel,'');assert(toast.length>4);delete state.menus}
 // ---- Without a barrel yet, the counter offers one.
 {let t=resident('Snail');t.pet.name='Fern';quiet();state.noBarrel=true;scene='room';draw();tap('Get barrel');assert.equal(panel,'barrel');delete state.noBarrel;panel=''}
 console.log('Phase 63.2 calmer counter: passed')
}
