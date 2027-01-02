// Raising live bait, and the bait jars.
// Two dedicated enclosures. Never put these into the visitor bay array or its undo stack.
function emptyCulture(n){return {kind:null,base:false,food:false,wet:0,last:n,ages:[],cycle:0}}
function insectary(s=state,n=now()){
 return s.insects??={gear:[false,false,false],caught:[0,0,0],jar:[0,0,0],seen:[0,0,0],beds:[emptyCulture(n),emptyCulture(n)]}
}
function validInsects(s){
 const a=s.insects,nat=x=>Number.isSafeInteger(x)&&x>=0,flag=x=>typeof x==='boolean',three=(x,f)=>Array.isArray(x)&&x.length===3&&x.every(f);
 if(!s.tanks.every(t=>t.pet?.gender==null||['Male','Female'].includes(t.pet.gender)))return false;
 if(a==null)return true;
 return three(a.gear,flag)&&three(a.caught,nat)&&three(a.jar,nat)&&three(a.seen,nat)&&Array.isArray(a.beds)&&a.beds.length===2&&a.beds.every(b=>{
 if(!b||!nat(b.wet)||!nat(b.last)||!flag(b.base)||!flag(b.food)||!Array.isArray(b.ages)||b.ages.length>baitCapacity||!nat(b.cycle))return false;
 if(b.kind===null)return !b.ages.length&&!b.wet&&!b.base&&!b.food&&!b.cycle;
 if(!nat(b.kind)||b.kind>=baitKinds.length||b.ages.length&&(!b.base||!b.food||!b.wet))return false;
 let limit=growTime(b);
 return b.ages.every(v=>nat(v)&&v<=limit)&&b.cycle<limit&&(!b.cycle||adultCount(b)>=2&&b.ages.length<baitCapacity)
 })
}
function growTime(b){return growTimeFor(b.kind)}
function adultCount(b){return b.kind===null?0:b.ages.filter(a=>a>=growTime(b)).length}
function advanceBed(b,n){
 if(n<=b.last)return;
 let dt=max(0,min(n,b.wet)-b.last);b.last=n;
 if(!b.base||!b.food||!b.ages.length)return;
 let limit=growTime(b);
 // Advance exactly to each maturity or birth. Production stops at capacity.
 while(dt>0){
 let breed=adultCount(b)>=2&&b.ages.length<baitCapacity;
 let next=breed?limit-b.cycle:Infinity;
 for(let age of b.ages)if(age<limit)next=min(next,limit-age);
 if(next===Infinity)break;
 let step=min(dt,next);dt-=step;
 b.ages=b.ages.map(age=>min(limit,age+step));
 if(breed)b.cycle+=step;
 if(b.cycle>=limit){b.ages.push(0);b.cycle=0}
 }
}
function advanceBait(n){if(state.insects)for(let b of state.insects.beds)advanceBed(b,n)}
function buyKit(k){
 let a=insectary(),item=baitKinds[k];
 if(!item||a.gear[k])return false;
 if(state.coins<item.cost){notify('Need '+(item.cost-state.coins)+' coins');return false}
 state.coins-=item.cost;a.gear[k]=true;chime(770);save();return true
}
function sighting(k,n=now()){
 let stamp=n+2700*k,slot=floor(stamp/spawnPeriod)+1,phase=stamp%spawnPeriod;
 if(phase>=6600||insectary().seen[k]>=slot)return null;
 let r=rng((slot+4)*79+k*673),left=k===2?0:r(2)?1:-1;
 return {slot,x:left*(22+r(33))+r(13)-6+round(sin(phase/600)*3),y:52+r(12)}
}
function catchYoung(k,slot,n=now()){
 let a=insectary(),target=sighting(k,n);
 if(!target||slot!==target.slot)return false;
 if(!a.gear[k]){notify('Get the '+baitKinds[k].tool.toLowerCase()+' first');return false}
 a.seen[k]=slot;a.caught[k]++;chime(983);progress('finds');save();return true
}
function prepareBed(j,k,part,n=now()){
 let b=insectary().beds[j];
 if(!b||!baitKinds[k]||!['base','food','wet'].includes(part)||b.kind!==null&&b.kind!==k)return false;
 advanceBed(b,n);b.kind=k;
 if(part==='wet'){b.wet=n+moistSpan;fx('pour')}else{b[part]=true;fx('leaves')}
 save();return true
}
function readyBed(b,k,n=now()){return b.kind===k&&b.base&&b.food&&b.wet>n}
function stockBed(j,k,n=now()){
 let a=insectary(),b=a.beds[j];
 if(!b||!readyBed(b,k,n))return false;
 advanceBed(b,n);
 let need=2-b.ages.length;
 if(need<=0||a.caught[k]<need)return false;
 a.caught[k]-=need;while(b.ages.length<2)b.ages.push(0);
 chime(815);save();return true
}
function takeAdult(j,n=now()){
 let a=insectary(),b=a.beds[j];if(!b||b.kind===null)return false;
 advanceBed(b,n);let i=b.ages.findIndex(age=>age===growTime(b));
 if(i<0)return false;
 b.ages.splice(i,1);a.jar[b.kind]++;
 if(adultCount(b)<2)b.cycle=0;
 chime(910);save();return true
}
function clearBed(j){
 let a=insectary(),b=a.beds[j];if(!b||b.ages.length)return false;
 a.beds[j]=emptyCulture(now());save();return true
}
function offerBait(t,k){
 let a=insectary(),p=t?.pet,b=baitKinds[k];
 if(!b||t!==tank()||!p?.name||!a.jar[k]||!b.eats.includes(p.kind)||p.food>95||dozing(t))return false;
 a.jar[k]--;care(t,'food',undefined,b.adult);return true
}
function bedSummary(b,n=now()){
 if(!b||b.kind===null)return 'Set up';
 let ready=adultCount(b);
 if(!b.ages.length)return 'Empty';
 if(!readyBed(b,b.kind,n))return 'Dry';
 if(ready)return ready+' ready';
 return floor(100*max(...b.ages)/growTime(b))+'%'
}
let baitIndex=0,bedID=0;
function openBed(j){
 if(!tank())return notify('Choose a habitat tank first');
 bedID=j;let a=insectary(),b=a.beds[j];baitIndex=b.kind??baitIndex;
 scene='bays';setSide('');tool='';show('bed')
}
// ---- How live bait begins. The first guest leaves a trowel, and this page explains what it is for. The Guide has it too.
const baitGuest=()=>{let i=state.street?.regulars?.findIndex(Boolean)??-1;return i<0?'':locals[i][0]};
const baitEater=p=>!!p?.name&&baitKinds.some(b=>b.eats.includes(p.kind));
function openBaitNews(){let a=insectary();if(!a.gear.some(Boolean)){a.gear[0]=true;save()}show('baitnews')}
// The page has been read. The next new place waits a minute, so the player can catch something first.
function baitMet(){let m=state.menus;if(!m?.news.includes('Bait'))return;m.news=m.news.filter(k=>k!=='Bait');lull=now()+60000;save()}
function baitNewsView(){
 let y=modalBox(350,'Live bait'),x=X-85,a=insectary(),isNew=!!state.menus?.news.includes('Bait'),who=baitGuest(),fan=state.tanks.flatMap(residents).find(baitEater),p=tank()?.pet;
 // A player who bought another tool first is not told about a trowel.
 let gift=isNew&&a.gear[0]&&!a.gear[1]&&!a.gear[2],own=max(0,a.gear.findIndex(Boolean));
 frame(x,y,170,43,'j','n','m');spr(baitKinds[own].gear,x+22,y+21+round(sin(T*3)),2);
 textBlock(!gift?'Live bugs make a full meal, and you can raise your own.':who?who+' left you a trowel to say thank you. Time to catch some bugs!':'I found my old trowel. Time to catch some bugs!',x+42,y+6,124,'w','left',11);
 helpRows(y+47,[['food','A full meal','One live bug fills up a hungry critter that likes them.'],['bug','Catch','Bugs pop up in the forest. Tap one before it hides.'],
 ['bays','Raise','Two of a kind start a bait tank, and more will follow.'],['jarIcon','Feed','Keep grown bugs in the jar, and serve them from Care.']]);
 textBlock(fan?fan.name+' would love one!':p?.name?p.name+' does not eat bugs, but many critters you will meet do.':'Frogs, spiders and most fish love them.',X,y+222,164,'j');
 btn(isNew?'Catch my first bug':'Catch bait',x,y+247,170,29,()=>{baitMet();openHunt(own)},'green','bug');
 btn(isNew?'Later':'Done',x,y+279,170,23,()=>hasBack()?goBack():dismiss(),'gold')
}
// For somebody who has never kept bait, but whose critter would love some.
function baitTip(t){
 let a=state.insects,p=t.pet,k=baitKinds.findIndex(b=>b.eats.includes(p?.kind));
 return k<0||menuShut('Bait')||a?.jar.some(Boolean)||a?.beds.some(b=>b.kind!==null)?[]:[[p.name+' loves live '+baitKinds[k].name.toLowerCase()+'. Tap here to catch some.',()=>openHunt(k)]]
}
// Nothing raised yet: the hunt counts up to the two that start a tank.
const newToBait=a=>!a.jar.some(Boolean)&&a.beds.every(b=>b.kind===null);
function openHunt(k){baitIndex=k;tool='';show('hunt')}
function openJars(){jarPick=-1;show('jars')}
function openBaitRack(){tool='';show('rack')}
function showBaitShop(){show('baitShop')}
function baitSprite(k,adult,x,y,size=1,seed=0){
 let id=baitKinds[k][adult?'icon':'baby'],f=T*3+seed;
 let lift=adult&&k===2?sin(f)*3:sin(f)*.8;
 spr(id,x+sin(f*.5)*2,y+lift,size,cos(f*.5)<0);
 if(adult&&k===2&&sin(f*4)>0){rect(x-5*size,y+lift-2*size,3*size,1,'w');rect(x+2*size,y+lift-2*size,3*size,1,'w')}
}
function bedGlass(b,x,y,w,h){
 let k=b?.kind??null,planted=b?.base,wet=b?.wet>now(),mini=w<90;
 // The shadow of a wide tank stays inside its page.
 clipTo(x-1,y-2,w+2,h+9,()=>glass(x,y,w,h,true));
 ctx.save();ctx.beginPath();ctx.rect(x+3,y+3,w-6,h-6);ctx.clip();
 let ground=y+floor(h*.52),r=rng(805+(k??0));
 rect(x+2,y+2,w-4,h-4,wet?'#569f8e':'#729e93');
 rect(x,ground,w,h,planted?wet?'#754338':'#aa6944':'#537d74');
 for(let a=0;a<w;a++){let u=x+r(w),v=ground+r(h*.48);rect(u,v,2,1,planted?r(2)?'d':'e':'t')}
 if(wet)for(let q=0;q<w/9;q++)rect(x+r(w),y+6+r(h*.35),1,2,'u');
 if(b?.food){
 for(let j=0;j<3;j++){
 let u=x+(j+1)*w/4,v=ground+2;
 if(k===1){for(let z=0;z<3;z++)spr('clover',u+z*5-6,v-r(6))}
 else if(k===0)spr('leaves',u,v,1,j%2);
 else{oval(u,v,8,4,'b');oval(u,v-2,7,4,'r');oval(u-2,v-3,4,2,'g');leaf(u,v-6,1,5,'j','m')}
 }}
 if(b?.ages.length){
 let ready=adultCount(b);
 b.ages.forEach((age,i)=>{
 let mature=age>=growTime(b),u=x+w*(1+i%3)/4;
 let v=y+h*(i<3?.34:.73);
 if(k===0)v=y+h*(i<3?.56:.79);
 if(k===2&&mature)v=y+h*(i<3?.23:.42);
 baitSprite(k,mature,u+sin(T*.83+i*1.2)*(mini?3:9),v,mini||!mature?1:2,i*8);
 });
 if(ready&&!mini){rect(x+w-28,y+5,22,12,'j');txt('×'+ready,x+w-17,y+7,'w')}
 }else if(k===null){spr('leaf',x+w/2-9,y+h/2);txt('+',x+w/2+8,y+h/2-4,'w')}
 alpha(.38,()=>{line(x+5,y+16,x+11,y+6,'w',2);line(x+9,y+15,x+14,y+7,'w')});ctx.restore();rim(x,y,w,h,true)
}
const bulbs=['q','x','h','g','o'];
// The glass of the incubator and its cups. The shop floor paints it at half the size.
function cupGlass(w,x,v,wide,g){
 let mid=x+floor(wide/2),list=w.eggs.filter(Boolean);glass(x,v,wide,g,true);
 ctx.save();ctx.beginPath();ctx.rect(x+3,v+3,wide-6,g-6);ctx.clip();
 rect(x+2,v+2,wide-4,g-4,'#6b4640');for(let i=3;i>0;i--)alpha(.2,()=>oval(mid,v+4,13*i,floor(g*.28*i),list.length?'g':'d'));
 rect(mid-7,v+2,14,3,'c');oval(mid,v+6,5,3,list.length?'h':'C');rect(x+2,v+g-10,wide-4,9,'d');rect(x+2,v+g-10,wide-4,2,'f');
 let gap=min(16,floor((wide-8)/w.n));
 for(let i=0;i<w.n;i++){
 let u=mid+(i-(w.n-1)/2)*gap,e=w.eggs[i];rect(u-6,v+g-10,12,4,'b');rect(u-5,v+g-10,10,2,'g');
 if(e)eggArt(e.child.kind,u+(e.ms>INCUBATE*.8?round(sin(T*9)):0),v+g-14)
 }
 alpha(.38,()=>line(x+5,v+15,x+11,v+5,'w',2));ctx.restore();rim(x,v,wide,g,true)
}
function cupShelf(w,y,h){
 let call=eggCall();cupGlass(w,X-26,y+3,52,h-21);
 frame(X-28,y+h-17,56,16,'a','n','t');txt('Incubator',X,y+h-13,'w');
 let nest=state.tanks.some(t=>t.brood),label=call?call.s.on?isFish(call.e.child.kind)?'Fan':'Turn':call.s.full?'Ready':call.s.word.replace('Too ',''):nest?'New egg':'';
 if(label){label=label[0].toUpperCase()+label.slice(1);let c=tw(label)+8;frame(X+26-c,y+2,c,15,call&&!call.s.on?'r':'y','d','g');txt(label,X+26-c/2,y+5,call&&!call.s.on?'w':'k')}
 hit('Incubator',X-26,y,52,h,()=>openIncubator(call?.i))
}
// Six bays on a small screen leave the bait and the incubator a row of drawers.
function slimRow(y,h){
 timber(X-94,y,188,h,88);
 let cups=state.incubator,call=cups&&eggCall(),nest=cups&&state.tanks.some(t=>t.brood),list=[0,1].map(j=>{let b=state.insects?.beds[j],own=b?.kind!=null;return {id:own?baitKinds[b.kind].icon:'bug',s:own?baitKinds[b.kind].name:'Bait '+(j+1),n:own?bedSummary(b):'Set up',hot:own&&adultCount(b),label:'Bait tank '+(j+1),go:()=>openBed(j)}});
 if(cups)list.splice(1,0,{id:'shellEgg',s:'Eggs',n:call?call.s.on?isFish(call.e.child.kind)?'Fan':'Turn':call.s.full?'Ready':call.s.word.replace('Too ',''):nest?'New egg':cups.eggs.filter(Boolean).length+' / '+cups.n,hot:call||nest,bad:call&&!call.s.on,label:'Incubator',go:()=>openIncubator(call?.i)});
 let w=floor(182/list.length);
 list.forEach((q,i)=>{let x=X-91+i*w,l=x,pad=list.length===2?8:0;frame(x,y+2,w-1,h-5,q.bad?'r':q.hot?'y':'w','d',q.bad?'o':'h');x+=pad;spr(q.id,x+11,y+floor(h/2)-1);txt(q.s,x+21,y+4,q.bad?'w':'b','left');let n=String(q.n);txt(n[0].toUpperCase()+n.slice(1),x+21,y+13,q.bad?'w':'c','left');hit(q.label,l,y,w-1,h,q.go)})
}
function baitRow(y,h){
 if(h<40)return slimRow(y,h);
 let a=state.insects,shut=menuShut('Bait');
 rect(X-94,y,188,h,'k');paper(X-90,y,180,h-13);
 let cups=state.incubator,half=cups?26:36,gap=cups?60:45;
 for(let j=0;j<2;j++){
 let b=a?.beds[j],u=X-gap+2*gap*j;
 bedGlass(b,u-half,y+3,2*half,h-21);
 let name=b?.kind!=null?baitKinds[b.kind].name:'Live bait '+(j+1);
 frame(u-half-(cups?2:4),y+h-17,2*half+(cups?4:8),16,shut?'D':'a',shut?'B':'n',shut?'h':'t');txt(name,u,y+h-13,shut?'b':'w');if(shut){frame(u-15,y+floor(h/2)-17,30,18,'D','B','h');spr('lock',u,y+floor(h/2)-9)}
 if(b?.kind!=null){
 let label=bedSummary(b),w=tw(label)+8;
 frame(u+half-w,y+2,w,15,adultCount(b)?'y':'w','d','g');txt(label,u+half-w/2,y+5,'k')
 }
 hit('Bait tank '+(j+1),u-(cups?29:43),y,cups?58:86,h,door('Bait',()=>openBed(j)))
 }
 for(let u of cups?[X-95,X-33,X+27,X+88]:[X-95,X-3,X+88]){rect(u,y,7,h,'k');rect(u+1,y,5,h,'d');rect(u+2,y,2,h,'e')}
 if(cups)cupShelf(cups,y,h);else spr('bug',X,y+h-9)
}
function smallLockedRow(y,h,row){
 timber(X-95,y,190,h,32+row);
 for(let j=0;j<2;j++){
 let u=X-45+90*j,i=row*2+j;
 let open=bayReady(i),v=y+floor(h/2);
 frame(u-41,y+2,82,h-5,open?'y':'D',open?'j':'d',open?'w':'h');
 if(h<34){spr('lock',u-33,v-1);txt('Bay '+(i+1),u-25,v-5,'b','left');spr('coin',u+9,v-1);txt(bayCosts[i],u+15,v-5,'c','left')}
 else{spr(open?'leaf':'lock',u-27,v);txt('Bay '+(i+1),u+7,v-11,open?'j':'b');spr('coin',u-8,v+5);txt(bayCosts[i],u+2,v+1,'c','left')}
 hit('Bay '+(i+1),u-43,y,86,h,()=>openBay(i))
 }
}


// All panels use the same caught counts, adult jar and selected Forest site.
function baitChoice(y,selected,set){
 baitKinds.forEach((q,k)=>{
 let x=X-85+57*k;
 frame(x,y,55,36,selected===k?'j':'w',selected===k?'n':'d',selected===k?'m':'g');
 spr(q.icon,x+27,y+10);txt(q.name,x+27,y+21,selected===k?'w':'b');
 hit(q.name,x,y,55,36,()=>set(k))
 })
}
function baitShopView(){
 let y=modalBox(342,'Catching tools'),a=insectary();
 spr('coin',X+42,y+7);txt(state.coins,X+81,y+3,'b','right');txt('Reusable tools',X-80,y+3,'j','left');
 baitKinds.forEach((q,k)=>{
 let v=y+21+k*65;
 frame(X-85,v,170,61,'w','d','g');spr(q.gear,X-65,v+21,2);
 txt(q.tool,X-43,v+9,'b','left');txt(q.name,X-43,v+24,'j','left');
 txt('Forest / '+sites[k][0],X-75,v+43,'c','left');
 if(a.gear[k])btn('Catch',X+25,v+7,54,29,()=>openHunt(k));
 else btn('Buy',X+23,v+7,58,29,()=>buyKit(k),state.coins>=q.cost?'green':'off','',q.cost);
 hits.at(-1).label=(a.gear[k]?'Catch ':'Buy ')+(a.gear[k]?q.name:q.tool)
 });
 textBlock('One tool lasts forever. Catch two of the same kind to start a tank.',X,y+221,162);
 btn('Supplies',X-85,y+266,83,29,()=>show('outfit'),'gold');
 btn('Bait tanks',X+2,y+266,83,29,openBaitRack)
}
// Between bugs there is no countdown, only a word or two that changes from one wait to the next.
const waitLines=['Let\'s wait and see what we find.','Shh. Keep still and watch closely.','Something may be about to stir.'];
function huntView(){
 let y=modalBox(350,'Catch live bait'),a=insectary(),k=baitIndex,q=baitKinds[k],n=now();
 baitChoice(y,k,i=>baitIndex=i);
 txt('Forest / '+sites[k][0],X,y+44,'j');
 let v=y+58;
 forestBanner(v,k,null);
 let target=sighting(k,n);
 if(target){
 let u=X+target.x,b=v+target.y;
 if(k===1){spr('clover',u,b+4,2)}
 if(k===0)oval(u,b+4,17,5,'d');
 if(k===2)oval(u,b+4,16,4,'q');
 oval(u,b+5,10,2,'#20142160');baitSprite(k,false,u,b,2,k);
 let d=12+round(2*sin(T*5));
 for(let dx of [-1,1])for(let dy of [-1,1]){
 let p=u+dx*d,r=b+dy*10;line(p,r,p-4*dx,r,'w',2);line(p,r,p,r-4*dy,'w',2)
 }
 hit('Catch '+q.young,u-19,b-16,38,33,()=>{
 if(!a.gear[k])return showBaitShop();
 if(!catchYoung(k,target.slot))notify('Try the next one')
 })
 }
 txt(!a.gear[k]?'Get the '+q.tool.toLowerCase()+' below':target?'Tap the '+q.young.toLowerCase()+' to catch it':waitLines[floor((n+2700*k)/spawnPeriod)%waitLines.length],X,y+150,'j');
 let start=newToBait(a)&&a.gear[k],two=start&&a.caught[k]>1;
 txt(two?'That is enough to start a tank!':start&&a.caught[k]?'One more, and you can start a tank.':q.hint,X,y+165,start&&a.caught[k]?'r':'c');
 frame(X-85,y+183,170,42,'w','d','g');
 spr(q.gear,X-64,y+204,2);txt(q.tool,X-43,y+191,'b','left');
 txt(a.gear[k]?'Equipped':'Missing',X-43,y+206,a.gear[k]?'j':'c','left');
 txt('Young',X+54,y+191,'b');txt('×'+a.caught[k],X+54,y+206,'j');
 if(two){btn('Start a bait tank',X-85,y+232,170,31,()=>openBed(0),'green','bays');callMark(X+80,y+230)}
 else if(a.gear[k])btn('Bait tanks',X-85,y+232,170,31,openBaitRack,start?'gold':'green','bays');
 else btn('Buy '+q.tool,X-85,y+232,170,31,()=>buyKit(k),state.coins>=q.cost?'green':'off','',q.cost);
 btn('Forest',X-85,y+270,81,27,()=>{spotID=k;openForest()},'gold','leaf');
 btn('Tools',X,y+270,85,27,showBaitShop,'gold','trowel')
}
function rackView(){
 let y=modalBox(345,'Live bait tanks'),a=insectary();
 txt('Start with two. Grown ones are food.',X,y+2,'j');
 baitKinds.forEach((q,i)=>{
 let x=X-84+i*57;
 frame(x,y+19,55,53,'w','d','g');spr(q.icon,x+27,y+31);
 txt(q.name,x+27,y+42,'b');txt(a.caught[i]+' young',x+27,y+56,'j');
 hit('Find '+q.name,x,y+19,55,53,()=>openHunt(i))
 });
 a.beds.forEach((b,j)=>{
 let v=y+80+j*73;
 frame(X-85,v,170,68,'w','d','g');bedGlass(b,X-79,v+8,72,50);
 txt('Tank '+(j+1),X+39,v+10,'c');
 txt(b.kind===null?'Free':baitKinds[b.kind].name,X+39,v+25,'b');
 txt(bedSummary(b),X+39,v+42,'j');
 hit('Bait tank '+(j+1),X-85,v,170,68,()=>openBed(j))
 });
 btn('Catch bait',X-85,y+231,83,29,()=>openHunt(baitIndex),'green','bug');
 btn('Bait jar',X+2,y+231,83,29,openJars,'gold','food');
 btn('View shelf',X-85,y+267,170,26,()=>{scene='bays';setSide('');tool='';dismiss()},'gold','bays')
}
function bedView(){
 let y=modalBox(352,'Bait tank '+(bedID+1)),a=insectary(),j=bedID,b=a.beds[j],k=b.kind??baitIndex;
 let q=baitKinds[k],n=now(),adults=adultCount(b),size=b.ages.length,need=2-size;
 if(!size&&b.kind===null){
 baitChoice(y,k,i=>baitIndex=i);
 }else{
 frame(X-85,y,170,35,'a','n','t');spr(q.icon,X-68,y+16,2);
 txt(q.name,X+10,y+5,'w');txt((size-adults)+' young   '+adults+(adults===1?' adult':' adults')+'   /   '+baitCapacity,X+10,y+19,'y')
 }
 bedGlass(b,X-84,y+40,168,68);
 let wet=b.wet>n;
 for(let [i,part,name,id] of [[0,'base',q.base,'soil'],[1,'food',q.food,['leaves','clover','berry'][k]],[2,'wet',wet?q.water:'Water','drop']]){
 let on=part==='wet'?wet:b[part],x=X-85+i*57;
 frame(x,y+113,55,36,on?'#dff3b2':'w',on?'j':'d',on?'m':'g');spr(id,x+27,y+123);
 txt(name,x+27,y+134,on?'j':'b');
 if(!on){txt('+',x+7,y+119,'c')}
 hit(part==='wet'?'Water bait tank':'Add '+name,x,y+113,55,36,()=>{if(!on||part==='wet')prepareBed(j,k,part)})
 }
 let ready=readyBed(b,k,n),young=b.ages.filter(x=>x<growTimeFor(k));
 if(!size){
 txt(a.caught[k]+' young caught   /   2 needed',X,y+156,'b');
 txt('Grown in '+q.minutes+' min   /   '+q.water,X,y+170,'c');txt('Grown ones feed your critters.',X,y+182,'c');
 txt(!ready?'Tap the + tiles to set up.':a.caught[k]<2?'Find young in '+sites[k][0]+'.':'Ready for two youngsters!',X,y+196,'j')
 }else{
 let time=growTime(b),pct=young.length?max(...young)/time:1;
 let next=!ready?'Dry - tap Water to resume':young.length?'Next adult in '+wildTime(time-max(...young)):size>=baitCapacity?'Full - take an adult':adults===1?'Add a youngster or harvest':'New young in '+wildTime(time-b.cycle);
 txt(next,X,y+156,ready?'j':'r');
 if(!young.length&&adults>=2&&size<baitCapacity)pct=b.cycle/time;
 rect(X-81,y+169,162,6,'b');rect(X-80,y+170,160*pct,4,'l');
 txt(ready?'Moisture left   '+wildTime(b.wet-n):'Growth paused',X,y+178,'c');
 // What the grown ones are for. They are food, and bait for fishing once that has been introduced.
 let use=introOpen('livebait')?'for food or fishing.':'to feed your critters.';
 textBlock(adults>=2?'Keep 2 adults for more young. Store the rest in your jar as food.':adults?'Store it in your bait jar as food, or '+(size===1?'add one more to make a pair.':'wait for a second to raise more.'):'Once grown, move them to your bait jar '+use,X,y+191,168,'b','center',10)
 }
 if(adults)btn('Store one '+q.adult,X-85,y+212,170,28,()=>{
 if(takeAdult(j))notify(q.adult+' added to the jar')
 },'green',q.icon);
 else if(need>0&&a.caught[k]<need)btn('Catch '+q.name,X-85,y+212,170,28,()=>openHunt(k),'green','bug');
 else if(need>0)btn(size?'Add one youngster':'Add two youngsters',X-85,y+212,170,28,()=>{
 if(!stockBed(j,k))notify('Prepare all three tiles')
 },ready?'green':'off',q.icon);
 else btn(wet?'Top up water':'Water to resume',X-85,y+212,170,28,()=>{prepareBed(j,k,'wet');notify('Water lasts 6 hours')},'green','drop');
 if(!size&&b.kind!==null)btn('Clear setup',X-85,y+245,83,26,()=>clearBed(j),'gold');
 else if(size===1&&adults===1){
 let available=a.caught[k]>0;
 btn(available?'Add young':'Catch one',X-85,y+245,83,26,()=>{if(!available)openHunt(k);else if(!stockBed(j,k))notify('Water the tank first')},'gold')
 }else if(need>0&&a.caught[k]<need)btn('Tools',X-85,y+245,83,26,showBaitShop,'gold','trowel');
 else btn('Catch bait',X-85,y+245,83,26,()=>openHunt(k),'gold');
 btn('Bait jar',X+2,y+245,83,26,openJars,'gold','food');
 btn('Both tanks',X-85,y+276,170,25,openBaitRack,'dark','bays')
}
function growTimeFor(k){return baitKinds[k].minutes*60000}
// Three glass jars on a shelf. Tap one to choose it, and whatever lives inside gives a hop.
let jarPick=-1,jarTap={k:-1,at:-9};
const JAR=[26,74];
// Up to seven are drawn, each with its own place and habits. The label has the real number.
function jarLife(k,x,y,n){
 let hop=jarTap.k===k?max(0,1-(T-jarTap.at)*1.6):0;
 for(let i=0;i<min(n,7);i++){
  let f=T*(1+i*.13)+i*2.4;
  if(k===0){
   // Worms lie on top of the soil or tunnel along the glass.
   let [u,v]=[[6,-35],[9,-24],[-8,-20],[8,-9],[-3,-37],[-9,-8],[1,-15]][i];
   if(i!==0&&i!==4)box(x+u-9,y+v-4,18,8,'#3d2631',3);
   spr('worm',x+u+round(sin(f*.6)),y+v-round(hop*(i===0||i===4?7:1)),1,sin(f*.25+i)<0)
  }else if(k===1){
   // Aphids walk up and down the sprig and its leaves.
   let [u,v]=[[8,-43],[-10,-36],[1,-30],[10,-27],[-10,-20],[0,-49],[1,-14]][i];
   spr('aphid',x+u+round(sin(f*.4)*2),y+v-round(hop*4)+round(sin(f*.7)),1,cos(f*.4)<0)
  }else{
   // Flies circle, and now and then one settles on the fruit.
   let rest=i%3===2&&sin(f*.3)>.2&&!hop,u=rest?-7+i*3:sin(f*1.3+i)*12,v=rest?-10:-24-i%4*6+sin(f*2.1)*5-hop*5;
   baitSprite(2,true,x+u,y+v,1,rest?0:i)
  }
 }
}
function baitJar(k,x,y,n,on){
 let [w,h]=JAR,l=x-w+3,t=y-h,wide=2*w-5,cold=n?0:1;
 oval(x,y+1,w-1,3,'#1b142499');
 if(on)alpha(.55+.25*sin(T*4),()=>box(l-2,t-2,wide+4,h+3,'g',6));
 box(l,t,wide,h,'k',5);box(l+1,t+1,wide-2,h-2,'t',5);box(l+2,t+2,wide-4,h-4,on?'#cfeeda':'#a9d8c9',4);
 ctx.save();ctx.beginPath();ctx.rect(l+3,t+3,wide-6,h-6);ctx.clip();
 if(k===0){
  rect(l+2,y-31,wide-4,29,'c');rect(l+2,y-32,wide-4,2,'d');rect(l+2,y-13,wide-4,11,'b');
  let dig=rng(41);for(let i=0;i<24;i++)rect(l+3+dig(wide-8),y-29+dig(25),1+i%2,1,i%3?'d':'e');
  spr('leaves',x-13,y-34);
 }else if(k===1){
  rect(l+2,y-9,wide-4,7,'q');rect(l+2,y-10,wide-4,1,'x');
  for(let i=0;i<46;i++)rect(x+round(sin(i*.12)*2),y-4-i,2,1,i%5?'l':'j');
  for(let [u,v,d] of [[-8,-20,-1],[9,-26,1],[-8,-36,-1],[8,-42,1],[0,-51,1]]){oval(x+u,y+v+1,7,3,'j');oval(x+u,y+v,7,3,'l');rect(x+u-4,y+v-1,7,1,'m');rect(x+u-5*d,y+v,9,1,'j')}
 }else{
  rect(l+2,y-6,wide-4,4,'h');for(let i=0;i<14;i++)rect(l+4+i*13%(wide-8),y-6+i%3,2,1,i%2?'g':'f');
  line(x+14,y-5,x-4,y-46,'c',2);line(x+4,y-26,x+15,y-36,'c',2);oval(x+15,y-37,4,2,'l');oval(x-5,y-47,4,2,'m');
  oval(x-7,y-8,7,3,'r');oval(x-8,y-9,5,2,'o');oval(x-7,y-8,2,1,'h')
 }
 jarLife(k,x,y,n);ctx.restore();
 // Shine on the glass, drawn over whatever is inside.
 alpha(.55,()=>{rect(l+4,t+9,2,h-24,'w');rect(l+7,t+9,1,h-40,'w');rect(l+wide-5,t+14,1,h-30,'w')});
 rect(l+5,y-3,wide-10,1,'w');
 // A lid of its own: cork, a tied cloth, and tin with air holes.
 if(k===0){box(l+4,t-8,wide-8,11,'k',3);box(l+5,t-7,wide-10,9,'d',3);rect(l+7,t-6,wide-14,2,'f');for(let i=0;i<6;i++)rect(l+8+i*6,t-2+i%2*2,2,1,'c')}
 else if(k===1){box(l+1,t-5,wide-2,13,'k',4);box(l+2,t-4,wide-4,11,'w',4);for(let i=0;i<6;i++)rect(l+4+i*7,t-4,3,11,'F');rect(l+3,t,wide-6,2,'G');rect(l+1,t+4,wide-2,2,'c');rect(l+1,t+4,wide-2,1,'e');rect(x-1,t+3,4,4,'d')}
 else{box(l+3,t-6,wide-6,10,'k',3);box(l+4,t-5,wide-8,8,'B',3);rect(l+6,t-4,wide-12,2,'D');rect(l+5,t+1,wide-10,1,'A');for(let i=0;i<5;i++)rect(l+11+i*6,t-1,2,1,'k')}
 // The paper label.
 let s='×'+n,m=max(20,tw(s)+10);frame(x-floor(m/2),t+8,m,14,n?'w':'D',n?'d':'B','h',2);txt(s,x+1,t+11,cold?'c':'b')
}
function jarView(){
 let t=tank(),p=t?.pet,a=insectary(),y=modalBox(347,'Live bait jars'),likes=k=>!!p?.name&&baitKinds[k].eats.includes(p.kind);
 // Start on something this resident eats, and something there is some of, if there is one.
 if(jarPick<0)jarPick=max(0,[0,1,2].sort((i,j)=>likes(j)*2+!!a.jar[j]-likes(i)*2-!!a.jar[i])[0]);
 txt(p?.name||'Stored bait',X,y,'j');
 txt(p?.name?p.kind+'   /   Food '+round(p.food)+'%':'Select a resident to feed.',X,y+12,'c');
 let top=y+25,base=top+100,x0=X-85;
 box(x0,top,170,113,'k',3);box(x0+1,top+1,168,111,'n',3);
 for(let i=0;i<7;i++){rect(x0+2+i*24,top+2,23,100,i%2?'#28505022':'#1b3a3f55');rect(x0+1+i*24,top+2,1,100,'#12262d')}
 // Lamplight falls down the back wall.
 alpha(.14,()=>{for(let i=0;i<96;i++)rect(X-24-floor(i*.6),top+2+i,48+2*floor(i*.6),1,'h')});
 for(let i=0;i<4;i++){let u=x0+[6,50,112,160][i],n=[9,5,6,11][i];for(let j=0;j<n;j++){rect(u+round(sin(j*.9+i)),top+2+j*2,1,2,'j');if(j%2)rect(u+(j%4===1?-2:1),top+2+j*2,2,2,j%3?'l':'m')}}
 rect(x0+2,base,166,3,'f');rect(x0+2,base+3,166,6,'d');rect(x0+2,base+8,166,2,'c');rect(x0+2,base+10,166,1,'b');for(let i=0;i<8;i++)rect(x0+8+i*21,base+5,9,1,'e');
 baitKinds.forEach((q,k)=>{
  let x=X-56+k*56;baitJar(k,x,base+1,a.jar[k],jarPick===k);
  hit(q.name+' jar',x-28,top,56,113,()=>{jarPick=k;jarTap={k,at:T};fx('tap')})
 });
 let k=jarPick,q=baitKinds[k],n=a.jar[k],ok=likes(k),can=ok&&!dozing(t)&&p.food<=95&&n>0,v=y+142;
 frame(X-85,v,170,95,ok?'#e1f3bd':'w',ok?'j':'d',ok?'m':'g');
 // A small pointer joins the card to the jar.
 for(let i=0;i<5;i++)rect(X-56+k*56-i,v-5+i,2*i+1,1,ok?'#e1f3bd':'w');
 txt(q.name,X-77,v+8,'b','left');txt(n?n+' in the jar':'Empty jar',X+77,v+8,n?'j':'c','right');
 txt('Who eats them?',X-77,v+21,'c','left');
 // The ones you have met come first. A long list ends with how many more there are.
 let eaters=[...q.eats].sort((a,b)=>met(b)-met(a)),more=eaters.length>7?eaters.length-6:0,row=eaters.slice(0,more?6:7),gap=min(24,floor(154/(row.length+!!more))),far=X-floor(gap*(row.length+!!more-1)/2);
 if(more)txt('+'+more,far+row.length*gap,v+41,'c');
 row.forEach((e,i)=>spr(e,far+i*gap,v+44,1,false,met(e)?{}:Object.fromEntries(keys(P).map(c=>[c,'C']))));
 let label=!p?.name?'Nobody here to feed':!ok?"Not on "+p.name+"'s menu":dozing(t)?'Asleep until '+wakeHour(p):p.food>95?'Already full':!n?'None left':'Feed '+p.name;
 btn(label,X-79,v+62,158,26,()=>{if(can&&offerBait(t,k)){scene='home';notify(q.adult+' served!')}},can?'green':'off',can?q.icon:'');
 hits.at(-1).label=(can?'Feed':label)+' '+q.name;
 btn('Bait tanks',X-85,y+242,83,26,openBaitRack,'gold','bays');
 btn('Catch bait',X+2,y+242,83,26,()=>openHunt(k),'gold','bug');
 btn('Done',X-85,y+273,170,26,dismiss)
}
const baitViews={rack:rackView,bed:bedView,hunt:huntView,baitShop:baitShopView,jars:jarView};
