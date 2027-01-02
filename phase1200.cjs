// 1.20.0: good neighbours: two species in one tank. Who gets along, moving in, swapping, meals while one sleeps, families, shoals, leaving, saves and drawing. See docs/HISTORY.md.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const nil=()=>{},g={fillRect:nil,save:nil,restore:nil,drawImage:nil,beginPath:nil,clip:nil,rect:nil},png='data:image/png;base64,'+Buffer.from([137,80,78,71]).toString('base64'),el={getContext:()=>g,style:{},append:nil,replaceChildren:nil,getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),setPointerCapture:nil,setAttribute:nil,toDataURL:()=>png,click(){saved.push(el.download)}};
let saved=[],later=[],kept={},heard={},phone={},addr={protocol:'https:',origin:'https://example.test',pathname:'/shop/',search:'',hash:''};
async function run(){
 const noon=new Date(2026,6,8,13).getTime();let clock=noon;Date.now=()=>clock;
 let words=[];const ot=txt;txt=(s,...a)=>{words.push(String(s));return ot(s,...a)};
 const look=()=>{words=[];draw();return words.join(' ')},sees=s=>look().includes(s),has=l=>{draw();return hits.some(h=>h.label===l)},tap=l=>{draw();let h=hits.findLast(h=>h.label===l);assert(h,l+' missing in '+(panel||scene)+': '+hits.map(h=>h.label));let r=h.fn();draw();return r};
 const layout=()=>{look();for(let h of hits)if(h.w<W-4)assert(h.x>=-1&&h.x+h.w<=W+1&&h.y>=-1&&h.y+h.h<=H+1,[panel,h.label,h.x,h.y,h.w,h.h,W,H].join())};
 const every=fn=>{for(let [w,h] of [[320,568],[375,667],[390,844],[430,932]]){innerWidth=w;innerHeight=h;resize();fn()}innerWidth=320;innerHeight=568;resize()};
 const quiet=()=>{panel='';trail=[];until=0;toast='';absence=null;game=null;tool='';scene='home';lull=0;actionUntil=0;reaction=null;if(state.cards)state.cards.news=[];state.ribbons=[]};
 for(let k of keys(intros))if(k!=='neighbours')intros[k][0]=()=>false;
 const good=why=>assert(valid(JSON.parse(JSON.stringify(state))),why),names=t=>residents(t).map(p=>p.name).join(' ');
 const homes={Snail:['leaves','log','moss','moss','moss','grass','leaves','grass'],'Stag beetle':['rotlog','rotlog','leaves','log'],Ladybird:['flower','flower','flower','grass','grass','grass','lantern','dish','clover'],Minnow:['crowfoot','pondweed','riverstones','riverstones','milfoil']};
 // A tank that suits both of a pairing, with the first at home.
 function bayFor(kind,name='Front'){
  let wet=isFish(kind),t=newTank(clock),list=homes[kind]||homes.Snail,spots=wet?[...t.cells.keys()].filter(bedTile):[18,20,22,28,34,36,38,45,50];if(wet){t.water=1;t.soiling=0;t.filter=true}
  t.cells.forEach((c,j)=>{if(!wet||bedTile(j))c.g=wet?'gravel':'soil';c.at=clock-DAY;if(!wet&&kind!=='Ladybird'&&j%3===0){c.w=1;c.dry=clock+9*DAY}});
  list.forEach((k,i)=>Object.assign(t.cells[wet?spots[i*2]:spots[i]],{o:k,at:clock-DAY,growth:0,vigour:100,yieldPct:100,...(k==='dish'&&{w:3,dry:clock+9*DAY})}));
  t.pet=who(kind,name);t.ever=true;t.step=8;t.last=clock;return t
 }
 function who(kind,name,o={}){let q=rollCritter(kind);delete q.moonlit;let p=makePet({...q,breed:0,grown:true,...o},clock-3*DAY);Object.assign(p,{name,feeds:4,food:60,drink:60,fun:90,health:95});return p}
 function shop(a,b,o={}){
  state=blank(clock);state.slots=6;state.muted=true;state.keeper={name:'Robin',man:true};state.known=[...new Set(neighbourly.flatMap(q=>q.slice(0,2)))];state.guide=false;state.intro={xp:clock-9*DAY,below:clock-9*DAY,neighbours:clock-9*DAY};
  let t=bayFor(a,'Front');state.tanks=[t];routine(t,t.pet);initLife(t.pet);entry(t.pet);let p=who(b,'Next',o);bag(p);for(let e of Object.values(state.log))e.pics=[];shopData().next=clock+9e9;quiet();return [t,p]
 }
 function bag(p){p.held=clock;entry(p);for(let e of Object.values(state.log))e.pics=[];(wildStock().carrier??=[]).push(p);return p}
 const pass=(t,h)=>{for(let i=0;i<h*4;i++){clock+=HR/4;advance(t,clock)}};

 // ---- Every pairing is real: it fits one tank, moves in, pays XP once and no coins, and the game can be saved.
 assert.equal(neighbourly.length,6);for(let [a,b,why] of neighbourly){
  assert(goodPair(a,b)>=0&&goodPair(b,a)>=0&&goodPair(a,a)<0);assert.equal(isFish(a),isFish(b));assert(wrap(why,164).length<=3,why);assert(Math.max(tempRange[a][0],tempRange[b][0])+2<=Math.min(tempRange[a][1],tempRange[b][1]),a+b);
  let [t,p]=shop(a==='Woodlouse'||a==='Snail'?'Snail':a,a==='Woodlouse'||a==='Snail'?'Woodlouse':b);t.pet.kind=a;p.kind=b;for(let q of [t.pet,p])delete q.fond;if(a==='Stag beetle')t.cells[44].o='leaves';
  assert(homeFits(a,stats(t),t.pet),a+' has a home with '+b+JSON.stringify(needRows(a,stats(t))));assert(eggFits(t,b),b+' fits with '+a+JSON.stringify(needRows(b,stats(t))));assert(canLodge(t,p));assert(!canPair(t,p)&&!canJoin(t,p));
  let coins=state.coins,xp=state.xp||0;assert(settle(t,p));assert.equal(t.side.pet,p);assert.equal(names(t),'Front Next');assert.equal(state.coins,coins);assert.equal(state.xp-xp,25);assert(goodDone(neighbourly[goodPair(a,b)]));assert.equal(goodCount(),1);good(a+' and '+b);
  assert(pickUp(t,p));assert(!t.side);assert(settle(t,p));assert.equal(state.xp-xp,25,'XP once for each pairing');every(layout);show('neighbours');every(layout);assert(sees('Next door'));good('again')
 }
 // Nobody else may share, and nothing moves in before the page has explained it.
 {let [t,p]=shop('Snail','Woodlouse');for(let k of kinds)if(k!=='Snail'&&!friendsOf('Snail').includes(k))assert(!canLodge(t,who(k,'X')),k);delete state.intro.neighbours;assert(!canLodge(t,p));assert(!settle(t,p));state.intro.neighbours=clock;
  let x=who('Earthworm','Third');bag(x);assert(settle(t,p));assert(!canLodge(t,x)&&!settle(t,x),'two sides at most');
  // The newcomer needs a home that suits it.
  let [u,q]=shop('Snail','Woodlouse');u.cells.forEach(c=>{if(c.o==='log'||c.o==='grass'||c.o==='leaves')delete c.o});u.cells[18].o='leaves';assert(!eggFits(u,'Woodlouse'));assert(!settle(u,q));openCritter(q,1);homeBay=0;every(layout);assert(has('Make the tank suit both'))}
 console.log('The six pairings passed');

 // ---- Changing places, and everybody's own needs.
 {let [t,p]=shop('Snail','Woodlouse'),a=t.pet;openCritter(p,1);homeBay=0;tap('Live with Front');assert.equal(panel,'neighbours');assert.equal(t.side.pet,p);tap('To front');assert.equal(t.pet,p);assert.equal(t.side.pet,a);assert.equal(panel,'neighbours');good('swapped');
  quiet();tap('Front next door');assert.equal(t.pet,a);assert.equal(panel,'pet');every(layout);tap('Swap');assert.equal(t.pet,p);tap('Swap');assert.equal(t.pet,a);profileTab=4;every(layout);tap('Neighbour');assert.equal(panel,'neighbours');tap('All good neighbours');assert.equal(panel,'goodlist');every(layout);tap('How it works');every(layout);profileTab=0;
  // Comfort follows each one's own list.
  quiet();t.cells.forEach(c=>{if(c.o==='log'||c.o==='grass'||c.o==='leaves')delete c.o});t.cells[18].o='leaves';t.chores=[];assert(!homeFits('Woodlouse',stats(t),p));assert(comfort(t,stats(t),p)<comfort(t));assert.equal(comfort(t,stats(t),a),comfort(t));assert(sideTip(t)[0][0].startsWith('Next, the neighbour'));sideTip(t)[0][1]();assert.equal(panel,'neighbours')}
 // ---- One sleeps while the other is up. Nobody is woken, and its share is kept.
 {let [t,p]=shop('Snail','Woodlouse'),a=t.pet;assert(settle(t,p));assert(sleepAt(a,clock)&&!sleepAt(p,clock));assert(!dozing(t));a.food=p.food=40;a.drink=p.drink=40;quiet();show('feed');every(layout);assert(sees('Sleepers get their share later.'));
  let fed=a.feeds,bond=a.bond;giveMeal(t,'scraps');assert.equal(a.food,40);assert.deepEqual(JSON.parse(JSON.stringify(a.later)),[55,0]);assert.equal(a.feeds,fed);assert.equal(a.bond,bond);assert.equal(p.food,55);
  assert(motion(t).sleep,'still asleep while the other eats');assert(!motion(sideView(t)).sleep);actionUntil=0;
  state.drunk=true;t.bag.water=3;giveDrink(t);assert.equal(a.drink,40);assert.equal(a.later[1],100);assert.equal(p.drink,100);assert(!thirsty(t));good('a share put aside');actionUntil=0;
  clock=new Date(2026,6,8,20,50).getTime();advance(t,clock);assert(a.later);p.food=80;clock+=HR;advance(t,clock);assert(!a.later);assert(a.food>30&&a.drink>60&&a.feeds===fed+1,'eaten on waking');
  // At night the other way round, with the woodlouse in front.
  leadShoal(t,p);assert(sleepAt(p,clock));p.food=30;a.food=30;t.chores=[];giveMeal(t,'scraps');assert.equal(p.food,30);assert.equal(a.food,55);assert.equal(p.later[0],55);actionUntil=0;
  let fun=p.fun=50;leadShoal(t,a);a.fun=20;care(t,'play');assert.equal(a.fun,100);assert.equal(p.fun,50,'a sleeper does not join in');actionUntil=0;
  // The feeder serves whoever is up, and keeps some for the sleeper.
  delete p.later;t.help={feed:{on:true,level:2,n:0}};a.food=10;p.food=10;serveMeal(t,clock,1);assert.equal(a.food,65);assert.equal(p.food,10);assert.equal(p.later[0],65);delete t.help;
  for(let bad of [[1],[1,101],'x',[-1,2]]){let s=JSON.parse(JSON.stringify(state));s.tanks[0].side.pet.later=bad;assert(!valid(s),String(bad))}}
 console.log('Swaps and shared meals passed');

 // ---- A family next to a neighbour. Only one side may be a family.
 {let [t,p]=shop('Snail','Woodlouse'),a=t.pet;a.gender='Female';assert(settle(t,p));let m=bag(who('Snail','Mate'));m.gender='Male';assert(canPair(t,m));assert(settle(t,m));assert.equal(residents(t).length,3);good('a pair and a neighbour');
  let w=bag(who('Woodlouse','Wife'));w.gender=p.gender==='Male'?'Female':'Male';assert(!sideMatch(t,w)&&!canPair(t,w));assert(leadShoal(t,p));assert.equal(t.pet,p);assert(!t.mate);assert(t.side.mate);assert(!canPair(t,w),'no second family');good('the pair at the side');every(layout);assert.equal(viewsOf(t).length,3);show('neighbours');every(layout);assert(sees('With its partner'));
  pass(t,5);assert(t.side.mate);assert(leadShoal(t,a));assert(t.mate&&!sideBusy(t));
  // With an egg or a baby in front, they stay where they are.
  t.brood={ms:0,at:clock,child:{...rollCritter('Snail')}};assert(!leadShoal(t,p));assert(t.pet!==p);delete t.brood;
  // Someone in the carrier who belongs with the neighbour is brought together with it.
  let [u,q]=shop('Snail','Woodlouse');assert(settle(u,q));let r=bag(who('Woodlouse','Match'));r.gender=q.gender==='Male'?'Female':'Male';assert(sideMatch(u,r));openCritter(r,1);homeBay=0;tap('Live with Next');assert(u.mate&&u.pet.kind==='Woodlouse'&&u.side.pet.kind==='Snail');good('matched')}
 // An egg in the incubator finds its parents, wherever they are in the tank, and a partner finds the one it was caught for.
 {let [t,p]=shop('Snail','Woodlouse'),a=t.pet;a.gender='Female';assert(settle(t,p));let m=bag(who('Snail','Mate'));m.gender='Male';assert(settle(t,m));state.incubator=newIncubator(clock);
  let egg=()=>({child:{...rollCritter('Snail'),breed:0,parents:[a.name,m.name],folk:[a.seed,m.seed]},ms:INCUBATE,wet:9*HR,turns:0,turnMs:0,dial:eggWarmth.Snail});assert(leadShoal(t,p));assert(!t.mate&&t.side.mate);state.intro.pals=1;
  let tip=sideTip(t);assert(tip[0][0].startsWith('Pairs only have eggs at the front'));assert.equal(duoPair('Snail').mate.kind,'Snail');
  assert.equal(nestFor(egg().child),t);state.incubator.eggs[0]=egg();tool='brush';hatchCup(0,clock,false);assert(state.incubator.eggs[0]&&t.pet===p,'not while the woodlouse is being looked after');tool='';hatchCup(0,clock,false);
  assert(!state.incubator.eggs[0]);assert(t.young);assert.equal(t.pet.kind,'Snail');assert(t.mate);assert.equal(t.side.pet,p);assert.equal(carried().length,0);for(let e of Object.values(state.log))e.pics=[];good('the baby is with its parents');every(layout);
  let [u,q]=shop('Snail','Woodlouse');assert(settle(u,q));let r=who('Woodlouse','Found');r.gender=q.gender==='Male'?'Female':'Male';r.meant=q.seed;bag(r);assert.equal(meantFor(r),u);assert.equal(seekFor({pair:q.seed,kind:'Woodlouse'}),q);takeHome(r);assert.equal(u.pet.kind,'Woodlouse');assert(u.mate);assert.equal(u.side.pet.kind,'Snail')}
 // A shoal with a bullhead: leaving, releasing and closing up.
 {let [t,p]=shop('Minnow','Bullhead'),a=t.pet;a.gender='Male';assert(settle(t,p));for(let n of ['Dash','Fin','Zip']){let m=bag(who('Minnow',n));m.gender='Male';assert(canJoin(t,m));assert(settle(t,m))}assert.equal(residents(t).length,5);assert(wholeShoal(t));assert.equal(family(t).length,4);good('shoal and bullhead');every(layout);openShoal();every(layout);assert(!sees('Next'));
  quiet();let n0=shoalAt(t).length;assert.equal(n0,3);assert(leadShoal(t,p));assert.equal(t.side.shoal.length,3);assert(!t.shoal);assert(!canJoin(t,who('Minnow','Extra')));every(layout);assert.equal(shoalAt(sideView(t)).length,3);show('neighbours');every(layout);assert(sees('With its shoal'));good('the shoal at the side');
  quiet();tap('Dash of the shoal');assert.equal(t.pet.name,'Dash');assert.equal(t.side.pet,p);
  assert(pickUp(t,t.pet));assert(t.pet&&t.pet.kind==='Minnow'&&t.side.pet===p);leadShoal(t,p);let z=t.side.pet;assert(pickUp(t,z));assert(t.side&&residents(t).length===3);good('one fewer');
  // The one in front goes home to the wild, and the others take the tank.
  state.reserve=newReserve(clock);assert(retire(t,p,clock));assert(!t.side);assert.equal(t.pet.kind,'Minnow');assert.equal(t.note||'','');good('released')}
 // The family leaves, and the neighbour has the tank to itself.
 {let [t,p]=shop('Snail','Woodlouse'),a=t.pet;assert(settle(t,p));assert(pickUp(t,a));assert.equal(t.pet,p);assert(!t.side);good('alone');
  // Released from the side.
  let b=bag(who('Snail','Back'));assert(settle(t,b));assert.equal(t.side.pet,b);state.reserve=newReserve(clock);assert(retire(t,b,clock));assert(!t.side);assert.equal(t.pet,p)}
 console.log('Families and shoals passed');

 // ---- Time. Both grow up, both can go exploring when nobody cares for them, and both come home.
 {let [t,p]=shop('Snail','Woodlouse'),a=t.pet;assert(settle(t,p));let g=[a.good,p.good];a.food=p.food=a.drink=p.drink=90;pass(t,3);assert(a.good>g[0]&&p.good>g[1],JSON.stringify([g,a.good,p.good,a.grown,p.grown,needRows('Snail',stats(t)),needRows('Woodlouse',stats(t)),t.chores,comfort(t),comfort(t,stats(t),p),t.last-clock]));good('after a while');
  for(let c of t.cells)if(c.o)c.yieldPct=0;let n=0;while(!t.gone&&n++<12){t.cells.forEach(c=>{c.yieldPct=0;if(c.o)c.at=clock;c.w=0});pass(t,12)}assert(t.gone,'left after days of neglect');assert.equal(t.gone.side.pet,p);assert(!t.side);assert(sees('Everybody here went exploring')||t.note.startsWith('Everybody here'));good('away');comeHome(t,clock);assert.equal(t.pet,a);assert.equal(t.side.pet,p);assert(p.food>=48);good('home');
  // Out of the game: it is kept in a save just as it was.
  let s=JSON.parse(JSON.stringify(state));assert.equal(s.tanks[0].side.pet.name,'Next')}
 // With three in a tank nobody stands on a sleeper, and a sleeper stays put.
 for(let two of [0,1]){let [t,p]=shop('Snail','Woodlouse');assert(settle(t,p));let m=who(two?'Woodlouse':'Snail','Third');(two?t.side:t).mate=m;residents(t).forEach(a=>{a.food=a.drink=90;routine(t,a)});quiet();
  let was=T,near=0,all=0,beds=new Map;for(let i=0;i<300;i++){T=was+i*2.3;let v=viewsOf(t),at=v.map(a=>motion(a));at.forEach((a,j)=>{if(!a.sleep)return;let k=v[j].pet,b=a.x+','+a.y;assert.equal(beds.get(k)??b,b,'a sleeper moved');beds.set(k,b);at.forEach((q,n)=>{if(v[n].pet.kind===k.kind)return;all++;if(abs(q.x-a.x)<10&&abs(q.y-a.y)<8)near++})})}
  T=was;assert(all>250&&near<all*.03,near+' of '+all)}
 // The Critter Cam films both of them, and says who is up.
 {let [t,p]=shop('Snail','Woodlouse');assert(settle(t,p));state.cam={at:clock-DAY};let from=clock;clock+=30*HR;startCam(from,clock);for(let n=from+HR;n<=clock;n+=HR){t.chores=[];for(let a of residents(t))a.food=a.drink=90;advance(t,n);if(camTape)camFilm(t,n)}stopCam(clock);assert(camRoll(0));openRecap(0);every(layout);let said=new Set;for(let s=0;s<camPlay.len;s+=.4)said.add(camSays(camPlay,camAt(camPlay,s))[1]);assert(said.has('Front is up while Next sleeps.')&&said.has('Next is up while Front sleeps.'),[...said].join());camShut();camRolls=null;delete state.cam}
 // Saves that make no sense are not accepted.
 {let [t,p]=shop('Snail','Woodlouse');assert(settle(t,p));let bad=(f,why)=>{let s=JSON.parse(JSON.stringify(state));f(s.tanks[0],s);assert(!valid(s),why)};
  bad(u=>u.side.pet.kind='Frog','a pairing that does not exist');bad(u=>u.side={},'nobody');bad(u=>u.side.pet.held=5,'in the carrier too');bad(u=>{u.pet=null},'no one in front');bad(u=>{u.side.mate={...u.side.pet,kind:'Snail'}},'a partner of another kind');bad(u=>{u.side.shoal=[u.side.pet]},'a shoal of woodlice');bad((u,s)=>{s.good={Snail:['Frog']}},'a made up pair');bad(u=>{u.side.court='x'},'bad number')}
 // ---- Everything drawn: the tank, shelves, the floor, pictures, both sides of the ground, day and night.
 for(let [a,b] of [['Snail','Woodlouse'],['Snail','Earthworm'],['Stag beetle','Woodlouse'],['Ladybird','Butterfly'],['Minnow','Bullhead']])for(let h of [13,23]){
  clock=noon;let [t,p]=shop(a,b);if(a==='Stag beetle')t.cells[44].o='leaves';assert(settle(t,p),a+b);clock+=(h-13)*HR;t.last=clock;
  for(let who of [t.pet,p]){quiet();leadShoal(t,who);for(let i=0;i<12;i++){T+=1.7;draw()}every(layout);for(let v of viewsOf(t)){let m=motion(v);assert(Number.isFinite(m.x)&&Number.isFinite(m.y));if(v.pet.kind==='Earthworm'&&m.sleep)assert(m.under,'an earthworm never sleeps on top')}
   if(burrowers[who.kind]){goBelow(t);every(layout);goBelow(t,false)}
   watching=true;draw();watching=false;scene='bays';every(layout);scene='floor';draw();quiet();openWho(t);every(layout);assert(sees('2 critters'));openPicture('critter',{p:who,t});for(cardLook=0;cardLook<3;cardLook++)draw();cardLook=0}}
 clock=noon;console.log('Drawing passed');

 // ---- How a player gets to know it: the page, the help book, and a nudge when somebody in the carrier would fit.
 {let [t,p]=shop('Snail','Woodlouse');delete state.intro.neighbours;state.known=['Snail','Frog','Minnow','Newt'];assert(!goodReady());assert(goodShut());state.known.push('Woodlouse');state.awards=['Settled in'];assert(settledIn());assert(goodReady());assert.equal(introReady('neighbours'),true);state.slots=1;assert(!goodReady());state.slots=6;
  openCritter(p,1);homeBay=0;assert(!has('Live with Front'));openIntro('neighbours');assert.equal(panel,'goodnews');for(let q of neighbourly)assert(wrap(duoLine(q),164).length<=2,pairName(q));every(layout);tap('See all six');assert.equal(panel,'goodlist');assert(sees('Meet them both first'));assert(sees('Ready to try'));every(layout);tap('Snail & woodlouse');for(let i=0;i<6;i++){goodPick=i;every(layout)}
  let tip=lodgeTip();assert(tip[0][0].includes('could live with Front'));tip[0][1]();assert.equal(panel,'critter');tap('Live with Front');assert.equal(lodgeTip().length,0);good('the first neighbours');
  openGood();assert(sees('1 of 6 have shared a tank'));assert(sees('Have lived together'));quiet()}
}
vm.runInNewContext(src+'\n('+run+')().then(()=>done())',{console,assert,saved,later,kept,heard,phone,addr,location:addr,history:{replaceState:(a,b,u)=>{addr.hash='';addr.to=u}},done:()=>console.log('Phase 120 checks passed'),Uint8Array,atob,navigator:phone,File:class{constructor(a,name,o){this.bytes=a[0];this.name=name;this.type=o.type}},URL:{createObjectURL:()=>'blob:x',revokeObjectURL:nil},window:{addEventListener:(k,f)=>{heard[k]=f}},innerWidth:320,innerHeight:568,requestAnimationFrame:nil,setTimeout:f=>later.push(f),clearTimeout:nil,document:{querySelector:()=>el,createElement:()=>el},localStorage:{getItem:k=>kept[k]??null,setItem:(k,v)=>{kept[k]=v}}});
