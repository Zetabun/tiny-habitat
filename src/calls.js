// The real calls of real animals. A critter that is in the mood calls, a note appears beside it, and a tap opens its page.
// state.calls: {got: {call: when it was first heard}, news: [calls heard in Watch or the hide that have not been looked at yet]}.
// Nothing is paid for a call, as listening in Watch must never pay. Two decorations come with them (decorPrizes).
// Each call is a score: [sort, start, length, pitch, pitch at the end, loudness]. Sorts: s soft, t rounder, w rough, h breath.
// The same score is played and drawn, so a call can be seen with the sound off. They are made to sound alike, not recorded.
// Only an animal that really makes the sound may have one, and every line needs a source, listed in Phase 117 of docs/HISTORY.md.
const scoreOf=(n,gap,fn)=>Array.from({length:n},(_,i)=>fn(i,i*gap)),noteTypes={s:'sine',t:'triangle',w:'sawtooth'};
// at is where it is heard. only: the gender that calls. nap: heard from one that is asleep.
const voices={
 Frog:{at:'tank',name:'Common frog',title:'A soft purr',hint:'A common frog that is awake',about:'It croaks so softly that it is more like a purr. Now and then it calls from under the water.',notes:scoreOf(18,.085,(i,t)=>['t',t,.075,330-i%2*26,262,.034*min(1,(i+2)/6,(19-i)/5)])},
 'Tree frog':{at:'tank',name:'European tree frog',title:'Small but very loud',hint:'A tree frog that is awake',about:'It is as small as a thumb, yet on a still night you can hear it from over a kilometre away.',notes:scoreOf(11,.2,(i,t)=>['w',t,.12,1240,980,.02])},
 Toad:{at:'tank',name:'Common toad',title:'Let me go!',hint:'A male toad that is awake',only:'Male',about:'When one male grabs another by mistake, he squeaks until he is let go. It is much higher than a frog.',notes:scoreOf(7,.34,(i,t)=>['t',t,.15,560,470,.034])},
 Cricket:{at:'tank',name:'Field cricket',title:'A song at the door',hint:'A male cricket that is awake',only:'Male',about:'He sits at the door of his burrow and rubs his wings together. He only sings when it is warm.',notes:scoreOf(20,.1,(i,t)=>['s',floor(i/4)*.34+i%4*.042,.034,4300,4750,.008+i%4*.003])},
 Hedgehog:{at:'tank',name:'Hedgehog',title:'Huff and puff',hint:'A hedgehog that is awake',about:'When two hedgehogs meet they circle round and round, huffing. It can go on for hours.',notes:scoreOf(9,.27,(i,t)=>['h',t,i%2?.13:.2,i%2?520:820,0,i%2?.03:.05])},
 'Hazel dormouse':{at:'tank',name:'Hazel dormouse',title:'A tiny whistle',hint:'A dormouse that is asleep',nap:true,about:'Some people call it a snore. A dormouse that is fast asleep can make a thin, high whistle.',notes:scoreOf(4,.72,(i,t)=>['s',t,.5,2500,3300,.011])},
 'Field mouse':{at:'tank',name:'Wood mouse',title:'Too high for you',hint:'A field mouse that is awake',about:'Most of its calls are far too high for people to hear. This one has been made lower for you.',notes:scoreOf(6,.3,(i,t)=>['s',t,.13,i%2?5200:4300,i%2?4300:5600,.01])},
 Gecko:{at:'tank',name:'Moorish gecko',title:'One after another',hint:'A gecko that is awake',about:'It calls in a quick run of notes, mostly at the time of year when it looks for a partner.',notes:scoreOf(8,.17,(i,t)=>['t',t,.06,1500-i*40,980,.024])},
 'Dart frog':{at:'tank',name:'Dyeing dart frog',title:'Hardly a sound',hint:'A dart frog that is awake',about:'Its cousins shout for a mate all day long. This one hardly ever calls, and when it does it is very quiet.',notes:scoreOf(12,.05,(i,t)=>['t',t,.045,2100,1850,.006])},
 Butterfly:{at:'tank',name:'Peacock butterfly',title:'The hiss of a wing',hint:'A peacock butterfly that is awake',about:'It rubs its wings together to hiss. In a test, mice ran away when they heard it in the dark.',notes:scoreOf(5,.38,(i,t)=>['h',t,.16,5200-i%2*700,0,.03])},
 'Hermit crab':{at:'tank',name:'Hermit crab',title:'Knock on the shell',hint:'A hermit crab that is awake',about:'Some hermit crabs want the shell of another. They rap on it again and again with their own.',notes:scoreOf(12,.1,(i,t)=>['t',t+floor(i/4)*.34,.05,1150-i%4*50,700,.03])},
 Bullhead:{at:'tank',name:'Bullhead',title:'Knock, knock',hint:'A bullhead that is awake',about:'It knocks at any fish that comes too near to its stone. It does it by shaking its shoulders.',notes:scoreOf(10,.06,(i,t)=>['t',t+floor(i/5)*.75,.05,300,190,.05])},
 Seahorse:{at:'tank',name:'Seahorse',title:'Click!',hint:'A seahorse that is awake',about:'Two bones in its head click together as it snaps up its food.',notes:scoreOf(4,.62,(i,t)=>['t',t,.035,2700,900,.04])},
 Robin:{at:'yard',name:'Robin',title:'A song for winter',hint:'A robin in your garden',about:'Most birds go quiet in winter, but robins sing all through it. Each phrase is a little different.',notes:[[0,2900,3500],[.16,3900,3300],[.3,4700,4500],[.42,4700,3600],[.62,3100,4400],[.82,5200,3900],[1.55,3600,3000],[1.72,4200,4600],[1.86,4200,4600],[2.04,3000,2600],[2.24,4900,3700]].map(([t,a,b])=>['s',t,.13,a,b,.017])},
 'Song thrush':{at:'yard',name:'Song thrush',title:'Say it again',hint:'A song thrush in your garden',about:'It likes a phrase so much that it sings it three or four times before it moves on to the next.',notes:[0,1,2].flatMap(i=>[['s',i*.42,.1,2300,3000,.019],['s',i*.42+.13,.16,3300,2500,.019]]).concat([0,1,2,3].flatMap(i=>[['s',1.6+i*.3,.07,3900,3500,.017],['s',1.69+i*.3,.1,2700,3100,.017]]))},
 Wren:{at:'yard',name:'Wren',title:'A hundred notes',hint:'A wren in your garden',about:'It is one of the smallest birds here and one of the loudest. It fits over 100 notes into a few seconds.',notes:scoreOf(34,.062,(i,t)=>['s',t,.05,i<8?4200+i%2*900:i<24?5000-i%2*260:5600-i%3*700,i<8?4900:i<24?4300:4200,.015])},
 owl:{at:'hide',name:'Barn owl',title:'It never says hoo',hint:'A barn owl, from the hide',about:'A barn owl does not hoot. It gives a long, shrill screech, most of all in spring.',notes:[['h',0,1.1,2600,0,.07],['w',.03,.9,1500,1900,.008],['h',1.9,.9,2500,0,.05],['w',1.93,.7,1500,1850,.006]]},
 otter:{at:'hide',name:'Otter',title:'Where are you?',hint:'An otter, from the hide',about:'Otters whistle to keep in touch, most of all a mother and her cubs. It carries a long way.',notes:scoreOf(4,.7,(i,t)=>['s',t,.3,3700,4300,.018])},
 badger:{at:'hide',name:'Badger',title:'A bubbly purr',hint:'A badger, from the hide',about:'A male who has met a female makes a deep, bubbling purr. People call it a churr.',notes:scoreOf(26,.068,(i,t)=>['w',t,.055,210+i%3*14,170,.02*min(1,(i+2)/6,(27-i)/6)])},
 deer:{at:'hide',name:'Roe deer',title:'Not a dog!',hint:'A roe deer, from the hide',about:'Something gave it a fright. A roe deer barks like a dog, loudly enough to make you jump.',notes:[0,.95,1.9].flatMap(t=>[['w',t,.17,430,250,.035],['h',t,.15,900,0,.05]])},
 squirrel:{at:'hide',name:'Red squirrel',title:'Chuk, chuk',hint:'A red squirrel, from the hide',about:'It makes a soft chucking sound when it chases another squirrel through the trees.',notes:scoreOf(8,.24,(i,t)=>['w',t,.045,1100,620,.014])}
},voiceKeys=keys(voices),callBook=()=>state.calls??={got:{},news:[]},callsHeard=(s=state)=>keys(s.calls?.got||{}).length;
const SINGFOR=11,CALLFIRST=14;
let singing=null,singWait=CALLFIRST,voiceNow='Frog',voiceAt=-99,voicePage=0;
const scoreTime=v=>max(...v.notes.map(q=>q[1]+q[2]));
// Only an open, running sound can play. Returns false if nothing could be heard.
function playVoice(id,bus='nature'){
 if(!audio||state.muted||document.hidden||audio.state!=='running')return false;
 lane=buses[bus]||null;try{for(let [k,at,len,a,b,vol] of voices[id].notes)if(k==='h')hiss(a,len,vol,at);else blip(a,b,len,vol,at,noteTypes[k])}catch{return false}finally{lane=null}return true
}
// Who could call from where you are now: [call, whose it is].
function voicesHere(){
 if(practice||game||tool||zoom||arranging)return [];
 if(scene==='home'){let t=tank();if(!t||t.gone||belowNow(t))return [];
  return [t.pet,t.mate,...sideFolk(t)].filter(p=>p?.name&&!leaving(p)).map(p=>[idOf(p),p]).filter(([id,p])=>{let v=voices[id];return v?.at==='tank'&&(!v.only||p.gender===v.only)&&!!v.nap===!!sleepAt(p,now())&&p.health>=40})}
 if(scene==='yard'){let k=yardGuest(farOn);return voices[k]?.at==='yard'?[[k,null]]:[]}
 if(scene==='lookout'){let g=guestNow;return g&&g.seen&&!g.away&&g.stage==='calm'&&voices[g.id]?[[g.id,null]]:[]}
 return []
}
const voiceHeard=id=>!!state.calls?.got[id];
function heardVoice(id,looked=true){
 let b=callBook();if(b.got[id]){if(looked&&b.news.includes(id)){b.news=b.news.filter(k=>k!==id);save()}return false}
 b.got[id]=floor(now());if(!looked)b.news.push(id);save();return true
}
// Runs with the clock. In Watch and in the hide nothing needs a tap: whoever is there hears it. Elsewhere a tap on the note opens its page.
function callTime(dt,rnd=Math.random){
 if(!callsOpen()||document.hidden||dt<=0)return;
 if(singing){
  let age=T-singing.at,here=age>=0&&age<SINGFOR&&singing.scene===scene&&(scene!=='home'||singing.t===tank())&&!game&&!tool;
  if(here&&age>2&&!singing.done&&(watching||scene==='lookout')){singing.done=true;singing.fresh=heardVoice(singing.id,false);if(singing.fresh&&scene==='lookout')tellHide('You heard its call. It is in your book.')}
  if(!here||panel&&!watching)singing=null;return
 }
 if(panel)return;
 singWait-=dt;if(singWait>0)return;
 let can=voicesHere();if(!can.length){singWait=3;return}
 let fresh=can.filter(([id])=>!voiceHeard(id)),list=fresh.length?fresh:can,[id,p]=list[floor(rnd()*list.length)];
 singing={id,p,t:scene==='home'?tank():null,scene,at:T,fresh:!voiceHeard(id)};singWait=voiceHeard(id)?70+rnd()*60:30+rnd()*25;playVoice(id)
}
// Rings of sound, and the note to tap. x,y is the middle of whoever calls. Every place that draws an animal calls this after it.
function voiceMark(x,y,mine){
 let s=singing;if(!s||!mine(s))return;
 let f=T-s.at,fade=min(1,f*3,(SINGFOR-f)*1.5),len=scoreTime(voices[s.id]);if(fade<=0)return;
 if(f<len+.4&&!calmOn())alpha(.5*fade,()=>{for(let i=0;i<2;i++){let r=10+((f*1.1+i/2)%1)*15;for(let a=0;a<16;a++)dot(round(x+cos(a*Math.PI/8)*r),round(y-3+sin(a*Math.PI/8)*r*.7),'w')}});
 let say=s.fresh?watching||scene==='lookout'?'New call!':'Listen!':'',w=say?tw(say)+22:17,roof=scene==='home'?area(tank()).top-4:34,up=round(y-31-(calmOn()?0:abs(sin(f*2.4))*2)),low=up<roof,u=clamp(round(x+(low?15:9)),X-84,X+84-w),v=low?roof+4:up;if(low&&u<x+12)u=clamp(round(x-15-w),X-84,X+84-w);
 alpha(fade,()=>{frame(u,v,w,17,s.fresh?'y':'w',s.fresh?'j':'d','h',2);spr('note',u+8,v+8);if(say)txt(say,u+16,v+5,'b','left')});
 if(!watching&&!panel&&scene!=='lookout')hit('Listen to the call',u-3,v-4,w+6,25,()=>openVoice(s.id))
}
function openVoice(id){singing=null;heardVoice(id);voiceNow=id;voiceAt=T;show('voice');playVoice(id,'fx')}
// ---- The pages.
// Opens while somebody who has a call is on the screen, so that the first one can be heard at once.
const callsOpen=()=>introOpen('calls'),callsReady=()=>settledIn()&&state.known.length>3&&voicesHere().length>0;
function callsNewsView(){
 let now2=callsOpen()&&voicesHere().length,y=modalBox(285,'Listen!'),x=X-85;
 frame(x,y,170,58,'t','a','v');spr('Frog',X-44,y+31,2);for(let i=0;i<2;i++){let r=18+(calmOn()?i*8:((T*.7+i/2)%1)*18);alpha(.55,()=>{for(let a=0;a<20;a++)dot(round(X-44+cos(a*Math.PI/10)*r),round(y+28+sin(a*Math.PI/10)*r*.7),'w')})}
 frame(X-12,y+14,52,17,'y','j','h',2);spr('note',X-4,y+22);txt('Listen!',X+4,y+19,'b','left');
 helpRows(y+68,[['note','Tap the note','It pops up beside a critter that calls.'],['bookIcon'in sprites?'bookIcon':'book','Real calls','Made to sound like the real thing, with its true story.'],['crowIcon'in sprites?'crowIcon':'robinBird','Not only in tanks','Listen in your garden and in the hide as well.']]);
 btn(now2?'Hear the first one':'Calls you have heard',x,y+205,112,30,()=>{if(now2){dismiss();singing=null;singWait=.4}else{voicePage=0;show('calls')}},'green','note');btn('Later',x+114,y+205,56,30,()=>hasBack()?goBack():dismiss(),'gold')
}
function voiceFace(id,x,y,w,h,known=true){
 let v=voices[id],big=w>50;if(v.at==='hide'){let p={owl:'Dusk',otter:'Dusk',badger:'Dusk'}[id]||'Day',q=hideGot()[id]?.a||{at:0,s:id==='squirrel'?2:1,p};if(known)wildPrint(id,0,q,x,y,w,h);return}
 clipTo(x,y,w,h,()=>{rect(x,y,w,h,v.at==='yard'?'#cfe6a8':seaKinds.includes(id)||isFish(id)?'#8fcfd8':'#d6e6b4');rect(x,y+h-7,w,7,v.at==='yard'?'l':isFish(id)?'#c9b98f':'e');
  spr(v.at==='yard'?yardGuests[id][0]:id,x+round(w/2),y+round(h/2)+1,big?2:1,false,v.at==='yard'?{}:tints[id]||{})})
}
// The sound as a picture: time goes across, and the higher a note is, the higher it stands. Breath is a cloud of dots.
function scorePic(id,x,y,w,h,at=99){
 let v=voices[id],len=scoreTime(v),up=f=>y+h-4-round((h-8)*clamp(Math.log(f/140)/Math.log(6500/140),0,1)),played=at/len*w;
 rect(x,y,w,h,'#14213a');for(let i=1;i<4;i++)rect(x,y+round(h*i/4),w,1,'#22345a');
 clipTo(x,y,w,h,()=>{for(let [k,t,d,a,b] of v.notes){let u=x+3+round(t/len*(w-6)),n=max(2,round(d/len*(w-6))-1),lit=u-x<played;
  if(k==='h'){let c=up(a);for(let i=0;i<n*3;i++)rect(u+i*7%n,c-7+i*5%15,1,1,lit?'#9fe3ef':'#48648c')}
  else for(let i=0;i<n;i++)rect(u+i,up(a+(b-a)*i/n)-1,1,2,lit?k==='w'?'#ffc46b':'#c8f07a':'#5b7396')}});
 if(at<len+.15)rect(x+min(w-1,round(played)),y,1,h,'w')
}
const voiceWhere={tank:'Heard in a tank',yard:'Heard in the garden',hide:'Heard from the hide'};
function voiceView(){
 let id=voiceNow,v=voices[id],got=state.calls?.got[id];if(!got)return dismiss();
 let y=modalBox(268,v.title),x=X-85,quiet=state.muted||!volumeOf('fx');
 frame(x,y,62,58,'w','d','g');voiceFace(id,x+4,y+4,54,50);frame(x+65,y,105,58,'b','d','g');scorePic(id,x+69,y+4,97,50,T-voiceAt);
 txt(v.name,X,y+66,'j');textBlock(v.about,X,y+80,164,'b');
 txt(quiet?'Your sound is off. This is how it looks.':voiceWhere[v.at]+'  /  '+new Date(got).toLocaleDateString('en-GB'),X,y+128,'c');
 btn('Play it again',x,y+143,170,28,()=>{voiceAt=T;if(!playVoice(id,'fx')&&quiet)notify('Turn the sound on to hear it')},'green','note');
 btn('All calls',x,y+176,84,27,()=>{voicePage=floor(voiceKeys.indexOf(id)/8);show('calls')},'gold','book');btn('Done',X+1,y+176,84,27,()=>hasBack()?goBack():dismiss(),'green')
}
function callsView(){
 let pages=Math.ceil(voiceKeys.length/8),n=callsHeard(),y=modalBox(326,'Calls you have heard'),x=X-85;voicePage%=pages;
 voiceKeys.slice(voicePage*8,voicePage*8+8).forEach((id,i)=>{
  let v=voices[id],got=voiceHeard(id),a=x+i%2*86,b=y+2+floor(i/2)*53;frame(a,b,84,50,got?'w':'p','d','h');
  if(got){voiceFace(id,a+4,b+4,34,27);scorePic(id,a+40,b+4,40,27);txt(within(v.title,v.name,78),a+42,b+36,'b');hit(v.name+' call',a,b,84,50,()=>openVoice(id));if(state.calls.news.includes(id))callMark(a+72,b-5,'New')}
  else{txt('?',a+42,b+8,'c');textBlock(v.hint,a+42,b+22,76,'c','center',10);hit('Call not heard yet '+voiceKeys.indexOf(id),a,b,84,50,()=>notify(v.at==='tank'?'Keep one, and look for a note beside it':v.at==='yard'?'Look for it in your garden':'Sit in the hide at the reserve'))}
 });
 let next=Object.values(decorPrizes).filter(q=>q[4]==='calls').map(q=>q[2]).find(k=>n<k);
 txt(n+' of '+voiceKeys.length+' heard'+(next?'   /   next reward at '+next:''),X,y+219,'j');
 btn('Page '+(voicePage+1)+'/'+pages,x,y+233,84,28,()=>voicePage=(voicePage+1)%pages,'gold');hits.at(-1).label='More calls';btn('Done',X+1,y+233,84,28,()=>hasBack()?goBack():dismiss(),'green')
}
const validCalls=s=>{let c=s.calls;return c==null||!!c&&typeof c==='object'&&!!c.got&&typeof c.got==='object'&&!Array.isArray(c.got)&&Object.entries(c.got).every(([k,n])=>Object.hasOwn(voices,k)&&Number.isFinite(n)&&n>=0)&&Array.isArray(c.news)&&new Set(c.news).size===c.news.length&&c.news.every(k=>Object.hasOwn(c.got,k))};
