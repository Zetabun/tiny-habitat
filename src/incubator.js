// Eggs and the incubator.
// A hatchling waits for space in the carrier.
// Each cup is worked out in one step: it runs only while the warmth is right and the mist lasts.
function newIncubator(n){return {n:1,last:n,eggs:[null,null,null]}}
function advanceIncubator(n){
 let w=state.incubator;if(!w||n<=w.last)return;
 let d=round(n-w.last),live=d<60000;w.last=round(n);
 w.eggs.forEach((e,i)=>{
 if(!e)return;
 if(e.dial===eggWarmth[e.child.kind])e.ms+=min(d,e.wet,INCUBATE-e.ms);
 e.wet=max(0,e.wet-d);if(e.ms>=INCUBATE)hatchCup(i,n,live)
 })
}
// ---- Families. A baby lives with its parents for its first day and a half. It needs nothing and cannot come to harm.
// `folk` holds the parents' seeds. Eggs from before 0.32.0 only know their names.
function nestFor(c){
 // They may have changed places with their neighbour since.
 let ours=({pet:a,mate:b})=>!!a&&!!b&&a.kind===c.kind&&(c.folk?[a,b].every(p=>c.folk.includes(p.seed)):!!c.parents&&[a,b].every(p=>c.parents.includes(p.name||p.kind)));
 return state.tanks.find(t=>!t.young&&(ours(t)||t.side&&!t.brood&&ours(t.side)))
}
function hatchCup(i,n,live){
 let w=state.incubator,e=w.eggs[i],nest=nestFor(e.child);if(!nest&&carrierFull())return;
 // The parents come to the front for their baby, but never in the middle of a game with somebody else.
 if(nest&&nest.pet.kind!==e.child.kind){if(nest===tank()&&(game||tool))return;swapSide(nest)}
 let c={...e.child,stats:[...e.child.stats]};
 if(e.turns>=3){let k=c.stats.indexOf(min(...c.stats));if(c.stats[k]<10){c.stats[k]++;c.lift=k}}
 let p=makePet(c,floor(n));w.eggs[i]=null;p.fresh=p.hatched=true;p.bond=min(100,p.bond+e.turns*3);joinTree(p,e.child,n);hatchCount(p);
 if(nest){p.raise=0;if(nest.pet.used!=null)p.used=nest.pet.used;nest.young=p;historyEvent(nest,floor(n),'heart','A baby has joined its parents.');for(let a of [nest.pet,nest.mate])thought(a,floor(n),'Our baby is here! We will look after it.','heart')}
 else{p.held=floor(n);(wildStock().carrier??=[]).push(p)}
 entry(p);thought(p,n,e.turns?'I felt you '+(isFish(p.kind)?'fanning':'turning')+' my egg. Hello!':'I hatched in the incubator!','heart');
 if(!live||watching||game||document.hidden)return;
 if(panel==='incubator'&&cupID===i)meetBaby(p);else if(!panel)notify('An egg has hatched!')
}
// One reading of an egg for the panel, the shelf, hints and the away report. A pause always names what would end it.
function eggStatus(e){
 let k=e.child.kind,want=eggWarmth[k],left=INCUBATE-e.ms,f=e.ms/INCUBATE,wait=HR-(e.ms-e.turnMs),turn=e.turns<3&&wait<=0&&left>0;
 if(left<=0)return {f:1,full:true,on:false,turn:false,word:'Carrier full',line:'Ready to hatch!',tip:'Make room in the carrier and the baby will hatch.'};
 if(e.dial!==want){let cold=e.dial<want;return {f,on:false,turn,word:cold?'Too cold':'Too hot',line:'Paused  /  '+(cold?'Too cold':'Too hot'),tip:k+' eggs like it '+warmths[want-1].toLowerCase()+'. Set the warmth to match.'}}
 let fish=isFish(k);
 if(e.wet<=0)return fish?{f,on:false,turn,word:'Too stale',line:'Paused  /  Stale water',tip:'Give it fresh water, so the egg can breathe. It lasts '+hoursOf(MIST)+'.'}:{f,on:false,turn,word:'Too dry',line:'Paused  /  Too dry',tip:'Mist the egg. Each misting lasts '+hoursOf(MIST)+'.'};
 return {f,on:true,turn,word:shortWait(left),line:'Hatches in '+shortWait(left),
 tip:turn?'Time to '+(fish?'fan':'turn')+' the egg! It helps the baby grow strong.':e.wet<left?(fish?'The water goes stale in ':'The mist runs out in ')+shortWait(e.wet)+'.'+(e.turns<3?' Next '+(fish?'fan':'turn')+' in '+shortWait(wait)+'.':''):e.turns<3&&wait<left?'All set. Next '+(fish?'fan':'turn')+' in '+shortWait(wait)+'.':'All set. It will hatch by itself.'}
}
const eggWoe=(e,s)=>s.word==='Too stale'?'needs fresh water':'is '+s.word.toLowerCase();
// The first egg that has stopped, or one that is ready to be turned.
function eggCall(){
 let list=(state.incubator?.eggs||[]).map((e,i)=>e&&{i,e,s:eggStatus(e)}).filter(Boolean);
 return list.find(a=>!a.s.on)||list.find(a=>a.s.turn)
}
function eggHint(t){
 if(t.brood)return ['There is an egg in the nest! '+(state.incubator?'Tap here to take it to the incubator.':'It needs an incubator. Tap here to see.'),()=>show('newegg')];
 let q=eggCall();if(!q)return null;
 let k=lowName(q.e.child.kind);
 if(q.s.full)return ['The '+k+' egg is ready to hatch, but the carrier is full. Tap here to make room.',()=>show('carrier')];
 if(!q.s.on)return ['The '+k+' egg '+eggWoe(q.e,q.s)+'. Tap here to look after it.',()=>openIncubator(q.i)];
 return floor(T/10)%2?null:['The '+k+' egg is ready to be '+(isFish(q.e.child.kind)?'fanned':'turned')+'. Tap here to open the incubator.',()=>openIncubator(q.i)]
}
function moveEgg(t){
 let w=state.incubator;if(!w)return false;advanceIncubator(now());
 let i=w.eggs.findIndex((e,j)=>!e&&j<w.n);if(i<0||!t?.brood)return false;
 let ms=round(t.brood.ms/BROOD*INCUBATE);
 w.eggs[i]={child:t.brood.child,ms,wet:0,dial:3,turns:0,turnMs:ms>=INCUBATE-FIRSTEGG?ms-HR:ms};delete t.brood;
 historyEvent(t,now(),'shellEgg','The egg went to the incubator.');fx('pet');openIncubator(i);save();return true
}
// The incubator is bought for the first egg, much like a tank. The nest keeps the egg safe until there are enough coins.
function buyIncubator(){
 if(state.incubator)return false;
 if(state.coins<cupCosts[0]){notify('Need '+(cupCosts[0]-state.coins)+' more coins');return false}
 state.coins-=cupCosts[0];state.incubator=newIncubator(now());chime(990);save();return true
}
function buyCup(){
 let w=state.incubator,cost=cupCosts[w.n];if(!cost)return false;
 if(state.coins<cost){notify('Need '+(cost-state.coins)+' more coins');return false}
 state.coins-=cost;w.n++;cupID=w.n-1;chime(990);save();return true
}
function mistEgg(e){if(e.wet>MIST*.9)return notify(isFish(e.child.kind)?'The water is still fresh':'Still nice and damp');advanceIncubator(now());e.wet=MIST;mistedAt=T;fx('pour');save()}
function turnEgg(e){
 let s=eggStatus(e),done=isFish(e.child.kind)?'fanned':'turned';if(e.turns>=3)return notify(done[0].toUpperCase()+done.slice(1)+' three times already');
 if(!s.turn)return notify(s.full?'It is ready to hatch':'Let it rest a little longer');
 e.turns++;e.turnMs=e.ms;turnedAt=T;fx('pet');chime(600+e.turns*150);notify(e.turns===3?'Perfect care! A stronger baby':'Gently '+done);save()
}
function eggFits(t,k){return homeFits(k,stats(t),t.egg)}
function reserveBay(t,then=openBasket){
 if(!t||t.pet||t.egg||!state.tanks.includes(t))return false;
 if(t.gone){letGo(t,then);return false}
 t.note='';save();return true
}
function placeEgg(t,k,n=now()){
 let w=wildStock();
 if(!t||!w.eggs[k]||t.pet||t.egg||t.brood||t.gone||!state.tanks.includes(t)||!eggFits(t,k))return false;
 advance(t,n);
 if(t.pet||!eggFits(t,k))return false;
 w.eggs[k]--;t.nursery=true;t.note='';t.plan=null;t.egg={kind:k,ms:0};
 historyEvent(t,n,'heart',k+' egg placed in the nursery.');save();return true
}
function returnEgg(t){
 if(!t.egg)return;
 let k=t.egg.kind,w=wildStock();w.eggs[k]=(w.eggs[k]||0)+1;eggID=kinds.indexOf(k);
 delete t.egg;historyEvent(t,now(),'leaf',k+' egg returned to basket.');save()
}
function hatchEgg(t,n){
 let kind=t.egg.kind;delete t.egg;t.nursery=false;t.plan={kind,egg:true,critter:{...rollCritter(kind),grown:false,aged:0}};arrive(t,n);
 hatchCount(t.pet);t.pet.hatched=true;thought(t.pet,n,'I hatched from a wild egg!','heart');
 historyEvent(t,n,'heart','The '+lowName(kind)+' egg hatched!')
}
// Fish eggs are a clump of clear beads, each with a tiny eye.
const eggInk=k=>['D','v','m','o','q','g','i','d','A','y','e','c','r','C','I','b','F','p','j','f','u','B','e','h','g','o','x','o','r','f','g','h','F','e','w','f','h','C','m','l','B','h','p','s','w'][kinds.indexOf(k)];
function eggArt(k,x,y,size=1){
 let c=eggInk(k);if(isFish(k)){
  // Drawn bead by bead, so it stays crisp at any size.
  for(let [u,v] of [[-3,-3],[2,-4],[-5,1],[4,0],[0,0],[-2,4],[3,4]]){let a=x+u*size,b=y+v*size;oval(a,b,3*size,3*size,'k');oval(a,b,2*size,2*size,c);rect(a-size,b-size,size,size,'w');rect(a,b,size,size,'n')}
  return
 }
 spr('shellEgg',x,y,size,false,{g:c,h:'w',w:'h'})
}
function broodArt(t){
 let x=X-52,y=Y+45,hop=T%4<.5?round(sin(T*25)*1.2):0;
 oval(x,y+5,13,4,'#30212d55');spr('nest',x,y+3);spr('nest',x,y+1);eggArt(t.brood.child.kind,x+hop,y-4);
 if(sin(T*1.7)>.3)spr('heart',x+10,y-14-round(sin(T*1.7)*3),1)
}
function nestArt(t){
 let ready=eggFits(t,t.egg.kind);
 oval(X,Y+7,15,4,'#30212d55');spr('nest',X,Y+4,2);
 eggArt(t.egg.kind,X+round(sin(T*4)*(t.egg.ms/HATCH)),Y-3,2);
 rect(X-13,Y+12,26,4,'k');rect(X-12,Y+13,24,2,ready?'D':'o');rect(X-12,Y+13,24*t.egg.ms/HATCH,2,'m')
}
function basketView(){
 let w=wildStock(),t=tank();if(!t)return show('wild');
 let y=modalBox(350,'Egg basket'),e=t.egg,k=e?.kind||kinds[eggID],c=stats(t),fit=eggFits(t,k);
 let n=w.eggs[k]||0,full=!!t.pet;
 txt(bayName()+'   /   '+(e?'Incubating':full?'Occupied':'Empty'),X,y+3,'c');
 if(!e){
 // Two rows of twelve. Fish lay no eggs here, so the place of each is counted without them.
 kinds.filter(k=>!isFish(k)&&!farHome(k)).forEach((a,at)=>{
 let i=kinds.indexOf(a),x=X-84+at%12*14,v=y+13+floor(at/12)*26;
 frame(x,v,14,25,i===eggID?'y':'w',i===eggID?'j':'d','g');
 if(w.eggs[a])eggArt(a,x+7,v+8);else spr('shellEgg',x+7,v+11,1,false,{g:'B',w:'C',h:'D',f:'A'});
 if(w.eggs[a])txt(w.eggs[a],x+7,v+15,'b');
 hit(a+' eggs',x,v,14,25,()=>eggID=i)
 });
 }else{
 let pct=floor(100*e.ms/HATCH);
 eggArt(k,X-68,y+37,2);txt(fit?wildTime(HATCH-e.ms)+' left':'Hatching paused',X+10,y+23,'j');
 rect(X-46,y+40,111,7,'b');rect(X-45,y+41,109,5,'D');rect(X-45,y+41,109*pct/100,5,'l')
 }
 txt(k+' egg',X,y+67,'j');
 eggNeeds(k,c).forEach(([label,count,goal,low],i)=>{
 let v=y+83+i*22,ok=low?count<=goal:count>=goal;
 frame(X-83,v,166,21,ok?'#e1f3bc':'w',ok?'j':'d',ok?'m':'g');
 txt(label,X-74,v+6,'b','left');txt(count+' / '+(low?'max ':'')+goal+needUnit(label),X+73,v+6,ok?'j':'c','right')
 });
 let msg=e?(fit?'Hatching takes 10 minutes of suitable conditions.':'Restore the missing conditions to resume hatching.'):full?'Your eggs are safe. Open an empty bay to hatch one.':!n?'Select a collected egg above or find one in the wild.':fit?'Ready to hatch in 10 minutes.':'Build this habitat to meet the targets above.';
 textBlock(msg,X,y+177,159,'b');
 if(e)btn('Return egg to basket',X-85,y+216,170,24,()=>ask('Return this egg to your basket? Its hatching timer will reset.',()=>{returnEgg(t);show('basket')}),'gold');
 else if(full)btn('View bays',X-85,y+216,170,24,()=>{dismiss();changeView('bays')},'gold','bays');
 else btn('Critter carrier',X-85,y+216,170,24,()=>show('carrier'),'gold','carrier');
 btn('Map',X-85,y+246,56,23,()=>show('wild'),'gold');
 btn('Build habitat',X-26,y+246,111,23,()=>{dismiss();openShop('soil')},'gold','shop');
 if(e||full)btn('Done',X-85,y+275,170,26,dismiss);
 else if(!n)btn('Go to '+areas[areaOf(spotID)].name.toLowerCase(),X-85,y+275,170,26,openForest);
 else btn(fit?'Place egg':'Habitat needs work',X-85,y+275,170,26,()=>{
 if(t.gone)reserveBay(t);else if(placeEgg(t,k))chime(960);else notify('Check the habitat first')
 },fit?'green':'off','shellEgg')
}
// ---------- Critters in hand: cards, the carrier, pairs, goodbyes and old friends.
let critterTab=0,homeBay=0,friendPage=0;
let cupID=0,candle=false,mistedAt=-99,turnedAt=-99;
function openIncubator(i){
 let w=state.incubator;if(!w){let i=state.tanks.findIndex(t=>t.brood);if(i<0)return openBreeding('');if(!tank()?.brood)state.current=i;return show('newegg')}
 if(i==null)i=w.eggs.findIndex(Boolean);cupID=max(0,i);candle=false;show('incubator')
}
function cupScene(e,x,y){
 let s=e&&eggStatus(e),k=e?.child.kind,cx=X,cy=y+52,dark=candle&&e,glow=e?bulbs[e.dial-1]:'C',spin=T-turnedAt<.8?(T-turnedAt)/.8:0;
 frame(x,y,170,94,'a','n','j');ctx.save();ctx.beginPath();ctx.rect(x+3,y+4,164,87);ctx.clip();
 rect(x,y,170,94,dark?'#20141f':'#5b3b3c');
 for(let i=4;i>0;i--)alpha(dark?.07:.13,()=>oval(cx,y+16,i*24,i*17,dark?'e':glow));
 // Heat lamp, straw bed and the two gauges.
 rect(cx-1,y,3,7,'k');box(cx-15,y+6,30,7,'k');rect(cx-13,y+7,26,2,'B');oval(cx,y+15,8,4,'k');oval(cx,y+15,7,3,dark?'c':glow);
 rect(x,y+76,170,18,'c');for(let i=0;i<46;i++){let u=x+(i*37)%168,v=y+74+(i*13)%14;line(u,v,u+5-(i%3)*4,v-3,i%3?'f':'g')}
 if(!dark&&!isFish(k))spr('nest',cx,y+73,3);
 let fish=isFish(k),dip=fish&&e?clamp(e.wet/MIST,0,1):0;
 if(fish){
  // A glass jar of river water, which turns murky before it needs changing.
  let u=cx-41,v=y+26;box(u-1,v-1,84,64,'k');rect(u,v,82,62,dark?'#5b3a2b':'#4aaecb');if(!dark){rect(u,v,82,13,'#7fd0de');alpha(.55*(1-dip),()=>rect(u,v,82,62,'#7d8f3e'));for(let i=0;i<82;i+=3)rect(u+i,v+round(sin(i*.3+T*1.4)),2,1,'#d8fbff')}
  rect(u,v+54,82,8,dark?'#3a2320':'#8a7d6c');for(let i=0;i<20;i++)rect(u+(i*17)%80,v+55+(i*5)%6,2,1,dark?'#5a3a30':i%2?'#c4b596':'#77695b');for(let i=0;i<4;i++)bubble(u+9+i*21,v+50-round((T*9+i*13)%44),1+i%2);rect(u+3,v+3,2,46,'#e2fbf5')
 }
 let hop=s?.full||e&&e.ms>INCUBATE*.85?round(sin(T*13)*(T%2<.7?2:0)):round(sin(spin*6.28)*7);
 if(e){
 if(dark)alpha(.35,()=>oval(cx,cy,34,32,'g'));
 let c=eggInk(k);
 if(fish){if(dark){oval(cx+hop,cy+1,25,25,'#5a2c1e');oval(cx+hop,cy+1,23,23,'#ef9b4b');oval(cx+hop-1,cy,21,21,'#ffc169');oval(cx+hop-7,cy-8,6,4,'#ffe7ad')}else eggArt(k,cx+hop,cy+6,3)}
 else spr('shellEgg',cx+hop,cy,dark?5:3,spin>.5,dark?{k:'#5a2c1e',g:'#ffc169',h:'#ffd98a',w:'#ffe7ad',f:'#ef9b4b'}:{g:c,h:'w',w:'h'});
 if(dark){
 let f=e.ms/INCUBATE,u=cx+hop,beat=sin(T*6)>.3?1:0;
 if(f<.3){for(let i=0;i<5;i++)line(u,cy+3,u+round(cos(i*1.26)*9),cy+3+round(sin(i*1.26)*8),'#e2794a');oval(u,cy+3,3+beat,3+beat,'#c8432f')}
 else if(f<.65){oval(u+1,cy+4,8,6,shadowInk.k);oval(u-6,cy,5,4,shadowInk.k);dot(u-8,cy-1,'g');oval(u+3,cy+4,1+beat,1+beat,'r')}
 else{spr(k,u+(T%3<.4?1:0),cy+3,1,false,shadowInk);oval(u,cy+4,beat,beat,'r')}
 if(e.child.moonlit&&f>=.3)for(let i=0;i<4;i++)if(sin(T*2.4+i*1.7)>.2)spr('star',u-18+i*12,cy-16+(i%2)*32,1,false,{g:'w',f:'x'})
 }
 }else txt('Empty cup',cx,y+45,'h');
 if(T-mistedAt<2.2){let a=T-mistedAt;for(let i=0;i<26;i++){let f=clamp(a/1.7-i*.012,0,1);alpha(.6*(1-f),()=>fish?bubble(cx-36+(i*53)%72,y+82-f*(20+i*1.4),1+i%2):oval(x+22+(i*53)%126,y+12+f*(20+i*2),2+floor(f*3),1+floor(f*2),i%3?'x':'w'))}}
 if(e){
 let tube=(u,ink,n,want)=>{box(u-5,y+13,11,66,'k');rect(u-3,y+15,7,62,'D');rect(u-3,y+77-round(62*n),7,round(62*n),ink);rect(u-3,y+15,1,62,'w');
 if(want){let v=y+77-round(62*(want+.35)/5.35);rect(u-6,v-1,13,2,'m');rect(u-6,v+1,13,1,'j')}};
 tube(x+15,e.dial>eggWarmth[k]?'r':e.dial<eggWarmth[k]?'s':'e',(e.dial+.35)/5.35,eggWarmth[k]);tube(x+154,'q',e.wet/MIST);
 spr('lamp',x+15,y+84);spr('drop',x+154,y+84)
 }
 alpha(.2,()=>{line(x+38,y+34,x+54,y+8,'w',3);line(x+46,y+34,x+58,y+14,'w')});ctx.restore()
}
function incubatorView(){
 let w=state.incubator;if(!w)return dismiss();cupID=clamp(cupID,0,w.n-1);
 let y=modalBox(344,'Incubator'),x=X-85,e=w.eggs[cupID];cupScene(e,x,y);
 for(let i=0;i<3;i++){
 let u=x+i*57,v=y+98,a=w.eggs[i],on=i===cupID,q=a&&eggStatus(a);
 frame(u,v,56,25,i>=w.n?'p':on?'y':'w',on?'j':'d',on?'m':'g');
 if(i>=w.n){spr('lock',u+11,v+12);spr('coin',u+25,v+12);txt(cupCosts[i],u+34,v+8,'b','left');hit('Add cup '+(i+1),u,v,56,25,()=>i>w.n?notify('Open cup '+(w.n+1)+' first'):ask('Add another cup to the incubator for '+cupCosts[i]+' coins? You can then look after '+(i+1)+' eggs at once.',()=>{buyCup();show('incubator')}));continue}
 if(a){eggArt(a.child.kind,u+11,v+12);if(q.on&&!q.turn)txt(floor(q.f*100)+'%',u+36,v+8,'j');else txt(q.turn&&q.on?isFish(a.child.kind)?'Fan':'Turn':q.full?'Ready':q.word.slice(4).replace(/^./,m=>m.toUpperCase()),u+36,v+8,q.on||q.full?'j':'r')}else txt('Empty',u+28,v+8,'c');
 hit('Cup '+(i+1),u,v,56,25,()=>{cupID=i;candle=false})
 }
 if(!e){
 let nests=state.tanks.filter(t=>t.brood);
 textBlock(nests.length?'There is an egg waiting in a nest. Bring it here to hatch.':'When a pair lays an egg, bring it here. Eggs need warmth, mist and a gentle turn now and then.',X,y+134,160,'b');
 nests.forEach((t,i)=>{let n=bayName(state.tanks.indexOf(t)),many=nests.length>3;btn(many?n+' egg':'Bring egg from '+n.toLowerCase(),many?x+i%2*86:x,y+170+(many?floor(i/2):i)*31,many?84:170,28,()=>{if(!moveEgg(t))notify('Every cup is full')},'green','shellEgg')});
 btn('How it works',x,y+270,84,29,()=>openBreeding('incubator'),'gold');btn('Done',X+1,y+270,84,29,dismiss);return
 }
 let s=eggStatus(e),k=e.child.kind;
 txt(s.line,X,y+128,s.on||s.full?'j':'r');rect(X-70,y+139,140,8,'b');rect(X-69,y+140,138,6,'p');rect(X-69,y+140,round(138*s.f),6,s.on||s.full?'g':'C');
 txt(k+' eggs like it '+warmths[eggWarmth[k]-1].toLowerCase()+'.',X,y+151,'b');
 warmths.forEach((word,i)=>btn(word,x+i*34,y+162,33,21,()=>{advanceIncubator(now());e.dial=i+1;fx('tap');save()},e.dial===i+1?'green':'gold'));
 let fish=isFish(k);btn(fish?'Water':'Mist',x,y+187,56,30,()=>mistEgg(e),e.wet<MIST*.34?'green':'gold','drop');
 btn(fish?'Fan':'Turn',x+57,y+187,56,30,()=>turnEgg(e),s.turn?'green':'off',fish?'breeze':'turnEgg');
 btn('Candle',x+114,y+187,56,30,()=>{candle=!candle;fx('tap')},candle?'dark':'gold','lamp');
 txt(fish?'Fanned':'Turned',X-23,y+224,'c');for(let i=0;i<3;i++)spr('heart',X+8+i*13,y+227,1,false,i<e.turns?{}:paleHeart);
 textBlock(s.tip,X,y+239,166,s.on||s.full?'b':'r');
 btn('How it works',x,y+270,84,29,()=>openBreeding('incubator'),'gold');btn('Done',X+1,y+270,84,29,dismiss)
}
// How each kind raises its young in the wild.
const nestFacts={
 Stickleback:'In the wild the father builds the nest, then guards and fans the eggs. Here, that is your job!',
 Minnow:'In the wild a minnow lays sticky eggs deep in clean gravel. This one hatches in the incubator.',
 Bullhead:'In the wild the father guards the eggs under a stone and fans them. Here, that is your job!',
 Perch:'In the wild a perch hangs one long ribbon of eggs on water plants. These hatch in the incubator.',
 'Crucian carp':'In the wild a crucian carp sticks its eggs to water plants. This one hatches in the incubator.',
 'Arctic char':'In the wild an Arctic char lays its eggs among clean gravel in cold water. Keep this one cool!',
 'Shore crab':'In the wild the mother carries her eggs under her shell until they hatch. Here, that is your job!',
 Shanny:'In the wild the father guards the eggs under a ledge until they hatch. Here, that is your job!',
 Lumpsucker:'In the wild the father holds on beside the eggs for weeks and fans them. Here, that is your job!',
 Seahorse:'In the wild the father carries the eggs in a pouch until the young swim out. Here, you can help!',
 'Butterfly blenny':'In the wild the father guards the eggs under an empty shell until they hatch. Here, that is your job!',
 'Spiny lumpsucker':'In the wild this fish lays its eggs in very cold sea. Keep this one cool, and it will hatch in the incubator.'
};
function newEggView(){
 let t=tank();if(!t?.brood)return dismiss();
 let y=modalBox(326,'A new egg!'),x=X-85,k=t.brood.child.kind,fish=isFish(k),w=state.incubator,full=w&&w.eggs.filter(Boolean).length>=w.n,near=t.brood.ms>=BROOD*(1-FIRSTEGG/INCUBATE);
 frame(x,y,170,78,'a','n','j');ctx.save();ctx.beginPath();ctx.rect(x+3,y+4,164,71);ctx.clip();rect(x,y,170,78,'u');oval(X,y+44,64,40,'v');
 for(let i=0;i<10;i++){let q=i*.628+T*.2;for(let r=24;r<90;r+=2)alpha(.2,()=>rect(X+cos(q)*r,y+36+sin(q)*r*.8,2,2,'w'))}
 if(fish){riverScene(x+3,y+4,164,71,false,k);if(k==='Seahorse')pouchDad(t,X,y+35);else{wetNestArt(k,X,y+58,2);eggArt(k,X+(T%3<.5?round(sin(T*24)):0),y+(bedFish.includes(k)?64:46),2);let dad=fanning(t);if(dad)fishArt(dad,X+38+round(sin(T*1.3)*2),y+(bedFish.includes(k)?64:48),1.5,true,false,true)}}
 else{oval(X,y+80,96,17,'l');for(let i=0;i<9;i++)fern(x+8+i*19,y+80,3,70+i);spr('nest',X,y+57,3);eggArt(k,X+(T%3<.5?round(sin(T*24)):0),y+37,3)}ctx.restore();
 textBlock(fish?(nestFacts[idOf(t.brood.child)]||nestFacts[k]):!w?'The nest keeps this '+lowName(k)+' egg safe for as long as you like. To hatch, it needs an incubator.':'The nest is only a safe place to wait. This '+lowName(k)+' egg hatches in the incubator, with a little care from you.',X,y+84,164,'b');
 [['lamp','Set the warmth its kind likes best.'],['drop',fish?'Give it fresh water, so it can breathe.':'Mist it so the shell never dries out.'],[fish?'breeze':'turnEgg',near?(fish?'Fan':'Turn')+' it gently. This one will hatch in about an hour.':(fish?'Fan':'Turn')+' it three times for a stronger baby.']].forEach(([icon,line],i)=>{
 let v=y+122+i*29;frame(x,v,170,28,'w','d','g');spr(icon,x+15,v+13);let n=wrap(line,134).length;textBlock(line,x+30,v+14-n*5,134,'b','left',10)
 });
 let short=w?0:max(0,cupCosts[0]-state.coins);
 if(!w)btn(short?'Need '+short+' more coin'+(short>1?'s':''):'Buy an incubator',x,y+214,170,31,()=>{if(short)return show('earn');if(buyIncubator())moveEgg(t)},short?'gold':'green',short?'coin':'incubator',short?0:cupCosts[0]);
 else btn(full?'The incubator is full':'Take it to the incubator',x,y+214,170,31,()=>{if(!moveEgg(t))openIncubator()},full?'gold':'green','incubator');
 btn(t.pet?'See the pair':'How it works',x,y+250,84,27,()=>t.pet?show('pair'):openBreeding('newegg'),'gold');btn('Later',X+1,y+250,84,27,dismiss,'gold')
}
