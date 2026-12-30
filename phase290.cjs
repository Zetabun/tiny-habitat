// Run with node phase290.cjs. Visitor stories: every chapter, reply, favour and gift, the pace, hints and saves. Uses the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,src_:src,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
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
 const evening=new Date(2026,11,26,18,30).getTime(),bar=()=>{draw();return hits.filter(h=>h.y===H-43)},shut=k=>menuShut(k),pop=()=>{for(let i=0;i<4&&(!i||!panel&&until>clock);i++){panel=tool='';until=0;zoom=null;state.ribbons=[];draw()}return panel==='menunews'?[...state.menus.news.slice(0,NEWS)]:[]};
 // A first home, finished as a new player leaves it: fed, tidied and about to look at the bays.
 function starter(kind='Woodlouse',at=noon){clock=at;state=blank(at);state.keeper={name:'Mabel',man:false};state.menus=newMenus();state.muted=true;panel=tool='';scene='home';absence=game=zoom=null;watching=false;T=5;until=0;spotID=trapID=lureID=carryID=0;mapPeek=null;
 startTrip();dismiss();state.wild.trips=1;state.wild.bait[0]=1;let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false},clock);p.held=clock;state.wild.carrier=[p];discover(kind);entry(p);firstHome();dismiss();let t=tank(),c=carriedOne();
 for(let n=0;n<40&&!eggFits(t,c.kind);n++){let k,[,go]=homeStep(t,stats(t),c,a=>()=>{k=a});go();if(!left(t,k))assert(buy(t,k));let i=[27,28,35,36,26,34,20,19,18,21,...t.cells.keys()].find(i=>!canPlace(t,k,i));assert(place(t,k,i,clock),k)}
 assert(settle(t,c));t.pet.name='Pip';dismiss();quiet();return t}
 const say=t=>{let k=T,a=[];for(let i=0;i<20;i++){T=i*10+1;a.push(guide(t,stats(t)))}T=k;return [...new Set(a)]},only=(t,s)=>{let a=say(t);assert.equal(a.length,1,a.join(' | '));assert(a[0].startsWith(s),a[0])};
 const home=(kind='Snail',known=6)=>{let t=starter('Snail');state.known=kinds.slice(0,known);if(kind!=='Snail')Object.assign(t.pet,{kind});t.step=8;t.pet.feeds=3;t.pet.food=t.pet.drink=t.pet.fun=90;t.chores=[];for(let q of t.cells)if(q.g==='soil'&&q.w>1)q.w=1;state.coins=2000;quiet();draw();dismiss();return t};
 const deg=t=>stats(t).deg;
 globalThis.prompt=()=>assert.fail('The device box must never open');
 const press=(key,o={})=>{let used=false;window.onkeydown({key,...o,preventDefault(){used=true}});return used},type=s=>{for(let k of s)press(k)},lay=(t,k,...at)=>{for(let i of at){t.bag[k]=9;assert(place(t,k,i,clock),k+i)}};
 const open6=()=>{let t=home('Snail');state.menus=null;delete state.menus;state.keeper={name:'Mabel',man:false};quiet();return t},visit=(id,n=1)=>{shopData().regulars[id]+=n},met6=n=>{shopData().regulars=Array(6).fill(n)};
 const force=(id,n,pick=0)=>{let y=yarnBook();y.n[id]=n;y.r[id]=Array(n).fill(pick);y.at[id]=0;y.ok=n>=2?[...new Set([...y.ok,id])]:y.ok.filter(a=>a!==id)};
 // ---- Every chapter, both replies, both ways round, on every screen: nothing overlaps the buttons or leaves the panel.
 {open6();met6(9);const known=new Set(Object.keys(F));assert.equal(yarns.length,locals.length);assert.deepEqual([...giftKeys],yarns.map(q=>q.gift));
 for(let q of yarns){assert.equal(q.parts.length,4);assert.equal(q.now.length,4);assert.equal(q.favour.length,4);for(let s of [...q.now,q.title,q.favour[0],q.favour[1],...q.parts.flatMap(p=>[p[0],yarnText(p[1],[0,0,0]),yarnText(p[1],[1,1,1]),...p[2],...p[3].map(a=>yarnText(a,[0,0,0]))])]){assert([...s].every(c=>known.has(c)),'A letter is missing for: '+s);assert(!s.includes('undefined'))}
 for(let p of q.parts)for(let s of p[2])assert(tw(s)<158,s);for(let s of q.now)assert(wrap(s,161).length<=2,s);assert(tw(q.favour[0])<=138,q.favour[0])}
 for(let id=0;id<6;id++)for(let n=0;n<4;n++)for(let pick of [0,1])for(let before of typeof yarns[id].parts[n][1]==='function'||n===3?[0,1]:[0]){
 force(id,n,before);yarnBook().ok=n===2?[id]:[];panel='';openYarn(id);assert.equal(panel,'yarn');if(!pick)every(layout);else layout();let end=yarnView(),top=round((H-341)/2)+34;assert(end<=top+232,id+'/'+n+' question ends at '+(end-top));let told=yarnCount(id);
 tap(yarns[id].parts[n][2][pick]);assert.equal(yarnCount(id),told+1);assert.equal(panel,'yarn');every(layout);end=yarnView();top=round((H-341)/2)+34;assert(end<=top+274,id+'/'+n+'/'+pick+' answer ends at '+(end-top));assert(sees('You said:'));
 assert(!has(yarns[id].parts[n][2][1-pick]),'One reply only');yarnReply(1-pick);assert.equal(yarnCount(id),told+1);assert.equal(yarnBook().r[id].at(-1),pick);yarnBook().ok=n>=1?[id]:[];ok();dismiss()}
 // What you said comes back later.
 for(let [id,at] of [[0,0],[1,2],[2,2],[4,0]])assert.notEqual(yarnText(yarns[id].parts[3][1],[0,0,0]),yarnText(yarns[id].parts[3][1],[1,1,1]).slice(),'Reply '+at+' matters to '+id)}
 console.log('Every chapter and reply passed');
 // ---- The pace: one chapter for each visit at most, the third only after the favour.
 for(let id=0;id<6;id++){open6();let y=yarnBook(),heardAt=[];state.log={};state.known=['Snail'];state.awards=[];tank().pet.grown=false;
 for(let v=1;v<12&&yarnCount(id)<4;v++){visit(id);if(yarnCount(id)===2&&!favourDone(id)&&v>6){assert(!yarnReady(id),'The favour comes first');yarnBook().ok.push(id)}if(!yarnReady(id))continue;openYarn(id);yarnReply(v%2);heardAt.push(v);assert(!yarnReady(id),'Never two for one visit');dismiss();ok()}
 assert.deepEqual(heardAt,[2,3,7,8])}
 {open6();met6(40);assert.equal(yarnsReady().length,6,'Old friends start at chapter one');openYarn(0);yarnReply(0);assert(!yarnReady(0));visit(0);assert(yarnReady(0));openYarn(3,2);assert.equal(yarnID,0,'No skipping ahead');
 dismiss();practice=copy(state);assert.equal(yarnsReady().length,0);show('regulars');every(layout);openRegular(1);every(layout);practice=null;dismiss()}
 console.log('Pace passed');
 // ---- Each favour counts the right thing, is kept once done, and says so.
 const favour=(id,make)=>{let t=open6();state.known=['Snail'];state.log={};state.awards=[];t.pet.grown=false;met6(9);force(id,2);yarnBook().ok=[];checkFavours();assert(!favourDone(id),id+' is not done yet');assert(!yarnReady(id));openRegular(id);every(layout);assert(sees(yarns[id].favour[0])&&sees('0/'+yarns[id].favour[2])||sees('1/'+yarns[id].favour[2]),'Progress is shown');dismiss();
 until=0;let undoIt=make(t);tick(clock);assert(favourDone(id),id+' is done');assert(toast.includes(locals[id][0]+' will love this!'));assert(yarnReady(id));undoIt?.(t);tick(clock);assert(favourDone(id),'It stays done');assert.equal(yarnBook().ok.length,1);ok()};
 favour(0,()=>{state.known=kinds.slice(0,8)});favour(1,t=>{for(let i of [40,41,42,43])if(!canPlace(t,'soil',i))lay(t,'soil',i);lay(t,'frond',40,41,42,43);assert(stats(t).green>=8);return t=>{for(let i of [40,41,42,43]){t.cells[i].o='';t.cells[i].h=0}}});
 favour(2,()=>{for(let k of ['Snail','Frog','Newt'])entry(makePet({...rollCritter(k),breed:0,moonlit:false},clock)).pics=[{when:clock,name:'Pip',act:0,id:'p1'}];return()=>{state.log={}}});
 favour(3,t=>{t.pet.grown=true;t.pet.name='Pip';return t=>{t.pet.grown=false}});favour(4,t=>{for(let i of [40,41,42])if(!canPlace(t,'soil',i))lay(t,'soil',i);lay(t,'flower',40,41,42);return t=>{for(let i of [40,41,42])t.cells[i].o=''}});
 favour(5,t=>{t.pet.kind='Toad';return t=>{t.pet.kind='Snail'}});
 console.log('Favours passed');
 // ---- After helping somebody, their news is one tap away. It can also wait, and be heard from the Visitors page.
 for(let id=0;id<6;id++){let t=open6();let s=shopData();s.turn=id;s.next=0;s.regulars[id]=1;visitCounter();quiet();meetCustomer();let task=()=>jobFor(id,t);if(id===4)t.bag.twigs=1;if(id===5&&!task().ok){t.cells[50].o='dish';t.cells[50].w=1}if(id===1)for(let i of [40,41]){lay(t,'soil',i);lay(t,'frond',i)}Object.assign(t.pet,{food:90,drink:90,fun:90,health:90});
 assert(task().ok,id+' can be helped');serve(id,t,s.turn,task().answer);assert(yarnReady(id));every(layout);assert(sees(locals[id][0]+' has something to tell you!')&&has('Listen')&&has('Another time'));tap('Another time');assert.equal(panel,'');
 assert(navCalls().has('Visitors'));openShopfront();every(layout);tap('Visitors tab');every(layout);tap(locals[id][0]);assert.equal(panel,'regular');every(layout);tap(yarns[id].parts[0][0]);assert.equal(panel,'yarn');tap(yarns[id].parts[0][2][1]);tap('See you soon');assert.equal(panel,'regular');assert(!navCalls().has('Visitors'));tap(yarns[id].parts[0][0]);assert(sees('You said:'));tap('Go back');tap('Go back');assert.equal(panel,'regulars');dismiss();
 s.next=0;s.served=0;s.turn=id;meetCustomer();assert(sees(yarnHello(id).split(' ').slice(0,3).join(' ')),'They mention it next time');every(layout);dismiss();ok()}
 console.log('Listening and hearing again passed');
 // ---- The hint line points at news, and at a favour still to do.
 {let t=open6();state.guide=true;t.pet.food=t.pet.drink=t.pet.fun=90;met6(2);state.wild.trips=9;let all=()=>{let a=[];for(let i=0;i<2400;i++){T=i*10+1;a.push(guide(t,stats(t)))}T=5;return a};assert(all().some(s=>s==='Poppy has something to tell you. Tap here to listen.'));for(let i=0;i<60;i++){T=i*10+1;let q=guideStep(t,stats(t));if(q[0].startsWith('Poppy has')){q[1]();break}}assert.equal(panel,'yarn');dismiss();
 let y=yarnBook();y.n=[0,2,0,0,0,0];y.r[1]=[0,0];y.at=[2,2,2,2,2,2];y.ok=[];assert.equal(openFavour(),1);assert(all().some(s=>s.startsWith('Idris asked for a favour.')));y.ok=[1];assert(!all().some(s=>s.includes('asked for a favour')));T=5}
 console.log('Hints passed');
 // ---- Six gifts: earned once, never sold, placed like furniture, and part of how cosy the shop is.
 for(let id=0;id<6;id++){let t=open6();met6(9);interiorData();let k=giftKeys[id];if(k==='classart')interiorData().rooms[0].items=interiorData().rooms[0].items.filter(a=>a.k!=='window');let cosy=cosyScore();assert.equal(pieceOwned(k),0);let cheat=copy(state);cheat.interior.rooms[0].items.push({k,x:3,y:giftPieces[k][4]?5:-1});assert(!valid(cheat),'It must be earned');
 force(id,3);panel='';openYarn(id);yarnReply(0);assert.equal(pieceOwned(k),1);every(layout);assert(sees(giftPieces[k][0]));tap('Place it');assert.equal(scene,'floor');assert.equal(onShow(k),1,k);if(arranging){tap('Done');arranging=null}quiet();assert.equal(cosyScore(),cosy+1);ok();every(()=>{quiet();layout()});
 for(let h of [2,12,18,23]){clock=noon-12*HR+h*HR;T+=1;draw()}clock=noon;usePiece(roomNow().items.find(a=>a.k===k));assert.equal(panel,'regular');assert.equal(yarnID,id);every(layout);assert(has('See the gift'));tap('See the gift');assert.equal(onShow(k),1,'Only one');quiet();
 for(let f of [false,true]){giftArt(k,X,Y,f?-1:1)}let coins=state.coins;startArranging();arranging.pick=roomNow().items.findIndex(a=>a.k===k);storePiece();assert.equal(inStore(k),1);assert.equal(state.coins,coins);arranging=null;ok();assert(!keys(shopPieces).includes(k),'Never for sale')}
 console.log('Gifts passed');
 // ---- Scenes at every hour of the animation, before and after the reply.
 {open6();state.known=[];met6(9);for(let id=0;id<6;id++)for(let n=0;n<4;n++)for(let i=0;i<12;i++){T=i*.77+n;yarnBook().r[id]=Array(n+1).fill(i%2);yarnScene(id,n,X-85,40,i%3>0)}T=5}
 // ---- Saves: nothing is written until a story starts, and damaged ones are refused.
 {open6();met6(3);let s=copy(state);delete s.street.yarn;assert(valid(s));state=restoreWorld(s);assert.equal(yarnCount(0),0);openYarn(2);yarnReply(1);let kept=copy(state);assert(valid(kept));state=restoreWorld(copy(kept));assert.equal(yarnCount(2),1);assert.deepEqual([...yarnBook().r[2]],[1]);
 for(let bad of [y=>y.n[2]=5,y=>y.n[2]=-1,y=>y.n.pop(),y=>y.r[2]=[],y=>y.r[2]=[2],y=>y.r[2]='a',y=>y.at[0]=-1,y=>y.at=null,y=>y.ok=[6],y=>y.ok=[1,1],y=>y.ok={},y=>y.n[2]='1']){let q=copy(kept);bad(q.street.yarn);assert(!valid(q),String(bad))}for(let y of [1,'x',[],true]){let q=copy(kept);q.street.yarn=y;assert(!valid(q))}}
 console.log('Phase 29 visitor stories: passed');
}
