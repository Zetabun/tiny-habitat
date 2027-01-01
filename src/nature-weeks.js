// Nature Weeks: which one is on, counting its steps, visitors on the map, stamps and their pages.
// state.weeks holds the theme and when it ends, what was done and paid, each stamp, and which species were helped.
const mondayOf=n=>{let d=new Date(n);d.setHours(0,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return d},weekNumber=n=>{let d=mondayOf(n);return round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DAY-4)/7)};
const WEEKSNEED=5;
function weekOn(){return !practice&&state.weeks?.theme?state.weeks:null}
const weekTheme=()=>weekThemes[weekOn()?.theme];
// They begin the day after the fifth species, so that they never arrive with everything else that opens then.
function checkWeek(n=now()){
 if(practice)return;let w=state.weeks,known=state.known.length;
 if(!w?.theme){
 if(known<WEEKSNEED)return;w=state.weeks??={stamps:{},wild:[],help:[]};
 if(known===WEEKSNEED){w.wait??=dateKey(n);if(w.wait===dateKey(n))return}
 // Goals of the old kind that were finished but not claimed are paid now, because their row has gone.
 let b=state.weekBook;if(b?.id===weekKey(n))for(let [id,,goal,pay] of goals.slice(3))if((b.counts[id]||0)>=goal&&!b.paid.includes(id)){b.paid.push(id);state.coins+=pay;gain('goal')}
 delete w.wait;return startWeek(n)
 }
 if(n>=w.end||w.end-n>15*DAY){settleWeek(n);startWeek(n)}
}
function startWeek(n){
 let w=state.weeks,first=!w.theme,d=mondayOf(n),i=weekNumber(n)%themeKeys.length;d.setDate(d.getDate()+7);
 // A first week that would be too short to finish carries on through the next one.
 if(first&&d-n<4*DAY)d.setDate(d.getDate()+7);
 for(let g=0;g<8&&(themeKeys[i]===w.theme||weekThemes[themeKeys[i]].need?.()===false);g++)i=(i+1)%themeKeys.length;
 w.theme=themeKeys[i];w.end=+d;w.counts={};w.paid=[];w.day='';w.seen=0;delete w.trip
}
// Whatever was finished is paid, even if nobody came back to claim it.
function settleWeek(n){
 let w=state.weeks,pay=0;weekThemes[w.theme].steps.forEach(([id,,goal],i)=>{if((w.counts[id]||0)>=goal&&!w.paid.includes(i)){w.paid.push(i);pay+=WEEKPAY;gain('step')}});
 if(!pay)return;state.coins+=pay;if(w.paid.length===3)giveStamp(n);if(!panel)notify('Last week\'s steps  +'+pay+' coins')
}
function validWeeks(w,num){
 if(w==null)return true;const obj=x=>x&&typeof x==='object'&&!Array.isArray(x),str=x=>typeof x==='string',own=k=>str(k)&&Object.hasOwn(weekThemes,k),real=k=>str(k)&&!!groupFor(k);
 return !!obj(w)&&(w.wait==null||str(w.wait))&&(w.trip==null||str(w.trip))&&(w.told==null||num(w.told))&&(w.looked==null||num(w.looked))&&(w.intro==null||w.intro===true)&&
 (w.theme==null||own(w.theme)&&num(w.end)&&!!obj(w.counts)&&Object.values(w.counts).every(num)&&Array.isArray(w.paid)&&w.paid.length<=3&&w.paid.every((i,j)=>[0,1,2].includes(i)&&w.paid.indexOf(i)===j)&&str(w.day)&&num(w.seen))&&
 !!obj(w.stamps)&&Object.entries(w.stamps).every(([k,q])=>own(k)&&obj(q)&&Number.isInteger(q.n)&&q.n>0&&num(q.at))&&
 Array.isArray(w.wild)&&w.wild.every(str)&&Array.isArray(w.help)&&w.help.length<=99&&w.help.every(q=>Array.isArray(q)&&real(q[0])&&num(q[1]))&&
 (w.news==null||!!obj(w.news)&&own(w.news.theme)&&typeof w.news.first==='boolean'&&(w.news.kind==null||real(w.news.kind)))
}
// ---- Counting. Everything counted here is something players already do.
function weekStep(id,n=1){let w=weekOn();if(w)w.counts[id]=(w.counts[id]||0)+n}
function stepCount(i){
 let w=weekOn(),[id,,goal]=weekTheme().steps[i];if(id==='green')w.counts.green=max(w.counts.green||0,...state.tanks.map(t=>stats(t).green));
 return min(goal,w.counts[id]||0)
}
const stepReady=i=>stepCount(i)>=weekTheme().steps[i][2]&&!weekOn().paid.includes(i),weekReady=()=>!!weekOn()&&[0,1,2].some(stepReady),stepsDone=()=>weekOn().paid.length;
function claimStep(i){
 let w=weekOn();if(!w||!stepReady(i))return;
 w.paid.push(i);state.coins+=WEEKPAY;gain('step');if(w.paid.length===3){giveStamp(now());show('stamped');fanfare('grand')}else fanfare('star');save()
}
const weekBoost=k=>weekTheme()?.likes(k)?WEEKBOOST:1;
// The species that most needs it, first among those the theme is about and then among all the ones you have met.
function helpedKind(k){
 let at=a=>state.reserve?storyAt(groupFor(a),now()):storyStart[redList[a][0]],most=a=>a.sort((a,b)=>at(a)-at(b))[0],list=realKinds.filter(met);return most(list.filter(weekThemes[k].likes))||most(list)||null
}
function giveStamp(n){
 let w=state.weeks,k=w.theme,q=w.stamps[k]??={n:0,at:n},kind=helpedKind(k);q.n++;q.at=floor(n);gain('stamp');
 if(kind){w.help.push([kind,floor(n)]);if(w.help.length>99)w.help.shift();storyCheck()}
 stampAt=T;w.news={theme:k,first:q.n===1,...(kind&&{kind})}
}
// Five weeks at most can lift one species. Its young still have to be raised.
function weekHelps(kind){let r=state.reserve;return !r?[]:(state.weeks?.help||[]).filter(q=>q[0]===kind).slice(0,5).map(q=>({at:max(q[1],r.at),week:true}))}
// ---- Two wild visitors a day wait on the land side of the map, until four have been spotted.
function visitorsOut(n=now()){
 let w=weekOn();if(!w)return [];
 let done=w.counts.spot||0,today=w.day===dateKey(n)?w.seen:0,left=min(SPOTDAY-today,SPOTGOAL-done);if(left<1)return [];
 let open=openAreas(),busy=[seasonFind(n)?.spot,state.wild?.set?.spot],spots=sites.map((_,i)=>i).filter(i=>!farSide(i)&&!spotShut(i,open)&&!busy.includes(i)),r=rng(weekNumber(n)*97+new Date(n).getDay()*13+5);r(9);
 return Array.from({length:SPOTDAY},()=>spots.splice(r(max(1,spots.length)),1)[0]).slice(today).slice(0,left).filter(s=>s!=null).map((spot,i)=>({spot,who:(done+i)%3}))
}
let sighted=0;
function spotVisitor(q){
 let w=weekOn(),n=now();if(!visitorsOut(n).some(a=>a.spot===q.spot))return;
 if(w.day!==dateKey(n)){w.day=dateKey(n);w.seen=0}w.seen++;weekStep('spot');sighted=q.who;let name=weekTheme().wild[q.who][0];if(!w.wild.includes(name))w.wild.push(name);
 fanfare('star');show('sighted');save()
}
function mapVisitor(q,u,v){
 let b=round(abs(sin(T*2.6+q.spot))*3),x=u+8,y=v-7-b,icon=weekTheme().wild[q.who][1];
 oval(x,v+1,7,2,'#24152f66');alpha(.45+.25*sin(T*4+q.spot),()=>oval(x,y,10,9,'w'));spr(icon,x,y);
 for(let i=0;i<3;i++)if(sin(T*4+i*2.1+q.spot)>.3)dot(x+[-10,9,2][i],y+[-4,-6,-10][i],'g');hit('Spot the wild visitor',x-13,y-11+b,26,25,()=>spotVisitor(q))
}
// ---- Introductions, once and only when nothing else is on the screen.
function announceWeek(){
 let w=weekOn();if(!w||panel||game||down||watching||zoom||tool||document.hidden||until>now()||state.menus?.news.length)return;
 if(!w.intro){show('newweeks');fx('win');return}
 if(w.news)return show('stamped');
 if(w.told!==w.end){w.told=w.end;notify(weekTheme().name+' has begun! See Goals');save()}
}
const weekDays=()=>{let n=Math.ceil((weekOn().end-now())/DAY);return n<2?'Last day':n+' days left'};
function weekPicture(k,x,y,w,h){
 let q=weekThemes[k],[sky,,phase='Day']=q.pic,s=seasonOf();
 frame(x-2,y-2,w+4,h+5,'n','a','j');ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();gardenView(x,y,w,h,sky,phase,s);
 if(k==='pond'){oval(x+w*.5,y+h-2,w*.36,h*.3,'#246c91');oval(x+w*.5,y+h-1,w*.33,h*.24,'#308db2');for(let i=0;i<4;i++)rect(x+w*.26+i*w*.13+sin(T+i)*3,y+h-9+i%2*4,9,1,'x')}
 q.wild.forEach(([,icon],i)=>{let u=x+w*(.2+.3*i)+sin(T*.7+i*2)*4,v=y+h*(k==='pond'?.72:k==='bugs'?.7:.45)+sin(T*1.7+i*2)*3;spr(icon,round(u),round(v))});ctx.restore()
}
function newWeeksView(){
 if(!weekOn())return dismiss();
 let y=modalBox(318,'Nature Weeks'),x=X-85,k=weekOn().theme,seen=fn=>()=>{state.weeks.intro=true;state.weeks.told=state.weeks.looked=state.weeks.end;save();fn()};hits.at(-1).fn=seen(dismiss);
 weekPicture(k,x+2,y+2,166,58);txt('Something new on the Noticeboard',X,y+69,'j');
 [['goalList','Each Monday brings a new theme, based on real work for wildlife. It has three small steps.'],['heart','There is no rush. One short visit a day is plenty, and every theme comes round again.'],['leaf','Finish all three for a stamp, a piece for your shop and a little help for one species in your story.']].forEach(([icon,line],i)=>{
 let v=y+82+i*54;frame(x,v,170,51,'w','d','g');spr(icon,x+16,v+23);let n=wrap(line,132).length;textBlock(line,x+32,v+25-n*5,132,'b','left',10)});
 btn('See this week',x,y+247,112,29,seen(openWeek),'green','goalList');btn('Later',x+114,y+247,56,29,seen(dismiss),'gold')
}
function openWeek(){let w=weekOn();if(!w)return;if(w.looked!==w.end){w.looked=w.end;save()}show('natureweek')}
// Goals has a red mark for a new week and for a step that is ready to collect.
const weekCall=()=>!!weekOn()&&(weekReady()||weekOn().looked!==weekOn().end);
// Takes the player to where a step is done.
function goStep(id){
 if(id==='spot'||id==='traps'){mapSide=0;return openMap()}
 if(id==='trip')return openTrip();
 if(!tank())return notify('Buy a tank first');
 dismiss();if(scene!=='home')changeView('home');
 if(id==='photos'||id==='finds')return tank().pet?show('explore'):notify('Choose a tank with a critter first');
 if(id==='jobs')return show('clock');
 show('shop')
}
function weekView(){
 if(!weekOn())return dismiss();
 let w=weekOn(),q=weekTheme(),y=modalBox(333,q.name),x=X-85;
 weekPicture(w.theme,x+2,y+2,166,50);txt(q.lead,X,y+59,'b');{let s=weekDays(),n=tw(s)+9;frame(x+165-n,y+5,n,14,'w','k','w',1);txt(s,x+165-n/2,y+8,'b')}
 q.steps.forEach(([id,words,goal,icon],i)=>{
 let v=y+72+i*42,n=stepCount(i),paid=w.paid.includes(i),done=n>=goal;frame(x,v,170,40,paid?'#e1f3bc':'w',paid?'j':'d',paid?'w':'g');spr(icon,x+15,v+20);
 textBlock(words,x+29,v+(wrap(words,88).length>1?5:9),88,'b','left',10);if(wrap(words,88).length<2){rect(x+29,v+24,62,6,'k');rect(x+30,v+25,60,4,'D');rect(x+30,v+25,round(60*n/goal),4,'l');txt(n+'/'+goal,x+95,v+23,'c','left')}else txt(n+'/'+goal,x+29,v+27,'c','left');
 if(paid){spr('tick',x+145,v+20);hit('Step '+(i+1)+' done',x+120,v+4,48,32,()=>notify('All done!'))}else{btn(done?'+'+WEEKPAY:'Go',x+122,v+7,43,26,()=>done?claimStep(i):goStep(id),done?'green':'gold',done?'coin':'');hits.at(-1).label=done?'Claim step '+(i+1):'Go to step '+(i+1)}
 });
 let v=y+200;frame(x,v,170,31,'#e8f4c8','j','w');goodMark(x+7,v+10);textBlock(q.boost,x+25,v+6,140,'b','left',10);
 btn('Real story',x,y+235,84,26,()=>show('weekstory'),'gold','book');btn('Stamps',X+1,y+235,84,26,()=>openStamps(w.theme),'gold');btn('Noticeboard',x,y+264,170,26,()=>show('goals'),'green','goalList')
}
function weekStoryView(){
 if(!weekOn())return dismiss();
 let k=weekOn().theme,q=weekThemes[k],tall=q.story.reduce((a,s)=>a+wrap(s,154).length*10+15,wrap(q.home,154).length*10+26),y=modalBox(tall+136,'The real story'),x=X-85;
 weekPicture(k,x+2,y+2,166,46);let v=y+56,n;
 for(let line of q.story){n=wrap(line,154).length;frame(x,v,170,n*10+12,'w','d','g');textBlock(line,X,v+7,154,'b','center',10);v+=n*10+15}
 n=wrap(q.home,154).length;frame(x,v,170,n*10+26,'#e8f4c8','j','w');txt('Try it at home',X,v+6,'j');textBlock(q.home,X,v+19,154,'b','center',10);
 btn('Back to the week',x,v+n*10+32,170,28,openWeek,'green')
}
function sightedView(){
 let w=weekOn();if(!w)return dismiss();let q=weekTheme(),[name,icon,fact]=q.wild[sighted],n=min(SPOTGOAL,w.counts.spot||0),more=visitorsOut().length,y=modalBox(234,'You spotted one!'),x=X-85;
 gardenBack(q,x+2,y+2,166,66);alpha(.5,()=>oval(X,y+35,31,29,'h'));spr(icon,X,y+35+round(sin(T*2)),3);txt(name,X,y+77,'j');
 textBlock(fact,X,y+91,160,'b');for(let i=0;i<SPOTGOAL;i++){let u=X-26+i*14;rect(u,y+128,11,11,'k');rect(u+1,y+129,9,9,i<n?'l':'D');if(i<n)rect(u+1,y+129,9,2,'m')}
 txt(n>=SPOTGOAL?'All four spotted!':more?'One more is waiting on the map':'Two more tomorrow',X,y+146,'c');
 btn('Back to the map',x,y+162,112,28,()=>show('wild'),'green','map');btn('Week',x+114,y+162,56,28,openWeek,'gold')
}
function gardenBack(q,x,y,w,h){frame(x-2,y-2,w+4,h+5,'n','a','j');ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();gardenView(x,y,w,h,q.pic[0],q.pic[2]||'Day',seasonOf());ctx.restore()}
// ---- Stamps. A stamp looks like a real one, with a notched edge.
const stampInks={toads:['#46548a','n'],river:['#a8dfe0','z'],eels:['#cfeaf5','A'],hedgehogs:['#dff0b0','j'],butterflies:['#cfeaf5','s'],night:['#46548a','z'],bugs:['#ffe3a8','e'],pond:['#a8dfe0','t']};
function stampArt(k,x,y,have=true){
 let [paper,edge]=have?stampInks[k]:['D','C'];rect(x-17,y-20,35,41,'k');rect(x-16,y-19,33,39,have?'w':'C');
 for(let i=0;i<8;i++)for(let v of [y-20,y+20])rect(x-15+i*4,v,2,1,have?'w':'C');for(let i=0;i<10;i++)for(let u of [x-17,x+17])rect(u,y-18+i*4,1,2,have?'w':'C');
 rect(x-13,y-16,27,33,edge);rect(x-12,y-15,25,31,paper);spr(weekThemes[k].icon,x,y,1,false,have?{}:Object.fromEntries(keys(P).map(c=>[c,'wD'.includes(c)?'D':'B'])))
}
let stampPick='butterflies',stampAt=0;
function openStamps(k=themeKeys.find(k=>state.weeks?.stamps[k])||themeKeys[0]){stampPick=k;show('stamps')}
function stampsView(){
 let y=modalBox(341,'Nature Week stamps'),x=X-85,w=state.weeks||{stamps:{},wild:[]},k=stampPick,q=weekThemes[k],got=w.stamps[k],piece=weekPieces[q.piece];
 themeKeys.forEach((a,i)=>{let u=x+i%4*43,v=y-2+floor(i/4)*49,on=a===k,s=w.stamps[a];frame(u,v,41,48,on?'y':'w',on?'j':'d',on?'m':'g');stampArt(a,u+20,v+23,!!s);if(s?.n>1){frame(u+22,v+33,18,13,'w','k','w',1);txt('×'+s.n,u+31,v+36,'b')}hit(weekThemes[a].name+' stamp',u,v,41,48,()=>{stampPick=a;chime(520)})});
 y+=43;txt(q.name,X,y+61,'j');txt(got?'Earned '+(got.n>1?got.n+' times, last on ':'on ')+dateWords(got.at):k===w.theme?'On now. Finish its three steps.':'This theme will come round.',X,y+73,'c');
 frame(x,y+86,170,56,got?'#e8f4c8':'w',got?'j':'d','g');ctx.save();ctx.beginPath();ctx.rect(x+3,y+89,52,50);ctx.clip();let show1=()=>weekArt(q.piece,x+29,y+138,1);got?show1():alpha(.35,show1);ctx.restore();
 txt(piece[0],x+60,y+93,'j','left');if(got){textBlock(piece[6],x+60,y+105,62,'b','left',9);btn(onShow(q.piece)?'See it':'Place',x+124,y+101,42,25,()=>placeMoon(q.piece),'green')}else textBlock('Comes with the stamp, for your shop floor.',x+60,y+105,104,'b','left',9);
 frame(x,y+146,170,64,'w','d','g');txt('Wild visitors',X,y+151,'c');
 q.wild.forEach(([name,icon,,short=name],i)=>{let u=x+29+i*56,has=w.wild.includes(name);spr(icon,u,y+172,1,false,has?{}:Object.fromEntries(keys(P).map(c=>[c,'C'])));if(!has)txt('?',u,y+168,'b');textBlock(has?short:'Not yet',u,y+187,54,has?'b':'c','center',9)});
 btn('Field book',x,y+225,84,28,()=>{tab=0;show('book')},'gold','book');btn(weekOn()?'This week':'Done',X+1,y+225,84,28,weekOn()?openWeek:dismiss,'green')
}
function stampedView(){
 let w=state.weeks,a=w?.news;if(!a)return dismiss();let q=weekThemes[a.theme],piece=weekPieces[q.piece],y=modalBox(a.first?285:221,q.name+' complete!'),x=X-85,done=fn=>()=>{delete w.news;save();fn()};hits.at(-1).fn=done(dismiss);
 if(panel!=='stamped')return;gardenBack(q,x+2,y+2,166,70);let f=clamp((T-stampAt)*3,0,1),drop=round((1-f)*(1-f)*26);alpha(.5,()=>oval(X,y+37,33,31,'h'));stampArt(a.theme,X,y+37-drop);for(let i=0;i<8;i++)if(sin(T*3+i*1.7)>0)dot(X+round(cos(i*.8)*36),y+37+round(sin(i*.8)*28),'w');
 txt(a.first?'A new stamp for your Field book!':'Another stamp for your Field book!',X,y+81,'j');let v=y+96;
 frame(x,v,170,38,'#e8f4c8','j','w');if(a.kind){petSprite({kind:baseOf(a.kind),breed:breedOf(a.kind),coat:0},x+18,v+19,1,false,{},false);textBlock('Your week helped the '+plural(realName(a.kind),2)+' in your story a little.',x+36,v+9,128,'b','left',10)}else textBlock('Every little helps.',X,v+14,150,'b');v+=42;
 if(a.first){frame(x,v,170,56,'w','d','g');ctx.save();ctx.beginPath();ctx.rect(x+3,v+3,52,50);ctx.clip();weekArt(q.piece,x+29,v+52,1);ctx.restore();txt(piece[0],x+111,v+8,'j');textBlock('Yours to keep, for your shop floor.',x+111,v+21,104,'b','center',10);v+=60}
 v+=4;if(a.first)btn('Place it',x,v,84,27,done(()=>placeMoon(q.piece)),'gold');else btn('Stamps',x,v,84,27,done(()=>openStamps(a.theme)),'gold');btn('Lovely!',X+1,v,84,27,done(dismiss),'green')
}
// The card on the Noticeboard.
function weekCard(y){
 let w=weekOn(),q=weekTheme(),x=X-86,n=stepsDone(),ready=weekReady();
 frame(x,y,172,76,ready?'#e8f4c8':'w',ready?'j':'d','g');stampArt(w.theme,x+24,y+27);txt(q.name,x+48,y+8,'j','left');txt(weekDays(),x+48,y+21,'c','left');
 for(let i=0;i<3;i++){let u=x+48+i*38,c=stepCount(i),g=q.steps[i][2],paid=w.paid.includes(i);rect(u,y+35,35,8,'k');rect(u+1,y+36,33,6,'D');rect(u+1,y+36,round(33*c/g),6,paid?'j':'l');if(paid)rect(u+1,y+36,33,2,'m')}
 btn(ready?'Collect your coins':n===3?'All done! See the week':'See the week',x+5,y+49,162,23,openWeek,ready?'green':'gold');hits.at(-1).label='Nature Week'
}
function weekTips(){
 if(!weekOn()||menuShut('Goals'))return [];let q=weekTheme();
 return weekReady()?[['A Nature Week step is done! Tap here to collect it.',openWeek]]:visitorsOut().length&&!menuShut('Map')?[['A wild visitor is on the Wildlife map. Tap here to go and look.',()=>goStep('spot')]]:stepsDone()<3?[['It is '+q.name+'! Tap here for three small things to do this week.',openWeek]]:[]
}
// ---- The pieces for the shop floor.
function weekArt(k,x,y,dir=1){
 let night=clockPhase()==='Night',f=round(sin(T*1.3)*1);
 if(k==='flutterhouse'){
 oval(x,y-1,9,2,'#24152f55');rect(x-2,y-17,5,17,'k');rect(x-1,y-17,3,16,'c');rect(x-1,y-17,1,16,'e');
 rect(x-9,y-39,19,23,'k');rect(x-8,y-38,17,21,'t');rect(x-8,y-38,3,21,'v');rect(x+6,y-38,3,21,'a');for(let i=0;i<9;i++)rect(x-3-i,y-47+i,7+2*i,1,'k');for(let i=1;i<8;i++)rect(x-2-i,y-47+i,5+2*i,1,i%3?'d':'e');
 for(let i=0;i<3;i++){rect(x-5+i*5,y-34,2,12,'k');rect(x-5+i*5,y-34,1,12,'b')}rect(x-8,y-19,17,2,'j');
 [['o',0],['y',2.2],['q',4.1]].forEach(([c,q],i)=>{let u=round(x+cos(T*.7+q)*(12+i)),v=round(y-31+sin(T*1.1+q)*11),w=sin(T*9+i)>0?1:3;rect(u-w,v-1,w,3,c);rect(u+1,v-1,w,3,c);rect(u,v-1,1,3,'k')})
 }else if(k==='owllamp'){
 oval(x,y-1,10,2,'#24152f55');legs(x,y,7,7);rect(x-10,y-10,21,4,'k');rect(x-9,y-9,19,2,'e');
 let on=night?.34:.12;alpha(on+.05*sin(T*2),()=>oval(x,y-26,18,18,'g'));
 oval(x,y-20,10,11,'k');oval(x,y-20,9,10,'c');oval(x,y-18,6,7,'d');for(let i=0;i<6;i++)rect(x-4+i%3*4-(i>2?0:0),y-19+floor(i/3)*4,2,2,'f');
 oval(x,y-31,10,8,'k');oval(x,y-31,9,7,'d');for(let d of [-1,1]){rect(x+d*8-1,y-40,3,4,'k');rect(x+d*8,y-38,1,3,'e');oval(x+d*4,y-31,4,4,'k');oval(x+d*4,y-31,3,3,night?'h':'g');rect(x+d*4,y-32,2,3,'k')}
 rect(x-1,y-29,3,3,'k');rect(x,y-29,1,2,'f');
 }else if(k==='bughotel'){
 oval(x,y-1,18,2,'#24152f55');rect(x-17,y-34,35,34,'k');rect(x-16,y-33,33,32,'c');for(let i=0;i<9;i++)rect(x-20+i*2,y-33-i,41-4*i,2,'k');for(let i=1;i<8;i++)rect(x-18+i*2,y-32-i,37-4*i,1,i%2?'r':'o');
 for(let [a,b] of [[-15,-31],[1,-31],[-15,-16],[1,-16]])rect(x+a,y+b,15,14,'b');
 for(let i=0;i<9;i++){let u=x-14+i%3*5,v=y-30+floor(i/3)*4;oval(u+1,v+1,2,2,'f');dot(u+1,v+1,'k')}
 for(let i=0;i<4;i++){rect(x+2+i%2*7,y-30+floor(i/2)*6,6,5,'k');oval(x+4+i%2*7,y-28+floor(i/2)*6,2,2,'d');dot(x+4+i%2*7,y-28+floor(i/2)*6,'f')}
 for(let i=0;i<12;i++)rect(x-14+i*37%13,y-14+i*5%11,3,2,i%3?'d':'e');for(let i=0;i<5;i++)line(x+2+i*3,y-3,x+3+i*3,y-14,i%2?'m':'l');
 rect(x-16,y-18,33,2,'e');rect(x-1,y-33,2,32,'e');let u=x-12+round((sin(T*.35)+1)*11);rect(u-1,y-21,4,3,'k');rect(u,y-21,2,2,'r')
 }else if(k==='pondtub'){
 oval(x,y-1,18,2,'#24152f55');for(let j=0;j<14;j++){let w=17-floor(j/5);rect(x-w-1,y-15+j,2*w+3,1,'k');rect(x-w,y-15+j,2*w+1,1,j===3||j===10?'B':'d');for(let i=-3;i<4;i++)if(j!==3&&j!==10)dot(x+i*5,y-15+j,'c')}rect(x-14,y-1,29,1,'k');
 oval(x,y-15,18,5,'k');oval(x,y-15,16,4,'z');oval(x,y-15,15,3,'s');rect(x-9+f,y-16,6,1,'x');rect(x+3-f,y-14,7,1,'q');
 oval(x+6,y-15,5,2,'j');oval(x+6,y-15,4,1,'l');bloom(x+6,y-18,'i');for(let i=0;i<4;i++){let u=x-13+i*3,h=15+i*37%9;line(u,y-14,u+round(sin(T+i)),y-14-h,i%2?'j':'l');if(i%2)rect(u-1+round(sin(T+i)),y-15-h,2,5,'c')}
 let u=x+round(sin(T*.8)*11),v=y-31+round(sin(T*1.9)*4);rect(u-4,v,8,1,'s');rect(u+4,v-1,2,2,'z');for(let d of [-1,1])alpha(.8,()=>rect(u-1,v+d*(2+floor(T*13)%2),4,1,'w'))
 }else if(k==='toadsign'){
 oval(x,y-1,8,2,'#24152f55');rect(x-2,y-20,4,20,'k');rect(x-1,y-20,2,19,'B');rect(x-1,y-20,1,19,'C');
 for(let j=0;j<25;j++){let w=floor(j*.56)+1;rect(x-w-1,y-46+j,2*w+3,1,'k')}for(let j=2;j<24;j++){let w=floor(j*.56);rect(x-w,y-46+j,2*w+1,1,'r')}for(let j=7;j<21;j++){let w=floor(j*.56)-3;rect(x-w,y-46+j,2*w+1,1,'w')}rect(x-14,y-21,29,1,'k');
 rect(x-4,y-30,8,5,'k');rect(x-3,y-32,2,2,'k');rect(x+2,y-32,2,2,'k');rect(x-6,y-27,3,3,'k');rect(x+3,y-27,3,3,'k');dot(x-2,y-31,'y');dot(x+2,y-31,'y')
 }else if(k==='riverkit'){
 oval(x,y-1,18,2,'#24152f55');line(x-12*dir,y-2,x-5*dir,y-37,'k',3);line(x-12*dir,y-2,x-5*dir,y-37,'e');oval(x-3*dir,y-39,8,6,'k');oval(x-3*dir,y-39,6,4,'u');for(let i=0;i<5;i++)rect(x-3*dir-5+i*2,y-41,1,5,'v');for(let j=0;j<8;j++)rect(x-3*dir-5+floor(j/2),y-36+j,11-2*floor(j/2),1,j%2?'v':'u');
 oval(x+7*dir,y-10,11,10,'k');oval(x+7*dir,y-10,10,9,'t');oval(x+5*dir,y-12,5,5,'v');rect(x+7*dir-3,y-23,7,5,'k');rect(x+7*dir-2,y-22,5,4,'v');spr('tBottle',x+7*dir+6,y-20);
 for(let d of [0,8]){let u=x-14*dir+(dir>0?d:-d)-3;rect(u-1,y-15,8,15,'k');rect(u,y-14,6,10,'r');rect(u,y-14,2,10,'o');rect(u-2,y-5,11,5,'k');rect(u-1,y-4,9,3,'r')}
 }else if(k==='eelbasket'){
 oval(x,y-1,18,2,'#24152f55');for(let i=0;i<31;i++){let w=8+round(4*sin(i/31*3.1))-(i>25?i-25:0);let u=x+(i-15)*dir;rect(u,y-11-w,1,2*w+1,'k');rect(u,y-10-w,1,2*w-1,i%5===0?'c':'f');for(let j=-w+1;j<w;j+=3)rect(u,y-11+j+(i%4>1?1:0),1,1,'d')}
 oval(x-15*dir,y-11,4,8,'k');oval(x-15*dir,y-11,3,7,'b');let p=round((sin(T*.8)+1)*2.5);for(let j=0;j<7+p;j++)rect(x-(14+j)*dir,y-11+round(sin(j*.6+T*2)),2,4,j>4+p?'A':'B');rect(x-(20+p)*dir,y-11+round(sin(T*2+3.6)),1,1,'w');rect(x-12,y-2,4,2,'k');rect(x+9,y-2,4,2,'k')
 }else if(k==='hoghouse'){
 oval(x,y-1,18,2,'#24152f55');rect(x-16,y-22,33,22,'k');rect(x-15,y-21,31,20,'d');for(let j=0;j<4;j++)rect(x-15,y-17+j*5,31,1,'c');for(let i=0;i<8;i++)rect(x-19+i,y-23-i,39-2*i,1,'k');for(let i=1;i<7;i++)rect(x-18+i,y-23-i,37-2*i,1,i%2?'j':'l');for(let i=0;i<6;i++)rect(x-12+i*5,y-27-i%2,3,1,'m');
 let u=x-5*dir;rect(u-7,y-14,15,14,'k');rect(u-6,y-13,13,12,'n');let peep=round((sin(T*.6)+1)*2);ctx.save();ctx.beginPath();ctx.rect(u-6,y-13,13,12);ctx.clip();spr('Hedgehog',u-8*dir+peep*dir,y-6,1,dir<0);ctx.restore();for(let i=0;i<7;i++)rect(x-15+i*5,y-2-i%2,4,2,i%3?'f':'e');spr('leaf',x+11*dir,y-4)
 }
}
