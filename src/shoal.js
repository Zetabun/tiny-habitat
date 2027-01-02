// Shoals: fish that live in company share one water tank, swim together and scatter when startled.
// t.pet and t.mate stay as they are. t.shoal lists everybody else in the group, each a full resident with its own name,
// needs and family. Anything that looks after "everyone here" must use residents(t), never [t.pet,t.mate].
const SHOAL=4,shoalers=['Minnow'],shoaler=p=>!!p&&shoalers.includes(p.kind),
sideFolk=t=>t?.side?[t.side.pet,t.side.mate,...(t.side.shoal||[])].filter(Boolean):[],
family=t=>[t?.pet,t?.mate,...(t?.shoal||[])].filter(Boolean),mates=t=>[t?.mate,...(t?.shoal||[]),...sideFolk(t)].filter(Boolean),residents=t=>[t?.pet,...mates(t)].filter(Boolean),
wholeShoal=t=>!!t?.shoal?.length&&family(t).length>2;
// Any kind of the same species may join. Only two of one kind can pair, as anywhere else.
function canJoin(t,p){return !!t?.water&&!!t.pet&&shoaler(p)&&t.pet!==p&&t.pet.kind===p.kind&&!t.egg&&!t.gone&&!sideBusy(t)&&(t.shoal?.length||0)<SHOAL}
function validShoal(list,p,fine){return list==null||Array.isArray(list)&&list.length>0&&list.length<=SHOAL&&shoaler(p)&&list.every(a=>a&&a.kind===p.kind&&a.held==null&&fine(a))}
// Two of the group become a pair. The first one stays in front.
function wed(t,p,n){t.mate=p;t.court=0;delete t.closer;delete t.missed;setPals(t.pet,p,palTime(t.pet,p));t.introduce=true;delete p.nest;tidyPlaces(t,p);routine(t,p)}
// Somebody left. The next in line comes to the front, and finds a partner in the shoal if there is one. With nobody left, the neighbour does.
function fillIn(t,n){
 if(!t.pet&&t.shoal?.length){t.pet=t.shoal.shift();tidyPlaces(t,t.pet);routine(t,t.pet)}
 if(!t.pet&&t.side){let s=t.side;delete t.side;for(let k of ['pet',...SIDEKEYS])if(s[k]!=null)t[k]=s[k];tidyPlaces(t,t.pet);routine(t,t.pet)}
 let i=t.pet&&!t.mate&&!t.egg?(t.shoal||[]).findIndex(p=>canPair(t,p)):-1;if(i>=0)wed(t,t.shoal.splice(i,1)[0],n);
 if(!t.shoal?.length)delete t.shoal
}
function leaveShoal(t,p){let i=(t.shoal||[]).indexOf(p);if(i<0)return false;t.shoal.splice(i,1);if(!t.shoal.length)delete t.shoal;return true}
// The profile, games and photos follow whoever is in front.
function leadShoal(t,p){
 if(p===t.pet)return true;if(sideFolk(t).includes(p)&&!swapSide(t))return false;
 if(p===t.pet){save();return true}if(p===t.mate){swapPair(t);return true}
 if(!t.shoal?.includes(p))return false;
 if(t.young||t.brood){notify(t.brood?'The pair are guarding an egg':'The parents are busy with their baby');return false}
 let was=t.mate,rest=[t.pet,t.mate,...t.shoal].filter(a=>a&&a!==p);delete t.mate;delete t.court;t.pet=p;t.shoal=rest;
 if(was&&canPair(t,was)){t.shoal.splice(t.shoal.indexOf(was),1);wed(t,was,now())}
 fillIn(t,now());tidyPlaces(t,p);den(t,p);t.introduce=false;reaction=null;finger=null;save();return true
}
// Company keeps a shoaling fish cheerful, and so does something to play with.
const joyOf=(t,p)=>(wholeShoal(t)?.6:1)*toyJoy(t,p);
// ---- Swimming together. Each follower keeps its own place behind the leader and has to catch up, so the group bends and
// closes like a real one. Places are remembered between frames only, never saved.
const schooling=new WeakMap();
function shoalAt(t,close=true){
 let list=t.shoal||[];if(!list.length||!t.pet)return [];
 let A=area(t),L=A.l+15,R=A.l+A.w-15,roof=poolRoof(t)+11,low=A.top+A.h-9,m=motion(t,close),o=t.mate?motion(partnerView(t),close):null,key=t.host||t,all=schooling.get(key);
 if(!all)schooling.set(key,all={});
 let nap=m.sleep,f=reaction&&residents(t).includes(reaction.p)&&!nap?T-reaction.at:9,burst=f<0?0:f<.12?f/.12:f<.8?1:max(0,1-(f-.8)/1.3),calm=t.pet.bond>=12?.6:1,d=m.flip?1:-1,placed=[[m.x,m.y],...(o?[[o.x,o.y]]:[])];
 return list.map((p,i)=>{
  let was=all[close]?.get(p),dt=was?T-was.T:9,cut=!was||dt<0||dt>1.5,turn=i*2.4+(p.seed||0)%7;
  let u=m.x+d*(17+(i>>1)*15+i%2*6)+sin(T*.7+turn)*4,v=m.y+(i%2?1:-1)*(10+(i>>1)*4)+sin(T*1.1+turn)*3;
  if(nap){u=A.l+24+(i+.5)*(A.w-48)/list.length;v=low-8-(p.seed||0)%12+sin(T*.9+turn)}
  if(burst){u+=(m.x+cos(turn)*58-u)*burst*calm;v+=(m.y+sin(turn)*42-v)*burst*calm}
  // By the glass, they gather on the open side.
  if(u<L+4||u>R-4)u=2*m.x-u;if(v<roof+2||v>low-2)v=2*m.y-v;
  // Never two in one place.
  for(let k=0;k<3;k++)for(let [a,b] of placed)if(abs(u-a)<24&&abs(v-b)<12){let e=v>=b?1:-1;if(e>0?b+13>low:b-13<roof)e=-e;v=b+13*e}
  u=clamp(u,L,R);v=clamp(v,roof,low);
  let x=u,y=v,flip=was?.flip??m.flip,go=false;
  if(!cut){
   let dx=u-was.x,dy=v-was.y,far=Math.hypot(dx,dy),step=min(far,dt*min(burst?190:78,5+far*3.2));go=dt>0?step/dt>10:was.go;
   x=far?was.x+dx*step/far:was.x;y=far?was.y+dy*step/far:was.y;flip=go&&abs(dx)>3?dx<0:go?flip:m.flip
  }
  (all[close]??=new Map()).set(p,{T,x,y,flip,go});placed.push([x,y]);
  return {p,x:round(x),y:round(y),flip,go,sleep:nap}
 })
}
function shoalArt(q){
 let s=petScale(q.p),half=sprites[idOf(q.p)][0].length*s/2,A=area(tank()),x=round(clamp(q.x,A.l+2+half,A.l+A.w-2-half));
 fine(s%1?grain*(eye?.s||1):1,()=>fishArt(q.p,x,q.y+(q.sleep?0:round(sin(T*2.3+(q.p.seed||0)%9))),s,q.flip,q.sleep,q.go));
 return [x,q.y]
}
// ---- The screen.
let shoalPick=0;
function openShoal(){wildStock().shoal=true;shoalPick=0;show('shoal')}
function shoalTip(t){
 return state.wild?.shoal||!t?.water||!t.pet?.name||!shoaler(t.pet)?[]:[['Minnows feel best in a group. Tap here to see how to start a shoal.',openShoal]]
}
function shoalView(){
 let t=tank(),list=family(t);if(!t?.water||!shoaler(t.pet))return dismiss();
 shoalPick=min(shoalPick,list.length-1);
 let y=modalBox(344,'The shoal'),x=X-85,p=list[shoalPick],big=list.length>2;
 for(let i=0;i<SHOAL+2;i++){
  let a=list[i],u=x+i%2*86,v=y+floor(i/2)*46,on=i===shoalPick;
  frame(u,v,84,44,a?on?'y':'w':'p',on?'j':'d',a?on?'m':'g':'h');
  if(!a){spr('Minnow',u+42,v+16,1,false,Object.fromEntries(keys(P).map(k=>[k,'#cdb894'])));txt('Room for one',u+42,v+30,'c');continue}
  ctx.save();ctx.beginPath();ctx.rect(u+4,v+4,76,24);ctx.clip();waterInk.slice(1,4).forEach((k,j)=>rect(u+4,v+4+j*8,76,8,k));bubble(u+14,v+26-round((T*6+i*7)%22),1);ctx.restore();
  fishArt(a,u+36,v+16+round(sin(T*1.7+i)*1.5),1,false,sleepAt(a,now()),false);spr(a.gender==='Male'?'male':'female',u+71,v+12);
  if(i===0){box(u+5,v+5,9,9,'w');spr('star',u+9,v+9)}
  txt(within(a.name||kindOf(a),a.kind,78),u+42,v+32,'b');hit((a.name||kindOf(a))+' in the shoal',u,v,84,44,()=>{shoalPick=i;chime(560)})
 }
 frame(x,y+140,170,34,'#dff0f2','s','w');
 txt(within((p.moonlit?'Moonlit ':'')+kindOf(p),kindOf(p),110),x+8,y+146,p.moonlit?'z':'j','left');txt(stage(p),x+162,y+146,'c','right');
 txt(p===t.pet?'In front':p===t.mate?'Paired with '+petName(t.pet):coats[p.coat]+'  /  '+p.trait,x+8,y+159,'b','left');starRow(p,x+140,y+163);
 btn('Rename',x,y+180,55,26,()=>rename(p,true),'gold');btn('Carrier',x+57,y+180,55,26,()=>{if(carrierFull())return notify('The carrier is full');if(!p.name)return rename(p,true);if(pickUp(t,p)){notify(p.name+' is in the carrier');shoalPick=0;if(!t.pet)dismiss()}},'gold');
 btn(p===t.pet?'Profile':'To front',x+114,y+180,56,26,()=>{if(p===t.pet)return show('pet');if(leadShoal(t,p)){shoalPick=0;chime(700);notify(petName(p)+' swims in front now')}},'green');
 textBlock(big?'Together they are braver. Fun lasts much longer in a shoal, and visitors love to watch one.':'Three minnows or more make a shoal. Fun lasts much longer for them, and they swim as one.',X,y+214,164,'b','center',10);
 textBlock(list.length<SHOAL+2?'Any kind of minnow can join. Catch more with your rod.':'The shoal is full. A filter keeps the water clear for this many.',X,y+246,164,'c','center',10);
 btn(list.length<SHOAL+2?carried().some(a=>canJoin(t,a)||canPair(t,a))?'See the carrier':'Wildlife map':'Watch them swim',x,y+272,112,28,()=>list.length>=SHOAL+2?dismiss():carried().some(a=>canJoin(t,a)||canPair(t,a))?show('carrier'):doorTo('Map'),'green',list.length<SHOAL+2?'leaf':'');btn('Done',x+114,y+272,56,28,dismiss,'gold')
}
const doorTo=k=>menuShut(k)?notify('The map opens a little later'):show('wild');
