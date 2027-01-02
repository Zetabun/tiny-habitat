// The Back Garden behind the shop: overgrown plots to clear, and basics to gather for your tanks.
// Nothing gathered here can become coins. It lives in state.yard.basket, away from t.bag, which can be sold. A placed one is
// marked a.picked, so packing, undoing, refunding or draining puts it back in the basket. Keep it that way.
// giftOnly lists the ones that no shop has. store.js never offers them.
const giftOnly=[],gathered=['grass','twigs','leaves','moss'],BASKET=6,REGROW=2*DAY,
yardWork={
 cut:['Cut the long grass','grass','snip','Grass'],rake:['Rake up leaves','leaves','leaves','Leaf litter'],
 pick:['Gather twigs','twigs','leaves','Twigs'],lift:['Look under the log','moss','tap','Moss']
},
// Each plot has three jobs, top one first. The three marked wild grow back by themselves, a job at a time.
yardPlan=['cut rake pick','cut lift rake','cut pick lift','cut pick rake','cut rake cut','cut lift pick','rake cut lift','cut pick cut','cut rake pick','cut pick rake','rake cut lift','cut rake cut'].map(s=>s.split(' ')),wildPlots=[1,2,5];
// Wild guests: icon, when they can come, what you need to do, and a true thing about them.
const yardGuests={
 Robin:['robinBird',()=>state.yard.last==='lift'||dugPlots().length>0,'Dig, or look under a log. Someone may be watching.','Robins follow gardeners, and animals that dig, to snatch up the worms they turn over.'],
 'Song thrush':['thrushBird',()=>state.yard.plots.filter(p=>p.n>2).length>2,'Clear three plots, so there is open ground.','A song thrush smashes snails on a favourite stone, called an anvil. Look for broken shells around it.'],
 'Field vole':['volePet',()=>wildFor(4)>2,'Leave the whole wild corner alone for 4 days.','Field voles make hidden paths through long grass. They are the main food of barn owls in Britain.'],
 Goldfinch:['finchBird',()=>seasonOf()>1&&wildFor(1)>1,'Autumn or winter. Leave two wild plots to go to seed.','Goldfinches have thin beaks. They can reach teasel seeds that no other British bird can get out.'],
 Bumblebee:['bumbleBee',()=>seasonOf()<2&&wildFor(2)>0,'Spring or summer. Leave a wild plot for 2 days.','Some bumblebees nest in tussocks of grass. A UK survey found more nests in gardens than in woods or fields.'],
 Ringlet:['ringletFly',()=>seasonOf()===1&&wildFor(3)>1,'Summer. Leave two wild plots for 3 days.','Ringlet caterpillars eat grasses. A six-year UK study found more butterflies in gardens with long grass.']
};
art('robinBird','....kkkk... ...kddddk.. ..kdokodkk. .kkooooddk. ..kooooddkk ..kpooodddk ..kwppoddk. ...kwwwkk.. ....k.k.... ....k.k....');
art('thrushBird','...kkkk.... ..kddddk... .kkdkddkk.. kgkhhddddk. .kkwbwhdddk ..kbwwbhddk ..kwbwwhdk. ...kwwwkkdk ....k.k..kk ....k.k....');
art('finchBird','...kkkk.... ..krrwbk... .khkrwbkk.. .kkrwwddkk. ..kwwpddbbk ..kwwpkgggk ..kwwwkbbk. ...kwwkkkbk ....k.k..kk ....k.k....');
art('volePet','...kk........ ..kdekkkkk... .kdddeeeddk.. kkkdeeeeeddk. pdddeedeeeedk kkhhhdeedeedk ..kkhhhhhhkdk ...kpkkkpk.kk');
art('bumbleBee','...kk.kk. ..kwwkwwk ..kwxkwxk .kkgkkgk. kbkggbbggk kkkbgbbwwk .kkbbbbwk. ..kkkkkk.');
art('ringletFly','.kk.....kk. kddk...kddk kdgdk.kdgdk kdddkkkdddk .kdddkdddk. ..kkdkdkk.. .kdgdkdgdk. .kdddkdddk. ..kkk.kkk..');
const yardSeen=()=>keys(yardGuests).filter(k=>state.yard?.seen[k]).length;
function yard(){return state.yard??={plots:yardPlan.map(()=>({n:0,at:floor(now())})),basket:{},day:'',used:0,done:0,last:'',seen:{}}}
const yardHas=k=>(pondIds.includes(k)?state.pond?.cuts[k]:keepsakeList[k]?state.post?.own?.[k]:decorPrizes[k]?state.prizes?.own[k]:tripGoods[k]?state.trips?.own?.[k]:state.yard?.basket[k])||0,fromGarden=k=>!pondIds.includes(k)&&!keepsakeList[k]&&!decorPrizes[k]&&!tripGoods[k];
// A day in the garden starts at 5 in the morning, so jobs done after midnight belong to the evening before. The crows, hidden critters
// and seeds for visitors keep the same day. The word in front of a day of jobs tells it from the midnight days saved before 0.87.1.
function yardDay(n=now()){return dateKey(n-5*HR)}
function jobDay(n=now()){return 'From 5: '+yardDay(n)}
// How many wild plots have stood untouched, fully grown, for this many days.
const wildFor=d=>wildPlots.filter(i=>{let p=state.yard.plots[i];return !p.n&&now()-p.at>=d*DAY}).length;
function growYard(n=now()){
 let g=state.yard;if(!g)return;
 for(let i of wildPlots){let p=g.plots[i];if(p.at>n)p.at=floor(n);while(p.n&&n-p.at>=REGROW){p.n--;p.at+=REGROW}}
}
function yardJob(i){let p=yard().plots[i];return p.n>2?null:yardPlan[i][p.n]}
function useJob(n=now()){let g=yard();if(g.day!==jobDay(n)){g.day=jobDay(n);g.used=0}g.used=min(99,g.used+1);g.done++}
function workPlot(i){
 let g=yard(),job=yardJob(i),n=now();if(!job)return false;
 let [,k,,name]=yardWork[job],p=g.plots[i],[x,y]=plotPoint(i);
 useJob(n);g.last=job;p.n++;p.at=floor(n);yardPop(plotActs[job],x,y,i*7+3);
 let room=yardHas(k)<basketMost(),msg=room?name+'  +1':'Your basket has enough '+name.toLowerCase();if(room)g.basket[k]=yardHas(k)+1;
 // One young bait animal a day at most, and only for a player who has the tool for it: a worm under a log, or an aphid on long grass.
 let bait={lift:0,cut:1}[job];
 if(bait!=null&&g.worm!==g.day){let a=insectary();if(a.gear[bait]&&a.caught[bait]<4){a.caught[bait]++;g.worm=g.day;msg=(room?name+' and a':'A')+['  young worm!','n aphid!'][bait].replace('  ',' ')}}
 yardFly={k,x,y,at:T};let clear=p.n>2&&!wildPlots.includes(i);if(clear)fanfare('fresh');notify(clear?'Cleared! Now dig the loose soil':msg);if(clear&&!state.crows&&plotsClear()===CROWPLOTS)g.eve=g.day;settleGarden();settlePace();save();return true
}
// ---- Used by building.js. Garden things are used before bought ones.
// Cuttings of pond plants keep to their own place, state.pond.cuts, as a tank can have them before there is a garden. So do keepsakes from old friends, in state.post.own.
function takeGathered(k){let b=pondIds.includes(k)?state.pond?.cuts:keepsakeList[k]?state.post?.own:decorPrizes[k]?state.prizes?.own:tripGoods[k]?state.trips?.own:state.yard?.basket;if(!b?.[k])return false;b[k]--;return true}
function returnGathered(k,n=1){let b=pondIds.includes(k)?pondBook().cuts:keepsakeList[k]?newsPost().own??={}:decorPrizes[k]?prizeBook().own:tripGoods[k]?(state.trips??={}).own??={}:yard().basket;b[k]=(b[k]||0)+n}
const pickedIn=cells=>{let c={};for(let a of cells)if(a.picked&&gathered.includes(a.o))c[a.o]=(c[a.o]||0)+1;return c};
// Undo swaps a tank's tiles for older ones, so the basket takes up the difference. It says no if those things are in use elsewhere.
function squareBasket(from,to){
 let a=pickedIn(from),b=pickedIn(to);
 for(let k of gathered)if(yardHas(k)+(a[k]||0)-(b[k]||0)<0)return false;
 for(let k of gathered){let d=(a[k]||0)-(b[k]||0);if(d)returnGathered(k,d)}return true
}
function validYard(s){
 const g=s.yard,nat=(x,most=1e6)=>Number.isSafeInteger(x)&&x>=0&&x<=most,time=x=>nat(x,1e14);
 if(!s.tanks.every(t=>t.cells.every(a=>a.picked==null||a.picked===true&&gathered.includes(a.o))))return false;
 return g==null||typeof g==='object'&&Array.isArray(g.plots)&&g.plots.length===yardPlan.length&&g.plots.every(p=>p&&nat(p.n,3)&&time(p.at))&&
 g.basket&&typeof g.basket==='object'&&Object.entries(g.basket).every(([k,n])=>gathered.includes(k)&&nat(n))&&typeof g.day==='string'&&nat(g.used,99)&&nat(g.done)&&(g.last===''||Object.hasOwn(yardWork,g.last))&&
 (g.worm==null||typeof g.worm==='string')&&validPlotFinds(g,nat)&&validGrow(g,nat)&&g.seen&&typeof g.seen==='object'&&Object.entries(g.seen).every(([k,n])=>Object.hasOwn(yardGuests,k)&&time(n))
}
// ---- The scene.
let yardFly=null,yardArt=null,guestCard='';
const gardenHelp=page=>{let u=W-78;frame(u,8,22,22,'e','c','f',3);txt('?',u+11,12,'w','center',2);hit('Garden help',u,8,22,22,()=>show(page))};
function openYard(){farOn=false;let first=!state.yard;leaveGame();cameFrom=null;yard();if(first)state.yard.pace={at:floor(now()),open:[]};plotFound=null;barWas=null;settleGarden();settlePace();if(!state.yard.done)(state.yard.told??={}).free=true;settlePlots();growYard();growBeds();hideCritter();scene='yard';tool='';zoom=null;arranging=null;dismiss();if(first)show('newyard');else if(gardenNews())show('gardennews');save()}
function yardArea(){let wall=clamp(floor(H*.17),58,92),top=36+wall,bottom=H-66,w=186;return {l:X-93,top,w,h:bottom-top,wall,pw:62,ph:(bottom-top)/4}}
function plotPoint(i){let a=yardArea();return [round(a.l+a.pw*(i%3+.5)),round(a.top+a.ph*(floor(i/3)+.5))]}
// Tussocks: a dark foot, then blades fanning out of it. Each has its own height and shade, so a plot is never one flat noise.
function yardGrass(x,y,w,h,seed,full){
 let r=rng(seed),s=seasonOf(),tones=[[['a','j','l','m'],['a','j','j','l']],[['a','j','l','y'],['a','j','j','l'],['n','a','j','l']],[['a','j','#8a9a3f','g'],['a','j','j','#8a9a3f'],['#6b5a2c','#97803c','#c8a552','h']],[['a','#3f6b52','#5f8a5f','#b9c79a'],['#5a5136','#8a7b52','#b3a273','D']]][s],list=[];
 for(let v=0;v<h;v+=9)for(let u=0;u<w;u+=10)if(full||r(5))list.push([x-w/2+u+r(9),y-h/2+v+r(8)+3,(full?12:7)+r(full?9:6),tones[r(tones.length)],r(9)]);
 list.sort((p,q)=>p[1]-q[1]);
 for(let [u,v,z,c,k] of list){
 oval(u,v,6,2,'#1d393b99');
 for(let e=-4;e<=4;e++){let tall=round(z*(1-abs(e)*.09))-r(3);for(let q=0;q<tall;q++)rect(u+e+round(e*q*q/tall/tall*1.1),v-q,1+(q<tall*.4&&e%2===0),1,c[q>tall-3?3:q>tall*.55?2:q>tall*.2?1:0])}
 if(k===0&&full){line(u,v-z+2,u+1,v-z-5,c[1]);rect(u,v-z-9,2,5,s>1?'#d9b98a':'y')}
 if(k===1&&full){let t0=v-z-3;line(u+2,v,u+2,t0,'j');if(s>1){oval(u+2,t0-1,2,2,'D');dot(u+2,t0-2,'w')}else bloom(u+2,t0,['g','w','r','i'][(u+v&3)])}
 }
}
function yardLeaves(x,y,w,h,seed){
 let r=rng(seed),cols=[['d','e','j'],['d','e','l'],['r','f','g'],['c','d','D']][seasonOf()],one=(u,v)=>{let c=cols[r(3)];rect(u,v,3,2,c);dot(u+1,v-1,c);dot(u+3,v-1,'c');dot(u+1,v,'h')};
 for(let q=0;q<w*h/70;q++)one(x-w/2+3+r(w-8),y-h/2+5+r(h-8));
 oval(x+1,y+7,20,5,'#24152f55');oval(x,y+3,19,8,'c');for(let q=0;q<70;q++){let g=r(63)/10,d=r(100)/100;one(round(x-1+cos(g)*17*d),round(y+2+sin(g)*8*d)-round((1-d)*5))}
}
function yardTwigs(x,y,w,h,seed){
 let r=rng(seed);
 for(let q=0;q<6;q++){let u=x-w/2+7+r(w-22),v=y-h/2+8+r(h-12),e=r(9)-4;line(u,v+2,u+12,v+2+e,'#24152f55',2);line(u,v,u+12,v+e,'k',3);line(u,v,u+12,v+e,'d');line(u+5,v+round(e/2),u+8,v+round(e/2)-5,'c',2);dot(u+8,v+round(e/2)-6,'l')}
}
function yardLog(x,y){oval(x,y+9,22,4,'#24152f66');spr('log',x,y,2);for(let q=0;q<11;q++){rect(x-17+q*3,y-7+(q*5)%3,3,2,q%3?'l':'j')}}
// Lawn first, then edging round cleared plots, then what is still growing. Overgrown plots run together with no lines between them.
function plotLawn(i,p){
 let a=yardArea(),[x,y]=plotPoint(i),w=a.pw,h=floor(a.ph),r=rng(i*97+5),s=seasonOf(),clear=p.n>2;
 rect(x-w/2,y-h/2,w,h+1,clear?['l','l','#8fb04a','#8fae84'][s]:['#4c7a3c','#4c7a3c','#5f7a38','#5b7a55'][s]);
 if(clear)plotMown(x-w/2,y-h/2,w,h+1,['#6fb047','#6fb047','#9cba52','#9dba90'][s]);
 for(let q=0;q<34;q++){let u=x-w/2+r(w),v=y-h/2+r(h);rect(u,v,1,2,clear?'#5a9a3c':'j');if(!r(4))dot(u,v-1,'m')}
 if(clear)for(let q=0;q<(trimNow(2)===3?11:3);q++){let u=x-w/2+8+r(w-16),v=y-h/2+8+r(h-14);if(s<2)bloom(u,v,'w');else if(s===2){rect(u,v,3,2,'f');dot(u+1,v-1,'e')}else dot(u,v,'w')}
}
function plotPlants(i,p){
 let a=yardArea(),[x,y]=plotPoint(i),w=a.pw,h=floor(a.ph),s=seasonOf(),todo=yardPlan[i].slice(p.n);
 todo.slice().reverse().forEach((job,q)=>{let seed=i*131+q*17+3,top=q===todo.length-1;
 if(job==='lift')yardLog(x+(i%2?5:-5),y+4);else if(job==='pick')yardTwigs(x,y,w,h,seed);else if(job==='rake'){if(top||todo[p.n+1]!=='lift')yardLeaves(x,y,w,h,seed)}else yardGrass(x,y+3,w,h,seed,top)});
 // The wild corner has foxgloves, and teasels once summer is over.
 if(wildPlots.includes(i)&&!p.n)for(let q=0;q<2;q++){let u=x+17-q*10,v=y+h/2-4,z=30-q*6;line(u,v,u,v-z+6,'j',2);if(s>1){oval(u,v-z,3,5,'k');oval(u,v-z,2,4,'c');for(let e=-3;e<4;e+=2)dot(u-1+(e&1),v-z+e,'e');line(u-4,v-z+5,u+4,v-z+5,'#8a7b52')}else for(let e=0;e<5;e++){let b=5-e>3?3:max(1,5-e-1);rect(u-(e%2?b:0),v-z+4-e*3+6,b+1,3,'#a86aa8');dot(u-(e%2?b:0),v-z+4-e*3+8,'i')}}
}
function paintYard(){
 let a=yardArea(),{l,top,w,h,wall}=a,g=state.yard,s=seasonOf(),r=rng(77),sw=swatches[pick(0)];
 // Lawn beyond the plots, then a thick hedge on both sides.
 rect(0,top-6,W,H-top+6,s===3?'#6b8a63':'#4c7a3c');for(let q=0;q<W*1.6;q++){let u=r(W),v=top+r(H-top);rect(u,v,1,3,'j')}
 // The back of the shop.
 let b=top-8;rect(0,36,W,b-36,'k');rect(0,37,W,b-38,sw[1]);for(let v=37;v<b-1;v+=8){rect(0,v,W,1,sw[2]);rect(0,v+7,W,1,sw[3])}for(let q=0;q<W/9;q++)rect(r(W),40+r(b-44),4+r(9),1,sw[3]);
 rect(0,b-5,W,5,'B');rect(0,b-5,W,1,'D');for(let u=0;u<W;u+=13)rect(u,b-5,1,5,'A');
 canopy(X-94,31,188);
 // The window on the right is half as wide, to leave room for the rain barrel.
 for(let [u,k,j] of [[X-62,0,22],[X+48,1,11]]){box(u-j,b-38,2*j,29,'k');rect(u-j+2,b-36,2*j-4,25,'w');rect(u-j+4,b-34,2*j-8,21,'#8a5a3a');rect(u-j+4,b-34,2*j-8,21,'#ffd67466');for(let q=k;q<3-k;q++)spr(['fern','jarIcon','flower'][q]in sprites?['fern','jarIcon','flower'][q]:'flower',u-11+q*11,b-20);if(!k)rect(u-1,b-34,2,21,'w');rect(u-j-2,b-12,2*j+4,5,'k');rect(u-j-1,b-11,2*j+2,3,'e');for(let q=k?2:0;q<(k?4:6);q++){oval(u-19+q*8,b-13,4,3,q%2?'j':'l');if(s<3)bloom(u-19+q*8,b-15,['r','w','g'][(q+k)%3])}}
 for(let q=0;q<46;q++){let u=q%2?X-96+r(12):X+84+r(12),v=38+r(b-44);oval(u,v,3,2,['a','j','l'][r(3)])}
 let hedge=(x0,x1)=>{for(let q=0;q<(x1-x0)*(H-top)/42;q++){let u=x0+r(x1-x0),v=top-8+r(H-top);oval(u,v,6,4,'a');oval(u-1,v-1,5,3,s===2&&!r(3)?'e':'j');rect(u-3,v-3,3,1,s===3?'D':'l');if(!r(9)&&s<2)bloom(u,v,'i')}};
 if(l>4)hedge(-4,l-3);if(W-l-w>4)hedge(l+w+4,W+5);
 g.plots.forEach((p,i)=>plotLawn(i,p));g.plots.forEach((p,i)=>plotEdge(i,g.plots));g.plots.forEach((p,i)=>plotPlants(i,p));for(let i of digPlots){if(looseSoil(i))patchArt(i)}paintGrow(true);for(let i of digPlots)plotClumps(i);paintGrow(false);
 // Where a step has been worn between the door and the garden.
 oval(X,top-3,17,5,'k');oval(X,top-4,16,4,'D');oval(X,top-5,13,2,'w')
}
function yardGuest(far=false){
 // One at a time, new faces first, each for a quarter of a minute.
 let g=state.yard,can=guestsHere(far).filter(k=>yardGuests[k][1]()),fresh=can.filter(k=>!g.seen[k]),list=fresh.length?fresh:can;
 if(!list.length||T%22>16)return '';return list[floor(T/22)%list.length]
}
const guestSpot=k=>growGuests[k]?growGuestAt(k):({Robin:3,'Song thrush':g=>g,'Field vole':2,Goldfinch:5,Bumblebee:1,Ringlet:2})[k];
function garden(){
 if(farOn&&farOpen())return farEnd();farOn=false;
 let a=yardArea(),{l,top,w,h}=a,g=yard(),s=seasonOf();growYard();
 let key=[W,H,s,pick(0),pick(5),trimNow(0),trimNow(2),g.plots.map(p=>p.n).join(''),dugPlots().join('.'),plotFound?.i,digPlots.filter(patchSide).join('.'),growKey(),growNew?.i].join();
 if(yardArt?.key!==key){
 let image=yardArt?.image||document.createElement('canvas'),main=ctx;image.width=W;image.height=H;
 try{ctx=image.getContext('2d');paintYard()}finally{ctx=main}yardArt={image,key}
 }
 ctx.drawImage(yardArt.image,0,0);showWork(g.plots.map((p,i)=>yardJob(i)?plotWork(i):looseSoil(i)?underWork(i):growReady(i)?growWork(i):null).filter(Boolean));
 let b=top-8;
 // The door is part of the shop, so it is drawn here to show that it opens.
 box(X-17,b-47,34,48,'k');rect(X-15,b-45,30,45,'h');rect(X-13,b-43,26,43,'#6d4824');rect(X-13,b-43,26,43,'#ffd67455');spr('till',X,b-17);rect(X-13,b-43,7,43,'c');rect(X-12,b-41,5,16,'x');dot(X-7,b-20,'g');hit('Back to the shop',X-20,b-50,40,54,visitCounter);
 yardSky(36);let phase=clockPhase();
 if(phase==='Night'||phase==='Dusk')for(let u of [X-62,X+48,X]){let door=u===X,slim=u>X;alpha(.5,()=>rect(u-(door?6:slim?7:18),b-(door?43:34),door?19:slim?14:36,door?43:21,'g'));alpha(.16,()=>{oval(u,door?b+10:b+4,door?22:slim?16:28,door?14:10,'g')})}
 g.plots.forEach((p,i)=>{
 let [x,y]=plotPoint(i),job=yardJob(i);if(job)workHit(yardWork[job][0]+', plot '+(i+1),x-a.pw/2,y-a.ph/2,a.pw,floor(a.ph),plotWork(i));else if(!dugOver(i))hit('Cleared plot '+(i+1),x-a.pw/2,y-a.ph/2,a.pw,floor(a.ph),()=>notify(bedsOpen()?'All clear':'All clear. Finish all nine for something special'));
 if(job&&!panel&&g.find?.plot!==i&&workNow()?.work.key!=='plot'+i+':'+p.n){let v=round(y+a.ph/2-10);alpha(.92,()=>box(x-8,v-8,16,16,'k'));box(x-7,v-7,14,14,'h');spr({cut:'snip',rake:'leaves',pick:'twigs',lift:'bigLens'}[job]in sprites?{cut:'snip',rake:'leaves',pick:'twigs',lift:'bigLens'}[job]:'log',x,v)}
 });
 gardenLife();barrelOutside();potScene();bedScene();crowScene();growScene();looseScene();rustle();
 // Someone comes by if the garden suits them.
 let k=yardGuest();
 if(k){let i=k==='Song thrush'?g.plots.findIndex(p=>p.n>2):k==='Robin'?max(0,g.plots.findIndex((p,j)=>p.n&&yardPlan[j][p.n-1]==='lift')):guestSpot(k),[x,y]=plotPoint(i),fly=['Bumblebee','Ringlet','Red admiral','Marmalade hoverfly'].includes(k),u=x+(fly?round(sin(T*1.3)*17):-13),v=y-6+(fly?round(cos(T*2.1)*6)-6:abs(sin(T*4))>.93?-2:0);
 if(k==='Song thrush'&&bedsOpen()){u-=9;x-=9;y-=floor(a.ph/2)-13;v=y-6}
 if(k==='Song thrush'){oval(x-3,y+3,8,4,'k');oval(x-3,y+2,7,3,'B');rect(x-7,y,5,1,'D');dot(x+3,y+4,'d');dot(x+5,y+2,'h')}
 if(!fly)oval(u,v+6,6,2,'#24152f55');spr(yardGuests[k][0],u,v,1,!fly&&floor(T/5)%2===1);if(!g.seen[k]){let q=1+round(abs(sin(T*4))),z=v-13;rect(u-q,z,2*q+1,1,'g');rect(u,z-q,1,2*q+1,'g');dot(u,z,'w')}hit('Look at the '+k.toLowerCase(),u-13,v-13,26,26,()=>meetGuest(k));voiceMark(u,v,s=>s.id===k)}
 // What was just gathered hops towards the basket.
 if(yardFly){let f=(T-yardFly.at)/.7;if(f>=1)yardFly=null;else spr(yardFly.k,yardFly.x+(X-70-yardFly.x)*f,yardFly.y+(H-56-yardFly.y)*f-sin(f*Math.PI)*26)}
 let v=H-65;frame(X-93,v,186,21,'c','b','e');
 let more=!!state.yard.beds;btn('Basket',X-91,v+1,more?42:56,18,()=>show('gathered'),'gold',more?'':'basketTrap');if(more)btn('Plants',X-48,v+1,42,18,()=>show('rareplants'),'gold');gardenBar(more?X-3:X-31,X+27,v);btn('Guests '+guestsMet(false)+'/'+guestsHere(false).length,X+31,v+1,60,18,()=>{guestSide=null;show('guests')},'gold');
 gardenHelp('yardhelp');yardSign();
 showPops();showTool();noteStrip();tierCheck();nav()
}
function meetGuest(k){let g=yard(),first=!g.seen[k];if(first){g.seen[k]=floor(now());gain('guest');fanfare('star');save()}guestCard=k;show('guest')}
function guestView(){
 let [icon,,,fact]=yardGuests[guestCard]||yardGuests[guestCard='Robin'],y=modalBox(214,guestCard);frame(X-85,y,170,62,'#cfe6a8','j','w');for(let q=0;q<24;q++)line(X-80+q*7,y+59,X-79+q*7+q%3,y+47-q*5%7,q%2?'j':'l');spr(icon,X,y+30,3);
 txt('A garden guest',X,y+70,'j');textBlock(fact,X,y+85,164,'b');btn('Garden guests',X-85,y+145,84,27,()=>{guestSide=!!yardGuests[guestCard][4];show('guests')},'gold');btn('Done',X+1,y+145,84,27,dismiss)
}
let guestSide=null,guestPage=0;
function guestsView(){
 let two=farOpen(),up=two?24:0,far=two&&(guestSide??farOn),y=modalBox(321+up,'Garden guests')+up,g=yard();
 if(two)[['By the shop',false],['The far end',true]].forEach(([s,f],i)=>btn(s,X-85+i*86,y-up,84,20,()=>{guestSide=f;guestPage=0},far===f?'green':'gold'));
 txt('Wild visitors, free to come and go',X,y+1,'c');
 let list=guestsHere(far),pages=Math.ceil(list.length/6),each=pages>1?5:6;guestPage%=pages;
 list.slice(guestPage*each,guestPage*each+each).forEach((k,i)=>{let [icon,,how]=yardGuests[k],v=y+14+i*39,met=!!g.seen[k];frame(X-85,v,170,37,met?'w':'p','d','h');spr(icon,X-70,v+18,1,false,met?{}:Object.fromEntries(keys(P).map(c=>[c,'c'])));txt(met?k:'Not met yet',X-55,v+4,met?'j':'c','left');textBlock(met?'Met '+new Date(g.seen[k]).toLocaleDateString('en-GB')+'. Tap to read.':how,X-55,v+15,134,'b','left',10);if(met)hit(k,X-85,v,170,37,()=>{guestCard=k;show('guest')})});
 if(pages>1)btn('More guests',X-85,y+251,84,27,()=>{guestPage++},'gold');btn('Done',pages>1?X+1:X-85,y+251,pages>1?84:170,27,dismiss)
}
function gatheredView(){
 // Everything that is not one of the four basics shares a tray below them, five to a row.
 let extra=[...gathered.slice(4).filter(k=>fromGarden(k)&&yardHas(k)),...(vegLeft()?['veg']:[])].slice(0,15),rows=Math.ceil(extra.length/5),up=max(0,rows*36-32),y=modalBox(262+up,'Garden basket');yard();
 gathered.slice(0,4).forEach((k,i)=>{let x=X-85+i%2*86,v=y+floor(i/2)*50,n=yardHas(k);frame(x,v,84,47,n?'w':'p','d','h');spr(k,x+17,v+23);txt(stock[k][0],x+33,v+12,'b','left');txt(n+(n>=basketMost()?' full':''),x+33,v+26,n?'j':'c','left')});
 if(rows){txt('Grown here, or from the crows',X-83,y+105,'j','left');extra.forEach((k,i)=>{let x=round(X-85+i%5*34.2),v=y+117+floor(i/5)*36;frame(x,v,33,35,'w','d','h');spr(k==='veg'?cropOf():k,x+16,v+14);txt('x'+(k==='veg'?vegLeft():yardHas(k)),x+16,v+24,'j')})}
 else textBlock('Yours to use in any land tank, and to build with at the far end of the garden. Garden things are never sold.',X,y+107,166,'b');
 btn(tank()&&!tank().water?'Use them':'Go to a land tank',X-85,y+158+up,170,27,()=>{if(!tank()||tank().water)return changeView('bays');let k=gathered.find(k=>fromGarden(k)&&yardHas(k));if(!k)return notify('Gather something first');scene='home';openSupplies(k)},'green','crate');
 btn('Done',X-85,y+189+up,170,27,dismiss,'gold')
}
function newYardView(){
 let y=modalBox(276,'The Back Garden');frame(X-85,y,170,52,'#4c7a3c','j','l');for(let q=0;q<26;q++)line(X-81+q*6.4,y+48,X-80+q*6.4+q%3-1,y+22+q*7%13,q%2?'l':'m');spr('robinBird',X-40,y+16,2);spr('log',X+34,y+30,2);
 [['snip','It has run wild. Cut, rake, pull and lift by hand to clear each plot.'],['basketTrap','What you gather goes in your basket, free to use in your tanks but not to sell.'],['trowel','Dig over each clear plot to see what is under it. Work for as long as you like.']].forEach(([k,s],i)=>{let v=y+61+i*43;frame(X-85,v,170,40,'w','d','h');spr(k,X-71,v+20);textBlock(s,X-56,v+5,136,'b','left')});
 btn('Start gardening',X-85,y+194,170,30,dismiss,'green','leaf')
}
// Points at the garden until it has been visited, then once a day while nothing has been done there.
function yardTip(){
 if(menuShut('Garden'))return [];if(!state.yard)return [['There is an overgrown garden behind the shop. Tap here to take a look.',openYard]];
 if(state.yard.day===jobDay())return [];
 return looseCount()?[['There is loose soil to dig over in the garden. What could be under it? Tap here.',openYard]]:toClear()?[['There are jobs to do in the Back Garden. Tap here to go outside.',openYard]]:[]
}
