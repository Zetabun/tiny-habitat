// Water toys that fish really use, and the snails and shrimps that help to keep a water tank clean.
// A toy is an ordinary item on the river bed. Every fish plays with all of them, and has one it loves.
const toys={airstone:'the bubbles',hoop:'the hoop',claypipe:'the pipe',paddle:'the wheel',chest:'the treasure'},
favToys={Stickleback:'hoop',Minnow:'airstone',Bullhead:'claypipe',Perch:'paddle','Crucian carp':'hoop','Arctic char':'airstone',Eel:'claypipe','Shore crab':'claypipe','Beadlet anemone':'airstone',Shanny:'claypipe',Starfish:'chest',Lumpsucker:'chest',Seahorse:'airstone'};
art('airstone','.....kkkk..... ...kkCDDCkk... ..kCDwDCCDCk.. .kCDCCnCCnCBk. .kBCnCCDCCBBk. kBBCCBCnCBBAAk kkkkkkkkkkkkkk');
art('hoop','...kkkkkk... ..krrrrrrk.. .krokkkkrok. .krk....krk. krok....krok krk......krk krk......krk krk......krk krk......krk krok....krok .krk....krk. .krokkkkrok. ..krrrrrrk.. ...kkkkkk... ....kdek.... ..kkddeekk.. ..kkkkkkkk..');
art('claypipe','.kkkkkkkkkkkkkkkkkk. kfoooooooooooooofkfk koeeeeeeeeeeeeeeknnk koeeeeeeeeeeeeeeknnk kedddddddddddddeknnk kedddddddddddddeknnk kddddddddddddddeknnk kdccccccccccccddknnk kccccccccccccccckfck .kkkkkkkkkkkkkkkkkk.');
art('paddle','....kkkkkk.... ..kkegggfekk.. .kekk.kk.kkek. .kk.k.kk.k.kk. kek..kkkk..kek kgkkkkeekkkkgk kgk..keek..kgk kgkkkkeekkkkgk kek..kkkk..kek .kk.k.kk.k.kk. .kekk.kk.kkek. ..kkefggfekk.. ....kkkkkk.... ....kdeek..... ...kkddeekk... ...kkkkkkkk...');
art('chest','...kkkkkkkkkk... ..kffffgfffffk.. .kfeeekgkeeeefk. kfedddkgkdddddek keddddkgkddddddk kkkkkkkkkkkkkkkk kgggggkhkggggggk kfffffkkkfffffek keeeeekgkeeeeedk keddddkkkddddddk kedddddddddddddk kdccccccccccccck .kkkkkkkkkkkkkk.');
art('chest open','....kkkkkkkk.... ...kcdccccdck... ..kbbbbbbbbbbk.. .kbnnnnnnnnnnbk. .kffffgggfffffk. kkkgggfghggfhkkk kfghhhgghfghgffk kkkkkkkkkkkkkkkk kgggggkhkggggggk kfffffkkkfffffek keeeeekgkeeeeedk keddddkkkddddddk kedddddddddddddk kdccccccccccccck .kkkkkkkkkkkkkk.');
art('pondSnail','..kkkk... .kfedfk.. kfeccefk. kedcfdekk kfeddefkm .kkkkkmlk .kmmmmmmk ..kkkkkk.');
const toyFans=k=>kinds.filter(q=>favToys[q]===k&&state.log?.[q]?.toy===k),
toyAbout=k=>{let list=toyFans(k).map(q=>plural(q,2));if(list.length>5)list=[...list.slice(0,4),list.length-4+' more'];return stock[k][3]+' '+(list.length?'Loved by '+(list.length>1?list.slice(0,-1).join(', ')+' and ':'')+list.at(-1)+'.':'Somebody will love it. Who?')},
hasToy=(t,k)=>t.cells.some(a=>a.o===k),
toyJoy=(t,p)=>hasToy(t,favToys[p.kind])?.6:t.cells.some(a=>toys[a.o])?.8:1;
// Every fourth stop is at a toy, and every other one at the toy it loves. -1 is no toy this time.
function toyTile(t,p,n){
 if(n%4!==2&&n%8!==4)return -1;
 let list=t.cells.flatMap((a,i)=>toys[a.o]?[i]:[]),love=list.filter(i=>t.cells[i].o===favToys[p.kind]);
 return n%8===4?love[0]??-1:list.length?list[(floor(n/4)+(p.seed||0))%list.length]:-1
}
function toySpot(t,p,i){
 let [x,y]=tilePoint(i),k=t.cells[i].o,low=bedFish.includes(p.kind);
 return [x,low&&k!=='claypipe'?y+2:y-(k==='claypipe'?1:k==='airstone'||k==='chest'?12:9),'toy',undefined,i]
}
// How a fish moves while it plays. v runs from 0 to 1 over one visit. It gives a change of place and which way it faces.
function toyMove(k,v,low){
 let grow=min(1,v*6,(1-v)*6);
 if(k==='airstone'){let a=v*Math.PI*6;return low?[sin(a)*7*grow,-abs(sin(a))*5*grow,cos(a)<0]:[sin(a)*9*grow,-sin(v*Math.PI)*26+sin(a*1.7)*3*grow,cos(a)<0]}
 if(k==='chest'){let a=v*Math.PI*4;return low?[sin(a)*13*grow,-abs(sin(a*2))*4*grow,cos(a)<0]:[sin(a)*13*grow,-6*grow+sin(a*2)*3*grow,cos(a)<0]}
 let a=v*Math.PI*(k==='paddle'?6:4);
 if(k==='paddle')return low?[sin(a)*22*grow,0,cos(a)<0]:[sin(a)*24*grow,(cos(a)-1)*9*grow,cos(a)<0];
 return [sin(a)*(k==='hoop'?27:24)*grow,k==='hoop'?sin(a*2)*2*grow:0,cos(a)<0]
}
let wheelTurn=0,wheelAt=0;
// The part in front of a fish is drawn again after it, so that it goes through a hoop and into a pipe.
function toyArt(k,x,y,i,front,busy){
 if(landToys[k])return landToyArt(k,x,y,i,front,busy);
 if(front&&!['hoop','claypipe'].includes(k))return;
 if(!front)alpha(.4,()=>oval(x,y+6,k==='claypipe'?14:9,2,'#2a3442'));
 if(k==='airstone'){
  spr(k,x,y+3);for(let j=0;j<15;j++){let f=(T*(.3+j%4*.05)+j*.067)%1;alpha(min(1,(1-f)*4),()=>bubble(x+round(sin(T*2.4+j*1.9)*(1+f*6))+(j%3-1)*3,y-2-f*76,j%5===0&&f>.3?3:j%5<3?2:1))}
 }else if(k==='chest'){
  // The lid lifts every few seconds, and stays up while somebody is there.
  let f=(T+i*1.7)%8,open=busy||f<2.6;spr(open?'chest open':'chest',x,y+(open?0:1));if(open)for(let j=0;j<9;j++){let q=((busy?T:f)*(.5+j%3*.08)+j*.11)%1;alpha(min(1,(1-q)*3),()=>bubble(x+(j*5%13-6)+round(sin(T*3+j)*2),y-6-q*40,j%4?1:2))}if(open&&sin(T*6+i)>.5)rect(x-3+floor(T*2)%3*3,y-1,1,1,'w')
 }else if(k==='hoop'){
  if(!front)return hoopArt(x,y);ctx.save();ctx.beginPath();ctx.rect(x+1,y-24,12,34);ctx.clip();hoopArt(x,y);ctx.restore()
 }else if(k==='claypipe'){
  if(!front)spr(k,x,y+2);else{ctx.save();ctx.beginPath();ctx.rect(x-11,y-6,18,14);ctx.clip();spr(k,x,y+2);ctx.restore()}
 }else{
  // It turns slowly in the current, and quickly when somebody swims round it.
  let dt=T-wheelAt;if(dt<0||dt>1)dt=0;wheelAt=T;wheelTurn+=dt*(busy?4.6:.5);let c=y-8;
  rect(x-1,c,3,14,'k');rect(x,c,1,13,'e');rect(x-5,y+5,11,3,'k');rect(x-4,y+5,9,2,'d');
  for(let j=0;j<6;j++){let a=wheelTurn+j*Math.PI/3,u=x+cos(a)*10,v=c+sin(a)*10;line(x,c,u,v,'k',2);line(x,c,u,v,'e');rect(round(u)-2,round(v)-2,5,5,'k');rect(round(u)-1,round(v)-1,3,3,j%2?'g':'r')}
  oval(x,c,3,3,'k');oval(x,c,2,2,'f')
 }
}
function hoopArt(x,y){
 // A ring seen a little from the side, on a short stand.
 let c=y-8;for(let a=0;a<64;a++){let q=a*Math.PI/32,u=round(x+cos(q)*6),v=round(c+sin(q)*13);rect(u-1,v-1,4,4,'k')}
 for(let a=0;a<64;a++){let q=a*Math.PI/32,u=round(x+cos(q)*6),v=round(c+sin(q)*13);rect(u,v,2,2,floor(a/5)%2?'w':'r')}
 rect(x-1,y+4,4,3,'k');rect(x-4,y+6,10,3,'k');rect(x-3,y+6,8,2,'d')
}
// An hour with the toy it loves is enough to tell.
function toyTime(t,end,wake){
 if(!wake)return;
 for(let p of residents(t)){
  let k=favToys[p.kind];if(!p.name||!k||state.log?.[p.kind]?.toy===k||!t.cells.some(a=>a.o===k&&end-a.at>=HR))continue;
  entry(p).toy=k;thought(p,floor(end),'I love '+toys[k]+'! Again, again!','heart');historyEvent(t,floor(end),'heart',p.name+' found its favourite toy: '+toys[k]+'.');pairNews(end,p.name+' loves '+toys[k]+'!')
 }
}
// ---- Snails graze the algae off the glass. The shrimps are the clean-up crew's form in water, so they share its record.
const crewName=(t,q)=>t.water&&q[0]==='crew'?'River shrimps':q[1],crewIcon=(t,q)=>t.water&&q[0]==='crew'?'shrimp':q[2],
crewAbout=(t,q)=>t.water&&q[0]==='crew'?'They nibble up waste and leftovers, one an hour.':q[5],
helpersFor=t=>helperInfo.filter(q=>q[0]!==(t.water?'mist':'snail')),
snailCount=k=>2+min(4,floor((k?.n||0)/3));
function grazeCrew(t,end,h){
 let k=t.help?.snail;if(!t.water||!k?.on)return;
 let j=t.chores.findIndex(a=>a.name==='Algae');if(j<0){k.work=0;return}
 k.work=min(1,k.work+h/2);if(k.work<.999)return;
 let was=snailCount(k);t.chores.splice(j,1);k.work=0;k.n++;k.at=floor(end);t.soiling=max(0,(t.soiling||0)-6);
 historyEvent(t,end,'pondSnail',snailCount(k)>was?'A new little snail joined the others.':'The snails grazed the algae away.','snail',12*HR)
}
function waterCrew(t,tap,open){
 let k=t.help,A=area(t),roof=poolRoof(t),low=A.top+A.h;
 if(k.snail?.on){
  // They creep over the glass and leave a clean trail. The first one makes for any algae.
  let job=t.chores.find(a=>a.name==='Algae');
  for(let i=0;i<snailCount(k.snail);i++){
   let f=T*(.011+i%3*.003)+i*.37,x=A.l+16+(A.w-32)*(.5+.5*sin(f*6.28)),y=roof+20+(low-roof-50)*(.5+.5*sin(f*4.1+i*2)),flip=cos(f*6.28)<0;
   if(job&&!i){let [u,v]=tilePoint(job.i);x=u+sin(T*.4)*7;y=v+2;flip=cos(T*.4)<0}
   alpha(.18,()=>rect(round(x)+(flip?4:-16),round(y)+3,12,2,'w'));spr('pondSnail',round(x),round(y),1,flip)
  }
  if(tap)hit('Pond snails',A.l,roof+4,24,22,open)
 }
 if(k.crew?.on){
  for(let i=0;i<4;i++){let u=T*(5+i*1.3)+i*47,w=A.w-40-i*8,s=floor(u/w)%2,x=A.l+20+(s?w-u%w:u%w),dart=max(0,sin(T*.9+i*2.1)-.75)*34;spr('shrimp',round(x),round(low-9-i%2*4-dart-(sin(T*7+i)>.5?1:0)),1,!s)}
  if(tap)hit('River shrimps',A.l+A.w-60,low-14,54,14,open)
 }
}
