// Status, native maps, the reserve, notices, habitat work, graphs and kinds.
function popLevel(q){return levelFor(q,popOf(q))}
function reserveEvents(q){
 let r=state.reserve;if(!r)return [];if(q.free)return storyEvents(q);
 let times=[...(r.past?.[q.id]||[])].sort((a,b)=>a-b);while(times.length<popOf(q))times.unshift(r.at);
 return withWork(q,times)
}
function withWork(q,times){return [...times.map((at,i)=>({at,go:i+1})),...workDates(q).map((at,i)=>({at,work:i+1}))].sort((a,b)=>a.at-b.at)}
// Every release of a species counts in its story, whichever home it left. Keepsakes hold the dates.
function storyEvents(q){
 let r=state.reserve;if(!r)return [];
 let times=(state.log?.[baseOf(q.kind)]?.relics||[]).filter(a=>a.gift!=='Golden heart'&&(a.breed||0)===breedOf(q.kind)).map(a=>floor(a.at??r.at)).sort((a,b)=>a-b).slice(-99),n=min(99,r.homes[q.kind]||0);
 while(times.length<n)times.unshift(min(r.at,times[0]??r.at));return [...withWork(q,times.slice(-n||99)),...weekHelps(q.kind),...surveyHelps(q.kind)].sort((a,b)=>a.at-b.at)
}
// Without help, a species carries on the way its real numbers are going, and slows as it goes.
function storyAlone(q,at,from=storyFrom(q)){return clamp(storyStart[redList[q.kind][0]]+(storyDrift[nature[q.kind][3]]||0)*(1-Math.exp(-max(0,at-from)/(60*DAY))),.08,5.95)}
// The first release ends the drift. Each one lifts the line at once, and again as its young grow up over the next few weeks.
// A finished Nature Week lifts it half as much, and does not end the drift by itself.
function storyAt(q,at,list=storyEvents(q),from=storyFrom(q)){
 let v=storyAlone(q,min(at,list.find(e=>!e.week&&!e.count)?.at??at),from);
 for(let e of list){if(e.at>at)break;v+=(e.count?.02:e.week?.1:.2)+(e.count?.02:e.go?.2:.1)*(1-Math.exp(-(at-e.at)/(8*DAY)))}
 return min(v,5.95)
}
function storyCheck(n=now()){
 let r=state.reserve;storySeen=n;if(!r)return;
 for(let q of groups){
 let list=storyEvents(q);if(!list.length)continue;
 let was=storyBest(q),is=storyBand(storyAt(q,n,list));if(is<=was)continue;
 (r.best??={})[q.kind]=is;let ups=r.ups??=[],old=ups.find(a=>a[0]===q.kind);if(old)old[2]=is;else ups.push([q.kind,was,is])
 }
}
// With nobody to help, a group dwindles slowly but never dies out.
function naturalPop(at){return 4+5*Math.exp(-max(0,(at-(state.reserve?.at??at))/DAY+7)/25)}
// A release lifts the group to its new status at once. Then young arrive, up to what that status allows.
function populationAt(q,at,list=reserveEvents(q)){
 let v=null,cap=0,from=0,go=0,work=0,grow=to=>cap-(cap-v)*Math.exp(-max(0,to-from)/(6*DAY));
 for(let e of list){
 if(e.at>at)break;
 if(e.week||e.count)continue;
 v=v==null?naturalPop(e.at):grow(e.at);
 if(e.go)go=e.go;else work++;
 let level=levelFor(q,min(go,q.need));
 if(e.go)v=max(v+3,popBands[level]);
 cap=level<3?popBands[level+1]-1:80+25*work+2*min(10,go-q.need);v=min(v,cap);from=e.at
 }
 return v==null?naturalPop(at):grow(at)
}
function doWork(q){
 let n=worksOf(q),cost=workCosts[n];
 if(!noticeDone(q)||n>=workCosts.length)return false;
 if(state.coins<cost){notify('Need '+(cost-state.coins)+' more coins');return false}
 state.coins-=cost;((state.reserve[q.free?'care':'work']??={})[q.id]??=[]).push(now());gain('work');storyCheck();historyAt=null;fx('win');save();return true
}
// The notice being followed, or the first unfinished one for a critter you have met.
function followed(){
 let open=notices.filter(q=>!noticeDone(q));
 return rescues.find(q=>q.id===state.reserve?.follow&&!noticeDone(q))||open.find(q=>q.id===state.reserve?.follow)||open.find(q=>state.known.includes(q.kind))||open[0]
}
// The best resident for a notice, wherever it lives.
function candidate(q){
 let all=state.tanks.flatMap((t,i)=>residents(t).filter(p=>p?.name&&(q.own?idOf(p):p.kind)===q.kind).map(p=>({t,i,p,met:q.own?1:releaseRows(q,t,p).filter(rowMet).length})));
 return all.sort((a,b)=>canLeave(b.p)-canLeave(a.p)||b.met-a.met)[0]
}
function openReserve(){rescueCheck();if(state.reserve?.news.length)return openRestored();storyCheck();if(state.reserve?.ups?.length)return openBetter();show('reserve')}
let better=[];
function openBetter(){better=state.reserve.ups.splice(0,4);state.coins+=better.reduce((n,a)=>n+(a[2]-a[1])*STORYPAY,0);gain('thrive',better.length);show('better');fanfare('grand');save()}
function openRestored(){doneID=state.reserve.news.shift();show('restored');fanfare('grand');save()}
function openNotice(q){noticeID=q.id;show('notice')}
// A species keeps its name, status and notices to itself until it has been found.
const met=k=>state.known.includes(k)||!!state.sorts?.[k]&&!breeds[k],noticeTitle=q=>met(q.kind)?q.title:'Mystery notice';
let factTab=0;
function openRed(k,from=panel){if(!met(k))return notify('Find this critter first');redID=k;if(from!=='redcard')factTab=0;redFrom=from==='redcard'?'':from;show('redcard')}
const redOf=k=>redLevels[redList[k][0]];
function redBadge(k,x,y){frame(x,y,17,15,redOf(k)[1],'b','w',1);if(!mythic(k))return txt(redList[k][0],x+8,y+4,'k');let u=x+8,v=y+7;rect(u,v-3,1,7,'#5a3c80');rect(u-3,v,7,1,'#5a3c80');rect(u-1,v-1,3,3,'#5a3c80');dot(u,v,'w')}
function redChip(k,y){
 let s='Real life:  '+redOf(k)[0],w=tw(s)+26,x=X-round(w/2);frame(x,y,w,16,'w','d','h');rect(x+5,y+4,7,6,'b');rect(x+6,y+5,5,4,redOf(k)[1]);txt(s,x+17,y+4,'b','left');
 hit('Red List status',x,y-2,w,18,()=>openRed(k))
}
// The map, the facts and the player's own graph, one tap from a species page.
const openStory=k=>{if(!state.reserve)return notify('Release a grown critter to start its story');openHistory(groupFor(k))};
function redLinks(k,y){
 let go=n=>()=>{openRed(k,'detail');factTab=n},list=[['Map','World map',go(1)],...(mythic(k)?[]:[['Facts','Facts and numbers',go(2)],['Graph','Population graph',()=>openStory(k)]])],w=floor((160-3*(list.length-1))/list.length);
 list.forEach(([s,label,fn],i)=>{btn(s,X-80+i*(w+3),y,w,24,fn,'gold',['map','book','leaf'][i]);hits.at(-1).label=label})
}
// One species on the Red List scale. It fills 190 units under y.
// A safe status can hide falling numbers, so say so. A status looks at the risk of dying out, and not at how many have gone.
function statusMeaning(k){
 let code=redList[k][0],[,,,trend,where]=nature[k];
 return code==='LC'&&trend==='down'?'Not close to dying out yet, but falling '+where+'.':redLevels[code][2]
}
function redCard(k,y){
 let [code,name,where,fact,tip]=redList[k],[label,colour]=redLevels[code],scale=['LC','NT','VU','EN','CR'];
 txt(name,X,y,'j');frame(X-64,y+12,128,18,colour,'b','w');txt(label,X,y+17,'k');
 if(code==='FT'){frame(X-75,y+36,150,19,'#efe3fb','#7d5aa6','w',1);txt('Not on the Red List',X,y+42,'#5a3c80')}
 else scale.forEach((c,i)=>{let on=c===code,x=X-75+i*30;frame(x,y+(on?35:37),29,on?19:16,on||!['NE','DD'].includes(code)?redLevels[c][1]:'D',on?'k':'c',on?'w':'h',1);txt(c,x+14,y+41,on?'k':'b');if(on)for(let j=0;j<4;j++)rect(x+11+j,y+55+3-j,7-2*j,1,'k')});
 txt(where,X,y+62,'c');textBlock(statusMeaning(k),X,y+74,156,'b');
 let n=wrap(fact,150).length;textBlock(fact,X,y+101-(n>3?5:0),150,'j');
 frame(X-79,y+138,158,51,'#e1f3bc','j','w');txt('You can help',X,y+143,'j');textBlock(tip,X,y+156,146,'b')
}
// An arrow for a real trend: up, down, level, or a question mark.
function trendMark(t,x,y){
 let c=trendInfo[t][1];if(t==='none')return txt('?',x+3,y,c);
 if(t==='same')return rect(x,y+3,7,2,c);
 if(t==='mix'){rect(x,y+5,2,2,c);rect(x+2,y+3,2,2,c);rect(x+4,y+5,2,2,c);return rect(x+6,y+3,2,2,c)}
 for(let j=0;j<4;j++)rect(x+3-j,t==='up'?y+j:y+6-j,1+2*j,1,c);rect(x+2,t==='up'?y+4:y,3,3,c)
}
const rangeGrids={},rangeCache={};
function rangeGrid(id){
 if(rangeGrids[id])return rangeGrids[id];
 let m=maps[id],a=[];for(let i=0;i<m.s.length;i+=2)for(let n=mapABC.indexOf(m.s[i+1]);n--;)a.push(mapABC.indexOf(m.s[i]));
 return rangeGrids[id]=a
}
// Is this square part of a species' native home?
function nativeAt(k,id,i,a=rangeGrid(id)){
 let m=maps[id],lon=m.l+(i%m.w+.5)*m.dx,lat=m.t-(floor(i/m.w)+.5)*m.dy,c=a[i];
 // A limit inside a country wavers a little, because no animal lives up to a ruled line.
 let u=.9*sin(lon*.5)+.6*sin(lon*1.7),v=1.1*sin(lat*.9)+.7*sin(lat*2.3);
 return nature[k][8].some(([who,s=-90,n=90,w=-180,e=180])=>who!=='@'&&(/GB|~/.test(who)?lat>=s&&lat<=n&&lon>=w&&lon<=e:lat+u>=s&&lat+u<=n&&lon+v>=w&&lon+v<=e)&&(who==='~'?!c&&[1,-1,m.w,-m.w].some(d=>a[i+d]&&(abs(d)>1||floor((i+d)/m.w)===floor(i/m.w))):c>1&&who.split(' ').includes(mapCodes[c])))
}
// Runs of land and of native home, worked out once for each species and map.
function rangeRuns(k,id){
 let key=k+id;if(rangeCache[key])return rangeCache[key];
 let m=maps[id],a=rangeGrid(id),out=[];
 for(let y=0;y<m.h;y++)for(let x=0,last='',from=0;x<=m.w;x++){
 let i=y*m.w+x,c=x===m.w?'':nativeAt(k,id,i,a)?'on':a[i]?'land':'';
 if(c===last)continue;if(last)out.push([from,y,x-from,last]);last=c;from=x
 }
 return rangeCache[key]=out
}
const rangeSpot=(m,lat,lon)=>[round((lon-m.l)/m.dx-.5),round((m.t-lat)/m.dy-.5)];
function rangeMap(k,id,x,y,inset){
 let m=maps[id];frame(x-2,y-2,m.w+4,m.h+4,'#a9dcea','c','h',1);rect(x,y,m.w,m.h,'#a9dcea');
 for(let j=6;j<m.h;j+=13)for(let i=j*7%23;i<m.w;i+=29)rect(x+i,y+j,3,1,'#c3e9f1');
 let runs=rangeRuns(k,id);for(let [u,v,w] of runs)rect(x+u,y+v+1,w,1,'#6db3c9');
 for(let [u,v,w,c] of runs)rect(x+u,y+v,w,1,c==='on'?'#3f9147':'#ecdba9');
 // Light catches the top of each patch, so it sits like the tiles on the Wildlife map.
 for(let [u,v,w,c] of runs)if(c==='on'&&(v*7+u)%5<2)rect(x+u,y+v,min(w,3),1,'#7cc25a');
 if(inset){let n=maps[inset],[u,v]=rangeSpot(m,n.t,n.l),[p,q]=rangeSpot(m,n.t-n.h*n.dy,n.l+n.w*n.dx);for(let [a,b,c,d] of [[u,v,p-u,1],[u,q,p-u+1,1],[u,v,1,q-v],[p,v,1,q-v]])rect(x+a,y+b,c,d,'r')}
 for(let [who,lat,lon] of nature[k][8])if(who==='@'){
 let [u,v]=rangeSpot(m,lat,lon);if(u<3||v<3||u>m.w-4||v>m.h-4)continue;
 rect(x+u-1,y+v-1,3,3,'r');if(sin(T*4)>-.3)for(let [a,b,c,d] of [[-3,-3,7,1],[-3,3,7,1],[-3,-2,1,5],[3,-2,1,5]])rect(x+u+a,y+v+b,c,d,'r')
 }
}
function nativeCard(k,y){
 let [,,,,,,home,note,,close='europe']=nature[k],n=wrap(home,166).length;
 textBlock(home,X,y+(n>1?0:5),166,'j');
 rangeMap(k,'world',X-84,y+26,close);rangeMap(k,close,X-84,y+99);
 let s=mythic(k)?'Not a real animal':'Native home',w=tw(s)+12,x=X-round(w/2);
 if(nature[k][8][0][0]==='@')rect(x+1,y+205,3,3,'r');else{rect(x,y+202,7,7,'k');rect(x+1,y+203,5,5,'#3f9147')}
 txt(s,x+11,y+202,'b','left');if(note)txt(note,X,y+215,'c')
}
function factCard(k,y){
 let [sci,size,eats,trend,where,count]=nature[k],[word,ink]=trendInfo[trend];
 frame(X-85,y,170,43,'#d6eed8','j','w');petSprite({kind:k,coat:0},X-58,y+21,2,false,{},false);
 let name=redList[k][1],a=wrap(name,112),top=y+(a.length>1?5:9);a.forEach((l,i)=>txt(l,X+26,top+i*11,'j'));let b=wrap(sci,112);b.forEach((l,i)=>txt(l,X+26,top+a.length*11+2+i*10,'c'));
 [['Size',size],['Eats',eats]].forEach(([s,t],i)=>{let v=y+47+i*30;frame(X-85,v,170,28,'w','d','g');txt(s,X-77,v+10,'c','left');let l=wrap(t,120);l.forEach((q,j)=>txt(q,X+18,v+(l.length>1?5:10)+j*11,'b'))});
 let v=y+107,s=word+(where?' '+where:'');frame(X-85,v,170,91,'#fff1b2','e','w');txt('How many are there?',X,v+7,'c');
 let w=tw(s)+13,x=X-round(w/2);trendMark(trend,x,v+21);txt(s,x+13,v+21,ink,'left');
 textBlock(count,X,v+37,154,'b');txt('Checked in December 2026',X,y+204,'c')
}
function redView(){
 let story=!mythic(redID),y=modalBox(328,redID),tabs=[['Status','Red List status page'],['Home','Where it lives'],...(story?[['Facts','Facts page']]:[])],w=floor((172-2*tabs.length)/tabs.length);factTab=min(factTab,tabs.length-1);
 tabs.forEach(([s,label],i)=>{btn(s,X-85+i*(w+2),y-1,w,21,()=>factTab=i,factTab===i?'green':'gold');hits.at(-1).label=label});
 if(factTab===1)nativeCard(redID,y+27);else if(factTab)factCard(redID,y+26);else{
 petSprite({kind:redID,coat:0},X,y+(sprites[redID].length>19?44:42),2,false,met(redID)?{}:Object.fromEntries(keys(P).map(c=>[c,'b'])),false);
 redCard(redID,y+64)
 }
 let four=!!breeds[baseOf(redID)];
 btn(four||redFrom&&redFrom!=='status'?'Back':'All species',X-85,y+258,four?42:84,27,()=>show(redFrom||'status'),'gold');hits.at(-1).label='Back from status';
 if(four)btn('Kinds',X-41,y+258,48,27,door('Kinds',()=>openSorts(redID)),'gold');
 if(story)btn('Your story',X+(four?9:1),y+258,four?76:84,27,()=>openStory(redID),'green','leaf');
 else btn('Reserve',X+1,y+258,84,27,openReserve,'green','leaf')
}
// ---- Kinds screen. Four real species for each of four critters, found by trapping more of them.
let sortKind='Spider';
const sortIds=k=>[k,...breeds[k]],sortsFound=k=>sortIds(k).filter(met).length,
// Moonlit finds are kept for each kind. The first kind's may be older than the record.
sortMoon=k=>!!state.sorts?.[k]?.moon||!!breeds[k]&&!!state.log?.[k]?.moonlit&&!sortIds(k).some(q=>state.sorts?.[q]?.moon);
// Five groups at a time, with an arrow at each end for the rest.
const SORTTABS=5;let sortPage=0;
function openSorts(k=''){let a=baseOf(k);if(breeds[a])sortKind=a;else if(!met(sortKind))sortKind=keys(breeds).find(met)||sortKind;sortPage=floor(keys(breeds).indexOf(sortKind)/SORTTABS);show('sorts')}
function sortsView(){
 let y=hubBox(344,'Kinds')-3,k=sortKind,known=met(k),n=sortsFound(k),low=k==='Sand lizard'?'lizard':lowName(k),x=X-85,dark=c=>Object.fromEntries(keys(P).map(a=>[a,c]));
 let pages=Math.ceil(keys(breeds).length/SORTTABS);
 for(let [e,name] of [[-1,'Earlier kinds'],[1,'More kinds']]){let u=e<0?x:x+151;frame(u,y,19,25,'g','d','h');for(let i=0;i<4;i++)rect(u+9+(e<0?i-2:1-i),y+12-i,1,1+i*2,'b');hit(name,u,y,19,25,()=>{sortPage=(sortPage+e+pages)%pages;chime(520)})}
 keys(breeds).forEach((b,i)=>{
 if(floor(i/SORTTABS)!==sortPage)return;
 let u=x+20+i%SORTTABS*26,w=25,on=b===k,name=met(b)?b==='Sand lizard'?'Lizard':b:'Mystery '+(i+1);frame(u,y,w,25,on?'#e1f3bc':'y',on?'j':'d',on?'m':'w');spr(b,u+w/2,y+12,1,false,met(b)?tints[b]||{}:dark('c'));
 hit(name+' kinds',u,y,w,25,()=>{sortKind=b;chime(520)})
 });
 sortIds(k).forEach((id,i)=>{
 let u=x+i%2*86,v=y+27+floor(i/2)*82,got=met(id),moon=got&&sortMoon(id),at=state.reserve?.homes[id]||0;
 frame(u,v,84,81,moon?'#dfe6ff':got?'w':'p',moon?'z':'d','g');petSprite({kind:id,coat:0},u+42,v+26,2,false,got?{}:dark(known?'D':'C'),false);
 if(got)redBadge(id,u+64,v+3);if(moon)spr('moon',u+12,v+11);
 let a=wrap(got?realName(id):'???',78);a.forEach((l,j)=>txt(l,u+42,v+(a.length>1?45:50)+j*11,got?'b':'c'));
 txt(got?at?'Released  ×'+at:'Tap for its facts':'Not found yet',u+42,v+69,got?'j':'c');
 hit(got?realName(id)+' facts':'Kind '+(i+1)+' not found',u,v,84,81,()=>got?openRed(id,'sorts'):notify(known?'Catch more '+plural(low,2)+' to find this kind':'Find this critter first'))
 });
 let v=y+192;frame(x,v,170,48,n>3?'#e1f3bc':'#fff1b2',n>3?'j':'e','w');
 txt(known?n+' of 4 kinds found':'Not found yet',X,v+6,'j');
 textBlock(!known?'Find your first one on the Wildlife map. Other kinds can turn up after that.':n>3?'You have found them all! Each one has its own story in the reserve.':'Catching more may bring another kind. All four earn '+SORTPAY+' coins.',X,v+18,158,'b','center',10);
 txt(isLoner(sortKind)?'These never pair in a tank.':'Pairs must be the same kind.',X,y+244,'c');
 btn('Wildlife map',x,y+255,112,25,()=>show('wild'),'green','leaf');btn('Done',X+29,y+255,56,25,dismiss,'gold')
}
let statusPage=0;
function statusView(){
 let y=hubBox(344,'Species status');txt('How each species is doing in real life',X,y,'c');
 let all=kinds.flatMap(k=>breeds[k]?sortIds(k):[k]),pages=Math.ceil(all.length/10);statusPage%=pages;
 all.slice(statusPage*10,statusPage*10+10).forEach((k,i)=>{
 let v=y+13+i*24,known=met(k),kin=!known&&baseOf(k)!==k&&met(baseOf(k));frame(X-85,v,170,23,known?'w':'p','d','g');
 petSprite({kind:k,coat:0},X-70,v+12,1,false,known?{}:Object.fromEntries(keys(P).map(c=>[c,'c'])),false);
 let name=known?callKind(k):kin?'Another '+(baseOf(k)==='Sand lizard'?'lizard':lowName(baseOf(k))):'???';txt(name,X-54,v+8,'b','left');let c=known?[redOf(k)[0],redOf(k)[0].replace('ly endangered',''),redList[k][0]].find(a=>tw(a)+tw(name)<=120)||redList[k][0]:'Not found yet',w=tw(c)+10;frame(X+81-w,v+5,w,13,known?redOf(k)[1]:'D','b','w',1);txt(c,X+81-round(w/2),v+8,'k');
 hit(k+' status',X-85,v,170,23,()=>openRed(k,'status'))
 });
 btn('Page '+(statusPage+1)+'/'+pages,X-85,y+255,170,24,()=>statusPage++,'gold')
}
// Where each critter lives: across, down, then how far it wanders.
const reserveSpots={Axolotl:[37,88,6],Frog:[31,80,13],Butterfly:[42,44,20],Hedgehog:[139,54,11],Firefly:[143,82,11],'Sand lizard':[90,46,13],Cricket:[84,84,16],Woodlouse:[111,72,7],Snail:[60,64,8],Ladybird:[66,40,9],Newt:[24,72,8],'Field mouse':[112,88,9],Toad:[52,90,7],Spider:[119,38,8],Gecko:[66,57,7],'Hermit crab':[80,94,7],Scorpion:[100,60,7],Earthworm:[97,75,6],'Moss sprite':[14,50,5],'Ember drake':[104,49,5],'Garden spider':[131,46,7],'Wasp spider':[73,82,9],'Zebra spider':[108,44,6],'Common lizard':[146,62,8],'Wall lizard':[84,50,7],'Green lizard':[98,42,8],'Small tortoiseshell':[56,38,18],'Large blue':[84,34,14],Swallowtail:[30,52,16],'Pool frog':[40,88,9],'Tree frog':[20,64,8],'Moor frog':[24,92,8],Stickleback:[34,84,6],Minnow:[30,87,7],Bullhead:[38,90,4],Perch:[27,85,7],'Crucian carp':[32,88,6],'Arctic char':[36,82,5],Eel:[42,91,4],'Shore crab':[73,95,5],'Beadlet anemone':[88,97,1],Shanny:[66,93,4],Starfish:[80,99,3],Lumpsucker:[59,96,3],Seahorse:[95,99,2],'Stag beetle':[124,62,6],'Hazel dormouse':[133,40,6],'Slow worm':[117,77,6],'Leopard slug':[106,45,6],'Dart frog':[72,57,5],'Leaf insect':[78,54,4],Chameleon:[66,53,4],'Giant millipede':[75,61,5],'Bearded dragon':[94,56,5],Jerboa:[87,63,7],'Desert beetle':[103,68,5],Tortoise:[80,50,5],'Ninespine stickleback':[29,82,6],'Greek stickleback':[39,86,5],'Brook stickleback':[33,90,5],'Swamp minnow':[26,88,6],'Fathead minnow':[37,82,6],'Blackside dace':[41,88,5],'Alpine bullhead':[31,92,4],'Mottled sculpin':[35,91,4],'Lez bullhead':[28,91,4],Ruffe:[30,83,5],'Yellow perch':[34,87,6],Asprete:[39,91,3],Tench:[29,89,5],Goldfish:[35,83,5],'Gengoro-buna':[31,86,6],'Brook trout':[38,84,5],'Windermere charr':[33,92,3],'Bull trout':[36,88,5],'American eel':[41,86,4],'Japanese eel':[27,90,3],'Longfin eel':[39,89,4],'Edible crab':[70,97,4],'Velvet crab':[77,95,4],'Sally Lightfoot':[83,93,3],'Snakelocks anemone':[86,96,1],'Dahlia anemone':[90,96,1],'Starlet anemone':[92,98,1],'Tompot blenny':[64,94,3],'Montagu\'s blenny':[68,92,3],'Butterfly blenny':[62,97,3],'Cushion star':[82,98,2],'Ochre star':[78,99,2],'Sunflower star':[75,98,2],'Pacific lumpsucker':[57,94,2],'Spiny lumpsucker':[61,98,2],'Smooth lumpsucker':[55,97,2],'Knysna seahorse':[93,100,2],'White\'s seahorse':[97,98,2],'Big-belly seahorse':[99,100,2]};
function reserveScene(y,star=null,since=0){
 let x=X-83,L=Object.fromEntries(notices.map(q=>[q.id,popLevel(q)])),sum=Object.values(L).reduce((a,b)=>a+b,0),night=clockPhase()==='Night',homes=state.reserve?.homes||{},r=rng(77);
 frame(x-2,y,170,106,'a','n','j');ctx.save();ctx.beginPath();ctx.rect(x,y+3,166,100);ctx.clip();y+=3;
 for(let i=0;i<30;i++)rect(x,y+i,166,1,i<8?'#8fd0e6':i<16?'#b2e2ea':i<23?'#d9eed2':'#f6e6b4');
 oval(x+132,y+12,8,8,'h');oval(x+132,y+12,6,6,'w');
 for(let i=0;i<3;i++){let u=x+(i*67+T*2)%200-20,v=y+8+i*5;oval(u,v,11,3,'w');oval(u+3,v-3,6,3,'w')}
 for(let i=0;i<10;i++)oval(x+i*19,y+31,16,8+r(5),i%2?'#7fb58a':'#93c396');
 let turf=sum<3?['#a9a262','#bdb573','#8f8a50']:sum<9?['#9bb656','#b2cb69','#7f9c47']:['#86c052','#a5d768','#69a544'];
 rect(x,y+28,166,72,turf[0]);for(let i=0;i<150;i++)rect(x+r(166),y+30+r(70),1+r(3),1,r(2)?turf[1]:turf[2]);
 for(let i=0;i<5;i++)if(sum>i*3)roundTree(x+[8,152,104,70,24][i],y+[37,38,33,32,33][i],[7,8,5,4,5][i],leafy1);else{rect(x+[8,152,104,70,24][i],y+[26,27,27,27,27][i],2,10,'#81443a');rect(x+[8,152,104,70,24][i]-2,y+28,3,1,'#81443a')}
 // A path winds through the middle.
 for(let i=0;i<166;i++){let v=y+66+round(sin(i/17)*3);rect(x+i,v,1,5,'#d9bf7a');rect(x+i,v+4,1,1,'#b9994f')}
 function bare(u,v,a,b,c='#a57f52'){oval(x+u,y+v,a,b,c);for(let j=0;j<4;j++)rect(x+u-a+4+j*5,y+v-1+j%2*3,3,1,'#7d5a3c')}
 function tuft(u,v,h,c){for(let q=-2;q<3;q++)line(x+u+q,y+v,x+u+q*1.6+sin(T*1.3+u)*.8,y+v-h+abs(q),c)}
 // Sandy bank
 if(!L.lizard)bare(90,46,15,6);else{oval(x+90,y+48,15+L.lizard*2,6+L.lizard,'#b9994f');oval(x+90,y+46,14+L.lizard*2,5+L.lizard,'#ecd08c');oval(x+87,y+45,8,3,'#f7e3a9');for(let j=0;j<L.lizard;j++){oval(x+79+j*11,y+50-j%2*7,4,3,'#77738c');oval(x+78+j*11,y+49-j%2*7,3,2,'#b5b1c0')}}
 if(L.lizard>1)for(let j=0;j<9;j++)rect(x+72+j*4,y+39-j%3,3,2,['#b99ad0','#8a6fa8','#d9b6e2'][j%3]);
 // Flower patch
 if(!L.butterfly)bare(42,50,18,7);for(let j=0;j<L.butterfly*8;j++){let u=22+r(42),v=44+r(16);rect(x+u,y+v,1,4,'j');bloom(x+u,y+v,['w','#ff9fb0','#ffd674','#d9a6ee'][j%4],1)}
 // Heath
 if(!L.spider)bare(119,40,13,4);else{oval(x+119,y+41,12+L.spider*2,4,'#5d7443');for(let j=0;j<8+L.spider*10;j++)rect(x+106+(j*17)%28,y+36+(j*7)%7,2,2,['#9a62b0','#d9a0dc','#b47ec6'][j%3]);if(L.spider>1)spr('branch',x+130,y+35)}
 // Haven
 if(!L.hedgehog){bare(133,54,15,6);rect(x+129,y+46,8,6,'#81443a');oval(x+133,y+46,4,2,'#da8346')}else{
 for(let j=0;j<8+L.hedgehog*9;j++)rect(x+114+r(38),y+50+r(12),3,2,['#c9672f','#eb9a3e','#8a4a30'][j%3]);spr('log',x+138,y+53,2);
 if(L.hedgehog>1)for(let j=0;j<4;j++)grove(x+120+j*12,y+47,6,j+90)}
 // Frog pond
 if(!L.frog){bare(31,82,20,8,'#8f6e48');oval(x+31,y+83,6,2,'#5d8f94')}else{let a=15+L.frog*3;oval(x+31,y+83,a+2,7+L.frog,'#c9b071');oval(x+31,y+83,a,6+L.frog,'#2d7c9f');oval(x+30,y+82,a-3,4+L.frog,'#48b0cc');for(let j=0;j<4;j++)ripple(x+18+j*7,y+79+j%3*3,4,j);
 if(L.frog>1)for(let [a,b] of [[20,85],[43,81]]){oval(x+a,y+b,4,2,'#3d8a48');rect(x+a-3,y+b-1,4,1,'m')}if(L.frog>2){spr('lily',x+39,y+86);for(let j=0;j<5;j++)tuft(8+j*3,82+j%2*4,13,j%2?'j':'l')}}
 // Long grass
 if(!L.cricket)bare(84,87,16,6);for(let j=0;j<L.cricket*7;j++)tuft(67+(j*11)%38,84+(j*7)%13,7+j%4*2,['l','j','#c6b84f'][j%3]);
 // Glow marsh
 if(!L.glow)bare(138,86,17,7,'#8d7350');else{for(let j=0;j<2+L.glow*2;j++){let u=122+(j*13)%34,v=80+(j*7)%14;oval(x+u,y+v+1,5,2,'n');oval(x+u,y+v,5,2,'l');rect(x+u-2,y+v-1,3,1,'m')}
 for(let j=0;j<L.glow*3;j++)tuft(121+(j*17)%37,92-(j*5)%12,12,'j');if(L.glow>1)spr('shroom',x+153,y+88)}
 if(night)alpha(.42,()=>rect(x,y,166,100,'#141b4d'));
 // Everyone who has been released. The newest arrival hops in along the path.
 let seen=[];for(let k of [...kinds,...breedNames])if(homes[k])for(let j=0;j<(noticeFor(k)?min(1+min(1,popLevel(noticeFor(k))),homes[k])+worksOf(noticeFor(k)):1);j++){
 if(star&&idOf(star.p)===k&&!j&&homes[k]<2)continue;
 let [u,v,w]=reserveSpots[k],a=T*(.22+.05*j)+(kinds.indexOf(baseOf(k))+breedOf(k)*.7)*2.1+j*3.1,fly=['Butterfly','Firefly','Ladybird'].includes(baseOf(k));
 let low=[0,6,-5,9,-2,4][j%6],side=[0,3,-4,-13,12,-8][j%6];seen.push([v+low,{kind:k,coat:0,seed:j*3},x+clamp(u+side+round(sin(a)*w),8,158),y+v+low+(fly?round(sin(a*5)*4)-4:['Frog','Cricket'].includes(baseOf(k))?-round(max(0,sin(a*9))*4):0),cos(a)<0])
 }
 seen.sort((a,b)=>a[0]-b[0]).forEach(([,p,u,v,flip])=>{if(!['Butterfly','Firefly','Ladybird'].includes(baseOf(p.kind)))alpha(.3,()=>oval(u,v+6,7,2,'k'));petSprite(p,u,v,1,flip,{},false)});
 if(star){let q=min(1,(T-since)/2.6),u=x+4+q*79,v=y+68-abs(round(sin(q*15.7)*9));alpha(.3,()=>oval(u,y+79,14,3,'k'));petSprite(star.p,u,v,2,false,{},false);if(q===1)for(let j=0;j<3;j++)spr('heart',u-16+j*16,v-20-round((T*9+j*5)%10))}
 ctx.restore()
}
function popMeter(q,y){
 let n=popLevel(q);txt('In the reserve:  '+popNames[n],X,y,n===3?'j':n?'c':'r');
 for(let j=0;j<q.need;j++){let w=floor(150/q.need),x=X-75+j*w;frame(x,y+11,w-1,11,j<popOf(q)?popColours[n]:'D','b','w',1)}
}
function giftText(q){return q.coins?q.coins+' coins':decor[q.gift][0]}
function reserveView(){
 let y=hubBox(state.reserve?344:336,'Nature reserve'),r=state.reserve,total=Object.values(r?.homes||{}).reduce((a,b)=>a+b,0);
 reserveScene(y);
 if(!r){
 txt('A quiet place that needs help',X,y+113,'j');
 textBlock('Raise a critter to a healthy adult and look after it for 3 days. Then open its profile and tap Bond and release.',X,y+130,158,'b');
 frame(X-85,y+182,170,54,'w','d','g');textBlock('Your first release opens the reserve. The warden will then pin nine notices for species that need a hand.',X,y+190,154,'c')
 }else{
 txt(total+(total===1?' critter lives':' critters live')+' here  /  '+pins.filter(noticeDone).length+' of '+pins.length+' thriving',X,y+110,'c');
 let next=followed();
 pins.forEach((q,i)=>{
 let u=X-85+i%2*86,v=y+121+floor(i/2)*32,n=popLevel(q),known=met(q.kind);
 frame(u,v,84,31,n===3?'#e1f3bc':'w',q===next?'r':n===3?'j':'d','g');petSprite({kind:q.kind,coat:0},u+14,v+12,1,false,known?{}:Object.fromEntries(keys(P).map(c=>[c,'c'])),false);
 txt(known?plural(q.kind,2).replace(/^./,a=>a.toUpperCase()).replace('Sand lizards','Lizards'):'???',u+54,v+4,'b');txt(popNames[n],u+54,v+13,n===3?'j':n?'c':'r');
 for(let j=0;j<q.need;j++){let w=floor(72/q.need);rect(u+6+j*w,v+23,w-1,5,'b');rect(u+7+j*w,v+24,w-3,3,j<popOf(q)?popColours[n]:'D')}
 hit(q.title,u,v,84,31,()=>openNotice(q))
 });
 let both=partyOpen();btn(scene==='valley'?'Back':'Walk',X+1,y+249,both?41:84,31,()=>scene==='valley'?dismiss():visitReserve(),'green',both?'':'leaf');hits.at(-1).label=scene==='valley'?'Back to the reserve':'Walk round the reserve';if(both){btn('Party',X+44,y+249,41,31,openParty,partyHeld()?'gold':'green');hits.at(-1).label='Go to the valley party'}
 }
 if(!r)btn('Map',X-85,y+243,170,27,()=>show('wild'),'green','map')
}
function noticeView(){
 let q=pins.find(a=>a.id===noticeID),y=modalBox(322,noticeTitle(q)),done=noticeDone(q),a=candidate(q),known=met(q.kind);
 frame(X-85,y,170,56,'w','d','g');frame(X-81,y+4,50,48,'#d6eed8','j','w');petSprite({kind:q.kind,coat:0},X-56,y+27,2,false,known?{}:Object.fromEntries(keys(P).map(c=>[c,'b'])),false);
 {let a=wrap(done?'All done. Thank you!':'Release '+q.need+' '+(known?groupOf(q,q.need)+anyKind(q):'of them'),104),two=a.length>1;a.forEach((l,j)=>txt(l,X+27,y+(two?4:8)+j*10,'j'));txt('Real life',X+27,y+(two?25:23),'c')}
 {let s=known?redOf(q.kind)[0]:'Not found yet',w=tw(s)+12;frame(X+27-round(w/2),y+33,w,15,known?redOf(q.kind)[1]:'D','b','w',1);txt(s,X+27,y+37,'k');if(known)hit('Red List status',X-24,y+20,106,32,()=>openRed(q.kind))}
 popMeter(q,y+63);
 if(state.reserve){frame(X+65,y+58,20,14,'w','j','m',1);[[0,6],[2,5],[4,5],[6,3],[8,3],[10,0]].forEach(([a,b])=>rect(X+69+a,y+61+b,2,2,'j'));hit('Population graph',X+58,y+55,28,30,()=>openHistory(q))}
 if(q.own){
 frame(X-85,y+92,170,95,known?'#e1f3bc':'w',known?'j':'d','m');
 textBlock(known?'Any healthy adult counts, whichever home it leaves from.':'A rare kind of '+lowName(baseOf(q.kind))+'. '+(met(baseOf(q.kind))?'Your next catch may be one.':'Find your first '+lowName(baseOf(q.kind))+' and your traps may bring one.'),X,y+100,156,'j');
 if(known)textBlock(a?petName(a.p)+' lives in '+bayName(a.i).toLowerCase()+'. '+(canLeave(a.p)?'Ready to go!':'It can go once it is grown and has been here for 3 days.'):'Only the same kind can pair up, so two of them could raise more.',X,y+134,156,'b')
 }else{
 txt(done?'It left from a home like this':a?petName(a.p)+' in '+bayName(a.i).toLowerCase():'The home it must leave from',X,y+93,'c');
 let rows=a?releaseRows(q,a.t,a.p):[...q.rows(stats(newTank(now())),{chores:[]}).map(([s,,g,l])=>[s,null,g,l]),['Health',null,70]];
 rows.forEach((row,i)=>{let [s,n,goal,low]=row,ok=n!=null&&rowMet(row),v=y+104+i*21;frame(X-85,v,170,20,ok?'#e1f3bc':'w',ok?'j':'d',ok?'m':'g');txt(s,X-76,v+6,'b','left');txt((n==null?'':n+' / ')+(low?goal?'max '+goal:'none':goal),X+76,v+6,ok?'j':'c','right')})
 }
 frame(X-85,y+191,170,23,'#fff1b2','e','w');spr(q.coins?'coin':decor[q.gift][2],X-71,y+202);txt((done?'Earned:  ':'Reward:  ')+giftText(q),X+6,y+198,'b');
 if(done)btn('It is thriving!',X-85,y+218,170,29,openReserve,'green','heart');
 else if(!a)btn(known?'Find '+oneKind(q.kind):'Search the wild',X-85,y+218,170,29,()=>show('wild'),'green','map');
 else{let go=canLeave(a.p);btn(go?'Release '+petName(a.p):'Visit '+petName(a.p),X-85,y+218,170,29,()=>{state.current=a.i;if(a.t.pet!==a.p)swapPair(a.t);if(go){scene='home';show('letgo')}else changeView('home',a.i)},'green',go?'heart':'leaf')}
 let on=followed()===q;btn(done?'Complete':on?'Following':'Follow',X-85,y+251,84,25,()=>{if(done||!state.reserve)return notify(done?'This notice is complete':'Release a critter to open the reserve');state.reserve.follow=q.id;save()},done||on&&state.reserve?'off':'gold');
 btn('Reserve',X+1,y+251,84,25,openReserve,'gold')
}
// How each group is doing, side by side. Every graph shares one status scale and the same dates.
let historyID='frog',historyAt=null,historyAll=true;
function openHistory(q){historyID=q.id;historyAt=null;historyAll=true;show('history')}
function historySpan(all=true,q=null){let to=now(),from=min((q?storyFrom(q):state.reserve.at)-4*DAY,to-10*DAY);return [all?from:max(from,to-30*DAY),to]}
// Give it a story ({list,line,lone}) to draw something other than a critter, such as a rare plant.
function popGraph(q,x,y,w,h,[from,to],big=false,own=null){
 let list=own?own.list:storyEvents(q),start=own?0:storyFrom(q),at=i=>from+(to-from)*i/(w-1),up=v=>y+h-2-round(v/6*(h-3)),px=t=>x+round((t-from)/(to-from)*(w-1)),line=own?.line||(t=>storyAt(q,t,list,start)),lone=own?.lone||(t=>storyAlone(q,t,start));
 for(let i=0;i<6;i++){let a=round(h*(5-i)/6),b=round(h*(6-i)/6);rect(x,y+a,w,b-a,storyTints[i]);if(i<5)rect(x,y+a,w,1,'#fff9dc')}
 if(big){
 // Short names sit in whichever end of their band the lines leave clear.
 let ys=Array.from({length:w},(_,i)=>[up(line(at(i))),up(lone(at(i)))]);
 storyNames.forEach((s,i)=>{
 if(!i)s='Critical';let n=tw(s),a=round(h*(5-i)/6)+5,spots=[3,w-n-3,round((w-n)/2),round((w-n)/4),round((w-n)*3/4)],hits=u=>ys.slice(max(0,u-3),u+n+3).filter(p=>p.some(b=>b>y+a-3&&b<y+a+9)).length;
 let u=spots.reduce((b,c)=>hits(c)<hits(b)?c:b);if(hits(u)<n/3)txt(s,x+u,y+a,'c','left')
 });
 for(let i=0;i<w;i+=5)rect(x+i,up(lone(at(i))),3,1,'A')
 }
 let last=up(line(from));
 for(let i=0;i<w;i++){let v=up(line(at(i)));rect(x+i,min(v,last),1,abs(v-last)+(big?2:1),'j');last=v}
 for(let e of list){if(e.at<from)continue;let u=min(x+w-3,max(x+2,px(e.at))),v=up(line(e.at));if(big)popMark(u,v,!!e.work,e.week,e.count);else if(!e.count)rect(u-1,v-1,3,3,e.week?'r':e.work?'z':'j')}
 return {px,up,at,list,line,lone}
}
function popMark(u,v,work,week,count){
 if(count){oval(u,v,3,3,'w');oval(u,v,2,2,'c');rect(u-1,v-1,3,3,'g')}
 else if(week){for(let i=0;i<5;i++)rect(u-[3,4,4,3,2][i],v-3+i,[7,9,9,7,5][i],1,'w');rect(u-1,v+2,3,2,'w');rect(u-2,v-2,2,1,'r');rect(u+1,v-2,2,1,'r');rect(u-3,v-1,7,1,'r');rect(u-2,v,5,1,'r');rect(u-1,v+1,3,1,'r');dot(u,v+2,'r');dot(u-2,v-1,'i')}
 else if(work){rect(u-3,v-3,7,7,'w');rect(u-2,v-2,5,5,'z');rect(u-1,v-1,3,3,'q')}
 else{for(let j=-4;j<5;j++)rect(u-4+abs(j),v+j,9-2*abs(j),1,'w');for(let j=-3;j<4;j++)rect(u-3+abs(j),v+j,7-2*abs(j),1,'j');rect(u,v-1,1,3,'m')}
}
let trendPage=0;
function trendsView(){
 let y=hubBox(336,'Your story so far');if(!state.reserve)return openReserve();
 let span=historySpan(),pages=Math.ceil(groups.length/6),n=now();trendPage%=pages;txt('Real life so far, then your story',X,y,'j');
 groups.slice(trendPage*6,trendPage*6+6).forEach((q,i)=>{
 let v=y+13+i*36,known=met(q.kind),b=storyBand(storyAt(q,n));
 frame(X-85,v,170,35,'w','d','g');petSprite({kind:q.kind,coat:0},X-71,v+16,1,false,known?{}:Object.fromEntries(keys(P).map(c=>[c,'c'])),false);
 let a=wrap(known?groupName(q):'???',76),two=a.length>1;a.forEach((l,j)=>txt(l,X-57,v+(two?3:8)+j*10,'b','left'));if(known)txt(b?storyNames[b]:'Critical',X-57,v+(two?24:20),storyInks[b],'left');
 if(known){popGraph(q,X+22,v+4,58,26,span);hit(groupName(q)+' graph',X-85,v,170,35,()=>openHistory(q))}else txt('Not found yet',X+50,v+13,'c')
 });
 btn('Page '+(trendPage+1)+'/'+pages,X-85,y+231,170,23,()=>trendPage++,'gold');
 txt('Game numbers, not real counts',X,y+260,'c')
}
const groupName=q=>plural(callKind(q.kind),2).replace(/^./,a=>a.toUpperCase());
function historyView(){
 let q=groups.find(a=>a.id===historyID);if(!state.reserve)return openReserve();
 let n=now(),y=modalBox(344,met(q.kind)?groupName(q):'Mystery critters'),long=n-storyFrom(q)>28*DAY,span=historySpan(historyAll||!long,q),known=met(q.kind),band=storyBand(storyAt(q,n)),real=redList[q.kind][0];
 petSprite({kind:q.kind,coat:0},X-72,y+8,1,false,known?{}:Object.fromEntries(keys(P).map(c=>[c,'b'])),false);
 txt('In your story:',X-57,y+1,'c','left');txt(storyNames[band],X-57,y+12,storyInks[band],'left');
 if(long){btn(historyAll?'All time':'30 days',X+34,y,51,20,()=>{historyAll=!historyAll;historyAt=null},'gold');hits.at(-1).label='Change dates'}
 let gx=X-84,gy=y+26,w=168,h=102;frame(gx-1,gy-1,w+2,h+3,'w','d','g',1);
 let {px,up,list,line,lone}=popGraph(q,gx,gy,w,h,span,true),when=historyAt==null?n:clamp(historyAt,span[0],span[1]),u=px(when),v=up(line(when));
 for(let i=0;i<h;i+=4)rect(u,gy+i,1,2,'b');box(u-3,v-3,7,7,'k',2);box(u-2,v-2,5,5,'y',1);
 // A tap reads that day, or the nearest release under the finger.
 hit('Population graph. Tap to read a day',gx,gy,w,h,a=>{if(a==null)return;let near=list.filter(e=>e.at>=span[0]).sort((b,c)=>abs(px(b.at)-a)-abs(px(c.at)-a))[0];historyAt=near&&abs(px(near.at)-a)<6?near.at:span[0]+(span[1]-span[0])*clamp((a-gx)/(w-1),0,1);if(historyAt>n-HR&&!list.some(e=>e.at===historyAt))historyAt=null});
 let day=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short'}),done=worksOf(q),left=q.need-popOf(q),level=popLevel(q);
 let weekly=list.some(e=>e.week),counted=list.some(e=>e.count),marks=43+(level===3?39:0)+(weekly?41:0)+(counted?46:0),full=marks>95;
 txt(day(span[0]),X-84,y+(full?131:133),'c','left');txt('Today',X+84,y+(full?131:133),'c','right');
 // Marks are named between the dates, lines below them. Many marks take a row of their own.
 let lx=0,ly=y+(full?143:136),key=(name,draw,n)=>{draw(lx,ly);txt(name,lx+n,ly-3,'b','left');lx+=n+tw(name)+9};
 lx=X-round(marks/2);key('Release',(u,v)=>popMark(u+3,v,false),10);if(level===3)key('Work',(u,v)=>popMark(u+3,v,true),10);if(weekly)key('Week',(u,v)=>popMark(u+3,v,false,true),11);if(counted)key('Survey',(u,v)=>popMark(u+3,v,false,false,true),10);
 lx=X-61;ly=y+(full?152:149);key('With you',(u,v)=>rect(u,v,10,2,'j'),13);key('Without you',(u,v)=>{for(let i=0;i<3;i++)rect(u+i*4,v,3,1,'A')},14);
 let e=historyAt==null?null:list.find(a=>a.at===historyAt),pop=round(populationAt(q,when,breeds[q.kind]?storyEvents(q):undefined)),b=storyBand(line(when)),c=storyBand(lone(when)),f=e?.go&&(state.friends||[]).find(a=>idOf(a)===q.kind&&floor(a.at)===e.at);
 frame(X-62,y+159,124,55,'w','d','g');txt(historyAt==null?'Today':new Date(when).toLocaleDateString('en-GB'),X,y+164,'c');
 txt(e?.week?'A Nature Week helped them':e?.count?'Your survey helped a little':e?.work?'Habitat work '+e.work+' of '+workCosts.length:e?(f?.name||oneKind(callKind(q.kind)).replace(/^a/,'A'))+' joined them':'About '+pop+' in your reserve',X,y+176,'j');
 txt('With you:  '+(b?storyNames[b]:'Critical'),X,y+188,storyInks[b]);txt('Without:  '+(c?storyNames[c]:'Critical'),X,y+200,storyInks[c]);
 let step=d=>{let a=when,stops=[...list.filter(e=>e.at>=span[0]).map(e=>e.at),n],k=d<0?stops.filter(b=>b<a-1).at(-1):stops.find(b=>b>a+1);if(k==null)return notify(d<0?'Nothing earlier on this graph':'This is today');historyAt=k===n?null:k};
 for(let d of [-1,1]){let u=d<0?X-85:X+64,label=d<0?'Earlier':'Later';btn('',u,y+159,21,55,()=>step(d),'gold');hits.at(-1).label=label;for(let j=0;j<5;j++)rect(u+(d<0?8+j:12-j),y+186-j,1,1+2*j,'b')}
 txt(real==='NE'?'Not assessed, so it starts halfway.':real==='DD'?'Too little is known, so it starts halfway.':'Real life now:  '+redLevels[real][0],X,y+219,'b');txt('After that it is a story, not real counts.',X,y+231,'c');
 let work=workNames[q.id],cost=workCosts[done],here=state.tanks.findIndex(t=>residents(t).some(p=>idOf(p)===q.kind));
 if(level<3)btn('Release '+left+' more '+(q.free?'to start work':'to thrive'),X-85,y+243,170,29,()=>{if(!q.free||q.own)return openNotice(q);if(here<0)return show('wild');changeView('home',here)},'green','leaf');
 else if(done<workCosts.length)btn(work+'  '+(done+1)+'/'+workCosts.length,X-85,y+243,170,29,()=>{if(state.coins<cost)return notify('Need '+(cost-state.coins)+' more coins');ask(work+' for '+cost+' coins? The '+plural(callKind(q.kind),2)+' will have room to raise more young.',()=>{doWork(q);show('history')})},state.coins<cost?'off':'green','',cost);
 else btn('Home complete!',X-85,y+243,170,29,openReserve,'green','heart');
 btn('All graphs',X-85,y+276,84,25,()=>{trendPage=floor(groups.indexOf(q)/6);show('trends')},'gold');btn('Real life',X+1,y+276,84,25,()=>openRed(q.kind),'gold')
}
// What a release does, shown on the graph of its own kind. Opened after a release, and from the help book for the kind helped last.
let liftID='';
function openLift(k){let q=groupFor(k||'')||groups.filter(q=>state.reserve?.homes[q.kind]).sort((a,b)=>storyEvents(b).at(-1).at-storyEvents(a).at(-1).at)[0];if(!q)return state.reserve?show('trends'):notify('Release an adult first');liftID=q.id;show('lifted')}
function liftView(){
 let q=groups.find(a=>a.id===liftID);if(!q||!state.reserve)return dismiss();
 let n=now(),y=modalBox(338,'You are helping!'),x=X-85,to=n+30*DAY,from=min(storyFrom(q)-6*DAY,n-12*DAY),gx=X-84,gy=y+27,w=168,h=92,who=plural(callKind(q.kind),2),key=(u,v,name,draw)=>{draw(u,v);txt(name,u+15,v-3,'b','left')};
 textBlock('Every one you release lifts the '+who+' in your story.',X,y,164,'b');
 frame(gx-1,gy-1,w+2,h+3,'w','d','g',1);let {px,up,line}=popGraph(q,gx,gy,w,h,[from,to],true),u=px(n);
 // Everything after today has not happened yet, so it is pale.
 alpha(.45,()=>rect(u+1,gy,gx+w-u-1,h,'w'));for(let i=0;i<h;i+=4)rect(u,gy+i,1,2,'b');let v=up(line(n));box(u-3,v-3,7,7,'k',2);box(u-2,v-2,5,5,'y',1);
 txt(new Date(from).toLocaleDateString('en-GB',{day:'numeric',month:'short'}),gx,y+123,'c','left');txt('Today',clamp(u,X-30,X+30),y+123,'b');txt('In a month',gx+w,y+123,'c','right');
 frame(x,y+136,170,42,'w','d','g');key(x+9,y+146,'With you',(a,b)=>rect(a,b,11,2,'j'));key(x+87,y+146,'Without you',(a,b)=>{for(let i=0;i<3;i++)rect(a+i*4,b,3,1,'A')});key(x+9,y+165,'A release',(a,b)=>popMark(a+5,b,false));key(x+87,y+165,'Today',(a,b)=>{box(a+2,b-3,7,7,'k',2);box(a+3,b-2,5,5,'y',1)});
 textBlock('It keeps going up for weeks, as young ones are born. Come back and watch it change.',X,y+185,164,'b');
 txt('It is a story, not a real count.',X,y+222,'c');
 btn('Open the full graph',x,y+236,170,28,()=>openHistory(q),'green','graphIcon');btn('All graphs',x,y+269,84,26,()=>{trendPage=floor(groups.indexOf(q)/6);show('trends')},'gold');btn('Done',X+1,y+269,84,26,()=>hasBack()?goBack():dismiss(),'gold')
}
// Good news from the story, four species at a time.
function betterView(){
 let y=modalBox(105+better.length*46,'Good news!'),pay=better.reduce((n,a)=>n+(a[2]-a[1])*STORYPAY,0);txt('In your story, thanks to you:',X,y+1,'c');
 better.forEach(([k,a,b],i)=>{
 let v=y+15+i*46,q=groupFor(k);frame(X-85,v,170,44,'#e1f3bc','j','w');petSprite({kind:k,coat:0},X-66,v+21,1,false,{},false);
 txt(groupName(q),X+16,v+5,'b');txt(a?storyNames[a]:'Critical',X+16,v+17,storyInks[a]);txt(storyNames[b],X+16,v+29,'j');trendMark('up',X+16-round(tw(storyNames[b])/2)-13,v+29);
 hit(groupName(q)+' story',X-85,v,170,44,()=>openHistory(q))
 });
 let v=y+17+better.length*46;spr('coin',X-round(tw('+'+pay+' coins')/2)-8,v+4);txt('+'+pay+' coins',X+4,v,'j');
 btn('Nature reserve',X-85,v+15,112,30,visitReserve,'green','leaf');btn('Done',X+29,v+15,56,30,dismiss,'gold')
}
function friendsView(){
 let list=state.friends||[],pages=max(1,Math.ceil(list.length/3)),y=hubBox(308,'Old friends');friendPage%=pages;
 if(!list.length)textBlock('When a critter returns to the wild, its page stays here for good.',X,y+80,146);
 list.slice(friendPage*3,friendPage*3+3).forEach((f,i)=>{
 let v=y+i*70;frame(X-85,v,170,67,f.moonlit?'#dfe6ff':'w',f.moonlit?'z':'d','g');petSprite(f,X-58,v+28,2);starRow(f,X-58,v+56);
 txt(f.name,X+26,v+8,'j');txt(within((f.moonlit?'Moonlit ':'')+kindOf(f),kindOf(f),112),X+26,v+21,'b');txt(f.days+(f.days===1?' day':' days')+' / '+f.trait,X+26,v+34,'c');
 txt(f.gift?'Left a '+f.gift.toLowerCase():'Set free',X+26,v+47,'c');
 // Its pictures from the wild, out of three.
 let pics=f.news?newsOf(f).filter(q=>!q.new).length:0;if(pics){spr('wildPic',X+76,v+11);for(let j=0;j<3;j++)rect(X+71+j*4,v+18,3,2,j<pics?'j':'p')}hit('News of '+f.name,X-85,v,170,67,()=>newsAlbum(f))
 });
 if(pages>1)btn('Page '+(friendPage+1)+'/'+pages,X+27,y+215,58,28,()=>friendPage=(friendPage+1)%pages,'gold');
 let w=pages>1?55:84;btn(pages>1?'Trees':'Family trees',X-85,y+215,w,28,openFamilies,'gold',pages>1?'':'familyTree');hits.at(-1).label='Family trees';btn(pages>1?'News':'Pictures',X-84+w,y+215,pages>1?54:85,28,()=>newsAlbum(),'green',pages>1?'':'wildPic');hits.at(-1).label='News from the wild';if(introOpen('post')&&newsWaiting().length)callMark(X-88+w*2,y+213)
}
