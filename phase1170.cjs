// 1.17.0: critter calls, staying or going when grown, what a release does, no games with a sleeper, and the first word on dislikes. See docs/HISTORY.md.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const nil=()=>{},g={fillRect:nil,save:nil,restore:nil,drawImage:nil,beginPath:nil,clip:nil,rect:nil},png='data:image/png;base64,'+Buffer.from([137,80,78,71]).toString('base64'),el={getContext:()=>g,style:{},append:nil,replaceChildren:nil,getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),setPointerCapture:nil,setAttribute:nil,toDataURL:()=>png,click(){saved.push(el.download)}};
let saved=[],later=[],kept={},heard={},phone={};
vm.runInNewContext(src+'\n('+run+')().then(()=>done())',{console,assert,saved,later,kept,heard,phone,done:()=>console.log('Phase 117 checks passed'),Uint8Array,atob,navigator:phone,File:class{constructor(a,name,o){this.bytes=a[0];this.name=name;this.type=o.type}},URL:{createObjectURL:()=>'blob:x',revokeObjectURL:nil},window:{addEventListener:(k,f)=>{heard[k]=f}},innerWidth:320,innerHeight:568,requestAnimationFrame:nil,setTimeout:f=>later.push(f),clearTimeout:nil,document:{querySelector:()=>el,createElement:()=>el},localStorage:{getItem:k=>kept[k]??null,setItem:(k,v)=>{kept[k]=v}}});
async function run(){
 const noon=new Date(2026,6,8,13).getTime();let clock=noon;Date.now=()=>clock;
 let words=[];const ot=txt;txt=(s,...a)=>{words.push(String(s));return ot(s,...a)};
 const look=()=>{words=[];draw();return words.join(' ')},sees=s=>look().includes(s),has=l=>{draw();return hits.some(h=>h.label===l)},tap=l=>{draw();let h=hits.findLast(h=>h.label===l);assert(h,l+' missing in '+(panel||scene)+': '+hits.map(h=>h.label));let r=h.fn();draw();return r};
 const layout=()=>{look();for(let h of hits)if(h.w<W-4)assert(h.x>=-1&&h.x+h.w<=W+1&&h.y>=-1&&h.y+h.h<=H+1,[panel,h.label,h.x,h.y,h.w,h.h,W,H].join())};
 const every=fn=>{for(let [w,h] of [[320,568],[375,667],[390,844],[430,932]]){innerWidth=w;innerHeight=h;resize();fn()}innerWidth=320;innerHeight=568;resize()};
 const quiet=()=>{panel='';trail=[];until=0;toast='';absence=null;game=null;scene='home';lull=0};
 state=blank(clock);state.muted=true;state.known=['Snail','Frog'];state.coins=77;state.keeper={name:'Robin',man:true};let t=newTank(clock),p=makePet({...rollCritter('Snail'),grown:true},clock-9*DAY);p.name='Pebble';p.feeds=4;t.pet=p;t.ever=true;t.step=8;routine(t,p);initLife(p);state.tanks=[t];entry(p).first=clock-9*DAY;entry(p).pics.push({id:'abc-1',at:clock,data:'data:image/png;base64,secret'});quiet();
 const at=h=>{clock=new Date(2026,6,8,h).getTime();t.last=clock;p.born=clock-9*DAY},be=(kind,more={})=>{Object.assign(p,{kind,feeds:4,food:90,drink:90,fun:90,health:95,low:0,gender:'Male',...more});delete p.breed;entry(p).first??=clock;t.chores=[];routine(t,p);singing=null;singWait=0},step=(n=.1)=>{T+=n;callTime(n,()=>0)};
 const heard2=()=>callsHeard();for(let e of Object.values(state.log))e.pics=[];state.intro={};delete state.reserve;state.friends=[];assert(valid(JSON.parse(JSON.stringify(state))),'a good start');
 // Every call is well made, for a real animal, and can be both played and drawn.
 {
  assert.equal(voiceKeys.length,21);const played=[],was=[blip,hiss];
  for(let id of voiceKeys){let v=voices[id];assert(v.name&&v.title&&v.hint&&v.about&&v.about.length<125,id);assert(!/[^\x20-\x7e]/.test(v.name+v.title+v.hint+v.about),id);assert(!['Moss sprite','Ember drake'].includes(id),id);
   assert(v.at==='hide'?wildGuests[id]:v.at==='yard'?yardGuests[id]:kinds.includes(id)||breedNames.includes(id),id+' is somewhere to be heard');
   assert(v.notes.length>=3&&scoreTime(v)<3.6&&scoreTime(v)>.4,id+' '+scoreTime(v));for(let [k,a,len,f,to,vol] of v.notes)assert('stwh'.includes(k)&&a>=0&&len>0&&len<=1.2&&f>=140&&f<=6500&&(k==='h'||to>=140&&to<=6500)&&vol>0&&vol<=.08,id)}
  blip=(...a)=>played.push(a);hiss=(...a)=>played.push(a);audio={state:'running',currentTime:0};buses={};state.muted=false;for(let id of voiceKeys){played.length=0;assert(playVoice(id));assert.equal(played.length,voices[id].notes.length);assert.equal(lane,null)}
  state.muted=true;played.length=0;assert(!playVoice('Frog')&&!played.length,'quiet is quiet');audio=null;[blip,hiss]=was;console.log('Scores passed')
 }
 // Nothing calls before the introduction, which waits for somebody who can. The first one comes at once.
 {
  quiet();at(13);be('Frog');for(let i=0;i<90;i++)step(1);assert(!singing);state.known=['Snail','Frog','Cricket'];assert(!callsReady());state.known.push('Newt');assert(callsReady());be('Snail');assert(!callsReady());be('Frog');
  every(()=>{show('callsnews');layout()});state.intro.calls=clock;show('callsnews');tap('Hear the first one');assert.equal(panel,'');for(let i=0;i<8;i++)step();assert.equal(singing?.id,'Frog');assert(singing.fresh);draw();assert(has('Listen to the call'));
  // A tap opens its page, and it is in the book for good. No coins and no XP.
  let c=[state.coins,state.xp];tap('Listen to the call');assert.equal(panel,'voice');assert(sees('A soft purr')&&sees('Common frog'));every(layout);assert.equal(heard2(),1);assert.deepEqual([state.coins,state.xp],c);assert(valid(JSON.parse(JSON.stringify(state))));
  tap('Play it again');tap('All calls');assert.equal(panel,'calls');assert(sees('1 of 21 heard'));every(layout);tap('Common frog call');assert.equal(panel,'voice');quiet();
  // It fades if nobody taps, and comes back later.
  singWait=0;step();assert(singing&&!singing.fresh);for(let i=0;i<SINGFOR*10+2;i++)step();assert(!singing);assert(singWait>60);assert(!has('Listen to the call'));console.log('First call passed')
 }
 // Who calls, and when: awake, or asleep for a dormouse, only males where only they call, and nobody who is unwell or whose kind is another.
 {
  quiet();const can=()=>voicesHere().map(a=>a[0]).join();
  at(13);be('Frog');assert.equal(can(),'Frog');p.health=20;assert.equal(can(),'');be('Frog');p.breed=1;assert.equal(can(),'','a pool frog has no call here');p.breed=2;assert.equal(can(),'Tree frog');
  be('Cricket');let day=!profileOf('Cricket').nocturnal;at(day?13:23);be('Cricket');assert.equal(can(),'Cricket');p.gender='Female';assert.equal(can(),'');
  be('Hazel dormouse');at(13);assert.equal(can(),'Hazel dormouse','asleep by day');at(23);assert.equal(can(),'');at(13);be('Hedgehog');assert.equal(can(),'');at(23);assert.equal(can(),'Hedgehog');
  be('Hedgehog');tool='food';assert.equal(can(),'');tool='';show('care');singing=null;singWait=0;step();assert(!singing,'never over a page');quiet();
  for(let id of voiceKeys.filter(k=>voices[k].at==='tank')){let k=baseOf(id),v=voices[id];at(profileOf(k).nocturnal===!v.nap?23:13);be(k);if(k!==id)p.breed=1+breeds[k].indexOf(id);quiet();assert.equal(can(),id);singWait=0;step();assert(singing,id);every(()=>{draw();layout()});heardVoice(id);show('voice');voiceNow=id;every(layout);quiet()}
  delete p.breed;assert.equal(heard2(),13);console.log('Who calls passed')
 }
 // In Watch nobody has to tap, and no page opens. The book says that there is something new.
 {
  state.calls={got:{},news:[]};at(13);be('Frog');quiet();watchMode(true);singing=null;singWait=0;step();assert(singing);for(let i=0;i<40;i++)step();assert.equal(panel,'');assert.equal(heard2(),1);assert.deepEqual([...state.calls.news],['Frog']);watchMode(false);quiet();
  tab=0;show('book');every(layout);tap('Calls you have heard');assert(has('Common frog call'));tap('Common frog call');assert(!state.calls.news.length);quiet();
  // From the hide and the garden.
  scene='lookout';startGuest('owl');guestNow.stage='calm';assert.equal(voicesHere().length,0,'not seen yet');guestNow.seen=true;singing=null;singWait=0;step();assert.equal(singing?.id,'owl');for(let i=0;i<30;i++)step();assert(voiceHeard('owl'));guestNow=null;
  quiet();state.yard??=null;scene='yard';yard();const real=yardGuest;yardGuest=()=>'Robin';singing=null;singWait=0;step();assert.equal(singing?.id,'Robin');openVoice('Robin');every(layout);assert(sees('A song for winter'));yardGuest=()=>'Goldfinch';assert.equal(voicesHere().length,0);yardGuest=real;quiet();
  // The whole book, empty and full, and the two decorations.
  let far=k=>decorPrizes[k][3](state);assert.equal(far('musicbox'),callsHeard());for(let full of [false,true]){state.calls={got:full?Object.fromEntries(voiceKeys.map(k=>[k,clock])):{},news:full?[...voiceKeys]:[]};assert(valid(JSON.parse(JSON.stringify(state))));for(voicePage=0;voicePage<3;voicePage++)every(()=>{show('calls');layout()});assert(far('gramophone')===(full?21:0))}
  for(let id of voiceKeys){openVoice(id);every(layout)}quiet();
  for(let bad of [5,{},{got:[],news:[]},{got:{Cow:5},news:[]},{got:{Frog:'x'},news:[]},{got:{Frog:5},news:['Toad']},{got:{Frog:5},news:['Frog','Frog']}]){let s=JSON.parse(JSON.stringify(state));s.calls=bad;assert(!valid(s),JSON.stringify(bad))}
  let old=JSON.parse(JSON.stringify(state));delete old.calls;assert(valid(old));console.log('Collecting passed')
 }
 // Nobody leaves after a long life unless the player says so. The reminders end once it may stay.
 {
  state.calls={got:{},news:[]};quiet();at(13);be('Frog');p.life=14;p.born=clock-40*DAY;growOld(t,p,clock);assert(p.farewell&&freeToGo(p));assert(guide(t,stats(t)).includes('or stay with you'));assert.equal(bayAlert(t)[1],'Goodbye');
  for(let i=0;i<30;i++)growOld(t,p,clock+i*DAY);assert.equal(t.pet,p,'it waits for ever');show('farewell');every(layout);assert(sees('as long as you like')&&sees('Bond and release'));tap('Let it stay');assert(p.stays&&!freeToGo(p));assert.equal(panel,'');
  assert(!guide(t,stats(t)).includes('back to the wild'));assert.notEqual(bayAlert(t)?.[1],'Goodbye');assert(valid(JSON.parse(JSON.stringify(state))));let bad=JSON.parse(JSON.stringify(state));bad.tanks[0].pet.stays='x';assert(!valid(bad));
  // It can still go at any time, and its profile says so.
  quiet();profileTab=0;show('pet');assert(sees('Free to go to the wild'));tap('Bond and release');assert(has('Release into the wild'));quiet();
  // The first time that anybody is free to go, one page says so and shows where.
  delete p.farewell;delete p.stays;p.born=clock-9*DAY;p.life=60;state.friends=[];assert(canLeave(p)&&goReady());every(()=>{show('readynews');layout()});assert(sees('whenever you are ready'));tap('Show me where');assert.equal(panel,'diary');quiet();
  state.intro={calls:1};assert.equal(introQueue()[0],'letgo');state.friends=[{kind:'Frog'}];assert(!goReady());state.friends=[];p.born=clock-DAY;assert(!goReady());p.born=clock-9*DAY;console.log('Staying passed')
 }
 // After a release, one page shows what it did on the graph of that kind, now and in a month.
 {
  show('letgo');let b=(draw(),hits.find(h=>h.label.startsWith('Release ')));b.fn();assert.equal(panel,'released');every(layout);tap('How did that help?');assert.equal(panel,'lifted');every(layout);for(let w of ['frogs','With you','Without you','In a month','not a real count'])assert(sees(w),w);
  let q=groupFor('Frog');assert(storyAt(q,clock+30*DAY)>storyAt(q,clock)&&storyAt(q,clock)>storyAlone(q,clock),'the picture tells the truth');tap('Open the full graph');assert.equal(panel,'history');quiet();openLift();assert.equal(liftID,q.id);tap('All graphs');assert.equal(panel,'trends');quiet();
  for(let g of groups){state.reserve.homes[g.kind]=1;liftID=g.id;show('lifted');layout()}delete state.reserve;quiet();openLift();assert.equal(panel,'');console.log('Graph passed')
 }
 // Nobody plays with a sleeper. Photos and foraging are still fine, and a game goes on as soon as it wakes.
 {
  quiet();t.pet=p;state.menus=null;for(let kind of ['Frog','Hedgehog','Minnow']){let night=profileOf(kind).nocturnal;at(night?13:23);be(kind);p.born=clock-9*DAY;assert(sleepAt(p,clock));let c=state.coins;for(let mode of ['sport',profileOf(kind).style]){startGame(mode);assert(!game,kind)}assert(/Shh! Pebble sleeps until 9/.test(toast),toast);assert.equal(state.coins,c);
   show('explore');every(layout);assert(sees('Asleep until 9'));tap('Play');assert(!game);show('care');every(layout);tap('Play');assert(!game);quiet();p.fun=5;assert(!guide(t,stats(t)).includes('wants to play'));
   startGame('photo');assert(game);leaveGame();at(night?23:13);p.born=clock-9*DAY;startGame('sport');assert(game,kind+' is awake');leaveGame()}
  at(23);be('Frog',{feeds:0});startGame('sport');assert(game,'somebody who just moved in is too excited to sleep');leaveGame();be('Frog');show('goals');draw();let claims=hits.filter(h=>h.label==='Claim');claims[2].fn();assert(/asleep/.test(toast),toast);quiet();
  // Foraging around a sleeper pays what a game would, with the same rest and the same daily limit.
  t.cells[21].o='leaves';state.dayBook=null;delete p.playPaid;let coins=state.coins;startGame('search');assert(game);winGame(game);assert(state.coins>=coins+2&&state.coins<=coins+4);assert.equal(state.dayBook.plays,1);assert.equal(state.dayBook.counts.games,1);leaveGame();coins=state.coins;for(let i=0;i<6;i++){startGame('search');winGame(game);leaveGame()}assert.equal(state.coins,coins,'rests like a game');
  at(13);p.born=clock-9*DAY;state.dayBook=null;delete p.playPaid;coins=state.coins;startGame('search');winGame(game);leaveGame();assert.equal(state.coins,coins,'by day a game pays, not this');quiet();console.log('Sleepers passed')
 }
 // The very first catch says what it dislikes, and what that will be good for.
 {
  state=blank(clock);state.muted=true;state.menus=newMenus();state.keeper={name:'Robin',man:true};for(let kind of ['Snail','Frog','Minnow']){let q=makePet(rollCritter(kind),clock);delete q.moonlit;state.wild??={};wildStock().carrier=[q];caught=q;caughtNew=true;caughtKind=false;revealAt=T-3;panel='catch';assert(homeless());every(layout);assert(sees('It dislikes:  '+keepAway[kind][0].toLowerCase().slice(0,5)),kind);assert(sees('choose who comes'))}console.log('First catch passed')
 }
}
