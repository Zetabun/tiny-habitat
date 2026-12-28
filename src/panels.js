// Which panel draws which screen.
function overlay(){
 if(!panel)return;
 if(baitViews[panel])return baitViews[panel]();
 if(wildViews[panel])return wildViews[panel]();
 if(panel==='fit'||panel==='likes')fitView(tank(),panel==='likes');
 else if(panel==='advice')adviceView(tank());
 else if(panel==='stages')stagesView(tank());
 else if(panel==='timeline')timelineView(tank());
 else if(panel==='memories')memoryGuide();else if(panel==='clock')routineView(tank());else if(panel==='impact')impactView(tank());else if(panel==='front')frontView();else if(panel==='style')styleView();else if(panel==='ranks')rankView();else if(panel==='regulars')customerBook();else if(panel==='regular')regularView();else if(panel==='yarn')yarnView();else if(panel==='visitor')visitorView();else if(panel==='scrap')scrapbookView();
 else if(panel==='object')itemPanel(tank());else if(panel==='supplyWater')supplyWater(tank());else if(panel==='ground')groundPanel(tank());else if(panel==='finds')findsView();else if(panel==='find')findView();else if(panel==='colours')coloursView();else if(panel==='log')logView(tank()?.pet);else if(panel==='away')awayView();else if(panel==='goals')goalsView();else if(panel==='diary'){if(tank()?.pet)diary(tank().pet);else dismiss()}else if(panel==='decor')decorView();else if(panel==='barrel')barrelView();else if(panel==='explore')explore();else if(panel==='bay')bayView();else if(panel==='bin')binView();else if(panel==='journal')journal();else if(panel==='celebrate')celebration();
 else if(panel==='shop'||panel==='crate')store();
 else if(panel==='book')fieldBook();else if(panel==='detail')detailView();
 else if(panel==='saving')savingView();else if(panel==='backup')backupView();else if(panel==='offline')offlineView();else if(panel==='update')updateView();else if(panel==='moved')movedView();else if(panel==='recall')recallView(tank());else if(panel==='back')backView(tank()?.pet);else if(panel==='next')nextView();else if(panel==='settings')settings();else if(panel==='stats')statsView();
 else if(panel==='pet')petView();else if(panel==='care')careView();else if(panel==='feed')feedView();
 else if(panel==='confirm'){let y=modalBox(145,'Are you sure?');textBlock(confirmation.s,X,y+9,146);btn('Cancel',X-81,y+71,78,26,()=>show(returnTo),'gold');btn('Confirm',X+3,y+71,78,26,confirmation.action,'red')}
}
const wildViews={moonlamp:lampView,sound:soundView,sorts:sortsView,better:betterView,seasonwhy:seasonWhyView,look:lookView,newtank:newTankView,young:youngView,family:familyView,duo:duoView,season:seasonView,seasonfound:seasonFoundView,climate:climateView,sunshelf:sunView,naming:namingView,weather:weatherView,night:nightView,tales:talesView,trail:trailView,cards:folderView,card:cardView,cardhint:hintView,needframe:needFrameView,holder:holderView,keeper:keeperView,enlarge:enlargeView,bigrack:bigRackView,basics:basicsView,changes:changesView,menunews:menuNewsView,tides:tidesView,moonlit:moonView,moonalbum:albumView,moongift:moonGiftView,sky:skyView,menu:menuView,furnish:furnishView,roomstyle:roomStyleView,newfloor:newFloorView,cosy:cosyView,wild:mapView,forest:forestView,outfit:outfitView,odds:oddsView,basket:basketView,carrier:carrierView,critter:critterView,catch:catchView,pair:pairView,paired:pairedView,breeding:breedingView,incubator:incubatorView,newegg:newEggView,helpers:helpersView,farewell:farewellView,friends:friendsView,reserve:reserveView,notice:noticeView,letgo:letGoView,released:releasedView,restored:restoredView,trends:trendsView,history:historyView,status:statusView,redcard:redView};
