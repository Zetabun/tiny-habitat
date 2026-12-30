// Run with node phase520.cjs. Tips while away, napping in the carrier and clearer rows, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,Image:class{},requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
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
 function caughtOne(kind,o={}){let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);discoverKind(p,clock);entry(p);return p}
 const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
 const ok=()=>assert(valid(copy(state)),'state is valid');
 function resident(kind,o={}){let t=fresh(),p=caughtOne(kind,{name:'Fern',...o});state.wild.carrier=[];t.pet=p;if(isFish(kind)){t.water=1;if(isSea(kind))t.salt=true}t.step=8;delete p.held;p.feeds=1;p.born=clock-6*DAY;routine(t,p);initLife(p);state.ribbons=[];return t}
 const every=f=>{for(let [w,h] of [[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]]){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const log=kind=>(state.log??={})[kind]??={first:clock-60*DAY,traits:[],seen:[],stages:[],pics:[],relics:[],awards:[]};
 // Lets grown critters go on the given days before noon, through the reserve's own rules for keepsakes.
 function gone(kind,...days){let r=state.reserve??=newReserve(noon-60*DAY);for(let d of days){log(baseOf(kind)).relics.push({name:'Fern',at:clock-d*DAY,gift:'Lily pad',...(breedOf(kind)&&{breed:breedOf(kind)})});r.homes[kind]=(r.homes[kind]||0)+1}}
 const near=(a,b,e=.01)=>assert(Math.abs(a-b)<e,a+' is not '+b);

 // ---- Tips while away: the first eight hours count, when the last visit still shows.
 {let run=(food,hours)=>{let t=resident('Snail',{coat:0});state.street=undefined;state.xp=starXP(0);let p=t.pet,s=shopData();p.name='Fern';t.tipDue=clock+HR/2;t.last=clock;
   for(let k of ['food','drink','fun','health'])p[k]=100;p.food=food;clock+=hours*HR;advance(t,clock);ok();return [s.visits,s.tips,t]};
  let [visits,tips]=run(100,24);assert.equal(visits,16,'Eight hours of visits, two an hour');
  assert.equal(run(100,240)[0],16,'Ten days away is no better than one');assert.equal(run(100,4)[0],8);
  let was=comfort;comfort=()=>90;Math.random=()=>.99;
  [visits,tips]=run(100,24);assert(tips>=8,'A good visit once a day earns tips: '+tips);assert.equal(run(5,24)[1],0,'A hungry critter earns none');
  let t=run(100,24)[2],s=shopData(),old=s.visits;advance(t,clock);assert.equal(s.visits,old,'The same time never pays twice');
  comfort=was;Math.random=dice}

 // ---- Everybody in the carrier naps, whatever the time. Every species and kind has its own closed eyes.
 {let sleeping=[],art=petSprite;petSprite=(p,x,y,z,f,w,shut)=>{sleeping.push(shut);return art(p,x,y,z,f,w,shut)};
  fresh();state.known=[...kinds];for(let k of ['Snail','Frog','Axolotl','Hedgehog'].filter(k=>kinds.includes(k)))caughtOne(k,{name:'Fern'});
  panel='carrier';every(()=>{sleeping=[];layout();assert(sleeping.length>=4&&sleeping.every(Boolean),'All asleep in the carrier')});petSprite=art}
 {let shut=lids['Wasp spider'],open=sprites['Wasp spider'];
  assert.notDeepEqual(copy(shut),copy(lids.Spider),'The wasp spider has lids of its own');
  for(let [row,col,bits] of shut)assert(open[0]&&row<open.length&&col+bits.length<=open[0].length,'Lids stay on the head')}

 // ---- Who eats them? Six at most, then how many more, met ones first.
 {fresh();let most=[0,1,2].sort((a,b)=>baitKinds[b].eats.length-baitKinds[a].eats.length)[0],list=baitKinds[most].eats;assert(list.length>7);
  let last=list.at(-1);state.known=[last];discover(last);let drawn=[],art=spr;spr=(k,...r)=>{if(kinds.includes(k)||breeds[k]||breedNames.includes(k))drawn.push([k,r[0]]);return art(k,...r)};
  panel='jars';jarPick=most;drawn=[];assert(sees('+'+(list.length-6)),'The rest are counted');let row=drawn.filter(([k])=>list.includes(k)).slice(-6);
  assert.equal(row[0][0],last,'Met ones come first');for(let [k,x] of row)assert(x>=X-88&&x<=X+88);spr=art;every(layout)}

 assert(CHANGES.some(c=>c[0]==='0.52.0'));
 console.log('Phase 52 passed')
}
