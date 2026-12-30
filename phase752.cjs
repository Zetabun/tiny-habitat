// Run with node phase752.cjs. The names a new critter is offered, and the ideas on the naming page.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const nil=()=>{},g={fillRect:nil,save:nil,restore:nil,drawImage:nil,beginPath:nil,clip:nil,rect:nil},el={getContext:()=>g,style:{},append:nil,replaceChildren:nil,getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),setPointerCapture:nil,setAttribute:nil};
vm.runInNewContext(src+'\n('+run+')()',{console,assert,window:{},innerWidth:320,innerHeight:568,requestAnimationFrame:nil,setTimeout:nil,clearTimeout:nil,document:{querySelector:()=>el,createElement:()=>el},localStorage:{getItem:()=>null,setItem:nil}});
function run(){
 const noon=new Date(2026,6,8,13).getTime();let clock=noon;Date.now=()=>clock;
 let words=[];const ot=txt;txt=(s,...a)=>{words.push(String(s));return ot(s,...a)};
 const look=()=>{words=[];until=0;state.ribbons=[];if(state.cards)state.cards.news=[];draw();return words.join(' ')},sees=s=>look().includes(s),tap=l=>{draw();let h=hits.findLast(h=>h.label===l);assert(h,l+' missing in '+(panel||scene)+': '+hits.map(h=>h.label));h.fn();draw()};
 const layout=()=>{look();for(let h of hits)if(h.w<W-4)assert(h.x>=-1&&h.x+h.w<=W+1&&h.y>=-1&&h.y+h.h<=H+1,[panel||scene,h.label,h.x,h.y,h.w,h.h,W,H].join())};
 const every=fn=>{for(let [w,h] of [[320,568],[360,640],[375,667],[390,844],[430,932],[768,1024],[1280,720]]){innerWidth=w;innerHeight=h;resize();fn()}innerWidth=390;innerHeight=844;resize()};
 const g0=el0(),has=l=>{draw();return hits.some(h=>h.label===l)},page0=()=>shelfPage(aisleItems(tab),8,storePage).items;
 function el0(){return document.querySelector().getContext()}
 const copy=o=>JSON.parse(JSON.stringify(o)),ok=()=>assert(valid(copy(state)),'state is valid'),quiet=()=>{panel=tool='';until=0;zoom=null;scene='home';state.ribbons=[];lull=clock+59000;if(state.moon)state.moon.news=[];if(state.cards)state.cards.news=[]};
 function home(k,name){let t=newTank(clock),p=makePet({...rollCritter(k),grown:true,seed:1,moonlit:false},clock-9*DAY);p.name=name;p.feeds=4;t.pet=p;t.ever=true;t.step=8;if(isFish(k)){t.water=1;if(isSea(k))t.salt=true}routine(t,p);initLife(p);for(let i=0;i<20;i++)t.cells[i]={g:'soil'};t.chores=[];return t}
 // One tank for each kind named, all looked after, with the sets already introduced.
 function shop(...list){clock=noon;state=blank(clock);state.muted=true;state.coins=300;state.keeper={name:'Robin',man:true};state.slots=6;state.known=['Snail','Frog','Hedgehog','Cricket','Gecko','Perch','Minnow','Toad'];state.temps=2;delete state.menus;state.wild={...wildStock(),trips:9};state.homes={news:[]};shopData().regulars=[1,1,1,0,0,0];shopData().next=clock+9e5;state.intro={toys:clock,snaps:clock,fair:clock,sets:clock};for(let [i,k] of list.entries())state.tanks.push(home(k,['Moss','Dot','Nutmeg','Pip','Bartholomew1'][i]));game=absence=practice=null;watching=false;T=5;coinSpot=null;sliding=null;quiet();return state.tanks[0]}
 const caughtOne=(kind,o={})=>{let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);entry(p);return p};
 // ---- The lists.
 {let all=[...petNames,...moonlitNames,...keys(species).flatMap(k=>{let l=kindNames[k].split(' ');assert.equal(l.length,8,k);return l})],low=all.map(s=>s.toLowerCase());assert(petNames.length>200);assert.equal(new Set(low).size,all.length,low.filter((s,i)=>low.indexOf(s)!==i).join());
 for(let s of [...all,...kinds.map(k=>species[k][2])])assert(/^[A-Z][a-z]{1,11}$/.test(s),s);assert.deepEqual(keys(kindNames).filter(k=>!species[k]),[]);console.log(all.length+' names passed')}
 // ---- Forty catches of one species get forty names, and hardly any stand for more than a few in fifty new games.
 for(let k of ['Snail','Frog','Perch']){shop('Snail');state.wild.carrier=[];let got=[];for(let i=0;i<40;i++){let p=caughtOne(k,{seed:i*241+7});p.name='';let s=freshName(p);assert.equal(freshName(p),s,'It stays the same');p.name=s;got.push(s);if(i>5){let q=state.wild.carrier.shift();state.friends=[{name:q.name},...(state.friends||[])]}}assert.equal(new Set(got).size,40,k);
 assert(got.filter(s=>[species[k][2],...kindNames[k].split(' ')].includes(s)).length>=6)}
 {let n={};for(let i=0;i<100;i++){shop('Woodlouse');let p=caughtOne('Snail',{seed:floor(i*97.3)});p.name='';let s=freshName(p);n[s]=(n[s]||0)+1}assert(keys(n).length>=55,keys(n).length+' different');assert(max(...Object.values(n))<=9);console.log('First snail in 100 games: '+keys(n).length+' different names')}
 // ---- A Moonlit one, a kind of its own, no seed, and every name taken.
 {shop('Snail');let p=caughtOne('Frog',{seed:5,moonlit:true});p.name='';assert(moonlitNames.includes(freshName(p)));p=caughtOne('Frog',{breed:1});delete p.seed;p.name='';assert(ideasFor(p).includes(freshName(p)));state.friends=ideasFor(p).map(name=>({name}));assert(ideasFor(p).includes(freshName(p)),'Old friends share when nothing is left')}
 // ---- The buttons offer the same name and give it, and Idea never offers one that a neighbour has.
 {let t=shop('Snail','Frog'),p=t.pet;p.name='';state.friends=[];show('pet');look();let s=freshName(p);assert(hits.some(h=>h.label==='Call it '+s));state.tanks[1].pet.name=petNames[3];tap('Choose a name');assert.equal(typing.text,s);assert(!typing.ideas.includes(petNames[3]));let seen=new Set();for(let i=0;i<60;i++){tap('Idea');seen.add(typing.text)}assert(seen.size>35);
 for(let q of [[320,568],[390,844],[844,390],[1363,936]]){innerWidth=q[0];innerHeight=q[1];resize();typing.text=[...ideasFor(p)].sort((a,b)=>tw(b)-tw(a))[0];look()}tap('Cancel');for(let n of ['Quicksilver','Marmalade']){p.name='';state.tanks[1].pet.name='';p.seed=1;look()}show('pet');tap('Call it '+freshName(p));assert(p.name);ok();console.log('Naming page passed')}
 console.log('Phase 75.2 passed')
}
