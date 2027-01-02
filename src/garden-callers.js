// Wild guests drawn by what stands at the far end of the garden, and old friends from the near end that come to sit on it.
// They are guests like any other in far-garden.js: met once, a little XP, a page to read. They never pay coins or bring anything.
// Name: what it comes for. The rest of each guest is in yardGuests.
const callers={'House sparrow':['hedge','picket'],'Peacock butterfly':['lavender'],Fieldfare:['tree'],'Common toad':['compost'],'Stag beetle':['logpile'],Wren:['nestbox']},
liked=k=>callers[k].some(isOut),byDay=()=>clockPhase()==='Day',monthNow=()=>new Date(now()).getMonth();
Object.assign(yardGuests,{
 'House sparrow':['sparrowBird',()=>liked('House sparrow')&&byDay(),'Put out a hedge or a picket fence. It comes by day.','Sparrows live in noisy groups. They like to nest close together, and take their baths in dry dust.','far'],
 'Peacock butterfly':['wPeacock',()=>liked('Peacock butterfly')&&seasonOf()===1&&byDay(),'Put out lavender. It comes on summer days.','The big spots look like eyes. It flashes them to startle a hungry bird. It sleeps all winter in a shed or a hollow tree.','far'],
 Fieldfare:['fieldfareBird',()=>liked('Fieldfare')&&seasonOf()===3&&clockPhase()!=='Night','Put out an apple tree. It comes in winter.','Fieldfares fly here from Scandinavia for the winter. One bird may guard the fallen apples and chase all the rest away.','far'],
 'Common toad':['gardenToad',()=>liked('Common toad')&&seasonOf()<3&&!byDay(),'Likes a compost heap. After dark, except in winter.','Toads hunt at night. A compost heap is full of slugs and worms, and a snug place to spend the winter.','far'],
 'Stag beetle':['stagBeetle',()=>liked('Stag beetle')&&[4,5,6].includes(monthNow())&&clockPhase()==='Dusk','Put out a log pile. It comes at dusk, from May to July.','Its young live under the ground for years, eating rotten wood. The grown beetles only live for one summer.','far'],
 Wren:['wrenBird',()=>liked('Wren')&&seasonOf()===3&&clockPhase()==='Night'&&!nestStage(),'Put out a nest box. It sleeps there on winter nights.','On cold nights wrens squeeze into one hole together to keep warm. More than sixty were once counted in one box.','far']
});
art('sparrowBird','...kkkk.... ..kBBBdk... .kkCkdddk.. kAkCkkddkk. .kkkCCeddk. ..kCCDedkdk ..kDDDDedkk ...kDDDkkdk ....k.k..kk ....k.k....');
art('fieldfareBird','...kkkk..... ..kBCCBk.... .kkCkCCBk... kgkCCCCddk.. .kkwffdddkk. ..kfkfddddk. ..kwfkdddBk. ...kwwwkkBAk ....kkk..kAk ....k.k...k.');
art('gardenToad','....kkk....... ...kgkkkkk.... ..kkkdddddkk.. .kdddddddcddk. kcdddcdddddddk kkkccddddcdddk .kDDDccddddddk ..kkkDDDkkkddk ..kddk.kkdddkk ...kk...kkkkk.');
art('stagBeetle','.kk.....kk. kck.....kck kckk...kkck .kckk.kkck. ..kck.kck.. ..kkkkkkk.. k.kAbbbbk.k .kkbbbbbkk. ..kkkkkkk.. .kkdckcckk. k.kdckcck.k ..kdckcck.. .kkdckcckk. k..kckck..k ....kkk....');
// Where the pieces of these kinds stand, as [x, y, name, top of it].
const pieceSpots=ks=>layItems().filter(a=>ks.includes(a.k)).map(a=>{let [x,y]=layPoint(a);return [x,y,a.k,y-yardPieces[a.k][5]]});
// A new guest's place just now: x, y, flip, and whether it stands on the ground.
function callerSpot(k,t){
 let all=pieceSpots(callers[k]),n=floor(T/22),[x,y,,top]=all[n%all.length],still=calmOn();
 if(k==='House sparrow'){let hop=!still&&sin(t*2.3)>.8;for(let q of [-1,1]){let [u,v]=[x+q*11,top-2-(!still&&sin(t*2.1+q*2)>.85?2:0)];spr('sparrowBird',u,v,1,q>0!==sin(t*.7+q)>0)}return [x,top-5-(hop?2:0),sin(t*.5)>0,false]}
 if(k==='Peacock butterfly'){let f=still?1:t*.13%1,a=f*7;if(f<.4)return [x+round(sin(a*2)*20*(1-f/.4)),top-3-round(abs(sin(a*3))*16*(1-f/.4)),sin(a*2)>0,false];return [x+2,top-3+(still?0:floor(t*1.2)%2),false,false]}
 if(k==='Fieldfare'){let peck=!still&&sin(t*1.3)>.3&&floor(t*5)%2;oval(x+13,y+5,2,2,'k');oval(x+13,y+5,1,1,'r');oval(x+7,y+9,2,2,'k');oval(x+7,y+9,1,1,'o');return [x+22,y+(peck?3:0),false,true]}
 if(k==='Common toad'){let f=still?0:t*.05%2,a=f<1?f:2-f,jump=!still&&t*.7%1<.18;return [x-14+round(a*26),y+7-(jump?4:0),f<1,true]}
 if(k==='Stag beetle')return [x+(still?0:round(sin(t*.3)*9)),y-10,sin(t*.3)>0,false];
 if(feedBirds[k])return feedSpot(k,x,y,t);
 return [x,y-34,false,false]
}
// ---- Old friends. A bird or a bee the player already knows may use what stands here, beside the main guest.
const friends={Robin:['bench','logseat','deckchair','picket','wall','sundial','hare'],Blackbird:['arch','hedge','wall','tree'],Goldfinch:['sunrow'],'Song thrush':['tree','bench'],Bumblebee:['lavender','roses','sunrow']};
function friendNow(){
 let seen=state.yard?.seen||{},main=yardGuest(true),t=T+9;if(clockPhase()==='Night'||t%26>19)return null;
 let who=keys(friends).filter(k=>seen[k]&&k!==main&&(k!=='Goldfinch'||seasonOf()===2)&&(k!=='Bumblebee'||seasonOf()<2)&&friends[k].some(isOut));if(!who.length)return null;
 let n=floor(t/26),k=who[n%who.length],all=pieceSpots(friends[k]).filter(a=>!callers[main]?.includes(a[2]));if(!all.length)return null;return [k,...all[(n*3+1)%all.length]]
}
function friendArt(){
 let a=friendNow();if(!a)return;let [k,x,y,piece,top]=a,still=calmOn(),t=still?0:T;
 if(k==='Bumblebee'){let f=t*.21%1;x+=round(sin(f*6.3)*(f<.6?13:3));y=top+4+round(sin(f*12.6)*3)}
 else{x+=piece==='arch'||piece==='tree'?3:piece==='bench'||piece==='logseat'?-9:0;y=top-(piece==='tree'?-9:piece==='bench'?0:3)-(sin(t*2.7)>.9?2:0);
 if(!still&&k!=='Goldfinch'&&sin(t*.6)>.2){let f=t*.5%1;alpha(1-f,()=>{let u=x-9-round(f*6),v=y-8-round(f*9);rect(u,v,1,5,'w');rect(u-2,v+4,3,2,'w');rect(u,v,3,1,'w')})}}
 spr(yardGuests[k][0],x,y,1,sin(t*.4)>.2);hit('Look at the '+k.toLowerCase()+' again',x-11,y-11,22,22,()=>meetGuest(k))
}
// ---- Shown once, the first time the guest book is opened after the pieces are known.
const callersNew=()=>canArrange()&&!!state.yard.told?.arrange&&!usefulNew()&&!state.yard.told?.callers;
function newCallersView(){
 let y=modalBox(282,'Made for guests'),x=X-85;frame(x,y,170,58,'#4c7a3c','j','l');for(let i=0,r=rng(5);i<80;i++)rect(x+3+r(163),y+3+r(51),1,2,r(3)?'j':'l');
 pieceOut('hedge',X-46,y+48);spr('sparrowBird',X-51,y+27);spr('sparrowBird',X-39,y+28,1,true);pieceOut('lavender',X+4,y+48);spr('wPeacock',X+7,y+24);pieceOut('compost',X+48,y+44);usefulMoves('compost',X+48,y+44);spr('gardenToad',X+30,y+49);
 [['paw','Six more guests may come to the far end of the garden.'],['hedge','Each one likes a certain thing: a hedge, a heap or a tree.'],['robinBird','Birds you have met may come and sit on what you put out.']].forEach(([k,s],i)=>{let v=y+63+i*43;frame(x,v,170,40,'w','d','h');if(k==='hedge')spr('leaf',X-71,v+20);else spr(k==='paw'?'sparrowBird':k,X-71,v+20);textBlock(s,X-56,v+9,130,'b','left')});
 btn('See the guests',x,y+197,170,30,()=>{guestSide=true;guestPage=0;show('guests')},'green')
}
