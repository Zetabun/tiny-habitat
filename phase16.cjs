// Run with node phase16.cjs. Heather hill, the spider, the gecko and the Moonlit page, using the script shipped in index.html.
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
 const sizes=[[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]],night=noon+11*HR;
 // ---- Heather hill opens at nine species, stays open, and says its own name properly.
 {fresh();state.known=kinds.slice(0,8);assert.equal(openAreas(),3);show('wild');tap('Locked Stone wall');assert(sees('9 species'));assert(!look().includes('the Heather'));
 assert(!setTrap(9,0,0),'No trap on a locked hill');
 state.known=kinds.slice(0,9);assert.equal(openAreas(),4);let words=look();assert(!words.includes('the Heather'));
 assert.equal(placeName(0),'the '+areas[0].name);assert.equal(placeName(3),'Heather hill');assert(valid(copy(state)));
 dismiss();show('wild');tap('Lone pine');assert.equal(spotID,11);assert(sees('Heather hill'));tap('Critters at Lone pine');assert.equal(panel,'odds');assert(sees('Lone pine'));tap('To heather hill');assert.equal(panel,'forest');layout()
 }
 for(let k of ['Spider','Gecko']){let best=0;for(let s=9;s<12;s++)for(let j=0;j<3;j++)for(let b=0;b<3;b++){let {pool,weights,rate,sum}=chances(s,j,b),i=pool.indexOf(kinds.indexOf(k));if(i>=0)best=max(best,rate*weights[i]/sum)}assert(best>12&&best<70,k+' best odds '+best);
 for(let s=0;s<9;s++)assert(!chances(s,0,0).pool.includes(kinds.indexOf(k)),k+' lives only on the hill')}
 console.log('Heather hill unlock, names, map, trap spots and odds passed');
 // ---- Both newcomers live, behave, rest and help as described.
 for(let [kind,parts,at] of [['Spider',{soil:[1,2],branch:[4],twigs:[5,6],heather:[1,2],log:[9]},night],['Gecko',{sand:[1,2,3,4],lamp:[1],burrow:[9],branch:[5],heather:[11]},noon]]){
 let t=fresh();clock=at;t.last=at;for(let [k,a] of Object.entries(parts))build(t,k,...a);assert(eggFits(t,kind),kind+JSON.stringify(stats(t)));assert(eggNeeds(kind,stats(t)).every(q=>q));
 let p=caughtOne(kind);assert(settle(t,p));p.name='Fern';p.born=at-3*DAY;ok();
 for(let trait of keys(traits))for(let seed=0;seed<8;seed++){Object.assign(p,{trait,seed:seed*13+seed%7,food:90,drink:90,fun:90});let seen=new Set;for(T=0;T<240;T+=.5){let m=motion(t);assert(!m.sleep);seen.add(m.action)}assert(seen.has(0)&&seen.has(1),kind+' '+trait+' '+seed)}
 for(T=0;T<200;T+=.7)draw();assert.deepEqual(copy(state.log[kind].seen).sort(),[0,1],kind+' was observed');
 clock=at===noon?night:noon;assert(sleepAt(p,clock));draw();assert(lids[kind].every(([y,x,s])=>x+s.length<=sprites[kind][y].length),'Closed eyes fit the face');clock=at;
 assert(redList[kind]&&reserveSpots[kind]&&relics[kind]&&work[kind]&&influences[kind]&&lifeDays[kind]&&eggWarmth[kind]);
 assert(Math.max(...sprites[kind].map(r=>r.length))<=22,kind+' fits its frames');
 startGame('sport');assert.equal(game.mode,profiles[kind].style);assert.equal(game.token??profiles[kind].token,profiles[kind].token);draw();layout();leaveGame();
 for(let coat=0;coat<6;coat++){p.coat=coat;draw()}p.moonlit=true;draw();ok()
 }
 {let t=resident('Spider');build(t,'branch',4);build(t,'twigs',5);assert(!eggFits(t,'Spider'),'Spiders need cover');build(t,'log',9);build(t,'twigs',6);assert(eggFits(t,'Spider'));pack(t,4);assert(!eggFits(t,'Spider'),'Spiders need a branch')}
 {let t=resident('Gecko');build(t,'sand',1,2,3,4);build(t,'burrow',9);build(t,'branch',5);assert(!eggFits(t,'Gecko'),'Geckos need heat');build(t,'lamp',1);assert(eggFits(t,'Gecko'))}
 assert.equal(baitKinds[2].eats.includes('Spider')&&baitKinds[2].eats.includes('Gecko'),true);
 for(let k of ['branch','burrow','heather','slab']){fresh();state.coins=200;openShop(k);assert(sees(furnishings[k][0]));layout();assert(sprites[k])}
 assert(gardenPlants.includes('heather'));
 console.log('Spider and gecko homes, actions, games, rest and supplies passed');
 // ---- The seventh notice, its graph and the fuller lists.
 {let t=fresh();state.known=kinds.slice();state.reserve=newReserve(clock);let q=notices.find(q=>q.id==='spider');assert.equal(notices.length,7);assert.equal(redList.Spider[0],'VU');assert.equal(redList.Gecko[0],'LC');
 for(let [k,n] of Object.entries({frog:0}))state.reserve.pop[k]=n;ok();
 openReserve();tap('Graphs tab');assert.equal(panel,'trends');for(let i=0;i<9&&!has('Spiders graph');i++)tap(hits.find(h=>/^Page/.test(h.label)).label);assert(has('Spiders graph'));layout();openReserve();tap('Webs on the heath');assert.equal(panel,'notice');layout();
 let old=copy(state);delete old.reserve.pop.spider;if(old.reserve.past)delete old.reserve.past.spider;assert(valid(old),'A reserve from before the hill still loads');state=restoreWorld(old);assert.equal(popOf(q),0);openReserve();draw();show('trends');draw()
 }
 // ---- One page explains Moonlit, and every mention of it leads there and back.
 {let t=resident('Snail',{moonlit:true}),back=(from,go)=>{go();draw();if(from)assert.equal(panel,from);tap('About Moonlit');assert.equal(panel,'moonlit');layout();let s=look();
 for(let part of ['About 1 catch in '+Math.round(1/MOONLIT),'extra coin','Usual','Moonlit','drifting stars'])assert(s.replace(/\s+/g,' ').includes(part),part+' in '+s);if(from){tap('Back');assert.equal(panel,from)}};
 back('pet',()=>{profileTab=0;show('pet')});
 back('odds',()=>{spotID=0;show('odds')});
 let c=caughtOne('Frog',{moonlit:true});back('critter',()=>openCritter(c,0));
 back('catch',()=>{caught=c;caughtNew=false;revealAt=-99;show('catch')});
 tab=2;show('book');tap('Catching help');tap('Page 1/2');tap('More about moonlit critters');assert.equal(panel,'moonlit');assert(sees('You have found 2 of '+kinds.length));tap("Back");assert.equal(panel,"helpbook");dismiss();tab=0;
 openMoon('');draw();assert(has('Done'));tap('Done');assert.equal(panel,'');
 state.log={};openMoon('');assert(sees('not found one yet'));dismiss();
 c.moonlit=false;caught=c;show('catch');assert(!has('About Moonlit'));openCritter(c,0);assert(!has('About Moonlit'));dismiss()
 }
 // What the page promises is what the rules do.
 {let kin=n=>moonOdds({moonlit:n>0,stats:[5,5,5,5,5]},{moonlit:n>1,stats:[5,5,5,5,5]});assert.deepEqual([0,1,2].map(n=>Math.round(kin(n)*100)),[3,12,35]);
 let hits=0,seed=7;Math.random=()=>(seed=(seed*16807)%2147483647)/2147483647;for(let i=0;i<20000;i++)if(rollCritter('Frog').moonlit)hits++;Math.random=dice;assert(hits>320&&hits<480,'One in fifty: '+hits);
 let tips=(a,b)=>{let t=resident('Snail',{moonlit:a});if(b!=null)t.mate=makePet({...rollCritter('Snail'),breed:0,moonlit:b,grown:true},clock);let c=t.visitorTips||0,m=state.coins;state.street=undefined;for(let i=0;i<48;i++){clock+=HR/2;t.pet.food=t.pet.drink=t.pet.health=100;visitTip(t,t.pet,clock,clock+1)}return state.coins-m};
 let plain=tips(false),moon=tips(true);if(plain)assert(moon>plain,'Moonlit tips are bigger: '+plain+' '+moon);assert.equal(tips(false,true),tips(true,false),'Either of a pair counts, once');assert.equal(tips(true,true),tips(true,false))}
 console.log('Seventh notice, old reserves and the Moonlit page passed');
 // ---- Everything fits at every size with every species.
 for(let [w,h] of sizes){innerWidth=w;innerHeight=h;resize();
 let t=resident('Gecko',{moonlit:true});state.known=kinds.slice();wildStock().heather=wildStock().orchard=wildStock().wetland=true;state.reserve=newReserve(clock);for(let k of kinds)wildStock().eggs[k]=99;
 for(spotID=9;spotID<12;spotID++)for(let p of ['wild','forest','odds','outfit','basket','status','reserve','trends','moonlit','pet']){show(p);layout()}spotID=0;
 for(let k of kinds){openRed(k,'status');layout()}openNotice(notices[6]);layout();for(tab=0;tab<3;tab++){show('book');layout()}tab=0;
 caught=caughtOne('Spider',{moonlit:true});revealAt=-99;show('catch');layout();openCritter(caught,0);layout();for(let k of ['branch','slab']){openShop(k);layout()}dismiss()}
 innerWidth=390;innerHeight=844;resize();
 console.log('Every species at seven sizes passed')
}
