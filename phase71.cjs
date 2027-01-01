// Run with node phase71.cjs. Neglect, coming home, first-day guidance and backups, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},click(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
class Blob{constructor(a){sandbox.lastFile=a[0]}}
const sandbox={assert,console,setTimeout(){},Blob,URL:{createObjectURL:()=>'x',revokeObjectURL(){}},window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
sandbox.globalThis=sandbox;
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
 const copy=o=>JSON.parse(JSON.stringify(o)),noon=new Date(2026,11,26,12).getTime();
 let clock=noon,words=[],inside=false;Date.now=()=>clock;
 function caughtOne(kind,o={}){let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,grown:false,aged:0,...o},now());p.held=now();(wildStock().carrier??=[]).push(p);return p}
 const open=modalBox,paint=draw,print=txt;
 modalBox=(...a)=>{inside=true;return open(...a)};draw=()=>{inside=false;paint();inside=false};
 txt=(s,x,...rest)=>{words.push(String(s));let w=tw(String(s))*(rest[3]||1),l=rest[2]==='left'?x:rest[2]==='right'?x-w:x-w/2;if(inside)assert(l>=X-92&&l+w<=X+92,panel+' text too wide: '+s);return print(s,x,...rest)};
 function fresh(){clock=noon;state=blank(noon);state.muted=true;panel=tool='';scene='home';absence=game=zoom=reaction=null;watching=false;T=0;until=0;startTank();tank().last=noon;return tank()}
 function look(){words=[];draw();return words.join(' ')}
 const sees=s=>look().includes(s),has=l=>{draw();return hits.some(h=>h.label===l)};
 function tap(label){draw();let b=hits.find(h=>h.label===label);assert(b,label+' missing in '+hits.map(h=>h.label));b.fn();draw()}
 function layout(){draw();for(let b of hits)assert(b.x>=0&&b.y>=0&&b.x+b.w<=W&&b.y+b.h<=H,[innerWidth,panel,b.label].join(' '))}
 function build(t,k,...at){for(let i of at){if(k!=='pack'&&!left(t,k))assert(buy(t,k),k);assert(place(t,k,i,clock),k+' @ '+i)}}
 function starter(){let t=fresh();build(t,'soil',26,27,28,34,35,36);build(t,'leaves',27);build(t,'twigs',28);clock+=41000;advance(t,clock);discover('Woodlouse');assert(settle(t,caughtOne('Woodlouse')));t.pet.name='Morsel';wildStock().trips=1;t.step=8;return t}
 function hours(t,h,each){for(let i=0;i<h;i++){clock+=HR;advance(t,clock);each?.(t,i)}}
 const leaveAfter=(t,each,cap=400)=>{let h=0;while(t.pet&&h<cap){h++;hours(t,1,each)}return h};
 // Three days of real neglect, never one, and never boredom.
 {let t=starter(),h=leaveAfter(t);assert(h>=72&&h<=84,'Left after '+h);console.log('Untouched starter tank keeps its resident',h,'hours')}
 {let t=starter(),h=leaveAfter(t,t=>{if(t.pet){t.pet.food=t.pet.drink=90;t.chores=[]}},30*24);assert.equal(h,30*24);assert(sulking(t.pet));assert(t.pet.health>=60,'Boredom does not harm health');assert.equal(t.pet.low,0)}
 {let t=starter();hours(t,60);assert(t.pet&&leaving(t.pet));care(t,'food',27);care(t,'drink');hours(t,1);assert.equal(t.pet.low,0,'One visit resets the clock');hours(t,60);assert(t.pet)}
 // Sulking begins after eight dull waking hours, and play ends it.
 {let t=starter();t.pet.fun=0;hours(t,7);assert(!sulking(t.pet));hours(t,30,t=>{t.pet.food=t.pet.drink=90;t.chores=[]});assert(sulking(t.pet));assert.equal(bayAlert(t)[1],'Sulking');show('pet');look();dismiss();
 t.pet.food=t.pet.drink=90;care(t,'play');assert(!sulking(t.pet));assert(t.pet.events.some(e=>e.s.includes('forgive')))}
 // Plain warnings in every place a player looks.
 {let t=starter();while(!leaving(t.pet))hours(t,1);
 assert.equal(leaveTime(t.pet),'2d');assert(guide(t,stats(t)).includes('Morsel may leave in 2d! It needs food and water'));assert.equal(bayAlert(t)[1],'Leaving');
 tap('Hint');assert.equal(panel,'care');show('pet');assert(sees('May leave in 2d. Please help!'));dismiss();
 state.seenAt=clock;t.last=clock;clock+=20*HR;resumeWorld(clock);assert(sees('May leave in 1d 4h')&&sees('It needs food and water'));assert.equal(absence.pages[0].rows[0][0],'alert');dismiss();
 scene='bays';layout();scene='home'}
 // Leaving, then bringing the very same resident home.
 {let t=starter(),p=t.pet;Object.assign(p,{bond:40,coat:3});let born=p.born,known=state.known.length;state.seenAt=clock;clock+=90*HR;resumeWorld(clock);
 assert(!t.pet&&t.gone.pet===p);assert(sees('Morsel went exploring')&&sees('Tap its note'));dismiss();
 let saved=copy(state);assert(valid(saved));
 for(let bad of [s=>s.tanks[0].gone.pet.name=4,s=>s.tanks[0].gone.pet.kind='Dragon',s=>s.tanks[0].gone.pet=null,s=>s.tanks[0].gone.at=-1,s=>s.tanks[0].pet=s.tanks[0].gone.pet,s=>s.tanks[0].gone.pet.low='x',s=>s.backupAt='x']){let s=copy(saved);bad(s);assert(!valid(s),String(bad))}
 state=restoreWorld(saved);t=tank();p=t.gone.pet;hours(t,48);assert(!t.pet&&!t.plan&&t.gone,'No stranger takes the bay');
 assert.equal(bayAlert(t)[1],'Away');tap('Hint');assert.equal(panel,'recall');assert(!callHome(t));
 assert(t.chores.length);tap('Start cleaning');assert.equal(tool,'brush');tool='';while(t.chores.length)clean(t,0);
 build(t,'pack',28);tap('Hint');assert(sees('Soil, leaf litter and 3 cover'));tap('Fix the habitat');assert.equal(panel,'shop');dismiss();build(t,'twigs',28);
 tap('Hint');tap('Call Morsel home');assert(t.plan.back&&!t.note);assert(valid(copy(state)));assert(guide(t,stats(t)).includes('on the way home'));
 build(t,'pack',28);assert(!t.plan&&t.note,'Breaking the habitat pauses the return');build(t,'twigs',28);while(t.chores.length)clean(t,0);assert(callHome(t));
 let coins=state.coins;state=restoreWorld(copy(state));t=tank();clock+=59000;advance(t,clock);assert(!t.pet);clock+=2000;advance(t,clock);
 assert.equal(t.pet.name,'Morsel');assert.equal(t.pet.born,born);assert.equal(t.pet.bond,40);assert.equal(t.pet.coat,3);assert.equal(t.pet.low,0);assert(t.pet.health>=60);assert(!t.gone&&!t.note);
 assert.equal(state.known.length,known);assert.equal(state.coins,coins,'A return pays nothing');assert(valid(copy(state)));
 show('back');assert(sees('Morsel is home!'));tap('Feed Morsel');assert.equal(tool,'food');tool=''}
 // Nothing replaces an explorer without a clear yes.
 {let t=starter();leaveAfter(t);while(t.chores.length)clean(t,0);wildStock().eggs.Woodlouse=1;assert(!placeEgg(t,'Woodlouse'));assert.equal(state.wild.eggs.Woodlouse,1);
 reserveBay(t);assert.equal(panel,'confirm');assert(sees('stay in the wild for good'));tap('Cancel');assert(t.gone&&!t.nursery);dismiss();
 show('recall');tap('Welcome a new critter');tap('Cancel');assert.equal(panel,'recall');tap('Welcome a new critter');tap('Confirm');assert(!t.gone&&!t.plan);assert.equal(panel,'wild','The bay is ready for a new catch');
 assert.equal(state.friends[0].name,'Morsel');dismiss();clock+=HR;advance(t,clock);assert(!t.pet);assert(settle(t,caughtOne('Woodlouse')));assert(t.pet&&!t.pet.name);assert(valid(copy(state)))
 t=starter();leaveAfter(t);reserveBay(t);tap('Confirm');assert.equal(panel,'basket');assert(!t.gone&&!t.note);assert(valid(copy(state)))}
 // An older save with a note but no resident still opens the bay.
 {let t=starter();t.pet=null;t.note='Morsel went exploring. Tap here to welcome a visitor back.';assert(valid(copy(state)));tap('Hint');assert(!t.note&&!t.plan);assert.equal(panel,'wild')}
 console.log('Neglect, sulking, warnings, returning residents and saved explorers passed');
 // First day. Only building shows at first, and each hint does what it says.
 {let t=fresh();assert(!has('Explore')&&!has('Watch'),'Nothing extra before the first trip');let c=caughtOne('Snail');
 tap('Hint');assert.equal(panel,'shop');assert.equal(selected,'soil');assert(has('Wildlife supplies'));layout();
 tap('Buy & place');for(let i of [26,27,28,34,35,36])place(t,'soil',i,clock);tool='';
 tap('Hint');assert.equal(panel,'shop');assert.equal(selected,'leaves');tap('Buy & place');place(t,'leaves',27,clock);tool='';
 build(t,'water',26,28,34,35);assert(guide(t,stats(t)).includes('pour on the leaves'));tap('Hint');assert(tool==='water'||selected==='water');tool='';dismiss();
 build(t,'water',27);assert(eggFits(t,'Snail'),'Following the hints makes a snail home');tap('Hint');assert.equal(panel,'critter');tap('Move in');assert.equal(t.pet,c);assert.equal(panel,'pet');dismiss();
 let u=fresh();caughtOne('Snail');build(u,'soil',26,27,28,34,35,36);build(u,'leaves',27);build(u,'water',27);assert(guide(u,stats(u)).includes('2 more soil tiles')||guide(u,stats(u)).includes('3 more soil tiles'),guide(u,stats(u)));
 for(let i=26,n=0;!eggFits(u,'Snail');i+=n++?6:2){assert(n<5);build(u,'water',[26,28,34,35,36][n-1]??26)}
 u=starter();state.current=0;assert(has('Explore')&&has('Watch'));openShop('soil');assert(has('Wildlife supplies'));dismiss()}
 // Every hint a settled resident can show has a working action.
 {let t=starter();Object.assign(t.pet,{food:90,drink:90,fun:90,feeds:1});t.chores=[];let seen=new Set;
 for(T=0;T<900;T+=10){let [s,go]=guideStep(t,stats(t));seen.add(s);assert.equal(typeof go,'function');go();draw();if(watching)watchMode(false);panel=tool='';scene='home';zoom=null}
 // Four more tips wait until partners, helpers, eggs and the reserve can be used. phase14.cjs covers those.
 assert([...seen].some(s=>s.includes('who runs the shop')));assert([...seen].some(s=>s.includes('new cards to open')));assert([...seen].some(s=>s.includes('first trap each day')));assert(seen.size===18,[...seen].join('\n'));assert([...seen].some(s=>s.startsWith('Next goal')))}
 // The first habitat ends with a goal, and goals move on with the game.
 {let t=starter();t.step=7;t.pet.feeds=1;changeView('bays');zoom=null;assert.equal(panel,'next');assert(sees('Save 170 coins'));tap("Let's go!");zoom=null;assert.equal(scene,'home');assert.equal(panel,'');
 let goal=()=>nextGoal()?.s||'';state.coins=20;assert(goal().includes('Save 170'));state.coins=200;assert(goal().includes('Bay 2 is ready'));state.slots=2;assert(goal().includes('habitat in bay 2'));
 state.tanks.push(newTank(clock));assert(goal().includes('Wetland'));state.known=kinds.slice(0,4);assert(goal().includes('5 species'));state.known=kinds.slice(0,5);assert(goal().includes('300'));state.coins=500;assert(goal().includes('Bay 3 is ready'));
 state.slots=3;state.tanks.push(newTank(clock));assert(goal().includes('open the Orchard'));state.known=kinds.slice(0,6);assert(goal().includes('7 species to unlock bay 4'));state.known=kinds.slice(0,7);assert(goal().includes('Save 700 coins to open bay 4'));state.known=kinds.slice(0,8);let three=state.tanks.slice();state.slots=6;while(state.tanks.length<6)state.tanks.push(newTank(clock));assert(goal().includes('open Heather hill'));state.known=kinds.slice(0,9);assert(goal().includes('large tank rack is ready'));state.coins=200;assert(goal().includes('Save 300'));state.rack={n:1};assert(goal().includes('11 species to open the Lake'));state.known=kinds.slice(0,11);assert(goal().includes('open the Rocky shore'));state.known=kinds.slice(0,12);assert(goal().includes('16 species to open the Old Wood'));state.known=kinds.slice(0,16);assert(goal().includes('all '+kinds.length));state.known=kinds.slice();state.slots=3;state.tanks=three;state.coins=500;assert(goal().includes('Save 700'));state.coins=700;assert(goal().includes('Bay 4 is ready'));state.slots=4;assert(goal().includes('habitat in bay 4'));state.tanks.push(newTank(clock));assert(goal().includes('Save 1100'));state.coins=1100;assert(goal().includes('Bay 5 is ready'));state.slots=5;state.tanks.push(newTank(clock));state.coins=1600;assert(goal().includes('Bay 6 is ready'));state.slots=6;state.tanks.push(newTank(clock));assert.equal(nextGoal(),null)}
 {fresh();beginPractice();startTank();assert.equal(nextGoal(),null);tank().step=7;changeView('bays');assert.equal(panel,'');endPractice()}
 console.log('First-day guidance, hint actions and next goals passed');
 // Backups are offered after a day, then weekly.
 {let t=starter();assert(!backupDue());clock+=DAY;assert(backupDue());state.backupAsked=clock;assert(!backupDue());clock+=7*DAY;assert(backupDue());
 show('backup');assert(sees('No backup yet'));tap('Download backup');assert.equal(panel,'');assert(!backupDue());let file=JSON.parse(lastFile);assert.equal(file.backupAt,clock);assert(valid(file));
 show('settings');assert(sees('Last backup just now'));clock+=2*DAY;assert(sees('Last backup 2d 0h ago'));clock+=5*DAY;assert(backupDue());dismiss();keepStorage();
 state=blank(clock);assert(!backupDue())}
 // New panels at every size, with the longest name and every species.
 for(let [w,h] of [[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]]){
 innerWidth=w;innerHeight=h;resize();
 for(let k of kinds){let t=starter();t.pet.kind=k;t.pet.name='Wwwwwwwwwwww';t.pet.feeds=1;for(let p of ['next','back','pet','backup','settings']){show(p);layout()}
 t.pet.low=30;t.pet.food=t.pet.drink=0;show('pet');layout();dismiss();layout();let line=guide(t,stats(t));assert(wrap(line,127).length<=4,line);state.seenAt=clock;clock+=2*HR;t.last=clock-2*HR;resumeWorld(clock);layout();dismiss();
 t.pet.low=71.9;state.seenAt=clock;clock+=2*HR;resumeWorld(clock);assert(t.gone);layout();dismiss();layout();show('recall');layout();while(t.chores.length)clean(t,0);layout();dismiss();scene='bays';layout();scene='home'}
 }
 console.log('Backup reminders and new panels at seven sizes passed')
}
