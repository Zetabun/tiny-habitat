// Garden pieces that do something: compost heap, cold frame, log pile, weather vane, nest box and the gnome.
// They are ordinary pieces on page USEFUL of garden-design.js, one of each, and only work while they stand at the far end.
// None of them pays coins, needs a visit, or gets worse when nobody comes. Compost and nests are saved in state.yard.heap and state.yard.nest.
const USEFUL=5,HEAPFILL=4,HEAPTIME=DAY,HEAPMOST=3,heapStuff=['grass','leaves'],LOGLUCK=.08,FRAMEPOT=2;
Object.assign(yardPieces,{
 logpile:['Log pile',30,1,19,7,20,USEFUL,'Someone is a little more likely to be hiding in the garden.'],
 compost:['Compost heap',35,1,16,7,23,USEFUL,'Turns spare grass and leaves into compost for your pots.'],
 nestbox:['Nest box',40,1,8,4,46,USEFUL,'A pair of blue tits may move in when spring comes.'],
 vane:['Weather vane',45,2,9,4,54,USEFUL,'It sees three days further than the sign on the map.'],
 coldframe:['Cold frame',60,2,17,8,30,USEFUL,'A sheltered third pot, away from the door.'],
 gnome:['Garden gnome',55,3,7,5,25,USEFUL,'He never moves. Not while you are looking.']
});
pieceIds.push(...keys(yardPieces).filter(k=>!pieceIds.includes(k)));yardTabs.push('Useful');movingPieces.push('compost','coldframe','vane','nestbox','gnome');
art('gnomeMan','.....kk..... ....krrk.... ....krrk.... ...krrork... ...krrrrk... ..krrrrrdk.. ..krrrrrdk.. .krrrrrrrdk. .kkkkkkkkkk. ..kpkppkpk.. ..kpppHppk.. .kwwpppwwDk. .kwwwwwwwDk. .kwwwwwwwDk. .kzwwwwwDzk. kzskwwwDkszk kzsskwDkssnk kpzsskkkssnp kkkssbbgbbkk ..kssssssnk. ..ksskksnnk. ..kccckcccbk ..kkkkkkkkkk');
art('blueTit','...kkkk.... ..ksssskk.. .kwwwwwwsk. .kzkzzzzwk. kkwwwwwzskk .kkgggggjssk ..kgghggjzsk ..kggggggzzk ...kggggkkzk ....kkkk..kk .....k.k....');
art('titChick','..k.k.k.. ..kskskk. .kkssssk. .kwwwwsk. kkkkzzwk. kggokwwk. kgook.gk. kggokggk. .kkkkkk..');
art('wrenBird','.......kk .......kdk ..kkk..kck .kdddkkdck kkdkddddck .khhdcdck. ..khhdddk. ...kkkkk.. ....k.k...');
art('vaneCock','.kk......krk.. kfdk....krrrk. kgdkk...kddkk. kfkfdk.kdkdggk kgkgdkkkdddkk. .kkfddkddddrk. .kfkdddddddk.. ..kkddggddk... ...kkdffdk.... .....kkkk..... ......kk......');
const onlyOne=k=>yardPieces[k][6]>=USEFUL,usefulNew=()=>canArrange()&&!designNew()&&!state.yard.told?.useful,isOut=k=>putOut(k)>0;
// ---- Compost. Four spare bits rest for a day and make one lot. One lot brings a growing pot on by a day, once for each plant.
const heapBook=()=>yard().heap??={n:0,at:0,lots:0},heapNow=()=>state.yard?.heap||{n:0,at:0,lots:0},heapReady=()=>{let h=heapNow();return h.n===HEAPFILL&&now()-h.at>=HEAPTIME};
function addHeap(k){
 if(!isOut('compost')||!heapStuff.includes(k))return false;let h=heapNow();if(h.n>=HEAPFILL||!yardHas(k))return false;
 h=heapBook();state.yard.basket[k]--;h.n++;if(h.n===HEAPFILL)h.at=floor(now());fx('leaves');save();return true
}
function takeHeap(){
 let h=heapNow();if(!heapReady())return false;if(h.lots>=HEAPMOST){notify('Use some of your compost first');return false}
 h.lots++;h.n=0;h.at=0;fx('win');save();return true
}
function feedPot(i){
 let q=state.yard?.pots?.[i],h=heapNow();if(!q||q.rich||potReady(i)||h.lots<1)return false;
 h.lots--;q.at=max(0,q.at-DAY);q.rich=true;fx('leaves');save();return true
}
// ---- Pots. The two by the door, and one more while the cold frame is out.
const potSpots=()=>isOut('coldframe')?[0,1,FRAMEPOT]:[0,1];
// What must stay where it is for now, and why.
const stuckHere=k=>k==='nestbox'&&nestBusy()?'Shh! Leave the nest in peace':k==='den'&&denAsleep()?'Shh! Somebody is asleep in it':'',stuckOut=k=>stuckHere(k)||(k==='coldframe'&&state.yard?.pots?.[FRAMEPOT]?'Something is growing in it':'');
// ---- The nest. A pair moves in once each spring, on the first visit after the box goes up. A real nest takes about seven weeks. This one takes eleven days.
const nestSteps=[['build',0],['eggs',3],['chicks',6],['flown',11]];
function nestStage(n=now()){let g=state.yard?.nest;if(!g||g.done===g.y)return '';let d=(n-g.at)/DAY;return nestSteps.findLast(a=>d>=a[1])?.[0]||'build'}
const nestBusy=()=>['build','eggs','chicks'].includes(nestStage()),nestFresh=()=>{let s=nestStage();return !!s&&isOut('nestbox')&&state.yard.nest.seen!==s};
function visitNest(n=now()){
 let g=state.yard,y=new Date(n).getFullYear();if(!isOut('nestbox')||practice||seasonOf(n)||g.nest?.y===y||nestStage())return;
 g.nest={at:floor(n),y,eggs:7+rng(y*31+7)(4),flown:g.nest?.flown||0}
}
// Looking is what finishes the story, so the chicks never leave unseen.
function openNest(){
 let g=state.yard.nest,s=nestStage();nestShown=s;if(s){g.seen=s;if(s==='flown'){g.done=g.y;g.flown+=g.eggs;fanfare('star');gain('brood')}else fx('tap');save()}else fx('tap');show('nest')
}
let nestShown='';
// ---- The gnome. He changes places every time the garden is left, and is back where he was put while arranging.
let gnomeAt=null;
function sendGnome(){
 gnomeAt=null;let i=layItems().findIndex(a=>a.k==='gnome');if(i<0||layItems()[i].at!=null)return;
 for(let q=0;q<50;q++){let x=X-86+Math.random()*172,y=farY(.05+Math.random()*.92);if(layFits('gnome',x,y,i)){gnomeAt={x:round(x-X),v:layV(y),f:Math.random()<.5,does:floor(Math.random()*5)};return}}
}
const gnomeSays=()=>notify(gnomeAt?['Was he here before?','Not even a blink','He looks very pleased about something','That is not where you left him','He is good at this game'][floor(T/3)%5]:'He is keeping very still');
// ---- Drawing. What never changes goes in the painted garden. What does is drawn on top.
function usefulArt(k,x,y,r){
 if(k==='logpile'){
 for(let [j,n] of [[0,4],[1,3],[2,2]])for(let i=0;i<n;i++){let u=x-(n-1)*4.5+i*9,v=y-4-j*7;oval(u,v,5,4,'k');oval(u,v,4,3,'c');oval(u,v,3,2,['f','p','e'][(i+j)%3]);oval(u,v,1,1,'d');dot(u,v,'c')}
 for(let q=0;q<9;q++)rect(x-17+r(32),y-1-r(3),3,1,q%2?'l':'j');for(let [u,v] of [[-9,-19],[-3,-20],[11,-12]]){rect(x+u,y+v,5,2,'j');rect(x+u,y+v,3,1,'m')}
 rect(x+15,y-5,2,4,'D');oval(x+16,y-6,3,1,'o')
 }
 if(k==='compost'){for(let u of [-15,12]){rect(x+u,y-21,4,20,'k');rect(x+u+1,y-20,2,18,'c')}rect(x-13,y-18,26,14,'b')}
 if(k==='coldframe'){rect(x-15,y-29,31,20,'k');rect(x-14,y-28,29,18,'e');rect(x-12,y-26,25,15,'#a1d8da');rect(x-12,y-26,25,1,'w');rect(x,y-26,1,15,'e');rect(x-12,y-19,25,1,'e');for(let [u,v] of [[-9,-24],[4,-17],[8,-24]])for(let q=0;q<4;q++)dot(x+u-q+3,y+v+q,'w');rect(x-17,y-12,35,5,'k');rect(x-16,y-11,33,4,'b')}
 if(k==='vane'){rect(x-2,y-34,4,35,'k');rect(x-1,y-34,2,34,'B');rect(x-1,y-34,1,34,'D');rect(x-9,y-33,18,3,'k');rect(x-8,y-32,16,1,'C');for(let u of [-9,8])oval(x+u,y-32,2,2,'k'),oval(x+u,y-32,1,1,'g');rect(x-3,y-2,6,3,'k');rect(x-2,y-2,4,2,'A')}
 if(k==='nestbox'){rect(x-2,y-24,4,25,'k');rect(x-1,y-24,2,24,'d');rect(x-1,y-24,1,24,'e');rect(x-7,y-41,15,19,'k');rect(x-6,y-40,13,17,'f');rect(x-6,y-40,2,17,'g');rect(x+4,y-40,3,17,'e');rect(x-9,y-45,19,5,'k');rect(x-8,y-44,17,3,'j');rect(x-8,y-44,17,1,'m');oval(x,y-34,3,3,'k');rect(x-3,y-27,7,1,'d')}
}
const vaneWay=()=>{let r=rng(weatherPart()*13+5);return r(4)<2?1:-1};
function usefulMoves(k,x,y){
 let still=calmOn(),bob=still?0:round(abs(sin(T*3))*2),glint=(u,v)=>{if(!panel)rect(u-2,v-bob,5,1,'g'),rect(u,v-2-bob,1,5,'g'),dot(u,v-bob,'w')};
 if(k==='compost'){
 let h=heapNow(),top=y-4-h.n*5,r=rng(23),done=heapReady(),inks=done?['c','d','#6b3a2c']:['l','m','e','#c8a552'];rect(x-13,y-19,27,17,'#3d2230');
 if(h.n){rect(x-13,top,27,y-2-top,done?'b':'#6b5a2c');if(h.n===HEAPFILL)oval(x,top,12,4,done?'b':'#6b5a2c');for(let q=0;q<h.n*22;q++)rect(x-13+r(24),top+r(y-3-top),3,1,inks[r(4)%inks.length]);for(let q=0;q<9;q++)oval(x-11+q*2.8,top-(h.n===HEAPFILL?round(sin(q/8*Math.PI)*4):0),3,1,inks[q%inks.length])}
 for(let j=0;j<3;j++){rect(x-16,y-17+j*7,33,3,'k');rect(x-15,y-17+j*7,31,2,'e');rect(x-15,y-17+j*7,31,1,'f')}for(let u of [-17,14]){rect(x+u,y-21,4,22,'k');rect(x+u+1,y-20,2,20,'e');rect(x+u+1,y-20,1,20,'f')}
 if(h.n===HEAPFILL&&!done&&!still)for(let q=0;q<2;q++){let f=(T*.3+q/2)%1;alpha(.5*(1-f),()=>rect(x-4+q*7+round(sin(T+q)*2),top-7-round(f*10),2,2,'w'))}if(done)glint(x,top-12)
 }
 if(k==='coldframe'){if(state.yard?.pots?.[FRAMEPOT])potArt(FRAMEPOT,x,y-3);rect(x-17,y-8,35,9,'k');rect(x-16,y-7,33,7,'d');rect(x-16,y-7,33,1,'f');rect(x-16,y-4,33,1,'c');for(let u of [-13,13])dot(x+u,y-5,'b');if(potReady(FRAMEPOT))glint(x,y-34)}
 if(k==='vane'){let m=vaneWay(),q=still?0:round(sin(T*(weatherAt()==='wind'?5:.7))*(weatherAt()==='wind'?2:1)),v=y-40;rect(x-1,y-39,2,6,'k');rect(x-13,v,27,3,'k');rect(x-12,v+1,25,1,'g');for(let j=0;j<3;j++){rect(x+m*(12-j)-1,v-j,3,3+2*j,'k')}for(let j=0;j<2;j++)rect(x+m*(12-j),v+1-j,1,1+2*j,'g');rect(x-m*13-2,v-2,5,7,'k');rect(x-m*13-1,v-1,3,5,'f');
 spr('vaneCock',x,v-6-(q*q?1:0),1,m<0)}
 if(k==='nestbox'){let s=nestStage(),night=clockPhase()==='Night',out=!still&&T%7;
 if(s&&s!=='flown'&&!night){if(out<1.6&&s!=='eggs'||s==='eggs'&&out<3){oval(x,y-34,2,2,'s');dot(x-1,y-34,'k');rect(x-1,y-36,3,1,'w');dot(x+1,y-33,'g')}else if(s!=='eggs'&&out>4&&out<5.4)spr('blueTit',x+12-round((out-4)*3),y-47,1,true)}
 if(!s&&seasonOf()===3&&night){oval(x,y-34,2,2,'d');dot(x-1,y-35,'k');dot(x+1,y-33,'h')}if(nestFresh())glint(x,y-52)}
 if(k==='gnome'){let g=gnomeAt&&!arranging?gnomeAt:null,m=g?.f?-1:1,d=g?.does;spr('gnomeMan',x,y-11,1,m<0);
 if(d===1){line(x+m*5,y-7,x+m*13,y-19,'k',1);line(x+m*13,y-19,x+m*13,y-3,'w');rect(x+m*13-1,y-3,2,2,'r')}
 if(d===2){rect(x+m*8-2,y-10,5,7,'k');rect(x+m*8-1,y-9,3,5,'g');rect(x+m*8-1,y-12,3,2,'k')}
 if(d===3)spr('Snail',x+m*12,y-4,.5,m<0);
 if(d===4){rect(x+m*8,y-16,2,17,'k');rect(x+m*8,y-15,1,15,'f');rect(x+m*8-2,y-19,6,4,'k');rect(x+m*8-1,y-18,4,2,'C')}}
}
function useThing(k){
 if(yardPieces[k][6]===WINTER)return useWinter(k);
 if(k==='compost'){fx('tap');show('heap')}else if(k==='coldframe'){potID=FRAMEPOT;fx('tap');show('potting')}else if(k==='vane'){fx('tap');show('vane')}else if(k==='nestbox')openNest();else if(k==='gnome'){fx('tap');gnomeSays()}
 else{fx('leaves');notify(['Beetles are busy in there','It smells of damp wood','A woodlouse hurries off','Leave it be, and more will come'][floor(T/3)%4])}
}
// ---- Pages.
function heapView(){
 if(!isOut('compost'))return dismiss();
 let h=heapNow(),y=modalBox(300,'Compost heap'),x=X-85,full=h.n===HEAPFILL,done=heapReady();
 frame(x,y,170,58,'#4c7a3c','j','l');for(let i=0,r=rng(5);i<90;i++)rect(x+3+r(163),y+3+r(51),1,2,r(3)?'j':'l');pieceOut('compost',X,y+46);usefulMoves('compost',X,y+46);
 txt(done?'Dark, crumbly and ready':full?'Rotting down. Ready in '+waitWords(HEAPTIME-(now()-h.at)):h.n+' of '+HEAPFILL+' handfuls in',X,y+65,done?'j':'c');
 if(full)btn(done?'Take the compost':'Let it rest',x,y+79,170,31,()=>{if(takeHeap())notify('Compost +1')},done?'green':'off','leaf');
 else heapStuff.forEach((k,i)=>btn('Add '+k+' ('+yardHas(k)+')',x+i*86,y+79,84,31,()=>{addHeap(k)||notify(k==='grass'?'No spare grass. Cut some first':'No spare leaves. Rake some up')},yardHas(k)?'green':'off'));
 frame(x,y+117,170,46,'w','d','h');txt('Compost to use: '+h.lots+' of '+HEAPMOST,X,y+122,'j');textBlock('Tap a pot while its plant grows. Compost makes it ready a day sooner.',X,y+134,160,'b');
 frame(x,y+167,170,48,'#dff0c0','j','w');textBlock('Worms, woodlice and beetles turn old leaves into soil. Hedgehogs and toads like to shelter in a heap too.',X,y+172,162,'b');
 btn('Done',x,y+223,170,27,dismiss,'gold')
}
const VANEFROM=4,vaneDay=i=>weatherPart()-abs(weatherPart()%2)+VANEFROM+i*2;
function vaneView(){
 let y=modalBox(323,'Weather vane'),x=X-85;textBlock('The map shows two days. This looks past them, so you can plan a trap.',X,y,166,'c');
 for(let i=0;i<3;i++){
 let id=vaneDay(i),v=y+26+i*67,at=new Date(partStart(id));frame(x,v,170,64,'w','d','h');txt(at.toLocaleDateString('en-GB',{weekday:'long'}),X,v+4,'j');
 for(let j=0;j<2;j++){
 let u=x+4+j*82,w=id+j,s=skyName(w),likes=kinds.filter(k=>skyLikes[k]===weatherOf(w)&&met(k)).slice(0,5);box(u,v+15,79,45,j?'#dfe6ff':'#e3f5f8');weatherIcon(weatherOf(w),u+13,v+25,!!j);txt(s,u+25,v+21,'b','left');
 likes.forEach((k,n)=>spr(k,u+11+n*14,v+48,.5,false,tints[k]||{}));if(!likes.length)txt('Nobody you know',u+39,v+44,'c')
 }}
 txt('Those shown are easier to catch then',X,y+231,'c');btn('Done',x,y+245,170,27,dismiss)
}
function nestView(){
 let s=nestShown,g=state.yard?.nest,season=seasonOf(),y=modalBox(278,'Nest box'),x=X-85,v=y+82;
 // A look inside, with the front of the box taken off.
 frame(x,y,170,92,season===3?'#5a6a8a':'#7fb8d8','j','w');rect(X-50,y+8,100,78,'k');rect(X-49,y+9,98,76,'d');rect(X-46,y+14,92,71,'c');for(let q=0;q<4;q++)rect(X-46,y+28+q*15,92,1,'b');rect(X-56,y+3,112,8,'k');rect(X-55,y+4,110,6,'j');rect(X-55,y+4,110,1,'m');
 let nest=(!!s||season===1)&&!(s==='build'&&now()-g.at<DAY*.5);
 if(nest){oval(X,v-6,36,10,'k');oval(X,v-6,35,9,'l');for(let q=0,r=rng(3);q<60;q++){let a=r(63)/10,e=r(100)/100;rect(X+cos(a)*32*e-2,v-6+sin(a)*7*e,4,1,['j','m','l','D'][r(4)])}if(s&&s!=='build'){oval(X,v-9,23,5,'b');oval(X,v-9,22,4,'c')}}
 else for(let q=0,r=rng(8);q<16;q++)rect(X-36+r(70),v-1-r(3),4,1,q%2?'l':'j');
 let bob=q=>calmOn()?0:round(abs(sin(T*4+q*1.7))*2);
 if(s==='build')spr('blueTit',X+8,v-24-bob(0),2);
 if(s==='eggs'){for(let q=0;q<g.eggs;q++){let u=X-17+q%6*7+(q>5?4:0),z=v-10+(q>5?4:0);oval(u,z,3,3,'k');oval(u,z,2,2,'w');dot(u+1,z,'e');dot(u-1,z+1,'p')}spr('blueTit',X+15,v-19,2)}
 if(s==='chicks'){for(let q=0;q<min(g.eggs,6);q++)spr('titChick',X-21+q*8,v-13-bob(q)+q%2*2,1);spr('blueTit',X+30,v-30-bob(9),2,true);rect(X+14,v-30-bob(9),5,2,'m')}
 if(s==='flown'){for(let [q,a,b] of [[0,-72,-50],[1,-64,-26],[2,65,-56],[3,74,-30],[4,-20,-22]])spr('blueTit',X+a,v+b-bob(q),1,a>0)}
 if(!s&&season===3){for(let q=0;q<8;q++)spr('wrenBird',X-32+q%4*20+(q>3?9:0),v-7-floor(q/4)*9,1,q%2);txt('z',X+38,v-32-bob(1),'w')}
 let [head,say]={build:['A pair is moving in!','She builds the nest by herself, out of moss, grass, hair and feathers. It can take her two weeks.'],eggs:[g?.eggs+' eggs','She lays one each morning, then sits on them for about two weeks. He brings her food.'],
 chicks:['They have hatched!','The parents bring caterpillars all day long. The chicks stay for about three weeks.'],flown:['They have flown!','All '+g?.eggs+' chicks have left the nest. Their parents will feed them for a little while yet.']}[s]||
 [['Waiting for a pair','Blue tits look for a home in early spring. Put a box somewhere quiet, and leave them to it.'],['Empty for now','Blue tits raise one family a year. The old nest stays until autumn, when the box is cleaned.'],['Clean and ready','Autumn is the time to clear out an old nest. Birds may sleep in the box when it gets cold.'],['A warm place to sleep','Wrens squeeze in together on cold nights. More than sixty were once counted in one box.']][season];
 txt(head,X,y+99,'j');frame(x,y+112,170,58,'w','d','h');textBlock(say,X,y+119,160,'b');
 txt(nestBusy()?'Please do not move the box for now':g?.flown?g.flown+' chicks have flown from here':'Best left alone, and watched from afar',X,y+178,'c');btn('Done',x,y+193,170,30,dismiss)
}
function newUseView(){
 let y=modalBox(335,'Things that help'),x=X-85;
 helpRows(y,[['twigs','Log pile','A few more hidden critters turn up in the garden.'],['leaf','Compost heap','Put in spare grass and leaves to speed up a pot.'],['blueTit','Nest box','Watch a family grow up in spring.'],
 ['wxwind','Weather vane','See the weather further ahead than on the map.'],['plantPot','Cold frame','One more pot for growing.'],['gnomeMan','Garden gnome','He is up to something.']]);
 btn('Have a look',x,y+263,170,27,()=>openYardShop(USEFUL),'green')
}
function validUse(g,nat){
 let h=g.heap,q=g.nest;
 return (h==null||typeof h==='object'&&nat(h.n,HEAPFILL)&&nat(h.at,1e14)&&nat(h.lots,HEAPMOST))&&
 (q==null||typeof q==='object'&&nat(q.at,1e14)&&nat(q.y,9999)&&nat(q.eggs,12)&&nat(q.flown)&&(q.done==null||nat(q.done,9999))&&(q.seen==null||nestSteps.some(a=>a[0]===q.seen)))
}
