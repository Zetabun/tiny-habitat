// Toys for critters on land: six of them, how each critter plays, and the page that introduces them.
// They work like the water toys in water-life.js: an ordinary item on a tile, with a favourite for every species.
// Toys cost coins and never pay any, and no home needs one to be perfect.
const landToys={ball:'the ball',leafpile:'the leaf pile',pinwheel:'the pinwheel',swing:'the swing',runwheel:'the running wheel',fountain:'the fountain'},
landFavs={Woodlouse:'leafpile',Snail:'fountain',Cricket:'runwheel',Ladybird:'pinwheel',Frog:'fountain','Sand lizard':'ball',Butterfly:'pinwheel',Hedgehog:'leafpile',Newt:'fountain',Firefly:'pinwheel','Field mouse':'runwheel',Toad:'fountain',Spider:'swing',Gecko:'swing','Hermit crab':'ball',Scorpion:'ball',Axolotl:'fountain',Earthworm:'leafpile','Moss sprite':'swing','Ember drake':'runwheel','Stag beetle':'ball','Hazel dormouse':'swing','Slow worm':'leafpile','Leopard slug':'swing','Dart frog':'fountain','Leaf insect':'swing',Chameleon:'runwheel','Giant millipede':'leafpile','Bearded dragon':'ball',Jerboa:'runwheel','Desert beetle':'ball',Tortoise:'pinwheel'};
Object.assign(toys,landToys);Object.assign(favToys,landFavs);
art('ball','....kkkkk.... ..kkrrwwwkk.. .krrrrwwwwgk. .krrrwwwwggk. krrrrwwwgggfk krrrwwwwggffk kqqqkwwkgfffk ksqqqkkkiiiik kssqqqkGiiiik .kssqqqGGiik. .kzssqqGGGik. ..kkzssGGkk.. ....kkkkk....');
art('leafpile','....kk......... ...kgfk..kk.... ....kfk.krok... ....kkkkkrrk... ...kgfkfekkkk.. ..kgffeffekgfk. ..kkfdkeddkffdk .krokkfgkkkkdkk krrrkgffdkfek.. kkrkeeffkkeefdk kdkeedkkrokeddk kcdkkkgfkrrkkck .kccdkffdkkdck. ..kkkkkkkkkkk..');
art('pinwheel','...kkkk.kkk... ..krrrrkkggk.. ..kkrrrkgggfk. .kkkkrrkggfffk kxxqkkrkgfkkkk kqqqqskhkkkkk. .kkkkkhwhkoook .kkkkkkhkooiik kviltkkkkriik. .kvllkkckkkk.. ..kvlktck..... ...kkkkck..... .......ck..... .....kkckk.... ....kjjljjk... ....kkkkkkk...');
art('swing','kk.........kk kekkkkkkkkkek kfeeeeeeeeefk kekkkkkkkkkek .kdkh...hkdk. .kdkh...hkdk. .kdkh...hkdk. kdk.h...h.kdk kdk.h...h.kdk kdkkkkkkkkkdk kdkgffffffkdk kck.kkkkk.kck kck.......kck kkk.......kkk');
art('runwheel','.....kkkkk..... ...kkeefeekk... ..kekkkkkkkek.. .kekk..k..kkek. .kkk.k.k.k.kkk. kek...kkk...kek kek..kkkkk..kek kfkkkkkgkkkkkfk kek..kkkkk..kek kek...kkk...kek .kkk.kkkk.k.kkk .kekkdk.kdkkek. ..kekdkkkdkek.. ..kkdkeeekdkk.. ..kdkkkkkkkdk.. ..kkk.....kkk..');
art('fountain','......xwx...... ...x..xqx..x... ..xqx.xqx.xqx.. ..q.x..q..x.q.. .x...q.q.q...x. .q....kqk....q. ...kkkkqkkkk... .kkqxqqqqqxqkk. kDkkqqxxxqqkkCk kDDDkkkkkkkCCBk .kCCDDDCCCCBBk. ..kkCCCCBBBkk.. ....kkBBAkk.... ...kDCCCBBAk... ...kkkkkkkkk...');
// ---- How a critter moves while it plays. v runs from 0 to 1 over one turn. It gives a change of place and which way it faces.
const TOYTURN=8;
function landMove(k,v){
 let g=min(1,v*7,(1-v)*7),P2=Math.PI*2;
 if(k==='runwheel')return [round(sin(v*P2*5)*2*g),-8-abs(sin(v*P2*9))*2,v>.5];
 if(k==='leafpile'){let a=v*P2*2.25,up=max(0,sin(a));return [sin(v*P2)*7*g,(-5-up*17)*g,cos(v*P2)<0]}
 if(k==='swing'){let a=swingAt(v);return [sin(a)*24,-29+cos(a)*24-9,cos(v*P2*3.5)<0]}
 if(k==='ball'){let a=v*P2*1.5,q=clamp(cos(a)*2.4,-1,1);return [sin(a)*26*g-q*18,-(1-abs(q))*17*g,q<0]}
 if(k==='pinwheel'){let a=v*P2*2;return [cos(a)*27*g,sin(a)*10*g-9*g-abs(sin(v*P2*6))*3,sin(a)>0]}
 let a=v*P2*4;return [sin(v*P2)*5*g,-7*g-abs(sin(a))*8*g,cos(v*P2)<0]
}
const swingAt=v=>sin(v*Math.PI*7)*.8*min(1,v*5,(1-v)*5);
// Who is playing with what, for each tank. It keeps two critters off one toy, and moves the toy with whoever has it.
const toyTurns=new WeakMap(),turnAt=(t,i)=>{let q=toyTurns.get(t)?.[i];return q&&abs(T-q.at)<.4?q:null};
function landPlay(t,m,f){
 let d=digHome(t),h=rootOf(t),p=t.pet;if(d.mate&&duoNow(d))return null;
 let list=t.cells.flatMap((a,i)=>landToys[a.o]?[i]:[]);if(!list.length)return null;
 let n=floor((T+p.seed%23)/28),love=list.filter(i=>t.cells[i].o===favToys[p.kind]),pick=n%3!==2&&love.length?love:list,i=pick[(n+p.seed)%pick.length],q=turnAt(h,i);
 if(q&&q.p!==p)return null;
 let k=t.cells[i].o,v=f/TOYTURN,r=min(1,f/1.3,(TOYTURN-f)/1.3),[x,y]=tilePoint(i),[dx,dy,flip]=landMove(k,v),A=area(t);
 if(!toyTurns.has(h))toyTurns.set(h,{});if(r>.7)toyTurns.get(h)[i]={p,v,at:T};
 r=r*r*(3-2*r);m.x=round(clamp(m.x*(1-r)+(x+dx)*r,A.l+12,A.l+A.w-12));m.y=round(min(m.y*(1-r)+(y+1+dy)*r,A.top+A.h-7));
 m.lift*=1-r;m.action=-1;if(r>.7){m.flip=flip;m.toy=i}else m.flip=r<.7&&f<2?x<m.x:m.flip;return m
}
// ---- The toys, drawn on the floor of a tank. The part in front of a critter is drawn again after it.
const ring=(x,y,r,w,ink)=>{for(let a=0;a<r*7;a++){let q=a*Math.PI*2/(r*7);rect(round(x+cos(q)*r),round(y+sin(q)*r),w,w,typeof ink==='string'?ink:ink(a))}};
function landToyArt(k,x,y,i,front,t){
 let q=turnAt(t,i),v=q?.v??0;
 if(!front&&!(k==='ball'&&q))alpha(.4,()=>oval(x,y+5,k==='ball'?7:k==='pinwheel'?10:17,3,'#221f2e'));
 if(k==='runwheel'){
  let c=y-13,spin=q?T*7*(v>.5?-1:1):T*.15;
  if(front){for(let a=8;a<56;a++){let u=a*Math.PI/64;rect(round(x+cos(u)*18),round(c+sin(u)*18),2,2,a%6<3?'f':'e')}rect(x-2,c-2,5,5,'k');rect(x-1,c-1,3,3,'g');return}
  for(let d of [-1,1]){line(x,c,x+d*13,y+6,'k',4);line(x,c,x+d*13,y+5,'d',2)}
  ring(x-1,c-1,18,4,'k');ring(x,c,18,2,a=>a%8<4?'e':'f');
  for(let j=0;j<6;j++){let a=spin+j*Math.PI/3;line(x,c,x+cos(a)*17,c+sin(a)*17,'c')}
  for(let j=0;j<14;j++){let a=spin+j*Math.PI/7;rect(round(x+cos(a)*16)-1,round(c+sin(a)*16)-1,3,3,'h')}
  rect(x-2,c-2,5,5,'k');rect(x-1,c-1,3,3,'g')
 }else if(k==='leafpile'){
  // A heap of loose leaves. The front of it hides whoever has dived in.
  let ink=[['f','d'],['e','c'],['o','r'],['g','e'],['d','c'],['r','c']],up=q?max(0,sin(v*Math.PI*4.5)):0;if(front&&!q)return;
  if(!front){oval(x,y-1,21,8,'k');oval(x,y-5,18,10,'k');oval(x,y-1,20,7,'c');oval(x,y-5,17,9,'c')}
  for(let n=front?14:0;n<46;n++){
   let row=n/46,wide=Math.sqrt(1-(1-row)*(1-row)*.92)*18,u=x+((n*37%46)/45*2-1)*wide,w=y-13+row*17,[c,e]=ink[(n*5+i)%6],d=n%2?1:-1;
   if(q){u+=sin(T*8+n)*1.4;w-=up>.1&&n%5===0?up*3:0}u=round(u);w=round(w);
   rect(u-3,w,7,2,e);rect(u-2,w-1,5,3,e);rect(u-2,w-1,5,2,c);rect(u+d*3,w-1,2,1,c);rect(u-1,w,3,1,e);if(n%7===0)rect(u-4*d,w+1,2,1,'k')
  }
  if(front&&up>.15)for(let j=0;j<9;j++){let f=(T*1.5+j/9)%1,s=j%2?1:-1,u=round(x+s*(6+j*2+f*10)),w=round(y-10-sin(f*Math.PI)*18),[c,e]=ink[j%6];rect(u-2,w,4,2,c);rect(u-1,w+1,4,1,e)}
 }else if(k==='swing'){
  let a=q?swingAt(v):sin(T*1.1+i)*.06,top=y-29,sx=x+sin(a)*24,sy=top+cos(a)*24;
  if(front){line(x-7,top+2,sx-8,sy,'g');line(x+7,top+2,sx+8,sy,'g');return}
  for(let d of [-1,1]){line(x+d*15,top,x+d*20,y+6,'k',5);line(x+d*15,top,x+d*20,y+5,'d',3);line(x+d*15-1,top,x+d*20-1,y+4,'e')}
  rect(x-20,top-3,41,6,'k');rect(x-19,top-2,39,4,'d');rect(x-19,top-2,39,1,'f');spr('sprig',x+18,top-5);
  line(x-7,top+2,sx-8,sy,'g');line(x+7,top+2,sx+8,sy,'g');
  rect(sx-11,sy-1,23,5,'k');rect(sx-10,sy,21,3,'e');rect(sx-10,sy,21,1,'g')
 }else if(k==='ball'){
  let A=q&&area(t),g=min(1,v*7,(1-v)*7),u=q?clamp(x+sin(v*Math.PI*3)*26*g,A.l+8,A.l+A.w-8):x,a=(u-x)/7;
  if(q&&!front)return;if(!q&&front)return;
  if(q)alpha(.4,()=>oval(u,y+5,7,2,'#221f2e'));
  oval(u,y-1,8,8,'k');for(let dy=-7;dy<=7;dy++)for(let dx=-7;dx<=7;dx++)if(dx*dx+dy*dy<50){let h=Math.atan2(dy,dx)-a,n=floor(((h/(Math.PI*2))%1+1)%1*6);rect(round(u)+dx,y-1+dy,1,1,dx*dx+dy*dy<4?'w':['r','w','g','w','q','w'][n])}
  rect(round(u)-4,y-6,3,2,'w')
 }else if(k==='pinwheel'){
  let far=q&&sin(v*Math.PI*4)<0;if(front&&!far)return;
  let c=y-22,spin=T*(q?9:.9);
  rect(x-2,c,5,28,'k');rect(x-1,c,3,27,'e');rect(x-1,c,1,27,'g');for(let d of [-1,1])leaf(x,y+3,d,6,'j','l');
  for(let j=0;j<4;j++){let a=spin+j*Math.PI/2;for(let r=2;r<=12;r++){let wide=r<8?r*.62:(13-r)*1;for(let b=0;b<=wide;b++){let u=x+cos(a)*r-sin(a)*b,w=c+sin(a)*r+cos(a)*b;rect(round(u),round(w),2,2,r>11||b>wide-1?'k':b<1?'w':['r','g','q','l'][j])}}}
  oval(x,c,3,3,'k');oval(x,c,2,2,'h')
 }else{
  let c=y-6;
  if(!front){
   oval(x,y+4,9,4,'k');oval(x,y+3,8,3,'B');oval(x,c+3,19,8,'k');oval(x,c+3,18,7,'C');oval(x,c+1,16,5,'k');oval(x,c+1,15,4,'s');oval(x,c+1,12,3,'q');
   for(let j=0;j<4;j++)rect(x-10+j*6+round(sin(T*2+j)*2),c+j%2*2,4,1,'x')
  }else if(q){ctx.save();ctx.beginPath();ctx.rect(x-22,c+3,44,14);ctx.clip();oval(x,c+3,19,8,'k');oval(x,c+3,18,7,'C');oval(x,c+1,16,5,'k');oval(x,c+1,15,4,'q');ctx.restore();for(let j=0;j<5;j++)rect(x-14+j*7,c+5+(j===0||j===4?-1:j===2?2:1),2,2,j%2?'D':'B')}
  // The water jumps higher for company, and falls back into the bowl.
  if(front===!!q){let hi=q?26:17;for(let j=0;j<18;j++){let f=(T*(.75+j%3*.08)+j/18)%1,s=(j%6-2.5)/2.5;alpha(.9,()=>rect(round(x+s*14*f),round(c-sin(f*Math.PI)*hi*(1-abs(s)*.25)),2,2,j%3?'x':j%2?'q':'w'))}}
 }
}
// ---- Opening in a game, new or old. A first reward for a happy home shows that the basics are known.
const toysReady=()=>settledIn()&&(state.tanks.some(t=>t.won?.likes||t.won?.home)||state.known.length>3),TOYLOCK='Give a critter all 4 favourites first';
const landHome=()=>{let i=[state.current,...state.tanks.keys()].find(i=>{let t=state.tanks[i];return t&&!t.water&&t.pet?.name});return i??-1};
function openToys(k='ball'){let i=landHome();if(i<0)return notify('Give a land critter a home first');state.current=i;changeView('home');openShop(introOpen('toys')?k:selected)}
function toysNewsView(){
 let y=modalBox(323,'Toys for your critters!'),t=state.tanks[landHome()],p=t?.pet,isNew=!hasBack();
 frame(X-85,y,170,62,'#a8d58a','j','y');rect(X-83,y+41,166,19,'l');for(let j=0;j<16;j++)rect(X-80+j*41%160,y+43+j*7%15,3,1,'m');
 spr('pinwheel',X-65,y+31,2);spr('runwheel',X+61,y+31,2);let a=sin(T*1.6);spr('ball',X+22+round(a*9),y+45);if(p)petSprite(p,X-5+round(a*9),y+36-round(abs(sin(T*5))*3),2,a<0&&cos(T*1.6)<0);
 helpRows(y+68,[['heart','A favourite each','Each kind loves one toy best. Try them to find it.'],['paw','More fun','A critter with a toy stays happy for longer.'],['camera','Watch them play','Place a toy, then tap Watch and wait a moment.']]);
 textBlock('Find them in Buy, under Extras.',X,y+203,166,'c');
 btn(isNew?'See the toys':'Go to the toys',X-85,y+217,170,31,()=>openToys(),'green','ball');btn(isNew?'Later':'Done',X-85,y+252,170,25,()=>hasBack()?goBack():dismiss(),'gold')
}
// Hints: somebody with no toy yet, and somebody whose favourite is still a secret.
function toyTip(t){
 let p=t.pet;if(t.water||!p?.name||!introOpen('toys'))return [];
 let here=t.cells.filter(a=>landToys[a.o]),known=state.log?.[p.kind]?.toy;
 if(known)return hasToy(t,known)?[]:[[p.name+' loves '+toys[known]+'. Tap here to see it.',()=>openToys(known)]];
 if(!here.length)return [[p.name+' would love something to play with. Tap here to see the toys.',()=>openToys()]];
 return here.every(a=>now()-a.at>=2*HR)&&!hasToy(t,favToys[p.kind])?[[p.name+' likes '+toys[here[0].o]+', but loves another toy more. Tap here to try one.',()=>openToys(keys(landToys).find(k=>!hasToy(t,k)))]]:[]
}
