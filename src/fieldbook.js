// The Field book, a page for each kind, photos, bond and a resident's pages.
// The notebook survives a resident moving away. A photograph is a bounded pixel crop.
const prints=new Map();
let leafPage=0,photoIndex=0,leafMore='';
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
 let past=(s.friends||[]).filter(f=>f.kind===k&&f.name).sort((a,b)=>a.at-b.at),here=[...s.tanks.flatMap(t=>[...residents(t),t.young,...residents(t.gone),t.gone?.young]),...(s.wild?.carrier||[])].filter(p=>p?.kind===k);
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
 for(let st of ['Baby','Young','Juvenile','Adult'].slice(p.grown?3:0,ageFactor(p,max(p.born,s.tanks.find(t=>t.young===p||residents(t).includes(p))?.last||now()))+1))if(!e.stages.includes(st))e.stages.push(st);
 return e
}
function capture(t,g){
 let p=t.pet;if(!p||g.done)return;
 let shot=document.createElement('canvas');shot.width=160;shot.height=128;
 let pen=shot.getContext('2d');pen.imageSmoothingEnabled=false;pen.drawImage(canvas,(X-80)*grain,(Y-68)*grain,160*grain,128*grain,0,0,160,128);
 let e=entry(p),pose=motion(t),found=snapNow(t,pose),had=state.coins,a=pose.action,duo=pose.duo?.f>.6?pose.duo.id:null,first=a>=0&&!e.pics.some(q=>q.act===a&&(a<2||(q.sort||p.kind)===idOf(p))),mark=a===2?2+(p.breed||0):a;
 let data=shot.toDataURL('image/png'),mine=picsOf(idOf(p),e);if(mine.length>=4){let old=mine.at(-1);prints.delete(old.data);e.pics.splice(e.pics.indexOf(old),1)}
  e.pics.unshift({data,when:now(),act:a,name:p.name,...(breeds[p.kind]&&{sort:idOf(p)})});if(duo!=null){e.pics[0].duo=duo;e.pics[0].name=p.name+' & '+t.mate.name;if(!(e.duo??=[]).includes(duo))e.duo.push(duo)}
 yearPhoto(e.pics[0],p.kind);
 let bonus=first&&!(e.paid||[]).includes(mark);
 if(bonus){(e.paid??=[]).push(mark);state.coins+=5}
 progress('photos');g.done=true;wishAct('photo',p,t);g.result=bonus?'Rare moment!  +5 coins':'Photo saved';
 if(duo!=null&&!(e.duoPaid??=[]).includes(duo)){e.duoPaid.push(duo);state.coins+=10;g.result='Together!  +10 coins'}
 else if(pose.toy!=null&&!isFish(p.kind)){e.toyPic=true;if(!bonus)g.result='Playtime!'}
 else if(pose.toy!=null&&!e.toyPic){e.toyPic=true;state.coins+=10;g.result='Playtime!  +10 coins'}
 else if(wholeShoal(t)&&!e.shoalPic){e.shoalPic=true;state.coins+=10;g.result='The whole shoal!  +10 coins'}
 if(found.length){snapPhoto(t,pose);g.result=snapSay(found)+'  +'+(state.coins-had)+' coins';g.snap=true}
 fx('shutter');if(found.length)fanfare(rollCount(snapRoll)===ROLL?'star':'treasure');save();if(!practice)syncPhotos()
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
 bondMark(p,n)
}
// Friendship that comes on top of the daily amount, for something rare.
function bondUp(p,points){p.bond=min(100,(p.bond||0)+points);entry(p);bondMark(p,now())}
function bondMark(p,n){
 if(p.bond>=100&&!p.companionGift){
 p.companionGift=true;let e=entry(p);e.relics.push({name:p.name,at:n,gift:'Golden heart'});state.heart=true;
 notify('Golden heart at the counter!')
 }
 if(p.bond>=65&&now()-p.born>=10*DAY)careAward(p,'Best friend',150)
}
const relics={Frog:'Lily pad',Snail:'Pearl shell',Woodlouse:'Tiny shield',Cricket:'Grass flute',Ladybird:'Spotted bead','Sand lizard':'Sun stone',Butterfly:'Silk ribbon',Hedgehog:'Acorn cap',Newt:'River charm',Firefly:'Tiny lamp','Field mouse':'Hazel cup',Toad:'Toadstone',Spider:'Silk spool',Gecko:'Wall charm','Hermit crab':'Tide charm',Scorpion:'Amber bead',Axolotl:'Coral comb',Earthworm:'Clay whistle','Moss sprite':'Green cap','Ember drake':'Warm scale',Stickleback:'Red ribbon',Minnow:'Silver scale',Bullhead:'Smooth pebble',Perch:'Striped fin','Crucian carp':'Gold scale','Arctic char':'Ice pebble',Eel:'Sea glass ring','Shore crab':'Barnacle button','Beadlet anemone':'Ruby bead',Shanny:'Tide pebble',Starfish:'Five-point shell',Lumpsucker:'Smooth sea stone',Seahorse:'Coiled shell','Stag beetle':'Polished horn','Hazel dormouse':'Nutshell bowl','Slow worm':'Bronze ring','Leopard slug':'Silver thread','Dart frog':'Blue pebble','Leaf insect':'Leaf brooch',Chameleon:'Colour swatch','Giant millipede':'Coiled charm','Bearded dragon':'Warm pebble',Jerboa:'Tail tuft','Desert beetle':'Blue bead',Tortoise:'Golden dome'};
// What its home must have, in the same words as Its basics and Tank status. Warmth has a line of its own.
function homeText(k){
 let c={...stats(newTank(now()))};if(isFish(k)){c.water=1;c.sea=+isSea(k)}
 let list=eggNeeds(k,c).filter(a=>a[0]!=='Warmth').map(([s,,n,low])=>s==='Clean water'?'clean water':low?n?s.toLowerCase()+' '+n+' or less':'no '+s.toLowerCase():['Moisture','Cover','Light','Greenery'].includes(s)?s.toLowerCase()+' '+n+'+':n>1?n+' '+s.toLowerCase():s.toLowerCase());
 if(isFish(k))list.unshift(isSea(k)?'seawater tank':'water tank');let t=list.length>1?list.slice(0,-1).join(', ')+' and '+list.at(-1):list[0]||'';return t[0].toUpperCase()+t.slice(1)
}
// The first page about a species, in labelled parts: who it is, what it needs, habits to spot and how it grows.
// Opened from a critter's own Journal button, the top of the page is about that critter. Otherwise it is the last one of its kind.
let leafWho=null;
function profileLeaf(id,own,pr,e,pics,y){
 let k=baseOf(id),x=X-79,r=X+79,sign=signatures[id],level=bondLevels.indexOf(bondLevel(own.bond||0));
 let head=(v,s,note)=>{let u=x+tw(s)+5,w=note?tw(note)+5:0;txt(s,x,v,'d','left');if(note)txt(note,r,v,'c','right');rect(u,v+4,r-u-w,1,'e')};
 let row=(v,s,value)=>{txt(s,x,v,'c','left');txt(value,r,v,'b','right')};
 let who=leafWho&&idOf(leafWho)===id?leafWho:null,top=who||own;if(who)level=bondLevels.indexOf(bondLevel(who.bond||0));
 petSprite(who||{kind:id,coat:own.coat},X-48,y+29,3);
 txt(top.name||'Not named yet',X+34,y+8,'j');if(top.trait)txt(top.trait,X+34,y+21,'b');txt(bondLevel(top.bond||0),X+34,y+34,'c');for(let i=0;i<4;i++)spr('heart',X+16+i*12,y+49,1,false,i<level?{}:paleHeart);
 head(y+60,'What it needs');
 // The narrowest wrap with the same number of lines, so no line ends up with a single word.
 let need=homeText(k),wide=118;while(wrap(need,wide-3).length===wrap(need,118).length)wide-=3;
 let home=wrap(need,wide);txt('Home',x,y+73,'c','left');home.forEach((l,i)=>txt(l,r,y+73+i*9,'b','right'));
 let v=y+76+home.length*9;row(v,isFish(k)?'Water':'Warmth',rangeText(k));row(v+12,'Favourite food',species[k][3]);v+=28;
 let habits=pr.acts.map((s,i)=>[s,e.seen.includes(i)]);if(sign)habits.push([own.sign?sign.name:'A habit all its own',!!own.sign]);
 let seen=habits.filter(q=>q[1]).length;head(v,'Habits to spot',seen+' of '+habits.length);v+=13;
 for(let [s,got] of habits){rect(x,v,8,8,'b');rect(x+1,v+1,6,6,got?'m':'w');if(got){line(x+2,v+4,x+3,v+5,'n');line(x+3,v+5,x+5,v+2,'n')}txt(s,x+12,v,got?'j':'b','left');txt(got?'Seen':'Not yet',r,v,got?'j':'c','right');v+=12}
 textBlock(sign?own.sign?sign.fact:sign.hint:seen<habits.length?'Tap Watch above the tank and wait.':'You have seen them all!',X,v,158,'c','center',9);
 v=y+199;let steps=['Baby','Young','Juvenile','Adult'];head(v,'Ages you have seen',e.stages.length+' of 4');
 let u=X-80;steps.forEach(s=>{let got=e.stages.includes(s),w=s==='Juvenile'?47:37;box(u,v+12,w,13,got?'j':'e');box(u+1,v+13,w-2,11,got?'m':'h');txt(s,u+w/2,v+15,got?'n':'c');u+=w+1});
 let n=e.awards.length,q=pics.length;txt('Met '+new Date(own.first).toLocaleDateString('en-GB'),x,y+228,'c','left');
 u=r-tw('×'+q);txt('×'+q,r,y+228,'b','right');spr('camera',u-9,y+231);u-=22+tw('×'+n);txt('×'+n,u+tw('×'+n),y+228,'b','right');spr('ribbon',u-8,y+231)
}
function keepsakePage(id){
  let k=baseOf(id),pr=profileOf(k),e=state.log[k],own=kinOf(id),pics=picsOf(id),y=modalBox(breeds[k]?343:315,callKind(id));
  if(breeds[k]){
  sortIds(k).forEach((a,i)=>{
  let u=X-85+i*43,on=a===id,got=met(a);frame(u,y,41,25,on?'#e1f3bc':got?'y':'p',on?'j':'d',on?'m':'w');spr(a,u+20,y+12,1,false,got?tints[a]||{}:Object.fromEntries(keys(P).map(c=>[c,'C'])));
  hit(got?realName(a)+' page':'Kind '+(i+1)+' not found',u,y,41,25,()=>{if(!got)return notify('Trap more of them to find this kind');detail=a;photoIndex=0;chime(520)})
  });y+=28
  }
 frame(X-85,y,170,241,'w','d','h');
 if(leafPage===0){
 profileLeaf(id,own,pr,e,pics,y)
 }else if(leafPage===1){
 let pic=pics[photoIndex];if(pic){
 frame(X-74,y+12,148,120,'h');printPic(pic,X-70,y+16);
 txt(pic.name+'  '+new Date(pic.when).toLocaleDateString('en-GB'),X,y+146,'c');
 txt(pic.duo!=null?duoNames(k)[pic.duo]:(pic.act===2?signatures[id]?.name:pr.acts[pic.act])||'In the habitat',X,y+162);
 btn('Keep it',X-81,y+192,72,26,()=>openPicture('photo',{pic,sort:id}),'green','camera');btn('Photo '+(photoIndex+1)+'/'+pics.length,X-7,y+192,88,26,()=>photoIndex=(photoIndex+1)%pics.length,'gold')
 }else{spr('camera',X,y+60,3);textBlock('Tap Explore and choose Photo. The book keeps your four latest photos of this '+(breeds[k]?'kind':'species')+'.',X,y+97,144)}
 }else if(leafPage===3){redCard(id,y+8);redLinks(id,y+209)}
 else{
 spr(e.relics.length?'gem':'ribbon',X,y+28,2);txt('Keepsakes  ×'+e.relics.length,X,y+52,'c');
 textBlock(e.relics.length?e.relics.at(-1).name+' left a '+e.relics.at(-1).gift+'.':'Release a grown resident to receive a keepsake.',X,y+67,146);
 txt('Personalities met',X,y+111,'c');textBlock(e.traits.join(' / '),X,y+126,147);
 txt('Achievements',X,y+171,'c');textBlock(e.awards.join(' / ')||'Your first ribbon awaits.',X,y+186,150)
 }
 // One row of pages. More opens the rest, so the page itself gets the room.
 ['Profile','Photos','History','Status'].forEach((s,i)=>btn(s,X-85+i*36,y+246,35,26,()=>{leafPage=i;photoIndex=0},leafPage===i?'green':'gold'));
 btn('More',X+59,y+246,26,26,()=>leafMore=id,leafMore===id?'green':'gold');hits.at(-1).label='More pages';
 if(leafMore===id)leafMenu(id,y+243)
}
// The other places to go from a species page, in a small menu above More.
function leafMenu(id,bottom){
 let k=baseOf(id),list=[['Its basics','leaf',()=>openBasics(k)],...(isLoner(k)?[]:[['Pairs','heart',()=>openDuo(breeds[k]?id:k)]]),...(breeds[k]?[['Kinds','paw',door('Kinds',()=>openSorts(id))]]:[]),['Colours','gem',()=>openColours(k)],['Field book','book',()=>{tab=0;show('book')}]];
 let h=list.length*27+7,x=X-13,y=bottom-h,shut=()=>leafMore='';alpha(.3,()=>rect(X-85,bottom-243,170,243,'k'));hit('Close menu',0,0,W,H,shut);
 frame(x,y,98,h,'h','c','g',4);list.forEach(([s,icon,fn],i)=>btn(s,x+4,y+4+i*27,90,26,()=>{shut();fn()},'gold',icon))
}
function diary(p){
 let y=modalBox(265,p.name),e=entry(p);
 petSprite(p,X,y+27,3);txt(p.trait,X,y+52,'j');textBlock(p.bond>=100?'A golden heart at the counter.':p.bond>=65?'A special greeting and gold nameplate.':p.bond>=32?'Bounces for you. Better gifts.':p.bond>=12?'Comes to the glass for you.':traits[p.trait][1],X,y+65,145);
 txt(bondLevel(p.bond)+'  '+p.bond+'/100',X,y+91,'c');
 rect(X-69,y+105,138,8,'c');rect(X-68,y+106,1+floor(1.35*p.bond),6,'l');
 let ready=canLeave(p);
 textBlock(ready?'Release this adult into the nature reserve for a keepsake and 60 coins.':stage(p)==='Adult'?'It can go once it has lived here for 3 days. This is day '+(1+floor(max(0,now()-p.born)/DAY))+'.':'It has to grow up first. '+floor((p.healthy||0)/24)+' of 5 days of good care.',X,y+123,148);
 btn('Journal',X-79,y+163,158,25,()=>{leafPage=photoIndex=0;detail=idOf(p);show('detail');leafWho=p},'gold','book');
 btn(ready?'Release into the wild':'Release locked',X-79,y+195,158,25,()=>{
 if(!ready)return notify('Raise a healthy adult first');
 show('letgo')
 },ready?'red':'off')
}
let bookPage=0;
function fieldBook(){
 let t=tank(),tabs=bookTabs();if(!tabs.some(a=>a[1]===tab))tab=0;let y=modalBox(tab===0?state.weeks?.theme||introOpen('year')?348:322:tab===3?bedsOpen()&&pondSeen()?348:320:tab===2?322:296,'Field book');
 tabs.forEach(([s,id],i)=>{let four=tabs.length>3;btn(s,X-85+(four?[0,49,91,131][i]:i*57),y,four?[48,41,39,39][i]:55,22,()=>{tab=id},tab===id?'green':'gold')});
 if(tab===0){
 txt(state.known.length+' of '+kinds.length+' species found',X,y+30,'c');
 let pages=Math.ceil(kinds.length/6);bookPage%=pages;
 kinds.slice(bookPage*6,bookPage*6+6).forEach((k,i)=>{let x=X-85+86*(i%2),v=y+44+floor(i/2)*62,seen=state.known.includes(k);
 frame(x,v,84,59,'w','d','g');spr(k,x+42,v+21,2,false,seen?{...tints[k],...palette(state.log?.[k]&&kinOf(k).coat)}:Object.fromEntries(keys(P).map(c=>[c,'b'])));txt(seen?k:'???',x+42,v+43,'b');if(seen)redBadge(k,x+64,v+3);if(seen&&breeds[k]){frame(x+3,v+3,21,13,'#fff1b2','e','w',1);txt(sortsFound(k)+'/4',x+13,v+6,'b')}
 hit(k+' hint',x,v,84,59,()=>{detail=k;leafPage=photoIndex=0;show('detail')})});
 let ears=callsOpen(),[a,b,c]=ears?[38,44,49]:[53,53,60];
 btn('Finds',X-85,y+233,a,23,()=>show('finds'),'gold');btn('Colours',X-83+a+(ears?-1:0),y+233,b,23,()=>{colourPage=0;show('colours')},'gold');if(ears){btn('Calls',X-1,y+233,36,23,()=>{voicePage=0;show('calls')},'gold');hits.at(-1).label='Calls you have heard';if(state.calls?.news.length)callMark(X+30,y+229)}btn('Page '+(bookPage+1)+'/'+pages,X+85-c,y+233,c,23,()=>bookPage=(bookPage+1)%pages,'green');hits.at(-1).label='More species';
 btn('Old friends   ×'+(state.friends?.length||0),X-85,y+258,98,22,()=>{friendPage=0;show('friends')},'gold','heart');btn('Moonlit',X+15,y+258,70,22,()=>openAlbum(),'dark','moon');hits.at(-1).label='Moonlit album';
 let year=introOpen('year');if(year){btn('My year',X-85,y+283,state.weeks?.theme?84:170,22,()=>openYear(),'green','camera');hits.at(-1).label='Year in the wild'}
 if(state.weeks?.theme){let n=keys(state.weeks.stamps).length;btn((year?'Stamps   ':'Nature Week stamps   ')+n+'/'+themeKeys.length,year?X+1:X-85,y+283,year?84:170,22,()=>openStamps(),'green');hits.at(-1).label='Nature Week stamps'}
 }else if(tab===3)plantLeaf(y);
 else if(tab===1){
 if(!state.notes.length)textBlock('Try water on soil. New discoveries appear here as you build.',X,y+70,145);
 state.notes.forEach((id,i)=>{let a=notes[id];if(!a)return;let v=y+28+i*45;frame(X-86,v,172,43,'w','d','g');spr(a[0],X-71,v+21);txt(a[1],X-56,v+5,'c','left');textBlock(a[2],X-56,v+16,138,'b','left',10)})
 }else{
 guideView(y)
 }
}
function detailView(){
 if(state.log?.[baseOf(detail)])return keepsakePage(met(detail)?detail:baseOf(detail));
 let a=species[detail],seen=state.known.includes(detail),id=kinds.indexOf(detail),old=mythic(detail),away=farHome(detail),where=away?tripsOpen()?'Juniper can bring one home from a trip to the '+tripPlaces[away].name.toLowerCase()+'.':'Lives far away. Find '+TRIPNEED+' species, and a friend may help.':old?talesOpen()?'The Deep wood on the Wildlife map knows its story.':'Find '+TALES+' species to hear its story in the Deep wood.':spotsFor(id).map(s=>sites[s][0]).join(', ')+(isSea(detail)?'. Use your net.':isFish(detail)?'. Use your rod.':'');
 // Some live in many places. The page grows, so that every one of them can be read.
 let more=max(0,wrap(where,160).length-2)*11,y=modalBox(262+more,seen?detail:'Mystery critter'),foot=y+194+more;txt(away?'Born in a rescue centre':old?'Never comes to a trap':'Look in the wild',X,y+157,'c');textBlock(where,X,y+170,160,'j');spr(detail,X,y+31,3,false,seen?{}:Object.fromEntries(keys(P).map(c=>[c,'b'])));
 textBlock(a[0],X,y+64,150);frame(X-83,y+94,166,55,'w');txt('Habitat clues',X,y+100,'c');textBlock(a[1],X,y+114,151);
 if(seen){btn('Back to book',X-85,foot,84,25,()=>show('book'));btn('Status',X+1,foot,84,25,()=>openRed(detail),'gold','leaf')}else if(old&&talesOpen()){btn('Back to book',X-85,foot,84,25,()=>show('book'));btn('Its story',X+1,foot,84,25,()=>openTales(detail),'gold','book')}else btn('Back to book',X-85,foot,170,25,()=>show('book'))
}
// The longer words if they fit beside a portrait.
const within=(s,t,w=110)=>tw(s)<=w?s:t;
// The resident sheet is individual. The field book remains a species record.
let profileTab=0;
function residentSheet(t,p){
 let n=now(),first=!p.name&&beginner()&&!p.moonlit?82:0,y=modalBox(p.name?346:(p.reward?326:312)-first,p.name||'Welcome home!'),age=ageText(p,n),cx=X+29;
 frame(X-86,y,172,68,'w','d','g');
 let x=X-56;portrait(p,x,y);if(p.name){btn('',X-84,y+2,22,18,()=>openPicture('critter',{p,t}),'gold','camera');hits.at(-1).label='Picture to keep'}
 frame(x-22,y+51,44,14,'a','n','t');txt(p.gender,x,y+54,'w');
 let label=tw(age)>(t.mate||t.side||t.water&&shoaler(p)?34:52)?age.replace(' old',''):age;txt(label,t.mate||t.side||t.water&&shoaler(p)?cx-14:cx,y+8,'j','center',tw(label)<=52?2:1);
 let sub=n-p.born<DAY?(n-p.born<60000?(p.hatched?'Just hatched':'Just moved in'):elapsedText(n-p.born)+' here'):'Since '+new Date(p.born).toLocaleDateString('en-GB');
 txt(sub,cx,y+28,'c');if(p.moonlit){txt(within('Moonlit '+kindOf(p),kindOf(p)),cx,y+41,'z');moonLink(cx,y+37)}else lookLink(p,within(coats[p.coat]+' '+kindOf(p),kindOf(p)),cx,y+41);p.moonlit?lookLink(p,stage(p)+' / '+p.trait,cx,y+53):txt(stage(p)+' / '+p.trait,cx,y+53,'j');
 if(!p.name){
 textBlock(p.hatched&&!p.parents?'Your '+lowName(p.kind)+' hatched from a wild egg!':'Your '+lowName(p.kind)+' has settled in.',X,y+78,150);
 // What makes this one special. Each fact says what it is about. The very first only needs a name.
 if(!first){
 frame(X-86,y+101,172,76,'w','d','g');
 let row=(v,name,s,note)=>{txt(name,X-78,v,'c','left');if(s)txt(s,X+78,v,'j','right');txt(note,X-78,v+12,'b','left')};
 row(y+108,p.moonlit?'Real colour':'Colour',coats[p.coat],p.parents?'Passed down in its family.':p.coat?(p.coat>1?'Rare find! Only ':'About ')+oneIn(coatOdds[p.coat])+' in the wild.':'The usual colour in the wild.');
 rect(X-78,y+136,156,1,'e');row(y+143,'Traits','',['','A gentle soul.','A steady start.','Good all round.','Better than most!','One of the very best!'][rating(p)]);starRow(p,X+59,y+146);hit('Its traits',X-84,y+138,168,34,()=>notify('Stars sum up its five traits. See them all under Traits.'))}
 txt('What will you call it?',X,y+189-first,'b');if(p.reward)txt('New entry  +25 coins',X,y+274-first,'j');
 btn('Choose a name',X-76,y+205-first,152,30,()=>rename(p));
 btn('Call it '+freshName(p),X-76,y+239-first,152,28,()=>{p.name=freshName(p);entry(p);dismiss();meetPair(tank())},'gold');
 return
 }
 let mood=p.health<40?'Unwell':sleepAt(p,n)?'Resting':p.food<35?'Hungry':p.drink<25?'Thirsty':sulking(p)?'Sulking':p.fun<30?'Bored':comfort(t)<70?'Uneasy':p.fun>=70?'Happy':'Content';
 let current=doing(t,p);txt(mood+'  /  '+current,X,y+75,'b');
 canvas.setAttribute?.('aria-label',[p.name,age,p.kind,p.gender,stage(p),p.trait,mood,current].join(', '));
 ;['Needs','Traits','Habits','Log','Mind'].forEach((s,j)=>{let id=[0,4,1,2,3][j];btn(s,X-86+[0,33,69,107,138][j],y+89,[32,35,37,30,34][j],23,()=>{if(id===2){logTab=0;logPage=0;show('log')}else profileTab=id},profileTab===id?'green':'gold')});
 let herd=!!t.water&&shoaler(p);if(herd)btn('Shoal',X+52,y+2,33,17,openShoal,'gold');else if(t.mate||t.side)btn('Swap',X+54,y+2,31,17,()=>t.side?nextFront(t):swapPair(t),'gold');
 if(!profileTab){
 let levels=[['Food',p.food],['Water',t.water?100-(t.soiling||0):p.drink],['Fun',p.fun],['Energy',p.energy],['Comfort',comfort(t)],['Health',p.health]];
 levels.forEach(([k,val],j)=>{
 let v=y+120+j*15,f=clamp(round(val),0,100),colour=f<25?'o':f<50?'f':j===1?'q':'l';
 txt(k,X-80,v,'b','left');rect(X-36,v,87,8,'b');rect(X-35,v+1,85,6,'p');rect(X-35,v+1,round(.85*f),6,colour);txt(f+'%',X+79,v,'b','right')
 });
 spr('heart',X-73,y+219);txt(bondLevel(p.bond)+'   '+p.bond+'/100',X+3,y+215,'j');
 if(p.farewell){txt('Free to go to the wild, or to stay.',X,y+231,'j');hit('Say goodbye',X-85,y+226,170,20,()=>show('farewell'))}
 else if(leaving(p))txt('May leave in '+leaveTime(p)+'. Please help!',X,y+231,'r');
 else txt(sulking(p)?'Sulking. A quick game wins it over.':p.trait==='Curious'?'Drag a finger across the glass.':p.trait==='Timid'&&(p.bond>=8||p.mind.trust>=50)?'Now trusts you at the glass.':traits[p.trait][1],X,y+231,'c')
 }else if(profileTab===3){mindTab(t,p,y)}else if(profileTab===4){
 traitBars(p,y+117,12);txt(lifeLine(p,n),X,y+179,isElder(p,n)?'r':'j');familyLink(p,y+190);redChip(idOf(p),y+201);
 btn(t.brood?'Egg in the nest':t.mate?'Pair and eggs':isLoner(p.kind)?'Why eels live alone':'Find a partner',X-85,y+219,t.side?98:170,24,()=>openPair(),'green',t.side?'':'heart');if(t.side)btn('Neighbour',X+15,y+219,70,24,()=>openNeighbours(t),'gold')
 }else{
 let list=[
 ['Favourite food',favouriteFood(p)],
 ['Active hours',profileOf(p.kind).nocturnal?'9 pm to 9 am':'9 am to 9 pm'],
 ['Sleep spot',tileName(t,p.nest)],
 ['Food spot',tileName(t,favourite(p))],
 ['Last fed',p.lastMeal?elapsedText(n-p.lastMeal)+(n-p.lastMeal>=60000?' ago':''):'No record'],
 t.water||introOpen('toys')?['Favourite toy',state.log?.[p.kind]?.toy?stock[favToys[p.kind]][0]:'Not found yet']:['Meals / plays',(p.feeds+(p.grazed||0))+' / '+p.play],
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
// Names that suit this critter, the best ones first. A Moonlit one likes a night name.
const namesFor=p=>[species[p.kind][2],...kindNames[baseOf(p.kind)].split(' ')],
ideasFor=p=>[...new Set([...(p.moonlit?moonlitNames:[]),...namesFor(p),...petNames])];
const namedNow=p=>[...state.tanks.flatMap(t=>[...residents(t),t.young,...residents(t.gone),t.gone?.young]),...carried()].filter(a=>a&&a!==p).map(a=>a.name);
// The offered name. It depends only on the critter's own seed, so it stays the same from one frame to the next.
// Two in five come from the species' own list. Anyone in the shop, in the family trees or among old friends keeps their name to themselves.
function freshName(p){
 let now=namedNow(p),used=new Set([...now,...treeList().map(r=>r.name),...(state.friends||[]).map(f=>f.name)]),seed=floor(p.seed||0),own=namesFor(p),
 first=p.moonlit&&seed%5<3?moonlitNames:seed%5<2?own:petNames,turn=l=>{let i=floor(seed/5)%l.length;return[...l.slice(i),...l.slice(0,i)]},all=[...turn(first),...turn(petNames),...turn(own)];
 return all.find(s=>!used.has(s))||all.find(s=>!now.includes(s))||own[0]
}
function rename(p,stay){askName({title:'Name your '+lowName(p.kind),kind:p.kind,text:p.name||freshName(p),max:12,allow:/[A-Za-z0-9 '-]/,ideas:ideasFor(p).filter(s=>!namedNow(p).includes(s)),done:s=>{p.name=s;entry(p);if(stay)return;dismiss();meetPair(tank())}})}
