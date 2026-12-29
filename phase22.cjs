// Run with node phase22.cjs. Choosing and naming the shopkeeper, using the script shipped in index.html.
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
 function resident(kind,o={}){let t=fresh(),p=caughtOne(kind,{name:'Fern',...o});state.wild.carrier=[];t.pet=p;if(isFish(kind))t.water=1;t.step=8;delete p.held;p.feeds=1;p.born=clock-6*DAY;routine(t,p);initLife(p);state.ribbons=[];return t}
 const screens=[[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]],night=noon+11*HR;
 const crab='Hermit crab',near=(a,b,d=.01)=>Math.abs(a-b)<=d,day=(m,d,h=12,min=0)=>new Date(2026,m-1,d,h,min).getTime(),shoreOpen=()=>{state.known=kinds.slice(0,14);for(let a of areas)if(a.key)wildStock()[a.key]=true};
 globalThis.prompt=()=>assert.fail('The device box must never open');
 const type=s=>{assert.equal(panel,'naming');for(let k of s)window.onkeydown({key:k})},named=s=>{tap('Change name');if(!s)rubOut();type(s);tap('Use this name');if(panel==='naming')tap('Cancel');assert.equal(panel,'keeper')};
 const quiet=()=>{until=0;if(panel)dismiss();if(state.moon)state.moon.news=[];if(state.menus)state.menus.news=[];state.ribbons=[];zoom=null},every=f=>{for(let [w,h] of screens){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 let drawnArt=[];const spr0=spr,drawing0=drawing;spr=(id,...a)=>{drawnArt.push(id);return spr0(id,...a)};drawing=(id,...a)=>{drawnArt.push(id);return drawing0(id,...a)};
 const art=()=>{drawnArt=[];draw();return drawnArt},begin=()=>{clock=noon;reset(blank(noon));state.muted=true;T=5;quiet();draw()};
 // ---- A new game asks who runs the shop before anything else, and never twice.
 {begin();assert(unstaffed());every(layout);assert.deepEqual([...hits.map(h=>h.label)],['Sound off','Settings','Choose shopkeeper','About','Bring my game']);assert(!sees('Mabel')&&!art().includes('keeper'));
 tap('Choose shopkeeper');assert.equal(panel,'keeper');assert(sees('Who runs the shop?'));every(layout);dismiss();assert(!state.keeper&&has('Choose shopkeeper'),'Closing it asks again');tap('Choose shopkeeper');
 tap('Male shopkeeper');assert(sees('Alfie'));assert(!state.keeper,'Nothing is kept until it is confirmed');tap('Female shopkeeper');assert(sees('Mabel'));tap('Male shopkeeper');
 tap('Change name');every(layout);tap('Cancel');assert.equal(hiring.name,'Alfie');for(let bad of ['','123','   ']){named(bad);assert.equal(hiring.name,'Alfie',bad)}until=0;named('WWWWWWWWWW');assert(tw(hiring.name)<=52&&hiring.name.startsWith('WW'));
 named('  R0wan!<b>');assert.equal(hiring.name,'Rwanb');named('Rowan');assert.equal(hiring.name,'Rowan');tap('Female shopkeeper');assert.equal(hiring.name,'Rowan','A chosen name is kept');tap('Male shopkeeper');
 tap('Open the shop');assert.deepEqual(copy(state.keeper),{man:true,name:'Rowan'});assert.equal(panel,'');until=0;ok();assert(sees("I'm Rowan!"));assert(has('Find a critter')&&!has('Choose shopkeeper'));assert(art().includes('keeperMan')&&!drawnArt.includes('keeper'));every(layout);
 state=restoreWorld(copy(state));assert.equal(keeperName(),'Rowan')}
 console.log('New game choice passed');
 // ---- The chosen keeper and name are used everywhere, in every scene and at every size.
 for(let man of [false,true])for(let name of ['Jo','Rowan','Mary-Ann']){assert.equal(cleanKeeper(name),name);let t=resident('Frog');state.keeper={name,man};quiet();state.guide=true;ok();
 let mine=man?'keeperMan':'keeper',other=man?'keeper':'keeperMan';
 scene='home';draw();let a=art();assert(!a.includes(other));openShop('soil');assert(sees(name)&&!sees('Mabel'));assert(art().includes(mine));dismiss();
 visitCounter();quiet();a=art();assert(a.includes(man?'bigKeeperMan':'bigMabel')&&!a.includes(man?'bigMabel':'bigKeeperMan'));assert(sees(name));every(layout);tap('Talk to '+name);assert.equal(panel,'goals');dismiss();
 openFloor();if(panel)assert(sees(name)||panel!=='newfloor');quiet();assert(has(name));tap(name);every(()=>{quiet();layout()})}
 for(let i=0;i<shopPieces.stool.length;i++)assert(!String(shopPieces.stool[i]).includes('Mabel'));
 console.log('Keeper art and name passed');
 // ---- Older saves keep Mabel, are never stopped at the door, and can change their mind.
 {let t=resident('Frog');delete state.keeper;assert.equal(keeperName(),'Mabel');assert(!unstaffed());ok();state=restoreWorld(copy(state));assert.equal(keeperName(),'Mabel');quiet();
 show('settings');every(layout);assert(has('Export save')&&has('Import save'));tap('Shopkeeper');assert(sees('Your shopkeeper')&&has('Go back'));every(layout);tap('Male shopkeeper');tap('Go back');assert(!state.keeper);tap('Shopkeeper');assert.equal(hiring.man,false,'Unsaved changes are dropped');tap('Male shopkeeper');let coins=state.coins;tap('Save changes');assert.equal(keeperName(),'Alfie');assert.equal(state.coins,coins);ok();
 until=0;openShopfront();every(layout);tap('Shopkeeper');assert.equal(panel,'keeper');dismiss();
 beginPractice();assert(!unstaffed());assert.equal(keeperName(),'Alfie');startTank();draw();endPractice();quiet();assert.equal(keeperName(),'Alfie');
 for(let bad of ['Rowan',{},{name:'Rowan'},{name:'',man:true},{name:'<b>',man:true},{name:'Abcdefghijk',man:true},{name:7,man:true},{name:'Jo',man:1}]){let q=copy(state);q.keeper=bad;assert(!valid(q),JSON.stringify(bad))}}
 console.log('Older saves and changing keeper passed');
}
