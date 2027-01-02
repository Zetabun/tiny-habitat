// Good neighbours: two species that get along can share one tank.
// t.pet, t.mate and t.shoal stay the family in front, as everywhere else. t.side holds whoever lives beside them, as {pet} or as a whole family
// with the same fields, and the two change places with swapSide. Only one of the two may be a family, and only the one in front can have an egg.
// residents(t) lists everybody. Only pairings that are true in the wild are here, each with its source in docs/HISTORY.md.
const neighbourly=[
 ['Snail','Woodlouse','Both dine on fallen leaves. Together they help turn a whole wood\'s worth into soil.'],
 ['Woodlouse','Earthworm','Woodlice chew up fallen leaves on top. Earthworms pull them under and carry on.'],
 ['Snail','Earthworm','One eats leaves above the ground, and the other below it. Nobody is in the way.'],
 ['Stag beetle','Woodlouse','A rotting log is home to both. The beetle grub eats the wood, and woodlice shelter under the bark.'],
 ['Ladybird','Butterfly','A patch of nettles suits both. Ladybirds hunt aphids there, and some butterflies lay their eggs.'],
 ['Minnow','Bullhead','Both love a clean, stony stream. Minnows swim up above, and the bullhead keeps to the bed.']
];
const duoOf=q=>q.slice(0,2),bothMet=q=>duoOf(q).every(k=>state.known.includes(k));
const SIDEKEYS=['mate','shoal','court','restAt','missed','introduce','closer'],
 goodPair=(a,b)=>neighbourly.findIndex(q=>a!==b&&q.includes(a)&&q.includes(b)),
 friendsOf=k=>neighbourly.flatMap(q=>q[0]===k?[q[1]]:q[1]===k?[q[0]]:[]),
 sideBusy=t=>!!(t?.side?.mate||t?.side?.shoal?.length),
 // The tank as the neighbour sees it. Everything that draws or moves a resident takes one of these views.
 sideView=t=>({...t,mate:null,shoal:null,young:null,brood:null,...t.side,host:t,apart:true,mixed:true,side:null}),
 viewsOf=t=>!t?.pet?[]:[t,...(t.mate?[partnerView(t)]:[]),...(t.side?[sideView(t)].flatMap(v=>v.mate?[v,partnerView(v)]:[v]):[])],
 viewFor=(t,p)=>viewsOf(t).find(v=>v.pet===p)||null;
const goodBook=()=>state.good??={},pairName=q=>q[0]+' & '+lowName(q[1]);
// A neighbour needs the right home as much as anybody, and two families would be too many for one tank.
const canLodge=(t,p)=>introOpen('neighbours')&&!!t?.pet?.name&&!t.side&&!t.egg&&!t.nursery&&!t.gone&&goodPair(t.pet.kind,p.kind)>=0;
// Somebody in the carrier may belong with the neighbour instead of the one in front.
function sideMatch(t,p){
 if(!t?.side||sideBusy(t)||t.mate||t.shoal||t.young||t.brood||t.egg||t.gone)return false;
 let v={...t,pet:t.side.pet,side:{pet:t.pet}};return canPair(v,p)||canJoin(v,p)
}
function lodge(t,p,n){
 let k=goodPair(t.pet.kind,p.kind),q=neighbourly[k];t.side={pet:p};routine(t,p);entry(p);
 thought(p,n,'I live next to '+petName(t.pet)+' now. What a nice neighbour!','heart');thought(t.pet,n,'We have a new neighbour. Hello there!','heart');
 if(!goodBook()[q[0]]?.includes(q[1])){(goodBook()[q[0]]??=[]).push(q[1]);gain('neighbour')}
}
// The neighbour and the family in front change places. An egg or a baby needs its parents to stay where they are.
function swapSide(t){
 if(!t?.side)return false;if(t.young||t.brood){notify(t.brood?'The pair are guarding an egg':'The parents are busy with their baby');return false}
 let s=t.side,f={pet:t.pet};for(let k of SIDEKEYS){if(t[k]!=null)f[k]=t[k];delete t[k];if(s[k]!=null)t[k]=s[k]}
 t.pet=s.pet;t.side=f;tidyPlaces(t,t.pet);den(t,t.pet);reaction=null;finger=null;return true
}
// Somebody from the neighbour's side leaves. What is left of a pair or a shoal closes up, just as it does in front.
function leaveSide(t,p){
 let s=t.side;if(!sideFolk(t).includes(p))return false;
 if(s.shoal?.includes(p)){s.shoal=s.shoal.filter(a=>a!==p);if(!s.shoal.length)delete s.shoal;return true}
 let rest=s.mate&&s.mate!==p?s.mate:s.pet!==p?s.pet:s.shoal?.shift();for(let k of SIDEKEYS)if(k!=='shoal')delete s[k];
 if(!s.shoal?.length)delete s.shoal;if(rest)s.pet=rest;else delete t.side;return true
}
// Nobody in a shared tank stands on anybody else. Everyone keeps clear of those before them in viewsOf, and whoever is up keeps clear of every sleeper.
function makeRoom(t,m,close){
 let h=rootOf(t),p=t.pet;if(!h.side||isFish(p.kind)||m.under||m.dining||m.duo||game||actionUntil>now())return m;
 let A=area(h),all=viewsOf(h),me=all.findIndex(v=>v.pet===p),nap=sleepAt(p,now());
 for(let [i,v] of all.entries()){
  let naps=sleepAt(v.pet,now());if(v.pet===p||v.pet.kind===p.kind||(nap?i>me||!naps:i>me&&!naps))continue;
  let a=motion(v,close);if(a.under)continue;
  // Round it in front, or behind when it lies near the front of the tank.
  let way=a.y<A.top+A.h-32?1:-1,u=(m.x-a.x)/28,w=(m.y-a.y+way*3)/17,r=max(.01,Math.hypot(u,w));
  if(r<1){m.x=round(clamp(a.x+u/r*28,A.l+12,A.l+A.w-12));m.y=round(clamp(a.y+w/r*17-way*3,A.top+11,A.top+A.h-9))}
 }
 return m
}
// The next one in the same tank comes to the front. Everybody has a turn, in an order that does not change as they move.
function nextFront(t){let all=residents(t).sort((a,b)=>a.seed-b.seed||a.born-b.born),p=all[(all.indexOf(t.pet)+1)%all.length];if(leadShoal(t,p))save()}
// ---- Meals. When one is asleep and the other awake, the sleeper's share is kept for its first waking moment. later: how full food and drink will leave it.
function keepShare(p,food,drink,more=false){let [a,b]=p.later||[0,0];p.later=[round(more?min(100,max(a,p.food)+food):max(a,food)),round(max(b,drink))]}
function wakeMeal(t,p,end){
 let [food,drink]=p.later;delete p.later;p.food=max(p.food,food);p.drink=max(p.drink,drink);p.low=0;
 if(food){p.lastMeal=floor(end);recordMeal(t,p);thought(p,end,'My share was waiting for me when I woke up!','food')}bondGain(p,1)
}
const validShare=p=>p.later==null||Array.isArray(p.later)&&p.later.length===2&&p.later.every(x=>Number.isInteger(x)&&x>=0&&x<=100);
function validSide(s,p,alone,wet){
 if(s==null)return true;if(typeof s!=='object'||!p||!s.pet||goodPair(p.kind,s.pet.kind)<0||s.pet.held!=null||!alone(s.pet))return false;
 const nat=x=>x==null||Number.isSafeInteger(x)&&x>=0;
 return (s.mate==null||sameKind(s.mate,s.pet)&&s.mate.held==null&&alone(s.mate))&&validShoal(s.shoal,s.pet,alone)&&(!s.shoal||!!wet)&&['court','restAt','missed','closer'].every(k=>nat(s[k]))&&(s.introduce==null||typeof s.introduce==='boolean')
}
function validGood(s){
 return (s.good==null||typeof s.good==='object'&&!Array.isArray(s.good)&&Object.entries(s.good).every(([a,l])=>Array.isArray(l)&&l.every(b=>neighbourly.some(q=>q[0]===a&&q[1]===b))))&&s.tanks.every(t=>[...residents(t),...residents(t.gone)].every(validShare))
}
// ---- When it opens: both species of a pairing have been met, and there is a second bay or more.
const goodReady=()=>settledIn()&&!practice&&state.slots>1&&state.known.length>4&&neighbourly.some(q=>bothMet(q)),
 goodDone=q=>!!state.good?.[q[0]]?.includes(q[1]),goodCount=()=>neighbourly.filter(goodDone).length,
 goodShut=()=>introOpen('neighbours')?'':'Needs 5 species, two that get along';
// A critter in the carrier could move in next to somebody.
const lodgeTip=()=>{
 if(!introOpen('neighbours')||goodCount())return [];
 for(let p of carried())for(let t of state.tanks)if(canLodge(t,p)&&eggFits(t,p.kind))return [[(p.name||oneKind(p.kind).replace('a','A'))+' could live with '+petName(t.pet)+'. Tap here to see.',()=>{openCritter(p,1);homeBay=state.tanks.indexOf(t)}]];
 return []
};
const sideTip=t=>{let p=t?.side?.pet;return p&&!homeFits(p.kind,stats(t),p)?[[petName(p)+', the neighbour, is missing something. Tap here to see what.',()=>openNeighbours(t)]]:p&&t.side.mate&&!t.young&&!t.brood&&[p,t.side.mate].every(a=>a.name&&grown(a,now())&&!isElder(a,now())&&!isLoner(a.kind))?[['Pairs only have eggs at the front. Tap here to bring '+petName(p)+' forward.',()=>{if(swapSide(t)){save();notify(petName(t.pet)+' is in front now')}}]]:[]};
// ---- Pages.
function openNeighbours(t=tank()){if(!t?.side)return openGood();show('neighbours')}
function openGood(){goodPick=max(0,neighbourly.findIndex(q=>goodPick<0&&!goodDone(q)&&bothMet(q)));show('goodlist')}
let goodPick=-1;
// Two animals in a little scene of their own.
function neighbourScene(x,y,a,b,w=170,h=58){
 let wet=isFish(a.kind);frame(x,y,w,h,'t','n','v');ctx.save();ctx.beginPath();ctx.rect(x+3,y+3,w-6,h-6);ctx.clip();
 if(wet)riverScene(x+3,y+3,w-6,h-6,false,a.kind);else{rect(x,y,w,h,'u');for(let i=0;i<w/13;i++)oval(x+8+i*13,y+h-14,8,6+i%3*3,i%2?'t':'v');rect(x,y+h-16,w,16,'l');rect(x,y+h-16,w,2,'m');spr('grass',x+12,y+h-10);spr('leaves',x+round(w/2),y+h-9);spr('grass',x+w-12,y+h-10)}
 [a,b].forEach((p,i)=>{let [,t]=spriteSize(p),low=wet?floats(p)?y+20:y+h-9-t:y+h-8-t,nap=p.born!=null&&p.name?sleepAt(p,now()):false;if(!wet&&!floats(p))oval(round(x+w*(.28+i*.44)),y+h-8,round(spriteSize(p)[0]*.9),3,'#12232e55');petSprite(p,round(x+w*(.28+i*.44)),round(low+(nap?0:sin(T*2+i*2)*1.5)),2,!!i,{},nap)});
 ctx.restore()
}
function neighboursView(){
 let t=tank();if(!t?.side)return dismiss();
 let a=t.pet,b=t.side.pet,q=neighbourly[goodPair(a.kind,b.kind)],c=stats(t),x=X-85,needs=eggNeeds(b.kind,c),ok=([,n,goal,low])=>low?n<=goal:n>=goal,y=modalBox(241+needs.length*17,'Good neighbours');
 neighbourScene(x,y,a,b);
 txt(cut(petName(a),80),x+42,y+62,'j');txt(cut(petName(b),80),x+128,y+62,'j');txt('In front',x+42,y+74,'c');txt(t.side.shoal?'With its shoal':t.side.mate?'With its partner':'Next door',x+128,y+74,'c');
 textBlock(q[2],X,y+89,164,'b');let v=y+126;txt('What '+cut(petName(b),60)+' needs here',X,v,'j');v+=12;
 needs.forEach((r,i)=>{let [label,n,goal,low]=r,good=ok(r);frame(x,v+i*17,170,16,good?'#e1f3bc':'w',good?'j':'d',good?'m':'g');txt(label,x+9,v+4+i*17,'b','left');txt(n+' / '+(low?'max ':'')+goal+needUnit(label),x+161,v+4+i*17,good?'j':'c','right')});
 v+=needs.length*17+5;btn('To front',x,v,55,26,()=>{if(swapSide(t)){save();chime(700);notify(petName(t.pet)+' is in front now')}},'green');
 btn('Carrier',x+57,v,55,26,()=>{if(carrierFull())return notify('The carrier is full');if(pickUp(t,b)){notify(petName(b)+' is in the carrier');if(!t.side)dismiss()}},'gold');
 btn('All '+neighbourly.length,x+114,v,56,26,openGood,'gold');hits.at(-1).label='All good neighbours';btn('Done',x,v+30,170,26,dismiss,'gold')
}
function goodView(){
 let x=X-85,y=modalBox(313,'Good neighbours');goodPick=clamp(goodPick,0,neighbourly.length-1);
 txt(goodCount()+' of '+neighbourly.length+' have shared a tank',X,y+1,'c');
 neighbourly.forEach((q,i)=>{
  let v=y+14+i*31,on=i===goodPick,done=goodDone(q),known=duoOf(q).map(k=>state.known.includes(k));frame(x,v,170,30,on?'y':done?'#e1f3bc':'w',on?'j':'d',on?'m':'g');
  duoOf(q).forEach((k,j)=>{let [w]=spriteSize({kind:k}),s=w>21?.75:1;ctx.save();ctx.beginPath();ctx.rect(x+3+j*26,v+2,26,26);ctx.clip();if(known[j])fine(2,()=>petSprite({kind:k,coat:0,seed:1},x+16+j*26,v+15,s,!!j,{},false));else txt('?',x+16+j*26,v+11,'c');ctx.restore()});
  let all=known.every(Boolean);txt(all?within(pairName(q),q[0]+' and friend',110):known.some(Boolean)?q[known.indexOf(true)]+' and...':'Not met yet',x+58,v+6,'b','left');txt(done?'Have lived together':all?'Ready to try':'Meet them both first',x+58,v+18,done?'j':'c','left');if(done)spr('tick',x+160,v+15);
  hit(all?pairName(q):'Good neighbours '+(i+1),x,v,170,30,()=>{goodPick=i;chime(560)})
 });
 let q=neighbourly[goodPick],all=bothMet(q),v=y+14+neighbourly.length*31+5;
 textBlock(all?q[2]:'You will read about these two once you have met them both.',X,v,166,'b');
 btn('How it works',x,v+39,112,27,()=>show('goodhelp'),'green','book');btn('Done',x+114,v+39,56,27,()=>hasBack()?goBack():dismiss(),'gold')
}
const goodRows=()=>[['heart','Only some get along','Six pairings, all true in the wild. The list shows them.'],['leaf','One home for both','The tank has to suit them both. You can check.'],['food','One meal, two plates','Is one asleep? Its share is kept until it wakes.'],['paw','Tap to swap','Tap one to bring it forward. Only a pair in front has eggs.']];
function goodHelpView(){let y=modalBox(249,'How sharing works');helpRows(y,goodRows());btn('Done',X-85,y+178,170,28,()=>hasBack()?goBack():dismiss(),'green')}
// Two lines at most, as the list starts right below.
const duoLine=q=>'Some species can share a tank, like '+pairName(q)+'.';
function goodNewsView(){
 let y=modalBox(327,'Good neighbours'),x=X-85,q=neighbourly.find(q=>bothMet(q))||neighbourly[0];
 neighbourScene(x,y,...duoOf(q).map((k,i)=>({kind:k,coat:0,seed:3+i})));textBlock(duoLine(q),X,y+65,164,'b');
 helpRows(y+91,goodRows().slice(0,3));textBlock('Catch one, then tap Home on its page and pick the tank of its neighbour.',X,y+222,164,'j');
 btn('See all six',x,y+250,112,29,openGood,'green','heart');btn('Later',x+114,y+250,56,29,()=>hasBack()?goBack():dismiss(),'gold')
}
