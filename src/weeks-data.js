// Nature Weeks: the themes, their steps, the wild visitors to spot and the pieces they earn.
// Every fact here is real. Sources are in docs/HISTORY.md, Phase 53, and docs/SOURCES.md has the rules.
// Steps are [what is counted, words, how many, icon]. The first step of every week is the same: spot four wild visitors on the map.
const WEEKPAY=20,SPOTGOAL=4,SPOTDAY=2,WEEKBOOST=2;
const weekThemes={
 butterflies:{name:'Butterfly Days',lead:'Look out for butterflies.',icon:'wPeacock',pic:['sun',0],who:'Butterflies',boost:'Butterflies come to traps twice as often.',
 likes:k=>baseOf(k)==='Butterfly',
 steps:[['spot','Spot 4 wild butterflies',SPOTGOAL,'wPeacock'],['flowers','Plant 3 flowers',3,'flower'],['green','Reach 6 greenery in a tank',6,'grass']],
 wild:[['Peacock','wPeacock','It sleeps through winter in hollow trees and piles of logs.'],['Brimstone','wBrimstone','In winter it hides in ivy, where it looks just like a leaf.'],['Small tortoiseshell','wTortoise','British counts of it have dropped by 86% since 1976.','Tortoise- shell']],
 story:['Since 1976, volunteers in Britain have walked the same paths again and again, counting every butterfly.','They now visit more than 3,000 places. Their counts show that more than half of all British butterflies are falling.'],
 home:'Sit in a sunny spot for ten minutes and count the butterflies you see.',piece:'flutterhouse'},
 night:{name:'Night Watch',lead:'Find out who is awake after dark.',icon:'wOwl',pic:['sun',2,'Night'],who:'Night critters',boost:'Night critters come to traps twice as often.',
 likes:k=>!!profileOf(baseOf(k)).nocturnal,
 steps:[['spot','Spot 4 night animals',SPOTGOAL,'wOwl'],['traps','Check 3 traps',3,'basketTrap'],['photos','Take 2 photos',2,'camera']],
 wild:[['Tawny owl','wOwl','Twit twoo is often two owls. She calls ke-wick, and he hoots back.'],['Red fox','wFox','It can hear a mouse squeak under the snow.'],['Common pipistrelle','wBat','This tiny bat weighs about as much as a 20p coin.','Pipistrelle']],
 story:['Since 1997, volunteers have gone out to count the bats of Britain, at their roosts and on evening walks.','Thanks to them we know there is good news. Common pipistrelles have risen since 1999.'],
 home:'Turn off any outdoor lights you do not need. Bats like the dark.',piece:'owllamp'},
 bugs:{name:'Bug Hotel',lead:'Make room for the smallest neighbours.',icon:'wLadybird',pic:['cloud',2],who:'Minibeasts',boost:'Minibeasts come to traps twice as often.',
 likes:k=>['Woodlouse','Snail','Cricket','Ladybird','Firefly','Spider','Earthworm','Stag beetle','Leopard slug'].includes(baseOf(k)),
 steps:[['spot','Spot 4 wild minibeasts',SPOTGOAL,'wLadybird'],['shelter','Add 3 hiding places',3,'log'],['finds','Forage or catch bait',2,'bug']],
 wild:[['Seven-spot ladybird','wLadybird','In winter ladybirds often crowd together in a cool, dry corner.','Ladybird'],['Earwig','wEarwig','The mother guards her eggs and licks them clean.'],['Red mason bee','wBee','She lives alone, and lays her eggs in hollow stems and small holes.','Mason bee']],
 story:['Most bees in Britain live alone. They have no hive, so each mother looks for a small hole of her own.','A bundle of hollow stems is a fine bee hotel. Holes up to 12 mm wide suit them best.'],
 home:'Tie hollow stems in a bundle. Hang it in the sun, at least a metre up.',piece:'bughotel'},
 pond:{name:'Pond Dip',lead:'Meet the animals that need clean ponds.',icon:'wDragon',pic:['sun',1],who:'Water lovers',boost:'Frogs, toads and newts come to traps twice as often.',
 likes:k=>isFish(k)&&!isSea(k)||['Frog','Toad','Newt'].includes(baseOf(k)),
 steps:[['spot','Spot 4 pond animals',SPOTGOAL,'wDragon'],['pours','Pour water 6 times',6,'drop'],['jobs','Tend 6 chores',6,'care']],
 wild:[['Young dragonfly','wDragon','It can live under water for years before it grows wings.'],['Water boatman','wBoatman','A tiny cousin of it is the loudest animal on Earth for its size.'],['Ramshorn snail','wRamshorn','It has red blood, just like yours. Most snails do not.']],
 story:['Thousands of old ponds in Norfolk were filled in to make fields. People call them ghost ponds.','Three were dug out again. Eight kinds of water plant grew from seeds that had waited there for 50 to 150 years.'],
 home:'Ask a grown-up to help you fill an old bowl with rainwater. Add a ramp of stones, so animals can climb out.',piece:'pondtub'},
 toads:{name:'Toad Patrol',lead:'Help toads get to their pond.',icon:'Toad',pic:['cloud',1,'Night'],who:'Toads',boost:'Toads, frogs and newts come to traps twice as often.',
 likes:k=>['Toad','Frog','Newt'].includes(baseOf(k)),
 steps:[['spot','Spot 4 animals by the road',SPOTGOAL,'wBarnowl'],['trip','Go on 2 toad patrols',2,'Toad'],['shelter','Add 2 hiding places',2,'log']],
 wild:[['Smooth newt','wNewt','It lays its eggs in ponds, but spends most of the year on land.'],['Grass snake','wSnake','When it is frightened, it may pretend to be dead.'],['Barn owl','wBarnowl','It flies almost without a sound, so it can hear the smallest rustle.']],
 story:['In spring, toads walk back to their ponds, and many have to cross a road. Volunteers go out at night to carry them.','In 2025, 280 groups in Britain helped 156,227 toads. Since 1974 they have carried over two million.'],
 home:'Look out for toads on mild, wet spring evenings. Stay off the road, and tell a grown-up.',piece:'toadsign'},
 river:{name:'River Clean-up',lead:'Give a river back to its animals.',icon:'wKing',pic:['sun',0],who:'River life',boost:'Small river fish come to traps twice as often.',need:()=>fishOpen(),
 likes:k=>['Minnow','Bullhead','Stickleback'].includes(baseOf(k)),
 steps:[['spot','Spot 4 river animals',SPOTGOAL,'wKing'],['trip','Clean the river 2 times',2,'tBottle'],['jobs','Tend 6 chores',6,'care']],
 wild:[['Water vole','wVole','It digs its home in the river bank, often with a door under water.'],['Kingfisher','wKing','Every day it eats at least its own weight in fish.'],['Otter','wOtter','It closes its ears and nose when it swims under water.']],
 story:['In two weeks of 2023, volunteers cleaned rivers all over the UK. They filled about 699 bags with rubbish.','They wrote down what they found. Out of every 100 pieces, 71 were plastic.'],
 home:'Take your rubbish home, and carry a bottle that you can fill again.',piece:'riverkit'},
 eels:{name:'Eel Run',lead:'Help young eels up the river.',icon:'Eel',pic:['sun',1],who:'Eels',boost:'Eels come to traps twice as often.',need:()=>fishOpen(),
 likes:k=>baseOf(k)==='Eel',
 steps:[['spot','Spot 4 animals of the river',SPOTGOAL,'wHeron'],['trip','Build 2 eel ramps',2,'Eel'],['pours','Pour water 4 times',4,'drop']],
 wild:[['Grey heron','wHeron','Volunteers have counted its nests every year since 1928.'],['Atlantic salmon','wSalmon','It uses its sense of smell to find the river where it grew up.','Salmon'],['Dipper','wDipper','It walks right under the water of a stream to find insects.']],
 story:['Young eels cross about 5,000 km of ocean to reach our rivers. Then a weir can stop them, because it is too steep to climb.','A small ramp lets them wriggle over. In the Thames, 1,300 volunteers have helped to count and protect them.'],
 home:'Next time you walk by a river, look for a weir. Is there a ramp for eels?',piece:'eelbasket'},
 hedgehogs:{name:'Hedgehog Gaps',lead:'Join up the gardens for hedgehogs.',icon:'Hedgehog',pic:['sun',2,'Night'],who:'Garden critters',boost:'Hedgehogs and field mice come to traps twice as often.',
 likes:k=>['Hedgehog','Field mouse'].includes(baseOf(k)),
 steps:[['spot','Spot 4 garden animals',SPOTGOAL,'wRobin'],['trip','Open up 2 streets',2,'Hedgehog'],['green','Reach 6 greenery in a tank',6,'grass']],
 wild:[['Robin','wRobin','Robins sing in winter too, and so do the females.'],['Wren','wWren','Hardly any other bird in Britain is so loud for its size.'],['Slow worm','wSlow','It is not a worm or a snake. It is a lizard with no legs, and it can blink.']],
 story:['A hedgehog walks about 2 km in a night to find food. A solid fence can shut it out of a whole street of gardens.','A gap 13 cm wide and 13 cm high is enough to let it through. That is too small for nearly all pets.'],
 home:'Ask your family and the neighbours if you can make a gap under the fence.',piece:'hoghouse'}
},themeKeys=keys(weekThemes);
// Earned with a stamp. Laid out like shopPieces, never bought or sold, and they count towards cosy hearts.
const weekPieces={
 flutterhouse:['Butterfly house',0,1,1,1,5,'A snug box on a post.',true],owllamp:['Owl lantern',0,1,1,1,5,'Its eyes glow after dark.'],
 bughotel:['Bug hotel',0,1,2,1,5,'Every room is taken.'],pondtub:['Barrel pond',0,1,2,1,5,'Small, but busy.'],
 toadsign:['Toad sign',0,1,1,1,5,'Please slow down for toads.'],riverkit:['River kit',0,1,2,1,5,'A net, boots and a full sack.',true],
 eelbasket:['Eel basket',0,1,2,1,5,'Somebody is peeping out.',true],hoghouse:['Hedgehog house',0,1,2,1,5,'Dry leaves and a small door.',true]
},weekOfPiece=k=>themeKeys.find(t=>weekThemes[t].piece===k);
// What counts as a flower and as a hiding place.
const weekFlowers=['flower','lily','thrift','cotton','heather','clover','thyme','sage','honeysuckle','bluebell','crowfoot','waterlily','bistort'],weekShelter=['twigs','leaves','log','rotlog','rock','bridge','hut','cave','nest','acorn','tent','pot','stump','caphouse','arch','oldwall','branch','burrow','slab','shell','driftwood','castle','bucket','cork','cobbles','riverstones',...keys(hideouts)];
// The wild visitors. None of them can be caught.
art('wPeacock','......k...k...... .kkk...k.k...kkk. krrrkk..k..kkrrrk krhrrrkkckkrrrhrk khshrrrkckrrrhshk krhrrrrkckrrrrhrk .kbrrrrkckrrrrbk. ..kkrrkkckkrrkk.. .krrrrkkckkrrrrk. .krhsrk.k.krshrk. .kbrrk.....krrbk. ..kkk.......kkk..')
art('wBrimstone','......k...k...... .kkk...k.k...kkk. kyyykk..k..kkyyyk kyyyyykkCkkyyyyyk kyfyyyykCkyyyyfyk kyyyyyykCkyyyyyyk .kmyyyykCkyyyymk. ..kkyykkCkkyykk.. .kyyyykkCkkyyyyk. .kyyfyk.k.kyfyyk. .kmyyk.....kyymk. ..kkk.......kkk..')
art('wTortoise','......k...k...... .kkk...k.k...kkk. keeekk..k..kkeeek kegeeekkckkeeegek kgbgeeekckeeegbgk kegeeeekckeeeegek .kseeeekckeeeesk. ..kkeekkckkeekk.. .keeeekkckkeeeek. .kegbek.k.kebgek. .kseek.....keesk. ..kkk.......kkk..')
art('wOwl','..kkkkkkkkk.. .keeeeeeeeek. keDDDeeeDDDek kDwwDDeDDwwDk kDwkkDeDkkwDk kDkkkDgDkkkDk keDDDefeDDDek kdeeededeeedk kdDeDeDeDeDdk kddeDeeeDeddk kddDeDDDeDddk .kddeeeeeddk. ..kkgkkkgkk..')
art('wFox','kk...........kk kbk.........kbk kebkkkkkkkkkbek keeeeeeeeeeeeek keeffeeeeeffeek keeeeeeeeeeeeek kwekkeeeeekkewk kwwkkeeeeekkwwk .kwwweeeeewwwk. ..kwwwwewwwwk.. ...kkwwkwwkk... .....kkkkk.....')
art('wBat','........k.k........ .kkk...kdkdk...kkk. kBBBkkkkdddkkkkBBBk kBABBBkdddddkBBBABk kBABABkkwdwkkBABABk kBABABBkdddkBBABABk kBkBABBkdddkBBABkBk .k.kBkBkdddkBkBk.k. ....k.k.kdk.k.k.... .........k.........')
art('wLadybird','...k.....k... ....kkkkk.... ...kwkkkwk... ..kkkkkkkkk.. .kroorkroork. kroorrkrroork krrkkrkrkkrrk krrkkrkrkkrrk krrrrrkrrrrrk kokkrrkrrkkok .kkkrrkrrkkk. ..krrrkrrrk.. ...kkkkkkk...')
art('wBoatman','.....kkkkkkk..... ....kwkfffkwk.... ....kkfffffkk.... k..kdedekededk..k kkkkededkdedekkkk .kkkdedekededkkk. ...kededkdedek... ...kdedekededk... ....kdedkdedk.... .....kdekedk..... ......kkkkk......')
art('wEarwig','...............k....k kk..............k..k. kek...kkkkkkkkkkkkkk. .kekkkcdcdcdkeeekfffk ..kdkccdcdcdkeeekfkfk .kekkkcdcdcdkeeekfffk kek...kkkkkkkkkkkkkk. kk.....k..k..k..k.... ......k...k...k..k...')
art('wBee','.....kkkk........ ....kxwwxk....... ....kxwwxxk...k.k .....kxwxxk..k.k. ...kkkkkkkkkkkk.. ..keekdekdkffffk. .keeekdekdkfffkkk .keeekdekdkffkwkk .kceekcdkckefffkk ..kcckcdkckeeek.. ...kkkkkkkkkkk... ....k..k..k......')
art('wDragon','.......k..k..k........ ......kk..kk..kk..kkk. ..kkkkkkkkkkkkkkkkrok. kkjjljjljjkmmkmmklllk. ..kjljjljjkjjkjjkllmlk kkjjljjljjkmmkmmklllk. ..kkkkkkkkkkkkkkkkrok. ......kk..kk..kk..kkk. .......k..k..k........')
art('wRamshorn','....kkkkkkk...... ..kkccdddcckk.... .kcdddkkkdddck... kcddkkcckkddck... kcdkccddckkddck.. kcdkcdkkdckddck.. kcdkccdddckddck.. kcddkkccckddckk.k .kcdddkkkdddckrrk ..kkccdddccckrrkk .krrkkkkkkkkrrrk. ..kkkkkkkkkkkkk..')
art('wNewt','................kkkk.. kkk....kkkkkkkkkfeekk. kfekkkkfefeefefeekwek. .kfefeefeekeekeefekkek ..kkeeekeeeekeeeeeeeik ....kkoooooooooookkkk. ......kkekkkkkkek..... .......kkk....kkk.....')
art('wSnake','............kkkk.. ...........kjjjkk. ...........kykjjkr ...........kyyjkk. .....kkkkkk.kyjk.. ...kkjjjjjjkkjjk.. ..kjjkkjkkjjjjk... .kjjk....kkjjk.... .kjjkkkkkkkjjjkk.. .kjkjjkjjkjjkjjjk. ..kjjjjjjjjjjjjkjk ...kkkkkkkkkkkkkkk')
art('wBarnowl','....kkkkkkk.... ..kkfffffffkk.. .kffwwwfwwwffk. .kfwwwwwwwwwfk. .kfwkkwwwkkwfk. .kfwkkwwwkkwfk. .kfwwwwiwwwwfk. ..kfwwwiwwwfk.. ..kgfwwwwwfgk.. .kgfgwwwwwgfgk. .kfgfwwDwwfgfk. .kgfgwDwDwgfgk. ..kgfwwwwwfgk.. ...kkkgkgkkk...')
art('wVole','......kkk........... ...kkkcdckkkk....... ..kdddkkdddddkkk.... .kddddddddddddddk... .kdkkddddddddddddk.. kidkkdddddcddddddk.. kiddddddddcdddddcdkk .keedddddcddddddcdkc ..keeeedddddddddckk. ...kkkikikkkikikk...')
art('wKing','.......kkkkk...... ......ktttttk..... .....ktstststk.... kkkkkktkkttttk.... kbbbbbkkkooetsk... .kkkkkkkwwoessk... .....koooeetssk... .....kooooettssk.. .....koooooettsk.. ......kooooettssk. .......kkoooktsk.. .........kkkkkk...')
art('wOtter','..kk.......kk.. .kddkkkkkkkddk. .kcdddddddddck. ..kdddddddddk.. .kddkkdddkkddk. .kddkwdddwkddk. .kdddddkdddddk. .kddffkkkffddk. kwkffffkffffkwk .kkffffkffffkk. kw.kfffffffk.wk ....kkkkkkk....')
art('wHeron','......kkkk........ .....kDDDkkk...... kkkkkkwkDDkkkk.... kfgggkwwwwk....... .kkkkkkkwwk....... ......kwwDk....... ......kwDk........ .....kwwDk........ .....kwDDkkkkk.... .....kwDDCCCCCkk.. ......kDDCCCCBCCk. .......kkCCBBCCAk. .........kkkkkkk.. ..........k.k..... ..........k.k..... .........kk.kk....')
art('wSalmon','........kk.......... .......kBBk.......kk ..kkkkkkBBkkkkk..kBk .kCCCCBCCCBCCCCkkBCk kCkwCCCBCCCBCCCCCCk. kCkkDDDDCDDDDCDDCCk. .kiDDDDDDDDDDDDkkCCk ..kkwwwwwwwwkkk..kBk ....kkkkkkkk......kk ......kCk...........')
art('wDipper','........kkkk.... .......kccccck.. ......kccwkcckk. ......kccckkcckb kk...kkccwwwwkk. kbkkkccccwwwwwk. .kbbccccccwwwwk. ..kbbbcccccwwek. ...kbbbccccceek. ....kkbbbcceek.. ......kkkkkkk... .......k..k.....')
art('wWren','kkk............ kdck...kkkk.... .kdck.kdedddk.. .kcdkkkddffffk. ..kdcddddkwddkk ..kcdcdddkkdkgk ..kdcdcddddfkk. ..kcdcdcddffk.. ...kdcddeffk... ....kkeeffk.... ......kkkk..... ......k..k.....')
art('wSlow','.............kkkk.. ............kggeek. ...........kggkgek. .kk........kgegggk. kfkk....kkkkggkkk.. kfffk.kkgggkggk.... .kkffkkgeeggggk.... ...kfgggkkegek..... ....kkek..kkk......')
art('wRobin','.....kkkkk..... ....kdddddk.... ...kdoookddkk.. kkkkoookkoddk.. kgkkooowkooddk. .kkoooooooodddk ..koooooooddddk ..kooooooddddkk ..kwoooowdddkdk ...kwwwwwwdkkdk ....kkwwwkkk.kk ......k.k......')
art('tBottle','..kkk.. ..kqk.. ..kkk.. .kxxsk. .kxwsk. .kqqqk. .kqwqk. .kqqqk. .kxwsk. .kxssk. .kkkkk.')
art('tCan','.kkkkk. kDDDDDk kkkkkkk korrrrk kowwrrk kowwrrk korrrrk kkkkkkk kDDDDDk .kkkkk.')
art('tCup','....kk.. ....ko.. .kkkkkk. kwwwwwwk .kwDDwk. .kjjjjk. .kjjjjk. ..kwDk.. ..kwDk.. ..kkkk..')
art('tBag','..k...k.. .kwk.kDk. .kwwkwDk. kwwwwwwDk kwxwwwDDk kwwwxwwDk kwwwwwDDk .kwDwwDk. ..kkkkk..')
art('tTyre','...kkkkk... .kkAAAAAkk. .kABBBBBAk. kABkkkkkBAk kABkssskBAk kABksqskBAk kABkssskBAk kABkkkkkBAk .kABBBBBAk. .kkAAAAAkk. ...kkkkk...')
art('tDuck','....kkkk........ ...kjjljk....... kkkkjkjjk....... kggkjjjjk.....k. .kkkkwwwk...kkCk ...kccccckkkkCDk ...kccccCCDDCCDk ...kcccCDDDDDDk. ....kkDDDDDDkk.. ......kkkkkk....')
