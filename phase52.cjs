// Run with node phase52.cjs. Use the same simulation and controls shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
 const n=new Date(2026,11,26,12).getTime(),copy=o=>JSON.parse(JSON.stringify(o));
 let clock=n,words=[];Date.now=()=>clock;
 // Measure only what is drawn on the open panel, not the shop behind it.
 let inside=false;const open=modalBox,paint=draw;modalBox=(...a)=>{inside=true;return open(...a)};draw=()=>{inside=false;paint();inside=false};
 const print=txt;txt=(s,x,...rest)=>{words.push(String(s));let w=tw(String(s))*(rest[3]||1),l=rest[2]==='left'?x:rest[2]==='right'?x-w:x-w/2;if(inside)assert(l>=X-92&&l+w<=X+92,panel+' text too wide: '+s);return print(s,x,...rest)};
 function fresh(){clock=n;state=blank(n);state.muted=true;panel=tool='';scene='home';absence=game=zoom=null;watching=false;T=0;trapDrop=-99;startTank();state.coins=500;wildStock().trips=1;spotID=trapID=lureID=0}
 function look(){words=[];draw();return words}
 const sees=s=>look().some(w=>w.includes(s));
 function tap(label){draw();let b=hits.find(h=>h.label===label);assert(b,label+' missing in '+hits.map(h=>h.label));b.fn();draw()}
 function layout(){draw();for(let b of hits)assert(b.x>=0&&b.y>=0&&b.x+b.w<=W&&b.y+b.h<=H,panel+' '+b.label)}
 for(let s=0;s<6;s++)for(let j=0;j<3;j++){
 fresh();spotID=s;trapID=j;lureID=s%3;openForest();
 assert(sees('No trap set'));assert(sees('Buy first / '+trapTypes[j][0]+', '+lures[s%3][0]));assert(!sees('Trap set!'));
 buyGear(j,false);assert(sees('Buy first / '+lures[s%3][0]));buyGear(s%3,true);assert(sees('Ready! Tap Set trap to begin'));
 T=100;tap('Set trap');assert.equal(trapDrop,100);
 for(let d of [0,.1,.3,.4,.5,.6,.8,1.3,5]){T=100+d;assert(sees('Trap set!'));assert(words.includes('Trap set'));assert(!words.includes('No trap set'));layout()}
 assert(sees(trapTypes[j][0]+' at '+sites[s][0]));assert(sees(lures[s%3][0]+' used as bait'));
 assert(sees('Out for'));assert(sees('0:00:00'));assert(sees('Catch chance now:  low'));
 assert(!('trapDrop' in state));assert(valid(copy(state)));
 tap('Back to map');assert(sees('Trap set at '+sites[s][0]));
 tap('Supplies');assert(sees(s<3?'In forest':'In wetland'));tap('\u00d7');tap('Explore');assert(sees('Trap out 0:00:00'));tap('Wildlife map');assert.equal(panel,'wild')
 }
 console.log('Nine trap and spot pairs, missing gear, deployment, map, shop and Explore status passed');
 let frames=[];
 for(let due of [n+1000,n+WINDOW_MS-1]){
 fresh();buyGear(0,false);buyGear(0,true);setTrap(0,0,0,n,()=>.1);state.wild.set.due=due;T=50;clock=n+500;
 let before=copy(state.wild.set),seen=[];for(let p of ['forest','wild','explore']){show(p);seen.push(look().join('|'))}
 assert.deepEqual(copy(state.wild.set),before);frames.push(seen.join())
 }
 assert.equal(frames[0],frames[1],'Status must not reveal the hidden catch time');
 checkTrap(n+WINDOW_MS);openForest();assert(sees('Trap ready!'));assert(!sees('Trap set!'));tap('Open the trap');openForest();assert(sees('No trap set'));
 fresh();buyGear(0,false);buyGear(0,true);setTrap(0,0,0,n,()=>.999999);checkTrap(n+WINDOW_MS);openForest();
 assert(sees('Trap ready!'));assert(sees('The trap is empty'));tap('Reset trap');assert(sees('No trap set'));
 console.log('Hidden catch time, ready alert, empty trap and reset passed');
 for(let [width,height] of [[320,568],[375,667],[390,844],[430,932],[844,390],[1200,900]]){
 fresh();innerWidth=width;innerHeight=height;resize();openForest();layout();
 buyGear(1,false);buyGear(1,true);trapID=lureID=1;setTrap(1,1,1,n,()=>.1);
 for(let p of ['','forest','wild','outfit','explore']){show(p);layout()}
 checkTrap(n+WINDOW_MS);for(let p of ['','forest','wild','explore']){show(p);layout()}
 }
 fresh();buyGear(2,false);buyGear(2,true);setTrap(2,2,2,n,()=>.1);save()
}
vm.runInNewContext(src+'\nassert(!storageBad&&state.wild.set.trap===2&&trapDrop===-99);openForest();draw()',{...sandbox});
console.log('Six screen sizes and a cold restart with a trap out passed')
