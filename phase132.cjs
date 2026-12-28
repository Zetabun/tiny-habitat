// Run with node phase132.cjs. Saves stay readable however long tanks dry out, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
sandbox.boot=saved=>{let stored=saved,box={...sandbox,window:{},localStorage:{getItem:()=>stored,setItem:(k,v)=>{stored=v}}};delete box.boot;
 // Opened at the time it was saved. By the real clock, a neglected critter would have moved out days ago.
 let r=vm.runInNewContext('Date.now=()=>new Date(2026,11,26,12).getTime();\n'+src+'\n;save();({known:state.known.length,name:state.tanks[0]?.pet?.name,bad:storageBad})',box);return {...r,stored}};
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

 // Every time in the save, however deep, is a whole millisecond.
 const parts=(v,path='')=>v&&typeof v==='object'?Object.entries(v).flatMap(([k,x])=>parts(x,path+'.'+k)):typeof v==='number'&&v>1e11&&!Number.isInteger(v)?[path+' '+v]:[];
 // Warm, damp homes dry at awkward moments. Weeks of them stay readable, visited or not.
 const homes=[['Cricket',{soil:[1,2,3,4],grass:[1,2,3,4],twigs:[12],lamp:[13],rock:[21],dish:[40]}],['Butterfly',{soil:[1,2,3,4,5],flower:[1,2,3],grass:[4,5],lamp:[12],rock:[20],dish:[40]}],['Snail',{soil:[1,2,3,4],leaves:[1],twigs:[5],rock:[21],dish:[40]}]];
 let checks=0;
 for(let [kind,home] of homes)for(let gap of [1,7,29]){
 let t=fresh();state.coins=5000;for(let [k,at] of Object.entries(home))build(t,k,...at);for(let i of [1,2,3,4,40])build(t,'water',i);
 let p=caughtOne(kind);if(!eggFits(t,kind))build(t,'moss',5);assert(settle(t,p),kind);p.name='Pip';
 for(let d=0;d<21*24;d+=gap){clock+=gap*HR+137;tick(clock);for(let i of [1,2,3,4,40])if(!canPlace(t,'water',i)&&!t.cells[i].w){if(!left(t,'water'))buy(t,'water');place(t,'water',i,clock)}if(t.pet&&d%2){care(t,'food');care(t,'drink');care(t,'play')}
 assert.deepEqual(parts(copy(state)),[],kind+' after '+d+' hours');ok();checks++}
 }
 console.log('Whole times passed: '+checks+' saves over three weeks');
 // A save the old game could not read opens again, at startup and as an imported file.
 {let t=fresh();build(t,'soil',26,27,28,34);build(t,'leaves',27);build(t,'twigs',28);let p=caughtOne('Woodlouse');assert(settle(t,p));p.name='Pip';ok();
 let s=copy(state);s.street={...copy(shopData()),pages:[{id:4,n:clock-1000.229,kind:'Woodlouse',coat:0,story:'I found a meal.',name:'Pip'}]};s.tanks[0].tipDue=clock+.5;s.tanks[0].cells[26].w=1;s.tanks[0].cells[26].dry=clock+HR/3;s.tanks[0].pet.mind.places=[{i:27,k:'leaves',score:3,at:clock-.75}];
 assert(!valid(copy(s)),'The old check refused it');let r=boot(JSON.stringify(s));assert.equal(r.bad,false);assert.equal(r.name,'Pip');assert.equal(r.known,1);assert.deepEqual(parts(JSON.parse(r.stored)),[]);
 assert(valid(mendTimes(copy(s))));let good=copy(state);assert.deepEqual(mendTimes(copy(good)),good,'A sound save is not touched');
 // Anything really damaged is still refused and left exactly as it was.
 for(let bad of ['{"v":1','null','[]',JSON.stringify({...s,coins:-4}),JSON.stringify({...s,tanks:[{}]})]){let r=boot(bad);assert.equal(r.bad,true);assert.equal(r.stored,bad)}}
 console.log('Refused saves open again, and damaged ones are left alone')
}
