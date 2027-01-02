// The carrier, a critter's own page and a new catch.
function portrait(p,x,y,awake=false){
 box(x-26,y+5,52,57,'a');box(x-25,y+6,50,54,p.moonlit?'#2b2f66':'t');box(x-24,y+7,48,50,p.moonlit?'#4f58a8':'u');
 if(isFish(p.kind)){ctx.save();ctx.beginPath();ctx.rect(x-24,y+7,48,50);ctx.clip();riverScene(x-24,y+7,48,50,p.moonlit,p.kind);ctx.restore();return petSprite(p,x,y+31+sin(T*2),2,false,{},awake?false:undefined)}
 for(let j=0;j<4;j++)oval(x-19+j*12,y+46,6,6+round(sin(j)*4),'j');
 box(x-24,y+47,48,11,'l');oval(x,y+47,17,3,'j');
 petSprite(p,x,y+31+sin(T*2),2,false,{},awake?false:undefined);
 bloom(x-19,y+49,'w');bloom(x+17,y+51,'g')
}
function openCritter(p,to){
 carryID=max(0,carried().indexOf(p));critterTab=to??0;delete p.fresh;delete p.flown;
 let list=state.tanks,at=[t=>t===meantFor(p),t=>!t.pet&&!t.egg&&!t.gone&&eggFits(t,p.kind),t=>canPair(t,p)&&eggFits(t,p.kind),t=>canJoin(t,p)&&eggFits(t,p.kind),t=>sideMatch(t,p)&&eggFits(t,p.kind),t=>t===tank()&&!t.pet&&!t.egg&&!t.gone,t=>!t.pet&&!t.egg&&!t.gone].map(f=>list.findIndex(f)).find(i=>i>=0);
 homeBay=at??(smallTanks().length<state.slots?list.length:state.current);show('critter')
}
function critterView(){
 let p=carried()[carryID];if(!p)return show(carried().length?'carrier':'wild');
 let first=firstShop(),y=modalBox(first?303:332,p.name||kindOf(p)),cx=X+29;
 frame(X-86,y,172,68,'w','d','g');portrait(p,X-56,y);
 txt(within((p.moonlit?'Moonlit ':'')+kindOf(p),kindOf(p)),cx,y+8,p.moonlit?'z':'j');spr(p.gender==='Male'?'male':'female',cx-26,y+24);txt(p.gender,cx+4,y+21,'b');if(p.moonlit)moonLink(cx,y+4);
 txt(stage(p)+' / '+ageText(p).replace(' old',''),cx,y+33,'c');lookLink(p,coats[p.coat]+' / '+p.trait,cx,y+45);starRow(p,cx,y+59);
 ['Traits','Home'].forEach((s,i)=>btn(s,X-85+i*86,y+73,84,23,()=>critterTab=i,critterTab===i?'green':'gold'));
 if(!critterTab){
 traitBars(p,y+103,13);txt(lifeLine(p),X,y+170,isElder(p)?'r':'j');familyLink(p,y+182);redChip(idOf(p),y+195);
 btn('Find it a home',X-85,y+214,170,30,()=>critterTab=1,'green','leaf')
 }else homeTab(p,y+101);
 // The very first critter has one place to go. The other choices come once it is home.
 if(first)return;
 btn('Carrier',X-85,y+250,84,26,()=>show('carrier'),'gold','carrier');
 if(canSurvey(p)){btn('Survey',X+1,y+250,84,26,()=>openSurvey(p),'green','notepad');return}
 btn('Set free',X+1,y+250,84,26,()=>ask('Set '+(p.name||'this '+lowName(p.kind))+' free? '+(p.yard?'It will go back to the garden.':'It will return to the wild for good. You get 8 coins.'),()=>{setFree(p);show(carried().length?'carrier':'wild')}),'dark')
}
// Nowhere to live yet: every bay is open and full, and nobody at home could pair with it.
const noHome=p=>smallTanks().length>=state.slots&&!state.tanks.some(t=>!t.pet&&!t.egg&&!t.gone||canPair(t,p)||canJoin(t,p)||canLodge(t,p)||sideMatch(t,p));
function roomSoon(p){
 if(state.slots>1)return 'Every bay is full for now';
 if(bayGoal(1))return state.coins>=roomCost(p)?'Bay 2 is ready to open!':p&&isFish(p.kind)?'Bay 2 and water tank: '+roomCost(p)+' coins':'Bay 2 and a tank cost '+BAY2+' coins';
 return 'Finish your first habitat first'
}
function homeTab(p,y){
 let max=state.tanks.length+(smallTanks().length<state.slots?1:0);homeBay=min(homeBay,max-1);
 let t=state.tanks[homeBay],c=t?stats(t):stats(newTank(now())),fits=t&&eggFits(t,p.kind),pair=t&&canPair(t,p),join=t&&canJoin(t,p),free=t&&!t.pet&&!t.egg&&!t.gone;
 let what=!t?'No tank yet':t.gone?'Away':t.egg?'Egg inside':t.side?tankName(t,96):t.shoal?'Shoal of '+residents(t).length:t.mate?'Pair inside':t.pet?(t.pet.name||kindOf(t.pet)):'Empty';
 btn(bayName(homeBay)+'  /  '+what,X-85,y,170,21,()=>{homeBay=(homeBay+1)%max},'gold',max>1?'goto':'');hits.at(-1).label='Choose bay';
 // Too hot or too cold is a fifth line for some, so the lines close up to make room.
 let needs=eggNeeds(p.kind,c),step=needs.length>4?17:21;
 needs.forEach(([label,n,goal,low],i)=>{
 let v=y+25+i*step,ok=low?n<=goal:n>=goal,m=step>17?6:4;
 frame(X-85,v,170,step-1,ok?'#e1f3bc':'w',ok?'j':'d',ok?'m':'g');txt(label,X-76,v+m,'b','left');txt(n+' / '+(low?'max ':'')+goal+needUnit(label),X+76,v+m,ok?'j':'c','right')
 });
 let go=()=>changeView('home',homeBay),v=y+113;
 if(!t)btn('Buy tank',X-85,v,170,30,()=>{if(state.coins<TANK)return notify('Save '+(TANK-state.coins)+' more coins for a tank');state.current=homeBay;startTank()},state.coins<TANK?'off':'green','',TANK);
 else if(pair)btn(fits?'Move in with '+(t.pet.name||'its match'):'Restore the habitat first',X-85,v,170,30,()=>{if(fits)moveIn(t,p);else go()},fits?'green':'gold','heart');
 else if(join)btn(fits?'Join the shoal':'Restore the habitat first',X-85,v,170,30,()=>{if(fits)moveIn(t,p);else go()},fits?'green':'gold','heart');
 else if(t&&(canLodge(t,p)||sideMatch(t,p))){let who=sideMatch(t,p)?t.side.pet:t.pet;btn(fits?cut('Live with '+petName(who),130):'Make the tank suit both',X-85,v,170,30,()=>{if(fits)moveIn(t,p);else go()},fits?'green':'gold','heart')}
 else if(free&&isFish(p.kind)!==!!t.water)btn(t.water?'Drain this tank':'Make it a water tank',X-85,v,170,30,()=>{state.current=homeBay;openWaterTank()},'green','drop');
 else if(free&&!waterFits(t,p.kind))btn(t.salt?'Make it fresh water':'Make it seawater',X-85,v,170,30,()=>{state.current=homeBay;openSeaTank()},'green','drop');
 else if(free)btn(fits?'Move in':'Build this habitat',X-85,v,170,30,()=>{if(fits)moveIn(t,p);else go()},'green',fits?'leaf':'shop'),fits&&firstShop()&&ringMark(X-86,v-1,172,32);
 else if(noHome(p))btn(roomSoon(p),X-85,v,170,30,()=>changeView('bays'),'gold');
 else btn('This bay is taken',X-85,v,170,30,()=>notify(t.gone?petName(t.gone.pet)+' may still come home':t.egg?'An egg is hatching here':t.shoal?.length>=SHOAL&&shoaler(p)?'This shoal is full':t.side?'This tank is full':goodPair(t.pet.kind,p.kind)>=0?goodShut()||'This tank is full':t.pet.kind!==p.kind?introOpen('neighbours')&&friendsOf(t.pet.kind).length?'Shares with: '+friendsOf(t.pet.kind).map(lowName).join(', '):'These two cannot share a tank':t.mate?'Two is a full house':!sameKind(t.pet,p)?'Only the same kind of '+p.kind.replace('Sand ','').toLowerCase()+' can pair':'A pair needs a male and a female'),'off')
}
const shadowInk=Object.fromEntries(keys(P).map(k=>[k,'#8a4526']));
function carrierView(){
 let list=carried(),stuck=list.length>0&&list.every(noHome),y=modalBox(stuck?328:318,'Critter carrier');
 txt(list.length?list.length+' of '+CARRIER+' spaces  /  Napping happily':'Nobody here yet',X,y+2,'c');
 for(let i=0;i<CARRIER;i++){
 let p=list[i],x=X-85+i%2*86,v=y+15+floor(i/2)*64;
 frame(x,v,84,62,p?p.moonlit?'#dfe6ff':'w':'p',p?.moonlit?'z':'d',p?'g':'h');
 if(!p){spr('leaf',x+42,v+30);continue}
 let half=sprites[idOf(p)][0].length;petSprite(p,x+max(half+2,min(31,43-half)),v+20,2,false,{},true);spr(p.gender==='Male'?'male':'female',x+70,v+13);txt(stage(p),x+80,v+22,'c','right');
 let name=p.name||kindOf(p);txt(within(name,name.split(' ').at(-1).replace(/^./,a=>a.toUpperCase()),80),x+42,v+38,'b');starRow(p,x+42,v+52);
 if(p.fresh||p.flown){frame(x+2,v+2,28,13,'r','k','o');txt('New',x+16,v+5,'w')}
 hit((p.fresh?'Baby ':'')+name+' '+(i+1),x,v,84,62,()=>p.fresh?meetBaby(p):openCritter(p))
 }
 btn('Wildlife map',X-85,y+212,112,30,()=>show('wild'),'green','leaf');btn('Done',X+31,y+212,54,30,dismiss,'gold');
 let cups=state.incubator;btn('Old friends'+(state.friends?.length&&!cups?'   ×'+state.friends.length:''),X-85,y+247,cups?84:170,25,()=>{friendPage=0;show('friends')},'gold','heart');
 if(cups)btn('Incubator',X+1,y+247,84,25,()=>openIncubator(),'gold','incubator');
 if(stuck)txt(roomSoon(list.find(p=>noHome(p))),X,y+276,'j')
}
// Opening a trap or an egg. The box shakes, then shows who is inside.
// A baby that has already grown a little is out of its shell, so skip the hatching.
function meetBaby(p){delete p.fresh;caught=p;caughtNew=caughtKind=false;revealAt=stage(p)==='Baby'?T:T-1.5;carryID=max(0,carried().indexOf(p));show('catch')}
function catchView(){
 let p=caught,nest=p&&state.tanks.find(t=>t.young===p);if(!p||!nest&&!carried().includes(p))return show('wild');
 let baby=!!p.hatched,a=T-revealAt,open=a>=1.5,moon=p.moonlit&&open;revealSound(p,open);
 let count=open&&!nest&&canSurvey(p);
 // Everybody new brings a word about what it dislikes, and the very first says what that is good for. One who has come before brings a way to keep its kind away.
 let dis=open&&!baby&&keepAway[p.kind]&&!homeless()&&(caughtNew||awayOpen()&&!p.yard&&!caughtKind&&!p.moonlit)?keepAway[p.kind]:null,low=!baby&&noHome(p)&&!meantFor(p)?12:0,
 // The very first has no bars yet. They mean little before there is anybody to compare it with, and its page shows them under Traits.
 cut=homeless()&&!baby?75:0;
 let y=modalBox(open?dis?low?349:338:low?336:homeless()&&!baby?338-cut:326:180,!open?baby?'The egg is hatching...':'Something is inside...':(p.moonlit?'A Moonlit '+(tw(kindOf(p))>76?p.kind:kindOf(p)).toLowerCase()+'!':baby?'Hello, little one!':mythic(p.kind)||p.trip?'You met '+oneKind(p.trip?kindOf(p):p.kind)+'!':surveyRecord(p)?within('You met '+p.name+' again!','An old friend!',138):within('You caught '+oneKind(kindOf(p))+'!',oneKind(kindOf(p)).replace(/^a/,'A')+'!',138)));
 let x=X-85,v=y+44,sky=moon?['#1c1f4d','#2b2f66','#3d4590']:['t','v','u'];
 frame(x,y,170,94,'a','n','j');ctx.save();ctx.beginPath();ctx.rect(x+3,y+4,164,87);ctx.clip();
 rect(x,y,170,94,sky[0]);oval(X,v+4,78,46,sky[1]);oval(X,v+4,52,34,sky[2]);
 if(open)for(let k=0;k<12;k++){let q=k*Math.PI/6+stillT()*.25;for(let r=22;r<96;r+=2){let w=1+floor(r/16);alpha(moon?.16:.22,()=>rect(X+cos(q)*r-w/2,v+sin(q)*r*.8-w/2,w,w,moon?'x':'h'))}}
 for(let i=0;i<26;i++){let u=x+(i*47)%166,q=y+6+(i*29)%50;if(moon&&sin(stillT()*2+i)>-.3)dot(u,q,'w')}
 oval(X,y+86,96,15,moon?'#2f5f7a':'j');oval(X,y+88,90,13,moon?'#417f93':'l');for(let i=0;i<9;i++)fern(x+8+i*19,y+94,3,40+i);
 if(!open){
 let shake=calmOn()?0:round(sin(a*38)*3*min(1,a)*(floor(a*2.4)%2?1:.35));
 oval(X,v+27,22,4,'n');if(baby){spr('nest',X,v+21,3);eggArt(p.kind,X+shake,v+6,3)}else spr(p.trip?'travelCrate':isFish(p.kind)?'fishPail':'basketTrap',X+shake,v+10,3);
 for(let j=0;j<4;j++){let q=(a*1.6+j/4)%1;alpha(1-q,()=>oval(X+(j%2?1:-1)*(20+q*18),v+25-q*7,2,2,'h'))}
 }else{
 let q=a-1.5,s=q<.1?1:q<.22?2:3;
 petSprite(p,X,v+6-(q<.5?round(sin(q*6.28)*10):round(abs(sin(T*2))*2)),s,false,{},false);
 if(q<.35&&!calmOn())alpha(1-q/.35,()=>oval(X,v+4,round(20+q*190),round(14+q*120),'w'));
 if(p.look){let l=lookName(p),w=tw(l)+14;frame(X-w/2,y+76,w,15,moon?'n':'c',moon?'k':'b',moon?'z':'e');txt(l,X,y+80,'w')}
 if(caughtNew||caughtKind){frame(X-81,y+8,58,15,'r','k','o');txt(caughtNew?'New species':'New kind',X-52,y+12,'w')}
 if(p.moonlit)spr('moon',X+66,y+18,2)
 }
 ctx.restore();
 if(!open){textBlock(baby?'A little crack... and another...':p.trip?'Shh. Open the little door slowly.':isFish(p.kind)?'Shh. Look into the bucket.':'Shh. Lift the lid slowly.',X,y+113,150,'b');hit('Open now',x,y,170,94,()=>revealAt=min(revealAt,T-1.5));return}
 txt(p.gender+'  /  '+stage(p)+'  /  '+p.trait,X,y+101,'b');starRow(p,X,y+117);if(!cut)traitBars(p,y+127,14);
 txt(newLine&&newLine.tid===p.tid?'Generation '+newLine.gen+' of the family!  +'+newLine.coins+' coins':baby&&p.lift!=null?'Three gentle turns  /  '+statNames[p.lift]+' +1':caughtNew?'New in the Field book  +25 coins':caughtKind?sortsFound(p.kind)>3?'All four kinds found!  +'+(25+SORTPAY)+' coins':'Kind '+sortsFound(p.kind)+' of 4 found  +25 coins':p.moonlit?'A Moonlit critter is a very rare find!':surveyRecord(p)?(d=>'You first met '+(d===1?'a day':d+' days')+' ago')(max(1,floor((now()-surveyRecord(p).first)/DAY))):familyLine(p),X,y+200-(cut&&74),'j');
 if(nest){btn('See it with its parents',X-85,y+214,170,31,()=>{changeView('home',state.tanks.indexOf(nest));show(state.family?'young':'family')},'green','heart')}
 else if(homeless()){btn('Set up its home',X-85,y+214-cut,170,31,firstHome,'green','leaf');if(!p.moonlit){txt(keeperName()+' has a spare tank for it!',X,y+253-cut,'j');let d=keepAway[p.kind];txt('It dislikes:  '+d[0].toLowerCase().replace('uv ','UV '),X,y+268-cut,'d');textBlock('Later on, dislikes will help you choose who comes to your traps.',X,y+281-cut,160,'c','center',10)}}
 else if(meantFor(p)){let who=petName(meantFor(p).pet);btn('Take it to '+who,X-85,y+214,170,31,()=>takeHome(p),'green','heart')}
 else if(noHome(p)){if(count)btn('Survey it and let it go',X-85,y+214,170,31,()=>openSurvey(p),'green','notepad');else btn('Keep it in the carrier',X-85,y+214,170,31,()=>show('carrier'),'green','carrier');txt(roomSoon(p),X,y+281,'c')}
 else btn('Find it a home',X-85,y+214,170,31,()=>openCritter(p,1),'green','leaf');
 if(dis){
  let use=awayOpen(),s=caughtNew?'It dislikes:  '+dis[0].toLowerCase().replace('uv ','UV '):'Seen enough? Keep this kind away',w=tw(s),v=y+281+low;txt(s,X,v,'d');
  if(use)rect(X-round(w/2),v+9,w,1,'d');hit('What it dislikes',X-round(w/2)-4,v-5,w+8,18,()=>{if(!use)return notify(AWAYLOCK);openAwayOn(p.kind)})
 }
 let away=baby||!menuShut('Map');
 if(count){let full=noHome(p);btn(full?'Keep it':'Survey',X-85,y+250,84,26,()=>full?show('carrier'):openSurvey(p),'gold',full?'carrier':'notepad');btn('Back to map',X+1,y+250,84,26,()=>show('wild'),'gold');return}
 if(away)btn(nest?'Later':baby?'Carrier':p.yard?'Back to the garden':'Back to map',X-85,y+250-cut,p.moonlit?84:170,26,()=>nest?dismiss():p.yard&&!baby?openYard():show(baby?'carrier':'wild'),'gold');
 if(p.moonlit){btn('What is this?',away?X+1:X-85,y+250-cut,away?84:170,26,()=>openMoon(),'dark','moon');hits.at(-1).label='About Moonlit'}
}
