// The Shop and My supplies panels.
// The shop's aisles. Add new stock to the aisle it belongs in: an aisle with more than eight items gets pages by itself.
const aisles={
 Basics:['soil','sand','water','pond','dish','twigs','leaves','rock','coir','gravel','bark'],
 Homes:['log','rotlog','tinsheet','nest','tent','pot','arch','hut','cave','acorn','stump','caphouse','applebox','oldwall','burrow','shell','driftwood','castle','bucket','cork','sandledge','cobbles','riverstones','seashelf','barnacles','mussels','rope','claypipe',...bigHomes],
 Plants:['grass','moss','flower','frond','clover','reeds','berry','shroom','cactus','lily','windfall','heather','thrift','kelp','coral','nettle','sage','thyme','parsley','cotton','ivy','hazel','honeysuckle','bluebell','shelffungi','bromeliad','liana','guava','orchid','aloe','saltbush','marigold','pondweed','crowfoot','duckweed','hornwort','milfoil','waterlily','starwort','bistort','wrack','sealettuce','dulse','coralweed'],
 Extras:['lamp','lantern','mistbar','dunesun','bridge','prism','branch','seeds','compostheap','slab','seaglass','airstone','hoop','paddle','chest',...keys(landToys)]
},aisleNames=keys(aisles),aisleOf=k=>max(0,aisleNames.findIndex(a=>aisles[a].includes(k)));
// Supplies that arrive with a later area, as positions in areas.
const arrivals=Object.fromEntries([...['coir','gravel','bark','nettle','sage','thyme','parsley','cotton','ivy','cork','cobbles'].map(k=>[k,1]),...['seeds','windfall','applebox','oldwall','branch','burrow','heather','slab'].map(k=>[k,2]),...['shell','driftwood','castle','thrift','kelp','coral','seaglass','bucket','wrack','sealettuce','mussels','barnacles','seashelf','dulse','coralweed','rope','lobsterPot','chest'].map(k=>[k,4]),...['rotlog','hazel','honeysuckle','bluebell','tinsheet','compostheap','shelffungi'].map(k=>[k,OLDAREA])]);
// The Old Wood opens by itself. The other places open one after another.
// Goods for a far place come with the first trip there. See expedition.js.
const fromAfar={rain:['mistbar','bromeliad','liana','guava','orchid'],desert:['dunesun','sandledge','aloe','saltbush','marigold']},afarOf=k=>keys(fromAfar).find(r=>fromAfar[r].includes(k));
const arrived=k=>afarOf(k)?tripsTo(afarOf(k))>0:arrivals[k]>=LANDS?areaOpen(arrivals[k]):openAreas()>(arrivals[k]||0);
let storePage=0;
// Under water a stone neither warms the tank nor drains it, so some supplies need other words there.
const wetWords={sand:'A soft bed for many fish. Covers six tiles.',gravel:'A clean, stony bed. Covers six tiles.',water:'Each pour freshens a cloudy tank. Use it in Care.',rock:'Adds 1 cover. Algae and grubs gather on it.',slab:'A flat stone for the river bed. Adds a place to rest.',driftwood:'Wood smoothed by the water. Perch love it.',cobbles:'Round stones from a cold lake. Arctic char love them.',kelp:'A tall seaweed that sways with the tide. Adds 2 greenery.',coral:'A bright branch from a warm sea. Only for looks.',duckweed:'Tiny floating leaves that give shade.'};
const aboutItem=(t,k)=>toys[k]?toyAbout(k):keepsakeList[k]?newsAbout(k):t?.water&&wetWords[k]||stock[k][3];
// A water tank only sells what can go in it, and a dry one keeps river things off the shelf.
const forSale=(k,t=tank())=>!giftOnly.includes(k)&&(!lateItem(k)||left(t,k)>0||!!t?.ever||state.tanks.some(t=>t.ever))&&(!openRankOf(k)&&!locked(k)||locksShown()||left(t,k)>0)&&(left(t,k)>0||(t?.water?aquatic.includes(k)&&!wrongWater(t,k)&&!landToys[k]&&(t.salt||!arrivals[k]||fishOpen()||likedHere(k)):landToys[k]?introOpen('toys'):!waterOnly.includes(k)&&(k==='lily'?state.awards.includes('First week'):arrived(k)||k===selected||likedHere(k))));
// Whatever one of your critters likes best is always on the shelf.
const likedHere=k=>[...carried(),...state.tanks.flatMap(residents)].some(p=>p?.breed&&kindLikes[idOf(p)]===k);
const aisleItems=i=>aisles[aisleNames[i]||'Basics'].filter(k=>forSale(k)).map((k,i)=>[lockOrder(k),i,k]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(a=>a[2]),ownedItems=(t=tank())=>aisleNames.flatMap(a=>aisles[a]).filter(k=>left(t,k)>0);
// The Decor aisle begins with doors to other pages: what can be earned, and the views behind a tank.
// Extras begins with the Critter Cam, which is for the whole shop. It is there from the start of a settled shop, and says what opens it.
const aisleDoors=(i,t=tank())=>!t||firstBuild(t)||practice?[]:aisleNames[i]==='Extras'?settledIn()?['*cam','*away']:[]:aisleNames[i]!=='Decor'?[]:[...(prizesOpen()?['*prizes']:[]),...(t.water||partsOpen()?['*views']:[]),'*gravel'];
function aisleDoor(k,x,y){
 if(k==='*prizes'){let n=prizesWon();frame(x,y,41,43,'#dff0f2','s','w');spr('ribbon',x+20,y+12);txt('Rewards',x+20,y+22);txt(n+'/'+prizePieces.length,x+20,y+32,'j');hit('Rewards',x,y,41,43,()=>{prizePage=0;show('rewards')});return}
 if(k==='*cam'){let open=camOpen()||camReady();frame(x,y,41,43,'#dff0f2','s','w');spr('critterCam',x+20,y+12);if(!open)spr('lock',x+34,y+8);txt('Cam',x+20,y+21);if(state.cam)txt('Yours',x+20,y+31,'j');else if(open){spr('coin',x+12,y+35);txt(CAM,x+20,y+31,'b','left')}else txt('Locked',x+20,y+31,'r');hit('The Critter Cam',x,y,41,43,openCamShop);return}
 if(k==='*away'){let open=awayOpen();frame(x,y,41,43,'#dff0f2','s','w');spr('kaGarlic',x+20,y+12);if(!open)spr('lock',x+34,y+8);txt('Keep',x+20,y+21);txt(open?'away':'Locked',x+20,y+31,open?'j':'r');hit('Keep somebody away',x,y,41,43,()=>open?openAway():notify(AWAYLOCK));return}
 if(k==='*gravel'){frame(x,y,41,43,'#dff0f2','s','w');gravelStrip('ocean',x+4,y+4,11,16);gravelStrip('rose',x+15,y+4,11,16);gravelStrip('jade',x+26,y+4,11,16);txt('Gravel',x+20,y+21);txt('Colours',x+20,y+31,'j');hit('Gravel colours',x,y,41,43,openGravel);return}
 let wet=!!tank().water;frame(x,y,41,43,'#dff0f2','s','w');if(wet)scenePicture('deep',x+4,y+4,33,16);else{ctx.save();ctx.beginPath();ctx.rect(x+4,y+4,33,16);ctx.clip();lookArt(4,pick(4),x+4,y+4,33,16);ctx.restore()}
 txt(wet?'Scenes':'Views',x+20,y+21);txt('See',x+20,y+31,'j');hit(wet?'Backdrops':'Views',x,y,41,43,()=>{if(wet)return openScenes();tab=VIEWTAB;lookPick=[4,pick(4)]})
}
const VIEWTAB=5;
// One page of a long list. The last space becomes a More tile when it does not all fit.
function shelfPage(list,size,page){
 if(list.length<=size)return {items:list,page:0,pages:1};
 let n=size-1,pages=Math.ceil(list.length/n);page%=pages;return {items:list.slice(page*n,page*n+n),page,pages}
}
function moreTile(x,y,w,h,q,fn,mark){
 frame(x,y,w,h,'c','b','e');let c=x+floor(w/2),v=y+floor(h/2)-9;txt('More',c,v-4,'w');for(let j=0;j<5;j++)rect(c-2+j,v+8-0+j-0,2,2,'g'),rect(c-2+j,v+16-j,2,2,'g');txt((q.page+1)+'/'+q.pages,c,v+20,'h');
 hit('More items',x,y,w,h,fn);if(mark)callMark(x+w-6,y-3)
}
function pickItem(k,own=panel==='crate'){selected=k;tab=aisleOf(k);storePage=max(0,floor((own?ownedItems():[...aisleDoors(tab),...aisleItems(tab)]).indexOf(k)/7))}
// Nothing can be built before there is water for it.
// While the first home is built, a finished home leads to Move in, because there is nothing left to buy.
const homeReady=t=>firstBuild(t)&&!state.noBarrel&&eggFits(t,moving(t).kind);
function openShop(k){if(homeReady(tank()))return openCritter(moving(tank()),1);pickItem(k,false);show(state.noBarrel?'barrel':'shop')}
function openSupplies(k){let t=tank(),own=ownedItems(t);pickItem(k&&left(t,k)?k:own.includes(selected)?selected:own[0]||'soil',true);show('crate')}
function store(){
 let t=tank(),shop=panel==='shop',full=openedUp()&&!menuShut('Map'),parts=shop&&t&&partsOpen(),y=modalBox(parts?350:full?335:305,'');
 if(!t)return;
 if(tab>(firstBuild(t)?3:4)&&!(parts&&tab===VIEWTAB))tab=0;let views=parts&&tab===VIEWTAB;if(views&&t.water){views=false;tab=4}storeTabs(y);if(parts){partBar(y);y+=15}
 if(parts){ctx.save();ctx.beginPath();ctx.rect(X-88,y+8,40,33);ctx.clip();keeperArt(X-69,y+47);ctx.restore()}
 else{shop?keeperArt(X-69,y+40):spr('crate',X-69,y+17,2);spr('coin',X+48,y+7);txt(state.coins,X+57,y+4,'b','left');txt(shop?keeperName():'My supplies',X-48,y+4,'c','left')}
 let guest=moving(t),wants=guest?wanted(t,guest):[],first=shop&&firstBuild(t),shut=k=>first&&!wants.includes(k);
 textBlock(first?wants.length?'Buy the marked items for your '+lowName(guest.kind)+'. The rest can wait.':'You have all you need for now. Place it in the tank.':shop?(wants.length?'The marks show what your '+lowName(guest.kind)+' needs next.':t.ever?'Pack items to sell for half price.':'Full refunds until a critter moves in.'):'Things you own for '+bayName().toLowerCase()+', ready to place in its tank.',X-48,y+16,130,'b','left');
 let list=shop?[...aisleDoors(tab,t),...aisleItems(tab)]:ownedItems(t),page=shelfPage(list,8,storePage),there=i=>aisles[aisleNames[i]].filter(k=>wants.includes(k));
 if(shop)aisleNames.slice(0,firstBuild(t)?4:5).forEach((s,i,all)=>{let few=all.length<5,x=X-85+(few?[0,43,86,129][i]:i*34),w=few?41:i>3?34:33;btn(s,x,y+42,w,22,()=>pickItem(there(i)[0]||aisleItems(i)[0],false),tab===i||views&&i===4?'green':'gold');if(tab!==i&&there(i).length)callMark(x+w-5,y+37)});
 else{frame(X-85,y+42,170,20,'#dff1fb','s','w',1);spr('drop',X-75,y+52);txt('Free rainwater  '+state.barrel+'/'+capacity(),X+2,y+48,'b')}
 if(full){btn(shop?'Wildlife':'Traps',X-85,y+266,84,27,()=>show(shop?'outfit':'wild'),'dark','basketTrap');hits.at(-1).label=shop?'Wildlife supplies':'Traps and map';doorBtn('Helpers','Helpers',X+1,y+266,84,27,()=>show('helpers'),'dark','crew')}
 if(views)lookNames(4).forEach((q,k)=>lookTile(4,k,X-85+k%2*86,y+67+floor(k/2)*45,84,43,lookPick[1]===k,null,()=>{lookPick=[4,k];chime(560)}));
 if(page.pages>1&&!views)moreTile(X+44,y+112,41,43,page,()=>{let next=shelfPage(list,8,page.page+1);pickItem(next.items.find(k=>wants.includes(k))||next.items.find(k=>stock[k]))},shop&&list.some(k=>wants.includes(k)&&!page.items.includes(k)));
 if(shop&&!t.water&&tab===3&&!introOpen('toys')&&page.items.length<(page.pages>1?7:8)&&!first){let i=page.items.length,x=X-85+i%4*43,v=y+67+floor(i/4)*45;frame(x,v,41,43,'p','d','g');menuLock('ball',x+20,v+14);txt('Toys',x+20,v+27,'c');hit('Toys',x,v,41,43,()=>notify(TOYLOCK))}
 if(!list.length)textBlock('Nothing here yet. Anything you buy or pack up waits here until you place it.',X,y+90,150,'c');
 if(!views)page.items.forEach((k,i)=>{
 let x=X-85+i%4*43,v=y+67+floor(i/4)*45;if(!stock[k])return aisleDoor(k,x,v);
 let active=selected===k,count=left(t,k),[name,price]=stock[k];
 frame(x,v,41,43,active?'y':shut(k)?'p':'w',active?'j':'d',active?'m':'g');
 let closed=shop&&locked(k)&&!count;if(shut(k))menuLock(k,x+20,v+12);else spr(k,x+20,v+12);if(closed)spr('lock',x+34,v+8);txt({dish:'Dish',water:'Jug',pondweed:'Weed',crowfoot:'Blooms',duckweed:'Floats',hornwort:'Plume',wrack:'Wrack',sealettuce:'Lettuce',mussels:'Mussels',barnacles:'Barnacle',seashelf:'Shelf',coralweed:'Pinkweed',rope:'Rope',lobsterPot:'Pot',chest:'Chest',waterlily:'Lily',bigLog:'Log',bigRoots:'Roots',oldJar:'Jar',airstone:'Bubbles',claypipe:'Pipe',paddle:'Wheel',leafpile:'Leaves',pinwheel:'Spinner',runwheel:'Wheel',honeysuckle:'Climber',bluebell:'Bluebell',marigold:'Marigold',sandledge:'Ledge',tinsheet:'Tin',...pieceNames}[k]||name.split(' ')[0],x+20,v+21);
 if(closed)txt(lockWord(k),x+20,v+31,'r');else if(shop){spr('coin',x+14,v+35);txt(price,x+22,v+31,'b','left')}else txt('×'+count,x+20,v+31,count?'j':'c');
 if(wants.includes(k))ringMark(x,v,41,43);
 hit(name,x,v,41,43,()=>{if(active&&!shop&&count){tool=k;dismiss()}else selected=k},!shop&&count?'item-'+k:'')
 });
 let [name,cost,n]=stock[selected];frame(X-85,y+159,170,51,'w','d','g');
 if(views){txt(lookNames(4)[lookPick[1]],X,y+164,'c');textBlock(lookAbout[4],X,y+176,157)}else {txt(name+(n>1?'   ×'+n:''),X,y+164,'c');textBlock(yardHas(selected)&&pondIds.includes(selected)?'You have '+yardHas(selected)+(yardHas(selected)>1?' cuttings, ':' cutting, ')+(shop?'free to place from My supplies.':'free to plant but not to sell.'):yardHas(selected)&&fromGarden(selected)?shop?'You have '+yardHas(selected)+' from the garden, free to place from My supplies.':yardHas(selected)+' from your garden, to use but not to sell.':shop&&decorPrizes[selected]&&locked(selected)?lockAbout(selected):aboutItem(t,selected),X,y+176,157);}
 if(views)lookButton(4,lookPick[1],null,X-85,y+214,170,24);
 else if(first&&!wants.length)btn(nextSupply(t)?'Back to the tank':'See what is next',X-85,y+214,170,24,()=>{let k=nextSupply(t);dismiss();if(k&&left(t,k))tool=k},'green','tankIcon');
 else if(shut(selected))btn('Not needed yet',X-85,y+214,170,24,()=>{pickItem(wants[0],false);notify('Pick a marked item for now')},'off','lock');
 else if(shop&&locked(selected)&&!left(t,selected))lockButton(selected,X-85,y+214,170,24);
 else if(shop||!left(t,selected))btn(shop?'Buy & place':'View in shop',X-85,y+214,170,24,()=>{if(!shop)return openShop(selected);if(buy(t,selected)){tool=selected;dismiss();chime(830);save()}},shop&&cost>state.coins?'off':'green','',cost);
 else if(!t.bag[selected]&&yardHas(selected))btn('Place',X-85,y+214,170,24,()=>{tool=selected;dismiss()});
 else{
 btn('Place',X-85,y+214,83,24,()=>{tool=selected;dismiss()});
 let qty=min(t.bag[selected],n),value=floor(cost*qty/n/(t.ever?2:1));
 btn('Sell '+qty,X+1,y+214,84,24,()=>{if(!value)return notify('Pack more supplies to sell');remember(t);state.coins+=value;t.bag[selected]-=qty;t.paid=max(0,t.paid-value);chime(920)},value?'gold':'off','',value)
 }
 if(!t.ever){
 btn('Undo',X-85,y+241,47,20,()=>undo(t),t.history.length?'gold':'off');
 btn('Refund build',X-36,y+241,100,20,()=>ask('Return this whole build for '+t.paid+' coins? '+(t.egg?'The egg goes back into your basket.':'You keep the empty tank.'),()=>{if(t.ever){dismiss();return}if(t.egg)returnEgg(t);squareBasket(t.cells,[]);state.coins+=t.paid;state.tanks[state.current]={...newTank(now(),t.cells.length),...(t.sun&&{sun:true}),...(t.scene&&{scene:t.scene}),...(t.salt!=null&&{salt:t.salt}),...(t.help&&{help:t.help}),...(t.heat&&{heat:t.heat}),...(t.cool&&{cool:t.cool}),...(t.moonlamp&&{moonlamp:t.moonlamp}),...(t.water!=null&&{water:t.water}),...(t.filter&&{filter:true})};tool='';dismiss()}),'gold');
 }else btn('Pack up',X-85,y+241,146,20,()=>{tool='pack';dismiss()},'gold','crate')
 btn('×',X+65,y+241,20,20,dismiss,'dark')
}
