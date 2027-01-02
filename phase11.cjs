// Run with node phase11.cjs. The Orchard, the field mouse, the toad and visitor questions, using the script shipped in index.html.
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
 const night=noon+11*HR;
 function visit(id,t,n=0,turn){let s=refreshStreet(clock);s.turn=turn??id;s.next=0;s.served=0;s.regulars[id]=n;meetCustomer();return jobFor(id,t)}
 function resident(kind,o={}){let t=fresh(),p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0},clock);Object.assign(p,{name:'Fern',born:noon-3*DAY},o);t.pet=p;entry(p);routine(t,p);initLife(p);state.known=[kind];return t}
 // ---- The Orchard opens at six species, says so once, and never closes again.
 fresh();state.known=kinds.slice(0,5);wildStock().wetland=true;show('wild');assert(sees('Orchard opens at 6 species  /  5 found'));tap('Locked Old well');assert(sees('5/6')&&sees('Orchard'));assert.equal(openAreas(),2);assert.equal(newArea(),0);
 state.known.push(kinds[5]);assert.equal(newArea(),2);assert(sees('The Orchard is open!'));show('explore');assert(sees('Orchard open!'));show('wild');tap('Long grass');tap('Set a trap here');assert(sees('Long grass'));assert.equal(newArea(),0);assert.equal(state.wild.orchard,true);
 state.known=kinds.slice(0,3);assert.equal(openAreas(),3,'A visited area stays open');ok();
 {let s=copy(state);s.wild.orchard=1;assert(!valid(s))}
 // Someone who skipped the Wetland is still told about it first.
 {fresh();state.known=kinds.slice(0,7);assert.equal(newArea(),1);wildStock().wetland=true;assert.equal(newArea(),2)}
 // A trap already out keeps its area open even in a save without the flag.
 {fresh();state.known=kinds.slice(0,2);buyGear(0,false);buyGear(0,true);setTrap(7,0,0);assert.equal(openAreas(),3);ok()}
 {let t=fresh();state.known=kinds.slice(0,5);for(let k of ['seeds','windfall','applebox','oldwall'])assert(!forSale(k),k);state.known=kinds.slice(0,6);for(let k of ['oldwall','applebox','windfall','seeds']){assert(forSale(k),k);openShop(k);assert(has(stock[k][0]),k)}let c=state.coins;tap('Buy & place');assert.equal(state.coins,c-8);assert.equal(tool,'seeds')}
 console.log('Orchard unlock, first notice, saved flag and the new supplies shelf passed');
 // ---- Both newcomers live, behave, rest and help as described.
 for(let [kind,parts,at] of [['Field mouse',{soil:[1,2,3,4],grass:[1,2,3],log:[9],seeds:[4]},noon],['Toad',{pond:[33],water:[33,33,33,33,33,33],log:[9]},night]]){
 let t=fresh();clock=at;t.last=at;for(let [k,a] of Object.entries(parts))build(t,k,...a);assert(eggFits(t,kind),kind);
 let p=caughtOne(kind);assert(settle(t,p));p.name='Fern';p.born=at-3*DAY;ok();
 for(let trait of keys(traits))for(let seed=0;seed<8;seed++){Object.assign(p,{trait,seed:seed*13+seed%7,food:90,drink:90,fun:90});let seen=new Set;for(T=0;T<240;T+=.5){let m=motion(t);assert(!m.sleep);if(m.action===0)assert(m.lift<1);seen.add(m.action)}assert(seen.has(0)&&seen.has(1),kind+' '+trait+' '+seed)}
 for(T=0;T<200;T+=.7)draw();assert.deepEqual(copy(state.log[kind].seen).sort(),[0,1],kind+' was observed');
 clock=at===noon?night:noon;assert(sleepAt(p,clock));draw();clock=at;
 assert(redList[kind]&&reserveSpots[kind]&&relics[kind]&&work[kind]&&influences[kind]);
 startGame('sport');assert.equal(game.mode,profiles[kind].style);
 for(let round=0;round<3;round++){let g=game;draw();if(kind==='Field mouse'){T=g.step+2;draw();hits.find(h=>h.label==='Choose '+g.pick).fn()}else{for(let j=0;j<900;j++){T=g.step+j*.01;if(abs(sin((T-g.step)*2.6+g.seed)*55-(g.pick-1.5)*23)<8)break}draw();hits.find(h=>h.label==='Time the jump').fn()}}
 assert(game.done,kind+' game');draw();leaveGame()
 }
 {let t=resident('Toad');build(t,'soil',1);build(t,'pond',33);build(t,'log',9);build(t,'water',33,33,33,33,33,33);assert(eggFits(t,'Toad'));build(t,'lantern',20);assert(!eggFits(t,'Toad'),'Toads like it dim');assert(homeStep(t,stats(t),t.pet,()=>()=>{})[0].includes('dim'))}
 assert.equal(plural('Field mouse',2),'field mice');assert.equal(plural('Toad',2),'toads');
 console.log('Field mouse and toad homes, actions, games and rest passed');
 // ---- Visitor questions: one right answer, honest choices, and they never change while someone waits.
 const topics={};
 for(let kind of kinds)for(let seed=0;seed<24;seed++){
 let t=resident(kind,{seed:seed*137+kinds.indexOf(kind)*1009+seed,stats:[1+seed%8,4,7,1+seed%5,3]}),p=t.pet,own=Object.values(diets[kind]);
 for(let id of [0,3])for(let n=0;n<(id?3:2);n++){
 let q=visit(id,t,n,id+6*seed);assert.deepEqual(copy(jobFor(id,t)),copy(q));assert.equal(new Set(q.options).size,q.options.length);assert.equal(q.options.filter(a=>a===q.answer).length,1);assert.equal(q.bonus,3);assert(cluePages[q.look]);
 let topic=id?['wake','status','trait'][n]:['food','bed'][n];assert.equal(q.options.length,topic==='wake'?2:3,kind+topic+q.options);(topics[topic]??=[]).push(q.options.indexOf(q.answer));
 if(topic==='food'){assert.equal(q.answer,favouriteFood(p));if(new Set(own).size>1)assert(q.options.some(a=>a!==q.answer&&own.includes(a)),kind+' has a real alternative')}
 if(topic==='bed'){assert.equal(q.answer,shortItem(preferences(p).bed));assert(lessons(t,p)[0].toLowerCase().includes(q.answer.toLowerCase()))}
 if(topic==='status')assert.equal(q.answer,redLevels[redList[kind][0]][0]);
 if(topic==='trait'){let best=max(...p.stats);assert.equal(statOf(p,statNames.indexOf(q.answer)),best);assert(q.options.filter(a=>a!==q.answer).every(a=>statOf(p,statNames.indexOf(a))<best))}
 }
 }
 for(let [k,a] of Object.entries(topics))for(let i=0;i<(k==='wake'?2:3);i++){let share=a.filter(x=>x===i).length/a.length;assert(share>.2&&share<.62,k+' answer sits in place '+i+' '+share)}
 // Equal traits have no best one, so Noah asks about the real species instead.
 {let t=resident('Snail',{stats:[5,5,5,5,5]});assert.equal(visit(3,t,2).answer,'Least concern')}
 console.log('Five kinds of question for every species passed');
 // ---- The bonus is for the first answer only. Mistakes cost nothing else.
 for(let id of [0,3]){
 let t=resident('Cricket',{stats:[8,2,3,4,5]}),q=visit(id,t),c=state.coins,rep0=state.rep||0;assert(sees('Right first time  +21 coins'));tap(q.answer);assert.equal(state.coins,c+21,'13 and a welcome tip');assert(sees('Right first time!')&&sees('+21 coins'));assert.equal(shopData().served,1);ok();
 q=visit(id,t,1,id+6);c=state.coins;let wrong=q.options.find(a=>a!==q.answer);tap(wrong);assert.equal(state.coins,c);assert.equal(shopData().served,0);assert.equal(caller(),id);assert.equal(toast,NOTQUITE);assert(sees('Not quite. Still  +12 coins'));
 tap(wrong);assert.equal(state.coins,c);serve(id,t,id+6,'Nonsense');assert.equal(state.coins,c);
 // Closing the visit, or the game, does not bring the bonus back.
 dismiss();state=restoreWorld(copy(state));assert(valid(copy(state)));t=tank();meetCustomer();assert.equal(jobFor(id,t).bonus,0);tap(q.answer);assert.equal(state.coins,c+12);assert(!sees('Right first time!'));
 q=visit(id,t,2,id+12);assert.equal(q.bonus,3,'The next visitor starts afresh')
 }
 {let t=resident('Cricket');visit(1,t);assert.equal(jobFor(1,t).bonus,0);let s=copy(state);s.street.miss='x';assert(!valid(s));delete s.street.miss;assert(valid(s))}
 for(let [w,h] of sizes){innerWidth=w;innerHeight=h;resize();
 for(let kind of kinds){let t=resident(kind,{name:'Mr Whiskerington',stats:[8,2,3,4,5]});for(let id of [0,3])for(let n=0;n<3;n++){let q=visit(id,t,n,id);layout();tap(q.options.find(a=>a!==q.answer));layout()}}
 let t=fresh();state.known=kinds.slice();wildStock().orchard=true;for(let k of kinds)wildStock().eggs[k]=99;for(spotID=6;spotID<9;spotID++)for(let p of ['wild','forest','odds','outfit','basket','status']){show(p);layout()}openShop('oldwall');layout();dismiss()}
 innerWidth=390;innerHeight=844;resize();
 console.log('First-answer bonus, mistakes, reloads and seven sizes passed')
}
