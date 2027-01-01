// What grows in a tank and who eats it.
// Renewable food is measured separately from cosmetic plant height and the Trim timer.
const crops=[...gardenPlants,'grass','moss','flower','lily','leaves'];
const diets={
 Woodlouse:{shroom:'Soft fungi',leaves:'Old leaves',log:'Soft bark',windfall:'Soft fruit',cork:'Soft bark'},
 Snail:{frond:'Fern tips',moss:'Soft moss',flower:'Petals',lily:'Fresh leaves',grass:'Fresh shoots',nettle:'Fresh leaves',ivy:'Fresh leaves'},
 Cricket:{clover:'Clover tips',grass:'Grass tips',flower:'Petals',lily:'Fresh leaves'},
 Ladybird:{berry:'Aphids',flower:'Aphids',lily:'Aphids',grass:'Aphids',nettle:'Aphids',parsley:'Aphids'},
 Frog:{reeds:'Little flies',pond:'Little flies',flower:'Little flies',lily:'Little flies',log:'Little flies',cotton:'Little flies'},
 'Sand lizard':{cactus:'Small insects',rock:'Small insects',twigs:'Small insects',log:'Small insects',grass:'Small insects',cork:'Small insects',cobbles:'Small insects'},
 Butterfly:{flower:'Nectar',lily:'Nectar',thrift:'Nectar',clover:'Nectar',berry:'Nectar',windfall:'Fruit juice',thyme:'Nectar',sage:'Nectar',ivy:'Nectar',honeysuckle:'Nectar',bluebell:'Nectar'},
 Hedgehog:{leaves:'Beetles',log:'Beetles',stump:'Beetles',twigs:'Beetles'},
 Newt:{pond:'Water fleas',reeds:'Water fleas',moss:'Tiny worms',leaves:'Tiny worms'},
 Firefly:{reeds:'Dewdrops',moss:'Dewdrops',frond:'Dewdrops',lily:'Dewdrops',grass:'Dewdrops',cotton:'Dewdrops'},
 'Field mouse':{seeds:'Seeds',grass:'Grass seed',windfall:'Sweet apple',berry:'Berries',clover:'Clover buds'},
 Toad:{log:'Slugs',leaves:'Slugs',moss:'Slugs',stump:'Slugs',pond:'Little flies'},
 Spider:{branch:'Gnats',twigs:'Gnats',heather:'Beetles',log:'Beetles',sage:'Gnats'},
 Gecko:{heather:'Moths',branch:'Moths',slab:'Small insects',rock:'Small insects',cactus:'Small insects',ivy:'Moths'},
 'Hermit crab':{kelp:'Seaweed',driftwood:'Seaweed',shell:'Tasty scraps',leaves:'Old leaves',pond:'Seaweed'},
 Scorpion:{rock:'Beetles',driftwood:'Beetles',slab:'Beetles',log:'Beetles'},
 Axolotl:{pond:'Water snails',reeds:'Water fleas',moss:'Tiny worms',leaves:'Tiny worms'},
 Earthworm:{leaves:'Old leaves',moss:'Crumbly soil',grass:'Old roots',log:'Soft bark',windfall:'Soft fruit'},
 'Moss sprite':{moss:'Moss tea',log:'Toasted fungi',shroom:'Toasted fungi',berry:'Berries',flower:'Petal cake'},
 'Ember drake':{rock:'Hot embers',slab:'Hot embers',twigs:'Charcoal',log:'Charcoal',prism:'Crystal crumbs'},
 Stickleback:{pondweed:'Water fleas',crowfoot:'Water fleas',duckweed:'Water fleas',hornwort:'Water fleas',milfoil:'Water fleas',starwort:'Water fleas'},
 Minnow:{crowfoot:'Mayfly larvae',pondweed:'Water fleas',duckweed:'Little flies',hornwort:'Water fleas',milfoil:'Mayfly larvae',starwort:'Water fleas',waterlily:'Little flies',bistort:'Little flies'},
 Bullhead:{riverstones:'Freshwater shrimps',cobbles:'Caddis larvae',rock:'Caddis larvae',driftwood:'Freshwater shrimps'},
 Perch:{driftwood:'Little shrimps',pondweed:'Mayfly larvae',cobbles:'Caddis larvae',crowfoot:'Mayfly larvae',hornwort:'Little shrimps',milfoil:'Mayfly larvae',waterlily:'Mayfly larvae'},
 'Crucian carp':{duckweed:'Soft weed',pondweed:'Water fleas',crowfoot:'Soft weed',driftwood:'Tiny worms',hornwort:'Water fleas',milfoil:'Water fleas',starwort:'Soft weed',waterlily:'Soft weed',bistort:'Soft weed'},
 'Arctic char':{cobbles:'Mayfly larvae',rock:'Little shrimps',crowfoot:'Mayfly larvae',driftwood:'Little shrimps'},
 Eel:{riverstones:'River snails',driftwood:'Little shrimps',shell:'River snails',cobbles:'Caddis larvae'},
 'Shore crab':{mussels:'Mussels',wrack:'Winkles',barnacles:'Barnacles',sealettuce:'Sea lettuce'},
 'Beadlet anemone':{mussels:'Tiny shrimps',barnacles:'Tiny shrimps',wrack:'Sandhoppers',sealettuce:'Sandhoppers'},
 Shanny:{barnacles:'Barnacles',mussels:'Mussels',wrack:'Winkles',sealettuce:'Sea lettuce'},
 Starfish:{mussels:'Mussels',barnacles:'Barnacles',wrack:'Winkles',coralweed:'Tiny snails'},
 Lumpsucker:{kelp:'Tiny shrimps',mussels:'Tiny shrimps',wrack:'Sandhoppers',dulse:'Sandhoppers'},
 Seahorse:{wrack:'Tiny shrimps',dulse:'Tiny shrimps',sealettuce:'Tiny shrimps',kelp:'Tiny shrimps'},
 'Stag beetle':{rotlog:'Tree sap',log:'Tree sap',stump:'Tree sap',windfall:'Fruit juice'},
 'Hazel dormouse':{hazel:'Hazelnuts',honeysuckle:'Nectar',berry:'Berries',flower:'Pollen',seeds:'Seeds'},
 'Slow worm':{compostheap:'Grubs',leaves:'Little snails',rotlog:'Grubs',grass:'Spiders'},
 'Leopard slug':{shelffungi:'Fungi',shroom:'Fungi',rotlog:'Fungi',leaves:'Old leaves'},
 'Dart frog':{bromeliad:'Tiny flies',leaves:'Springtails',moss:'Mites',windfall:'Fruit flies'},
 'Leaf insect':{guava:'Guava leaves',berry:'Bramble leaves'},
 Chameleon:{liana:'Crickets',windfall:'Fruit flies',orchid:'Flies',flower:'Flies'},
 'Giant millipede':{leaves:'Old leaves',rotlog:'Soft wood',windfall:'Old fruit',log:'Soft wood'},
 'Bearded dragon':{marigold:'Petals',saltbush:'Tiny crickets',rock:'Beetles',cactus:'Ants'},
 Jerboa:{saltbush:'Juicy shoots',marigold:'Flower seeds',seeds:'Seeds',grass:'Grass seeds'},
 'Desert beetle':{sandledge:'Dry crumbs',rock:'Dry crumbs',saltbush:'Old leaves',marigold:'Old petals',aloe:'Old leaves'},
 Tortoise:{marigold:'Petals',saltbush:'Leaves',clover:'Clover',grass:'Grass'}
};
const leafy=a=>crops.includes(a.o);
function source(t,a){return diets[t.pet?.kind]?.[a.o]||''}
// A scorpion, a jerboa and a desert beetle get their water from what they eat, so their homes can stay completely dry.
// Desert plants never need water either.
const dryLife=k=>['Scorpion','Jerboa','Desert beetle'].includes(k),dryPlants=['aloe','saltbush','marigold'],juicy=t=>t.cells.findIndex(a=>source(t,a));
function waterSource(t,i){
 let a=t.cells[i];return a.w>0&&(a.o==='dish'||a.o==='pond')&&!hasJob(t,'Algae',i)
}
function irrigated(t,i,n){
 if(t.water)return true;
 let a=t.cells[i];return dryPlants.includes(a.o)||a.w===1||a.soaked>n||neighbors(i,t).some(j=>waterSource(t,t.cells[j].ref??j)&&cell(t,j).o==='pond')
}
function forageOK(t,a,i){
 return !!source(t,a)&&a.yieldPct>=100&&!hasJob(t,'Mould',i)&&(a.o!=='pond'||waterSource(t,i))&&(a.vigour??100)>=35
}
const influences={
 Woodlouse:'Leaf litter softens faster here.',
 Snail:'Damp moss grows faster with a snail.',
 Cricket:'Grass by twigs regrows faster.',
 Ladybird:'Blooms shelter more aphids.',
 Frog:'Flowers bring extra pond flies.',
 'Sand lizard':'Warm rocks attract more insects.',
 Butterfly:'Flowers refill with nectar faster.',
 Hedgehog:'Logs shelter more beetles.',
 Newt:'Clean ponds fill with water fleas faster.',
 Firefly:'Reeds gather dew faster.',
 'Field mouse':'Seed piles last longer here.',
 Toad:'Old logs draw more slugs.',
 Spider:'Webs on the branch catch more gnats.',
 Gecko:'Warm branches draw more moths.',
 'Hermit crab':'Scraps wash up around shells faster.',
 Scorpion:'Hot rocks shelter more beetles.',
 Axolotl:'Water snails breed faster in a pond with an axolotl.',
 Earthworm:'Old leaves rot down faster here.',
 'Moss sprite':'Moss grows faster near a sprite.',
 'Ember drake':'Hot stones hold their embers longer.',
 Stickleback:'Water fleas gather faster in the pondweed.',
 Minnow:'Crowfoot shelters more mayfly larvae.',
 Bullhead:'Shrimps gather faster under the den stones.',
 Perch:'Shrimps gather faster around the sunken wood.',
 'Crucian carp':'Soft weed grows faster on the water.',
 'Arctic char':'Mayfly larvae gather faster between the cobbles.',
 Eel:'River snails gather faster under the den stones.',
 'Shore crab':'Mussels grow back faster near a tidy crab.',
 'Beadlet anemone':'Tiny shrimps gather faster around the mussels.',
 Shanny:'Barnacles grow back faster where a shanny lives.',
 Starfish:'Mussels grow back faster where a starfish lives.',
 Lumpsucker:'Tiny shrimps gather faster among the kelp.',
 Seahorse:'Tiny shrimps gather faster among the wrack.',
 'Stag beetle':'Old wood gives more sap here.',
 'Hazel dormouse':'The hazel grows more nuts here.',
 'Slow worm':'The heap has more grubs here.',
 'Leopard slug':'Fungi grow back faster here.',
 'Dart frog':'The bromeliads grow faster here.',
 'Leaf insect':'The guavas grow new leaves faster.',
 Chameleon:'More little flies visit the lianas.',
 'Giant millipede':'Old leaves turn to earth faster here.',
 'Bearded dragon':'Warm rocks attract more beetles.',
 Jerboa:'Saltbushes grow better in loose sand.',
 'Desert beetle':'More crumbs blow in under the ledge.',
 Tortoise:'The marigolds open new flowers faster.'
};
function bedRate(t,c,a,i,end,at=end){
 if(hasJob(t,'Mould',i)||a.o==='pond'&&!waterSource(t,i))return 0;
 let damp=irrigated(t,i,end),rooted=leafy(a)&&a.o!=='leaves';
 if(rooted&&a.w>1)return 0;
 let base=rooted?(damp?27:5):a.o==='leaves'?(damp?24:12):18;
 let bonus=(rooted&&damp&&reputation()>=6?1.25:1)*(a.fed>end?1.6:1)*(a.o==='moss'&&c.moist>=3?1.35:1)*(c.light>=4&&damp?1.18:1);
 if(t.pet?.kind==='Woodlouse'&&a.o==='leaves')bonus*=1.25;
 if(t.pet?.kind==='Snail'&&a.o==='moss'&&damp)bonus*=1.2;
 if(t.pet?.kind==='Cricket'&&a.o==='grass'&&neighbors(i,t).some(j=>t.cells[j].o==='twigs'))bonus*=1.3;
 if(t.pet?.kind==='Ladybird'&&['flower','lily'].includes(a.o))bonus*=1.35;
 if(t.pet?.kind==='Frog'&&a.o==='pond'&&c.flower)bonus*=1.4;
 if(t.pet?.kind==='Sand lizard'&&a.o==='rock'&&c.deg>=28)bonus*=1.45;
 if(t.pet?.kind==='Butterfly'&&['flower','lily'].includes(a.o))bonus*=1.35;
 if(t.pet?.kind==='Hedgehog'&&a.o==='log')bonus*=1.35;
 if(['Newt','Axolotl'].includes(t.pet?.kind)&&a.o==='pond')bonus*=1.35;
 if(t.pet?.kind==='Firefly'&&a.o==='reeds')bonus*=1.35;
 if(t.pet?.kind==='Field mouse'&&a.o==='seeds'||t.pet?.kind==='Toad'&&a.o==='log'||['Spider','Gecko'].includes(t.pet?.kind)&&a.o==='branch'||t.pet?.kind==='Hermit crab'&&a.o==='shell'||t.pet?.kind==='Scorpion'&&a.o==='rock'||t.pet?.kind==='Earthworm'&&a.o==='leaves'||t.pet?.kind==='Dart frog'&&a.o==='bromeliad'||t.pet?.kind==='Leaf insect'&&a.o==='guava'||t.pet?.kind==='Chameleon'&&a.o==='liana'||t.pet?.kind==='Giant millipede'&&['leaves','rotlog'].includes(a.o)||t.pet?.kind==='Bearded dragon'&&a.o==='rock'||t.pet?.kind==='Jerboa'&&a.o==='saltbush'||t.pet?.kind==='Desert beetle'&&a.o==='sandledge'||t.pet?.kind==='Tortoise'&&a.o==='marigold'||t.pet?.kind==='Moss sprite'&&a.o==='moss'||t.pet?.kind==='Ember drake'&&['rock','slab'].includes(a.o)||t.pet?.kind==='Stickleback'&&a.o==='pondweed'||t.pet?.kind==='Minnow'&&a.o==='crowfoot'||t.pet?.kind==='Bullhead'&&a.o==='riverstones'||['Shore crab','Beadlet anemone','Starfish'].includes(t.pet?.kind)&&a.o==='mussels'||t.pet?.kind==='Lumpsucker'&&a.o==='kelp'||t.pet?.kind==='Seahorse'&&a.o==='wrack'||t.pet?.kind==='Stag beetle'&&a.o==='rotlog'||t.pet?.kind==='Hazel dormouse'&&a.o==='hazel'||t.pet?.kind==='Slow worm'&&a.o==='compostheap'||t.pet?.kind==='Leopard slug'&&a.o==='shelffungi'||t.pet?.kind==='Shanny'&&a.o==='barnacles')bonus*=1.35;
 return base*bonus*(1+gardenStage(t)*.05)*(a.boostUntil>at?1.3:1)*(rooted&&richSoil(t,i)?1.15:1)*(t.soiling>=50?.45:1)*((a.vigour??100)<35?0:1)
}
function ecosystem(t,c,end,h){
 let dirt=t.chores.filter(j=>['Scoop','Algae','Mould','Weed'].includes(j.name)).length,old=t.soiling||0;
 t.soiling=clamp(old+h*(t.water?cloudRate(t,dirt):dirt?min(10,dirt*2.8)*(1-easing(t)):-8),0,100);
 if(t.pet&&old<50&&t.soiling>=50)historyEvent(t,end,'brush',t.water?'Cloudy water slowed growth.':'Stale air slowed growth.','dirt',HR);
 if(t.pet&&old<50&&t.soiling>=50)thought(t.pet,end,t.water?'The water is cloudy. Could you change some?':'The air feels stale. Please clean up.','brush');
 if(t.pet&&old>=50&&t.soiling<50)thought(t.pet,end,t.water?'I can see right across again!':'It feels fresher in here.','leaf');
 for(let [i,a] of t.cells.entries()){
 if(!a.o||!leafy(a)&&!source(t,a))continue;
 initialiseBed(a);
 if(leafy(a)){
 let happy=irrigated(t,i,end),loss=hasJob(t,'Mould',i)?8:t.soiling>=50?4:0;
 let rate=a.w>1?-5:happy?5:a.o==='leaves'?0:-1.8;
 a.vigour=clamp(a.vigour+h*(rate-loss),12,100);
 if(a.vigour<35)a.yieldPct=min(90,a.yieldPct)
 }
 if(a.o==='pond'&&!waterSource(t,i)){a.yieldPct=0;continue}
 let before=a.yieldPct;
 a.yieldPct=min(100,before+h*bedRate(t,c,a,i,end,end-h*HR));
 if(before<100&&a.yieldPct===100){countEvent(t,'ripe');if(t.water)pondGrown(a.o,end)}
 }
}
function freeRange(t,p,end,wake){
 if(!wake)return;
 if(p.food<=42){
 let i=foodTile(t,p);
 if(i>=0){
 let a=t.cells[i];a.yieldPct=0;
 if(a.o==='grass'&&['Cricket','Snail'].includes(p.kind)&&!hasJob(t,'Trim',i))a.growth=max(0,(a.growth||0)-4);
 p.food=min(100,p.food+54);p.lastMeal=end;p.grazed=(p.grazed||0)+1;
 p.snackAt=end;p.snackTile=i;
 placeMemory(t,p,i,end,'finding food');
 historyEvent(t,end,'food',p.name+' found food at '+tileName(t,i)+'.','meal',12*HR);
 if(a.o===preferences(p).food){
 p.fun=min(100,p.fun+4);thought(p,end,'My favourite! I looked here first.','heart',6*HR)
 }
 memory(t,4,end,'I found '+source(t,a).toLowerCase()+' at '+tileName(t,i)+' and helped myself to a meal.',i);
 thought(p,end,'I found '+source(t,a).toLowerCase()+' at '+tileName(t,i)+'.','food');
 countEvent(t,'ate')
 }}
 if(p.drink<=50){
 let i=t.cells.findIndex((a,i)=>waterSource(t,i)),dry=i<0&&dryLife(p.kind);if(dry)i=juicy(t);
 if(i>=0){
 p.drink=100;p.sipAt=end;p.sipTile=i;if(!dry)drinkSome(t,i,end);
 thought(p,end,dry?'A juicy beetle at '+tileName(t,i)+' was as good as a drink.':'I had a drink at '+tileName(t,i)+'.','drop');countEvent(t,'drank')
 }}
}
function countEvent(t,id){let d=t.totals??={};d[id]=(d[id]||0)+1}
function dining(t,p){
 let n=now(),drink=(p.sipAt||0)>(p.snackAt||0),dt=n-(drink?p.sipAt:p.snackAt);
 if(dt>=0&&dt<5200){
 let i=drink?p.sipTile:p.snackTile;if(isTile(i))return {i,drink,dt}
 }
}
function gardenArt(t){
 effectArt(t);
 for(let [i,a] of tilesOf(t)){
 let [x,y]=tilePoint(i);
 if(leafy(a)&&a.vigour<35){
 alpha(.55,()=>oval(x,y-4,8,6,'e'));leaf(x,y-1,1,6,'d','g');
 if(!watching)spr('drop',x,y-12+sin(T*3))
 }
 if(forageOK(t,a,i)){
 let u=x+(a.o==='pond'?12:4),v=y+(a.o==='pond'?4:-9)+sin(T*2+i);
 if(['Frog','Ladybird','Sand lizard','Toad','Spider','Gecko','Scorpion',...fishKinds].includes(t.pet.kind))spr('bug',u+cos(T+i)*3,v);
 else {oval(u,v,3,3,'j');oval(u,v-1,2,2,'y');dot(u,v-2,'w')}
 if(!watching){rect(u+4,v-5,1,5,'w');rect(u+2,v-3,5,1,'w')}
 }
 }
 if(t.soiling>=25){
 alpha(t.soiling*.0012,()=>{let q=area(t);rect(q.l,q.top,q.w,q.h,'#887625')});
 for(let j of t.chores.filter(a=>['Scoop','Mould','Algae','Weed'].includes(a.name))){
 let [x,y]=tilePoint(j.i);
 for(let k=0;k<floor(t.soiling/15);k++){
 let u=x+sin(T*2+k*7)*7,v=y-7+cos(T*4+k*5)*5;rect(u,v,2,2,'k');dot(u-1,v,'D')
 }}
 }
}
