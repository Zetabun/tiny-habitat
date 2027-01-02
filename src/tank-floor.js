// Ground, edges, trails, moss, pond life and other small growth in a tank.
// Every ground's main colour, damp colour, and the flecks scattered over it.
const groundInk={soil:['d','c',['c','e']],coir:['e','d',['d','f','c']],sand:['g','g',['h','f']],gravel:['B','B',['C','D','A']],bark:['c','c',['b','d','e']]};
function pebbles(x,y,r,t){let dye0=t?.stones&&gravelInk(t);if(dye0)rect(x,y,20,16,dye0[0]);for(let j=0;j<10;j++){let u=x+r(17),v=y+r(13),n=r(4),w=2+r(3);rect(u,v+1,w,2,dye0?dye0[1]:'A');rect(u,v,w,2,dye0?dye0.length>4?pebbleInk(dye0,j+n*3):dye0[n===1?3:n===3?0:2]:'CDCB'[n]);if(n<3)dot(u,v,dye0?dye0.length>4?'w':dye0[3]:n===1?'w':'D')}}
const gritty=(t,n,plain)=>t.stones?gravelInk(t)[n]:plain;
function chips(x,y,r){for(let j=0;j<11;j++){let u=x+r(16),v=y+r(14),n=r(3);if(r(2)){rect(u,v,4,2,'def'[n]);rect(u,v+2,4,1,'b')}else{rect(u,v,2,3,'def'[n]);rect(u+2,v,1,3,'b')}}}
// Pictures that only change when their key does are drawn once for each tank, then copied. Everything in one must be opaque or lie on something that is.
const stills=new WeakMap();
function still(t,name,key,x,y,w,h,fn){
 if(fineness>1||dye>=0)return fn();
 let all=stills.get(t);if(!all)stills.set(t,all={});
 let a=all[name]??={image:document.createElement('canvas')};
 if(a.key!==key||a.w!==w||a.h!==h){
 let main=ctx;Object.assign(a,{key:null,w,h});a.image.width=w;a.image.height=h;
 try{ctx=a.image.getContext('2d');ctx.save();ctx.translate?.(-x,-y);fn();ctx.restore();a.key=key}finally{ctx=main}
 }
 ctx.drawImage(a.image,x,y)
}
// Everything about the ground that floorArt draws the same way in every frame.
function groundKey(t,base,wet,build){
 let bare=t.cells.some(b=>b.g||b.o),n=now();
 return base+wet+!!build+bare+(t.stones||'')+t.cells.map(a=>(a.g||'-')+(a.w>1?2:a.w?1:0)+(a.o==='dish'||a.o==='pond'?'p':'')+(!a.w&&a.g==='soil'&&n-a.placed>DAY?'d':'')).join()
}
// An empty land tank can become a water tank, once the player has heard about fish.
const mayFlood=t=>!t.water&&!t.pet&&!t.note&&!t.egg&&!t.gone&&!t.plan&&!large(t)&&settledIn()&&fishOpen()&&!t.cells.some(a=>a.g||a.o);
function floorArt(t,l,top,build,c,mini){
 let sand=c.sand>=4,wet=c.moist>=4;
 let base=sand?'#af8760':wet?'#397963':'#64906a';
 let {w,h}=area(t);
 // The edges between tiles are part of the same picture, unless the view is growing or shrinking just now.
 let whole=joins();
 still(t,whole?'ground':'floor',groundKey(t,base,wet,build)+(whole?edgeKey(t,build):''),l-10,top-14,w+20,h+24,()=>{rect(l,top,w,h,base);
 for(let [i,a] of tilesOf(t)){
 let [x,y]=tilePoint(i),r=rng(i*847+77),soil=loamy(a),mud=soil&&a.w&&!['dish','pond'].includes(a.o);x-=10;y-=8;
 if(a.g){
 let ink=groundInk[a.g]||groundInk.soil,f=mud?a.w>1?'b':ink[1]:ink[0];rect(x,y,20,16,f);
 for(let j=0;j<17;j++)rect(x+r(18),y+r(15),1+r(3),1,mud?['d','b','k'][r(3)]:a.g==='sand'?r(2)?'f':'h':ink[2][r(ink[2].length)]);
 if(a.g==='gravel')pebbles(x,y,r,t);if(a.g==='bark')chips(x,y,r);if(a.g==='coir'&&!mud)for(let j=0;j<7;j++){let u=x+r(14),v=y+r(14);line(u,v,u+4,v+r(3)-1,j%2?'f':'c')}
 if(mud){rect(x+2,y+12,4,1,'u');if(a.w>1)oval(x+12,y+6,4,2,'c')}
 if(!a.w&&a.g==='soil'&&now()-a.placed>DAY){line(x+8,y+3,x+11,y+9,'c');line(x+11,y+9,x+9,y+13,'c');line(x+9,y+6,x+6,y+7,'c')}
 }else{
 alpha(.12,()=>rect(x,y,20,16,sand?'e':i%3?'t':'l'));
 for(let j=0;j<12;j++)rect(x+r(18),y+r(14),1+r(3),1,sand?(j%2?'e':'f'):j%3?base:wet?'t':'#83ad72')
 }
 }
 for(let [i,a] of tilesOf(t)){
 let [x,y]=tilePoint(i),r=rng(981+i*322);x-=10;y-=8;
 if(!a.g&&t.cells.some(b=>b.g||b.o)){
 for(let j of neighbors(i,t))if(t.cells[j].g){
 let d=tileCol[j]-tileCol[i],e=tileRow[j]-tileRow[i];for(let n=0;n<10;n++)rect(x+(d?d>0?17:0:r(17)),y+(e?e>0?13:0:r(13)),1+r(3),1+r(3),t.cells[j].g==='sand'?'f':t.cells[j].g==='gravel'&&t.stones?gravelInk(t)[0]:groundInk[t.cells[j].g][0])
 }
 if(!sand&&r(3)===0){for(let n=0;n<3;n++)line(x+9,y+9,x+6+n*3,y+7-r(4),n%2?'m':'j')}
 }
 if(build){alpha(.38,()=>{rect(x,y,20,1,'n');rect(x,y,1,16,'n')});rect(x+1,y+1,2,1,'u')}
 }
 for(let j=0;j<2;j++){alpha(.05,()=>{rect(l+j*2,top,w-j*4,h-j*3,'n')});}
 if(!sand){
 for(let j=0;j<floor(w/13);j++){let x=l+7+j*13;leaf(x,top+4,j%2?1:-1,6,'j','l');if(wet)spr('moss',x,top+1)}
 }
 if(whole)groundEdges(t,build,false)
 });
 whole?wetGlints(t,build):groundEdges(t,build);if(!build)trailArt(t);coverArt(t,l,top);
 for(let [i,a] of tilesOf(t))if(a.o){objectArt(t,i,a,mini);if(!build)agedArt(t,i,a)}
 if(!build){soilLifeArt(t,mini);naturalArt(t,c);matureArt(t);gardenArt(t);findArt(t)}
 if(t.egg&&!build)nestArt(t);
 if(t.brood&&!build)broodArt(t);
 if(clockPhase()==='Night'){
 if(lampLit(t))lampGlow(t,l,top,w,h);else alpha(.16,()=>rect(l,top,w,h,'#18224b'));
 for(let i=0;i<floor((w-6)/21);i++){let x=l+14+i*21+8*sin(T+i),y=top+16+(i*17)%(h-34)+10*sin(T*.6+i);
 alpha(.55+.4*sin(T*2+i),()=>{rect(x,y,2,2,'y');dot(x,y,'w')})}
 if(moonAtHome(t)&&!build)moonlight(l+(w-160)*.6,top);
 }
 if(fitted('moonvine')&&!build)for(let d of [-1,1])moonVine(l+(d<0?3:w-4),top+3,-d);
 if(!mini&&!watching&&!t.cells.some(a=>a.g||a.o)&&!build&&!t.pet&&!t.note&&!t.egg){
 frame(X-52,Y-13,104,25,'a','n','t');spr('shop',X-38,Y);txt('Choose ground',X+9,Y-4,'w');hit('Choose ground',l,top,w,h,()=>openShop('soil'));
 if(mayFlood(t)){frame(X-52,Y+15,104,25,'#26598a','n','s');spr('drop',X-38,Y+28);txt('Fill with water',X+9,Y+24,'w')}
 }
}
// Layers above the playable grid use stable tile seeds, never fresh randomness per frame.
// What the edges look like: every tile, and which way the sprouts lean. They lean a whole pixel at a time, so this changes a few times a second at most.
function edgeKey(t,build){
 if(build)return '';let sways=false,tiles=t.cells.map(a=>{let n=a.ref==null&&!a.o&&a.sprout>=1?min(4,floor(a.sprout)):0;if(n)sways=true;return (a.ref==null?a.o?'o':'':'r')+n}).join('');
 return tiles+(sways?[0,1,2,3].map(j=>[round(sin(T+j)),round(sin(T+j)+.5)]).join():'')
}
const dampTile=a=>a.ref==null&&!a.o&&a.w&&loamy(a);
function wetGlints(t,build){if(!build)for(let [i,a] of tilesOf(t))if(dampTile(a)){let [x,y]=tilePoint(i);rect(x+sin(T+i)*2-3,y,4,1,'u')}}
function groundEdges(t,build,glints=true){
 const types=a=>a.g?groundInk[a.g][loamy(a)&&a.w&&a.o!=='dish'&&a.o!=='pond'?1:0]:'',flecks={g:'f',c:'b',d:'e',e:'f',B:'C'};
 for(let [i,a] of tilesOf(t)){
 let [x,y]=tilePoint(i),r=rng(i*1717+201),fill=types(a);
 if(!build&&fill){
 for(let j of neighbors(i,t)){
 if(types(t.cells[j])===fill)continue;
 let d=tileCol[j]-tileCol[i],e=tileRow[j]-tileRow[i];
 for(let z=0;z<(d?16:20);z++){
 let len=r(4)+1,dx=d?(d>0?10: -9-len):z-10,dy=e?(e>0?8:-7-len):z-8;
 rect(x+dx,y+dy,d?len:1,e?len:1,fill);
 if(!r(3))dot(x+dx,y+dy,flecks[fill])
 }
 }}
 if(a.ref==null&&!a.o&&!build){
 if(!r(3)){let u=x-6+r(12),v=y-4+r(8);
 for(let j=0;j<3;j++){let b=u+r(6),z=v+r(3);oval(b,z,1,1,'#30212d58');rect(b-1,z-1,2,1,a.g==='sand'?'h':'C')}}
 if(a.sprout>=1){for(let j=0;j<min(4,floor(a.sprout));j++)spr('grass',x+r(12)-6+sin(T+j),y+r(7)-3,1,j%2)}
 if(a.w&&loamy(a)){alpha(.5,()=>oval(x,y+2,5,2,'b'));if(glints)rect(x+sin(T+i)*2-3,y,4,1,'u')}
 }
 }
}
function growEdges(t,h){
 for(let [i,a] of t.cells.entries()){
 if(!loamy(a)||a.o||a.ref!=null){delete a.sprout;continue}
 let near=neighbors(i,t).some(j=>t.cells[j].o==='grass'||t.cells[j].sprout>=3);
 a.sprout=near?min(4,(a.sprout||0)+h/(a.w?2:5)):max(0,(a.sprout||0)-h/12)
 }
}
function frontage(t,c,build){
 let sand=c.sand>=4,dense=c.green+c.moist,rand=rng(8480),{l,top,w,h}=area(t),big=large(t),half=w/2,base=top+h-1;
 if(t.water||build||(!c.soil&&!c.sand&&!c.gravel&&!c.bark&&!c.green))return;
 // Nothing here moves, so it is painted once for each look.
 let paint=()=>{
 // Roots hang below the last row, behind the front lip of glass.
 ctx.save();ctx.beginPath();ctx.rect(l-2,top,w+4,h+(big?18:10));ctx.clip();
 for(let dx=-half;dx<half;dx++){
 let v=base+round(sin(dx/8)+sin(dx/2.4)),a=t.cells[tileId(floor((dx+80)/20),big?8:7)],s=a.g==='sand'||!a.g&&sand,stony=a.g==='gravel';
 rect(X+dx,v,1,big?20:12,s?'e':stony?gritty(t,1,'A'):'b');rect(X+dx,v,1,rand(4)+2,s?'f':stony?gritty(t,0,'B'):'c');
 rect(X+dx,v-1,1,2,s?'g':stony?gritty(t,2,'C'):dense>2?'j':'d');if(!rand(3))dot(X+dx,v+rand(6)+1,s?'h':'d')
 }
 for(let i=0;i<w*.119;i++){
 let u=X+rand(w-6)-half+3,v=base-1;
 if(!sand){let d=rand(2)?1:-1;line(u,v,u+3*d,v+5,'e');line(u+3*d,v+5,u+d,v+8,'d');line(u+d,v+2,u-d*2,v+5,'d')}
 if(!sand&&dense>2){spr('moss',u,v-1);if(i%5===0)bloom(u,v-5,i%2?'i':'h')}
 else oval(u,v+2,rand(2)+1,1,sand?'f':'c')
 }
 for(let d of [-1,1]){
 let x=X+(half-2)*d;
 for(let n=0;n<floor(h/21);n++){let v=top+14+n*20+rand(9);
 if(sand){oval(x,v,3,2,'e');oval(x-d,v-1,2,1,'h')}
 else if(dense){spr('moss',x,v);leaf(x,v,-d,5+rand(5),'j','l');if(n%3===1)bloom(x-d*5,v-4,n===1?'w':'g')}
 }
 if(!sand&&dense>3){fern(x,base-4,5,55+d);if(c.moist>1)mushroom(x-5*d,base-2)}
 }
 ctx.restore()
 };
 if(!joins())return paint();
 let row=[];for(let dx=-half;dx<half;dx+=10)row.push(t.cells[tileId(floor((dx+80)/20),big?8:7)]?.g||'-');
 still(t,'front',[row,t.stones||'',sand,min(4,dense),c.moist>1,X%2].join(),l-2,top,w+4,h+(big?18:10),paint)
}
function underGlass(t,c,build){
 if(build||t.water)return;let {l,top:v,w,h}=area(t);glassMist(t,c);
 for(let j=0;j<2;j++)alpha(.21,()=>{line(l+3+j*5,v+17,l+12+j*5,v+2,'w',2);line(l+w-13+j*4,v+h-12,l+w-6+j*4,v+h-24,'w')});
 if(c.moist>=2)for(let i=0;i<min(13,2*c.moist);i++){
 let f=(T*(.032+.014*(i%3))+.271*i)%1,x=l+5+(i*47)%(w-12),y=v+3+f*f*(h-14);
 alpha(.58*(1-f*f),()=>{rect(x,y-4,1,5,'x');oval(x,y,1,2,'q');dot(x,y-1,'w')})
 }
}
function pondLife(x,y,a,i){
 if(!a.w)return;
 for(let j=0;j<3;j++){
 let f=(T*.45+j*.33+i*.16)%1,u=x+1+j*8,v=y+15-f*(12-(6-a.w)*2);
 alpha(.64,()=>{if(f<.78){oval(u,v,1,1,'q');dot(u,v-1,'w')}else{let n=round((f-.78)*21);rect(u-n,v,n*2+1,1,'x')}})
 }
 for(let j=0;j<3;j++)alpha(.34,()=>line(x+9+j*3,y+5+2*(6-a.w),x+12+j*3,y+1+2*(6-a.w),'w'));
 for(let d of [-1,1]){spr('moss',x+10+d*15,y+17);leaf(x+10+d*15,y+18,-d,5,'l','m')}
}
function vitrine(t,c){
 let sand=c.sand>=4&&!c.moist,{l,top:base,w,z}=area(t);
 ctx.save();ctx.beginPath();ctx.rect(l,base-z,w,z);ctx.clip();
 if(sand){
 rect(l,base-z,w,z,'h');
 for(let i=0;i<w/11+1;i++){oval(l+i*11,base,18,round(10+6*sin(i*1.8)),'f');oval(l+i*11,base,12,round(5+4*sin(i*2)),'e')}
 for(let i=0;i<floor(w/32);i++)spr('rock',l+13+i*32,base-1,1,i%2,{C:'f',B:'e',A:'d'})
 }else if(c.green>1||c.moist>1){
 still(t,'trees','',l,base-z,w,z,()=>{
 for(let i=0;i<w/17;i++){let x=l+2+i*17;grove(x,base+2,8,119+i);if(i%3===1)vine(x,base-z,min(z-3,9+i),i+3)}
 for(let i=0;i<floor(w/40);i++){fern(l+13+i*39,base+6,5,422+i)}
 });
 for(let i=0;i<floor(w/40);i++)bloom(l+13+i*39+sin(T+i),base-7,i%2?'h':'w')
 }
 tankScape(l,base-z,w,z);
 if(clockPhase()==='Night')alpha(.39,()=>rect(l,base-z,w,z,'z'));
 ctx.restore()
}
// Living details never consume inventory, obstruct placement or alter attraction recipes.
function wornRoute(t,from,to,weight){
 if(!isTile(from)||!isTile(to))return;
 let x=tileCol[from],y=tileRow[from],dx=tileCol[to]-x,dy=tileRow[to]-y,n=max(1,abs(dx),abs(dy));
 for(let j=0;j<=n;j++){
 let a=t.cells[tileId(round(x+j*dx/n),round(y+j*dy/n))];
 if(a?.g&&a.ref==null&&a.o!=='pond')a.trail=min(12,(a.trail||0)+weight)
 }
}
function succession(t,c,at,end,h,sleep){
 let p=t.pet,hr=floor(end/HR),hour=hr!==floor(at/HR);
 if(p){
 if(!isTile(p.nest))routine(t,p);
 if(sleep)p.restHours=(p.restHours||0)+h;
 else if(hour){
 // Use the same favourite stops when estimating footfall while a tank is out of view.
 let prev=memoryStop(t,p,hr-1,at),next=memoryStop(t,p,hr,end);
 if(!isTile(prev))prev=p.nest;
 if(!isTile(next))next=(p.seed+hr*17)%t.cells.length;
 if(!t.water)wornRoute(t,prev,next,profileOf(p.kind).mode==='fly'?.25:1);
 p.visits=(p.visits||0)+1
 }
 }
 if(t.water)return;
 let wild=t.cells.some(a=>a.wild>=24);
 for(let [i,a] of t.cells.entries()){
 if(a.trail)a.trail=max(0,a.trail-h/24);
 if(a.ref!=null||a.o==='pond'||a.o==='dish')continue;
 let soil=loamy(a),empty=soil&&!a.o;
 if(!soil&&!a.o)continue;
 let near=neighbors(i,t).map(j=>t.cells[j]),wet=!!a.w||near.some(b=>b.w)||c.moist>=5;
 if(a.o==='rock'){
 let shade=near.some(b=>b.o==='moss'||b.mossAge>=16);
 a.mossAge=clamp((a.mossAge||0)+h*(wet||shade?shade?1.6:1:-.18),0,72)
 }
 if(empty||['leaves','log','twigs'].includes(a.o)){
 a.caps=clamp((a.caps||0)+h*(wet&&c.warm<6?1:-.55),0,42)
 }
 if(a.o==='flower'||a.o==='lily')a.bud=min(96,(a.bud||0)+h*(wet||a.fed>end?1.6:1));
 if(empty){
 let source=near.some(b=>['flower','lily','log','leaves','twigs'].includes(b.o));
 a.litter=clamp((a.litter||0)+h*(source?1:-.5),0,48);
 // A volunteer wildflower needs a mature bed and one clear patch of ground.
 if(!wild&&c.green>=3&&wet)a.wild=min(23.9,(a.wild||0)+h);
 if(!wild&&hour&&a.wild>=18&&c.green>=3&&wet&&p&&end-p.born>=2*DAY&&((i*17+hr+p.seed)%97===0)){
 historyEvent(t,end,'flower','A wildflower opened at '+tileName(t,i)+'.');a.wild=24;wild=true;memory(t,5,end,'A little purple flower appeared near '+tileName(t,i)+'. Nobody planted it!',i)
 }
 if(a.wild>=24)a.wild=min(50,a.wild+h)
 }
 }
}
function trailArt(t){
 for(let [i,a] of tilesOf(t)){
 if(!a.g||!(a.trail>=1.5)||a.ref!=null||a.o==='pond')continue;
 let [x,y]=tilePoint(i),sand=a.g==='sand';
 alpha(min(.69,a.trail/11),()=>{
 oval(x,y,6,4,sand?'e':'f');
 for(let j of neighbors(i,t))if(t.cells[j].trail>=1.5&&j>i){
 let [u,v]=tilePoint(j);
 for(let n=0;n<7;n++)oval(x+(u-x)*n/7,y+(v-y)*n/7+sin(n+i),4,3,sand?'e':'f')
 }
 });
 for(let j=0;j<min(4,floor(a.trail));j++)rect(x-4+j*3,y+(j%2?1:-1),2,1,sand?'d':'c')
 }
}
function naturalArt(t,c){
 let insects=0,clusters=0,night=clockPhase()==='Night';
 for(let [i,a] of tilesOf(t)){
 if(a.ref!=null)continue;
 let [x,y]=tilePoint(i),r=rng(951+i*73);
 if(a.o==='rock'&&a.mossAge>=6){
 for(let j=0;j<min(9,1+floor(a.mossAge/6));j++){
 let u=x-7+r(14),v=y-r(6)-1;oval(u,v,3,2,'j');oval(u,v-1,2,1,'l');dot(u-1,v-2,'m')
 }}
 if(!a.o&&loamy(a)&&a.litter>=6){
 for(let j=0;j<min(4,floor(a.litter/6));j++)leaf(x-4+r(9),y+4-r(7),j%2?1:-1,5,j%2?'c':'e','f')
 }
 if(!a.o&&loamy(a)&&a.wild>=24){
 let h=min(15,6+floor(a.wild-24)),u=x+round(sin(T+i)*2);
 line(x,y+3,u,y-h,'j',2);leaf(x,y,-1,8,'j','m');leaf(x,y-4,1,6,'l','y');
 if(h>=11){alpha(.22,()=>oval(u,y-h,9,9,'#c290ff'));bloom(u,y-h,'#8852bc',2);bloom(u,y-h-1,'#e4c2ff');dot(u,y-h,'w')}
 else oval(u,y-h,2,3,'#bf93e5')
 }else if((!a.o&&loamy(a)||['log','twigs','leaves'].includes(a.o))&&a.caps>=10+i%9&&((i*7)%11===0||a.o)&&clusters++<4){
 let n=min(2,1+floor((a.caps-10)/14));
 for(let j=0;j<n;j++){
 let u=x-5+j*5,v=y+4-(j%2)*3;rect(u-1,v-5,3,6,'h');oval(u,v-5,4,2,'b');oval(u,v-6,3,2,j%2?'f':'o');rect(u-1,v-7,2,1,'w')
 }}
 if(a.o==='flower'||a.o==='lily'||a.o==='grass'||a.o==='moss'||a.wild>=24){
 if(insects++<4){
 let u=clamp(x+sin(T*1.3+i)*10+cos(T*3+i)*3,X-76,X+76),v=max(Y-66,y-14+cos(T*2+i)*5);
 if(night){alpha(.35+.27*sin(T*2+i),()=>oval(u,v,3,3,'y'));dot(u,v,'w')}
 else{rect(u-1,v,3,1,'k');rect(u-2,v-1,2,1,'w');rect(u+1,v-1,2,1,'x')}
 }
 if(a.bud>=8||a.o==='grass'&&a.growth>16){
 let f=(T*.115+i*.21)%1;
 if(f<.64){let u=x+sin(f*15+i)*6,v=y-14+f*28;rect(u,v,3,2,a.bud?'i':'m');dot(u+2,v,'g')}
 }
 }
 }
}
function matureArt(t){
 let stage=gardenStage(t);if(!stage)return;
 let desert=stats(t).sand>=4;
 for(let [i,a] of t.cells.entries()){
 let [x,y]=tilePoint(i),d=i%2?1:-1;
 if(['log','twigs','rock'].includes(a.o)&&now()-a.at>=6*HR&&!ageStep(a)&&!(a.grey>=24)){
 for(let j=0;j<stage;j++){
 let u=x+d*(j*4-4),v=y-1-(i+j*3)%4;
 rect(u,v,3,1,desert?'f':'j');dot(u+1,v-1,desert?'g':'l')
 }}
 if(leafy(a)&&a.vigour>=50&&a.w!==2){
 leaf(x,y+4,d,3+stage*2,'j','l');
 if(stage>=2)leaf(x,y+4,-d,6,'l','m');
 if(stage===3&&(i%2||a.o==='flower'))bloom(x-6*d,y-2,'g')
 }
 if(stage>=2&&!a.o&&a.ref==null&&a.g==='sand'&&i%3===0){
 for(let j=0;j<stage;j++)line(x-6+j*3,y+4,x-8+j*4,y-1-j,'e')
 }
 if(stage===3&&!a.o&&a.ref==null&&loamy(a)&&a.w===1&&i%3===1)fern(x,y+4,3,181+i)
 }
}
