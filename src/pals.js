// Guests: a friend's critter that visits this shop for a day, and one of ours that visits theirs.
// There is no server. A ticket is a short code inside an ordinary message, which the player sends with the phone's own share menu.
// It holds what the critter looks like, its name, the keeper's name and a few fixed words, so nothing else can be said or learnt with it.
// Nobody ever leaves home: a guest is only a picture of somebody, and is never a resident. Anyone can make as many tickets as they like,
// so a guest pays no coins, no XP, no species, kinds, cards or Moonlit finds. One decoration comes with the first (decorPrizes).
// state.pals: here is today's guest, next are on their way, book is everybody who came, sent are our tickets, mail the postcards that came back.
const PALBOOK=24,PALQUEUE=3,PALSENT=12,PALCODES='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',PALROWS=3;
art('palCase','.....kkk..... ....kk.kk.... kkkkkkkkkkkkk kdegdeeedgedk keegerreegeek keegrrrregeek keegerreegeek kdegdeeedgedk kkkkkkkkkkkkk');
const palNotes=['Say hello from me!','It is very well behaved. Mostly.','Just look at it!','It packed its own case.','It has never been away before.','It was so excited last night.','Please show it your shop.','It likes meeting new friends.'];
const palDays=['They watched the world go by together.','They kept each other company all day.','They stared at each other for an hour.','They said hello to every visitor.','They found the best spot in the shop.','They were sorry to say goodbye.'];
let palAsk=null,palAt=null,palPick=0,palNote=0,palDraft=null,palPage=0,palMailNow=null,palHello=-9;
const palBook=()=>state.pals??={here:null,next:[],book:[],sent:[],mail:[],news:[]},palHere=()=>state.pals?.here||null;
// ---- The code. Every sign is worth five bits, and the last two check the rest.
function palMark(kind){let h=7;for(let c of kind)h=(h*131+c.charCodeAt(0))%32749;return h}
const palPut=(v,n)=>{let out=[];for(let i=n-1;i>=0;i--)out.push(floor(v/32**i)%32);return out};
function palSpell(s){
 let out=[],up=true;
 for(let c of s){
  let i="ABCDEFGHIJKLMNOPQRSTUVWXYZ".indexOf(c.toUpperCase()),sign=" '-&".indexOf(c);
  if(i>=0){if(c===c.toUpperCase()!==up)out.push(26);out.push(i);up=false}else if(sign>=0){out.push(27+sign);up=c===' '||c==='-'}else if(/\d/.test(c)){out.push(31,+c);up=false}
 }
 return [out.length,...out]
}
function palLooks(p){return {kind:p.kind,...(p.breed&&{breed:p.breed}),...(p.moonlit&&{moonlit:true}),gender:p.gender==='Female'?'Female':'Male',coat:p.coat||0,...(p.look&&{look:[...p.look]}),seed:floor(p.seed||0)%32768,trait:Object.hasOwn(traits,p.trait)?p.trait:keys(traits)[0],name:p.name}}
function palBits(p){let l=p.look;return [...palPut(palMark(p.kind),3),(p.breed||0)+(p.moonlit?4:0)+(p.gender==='Female'?8:0),p.coat||0,...palPut(l?l[0]+6*(l[1]+5*(l[2]+5*l[3])):1023,2),...palPut(p.seed||0,3),keys(traits).indexOf(p.trait)]}
const palSum=list=>palPut(list.reduce((h,d)=>(h*37+d+1)%1021,5),2);
const palSeal=list=>[...list,...palSum(list)].map(d=>PALCODES[d]).join('');
// A ticket is V and a postcard is T.
const ticketCode=q=>palSeal([20,...palBits(q),q.note,...palPut(q.id,4),...palSpell(q.name),...palSpell(q.from)]);
const cardCode=(q,from=keeperName())=>palSeal([18,...palBits(q.met||q),q.met?1:0,q.day,...palPut(q.id,4),...palSpell((q.met||q).name),...palSpell(from),...palSpell(q.name)]);
const palNameFine=s=>typeof s==='string'&&/^[A-Za-z0-9][A-Za-z0-9 '-]{0,11}$/.test(s),palFromFine=s=>typeof s==='string'&&/^[A-Za-z][A-Za-z' -]{0,9}$/.test(s);
function palDecode(code){
 let list=[...code].map(c=>PALCODES.indexOf(c)),at=0,body=list.slice(0,-2);if(list.length<20||list.length>130||list.includes(-1)||palSum(body).join()!==list.slice(-2).join())return null;
 let take=n=>{let v=0;for(let i=0;i<n;i++)v=v*32+(body[at++]??0);return v};
 let word=()=>{let end=take(1);end+=at;let s='',up=true;while(at<end){let d=take(1);if(d===26){up=!up;d=take(1)}if(d<26){let c=String.fromCharCode(65+d);s+=up?c:c.toLowerCase();up=false}else if(d===31){s+=take(1);up=false}else{s+=" '-&"[d-27]||'?';up=d===27||d===29}}return s};
 let sort=take(1);if(sort!==20&&sort!==18)return null;
 let mark=take(3),flags=take(1),coat=take(1),l=take(2),seed=take(3),trait=keys(traits)[take(1)],kind=kinds.find(k=>palMark(k)===mark);if(!kind||!trait)return null;
 let breed=flags%4,p={kind,...(breed&&{breed}),...(flags&4&&{moonlit:true}),gender:flags&8?'Female':'Male',coat,...(l<600&&{look:[l%6,floor(l/6)%5,floor(l/30)%5,floor(l/150)]}),seed,trait},q;
 if(sort===20){let note=take(1),id=take(4);q={...p,id,note,name:word(),from:word()};return at===body.length&&palFine(q)?{ticket:q}:null}
 let met=take(1),day=take(1),id=take(4);p.name=word();let from=word(),guest=word();q={id,day,from,guest,met:met===1?p:null};
 return at===body.length&&mailFine(q)?{card:q}:null
}
// Reads the first good code in a message, or in a link.
function palRead(text){for(let [code] of String(text).slice(0,5000).matchAll(/[A-HJ-NP-Z2-9]{20,130}/g)){let q=palDecode(code);if(q)return q}return null}
// ---- What a save may hold
const palNap=q=>sleepAt({...q,born:0},now());
const palNum=(v,end)=>Number.isInteger(v)&&v>=0&&v<end;
function palBody(p){return !!p&&typeof p==='object'&&Object.hasOwn(species,p.kind)&&(p.breed==null||[1,2,3].includes(p.breed)&&!!breeds[p.kind])&&(p.moonlit==null||p.moonlit===true)&&['Male','Female'].includes(p.gender)&&palNum(p.coat,6)&&validLook(p.look)&&palNum(p.seed,32768)&&Object.hasOwn(traits,p.trait)&&palNameFine(p.name)}
function palFine(q){return palBody(q)&&palNum(q.id,32**4)&&palNum(q.note,palNotes.length)&&palFromFine(q.from)&&(q.at==null||Number.isFinite(q.at)&&q.at>=0)&&(q.day==null||palNum(q.day,palDays.length))&&(q.met==null||palBody(q.met))&&['hi','sent'].every(k=>q[k]==null||q[k]===true)}
function mailFine(q){return !!q&&typeof q==='object'&&palNum(q.id,32**4)&&palNum(q.day,palDays.length)&&palFromFine(q.from)&&palNameFine(q.guest)&&(q.met==null||palBody(q.met))&&(q.mine==null||palBody(q.mine))&&(q.at==null||Number.isFinite(q.at)&&q.at>=0)}
function validPals(s){
 let b=s.pals;if(b==null)return true;if(typeof b!=='object')return false;let list=(a,n,ok)=>Array.isArray(a)&&a.length<=n&&a.every(ok);
 return (b.here==null||palFine(b.here)&&b.here.at>=0&&b.here.day!=null)&&list(b.next,PALQUEUE,palFine)&&list(b.book,PALBOOK,palFine)&&list(b.sent,PALSENT,q=>palBody(q)&&palNum(q.id,32**4))&&list(b.mail,PALBOOK,mailFine)&&list(b.news,PALBOOK+1,v=>palNum(v,32**4))
}
// ---- Coming and going. A guest needs somebody to visit, so a new shop waits for its first resident.
const palFolk=()=>state.tanks.flatMap(t=>residents(t)).filter(p=>p.name),palHome=()=>palFolk().length>0;
function palArrive(q,n){
 let all=palFolk(),same=all.filter(p=>isFish(p.kind)===isFish(q.kind)),met=same[(q.seed+q.id)%max(1,same.length)];
 q.at=floor(n);q.day=(q.id+q.seed)%palDays.length;q.met=met&&palNameFine(met.name)?palLooks(met):null;palBook().here=q;palBook().news.push(q.id)
}
function checkPals(n=now()){
 let b=state.pals;if(!b||practice)return;
 if(b.here&&(n>=b.here.at+DAY||n<b.here.at-DAY)){let q=b.here;b.here=null;b.news=b.news.filter(id=>id!==q.id);b.book.unshift(q);b.book.length=min(b.book.length,PALBOOK);b.news.push(q.id)}
 if(!b.here&&b.next.length&&palHome())palArrive(b.next.shift(),n)
}
const palDue=()=>!!state.pals?.news.length;
function openPalNews(){let b=palBook(),id=b.news.shift();save();if(b.here?.id===id)return openGuest();let q=b.book.find(a=>a.id===id);if(q)openPalBye(q)}
function openGuest(){let q=palHere();if(!q)return;let b=palBook();b.news=b.news.filter(id=>id!==q.id);show('palhere')}
function openPalBye(q){palAt=q;show('palbye')}
// Takes a ticket or a postcard out of whatever was pasted or tapped. True when something came of it.
function palTake(text){
 let got=palRead(text),b=palBook();if(!got){notify('There is no ticket in what you copied');return false}
 if(got.card){
  let q=got.card;if(b.mail.some(a=>a.id===q.id&&a.from===q.from)){notify('You have this postcard already');return false}
  let mine=b.sent.find(a=>a.id===q.id);if(!mine&&!q.met){notify('This postcard is for another shop');return false}
  if(mine){let {id,...look}=mine;q.mine=look}q.at=floor(now());b.mail.unshift(q);b.mail.length=min(b.mail.length,PALBOOK);palMailNow=q;show('palmail');fanfare('star');save();return true
 }
 let q=got.ticket;
 if(b.sent.some(a=>a.id===q.id)){notify('This is your own ticket. Send it to a friend!');return false}
 if([b.here,...b.next,...b.book].some(a=>a?.id===q.id)){notify(q.name+' has used this ticket already');return false}
 if(b.next.length>=PALQUEUE){notify('Three guests are on their way already');return false}
 b.next.push(q);(state.intro??={}).pals??=max(1,floor(now()));checkPals(now());
 if(b.here===q){openGuest();fanfare('star')}else{dismiss();notify(b.here?q.name+' will come after '+b.here.name:q.name+' will come once somebody lives here')}
 save();return true
}
function palPaste(){
 try{return navigator.clipboard.readText().then(s=>{palTake(s);draw()},()=>notify('Allow pasting, or tap the link'))}catch{notify('Tap the link in the message instead');return Promise.resolve()}
}
// ---- A link opens the game with the code behind it, which no server ever sees.
function palLink(){
 try{
  let code=String(location.hash||'').match(/^#visit=([A-Z2-9]+)$/)?.[1];if(!code)return;
  history.replaceState(null,'',location.pathname+location.search);let q=palRead(code),b=state.pals;if(!q)return notify('That ticket is damaged. Ask for a new one.');
  // A link that was used before says so, and does not ask again.
  if(q.ticket&&b&&[b.here,...b.next,...b.book,...b.sent].some(a=>a?.id===q.ticket.id))palTake(code);else palAsk={code,...q}
 }catch{}
}
const palUrl=code=>WEB?location.origin+location.pathname+'#visit='+code:'';
const palWay='Or copy this whole message, and in Tiny Habitat tap More, Rank, Guests, then Paste a ticket.';
function palWords(what,code){let url=palUrl(code);return what+'\n\n'+(url?'Tap here: '+url:'Ticket: '+code)+'\n\n'+(url?palWay:palWay.slice(3).replace(/^c/,'C'))}
const ticketWords=q=>palWords(q.name+' the '+lowName(callKind(idOf(q)))+' has packed its case, and would love to visit your critter shop for a day!',ticketCode(q));
const cardWordsBack=q=>palWords('A postcard from '+q.name+"'s day at my critter shop!",cardCode(q));
// Hands a message to the share menu, or copies it. Resolves to true once it has gone somewhere.
function palGive(text,copy){
 let put=()=>{try{return navigator.clipboard.writeText(text).then(()=>{notify('Copied. Paste it in a message.');return true},()=>{notify('This device could not copy it');return false})}catch{notify('This device could not copy it');return Promise.resolve(false)}};
 if(copy||!canSend())return put();
 try{return navigator.share({text}).then(()=>true,e=>e?.name==='AbortError'?false:put())}catch{return put()}
}
// ---- When it opens
const palsReady=()=>settledIn()&&helped()>=VISITS&&state.known.length>3&&palHome(),palsShut=()=>introOpen('pals')?'':state.known.length<4?'Find 4 species first':helped()<VISITS?'Help '+VISITS+' visitors first':soonSay('Opens very soon');
const palTip=()=>{let q=palHere();return q&&!q.hi?[[q.name+' is visiting from '+q.from+"'s shop today. Tap here to say hello.",openGuest]]:[]};
function openPals(){menuSeen('Guests');show('pals')}
// ---- Pictures: two of them together, or a guest with the keeper when nobody here shares its world. In the window from 8,8 to 168,136.
function palPair(a,b,close=false,nap=false){
 let wet=isFish((a||b).kind),beat=T*2*Math.PI/1.5;meadow(wet,((a||b).seed||0)%50+3);if(a?.moonlit||b?.moonlit)nightMeadow(wet);
 if(!b){keeperFace(keeperOf().man,126,137,2)}
 [[a,b||!a?56:54,false],[b,a?120:88,true]].forEach(([p,x,flip],i)=>{
  if(!p)return;let [w,h]=spriteSize(p),s=max(1,min(3,floor(min(60/w,62/h)))),y=wet?78+round(sin(beat+i*2)*2):132-10-round(h*s/2);
  if(!wet&&!floats(p))oval(x,122,round(w*s*.42),4,'#1a2b2c70');petSprite(p,x,y-(wet?0:round(max(0,sin(beat+i*1.6))*2)),s,flip,{},nap&&p===a);if(nap&&p===a)for(let j=0;j<2;j++)txt('z',x+18+j*8,y-22-j*9+sin(T+j),'w')
 });
 if(a)spr('palCase',20,wet?118:122);
 if(close)for(let j=0;j<3;j++){let f=calmOn()?.4:(T*.6+j/3)%1;alpha(1-f,()=>spr('heart',88+round(sin(j*2+T)*6),62-round(f*30)))}
}
function palWindow(x,y,fn){frame(x,y,170,138,'b','e','h');ctx.save();ctx.translate?.(x-3,y-3);clipTo(8,8,160,128,fn);ctx.restore()}
const palScene=q=>palPair(q.mine!==undefined||q.guest?q.mine||null:q,q.met||null,true);
// ---- On the shop floor: a cushion and a travel case, or a round bowl for somebody who lives in water.
function palFloorSpot(){let r=interiorData().rooms[0],best=nearestFree(0,7,6);return r&&best}
function palFloorArt(q,x,y){
 let asleep=palNap(q),bob=asleep||calmOn()?0:sin(T*2+q.seed%7);
 if(isFish(q.kind)){oval(x,y-9,11,10,'k');oval(x,y-9,10,9,'#a9dfe6');oval(x,y-6,9,6,'#6fbccb');rect(x-6,y-18,13,3,'k');rect(x-5,y-17,11,1,'w');petSprite(q,x,round(y-8+bob),.5,false,{},asleep);rect(x-6,y-13,2,4,'w')}
 else{oval(x,y-2,13,5,'k');oval(x,y-3,12,4,'#b5527a');oval(x,y-4,9,2,'#d27a9c');petSprite(q,x,round(y-9-max(0,bob)),1,q.seed%2>0,{},asleep)}
 spr('palCase',x+17,y-4);if(!q.hi&&!asleep)callMark(x-3,y-34+round(sin(T*3)),'!')
}
// ---- Pages
function palHi(){
 let q=palHere();if(!q)return;if(palNap(q))return notify('Shh! '+q.name+' is fast asleep');
 q.hi=true;palHello=T;if(voices[idOf(q)]&&(!voices[idOf(q)].only||voices[idOf(q)].only(q)))playVoice(idOf(q));else fx('win');save()
}
function palsView(){
 let b=palBook(),q=b.here,y=hubBox(292,'Guests'),x=X-85;
 frame(x,y,170,74,q?'w':'p','d','h');
 if(q){petSprite(q,x+35,y+35+round(sin(T*2)),2,false,{},palNap(q));txt(q.name,x+73,y+12,'j','left');txt(cut(callKind(idOf(q)),94),x+73,y+26,'b','left');txt("From "+q.from+"'s shop",x+73,y+40,'c','left');txt('Here for the day',x+73,y+54,'c','left');hit('Visit '+q.name,x,y,170,74,openGuest)}
 else{spr('palCase',X,y+18);textBlock("Nobody is visiting just now. A ticket brings a friend's critter here for a day.",X,y+32,150,'b')}
 y+=80;txt(b.next.length?within('On the way: '+b.next.map(a=>a.name).join(', '),b.next.length+' more on the way',168):'Yours stay safe at home, always.',X,y,'c');y+=14;
 btn('Paste a ticket',x,y,170,30,palPaste,'green','letterIcon');y+=34;
 btn('Send one of mine',x,y,170,30,openPalSend,palHome()?'gold':'off','palCase');y+=34;
 btn('Guest book '+b.book.length,x,y,84,28,()=>{palPage=0;if(b.book.length)show('palbook');else notify('Your first guest will sign it')},b.book.length?'gold':'off');btn('Postcards '+b.mail.length,X+1,y,84,28,()=>{palPage=0;if(b.mail.length)show('palmails');else notify('Send a ticket to get one back')},b.mail.length?'gold':'off');y+=32;
 btn('How it works',x,y,170,24,()=>show('palsnews'),'gold')
}
function palHereView(){
 let q=palHere();if(!q)return hasBack()?goBack():dismiss();
 let y=modalBox(326,cut(q.name+' is here!',124)),x=X-85,nap=palNap(q),hi=T-palHello<3;
 palWindow(x,y,()=>palPair(q,q.met,hi,nap));y+=142;
 txt(within((q.moonlit?'Moonlit ':'')+callKind(idOf(q))+' from '+q.from+"'s shop",callKind(idOf(q)),168),X,y+2,'j');
 frame(x,y+15,170,31,'h','d','w');txt(palNotes[q.note],X,y+20,'b');txt(q.from,x+162,y+33,'c','right');
 textBlock(q.met?q.name+' stays for a day, and has met '+q.met.name+'.':q.name+' stays for a day, and '+keeperName()+' is looking after it.',X,y+51,166,'c');
 btn(nap?'Fast asleep':'Say hello',x,y+76,84,29,palHi,nap?'off':'green',nap?'':'heart');btn('Picture',X+1,y+76,84,29,()=>openPicture('pal',{q}),'gold','camera');
 btn(hasBack()?'Done':'See you later',x,y+109,170,26,()=>hasBack()?goBack():dismiss(),'gold')
}
function palByeView(){
 let q=palAt;if(!q)return hasBack()?goBack():dismiss();
 let y=modalBox(326,cut(q.name+"'s visit",124)),x=X-85;palWindow(x,y,()=>palPair(q,q.met,true));y+=142;
 txt(within(callKind(idOf(q))+' from '+q.from+"'s shop",callKind(idOf(q)),168),X,y+2,'j');
 textBlock(q.met?q.met.name+' and '+q.name+'. '+palDays[q.day]:q.name+' had a lovely day with '+keeperName()+'.',X,y+17,166,'b');
 textBlock(q.sent?'Your postcard is on its way to '+q.from+'.':'Send '+q.from+' a postcard to say how it went.',X,y+46,166,'c');
 btn(q.sent?'Send it again':'Send a postcard',x,y+76,112,29,()=>palGive(cardWordsBack(q)).then(ok=>{if(ok){q.sent=true;save()}draw()}),'green','letterIcon');btn('Picture',x+114,y+76,56,29,()=>openPicture('pal',{q}),'gold');
 btn('Done',x,y+109,170,26,()=>hasBack()?goBack():dismiss(),'gold')
}
function palMailView(){
 let q=palMailNow;if(!q)return hasBack()?goBack():dismiss();
 let y=modalBox(284,'A postcard!'),x=X-85;palWindow(x,y,()=>palPair(q.mine||null,q.met||null,true));y+=142;
 txt('From '+q.from+"'s shop",X,y+2,'j');
 textBlock(q.met?q.guest+' met '+q.met.name+'. '+palDays[q.day]:q.guest+' had a lovely day with '+q.from+'.',X,y+17,166,'b');
 btn('Picture',x,y+52,84,28,()=>openPicture('pal',{q}),'gold','camera');btn('Done',X+1,y+52,84,28,()=>hasBack()?goBack():dismiss(),'green');
 txt(q.mine?q.guest+' was home all along.':'',X,y+89,'c')
}
function palTurn(x,y,w,h,way,what,fn){btn('',x,y,w,h,fn,'gold');arrow(x+w/2,y+h/2,way);hits.at(-1).label=(way<0?'Previous ':'Next ')+what}
function palList(list,title,row,go){
 let pages=max(1,Math.ceil(list.length/PALROWS)),y=modalBox(266,title),x=X-85;palPage=clamp(palPage,0,pages-1);
 list.slice(palPage*PALROWS,(palPage+1)*PALROWS).forEach((q,i)=>{
  let v=y+i*62,[p,a,b]=row(q);frame(x,v,170,59,'w','d','h');if(p)petSprite(p,x+31,v+28,1,false,{},false);else spr('letterIcon',x+31,v+28);
  txt(a,x+62,v+9,'j','left');txt(cut(b,104),x+62,v+23,'b','left');txt(new Date(q.at).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}),x+62,v+38,'c','left');hit('Open '+a,x,v,170,59,()=>go(q))
 });
 if(pages>1){palTurn(x,y+190,40,27,-1,'page',()=>palPage=(palPage+pages-1)%pages);palTurn(x+42,y+190,40,27,1,'page',()=>palPage=(palPage+1)%pages)}
 btn('Done',pages>1?X+1:x,y+190,pages>1?84:170,27,()=>hasBack()?goBack():dismiss(),'green')
}
const palBookView=()=>palList(state.pals?.book||[],'Guest book',q=>[q,q.name,callKind(idOf(q))+', from '+q.from],openPalBye);
const palMailsView=()=>palList(state.pals?.mail||[],'Postcards',q=>[q.met||q.mine,'From '+q.from,q.guest+(q.met?' and '+q.met.name:"'s visit")],q=>{palMailNow=q;show('palmail')});
// ---- Sending one of ours
function openPalSend(){if(!palHome())return notify('Somebody has to live here first');palPick=0;let i=palFolk().indexOf(tank()?.pet);if(i>=0)palPick=i;palDraft=null;show('palsend')}
function palTicket(){
 let list=palFolk().filter(p=>palNameFine(p.name)),p=list[palPick%max(1,list.length)];if(!p)return null;
 if(!palDraft||palDraft.p!==p||palDraft.q.note!==palNote||palDraft.q.name!==p.name)palDraft={p,q:{...palLooks(p),id:floor(Math.random()*32**4),note:palNote,from:keeperName()}};
 return palDraft.q
}
function sendTicket(copy){
 let q=palTicket();if(!q)return Promise.resolve();
 return palGive(ticketWords(q),copy).then(ok=>{
  if(ok){let b=palBook();if(!b.sent.some(a=>a.id===q.id)){let {note,from,...look}=q;b.sent.unshift(look);b.sent.length=min(b.sent.length,PALSENT)}save();if(!copy)notify(q.name+' has sent its ticket!')}
  draw()
 })
}
function palSendView(){
 let q=palTicket();if(!q)return hasBack()?goBack():dismiss();
 let n=palFolk().filter(p=>palNameFine(p.name)).length,y=modalBox(314,'Who shall visit?'),x=X-85,turn=(s,fn)=>{fn(s);palDraft=null;fx('tap')};
 frame(x,y,170,80,'#a9d6a2','n','m');petSprite(q,X,y+36+round(sin(T*2)),2,false,{},false);txt(q.name,X,y+65,'b');
 if(n>1)for(let s of [-1,1])palTurn(s<0?x+4:x+142,y+24,24,30,s,'critter',()=>turn(s,d=>palPick=(palPick+d+n)%n))
 y+=86;txt('With a note from '+q.from,X,y,'c');frame(x,y+13,170,31,'h','d','w');txt(palNotes[palNote],X,y+24,'b');
 btn('Another note',x,y+48,170,24,()=>turn(1,d=>palNote=(palNote+d)%palNotes.length),'gold');
 textBlock('The ticket holds its looks, its name and '+q.from+"'s name. Nothing else. "+q.name+' stays here with you.',X,y+78,166,'c');
 let can=canSend();btn(can?'Send the ticket':'Copy the ticket',x,y+120,can?112:170,31,()=>sendTicket(!can),'green','letterIcon');if(can)btn('Copy',x+114,y+120,56,31,()=>sendTicket(true),'gold');
 btn('Done',x,y+155,170,24,()=>hasBack()?goBack():dismiss(),'gold')
}
// ---- Somebody tapped a link. On an iPhone it opens in the browser, which keeps a shop apart from the one on the Home Screen.
function palAskView(){
 let q=palAsk;if(!q)return hasBack()?goBack():dismiss();
 let a=q.ticket||q.card.met||{kind:'Frog',seed:3,coat:0,gender:'Male'},from=(q.ticket||q.card).from,who=q.ticket?q.ticket.name:'',y=modalBox(272,q.ticket?'A ticket for you!':'A postcard for you!'),x=X-85,gone=()=>{palAsk=null};
 frame(x,y,170,84,'#a9d6a2','n','m');petSprite(a,X-22,y+44+round(sin(T*2)),2,false,{},false);spr(q.ticket?'palCase':'letterIcon',X+34,y+52,2);
 textBlock(q.ticket?who+' would like to visit from '+from+"'s shop, and stay for a day.":from+' has sent you a postcard.',X,y+91,160,'b');
 btn(q.ticket?'Let it in!':'Read it',x,y+120,170,31,()=>{let c=q.code;gone();palTake(c)||dismiss()},'green','heart');
 textBlock('Do you play from your Home Screen? That shop is kept apart. Copy the ticket, and paste it there.',X,y+158,166,'c');
 btn('Copy it',x,y+196,84,27,()=>palGive(palWords(q.ticket?'A ticket for '+who:'A postcard from '+from,q.code),true).then(()=>draw()),'gold');btn('No thank you',X+1,y+196,84,27,()=>{gone();dismiss()},'gold')
}
function palsNewsView(){
 let y=modalBox(304,'Guests from friends!'),x=X-85;
 frame(x,y,170,58,'#a9d6a2','n','m');petSprite({kind:'Hedgehog',coat:0,seed:3,gender:'Male'},X-34,y+32,2,false,{},false);spr('palCase',X+2,y+40);petSprite({kind:'Frog',coat:0,seed:5,gender:'Male'},X+42,y+34,2,true,{},false);
 helpRows(y+64,[['letterIcon','Send a ticket','Pick a critter and send its ticket to a friend who plays.'],['palCase','It visits for a day','Their shop gets a guest. Yours never leaves home.'],['heart','A postcard comes back','They can send one to show who your critter met.']]);
 textBlock('Got a ticket? Tap its link, or copy the message and tap Paste a ticket.',X,y+197,166,'c');
 btn(hasBack()?'Done':'See the guests page',x,y+222,hasBack()?170:112,30,()=>{if(hasBack())goBack();else{dismiss();openPals()}},'green','palCase');if(!hasBack())btn('Later',x+114,y+222,56,30,dismiss,'gold')
}
