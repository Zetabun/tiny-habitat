// The four small games of Nature Weeks: carrying toads, cleaning a river, building an eel ramp and opening garden fences.
// `trip` is the game being played. It is never saved, nobody can lose, and one trip a day counts towards the week.
const tripInfo={
 toads:{title:'Toad Patrol',go:'Start the patrol',help:'Tap the toads at the kerb to put them in the bucket.',won:'Ten toads safely across!'},
 river:{title:'River Clean-up',go:'Start cleaning',help:'Tap the rubbish as it floats by. Leave the ducks and lilies.',won:'The river is clean again!'},
 eels:{title:'Eel Run',go:'Build the ramp',help:'Tap pieces to turn them. Join the bottom to the top.',won:'The eels can climb the weir!'},
 hedgehogs:{title:'Hedgehog Gaps',go:'Open the gaps',help:'Tap fences to open gaps. Reach every snack and the log.',won:'A safe way through every garden!'}
},LITTER=['tBottle','tCan','tCup','tBag','tTyre'],TOADS=10,BUCKET=5,PIECES=10;
let trip=null;
function openTrip(k=weekOn()?.theme){
 if(!tripInfo[k])return openWeek();let r=rng(floor(Math.random()*1e6)+7);r(9);trip={k,at:T,seed:r(1e6),n:0,say:'',sayAt:-9};
 if(k==='toads')trip.toads=Array.from({length:TOADS},(_,i)=>({x:[13,41,127,155][i*3%4]+r(7)-3,row:i%3,wait:floor(i/2)*1.1+r(6)/10,by:0})),trip.held=0;
 if(k==='river')trip.bits=Array.from({length:13},(_,i)=>({id:i<PIECES?LITTER[i%5]:['tDuck','lily','leaf'][i-PIECES],lane:i%5,from:(i*61+r(20))%210,pace:15+r(9),got:0}));
 if(k==='eels')trip.tiles=eelRamp(r);
 if(k==='hedgehogs')Object.assign(trip,gardens(r));
 show('trip')
}
const tripSay=s=>{trip.say=s;trip.sayAt=T};
function tripWon(){
 let g=trip,w=weekOn(),day=dateKey(now());if(g.won!=null)return;g.won=T;g.counted=!!w&&w.theme===g.k&&w.trip!==day&&(w.counts.trip||0)<2;
 if(g.counted){w.trip=day;weekStep('trip')}fx('win');save()
}
// ---- Eel Run. Pieces join two or more sides: up 1, right 2, down 4, left 8. The way through is laid first, then every piece is turned.
const RAMP=4,rampTurn=n=>(n<<1|n>>3)&15;
function eelRamp(r){
 let x=r(RAMP),y=RAMP-1,tiles=Array(RAMP*RAMP).fill(0),from=4,inn=x;
 while(y>=0){let to=r(RAMP),step=Math.sign(to-x);if(!step&&y%2)step=x<2?1:-1,to=x+step;
 while(x!==to){let side=step>0?2:8;tiles[y*RAMP+x]=from|side;x+=step;from=step>0?8:2}
 tiles[y*RAMP+x]=from|1;from=4;y--}
 let out=x;tiles=tiles.map(n=>n||[5,3,3][r(3)]);let a={inn,out,n:tiles};do a.n=a.n.map(n=>{for(let i=r(4);i--;)n=rampTurn(n);return n});while(wetTiles(a).out);return a
}
// Which pieces the water has reached, and whether it runs out at the top.
function wetTiles({inn,out,n}){
 let wet=[],path=null,todo=[[(RAMP-1)*RAMP+inn,4,[]]];
 while(todo.length){let [i,from,was]=todo.shift();if(wet.includes(i)||!(n[i]&from))continue;wet.push(i);let way=[...was,i],x=i%RAMP,y=floor(i/RAMP);
 if(n[i]&1){if(!y){if(x===out)path=way}else todo.push([i-RAMP,4,way])}if(n[i]&2&&x<RAMP-1)todo.push([i+1,8,way]);if(n[i]&4&&y<RAMP-1)todo.push([i+RAMP,1,way]);if(n[i]&8&&x>0)todo.push([i-1,2,way])}
 return {wet,out:!!path,path}
}
function turnTile(i){let g=trip;if(g.won!=null)return;g.tiles.n[i]=rampTurn(g.tiles.n[i]);chime(520);if(wetTiles(g.tiles).out)tripWon()}
// ---- Hedgehog Gaps. Sixteen gardens. A fence is [garden, next garden]. Brick walls stay shut, and there is always a way with the gaps allowed.
const YARD=4;
function gardens(r){
 let all=[];for(let i=0;i<YARD*YARD;i++){if(i%YARD<YARD-1)all.push([i,i+1]);if(i<YARD*(YARD-1))all.push([i,i+YARD])}
 // A random way of joining every garden, then only the fences between the hedgehog and what it needs.
 let shuffled=all.map(a=>[r(1e6),a]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]),group=Array.from({length:YARD*YARD},(_,i)=>i),tree=[];
 for(let a of shuffled){let [p,q]=a.map(i=>group[i]);if(p!==q){tree.push(a);group=group.map(g=>g===q?p:g)}}
 let home=YARD*YARD-1-r(2),spots=shuffled.map(a=>a[0]).filter((i,j,l)=>i&&i!==home&&l.indexOf(i)===j).slice(0,3),used=new Set;
 for(let goal of [home,...spots]){let way=yardWay(tree,0,goal);way.forEach((i,j)=>{if(j)used.add(tree.findIndex(a=>a.includes(i)&&a.includes(way[j-1])))})}
 let walls=shuffled.filter(a=>!tree.includes(a)).slice(0,4);
 return {fences:all,walls:walls.map(a=>all.indexOf(a)),open:[],home,spots,gaps:used.size+1}
}
function yardWay(list,from,to){
 let was={[from]:from},todo=[from];while(todo.length){let i=todo.shift();if(i===to)break;for(let a of list)if(a.includes(i)){let j=a[0]===i?a[1]:a[0];if(was[j]==null){was[j]=i;todo.push(j)}}}
 if(was[to]==null)return null;let way=[to];while(way[0]!==from)way.unshift(was[way[0]]);return way
}
function cutFence(i){
 let g=trip;if(g.won!=null)return;if(g.walls.includes(i)){chime(260);return tripSay('That one is brick. Try another way.')}
 let at=g.open.indexOf(i);if(at>=0){g.open.splice(at,1);chime(380);return}
 if(g.open.length>=g.gaps){chime(260);return tripSay('No gaps left. Tap a gap to close it.')}
 g.open.push(i);chime(620);let list=g.open.map(j=>g.fences[j]),stops=[...g.spots,g.home];
 if(stops.every(s=>yardWay(list,0,s))){let from=0,walk=[0];for(let s of stops){walk.push(...yardWay(list,from,s).slice(1));from=s}g.walk=walk;tripWon()}
}
// ---- Toad Patrol. Cars pass now and then, and the bucket only crosses when the road is clear.
const carAt=()=>{let q=(T-trip.at+3)%9;return q<2.6?q/2.6:null};
function liftToad(i){
 let g=trip,a=g.toads[i];if(g.won!=null||a.by)return;if(g.crossing!=null)return tripSay('Wait for the bucket to come back.');if(g.held>=BUCKET)return tripSay('The bucket is full. Tap it to cross.');a.by=1;g.held++;chime(440+g.held*70);if(g.held===BUCKET)tripSay('Full! Tap the bucket to carry them over.')
}
function crossRoad(){
 let g=trip;if(g.won!=null||g.crossing!=null)return;if(!g.held)return tripSay('Pick up some toads first.');if(g.held<min(BUCKET,TOADS-g.n))return tripSay('There is room for more toads.');
 if(carAt()!=null)return tripSay('Wait for the car to go by.');
 g.crossing=T;for(let a of g.toads)if(a.by===1){a.by=2;a.t=T}g.n+=g.held;g.held=0;g.say='';fx('splash');if(g.n>=TOADS)tripWon()
}
function netBit(i){
 let g=trip,b=g.bits[i];if(g.won!=null||b.got)return;if(!LITTER.includes(b.id)){chime(300);return tripSay(b.id==='tDuck'?'Quack! That one lives here.':'That belongs in the river.')}
 b.got=T;g.n++;chime(480+g.n*40);if(g.n>=PIECES)tripWon()
}
function bitAt(b,w){let q=(b.from+(T-trip.at)*b.pace)%(w+40)-20;return [q,24+b.lane*27+sin(T*1.6+b.from)*2]}
// ---- Drawing.
const TRIPH=184;
function tripView(){
 let g=trip;if(!g)return dismiss();let q=tripInfo[g.k],y=modalBox(303,q.title),x=X-84,done=g.won!=null&&T-g.won>(g.k==='hedgehogs'?.45*g.walk.length:g.k==='toads'?2.4:g.k==='eels'?2.6:.8);
 frame(x-1,y-1,170,TRIPH+3,'n','a','j');ctx.save();ctx.beginPath();ctx.rect(x+1,y+1,166,TRIPH-2);ctx.clip();({toads:toadScene,river:riverTrip,eels:eelScene,hedgehogs:yardScene})[g.k](x,y,168,TRIPH);ctx.restore();
 let v=y+TRIPH+6;frame(X-85,v,170,33,done?'#e8f4c8':'w',done?'j':'d','g');
 if(done){let u=wrap(q.won,160).length>1?5:6;txt(q.won,X,v+u,'j');txt(g.counted?'That is today\'s trip done.':'Just for fun this time.',X,v+19,'c')}else textBlock(T-g.sayAt<2.6&&g.say?g.say:q.help,X,v+7,158,'b','center',10);
 if(done){btn('Play again',X-85,v+40,84,27,()=>openTrip(g.k),'gold');btn('This week',X+1,v+40,84,27,openWeek,'green')}else btn('Stop for now',X-85,v+40,170,27,openWeek,'gold')
}
function toadScene(x,y,w,h){
 let g=trip,car=carAt(),phase='Night';
 rect(x,y,w,h,'#1f4a3c');for(let i=0;i<60;i++)rect(x+(i*37)%w,y+(i*53)%h,2,1,i%3?'#2c6048':'#3a7552');
 // The pond at the top, the road across the middle and the wood below.
 oval(x+w/2,y+18,72,24,'#16313c');oval(x+w/2,y+17,69,22,'z');oval(x+w/2,y+16,62,18,'#286b8f');for(let i=0;i<5;i++)rect(x+34+i*21+sin(T+i)*3,y+10+i*37%15,9,1,'s');for(let [a,b] of [[30,24],[132,20],[112,30]]){oval(x+a,y+b,6,3,'j');oval(x+a,y+b,5,2,'l')}
 rect(x,y+61,w,46,'k');rect(x,y+63,w,42,'#3c3d50');for(let i=0;i<30;i++)dot(x+(i*41)%w,y+65+(i*17)%38,'A');for(let i=0;i<8;i++)rect(x+4+i*22,y+83,12,2,'C');rect(x,y+59,w,2,'B');rect(x,y+107,w,3,'B');rect(x,y+107,w,1,'C');
 for(let [a,b] of [[8,172],[158,168],[82,178]]){spr('leaf',x+a,y+b)}
 let bx=x+w/2,by=y+124,q=g.crossing==null?0:T-g.crossing,lift=q<1?q:q<1.8?1:max(0,2.8-q);if(g.crossing!=null&&q>2.8&&g.won==null)g.crossing=null;by-=round(78*lift);
 g.toads.forEach((a,i)=>{
 if(a.by===1)return;
 if(a.by===2){let s=T-a.t-1;if(s>0){let f=min(1,s),u=x+w/2+(i%5-2)*27*f+floor(i/5)*9*f,v=y+44-f*(20+floor(i/5)*13);spr('Toad',u,v-abs(sin(s*6))*4*(s<1)+(s>1&&sin(T*1.5+i)>0?1:0),1)}return}
 let s=clamp((T-g.at-a.wait)/2.2,0,1),v=y+h+12-s*(h+12-(130+a.row*17)),u=x+a.x;if(s<=0)return;spr('Toad',u,v-(s<1?abs(sin(T*7+i))*4:abs(sin(T*1.3+i*2))>.96?1:0));hit('Toad '+(i+1),u-12,v-11,25,22,()=>liftToad(i))
 });
 if(car!=null){let u=x-40+car*(w+80);alpha(.22,()=>{for(let i=0;i<38;i++)rect(u+16+i,y+90-floor(i/5),1,8+floor(i/2.5),'g')});rect(u-19,y+82,38,16,'k');rect(u-18,y+83,36,13,'r');rect(u-12,y+75,23,9,'k');rect(u-10,y+76,9,7,'q');rect(u+1,y+76,8,7,'q');rect(u-18,y+83,36,2,'o');for(let d of [-10,11]){oval(u+d,y+98,5,5,'k');oval(u+d,y+98,2,2,'C')}rect(u+16,y+86,3,4,'h')}
 // The bucket, with whoever is in it looking out.
 let n=g.crossing!=null&&q<1?BUCKET:g.held;for(let i=0;i<min(3,n);i++)spr('Toad',bx-7+i*7,by-9-(i===1?2:0));
 rect(bx-14,by-6,29,2,'k');for(let j=0;j<17;j++){let s=13-floor(j/5);rect(bx-s-1,by-4+j,2*s+3,1,'k');rect(bx-s,by-4+j,2*s+1,1,j===3?'q':'s');rect(bx-s+1,by-4+j,3,1,'q')}
 txt(n+'/'+BUCKET,bx,by+2,'w');if(g.won==null&&g.held>=min(BUCKET,TOADS-g.n)&&g.held&&sin(T*5)>0){for(let j=0;j<5;j++)rect(bx-4+j,by-27+j*-1+4,9-2*j,1,'g')}
 if(g.won==null)hit('Bucket',bx-16,by-8,33,24,crossRoad);txt(g.n+'/'+TOADS+' across',x+w-5,y+49,'w','right')
}
function riverTrip(x,y,w,h){
 let g=trip;rect(x,y,w,h,'j');for(let i=0;i<w;i+=2){rect(x+i,y+10-i*7%5,1,6,'l');rect(x+i,y+h-16+i*5%4,1,7,'l')}
 rect(x,y+13,w,h-38,'d');rect(x,y+15,w,h-42,'z');rect(x,y+17,w,h-46,'s');for(let i=0;i<16;i++){let u=(i*47+T*(16+i%4*4))%(w+20)-10;rect(x+u,y+22+i*29%(h-60),10+i%3*4,1,i%3?'q':'x')}
 g.bits.forEach((b,i)=>{
 let [u,v]=bitAt(b,w);if(b.got){let s=T-b.got;if(s<.7){alpha(1-s,()=>spr(b.id,x+w-20-(w-20-(b.u??=u))*(1-s/.7),y+h-14-(h-14-(b.v??=v))*(1-s/.7)))}return}
 oval(x+u,y+v+7,8,2,'z');spr(b.id,x+u,y+v);if(u>4&&u<w-4)hit((LITTER.includes(b.id)?'Rubbish ':'Wildlife ')+(i+1),x+u-12,y+v-12,24,25,()=>netBit(i))
 });
 // A sack on the bank that fills up.
 let n=g.n,s=5+floor(n*.7);oval(x+w-19,y+h-8,s+7,4,'#1d393b');oval(x+w-19,y+h-13,s+5,8,'k');oval(x+w-19,y+h-13,s+4,7,'t');oval(x+w-21,y+h-15,s,4,'v');rect(x+w-22,y+h-24,7,4,'k');rect(x+w-21,y+h-23,5,3,'v');
 frame(x+4,y+h-20,48,16,'w','k','w',1);txt(n+'/'+PIECES,x+28,y+h-16,'b');if(g.won!=null)for(let i=0;i<5;i++){let u=x+20+i*30,v=y+42+i*37%70-abs(sin(T*2+i))*9;spr('Minnow',u,v)}
}
function eelScene(x,y,w,h){
 let g=trip,{wet,path}=wetTiles(g.tiles),s=34,l=x+w/2-s*2,t=y+24,mid=i=>[l+i%RAMP*s+17,t+floor(i/RAMP)*s+17];
 rect(x,y,w,h,'s');for(let i=0;i<7;i++)rect(x+(i*31+T*9)%w,y+3+i*13%15,11,1,'x');rect(x,y+19,w,4,'k');rect(x,y+20,w,2,'C');rect(x,y+23,w,138,'B');for(let j=0;j<10;j++)for(let i=0;i<9;i++)frameStone(x-8+i*20+j%2*10,y+23+j*14);
 rect(x,y+161,w,h-161,'s');for(let i=0;i<9;i++){rect(x+i*19+sin(T*3+i)*2,y+162+i%2*2,13,1,'w')}
 rect(l-3,t-3,s*4+6,s*4+6,'k');rect(l-1,t-1,s*4+2,s*4+2,'c');
 g.tiles.n.forEach((n,i)=>{
 let [u,v]=mid(i),on=wet.includes(i);frame(u-16,v-16,32,32,on?'#e8f4c8':'D','C','w',2);
 for(let [bit,dx,dy] of [[1,0,-1],[2,1,0],[4,0,1],[8,-1,0]])if(n&bit){let a=dx?[dx>0?u-4:u-16,v-5,21,10]:[u-5,dy>0?v-4:v-16,10,21];rect(a[0],a[1],a[2],a[3],'k');}
 for(let [bit,dx,dy] of [[1,0,-1],[2,1,0],[4,0,1],[8,-1,0]])if(n&bit){let a=dx?[dx>0?u-3:u-16,v-4,20,8]:[u-4,dy>0?v-3:v-16,8,20];rect(a[0],a[1],a[2],a[3],on?'q':'d');for(let j=2;j<18;j+=5){let e=on?(j+floor(T*9))%18:j;dx?rect((dx>0?u-3:u-16)+e,v-2+j%3*2,2,1,on?'w':'e'):rect(u-2+j%3*2,(dy>0?v-3:v-16)+17-e,1,2,on?'w':'e')}}
 if(g.won==null)hit('Piece '+(i+1),u-17,v-17,34,34,()=>turnTile(i))
 });
 let [a]=mid(g.tiles.inn),[b]=mid(g.tiles.out);rect(a-5,t+s*4+1,10,8,'k');rect(a-4,t+s*4,8,9,'q');rect(b-5,t-9,10,9,'k');rect(b-4,t-9,8,10,wet.length&&path?'q':'d');
 if(path){let pts=[[a,y+h],...path.map(mid),[b,y+6],[b+(b>X?-70:70),y+8]];for(let i=0;i<5;i++){let p=clamp((T-g.won)*4.2-i*.8,0,pts.length-1.01),j=floor(p),f=p-j;let u=pts[j][0]+(pts[j+1][0]-pts[j][0])*f,v=pts[j][1]+(pts[j+1][1]-pts[j][1])*f;for(let q=0;q<9;q++){let e=max(0,p-q*.07),m=floor(e),z=e-m;rect(pts[m][0]+(pts[m+1][0]-pts[m][0])*z+sin(T*9+q+i)*1.5-1,pts[m][1]+(pts[m+1][1]-pts[m][1])*z-1,3,3,q?'A':'k')}dot(u,v,'w')}}
 else for(let i=0;i<4;i++){let u=a+(i-1.5)*13+sin(T*1.7+i)*4;for(let q=0;q<8;q++)rect(u+sin(T*6+q*.8+i)*1.6,y+167+q+i%2*2,2,1,q?'A':'k')}
}
function frameStone(x,y){rect(x,y,19,13,'C');rect(x,y,19,1,'D');rect(x,y+12,19,1,'A')}
function yardScene(x,y,w,h){
 let g=trip,cw=40,ch=43,l=x+4,t=y+6,mid=i=>[l+i%YARD*cw+20,t+floor(i/YARD)*ch+21];
 rect(x,y,w,h,'#5f8f4a');
 for(let i=0;i<YARD*YARD;i++){let [u,v]=mid(i),r=rng(g.seed+i*31);r(9);rect(u-20,v-21,cw,ch,(i+floor(i/YARD))%2?'#8cc152':'#7db648');for(let j=0;j<7;j++)rect(u-17+r(33),v-18+r(36),1,2,'#a4d468');
 let q=r(5);if(i&&i!==g.home&&!g.spots.includes(i)){if(q===0){oval(u,v+3,11,7,'z');oval(u,v+3,10,6,'s');rect(u-4,v+2,5,1,'x')}else if(q===1){for(let j=0;j<3;j++)bloom(u-9+j*8,v+3+j%2*5,['r','w','I'][j])}else if(q===2){oval(u+5,v-4,9,8,'j');oval(u+4,v-6,7,5,'l')}else if(q===3){for(let j=0;j<4;j++)rect(u-10,v-9+j*6,20,3,'c')}}}
 g.fences.forEach(([a,b],i)=>{
 let side=b===a+1,[u,v]=mid(a),wall=g.walls.includes(i),open=g.open.includes(i),fx1=side?u+20:u,fy=side?v:v+21;
 if(side){if(wall){rect(fx1-3,v-21,6,ch,'k');for(let j=0;j<7;j++)rect(fx1-2,v-20+j*6,4,5,j%2?'r':'o')}else{rect(fx1-2,v-21,5,ch,'k');rect(fx1-1,v-21,3,ch,'f');rect(fx1+1,v-21,1,ch,'e');if(open){rect(fx1-3,v-6,7,13,'k');rect(fx1-3,v-5,7,11,'y')}}}
 else if(wall){rect(u-20,fy-4,cw,8,'k');for(let j=0;j<5;j++)rect(u-20+j*8,fy-3,7,6,j%2?'r':'o')}
 else{rect(u-20,fy-5,cw,9,'k');for(let j=0;j<8;j++){rect(u-20+j*5,fy-4,4,7,'f');rect(u-20+j*5,fy-4,1,7,'h')}rect(u-20,fy-1,cw,1,'e');if(open){rect(u-7,fy-5,14,9,'k');rect(u-6,fy-4,12,8,'y')}}
 if(g.won==null)hit(wall?'Wall '+(i+1):'Fence '+(i+1),side?fx1-10:u-10,side?v-10:fy-10,21,21,()=>cutFence(i))
 });
 let [u,v]=mid(g.home);spr('log',u,v-1);spr('leaf',u+8,v+7);
 let step=g.won!=null?min(g.walk.length-1,(T-g.won)/.45):0,j=floor(step),a=mid(g.walk?.[j]??0),b=mid(g.walk?.[min(j+1,g.walk.length-1)]??0),f=step-j;
 g.spots.forEach(i=>{if(g.won!=null&&g.walk.indexOf(i)<=step)return;let [u,v]=mid(i);spr('larva',u,v+round(sin(T*3+i)))});
 let hx=a[0]+(b[0]-a[0])*f,hy=a[1]+(b[1]-a[1])*f;spr('Hedgehog',hx,hy-(g.won!=null&&f?abs(sin(T*9))*2:0),1,b[0]<a[0]);
 frame(x+4,y+h-15,58,14,'w','k','w',1);txt('Gaps '+(g.gaps-g.open.length),x+33,y+h-12,'b')
}
