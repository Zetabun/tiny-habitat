// Run with node phase341.cjs. Water that goes down: drinks, evaporation, topping up and what the dish shows, using the script shipped in index.html.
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
 const fill=(t,o='dish',i=40,w=1)=>{Object.assign(t.cells[i],{o,w,at:clock-DAY});t.cells[i].dry=clock+evap(stats(t),t.cells[i]);if(o==='pond')for(let j of footprint('pond',i))if(j!==i)t.cells[j].ref=i;return t.cells[i]};
 // Hours until it is empty, with the critters living as they do.
 const lasts=(t,a)=>{let from=clock;for(let n=0;n<600&&a.w;n++){clock+=HR/2;advance(t,clock);for(let p of both(t)){p.food=p.fun=100}}return (clock-from)/HR};
 // ---- One drink brings the next drop half an hour nearer, by itself, by hand and at breakfast.
 {let t=awake('Frog',{drink:52}),a=fill(t),full=a.dry-clock;clock+=20*60000;advance(t,clock);assert.equal(t.pet.sipTile,40);assert.equal(a.dry-(clock-20*60000),full-DRINK);t.pet.drink=40;let was=a.dry;assert(giveDrink(t));assert.equal(a.dry,was-DRINK);assert(!giveDrink(t));assert.equal(a.dry,was-DRINK,'Nobody was thirsty');ok();
 let m=partner(t);t.pet.drink=m.drink=40;was=a.dry;giveDrink(t);assert.equal(a.dry,was-2*DRINK,'Two drinks for a pair');t.pet.drink=40;m.drink=100;was=a.dry;giveDrink(t);assert.equal(a.dry,was-DRINK);ok();
 t=asleepFrog({food:20,drink:20});a=fill(t);was=a.dry;giveMeal(t,'scraps');assert.equal(a.dry,was-DRINK);ok()}
 // ---- A drink can finish a dish, and never leaves a broken time behind.
 {let t=awake('Frog',{drink:20}),a=fill(t);a.dry=clock+60000;t.barrel=0;assert(giveDrink(t));assert.equal(a.dry,clock);assert.equal(t.pet.drink,100);clock+=1000;advance(t,clock);assert.equal(a.w,0);assert(hasJob(t,'Refill',40));assert.equal(drinkFrom(t),'sip');ok()}
 // ---- How long it lasts: less than evaporation alone, less for a pair, and close to what the page says.
 {let empty=lasts({...awake('Frog'),pet:null},{w:0}),t=awake('Frog'),a=fill(t),said=waterLasts(t,40)/HR,one=lasts(t,a);t=awake('Frog');partner(t);a=fill(t);let saidTwo=waterLasts(t,40)/HR,two=lasts(t,a);
 assert.equal(empty,0);assert(one>19&&one<23,'one '+one);assert(two>16&&two<one,'two '+two);assert(near(said,one,3)&&near(saidTwo,two,4),[said,one,saidTwo,two].join());
 t=awake('Frog');a=fill(t,'pond',18,6);said=waterLasts(t,18)/HR;let pond=lasts(t,a);assert(pond>48&&pond<72,'pond '+pond);assert(near(said,pond,7),said+' '+pond);
 t=awake('Frog');fill(t);fill(t,'dish',44);assert(waterLasts(t,44)>waterLasts(t,40),'Only the first is drunk from')}
 // ---- Away for a day gives the same water as watching it.
 {let go=steps=>{let t=awake('Frog'),a=fill(t,'pond',18,6);let to=clock+30*HR;if(steps)for(;clock<to;){clock+=HR/4;advance(t,clock)}else{clock=to;advance(t,to)}return [a.w,a.dry,t.pet.sipAt]};let a=go(true),b=go(false);assert.equal(a[0],b[0]);assert(near(a[1],b[1],HR*1.01),a+' '+b)}
 // ---- Levels, topping up and packing.
 {let t=awake('Snail'),a=fill(t);state.barrel=3;assert.equal(waterLevel(t,a),1);assert.equal(canPlace(t,'water',40),'Already full');let span=a.dry-clock,look=(f,s)=>{a.w=1;a.dry=clock+round(span*f);focusTile=40;show('object');assert(sees(s),s+': '+look0());layout()},look0=()=>{words=[];draw();return words.join(' ')};
 look(.9,'Full');assert(has('Full'));look(.6,'Half full');look(.2,'Nearly empty');assert(sees('Lasts about'));tap('Top up  ×1');assert.equal(state.barrel,2);assert.equal(a.w,1,'Still one pour');assert.equal(waterLevel(t,a),1);assert.equal(canPlace(t,'water',40),'Already full');quickWater(t,40);assert.equal(state.barrel,2);dismiss();ok();
 t.bag.water=0;a.dry=clock+round(span*.2);assert(place(t,'pack',40));assert.equal(t.bag.water,0,'A nearly empty dish gives no pour back');a=fill(t);assert(place(t,'pack',40));assert.equal(t.bag.water,1);
 a=fill(t,'pond',18,3);state.barrel=9;quickWater(t,18);assert.equal(a.w,6);ok();a.w=0;assert.equal(waterLevel(t,a),0)}
 assert.deepEqual([HR/3,HR*5,HR*18,HR*35,HR*60,HR*72].map(lastsFor),['about an hour','about 5 hours','about 18 hours','about 35 hours','about 2½ days','about 3 days']);
 // ---- The dish is drawn lower as it empties.
 {let t=awake('Snail'),a=fill(t),span=a.dry-clock,real=spr,got=[];spr=(id,...q)=>{if(/^dish/.test(id))got.push(id);return real(id,...q)};let at=(w,f)=>{a.w=w;a.dry=clock+round(span*f);got=[];objectArt(t,40,a);return got[0]};assert.deepEqual([at(1,1),at(1,.6),at(1,.2),at(0,0)],['dish','dishHalf','dishLow','dish']);spr=real;
 for(let id of ['dishHalf','dishLow'])assert.deepEqual(copy(sprites[id].map(l=>l.length)),copy(sprites.dish.map(l=>l.length)),id)}
 // A scorpion still drinks from its prey, and no dish is touched.
 {let t=awake('Scorpion',{drink:40});grow(t,'rock');t.cells[20].w=0;clock+=60000;advance(t,clock);assert(t.pet.drink>90);ok()}
 console.log('Drinks, evaporation, how long water lasts and topping up passed');
 every(()=>{for(let [o,i,w] of [['dish',40,1],['pond',18,6],['pond',18,2],['dish',40,0]])for(let f of [1,.5,.1]){let t=awake('Frog'),a=fill(t,o,i,w);a.dry=clock+round((a.dry-clock)*f);focusTile=i;show('object');layout();dismiss();layout()}});
 console.log('Water pages at seven screen sizes passed')
}
