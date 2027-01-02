// Pairing up, courtship, young, and the page on raising a family.
function homeWith(t,p,n){
 t.plan=null;t.ever=true;t.history=[];t.paid=0;t.pet=p;t.tipDue=n+HR/2;t.note='';t.step=p.feeds||homeDone()?8:5;
 routine(t,p);thought(p,n,'I moved into my new home.','leaf');entry(p)
}
const carried=()=>state.wild?.carrier||[],carrierFull=()=>carried().length>=CARRIER;
const carriedOne=()=>carried()[carryID]||carried()[0];
let carryID=0;
// Time stands still in the carrier, so a critter's age picks up where it stopped.
function pickUp(t,p,n=now()){
 if(carrierFull()||!residents(t).includes(p))return false;
 advance(t,n);
 if(!residents(t).includes(p)||carrierFull())return false;
 let extra=!!t.shoal?.includes(p)||sideFolk(t).includes(p);
 // The last parent to leave takes the baby along, so there must be room for both.
 if(!extra&&!t.mate&&t.young&&(carried().length+2>CARRIER||!freeYoung(t,n)))return false;
 historyEvent(t,n,'leaf',(p.name||p.kind)+' moved to the carrier.');
 if(extra)leaveSide(t,p)||leaveShoal(t,p);else{if(p===t.pet)t.pet=t.mate||null;delete t.mate;delete t.court;fillIn(t,n)}
 uproot(p);p.held=n;tidyPlaces(t,t.pet);
 (wildStock().carrier??=[]).push(p);if(reaction?.p===p)reaction=null;save();return true
}
function canPair(t,p){return !!t?.pet&&!isLoner(p.kind)&&!t.mate&&!t.egg&&!sideBusy(t)&&t.pet!==p&&sameKind(t.pet,p)&&t.pet.gender!==p.gender}
function settle(t,p,n=now()){
 let bag=carried(),i=bag.indexOf(p);
 if(i<0||!t||t.egg||t.nursery||t.gone||!eggFits(t,p.kind)||t.pet&&!canPair(t,p)&&!canJoin(t,p)&&!canLodge(t,p)&&!sideMatch(t,p))return false;
 advance(t,n);
 if(sideMatch(t,p))swapSide(t);
 if(!eggFits(t,p.kind)||t.pet&&!canPair(t,p)&&!canJoin(t,p)&&!canLodge(t,p))return false;
 bag.splice(i,1);let shift=n-p.held;p.born+=shift;if(p.farewell)p.farewell+=shift;
 delete p.held;delete p.fresh;delete p.flown;delete p.meant;p.next=n+3.5*HR;
 if(!t.pet)homeWith(t,p,n);
 else if(!canPair(t,p)&&!canJoin(t,p))lodge(t,p,n);
 else if(!canPair(t,p)){
 (t.shoal??=[]).push(p);routine(t,p);entry(p);thought(p,n,'I joined the shoal!','heart');thought(t.pet,n,'Our shoal is growing!','heart')
 }else{
 let old=t.pet;t.mate=old;t.pet=p;t.court=0;delete t.closer;setPals(old,p,palTime(old,p));t.introduce=true;delete t.missed;tidyPlaces(t,old);routine(t,p);entry(p);
 thought(p,n,'I moved in with '+(old.name||'a friend')+'.','heart');thought(old,n,'I have company now!','heart')
 }
 historyEvent(t,n,'leaf',(p.name||oneKind(p.kind).replace('a','A'))+' moved in.');save();return true
}
// The profile, games and photos follow one partner at a time.
function swapPair(t){if(!t.mate)return;[t.pet,t.mate]=[t.mate,t.pet];tidyPlaces(t,t.pet);den(t,t.pet);reaction=null;finger=null}
// A garden find goes back to the garden, so it pays nothing.
const freeFee=p=>p.yard?0:8;
function setFree(p){
 let bag=carried(),i=bag.indexOf(p);if(i<0)return false;
 bag.splice(i,1);if(p.name)remind(p,now());leaveTree(p,now());state.coins+=freeFee(p);save();return true
}
// Nobody dies, and nobody leaves by itself after a long life. farewell is when it was first free to go. stays is when the player said that
// it may stay, which ends the reminders. It can still go at any time, from Profile, Bond and release.
const freeToGo=p=>!!p?.farewell&&!p.stays;
function growOld(t,p,n){
 if(lifeLeft(p,n)>0)return;
 if(!p.farewell){p.farewell=floor(n);thought(p,n,'I have had a wonderful life here. I can go or stay.','leaf');historyEvent(t,n,'leaf',(p.name||p.kind)+' may return to the wild whenever you like.')}
}
const grown=(p,n)=>stage(p,n)==='Adult';
// What a pair needs, in the order shown to the player.
function pairNeeds(t,c,n=now()){
 let a=t.pet,b=t.mate,low=k=>min(a[k],b[k]);
 return [[grown(a,n)&&grown(b,n),'Both are adults'],[!isElder(a,n)&&!isElder(b,n),'Neither is an elder'],[tuckedIn(t,n)||low('food')>=25&&low('drink')>=25,'Fed and watered'],
 [low('health')>=60&&comfort(t,c)>=60,'Healthy in a tidy tank'],[homeFits(a.kind,c,a)&&homeFits(b.kind,c,b),'The habitat suits them']]
}
const tuckedIn=(t,n=now())=>!!t.breakfast&&sleepAt(t.pet,n);
const courting=(t,c,n)=>!!t.mate&&!t.brood&&!t.young&&n>=(t.restAt||0)&&pairNeeds(t,c,n).every(a=>a[0]);
// Happy pairs court twice as fast. Each full bar is one chance of an egg.
// Only announce what happens in front of the player. The away report and the hint cover the rest.
function pairNews(at,s){if(now()-at<60000&&!watching&&!game&&!panel&&!document.hidden)notify(s)}
// One reading of a pair for the tank meter, the pair panel and the introduction. A pause always names what would end it.
function pairStatus(t,c,n=now()){
 let a=t.pet,b=t.mate,e=t.brood;
 if(e){
 return {egg:true,f:1,on:true,word:'Egg laid!',line:'An egg is waiting in the nest',tip:state.incubator?'Take it to the incubator to hatch it.':'It needs an incubator to hatch. It is safe here until then.'}
 }
 if(!b)return null;
 let all=courtTime(),f=min(1,(t.court||0)/all),pause=(word,tip)=>({f,on:false,word,line:'Paused  /  '+word,tip});
 if(t.young){let left=FAMILY-t.young.raise;return {f:t.young.raise/FAMILY,on:false,rest:true,baby:true,word:'Raising',line:left>0?'Raising a baby  /  '+shortWait(left):'The baby is ready to move out',tip:left>0?'They will try for another egg once it moves out.':'Make room in the carrier and it will move out.'}}
 if(n<(t.restAt||0))return {f:0,on:false,rest:true,word:'Resting',line:'Resting for '+shortWait(t.restAt-n),tip:'After an egg, the pair rests for a day.'};
 let young=[a,b].filter(p=>!grown(p,n)),old=[a,b].find(p=>isElder(p,n)),low=k=>a[k]<=b[k]?a:b;
 if(young.length){let p=young.reduce((x,y)=>(x.healthy||0)<=(y.healthy||0)?x:y),d=max(1,Math.ceil((120-(p.healthy||0))/24));return pause('Too young',petName(p)+' grows up after about '+d+' more good day'+(d===1?'':'s')+'.')}
 if(old)return pause('Too old',petName(old)+' is an elder and has stopped raising young.');
 let fed=tuckedIn(t,n);if(!fed&&low('drink').drink<25)return pause('Thirsty',petName(low('drink'))+(napping(a)?' will want a drink when it wakes.':' needs a drink. Open Care.'));
 if(!fed&&low('food').food<25)return pause('Hungry',petName(low('food'))+(napping(a)?' will want a meal when it wakes.':' needs a meal. Open Care.'));
 if(low('health').health<60)return pause('Unwell','Food, water and a clean home will help '+petName(low('health'))+'.');
 {let p=[a,b].find(q=>tempOff(q.kind,c,q)),off=p&&tempOff(p.kind,c,p);if(p&&species[p.kind][4]({...c,warm:needsHeat(p.kind)?99:-99}))return pause(off>0?'Too warm':'Too cold','It is '+c.deg+'°C. They need '+rangeText(p.kind,p)+'. Tap the thermometer.')}
 if(!homeFits(a.kind,c,a)||!homeFits(b.kind,c,b))return pause('Habitat','This home no longer suits them. Tap Fit to see why.');
 if(comfort(t,c)<60)return pause('Untidy',t.chores.length?'Clean the yellow markers in the tank.':'The tank is too muddy or stale. Give it time.');
 let fast=min(a.fun,b.fun)>=25;
 return {f,on:true,fast,word:floor(f*100)+'%',line:'Courtship '+floor(f*100)+'%  /  '+shortWait(max(0,all-(t.court||0))/(fast?2:1)),tip:fast?'Both are having fun. Twice as fast!':'Play with them to make it twice as fast.'}
}
function courtship(t,c,end,h){
 if(!courting(t,c,end))return;
 let a=t.pet,b=t.mate;t.court=min(COURT,round((t.court||0)+h*HR*(min(a.fun,b.fun)>=25?2:1)));
 if(t.court<courtTime())return;
 t.court=0;delete t.missed;
 if(Math.random()<eggChance(a,b)){
 t.brood={ms:firstPair()?round(BROOD*(1-FIRSTEGG/INCUBATE)):0,at:floor(end),child:{...childOf(a,b),kin:kinFor(a,b,end)}};state.nested=true;t.restAt=floor(end+REST);
 historyEvent(t,end,'shellEgg','The pair laid an egg!');for(let p of [a,b])thought(p,end,'We have an egg! Please look after it.','heart');
 pairNews(end,petName(a.gender==='Female'?a:b)+' laid an egg!')
 }else{
 t.missed=floor(end);historyEvent(t,end,'heart','The pair built a nest, but no egg this time. They will try again.');
 pairNews(end,'No egg this time. Trying again!')
 }
}
const youngName=b=>b.name||'The baby';
function bagYoung(b,n){
 uproot(b);delete b.raise;delete b.used;b.held=floor(n);if(!b.fresh)b.flown=true;(wildStock().carrier??=[]).push(b)
}
function freeYoung(t,n){
 let b=t.young;if(!b)return true;if(carrierFull())return false;
 delete t.young;bagYoung(b,n);thought(b,n,'I am off to find a home of my own!','leaf');
 for(let p of [t.pet,t.mate])if(p)thought(p,n,youngName(b)+' has moved out. How it has grown!','heart');
 historyEvent(t,n,'leaf',youngName(b)+' moved to the carrier.');return true
}
function learnHabit(t,b,n){
 let list=[t.pet,t.mate].filter(Boolean),fresh=list.filter(p=>habitNo(p)!==habitNo(b)),p=any(fresh.length?fresh:list);
 b.learnt=habitNo(p);b.taught=p.name||p.kind;
 thought(b,n,b.taught+' taught me a habit: '+habitOf(b).toLowerCase()+'.','heart');thought(p,n,youngName(b)+' copies everything I do!','heart')
}
function raise(t,c,end,h){
 let b=t.young,left=FAMILY-b.raise,on=min(h,left/HR);
 Object.assign(b,{food:100,drink:100,fun:100,energy:100,health:100,low:0,glum:0});
 if(on>0){
  b.raise=min(FAMILY,round(b.raise+on*HR));
  let cosy=comfort(t,c);if(!tempOff(b.kind,c,b)){goodTime(b,on,cosy);if(cosy>=70)b.good+=on}
  if(b.learnt==null&&b.raise>=DAY)learnHabit(t,b,floor(end));
  entry(b)
 }
 if(b.raise>=FAMILY&&freeYoung(t,floor(end)))pairNews(end,youngName(b)+' moved to the carrier')
}
function meetPair(t){if(!t?.introduce||!t.mate||!t.pet.name)return false;t.introduce=false;show('paired');fanfare('pair');save();return true}
function openPair(t=tank()){if(t?.brood)return show('newegg');if(!t?.pet)return notify('No resident yet');delete t.missed;show('pair')}
function moveIn(t,p){
 let i=state.tanks.indexOf(t);if(!settle(t,p))return notify('Check the habitat first');
 changeView('home',i);fx('win');if(t.side?.pet===p){if(!p.name){p.name=freshName(p);entry(p);save()}show('neighbours');return notify(p.name+' moved in next door!')}if(t.shoal?.includes(p)){if(!p.name){p.name=freshName(p);entry(p);save()}if(!state.wild?.shoal)openShoal();return notify(p.name+' joined the shoal!')}if(!p.name)show('pet');else if(!meetPair(t))notify(p.name+' moved in!')
}
function pairScene(p,m,y,happy){
 let x=X-85;frame(x,y,170,66,'t','n','v');if(isFish(p.kind)){ctx.save();ctx.beginPath();ctx.rect(x+3,y+4,164,58);ctx.clip();riverScene(x+3,y+4,164,58,p.moonlit&&m?.moonlit,p.kind);ctx.restore()}else{box(x+3,y+4,164,58,'u');for(let i=0;i<13;i++)oval(x+13+i*12,y+49,8,7+i%3*3,i%2?'t':'v');rect(x+3,y+50,164,11,'l');rect(x+3,y+50,164,2,'m')}
 petSprite(p,X-38,y+32+sin(T*2),2);if(m){petSprite(m,X+38,y+32+cos(T*2),2,true);spr('heart',X,y+24+round(sin(T*3)*2),happy?2:1,false,happy?{}:paleHeart)}
 else{spr(idOf(p),X+38,y+32,2,true,Object.fromEntries(keys(P).map(q=>[q,'t'])));txt('?',X+38,y+24,'w','center',2)}
 for(let [a,d] of [[p,-1],[m,1]])if(a){let s=a.name||within(kindOf(a),a.kind,76);box(X+d*40-floor(tw(s)/2)-3,y+52,tw(s)+6,11,'n');txt(s,X+d*40,y+54,'w')}
}
// The search for a partner: what goes in the trap, where it goes, and who will come.
function seekCard(t,q,z,out,v){
 let p=t.pet,x=X-85,other=p.gender==='Male'?'female':'male',wet=isFish(p.kind);
 frame(x,v,170,114,'w','d','g');
 if(out){spr(kitOf(z)[1],x+22,v+24,2);let what=kitName(z.trap,z.spot).replace('rod','line');textBlock(z.ready?'Your '+what+' at the '+sites[z.spot][0].toLowerCase()+' is ready. Go and see who came!':'The '+what+' is out at the '+sites[z.spot][0].toLowerCase()+' with '+(wet?'water':'bedding')+' from '+petName(p)+'.',x+44,v+8,120,'b','left',11);
 if(!z.ready){txt('Out for  '+trapClock(z),X,v+58,'j');trapBar(z,x+12,v+72,146,18);txt(trapMood(z),X,v+97,'c')}return}
 frame(x+5,v+6,36,34,'l','j','m');spr(wet?'jarOfWater':'nest',x+23,v+(wet?26:27));spr('heart',x+23,v+14+round(sin(T*3)));
 textBlock(wet?'Pour in a jar of water from '+petName(p)+' where you fish, and only a grown '+other+' will come.':'Put some of '+petName(p)+(/s$/i.test(petName(p))?"'":"'s")+' bedding in a trap, and only a grown '+other+' will come.',x+47,v+7,119,'b','left',10);
 [[sites[q.spot][1],'At the '+sites[q.spot][0].toLowerCase()],[q.trap<0?wet?'fishingRod':'basketTrap':kitAt(q.trap,q.spot)[1],q.trap<0?wet?'You need a fishing rod first':'You need a trap first':kitAt(q.trap,q.spot)[0]+', no bait needed'],['tick',q.sure?'Sure to work in ten minutes':fullRate(SEEK)+'% chance in 3 hours']].forEach(([icon,line],i)=>{let u=v+46+i*21;frame(x+5,u,160,20,'#e1f3bc','j','m');spr(icon,x+17,u+10);txt(line,x+30,u+6,'b','left')});
}
// Eels and beadlet anemones never pair. This says why, and what a player can do for them instead.
// Why each of these is happy alone: the first line, an icon, a heading, the story and what to call one.
const lonerFacts={
 Eel:[' will not look for a partner here. No eel ever does in a tank.','map','The longest journey','One day a grown eel leaves its river and swims 5,000 km or more to the Sargasso Sea. Its young drift back on the current. Nobody has ever seen eels breed there.','eel'],
 'American eel':[' will not look for a partner here. No eel ever does in a tank.','map','The longest journey','One day a grown eel leaves its river for the Sargasso Sea. One with a tag swam 2,400 km to get there. Its young drift back on the current.','eel'],
 'Japanese eel':[' will not look for a partner here. Out in the wild it is a long trip.','map','By the new moon','One day a grown eel leaves its river for the warm sea west of the Mariana Islands. It breeds just before a new moon, and its young drift back.','eel'],
 'Longfin eel':[' will not look for a partner here. No longfin ever does in a tank.','map','A secret place','Once in its life, a grown longfin leaves New Zealand and swims for months into the warm Pacific. Nobody has found the place where it breeds.','eel'],
 'Beadlet anemone':[' does not need a partner. An anemone can raise a family all alone.','mussels','Puffed out like bubbles','Its young grow inside it. One day it puffs them out into the water, already tiny anemones, and each one finds a rock of its own. That only happens in the wild.','anemone'],
 Starfish:[' does not need a partner. Starfish never raise a family together.','drop','Adrift on the open sea','Starfish let their eggs go into the sea. The tiny young drift about for three weeks or so, and then settle down among the mussels. No tank is big enough for that.','starfish'],
 'Snakelocks anemone':[' does not need a partner. One anemone can turn into two.','mussels','Split down the middle','When it is big enough, it can pull itself in half. It takes up to two hours. Then there are two snakelocks, side by side. That only happens in the wild.','anemone'],
 'Dahlia anemone':[' does not need a partner. It is happy on its own.','drop','Afloat in the spring','In spring, out in the sea, dahlias let their tiny young go into the water. They drift for a while, then settle on a rock and stay there. No tank is big enough for that.','anemone'],
 'Starlet anemone':[' does not need a partner. One anemone can turn into two.','mussels','Two from one','Sometimes it pinches itself in two, and each half grows the part that is missing. So a whole crowd can start with just one. That only happens in the wild.','anemone'],
 'Cushion star':[' does not need a partner. Starfish never raise a family together.','rock','Eggs under a stone','Cushion stars stick their eggs to the underside of a stone. The young do not drift away. They hatch as tiny stars, and walk off. That only happens in the wild.','starfish'],
 'Ochre star':[' does not need a partner. Starfish never raise a family together.','drop','Adrift on the open sea','Ochre stars let their eggs go into the sea. The tiny young drift about for weeks, and then settle down on the shore. No tank is big enough for that.','starfish'],
 'Sunflower star':[' does not need a partner. Starfish never raise a family together.','drop','Adrift on the open sea','Sunflower stars let their eggs go into the sea. The tiny young drift about for weeks. When they settle, they have just five arms. Scientists now raise some by hand.','starfish']
};
function lonerView(t,p){
 let y=modalBox(331,'Happy alone'),x=X-85,who=petName(p),sea=isSea(p.kind),[line,icon,title,story,word]=lonerFacts[idOf(p)]||lonerFacts[p.kind];
 frame(x,y,170,70,'t','n','v');ctx.save();ctx.beginPath();ctx.rect(x+3,y+4,164,62);ctx.clip();riverScene(x+3,y+4,164,62,p.moonlit,p.kind);if(sea)fishArt(p,X,y+44,2,false);else petSprite(p,X+round(sin(T*.5)*26),y+33+round(sin(T*1.3)*3),2,cos(T*.5)<0);ctx.restore();
 let v=y+78;v+=textBlock(who+line,X,v,164,'b')*11+7;
 frame(x,v,170,92,'#dff0f2','s','w');spr(icon,x+18,v+21,1);txt(title,X+12,v+8,'z');textBlock(story,X,v+34,158,'b','center',11);v+=99;
 textBlock('Raise '+who+' well, then set it free. Every '+word+' in the reserve helps your story.',X,v,164,'j');
 btn('Real facts',x,y+261,55,27,()=>openRed(idOf(p),'pair'),'gold');btn('To carrier',x+57,y+261,57,27,()=>moveOut(t,p),'gold');btn('Done',x+116,y+261,54,27,dismiss,'green')
}
function pairView(){
 let t=tank(),p=t?.pet;if(!p)return dismiss();if(isLoner(p.kind))return lonerView(t,p);
 let m=t.mate,y=modalBox(344,m?'A happy pair':'Find a partner'),c=stats(t),n=now(),other=p.gender==='Male'?'Female':'Male',low=lowName(kindOf(p));
 let x=X-85,s=pairStatus(t,c,n);
 pairScene(p,m,y,m&&(s.on||s.egg));
 if(!m){
 textBlock(s?s.line+'. '+s.tip:'A '+other.toLowerCase()+' '+low+' could live here too. Adult pairs may lay an egg, and young take after both.',X,y+74,164,'b');
 let list=suitors(t),z=state.wild?.set,out=z&&z.pair===p.seed,plan=!list.length&&seekPlan(t),d=max(1,Math.ceil((120-(p.healthy||0))/24));
 if(!list.length&&(plan||out))seekCard(t,plan,z,out,y+110);
 else if(!list.length&&!s&&!mythic(p.kind)&&!grown(p,n))textBlock(petName(p)+' grows up after about '+d+' more good day'+(d===1?'':'s')+'. Then you can look for a partner.',X,y+126,160,'j');
 else if(!list.length&&!s&&isElder(p,n))textBlock(petName(p)+' is an elder now, and happy with its own company.',X,y+126,160,'j');
 else if(!list.length){let at=spotsFor(kinds.indexOf(p.kind)).filter(s=>!spotShut(s,openAreas())).map(s=>sites[s][0]);textBlock('No '+other.toLowerCase()+' '+low+' yet. '+(farHome(p.kind)?'Once you have met everybody from the '+tripPlaces[farHome(p.kind)].name.toLowerCase()+', Juniper looks for a match.':mythic(p.kind)?'Follow its story again and the next to visit may be the one.':'Look in: '+(at.join(', ')||'areas you have not opened')+'.'),X,y+126,160,'j')}
 list.slice(0,3).forEach(([a,from,b],i)=>{
 let v=y+118+i*36;frame(x,v,170,34,'w','d','g');petSprite(a,X-67,v+16,1,false,{},false);txt(a.name||within(kindOf(a),a.kind,88),X-51,v+6,'b','left');starRow(a,X-34,v+23);txt('In '+from,X-8,v+20,'c','left');
 btn('Pair',X+45,v+5,37,24,()=>{
 if(!eggFits(t,p.kind))return notify('Restore the habitat first');
 if(b&&!pickUp(b,a))return notify('Make room in the carrier first');
 let i=state.current;if(settle(t,a)){state.current=i;fx('win');if(!a.name)show('pet');else if(!meetPair(t))show('pair')}
 },'green');hits.at(-1).label='Pair with '+(a.name||a.kind)+' '+(i+1)
 });
 btn('To carrier',x,y+232,84,25,()=>moveOut(t,p),'gold','carrier');btn('How it works',X+1,y+232,84,25,()=>openBreeding('pair'),'gold');
 if(z&&(plan||out))btn(z.ready?'Check your trap':'Watch your trap',x,y+262,112,30,openForest,'green','basketTrap');
 else if(plan&&plan.trap<0)btn('Get a trap',x,y+262,112,30,()=>show('outfit'),'green','basketTrap');
 else if(plan)btn(plan.trap===FISHTRAP?shoreSpot(plan.spot)?'Lower the net':'Cast the line':'Set the trap',x,y+262,112,30,()=>{if(setSeek(t)){trapDrop=T;fx(plan.trap===FISHTRAP?'cast':'trap');show('forest')}},'green','heart');
 else btn('Wildlife map',x,y+262,112,30,()=>show('wild'),'green','leaf');
 btn('Done',X+31,y+262,54,30,dismiss,'gold');return
 }
 txt(s.line,X,y+74,s.on?'j':s.rest?'b':'r');
 rect(X-70,y+87,140,8,'b');rect(X-69,y+88,138,6,'p');rect(X-69,y+88,round(138*s.f),6,s.egg?'g':s.baby?'m':s.on?'r':'C');
 pairNeeds(t,c,n).forEach(([ok,s],i)=>{let v=y+102+i*17;frame(x,v,170,16,ok?'#e1f3bc':'w',ok?'j':'d',ok?'m':'g');if(ok)spr('tick',X-74,v+8);else txt('-',X-74,v+4,'r');txt(s,X-62,v+4,'b','left')});
 txt('Egg chance '+round(eggChance(p,m)*100)+'%  /  Moonlit '+max(1,round(moonOdds(p,m)*100))+'%',X,y+194,'j');hit('About Moonlit',X-85,y+189,170,16,()=>openMoon());
 textBlock(s.tip,X,y+206,168,'c','center',10);
 ['Female','Male'].forEach((g,i)=>btn('Move '+g.toLowerCase()+' out',X-85+i*86,y+229,84,26,()=>moveOut(t,p.gender===g?p:m),'gold'));
 btn(t.young?'Baby':'How it works',x,y+260,68,30,()=>t.young?openYoung(t):openBreeding('pair'),t.young?'green':'gold');btn('Together',x+69,y+260,58,30,()=>openDuo(p.kind),'green');btn('Done',x+128,y+260,42,30,dismiss);
 let level=palLevel(p,m);box(X-39,y+5,78,12,'n');for(let j=0;j<3;j++)rect(X-35+j*5,y+9,3,3,j<=level?'o':'B');txt(palNames[level],X+7,y+7,'w');hit('Their friendship',X-41,y+3,82,18,()=>openDuo(p.kind))
}
function hoursOf(ms){let h=round(ms/HR);return h+(h===1?' hour':' hours')}
// Shown once when two critters start sharing a tank.
function pairedView(){
 let t=tank(),p=t?.pet,m=t?.mate;if(!p||!m)return dismiss();
 let y=modalBox(344,'They\'re a pair!'),s=pairStatus(t,stats(t)),x=X-85;pairScene(p,m,y,true);
 textBlock(petName(p)+' and '+petName(m)+' share a home now. They will grow closer, and may raise a family.',X,y+73,166,'b','center',10);
 [['heart','Courtship takes '+hoursOf(courtTime())+', or '+round(courtTime()/HR/2)+' while both are having fun.'],
 ['shellEgg',firstPair()?'Your first pair are sure to lay an egg. Later pairs may need a few tries.':'Then there is a '+round(eggOdds(p,m)*100)+'% chance of an egg. If not, they try again.'],
 ['incubator',(state.incubator?'You hatch it in the incubator. ':'It hatches in an incubator, for '+cupCosts[0]+' coins. ')+(firstPair()?'This first one needs just an hour of good care.':'That takes '+hoursOf(INCUBATE)+' of good care.')]].forEach(([icon,line],i)=>{
 let v=y+107+i*36;frame(x,v,170,35,'w','d','g');spr(icon,x+16,v+17,icon==='incubator'?1:2);let n=wrap(line,132).length;textBlock(line,x+32,v+18-n*5,132,'b','left',10)
 });
 let good=s.on||s.rest,v=y+217;frame(x,v,170,37,good?'#e1f3bc':'#ffe0b0',good?'j':'e',good?'m':'g');
 txt(s.egg?s.line:s.on?'Courtship has begun!':s.rest?s.line:'Before they start',X,v+4,good?'j':'c');textBlock(s.tip,X,v+15,164,'b','center',10);
 btn('How it works',x,y+260,84,30,()=>openBreeding('paired'),'gold');btn('Lovely!',X+1,y+260,84,30,dismiss,'green','heart')
}
let breedingBack='book';
function openBreeding(from){breedingBack=from;show('breeding')}
function breedingView(){
 let y=modalBox(344,'Raising a family'),x=X-85,wet=isFish((breedingBack==='incubator'?state.incubator?.eggs[cupID]?.child:tank()?.pet)?.kind);
 [['paw','Pair up','A male and a female of the same kind can share a tank. Tap an adult to begin.'],
 ['heart','Courtship','It takes '+hoursOf(COURT)+', or '+round(COURT/HR/2)+' while both are having fun. Hunger, illness or mess pauses it.'],
 ['shellEgg','The egg','High Fertility makes one more likely. If there is none, they try again. Your first is certain.'],
 ['incubator','The incubator'+(state.incubator?'':'  /  '+cupCosts[0]+' coins'),'It hatches in '+hoursOf(INCUBATE)+(wet?' of warmth and fresh water. Three fans':' of the right warmth and mist. Three turns')+' lift its weakest trait.'],
 ['star','The baby','It takes after both parents. Moonlit parents have more Moonlit young.']].forEach(([icon,name,line],i)=>{
 let v=y+i*48;frame(x,v,170,47,'w','d','g');spr(icon,x+16,v+23,icon==='incubator'?1:2);txt(name,x+32,v+4,'j','left');textBlock(line,x+32,v+15,133,'b','left',10)
 });
 txt('Babies grow up in about 5 good days,',X,y+245,'c');txt('the first 36 hours with their parents.',X,y+256,'c');
 btn('Back',x,y+271,170,30,()=>{if(breedingBack==='book')tab=2;show(breedingBack)})
}
function moveOut(t,p){
 if(carrierFull())return notify('The carrier is full');
 if(!p.name)return show('pet');
 if(!t.mate&&t.young&&carried().length+2>CARRIER)return notify('Make room for the baby too');
 if(pickUp(t,p)){notify(p.name+' is in the carrier');if(t.pet)show('pair');else openCritter(p,1)}
}
function farewellView(){
 let t=tank(),p=t?.pet;if(!p?.farewell)return dismiss();
 let y=modalBox(317,'Ready when you are'),n=now(),days=max(0,floor((n-p.born)/DAY));
 forestBanner(y,0,null);petSprite(p,X-26+round(sin(T*.5)*10),y+62-abs(round(sin(T*3)*2)),2,false,{},false);
 textBlock((p.name||p.kind)+' has had a long, happy life here. It can go back to the wild, or stay with you for as long as you like.',X,y+92,160,'b');
 frame(X-85,y+130,170,58,'w','d','g');txt(days+(days===1?' day':' days')+' together  /  '+(p.feeds+(p.grazed||0))+' meals',X,y+138,'j');txt(bondLevel(p.bond)+'  /  '+p.awards.length+(p.awards.length===1?' ribbon':' ribbons'),X,y+152,'b');txt('Leaves a '+(relics[p.kind]||'Leaf print').toLowerCase()+' and 60 coins',X,y+168,'c');
 txt('Later: Profile, then Bond and release',X,y+197,'c');
 btn('Say goodbye',X-85,y+213,170,31,()=>{let q=noticeFor(p.kind);if(q&&!noticeDone(q)&&!countsFor(t,p))return show('letgo');releaseResident(t,p)},'green','leaf');
 btn('Let it stay',X-85,y+249,170,25,()=>{p.stays=floor(now());save();dismiss();notify(petName(p)+' is happy to stay')},'gold','heart')
}
// The first time that anybody is free to go. Nobody has to, so this says what it does and where to find it.
const someoneFree=(n=now())=>state.tanks.flatMap((t,i)=>t.gone?[]:residents(t).filter(p=>p.name&&!leaving(p)&&canLeave(p,n)).map(p=>({t,i,p})))[0],goReady=()=>settledIn()&&!practice&&!state.friends?.length&&!!someoneFree();
function readyNewsView(){
 let a=someoneFree(),who=a?petName(a.p):'A grown critter',y=modalBox(330,within(who+' is all grown up','All grown up',138)),x=X-85;
 forestBanner(y,0,null);if(a)petSprite(a.p,X-26+round(sin(stillT()*.5)*10),y+62,2,false,{},false);
 textBlock('You can now return it to the wild, whenever you are ready. Or keep it for as long as you like.',X,y+91,164,'b');
 helpRows(y+127,[['leaf','How to do it','Open Profile, tap Bond and release, then Release.'],['gem','It leaves a gift','A keepsake, 60 coins and a place for somebody new.'],['graphIcon','It helps its kind','See how they do over time, on a graph at the reserve.']]);
 btn(a?'Show me where':'Done',x,y+261,98,28,()=>{if(!a)return dismiss();state.current=a.i;scene='home';if(leadShoal(a.t,a.p))show('diary')},'green','leaf');btn('Not now',x+100,y+261,70,28,()=>hasBack()?goBack():dismiss(),'gold')
}
// ---------- The nature reserve. Six corners of one landscape recover as their notices fill.
let noticeID='frog',redID='Frog',redFrom='',doneID='frog';
