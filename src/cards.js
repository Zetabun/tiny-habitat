// Species cards, the folder, frames and stands.
function seasonGot(q,s=state){return s.season?.got.filter(i=>floor(i/4)===q).length||0}
function validSeason(s){
 const q=s.season,nat=x=>Number.isSafeInteger(x)&&x>=0;
 return q==null||typeof q==='object'&&Array.isArray(q.got)&&new Set(q.got).size===q.got.length&&q.got.every(i=>nat(i)&&i<16)&&nat(q.at)&&[q.seen,q.told].every(k=>typeof k==='string'&&k.length<9)
}
function validCards(s){
 let c=s.cards;if(c==null)return true;const nat=x=>Number.isSafeInteger(x)&&x>=0;
 return typeof c==='object'&&!!c.got&&typeof c.got==='object'&&!Array.isArray(c.got)&&Object.entries(c.got).every(([id,at])=>cardIds.includes(id)&&nat(at))&&nat(c.hatched)&&Array.isArray(c.news)&&new Set(c.news).size===c.news.length&&c.news.every(id=>Object.hasOwn(c.got,id))
}
// A frame, stand or case remembers its cards in c, one for each place.
function validHolder(a,s){return a.c==null||Object.hasOwn(cardSlots,a.k)&&Array.isArray(a.c)&&a.c.length===cardSlots[a.k]&&a.c.every(id=>id===null||typeof id==='string'&&!!s.cards?.got&&Object.hasOwn(s.cards.got,id))}
// ---------- The card folder, the cards themselves and the pieces that show them.
let cardID='',cardPage=0,cardAt=-9,cardNew=false,bannerAt=-99,cardsAt=-9,picking=null,holding=null,holdSlot=0;
function cardBook(){return state.cards??={got:{},news:[],hatched:[...state.tanks.flatMap(t=>[...residents(t),t.young]),...carried()].filter(p=>p?.hatched).length}}
const cardsHeld=()=>Object.keys(state.cards?.got||{}).length,hasCard=id=>Object.hasOwn(state.cards?.got||{},id);
function hatchCount(p=null){if(!practice){cardBook().hatched++;gain('baby',1,p)}}
function cardInfo(id){
 let [k,e]=id.split(':');
 if(k==='star'){let a=[...starCards,...setCards,plantSet,pondSet].find(q=>q[0]===e),of=typeof a[5]==='function'?a[5]():a[5];return {star:a,set:setCards.includes(a),garden:a===plantSet,ponds:a===pondSet,e:4,title:a[1],icon:a[2],how:a[3],n:min(of,a[4](state)),of}}
 if(k==='pond')return {pond:e,e:7,title:stock[e][0],icon:e,known:true,how:'Grow it to its full size in a water tank.',n:+pondMet(e),of:1};
 if(k==='plant'){let p=rarePlants[e],q=bedPlants()[e];return {plant:e,e:6,title:q?p[0]:'Mystery card',icon:e,known:!!q,how:q?'Bring it into flower in your garden.':bedsOpen()?'Grow the next rare seed in your garden.':'Clear all nine garden plots, and rare seeds will come.',n:+!!q?.met,of:1}}
 if(baseOf(k)!==k){let b=baseOf(k),known=met(k);return {kind:k,e:5,title:known?k:'Mystery card',how:met(b)?'Trap more '+plural(b==='Sand lizard'?'Lizard':b,2)+' to find this kind.':'Find the first '+(b==='Sand lizard'?'lizard':b.toLowerCase())+' before its other kinds can turn up.',n:+known,of:1,known}}
 e=+e;let log=state.log?.[k],mine=[...state.tanks.flatMap(t=>[...residents(t),t.young]),...carried()].filter(p=>p?.kind===k),best=f=>Math.max(0,...mine.map(f)),won=a=>!!log?.awards.includes(a),known=met(k);
 let [how,n,of]=[()=>['Find this species in the wild.',+known,1],()=>['Give one 5 good days of care, so it earns its Growing up ribbon.',won('Growing up')?5:min(4,floor(best(p=>p.healthy||0)/24)),5],()=>['Become Best friends with one by visiting on 10 days.',won('Best friend')?10:min(9,best(p=>p.daysPlayed||0)),10],()=>['Catch or hatch a Moonlit one.',+!!(log?.moonlit||state.moon?.got.includes(k)),1]][e]();
 return {kind:k,e,title:known?k:'Mystery card',how:known||!e?how:'Find this species first. The Field book has clues.',n,of,known}
}
// Runs a few times a second. Several at once, as when an older save first meets cards, share one banner.
function checkCards(){
 if(practice||!state.known.length||!homeDone()||menuShut('More')||abs(T-cardsAt)<.4)return;cardsAt=T;
 let won=(pondCatchUp(),cardIds).filter(id=>!hasCard(id)&&(q=>q.n>=q.of)(cardInfo(id)));if(!won.length)return;
 let c=cardBook();for(let id of won){c.got[id]=floor(now());c.news.push(id);if(id.startsWith('star:'))gain('card')}
 bannerAt=T;chime(1050);save()
}
function openFolder(){picking=null;let n=state.cards?.news[0];if(n)cardPage=pageOf(n);show('cards')}
// The folder has the species first, then a page of kinds, then achievements and seasons.
const CARDROWS=4,STARS=12,kindPages=()=>Math.ceil(kinds.length/CARDROWS),sortPages=()=>Math.ceil(keys(breeds).length/CARDROWS),starPage=()=>kindPages()+sortPages(),plantPage=()=>starPage()+Math.ceil(starCards.length/STARS),pondPage=()=>plantPage()+1,cardPages=()=>pondPage()+1,
 pageOf=id=>{if(id.startsWith('pond:')||id==='star:pondplants')return pondPage();if(id.startsWith('plant:')||id==='star:rareplants')return plantPage();let i=starCards.findIndex(a=>'star:'+a[0]===id),k=kinds.indexOf(id.split(':')[0]);return i>=0?starPage()+floor(i/STARS):k>=0?floor(k/CARDROWS):kindPages()+floor(max(0,keys(breeds).findIndex((b,j)=>b===baseOf(id.split(':')[0])||id==='star:'+setCards[j][0]))/CARDROWS)},
 cardArt=q=>q.e===3?moonFace(q.kind):q.kind,pips=e=>e>4?2:min(4,e+1);
function openCard(id){cardID=id;cardNew=!!state.cards?.news.includes(id);cardAt=T;if(cardNew){state.cards.news=state.cards.news.filter(a=>a!==id);fanfare(id.startsWith('star:')?'fresh':'star');save()}show('card')}
function cardBanner(){
 let c=state.cards;if(!c?.news.length||T-bannerAt>6||T<bannerAt)return;
 // It waits its turn behind anything already on the screen.
 if(panel||game||tool||down||arranging||zoom||until>now()){bannerAt=T;return}
 let n=c.news.length,s=n>1?'You earned '+n+' cards!':'New card!  '+cardInfo(c.news[0]).title,w=min(182,tw(s)+42),top=scene==='yard'&&farOn&&canArrange()?60:33,y=top-round(max(0,1-(T-bannerAt)*5)*30);
 frame(X-w/2,y,w,27,'y','j','w');miniCard(c.news[0],X-w/2+6,y+4,13,18);txt(s,X-w/2+25,y+9,'b','left');spr('goto',X+w/2-9,y+13);
 hit('New cards',X-w/2,top,w,27,()=>n>1?openFolder():openCard(c.news[0]))
}
// ---- Drawing. Small cards use half-size pictures made from the ordinary sprites.
const tinyArt={};
function tiny(id){
 return tinyArt[id]??=(()=>{let a=sprites[id],w=Math.max(...a.map(r=>r.length)),out=[];
 for(let y=0;y<a.length;y+=2){let row='';for(let x=0;x<w;x+=2){let c=[a[y][x],a[y][x+1],a[y+1]?.[x],a[y+1]?.[x+1]].filter(q=>q&&q!=='.'),b=c.filter(q=>q!=='k');row+=c.length<2?'.':(b.length>1||c.length<4&&b.length?b:c)[0]}out.push(row)}return out})()
}
const inkOf=keys(P).reduce((o,c)=>({...o,[c]:'c'}),{});
function miniCard(id,x,y,w=13,h=18){
 let q=cardInfo(id),[,,edge,top,sheet]=editions[q.e];rect(x,y,w,h,'k');rect(x+1,y+1,w-2,h-2,top);rect(x+1,y+h-2,w-2,1,edge);
 let ah=floor(h*.6);rect(x+2,y+2,w-4,ah,q.e===3?'#1c1f4d':q.star?'#f3dff5':'#a9d3b0');rect(x+2,y+ah,w-4,2,q.e===3?'#3d4590':edge);
 let rows=tiny(q.icon||cardArt(q)),fur=q.e===3?furOf({kind:cardArt(q),coat:0,moonlit:true}):{},l=x+floor((w-rows[0].length)/2),t=y+2+floor((ah-rows.length)/2);
 rows.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.'&&l+i>x&&l+i<x+w-1)rect(l+i,t+j,1,1,fur[r[i]]||r[i])});
 rect(x+2,y+ah+3,w-4,1,sheet);if(h>17)rect(x+2,y+ah+5,w-6,1,sheet)
}
// A pocket in the folder: the card itself, or an outline of what is still to come.
function pocket(id,x,y,w=38,h=50){
 let has=hasCard(id),q=cardInfo(id),[,,edge,top,sheet]=editions[q.e];
 if(!has){frame(x,y,w,h,'D','C','p');if(q.known||q.star)alpha(.4,()=>spr(q.icon||q.kind,x+w/2,y+19,1,false,inkOf));else txt('?',x+w/2,y+11,'c','center',2);
 rect(x+6,y+h-11,w-12,5,'c');rect(x+7,y+h-10,w-14,3,'p');rect(x+7,y+h-10,round((w-14)*q.n/q.of),3,'l');return}
 frame(x,y,w,h,top,edge,'w');rect(x+3,y+4,w-6,28,q.e===3?'#1c1f4d':q.star?'#f3dff5':q.kind&&isFish(q.kind)?'#8fd3e0':'#bfe3c4');rect(x+3,y+27,w-6,5,q.e===3?'#3d4590':q.star?'I':q.kind&&isFish(q.kind)?'#a99b84':'l');
 if(q.e===3)for(let i=0;i<5;i++)dot(x+5+i*11%(w-10),y+6+i*7%17,'w');
 if(q.icon)spr(q.icon,x+w/2,y+18);else petSprite({kind:cardArt(q),coat:0,moonlit:q.e===3,seed:3},x+w/2,y+19,1,false,{},false);
 rect(x+3,y+34,w-6,h-39,sheet);for(let i=0;i<pips(q.e);i++)rect(x+w/2-(pips(q.e)*5-1)/2+i*5,y+39,3,3,edge);
 if(state.cards.news.includes(id))callMark(x+w-5,y-3,'New')
}
function cardScene(q,x,y,w,h){
 let kind=baseOf(q.kind),c=profileOf(kind),dark=q.e===3||c?.nocturnal,wet=['Frog','Newt','Toad','Axolotl'].includes(kind),dry=['Sand lizard','Gecko','Scorpion','Hermit crab','Ember drake'].includes(kind),g=y+h-24;
 if(isFish(kind))return riverScene(x,y,w,h,dark,kind);
 rect(x,y,w,h,dark?'#1c1f4d':'#8fd6de');rect(x,y+16,w,h,dark?'#2b3a70':'#b8ead9');
 if(dark){for(let i=0;i<16;i++)if(sin(T*2+i)>-.6)dot(x+4+i*31%(w-8),y+4+i*17%34,i%3?'x':'w');oval(x+w-18,y+13,7,7,'w');oval(x+w-15,y+11,6,6,'#1c1f4d')}else{oval(x+w-18,y+13,7,7,'g');oval(x+24,y+13,11,3,'w');oval(x+32,y+17,9,2,'w')}
 for(let i=0;i<8;i++)oval(x+i*20,g+2,14,8+i%3*4,dark?'n':i%2?'t':'v');
 rect(x,g,w,24,dry?'g':'m');rect(x,g+4,w,20,dry?'f':'l');for(let i=0;i<22;i++)rect(x+3+i*37%(w-8),g+6+i*7%15,2,1,dry?'e':'j');
 if(wet){oval(x+w/2,g+14,46,8,'z');oval(x+w/2,g+13,45,7,'s');for(let i=0;i<4;i++)rect(x+w/2-32+i*17+round(sin(T+i)*2),g+11+i%2*4,8,1,'x')}
 else if(!dry)for(let i of [0,1])bloom(x+10+i*(w-22),g+4,i?'i':'w');
 if(dark)alpha(.28,()=>rect(x,g,w,24,'n'))
}
// A hillside in flower. A plant that has bloomed Moonlit is shown at night.
function plantScene(k,x,y,w,h){
 let moon=!!moonBloom(k),g=y+h-16;rect(x,y,w,h,moon?'#1c1f4d':'#a9dfe4');if(moon){for(let i=0;i<16;i++)if(sin(T*2+i)>-.6)dot(x+4+i*31%(w-8),y+4+i*17%40,i%3?'x':'w');oval(x+w-16,y+12,7,7,'w');oval(x+w-13,y+10,6,6,'#1c1f4d')}else{oval(x+w-16,y+12,7,7,'g');oval(x+22,y+12,11,3,'w')}
 oval(x+24,g+10,60,24,moon?'#2b3a70':'v');oval(x+w-20,g+12,64,20,moon?'#26406a':'t');rect(x,g,w,16,moon?'#2f5a62':'l');for(let i=0;i<30;i++)rect(x+3+i*29%(w-6),g+2+i*7%12,1,2,moon?'#46738c':'j');
 for(let d of [-1,1])spr(k,x+w/2+d*44,g+3-floor(sprites[k].length/2),1,d>0,moon?moonPlant(k):{});if(moon)moonGlow(x+w/2,y+36,22,20);spr(k,x+w/2,g+9-floor(sprites[k].length*1.5),3,false,moon?moonPlant(k):{})
}
function starScene(q,x,y,w,h){
 rect(x,y,w,h,'#4b2a57');for(let k=0;k<14;k++){let r=k*Math.PI/7+T*.12;for(let j=12;j<78;j+=2)alpha(.2,()=>rect(x+w/2+cos(r)*j,y+h/2+sin(r)*j,2,2,'I'))}
 oval(x+w/2,y+h/2,27,27,'#6b3a78');oval(x+w/2,y+h/2,24,24,'#f3dff5');spr(q.icon,x+w/2,y+h/2,2)
}
const cardNo=id=>cardIds.indexOf(id)+1+'/'+cardIds.length;
// The full card, 146 by 208.
function bigCard(id,x,y){
 let q=cardInfo(id),[name,,edge,top,sheet]=editions[q.e],w=146,k=q.kind&&baseOf(q.kind),art=k&&cardArt(q),red=k&&redList[art];
 box(x+3,y+4,w,208,'#24152f66',4);box(x,y,w,208,'k',4);box(x+1,y+1,w-2,206,edge,4);box(x+3,y+3,w-6,202,top,3);box(x+5,y+5,w-10,198,sheet,2);
 rect(x+5,y+5,w-10,17,edge);txt(q.title,x+11,y+10,'w','left');for(let i=0;i<pips(q.e);i++){let u=x+w-13-i*8;rect(u-1,y+11,5,5,'k');rect(u,y+12,3,3,q.e===4?'I':'g');dot(u,y+12,'w')}
 let ax=x+8,ay=y+25,aw=w-16,ah=66,old=ctx;rect(ax-1,ay-1,aw+2,ah+2,'k');ctx.save();ctx.beginPath();ctx.rect(ax,ay,aw,ah);ctx.clip();
 if(q.star)starScene(q,ax,ay,aw,ah);else if(q.plant)plantScene(q.plant,ax,ay,aw,ah);else if(q.pond)pondScene(q.pond,ax,ay,aw,ah);else{cardScene(q,ax,ay,aw,ah);oval(x+w/2,ay+55,28,4,'#1d393b55');petSprite({kind:art,coat:0,moonlit:q.e===3,seed:3},x+w/2,ay+38+round(sin(T*2)),3,false,{},false)}
 // A slow gleam crosses the rarer cards.
 if(q.e>1){let u=ax-40+(T*42)%(aw+170);alpha(.2,()=>{for(let j=0;j<ah;j++)rect(u-j*.5,ay+j,13,1,'w')})}
 ctx.restore();ctx=old;let v=y+96;
 // Which of its colours the player has owned.
 if(k){let n=coloursOf(k).length,u=ax+2;box(u,ay+2,74,12,'k');box(u+1,ay+3,72,10,'#2c2440');coatBeads(k,u+4,ay+5);txt(n+'/6',u+70,ay+4,'w','right')}
 if(q.star){txt(q.set?'All four kinds':q.garden?'Garden achievement':q.ponds?'Pond achievement':'Shop achievement',x+w/2,v+4,'#6b3a78');textBlock(q.how,x+w/2,v+24,124,'b');txt('You did it!',x+w/2,v+(q.garden?68:58),'j')}
 else if(q.pond){
 let k=q.pond,[level,colour]=redLevels.LC;txt(plantFacts[k][0],x+w/2,v+2,'j');frame(x+w/2-53,v+13,106,15,colour,'b','w',1);txt(level,x+w/2,v+16,'k');
 txt('Listed for',x+11,v+34,'c','left');txt('Britain, 2025',x+w-11,v+34,'b','right');txt('Grows',x+11,v+45,'c','left');txt(k==='waterlily'?'In deep mud':afloat.includes(k)?'On the surface':'Under water',x+w-11,v+45,'b','right');rect(x+11,v+55,w-22,1,edge);let lines=wrap(pondSpread[k],128);lines.forEach((l,i)=>txt(l,x+w/2,v+59+i*(lines.length>3?9:10),'b'))
 }
 else if(q.plant){
 let p=rarePlants[q.plant],[level,colour]=redLevels[p[2]];txt(p[1],x+w/2,v+2,'j');frame(x+w/2-53,v+13,106,15,colour,'b','w',1);txt(level,x+w/2,v+16,'k');
 txt('Listed for',x+11,v+34,'c','left');txt('Britain, 2025',x+w-11,v+34,'b','right');txt('Flowers',x+11,v+45,'c','left');txt(p[4],x+w-11,v+45,'b','right');rect(x+11,v+55,w-22,1,edge);let lines=wrap(p[6],128);lines.forEach((l,i)=>txt(l,x+w/2,v+59+i*(lines.length>3?9:10),'b'))
 }
 else{
 let [level,colour]=redLevels[red[0]];txt(red[1],x+w/2,v+2,'j');frame(x+w/2-53,v+13,106,15,colour,'b','w',1);txt(level,x+w/2,v+16,'k');
 txt('Awake',x+11,v+34,'c','left');txt(profileOf(k).nocturnal?'Night':'Day',x+w-11,v+34,'b','right');txt('Loves',x+11,v+45,'c','left');txt(species[k][3],x+w-11,v+45,'b','right');
 let s=[species[k][1],speciesFacts[k][0],speciesFacts[k][1],red[3]][q.e===2||q.e===5?3:q.e===3?2:q.e];rect(x+11,v+55,w-22,1,edge);let lines=wrap(s,128);lines.forEach((l,i)=>txt(l,x+w/2,v+59+i*(lines.length>3?9:10),'b'))
 }
 rect(x+5,y+191,w-10,12,edge);txt(name,x+10,y+193,'w','left');txt(cardNo(id),x+w-10,y+193,'w','right')
}
function folderView(){
 let pages=cardPages();cardPage=clamp(cardPage,0,pages-1);let first=kindPages(),last=cardPage>=starPage(),sorts=cardPage>=first&&!last,y=picking?modalBox(300,'Pick a card'):hubBox(323,'Card folder'),news=state.cards?.news||[];
 let green=cardPage===plantPage(),wet=cardPage===pondPage();txt(cardsHeld()+' of '+cardIds.length+' cards',X-83,y+1,'j','left');txt(wet?'Pond plants':green?'Rare plants':last?cardPage>starPage()?'Seasons':'Achievements':sorts?'Kinds '+(cardPage-first+1)+'/'+sortPages():'Species '+(cardPage+1)+'/'+first,X+83,y+1,'c','right');
 if(sorts)keys(breeds).slice((cardPage-first)*CARDROWS,(cardPage-first+1)*CARDROWS).forEach((k,r)=>[...breeds[k].map(q=>q+':0'),'star:'+setCards[(cardPage-first)*CARDROWS+r][0]].forEach((id,e)=>slot(id,X-83+e*43,y+13+r*53,'')));
 else if(green)[...plantIds.map(k=>['plant:'+k,cardPlant[k]||rarePlants[k][0]]),['star:rareplants',plantSet[1]]].forEach(([id,s],i)=>slot(id,X-83+i%4*43,y+16+floor(i/4)*71,cardInfo(id).known===false?'':s));
 else if(wet)[...pondIds.map(k=>['pond:'+k,stock[k][0]]),['star:pondplants',pondSet[1]]].forEach(([id,s],i)=>slot(id,X-83+i%4*43,y+16+floor(i/4)*71,s));
 else if(last)starCards.slice((cardPage-starPage())*STARS,(cardPage-starPage()+1)*STARS).forEach((a,i)=>slot('star:'+a[0],X-83+i%4*43,y+16+floor(i/4)*69,a[1]));
 else kinds.slice(cardPage*CARDROWS,cardPage*CARDROWS+CARDROWS).forEach((k,r)=>editions.slice(0,4).forEach((_,e)=>slot(k+':'+e,X-83+e*43,y+13+r*53,'')));
  function slot(id,x,v,name){
 pocket(id,x,v);if(name){let l=wrap(name,42);l.slice(0,2).forEach((s,i)=>txt(s,x+19,v+52+i*8,hasCard(id)?'j':'c'))}
 let q=cardInfo(id);hit((hasCard(id)?'':'Missing ')+(q.star?q.title:q.known?(q.kind||q.title)+' '+editions[q.e][0]:'mystery card '+cardNo(id)),x,v,38,50,()=>{if(!hasCard(id)){cardID=id;return show('cardhint')}if(picking)return hangCard(id);openCard(id)})
 }
 if(cardPage===starPage()+1)seasonShelf(X-83,y+92);
 let v=y+229;for(let d of [-1,1]){let u=d<0?X-85:X+57;btn('',u,v,28,27,()=>cardPage=(cardPage+pages+d)%pages,'gold');hits.at(-1).label=d<0?'Previous page':'Next page';for(let j=0;j<5;j++)rect(u+13-d*(j-2),v+12-j,2,1+2*j,'b')}
 if(picking)btn('Cancel',X-54,v,108,27,()=>{picking=null;show(holding?'holder':'')},'dark');
 else if(news.length)btn('Open new  '+news.length,X-54,v,108,27,()=>openCard(news[0]),'green');
 else btn(last?'See species':'Achievements',X-54,v,108,27,()=>cardPage=last?0:starPage(),'green')
}
function cardView(){
 let id=cardID;if(!hasCard(id))return show('cards');
 let q=cardInfo(id),y=modalBox(284,cardNew?'New card!':q.title),a=T-cardAt,news=state.cards.news,at=findCard(id);
 bigCard(id,X-73,y-1);if(q.kind){let k=baseOf(q.kind);hit('Colours '+coloursOf(k).length+' of 6',X-66,y+18,84,24,()=>openColours(k))}if(cardNew&&a>=0&&a<.45)alpha(1-a/.45,()=>box(X-73,y-1,146,208,'w',4));
 let v=y+214;
 btn(news.length?'Next  '+news.length:'Folder',X-85,v,84,28,()=>{if(news.length)return openCard(news[0]);cardPage=pageOf(id);picking=null;show('cards')},news.length?'green':'gold');
 btn(at?'Take down':'Put on show',X+1,v,84,28,()=>{
 if(at){at.a.c[at.i]=null;fx('tap');notify('Back in the folder');return save()}
 let to=emptyPlace();if(!to){show('needframe');return}
 to.a.c??=Array(cardSlots[to.a.k]).fill(null);to.a.c[to.i]=id;fx('win');notify('In the '+pieceInfo(to.a.k)[0].toLowerCase()+' in the '+interiorRooms[to.room][0].toLowerCase());save()
 },at?'gold':'green')
}
function hintView(){
 if(!cardIds.includes(cardID))return show('cards');
 let id=cardID,q=cardInfo(id),y=modalBox(226,q.star?q.title:q.known?q.kind||q.title:'Mystery card'),x=X-85;
 frame(x,y,170,116,'n','a','t');pocket(id,X-68,y+33);txt(editions[q.e][0],X+28,y+16,'y');if(!q.star)txt(editions[q.e][1],X+28,y+29,'h');textBlock(q.how,X+28,y+(q.star?38:48),98,'w');
 txt('Progress',x+4,y+125,'c','left');txt(q.n+' / '+q.of,X+81,y+125,'j','right');rect(x,y+137,170,9,'b');rect(x+1,y+138,168,7,'p');rect(x+1,y+138,round(168*q.n/q.of),7,'l');
 btn('Folder',x,y+155,84,28,()=>show('cards'),'gold');if(q.kind)btn('Field book',X+1,y+155,84,28,()=>{detail=q.known?q.kind:baseOf(q.kind);leafPage=0;show('detail')},'green','book');else if(q.pond||q.ponds)btn('Pond plants',X+1,y+155,84,28,()=>{if(q.pond)return openPond(q.pond);tab=3;bookPond=true;show('book')},'green');else if((q.plant||q.garden)&&bedsOpen())btn('Rare plants',X+1,y+155,84,28,()=>show('rareplants'),'green');else btn('Done',X+1,y+155,84,28,dismiss,'green')
}
function needFrameView(){
 let y=modalBox(188,'Show off your cards');frame(X-85,y,170,72,'#7ea98a','j','m');[['cardframe',-55],['cardstand',0],['cardboard',52]].forEach(([k,d])=>furnishArt({k,x:0,y:shopPieces[k][4]?0:-1},X+d,shopPieces[k][4]?y+58:y+35,true));
 textBlock('You need an empty frame, stand or case on the shop floor. Buy them under Furnish.',X,y+80,160,'b');
 btn('Back',X-85,y+118,84,28,()=>show('card'),'gold');btn('Shop floor',X+1,y+118,84,28,()=>{if(menuShut('Floor'))return notify(menuShut('Floor'));openFloor();dismiss();arranging={pick:-1,at:null,undo:[]};openFloorShop(5)},'green')
}
// ---- On show. A card can only be in one place, so hanging it somewhere takes it down from anywhere else.
function holders(){return (state.interior?.rooms||[]).flatMap((r,room)=>r.items.filter(a=>Object.hasOwn(cardSlots,a.k)).map(a=>({a,room})))}
function findCard(id){for(let {a,room} of holders()){let i=a.c?.indexOf(id)??-1;if(i>=0)return {a,room,i}}}
function emptyPlace(){for(let {a,room} of holders())for(let i=0;i<cardSlots[a.k];i++)if(!a.c?.[i])return {a,room,i}}
function tidyCards(){let seen=new Set;for(let {a} of holders())a.c?.forEach((id,i)=>{if(!id)return;if(seen.has(id)||!hasCard(id))a.c[i]=null;seen.add(id)})}
function openHolder(a){holding=a;holdSlot=0;picking=null;if(!cardsHeld())return notify('Earn a card first');if(cardSlots[a.k]===1&&!a.c?.[0])pickCard(0);else show('holder')}
function pickCard(i){holdSlot=i;picking={a:holding,i};show('cards')}
function hangCard(id){
 let {a,i}=picking,was=findCard(id);if(was)was.a.c[was.i]=null;a.c??=Array(cardSlots[a.k]).fill(null);a.c[i]=id;picking=null;fx('win');save();show('holder')
}
function holderView(){
 let a=holding;if(!a||!holders().some(q=>q.a===a))return show('');
 let n=cardSlots[a.k],id=a.c?.[holdSlot],y=modalBox(214,pieceInfo(a.k)[0]),q=id&&cardInfo(id);frame(X-85,y,170,76,'#8a5a3c','b','e');
 for(let i=0;i<n;i++){let u=X-n*21+i*42+2,c=a.c?.[i];if(c)pocket(c,u,y+12);else{frame(u,y+12,38,50,'D','C','p');spr('leaf',u+19,y+31);txt('Add',u+19,y+44,'c')}if(n>1&&i===holdSlot)rect(u+4,y+65,30,3,'g');hit('Place '+(i+1),u,y+10,38,56,()=>{if(a.c?.[i])holdSlot=i;else pickCard(i)})}
 txt(q?q.title+'  /  '+editions[q.e][0]:'An empty place',X,y+85,'b');
 btn(id?'See card':'Add a card',X-85,y+100,84,28,()=>id?openCard(id):pickCard(holdSlot),'green');btn('Swap',X+1,y+100,84,28,()=>pickCard(holdSlot),id?'gold':'off');
 btn('Take down',X-85,y+133,84,28,()=>{if(id){a.c[holdSlot]=null;fx('tap');save()}},id?'gold':'off');btn('Done',X+1,y+133,84,28,dismiss,'dark')
}
function holderArt(a,x,y){
 let c=i=>a.c?.[i],put=(i,u,v,w=13,h=18)=>{if(c(i))miniCard(c(i),u,v,w,h);else{rect(u,v,w,h,'b');rect(u+1,v+1,w-2,h-2,'D');rect(u+floor(w/2),v+floor(h/2)-2,1,5,'C');rect(u+floor(w/2)-2,v+floor(h/2),5,1,'C')}};
 switch(a.k){
 case 'cardframe':frame(x-9,y-12,18,25,'d','b','e',1);put(0,x-6,y-9);break;
 case 'goldframe':frame(x-9,y-13,18,27,'g','d','h',1);for(let [u,v] of [[-9,-13],[6,-13],[-9,10],[6,10]])rect(x+u,y+v,3,3,'f');put(0,x-6,y-9);if(sin(T*2+(a.c?.[0]?.length||0))>.7){rect(x+5,y-14,1,5,'w');rect(x+3,y-12,5,1,'w')}break;
 case 'cardstand':oval(x,y-1,7,2,'k');oval(x,y-2,6,1,'d');rect(x-1,y-14,3,13,'k');rect(x,y-14,1,12,'e');frame(x-8,y-33,17,21,'c','b','e',1);put(0,x-6,y-32);rect(x-9,y-14,19,3,'k');rect(x-8,y-14,17,1,'f');break;
 case 'cardcase':frame(x-18,y-15,36,14,'d','b','e');rect(x-13,y-10,26,1,'c');rect(x-18,y-39,36,25,'k');rect(x-17,y-38,34,23,'#dff3ee');for(let i=0;i<3;i++)put(i,x-16+i*11,y-34,10,17);rect(x-17,y-17,34,2,'e');alpha(.35,()=>{line(x-13,y-19,x-3,y-37,'w',2);line(x+5,y-19,x+13,y-33,'w',2)});rect(x-19,y-41,38,3,'k');rect(x-18,y-41,36,1,'f');break;
 case 'cardboard':frame(x-27,y-14,54,28,'#b98a5a','b','e',1);for(let i=0;i<20;i++)dot(x-24+i*17%48,y-10+i*11%19,'d');for(let i=0;i<4;i++){put(i,x-25+i*13,y-8+i%2,11,17);dot(x-20+i*13,y-9+i%2,['r','q','m','g'][i])}
 }
}
