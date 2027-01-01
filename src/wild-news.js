// News from the wild: the reserve's warden sends pictures of critters that have gone home. Each old friend has three to come:
// a place to live, a season outdoors, and a family.
// Saved in state.post {next, got, keeps, own}: keeps is who sent each keepsake, and own how many are not in a tank.
// Each friend has a count, as f.news [how many, when]. All of it is optional.
// Nothing here pays coins, runs out or needs a visit: three pictures wait at most, and the rest come later.
const NEWSFIRST=10*60000,NEWSGAP=20,NEWSMORE=24,NEWSWAIT=3,NEWSMAX=240,newsSteps=[1,4,6],
lifeOf=f=>wildLife[idOf(f)]||wildLife[baseOf(f.kind)],newsSeasons=['Spring is here','A long summer','Autumn leaves','Winter in the wild'],
newsTitle=q=>q.c===0?'A place to live':q.c===2?'A family':q.s===2&&isSea(q.f.kind)?'Autumn waves':newsSeasons[q.s],
// Where it lives, what stands beside it, its home, how it spends the winter (true: asleep), and its family. NAME is the friend.
// Each line has to be true of every kind of its species. A kind that lives quite differently has a line of its own. Sources are in docs/HISTORY.md, Phase 102.
wildLife={
 Woodlouse:['wood','log','NAME has moved in under the loose bark of an old log.','NAME is deep in the dead leaves, out of the frost.',false,'A mother woodlouse carries her babies in a pouch. Now they are out walking.'],
 Snail:['wall','pot','NAME rests in a gap in an old wall, where it is cool and damp.','NAME has sealed up its shell, and will sleep until spring.',true,'The eggs in the soil have hatched. Each baby already has a tiny shell.'],
 Cricket:['heath','burrow','NAME has dug a burrow in a warm, grassy bank.','It is cold up here. NAME is snug at the end of its burrow.',true,'Young crickets are hopping about in the short grass.'],
 Ladybird:['meadow','nettle','NAME lives in a patch of nettles with plenty of greenfly.','NAME is asleep among the dead leaves until the warm days come.',true,'The nettles are full of young ladybirds, and not so full of greenfly.'],
 Frog:['pond','frond','NAME has found a damp, shady spot close to a pond.','NAME is sleeping through the frost, somewhere damp and safe.',true,'The tadpoles have grown legs. Tiny frogs are leaving the pond!'],
 'Sand lizard':['heath','rock','NAME has a hole to sleep in, and a warm stone beside it.','NAME is out of the cold, and waiting for the sun to come back.',true,'Tiny lizards are out in the sunshine for the very first time.'],
 Butterfly:['meadow','flower','NAME has found a sunny bank, full of flowers.','There are no flowers now. NAME is tucked away until spring.',true,'The caterpillars have grown up. There are new wings in the meadow.'],
 Hedgehog:['wood','leaves','NAME has built a nest of leaves under a hedge.','NAME is fast asleep in a thick nest of leaves.',true,'Little hedgehogs are following their mother out of the nest.'],
 Newt:['pond','reeds','NAME lives by a pond with lots of weed to hide in.','NAME has left the pond, and is asleep under a log.',true,'Each egg was folded up in a leaf. Now there are young newts about.'],
 Firefly:['meadow','grass','NAME has chosen some long grass on a quiet bank.','NAME is resting in the soil until the spring.',true,'Young glow-worms are out hunting for snails.'],
 'Field mouse':['wood','hazel','NAME has a burrow under the roots of a hazel tree.','NAME is wide awake. The burrow is full of nuts, and other mice share it.',false,'The babies have opened their eyes, and are having a look outside.'],
 Toad:['wood','log','NAME has settled in under an old log.','NAME is asleep, deep in a hole, until the nights turn mild.',true,'Long strings of eggs have hatched. Tiny toads are leaving the pond!'],
 Spider:['heath','heather','NAME has made a safe place to hide, and lined it with silk.','Silk keeps the cold out. NAME is staying in.',false,'Little spiders have left their silk nest, and are off to see the world.'],
 Gecko:['wall','rock','NAME lives in a crack in a warm stone wall.','It is cool today. NAME comes out when the sun is on the wall.',false,'Two eggs in the wall have hatched. The babies can climb already.'],
 'Hermit crab':['shore','shell','NAME has found a bigger shell, and it fits very well.','The waves are big today. NAME has tucked itself in.',false,'Tiny hermit crabs have come in with the tide to look for tiny shells.'],
 Scorpion:['wall','rock','NAME has found a narrow crack in an old wall.','NAME is keeping still, deep in the wall, and hardly needs to eat.',true,'The little ones had a ride on their mother\'s back. Now they can walk.'],
 Axolotl:['lake','hornwort','NAME lives in a calm canal, among the water plants.','The water is cooler now. NAME does not mind at all.',false,'The eggs on the water plants have hatched!'],
 'Moss sprite':['wood','moss','NAME has picked the softest moss in the whole wood.','NAME is sweeping the snow off the moss.',false,'There are more little lights in the moss this evening.'],
 'Ember drake':['cave','rock','NAME has found a cave with a warm floor.','The snow has melted all around the cave. Nobody is surprised.',false,'The eggs were hot to touch. Now there are small puffs of smoke.'],
 Earthworm:['meadow','leaves','NAME has dug a deep burrow, and pulls leaves into it at night.','The ground is hard on top. NAME has gone down deep.',true,'Small worms have left their cocoons, and are busy in the soil.'],
 Stickleback:['river','pondweed','NAME has a place of its own among the water weed.','The water is cold. NAME is taking life slowly.',false,'The father made a nest and guarded it. Now it is full of tiny fish.'],
 Minnow:['river','riverstones','NAME has joined a big shoal over clean stones.','The whole shoal is keeping to the quiet water.',false,'A cloud of tiny fish is keeping to the edge, where it is warm.'],
 Bullhead:['river','riverstones','NAME has found a flat stone with just enough room beneath.','It is cold, and the river is fast. NAME stays under its stone.',false,'The father looked after the eggs under a stone. They have hatched!'],
 Perch:['lake','hornwort','NAME has found clean water, with plenty to eat among the plants.','The lake is cold and still. NAME has gone down deep.',false,'The eggs have hatched. The shallows are full of tiny young fish!'],
 Asprete:['river','riverstones','NAME has a stone to hide under, in a fast, clear river.','It is cold, and the river is high. NAME stays under its stone.',false,'The eggs have hatched. There are tiny fish between the stones!'],
 'Crucian carp':['lake','hornwort','NAME lives in a calm lake with plenty of weed.','It is cold up here. NAME is resting near the bottom until spring.',true,'The eggs stuck to the water plants. Now the weed is full of tiny fish.'],
 'Arctic char':['lake','cobbles','NAME swims in a deep, cold lake between the hills.','Ice on the lake! NAME has never been happier.',false,'The eggs lay safe between the stones. Now there are young ones.'],
 'Brook trout':['river','cobbles','NAME has found a cold, clear stream under the trees.','The stream is icy cold today. NAME has never been happier.',false,'The eggs lay safe between the stones. Now there are young trout.'],
 'Bull trout':['river','cobbles','NAME has found a cold, clear river, fed by melting snow.','The river is icy cold today. NAME has never been happier.',false,'The eggs lay safe between the stones. Now there are young trout.'],
 Eel:['river','cobbles','NAME has a hole in the river bank, and looks out of it at night.','NAME is resting in the mud until the water warms up.',true,'Eels are born far out in the ocean. These young ones swam all the way!'],
 'Shore crab':['sea','rock','NAME has a good rock, with seaweed for a front door.','Big waves today. NAME has gone to calmer water.',false,'The young drifted in the sea at first. Now they are proper little crabs.'],
 'Beadlet anemone':['sea','rock','NAME has found a rock in the shade, and is holding on.','NAME is holding on tight while the waves crash by.',false,'The babies grew inside their parent. Now each has a spot on the rock.'],
 Shanny:['sea','seashelf','NAME has a crack in the rocks that fits it exactly.','NAME has squeezed into a crack while the waves crash by.',false,'The father guarded the eggs for weeks. The pool is full of little fish!'],
 'Snakelocks anemone':['sea','rock','NAME has found a pool that gets the sun all day.','NAME is holding on tight while the waves crash by.',false,'One anemone has split in two. Now there are neighbours in the pool.'],
 'Dahlia anemone':['sea','rock','NAME has a place between two rocks, and has dressed in gravel.','NAME is holding on tight while the waves crash by.',false,'The young drifted in from the sea, and have picked a rock each.'],
 'Starlet anemone':['sea','shell','NAME has settled into the soft mud of a quiet lagoon.','NAME has pulled itself down into the mud, where it is calm.',false,'One anemone has turned into two, and two into four.'],
 'Butterfly blenny':['sea','shell','NAME has found a big empty shell, and lives underneath it.','NAME is down where the water is deep and calm.',false,'The father guarded the eggs under a shell. They have all hatched!'],
 'Cushion star':['sea','rock','NAME has a good wide stone to live under.','NAME is under its stone while the waves crash by.',false,'The eggs under the stone have hatched. What tiny stars!'],
 'Spiny lumpsucker':['sea','kelp','NAME has found a smooth rock to stick to.','The water is icy cold now. NAME has never been happier.',false,'The eggs have hatched. What a lot of tiny round fish!'],
 Starfish:['sea','mussels','NAME has found a rock covered in mussels.','NAME is holding on with hundreds of tiny feet.',false,'The young drifted about for weeks. Now they have arms, and a rock.'],
 Lumpsucker:['sea','kelp','NAME has found a smooth rock to stick to.','NAME is holding on to its rock until calmer days come.',false,'The father guarded the eggs and fanned them. What a lot of fry!'],
 Seahorse:['sea','kelp','NAME has its tail around a strong piece of weed.','NAME is holding on to the weed until calmer days come.',false,'The father carried the eggs in his pouch. Now the babies are out!'],
 'Stag beetle':['wood','rotlog','NAME has found an old oak with plenty of dead wood.','Snow up here. NAME is down in the soil beside the log.',true,'There are young ones in the rotting wood. They will be grubs for years.'],
 'Hazel dormouse':['wood','honeysuckle','NAME has made a round nest from strips of honeysuckle bark.','NAME is fast asleep in a nest on the ground, and will be for months.',true,'There was something small and golden in the nest. Several, in fact!'],
 'Slow worm':['meadow','compostheap','NAME has moved into a warm compost heap.','NAME is asleep in the compost heap until the spring.',true,'Slow worms are born, not hatched. These are as thin as string.'],
 'Leopard slug':['wood','shelffungi','NAME has found a damp log, covered in fungi.','NAME is staying under the log, where the frost cannot reach.',true,'The eggs looked like little glass beads. Now the babies are out.'],
 'Dart frog':['glass','bromeliad','NAME lives in the Warm house at the reserve, with a pool in every leaf.','It is frosty outside. In the Warm house it is raining, just as NAME likes.',false,'The father carried each tadpole to a pool. Now there are tiny blue frogs!'],
 'Leaf insect':['glass','guava','NAME has a guava tree of its own in the Warm house at the reserve.','It is frosty outside. In the Warm house NAME still has green leaves to eat.',false,'The eggs looked like seeds. Now tiny red leaf insects are climbing about.'],
 Chameleon:['glass','liana','NAME has the longest liana in the Warm house at the reserve.','It is frosty outside. NAME is warm, and drinking drops from a leaf.',false,'The eggs in the warm soil have hatched. Each one is as small as a paper clip.'],
 'Giant millipede':['glass','rotlog','NAME lives in the deep leaves of the Warm house at the reserve.','It is frosty outside. NAME is digging in the warm leaves.',false,'The babies are white, with just a few legs. They grow more as they get bigger.'],
 'Bearded dragon':['dune','rock','NAME has the best rock in the Desert house at the reserve.','It is frosty outside. NAME is on a warm rock in the Desert house.',false,'The eggs in the warm sand have hatched. The babies are already waving.'],
 Jerboa:['dune','saltbush','NAME hops all over the Desert house once the lights go down.','It is frosty outside. NAME is deep in a warm burrow.',false,'The babies can hop now. They are mostly feet.'],
 'Desert beetle':['dune','sandledge','NAME plays dead in the Desert house whenever somebody sneezes.','It is frosty outside. NAME has a dry ledge in the Desert house.',false,'It took months, but there are new blue beetles. They are very rare babies.'],
 Tortoise:['dune','marigold','NAME has a whole bed of marigolds in the Desert house.','It is frosty outside. NAME is walking about in warm sand.',false,'The eggs have hatched! Each baby would fit on a big coin.']
},
newsWeather={
 land:['The first flowers are open, and NAME looks full of energy.','The days are long and warm. NAME has found a favourite spot.','The leaves are turning. NAME is eating well before the winter.'],
 water:['The water is warming up, and NAME is busy all day.','The weed has grown tall. NAME has plenty of places to hide.','Leaves are floating by. NAME has watched them all go past.'],
 sea:['The water is clear and bright, and NAME is out exploring.','The sea is calm and warm. NAME looks very settled.','The first big waves of autumn are here. NAME knows where to hide.']
},
newsBelow=['Woodlouse','Field mouse','Spider'],newsBare=['flower','nettle','grass','honeysuckle','hazel','reeds','frond','heather'],
// Keepsakes that come with a family picture. They do nothing in a tank but look nice, each is found once, and no shop has them.
keepsakeList={
 antler:['Antler','land','A deer drops its antlers each year, and grows new ones.'],oakapple:['Oak apple','land','Not an apple. A tiny wasp made the oak tree grow it.'],
 eggcap:['Eggshell','land','Blue, and empty. Whoever was inside has flown.'],hagstone:['Hag stone','any','The sea made the hole. People used to hang them up for luck.'],
 mermaid:['Mermaid purse','sea','Really an empty egg case. A small shark or a ray grew inside.'],limpet:['Limpet','sea','A limpet goes back to the same spot on its rock.'],
 heartpebble:['Heart stone','fresh','A river pebble, with a white heart in it.'],beaverstick:['Beaver stick','fresh','Look closely for the tooth marks.']
};
art('antler','..k.......k.. .khk...k.khk. .khk..khkkgk. .kgk..khkkgk. .kghk.kgkgek. ..kggkkggek.. ...kggggek... ....kgeek.... ....kgek..... ...kdeedk.... ...kkkkkk....');
art('oakapple','......kk... .....kmlk.. ..kkkkljk.. .kfffekk... kfgffeedk.. kggfkeedk.. kffffeedk.. kffeeeddk.. .kfeeddk... ..kkkkk....');
art('eggcap','..k....k... .kqk.k.kqk. kqqqkqkqqsk kqxqqqqqssk kqxqqqbqssk kqqqbqqsssk .kqqqqsssk. ..kkssskk.. ....kkk....');
art('hagstone','...kkkkk... .kkDDCCBkk. kDDCCCCCBBk kDCCkkkCCBk kCCkbbbkBBk kCCkbbbkBAk kCCCkkkBBAk .kCCCBBBAk. ..kkBBAkk.. ....kkk....');
art('mermaid','k.........k kk.......kk .kk.kkk.kk. .kckcdckck. ..kcdddck.. ..kcdedck.. ..kcdedck.. ..kcdddck.. .kckccckck. .kk.kkk.kk. kk.......kk k.........k');
art('limpet','.....k..... ....kwk.... ...kwDCk... ..kwDkCBk.. ..kDDCkBk.. .kwDkCCkBk. kwDDkCCkBAk kDDkCCCBkAk .kkkkkkkkk.');
art('heartpebble','...kkkkkk... .kkBBBBBBkk. kBBwwBwwBBAk kBwwwwwwwBAk kBBwwwwwBBAk kBBBwwwBBAAk kBBBBwBBBAAk .kABBBBAAAk. ..kkkkkkkk..');
art('beaverstick','.............kk ...........kkhk .........kkhwk. .......kkghgk.. .....kkghhgk... ...kkghwhgk.... .kkghghgkk..... kwhghgkk....... khgkkk......... .kk............');
art('wildPic','kkkkkkkkkkkk kwwwwwwwwwwk kwqqqqqqqqwk kwqqqgqqqqwk kwqqqqqqqqwk kwmqqqqmmqwk kwmmlmmmmmwk kwlllllllmwk kwwwwwwwwwwk kwwwwwwwwwwk kkkkkkkkkkkk');
{
 let ks=keys(keepsakeList),wet=ks.filter(k=>keepsakeList[k][1]!=='land');for(let k of ks){let [name,,about]=keepsakeList[k];furnishings[k]=[name,0,{},about];stock[k]=[name,0,1,about]}
 materials.push(...ks);aquatic.push(...wet);gathered.push(...ks);giftOnly.push(...ks);aisles.Decor.push(...ks)
}
// ---- What comes, and when.
const newsPost=(n=now())=>state.post??={next:floor(n)+NEWSFIRST,got:[]},newsWaiting=()=>(state.post?.got||[]).filter(q=>q.new),newsOf=f=>(state.post?.got||[]).filter(q=>q.k===f.at&&q.f.name===f.name&&q.f.kind===f.kind),
newsMine=(f,n)=>(f.news?.[0]||0)<3&&n-(f.news?.[1]??f.at)>=newsSteps[f.news?.[0]||0]*DAY;
function newsPick(n,rnd=Math.random){
 let last=state.post.got[0],all=(state.friends||[]).filter(f=>newsMine(f,n)),rest=all.filter(f=>!last||last.k!==f.at||last.f.name!==f.name);if(rest.length)all=rest;if(!all.length)return null;
 // Stories already begun carry on more often than not. Otherwise the newest friend is as likely as all the others together.
 let begun=all.filter(f=>f.news),fresh=all.filter(f=>!f.news),list=begun.length&&(!fresh.length||rnd()<.6)?begun:fresh;
 return list===fresh&&rnd()<.5?fresh[0]:list[floor(rnd()*list.length)]
}
function newsSend(f,n,rnd=Math.random){
 let c=f.news?.[0]||0,{days,gift,news,tid,...who}=f,q={c,s:seasonOf(n),at:floor(n),k:f.at,new:true,f:{...who}};
 if(c===2){let side=isSea(f.kind)?'sea':isFish(f.kind)||f.kind==='Axolotl'?'fresh':'land',mine=keys(keepsakeList).filter(k=>['any',side].includes(keepsakeList[k][1])&&!state.post.keeps?.[k]&&!state.post.got.some(a=>a.keep===k));if(mine.length)q.keep=mine[floor(rnd()*mine.length)]}
 f.news=[c+1,floor(n)];state.post.got.unshift(q);state.post.got.length=min(state.post.got.length,NEWSMAX);return q
}
// Called as time moves on, home or away.
function newsTick(n,rnd=Math.random){
 if(practice||!state.friends?.length)return;
 let p=newsPost(n),gap=()=>round((NEWSGAP+rnd()*NEWSMORE)*HR);
 if(p.next>n+3*DAY)p.next=floor(n)+gap();
 for(let i=0;i<NEWSWAIT&&n>=p.next;i++){
  if(newsWaiting().length>=NEWSWAIT){p.next=floor(n)+gap();return}
  let f=newsPick(p.next,rnd);if(!f){p.next=min(floor(n)+HR,p.next+3*HR);continue}
  newsSend(f,p.next,rnd);p.next+=gap()
 }
}
function newsWords(q){
 let k=q.f.kind,w=lifeOf(q.f),s=q.c===0?w[2]:q.c===2?w[5]:q.s===3?w[3]:newsWeather[isSea(k)?'sea':isFish(k)||k==='Axolotl'?'water':'land'][q.s];
 return s.replace('NAME',q.f.name)
}
// ---- The pictures. Everything is drawn from what is saved, so a picture looks the same each time.
function bareTree(x,y,h,snow){
 rect(x-1,y-h,3,h,'b');for(let i=0;i<4;i++){let v=y-round(h*(.42+i*.16)),d=i%2?1:-1,l=round(h*(.34-i*.05));line(x,v,x+d*l,v-l,'b');line(x+d*round(l/2),v-round(l/2),x+d*round(l/2)+d*3,v-round(l/2)-5,'b');if(snow){rect(x+d*l-1,v-l-1,3,1,'w');rect(x+d*round(l/2)-1,v-round(l/2)-1,2,1,'w')}}
}
const warmLeaf=(...a)=>leaf(...a);
function newsLand(place,s,dark,x,y,w,h,r){
 let big=w>100,g=y+h-round(h*.36),warm=['wall','shore','cave','glass','dune'].includes(place),snow=s===3&&!warm,t=calmOn()?0:T,u=big?1:.55,sky=dark?['#1c1f4d','#2b3a70']:[['#9fdbe8','#c9eee4'],['#86ccec','#bfe8f0'],['#f0c98c','#f9e6bd'],['#b9cfe2','#dde9f2']][s];
 rect(x,y,w,h,sky[0]);rect(x,y+round(h*.3),w,h,sky[1]);
 if(dark){for(let i=0;i<22;i++)alpha(.5+.4*sin(t*2+i),()=>dot(x+3+i*37%(w-6),y+3+i*23%round(h*.45),i%3?'x':'w'));oval(x+w-round(20*u)-3,y+round(15*u),round(8*u),round(8*u),'w');oval(x+w-round(16*u)-3,y+round(13*u),round(7*u),round(7*u),sky[0])}
 else{oval(x+w-round(20*u)-3,y+round(16*u),round(8*u),round(8*u),s===3?'w':'h');oval(x+w-round(20*u)-3,y+round(16*u),round(6*u),round(6*u),s===3?'h':'g');if(s<2)for(let [a,b] of [[.24,.16],[.52,.27]])cloud(x+round(w*a)+round(sin(t*.3+a*9)*2),y+round(h*b),u,'w','u')}
 let far=dark?'#26406a':['#8cc79a','#79b58b','#cf9f62','#dfe9f2'][s];for(let i=0;i<5;i++)oval(x+round(w*(i*.25)),g+3,round(w*.17),round(h*(.12+r(5)*.02)),far);
 // What grows, or stands, behind.
 let leaf=dark?['#14323a','#1f4a4c','#2c6058','#3a7464']:[blossom,leafy1,autumn][s],tree=(a,v,z)=>s===3?bareTree(a,v,round(z*2.3),snow):roundTree(a,v,z,s===0&&!dark&&r(3)?leafy1:leaf);
 if(place==='wood')for(let i=0;i<5;i++)tree(x+round(w*(.06+i*.22))+r(6),g+2+r(4),round((9+r(6))*u));
 if(place==='meadow'||place==='pond'){tree(x+round(w*.1),g+2,round(11*u));tree(x+round(w*.92),g+3,round(9*u))}
 if(place==='heath')for(let i=0;i<4;i++)pineTree(x+round(w*(.08+i*.28))+r(8),g+2,round((20+r(10))*u),dark?['#10272e','#183a3e','#22504c']:undefined);
 let earth=place==='shore'||place==='heath'||place==='dune'?dark?['#54507a','#6a6490','#45426a']:['#e8cf8f','#f6e5b4','#cfae6a']:place==='cave'?['#4a3340','#63465a','#35232f']:snow?dark?['#8fa4cf','#b3c4e6','#7388b8']:['#eef4fa','#ffffff','#c9d9e8']:dark?['#2f5a62','#46738c','#264a52']:[['#8fcf5c','#b6e67c','#6aa945'],['#7cc255','#a5dd6c','#5d9e43'],['#b9a851','#d6c571','#8f8240'],['#8f9a6a','#aab585','#6f7a50']][s];
 rect(x,g,w,y+h-g,earth[0]);for(let i=0;i<w;i+=9)oval(x+i+4,g+1,6,round(2+r(2)),earth[0]);for(let i=0;i<w*.8;i++)rect(x+r(w),g+2+r(y+h-g-2),1+r(3),1,r(2)?earth[1]:earth[2]);
 if(place==='wall'){let c=dark?['#3d4468','#525b85','#2c3152']:['#b5a78f','#d4c7ad','#8a7d68'],top=g-round(h*.34);rect(x,top,w,g-top+4,c[2]);for(let j=0,v=top;v<g+2;v+=round(9*u)+1,j++)for(let a=-(j%2)*round(9*u);a<w;a+=round(19*u)+1){let b=max(x,x+a),e=min(x+w,x+a+round(19*u));if(e>b){rect(b,v,e-b,round(9*u),c[0]);rect(b,v,e-b,1,c[1])}}if(!snow&&s<3)for(let i=0;i<6;i++)oval(x+w-round(8*u)-r(round(22*u)),top+r(round(18*u)),round(4*u),round(3*u),dark?'#1f4a4c':i%2?'l':'j')}
 // The Warm house: panes of glass behind, and big leaves on both sides.
 if(place==='glass'){let c=dark?'#46587f':'#dff2ec',b=dark?'#5f7099':'#ffffff';rect(x,y,w,g-y+2,dark?'#232c55':'#bfe3da');for(let i=0;i<=4;i++)rect(x+round((w-1)*i/4),y,1,g-y+2,b);for(let j=1;j<4;j++)rect(x,y+round((g-y)*j/4),w,1,c);for(let i=0;i<6;i++){let a=x+round(w*[.03,.13,.24,.77,.88,.98][i]),z=round((15+i*7%12)*u);rect(a,g-z,1,z+2,dark?'#1f4a4c':'#3f8f55');for(let d of [-1,1])for(let j=0;j<3;j++)warmLeaf(a,g-z+j*round(5*u),d,round(9*u),dark?'#1f4a4c':'j',dark?'#2c6058':'m')}}
 // The Desert house: a painted sky with dunes, behind tall glass.
 if(place==='dune'){let c=dark?'#5f7099':'#ffffff';rect(x,y,w,g-y+2,dark?'#2c2b57':'#ffe2ae');rect(x,g-round(h*.3),w,round(h*.3)+2,dark?'#3b3a68':'#ffd08f');for(let [a,z] of [[.2,.2],[.66,.27],[.98,.18]])oval(x+round(w*a),g+2,round(w*.3),round(h*z),dark?'#4a4674':'#e9a963');for(let i=0;i<=3;i++)rect(x+round((w-1)*i/3),y,1,g-y+2,c);rect(x,y+round((g-y)*.45),w,1,c);for(let [a,z] of [[.07,15],[.94,11]]){let v=x+round(w*a),q=round(z*u),k=dark?'#2c6058':'l';rect(v-1,g-q,3,q+2,k);rect(v-5,g-round(q*.7),5,2,k);rect(v-5,g-round(q*.95),2,round(q*.3),k);rect(v+2,g-round(q*.5),4,2,k);rect(v+4,g-round(q*.75),2,round(q*.3),k)}}
 if(place==='shore'){let v=g-round(h*.1);rect(x,v,w,g-v+2,dark?'#26406a':'#5bb5cf');for(let i=0;i<7;i++)rect(x+(i*29+round(sin(t+i)*3))%(w-8),v+2+i*5%max(3,g-v-2),round(9*u),1,dark?'#7f9fd0':'w');rect(x,g+1,w,2,dark?'#8fa4cf':'#fff6dd')}
 if(place==='cave'){for(let i=0;i<9;i++)oval(x+round(w*i/8),y+round(h*.06),round(15*u),round((9+r(10))*u),'#35232f');for(let i of [0,1])oval(x+i*w,y+round(h*.5),round(20*u),round(h*.5),'#35232f');alpha(.2+.06*sin(t*2),()=>oval(x+round(w/2),g+round(h*.18),round(w*.36),round(h*.16),'o'))}
 if(place==='pond'){let c=x+round(w*.72),v=g+round(h*.12);oval(c,v+1,round(w*.3),round(h*.1),dark?'#1a2f5a':'z');oval(c,v,round(w*.29),round(h*.09),snow?'x':dark?'#2b4a80':'s');for(let i=0;i<3;i++)rect(c-round(w*.16)+i*round(w*.11)+round(sin(t+i)*2),v-2+i*3,round(8*u),1,'x');spr('reeds',c+round(w*.24),v-round(7*u),big?2:1)}
 if(s<2&&!dark&&!warm)for(let i=0;i<(big?9:5);i++)bloom(x+4+r(w-8),g+5+r(y+h-g-8),['w','i','g','I'][r(4)]);
 // The air.
 if(snow)for(let i=0;i<(big?34:16);i++)rect(x+(i*43+round(sin(t*.7+i)*4)+w)%w,y+(i*29+floor(t*(7+i%4)))%h,i%3?1:2,i%3?1:2,'w');
 else if(s===2&&place==='wood')for(let i=0;i<(big?9:5);i++)rect(x+(i*41+round(sin(t+i)*6)+w)%w,y+(i*31+floor(t*6))%h,2,2,['f','o','r'][i%3]);
 return g
}
// s is 2 on a page and on a picture to keep, and 1 in the album.
function newsArt(q,x,y,w,h){clipTo(x,y,w,h,()=>{
 let f=q.f,k=f.kind,[place,prop]=lifeOf(f),big=w>100,z=big?2:1,r=rng(q.at%9973+q.c*31+7),wet=['river','lake','sea'].includes(place),dark=!!profileOf(k).nocturnal&&q.c!==2||!!f.moonlit,t=calmOn()?0:T,left=!!r(2);
 if(wet){riverScene(x,y,w,h,dark,isFish(k)?k:undefined);if(q.c===1&&q.s===3&&place==='lake'){rect(x,y,w,round(h*.1),'#dcecf5');for(let i=0;i<6;i++)rect(x+r(w-10),y+2+r(max(2,round(h*.07))),8,1,'w')}}else newsLand(place,q.s,dark,x,y,w,h,r);
 let foot=y+h-(wet?big?8:5:big?11:6),cast={...f,born:0},[sw,sh]=spriteSize(f),fly=k==='Butterfly',
 stand=(p,px,v,s,flip,nap=false)=>{let lift=nap?wet&&floats(p)?4*z:0:wet&&floats(p)?round(h*(s<z?.2:.3))+round(sin(t*1.6+px)*2):fly&&!nap?round(h*.16)+round(sin(t*3+px)*3):!nap&&!wet&&(s<z||q.c!==1)?round(abs(sin(t*2.2+px))*2):0;if(!wet)oval(px,v,round(sw*s*.42),z,'#12232e50');petSprite(p,px,v-round(sh*s/2)-lift,s,flip,{},nap)};
 // Nothing is in flower in the winter.
 let thing=q.s===3&&!wet&&newsBare.includes(prop)?'twigs':prop,item=(px,s=z)=>{let rows=sprites[thing];spr(thing,px,foot-(big?5:3)-round(rows.length*s/2)+2,s,left)};
 if(q.c===2){
  // Each parent keeps its own looks. The young ones take after either of them.
  let mate={...cast,coat:f.coat?0:1,seed:(f.seed||0)+1+r(90),moonlit:false},small=i=>({...(i%2?mate:cast),moonlit:false,born:now(),awards:[],grown:false,seed:i*7});delete mate.look;
  let back=foot-(big?17:9),one=k==='Eel',gap=round(w*.19);item(x+round(w*(left?.1:.9)),z);
  if(one)stand(cast,x+round(w*.36),back,z,false);else{stand(cast,x+round(w*.3),back,z,false);stand(mate,x+round(w*.69),back-(big?2:1),z,true)}
  let kid=i=>{let px=x+round(w*.5)+round((i-1)*gap)+(one?round(w*.14):0);if(big)stand(small(i),px,foot+3-i%2*3,1,i===2);else if(i!==1)petSprite(small(i),px,foot-2,.5,i===2,{},false)};
  for(let i=0;i<3;i++)one?alpha(.6,()=>kid(i)):kid(i);if(big)spr('heart',x+round(w*.5),y+round(h*.3)+round(sin(t*2)*2));return
 }
 let cold=q.c===1&&q.s===3,nap=cold&&lifeOf(f)[4],den=cold&&!wet&&(nap||newsBelow.includes(k)),a=x+round(w*(left?.25:.75)),b=x+round(w*(left?.62:.38));if(place==='pond'){left=true;a=x+round(w*.1);b=x+round(w*.36)}
 item(a);
 // A look inside: a round hollow in the ground, with something dry to lie on.
 if(den){
  let rx=round((sw*.62+5)*z),ry=round((sh*.5+5)*z),cy=y+h-ry-(big?4:2),bed=cy+ry-(big?7:4);oval(b,cy,rx+2,ry+2,'#7d5a3c');oval(b,cy,rx,ry,'#2a1a26');oval(b,cy+1,rx-2,ry-2,'#40293a');
  for(let i=0;i<(big?26:12);i++){let u=(i*31%100/50-1)*rx*.62;rect(round(b+u),bed+i%3*z-round((1-Math.sqrt(1-(u/rx)**2))*4),3*z,z,['e','f','d','g'][i%4])}
  petSprite(cast,b,bed-round(sh*z/2)+z,z,left,{},nap)
 }else stand(cast,b,foot,z,left,nap);
 if(nap)for(let i=0;i<2;i++)txt('z',b+(left?1:-1)*round(sw*z*.3)+i*6,(den?y+h-round((sh+10)*z)+4:foot-round(sh*z)-4)-i*7+round(sin(t+i)),dark||wet||den?'w':'b')
})}
// A picture with a white edge and a strip of tape.
function newsFrame(q,x,y,w,h){
 rect(x+2,y+2,w,h,'#24152f50');rect(x,y,w,h,'b');rect(x+1,y+1,w-2,h-2,'w');rect(x+1,y+h-2,w-2,1,'D');newsArt(q,x+5,y+5,w-10,h-10);
 let c=x+round(w/2),n=w>100?15:8;alpha(.8,()=>{rect(c-n,y-3,n*2,7,'#f3dd9a');rect(c-n,y-3,n*2,1,'#fbeec4')})
}
// ---- The pages.
let newsNow=null,newsWho=null,newsPage=0,newsGift=null;
function openNews(q=newsWaiting().at(-1)){
 if(!q)return notify('No new pictures just now');newsNow=q;newsGift=null;
 if(q.new){
  delete q.new;
  if(q.keep){(state.post.keeps??={})[q.keep]={name:q.f.name,at:floor(now())};returnGathered(q.keep);newsGift=q.keep}
  if(q.c===2)gain('news',1,q.f);fanfare(q.keep?'treasure':'star');save()
 }
 show('news')
}
function newsView(){
 let q=newsNow;if(!q)return dismiss();
 let gift=newsGift&&newsGift===q.keep,more=newsWaiting().length,y=modalBox(gift?322:280,newsTitle(q)),x=X-85;
 newsFrame(q,x,y+3,170,112);textBlock(newsWords(q),X,y+123,160,'b');
 let v=y+159;txt(within((q.f.moonlit?'Moonlit ':'')+kindOf(q.f),kindOf(q.f),104),x,v,'j','left');txt(new Date(q.at).toLocaleDateString('en-GB'),X+85,v,'c','right');v+=15;
 if(gift){frame(x,v,170,38,'#fff1b2','e','w');spr(q.keep,x+19,v+19);txt(keepsakeList[q.keep][0]+' for your tanks',x+37,v+7,'j','left');txt('It is in My supplies.',x+37,v+20,'b','left');v+=42}
 btn('Keep a picture',x,v,170,27,()=>openPicture('news',{q}),'gold','camera');
 btn(more?'Next   '+more:'All pictures',x,v+31,84,27,()=>more?openNews():newsAlbum(),more?'green':'gold');btn(more?'Later':'Lovely!',X+1,v+31,84,27,()=>hasBack()?goBack():dismiss(),more?'gold':'green')
}
function newsAlbum(f=null){newsWho=f&&{k:f.at,name:f.name,kind:f.kind};newsPage=0;show('newsbook')}
// All the pictures, or the three of one old friend with the gaps still to come.
function newsBookView(){
 let me=newsWho,mine=(state.post?.got||[]).filter(q=>!q.new&&(!me||q.k===me.k&&q.f.name===me.name&&q.f.kind===me.kind)),wait=newsWaiting().length,list=me?[0,1,2].map(c=>mine.find(q=>q.c===c)||c):mine,
 pages=max(1,Math.ceil(list.length/6)),y=modalBox(me?209:333,me?within('News of '+me.name,me.name,140):'News from the wild'),x=X-85;newsPage%=pages;
 if(!list.length)textBlock(state.friends?.length?'The first picture will come before long.':'Release a grown critter, and pictures of its new life will come here.',X,y+70,150,'c');
 list.slice(newsPage*6,newsPage*6+6).forEach((q,i)=>{
  let u=me?x+i*57:x+i%2*86,v=y+4+(me?0:floor(i/2)*72),w=me?55:84,h=me?58:56;
  if(typeof q==='number'){frame(u,v,w,h,'p','d','h');txt('?',u+round(w/2),v+round(h/2)-4,'c');textBlock(['A home','A season','A family'][q],u+round(w/2),v+h+4,w,'c');return}
  newsFrame(q,u,v,w,h);if(me)textBlock(['A home','A season','A family'][q.c],u+round(w/2),v+h+4,w,'j');else txt(within(q.f.name,cut(q.f.name,80),80),u+42,v+h+4,'b');hit('Picture of '+q.f.name+', '+newsTitle(q).toLowerCase(),u,v,w,h+12,()=>openNews(q))
 });
 let v=y+(me?78:222);
 if(me)textBlock(mine.length===3?'That is its whole story. What a good life!':'Pictures come now and then. Nothing is missed while you are away.',X,v+5,160,'c');else if(list.length)txt(pages>1?'Page '+(newsPage+1)+' of '+pages:list.length+(list.length===1?' picture':' pictures'),X,v,'c');
 v+=me?34:14;if(wait)btn(pages>1?'New   '+wait:'New picture'+(wait>1?'s   '+wait:''),x,v,pages>1?84:170,27,()=>openNews(),'green','wildPic');
 if(pages>1)btn('Next page',wait?X+1:x,v,wait?84:170,27,()=>newsPage=(newsPage+1)%pages,'gold');
 else if(!wait)btn(me?'All pictures':'Old friends',x,v,170,27,()=>me?newsAlbum():(friendPage=0,show('friends')),'gold',me?'wildPic':'heart');
 btn('Done',x,v+30,170,24,()=>hasBack()?goBack():dismiss(),'gold')
}
// Shown once, when the first picture has come.
function newsIntroView(){
 let q=newsWaiting().at(-1);if(!q)return dismiss();
 let y=modalBox(308,'News from the wild!'),x=X-85;frame(x,y,170,60,'t','a','v');clipTo(x+3,y+3,164,54,()=>{newsLand('meadow',seasonOf(),false,x+3,y+3,164,54,rng(5));let b=calmOn()?0:round(sin(T*2)*2);rect(X-25,y+12+b,50,37,'b');rect(X-24,y+13+b,48,35,'h');line(X-24,y+13+b,X,y+31+b,'e');line(X+24,y+13+b,X,y+31+b,'e');spr('heart',X,y+34+b)});
 helpRows(y+66,[['wildPic','A picture of '+q.f.name,'The warden at the nature reserve sends it.'],['leaf','Every old friend','Each one has three to come: a home, a season and a family.'],['clockIcon','Now and then','They wait for you, so there is no need to hurry back.']]);
 btn('Open it',x,y+201,170,31,()=>openNews(q),'green','wildPic');btn('Later',x,y+238,170,25,dismiss,'gold')
}
const newsReady=()=>newsWaiting().length>0,
newsTip=()=>{let q=introOpen('post')&&newsWaiting().at(-1);return q?[['There is a picture of '+q.f.name+' from the wild. Tap here to see it.',()=>openNews()]]:[]},
newsAbout=k=>{let a=state.post?.keeps?.[k];return a?'Sent by '+a.name+'. '+keepsakeList[k][2]:keepsakeList[k][2]};
function validNews(s){
 let p=s.post,nat=x=>Number.isSafeInteger(x)&&x>=0&&x<=1e14,obj=x=>!!x&&typeof x==='object'&&!Array.isArray(x),gift=k=>Object.hasOwn(keepsakeList,k),name=x=>typeof x==='string'&&x.length<=NAMEFIT;
 return (s.friends==null||Array.isArray(s.friends)&&s.friends.every(f=>obj(f)&&(f.news==null||Array.isArray(f.news)&&f.news.length===2&&f.news[0]>0&&f.news[0]<4&&f.news.every(nat))))&&
 (p==null||obj(p)&&nat(p.next)&&Array.isArray(p.got)&&p.got.length<=NEWSMAX&&p.got.every(q=>obj(q)&&[0,1,2].includes(q.c)&&[0,1,2,3].includes(q.s)&&nat(q.at)&&nat(q.k)&&(q.new==null||q.new===true)&&(q.keep==null||gift(q.keep))&&obj(q.f)&&kinds.includes(q.f.kind)&&name(q.f.name)&&validGenes(q.f))&&
 (p.own==null||obj(p.own)&&Object.entries(p.own).every(([k,n])=>gift(k)&&nat(n)))&&
 (p.keeps==null||obj(p.keeps)&&Object.entries(p.keeps).every(([k,a])=>gift(k)&&obj(a)&&name(a.name)&&nat(a.at))))
}
