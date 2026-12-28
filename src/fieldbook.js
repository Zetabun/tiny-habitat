// The Field book, a page for each kind, photos, bond and a resident's pages.
// The notebook survives a resident moving away. A photograph is a bounded pixel crop.
const prints=new Map();
let leafPage=0,photoIndex=0;
// Species with several kinds keep a short record of each one: its latest name and look, and when it was first seen.
function kinNote(e,p){let q=(e.kin??={})[idOf(p)]??={first:p.born};q.first=min(q.first,p.born);q.coat=p.coat||0;q.bond=max(q.bond||0,p.bond||0);if(p.trait)q.trait=p.trait;if(p.name)q.name=p.name}
function kinOf(id){
 let k=baseOf(id),e=state.log[k];if(!breeds[k]||!e.kin)return {name:e.name,coat:e.coat,first:e.first,trait:e.traits.at(-1),bond:e.bond,sign:e.sign};
 return e.kin[id]||{first:id===k?e.first:state.sorts?.[id]?.at??e.first,coat:0}
}
// Photos from before 0.39.0 did not say which kind they show. One that cannot be worked out stays with the first kind.
const picsOf=(id,e=state.log?.[baseOf(id)])=>(e?.pics||[]).filter(q=>(q.sort||baseOf(id))===id);
function fillKin(s){
 for(let k of keys(breeds)){
 let e=s.log?.[k];if(!e||e.kin)continue;e.kin={};
 let past=(s.friends||[]).filter(f=>f.kind===k&&f.name).sort((a,b)=>a.at-b.at),here=[...s.tanks.flatMap(t=>[t.pet,t.mate,t.young,t.gone?.pet,t.gone?.mate,t.gone?.young]),...(s.wild?.carrier||[])].filter(p=>p?.kind===k);
 for(let f of past)kinNote(e,{...f,born:max(0,floor(f.at-(f.days||0)*DAY)),bond:0});
 for(let p of here)kinNote(e,p);
 let others=breeds[k].filter(id=>s.sorts?.[id]);for(let id of others)e.kin[id]??={first:s.sorts[id].at,coat:0};
 let taken=others.some(id=>e.name&&e.kin[id].name===e.name),q=e.kin[k]??=taken?{first:e.first,coat:0}:{first:e.first,coat:e.coat||0,...(e.name&&{name:e.name}),...(e.traits.length&&{trait:e.traits.at(-1)})};
 q.first=min(q.first,e.first);if(!others.length)q.bond=e.bond||0;
 // A photo is safe to place if it was taken before any other kind was found, or if only one kind has had that name.
 let from=min(...others.map(id=>s.sorts[id].at),Infinity),known=[...past,...here];
 for(let a of e.pics)if(!a.sort){let who=[...new Set(known.filter(p=>p.name&&a.name.split(' & ').includes(p.name)).map(idOf))];if(a.when<from)a.sort=k;else if(who.length===1)a.sort=who[0]}
 }
}
function entry(p,s=state){
 personality(p);initLife(p);let log=s.log??={};
 let e=log[p.kind]??={first:p.born,traits:[],seen:[],stages:[],pics:[],relics:[],awards:[]};
 if(p.moonlit&&breeds[p.kind]){
 let a=s.sorts??={},mark=k=>{(a[k]??={at:floor(p.born)}).moon=true};if(e.moonlit&&![p.kind,...breeds[p.kind]].some(k=>a[k]?.moon))mark(p.kind);mark(idOf(p))
 }
 if(p.moonlit)e.moonlit=true;
 if(breeds[p.kind])kinNote(e,p);
  e.colours??=[];if(!e.colours.includes(p.coat))e.colours.push(p.coat);e.coat=p.coat;
 if(!e.traits.includes(p.trait))e.traits.push(p.trait);
 if(p.name)e.name=p.name;nameRecord(p,s);
 e.first=min(e.first,p.born);e.bond=max(e.bond||0,p.bond);
 for(let id of p.awards)if(!e.awards.includes(id))e.awards.push(id);
 for(let st of ['Baby','Young','Juvenile','Adult'].slice(p.grown?3:0,ageFactor(p,max(p.born,s.tanks.find(t=>t.pet===p||t.mate===p||t.young===p)?.last||now()))+1))if(!e.stages.includes(st))e.stages.push(st);
 return e
}
function capture(t,g){
 let p=t.pet;if(!p||g.done)return;
 let shot=document.createElement('canvas');shot.width=160;shot.height=128;
 let pen=shot.getContext('2d');pen.imageSmoothingEnabled=false;pen.drawImage(canvas,(X-80)*grain,(Y-68)*grain,160*grain,128*grain,0,0,160,128);
 let e=entry(p),pose=motion(t),a=pose.action,duo=pose.duo?.f>.6?pose.duo.id:null,first=a>=0&&!e.pics.some(q=>q.act===a&&(a<2||(q.sort||p.kind)===idOf(p))),mark=a===2?2+(p.breed||0):a;
 let data=shot.toDataURL('image/png'),mine=picsOf(idOf(p),e);if(mine.length>=4){let old=mine.at(-1);prints.delete(old.data);e.pics.splice(e.pics.indexOf(old),1)}
  e.pics.unshift({data,when:now(),act:a,name:p.name,...(breeds[p.kind]&&{sort:idOf(p)})});if(duo!=null){e.pics[0].duo=duo;e.pics[0].name=p.name+' & '+t.mate.name;if(!(e.duo??=[]).includes(duo))e.duo.push(duo)}
 let bonus=first&&!(e.paid||[]).includes(mark);
 if(bonus){(e.paid??=[]).push(mark);state.coins+=5}
 progress('photos');g.done=true;g.result=bonus?'Rare moment!  +5 coins':'Photo saved';
 if(duo!=null&&!(e.duoPaid??=[]).includes(duo)){e.duoPaid.push(duo);state.coins+=10;g.result='Together!  +10 coins'}fx('shutter');save();if(!practice)syncPhotos()
}
function printPic(pic,x,y){
 if(!pic.data){spr('camera',x+70,y+42,2);textBlock(lostPhotos.has(pic.id)?'This photo is no longer on this device.':photoOff?'Photo storage is unavailable just now.':'Finding your photo...',x+70,y+65,120);return}
 if(!prints.has(pic.data)){let img=new Image();img.src=pic.data;prints.set(pic.data,img)}
 let img=prints.get(pic.data);if(img.complete&&img.naturalWidth)ctx.drawImage(img,x,y,140,112)
}
const bondLevels=['New face','Familiar','Friend','Best friend','Companion'];
function bondLevel(n){return bondLevels[n>=100?4:n>=65?3:n>=32?2:n>=12?1:0]}
function bondGain(p,points){
 let n=now();if(p.bondAt&&n-p.bondAt<60000)return;
 if(p.bondDay!==dateKey(n)){p.bondDay=dateKey(n);p.bondToday=0}
 points=min(points,8-p.bondToday);if(!points)return;
 p.bond=min(100,(p.bond||0)+points);p.bondToday+=points;p.bondAt=n;entry(p);
 if(p.bond>=100&&!p.companionGift){
 p.companionGift=true;let e=entry(p);e.relics.push({name:p.name,at:n,gift:'Golden heart'});state.heart=true;
 notify('Golden heart at the counter!')
 }
 if(p.bond>=65&&now()-p.born>=10*DAY)careAward(p,'Best friend',150)
}
const relics={Frog:'Lily pad',Snail:'Pearl shell',Woodlouse:'Tiny shield',Cricket:'Grass flute',Ladybird:'Spotted bead','Sand lizard':'Sun stone',Butterfly:'Silk ribbon',Hedgehog:'Acorn cap',Newt:'River charm',Firefly:'Tiny lamp','Field mouse':'Hazel cup',Toad:'Toadstone',Spider:'Silk spool',Gecko:'Wall charm','Hermit crab':'Tide charm',Scorpion:'Amber bead',Axolotl:'Coral comb',Earthworm:'Clay whistle','Moss sprite':'Green cap','Ember drake':'Warm scale',Stickleback:'Red ribbon',Minnow:'Silver scale',Bullhead:'Smooth pebble'};
function keepsakePage(id){
  let k=baseOf(id),pr=profileOf(k),e=state.log[k],own=kinOf(id),pics=picsOf(id),y=modalBox(breeds[k]?343:315,callKind(id));
  if(breeds[k]){
  sortIds(k).forEach((a,i)=>{
  let u=X-85+i*43,on=a===id,got=met(a);frame(u,y,41,25,on?'#e1f3bc':got?'y':'p',on?'j':'d',on?'m':'w');spr(a,u+20,y+12,1,false,got?{}:Object.fromEntries(keys(P).map(c=>[c,'C'])));
  hit(got?realName(a)+' page':'Kind '+(i+1)+' not found',u,y,41,25,()=>{if(!got)return notify('Trap more of them to find this kind');detail=a;photoIndex=0;chime(520)})
  });y+=28
  }
 frame(X-85,y,170,210,'w','d','h');
 if(leafPage===0){
 petSprite({kind:id,coat:own.coat},X-50,y+29,3);txt(own.name||'Not named yet',X+31,y+10,'j');
 txt(own.trait||'',X+31,y+24,'c');txt(bondLevel(own.bond||0),X+31,y+39,'b');
 txt('First seen '+new Date(own.first).toLocaleDateString('en-GB'),X,y+56,'c');
 txt('Favourite - '+species[k][3],X,y+70);
 textBlock(species[k][1],X,y+82,154,'j','center',10);txt('Lives at '+rangeText(k),X,y+104,'c');
 let sign=signatures[id];
 if(sign){
 let got=own.sign;pr.acts.forEach((s,i)=>txt((e.seen.includes(i)?'Yes   ':'?   ')+s,X,y+116+i*12,e.seen.includes(i)?'j':'b'));
 frame(X-82,y+140,164,40,got?'#e1f3bc':'#fff1b2',got?'j':'e','w');txt(got?sign.name:'?   A habit all its own',X,y+145,got?'j':'c');textBlock(got?sign.fact:sign.hint,X,y+157,154,'b','center',10);
 txt(e.stages.join(' / '),X,y+184,'b')
 }else{
 txt(breeds[k]&&sortsFound(k)>1?'Observed by any of them':'Observed',X,y+116,'c');
 pr.acts.forEach((s,i)=>{txt((e.seen.includes(i)?'Yes   ':'?   ')+s,X,y+129+i*13,e.seen.includes(i)?'j':'b')});
 txt('Growth  '+e.stages.length+'/4',X,y+161,'c');txt(e.stages.join(' / '),X,y+174,'b')
 }
 txt(e.awards.length+' ribbon'+(e.awards.length===1?'':'s')+'    '+pics.length+' photo'+(pics.length===1?'':'s'),X,y+(sign?196:190))
 }else if(leafPage===1){
 let pic=pics[photoIndex];if(pic){
 frame(X-74,y+6,148,120,'h');printPic(pic,X-70,y+10);
 txt(pic.name+'  '+new Date(pic.when).toLocaleDateString('en-GB'),X,y+135,'c');
 txt(pic.duo!=null?duoNames(k)[pic.duo]:(pic.act===2?signatures[id]?.name:pr.acts[pic.act])||'In the habitat',X,y+149);
 btn('Photo '+(photoIndex+1)+'/'+pics.length,X-56,y+172,112,25,()=>photoIndex=(photoIndex+1)%pics.length,'gold','camera')
 }else{spr('camera',X,y+45,3);textBlock('Tap Explore and choose Photo. The book keeps your four latest photos of this '+(breeds[k]?'kind':'species')+'.',X,y+81,144)}
 }else if(leafPage===3)redCard(id,y+8);
 else{
 spr(e.relics.length?'gem':'ribbon',X,y+24,2);txt('Keepsakes  ×'+e.relics.length,X,y+46,'c');
 textBlock(e.relics.length?e.relics.at(-1).name+' left a '+e.relics.at(-1).gift+'.':'Release a grown resident to receive a keepsake.',X,y+60,146);
 txt('Personalities met',X,y+97,'c');textBlock(e.traits.join(' / '),X,y+111,147);
 txt('Achievements',X,y+150,'c');textBlock(e.awards.join(' / ')||'Your first ribbon awaits.',X,y+164,150)
 }
 ;['Profile','Photos','History','Status'].forEach((s,i)=>btn(s,X-85+i*43,y+215,41,25,()=>{leafPage=i;photoIndex=0},leafPage===i?'green':'gold'));
 if(breeds[k]){
 btn('Basics',X-85,y+246,43,26,()=>openBasics(k),'green');hits.at(-1).label='Its basics';btn('Pairs',X-40,y+246,37,26,()=>openDuo(id),'gold');btn('Kinds',X-1,y+246,40,26,door('Kinds',()=>openSorts(id)),'gold');btn('Book',X+41,y+246,44,26,()=>{tab=0;show('book')},'gold');hits.at(-1).label='Field book'
 }else{btn('Its basics',X-85,y+246,57,26,()=>openBasics(k),'green');isFish(k)?btn('Colours',X-27,y+246,49,26,()=>{colourPage=max(0,kinds.filter(q=>state.known.includes(q)).indexOf(k));show('colours')},'gold'):btn('Pairs',X-27,y+246,49,26,()=>openDuo(k),'gold','heart');btn('Field book',X+23,y+246,62,26,()=>{tab=0;show('book')},'gold')}
}
function diary(p){
 let y=modalBox(265,p.name),e=entry(p);
 petSprite(p,X,y+27,3);txt(p.trait,X,y+52,'j');textBlock(p.bond>=100?'A golden heart at the counter.':p.bond>=65?'A special greeting and gold nameplate.':p.bond>=32?'Bounces for you. Better gifts.':p.bond>=12?'Comes to the glass for you.':traits[p.trait][1],X,y+65,145);
 txt(bondLevel(p.bond)+'  '+p.bond+'/100',X,y+91,'c');
 rect(X-69,y+105,138,8,'c');rect(X-68,y+106,1+floor(1.35*p.bond),6,'l');
 let ready=canLeave(p);
 textBlock(ready?'Release this adult into the nature reserve for a keepsake and 60 coins.':'Release opens after 5 days of good care. '+floor((p.healthy||0)/24)+'/5 days.',X,y+123,148);
 btn('Journal',X-79,y+163,158,25,()=>{leafPage=photoIndex=0;detail=idOf(p);show('detail')},'gold','book');
 btn(ready?'Release into the wild':'Release locked',X-79,y+195,158,25,()=>{
 if(!ready)return notify('Raise a healthy adult first');
 show('letgo')
 },ready?'red':'off')
}
let bookPage=0;
function fieldBook(){
 let t=tank(),y=modalBox(tab===0?318:296,'Field book');
 ['Critters','Notes','Guide'].forEach((s,i)=>btn(s,X-85+i*57,y,55,22,()=>{tab=i},tab===i?'green':'gold'));
 if(tab===0){
 txt(state.known.length+' of '+kinds.length+' species found',X,y+30,'c');
 let pages=Math.ceil(kinds.length/6);bookPage%=pages;
 kinds.slice(bookPage*6,bookPage*6+6).forEach((k,i)=>{let x=X-85+86*(i%2),v=y+44+floor(i/2)*62,seen=state.known.includes(k);
 frame(x,v,84,59,'w','d','g');spr(k,x+42,v+21,2,false,seen?palette(state.log?.[k]&&kinOf(k).coat):Object.fromEntries(keys(P).map(c=>[c,'b'])));txt(seen?k:'???',x+42,v+43,'b');if(seen)redBadge(k,x+64,v+3);if(seen&&breeds[k]){frame(x+3,v+3,21,13,'#fff1b2','e','w',1);txt(sortsFound(k)+'/4',x+13,v+6,'b')}
 hit(k+' hint',x,v,84,59,()=>{detail=k;leafPage=photoIndex=0;show('detail')})});
 btn('Finds',X-85,y+233,53,23,()=>show('finds'),'gold');btn('Colours',X-30,y+233,53,23,()=>{colourPage=0;show('colours')},'gold');btn('Page '+(bookPage+1)+'/'+pages,X+25,y+233,60,23,()=>bookPage=(bookPage+1)%pages,'green');hits.at(-1).label='More species';
 btn('Old friends   ×'+(state.friends?.length||0),X-85,y+258,98,22,()=>{friendPage=0;show('friends')},'gold','heart');btn('Moonlit',X+15,y+258,70,22,()=>openAlbum(),'dark','moon');hits.at(-1).label='Moonlit album'
 }else if(tab===1){
 if(!state.notes.length)textBlock('Try water on soil. New discoveries appear here as you build.',X,y+70,145);
 state.notes.forEach((id,i)=>{let a=notes[id];if(!a)return;let v=y+28+i*45;frame(X-86,v,172,43,'w','d','g');spr(a[0],X-71,v+21);txt(a[1],X-56,v+5,'c','left');textBlock(a[2],X-56,v+16,138,'b','left',10)})
 }else{
 guideView(y)
 }
}
function detailView(){
 if(state.log?.[baseOf(detail)])return keepsakePage(met(detail)?detail:baseOf(detail));
 let a=species[detail],seen=state.known.includes(detail),y=modalBox(262,seen?detail:'Mystery critter');
 let id=kinds.indexOf(detail),old=mythic(detail),at=spotsFor(id).map(s=>sites[s]);txt(old?'Never comes to a trap':'Look in the wild',X,y+157,'c');textBlock(old?talesOpen()?'The Deep wood on the Wildlife map knows its story.':'Find '+TALES+' species to hear its story in the Deep wood.':at.map(s=>s[0]).join(', ')+(isFish(detail)?'. Use a fish trap.':''),X,y+170,160,'j');spr(detail,X,y+31,3,false,seen?{}:Object.fromEntries(keys(P).map(c=>[c,'b'])));
 textBlock(a[0],X,y+64,150);frame(X-83,y+94,166,55,'w');txt('Habitat clues',X,y+100,'c');textBlock(a[1],X,y+114,151);
 if(seen){btn('Back to book',X-85,y+194,84,25,()=>show('book'));btn('Status',X+1,y+194,84,25,()=>openRed(detail),'gold','leaf')}else if(old&&talesOpen()){btn('Back to book',X-85,y+194,84,25,()=>show('book'));btn('Its story',X+1,y+194,84,25,()=>openTales(detail),'gold','book')}else btn('Back to book',X-85,y+194,170,25,()=>show('book'))
}
// The longer words if they fit beside a portrait.
const within=(s,t,w=110)=>tw(s)<=w?s:t;
// The resident sheet is individual. The field book remains a species record.
let profileTab=0;
function residentSheet(t,p){
 let n=now(),y=modalBox(p.name?346:p.reward?326:312,p.name||'Welcome home!'),age=ageText(p,n),cx=X+29;
 frame(X-86,y,172,68,'w','d','g');
 let x=X-56;portrait(p,x,y);
 frame(x-22,y+51,44,14,'a','n','t');txt(p.gender,x,y+54,'w');
 let label=tw(age)>(t.mate?34:52)?age.replace(' old',''):age;txt(label,t.mate?cx-14:cx,y+8,'j','center',tw(label)<=52?2:1);
 let sub=n-p.born<DAY?(n-p.born<60000?(p.hatched?'Just hatched':'Just moved in'):elapsedText(n-p.born)+' here'):'Since '+new Date(p.born).toLocaleDateString('en-GB');
 txt(sub,cx,y+28,'c');if(p.moonlit){txt(within('Moonlit '+kindOf(p),kindOf(p)),cx,y+41,'z');moonLink(cx,y+37)}else lookLink(p,within(coats[p.coat]+' '+kindOf(p),kindOf(p)),cx,y+41);p.moonlit?lookLink(p,stage(p)+' / '+p.trait,cx,y+53):txt(stage(p)+' / '+p.trait,cx,y+53,'j');
 if(!p.name){
 textBlock(p.hatched&&!p.parents?'Your '+p.kind.toLowerCase()+' hatched from a wild egg!':'Your '+p.kind.toLowerCase()+' has settled in.',X,y+78,150);
 // What makes this one special. Each fact says what it is about.
 frame(X-86,y+101,172,76,'w','d','g');
 let row=(v,name,s,note)=>{txt(name,X-78,v,'c','left');if(s)txt(s,X+78,v,'j','right');txt(note,X-78,v+12,'b','left')};
 row(y+108,p.moonlit?'Real colour':'Colour',coats[p.coat],p.parents?'Passed down in its family.':p.coat?(p.coat>1?'Rare find! Only ':'About ')+oneIn(coatOdds[p.coat])+' in the wild.':'The usual colour in the wild.');
 rect(X-78,y+136,156,1,'e');row(y+143,'Traits','',['','A gentle soul.','A steady start.','Good all round.','Better than most!','One of the very best!'][rating(p)]);starRow(p,X+59,y+146);hit('Its traits',X-84,y+138,168,34,()=>notify('Stars sum up its five traits. See them all under Traits.'));
 txt('What will you call it?',X,y+189,'b');if(p.reward)txt('New entry  +25 coins',X,y+274,'j');
 btn('Choose a name',X-76,y+205,152,30,()=>rename(p));
 btn('Call it '+freshName(p),X-76,y+239,152,28,()=>{p.name=freshName(p);entry(p);dismiss();meetPair(tank())},'gold');
 return
 }
 let mood=p.health<40?'Unwell':sleepAt(p,n)?'Resting':p.food<35?'Hungry':p.drink<25?'Thirsty':sulking(p)?'Sulking':p.fun<30?'Bored':comfort(t)<70?'Uneasy':p.fun>=70?'Happy':'Content';
 let current=doing(t,p);txt(mood+'  /  '+current,X,y+75,'b');
 canvas.setAttribute?.('aria-label',[p.name,age,p.kind,p.gender,stage(p),p.trait,mood,current].join(', '));
 ;['Needs','Traits','Habits','Log','Mind'].forEach((s,j)=>{let id=[0,4,1,2,3][j];btn(s,X-86+[0,33,69,107,138][j],y+89,[32,35,37,30,34][j],23,()=>{if(id===2){logTab=0;logPage=0;show('log')}else profileTab=id},profileTab===id?'green':'gold')});
 if(t.mate)btn('Swap',X+54,y+2,31,17,()=>swapPair(t),'gold');
 if(!profileTab){
 let levels=[['Food',p.food],['Water',t.water?100-(t.soiling||0):p.drink],['Fun',p.fun],['Energy',p.energy],['Comfort',comfort(t)],['Health',p.health]];
 levels.forEach(([k,val],j)=>{
 let v=y+120+j*15,f=clamp(round(val),0,100),colour=f<25?'o':f<50?'f':j===1?'q':'l';
 txt(k,X-80,v,'b','left');rect(X-36,v,87,8,'b');rect(X-35,v+1,85,6,'p');rect(X-35,v+1,round(.85*f),6,colour);txt(f+'%',X+79,v,'b','right')
 });
 spr('heart',X-73,y+219);txt(bondLevel(p.bond)+'   '+p.bond+'/100',X+3,y+215,'j');
 if(p.farewell){txt('Ready to return to the wild.',X,y+231,'r');hit('Say goodbye',X-85,y+226,170,20,()=>show('farewell'))}
 else if(leaving(p))txt('May leave in '+leaveTime(p)+'. Please help!',X,y+231,'r');
 else txt(sulking(p)?'Sulking. A quick game wins it over.':p.trait==='Curious'?'Drag a finger across the glass.':p.trait==='Timid'&&(p.bond>=8||p.mind.trust>=50)?'Now trusts you at the glass.':traits[p.trait][1],X,y+231,'c')
 }else if(profileTab===3){mindTab(t,p,y)}else if(profileTab===4){
 traitBars(p,y+117,12);txt(lifeLine(p,n),X,y+179,isElder(p,n)?'r':'j');familyLink(p,y+190);redChip(idOf(p),y+201);
 if(isFish(p.kind))btn('Look after its water',X-85,y+219,170,24,openWaterTank,'green','drop');else btn(t.brood?'Egg in the nest':t.mate?'Pair and eggs':'Find a partner',X-85,y+219,170,24,()=>openPair(),'green','heart')
 }else{
 let list=[
 ['Favourite food',favouriteFood(p)],
 ['Active hours',profileOf(p.kind).nocturnal?'9 pm to 9 am':'9 am to 9 pm'],
 ['Sleep spot',tileName(t,p.nest)],
 ['Food spot',tileName(t,favourite(p))],
 ['Last fed',p.lastMeal?elapsedText(n-p.lastMeal)+(n-p.lastMeal>=60000?' ago':''):'No record'],
 ['Meals / plays',(p.feeds+(p.grazed||0))+' / '+p.play],
 ['Routine',habitOf(p)],
 ['Loves to play',profileOf(p.kind).game]];
 list.forEach(([key,v],j)=>{
 let top=y+118+j*16;if(j%2===0)box(X-83,top-3,166,14,'w');
 let index=j===2?p.nest:j===3?favourite(p):-1;
 if(isTile(index)){
 spr('leaf',X-74,top+4);rect(X+79-tw(v),top+9,tw(v),1,'j');
 hit('Locate '+key,X-83,top-4,166,16,()=>{marker={p,index,key,start:T};tool='';dismiss();notify(key+' - '+v)})
 }
 txt(key,X-(isTile(index)?64:79),top,'c','left');txt(v,X+79,top,'j','right')
 })
 }
 btn('Rename',X-85,y+250,81,24,()=>rename(p),'gold');
 btn('Care',X,y+250,85,24,()=>show('care'),'green','care');
 btn('Bond and release',X-85,y+279,94,24,()=>show('diary'),'gold');
 btn('Fit '+bayFit(t).score+'%',X+12,y+279,73,24,()=>show('fit'),'green','leaf')
}
function petView(){
 let t=tank(),p=t?.pet;if(!p)return dismiss();
 residentSheet(t,p)
}
const petNames=['Pip','Biscuit','Clover','Pebble','Mochi','Sprout','Nutmeg','Bramble','Dot','Fig','Olive','Waffles','Bean','Marble','Peanut','Tansy','Juno','Widget','Moss','Pickle'];
function freshName(p){
 let used=[...state.tanks.flatMap(t=>[t.pet,t.mate,t.young,t.gone?.pet,t.gone?.mate,t.gone?.young]),...carried()].filter(a=>a&&a!==p).map(a=>a.name),own=species[p.kind][2],i=(p.seed||0)%petNames.length;
 return used.includes(own)?[...petNames.slice(i),...petNames.slice(0,i)].find(s=>!used.includes(s))||own:own
}
function rename(p,stay){askName({title:'Name your '+p.kind.toLowerCase(),kind:p.kind,text:p.name||freshName(p),max:12,allow:/[A-Za-z0-9 '-]/,ideas:petNames,done:s=>{p.name=s;entry(p);if(stay)return;dismiss();meetPair(tank())}})}
