// Watch as something to leave on: the screen stays awake, the buttons fade, the picture visits every tank, and now and then something rare happens.
// state.watch: {got:{id:what was seen last}, left: seconds of watching until the next rare moment, secs: watched in all, stay: true to keep to one tank}.
// It pays no coins and no XP, so nobody has to leave a screen on. What it gives is the album, pictures, and two decorations (decorPrizes).
const RESTAFTER=12,TOURAFTER=60,TOUR=75,MOMENTSHOW=15,FIRSTMOMENT=60,MOMENTGAP=300,MOMENTMORE=420;
let watchTouch=0,tourAt=0,watchSecs=0,watchFound=[],moment=null,wake=null,wakeAsk=0,wakeNo=false,wakeTry=0;
const watchBook=()=>state.watch??={got:{},left:FIRSTMOMENT,secs:0},momentsSeen=(s=state)=>keys(s.watch?.got||{}).length,watchRests=()=>watching&&!picturing&&T-watchTouch>RESTAFTER;
// ---- Keeping the screen awake. Older phones cannot, and a phone may take it back at any time, so it is asked for again.
const canStay=()=>typeof navigator!=='undefined'&&!!navigator.wakeLock?.request&&!wakeNo;
function stayAwake(){
 if(!watching||wake||document.hidden||!canStay())return;
 let id=++wakeAsk;
 try{navigator.wakeLock.request('screen').then(w=>{if(id!==wakeAsk||!watching){w.release?.()?.catch?.(()=>{});return}wake=w;w.addEventListener?.('release',()=>{if(wake===w)wake=null})},()=>{})}catch{wakeNo=true}
}
function letSleep(){wakeAsk++;let w=wake;wake=null;try{w?.release?.()?.catch?.(()=>{})}catch{}}
// ---- The rare moments. Each has a title, what is said of it, when it can happen, a hint for the album, and a picture.
// c is the scene as it was: s season, dark, nap. `ok` gets the tank, the critter and c with rain as well.
function sillView(x,y,w,h,q,t){
 let big=w>100;newsLand('meadow',q.s,q.dark,x,y,w,h-(big?17:9),rng(11));
 let v=y+h-(big?18:10),d=q.dark;rect(x,v,w,h-(v-y),d?'#3b2b45':'#a9683f');rect(x,v,w,2,d?'#594264':'#d99a5b');rect(x,v+(big?8:4),w,1,d?'#2b1f35':'#7d4a30');
 rect(x+round(w*.5)-(big?2:1),y,big?4:2,v-y,d?'#3b2b45':'#a9683f');rect(x+round(w*.5)-(big?2:1),y,1,v-y,d?'#594264':'#d99a5b');return v
}
// Whoever lives in the tank watches from the window sill. Anybody who needs water has a glass of it.
function sillFolk(x,y,w,h,q,v,t){
 let big=w>100,z=big?2:1,f={...q.f,born:0},[sw,sh]=spriteSize(f),px=x+round(w*.2),foot=y+h-(big?6:3),wet=isFish(f.kind)||f.kind==='Axolotl';
 if(wet){let a=round(sw*z*.5)+(big?6:3),b=sh*z+(big?9:5);px=max(px,x+a+2);rect(px-a,foot-b,a*2,b,q.dark?'#2b4a80':'#7cc8dc');rect(px-a,foot-b+1,a*2,1,'w');petSprite(f,px,foot-round(b/2)+round(sin(t*1.5)),z,false,{},q.nap);alpha(.5,()=>{rect(px-a-1,foot-b-2,1,b+2,'w');rect(px+a,foot-b-2,1,b+2,'w');rect(px-a+2,foot-b+3,1,b-6,'w')});return}
 oval(px,foot,round(sw*z*.42),z,'#12232e50');petSprite(f,px,foot-round(sh*z/2)-(q.nap?0:round(abs(sin(t*1.8)))),z,false,{},q.nap)
}
function nookView(x,y,w,h,q,t){
 let k=q.f.kind;if(isFish(k)||k==='Axolotl')return riverScene(x,y,w,h,q.dark,isFish(k)?k:undefined);
 let big=w>100,d=q.dark,g=y+round(h*.74);rect(x,y,w,h,d?'#1d2b4c':'#8fd0c4');rect(x,y+round(h*.4),w,round(h*.36),d?'#25395c':'#b2e0c5');
 for(let i=0;i<(big?7:5);i++)oval(x+round(w*i/(big?6:4)),g+2,round(w*.12),round(h*(.2+i%3*.06)),d?'#1f4a4c':'t');for(let i of [.07,.93])fern(x+round(w*i),g+4,big?9:5,round(i*90));
 rect(x,g,w,y+h-g,d?'#4a3340':'#9a623d');rect(x,g,w,2,d?'#2f6a58':'l');for(let i=0;i<w/5;i++)rect(x+i*23%w,g+4+i*7%max(1,y+h-g-5),2,1,d?'#5f4552':'e')
}
const nookFoot=(y,h)=>y+round(h*.9);
function nookFolk(f,px,foot,z,flip,nap,lift=0){let [sw,sh]=spriteSize(f),wet=isFish(f.kind)||f.kind==='Axolotl';if(!wet)oval(px,foot,round(sw*z*.42),z,'#12232e50');petSprite({...f,born:0},px,foot-round(sh*z/2)-lift-(wet&&!nap?round(sh*z*.5):0),z,flip,{},nap)}
// Where something that flies is now: a loose figure of eight on the right of the window.
const flit=(x,y,w,h,t,a=0)=>[x+round(w*(.68+.2*sin(t*.7+a))),y+round(h*(.36+.13*sin(t*1.4+a)))];
const visitorArt=(icon,at)=>(x,y,w,h,q,t)=>{let v=sillView(x,y,w,h,q,t),z=w>100?2:1,rows=sprites[icon];at(x,y,w,h,q,t,v,z,rows[0].length,rows.length);sillFolk(x,y,w,h,q,v,t)};
// It comes in along the sill, and hops a little.
const perch=icon=>visitorArt(icon,(x,y,w,h,q,t,v,z,a,b)=>spr(icon,x+round(w*(.72+.03*floor(sin(t*.6)*2))),v-round(b*z/2)+z-round(max(0,sin(t*3))*2),z,sin(t*.5)>0));
art('dragonflyUp','....kkk..kkk....... ...kwxwkkwxwk...... ....kxwxkxwxk...... .....kxwkxwkkkkk... kkkkkkkskkskqqksk.. kqskqskqqqqqqqkwkk. kkkkkkkzzkzzkkskk.. .....kxxkxxk.kk.... ....kxwkkxwk....... .....kk..kk........');
art('foxTrot','................k..k.. ...............kokkok. ...............koooook .kkk..........kookookk kwwokk.......kooooowwk kwoooookkkkkkkooowwwkk .koooooooooooooookkk.. ..kkoooooooooooook.... ....kkooooooooowok.... ......koookkkoowwk.... ......kokok..kokok.... .....kbk.kbk.kbk.kbk.. .....kk...kk.kk...kk..');
const oddMoments={
 look:['Nose to the glass','NAME came right up to the glass to have a look at you.','When one is awake',(t,p,c)=>!c.nap,(x,y,w,h,q,t)=>{nookView(x,y,w,h,q,t);let z=w>100?4:2;petSprite({...q.f,born:0},x+round(w/2)+round(sin(t*.8)*3),y+round(h*.6)+round(sin(t*1.3)*2),z,false);alpha(.16+.1*sin(t*1.3),()=>oval(x+round(w*.72),y+round(h*.45),round(w*.07),round(h*.09),'w'))}],
 dream:['A good dream','NAME smiled in its sleep. It was dreaming of supper.','When one is asleep',(t,p,c)=>c.nap,(x,y,w,h,q,t)=>{nookView(x,y,w,h,q,t);let z=w>100?2:1,f=nookFoot(y,h),px=x+round(w*.36);nookFolk(q.f,px,f,z,false,true);let u=x+round(w*.7),v=y+round(h*.28)+round(sin(t)*2);for(let i=0;i<3;i++)oval(x+round(w*(.47+i*.05)),y+round(h*(.58-i*.08)),1+i*z*.6,1+i*z*.5,'w');oval(u,v,round(w*.16),round(h*.19),'w');spr(q.pic&&sprites[q.pic]?q.pic:'heart',u,v,z)}],
 bubbles:['Bubble trouble','NAME found out that bubbles can be chased.','In a water tank',(t,p,c)=>!!t.water&&!c.nap,(x,y,w,h,q,t)=>{nookView(x,y,w,h,q,t);let z=w>100?2:1;for(let i=0;i<9;i++){let u=(t*.22+i/9)%1,r=(1+i%3)*z*.7;alpha(.85,()=>{oval(x+round(w*(.35+i*.07)+sin(t*2+i)*3),y+round(h*(.9-u*.8)),r,r,'x');dot(x+round(w*(.35+i*.07)+sin(t*2+i)*3),y+round(h*(.9-u*.8)),'w')})}nookFolk(q.f,x+round(w*(.5+.24*sin(t*.7))),nookFoot(y,h)-round(h*.12)+round(sin(t*2)*3),z,cos(t*.7)<0,false)}],
 pair:['Side by side','NAME and PAL sat close together for a while.','When two live together',(t,p,c)=>!!t.mate?.name,(x,y,w,h,q,t)=>{nookView(x,y,w,h,q,t);let z=w>100?2:1,f=nookFoot(y,h),[a]=spriteSize(q.f),g=round(a*z*.52);nookFolk(q.f,x+round(w/2)-g,f,z,false,q.nap);nookFolk(q.m||q.f,x+round(w/2)+g,f,z,true,q.nap);spr('heart',x+round(w/2),y+round(h*.24)+round(sin(t*2)*2),z)}],
 shoal:['Follow me!','NAME led the whole shoal round and round.','When a shoal swims',(t,p,c)=>!!t.shoal?.length&&!c.nap,(x,y,w,h,q,t)=>{nookView(x,y,w,h,q,t);let z=w>100?2:1;for(let i=4;i>=0;i--){let a=t*.8-i*.52;petSprite({...q.f,born:0},x+round(w*(.5+.34*cos(a))),y+round(h*(.46+.22*sin(a))),i?max(1,z-1):z,sin(a)>0,{},false)}}],
 moon:['A shower of light','Moonlight gathered around NAME, and then it was gone.','With a Moonlit critter',(t,p)=>!!p.moonlit,(x,y,w,h,q,t)=>{nookView(x,y,w,h,{...q,dark:true},t);let z=w>100?2:1,f=nookFoot(y,h);alpha(.13+.05*sin(t),()=>{oval(x+round(w/2),f-round(h*.2),round(w*.24),round(h*.34),'w');oval(x+round(w/2),f-round(h*.2),round(w*.16),round(h*.24),'w')});nookFolk(q.f,x+round(w/2),f,z,false,q.nap);for(let i=0;i<16;i++){let u=(t*.14+i*.137)%1;alpha(1-u,()=>rect(x+round(w*(.2+i*29%60/100)),y+round(h*u),i%3?1:z,i%3?1:z,i%2?'w':'h'))}}],
 robin:['A robin looks in','A robin hopped along the window sill and looked at NAME.','By day',(t,p,c)=>!c.dark,perch('wRobin')],
 owl:['Whoo is there?','A tawny owl sat outside and turned its head to look at NAME.','At night',(t,p,c)=>c.dark,(x,y,w,h,q,t)=>{let v=sillView(x,y,w,h,q,t),z=w>100?2:1,b=sprites.wOwl.length,u=x+round(w*.74),a=y+round(h*.62);rect(x+round(w*.56),a,round(w*.44),2*z,'b');rect(x+round(w*.56),a,round(w*.44),1,'c');spr('wOwl',u,a-round(b*z/2)+z,z,sin(t*.5)>0);sillFolk(x,y,w,h,q,v,t)}],
 bat:['Bats at supper','Bats were catching tiny insects outside, one after another.','At night, not in winter',(t,p,c)=>c.dark&&c.s<3,visitorArt('wBat',(x,y,w,h,q,t,v,z)=>{for(let i=0;i<3;i++){let [a,b]=flit(x,y,w,h,t*1.5,i*2.1);spr('wBat',a,b+round(sin(t*14+i)*z),i?1:z,cos(t+i)<0)}})],
 butterfly:['A flying visit','A butterfly rested on the window. NAME kept very still.','A spring or summer day',(t,p,c)=>!c.dark&&c.s<2,visitorArt('wPeacock',(x,y,w,h,q,t,v,z)=>{let [a,b]=flit(x,y,w,h,t*.8);spr('wPeacock',a,b+round(sin(t*9)*z*.6),z)})],
 ladybird:['Up the glass','A ladybird walked all the way up the window, and then flew off.','By day, not in winter',(t,p,c)=>!c.dark&&c.s<3,visitorArt('wLadybird',(x,y,w,h,q,t,v,z)=>{let u=(t*.06)%1;spr('wLadybird',x+round(w*.72)+round(sin(t*2)*2),v-round((v-y-10)*u)-6*z,z)})],
 bee:['Busy bee','A bumblebee bumped into the window twice, and then found the flowers.','A spring or summer day',(t,p,c)=>!c.dark&&c.s<2,visitorArt('wBee',(x,y,w,h,q,t,v,z)=>{let [a,b]=flit(x,y,w,h,t*1.3);for(let i=0;i<4;i++)bloom(x+round(w*(.58+i*.1)),v-3*z,['w','i','g','I'][i],z);spr('wBee',a,b+round(sin(t*20)),z,cos(t*.9)<0)})],
 dragon:['A dart of blue','A dragonfly stopped in mid air, looked in, and was off again.','A summer day',(t,p,c)=>!c.dark&&c.s===1,visitorArt('dragonflyUp',(x,y,w,h,q,t,v,z)=>{let i=floor(t*.5),f=min(1,(t*.5%1)*4),at=j=>[.6+j*37%30/100,.2+j*53%34/100],[a,b]=at(i),[c,d]=at(i+1);spr('dragonflyUp',x+round(w*(a+(c-a)*f)),y+round(h*(b+(d-b)*f)),z,c<a)})],
 fox:['A fox goes by','A fox trotted past, stopped, and looked straight at NAME.','At night',(t,p,c)=>c.dark,visitorArt('foxTrot',(x,y,w,h,q,t,v,z)=>{let b=sprites.foxTrot.length;spr('foxTrot',x+round(w*(.74+.1*sin(t*.5))),v-round(b*z/2)+3*z-round(abs(sin(t*3))),z,cos(t*.5)<0)})],
 wren:['Small and loud','A wren sang on the window sill. It is a very big song for a tiny bird.','An autumn or winter day',(t,p,c)=>!c.dark&&c.s>1,(x,y,w,h,q,t)=>{perch('wWren')(x,y,w,h,q,t);let z=w>100?2:1;for(let i=0;i<2;i++){let u=(t*.5+i/2)%1;alpha(1-u,()=>spr('note',x+round(w*.84)+round(sin(t*2+i)*3),y+round(h*(.56-u*.36)),z))}}],
 rainbow:['A rainbow!','The sun came out in the rain, and there was a rainbow.','A rainy day',(t,p,c)=>!c.dark&&c.rain,(x,y,w,h,q,t)=>{let v=sillView(x,y,w,h,q,t),R=round(w*.34),z=w>100?2:1;['r','o','g','m','s','#8f6fd0'].forEach((k,i)=>alpha(.75,()=>{for(let a=0;a<=90;a++){let u=a/90*Math.PI,r=R-i*z;rect(x+round(w*.64)-round(cos(u)*r),y+round(h*.66)-round(sin(u)*r*.9),z,z,k)}}));for(let i=0;i<w/7;i++)alpha(.5,()=>rect(x+i*31%w,y+(i*23+floor(t*50))%(v-y),1,3,'x'));sillFolk(x,y,w,h,q,v,t)}],
 star:['Make a wish','A shooting star crossed the sky. NAME saw it too.','A clear night',(t,p,c)=>c.dark&&!c.rain,(x,y,w,h,q,t)=>{let v=sillView(x,y,w,h,q,t),u=(t*.35)%1.6,z=w>100?2:1;if(u<1)for(let i=0;i<12;i++)alpha(max(0,1-i/12),()=>rect(x+round(w*(.95-u*.6))+i*2*z,y+round(h*(.06+u*.34))-i*z,z,z,i<3?'w':'h'));sillFolk(x,y,w,h,q,v,t)}],
 snow:['Snow at the window','Snow drifted past. NAME watched it come down.','In winter',(t,p,c)=>c.s===3,(x,y,w,h,q,t)=>{let v=sillView(x,y,w,h,q,t);for(let i=0;i<w;i+=3)rect(x+i,v-1-round(abs(sin(i*.11))*2),3,2+round(abs(sin(i*.11))*2),'w');sillFolk(x,y,w,h,q,v,t)}]
},momentKeys=keys(oddMoments);
const momentArt=(q,x,y,w,h)=>clipTo(x,y,w,h,()=>oddMoments[q.id][4](x,y,w,h,q,calmOn()?HELD:T)),oddWords=q=>oddMoments[q.id][1].replaceAll('NAME',q.f.name).replaceAll('PAL',q.m?.name||'a friend');
// What a picture needs to look the same for ever.
function castOf(p){let f={};for(let k of ['kind','name','breed','coat','look','seed','moonlit'])if(p[k]!=null)f[k]=k==='look'?[...p[k]]:p[k];return f}
function momentsNow(t=tank(),n=now()){
 let p=t?.pet;if(!p?.name)return [];
 let c={nap:!!sleepAt(p,n),dark:clockPhase(n)==='Night',s:seasonOf(n),rain:!!raining()};
 return momentKeys.filter(k=>oddMoments[k][3](t,p,c))
}
// Somebody new is far more likely than one seen before. Once all that can happen now have been seen, they come half as often.
function startMoment(id,t=tank(),n=now()){
 let p=t.pet,b=watchBook(),was=b.got[id],q={id,n:(was?.n||0)+1,first:was?.first||floor(n),at:floor(n),s:seasonOf(n),dark:clockPhase(n)==='Night',nap:!!sleepAt(p,n),f:castOf(p)};
 if(id==='pair')q.m=castOf(t.mate);
 b.got[id]=q;moment={q,at:T,isNew:!was};if(!watchFound.some(a=>a.id===id))watchFound.push({id,isNew:!was});
 if(!q.dark){chime(660);chime(880)}save();return q
}
// Runs with the clock while Watch is open, never in a page that is hidden.
let momentLast='';
function watchTime(dt,rnd=Math.random){
 if(!watching||document.hidden||dt<=0)return;
 let b=practice?null:watchBook();watchSecs+=dt;if(b)b.secs=min(1e9,(b.secs||0)+dt);
 if(T-wakeTry>20||T<wakeTry){wakeTry=T;stayAwake()}
 if(moment&&(T-moment.at>MOMENTSHOW||T<moment.at))moment=null;
 if(watchRests()&&!moment&&!coinSpot&&!b?.stay&&T-watchTouch>TOURAFTER&&T-tourAt>TOUR)nextWatch();
 if(!b||moment)return;
 b.left-=dt;if(b.left>0)return;
 let can=momentsNow(),fresh=can.filter(k=>!b.got[k]);b.left=round((MOMENTGAP+rnd()*MOMENTMORE)*(fresh.length?1:2));if(!can.length)return;
 // New ones are likeliest, then those seen least. Never the same one twice running.
 let last=momentLast,w=can.map(k=>!b.got[k]?5:k===last&&can.length>1?0:1/b.got[k].n),r=rnd()*w.reduce((a,c)=>a+c,0),i=0;while(i<can.length-1&&r>=w[i])r-=w[i++];startMoment(momentLast=can[i])
}
const watchTanks=()=>tankOrder().filter(j=>state.tanks[j]?.pet?.name&&!state.tanks[j].gone);
function nextWatch(){
 let list=watchTanks();tourAt=T;if(list.length<2)return false;
 state.current=list[(list.indexOf(state.current)+1)%list.length];task=null;hover=-1;finger=reaction=null;return true
}
// ---- The picture at rest: no words but the time. At night it is darker, and it moves by a dot or two so that nothing stays in one place.
const restShift=()=>{let i=floor(T/60);return watchRests()?[[0,0],[1,0],[2,1],[1,2],[0,1],[-1,2],[-2,1],[-1,0]][i%8]:[0,0]};
function restCover(){
 let rest=watchRests(),f=rest?clamp((T-watchTouch-RESTAFTER)/3,0,1):0,dip=clamp(1-abs(T-tourAt-.35)/.35,0,1);
 if(rest&&clockPhase()==='Night')alpha(.42*f,()=>rect(0,0,W,H,'#0b1026'));
 if(dip>0&&rest&&!calmOn())alpha(dip,()=>rect(0,0,W,H,'#12182c'));
 if(moment)momentCard();
 if(rest&&!moment)alpha(.8*f,()=>{let s=clockText(now()),[a,b]=restShift(),w=tw(s);rect(X-round(w/2)-5,5+b,w+10,15,'#12182c90');txt(s,X,9+b,'w')});
 if(!rest&&T-watchTouch<4&&watchSecs>RESTAFTER&&until<=now()){let s='Tap again to leave',w=tw(s)+14;frame(X-round(w/2),23,w,17,'n','a','t');txt(s,X,28,'w')}
}
// It opens over the tank like an eye, and closes again.
function momentCard(){
 let u=T-moment.at,f=calmOn()?1:min(1,u/.5,(MOMENTSHOW-u)/.5);if(f<=0)return;
 let q=moment.q,w=176,h=112,x=X-88,y=Y-62,v=round(h/2*f);
 clipTo(x-4,y+round(h/2)-v-4,w+8,v*2+30,()=>{let lines=wrap(oddWords(q),162),b=18+lines.length*11;
  rect(x-2,y-2,w+4,h+4,'b');momentArt(q,x,y,w,h);rect(x-1,y-1,w+2,1,'w')});
 if(f===1){let lines=wrap(oddWords(q),162),b=21+lines.length*10;frame(x-2,y+h+2,w+4,b,'w','d','h');txt(oddMoments[q.id][0],x+6,y+h+8,'j','left');if(moment.isNew)txt('New!',x+w-6,y+h+8,'r','right');textBlock(oddWords(q),X,y+h+20,164,'b','center',10)}
}
function leaveWatch(){watchMode(false,watchFound.length?'watched':'')}
// ---- The pages.
let seenPage=0,seenNow='';
function momentFrame(q,x,y,w,h){rect(x+2,y+2,w,h,'#24152f50');rect(x,y,w,h,'b');rect(x+1,y+1,w-2,h-2,'w');momentArt(q,x+4,y+4,w-8,h-8)}
function openMoment(id){seenNow=id;show('momentpage')}
const clockLong=n=>{let m=max(1,round(n/60)),h=floor(m/60);return h?h+' h'+(m%60?' '+m%60+' min':''):m+(m===1?' minute':' minutes')};
function watchedView(){
 let list=watchFound.slice(-4).filter(a=>state.watch?.got[a.id]),rows=Math.ceil(list.length/2),fresh=watchFound.filter(a=>a.isNew).length,y=modalBox(127+rows*74,'While you were watching'),x=X-85;
 textBlock('You watched for '+clockLong(watchSecs)+'. '+(fresh?fresh+(fresh===1?' new moment!':' new moments!'):'Lovely to see again!'),X,y+2,164,'b');
 list.forEach((a,i)=>{let one=list.length===1,u=one?X-42:x+i%2*86,v=y+28+floor(i/2)*74;momentFrame(state.watch.got[a.id],u,v,84,56);txt(within(oddMoments[a.id][0],cut(oddMoments[a.id][0],82),82),u+42,v+60,a.isNew?'j':'b');hit('See '+oddMoments[a.id][0],u,v,84,70,()=>openMoment(a.id))});
 let v=y+32+rows*74;btn('See the album',x,v,84,29,()=>{seenPage=0;show('seenbook')},'gold','book');btn('Lovely!',X+1,v,84,29,()=>hasBack()?goBack():dismiss(),'green')
}
function momentView(){
 let q=state.watch?.got[seenNow];if(!q)return dismiss();
 let y=modalBox(276,oddMoments[q.id][0]),x=X-85;momentFrame(q,x,y+2,170,112);textBlock(oddWords(q),X,y+123,160,'b');
 txt(q.n===1?'Seen once':'Seen '+q.n+' times',x,y+160,'j','left');txt(new Date(q.at).toLocaleDateString('en-GB'),X+85,y+160,'c','right');
 btn('Keep a picture',x,y+176,170,27,()=>openPicture('moment',{q}),'gold','camera');
 btn('All moments',x,y+208,84,27,()=>show('seenbook'),'gold','book');btn('Done',X+1,y+208,84,27,()=>hasBack()?goBack():dismiss(),'green')
}
function seenBookView(){
 let pages=Math.ceil(momentKeys.length/6),y=modalBox(319,'Seen while watching'),x=X-85;seenPage%=pages;
 momentKeys.slice(seenPage*6,seenPage*6+6).forEach((k,i)=>{
  let q=state.watch?.got[k],u=x+i%2*86,v=y+2+floor(i/2)*68;
  if(q){momentFrame(q,u,v,84,51);txt(within(oddMoments[k][0],cut(oddMoments[k][0],82),82),u+42,v+55,'b');hit('See '+oddMoments[k][0],u,v,84,65,()=>openMoment(k))}
  else{frame(u,v,84,51,'p','d','h');txt('?',u+42,v+8,'c');textBlock(oddMoments[k][2],u+42,v+22,76,'c','center',10)}
 });
 txt(momentsSeen()+' of '+momentKeys.length+' seen. They only come in Watch.',X,y+208,'c');
 btn('Page '+(seenPage+1)+'/'+pages,x,y+222,55,27,()=>seenPage=(seenPage+1)%pages,'gold');hits.at(-1).label='More moments';btn('Start watching',x+57,y+222,113,27,()=>{if(tank()?.pet?.name)watchMode(true);else notify('Somebody has to live here first')},'green','heart');
 btn('Done',x,y+253,170,24,()=>hasBack()?goBack():dismiss(),'gold')
}
const watchReady=()=>state.known.length>2&&watchTanks().length>0&&(state.watch?.secs>20||state.tanks.some(t=>t.pet?.knowledge?.length));
function watchNewsView(){
 let many=watchTanks().length>1,y=modalBox(many?316:284,'Leave Watch on'),x=X-85;
 textBlock('Busy with something else? Put your phone where you can see it.',X,y+1,164,'b');
 helpRows(y+28,[['sun',canStay()?'The screen stays on':'Your screen may turn off',canStay()?'It needs power, so plug your phone in for a long watch.':'This phone keeps its own time. Look in its settings.'],['clockIcon','It looks after itself','Buttons fade, and at night the picture gets darker.'],['star','Rare moments','Some things only ever happen while you are in Watch.'],['book','Nothing is missed','Each one goes in an album. Look at it again any time.']]);
 let v=y+203;if(many){let b=watchBook();btn(b.stay?'Stays at one tank':'Visits every tank',x,v,170,26,()=>{b.stay=!b.stay;if(!b.stay)delete b.stay;save()},'gold','tankIcon');hits.at(-1).label='Visit every tank';v+=31}
 btn('Start watching',x,v,112,30,()=>{if(tank()?.pet?.name)watchMode(true);else{state.current=watchTanks()[0]??state.current;if(tank()?.pet?.name)watchMode(true);else dismiss()}},'green','heart');btn('Later',x+114,v,56,30,()=>hasBack()?goBack():dismiss(),'gold')
}
function validWatch(s){
 let w=s.watch,obj=x=>!!x&&typeof x==='object'&&!Array.isArray(x),nat=x=>Number.isSafeInteger(x)&&x>=0&&x<=1e14,name=x=>typeof x==='string'&&x.length<=NAMEFIT,cast=f=>obj(f)&&kinds.includes(f.kind)&&name(f.name)&&(f.seed==null||nat(f.seed))&&validGenes(f);
 return w==null||obj(w)&&Number.isFinite(w.left)&&w.left<1e5&&Number.isFinite(w.secs)&&w.secs>=0&&(w.stay==null||w.stay===true)&&obj(w.got)&&Object.entries(w.got).every(([k,q])=>Object.hasOwn(oddMoments,k)&&obj(q)&&q.id===k&&nat(q.n)&&q.n>0&&nat(q.at)&&nat(q.first)&&[0,1,2,3].includes(q.s)&&typeof q.dark==='boolean'&&typeof q.nap==='boolean'&&cast(q.f)&&(k==='pair'?cast(q.m):q.m==null))
}
