art('ellisHead','..................................... ..................................... ..................................... ..................................... ..................................... .............kkkkkkkkkkk............. ...........keeffffffffffdk........... ..........keeffffffffffffdk.......... .........keeffffffffffffffdk......... .........keeffffffffffffffdk......... .........keeffffffffffffffdk......... .........keeffffffffffffffdk......... ........kbbccccccccccccccccbk........ ........kbbccccccccccccccccbk........ ....kkkkkkkkkkkkkkkkkkkkkkkkkkkkk.... ..keeefffffffffffffffffffffffffdddk.. ..kkdddddddddddddddddddddddddddddkk.. ....kkkkkkkkkkkkkkkkkkkkkkkkkkkk..... .......k444444111444444414444k....... .......k444441111114441111444k....... ......k44444111111111111144166k...... .......k444411ccccc111ccccc16k....... .......k11111cw1111c1cw1111c6k....... ......k11ccccc11111ccc11111c1k....... ......k122111c11111c1c11111c2k....... .......k11111c11111c1c11111ck........ ........k41113ccccc111ccccc2k........ .........k111333111111113332k........ .........k411111111b11b1116k......... .........k6611111661bb1166k.......... .........k6661166116611666k.......... .........k6666666666666662k.......... ..........kk666666666666kk........... ............kk66666666kk............. ..............kkkkkkkk............... .....................................');
art('ellisBody','..........k222222k......... ........kkk222222kk........ ......kk7wwwwwwww77kk...... .....k7887wwwggww9999k..... ....k788779wwffDD99999k.... ....k788779wwggDD99999k.... ....k788779wwggDD9www9k.... ....k788779wwggDD99999k.... ....k7887g9wwggDD99999k.... ....k788779wwggDD99999k.... ...k7887779wwwgDD979999k... ...k78877g9wwwwDD979999k... ...k7887779wwwwDD979999k... ...k7887779wwwwDD979999k... ....k9999g9wwwwDD99999k.... .....kkkkkkkkkkkkkkkkk..... ........................... ...........................');
// Walking round the nature reserve: the keeper, the warden, and the old friends who live there.
// Nothing here pays, and nothing waits to be done. state.reserve.walk is when the player first came.
looks.push({id:'ellis',swap:{1:'p',2:'#dd9a7c',3:'i',4:'C',5:'D',6:'#515062',7:'j',8:'l',9:'a'}});
const ELLIS=11,CORNERCAP=3,valleyBar=()=>H-65,
// Which corner a friend goes to. A kind with a notice belongs to its own corner. The rest follow the kind of place they live in.
placeCorner={river:'frog',lake:'frog',pond:'frog',meadow:'butterfly',wood:'hedgehog',heath:'spider',wall:'lizard',cave:'lizard',glass:'lizard',dune:'lizard',shore:'shore',sea:'shore'},
friendCorner=k=>{let b=baseOf(k);return noticeFor(b)?.id||({Earthworm:'cricket','Slow worm':'cricket',Newt:'glow',Toad:'glow'})[b]||placeCorner[wildLife[b][0]]},
inWater=k=>isFish(k)||k==='Axolotl',valleyReady=()=>!!state.reserve&&!practice;
const landEnd=()=>max(0,LANDW-W);
let landX=0,landFree=false,landSnap=true,landMan=null,landCard=null,landCast=null,landArt=null,farArt=null,homecoming=null,wardenSaid=0;
const gateAt=()=>({x:46,v:landPath(46),path:[],dir:1,stamp:T});
function visitReserve(){
 if(!valleyReady())return show('reserve');
 // Good news comes first, and its page leads on to here.
 openReserve();if(panel!=='reserve')return;
 let first=!state.reserve.walk;leaveGame();cameFrom=null;hideCritter();scene='valley';tool='';zoom=null;arranging=null;dismiss();
 landCard=null;landCast=null;landSnap=true;landFree=false;homecoming=null;landMan=landMan&&!first?{...landMan,path:[],stamp:T}:gateAt();
 if(first){state.reserve.walk=floor(now());fanfare('fresh');show('walknews')}
 // Somebody who has only just been let go runs home from the gate, and the view goes with them.
 let a=lastRelease,f=state.friends?.[0];if(a&&!a.walked&&f?.name===a.name&&f.kind===a.p.kind){a.walked=true;homecoming={at:f.at,name:f.name,from:0};landMan=gateAt()}
 save()
}
// ---- Who is about. Up to three friends in each corner: the newest, and then others in turn, a different few each day.
// Those who were let go without a name are there as well, and so are any that no longer have a page.
function castLand(){
 let key=[state.friends?.length,state.friends?.[0]?.at,dateKey(now()),Object.values(state.reserve.homes).reduce((a,b)=>a+b,0),seasonOf(),H].join();if(landCast?.key===key)return landCast.list;
 let list=[],day=floor(now()/DAY),by=Object.fromEntries(cornerIds.map(k=>[k,[]])),named={};
 for(let f of state.friends||[]){by[friendCorner(f.kind)].push(f);named[idOf(f)]=(named[idOf(f)]||0)+1}
 for(let k of cornerIds){
  let all=by[k],cap=k==='shore'?2:CORNERCAP,rest=all.slice(1),turn=rest.length?day%rest.length:0,here=[...all.slice(0,1),...rest.slice(turn),...rest.slice(0,turn)].slice(0,cap).map(f=>({f}));
  for(let id of keys(state.reserve.homes))if(here.length<cap&&friendCorner(id)===k&&state.reserve.homes[id]>(named[id]||0))here.push({f:{kind:baseOf(id),...(breedOf(id)&&{breed:breedOf(id)}),coat:0,seed:7,name:''},n:state.reserve.homes[id]});
  let [x,v,a,b]=corners[k],wet=here.filter(q=>inWater(q.f.kind)),dry=here.filter(q=>!inWater(q.f.kind));
  here.forEach(q=>{
   let w=wet.includes(q),set=w?wet:dry,i=set.indexOf(q),n=set.length,half=w?a-(k==='shore'?16:26):a-10;
   q.k=k;q.wet=w;q.seed=(floor(q.f.at||0)/1000+i*977)%997;q.range=round(half/n*.7);q.x=x+round(half*((2*i+1)/n-1));
   // On land they keep to the near side, in front of whatever grows there. By water they sit on the bank.
   let pool=k==='frog'||k==='shore';q.v=w?v+(i%2?.02:-.01):pool?v-b*1.35-(i%2)*.04:v+b*(.35+i%2*.5);q.kin=!!q.f.at&&newsOf(q.f).some(a=>a.c===2&&!a.new);list.push(q)
  })
 }
 landCast={key,list};return list
}
const fliers=['Butterfly','Firefly','Ladybird'],asleepNow=f=>seasonOf()===3&&wildLife[baseOf(f.kind)][4]?'winter':!!profileOf(f.kind).nocturnal!==(clockPhase()==='Night')&&!(profileOf(f.kind).nocturnal&&clockPhase()==='Dusk')?'nap':'';
// Where somebody is at this moment: across, down, lifted off the ground, and which way they face.
function whereNow(q){
 let t=calmOn()?0:T,nap=asleepNow(q.f),hi=q.hi!=null&&T-q.hi<1.8?T-q.hi:null,s=t*(q.wet?.34:.2)+q.seed,slow=sin(s)+.28*sin(s*2.3),x=q.x,lift=0,flip=false,k=baseOf(q.f.kind);
 if(homecoming&&q.f.at===homecoming.at&&q.f.name){
  homecoming.from||=T;let f=calmOn()?1:clamp((T-homecoming.from-.6)/6.4,0,1);
  if(f<1){let g=f*f*(3-2*f),m=min(1,g/.82),e=clamp((g-.82)/.18,0,1),u=40+(q.x-40)*m;return {x:u,v:landPath(u)+(q.v-landPath(u))*e,lift:round(abs(sin(T*9))*6),flip:false,nap:''}}
  homecoming=null;landFree=true;q.hi=T;chime(900);notify(q.f.name+' has found a home!')
 }
 if(!nap){x+=slow*q.range*.78;flip=cos(s)+.64*cos(s*2.3)<0;if(hi==null&&fliers.includes(k))lift=9+round(sin(t*3+q.seed)*4);else if(!q.wet&&['Frog','Cricket','Toad'].includes(k))lift=round(max(0,sin(t*6+q.seed))*3)}
 if(hi!=null)lift+=round(abs(sin(hi*7))*7);return {x,v:q.v,lift,flip,nap}
}
// ---- The keeper walks along the path, and leaves it only to go straight up or down to somewhere.
function dryLand(x,v){
 x=clamp(x,40,LANDW-46);v=clamp(v,.3,.97);if(x>70&&x<212)v=max(v,.44);
 for(let k of ['frog','shore']){let [a,b,w,h]=corners[k];if(abs(x-a)<w+8&&v>b-h-.07)v=b-h-.09}return [x,v]
}
function strollTo(x,v){
 let m=landMan;[x,v]=dryLand(x,v);landFree=false;let way=[];if(abs(x-m.x)>46){let d=x>m.x?1:-1;way.push([m.x,landPath(m.x)]);for(let u=m.x+d*24;(x-u)*d>0;u+=d*24)way.push([u,landPath(u)]);way.push([x,landPath(x)])}
 way.push([x,v]);m.path=way;m.far=abs(x-m.x)>200
}
function stepLand(){
 let m=landMan??=gateAt(),dt=clamp(T-m.stamp,0,.2),go=dt*(m.far?125:66),D=landBase()-landTop();m.stamp=T;
 if(calmOn()&&m.path.length){[m.x,m.v]=m.path.at(-1);m.path=[]}
 while(go>0&&m.path.length){let [x,v]=m.path[0],a=x-m.x,b=(v-m.v)*D,l=Math.hypot(a,b);if(abs(a)>1)m.dir=a>0?1:-1;if(l<=go){m.x=x;m.v=v;go-=l;m.path.shift()}else{m.x+=a/l*go;m.v+=b/l/D*go;go=0}}
 // The view follows the keeper, or whoever is on the way home. A drag looks around on its own.
 let end=landEnd(),who=homecoming&&castLand().find(q=>q.f.at===homecoming.at&&q.f.name),at=who?whereNow(who).x:m.x;
 if(landSnap){landX=clamp(at-W/2,0,end);landSnap=false}
 else if(down?.drag!=='valley'||!down.moved)if(who||!landFree){let to=clamp(at-W/2,0,end),d=to-landX;landX=abs(d)<.6||calmOn()?to:landX+d*min(1,dt*4)}
 landX=clamp(landX,0,end)
}
function panValley(d,x){d.cam??=landX;if(!d.moved||abs(x-d.sx)<6)return;landX=clamp(d.cam-x+d.sx,0,landEnd());landFree=true}
// ---- The warden walks round during the day, a different place every two hours, and is by the hut after dark.
const rounds=[[170,.5],[300,.49],[448,.5],[590,.47]];
function wardenSpot(){let [x,v]=clockPhase()==='Night'||!state.reserve.walk||now()-state.reserve.walk<HR?rounds[0]:rounds[floor(now()/HR/2)%rounds.length];return {x:x+(calmOn()?0:round(sin(T*.13)*5)),v}}
function wardenLines(){
 let q=followed(),f=(state.friends||[])[0],s=seasonOf(),h=healthNow(),out=[];
 if(newsWaiting().length)out.push(['I have a picture of '+newsWaiting().at(-1).f.name+' for you!','See it',()=>openNews()]);
 if(partyOpen()&&!partyHeld())out.push(['Everything is ready for the party. Will you come?','Yes!',openParty]);
 out.push([['It is a tired old place. Every critter you bring helps it grow back.','Look how green it is getting! That is thanks to you.','I have never seen it look as good as this.'][h]]);
 if(f)out.push(['I often see '+f.name+' by the '+corners[friendCorner(f.kind)][4].replace(/^The /,'').toLowerCase()+'. It looks happy there.','Find',()=>meetFriend(f)]);
 if(q)out.push([met(q.kind)?bigFirst(groupOf(q,2))+' need the most help just now.':'There is a notice up for somebody you have not met yet.','Notice',()=>openNotice(q)]);
 out.push([['Listen! Everything is waking up after the winter.','The flowers are at their best in the sun. So are the insects.','They are all eating well, to be ready for the winter.','It looks empty now, but many of them are asleep under our feet.'][s]]);
 if(lookoutOpen())out.push([wildSeen()?'You have seen '+wildSeen()+' wild animals from the hide. There is always somebody new.':'The hide is open! Sit quietly, and see who comes to the river.','The hide',openHide]);
 if(clockPhase()==='Night')out.push(['Walk softly. This is when the night animals come out.']);if(!partyOpen()&&cornersGreen()>1)out.push([cornersGreen()+' of our seven corners thrive now. When they all do, we should have a party!']);if(partyHeld())out.push(['I never did take those lights down. Shall we have another party?','Yes!',openParty]);return out
}
const bigFirst=s=>s.replace(/^./,a=>a.toUpperCase());
function talkWarden(){let w=wardenSpot();strollTo(w.x+(landMan.x<w.x?-25:25),w.v+.02);landCard={warden:wardenSaid++};fx('tap')}
// ---- Saying hello. The keeper goes over, and the friend is glad to see them.
function greetFriend(q){
 landMan??=gateAt();
 let p=whereNow(q);strollTo(p.x+(landMan.x<p.x?-24:24),q.v);if(!p.nap){q.hi=T;chime(740)}else fx('tap');landCard={q}
}
function meetFriend(f){
 let q=castLand().find(a=>a.f===f);if(!q){let list=castLand(),k=friendCorner(f.kind),i=list.findIndex(a=>a.k===k);if(i<0)return;list[i].f=f;q=list[i]}
 greetFriend(q)
}
function friendSays(q){
 let f=q.f,w=lifeOf(f),nap=asleepNow(f),name=f.name;
 if(!name)return q.n>1?'One of '+q.n+' '+plural(lowName(kindOf(f)),q.n)+' you have let go here.':'You let this one go without a name. It is doing well.';
 return nap==='nap'?name+' is asleep. It comes out '+(profileOf(f.kind).nocturnal?'at night.':'by day.'):(nap||seasonOf()===3?w[3]:w[2]).replaceAll('NAME',name)
}
function daysFree(at){let n=floor((now()-at)/DAY);return n<1?'Free since today':'Free for '+n+(n===1?' day':' days')}
// ---- The card at the top says who or what was touched. Touching the ground puts it away.
function drawCard(){
 let c=landCard;if(!c)return;let l=X-93,y=35,w=186,say='',name='',sub='',go=null;
 if(c.q){let f=c.q.f;name=f.name||kindOf(f);sub=f.name?daysFree(f.at):'';say=friendSays(c.q);if(f.name)go=['Pictures',()=>newsAlbum(f)]}
 else if(c.hide){name='The hide';say=lookoutReady()?'Ellis has nearly finished mending it. It opens very soon.':'Ellis is mending it, for watching wild animals. It opens when you have met '+HIDENEED+' species. You have met '+state.known.length+'.'}
 else if(c.warden!=null){let list=wardenLines(),a=list[c.warden%list.length];name='Ellis, the warden';say=a[0];go=a[1]?[a[1],a[2]]:['Notices',()=>show('reserve')]}
 else{let n=cornerLevel(c.corner),q=cornerOf(c.corner);name=corners[c.corner][4];sub=q?popNames[n]:'';say=!q?'The tide comes in here. Sea animals and crabs go home to these pools.':n===3?'It is as good as new, and full of life.':n?'It is coming back. '+(q.need-popOf(q))+' more '+(met(q.kind)?groupOf(q,q.need-popOf(q)):'critters')+' would finish it.':'Bare ground for now. '+(met(q.kind)?bigFirst(groupOf(q,2))+' would bring it back to life.':'It waits for a critter you have not met.');if(q)go=['Notice',()=>openNotice(q)]}
 let lines=wrap(say,134),foot=go||sub,h=max(50,21+lines.length*10+(foot?17:4));hit('',l,y,w,h,()=>{});frame(l,y,w,h,'w','d','h',3);
 frame(l+4,y+4,34,h-9,c.q?.f.moonlit?'#dfe6ff':'#d6eed8','j','w');
 if(c.q)petSprite({...c.q.f,born:undefined},l+21,y+round(h/2)-1,1,false,{},!!asleepNow(c.q.f));else if(c.warden!=null)clipTo(l+6,y+6,30,h-13,()=>personHead(ELLIS,l+21,y+5,false));else if(c.hide)spr('camera',l+21,y+round(h/2)-1,2);else if(cornerOf(c.corner))petSprite({kind:cornerOf(c.corner).kind,coat:0},l+21,y+round(h/2)-1,1,false,met(cornerOf(c.corner).kind)?{}:Object.fromEntries(keys(P).map(a=>[a,'c'])),false);else spr('shell',l+21,y+round(h/2)-1,2);
 txt(name,l+43,y+6,'j','left');if(sub)txt(sub,l+43,y+h-15,'c','left');lines.forEach((s,i)=>txt(s,l+43,y+18+i*10,'b','left'));
 if(go)btn(go[0],l+w-52,y+h-20,48,16,go[1],'green');
 btn('',l+w-15,y+3,12,12,()=>{landCard=null},'gold');hits.at(-1).label='Close';for(let i=0;i<4;i++){dot(l+w-11+i,y+7+i,'k');dot(l+w-8-i,y+7+i,'k')}
}
// ---- The scene.
function signPost(k){
 let [x,v,a,b]=corners[k],n=cornerLevel(k),back=v<.5,u=x+(back?-a+6:a-22),y=landY(back?v+b+.055:v-b-.06);return {k,x:u,y,n}
}
function drawSign({k,x,y,n}){
 let u=round(x-landX);rect(u-2,y-10,4,11,'k');rect(u-1,y-10,2,10,'d');frame(u-12,y-22,24,13,'f','d','h',1);
 if(k==='shore')spr('shell',u,y-16);else for(let i=0;i<3;i++){rect(u-8+i*6,y-18,5,5,'b');rect(u-7+i*6,y-17,3,3,i<n?popColours[n]:'D')}
}
function valleySky(){
 let s=seasonOf(),top=landTop(),t=calmOn()?0:T,ink=[['#8fd0e6','#b9e4ea','#e3f2d8'],['#7fc8ec','#aedcf0','#dff1e0'],['#e9bd86','#f3d5a3','#fae8c6'],['#aec7da','#cbdce8','#e6eef3']][s];
 for(let i=0;i<3;i++)rect(0,round(top*i/3),W,round(top/3)+2,ink[i]);
 if(clockPhase()!=='Night'){oval(W-34,54,9,9,s===3?'w':'h');oval(W-34,54,7,7,s===3?'h':'g')}
 for(let i=0;i<3;i++){let x=((i*97+t*(1.5+i*.5)-landX*.12)%(W+60)+W+60)%(W+60)-30;cloud(x,47+i*13,1,'w',s===2?'#f3dcb4':'u')}
 // Geese in the autumn and swallows in the summer.
 if(!calmOn()&&s===2&&t%40<16)for(let i=0;i<7;i++){let x=W+20-(t%40)*(W+60)/16+abs(i-3)*7,y=52+abs(i-3)*0+(i-3)*5+abs(i-3),f=floor(t*4+i)%2;rect(x-2,y-f,2,1,'A');rect(x,y,2,1,'A');rect(x+2,y-f,2,1,'A')}
 if(!calmOn()&&s===1&&clockPhase()!=='Night')for(let i=0;i<4;i++){let x=((t*(23+i*5)+i*71)%(W+40))-20,y=46+i*9+sin(t*1.7+i*2)*9,f=floor(t*6+i)%2;rect(x-3,y-1-f,3,1,'n');rect(x-1,y,3,1,'n');rect(x+2,y-1-f,3,1,'n')}
}
function paperFor(old,key,w,h,fn){
 if(old?.key===key)return old;let image=old?.image||document.createElement('canvas'),main=ctx;image.width=w;image.height=h;try{ctx=image.getContext('2d');fn()}finally{ctx=main}return {image,key}
}
// Things at the edge of the view can only be touched where they can be seen.
function touchIn(label,x,y,w,h,fn){let l=max(0,round(x)),r=min(W,round(x+w)),t=max(0,round(y)),b=min(valleyBar(),round(y+h));if(r-l>5&&b-t>5)hit(label,l,t,r-l,b-t,fn)}
function paintValley(lx){
 let s=seasonOf(),farW=W+60;farArt=paperFor(farArt,[W,H,s].join(),farW,H,()=>paintFarLand(farW));landArt=paperFor(landArt,[H,s,cornerIds.map(cornerLevel)].join(),LANDW,H,paintLand);
 ctx.drawImage(farArt.image,-round(lx*60/max(1,landEnd())),0);ctx.drawImage(landArt.image,-lx,0);
 // A very wide window sees past the shore.
 if(W>LANDW-lx)rect(LANDW-lx,landTop(),W,H-43-landTop(),'#4aa9c6')
}
function reserveWalk(){
 if(!valleyReady()){scene='home';return home()}
 stepLand();let s=seasonOf(),t=calmOn()?0:T,lx=round(landX),D=landBase()-landTop(),list=castLand(),phase=clockPhase();
 valleySky();paintValley(lx);
 hit('The reserve',0,landTop()-16,W,H-44-landTop()+16,(x,y)=>{if(x==null)return;landCard=null;strollTo(x+landX,(y-landTop())/D)},'valley');
 // Water that moves.
 {let [x,v]=corners.frog,y=landY(v);if(cornerLevel('frog')&&s<3)for(let i=0;i<3;i++)ripple(x-lx-34+i*26,y-4+i*5,7,i);let q=landY(corners.shore[1]);ripple(corners.shore[0]-lx-12,q-2,6,4);
 for(let i=0;i<6;i++){let w=landY(.3)+i*round((H-50-landY(.3))/6),u=seaEdge(w)-lx+round(sin(t*.8+i)*2);rect(u+1,w,5,2,'w');rect(u+9+i%3*3,w+6,4,1,'#bfeaf0')}}
 let gate=34-lx;if(gate>-30)touchIn('Leave by the gate',gate-34,landTop()+14,46,landY(.75)-landTop()-14,backToTank);
 let hut=96-lx;if(hut>-90&&hut<W+40){touchIn('The warden\'s hut',hut-32,landY(.34)-46,60,48,()=>{landCard=null;strollTo(96,.47);notify(phase==='Night'?'The lamp is on inside':'Tools, boots, and a warm kettle')});touchIn('Notice board',hut+28,landY(.34)-34,42,42,()=>show('reserve'))}
 // Everybody, from the back to the front.
 let acts=[];{let x=hideAt[0]-lx;if(x>-30&&x<W+30)acts.push([landY(hideAt[1]),()=>{drawHide(x,landY(hideAt[1]));if(lookoutOpen()&&!state.lookout?.at&&!landCard)callMark(x,landY(hideAt[1])-46)},()=>touchIn('The hide',x-22,landY(hideAt[1])-38,46,42,()=>{if(lookoutOpen())return openHide();landCard={hide:true};strollTo(hideAt[0],.47)})])}for(let k of cornerIds){let a=signPost(k);if(a.x-lx>-20&&a.x-lx<W+20)acts.push([a.y,()=>drawSign(a),()=>touchIn(corners[k][4]+' sign',a.x-lx-15,a.y-24,30,28,()=>{landCard={corner:k};strollTo(a.x+17,(a.y-landTop())/D+.02)})])}
 for(let q of list){
  let p=whereNow(q),x=round(p.x-lx),y=landY(p.v);if(x<-30||x>W+30)continue;let f=q.f,[sw,sh]=spriteSize(f),look={...f,born:undefined},v=y-round(sh/2)-p.lift;
  acts.push([y,()=>{
   if(q.wet)alpha(.86,()=>petSprite(look,x,y+round(sin(t*1.6+q.seed)*1.5),1,p.flip,{},!!p.nap));
   // Those who sleep through the winter lie in a hollow with dry leaves round them.
   else if(p.nap==='winter'){let a=round(sw*.62)+4;oval(x,y-3,a+1,round(sh*.5)+3,'#8d8377');oval(x,y-3,a-1,round(sh*.5)+1,'#4a3340');petSprite(look,x,v,1,p.flip,{},true);for(let i=0;i<a*2;i+=3)rect(x-a+i,y-1+(i*7)%4,3,2,['f','d','e','c'][i%4])}
   else{oval(x,y,round(sw*.42),2,'#12232e44');petSprite(look,x,v,1,p.flip,{},!!p.nap)}
   if(q.kin&&!p.nap&&baseOf(f.kind)!=='Eel')for(let i=0;i<2;i++){let u=x+(p.flip?1:-1)*(round(sw*.6)+5+i*9),w=q.wet?y+2+i*2:y-4-round(abs(sin(t*5+i*2))*2);petSprite({kind:f.kind,...(f.breed&&{breed:f.breed}),coat:f.coat,seed:i*7+3,...(f.look&&{look:f.look})},u,w,.5,p.flip,{},false)}
   if(p.nap)for(let i=0;i<2;i++){let g=(t*.4+i/2)%1;alpha(1-g*.7,()=>txt('z',x+6+i*3,v-8-round(g*9),'w'))}
   if(q.hi!=null&&T-q.hi<1.8)for(let i=0;i<3;i++){let g=clamp((T-q.hi)*.7-i*.12,0,1);if(g>0&&g<1)alpha(1-g,()=>spr('heart',x-9+i*9,v-10-round(g*16)))}
   if(landCard?.q===q)for(let d of [-1,1])rect(x+d*(round(sw/2)+4)-1,v-1,2,2,'g')
  },()=>touchIn(f.name||bigFirst(kindOf(f)),x-max(13,round(sw/2)+3),v-max(11,round(sh/2)+3),max(26,sw+6),max(24,sh+8),()=>greetFriend(q))])
 }
 if(partyOpen()&&122-lx>-70&&122-lx<W+10)acts.push([landY(.33),()=>{lampPost(170-lx,landY(.33)-54,landY(.33));lampString(112-lx,landY(.33)-52,58,5,5,phase==='Day'?0:1)},null]);
 let w=wardenSpot(),wy=landY(w.v),wx=w.x-lx;if(wx>-30&&wx<W+30)acts.push([wy,()=>{customerArt(ELLIS,wx,wy,0,landMan.x<w.x?-1:1);if(!landCard&&(newsWaiting().length||!wardenSaid||partyOpen()&&!partyHeld()))callMark(wx+13,wy-61)},()=>touchIn('Ellis, the warden',wx-14,wy-56,28,58,talkWarden)]);
 {let m=landMan,y=landY(m.v);acts.push([y+.5,()=>customerArt(KEEPER,m.x-lx,y,m.path.length?sin(T*(m.far?15:11)):0,m.dir),null])}
 acts.sort((a,b)=>a[0]-b[0]);for(let [,fn] of acts)fn();for(let [,,fn] of acts)fn?.();
 // Glow-worms on summer nights, butterflies by day, and a few leaves.
 if(s<2&&phase==='Day'&&cornerLevel('butterfly')>1)for(let i=0;i<cornerLevel('butterfly');i++){let [x,v]=corners.butterfly,u=x-lx+sin(t*.5+i*2.1)*40,z=landY(v)-12+cos(t*.8+i)*8,g=floor(t*7+i)%2;rect(u-2,z-g,2,2,['f','w','g'][i%3]);rect(u+1,z-g,2,2,['f','w','g'][i%3])}
 weatherOver(0,0,W,H-43,weatherAt(),H-43);
 if(phase!=='Day')alpha(phase==='Night'?.44:.16,()=>rect(0,0,W,H-43,phase==='Night'?'#101336':phase==='Dawn'?'#f3a095':'#f3773b'));
 if(phase==='Night'){
  alpha(.14,()=>oval(W-34,54,14,14,'w'));oval(W-34,54,8,8,'h');oval(W-35,53,6,6,'w');alpha(.35,()=>{oval(W-31,56,2,2,'C');oval(W-37,51,1,1,'C')});
  for(let i=0;i<26;i++)alpha(.45+.4*sin(t*2+i),()=>dot(4+i*41%(W-8),37+i*17%max(8,landTop()-62),i%3?'x':'w'));
  if(hut>-60&&hut<W+40){alpha(.18,()=>oval(hut-12,landY(.34)-14,19,15,'g'));alpha(.8,()=>{rect(hut-18,landY(.34)-21,6,5,'h');rect(hut-11,landY(.34)-21,6,5,'h');rect(hut-18,landY(.34)-15,6,5,'g');rect(hut-11,landY(.34)-15,6,5,'g')})}
  if(s===1)for(let i=0;i<cornerLevel('glow')*5;i++){let [x,v]=corners.glow,u=x-lx-38+(i*29)%78,z=landY(v)-9+(i*13)%22;alpha(.25+.25*sin(t*1.4+i*2),()=>oval(u,z,3,3,'y'));dot(u,z,'h')}
 }
 // Arrows while there is more to see, and the bar.
 let mid=landY(.5),end=landEnd();for(let [x,d,on] of [[2,-1,landX>8],[W-20,1,landX<end-8]])if(on){alpha(.85,()=>frame(x,mid-11,18,22,'h','d','w'));spr('goto',x+9,mid,1,d<0);touchIn(d<0?'Walk left':'Walk right',x-2,mid-16,24,32,()=>{landCard=null;strollTo(clamp(landX+W/2+d*W*.75,46,LANDW-60),landPath(landX+W/2+d*W*.75))})}
 let y=valleyBar();frame(X-93,y,186,21,'c','b','e');btn('Notices',X-91,y+1,46,18,()=>show('reserve'),'gold');btn('Friends',X+27,y+1,46,18,()=>{friendPage=0;show('friends')},'gold');btn('?',X+74,y+1,17,18,()=>show('walknews'),'green');hits.at(-1).label='About the reserve';
 rect(X-42,y+10,66,2,'b');for(let k of cornerIds){let u=round(X-42+corners[k][0]/LANDW*66),n=cornerLevel(k);let w=corners[k][1]<.5?y+3:y+12;rect(u-2,w,5,6,'k');rect(u-1,w+1,3,4,k==='shore'?'q':n?popColours[n]:'D')}
 {let u=round(X-42+landMan.x/LANDW*66);box(u-2,y+8,5,5,'k');rect(u-1,y+9,3,3,'w')}hit('Map of the reserve',X-44,y+1,70,18,(x)=>{if(x==null)return;landCard=null;let u=clamp((x-X+42)/66*LANDW,46,LANDW-60);strollTo(u,landPath(u))});
 hud();drawCard();nav()
}
// ---- The first visit, and the ? button afterwards.
function walkNewsView(){
 let y=modalBox(314,'The nature reserve');frame(X-85,y,170,58,'#d6eed8','j','w',2);clipTo(X-81,y+3,46,51,()=>{personHead(ELLIS,X-58,y+3,false);part('ellisBody',X-58,y+34,false,looks[ELLIS].swap)});
 textBlock('Hello! I am Ellis, the warden. This is where your critters go when they leave you.',X-29,y+10,108,'b','left');
 helpRows(y+64,[['heart','Old friends','They live here now. Tap one to say hello.'],['leaf','It grows back','Every critter you let go helps a corner recover.'],['goalList','The notices','My board says who needs help next.'],['paw','Just for visiting','Walk, swipe and look around. There are no jobs here.']]);
 btn('Look around',X-85,y+241,170,30,()=>{if(scene==='valley')dismiss();else visitReserve()},'green','leaf')
}
const validWalk=(r,nat)=>(r.walk==null||nat(r.walk))&&validParty(r,nat);
// Somebody who already had a reserve before it could be walked in is told once, until they have been.
const walkTip=()=>valleyReady()&&!state.reserve.walk&&!menuShut('Reserve')?[['You can walk round the nature reserve now! Tap here to meet the warden.',visitReserve]]:[];
