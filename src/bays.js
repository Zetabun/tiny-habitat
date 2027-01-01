// The Bays screen, the shelf, the rack and small tanks.
function swapShelf(t){let m=afterMove(t);shiftWarm(t,()=>{if(m.sun)t.sun=true;else delete t.sun;for(let k of ['heat','cool'])if(t[k])t[k].lv=m[k].lv})}
// The tank in a shelf bay, or a position after the last tank for an empty one.
function shelfTank(slot){let a=smallTanks();return a[slot]??state.tanks.length+slot-a.length}
// Rows are laid out from the top: two bays, live bait, then bays three to six.
// An unlocked bay three needs a full-size window, so the last row gives up its space.
function cabinetLayout(){
 let usable=H-161,pitch,baitH,second,last;
 if(state.slots>4){
 // Six bays leave room for a slim row of drawers between the shelves on small screens.
 baitH=usable<230?28:clamp(floor(usable*.19),44,94);pitch=second=last=min(110,floor((usable-baitH)/3));baitH=min(94,usable-3*pitch)
 }else if(state.slots>2){
 last=clamp(floor(usable*.14),25,110);pitch=clamp(floor((usable-last)*.36),59,110);
 second=pitch;baitH=min(94,usable-last-2*pitch)
 }else{
 pitch=clamp(floor(usable/4)+9,63,110);baitH=min(94,floor(usable/4)+6);
 second=last=min(110,floor((usable-pitch-baitH)/2))
 }
 let height=pitch+baitH+second+last,top=65+floor((usable-height)/2);
 let rows=[{y:top,h:pitch},{y:top+pitch+baitH,h:second},{y:top+pitch+baitH+second,h:last}];
 return {pitch,top,baitH,height,rows}
}
// Later bays open in order. Each has its own milestone as well as a price.
function bayGoal(i){
 if(i===1)return homeDone()||state.awards.includes('Settled in');
 if(i===2)return state.known.length>=5;
 if(i>3)return state.known.length>=[10,15][i-4];
 // Fish need somewhere to live soon after the River opens, so two kinds of fish open bay 4 as well.
 return i===3&&(state.awards.includes('Best friend')||fishMet()>1)
}
// The resident closest to Best friend, and how many of its ten days are done.
function closestFriend(){
 return state.tanks.flatMap(residents).filter(p=>p.name).map(p=>{let days=max(0,(now()-p.born)/DAY);return {p,n:floor(min(10,days,(p.bond||0)>=65?10:p.daysPlayed||0))}}).sort((a,b)=>b.n-a.n)[0]
}
function bayReady(i){return i===state.slots&&bayGoal(i)}
function jar(x,y,col,h=19){
 box(x-7,y-h,15,h,'k',3);box(x-6,y-h+1,13,h-2,'t',3);
 box(x-5,y-floor(h*.65),11,floor(h*.65)-2,col,2);rect(x-5,y-h+4,1,h-9,'u');dot(x+4,y-4,'u');
 frame(x-5,y-h-3,11,6,'d','b','f',1);rect(x-3,y-10,7,6,'h');rect(x-2,y-8,5,1,'d')
}
function sack(x,y,k){
 oval(x,y,11,2,'k');spr(k,x,y-11,2)
}
function shopGoods(x,y,i){
 let d=i%2?1:-1,u=x+24*d,b=x-22*d;
 if(i===1||i===4){
 pot(u,y,9);bloom(u-4,y-33,'w');bloom(u+4,y-29,'g');sack(b,y,'soil');jar(b+13*d,y,'l',16)
 }else if(i===2||i===5){
 for(let j=0;j<3;j++){let a=b+j*d*8,h=22+(i*7+j*5)%9;frame(a-4,y-h,9,h,['r','a','z'][j],'b','e',1);rect(a-3,y-h+5,7,1,'g');rect(a-3,y-6,7,1,'g')}
 jar(u-6*d,y,'q',24);jar(u+7*d,y,'g',15);
 }else{
 sack(b-5*d,y,'sand');sack(b+4*d,y,'soil');
 for(let j=-1;j<=1;j++)line(u,y-7,u+j*8,y-29-abs(j)*5,'d',2);
 spr('brush',u+5,y-28,1,true);
 frame(u-11,y-14,22,14,'t','n','u');rect(u-7,y-11,3,8,'v')
 }
}
function bayLight(x,top,bottom,on){
 let v=top+8;
 rect(x-8,top,2,6,'k');rect(x+6,top,2,6,'k');
 box(x-20,v-4,40,7,'k');rect(x-17,v-3,34,2,'a');rect(x-12,v-3,24,1,'t');
 rect(x-16,v+1,32,3,on?swatches[pick(3)][6]:'e');rect(x-14,v+1,28,2,'w');
 alpha(on?.18:.10,()=>{for(let j=0;j<bottom-v-3;j++){let w=min(42,14+floor(j*.54));rect(x-w,v+3+j,2*w,1,swatches[pick(3)][5])}})
}
function tag(x,y,price,owned=false,rope=23){
 let w=tw(price)+(owned?43:34);
 line(x-10,y-8,x,y-rope,'e');line(x+10,y-8,x,y-rope,'e');rect(x-1,y-rope,3,3,'g');
 frame(x-floor(w/2),y-8,w,18,owned?'y':'h','d','w',2);
 if(owned){txt('Buy',x-floor(w/2)+5,y-3,'j','left')}else spr('lock',x-floor(w/2)+8,y+1);
 spr('coin',x-floor(w/2)+(owned?28:20),y+1);txt(price,x+floor(w/2)-3,y-3,'b','right')
}
// Only habitat scenery is cached. Miniatures render the same layers and coordinates
// as the open bay. Drawing them must never register controls or trigger observations.
// Each picture is painted 8 times a second. They take turns, so a full shelf never paints them all in one frame.
const shelfSurfaces=new WeakMap();
let shelfTurn=0;
function shelfSurface(t){
 let {l,top,w,h,z}=area(t),height=z+h+10,phase=clockPhase(),scape=pick(4);
 let a=shelfSurfaces.get(t);
 if(!a){
 a={image:document.createElement('canvas'),turn:shelfTurn++%3/3};a.image.width=w;shelfSurfaces.set(t,a)
 }
 let frameID=floor(T*8+a.turn);if(a.frameID===frameID&&a.image.height===height&&a.w===w&&a.phase===phase&&a.scape===scape&&a.last===t.last)return a.image;
 if(a.image.height!==height)a.image.height=height;if(a.image.width!==w)a.image.width=w;
 let main=ctx;
 try{
 ctx=a.image.getContext('2d');
 ctx.save();ctx.translate?.(-l,z-top);
 rect(l,top-z,w,height,'n');
 let c=stats(t);paintHabitat(t,c,false,true);
 frontage(t,c,false);underGlass(t,c,false);mess(t,true);
 Object.assign(a,{w,phase,scape,frameID,last:t.last})
 }finally{ctx.restore();ctx=main}
 return a.image
}
function miniHeight(pitch){return pitch<59?pitch-23:clamp(pitch-(pitch<63?18:30),41,71)}
function miniTank(t,x,y,pitch){
 let h=miniHeight(pitch),l=x-36,v=y-h,image=shelfSurface(t);
 glass(l,v,72,h,true);
 tankWindow(t,image,l+3,v+4,66,h-8,[0,0,area(t).w,image.height]);
 rim(l,v,72,h,true);for(let a of [l+3,l+64])rect(a,y,6,2,'k');
 // The ground seen through the front pane, and a lit hood on top.
 let c=stats(t),sandy=c.sand>c.soil,g=v+h-9;rect(l+3,g,66,5,t.water?'#8a7d6c':sandy?'#c98c4c':'#5b3a32');rect(l+3,g,66,1,t.water?'#c4b596':sandy?'#f3d591':'#6fb356');for(let i=0;i<22;i++)dot(l+4+(i*13)%64,g+2+i%3,i%3?'k':'d');
 rect(l-3,v-6,78,10,'k');rect(l-2,v-5,76,5,'a');rect(l-2,v-5,76,1,'t');rect(l+6,v-3,14,1,'n');rect(l+52,v-3,14,1,'n');rect(l+4,v+1,64,2,swatches[pick(3)][6]);rect(l+8,v+1,56,1,'w');
 alpha(.2,()=>rect(l+3,v+4,66,3,'w'));tempTag(t,l+4,v+h-17);
 let warning=bayAlert(t);
 if(warning){
 let [id,label]=warning,bad=urgent(label),width=tw(label)+20;
 frame(x+36-width,v-2,width,16,bad?'r':'h',bad?'b':'d',bad?'o':'w');
 spr(id,x+44-width,v+6);txt(label,x+32,v+2,bad?'w':'b','right')
 }
}
function urgent(label){return ['Hungry','Thirsty','Health','Leaving'].includes(label)}
// A small live view of a habitat. `from` is the part of the shelf picture to show.
function tankWindow(t,image,left,top,w,inside,from,size=grain===3?2/3:1){
 let [sx,sy,sw,sh]=from,x=left+w/2,y=top+inside+4;
 ctx.save();ctx.beginPath();ctx.rect(left,top,w,inside);ctx.clip();
 ctx.imageSmoothingEnabled=true;
 ctx.drawImage(image,sx,sy,sw,sh,left,top,w,inside);
 ctx.imageSmoothingEnabled=false;
 if(t.plan){for(let j=0;j<3;j++)oval(x-10+j*8,y-15+sin(j+T)*3,1,1,'h')}
 for(let v of t.pet?t.mate?[t,partnerView(t)]:[t]:[]){
 let m=motion(v,false),p=v.pet;
 let q=area(t),dx=clamp(round(left+(m.x-q.l-sx)*w/sw),left+6,left+w-6);
 let dy=clamp(round(top+(m.y-q.top+q.z-m.lift-sy)*inside/sh),top+6,top+inside-5);
 if(m.under){if(!v.host)moundArt(dx,min(dy,top+inside-7),sandyAt(t,moundTile(t)),.8),txt('z',dx+5,max(top,dy-14),'w');continue}
 if(!floats(p))oval(dx,dy+4,4,1,'#12232e80');fine(grain,()=>petSprite(p,dx,dy,size,m.flip,{},m.sleep));
 if(m.sleep)txt('z',dx+5,max(top,dy-13),'w');
 else if(p.fun>65&&p.food>55&&sin(T)>.35)spr('heart',dx+(dx>x?-9:9),max(top+4,dy-8))
 }
 for(let m of shoalAt(t,false)){let q=area(t),dx=clamp(round(left+(m.x-q.l-sx)*w/sw),left+6,left+w-6),dy=clamp(round(top+(m.y-q.top+q.z-sy)*inside/sh),top+6,top+inside-5);fine(grain,()=>petSprite(m.p,dx,dy,size,m.flip,{},m.sleep))}
 if(t.young){
 let m=youngAt(t,false);if(m.under)return ctx.restore();let q=area(t),dx=clamp(round(left+(m.x-q.l-sx)*w/sw),left+4,left+w-4),dy=clamp(round(top+(m.y-q.top+q.z-m.lift-sy)*inside/sh)+1,top+5,top+inside-4);
 if(!floats(t.young))oval(dx,dy+2,2,1,'#12232e80');fine(grain,()=>petSprite(t.young,dx,dy,max(1/grain,round(size*.6*grain)/grain),m.flip,{},m.sleep))
 }
 ctx.restore()
}
function cabinetRow(v,h,row){
 let y=v+h-16;
 rect(X-94,v,188,h,'k');
 paper(X-90,v,180,h-10);
 rect(X-90,v,180,5,'k');rect(X-90,v+5,180,3,'#42252c');rect(X-90,y-4,180,5,'d');
 for(let dir of [-1,1]){
 let x=X+dir*45,i=2*row+(dir+1)/2,t=state.tanks[shelfTank(i)];
 if(!t)bayLight(x,v,y,false);
 if(t)miniTank(t,x,y-2,h);
 else{
 shopGoods(x,y-1,i);tag(x,y-32+round(sin(T*.9+i)*.6),i>=state.slots?bayCosts[i]:20,i<state.slots||bayReady(i),clamp(h-47,11,23))
 }
 hit('Bay '+(i+1),x-43,v,86,h,()=>openBay(i))
 }
 for(let x of [X-95,X-3,X+88]){rect(x,v,7,h,'k');rect(x+1,v,5,h,swatches[pick(0)][0]);rect(x+2,v,2,h,swatches[pick(0)][2]);rect(x+5,v,1,h,swatches[pick(0)][1])}
 timber(X-96,y,192,16,63+row);rect(X-95,y,190,2,swatches[pick(0)][2]);rect(X-95,y+2,190,2,swatches[pick(0)][1]);rect(X-95,y+14,190,2,'b');
 for(let x of [X-91,X,X+91]){rect(x-2,y+6,5,6,'b');rect(x-1,y+7,3,3,'e');dot(x-1,y+7,'g')}
 for(let j=0;j<2;j++){
 let x=X-45+90*j,i=2*row+j,t=state.tanks[shelfTank(i)],name=t?.pet?.name?tankName(t,shared(t)?60:70):t?.title||'Bay '+(i+1);
 frame(x-38,y,76,15,(t?.pet?.bond>=65||t?.pet?.awards.includes('Best friend'))?'g':t?'w':'D','d',t?'h':'p');
 let many=t?.pet?.name&&shared(t);txt(name,x-(many?4:0),y+4,'b');if(many){whoMark(x+31,y+6);hit('Who lives in bay '+(i+1),x-43,y-1,86,18,()=>openWho(t))}else if(tw(name)<57){dot(x-33,y+7,'c');dot(x+33,y+7,'c')}
 }
}
function bays(){
 let {pitch,top,baitH,height,rows}=cabinetLayout();
 compactClock();if(cameFrom)btn('Shop',X-5,8,47,22,backToFloor,'green');else if(!menuShut('Counter'))btn('Counter',X-5,8,47,22,door('Counter',visitCounter),'green');
 if(rackSide&&state.rack||sunSide&&state.sunny){rackScene();shopSign(top);aisle(top+height);return nav()}
 cabinetRow(top,pitch,0);
 baitRow(top+pitch,baitH);
 for(let i=1;i<3;i++)(rows[i].h<64&&2*i>=state.slots?smallLockedRow:cabinetRow)(rows[i].y,rows[i].h,i);
 plank(X-96,top-8,192,9,902,false);rect(X-95,top-8,190,2,'f');
 canopy(X-96,top-8,192);
 for(let d of [-1,1]){
 let x=X+92*d;vine(x,top-9,28,d+38);vine(x-6*d,top-8,16,d+304);
 for(let r=0;r<3;r++){
 let y=(r===0?top+pitch:rows[r].y)-8;
 if(W>222){plank(x+(d<0?-43:2),y-8,45,11,123+r,false);pot(x+24*d,y-9,10);bloom(x+24*d,y-40,r%2?'g':'i')}
 if(r!==2)vine(x,y,17+r*4,r+202)
 }
 }
 if(reputation()>=2)for(let d of [-1,1]){
 let x=X+d*87;
 if(reputation()>=3)vine(x,top+pitch,35,411+d);
 for(let r=0;r<min(5,reputation()-1);r++){
 let a=top+8+r*10;
 if(r>=2)bloom(x,a,r===4?'y':'i',2);else leaf(x,a,-d,7,'j','m')
 }
 }
 if(reputation()>=5)for(let j=0;j<12;j++)alpha(.68+.26*sin(T*2+j),()=>oval(X-88+j*16,top-4,1,1,'g'));
 if(fitted('ivy'))for(let d of [-1,1])vine(X+87*d,top,70,472+d);
 if(fitted('crystal'))spr('gem',X+7,top+pitch+baitH-9);
 shopSign(top);
 aisle(top+height);
 nav()
}
// The rack fills the same space as the tank shelf: three wide tanks, one above the other.
function rackLayout(){let {top,height}=cabinetLayout(),h=floor(height/RACKROWS);return {top,h,height:h*RACKROWS}}
function rackRow(t){let j=(t.sun?sunTanks():largeTanks()).indexOf(state.tanks.indexOf(t)),{top,h}=rackLayout();return {x:X,y:top+(max(0,j)%RACKROWS)*h+floor(h/2)-6}}
function wideTank(t,l,v,w,h){
 let image=shelfSurface(t),A=area(t),inside=h-8,sh=min(image.height,A.w*inside/(w-8)),m=t.pet&&motion(t,false);
 // The window follows whoever lives there up and down the tank.
 let sy=round(clamp((m?m.y-A.top+A.z:image.height*.6)-sh/2,0,image.height-sh));
 glass(l,v,w,h,true);tankWindow(t,image,l+4,v+4,w-8,inside,[0,sy,A.w,sh],1);rim(l,v,w,h,true);
 rect(l-3,v-6,w+6,10,'k');rect(l-2,v-5,w+4,5,'a');rect(l-2,v-5,w+4,1,'t');for(let u of [.12,.42,.72])rect(l+round(w*u),v-3,24,1,'n');
 rect(l+5,v+1,w-10,2,swatches[pick(3)][6]);rect(l+10,v+1,w-20,1,'w');alpha(.18,()=>rect(l+4,v+4,w-8,4,'w'));tempTag(t,l+6,v+h-19);
 let warning=bayAlert(t);
 if(warning){let [id,label]=warning,bad=urgent(label),q=tw(label)+20;frame(l+w-q-1,v-2,q,16,bad?'r':'h',bad?'b':'d',bad?'o':'w');spr(id,l+w-q+8,v+6);txt(label,l+w-5,v+2,bad?'w':'b','right')}
}
function rackScene(){
 let {top,h,height}=rackLayout(),sun=sunSide&&!!state.sunny,costs=sun?SUNSHELF:RACK,word=sun?'Sun ':'Rack ',n=(sun?state.sunny:state.rack).n,own=sun?sunTanks():largeTanks(),pages=Math.ceil(max(n,costs.length)/RACKROWS),a=swatches[pick(0)];rackPage%=pages;
 rect(X-94,top,188,height,'k');
 for(let r=0;r<RACKROWS;r++){
 let i=rackPage*RACKROWS+r,t=state.tanks[own[i]],v=top+r*h,y=v+h-15,l=X-82,w=164,q=v+9,th=h-27;
 if(sun)roomPaper(5,X-90,v,180,h-10);else paper(X-90,v,180,h-10);rect(X-90,v,180,4,'k');rect(X-90,v+4,180,2,'#42252c');
 if(t)wideTank(t,l,q,w,th);
 else if(i<n){
 alpha(.75,()=>glass(l,q,w,th,true));rim(l,q,w,th,true);rect(l-3,q-6,w+6,10,'k');rect(l-2,q-5,w+4,5,'a');rect(l-2,q-5,w+4,1,'t');
 let c=q+floor(th/2);frame(X-58,c-10,116,20,'y','j','w');spr('leaf',X-46,c);txt(sun?'Move a tank here':'Add a large tank',X+8,c-4,'j')
 }else{
 let c=v+floor((h-14)/2),next=i===n;timber(X-88,v+6,176,h-24,71+i);
 frame(X-62,c-11,124,23,next?'h':'D','d',next?'w':'C');spr('lock',X-50,c);txt(next?'Another space':'Later space',X-39,c-4,'b','left');if(costs[i]){spr('coin',X+36,c);txt(costs[i],X+43,c-4,'c','left')}
 }
 if(sun&&t)sunbeams(X-88,v+6,176,h-24);
 timber(X-96,y,192,15,83+r);rect(X-95,y,190,2,a[2]);rect(X-95,y+2,190,2,a[1]);rect(X-95,y+13,190,2,'b');
 let many=t?.pet?.name&&shared(t),name=t?.pet?.name?tankName(t,many?80:88):t?.title||(i<n?word+(i+1):'Not open yet');
 frame(X-48,y,96,14,(t?.pet?.bond>=65||t?.pet?.awards.includes('Best friend'))?'g':t?'w':'D','d',t?'h':'p');txt(name,X-(many?4:0),y+3,'b');if(many)whoMark(X+41,y+5);
 hit(word+(i+1),X-88,v,176,h,()=>{if(t)openTank(own[i]);else if(sun)openSun();else show('bigrack')});if(many)hit('Who lives in '+word.toLowerCase()+(i+1),X-52,y-2,104,18,()=>openWho(t))
 }
 for(let x of [X-95,X+88]){rect(x,top,7,height,'k');rect(x+1,top,5,height,a[0]);rect(x+2,top,2,height,a[2]);rect(x+5,top,1,height,a[1])}
 plank(X-96,top-8,192,9,902,false);rect(X-95,top-8,190,2,'f');canopy(X-96,top-8,192);
 for(let d of [-1,1]){vine(X+92*d,top-9,28,d+38);vine(X+86*d,top-8,16,d+304);if(W>222)for(let r=0;r<RACKROWS;r++){let x=X+92*d,y=top+(r+1)*h-15;plank(x+(d<0?-43:2),y,45,11,123+r,false);pot(x+24*d,y,10);bloom(x+24*d,y-31,r%2?'g':'i')}}
 if(pages>1){btn('Page '+(rackPage+1)+'/'+pages,X+30,top+4,54,20,()=>rackPage++,'gold');hits.at(-1).label='More rack spaces'}
}
// Warm light through the glass of the Sun room, while the sun is up.
function sunbeams(x,y,w,h){
 if(clockPhase()!=='Day'||weatherAt()!=='sun')return;
 for(let i=0;i<3;i++)alpha(.07+.03*sin(T*.7+i*2),()=>{for(let j=0;j<h;j++)rect(x+w-26-i*44-floor(j*.45),y+j,min(20,x+w-(x+w-26-i*44-floor(j*.45))),1,'#fff3b0')})
}
// The rack on the shop floor, with the same tanks side on. The Sun shelf is its white painted twin.
function bigRackArt(x,y,sun=false){
 let h=shelfHeight('rack'),l=x-27,top=y+1-h,[base,dark,light]=sun?['#e9e2cf','#b9b29c','w']:swatches[pick(0)],rh=floor((h-14)/3),own=sun?sunTanks():largeTanks(),open=(sun?state.sunny:state.rack)?.n||0,v=top+6;
 rect(l,top+2,54,h-2,'k');rect(l+2,top+4,50,h-6,sun?'#bfe3dc':'#42252c');
 for(let r=0;r<3;r++){
 let t=state.tanks[own[r]],w=46,u=l+4;
 if(t)sideTank(t,u,v+2,w,rh-6);
 else{let free=r<open;rect(u,v+2,w,rh-6,'k');rect(u+1,v+5,w-2,rh-11,free?'#8fc4bd':'#3a3644');rect(u,v+3,w,2,free?'a':'#2b2735');if(free)txt('+',x+1,v+floor(rh/2)-4,'w');else spr('lock',x,v+floor(rh/2))}
 v+=rh;rect(l,v-4,54,4,'k');rect(l+1,v-4,52,3,base);rect(l+1,v-4,52,1,light)
 }
 for(let u of [l,l+50]){rect(u,top+3,4,h-2,'k');rect(u+1,top+3,2,h-3,base);rect(u+1,top+3,1,h-3,light)}
 frame(l-2,top-3,58,9,base,'k',light,1);if(sun){spr('sun',x,top-7);for(let d of [-1,1])vine(x+d*27,top+3,18,d+77)}
}
// Everything about the Sun shelf: what opens it, and which tanks would like it there.
function sunView(){
 let own=state.sunny,open=sunRoomOpen(),y=modalBox(own?338:276,'Sun shelf'),x=X-85;
 frame(x,y,170,own?64:92,'#7ea98a','j','m');{let old=ctx,h=own?64:92;ctx.save();ctx.beginPath();ctx.rect(x+3,y+3,164,h-6);ctx.clip();roomPaper(5,x+3,y+3,164,h-6);rect(x+3,y+h-22,164,20,'#8a5a3c');rect(x+3,y+h-22,164,1,'d');if(!own){oval(X-48,y+88,31,3,'#24152f55');bigRackArt(X-48,y+90,true)}ctx.restore();ctx=old}
 if(!own){
 frame(X-14,y+10,94,62,'w','d','g');txt('26°C',X+33,y+17,'r','center',2);textBlock('by the glass. Other shelves are 20°C.',X+33,y+38,84,'b','center',10);
 textBlock('Move an ordinary tank here to save on heating. Good for geckos, lizards, crabs and scorpions.',X,y+99,164,'b');
 textBlock(open?'It frees a bay on the tank shelf.':'First open the Sun room. It is next to your shop floor and costs '+interiorRooms[1][1]+' coins.',X,y+136,160,'c');
 if(!open)btn('Go to the Sun room',x,y+168,170,30,door('Floor',()=>{openFloor();if(panel)trail=[];if(!sunRoomOpen()){dismiss();roomID=1}}),menuShut('Floor')?'off':'green','sun');
 else{let rich=state.coins>=SUNSHELF[0];btn(rich?'Buy the shelf':'Need '+(SUNSHELF[0]-state.coins)+' more',x,y+168,170,30,()=>{if(buySun()){fanfare('grand');notify('Your Sun shelf is here!');save()}else notify('Save '+(SUNSHELF[0]-state.coins)+' more coins')},rich?'green':'off','sun',SUNSHELF[0])}
 btn('Done',x,y+203,170,26,dismiss,'gold');return
 }
 let free=sunFree(),spare=state.slots-smallTanks().length,ready=t=>{let p=t.pet||moving(t);return !p||suitsMove(t,p.kind,p)};
 frame(X-76,y+9,152,30,'w','d','g');txt(sunTanks().length+' of '+own.n+(own.n===1?' space':' spaces')+' in use',X,y+15,'j');txt('26°C here, 20°C elsewhere',X,y+27,'c');
 // Whoever is here comes first, then the tanks that would gain most from moving.
 let gain=t=>{let p=t.pet;return p&&tempOff(p.kind,stats(t),p)<0&&ready(t)?0:p&&needsHeat(p.kind)&&ready(t)?1:p&&!ready(t)?3:2},list=[...sunTanks(),...smallTanks().sort((a,b)=>gain(state.tanks[a])-gain(state.tanks[b])||a-b)],pages=max(1,Math.ceil(list.length/4));sunPage%=pages;
 if(!list.length)txt('No ordinary tanks to move',X,y+110,'c');
 list.slice(sunPage*4,sunPage*4+4).forEach((i,j)=>{
 let t=state.tanks[i],p=t.pet,v=y+68+j*34,on=!!t.sun,ok=ready(t),can=on?spare>0:free>0,name=tankName(t,58)||t.title||'Empty tank';
 frame(x,v,170,32,on?'#fff3c4':'w',on?'e':'d',on?'w':'g');if(p)fine(2,()=>petSprite(p,x+15,v+16,.75,false));else spr('leaf',x+15,v+16);
 txt(fitName(name,58),x+30,v+5,'b','left');txt(bayName(i),x+30,v+18,'c','left');
 let from=stats(t).deg+'°',to=movedDeg(t)+'°',u=x+60;txt(from,u,v+18,'c','left');u+=tw(from)+3;rect(u,v+21,5,1,'c');rect(u+3,v+20,1,3,'c');txt(to,u+8,v+18,ok?'j':'r','left');
 btn(on?'Move back':'Move here',x+111,v+5,55,22,()=>{
 if(on&&!can)return notify('Every bay on the shelf is full');if(!can)return notify('Every space here is full');
 let set=[t.heat?.lv,t.cool?.lv].join();if(moveSun(t,!on)){let q=stats(t),k=[t.heat?.lv,t.cool?.lv].join()===set?'':t.heat?.lv||!t.cool?'heat':'cool',lv=k&&t[k].lv,bad=p&&tempOff(p.kind,q,p);chime(700);notify(bad?(bad>0?'Too warm':'Too cold')+' for '+name+' at '+q.deg+'°C':name+' is at '+q.deg+'°C now'+(k?', '+(k==='heat'?'heater ':'cooler ')+(lv?climateStep(k,lv):'off'):''))}
 },can?ok?'green':'gold':'off');hits.at(-1).label=(on?'Move back ':'Move ')+bayName(i)
 });
 let c=SUNSHELF[own.n],v=y+207;
 if(pages>1){btn('More tanks  '+(sunPage+1)+'/'+pages,x,v,84,24,()=>sunPage++,'gold');hits.at(-1).label='More tanks'}
 let bx=pages>1?X+1:x,bw=pages>1?84:170;
 if(free>0)btn(pages>1?'New tank':'Start a new tank here',bx,v,bw,24,()=>{if(newSunTank()){dismiss();scene='home';chime(885);dust(X,Y);save()}else notify('Save '+(20-state.coins)+' more coins')},state.coins>=20?'green':'off','',20);
 else if(c)btn(pages>1?'Space':'Open another space',bx,v,bw,24,()=>{if(buySun()){chime(990);fx('win');save()}else notify('Save '+(c-state.coins)+' more coins')},state.coins>=c?'green':'off','',c);
 else{frame(bx,v,bw,24,'D','B','w');txt('All spaces open',bx+bw/2,v+8,'c')}
 txt('Green suits its critter. Red does not.',X,v+31,'c');
 btn('See the shelf',x,y+262,84,26,()=>{changeView('bays');setSide('sunshelf');rackPage=0},'gold');btn('Done',X+1,y+262,84,26,dismiss)
}
// Everything about the rack in one place: what opens it, and what to do with a free space.
function bigRackView(){
 let own=state.rack,free=rackFree(),y=modalBox(326,'Large tank rack'),x=X-85;
 frame(x,y,170,92,'#7ea98a','j','m');rect(x+3,y+64,164,24,'#8a5a3c');for(let i=0;i<5;i++)rect(x+3,y+68+i*5,164,1,'#75492f');
 oval(X-48,y+86,31,3,'#24152f55');{let old=ctx;ctx.save();ctx.beginPath();ctx.rect(x+3,y+3,164,86);ctx.clip();bigRackArt(X-48,y+88);ctx.restore();ctx=old}
 textBlock('Large tanks stand on their own rack, away from the tank shelf.',X+28,y+9,96,'n','center',11);txt('12 by 10 tiles',X+28,y+72,'w');
 let v=y+98;
 if(!own){
 rackGoals().forEach(([s,n,goal],i)=>{let ok=n>=goal,u=v+i*25;frame(x,u,170,24,ok?'#e1f3bc':'w',ok?'j':'d',ok?'m':'g');spr(ok?'tick':i?'book':'bays',x+13,u+12);txt(s,x+27,u+8,ok?'j':'b','left');txt(n+' / '+goal,X+78,u+8,ok?'j':'c','right')});
 textBlock('The first space is included. Then move a tank there, or start a new one. Your shelf bay becomes free again.',X,v+58,160,'b');
 let ok=rackReady(),rich=state.coins>=RACK[0];
 btn(!ok?'Not ready yet':rich?'Buy the rack':'Need '+(RACK[0]-state.coins)+' more',x,y+202,170,32,()=>{if(!rackReady())return notify('Finish both steps first');if(buyRack()){setSide('rack');fanfare('grand');notify('Your rack is here!');save()}else notify('Save '+(RACK[0]-state.coins)+' more coins')},ok&&rich?'green':'off','bays',RACK[0]);
 btn('Done',x,y+240,170,26,dismiss,'gold');return
 }
 txt(largeTanks().length+' of '+own.n+(own.n===1?' space':' spaces')+' in use',X,v,'j');txt('You have '+state.coins+' coins',X,v+12,'c');
 if(free>0){
 let list=smallTanks(),i=list[movePick%max(1,list.length)],t=state.tanks[i],cost=ENLARGE+20;
 frame(x,v+25,170,64,'w','d','g');txt('Move a tank up from the shelf',X,v+31,'b');
 if(t){btn(bayName(i)+'  /  '+(tankName(t,96)||t.title||'Empty'),x+5,v+43,list.length>1?160:160,18,()=>movePick++,'gold',list.length>1?'goto':'');hits.at(-1).label='Choose tank';btn('Move and enlarge',x+5,v+64,160,22,()=>{state.current=i;show('enlarge')},state.coins>=ENLARGE?'green':'off','',ENLARGE)}
 else txt('No small tanks to move',X,v+58,'c');
 frame(x,v+92,170,45,'w','d','g');txt('Or start with a new, empty one',X,v+98,'b');
 btn(state.coins>=cost?'New large tank':'Need '+(cost-state.coins)+' more',x+5,v+110,160,23,()=>{if(newLargeTank()){dismiss();scene='home';chime(885);dust(X,Y);save()}else notify('Save '+(cost-state.coins)+' more coins')},state.coins>=cost?'green':'off','',cost)
 }else{
 let c=RACK[own.n];
 if(c){textBlock('Every space is taken. Open another to add one more large tank.',X,v+38,150,'b');btn(state.coins>=c?'Open a space':'Need '+(c-state.coins)+' more',x,v+72,170,32,()=>{if(buyRackSpace()){chime(990);fx('win');save()}else notify('Save '+(c-state.coins)+' more coins')},state.coins>=c?'green':'off','',c)}
 else textBlock('Your rack is full. Every space has a large tank.',X,v+48,150,'j')
 }
 btn('See the rack',x,y+240,84,26,()=>{changeView('bays');setSide('rack')},'gold');btn('Done',X+1,y+240,84,26,dismiss,'green')
}
let bayID=0,zoom=null;
// Set on leaving the shop floor for the bays, so Shop goes back to the same place.
let cameFrom=null;
// ---- Places with tabs. Each tab is [name, its row in menuInfo, its panel, how to open it, why it may be closed].
const hubs={
 'My shop':[['Rank','My shop','front',()=>show('front')],['Goals','Goals','goals',()=>show('goals')],['Visitors','Visitors','regulars',()=>show('regulars')],['Sets','Sets','sets',()=>openSets(),()=>setsShut()]],
 Collection:[['Cards','Cards','cards',()=>openFolder()],['Moonlit','Moonlit','moonalbum',()=>openAlbum('')],['Finds','Finds','finds',()=>show('finds')],['Photos','Photos','snaps',()=>openSnaps(),()=>snapsShut()],['Friends','Friends','friends',()=>{friendPage=0;show('friends')}]],
 Reserve:[['Reserve','Reserve','reserve',()=>openReserve()],['Graphs','Graphs','trends',()=>show('trends'),()=>!state.reserve&&'Release an adult to start the graphs'],['Status','Status','status',()=>{statusPage=0;show('status')}],['Kinds','Kinds','sorts',()=>openSorts()],['Survey','Surveys','surveys',()=>openSurveys(),()=>surveysShut()]]
};
const hubOf=p=>keys(hubs).find(k=>hubs[k].some(a=>a[2]===p)),hubTab=k=>keys(hubs).flatMap(h=>hubs[h]).find(a=>a[1]===k),tabShut=a=>menuShut(a[1])||a[4]?.()||'';
// A place opens with the first of its tabs, and lands on the first one that is open.
const hubShut=h=>hubs[h].some(a=>!tabShut(a))?'':tabShut(hubs[h][0]);
function openHub(h){let a=hubs[h].find(a=>!tabShut(a));if(a)door(a[1],a[3])()}
// The title and tabs stay in the same place on every tab. Only the bottom edge moves, to fit what is inside.
const HUB=345,TABMIN=28;
// Four tabs or fewer share the width evenly. Five are as wide as their names need.
function tabSpot(list,i){
 let n=list.length,w=floor((172-2*n)/n);if(n<5)return [X-85+i*(w+2),w];
 // None is narrower than a fingertip needs. The rest share what is left, first ones first.
 let all=list.map(a=>max(TABMIN,tw(a[0]))),spare=170-(n-1)-all.reduce((a,b)=>a+b,0),small=list.map(a=>tw(a[0])<TABMIN-4),k=small.filter(a=>!a).length,j=-1;
 all=all.map((w,i)=>small[i]?w:(j++,w+floor(spare/k)+(j<spare%k?1:0)));return [X-85+all.slice(0,i).reduce((a,b)=>a+b+1,0),all[i]]
}
function hubBox(h,s){
 let y=round((H-HUB)/2),list=hubs[hubOf(panel)],n=list.length,calls=navCalls();
 hits=[];alpha(.52,()=>rect(0,0,W,H,'k'));frame(X-92,y,184,h,'h','c','g',4);titleBar(s,y+4);
 list.forEach((a,i)=>{
 let [name,key,p,go]=a,[x,w]=tabSpot(list,i),on=panel===p,shut=!on&&tabShut(a);
 btn(name,x,y+31,w,21,()=>{if(on)return;if(shut)return notify(shut);menuSeen(key);go()},on?'green':shut?'off':'gold');hits.at(-1).label=name+' tab';
 if(!on&&!shut){if(isFresh(key))callMark(x+w-10,y+22,'New');else if(calls.has(key))callMark(x+w-5,y+22)}
 });
 return y+57
}
function changeView(next,i=state.current){
 let walked=scene==='floor';if(walked)cameFrom={room:roomID,folk};
 let q0=state.tanks[i],onRack=large(q0)||!!q0?.sun,slot=onRack?0:min(5,smallTanks().filter(q=>q<i).length+max(0,i-state.tanks.length)),row=cabinetLayout().rows[floor(slot/2)],x=X-45+90*(slot%2),y=row.y+row.h-18-round(miniHeight(row.h)/2);
 if(onRack)({x,y}=rackRow(state.tanks[i]));if(next==='bays'){setSide(!onRack?'':q0.sun?'sunshelf':'rack');if(onRack)rackPage=floor((q0.sun?sunTanks():largeTanks()).indexOf(i)/RACKROWS)}
 zoom={start:T,x,y,into:next==='home'};scene=next;state.current=i;tool='';task=null;actionUntil=0;hover=-1;dismiss();
 if(walked&&next==='bays')zoom={start:T,...shelfMiddle(),into:true};
 if(next==='bays'){enteredAt=T;for(let t of state.tanks)shelfSurfaces.delete(t)}
 if(next==='bays'&&tank()?.step===7){tank().step=8;if(practice)notify('Practice complete! Tap Exit.');else show('next')}
}
function shelfMiddle(k=rackSide?'rack':sunSide?'sunshelf':'bays'){let s=shelfSpot(k);if(s?.room!==roomID)return {x:X,y:Y};let [x,y]=piecePoint(s.a);return {x,y:y-floor(shelfHeight(k)/2)}}
function backToFloor(){
 let {room,folk:people}=cameFrom;roomID=room;openFloor();folk=people.filter(f=>state.interior.rooms[f.room]);zoom={start:T,...shelfMiddle(),into:false}
}
// ---- Swiping from one tank to the next. The order is the shelf's, then the rack's, then the Sun shelf's, and it goes round.
let sliding=null;
const tankOrder=()=>[...smallTanks(),...largeTanks(),...sunTanks()];
// A flick is quick and level. A slower finger is still something for a curious critter to follow.
const flicked=(d,x,y)=>(['glass','pet'].includes(d.drag)||d.drag==='job'&&!d.back)&&scene==='home'&&!panel&&!tool&&!game&&!watching&&now()-d.at<600&&abs(x-d.sx)>34&&abs(x-d.sx)>2*abs(y-d.sy);
function nextTank(way){
 let list=tankOrder(),n=list.length;if(n<2||panel||tool||game||watching||practice||absence||zoom||scene!=='home')return false;
 let image=document.createElement('canvas');image.width=W*grain;image.height=H*grain;image.getContext('2d').drawImage(canvas,0,0);
 state.current=list[(list.indexOf(state.current)+way+n)%n];task=null;actionUntil=0;hover=-1;finger=null;reaction=null;until=0;wildStock().swiped=true;
 sliding={at:T,way,image};fx('tap');if(tank().pet&&!tank().pet.name)show('pet');return true
}
// The old picture slides away as the new one comes in from the other side.
function tankSlide(){
 if(!sliding)return;if(calmOn()){sliding=null;return}let f=clamp((T-sliding.at)/.28,0,1);if(f>=1||f<0){sliding=null;return}
 let q=(1-f)**3,w=178,x=X-89,y=Y-80-depth(),h=152+depth(),a=document.createElement('canvas');a.width=canvas.width;a.height=canvas.height;a.getContext('2d').drawImage(canvas,0,0);
 ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.drawImage(a,round(sliding.way*q*w),0,W,H);ctx.drawImage(sliding.image,round(-sliding.way*(1-q)*w),0,W,H);ctx.restore()
}
// The top edge of the glass holds one light for each tank, with the one in view lit, then the plaque of a set and the heart meter of a pair.
// With a pair the plaque shows only its badge. The signs keep clear of a mister on the left and a feeder on the right.
function tankSigns(t,c){
 if(watching||game)return;
 let list=tankOrder(),n=list.length<2?0:list.length,s=!tool&&pairStatus(t,c),k=!tool&&setOf(t),name=k&&tankSets[k][0],y=Y-77-depth();
 let plaque=k?s?19:tw(name)+22:0,bar=k&&s&&t.help?22:32,meter=s?26+bar+tw(s.word):0,rest=plaque+meter,gap=n?clamp(floor(((rest&&t.help?.feed?133:153)-rest)/n),4,8):0,dots=n?n*gap+(rest?2:0):0,full=dots+rest;
 let x=round(max(X-78,min(X-full/2,X+(rest&&t.help?.feed?57:78)-full)))+(rest?0:1);
 if(rest&&!n&&t.help?.mist)x=max(x,X-57);
 if(n)list.forEach((i,j)=>{let on=i===state.current;rect(x+j*gap-1,y+1,on?gap:5,5,'k');rect(x+j*gap,y+2,on?gap-2:3,3,on?'y':'t')});
 if(k)setPlaque(k,x+dots,y,!!s);if(s)pairMeter(t,s,x+dots+plaque,y,bar)
}
const signsUp=t=>!tool&&(!!setOf(t)||!!pairStatus(t,stats(t)));
const swipeTip=()=>state.tanks.length>1&&!state.wild?.swiped?[['Swipe across the glass to visit your next tank.',()=>nextTank(1)]]:[];
function openTank(i){changeView('home',i);if(tank()?.pet&&!tank().pet.name)show('pet')}
function openBay(slot){
 if(slot>=state.slots){bayID=slot;return show('bay')}
 let n=smallTanks().length;if(slot>n){slot=n;notify('Bay '+(slot+1)+' needs a tank first')}
 if(state.tanks.length&&!state.tanks[shelfTank(slot)]){bayID=slot;return show('newtank')}
 openTank(shelfTank(slot))
}
// Bay 2 is no use without a tank, so goals and hints name the price of both.
const TANK=20,BAY2=bayCosts[1]+TANK;
function newTankView(){
 let short=TANK-state.coins,fish=short>0?null:fishWaits(),y=modalBox(short>0?277:fish?282:246,'Bay '+(bayID+1)),l=X-62,p=carriedOne(),all=TANK+WATERTANK;
 // The bare shelf, with the outline of the tank that would stand there.
 box(X-85,y,170,84,'k',3);box(X-84,y+1,168,82,'#42252c',3);for(let i=0;i<7;i++)rect(X-83+i*24,y+2,23,70,i%2?'#4d2c33':'#472830');
 alpha(.13,()=>{for(let i=0;i<68;i++)rect(X-26-floor(i*.7),y+3+i,52+2*floor(i*.7),1,'h')});
 rect(X-84,y+70,168,3,'f');rect(X-84,y+73,168,7,'d');rect(X-84,y+80,168,3,'b');
 alpha(.55+.25*sin(T*3),()=>{for(let i=0;i<124;i+=8){rect(l+i,y+12,5,2,'u');rect(l+i,y+68,5,2,'u')}for(let i=0;i<58;i+=8){rect(l,y+12+i,2,5,'u');rect(l+123,y+12+i,2,5,'u')}});
 frame(X-13,y+28,26,26,'y','j','m',3);rect(X-7,y+39,14,3,'j');rect(X-1,y+33,3,14,'j');
 textBlock(fish?'This bay is yours. '+(fish.name||'Your '+fish.kind.toLowerCase())+' is waiting for a tank full of water. It could go here!':p?'This bay is yours. Put a tank here and it could be a home for your '+p.kind.toLowerCase()+'.':'This bay is yours. All it needs is an empty tank.',X,y+92,160,'b');
 frame(X-85,y+127,170,38,'w','d','g');txt('Empty tank',X-77,y+133,'b','left');spr('coin',X+70-tw(''+TANK),y+137);txt(TANK,X+78,y+133,'b','right');
 txt('You have',X-77,y+148,'c','left');spr('coin',X+70-tw(''+state.coins),y+152);txt(state.coins,X+78,y+148,short>0?'r':'j','right');
 if(short>0){
 btn('Need '+short+' more coin'+(short>1?'s':''),X-85,y+173,170,30,()=>show('earn'),'off','coin');
 btn('See ways to earn',X-85,y+209,170,26,()=>show('earn'),'green','goalList')
 }else btn('Buy tank',X-85,y+173,170,30,()=>{if(panel!=='newtank'||state.coins<TANK)return;state.current=state.tanks.length;startTank()},fish?'gold':'green','',TANK);
 if(fish){btn('Buy a water tank',X-85,y+209,170,30,()=>{if(panel!=='newtank')return;if(state.coins<all)return notify('Save '+(all-state.coins)+' more coins for a water tank');state.current=state.tanks.length;startTank();if(fillTank(tank()))notify('Splash! A water tank.')},state.coins<all?'off':'green','drop',all);hits.at(-1).label='Buy a water tank'}
}
function bayView(){
 let y=modalBox(222,'Bay '+(bayID+1)),price=bayCosts[bayID],ok=bayReady(bayID);
 spr('lock',X,y+18,2);spr('coin',X-14,y+47);txt(price+' coins',X+1,y+43,'b','left');
 {
 let pal=closestFriend();
 textBlock(ok?['','Your first habitat is done. '+(state.coins<price?'Tap below for ways to earn.':'This shelf space is ready.'),'Five species in the field book! This shelf space is ready.',(state.awards.includes('Best friend')?'You raised a Best friend!':'You have found two kinds of fish!')+' This shelf space is ready.','Ten species in the field book! This shelf space is ready.','Fifteen species in the field book! This shelf space is ready.'][bayID]:bayID>3?(state.slots<bayID?'Open bay '+bayID+' first. ':'')+'Discover '+[10,15][bayID-4]+' species for the field book. Progress '+min([10,15][bayID-4],state.known.length)+'/'+[10,15][bayID-4]+'.':bayID===3?(state.slots<3?'Open bay 3 first. ':'')+(fishOpen()?'Find two kinds of fish ('+fishMet()+'/2), or r':'R')+'aise a Best friend by playing on 10 days.'+(pal?' '+petName(pal.p)+' has '+pal.n+'/10.':''):bayID===2?(state.slots<2?'Open bay 2 first. ':'')+'Discover 5 species for the field book. Progress '+min(5,state.known.length)+'/5.':'Finish your first habitat to open this shelf space.',X,y+65,152);
 txt('You also need a tank, for 20 coins.',X,y+108,'c');
 if(ok&&state.coins>=price)btn('Unlock bay',X-73,y+139,146,28,()=>{if(bayReady(bayID)&&state.coins>=price){state.coins-=price;state.slots++;gain('bay');fanfare('grand');save();return show('newtank')}dismiss()},'green','',price);
 else btn(ok?'Need '+(price-state.coins)+' more coins':'Back to shelf',X-73,y+139,146,28,ok?()=>show('earn'):dismiss,'gold',ok?'coin':'')
 }
}
function zoomFrame(){
 if(!zoom)return;if(calmOn()){zoom=null;return}
 let f=clamp((T-zoom.start)/.32,0,1);if(f>=1){zoom=null;return}
 let q=(1-f)**3,from=zoom.into?1:0,s=1+q*(from?-.62:1.5);
 let x=from?(zoom.x-X)*q:0,y=from?(zoom.y-Y)*q:0;
 let u=from?X:zoom.x,v=from?Y:zoom.y;
 if(!zoom.image){zoom.image=document.createElement('canvas');zoom.image.width=W;zoom.image.height=H}
 if(zoom.image.width!==W*grain){zoom.image.width=W*grain;zoom.image.height=H*grain}
 let b=zoom.image.getContext('2d');b.drawImage(canvas,0,0);
 if(from){ctx.drawImage(back,0,0);ctx.drawImage(near,0,0);alpha(.45*q,()=>rect(0,0,W,H,'k'))}
 ctx.drawImage(zoom.image,round(x+u*(1-s)),round(y+v*(1-s)),round(W*s),round(H*s))
}
let task=null;
