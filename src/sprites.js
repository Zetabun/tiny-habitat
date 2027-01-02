// Pixel art for critters and props, their closed eyes, and which critters come in kinds.
const sprites={};
function art(id,str){sprites[id]=str.trim().split(/\s+/)}
const spriteBlocks=new WeakMap();
function blocksFor(rows){let a=spriteBlocks.get(rows);if(!a)spriteBlocks.set(rows,a={width:Math.max(...rows.map(row=>row.length)),list:blocksOf(rows)});return a}
function spr(id,x,y,size=1,flip=false,swap={}){
 const rows=sprites[id];if(!rows)return;
 let known=blocksFor(rows),width=known.width;x=round(x-width*size/2);y=round(y-rows.length*size/2);
 if(joins(size)){for(let [i,j,n,m,k] of known.list)rect(x+(flip?width-i-n:i)*size,y+j*size,n*size,m*size,swap[k]||k);return}
 rows.forEach((row,j)=>{for(let i=0;i<row.length;i++){let k=row[i];if(k!=='.')rect(x+(flip?width-i-1:i)*size,y+j*size,size,size,swap[k]||k)}})
}
art('coin','...kkkkk... ..kghhhgk.. .khgffffgk. kghffdffefk khffddffefk kgffdddfefk kgfffdffefk kgffffffeek .kgffffeek. ..keeeeek.. ...kkkkk...')
art('gear','....kkk.... .kk.kDk.kk. kDCkkCkkCBk kCCCCCCCCBk .kCCkkkCCk. .kCkgffkCk. kkCkfeekCkk kDCkfeekCBk kkCkeedkCkk .kCCkkkCBk. kCCCCCCCBBk kCBkkCkkBBk .kk.kkk.kk.')
art('sound','.....kk.... ....kgk..k. kkkkhfk...k kffhhfk.k.k kfghffk..kk kfghffk..kk kfgfffk..kk keeeefk.k.k kkkkeek...k ....kek..k. .....kk....')
art('heart','.kkk...kkk. kiiokkkoork kipoooooork kpooooooork .kooooorrk. ..kooorrk.. ...korrk... ....kkk....')
art('drop','....kk..... ....kqk.... ...kwqk.... ...kwqqk... ..kxwqqk... ..kwqqqsk.. .kxwqqqssk. .kxqqqqszk. .kqxqqsszk. ..ksssszk.. ...kkkkk...')
art('leaf','kkk........ kymkkk..... kmymllkk... .kmymlllk.. .kllymlllk. .kllljmlljk ..kllljmljk ..kkllljjk. ....kkkjjk. .......kkck .........kk')
art('book','.kkkkkkkkkk. kzkttttttttk kzkvtttttttk kzktghhhhgtk kzktghjhhgtk kzktgjmjhgtk kzktghjhhgtk kzktghhhhgtk kzkttttttttk kzkttttttrtk kakaaaaaarak kwwwwwwwwrDk .kDDDDDDDrDk ..kkkkkkkrk.')
art('map','kkkk.kkkk.kkk kmmmkhhhhkmmk kmmmkhhrhkmmk kmlmkhrrrkqmk kmmmkhhrhkqqk kmmlkhhchkmqk kqmmkhchhkmqk kqqmkchhhkmmk kmqmkhhhhkmlk kkkkkhhhhkkkk ....kkkkkk...')
art('tankIcon','kkkkkkkkkkkkk kfffffffffffk kkkkkkkkkkkkk kuxxxxxxxxxxk kxwxxxxxxmxxk kxxxxxxxmmxxk kxxxxmxxxmxxk kllmlmllmlllk kdcddddcdddck kkkkkkkkkkkkk')
art('armchair','..kkkkkkkk.. .kttttttttk. .ktvttttvtk. .kttttttttk. kkkttttttkkk ktkvvvvvvktk ktkvvvvvvktk kttttttttttk kaaaaaaaaaak kkkkkkkkkkkk .kk......kk.')
art('goalList','...kkkkkk... .kkkeeeekkk. .kwwkkkkwwk. .kwwwwwwwwk. .kwlwbbbbwk. .klwwwwwwwk. .kwwwwwwwwk. .kwlwbbbbwk. .klwwwwwwwk. .kwwwwwwwwk. .kkkkkkkkkk.')
art('graphIcon','kkkkkkkkkkkk kwwwwwwwwwwk kwwwwwwwwjwk kwwwwwwwjwwk kwwwwjjjwwwk kwwwjwwwwwwk kwjjwwwwwwwk kwwwwwwwwwwk kiiiiiiiiiik kkkkkkkkkkkk')
art('till','....kkkkk.... ....kuuuk.... ....kkkkk.... ..kkkkkkkkk.. .kehehehehek. .keeeeeeeeek. kkkkkkkkkkkkk kddddddddddck kddddkgkdddck kccccccccccck kkkkkkkkkkkkk')
art('caller','...kkkkk... ..krrrrrk.. .krrrrrrrk. .kcpppppck. .kpkpppkpk. .kpppppppk. ..kpprppk.. ...kkkkk... ..ktttttk.. .ktttwtttk. .kkkkkkkkk.')
art('clockIcon','...kkkkk... .kkwwwwwkk. .kwwwkwwwk. kwwwwkwwwwk kwwwwkwwwwk kwwwwkkkwwk kwwwwwwwwwk kwwwwwwwwwk .kwwwwwwwk. .kkwwwwwkk. ...kkkkk...')
art('shop','..kkkkkkkkkk.. .kffffffffffk. .kkkkkkkkkkkk. kttwwttwwttwwk kttwwttwwttwwk kaaDDaaDDaaDDk .kkkkkkkkkkkk. .kwwwwwwwkkkk. .kwkkkkkwkcck. .kwkxxqkwkcgk. .kwkxqqkwkcck. .kDkkkkkDkcck. kkkkkkkkkkkkkk')
art('crate','....kk..kk.... ...kymkkmlkk.. ..kkmlklmjkrk. .klmkljkljkork kkkkkkkkkkkkkk khffffffffffek kkekkkkkkkkekk kfekeeeeeekedk kfekkkkkkkkedk kfekddddddkedk kkekkkkkkkkekk kkkkkkkkkkkkkk')
art('care','...kk...kk... ..kiokkkook.. ..kooooorrk.. ...kooorrk... ....korrk.... .kkkkkrkkkkk. kvuuuuuuuuvtk kvttttttttttk .kvtttwtttak. .kttttttttak. ..kaaaaaaak.. ...kkkkkkk...')
art('bays','kkkkkkkkkkkkk kxwxxxkxxxwxk kxxmxxkxqqxxk kllmmlkffgffk kkkkkkkkkkkkk keeeeeeeeeeek kkkkkkkkkkkkk kxxxxxxxwxxxk kxmxxmxxxxjxk kjjlljjlljjjk kkkkkkkkkkkkk')
art('lock','...kkkkk... ..kwDDCBk.. ..kDkkkBk.. ..kCk.kBk.. .kkkkkkkkk. khggggggfek kgggkkkffek kgggkkkffek kgffgkfffek kgfffkffeek .kfffffeek. ..kkkkkkk..')
art('soil','...kkk.kkk.. ..kbcbkbcbk. .kkcbbbcbbkk khhkkkkkkpHk kkwhhhppHHkk .kwhpppppHk. .kwjjjjjjHk. kwhjljmmjpHk kwpjlmmljpHk kwpjjjjjjpHk kppppppppHHk .kkkkkkkkkk.')
art('water','...kkkkkkk.. ..kwuuuuuuk. kkkkxxxxxk.. k.kkwxqqsk.. k..kwqqqsk.. k.kwxqqqqsk. kkkwqqqqqsk. .kkxqqqqqsk. ..kxqqqqssk. ...ksssssk.. ...kkkkkkk..')
art('twigs','.........kk.... .kk.....kedk.k. kedk...kedk.kfk kcedk.kedkkked. .kcedkedkkedck. ..kcefedkedkk.. ...kfeedcdk.... .kkfedkcedckkk. kfeedckkcedddek kedckk..kkccckk .kkk......kkk..')
art('leaves','....kkk....... ...kgfek.kkk.. .kkkgfdekfgfk. kffkfedkfgedk. kgfekdkkfedckk kfeedkkgkdckfk .kedkkgfekkfgk ..kkkgfeedkfek .kookfeedkkedk krookkddkokkk. .krrrkkkroorrk ..kkkk..krrrk. .........kkk..')
art('grass','...m......m.. .m.lm..y.ml.. .ml.l.ym.l..m ..ll.ml.ll.ml j.jl.ml.lj.l. jl.jlll.lj.lj .jljlljlljlj. .jjljjljjjj.. ..njjjnjjnn..')
art('rock','.....kkkkk.... ...kkDDDDCkk.. ..kDwDDDCCCBk. ..kDDDCCCCCBk. .kDDCCCCCBBBAk .kDCCCBBCBBBAk kDCCBCBBBBBAAk kCCBBBBBBAAAAk kCBBBBAABBAAAk .kBAAAAAAAAAk. ..kkkkkkkkkk..')
art('moss','....jjjj...... ..jjmyymjjj... .jmyymmlmymjj. jmymllmmyymmlj jmmllmmmmmllmj jlmmlllmllmmlj jllyllllllyllj .jljjllljjjlj. ..aaajjjaaaa..')
art('flower','...hgg...... ..hgegg.hgg. ...ggg.hgegg ....l...ggg. .hgg.l..l... hgegg.l.l... .ggg.jl.lj.. ..l.jml.lmj. .jjlmmllmmlj jlmlljlljmml jjlljjjjllj. .njjj.njjn..')
// Small growth on a log.
art('sprig','..........b. .b....b..eb. beb..bebeb.. .beb..bfb... ..bebbeb..bb ...bffbbbeeb ....bfeddbb. ...bedbbb... ..bedb...... ..bbb.......')
art('tuft','.....y..m... ..y.ml.ml.y. .mlymlymllm. mlmlmmlmllml jlljlmljljlj .jjljjljjjj. ..nnjnnjnn..')
art('log','...kkkkkk.... .kkeeedeekk.. kfeddeddekkk. kedcdddckffdk kddddcdkffefk kdcddddkfeefk kcddccckdffdk .kkccbbckkkk. ...kkkkkkk...')
art('moonlamp',`
 kkkkkkkkkkkkkkk
 kCDDDDDDDDDDCBk
 kkkkkkkkkkkkkkk
 ..kk.......kk..
 .kkxxxxxxxxxkk.
 .kxwwwwwwxxxsk.
 .kqxxxxxxxxssk.
 ..kkqsssssskk..
 ....kkkkkkk....`);
art('lamp','......kk...... .....kBBk..... .....kCAk..... ....kkkkkk.... ...ktvtttak... ..kvuvtttaak.. .kvuvtttttaak. .kvvttttttaak. kttttttttaaaak kkkkkkkkkkkkkk .kghhwwwhhggk. ..kkghwwhgkk.. ....kkkkkk....')
art('dish','...kkkkkkkk... .kkwwDDDDDDkk. kwDsssssssssDk kDsqxxxxqqqsDk kDsqqxwqqqqsCk kDCsssssssssCk kCDDDDDDDDCCBk .kBCCCCCCBBBk. ..kkBBBBBBkk.. ....kkkkkk....')
art('dishHalf','...kkkkkkkk... .kkwwDDDDDDkk. kwDBBBBBBBBBDk kDBBBBBBBBBBDk kDBsqxwqqqsBCk kDCsssssssssCk kCDDDDDDDDCCBk .kBCCCCCCBBBk. ..kkBBBBBBkk.. ....kkkkkk....')
art('dishLow','...kkkkkkkk... .kkwwDDDDDDkk. kwDBBBBBBBBBDk kDBBBBBBBBBBDk kDBBBBBBBBBBCk kDCCsqxqsCCCCk kCDDDDDDDDCCBk .kBCCCCCCBBBk. ..kkBBBBBBkk.. ....kkkkkk....')
art('pond','...kCCkkDDk.. .kDkkxxqkkCk. kCkxwxqqqqkDk kkqxxqqmmqskk kDkqqqqjmsskk kCCkssssszkBk .kkCkkkkkkBk. ...kkBBkkk...')
art('sand','...kkkkkk... ..khghhggk.. .khhgghggfk. kggkkkkkkfek kkhggggffekk .kgggggggek. .khwwwwwwek. kggwwddwwfek kggwdeeddfek kggwwwwwwfek kfgggggffeek .kkkkkkkkkk.')
art('sun','.....e..... .e...e...e. ..e.....e.. ....fff.... ...fhggf... ee.fggfe.ee ...fgffe... ....fee.... ..e.....e.. .e...e...e. .....e.....')
art('temp','...kkk... ..kwwwk.. ..kwkwk.. ..kwrwk.. ..kwrwk.. ..kwrwk.. .kwrrrwk. .kworrwk. .kwrrrwk. ..kkkkk..')
art('brush','.........kkk ........kffk .......kfek. ......kfek.. ..kk.kfek... .kttkkek.... ktvttkk..... kwktttk..... .kwkttak.... ..kwkakk.... ...kkk......')
art('food','...jj..jj... ..jmmjjmmj.. .jmymlmymlj. kkkkkkkkkkkk kgffffffffdk .kfeeeeeedk. .kkeeeeddkk. ..kkkkkkkk..')
art('cardIcon','..kkkkkkk... ..kqqqqqqkk. ..kqkkkkqkqk ..kqkmmkqkqk ..kqkmmkqkqk ..kqkkkkqkqk ..kqqqqqqkqk ..kqwwwwqkqk ..kqwwwqqkqk ..kkkkkkkkqk ...kqqqqqqqk ...kkkkkkkkk')
art('jarIcon','..kkkkkkk.. ..kdfffek.. .kkkkkkkkk. kxxwwxxxxqk kxwqiiqxxqk kxwirriqxqk kxxqiiqggqk kxqqqqgfggk kqqggqqggqk kkqqqqqqqkk .kkkkkkkkk.')
art('moonIcon','...kkkkk... ..kbbbbbkk. .kbbnnkkbk. kbbnkyykkbk kbnkyykbnbk kbnkyykbbbk kbnkyyykkbk kbbnkyyykbk .kbbnkkkbk. ..kbbbbbk.. ...kkkkk...')
art('badgeIcon','...kkkkk... .kkyyymmkk. .kyyllllmk. kyylwwwllmk kylwwllwlmk kmlwllllljk kmlwwllwljk kmmlwwwlljk .kmmlllljk. .kkmmjjjkk. ...kkkkk...')
art('keeper','............kk...kk.............. ...........kyyk.kmmk............. ..........kyymmkmmllk............ ..........kkmmmhlllhkk........... .........khhhhljlhhgggk.......... ........khhehhhjhhgggggk......... .......khhhhhhejhgggggggk........ .......khhhhhhhhhgggggggkk....... ......khhhhhhhhhhggggwwgwwk...... ......khhhhhhhhhggggwwwwwwwk..... ......khhhhhhhhhhgggwwwffwwk..... ....kkkmmmmmmmmmmmmmmwfffwkkk.... ..kkhhhjjjjjjjjjjjjjwwwffwwggkk.. .khhhhhhhhhhhhhhhhhhwwwwwwwhhggk. kghhhhhhhhhhhhhhfffffwwfwwfffgggk .kggghhhhhhhfffffffffffffffffffk. ..kkggggggggfffffffffffffffffkk.. ....kcccgggggggffffffffffcckk.... ...kcccccccccccppppccccccccbk.... ...kcccccccccpppppppccccppbbk.... ...kcccccccppppppppppccbppbbk.... ...kccccccpppppppppppbbbppbbbk... ...kccccccppppppppppppbbpppbbk... ...kcccccpppppppppppppppppHbbk... ..kcccccpppppppppppppppppHbbbk... ..kcccccpppiiippppppppiiiHbbbbk.. ..kcccccpppiiippppppppiiiHbbbbk.. ..kccccccppppppppbppbpppHbbbbbk.. ..kcccccbbppppppppbbppHHbbbbbk... ...kcccbbbkppppppppppHHbbbbbbk... ...kcbbbbbkkHHHHHHHHkkbbbbbbbk... ...kbbbbbbbbkkkkkkkkbbbbbbbbbk... ....kbbbbkkwmmmjjjjllwkkbbbbk.... .....kkkkjhwwmmjgjlllwDakkkk..... ......kkjlhjjjmjejlljaDaakk...... ......kkjlhjjjjjjjjjjaDaakk...... ......kkjlhjjjjjjjjjjaDaakk...... ......kkjlhwwwwwwwwwwwDaakk...... .......kkkkkkkkkkkkkkkkkkk.......')
art('Woodlouse','.................k..k .....kkkkkkk....k..k. ...kkDDkDDkDkkkkkkkk. ..kDDCCkCCkCCkDkCCCCk .kDCCCkCCCkCCkCkCwkCk .kCCBBkCBBkCBkCBCkkCk kDCBBkBBBkBBkBBkBCCik kCBBAkBBAkBBkBAkBBBBk kBBAkBAAkBAAkAAkkBBk. .kAAkAAAkAAkAAkkkkk.. ..kkkkkkkkkkkkkk..... ..k.kk.kk.kk.kk......')
art('Snail','............kkk.kkk ....kkkkk...kpk.kpk ..kkggffekk.kkk.kkk .kggfeeeedk..kk.kk. .kgfekkkeedk.kppppk kgfekffkkedk.kppppk kffekfekkedkkppwkpk kfeekkekkedkkppkkpk kfeedkkkeddkpppppik .kedddddddckpppkkpk .kkccccccckkppppppk kpphhhhhhhpppppppk. khhhhhhhhhhhhhhkk.. .kkkkkkkkkkkkkk....')
art('Cricket','.................kk.k. ................k..k.k ......kk.......k..k... .....kymk....kkkkkkk.. .....kmmlk..kyymmmmmk. ....kmlklkkkymmmmwkmmk ....kmkkllyymkmmmkkmmk ...kmlkkmmlllkmmmmmiik ...klkmmllllkkllmmmmmk kkkljkllljjjjkkllllkk. klkjkkjjjjkkkkkkkkk... kkkjkkkkkkjk.kjk...... ..kjjk..kjk...kjk..... ...kkk..kkk...kkk.....')
art('Ladybird','................k..k. .....kkkkkkk....k.k.. ...kkpoorkorrkk.kkkk. ..kpoooorkorrrkkBAAAk .kpokkorrkrkkrkBAwkAk .koookkorkrkkrkAAkkAk kpooorrrrkrrrrkAAAAAk korrkkrrkkrrrrrkAAAik korrkkrrkkrkkrrkkAAk. .krrrrrrkrrkkrkkkkk.. ..kkrrrrkrrrrkk...... ....kkkkkkkkk........ ....kk..kk..kk.......')
art('Frog','...kkkk.....kkkk... ..kyyyykkkkkyyyyk.. .kymwwmmmmmmywwmmk. .kmmwkkmmmmmwkkmlk. .kmmwkkmmlmmwkkmlk. kmmmmmmmmmmmmmmmmlk kmiimkmmmmmmmkmiilk .klmmmkkkkkkkmmmlk. ..kjllhwwwwwhlljk.. .kmljlhwwwwwhljmlk. kmmljlhwwwwwhljmllk kllljjhhhhhhhjjlllk .kjjmmjjjjjjjmmjjk. ..kkmmkk...kkmmkk..')
art('Sand lizard','............kkkkkk.... ...........kgggggfkk.. ..........kgghggggfkk. ..........kggwkggggfk. kk.......kgfgkkgggffk. kfk..kkkkkgfgggggfiik. kfgkkggdggdgfffkkkkkk. .kfggdggdgfdffhhhkk... .kefgffdffdffehhkkkk.. ..kkfffefffehhkkfffkk. ....kkhhhhhhkkk.kkkfk. ....kffkkkkffk....kk.. ....ffk..kffk......... ....kk...kkk..........')
art('Butterfly','......k.....k...... .kkk...k...k...kkk. kfffkk..k.k..kkfffk kfwfgfkkkkkkkfgfwfk kfggggkccccckggggfk kegyggkwkckwkggygek kegygekickcikegygek .kkeeeekccckeeeekk. .kfgffekccckeffgfk. .kfwgfkkbbbkkfgwfk. .kefgk.kbbbk.kgfek. ..kkk...kkk...kkk..')
art('Butterfly rest','......k.....k...... .......k...k....... ....kk..k.k..kk.... ...kfgkkkkkkkgfk... ...kfgkccccckgfk... ...kegkwkckwkgek... ...kegkickcikgek... ....kekkccckkek.... ....kfgkccckgfk.... ....kffkbbbkffk.... .....kkkbbbkkk..... ........kkk........')
art('Hedgehog','.....k..k..k........ ...k.kk.kk.kk....... ...kkekkekkekk...... .kkekdekdekdekk..... ..kdekdckdekdkkkkk.. kkkcdekdekdkkhhwwhk. .kdekcdekckkpphhhhk. kkcdekdckdkphwkhhhkk .kkcdekdekdkhkkhhhkk .kdekcdkcdkkhhhhhhhk ..kkcdkckdkhiihhhkk. ...kkkkkkkkkhhhkk... ....kpk...kpkkkk....')
art('Newt','......kk..kk.......... .kk..kvukkvukkk....... kvuk.kvtkvtkvtkkkkk... kvtukkttvttvttkCCCCkk. ktvtkCCCCCCCCCCCCCCCCk .kttBCCACCCACCBCCwkCCk ..ktBBBBABBBBABBBkkCCk ...kkBBBBBABBBBBBBBiik ....kkffoffofffooffffk .....kBBkooookBBkkkkk. ....kBBk.kkkkkBBk..... ....kkkk.....kkkk.....')
art('Firefly','.................k..k. ................k..k.. ......kkkkkkk..k..k... ....kkCCCCCBBkk.kkkk.. ...kCDCCCBBBBBBkooookk ..kCCCCBBBBBBBAkooowkk .kkBBBBBkkkkkAAkoookkk khhkkkkkBBBBAAAkroookk khwwhhgkkAAAAAAkkrooik khwwwhhgkkkkkkkkkkrrk. .khwwhggkkk.kk.kkkkk.. ..kkkkkk.kk.kk.kk.....')
art('Field mouse','..........kkk.kkk.... .........kpipkpdk.... ........kpiiipkpdk... ....kkkkkpiiipkeekk.. ..kkeeeedkpipkeeefek. .kefffeeedkkkeekwfeek kkeffeeeeedeeeekkeeik kpkeeeeeeeeeeeeeeehkk kpkdeeeeeedkhhhhhhkk. kpkddeeeeedkhhhhkk... .kpkdhhhhhhhhhhk..... ..kkkhhhhhhhkkk...... ....kpkkkkkpk........')
art('Toad','...kkkkk....kkkkk... ..kefffek..kefffek.. .kegggggkkkkgggggek. .kegkkkgkddkgkkkgek. .kdeggeddddddeggedk. .kddeedfddddfdeeddk. kddddddddddddddddddk kdfdkkddddddddkkdfdk kddcdhkkkkkkkkhdcddk kcdfkdhhhhhhhhdkfdck kcddkcDhhhhhhDckddck kkcdekDDDDDDDDkedckk .kkkkkkkkkkkkkkkkkk.')
art('Spider','............kk........ .....kkkk..kk.....kk.. ...kiirrr.ww.....wwkk. ..kroooookkkkkk.kk.... .kkkookkokkABAAkk..... .kkkookkokBBBBBAk..... kroooooooABwwBwwAk.... krrooooooAAwkBwkAk.... .kkkookkrAAAAAAAAk.... .kkkrrkkrkAAiiAAkk.... ..krrrrrrkkAAAAkkkk... ...kkrrrr..kkkkk..ww.. .....kkkk.ww...ww..kk. ........k.kk...kk..kk. ........kkk.....kk..kk')
art('Gecko','............kkkkkk.... ...........kDDhhhDkk.. .kk.......kDkkwkDDDDk. kDCk......kDkckkDDhDDk kBBk....kkDDkkkDDDDDDk kDCk.kkkDDBDDDDDDDDikk .kBBkDCBDDBCDDDkkkkkk. .kDCCDCBCDBBCDhhhhkk.. ..kkBBCCBCCBBhhhkk.... ....kkkkkhhhkhhk...... ...kk.kDCkkkkDCk.kk... ..kDDkDCk..kkDCkkDDk.. ...kkDDDk...kkDDDkk... ...kDDkDD...kDDkDDk... ...kkkkkk...kkkkkkk...')
art('Hermit crab','....kkkkk............. ..kkhhDDDkk........... .khhDeeeDDCk..kk..kk.. .khDeDDDeDCk.kwwkkwwk. khDeDkkDDeDCkkwkkkwkk. khDeDkDDDeDCkkkokkokk. kDDeDDkkkeDCkoooooook. kDDDeDDDDeDCkoiooooiok .kDCDeeeeDDCkrookkooik .kCDDDDDDDCCkrrooookkk ..kCCDDDDCCkkkrrrrkook ...kkCCCCCkorkkkkkorok .....kkkkkorkkrkkkooik .........kk.krk.krkkk. .............k...k....')
art('Hidden crab','....kkkkk...... ..kkhhDDDkk.... .khhDeeeDDCk... .khDeDDDeDCk... khDeDkkDDeDCk.. khDeDkDDDeDCk.. kDDeDDkkkeDCkk. kDDDeDDDDeDbbbk .kDCDeeeeDDbwbk .kCDDDDDDDCbkbk ..kCCDDDDCCkook ...kkCCCCCkkrok .....kkkkkkkkk.')
art('Scorpion','.....kkkkkk........... ...kkfggggfkk......... ..kffekkkkefgk........ ..kfekk..kkefgk..kkk.. .kfekk.....kkhk.keegk. .kfek.......kkk.kegkkk .kdek...........kekegk .kdekkkkkkkkkkkkkdkekk .kdeefkfekfekfeegekkk. ..kdeefeefeefeewwewwk. ...kdeddeddedeewkewkkk ....kkdcddcddceeeeeeek ...kdkkdkkdkkddkkkkfgk ..kdk.kdk.kdk.kdkkeekk ..kk..kk..kk..kk.kkkk.')
art('Axolotl','........G........G.... ......G.GokkkkkkoG.G.. .kk...GoGkEEEEEEkGoG.. kFFk.GG.kEEEEEEEEk.GG. kFEFk.GokEkEEEEkEkoG.. .kFEFkkkkEkEEEEkEkk... ..kEFEEEkEEEkkEEEk.... ...kkEEEkFiEEEEiFk.... .....kEEEkFEEEEFk..... .....kFEFFkkkkkk...... .....kFkkFkkFk........ .....kk..kk.kk........')
art('Earthworm','...............kkkkk. ..............kEEEEFk .....kkkkk....kEkFkFk ....kEEEEFk...kFkFkGk ...kEFFFFFGk..kiFFFik ...kFGFGFhpk..kFFkFGk ..kEFkkkkkhpk.kEFFGk. ..kFGk...kphpkEFFGk.. .kEFk.....kppFFFGk... kEFGk......kkFGGk.... kkkk.........kkk.....')
art('Earthworm long','...............kkkkk. ..............kEEEEFk ..............kEkFkFk ..............kFkFkGk ..............kiFFFik ..............kFFkFGk ..kkkkkkkkkkkkkEFFGk. .kEEEEEEEEEhhpEFFFGk. kEFGFGFGFGFpppFFFGk.. kFGGGGGGGGGdddGGGk... .kkkkkkkkkkkkkkkk....')
art('Moss sprite','......kk..kkk...... .....kymkkmylk..... .....kmllklmlk..... ......kklklkk...... ....kkkkkjkkkkk.... ..kkymmkjkmymllkk.. .kymmmlmmmmmmlmljk. .kmmlllhhhhhllllmk. kmmlhhhhhhhhhhhlljk kmlhhwkhhhhhwkhhljk klmhhkkhhhhhkkhhjlk klmhiiihhkhhiiihljk .kllhhhhhhhhhhhljk. .kjmlmhhhhhhhlmjlk. ..kjlmjlmljlmjljk.. ...kkjkkjkjkkjkk... ....kckk...kkck.... ....kkk.....kkk....')
art('Ember drake','...............k..k... .k............kgkkgk.. kgk..........kgekkgek. kogk......kk.kkeeeeekk krok....kkfkkeoooeeeek .krk...kfffkkooowkoook .kek..kfeffkkooookkoik kerk.kfeeefkkroooooiik kerkkkeeeeekkrooooohhk .keekroeeekrookhhhhhhk .kreeooooorooookkkkkk. ..kreoooooooohhhk..... ...krroohhhhhhhk...... ....krrkkkhhrrkk...... ....kgkgk.kgkgk....... .....k.k...k.k........')
art('Stickleback','.........k...k........ ........kDk.kDk.k..... .k......kDkkkDkkCk.... kCk..kkkAAAAAAAAAAkk.. kDCkkAAjAjjAjjAjjjjjkk .kDCCjlBlBlBlBllkwwjjk .kCCBBCmCmCmCmllkwkBBk kDCkkCDDDDCkkCDDirrBk. kDk..kkDDDkCDkDDiirk.. .k.....kkkCDkkkkkkk... .........kkk..........');
art('Minnow','........kkk.......... .......kDDk.......... kk...kkkkkkkkkkk..... kDkkkeddeddeddeddkk.. .kDCeAeAeAeAeAeAwwkk. .kDCAAAAAAAAAAAAwkek. kDkkDhDhDhDhDCkDDDk.. kk..kkkDDDDDDhDCkk... ......kDkkkkkkk...... .......k.............');
art('Bullhead','.....k.k.............. ....kfkfkkkkk......... .k..keekfkfkek.kkk.... kfkkkkkkkkkkkkkwwkk... kefedcdecdeddcdwkedk.. kfedeccedccedcedeeddk. kekkkdecdedkkkedccdek. .k...kkkddkgfgkhhbbbk. ........kkfgkgfkhhhk.. ..........kkfkkkkkk... ............k.........');
art('Perch','..........k........... .........kakk......... .......kkjajakk....... .k....kjajajajakk..... kok..klljlljlljllkk... kookklljlljlljlljllk.. .koomljmmjmmjmmjmkwmk. ..komyjyyjyyjyyjykkyyk .koommymymymymymyyyik. kookkhhhhhhhhhhhhhhk.. kok..khhohhhhoohhhk... .k....kookkkkookkk.... ......kok...kok....... .......k.....k........');
art('Crucian carp','.........kkkk......... .......kkddddkkk...... ......kddedededdkk.... .k...kdeeeeeeeeeddk... kdk.keefeefeefeefedk.. kddkefefefefefefeeedk. .kddfgfgfgfgfgfgfkwfk. ..kdgfgfgfgfgfgfgkkffk .kdcgggggggggggggfffik kdckkgghgghgghgghgfkk. kdk..khhhhhhhhhhhhk... .k....khhdhhhhdhhk.... .......kddkkkddkk..... ........kk...kk.......');
art('Arctic char','..........kk.......... ....k....knnk......... .k.kjkkkknjjnkkkk..... knk.kjjnjjjnjjnjjkk... knnkjlljlljlljlljjjk.. .knjjlhllhllhllkwllk.. ..kjollllollllokklllk. .knjooooooooooooolik.. knnkkrooorooorooook... knk..krrwkkkrrwkkk.... .k....kwk...kwk....... .......k.....k........');
art('Shore crab','.kkkk............kkkk. kmmmlk..........klmmmk kmkkmmk........kmmkkmk kk..kmkkk....kkkmk..kk kmkkmkkwwk..kwwkkmkkmk .kmmmkkwkk..kkwkkmmmk. ..kkllkkmkkkkmkkllkk.. ...kkkkmmmmmmmmkkkk... ..kjkkmymmmmmmymkkjk.. .kljkmmmymmmmymmmkjlk. .kkkkmymmmkkmmmymkkkk. .kljkklmmmmmmmmlkkjlk. .kk.kkjllmmmmlljkk.kk. ...kljkkjjjjjjkkjlk... ...kkk..kkkkkk..kkk...');
art('Shore crab beat','..kkk............kkk.. .kmmmk..........kmmmk. kmmkmmk........kmmkmmk kmk.kmkkk....kkkmk.kmk kmmkmkkwwk..kwwkkmkmmk .kkmmkkwkk..kkwkkmmkk. ..kkllkkmkkkkmkkllkk.. ...kkkkmmmmmmmmkkkk... .kjjkkmymmmmmmymkkjjk. kljkkmmmymmmmymmmkkjlk .kkjkmymmmkkmmmymkjkk. kljkkklmmmmmmmmlkkkjlk .kk.kkjllmmmmlljkk.kk. ....kjkkjjjjjjkkjk.... ....kkk.kkkkkk.kkk....');
art('Beadlet anemone','...kk..kk..kk..kk... ..kiikkiikkiikkiik.. .kkiokkiokkoikkoikk. kiikokiokiikoikokiik kiookookkookkookooik .kkoookoookoookoook. ..kkoooooooooooookk. .kqkkrrrrrrrrrrkkqk. ..kkrroorrrroorrkk.. ..kkrrkkrrrrkkrrkk.. ..krorkkrrrrkkrrrk.. ..krorrrrkkrrrrrrk.. ..krorrrrrrrrrrrbk.. .krrorrrrrrrrrrrbbk. krrrrrrrrrrrrrbbbbbk .kkkkkkkkkkkkkkkkkk.');
art('Beadlet anemone beat','..kk..kk....kk..kk.. .kiikkiikkkkiikkiik. ..koikkoikkiokkiokk. kkkoiokoiokoiokoikkk kiikookkookookkokiik .kioookoooookoooiok. ..kkoooooooooooookk. .kqkkrrrrrrrrrrkkqk. ..kkrroorrrroorrkk.. ..kkrrkkrrrrkkrrkk.. ..krorkkrrrrkkrrrk.. ..krorrrrkkrrrrrrk.. ..krorrrrrrrrrrrbk.. .krrorrrrrrrrrrrbbk. krrrrrrrrrrrrrbbbbbk .kkkkkkkkkkkkkkkkkk.');
art('Beadlet anemone closed','.................... .................... .................... .......kkkkkk....... .....kkoiiiokkk..... ....krooiikoorrk.... ...krooooookorrrk... ..kroorrrrrrrrrrrk.. ..krorrrrrrrrrrrbk.. .krorrrrrrrrrrrrbbk. .krrrkkrrrrrkkrrbbk. .krrrrrrkkrrrrrrbbk. .krrrrrrrrrrrrrbbbk. krrrrrrrrrrrrrbbbbbk krrrrrrrrrrbbbbbbbbk .kkkkkkkkkkkkkkkkkk.');
art('Shanny','.......kk.kk.kk....... ..kk.kkffkffkffkkk.... .kfekfeefeefeefeeekk.. kfekkkkdkkdkkdkkdeefk. kfekfdeeddeeddeedwwek. .kfefeeeddeeddeefwkekk .kfekfggeefgeefggfeefk kfekkkkgggggggkdfkggk. .kkk...kkkkkkkkgdkkk.. ................kk....');
art('Starfish','..........kk.......... .........kggk......... ........kfooek........ ........kohoek........ ........keooek........ .kkkkkkkkooeokkkkkkk.. kgfofoooooohooooofoegk .kkeohooooooooooohekk. ...kkeookkookkooekk... .....kehkkookkhek..... .....kooookkoooek..... ....kohooooooohoek.... ....kooehooohoooek.... ...kooekkkeekkeooek... ...kohek.kkkk.kehek... ..kfoek........keoek.. ..kgek..........kegk.. ...kk............kk...');
art('Starfish beat','...........kk......... ..........kggk........ .........kfoek........ ........kohoek........ ........keooek........ ..kkkkkkkooeokkkkkk... .kfofoooooohoooooofkk. .kgkeohooooooooooohegk ..k.kkookkookkookkkkk. .....kehkkookkhek..... .....kooookkoooek..... ....kohooooooohoek.... ...kooehooohoooek..... ..kooekkkeekkeooek.... ..kohek..kk...kohek... ..kfoek........kooek.. ...kgek.........kegk.. ....kk...........kk...');
art('Lumpsucker','.......kkkkkk......... ......kekekeekk....... ....kkegegegegekk..... ...kegfffffffffgekk... ..keffgfffgfffgffffkk. kkkffffffffffffwwfffk. kefkgfffgfffgffwkkffgk kfekffffffffffffkkfffk kfkkcffffcfffcfffffkkk .k.kcccccccccccffffck. ....kciiciiiciicccck.. .....kkcckkkkcckkkk... .......kk....kk.......');
art('Seahorse','.....kk.k..... ....kgkkgk.... ...kfeefeekkk. ...keewwefeeek ..kgeewkeekkkk .kfeeefeek.... ..kkefeek..... .kgeeffek..... .kgeeffffk.... kyykeffggk.... kymkeeffffk... kyykeefgggk... .kk.keefffk... ...kgeeggk.... ...kgeek...... ....keek.kkk.. ....kfek.kefk. .....kfekkkek. .....kkfeeek.. .......kkkk...');
art('Seahorse beat','.....kk.k..... ....kgkkgk.... ...kfeefeekkk. ...keewwefeeek ..kgeewkeekkkk .kfeeefeek.... ..kkefeek..... .kgeeffek..... .kgeeffffk.... .kykeffggk.... .kmkeeffffk... .kykeefgggk... .kk.keefffk... ...kgeeggk.... ...kgeek...... ....keek.kkk.. ....kfek.kefk. .....kfekkkek. .....kkfeeek.. .......kkkk...');
art('Eel','...............kkkk... ..............kjjjjk.. ......kkkk...kjllljjk. .....kjjjjkkkjllljkwjk ....kjlllljjkjlljjkkjk .k.kjllyyllljjlllyyyyk kjkkjlykkyjlllllyykkk. kjjjllyk.kyjllllyk.... .kjjlyk...kyyyyyk..... ..kyyk.....kkkkk...... ...kk.................');
art('Stag beetle','..............kk...kk. .............kgk...kgk .............kfkk.kkfk ....kkkkkk...kffk.kffk ..kkgggffekkkkefkkkfek .kggffffeekeddkeekkek. kgffffeeeekedddkeekeek kffeeeeeeekeddbbkkkkk. kfeeeeeeddkeddbbbwkck. kkddddddddkdddbbbkkbck .kkkkkkkkkkkddbbbbbbk. ..kckkck..kkkkkkkkkk.. .kck.kck..kck..kck.... .kk...kk..kk...kk.....');
art('Stag beetle grub','....kkkkkk...... ..kkhwwhhhkk.... .khwhhDhhDhhk... .kwhhDhhDhhDhk.. khhDhhDkkkhhDhk. khDhhDk...khhhk. khhDhhk....khDk. .kDhhDhkkk.khhk. .khhDhhhkek.khk. ..kkhhDhfeek.k.. ....kkkkkckk....');
art('Hazel dormouse','............kkk.kk.... ...........kiikkiik... ..kk....kkkkifkffikk.. .kgfk.kkffffffffffffk. kgfekkgfffffffffwkkffk kfeekgffffeeefffkkkffi kfeekfffeeeeeffgkkkghk kfeekffeeeeeeeffgghhk. kgfekfeeeeeeeefghhkk.. .kfekkeeeddeeehhhk.... .kgfekkedddhhhhhhhk... ..kffekkkkhhhhhkkpk... ...kkkkpppkkkpppkk.... ......kkkk..kkkk......');
art('Hazel dormouse curled','.....kkkkkkk..... ...kkgfffffgkk... ..kgffffffffffk.. .kgffffeeffffffk. .kfffeeeeefffffk. kgffeeeeeeeffkikk kffeeeeeeeefkiikk kffeeeddeeeffkkfk kfeeeddddefgfffhk kfeedkkkkkgkkffhk .kedkgfgfgfgkhhk. .kddkfefefefgkhk. ..kdkkefefefekk.. ...kkkkkkkkkkk...');
art('Slow worm','...............kkkkk.. ..............kggggfk. .............kggffwkfk ....kkkk.....kgffkkffk ...kggggkk...kfffkkffk ..kgfffggggk.kdffffeek .kgfdddfffggkkedfeekk. kgfdeeedddffggfdek.... kfdkkkeeeeddfffdek.... kdk...kkkeeeddddk..... .k.......kkkkkkk......');
art('Slow worm curled','.....kkkkkkkk..... ...kkgggggggfkk... ..kggffffffffffk.. .kgffdddddddffffk. .kffdkkkkkkkddffk. kgfdkgggggffkkdfek kffdkgfffkkkfkdfek kffdkffffffffkdfek kfedkdfffeeekkdfek .kfedkkkkkkkgddek. .kkfeddgggggddeek. ...kkeedddddeekk.. .....kkkkkkkkk....');
art('Leopard slug','.................kk.kk .................kA.kA .................kB.kB .........kkkkkk..kCkCk .....kkkkDDAADDkkDCCCk ...kkDDADDAADDAADCwkCk ..kDADDAACCCAACCCCkkCk .kDCAACCCACCCACCCCCCCk kCCCBBAABBBABBBBBCpCk. kBBBBBBBBBBBBBBBBBBBk. kDDDDDDDDDDDDDDDDDDk.. .kkkkkkkkkkkkkkkkkk...');
art('Dart frog','............kkkk... ...........kDDDDk.. ...........kACCCCk. ........kkkkDADwkk. ......kkCCCDCCDkkCk ....kkCCACACCCDkkCk ...kCCDADDACCCCCDDk ..kCCACACCAACCACCk. ..kCCCAAACCCBBBkk.. .kBCCCCACCCAACCk... kBBBCCCCCACCCkk.... .kCCABBBBBBBCBk.... ..kBCBkkkBkkkAk.... ...kkCCkBk..kCkk... ...kCCCCk..kCCCCk.. ....kkkk....kkkk...');
art('Leaf insect','...k........k......... ..klk......klk........ ..kmmk.....kmmk...k... ...kklkkkk.klk...klk.. ...kkmmmmdkklk..kmmk.. ..kmjyyjyyjmkkkklkk.kk .kdmmjmmjmmjyyyklk.kdd kmmmmjmmjmmjmjmmmmkdkk kdjjjjjjjjjjjjjjlllk.. kmmlljlljlljmjmmllkdkk .kdlljlljlljlllklk.kdd ..kljlljlljlkkkklkk.kk ...kkldlllkklk..kmmk.. ...kklkkkk.klk...klk.. ..kmmk.....kmmk...k... ..klk......klk........ ...k........k.........');
art('Chameleon','.............kk....... ............kllk...... .........k.kklllk..... .......kkjkjkllykk.... ......kjyyyyykmmymk... ......kmrmmrmrmmwmyk.. .....kjmommommmyykmyk. ...kkkmmommommmlymmmmk ..kmmlmmololommmmmjjjk .kmllkmollololmyyyyyyk kmlkkklollololllllkkk. klkkk.krllrlrmkkkk.... klkllk.klllllkmk...... klkkklklkkkkkkmkk..... .klkklllkmk.kmmklk.... ..kllkllkmk.kmmklk.... ...kk.kk.k...kk.k.....');
art('Giant millipede','.....................k ....................ke .................kkkek .....kkkkkkkkkkkkCCBk. .kkkkCCCCCCCCCCCCBwk.. kCCCCBADBADBADBADBBBk. kDBADBABBABBABBABBBBek .kBABBABBABBABBABBkkke keBeBekekekekekekeek.k ekkeekkeekkeekkeeek... k..kk..kk..kk..kkk....');
art('Bearded dragon','.............kkkk.... ............kggggkkk. ...........kdffwkgggk .........kkkfffffffdk ......kkkfffdffffhhhk .....kggegegeAAeAekk. ....kdfefefeAAAAAAk.. ...kffefdfdfdfAkAk... ...kehghghghgfk.k.... .kkefhehhhhhefk...... keefffekkkkkekfk..... eefkkekk..kekkfkk.... kkk.kfffkkeekkgggk... .....kkk..kk..kkk....');
art('Jerboa','...........kk.kk.... ..........kepkfpk... ..........kepkfpk... kkk.......kepkfpk... wwwk......keekffk... wwwk.......kkgfgk... bbbk.....kkkfffwkk.. bbbk...kkffffffkkfk. kbk...kfggggffffhhpk kdk...keffffffhhhkk. kdk..kefffffffffk... kdk..keffffhhhffk... .kdk.kffffhhhhggpk.. .kdkkddefhhhhhhhk... ..kddkkfefhhhhhk.... ...kk.kekffhhhk..... .....kfgkkkkkk...... ......kffkkkk....... .......kgggggk...... ........kkkkk.......');
art('Desert beetle','....kkkkkk.......k ...kDDDADBkk....kA ..kCCCCACCBBk..kAk .kBBDCCACBBBBkkkAk kBCCCACAACDBBCCAkk kBBDCCDCABBABBBwAA kBBBABBBADBBDBBAkk kBBBBDBAABABBBBk.. kBAAAAAAAAAAAkk... .kkAkBBABBkAk..... .kAk.kAkkk.kAk.... kAk..kAk....kAk...');
art('Tortoise','......kkkkk.......... ....kkfdfffkk........ ..kkgggdggggdkk...... .kfgggfdgggfdffk.kkk. .kfggedfggefdffkkgggk kfeeeedfffffdfffkhkhk kfffeeeeeeefdefhhhhhk kffeffdffffeeeehhhkck kddddddddddddddchhkk. hgggdgggdgggdgggck... kkkkdfffdfffdkkkk.... .khhckfffffhhck...... .kchhkkkkkkchhk...... ..kkk......kkk.......');
art('Jerboa curled','.....kkkkkk.... ...kkggggeek... ..kfeggggepfk.. .kfggggggeegfk. kfffggggggffffk kfeffggghhffffk kfeffffhhhhkkfk .kfeffhhhhhhhpk ..kddddhhhhwwk. ...kkffdddbbk..');
art('Tortoise curled','......kkkkk...... ....kkfdfffkk.... ..kkgggdggggdkk.. .kfgggfdgggfdffk. .kfgggdfgggfdffk. kfeeefdfffffdfffk kffffeeeeeeedfffk kfffffdfffffeeefk kdddddddddddddddk kgggdgggdgggdddgk .kkkdfffdfffdhhk. ..kcccfffffcckk.. ...kkkkkkkkkk....');
// The beetle plays dead on its back, so that picture is the same one turned over.
sprites['Desert beetle upside down']=[...sprites['Desert beetle']].reverse();
art('Giant millipede curled','.....kkkkk..... ...kkCCCCDkk... ..kCCDBBBBCCk.. .kCCBBDBABBCCk. .kCBBDkkkkBBBk. kDBBDBBBBkABBk. kBAkkBkCkBkBBBk kBBkBkkkCBkBkAk kBBkBkkBAkABkBk .kBkkBkkkkBkBBk .kBAkkBBBBkkBk. ..kBBkkkkkkAk.. ...kBBBABBBAk.. ....kkBBBkkk... ......kkk......');
art('Leopard slug curled','.....kkkkkkkk...... ...kkDDAADDDAkkkk.. ..kDADDAACCAACCCCk. .kDCAACCCACCCCCCCCk kCCCBBAABBBACkkkkCk kBBBBBBBBBBBBBBpBBk kDDDDDDDDDDDDDDDDk. .kkkkkkkkkkkkkkkk..');
art('shrimp','.....kkkk.. ..kkkiiwkk. .kiiipiikk. kiopopopk.. kik.k.k.k.. .kk........');
art('willow','....kkkkk.... ..kklmmllkk.. .klmllmllmlk. klllmllllljlk kljlljlljlljk kjljkljdkjljk kjkjkkedkjkjk .kjk.kdk.kjk. ..k..kdk..k.. ....kddck.... .....kkk.....');
art('rowboat','...........kk.. .........kkek.. ...kk..kkek.... kkkkekkkekkkkkk kfeeeeeeeeeeefk kdkkddddddkkdck .kdkkkkkkkkkck. ..kddcdcdcdck.. ...kkkkkkkkk...');
art('flame','....k... ...kok.. ..kook.k ..kofkok .koffook kofggfok kofhgfok .kofhfok ..kkkkk.')
art('Worm head','.kkkkk.. kEEEEFk. kEkFkFk. kFkFkGk. kiFFFik. kFFkFGk. kEFFGk.. EFFGk... .kFFGk.. .kFFGk..')
art('note','..kkk. ..kwwk ..kwkk ..kwk. kkkwk. kwwwk. kwwk.. .kk...')
art('Curled hedgehog','......k..k..k...... ...k.kek.kek.k..... ...kekdekkdekek.k.. .kkkdekdekdekdkek.. ..kdekcdekdekdekk.. kkekdekcdekdekdck.. .kdekcdekdekcdekkk. kkcdekcdkkkkkdekdk. .kdekcdkphhhpkdekk. ..kcdekkhkkhhkcdk.. .kkkcdekphhhikdkkk. ...kkcdekkkkkdck... ....kkkcdcdckkk.... .......kkkkk.......')
// Closed eyes replace a few pixels, listed as row, column and text. Every resident needs an entry.
const lids={
 'Woodlouse':[[4,17,'CC'],[5,17,'kk']],
 'Snail':[[6,15,'pp'],[7,15,'kk']],
 'Cricket':[[5,17,'mm'],[6,17,'kk']],
 'Ladybird':[[4,17,'AA'],[5,17,'kk']],
 'Frog':[[2,4,'mm'],[2,13,'mm'],[3,4,'mmm'],[3,12,'mmm'],[4,4,'kkk'],[4,12,'kkk']],
 'Sand lizard':[[3,13,'gg'],[4,13,'kk']],
 'Butterfly':[[5,7,'kkckk']],
 'Butterfly rest':[[5,7,'kkckk']],
 'Hedgehog':[[7,13,'hh'],[8,13,'kk']],
 'Newt':[[5,17,'CC'],[6,17,'kk']],
 'Firefly':[[5,19,'oo'],[6,19,'kk']],
 'Field mouse':[[5,15,'ee'],[6,15,'kk']],
 'Toad':[[2,3,'eeeee'],[2,12,'eeeee'],[3,3,'ekkke'],[3,12,'ekkke'],[4,4,'ee'],[4,14,'ee']],
 'Spider':[[6,11,'AA'],[6,14,'AA'],[7,11,'kk'],[7,14,'kk']],
 'Gecko':[[2,12,'DDDD'],[3,12,'kDDk'],[4,12,'DkkD']],
 'Hermit crab':[[3,14,'oo'],[3,18,'oo'],[4,14,'kk'],[4,18,'kk']],
 'Scorpion':[[9,15,'ee'],[9,18,'ee'],[10,15,'kk'],[10,18,'kk']],
 'Axolotl':[[4,10,'E'],[4,15,'E'],[5,9,'kkk'],[5,14,'kkk']],
 'Earthworm':[[2,16,'F'],[2,18,'F'],[3,15,'kk'],[3,18,'kk']],
 'Moss sprite':[[9,5,'hh'],[9,12,'hh'],[10,5,'kk'],[10,12,'kk']],
 'Ember drake':[[5,16,'oo'],[6,17,'kk']],
 Stickleback:[[5,16,'lBB'],[6,16,'kkk']],
 Minnow:[[4,16,'eb'],[5,16,'kk']],
 Bullhead:[[3,15,'ee'],[4,15,'kk']],
 Perch:[[6,17,'mm'],[7,17,'kk']],
 'Crucian carp':[[6,17,'fg'],[7,17,'kk']],
 'Arctic char':[[5,15,'ll'],[6,15,'kk']],
 Eel:[[3,19,'ll'],[4,19,'kk']],
 'Shore crab':[[4,7,'ll'],[4,13,'ll'],[5,7,'kk'],[5,13,'kk']],
 'Shore crab beat':[[4,7,'ll'],[4,13,'ll'],[5,7,'kk'],[5,13,'kk']],
 'Beadlet anemone':[[9,6,'rr'],[9,12,'rr'],[10,6,'kk'],[10,12,'kk']],
 Shanny:[[4,18,'ee'],[5,17,'kk']],
 Starfish:[[8,8,'oo'],[8,12,'oo'],[9,8,'kk'],[9,12,'kk']],Lumpsucker:[[5,15,'ff'],[6,15,'fff'],[7,16,'kk']],Seahorse:[[4,6,'ee'],[5,6,'kk']],
 'Stag beetle':[[8,16,'ckk']],'Stag beetle grub':[[8,8,'kk']],
 'Hazel dormouse':[[5,16,'fff'],[6,16,'fff'],[7,16,'kkk']],
 'Slow worm':[[2,17,'ff'],[3,17,'ff'],[4,17,'kk']],
 'Leopard slug':[[5,18,'CC'],[6,18,'kk']],
 'Dart frog':[[3,15,'DC'],[4,15,'kk']],'Leaf insect':[[7,18,'j'],[9,18,'j']],Chameleon:[[5,16,'y'],[6,16,'kk']],'Giant millipede':[[4,18,'BB'],[5,18,'kk']],'Bearded dragon':[[2,15,'ff'],[3,15,'kk']],Jerboa:[[6,15,'ff'],[7,15,'kk']],'Desert beetle':[[5,14,'kk']],Tortoise:[[5,18,'h'],[6,17,'kk']]
};
// ---- Kinds. Some critters come in several kinds, and each kind is a real species of its own. Kind 0 is the first one, known by the critter's name.
// A name in the middle of a sentence. Places and peoples keep their capital.
const lowName=k=>/^(Eurasian|European|Moorish|Arctic|Alpine|Greek|Lez|Windermere|American|Japanese|New Zealand|Pacific|Atlantic|Knysna|White's|Montagu's|Sally) /.test(k)?k:k.toLowerCase();
// A kind borrows its home, habits and food from the critter it belongs to. It has its own sprite, natural colours, facts, map and story.
const breeds={Spider:['Garden spider','Wasp spider','Zebra spider'],'Sand lizard':['Common lizard','Wall lizard','Green lizard'],Butterfly:['Small tortoiseshell','Large blue','Swallowtail'],Frog:['Pool frog','Tree frog','Moor frog'],
 Stickleback:['Ninespine stickleback','Greek stickleback','Brook stickleback'],Minnow:['Swamp minnow','Fathead minnow','Blackside dace'],Bullhead:['Alpine bullhead','Mottled sculpin','Lez bullhead'],
 Perch:['Ruffe','Yellow perch','Asprete'],'Crucian carp':['Tench','Goldfish','Gengoro-buna'],'Arctic char':['Brook trout','Windermere charr','Bull trout'],Eel:['American eel','Japanese eel','Longfin eel'],
 'Shore crab':['Edible crab','Velvet crab','Sally Lightfoot'],'Beadlet anemone':['Snakelocks anemone','Dahlia anemone','Starlet anemone'],Shanny:['Tompot blenny','Montagu\'s blenny','Butterfly blenny'],Starfish:['Cushion star','Ochre star','Sunflower star'],Lumpsucker:['Pacific lumpsucker','Spiny lumpsucker','Smooth lumpsucker'],Seahorse:['Knysna seahorse','White\'s seahorse','Big-belly seahorse']},
breedNames=Object.values(breeds).flat(),baseOf=k=>Object.keys(breeds).find(b=>breeds[b].includes(k))||k,breedOf=k=>(breeds[baseOf(k)]?.indexOf(k)??-1)+1,
idOf=p=>p.breed&&breeds[p.kind]?.[p.breed-1]||p.kind;
{
 const both=rows=>rows.map(r=>r+[...r].reverse().slice(1).join('')),part=(id,cut,rows)=>sprites[id].map((r,j)=>rows[j]?rows[j]+r.slice(cut):r),swap=(rows,map)=>rows.map(r=>[...r].map(c=>map[c]??c).join('')),
 stamp=(rows,list)=>{rows=rows.slice();for(let [y,x,s] of list)rows[y]=rows[y].slice(0,x)+[...s].map((c,i)=>c==='_'?rows[y][x+i]:c).join('')+rows[y].slice(x+s.length);return rows};
 sprites['Garden spider']=part('Spider',10,{2:'...koffo..',3:'..kofwwfok',4:'.kroowwook',5:'.krwwwwwwo',6:'krowwwwwwA',7:'kroofwwfoA',8:'.kroowwooA',9:'.krrofoork',10:'..krroorrk'}).map((r,j)=>j<2||j>11?r.replace(/w/g,'o'):r.slice(0,11)+r.slice(11).replace(/ww(?=\.|k*\.*$)/,'oo'));
 sprites['Wasp spider']=part('Spider',10,{1:'....kkkkk.',2:'..kkfDkfk.',3:'.kfkfDkfDk',4:'.kfkfDkfDk',5:'kDfkfDkfDk',6:'kDfkfDkfDA',7:'kDfkfDkfDA',8:'kDfkfDkfDA',9:'.kfkfDkfDk',10:'.kfkfDkfDk',11:'..kkfDkfk.',12:'....kkkkk.'}).map((r,j)=>j<2||j>11?r.replace(/ww/g,'ff'):r);
 sprites['Zebra spider']=`......kkkk..kkkkkk..
....kkDDAAkkAADDAAk.
...kAADDAAkAAAAAAAAk
..kDDAAAAkAwwwAwwwAk
.kADDDAADkAwkkAwkkAk
.kAADDDADkAwkkAwkkAk
.kDAAADDDkAAwwAAwwAk
.kDDDAAADkADDDDDDDAk
..kADDDAAkkAAAAAAAk.
...kkAAAkkAkkkkkkk..
..kAkkkAkkkAkkkAkk..
.kDk..kDk..kDk..kDk.
.kk...kk....kk...kk.`.split('\n');
 sprites['Common lizard']=stamp(swap(sprites['Sand lizard'],{h:'g',i:'d'}),[[2,12,'g_g'],[6,3,'edeedeed'],[7,3,'gggggggg'],[8,3,'deedeede']]);
 sprites['Wall lizard']=stamp(swap(sprites['Sand lizard'],{h:'g'}),[[5,6,'kd'],[6,3,'fdgdfdgdf'],[7,3,'dfdfdgdfd'],[8,4,'dgdfdfdg'],[1,14,'dgdg'],[2,13,'fdg']]);
 sprites['Green lizard']=stamp(swap(sprites['Sand lizard'],{i:'q'}),[[5,16,'fqqk'],[6,13,'fqqkkkkk'],[7,12,'qqqkkk'],[8,13,'qqkkkk'],[6,4,'gfgdfgfd'],[7,3,'fgfdgfgfd']]);
 sprites['Small tortoiseshell']=both(['......k...','.kkk...k..','kfgkkk..k.','kffkgwkkkk','kqfkffkccc','kqffgfkwkc','kqffffkick','.kkekffkcc','.kqkeffkcc','.kqkffkkbb','.kqffk.kbb','..kkk...kk']);
 sprites['Small tortoiseshell rest']=both(['......k...','.......k..','....kk..k.','...kfgkkkk','...kkfkccc','...kfgkwkc','...kffkick','....kekkcc','....kfkccc','....kqfkbb','.....kkkbb','........kk']);
 sprites['Large blue']=both(['......k...','.kkk...k..','keeekk..k.','kwfkfekkkk','kwffkfkccc','kwfkfgkwkc','kwffgfkick','.kwefffkcc','.kwfkfekcc','.kwffekkbb','..kweek.kb','...kkk..kk'].map(r=>r.slice(0,10)));
 sprites['Large blue rest']=both(['......k...','.......k..','....kk..k.','...kefkkkk','...kwfkccc','...kfgkwkc','...kfkkick','....kfkkcc','....kwfkcc','....kwekbb','.....kkkbb','........kk']);
 sprites.Swallowtail=both(['......k...','kkkk...k..','kggkkk..k.','kgkggfkkkk','kkggkgkccc','kkfggkkwkc','kkgkggkick','.kkgggfkcc','.kqgkgfkcc','.kqkggkkbb','.kkrgk.kbb','.kkkkk..kk','kkk.......','kk........']);
 sprites['Swallowtail rest']=both(['......k...','.......k..','....kk..k.','...kggkkkk','...kkgkccc','...kgkkwkc','...kggkick','....kgkkcc','....kqgkcc','....krkkbb','....kkkkbb','...kk...kk','...k......']);
 sprites['Pool frog']=stamp(sprites.Frog,[[1,9,'g'],[2,9,'g'],[3,9,'g'],[4,9,'g'],[5,9,'g'],[6,9,'g'],[5,5,'jj'],[5,13,'jj'],[2,7,'j'],[2,11,'j'],[9,2,'j'],[10,16,'j'],[12,3,'jj'],[12,14,'jj']]);
 sprites['Tree frog']=stamp(swap(sprites.Frog,{i:'m'}),[[6,1,'ccc'],[6,15,'cc'],[7,2,'cc'],[7,15,'c'],[9,4,'c'],[9,14,'c'],[13,1,'kyykyyk'],[13,11,'kyykyyk']]);
 sprites['Moor frog']=stamp(swap(sprites.Frog,{i:'d'}),[[5,1,'dd'],[5,16,'dd'],[1,8,'yyy'],[2,9,'y'],[3,9,'y']]);
 sprites['Ninespine stickleback']=`......................
......k.k.k.k.k.k.....
.k....kDkDkDkDkDkk....
kCk...kAAAAAAAAAAAkk..
kDCkkAAjAjAjAjAjAjjjk.
.kDCCjjljljljljlkwwjjk
.kCCllmlmlmlmlllkwkmmk
kDCkkCmDmDmDmDDDDmnnk.
kDk..kkDDDDDDDDDDnnk..
.k.....kkkDkkkkkkk....
.........kkk..........`.split('\n');
 sprites['Greek stickleback']=`......................
.......k..k..k........
.k.....kDkkDkkDk......
kCk..kkkddddddddkkk...
kDCkkddeddeddeddeeekk.
.kDCCeefeefeefeekwweek
.kCCffgffgffgfffkwkggk
kDCkkCgDDgDDgDDggggk..
kDk..kkDDDDDDDDDDDk...
.k.....kkkDDkkkkkk....
.........kkk..........`.split('\n');
 sprites['Brook stickleback']=`......................
.......k.k.k.k.k......
.k.....kDkDkDkDkk.....
kCk...kkjjjjjjjjjkk...
kDCkkkjjyjjyjjyjjjjkk.
.kDCCjjyllyllyllkwwjjk
.kCCjlylmylmylmlkwkllk
kDCkkkmmlmmmlmmmmmmyk.
kDk..kkyymyyymyyyyyk..
.k.....kkyykkkkkkk....
.........kkk..........`.split('\n');
 sprites['Swamp minnow']=`........kkk..........
.......keDk..........
kk....kkkkkkkkkk.....
kDkkkkedeeeedeedekk..
.kDCCeefeeeefeeewwkk.
.kDCefggfgfggffgwkek.
kDkkkgghgghggghgfgfk.
kk...kkghhhhhhhhgkk..
.......kkDkkkkkkk....
........kk...........`.split('\n');
 sprites['Fathead minnow']=`.......kkkk..........
......kDAADk.........
kk...kkkkkkkkkkkk....
kDkkkAABAABABkkkkkk..
.kDCBCBCBCDDBkkkwwkk.
.kDCBCBCBCDDCkkkwkwkk
kDkkBCDCDCDDCkkkkkwk.
kk..kkCDDDDDDCkkkkk..
.....kkDDkkkkkkk.....
......kkk............`.split('\n');
 sprites['Blackside dace']=`........kkk..........
.......kggk..........
kk...kkkkkkkkkkk.....
kgkkkedeededeedekkk..
.kgffgdfgdgdfgdgwwek.
.kgkkkkkkkkkkkkkwkkk.
kgkfkhhhhhhhhhhkhhk..
kk..kkroroorrorookk..
.....kkgykkkkkkkk....
.......kk............`.split('\n');
 sprites['Alpine bullhead']=`.....k.k..............
....kjkjkkkkk.........
.k..klljljljlk.kkk....
kjkkkkkkkkkkkkkwwkk...
kjljjAjllAjlAjAwkljk..
klljllAjAllAlljljlljk.
kjlkkmljAlmklkllAllmk.
.k...kkkmmkDkDkmmhhhk.
........kDkDkDkkhhhk..
.........kkkkkk.kkk...`.split('\n');
 sprites['Mottled sculpin']=`.....k.k.k............
....kokfkokk..........
.k..kdfdcdfdck.kkk....
kfkkkkkkkkkkkkkwwkk...
kcfddcdfccdfdcfwkfck..
kfcdfbbdfdbbcdfcdfcdk.
kcfkkbbcdfbbkddcfdcfk.
.k...kkkfdkgkgkfchhhk.
........kgkfkgkkhhhk..
.........kkkkkk.kkk...`.split('\n');
 sprites['Lez bullhead']=`......................
.......k.k............
......kDkDkkk.........
.k...kCDCDCDCk.kkk....
kDkkkkkkkkkkkkkwwkk...
kCDCDBCDDCBDCDCwkDCk..
kDCkkCDCBDCDCkDCDCDDk.
.k...kkkDDkhkhkDhhhk..
........khkhkhkkhhk...
.........kkkkkk.kk....`.split('\n');
 sprites.Ruffe=`......................
.......k.k.k.k........
......kfkfkfkfkkkk....
.k...kbcfcbcfcbcfck...
kfk..kccdccbccdccbckk.
kcfkkccdccbccdccbccdck
.kcfcdbccdccbccdcwwdck
..kfddfddbddfddbdwkddk
.kcffdffdffdffdfffffk.
kcfkkDDfDDfDDfDDfDDk..
kfk..kkDDDDDDDDDDkk...
.k.....kkfkkkkfkk.....
........kfk..kfk......
.........k....k.......`.split('\n');
 sprites['Yellow perch']=`..........k...........
.........kjk..........
.......kkjljkkk.......
.k....kljljljljkkk....
kok..kljjljjljjljjlkk.
kookklljjljjljjljjlllk
.koomlmjjmjjmjjmjwwmlk
..koymyjymyjymyjywkymk
.koomymjmymjmymjmyyyk.
kookkhhhhhhhhhhhhhhk..
kok..kkohhhhhookkkk...
.k....kkoookkkoookk...
.......koook.kook.....
........kkk...kk......`.split('\n');
 sprites.Asprete=`......................
......................
.......k.k.k..........
......kCkCkCk.kkk.....
.....kBCBCBCkkCBCk....
kkk.kkkkkkkkkkkkkkkk..
kCBkBBCCBBBCCBBBBwwkk.
.kBCABBCAABBCAABBwkBBk
kCBCCBBCCBBBCCBBBBBBBk
kkkkkDDCDDDCDDDCDDDDk.
.....kkkDkkkkDkkkkkk..
.......kCDk.kCDCk.....
........kkk..kkk......
......................`.split('\n');
 sprites.Tench=`......................
.........kkkk.........
........kjljlkk.......
......kkjjjjjjjkkk....
.kk.kkjjljjljjljjjkk..
kjjkjjlljlljlljllrrjjk
kjljjllmllmllmlllwwllk
kjjljlmmlmmlmmlmmwklmk
kjljjlmymmymmymmymmmmk
kjjkkmyymyymyymyymyyk.
.kk..kkyyyyyyyyyykk.k.
......kjjkkkkkjjkk....
.......kjjk..kjjk.....
........kk....kk......`.split('\n');
 sprites.Goldfish=`......................
........kkkkk.........
.......kfgfgfkk.......
kk....kkeeeeeeekk.....
kfkk.kedeedeedeeekk...
kgffkeefeefeefeefeekk.
.kgffefefefefefefwwfk.
..kgfgfgfgfgfgfgfwkffk
.kgffgggfgggfgggffffk.
kgffkhhghhghhghhghgk..
kfkk.kkhhhhhhhhhkk....
kk....kgfkkkkgfkk.....
......kgfk..kgfk......
.......kk....kk.......`.split('\n');
 sprites['Gengoro-buna']=`..........kkkk........
........kkAAAAkk......
.......kAABAABAAkk....
......kAABAABAABAAkk..
.k...kABBABBABBABBAkk.
kBk.kABBCBBCBBCBBCBBk.
kCBkBBCBBCBBCBBCBwwBBk
.kCBBCCBCCBCCBCCBwkBCk
.kCBCCDCCDCCDCCDCCCCCk
kCBkCDDCDDCDDCDDCDDCk.
kBk.kDDDDDDDDDDDDDDk..
.k...kkDDDDDDDDDDkk...
.......kkBkkkkBkkk....
........kkk...kkk.....`.split('\n');
 sprites['Brook trout']=`..........kk..........
....k....kjyk.........
.k.kykkkkjyjykkkk.....
kjk.kjyjjyjyjjyjykk...
kyjkjyjyjjyjjyjyjjyk..
.kjyllqllyllqlljwwjlk.
..kjlqrqllqllqrqwklllk
.kjlllqlllqrqlllqlllk.
kjykkoolooolooooloook.
kjk..kookkkkookkkkk...
.k....kwok..kwok......
.......kk....kk.......`.split('\n');
 sprites['Windermere charr']=`..........kk..........
....k....kBBk.........
.k.kBkkkkABABkkkk.....
kBk.kAAAAAAAAAAAAkk...
kABkAABAABhBAABAhBBk..
.kABBhBBBBBhBBBBwwBBk.
..kABBCBBhBBCBBhwkBBBk
.kABCCCCCCCCCCCCCCCBk.
kABkkooooooooooooooCk.
kBk..kkrorororrokkk...
.k.....kwrk..kwrk.....
........kk....kk......`.split('\n');
 sprites['Bull trout']=`......................
....k....kkk..........
.k.kCk..kCCCk.........
kCk.kkkkkkkkkkkkkkk...
kBCkAAgAAAgAAAgAAAAkk.
.kBBABBgBBoBBgBBwwBBk.
..kBgBBoBBgBBoBBwkBBBk
.kBCCCCgCCCCoCCCCCCCCk
kBCkkDDDDDDDDDDDDDkkk.
kCk..kkDDDDDDDDDDDDDk.
.k.....kwCkkkwCkkkkk..
........kk....kk......`.split('\n');
 sprites['American eel']=`................kkkk..
...............keeeek.
..............keefwwek
.....kkkkkk...keffwkfk
...kkeeeeeekk.kefggggk
..keefffffeeekkefgkkk.
.keffgggggffeeeefgk...
.kefgkkkkkgfffffgk....
keffk....kkgggggk.....
kefk.......kkkkk......
.kk...................`.split('\n');
 sprites['Japanese eel']=`......................
...............kkkkk..
...kkkk.......kAAAAAk.
..kAAAAkk....kAABAwwAk
.kAABBAAAkkkkAABBBwkBk
.kABDDBBAAAAAAABDDDDDk
kABDkkDBBBAAABBDDkkkk.
kABk..kDDBBBBBDDk.....
kBk....kkDDDDDkk......
.k.......kkkkk........
......................`.split('\n');
 sprites['Longfin eel']=`......................
......kkkkkk..........
....kkmmmmmmmkk...kkk.
...kmmjjjjjjjmmkkkjjjk
..kmjjjljjjljjjjmjwwjk
.kmjjjlllllljjjjjjwklk
kmjjjllkkkkllllllllllk
kmjjlk....kklllllllkk.
kjjlk.......kkkkkkk...
kjlk..................
.kk...................`.split('\n');
 sprites['Edible crab']=`..kkkk..........kkkk..
.kAAeek........keeAAk.
.kAkkeek......keekkAk.
.kk.keek.wwww.keek.kk.
..kAAeekkwkkwkkeeAAk..
...kkkefkkeekkfekkk...
..kkefkefkefkefkfekk..
.kefffffffffffffffeek.
kkeffefffffffffeffeekk
kdkeffffeffffeffffekdk
.kkeefffffffffffffekk.
.kdkkeeeffffffeeekkdk.
.kkddkkeeeeeeeekkddkk.
..kk.kddkkkkkkddk.kk..
......kkk....kkk......`.split('\n');
 sprites['Velvet crab']=`.kkkk............kkkk.
kslsmk..........kmslsk
kskkslk........klskksk
kk..kslkwrkkrwklsk..kk
kskkkslkkwkkwkklskkksk
.kslslkkkkkkkkkklslsk.
..kkkklmlmmmmlmlkkkk..
.kjskmmymmmmmmymmksjk.
kjjkmmmmmyymmymmmmkjjk
.kkjklmmmmmmmmmmlkjkk.
.kjkkjlmmmmmmmmljkkjk.
kjjk.kjjllllllljk.kjjk
.kkksk.kkkkkkkkk.kskk.
..kssk...........kssk.
..kkk.............kkk.`.split('\n');
 sprites['Sally Lightfoot']=`....kk..........kk....
...krrk........krrk...
..krkkrk......krkkrk..
..kk.krkww..wwkrk.kk..
.kkk..krkwkkwkrk..kkk.
krrokk.kkqqqqkk.kkorrk
.kkkrokkqoooqqkkorkkk.
kkk.kkrqogoogoqrkk.kkk
krrokkroggooggorkkorrk
.kkkrorrogggggorrorkkk
....kkrrroooorrrkk....
..kkorkkrrrrrrkkrokk..
.krokk..kkkkkk..kkork.
krokk............kkork
.kk................kk.`.split('\n');
 sprites['Snakelocks anemone']=`.Jk...kJk..kJk...kJ.
kmk.Jkkmk..kmkkJ.kmk
kmk.kmkkmkkmkkmk.kmk
.kmkkmk.kmmk.kmkkmk.
J.kmkkmkkmmkkmkkmk.J
mk.kmkmmkmmkmmkmk.km
kmkkkmmmmmmmmmmkkkmk
.kmmkmmmlmmlmmmkmmk.
..kkmmlmlmmlmlmmkk..
...kkllkkllkkllkk...
...kjllkkllkkllljk..
...kjlllllkklllljk..
...kjjllllllllljjk..
..kjjjjlllllljjjjjk.
..kkjjjjjjjjjjjjkk..
....kkkkkkkkkkkk....`.split('\n');
 sprites['Snakelocks anemone closed']=`....................
....................
......kk..kk..kk....
....kkJmkkJmkkJmk...
....kmkmkkmkkmkmk...
...kJmkmkkmkkmkmJk..
...kmkmmkmmkmmkmmk..
...kmmmmmmmmmmmmmk..
...kkmlmmlmmlmmlkk..
...kjlllllllllllkk..
...kjlkklllllkkljk..
...kjlllllkklllljk..
...kjjlllllllllljk..
..kjjjjlllllljjjjjk.
..kkjjjjjjjjjjjjjkk.
....kkkkkkkkkkkkk...`.split('\n');
 sprites['Dahlia anemone']=`...kkk.kkkk.kkk.....
..kiiikkiikkiiikk...
.kkroikkrrkkiorkiik.
kiikkrikiikirkkroik.
kiroikrkorkrkiorrk..
.kkrrorooooorrorkkk.
..kkoroookkooorokiik
.kDkkrrrooorrrkkrikk
kmmllkkkkkkkkkklmkk.
kmDllllmllllmlllBBk.
kmllkkllllllkkllljk.
kBBlkkllllllkklDDjk.
kmllllllkklllllllljk
kmlDDllllllllBBlljjk
kjjllllmllllllljjjjk
.kkkkkkkkkkkkkkkkkk.`.split('\n');
 sprites['Dahlia anemone closed']=`....................
....................
....................
.......kkkkkk.......
.....kkiooroikk.....
....kDllkkkklBBk....
...kmllmllllmlljk...
..kmDDllllBBlllljk..
..kmlllllllllDDljk..
.kBBlkkllllkklllljk.
.kmlllllkkllllmlljk.
kmmlDDllllllBBllljjk
kmlllllmllllllllljjk
kmBBlllllDDlllmDDjjk
kjjlllllllllljjjjjjk
.kkkkkkkkkkkkkkkkkk.`.split('\n');
 sprites['Starlet anemone']=`.kk....kk..kk....kk.
kDDk.kkDDkkDDkk.kDDk
.kkDkDDkDkkDkDDkDkk.
kkkkDDkDDDDDDkDDkkkk
kDDDkDDDDDDDDDDkDDDk
.kkDDDDDDDDDDDDDDkk.
...kkkDDDDDDDDkkk...
.....kCDCDDCDCk.....
.....kCkkCCkkCk.....
.....kCkkCCkkCk.....
.....kCCCkkCCBk.....
.....kCDCCCCCBk.....
......kCDCCCBk......
..kkkkkCDCCCBkkkkk..
.kttHttCDCCCBttHttk.
.kkkkkkkkkkkkkkkkkk.`.split('\n');
 sprites['Starlet anemone closed']=`....................
....................
....................
....................
....................
....................
........kkkk........
.......kDDDDk.......
......kDkDDkDk......
......kCDCCDCk......
.....kCkkCCkkBk.....
.....kCDCkkCCBk.....
.....kCDCCCCCBk.....
..kkkkkCDCCCBkkkkk..
.kttHttCDCCCBttHttk.
.kkkkkkkkkkkkkkkkkk.`.split('\n');
 sprites['Tompot blenny']=`...................k.k
......kk.kkk.kkk..kekk
..kkkkfdkffdkffdkkkek.
.kfdfekdkdfkdkffkdeek.
.kekekedkedkekdkeeffek
kfekdekefdefdefdeewwek
kekkkdeefdefdefdefwkek
.kfekdeffdffdffdfeefek
.kek.kgffgffgffgffgggk
..k..kkggfgggfggdfkkk.
......kgkkgkkgkkgdk...
.......k.kkkkkk.kgfk..
.................kkk..`.split('\n');
 sprites['Montagu\'s blenny']=`......................
......................
.....kk.kk.kk...kkk...
..kkkmmkmmkmmkkkkroook
.kmlklmkmlkmlkmllkkkk.
kmkkljkljkljklljlllmk.
kmkljlqljlqljlqljwwmlk
kmkllmllmllmllmllwkllk
.kmlmmymmmymmmymmllmk.
.kmkkkyyyyyyyyjykmmkk.
..k...kkkkkkkkkyjkkk..
...............kkk....`.split('\n');
 sprites['Butterfly blenny']=`..........kkkk........
.........kffefk.k.k...
........kfehhefkeke...
.......kfehsshefkekk..
.kk.kkkkefhsshfefkeekk
kffkfefkfefhhfeefeefek
kfdkefekefeefeefewwek.
kfkdefdefdefdefdewkefk
kfkdeffdeffdeffdfeeffk
kfdkgffggffggffgffggk.
kffkkgfggfggfggdgfkkk.
.kk..kkgkkgkkgkdfk....
.......k.kk.kk.kfgk...
................kkk...`.split('\n');
 sprites['Cushion star']=`......................
..........kk..........
.........kyyk.........
........kymmyk........
.......kymommyk.......
.kkkkkkkmmmomymkkkkkk.
kymymymmommmmommymymyk
kymmommmmmlmmmmmmommyk
.kymmmomlmmmmlmommmyk.
..kkmmmmmmmmmmmmmmkk..
....kmkkmmmmmkkmyk....
....kmkkmlmlmkkmlk....
...kymmmmkkkmmmmmyk...
...kmmommmmmmmommyk...
..kymmmmlmkkmlmmmmyk..
..kymlmlkk..kklmlmyk..
..kkyyykk....kkyyykk..
....kkk........kkk....`.split('\n');
 sprites['Ochre star']=`..........kk..........
.........kogk.........
........kogoek........
........kgogek........
........koeoek........
.kkkkk.kkogoekk.kkkkk.
kogogokkoogooekkogogok
.keogogogogogogogogek.
..kkeoogoogoogoogekk..
....kkokkogokkookk....
.....kokkoookkoek.....
.....kogokkkogoek.....
....kogoogogoogoek....
...kogogoeeeogogoek...
...kgogoekkkkogogek...
..kogoekk....kkogoek..
..kgoek........kogek..
...kkk..........kkk...`.split('\n');
 sprites['Sunflower star']=`......k....kk....k....
.....kgk..kggk..kgk...
..kk.kok..kook..kok.kk
.kggkkook.kook.kookkgk
..kookkookkookkookkook
...kkookoooooooookookk
.kkk.kooogoogooogook..
kggkkkoogogggogooookkk
kooooooggigiggigoooggk
.kkkkoogkkigikkgookook
...kkoogkkgigkkgookkk.
.kkoooogogkkkgogoook..
kgookkoogogggogookookk
.kkk.kkooogogoookkkogk
..kkkookooooooookookk.
.kgookkookkookkookkook
..kkk.kook.kook.kookkg
......kgk..kggk..kgkk.
......................`.split('\n');
 sprites['Pacific lumpsucker']=`......k..k..k.........
.....kgkkgkkgkk.......
...kkmykmykmykgkkk....
..kgmmymmymmymmymyk...
.kkmlmmmgmmmgmmmmmgk..
kgkmymmmmymmmwwmmymkk.
kmkmmmgmmmmmmwkkmmmmk.
kmmlmmmmmgmmmkkkmmyyk.
kgkmymmymmmmymmmmmkkk.
.kkklmmmmmymmmmyymyk..
...kklmfmmmmfmmlmkk...
....kkkffgffgffkk.....
.......kkkkkkkk.......`.split('\n');
 sprites['Spiny lumpsucker']=`.....k..k..k..k.......
....kDkkDkkDkkDkk.....
..kkCBkCBkCBkCBkCk....
.kDBBCBBCBBCBBCBBBkk..
.kkABBDBBBDBBBDBBBBDk.
kCkBCBBBBBBBBBwwBCBBk.
kBkBBBCBBBCBBBwkkBBBkk
kCBABBBBDBBBBBkkkBBCDk
kBkBCBBBBBBCBBBBBBkkk.
.kkABBDBBBDBBBDBCCCk..
...kkACBCBBCBCBACkk...
.....kkDDDDDDDDkk.....
.......kkkkkkkk.......`.split('\n');
 sprites['Smooth lumpsucker']=`......................
......kkkkkkkk........
....kkCCCCCCCCkkk.....
...kCCBCCBCCBCCCCkk...
.kkBBCBBBBCBBBBCCCCk..
kCkBBBBCBBBBBBwwCCCCk.
kCBABBBBBBCBBBwkkCCCk.
kCBABCBBBBBBBBkkkCCDDk
kCkBBBBBBCBBBBBBCCkkk.
.kkABBBBBBBBBCCCDDDDk.
...kABBBCBBBCCCDDDDk..
....kkADDDDDDDDDDkk...
......kkkkkkkkkkk.....`.split('\n');
 sprites['Knysna seahorse']=`..............
....kkkk......
...kfefgk.kkk.
..keewwefkgfek
..kfewkefeekkk
..kcfeeefk....
...kkefek.....
..kcfefgk.....
..kfeefggk....
.kykcfeffk....
kymkefeggfk...
.kykecfefgk...
..kkfefggfk...
...kcfeffk....
...kefcek.....
...kcfek.kkk..
....kefkkefk..
....kcfekkfk..
.....kkefeck..
.......kkkk...`.split('\n');
 sprites['White\'s seahorse']=`.....kk.......
...kkgfk.k....
...kfgfkkfk...
...kfefefekk..
..kgewwfeefekk
..kfewkefeffek
..kkfcfefkkkk.
...kkfefk.....
..kfefcfgk....
.kkefefgggk...
kykcfefcffk...
kymkefefggk...
kykecfefcfk...
.kkkfefeggk...
...kecfefk....
...kkefek.....
....kcfk.kkk..
....kefkkfek..
.....kfefcfk..
......kkkkk...`.split('\n');
 sprites['Big-belly seahorse']=`....k.k.......
...kfkfk......
...kffefkk.kk.
..kfewwefkkfek
..kcewkeffeekk
..kfeefekkkk..
...kkcffk.....
...kfefggk....
..kfcffgggk...
.kykfefgcggk..
kymkcffggggk..
kymkfefgggck..
kykkfcffgggk..
.k.kfefgcgk...
...kcfeffk....
....kfefk.kkk.
....kcfek.kfek
.....kfefkkcek
......kcfefek.
.......kkkkk..`.split('\n');
 // A crab lifts its claws, an anemone sways, a star curls an arm and a seahorse beats the fin on its back.
 for(let k of breeds['Shore crab']){let a=sprites[k];sprites[k+' beat']=a.map((r,y)=>y<6?(y?a[y-1].slice(0,7):'.......')+r.slice(7,15)+(y?a[y-1].slice(15):'.......'):r)}
 for(let k of breeds['Beadlet anemone'])sprites[k+' beat']=sprites[k].map((r,y)=>k==='Starlet anemone'?y<4?(y%2?r.slice(1)+'.':'.'+r.slice(0,-1)):r:y<6?[...r].reverse().join(''):r);
 for(let k of breeds.Starfish)sprites[k+' beat']=sprites[k].map((r,y)=>y<5?'.'+r.slice(0,-1):y>13?r.slice(1)+'.':r);
 for(let k of breeds.Seahorse)sprites[k+' beat']=sprites[k].map(r=>r.replace(/[ym]/g,c=>c==='y'?'m':'y'));
 // Closed eyes sit where the first kind's do, apart from the zebra spider, which has bigger ones.
 for(let k of breedNames)lids[k]=k==='Zebra spider'?[[3,11,'AAA'],[3,15,'AAA'],[4,11,'AAA'],[4,15,'AAA'],[5,11,'kkk'],[5,15,'kkk'],[6,12,'AA'],[6,16,'AA']]:k==='Wasp spider'?[[5,10,'AAAAA'],[6,10,'AAAAAA'],[7,11,'kkAkk']]:lids[baseOf(k)];
 Object.assign(lids,{'Ninespine stickleback':[[5,17,'lj'],[6,17,'kk']],'Greek stickleback':[[5,17,'fe'],[6,17,'kk']],'Brook stickleback':[[5,17,'ly'],[6,17,'kk']],'Swamp minnow':[[4,16,'ef'],[5,16,'kk']],'Fathead minnow':[[4,16,'AA'],[5,16,'kk']],'Blackside dace':[[4,16,'gd'],[5,16,'kk']],'Alpine bullhead':[[3,15,'jl'],[4,15,'kk']],'Mottled sculpin':[[3,15,'df'],[4,15,'kk']],'Lez bullhead':[[4,15,'DC'],[5,15,'kk']],
 Ruffe:[[6,17,'cd'],[7,17,'kk']],'Yellow perch':[[6,17,'ml'],[7,17,'kk']],Asprete:[[6,17,'BB'],[7,17,'kk']],Tench:[[6,17,'ll'],[7,17,'kk']],Goldfish:[[6,17,'ef'],[7,17,'kk']],'Gengoro-buna':[[6,17,'BB'],[7,17,'kk']],'Brook trout':[[5,16,'jl'],[6,16,'kk']],'Windermere charr':[[5,16,'BB'],[6,16,'kk']],'Bull trout':[[5,16,'BB'],[6,16,'kk']],'American eel':[[2,18,'ff'],[3,18,'kk']],'Japanese eel':[[3,18,'AA'],[4,18,'kk']],'Longfin eel':[[4,18,'jj'],[5,18,'kk']]});
 Object.assign(lids,{'Edible crab':[[3,9,'eeee'],[4,9,'kkkk']],
  'Velvet crab':[[3,8,'ll'],[3,12,'ll'],[4,8,'kk'],[4,12,'kk']],
  'Sally Lightfoot':[[3,8,'rr'],[3,12,'rr'],[4,8,'kk'],[4,12,'kk']],
  'Snakelocks anemone':[[9,7,'ll'],[9,11,'ll']],
  'Dahlia anemone':[[10,4,'ll'],[10,12,'ll']],
  'Starlet anemone':[[8,7,'CC'],[8,11,'CC']],
  'Tompot blenny':[[5,18,'ee'],[6,18,'kk']],
  'Montagu\'s blenny':[[6,17,'ll'],[7,17,'kk']],
  'Butterfly blenny':[[6,17,'ee'],[7,17,'kk']],
  'Cushion star':[[10,6,'mm'],[10,13,'mm']],
  'Ochre star':[[9,7,'oo'],[9,12,'oo']],
  'Sunflower star':[[9,8,'gg'],[9,13,'gg']],
  'Pacific lumpsucker':[[5,13,'mm'],[6,13,'mmm']],
  'Spiny lumpsucker':[[5,14,'BB'],[6,14,'BBB']],
  'Smooth lumpsucker':[[5,14,'BB'],[6,14,'BBB']],
  'Knysna seahorse':[[3,5,'ee'],[4,5,'kk']],
  'White\'s seahorse':[[4,5,'ee'],[5,5,'kk']],
  'Big-belly seahorse':[[3,5,'ee'],[4,5,'kk']]});
 for(let b of ['Shore crab','Beadlet anemone','Starfish','Seahorse'])for(let k of breeds[b])lids[k+' beat']=lids[k];
 for(let k of breeds.Butterfly)lids[k+' rest']=lids['Butterfly rest'];
}
// Natural colours, used until a coat replaces them.
const tints={'Stag beetle':{d:'#4f2230',e:'#82342f',f:'#b0512f',g:'#e08c52'},'Hazel dormouse':{d:'#a8602a',e:'#d68a3a',f:'#efb25c',g:'#ffdc94'},'Slow worm':{d:'#7a4a28',e:'#b0783a',f:'#d8a552',g:'#f4d68e'},'Leopard slug':{A:'#4a3a3a',B:'#8d7967',C:'#bba589',D:'#e6d6b8'},'Dart frog':{A:'#1b2247',B:'#2149a6',C:'#2f86e6',D:'#7cc8ff'},'Leaf insect':{j:'#3f7a35',l:'#67ab3c',m:'#9fd24c',y:'#d9ef86'},Chameleon:{j:'#1f6f5e',l:'#2fa878',m:'#62d08a',y:'#c4f2a0',r:'#d8452f',o:'#ff8b3d'},'Giant millipede':{A:'#2c2230',B:'#54404a',C:'#8b6f6c',D:'#c9ada0',e:'#d06a35'},'Bearded dragon':{d:'#7d4a2b',e:'#b9733a',f:'#dea35a',g:'#f4d08c',h:'#fff0c9',A:'#3b2c38'},Jerboa:{d:'#8a5a38',e:'#c08a52',f:'#e3b878',g:'#f6dca6',h:'#fff6e2',p:'#f2a59b'},'Desert beetle':{A:'#25304e',B:'#4a6a98',C:'#82a6cf',D:'#c9e0f4'},Tortoise:{d:'#5d4427',e:'#a5742f',f:'#d8a746',g:'#f5da83',h:'#e6cf9a',c:'#b99a66'},'Shore crab':{m:'#a9b354',l:'#7a8f3e',j:'#4c6532',y:'#d9d98a'},Shanny:{d:'#57583a',e:'#8b8450',f:'#b7aa6a',g:'#e3d9a2'},Starfish:{o:'#ee8a4a',e:'#c4612f',f:'#f7ab6a',g:'#ffd09a',h:'#fff0d2'},Lumpsucker:{f:'#5f7fa8',g:'#86a5c4',e:'#3f5a82',c:'#c4502f',i:'#e8804a'},Seahorse:{e:'#8f7440',f:'#c4a45a',g:'#ecd68e',y:'#cfe07a',m:'#9fb95a'},'Arctic char':{j:'#23554a',l:'#399982'},Eel:{j:'#23554a',l:'#399982',y:'#fff1b2'},Minnow:{d:'#7d6c45',e:'#b8a062',A:'#4a5568',f:'#d8c07c'},'Garden spider':{r:'#8a4a26',o:'#c87a3a',f:'#eab06a',A:'#7a4a30',B:'#a8683c'},'Wasp spider':{f:'#ffd23f',D:'#fff6d8',A:'#8a8694',B:'#c3bfc6'},'Zebra spider':{A:'#4b4757',D:'#f2ece2'},
 'Common lizard':{g:'#c9a06a',f:'#a3744a',e:'#825639',d:'#5d3b2c'},'Wall lizard':{g:'#d2c7a6',f:'#a59a7f',e:'#7d745f',d:'#514a42'},'Green lizard':{g:'#c6ee4e',f:'#84cf3c',e:'#4fa53a',d:'#2f7a3a'},
 'Small tortoiseshell':{e:'#c4452a',f:'#ff8a3a',g:'#ffd96b'},'Large blue':{e:'#3a6fc0',f:'#5fa8ea',g:'#a9dcff'},Swallowtail:{f:'#f2cf55',g:'#fff0a0'},
 'Pool frog':{y:'#d6d77e',m:'#a3a146',l:'#7c7d35',j:'#4c5227',g:'#f0ea96'},'Tree frog':{y:'#eaff8f',m:'#a9e83a',l:'#66bb35',j:'#3a8a3c'},'Moor frog':{y:'#c4f0ff',m:'#6fc0ee',l:'#4390cf',j:'#2a5f9e',d:'#4a5a86'},'Moor frog brown':{y:'#e6c79a',m:'#b98a5c',l:'#91653f',j:'#66442f',d:'#4e3128'},
 'Ninespine stickleback':{A:'#3c4450',j:'#3f5a3a',l:'#6f8a3f',m:'#a8b45a'},'Greek stickleback':{d:'#7a5a34',e:'#a8844a',f:'#cfae68',g:'#ecd79a'},'Brook stickleback':{j:'#4a5f33',l:'#7d9440',m:'#b4bf5a',y:'#e8e6a0'},
 'Swamp minnow':{d:'#6b5a2c',e:'#a98f3f',f:'#d2b654',g:'#ecd884'},'Fathead minnow':{A:'#3b3644',B:'#6f675f',C:'#a89c86',D:'#d8caa6'},'Blackside dace':{d:'#5c6b34',e:'#8f9a48',f:'#c7b95a',g:'#f0dc6a',r:'#e0402f',o:'#ff6a45'},
 'Alpine bullhead':{A:'#23302f',j:'#2c4c44',l:'#4f7f6b',m:'#8dbb98'},'Mottled sculpin':{b:'#4a3428',c:'#6a4a30',d:'#9a7440',f:'#cfa763',g:'#e6cc8c'},'Lez bullhead':{B:'#7f6a4c',C:'#b09a74',D:'#e2cfa0'},
 Ruffe:{b:'#4a3a26',c:'#8b6d3e',d:'#b39257',f:'#d4b57a',D:'#efe3bf'},
 'Yellow perch':{j:'#3f5a2c',l:'#8d9a34',m:'#d9bd3f',y:'#f3dc6a',o:'#ff8a35',h:'#fff3c8'},
 Asprete:{A:'#3c332c',B:'#6b5a48',C:'#a08a6e',D:'#d8c8a8'},
 Tench:{j:'#3f4a24',l:'#667534',m:'#94a043',y:'#c9bd5c',r:'#e0452a'},
 Goldfish:{d:'#c24a20',e:'#ec6b2b',f:'#ff9a3c',g:'#ffc766',h:'#ffe9b0'},
 'Gengoro-buna':{A:'#4d5a63',B:'#8796a0',C:'#b9c4c8',D:'#e9ede6'},
 'Brook trout':{j:'#3d4a2c',l:'#6c7a3e',y:'#c8c46a',q:'#6fa8c8',r:'#e8412f',o:'#f2853a'},
 'Windermere charr':{A:'#2f4350',B:'#5d7a86',C:'#93a9a6',o:'#e8713a',r:'#c23f2c',h:'#ffd9a0'},
 'Bull trout':{A:'#4a4a3c',B:'#7c7a58',C:'#aaa77c',D:'#e8e0bd',g:'#f2dc8a',o:'#f08a3c'},
 'American eel':{e:'#6b5a2e',f:'#a8923e',g:'#efd978'},
 'Japanese eel':{A:'#3f4d4a',B:'#6f8379',D:'#eef0dc'},
 'Longfin eel':{j:'#2c2420',l:'#4d3d33',m:'#8a7058'},
 'Edible crab':{d:'#8a3f2c',e:'#b9603c',f:'#dd9061'},
 'Velvet crab':{j:'#36384c',l:'#575a72',m:'#857f86',y:'#b8aa9a'},
 'Sally Lightfoot':{r:'#d8402c',o:'#f0693a',g:'#ffd05e'},
 'Snakelocks anemone':{m:'#7fa85a',l:'#527f45',j:'#36603c',J:'#a763b5'},
 'Dahlia anemone':{r:'#a83446',o:'#d9566a',i:'#ffc2b4',l:'#7d8b57',m:'#a8b47a',j:'#566340',B:'#8d8794',D:'#efe0c8',G:'#8f2238'},
 'Starlet anemone':{D:'#f0e4d4',C:'#d3bfac',B:'#a8937f',t:'#c9a46b',H:'#a27d4e'},
 'Tompot blenny':{d:'#7c3f2a',e:'#b3623c',f:'#dc9a62',g:'#f2cf96'},
 'Montagu\'s blenny':{j:'#55583f',l:'#8a8b5e',m:'#b6b384',y:'#dfdcb4'},
 'Butterfly blenny':{d:'#6d4a3c',e:'#a27b5e',f:'#cfae88',g:'#eed9b4'},
 'Cushion star':{l:'#7d8a4e',m:'#a9ac64',y:'#d9cf8c',o:'#e09a55',j:'#566238'},
 'Ochre star':{e:'#6b3f86',o:'#a06cb8',g:'#e3b9ee'},
 'Sunflower star':{o:'#e8743c',e:'#c4502e',g:'#ffb25a',i:'#ffd79a'},
 'Pacific lumpsucker':{m:'#7ea05c',l:'#567a4a',y:'#c7cf86',f:'#e8a15c',g:'#ffd596'},
 'Spiny lumpsucker':{A:'#4b5160',B:'#7b8290',C:'#aeb3b8',D:'#dfdfd8'},
 'Smooth lumpsucker':{B:'#7a6f86',A:'#564d63',C:'#a99db0',D:'#dad0d6'},
 'Knysna seahorse':{e:'#8c6a45',f:'#b18c5e',g:'#d8ba88',c:'#5d4430'},
 'White\'s seahorse':{e:'#a0813a',f:'#c9a94c',g:'#f0dc8c',c:'#705827'},
 'Big-belly seahorse':{e:'#d79a2c',f:'#f6c64a',g:'#fff0b0',c:'#7d4f1e'}};
for(let [k,edits] of Object.entries(lids)){
 let rows=sprites[k].slice();
 for(let [y,x,text] of edits)rows[y]=rows[y].slice(0,x)+text+rows[y].slice(x+text.length);
 sprites[k+' eyes shut']=rows
}
// Large scenes use full-size drawings. Never enlarge an icon to fill them.
art('bigFrog','................................................................. ...............kkkkkkk.....................kkkkkkk............... .............kkyyymmmmkk.................kkyyymmmmkk............. ............kyyyymymmmmmk...............kyyyymymmmmmk............ ...........kyyynnnnnnnmmmk.............kyyynnnnnnnmmmk........... ..........kyyyngggggggnmmmk...........kyyyngggggggnmmmk.......... .........kmmyngggkkkkggnmmmk.........kmmynggkkkkgggnmmmk......... .........kmynggwwkkkkkkgnmmkkkkkkkkkkkmyngkwwkkkkgggnmmk......... .........kmmngwwwwkkkkkgnmmmmmmmmmmmmmmmngwwwwkkkkggnmmk......... ........kmmnggwwwwkkkkkkfnmmmmmmmmmmmmmngkwwwwkkkkkgfnmlk........ ........kmmnggkwwkkkkkkkfnmmmmmmmmmmmmmngkkwwkkkkkkffnmlk........ ........kmmnggkkkkkkkkkkfnmmmlllmmmmmmmngkkkkkkkkkkffnmlk........ ........kmmnggkkkkkkkkkkenmmmlllmmmmmmmngkkkkkkkkkkfenmlk........ ........kmmmnggkcccccckknmmmmmmmmlllmmmmnkkcccccckfenmljk........ .........kmmnggkccccwwkenmmmmmmmmlllmmmmngkcccccwweenmmk......... ........kmmmmnffkcccckenmmmmmmmmmmmmmmmmmnfkcccckeenmmmmk........ .......kmmmmmmnffekkeenmmmmmmlmmmmmlmmmmmmnffkkeeenmmmmmmk....... .......kmmmmmmmnnnnnnnmmmmmmmjmmmmmjmmmmmmmnnnnnnnmmmmmmmk....... ......kmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmk...... ......kmmmyyyynmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmnyyyymmmk...... ......kmmmyyyyynmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmnyyyyymmmk...... ......kmmmyyyyyynmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmnyyyyyymmmk...... ......kmmmyyyyyyynmmmmmmmmmmmmmmmmmmmmmmmmmmmmmnyyyyyyymmmk...... .......kmmyiiiiiyynnnmmmmmmmmmmmmmmmmmmmmmmmnnnyyiiiiiymmk....... .......kmmiiiiiiiyyyynnnmmmmmmmmmmmmmmmmmnnnyyyyiiiiiiimmk....... ........kmiiiiiioyyyyyyynnnnnmmmmmmmnnnnnyyyyyyyiiiiiiomk........ ........kkmiiiooyyyyyyyyyyyyynnnnnnnyyyyyyyyyyyyyiiioomkk........ ......kkaaammmyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyymmmaaakk...... .....kaammmmmmmyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyymmmmmmmaak..... ....kammmmmmmmmmmmyyyyyyyyyyyyyyyyyyyyyyyyyyyyymmmmmmmmmmmmak.... ...kammmmlllmmmjmmmmmyyyyyyyyyyyyyyyyyyyyyyymmmmmjmmmlllmmmmak... ..kammmmlllllmmmajjjmmmmmmmmmmyyyyymmmmmmmmmmjjjajmmlllllmmmmak.. ..kammmmmlllmmmmammljjajDDDmmmmmmmmmmmDDDjajjlllajmmmlllmmmmmak.. .kammmmmmmmmmmmmammlllaDDDDDDDDDDDDDDDDDDDammlllajmmmmmmmmmmmmak. .kammlllmmmmmmmmammllljawwwwwwwwwwwwwwwwwammmlljajmmmmmmmlllmmak. .kammlllmmmllmmmammllljawwwwwwwwwwwwwwwwwammllljajmmllmmmlllmmak. .kammlllmmmllmmllammlljawwwwwwwwwwwwwwwwwammlllajjmmllmmmlllmmak. .klmmmmmmmmmmmmllammlljawwwwwwwwwwwwwwwwwammlllajjmmmmmmmmmlljjk. .kammmmmmmmmmmmmlammlljawwwwwwwwwwwwwwwwwammlllajmmmmmmmmmmljjak. .kallmmmmmmmmmmmlammlljawwwwwwwwwwwwwwwwwammlljaammmmmmmmlljjjak. ..klllmmmmmmmmmllammlllawwwwwwwwwwwwwwwwhammlljammmmmmmmllljjjk.. ..kajllllllllllljjamlllawwwwwwwwwwwwwwhhhammllalllllllllljjjjak.. ...kajllllllllljjjamlllahhwwwwwwwwhhhhhhhammllallllllllljjjjak... ....kajjjjjjjjjjjjammllahhhhhhhhhhhhhhhhhammllajjjjjjjjjjjjak.... ...kkkajjjjjjjjjjaammllahhhhhhhhhhhhhhhhDammllaajjjjjjjjjjakkk... ..kmmmkkmmmjmmmmmmkamlajmmmhhhhhhhhhhhmmmaamlakmmmmmmjmmmkkmmmk.. .kmymmlmymamyamymmlammmmymmlahhhhhDDamymmlmmmamymmlamlammlmymmlk. .kmmmlammmammammmlamymmlamllaDDDDDDDammmamymmlammllallamllammllk. ..klllkklllkllllllkmmmllallkkkDDDDDkkkllammmllkllllllklllkklllk.. ...kkk..kkk.kkkkkk.klllkkkk...kkkkk...kkkklllk.kkkkkk.kkk..kkk... ....................kkk...................kkk....................')
art('bigFrogLids','................................................................. ................................................................. ................................................................. ................................................................. ...............yyyymmm.....................yyyymmm............... ..............yyyyyymmm...................yyyyyymmm.............. .............yyyyyymmmmm.................yyyyyymmmmm............. ............yyyyyymmmmmmm...............yyyyyymmmmmmm............ ............yyyyymmmmmmmm...............yyyyymmmmmmmm............ ............mmmmmmmmmmmmm...............mmmmmmmmmmmmm............ ...........mnmmmmmmmmmmmnm.............mnmmmmmmmmmmmnm........... ...........mnmmmmmmmmmmmnm.............mnmmmmmmmmmmmnm........... ...........mmnnmmmmmmmnnmm.............mmnnmmmmmmmnnmm........... ............mmjnnmmmnnjmm...............mmjnnmmmnnjmm............ ............mmmjjnnnjjmmm...............mmmjjnnnjjmmm............ .............mmmmjjjmmmm.................mmmmjjjmmmm............. ..............mmmmmmmmm...................mmmmmmmmm.............. ...............mmmmmmm.....................mmmmmmm...............')
art('bigLog','...........................keeek.................... ..........................keeeedk................... ..........................keeeedk................... .........................keeeeddk................... .........................keddddck.kkkkkkk........... .....................kkkkkeddccckkyyyyyymkk......... ....................kyyyymddccckyyyyyyymmllk........ ...................kyyyyymldccckmyyymmmllljkk....... .........kkkkkkkkkkmyyymmlljmcmylmmmllllljjkmkk..... .......kkcccccccgggglllllljldcylgllllljjjlygdddk.... ......kccdfffffdccgggjjjjjlccclggjlggjlggjldddddk... .....kcdffffgffffdcffjffffcccffffjfffjfggjfdddddk... ....kcdffgggggggffdcffffffffffffffffefffffddddddck.. ....kcffggeeeeegdffceeddddeeedeeeedddddeefddddddck.. ...kcdfggeegggeddgfdceeeedeeeeeeeeeeeeeeeedddddcck.. ...kcffgeeggggdeegffceeeeeeedeeeeeeeeeeeeddddddccck. ...kcfggeggddddgeggfceeeeeeeeeedeeeeeeeeeddddddccck. ...kcfggegdffddgeggfcddddcccccccddcdcccccdddddcccbk. ...kcfggegdfefdgeggfcddddddddddddddddcdddddddccccbk. ...kcfggegdeffdgeggfcddcddddddddddddddddccddcccccbk. ...kcfggegedddggeggfcccccccddccccccccccddccccccccbk. ...kcffgeegggggeegffcbbccccbbbbbbbccccbbbcccccccbbk. ...kcdfgeeegggeeggfdccccccccccccbcccccccccccccccbk.. ....kcffggeeeeeggffccccccccccccccccbcccccccccccbbk.. ....kcdffgggggggffdcbbbbbbbbbbbbbbbbbbbbbbccccbbbk.. .....kcdffffgffffdcbbbbbbbbbbbbbbbbbbbbbbbbcbbbbk... ......kccdfffffdccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbk... .......kkccccccckkkkkkkkkkkkkkkkkkkkkkkkkkkkbbbk.... .........kkkkkkk............................kkk..... ....................................................')
art('bigRock','.............................................. .............................................. ........................kkkkkkkkk............. .......................kyyyyyyymmk............ .....................kkyyyyyyymmmlk........... ...................kkDmyyyymmmmllljk.......... .................kkDDDDlmmllllllljkkkk........ ..............kkkDDDDDDDllllljjjjDkmmmkk...... .............kwDDDDDCCCCCCDDDDDDDmmmmmllk..... ............kkDwDDDDDDDDDDDDDDDDDmmmllljk..... ...........kDDDwwDDDDDDDDDDDDDDDDllllljjk..... ..........kkDCCCwDDDDDDDDDDDDDDDAAAjjjkk...... .........kDDDCCCwwDDDDDDDDDDDDDDAAAAAAAk...... ........kkDCCCCCCwDDDDDDDDDDDDDAAAAAAAAAk..... .......kDDDCCCCCCCwCCCCCCCCCCCAAAAAAAAAAAk.... ......kkDCCCCCCCCCDBBBBBBBBBBBAAAAAAAAAAAk.... .....kDDDCCCCCCCCDDBBBBBBBBBBBAAAAAAAAAAAAk... .....kDCCCCCCCCCCDBBBBBBBBBBBBBAAAAAkkkAAAk... .....kCCCCCCCCCCCDBBBAAAAABBBBBAAAAAAAAAAAk... .....kCCCCCCCCCCCDBBBBBBBBBBBBBAAAAAAAAAAAk... .....kCCCBBBBCCCDDBBBBBBBBBBBBBAAAAAAAAAAAk... ....kCCCCCCCCCCCDBBBBBBBBBBBBBBBAAAAAAAAAAk... ....kCCCCCCCCCCCDBBBBBBBBBBBBBBBAAAAAAAAAAAk.. ....kjCCCyCCCjCCDjBBByBBAjAAAjBBAyAAAjkkkjAk.. ....kjjCCjyCCyjCDjjBBjyBByjBBjjBAjyAAyjAAjjk.. ...kCymjCmjyBjymBymjBmjyBjymBymjBmjyAjymAymk.. ...kmjamjamjamjamjamjamjamjamjamjamjamjamjak.. ...kamlamlamlamlamlamlamlamlamlamlamlamlamlk.. ....kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk... .............................................. ..............................................')
art('keeperMan','........kk...kk.......... .......kyyk.kmmk......... ......kyymmkmmllk........ .......kmmmklllk......... .......kkkljlvkkkk....... .....kkvvvvjvvvvvvkk..... ....kutuuuujtvvvvvttk.... ...kuutuuuuutvvvttattk... ..kuuutuuuuutvvtttatttk.. .kuuutuuuuuutvtttttatttk. kvuuutuuuuuutvtttttattttk kvvuutuuuuuutttttttattttk kvvvtuuuuuuvttttttttatttk kvvvtvvvvvvvttttttttatttk kvvvtvvvvvvvttttttttatttk kgggggggggggggggggggggggk kfffffffffffffffffffffffk keeeeeeeeeeeeeeeeeeeeeeek .kccccccccccccccccccccck. .kcccccpccccccccccccccck. kcccccppppccccccccppcbbbk .kccccpppppppccccppppbbk. .kppcpppppppppppppppppbk. kppHpppppppppppppppppppk. kpHHppppppppppppppppppHk. .kpppppppppppppppppppHk.. ..kcpppiiippppppppiiiHk.. ...kpppiiippppppppiiiHk.. ....kppppppppbppbpppHk... .....kppppppppbbppHHk.... ......kppppppppppHHk..... .......kkHHHHHHHHkk...... .......kkkkkkkkkkk....... ....kkkwmmmjjjjllwkkk.... ...kkjhwwmmjgjlllwDakk... ..kkjlhjjjmjejlljaDaakk.. ..kkjlhjjjjjjjjjjaDaakk.. ..kkjlhjjjjjjjjjjaDaakk.. ..kkjlhwwwwwwwwwwwDaakk.. ...kkkkkkkkkkkkkkkkkkk...')
art('bigMabel','......................kkkkk...kkkkk..................... .....................kyyyyyk.kmmmmmk.................... ....................kyyyyymmkmmmmmllk................... ....................kmmmmmlljllllljjk................... .....................klllllkjkkjjjkk.................... ...................kkddddhhhjhhhddddkk.................. ..................kddhhhhhhhjhhhhhhhddk................. ................kkdhhhhhhhhhhhhhhhhhggdkk............... ...............kddhhhhhhhhhhhhhhhhhggggddk.............. ..............kdhhhhhhhhhhhhhhhhhhhgggggfdk............. ..............kdhhhhhheehhhhhhhhhhggggggfdk............. .............kdhhhhhhhhhhhhhhhhhheegggggffdk............ .............kdhhhhhhhhhhheehhhggggggggfffdk............ .............kdhhhhhhhhhhhhhhgggggggggffwfdk............ .............kdhhhheehhhhhhgggggggggewwwwwdk............ .............kdghhhhhhhggggggggggggfwwwwwwdk............ .............kdmmmmggggggggggggggfffwwfffwwk............ .............kdllllmmmmmmmmmmmmmmmmmwwfffwwwk........... ..........kkkkkjjjjlllllllllllllllllwwfffwwkkkk......... ......kkkkddddddhhhjjjjjjjjjjjjjjjjjwwwwwwdddddkkkk..... ....kkddddhhhhhhhhhhhhhhhhhhhhhhhhhhhwwwwwgggggddddkk... ...kddhhhhhhhhhhhhhhhhhhhhhhhhhhhhhgggggwggggggffffddk.. ..kdhhhhhhhhhhhhhhhhhhhhhhhhhhggggggggggggggffffffffedk. ..kdggghehhhehhhehhgegggegggegggegggegggefffefffefeeedk. ...kddgggggggggggggggggggggggggggfffffffffffffeeeedddk.. ....kkddddggggegggegggefffefffefffefffefeeeeeedddddkk... ......kkkkddddddffffffffffffffffeeeeeeeddddddddkkkk..... ..........kbdddcdddddddddddddddddddddddddcccbbk......... ..........kbdddccdcbcccbcbpppppbccccbdcccccbbbk......... ..........kbdddbdccpppppbppppppppppppbcccbcbbbk......... .........kbdddcpbcbpppppppppppppppppppbcbpcbbbbk........ .........kbcddcppbpppkkkpppppppppkkkpppbppcbbbbk........ .........kbccdcpppppkwwkkpppppppkwwkkpppppcbbbbk........ .........kbccccpppppkwkkkpppppppkwkkkpppppcbbbbk........ .........kbbbbcpppppkkkkkpppppppkkkkkpppppcbbbbk........ .........kbdddcpppppkkkkkpppppppkkkkkpppppcdddbk........ ........kbddddcpppppkkkdkpppppppkkkdkpppppcddddbk....... .......kbddddddcpiiiikkkppppddpppkkkiiiipcdddddcbk...... .......kbddddddciiiiiipppppppppppppiiiiiicdddddcbk...... .......kbdddddcciiiiiipppppppppppppiiiiiidddddccbk...... ......kbddddddccciiiipppbpppppppbpppiiiicdddddcccbk..... ......kbdddddcccccppppppbbbooobbbppppddcdddddccccbk..... ......kbddddcccccbcpppppppbbbbbpppppddcbddddcccccbk..... ......kbdddcccccbbccppppppppppppppdddcbbdddcccccbbk..... ......kbccccccccbbbbcpppppppppppddddcbbbccccccccbbk..... ......kbcccccccbbbbbbcccppppppdddcccbbbbcccccccbbbk..... ......kbccccccbbbbbbbbbbcccccccccbbbbbbbccccccbbbbk..... .......kbccccbbbbk....................bkbccccbbbbk...... .......kbcccbbbbbk.....................kbcccbbbbbk...... .......kbbbbbbbbbk.....................kbbbbbbbbbk...... ........kbbbbbbbk.......................kbbbbbbbk....... .........kbbbbb...........................bbbbbk........ ..........kbb...............................bbk......... ...........k.................................k..........')
art('bigMabelBody','...............kbbbbbbbdddddddddddbbbbbbk............... ...............kbbbbbbbdddddddddddbbbbbbk............... ...............kbbbbbbbdddddddddddbbbbbbk............... ...............kbbbbbbbdddddddddddbbbbbbk............... ...............kbbbbbbbdddddddddddbbbbbbk............... ...............kbbbbbbbeeeeeeeeeeebbbbbbk............... ...............kbbbbbbbppppppppeeebbbbbbk............... ...............kbbbwwbbppppppppeeebDDbbbk............... ..............kkbbwmmwwppppppppeewwjjDbbkk.............. ...........kkkhhhlwmmmmwwjjjjjjwwlljjDaDDDkkk........... ..........kjllhhhjjwmmmmmwwjjwwlllljjjjDDDaaak.......... ........kkjlllhhhjjjwmmjmmmkklllljjjjjjDDDaaaakk........ .......kjllljjjhhhjjjjmjjmmgflllljjjjjDDDajaaaaak....... .......kjllljjjhhhjjjjjmjjmfelljjjjjjjDDDjaaaaaak....... .......kjllljjjhhhjjjjjjjmjjjljjjjjjjjDDDajaaaaak....... .......kjllljjjahhhjjjjjmjjjjljjjjjjjDDDnjaaaaaak....... .......kjllljjjahhhjjjjmjjjjjjjjjjjjjDDDnajaaaaak....... .......kjllljjjajwwwwwwwwwwwwwwwwwwwwwwjnjaaaaaak....... .......kjllljjjajwghhhhhhhhhhhhhhhhhDgDjnajaaaaak....... .......kjllljjjajwhhhhhhhhhhhhhhhhhhDDDjnjaaaaaak....... .......kjllljjjajwhhhhhhhhhhhhhhhhhhDDDjnajaaaaak....... .......kjllljjjajwhhhhhhhhhhhhhhhhhhDDDjnjaaaaaak....... .......kjllljjjajwhhhhhhhhhhhhhhhhhhDDDjnajaaaaak....... .......kjllljjjajwhhhhhhhhhhhhhhhhhhDDDjnjaaaaaak....... .......kjllljjjajwhhhhhhhhhhhhhhhhhhDDDjnajaaaaak....... .......kjllljjjajwhhhhhhhhhhhhhhhhhhDDDjnjaaaaaak....... .......kjllljjjajwhhhhhhhhhhhhhhhhhhDDDjnajaaaaak....... .......kjllljjjajwhhhhhhhhhhhhhhhhhhDDDjnjaaaaaak.......')
art('bigKeeperMan','........................................................ ......................kkkkk...kkkkk..................... .....................kyyyyyk.kmmmmmk.................... ....................kyyyyymmkmmmmmll.................... ....................kmmmmmlljllllljj.................... .....................klllllkjkkjjjkk.................... ..........................kjjk.......................... ......................kkkkkjjkkkkk...................... ...................kkkuuvukjjkuvuukkk................... .................kkuuuuvuuuuvuuuvuuuukk................. ...............kkuuuuuuvuuuuvuuuvuuuvvvkk............... ..............kkuuuuuuvuuuuuvuuuvtvvvvvvkk.............. .............kkuuuuuuuvuuuuuvvvvvtvvvvvvvkk............. ............kkuuuuuuuvuuuvvvtvvvvvtvvvvvttkk............ ...........kkuuuuuuuuvvvvvvvtvvvvvtvtttttttkk........... ...........kuuuuuuvvtvvvvvvvtvvvvttattttttttk........... ..........kuuuuvvvvvtvvvvvvvtttttttatttttttttk.......... ..........kvvvvvvvvtvvvvvvttatttttttattttttttk.......... ..........kvvvvvvvvtvvttttttatttttttatttttaaak.......... ..........kvvvvvvvttttttttttatttttttataaaaaaak.......... .........kgvvvvtttatttttttttattttttanaaaaaaaagk......... .........kfggggtttatttttttttattaaaaanaaaaggggfk......... .........keffffgggggtttttttanaaaaaaagggggffffek......... .........kteeeefffffggggggggggggggggfffffeeeetk......... .........katttteeeeeffffffffffffffffeeeeettttak......... .........kaaaaattttteeeeeeeeeeeeeeeetttttaaaaak......... .........kaaaaaaaaaattttttttttttttttaaaaaaaaaak......... ..........kkkaaaaaaaaaaaaaaaaaaaaaaaaaaaaaakkk.......... ............kkkkkkaaaaaaaaaaaaaaaaaaaakkkkkk............ ............kdbbbbbbbbbbbbbbbbbbbbbbbbbbbbbk............ ............kcddccddcccddpcccdcccccpbbbbbbbb............ ...........kdcddccdcccppppccccccpppbbbbbbbbbk........... ...........kdccccccpccccppppccppppccccbbbbbbk........... ..........kkkcccccpckkkppppppppppckkbbbbbbbkkk.......... .........kpppkccpppkwwkkppppppppkwwkkpppbbkpppk......... ........kpppppccpppkwkkkppppppppkwkkkpppbbpppppk........ ........kppeepcppppkkkkkppppppppkkkkkpppdbpeeppk........ ........kppeepcppppkkpkkppppppppkkpkkpppdbpeeppk........ ........kppeepcpppppkkkppppppppppkkkppppdbpeeppk........ ........kppeppcpppppppppppppppppppppppppdbppeppk........ .........kpppkciiiippppppppdddpppppppiiiibkpppk......... ..........kkkkiiiiiipppppppddpppppppiiiiiikkkk.......... .............kkiiiippppppppppppppppppiiiikk............. ..............kkpppppppbppppppppbppppdddkk.............. ...............kkpppppppbwwwwwwbppppdddkk............... ................kkpppppppbbbbbbppppdddkk................ .................kkppppppppppppppddddkk................. ...................kkdpppppppppddddkk................... .....................kkkdddddddddkk..................... ........................kkkkkkkkk....................... ........................................................ ........................................................ ........................................................ ........................................................')
art('bigKeeperManBody','.....................kddddddddddddk..................... .....................kddddddddddddk..................... .....................kddddddddddddk..................... .....................kddddddddddddk..................... .....................kddddddddddddk..................... .....................keeeeeeeeeeeek..................... ...................kkkeppppppppeeekkk................... ...............kkkkwwkpppppppppeeekDDkkkk............... ............kkkjllwmmwwppppppppeewwjjDaaakkk............ ..........kkjlhhhjwmmmmwwjjjjjjwwlljjDaDDDaakk.......... ........kkjlllhhhjjwmmmmmwwjjwwlllljjjjDDDaaaakk........ ......kkjllljjhhhjjjwmmjmmmkklllljjjjjjDDDaaaaaakk...... .....kjllljjjjjhhhjjjjmjjmmgflllljjjjjDDDjjajaaaaak..... .....kjllljjjjjhhhjjjjjmjjmfelljjjjjjjDDDjjjaaaaaak..... .....kjllljjjjjhhhjjjjjjjmjjjljjjjjjjjDDDjjajaaaaak..... .....kjllljjjajjhhhjjjjjmjjjjljjjjjjjDDDjjnjaaaaaak..... .....kjllljjjajjhhhjjjjmjjjjjjjjjjjjjDDDjjnajaaaaak..... .....kjllljjjajjjwwwwwwwwwwwwwwwwwwwwwwjjjnjaaaaaak..... .....kjllljjjajjjwghhhhhhhhhhhhhhhhhDgDjjjnajaaaaak..... .....kjllljjjajjjwhhhhhhhhhhhhhhhhhhDDDjjjnjaaaaaak..... .....kjllljjjajjjwhhhhhhhhhhhhhhhhhhDDDjjjnajaaaaak..... .....kjllljjjajjjwhhhhhhhhhhhhhhhhhhDDDjjjnjaaaaaak..... .....kjllljjjajjjwhhhhhhhhhhhhhhhhhhDDDjjjnajaaaaak..... .....kjllljjjajjjwhhhhhhhhhhhhhhhhhhDDDjjjnjaaaaaak..... .....kjllljjjajjjwhhhhhhhhhhhhhhhhhhDDDjjjnajaaaaak..... .....kjllljjjajjjwhhhhhhhhhhhhhhhhhhDDDjjjnjaaaaaak..... .....kjllljjjajjjwhhhhhhhhhhhhhhhhhhDDDjjjnajaaaaak..... .....kjllljjjajjjwhhhhhhhhhhhhhhhhhhDDDjjjnjaaaaaak.....')
art('keeperArm','....k21112223............. ....k21112223............. ...k211122253............. ...k211122253............. ..k211122225.............. ..k211122225.............. .k2111222225.............. .k21112222235kkk.......... .k2111222223444wwkkk...... .k2112222232222wwpppkkk... .k2222222222222Dwpppppkk.. .k2222222222233Dpppppppk.. ..k222222233333Dppppeppk.. ..kk3333333333kDepppppek.. ....kkkkkkkkkkkkkeeeeek... .................kkkkk....');
art('keeperManArm','..k21112223............... ..k21112223............... ..k211122253.............. .k211122253............... .k2111222225.............. .k2111222225.............. k2111122225............... k21112222235kkkk.......... k21112222234444wwkkk...... k21122222322222wwpppkkk... k22222222222222Dwpppppkk.. k22222222222233Dpppppppk.. .k2222222333333Dppppeppk.. .kk333333333333Depppppek.. ...kkkkkkkkkkkkkkeeeeek... .................kkkkk....');
art('keeperWave0','........................ ........................ ........................ ........................ .........k..k........... ........kpkkpkk......... .......kppkppkpk........ .......kppkppkppk....... .......kpppppppk........ ......kppppppppk........ ......kppppppppk........ .......kpppppeek........ ........kppppek......... .......kwwwwwwwk........ ......kwwwwwwDDk........ .......kwwwwwDDk........ ......klljjjjjaak....... ......klljjjjjaak....... .....klljjjjjjaak....... .....klljjjjjaak........ .....klljjjjjaak........ ....klljjjjjaak......... ....klljjjjjaak......... ...klljjjjjjaak......... ...klljjjjjaak.......... ..klljjjjjjaak.......... ..klljjjjjaak........... ..klljjjjjaak........... .klljjjjjaak............ .klljjjjjaak............ klljjjjjjaak............ klljjjjjaak............. klljjjjjaak............. .klljjjaak..............')
art('keeperWave1','........................ ........................ ........................ ........................ ........k.kk............ .......kpkppkk.......... ......kppkppkpk......... .....kpppkppkppk........ .....kpppppppppk........ ....kppppppppkk......... ....kpppppppek.......... .....kpppppeek.......... ......kppppek........... .....kwwwwwwwk.......... ....kwwwwwwDDk.......... .....kwwwwwDDk.......... ....klljjjjjaak......... ....klljjjjjaak......... ....klljjjjjaak......... ...klljjjjjaak.......... ...klljjjjjaak.......... ...klljjjjjaak.......... ...klljjjjjaak.......... ..klljjjjjaak........... ..klljjjjjaak........... ..klljjjjjaak........... .klljjjjjaak............ .klljjjjjaak............ .klljjjjjaak............ .klljjjjjaak............ klljjjjjaak............. klljjjjjaak............. klljjjjjaak............. .klljjjaak..............')
art('bigBook','...........................kk......... ..........................krrk........ ..........................krrk........ ....kkkkkkkkkkkkkkkkkkkkkkkrrkkkkkk... ...kccccceeeeeeeeeeeeeeeeeerreeeeeek.. ...kcdcccbeddddddddddddddddrrddddcbk.. ...kcdcccbeddddddddddddddddrrddddcbk.. ...kcdcccbedgggddddddddddddddgggdcbk.. ...kcdcccbedgggffffffffffffffgggdcbk.. ...kfffffbedgggddddddddddddddgggdcbk.. ...kdddddbeddfddddddddddddddddeddcbk.. ...kcdcccbeddfddddddddddddddddeddcbk.. ...kcdcccbeddfddddddddddddddddeddcbk.. ...kcdcccbeddfddddddddaaaaadddeddcbk.. ...kcdcccbeddfddddaaaayyyymaddeddcbk.. ...kcdcccbeddfdddallayyyyymmadeddcbk.. ...kcdcccbeddfddalllayyyyymmadeddcbk.. ...kcdcccbeddfddalllayyyymmmadeddcbk.. ...kcdcccbeddfddalllayyyymmmadeddcbk.. ...kcdcccbeddfdallllayyymmmladeddcbk.. ...kcdcccbeddfdallllamyylllladeddcbk.. ...kcdcccbeddfdallllamlllllladeddcbk.. ...kcdcccbeddfdallllayymllljadeddcbk.. ...kcdcccbeddfdallllaylllljjadeddcbk.. ...kcdcccbeddfddaljjyallljjaddeddcbk.. ...kcdcccbeddfddajjjyaaaaaadddeddcbk.. ...kcdcccbeddfddaaayaaaaadddddeddcbk.. ...kcdcccbeddfdddaayaaaaddddddeddcbk.. ...kcdcccbeddfddddyaaaadddddddeddcbk.. ...kcdcccbeddfddddddddddddddddeddcbk.. ...kcdcccbeddfddddddddddddddddeddcbk.. ...kfffffbeddfddddddddddddddddeddcbk.. ...kdddddbeddfddddddddddddddddeddcbk.. ...kcdcccbedgggddddddddddddddgggdcbk.. ...kcdcccbedgggeeeeeeeeeeeeeegggdcbk.. ...kcdcccbedgggddddddddddddddgggdcbk.. ...kcdcccbeddddddddddddddddddddddcbk.. ...kcdcccbeddddddddddddddddddrrddcbk.. ...kcccccccccccccccccccccccccrrcccck.. ....kkhhhhDhhhhDhhhhDhhhhDhhhrrhhhk... .....kDDDDDDDDDDDDDDDDDDDDDDDrrDDDk... ....kbbbbbbbbbbbbbbbbbbbbbbbbrrbbbbk..')
art('bigCompost','.......................................... ..............kkkkkkk..................... .............kaaaaaaak..kkkkkkk........... ....kk......kayyyyyyyakkaaaaaaak.......... ...kcbkkkkkkkayyyyymmakammmmyyyak......... ...kbcaaaaaaaayymmmljakammyyyllakkkkk..... ...kcayyyyyyyaaaaaaaaaaaaaylljaaaaaaak.... ...kdayyyyyllabbdcalllllyyaaaayyyyyyyak... ...kbayyylllbbbbbdalyyyyyjakkayyyyyllak... ...kbbaaaaabooobbbayylljjaakbbbbbllljak... ...kcbbdcbcbooobcbbaaaaaaakbbgeebaaaadk... ...kbcbbdcbbooobbcbbdkkkkkdcbbbbbcbcbbk... ..kecbcbbdcbbbbdcbcbbdkkkbbdcbcbbdcbcbck.. ..kedcgggggggdgggggedcggggdgggggggggedck.. ..kedcfffffffffffdfedcffffffffdfffffedck.. ..kebceedeeeeeeeeeeebceeeeeeeeeeeedeebck.. ..kedceeeeeedeeeeeeedceeedeeeeeeeeeeedck.. ..kedcdddddddddddddedcddddddddddddddedck.. ..kedcbbbbbbbbbbbbbedcbbbbbbbbbbbbbbedck.. ..kedcgggggdgggggggedcggdgggggggggggedck.. ..kedcfffffffffdfffedcffffffdfffffffedck.. ..kebcdeeeeeeeeeeeeebceeeeeeeeeedeeeebck.. ..kedceeeedeeeeeeeeedcedeeeeeeeeeeeeedck.. ..kedcdddddddddddddedcddddddddddddddedck.. ..kedcbbbbbbbbbbbbbedcbbbbbbbbbbbbbbedck.. ..kedcgggdgggggggggedcdggggggggggggdedck.. ..kedcfffffffdfffffedcffffdfffffffffedck.. ..kebceeeeeeeeeeedeebceeeeeeeedeeeeeebck.. ..kedceedeeeeeeeeeeedceeeeeeeeeeeedeedck.. ..kedcdddddddddddddedcddddddddddddddedck.. ..kedcbbbbbbbbbbbbbedcbbbbbbbbbbbbbbedck.. ..kedcgdgggggggggggedcgggggggggggdggedck.. ...kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk... ..........................................')
// A common lizard spread flat in the sun.
art('Common lizard flat','....kk.......kk....... ...kfk......kfk....... ....kfkkkkkkfkkkkkkk.. ..kkedeedeedeffgggggk. kkfggggggggggggkwgggfk .kkfeedeedeedffgkgggfk ...kkedeedeedeffggffk. ....kfkkkkkkfkkkkkkk.. ...kfk......kfk....... ....kk.......kk.......');
