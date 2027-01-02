// Moments a pair share, and families living together.
// ---- Things a pair does together. Every moment is worked out from T, so both critters, the shelf and photos always agree.
// Moments: 0 play, 1 a shared meal, 2 asleep together, 3 the species' own way of showing affection, 4 side by side.
const DUO=26,DUO_LAST=9.5,FEAST=6.5,PALS=[0,DAY,5*DAY],palNames=['New friends','Close','Inseparable'];
const playNames={chase:'Playing chase',hide:'Hide and seek',splash:'Splashing about',fly:'Looping flight',leap:'Leapfrog',race:'A slow race'};
const duoWays={
 Woodlouse:['hide','hug','Huddling up'],Snail:['race','touch','Touching feelers'],Cricket:['leap','sing','A duet'],Ladybird:['fly','bask','Sharing the sun'],
 Frog:['splash','sing','Croaking together'],'Sand lizard':['chase','bask','Basking together'],Butterfly:['fly','turn','Spiral dance'],Hedgehog:['hide','turn','Round and round'],
 Newt:['splash','fan','Tail fanning'],Firefly:['fly','flash','Flashing back'],'Field mouse':['chase','touch','Nose to nose'],Toad:['splash','sing','Soft calls'],
 Spider:['hide','drum','Drum dance'],Gecko:['chase','sing','Chirping back'],'Hermit crab':['hide','touch','Feeler wave'],Scorpion:['chase','turn','Claw dance'],
 Axolotl:['splash','turn','Slow waltz'],Earthworm:['race','hug','Group hug'],'Moss sprite':['hide','swap','Swapping flowers'],'Ember drake':['chase','swap','Passing a spark'],
 Stickleback:['chase','turn','Zigzag together'],Minnow:['chase','swap','Side by side'],Bullhead:['hide','touch','Sharing a stone'],
 Perch:['chase','swap','Fin to fin'],'Crucian carp':['race','hug','Resting together'],'Arctic char':['chase','turn','Circling slowly'],Eel:['race','touch','Twined together'],'Shore crab':['race','touch','Claw in claw'],'Beadlet anemone':['hide','touch','Waving together'],Shanny:['hide','turn','Sharing a ledge'],Starfish:['hide','touch','Arm in arm'],Lumpsucker:['hide','turn','Side by side on a rock'],Seahorse:['chase','touch','Tails entwined'],
 'Stag beetle':['race','touch','Feelers touching'],'Hazel dormouse':['chase','hug','One warm ball'],'Slow worm':['race','hug','Two loops together'],'Leopard slug':['race','touch','Feelers waving'],
 'Dart frog':['chase','touch','Toe to toe'],
 'Leaf insect':['race','swap','Two leaves swaying'],
 Chameleon:['race','turn','Nodding slowly'],
 'Giant millipede':['race','hug','Two coils together'],
 'Bearded dragon':['race','turn','Waving back'],Jerboa:['leap','touch','Ear to ear'],'Desert beetle':['race','hug','Tucked in tight'],Tortoise:['race','turn','Nod for nod']
};
const duoWay=k=>duoWays[k]||['chase','touch','Nose to nose'];
const duoNames=k=>[playNames[duoWay(k)[0]],'Sharing a meal','Curled up together',duoWay(k)[2],'Side by side'];
const duoNeed=[0,0,1,1,2],duoIcons=['paw','food','moonIcon','heart','star'];
let feast=null;
// Friendship belongs to the two critters, so it survives a move and never goes down. Each remembers its last four partners.
function palTime(a,b){return a?.pals?.find(q=>q[0]===b?.seed)?.[1]||0}
function setPals(a,b,ms){for(let [p,q] of [[a,b],[b,a]])p.pals=[[q.seed,ms],...(p.pals||[]).filter(e=>e[0]!==q.seed)].slice(0,4)}
function palLevel(a,b){let ms=palTime(a,b);return ms>=PALS[2]?2:ms>=PALS[1]?1:0}
function befriend(t,end,h){
 let a=t.pet,b=t.mate,low=k=>min(a[k],b[k]);if(!a?.name||!b?.name||!tuckedIn(t,end)&&(low('food')<25||low('drink')<25))return;
 let was=palLevel(a,b),ms=palTime(a,b);if(ms>=PALS[2])return;
 setPals(a,b,min(PALS[2],round(ms+h*HR*(low('fun')>=25?2:1))));
 let now2=palLevel(a,b);if(now2===was)return;
 let e=entry(a);e.close=max(e.close||0,now2);t.closer=floor(end);let word=palNames[now2].toLowerCase();
 historyEvent(t,end,'heart',petName(a)+' and '+petName(b)+' are '+word+' now.');
 for(let [p,q] of [[a,b],[b,a]])thought(p,end,petName(q)+' and I are '+word+' now!','heart');
 pairNews(end,'They are '+word+' now!')
}
// The moment a pair is in. f fades it in and out, a is how long it has run, and lead stays the same critter when the player swaps them.
function duoNow(t){
 let a=t.pet,b=t.mate;if(!a?.name||!b?.name||game&&game.mode!=='photo')return null;
 let n=now(),here=t===tank(),lead=a.seed<b.seed||a.seed===b.seed&&a.gender==='Female'?a:b,level=palLevel(a,b),busy=here&&actionUntil>n;
 let sa=sleepAt(a,n),sb=sleepAt(b,n);
 if(sa||sb)return sa&&sb&&level>=1&&!busy?{id:2,f:1,a:T,lead,level}:null;
 let meal=feast?.t===t&&T-feast.at>=0&&T-feast.at<FEAST?{i:feast.i,f:clamp(min((T-feast.at)*2.5,(FEAST-T+feast.at)*1.2),0,1)}:null;
 if(!meal&&!busy&&!game)for(let p of [a,b]){let d=!meal&&dining(t,p);if(d&&!d.drink)meal={i:d.i,f:clamp(min(d.dt/650,(5200-d.dt)/850),0,1)}}
 if(meal)return {id:1,...meal,a:T,lead,level};
 if(busy||here&&tool==='drink'||[a,b].some(p=>min(p.food,p.drink)<25||p.health<40||sulking(p)||leaving(p)))return null;
 let clock=T+20-lead.seed%5,i=floor(clock/DUO),u=clock-i*DUO;
 if(u>=DUO_LAST)return null;
 let photo=game?.mode==='photo',list=[0,3,4].filter(k=>duoNeed[k]<=level),k;
 if(photo)k=i;else if(!level){if(i%2===0)return null;k=0}else{if(i%3===0)return null;k=i-floor(i/3)}
 let f=min(1,u/1.5,(DUO_LAST-u)/1.2),start=T-u;
 // A tap, a stroke or a sight worth a look ends the moment gently. A hello or a meal goes first.
 if(here){
  for(let e of [reaction,finger])if(e&&[a,b].includes(e.p)&&e.at>start)f=min(f,1-(T-e.at)*1.4);
  if(investigation?.at>start&&[a,b].includes(investigation.p))f=min(f,1-(T-investigation.at)*1.4);
  if(actionUntil)f=min(f,(n-actionUntil)/1000)
 }
 if(greeting&&[a,b].includes(greeting.p))f=min(f,T-greeting.at-6);
 if(feast?.t===t)f=min(f,T-feast.at-FEAST);
 return f>0?{id:list[(k+lead.seed)%list.length],f,a:u,lead,level,i}:null
}
// Where each of the two stands. The lead is on the left, side -1, and its partner on the right.
function duoPlace(t,q,side){
 if(t.water)return duoSwim(t,q,side);
 let A=area(t),k=t.pet.kind,wide=p=>sprites[k][0].length*petScale(p)/2,g=round((wide(t.pet)+wide(t.mate))/2)+1,a=q.a,seed=q.lead.seed,pool=swimmer(t.pet)&&poolOf(t);
 let edge=round(max(wide(t.pet),wide(t.mate)))+3,style=q.id===0?duoWay(k)[0]:q.id===3?duoWay(k)[1]:q.id===4?'walk':q.id===1?'meal':'bed';
 let n=q.i||0,cx=X,cy=Y,far=-1,x=0,y=0,lift=0,flip=side>0,step=0;
 // An open spot well away from any pond, or the best of eight.
 for(let j=0;j<8&&far<46;j++){let u=A.l+A.w/2+sin((n+j)*2.1+seed)*(A.w/2-58),v=A.top+A.h/2+6+cos((n+j)*3.7+seed)*(A.h/2-42),near=99;t.cells.forEach((c,i)=>{if(c.o==='pond'){let [a,b]=residentPoint(t,i);near=min(near,Math.hypot(a-u,(b-v)*1.3))}});if(near>far){far=near;cx=u;cy=v}}
 let at=i=>{let [u,v]=residentPoint(t,i);cx=u;cy=v};
 if(['splash','fan'].includes(style)&&!pool){let i=t.cells.findIndex(c=>c.o==='pond'&&c.w>0);if(i>=0)at(i);else if(style==='splash')style='chase'}
 if(style==='hide'){let i=t.cells.findIndex(c=>['leaves','log','stump','grass','moss','twigs','shell'].includes(c.o));if(i<0)style='chase';else at(i)}
 if(style==='bask'){let i=t.cells.findIndex(c=>['lamp','rock','slab'].includes(c.o));if(i>=0){at(i);cy+=9}}
 if(q.id===1)at(q.i);
 if(q.id===2)at(isTile(q.lead.nest)?q.lead.nest:35);
 if(pool){cx=pool.x;cy=pool.y}
 // Leave room for both, so neither is pushed back against the glass.
 let room=style==='chase'||style==='fly'||style==='hide'?g+18:style==='leap'?g*2.5:style==='race'?34:style==='walk'?g+14:g+4;
 cx=clamp(cx,A.l+edge+min(room,A.w/2-edge),A.l+A.w-edge-min(room,A.w/2-edge));cy=clamp(cy,A.top+26,A.top+A.h-22);
 if(style==='chase'){let w=a*2+(side<0?1.7:0);x=cos(w)*(g+18);y=sin(w)*17;flip=sin(w)>0;lift=abs(sin(a*9+side))*3}
 else if(style==='fly'){let w=a*1.9+(side<0?Math.PI:0);x=cos(w)*(g+12);y=sin(w)*13;flip=sin(w)>0;lift=9+sin(a*3+side)*4}
 else if(style==='turn'){let w=a*1.15+(side<0?Math.PI:0);x=cos(w)*g;y=sin(w)*9;flip=x>0;lift=profileOf(k).mode==='fly'?6+a*1.5:0}
 else if(style==='leap'){
  // Each in turn jumps over the other and lands in front.
  step=min(3,floor(a/2));let u=clamp((a-step*2-.5)/.75,0,1),turn=(step%2?1:-1)===side,back=side<0?floor((step+1)/2):floor(step/2);
  let from=side<0?-1+2*back:2*back,to=turn?from+2:from;x=(from+(to-from)*u-1.5)*g*.95;lift=turn?sin(u*Math.PI)*17:0;flip=false
 }
 else if(style==='race'){let u=clamp((a-.8)/7,0,1),e=sin(a*1.1+(side<0?0:2.2))*4*(1-u);x=-30+u*60+e+(u>=1&&side<0?3:0);y=side*11;flip=false}
 else if(style==='hide'){
  // One waits under cover while the other looks. At 5.5 seconds it is found, and both jump for joy.
  let found=a>5.5;
  if(side<0){x=found?min(1,(a-5.5)*4)*g*.6:0;y=found?2:0;lift=found?abs(sin((a-5.5)*6))*7:0;flip=true}
  else{let u=clamp((a-4.4)/1.1,0,1),wx=sin(a*1.25)*(g+16),wy=13+cos(a*1.9)*5;x=wx*(1-u)-g*1.2*u;y=wy*(1-u)+2*u;lift=found?abs(sin((a-5.5)*6+1))*7:0;flip=!u&&cos(a*1.25)<0}
 }
 else if(style==='splash'){x=side*g*.92;y=side*2;lift=pool?0:max(0,sin(a*3.4+(side<0?0:Math.PI)))*7}
 else if(style==='walk'){let w=a*.62+n;x=sin(w)*14+side*g*.96;y=sin(w*2)*5+side*2;flip=cos(w)<0;lift=profileOf(k).mode==='fly'?8+sin(a*3)*2:profileOf(k).mode==='hop'?abs(sin(a*4+side))*5:0}
 else if(style==='touch'){x=side*(g-1+max(0,sin(a*2.2))*-2);y=side}
 else if(style==='hug'){x=side*g*.62;y=side*2}
 else if(style==='bask'){x=side*g*.94;y=side}
 else if(style==='meal'){x=side*(g+4);y=3;lift=abs(sin(T*7+side))*1.6}
 else if(style==='bed'){x=side*g*.72;y=side*2}
 else{x=side*(g+4);y=side}
 x+=cx;y+=cy;
 if(pool){
  // A narrow pool has room for two only one behind the other.
  if(pool.v>pool.u){x=cx;y=cy+side*min(pool.v,9)}
  x=clamp(x,pool.x-pool.u-6,pool.x+pool.u+6);y=clamp(y,pool.y-pool.v,pool.y+pool.v);lift=min(lift,2)
 }
 return {x:clamp(x,A.l+edge,A.l+A.w-edge),y:clamp(y,A.top+14,A.top+A.h-9),lift,flip,style}
}
// The same moments under water. Swimmers use the open water, and a bullhead stays on the bed.
function duoSwim(t,q,side){
 let A=area(t),k=t.pet.kind,low=!floats(t.pet),wide=p=>sprites[k][0].length*petScale(p)/2,g=round((wide(t.pet)+wide(t.mate))/2)+1,a=q.a,n=q.i||0,seed=q.lead.seed,edge=round(max(wide(t.pet),wide(t.mate)))+3;
 let roof=poolRoof(t)+12,bed=A.top+BED*16+(low?8:0),base=A.top+A.h-(low?10:16),style=q.id===0?duoWay(k)[0]:q.id===3?duoWay(k)[1]:q.id===4?'walk':q.id===1?'meal':'bed';
 let cx=A.l+A.w/2+sin(n*2.1+seed)*(A.w/2-60),cy=low?(bed+base)/2+cos(n*3.7+seed)*8:roof+22+(bed-roof-26)*(.5+.5*cos(n*3.7+seed)),x=0,y=0,flip=side>0;
 let at=i=>{let [u,v]=tilePoint(i);cx=u;cy=surfaceTile(i)?roof+6:low?v+5:v-14};
 if(style==='hide'){let i=t.cells.findIndex((c,j)=>bedTile(j)&&(dens.includes(c.o)||leafy(c)));if(i<0)style='chase';else at(i)}
 if(q.id===1)at(q.i);
 if(q.id===2)at(isTile(q.lead.nest)&&bedTile(q.lead.nest)?q.lead.nest:51);
 let room=['chase','hide'].includes(style)?g+18:style==='walk'?g+14:g+4;
 cx=clamp(cx,A.l+edge+min(room,A.w/2-edge),A.l+A.w-edge-min(room,A.w/2-edge));
 if(style==='chase'){let w=a*2+(side<0?1.7:0);x=cos(w)*(g+18);y=sin(w)*(low?9:19);flip=sin(w)>0}
 else if(style==='turn'){let w=a*1.15+(side<0?Math.PI:0);x=cos(w)*g;y=sin(w)*(low?7:12)+(low?0:sin(a*7+side)*2);flip=x>0}
 else if(style==='hide'){
  let found=a>5.5,u=clamp((a-4.4)/1.1,0,1);
  if(side<0){x=found?min(1,(a-5.5)*4)*g*.6:0;y=found?-abs(sin((a-5.5)*6))*(low?2:7):0;flip=true}
  else{x=sin(a*1.25)*(g+16)*(1-u)-g*1.2*u;y=(low?8:-8)*(1-u);flip=!u&&cos(a*1.25)<0}
 }
 else if(style==='walk'){let w=a*.62+n;x=sin(w)*14+side*g*.96;y=sin(w*2)*(low?3:7)+side*2;flip=cos(w)<0}
 else if(style==='touch'){x=side*(g-1+max(0,sin(a*2.2))*-2);y=side}
 else if(style==='swap'){x=side*3+sin(a*.9)*22;y=side*7+sin(a*3+side)*1.5;flip=cos(a*.9)<0}
 else if(style==='bed'){x=side*g*.72;y=side*3}
 else{x=side*(g+4);y=style==='meal'?3+sin(T*5+side)*1.5:side}
 return {x:clamp(cx+x,A.l+edge,A.l+A.w-edge),y:clamp(cy+y,low?bed-4:roof,low?A.top+A.h-9:A.top+A.h-12),lift:0,flip,style}
}
// Blends a critter from wherever it was into the moment, and out again.
function joined(t,m){
 let h=digHome(t);if(!h.mate||!t.pet)return m;
 let q=duoNow(h);if(!q)return m;
 let side=t.pet===q.lead?-1:1,s=duoPlace(h,q,side),f=q.f,e=f*f*(3-2*f);
 let out={x:round(m.x+(s.x-m.x)*e),y:round(m.y+(s.y-m.y)*e),lift:(m.lift||0)*(1-e)+s.lift*e,sleep:q.id===2,flip:f>.5?s.flip:s.x<m.x-1?true:s.x>m.x+1?false:s.flip,action:-1,duo:{...q,side,style:s.style}};
 if(m.wet)out.wet=true;return f>.3?out:{...m,x:out.x,y:out.y,lift:out.lift}
}
function duoSeen(t,id){
 let p=t.pet,m=t.mate,e=entry(p);if((e.duo??=[]).includes(id))return;
 e.duo.push(id);let name=duoNames(p.kind)[id];
 thought(p,now(),petName(m)+' and I: '+name.toLowerCase()+'.','heart');thought(m,now(),petName(p)+' and I: '+name.toLowerCase()+'.','heart');
 if(!watching)notify('Field book - '+name);save()
}
// Small pictures for each moment. Shared ones are drawn once, by the lead.
function duoArt(t,m,x,z,s){
 let q=m.duo;if(!q)return;let h=digHome(t),a=q.a,d=m.flip?-1:1,lead=q.side<0,mine=(floor(a/1.3)%2===0)===lead;
 if(q.f>.9&&h===tank()&&scene==='home'&&!panel&&!tool&&!zoom&&!document.hidden)duoSeen(h,q.id);
 if(q.f<.6)return;
 let puff=(id,u,v,p)=>alpha(1-p,()=>spr(id,u,v-p*13)),k=t.pet.kind;
 if(q.style==='hide'){
  if(lead&&a<5.5){if(h.water){for(let j of [-1,1])spr('pondweed',x+j*7*s,z+(1+j)*s,s,j>0)}else for(let j of [-1,1])spr('leaves',x+j*5*s,z+(3+j)*s,s);if(sin(a*2)>.55){rect(x+3,z-4*s,2,2,'w');rect(x+4,z-4*s,1,1,'k')}}
  if(!lead&&a<4.4&&floor(a*1.2)%2===0)txt('?',x+d*9*s,z-14*s,'w');
  if(a>=5.5&&a<7){txt('!',x,z-15*s,'g');for(let j=0;j<4;j++){let u=(a-5.5)/1.5;alpha(1-u,()=>rect(x+(j-1.5)*(5+u*9),z-3*s-u*12+j%2*3,2,2,j%2?'e':'d'))}}
 }
 else if(q.style==='splash'){
  let u=(a*1.08+(lead?0:.5))%1;for(let j=0;j<5;j++)alpha(1-u*.7,()=>rect(x+(j-2)*(2+u*7),z+5*s-sin(u*Math.PI)*(7+j%2*4),2,2,j%2?'x':'q'));
  oval(x,z+6*s,(5+u*5)*s*.8,2,'#91fcff50')
 }
 else if(q.style==='race'){if(lead){spr('flag',x+clamp((7.8-a)/7,0,1)*60+(sprites[k][0].length/2+5)*s,z+3)}if(a>7.9)for(let j=0;j<3;j++)rect(x+(j-1)*7,z-12-(a*9+j*4)%9,2,2,j%2?'g':'r')}
 else if(q.style==='sing'){if(mine)for(let j=0;j<2;j++){let u=(a/1.3%1+j*.35)%1;puff('note',x+d*(9+j*5)*s*.8,z-4*s,u)}}
 else if(q.style==='flash'){if(mine)for(let j=0;j<2;j++){let u=(a/1.3+j/2)%1,w=(5+u*12)*s;alpha((1-u)*.8,()=>{for(let b=0;b<26;b++)dot(x+cos(b*.242)*w,z+2*s+sin(b*.242)*w*.8,'y')})}}
 else if(q.style==='fan'){let c=mine?1:0;if(c)for(let j=0;j<3;j++){let u=(a*1.6+j/3)%1;alpha(1-u,()=>rect(x+d*(6+u*9)*s,z+(j-1)*3*s,3,1,j%2?'q':'x'))}}
 else if(q.style==='bask'){if(lead)alpha(.16+.05*sin(a*2),()=>oval(x+12*s*.8,z+3,21*s,8*s,'g'))}
 else if(q.style==='drum'){if(mine)for(let j=0;j<3;j++){let u=(a*2+j/3)%1;alpha(1-u,()=>rect(x+(j-1)*7*s,z+7*s+u*3,3,1,'w'))}}
 else if(q.style==='swap'&&!h.water){if(lead){let u=(1-cos(a*1.6))/2,id=k==='Ember drake'?'flame':'flower',w=(sprites[k][0].length*s/2+5)*2;spr(id,x+w/2-6+u*12,z-7*s-sin(u*Math.PI)*7)}}
 if(q.id===1&&lead)spr('food',x+(sprites[k][0].length/2+3)*s,z+5*s);
 if([3,4].includes(q.id)&&lead){let u=(a/2.4)%1,g=sprites[k][0].length*s/2+2;puff('heart',x+(q.style==='turn'?0:m.flip&&q.style==='walk'?g*.2:g)+sin(a*3)*2,z-11*s,u)}
 if(q.id===2&&lead&&T%7<2){let u=T%7/2;puff('heart',x+8*s,z-9*s,u)}
}
// The Field book's page of moments for one species, with the pair at home when there is one. It uses `detail`, so Back works.
function duoPair(k=detail){k=baseOf(k);let t=tank();return t?.mate&&t.pet.kind===k?t:state.tanks.find(b=>b.mate&&b.pet.kind===k)||state.tanks.filter(b=>b.side?.mate&&b.side.pet.kind===k).map(sideView)[0]}
function openDuo(k){detail=k;let t=duoPair(k);if(t)delete t.closer;show('duo')}
function palRow(level,x,y){for(let j=0;j<3;j++)spr('heart',x+(j-1)*13,y,1,false,j<=level?{}:paleHeart)}
function openYoung(t=tank()){
 if(!t?.young)return;if(t.young.fresh)return meetBaby(t.young);
 let i=state.tanks.indexOf(t);if(i!==state.current)changeView('home',i);show(state.family?'young':'family')
}
function familyView(){
 let t=tank(),b=t?.young;if(!b)return dismiss();state.family=true;
 let y=modalBox(332,'A little family!'),x=X-85;pairScene(t.pet,t.mate||b,y,true);
 if(t.mate)fine(grain,()=>petSprite(b,X,y+52-abs(round(sin(T*3)*2)),1));
 [['heart','It follows its parents, copies them and learns a habit from one of them.'],['food','They feed it, so it needs nothing from you. It grows the whole time.'],
 ['carrier','After a day and a half it moves to your carrier, ready for a home of its own.'],['shellEgg','The pair wait until then before they try for another egg.']].forEach(([icon,line],i)=>{
  let v=y+76+i*41;frame(x,v,170,39,'w','d','g');spr(icon,x+16,v+19,icon==='carrier'?1:2);let n=wrap(line,132).length;textBlock(line,x+32,v+20-n*5,132,'b','left',10)
 });
 btn('How sweet!',x,y+246,84,30,dismiss,'green','heart');btn('See the baby',X+1,y+246,84,30,()=>show('young'),'gold');
 txt('Tap the baby at any time to see how it is.',X,y+284,'c')
}
function youngView(){
 let t=tank(),b=t?.young;if(!b)return hasBack()?goBack():dismiss();
 let y=modalBox(327,b.name||'Their baby'),x=X-85,cx=X+29,c=stats(t),off=tempOff(b.kind,c,b),left=FAMILY-b.raise,folk=[t.pet,t.mate].filter(Boolean).map(p=>p.name||p.kind);
 frame(X-86,y,172,68,'w','d','g');portrait(b,X-56,y);
 txt(within((b.moonlit?'Moonlit ':'')+kindOf(b),kindOf(b)),cx,y+8,b.moonlit?'z':'j');spr(b.gender==='Male'?'male':'female',cx-26,y+24);txt(b.gender,cx+4,y+21,'b');if(b.moonlit)moonLink(cx,y+4);
 txt(stage(b)+' / '+ageText(b).replace(' old',''),cx,y+33,'c');lookLink(b,coats[b.coat]+' / '+b.trait,cx,y+45);starRow(b,cx,y+59);
 txt(left>0?'With its parents for '+shortWait(left):'Ready to move out! Make room for it.',X,y+74,left>0?'j':'r');
 rect(X-70,y+85,140,8,'b');rect(X-69,y+86,138,6,'p');rect(X-69,y+86,round(138*b.raise/FAMILY),6,'m');
 let meal='Fed by '+folk.join(' and '),days=min(5,(b.healthy||0)/24);if(tw(meal)>140)meal='Fed by both its parents';
 [['food',meal],['star',b.learnt==null?'Learns a habit in '+shortWait(DAY-b.raise):'Habit: '+habitOf(b).toLowerCase()],[off?'temp':'leaf',off?(off>0?'Too warm':'Too cold')+' to grow at '+c.deg+'°C':left>0?'Grown '+days.toFixed(1)+' of 5 good days':'Grows again in its own home']].forEach(([icon,line],i)=>{
  let v=y+98+i*20;frame(x,v,170,19,off&&i===2?'#ffe0b0':'#e1f3bc',off&&i===2?'e':'j',off&&i===2?'g':'m');spr(icon,x+12,v+9);txt(line,x+25,v+6,'b','left')
 });
 if(b.taught)hit('Who taught it',x,y+118,170,19,()=>notify(tw(b.taught+' taught it that')>160?'A parent taught it':b.taught+' taught it that'));
 traitBars(b,y+162,12);
 btn(b.name?'Rename':'Name it',x,y+226,84,27,()=>rename(b,true),b.name?'gold':'green','leaf');btn('To carrier',X+1,y+226,84,27,()=>{
  if(carrierFull())return notify('The carrier is full');
  if(left<=0){freeYoung(t,now());save();return show('carrier')}
  ask('Move it to the carrier early? It stops growing there until you find it a home.',()=>{advance(t,now());if(t.young===b&&!freeYoung(t,now()))return notify('The carrier is full');save();show('carrier')})
 },'gold','carrier');
 let tree=b.tid!=null&&recordOf(b.tid);if(tree)btn('Tree',x,y+257,41,27,()=>openTree(b.tid),'gold');btn('How it works',tree?x+43:x,y+257,tree?74:84,27,()=>show('family'),'gold');btn('Done',tree?x+119:X+1,y+257,tree?51:84,27,dismiss,'green')
}
function duoView(){
 let id=detail,k=baseOf(id),e=state.log?.[k];if(!e)return dismiss();
 let t=duoPair(k),a=t?.pet,b=t?.mate,y=modalBox(350,'Together'),x=X-85,seen=e.duo||[],names=duoNames(k),level=t?palLevel(a,b):e.close||0;
 frame(x,y,170,76,'w','d','g');
 if(t){
  let ms=palTime(a,b);petSprite(a,X-58,y+22,1.5);petSprite(b,X+58,y+22,1.5,true);palRow(level,X,y+11);txt(palNames[level],X,y+21,'j');
  let from=PALS[level],to=PALS[level+1],f=to?(ms-from)/(to-from):1;rect(X-66,y+38,132,7,'b');rect(X-65,y+39,130,5,'p');rect(X-65,y+39,round(130*f),5,'r');
  let fast=min(a.fun,b.fun)>=25;
  txt(level===2?'Egg chance +8%':'Next  /  '+palNames[level+1]+' in '+(to-ms>=2*HR*(fast?2:1)?Math.ceil((to-ms)/HR/(fast?2:1))+'h':shortWait((to-ms)/(fast?2:1))),X,y+49,'c');
  txt(level===2?'Friendship never goes down.':fast?'Both are having fun. Twice as fast!':'Play with them. It goes twice as fast!',X,y+60,'j')
 }else{
  petSprite({kind:id,coat:kinOf(id).coat||0},X-20,y+22,1.5);spr(id,X+20,y+22,1.5,true,Object.fromEntries(keys(P).map(q=>[q,'C'])));
  textBlock('Give a male and a female one tank. The longer they live together, the more they do.',X,y+42,160,'b','center',10)
 }
 names.forEach((name,i)=>{
  let got=seen.includes(i),v=y+80+i*34,open=duoNeed[i]<=level,ink=got?{}:Object.fromEntries(keys(P).map(q=>[q,'C']));
  frame(x,v,170,32,got?'#e1f3bc':'w',got?'j':'d',got?'m':'g');spr(duoIcons[i],x+15,v+16,1,false,ink);
  txt(got?name:'???',x+29,v+6,got?'j':'b','left');
  txt(got?(e.duoPaid||[]).includes(i)?'Seen and photographed':'Seen. A photo pays 10 coins':!open?'They need to be '+palNames[duoNeed[i]].toLowerCase():i===1?'Give them a meal':i===2?'Look in while they sleep':'Watch while they are awake',x+29,v+18,'c','left');
  if(got)spr((e.duoPaid||[]).includes(i)?'camera':'tick',X+75,v+9)
 });
 btn(t?'Go and watch':'Done',x,y+256,t?112:170,28,()=>{if(!t)return dismiss();changeView('home',state.tanks.indexOf(t));dismiss();notify('Keep an eye on them!')},'green',t?'camera':'');
 if(t)btn('Done',X+31,y+256,54,28,dismiss,'gold')
}
