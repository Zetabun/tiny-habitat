// Run with node phase14.cjs. Growing up, populations over time and habitat work, using the script shipped in index.html.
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
 // A finished habitat that suits both the species and its notice, built only from shop supplies.
 const homes={Frog:{soil:[1,2,3,4,5,6],pond:[33],moss:[1],leaves:[2],twigs:[3],water:[33,33,33,33,33,33,1,2,3,4]},Hedgehog:{soil:[1,2,3,4],leaves:[1,2,3],log:[4]},
 Butterfly:{soil:[1,2,3,4,5],flower:[1,2,3],grass:[4,5],lamp:[12]},Firefly:{soil:[1,2,3,4,5,6,7,9,10,11],reeds:[1],moss:[2],water:[1,2,3,4,5,6,7,9,10,11]},
 'Sand lizard':{sand:[1,2,3,4],lamp:[1],rock:[2],twigs:[3,4]},Cricket:{soil:[1,2,3,4],grass:[1,2,3,4],twigs:[12],lamp:[13]},Woodlouse:{soil:[1,2,3],leaves:[1],twigs:[2]},
 Spider:{soil:[1,2,3],heather:[1,2],branch:[4],twigs:[5,6],log:[9]}};
 function home(kind,o={}){let t=tank();Object.assign(t,newTank(clock),{help:t.help});delete t.gone;state.coins+=900;let c=state.coins;for(let [k,at] of Object.entries(homes[kind]))build(t,k,...at);state.coins=c;
 let p=caughtOne(kind,o);assert(settle(t,p),kind+' fits its own home');p.name='Fern';p.feeds=1;p.born=clock-6*DAY;t.step=8;spoil(t);state.ribbons=[];panel='';return t}
 const by=id=>notices.find(q=>q.id===id),leave=t=>{show('letgo');layout();let b=hits.find(h=>h.label.startsWith('Release '));b.fn();draw();assert.equal(panel,'released');layout()};
 const near=(a,b,e=.01)=>assert(Math.abs(a-b)<e,a+' is not '+b),frog=by('frog'),cricket=by('cricket');
 // ---- Growing up: any unmet need slows it, and poor health or a very poor tank stops it.
 {let t=fresh(),grow=(o,cosy=100)=>{let p={food:50,drink:50,fun:50,health:100,...o};goodTime(p,10,cosy);return p.healthy||0};
 near(grow({}),10);near(grow({fun:0}),6);near(grow({},60),6);near(grow({fun:0},60),6);for(let o of [{food:9},{drink:0},{food:0,drink:0,fun:0}])near(grow(o),6);assert.equal(grow({health:59}),0);assert.equal(grow({},39),0);
 // Two visits a day raise an adult in about a week, in a home with a water dish.
 t=home('Woodlouse');build(t,'dish',40);build(t,'water',40);let p=t.pet;p.grown=false;p.healthy=0;p.awards=[];p.born=clock;{let q=home('Woodlouse').pet;q.grown=false;q.healthy=0;q.awards=[];q.born=clock;for(let i=0;i<60;i++){clock+=HR;tick(clock)}let h=q.healthy;assert(q.health<60);for(let i=0;i<9;i++){clock+=HR;tick(clock)}assert.equal(q.healthy,h,'Neglect stops growth');t=home('Woodlouse');build(t,'dish',40);build(t,'water',40);p=t.pet;p.grown=false;p.healthy=0;p.awards=[];p.born=clock}let days=0;for(;stage(p)!=='Adult'&&days<20;days+=.5){for(let i=0;i<12;i++){clock+=HR;tick(clock)}if(!t.pet)break;p.food=p.drink=p.fun=100;t.chores=[];for(let a of t.cells)if(a.w)a.dry=clock+9*DAY}
 assert(days>=5&&days<=9,'Adult after '+days+' days');console.log('Growing up passed: adult after '+days+' days of two visits')}
 // ---- Every release is dated, lifts the status at once and never lowers it.
 {fresh();state.known=kinds.slice();for(let q of notices){
 let opened=state.reserve?.at??clock;
 for(let i=0;i<q.need;i++){let t=home(q.kind),before=state.reserve?populationAt(q,clock):0;leave(t);dismiss();assert.equal(state.reserve.past[q.id].length,i+1);assert.equal(state.reserve.past[q.id][i],clock);
 assert.equal(bandOf(populationAt(q,clock)),popLevel(q),q.id+' graph agrees with its status');assert(populationAt(q,clock)>before);let last=0;for(let h=0;h<30*24;h+=7){let v=populationAt(q,clock+h*HR);assert(v>=last&&bandOf(v)===popLevel(q));last=v}ok();clock+=2*DAY}}
 for(let q of notices){let ev=reserveEvents(q),last=99;for(let d=-20;d<200;d+=3){let v=naturalPop(state.reserve.at+d*DAY);assert(v<=last&&v>=4&&bandOf(v)===0);last=v;let at=state.reserve.at+d*DAY,u=storyAt(q,at),l=storyAlone(q,at);assert(u>=0&&u<6&&l>=0&&l<6&&u>=l-1e-9&&ev.length)}}
 // One that leaves the wrong home joins the reserve but not the graph. Once thriving, everyone counts.
 let t=home('Frog');t.chores=[{name:'Algae',i:33}];leave(t);dismiss();assert.equal(state.reserve.past.frog.length,4);assert.equal(popOf(frog),3);ok();
 fresh();t=home('Frog');t.chores=[{name:'Algae',i:33}];leave(t);dismiss();assert(!state.reserve.past.frog);near(populationAt(frog,clock),naturalPop(clock));ok()}
 // ---- Habitat work: only for a thriving group, three times each, paid once, and it helps.
 {let t=home('Frog');leave(t);dismiss();assert.equal(doWork(frog),false);for(let i=0;i<2;i++){leave(home('Frog'));dismiss()}state.coins=249;assert.equal(doWork(frog),false);assert.equal(state.coins,249);
 state.known=kinds.slice();state.coins=20000;let before=populationAt(frog,clock+40*DAY),spent=0;for(let c of workCosts){openHistory(frog);assert(sees(workNames.frog));tap(hits.find(h=>h.label.startsWith(workNames.frog)).label);assert.equal(panel,'confirm');layout();tap('Confirm');assert.equal(panel,'history');spent+=c;assert.equal(state.coins,20000-spent);ok();layout()}
 assert.equal(doWork(frog),false);assert(has('Home complete!'));near(populationAt(frog,clock+90*DAY)-populationAt(frog,clock+90*DAY,reserveEvents(frog).filter(e=>!e.work)),125,1);assert(populationAt(frog,clock+40*DAY)>before)}
 // ---- Reading the graph: arrows, taps, names and the 30 day view.
 {let r=state.reserve;r.at=clock-50*DAY;r.past.frog=[clock-45*DAY,clock-20*DAY,clock-6*DAY];r.work.frog=[clock-2*DAY];r.homes.Frog=3;entry(caughtOne('Frog')).relics=[45,20,6].map(d=>({name:'Fern',at:clock-d*DAY,gift:'Lily pad'}));state.friends=[{name:'Fern',kind:'Frog',coat:0,gender:'Female',trait:'Shy',stats:[5,5,5,5,5],gen:0,at:clock-6*DAY,days:9}];ok();
 show('reserve');tap('Graphs tab');assert.equal(panel,'trends');layout();for(let i=0;i<9&&!hits.some(h=>h.label==='Frogs graph');i++){tap(hits.find(h=>h.label.startsWith('Page ')).label);layout()}tap('Frogs graph');assert.equal(panel,'history');assert(sees('Without:  '));
 tap('Earlier');assert(sees('Habitat work 1 of 5'));tap('Earlier');assert(sees('Fern joined them'));tap('Earlier');assert(sees('A frog joined them'));tap('Earlier');tap('Earlier');assert.equal(historyAt,clock-45*DAY);for(let i=0;i<4;i++)tap('Later');assert.equal(historyAt,null);
 let g=()=>{draw();return hits.find(h=>h.label.startsWith('Population graph'))},b=g();b.fn(b.x+1,b.y+5);near(historyAt,historySpan()[0],DAY);assert(!sees('joined'));b=g();b.fn(b.x+b.w-1,b.y+5);assert.equal(historyAt,null);
 let [from,to]=historySpan(),x=b.x+(clock-20*DAY-from)/(to-from)*(b.w-1);b.fn(x+3,b.y+9);assert.equal(historyAt,clock-20*DAY);tap('Change dates');near(historySpan(false)[0],clock-30*DAY,1);assert.equal(historyAt,null);for(let i=0;i<6;i++)tap('Earlier');assert.equal(historyAt,clock-20*DAY);
 tap('Real life');assert.equal(redID,'Frog');tap('Back from status');assert.equal(panel,'history');tap('All graphs');tap('Reserve tab');openNotice(cricket);tap('Population graph');assert.equal(historyID,'cricket');tap(hits.find(h=>h.label.startsWith('Release ')).label);assert.equal(panel,'notice')}
 console.log('Releases, graph readings and habitat work passed');
 // ---- Older saves are dated from keepsakes, or the day the reserve opened. Damaged dates are refused.
 {fresh();for(let i=0;i<2;i++){leave(home('Frog'));dismiss();clock+=3*DAY}leave(home('Cricket'));dismiss();let good=copy(state),old=copy(state);delete old.reserve.past;delete old.reserve.work;assert(valid(copy(old)));let r=restoreWorld(copy(old)).reserve;assert.deepEqual(copy(r.past),good.reserve.past);assert.deepEqual(copy(r.work),{});
 old.log.Frog.relics=[];r=restoreWorld(copy(old)).reserve;assert.deepEqual(copy(r.past.frog),[r.at,r.at]);assert(valid({...copy(old),reserve:copy(r)}));let again=restoreWorld(copy(good));assert.deepEqual(copy(again.reserve),good.reserve);
 for(let bad of [s=>s.reserve.past=[],s=>s.reserve.past.frog='x',s=>s.reserve.past.frog=[1,2,3],s=>s.reserve.past.frog=[1.5],s=>s.reserve.past.dragon=[1],s=>s.reserve.past.glow=[1],s=>s.reserve.work.frog=[1],s=>s.reserve.work={frog:[1,2,3,4,5,6]},s=>{s.reserve.pop.frog=3;s.reserve.work={frog:[1,2,3,4,5,6]}},s=>s.reserve.past.frog=[-1]]){let s=copy(good);bad(s);assert(!valid(s),bad.toString())}}
 // ---- A new player is not told about things they cannot use yet.
 {fresh();let t=home('Woodlouse'),p=t.pet;state.known=['Woodlouse'];state.guide=true;t.step=8;Object.assign(p,{grown:false,healthy:0,awards:[],born:clock-2*HR,feeds:2});delete state.reserve;delete state.incubator;let hints=()=>{let a=new Set();for(let i=0;i<2400;i++){T=i*10+.5;a.add(guide(t,stats(t)))}return [...a].join('|')};
 let s=hints();for(let q of ['partner','Helpers can','incubator','nature reserve','help the reserve'])assert(!s.includes(q),q);for(let q of ['Tap the clock','Set a trap','Mind tab'])assert(s.includes(q),q);
 p.grown=true;state.known=kinds.slice(0,6);s=hints();for(let q of ['partner','Helpers can','nature reserve'])assert(s.includes(q),q)}
 console.log('Older saves, damaged dates and early hints passed');
 // ---- Every graph at seven sizes, from an empty reserve to a crowded one.
 for(let [w,h] of sizes){innerWidth=w;innerHeight=h;resize();for(let mode of [0,1,2,3,4])for(let known of [['Woodlouse'],kinds.slice()]){fresh();state.known=known;show('trends');layout();
 state.reserve=newReserve(clock-[0,1,20,60,900][mode]*DAY);for(let q of notices){let n=[0,1,2,q.need,q.need][mode];n=min(n,q.need);state.reserve.pop[q.id]=n;state.reserve.past[q.id]=Array.from({length:mode===4?99:n},(_,i)=>state.reserve.at+i*(mode===4?9:mode===3?15:.3)*DAY).map(a=>min(a,clock));state.reserve.work[q.id]=mode>2?[clock-3*DAY,clock-2*DAY,clock].slice(0,mode-1):[]}ok();
 show('reserve');layout();show('trends');layout();for(let q of notices){openHistory(q);for(let all of [true,false]){historyAll=all;layout();for(let i=0;i<3;i++){tap('Earlier');layout()}historyAt=null}openNotice(q);layout()}}}
 console.log('Every graph at seven sizes passed')
}
