// Trips to far places, late in the game. Juniper, a friend of the shop, calls at rescue centres that breed rare critters, and brings one home.
// Nobody is ever taken from the wild. A trip costs coins and takes real time, which also passes while the game is closed.
// To add a place: a row in tripPlaces, its goods in fromAfar (store.js), an introduction of the same name, scenes in tripScenes and cardScenes (see desert.js), and its critters like any others (docs/NEW-CRITTER.md).
// Saved in state.trips, all of it optional: out (the trip under way), done and cards (how many of each place), got and own (gifts), and ask.
const TRIPNEED=18,TRIPFIRST=150,TRIPPAY=250,TRIPSHORT=HR,TRIPLONG=12*HR,
tripPlaces={
 rain:{name:'Rainforest',icon:'tripLeaf',about:'Warm, misty and full of leaves. The critters that live there need the same at home.',
  kinds:['Dart frog','Leaf insect','Chameleon','Giant millipede'],gifts:['toucan','cocoapod','nutpod'],goods:'a mist machine, bromeliads, lianas, guavas and orchids',
  cards:[['Rain in the trees','A drop of rain can take ten minutes to get from the treetops down to me. My hat is already wet!'],
   ['Ants with parasols','These ants carry leaves home, but never eat them. They grow a fungus on them, and eat that.'],
   ['Somebody slow','A three-toed sloth climbs down about once a week, just to use the toilet. I met one on its way.'],
   ['Blue wings','A morpho went past today. The blue comes from the shape of tiny scales on its wings.'],
   ['The tallest ones','Some trees here stand 60 metres tall, with their heads far above all the others.'],
   ['Down in the dark','Very little sun gets all the way down here. Good thing I packed a lamp!']]},
 desert:{name:'Desert',icon:'tripCactus',about:'Hot by day, cold at night, and very dry.',
  kinds:['Bearded dragon','Jerboa','Desert beetle','Tortoise'],gifts:['claycamel','sandrose','desertglass'],goods:'a desert lamp, stone ledges, aloe, saltbush and marigolds',
  cards:[['The dune that hums','When dry sand slides down a big dune, the whole dune hums. I heard it from a long way off!'],
   ['All ears','A fennec is the smallest fox of all. Those big ears keep it cool, and hear prey under the sand.'],
   ['A packed lunch','A camel keeps fat in its hump, not water. That is its packed lunch for when there is no food.'],
   ['Growing up slowly','A saguaro cactus is often over 50 years old before it grows its first arm. I felt very young.'],
   ['After the rain','Seeds can wait in dry soil for years. Then it rained, and now there are flowers everywhere!'],
   ['Two jumpers','I was too hot all day, and now I need two jumpers. In dry air, the heat soon drifts away.']]}
},tripIds=keys(tripPlaces),
tripGoods={
 toucan:['Toucan',0,{},'Carved and painted by hand. A real toucan has a big beak too, and it weighs very little.'],
 cocoapod:['Cocoa pod',0,{},'Chocolate starts in here. One pod holds about 40 beans.'],
 nutpod:['Nut pod',0,{},'Brazil nuts grow in here, side by side, like the pieces of an orange.'],
 claycamel:['Clay camel',0,{},'Shaped and painted by hand. It even has its own small blanket.'],
 sandrose:['Sand rose',0,{},'Not a flower at all. Crystals grew into this shape, with grains of sand inside.'],
 desertglass:['Desert glass',0,{},'Made about 29 million years ago, when something from space hit the sand.']
};
art('toucan','...kkkkkkkkk.. ..kaaaahhhggk. ..kawkwgggggok .kaawzwkooook. .kaawwwkkkkk.. kaaawwwak..... kaaaaaaak..... kaaaaaaak..... .kaaaaak...... .kaaaaak...... .karrak....... .karrdkkkk.... kdddddddddk... .kkkkkkkkk....');
art('cocoapod','....kkkkk..... ..kkfffffkk... .keggggggfek.. kefffffffffekk kddddwwwddddcc keeebhwhbeeekk .kdddwwwdddk.. ..kkeeeeekk... ....kkkkk.....');
art('nutpod','......k...... .....kck..... ...kkdddkk... ..kdffedddk.. .kdfeeeedddk. kdeeeebbbdddk kddeebbgbbddk kdddbghbhgbdk .kdddbffbbdk. ..kdddbbbdk.. ...kkdddkk... .....kkk.....');
art('claycamel','.............k... ............kdk.. ......kkk...kffkk .....kfgfk..kfffe ....kfgfffk.kffkk ....kfffffk.kffk. ..kkkfffffkkeffk. .kfffaaaaaffeffk. keeeerrrrreeeek.. keeeeeeeeeeekk... keeeeeeeeeeedk... .keekdkkkeekdk... .keekdk.keekdk... .keekdk.keekdk... .keekk..keekk.... .kddk...kddk..... ..kk.....kk......');
art('sandrose','.........kkk.... ....kkk.kghgk... ...kghgkgffffk.. ..kgfffdfffffk.. ..kdfffdffffdk.. .kffffhdhhffffk. kfeefhfhfffeeeek keeedffffffdeeek .keeedffffdeeek. ..kkkkkfdkkkkk.. .......kk.......');
art('desertglass','.....kkkk.... ...kkyyygk... ..khhhhhgyk.. .kyhhhhhwgyk. kywwwyyyygyyk kywwwyyyyggyk kyyyygymmmgyk .kygwyymmmmk. ..kyyygyyyk.. ...kkyyykk... .....kkk.....');
art('tripCactus','....kiik..... ....kmllk.... ....kmljk.kk. .kk.kmljkkllk kllkkmljkkllk kllkkmllllllk klllllllllllk klllllljkkkk. .kkkkmljk.... .kkkkmljkkkk. kgggggggggggk kfffffffffffk .kkkkkkkkkkk.');
art('tripPlane','.kkk............... korok............k. korok.kkkkkkk...kDk korokkwwwwwwwkkkkDk koooxxxtxtxtxttwDDk .kwwwwwwwwwwwwwwDDk ..koooooooooooowkDk ...kkkwooooowkkkkDk ......korrrok....k. .......kkkkk.......');
art('travelCrate','......kkkkkk...... .....kcccccck..... .kkkkkckkkkckkkkk. kfgggggggggggggddk kfeeeeeeeeeeeeeddk kfeenfnnfnnfnneddk kfeenfnnfnnfnneddk kfddnfnnfnnfnndddk kfeenfnnfnnfnneddk kfeenfnnfnnfnneddk kfeeeeeeeeeeeeeddk kfdddddddddddddddk kfewwwweeeeerreddk kfeeeeeeeeeeeeeddk .kkkkkkkkkkkkkkkk.');
art('postcard','.kkkkkkkkkkk. kwwwwwwwwwwwk kwtttttwwrrwk kwtttttwwrrwk kwtllttwwwwwk kwlllllwDDDwk kwwwwwwwwwwwk kwDDDDwwDDDwk kwwwwwwwwwwwk .kkkkkkkkkkk.');
art('tripLeaf','....k...k.... ...kmk.kmk... .kkkmk.kmkkk. kllkkmkmkkllk .kkllkmkllkk. ...kklmlkk... ..kjjjdjjjk.. .kjkkkdkkkjk. ..k..kdk..k.. .....kdk..... ...kkkdkkk... ..kfffffffk.. ...kkkkkkk...');
art('leafAnt','......kkkkk.... ....kklllllkk.. ...klmmmmmlllk. ..klmmmmmmmjjlk ..kllmjjjjjlllk ..kljjllllllllk ...klllllblllk. ....kkllllbkkbk ..kkk.kkkkokbk. .krrrkrrkoobk.. krrrrrrrkkok... .krrbkkbbkk.... ..kbkkbkkbk....');
art('sloth','...kk........kk..... kkkbbkkkkkkkkbbkkkkk eeeffeeeeeeeeffeeeee dddffddddddddffddddd kkkffkkkkkkkkffkkkkk ..kffk.kkkkkkffk.... ..kffkkfffffkffkk... ...kffgggggfffhhhk.. ..kfggggggggghhcchk. ..kfffgggggffhhkhk.. ..kffflffffflhhhbhk. ...kffffflffffhbbk.. ....kkkfffffkkkkk... .......kkkkk........');
art('morpho','...kkk.k.k.kkk... .kkzzzkbkbkzzzkk. kbwzzzzkkkzzzzwbk kzzqqqzzbzzqqqzzk kzqqqqqzbzqqqqqzk kbzqqqzzbzzqqqzbk .kzzzzzkbkzzzzzk. ..kztttkbktttzk.. ..ktttttbtttttk.. ..ktttttbtttttk.. ..ktttttbtttttk.. ...ktttkkktttk... ....kkk...kkk....');
{let ks=keys(tripGoods);Object.assign(furnishings,tripGoods);for(let k of ks)stock[k]=[tripGoods[k][0],0,1,tripGoods[k][3]];materials.push(...ks);gathered.push(...ks);giftOnly.push(...ks);aisles.Decor.push(...ks)}
// Juniper borrows a face from behind the counter, with a hat on top.
sprites.juniperHead=sprites.minaHead.map((q,i)=>{let hat=[[7,11,24,'k'],[8,10,25,'g'],[9,10,25,'g'],[10,10,25,'f'],[11,10,25,'f'],[12,10,25,'j'],[13,4,31,'j'],[14,2,33,'g'],[15,1,34,'f'],[16,3,32,'e'],[17,6,28,'']].find(a=>a[0]===i);
 if(i<7)return '.'.repeat(37);if(i>16&&i<20)q=q.replace(/1/g,'4');if(!hat||!hat[3])return q;let [,a,b,c]=hat,row='.'.repeat(a)+'k'+c.repeat(b-a-1)+'k'+'.'.repeat(36-b);
 // The band is darker green, and the crown sits in the middle of the brim.
 return i===13?'.'.repeat(4)+'k'.repeat(6)+'k'+'j'.repeat(14)+'k'.repeat(7)+'.'.repeat(5):i<12&&i>7?row.slice(0,b-3)+'e'.repeat(3)+row.slice(b):row});
sprites.juniperBody=sprites.minaBody;
looks.push({id:'juniper',swap:{1:'#b97651',2:'#96583c',3:'#96583c',4:'c',5:'#7a3f30',6:'#4a2630',7:'l',8:'m',9:'j'}});
const JUNIPER=looks.length-1;
function juniperArt(x,y,dir=1,stride=0){customerArt(JUNIPER,x,y,stride,dir)}
// ---- Rules.
const farHome=k=>tripIds.find(r=>tripPlaces[r].kinds.includes(baseOf(k))),
tripsTo=r=>state.trips?.done?.[r]||0,tripsMade=()=>tripIds.reduce((n,r)=>n+tripsTo(r),0),
tripsReady=()=>!practice&&state.known.length>=TRIPNEED&&!menuShut('Map')&&settledIn(),tripsOpen=()=>introOpen('trips'),
tripsShut=()=>tripsOpen()?'':tripsReady()?soonSay('Trips open very soon'):'Find '+TRIPNEED+' species first',
tripCost=()=>tripsMade()?TRIPPAY:TRIPFIRST,tripSpan=()=>tripsMade()?TRIPLONG:TRIPSHORT,
// Every place after the first has its own introduction, under its own name.
placeOpen=r=>r==='rain'||introOpen(r),placesOpen=()=>tripIds.filter(placeOpen),
tripOut=()=>state.trips?.out||null,tripBack=(n=now())=>!!tripOut()&&n>=tripOut().due,
tripPart=(z,n=now())=>clamp((n-z.start)/(z.due-z.start),0,1),cardsFrom=r=>state.trips?.cards?.[r]||0;
// Somebody from there who lives alone and could have a family. A match for them comes first, as soon as everybody has been met.
const tripLonely=r=>state.tanks.find(t=>lonely(t)&&tripPlaces[r].kinds.includes(t.pet.kind)&&!suitors(t).length)||null;
// Who comes back: first anybody not met yet, in any order, then whoever was asked for, then a match, and then anybody.
function tripPick(r,rnd=Math.random){
 let all=tripPlaces[r].kinds,fresh=all.filter(k=>!met(k)),ask=state.trips?.ask;if(fresh.length)return {kind:fresh[floor(rnd()*fresh.length)]};
 let t=tripLonely(r);if(all.includes(ask))return {kind:ask,pair:t?.pet.kind===ask?t.pet:null};
 return t?{kind:t.pet.kind,pair:t.pet}:{kind:all[floor(rnd()*all.length)]}
}
function sendJuniper(r,n=now()){
 if(!tripsOpen()||tripOut()||!placeOpen(r))return false;
 let cost=tripCost();if(state.coins<cost){notify('Need '+(cost-state.coins)+' more coins');return false}
 let s=state.trips??={},{kind,pair}=tripPick(r),c=rollCritter(kind,moonChance()),gift=tripPlaces[r].gifts.find(k=>!s.got?.[k]);
 if(!c.grown){c.grown=true;c.aged=6+floor(Math.random()*5)}
 if(pair){c.gender=pair.gender==='Male'?'Female':'Male';if(pair.breed)c.breed=pair.breed;else delete c.breed}
 state.coins-=cost;s.out={to:r,start:floor(n),due:floor(n)+tripSpan(),sent:0,critter:c};if(pair)s.out.pair=pair.seed;if(gift)s.out.gift=gift;
 fx('trap');chime(880);save();return true
}
// Called as time moves on, home or away. A card comes a third of the way through and another at two thirds. A short trip sends one.
const cardTimes=z=>z.due-z.start>2*HR?[1/3,2/3]:[1/2];
function tripTick(n=now()){
 let z=tripOut();if(!z||practice)return;
 if(z.start>n+5*60000){let d=z.due-z.start;z.start=floor(n);z.due=z.start+d}
 let p=tripPart(z,n),s=state.trips,news='';
 while(z.sent<cardTimes(z).length&&p>=cardTimes(z)[z.sent]){z.sent++;if(cardsFrom(z.to)<tripPlaces[z.to].cards.length){(s.cards??={})[z.to]=cardsFrom(z.to)+1;s.mail=true;news='A postcard from Juniper!'}}
 if(p>=1&&!z.told){z.told=true;news='Juniper is back!'}
 if(news&&!watching&&!game&&!panel&&!document.hidden)notify(news)
}
let tripHaul=null;
function openCrate(n=now()){
 let z=tripOut();if(!tripBack(n))return false;if(carrierFull()){notify('Make room in the carrier first');return false}
 let s=state.trips,first=!tripsTo(z.to);s.out=null;(s.done??={})[z.to]=tripsTo(z.to)+1;if(tripPlaces[z.to].kinds.includes(s.ask))delete s.ask;
 let p=makePet(z.critter,n);p.trip=z.to;if(z.pair!=null)p.meant=z.pair;gain('trip');
 if(z.gift&&!s.got?.[z.gift]){(s.got??={})[z.gift]=floor(n);returnGathered(z.gift)}
 bringHome(p,n,'I was born in a rescue centre, a long way from here.');tripHaul={to:z.to,gift:z.gift,first};
 if(z.gift||first)show('triphome');else meetTrip();save();return true
}
function meetTrip(){revealAt=T;show('catch')}
function validTrips(s,num){
 let a=s.trips,obj=x=>!!x&&typeof x==='object'&&!Array.isArray(x),whole=x=>Number.isSafeInteger(x)&&x>=0,z;if(a==null)return true;if(!obj(a))return false;
 let counts=(o,ok)=>o==null||obj(o)&&Object.entries(o).every(([k,n])=>ok(k)&&whole(n)),place=k=>Object.hasOwn(tripPlaces,k),gift=k=>Object.hasOwn(tripGoods,k);z=a.out;
 return counts(a.done,place)&&counts(a.cards,place)&&Object.entries(a.cards||{}).every(([k,n])=>n<=tripPlaces[k].cards.length)&&counts(a.got,gift)&&counts(a.own,gift)&&(a.ask==null||kinds.includes(a.ask))&&(a.mail==null||a.mail===true)&&
 (z==null||obj(z)&&place(z.to)&&num(z.start)&&num(z.due)&&z.due>z.start&&z.due-z.start<=TRIPLONG&&whole(z.sent)&&(z.told==null||z.told===true)&&(z.gift==null||gift(z.gift))&&(z.pair==null||num(z.pair))&&obj(z.critter)&&tripPlaces[z.to].kinds.includes(z.critter.kind)&&validGenes(z.critter))
}
// ---- Scenes. Everything is drawn from T, and stands still when calm pictures are on.
const tripScenes={
 rain(x,y,w,h,mood=0){
  // mood: 0 clear, 1 rain, 2 the dark floor.
  let t=calmOn()?0:T,dark=mood===2,g=y+h-round(h*.2),r=rng(77),sky=dark?'#12332f':mood?'#8fc4bd':'#bfe9cf';rect(x,y,w,h,sky);
  if(!dark){rect(x,y+round(h*.3),w,h,mood?'#a9d4c6':'#d6f2cf');for(let i=0;i<9;i++)oval(x+round(w*i/8),y+round(h*.42)+r(6),round(w*.09),round(h*.16),mood?'#7fb7a5':'#9fd6a8')}
  let tone=dark?['#173f35','#1d4d3c','#256048']:['#4f9f72','#6bb97c','#86cf86'];
  for(let i=0;i<7;i++){let a=x+round(w*(i+.3)/7)+r(7)-3,b=y+round(h*.3)+r(9);rect(a,b,3,g-b,dark?'#14302b':'#5f7f62');oval(a+1,b,round(w*.085),round(h*.13),tone[0]);oval(a,b-3,round(w*.07),round(h*.09),tone[1]);oval(a-3,b-5,round(w*.035),round(h*.04),tone[2])}
  if(!dark)for(let j=0;j<4;j++)alpha(.16,()=>{let a=x+round(w*(.15+j*.24));for(let i=0;i<h*.75;i++)rect(a-round(i*.45),y+i,7,1,'#fffbdc')});
  for(let i=0;i<3;i++)alpha(dark?.1:.3,()=>oval(x+round(w*(.2+i*.32))+round(sin(t*.3+i*2)*7),y+round(h*(.56+i%2*.1)),round(w*.2),3,'w'));
  // Two great trunks with roots like walls, and lianas between them.
  for(let [a,z] of [[.06,1],[.93,-1]]){let u=x+round(w*a);for(let j=y;j<g+5;j++){let q=max(0,j-g+round(h*.24)),e=6+round(q*q*.02);rect(u-e,j,2*e,1,'k');rect(u-e+1,j,2*e-2,1,dark?'#2c2a30':'#7a5240');rect(u-e+1,j,3,1,dark?'#3a363c':'#a8704a')}}
  for(let i=0;i<5;i++){let a=x+round(w*(.16+i*.17)),d=round(h*(.16+r(5)*.05)),s=sin(t*.8+i)*2;for(let j=0;j<d;j++)rect(a+round(sin(j*.2+i)*2+s*j/d),y+j,1,1,dark?'#2b5a3f':'#3f7a45');leaf(a+round(sin(d*.2+i)*2+s),y+d,1,6,dark?'#1f4a35':'j',dark?'#2f6a46':'m')}
  rect(x,g,w,y+h-g,dark?'#1c3a2c':'#3f7f48');for(let i=0;i<w*.5;i++)rect(x+r(w),g+1+r(max(1,y+h-g-1)),2,1,dark?['#254a36','#16302a'][r(2)]:['#5ea552','#33693f'][r(2)]);
  for(let i=0;i<w/13;i++)fern(x+5+i*13,y+h-1+r(3),3,31+i);
  if(mood===1)for(let i=0;i<w*.5;i++){let u=(i*37+floor(t*26))%w,v=(i*53+floor(t*150)+i%7*9)%h;rect(x+u,y+v,1,4,'#e6fbff')}
 }
},
cardScenes={
 rain:[(x,y,w,h)=>{tripScenes.rain(x,y,w,h,1);juniperArt(x+w/2,y+h-2)},
  (x,y,w,h)=>{tripScenes.rain(x,y,w,h);let t=calmOn()?0:T;rect(x,y+h-16,w,5,'#7a5240');rect(x,y+h-16,w,1,'#a8704a');for(let i=0;i<4;i++)spr('leafAnt',x+(i*w/4+floor(t*5))%(w+16)-8,y+h-23-(floor(t*5)+i)%2)},
  (x,y,w,h)=>{tripScenes.rain(x,y,w,h);rect(x,y+23,w,5,'k');rect(x,y+24,w,3,'#a8704a');spr('sloth',x+w*.55+(calmOn()?0:round(sin(T*.3)*6)),y+38,2)},
  (x,y,w,h)=>{tripScenes.rain(x,y,w,h);let t=calmOn()?0:T;for(let i=0;i<3;i++){let u=x+w*(.28+i*.23)+sin(t*.7+i*2)*9,v=y+h*(.5-i%2*.17)+cos(t*1.1+i)*5;spr('morpho',u,v,i===1?2:1)}},
  (x,y,w,h)=>{let r=rng(5);rect(x,y,w,h,'#a7dff0');rect(x,y+h*.35,w,h,'#d3f0e6');for(let [a,b] of [[.2,.16],[.7,.12]])cloud(x+w*a+(calmOn()?0:sin(T*.2+a)*5),y+h*b,1,'w','u');for(let [a,z] of [[.14,.62],[.9,.55],[.34,1],[.7,.84]]){let u=round(x+w*a),top=round(y+h*(.62-z*.4)),q=round(17*z);rect(u-round(2*z)-1,top,round(5*z)+2,h,'#a8937a');rect(u-round(2*z),top,round(4*z),h,'#d8c5a6');rect(u+round(2*z)-1,top,1,h,'#b39c7f');for(let [i,j,c] of [[0,5,'#2f7447'],[-.8,3,'#2f7447'],[.8,3,'#2f7447'],[0,0,'#3f8f55'],[-.9,0,'#3f8f55'],[.9,0,'#3f8f55'],[-.4,-5,'#5aa868'],[.5,-5,'#5aa868'],[-.5,-8,'#8fd07c']])oval(u+round(i*q),top+round(j*z),round(q*(c==='#8fd07c'?.4:.7)),round(q*(c==='#8fd07c'?.2:.5)),c)}for(let j=0;j<3;j++)for(let i=0;i<14;i++)oval(x+i*w/13+r(5),y+h*(.72+j*.12)-r(4),10,9,['#5aa868','#3f8f55','#2f7447'][j])},
  (x,y,w,h)=>{tripScenes.rain(x,y,w,h,2);let u=x+w*.42,v=y+h-22;for(let j=0;j<5;j++)alpha(.09,()=>oval(u+18,v,46-j*8,28-j*5,'#ffe79a'));juniperArt(u,y+h-2);spr('lantern',u+18,v+6);for(let i=0;i<6;i++)if(sin(T*2+i*1.9)>0)rect(x+(i*41+9)%w,y+12+i*23%(h-30),1,1,'#d8ff8a')}]
};
function postcardArt(r,i,x,y,w,h){rect(x+2,y+2,w,h,'#24152f50');rect(x,y,w,h,'b');rect(x+1,y+1,w-2,h-2,'w');clipTo(x+4,y+4,w-8,h-8,()=>cardScenes[r][i](x+4,y+4,w-8,h-8))}
// The picture at the top of a trip: the way there over the sea, the visit, and the way back.
function tripBanner(y,z,h=74){
 let x=X-85,p=z?tripPart(z):0,t=calmOn()?0:T,fly=z&&(p<.22||p>=.78&&p<1);frame(x,y,170,h,'a','n','j');
 clipTo(x+3,y+3,164,h-6,()=>{
  if(!fly){tripScenes[z?.to||tripTo](x+3,y+3,164,h-6);if(z&&p>=1){juniperArt(X-26,y+h-4);spr('travelCrate',X+22,y+h-19,2)}else juniperArt(X+(z?round(sin(t*.25)*34):-44),y+h-4,z&&cos(t*.25)<0?-1:1,z?sin(t*6)*.9:0);return}
  let home=p>.5,d=home?-1:1;rect(x,y,170,h,'#8fd3ee');rect(x,y+h*.34,170,h,'#bfe8f4');for(let i=0;i<4;i++){let u=(i*57-d*t*9)%216;if(u<0)u+=216;cloud(x-20+u,y+14+i*13%30,1,'w','u')}
  rect(x,y+h-18,170,20,'#2f8fb5');for(let i=0;i<14;i++){let u=(i*29-d*t*16)%180;if(u<0)u+=180;rect(x-5+u,y+h-15+i*5%12,8,1,'#a9e4f2')}
  spr('tripPlane',X,y+h*.42+round(sin(t*1.4)*3),2,home)
 })
}
// From the shop to the far place and back again, with a stop for each card.
function tripTrail(z,y){
 let p=tripPart(z),l=X-66,w=132;for(let i=0;i<34;i++)rect(l+i*4,y,2,2,i/34<p?'j':'p');
 for(let [at,icon] of [[0,'shop'],[.5,tripPlaces[z.to].icon],[1,'shop']]){let u=l+w*at;oval(u,y+1,10,10,p>=at?'j':'d');oval(u,y+1,9,9,'w');spr(icon,u,y+1)}
 for(let [i,at] of cardTimes(z).entries())if(at!==.5){let on=z.sent>i;alpha(on?1:.45,()=>spr('postcard',l+w*at,y+1))}
 let u=l+round(w*p);if(p<1)for(let j=0;j<4;j++)rect(u-3+j,y-15+j,7-2*j,1,'r')
}
const tripTime=ms=>{let m=Math.ceil(max(0,ms)/60000),h=floor(m/60);return h?h+(h>1?' hours':' hour')+(m%60&&h<4?' '+m%60+' min':''):m+(m===1?' minute':' minutes')};
// ---- Pages.
let tripTo='rain',tripLook='',postAt=0;
// A reminder for somebody who put the introduction away: until the first trip to a place, and only when it can be paid for.
const tripNew=()=>!tripsOpen()||tripOut()||tripsShut()?'':!tripsMade()?'rain':introOpen('desert')&&!tripsTo('desert')?'desert':'',
tripTip=()=>{let r=tripNew();return r&&state.coins>=tripCost()?[[(r==='desert'?'Juniper can visit the desert now.':'Juniper can bring somebody home from far away.')+' Tap here to plan the trip.',()=>{tripTo=r;openTrips()}]]:[]};
function openTrips(){let why=tripsShut();if(why)return notify(why);let z=tripOut();if(z)tripTo=z.to;if(!placeOpen(tripTo))tripTo='rain';tripLook='';show('fartrip')}
// What a need says on a list, and how much of it.
const needText=(label,n)=>label==='Moisture'&&!n?'Kept dry':label+(n>1?'  '+(label==='Warmth'?n+'°C':'×'+n):'');
function farTripView(){
 let z=tripOut();if(z)return tripAwayView(z);
 let r=tripTo,q=tripPlaces[r],spots=placesOpen(),many=spots.length>1,x=X-85,y=modalBox(349,q.name+' trip'),cost=tripCost(),all=q.kinds.every(met),k=tripLook||q.kinds.find(k=>!met(k))||q.kinds[0],t=tripLonely(r);
 tripBanner(y,null,62);
 if(many){
  // One sign for each place.
  frame(X-20,y+7,98,19,'#fff3cfee','d','w');txt('Where shall I go?',X+29,y+13,'b');
  spots.forEach((a,i)=>{let u=X+29-spots.length*17+i*34,on=a===r;btn('',u,y+29,32,27,()=>{tripTo=a;tripLook=''},on?'green':'gold');hits.at(-1).label=tripPlaces[a].name+' trip';spr(tripPlaces[a].icon,u+16,y+42)})
 }else{frame(X-20,y+10,98,tripsTo(r)?32:42,'#fff3cfee','d','w');textBlock(tripsTo(r)?'I am ready to go whenever you like!':'I will visit a rescue centre, and bring one home.',X+29,y+15,90,'b','center',10)}
 q.kinds.forEach((a,i)=>{
  let u=x+i*43,v=y+65,has=met(a),ask=all&&state.trips?.ask===a;frame(u,v,41,38,k===a?'y':has?'#e1f3bc':'p',ask?'r':k===a?'j':'d',k===a?'m':'g');
  clipTo(u+2,v+2,37,34,()=>spr(a,u+20,v+19,1,false,has?tints[a]||{}:Object.fromEntries(keys(P).map(c=>[c,'c']))));if(ask)spr('heart',u+33,v+7);hit(has?a:'Mystery critter '+(i+1),u,v,41,38,()=>{tripLook=a;chime(560)})
 });
 // What it needs at home, before any coins are spent.
 let v=y+106,needs=needList(k),has=met(k);frame(x,v,170,91,'#dff0f2','s','w');txt(has?k:'Somebody new',x+7,v+6,'j','left');txt('needs at home',X+79,v+6,'c','right');
 needs.forEach(([label,n],i)=>{let [icon,,how]=needInfo[label],u=v+18+i*17;spr(icon,x+14,u+7);txt(needText(label,n),x+28,u+4,'b','left');let item=needInfo[label][3];if(label!=='Moisture'&&iHave(label,n))spr('tick',x+157,u+7);else if(stock[item]?.[1]&&label!=='Moisture'&&!/^(Warmth|Light)$/.test(label)){let c=String(Math.ceil(n/(stock[item][2]||1))*stock[item][1]);txt(c,x+148,u+4,'c','right');spr('coin',x+157,u+7)}});
 if(needs.length<4)txt(diets[k]?Object.values(diets[k])[0]+' to eat':'',x+28,v+22+needs.length*17,'c','left');
 let w=v+94;
 if(all){let on=state.trips?.ask===k;btn(on?'Asked for':'Ask for '+oneKind(k),x,w,170,22,()=>{let s=state.trips??={};if(on)delete s.ask;else s.ask=k;chime(on?430:760);save()},on?'green':'gold','heart')}
 else textBlock(tripsTo(r)?'Somebody you have not met yet will come home.':'The things they need will be in Buy after the first trip.',X,w+1,166,'c','center',10);
 if(all&&!state.trips?.ask)txt(t?'If not, a match for '+within(t.pet.name,80):'If not, anybody may come',X,w+25,'c');
 btn('Send Juniper',x,y+238,170,28,()=>{if(sendJuniper(r))tripTo=r},state.coins>=cost?'green':'off','tripPlane',cost);hits.at(-1).label='Send Juniper';
 txt('Back in '+tripTime(tripSpan())+'.  You have '+state.coins+' coins.',X,y+270,'b');
 cardsButton(x,y+282);btn('Done',X+1,y+282,84,24,()=>hasBack()?goBack():dismiss(),'gold')
}
// Whether the shop floor shelves, or any tank, can already meet a need. It only looks at what can be bought.
const iHave=(label,n)=>state.tanks.some(t=>{let item=needInfo[label]?.[3];return item&&t.cells.filter(a=>a.o===item||a.g===item).length>=min(n,4)});
// The needs of a kind as labels and how many, whoever is at home now. A page has room for four, and the lamp covers the warmth of anybody with more.
const needList=k=>eggNeeds(k,new Proxy({},{get:()=>0})).map(([label,,n])=>[label,n]).slice(0,4);
function cardsButton(x,y,w=84){let n=tripIds.reduce((n,r)=>n+cardsFrom(r),0);btn(n?'Postcards '+n:'Postcards',x,y,w,24,()=>{if(!n)return notify('Juniper sends one from every new place');openCards()},n?'gold':'off');if(state.trips?.mail)callMark(x+w-6,y-4,'New')}
function tripAwayView(z){
 let q=tripPlaces[z.to],x=X-85,back=tripBack(),y=modalBox(344,back?'Juniper is back!':q.name+' trip'),left=z.due-now(),long=z.due-z.start>2*HR,p=tripPart(z);
 tripBanner(y,z,82);tripTrail(z,y+108);
 let n=cardsFrom(z.to),v=y+130;frame(x,v,170,75,'w','d','g');
 if(back){spr('travelCrate',X-52,v+38,3);txt('Something is moving',X+26,v+12,'j');textBlock(z.gift?'There is a parcel in there as well. It has your name on it.':'Two bright eyes look out at you.',X+26,v+26,104,'b')}
 else if(z.sent&&n){postcardArt(z.to,n-1,x+5,v+6,72,62);txt('Latest card',X+38,v+9,'j');textBlock(q.cards[n-1][0],X+38,v+22,82,'b','center',10);txt('Tap to read it',X+38,v+54,'c');hit('Latest postcard',x,v,170,75,()=>openCards(z.to,n-1))}
 else{spr('postcard',X-58,v+37,3);textBlock('Juniper sends a postcard on the way. The trip goes on while the game is closed.',X+28,v+14,106,'b')}
 if(!back){txt(long?'Hour '+min(12,floor(p*12)+1)+' of 12':'Minute '+min(60,floor(p*60)+1)+' of 60',X,v+84,'j');txt('Back in about '+tripTime(left),X,v+97,'b')}
 else txt(carrierFull()?'Your carrier is full. Make room first.':'Who could it be?',X,v+88,carrierFull()?'r':'b');
 if(back)btn(carrierFull()?'See the carrier':'Open the crate',x,y+243,170,31,()=>{if(carrierFull())return show('carrier');openCrate()},'green',carrierFull()?'carrier':'travelCrate');else btn('What they need',x,y+243,170,28,()=>{tripLook='';show('tripneeds')},'gold','leaf');
 cardsButton(x,y+278);btn('Done',X+1,y+278,84,24,()=>hasBack()?goBack():dismiss(),'gold')
}
// While Juniper is away, the home can be made ready.
function tripNeedsView(){
 let r=tripOut()?.to||tripTo,q=tripPlaces[r],x=X-85,y=modalBox(342,'What they need'),ready=tripsTo(r)>0;
 q.kinds.forEach((k,i)=>{let v=y+i*58,has=met(k);frame(x,v,170,56,has?'#e1f3bc':'w',has?'j':'d','g');clipTo(x+3,v+3,42,50,()=>spr(k,x+24,v+28,1,false,has?tints[k]||{}:Object.fromEntries(keys(P).map(c=>[c,'c']))));
  txt(has?k:'Somebody new',x+48,v+5,'j','left');needList(k).forEach(([label,n],j)=>{let u=v+17+(j%4)*9;txt(needText(label,n),x+48,u,'b','left')})});
 textBlock(ready?'Everything they need is in Buy. A tank can be made ready early.':'The first trip brings '+q.goods+' to Buy.',X,y+236,164,'b');
 btn('Back',x,y+274,170,26,()=>hasBack()?goBack():show('fartrip'),'gold')
}
function openCards(r=tripIds.find(cardsFrom),i=cardsFrom(r)-1){tripTo=r;postAt=max(0,i);if(state.trips?.mail){delete state.trips.mail;save()}show('postcards')}
function postcardsView(){
 let list=tripIds.flatMap(r=>tripPlaces[r].cards.slice(0,cardsFrom(r)).map((c,i)=>[r,i])),all=tripIds.filter(r=>cardsFrom(r)).reduce((n,r)=>n+tripPlaces[r].cards.length,0),x=X-85,y=modalBox(334,'Postcards');if(!list.length)return show('fartrip');
 let at=max(0,list.findIndex(([r,i])=>r===tripTo&&i===postAt)),[r,i]=list[at],[title,text]=tripPlaces[r].cards[i],go=d=>()=>{[tripTo,postAt]=list[(at+d+list.length)%list.length];chime(600)};
 postcardArt(r,i,x,y,170,112);frame(x,y+118,170,100,'#fffbe8','d','w');rect(X+44,y+124,33,26,'D');rect(X+45,y+125,31,24,'w');spr(tripPlaces[r].icon,X+60,y+137);for(let j=0;j<3;j++)rect(X+30,y+130+j*5,20,1,'#8f8a9e');
 txt(title,x+8,y+126,'j','left');textBlock(text,x+8,y+154,154,'b','left',11);txt('Love, Juniper',X+77,y+204,'z','right');
 txt((at+1)+' of '+list.length+(list.length<all?'.  More to come.':''),X,y+225,'c');
 if(list.length>1){btn('Before',x,y+238,84,25,go(-1),'gold');btn('Next',X+1,y+238,84,25,go(1),'gold')}
 btn('Done',x,y+267,170,25,()=>hasBack()?goBack():dismiss(),'gold')
}
// What was in the crate beside somebody new.
function tripHomeView(){
 let h=tripHaul;if(!h)return show('fartrip');let q=tripPlaces[h.to],g=h.gift,x=X-85,y=modalBox(g?h.first?304:238:190,'Home from the '+q.name.toLowerCase()),v=y;
 if(g){frame(x,v,170,98,'#dff0f2','s','w');oval(X-55,v+58,26,6,'#b9dde0');spr(g,X-55,v+45,3);txt('A gift!',X+28,v+9,'r');txt(stock[g][0],X+28,v+22,'j');textBlock(stock[g][3],X+28,v+35,100,'b','center',10);v+=102;txt('Free to place. It is in My supplies.',X,v,'c');v+=14}
 if(h.first){let list=fromAfar[h.to];frame(x,v,170,88,'w','d','g');txt('New in Buy',X,v+7,'j');list.forEach((k,i)=>spr(k,x+19+i*33,v+33));textBlock('Look for '+q.goods+'.',X,v+50,158,'b','center',10);v+=93}
 if(!g&&!h.first)v+=8;textBlock('And somebody is waiting to meet you...',X,v+3,160,'b');btn('See who it is',x,v+21,170,32,()=>{tripHaul=null;meetTrip()},'green','travelCrate')
}
function tripNewsView(){
 let y=modalBox(349,'Trips to far places'),x=X-85;tripBanner(y,null,82);frame(X-18,y+10,98,58,'#fff3cfee','d','w');textBlock('Hello! I am Juniper. I visit rescue centres in far places. Shall I bring somebody home?',X+31,y+16,88,'b','center',10);
 helpRows(y+88,[['travelCrate','Born in care','All come from rescue centres, not from the wild.'],['tripPlane','Real time','The first trip takes an hour. Later ones take 12 hours.'],['mistbar','A home like their own','You see what they need before you pay for the trip.'],['postcard','Postcards','I send you one from every new place.']]);
 textBlock('It goes on while you are away.',X,y+263,160,'j');btn('Plan a trip',x,y+278,170,28,()=>{tripTo='rain';show('fartrip')},'green','tripLeaf');hits.at(-1).label='Plan a trip'
}
// A signpost in the sea beside the map.
function tripSign(x,y){
 if(!tripsOpen())return;let z=tripOut();rect(x+8,y+17,3,9,'k');rect(x+9,y+17,1,8,'d');frame(x,y,19,19,tripBack()?'y':'#cfeedd','k','w',2);spr(z&&!tripBack()?'tripPlaneMini':tripPlaces[z?.to||'rain'].icon,x+9,y+9);
 if(tripBack())callMark(x+10,y-8,'!');else if(state.trips?.mail)callMark(x+10,y-8,'New');hit('Trips to far places',x-2,y-5,24,32,openTrips)
}
art('tripPlaneMini','............. ..k.......... .kokkkk...... .koowwwkkkkk. .kkwtwtwtwwk. ...kkooowwkk. ....kook..... ...kook...... ...kkk.......');
