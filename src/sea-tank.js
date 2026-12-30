// Rock pools: seawater for a water tank, its plants, shells and animals, and how they are introduced.
// t.salt is true in a seawater tank and false in one that went back to fresh water, so nobody pays twice. Other tanks do not have it.
// Who lives in the sea is seaKinds in critters-data.js. What belongs in it is seaOnly and freshOnly in supplies-data.js, and its backdrops are in hideouts.js.
const SALT=60;
// Does this tank hold the kind of water somebody needs? Dry land counts as well.
const waterFits=(t,k)=>isFish(k)===!!t.water&&(!t.water||isSea(k)===!!t.salt);
const seaOpen=(s=state)=>!!(s.known.some(isSea)||s.tanks.some(t=>t.salt!=null)||s===state&&fishOpen()&&openAreas()>4);
function saltBlock(t){return !t?'No tank here':!t.water?'Fill it with water first':t.pet||t.gone||t.plan?'Somebody lives here':t.egg?'An egg is inside':t.salt==null&&state.coins<SALT?'Need '+(SALT-state.coins)+' more':''}
// Whatever cannot live in the new water goes back to the supplies. The rest stays where it is.
function changeSea(t){
 let why=saltBlock(t);if(why){notify(why);return false}
 if(t.salt==null)state.coins-=SALT;t.salt=!t.salt;
 t.cells.forEach((a,i)=>{if(a.ref==null&&a.o&&wrongWater(t,a.o))pack(t,i);delete a.turf;delete a.lush});
 t.history=[];t.soiling=0;t.fog=0;tool='';fx('splash');save();return true
}
function openSeaTank(){let t=tank();if(!t)return;show(t.water?'seatank':'watertank')}
// ---- What grows and lives on a shore.
art('wrack','...kk....kkk.. ..kfek..kfeek. ..kegk.kkedk.. .kkedkkfkedkk. kfekedkekdkfek keggedkedkegek .kekkdkkdkdekk ..kdekdedkdk.. ..kkdeddekkdek .kfekdddedkeck .kegkkdcddkck. ..kkckdcckkk.. ....kcccck.... ...kCBBBBCk... ...kkkkkkkk...');
art('sealettuce','....kkk........ ...kyymk..kkk.. ..kymlymkkymmk. .kmylmmlkymlmk. .kmmlymmkmmylk. ..klmmlmkklmmk. .kkkmmymlkmlkk. kymmklmmlmlkymk kmlymklmljkymlk .kmmlkljljkmlk. ..kllkjljjklk.. ...kkjkjjkjk... ....kCBBBCk.... ....kkkkkkk....');
art('mussels','......kkkk..... ....kkzszCkk... ...kzzsskzzkk.. .kkkzzskzzsxk.. kzzkkzkzzssxkk. kzsskkkzzssxkzk kzssxkzkzzskzsk .kzssxkzkkkzssk kkkzsskkzzkzsxk kzzkkkkzzsskkkk kzsskzkzssxkzzk .kzsxkkkzsxkzsk ..kkkkkkkkkkkk.');
art('barnacles','.....kkkkk..... ...kkBCwDBkk... ..kBBDwkwDBCk.. .kCwDBDwDBCwDk. .kwkwCBBCBwkwDk kBDwDBCwDBDwDAk kBCBBBwkwDBBBAk kCwDCBDwDBCwDAk kwkwDBBBBCwkwAk kDwDABCwDADwDAk .kAABAwkwAAAAk. ..kkkkkkkkkkk..');
art('seashelf','...kkkkkkkkkk.. ..kCCDCCCDCCCkk .kCDCCmmCCCCDCk kCCCmllmmCCCCBk kBBCCllCCCBBBBk .kkBBBBBBBBAAk. ..kbkkkkkkkkbk. .kAbbbbbbbbbAAk kBAbbbnnnbbbbBk kBBAbnnnnnbbABk kCBBAnnnnnbABBk .kkkkkkkkkkkkk.');
art('dulse','........kk..... .kk...kkrrk.kk. krrk.kodrrrkddk .krrkkodkrrkddk .krrrdddkrrodk. ..kroddkkroodk. ...koodkkrork.. ...krorrkrork.. ....korrroork.. ....krorrork... .....korrork... .....koooork... ....kkkoork.... ...kBBBBBBBk... ....kkkkkkk....');
art('coralweed','.......k....... .k..k.kEk.k..k. kEkkFkkEkkFkkEk kEkGkFkGkFkGkEk .kEGkFFGFFkGEk. .kEGGkFGFkGGEk. ..kFGkkFkkGFk.. ...kGkkGkkGk... ....kFkGkFk.... .....kFGFk..... ......kFk...... ......kGk...... ....kkkGkkk.... ...kBBBBBBBk... ....kkkkkkk....');
art('rope','.....kkkkk..... ...kkghfgfkk... ..kgfkkkkkfgk.. .kfhkeeeeekhfk. .kgkefgfgfekgk. .kfkfgkkkgfkfk. .khkegkkkgekhk. .kfgkfgfgfkgfk. .kkhfkkkkkfhkk. kfgkkfghfgfkkgk .kkfgkkkkkkkfgk ...kkmk.kmkkkk. .....k...k.....');
art('seaTank','kkkkkkkkkkkkkkk kDDDDDDDDDDDDCk kwxxqqqqqqqqxwk kwqqqqqqqqqqqwk kwqqiqiqqqqyqwk kwqqorooqqymmwk kwqqrrrqqqkmlwk kwqAArrAqqmljwk kwAABBBAAqlmlwk kwABBCBBAAjljwk kghgfghgfhgfghk kCCCCCCCCCCCCBk kkkkkkkkkkkkkkk');
// The seaweeds, each with a sway of its own, and a mooring rope. Kelp also stands on dry land, where it is only its picture.
function seaPlantArt(k,i,old,x,y){
 let tall=old>DAY?1:old>HR?.8:.6;
 if(k==='sealettuce'){
  // Broad, wavy sheets, dark at the back and bright in front.
  for(let j=0;j<5;j++){
   let o=[-6,6,-3,3,0][j],h=round((j<2?17:j<4?14:11)*tall)+(i+j)%3,ink=j<2?['n','j','l']:j<4?['j','l','m']:['l','m','y'];
   for(let u=0;u<h;u++){let f=u/h,q=x+o+round(sin(T*1.1+i+j+u*.16)*(1+f*1.8)+o*f*.35),w=round(2+4.4*sin(f*2.5)+sin(u*1.1+j)*.8);rect(q-w,y+5-u,2*w+1,1,ink[1]);dot(q-w,y+5-u,ink[0]);if(u>h-3||(u+j)%5===0)rect(q-w+1,y+5-u,max(1,w),1,ink[2])}
  }
  return
 }
 if(k==='kelp'){
  for(let j=0;j<3;j++){
   let o=[-6,5,0][j],h=round((40+(i*5+j*9)%11)*tall),at=u=>x+o+round(sin(T*.9+i*.7+j*1.4+u*.07)*(1+u*.06));
   for(let u=0;u<h;u++)rect(at(u),y+5-u,2,1,j<2?'j':'l');
   for(let u=6;u<h;u+=6){let e=(floor(u/6)+j)%2?1:-1,b=at(u),n=u>h-9?4:8;for(let g=1;g<=n;g++)rect(b+(e>0?1:0)+e*g,y+5-u+round(g*g*.09+sin(T*1.2+u+g*.5)*.6),1,g>n-3?1:2,j<2?g>4?'l':'j':g>4?'m':'l')}
  }
  return
 }
 if(k==='dulse'){
  // Flat red hands with a few fingers each.
  for(let j=0;j<5;j++){
   let o=[-6,6,-3,4,0][j],back=j<2,h=round((back?21:14+(i*3+j*5)%4)*tall),ink=back?'#6d2438':'#a5384b',lit=back?'#8c3044':'#d2606a',at=u=>x+o+round(sin(T*1.1+i+j*1.3+u*.12)*(1+u*.08)+o*u/h*.3);
   for(let u=0;u<h;u++){let f=u/h,q=at(u);if(f<.55){let w=round(1+f*4);rect(q-w,y+5-u,2*w+1,1,ink);rect(q-w+1,y+5-u,w,1,lit)}else for(let e of [-1,0,1]){let v=q+e*round(2+(f-.55)*8);if(e||f<.92){rect(v-1,y+5-u,2,1,ink);dot(v-1,y+5-u,lit)}}}
  }
  return
 }
 if(k==='coralweed'){
  // Little stiff branches in a fan, pale at every joint. It hardly bends.
  for(let j=0;j<7;j++){
   let o=[-7,7,-4,4,-2,2,0][j],back=j<2,h=round((back?13:11+(i*5+j*7)%9)*tall),lean=o*1.3+sin(T*.7+j)*.7,ink=back?'#8f4362':j%2?'#c25b80':'#d97394',at=u=>round(x+o*.6+lean*(u/h)*(u/h));
   for(let u=0;u<h;u++){
    let v=at(u),joint=(u+j*2)%5===4;rect(v-1,y+5-u,1,1,'#6d2f4a');rect(v,y+5-u,2,1,joint?'#ffdce5':ink);
    if(u>3&&(u+j)%5===1)for(let e of [-1,1]){let b=v+(e>0?2:-2);rect(b,y+4-u,2,1,ink);rect(b+e*2,y+2-u,2,2,ink);dot(b+e*2+(e>0),y+1-u,'#ffeef2')}
   }
   let v=at(h);rect(v,y+4-h,2,2,'#ffeef2')
  }
  return
 }
 if(k==='rope'){
  // It is coiled on the bed, and its end floats up with a little weed on it.
  let h=42,at=u=>x+3+round(sin(T*.6+i+u*.08)*(1+u*.09));alpha(.4,()=>oval(x,y+5,11,3,'#2a3442'));spr('rope',x-2,y-1);
  for(let u=0;u<h;u++){let q=at(u);rect(q-1,y-3-u,4,1,'#5b4330');rect(q,y-3-u,2,1,(u>>1)%2?'#d8b57e':'#a98654')}
  let q=at(h);rect(q-1,y-5-h,4,2,'#5b4330');for(let e of [-1,0,1])rect(q+1+e*2,y-8-h+abs(e),1,3,'#d8b57e');
  for(let u of [9,20,31]){let v=at(u),e=u%2?1:-1;for(let n=1;n<5;n++)rect(v+(e>0?2:-1)+e*n,y-3-u+round(n*n*.18+sin(T+n)*.5),1,2,n>2?'m':'l')}
  return
 }
 // Wrack forks as it grows, and is held up by pairs of air bubbles.
 for(let j=0;j<5;j++){
  let o=[-7,7,-4,4,0][j],back=j<2,h=round((back?25+(i*3+j*5)%7:17+(i*5+j*7)%8)*tall),fork=round(h*.55),ink=back?'#5b5a2c':'#7d7a35',lit=back?'#75743a':'#a39c4b',at=u=>x+o+round(sin(T*1.05+i*.8+j+u*.09)*(1+u*.07));
  for(let u=0;u<h;u++){
   let q=at(u);if(u<fork){rect(q-1,y+5-u,3,1,ink);dot(q,y+5-u,lit)}else{let g=round((u-fork)*.34)+1;for(let e of [-1,1]){rect(q+e*g-(e<0?1:0),y+5-u,2,1,ink);if(u>h-3)dot(q+e*g,y+5-u,lit)}}
  }
  for(let u of [round(h*.3),fork-1])for(let e of [-1,1]){let q=at(u)+e*2;rect(q-1,y+4-u,3,3,ink);rect(q-1,y+4-u,2,2,back?lit:'#cdc268')}
 }
}
// Bits of shell and a few pebbles on the sand.
function seaBedBits(l,y,w,h){
 let r=rng(818);for(let i=0;i<9;i++){let u=l+5+r(w-12),v=y+8+r(max(4,h-9)),c=['#fff4e0','#f3c9b4','#e6dccb'][i%3];if(i%3===2){rect(u,v,4,2,'#8d8794');rect(u,v,3,1,'#b4aeb6')}else{rect(u,v+1,4,1,'#8f7c69');rect(u+1,v-1,2,1,c);rect(u,v,4,1,c);dot(u+1,v,'#d9a48d')}}
}
// ---- The animals. A crab only waves its claws when it walks or shows off, and an anemone opens and closes.
function poolArt(p,x,y,s,flip,sleep,quick){
 let beat=!sleep&&(p.kind==='Shore crab'?quick&&floor(T*7)%2:p.kind==='Starfish'?quick&&floor(T*1.6)%2:p.kind==='Seahorse'?floor(T*(quick?11:7))%2:floor(T*(quick?2.4:.9)+(p.seed||0)%5)%2);
 petSprite(beat?{...p,pose:' beat'}:p,x,y,s,flip,{},sleep)
}
function poolMoves(p,m,x,z,s,d){
 let k=p.kind;
 if(k==='Shore crab'){
  let up=m.action===0?round(abs(sin(T*4))*2):0;if(m.go)for(let j=0;j<3;j++){let f=(T*1.6+j/3)%1;alpha(.6*(1-f),()=>oval(x-d*(9+f*9)*s,z+(7-f*2)*s,2,1,'#dcc9a4'))}
  poolArt(p,x,z-up*s,s,m.flip,m.sleep,m.go||m.action===0);return
 }
 if(k==='Beadlet anemone'){
  // Tapped, or about to, it folds away into a blob and then opens again.
  if(m.sleep||m.action===1||m.responding&&T-reaction?.at<1.7)return petSprite({...p,pose:' closed'},x,z,s,m.flip,{},false);
  poolArt(p,x,z,s,m.flip,false,m.action===0);if(m.action===0)for(let j=0;j<4;j++){let f=(T*.35+j/4)%1;alpha(sin(f*Math.PI)*.8,()=>rect(x+((j*13)%30-15+sin(T+j)*3)*s,z-(24-f*16)*s,2,1,j%2?'E':'w'))}
  return
 }
 if(k==='Starfish'){
  // One arm curls and uncurls, or its tube feet feel for the way.
  if(m.go||m.action===1)for(let j=0;j<6;j++)if(sin(T*5+j*1.9)>-.2)rect(x+(j*3.6-9)*s,z+(8+j%2)*s,s,s,'#fff0d2');
  return poolArt(p,x,z,s,false,m.sleep,m.go||m.action===0)
 }
 if(k==='Lumpsucker'){
  // Pressed flat on its rock, or with its cheeks puffed out.
  let hold=m.action===0;if(hold)for(let j=0;j<4;j++){let f=(T*.8+j/4)%1;alpha(.6*sin(f*Math.PI),()=>rect(x+d*(20-f*40)*s,z+(j*5-9)*s,5*s,1,'w'))}
  fishArt(p,x+(hold?round(sin(T*9)*.5):0),z+(hold?1:0)*s,s,m.flip,m.sleep,m.go);if(m.action===1&&sin(T*2)>0){oval(x+d*9*s,z+2*s,2*s,2*s,'#86a5c4');rect(x+d*8*s,z+s,s,s,'w')}
  return
 }
 if(k==='Seahorse'){
  // It bows, or it sways with the weed. A father with eggs carries them in the pouch on his front.
  let bow=m.action===0?round(abs(sin(T*1.7))*2):0,u=x+(m.action===1?round(sin(T*1.3)*2):0),t=m.host;poolArt(p,u,z+bow*s,s,m.flip,m.sleep,m.go);if(t?.brood&&fanning(t)===p)pouchArt(u,z+bow*s,s,d);return
 }
 // A shanny props itself up on the fins under its chin and turns its head.
 let up=m.action===0?1+round(abs(sin(T*1.6))*2):0;if(up){let u=x+d*4*s;rect(u-s,z+3*s,2*s,(up+1)*s,'#b7aa6a');rect(u-s,z+(4+up)*s,3*s,1,'k')}
 fishArt(p,x,z-up*s,s,m.action===1?sin(T*1.8)<0:m.flip,m.sleep,m.go)
}
// On the page about a new egg he swims in the middle, close up.
function pouchDad(t,x,z){let p=[t.pet,t.mate].find(q=>q?.kind==='Seahorse'&&q.gender==='Male')||{kind:'Seahorse',coat:0,seed:1},b=round(sin(T*1.5)*2);poolArt(p,x,z+b,2,false,false,true);pouchArt(x,z+b,2,1)}
function pouchArt(x,z,s,d){let b=round(sin(T*2.2)*.6);oval(x+d*2*s,z+2*s,(4+b)*s,5*s,'k');oval(x+d*2*s,z+2*s,(3+b)*s,4*s,'#ecd68e');for(let j=0;j<4;j++)oval(x+(d*2+j%2*3-1.5)*s,z+(1+floor(j/2)*3)*s,s,s,'#ffd3a0');if(sin(T*1.7)>.3)spr('heart',x,z-16*s)}
// An anemone holds on to one rock for a long while, then creeps to the next. If there is a bubble stone, every other stop is beside it.
// A starfish lives the same way among its mussels, but moves on more often.
const rooted=p=>p.kind==='Beadlet anemone'||p.kind==='Starfish',CREEP=9,creepOf=p=>p.kind==='Starfish'?2:CREEP,holdsOn={Starfish:['mussels','barnacles','rock']};
function rockSpot(t,p,n){
 // For a habit that needs something of its own, it goes there in good time.
 let own=signTurn(n,p)&&canSign(p)?signTile(t,p,n):-1;if(own>=0){let [x,y]=tilePoint(own),A=area(t);return [clamp(x+(x>X?-11:11),A.l+14,A.l+A.w-14),y+2,'rock']}
 let list=t.cells.flatMap((a,i)=>(holdsOn[p.kind]||['rock','seashelf','barnacles']).includes(a.o)&&bedTile(i)?[i]:[]),turn=floor(n/creepOf(p))+p.seed,air=turn%2?t.cells.findIndex(a=>a.o===favToys[p.kind]):-1;
 if(air>=0){let [x,y]=tilePoint(air),A=area(t);return [clamp(x+(x>X?-14:14),A.l+14,A.l+A.w-14),y+2,'toy',undefined,air]}
 if(!list.length){let [x,y]=tilePoint(BED*8+8+p.seed%8);return [x,y+2,'']}
 let i=list[turn%list.length],[x,y]=tilePoint(i),A=area(t);return [clamp(x+(x>X?-11:11),A.l+14,A.l+A.w-14),y+2,'rock']
}
function stayPut(t,p,s,u,close,busy){
 let A=area(t),sleep=sleepAt(p,now())&&!busy,[x,y]=rockSpot(t,p,s),[a,b]=rockSpot(t,p,s+1),toy=rockSpot(t,p,s)[4]??null,f=sleep?0:u*u*(3-2*u),go=(a!==x||b!==y)&&!sleep,responding=reaction?.p===p&&T-reaction.at<2.7&&!sleep,action=-1,sign=null,n=((s%8)+8)%8;
 if(!sleep&&!go&&!responding&&!busy){if(n===7&&canSign(p)&&(!signatureOf(p).at||signTile(t,p,s)>=0)&&u>.3){action=2;sign=(u-.3)/.7}else if(n!==7&&s%2===0&&u>.4)action=n%4?1:0}
 if(close&&(game?.mode==='feed'||busy||['drink','play'].includes(tool)))return {x:X,y:A.top+BED*16+14,lift:0,flip:false,sleep:false,action:-1,wet:true};
 // It does its share of the work without going anywhere.
 let turn=(T+p.seed%23)%28,busyHere=!sleep&&!responding&&!tool&&!game&&p.food>=35&&p.drink>=25&&turn<7&&daySlot(p,now())===1&&isTile(plannedSite(t,now()));
 // Its supper drifts to it, so it eats where it is.
 let meal=!sleep&&!responding&&!tool&&!game?dining(t,p):null;
 if(close)playing.set(t.host||t,t.host?playing.get(t.host):null);
 if(toy!=null&&action===1)action=0;
 return {x:round(x+(a-x)*f),y:round(clamp(y+(b-y)*f,A.top+BED*16+3,A.top+A.h-11)),lift:0,hid:[],inside:null,sleep,flip:false,action:meal?-1:action,sign:meal?null:sign,toy:sleep||go||meal||responding||action===2?null:toy,u,responding,go,wet:true,...(meal?{dining:meal}:busyHere&&{role:1})}
}
// ---- A rock pool as a picture, for cards and pages.
function seaScene(x,y,w,h,dark){
 let bed=y+h-12;ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
 scenes.tidepool.ink.forEach((k,i)=>rect(x,y+floor(i*h/6),w,Math.ceil(h/6)+1,k));rect(x,y,w,4,'#d9f3ea');scenes.tidepool.far(x,y+4,w,bed);ripples(x,y+4,w);
 rect(x,bed,w,12,'#b7a288');for(let i=0;i<w;i++)rect(x+i,bed-1+round(sin(i/9)),1,2,'#dcc9a4');for(let i=0;i<34;i++)rect(x+(i*37)%(w-2),bed+3+(i*5)%8,2,1,i%2?'#93806d':'#e8d8b6');
 seaPlantArt('wrack',3,1e12,x+13,bed+2);seaPlantArt('sealettuce',1,1e12,x+w-15,bed+2);if(w>90){spr('mussels',x+38,bed+1);spr('seashelf',x+w-42,bed)}
 for(let i=0;i<3;i++)bubble(x+30+i*37,bed-3-round((T*7+i*19)%max(9,h-20)),1+i%2);
 if(dark)alpha(.42,()=>rect(x,y,w,h,'#141c4a'));ctx.restore()
}
// ---- The screens.
function seaPicture(x,y,sea){
 frame(x,y,74,56,'k','k','D',2);let l=x+4,v=y+6;ctx.save();ctx.beginPath();ctx.rect(l,v,66,45);ctx.clip();
 if(sea){seaScene(l,v,66,45);poolArt({kind:'Beadlet anemone',seed:1},l+34,v+32,1,false,false,false)}
 else{rect(l,v,66,45,'#d9f3ea');waterInk.slice(0,5).forEach((k,i)=>rect(l,v+7+i*7,66,8,k));rect(l,v+36,66,9,'#a99b84');for(let i=0;i<24;i++)rect(l+(i*13)%64,v+37+(i*5)%7,2,1,i%2?'#77695b':'#d0c3a4');ripples(l,v+7,66);spr('pondweed',l+10,v+30);spr('riverstones',l+53,v+34);spr('Stickleback',l+33+round(sin(T*.9)*5),v+20,1,cos(T*.9)<0)}
 ctx.restore()
}
function seaTankView(){
 let t=tank();if(!t?.water)return dismiss();
 let own=t.salt!=null,sea=!t.salt,why=saltBlock(t),y=modalBox(312,sea?'Seawater':'Fresh water'),x=X-85,packs=new Set(t.cells.filter(a=>a.o&&(sea?freshOnly:seaOnly).includes(a.o)).map(a=>a.o)).size;
 frame(x,y,170,66,'w','d','g');seaPicture(x+5,y+5,!sea);seaPicture(x+91,y+5,sea);spr('goto',X,y+33);
 textBlock(sea?'Stir sea salt into an empty water tank and it becomes a rock pool.':'Swap it for fresh water, and river fish can live here again.',X,y+73,162,'b');
 frame(x,y+100,170,82,'#dff0f2','s','w');
 (sea?[['Shore crab','For animals from rock pools'],['wrack','Seaweed yes, pond plants no'],['temp','As cool as any water tank'],['crate',packs?'Pond plants go to My supplies':'Sand and stones can stay in it']]:[['Minnow','For fish from rivers and lakes'],['pondweed','Pond plants yes, seaweed no'],['temp','As cool as any water tank'],['crate',packs?'Sea things go to My supplies':'Sand and stones can stay in it']]).forEach(([s,a],i)=>{ctx.save();ctx.beginPath();ctx.rect(x+3,y+103+i*19,20,18);ctx.clip();spr(s,x+13,y+112+i*19,1,false,tints[s]||{});ctx.restore();txt(a,x+25,y+109+i*19,'n','left')});
 txt(own?'This tank can change whenever it is empty.':'You have '+state.coins+' coins.',X,y+189,'c');
 btn(why||(sea?'Make it seawater':'Make it fresh water'),x,y+202,170,32,()=>{if(why)return notify(why);if(changeSea(t)){dismiss();scene='home';notify(sea?'A rock pool of your own!':'Fresh water again!')}},why?'off':'green','drop',!own&&!why?SALT:0);hits.at(-1).label=sea?'Make it seawater':'Make it fresh water';
 if(why&&(t.pet||t.gone||t.plan||t.egg)){let free=state.tanks.findIndex(b=>!saltBlock(b)&&!b.salt===sea);if(free>=0)btn('Use '+bayName(free).toLowerCase()+' instead',x,y+239,170,24,()=>{state.current=free;fx('tap')},'gold');else txt('Only an empty water tank can change.',X,y+246,'c')}
 else txt(own?'It costs nothing now.':'You only pay once for each tank.',X,y+246,'c')
}
// Offered once the shore is open and somebody already keeps fish.
const seaReady=()=>fishOpen()&&openAreas()>4&&state.known.some(isFish)&&!state.known.some(isSea)&&!state.tanks.some(t=>t.salt!=null);
function seaNewsView(){
 let y=modalBox(341,'Rock pools'),x=X-85,trap=!!state.wild?.traps[FISHTRAP],wet=state.tanks.findIndex(t=>t.water&&!saltBlock(t));
 frame(x,y,170,74,'k','k','D',2);seaScene(x+3,y+3,164,68);
 ctx.save();ctx.beginPath();ctx.rect(x+3,y+3,164,68);ctx.clip();poolArt({kind:'Shore crab',seed:1,coat:0},x+72+round(sin(T*.5)*12),y+54,1,false,false,abs(cos(T*.5))>.3);poolArt({kind:'Beadlet anemone',seed:2,coat:0},x+112,y+52,1,false,false,false);fishArt({kind:'Shanny',seed:3,coat:0},x+52,y+37+round(sin(T*1.2)*2),1,false,false,false);ctx.restore();
 textBlock('When the tide goes out it leaves little pools behind. Six animals from the shore can live in your shop.',X,y+80,164,'b','center',10);
 [['seaTank','Turn an empty water tank into seawater. It costs '+SALT+' coins, once.'],['fishTrap','Set a fish trap at the Rock pool. Low tide is the best time.'],['wrack','Add seaweed, rocks and mussels, then move your catch in.']].forEach(([k,s],i)=>{let v=y+113+i*42;frame(x,v,170,39,'w','d','g');spr(k,x+16,v+19);txt(i+1,x+34,v+16,'j','left',1);textBlock(s,x+44,v+5,122,'b','left',10)});
 btn(trap?'To the Rock pool':'See the fish trap',x,y+243,84,28,()=>{if(!trap)return show('outfit');spotID=ROCKPOOL;trapID=FISHTRAP;openMap()},'green','');
 btn('Seawater',X+1,y+243,84,28,()=>{if(wet<0){changeView('bays');return notify('It needs an empty water tank')}changeView('home',wet);openSeaTank()},'gold','drop');
 btn('Got it',x,y+274,170,24,dismiss,'gold')
}
function seaHelpView(){
 let y=modalBox(334,'How rock pools work'),x=X-85;
 helpRows(y,[['goto','Tides','Low tide brings more of them out. The map shows when.'],['drop','Seawater','It clouds slowly. Tap Water to change some.'],
 ['wrack','Seaweed','Crabs hide in it, and find little snails there.'],['Beadlet anemone','Anemones','They cling to rocks and hardly move. One is happy alone.'],
 ['seashelf','Ledges','A shanny rests under them and picks at barnacles.'],['bucket','On a real beach','Use a bucket, and put all of them back in the pool.']]);
 btn('Tide times',x,y+262,84,28,openTides,'gold','moon');btn('Done',X+1,y+262,84,28,()=>hasBack()?goBack():dismiss())
}
