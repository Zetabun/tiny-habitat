// The Critter Cam: one purchase that films every bay while the player is away, and plays it back as a short time lapse.
// It is only for watching. A recap never pays, never counts towards anything and never changes a tank.
// Filming happens inside advance(), so it shows what really happened. A film is a few stills of the tank and a list of moments.
const CAM=180,CAMSTILLS=14,CAMSHOTS=40,CAMBITS=8,CAMCLIPS=[3,5];
art('critterCam','..kkkkkkkkk... .kwwwwwwwwCk.. kwCCCCCCCCCkkk kwCrCCCCCAkzxk kwCCCCCCCAkqwk kwCCCCCCCAkzqk kABBBBBBBBkkkk .kkkkkAAkkk... .....kBBk..... ...kkkBBk..... ...kAABAk..... ...kkkkkk.....');
const camReady=()=>settledIn()&&state.slots>1&&state.known.length>3,camOpen=()=>!!state.cam||introOpen('cam');
const validCam=(s,num)=>s.cam==null||typeof s.cam==='object'&&!Array.isArray(s.cam)&&num(s.cam.at)&&s.cam.at>0&&(s.cam.roll==null||num(s.cam.roll));
function buyCam(){
 if(state.cam)return false;
 if(state.coins<CAM){notify('Need '+(CAM-state.coins)+' more coins');return false}
 state.coins-=CAM;state.cam={at:floor(now())};fanfare('grand');notify('The cameras are rolling!');save();return true
}
// ---- Filming. camTape is there only while time away is being worked out, camRolls holds the last films, one place for each bay.
let camTape=null,camRolls=null;
const camSkip=(k,v)=>k==='events'||k==='history'?[]:k==='pics'||k==='photo'?undefined:v;
const camSign=(t,at)=>({pet:t.pet,mate:t.mate,young:t.young,egg:!!t.brood,out:!!t.gone,ages:residents(t).map(p=>[p,stage(p,at)])});
function startCam(from,n){
 camTape=null;if(!state.cam||practice||n-from<BREAK_MS)return;
 camTape=new Map(state.tanks.map((t,j)=>{let a=max(from,t.last,n-32*DAY),r={j,from:a,to:n,step:max(HR/4,(n-a)/CAMSTILLS),next:a,frames:[],heard:[],bits:[],sign:camSign(t,a)};return [t,r]}));
 for(let [t,r] of camTape)camStill(t,r,r.from)
}
function camStill(t,r,at){r.next=at+r.step;if(r.frames.length<CAMSHOTS||at>=r.to)r.frames.push([at,JSON.stringify(t,camSkip)])}
// Everything the diary writes down while filming may become a moment.
function camHear(t,at,icon,s,key){let r=camTape.get(t);if(r&&!['feeder','mister','dirt'].includes(key))r.heard.push({at:floor(at),icon,s,key})}
function camFilm(t,end){
 let r=camTape.get(t);if(!r)return;
 let a=r.sign,b=camSign(t,end),big=b.young&&b.young!==a.young||b.egg&&!a.egg||b.out!==a.out||b.pet&&b.pet!==a.pet||b.mate&&b.mate!==a.mate,list=r.heard;
 for(let q of list)q.big=!!big||/^life/.test(q.key)||/ are .* now\.$/.test(q.s)||/perfect home/.test(q.s)||q.key==='wish';
 for(let [p,age] of b.ages){let was=a.ages.find(q=>q[0]===p);if(was&&was[1]!==age)list.push({at:end,icon:'heart',s:(p.name||oneKind(p.kind).replace('a','A'))+(age==='Adult'?' is all grown up!':' is growing up!'),big:age==='Adult'})}
 r.sign=b;
 if(list.length){camStill(t,r,end);let f=r.frames.length-1;for(let q of list){let at=max(r.from,min(end,q.at));r.bits.push({at,icon:q.icon,s:q.s,big:!!q.big,...(r.frames[f][0]-at<=HR/4&&{f})})}r.heard=[]}else if(end>=r.next)camStill(t,r,end)
}
// The last still is taken once everything else has moved on too, as a baby may have hatched in the incubator and joined its parents.
function stopCam(n){
 let tape=camTape;if(!tape)return;let rolls=state.tanks.map(()=>null);
 for(let [t,r] of tape){
  let j=state.tanks.indexOf(t),was=r.sign.young;if(j<0)continue;camFilm(t,n);camStill(t,r,n);
  let joined=t.young&&t.young!==was&&t.young.born<n?{at:max(r.from,t.young.born),p:JSON.stringify(t.young,camSkip)}:null;
  if(r.frames.some(q=>JSON.parse(q[1]).pet)||r.bits.length)rolls[j]={from:r.from,to:n,frames:r.frames,bits:camPick(r),joined}
 }
 camTape=null;if(!rolls.some(Boolean))return;
 camRolls=rolls;state.cam.roll=floor(n);keepCam()
}
// Big moments first, then small ones that are not on top of another, and no more than two of a sort.
function camPick(r){
 let list=r.bits.sort((a,b)=>a.at-b.at),kept=list.filter(q=>q.big).slice(-CAMBITS),gap=(r.to-r.from)/12;
 for(let q of list)if(!q.big&&kept.length<CAMBITS&&kept.filter(o=>o.icon===q.icon&&!o.big).length<2&&kept.every(o=>abs(o.at-q.at)>gap||o===q))kept.push(q);
 return kept.sort((a,b)=>a.at-b.at)
}
// Films are too big for the save, so they sit beside the photos on this device. If that fails they last until the game closes.
function keepCam(){if(typeof indexedDB!=='undefined'){let data=JSON.stringify({n:state.cam.roll,rolls:camRolls}),at=now();photoWork('readwrite',s=>s.put({data,at},'recaps')).catch(()=>{})}}
function loadCam(){
 let n=state.cam?.roll;if(!n||camRolls||typeof indexedDB==='undefined')return Promise.resolve();
 return readPhotos(['recaps']).then(([s])=>{let q=s&&JSON.parse(s);if(q&&q.n===n&&state.cam?.roll===n&&!camRolls&&Array.isArray(q.rolls))camRolls=q.rolls}).catch(()=>{})
}
const camRoll=j=>state.cam&&state.tanks[j]&&camRolls?.[j]||null;
// ---- The timeline. Time races between moments, fastest while everyone sleeps, and slows to real time for each moment.
// Past four days the light would flicker, so then every day is shown at the hour its critter is up.
function camLine(roll){
 let parts=[],long=roll.to-roll.from>4*DAY,owl=false;try{let p=JSON.parse(roll.frames[0][1]).pet;owl=!!p&&!!profileOf(p.kind).nocturnal}catch{}
 let race=(a,b)=>{while(a<b){let d=new Date(a),h=d.getHours(),end=b;if(!long){let e=new Date(a);e.setHours(h<9?9:h<21?21:33,0,0,0);end=min(b,+e)}let nap=owl?h>=9&&h<21:h<9||h>=21;parts.push({a,b:end,w:(end-a)*(nap&&!long?.35:1)});a=end}};
 let at=roll.from;for(let q of roll.bits){race(at,q.at);parts.push({a:q.at,b:q.at,q,len:q.big?3.6:2.2});at=max(at,q.at)}race(at,roll.to);
 let sum=parts.reduce((n,p)=>n+(p.w||0),0)||1,budget=clamp(5+(roll.to-roll.from)/HR*.5,6,16),s=0,T0=0,quick=calmOn()?1:4;
 for(let p of parts){p.len??=max(.05,p.w/sum*budget);p.s=s;p.T0=T0;p.pace=p.q?1:quick;s+=p.len;T0+=p.len*p.pace}
 return {parts,len:s,long,owl}
}
let camPlay=null;
function openRecap(j){
 let roll=camRoll(j);if(!roll)return notify('Nothing filmed in this bay yet');
 camPlay={j,roll,...camLine(roll),sec:0,on:true,last:T,seen:new Set,made:new Map};show('recap')
}
function camAt(c,sec){
 sec=clamp(sec,0,c.len-.001);let p=c.parts.findLast(q=>q.s<=sec)||c.parts[0],into=sec-p.s,real=p.q?p.a+into*1000:p.a+(p.b-p.a)*into/p.len,show_=real;
 if(c.long&&!p.q){let d=new Date(real);d.setHours(c.owl?23:12,0,0,0);show_=+d}
 // A moment opens on how things were, then shows the change.
 let i=c.roll.frames.findLastIndex(f=>f[0]<=real),early=!!p.q&&into<.9;if(p.q?.f!=null)i=p.q.f-early;i=max(0,i);
 return {p,into,real,show:show_,i,early,T:1000+p.T0+into*p.pace}
}
function camTank(c,v){
 let t=c.made.get(v.i);
 if(!t){t=JSON.parse(c.roll.frames[v.i][1]);for(let p of residents(t)){initLife(p);innerLife(p)}if(c.made.size>3)c.made.delete(c.made.keys().next().value);c.made.set(v.i,t)}
 let j=c.roll.joined;if(j&&!t.young&&t.pet&&t.mate&&v.real>=j.at&&!v.early){t.young=JSON.parse(j.p);t.young.fresh=false}
 return t
}
// Puts the clock and this one tank back to that moment while fn draws, and always puts everything back as it was.
function camBack(c,v,pen,size,fn){
 let j=c.j,was=[nowIs,actionUntil,reaction,greeting,state.current],own=state.tanks[j],t=camTank(c,v);
 try{nowIs=v.show;actionUntil=0;reaction=greeting=null;state.tanks[j]=t;state.current=j;return withPen(pen,size,v.T,()=>fn(t))}
 finally{state.tanks[j]=own;[nowIs,actionUntil,reaction,greeting,state.current]=was}
}
// How dark it is, from 0 to 1, with slow dawns and dusks.
function camDark(n){let d=new Date(n),h=d.getHours()+d.getMinutes()/60;return h>=9&&h<18?0:h>=18&&h<21?(h-18)/3:h>=6&&h<9?(9-h)/3:1}
function camSpot(t){
 if(!t.pet)return null;if(t.young){let k=youngAt(t,false);return [k.x,k.y]}
 if(t.brood)return t.water?nestSpot():[X-52,Y+45];let m=motion(t,false);return [m.x,m.y-(m.lift||0)]
}
let camSheet=null;
function camShrink(t,A,x,y,w,h){
 let a=camSheet??=document.createElement('canvas'),k=2;a.width=A.w*k;a.height=A.h*k;let pen=a.getContext('2d'),s=min(w/A.w,h/A.h),to=ctx;pen.imageSmoothingEnabled=false;
 pen.save();pen.scale?.(k,k);pen.translate?.(-A.l,-A.top);try{ctx=pen;grain=k;tankScene(t)}finally{ctx=to;pen.restore()}
 let u=round(A.w*s),v=round(A.h*s),was=ctx.imageSmoothingEnabled;ctx.imageSmoothingEnabled=true;ctx.drawImage(a,x+floor((w-u)/2),y+floor((h-v)/2),u,v);ctx.imageSmoothingEnabled=was
}
// The view from the camera, in a window at x, y.
function camScene(c,sec,x,y,w,h){
 let v=camAt(c,sec),pen=ctx,g=grain;
 clipTo(x,y,w,h,()=>{
  rect(x,y,w,h,'n');
  camBack(c,v,pen,g,t=>{
   // Whole sizes only, or fine lines show between the pixels. A large tank is drawn in full first, then shrunk to fit.
   let A=area(t),at=v.p.q?.big&&!v.early&&camSpot(t),s=at?2:1,cx=A.l+A.w/2,cy=A.top+A.h/2;
   if(at){cx=clamp(at[0],A.l+w/4,A.l+A.w-w/4);cy=clamp(at[1]-4,A.top+h/4,A.top+A.h-h/4)}else if(large(t))return camShrink(t,A,x,y,w,h);
   ctx.save();ctx.translate?.(x+floor(w/2)-round(cx)*s,y+floor(h/2)-round(cy)*s);ctx.scale?.(s,s);tankScene(t);ctx.restore()
  });
  let dark=camDark(v.show),glow=4*dark*(1-dark);if(dark)alpha(.5*dark,()=>rect(x,y,w,h,'#101336'));if(glow>.05)alpha(.2*glow,()=>rect(x,y,w,h,'#f3773b'));
  if(v.p.q?.big&&!v.early&&v.into<2.4){let f=(v.into-.9)/1.5;for(let i=0;i<8;i++){let a=i*.785;alpha(1-f,()=>dot(round(x+w/2+cos(a)*(16+f*34)),round(y+h/2+sin(a)*(14+f*30)),i%2?'g':'w'))}}
 });
 return v
}
const camDay=n=>new Date(n).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
function camNap(c,v){let n=v.show,h=new Date(n).getHours();return c.owl?h>=9&&h<21:h<9||h>=21}
function camSays(c,v){
 let t=camTank(c,v),name=tankName(t,90);if(v.p.q)return [v.p.q.icon,v.p.q.s.replace(/ at [^.!]* [A-L]\d+(?=[.!]?$)/,'')];
 if(!t.pet)return ['leaf',t.gone?'Nobody is home.':'All quiet in here.'];
 // Neighbours may keep different hours.
 let up=t.side&&[t.pet,t.side.pet].map(p=>!camNap({owl:!!profileOf(p.kind).nocturnal},v));
 if(up&&up[0]!==up[1]){let [a,b]=up[0]?[t.pet,t.side.pet]:[t.side.pet,t.pet];return ['camera',petName(a)+' is up while '+petName(b)+' sleeps.']}
 let are=residents(t).length>1?' are':' is';return (up?!up[0]:camNap(c,v))?['moonIcon',name+are+' fast asleep.']:['camera',name+are+' out and about.']
}
// ---- The recap page.
const camBar=()=>[X-83,166];
// Back to the page after a break if that is still open, or to wherever the recap was opened.
function camShut(){camPlay=null;absence?show('away'):hasBack()?goBack():dismiss()}
function camSeek(sec){let c=camPlay;c.sec=clamp(sec,0,c.len);c.last=T}
function camHop(d){
 let c=camPlay,marks=[0,...c.parts.filter(p=>p.q).map(p=>p.s),c.len],to=d>0?marks.find(s=>s>c.sec+.05)??c.len:marks.findLast(s=>s<c.sec-.8)??0;
 camSeek(to);chime(d>0?700:560)
}
// The finger on the bar. Playing carries on from there when it lifts.
function camDrag(x){let [l,w]=camBar();if(panel==='recap'&&camPlay){camPlay.held=true;camSeek((x-l)/w*camPlay.len)}else if(panel==='picture'&&onCard?.kind==='cam'){onCard.at=clamp((x-l)/w*onCard.c.len-onCard.len/2,0,max(0,onCard.c.len-onCard.len));onCard.from=T;gifJob=null}}
function camDrop(){if(camPlay)delete camPlay.held}
function camStrip(c,y){
 let [l,w]=camBar();frame(l-2,y,w+4,13,'n','b','a');
 for(let p of c.parts)if(!p.q){let h=new Date(p.a).getHours();if(!c.long&&(h>=21||h<9))rect(l+round(p.s/c.len*w),y+3,max(1,round(p.len/c.len*w)),7,'z')}
 for(let p of c.parts)if(p.q){let u=l+round(p.s/c.len*w);rect(u,y+2,p.q.big?3:2,9,p.q.big?'g':'v')}
}
function camIcon(k,x,y,c='b'){
 let tri=(u,d)=>{for(let j=0;j<5;j++)rect(u+(d>0?j:-j),y-4+j,1,9-2*j,c)};
 if(k==='play')tri(x-2,1);else if(k==='pause'){rect(x-4,y-4,3,9,c);rect(x+2,y-4,3,9,c)}
 else if(k==='next'){tri(x-3,1);rect(x+3,y-4,2,9,c)}else if(k==='prev'){tri(x+3,-1);rect(x-4,y-4,2,9,c)}
 else{for(let a=0;a<9;a++)rect(round(x+cos(a*.6-1)*4),round(y+sin(a*.6-1)*4),2,2,c);rect(x+2,y-6,2,5,c);rect(x,y-3,4,2,c)}
}
function recapView(){
 let c=camPlay;if(!c||!state.tanks[c.j])return camShut();
 let y=modalBox(322,bayName(c.j)+' recap'),x=X-85;
 if(c.on&&!c.held){c.sec=min(c.len,c.sec+clamp(T-c.last,0,.25));if(c.sec>=c.len)c.on=false}c.last=T;
 let v;frame(x,y,170,130,'b','k','c');
 try{v=camScene(c,c.sec,x+3,y+3,164,124)}catch{if(camRolls)camRolls[c.j]=null;notify('This recap could not be shown');return camShut()}
 if(v.p.q&&!v.early&&c.on&&!c.seen.has(v.p)){c.seen.add(v.p);v.p.q.big?fx('win'):chime(720)}
 let s=c.long&&!v.p.q?camDay(v.show):camDay(v.show).split(' ')[0]+' '+clockText(v.show),w=tw(s)+16;alpha(.75,()=>rect(x+6,y+6,w,13,'k'));if(!c.on||T%1.2<.8)oval(x+12,y+12,2,2,'r');txt(s,x+17,y+9,'w','left');
 if(!v.p.q&&c.on){alpha(.75,()=>rect(x+148,y+6,16,13,'k'));for(let i of [0,6])for(let j=0;j<4;j++)rect(x+151+i+j,y+9+j,1,7-2*j,'w')}
 let [icon,line]=camSays(c,v),words=wrap(line,132);frame(x,y+133,170,29,v.p.q?.big?'#fff3b8':'w','d','h');spr(icon in sprites?icon:'leaf',x+15,y+147);words.slice(0,2).forEach((l,i)=>txt(l,x+29,y+144-min(1,words.length-1)*5+i*11,'b','left'));
 camStrip(c,y+167);let [l,bw]=camBar(),u=l+round(c.sec/c.len*bw);rect(u-2,y+164,5,19,'k');rect(u-1,y+165,3,17,'w');hit('Recap bar',l-2,y+162,bw+4,22,()=>{},'reel');
 let end=c.sec>=c.len,row=y+187;
 for(let [k,name,u,fn] of [['prev','Back a moment',x,()=>camHop(-1)],[end?'again':c.on?'pause':'play',end?'Watch again':c.on?'Pause':'Play',x+36,()=>{if(end){c.sec=0;c.seen.clear();c.on=true}else c.on=!c.on;c.last=T}],['next','Next moment',x+72,()=>camHop(1)]]){btn('',u,row,34,27,fn,k==='prev'||k==='next'?'gold':'green');hits.at(-1).label=name;camIcon(k,u+17,row+12,k==='prev'||k==='next'?'b':'w')}
 btn('Save GIF',x+110,row,60,27,()=>{c.on=false;openPicture('cam',{c,len:CAMCLIPS[0],at:clamp(c.sec-1,0,max(0,c.len-CAMCLIPS[0]))})},'gold');
 let list=state.tanks.map((_,j)=>j).filter(camRoll),i=list.indexOf(c.j);
 if(list.length>1)btn('Next bay  '+(i+1)+'/'+list.length,x,y+219,84,27,()=>openRecap(list[(i+1)%list.length]),'gold');
 btn('Done',list.length>1?x+86:x,y+219,list.length>1?84:170,27,camShut,'green');
 txt(c.roll.bits.length?c.roll.bits.length+' moment'+(c.roll.bits.length>1?'s':'')+' in '+elapsedText(c.roll.to-c.roll.from):'A quiet '+elapsedText(c.roll.to-c.roll.from),X,y+253,'c');
 txt(end?'Watch it again, or keep a part of it.':'Drag the bar to look around.',X,y+266,'c')
}
// ---- A part of a recap on a card, for a picture or a GIF.
function camCard(){let {c,at,len}=onCard;camScene(c,at+((T-(onCard.from??=T))%len+len)%len,8,8,160,128)}
function camWords(){
 let {c,at,len}=onCard,q=c.parts.find(p=>p.q&&p.s<at+len&&p.s+p.len>at)?.q,v=camAt(c,at),t=camTank(c,v);
 let when=new Date(v.real).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}),line=q?q.s.replace(/[.!]$/,'').replace(/ at .*$/,''):'While you were away';
 // Whole words only, and never one that leaves the line hanging.
 while(tw(line)>150-tw(when)&&/ /.test(line))line=line.replace(/ \S+$/,'').replace(/( (a|an|the|its|their|to|in|of|and|are|is))+$/,'');
 return [tankName(t,94)||bayName(c.j),line,when]
}
function camCut(y){
 let c=onCard.c,[l,w]=camBar();camStrip(c,y);let u=l+round(onCard.at/c.len*w),n=max(6,round(onCard.len/c.len*w));
 for(let [a,b,p,q] of [[u-1,y-3,n+2,2],[u-1,y+14,n+2,2],[u-1,y-3,2,19],[u+n-1,y-3,2,19]])rect(a,b,p,q,'r');alpha(.35,()=>rect(u,y-2,n,17,'w'));hit('Choose the part',l-2,y-4,w+4,21,()=>{},'reel');
 CAMCLIPS.forEach((s,i)=>btn(s+' seconds',X-85+i*86,y+19,84,24,()=>{onCard.len=s;onCard.at=clamp(onCard.at,0,max(0,c.len-s));onCard.from=T;gifJob=null},onCard.len===s?'green':'gold'))
}
// ---- The page that sells it, and later lists the films.
function camPicture(x,y){
 frame(x,y,170,64,'#7ea98a','j','m');clipTo(x+3,y+3,164,58,()=>{
  rect(x+3,y+3,164,58,'#26405a');for(let i=0;i<3;i++){
   let u=x+10+i*54,f=(T*.35+i/3)%1;frame(u,y+9,46,40,'a','k','C');rect(u+3,y+12,40,34,i===1?'z':'q');rect(u+3,y+36,40,10,'j');for(let j=0;j<8;j++)rect(u+4+j*5,y+34+j*3%2,2,3,'m');
   if(i===1){oval(u+34,y+18,3,3,'h');spr('Snail',u+22,y+32)}else if(i===0)spr('shellEgg',u+22,y+32);else spr('heart',u+22,y+21+round(sin(T*3)*2)),spr('Snail',u+16,y+33),spr('Snail',u+32,y+34,1,true);
   rect(u+3,y+51,40,3,'n');rect(u+3,y+51,round(40*f),3,'r')
  }
 })
}
// From the Buy menu. An older save may still be waiting for the page that introduces the cam, so this is that page.
function openCamShop(){if(!camOpen()&&!camReady())return notify(camWait());introOpen('cam')?show('cam'):openIntro('cam')}
const camWait=()=>'Opens with '+[state.slots<2&&'a second bay',state.known.length<4&&'4 species'].filter(Boolean).join(' and ');
let camPage=0;
function camView(){
 let x=X-85;
 if(!state.cam){
  let y=modalBox(304,'Critter Cam'),short=CAM-state.coins;camPicture(x,y);
  helpRows(y+68,[['critterCam','See what you missed','Come back after a break to a short time lapse of each tank.'],['heart','Big moments','Eggs, babies and new friends play at their real speed.'],['camera','Keep the best bits','Skip, pause, go back, and save a part as a GIF.']]);
  txt('It films every bay, for good.',X,y+200,'c');txt('Just for fun. No critter needs it.',X,y+212,'c');
  btn(short>0?'Need '+short+' more':'Buy for all bays',x,y+228,112,30,()=>buyCam(),short>0?'off':'green','',CAM);hits.at(-1).label='Buy the Critter Cam';btn('Later',x+115,y+228,55,30,camShut,'gold');return
 }
 let list=state.tanks.map((_,j)=>j).filter(camRoll),pages=max(1,Math.ceil(list.length/5));camPage=min(camPage,pages-1);
 let y=modalBox(302,'Critter Cam');txt(list.length?'Filmed while you were away '+elapsedText(camRolls[list[0]].to-camRolls[list[0]].from):'Filming every bay for you',X,y+2,'c');
 if(!list.length){camPicture(x,y+17);textBlock('Nothing to show yet. Stay away for half an hour or more, and a recap of each tank will be waiting when you come back.',X,y+92,160,'b')}
 list.slice(camPage*5,camPage*5+5).forEach((j,i)=>{
  let v=y+16+i*37,r=camRolls[j],n=r.bits.length;frame(x,v,170,35,'w','d','h');spr('critterCam',x+16,v+17);
  txt(within(bayName(j)+'  '+tankName(state.tanks[j],70),bayName(j),92),x+30,v+7,'j','left');txt(n?n+' moment'+(n>1?'s':''):'A quiet time',x+30,v+20,'c','left');
  btn('Watch',x+122,v+5,43,25,()=>openRecap(j),'green');hits.at(-1).label='Watch '+bayName(j)
 });
 if(pages>1)btn('More  '+(camPage+1)+'/'+pages,x,y+206,170,20,()=>camPage=(camPage+1)%pages,'gold');
 btn('Done',x,y+229,170,28,camShut,'green')
}
// On the page after a break: a button for the bay that is showing, or a line about the cam for anyone without it.
function camAway(a,y){
 if(camRoll(a.j))return true;
 if(!state.cam&&introOpen('cam')&&a.rows.length<7&&absence.elapsed>=BREAK_MS){let v=y+36+a.rows.length*25;spr('critterCam',X-73,v+9);txt('A Critter Cam would show you.',X-60,v+6,'c','left');rect(X-60,v+15,tw('A Critter Cam would show you.'),1,'c');hit('About the Critter Cam',X-85,v-3,170,24,()=>show('cam'))}
 return false
}
