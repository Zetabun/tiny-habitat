// Run with node phase430.cjs. The three hour trap: odds that climb, a random moment, the clock that counts up, partner trips, and new kinds that wait for a single critter, using the script shipped in index.html.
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
 function resident(kind,o={}){let t=fresh(),p=caughtOne(kind,{name:'Fern',...o});state.wild.carrier=[];t.pet=p;if(isFish(kind)){t.water=1;if(isSea(kind))t.salt=true}t.step=8;delete p.held;p.feeds=1;p.name='Fern';p.born=clock-6*DAY;routine(t,p);initLife(p);state.ribbons=[];return t}
 const every=f=>{for(let [w,h] of [[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]]){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const log=kind=>(state.log??={})[kind]??={first:clock-60*DAY,traits:[],seen:[],stages:[],pics:[],relics:[],awards:[]};
 // Lets grown critters go on the given days before noon, through the reserve's own rules for keepsakes.
 function gone(kind,...days){let r=state.reserve??=newReserve(noon-60*DAY);for(let d of days){log(baseOf(kind)).relics.push({name:'Fern',at:clock-d*DAY,gift:'Lily pad',...(breedOf(kind)&&{breed:breedOf(kind)})});r.homes[kind]=(r.homes[kind]||0)+1}}
  const fill=(t,k,n,from=0)=>{for(let i=from;i<from+n;i++){if(!left(t,k))assert(buy(t,k),k);assert(place(t,k,i,clock),k+' @ '+i)}},rich=()=>{let t=fresh();state.coins=9000;return t};
 const day=(d,h=12)=>new Date(2026,5,1+d,h).getTime(); const dice1=n=>()=>{n=n*16807%2147483647;return n/2147483647};
 const stocked=()=>{let t=resident('Snail');clock=day(3);t.last=clock;state.known=kinds.slice(0,6);let w=wildStock();w.trips=5;w.traps=[true,true,true];w.bait=[5000,5000,5000];w.set=null;w.dawn=dateKey(clock);return w};
 const near=(a,b,e,s='')=>assert(Math.abs(a-b)<=e,s+' '+a+' is not '+b);
 // ---- The chance in two hours is the one it always was. The third hour adds to it, and each part of the wait is better than the last.
 {assert.equal(WINDOW_MS,3*HR);for(let r=48;r<=93;r++){near(chanceBy(r,2*HR),r/100,1e-9);assert(fullRate(r)>r&&fullRate(r)<100,r+' '+fullRate(r));let last=0;
 for(let i=1;i<=6;i++){let now=1-(1-chanceBy(r,i*HR/2))/(1-chanceBy(r,(i-1)*HR/2));assert(now>last,'Part '+i+' of '+r);last=now}
 let was=0;for(let u=0;u<=1;u+=.01){let q=catchTime(r,u);assert(Number.isInteger(q)&&q>=1&&q<=WINDOW_MS&&q>=was,[r,u,q].join());was=q}near(catchTime(r,.99999999)/WINDOW_MS,1,.001)}
 // What really happens matches what the page says, at every hour.
 let w=stocked(),roll=dice1(77),n=12000,by=[0,0,0,0],r=chances(0,0,0).rate;assert.equal(oddsAt(0,0,0).rate,fullRate(r));
 for(let i=0;i<n;i++){w.set=null;w.bait[0]=5;assert(setTrap(0,0,0,clock,roll));let z=w.set;if(i<20)ok();if(!z.kind){assert.equal(z.due-z.start,WINDOW_MS);continue}by[0]++;for(let h=1;h<4;h++)if(z.due-z.start<=h*HR)by[h]++}
 near(by[0]/n,fullRate(r)/100,.015);for(let h=1;h<4;h++)near(by[h]/n,chanceBy(r,h*HR),.015,h+' hours');
 console.log('Climbing odds passed')}
 // ---- Traps set before this version keep their two hours, and nothing longer than three is accepted.
 {let w=stocked();setTrap(0,0,0,clock,()=>.999999);assert(!w.set.kind);for(let [ms,good] of [[2*HR,true],[3*HR,true],[HR,false],[3*HR+1,false]]){let s=copy(state);s.wild.set.due=s.wild.set.start+ms;assert.equal(valid(s),good,String(ms))}
 w.set.due=w.set.start+2*HR;state=restoreWorld(copy(state));checkTrap(clock+2*HR);assert(trapReady())}
 // ---- The clock counts up. No page says how long is left, and nothing gives away the catch.
 every(()=>{let w=stocked();show('forest');assert(sees(fullRate(chances(0,trapID,lureID).rate)+'% catch chance in 3 hours'));layout();show('odds');layout();
 for(let part=0;part<6;part++){let seen=[];for(let [kind,due] of [['Snail',3*HR-1],[null,3*HR]]){w=stocked();setTrap(0,0,0,clock,()=>.5);let at=clock;Object.assign(w.set,{kind,due:at+due});if(!kind)delete w.set.critter;clock=at+part*HR/2+61000;T=50;let all=[];
 for(let p of ['forest','wild','explore']){show(p);let s=look();layout();all.push(s);assert(s.includes('0:01:01'.replace('0:01:01',wildTime(part*HR/2+61000))),p+' '+s);assert(!/Time left|Finished by|two hours|2 hours/.test(s),s)}
 seen.push(all.join('|'));show('forest');assert(sees('Catch chance now:  '+['low','fair','good','high','very high','the best'][part]))}assert.equal(seen[0],seen[1],'The same for a catch and an empty trap')}
 clock=day(3);w=stocked();setTrap(0,0,0,clock,()=>.5);clock-=HR;show('forest');assert(sees('0:00:00'),'A clock put back');layout()});
 // Quick traps say that they are sure to work.
 {let w=stocked();delete w.dawn;setTrap(0,0,0,clock,()=>.5);show('forest');assert(sees('Sure to catch somebody')&&!sees('Catch chance now'));assert.equal(trapSpan(w.set),DAWN_MS);dismiss()}
 // The six steps stay in their space, get taller, and never go back.
 {let real=rect,all=[],w=stocked();setTrap(0,0,0,clock,()=>.5);rect=(x,y,a,b,c)=>all.push([x,y,a,b,c]);let last=0;for(let m=0;m<=180;m+=5){clock=w.set.start+m*60000;for(let [len,h] of [[122,16],[146,18]]){all=[];trapBar(w.set,10,20,len,h);assert(all.every(([x,y,a,b])=>x>=10&&x+a<=10+len&&y>=20&&y+b<=20+h&&a>0&&b>0),m+' '+JSON.stringify(all));let steps=all.filter(a=>a[4]==='k');assert.equal(steps.length,6);assert(steps.every((a,i)=>!i||a[3]>steps[i-1][3]));
 if(len===122){let full=all.filter(a=>['m','y','o'].includes(a[4])).reduce((n,a)=>n+a[2],0);assert(full>=last);last=full}}}rect=real;console.log('Clock passed')}
 // ---- Nobody waiting for a partner is given a stranger by rule. A partner trip still brings the same kind.
 {const met13=b=>[...kinds.filter(k=>k!==b).slice(0,12),b];for(let b in breeds){let share=n=>{let c=0;for(let i=0;i<3000;i++)c+=!rollBreed(b);return c/3000};
 fresh(false);state.known=met13(b);state.sorts=undefined;assert.equal(share(),0,b+' with nobody waiting');
 let t=resident(b,{gender:'Male'});state.sorts=undefined;state.known=met13(b);near(share(),45/105,.04,b+' waiting at home');
 t.mate=makePet({...rollCritter(b),breed:0,grown:true},clock);assert.equal(share(),0,b+' with a partner');delete t.mate;
 t.pet=null;caughtOne(b);state.sorts=undefined;near(share(),45/105,.04,b+' waiting in the carrier')}
 let t=resident('Frog',{gender:'Male',grown:true,aged:8});state.known=['Frog','Snail'];state.wild.trips=5;state.wild.traps=[true,true,true];
 for(let i=0;i<60;i++){t.pet.breed=i%4;if(!(i%4))delete t.pet.breed;state.wild.set=null;state.wild.seeks=i;assert(setSeek(t));let z=state.wild.set;if(z.kind)assert(sameKind(z.critter,t.pet)&&z.critter.gender==='Female',String(i));if(i<8)ok()}
 console.log('Single critters passed')}
 for(let [v,title,lines] of CHANGES){let n=lines.reduce((n,s)=>n+11*wrap(s,148).length+6,0);assert(n<=188,v+' is too long for its page: '+n)}
 console.log('Phase 43 passed')
}
