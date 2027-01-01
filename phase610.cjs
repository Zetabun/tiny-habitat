// Run with node phase610.cjs. Tunes for big moments: which one plays, once each, in key, on the right volume, and never two at once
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
 function outside(n=9){let t=resident('Snail');t.pet=null;state.coins=500;openYard();dismiss();state.yard.plots.forEach((p,i)=>{if(!wildPlots.includes(i)&&n-->0)p.n=3});state.yard.find=null;return t}
 // A small stand-in for Web Audio that remembers what was asked of it.
 let made=[];
 class Node{constructor(kind){this.kind=kind;this.to=[];this.gain=this.param(1);this.frequency=this.param(0);this.Q=this.param(1);this.delayTime=this.param(0);made.push(this)}
 param(v){return {value:v,setValueAtTime(){},linearRampToValueAtTime(a){this.peak=a},exponentialRampToValueAtTime(){},setTargetAtTime(a){this.value=a}}}connect(n){this.to.push(n)}start(at){this.at=at}stop(at){this.end=at}}
 class Context{constructor(){this.state='running';this.currentTime=0;this.sampleRate=100;this.destination={}}resume(){}suspend(){}close(){}createOscillator(){return new Node('osc')}createGain(){return new Node('gain')}createBiquadFilter(){return new Node('filter')}createDelay(){return new Node('delay')}createBufferSource(){return new Node('noise')}createBuffer(){return {getChannelData:()=>new Float32Array(9)}}}
 let asked=[];const reaches=(n,goal,seen=new Set)=>n===goal||!!n?.to&&!seen.has(n)&&(seen.add(n),n.to.some(a=>reaches(a,goal,seen))),oscs=()=>made.filter(a=>a.kind==='osc'),rng=n=>()=>{n=n*16807%2147483647;return n/2147483647};
 const listen=()=>{window.AudioContext=Context;state.muted=false;unlockAudio();made=[];asked=[]},deaf=()=>{closeSound();state.muted=true},real=fanfare;
 fanfare=name=>{asked.push(name);return real(name)};
 // ---- Every tune stays in key, starts at once, ends, and is quiet enough. Moonlit is far the longest.
 {for(let k in fanfares){let q=fanfares[k];assert(q.notes.every(([at,len,note,vol,voice])=>at>=0&&len>0&&vol>0&&vol<=1&&['bell','warm','glow','knock','pluck'].includes(voice)&&(voice==='knock'||[0,2,4,5,7,9,11].includes(note%12))),k);assert(Math.min(...q.notes.map(a=>a[0]))<.01,k);assert(fanLength(k)<=(k==='moonlit'?4.6:3.3),k)}
 assert(fanLength('moonlit')>fanLength('fresh')*1.6);assert(fanfares.moonlit.rank>Math.max(...Object.keys(fanfares).filter(k=>k!=='moonlit').map(k=>fanfares[k].rank)));
 for(let m of [0,3,6,9])for(let h of [6,12,19,23]){fresh();clock=new Date(2027,m,12,h).getTime();let k=keyNote();assert(k>=54&&k<=65);assert.equal((k-moods[moodNow()].root-musicShift()+48)%12,0,'The key of the music')}console.log('Tunes passed')}
 // ---- They follow the rewards volume, make way for bigger ones, and are silent when they should be.
 {fresh();listen();assert(real('find'));assert(oscs().length>8&&oscs().every(a=>reaches(a,buses.fx)&&!reaches(a,buses.music)&&a.end>a.at&&a.end<6));let n=oscs().length;assert(!real('star'),'A smaller moment waits');assert.equal(oscs().length,n);assert(real('moonlit'));audio.currentTime=9;assert(real('star'));
 // The music dips, then comes back.
 band=openBand();audio.currentTime=20;let seen=[];band.out.gain.setTargetAtTime=(v,at)=>seen.push([v,at]);real('find');assert.equal(seen.length,2);assert(seen[0][0]<.5&&seen[1][0]===1&&seen[1][1]>seen[0][1]);seen=[];audio.currentTime=40;real('lid');assert.equal(seen.length,0);tuneUntil=T+5;audio.currentTime=60;real('grand');assert.equal(seen.length,0,'The music box is playing');tuneUntil=0;
 made=[];audio.currentTime=80;audio.state='suspended';assert(!real('find'));audio.state='running';state.muted=true;assert(!real('find'));assert.equal(made.length,0);state.muted=false;closeSound();assert(!real('find'));assert.equal(onNow,null);deaf();console.log('Volumes passed')}
 // ---- A trap: the same taps for everybody, then one tune, once.
 {for(let [o,known,want] of [[{},true,'find'],[{},false,'fresh'],[{moonlit:true},true,'moonlit'],[{moonlit:true},false,'moonlit']]){let t=resident('Snail');t.pet=null;state.known=known?['Snail','Frog']:['Snail'];if(known)state.sorts={Frog:{at:clock}};
 listen();state.wild.set={spot:0,trap:0,bait:0,start:clock-HR,due:clock,ready:true,kind:'Frog',critter:{...rollCritter('Frog',0),breed:0,moonlit:!!o.moonlit}};assert(collectTrap());show('catch');for(let i=0;i<4;i++)draw();assert.deepEqual([...asked],['lid'],'The lid tells nothing');
 T+=1.6;for(let i=0;i<4;i++)draw();assert.deepEqual([...asked],['lid',want]);dismiss();show('catch');draw();assert.deepEqual([...asked],['lid',want],'Only once');deaf()}
 // Tapping the box opens it at once.
 let t=resident('Snail');listen();bringHome(makePet(rollCritter('Snail',0),clock),clock,'Hi');revealAt=T;show('catch');draw();tap('Open now');assert.equal(asked.length,2);assert.equal(asked[0],'lid');deaf();console.log('Finds passed')}
 // ---- In the garden it plays as the grass parts, and not again on the next page.
 {for(let [moon,want] of [[false,'fresh'],[true,'moonlit']]){outside();state.known=['Snail'];listen();state.yard.find={plot:5,at:'cut',critter:{...rollCritter('Cricket',0),moonlit:moon}};tap('See who is hiding');assert.deepEqual([...asked],[want]);dismiss();tap('See who is hiding');tap('Take it in');assert.equal(panel,'catch');draw();assert.deepEqual([...asked],[want]);deaf()}
 outside();state.known=['Snail'];listen();state.yard.find={plot:5,at:'cut',critter:{...rollCritter('Snail',0),moonlit:false}};tap('See who is hiding');assert.deepEqual([...asked],['find']);deaf();console.log('Garden passed')}
 // ---- The other moments.
 {let t=resident('Snail'),p=caught('Snail',{});p.hatched=p.fresh=true;p.grown=false;p.aged=0;p.born=clock;listen();meetBaby(p);draw();T+=1.6;draw();assert.deepEqual([...asked],['lid','hatch']);deaf();
 outside();state.crows={fed:3,day:'',due:clock-1,wait:{t:'coins',n:6},took:{},got:{},coins:0,name:'',met:clock};listen();assert(takeGift());assert.deepEqual([...asked],['treasure']);deaf();
 outside();listen();state.yard.pots=[{k:'teasel',at:clock-9*DAY},null];assert(liftPot(0));assert.deepEqual([...asked],['star']);meetGuest('Robin');assert.equal(asked.length,2);meetGuest('Robin');assert.equal(asked.length,2,'Only the first meeting');deaf();
 resident('Snail');state.cards={got:{},news:['star:winter']};listen();openCard('star:winter');assert.deepEqual([...asked],['fresh']);openCard('star:winter');assert.equal(asked.length,1);deaf();
 resident('Snail');
 // Nothing breaks without sound.
 for(let k in fanfares)assert.equal(real(k),false);ok();console.log('Moments passed')}
 // ---- Every status has a place and a year, and a falling animal never sounds safe.
 {fresh();for(let k of realKinds){let c=baseOf(k);if(!state.known.includes(c))state.known.push(c);(state.sorts??={})[k]={at:clock}}
 for(let k of realKinds){let [code,,where]=redList[k];if(code==='NE')assert(!/\d{4}/.test(where),k);else if(k==='Bearded dragon')assert.equal(where,'World Red List');else assert(/^(Red List|Great Britain|Europe), (20[0-2]\d|1996)$/.test(where),k+' '+where);
 let falls=nature[k][3]==='down';assert.equal(statusMeaning(k).includes('falling'),code==='LC'&&falls,k);assert(wrap(statusMeaning(k),156).length<=2,k);openRed(k,'status');assert(!has('Choose ground'));for(let i=0;i<3;i++){factTab=i;every(layout)}factTab=0;assert(sees(where),k)}
 assert.equal(redList['Wasp spider'][0],'LC');assert.equal(Object.keys(redList).filter(k=>redList[k][0]==='NE').length,18);
 // A corrected rating pays nothing.
 let t=fresh();state.reserve=newReserve(clock-9*DAY);state.reserve.best={'Wasp spider':3};let q=groupFor('Wasp spider');assert.equal(storyBest(q),4);let had=state.coins;storyCheck();assert(!state.reserve.ups?.length);assert.equal(state.coins,had);
 assert(credits.flatMap(c=>c[1]).join(' ').includes('Contains JNCC/NE/NRW/NatureScot data © copyright and database right 2026'));
 for(let i=0;i<credits.length;i++){creditPage=i;show('credits');every(layout)}let said=JSON.stringify([Object.values(redList),Object.values(nature).map(a=>a.slice(0,8)),credits,CHANGES,aboutLines]).replace(/["\\[\]]/g,'');for(let ch of new Set(said))assert(F[ch],'No letter for '+ch);console.log('Statuses passed')}
 console.log('Phase 61 passed');
}
