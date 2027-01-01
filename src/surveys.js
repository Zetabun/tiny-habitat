// Wildlife surveys: measure a wild catch, note its markings and let it go. The same one may come to a trap again weeks later.
// state.surveys: list holds each animal counted {id, c: its genes, name, first, last, n, was: size, spot}, and seen holds sums for the guess
// of how many live nearby. A critter that is known carries sid, the id of its record. Nothing here may hint at who is in a trap.
const SURVEYPAY=12,SURVEYDAY=3,AGAINPAY=20,SURVEYMAX=60,SURVEYGAP=3*DAY,SURVEYHELP=8,surveySteps=[[5,40],[15,80],[30,150],[60,250]];
// Grown sizes in tenths of a millimetre, always inside the real range in `nature`. A third number of 1 means it keeps growing all its life.
const bodySizes={Woodlouse:[110,170,1],Snail:[260,330],Cricket:[170,230],Ladybird:[50,80],Frog:[600,1000,1],'Sand lizard':[1400,1900,1],Butterfly:[600,750],Hedgehog:[2000,2600],Newt:[1100,1500,1],Firefly:[150,250],'Field mouse':[800,1100],Toad:[800,1300,1],Spider:[80,160],Gecko:[1100,1500,1],'Hermit crab':[200,400,1],Scorpion:[350,450],Axolotl:[2150,2450,1],Earthworm:[1400,2500,1],
 Stickleback:[400,700,1],Minnow:[400,1000,1],Bullhead:[800,1200,1],Perch:[1500,2500,1],'Crucian carp':[1700,2100,1],'Arctic char':[2500,4500,1],Eel:[4600,7000,1],'Shore crab':[450,800,1],'Beadlet anemone':[150,500,1],Shanny:[800,1600,1],Starfish:[1000,3000,1],Lumpsucker:[2500,5000,1],Seahorse:[800,1500,1],'Stag beetle':[350,750],'Hazel dormouse':[600,900],'Slow worm':[4000,5000],'Leopard slug':[1000,2000],'Dart frog':[350,500],'Leaf insect':[800,1100],Chameleon:[2500,4600],'Giant millipede':[2000,3000],'Bearded dragon':[4500,6000,1],Jerboa:[950,1250],'Desert beetle':[180,210],Tortoise:[900,1350,1],
 'Garden spider':[100,180],'Wasp spider':[150,180],'Zebra spider':[60,70],'Common lizard':[1000,1500,1],'Wall lizard':[1500,2000,1],'Green lizard':[2700,4000,1],'Small tortoiseshell':[450,620],'Large blue':[380,520],Swallowtail:[860,940],'Pool frog':[600,900,1],'Tree frog':[300,500,1],'Moor frog':[550,600,1],
 'Ninespine stickleback':[500,900,1],'Greek stickleback':[350,500,1],'Brook stickleback':[500,800,1],'Swamp minnow':[500,950,1],'Fathead minnow':[400,700,1],'Blackside dace':[500,800,1],'Alpine bullhead':[800,1000,1],'Mottled sculpin':[600,900,1],'Lez bullhead':[350,600,1],
 Ruffe:[1000,1500,1],'Yellow perch':[1000,1900,1],Asprete:[1000,1200,1],Tench:[2500,4500,1],Goldfish:[1300,2500,1],'Gengoro-buna':[3000,4000,1],'Brook trout':[1500,2500,1],'Windermere charr':[2200,3600,1],'Bull trout':[3000,5000,1],'American eel':[5000,9000,1],'Japanese eel':[4500,9000,1],'Longfin eel':[6000,12000,1],
 'Edible crab':[1200,1700,1],'Velvet crab':[600,900,1],'Sally Lightfoot':[800,1200,1],'Snakelocks anemone':[400,800,1],'Dahlia anemone':[700,1500,1],'Starlet anemone':[80,150,1],'Tompot blenny':[1500,2500,1],'Montagu\'s blenny':[500,800,1],'Butterfly blenny':[1000,1800,1],'Cushion star':[250,500,1],'Ochre star':[2000,4000,1],'Sunflower star':[4000,9000,1],'Pacific lumpsucker':[250,750,1],'Spiny lumpsucker':[700,1300,1],'Smooth lumpsucker':[2500,4000,1],'Knysna seahorse':[500,700,1],'White\'s seahorse':[900,1500,1],'Big-belly seahorse':[1800,3000,1]};
const maleSizes={'Wasp spider':[40,50],Eel:[3000,4500,1],'American eel':[3000,4500,1],'Japanese eel':[4100,6600,1],'Longfin eel':[4500,7500,1],Firefly:[150,180]};
// Beetles and butterflies are full size as soon as they have wings.
const winged=k=>['Butterfly','Ladybird','Firefly'].includes(baseOf(k)),sizeWord=k=>baseOf(k)==='Butterfly'?'Wings':k==='Snail'||baseOf(k)==='Shore crab'?'Shell':baseOf(k)==='Beadlet anemone'?'Width':'Length';
const surveyBook=()=>state.surveys??={n:0,met:0,day:'',today:0,paid:0,next:1,list:[],seen:{},help:[]};
const surveyRecord=p=>p?.sid==null?null:state.surveys?.list.find(r=>r.id===p.sid)||null;
const daysOld=(p,n=now())=>max(0,floor(((p.held??n)-p.born)/DAY))+(p.aged||0);
function bodySize(p,n=now()){
 let k=idOf(p),[lo,hi,grows]=p.gender==='Male'&&maleSizes[k]||bodySizes[k],f=((p.seed||0)*37%101)/100;
 if(p.gender==='Male'&&['Spider','Garden spider'].includes(k)){lo*=.6;hi*=.6}
 let size=lo+(hi-lo)*f*(grows?.6:1);if(grows)size+=(hi-size)*(1-Math.exp(-daysOld(p,n)/60));
 return max(1,round(size*(winged(k)?1:[.4,.55,.75,1][ageFactor(p,p.held??n)])),surveyRecord(p)?.was||0)
}
const sizeText=v=>v<1000?(v/10).toFixed(1)+' mm':(v/100).toFixed(1)+' cm';
// Wild catches of a species already met before. A Moonlit one is too special to let go by a slip of the finger.
const countable=p=>!!p&&p.from!=null&&!p.hatched&&!p.yard&&!p.moonlit&&!!bodySizes[idOf(p)]&&!p.meant&&((state.wild?.tally?.[p.kind]||0)>1||p.sid!=null)&&carried().includes(p);
const canSurvey=p=>introOpen('survey')&&countable(p);
const surveysReady=()=>settledIn()&&state.known.length>3&&carried().some(countable);
function surveysShut(){return introOpen('survey')?'':state.known.length>3?'Catch a species you already know':'Find 4 species first'}
// ---- Meeting one again. Everybody counted and let go at least three days ago may come back, while they have a good few days of life left.
function surveyedOut(n=now()){
 let home=new Set([...state.tanks.flatMap(t=>[...residents(t),...residents(t.gone)]),...carried()].map(p=>p?.sid).concat(state.wild?.set?.critter?.sid));
 return (state.surveys?.list||[]).filter(r=>!home.has(r.id)&&n-r.last>=SURVEYGAP&&r.c.life-r.c.aged-floor((n-r.last)/DAY)>=8)
}
// How many of a species live near the traps. More of them do as its story gets better.
function patchSize(kind,n=now()){let q=groupFor(kind);return 4+2*storyBand(state.reserve?storyAt(q,n):storyStart[redList[kind][0]])}
// Called once as an ordinary trap is set, with whoever is on the way. A new kind or a Moonlit one always comes first.
// The first meeting is certain once three have been counted, and is left out of the sums so that the guess stays fair.
function maybeKnown(c,n,z){
 if(!introOpen('survey')||c.moonlit||!met(idOf(c)))return c;
 let out=surveyedOut(n).filter(r=>r.c.kind===c.kind),s=state.surveys;if(!out.length)return c;
 let r=any(out),again={...r.c,stats:[...r.c.stats],...(r.c.look&&{look:[...r.c.look]}),grown:true,aged:r.c.aged+floor((n-r.last)/DAY),sid:r.id};
 if(!s.met&&s.n>2)return again;
 let live=patchSize(c.kind,n);z.marks=min(out.length,live);return Math.random()<z.marks/live?again:c
}
// Called as the trap is opened, before the critter joins the carrier.
function surveyArrive(p,z){
 let s=state.surveys,r=surveyRecord(p);if(s&&z.marks){let q=s.seen[p.kind]??=[0,0];q[0]+=z.marks;if(r)q[1]++}
 if(r){p.name=r.name;p.life=r.c.life}
}
// The number marked in each catch, added up and divided by how often one was met again. Two meetings are needed for a first guess.
function livesNear(kind){let q=state.surveys?.seen[kind];return q&&q[1]>1?max(2,round(q[0]/q[1])):0}
const surveyWorth=(p,n=now())=>surveyRecord(p)?AGAINPAY:(state.surveys?.day===dateKey(n)?state.surveys.today:0)<SURVEYDAY?SURVEYPAY:freeFee(p);
let surveyName='',surveyFor=null,surveyAt=-99,surveyEnd=null;
function openSurvey(p){if(!canSurvey(p))return;carryID=carried().indexOf(p);surveyFor=p;surveyName=p.name||freshName(p);surveyAt=T;show('survey')}
// Writes the notes and lets it go. Returns what happened, for the page that follows.
function finishSurvey(p,name,n=floor(now())){
 if(!canSurvey(p))return null;
 let s=surveyBook(),r=surveyRecord(p),again=!!r,pay=surveyWorth(p,n),size=bodySize(p,n),was=r?.was,days=r?floor((n-r.last)/DAY):0,q=groupFor(idOf(p)),bag=carried();
 if(s.day!==dateKey(n)){s.day=dateKey(n);s.today=0}if(!again)s.today++;
 let c={kind:p.kind,...(p.breed&&{breed:p.breed}),gender:p.gender,coat:p.coat||0,trait:p.trait,seed:floor(p.seed||0),stats:[...p.stats],...(p.look&&{look:[...p.look]}),aged:daysOld(p,n),life:p.life,gen:p.gen||0};
 if(!r){r={id:s.next++,first:n,n:0};s.list.push(r)}
 Object.assign(r,{c,name:name||p.name,last:n,n:r.n+1,was:size,spot:p.from});s.n++;if(again)s.met++;
 if(s.list.length>SURVEYMAX){let out=surveyedOut(n+SURVEYGAP),i=s.list.findIndex(a=>a!==r&&(out.includes(a)||n-a.last>60*DAY));s.list.splice(max(0,i),1)}
 // Counting a species helps its story a little, once a day and up to eight times.
 let help=s.help.filter(a=>a[0]===q.kind),helped=help.length<SURVEYHELP&&!help.some(a=>dateKey(a[1])===dateKey(n));if(helped)s.help.push([q.kind,n]);
 let bonus=0;while(s.paid<surveySteps.length&&s.n>=surveySteps[s.paid][0])bonus+=surveySteps[s.paid++][1];
 bag.splice(bag.indexOf(p),1);leaveTree(p,n);state.coins+=pay+bonus;gain('survey');storyCheck(n);historyAt=null;save();
 return surveyEnd={r,again,pay,bonus,was,size,days,helped:helped&&!!state.reserve,q}
}
function surveyHelps(kind){let r=state.reserve;return r?(state.surveys?.help||[]).filter(a=>a[0]===kind).map(a=>({at:max(a[1],r.at),count:true})):[]}
const timesWord=n=>n===2?'twice':n+' times',nextStep=()=>surveySteps[state.surveys?.paid||0];
// ---- Pages
art('notepad','..kkkkkk.. .kCkkkkCk. kwwwwwwwwk kwjwbbbbwk kwwwwwwwwk kwjwbbbwwk kwwwwwwwwk kwrwbbbbwk kwwwwwwwwk .kkkkkkkk.');
// The critter on a mat with a ruler under it. f runs from 0 to 1 as the measure slides out.
function measureMat(p,x,y,w,h,f){
 frame(x,y,w,h,'#7fb9a0','a','v');for(let i=8;i<w-4;i+=12)rect(x+i,y+4,1,h-22,'#8dc5ac');for(let j=12;j<h-18;j+=12)rect(x+4,y+j,w-8,1,'#8dc5ac');
 let id=idOf(p),cols=sprites[id][0].length,half=round(cols*1.5),cy=y+round((h-16)/2)+2,ry=y+h-17,long=round((half*2)*f);
 oval(X,cy+round(sprites[id].length*1.5)-1,half-2,3,'#5f9a83');petSprite(p,X,cy,3,false,{},false);
 rect(x+3,ry,w-6,13,'k');rect(x+3,ry+1,w-6,11,'g');rect(x+3,ry+1,w-6,1,'h');for(let i=0;i<=(w-14)/4;i++)rect(x+7+i*4,ry+1,1,i%5?3:6,'c');
 rect(X-half,ry+8,long,2,'r');rect(X-half,ry+2,1,9,'r');if(f>=1)rect(X+half,ry+2,1,9,'r')
}
function surveyView(){
 let p=surveyFor;if(!canSurvey(p))return show(carried().length?'carrier':'wild');
 let n=now(),r=surveyRecord(p),a=T-surveyAt,k=idOf(p),x=X-85,y=modalBox(329,'Wildlife survey'),size=bodySize(p,n),grew=r?size-r.was:0,done=a>=2.6;
 measureMat(p,x,y,170,72,clamp(a/.6,0,1));
 let age=daysOld(p,n),rows=[['notepad',sizeWord(k),sizeText(size)],[p.gender==='Male'?'male':'female','Age',stage(p)+', '+(age===1?'1 day':age+' days')],['gem','Markings',lookName(p)],r?['heart','Last met',(d=>d===1?'1 day ago':d+' days ago')(floor((n-r.last)/DAY))]:['leaf','Found at',sites[p.from][0]]];
 rows.forEach(([icon,name,word],i)=>{
  let v=y+76+i*24,on=a>=.6+i*.5;frame(x,v,170,22,on?'w':'D','d','g');spr(icon,x+13,v+11);txt(name,x+25,v+7,'c','left');
  if(on)txt(within(word,word.split(' with')[0],96),x+163,v+7,'b','right');else for(let j=0;j<3;j++)rect(x+148+j*6,v+11,2,2,floor(a*6)%3===j?'b':'C')
 });
 if(!done)hit('Skip the notes',x,y,170,172,()=>surveyAt=-99);
 let v=y+176;if(r)txt(!done?'':grew>0?'It grew '+sizeText(grew)+' since you last met!':'The same size as last time',X,v+1,'j');else textBlock('In real life:  '+nature[k][1][0].toLowerCase()+nature[k][1].slice(1),X,v+(tw(nature[k][1])>98?-3:1),168,'c','center',9);
 frame(x,v+15,170,24,'n','a','t');txt(within('Name:  '+surveyName,surveyName,112),x+9,v+23,'y','left');if(!r)btn('Change',x+122,v+17,46,19,()=>askName({title:'Name for your notes',kind:p.kind,text:surveyName,max:12,allow:/[A-Za-z0-9 '-]/,ideas:ideasFor(p).filter(s=>!namedNow(p).includes(s)),done:s=>surveyName=s}),'gold');
 btn(within('Let '+surveyName+' go','Let it go',118),x,v+44,170,31,()=>{if(!finishSurvey(p,surveyName))return;show('surveyed');fanfare(surveyEnd.bonus?'grand':'goodbye')},done?'green':'off','leaf',surveyWorth(p,n));hits.at(-1).label='Let it go';
 btn('Not now',x,v+80,170,24,()=>openCritter(p),'gold')
}
function surveyedView(){
 let e=surveyEnd;if(!e)return show('wild');
 let s=surveyBook(),p={...e.r.c,grown:true},x=X-85,next=nextStep(),y=modalBox(265,e.again?'Good to see you again!':'Counted!');
 frame(x,y,170,74,'#5cc8e2','j','x');rect(x+2,y+44,166,28,'l');for(let j=0;j<22;j++)rect(x+4+j*43%160,y+47+j*11%22,3,1,'m');for(let j=0;j<8;j++)fern(x+10+j*21,y+73,3,60+j);
 petSprite(p,X,y+44,2,false,{},false);spr('leaf',X-52,y+27,2);spr('notepad',X+52,y+28,2);
 txt(within(e.r.name+' is back in the wild','Back in the wild',166),X,y+81,'j');
 textBlock(e.again?e.size>e.was?'It grew '+sizeText(e.size-e.was)+' in '+(e.days===1?'a day':e.days+' days')+'. You have met '+timesWord(e.r.n)+' now.':'You have met '+timesWord(e.r.n)+' now. Its markings gave it away!':'You know its markings now. If it ever visits a trap again, you will be told.',X,y+94,160,'b');
 txt('+'+e.pay+' coins'+(e.bonus?'  /  '+s.n+' surveys:  +'+e.bonus:''),X,y+120,'j');
 frame(x,y+134,170,38,'w','d','g');
 if(next){let from=surveySteps[s.paid-1]?.[0]||0,f=(s.n-from)/(next[0]-from);txt(s.n+' of '+next[0]+' surveys',x+8,y+140,'b','left');txt('+'+next[1],x+149,y+140,'j','right');spr('coin',x+158,y+143);rect(x+7,y+155,156,9,'k');rect(x+8,y+156,154,7,'D');rect(x+8,y+156,round(154*f),7,'m')}
 else{txt(s.n+' surveys so far',X,y+140,'j');txt('You are a master surveyor!',X,y+154,'b')}
 if(e.helped)txt('Your notes help '+groupName(e.q).toLowerCase()+' a little',X,y+178,'c');
 btn('Your surveys',x,y+191,84,29,()=>openSurveys(e.r.c.kind),'gold','notepad');btn('Done',X+1,y+191,84,29,()=>show(carried().length?'carrier':'wild'),'green')
}
let surveyPage=0,surveyKind='';
const surveyedKinds=()=>kinds.filter(k=>state.surveys?.list.some(r=>r.c.kind===k)),ofKind=k=>state.surveys.list.filter(r=>r.c.kind===k);
function openSurveys(k=''){surveyKind=k;surveyPage=0;show('surveys')}
const speciesWord=(k,n)=>n===1?callKind(k):groupName(groupFor(k));
function surveysView(){
 if(surveysShut())return show('menu');
 let s=surveyBook(),x=X-85,y=hubBox(336,'Surveys'),list=surveyedKinds();if(surveyKind&&!list.includes(surveyKind))surveyKind='';
 let all=surveyKind?ofKind(surveyKind).sort((a,b)=>b.last-a.last):list.sort((a,b)=>ofKind(b).length-ofKind(a).length),pages=max(1,Math.ceil(all.length/5));surveyPage%=pages;
 if(surveyKind){let g=livesNear(surveyKind),q=s.seen[surveyKind];txt(speciesWord(surveyKind,2),x+2,y+1,'j','left');txt(g?'About '+g+' live nearby':q?.[1]?'Meet one more for a guess':'Meet two again for a guess',x+168,y+1,'c','right')}
 else{txt(s.n+(s.n===1?' survey':' surveys'),x+2,y+1,'j','left');txt(s.met+' met again',x+168,y+1,'c','right')}
 all.slice(surveyPage*5,surveyPage*5+5).forEach((a,i)=>{
  let v=y+13+i*37,u=x+37;frame(x,v,170,35,'w','d','g');
  if(surveyKind){
   petSprite(a.c,x+19,v+17,1,false,{},false);txt(a.name,u,v+7,'b','left');txt(sizeText(a.was),x+163,v+7,'j','right');
   txt(a.n>1?'Met '+timesWord(a.n):'Met once',u,v+20,'c','left');let d=floor((now()-a.last)/DAY);txt(d<1?'Today':d===1?'1 day ago':d+' days ago',x+163,v+20,'c','right')
  }else{
   let l=ofKind(a),m=l.reduce((n,r)=>n+r.n-1,0),g=livesNear(a);petSprite({kind:a,coat:0},x+19,v+17,1,false,{},false);txt(speciesWord(a,2),u,v+7,'b','left');
   txt(l.length+' counted'+(m?'  /  '+m+' again':''),u,v+20,'c','left');if(g)txt('About '+g+' nearby',x+150,v+7,'j','right');spr('goto',x+159,v+17);hit(speciesWord(a,2)+' surveys',x,v,170,35,()=>{surveyKind=a;surveyPage=0})
  }
 });
 if(!all.length)textBlock('Nobody counted yet. Open a wild critter in your carrier and tap Survey.',X,y+70,140,'b');
 let v=y+201;textBlock(surveyKind?'A guess from how often you meet the same ones. It is not a real count.':'Next reward at '+(nextStep()?.[0]||s.n)+' surveys. Each one gives its species a little help.',X,v,166,'c');
 btn(pages>1?'Page '+(surveyPage+1)+'/'+pages:'How it works',x,v+25,84,24,()=>pages>1?surveyPage++:show('surveynews'),'gold');btn(surveyKind?'All species':'Carrier',X+1,v+25,84,24,()=>surveyKind?openSurveys():show('carrier'),'gold',surveyKind?'':'carrier');
 btn('Done',x,v+52,170,20,()=>hasBack()?goBack():dismiss(),'green')
}
function surveyNewsView(){
 let y=modalBox(330,'Wildlife surveys!'),x=X-85,isNew=!hasBack(),p=carried().find(canSurvey);
 if(p)measureMat(p,x,y,170,68,1);else{frame(x,y,170,68,'#7fb9a0','a','v');spr('notepad',X,y+34,4)}
 helpRows(y+73,[['notepad','Count it','Already know a wild catch? Measure it and let it go.'],['heart','Meet it again','One day the same critter may be in your trap, a bit bigger.'],['coin','A small thank you',SURVEYPAY+' coins each, '+SURVEYDAY+' times a day. It helps the species too.']]);
 btn(p?'Try your first survey':'See your surveys',x,y+206,170,31,()=>p?openSurvey(p):openSurveys(),'green','notepad');textBlock('You choose who to keep, as always.',X,y+242,166,'c');
 btn(isNew?'Later':'Done',x,y+256,170,25,()=>hasBack()?goBack():dismiss(),'gold')
}
// A full carrier is the best time to count somebody.
function surveyTip(){let p=introOpen('survey')&&carried().length>=CARRIER-1&&carried().find(p=>canSurvey(p)&&noHome(p));return p?[['Your carrier is nearly full. Tap here to survey '+(p.name||'your '+lowName(kindOf(p)))+' and let it go.',()=>openSurvey(p)]]:[]}
function validSurveys(s,num){
 let a=s.surveys,nat=x=>Number.isSafeInteger(x)&&x>=0;if(a==null)return true;
 return typeof a==='object'&&!Array.isArray(a)&&['n','met','today','next'].every(k=>nat(a[k]))&&nat(a.paid)&&a.paid<=surveySteps.length&&typeof a.day==='string'&&a.day.length<=20&&
 Array.isArray(a.list)&&a.list.length<=SURVEYMAX&&a.list.every(r=>r&&nat(r.id)&&nat(r.n)&&nat(r.was)&&nat(r.spot)&&r.spot<sites.length&&num(r.first)&&num(r.last)&&typeof r.name==='string'&&r.name.length<=12&&validGenes(r.c,true)&&nat(r.c.life)&&nat(r.c.aged))&&
 !!a.seen&&typeof a.seen==='object'&&Object.entries(a.seen).every(([k,q])=>kinds.includes(k)&&Array.isArray(q)&&q.length===2&&q.every(nat))&&
 Array.isArray(a.help)&&a.help.length<=600&&a.help.every(q=>Array.isArray(q)&&q.length===2&&Object.hasOwn(redList,q[0])&&num(q[1]))
}
