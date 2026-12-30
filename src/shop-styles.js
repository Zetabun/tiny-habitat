// The three parts of the shop, and every look it sells: for the counter, the shelves, the tanks and the rooms.
// A look is a group and a number. finishes in shopfront.js names the groups. Groups 1 (wallpaper) and 2 (floor) are shared by the counter and every room.
const LOOKCOST=[0,20,40,60,80],sharedLook=g=>g===1||g===2,nightLook=(g,k)=>k===6&&sharedLook(g),lookKey=(g,k)=>g*10+k;
const lookNames=g=>g===1?wallpapers:g===2?floorings:finishes[g].slice(1);
const lookRank=(g,k)=>g===1?paperRank[k]:g===2?floorRank[k]:finishRank(g,k);
const lookPrice=(g,k)=>!k||nightLook(g,k)?0:LOOKCOST[lookRank(g,k)];
const lookAbout=['Wood for the counter, the shelves and every room.','A soft tint at the counter, and bold in any room.','For the counter and for any room.','The glow of the lamps over your tanks.','The view behind the glass of every land tank.','The awning over the counter and the shelves.','Something drifting past the counter window.'];
const decorAbout={
 ivy:['Ivy','Trails round the counter window and the shelves.'],lamp:['Lantern','Two lanterns for the counter window.'],crystal:['Crystal','Sparkles beside the Field book.'],
 bunting:['Bunting','Flags for the counter window and every room.'],lily:['Lilies','Three little pots on the window sill.'],gold:['Brass','Shiny edges for the drawers.'],
 pads:['Pads','Lily pads and a dragonfly in every full pond.'],goldbloom:['Golden','Turns the flowers in your tanks gold.'],glowcap:['Glow','Makes the mushrooms in your tanks glow.'],
 moonvine:['Moon','They climb every tank and open after dark.'],moonpool:['Pool','Ponds and dishes hold the moon after dark.'],goldmoon:['Gold','Hangs in the counter window.'],prints:['Photos','Your best photos, across the counter window.']
};
// Looks used to come free with each shop rank. Whatever a shop could use then stays its own.
function firstLooks(s){
 let n=s.rep||0,r=n>=18?6:min(5,1+floor(n/3)),list=[];
 for(let g=0;g<7;g++)lookNames(g).forEach((q,k)=>{if(k&&!nightLook(g,k)&&(lookRank(g,k)<=r||s.street?.styles[g]===k||sharedLook(g)&&s.interior?.rooms.some(a=>a[g===1?'paper':'floor']===k)))list.push(lookKey(g,k))});
 return list
}
function lookBook(){return state.looks??=firstLooks(state)}
const validLooks=a=>a==null||Array.isArray(a)&&new Set(a).size===a.length&&a.every(n=>Number.isSafeInteger(n)&&n>0&&n<70&&n%10>0&&n%10<(sharedLook(floor(n/10))?6:4));
// The rooms come with a look of their own, which is part of their price.
const ownsLook=(g,k)=>!k||(nightLook(g,k)?moonOpen('nightsky'):lookBook().includes(lookKey(g,k))||sharedLook(g)&&(state.interior?.rooms||[]).some((r,i)=>interiorRooms[i][g===1?3:4]===k));
const lookNow=(g,room)=>room?room[g===1?'paper':'floor']:pick(g);
// Buys a look if it has to, then puts it up on the counter, or in a room.
function takeLook(g,k,room){
 if(!ownsLook(g,k)){
 if(nightLook(g,k))return openAlbum(panel,'nightsky');
 let cost=lookPrice(g,k),rank=lookRank(g,k);
 if(reputation()<rank)return notify('Opens at shop rank '+rank);
 if(state.coins<cost)return notify('Save '+(cost-state.coins)+' more coins');
 state.coins-=cost;lookBook().push(lookKey(g,k));fx('win');notify(lookNames(g)[k]+' is yours!')
 }else fx('tap');
 if(room)room[g===1?'paper':'floor']=k;else shopData().styles[g]=k;
 save();return true
}
// ---- Trying a look on. pick and fitted ask these first, so the pictures show what is being looked at.
let tryLook=null,tryDecor='';
function wearing(look,piece,fn){let a=tryLook,b=tryDecor;tryLook=look;tryDecor=piece;try{fn()}finally{tryLook=a;tryDecor=b}}
function lookArt(g,k,x,y,w,h){
 ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
 wearing([g,k],'',()=>{
 if(g===0){rect(x,y,w,h,'#e4d1a4');timber(x-3,y+floor(h/2)-6,w+6,12,41);rect(x,y+h-3,w,3,swatches[k][1])}
 else if(g===1)roomPaper(k,x,y,w,h);else if(g===2)roomFloor(k,x,y,w,h);
 else if(g===3){rect(x,y,w,h,'#38394b');let c=x+floor(w/2);alpha(.3,()=>{for(let j=0;j<h-9;j++){let q=min(w/2,7+j*.6);rect(c-q,y+9+j,2*q,1,swatches[k][5])}});rect(c-12,y+4,24,5,'k');rect(c-11,y+5,22,2,'a');rect(c-10,y+8,20,2,swatches[k][6])}
 else if(g===4){rect(x,y,w,h,'t');rect(x,y+h-6,w,6,'j');tankScape(x,y,w,h);if(!k){for(let i=0;i<w;i+=5)rect(x+i,y+h-8-i%3,2,4,'l')}}
 else if(g===5){rect(x,y,w,h,'#e4d1a4');awning(x+1,y+4,w-2)}
 else{rect(x,y,w,h,'x');oval(x+8,y+h+3,16,9,'t');oval(x+w-6,y+h+4,18,10,'j');seasonal(x-4,y,w+8,h)}
 });
 ctx.restore()
}
// ---- What the pages share: the two tabs in the title, and the row for the three parts of the shop.
function storeTabs(y){
 let away=hasBack(),bag=panel==='crate';
 [['Buy','trolley'],['My supplies','crate']].forEach(([s,k],i)=>{let a=away?[X-62,X-14][i]:[X-85,X-23][i],w=away?[47,77][i]:[61,86][i];btn(s,a,y-28,w,21,()=>{if(k==='trolley'){if(bag)openShop(selected)}else if(!bag){if(!tank())return notify('Buy a tank first');toTank();openSupplies()}},bag===(k==='crate')?'green':'gold',away?'':k);hits.at(-1).label=k==='trolley'?'Buy supplies':'My supplies'})
}
// Supplies are placed in a tank, so their pages always have the tank behind them.
function toTank(){if(scene!=='home'){leaveGame();arranging=null;scene='home'}}
const partsOpen=()=>openedUp()&&!menuShut('Map')&&!(tank()&&firstBuild(tank()));
function openCounterShop(k){counterPage=0;if(k){counterTab=0;counterPick=k;counterPage=floor(keys(decor).indexOf(k)/7)}show('decor')}
function openFloorShop(i=furnishTab){
 if(!state.interior)return openFloor();
 if(roomID>=state.interior.rooms.length)roomID=0;furnishTo(i);show('furnish')
}
function partBar(y){
 btn('Tank',X-85,y,40,21,()=>{if(panel==='shop')return;if(!tank())return notify('Buy a tank first');toTank();openShop(selected)},panel==='shop'?'green':'gold');hits.at(-1).label='For the tank';
 doorBtn('Decor','Counter',X-43,y,50,21,()=>openCounterShop(),panel==='decor'?'green':'gold');hits.at(-1).label='For the counter';if(isFresh('Decor'))callMark(X-4,y-7,'New');
 doorBtn('Floor','Shop',X+9,y,38,21,()=>openFloorShop(),panel==='furnish'?'green':'gold');hits.at(-1).label='For the shop floor';
 let n=String(state.coins),w=tw(n);spr('coin',X+77-w,y+11);txt(n,X+86,y+7,'b','right')
}
// One look in a grid: a picture, then its price or whether it is yours.
function lookTile(g,k,x,y,w,h,on,room,fn){
 let own=ownsLook(g,k),rank=lookRank(g,k),shut=!own&&!nightLook(g,k)&&reputation()<rank,mid=x+floor(w/2),v=y+h-12;
 frame(x,y,w,h,on?'y':'w',on?'j':'d',on?'m':'g');rect(x+3,y+3,w-6,h-17,'k');alpha(shut?.5:1,()=>lookArt(g,k,x+4,y+4,w-8,h-19));
 if(own&&lookNow(g,room)===k){spr('tick',mid-9,v+4);txt('Up',mid+6,v,'j')}
 else if(own)txt('Yours',mid,v,'j');else if(nightLook(g,k))txt('Find',mid,v,'c');else if(shut)txt('Rank '+rank,mid,v,'r');else{spr('coin',mid-8,v+4);txt(lookPrice(g,k),mid,v,'b','left')}
 hit(lookNames(g)[k],x,y,w,h,fn)
}
function lookButton(g,k,room,x,y,w,h){
 let own=ownsLook(g,k),night=nightLook(g,k),shut=!own&&!night&&reputation()<lookRank(g,k),up=own&&lookNow(g,room)===k,cost=own?0:lookPrice(g,k);
 btn(up?'In use':own?'Use it':night?'Find 6 Moonlit species':shut?'Rank '+lookRank(g,k)+' needed':'Buy & use',x,y,w,h,()=>{if(!up)takeLook(g,k,room)},up||shut||cost>state.coins?'off':'green','',shut?0:cost);hits.at(-1).label=up?'In use':own?'Use look':night?'Find night sky':'Buy look'
}
// ---- For the counter: decorations, then the looks in pairs of rows.
const counterTabs=[['Decor'],['Walls',1],['Floors',2],['Trim',0,5],['Light',3,6]];
let counterTab=0,counterPage=0,counterPick='ivy',lookPick=[1,0];
function counterSample(v){
 let [g,k]=lookPick,look=counterTab?[g,k]:null;
 frame(X-86,v,172,72,'k','b','f');ctx.save();ctx.beginPath();ctx.rect(X-84,v+2,168,67);ctx.clip();
 wearing(look,counterTab?'':counterPick,()=>{
 if(counterTab===4&&g===3){
 paper(X-84,v+2,168,60);timber(X-86,v+56,172,14,41);glass(X-30,v+20,60,37,true);rect(X-27,v+24,54,29,'t');tankScape(X-27,v+24,54,29);spr('grass',X-15,v+47);spr('flower',X+18,v+45);if(tank()?.pet)petSprite(tank().pet,X,v+44);rim(X-30,v+20,60,37,true);
 for(let x of [X-55,X,X+55])bayLight(x,v+4,v+58,true)
 }else{
 roomWall(X-84,v+2,168,67);roomWindow(v+10,36);seasonal(X-58,v+15,116,28);for(let d of [-1,1])potPlant(X+75*d,v+50,d>0);
 timber(X-88,v+51,176,8,41);rect(X-84,v+59,168,1,'k');roomFloor(pick(2),X-84,v+60,168,10)
 }});
 ctx.restore()
}
function decorView(){
 let y=modalBox(350,''),x=X-85;storeTabs(y);partBar(y);counterSample(y+24);
 counterTabs.forEach(([s,g],i)=>btn(s,x+i*34+(i===4?1:0),y+99,i===4?33:32,20,()=>{counterTab=i;counterPage=0;if(g!=null)lookPick=[g,pick(g)]},i===counterTab?'green':'gold'));
 let at=i=>[x+i%4*43,y+122+floor(i/4)*42];
 if(!counterTab){
 let rank=reputation(),s=design(),page=shelfPage(keys(decor),8,counterPage);
 page.items.forEach((k,i)=>{
 let [u,v]=at(i),[name,cost,icon,level,from]=decor[k],on=k===counterPick,own=s.owned.includes(k),shut=!own&&rank<level;
 frame(u,v,41,40,on?'y':'w',on?'j':'d',on?'m':'g');spr(icon,u+20,v+10,1,false,own||!shut?{}:Object.fromEntries(keys(P).map(c=>[c,'C'])));txt(decorAbout[k][0],u+20,v+19);
 if(own&&fitted(k)&&s.placed.includes(k)){spr('tick',u+11,v+33);txt('Up',u+26,v+29,'j')}else if(own)txt('Stored',u+20,v+29,'j');else if(from!=null||k==='crystal')txt('Find',u+20,v+29,'c');else if(shut)txt('Rank '+level,u+20,v+29,'r');else{spr('coin',u+14,v+33);txt(cost,u+22,v+29,'b','left')}
 hit(name,u,v,41,40,()=>counterPick=k)
 });
 if(page.pages>1){let [u,v]=at(7);moreTile(u,v,41,40,page,()=>{counterPage=page.page+1;counterPick=shelfPage(keys(decor),8,counterPage).items[0]})}
 }else counterTabs[counterTab].slice(1).forEach((g,row)=>lookNames(g).forEach((q,k)=>{let [u,v]=at(row*4+k);lookTile(g,k,u,v,41,40,lookPick[0]===g&&lookPick[1]===k,null,()=>{lookPick=[g,k];chime(560)})}));
 frame(x,y+207,170,37,'w','d','g');
 if(counterTab){let [g,k]=lookPick;txt(lookNames(g)[k],X,y+212,'c');textBlock(nightLook(g,k)&&!ownsLook(g,k)?'A prize from the Moonlit album.':lookAbout[g],X,y+223,160,'b','center',9);lookButton(g,k,null,x,y+246,170,26)}
 else{
 let k=counterPick,[name,cost,,level,from]=decor[k],s=design(),own=s.owned.includes(k),up=s.placed.includes(k),shut=reputation()<level;
 txt(name,X,y+212,'c');textBlock(!own&&typeof from==='number'?'A prize for finding '+from+' Moonlit species.':!own&&from==='snaps'?'A prize for your first photo challenges.':!own&&from?'A gift for: '+noticeTitle(notices.find(q=>q.id===from)):!own&&k==='crystal'?'Forage three times in a day to find it.':decorAbout[k][1],X,y+223,160,'b','center',9);
 btn(own?up?'Put it away':'Put it up':from!=null?'Find out how':k==='crystal'?'Forage to find it':shut?'Rank '+level+' needed':'Buy & put up',x,y+246,170,26,()=>takeDecor(k),own?up?'gold':'green':from!=null?'green':shut||k==='crystal'||cost>state.coins?'off':'green','',!own&&from==null&&k!=='crystal'&&!shut?cost:0);hits.at(-1).label=own?up?'Store':'Place':from!=null||k==='crystal'?'Find':'Buy'
 }
 btn('See the counter',x,y+275,98,26,visitCounter,'dark','shop');btn('Done',X+15,y+275,70,26,dismiss,'gold')
}
function takeDecor(k){
 let [name,cost,,level,from]=decor[k],s=design();
 if(s.owned.includes(k)){s.placed=s.placed.includes(k)?s.placed.filter(a=>a!==k):[...s.placed,k];fx('tap');return save()}
 if(typeof from==='number')return openAlbum('decor',k);
 if(from==='snaps'){let why=snapsShut();return why?notify(why):openSnaps(snapIds[0])}
 if(from)return openNotice(notices.find(q=>q.id===from));
 if(k==='crystal')return notify('Explore - Forage three times');
 if(reputation()<level)return notify('Opens at shop rank '+level);
 if(cost>state.coins)return notify('Save '+(cost-state.coins)+' more coins');
 state.coins-=cost;unlockDecor(k);fx('win');notify(name+' is up!');save()
}
// ---- For the shop floor: furniture, then wallpaper and floors for the room you are in. Four tabs at a time.
const floorTabs=[...furnishTabs,'Paper','Floors'];
let furnishPage=0;
function furnishTo(i){
 furnishTab=i;furnishPage=0;
 if(i<6)furnishPick=keys(shopPieces).find(q=>shopPieces[q][5]===i);else{let g=i-5;lookPick=[g,lookNow(g,roomNow())];if(lookPick[1]>4)furnishPage=1}
}
function furnishView(){
 let y=modalBox(350,''),x=X-86,r=roomNow();if(!r){roomID=0;r=roomNow()}storeTabs(y);partBar(y);
 let half=floor(furnishTab/4)*4;floorTabs.slice(half,half+4).forEach((s,i)=>btn(s,x+i*34,y+24,33,20,()=>furnishTo(half+i),half+i===furnishTab?'green':'gold'));
 btn('More',x+136,y+24,36,20,()=>furnishTo((half+4)%8),'dark');hits.at(-1).label='More kinds';
 let looks=furnishTab>5,g=furnishTab-5,list=looks?lookNames(g).map((q,k)=>k):keys(shopPieces).filter(k=>shopPieces[k][5]===furnishTab),page=shelfPage(list,6,furnishPage);
 if(page.pages>1)moreTile(X+30,y+120,56,70,page,()=>{furnishPage=page.page+1;let k=shelfPage(list,6,furnishPage).items[0];if(looks)lookPick=[g,k];else furnishPick=k});
 page.items.forEach((q,i)=>{
 let u=x+i%3*58,v=y+47+floor(i/3)*73;
 if(looks)return lookTile(g,q,u,v,56,70,lookPick[1]===q,r,()=>{lookPick=[g,q];chime(560)});
 let on=q===furnishPick,[name,cost,rank]=shopPieces[q],shut=reputation()<rank,n=inStore(q);
 frame(u,v,56,70,on?'y':'w',on?'j':'d',on?'m':'g');
 let art=()=>furnishArt({k:q,x:0,y:shopPieces[q][4]?0:-1},u+28,shopPieces[q][4]?v+45:v+26,true);if(shut)alpha(.35,art);else art();
 txt(name,u+28,v+49,'b');if(shut)txt('Rank '+rank,u+28,v+59,'r');else if(n)txt('Stored '+n,u+28,v+59,'j');else{spr('coin',u+19,v+63);txt(cost,u+27,v+59,'c','left')}
 hit(name,u,v,56,70,()=>furnishPick=q)
 });
 frame(x,y+197,172,46,'w','d','g');
 if(looks){
 let k=lookPick[1];txt(lookNames(g)[k],X,y+202,'c');textBlock(nightLook(g,k)&&!ownsLook(g,k)?'A prize from the Moonlit album.':'For the '+interiorRooms[roomID][0].toLowerCase()+'. Yours in every room and at the counter.',X,y+214,160,'b','center',10);
 lookButton(g,k,r,x,y+246,172,26)
 }else{
 let k=furnishPick,[name,cost,rank,,,,desc]=shopPieces[k],n=inStore(k),shut=reputation()<rank,sell=n>0&&interiorData().owned[k]>(starterPieces[k]||0);
 txt(name,X,y+202,'c');textBlock(desc,X,y+214,160,'b','center',10);
 btn(shut?'Rank '+rank+' needed':'Buy',x,y+246,n?56:172,26,()=>buyPiece(k),shut||state.coins<cost?'off':n?'gold':'green','',shut?0:cost);
 if(n){btn('Place',X-28,y+246,56,26,()=>placePiece(k),'green');btn(sell?'Sell':'Came free',X+30,y+246,56,26,()=>sellPiece(k),sell?'gold':'off','',sell?floor(cost/2):0);hits.at(-1).label='Sell'}
 }
 hearts(x+7,y+288,cosyLevel());hit('How cosy it is',x,y+275,56,25,()=>show('cosy'));
 btn('',X-28,y+275,26,26,()=>openAlbum(),'dark','moon');hits.at(-1).label='Moonlit album';
 btn('Size',X,y+275,32,26,openSize,'gold');if(sizeNew())callMark(X+26,y+269,'New');
 btn('See it',X+34,y+275,52,26,()=>{if(scene==='floor')dismiss();else openFloor()},'gold');hits.at(-1).label='See the floor'
}
