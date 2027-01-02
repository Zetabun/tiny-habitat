// Drawing a tank and the critters moving in it.
function youngAt(t,close=true){
 let b=t.young,A=area(t),all=footsteps.get(b);if(!all)footsteps.set(b,all={});
 let folk=t.mate?[t.pet,t.mate].sort((p,q)=>p.seed-q.seed||(p.gender>q.gender?1:-1)):[t.pet],i=folk[1]?floor((T+b.seed%40)/40)%2:0;
 let see=p=>motion(p===t.pet?t:partnerView(t),close),lead=folk[i],m=see(lead),o=folk[1]&&see(folk[1-i]);
 if(m.under&&(!o||o.under))return {x:m.x,y:m.y,lift:0,flip:false,go:false,sleep:true,under:true,top:m.y,lead:m,fed:null};
 let half=sprites[b.kind][0].length/2,g=round(half+sprites[b.kind][0].length*petScale(lead)/2)-1,edge=Math.ceil(half)+3,slow=['slide'].includes(profileOf(b.kind).mode);
 let was=all[close],dt=was?T-was.T:9,cut=!was||dt<0||dt>1.5||was.t!==t;if(cut)was={x:0,y:0,log:[],flip:false};
 let log=was.log;if(cut||dt>0)log.push([T,m.x,m.y,m.lift||0,i]);while(log.length>1&&(log[0][0]<T-.8||log[0][4]!==i))log.shift();
 let [,px,py,pl]=log[0],nap=m.sleep&&(!o||o.sleep),duo=!nap&&o&&m.duo?.f>.4,x,y,lift=pl*.8,beat=(T+b.seed%30)%30;
 let near=o&&Math.hypot(m.x-o.x,m.y-o.y)<g*2.6;
 if(nap){lift=0;if(near){x=(m.x+o.x)/2;y=max(m.y,o.y)+7}else{x=m.x+(m.x>X?-1:1)*g*.8;y=m.y+5}}
 else if(duo){x=(m.x+o.x)/2;y=max(m.y,o.y)+(m.duo.id===1?10:13);if(y>A.top+A.h-9)y=min(m.y,o.y)-11;lift=m.duo.id===1||slow?0:abs(sin(T*5+1))*3}
 else{let d=m.flip?1:-1;x=px+d*g;if(x<A.l+edge||x>A.l+A.w-edge)x=px-d*g;y=py+4;if(o&&abs(x-o.x)<g*.95&&abs(y-o.y)<9)y=o.y+(o.y>A.top+A.h-30?-11:11)}
 x=clamp(x,A.l+edge,A.l+A.w-edge);y=clamp(y,floats(b)?poolRoof(t)+9:A.top+13,A.top+A.h-8);
 let pool=swimmer(b)&&poolOf(t);if(pool){x=clamp(x,pool.x-pool.u-6,pool.x+pool.u+6);y=clamp(y,pool.y-pool.v-3,pool.y+pool.v+5);lift=min(lift,2)}
 let flip=was.flip,go=false;
 if(!cut){
  let dx=x-was.x,dy=y-was.y,d=Math.hypot(dx,dy),step=min(d,dt*min(84,6+d*3.4));go=dt>0?step/dt>9:was.go;
  if(d>0){x=was.x+dx*step/d;y=was.y+dy*step/d}
  flip=go&&abs(dx)>2?dx<0:go?flip:m.x<x-2?true:m.x>x+2?false:flip
 }else flip=m.x<x;
 all[close]={t,T,x,y,log,flip,go};if(go&&!slow&&!pool)lift=max(lift,abs(sin(T*9))*2);
 return {x:round(x),y:round(y),lift:round(lift),flip,go,sleep:nap&&!go,top:min(m.y,o?.y??m.y),lead:{x:m.x,y:m.y-(m.lift||0)},fed:!nap&&!go&&(duo?m.duo.id===1:beat<5)?duo?(T%2.6)/2.6:beat/5:null}
}
function youngArt(t,k){
 if(k.under)return;let b=t.young,{x,y}=k,z=y-k.lift;
 if(!floats(b))oval(x,y+5,6,2,'#12232e64');if(isFish(b.kind))fishArt(b,x,z+round(sin(T*2+1)*1.2),1,k.flip,k.sleep,k.go);else petSprite(b,x,z+(k.sleep?round(sin(T*2+1)*.6):0),1,k.flip,{},k.sleep);
 if(k.sleep)txt('z',x+4,z-13+sin(T+1),'w');
 else if(b.fresh&&!watching){frame(x-7,z-26,15,15,'r','k','o');txt('!',x+1,z-22,'w')}
 else if(k.fed!=null){
  // A parent passes it a morsel, and it is delighted.
  let u=clamp(k.fed/.5,0,1),v=(k.fed-.5)*2;
  if(v<0)spr('food',k.lead.x+(x-k.lead.x)*u,k.lead.y-4+(z-k.lead.y+2)*u-sin(u*Math.PI)*8);else alpha(1-v,()=>spr('heart',x,z-11-v*9))
 }
}
function motion(t,close=true){
 let m=roam(t,close),q=swimmer(t.pet)&&poolOf(t);
 m=wishMotion(t,m);return makeRoom(t,tuckIn(t,joined(t,q&&m.toy==null?{...m,x:round(clamp(m.x,q.x-q.u,q.x+q.u)),y:round(clamp(m.y,q.y-q.v,q.y+q.v)),lift:min(m.lift,2),wet:true}:m)),close)
}
function depth(){
 let z=clamp(12+floor((H-354)*.28),12,34);
 return watching?z:min(z,Y-(Y>=188?176:161))
}
function paintHabitat(t,c,build,mini){
 if(t.water)return paintWater(t,c,build,mini);
 let {l,top,w,z}=area(t),ridge=top-z;
 ctx.save();ctx.beginPath();ctx.rect(l,ridge-1,w,z+3);ctx.clip();
 still(t,'hills','',l,ridge,w,z,()=>{
 rect(l,ridge,w,z,'u');
 for(let a=0;a<w;a+=7){let v=top-4+sin(a/16)*3;
 oval(l+a,v,10,round(z*.53+sin(a/6)*3),'t');oval(l+a,top,10,round(z*.28+sin(a/8)*3),'a')}
 for(let i=0;i<w/22;i++)fern(l+4+i*22,top+6,3,88+i);
 for(let i=0;i<w/45;i++)bloom(l+13+i*45,top-5,i%2?'g':'w');
 for(let u of [l+4,l+w-12])alpha(.57,()=>{line(u,ridge+8,u+5,ridge,'w',2);line(u+6,ridge+6,u+9,ridge,'w')});
 });
 ctx.restore();vitrine(t,c);rect(l,top-1,w,2,'n');

 floorArt(t,l,top,build,c,mini);
}
function pairMeter(t,s,x,y,n){
 let w=26+n+tw(s.word);
 frame(x,y,w,14,s.on?'w':'p',s.on?'d':'c','h');
 if(s.egg)spr('shellEgg',x+9,y+7);else spr('heart',x+9,y+7-(s.on&&sin(T*4)>.4?1:0),1,false,s.on?{}:paleHeart);
 rect(x+17,y+4,n+2,6,'b');rect(x+18,y+5,n,4,'p');rect(x+18,y+5,round(n*s.f),4,s.egg?'g':s.baby?'m':s.on?'r':'C');
 txt(s.word,x+n+23,y+3,s.on||s.baby?'j':'b','left');
 hit('Pair progress',x,y-1,w,16,()=>openPair(t))
}
function board(t){
 let c=stats(t),{l,top,w:wide,h:tall,z:sky}=area(t);
 let z=depth(),ridge=Y-68-z;
 glass(X-85,ridge-10,170,147+z);
 if(belowNow(t)){lens=null;belowView(t);rim(X-85,ridge-10,170,147+z);for(let d of [-1,1]){let u=X+d*90;fern(u,Y+72,5,d+637);bloom(u,Y+62,d>0?'i':'g')}belowButton(t);return}
 if(belowTank)belowTank=null;
 let build=tool&&(!['drink','brush','food'].includes(tool));
 moveLens(t,build);inside(()=>paintHabitat(t,c,build,false));
 rim(X-85,ridge-10,170,147+z);
 for(let d of [-1,1]){let u=X+d*90;fern(u,Y+72,5,d+637);bloom(u,Y+62,d>0?'i':'g');bloom(u+d*4,Y+66,'w')}
 inside(()=>{
 frontage(t,c,build);
 if(!watching&&t.plan){let i=floor(T*2)%5;for(let a=0;a<=i;a++){let x=X-41+a*19,y=Y+(a%2)*6;oval(x,y,2,1,'b');dot(x-2,y-3,'b');dot(x,y-3,'b');dot(x+2,y-3,'b')}}
 if(!tool&&!watching&&!game&&!t.pet)hit('Inspect tile',l,top,wide,tall,(x=X,y=Y)=>tileTap(t,x,y),'glass');
 if(!tool&&!watching&&!game&&mayFlood(t))hit('Make it a water tank',X-52,Y+15,104,25,openWaterTank);
 if(t.pet){
 if(!build)hit(tool==='food'?'Feed here':'Tap glass',l,top,wide,tall,(x=X,y=Y)=>tool==='food'?serveAt(t,tileAt(x,y)):tool?tapGlass(t,x,y):tileTap(t,x,y),tool?'':'glass');
 if(!tool&&!watching&&!game)hit('Upper glass',l,top-sky,wide,sky,(x=X,y=top)=>tapGlass(t,x,y),'glass');
 }
 if(!tool&&!watching&&!game)targetObjects(t);
 if(t.pet){
 lampRings(t);let p=t.pet,other=t.mate&&(!game||game.mode==='photo')&&partnerView(t),m1=motion(t),m2=other&&motion(other),first=other&&(!!m1.hid?.length!==!!m2.hid?.length?!!m2.hid?.length:m2.y<m1.y),u=first&&animal(other);
 // The neighbours, each with a view of its own.
 let v0=t.side&&(!game||game.mode==='photo')&&sideView(t),next=v0?[v0,...(v0.mate?[partnerView(v0)]:[])].map(v=>[v,motion(v)]).sort((a,b)=>a[1].y-b[1].y):[],beside_=[],near=([v,m])=>beside_.push([v.pet,animal(v),m]);for(let q of next)if(q[1].y<m1.y)near(q);
 let kid=t.young&&(!game||game.mode==='photo')&&youngAt(t),low=kid&&kid.y<kid.top-3;if(low)youngArt(t,kid);
 let group=!game||game.mode==='photo'?[...shoalAt(t),...(v0?.shoal?shoalAt(v0):[])].sort((a,b)=>a.y-b.y):[],met=[];for(let q of group)if(q.y<m1.y)met.push([q,shoalArt(q)]);
 let [x,y]=animal(t);if(other&&!u)u=animal(other);if(kid&&!low)youngArt(t,kid);
 for(let q of group)if(q.y>=m1.y)met.push([q,shoalArt(q)]);for(let q of next)if(q[1].y>=m1.y)near(q);
 if(!build)for(let [q,[a,b]] of met)hit(petName(q.p)+' of the shoal',a-13,b-11,26,22,()=>{if(tool)return interact(t);if(!family(t).includes(q.p)){if(leadShoal(t,q.p))show('pet');return}openShoal();shoalPick=residents(t).indexOf(q.p)},tool?'':'pet');
 if(u&&!build)hit(t.mate.name||'Partner',u[0]-15,u[1]-15,30,29,()=>{if(tool)return interact(t);swapPair(t);show('pet')},tool?'':'pet');
 if(!build)for(let [q,[a,b]] of beside_)hit(petName(q)+' next door',a-14,b-14,28,27,()=>{if(tool)return interact(t);if(leadShoal(t,q))show('pet')},tool?'':'pet');
 if(!build)hit(p.name||'New critter',x-15,y-15,30,29,()=>m1.under&&!tool?goBelow(t):interact(t),tool?'':'pet');
 if(!build){if(u)wishMark(t,t.mate,u[0],u[1],m2);wishMark(t,p,x,y,m1);if(u)voiceMark(u[0],u[1],s=>s.p===t.mate);voiceMark(x,y,s=>s.p===p);for(let [q,[a,b],m] of beside_){wishMark(t,q,a,b,m);voiceMark(a,b,s=>s.p===q)}}
 if(kid&&!build&&!kid.under)hit(t.young.name||'Their baby',kid.x-11,kid.y-kid.lift-11,22,21,()=>tool?interact(t):openYoung(t),tool?'':'pet')
 }

 });
 climateArt(t,c);if(!build){helperArt(t);lampArt(t)}
 inside(()=>{
 if(t.brood&&!tool&&!watching&&!game)hit('Egg in the nest',X-66,Y+30,28,26,()=>show('newegg'));
 if(t.egg&&!tool&&!watching&&!game)hit('Incubating egg',X-13,Y-15,26,28,()=>show('basket'));
 underGlass(t,c,build);if(!watching&&!game){mess(t,build);if(!tool&&!panel)spotMarker(t)}if(!game&&!tool&&!panel)digArt(t);
 });
 tankSigns(t,c);lensButton(t);belowButton(t);
 if(build)inside(()=>{
 placementGrid(t);let i=hover;
 if(['move','display','inspect'].includes(tool)){
 if(i>=0&&tool!=='inspect'){
 let [x,y]=tilePoint(i),moving=tool==='move';
 let invalid=moving?moveError(t,relocating.i,i):t.cells[i].o||t.cells[i].ref!=null||t.displays?.some(d=>d.i===i);
 placementPreview(t,i,moving?relocating.k:'display',invalid);
 if(moving)spr(relocating.k,x,y)
 }
 hit('Choose tile',l,top,wide,tall,(x=X,y=Y)=>{let j=tileAt(x,y);if(tool==='inspect')examine(t,j);else if(tool==='move')moveItem(t,relocating.i,j);else placeFind(t,j)},'choose');return
 }
 if(i>=0){let [x,y]=tilePoint(i),bad=canPlace(t,tool,i);placementPreview(t,i,tool,bad);spr(tool==='pack'?'crate':tool,x,y-5)}
 hit('Place '+tool,l,top,wide,tall,()=>{},'tile')
 })
}
function home(){
 let t=tank();if(!t){welcome();compactClock();if(!state.tanks.length)hits=hits.filter(a=>a.label!=='Daily routine');return}
 if(!game){
 if(openedUp()&&!menuShut('Map')&&(!state.menus||settledIn()||!menuShut('More'))){
 btn('Watch',X-45,4,39,22,()=>watchMode(true),'dark');
 btn('Explore',X-4,4,46,22,()=>{tool='';show('explore')},'green');
 trapBadge(X+34,2)
 }
 }else{frame(X-34,8,68,22,'c','b','e');txt(bayName(),X,15,'w')}
 if(!game&&!tankPanel().slim)timeStrip(t);let c=stats(t);tankStatus(t,c);board(t);tankSlide();digSlide();if(game){activityLayer(t);return}controls(t,c);nav();if(!tool)drawLesson(t)
}

art('snip','kk......kk kDk....kDk .kDk..kDk. ..kDkkDk.. ...kCCk... ....kk.... .kkk..kkk. krorkkrork kr.rkk r.rk .kkk..kkk.'.replace('kk r','kkr'))
art('sponge','..w...u... .....x..w. .kkkkkkkk. kyggygggfk kgfgggfgek kvvvvvvvtk ktattattak .kkkkkkkk.')
art('rake','........kk .......kfk ......kek. .k...kek.. kDk.kek... .kCkek.... kkkCkk.... k.kkCkk... ..k.kkBk.. ....k.kk..')
art('weed','..g........ .gfg...l... ..l..m.ml.. .ml.ml.jml. ..jl.lljl.. ....jllj... .....dc.... ....cdcc... ...c.cd.c.. .....c.....')
art('scoop','........kk .......krk ......krk. ..kkkkrk.. .kDCCkk... kDwCCBk... kDCCCBk... kCCCBAk... .kBBAk.... ..kkk.....')
art('dropping','....kk..... ...kdck.... ...kccbk... ..kddccbk.. ..kbbbbbk.. .kdddcccbk. .kbbbbbbbk. kdddcccccbk kccccccccbk .kkkkkkkkk.')
art('squeegee','kkkkkkkkkkk kxxxxxxxxxk kqqqqqqqqqk .kAAAAAAAk. ..kkkCkkk.. ....kfk.... ....kek.... ....kek.... ....kek.... ....kdk.... .....k.....')
art('mouldPatch','...kkkk.... ..kDDDDkk.. .kDBDDDDDk. kDDDDBDDDk. kDBDDDDBDDk kDDDDBDDDDk .kDDDDDDBDk .kDBDDkDDk. ..kDDk.kk.. ...kk......')
art('trailShell','...kkkkk... ..kfffffk.. .kfcccffek. .kfcffcfek. .kfcfcffek. .kffccffek. .kefffffek. .kkeeeekkkk kuuuuuuuuxk .kkkkkkkkk.')
art('ribbon','..kkkkkk.. .kriookrk. krkkgfkkrk kikgwgfkok kokgggekrk krkkfekkrk .krokkork. ..kkkkkk.. .kiokkork. .kok..krk. .kk....kk.')
art('lily','....kk..... .kkkwukkk.. kuwkwxkwuk. .kxwwgwxk.. ..kwgfgwk.. .kxwwgwxk.. .kukkwkkuk. ..k..lk.k.. .jlj.l.ml.. ..jlllml... ....jjj....')
art('feedplant','....m..mm... ....lm.lj... ...kkljkkk.. ..kcbjbcbck. .kkkkkkkkkkk .kjlllllljjk ..kjllllljk. ..kjlhhljjk. ..kjllllljk. ...kjjjjjk.. ...kkkkkkk..')
function lightWorld(){
 let phase=clockPhase();weatherOver(0,0,W,H,weatherAt(),min(H,Y+58));if(phase==='Day')return;
 let night=phase==='Night',dawn=phase==='Dawn';
 alpha(night?.58:.24,()=>rect(0,0,W,H,night?'#101336':dawn?'#f3a095':'#f3773b'));
 if(night)alpha(.4,()=>rect(0,0,W,85,'#151e49'));
 let y=42;
 if(night&&['rain','cloud'].includes(weatherAt())){for(let i=0;i<4;i++)cloud((T*(2+i)+i*83)%(W+60)-30,34+i%2*19,1.5,'#39457a','#2b3563')}
 else if(night){
 for(let i=0;i<44;i++)alpha(.65+.3*sin(T*2+i),()=>dot(X+((i*37)%145)-72,13+i*23%69,'w'));
 oval(X+42,y,10,10,'h');oval(X+46,y-4,9,9,'#212955')
 }else{oval(X-41,43,11,11,'h');for(let j=0;j<3;j++)rect(X-68+j*8,63+j*5,32,2,'i')}
 for(let d of [-1,1])for(let u=128;u<W/2+35;u+=105)for(let j=0;j<3;j++)alpha(.11,()=>oval(X+d*u,64,16+j*7,16+j*8,'g'))
}
function plant(t,i,a,x,y){
 let k=a.o,nowAge=now()-a.at,breeze=sin(T*2+i*.4),fed=a.fed>now();
 if(k==='grass'){
 let long=hasJob(t,'Trim',i);
 for(let j=0;j<13;j++){
 let dx=round((j-6)*.74),len=long?snipped(t,i,x+dx,j)?9:23:8+min(11,floor((a.growth||0)*.6)),h=floor(len*(.65+.34*sin(j*47+i))),sw=breeze*2+dx*.8;
 for(let u=0;u<h;u++){
 let m=u/h,v=x+dx+round(sw*m*m);
 rect(v,y+5-u,1+(u<h*.55),1,u===h-1?'y':u<h*.35?'j':j%2?'l':'m')
 }
 if(len>14&&j%4===0)rect(x+dx+sw,y+4-h,2,3,'g')
 }
 }else if(k==='moss'){
 for(let j=0;j<4;j++){let u=x-6+4*j,v=y+sin(i+j)*2,r=nowAge>HR?5:4;
 oval(u,v+1,r,4,'j');oval(u,v-1,r-1,3,'l');rect(u-2,v-3,3,2,'m');dot(u-1,v-4,'y')}
 }else{
 let h=nowAge>DAY||fed?14:nowAge>HR?11:8;
 for(let j=0;j<(nowAge>DAY||fed?3:1);j++){
 let u=x+round(breeze)+(j?j===1?-5:5:0),v=y-h+(j?4:0);
 line(x,y+4,u,v,'j',2);leaf(x,y+3,-1,7,'l','m');leaf(x,y+2,1,6,'j','m');
 if(k==='lily'){alpha(.20+.08*sin(T*2),()=>oval(u,v,9,9,'x'));spr('lily',u,v+2)}
 else if(a.bud<2&&!fed){oval(u,v,2,3,'j');oval(u,v-1,2,2,'i')}else{let gold=k==='flower'&&fitted('goldbloom');bloom(u,v,gold?'#ffcf3a':['w','i','g','o'][(i+floor(i/8))%4],j?1:2);if(gold&&sin(T*2.4+i+j)>.75){rect(u+2,v-5,1,5,'w');rect(u,v-3,5,1,'w')}}
 }
 if(clockPhase()!=='Night'){
 let u=x+cos(T*1.6+i)*9,v=y-15+sin(T*3.2+i)*3;
 rect(u,v,4,2,'k');rect(u+1,v,1,2,'g');rect(u+1,v-1,2,1+round(abs(sin(T*18))),'w')
 }
 }
 if(fed)dot(x+6,y-10+sin(T*3)*4,'w')
}
function objectArt(t,i,a,mini=false){
 let [x,y]=tilePoint(i),k=a.o;
 if(landToys[k])return toyArt(k,x,y,i,false,rootOf(t));
 oval(x,y+5,9,3,'#22213760');
 if(furnishings[k]){if(k==='shroom'&&fitted('glowcap'))glowArt(x,y-4,1.1,(clockPhase()==='Day'?.35:.8)+.15*sin(T*1.7+i));if(newPieces[k])pieceArt(k,x,y,i,t);else propArt(k,x,y,i);return}
 if(['flower','lily','grass','moss'].includes(k)){plant(t,i,a,x,y);return}
 if(k==='pond'){
 let dirty=hasJob(t,'Algae',i);
 box(x-10,y-8,40,32,'n',4);box(x-9,y-7,38,29,'B',4);box(x-8,y-6,36,27,'C',4);
 box(x-6,y-5,32,25,a.w?dirty?'j':'z':'A',4);
 for(let u=0;u<9;u++){let dx=x-6+u*4;oval(dx,y+20+u%2,2,1,'B');rect(dx-1,y+19+u%2,2,1,'D')}
 if(a.w){
 let q=(6-a.w)*2;box(x-5,y-4+q,30,22-q,dirty?'l':'s',5);
 for(let j=0;j<7;j++)rect(x+(j*7)%18+sin(T+j)*2,y+q+j*2*(1-q/22),5,1,dirty?'m':j%3?'q':'x');
 for(let j=0;j<(dirty?9:2);j++){
 let v=y+q+2+sin(T*1.8+j)+(j*7%12)*(1-q/22),u=x+3+(j*13)%21;
 oval(u,v,4,2,'j');oval(u,v-1,3,1,'m')
 }
 if(!dirty)pondLife(x,y,a,i);
 if(!dirty&&a.w>2&&fitted('pads')){
 for(let [dx,dy,c] of [[20,4,'i'],[1,14,'w']]){oval(x+dx,y+dy+1,5,3,'n');oval(x+dx,y+dy,5,2,'l');rect(x+dx,y+dy-1,4,1,'m');bloom(x+dx-1,y+dy-2,c)}
 let u=x+10+cos(T*1.1+i)*12,v=y-5+sin(T*2.3+i)*4;rect(u-3,v,7,1,'z');rect(u+3,v-1,2,2,'s');if(sin(T*30)>0)rect(u-1,v-2,4,5,'w');else rect(u-1,v-1,4,3,'x')
 }
 if(!dirty&&fitted('moonpool'))moonPool(x+10,y+7,i);
 if(a.w===6&&!dirty)bloom(x+3,y,'i');else if(a.w!==6&&!watching&&!mini)txt(a.w+'/6',x+10,y+5,'w');
 if(a.w===6)joinPonds(t,i);
 }
 return
 }
 if(k==='lamp'){
 for(let j=0;j<3;j++)alpha(.14,()=>oval(x,y+1,11+j*5,9+j*3,'g'));
 for(let j=0;j<11;j++)alpha(.36,()=>rect(x-3-j*.6,y-6+j,6+j*1.2,1,'h'));
 spr('lamp',x,y-10);return
 }
 if(k==='log'){
 spr('log',x,y-3,2,i%2,i%3===1?{d:'e',c:'d'}:{});if(i%3===2)spr('sprig',x-6,y-9);
 if(neighbors(i,t).some(j=>cell(t,j).w)||a.w){spr('tuft',x+2,y-9);rect(x+2,y-14,2,7,'h');oval(x+3,y-14,4,2,'r');rect(x+1,y-16,2,1,'w')}
 return
 }
 if(k==='rock'){
 spr(k,x,y-4,i%3===2?1:2,i%2,i%3===1?{B:'A',C:'B',D:'C'}:{});if(i%3===2) spr('rock',x+5,y+1);
 if(t.cells.some(b=>b.o==='lamp')){alpha(.35,()=>oval(x,y-7,10,5,'f'));rect(x-6,y-10,5,1,'g')}
 return
 }
 if(k==='leaves'||k==='twigs')spr(k,x-3,y+2,1,true,{e:'d',f:'e'});
 spr(k==='dish'?dishLook(t,a):k,x+1,y-1,1,i%3===1,k==='dish'&&!a.w?dryDish:{});
 if(k==='dish'&&a.w&&fitted('moonpool')&&clockPhase()==='Night'){alpha(.3,()=>oval(x+1,y-2,6,4,'x'));rect(x,y-3,2,1,'w');dot(x,y-2,'w');if(sin(T*2+i)>.3)dot(x+4,y-4,'w')}
}
// Adults are drawn at one and a half times their sprite, or the nearest size with even pixels. Photo time is a close-up.
function petScale(p){
 let d=grain*(eye?.s||1),young=ageFactor(p,now())===0;
 return young||d<1.5?young?1:2:game?.mode==='photo'?2:round(1.5*d)/d
}
function animal(t){
 let A=area(t);
 let p=t.pet,m=motion(t);if(m.under)return underArt(t,m);let {x,y,lift,sleep,flip}=m,active=actionUntil>now(),k=p.kind;
 let stageID=ageFactor(p,now()),s=petScale(p),big=stageID===0?1:2,art=fn=>fine(s%1?grain*(eye?.s||1):1,fn),ill=p.health<40;
 // Keep the whole animal inside the glass.
 let half=sprites[idOf(p)][0].length*s/2;x=round(clamp(x,A.l+2+half,A.l+A.w-2-half));
 if((t.breakfast||p.later)&&sleep){let u=x+half+9>A.l+A.w-8?x-half-9:x+half+9;oval(u,y+9,8,2,'#12232e64');spr('food',u,y+4)}
 let z=round(y-lift+(active?sin(T*13)*2:sleep?sin(T*2):sin(T*3)*.6));
 if(k==='Snail'&&!sleep)for(let i=4;i<20;i++)alpha(.54-i*.018,()=>rect(x+i*(flip?1:-1),y+6+sin(i*.4)*2,2,1,'u'));
 if(m.sign==null&&!floats(p))oval(x,y+5*s,6*s,2*s,'#12232e64');
 if(['Ladybird','Firefly'].includes(k)&&m.action===1)for(let d of [-1,1])alpha(.66,()=>oval(x+d*7,z-4,4,round(abs(sin(T*12))*4)+1,'w'));
 if(stageID===3&&!isFish(k))alpha(.17,()=>oval(x,z,17,14,'y'));
 let den=m.inside!=null&&hideouts[t.cells[m.inside]?.o];if(den){let [u,v]=hideFoot(m.inside,t.cells[m.inside].o);ctx.save();ctx.beginPath();ctx.rect(u-den.w*10+den.edge,v-40,(den.w*10-den.edge)*2,39);ctx.clip()}
 art(()=>{if(!specialArt(t,m,x,z,s))petSprite(p,x,z,s,flip,ill?{m:'C',l:'B',r:'d'}:stageID===3&&!p.breed&&!['Field mouse','Toad','Spider','Gecko','Hermit crab','Scorpion','Axolotl','Earthworm','Moss sprite','Ember drake',...fishKinds].includes(k)?{m:'y',l:'m',e:'g',C:'D',r:'o'}:{},sleep)});
 if((stageID===3||stageID===2)&&!isFish(k))rect(x-2,z+3,4,1,stageID===3?'g':'h');
 if(!active&&!sleep&&(p.bond>=65||p.awards.includes('Best friend'))&&T%12<2.2){for(let j=0;j<2;j++)spr('heart',x+sin(T*3+j)*10,z-12-j*7-round(T%12*3))}
 if(!sleep&&k==='Cricket'&&T%8<1.4)for(let j=0;j<2;j++)line(x+10+j*3,z-3,x+13+j*3,z-6,'h');
 if(k==='Woodlouse'&&!sleep&&m.action<0)for(let j=-2;j<=2;j++)rect(x+j*3,z+4*s+sin(T*14+j)*.8,1,s,'k');
 if(k==='Sand lizard'&&!sleep&&T%6<.5)line(x+(flip?-1:1)*9*s,z-2,x+(flip?-1:1)*12*s,z-2+sin(T*18),'r');
 if(k==='Frog'&&lift>4){for(let d of [-1,1])rect(x+d*5*s,y+3-lift*.31,2,2,'x')}
 if(den)ctx.restore();
 if(m.toy!=null&&t.cells[m.toy]?.o){let [u,v]=tilePoint(m.toy);toyArt(t.cells[m.toy].o,u,v,m.toy,true,rootOf(t))}
 for(let i of m.hid||[])if(hideouts[t.cells[i]?.o]){hideArt(t.cells[i].o,i,true);agedArt(t,i,t.cells[i])}
 art(()=>duoArt(t,m,x,z,s));if(m.visit)visitArt(t,m,x,z,big);roleArt(t,m,x,z);happyDisplay(m,x,z,k);if(m.dining)spr(m.dining.drink?'drop':'food',x,z-16);
 if(!watching&&m.inspect){txt('?',x+8,z-21,'w')}
 if(watching)return [x,z];
 if(active)spr(petAction,x,z-18+sin(T*6));
 else if(sleep){txt('z',x+6,z-17+sin(T),'w');txt('z',x+13,z-24+sin(T),'w')}
 else{
 let icon=leaving(p)?'alert':p.food<25?'food':p.drink<25?'drop':sulking(p)?'sulk':p.fun<25?'heart':!p.name?'leaf':p.health<40?'care':p.awards.includes('Best friend')||T%16<1.6?'heart':'';if((m.duo||p.wish)&&icon==='heart')icon='';
 if(icon&&(['alert','sulk'].includes(icon)||!m.greeting&&!m.visit&&m.role==null)){frame(x-9,z-32,18,17,'w');spr(icon,x,z-24)}
 }
 return [x,z]
}
// After dark, moonlight falls into any tank with a Moonlit resident and stars drift through it.
const moonAtHome=t=>!!(residents(t).some(p=>p.moonlit)||t?.young?.moonlit);
// Climbing moonflowers: pale buds by day, open and glowing after dark.
// ---- The Seasons page, the finds on the map and what a full set earns.
// state.season holds got (finds picked up), at (when the last one was), seen (the season whose page was opened) and told (the season that was announced).
let seasonTab=0,findPick=-1,justFound=-1;
