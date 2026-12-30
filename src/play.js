// Chores, games, goals, the guide book and practice.
function activeJob(t){return task&&t.chores.includes(task)?task:null}
function mess(t,build){
 if(hasJob(t,'Wipe')){let q=area(t);for(let i=0;i<round(q.w*q.h/731);i++)alpha(.18,()=>oval(q.l+12+i*29%(q.w-24),q.top+14+i*43%(q.h-26),10,9,'x'))};
 let shown=new Set();
 for(let j of t.chores){
 let [x,y]=tilePoint(j.i),id=j.name;
 if(id==='Weed')spr('weed',x,y-3);
 if(id==='Mould')for(let u=-1;u<=1;u++){oval(x+u*4,y+2*sin(u*5),3,3,'B');oval(x+u*4,y-1+2*sin(u*5),2,2,'D')}
 if(id==='Trail')for(let u=-9;u<10;u++)rect(x+u,y+sin(u*.5)*3,1,2,'x');
 if(id==='Algae'&&t.water){let r=rng(j.i*31+5);for(let u=0;u<26;u++){let a=r(64)/10,d=r(12),v=y+round(sin(a)*d*.8),q=x+round(cos(a)*d);alpha(.5+r(4)*.12,()=>rect(q,v,2+r(4),1+r(2),['#4c7d3a','#6d9b3c','#8fb84a'][r(3)]))}}
 if(id==='Scoop')spr('dropping',x,y-1);
 if(id==='Rake')for(let u=-6;u<=6;u+=4)line(x+u,y+2,x+u+4,y-2,'c');
 if(build||shown.has(j.i))continue;shown.add(j.i);
 // The marker floats above the mess, so both can be seen. In the top row it stays inside the glass.
 let top=max(Y-57,y-(id==='Weed'||id==='Trim'?19:15)),v=top+round(sin(T*3+j.i)),focus=activeJob(t)===j||down?.job===j;
 rect(x-2,v+8,5,2,'k');rect(x-1,v+9,3,2,'k');frame(x-8,v-8,17,17,focus?'m':'g','d','h');spr(chores[id][4],x,v);
 hit(id+' - '+chores[id][0],x-10,top-9,20,y+18-top,()=>activateJob(t,j),'job');
 hits[hits.length-1].job=j
 }
 if(!build&&down?.job){
 let {px,py,job:j,progress=0}=down,[x,y]=inTank([px,py]);spr(chores[j.name][2],x+8,y-9);
 rect(x-11,y-21,22,4,'k');rect(x-10,y-20,round(progress*20),2,'m')
 }
}
function activateJob(t,j){
 if(!t.chores.includes(j))return;
 if(['Scoop','Mould'].includes(j.name)){clean(t,t.chores.indexOf(j));task=null;tool='';return}
 if(j.name==='Refill'&&!left(t,'water')){if(state.coins>=6)openShop('water');else notify('Wait for a free barrel pour');return}
 tool='brush';task=j;notify(chores[j.name][0])
}
function choreDrag(d,x,y){
 let dx=x-(d.px??x),dy=y-(d.py??y);d.px=x;d.py=y;d.dist=(d.dist||0)+Math.hypot(dx,dy);
 let id=d.job.name;if(!d.startTime)d.startTime=now();
 if(!d.dir&&abs(dx)+abs(dy)>0){d.axis=abs(dx)>abs(dy)?0:1;d.dir=Math.sign(d.axis?dy:dx);d.first=[x,y][d.axis]}
 if(d.dir&&d.dir*([x,y][d.axis]-d.first)<-4)d.back=true;
 if(d.dir&&d.dir*([x,y][d.axis]-d.first)>0)d.first=[x,y][d.axis];
 if(d.job&&d.dist>1&&T-(d.lastFx||-1)>.2){d.lastFx=T;dust(x,y);fx(id)}
 d.progress=min(1,id==='Refill'?(now()-d.startTime)/400:id==='Weed'?max(0,d.sy-y)/12:['Trim','Rake'].includes(id)?Math.hypot(x-d.sx,y-d.sy)/14:['Scoop','Mould'].includes(id)?1:min(d.dist/26,d.back?1:.65))
}
function holdJob(t,d){
 if(!d.job||d.job.name!=='Refill'||!t.chores.includes(d.job))return;
 d.progress=min(1,(now()-d.startTime)/400);
 if(d.progress>=1&&left(t,'water')&&abs(d.px-d.sx)<15&&abs(d.py-d.sy)<15){
 place(t,'water',d.job.i);d.startTime=now();d.progress=0;chime(740);dust(...tileDust(d.job.i));save()
 }
}
function finishJob(t,d){
 let j=d.job;if(!t.chores.includes(j)){tool='';task=null;return}
 if(j.name==='Refill'){holdJob(t,d);if(!t.chores.includes(j)){tool='';task=null;return}}
 else if(d.progress>=1){clean(t,t.chores.indexOf(j));tool='';task=null;return}
 activateJob(t,j)
}
function stamp(x,y,earned){
 if(earned)spr('ribbon',x,y);else spr('lock',x,y)
}
function journal(){
 let t=tank(),p=t?.pet,y=modalBox(308,'Milestones');
 for(let [i,id] of keys(rewards).entries()){
 let a=rewards[id],v=y+i*47,earned=(p?.awards||state.awards).includes(id);
 frame(X-86,v,172,44,earned?'w':'D','d','h');
 stamp(X-73,v+11,earned);txt(id,X-59,v+6,'b','left');txt('+'+a[0],X+77,v+6,'c','right');
 txt(a[1],X,v+19);txt(a[2],X,v+30,earned?'j':'b')
 }
 btn('Field book',X-70,y+240,140,24,()=>{tab=2;show('book')},'gold')
}
function celebration(){
 let a=state.ribbons?.[0];if(!a)return dismiss();
 let y=modalBox(202,'Milestone');
 for(let i=0;i<24;i++)rect(X-73+i*41%146,y+(i*7+T*16)%55,2,3,['e','l','r','q'][i%4]);
 spr(a.kind,X,y+30,3);spr('ribbon',X+23,y+41,2);
 txt(a.who,X,y+62,'b');txt(a.id,X,y+76,'j');txt('+'+rewards[a.id][0]+' coins',X,y+91);
 txt(rewards[a.id][2],X,y+105,'c');btn('Lovely!',X-67,y+128,134,27,dismiss)
}
function binView(){
 let t=tank(),y=modalBox(233,'Compost bin');
 spr('feedplant',X,y+24,3);
 txt(t.bin.length?'Brewing  ×'+t.bin.length:t.scraps+'/3 scraps',X,y+50);textBlock('Three scraps make plant food in four hours. Scoop, trim or weed to fill the bin.',X,y+65,155);
 if(t.bin.length)txt('Ready in '+Math.ceil((t.bin[0]-now())/60000)+' min',X,y+106,'c');
 txt('Plant food  ×'+t.fertiliser,X,y+122,'j');
 btn(t.fertiliser?'Feed a plant':'Back to Care',X-74,y+150,148,29,()=>{if(t.fertiliser){scene='home';tool='feedplant';dismiss()}else show('care')})
}
function guideView(y){
 let lines=['Set a trap on the Wildlife map. Your first catch takes seconds.','Every species needs its own basics. The bar above its new tank lists them.','Buy a rain barrel and tap soil to water it. The carrier moves your critter in.','Feed from Care, tap the mess and open Bays to finish.'];
 lines.forEach((s,i)=>textBlock(s,X-78,y+31+i*34,156,'b','left',10));
 btn('Milestones',X-82,y+169,81,23,()=>show('journal'),'gold','ribbon');btn('Breeding',X+1,y+169,81,23,()=>openBreeding('book'),'gold','heart');
 btn('Moonlit',X-82,y+197,81,23,()=>openMoon(),'gold','goldmoon');btn(state.guide?'Hide hints':'Show hints',X+1,y+197,81,23,()=>{state.guide=!state.guide;dismiss()},'gold');
 btn(practice?'End practice':'Replay tutorial',X-82,y+225,107,24,()=>practice?endPractice():ask('Play in a practice tank? Your real game stays safe. Tap Exit at the top to return.',beginPractice));
 btn('Earn XP',X+28,y+225,54,24,()=>{if(!introOpen('xp'))return notify('Help a visitor first');show('xphelp')},introOpen('xp')?'green':'off');
 [['Fish','fish','fishTrap',pondSeen()],['Plants','plants','leaf',true],['Garden','yard','snip',!!state.yard],['Bait','bait','bug',!menuShut('Bait')]].forEach(([s,k,icon,on],i)=>btn(s,X-82+i*41,y+253,40,23,()=>{if(!on)return notify(k==='fish'?'Fill a water tank first':k==='bait'?menuShut('Bait'):'The garden opens later on');if(k==='bait')return show('baitnews');if(k==='yard')return show('yardhelp');openHelp(k)},on?'gold':'off'))
}
function starPoints(t){
 if(!t||!state.guide||t.step>=8)return 0;
 let c=stats(t);return t.pet?t.pet.name?t.pet.feeds?t.step>=7?8:7:6:5:guestFor(t)&&eggFits(t,guestFor(t).kind)?5:c.soil||c.sand?c.sand||c.wet||c.cover?4:3:2
}
function drawLesson(t){
 let s=starPoints(t);if(!s||scene!=='home')return;
 let y=Y+78;
 for(let j=0;j<8;j++){rect(X-84+j*4,y+4,3,2,j<s?'j':'p')}
 let index=s===8?4:s===6?1:s<5&&!tool&&!(s===2&&(t.bag.soil||t.bag.sand))?0:-1;
 if(index>=0){let x=X-66+index*30;oval(x,H-37,4,4,'k');oval(x,H-37,3,3,'r');txt('!',x,H-41,'w')}
}
function plantInfo(t,y,h){
 frame(X-91,y,182,h,'w','d','h');spr('feedplant',X-69,y+h/2,2);
 txt('Tap a plant for',X-43,y+6,'b','left');txt('+1 greenery for a day.',X-43,y+18,'b','left');
 btn('Cancel',X-43,y+h-25,120,20,()=>tool='','gold')
}
art('bug','..kk...kk.. .kwwk.kwwk. .kxxkkkxxk. ..kkgggkk.. .kfgkgkgfk. .kggkgkgfk. ..kkkkkkk..')
art('camera','....kkkkk.... ...kCCCBCk... kkkkkkkkkkkkk kDDDDDDDDDrrk kBBkkk kkBBBAk kBkxxqqqkBBAk kBkxwqsskBBAk kBkqqsszkBBAk kBAkkkkkBAAAk kkkkkkkkkkkkk'.replace('kkk kk','kkkkk'))
art('moonflower','...kkkkk... ..kxwwwxk.. .kxwwxwwxk. kxwwwgwwwxk kwwxghgxwwk kxwwwgwwwxk .kxwwxwwxk. ..kxwwwxk.. .kkkkakkkk. kljkkakkjlk .kkk.a.kkk.')
art('moonpool','....kkkkkkk.... ..kkCCCCCCCkk.. .kCCzzzzzzzCCk. kCzzzswwszzzzCk kCzzswwszzzxzCk kCzzswwszzzzzCk kCzzswwwswzzzCk kCzxzswwwszzzCk .kCCzzzzzzzCCk. ..kkBBBBBBBkk.. ....kkkkkkk....')
art('nightsky','kkkkkkkkkkkkk kzzzzwzzzzzzk kzwzzzzzwwzzk kzzzzzzwwzzxk kzzzxzzwwzzzk kzzzzzzwwwzzk kzwzzzzzwwwzk kzzzzwzzzzzzk kkkkkkkkkkkkk kszszgzszszsk kzszgggzszszk kszszgzszszsk kkkkkkkkkkkkk')
art('telescope','..........kkk.. ........kkfgxk. ......kkefgkxk. ....kkssfgk.k.. ..kkssqsskk.... .kfsqsskk...... kfesskkkk...... kkekkkcckk..... .kk..kdkcdk.... ....kdk.kcdk... ...kdk...kcdk.. ..kdk.....kcdk. ..kk.......kk..')
art('goldmoon','...kkkkk... ..kgggkk... .kghgk..... kghgk..k... kghgk.kgk.. kghgk..k..k kgghgk...kk kfgghgkkkgk .kfggggggk. ..kffffkk.. ...kkkk....')
art('gem','....kkk.... ...kuxxk... ..kuxxqqk.. .kuxwwqqsk. kuxwwqqsszk kxqqqqsss zk .kqqsssszk. ..ksssszk.. ...kzzzk... ....kkk....'.replace('sss z','sssz'))
let game=null;
const activities=[
 ['Forage','rock','search'],['Hand feed','food','feed'],['Play','heart','sport'],['Photo','camera','photo']
];
function explore(){
 let t=tank(),p=t.pet,y=modalBox(286,'Explore');
 txt(p?.name||bayName(),X,y+2,'j');
 txt(p?.name?profileOf(p.kind).game+'  /  '+(playRest(p)||'Win for coins'):'Find someone to live here.',X,y+15,'c');
 activities.forEach(([name,id,type],i)=>{
 let w=84,x=X-85+i%2*86,v=y+32+floor(i/2)*54,locked=i>0&&!p?.name,nap=type==='feed'&&dozing(t);
 frame(x,v,w,51,locked||nap?'D':'w','d','g');spr(locked?'lock':id,x+w/2,v+17,2);txt(nap?'Asleep':name,x+w/2,v+36,'b');
 hit(name,x,v,w,51,()=>{if(locked)return notify('Name a resident first');startGame(type)});
 if(type==='sport'&&!locked&&menuShut('Counter'))callMark(x+w-6,v-4)
 });
 txt('Live bait  ×'+(state.insects?.jar||[]).reduce((a,b)=>a+b,0),X-42,y+145,'b');txt('Water  ×'+left(t,'water'),X+43,y+145,'b');
 let z=state.wild?.set,out=z&&!z.ready;
 btn(out?'Map  /  Trap out '+trapClock(z):trapReady()?'Check your trap':firstTrip()?'Catch a critter!':newArea()?'Map  /  '+areas[newArea()].name+' open!':'Wildlife map',X-85,y+202,170,35,()=>show('wild'),trapReady()?'dark':'green',z?trapTypes[z.trap][1]:'basketTrap');
 if(!trapReady())hits.at(-1).label='Wildlife map';else trapBadge(X+76,y+198);
 doorBtn('Goals','Goals',X-85,y+164,48,32,()=>show('goals'));
 doorBtn('Counter','Counter',X-35,y+164,52,32,()=>visitCounter());
 doorBtn('Carrier','Carrier'+(carried().length?' '+carried().length:''),X+19,y+164,66,32,()=>show('carrier'),'gold','carrier');hits.at(-1).label='Carrier'
}
// Feeding by hand takes something real: live bait for whoever eats it, and ripe food from the tank for the rest.
// Snacks came from Bug hunt, which is gone. Any left over in an older save can still be used up.
function handMeal(t){
 let rows=mealRows(t),bait=rows.some(a=>a.bait);
 return rows.find(a=>a.ok&&(a.id==='welcome'||(bait?a.bait:a.id==='tank')))||(t.snacks>0?{id:'snack',name:'Snack',icon:'food'}:null)
}
function handHint(t){
 let p=t.pet,bait=mealRows(t).some(a=>a.bait);
 return !hungry(t)?'Already full':bait?menuShut('Bait')?'Live bait opens later':'No live bait in the jar':'Its food is still growing'
}
// What can be lifted or parted to look for something.
const hidey=t=>t.water&&t.salt?['seashelf','rock','wrack','barnacles','riverstones','driftwood']:t.water?['riverstones','rock','driftwood','pondweed','hornwort']:['rock','log','leaves','twigs'];
function startGame(mode){
 let t=tank(),p=t.pet;
 if(mode==='search'&&!t.cells.some(a=>hidey(t).includes(a.o)))return notify(t.salt&&t.water?'Add rock shelves, rocks or wrack':t.water?'Add den stones, rocks or pondweed':'Add rocks, logs, twigs or leaves');
 if(mode==='feed'&&dozing(t))return notify(napNote(t));
 let meal=mode==='feed'?hungry(t)&&handMeal(t):null;
 if(mode==='feed'&&!meal){let full=!hungry(t),bait=mealRows(t).some(a=>a.bait);if(!full&&bait&&!menuShut('Bait'))openJars();else if(!full&&!bait)show('feed');return notify(handHint(t))}
 if(mode==='sport')mode=profileOf(p.kind).style;
 dismiss();tool='';actionUntil=0;game={mode,t,score:0,at:T,step:T,seed:floor(Math.random()*1000),done:false,streak:0,...(meal&&{meal})};rollRound()
}
function rollRound(){
 let g=game;g.step=T;g.seed+=31;let r=rng(g.seed);
 g.points=Array.from({length:4},(_,i)=>[X+(i%2?32:-32)+r(22)-11,Y+(i>=2?30:-30)+r(16)-8]);g.pick=r(4)
}
function leaveGame(){game=null;tool='';hover=-1;down=null}
// A game with a critter pays once every three hours, and five times a day in all. Playing for fun has no limit.
const PLAYWAIT=3*HR,PLAYS=5;
function playRest(p,day=ledger()){let ms=untilNext(p.playPaid,PLAYWAIT);return day.plays>=PLAYS?'Coins again tomorrow':ms?'Coins again in '+timeToGrow(ms/HR):''}
function winGame(g){
 if(game!==g||g.done)return;g.done=true;let t=g.t,p=t.pet,kind=g.mode,day=ledger(),msg='';
 if(kind==='search'){
 let k=(t.salt?['sand','sealettuce','sand']:t.water?['gravel','sand','pondweed']:['leaves','twigs','moss'])[g.seed%3];
 if(day.digs<3){day.digs++;let find=searchFind(t,now(),'forage');t.bag[k]++;t.history=[];msg=stock[k][0]+' found!';if(day.digs===3){unlockDecor('crystal');msg='Found a crystal!'}if(find)msg='Found '+find+'!'}
 else msg='All finds collected today'
 }else if(kind==='feed'){
 let at=tileAt(X,Y+12);
 if(g.meal.id==='snack'){mealAt(t,p,at);t.snacks--;p.food=min(100,p.food+35);kindCare(p,now());recordMeal(t,p);thought(p,now(),'A snack from your hand!','food');msg='Snack shared'}
 else if(!giveMeal(t,g.meal.id,at)){g.done=false;leaveGame();return}else msg=g.meal.bait?g.meal.name+' eaten!':'A meal from your hand!';
 p.fun=min(100,p.fun+10);bondGain(p,3)
 }else{
 care(t,'play');let n=playRest(p,day)?0:2+g.seed%3;if(n){day.plays++;p.playPaid=floor(now());state.coins+=n}msg=n?'Great play!  +'+n+' coins':'Great play! That was just for fun.';progress('games')
 }
 if(kind==='search')progress('finds');
 g.result=msg;until=0;fx('win');save()
}
function pointGame(g,x,y,n){
 if(g.done||g!==game)return;g.score++;dust(x,y);chime(480+g.score*80);
 if(g.score>=n)winGame(g);else rollRound()
}
function activityLayer(t){
 let g=game;if(!g||g.t!==t){leaveGame();return}
 if(!t.pet&&g.mode!=='search'){leaveGame();return}
 hits=hits.filter(h=>h.y<33&&!['Explore','Watch'].includes(h.label));
 let mode=g.mode,p=t.pet,a=T-g.step,r=rng(g.seed),target=mode==='feed'?1:mode==='search'?1:3;
 let name=activities.find(v=>v[2]===mode)?.[0]||profileOf(p.kind).game,help='',y=Y+77;
 let playHit=(label,x,y,fn,w=25)=>hit(label,x-w/2,y-w/2,w,w,fn);
 let good=(x,y)=>pointGame(g,x,y,target);
 if(!g.done){
 if(mode==='photo'){
 name='Field camera';let now_=snapNow(t);help=now_.length?'This counts for a photo challenge. Tap the shutter now!':t.mate&&motion(t).duo?.f>.6?'They are together! Tap the shutter now.':'Watch for a special moment. Tap the shutter to save it in the book.';
 for(let d of [-1,1])for(let e of [-1,1]){
 let u=X+74*d,v=Y+54*e;rect(u-(d>0?10:0),v,12,2,'w');rect(u,v-(e>0?10:0),2,12,'w')}
 }else if(mode==='feed'){
 help='Drag the '+(g.meal.bait?g.meal.name.toLowerCase():'food')+' from the gold circle to '+p.name+'.';let [x,v]=[g.px??X-50,g.py??Y+39];
 if(g.px==null){oval(x,v,17,17,'b');oval(x,v,16,16,'g');oval(x,v,14,14,'w');
 let z=v-24+sin(T*5)*2;for(let j=0;j<5;j++)rect(x-5+j,z+j,11-2*j,1,'g')}
 if(g.meal.bait)baitSprite(g.meal.k,true,x,v,2);else spr(g.meal.icon,x,v,2);
 hit('Drag snack',X-70,Y+20,40,40,()=>notify('Drag to your resident'),'snack')
 }else if(mode==='search'){
 help=t.water?'Look behind the stones and the weed. Three finds a day. Look out for a crystal!':'Lift a rock, twig, log or leaf pile. Three finds a day. Look out for a crystal!';
 for(let [i,b] of t.cells.entries())if(hidey(t).includes(b.o)){
 let [x,v]=tilePoint(i);x=clamp(x,X-70,X+70);v=clamp(v,Y-52,Y+52);txt('?',x,v-13+sin(T*4),'w');playHit('Search '+i,x,v,()=>good(x,v),30)
 }
 }else if(mode==='catch'){
 help=p.kind==='Axolotl'?'Tap the worms before they wriggle away.':p.kind==='Ember drake'?'Tap the sparks before they burn out.':p.kind==='Gecko'?'Tap the moths before they flutter off.':p.kind==='Beadlet anemone'?'Catch the shrimps that drift past your tentacles.':['Perch','Shore crab','Seahorse'].includes(p.kind)?'Tap the shrimps before they dart away.':'Tap the flies before they dart away.';
 let x=X+sin(a*2)*48,v=Y+cos(a*3.4)*33;
 spr({Gecko:'moth',Axolotl:'worm','Ember drake':'flame',Minnow:'blueFly',Perch:'shrimp','Shore crab':'shrimp','Beadlet anemone':'shrimp',Seahorse:'shrimp'}[p.kind]||'bug',x,v,2);
 playHit('Catch 0',x,v,()=>good(x,v),28)
 }else if(mode==='memory'||mode==='sequence'){
 let sequence=mode==='sequence',study=a<1.6;
 help=sequence?p.kind==='Crucian carp'?'Follow the lily pads. Tap them in the order they light up.':p.kind==='Butterfly'?'Follow the nectar. Tap the lilies in the order they glow.':p.kind==='Firefly'?'Read the signal. Tap the lights in the order they flash.':p.kind==='Earthworm'?'Drum like rain. Tap the drops in the order they fall.':'Tap the flowers in the order they flash.':'Remember which '+(p.kind==='Hermit crab'?'shell':p.kind==='Moss sprite'?'mushroom':p.kind==='Bullhead'?'stone':'leaf')+' hides the '+({'Moss sprite':'sprite',Hedgehog:'beetle','Field mouse':'seeds','Hermit crab':'crab',Bullhead:'grub'}[p.kind]||'woodlouse')+'. Tap it once covered.';
 let order=[g.pick,(g.pick+1+g.seed%2)%4,(g.pick+3)%4];
 g.points.forEach(([x,v],i)=>{
 let flash=study&&(sequence?order[floor(a/.53)]===i:g.pick===i);
 oval(x,v,15,14,flash?'g':'n');spr(flash&&!sequence?({Hedgehog:'bug','Field mouse':'seeds','Hermit crab':'Hermit crab','Moss sprite':'Moss sprite',Bullhead:'larva'}[p.kind]||'Woodlouse'):sequence?['Butterfly','Crucian carp'].includes(p.kind)?'lily':p.kind==='Firefly'?flash||g.lit===i&&T-g.litAt<.3?'glow':'dimGlow':p.kind==='Earthworm'?'drop':'flower':p.kind==='Hermit crab'?'shell':p.kind==='Moss sprite'?'shroom':p.kind==='Bullhead'?'riverstones':'leaf',x,v,['Hermit crab','Moss sprite'].includes(p.kind)&&flash||p.kind==='Bullhead'&&!flash?1:2);
 if(!study)playHit('Choose '+i,x,v,()=>{
 g.lit=i;g.litAt=T;if(i===(sequence?order[g.streak]:g.pick)){if(!sequence||++g.streak===3){g.streak=0;good(x,v)}else chime(850)}
 else{g.streak=0;rollRound();notify('Watch once more')}
 },31)
 })
 }else if(mode==='path'){
 help=p.kind==='Spider'?'Lead the thread from the spider to the branch in one stroke.':p.kind==='Newt'?'Trace the ripples from the newt to the reeds in one stroke.':p.kind==='Stickleback'?'Weave from the stickleback to the pondweed in one stroke.':p.kind==='Shanny'?'Lead the shanny from pool to ledge in one stroke.':p.kind==='Arctic char'?'Follow the cold current from the char to the stones in one stroke.':'Trace the glowing trail from the snail to the leaf in one stroke.';
 let b=g.path??=Array.from({length:5},(_,i)=>[X-54+27*i,Y+round(25*sin(i*1.35+g.seed))]);
 for(let j=0;j<b.length;j++){let [x,v]=b[j];if(j)line(...b[j-1],x,v,p.kind==='Spider'?'w':'u',2);oval(x,v,5,5,j<=(g.idx||0)?'m':'w')}
 spr({Newt:'reeds',Spider:'branch',Stickleback:'pondweed','Arctic char':'cobbles',Shanny:'seashelf'}[p.kind]||'leaf',...b[4]);spr(['Newt','Spider','Stickleback','Arctic char','Shanny'].includes(p.kind)?p.kind:'Snail',...b[g.idx||0]);let [x,v]=b[0];
 hit('Trace trail',x-18,v-18,36,36,()=>{},'path')
 }else{
 let sun=mode==='sun',u=sin(a*2.6+g.seed)*55,goal=(g.pick-1.5)*23;
 help=sun?'Tap when the '+(['Scorpion','Eel'].includes(p.kind)?'moon':'sun')+' is over the '+(p.kind==='Eel'?'dark':'warm')+' stone.':p.kind==='Toad'?'Tap when the toad is safely on the grass, not the road.':'Tap when the cricket reaches the tall grass.';
 frame(X-71,Y-25,142,51,p.kind==='Toad'?'A':'a','n','t');if(p.kind==='Toad')for(let j=0;j<7;j++)rect(X-64+j*20,Y-3,10,2,'w');rect(X+goal-14,Y-20,29,39,'j');
 spr(sun?'rock':'grass',X+goal,Y+9,2);spr(sun?['Scorpion','Eel'].includes(p.kind)?'moon':'sun':p.kind==='Toad'?'Toad':'Cricket',X+u,Y-7);
 hit('Time the jump',X-80,Y-65,160,125,()=>abs(u-goal)<=15?good(X+goal,Y):notify('Try again'))
 }
 }
 frame(X-91,y,182,57,'w','d','g');txt(name,X-81,y+6,'c','left');
 if(!g.done&&mode==='photo'&&introOpen('snaps')){let a=snapNow(t)[0];txt(a?snaps[a][0]+'!':'Challenges '+snapCount()+'/'+snapIds.length,X+79,y+6,a?'j':'c','right')}
 if(!g.done&&mode!=='photo')txt(g.score+'/'+target,X+79,y+6,'j','right');
 if(g.done){txt(g.result,X,y+23,'j');txt(!['search','feed','photo'].includes(g.mode)&&p&&playRest(p)||'Saved to your habitat',X,y+37,'c')}
 else textBlock(help,X,y+20,162,'b','center',10);
 btn(g.snap?'See it':'Done',X-90,H-38,53,29,()=>{let k=g.snap;leaveGame();if(k)openSnaps(snapPick)},'gold');
 btn(g.done?'Again':mode==='photo'?'Shutter':'Activities',X-33,H-38,123,29,()=>{
 if(g.done){let type=activities.some(a=>a[2]===mode)?mode:'sport';leaveGame();startGame(type)}
 else if(mode==='photo')capture(t,g);else{leaveGame();show('explore')}
 },'green',mode==='photo'?'camera':'heart')
}
function gameMove(d,x,y){
 if(!game)return;
 if(d.drag==='snack'){game.px=x;game.py=y}
 if(d.drag==='path'){
 let b=game.path,j=(game.idx||0)+1;if(b?.[j]&&Math.hypot(x-b[j][0],y-b[j][1])<15){game.idx=j;chime(430+j*120)}
 }
}
function gameEnd(d,x,y){
 let g=game;if(!g)return;
 if(d.drag==='snack'){
 let m=motion(g.t);if(Math.hypot(x-m.x,y-(m.y-m.lift))<24)winGame(g);else{delete g.px;delete g.py;notify('Try again')}
 }else if(d.drag==='path'){
 if(g.idx===4){delete g.path;pointGame(g,x,y,3)}g.idx=0
 }
}
function weekKey(n){
 let d=new Date(n);d.setHours(12,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return dateKey(+d)
}
function ledger(){
 let n=now();if(state.dayBook?.id!==dateKey(n))state.dayBook={id:dateKey(n),digs:0,plays:0,counts:{},paid:[]};
 if(state.weekBook?.id!==weekKey(n))state.weekBook={id:weekKey(n),counts:{},paid:[]};
 return state.dayBook
}
const goals=[
 ['finds','Forage or catch bait',2,6],['photos','Take a photo',1,6],['games','Win a pet game',1,8],
 ['jobs','Tend 8 chores',8,35],['green','Reach 6 greenery',6,25]
];
// Nature Weeks take the place of the two weekly goals once they open.
const openGoals=()=>weekOn()?goals.slice(0,3):goals;
function progress(id){
 ledger();for(let b of [state.dayBook,state.weekBook])b.counts[id]=(b.counts[id]||0)+1;weekStep(id);gain(id)
}
function goalsView(){
 let y=hubBox(335,'Noticeboard'),day=ledger(),wk=state.weekBook;
 wk.counts.green=max(wk.counts.green||0,...state.tanks.map(t=>stats(t).green));
 txt('Shop rank '+reputation()+'/'+ranks.length,X,y+1,'j');txt(nextRank(),X,y+14,'c');
 if(weekOn()){txt('This week',X,y+157,'c');weekCard(y+168)}
 openGoals().forEach(([id,title,goal,pay],i)=>{
 let b=i<3?day:wk,v=y+39+i*39+(i>=3?10:0),n=b.counts[id]||0,paid=b.paid.includes(id);
 if(i===0||i===3)txt((i?'This week':'Today')+', '+xpFor.goal[0]+' XP each',X,v-11,'c');
 frame(X-86,v,172,35,'w','d','h');txt(title,X-79,v+6,'b','left');txt(min(n,goal)+'/'+goal+'   +'+pay+' coins',X-79,v+19,'c','left');
 btn(paid?'Paid':'Claim',X+32,v+5,49,24,()=>{
 if(n<goal||b.paid.includes(id))return notify(paid?'Already collected':'Keep going!');
 b.paid.push(id);gain('goal');state.coins+=pay;fx('win');save()
 },!paid&&n>=goal?'green':'off')
 });
 doorBtn('Counter','Counter',X-85,y+245,84,24,visitCounter,'gold','shop');doorBtn('Reserve','Reserve',X+1,y+245,84,24,openReserve,'gold','leaf')
}
