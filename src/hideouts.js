// The large hiding places for water tanks, and the backdrops behind them.
// Each hiding place covers w tiles of one row. A fish goes in at the opening, which is dx, dy from the middle of its foot.
// Nothing of the fish shows beyond edge pixels from each end.
// The big picture is drawn behind the fish, and again in front of it without its dark inside ('n'), so the fish is really in there.
const hideouts={
 bigLog:{w:2,dx:4,dy:-9,edge:3,say:'log'},
 bigRoots:{w:2,dx:0,dy:-9,edge:9,say:'roots'},
 oldJar:{w:2,dx:3,dy:-10,edge:6,say:'jar'},
 temple:{w:2,dx:1,dy:-13,edge:5,say:'temple'},
 grotto:{w:3,dx:-7,dy:-10,edge:3,say:'grotto'},
 rowboatWreck:{w:3,dx:-6,dy:-9,edge:13,say:'rowboat'},
 lobsterPot:{w:2,dx:-9,dy:-12,edge:4,say:'lobster pot'}
};
art('bigLog','..kkkkkkkkkkkkkk... .kmmmfffffffmmmmk.. kmflgfeeeeffflfk... kgnngeeeeedddek.... kgnnfgeddddeeeek... kgnnngdddddcccddk.. kgnnngcccddddddk... kgnnfgdddcccddkk... kgffgcccbbbccccck.. .kgggccccccbbccck.. ..kkkkbbbbbbbkkk...');
art('bigLog big','...........................kmmggk....... ..........................kfeedk........ .......kkkkk.......kkkkkk.kfeedkkkkk.... ....kkkfffffkkkkkkkfffmffkfeedkkffffk... ...kmggggfffmmmmfmfffffffffeedfffffk.... ...kgfdffgfffleeeffffffeeefffffffeeek... ..kmfdnndfgffffffeeefffcffeefffffffffk.. .kmldnnnnfgeeeeeeeeccccccccceeeeeeeek... .kgfdnnnndgeddddeeccnnnnnnncceeedddkk... .kgfnnnnnnfgeeeedccnnnnnnnnnnceeeeedek.. .kgdnnnnnnfgeeeeccnnnnnnnnnnnnceeeeeek.. .kgdnnnnnnfgdddccnnnnnnnnnnnnnccccckk... .kgdnnnnnnfgddddcnnnnnnnnnnnnnccdddkk... .kgdnnnnnnfgddddcnnnnnnnnnnnnnccdddddk.. .kgdnnnnnnfgccddcnnnnnnnnnnnnncddddddk.. .kgfnnnnnnfgddcdccnnnnnnnnnnncccdddkk... .kgfdnnnndgccccccccnnnnnnnnncccccccck... ..kgdnnnnfgcccbbbbcccnnnnnccccccccccck.. ..kgfdnnfggcccccccbbcccccccccbbccccck... ...kgfffggccccccccccccccccccccccccck.... ....kggggbbbbbbbbbbbbbbbbbbbbbbbbbbbk... .....kkkbbkkkkkkkkkkkbbkkkkkkkkkkkbbk...');
art('bigRoots','.....kfmmmggmk..... .....kggeeeggmk.... .....kgggegggck.... .....kffeeddcck.... ....kfffeeddccmk... ...kffffeeddcclk... ..kmfedffedffedmk.. .kmfedcffednffedk.. .kffddnffednffedmk. kffedcnffecnnffedmk kfedcnnffecnnnffdck ffednnnffecnnnffedc fedckkkkfeckkkkffdc kkkk....kkk....kkkk');
art('bigRoots big','............kmmmmmgmmjgmmmmk............ ............kglgeeeeelelllgk............ .............kggggeeejgjjgcmk........... .............kffeeeedcldllcck........... .............kffeeecdddjccck............ .............kffeeecddddccck............ ............kfffeeecddddccck............ ............kfffeeecddddcck............. ...........kmfffeceeddddccck............ ...........kffffeceeddddcccck........... ..........kfffffeceeddddcccdmk.......... ..........kfffffeceeddddcccclck......... ........kkkfffffeeeeddcdccccjcjk........ .......knnnfffffeeeeddcdccccccljk....... .......knnffffffeeeeddcdccccccjlk....... ......knnnffffffeeeeddddccccccdjck...... ......knnfffeeddccnnnnffeeddcddclk...... ......knjfffeedccnnnnnnffeddcedjck...... ......knlfffeedcnnnnnnnfffeddcdlck...... ......kfjeffeedcnnnnnnnnffeedcddcmk..... .....kffflffeedcnnnnnnnnfffedcddcck..... ....kfffjeffeedcnnnnnnnnnffeddcddck..... ....kffeldffeedcnnnnnnnnnffeedcddck..... ...kffeeddffeedcnnnnnnnnnffeedcddck..... ..kmffeeddffeedcnnnnnnnnnffeedcddcmk.... ..kffeeddcffeddcnnnnnnnnnffeedceddck.... .kmffeddccffeddcnnnnnnnnnffeedceddck.... .kffeeddcnffedcnnnnnnnnnnffeedceedcck... kfffeedccffeedcnnnnnnnnnnffeedceeddck... kffeeddcnffedcnnnnnnnnnnnffeddcfeeddck.. kffeeddcnfeedcnnnnnnnnnnnffeddcffeddck.. kffeeddcffedcnnnnnnnnnnnnffeddnffeeddck. kffeedccffedcnnnnnnnnnnnnffeddnnffeeddmk kffeddcffedcnnnnnnnnnnnnnffedcnnnffeddck kffeddcffedcnnnnnnnnnnnnnffeddnnnfffeddc kffeddffedcnnnnnnnnnnnnnnffeddnnnnffeedc kffeddffedckkkkkkkkkkkkkkkffedckkkkffedd .kkkkkkkkkk...............kkkkk....kkkkk');
art('grotto','....kkkkkkkkkkk...... ..kkkkkkDDDmDmkkkkk.. .kkkmmmkDDDDDCkkkkkk. .kkmllCkDDCCCkkmmmkkk .kklCCBkCCCBBkmlllmkk .kkCBBBBkkkkkklCBBlkk kkkBBAAAknnnnkBBBBAkk kkmkkkkknnnnnkkBkkkkk kmCCCCknnnnnnnkkDDCmk kCCCBBknnnnnnnnkCCClk kCBBBAknnnnnnnnkCCBBk kkBAAkknnnnnnnnkBBBAk kkkkkknnnnnnnnnnkkkkk .kkkkkkkkkkkkkkkkkkkk');
art('grotto big','..........................kkkkkkkkkkk....................... ................kkkkkkkkkkkkkkkkkkkkkk...................... ..............kkkkkkkkkkkkkmmmCCmmmCkkk..................... .............kkkmmmmmmmmkkmlCCCCClCCCkkk.................... .............kkmllllDllCkmlCCCCCCCCCCBkkkkkk................ ............kkmlDDCCCCCCklCCCBBCCCBBBBkkkkkkkk.............. ........kkkkkklCCCCCCCCCkCCCCCCBBBBBkkDmmmDDkkk............. ......kkkkkkkkCCCCBBCBBBkCCCBBBBBABkDDDDDDDDmmkk............ .....kkkDDDmDkCCCCBBBBABkCBBBBBBBBkkDDDDDDDDDDkkkkkk........ .....kkDDDDDDkCBBBBBBBBBmkBBBBBBAAkDDDDDDDDDDCkkkkknk....... ....kkmDDDDDDmkBBBBBBAAAAAkkBAAAAAkkkDDCCDDCkkmmmmmkkk...... ....kkDDDDDDDDkkBBBAAAAAAkknkkkkkkDDDkkDCCCkDDDllllCkkk..... ....kkDDDCCDCCCCkkkkkkkkknnnnnnkDDDDDCCkCCCkDDCCCCCCmkk..... ....kkDDDDCCCBCCCknnnnnnnnnnnnkkDDDCCCCkkCCkCCBBCCBBlkk..... ..kkkkDCCCCCCCBBBknnnnnnnnnnnnkDDCCCCCCBkBBkCCCCBBBBBkkkk... .kkkmmkCCCCCBBBBknnnnnnnnnnnnnkCCCBBCBBBkBBkCBBBBBABAkkkkk.. kkmmllkkCBBBBBBkknnnnnnnnnnnnnkCCCCBBBBBkkkkBBBBBAAAkkmmmkk. kkDlDCCCkkkkkkknnnnnnnnnnnnnnnkCCBBBBABAknnnkkAAAAAkkmCCCmkk kmCCCCCCCBBknnnnnnnnnnnnnnnnnnkkkkkkkAAkknnnnnkkkkkCClCCClkk kCCCBBBBBBBknnnnnnnnnnnnnnnnnnnkkCCCCkAknnnnnnnnkCCCBBCBBBkk kCCCBBBABBAknnnnnnnnnnnnnnnnnnnkCCCCCCknnnnnnnnnkCCCCBBBBBkk kkBBBBBBAAknnnnnnnnnnnnnnnnnnnkCCCCCCCknnnnnnnnnkCCBBBBABAkk kkBBBBAAAAknnnnnnnnnnnnnnnnnnnkCCCCCCCCknnnnnnnnkBBBBBBAAAkk kkkkAAAAkkCkknnnnnnnnnnnnnnnnnkCCCCCCCBknnnnnnnkkkBBBAAAAkk. kkCCkkkkCCCCkknnnnnnnnnnnnnnnnkCCCCCCBBknnnnnnkDDDkkkkkkkCkk kCCCCCCCCCCCCknnnnnnnnnnnnnnnnkCCCCCBBBknnnnnkkDDDDCCCCCCCkk kCCCCCCCCCCBBknnnnnnnnnnnnnnnnkCCCCBBBBknnnnnkDDCCCCCCCCCBmk kCCCCBBCCBBBBknnnnnnnnnnnnnnnnkCCBBBBBBknnnnnkCCCCBBCCBBBBlk kCCCCCBBBBBBBknnnnnnnnnnnnnnnnkCBBBBBBAknnnnnkCCCCCCBBBBBBBk kCCCBBBBBABBAknnnnnnnnnnnnnnnnkBBBBBBAAknnnnnkCCCBBBBBABBBAk kBBBBBBBBBAnnnnnnnnnnnnnnnnnnnkBBBBAAAknnnnnnkkBBBBBBBBAAAkk kkBBBBBAAAAnnnnnnnnnnnnnnnnnnnnkBBAAAAknnnnnnnkBBBBBBAAAAAkk kkkBBAAAAAAnnnnnnnnnnnnnnnnnnnnkkAAAAknnnnnnnnnkkBAAAAAAkkk. .kkkkkkkkkknnnkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk..');
art('rowboatWreck','kmkkk................ kgmmgkkk.........kk.. kffgggggkkkkkkkkkmgk. kffffgggggggmmgggggk. keeffffffgggggggfffk. keeeeffffffffffffffk. kddeeennnnnfffffffek. .kddennnnnnneeeeeeek. ..kdddnnnnnneeeeeedk. ...kdddnnnndddddddk.. ....kddddddddddddk... .....kkkkkkkkkkkk....');
art('rowboatWreck big','.kk......................................................... kmmkk....................................................... kggmgkk......................................kk............. kfgggjjkk...................................kjmk............ kfffgllggkk................................kjDDmk........... kffffjjggggkkk............................kmDDDDmk.......... kccffllfggggmjkkk.........................kDDDDDk.......kk.. keccfjffcfgggljggkkkk...................kkmCkDDDk...kkkkggk. keeeccffcffffjlggmgggkkkk..............kmmCk.kDkkkkkjmmmggk. keeeeecccffffljfggggggmggkkkkkkkkkkkkkkkDCkkkkkggmgglggggfk. kceeeeeeccfffffffcfgggggggggmmjggggggggDCgggggggggggjgffffk. kdceeeeececcfffffcfffffggggggglgggggggDCgggggggggffflcffffk. kddcceeeceeeccfffcffffffffcfffjggggggDCggggfffffffffjcffcck. kddddcceceeeeeccccffffffffcffffffffcDDCfffffcffffffffccceek. kdddddccceeeeeeeccccccffffcffffffffcDCffffffcfffffcccceeeek. kccdddddcceeeeeeeceeeccccccccffffffcffffffffcccccceeeceeeck. kddcddddcdcceeeeeceeeecceececccccccccccccccccceeeeeeececcdk. kdddccddcddcceeeecencenneenceeceeeeceeeeeeeeceeeeeeeeccdddk. kddddccdcddddcceeccnccnnccnnccceeeeceeeeeeeeceeeeeecccddddk. kcdddddccddddddccccnnnnnnnnnccceeeeceeeeecccncececccdcdddck. .kcdddddccddddcnnnnnnnnnnnnnnnnncceceeeeccnnnnccccdddcdccdk. ..kccdddcdcddddcnnnnnnnnnnnnnnnncccccccccnnnnnnccddddccdddk. ...kkcddcddccdddcnnnnnnnnnnnnnncdddcddddccnnnnnccdddccddddk. .....kcdcdddcccnnnnnnnnnnnnnnnnnncccdddddcccnnccddccdcddkk.. ......kccdddddccccnnnnnnnnnnnnncdddcdddddcddccdddccddcdk.... .......kccddddddcccnnnnnnnnncccccccccccccccccccccddddck..... ........kkcddddccccnccnnccnndcnddddcddddddddcddddddddk...... ..........kcdddddcdcddcnddncdddddddcddddddddcddddddkk....... ...........kccdddcddddccddcddddddddcddddddddcdddddk......... ............kccddcddddddddcddddddddcddddddddcddddk.......... .............kkccccccccccccccccccccccccccccccccck........... ...............kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk............');
art('oldJar','..........kkk...... .......kkkimikk.... .kkk.kkiiiiiimmk... kmmmkmiiiiHHiiimk.. kinimiHHHHHHHHHHmk. kiniHHHHHHHHHHHHHmk kinieeeeeeeeeeeeeek kinideeeeeeeeeeeddk kinicddddddddddddk. kiiikccddddddddck.. .kik.kkcccccccck... ..k....kkcccckk....');
art('oldJar big','..........kk.......kkkkkkkkk............ .........kemk...kkkmmmmmmmmmkk.......... ...kk...keddekkkmmmlilliilllmmkk........ .kkmmk.kedkkdmmmllliiiiiiiiiiiiik....... kmmllmkedkkkidlliiiiiiiiiiiiiiiimkk..... kiinnlkdkkiiiieciiHHHHHHHHHHHiiicmmk.... kiinnimdiiiiiidgHHHHHHHHHHHHHHHHcliik... kinnnniiiiiHHHgcHHHHcccccccHHHHHgciiikk. kinnnniHHHHHHHccHHccnnnnnnnccHHHccHHiiik kinnnniHHHHHHHcgHHccnnnnnnnccHHHcgHHHHHk kinnnniHHHHHHegcecnnnnnnnnnncceegcHHHHHk kinnnnieeeeeeecccnnnnnnnnnnnnncecceeeeek kinnnnieeeeeeecgecnnnnnnnnnnnceecgeedddk kinnnnidddddddgcecnnnnnnnnnnnceegcdddcck kinnnnidddddddcccnnnnnnnnnnnnncdccddckk. kiinniiccccdddcgddcnnnnnnnnncdddcgcck... kcinnickkkcccdgcdddcnnnnnnncddddgcck.... kcinnik...kcccccdddcccnnncccddcccck..... .kkiik.....kkccgccccddcccddcccccck...... ...kk........kkcccccccccccccccckk....... ...............kkcccccccccccckk......... .................kkkkccccckkk...........');
art('temple','......kkwwwkk...... ....kkwwwwwwmkk.... ..kkwwwwwwwwwmwkk.. kkmmDDDDDDDDDDDDDkk CmCCCCCCCCCCCCCCCmC kkkwDBnnwDBnnwDBkkk ..kwDBnnwDBnnwDBk.. ..kwDBnnwDBnnwDBk.. ..kwDBnnwDBnnwDBk.. ..kwDBnnwDBnnwDBk.. .kkwDBnnwDBnnwDBkk. kwwwwwwwwwwwwwwwwwk kCCCCCCCCCCCCCCCCCk .kkkkkkkkkkkkkkkkk.');
art('temple big','....................kk.................... ..................kkwwkk.................. ................kkwwwwmwkk................ ..............kkwmwDDDCwwwkk.............. ............kkmmwDDDDCDDDwwwkk............ .........kkkmmwCDDDBBBBDBCDwmmk........... .......kkwwwwlCDDDDBBDBDCBDDDwk........... .....kkwwwwDDCDDDDBBDBBBBDDDCDk........... ...kkwwwwDDDCDDDDCDBBBBDDDDCDDk..k..k..... ..kmmwwDDDDCDDDDCDDDBCDDDDCDDDDkkDkkwkkk.. .kmlwwwwwwwwwwwwwwwwwBwwwwwwwwwwwwwwwwwwk. .kDDDDDDDDDDDDDDDDDDBDDDDDDDDDDDDDDDDDDDk. .kCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCk. .kCCBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCk. ..kkCBCCBBBBnnnnnnnnnnnnnnnnnnCCCCBBBBkk.. ....kDwDCBBnnnnnnnnnnnnnnnnnnnnDwDCBBk.... ....kDwDCBBnnnnnnnnnnnnnnnnnnnnDwDCBBk.... ....kDwDCBBnnnnnnnnnnnnnnnnnnnnDwDCBBk.... ....kDwDCBBnnnnnnnnnnnnnnnnnnnnDwDCBBk.... ....kDwDCBBnnnnnnnnnnnnnnnnnnnnDwDCBBk.... ....kDwDCBBnnnnnnnnnnnnnnnnnnnnDwDCBBk.... ....kDwDCBBnnnnnnnnnnnnnnnnnnnnDwDCBBk.... ....kDwDCBBnnnnnnnnnnnnnnnnnnnnDwDCBBk.... ....kDwDCBBnnnnnnnnnnnnnnnnnnnnDwDCBBk.... ....kDwDCBBnnnnnnnnnnnnnnnnnnnnDwDCBBk.... ....kDwDCBBnnnnnnnnnnnnnnnnnnnnDwDCBBk.... ....kDwDCBBnnnnnnnnnnnnnnnnnnnnDwDCBBk.... ....kDwDCBBnnnnnnnnnnnnnnnnnnnnDwDBBBk.... ....kDwDCBBnDwDCBBnnnnnnnnnnnnnDwDCBBk.... ....kDwDCBBnDwDCBBnnnnnnnnnnnnnDwDBBBk.... ....kDwDCBBnDwDCBBnnnnnnnnnnnnnDwDCBBk.... ....kDwDCBBnDwDCBBnnnnnnnnnnnnnDwDCBBk.... ....kDwDCBBnDwDCBBnnnnnnnnnnnnnDwDCBBk.... ....kDwDCBBnDwDCBBnnnnnnnnnnnnnDwDCBBk.... ...kwwwwCCCwwwwCCCCnnnnnnnnnnnwwwwCCCCk... ...kCCCCBBBCCCCBBBBnnnnnnnnnnnCCCCBBBBk... ..kwwwwwwwBwwwwwwwwwwwBwwwwwwwwwwwwwwwwk.. .kkCCCCCCBCCCCCCCCCCCBCCCCCCCCCCCCCCCCCkk. kmwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwmk kCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCk');
art('lobsterPot','....kkkkkkkkkkk.... ...kfffcccmjmljkk.. ..kfecchhhljlljfdk. .kfdCchnnnhcnnCfdk. .kfdchnnnnnhcCnfdk. .kfdchnnnnnhcnnfdk. .kfdchnnnnnhcCnfdk. kffdCchnnnhcnnCfdfk kefdncchhhccnnnfdek kfffffffffffffffffk keeceeeeeeceeeeeeck kddcddddddcddddddck .kkkkkkkkkkkkkkkkk.');
art('lobsterPot big','.......kkkkkkkkkkkkkkkkkkkkkkkkkkkk....... ....kkkffffffffffffffdffmljffffffmjkkk.... ...kfdfeeeeeeeeeeeeefdeelljeeeeeeljffdk... ..kffdenCnCnnnCnCnnnfdCnnnCnCnnnCnCefdfk.. .kfefdnCnnnCnCnnnCnCfdnCnCnnnCnCnnnCfdefk. .kenfdCnnnnnCnnnnnCnfdnnCnnnnnCnnnnnfdnek. .knnfdnCncccccccnCnCfdnCnCnnnCnCnnnCfdnnk. kfCnfdnnchhhhhhhcnnnfdCnnnCnCnnnCnCnfdCnfk kenCfdnchhnnnnnhhcnnfdnnnnnCnnnnnCnnfdnCek knCnfdchhnnnnnnnhhcnfdCnnnCnCnnnCnCnfdCnCk kCnnfdchnnnnnnnnnhcCfdnCnCnnnCnCnnnCfdnnnk knnnfdhhnnnnnnnnnhhnfdnnCnnnnnCnnnnnfdnnnk kCnnfchnnnnnnnnnnnhcfdnCnCnnnCnCnnnCfdnnnk knCnfdhhnnnnnnnnnhhnfdCnnnCnCnnnCnCnfdCnCk knnCfdchnnnnnnnnnhcnfdnnnnnCnnnnnCnnfdnCnk knCnfdchhnnnnnnnhhcnfdCnnnCnCnnnCnCnfdCnCk kCnnfdnchhnnnnnhhcnCfdnCnCnnnCnCnnnCfdnnnk knnnfdCnchhhhhhhcnCnfdnnCnnnnnCnnnnnfdnnnk kCnnfdnCncccccccnCnCfdnCnCnnnCnCnnnCfdnnnk knCnfdnnCnCnnnCnCnnnfdCnnnCnCnnnCnCnfdCnCk kffffffffffffffffffffffffffffffffffffffffk keeceeeeeeceeeeeeceeeeeeceeeeeeceeeeeeceek kddcddddddcddddddcddddddcddddddcddddddcddk .kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.');
for(let k in hideouts)sprites[k+' front']=sprites[k+' big'].map(r=>r.replace(/n/g,'.'));
const hideFoot=(i,k)=>{let [x,y]=tilePoint(i);return [x+(hideouts[k].w-1)*10,y+7]};
function hideArt(k,i,front){
 let [x,y]=hideFoot(i,k),a=sprites[k+' big'];
 if(!front){alpha(.4,()=>oval(x,y-1,hideouts[k].w*10+1,3,'#2a3442'))}
 spr(k+(front?' front':' big'),x,y-floor(a.length/2))
}
// Where a fish floats when it is inside, as a place for swimRoute.
function hideSpot(i,k,p){let [x,y]=hideFoot(i,k),h=hideouts[k];return [x+h.dx,y+h.dy+(bedFish.includes(p.kind)?1:0),'den',i]}
// The hiding place a tall picture belongs to, for taps above its own row.
function hideUnder(c,r){return t=>{for(let v=BED;v<8;v++)for(let u=max(0,c-2);u<=c;u++){let i=v*8+u,k=t.cells[i]?.o,h=hideouts[k];if(h&&u+h.w>c&&r>=v-ceilRow(k)&&r<=v)return i}return -1}}
const ceilRow=k=>floor((sprites[k+' big'].length-8)/16);
// ---- Backdrops. Only for looks, bought once for every water tank. ink colours the water from the surface down.
// far(l,y,w,bed) paints what never moves, once. near(l,y,w,bed) draws the few things that do.
const ribbon=(x,foot,h,c,n,wide=3,sway=0)=>{for(let i=0;i<h;i++)rect(x+round(sin(i*.12+n)*2.4+sin(T*.8+n+i*.05)*sway*i/h),foot-i,i>h*.75?max(1,wide-1):wide,1,c)},
crag=(x,y,a,b,c,lit)=>{oval(x,y,a,b,c);oval(x-round(a*.2),y-round(b*.35),round(a*.6),round(b*.4),lit)},
shoal=(l,y,w,n,c,pace=5)=>{for(let j=0;j<n;j++){let u=(T*pace+j*7+(j%3)*3)%(w+40)-20,v=y+(j%4)*5+round(sin(T*1.1+j)*2);if(u>1&&u<w-6){rect(l+u,v,4,2,c);dot(l+u-1,v-1,c);dot(l+u-1,v+2,c);dot(l+u+4,v,c)}}};
const scenes={
 river:{name:'Clear river',cost:0,about:'The river your tank came with.',ink:['#8fdde4','#63c5d8','#46aecb','#3797ba','#2c80a6','#256b90'],
  far(l,y,w,bed){let r=rng(771);
   for(let i=0;i<11&&i*15<w;i++){let u=l+4+i*15+r(8),b=min(22+r(34),bed-y-8),v=bed-2;alpha(.3,()=>{for(let n=0;n<b;n++)rect(u+round(sin(n*.16+i)*2),v-n,3-(n>b*.6),1,'#1f6f7c')})}
   alpha(.42,()=>{for(let i=0;i<9&&i*19<w;i++)oval(l+7+i*19+r(6),bed-1,9+r(6),4+r(5),'#2b6f86')})}},
 weeds:{name:'Weed forest',cost:60,about:'Tall ribbons of weed, right up to the light.',ink:['#c3ecc4','#8fd6ab','#62bd9a','#45a18c','#32837d','#28676b'],
  far(l,y,w,bed){let r=rng(41),h=bed-y;
   for(let i=0;i*9<w;i++)alpha(.35,()=>ribbon(l+i*9+r(5),bed,round(h*(.55+r(40)/100)),'#2e8f7c',i,4));
   for(let i=0;i*17<w-8;i++)alpha(.6,()=>ribbon(l+5+i*17+r(6),bed,round(h*(.4+r(45)/100)),i%2?'#2a7a63':'#358f63',i*2+1,3));
   alpha(.7,()=>{for(let i=0;i*13<w;i++)oval(l+5+i*13,bed,8,3+r(4),'#26675f')})},
  near(l,y,w,bed){for(let [f,n] of [[.06,1],[.94,4]]){let h=round((bed-y)*.8),x=l+round(w*f);alpha(.75,()=>{ribbon(x,bed+2,h,'#3f9a5b',n,3,3);for(let i=8;i<h-4;i+=7){let u=x+round(sin(i*.12+n)*2.4+sin(T*.8+n+i*.05)*3*i/h);rect(u+(i%2?3:-4),bed+2-i,4,2,'#57b45f')}})}}},
 chalk:{name:'Chalk stream',cost:70,about:'Bright water over white chalk, with trailing blooms.',ink:['#e0f8ea','#b4ebe2','#8bdbd8','#6ec8d2','#5ab3c6','#4a9cb8'],
  far(l,y,w,bed){let r=rng(63);
   for(let [e,m] of [[0,1],[1,-1]])for(let i=0;i<5;i++){let b=round((bed-y)*(.9-i*.17)),u=l+(e?w-1:0)+m*i*7;alpha(.75,()=>{rect(m>0?u:u-6,bed-b,7,b,['#f2f6e6','#e3efe0','#d2e8df','#c1e1de','#aedadb'][i]);for(let v=bed-b+6;v<bed;v+=9+r(5))rect(m>0?u:u-6,v,5,1,'#b9d4cc')})}
   alpha(.8,()=>{for(let i=0;i*12<w;i++)crag(l+4+i*12+r(5),bed,7+r(4),3+r(3),'#cfe3d6','#f4f7ea')});
   for(let i=0;i*30<w-30;i++){let u=l+24+i*30+r(8),b=16+r(20);alpha(.55,()=>ribbon(u,bed-2,b,'#4f9f6a',i,2));for(let j=0;j<3;j++){rect(u-2+j*3,bed-4-b+j%2*2,2,2,'#fffdf0')}}}},
 autumn:{name:'Autumn pool',cost:80,about:'Water like tea, and leaves that drift down.',ink:['#f3dfa6','#d9bd7c','#b79a63','#947c55','#75664c','#5c5646'],
  far(l,y,w,bed){let r=rng(17);
   for(let i=0;i*34<w;i++){let u=l+8+i*34+r(12),k=4+r(5);alpha(.3,()=>{for(let n=0;n<bed-y;n++)rect(u+round(sin(n*.07+i)*2),y+n,k,1,'#4d3a35');rect(u+k,y+14+r(20),9,2,'#4d3a35')})}
   alpha(.7,()=>{for(let i=0;i*8<w;i++){let c=['#a8562f','#c98a3a','#8a4a35','#d2a24a'][r(4)];oval(l+3+i*8+r(4),bed-r(3),4+r(2),2,c)}})},
  near(l,y,w,bed){for(let i=0;i<6;i++){let f=(T*(.02+i%3*.006)+i*.29)%1,u=l+((i*37+T*(2+i%2))%(w-10))+5+sin(T+i*2)*4,v=y+6+f*(bed-y-10),c=['#dd6a3a','#e8a23e','#b5472f'][i%3],o=round(sin(T*1.3+i)*1.4);alpha(min(1,(1-f)*5),()=>{rect(u-2,v,5,2,c);rect(u-1,v-1+o*.5,3,4,c);dot(u+3,v+2,'#7a3b2c')})}}},
 gorge:{name:'Rocky gorge',cost:90,about:'Great boulders, and a waterfall that never stops.',ink:['#a9e3e6','#6fc4d3','#4aa3bd','#3a86a4','#326f8c','#2b5a75'],
  far(l,y,w,bed){let r=rng(5),h=bed-y;
   for(let [e,m] of [[0,1],[1,-1]])for(let j=5;j>=0;j--){let n=5-j;for(let i=0;i<=j*.55+1;i++){let u=l+(e?w:0)+m*(i*17+r(6)),v=bed-n*h/5.4+r(5);alpha(.62,()=>crag(u,v,11+r(4),9+r(3),['#44708a','#3b647e','#355b75'][(i+n)%3],['#5b8ba1','#4f7d95','#456f88'][(i+n)%3]))}}
   alpha(.8,()=>{for(let i=0;i*15<w;i++)crag(l+4+i*15+r(6),bed+1,8+r(5),5+r(4),'#35586d','#4d7a8c')})},
  near(l,y,w,bed){let u=l+w-round(w*.2);for(let i=0;i<26;i++){let f=(T*(.45+i%4*.07)+i*.113)%1,q=f*f;alpha(.62*(1-f),()=>bubble(u-7+(i*5)%15+round(sin(T*2+i)*2),y+4+q*(bed-y)*.62,i%4?1:2))}alpha(.2,()=>{for(let j=0;j<4;j++)rect(u-6+j*4+sin(T*3+j),y+1,2,14+round(sin(T*5+j*2)*4),'w')})}},
 deep:{name:'Deep lake',cost:100,about:'Steep and blue. A shoal goes by in the distance.',ink:['#7fc4e0','#4d9cc6','#3478aa','#285d8e','#214872','#1b385b'],
  far(l,y,w,bed){let r=rng(88),h=bed-y;
   alpha(.5,()=>{for(let u=0;u<w;u++){let a=bed-round(h*(.62-.5*min(1,u/(w*.42)))+sin(u*.35)*2),b=bed-round(h*(.42*max(0,(u-w*.62)/(w*.38)))+sin(u*.5)*1.6);rect(l+u,min(a,b),1,bed-min(a,b),'#1a3a5e')}});
   alpha(.35,()=>{for(let i=0;i<4;i++){let u=l+round(w*.05)+i*9,b=14-i*2;for(let n=0;n<b;n++)rect(u-round((b-n)*.28),bed-round(h*(.6-.13*i))-b+n+2,round((b-n)*.1)+max(1,round(n*.55)),1,'#16314f')}});
   alpha(.6,()=>{for(let i=0;i*21<w;i++)crag(l+9+i*21+r(8),bed,9+r(6),4+r(4),'#1d3c5e','#2c5479')})},
  near(l,y,w,bed){alpha(.4,()=>shoal(l,y+round((bed-y)*.36),w,11,'#a9d3e6',6))}},
 willow:{name:'Under the willow',cost:110,about:'Roots hang down where the bank leans over.',ink:['#bfe3b0','#86c2a0','#5fa392','#478682','#386c71','#2d555f'],
  far(l,y,w,bed){let r=rng(29),h=bed-y;
   alpha(.8,()=>{for(let u=0;u<w;u++){let b=round(9+sin(u*.09)*4+sin(u*.31)*2);rect(l+u,y+1,1,b,'#3f3a3c');dot(l+u,y+1+b,'#5a4a42')}});
   for(let i=0;i*11<w;i++){let u=l+3+i*11+r(6),b=round(h*(.22+r(48)/100)),k=i%3?1:2;alpha(.75,()=>{for(let n=0;n<b;n++){let x=u+round(sin(n*.11+i)*3);rect(x,y+6+n,n>b*.6?1:k+1,1,i%2?'#6b4d3e':'#574038');if(n%9===5&&n>8)rect(x+(i%2?1:-3),y+6+n,3,1,'#574038')}})}
   alpha(.55,()=>{for(let i=0;i*16<w;i++)oval(l+5+i*16+r(8),bed,9+r(5),3+r(5),'#2c5a56')})},
  near(l,y,w,bed){for(let i=0;i<5;i++){let u=l+round(w*(.12+i*.19)),b=round((bed-y)*(.2+i%3*.07));alpha(.7,()=>{for(let n=0;n<b;n++){let x=u+round(sin(T*.9+i+n*.09)*n*.09);rect(x,y-1+n,1,1,'#6f9c4c');if(n%5===3)rect(x+(n%2?1:-3),y-1+n,3,1,'#8fbf55')}})}}},
 village:{name:'Drowned village',cost:140,about:'Some lakes hide the roofs of an old village.',ink:['#a5dcd2','#6fbcba','#4b9aa3','#3a7c8c','#306478','#284f63'],
  far(l,y,w,bed){let h=bed-y,c='#2a5266',d='#234557',house=(u,a,b,e)=>{rect(u,bed-b,a,b,e?c:d);for(let n=0;n<=a/2+1;n++)rect(u-2+n,bed-b-n*.8,a+4-n*2,1,e?'#33617a':'#2a5266');rect(u+2,bed-b+4,3,4,'#5f98a0');if(a>16)rect(u+a-6,bed-b+4,3,4,'#5f98a0');rect(u+round(a/2)-2,bed-7,5,7,'#1c394a')};
   alpha(.62,()=>{let u=l+round(w*.58);rect(u,bed-round(h*.62),13,round(h*.62),d);for(let n=0;n<16;n++)rect(u-1+n*.47,bed-round(h*.62)-n,max(1,15-n*.94),1,'#33617a');rect(u+4,bed-round(h*.52),5,8,'#5f98a0');rect(u+6,bed-round(h*.62)-20,1,6,'#33617a');rect(u+4,bed-round(h*.62)-18,5,1,'#33617a')});
   alpha(.72,()=>{house(l+round(w*.06),20,16,1);house(l+round(w*.27),15,11,0);house(l+round(w*.44),18,14,1);house(l+round(w*.8),21,18,1)});
   alpha(.5,()=>{for(let i=0;i*7<w;i++)rect(l+i*7,bed-4-i%3,1,5,'#1c394a');rect(l,bed-4,w,1,'#1c394a')});let r=rng(9);
   for(let i=0;i*23<w;i++)alpha(.55,()=>ribbon(l+3+i*23+r(8),bed,10+r(18),'#3a8a78',i,2))},
  near(l,y,w,bed){alpha(.45,()=>shoal(l,y+round((bed-y)*.3),w,6,'#cfe9dc',4))}},
 // For seawater tanks. The first one comes with the sea.
 tidepool:{sea:true,name:'Rock pool',cost:0,about:'A still pool the tide left behind.',ink:['#c4f0e6','#8fdcd6','#60c2c5','#469fb3','#38839c','#2f6c88'],
  far(l,y,w,bed){let r=rng(303),h=bed-y,wall=(u,n,c,lit)=>{for(let v=0;v<h;v++){let a=round(n*(.55+.45*v/h)+sin(v*.23+n)*2+sin(v*.07)*3);if(a>0){rect(u<l+w/2?l:l+w-a,y+v,a,1,c);rect(u<l+w/2?l+a-2:l+w-a,y+v,2,1,lit)}}};
   alpha(.55,()=>{wall(l,round(w*.3),'#4a7f8c','#5f98a0');wall(l+w,round(w*.26),'#4a7f8c','#5f98a0')});
   alpha(.85,()=>{wall(l,round(w*.17),'#3b6474','#578795');wall(l+w,round(w*.14),'#3b6474','#578795');for(let i=0;i*13<w;i++)crag(l+5+i*13+r(6),bed,8+r(5),4+r(4),'#3b6474','#5b8c97')});
   // Weed hangs down from the rim, and limpets hold on below it.
   for(let e of [0,1])for(let i=0;i<4;i++){let u=l+(e?w-3-i*round(w*.04):3+i*round(w*.04)),b=round(h*(.13+((i*5+e*3)%4)*.05));for(let n=0;n<b;n++)rect(u+round(sin(n*.4+i)*1.3),y+n,3-(n>b*.7),1,(n+i)%4?'#6f7b36':'#8f9a45')}
   for(let i=0;i<7;i++){let e=i%2,u=l+(e?w-4-r(round(w*.09)):3+r(round(w*.1))),v=y+round(h*(.42+r(45)/100));rect(u-1,v,4,2,'#d8d2bd');rect(u,v-1,2,1,'#f1ecd9')}}},
 sandbay:{sea:true,name:'Sandy bay',cost:60,about:'Pale sand, clear water and fish going by.',ink:['#d8f6ec','#a9e8e0','#7cd6d8','#5fc0cf','#4aa8c0','#3f90ae'],
  far(l,y,w,bed){let r=rng(71),h=bed-y;for(let j=0;j<3;j++)alpha(.35+j*.2,()=>{for(let u=0;u<w;u++){let a=round((3-j)*5+3*sin(u*.05+j*2)+1.5*sin(u*.13+j));rect(l+u,bed-a,1,a,['#a8d3c4','#c9ddbd','#e2dcb6'][j])}});
   for(let i=0;i*31<w-10;i++){let u=l+12+i*31+r(9);alpha(.5,()=>{for(let e of [-2,0,2])ribbon(u+e,bed-3,round(h*(.14+r(14)/100)),'#5fae7c',i+e,2,1)})}},
  near(l,y,w,bed){alpha(.45,()=>shoal(l,y+round((bed-y)*.3),w,9,'#f0fbf4',7))}},
 kelpwood:{sea:true,name:'Kelp forest',cost:80,about:'Golden kelp that sways with every wave.',ink:['#d3eeb9','#9fd8a8','#6bb99a','#4a9a90','#397d83','#2f646f'],
  far(l,y,w,bed){let r=rng(94),h=bed-y;for(let i=0;i*10<w;i++)alpha(.35,()=>ribbon(l+i*10+r(6),bed,round(h*(.7+r(28)/100)),'#4d8a63',i,3));
   for(let i=0;i*22<w-6;i++){let u=l+8+i*22+r(8),b=round(h*(.62+r(34)/100));alpha(.7,()=>{ribbon(u,bed,b,'#7f7434',i,2,2);for(let n=9;n<b-2;n+=9){let e=(n/9+i)%2?1:-1;for(let j=0;j<7;j++)rect(u+round(sin(n*.12+i)*2.4)+e*(j+1),bed-n+round(j*j*.12),2,2-(j>4),j>4?'#b39f45':'#968a3c')}})}
   alpha(.7,()=>{for(let i=0;i*15<w;i++)crag(l+5+i*15+r(6),bed,8+r(4),3+r(4),'#2f5a5c','#4b7f77')})},
  near(l,y,w,bed){for(let [f,n] of [[.05,2],[.95,5]]){let h=round((bed-y)*.92),x=l+round(w*f);alpha(.8,()=>{ribbon(x,bed+2,h,'#8a7c36',n,3,2);for(let i=10;i<h-3;i+=9){let u=x+round(sin(i*.12+n)*2.4+sin(T*.8+n+i*.05)*3*i/h),e=i%2?1:-1;for(let j=0;j<8;j++)rect(u+e*(j+1),bed+2-i+round(j*j*.1+sin(T+i+j*.4)*.8),2,2-(j>5),j>5?'#cdb552':'#a89540')}})}}},
 harbour:{sea:true,name:'Old harbour',cost:110,about:'Mossy posts under the pier, where boats tie up.',ink:['#bfe8dc','#86cfc9','#5aaeb4','#438d9b','#357182','#2b5a6c'],
  far(l,y,w,bed){let r=rng(57),h=bed-y;alpha(.5,()=>{for(let v=0;v<h;v+=9){for(let u=-(v/9%2)*8;u<w;u+=16){let a=max(0,u),b=min(w,u+15);if(b>a)rect(l+a,y+v,b-a,8,(u/8+v/9)%3?'#3e7484':'#467f8d')}}});
   for(let i=0;i*37<w;i++){let u=l+7+i*37+r(8);alpha(.88,()=>{rect(u,y,8,h,'#4b4038');rect(u+1,y,3,h,'#65564a');for(let v=6;v<h;v+=11+r(5))rect(u+1,y+v,6,1,'#3a312c');for(let v=round(h*.3);v<h;v+=5)rect(u-1+(v*3%5>2?7:0),y+v,3,3,v%2?'#5d7f45':'#7a9a4e');for(let n=0;n<5;n++)rect(u+n*2-1,y+round(h*.3),1,5+n*3%7,'#6f8f49')})}
   alpha(.7,()=>{for(let i=0;i*17<w;i++)crag(l+6+i*17+r(7),bed,8+r(5),3+r(3),'#2c5561','#467a84')})},
  near(l,y,w,bed){let a=l+round(w*.3),b=l+round(w*.72);for(let u=a;u<b;u+=3){let f=(u-a)/(b-a),v=y+2+round(4*f*(1-f)*(bed-y)*.3+sin(T*.9)*1.5*f*(1-f)*4);rect(u,v,3,2,(u/3|0)%2?'#8d6f4b':'#b48f60')}}}
};
// A tank shows the backdrop chosen for it, as long as it suits its water.
const sceneFor=t=>keys(scenes).filter(k=>!scenes[k].sea===!t?.salt),firstScene=t=>t?.salt?'tidepool':'river',sceneOf=t=>scenes[t?.scene]&&!scenes[t.scene].sea===!t.salt?scenes[t.scene]:scenes[firstScene(t)],ownScene=k=>!scenes[k].cost||!!state.scenes?.includes(k);
function validScenes(s){return (s.scenes==null||Array.isArray(s.scenes)&&new Set(s.scenes).size===s.scenes.length&&s.scenes.every(k=>Object.hasOwn(scenes,k)))&&s.tanks.every(t=>t.scene==null||Object.hasOwn(scenes,t.scene))}
let scenePick='',sceneFrom='';
function openScenes(){let t=tank();if(!t?.water)return;sceneFrom=panel;scenePick=keys(scenes).find(k=>scenes[k]===sceneOf(t));show('scenes')}
function useScene(t,k){
 if(!t?.water||!scenes[k]||!scenes[k].sea!==!t.salt)return false;let q=scenes[k];
 if(!ownScene(k)){if(state.coins<q.cost){notify('Need '+(q.cost-state.coins)+' more coins');return false}state.coins-=q.cost;(state.scenes??=[]).push(k);fx('win');notify(q.name+' is yours!')}else fx('tap');
 if(k===firstScene(t))delete t.scene;else t.scene=k;save();return true
}
// A small piece of a backdrop, painted for the size it is given.
function scenePicture(k,x,y,w,h){
 let q=scenes[k],bed=y+h-6;ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
 q.ink.slice(0,5).forEach((c,i)=>rect(x,y+3+i*Math.ceil((h-3)/5),w,Math.ceil((h-3)/5)+1,c));rect(x,y,w,3,'#d9f3ea');q.far(x,y+3,w,bed);rect(x,bed,w,8,'#a99b84');for(let i=0;i<w/5;i++)rect(x+(i*13)%w,bed+1+(i*5)%5,2,1,i%2?'#77695b':'#d0c3a4');q.near?.(x,y+3,w,bed);rect(x,y+3,w,1,'#e2fbf5');ctx.restore()
}
function scenesView(){
 let t=tank();if(!t?.water)return dismiss();
 let list=sceneFor(t),up=(Math.ceil(list.length/2)-4)*55,y=modalBox(323+up,t.salt?'Sea backdrops':'Backdrops'),x=X-85,now=keys(scenes).find(k=>scenes[k]===sceneOf(t)),q=scenes[scenePick]||sceneOf(t);
 list.forEach((k,i)=>{
  let u=x+i%2*86,v=y+floor(i/2)*55,on=k===scenePick;frame(u,v,84,52,on?'y':'w',on?'j':'d',on?'m':'g');scenePicture(k,u+4,v+4,76,31);
  txt(scenes[k].name,u+42,v+39,'c');if(k===now){box(u+66,v+6,13,12,'w');spr('tick',u+72,v+12)}else if(!ownScene(k)){let s=String(scenes[k].cost),a=tw(s)+17;box(u+79-a,v+6,a,12,'w');spr('coin',u+79-a+8,v+12);txt(s,u+79-a+14,v+9,'b','left')}
  hit(scenes[k].name,u,v,84,52,()=>{scenePick=k;chime(560)})
 });
 textBlock(q.about+' Only for looks.',X,y+224+up,166,'b','center',10);
 let own=ownScene(scenePick),using=scenePick===now;
 btn(using?'In this tank now':own?'Use this one':t.salt?'Buy for all sea tanks':'Buy for all water tanks',x,y+250+up,170,30,()=>{if(!using)useScene(t,scenePick)},using||!own&&state.coins<q.cost?'off':'green','',own?0:q.cost);hits.at(-1).label=own?'Use backdrop':'Buy backdrop';
}
