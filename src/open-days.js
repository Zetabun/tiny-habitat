// Open days: every few days the shop can throw its doors open. Three tanks go on show and visitors walk round them.
// state.fair holds how many there have been, when the last one was, and the best result for each theme.
// Each theme has a name, an icon, what visitors hope to see, and marks from 0 to 2 for a tank with what to do about it.
const fairThemes=[
 ['homes','Happy homes','heart','Tanks that suit their critter.',(t,c,fit)=>fit>=90?2:fit>=70?1:0,'Its Tank status shows what would help.',['It looks so at home!','A perfect little home!']],
 ['green','Green and leafy','leaf','The more plants, the better.',(t,c)=>{let n=t.water?2*(weeds(c)+floatPlants(c)+seaweeds(c)):c.green;return n>=9?2:n>=4?1:0},'Grow a few more plants in it.',['Look at all those leaves!','Like a tiny jungle!']],
 ['water','By the water','drop','Ponds, damp corners and fish.',(t,c)=>t.water||c.pool?2:c.wet?1:0,'Fill a pond, or show a water tank.',['I can hear the water!','How lovely and cool!']],
 ['play','Fun and games','ball','Toys, above all a favourite.',t=>{let a=t.cells.some(b=>toys[b.o]);return hasToy(t,favToys[t.pet.kind])?2:a?1:0},'Add a toy, best of all its favourite.',['It has its own toys!','I want a go on that!']],
 ['family','Family day','shellEgg','Pairs, shoals and little ones.',t=>t.young||family(t).length>2?2:t.mate?1:0,'Show a pair, a shoal or a baby.',['What a sweet family!','They look after each other!']],
 ['rare','Rare and precious','gem','Rare colours, species at risk.',t=>{let p=t.pet,n=(p.coat>0)+(p.coat>2)+2*!!p.moonlit+['VU','EN','CR'].includes(redList[idOf(p)][0]);return min(2,n)},'Show a rare colour or a species at risk.',['I have never seen one!','We must protect them!']]
];
const FAIRTANKS=3,FAIRREST=2*DAY,FAIRMAX=5*FAIRTANKS,FAIRBASE=10,FAIRGOLD=15,FAIRSTOP=4.2;
// Hearts needed for a bronze, a silver and a gold rosette.
const fairMedals=[[6,'Bronze'],[10,'Silver'],[13,'Gold']];
const fairMedal=n=>fairMedals.filter(a=>n>=a[0]).length;
const fairBook=()=>state.fair??={n:0,best:{}},fairTheme=()=>fairThemes[(state.fair?.n||0)%fairThemes.length];
const fairHomes=()=>state.tanks.map((t,i)=>i).filter(i=>state.tanks[i].pet?.name);
const fairReady=()=>helped()>=VISITS&&fairHomes().length>=FAIRTANKS;
function fairShut(){return introOpen('fair')?'':helped()<VISITS?'Help '+VISITS+' visitors first':fairHomes().length<FAIRTANKS?'Name a critter in '+FAIRTANKS+' tanks first':soonSay('Open days start very soon')}
const fairWait=()=>untilNext(state.fair?.at,FAIRREST),fairCall=()=>introOpen('fair')&&!fairWait()&&fairHomes().length>=FAIRTANKS;
// Up to five hearts for a tank: one for care, two for how well the home suits, two for the theme. Asleep is fine: visitors whisper.
function fairMarks(t,q=fairTheme()){
 let c=stats(t),p=t.pet,fit=bayFit(t,c).score,care=min(p.food,p.drink,p.fun)>=40&&p.health>=60?1:0,home=fit>=85?2:fit>=60?1:0,theme=q[4](t,c,fit);
 return {care,home,theme,n:care+home+theme,tip:!care?'It needs food, water or some fun.':theme<2?q[5]:home<2?'Its Tank status shows what would help.':''}
}
let fairPicks=[],fairShow=null;
// The three on show: whoever was chosen, then the best of the rest.
function fairLine(){
 let homes=fairHomes(),a=[...new Set(fairPicks)].filter(i=>homes.includes(i)).slice(0,FAIRTANKS);
 if(a.length<FAIRTANKS)a=a.concat(homes.filter(i=>!a.includes(i)).map(i=>[i,fairMarks(state.tanks[i]).n]).sort((p,q)=>q[1]-p[1]).map(p=>p[0]).slice(0,FAIRTANKS-a.length));
 return fairPicks=a
}
function openFair(){fairPicks=[];show('fair')}
// The result is worked out and paid as the doors open. The walk round is only a picture of it, so closing the game loses nothing.
function holdFair(){
 if(!fairCall()||practice)return false;
 let b=fairBook(),q=fairTheme(),list=fairLine().map(i=>{let t=state.tanks[i];return {t,...fairMarks(t,q)}}),n=list.reduce((a,m)=>a+m.n,0),old=b.best[q[0]]||0,gold=fairMedal(n)===3&&fairMedal(old)<3?FAIRGOLD:0,pay=FAIRBASE+2*n+gold;
 state.coins+=pay;gain('fair');b.best[q[0]]=max(old,n);b.n++;b.at=floor(now());
 fairShow={q,list,n,pay,gold,up:fairMedal(n)>fairMedal(old),at:T,rang:-1};show('fairshow');fanfare('treasure');save();return true
}
const fairHearts=(x,y,n,of,s=1)=>{for(let i=0;i<of;i++)spr('heart',x+i*13*s,y,s,false,i<n?{}:Object.fromEntries(keys(P).map(c=>[c,'p'])))};
// A pleated rosette with two tails: k outline, 1 pleats, 2 folds, 3 centre, 4 its shine, 5 tails.
const rosetteRows=[
'.....kkkk.....','...kk1221kk...','..k12211221k..','.k1211331121k.','.k2133333312k.','k121344333121k','k213343333312k','k213333333312k','k121333333121k','.k2133333312k.','.k1211331121k.','..k12211221k..','...kk1221kk...','..k55kkkk55k..','..k555kk555k..','.k555k..k555k.','.k5k5k..k5k5k.','..k.k....k.k..'];
const rosetteInk=[['p','D','p','D','p'],['d','c','e','f','c'],['C','B','w','x','B'],['g','f','h','w','r']];
function rosette(medal,x,y,s=1){let ink=rosetteInk[medal],w=14,h=rosetteRows.length,l=round(x-w*s/2),t=round(y-h*s/2);rosetteRows.forEach((row,j)=>{for(let i=0;i<w;i++){let c=row[i];if(c!=='.')rect(l+i*s,t+j*s,s,s,c==='k'?medal?'k':'d':ink[c-1])}})}
function fairPane(t,l,v,w,h,size=1){
 let image=shelfSurface(t),A=area(t),sh=min(image.height,A.w*(h-8)/(w-8)),m=motion(t,false),sy=round(clamp(m.y-A.top+A.z-sh/2,0,image.height-sh));
 glass(l,v,w,h,true);tankWindow(t,image,l+4,v+4,w-8,h-8,[0,sy,A.w,sh],size);rim(l,v,w,h,true);rect(l-2,v-3,w+4,6,'k');rect(l-1,v-2,w+2,3,'a');rect(l-1,v-2,w+2,1,'t')
}
function fairView(){
 let why=fairShut();if(why){dismiss();return notify(why)}
 let y=modalBox(338,'Open day'),x=X-85,q=fairTheme(),line=fairLine(),wait=fairWait(),short=line.length<FAIRTANKS,sum=0;
 frame(x,y,170,33,'y','j','w');spr(q[2],x+16,y+16);txt((wait?'Next:  ':'')+q[1],x+31,y+5,'j','left');textBlock(q[3],x+31,y+17,136,'b','left',9);
 line.forEach((i,j)=>{
  let t=state.tanks[i],m=fairMarks(t),v=y+37+j*59;sum+=m.n;frame(x,v,170,57,'w','d','h');fairPane(t,x+6,v+7,58,44,grain===3?2/3:1);
  txt(within(t.pet.name,kindOf(t.pet),96),x+70,v+5,'j','left');fairHearts(x+76,v+23,m.n,5);textBlock(m.tip||'Ready to be admired!',x+70,v+32,98,m.tip?'c':'j','left',8);
  hit('Swap '+(j+1),x,v,170,57,()=>{let homes=fairHomes(),k=homes.indexOf(i),n=0;do{k=(k+1)%homes.length;n++}while(fairPicks.includes(homes[k])&&n<=homes.length);if(fairPicks.includes(homes[k]))return notify('Name another critter to have a choice');fairPicks[j]=homes[k]})
 });
 if(short)textBlock('An open day needs '+FAIRTANKS+' tanks with a named critter in each.',X,y+45+line.length*59,150);
 else txt(fairHomes().length>FAIRTANKS?'Tap a tank to swap it for another':'Up to 5 hearts for each tank',X,y+217,'c');
 let ok=!wait&&!short;btn(ok?'Open the doors!':wait?'Again in '+fairSpan(wait):'Not ready yet',x,y+230,170,31,()=>ok?holdFair():notify(wait?'The shop needs a rest between open days':'Name a critter in '+FAIRTANKS+' tanks first'),ok?'green':'off',ok?'ribbon':'');
 btn('Awards',x,y+265,84,26,()=>show('fairbest'),'gold','ribbon');btn('Done',X+1,y+265,84,26,()=>hasBack()?goBack():dismiss(),'gold')
}
function fairSpan(ms){let h=Math.ceil(ms/HR),d=floor(h/24);return d?d+(d>1?' days':' day')+(h%24?' '+h%24+' h':''):h+(h>1?' hours':' hour')}
function fairBestView(){
 let y=modalBox(326,'Open day awards'),x=X-85,b=state.fair?.best||{},n=state.fair?.n||0;
 txt(n?n+' open day'+(n>1?'s':'')+' so far':'Your first is still to come',X,y+1,'j');
 fairThemes.forEach(([k,name,icon],i)=>{
  let v=y+14+i*36,s=b[k]||0,m=fairMedal(s);frame(x,v,170,34,k===fairTheme()[0]?'y':s?'w':'p','d','h');spr(icon,x+16,v+17);
  txt(name,x+31,v+7,'b','left');txt(k===fairTheme()[0]&&!s?'Up next':s?'Best  '+s+'/'+FAIRMAX:'Not held yet',x+31,v+19,'c','left');rosette(m,x+152,v+17)
 });
 textBlock('Bronze is 6 hearts, silver '+fairMedals[1][0]+' and gold '+fairMedals[2][0]+'. A first gold pays '+FAIRGOLD+' more.',X,y+234,166,'c');
 btn('Back',x,y+257,170,26,()=>hasBack()?goBack():show('fair'),'green')
}
// The walk round: a few seconds at each tank, then the result. Everything is worked out from the time since the doors opened.
function fairShowView(){
 let s=fairShow;if(!s)return dismiss();
 let f=(T-s.at)/FAIRSTOP,i=floor(f);if(s.done||i>=FAIRTANKS||s.list.some(m=>!state.tanks.includes(m.t)||!m.t.pet))return fairEnd(s);
 let y=modalBox(300,s.q[1]),x=X-85,m=s.list[i],u=f-i,slide=calmOn()?0:u<.1?round((1-u/.1)*170):u>.93?-round((u-.93)/.07*170):0;
 if(s.rang!==i){s.rang=i;chime(560+i*90)}
 ctx.save();ctx.beginPath();ctx.rect(x,y,170,196);ctx.clip();
 rect(x,y,170,196,swatches[pick(1)]?.[1]||'h');rect(x,y,170,140,'#efe0ba');for(let j=0;j<9;j++)rect(x+j*20+2,y,1,140,'#e4d1a4');rect(x,y+138,170,3,'b');for(let j=0;j<5;j++){rect(x,y+141+j*12,170,11,j%2?'#a5643f':'#b26f45');rect(x,y+152+j*12,170,1,'#7d4530')}
 for(let j=0;j<12;j++)for(let k=0;k<8;k++)rect(x+3+j*14+k/2,y+k,11-k,1,['r','g','t','w'][j%4]);
 let l=x+22+slide;rect(l-6,y+107,138,8,'k');rect(l-5,y+108,136,5,'d');rect(l-5,y+108,136,1,'f');for(let d of [0,118])rect(l+d,y+115,8,30,'c');
 fairPane(m.t,l,y+25,126,82);
 let name=within(petName(m.t.pet),kindOf(m.t.pet),100),w=tw(name)+14;frame(l+63-round(w/2),y+110,w,15,'w','d','h');txt(name,l+63,y+114,'j');
 // Four regulars step up, look, and move along. A different one speaks at each tank.
 for(let j=0;j<4;j++){
  let id=(j+i*2)%6,a=clamp(u*5-j*.35,0,1),b=clamp((u-.86)*8-j*.1,0,1),px=x-24+a*(174-j*43)+b*200,walk=a>0&&a<1||b>0?sin(T*9+j):0,hop=!walk&&m.n>3&&sin(T*4+j*1.7)>.75?2:0;customerArt(id,px,y+192-hop,walk,1);
  if(!walk&&m.n>j&&sin(T*2+j*2)>.2)spr('heart',px+4,y+147-round((T*9+j*7)%10))
 }
 if(u>.3&&u<.86){let asleep=m.t.pet&&sleepAt(m.t.pet,now()),say=u<.58?asleep?'Shh, it is asleep!':m.care?'Hello, '+petName(m.t.pet)+'!':'It looks a bit sad.':m.theme?s.q[6][m.theme-1]:m.home>1?'What a cosy home!':'Nice to meet you!',w=min(166,tw(say)+16),bx=X-round(w/2)+(u<.58?-12:12);bx=clamp(bx,x+2,x+168-w);frame(bx,y+128,w,17,'w','d','h');txt(say,bx+w/2,y+133,'b')}
 ctx.restore();
 frame(x,y+200,170,27,'w','d','h');fairHearts(X-26,y+214,min(m.n,floor(max(0,u-.3)*11)),5);txt((i+1)+'/'+FAIRTANKS,x+162,y+210,'c','right');
 btn('Skip',x,y+232,170,27,()=>{s.done=true},'gold')
}
function fairEnd(s){
 if(!s.sung){s.sung=true;fanfare(s.up?'star':'treasure')}
 let medal=fairMedal(s.n),y=modalBox(317,medal?fairMedals[medal-1][1]+' rosette!':'Thank you all for coming!'),x=X-85,low=s.list.filter(m=>m.tip).sort((a,b)=>a.n-b.n)[0];
 frame(x,y,170,72,'y','j','w');if(medal){let q=.9+.1*sin(T*3);alpha(.3,()=>oval(x+38,y+36,round(30*q),round(30*q),'g'));rosette(medal,x+38,y+37,3)}else spr('heart',x+38,y+36,3);
 txt(s.n+' of '+FAIRMAX,x+116,y+16,'j','center',2);txt(s.q[1],x+116,y+40,'b');txt(s.up?'Your best yet!':'Best  '+(state.fair?.best[s.q[0]]||s.n),x+116,y+53,'c');
 s.list.forEach((m,i)=>{let v=y+77+i*27,p=m.t.pet;frame(x,v,170,25,'w','d','h');if(p){petSprite(p,x+17,v+13,1,false);txt(within(petName(p),kindOf(p),62),x+34,v+9,'b','left')}fairHearts(x+107,v+13,m.n,5)});
 let v=y+161;frame(x,v,170,s.gold?41:29,'#dff0c0','j','w');spr('coin',X-32,v+14);txt('+'+s.pay+' coins',X+8,v+10,'j');if(s.gold)txt('With '+FAIRGOLD+' for your first gold here',X,v+26,'c');
 let k=y+(s.gold?207:195);textBlock(low?'For more hearts with '+petName(low.t.pet||{})+': '+low.tip[0].toLowerCase()+low.tip.slice(1):'Everybody is talking about your shop!',X,k,164,'b','center',10);
 btn('Done',x,y+244,170,31,()=>{fairShow=null;dismiss()},'green')
}
function fairNewsView(){
 let y=modalBox(323,'Hold an open day!'),x=X-85,isNew=!hasBack();
 frame(x,y,170,62,'#efe0ba','j','w');ctx.save();ctx.beginPath();ctx.rect(x+2,y+2,166,57);ctx.clip();rect(x+2,y+48,166,12,'#b26f45');for(let j=0;j<12;j++)for(let k=0;k<8;k++)rect(x+3+j*14+k/2,y+2+k,11-k,1,['r','g','t','w'][j%4]);[0,3,1,4].forEach((id,j)=>customerArt(id,x+26+j*40,y+57,0,j<2?1:-1));ctx.restore();
 helpRows(y+68,[['ribbon','Show off 3 tanks','Pick your best, and visitors come to admire them.'],['leaf','A theme each time','It is shown in advance, so you can prepare.'],['coin','Every 2 days','Hearts earn coins and rosettes. No rush!']]);
 textBlock('Find it under More, in Events.',X,y+203,166,'c');
 btn(isNew?'See the first theme':'See the next theme',x,y+217,170,31,()=>openFair(),'green','ribbon');btn(isNew?'Later':'Done',x,y+252,170,25,()=>hasBack()?goBack():dismiss(),'gold')
}
const validFair=(s,num)=>{let a=s.fair;return a==null||typeof a==='object'&&!Array.isArray(a)&&Number.isInteger(a.n)&&a.n>=0&&(a.at==null||num(a.at))&&!!a.best&&typeof a.best==='object'&&!Array.isArray(a.best)&&Object.entries(a.best).every(([k,v])=>fairThemes.some(q=>q[0]===k)&&Number.isInteger(v)&&v>=0&&v<=FAIRMAX)};
