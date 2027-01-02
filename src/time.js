// Time moving on, awake or away: needs, growth, chores, health, leaving and coming home.
// Only three days of hunger or thirst sends a resident exploring. Low fun makes it sulk, and dirt harms its health.
const LEAVE_HOURS=72,WARN_HOURS=24,SULK_HOURS=8;
// The name of a species in full, and of one critter. The first kind keeps its short name until another kind turns up.
const realName=k=>breeds[k]?redList[k][1]:k,callKind=k=>kindOf({kind:k}),kindOf=p=>p.breed?idOf(p):breeds[p.kind]?.some(q=>state.sorts?.[q])?realName(p.kind):p.kind,
// Two critters of one kind, for pairs, partners and young.
sameKind=(a,b)=>a.kind===b.kind&&(a.breed||0)===(b.breed||0);
const petName=p=>p.name||'Your critter',leaving=p=>(p.low||0)>=WARN_HOURS,sulking=p=>p.fun<10&&(p.glum||0)>=SULK_HOURS;
function leaveTime(p){let h=max(1,Math.ceil(LEAVE_HOURS-p.low));return h<24?h+'h':floor(h/24)+'d'+(h%24?' '+h%24+'h':'')}
function lacking(p){let a=[p.food<10&&'food',p.drink<10&&'water'].filter(Boolean);return a.join(' and ')||'food and water'}
function goneNote(t){return (t.gone.side?'Everybody here':t.gone.shoal?'Your shoal':t.gone.mate?'Your pair':petName(t.gone.pet))+' went exploring after three hard days. Tap here to bring it home.'}
function leaveBay(t,n){
 let p=t.pet;delete p.reward;
 historyEvent(t,n,'leaf',(p.name||p.kind)+' went exploring.');
 t.gone={pet:p,at:n};if(t.young){t.gone.young=t.young;delete t.young}if(t.mate){t.gone.mate=t.mate;delete t.mate;delete t.court}if(t.shoal){t.gone.shoal=t.shoal;delete t.shoal}if(t.side){t.gone.side=t.side;delete t.side}
 t.pet=null;t.plan=null;t.note=goneNote(t)
}
// The same resident returns with its name, age, bond and memories.
function comeHome(t,n){
 let p=t.gone.pet,m=t.gone.mate,b=t.gone.young,g=t.gone.shoal,s=t.gone.side;delete t.gone;if(b)t.young=b;if(g)t.shoal=g;if(s)t.side=s;t.plan=null;t.note='';
 for(let a of [p,m,...(g||[]),...sideFolk(t)])if(a)Object.assign(a,{food:48,drink:80,fun:65,energy:100,health:max(60,a.health),low:0,glum:0,next:n+3.5*HR,home:n});
 if(m)t.mate=m;t.pet=p;t.tipDue=n+HR/2;routine(t,p);initLife(p);
 thought(p,n,'I came home. You made it cosy again!','heart');historyEvent(t,n,'heart',(p.name||p.kind)+' came home.')
}
function callHome(t){
 let k=t.gone?.pet.kind;if(!k||t.chores.length||!homeFits(k,stats(t),t.gone.pet))return false;
 t.plan={kind:k,back:true,due:now()+60000,start:now()};t.note='';save();return true
}
// Giving the bay to someone new is the only way to lose an explorer, so always ask.
function letGo(t,then){
 let b=t.gone.young;if(b&&carrierFull())return notify('Make room for the baby first');
 ask('Give this bay to someone new? '+petName(t.gone.pet)+' will stay in the wild for good.'+(b?' The baby will come to your carrier.':''),()=>{if(b)bagYoung(b,now());for(let p of residents(t.gone))if(p.name)remind(p,now());delete t.gone;t.note='';t.plan=null;dismiss();then()})
}
function answerNote(t){if(t.gone)show('recall');else invite(t)}
function recallView(t){
 let p=t?.gone?.pet;if(!p||t.plan)return dismiss();
 let y=modalBox(312,p.name?p.name+' went exploring':'Gone exploring'),fits=homeFits(p.kind,stats(t),p),jobs=t.chores.length;
 frame(X-86,y,172,60,'w','d','g');
 box(X-81,y+5,46,49,'a');box(X-80,y+6,44,46,'t');oval(X-58,y+44,17,4,'j');
 petSprite(p,X-58,y+30+sin(T*2),stage(p)==='Baby'?1:2,false,{},false);
 textBlock('I got hungry and went to find food. Make it cosy and I will come home!',X+25,y+7,112,'b');
 txt('To bring '+(p.name||'it')+' home',X,y+70,'j');
 [[fits,'leaf',fits?'The habitat is right':species[p.kind][1]],[!jobs,'brush',jobs?jobs+' chore'+(jobs>1?'s':'')+' to clean up':'The tank is tidy']].forEach(([ok,icon,label],i)=>{
 let v=y+84+i*35;frame(X-85,v,170,33,ok?'#e1f3bc':'w',ok?'j':'d',ok?'m':'g');spr(ok?'tick':icon,X-72,v+16);
 let lines=wrap(label,136);lines.forEach((l,j)=>txt(l,X-59,v+17-floor(lines.length*5.5)+j*11,'b','left'))
 });
 if(!fits)btn('Fix the habitat',X-85,y+161,170,31,()=>{dismiss();t.water&&stats(t).clean<CLOUDY?openWaterTank():openShop(t.water?'pondweed':'soil')},'green','shop');
 else if(jobs)btn('Start cleaning',X-85,y+161,170,31,()=>{task=t.chores[0];tool='brush';dismiss()},'green','brush');
 else btn('Call '+(p.name||'it')+' home',X-85,y+161,170,31,()=>{if(callHome(t)){dismiss();notify('It heard you! It is on its way.')}},'green','heart');
 btn('Look at the tank',X-85,y+197,170,25,dismiss,'gold');
 btn('Welcome a new critter',X-85,y+227,170,25,()=>letGo(t,()=>invite(t)),'dark')
}
function backView(p){
 if(!p?.name)return dismiss();
 let y=modalBox(232,p.name+' is home!');
 box(X-46,y+3,92,66,'a');box(X-45,y+4,90,63,'t');oval(X,y+57,32,6,'j');
 let nap=dozing(tank());petSprite(p,X,y+37-(nap?0:abs(sin(T*4))*5),stage(p)==='Baby'?2:3,false,{},nap);
 if(nap)txt('z',X+26,y+12+sin(T*2)*2,'w');else for(let j=0;j<3;j++)spr('heart',X-28+j*28,y+13+sin(T*3+j)*3);
 textBlock(p.name+(nap?' is asleep until '+wakeHour(p)+'. '+(tank().breakfast?'Breakfast is out.':'Leave breakfast out for it?'):' remembers you. Offer a meal now.')+(nap?'':' A filled dish and plants to eat help while you are away.'),X,y+80,156,'b');
 if(!nap)btn('Feed '+p.name,X-82,y+129,164,29,()=>openFeed(tank()),'green','food');
 else if(!tank().breakfast)btn('Leave breakfast',X-82,y+129,164,29,()=>openFeed(tank()),'green','food');
 btn('Welcome home',X-82,y+163,164,25,dismiss,'gold')
}
function stage(p,n=p.held??now()){return p.grown||p.awards.includes('Growing up')?'Adult':n-p.born>=DAY?'Juvenile':n-p.born>=HR?'Young':'Baby'}
function ageFactor(p,n){return ['Baby','Young','Juvenile','Adult'].indexOf(stage(p,n))}
function hasJob(t,name,i){return t.chores.some(j=>j.name===name&&(i===undefined||i===j.i))}
function addJob(t,name,i){
 if(!t.cells[i]||hasJob(t,name,i)||t.chores.length>=12)return;
 t.chores.push({name,i})
}
function spot(t,i=27){
 for(let k=0,n=t.cells.length;k<n;k++){let j=(i+k*13)%n,a=t.cells[j];if(!(t.water&&!bedTile(j))&&!a.o&&a.ref==null&&!t.chores.some(q=>q.i===j))return j}return t.water?BED*8+i%24:i
}
function sleepAt(p,n){if(p.held)return false;let h=new Date(n).getHours();return n-p.born>=HR/4&&(profileOf(p.kind).nocturnal?h>=9&&h<21:h<9||h>=21)}
// Each side of a shared tank minds its own needs.
function comfort(t,c=stats(t),who){let a=sideFolk(t).includes(who)?who:null;return max(0,((a?homeFits(a.kind,c,a):homeFits(t.pet.kind,c,t.pet)&&(!t.mate||!tempOff(t.mate.kind,c,t.mate)))?100:57)-t.chores.length*8-c.mud*3-floor((t.soiling||0)/5))}
function careAward(p,id,cost){
 if(p.awards.includes(id))return;
 p.awards.push(id);state.coins+=cost;gain('ribbon');
 if(!state.awards.includes(id))state.awards.push(id);
 (state.ribbons??=[]).push({id,who:p.name||p.kind,kind:p.kind})
}
// Needs, health and milestones are shared by a resident and its partner.
function drain(p,wake,joy=1){
 let rate=wake*(1.15-.03*statOf(p,2));
 p.food=max(0,p.food-rate*25);p.drink=isFish(p.kind)?100:max(0,p.drink-rate*25);p.fun=max(0,p.fun-wake*100/3*joy)
}
function thrive(t,p,c,end,h,wake){
 let cosy=comfort(t,c,p),bored=p.fun<10,rest=!wake&&!!t.breakfast,starved=!rest&&min(p.food,p.drink)<10,filthy=!t.water&&cosy<10;
 p.low=starved?p.low+h:0;p.grim=filthy?(p.grim||0)+h:0;
 // One good visit a day keeps anyone well. Hunger, thirst and dirt only do harm after a whole day of it.
 let hard=starved&&wake>0&&p.low>=WARN_HOURS||p.grim>=WARN_HOURS;
 p.glum=bored?(p.glum||0)+wake:0;p.health=clamp(p.health+(hard?-4:bored||starved?0:5)*h,0,100);
 if(cosy>=70)p.good+=h;
 // Too warm or too cold pauses growing up, but never harms anyone.
 if(!tempOff(p.kind,c,p))goodTime(p,h,cosy,rest);
 let share=t.shoal?.includes(p)||sideFolk(t).includes(p)?.4:1;
 if(p.good>=24)careAward(p,'Settled in',30*share);
 if((p.healthy||0)>=120)careAward(p,'Growing up',100*share);
 if(end-p.born>=7*DAY)careAward(p,'First week',75*share);
 if((p.daysPlayed||0)>=10&&end-p.born>=10*DAY)careAward(p,'Best friend',150*share);
 entry(p)
}
// A partner finds the same plants and dishes, without filling the log twice.
function forage(t,p,end,wake){
 if(!wake)return;
 if(p.food<=42){let i=foodTile(t,p);if(i>=0){t.cells[i].yieldPct=0;p.food=min(100,p.food+54);p.lastMeal=p.snackAt=end;p.snackTile=i;p.grazed=(p.grazed||0)+1}}
 if(p.drink<=50){let i=t.cells.findIndex((_,j)=>waterSource(t,j)),pool=i>=0;if(!pool&&dryLife(p.kind))i=juicy(t);if(i>=0){if(pool)drinkSome(t,i,end);p.drink=100;p.sipAt=end;p.sipTile=i}}
}
// Growing up needs health and a decent home. Meals and fun run out within four waking hours, so any unmet need only slows it.
// Real neglect still stops it, because health falls while a critter goes hungry or thirsty.
function goodTime(p,h,cosy=100,rest=false){
 if(p.health<60||cosy<40)return;
 p.healthy=(p.healthy||0)+h*(min(rest?100:min(p.food,p.drink),p.fun)<10||cosy<70?.6:1)
}
function ageWorld(t,c,end,h,wake){
 if(t.water)return agePool(t,c,h);
 t.fog=c.moist>=7?(t.fog||0)+h:0;
 if(t.fog>=8&&!hasJob(t,'Wipe'))addJob(t,'Wipe',13);
 if(t.pet?.kind==='Snail'){t.slime=(t.slime||0)+wake;if(t.slime>=6&&!hasJob(t,'Trail'))addJob(t,'Trail',spot(t,35))}
 let weeds=0;
 for(let [i,a] of t.cells.entries()){
 let rate=a.w>1?0.25:1;
 if(a.o==='grass'){
 let speed=(c.moist>=4&&c.light>=3?1.6:1)*rate;
 a.growth=(a.growth??max(0,(end-a.at)/HR-h))+h*speed;
 if(a.growth>=24)addJob(t,'Trim',i)
 }
 if(a.o==='log'||a.o==='leaves'){
 a.rot=c.moist>=6&&c.light<=2?(a.rot||0)+h*(t.life?.tiny>=SETTLED?.5:1):0;
 if(a.rot>=22)addJob(t,'Mould',i)
 }
 if(a.o==='pond'){
 a.bloom=a.w&&(c.light>=4||c.warm>=5)?(a.bloom||0)+h*(reputation()>=5?.5:1):0;
 if(a.bloom>=22)addJob(t,'Algae',i)
 }
 if(loamy(a)&&covered(a))a.weed=0;
 else if(loamy(a)&&!a.o&&a.ref==null){
 a.weed=(a.weed||0)+h*(a.w?1.4:1)*(neighbors(i,t).some(k=>hasJob(t,'Weed',k))?1.8:1);
 if(a.weed>=22+i%9&&weeds++<2&&t.chores.filter(j=>j.name==='Weed').length<2)addJob(t,'Weed',i)
 }
 if(a.g==='sand'&&!(a.turf==='crust'&&covered(a))||a.o==='leaves'){
 a.scuff=(a.scuff||0)+wake;
 if(a.scuff>=9&&!hasJob(t,'Rake'))addJob(t,'Rake',i)
 }
 }
}
function advance(t,n){
 if(n<=t.last)return;
 let at=max(t.last,n-32*DAY),began=at;
 while(at<n){
 let end=min(n,at+HR/4),c=stats(t),changed=false,p=t.pet;
 let incubating=t.egg&&homeFits(t.egg.kind,c,t.egg);
 if(incubating)end=min(end,at+max(1,HATCH-t.egg.ms));
 if(t.plan&&t.plan.due<=end)end=max(at+1,t.plan.due);
 // Freeze the conditions at the start of the interval, before soil and food change.
 let fit=p?.name&&p.health>=50&&homeFits(p.kind,c,p)&&
 (gardenStage(t)<3||floor(at/HR)!==floor(end/HR))?bayFit(t,c,at):null;
 let growing=fit&&fit.score>=60&&(t.soiling||0)<25;
 if(p){
 if(growing&&gardenStage(t)<3){
 let remaining=round((gardenHours[gardenStage(t)+1]-(t.garden?.hours||0))*HR);
 if(remaining>0)end=min(end,at+remaining)
 }
 if(t.tipDue>at)end=min(end,t.tipDue);
 let boundary=new Date(at);boundary.setMinutes(60,0,0);if(boundary.getTime()>at)end=min(end,+boundary);
 if(at<p.born+HR/4)end=min(end,p.born+HR/4)
 }
 for(let a of t.cells)if(a.w&&a.dry>at)end=min(end,a.dry);
 // Everything that happens is dated with this time, and saves only accept whole milliseconds.
 end=Math.ceil(end);
 let h=(end-at)/HR,sleep=p&&sleepAt(p,at),wake=p&&!sleep?h:0;
 if(!p){delete t.breakfast;delete t.plate}
 ageWorld(t,c,end,h,wake);growEdges(t,h);succession(t,c,at,end,h,sleep);ecosystem(t,c,end,h);liveOn(t,c,at,end);digOn(t,end);taleTime(t,c,at,end);
 if(p){
 for(let a of residents(t))if(a.later&&!sleepAt(a,at))wakeMeal(t,a,end);
 drain(p,wake,joyOf(t,p));
 growGarden(t,fit,growing,at,end,h);eatBreakfast(t,end,wake);freeRange(t,p,end,wake);tend(t,p,end);littleMoments(t,p,end,sleep);livingEvents(t,p,end,sleep,c);visitTip(t,p,end,began);
 p.energy=clamp(p.energy+(sleep?h*12:-h*8),0,100);
 if(sleep)p.next+=end-at;
 if(p.next<=end&&!sleep){addJob(t,'Scoop',spot(t,floor((p.born+at/HR)%54)+4));p.next=end+3.5*HR}
 serveMeal(t,end,wake||sideFolk(t).some(a=>!sleepAt(a,at)));thrive(t,p,c,end,h,wake);if(p.wish)wishSee(t,p,end);
 let m=t.mate;
 if(m){drain(m,wake,joyOf(t,m));forage(t,m,end,wake);m.energy=clamp(m.energy+(sleep?h*12:-h*8),0,100);thrive(t,m,c,end,h,wake);if(m.wish)wishSee(t,m,end);befriend(t,end,h);courtship(t,c,end,h)}
 for(let a of t.shoal||[]){drain(a,wake,joyOf(t,a));forage(t,a,end,wake);a.energy=clamp(a.energy+(sleep?h*12:-h*8),0,100);thrive(t,a,c,end,h,wake)}
 if(t.side){let v=sideView(t);for(let a of sideFolk(t)){let nap=sleepAt(a,at),up=nap?0:h;drain(a,up,joyOf(v,a));forage(t,a,end,up);a.energy=clamp(a.energy+(nap?h*12:-h*8),0,100);thrive(t,a,c,end,h,up);if(a.wish)wishSee(t,a,end)}}
 toyTime(t,end,wake);
 if(t.young)raise(t,c,end,h);
 if(max(...residents(t).map(a=>a.low))>=LEAVE_HOURS&&!t.breakfast)leaveBay(t,end);
 else for(let a of residents(t))growOld(t,a,end)
 }
 tidyCrew(t,end,h);grazeCrew(t,end,h);misting(t,c,end);
 for(let [i,a] of t.cells.entries()){
 if(a.fed&&a.fed<=end){delete a.fed;changed=true}
 if(a.w&&a.dry<=end){
 a.w--;a.dry=end+evap(c,a);changed=true;
 if(a.o==='dish'||a.o==='pond'&&(a.wasFull||a.w===5))addJob(t,'Refill',i);
 if(!a.w&&a.o==='pond')t.chores=t.chores.filter(j=>j.i!==i||j.name!=='Algae')
 }
 }
 if(incubating){
 t.egg.ms=min(HATCH,t.egg.ms+end-at);
 if(t.egg.ms>=HATCH&&homeFits(t.egg.kind,stats(t),t.egg))hatchEgg(t,end)
 }
 if(changed&&!t.note)recheck(t);
 if(!t.pet&&t.plan&&t.plan.due<=end)t.plan.back&&t.gone?comeHome(t,end):arrive(t,end);
 if(camTape)camFilm(t,end);
 at=end
 }
 t.last=n
}
function compost(t,n){
 t.scraps??=0;t.fertiliser??=0;t.bin??=[];
 while(t.scraps>=3){t.bin.push(n+4*HR);t.scraps-=3}
 while(t.bin.length&&t.bin[0]<=n){t.bin.shift();t.fertiliser++}
}
function clean(t,j,n=now()){
 let job=t.chores[j];if(!job)return;let a=t.cells[job.i],id=job.name;
 t.chores.splice(j,1);
 t.soiling=max(0,(t.soiling||0)-18);
 if(t.ever&&id!=='Refill')historyEvent(t,n,'brush',({Scoop:'Scooped the floor',Trim:'Trimmed the grass',Algae:t.water?'Cleaned the glass':'Cleared the pond',...gentleWords,Wipe:'Polished the glass',Trail:'Cleared a snail trail',Mould:'Removed mould',Weed:'Pulled weeds',Rake:'Raked the ground'})[id]+'.','clean'+id,HR);
 if(t.pet&&id!=='Refill')thought(t.pet,n,'You tidied up. Much better!','brush',60000);
 if((id==='Weed'||id==='Rake')&&t.ever)searchFind(t,n,'clean');
 if(id==='Trim'||id==='Scoop'||id==='Weed'){t.scraps=(t.scraps||0)+1;compost(t,n)}
 if(id==='Trim')a.growth=0;
 if(id==='Algae'){a.bloom=0;if(t.water)t.fog=0}
 if(id==='Rake')t.cells.forEach(b=>b.scuff=0);
 if(id==='Wipe')t.fog=0;
 if(id==='Mould')a.rot=0;
 if(id==='Weed')a.weed=0;
 if(id==='Trail')t.slime=0;
 if(gentleWords[id])gentleDone(t,id);
 progress('jobs');fx(jobSound(id));jobPop(t,job);let amount=chores[id][1];state.coins+=amount;if(t.pet?.feeds)t.step=max(7,t.step);
 notify(({Scoop:'Scooped',Trim:'Trimmed',Weed:'Weed pulled',Algae:t.water?'Glass clear':'Pond clear',Refill:'Filled',Wipe:'Glass clear',Rake:'Raked',Mould:'Mould gone',Trail:'Polished',...gentleSays})[id]+'!  +'+amount+' coins');chime(900);
}
function clockPhase(n=now()){
 let d=new Date(n),h=d.getHours()+d.getMinutes()/60;
 return h<6||h>=21?'Night':h<9?'Dawn':h<18?'Day':'Dusk'
}
function jobFits(t,j){
 let a=t.cells[j.i];
 return gentleJobs.includes(j.name)?gentleFits(t,j):({Weed:loamy(a)&&!a.o&&a.ref==null,Trim:a.o==='grass',Mould:['leaves','log'].includes(a.o),Refill:a.o==='pond'||a.o==='dish',Rake:a.g==='sand'||a.o==='leaves',Algae:!!t.water||a.o==='pond'&&!!a.w})[j.name]??true
}
function initLife(p){
 p.coat??=0;p.events??=[];p.knowledge??=[];p.studied??=0;p.readyAt??=0
}
function thought(p,n,s,icon='heart',cool=0){
 if(!p||!s)return;
 initLife(p);
 if(cool&&p.events.some(q=>q.s===s&&q.n>n-cool))return;
 p.events.unshift({s,n,icon});p.events.length=min(p.events.length,32)
}
function livingEvents(t,p,end,sleep,c){
 if(p.asleep!==sleep){
 if(p.asleep!=null)thought(p,end,sleep?'Time to curl up at '+tileName(t,p.nest)+'.':'I woke up. Time to explore!','leaf');
 p.asleep=sleep
 }
 if(sleep)return;
 if(p.food<22)thought(p,end,'I am hungry. I fancy '+favouriteFood(p).toLowerCase()+'.','food',4*HR);
 if(p.drink<25)thought(p,end,'I could use some clean water.','drop',4*HR);
 if(p.fun<20)thought(p,end,'Can we play '+profileOf(p.kind).game+'?','heart',5*HR);
 if(p.fun>65&&min(p.food,p.drink)>60&&comfort(t,c)>70){
 if(p.giftDay47!==dateKey(end)&&end-p.born>4*HR){
 p.giftDay47=dateKey(end);searchFind(t,end,'gift')
 }
 }
}
// Compare once at the end of a real absence. Opening this panel never grants a reward.
// A short break only gets a page for news that matters. Switching apps for a minute should not cost a tap.
const BREAK_MS=30*60000,bigNews=['heart','alert','sulk','shellEgg','carrier','gem'];
let absence=null,awayPage=0;
const freshBabies=()=>[...carried(),...state.tanks.map(t=>t.young)].filter(p=>p?.fresh).length;
function snapshot(t){
 return {level:gardenStage(t),name:t.pet?.name||t.pet?.kind||'',pet:t.pet,stage:t.pet&&stage(t.pet,t.last),totals:{...t.totals},jobs:t.chores.length,
 water:t.cells.reduce((n,a)=>n+(a.w||0),0),wild:t.cells.filter(a=>a.wild>=24).length,shoots:t.cells.filter(a=>a.sprout>=1).length,
 moss:t.cells.filter(a=>a.mossAge>=6).length,compost:t.fertiliser||0,help:Object.fromEntries(helperInfo.map(([k])=>[k,t.help?.[k]?.n||0]))}
}
function resumeWorld(n=now()){
 let s=state,from=max(s.seenAt||0,...s.tanks.map(t=>t.last)),elapsed=n-from;
 if(!s.tanks.length||elapsed<60000||practice){tick(n);return}
 let d=shopData(),visits=d.visits,tips=d.tips,mem=d.pages?.length||0;
 let beforeBait=s.insects?.beds.map(b=>[adultCount(b),b.wet>b.last]);
 let old=s.tanks.map(snapshot),nests=s.tanks.map(t=>!!t.brood),babies=freshBabies(),flown=carried().filter(p=>p.flown).length,coins=s.coins,barrel=s.barrel,found=(s.finds||[]).length;
 startCam(from,n);try{tick(n);stopCam(n)}finally{camTape=null}
 let pages=s.tanks.map((t,j)=>{
 let b=old[j],a=snapshot(t),rows=[],urgent=[];
 if(t.pet&&t.pet===b.pet&&returnGreeting(t,n,elapsed))rows.push(['heart','I knew your footsteps!']);
 function plus(icon,key,label){let d=a[key]-b[key];if(d>0)rows.push([icon,label+'  +'+d])}
 if(a.level>b.level)rows.push(['grass',gardenStages[a.level]+'  +'+a.level*5+'%']);
 if(t.gone&&t.gone.pet===b.pet)urgent.push(['leaf',tw(b.name+' went exploring')>142?'Went exploring':b.name+' went exploring'],['heart','Tap its note to bring it home']);
 let q=t.pet&&needy(t);
 if(q&&leaving(q))urgent.push(['alert','May leave in '+leaveTime(q)],[q.food<10?'food':'drop','It needs '+lacking(q)]);
 else if(t.pet&&sulking(t.pet))rows.push(['sulk','Sulking. Go and play!']);
 if(!b.pet&&a.pet)rows.push(['heart',a.name+(t.pet.home>=from?' came home':t.pet.hatched?' hatched':' moved in')]);
 if(b.pet&&a.pet===b.pet&&a.stage!==b.stage)rows.push(['heart','Grew to '+a.stage]);
 if(t.brood&&!nests[j])rows.push(['shellEgg','An egg in the nest!']);
 else if(t.mate&&t.missed>=from)rows.push(['heart','No egg yet. Trying again']);
 if(t.mate&&t.closer>=from)rows.push(['heart','The pair are '+palNames[palLevel(t.pet,t.mate)].toLowerCase()+' now']);
 if(t.garden?.events.some(a=>a.key==='wish'&&a.at>=from))rows.push(['heart','A little wish came true!']);
 if(residents(t).some(p=>p.farewell>=from))rows.push(['leaf','Free to go, or to stay']);
 for(let [id,icon,title] of [['ate','food','Meals found'],['drank','drop','Drinks taken'],['ripe','grass','Food sources matured'],['tended','leaf','Habitat tasks']]){
 let d=(a.totals[id]||0)-(b.totals[id]||0);if(d)rows.push([icon,title+'  ×'+d])
 }
 plus('shoot' in sprites?'shoot':'grass','shoots','Grass patches');plus('flower','wild','Wildflowers');plus('moss','moss','Mossy rocks');plus('feedplant','compost','Plant food');
 for(let [k,icon,title] of [['feed','feeder','Meals served'],['crew','crew','Messes cleared'],['snail','pondSnail','Algae grazed'],['mist','mister','Soil misted']])if(a.help[k]>b.help[k])rows.push([icon,title+'  ×'+(a.help[k]-b.help[k])]);
 if(t.help?.feed?.on&&!t.help.feed.level)rows.push(['feeder','The feeder is empty']);
 if(t.help?.mist?.on&&!t.help.mist.level)rows.push(['mister','The mister needs water']);
 if(b.water>a.water)rows.push(['drop','Pours evaporated  '+(b.water-a.water)]);
 if(a.jobs)rows.push(['brush','Chores waiting  '+a.jobs]);
 if(t.soiling>=50)rows.push(['brush',t.water?'Cloudy water slows growth':'Stale air slows growth']);
 if(!rows.length)rows.push(['leaf','No big changes in this bay']);
 return {name:bayName(j)+(a.name?'  /  '+tankName(t,90):''),rows,urgent,j}
 });
 let common=[];for(let k in tales)if(s.tales?.[k]?.out>from)common.push(['leaf','Lights in the Deep wood!']);if(tripBack())common.push(['travelCrate','Juniper is back from the '+tripPlaces[s.trips.out.to].name.toLowerCase()+'!']);if(trapReady())common.push([kitOf(s.wild.set)[1],s.wild.set.trap===FISHTRAP&&s.wild.set.kind?saysAt(s.wild.set).told:saysAt(s.wild.set).check]);
 let hatched=freshBabies()-babies;if(hatched>0)common.push(['heart','Babies hatched  +'+hatched]);
 let grew=carried().filter(p=>p.flown).length-flown;if(grew>0)common.push(['carrier',grew===1?'A baby moved to the carrier':'Babies in the carrier  +'+grew]);
 let call=eggCall();if(call)common.push(['shellEgg',call.s.on?'An egg is ready to '+(isFish(call.e.child.kind)?'fan':'turn'):call.s.full?'An egg is ready to hatch':'An egg '+eggWoe(call.e,call.s)]);
 if(beforeBait)s.insects.beds.forEach((b,i)=>{
 let count=adultCount(b)-beforeBait[i][0];
 if(count>0)common.push([baitKinds[b.kind].icon,'Bait '+(i+1)+'   '+baitKinds[b.kind].name+' ready  +'+count]);
 if(b.ages.length&&beforeBait[i][1]&&b.wet<=n)common.push(['drop','Bait tank '+(i+1)+' needs water'])
 });
 if(d.visits>visits)common.push(['shop','Visits  +'+(d.visits-visits)+'   Tips  +'+(d.tips-tips)]);
 if((d.pages?.length||0)>mem)common.push(['book','New memories  +'+(d.pages.length-mem)]);
 if(s.coins>coins)common.push(['coin','Total coins  +'+(s.coins-coins)]);
 if(s.barrel>barrel)common.push(['drop','Free pours  +'+(s.barrel-barrel)]);
 for(let id of (s.finds||[]).slice(found))common.push(['gem','Found '+treasures[id][0]]);
 if(common.length)pages[0].rows.unshift(...common);
 for(let q of pages)q.rows.unshift(...q.urgent);
 if(elapsed<BREAK_MS&&!pages.some(q=>q.rows.some(([icon])=>bigNews.includes(icon)))){s.seenAt=n;return save()}
 pages.sort((a,b)=>!!b.urgent.length-!!a.urgent.length);
 absence={elapsed,pages:pages.flatMap(q=>Array.from({length:Math.ceil(q.rows.length/7)},(_,i)=>({...q,rows:q.rows.slice(i*7,i*7+7)})))};
 s.seenAt=n;save();awayPage=0;
 if(!watching&&!game){
 absence.prior=['','pet','confirm','away'].includes(panel)?'':panel;show('away')
 }
}
function awayView(){
 if(!absence)return dismiss();
 let y=modalBox(322,'While you were away'),a=absence.pages[awayPage];
 txt(elapsedText(absence.elapsed)+' away',X,y+2,'c');txt(a.name,X,y+18,'j');
 a.rows.forEach(([icon,s],j)=>{
 let v=y+34+j*25;frame(X-85,v,170,24,'w','d','h');spr(icon,X-73,v+11);txt(s,X-60,v+8,'b','left')
 });
 let film=camAway(a,y),many=absence.pages.length>1;if(film){btn('Watch recap',many?X+1:X-83,y+215,many?82:166,24,()=>openRecap(a.j),'green')}
 if(many)btn((film?'Next  ':'Next page   ')+(awayPage+1)+'/'+absence.pages.length,X-83,y+215,film?82:166,24,()=>awayPage=(awayPage+1)%absence.pages.length,'gold');
 let more=introOpen('today')&&!practice;if(more)btn('Today',X-83,y+245,82,30,()=>{dismiss();if(!panel)openToday()},'gold','goalList');btn('Continue',more?X+1:X-83,y+245,more?82:166,30,dismiss)
}
