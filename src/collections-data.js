// Season finds, species cards and the old stories.
// ---- Cards. Every species has four, one for each milestone, and shop achievements earn special ones.
// state.cards is absent until the first is earned: {got:{id:when}, news:[ids not opened yet], hatched}. Ids are "Frog:0" or "star:walker".
art('snEgg','....kkkk.... ...kxxxxk... ..kxwxxxxk.. .kxwwxxkxqk. .kxwxxxxxqk. kxxxkxxxxqqk kxxxxxxkxqqk kkwkxxkwkqkk kwkwkkwkwkwk kqxkwkkxqxsk .kqxxxxqqsk. ..kkqqqskk.. ....kkkk....')
art('snCatkin','kkkkkkkkkkkk kccdcccdcccd kkkkckkkckkk ..kgfk.kgfk. ..kfgk.kfgk. ..kgfk.kgfk. ..kfgk.kfgk. ..kgfk.kgfk. ..kfgk.kfgk. ..kgfk..kk.. ..kfgk...... ...kk.......')
art('snPrimrose','...kk..kk... ..khhkkhhk.. ..khhhhhhk.. .kkhhgghhkk. khhhgffghhhk khhhgffghhhk .kkhhgghhkk. kjkhhhhhhkjk kljkhkkhkjlk kmljkkkkjlmk .kjlljjlljk. ..kkkkkkkk..')
art('snBlossom','...kk..kk... ..kFFkkFFk.. ..kEFFFFEk.. .kkFEggEFkk. kFFEgffgEFFk kFFEgffgEFFk .kkFEggEFkk. ..kEFFFFEk.. ..kFFkkFFk.. ...kkjjkk... ...kljjk.... ....kkk.....')
art('snBerry','....kkkk.... ..kkljjlkk.. .kljlkkljlk. .kkjkrrkjkk. krkrrrrrrkrk krrgrrgrrgrk koorrrrrrrrk .korgrrgrrk. .korrrrrrrk. ..korgrgrk.. ...krrrrk... ....kkkk....')
art('snFeather','.........kk. .......kkqk. ......kqzqk. .....kxqqzk. ....kxzqwqk. ...kxqqwzk.. ..kxzqwqqk.. ..kqqwzqk... ..kzwqqk.... ..kwkkk..... .kwk........ kk..........')
art('snPoppy','..kkk..kkk.. .krookkrrrk. krooorrrrrrk krorrkkrrrrk .krrkBBkrrk. krrrkBBkrrrk krrrrkkrrrrk .krrrrrrrrk. ..kkkjjkkk.. .kk.kjk..... kllkkjk..... .kkljjk.....')
art('snClover','..kk...kk... .kmmk.kmmk.. klmmmkmmmlk. kmmylkmylmk. .kmmlylmmk.. ..kkmylkk... .kmmlylmmk.. kmmylkmylmk. klmmmkmmmlk. .kmmkjkmmk.. ..kk.kjkk... ......kjk...')
art('snConker','....kkkk.... ..kkccddkk.. .kccdeeedck. .kcdehedddk. kccdeeddddck kcccddddddck kccccddddcck kbccccccccbk .kbpphhppbk. .kkphhhhpkk. ...kkkkkk...')
art('snAcorn','......kk.... .....kck.... ..kkkkkkkk.. .kcdcdcdcbk. kcdcdcdcdcbk kbbbbbbbbbbk .kkkkkkkkkk. .kfhfeeeedk. .kfhfeeeedk. .kffeeeeddk. ..keeeeddk.. ...kkddkk... .....kk.....')
art('snMaple','.....kk..... ....kggk.... .kk.kfgk.kk. kgfkkfgkkfgk kffgkfgkgffk .kfffgffffk. kkeffgfffekk keffffgffffk .keefffeeek. ..kkeeeekk.. ....kcck.... .....kck....')
art('snKey','.kkk....kkk. kgffk..kffgk kgfffkkfffgk kgeffkkffegk .kgefkkfegk. ..kgekkegk.. ..kkgkkgkk.. ..kllkkllk.. ..klljjllk.. ...kkcckk... ....kcck.... .....kk.....')
art('snCone','.....kk..... ....kddk.... ...kdeedk... ..kckddkck.. ..kdeckedk.. .kckddddkck. .kdeckkcedk. kckdeddedkck kdeckddkcedk .kkddkkddkk. ...kkcckk... .....kk.....')
art('snHolly','..kk....kk.. .kmlk..klmk. kmljjkkjjlmk .kljllllljk. kjlljkkjlljk .kkkkrrkkkk. ..krokkork.. .krorkkrork. .krrkrrkrrk. ..kkkrorkk.. ....krrk.... .....kk.....')
art('snMistletoe','.....kk..... .kk.kjjk.kk. kmlkkjjkklmk kmmlkjjklmmk .kmmljjlmmk. ..kkljjlkk.. .kmlkjjklmk. kmmlkwwklmmk kmlkwwwwklmk .kkkwDwwkkk. ..kwwkkwwk.. ...kk..kk...')
art('snDrop','....kkkk.... ...kjkkjkk.. ..kjk.kkljk. ..kjk.kwwwk. .kjk.kwwwwwk .kjk.kwDwDwk .kjkkkwDwDwk kljkjkkwkwk. kljkjlkkkk.. kljkjlk..... kljjjlk..... .kkkkk......')
art('snSun','.....kk..... ..kkkggkkk.. ..kggggfgk.. .kgggccgfgk. .kggcbbcggk. kggcbdbbcggk kgfcbbdbcggk .kggcbbcggk. .kgfgccgggk. ..kgfggggk.. ..kkkggkkk.. .....kk.....')
art('snFlake','.....s..... ...q.s.q... .s..sss..s. ..s..s..s.. .qqs.s.sqq. ...sssss... .qqs.s.sqq. ..s..s..s.. .s..sss..s. ...q.s.q... .....s.....')
art('smS0','..F.F.. .FFFFF. .FgfgF. FFfgfFF .FFFFF. ..F.F..')
art('smS1','.f.f.f. ..fgf.. fgcccgf .gcbcg. fgcccgf ..fgf.. .f.f.f.')
art('smS2','...o... .o.f.o. .offfo. offeffo .ooeoo. ...c... ...c...')
art('smS3','.s.s.s. ..sqs.. ssqxqss ..sqs.. .s.s.s.')
// Four finds for each season, numbered season*4+i. A find waits on the map until it is picked up, and the next comes FINDDAYS days later.
const FINDDAYS=3,FINDPAY=10,SEASONBOOST=1.5,seasonFinds=[
 ['Blue eggshell','snEgg','From a song thrush. The parents carry the empty shells away, so nobody finds the nest.'],
 ['Hazel catkin','snCatkin','Hazel trees hang these out before their leaves. The wind carries the yellow dust from tree to tree.'],
 ['Primrose','snPrimrose','One of the first flowers of the year. Its name means just that, first rose.'],
 ['Cherry blossom','snBlossom','Cherry trees only flower for a week or two. Then the petals fall like snow.'],
 ['Wild strawberry','snBerry','Much smaller than the ones in shops, and much sweeter. Snails love them too.'],
 ['Jay feather','snFeather','Jays drop their old feathers in summer and grow bright new ones.'],
 ['Poppy','snPoppy','Its seeds can sleep in the soil for years, until somebody digs it over.'],
 ['Lucky clover','snClover','Most clovers have three leaves. Only about one in five thousand has four.'],
 ['Conker','snConker','The seed of a horse chestnut. It grows inside a green, spiky case.'],
 ['Acorn','snAcorn','Jays bury thousands of these every autumn. The ones they forget can grow into oaks.'],
 ['Maple leaf','snMaple','The green fades first. The gold was there all summer, hidden underneath.'],
 ['Sycamore key','snKey','It spins as it falls, so the wind can carry the seeds inside further away.'],
 ['Pine cone','snCone','It opens when the air is dry and closes up when rain is on the way.'],
 ['Holly sprig','snHolly','Only some holly trees have berries. Birds eat them when the ground is frozen.'],
 ['Mistletoe','snMistletoe','It grows high up on other trees. Birds plant it there when they wipe their beaks.'],
 ['Snowdrop','snDrop','It can push up through frozen soil. The tips of its leaves are extra hard.']
];
// Each species that comes to traps has one season when it is easier to find. None is ever locked to it.
const seasonLikes={Frog:0,Toad:0,Newt:0,Ladybird:0,Butterfly:1,Cricket:1,'Sand lizard':1,Firefly:1,Gecko:1,Scorpion:1,Spider:2,Snail:2,Hedgehog:2,Woodlouse:2,'Field mouse':3,Earthworm:3,Axolotl:3,'Hermit crab':3,Stickleback:0,Minnow:1,Bullhead:3,Perch:0,'Crucian carp':1,'Arctic char':3,Eel:2,'Shore crab':2,'Beadlet anemone':1,Shanny:0,Starfish:2,Lumpsucker:0,Seahorse:1,'Stag beetle':1,'Hazel dormouse':2,'Slow worm':0,'Leopard slug':2,'Dart frog':1,'Leaf insect':1,Chameleon:1,'Giant millipede':2,'Bearded dragon':1,Jerboa:1,'Desert beetle':1,Tortoise:0};
// Saves are checked while the script is still loading, so everything validCards needs stays above that point.
const editions=[
 ['Field card','Common','j','m','#dff0c8'],['Keeper card','Uncommon','z','q','#d3eff7'],['Friend card','Rare','d','g','#ffedb8'],['Moonlit card','Moonlit','#2b2f66','#aebcff','#dfe3ff'],['Special card','Special','#6b3a78','I','#f3dff5'],['Kind card','Uncommon','#a8552f','o','#ffe3c9'],['Plant card','Uncommon','#a8446f','F','#ffeaf1'],['Pond card','Uncommon','#2f6f7d','#8fd3e0','#e2f5f3']
];
const starCards=[
 ['home','First home','ribbon','Keep a critter comfortable for its first 24 hours.',s=>+s.awards.includes('Settled in'),1],
 ['walker','Nature walker','map','Find 10 different species.',s=>s.known.length,10],
 ['full','Full field book','book','Find every species in the game.',s=>s.known.length,()=>kinds.length],
 ['paths','Every path','basketTrap','Open five wildlife areas.',()=>areas.filter((_,i)=>areaOpen(i)).length,5],
 ['shelf','Full shelf','bays','Open all six bays on the tank shelf.',s=>s.slots,6],
 ['roam','Room to roam','tankIcon','Give a critter a large tank.',s=>s.tanks.filter(t=>large(t)&&t.pet).length,1],
 ['little','Little ones','shellEgg','Hatch 5 eggs.',s=>s.cards?.hatched||0,5],
 ['wild','Back to the wild','leaf','Release 10 grown critters.',s=>Object.values(s.reserve?.homes||{}).reduce((a,b)=>a+b,0),10],
 ['hero','Wildlife hero','goalList','Finish 3 notices at the nature reserve.',()=>notices.filter(noticeDone).length,3],
 ['moons','Moon collector','moon','Find 5 different Moonlit species.',()=>moonCount(),5],
 ['cosy','Cosy corner','armchair','Reach 5 cosy hearts on the shop floor.',()=>cosyLevel(),5],
 ['town','Town favourite','shop','Reach shop rank 6.',()=>reputation(),6],
 ['spring','Spring days','snBlossom','Find all four spring finds.',s=>seasonGot(0,s),4],
 ['summer','Summer days','snSun','Find all four summer finds.',s=>seasonGot(1,s),4],
 ['autumn','Autumn days','snMaple','Find all four autumn finds.',s=>seasonGot(2,s),4],
 ['winter','Winter days','snFlake','Find all four winter finds.',s=>seasonGot(3,s),4]
];
// Species with several kinds have a card for each of the others, and one for finding all four. New cards go at the end, so numbers never change.
const setCards=keys(breeds).map(k=>{let a=k==='Sand lizard'?'lizard':lowName(k);return ['all '+a.toLowerCase(),'Every '+a,k,'Find all four kinds of '+a+'.',s=>breeds[k].filter(q=>s.sorts?.[q]).length+(s.known.includes(k)?1:0),4]});
// The eight rare plants of the garden, in the order that rare-plants.js grows them. Their cards come last.
const plantIds=['marshMarigold','scabious','basilThyme','globeflower','birdsEye','pasqueflower','springGentian','ladysSlipper'],
plantSet=['rareplants','Rare garden','seedPacket','Bring all eight rare plants into flower. Pressed flowers for your shop come with it.',s=>plantsMet(s),8];
// The eight pond plants. Their cards come after everything older.
const pondIds=['pondweed','crowfoot','duckweed','hornwort','milfoil','waterlily','starwort','bistort'],
pondSet=['pondplants','Full pond','waterlily','Grow all eight pond plants to their full size.',s=>pondIds.filter(k=>s.pond?.got[k]).length,8];
const cardIds=[...kinds.flatMap(k=>[0,1,2,3].map(e=>k+':'+e)),...starCards.map(a=>'star:'+a[0]),...keys(breeds).flatMap((k,i)=>[...breeds[k].map(q=>q+':0'),'star:'+setCards[i][0]]),...plantIds.map(k=>'plant:'+k),'star:rareplants',...pondIds.map(k=>'pond:'+k),'star:pondplants'];
const cardSlots={cardframe:1,goldframe:1,cardstand:1,cardcase:3,cardboard:4};
// ---- Old stories. Two species never come to a trap. A home that matches a story, kept that way for long enough,
// leaves a trail in the Deep wood. Each tank keeps its own count, which waits while the home does not match.
const TALES=14;
const tales={
 'Moss sprite':{title:'The green folk',span:3*DAY,sign:'Green lights are dancing in the Deep wood',light:['m','y'],
  story:'A small green someone visits mossy homes, but only where the floor is spotless. Keep one so for three days.',
  rows:(c,t)=>{let mess=t.chores.filter(j=>['Scoop','Algae','Mould','Weed'].includes(j.name)).length;return [['Moss',c.moss,6,'moss'],['Log',c.log,1,'log'],['Spotless',mess?mess+' to clean':(t.soiling||0)>=25?'Airing':'Yes',!mess&&(t.soiling||0)<25,'brush']]}},
 'Ember drake':{title:'The old fire',span:DAY,sign:'Sparks are drifting over the Deep wood',light:['o','g'],
  story:'Old fire wakes where stones stay hot for a day and a night. It trusts only a keeper that a lizard loves.',
  rows:c=>[['Hot stones',c.rock+c.slab,2,'rock'],['Warmth',c.deg,36,'temp'],[met('Sand lizard')?'Sand lizard':'A basking friend',lizardLove()?'Best friend':'Not yet',lizardLove(),'heart']]}
};
const mythic=k=>redList[k][0]==='FT',talesOpen=()=>state.known.length>=TALES||state.far>4,lizardLove=()=>!!state.log?.['Sand lizard']?.awards.includes('Best friend');
const taleMet=([,n,goal])=>typeof goal==='boolean'?goal:n>=goal,trailOut=()=>keys(tales).find(k=>state.tales?.[k]?.out);
let taleKind='Moss sprite',trailStep=0,trailAt=0;
