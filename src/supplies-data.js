// Traps, places to catch critters, and everything the shop sells for a tank.
// Wildlife supplies are shared, separate from refundable bay inventories.
const HATCH=600000,WINDOW_MS=10800000;
const trapTypes=[
 ['Willow basket','basketTrap',10,'Leaf litter'],
 ['Silk net','meshTrap',14,'Clearing'],
 ['Reed box','boxTrap',16,'Brook'],
 ['Fishing rod','fishingRod',18,'Brook']
];
const lures=[['Berries','berry',2],['Seeds','clover',3],['Grubs','bug',4]];
const sites=[
 ['Leaf litter','leaves',[0,1,2],[0,1,3,7]],
 ['Clearing','flower',[1,2,0],[2,3,5,6]],
 ['Brook','pond',[2,0,1],[4,1,2,17]],
 ['Moss bog','moss',[0,1,2],[1,9,8,17]],
 ['Reed bed','reeds',[1,0,2],[3,9,4]],
 ['Quiet pool','pond',[2,0,1],[4,8,6,16]],
 ['Windfalls','windfall',[0,1,2],[10,7,6,0]],
 ['Long grass','grass',[1,0,2],[2,10,3,11]],
 ['Old well','oldwall',[2,0,1],[11,1,4,0]],
 ['Heather bank','heather',[2,1,0],[12,2,6,5]],
 ['Stone wall','slab',[2,0,1],[13,5,1,0]],
 ['Lone pine','branch',[0,2,1],[13,12,7,0]],
 ['Rock pool','shell',[2,0,1],[14,1,0]],
 ['Sandy cove','castle',[0,2,1],[14,5,2,11]],
 ['Sunny cliff','thrift',[2,1,0],[15,13,5,6]],
 ['Mill weir','cobbles',[2,0,1],[]],
 ['River bend','driftwood',[2,1,0],[]],
 ['Willow bank','willow',[0,2,1],[]],
 ['Lily bay','lily',[1,0,2],[]],
 ['Stony shore','riverstones',[2,1,0],[]],
 ['Deep water','rowboat',[2,0,1],[]],
 ['Ancient oak','oakleaf',[0,2,1],[33,36,12,0]],
 ['Hazel copse','hazel',[1,0,2],[34,35,10,6]],
 ['Bluebell dell','bluebell',[2,0,1],[33,34,35,36]]
];
// FISHTRAP is the fishing rod, or the rock pool net beside the sea (fishing.js). It only works where there is water, and only ever brings fish. The traps never do.
const FISHTRAP=3,fishPools={2:[20,21,22],5:[20,21],12:[27,28,29,30,31],13:[27,29,30,32],15:[21,22,26],16:[23,21],17:[23,20,26],18:[24,20,23],19:[25,21,23],20:[25,26]},fishPool=s=>fishPools[s]||[];
// Who can come to a trap at a spot.
const dwellers=(s,j)=>j===FISHTRAP?fishPool(s):sites[s][3],spotsFor=i=>sites.flatMap((q,s)=>q[3].includes(i)||fishPool(s).includes(i)?[s]:[]);
// Three sites per area, in the same order as the traps that suit them. Append new areas so saved spots stay valid.
const areas=[{name:'Forest',need:0},{name:'Wetland',need:4,key:'wetland'},{name:'Orchard',need:6,key:'orchard'},{name:'Heather hill',need:9,key:'heather'},{name:'Rocky shore',need:12,key:'shore'},{name:'River',need:8,key:'river'},{name:'Lake',need:11,key:'lake'},{name:'Old Wood',need:16,key:'oldwood'}],areaOf=s=>floor(s/3);
// The first five are on the land side of the map and open in order. The River, the Lake and the Old Wood are on the far side and open by themselves. Only the rod works at the River and the Lake.
const LANDS=5,OLDAREA=7,farSide=s=>areaOf(s)>=LANDS,wetSpot=s=>farSide(s)&&areaOf(s)<OLDAREA;
// Heather hill is a name of its own, so it takes no "the".
const placeName=i=>(areas[i].key==='heather'?'':'the ')+areas[i].name;
// One weight per species, used by the pools in sites. The Moss sprite and Ember drake never come to a trap, so theirs are 0.
const foodBias=[[5,5,1,4,1,1,3,1,1,3,3,1,1,2,4,1,1,2,0,0,1,1,1,1,3,1,1,2,1,2,1,1,1,6,4,3,2,0,0,0,0,0,0,0,0],[2,2,6,5,1,2,2,1,1,4,7,1,1,1,1,1,1,3,0,0,1,3,1,1,5,1,1,3,1,3,1,2,1,1,6,2,6,0,0,0,0,0,0,0,0],[1,1,2,1,7,7,1,2,5,1,1,7,6,6,5,7,8,1,0,0,5,5,6,6,2,5,4,6,5,6,6,5,6,1,2,6,2,0,0,0,0,0,0,0,0]];
const trapBias=[[5,4,2,1,1,2,1,1,2,2,5,2,5,1,5,2,1,3,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,5,2,3,5,0,0,0,0,0,0,0,0],[1,2,5,5,2,2,2,1,1,5,4,1,2,6,3,2,1,1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,2,5,2,3,0,0,0,0,0,0,0,0],[2,3,1,1,5,4,1,2,5,1,1,6,4,4,2,6,2,2,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,4,3,5,2,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,5,6,4,5,5,4,3,6,4,5,4,3,2,1,1,1,1,0,0,0,0,0,0,0,0]];

// New stock follows the legacy fourteen slots. Icons double as miniature props.
const furnishings={
 bridge:['Bridge',14,{cover:1},'A timber crossing with 1 cover.'],
 lantern:['Lantern',16,{light:2},'Adds 2 light without extra heat.'],
 hut:['Cottage',22,{cover:4},'A thatched home with 4 cover.'],
 cave:['Cave',18,{cover:3,warm:1},'A stone den with 3 cover and 2°C.'],
 nest:['Nest',10,{cover:2},'Soft bedding woven from straw. Adds 2 cover.'],
 acorn:['Acorn hut',18,{cover:3},'A cosy shell home with 3 cover.'],
 tent:['Tent',12,{cover:2},'A canvas hideaway with 2 cover.'],
 pot:['Clay pot',9,{cover:1,warm:1},'A snug clay bed. Adds 1 cover and 2°C.'],
 stump:['Stump',16,{cover:3,green:1},'A hollow home with 3 cover and 1 greenery.'],
 caphouse:['Cap house',24,{cover:4,moist:1},'A mushroom home with 4 cover and 1 moisture.'],
 frond:['Fern',9,{green:2},'Adds 2 greenery. Snails eat the tender tips.'],
 berry:['Berry bush',15,{green:2,cover:1},'2 greenery and 1 cover. Attracts aphids.'],
 reeds:['Reeds',12,{green:2,moist:1},'Adds 2 greenery and 1 moisture. Shelters flies.'],
 cactus:['Cactus',10,{green:1,warm:1},'Adds 1 greenery and 2°C. Attracts insects.'],
 clover:['Clover',8,{green:1},'Adds 1 greenery. Crickets eat the shoots.'],
 shroom:['Fungi',10,{moist:1},'Adds 1 moisture. Feeds woodlice.'],
 arch:['Arch',16,{cover:2},'A climbing arch with 2 cover.'],
 prism:['Crystal',20,{light:2},'A glowing cluster with 2 light.'],
 seeds:['Seeds',8,{},'A heap of seeds and nuts. Field mice love it.'],
 windfall:['Windfall',9,{moist:1},'A fallen apple. Adds 1 moisture and feeds nibblers.'],
 applebox:['Box',18,{cover:3},'An upturned apple crate with 3 cover.'],
 oldwall:['Wall',16,{cover:2,green:1},'Mossy old stones with 2 cover and 1 greenery.'],
 branch:['Branch',14,{cover:1},'A climbing branch with 1 cover. Spiders hang webs on it.'],
 burrow:['Burrow',18,{cover:2,warm:1},'A dry den with 2 cover and 2°C.'],
 heather:['Heather',10,{green:2},'Adds 2 greenery. Beetles and moths love it.'],
 slab:['Slab',12,{warm:2},'A flat stone that soaks up heat. Adds 4°C.'],
 shell:['Shell',12,{cover:1},'A big empty shell with 1 cover. Hermit crabs try it on.'],
 driftwood:['Drift log',14,{cover:2},'Wood smoothed by the sea. Adds 2 cover.'],
 castle:['Castle',20,{cover:3},'A sandcastle with a flag. A grand den with 3 cover.'],
 thrift:['Thrift',10,{green:2},'Pink flowers from the cliffs. Adds 2 greenery.'],
 kelp:['Kelp',12,{green:2,moist:1},'Damp seaweed with 2 greenery and 1 moisture.'],
 coral:['Coral',18,{green:1,light:1},'A pretty branch with 1 greenery and 1 light.'],
 seaglass:['Glass',15,{light:2},'Sea glass catches the sun. Adds 2 light.'],
 bucket:['Bucket',10,{cover:1,moist:1},'Left on the beach. Adds 1 cover and 1 moisture.'],
 nettle:['Nettles',9,{green:2},'Adds 2 greenery. Tortoiseshell caterpillars eat nettles.'],
 sage:['Sage',12,{green:2},'Adds 2 greenery. Garden spiders hang webs in it.'],
 thyme:['Thyme',12,{green:1,light:1},'Adds 1 greenery and 1 light. Large blues lay eggs on it.'],
 parsley:['Parsley',13,{green:2,moist:1},'Milk-parsley, for swallowtails. Adds 2 greenery and 1 moisture.'],
 cotton:['Cotton',11,{green:1,moist:1},'Cotton grass from the bogs. Adds 1 greenery and 1 moisture.'],
 ivy:['Ivy',14,{green:1,cover:2},'Adds 1 greenery and 2 cover. Tree frogs climb in it.'],
 cork:['Cork',11,{cover:2},'A curl of cork bark with 2 cover. Lizards doze on top.'],
 cobbles:['Cobbles',15,{cover:3},'A stack of round stones with 3 cover.'],
 pondweed:['Pondweed',9,{green:2},'Grows under water. Adds 2 greenery. Sticklebacks build nests of it.'],
 crowfoot:['Crowfoot',12,{green:2},'A river plant with white flowers. Adds 2 greenery.'],
 riverstones:['Den stones',13,{cover:3},'River stones with a hollow below. Adds 3 cover.'],
 duckweed:['Duckweed',8,{green:1},'Tiny leaves that float on the surface. Adds 1 greenery.'],
 hornwort:['Hornwort',12,{green:2,cover:1},'A bushy plant with no roots. Adds 2 greenery and 1 cover.'],
 milfoil:['Milfoil',13,{green:3},'Tall, feathery stems that sway in the water. Adds 3 greenery.'],
 waterlily:['Water-lily',16,{green:2,light:-1},'Its wide leaves shade the water, so algae grows slowly. Adds 2 greenery.'],
 starwort:['Starwort',9,{green:2},'Little green stars that spread into a carpet. Adds 2 greenery.'],
 bistort:['Bistort',11,{green:1,light:-1},'Pink flowers on floating leaves. Adds 1 greenery, and shade to slow algae.'],
 bigLog:['Sunken log',26,{cover:4},'Two tiles wide. Fish swim right inside. Adds 4 cover.'],
 bigRoots:['Root den',32,{cover:4,green:1},'Two tiles wide, with a hollow under the roots. 4 cover and 1 greenery.'],
 oldJar:['Old jar',24,{cover:3},'Two tiles wide. It broke long ago, and fish moved in. Adds 3 cover.'],
 temple:['Temple',40,{cover:4},'Two tiles wide and very grand. Fish shelter indoors. Adds 4 cover.'],
 grotto:['Grotto',44,{cover:6},'Three tiles wide. A cave of river stones with 6 cover.'],
 rowboatWreck:['Rowboat',48,{cover:5},'Three tiles wide. It sank long ago, and fish love the hole. 5 cover.'],
 airstone:['Air stone',22,{},'A water toy. Fish ride up its stream of bubbles.'],
 hoop:['Hoop',18,{},'A water toy. Fish swim through it, round and back.'],
 claypipe:['Clay pipe',20,{},'A water toy. Fish slip in one end and out of the other.'],
 paddle:['Water wheel',26,{},'A water toy. It spins when a fish swims round it.'],
 wrack:['Bladder wrack',12,{green:2,cover:1},'Seaweed that floats up on pockets of air. 2 greenery and 1 cover.'],
 sealettuce:['Sea lettuce',9,{green:2},'Thin, bright and wavy. Adds 2 greenery.'],
 mussels:['Mussel bed',14,{cover:1},'Blue shells packed tight. Shrimps shelter here. Adds 1 cover.'],
 barnacles:['Barnacle rock',13,{cover:2},'A rough rock, crusted white. Adds 2 cover.'],
 seashelf:['Rock shelf',15,{cover:3},'A ledge with a dark hollow under it. Adds 3 cover.'],
 ball:['Ball',16,{},'A toy to push about and jump over.'],
 leafpile:['Leaf pile',14,{},'A heap to dive into.'],
 pinwheel:['Pinwheel',18,{},'A toy to race round. It spins faster and faster.'],
 swing:['Swing',24,{},'A toy to ride, up and back.'],
 runwheel:['Running wheel',28,{},'A toy to run in, at any hour.'],
 fountain:['Fountain',30,{},'A toy to splash and shower in.'],
 dulse:['Dulse',11,{green:2},'A dark red seaweed. Adds 2 greenery.'],
 coralweed:['Coral weed',13,{green:1,cover:1},'Pink, stiff and jointed, like a tiny coral. 1 greenery and 1 cover.'],
 rope:['Mooring rope',12,{cover:1},'Old rope from a harbour. Good for tails to hold. Adds 1 cover.'],
 lobsterPot:['Lobster pot',36,{cover:4},'Two tiles wide. A lost pot with a door at the front. Adds 4 cover.'],
 chest:['Treasure chest',28,{},'A water toy. The lid lifts, and out rush the bubbles.'],
 rotlog:['Rotting log',16,{cover:2,moist:1},'Soft old wood with 2 cover and 1 moisture. Stag beetle grubs live in wood like this.'],
 hazel:['Hazel',13,{green:2,cover:1},'A bush of many stems. Adds 2 greenery and 1 cover. Dormice love the nuts.'],
 honeysuckle:['Honeysuckle',13,{green:2},'A climber with sweet flowers. Adds 2 greenery. Dormice weave nests from its bark.'],
 bluebell:['Bluebells',10,{green:1},'A flower of old woods. Adds 1 greenery. About half of the world\'s bluebells are in the UK.'],
 tinsheet:['Tin sheet',15,{cover:2,warm:1},'It soaks up warmth, and it is snug below. 2 cover and a little heat. Slow worms love one.'],
 compostheap:['Compost',12,{moist:1,warm:1},'Warm, crumbly and full of grubs. Adds 1 moisture and a little heat.'],
 shelffungi:['Shelf fungi',12,{green:1,moist:1},'Fungi that grow in steps on dead wood. 1 greenery and 1 moisture.'],
 mistbar:['Mist machine',60,{moist:3},'Puffs out a fine mist, all day long. Adds 3 moisture. Every rainforest critter needs one.'],
 bromeliad:['Bromeliad',20,{green:1,moist:1},'Rain collects in the middle, like a tiny pond. 1 greenery and 1 moisture. Dart frogs love it.'],
 liana:['Liana',20,{green:2,cover:1},'A climber as thick as a rope. 2 greenery and 1 cover. Chameleons walk along it.'],
 guava:['Guava',20,{green:2,cover:1},'A small tree with good leaves. 2 greenery and 1 cover. Leaf insects eat it.'],
 orchid:['Orchid',18,{green:1},'It grows up on a branch, and drinks the rain. Adds 1 greenery.'],
 dunesun:['Desert lamp',60,{warm:3,light:2},'Hot and bright by day. Adds 6°C and 2 light. At night it goes out, and the tank cools down.'],
 sandledge:['Stone ledge',24,{cover:2},'A flat stone with deep shade below. Adds 2 cover. Every desert has a use for shade.'],
 aloe:['Aloe',20,{green:2},'Its fat leaves are full of water. Adds 2 greenery. It never needs a drink.'],
 saltbush:['Saltbush',20,{green:2,cover:1},'A tough grey bush. 2 greenery and 1 cover. It never needs a drink. Jerboas hide under it.'],
 marigold:['Desert marigold',18,{green:1},'It flowers in dry sand. Adds 1 greenery. It never needs a drink. Tortoises love it.']
};
const bigHomes=['bigLog','bigRoots','oldJar','temple','grotto','rowboatWreck','lobsterPot'],dens=[...keys(furnishings).slice(2,10),'applebox','rotlog','tinsheet','burrow','shell','castle','cork','riverstones','seashelf','sandledge',...bigHomes],gardenPlants=['frond','bromeliad','liana','guava','orchid','aloe','saltbush','marigold','hazel','honeysuckle','bluebell','berry','reeds','cactus','clover','shroom','shelffungi','heather','thrift','kelp','nettle','sage','thyme','parsley','cotton','ivy','pondweed','crowfoot','duckweed','hornwort','milfoil','waterlily','starwort','bistort','wrack','sealettuce','dulse','coralweed'];
// What can go under water. waterOnly grows or belongs only there. The large hiding places are in hideouts.js.
// Water plants rooted in the bed, and the ones that float. A fish that wants weed to hide in takes any from the bed.
const weedBed=['pondweed','crowfoot','hornwort','milfoil','waterlily','starwort'],afloat=['duckweed','bistort'],weeds=c=>weedBed.reduce((n,k)=>n+c[k],0),floatPlants=c=>afloat.reduce((n,k)=>n+c[k],0),
// What some fish that came after 0.64.0 like best. It is stored on each fish as fond, so older fish keep their favourites.
fonds={Stickleback:['milfoil','starwort'],Minnow:['starwort','bistort'],Perch:['milfoil','waterlily'],'Crucian carp':['waterlily','hornwort']};
const waterOnly=['pondweed','crowfoot','riverstones',...afloat,...weedBed.slice(2),...bigHomes,'airstone','hoop','claypipe','paddle','wrack','sealettuce','mussels','barnacles','seashelf','dulse','coralweed','rope','chest'],aquatic=['kelp','coral','gravel','sand','rock','cobbles','slab','driftwood','castle','arch','pot','cave','shell','prism','seaglass',...waterOnly];
// Seawater suits some things and not others. Kelp and coral can also stand on dry land, as they always could.
const seaPlants=['wrack','sealettuce','kelp','dulse','coralweed'],seaOnly=[...seaPlants,'coral','mussels','barnacles','seashelf','rope','lobsterPot'],freshOnly=[...weedBed,...afloat,'bigLog','bigRoots'],seaweeds=c=>seaPlants.reduce((n,k)=>n+c[k],0),
 wrongWater=(t,k)=>!!t?.water&&(t.salt?freshOnly:seaOnly).includes(k);
// Grounds. Soil and coir are earth: they hold water, feed roots and count as soil wherever soil is asked for.
const grounds=['soil','sand','coir','gravel','bark'],loamy=a=>a.g==='soil'||a.g==='coir',layable=k=>grounds.includes(k);
// The plants and places each kind likes best, true to life where it could be. The first kind of each keeps its own tastes.
const kindLikes={'Garden spider':'sage','Wasp spider':'grass','Zebra spider':'cobbles','Common lizard':'cork','Wall lizard':'cobbles','Green lizard':'ivy','Small tortoiseshell':'nettle','Large blue':'thyme',Swallowtail:'parsley','Pool frog':'cork','Tree frog':'ivy','Moor frog':'cotton',
 'Ninespine stickleback':'duckweed','Greek stickleback':'crowfoot','Brook stickleback':'driftwood','Swamp minnow':'duckweed','Fathead minnow':'riverstones','Blackside dace':'slab','Alpine bullhead':'cobbles','Mottled sculpin':'slab','Lez bullhead':'rock',
 Ruffe:'slab','Yellow perch':'crowfoot',Asprete:'riverstones',Tench:'hornwort',Goldfish:'pondweed','Gengoro-buna':'duckweed','Brook trout':'cobbles','Windermere charr':'rock','Bull trout':'driftwood','American eel':'rock','Japanese eel':'riverstones','Longfin eel':'driftwood',
 'Edible crab':'slab','Velvet crab':'wrack','Sally Lightfoot':'rock','Snakelocks anemone':'coralweed','Dahlia anemone':'mussels','Starlet anemone':'sealettuce','Tompot blenny':'cave','Montagu\'s blenny':'barnacles','Butterfly blenny':'mussels','Cushion star':'slab','Ochre star':'mussels','Sunflower star':'barnacles','Pacific lumpsucker':'sealettuce','Spiny lumpsucker':'rock','Smooth lumpsucker':'slab','Knysna seahorse':'rope','White\'s seahorse':'coral','Big-belly seahorse':'kelp'};
function newSupplies(bag){for(let k of ['coir','gravel','bark'])bag[k]??=0;for(let k of keys(furnishings))bag[k]??=0;return bag}
function propArt(k,x,y,i){
 if(k==='dunesun')return dunesunArt(x,y)
 if(k==='lantern'||k==='prism')alpha(.21,()=>oval(x,y-2,13,11,k==='lantern'?'g':'x'));
 spr(k,x,y-1,1,i%2);
 if(k==='lantern')dot(x,y-1,sin(T*4)>0?'w':'g');
 if(k==='prism'&&sin(T*2+i)>.4){rect(x+3,y-9,1,5,'w');rect(x+1,y-7,5,1,'w')}
}
// ---- What grows and lies in a river, and the gear for a water tank.
art('pondweed','....kk....kk.. ...kmlk..kmlk. ..kkjlkkkkljk. .kmlkjkmlkjkk. .kkjlkkkjlkmlk kmlkjljlkkkjk. .kkjkkjkkmlkk. ..kmlkjkkjlkk. ..kkjljkjljmlk .kmlkjljjkkkk. ..kkjjljjk.... .kCBkjjkCBk... .kkkkkkkkkk...');
art('crowfoot','...kk...kk.... ..kwwk.kwwkkk. .kwgwkkwgwkwwk ..kwwkkkwkwgwk ..kkjkkjkkkwk. .kmkjkjjkkjkk. kmlkkjkjkjjkk. .kjlkjjjkjkmlk ..kkjjkjjkkljk .kmlkjjjkmlkk. .kkjljjjljkk.. ..kBkjjjkCk... ..kkkkkkkkk...');
art('riverstones','......kkkk..... ....kkDDCCkk... ...kDDCCCBBBk.. ..kDCCCBBBAAk.. .kkkkkkkkkkkkk. kDDCkbbbbbkDCCk kDCBkbbbbbkCCBk kCBBkbbbbbkCBAk kCBAkkbbbkkBBAk .kAAkmkkkmkAAk. ..kkkkkkkkkkk..');
art('duckweed','............... ...kkk...kkkk.. .kkmmlkkkmylkk. kmyllkmmkkllkmk kllkkmyllkkkmlk .kkjkkllkkjkkk. ..kC.kkk.kC.k.. ..k...k...k.... ..k...C...C.... ......k........');
art('hornwort','....k.....k... ...kmk.k.kmk.. ..kjlkkmkjljk. .kjkakjljkakk. ..kljajkaljk.. .kjkalkljakjk. ..kjajkjajlk.. .kljakjkakjjk. ..kkajljajkk.. .kjljakjajljk. ..kjkajkajkk.. ...kkbajabk... ....kkkkkk....');
art('milfoil','......k....... ..k..kvk...k.. .kvk.klk..kvk. .klkkvlvk.klk. kvlvkkckkkvlvk .kckvlclvkkck. kvclvkckkvlclv .kck.klclkkck. kvlclkkckkvclk .kkckvlclvkck. ..kckkckkkck.. ...kcakackck.. ....kkkkkkk...');
art('waterlily','.......kk...... ......kggk..... .....kghggk.... .....kgggfk.... ..kkkkkgfkkkk.. .kllljkjkllljk. kljjjjakljjjjak .kaaaakkkaaaak. ..kkkk.j.kkkk.. ....j..j..j.... .....j.j.j..... ....kkjjjkk.... .....kkkkk.....');
art('starwort','......k....... .....kmk..k... .kk.kmymkkmk.. kmmkkkmkkmymk. mymk.kjk.kmkkk kmkkkkjkkkjkmk .jkkmkjkmkkmym .jkmymjmymkkmk .kjkmkjkmkkjk. ..kjkjjjkkjk.. ...kjjajjjk... ....kaaaak.... .....kkkk.....');
art('bistort','....kk....kk... ...kFEk..kFEk.. ...kGFk..kGFk.. ...kFGk..kFGk.. ...kGFk..kGFk.. ....kjk...jk... ..kkkjkkkkjkkk. .kllljjklllljjk kljjjjakjjjjjak .kaaaakkkaaaak. ..kkkk.c.kkkk.. ....c..c..c.... .....c..c......');
art('fishTrap','....kkkkkkkkk.. ..kkfekfekfekk. .kfekddkddkddfk kgkekdekdekdkek kfbkdkdkdkdkdkk kfbbkekdkekdkek kfbkdkdkdkdkdkk kgkekdekdekdkek .kfekddkddkddfk ..kkfekfekfekk. ....kkkkkkkkk..');
art('filterBox','..kkkkkk... .kwDDDDCk.. .kDkkkkCkkk .kDqqqqCkxk .kDkkkkCkkk .kDqqqqCk.. .kDkkkkCk.. .kDhghgCk.. .kCgfgfBk.. .kCCBBBBk.. ..kkkkkk...');
art('waterTank','kkkkkkkkkkkkkkk kDDDDDDDDDDDDCk kwxxqqqqqqqqxwk kwqqsssjsssqqwk kwqkoksjjksssqk kwqoogkjljsslsk kwqkoksjjslklsk kwqssslljjsllsk kwssjsjljssjlsk kfhfgfhgffhfgfk kCCCCCCCCCCCCBk kkkkkkkkkkkkkkk');
// ---- Basics for more kinds of home: three more grounds, six wild plants and two shelters.
art('coir','...kkkkk.... ..kfeeefk... ..kdddddk... .keodeodek... .kdeodedok... kedeoddeodk. keodedeodek. kdedodeodek. keodeedodek. kdeddodeddk. .kcccccccck. ..kkkkkkkk..');
art('gravel','...kkkkk.... ..kDCCCDk... ..kBBBBBk... .kCDBCCDBk.. .kDCkDCBCk.. kCBDCCkDCBk. kDCCkBDCCDk. kBkDCCBkCCk. kCDBkDCCBDk. kBCCDBkCDBk. .kAAAAAAAk.. ..kkkkkkk...');
art('bark','..kkk...kkk.. .kfedk.kedck. .kedcckkdcbbk ..kkcbkfekkk. .kkkkkkedck.. kgfedkkdcbkk. kfedcckkkkfek kddcbbkfekdck .kkkkkkedckk. ..kfekkdcbbk. .kedcbkkkkk.. ..kkkk.......');
art('nettle','.....kk...... ...kkymkk.... ..kmmylmmk... .kkjkyjkjkk.. kymkkmlkkmyk. kjlmmlymmljk. .kkjjklkjjkk. ..kymkmkmyk.. .kmlmmymmlmk. .kjjkkljkkjjk ..kk.klk..kk. ....kjjk..... ....kkkk.....');
art('sage','..kk...kk.... .kIJk.kIIk.kk .kJIkkkJIkkIJk .kIJkIJkJkkJIk ..kJkJIkIkkIJk .kIjkIJkjkkJk. ..kjkkJkjk.kj. .kkjkkjkjkkjk. kljkjljkjlkjk. kmljljjljljmlk .kljjljjljjlk. ..kkkkkkkkkk..');
art('thyme','...kk....kk... ..kIik.kkiIk.. .kIwIkkIikIJk. .kJIJkIwIkJkk. ..kkjkJIJkjkk. .kImkjkJkjkIIk kIiIkljkljkiwk kJIJmljmljmJJk .kjljmljmljljk kjljljljljljjk .kkjjjjjjjjkk. ...kkkkkkkk...');
art('parsley','...kkk.kkk.... ..kwhwkwhwkkk. .kwhwhkhwhkwhk ..kkjkkkjkkwhk .kkkljkljkkjk. kwhwkljljkljk. khwhkkljkljk.. .kjkkkljljkkk. ..kljkjljkmlk. .kkkljjljjmlmk kmlkkljjlkklk. kjlmlljjjlljk. .kkkkkkkkkkk..');
art('cotton','..kkk......... .kwwwk..kkk... kwwhwkkkwwwk.. kwhwwkkwwhwwk. .kwwk.kwhwwwk. ..kjkkkkwwkk.. .kk.kjkwwkjk.. kwwkkjkkkkjk.. kwwkkljkjkjk.. .kjkkljjljkjk. .kljkljjljljk. kmljljljjljlmk .kkkkkkkkkkkk.');
art('ivy','..kkk..kkk.... .kmlkkkmmlkk.. kmlljkmlljkmk. kljjkmkljkmlk. .kkkmljkkmlljk kmkkljjkkljjk. klmkkkkmkkkkk. kjljkkmlkmlk.. .kjkkmlljkljk. kkkmlkljkkmlkk kmllljkkkmlljk .kljjkkbkkljk. ..kkk.kkk.kk..');
art('cork','....kkkkkkk.... ..kkfeedfedkk.. .kfedcdedcdedk. .kedkdcdkdcdek. kfdcdcdcdcdcddk kedcdkkkkkdcdck kdcdkbbbbbkdcck kedkbnnnnnbkcdk kdckbnnnnnbkcck kdkbnnnnnnnbkck kkkkkkkkkkkkkkk');
art('cobbles','.....kkkk...... ....kDDCCk..... ...kDCCCBBk.... ...kCCCBBAk.... .kkkkkBBAkkkk.. kDDCCkkkkDDCCk. kDCCCBkkDCCCBBk kCCCBBAkCCCBBAk kCBBBAAkkBBBAAk .kkAAAk.kkAAAk. ..kkkk....kkk..');
art('seeds','.......kk...... ..kk..kgfk..... .khgk.kfek.kk.. .kgfkkkkkkkhgk. ..kkkhgkkhgkfk. .khgkgfkkgfkkk. khggfkkkhgkkhgk kgffekhggfekgfk .kkkkkkkkkkkkk.')
art('windfall','.....kk..kk. ....kck.kmlk .kkkkckkklk. kroorrkrrkk. kowwrrrrrrk. kowrrrrrrrk. krrrrrrrkkk. krrrrrrkhhk. .krrrrdkhhk. ..kkdkkkkk..')
art('applebox','.kkkkkkkkkkkkk. kfeeeeeeeeeeedk kkkkkkkkkkkkkkk kfkbbbbbbbbbkdk kekbbbbbbbbbkdk kfkbbbbbbbbbkdk kkkkkkkbbbbbkkk kfeeeekbbbbbkdk kkkkkkkbbbbbkkk kfeeeekbbbbbkdk kkkkkkkkkkkkkkk')
art('oldwall','....kkkkk.kkkk.. ..kkmmlmkkmlljk. .kmljkkjkkjkkkk. kDDCkDCCkDDCBkk. kCCBkCBBkCCBAkBk kkkkkkkkkkkkkkkk kCkDDCCkDDCCBkCk kBkCBBAkCCBBAkBk kkkkkkkkkkkkkkkk kDDCCkDDCCkDCCBk kCBBAkCBBAkCBBAk kkkkkkkkkkkkkkkk')
art('branch','...........kk.. ..kk......kmyk. .kmyk....kdkk.. .kjlk...kdek... ..kkdk.kdek.... ...kedkdek..kk. ....kedekkkkmyk .....kfedeekjlk ......kfeekkkk. ......kdek..... .....kfdeck.... ....kkkkkkkk...')
art('burrow','.....kkkkk..... ...kkgffgfkk... ..kgfffeffefk.. .kffekkkkkefdk. .kfekbbbbbkedk. kffekbbbbbbkedk kfekbbbbbbbkedk kedkbbbbbbbkdck kdekbbbbbbbkdck kkkhgkbbbkgfkkk .kfgfffffgfgek. ..kkkkkkkkkkk..')
art('heather','....kk...kk.... ...kIJk.kIJkkk. .kkkJIk.kJIkIJk kIJkkIkkkIkkJIk kJIkkjkIJkjkIk. kIJk.kjJIkjkjk. .kIkkjkIkjkjk.. ..kjkjkjkjkjk.. ...kjjkjljkjk.. ..kmljjljjlmjk. ...kkkkkkkkkk..')
art('slab','....kkkkkkkkkk.. ..kkCCCCCDCCCCk. .kCDCCBCCCCCDCCk kCCCCCCCBCCCCCBk kCCDCCCCCCCBCCCk kkkkkkkkkkkkkkkk kBBABBBBkBBABBAk kAABAAAAkAAAAAAk .kkkkkkkkkkkkkk.')
art('shell','......kkkk.... ....kkhDDDkk.. ...khhDeeDDCk. ..khDeeDDeDDCk ..khDeDkkDeDCk .khDeDkDDkeDCk .khDeDDkDkeDCk .kDDDeDDDkeCCk .kDDDDeeeeDCik ..kCDDDDDDCiik ...kCCDDCCiirk ....kkCCCCirk. ......kkkkkk..')
art('driftwood','...........kk... ..........kDDk.. ..kkkkk..kDCk... .kDDDDDkkkDDkkk. kDeDCDDDDDDDDDDk kDkDCCDDDCDDDCDk kDeDCDDCDDDDCCCk .kDDkCCCCCCCBBk. ..kkkCBkkkkkkk.. ....kCk......... ....kk..........')
art('thrift','...kkk......... ..kIIik...kkk.. .kIiwIJk.kIiIk. .kJIIIJkkIiwIJk ..kJJJkkkJIIIJk ...kjkkIIkJJJk. ...kjkIiwIkjk.. ...kjkJIIJkjk.. ..k.kjkJJkkjkk. .kmkkjkjkkjkkmk .klmmkjjkjkmmlk ..kjlmmlmlmljk. ...kkkkkkkkkk..')
art('seaglass','......kkk...... .....kuuvk..... .kkk.kuvvtk.... kxxqkkvvvtk.... kxqqqkkttkkkk.. kqqqsk.kkkhggk. .kqssk..khgggfk ..kkkkkkkgggffk .....kixikgffk. ....kixiiikkk.. ....kiiiipk.... .....kkkkk.....')
art('castle','.......kk...... .......krrk.... .......krrrk... .......krkk.... .k.k.k.kk.k.k.k kgkgkgkfkgkgkgk kgffffkkkgffffk kgfkkfekkgfkkfk kgfkkfekkgfkkfk kgffffgfgffffek kgffffkkkffffek kgfefkbbbkfefek kggffkbbbkffeek .kkkkkkkkkkkkk.')
art('kelp','....kk......... ...kllk...kk... ...kmlk..kllk.. ..kmlk...klmk.. ..klmk.kkkmlk.. ...kljkmmklmk.. .kkkmlklljkljk. kmlkljkmlkklmk. klmlkmlkljkmlkk .kljkljkmlkljmk ..kjljjljjljlk. .kkjtjljjljtjkk kvtvttjjjttvtvk .kkkkkkkkkkkkk.')
art('coral','...kk....kk... ..kiik..kiik.. ..kiok.kkiok.. .kkiokkiikokk. kiikoikiokoiik kiokooikokooik .kioorioroook. ..kkoirorokk.. ....kiorok.... .kk.kiorrk.kk. kCBkkiorrkkCBk kCCBBkkkkBCBAk .kkkkkkkkkkkk.')
art('bucket','....kkkkkk.... ..kkC....Ckk.. .kC........Ck. .kkkkkkkkkkkk. kxxqqqqqqqqqsk .kwwwwwwwwwwk. .kqxqqggqqqsk. .kqxqgggfqqsk. ..kxqqgfqqsk.. ..kqqqqqqqsk.. ..kkqqqqqskk.. ....kkkkkk....')
art('web','...CCCwCCC... ..CC..w..CC.. .Cw...w...wC. CC.w.CwC.w.CC C...w.w.w...C C..C.www.C..C wwwwwwwwwwwww C..C.www.C..C C...w.w.w...C CC.w.CwC.w.CC .Cw...w...wC. ..CC..w..CC.. ...CCCwCCC...')
art('moth','..k...k.. ...k.k... .kkkBkkk. kDCkBkCDk kCDDkDDCk kDBCkCBDk .kDkBkDk. ..k.k.k..')
art('bridge','.....kkkkk..... ...kkffhffkk... .kkfkkkkkkkfkk. kfk.e.e.e.e.kfk kek.e.e.e.e.kek kkkgggfffgfgkkk kgffdfdfdfdfeek kekkkkkkkkkkkdk kdk..b...b..kdk kkk.........kkk')
art('lantern','....kkk.... ...k...k... ..k.kkk.k.. ..kkBCBkk.. ...kkkkk... ..kghwhfk.. .kghwwhgfk. .kghwohgfk. .kfghhgfek. ..kkkkkkk.. ..kCBBBAk.. ..kkkkkkk..')
art('hut','...kkk......... ...kok.kkk..... ...kdkkffgkk... ..kkkfgfffefkk. .kkfgfffefffek. kkfgfffefffefek kkkkkkkkkkkkkkk .kwwwwwwwwwwDk. .kwkkkkwkkkkDk. .kwkcbkwkxqkDk. .kwkcbkwkqqkDk. .kwkcgkwkkkkDk. .kDkcbkDDDDDCk. kkkkkkkkkkkkkkk')
art('cave','......kkkk..... ...kkkljmjkk... ..kCDmjCBCCBk.. .kDCCkCCCkBCBk. .kCCCCkkkkCBBk. kDCBCkbbbbkBCAk kCCCkbbbbbbkBAk kCBCkbbbbbbkCAk kBBBkbbbbbbkAAk kkkkkkkkkkkkkkk')
art('nest','..k.......k..k. .kfkkkkkkkfkkk. kgfbbbbbbbbbfek kfgkbbbbbbbkfdk kefgkkkkkkkfedk .kefgfefgfefdk. .kkdefdgedfdkk. k..kkdedfdkk... ....kkkkkkk..k.')
art('acorn','......kk..... .....kck..... ...kkkckkkk.. ..kcdcdcdcbk. .kcdcdcdcdcbk kdcdcdcdcdcbk kkkkkkkkkkkkk .kgffffffedk. .kgfkkkffedk. .kgkbbbkfedk. ..kkbbgkedk.. ...kbbbkkk... ...kkkkk.....')
art('tent','......kk...... .....kwtk..... ....kwwttk.... ....kwkwttk... ...kwkckwttk.. ...kwkcbkwttk. ..kwkccbbkwtk. ..kwkcbbbkwttk .kwwkcbbbkwwtk .kwkccbbbbkwtk kkkkkkkkkkkkkk')
art('pot','...kkkkkkkkk... ...kfedbdeck... ..kfeeeeeedck.. ..kfeekkkedck.. .kffekbbbkedck. .kfeekbbbkedck. kkkkkkbbbkkkkkk kgffekbbbkeeedk kfeeekbbbkeeddk kkkkkkkkkkkkkkk')
art('stump','...kkkkkkkk... .kkfffeeffekk. kfffekkkkeffdk kkefffffffedkk klkkkkkkkkkkbk klmckkkkdcdcbk kmdkbbbbkcdcbk .kdkbbbbkcdbk. .kdkbbbbkcdbk. kcdkbbbbkcdcbk kkkkkkkkkkkkkk')
art('caphouse','.....kkkkk..... ...kkIIIIJkk... ..kIIwwIIIJJk.. .kIIIwwIIIIwJk. kIwIIIIIIIIIJJk kIIIIIwwIIIIIJk kJJJJJJJJJJJJJk .kkkkkkkkkkkkk. ...khwwwwwhk... ...kwkkkwxhk... ...kwkckwkhk... ...khkckwwDk... ...kkkkkkkkk...')
art('frond','......l....... .....ll....... .mm...l....mm. .llm.l....mll. lm.l..l...l.ml .ll.jml.mj.ll. l...jjj.jj...l ml.lljj.jll.lm l....j..j....l ......jj...... ......j....... .....nnnn.....')
art('berry','...kkkk.kk... .kkmylmkmlkk. kmyllmlmlljlk kmlrolljllrok klljrrllmljrk kjlljlmrolllk kmroljljrrljk kljrrlljjlljk .kjljjljjjjk. ..kkkbkkbkk.. ....kck.kck..')
art('reeds','..b.......b. .cdb......c. .cdb..b..cdb .cdb.cdb.cdb .ccb.cdb.cdb ..l..cdb.ccb m.l..ccb..l. ml.l..l..ll. .mlll.l.ml.m .jmljmljl.ml ..jlljlljll. ...njjnjjn..')
art('cactus','.....GiG.... ....kkkkk... ...kymllk... .G.kmlhljk.. kkkkhlllkkkk kmlkklljkmlk khlljkkklhjk klljkmlkljk. .kkkmllhjk.. ..kylhlljk.. ..kmllljjk.. ...khlljk... ....kkkkk...')
art('clover','...ml.ml... ..mmllmll.. ..lyyyylj.. .ml.llj.ml. mmll.j.mmll llyljnjlyll lylj.n.jlyl .jj..j..jj. ....jn..... ...jn......')
art('shroom','.....kkkk.... ...kkooorkk.. ..koohhorrrk. .koohhorrohrk .kkkkkkkkkkk. ..kkkkhhDk... .korkhhDkkk.. kohorkhkorrk. kkkkkkkhkkkkk ..kwDkhwDkwk. ..kkkkkkkkkk.')
art('arch','....kkkkkk.... ..kkfefefekk.. .kfekkkkkkefk. kfmkk....kkfek kekmk....kmkek kfklk....klkfk kmkk......kkmk klek......kelk kfek......kefk kemk......kmek kkkk......kkkk')
art('prism','......kk..... .....kwIk.... .....kIJk.k.. ..k..kIJkkIk. .kIk.kwJkIJk. .kIJkkIJkIJk. .kwJkIIJkwJk. ..kIJIJJkJk.. ..kkIJJJJkk.. .kBkkkkkkkCk. ..kkkkkkkkk..')
art('breeze','............ .....kkk.... ....kqqqk... .....kkkqk.. .kkkkkkqqk.. kqqqqqqqkkk. .kkkkkkkkqqk ..kqqqqqqqqk ...kkkkkkkk. ....kqqqk... .....kkk....');
art('jarOfWater','..kkkkkkk.. ..kdfffek.. .kkkkkkkkk. kxwxxxxxxqk kqwqqxqqqqk kqqqqqqxqsk kqxqqqqqqsk kqqqlqqqqsk kqqllqqxqsk kqqqlqqqssk .ksssssssk. ..kkkkkkk..');
art('turnEgg','....kkkk.... ..kkgffgkk.. .kgfkkkkfgk. .kfk....kfkk kfk....kfffk kgk.....kfk. kgk......k.. kfk......... .kfk...kkk.. .kgfkkkfgk.. ..kkgffkk... ....kkkk....');
art('heater','....kkk.... ...kAAAk... ...kkkkk... ...kxxxk... ...kofok... ...kxoxk... ...kofok... ...kxoxk... ...kofok... ...kxxxk... ....kkk....')
art('cooler','.kkkkkkkkk. kwwwwwwwwwk kwqwwqwwqwk kwwqwqwqwwk kwwwqqqwwwk kwqqqzqqqwk kwwwqqqwwwk kwwqwqwqwwk kwqwwqwwqwk kDDDDDDDDDk .kkkkkkkkk.')
art('mister','.....kkkk... ....kxqqsk.. ....kxqqsk.. ..kkkkkkkkk. .kgfffffffdk .kxwqqqqqsk .kxqqqqqqsk .kxqqqqqssk .kqqqqqsssk .kgfffffffdk ..kkkkkkkkk.');
art('feeder','kkkkkkkkkkkk kuuuuuuuuuvk kuwfdfdfdfvk kuwdfdfdfdvk .kufdfdfdvk. ..kufdfdvk.. ...kkkkkk... ..kooorrrrk. ..korrrrrbk. ...kkkkkk... ....kfdk.... .....kk.....');
art('crew','...kkkkk... ..kwhwhwhk. .kwhwhwhwhk kwhwhwhwhDk khDhDhDhDCk .kkkkkkkkk. ..k.k.k.k..');
art('incubator','....kkkkk.... ..kkuuuuukk.. .kuwukkkuuvk. .kwukwwhkuvk. kuuukwhhkuuvk kuuukhhfkuuvk kuuuukkkuuuvk kkkkkkkkkkkkk kgffrfffgffdk kdddddddddddk .kkkkkkkkkkk.');
art('shellEgg','....kkk.... ...khwhk... ..khwwhgk.. ..kwwhfgk.. .khwhhhggk. .khfhhggfk. .khhhhhggk. .kghhfhgfk. .kgghhggfk. ..kkgffkk.. ....kkk....')
art('basketTrap','.....kkk..... ...kkdddkk... ..kdkkkkkdk.. .kkkkkkkkkkk. kgffegffegfek kkkkkkkgkkkkk .kfdfkgkfdfk. .kdfdfdfdfdk. .kcdcdcdcdck. ..kkkkkkkkk..')
art('trapMini','.kkkkk. k.....k kgggggk kedededk .kdedk. ..kkk..'.replace('kedededk','kededek'))
art('phone','.kkkkkkk. kcccccccc kqqqqqqqk kqqqmmqqk kqqmllmqk kqqmllmqk kqqqjqqqk kjmjjmjjk kjjjjjjjk kcccgcccc .kkkkkkk.')
art('tick','.......kk ......kwk k....kwk. kk..kwk.. kwkkwk... .kwwk.... ..kk.....')
art('meshTrap','..kkkkkkkkk.. .kvuvuvuvuvk. .kkkkkkkkkkk. .kv.v.v.v.vk. .kuvuvuvuvuk. .kvkkkkkkkvk. .kukaaaaakuk. .kvkaaaaakvk. kgggggggggffk .kkkkkkkkkkk.')
art('boxTrap','.........kkk. ......kkkffk. ...kkkffeekk. kkkffeekkkk.. kffeekkbbkek. kkkkkkbbbkekk kfffefffffffk keeeeekeeeedk kdddkkkkkdddk kkkkkkkkkkkkk')

// Ordering is stable for saves. The first three spots match the Forest map.
const baitKinds=[
 {name:'Worms',young:'Young worm',adult:'Worm',icon:'worm',baby:'worm',tool:'Trowel',gear:'trowel',cost:5,base:'Soil',food:'Leaf litter',water:'Wet',minutes:60,eats:['Frog','Sand lizard','Hedgehog','Newt','Toad','Hermit crab','Axolotl','Slow worm','Stickleback','Perch','Crucian carp','Eel','Shore crab','Beadlet anemone','Shanny','Starfish','Lumpsucker','Bearded dragon'],hint:'Look in the soil around the log.'},
 {name:'Aphids',young:'Aphid nymph',adult:'Aphid',icon:'aphid',baby:'aphid',tool:'Soft brush',gear:'softBrush',cost:6,base:'Compost',food:'Clover',water:'Misted',minutes:30,eats:['Ladybird','Hazel dormouse','Dart frog'],hint:'Check the new leaves for nymphs.'},
 {name:'Flies',young:'Fly larva',adult:'Fly',icon:'blueFly',baby:'larva',tool:'Dip net',gear:'dipNet',cost:8,base:'Coir',food:'Fruit',water:'Damp',minutes:45,eats:['Frog','Sand lizard','Toad','Spider','Gecko','Scorpion','Stickleback','Minnow','Bullhead','Perch','Crucian carp','Arctic char','Chameleon','Bearded dragon','Jerboa'],hint:'Watch for larvae in the shallows.'}
];
const baitCapacity=6,moistSpan=6*3600000,spawnPeriod=8500;
art('scrapBowl',`
....l...r...
...lm..rrg..
..lmgghhrhg.
kkkkkkkkkkkk
kgggggggggdk
.kdgggggdck.
..kdddddck..
...kkkkkk...`);
art('worm','..kkkk....... .kiioik..kkk. kioookokkiook kook.koiioook kook..kooork. .kk....kkkk.. .............')
art('aphid','k...k.... .k.k..... .kkkkkk.. kmkmyymk. kkmmymmlk .kkllmllk .k.kkkkk. k..k..k..')
art('blueFly','.....kkk... ....kwxuk.. ...kwxuk... .kkkxukkkk. krokkkqsqsk kkoksqsqszk .kkzszszzk. ..kkkkkkk.. .k.k..k.k.. k..k...k.k.')
art('larva','..kkkk..... .kghgfkk... khgkkgffkk. kgk..kkfgfk kbk....kkfk .k.......k. ...........')
art('trowel','.........kk. ........kefk .......kefdk ......kefdk. .....kBek... ...kkDBk.... .kkDDCk..... kDDCCCBk.... kDCBBBk..... kCBBkk...... kkkk........')
art('softBrush','..........kk .........kok ........kork .......kork. ......kork.. ....kkgek... ...kgfkk.... ..khfgk..... .kwhhgk..... kwhhgk...... kwhgk....... .kkk........')
art('dipNet','..kkkkkk..... .kggggffk.... kgkkkkkkfk... kkwuwuwkkk... .kuwuwuwkfk.. .kwuwuwk.kfk. ..kwuwuk..kek ..kuwuwk..kdk ...kwuk....kk ...kkuk...... ....kk.......')

// Versioned local save. Times in milliseconds, needs measured in waking hours.
const HR=3600000,DAY=24*HR,KEY='tinyHabitat.v1';
const stock={
 soil:['Soil bag',10,6,'Spread soil to grow plants and hold water.'],
 sand:['Sand bag',10,6,'Four sandy tiles add 2°C. Water drains away.'],
 water:['Water jug',6,8,'Pour on soil, in a dish or in a pond liner.'],
 pond:['Pond liner',15,1,'Needs 2 by 2 tiles. 6 pours fill it for 3 moisture. Two side by side make a large pond in a large tank.'],
 dish:['Water dish',4,1,'Fill with 1 pour for drinking water and 1 moisture.'],
 twigs:['Twigs',6,1,'A little shelter adds 1 cover.'],
 leaves:['Leaf litter',8,1,'Adds 2 cover. Damp soil makes rich humus.'],
 grass:['Grass tuft',8,1,'Plant on soil for 2 greenery.'],
 rock:['Rock',10,1,'Adds 2°C and 1 cover.'],
 moss:['Moss',12,1,'Adds 1 greenery and 1 moisture.'],
 flower:['Primrose',18,1,'A woodland flower. Adds 1 greenery and attracts pollinators.'],
 log:['Log',20,1,'A shady home with 3 cover.'],
 lamp:['Heat lamp',40,1,'Adds 6°C and 2 light. Warms rocks.'],
 lily:['Star lily',16,1,'Glows at night. Adds 2 greenery and counts as a flower.']
};
for(let [id,[name,cost,effects,desc]] of Object.entries(furnishings))stock[id]=[name,cost,1,desc];
Object.assign(stock,{
 coir:['Coir',12,6,'Coconut fibre. Works like soil and stays damp twice as long.'],
 gravel:['Gravel',10,6,'Four tiles take off 2°C. Water drains away.'],
 bark:['Bark chips',10,6,'Every three tiles add 1 cover. Water drains away.']
});
// ---- From the Old Wood.
art('mistbar','.kkkkkkkkkkk. kvvvvvvvvvvvk ktttttttttttk .kAAkkAAkkAk. ..kk..kk..k.. ..w...w...w.. ..x...x...x.. ...w..w...... ...x...x..wx. .x.w.x.w.x... ..w.ww..wwww. ..xxxx..xxx.. .......x.....');
art('bromeliad','...k.....k... ..kmk.k.kmk.. .kkykkokkykk. klkmmogommklk kylkmrrrmklyk kkllmogomllkk jkklmrrrmlkkj jjjjlrrrljjjj kkjklqwqlkjkk ..kjllllljk.. ...klllllk... ....kkkkk....');
art('liana','...kdek.kcdk. ..k.kdekcdmk. .kyk.kdcdlllk kmmmkkcdkkjk. .kjk.kcdk.k.. ..k.kdydk.... ...kdmmmdk.k. .kkdekjkcdkyk kmdek.k.kcmmm lllek....kcjk kjkdek...kcdk .k.kdek.kmcdk ..kykdeklllk. .kmmmkdecjk.. ..kjkkdcdk...');
art('guava','.....kkk..... ...kklllkk... ..kmymllllk.. .kmymyhymmmk. kmmmmmyymymmk klmmmmmjmmmmk kllhyjlmmmmmk .klyylllhyjk. ..kldljlyyk.. ...kkddckk... .....kdck.... .....kdck.... .....kdck.... ......kk.....');
art('orchid','........k.. ...k...kEk. ..kEk.kFJIk .kFJIkjkIk. ..kIkkjkk.. ...k.kjEk.. .k..kjFJIk. klkkkjkIkk. kjjlkjkkllk .kkjjjllkk. .kdddddddk. .kccccccck. ..kkkkkkk..');
art('dunesun','..kAAAAAAAk.. .kBBBBBBBBBk. .kBBBBBBBBBk. ..kgggggggk.. ...khhhhhk... ....kkkkk.... ..f...f...f.. ....f...f.... .f....f....f. ...f.....f... f.....f.....f');
art('sandledge','..kkkkkkkkkkk.... .khhhhhhhhhhhkkk. kggggegggggggeggk kgggggggggegggggk kfffffffffffffffk .kkffeebbbbfeeek. ..kffeebbbbfeeek. ..kffeebbbbfeedk. ..kffedbbbbfeeek. ..kffeebbbbfeeek. .kfffedbbbbfedek. ..kkkkkkkkkkkkk..');
art('aloe','......k...... ..k..kmk..k.. .klkkkmkkklk. .klkmkykmklk. ..klmkmkmlk.. k.kymkmkmlykk jk.klymmykkkj jjkklmymlkkjj kjjjkmmmkjjjk .kkjjlmljjkk. ...kkmmmkk... ...kjjjjjk... ....kkkkk....');
art('saltbush','.....kkk...... ...kklllkkk... ..kmmwllllmk.. .kmwmmmllwmmk. kmmmmmmjmmmmmk klmmmmwlmmmwmk klwmmjllmmmmmk .klljlllljmjk. ..klllljllmk.. ...kkdlldkk... ....kdkkdk....');
art('marigold','.....k...... ....kak..... ...kgggk.k.. ..kagogakak. .kakgggkgggk kgggkakagoga agogajkkgggk kgggkjkklak. .kalkjkklk.. ..kmkjklmk.. ...kljkmk... ..kmmmmmmk.. ...kkllkk...');
sprites.dunesunOff=[...sprites.dunesun.slice(0,3),'..kCCCCCCCk..','...kDDDDDk...','....kkkkk....'];
// A lamp as hot as the desert sun. It goes out at night.
const dunesunLit=()=>clockPhase()!=='Night';
function dunesunArt(x,y){
 if(dunesunLit()){for(let j=0;j<3;j++)alpha(.13,()=>oval(x,y+2,11+j*5,8+j*3,'f'));for(let j=0;j<9;j++)alpha(.3,()=>rect(x-4-j*.7,y-3+j,8+j*1.4,1,'h'));spr('dunesun',x,y-5)}
 else spr('dunesunOff',x,y-9)
}
art('rotlog','.....kkkk......... ..kkkmymlkkkkkkk.. .kffkklmlkfeeeeekk kfeefkkkkeeddeedck kedgefkedddkkddcck kdgkgdkddcddddccck kdefgdkcddckkkcdck kcdddkkdccchhgkccb kkcckkccckkkkkkcbk .kkkkbcckhggfkccbk .kmlkkbbkkkkkkbbk. kmlmkkkkkkkkkkkkk. kkkk..............');
art('hazel','...kkkk.kkk.. .kkmyylkmylk. kmyllljkllmyk kllfgkkklllk. kkkekjkmylkkk kmyykkmyllmyk kllljkkllfgjk .kkjkkdkkkek. ..kkckdkckk.. ....kcdck.... ....kcdck.... .....kcdk.... ....kkkkkk...');
art('honeysuckle','....kk...kkk. .kkkGk.kkhhk. kmykGhkhkwhkk kllkhwwwkkhgk .kkkkhhkkmkk. ..kmyykklylk. .kFkllkjkllkk khFGkkjkkkkhG kwhwhkjkmykwh .khhkkjkyllkk ..kkmykjkklk. .kmyllkjjkk.. .kllkkjkk.... ..kkkjjjkk...');
art('bluebell','.....kkk.... ...kkjjjkk.. ..kJkjkjkJk. .kJIkkjkkIJk .kIIk.kjkIIk kJIkk.kjkkJk kIIkkkjkkJIk kkJkJkjk.kkk ..kkIkjkkk.. .kkk.kjkmlk. kmmlkkjkmllk .kklmkkmlkk. ...kkmlkk... ....kkkk....');
art('tinsheet','....kkkkkkkkkkkk ...kDCBDCBDCBDCk ..kDCBDCBDCBeCBk .kDCBDCBDCBedBk. kDCBDCBDCBDCBk.. kkkkkkkkkkkkkk.. .kbkbbbbbbbkbk.. .kBCkbbbbkBCk... .kABkkkkkkABk... ..kk......kk....');
art('compostheap','......kkkk...... ....kkdclmkk.... ...kdcllcdcdk... ..kcdcdbchhcck.. .kdclcdcdwhdcdk. .kcdmlcbcdccdck. kcdcdcdcecdlmdck kdcbcdoocdcllcdk kcbcdcoecbcdcbck kbcbcbcbcbcbcbbk .kkkkkkkkkkkkkk.');
art('shelffungi','....kkkkkk.... ...kdgffgdk... ...kcdeedbk... .kkkkdccdbk... kghhgkcdckkkk. kefffekckghhgk .kkkkkcdkefffk ...kdcdcbkkkk. .kkkkkdcdbk... kghhhgkcdbk... keffffekcbkk.. .kkkkkkdcbbck. ..kbcbcbbcbck. ..kkkkkkkkkkk.');
art('hazelnut','....kkk.... ..kkmymkk.. .kmylmlymk. kmlkmlmklmk .kkfffffkk. .kfggfffek. .kggfffeek. .kfgffeeek. ..kffeeek.. ...kkeek... .....k.....');
art('sapDrop','....k.... ...kgk... ...kfk... ..kgffk.. ..kfffk.. .kgffffk. .kwfffek. .kgfffek. ..kfeek.. ...kkk...');
