// Run with node phase46.cjs. Use the same simulation and controls shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
 const n=new Date(2026,11,26,12).getTime(),copy=a=>JSON.parse(JSON.stringify(a));
 Date.now=()=>n;
 function fresh(k='Woodlouse'){
 state=blank(n);state.muted=true;startTank();let t=tank();
 t.cells=Array.from({length:64},()=>({g:'soil',placed:n}));
 for(let [i,o] of [[9,'leaves'],[12,'log'],[33,'grass'],[34,'moss'],[37,'rock'],[45,'flower'],[61,'moss']])Object.assign(t.cells[i],{o,at:n,bud:0});
 t.cells[18].w=1;t.cells[18].dry=n+10*DAY;
 t.plan={kind:k};arrive(t,n);t.pet.name='Summer';t.pet.seed=132;t.pet.food=81;
 t.pet.drink=t.pet.fun=90;t.step=8;return t
 }
 function tap(name){draw();let h=hits.find(a=>a.label===name);assert.ok(h,name);h.fn();draw()}
 function point(x,y){return {clientX:(x+.2)*390/W,clientY:(y+.2)*844/H,button:0,pointerId:1,preventDefault(){}}}
 let t=fresh(),p=t.pet;
 for(let [time,s] of [[-DAY,'0 days old'],[0,'0 days old'],[DAY-1,'0 days old'],[DAY,'1 day old'],[4*DAY+HR,'4 days old'],[89*DAY,'89 days old']])assert.equal(ageText(p,n+time),s);
 let old=copy(state);for(let k of ['nest','restHours','meals','visits'])delete old.tanks[0].pet[k];
 assert.ok(valid(old));reset(old);t=tank();p=t.pet;assert.ok(isTile(p.nest));assert.equal(p.born,n);
 let nest=p.nest;
 for(let i of [11,11,11,47]){p.food=32;care(t,'food',i)}
 assert.equal(favourite(p),11);assert.equal(p.feeds,4);assert.ok(p.lastMeal>=n);
 let data=copy(state);assert.ok(valid(data));reset(data);t=tank();p=t.pet;assert.equal(p.nest,nest);assert.equal(favourite(p),11);
 for(let v of [[-1],[64],[0,1.5],Array(9).fill(5),'9']){let corrupt=copy(data);corrupt.tanks[0].pet.meals=v;assert.ok(!valid(corrupt))}
 let bad=copy(data);bad.tanks[0].cells[2].caps=-3;assert.ok(!valid(bad));
 p.food=15;assert.equal(memoryStop(t,p,3),11);assert.equal(doing(t,p),'Seeking food');p.food=81;
 homePrizeMet();// This home earned a reward as it opened (phase670.cjs).
 tap('Summer');tap('Habits');assert.equal(profileTab,1);tap('Locate Food spot');assert.equal(marker.index,11);assert.equal(panel,'');
 tap('Summer');assert.equal(profileTab,0);tap('Habits');tap('Locate Sleep spot');assert.equal(marker.index,nest);
 pack(t,nest);assert.notEqual(p.nest,nest);
 console.log('Age boundaries, individual memory, old saves, profile tabs, spot markers and invalid imports passed');
 for(let k of kinds.filter(k=>!['Beadlet anemone','Starfish'].includes(k))){
 t=fresh(k);p=t.pet;T=200;p.trait='Curious';
 followFinger(t,X+45,Y+31);T+=.8;let a=motion(t,false);
 assert.ok(a.following&&abs(a.x-X-45)<3&&abs(a.y-Y-31)<3,k);
 finger=null;p.trait='Lazy';followFinger(t,X+25,Y+21);assert.equal(finger,null);
 p.trait='Timid';p.bond=0;let side=motion(t).x<X?1:-1;tapGlass(t,X+70*side,Y);
 assert.ok((reaction.u-reaction.x)*side<=0);reaction=null;p.bond=9;tapGlass(t,X+70*side,Y);assert.ok((reaction.u-reaction.x)*side>0);reaction=null;
 t.bag.rock=1;assert.ok(place(t,'rock',23,n));motion(t);T+=3;assert.ok(motion(t).inspect);T+=4;assert.ok(!motion(t).inspect);
 t.chores=[];Object.assign(t.cells[29],{o:'pond',w:6});Object.assign(t.cells[30],{o:'grass'});t.cells[44].g='sand';t.cells[4].o='lamp';t.cells[2].o='rock';
 if(comfort(t)>=70){T=53*10-p.seed+1;assert.ok(motion(t).joy>0)}
 assert.ok(valid(state));
 }
 console.log('Six profiles, following, timid trust, inspection and joy passed');
 t=fresh();p=t.pet;p.trait='Curious';T=505;
 for(let [w,h] of [[320,568],[375,667],[393,852],[430,932],[852,393],[1363,936]]){
 innerWidth=w;innerHeight=h;resize();
 for(let k of kinds){
 p.kind=k;show('pet');for(profileTab of [0,1]){
 draw();for(let b of hits)assert.ok(b.x>=0&&b.x+b.w<=W&&b.y>=0&&b.y+b.h<=H,b.label);
 }dismiss()
 }
 tap('Watch');assert.equal(hits.length,1);assert.equal(hits[0].label,'Exit watch mode');
 canvas.onpointerdown(point(X,Y));T+=.15;canvas.onpointermove(point(X+31,Y));T+=.2;canvas.onpointerup(point(X+42,Y));assert.ok(watching);assert.ok(finger);
 canvas.onpointerdown(point(X,Y));canvas.onpointerup(point(X,Y));assert.ok(!watching);
 }
 tap('Watch');window.onkeydown({key:'Escape'});assert.ok(!watching);
 console.log('Watch mode, drag vs tap, keyboard exit and all profiles at six sizes passed');
 t=fresh();p=t.pet;p.born=n-3*DAY;t.cells[36].w=1;t.cells[36].dry=n+DAY*10;
 let dry=newTank(n);dry.cells[37]={o:'rock',at:n};state.slots=2;state.tanks.push(dry);
 let cost=state.coins,before=stats(t),itemCount=t.cells.filter(a=>a.o).length;
 for(let k=0;k<120;k++){
 let at=n+k*HR;succession(t,before,at,at+HR,1,k%24<10);succession(dry,stats(dry),at,at+HR,1,false)
 }
 assert.equal(t.cells.filter(a=>a.o).length,itemCount);assert.ok(t.cells[37].mossAge>6&&t.cells[18].caps>=12);
 assert.equal(dry.cells[37].mossAge,0);assert.equal(t.cells.filter(a=>a.wild>=24).length,1);
 assert.ok(t.cells.some(a=>a.trail>=2)&&t.cells.some(a=>a.litter>=6));assert.ok(p.restHours>=10);assert.equal(state.coins,cost);
 assert.equal(stats(t).green,before.green);assert.ok(valid(state));draw();
 let clone=copy(state);reset(clone);assert.ok(tank().cells[37].mossAge>6);
 let f=fresh();f.cells[36].w=1;f.cells[36].dry=n+DAY;f.last=n;advance(f,n+12*HR);assert.ok(f.cells[37].mossAge>=11.99);
 console.log('Independent offline ecology, natural blooms, trail wear, moss, mushrooms and non-interference passed')
}
