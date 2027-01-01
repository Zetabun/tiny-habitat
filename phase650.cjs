// Run with node phase650.cjs. The pond book, its cards, cuttings, and the help pages for fish and plants, using the script shipped in index.html.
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
 function resident(kind,o={}){let t=fresh(),p=caughtOne(kind,{name:'Fern',...o});state.wild.carrier=[];t.pet=p;if(isFish(kind)){t.water=1;if(isSea(kind))t.salt=true}t.step=8;delete p.held;p.feeds=1;p.born=clock-6*DAY;routine(t,p);initLife(p);state.ribbons=[];return t}
 const screens=[[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]],night=noon+11*HR;
 const crab='Hermit crab',near=(a,b,d=.01)=>Math.abs(a-b)<=d,day=(m,d,h=12,min=0)=>new Date(2026,m-1,d,h,min).getTime(),shoreOpen=()=>{state.known=kinds.slice(0,14);for(let a of areas)if(a.key)wildStock()[a.key]=true};
 const quiet=()=>{until=0;if(panel)dismiss();if(state.moon)state.moon.news=[];if(state.menus)state.menus.news=[];state.ribbons=[];zoom=null},every=f=>{for(let [w,h] of screens){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const check=()=>{cardsAt=-9;checkCards()},owned=()=>copy(Object.keys(state.cards?.got||{})).sort(),find=(x,y)=>hits.findLast(h=>x>=h.x&&x<h.x+h.w&&y>=h.y&&y<h.y+h.h); const asleepFrog=(o={})=>{let t=resident('Frog');clock=night;t.last=clock;Object.assign(t.pet,{name:'Pip',feeds:3,food:40,drink:40,fun:60},o);t.step=8;state.guide=false;quiet();return t};
 const nine=t=>{let d=new Date(clock);if(d.getHours()>=9)d.setDate(d.getDate()+1);d.setHours(9,0,0,0);return +d},run=(t,to)=>{for(let at=t.last+HR;at<to;at+=HR){clock=at;advance(t,at)}clock=to;advance(t,to)};
 const five=['hornwort','milfoil','waterlily','starwort','bistort'],bare=t=>{for(let a of t.cells)for(let k in a)delete a[k];return t},pool=()=>{let t=bare(fresh());t.water=1;t.step=8;state.coins=5000;state.known=kinds.slice();state.guide=false;return t};
 const lay=(t,k,g,...at)=>{for(let i of at){if(g)t.cells[i].g=g;if(k)Object.assign(t.cells[i],{o:k,at:clock-3*DAY,yieldPct:0,vigour:90})}},spot=k=>afloat.includes(k)?3:52,grown=(t,k,i=spot(k))=>{lay(t,k,'',i);t.cells[i].yieldPct=100;return i};
 // A page and a card come with the first full growth, live or while the player is away.
 {let t=pool();assert(pondIds.length===8&&pondIds.every(k=>plantFacts[k]&&pondSpread[k]&&stock[k]&&waterOnly.includes(k)));assert.equal(new Set(pondIds).size,8);
 lay(t,'milfoil','sand',52);t.last=clock;assert(!pondMet('milfoil'));run(t,clock+DAY);assert(pondMet('milfoil'));assert(state.pond.got.milfoil>noon&&state.pond.got.milfoil<=clock);ok();check();assert(hasCard('pond:milfoil')&&!hasCard('pond:hornwort'));assert(cardInfo('pond:hornwort').how.includes('water tank'));
 let first=state.pond.got.milfoil;t.cells[52].yieldPct=0;run(t,clock+DAY);assert.equal(state.pond.got.milfoil,first,'the first time only');
 // A land tank teaches nothing about ponds, and a plant grown before the update counts straight away.
 let l=bare(fresh());lay(l,'grass','soil',20);l.last=clock;run(l,clock+2*DAY);assert(!state.pond);t=pool();grown(t,'bistort');check();assert(hasCard('pond:bistort'));assert(!hasCard('star:pondplants'));for(let k of pondIds)pondGrown(k,clock);check();assert(hasCard('star:pondplants'));ok();
 assert.equal(cardIds.length,250);assert.deepEqual(copy(cardIds.slice(241)),[...copy(pondIds).map(k=>'pond:'+k),'star:pondplants']);state.cards.news=[];
 for(let id of cardIds.slice(241)){openCard(id);every(layout);assert.equal(pageOf(id),pondPage());assert(sees(cardNo(id)))}for(let k of pondIds)assert(wrap(pondSpread[k],128).length<=4&&wrap(plantFacts[k][1],158).length<=3&&wrap(pondSpread[k],158).length<=2,k);
 cardPage=pondPage();show('cards');assert(sees('Pond plants'));every(layout);tap('Next page');assert.equal(cardPage,0);state.cards.got={};for(let id of ['pond:hornwort','star:pondplants']){cardID=id;show('cardhint');every(layout);tap('Pond plants');assert(['pondplant','book'].includes(panel))}console.log('Cards passed')}
 // The book: a Plants tab with a water tank or the garden beds, and both sides when there are both.
 {let t=resident('Snail');tab=0;show('book');assert(!has('Plants'));t=pool();state.yard=null;tab=0;show('book');tap('Plants');assert(sees('0 of 8 fully grown'));every(layout);tap('Hornwort page');assert(sees('Not fully grown yet'));every(layout);tap('Pond plants');assert.equal(panel,'book');
 for(let k of pondIds)pondBook().got[k]=clock;assert(sees('8 of 8 fully grown'));for(let k of pondIds){openPond(k);every(layout);assert(sees(plantFacts[k][0])&&sees('How it spreads'),k);assert(pondEaters(k).length>1&&pondEaters(k).every(f=>diets[f][k]))}
 openYard();delete state.yard.pace;dismiss();state.yard.plots.forEach((p,i)=>{if(!wildPlots.includes(i))p.n=3});state.yard.dug=[...digPlots];growBeds();assert(bedsOpen());scene='home';tab=3;bookPond=false;show('book');assert(sees('0 of 8 in flower'));every(layout);tap('Pond plants');assert(sees('fully grown'));every(layout);tap('Garden plants');assert(sees('in flower'));console.log('Book passed')}
 // Cuttings: from one full, healthy plant of each kind, every three days, three at most.
 {let t=pool();let i=grown(t,'hornwort');focusTile=i;show('object');assert(sees('Ready for a cutting')&&has('Take a cutting'));every(layout);let coins=state.coins;tap('Take a cutting');assert.equal(yardHas('hornwort'),1);assert.equal(t.cells[i].yieldPct,35);assert.equal(state.coins,coins);assert(!state.yard,'needs no garden');assert(!has('Take a cutting'));assert(sees('Next cutting in 3 days'));ok();
 t.cells[i].yieldPct=100;let j=grown(t,'hornwort',55);assert(cutBlock(t,j).startsWith('Next cutting'),'the kind rests, not only the plant');clock+=CUTWAIT;assert.equal(cutBlock(t,j),'');t.cells[j].vigour=40;assert(cutBlock(t,j).includes('healthier'));t.cells[j].vigour=90;addJob(t,'Mould',j);if(hasJob(t,'Mould',j))assert(cutBlock(t,j).includes('Clean'));t.chores=[];t.cells[j].yieldPct=99;assert(cutBlock(t,j).includes('Fully grown'));
 state.pond.cuts.hornwort=CUTS;assert(cutBlock(t,i).includes('enough'));state.pond.cuts.hornwort=1;
 // Planted for free, packed up as a cutting again, and never worth a coin.
 t.cells[55]={};coins=state.coins;let bag=t.bag.hornwort||0;assert(place(t,'hornwort',57,clock));assert(t.cells[57].picked);assert.equal(yardHas('hornwort'),0);assert.equal(state.coins,coins);assert.equal(t.cells[57].yieldPct,0,'starts small');ok();pack(t,57);assert.equal(yardHas('hornwort'),1);assert.equal(t.bag.hornwort||0,bag);
 openSupplies('hornwort');assert(sees('not to sell'));assert(!hits.some(h=>h.label.startsWith('Sell')));layout();
 // A bought one can still be sold, but the cutting is always the one that is planted first.
 assert(buy(t,'hornwort'));assert(place(t,'hornwort',57,clock));assert(t.cells[57].picked&&t.bag.hornwort===bag+1);
 // Undo and refund give the cutting back, not coins.
 assert(place(t,'pack',57,clock));t.ever=false;t.history=[];place(t,'hornwort',57,clock);undo(t);assert.equal(yardHas('hornwort'),1);ok();
 // The garden basket never lists it, and fresh saves are untouched.
 openYard();dismiss();show('gathered');assert(!sees('Grown here, or from the crows'));scene='home';dismiss();
 openPond('hornwort');state.pond.got.hornwort=1;t.cells[i].yieldPct=20;assert(has('Plant it'));tap('Plant it');assert.equal(tool,'hornwort');tool='';console.log('Cuttings passed')}
 // Saves: what is stored is checked, and older saves have nothing.
 {let t=pool();pondGrown('starwort',clock);returnGathered('starwort');state.pond.told={fish:true};ok();for(let bad of [{got:{oak:1}},{cuts:{starwort:-1}},{cuts:{starwort:.5}},{at:{starwort:'x'}},{told:{fish:1}},{told:{birds:true}},{got:[]}]){let s=copy(state);Object.assign(s.pond,bad);assert(!valid(s),JSON.stringify(bad))}let s=copy(state);delete s.pond;assert(valid(s));
 beginPractice();pondGrown('milfoil',clock);assert(!state.pond);endPractice();assert(!pondMet('milfoil'));console.log('Saves passed')}
 // Help: offered once each, when it matters, and always in the book.
 {let t=resident('Stickleback');state.guide=true;lay(t,'pondweed','sand',50,52);t.pet.feeds=1;t.pet.name='Fin';let h=helpHint(t);assert(h[0].startsWith('Fish live'));h[1]();assert.equal(panel,'fishhelp');every(layout);assert(sees('Filter')&&sees('Company'));tap('Plants');assert.equal(panel,'plantshelp');every(layout);tap('Done');assert.equal(panel,'fishhelp');tap('Done');assert.equal(helpHint(t),null);ok();
 t=resident('Snail');t.pet.name='Fern';state.guide=true;state.known=['Snail','Woodlouse'];lay(t,'grass','soil',20);assert.equal(helpHint(t),null);t.cells[20].yieldPct=100;h=helpHint(t);assert(h[0].includes('fully grown'));h[1]();every(layout);assert(sees('Fill a water tank'));assert(sees('garden opens'));dismiss();assert.equal(helpHint(t),null);
 let seen=new Set();delete state.pond;for(let i of [1,2,3,4])Object.assign(t.cells[i],{g:'soil',w:1,dry:clock+DAY});lay(t,'leaves','',1);lay(t,'twigs','',5,6);t.pet.food=t.pet.drink=t.pet.fun=80;t.chores=[];assert(homeFits('Snail',stats(t),t.pet),'home');for(T=0;T<400;T+=10)seen.add(guideStep(t,stats(t))[0]);assert([...seen].some(s=>s.includes('fully grown!')),'on screen');T=5;
 tab=2;show('book');every(layout);tap('Fish help');assert.equal(panel,'book','nothing in it is open yet');until=0;tap('Plants help');tap('More about growing');assert.equal(panel,'plantshelp');dismiss();
 // An empty water tank asks for the fish trap, then for the trip.
 t=pool();t.pet=null;state.wild.traps=[true,false,false];state.wild.carrier=[];state.wild.set=null;h=fishStep(t);assert(h[0].includes('with a rod'));h[1]();assert.equal(panel,'outfit');quiet();state.wild.traps[3]=true;h=fishStep(t);h[1]();assert.equal(trapID,FISHTRAP);quiet();scene='home';t.water=0;assert.equal(fishStep(t),null);
 show('');t.water=1;t.pet=caughtOne('Minnow',{name:'Fin'});routine(t,t.pet);initLife(t.pet);state.wild.carrier=[];show('watercare');every(layout);tap('How fish live');assert.equal(panel,'fishhelp');console.log('Help passed')}
 // Each picture draws at every hour and size.
 {let t=pool();for(let k of pondIds)pondBook().got[k]=clock;for(T=0;T<40;T+=3.3)for(let k of pondIds){openPond(k);look()}T=5;console.log('Pictures passed')}
 console.log('Phase 65 passed')
}
