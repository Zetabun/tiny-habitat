// Run with node phase131.cjs. The redrawn shop counter, using the script shipped in index.html.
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
 // A steady home: food, drink, health and chores are kept perfect, so only time and pairs matter.
 function spoil(t){for(let p of [t.pet,t.mate])if(p){p.food=p.drink=p.fun=90;p.health=100}t.chores=[];t.soiling=0;for(let a of t.cells)if(a.w)a.dry=clock+9*DAY}
 function hours(t,h){for(let i=0;i<h;i++){spoil(t);clock+=HR;advance(t,clock)}state.ribbons=[]}
 function pairHome(o={},q={}){
 let t=fresh();build(t,'soil',26,27,28,34);build(t,'leaves',27);build(t,'twigs',28);build(t,'nest',12);
 let a=caughtOne('Woodlouse',{gender:'Male',...o}),b=caughtOne('Woodlouse',{gender:'Female',...q});assert(settle(t,a));a.name='Pip';assert(settle(t,b));b.name='Fern';a.feeds=b.feeds=1;t.step=8;return t
 }
 const sizes=[[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]],spec=k=>helperInfo.find(q=>q[0]===k);
 const snap=()=>JSON.stringify(roomNow().items);
 // A real drag, through the same handlers a finger uses.
 function drag(label,dx,dy,cancel=false){
 draw();let h=hits.find(h=>h.label===label);assert(h,label);let ex=(x,y)=>({pointerId:1,button:0,preventDefault(){},clientX:(x+.5)*390/W,clientY:(y+.5)*844/H});
 let sx=h.x+floor(h.w/2),sy=h.y+floor(h.h/2);
 // Press somewhere on the piece that nothing else covers.
 for(let y=h.y;y<h.y+h.h;y++)for(let x=h.x;x<h.x+h.w;x++)if(find(x,y)===h){sx=x;sy=y}
 canvas.onpointerdown(ex(sx,sy));canvas.onpointermove(ex(sx+dx/2,sy+dy/2));canvas.onpointermove(ex(sx+dx,sy+dy));if(cancel)canvas.onpointercancel();else canvas.onpointerup(ex(sx+dx,sy+dy))
 }

 const places={Goals:'goals',Book:'book',Supplies:'crate',Decor:'decor',Compost:'bin','Talk to Mabel':'goals','My shop':'front'},all=[...keys(places),'Water 0/3','Buy','Shop','Bays','Shop floor','Habitat'];
 const setHour=h=>{clock=new Date(2026,11,26,h,5).getTime();while(raining()!==wet)clock+=24*HR};let wet=false,views=0;
 // Every button opens its own screen, with a tank and without one.
 fresh();visitCounter();for(let l of all)assert(has(l),l+' is on the counter');
 for(let l in places){visitCounter();tap(l);assert.equal(panel,places[l],l)}
 visitCounter();tap('Water 0/3');assert.equal(panel,'barrel');visitCounter();tap('Buy');assert.equal(scene,'home');assert(panel);
 for(let [l,where] of [['Bays','bays'],['Habitat','home'],['Shop floor','floor']]){visitCounter();tap(l);assert.equal(scene,where,l);dismiss();zoom=null}
 fresh(false);visitCounter();for(let l of ['Supplies','Buy','Compost']){toast='';tap(l);assert.equal(toast,'Buy a tank first');assert.equal(scene,'room')}
 // Every size, time of day, weather, finish and decoration. Only Mabel shares her space with anything.
 const styleCount=shopData().styles.length;
 for(let [w,h] of sizes){innerWidth=w;innerHeight=h;resize();
 for(let hour of [6,12,18,23])for(wet of [false,true])for(let style=0;style<4;style++){
 fresh();state.barrel=style;setHour(hour);shopData().styles=Array(styleCount).fill(style);shopData().name=['Fern','Willow Cottage','WWWWWWWWWWWWWW','Mosswood'][style];
 if(style%2){state.heart=true;for(let k of keys(decor))unlockDecor(k)}
 visitCounter();T=hour+style*1.3;inside=false;layout();views++;assert(words.includes('Mabel'));
 let a=hits.filter(b=>['Goals','Book','Supplies','Decor','Compost','Buy','Shop','Shop floor','My shop','Habitat','Care','Map','Bays','More'].includes(b.label)||b.label.startsWith('Water'));assert.equal(a.length,a.some(b=>b.label==='My shop')?16:15);
 for(let i=0;i<a.length;i++){let c=a[i];assert.equal(find(c.x+floor(c.w/2),c.y+c.h-6),c,c.label+' can be tapped');
 for(let d of a.slice(i+1))assert(c.x+c.w<=d.x||d.x+d.w<=c.x||c.y+c.h<=d.y+8||d.y+d.h<=c.y+8,[w,h,c.label,d.label].join(' '))}
 }}
 // An empty, part full and full barrel all draw.
 innerWidth=390;innerHeight=844;resize();for(let n of [0,1,3]){fresh();state.barrel=n;visitCounter();assert(sees('Water '+n+'/3'));ok()}
 console.log('Counter checks passed: every button, '+views+' views at seven sizes, weather, finishes and decorations.')
}
