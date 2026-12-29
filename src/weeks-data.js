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
 likes:k=>['Woodlouse','Snail','Cricket','Ladybird','Firefly','Spider','Earthworm'].includes(baseOf(k)),
 steps:[['spot','Spot 4 wild minibeasts',SPOTGOAL,'wLadybird'],['shelter','Add 3 hiding places',3,'log'],['finds','Finish 2 hunts',2,'bug']],
 wild:[['Seven-spot ladybird','wLadybird','In winter ladybirds often crowd together in a cool, dry corner.','Ladybird'],['Earwig','wEarwig','The mother guards her eggs and licks them clean.'],['Red mason bee','wBee','She lives alone, and lays her eggs in hollow stems and small holes.','Mason bee']],
 story:['Most bees in Britain live alone. They have no hive, so each mother looks for a small hole of her own.','A bundle of hollow stems is a fine bee hotel. Holes up to 12 mm wide suit them best.'],
 home:'Tie hollow stems in a bundle. Hang it in the sun, at least a metre up.',piece:'bughotel'},
 pond:{name:'Pond Dip',lead:'Meet the animals that need clean ponds.',icon:'wDragon',pic:['sun',1],who:'Water lovers',boost:'Frogs, toads and newts come to traps twice as often.',
 likes:k=>isFish(k)||['Frog','Toad','Newt'].includes(baseOf(k)),
 steps:[['spot','Spot 4 pond animals',SPOTGOAL,'wDragon'],['pours','Pour water 6 times',6,'drop'],['jobs','Tend 6 chores',6,'care']],
 wild:[['Young dragonfly','wDragon','It can live under water for years before it grows wings.'],['Water boatman','wBoatman','A tiny cousin of it is the loudest animal on Earth for its size.'],['Ramshorn snail','wRamshorn','It has red blood, just like yours. Most snails do not.']],
 story:['Thousands of old ponds in Norfolk were filled in to make fields. People call them ghost ponds.','Three were dug out again. Eight kinds of water plant grew from seeds that had waited there for 50 to 150 years.'],
 home:'Ask a grown-up to help you fill an old bowl with rainwater. Add a ramp of stones, so animals can climb out.',piece:'pondtub'}
},themeKeys=keys(weekThemes);
// Earned with a stamp. Laid out like shopPieces, never bought or sold, and they count towards cosy hearts.
const weekPieces={
 flutterhouse:['Butterfly house',0,1,1,1,5,'A snug box on a post.',true],owllamp:['Owl lantern',0,1,1,1,5,'Its eyes glow after dark.'],
 bughotel:['Bug hotel',0,1,2,1,5,'Every room is taken.'],pondtub:['Barrel pond',0,1,2,1,5,'Small, but busy.']
},weekOfPiece=k=>themeKeys.find(t=>weekThemes[t].piece===k);
// What counts as a flower and as a hiding place.
const weekFlowers=['flower','lily','thrift','cotton','heather','clover','thyme','sage','crowfoot'],weekShelter=['twigs','leaves','log','rock','bridge','hut','cave','nest','acorn','tent','pot','stump','caphouse','arch','oldwall','branch','burrow','slab','shell','driftwood','castle','bucket','cork','cobbles','riverstones',...keys(hideouts)];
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
