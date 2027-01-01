// The shopkeeper and typing names.
// ---- The shopkeeper. The player picks and names one before anything else. Saves from before the choice existed keep Mabel.
// state.keeper is absent until then. A practice habitat borrows the keeper of the real shop.
const keeperNames=['Mabel','Alfie'],EYES=[-17,-17];
const keeperOf=()=>(practice||state).keeper||{name:keeperNames[0],man:false},keeperName=()=>keeperOf().name;
// Head and shoulders, standing on y. The eyes are drawn on top, so they blink here too.
function keeperFace(man,x,y,size=1){
 let id=man?'keeperMan':'keeper',h=sprites[id].length;spr(id,x,y-h*size/2,size);
 let shut=blinking(KEEPER),l=round(x-size/2),v=round(y)+EYES[+man]*size;
 for(let e of [-3,5])if(shut)rect(l+(e-1)*size,v+size,4*size,size,'b');else{rect(l+e*size,v-size,2*size,4*size,'k');rect(l+e*size,v-size,size,size,'w')}
}
function keeperArt(x,y,size=1){keeperFace(keeperOf().man,x,y,size)}
// Saves are checked before this line of the script has run, so this has to be a function.
function validKeeper(k){return k==null||typeof k==='object'&&typeof k.man==='boolean'&&typeof k.name==='string'&&/^[A-Za-z][A-Za-z' -]{0,9}$/.test(k.name)}
// A new game asks before the first hint. Anyone else can change their mind from Settings or the Shop rank page.
const unstaffed=()=>!practice&&!state.keeper&&!state.tanks.length&&!state.known.length&&!state.wild?.set&&!carried().length;
let hiring=null;
function openKeeper(){hiring={...keeperOf()};waveAt=T;show('keeper')}
// The sign on the counter is the tightest place a name has to fit.
function cleanKeeper(s){s=String(s).replace(/[^A-Za-z' -]/g,'').replace(/^[' -]+/,'').trim().slice(0,10).trim();return s&&tw(s)<=52?s:''}
// ---- Typing. Every name is entered here, on keys drawn by the game, so the device's own box and keyboard never open.
// A real keyboard works too. allow lists the characters a name can hold, wide is its longest width, and done gets the finished name.
let typing=null;
const keyRows=['QWERTYUIOP','ASDFGHJKL','ZXCVBNM'],nameSigns={"'":"'",'-':'-','&':'&'};
function askName(o){typing={text:'',start:'',caps:true,signs:false,msg:'',wide:999,ideas:[],...o};typing.start=typing.text;typing.picked=!!typing.text;typing.caps=true;show('naming')}
function typeKey(k){
 let q=typing;if(!q||k.length!==1)return false;
 let base=q.picked?'':q.text;if(!q.allow.test(k))return false;
 if(!base&&!/[A-Za-z0-9]/.test(k)||k===' '&&/ $/.test(base))return true;
 if(q.first&&!base&&!q.first.test(k))return true;
 let next=base+k;if(next.length>q.max||tw(next)>q.wide){q.msg='No more room';fx('tap');return true}
 q.text=next;q.picked=false;q.msg='';q.caps=k===' '||k==='-';return true
}
function rubOut(){let q=typing;if(!q)return;q.text=q.picked?'':q.text.slice(0,-1);q.picked=false;q.msg='';q.caps=!q.text||/[ -]$/.test(q.text)}
function endTyping(keep){
 let q=typing,s=q?.text.trim();if(!q)return dismiss();
 if(keep&&!s){q.msg='Type a name first';return}
 typing=null;if(hasBack())goBack();else dismiss();if(keep){fx('win');q.done(s);save()}
}
function nameKeyed(e){
 if(e.ctrlKey||e.metaKey||e.altKey)return false;
 if(e.key==='Enter')endTyping(true);else if(e.key==='Escape')endTyping(false);else if(e.key==='Backspace')rubOut();else if(!typeKey(e.key))return false;
 return true
}
function namingView(){
 let q=typing;if(!q)return hasBack()?goBack():dismiss();
 let y=modalBox(276,q.title),x=X-85;hits.at(-1).fn=()=>endTyping(false);let back=hits.find(h=>h.label==='Go back');if(back)back.fn=()=>endTyping(false);
 frame(x,y,170,39,'w','d','g');let kind=q.kind,l=x+(kind||q.man!=null?36:12);
 if(kind)fine(1,()=>spr(kind,x+18,y+20));else if(q.man!=null){ctx.save();ctx.beginPath();ctx.rect(x+1,y+1,38,37);ctx.clip();keeperFace(q.man,x+18,y+41);ctx.restore()}
 let w=tw(q.text);if(q.picked)rect(l-2,y+13,w+4,13,'x');txt(q.text,l,y+15,'b','left');
 if(!q.picked&&T%1<.6)rect(l+w+(w?1:0),y+14,1,11,'j');rect(l-2,y+28,x+162-l,1,'p');
 txt(q.text.length+'/'+q.max,x+163,y+5,q.text.length>=q.max?'r':'c','right');
 txt(q.msg||(q.picked?'Type to replace it':q.hint||''),X,y+45,q.msg?'r':'c');
 let key=(s,kx,ky,kw,fn,colour='gold',label=s)=>{btn(s,kx,ky,kw,26,fn,colour);hits.at(-1).label=label};
 let v=y+58,press=k=>()=>{typeKey(k)},up=q.caps,digits=q.allow.test('1');
 if(q.signs){
 '1234567890'.split('').forEach((k,i)=>key(k,x+i*17,v,16,press(k)));
 let list=keys(nameSigns).filter(k=>q.allow.test(k));list.forEach((k,i)=>key(k,X-list.length*17+i*34,v+28,32,press(k)))
 }else keyRows.forEach((row,j)=>row.split('').forEach((k,i)=>{let c=up?k:k.toLowerCase();key(c,x+[0,8,25][j]+i*17,v+j*28,16,press(c),'gold',k)}));
 let v2=v+56,v3=v+84;
 if(!q.signs){btn('',x,v2,23,26,()=>{q.caps=!q.caps},up?'green':'gold');hits.at(-1).label='Capitals';let c=up?'w':'k',a=x+11;for(let i=0;i<6;i++)rect(a-i,v2+7+i,2*i+1,1,c);rect(a-2,v2+13,5,5,c)}
 {btn('',x+145,v2,25,26,rubOut,'gold');hits.at(-1).label='Rub out';let a=x+151,b=v2+13;for(let i=0;i<5;i++)rect(a+i,b-i,1,2*i+1,'k');rect(a+5,b-4,9,9,'k');line(a+7,b-2,a+11,b+2,'h');line(a+7,b+2,a+11,b-2,'h')}
 if(digits)key(q.signs?'ABC':'123',x,v3,33,()=>{q.signs=!q.signs},'gold','Numbers');else{key("'",x,v3,16,press("'"));key('-',x+17,v3,16,press('-'))}
 key('Space',x+36,v3,digits?134:134,press(' '));
 btn('Idea',x,y+176,54,30,()=>{let a=q.ideas.filter(s=>s!==q.text);if(!a.length)return;q.text=a[floor(Math.random()*a.length)];q.picked=true;q.msg='';q.caps=true;fx('tap')},'gold','leaf');
 btn('Use this name',x+57,y+176,113,30,()=>endTyping(true),q.text.trim()?'green':'off','tick');
 btn('Cancel',x,y+210,170,20,()=>endTyping(false),'gold')
}
function nameKeeper(){
 askName({title:'Name your shopkeeper',text:hiring.name,max:10,wide:52,man:hiring.man,allow:/[A-Za-z' -]/,first:/[A-Za-z]/,ideas:hiring.man?['Alfie','Rowan','Jasper','Otis','Finn','Hugo','Ravi','Kofi']:['Mabel','Willow','Hazel','Ivy','Nora','Poppy','Asha','Mei'],done:s=>{s=cleanKeeper(s);if(s)hiring.name=s}})
}
function keeperView(){
 let first=unstaffed(),y=modalBox(first?284:270,first?'Who runs the shop?':'Your shopkeeper');hiring??={...keeperOf()};
 if(first)textBlock('Pick a shopkeeper, then name them.',X,y+1,160,'b');let v=y+(first?16:2);
 [false,true].forEach((man,i)=>{
 let on=hiring.man===man,x=X-85+i*87,wave=on&&waving();
 frame(x,v,83,111,on?'y':'w',on?'j':'d',on?'m':'g');frame(x+5,v+5,73,84,'#7ea98a','j','m');
 ctx.save();ctx.beginPath();ctx.rect(x+8,v+8,67,78);ctx.clip();keeperBust(x+41,v+9,man,wave);rect(x+8,v+73,67,13,'e');rect(x+8,v+73,67,1,'f');rect(x+8,v+74,67,1,'g');rect(x+8,v+85,67,1,'d');keeperArms(x+41,v+9,man,wave);ctx.restore();
 txt(man?'Male':'Female',x+41,v+96,on?'j':'b');if(on){oval(x+71,v+13,7,7,'j');spr('tick',x+71,v+13)}
 hit(man?'Male shopkeeper':'Female shopkeeper',x,v,83,111,()=>{if(hiring.name===keeperNames[+hiring.man])hiring.name=keeperNames[+man];hiring.man=man;waveAt=T;fx('tap')})
 });
 v+=117;frame(X-85,v,170,42,'w','d','g');txt('Name',X-76,v+8,'c','left');txt(hiring.name,X-76,v+23,'b','left');btn('Change',X+17,v+8,62,26,nameKeeper,'gold');hits.at(-1).label='Change name';
 btn(first?'Open the shop':'Save changes',X-85,v+50,170,32,()=>{
 state.keeper={...hiring};hiring=null;dismiss();fx('win');chime(885);save();if(!first)notify(state.keeper.name+' is ready!')
 },'green',first?'shop':'heart');
 txt(first?'You can change this later in Settings.':'Changing this keeps all your progress.',X,v+92,'j')
}
// A new player's first tank is a gift, and the catch leads straight to it.
const homeless=()=>!!state.menus&&!practice&&!state.tanks.length&&carried().length>0;
