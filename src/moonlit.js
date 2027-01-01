// Moonlit critters, the album, statues and the night sky.
function moonCount(s=state){return s.moon?.got.length||0}
function moonOpen(id,s=state){return moonCount(s)>=moonTiers.find(q=>q[1]===id)[0]}
// miss counts wild catches since the last Moonlit one. Players from before the count keep up to 40 of theirs, if none was Moonlit.
function newMoon(s){return {miss:Object.values(s.log||{}).some(e=>e.moonlit)?0:min(40,Object.values(s.wild?.tally||{}).reduce((a,b)=>a+b,0)),got:[],news:[]}}
function moonBook(){return state.moon??=newMoon(state)}
// One in fifty for the first twenty catches without one, then a point more for every catch until it happens.
function moonChance(){return min(1,MOONLIT+max(0,(state.moon?.miss||0)-MOONWAIT+1)*.01)}
function validMoon(s){
 const m=s.moon,list=(a,ok)=>Array.isArray(a)&&a.every(ok)&&new Set(a).size===a.length;
 return m==null||typeof m==='object'&&Number.isSafeInteger(m.miss)&&m.miss>=0&&list(m.got,k=>kinds.includes(k))&&(m.face==null||typeof m.face==='object'&&!Array.isArray(m.face)&&Object.entries(m.face).every(([k,id])=>!!breeds[k]?.includes(id)))&&list(m.news,k=>kinds.includes(k)||moonTiers.some(q=>q[1]===k))
}
// The kind that was first found Moonlit stands for its species in the album, on its card and as its statue.
function moonFace(k){return state.moon?.face?.[k]||(!breeds[k]||sortMoon(k)?k:breeds[k].find(sortMoon)||k)}
// Pays for every Moonlit species that has not been rewarded yet, however it was found.
function moonRewards(){
 if(practice)return;
 for(let k of kinds)if(state.log?.[k]?.moonlit&&!state.moon?.got.includes(k)){
 let m=moonBook(),id=moonFace(k);if(id!==k)(m.face??={})[k]=id;m.got.push(k);m.news.push(k);state.coins+=MOONGIFT;gain('moon',1,{kind:k,...(breedOf(id)&&{breed:breedOf(id)}),coat:0,moonlit:true});
 let q=moonTiers.find(a=>a[0]===m.got.length);if(q&&!(q[1]==='goldmoon'&&tierDone(q)&&state.decor?.owned?.includes(q[1]))){m.news.push(q[1]);if(decor[q[1]])unlockDecor(q[1])}
 }
}
function moonOdds(a,b,luck=.5+average(a,b,4)*.1){return min(.6,MOONKIN[!!a.moonlit+!!b.moonlit]*luck)}
function moonlight(l,top){
 ctx.save();ctx.beginPath();ctx.rect(l,top,160,128);ctx.clip();
 for(let [w,a] of [[58,.07],[40,.09],[22,.11]])alpha(a+.015*sin(T*.8),()=>{for(let j=0;j<112;j++)rect(round(l+126-j*.52-w*(.5+j/220)),top+j,round(w*(1+j/110)),1,'#cfdcff')});
 alpha(.16,()=>{oval(l+66,top+108,54,13,'#cfdcff');oval(l+66,top+108,34,8,'#f4fbff')});
 for(let i=0;i<13;i++){let f=(T*(.03+i%4*.008)+i*.137)%1,x=l+8+(i*41)%146+round(sin(T*.6+i)*5),y=top+122-round(f*118),b=sin(f*Math.PI);alpha(b*(.6+.4*sin(T*3+i*2)),()=>{rect(x,y,1,1,'w');if(i%3===0){rect(x-1,y,3,1,'x');rect(x,y-1,1,3,'x');dot(x,y,'w')}})}
 ctx.restore()
}
let colourPage=0,findID=0;
// What Moonlit means, how to find one and what it does. The numbers come from the rules themselves.
let moonFrom='';
// The word Moonlit opens its page wherever a critter's details show it.
function moonLink(x,y){rect(x-40,y+13,80,1,'s');hit('About Moonlit',x-55,y,110,15,()=>openMoon())}
function openMoon(from=panel){if(from!=='moonalbum'||albumFrom!=='moonlit')moonFrom=from==='moonlit'?'':from;show('moonlit')}
// The album shows every species, its statue, and the rewards for finding more.
let albumFrom='',albumPick='',skyPick=0,giftAt=0;
// The longest form of the name that fits beside the picture.
const moonName=id=>['Moonlit '+callKind(id),callKind(id),callKind(id).split(' ')[0]].find(s=>tw(s)<=82)||baseOf(id);
function openAlbum(from=panel,pick=''){
 if(from==='moonlit'&&moonFrom==='moonalbum')return show('moonalbum');
 if(from!=='moonalbum')albumFrom=from;albumPick=pick||moonBook().got.at(-1)||'';albumWet=albumSide(albumPick);show('moonalbum')
}
function moonAt(k){return (state.interior?.rooms||[]).findIndex(r=>r.items.some(a=>a.k===k))}
// Takes a statue or the telescope to the shop floor, ready to be dragged into place.
function placeMoon(k){
 let why=menuShut('Floor');if(why)return notify(why);dismiss();
 if(scene!=='floor'||!roomNow())openFloor();
 let at=moonAt(k);if(at>=0){roomID=at;return}
 placePiece(k)
}
function nightBox(x,y,w,h){
 frame(x,y,w,h,'a','n','z');rect(x+3,y+3,w-6,h-7,'#1c1f4d');
 for(let i=0;i<w*h/330;i++)if(sin(T*2+i)>-.5)dot(x+5+(i*47)%(w-10),y+5+(i*29)%(h-12),i%4?'x':'w')
}
let albumWet=false,bloomUntil=-1;
// Moonflowers, the moon pool and the golden moon put themselves up. This goes to where they show, and opens the flowers for a while.
function seeDecor(k){
 if(k!=='goldmoon'&&!tank())return notify('Start with a tank');
 let s=design(),up=!fitted(k);if(up){s.placed.push(k);save()}
 dismiss();if(k==='goldmoon')return visitCounter();
 if(scene!=='home')changeView('home');bloomUntil=T+12;
 notify(k==='moonpool'?tank().cells.some(a=>['pond','dish'].includes(a.o)&&a.w)?'The water shines here':'Fill a pond or a dish to see it':'They open like this after dark')
}
// The album has a page for land, one for water, and one for critters from far away once there are trips.
const albumSide=k=>farHome(k)?2:+isFish(k),albumNext=()=>{let n=(+albumWet+1)%3;return n===2&&!tripsOpen()&&!moonBook().got.some(farHome)?0:n};
function albumView(){
 let y=hubBox(335,'Moonlit album'),x=X-85,m=moonBook(),next=moonTiers.find(q=>!tierDone(q)),pick=albumPick||next?.[1]||'goldmoon';
 txt(m.got.length+' of '+kinds.length+' found',x+2,y+1,'j','left');txt('Next catch  '+round(moonChance()*100)+'%',X+83,y+1,'c','right');hit('About Moonlit',X+5,y-4,80,17,()=>openMoon());
 kinds.filter(k=>albumSide(k)===+albumWet).forEach((k,i)=>{
 // Seven across. The last row keeps three places, and then the two buttons.
 let u=x+1+i%7*24,v=y+13+floor(i/7)*28,has=m.got.includes(k),on=pick===k;
 frame(u,v,24,28,has?'#2b2f66':on?'y':'w',on?'g':has?'z':'d',has?'#7f8fdc':'g');
 if(has)petSprite({kind:moonFace(k),coat:0,moonlit:true,seed:i},u+12,v+14,1,false,{},false);else spr(k,u+12,v+14,1,false,Object.fromEntries(keys(P).map(c=>[c,state.known.includes(k)?'C':'D'])));
 hit('Moonlit '+k,u,v,24,28,()=>albumPick=k)
 });
 {let u=x+75,v=y+97,to=albumNext(),other=kinds.filter(k=>albumSide(k)===to);btn(['Land  ','Water  ','Far  '][to]+other.filter(k=>m.got.includes(k)).length+'/'+other.length,u,v+1,65,26,()=>{albumWet=to;albumPick=''},'gold');hits.at(-1).label=['Land critters','Water critters','Critters from far away'][to]}
 {let u=x+141,v=y+97;frame(u,v,28,28,'c','b','e');spr('moon',u+10,v+14);txt('?',u+20,v+10,'w');hit('What Moonlit means',u,v,28,28,()=>openMoon())}
 // The chosen species or reward.
 let q=moonTiers.find(a=>a[1]===pick),v=y+128;frame(x,v,170,50,'w','d','g');
 if(q){
 let has=tierDone(q),left=q[0]-m.got.length;oval(x+22,v+24,17,17,has?'#2b2f66':'p');spr(q[4],x+22,v+24,2,false,has?{}:Object.fromEntries(keys(P).map(c=>[c,'c'])));
 txt(q[2],x+44,v+5,'j','left');if(!has)textBlock(pick==='moonvine'?'They climb inside every tank and open after dark.':q[3],x+44,v+17,122,'b','left',10);else textBlock(q[3],x+44,v+17,pick==='telescope'||pick==='nightsky'||decor[pick]?80:122,'b','left',9);
 if(has)btn(pick==='telescope'?moonAt(pick)>=0?'See it':'Place':decor[pick]?fitted(pick)?'See it':'Put up':'Use it',x+126,v+13,41,24,()=>{if(pick==='telescope')placeMoon(pick);else if(decor[pick])seeDecor(pick);else useNightSky()},'green');
 else txt(left+' more',X+81,v+5,'c','right')
 }else{
 let has=m.got.includes(pick),known=state.known.includes(pick),k=statueOf(pick);
 if(has)statueArt(pick,x+22,v+45);else{oval(x+22,v+24,17,17,'p');spr(pick,x+22,v+24,1,false,Object.fromEntries(keys(P).map(c=>[c,'c'])))}
 txt(has?moonName(moonFace(pick)):known?pick:'Not met yet',x+44,v+9,'j','left');txt(has?moonAt(k)>=0?'On the shop floor':'Statue in storage':'Earns a statue',x+44,v+22,'b','left');txt(has?'You found it!':'and '+MOONGIFT+' coins',x+44,v+33,'c','left');
 if(has)btn(moonAt(k)>=0?'See it':'Place',x+126,v+13,41,24,()=>placeMoon(k),'green')
 }
 // The road to all of them.
 let w=y+186,f=m.got.length,pos=n=>x+17+moonTiers.findIndex(a=>a[0]===n)*34,at=0;
 moonTiers.forEach((a,i)=>{let from=i?moonTiers[i-1][0]:0,n=clamp((f-from)/(a[0]-from),0,1),l=i?pos(moonTiers[i-1][0]):pos(1),len=pos(a[0])-l;if(!i)return;rect(l,w+14,len,5,'k');rect(l,w+15,len,3,'p');rect(l,w+15,round(len*n),3,'#5b6bc4')});
 moonTiers.forEach(a=>{let u=pos(a[0]),has=tierDone(a);frame(u-14,w+1,29,29,has?'#dfe6ff':'w',pick===a[1]?'r':has?'z':'d',has?'w':'g');spr(a[4],u,w+15,1,false,has?{}:Object.fromEntries(keys(P).map(c=>[c,'C'])));txt(a[0],u,w+33,has?'j':'c');hit(a[2],u-15,w,31,42,()=>albumPick=a[1])});
 txt(!next&&f<kinds.length?kinds.length-f+' more to find them all':next?(next[0]-f)+' more for '+(next[1]==='nightsky'||next[1]==='moonvine'?'':'the ')+next[2]:'You found them all!',X,w+46,'j');
 btn(albumFrom?'Back':'Done',x,w+60,170,26,()=>albumFrom?show(albumFrom):dismiss(),albumFrom?'gold':'green')
}
function useNightSky(){
 let why=menuShut('Floor');if(why)return notify(why);dismiss();if(scene!=='floor'||!roomNow())openFloor();
 let r=roomNow();r.paper=r.floor=6;arranging=null;fx('win');save();notify('The night sky is up!')
}
// Opens by itself for each statue or reward, one at a time.
function moonGiftView(){
 let id=state.moon?.news[0],q=moonTiers.find(a=>a[1]===id);if(!id)return show('');
 let y=modalBox(250,moonCount()===kinds.length&&(q?.[1]==='goldmoon'||!q&&state.moon.news.length===1)?'You found them all!':q?'A Moonlit reward!':'A new Moonlit statue!'),x=X-85,a=T-giftAt,s=a<.12?1:2;
 nightBox(x,y,170,112);ctx.save();ctx.beginPath();ctx.rect(x+3,y+3,164,105);ctx.clip();
 oval(X,y+52,60,48,'#2b2f66');oval(X,y+52,40,34,'#3d4590');for(let k=0;k<12;k++){let r=k*Math.PI/6+T*.25;for(let j=24;j<92;j+=2){let w=1+floor(j/18);alpha(.14,()=>rect(X+cos(r)*j-w/2,y+52+sin(r)*j*.8-w/2,w,w,'x'))}}
 oval(X,y+110,96,14,'#2f5f7a');if(q)spr(q[4],X,y+56,s+2);else statueArt(id,X,y+102,s);
 if(a<.35)alpha(1-a/.35,()=>oval(X,y+52,round(20+a*200),round(16+a*130),'w'));ctx.restore();
 txt(q?q[2]:'Moonlit '+callKind(moonFace(id)),X,y+118,'j');textBlock(q?q[3]:'A glowing statue for your shop floor, and '+MOONGIFT+' coins.',X,y+132,158,'b');
 let n=moonCount(),next=moonTiers.find(a=>!tierDone(a));txt(n+' of '+kinds.length+' found'+(next?'   /   next reward at '+next[0]:''),X,y+161,'c');
 let piece=q?id==='telescope'?id:'':statueOf(id);
 let shown=!!decor[id],three=piece||shown||id==='nightsky';btn('Album',x,y+176,three?55:84,32,()=>{let k=id;dismiss();openAlbum('',k)},'gold','');
 if(piece)btn('Place it',X-28,y+176,56,32,()=>placeMoon(piece),'gold');else if(id==='nightsky')btn('Use it',X-28,y+176,56,32,useNightSky,'gold');else if(shown)btn('See it',X-28,y+176,56,32,()=>seeDecor(id),'gold');
 btn('Lovely!',three?X+30:X+1,y+176,three?55:84,32,dismiss)
}
// ---- The sky through the telescope: the moon as it really is tonight, and a constellation for each Moonlit species found.
function moonAge(n=now()){let p=((n-Date.UTC(2000,0,6,18,14))/DAY/29.530588853)%1;return p<0?p+1:p}
const moonNames=['New moon','Waxing crescent','First quarter','Waxing gibbous','Full moon','Waning gibbous','Last quarter','Waning crescent'];
function moonDisc(x,y,r,p){
 x=round(x);y=round(y);
 for(let j=-r;j<=r;j++){let w=round(Math.sqrt(r*r-j*j+r*.6)),c=cos(p*2*Math.PI)*w,a=p<.5?round(c):-w,b=p<.5?w:round(-c);rect(x-w,y+j,2*w+1,1,'#2f3a72');if(b>=a&&(p>.02&&p<.98)){rect(x+a,y+j,b-a+1,1,'h');if(a<b)rect(x+(p<.5?b:a),y+j,1,1,'w')}}
 if(p>.2&&p<.8&&r>7)for(let [u,v,q] of [[-4,-3,2],[3,2,3],[-2,5,1],[5,-5,1]]){let c=cos(p*2*Math.PI)*r;if(p<.5?u-q>c:u+q<-c)oval(x+u,y+v,q,max(1,q-1),'D')}
}
const starMaps={};
// Join the outermost points of the sprite, going round, to make its constellation.
function starMap(k){
 if(starMaps[k])return starMaps[k];
 let rows=sprites[k],w=max(...rows.map(q=>q.length)),h=rows.length,list=[];
 for(let i=0;i<11;i++){let a=i/11*2*Math.PI-.4,best=null;rows.forEach((row,j)=>[...row].forEach((c,u)=>{if(c==='.')return;let dx=u-w/2+.5,dy=j-h/2+.5,d=dx*cos(a)+dy*sin(a),off=abs(dx*sin(a)-dy*cos(a));if(d>0&&off<1.6&&(!best||d>best[2]))best=[dx,dy,d]}));if(best&&!list.some(q=>Math.hypot(q[0]-best[0],q[1]-best[1])<2.5))list.push(best)}
 return starMaps[k]=list
}
function openSky(){skyPick=0;fx('tap');show('sky')}
function skyView(){
 let y=modalBox(318,'Through the telescope'),x=X-85,list=moonBook().got,k=list[skyPick%list.length],age=moonAge(),r=rng(88+skyPick*31);
 frame(x,y,170,196,'a','n','z');ctx.save();ctx.beginPath();ctx.rect(x+3,y+4,164,189);ctx.clip();
 ['#0f1338','#141a48','#1b2459','#25306c'].forEach((c,i)=>rect(x,y+i*49,170,50,c));for(let i=1;i<4;i++)for(let u=0;u<170;u+=2)rect(x+u+i%2,y+i*49-1,1,1,['#141a48','#1b2459','#25306c'][i-1]);
 alpha(.16,()=>{for(let i=0;i<30;i++)oval(x+i*6,y+150-i*4+round(sin(i)*4),13,9,i%2?'#8fa4ea':'#9a8fd6')});
 for(let i=0;i<110;i++){let u=x+4+r(162),v=y+5+r(186);if(sin(T*1.4+i*2.3)>-.7)rect(u,v,1,1,i%7===0?'g':i%3?'#8fa4ea':'w')}
 moonDisc(x+140,y+30,15,age);
 if(k){
 let cx=X-4,cy=y+112,map=starMap(k),at=p=>[round(cx+p[0]*5.6),round(cy+p[1]*5.6)];
 alpha(.1,()=>spr(k,cx,cy,5,false,Object.fromEntries(keys(P).map(c=>[c,'x']))));
 map.forEach((p,i)=>{let [a,b]=at(p),[c,d]=at(map[(i+1)%map.length]),f=clamp((T-giftAt)*2-i*.2,0,1);if(f>0)alpha(.55,()=>line(a,b,a+(c-a)*f,b+(d-b)*f,'#b9d2ff'))});
 map.forEach((p,i)=>{let [a,b]=at(p),q=sin(T*2+i*1.6)>.2;rect(a-1,b-1,3,3,'w');rect(a-2-q,b,5+2*q,1,'x');rect(a,b-2-q,1,5+2*q,'x');dot(a,b,'w')})
 }
 for(let i=0;i<170;i++){let v=round(8+4*sin(i/17)+2*sin(i/6));rect(x+i,y+194-v,1,v+2,'#0a0d28')}ctx.restore();
 txt(k?'The '+k:'No constellations yet',X,y+202,'j');txt('Tonight:  '+moonNames[floor(age*8+.5)%8],X,y+216,'c');
 let go=d=>{skyPick=(skyPick+d+list.length)%max(1,list.length);giftAt=T};
 btn('-',x,y+203,24,24,()=>go(-1),list.length>1?'gold':'off');hits.at(-1).label='Previous constellation';btn('+',X+61,y+203,24,24,()=>go(1),list.length>1?'gold':'off');hits.at(-1).label='Next constellation';
 txt((list.length?skyPick%list.length+1:0)+' of '+list.length,X,y+230,'b');btn('Done',x,y+245,170,27,dismiss)
}
function moonView(){
 let y=modalBox(335,'Moonlit critters'),x=X-85,known=kinds.filter(k=>state.known.includes(k)),found=kinds.filter(k=>state.log?.[k]?.moonlit),list=known.length?known:['Frog'],k=list[floor(T/3)%list.length],pct=v=>round(v*100)+'%';
 frame(x,y,170,60,'a','n','z');ctx.save();ctx.beginPath();ctx.rect(x+3,y+4,164,53);ctx.clip();
 rect(x,y,170,60,'#1c1f4d');oval(X+42,y+26,56,34,'#2b2f66');oval(X+42,y+26,36,24,'#3d4590');
 for(let i=0;i<30;i++)if(sin(T*2+i)>-.4)dot(x+(i*47)%168,y+5+(i*29)%38,i%4?'x':'w');
 oval(X,y+62,110,13,'#2f5f7a');spr('moon',X,y+15,2);
 petSprite({kind:k,coat:0},X-43,y+29,2,false,{},false);petSprite({kind:k,coat:0,moonlit:true},X+43,y+29,2,false,{},false);
 for(let j=0;j<4;j++)rect(X-6+j,y+33+j,2,7-2*j,'h');rect(X-10,y+35,5,3,'h');ctx.restore();
 txt('Usual',X-43,y+47,'w');txt('Moonlit',X+43,y+47,'w');
 [['moon','A very rare look','Silver blue with drifting stars. Any species can have it. Its care stays the same.'],
 ['basketTrap','In the wild','About 1 catch in '+round(1/MOONLIT)+'. After '+MOONWAIT+' without one, it goes up 1% a catch. Now '+pct(moonChance())+'.'],
 ['shellEgg','In the family','A baby has about a '+pct(MOONKIN[0])+' chance, '+pct(MOONKIN[1])+' with one Moonlit parent or '+pct(MOONKIN[2])+' with two. Luck helps.'],
 ['coin','What it does','Tips earn 1 extra coin and its tank glows at night. New species earn a statue.']].forEach(([icon,name,line],i)=>{
 let v=y+63+i*47;frame(x,v,170,46,'w','d','g');if(icon==='moon')oval(x+16,v+23,10,10,'#2b2f66');spr(icon,x+16,v+23,2);txt(name,x+32,v+4,'j','left');textBlock(line,x+32,v+15,133,'b','left',10)
 });
 txt(found.length?'You have found '+found.length+' of '+kinds.length:'You have not found one yet',X,y+254,'c');
 btn('Album',X+1,y+265,84,27,()=>openAlbum(),'dark','moon');hits.at(-1).label='Moonlit album';
 btn(moonFrom?'Back':'Done',x,y+265,84,27,()=>moonFrom?show(moonFrom):dismiss(),moonFrom?'gold':'green')
}
