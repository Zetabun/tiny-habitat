// Run with node phase651.cjs. No words may end up under a box, a button or other words, for every species on every page about it. Then the way to a first fish.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const nil=()=>{},g={fillRect:nil,save:nil,restore:nil,drawImage:nil,beginPath:nil,clip:nil,rect:nil},el={getContext:()=>g,style:{},append:nil,replaceChildren:nil,getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),setPointerCapture:nil,setAttribute:nil};
vm.runInNewContext(src+'\n('+run+')()',{console,assert,window:{},innerWidth:320,innerHeight:568,requestAnimationFrame:nil,setTimeout:nil,clearTimeout:nil,document:{querySelector:()=>el,createElement:()=>el},localStorage:{getItem:()=>null,setItem:nil}});
function run(){
introDue=()=>''; let clock=new Date(2026,6,25,13).getTime(),where='',bugs=new Map,inside=false,seen=[],n=0;Date.now=()=>clock;
 const om=modalBox,of=frame,ot=txt,od=draw,bug=m=>{let k=m.replace(/\d+/g,'#');if(!bugs.has(k))bugs.set(k,[m,where,0]);bugs.get(k)[2]++};
 modalBox=(...a)=>{let r=om(...a);inside=true;seen=[];return r};
 frame=(x,y,w,h,...r)=>{if(inside&&w>20&&h>14)for(let [q,l,v,k] of seen)if(min(x+w,l+k)-max(x,l)>3&&min(y+h,v+8)-max(y,v)>0)bug(panel+' hidden: '+q);return of(x,y,w,h,...r)};
 txt=(q,x,y,c,al,sc)=>{q=String(q);let w=tw(q)*(sc||1),l=al==='left'?x:al==='right'?x-w:x-w/2;if(inside&&(sc||1)===1&&q.length>1){for(let [p,m,v,k] of seen)if(!(p===q&&abs(v-y)<2)&&min(l+w,m+k)-max(l,m)>2&&min(y+7,v+7)-max(y,v)>1)bug(panel+' over: '+p+' | '+q);if(l<X-93||l+w>X+93)bug(panel+' wide: '+q);seen.push([q,l,y,w])}return ot(q,x,y,c,al,sc)};
 const ob=btn;btn=(q,x,y,w,h,fn,st,ic,price,...r)=>{let need=tw(String(q))+(ic?17:0)+(price?tw(String(price))+18:0);if(need+4>w)bug((panel||scene)+' tight button: '+q+' '+need+' in '+w);return ob(q,x,y,w,h,fn,st,ic,price,...r)};
 draw=()=>{inside=false;seen=[];until=0;od();inside=false;seen=[]};
 const look=(k,p)=>{panel='';show(k);trail.length=0;if(panel!==k)return;where=p;n++;draw()};
 for(let [w,h] of [[320,568]]){innerWidth=w;innerHeight=h;resize();
 for(let kind of kinds)for(let breed=0;breed<=(breeds[kind]?.length||0);breed++)for(let mode of ['young','adult','pair','elder','moonlit']){
  state=blank(clock);state.muted=true;state.coins=900;state.keeper={name:'Robin',man:true};scene='home';panel=tool='';game=null;startTank();state.tanks.push(newTank(clock));state.slots=3;let t=state.tanks[0];t.water=isFish(kind)?1:undefined;if(!t.water)delete t.water;t.step=8;if(t.water&&mode==='adult')t.filter=clock;
  kinds.slice(0,20).forEach(discover);discover(kind);
  let mk=(gender,o={})=>{let p=makePet({...rollCritter(kind),breed,grown:mode!=='young',aged:0,gender,moonlit:mode==='moonlit',...o},clock);if(!breed)delete p.breed;p.name=mode==='pair'?'Marmaduke':'';p.feeds=4;discover(kind);return p};
  t.pet=mk('Male');routine(t,t.pet);initLife(t.pet);entry(t.pet);if(mode==='elder')t.pet.born=clock-t.pet.life*.95;if(mode==='pair'&&!loners.includes(kind)){t.mate=mk('Female');routine(t,t.mate);initLife(t.mate);entry(t.mate)}
  let c=mk('Female');c.held=clock;(wildStock().carrier??=[]).push(c);entry(c);state.known=[...new Set(state.known)];
  let id=[kind,breed,mode].join(' ');state.ribbons=[];
  for(let k of ['pet','stats','fit','likes','climate','care','feed','pair','timeline','memories','clock','impact','living','log','diary','stages','journal',...(t.water?['watercare','shoal']:[])])for(let tb of k==='pet'?[0,1,2,3,4]:[0]){profileTab=tb;try{look(k,id+' '+tb)}catch(e){bug('ERROR '+k+' '+e.message)}}
  {let all=state.wild.carrier;state.wild.carrier=[];wildStock().trips=9;t.pet.name='Marmaduke';wildStock().traps=[true,true,true,true];try{for(let k of ['pair','shoal','feed'])look(k,id+' alone');if(t.pet&&!t.mate&&seekPlan(t)&&setSeek(t,clock)){look('pair',id+' seeking');state.wild.set=null}}catch(e){bug('ERROR alone '+e.message)}state.wild.carrier=all;if(mode==='young'&&t.water)try{for(let q=0;q<3;q++){(t.shoal??=[]).push(mk('Female'));look('shoal',id+' shoal '+q)}}catch(e){}}
  for(let tb of [0,1]){try{openCritter(c,tb);trail.length=0;where=id;n++;draw()}catch(e){bug('ERROR critter '+e.message)}}
  let z=idOf(c);for(let q=0;q<6;q++)try{detail=z;show('detail');leafPage=q;photoIndex=0;trail.length=0;where=id+' leaf '+q;n++;draw()}catch(e){bug('ERROR detail '+e.message)}
  for(let q=0;q<3;q++)try{panel='';openRed(z);factTab=q;where=id+' red '+q;n++;draw()}catch(e){bug('ERROR red '+e.message)}
  try{panel='';openSorts(z);where=id;n++;draw();panel='';openTree(t.pet.seed);where=id;n++;draw();panel='';openDuo(z);where=id;n++;draw()}catch(e){bug('ERROR story '+e.message)}
  if(mode==='adult')for(let e of [0,1,2,3])try{panel='';openCard(z+':'+(breed?0:e));cardAt=T-9;where=id+' card '+e;n++;draw();look('cardhint',id+' '+e);look('needframe',id)}catch(e){bug('ERROR card '+e.message)}
  try{caught=c;caughtNew=caughtKind=true;revealAt=T-9;look('catch',id)}catch(e){bug('ERROR catch '+e.message)}
 }}
 // Places, traps and the bigger cards.
 state=blank(clock);state.muted=true;state.coins=900;state.keeper={name:'Robin',man:true};panel=tool='';startTank();tank().step=8;state.slots=6;for(let k of kinds)discover(k);wildStock().trips=40;wildStock().traps=[true,true,true,true];wildStock().bait=[3,3,3];
 for(let [w,h] of [[320,568]]){innerWidth=w;innerHeight=h;resize();
 for(let s=0;s<sites.length;s++){if(typeof sites[s]==='undefined')continue;for(let j=0;j<4;j++)for(let b=0;b<3;b++){spotID=s;trapID=j;lureID=b;for(let k of ['wild','odds','forest','outfit'])try{look(k,[sites[s][0],j,b].join(' '))}catch(e){bug('ERROR '+k+' '+e.message)}
  // The same pages for somebody who has bought nothing yet, where Buy buttons stand beside the names.
  if(!j&&!b)try{let w=wildStock();for(let coins of [0,900]){w.set=null;w.traps=[false,false,false,false];w.bait=[0,0,0];state.coins=coins;for(let k of ['wild','forest','outfit'])look(k,'bare '+sites[s][0])}w.traps=[true,true,true,true];w.bait=[3,3,3]}catch(e){bug('ERROR bare '+e.message)}
  if(!b)try{let w=wildStock();w.set=null;state.coins=900;if(setTrap(s,j,b,clock)){for(let k of ['wild','forest','outfit','explore'])look(k,'set '+[sites[s][0],j].join(' '))}w.set=null;w.traps=[true,true,true,true];w.bait=[3,3,3]}catch(e){bug('ERROR set '+e.message)}}}
 for(let id of cardIds)try{panel='';openCard(id);cardAt=T-9;where=id;n++;draw();look('cardhint',id)}catch(e){bug('ERROR card '+e.message)}
 for(let q of notices)try{panel='';openHistory(q);where=q.id;n++;draw();noticeID=q.id;look('notice',q.id);look('restored',q.id)}catch(e){bug('ERROR history '+e.message)}
 state.tanks[0].cells[9].g='soil';for(let k of keys(stock))for(let wet of [0,1])try{let t=tank();if(wet)t.water=1;else delete t.water;t.cells[50]={...(wet?{}:{g:'soil'}),o:k,at:clock-2*DAY,yieldPct:wet?100:40,vigour:80};focusTile=50;where=k+' '+wet;look('object',where);look('plantfact',where);tab=0;tool='';panel='';openShop(k);n++;where='shop '+k;draw()}catch(e){bug('ERROR item '+k+' '+e.message)}
 for(let k of keys(helperInfo))try{look('helpers','')}catch(e){bug('ERROR help '+e.message)}
 for(let k of ['baitnews','rank','front','goals','decor','regulars','colours','finds','sorts','trends','status','reserve','book','cards','moonalbum','friends','families','season','weather','night','tides','tales','stamps','natureweek','credits','changes','settings','sound'])for(let q=0;q<6;q++)try{tab=q%4;look(k,k+q);for(let h of hits.filter(h=>/^(Next|Page|More|Older)/.test(h.label)).slice(0,1)){h.fn();n++;draw()}}catch(e){bug('ERROR '+k+' '+e.message)}
 }
 assert(n>9000,n+' pages');assert.equal(bugs.size,0,[...bugs.values()].map(([m,w,c])=>c+' '+m+' ['+w+']').slice(0,60).join('\n'));console.log('Words passed on '+n+' pages');
 // The check itself works: a line that is covered is found.
 {panel='care';let y=modalBox(100,'Test');txt('Under the button',X,y+4,'b');btn('Go',X-40,y,80,20,()=>{});assert([...bugs.keys()].some(k=>k.includes('Under the button')));bugs.clear();panel='';inside=false}
 modalBox=om;frame=of;txt=ot;btn=ob;draw=od;
 // ---- The way to a first fish.
 const has=l=>{draw();return hits.some(h=>h.label===l)},tap=l=>{draw();let b=hits.findLast(h=>h.label===l);assert(b,l+' missing in '+(panel||scene)+': '+hits.map(h=>h.label));b.fn();draw()};
 const top=l=>{draw();let b=hits.findLast(h=>h.label===l),x=b.x+b.w/2,y=b.y+b.h/2;return hits.findLast(h=>x>=h.x&&x<h.x+h.w&&y>=h.y&&y<h.y+h.h)===b};
 function fresh(slots){state=blank(clock);state.muted=true;state.coins=900;state.keeper={name:'Robin',man:true};scene='home';panel=tool='';game=null;spotID=trapID=lureID=carryID=0;startTank();let t=tank(),p=makePet({...rollCritter('Snail'),grown:true},clock);p.name='Moss';p.feeds=4;t.pet=p;t.step=8;routine(t,p);initLife(p);state.slots=slots;for(let k of kinds.slice(0,8))discover(k);wildStock().trips=9;state.ribbons=[];return t}
 const waiting=k=>{let p=makePet({...rollCritter(k),grown:true},clock);p.held=clock;(wildStock().carrier??=[]).push(p);return p};
 // With no empty tank, the fish page goes to the bays and says what to do.
 fresh(2);show('fishnews');tap('Water tank');assert.equal(scene,'bays');assert.equal(panel,'');assert(toast.includes('Buy a tank'));
 fresh(1);show('fishnews');tap('Water tank');assert.equal(scene,'bays');assert(toast.includes('Open another bay'));
 // A new tank can be filled in one tap, and that button is not under the glass.
 fresh(2);waiting('Field mouse');state.tanks.push(newTank(clock));changeView('home',1);panel='';assert(has('Make it a water tank'));assert(top('Make it a water tank'));tap('Make it a water tank');assert.equal(panel,'watertank');tap('Fill with water');let t=tank();assert.equal(t.water,1);assert.equal(has('Make it a water tank'),false);
 // The player just asked for a water tank, so the hint must not ask to drain it for a mouse.
 let h=guideStep(t,stats(t));assert(/with a rod/.test(h[0]),h[0]);h[1]();assert.equal(panel,'outfit');dismiss();wildStock().traps[FISHTRAP]=true;h=guideStep(t,stats(t));assert(/ready for a fish/.test(h[0]),h[0]);
 let f=waiting('Stickleback');assert.equal(guestFor(t),f);assert.equal(guestFor(newTank(clock)).kind,'Field mouse');h=guideStep(t,stats(t));assert(/Plant 2 pondweed/.test(h[0]),h[0]);
 // Only fish are waiting and the one empty tank is dry: the hint still offers water. With a water tank free, it stays quiet.
 state.wild.carrier=[f];let dry=newTank(clock);assert.equal(guestFor(dry),undefined);t.water=undefined;delete t.water;assert.equal(guestFor(dry),f);
 // Numbers read as a first step when nothing is there yet, and as the rest when some is.
 t.water=1;t.cells[50]={o:'pondweed',at:clock,yieldPct:0,vigour:80};h=guideStep(t,stats(t));assert(/Plant 1 more pondweed/.test(h[0]),h[0]);
 // A home on land with things in it is never offered a flood.
 fresh(2);state.tanks.push(newTank(clock));changeView('home',1);panel='';tank().cells[3]={g:'soil'};assert.equal(has('Make it a water tank'),false);
 // The news about fish is one hint in six until it has been read, not one tip in twenty five.
 fresh(1);let q=tank();for(let [k,...at] of [['soil',1,2,3,4,5,6],['leaves',1,2],['twigs',5,6],['dish',40],['water',1,2,3,4,5,40]])for(let i of at){if(!left(q,k))buy(q,k);assert(place(q,k,i,clock),k+i)}Object.assign(q.pet,{food:90,drink:90,fun:90});q.chores=[];let seenFish=0;for(T=0;T<800;T+=10)seenFish+=/You can keep fish now/.test(guideStep(q,stats(q))?.[0]||'');assert(seenFish>=8,'fish news '+seenFish);
 let tips=new Set;for(T=0;T<40000;T+=10)tips.add(guideStep(q,stats(q))?.[0]);assert(tips.size>15,'only '+tips.size+' different hints');
 console.log('First fish passed');console.log('Phase 65.1 passed')
}
