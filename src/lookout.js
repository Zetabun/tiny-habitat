// The hide: a small hut at the nature reserve with a window over the river. Wild animals come by while somebody sits there quietly.
// state.lookout: {at: the first visit, got: {animal: {n: times seen, first, a, b}}}. a and b are its two photos: {at, s season, p time of day}.
// There is nothing to catch, feed or keep, and no waiting outside the hide: somebody comes within moments of sitting down.
// A sudden tap or a fast turn sends the animal away for a few seconds. It always comes back, so nothing is ever lost.
const HIDENEED=14,HIDEFIRST=5,HIDEBACK=6,HIDEFAST=300,hideAt=[186,.34],
lookoutReady=()=>valleyReady()&&!!state.reserve?.walk&&state.known.length>=HIDENEED,lookoutOpen=()=>introOpen('hide')&&valleyReady(),
hideBook=()=>state.lookout??={at:0,got:{}},hideGot=(s=state)=>s.lookout?.got||{},
photosOf=id=>{let q=hideGot()[id];return +!!q?.a+ +!!q?.b},wildSeen=(s=state)=>Object.values(hideGot(s)).filter(q=>q.a||q.b).length,wildPhotos=(s=state)=>Object.values(hideGot(s)).reduce((n,q)=>n+ +!!q.a+ +!!q.b,0);
let sightX=0,sightTo=null,sightStamp=0,guestNow=null,guestWait=0,guestLast='',noise=0,hideWords='',hideWordsAt=0,flashAt=-9,printNow=null,hideFresh=0,wideArt=null,nearArt=null;
// ---- The place. Everything is measured across the whole view, which is wider than the window.
const sightW=()=>max(W+260,490),sightEnd=()=>sightW()-W,hideTop=30,hideSill=()=>H-112,hideY=f=>round(hideTop+(hideSill()-hideTop)*f),viewSpot=f=>round(W/2-26+f*(sightW()-W+52)),
guestSpots={vole:[.04,.93],badger:[.2,.53],squirrel:[.34,.5],kingfisher:[.44,.665],deer:[.58,.55],otter:[.66,.8],osprey:[.5,.2],hare:[.78,.6],owl:[.97,.56],starlings:[.55,.24]};
function openHide(){
 if(!lookoutOpen())return notify(lookoutReady()?soonSay('Ellis is opening it very soon'):'It opens when you have met '+HIDENEED+' species');
 leaveGame();cameFrom=null;hideCritter();tool='';zoom=null;arranging=null;landCard=null;dismiss();scene='lookout';
 let b=hideBook();if(!b.at)b.at=floor(now());sightX=round(sightEnd()/2);sightTo=null;sightStamp=T;guestNow=null;guestWait=HIDEFIRST;guestLast='';noise=0;printNow=null;hideFresh=0;flashAt=-9;tellHide('Sit still, and see who comes.');fx('tap');save()
}
function leaveHide(){
 let n=hideFresh;guestNow=null;printNow=null;scene='valley';landMan={x:hideAt[0],v:.46,path:[],dir:1,stamp:T};landSnap=true;landFree=false;landCard=null;wideArt=nearArt=null;dismiss();
 if(n)notify(n===1?'One new photo for the album!':n+' new photos for the album!');fx('tap')
}
function tellHide(s){hideWords=s;hideWordsAt=T}
// ---- Who comes. Somebody not yet photographed is likeliest, then somebody with one photo still to take. Never the same one twice running if there is a choice.
const hideAir=(n=now())=>({s:seasonOf(n),p:clockPhase(n),rain:raining(n),wind:weatherAt(n)==='wind'}),guestsNow=(n=now())=>{let c=hideAir(n);return guestIds.filter(id=>wildGuests[id].ok(c))};
function pickGuest(rnd=Math.random){
 let can=guestsNow(),w=can.map(id=>id===guestLast&&can.length>1?0:wildGuests[id].w*[3,2,1][photosOf(id)]),r=rnd()*w.reduce((a,b)=>a+b,0),i=0;while(i<can.length-1&&r>=w[i])r-=w[i++];return can[i]
}
// What it does while it is here, and for how long. It stays longer for somebody who still needs a photo of it.
const COME=2.4,CALM=11,ACT=10,stageTime={come:COME,calm:CALM,act:ACT,go:COME};
function startGuest(id=pickGuest()){
 if(!id)return null;let air=hideAir();guestNow={id,stage:'come',u:0,t:0,acts:0,away:0,seen:false,s:air.s,p:air.p,side:Math.random()<.5};return guestNow
}
function guestStep(dt,rnd=Math.random){
 noise=max(0,noise-dt*1.4);
 if(!guestNow){guestWait-=dt;if(guestWait<=0)startGuest(pickGuest(rnd));return}
 let g=guestNow;g.t+=dt;
 if(g.away>0){g.away-=dt;if(g.away<=0){g.away=0;g.stage='come';g.u=0;tellHide('Here it comes again!')}return}
 g.u+=dt;
 if(!g.seen&&g.u>.6&&inSight(g)){g.seen=true;let q=hideBook().got[g.id]??={n:0,first:floor(now())};q.n++;tellHide(wildGuests[g.id].an+'!');chime(720);save()}
 if(g.u<stageTime[g.stage])return;g.u=0;
 if(g.stage==='come')g.stage='calm';
 else if(g.stage==='calm'){let need=photosOf(g.id)<2;if(g.acts>=(need?4:2))g.stage='go';else{g.stage='act';g.acts++;if(g.seen)tellHide(wildGuests[g.id].cue);if(['kingfisher','otter','osprey'].includes(g.id))fx('bubble')}}
 else if(g.stage==='act')g.stage='calm';
 else{guestLast=g.id;guestNow=null;guestWait=5+rnd()*6;if(g.seen)tellHide('It has gone on its way.')}
}
function startle(){
 let g=guestNow;if(!g||g.away||g.stage==='go')return false;
 g.away=HIDEBACK;noise=1;tellHide(g.seen?'It heard you! Keep still. It will be back.':'Something ran off. Keep still. It will be back.');fx('leaves');return true
}
// Where it is now, across the whole view, and which way it looks.
function guestAt(g=guestNow){
 let [fx0,fy]=guestSpots[g.id],x=viewSpot(fx0),y=hideY(fy),t=g.t,act=g.stage==='act',flip=false,go=false,e=g.stage==='come'?min(1,g.u/COME):g.stage==='go'?1-min(1,g.u/COME):1,lift=0;
 if(g.id==='otter'){if(act)x+=4;else{x+=round(sin(t*.3)*46);flip=cos(t*.3)<0;y=hideY(.755)}}
 if(g.id==='badger'){x+=round(act?16-g.u/ACT*40:sin(t*.33)*26);flip=!act&&cos(t*.33)<0}
 if(g.id==='vole'&&!act){x+=round(sin(t*.5)*15);flip=cos(t*.5)<0;go=abs(cos(t*.5))>.25}
 if(g.id==='squirrel'&&!act){let q=t%9;go=q<2.2;x+=go?round(abs(1.1-q)*-18+20):0}
 if(g.id==='deer'&&!act)x+=round(sin(t*.12)*9);
 if(g.id==='owl'&&act){let q=g.u/ACT;x-=round(sin(q*Math.PI)*120);y=hideY(.43)+round(sin(q*Math.PI*3)*8);flip=q>.5}
 if(g.id==='osprey'){if(act&&g.u<1.3){let q=g.u/1.3;y=hideY(.2+q*q*.52)}else if(act){let q=min(1,(g.u-1.3)/3);y=hideY(.72-q*.46);x+=round((g.u-1.3)*7)}else{x+=round(sin(t*.45)*52);y+=round(cos(t*.9)*8);flip=cos(t*.45)>0}}
 if(g.id==='starlings'){x+=round(sin(t*.27)*(act?24:40));y+=round(cos(t*.5)*6)}
 if(g.id==='kingfisher'&&act&&g.u<1.5)lift=1;
 return {x,y,flip,go,e,lift,act}
}
function inSight(g=guestNow){if(!g||g.away)return false;return abs(guestAt(g).x-sightX-W/2)<=52}
// ---- The camera. The button makes no noise. A photo of something special is worth more than one, so both are kept.
function hidePhoto(){
 flashAt=T;fx('shutter');let g=guestNow;
 if(!g||g.away||g.stage==='come'&&g.u<1||g.stage==='go'&&g.u>1.6||!inSight(g)){tellHide(g&&!g.away?'Nobody in the picture. Turn until it is between the marks.':'A nice photo of the river.');return ''}
 let k=g.stage==='act'?'b':'a',q=hideBook().got[g.id]??={n:1,first:floor(now())},isNew=!q[k];g.seen=true;
 if(isNew){q[k]={at:floor(now()),s:g.s,p:g.p};hideFresh++;gain('wild');chime(880);chime(1100)}
 printNow={id:g.id,k,at:T,isNew};tellHide(isNew?'New photo! '+wildGuests[g.id][k][0]+'.':wildGuests[g.id][k][0]+'. You have this one already.');save();return k
}
// ---- Looking round. A slow drag is quiet. A fast one is not.
function panHide(d,x){
 let n=T;if(d.cam==null){d.cam=sightX;d.lx=x;d.lt=n;d.v=0}
 if(!d.moved||abs(x-d.sx)<5)return;sightTo=null;
 if(n>d.lt){let v=abs(x-d.lx)/(n-d.lt);d.v+=(v-d.v)*.35;d.lx=x;d.lt=n;noise=clamp(max(noise,d.v/HIDEFAST*.8),0,1);if(d.v>HIDEFAST&&startle())d.v=0}
 sightX=clamp(d.cam-(x-d.sx),0,sightEnd())
}
function turnHide(d){sightTo=clamp((sightTo??sightX)+d*70,0,sightEnd())}
function hideKey(k){if(k==='ArrowLeft'||k==='ArrowRight'){turnHide(k==='ArrowRight'?1:-1);return true}if(k===' '||k==='Enter'){hidePhoto();return true}return false}
function hideTime(){
 let dt=clamp(T-sightStamp,0,.25);sightStamp=T;if(panel||document.hidden)return;
 if(sightTo!=null){let d=sightTo-sightX,s=dt*90;if(abs(d)<=s||calmOn()){sightX=sightTo;sightTo=null}else sightX+=d>0?s:-s}
 sightX=clamp(sightX,0,sightEnd());guestStep(dt)
}
// ---- The view.
function paintWide(w,h){
 let s=seasonOf(),[g,lit,dim]=turfInks[s][2],r=rng(41),hz=hideY(.36),snow=s===3,bank=hideY(.68),low=hideY(.9);
 hills(0,hz-7,w,20,9,41,0,['#93c9a5','#86bd98','#c9ad84','#bccddb'][s],['#b3dfb9','#a4d3ab','#dcc49c','#e2ebf2'][s]);hills(0,hz-1,w,12,5,25,60,['#74ad82','#659f70','#b48d52','#a5b8c8'][s],['#8cc294','#7db588','#cba667','#d0dde7'][s]);
 for(let i=0;i<w/17;i++){let x=i*17+r(9);if(i%5!==4)snow?bareTree(x,hz+3,15+r(5),true):i%4===3?pineTree(x,hz+3,17+r(5)):roundTree(x,hz,6+r(4),s===2?[autumn,redleaf,leafy1][r(3)]:leafy1)}
 rect(0,hz+2,w,h-hz,g);for(let i=0;i<w*1.5;i++)rect(r(w),hz+4+r(bank-hz),2+r(4),1,r(2)?lit:dim);
 // A path that somebody has worn through the grass, and flowers where it is sunny.
 if(s<2)for(let i=0;i<w/7;i++)bloom(r(w),hz+12+r(bank-hz-18),['w','i','g','I'][r(4)]);
 // The badgers' bank, with two ways in.
 let bx=viewSpot(guestSpots.badger[0])-30,by=hideY(guestSpots.badger[1])-5;oval(bx-10,by-2,34,15,dim);oval(bx-11,by-5,31,12,g);oval(bx+2,by+2,9,7,'#8d6a42');oval(bx+2,by,7,6,'#2b1c24');oval(bx-20,by+1,7,5,'#8d6a42');oval(bx-20,by,5,4,'#2b1c24');for(let i=0;i<14;i++)rect(bx-8+r(26),by+6+r(5),3,1,'#a98150');
 landTree(bx-22,by-14,12,2);
 // The squirrel's tree and its stump.
 let qx=viewSpot(guestSpots.squirrel[0]),qy=hideY(guestSpots.squirrel[1]);landTree(qx+27,qy-6,17,1);if(s>1)for(let i=0;i<22;i++)rect(qx-8+r(52),qy-3+r(11),3,1,snow?'w':['#c9672f','#eb9a3e','#8a4a30'][r(3)]);
 // The post.
 let px=viewSpot(guestSpots.owl[0]),py=hideY(guestSpots.owl[1]);for(let d of [0,52]){rect(px-4+d,py+(d?4:0),9,30,'#3c2a30');rect(px-3+d,py+1+(d?4:0),7,28,'#8a6a4c');rect(px-3+d,py+1+(d?4:0),2,28,'#a98a66')}for(let v of [10,18])line(px+3,py+v,px+150,py+v+6,'#5d4a45');
 // The river, between its two banks.
 for(let x=0;x<w;x++){let a=bank+round(sin(x/23)*2+sin(x/9));rect(x,a-3,1,3,dim);rect(x,a,1,3,'#a58654');rect(x,a+3,1,low-a,'#2d7c9f');rect(x,a+3,1,2,'#235f80')}
 for(let i=0;i<w*.7;i++){let y=bank+7+r(low-bank-8);rect(r(w),y,4+r(9),1,r(3)?'#3c93b3':'#62bdd6')}
 if(snow)for(let i=0;i<w/26;i++){let x=r(w);oval(x,bank+5,10+r(8),2,'#cfe3ec');oval(x-1,bank+4,8+r(6),1,'w')}
 // A rock in the water, and a dead branch above it.
 let ox=viewSpot(guestSpots.otter[0])+4,oy=hideY(guestSpots.otter[1]);oval(ox,oy+3,24,6,'#235f80');oval(ox,oy+1,22,5,'#55516a');oval(ox-1,oy,20,4,'#8d879c');oval(ox-4,oy-1,13,2,'#b5b1c0');
 let kx=viewSpot(guestSpots.kingfisher[0]),ky=hideY(guestSpots.kingfisher[1]);line(kx-46,ky+26,kx-18,ky+4,'#3c2a30',4);line(kx-18,ky+3,kx+26,ky-1,'#3c2a30',4);line(kx-45,ky+26,kx-18,ky+4,'#81543c',2);line(kx-18,ky+4,kx+25,ky,'#81543c',2);line(kx+8,ky+2,kx+19,ky-9,'#3c2a30',2);if(s<3)for(let [a,b] of [[19,-10],[25,-3],[-20,0]])oval(kx+a,ky+b,2,1,s===2?'e':'l');
 // The near bank.
 rect(0,low,w,h-low,dim);for(let x=0;x<w;x++)rect(x,low-1+round(sin(x/17)*2),1,4,g);for(let i=0;i<w*.5;i++)rect(r(w),low+2+r(h-low),2+r(4),1,r(2)?lit:g)
}
function paintNear(w,h){
 let s=seasonOf(),r=rng(8),low=hideSill()-hideTop+2;
 for(let i=0;i<w/13;i++){let x=i*13+r(8),v=viewSpot(guestSpots.vole[0]);if(abs(x-v)<32)continue;let n=10+r(16);landTuft(x,low,n,s===3?'#b39c72':s===2?['#a98a3e','#8a7a35'][r(2)]:['#327446','#4f8f42','#2c6a48'][r(3)],r(5)-2);if(s>0&&!r(3)){rect(x+1,low-n-9,3,7,'#6b3f2c');rect(x+2,low-n-11,1,13,'#8a7a35')}}
}
function drawGuest(g){
 let a=guestAt(g),z=1,ink=a.e,id=g.id,act=a.act;if(ink<=0)return;
 // It comes out of cover, and goes back into it. Those with wings come from the edge of the view.
 let x=a.x,y=a.y;if(['owl','osprey','starlings','kingfisher'].includes(id))x+=round((1-ink)*(g.side?-130:130));
 let show=()=>{
  if(id==='kingfisher'&&a.lift){
   let q=g.u,wy=hideY(.77);if(q<.45)return spr('kingDive',x+14,round(y-10+(wy-y)*(q/.45)),1,false,hideInk.kingfisher);
   let c=q<.95?(q-.45)/.5:1;if(q<1.15){for(let i=0;i<7;i++){let b=(i-3)*4;rect(x+14+b*(1+c),wy-round(sin(min(1,c)*Math.PI)*(12-abs(b)*.6)),2,2,i%2?'w':'x')}oval(x+14,wy+1,round(6+c*9),2,'#bff0ef')}return}
  if(id==='osprey'&&act&&g.u>1.1&&g.u<1.9){let wy=hideY(.77),c=(g.u-1.1)/.8;for(let i=0;i<13;i++){let b=(i-6)*4;rect(x+b*(1+c),wy-round(sin(c*Math.PI)*(24-abs(b)*.7)),3,3,i%2?'w':'x')}oval(x,wy+1,round(12+c*16),3,'#bff0ef')}
  if(id==='osprey'&&act&&g.u<1.3)return beast('ospreyDown','osprey',x,y,z,a.flip);
  if(id==='otter'&&act&&g.u<.5)return oval(x,y-2,12,4,'w');
  let flying=ink<1&&id==='owl';if(flying)return beastPose('owl',true,x,y-8,z,g.t,{flip:!g.side});
  beastPose(id,act,x,y,z,g.t,{flip:a.flip,go:a.go||g.stage==='go',kid:id==='deer'&&g.s<2&&floor(now()/DAY)%2===0});voiceMark(x,y-beastSize[id][1]/2,s=>s.id===id)
 };
 if(['owl','osprey','starlings','kingfisher'].includes(id))show();else alpha(ink,show)
}
function lookoutScene(){
 hideTime();let w=sightW(),sill=hideSill(),h=sill-hideTop,s=seasonOf(),p=clockPhase(),night=p==='Night',t=calmOn()?0:T,lx=round(sightX),grey=['rain','cloud'].includes(weatherAt())&&!night,key=[W,H,s].join();
 rect(0,0,W,H,'#3a2732');
 clipTo(0,hideTop,W,h,()=>{
  skyBands(0,hideTop,W,round(h*.42),grey?weatherAt()==='rain'?'Rain':'Cloud':p);
  if(night&&!raining())for(let i=0;i<30;i++)if(sin(t*1.5+i*2)>-.7)dot((i*37+9-round(lx*.15)+W*4)%W,hideTop+4+i*23%round(h*.3),i%4?'#c9d4ff':'w');
  let ux=W-34-round(lx*.12);if(!grey&&!raining()){oval(ux,hideTop+24,9,9,night?'#dfe6ff':'g');oval(ux-1,hideTop+23,7,7,night?'w':'h')}
  for(let i=0;i<3;i++)cloud((i*97+t*(1.4+i*.5)-lx*.2+W*9)%(W+70)-35,hideTop+15+i*12,1,night?'#46548a':grey?'#e6eeec':'w',night?'#333f6e':'#d9ecf0');
  if(guestNow&&!guestNow.away&&['osprey','starlings'].includes(guestNow.id))shiftBy(-lx,()=>{if(!(guestNow.id==='osprey'&&guestNow.stage==='act'))drawGuest(guestNow)})
  wideArt=paperFor(wideArt,key,w,H,()=>paintWide(w,sill));ctx.drawImage(wideArt.image,-lx,0);
  for(let i=0;i<9;i++)ripple(round((i*71+t*5)%(w+40))-20-lx,hideY(.72)+i*17%max(1,hideY(.88)-hideY(.72)),8+i%3*4,i);
  if(night)alpha(.36,()=>rect(0,hideTop,W,h,'#101336'));
  let g=guestNow;if(g&&!g.away&&g.id!=='starlings'&&!(g.id==='osprey'&&g.stage!=='act'))shiftBy(-lx,()=>drawGuest(g));
  nearArt=paperFor(nearArt,key,w,H,()=>paintNear(w,H));ctx.drawImage(nearArt.image,-round(lx*1.06),hideTop);
  weatherOver(0,hideTop,W,h,weatherAt(),h);if(p!=='Day')alpha(night?.14:.12,()=>rect(0,hideTop,W,h,night?'#101336':p==='Dawn'?'#f3a095':'#f3773b'));
  if(T-flashAt<.22)alpha(.75*(1-(T-flashAt)/.22),()=>rect(0,hideTop,W,h,'w'))
 });
 hit('The view',0,hideTop,W,h,(x)=>{if(x==null)return;if(!startle())tellHide(guestNow?.away?'Shh. Keep still.':'A tap is loud in here. Drag slowly to look round.')},'sight');
 hideMarks();hideWalls(sill)
}
// Draws with everything moved across, for art that is measured over the whole view.
function shiftBy(x,fn){ctx.save();try{ctx.translate?.(x,0);fn()}finally{ctx.restore()}}
function hideMarks(){
 let g=guestNow,on=!!g&&inSight(g)&&!(g.stage==='go'&&g.u>1.6),a=on?guestAt(g):null,y=clamp(a?a.y-round(beastSize[g.id][1]/2):hideY(.5),hideTop+36,hideSill()-40),c=on?'g':'w';
 markY+=(y-markY)*(calmOn()?1:.12);let v=round(clamp(markY,hideTop+34,hideSill()-38)),u=round(W/2);
 alpha(on?1:.55,()=>{for(let i of [-1,1])for(let j of [-1,1]){let x=u+i*47,z=v+j*33;rect(i<0?x:x-9,z,10,2,c);rect(x,j<0?z:z-8,2,10,c)}})
}
let markY=120;
function hideWalls(sill){
 // Planks above and below, like the inside of a small wooden hut.
 rect(0,0,W,hideTop,'#6b4733');for(let i=0;i<3;i++){rect(0,i*10+9,W,1,'#4a3029');rect(0,i*10,W,1,'#845a3e')}rect(0,hideTop-3,W,3,'#2c1c26');rect(0,hideTop,W,1,'#12101c');
 rect(0,sill,W,H-sill,'#6b4733');rect(0,sill,W,3,'#2c1c26');rect(0,sill+3,W,11,'#a8764c');rect(0,sill+3,W,2,'#c99a68');rect(0,sill+13,W,2,'#4a3029');for(let y=sill+26;y<H;y+=13){rect(0,y,W,1,'#4a3029');rect(0,y+1,W,1,'#7c5439')}
 for(let x of [0,W-6]){rect(x,hideTop,6,sill-hideTop,'#6b4733');rect(x?x:5,hideTop,1,sill-hideTop,'#2c1c26');rect(x+2,hideTop,1,sill-hideTop,'#845a3e')}
 frame(X-38,5,76,19,'#c99a68','#4a3029','#e3bd8b',2);txt('The hide',X,11,'b');
 let n=wildPhotos();txt(n+'/'+guestIds.length*2,W-10,11,'h','right');spr('camera',W-20-tw(n+'/'+guestIds.length*2),14);
 // How much noise somebody is making: three waves beside an ear.
 let loud=noise>.75?3:noise>.45?2:noise>.2?1:0;for(let i=0;i<3;i++){let on=i<loud;rect(12+i*5,16-i*2-2,3,5+i*3,on?['g','f','o'][i]:'#4a3029')}
 let y=sill+19,g=guestNow,gone=g&&!g.away&&!inSight(g)?sideOf(guestAt(g).x-sightX-W/2):0,say=gone&&g.stage!=='go'&&T-hideWordsAt>1.2?g.seen?wildGuests[g.id].say.replace(/^t/,'T')+' is to the '+(gone<0?'left.':'right.'):'Something moved on the '+(gone<0?'left!':'right!'):T-hideWordsAt<7?hideWords:g?.away?'Shh. Keep still.':g?'It is in the picture!':'Sit still. Somebody will come.';
 frame(X-93,y,186,28,'w','d','h',2);let lines=wrap(say,172);lines.slice(0,2).forEach((q,i)=>txt(q,X,y+(lines.length>1?5:10)+i*11,'b'));
 let on=!!g&&inSight(g),v=y+32,arrow=(x,d)=>{let call=gone===d&&g.stage!=='go';btn('',x,v,34,28,()=>turnHide(d),call&&(calmOn()||T%1<.6)?'green':'gold');hits.at(-1).label=d<0?'Look left':'Look right';spr('goto',x+17,v+14,1,d<0)};
 arrow(X-93,-1);btn('Photo',X-56,v,112,28,hidePhoto,on?'green':'gold','camera');hits.at(-1).label='Take a photo';arrow(X+59,1);
 btn('Leave',X-93,v+31,60,22,leaveHide,'gold');btn('Album',X-31,v+31,62,22,()=>{wildPage=0;show('wildbook')},'gold');btn('?',X+33,v+31,60,22,()=>show('hidenews'),'gold');hits.at(-1).label='About the hide';
 if(printNow&&T-printNow.at<4.2){let q=hideGot()[printNow.id]?.[printNow.k];if(q){let f=calmOn()?1:min(1,(T-printNow.at)/.3,(4.2-T+printNow.at)/.3),pw=70,ph=50,px=W-pw-12,py=hideTop+8-round((1-f)*(ph+14));clipTo(0,hideTop,W,sill-hideTop,()=>{rect(px+2,py+2,pw,ph,'#24152f60');rect(px,py,pw,ph,'b');rect(px+1,py+1,pw-2,ph-2,'w');wildPrint(printNow.id,printNow.k==='b',q,px+4,py+4,pw-8,ph-(printNow.isNew?17:8));if(printNow.isNew)txt('New!',px+pw/2,py+ph-10,'r')})}}
}
const sideOf=n=>n<0?-1:n>0?1:0;
// ---- The hut, as it is seen from the path. Boards cover the window until it opens.
function drawHide(x,y){
 let open=lookoutOpen(),snow=seasonOf()===3;oval(x,y+1,22,4,'#24152f44');for(let d of [-17,14]){rect(x+d,y-6,4,7,'k');rect(x+d+1,y-6,2,6,'d')}
 box(x-20,y-30,41,26,'k');rect(x-19,y-29,39,24,'#8a5f41');for(let i=0;i<4;i++){rect(x-19,y-24+i*6,39,1,'#5f3f31');rect(x-19,y-23+i*6,39,1,'#a77650')}
 rect(x-15,y-23,31,9,'k');rect(x-14,y-22,29,7,open?clockPhase()==='Night'?'#ffd674':'#2b2338':'#5f3f31');if(!open)for(let i=0;i<2;i++){line(x-14,y-22+i*4,x+14,y-19+i*3,'#c99a68',2)}
 for(let j=0;j<6;j++)rect(x-24+j,y-31-j,49-j*2,1,snow&&j>1?'w':j%3===2?'#3f5a3c':'#5c7d4d');rect(x-24,y-30,49,1,'k')
}
// ---- The album.
let wildPage=0,wildNow='',wildWhich='a';
const WILDROWS=6;
function wildFrame(id,k,x,y,w,h){rect(x+2,y+2,w,h,'#24152f50');rect(x,y,w,h,'b');rect(x+1,y+1,w-2,h-2,'w');wildPrint(id,k==='b',hideGot()[id][k],x+4,y+4,w-8,h-8)}
function openWild(id){let q=hideGot()[id];wildNow=id;wildWhich=q?.b&&!q.a?'b':'a';show('wildone')}
function wildBookView(){
 let pages=Math.ceil(guestIds.length/WILDROWS),y=modalBox(319,'Seen from the hide'),x=X-85;wildPage%=pages;
 guestIds.slice(wildPage*WILDROWS,wildPage*WILDROWS+WILDROWS).forEach((id,i)=>{
  let q=hideGot()[id],k=q?.b?'b':q?.a?'a':'',u=x+i%2*86,v=y+2+floor(i/2)*68;
  if(k){wildFrame(id,k,u,v,84,51);txt(wildGuests[id].name,u+36,v+56,'b');for(let j of [0,1]){rect(u+67+j*9,v+56,7,7,'b');rect(u+68+j*9,v+57,5,5,j<photosOf(id)?'m':'p')}hit('See '+wildGuests[id].name,u,v,84,65,()=>openWild(id))}
  else{frame(u,v,84,51,'p','d','h');txt('?',u+42,v+7,'c');textBlock(wildGuests[id].hint,u+42,v+20,76,'c','center',10)}
 });
 txt(wildSeen()+' of '+guestIds.length+' animals, '+wildPhotos()+' of '+guestIds.length*2+' photos',X,y+208,'c');
 btn('Page '+(wildPage+1)+'/'+pages,x,y+222,68,27,()=>wildPage=(wildPage+1)%pages,'gold');hits.at(-1).label='More animals';
 if(scene==='lookout')btn('Keep looking',x+70,y+222,100,27,dismiss,'green','camera');else btn('To the hide',x+70,y+222,100,27,openHide,'green','camera');
 btn('Done',x,y+253,170,24,()=>hasBack()?goBack():dismiss(),'gold')
}
function wildOneView(){
 let id=wildNow,q=hideGot()[id],g=wildGuests[id];if(!q||!q.a&&!q.b)return dismiss();
 let k=q[wildWhich]?wildWhich:q.a?'a':'b',y=modalBox(328,g.name),x=X-85,l=levelOf(id);wildWhich=k;
 wildFrame(id,k,x,y+1,170,112);txt(g[k][0],x+2,y+119,'j','left');txt(new Date(q[k].at).toLocaleDateString('en-GB'),X+83,y+119,'c','right');textBlock(g[k][1],X,y+133,164,'b');
 frame(x,y+158,170,25,'w','d','h');frame(x+4,y+162,78,17,l.ink,'b','w',1);txt(l.name,x+43,y+167,'k');txt(l.where,x+126,y+167,'b');
 txt(wildGuests[id].hint,X,y+190,'c');
 let other=k==='a'?'b':'a';if(q[other])btn(other==='b'?'See it '+(id==='starlings'?'swirl':'in action'):'See the first photo',x,y+203,170,26,()=>wildWhich=other,'green','camera');
 else{frame(x,y+203,170,26,'p','d','h');txt(other==='b'?'Still to take: '+g.how:'Still to take: a calm moment',X,y+212,'c')}
 btn('Keep a picture',x,y+233,170,25,()=>openPicture('wild',{id,k,q:q[k]}),'gold','camera');
 btn('All animals',x,y+261,84,25,()=>show('wildbook'),'gold','book');btn('Done',X+1,y+261,84,25,()=>hasBack()?goBack():dismiss(),'green')
}
// ---- The page that introduces it, and the ? button afterwards.
function hideNewsView(){
 let here=scene==='lookout',y=modalBox(here?314:332,here||state.lookout?.at?'The hide':'The hide is open'),x=X-85;
 frame(x,y,170,56,'#d6eed8','j','w',2);clipTo(x+3,y+3,164,50,()=>{rect(x+3,y+38,164,16,'#84c758');for(let i=0;i<14;i++)rect(x+5+i*37%158,y+41+i*5%11,3,1,'#64a645');drawHide(x+36,y+49);beastPose('deer',false,x+92,y+50,1,calmOn()?0:T);beastPose('kingfisher',false,x+141,y+45,1,calmOn()?0:T);rect(x+126,y+45,32,3,'#81543c')});
 helpRows(y+62,[['leaf','Wild visitors','They come and go. Nobody catches or keeps them.'],['sound','Be very quiet','A tap or a fast turn scares them. They do come back.'],['camera','Take their photo','Two of each: one calm, and one of something special.'],['clockIcon','Come at any hour','Season, weather and time of day all change who comes.']]);
 let v=y+240;if(here)return btn('Keep looking',x,v,170,30,()=>hasBack()?goBack():dismiss(),'green','camera');
 btn('To the hide',x,v,112,30,openHide,'green','camera');btn('Later',x+114,v,56,30,()=>hasBack()?goBack():dismiss(),'gold');textBlock('Find it by the warden\'s hut.',X,y+275,164,'c')
}
// Why the hide is still shut, in words that are true just now.
const hideShut=()=>lookoutOpen()?'':lookoutReady()?soonSay('Opens very soon'):state.known.length<HIDENEED?'Find '+HIDENEED+' species first':!state.reserve?'Release an adult first':'Walk round the reserve first';
const hideTip=()=>lookoutOpen()&&!state.lookout?.at?[['The hide at the nature reserve is open. Tap here to sit quietly and see who comes.',openHide]]:[];
function validLookout(s){
 let w=s.lookout,obj=x=>!!x&&typeof x==='object'&&!Array.isArray(x),nat=x=>Number.isSafeInteger(x)&&x>=0&&x<=1e14,pic=q=>q==null||obj(q)&&nat(q.at)&&[0,1,2,3].includes(q.s)&&['Dawn','Day','Dusk','Night'].includes(q.p);
 return w==null||obj(w)&&nat(w.at)&&obj(w.got)&&Object.entries(w.got).every(([k,q])=>Object.hasOwn(wildGuests,k)&&obj(q)&&nat(q.n)&&nat(q.first)&&pic(q.a)&&pic(q.b))
}
