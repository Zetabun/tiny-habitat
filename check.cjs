// Run with node check.cjs. Use the same simulation and controls shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
 let n=new Date(2026,11,26,12,0).getTime();Date.now=()=>n;
 function caughtOne(kind,o={}){let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,grown:false,aged:0,...o},now());p.held=now();(wildStock().carrier??=[]).push(p);return p}
 function fresh(){state=blank(n);startTank();let t=tank();t.last=n;return t}
 function build(t,k,...a){for(let i of a){if(!left(t,k))assert.ok(buy(t,k),k);assert.ok(place(t,k,i,n),k+' @ '+i);assert.ok(valid(state))}}
 for(let [name,price,list] of [
 ['Woodlouse',44,[['soil',0],['leaves',0],['twigs',1]]],
 ['Snail',44,[['soil',0,1,2,3],['leaves',0],['water',0,1,2,3]]],
 ['Cricket',52,[['soil',0,1],['grass',0,1],['twigs',2]]],
 ['Ladybird',74,[['soil',0,1],['grass',0,1],['flower',4],['dish',2],['water',2]]],
 ['Frog',83,[['pond',0],['log',2],['soil',3,4,5,6],['water',0,1,8,9,0,0,3,4,5,6]]],
 ['Sand lizard',100,[['sand',0,1,2,3],['rock',1,2],['lamp',3]]]
 ]){
 let t=fresh();for(let [k,...a] of list)build(t,k,...a);
 assert.ok(100-state.coins<=price);console.log(name,100-state.coins);
 advance(t,n+41000);assert.ok(!t.pet&&!t.plan,'Nobody moves in without being caught');assert.ok(settle(t,caughtOne(name),n+41000));assert.equal(t.pet.kind,name);discover(name);
 assert.ok(valid(JSON.parse(JSON.stringify(state))));assert.equal(state.known.length,1);
 t.pet.name='Fern';care(t,'food');care(t,'play');care(t,'drink');assert.ok(t.chores.length);clean(t,0);
 let target=t.cells.map(a=>a.w||0);for(let i=1;i<=48;i++){let at=n+3*HR*i;tick(at);target.forEach((w,j)=>{while((t.cells[j].w||0)<w){if(!left(t,'water'))assert.ok(buy(t,'water'));assert.ok(place(t,'water',j,at))}});assert.ok(t.pet);care(t,'food');care(t,'play');care(t,'drink');while(t.chores.length)clean(t,0)}
 assert.ok(state.awards.includes('Settled in'));assert.ok(valid(state));
 advance(t,n+8*DAY+12*HR);assert.ok(t.pet,name+' stays through two and a half days alone');advance(t,n+14*DAY);assert.ok(!t.pet&&t.gone&&t.note)
 }
 let t=fresh();build(t,'soil',1,2);build(t,'water',1,2);assert.equal(stats(t).moist,1);build(t,'leaves',1);assert.equal(stats(t).moist,2);build(t,'water',1);assert.equal(stats(t).mud,1);
 while(t.history.length)undo(t);assert.equal(state.coins,80);assert.equal(stats(t).soil,0);
 build(t,'pond',1);assert.ok(canPlace(t,'log',10));build(t,'water',10);pack(t,9);assert.equal(t.bag.water,8);assert.ok(!canPlace(t,'pond',1));
 build(t,'soil',2);build(t,'water',2);advance(t,n+25*HR);assert.equal(stats(t).damp,0);
 tick(n+25*HR);assert.equal(state.barrel,3);
 t=fresh();build(t,'soil',1);build(t,'leaves',1);build(t,'twigs',2);
 assert.ok(settle(t,caughtOne('Woodlouse'),n));advance(t,n+HR);t.last=n+9*HR;t.pet.food=90;advance(t,n+21*HR);assert.equal(t.pet.food,90);
 for(let [w,h] of [[390,844],[375,667],[430,932],[1363,936],[320,568]]){
 innerWidth=w;innerHeight=h;resize();
 for(let id of ['home','bays']){scene=id;for(let p of ['','settings','shop','crate','care','stats','pet','book']){panel=p;for(tab=0;tab<=(p==='book'?2:1);tab++){draw();for(let b of hits)assert.ok(b.x>=0&&b.y>=0&&b.x+b.w<=W&&b.y+b.h<=H,p+'/'+b.label)}}}
 }
 console.log('Care, overnight sleep, departure, mixing, undo, storage, evaporation and view bounds passed')
}
