// Run with node phase450.cjs. The habit each of the first twenty species has of its own: when and where it happens, clues, coins, photos, saves and every screen size, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,Image:class{},requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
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
 function caughtOne(kind,o={}){let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);discoverKind(p,clock);entry(p);return p}
 const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
 const ok=()=>assert(valid(copy(state)),'state is valid');
 function resident(kind,o={}){let t=fresh(),p=caughtOne(kind,{name:'Fern',...o});state.wild.carrier=[];t.pet=p;if(isFish(kind)){t.water=1;if(isSea(kind))t.salt=true}t.step=8;delete p.held;p.feeds=1;p.born=clock-6*DAY;routine(t,p);initLife(p);state.ribbons=[];return t}
 const every=f=>{for(let [w,h] of [[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]]){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const log=kind=>(state.log??={})[kind]??={first:clock-60*DAY,traits:[],seen:[],stages:[],pics:[],relics:[],awards:[]};
 // Lets grown critters go on the given days before noon, through the reserve's own rules for keepsakes.
 function gone(kind,...days){let r=state.reserve??=newReserve(noon-60*DAY);for(let d of days){log(baseOf(kind)).relics.push({name:'Fern',at:clock-d*DAY,gift:'Lily pad',...(breedOf(kind)&&{breed:breedOf(kind)})});r.homes[kind]=(r.homes[kind]||0)+1}}
 const near=(a,b,e=.01)=>assert(Math.abs(a-b)<e,a+' is not '+b);
 const fill=(t,k,n,from=0)=>{for(let i=from;i<from+n;i++){if(!left(t,k))assert(buy(t,k),k);assert(place(t,k,i,clock),k+' @ '+i)}},rich=()=>{let t=fresh();state.coins=9000;return t};
 const kindsOf=k=>[k,...breeds[k]],meet=(id,o={})=>{let k=baseOf(id);discover(k);let p=caughtOne(k,{breed:breedOf(id),...o});Object.assign(p,o);entry(p);return p};
 const spring=h=>new Date(2026,3,14,h).getTime(),nightly=id=>!!profileOf(baseOf(id)).nocturnal,dice1=n=>()=>{n=n*16807%2147483647;return n/2147483647};
 // A grown critter of one kind at home, awake and content, with the first thing its habit needs.
 function home(id,{o=signatures[id].at?.[0],at=spring(nightly(id)?22:12),...rest}={}){
 let t=resident(id,{breed:0,gender:signatures[id].only||'Male',look:[0,0,2,0],...rest}),p=t.pet;clock=at;t.last=clock;p.born=clock-9*DAY;p.seed=7;p.trait='Curious';p.food=p.drink=p.fun=p.health=90;
 for(let c of t.cells){c.g='soil';delete c.o;delete c.w;delete c.ref}
 if(o==='pond'){t.cells[26].o='pond';t.cells[26].w=6;for(let j of [27,34,35])t.cells[j].ref=26}else if(o==='sand')t.cells[26].g='sand';else if(o)t.cells[26].o=o;if(o==='dish')t.cells[26].w=1;
 p.name='Fern';state.known=kinds.slice(0,13);entry(p);initLife(p);state.guide=false;return t
 }
 // Every moment of ten minutes when the habit is on.
 function moments(t,secs=600,step=.1){let list=[];for(T=40;T<40+secs;T+=step){let m=motion(t);if(m.action===2)list.push([T,m])}return list}
 const ids=kinds.filter(k=>!isFish(k));
 // ---- Twenty habits. Each happens now and then, in the right place, and can be watched from start to end.
 {assert(ids.every(id=>signatures[id]&&habitArt[id]));assert.equal(keys(signatures).length,kinds.length+breedNames.length);let names=new Set(keys(signatures).map(k=>signatures[k].name));assert.equal(names.size,56,'No two habits share a name');
 for(let id of ids){let g=signatures[id];assert(g.hint.length<75&&g.fact.length<75,id);assert(!/%/.test(g.hint+g.fact));for(let a of profileOf(id).acts)assert.notEqual(a,g.name);
 for(let o of g.at||[undefined]){if(o)assert(stock[o]||furnishings[o],id+' '+o);let t=home(id,{o}),list=moments(t,240,.15),share=list.length/1600;
 assert(share>.012&&share<.15,id+' '+o+' '+share);let A=area(t),s=list.map(a=>a[1].sign);assert(s.every(a=>a>=0&&a<=1),id);assert(Math.min(...s)<.2&&Math.max(...s)>.8,id+' from start to end');
 for(let [,m] of list)assert(m.x>=A.l&&m.x<=A.l+A.w&&m.y>=A.top&&m.y<=A.top+A.h&&!m.sleep&&!m.dining,id);
 if(o&&o!=='pond'){let [x,y]=residentPoint(t,26);assert(list.filter(a=>!a[1].visit).every(([,m])=>Math.abs(m.x-x)<25&&y-m.y>=-1&&y-m.y<=26),id+' is by the '+o)}
 for(let [at,m] of list.slice(0,3)){T=at;assert.equal(doing(t,t.pet),g.name);draw()}
 // The other two habits every species has can still be seen.
 let rest=new Set,k=profileOf(id).haunt||profileOf(id).home[0];if(k==='sand')t.cells[10].g=k;else if(k==='pond'){if(o!=='pond'){t.cells[10].o=k;t.cells[10].w=6;for(let j of [11,18,19])t.cells[j].ref=10}}else t.cells[10].o=k;for(T=40;T<640;T+=.2)rest.add(motion(t).action);if(!g.at||o===g.at[0]){let was=new Set;delete signatures[id];for(T=40;T<640;T+=.2)was.add(motion(t).action);signatures[id]=g;assert(!was.has(2)&&was.has(0)|was.has(1));for(let a of was)assert(rest.has(a),id+' still does '+profileOf(id).acts[a])}}
 if(g.at&&id!=='Axolotl'){assert.equal(moments(home(id,{o:null}),240,.2).length,0,id+' needs a place')}
 for(let [k,v] of [['food',20],['drink',15]]){let t=home(id);t.pet[k]=v;assert.equal(moments(t,120,.2).length,0,id+' '+k)}
 assert.equal(moments(home(id,{at:spring(nightly(id)?12:22)}),120,.2).length,0,id+' asleep');
 if(g.only)assert.equal(moments(home(id,{gender:'Male'}),240,.2).length,0,'Only females')}
 for(let [id,k] of [['Woodlouse','dish'],['Axolotl','pond']]){let t=home(id);t.cells[26].w=0;assert.equal(moments(t,240,.2).length,0,'An empty '+k+' will not do')}
 // In a large tank, with a partner, Moonlit, marked, near each wall and from the other side.
 for(let id of ids){let t=home(id,{look:[3,2,4,2],moonlit:true,coat:2});for(let [at] of moments(t,120,.3).slice(0,4)){T=at;draw()}let q=copy(t.pet);q.gender=q.gender==='Male'?'Female':'Male';q.seed=20;q.name='Ivy';t.mate=q;for(T=40;T<100;T+=.7)draw();
 for(let v=0;v<=1.001;v+=.05)for(let x of [area(t).l+13,X,area(t).l+area(t).w-13])for(let flip of [false,true])for(let s of [.5,1,1.5,2])signArt(t,{action:2,sign:min(1,v),flip},x,Y,s);
 t=home(id);state.rack={n:1};state.coins=9999;enlarge(t);assert(large(t),id);for(let c of t.cells)c.g=signatures[id].at?.[0]==='sand'?'sand':'soil';let list=moments(t,300,.2);assert(list.length,id+' in a large tank');let A=area(t);for(let [at,m] of list)assert(m.x>=A.l&&m.x<=A.l+A.w&&m.y>=A.top&&m.y<=A.top+A.h,id);T=list[0][0];every(layout)}
 console.log('Habits passed')}
 // ---- Seeing one fills in the species page. Until then the page has a clue.
 {for(let id of ids){let t=home(id),g=signatures[id],p=t.pet;assert(!seenSign(id));detail=id;leafPage=0;show('detail');every(layout);let page=look();assert(page.includes('A habit all its own'),id);assert(page.includes(g.hint.split(' ').slice(0,3).join(' ')),id);assert(!page.includes(g.name));
 dismiss();state.guide=true;t.step=8;let tip=signTip(t);assert.equal(tip.length,1);tip[0][1]();assert.equal(panel,'detail');assert.equal(detail,id);dismiss();let known=state.known;state.known=known.slice(0,2);assert.equal(signTip(t).length,0,'Not while everything is new');state.known=known;state.guide=false;
 let coins=state.coins,[at]=moments(t,240)[2];T=at;draw();assert.equal(seenSign(id),clock,id);assert.equal(state.coins,coins,'No coins from drawing');ok();clock+=HR;draw();assert.equal(seenSign(id),clock-HR,'Only the first time');
 assert.equal(signTip(t).length,0);detail=id;show('detail');every(layout);page=look();assert(page.includes(g.name),id);assert(page.includes(g.fact.split(' ').slice(0,3).join(' ')));dismiss();for(let other of breeds[id]||[])assert(!seenSign(other),'The extra kinds keep their own');
 T=at;let old=document.createElement,snap=g=>{document.createElement=()=>({getContext:()=>({drawImage(){}}),toDataURL:()=>'data:image/png;base64,iVBORw0KGgo'});capture(t,g);document.createElement=old};clock-=HR;assert.equal(motion(t).action,2);let g1={mode:'photo'};game=null;snap(g1);assert.equal(g1.result,'Rare moment!  +5 coins',id);assert.equal(state.coins,coins+5);let e=entry(p);assert.equal(e.pics[0].act,2);
 let g2={mode:'photo'};T=at;snap(g2);assert.equal(g2.result,'Photo saved');assert.equal(state.coins,coins+5);for(let q of e.pics)q.data='data:image/png;base64,iVBORw0KGgo=';detail=id;leafPage=1;photoIndex=0;show('detail');assert(sees(g.name));every(layout);leafPage=0;dismiss();e.pics=[];ok();
 let s=restoreWorld(copy(state));assert.equal(JSON.stringify(s.log[id]).includes('"sign":'+seenSign(id)),true);if(!breeds[id]){let bad=copy(state);bad.log[id].sign='x';assert(!valid(bad),id);bad=copy(state);delete bad.log[id].sign;assert(valid(bad),'An older save')}}
 console.log('Pages passed')}
 for(let [v,title,lines] of CHANGES){let n=lines.reduce((n,s)=>n+11*wrap(s,148).length+6,0);assert(n<=188,v+' is too long for its page: '+n)}
 console.log('Phase 45 passed')
}
