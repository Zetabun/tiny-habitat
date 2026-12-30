// Run with node phase360.cjs. Markings: how they are drawn, rolled, passed on, kept and shown, using the script shipped in index.html.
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
 const rows=t=>Object.fromEntries(mealRows(t).map(a=>[a.id,a])),dry=t=>t.cells.forEach(a=>{a.w=0}),awake=(kind,o={})=>{let t=resident(kind);clock=profileOf(kind).nocturnal?night:noon;t.last=clock;Object.assign(t.pet,{name:'Pip',feeds:3,food:40,drink:40,fun:60},o);t.step=8;state.guide=false;state.drunk=true;state.barrel=0;t.bag.water=0;t.cells.forEach(a=>{for(let k in a)delete a[k]});quiet();return t};
 const grow=(t,o,i=20,pct=100)=>{t.cells[i]={g:'soil',o,at:clock-DAY,growth:100,vigour:100,yieldPct:pct,w:1,dry:clock+DAY}};
 const partner=t=>{let m=caughtOne(t.pet.kind,{name:'Moss',gender:t.pet.gender==='Male'?'Female':'Male'});state.wild.carrier=[];delete m.held;m.feeds=2;m.born=clock-6*DAY;m.food=m.drink=30;routine(t,m);initLife(m);t.mate=m;return m};
 function starter(kind='Woodlouse',at=noon){clock=at;state=blank(at);state.keeper={name:'Mabel',man:false};state.menus=newMenus();state.muted=true;panel=tool='';scene='home';absence=game=zoom=null;watching=false;T=5;until=0;spotID=trapID=lureID=carryID=0;mapPeek=null;
 startTrip();dismiss();state.wild.trips=1;state.wild.bait[0]=1;let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false},clock);p.held=clock;state.wild.carrier=[p];discover(kind);entry(p);firstHome();dismiss();let t=tank(),c=carriedOne();
 for(let n=0;n<40&&!eggFits(t,c.kind);n++){let k,[,go]=homeStep(t,stats(t),c,a=>()=>{k=a});go();if(!left(t,k))assert(buy(t,k));let i=[27,28,35,36,26,34,20,19,18,21,...t.cells.keys()].find(i=>!canPlace(t,k,i));assert(place(t,k,i,clock),k)}
 assert(settle(t,c));t.pet.name='Pip';dismiss();quiet();return t}
 const second=(kind,at=noon)=>{let t=starter(kind,at);care(t,'food',20);clean(t,0);t.step=8;quiet();draw();dismiss();return t};
 const eyes=id=>sprites[id].flatMap((r,j)=>[...r].map((k,i)=>k==='k'||k==='.'?i+','+j:null)).filter(Boolean);
 // ---- Every marking stays on the body: never the outline, never outside it, and never most of the critter.
 {let looks=0;for(let k of kinds){let h=hide[k],rows=sprites[k],area=rows.join('').replace(/[k.]/g,'').length,black=new Set(eyes(k));assert(h,k);
 for(let pt=1;pt<6;pt++){let shapes=new Set();for(let l=0;l<LAYOUTS;l++){let a=markPixels(k,pt,l);assert(a.length>=2,[k,pt,l,a.length].join());assert(a.length<area*.62,[k,pt,l,a.length,area].join());for(let [i,j] of a)assert(!black.has(i+','+j)&&h.keys.includes(rows[j][i]),k);assert.equal(markPixels(k,pt,l),a,'Worked out once');shapes.add(JSON.stringify(a.slice().sort()))}assert(shapes.size>=3,[k,pt,shapes.size].join());looks+=shapes.size}
 for(let d of [1,2,3]){let a=detailPixels(k,d);if(d===2&&!h.mask)continue;assert(a.length>=2,[k,d,a.length].join());for(let [i,j] of a)assert(!black.has(i+','+j),k+' '+d)}
 if(facing.includes(k))for(let l=0;l<LAYOUTS;l++){let w=rows[0].length,a=new Set(markPixels(k,3,l).map(String));for(let m of a){let [i,j]=m.split(',').map(Number);if(h.keys.includes(rows[j][w-1-i]))assert(a.has([w-1-i,j].join())||a.has(m),k)}}}
 console.log(looks+' marking layouts stay on the body for all 20 species')}
 // ---- Drawn in every pose, coat and shade, awake, asleep, Moonlit and turned round. The sprite itself is never changed.
 {let before=JSON.stringify(sprites),n=0,real=rect;rect=(...a)=>{n++;assert(a.slice(0,4).every(Number.isFinite),a.join());assert(!/undefined|NaN/.test(String(a[4])),a.join());return real(...a)};
 const count=f=>{n=0;f();return n};
 for(let k of kinds)for(let look of [[0,0,2,0],[1,0,0,1],[2,1,1,2],[3,2,3,3],[4,3,4,1],[5,4,2,0]])for(let coat=0;coat<6;coat++)for(let moonlit of [false,true])for(let nap of [false,true]){let p={kind:k,coat,look,seed:look[0]*7+coat,born:clock,moonlit};petSprite(p,60,60,nap?1.5:2,moonlit,{},nap)}
 let bare={kind:'Snail',coat:1,seed:3};assert(count(()=>petSprite({...bare,look:[3,1,2,0]},60,60,2,false,{},false))>count(()=>petSprite(bare,60,60,2,false,{},false)));assert.equal(count(()=>petSprite({...bare,look:[0,1,2,0]},60,60,2,false,{},false)),count(()=>petSprite(bare,60,60,2,false,{},false)),'Plain is the look it always had');
 for(let [k,pose] of [['Hedgehog','Curled hedgehog'],['Hermit crab','Hidden crab'],['Earthworm','Earthworm long'],['Butterfly','Butterfly rest']])for(let l=0;l<LAYOUTS;l++)assert(count(()=>markArt({kind:k,look:[1,0,2,1],seed:l},pose,60,60,1,false,{}))>0,pose);
 for(let i of [0,1,2,3,4])for(let coat=0;coat<6;coat++){let f=furOf({coat,look:[0,0,i,0]});assert.deepEqual(copy(f),i===2?copy(palette(coat)):copy(f));if(i!==2){assert.equal(f,furOf({coat,look:[1,1,i,1]}));assert(Object.values(f).every(c=>/^#[0-9a-f]{6}$/.test(c)))}}
 assert.equal(furOf({coat:3,moonlit:true,look:[1,1,4,0]}),moonFur);rect=real;assert.equal(JSON.stringify(sprites),before)}
 // ---- Wild chances, and what young take from their parents.
 {for(let l of lookOdds)assert.equal(l.reduce((a,b)=>a+b),100);let n=20000,got=[0,1,2,3].map(()=>[0,0,0,0,0,0]),seen=new Set();for(let i=0;i<n;i++){let l=rollLook('Newt');assert(validLook(l));l.forEach((v,j)=>got[j][v]++);seen.add(l.join())}
 lookOdds.forEach((l,j)=>l.forEach((v,i)=>assert(Math.abs(got[j][i]/n*100-v)<2.2,[j,i,got[j][i]/n].join())));assert(seen.size>300);for(let i=0;i<2000;i++)assert.notEqual(rollLook('Moss sprite')[3],2,'No mask on a moss sprite');
 let c=[...Array(400)].map(()=>rollCritter('Frog')),ids=new Set(c.map(p=>[p.coat,p.look,p.seed%LAYOUTS].join()));assert(ids.size>330,'Few of 400 frogs match: '+ids.size);
 let A={kind:'Frog',coat:0,trait:'Lazy',stats:[5,5,5,5,5],seed:1,look:[1,1,0,1]},B={...A,seed:2,look:[5,4,4,3]},from=0,fresh=0,mixed=0;for(let i=0;i<4000;i++){let l=childOf(A,B).look;assert(validLook(l));let k=l.map((v,j)=>v===A.look[j]?'a':v===B.look[j]?'b':'new');from+=k.filter(v=>v!=='new').length;fresh+=k.includes('new');mixed+=k.includes('a')&&k.includes('b')}
 assert(from/16000>.84&&from/16000<.97,from/16000);assert(fresh>400&&fresh<2400,'Surprises happen, but not every time: '+fresh);assert(mixed>2600,'Most take after both');
 let old={...A};delete old.look;let marked=0;for(let i=0;i<1000;i++){let l=childOf(old,old).look;assert(validLook(l));marked+=l[0]>0||l[3]>0}assert(marked>400&&marked<850,'Older critters can have marked young: '+marked);
 let moon={...A,moonlit:true};assert(childOf(moon,moon).look.length===4)}
 console.log('Every pose, wild chances and family looks passed');
 // ---- Kept through a catch, a home, a baby, a goodbye, the scrapbook and a save.
 {let t=second('Frog');delete state.menus;assert(validLook(t.pet.look));let p=caughtOne('Snail',{look:[2,3,1,1]});assert.deepEqual(copy(p.look),[2,3,1,1]);p.name='Dot';remind(p,clock);assert.deepEqual(copy(state.friends[0].look),[2,3,1,1]);assert.equal(state.friends[0].seed,p.seed);ok();
 let s=copy(state),w=restoreWorld(copy(s));assert.deepEqual(copy(w.wild.carrier.at(-1).look),[2,3,1,1]);
 for(let bad of [[6,0,0,0],[0,5,0,0],[0,0,5,0],[0,0,0,4],[0,0,0],[1.5,0,0,0],'2010',[-1,0,0,0]])for(let where of [s=>s.wild.carrier.at(-1),s=>s.tanks[0].pet,s=>s.friends[0]]){let c=copy(state);where(c).look=bad;assert(!valid(c),JSON.stringify(bad))}
 // A critter from before markings keeps none, for good.
 let c=copy(state);delete c.tanks[0].pet.look;assert(valid(c));state=restoreWorld(c);resumeWorld(clock);clock+=HR;resumeWorld(clock);assert.equal(tank().pet.look,undefined);assert.equal(lookName(tank().pet),'Plain');ok();
 // Traps and eggs set before the update still work.
 let g={...rollCritter('Newt'),breed:0};delete g.look;assert(validLook(makePet(g,clock).look))}
 // ---- The look page and the links to it.
 {let t=second('Snail');delete state.menus;let p=t.pet;p.name='Wwwwwwwwwwww';state.known=kinds.slice();
 for(let l of [undefined,[0,0,2,0],[0,1,0,2],[4,2,4,1],[4,3,3,2],[5,4,1,3]])for(let moonlit of [false,true])for(let coat of [0,5]){if(l)p.look=l;else delete p.look;p.moonlit=moonlit;p.coat=coat;openLook(p);every(layout);assert(sees(coats[coat]));if(moonlit){tap('See its real colours');layout();tap('See by moonlight')}tap('Done')}
 for(let k of kinds){openLook({...rollCritter(k),breed:0,look:[4,3,1,2]});layout()}dismiss();
 p.moonlit=false;p.look=[2,1,1,1];show('pet');every(layout);tap('See its look');assert.equal(panel,'look');assert(sees('Striped with Socks')&&sees('Rust'));tap('Go back');assert.equal(panel,'pet');p.moonlit=true;assert(has('About Moonlit')&&has('See its look'));every(layout);dismiss();
 let q=caughtOne('Hermit crab',{look:[4,0,2,2]});openCritter(q,0);every(layout);tap('See its look');assert(sees('Dappled with a Mask'));tap('Go back');assert.equal(panel,'critter');dismiss();
 caught=q;caughtNew=true;revealAt=T-9;carryID=0;show('catch');assert(sees('Dappled with a Mask'));every(layout);q.moonlit=true;every(layout);dismiss();show('carrier');every(layout);dismiss();
 for(let a=0;a<6;a++)for(let d=0;d<4;d++)assert(tw(lookName({look:[a,0,2,d]}))<=150);ok()}
 console.log('Saves, older critters and the look page passed')
}
