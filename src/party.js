// The valley party: the end of the story. Ellis holds it once all seven corners of the nature reserve are thriving.
// state.reserve.party is when it was first held. It can be held again at any time, nothing waits for it, and play goes on afterwards.
// A new ending line goes in partyLines, and a new part of the closing credits in rollLines.
const valleyHealed=()=>!!state.reserve&&notices.every(noticeDone),partyOpen=()=>introOpen('party')&&valleyReady(),partyHeld=()=>!!state.reserve?.party,
cornersGreen=()=>notices.filter(noticeDone).length,partyShut=()=>partyOpen()?'':valleyHealed()?'Opens very soon':cornersGreen()+' of '+notices.length+' corners thrive',
validParty=(r,nat)=>r.party==null||nat(r.party);
const PARTYX=300,PARTYFOLK=9,ROLLSPEED=17,PARTYPAUSE=3.4,lampInks=['o','g','l','q','i'];
let partyNow=null;
// ---- Who comes: everybody from the town who has been helped, and friends from the wild, the first ones and the newest.
const partyTown=()=>(state.street?.regulars||[]).flatMap((n,i)=>n?[i]:[]).slice(0,PARTYFOLK);
function wildFriends(){
 let all=(state.friends||[]).filter(f=>f.name),old=all.slice(-4).reverse(),list=[...old,...all.filter(f=>!old.includes(f))];
 for(let id of keys(state.reserve?.homes||{}))if(!list.some(f=>idOf(f)===id))list.push({kind:baseOf(id),...(breedOf(id)&&{breed:breedOf(id)}),coat:0,seed:7,name:''});
 return list
}
function partyGuests(){
 let all=wildFriends(),dry=all.filter(f=>!inWater(f.kind)).slice(0,9),wet=all.filter(f=>inWater(f.kind)).slice(0,3),g=state.pals?.here;
 if(g&&!inWater(g.kind))dry.splice(4,0,g);return {town:partyTown(),dry:dry.slice(0,9),wet}
}
// What Ellis says. Each line is true for this player, and a line with nothing to tell is left out.
function partyLines(){
 let named=(state.friends||[]).filter(f=>f.name),first=named.at(-1),total=Object.values(state.reserve.homes).reduce((a,b)=>a+b,0),town=partyTown().length,log=Object.entries(state.log||{}).filter(([,e])=>e.first).sort((a,b)=>a[1].first-b[1].first)[0],
 day=n=>new Date(n).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
 return [
  'You came! And look who else did.',
  'When we met, this valley was bare earth. I had nearly given up on it.',
  first&&'Then '+first.name+' the '+lowName(callKind(idOf(first)))+' came home, on '+day(first.at)+'.',
  total>1&&'Now '+total+' critters live free, and every one of them grew up with you.',
  town>1&&'And '+town+' people came from the town. You have helped every one of them.',
  log&&'It all began with one '+lowName(callKind(log[0]))+'. And now look at all this!',
  'No fireworks tonight. They scare everybody. We asked the glow-worms instead.',
  'Thank you, '+keeperName()+'. From all of us.'
 ].filter(Boolean)
}
const LIGHTLINE=()=>partyNow.lines.length-2;
// ---- The closing credits. Each row is its words, its ink, and how far it stands below the one before.
function rollLines(){
 let out=[],big=s=>out.push([s,'g',26]),row=(s,ink='w',gap=12)=>wrap(s,min(W-20,180)).forEach((a,i)=>out.push([a,ink,i?11:gap])),n=(a,one,many)=>row(a+' '+(a===1?one:many)),
 log=Object.values(state.log||{}),named=(state.friends||[]).filter(f=>f.name),town=partyTown();
 out.push(['Tiny Habitat','g',0,2]);row('The valley is green again','h',28);
 big('Brought back by');row(keeperName()+' of '+shopData().name);
 if(named.length){big('With the help of');for(let f of named.slice().reverse().slice(0,60))row(f.name+' the '+lowName(callKind(idOf(f))));if(named.length>60)row('and '+(named.length-60)+' more','h')}
 if(town.length){big('From the town');for(let i of town)row(locals[i][0]+', '+locals[i][1].toLowerCase())}
 big('In the valley');row('Ellis, the warden');
 big('Along the way');n(state.known.length,'species met','species met');let born=state.cards?.hatched||0,pics=log.reduce((a,e)=>a+(e.pics?.length||0),0),moons=state.moon?.got.length||0;
 if(born)n(born,'baby raised','babies raised');if(moons)n(moons,'Moonlit critter','Moonlit critters');if(pics)n(pics,'photo taken','photos taken');
 big('The real world');row('Every fact comes from people who study and protect wild animals. They are named under Settings, Credits.');row('There are real valleys like this one, and people like Ellis in most of them.','h',18);
 big('And you');row('Thank you for looking after small things.');row('The shop opens as usual tomorrow.','h',30);return out
}
function openParty(){
 if(!partyOpen())return notify(partyShut());
 leaveGame();cameFrom=null;hideCritter();tool='';zoom=null;arranging=null;landCard=null;dismiss();scene='party';
 partyNow={at:T,line:0,lineAt:T,lines:partyLines(),guests:partyGuests(),cheer:0,roll:null,page:0};fanfare('fresh');save()
}
function partyNext(){
 let q=partyNow;if(!q||q.roll)return;if(q.cheer)return startRoll();
 if(T-q.lineAt<.35)return;
 if(q.line<q.lines.length-1){q.line++;q.lineAt=T;fx(q.line===LIGHTLINE()?'win':'tap');return}
 q.cheer=T||.01;fanfare('grand');holdParty()
}
// It counts as held from the cheer on, so leaving during the credits loses nothing.
function holdParty(){if(partyHeld())return;state.reserve.party=floor(now());gain('party');checkPrizes(now());save()}
function startRoll(){let q=partyNow;if(q.roll)return;q.roll=rollLines();q.rollAt=T;q.page=0;fx('tap')}
function leaveParty(){
 let done=!!partyNow?.cheer;partyNow=null;landMan={x:170,v:.5,path:[],dir:-1,stamp:T};landSnap=true;landFree=false;landCard=null;scene='valley';dismiss();if(done)show('partydone')
}
// ---- Lights on a string, between two posts. lit runs from 0 to 1, and they come on one after the other.
function lampString(x,y,w,sag,n,lit){
 let t=calmOn()?0:T,at=u=>y+sag*4*u*(1-u);for(let i=0;i<w;i+=2)rect(x+i,round(at(i/w)),2,1,'k');
 for(let i=0;i<n;i++){let u=(i+.5)/n,a=round(x+w*u+(lit?sin(t*.9+i)*.7:0)),b=round(at(u)),on=lit*n>i,ink=lampInks[i%5];if(on)alpha(.16,()=>oval(a,b+7,10,10,'h'));rect(a-1,b,2,3,'k');oval(a,b+7,5,5,'k');oval(a,b+7,4,4,on?ink:'C');rect(a-3,b+6,7,1,on?'h':'D');if(on)rect(a-2,b+4,2,2,'w')}
}
function lampPost(x,top,foot){rect(x-2,top,4,foot-top,'k');rect(x-1,top,2,foot-top,'d');oval(x,top,3,2,'k');oval(x,foot,5,2,'#12232e55')}
// The evening it happens in, whatever the time really is.
function duskly(fn){let d=new Date(now()),was=nowIs;d.setHours(19,30,0,0);nowIs=+d;try{return fn()}finally{nowIs=was}}
const petals=(t,n,wide,tall,top=0,left=0)=>{for(let i=0;i<n;i++){let y=(i*53+t*(11+i%5*3))%tall,x=(i*37+sin(t*.9+i)*9+wide*2)%wide;rect(round(left+x),round(top+y),2+i%2,2,['i','w','g','o'][i%4])}};
function partyScene(){
 if(!partyNow||!valleyReady()){partyNow=null;scene='home';return home()}
 let q=partyNow,t=calmOn()?0:T,age=calmOn()?99:T-q.at,lx=PARTYX-round(W/2),lit=q.line>=LIGHTLINE()?calmOn()||q.line>LIGHTLINE()?1:clamp((T-q.lineAt)/2.2,0,1):0,cheer=q.cheer&&!q.roll,glad=cheer&&!calmOn();
 duskly(()=>{valleySky();paintValley(lx);
  if(cornerLevel('frog')&&seasonOf()<3)for(let i=0;i<3;i++)ripple(corners.frog[0]-lx-44+i*20,landY(corners.frog[1])-4+i*5,7,i)
 });
 alpha(.42,()=>rect(0,0,W,H,'#231b47'));for(let i=0;i<20;i++)alpha(.5+.4*sin(t*1.7+i),()=>dot(3+i*41%(W-6),5+i*23%max(8,landTop()-40),'w'));
 // Dark bushes along the front, behind the words.
 rect(0,H-50,W,50,'#16352f');for(let i=0;i<12;i++)oval(i*W/11,H-52+i%3*3,17,15,'#16352f');for(let i=0;i<9;i++)oval(9+i*W/8,H-46+i%2*4,13,11,'#1f473b');
 let top=landTop()-4,acts=[],walk=(i,x,late=0)=>{let from=i%2?W+24:-24,u=clamp((age-.5-i*.33-late)/2.5,0,1);return {x:from+(x-from)*u,go:u<1,dir:x>from?1:-1}};
 acts.push([landY(.44),()=>{lampPost(9,top,landY(.44));lampPost(W-9,top,landY(.44));lampString(9,top+3,W-18,15,9,lit)}]);
 let {town,dry,wet}=q.guests,span=W-34;
 town.forEach((id,i)=>{let n=town.length,x=17+(i+.5)*span/n,y=landY(i%2?.5:.57),a=walk(i,x);acts.push([y,()=>customerArt(id,a.x,y-(glad?round(abs(sin(T*6+i*1.3))*4):0),a.go?sin(T*13+i):0,a.go?a.dir:x<W/2?1:-1)])});
 // Ellis and the keeper stand in the middle, in front of everybody.
 {let y=landY(.66);for(let [id,x] of [[ELLIS,W/2-15],[KEEPER,W/2+15]])acts.push([y,()=>customerArt(id,round(x),y-(glad?round(abs(sin(T*6+x))*3):0),0,id===ELLIS?1:-1)])}
 let small=(f,i,x,v,late)=>{let y=landY(v),[w,h]=spriteSize(f),a=walk(i,x,late),hop=a.go||glad?round(abs(sin(T*(a.go?9:6)+i*1.7))*5):0;acts.push([y,()=>{oval(a.x,y,round(w*.42),2,'#12232e55');petSprite({...f,born:undefined},round(a.x),y-round(h/2)-hop,1,a.go?a.dir<0:x>W/2,{},false)}])};
 let back=dry.slice(0,5),front=dry.slice(5);back.forEach((f,i)=>small(f,i,20+(i+.5)*(W-40)/back.length,i%2?.755:.735,1.2));
 front.forEach((f,i)=>small(f,i+1,14+(i+.5)*(W/2+6)/front.length,i%2?.9:.87,2));
 acts.sort((a,b)=>a[0]-b[0]);for(let [,fn] of acts)fn();
 // Those who live in water watch from the pond.
 wet.forEach((f,i)=>{let n=wet.length,x=W/2+44+(i+.5)*(W/2-48)/n,y=landY(.88)+i%2*7;alpha(.9,()=>petSprite({...f,born:undefined},round(x),y+round(sin(t*1.6+i*2)*1.5),1,true,{},false));ripple(x,y+6,6,i)});
 if(lit)for(let i=0;i<22;i++){let x=(i*47+sin(t*.5+i)*9+W)%W,y=landTop()+30+(i*31+cos(t*.4+i*2)*8)%max(30,H-70-landTop()-34);if(lit*22>i)alpha(.35+.35*sin(t*1.5+i*2),()=>{oval(x,y,3,3,'y');dot(x,y,'h')})}
 if(cheer){petals(t,34,W,H-70);for(let i=0;i<7;i++){let g=calmOn()?.4:(T*.35+i/7)%1;alpha(1-g,()=>spr('heart',round(W*(i+.5)/7),landY(.5)-58-round(g*26)))}}
 if(q.roll)return rollScene();
 let y=H-62;frame(X-93,y,186,58,'w','d','h',3);frame(X-89,y+4,36,50,'#d6eed8','j','w');clipTo(X-87,y+6,32,46,()=>personHead(ELLIS,X-71,y+9,false));
 if(cheer){txt('Hooray!',X+20,y+14,'j','center',2);textBlock('Everybody is so glad you came.',X+20,y+35,140,'b')}
 else{txt('Ellis',X-46,y+6,'j','left');wrap(q.lines[q.line],134).forEach((s,i)=>txt(s,X-46,y+18+i*10,'b','left'));if(calmOn()||T%1<.6)spr('goto',X+83,y+49)}
 hit('Next',0,26,W,H-26,partyNext);
 btn(cheer?'Carry on':'Leave',W-62,4,58,22,cheer?startRoll:leaveParty,cheer?'green':'gold')
}
// The names go by over the darkened valley. With less movement on, they come a page at a time.
function rollScene(){
 let q=partyNow,top=32,foot=H-10,y=0,still=calmOn(),rows=q.roll.map(a=>[...a.slice(0,2),y+=a[2],a[3]||1]),tall=y+20,view=foot-top,pages=1+max(0,Math.ceil((tall+4-view)/(view-30))),up=still?max(-4,min(q.page*(view-30)-4,tall-view)):(T-q.rollAt)*ROLLSPEED-view*.55;
 alpha(.72,()=>rect(0,0,W,H,'#14122e'));for(let i=0;i<30;i++)alpha(.35+.3*sin((still?0:T)*1.6+i),()=>dot(4+i*41%(W-8),8+i*67%(H-16),i%3?'x':'w'));
 clipTo(0,top,W,view,()=>{for(let [s,ink,at,size] of rows){let v=round(top+at-up);if(v>top-20&&v<foot+4)txt(s,X,v,ink,'center',size)}});
 if(still){let last=q.page>=pages-1;btn(last?'Finish':'Next page',W-78,4,74,22,()=>{if(last)leaveParty();else q.page++},'green')}
 else{if(top+tall-up<top+10)return leaveParty();btn('Skip',W-50,4,46,22,leaveParty,'gold')}
}
// ---- A picture of everybody, for the last page and to keep.
function partyPrint(x=8,y=8,w=160,h=128){
 let g=partyNow?.guests||partyGuests(),foot=y+h;rect(x,y,w,h,'#4a4a7c');rect(x,y+round(h*.28),w,h,'#7c6a94');rect(x,y+round(h*.44),w,h,'#c98f8c');for(let i=0;i<5;i++)oval(x+12+i*38,y+round(h*.66)+i%2*4,30,15,'#4f6f5c');
 rect(x,y+round(h*.68),w,h,'#5f9a50');for(let i=0;i<22;i++)rect(x+4+i*37%(w-8),y+round(h*.72)+i*19%round(h*.25),3,1,'#4a8246');for(let i=0;i<14;i++)alpha(.7,()=>dot(x+5+i*43%(w-10),y+4+i*17%round(h*.3),'w'));
 lampString(x,y+5,w,9,8,1);let town=g.town.slice(0,4),people=[...town.slice(0,2),ELLIS,KEEPER,...town.slice(2)],n=people.length,gap=min(30,(w-22)/max(1,n-1));
 people.forEach((id,i)=>customerArt(id,round(x+w/2+(i-(n-1)/2)*gap),foot-24-(id===ELLIS||id===KEEPER?0:5),0,i<n/2?1:-1));
 g.dry.slice(0,5).forEach((f,i,a)=>{let [,sh]=spriteSize(f),u=round(x+w/2+(i-(a.length-1)/2)*31),v=foot-5-i%2*4;oval(u,v,9,2,'#12232e55');petSprite({...f,born:undefined},u,v-round(sh/2),1,u>x+w/2,{},false)})
}
// ---- Pages.
function partyNewsView(){
 let y=modalBox(338,'The valley is healed!'),x=X-85;frame(x,y,170,94,'k','g','w',2);clipTo(x+3,y+3,164,88,()=>partyPrint(x+3,y-1,164,92));
 helpRows(y+100,[['leaf','Every corner thrives','All seven are green again. You did that.'],['ribbon','Ellis has a surprise','A party in the valley, for you and all your friends.'],['clockIcon','There is no rush','The lights stay up. Go whenever you like.']]);
 btn('Go to the party',x,y+232,112,31,openParty,'green','heart');btn('Later',x+114,y+232,56,31,()=>hasBack()?goBack():dismiss(),'gold');textBlock('Find it later under Reserve. The game goes on after it.',X,y+268,164,'c')
}
function partyDoneView(){
 let y=modalBox(302,'The story goes on'),x=X-85;frame(X-83,y,166,134,'e','d','h',1);clipTo(X-80,y+3,160,128,()=>partyPrint(X-80,y+3));
 textBlock('The valley is green, and it will stay that way. Your shop, your critters and everything still to find are waiting.',X,y+142,164,'b');
 btn('Picture',x,y+190,84,30,()=>openPicture('party',{at:state.reserve?.party||now()}),'gold','camera');btn('Again',X+1,y+190,84,30,openParty,'gold');hits.at(-1).label='Hold it again';btn('Carry on',x,y+224,170,31,dismiss,'green','heart')
}
const partyTip=()=>partyOpen()&&!partyHeld()?[['Ellis is ready for the party in the valley. Tap here to go.',openParty]]:[];
