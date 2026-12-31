// The crows: they come once part of the Back Garden is clear, learn to trust whoever feeds them, and leave small finds.
// Saved in state.crows. A feed is one a day. Missing days never loses any trust.
// Finds are small on purpose: coins are a few a day at most, tank gifts are for using and never for selling.
const CROWPLOTS=6,crowSteps=[0,3,7,14,28],crowNames=['Wary','Curious','Familiar','Friends','Family'],GIFTSHARE=2,
// Tank gifts, with the friendship they need. They sit in the garden basket, so back-garden.js keeps them from being sold.
crowGifts={marble:0,crowBell:1,blueBottle:1,toyBoat:2,pocketMirror:3,crowNest:9},
// Treasures: icon, name, friendship needed, a line about each.
trinkets=[
 ['trButton','Shirt button',0,'Four holes and one loose thread.'],['trCap','Bottle top',0,'A bit bent. Still very shiny.'],['trClip','Paper clip',0,'Straightened at one end by a busy beak.'],['trPebble','Smooth pebble',0,'Grey with a white ring. Chosen with care.'],
 ['trBead','Glass bead',1,'Somebody has lost a necklace.'],['trKey','Tiny key',1,'It might fit a diary, or a very small door.'],['trNut','Brass nut',1,'Six sides, and polished by the weather.'],['trFeather','Black feather',2,'Blue and purple in the sun.'],
 ['trEarring','Odd earring',2,'One of a pair. The crow has no more to say.'],['trSpoon','Doll spoon',2,'Just right for a very small pudding.'],['trCoin','Old penny',3,'Worn almost smooth. Older than the shop.'],['trRing','Silver ring',4,'Nobody ever came to ask for it.']
],
// One true thing for each step of friendship.
crowFacts=['Crows are often wary of new things. Give them time.','In Seattle, wild crows learned to tell one human face from another.','They were still scolding that face years later. Young crows learned it too.','People in many places say crows they feed leave things behind. Scientists have not studied it much yet.','In some places, older brothers and sisters help crow parents feed the chicks.'];
Object.assign(furnishings,{
 marble:['Marble',0,{light:1},'A crow brought it. Adds 1 light.'],crowBell:['Bell',0,{},'A crow brought it. It gleams, and once in a while it rings.'],
 blueBottle:['Bottle',0,{cover:1,light:1},'A crow brought it, somehow. 1 cover and 1 light.'],toyBoat:['Boat',0,{cover:1},'A crow brought it. Adds 1 cover.'],
 pocketMirror:['Mirror',0,{light:2},'A crow brought it. Adds 2 light.'],crowNest:['Twig nest',0,{cover:3},'Woven by your crows, with treasure in it. 3 cover.']
});
for(let k in crowGifts){let [name,,,desc]=furnishings[k];stock[k]=[name,0,1,desc]}
materials.push(...keys(crowGifts));aquatic.push('marble','crowBell','blueBottle','toyBoat','pocketMirror');gathered.push(...keys(crowGifts));giftOnly.push(...keys(crowGifts));aisles.Extras.push(...keys(crowGifts));
art('crowStand','......kkkk..... .....kkkkkk.... ...kkkwkkkkk... .BBBkkkkskkk... ..kBkkkkkkkkk.. .....kkkkskkkk. .....kkkkkskkkk ......kkkkkskkk .......kkkkkskk ........kkkkkkk ........C.C.kkk .......BC.BC.kk');
art('crowPeck','............... ........kkkk... ......kkkkskkk. ....kkkkkkkskkk ..kkkkkkskkkskk .kkkskkkkkkkkkk .kwkkkkkkkk.kkk .kkkkkk.C.C..kk .Bkk...BC.BC... BB............. B..............');
art('crowFly','kk...........kk kskk.......kksk .kkskk...kkskk. ..kkkskkkskkk.. ....kkkkkkk.... ......kwk...... .....kkkkk..... ......kBk...... .......B.......');
art('marble','..kkkkk.. .kxwxqqk. kxwqqtqqk kxqttuqsk kqqtuqqsk kqqqqqssk .kqqsssk. ..kkkkk..');
art('crowBell','....kk.... ...kggk... ..kkkkkk.. .khhgggfk. .khhgggfk. .khggggfk. khhgggfffk kkkkkkkkkk ...kffk... ....kk....');
art('blueBottle','...kkkk... ...kdek... ...kxqk... ..kkxqkk.. .kxwqqqsk. kxwqqqqssk kxwqqgqssk kxqqggqssk kxqqqqqssk kqqqqqsssk .kkkkkkkk.');
art('toyBoat','......k...... .....kwk..... ....kwwrk.... ...kwwwrrk... ..kwwwwrrrk.. .kkkkkkkkkkk. kkkkkkkkkkkkk kroorroorrrrk .kwwwwwwwwwk. .krrrrrrrrk.. ..kkkkkkkk...');
art('pocketMirror','...kkkkk... .kkfgggfkk. .kgxxwwxgk. kgxwwxxxqgk kgwwxxxqqgk kgwxxxqqqgk .kgxxqqqgk. .kkfgggfkk. ...kkkkk... ....kfk.... ....kfk.... ....kkk....');
art('crowNest','....kkkkkkk.... ..kkwkkgkkxkk.. .kgwwkghgkxqkk. kkkkkkkkkkkkkkk kdedcdedcdedcek .kcdecdedcdedk. kdedcdedcdecdek .kcdedcdecdedk. ..kkdcdedcdkk.. ....kkkkkkk....');
art('trButton','..kkkk.. .kiiipk. kikikipk kiiiippk kikikipk .kippok. ..kkkk..');
art('trCap','..k.kk.k.. .kDkDDkCk. kDDDDDDCCk .kDrrrrCk. kDDrhrrCBk kDDrrrrCBk .kDrrrrBk. kDCCCCBBBk .kCkBBkBk. ..k.kk.k..');
art('trClip','...kkkkk. ..kDDDDDk .kDkkkkDk kDkkDDkDk kDkDkDkDk kDkDkDkDk kDkDkDkDk kDkkkDkDk kDDDDDkDk .kkkkkkDk ......kk.');
art('trPebble','..kkkkk.. .kDDCCCk. kDwwwwwBk kCCCCBBBk kCCBBBBAk .kBBAAAk. ..kkkkk..');
art('trBead','..kkkk.. .kiIIJk. kiwkkIJk kIIkkJJk kIIIJJJk .kIJJJk. ..kkkk..');
art('trKey','.kkkk..... kghfkkkkkk kgkkggffgk kgffkkkfkf .kkkk..k.k');
art('trNut','..kkkk.. .khggfk. khgkkgfk kggkkffk kgfkkfek .kffeek. ..kkkk..');
art('trFeather','.......kk ......kAk ....kksAk ...kAsAk. ..kAsAAk. .kAszAk.. .kszAk... .kCkk.... kCk...... kk.......');
art('trEarring','...kkk... ..kgkgk.. ..kk.kg.. .....kgk. ...kkgk.. ...kfk... ..kxwqk.. .kxwqqsk. .kxqqqsk. ..kqqsk.. ...kkk...');
art('trSpoon','.kkk...... kwwDk..... kwDDCk.... kDDCCk.... .kkCkCk... ...kkCkCk. .....kCDk. ......kk..');
art('trCoin','..kkkk.. .keedck. keghedck kegeddck keeeddck .kddcck. ..kkkk..');
art('trRing','....kkkk.... ...kxwqqk... ...kqqqsk... ....kssk.... ..kkDDDDkk.. .kwDkkkkCCk. kwDk....kCCk kDDk....kCBk kDCk....kBBk .kDCkkkkBBk. ..kkCCCBkk.. ....kkkk....');
function crowBook(){return state.crows??={fed:0,day:'',due:0,wait:null,took:{},got:{},coins:0,name:'',met:floor(now())}}
const crowLevel=(q=state.crows)=>q?crowSteps.reduce((a,n,i)=>q.fed>=n?i:a,0):0,flock=()=>[1,1,2,3,5][crowLevel()],crowName=()=>state.crows?.name||'the crow';
const plotsClear=()=>state.yard?.plots.filter((p,i)=>p.n>2&&!wildPlots.includes(i)).length||0,crowsCome=()=>!!state.crows||plotsClear()>=CROWPLOTS&&(state.yard.pace?partOpen('crows'):!byMorning());
const crowFed=()=>state.crows?.day===yardDay(),crowsRoost=()=>clockPhase()==='Night',treasureCount=()=>trinkets.filter(([id])=>state.crows?.got[id]).length;
// A gift is ready once its time has passed. It is chosen when the food goes out, so opening and closing the game changes nothing.
const crowGift=(n=now())=>{let q=state.crows;return q?.wait&&n>=q.due?q.wait:null};
function pickGift(q,rnd=Math.random){
 let lv=crowLevel(q);if(rnd()>=[.5,.65,.75,.85,.95][lv])return null;
 let fresh=trinkets.filter(([id,,need])=>need<=lv&&!q.got[id]),gifts=keys(crowGifts).filter(k=>crowGifts[k]<=lv&&(q.took[k]||0)<GIFTSHARE),roll=rnd();
 // The first find is always a treasure, so that a new player sees what the crows are about.
 if(fresh.length&&(!keys(q.got).length||roll<.42))return {t:'treasure',id:fresh[floor(rnd()*fresh.length)][0]};
 if(gifts.length&&lv&&roll<.55)return {t:'tank',id:gifts[floor(rnd()*gifts.length)]};
 if(roll<.68)return {t:'twig',id:'twigs'};
 return {t:'coins',n:lv>2&&rnd()<.15?25:6+2*lv+floor(rnd()*6)}
}
function feedCrows(n=now(),rnd=Math.random){
 let q=crowBook();if(crowFed()||crowGift(n))return false;
 let was=crowLevel(q);q.day=yardDay(n);q.fed++;
 if(!q.wait){let g=pickGift(q,rnd);if(g){q.wait=g;q.due=floor(n+(q.fed<2?.5:2+rnd()*10)*HR)}}
 crowAte=T;fx('crow');if(crowLevel(q)>was)notify('You and the crows: '+crowNames[crowLevel(q)].toLowerCase());save();return true
}
function takeGift(){
 let q=state.crows,g=crowGift();if(!g)return null;q.wait=null;q.due=0;
 if(g.t==='treasure'){q.got[g.id]=floor(now());gain('treasure');if(treasureCount()===trinkets.length&&!q.took.crowNest){q.took.crowNest=1;returnGathered('crowNest');g={...g,nest:true}}}
 else if(g.t==='tank'){q.took[g.id]=(q.took[g.id]||0)+1;returnGathered(g.id)}
 else if(g.t==='twig'){if(yardHas('twigs')<basketMost())returnGathered('twigs')}
 else{q.coins+=g.n;state.coins+=g.n}
 fanfare(g.nest?'grand':'treasure');save();return g
}
function validCrows(s){
 const q=s.crows,nat=(x,most=1e6)=>Number.isSafeInteger(x)&&x>=0&&x<=most,time=x=>nat(x,1e14),has=id=>trinkets.some(a=>a[0]===id),all=(o,f)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.entries(o).every(f);
 return q==null||typeof q==='object'&&nat(q.fed)&&typeof q.day==='string'&&time(q.due)&&time(q.met)&&nat(q.coins)&&typeof q.name==='string'&&q.name.length<=12&&all(q.took,([k,n])=>Object.hasOwn(crowGifts,k)&&nat(n,GIFTSHARE))&&all(q.got,([k,n])=>has(k)&&time(n))&&
 (q.wait===null||q.wait&&(q.wait.t==='treasure'?has(q.wait.id):q.wait.t==='tank'?Object.hasOwn(crowGifts,q.wait.id):q.wait.t==='twig'?q.wait.id==='twigs':q.wait.t==='coins'&&nat(q.wait.n,25)))
}
// ---- In the garden. They keep to the last cleared plot. New crows stand well back from the stone, friends come right up to it.
let crowAte=-99,crowShown=null;
const crowPlot=()=>{for(let i=11;i>=0;i--)if(!wildPlots.includes(i)&&state.yard.plots[i].n>2)return i;return -1};
function crowArt(x,y,flip,pose='crowStand',shade=true){if(shade&&pose!=='crowFly')oval(x,y+7,6,2,'#24152f66');spr(pose,x,y,1,flip)}
function crowScene(){
 let i=crowPlot();if(i<0||!crowsCome())return;
 let a=yardArea(),[x,y]=plotPoint(i),q=state.crows,lv=crowLevel(),gift=crowGift(),eating=T>=crowAte&&T-crowAte<9,sx=x+7,sy=y+floor(a.ph/2)-15;
 // A flat stone to feed them on.
 oval(sx,sy+5,16,5,'#24152f55');oval(sx,sy+2,15,6,'k');oval(sx,sy+1,14,5,'B');oval(sx,sy,13,4,'C');oval(sx-2,sy-1,9,2,'D');
 if(q&&crowFed()&&(eating||crowsRoost()))for(let j=0;j<(eating?max(1,7-floor((T-crowAte)*.8)):6);j++){let u=sx-9+j*3,v=sy-1+j%2*2;rect(u,v,3,1,'f');dot(u,v,'e')}
 if(!crowsRoost()){
 // They wander round the plot, hop now and then, and gather at the stone while there is food.
 for(let j=0;j<flock();j++){
 let far=lv<1?-22:lv<2?-15:-8,r=j*2.4+i,t=T*.35+j*1.7,u=eating?sx+(j%2?1:-1)*(13+j*4):x+far+round(sin(t)*5)+[0,20,-9,24,6][j],v=eating?sy-5-(j>>1)*7:y-3+round(cos(t*.7+r)*4)+[0,-12,-15,4,-19][j],hop=abs(sin(T*2.2+j*2))>.97?-2:0,peck=eating?sin(T*7+j*2)>0:sin(T*.9+r*3)>.86,flip=eating?u<sx:cos(t)<0;
 if(eating&&T-crowAte<.7){let f=(T-crowAte)/.7;crowArt(u+(1-f)*(j%2?70:-70),v-(1-f)*60,false,floor(T*10)%2?'crowFly':'crowStand');continue}
 u=clamp(u,8,W-8);crowArt(u,v+hop,flip,peck?'crowPeck':'crowStand',!eating)
 }}
 if(gift){let f=round(abs(sin(T*3))*2),id=gift.t==='coins'?'coin':gift.t==='twig'?'twigs':gift.id;spr(id,sx,sy-5);for(let j=0;j<3;j++){let q=(T*1.3+j/3)%1,u=sx+[-11,10,1][j],v=sy-7-round(q*9);if(q<.7){rect(u-1,v,3,1,'h');rect(u,v-1,1,3,'h')}}let z=sy-17-f;rect(sx-2,z,5,1,'g');rect(sx,z-2,1,5,'g');dot(sx,z,'w')}
 else if(!panel&&!crowFed()&&!q)callMark(x+far0(lv),y-33);
 hit(gift?'See what the crows left':'Meet the crows',x-a.pw/2,y-a.ph/2,a.pw,floor(a.ph),()=>{crowBook();if(gift)openGift();else show('crows')})
}
const far0=lv=>lv<1?-22:-15;
function openGift(){let g=takeGift();if(!g)return;crowShown=g;show('crowgift')}
// ---- Pages.
function crowsView(){
 let q=crowBook(),lv=crowLevel(),y=modalBox(324,'The crows'),fed=crowFed(),gift=crowGift(),next=crowSteps[lv+1];
 frame(X-85,y,170,58,crowsRoost()?'#39457a':'#a8dce8','j','w');rect(X-83,y+38,166,18,'l');for(let i=0;i<30;i++)rect(X-82+i*5.6,y+36+i%3,1,3,'j');oval(X+36,y+45,18,6,'k');oval(X+36,y+44,17,5,'C');oval(X+34,y+43,11,2,'D');
 for(let i=0;i<flock();i++)spr(i%2&&sin(T*3+i)>.4?'crowPeck':'crowStand',X-46+i*20-(lv<1?18:0),y+34-(i%2)*7,i?1:2,i%2===1);
 txt((q.name?q.name+' and you: ':'You and the crows: ')+crowNames[lv],X,y+64,'j');
 for(let i=0;i<5;i++)spr('heart',X-32+i*16,y+80,1,false,i<=lv?{}:{r:'D',o:'D',i:'w',p:'D'});
 txt(next?'Fed '+q.fed+' of '+next+' days':'Fed on '+q.fed+' days',X,y+91,'c');
 frame(X-85,y+104,170,55,'w','d','h');textBlock(crowFacts[lv],X,y+111,158,'b');
 textBlock(gift?'Something is waiting on the stone!':q.wait?'They have flown off to look for something. Check the stone later.':fed?'Fed for today. They will be back tomorrow.':'Put out a few mealworms once a day. Sometimes they leave a find for you.',X,y+164,166,'c');
 if(gift)btn('See what they left',X-85,y+190,170,29,openGift,'green');else btn(fed?'Fed today':'Put out mealworms',X-85,y+190,170,29,()=>{if(feedCrows())dismiss();else notify('Once a day is plenty for them')},fed?'off':'green');
 btn('Treasures '+treasureCount()+'/12',X-85,y+223,lv>1?84:170,27,()=>show('treasures'),'gold');if(lv>1)btn(q.name?'Rename':'Name one',X+1,y+223,84,27,()=>askName({title:'Name your crow',text:q.name,max:10,wide:52,kind:'crowStand',allow:/[A-Za-z' -]/,first:/[A-Za-z]/,ideas:['Jet','Inky','Pepper','Midnight','Corvin','Sooty','Raffles','Magnus'],done:s=>{q.name=s;save()}}),'gold');
 btn('Done',X-85,y+254,170,27,dismiss)
}
function giftView(){
 let g=crowShown;if(!g)return dismiss();let y=modalBox(226,'From the crows'),tr=g.t==='treasure'&&trinkets.find(a=>a[0]===g.id),name=tr?tr[1]:g.t==='coins'?g.n+' coins':stock[g.id][0],about=tr?tr[3]+(g.nest?' That is all 12! They have woven you a nest for your tanks.':''):g.t==='coins'?g.n>=25?'A real gold piece! Who knows where it has been.':'Somebody dropped these. The crows did not.':g.t==='twig'?'A good stick. Crows are fussy about sticks. It is in your garden basket.':stock[g.id][3]+' It is in your garden basket, to use but not to sell.';
 frame(X-85,y,170,60,'C','B','D');for(let i=0;i<9;i++)rect(X-76+i*18,y+9+i*13%40,7,1,'B');for(let i=0;i<8;i++){let a=T*.6+i*.785;rect(X+cos(a)*24,y+30+sin(a)*18,2,2,'h')}spr(tr?tr[0]:g.t==='coins'?'coin':g.id,X,y+30,3);
 txt(name,X,y+68,'j');textBlock(about,X,y+83,164,'b');btn(tr?'Treasures':g.t==='coins'?'The crows':'Garden basket',X-85,y+158,84,27,()=>show(tr?'treasures':g.t==='coins'?'crows':'gathered'),'gold');btn('Thank you!',X+1,y+158,84,27,dismiss)
}
let trinket=0;
function treasuresView(){
 let y=modalBox(275,'Crow treasures'),q=crowBook();
 trinkets.forEach(([id],i)=>{let x=X-85+i%4*43,v=y+floor(i/4)*43,got=q.got[id];frame(x,v,41,40,got?trinket===i?'m':'w':'p','d','h');if(got)spr(id,x+20,v+20,2);else txt('?',x+20,v+16,'c');hit(got?trinkets[i][1]:'Not found yet '+(i+1),x,v,41,40,()=>{trinket=i})});
 let [id,name,need,about]=trinkets[trinket],got=q.got[id];frame(X-85,y+131,170,55,'w','d','h');txt(got?name:'Not found yet',X,y+137,got?'j':'c');textBlock(got?about:need>crowLevel()?'They will bring this once you are '+['','curious','familiar','friends','family'][need]+'.':'Keep feeding the crows.',X,y+151,160,'b');
 txt(treasureCount()<12?'Find all 12 for a gift for your tanks':'All found! The nest is in your basket',X,y+191,'c');
 btn('The crows',X-85,y+205,84,27,()=>show('crows'),'gold');btn('Done',X+1,y+205,84,27,dismiss)
}
// Says when they first come, and when something is waiting.
function crowTip(){
 if(menuShut('Garden')||!state.yard)return [];if(!state.crows)return crowsCome()?[['A crow is watching from your garden. Tap here to go and see.',()=>{openYard();crowBook();if(!panel)show('crows')}]]:[];
 return crowGift()?[['The crows have left something in the garden. Tap here to see.',openYard]]:[]
}
