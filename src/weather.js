// The forecast and how it looks.
const decor={
 ivy:['Trailing ivy',12,'leaf',1],lamp:['Paper lanterns',25,'lamp',1],crystal:['River crystal',0,'gem',1],
 bunting:['Bunting',36,'heart',2],lily:['Window lilies',48,'lily',3],gold:['Brass fittings',75,'coin',4],
 // Gifts from the warden. They change the plants and ponds in every tank.
 pads:['Pond garden',0,'lily',0,'frog'],goldbloom:['Golden flowers',0,'flower',0,'butterfly'],glowcap:['Glow mushrooms',0,'shroom',0,'glow'],
 // Rewards for finding Moonlit species. The number is how many.
 moonvine:['Moonflowers',0,'moonflower',0,1],moonpool:['Moon pool',0,'moonpool',0,3],goldmoon:['Golden moon',0,'goldmoon',0,16],
 // For the first roll of photo challenges.
 prints:['Photo string',0,'camera',0,'snaps']
};
function design(){
 state.decor??={owned:[],placed:[]};return state.decor
}
const fitted=k=>tryDecor===k||state.decor?.placed?.includes(k);
function unlockDecor(k){
 let s=design();if(!s.owned.includes(k)){s.owned.push(k);s.placed.push(k)}
}
function visitCounter(){
 if(scene!=='room')waveAt=T;cameFrom=null;leaveGame();dismiss();scene='room';tool='';zoom=null
}
// ---- Weather. It changes at 9 am and 9 pm local time, when critters wake or settle down. Every four spells hold one of each kind.
const skyNames={sun:['Sunny','Clear'],cloud:['Cloudy','Cloudy'],rain:['Rainy','Rainy'],wind:['Windy','Windy']};
const skyLikes={Cricket:'sun','Sand lizard':'sun',Butterfly:'sun',Gecko:'sun',Woodlouse:'cloud',Hedgehog:'cloud',Firefly:'cloud',Scorpion:'cloud',Axolotl:'cloud',Snail:'rain',Frog:'rain',Newt:'rain',Toad:'rain',Earthworm:'rain',Ladybird:'wind','Field mouse':'wind',Spider:'wind','Hermit crab':'wind',Stickleback:'sun',Minnow:'cloud',Bullhead:'rain',Perch:'cloud','Crucian carp':'sun','Arctic char':'wind',Eel:'rain','Shore crab':'rain','Beadlet anemone':'cloud',Shanny:'sun',Starfish:'cloud',Lumpsucker:'wind',Seahorse:'sun','Stag beetle':'cloud','Hazel dormouse':'sun','Slow worm':'cloud','Leopard slug':'rain','Dart frog':'rain','Leaf insect':'rain',Chameleon:'rain','Giant millipede':'rain','Bearded dragon':'sun',Jerboa:'sun','Desert beetle':'sun',Tortoise:'sun'};
const SKYBOOST=3;
// Spells are numbered by calendar day: even by day, odd by night.
function weatherPart(n=now()){let d=new Date(n),h=d.getHours(),day=round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DAY);return day*2+(h<9?-1:h<21?0:1)}
function partStart(id){let d=new Date(floor(id/2)*DAY);return new Date(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate(),id%2?21:9).getTime()}
function weatherOf(id){
 let deal=b=>{let r=rng(b*7919+13),a=['sun','cloud','rain','wind'];for(let i=3;i;i--){let j=r(i+1);[a[i],a[j]]=[a[j],a[i]]}return a},b=floor(id/4),a=deal(b);
 // The same kind never runs on from one set to the next.
 if(a[0]===deal(b-1)[3])[a[0],a[1]]=[a[1],a[0]];
 return a[id-b*4]
}
let skyMemo={};
function weatherAt(n=now()){let at=floor(n/60000);if(skyMemo.at!==at)skyMemo={at,k:weatherOf(weatherPart(n))};return skyMemo.k}
const raining=(n=now())=>weatherAt(n)==='rain';
// It starts to matter with the third species, when the sign appears on the map.
const weatherOpen=()=>state.known.length>2;
const suits=(k,n=now())=>weatherOpen()&&skyLikes[k]===weatherAt(n);
const skyName=id=>weatherOf(id)==='cloud'&&seasonOf(partStart(id))===3?'Snowy':skyNames[weatherOf(id)][abs(id%2)];
const likesLine=(kind=weatherAt(),night=!!(weatherPart()%2))=>'Likes '+{sun:night?'a clear night':'the sunshine',cloud:seasonOf()===3?'the snow':'cloudy skies',rain:'the rain',wind:'the wind'}[kind];
function weatherIcon(kind,x,y,night=false){if(kind==='sun'&&night){box(x-7,y-7,15,15,'#2b2f66',2);spr('moon',x,y);dot(x+4,y-4,'x');dot(x-5,y+4,'x')}else spr(kind==='sun'?'sun':'wx'+kind,x,y)}
function blownLeaves(x,y,w,h,n=9,season=seasonOf()){if(season===3)return drift(x,y,w,h,n*2,3);for(let i=0;i<n;i++){let f=(T*(.16+i%4*.05)+i*.37)%1,u=x+f*(w+12)-6,v=y+(i*37%h)+round(sin(T*2.2+i*2)*5),c=[['i','w','#ffc3d2','l'],['l','g','o','m'],['e','r','g','o']][season][i%4];rect(u,v,3,2,c);dot(u+(sin(T*6+i)>0?3:-1),v+1,c)}}
function gusts(x,y,w,h,n=4,c='w'){for(let i=0;i<n;i++){let f=(T*(.35+i%3*.08)+i*.29)%1,u=x+f*(w+50)-50,v=y+6+i*31%max(1,h-12);alpha(.5*sin(f*Math.PI),()=>{rect(u,v,26,1,c);rect(u+10,v+3,18,1,c);rect(u+26,v-2,3,1,c);rect(u+29,v-1,1,1,c)})}}
// Weather laid over a picture, such as the map or a trap spot.
function weatherOver(x,y,w,h,kind=weatherAt(),fall=h){
 ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
 let season=seasonOf();if(season!==1&&kind!=='rain')drift(x,y,w,fall,round(w*fall/(season===3&&kind==='cloud'?420:2400)),season);
 if(kind==='sun')return ctx.restore();
 if(kind==='wind'){gusts(x,y,w,fall,5);blownLeaves(x,y,w,fall,8)}
 else{
 alpha(kind==='rain'?.29:.2,()=>rect(x,y,w,h,'#243250'));
 for(let i=0;i<3;i++){let u=x+(T*(3+i)+i*71)%(w+70)-35,v=y+h*(.2+i*.28);alpha(.11,()=>{oval(u,v,24,8,'#243250');oval(u+10,v-4,14,7,'#243250')})}
 if(kind==='rain')for(let i=0;i<w*fall/420;i++){let u=x+((i*i*5+i*47-T*9)%w+w)%w,v=y+(i*31+T*(92+i%4*9))%fall;alpha(.6,()=>line(u,v,u-1,v+4,'x'))}
 }
 ctx.restore()
}
