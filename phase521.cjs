// Run with node phase521.cjs. The Credits page and the rules for real facts in a game that is sold, using the script shipped in index.html.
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

 // ---- Credits open from About, with or without a shop, and lead back again.
 state=blank(noon);state.keeper=null;panel='';scene='home';T=5;assert(unstaffed());tap('About');tap('Credits');assert.equal(panel,'credits');every(layout);
 assert(sees('Status words')&&sees('IUCN Red List'));let all='';for(let i=0;i<credits.length;i++){every(layout);all+=look()+' ';tap('Next')}assert.equal(creditPage,credits.length-1,'Next stops at the end');
 for(let s of ['iucnredlist.org','Natural Earth','not real counts','endorsed','JNCC','US Geological Survey'])assert(all.includes(s)||credits.flatMap(c=>c[1]).join(' ').includes(s),s);
 for(let i=0;i<9;i++)tap('Previous');assert.equal(creditPage,0);tap('Go back');assert.equal(panel,'about');tap('Back');assert.equal(panel,'');
 fresh();show('settings');tap('About');tap('Credits');every(layout);tap('Go back');tap('Go back');assert.equal(panel,'settings');
 creditPage=2;panel='about';tap('Credits');assert.equal(creditPage,0,'Credits always open at the start');

 // ---- Facts: no source that forbids commercial use, no borrowed worldwide trends, and a place for every trend.
 {let real=JSON.stringify([redList,nature,credits,aboutLines,signatures]);assert(!/fishbase/i.test(real));
  for(let k in nature)if(!mythic(k)){let [,size,,trend,where]=nature[k];assert(!/world/i.test(where),k+' names the place its trend was measured in');assert.equal(!!where,trend!=='none'&&trend!=='mix',k);assert(/\d/.test(size),k+' has a size')}
  state.known=[...kinds];state.reserve=newReserve(clock);let q=groupFor('Tree frog');assert(storyAlone(q,clock+400*DAY)>storyAlone(q,clock),'Tree frogs begin by climbing')}

 assert(CHANGES.some(c=>c[0]==='0.52.1'));
 // The Red List is somebody else's name: it says where a status comes from and names nothing of ours.
 for(let a of starCards)assert(!/red list|iucn/i.test(a[1]),a[1]);assert.equal(starCards.find(a=>a[0]==='hero')[1],'Wildlife hero');
 console.log('Phase 52.1 passed')
}
