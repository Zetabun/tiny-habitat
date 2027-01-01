// Run with node phase23.cjs. Species cards, milestones, the folder, frames and stands, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
// An egg that finishes while the game is closed is counted by a cold start.
assert(sandbox.closed,'A save with an egg in it');data=sandbox.closed;const later={...sandbox,closed:undefined};
vm.runInNewContext(src+"\nassert.equal(storageBad,false);assert.equal(state.incubator.eggs[0],null);assert.equal(carried().length,1);assert.equal(state.cards.hatched,1);assert(valid(JSON.parse(JSON.stringify(state))));console.log('Hatching while away passed')",later);
function run(){
 const copy=o=>JSON.parse(JSON.stringify(o)),noon=new Date(2026,11,26,12).getTime();
 let clock=noon,words=[],inside=false;Date.now=()=>clock;
 const open=modalBox,paint=draw,print=txt,dice=Math.random;
 modalBox=(...a)=>{inside=true;return open(...a)};draw=()=>{inside=false;paint();inside=false};
 txt=(s,x,...rest)=>{words.push(String(s));let w=tw(String(s))*(rest[3]||1),l=rest[2]==='left'?x:rest[2]==='right'?x-w:x-w/2;if(inside)assert(l>=X-92&&l+w<=X+92,panel+' text too wide: '+s);return print(s,x,...rest)};
 function fresh(tankToo=true){clock=noon;state=blank(noon);state.intro={sets:noon,xp:noon};state.muted=true;panel=tool='';scene='home';absence=game=zoom=reaction=null;watching=false;T=5;until=0;spotID=trapID=lureID=eggID=carryID=0;profileTab=0;trapDrop=-99;if(tankToo){startTank();tank().last=noon;state.coins=900;wildStock().trips=1}return tank()}
 function look(){words=[];draw();return words.join(' ')}
 const sees=s=>look().includes(s),has=l=>{draw();return hits.some(h=>h.label===l)};
 function tap(label){draw();let b=hits.find(h=>h.label===label);assert(b,label+' missing in '+panel+': '+hits.map(h=>h.label));b.fn();draw()}
 function layout(){draw();for(let b of hits)assert(b.x>=0&&b.y>=0&&b.x+b.w<=W&&b.y+b.h<=H,[innerWidth,innerHeight,scene,panel,b.label].join(' '))}
 function build(t,k,...at){for(let i of at){if(!left(t,k))assert(buy(t,k),k);assert(place(t,k,i,clock),k+' @ '+i)}}
 function caughtOne(kind,o={}){let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);entry(p);return p}
 const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
 const ok=()=>assert(valid(copy(state)),'state is valid');
 function resident(kind,o={}){let t=fresh(),p=caughtOne(kind,{name:'Fern',...o});state.wild.carrier=[];t.pet=p;if(isFish(kind)){t.water=1;if(isSea(kind))t.salt=true}t.step=8;delete p.held;p.feeds=1;p.born=clock-6*DAY;routine(t,p);initLife(p);state.ribbons=[];return t}
 const screens=[[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]],night=noon+11*HR;
 const crab='Hermit crab',near=(a,b,d=.01)=>Math.abs(a-b)<=d,day=(m,d,h=12,min=0)=>new Date(2026,m-1,d,h,min).getTime(),shoreOpen=()=>{state.known=kinds.slice(0,14);for(let a of areas)if(a.key)wildStock()[a.key]=true};
 const quiet=()=>{until=0;if(panel)dismiss();if(state.moon)state.moon.news=[];if(state.menus)state.menus.news=[];state.ribbons=[];zoom=null},every=f=>{for(let [w,h] of screens){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const check=()=>{cardsAt=-9;checkCards()},owned=()=>copy(Object.keys(state.cards?.got||{})).sort(),find=(x,y)=>hits.findLast(h=>x>=h.x&&x<h.x+h.w&&y>=h.y&&y<h.y+h.h);
 // ---- Every card has words and art that fit, at each size, and four for every species, plus the achievements, the kinds and the full sets.
 {assert.equal(cardIds.length,kinds.length*4+starCards.length+keys(breeds).length*4+plantIds.length+1+pondIds.length+1);assert.equal(new Set(cardIds).size,cardIds.length);for(let a of starCards)assert(sprites[a[2]],a[0]);
 resident('Frog');state.known=kinds.slice();cardBook();for(let id of cardIds)state.cards.got[id]=1;ok();assert(state.known.every(met));
 for(let id of cardIds){openCard(id);let s=look(),q=cardInfo(id);assert(s.includes(q.title)&&s.includes(cardNo(id)),id);if(q.kind){let k=baseOf(q.kind);assert(s.includes(redList[q.kind][1])&&s.includes(species[k][3]));let w=wrap([species[k][1],speciesFacts[k][0],redList[q.kind][3],speciesFacts[k][1]][q.e===5?2:q.e],128);assert(w.length<=4,id+' is too long')}}
 every(()=>{for(let id of ['Frog:0','Hedgehog:3','star:town','Hermit crab:2']){openCard(id);layout()}for(let i=0;i<cardPages();i++){cardPage=i;show('cards');layout()}})}
 console.log('All 112 cards passed');
 // ---- Nothing during a new player's first home, then the first card arrives as a banner that never covers a button.
 {fresh();state.known=['Frog'];check();assert(!cardsHeld());let t=resident('Frog');quiet();T=50;check();assert.deepEqual(owned(),['Frog:0']);
 every(()=>{for(let at of [0,.05,.1,1]){bannerAt=T-at;layout();for(let l of ['Watch','Explore','Settings']){let h=hits.find(q=>q.label===l);assert.equal(find(h.x+h.w/2,h.y+h.h/2),h,l)}assert(has('New cards'))}});
 bannerAt=T;T+=7;assert(!has('New cards'),'It leaves by itself');T-=7;notify('Hello');bannerAt=T-5;draw();assert(!has('New cards'));until=0;assert(has('New cards'),'It waits behind another message');
 tap('New cards');assert.equal(panel,'card');assert(sees('New card!'));assert.equal(state.cards.news.length,0);tap('Folder');assert.equal(panel,'cards');assert.equal(cardPage,pageOf('Frog:0'));ok();dismiss()}
 // ---- Each milestone earns its own card, once.
 {let t=resident('Frog'),p=t.pet;quiet();check();p.healthy=71;cardID='Frog:1';assert.equal(cardInfo('Frog:1').n,2);p.healthy=5000;assert.equal(cardInfo('Frog:1').n,4,'Never full before the ribbon');
 entry(p).awards.push('Growing up');check();assert(hasCard('Frog:1')&&!hasCard('Frog:2'));p.daysPlayed=30;assert.equal(cardInfo('Frog:2').n,9);entry(p).awards.push('Best friend');check();assert(hasCard('Frog:2')&&!hasCard('Frog:3'));
 state.log.Frog.moonlit=true;check();assert(hasCard('Frog:3'));let was=copy(state.cards);T+=1;check();assert.deepEqual(copy(state.cards),was);
 state.tanks=[];state.log.Frog.awards=[];check();assert(hasCard('Frog:2'),'A card is kept for good')}
 // ---- Achievements.
 {let set={home:()=>state.awards=['Settled in'],walker:()=>state.known=kinds.slice(0,10),full:()=>state.known=kinds.slice(),paths:()=>{for(let a of areas)if(a.key)wildStock()[a.key]=true},shelf:()=>state.slots=6,roam:()=>{state.rack={n:1};tank().size='large'},little:()=>{for(let i=0;i<5;i++)hatchCount()},wild:()=>{state.reserve=newReserve(clock);state.reserve.homes={Frog:4,Newt:6}},moons:()=>state.moon={miss:0,got:kinds.slice(0,5),news:[]}};
 for(let k in set){if(k==='roam')continue;resident('Frog');quiet();check();assert(!hasCard('star:'+k),k);set[k]();check();assert(hasCard('star:'+k),k)}
 for(let a of starCards){let q=cardInfo('star:'+a[0]);assert(Number.isInteger(q.n)&&q.n>=0&&q.n<=q.of&&q.of>0,a[0])}}
 console.log('Milestones and achievements passed');
 // ---- An older save is given what it has earned in one go, and practice earns nothing.
 {let t=resident('Hedgehog');state.known=kinds.slice(0,12);state.log.Hedgehog.awards=['Growing up','Best friend'];delete state.cards;ok();state=restoreWorld(copy(state));quiet();check();state.rankUp=null;assert(cardsHeld()>=14);assert(sees('You earned '+cardsHeld()+' cards!'));tap('New cards');assert.equal(panel,'cards');
 let n=state.cards.news.length;tap('Open new  '+n);while(state.cards.news.length)tap('Next  '+state.cards.news.length);tap('Folder');assert(has(cardPage>kindPages()?'See species':'Achievements'));ok();dismiss();
 let was=JSON.stringify(state.cards);beginPractice();startTank();tank().step=8;state.known=['Frog'];check();hatchCount();assert(!state.cards);endPractice();assert.equal(JSON.stringify(state.cards),was)}
 // ---- Unknown species stay a mystery, and every missing card says how to earn it.
 {resident('Frog');quiet();check();for(let k of kinds)for(let e of [0,1,2,3]){let id=k+':'+e;if(hasCard(id))continue;cardID=id;show('cardhint');let s=look();if(k!=='Frog')assert(!s.includes(k)&&!s.includes(redList[k][1])&&s.includes('Mystery'),id);layout()}
 for(let i=0;i<cardPages();i++){cardPage=i;show('cards');draw();for(let k of kinds)if(k!=='Frog')assert(!hits.some(h=>h.label.includes(k)&&!h.label.includes('Every ')),k)}
 cardPage=0;show('cards');for(let i=0;i<cardPages();i++)tap('Next page');assert.equal(cardPage,0);tap('Previous page');assert.equal(cardPage,cardPages()-1);cardPage=starPage();tap('Missing Little ones');assert(sees('0 / 5')&&sees('Hatch 5 eggs.'));every(layout);dismiss();
 cardID='Newt:0';show('card');draw();assert.equal(panel,'cards','A card you do not have cannot be opened');dismiss()}
 console.log('Folder passed');
 // ---- Frames and stands: buying, hanging, swapping, storing and undoing. A card is only ever in one place.
 {let t=resident('Frog');state.known=kinds.slice(0,8);state.coins=5000;state.xp=starXP(9999);quiet();check();state.cards.news=[];openFloor();quiet();
 openCard('Frog:0');tap('Put on show');assert.equal(panel,'needframe');every(layout);dismiss();openFloor();quiet();
 for(let k in cardSlots){assert(shopPieces[k]);assert.equal(shopPieces[k][5],5);arranging=null;let n=roomNow().items.length;buyPiece(k);assert.equal(roomNow().items.length,n+1,k);ok()}arranging=null;quiet();every(()=>{quiet();layout()});
 openCard('Frog:0');tap('Put on show');let at=findCard('Frog:0');assert(at);ok();assert(has('Take down'));openHolder(at.a);assert(sees('Field card'));every(layout);
 let box=holders().find(q=>q.a.k==='cardcase').a;openHolder(box);assert(sees('An empty place'));tap('Place 2');assert.equal(panel,'cards');cardPage=pageOf('Frog:0');tap('Frog Field card');assert.equal(panel,'holder');assert.equal(box.c[1],'Frog:0');assert(!at.a.c.includes('Frog:0'),'It moved');ok();
 tap('Swap');cardPage=0;draw();tap(hits.find(h=>/Field card$/.test(h.label)&&!h.label.startsWith('Missing')).label);assert(box.c[1]&&box.c[1]!=='Frog:0');tap('Swap');tap('Cancel');assert.equal(panel,'holder');tap('Take down');assert.equal(box.c[1],null);ok();dismiss();
 // A missing card can be looked up while picking, but not hung.
 openHolder(box);pickCard(0);cardPage=starPage();tap('Missing Little ones');assert.equal(panel,'cardhint');dismiss();picking=null;
 hangTest();function hangTest(){openHolder(box);pickCard(0);hangCard('Frog:0');dismiss()}
 startArranging();arranging.pick=roomNow().items.indexOf(box);storePiece();assert(!findCard('Frog:0'),'Back in the folder');ok();let stand=holders().find(q=>q.a.k==='cardstand').a;openHolder(stand);if(panel!=='cards')pickCard(0);hangCard('Frog:0');dismiss();
 undoRoom();assert.equal(holders().flatMap(q=>q.a.c||[]).filter(id=>id==='Frog:0').length,1,'Undo cannot copy a card');ok();arranging=null;
 state=restoreWorld(copy(state));assert(findCard('Frog:0'))}
 // ---- With no cards yet, a frame says so.
 {resident('Frog');state.coins=900;state.xp=starXP(999);quiet();openFloor();quiet();buyPiece('cardframe');arranging=null;quiet();usePiece(holders()[0].a);assert.equal(panel,'');assert.equal(toast,'Earn a card first')}
 console.log('Frames, stands and cases passed');
 // ---- Damaged saves are refused.
 {resident('Frog');state.coins=900;state.xp=starXP(999);quiet();check();openFloor();quiet();buyPiece('cardframe');arranging=null;ok();let bad=f=>{let q=copy(state);f(q);assert(!valid(q),String(f))},it=q=>q.interior.rooms.flatMap(r=>r.items).find(a=>a.k==='cardframe'),other=q=>q.interior.rooms[0].items.find(a=>a.k!=='cardframe');
 bad(q=>q.cards=7);bad(q=>q.cards.got=[]);bad(q=>q.cards.got={'Dragon:0':1});bad(q=>q.cards.got['Frog:0']=-1);bad(q=>q.cards.got['Frog:4']=1);bad(q=>q.cards.news=['Newt:0']);bad(q=>q.cards.news=['Frog:0','Frog:0']);bad(q=>q.cards.hatched=.5);bad(q=>it(q).c=['Newt:0']);bad(q=>it(q).c=[]);bad(q=>it(q).c=['Frog:0',null]);bad(q=>it(q).c='Frog:0');bad(q=>other(q).c=['Frog:0']);bad(q=>it(q).c=['toString']);
 let q=copy(state);it(q).c=['Frog:0'];assert(valid(q));it(q).c=[null];assert(valid(q))}
 console.log('Damaged saves passed');
 // ---- An egg that hatches while the game is closed still counts.
 {let t=resident('Woodlouse');quiet();check();hatchCount();state.cards.hatched=0;state.incubator=newIncubator(clock);state.incubator.eggs[0]={kind:'Woodlouse',child:{...rollCritter('Woodlouse'),moonlit:false},ms:INCUBATE-600000,wet:MIST,dial:eggWarmth.Woodlouse,turns:0,turnMs:0};ok();globalThis.closed=JSON.stringify(state)}
}
