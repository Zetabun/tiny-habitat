// More things for every tank: everyday pieces, and special pieces that open one by one as the shop rank rises.
// A special piece is never needed for a perfect home, a set or a goal. Its rank is in showRank, and the shop shows that on the tile.
// To add one: a row in newPieces, a picture, a rank in showRank and, if it moves, a case in pieceArt.
const newPieces={...decorPieces,...fishHomes,
 pebbles:['Pebbles',5,{},'A handful of smooth stones. Only for looks.'],pinecone:['Pine cone',6,{cover:1},'It opens when the air is dry. Adds 1 cover.'],
 daisies:['Daisies',8,{green:1},'They close up at night. Adds 1 greenery.'],birchlog:['Birch log',18,{cover:3},'White bark and a hollow end. Adds 3 cover.'],
 birdbox:['Bird box',17,{cover:3},'No bird wanted it, but critters do. Adds 3 cover.'],wicker:['Basket',13,{cover:2},'A woven basket with a way in. Adds 2 cover.'],
 oldBoot:['Old boot',12,{cover:2},'Lost long ago. Dry or wet, it makes a snug den with 2 cover.'],teapot:['Teapot',15,{cover:2},'The spout is chipped. Dry or wet, it adds 2 cover.'],
 snag:['Sunken branch',11,{cover:2},'A branch that fell in the water. Adds 2 cover.'],cockles:['Cockle shells',7,{},'Washed up by the tide. Only for looks.'],
 buoy:['Buoy',14,{cover:1},'It bobs on its rope. Adds 1 cover.'],
 windchime:['Wind chime',40,{},'It turns in the breeze and catches the light.'],helmet:['Diving helmet',45,{cover:3},'Somebody left it on the bed. Adds 3 cover.'],
 lamppost:['Lamp post',55,{light:2},'A street lamp for a small street. Adds 2 light.'],volcano:['Bubble volcano',60,{},'It rumbles, it glows, and it only ever blows bubbles.'],
 wishwell:['Wishing well',75,{moist:1},'Make a wish. Adds 1 moisture.'],anchor:['Anchor',70,{cover:1},'From a very small ship. Adds 1 cover.'],
 rosearch:['Rose arch',95,{green:2},'Roses that flower all year. Adds 2 greenery.'],clam:['Pearl clam',100,{},'It opens now and then to show its pearl.'],
 windmill:['Windmill',130,{cover:3},'Its sails turn day and night. Adds 3 cover.'],shipbell:['Ship bell',120,{cover:1},'It rings with a stream of bubbles. Adds 1 cover.'],
 crystalArch:['Crystal arch',160,{cover:1},'It twinkles in any tank. Adds 1 cover.'],lighthouse:['Lighthouse',200,{},'Its beam sweeps round any tank.'],
 moonglobe:['Moon globe',240,{},'It shows the moon as it is tonight, in any tank.'],statue:['Statue',300,{},'A stone statue of whoever lives in the tank.']
};
// The shop rank that opens each special piece. Every rank from 2 up opens at least one.
const showRank={windchime:2,helmet:2,lamppost:3,volcano:4,gnome:4,wishwell:5,tower:5,anchor:6,beehive:6,rosearch:7,clam:7,windmill:8,shipbell:8,diver:8,crystalArch:9,stonering:9,lighthouse:10,weathervane:10,moonglobe:11,sundial:11,statue:12,carvedowl:12},
showPieces=keys(showRank),pieceShut=k=>openRankOf(k)>reputation();
Object.assign(furnishings,newPieces);for(let k in newPieces){let [name,cost,,desc]=newPieces[k];stock[k]=[name,cost,1,desc]}
materials.push(...keys(newPieces));dens.push('birchlog','birdbox','wicker','oldBoot','teapot','helmet','windmill');
{let wet=[...homeList,'snag','buoy','helmet','volcano','anchor','clam','shipbell',...decorWet];waterOnly.push(...wet);aquatic.push(...wet,'pebbles','oldBoot','teapot','cockles','crystalArch','lighthouse','moonglobe','statue',...decorAny);seaOnly.push('buoy','cockles')}
gardenPlants.push('daisies');crops.push('daisies');diets.Butterfly.daisies='Nectar';woody.push('birchlog','snag','wicker');
aisles.Decor=[...keys(decorPieces).filter(k=>!showRank[k]),'bridge','lantern','prism','seaglass','pebbles','pinecone','cockles',...showPieces];aisles.Extras=aisles.Extras.filter(k=>!aisles.Decor.includes(k));aisleNames.push('Decor');aisles.Homes.push('birchlog','birdbox','wicker','oldBoot','teapot','snag','buoy');aisles.Plants.push('daisies');gathered.push(...prizePieces);
for(let k of ['pebbles','pinecone','daisies','birchlog','birdbox','wicker','oldBoot','teapot'])arrivals[k]=1;arrivals.cockles=arrivals.buoy=4;
art('pebbles','......kkkk....... .....kwDDCkkkk... ....kDDDCCkhggk.. ..kkkkDCCBkgfek.. .kDDCCkCBAkfekkk. kwDCCCBkkkkkkCDCk kDCCBBAkkxqkDCCBk .kkkkkkkkkkkkkkk.');
art('pinecone','....kkk.... ...kbddk... ..kdfebdk.. .kdebddebk. kebfdefddek kddebddebdk kefddfbddek kddebddebdk .kbddebddk. .kdebddebk. ..kddebdk.. ...kbddk... ....kkk....');
art('daisies','....kk.......... ..kkwwkk........ .kwwkkwwk..kk... .kwkggkwkkkwwkk. kwwkgfkwwkwkkwwk .kwwkkwwkwwkgkwk ..kkwwkk.kwkkwwk ...kkkk...kwwkk. ....jk....kkkk.. .k..jl.kk..jk... kmk.jj.kmk.jk.k. kmlkjjkmlk.jjkmk .kjljjjljjljjjlk ..kkkkkkkkkkkkk.');
art('birchlog','....kkkkkkkkkk.. ...khwwwwwwwwwk. ..khggwwwwwAAwwk .khgdggAAwwwwwwk .khdkdfwwwwwAwwk khgdkdffwAAAwwwk .kgdkdfwwwwwwAAk .kggdffAADDDDDDk ..kfffCCCCCCCCmk ...kfkkkkkklllk. ....k......kkk..');
art('birdbox','......k...... .....kjk..... ....kjljk.... ...kjlmljk... ..kjlmmmljk.. .kjllmmmlljk. kjjllllllljjk .kffeeeeeddk. .kffekkkeddk. .kffekkkeddk. .kffekkkeddk. .kffeeeeeddk. .kffeekeeddk. .kccccccccck. ..kkkkbkkkk.. ....kccck.... .....kkk.....');
art('wicker','....kkkkkkkk.... ...keeeeeeeek... ..kekkkkkkkkek.. .kekkkkkkkkkkek. kggggggggggggggk keeeeeeeeeeeeeek .kfddffbbbfddfk. .kdffdbbkbbffdk. .kfddfbkkkbddfk. ..kffdbkkkbffk.. ..kddfbkkkbddk.. ..kffdbkkkbffk.. ...kkkkkkkkkk...');
art('oldBoot','..kkkkkk....... .kekkkkek...... .keeeeeek...... .kddcccbk...... .kddcccbk...... .kddccgggk..... .kddmlcbk...... .kddllgggkk.... .kddcccbkkekk.. .kddcccccccddk. .kddcccccccdcck .kddcccccccccck kAAAAAAAAAAAAAk knnnnnnnnnnnnnk .kkkkkkkkkkkkk.');
art('teapot','........kk........ .......kggk....... ......kqqqqk...... .....kxxxxxxk..... .k...kkwwwwwkkkk.. kqk.kwwwwwwwwDwwk. kxqkkwwwwwwwDDkkDk .kqqwswwwnwDsDDkDk ..kqqwwnnnnnDDCkDk ...kwwwnnnnnDCCCk. ....kwwnnnnnCCkk.. ....kwDDnnnCCCk... .....ksssssssk.... ......kkkkkkk.....');
art('snag','.............k... ...k........kek.. ..kek....k.kedk.. ..kdek..kekedk... ...kdekkekedkk... ...kedekekmdkek.. ..kkleeeeedeek... .kffeeeeeellldkk. kfeeeddddeeddddck keddkkkddddcccck. .kddkkkdccccckk.. ..kkkkkkkkkkk....');
art('cockles','....kkkkk........ ..kkEiEiEkk...... .kEiEiEiEiEk.kk.. .kiEiEiEiEikkhhkk kFiEFiEiFEiFkgwgk .kFiFEiFEFiFkhfhk ..kkFFiFFikkfgfgk ....kkFFkkwwkfkk. ......kkkwDwwk... .........kkkk....');
art('buoy','......k...... .....kAk..... ....kgggk.... .....kAk..... ...kkiiokk... ..kiiioorrk.. .kiiioorrrrk. .kiioorrrrrk. .kwwwwwwwDDk. .kwwwwwwwDDk. .korrrrrGGGk. ..krrrrGGGk.. ...kkreGkk... ....kfek..... .....kefk.... ......kk.....');
art('windchime','.......k....... ...kkkkgkkkk... ..kfffffffffk.. ..keeeeeeeeek.. ..kCkkCCkCkCk.. ..kCkkCCkCkCk.. ..kwkkwCkwkwk.. ..kwkkwCkwkwk.. ..kqkkxCkqksk.. ..kqkkxCkqksk.. ..kqkkxCkqksk.. ..kqkkxCkqksk.. ..kqkkxCkqkk... ...k.kxCkqk.... .....kxggk..... .....kggggk.... .....kggggk.... ......kggk..... .......kk......');
art('helmet','.....kkkkkk..... ....kggggffk.... ...kggggfffek... ..kgggcccceeek.. .kgggcqcanceeek. .kggcqacnnncedk. .kggcaacnnncddk. .kgfcancnnncddk. .kfffcncnncdddk. ..kfeeccccdddk.. ..kkeeeeddddkk.. .kggggggggggggk. .keheeheeheehek. .keccccccccccek. ..kkkkkkkkkkkk..');
art('lamppost','..kkkkkkk.. .knnnnnnnk. .kggwwwggk. .kghwhwggk. .kghwhwggk. .kghwhwggk. .knnnnnnnk. ..kkAnnkk.. ...kAnnk... ...kAnnk... ...kAnnk... ...kAnnk... ...kAnnk... ...kAnnk... ..kAAAAAk.. .kBBBBBBBk. .knnnnnnnk. ..kkkkkkk..');
art('volcano','......kkkkk...... .....koooook..... .....kDrrrBk..... ....kDDoCoBBk.... ....kDDgCCgBk.... ...kDDoCCCoBBk... ...kDDCCCCBBBk... ..kDDDCCCCCBBBk.. ..kDDDCCCCCBBBk.. .kDDiDCCCCCBBBBk. .kDDDCCCCCCBtBBk. kDDDDCCCCCCvBBBBk kDlllCCCCCCCBBBBk .kkkkkkkkkkkkkkk.');
art('wishwell','.......kkk....... .....kkeeekk..... ...kkeefffeekk... ..keeffgggffeek.. .keffffeeeffffek. ..kckkkkkkkkkck.. ..kcdddddddddck.. ..kckkkkDkkkkck.. ..kck..kDk..kck.. ..kck.kfffk.kck.. ..kckkkeeekkkck.. .kwwwwwwwwwwwwwk. .kCDnnnnnnnnnBBk. .kCCCDCCCDCCCDBk. .kCDCCCDCCCDCBBk. .kCCCDCCCDCCCDBk. .kBDlBBDBBBDBBBk. .kBllmBBBDBBBDBk. ..kkkkkkkkkkkkk..');
art('anchor','......kkk...... .....kBBBk..... .....kB.Bk..... .....kBBBk..... ....kkkCAkkk... ...kCCCCCCClk.. ....kkkCAkkmk.. ......kCAk.k... ......kCAk..... .k....kCAk...k. kBk...kCAk..kBk kBBk..kCAk.kBBk kCBk.kkCAk.kAAk .kCBkllCAkkAAk. ..kCCBBBBAAAk.. ...kkCCAAAkk... .....kkkkk.....');
art('rosearch','......kkkkk...... ....kklljjmkk.... ...kEFllirmllk... ..kjFFllrrmlljk.. .kljjmkkkkklEFjk. .kljjk.....kFFjk. kirjk.......kjjmk krrjk.......kjjmk klljk.......kjjmk klljk.......kirmk kEFjk.......krrmk kFFjk.......kjjmk klljk.......kjjmk klirk.......kEFmk klrrk.......kFFmk klljk.......kjjmk kleek.......keemk .kkk.........kkk.');
art('clam','.....kkkkkkk..... ...kkFFFFFFIkk... ..kFEFFEFIEIIEk.. .kFFFFFIIIIIIIJk. kEEEIIIIIIIIJEEEk .kIIIIIIIJJJJJJk. .kIIIIIJJJJJJJJk. .kIIIJJIJJIJJIJk. ..kkJJJJJJJJJkk.. ....kkkkkkkkk....');
art('clam open','.....kkkkkkk..... ...kkFFFFFFFkk... ..kFFIIIIIIIFFk.. .kFIIEIIEIIEIIFk. .kFIEIIIEIIIEIFk. ..kEEEEEEEEEEEk.. ..kGGGGGGGGGGGk.. ..kGGGGwwxGGGGk.. .kEEEEwwwxEEEEEk. kJJJJJxwxqJJJJJJk kJIJJIJJIJJIJJIJk .kJJIJJJIJJJIJJk. ..kJJJJJJJJJJJk.. ...kkkkkkkkkkk...');
art('shipbell','.kkkkkkkkkkkkk. kfffffffffffffk keeeeeeeeeeeeek kedkkkkckkkkedk kedk.kkck..kedk kedkkhggk..kedk kedkhggffk.kedk kedkhggffk.kedk kedkhggffk.kedk kelhhgggffkkedk kemgggffeekkedk kedkkkkkkk.kedk kedk..k....kedk kedk.......kelk kedkkkkkkkkkedk kccccccccccccck .kkkkkkkkkkkkk.');
art('windmill','......kkkkk...... .....krrrrrk..... ....korrrrrGk.... ...koorrrrrGGk... ...kGGGGGGGGGk... ....kwwwwDDCk.... ...kwwwwwDDCwk... ...kwwwwwDDCwk... ...kwwwwwDDCwk... ...kwwzzwDzCwk... ...kwwzzwDzCwk... ...kwwwwwDDCwk... ...kwwwwwDDCwk... ...kwwwbbbDCCk... ...kwwwdccDCCk... ...kwwwdcgDCCk... ...klllllllllk... ....kkkkkkkkk....');
art('crystalArch','.......kkkk....... .....kkqwsqkk..... ...kkxqxsIxwxkk... ..kqxqxwqxqxsqwk.. .kqwqxsqkkwsqxqxk. .kxqxskk..kkxwxsk. kxwxsk......kxsqwk kqxsk........kqxqk kwsqk........kxwxk ksqxwk......kxqxsk kqxqxk......kqwsqk kxqwsk......kxsqxk kqxsqk......kwqxqk kxIqxk......kqxIwk kIqxqk......kxqxIk kwIqxk......kqxIqk kxIxIk......kIsIxk kJJJJk......kJJJJk .kkkk........kkkk.');
art('lighthouse','.....kkkk..... ....krrrrk.... ...kooorrrk... ....khwhhk.... ....khwhhk.... ...kAAAAAAk... ...kwwwwDDk... ...kwwwwDDk... ...kwwwwDDk... ...koorrGGk... ...koorrGGk... ...koorrGGk... ..kwwwwwDDDk.. ..kwwwbbDDDk.. ..kwwwbbDDDk.. .kBCCBBBCCBAk. kCCBBBCCBBBAAk .kkkkkkkkkkkk.');
art('moonglobe','.....kkkkk..... ....kwwwwwk.... ...kwwwwwwDk... ..kwCCCwwCDDk.. .kwwCCCwDDDDDk. .kwwCCCDDDDDCk. .kwwwwDDDCDCCk. .kwwwDDDCCCCCk. .kwwDDCDDCCCCk. ..kDDCCCCCCCk.. ...kDDCCCCCk... ....kDCCCCk.... .....kfffk..... ...kkeeeeekk... ..kfffffffffk.. ..kdddddddddk.. ...kkkkkkkkk...');
art('plinth','..kkkkkkkkkkkk.. .kDDDDDDDDDDDDk. .kCCCCCCCCCCCCk. ..kDDDCCCCCBBk.. ..kDDDggggCBBk.. ..kDDDffffCBBk.. .kkDDDCCCCCBBkk. kCCCCCCCCCCCCCCk kBBBBBBBBBBBBBBk .kkkkkkkkkkkkkk.');
art('statue','.....kkkk....... ....kDwDCk...... ...kDCBBDk...... ...kCBDCBkkk.... ...kDCBBCkDw.... ....kkkkkCDk.... ....kDCCCCk..... ..kkkkkkkkkkkk.. .kDDDDDDDDDDDDk. .kCCCCCCCCCCCCk. ..kDDDCCCCCBBk.. ..kDDDggggCBBk.. ..kDDDffffCBBk.. .kkDDDCCCCCBBkk. kCCCCCCCCCCCCCCk kBBBBBBBBBBBBBBk .kkkkkkkkkkkkkk.');
sprites['windchime low']=sprites.windchime.slice(4);sprites['windchime top']=sprites.windchime.slice(0,4);
const pieceNames={valleyoak:'Oak',pillarbox:'Post box',musicbox:'Musicbox',gramophone:'Horn',binoculars:'Glasses',woodotter:'Otter',fishCastle:'Keep',divingBell:'Bell',grandCastle:'Grand',galleon:'Galleon',bigTeapot:'Big pot',toadstools:'Caps',dragonfly:'Wings',scarecrow:'Scarer',signpost:'Sign',wateringcan:'Can',paperlantern:'Lantern',steps:'Path',picket:'Fence',cairn:'Stack',column:'Column',fishsign:'Sign',stonebridge:'Bridge',bunting:'Bunting',gnome:'Gnome',beehive:'Hive',diver:'Diver',stonering:'Stones',weathervane:'Vane',sundial:'Sundial',carvedowl:'Owl',welly:'Boot',stonefrog:'Frog',submarine:'Sub',letterbottle:'Letter',barrowful:'Barrow',deckchair:'Chair',spyglass:'Scope',snugchair:'Armchair',shipwheel:'Wheel',fairydoor:'Door',birchlog:'Birch',birdbox:'Bird box',oldBoot:'Boot',snag:'Snag',cockles:'Cockles',windchime:'Chime',helmet:'Helmet',lamppost:'Lamp',volcano:'Volcano',wishwell:'Well',rosearch:'Roses',clam:'Clam',shipbell:'Bell',crystalArch:'Crystal',moonglobe:'Moon',lighthouse:'Beacon'};
// Stone greys for the statue, by how light each colour is.
let stoneInk=null;
function stoneSwap(){
 if(stoneInk)return stoneInk;stoneInk={};
 for(let k in P)if(k!=='k'){let c=parseInt(P[k].slice(1),16),n=((c>>16)*3+(c>>8&255)*6+(c&255))/10;stoneInk[k]=n<70?'A':n<115?'B':n<165?'C':n<215?'D':'w'}
 return stoneInk
}
// Every new piece stands with its foot on the same line, however tall it is.
function pieceArt(k,x,y,i,t){
 let h=sprites[k].length,c=y+6-Math.ceil(h/2),night=clockPhase()!=='Day',wet=!!t?.water,put=(id=k,u=x,v=c,...a)=>spr(id,u,v,1,...a);
 if(livelyDecor[k])return livelyDecor[k](x,c,i,put,night);
 if(!showRank[k]||decorPieces[k])return put(k,x,c+(k==='buoy'?round(sin(T*1.3+i)*1.4):0),k!=='birdbox'&&i%2>0,k==='daisies'&&clockPhase()==='Night'?{g:'w',f:'D'}:{});
 if(k==='windchime'){let top=y-20,w=round(sin(T*1.1+i)*1.6);rect(x+8,top,2,27,'k');rect(x+8,top+1,1,25,'d');rect(x-1,top,10,2,'k');put('windchime top',x,top+4);put('windchime low',x+w,top+13);if(sin(T*1.1+i)>.96)rect(x+w-3,top+9,1,3,'w');return}
 if(k==='lamppost'){alpha(night?.3:.13,()=>{oval(x,c-5,night?17:12,night?14:10,'g');oval(x,c-5,8,7,'h')});return put()}
 if(k==='volcano'){let a=.5+.5*sin(T*1.7+i);put();alpha(.25+.3*a,()=>oval(x,c-6,6,4,'o'));for(let j=0;j<5;j++){let f=(T*.22+j*.2+i*.1)%1;bubble(x+round(sin(T*2+j*2)*(1+f*5)),c-9-f*46,1+(j%2))}return}
 if(k==='wishwell'){put();let f=(T*.16+i*.3)%1;if(f<.3){let v=c+1-round(sin(f/.3*3.14)*7);rect(x-1,v,3,3,'g');dot(x,v,'w')}return}
 if(k==='anchor'){put();for(let j=0;j<4;j++)rect(x+5+round(sin(T*.9+j*.7+i)*(j*.5)),c-3+j*2,2,2,j%2?'l':'m');return}
 if(k==='clam'){let open=(T*.13+i*.27)%1<.4,q=sprites['clam open'];if(!open)return put();put('clam open',x,y+6-Math.ceil(q.length/2));alpha(.25,()=>oval(x,y,6,5,'w'));if(sin(T*3)>.6){rect(x+2,y-4,1,5,'w');rect(x,y-2,5,1,'w')}return}
 if(k==='shipbell'){put();let f=(T*.12+i*.2)%1;if(f<.5)for(let j=0;j<4;j++)bubble(x+round(sin(T*3+j)*2),c-9-(f*2*40+j*7)%44,1);return}
 if(k==='windmill'){
  put();let u=x,v=c-4;for(let j=0;j<4;j++){let a=T*.55+i+j*1.5708,p=cos(a),q=sin(a);line(u,v,u+p*11,v+q*11,'k',4);line(u+p*2,v+q*2,u+p*10,v+q*10,'e',2);line(u+p*4-q*2,v+q*4+p*2,u+p*10-q*2,v+q*10+p*2,'w',2)}oval(u,v,2,2,'k');dot(u,v,'g');return
 }
 if(k==='crystalArch'){alpha(night?.22:.12,()=>oval(x,c,15,12,'x'));put();for(let j=0;j<3;j++)if(sin(T*1.6+j*2.1+i)>.75){let [u,v]=[[-7,-2],[1,-9],[7,1]][j];rect(x+u,c+v-2,1,5,'w');rect(x+u-2,c+v,5,1,'w')}return}
 if(k==='lighthouse'){let a=cos(T*.5+i),v=c-5;alpha(night?.3:.14,()=>{for(let n=0;n<34;n++){let q=2+floor(n*.32);rect(x+(a<0?-n-3:n+3)*abs(a),v-floor(q/2),1,q,'h')}oval(x,v,6,5,'g')});return put()}
 if(k==='moonglobe'){
  let v=c-3,p=moonAge(),lit=cos(p*6.2832);if(night)alpha(.2,()=>oval(x,v,12,12,'h'));put();
  for(let b=-5;b<6;b++){let half=Math.sqrt(33-b*b),n=floor(half);for(let a=-n;a<=n;a++)if(!(p<.5?a>lit*half:a<-lit*half))rect(x+a,v+b,1,1,(a*3+b*5)%11?'n':'A')}return
 }
 if(k==='statue'){let p=t?.pet,id=p&&(sprites[idOf(p)]?idOf(p):p.kind);if(!sprites[id])return put();let v=y+6-5;put('plinth',x,v);spr(id,x,v-4-Math.ceil(sprites[id].length/2),1,false,stoneSwap());return}
 put()
}
// ---- Shop ranks. What each rank opens, worked out from the lists themselves so the page can never be out of date.
let rankPick=2;
const RANKS=ranks.length;
function rankOpens(r){
 let looks=0;for(let g=0;g<7;g++)lookNames(g).forEach((_,k)=>{if(k&&!nightLook(g,k)&&lookRank(g,k)===r)looks++});
 return [...interiorRooms.filter((q,i)=>i&&q[2]===r).map(q=>q[0]),...(WIDEN.some(q=>q[1]===r)?['Wider rooms']:[]),...keys(shopPieces).filter(k=>shopPieces[k][2]===r).map(k=>shopPieces[k][0]),...keys(decor).filter(k=>decor[k][3]===r&&decor[k][1]&&decor[k][4]==null).map(k=>decor[k][0]),...(looks?[looks+(looks>1?' shop looks':' shop look')]:[])]
}
function openRank(r){rankPick=r;climbAt=null;show('rankpage')}
// On the page for a new rank, the first tap pours in the XP that rank took. The bar fills, holds, then carries on into the new rank.
// It is only a picture: the XP was saved as it was earned, so closing the page early loses nothing.
const FILLTIME=1.2,FILLHOLD=.35,CARRY=.6;
let climbAt=null;
const climbTime=()=>climbAt==null?0:calmOn()?9:T-climbAt,climbDone=()=>climbTime()>=FILLTIME+FILLHOLD+CARRY;
function rankClimb(r,x,y){
 let a=ranks[r-2][1],b=ranks[r-1][1],of=b-a,on=climbTime(),k=min(1,on/FILLTIME),n=floor(of*k*(2-k)),u=(on-FILLTIME)/.7;
 if(on<FILLTIME+FILLHOLD)xpStrip(x,y,170,a,true,{r:r-1,n,of});else xpStrip(x,y,170,b+floor(max(0,xpNow()-b)*min(1,(on-FILLTIME-FILLHOLD)/CARRY)));
 if(u>0&&u<1&&!calmOn()){alpha(.7*(1-u),()=>rect(x+2,y+2,166,9,'w'));for(let i=0;i<7;i++)alpha(1-u,()=>spr('xpStar',x+13+i*24,y+4-round(u*(14+i*5%11))))}
 txt(climbAt==null?of+' XP earned. Add it to your bar!':on<FILLTIME+FILLHOLD?'+'+n+' XP':nextLine(),X,y+18,on&&on<FILLTIME+FILLHOLD?'j':'c')
}
function openPieces(k){
 let ok=(t,q)=>t?.ever&&(t.water?aquatic.includes(q)&&!wrongWater(t,q):!waterOnly.includes(q)),i=k?[state.current,...state.tanks.keys()].find(j=>ok(state.tanks[j],k)):[state.current,...state.tanks.keys()].find(j=>state.tanks[j]?.ever);
 if(!k&&i==null)return notify('Give somebody a home first');
 if(k&&i==null)return notify(waterOnly.includes(k)?'Set up a water tank first':'You need a dry tank for this');
 state.current=i;let t=tank();k??=showPieces.findLast(q=>!pieceShut(q)&&ok(t,q))||showPieces.find(q=>ok(t,q));changeView('home');openShop(k)
}
const nextLine=()=>reputation()<RANKS?nextRank():'The highest rank of all!';
function rankPageView(){
 let r=rankPick,mine=reputation(),shut=r>mine,fresh=state.rankUp===r,[title,n,perk]=ranks[r-1],y=modalBox(fresh?338:320,fresh?'A new shop rank!':'Shop rank '+r),x=X-85;
 frame(x,y,170,47,shut?'p':'y',shut?'d':'j','h');for(let d of [-1,1])spr(shut?'lock':'ribbon',X+d*68,y+23,2);
 txt('Rank '+r,X,y+6,shut?'c':'j','center',2);txt(title,X,y+31,'b');
 let more=rankOpens(r),rows=[...showPieces,...homeList].filter(k=>openRankOf(k)===r).map(k=>[k,stock[k][0],(!aquatic.includes(k)?'For dry tanks.':waterOnly.includes(k)?'For water tanks.':'For any tank.')+' '+stock[k][1]+' coins, in Buy under '+(fishHomes[k]?'Homes':'Decor')+'.']);
 if(r<7)rows.unshift(['heart','Shop perk',perk]);
 if(more.length)rows.push(['shop','For your shop',more.slice(0,3).join(', ')+(more.length>3?' and more.':'.')]);
 helpRows(y+53,rows);
 rows.forEach((q,i)=>{if(openRankOf(q[0])&&!shut)hit(q[1],x,y+53+i*43,170,41,()=>{if(locksShown()){state.rankUp=null;openPieces(q[0])}else notify('In Buy very soon')})});
 if(fresh)rankClimb(r,x,y+229);else txt(shut?xpLeft(r)+' more XP to go':nextLine(),X,y+229,'c');
 // The same button adds the XP, then moves on. A tap while the bar fills goes straight to the end.
 if(fresh)btn(climbDone()?'Continue':'Lovely!',x,y+262,84,29,()=>{if(climbDone())return dismiss();if(climbAt==null){climbAt=T;fanfare('climb')}else climbAt=T-9},'green'),btn('All ranks',X+1,y+262,84,29,()=>{dismiss();show('ranks')},'gold','ribbon');
 else{if(r>1)btn('Rank '+(r-1),x,y+244,54,29,()=>{rankPick--},'gold');btn('Done',X-28,y+244,56,29,goBack);if(r<RANKS)btn('Rank '+(r+1),X+31,y+244,54,29,()=>{rankPick++},'gold')}
}
// The special pieces reach the shop once a shop has its second rank, in new games and in old ones.
const piecesReady=()=>settledIn()&&reputation()>1&&state.tanks.some(t=>t.ever);
function specialNewsView(){
 let y=modalBox(323,'Special pieces!'),x=X-85,isNew=!hasBack(),r=reputation(),open=showPieces.filter(k=>!pieceShut(k)).length;
 frame(x,y,170,62,'n','a','t');rect(x+3,y+3,164,56,'#3c6a76');for(let i=0;i<14;i++)rect(x+8+i*37%156,y+7+i*13%30,2,2,'t');rect(x+3,y+48,164,11,'d');rect(x+3,y+48,164,2,'f');
 ['windmill','lamppost','clam','crystalArch','lighthouse'].forEach((k,i)=>pieceArt(k,x+22+i*32,y+45,i+1));
 helpRows(y+68,[['ribbon','They open by shop rank','You are rank '+r+', so '+open+' of '+showPieces.length+' are open now.'],['heart','Just for fun','No critter ever needs one. Pick what you love.'],['xpStar','XP raises your rank','Look for the bar under your tank. There are '+RANKS+' ranks.']]);
 textBlock('Find them in Buy, under Decor.',X,y+203,166,'c');
 btn(isNew?'See the pieces':'Go to the pieces',x,y+217,170,31,()=>openPieces(),'green','ribbon');btn(isNew?'Later':'Done',x,y+252,170,25,()=>hasBack()?goBack():dismiss(),'gold')
}
const validRankUp=s=>s.rankUp==null||Number.isInteger(s.rankUp)&&s.rankUp>1&&s.rankUp<=RANKS;
