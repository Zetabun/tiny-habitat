// The pond plants' pages, their cards' rules, cuttings, and the help pages for fish and plants.
// Saved in state.pond: got is when each plant first grew fully, cuts the cuttings waiting, at when each kind was last cut, told which help has been read.
// A cutting is like a garden thing: to use, never to sell. It counts through yardHas, and a placed one is marked a.picked, so packing gives it back as a cutting.
// How each one really grows from a piece. Sources: docs/HISTORY.md, Phase 65.
const CUTWAIT=2*DAY,CUTS=3,pondSpread={
 pondweed:'Gardeners plant pieces of its stem in spring, and they take root.',crowfoot:'Roots sprout from the joints of its stem, so a young shoot will grow.',
 duckweed:'New leaves bud from the old ones, then drift away to start again.',hornwort:'It snaps easily. Any piece that floats off can become a new plant.',
 milfoil:'Its stems break up after flowering, and the pieces grow roots.',waterlily:'It creeps on thick stems in the mud. A piece with a bud will grow.',
 starwort:'Roots sprout from the joints of its stem, so a short piece will grow.',bistort:'Its floating stems grow roots wherever a leaf joins them.'
};
gathered.push(...pondIds);
const pondBook=()=>state.pond??={got:{},cuts:{},at:{}},pondMet=k=>!!state.pond?.got[k],pondSeen=()=>state.tanks.some(t=>t.water!=null)||pondIds.some(pondMet),pondCuts=()=>pondIds.reduce((n,k)=>n+yardHas(k),0),
 pondEaters=k=>fishKinds.filter(f=>diets[f]?.[k]);
function pondGrown(k,at){if(!practice&&pondIds.includes(k)&&!pondMet(k)){pondBook().got[k]=floor(at);gain('pond')}}
// Plants that were already fully grown before the book had a page for them.
function pondCatchUp(){for(let t of state.tanks)if(t.water)for(let a of t.cells)if(a.yieldPct>=100)pondGrown(a.o,now())}
// ---- Cuttings. One from each kind of plant every CUTWAIT, from a healthy, fully grown one, which then has to grow back.
const cutWait=k=>max(0,(state.pond?.at[k]||0)+CUTWAIT-now());
const cutText=k=>{let h=Math.ceil(cutWait(k)/HR);return h>36?round(h/24)+' days':h+(h>1?' hours':' hour')};
function cutBlock(t,i){
 let a=t?.cells[i],k=a?.o;if(!pondIds.includes(k))return 'Not a pond plant';
 return cutWait(k)?'Next cutting in '+cutText(k):yardHas(k)>=CUTS?'You have enough cuttings':hasJob(t,'Mould',i)?'Clean it first':a.yieldPct<100?'Fully grown plants only':a.vigour<60?'It needs to be healthier':''
}
function findCut(k){for(let t of state.tanks)if(t.water)for(let i=0;i<t.cells.length;i++)if(t.cells[i].o===k&&!cutBlock(t,i))return {t,i}}
function takeCutting(t,i){
 let why=cutBlock(t,i);if(why){notify(why);return false}
 let a=t.cells[i],b=pondBook();b.at[a.o]=floor(now());b.cuts[a.o]=(b.cuts[a.o]||0)+1;a.yieldPct=35;fx('snip');notify(stock[a.o][0]+' cutting  +1');save();return true
}
function validPond(s){
 const p=s.pond,nat=(x,most)=>Number.isSafeInteger(x)&&x>=0&&x<=most,each=(o,most)=>!!o&&typeof o==='object'&&!Array.isArray(o)&&Object.entries(o).every(([k,n])=>pondIds.includes(k)&&nat(n,most));
 return p==null||typeof p==='object'&&each(p.got,1e14)&&each(p.at,1e14)&&each(p.cuts,1e6)&&(p.told==null||typeof p.told==='object'&&Object.entries(p.told).every(([k,v])=>['fish','plants','sea','book','health','age'].includes(k)&&v===true))
}
// ---- A stretch of pond with the plant at its full size, for its page and its card.
function pondScene(k,x,y,w,h){
 let top=y+(afloat.includes(k)?22:k==='waterlily'?13:5),bed=y+h-11;
 rect(x,y,w,h,'#d9f3ea');waterInk.forEach((c,i)=>rect(x,top+floor(i*(y+h-top)/6),w,Math.ceil((y+h-top)/6)+1,c));if(top>y+8){oval(x+w-18,y+7,6,5,'g');oval(x+24,y+7,12,2,'w')}
 rect(x,bed,w,11,'#8a7d6c');for(let i=0;i<w;i++)rect(x+i,bed-1+round(sin(i/9)),1,2,'#a99b84');for(let i=0;i<34;i++)rect(x+(i*37)%(w-2),bed+3+(i*5)%7,2,1,i%2?'#77695b':'#c4b596');
 let old=9*DAY,n=max(1,floor((w-20)/(k==='waterlily'?46:k==='starwort'?18:27))),gap=(w-20)/n;
 for(let j=0;j<n;j++){let u=round(x+10+gap*(j+.5)),v=bed-1+j%2*2,i=j*3+1;if(['pondweed','crowfoot'].includes(k))wetPlant(null,i,{o:k,at:0},u,v);else if(!afloat.includes(k))bedWeedArt(k,i,old,u,v,top)}
 for(let i=0;i<3;i++)bubble(x+24+i*37,bed-3-round((T*7+i*19)%max(9,bed-top-8)),1+i%2);ripples(x,top,w);
 for(let j=0;j<n;j++){let u=round(x+10+gap*(j+.5));if(k==='waterlily')lilyPads(j*3+1,old,u,x,top,w);else if(k==='bistort')bistortArt(j,old,u,top)}
 if(k==='duckweed')for(let i=0;i*20<w-16;i++)floaters(null,i,{},x+8+i*20-tileCol[i]*20,top)
}
function pondFrame(k,x,y,w,h){let old=ctx;rect(x,y,w,h,'k');ctx.save();ctx.beginPath();ctx.rect(x+1,y+1,w-2,h-2);ctx.clip();pondScene(k,x+1,y+1,w-2,h-2);ctx.restore();ctx=old}
// ---- The Field book's pond page, and the page of one plant.
let bookPond=false,pondPick='pondweed',pondFrom=null;
function openPond(k,from=null){pondPick=k;pondFrom=from;show('pondplant')}
function pondLeaf(y){
 let n=pondIds.filter(pondMet).length,cuts=pondCuts();txt(n+' of '+pondIds.length+' fully grown'+(cuts?'   '+cuts+(cuts>1?' cuttings':' cutting'):''),X,y+30,'c');
 pondIds.forEach((k,i)=>{
 let x=X-85+86*(i%2),v=y+41+floor(i/2)*52,has=pondMet(k);frame(x,v,84,50,has?'#d9f3ea':'p',has?'s':'d',has?'w':'g');
 spr(k,x+42,v+19,2,false,has?{}:Object.fromEntries(keys(P).map(c=>[c,'c'])));txt(stock[k][0],x+42,v+38,has?'b':'c');if(findCut(k))spr('snip',x+72,v+10);if(yardHas(k)){frame(x+3,v+3,17,13,'#fff1b2','e','w',1);txt('x'+yardHas(k),x+11,v+6,'b')}
 hit(stock[k][0]+' page',x,v,84,50,()=>openPond(k))
 });
 btn('How plants work',X-85,y+252,170,24,()=>openHelp('plants'),'green','leaf');if(bedsOpen())btn('Garden plants',X-85,y+280,170,24,()=>{bookPond=false},'gold','seedPacket')
}
function pondPlantView(){
 let k=pondPick,x=X-85,full=pondMet(k),at=pondFrom&&pondFrom.t.cells[pondFrom.i]?.o===k&&state.tanks.includes(pondFrom.t)?pondFrom:null,cut=at&&!cutBlock(at.t,at.i)?at:findCut(k),fish=pondEaters(k),y=modalBox(full?330:264,stock[k][0]),[label,colour]=redLevels.LC;
 if(!full){
 frame(x,y,170,70,'w','d','g');spr(k,X,y+35,3,false,Object.fromEntries(keys(P).map(c=>[c,'c'])));txt('Not fully grown yet',X,y+79,'j');
 textBlock('Plant it in a water tank and wait for its growth to reach 100%. Then this page fills in, and its card is yours.',X,y+95,160);
 let grow=max(0,...state.tanks.flatMap(t=>t.water?t.cells.filter(a=>a.o===k).map(a=>a.yieldPct||0):[]));rect(x,y+146,170,9,'b');rect(x+1,y+147,168,7,'p');rect(x+1,y+147,round(168*grow/100),7,'l');txt(floor(grow)+'% grown',X,y+160,'c');
 btn('Back',x,y+192,84,28,()=>at?show('object'):show('book'),'gold');btn('Pond plants',X+1,y+192,84,28,()=>{tab=3;bookPond=true;show('book')},'green');return
 }
 pondFrame(k,x,y,170,66);txt(plantFacts[k][0],X,y+71,'c');
 let s=label+' in Britain, 2025',w=tw(s)+22,u=X-round(w/2);frame(u,y+82,w,16,'w','d','h');rect(u+5,y+86,7,6,'b');rect(u+6,y+87,5,4,colour);txt(s,u+15,y+86,'b','left');
 frame(x,y+102,170,56,'w','d','h');txt('In real life',X,y+106,'c');textBlock(plantFacts[k][1],X,y+118,158);
 frame(x,y+161,170,46,'#dff0c0','j','w');txt('How it spreads',X,y+165,'j');textBlock(pondSpread[k],X,y+177,158);
 frame(x,y+210,170,31,'w','d','h');txt('Food for',x+7,y+221,'c','left');fish.forEach((f,i)=>{let v=x+57+i*22,on=met(f);spr(f,v+8,y+225,1,false,on?{}:Object.fromEntries(keys(P).map(c=>[c,'c'])))});
 txt(cut?'Ready for a cutting':yardHas(k)?yardHas(k)+(yardHas(k)>1?' cuttings':' cutting')+' in My supplies':cutWait(k)?'Next cutting in '+cutText(k):'Grow one fully to take a cutting',X,y+246,'j');
 btn('Back',x,y+260,56,28,()=>at?show('object'):show('book'),'gold');
 if(cut)btn('Take cutting',x+58,y+260,112,28,()=>{takeCutting(cut.t,cut.i)},'green','snip');else if(yardHas(k))btn('Plant it',x+58,y+260,112,28,()=>plantCutting(k),'green','leaf');else btn('Pond plants',x+58,y+260,112,28,()=>{tab=3;bookPond=true;show('book')},'green')
}
// Straight to a water tank with the cutting in hand.
function plantCutting(k){
 let t=tank();if(!t?.water||t.salt){let i=state.tanks.findIndex(q=>q.water===1&&!q.salt);if(i<0)return notify('It needs a water tank');changeView('home',i)}
 scene='home';dismiss();tool=k
}
// ---- Help pages: a picture, a name and a line for each part. Locked parts say what opens them.
function helpRows(y,rows){
 rows.forEach(([icon,name,s,shut],i)=>{
  let x=X-85,v=y+i*43;frame(x,v,170,41,shut?'p':'w','d','h');if(shut)menuLock(icon,x+18,v+20);else spr(icon,x+18,v+20);
  txt(name,x+36,v+5,shut?'c':'j','left');textBlock(s,x+36,v+16,130,'b','left',10)
 })
}
function openHelp(k){(pondBook().told??={})[k]=true;save();show(k+'help')}
function fishHelpView(){
 let y=modalBox(334,'How fish live'),x=X-85;
 helpRows(y,[['drop','Clean water','Fish cloud it slowly. Tap Water to change some.'],['filterBox','Filter','Clears the water all day, even while you are away.'],
 ['food','Feeding','Feed them from Care. Most also nibble grown plants.'],['pondweed','Plants and stones','Each fish likes its own. Tank status shows which.'],
 ['Minnow','Company','Minnows live in shoals. Other fish can have one partner.'],['temp','Temperature','Water is 2°C cooler than the room. Some like it cold.']]);
 btn('Plants',x,y+262,84,28,()=>openHelp('plants'),'gold','leaf');btn('Done',X+1,y+262,84,28,()=>hasBack()?goBack():dismiss())
}
function plantsHelpView(){
 let y=modalBox(334,'How plants work'),x=X-85,pond=pondSeen(),garden=!!state.yard,beds=bedsOpen();
 helpRows(y,[['drop','Water','Plants on land like damp soil. Pond plants need no watering.'],['grass','Growth','Tap a plant to see how it is growing. 100% is full size.'],
 ['food','Food','Your critter eats from plants it likes, once they are grown.'],['moss','Spreading','Grass, moss, clover and ferns creep over damp soil.'],
 ['snip','Cuttings',pond?'Tap a grown pond plant and take one, to plant for free.':'Fill a water tank to grow pond plants.',!pond],
 ['seedPacket','Garden',beds?'Rare plants grow in your garden beds. Share their seed.':garden?'Clear all nine plots, and rare seeds will come.':'A garden opens behind the shop later on.',!beds]]);
 btn(pond?'Pond plants':'Field book',x,y+262,84,28,()=>{tab=pond?3:0;bookPond=pond;show('book')},'gold','book');btn('Done',X+1,y+262,84,28,()=>hasBack()?goBack():dismiss())
}
// Each is offered once, when it first matters: the first named fish, and the first plant to grow fully.
function helpHint(t){
 if(practice||!t?.pet?.name||!t.pet.feeds)return null;let told=state.pond?.told||{};
 if(t.water&&t.salt&&!told.sea)return ['A rock pool works a little differently. Tap here to see how.',()=>openHelp('sea')];
 if(t.water&&!t.salt&&!told.fish)return ['Fish live a little differently. Tap here to see how.',()=>openHelp('fish')];
 if(!told.plants&&settledIn()&&t.cells.some(a=>a.yieldPct>=100&&leafy(a)&&a.o!=='leaves'))return ['One of your plants is fully grown! Tap here to see what plants can do.',()=>openHelp('plants')];
 return healthHint(t)
}
// An empty water tank asks for a fish, step by step.
function fishStep(t){
 if(!t.water||t.pet||guestFor(t)||state.wild?.set)return null;
 return state.wild?.traps[3]?['This tank is ready for '+(t.salt?'somebody from the shore':'a fish')+'. Tap here to '+(t.salt?'lower your net.':'cast your rod.'),()=>{if(!areaOpen(0))return openMap();spotID=t.salt?ROCKPOOL:2;trapID=FISHTRAP;openMap()}]:['You catch fish with a rod. Tap here to see one.',()=>show('outfit')]
}
