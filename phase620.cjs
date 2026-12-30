// Run with node phase620.cjs. Rare plants: how the beds open, seeds, clues and care, flowers, wild patches, the balance, saves and every page
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){},toDataURL:()=>"data:image/png;base64,AA"};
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
 function caught(kind,o={}){let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);discoverKind(p,clock);entry(p);return p}
 const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
 const ok=()=>assert(valid(copy(state)),'state is valid');
 function resident(kind,o={}){let t=fresh(),p=caught(kind,{name:'Fern',...o});state.wild.carrier=[];t.pet=p;if(isFish(kind)){t.water=1;if(isSea(kind))t.salt=true}t.step=8;delete p.held;p.feeds=1;p.born=clock-6*DAY;routine(t,p);initLife(p);state.ribbons=[];return t}
 const every=f=>{for(let [w,h] of [[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]]){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const log=kind=>(state.log??={})[kind]??={first:clock-60*DAY,traits:[],seen:[],stages:[],pics:[],relics:[],awards:[]};
 const all=(n,k)=>[...Array(n).keys()].map(k||(i=>i)),same=x=>()=>x;
 function outside(n=9){let t=resident('Snail');t.pet=null;state.coins=500;openYard();dismiss();state.yard.plots.forEach((p,i)=>{if(!wildPlots.includes(i)&&n-->0)p.n=3});state.yard.find=null;state.yard.far={};return t}
 const hide=(kind='Cricket',plot=5,more={})=>{state.yard.find={plot,at:'cut',critter:{...rollCritter(kind,0),...more}}};
 const days=n=>{clock+=n*DAY},plants=()=>state.yard.beds.plants,rich=()=>JSON.stringify([state.coins,state.yard.basket,tank()?.bag]);
 const settle=k=>{let q=plants()[k];while(q.s<3){state.yard.used=0;assert(tendRare(k,rarePlants[k][7][q.s][0],clock),k);clock+=rarePlants[k][3]*DAY;growBeds()}return q};
 // The facts: every plant is real, in danger, and explained, and its text fits.
 {assert.equal(rareIds.length,bedPlots.length);assert.equal(rareIds.length,8);
 for(let k of rareIds){let p=rarePlants[k];assert.equal(p.length,8);assert(['VU','EN','CR'].includes(p[2]),k);assert(sprites[k],k);assert(wrap(p[5],160).length<=4,k);assert(wrap(p[6],160).length<=3,k);assert.equal(p[7].length,3);for(let [job,clue] of p[7]){assert(bedJobs[job],k);assert(wrap(clue,158).length<=3,clue)}for(let ch of p.flat(3).join(''))assert(F[ch],'No letter for '+ch)}
 assert.deepEqual([...new Set(rareIds.map(k=>rarePlants[k][2]))],['VU','EN','CR'],'Commonest first');console.log('Facts passed')}
 // They open when all nine plots are clear, and the message goes for good once it is answered.
 {outside(8);assert(!bedsOpen());assert.equal(rareTip().length,0);assert(!sees('Every plot is clear'));tap('Garden help');assert(sees('Clear all nine plots'));dismiss();
 outside(9);state.yard.pots=[null,null];assert(bedsOpen());assert(!state.yard.beds);assert(sees('Every plot is clear'));every(()=>{draw();for(let h of hits)assert(h.x>=0&&h.x+h.w<=W)});tap(yardNotes.beds[0]);assert.equal(panel,'newbeds');every(layout);tap('See the seeds');assert.equal(panel,'rareplot');every(layout);tap('Not now');assert(!sees('Every plot is clear'));assert.equal(yardNote(),'');ok();console.log('Opening passed')}
 // One packet at a time.
 {outside();openRarePlot(3);tap('See the seeds');tap('Sow them here');assert(plants().marshMarigold);assert.equal(bedAt(0),undefined);assert.equal(bedAt(3),'marshMarigold');assert.equal(panel,'rareplot');dismiss();assert(!packetIn());assert.equal(sowRare(0),false);openRarePlot(0);assert.equal(panel,'');days(1.9);assert(!packetIn());days(.2);assert(packetIn());assert.equal(sowRare(3),false,'One plant to a bed');assert.equal(sowRare(11),false,'The crows keep theirs');assert.equal(sowRare(1),false,'The wild corner stays wild');openRarePlot(0);assert.equal(panel,'rareplot');dismiss();assert.equal(sowRare(0),'scabious');ok();console.log('Packets passed')}
 // Clues: a wrong choice is free, the right one takes one job, and nothing grows until it is made.
 {outside();bedBook();sowRare(0);let q=plants().marshMarigold;state.yard.used=0;days(30);growBeds();assert.equal(q.s,0,'It waits as long as it takes');
 openRarePlot(0);let was=yardLeft();for(let s of ['Clear soil','Trim grass','Leave it be']){tap(s);assert.equal(yardLeft(),was);assert(!q.fed)}tap('Keep it wet');assert(q.fed);assert.equal(yardLeft(),was-1);assert.equal(tendRare('marshMarigold','water'),false,'Once is enough');every(layout);
 days(1.9);growBeds();assert.equal(q.s,0);days(.2);growBeds();assert.equal(q.s,1);assert(!q.fed);
 state.yard.day=jobDay(clock);state.yard.used=YARDJOBS;assert.equal(tendRare('marshMarigold','water'),false,'No jobs left');assert(!q.fed);days(1);assert(tendRare('marshMarigold','water'));ok();console.log('Care passed')}
 // Flowers, seed and three patches, and it pays nothing at all.
 {outside();bedBook();let had=rich(),luck=moonChance(),find=findChance();
 for(let i=0;i<8;i++){let k=sowRare(bedPlots[i]);assert.equal(k,rareIds[i]);settle(k);assert.equal(sendRare(k),false,'Seed takes time to ripen');openRarePlot(bedPlots[i]);assert(plants()[k].met);assert.equal(panel,'rareplot');every(layout);dismiss();
 for(let n=1;n<=PATCHES;n++){days(3);openRarePlot(bedPlots[i]);tap('Send seed to a new patch');assert.equal(plants()[k].sent,n);every(layout)}days(9);assert.equal(sendRare(k),false);dismiss();ok()}
 assert.equal(rich(),had,'No coins and no items');assert.equal(moonChance(),luck);assert.equal(rareSafe(),8);assert(!packetIn());for(let k of rareIds)if(moonBloom(k))plants()[k].glow=true;assert.equal(bedCalls(),0);assert.equal(rareTip().length,0);assert(rareIds.every(k=>!gathered.includes(k)&&!stock[k]));console.log('Flowers passed')}
 // A keen player needs about five weeks, and can never have more than one packet waiting.
 {outside();bedBook();let start=clock,n=0;while(rareSafe()<8&&n++<200){growBeds();if(packetIn())sowRare(bedPlots.find(i=>!bedAt(i)));for(let k of keys(plants())){if(seedRipe(k))sendRare(k);if(bedNeeds(k)&&yardLeft())tendRare(k,rarePlants[k][7][plants()[k].s][0])}days(1)}let d=(clock-start)/DAY;assert(d>=28&&d<=45,'Took '+d);console.log('Pace passed, '+d+' days')}
 // Every page at every stage, on every size of screen.
 {outside();bedBook();rareIds.forEach((k,i)=>plants()[k]={plot:bedPlots[i],s:0,at:clock,fed:false,met:false,sent:0});
 for(let s=0;s<4;s++)for(let fed of [false,true])for(let k of rareIds){Object.assign(plants()[k],{s,fed:fed&&s<3,at:clock,sent:s>2?fed*3:0});rarePlotID=plants()[k].plot;show('rareplot');for(let [w,h] of [[320,568],[390,844],[844,390]]){innerWidth=w;innerHeight=h;resize();layout()}innerWidth=390;innerHeight=844;resize();rareID=k;show('rareplant');layout();assert(tw(redLevels[rarePlants[k][2]][0]+' in Britain')+26<=172)}
 show('rareplants');every(layout);tap('About Pasqueflower');assert(sees('Endangered in Britain')&&sees('Listed 2025. Flowers in April'));every(layout);tap('All plants');assert.equal(panel,'rareplants');dismiss();every(()=>{draw();for(let h of hits)assert(h.x>=0&&h.x+h.w<=W&&h.y+h.h<=H,h.label)});tap('Plants');assert.equal(panel,'rareplants');dismiss();for(let k of rareIds)assert(has(rarePlants[k][0]),k);
 clock=new Date(2026,11,26,23).getTime();draw();clock=noon;tap('Garden help');every(layout);assert(sees('Rare plants'));ok();console.log('Pages passed')}
 // Saves: old gardens still load, damaged beds are refused, and a clock put back does no harm.
 {outside();let s=copy(state);assert(valid(s));assert(!s.yard.beds);bedBook();sowRare(0);tendRare('marshMarigold','water');ok();
 for(let f of [q=>q.plot=1,q=>q.plot=11,q=>q.s=4,q=>q.sent=1,q=>q.at=-1,q=>q.fed=2,q=>delete q.met]){let c=copy(state);f(c.yard.beds.plants.marshMarigold);assert(!valid(c),f.toString())}
 {let c=copy(state);c.yard.beds.plants.scabious=copy(c.yard.beds.plants.marshMarigold);assert(!valid(c),'Two in one bed')}{let c=copy(state);c.yard.beds.plants.rose=c.yard.beds.plants.marshMarigold;assert(!valid(c))}
 clock-=40*DAY;growBeds();assert(plants().marshMarigold.at<=clock);assert(state.yard.beds.at<=clock);days(2);growBeds();assert.equal(plants().marshMarigold.s,1);ok();console.log('Saves passed')}
 console.log('Phase 62 passed');
}
