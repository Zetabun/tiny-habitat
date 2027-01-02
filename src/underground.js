// Life under the ground: who sleeps in a burrow, the mound it leaves on top, and the side view below.
// A burrow follows from the ground laid in the tank, so it needs no care and pays nothing. How it grows, and what turns up, is in buried.js.
// Only kinds that really dig are listed, by idOf, so a web-spinning spider or a wall lizard is not. always: it never sleeps on top.
// lay is what to add when there is too little ground. The words come from the sources in docs/SOURCES.md.
const DIG=3,burrowers={
 Earthworm:{always:true,lay:'soil',home:'A deep burrow',fact:'Its burrow can go down for a metre or more, and may be used for years.'},
 Spider:{always:true,lay:'sand',home:'A silk burrow',fact:'It lines a burrow about 10 cm deep with silk, and gives it a small silk roof.'},
 Cricket:{lay:'soil',home:'A burrow with a stage',fact:'The male digs a burrow, then sings from a small platform at its door.'},
 'Field mouse':{lay:'soil',home:'A nest and a larder',fact:'Tunnels join its nest to stores of food. Later families move in and dig more.'},
 Toad:{lay:'soil',home:'A snug hollow',fact:'It rests by day in a shallow burrow, or under logs and leaves.'},
 'Sand lizard':{lay:'sand',home:'A sandy tunnel',fact:'It digs burrows in sand, to sleep in at night and to rest in all winter.'},
 'Stag beetle':{lay:'soil',home:'A chamber in the earth',fact:'The grub builds a cocoon in the soil. The new beetle waits in it all winter.'},
 'Slow worm':{lay:'soil',home:'A warm, dark run',fact:'Its smooth scales help it push through loose earth, forwards or back.'},
 Jerboa:{always:true,lay:'sand',home:'A spiral burrow',fact:'It digs its burrow down in a spiral, more than a metre deep.'},
 'Ember drake':{lay:'sand',home:'A barrow of gold',fact:'In the old poem Beowulf, the dragon sleeps on its gold inside a barrow.'}
};
const burrowOf=t=>t&&!t.water&&t.pet?burrowers[idOf(t.pet)]:null;
const looseGround=t=>t.cells.flatMap((a,i)=>a.g==='soil'||a.g==='coir'||a.g==='sand'?[i]:[]);
const canDig=t=>!!burrowOf(t)&&looseGround(t).length>=DIG;
// Each sleep has a number that does not change before it ends, though a night runs past midnight.
function sleepNo(p,n){let d=new Date(n-(profileOf(p.kind).nocturnal?0:12*HR));return round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DAY)}
// Those with other places to sleep choose anew each time: below a little more often than not, and never the same for long.
function picksOn(t,no){
 let p=t.mate&&t.mate.seed<t.pet.seed?t.mate:t.pet;
 return !!burrowers[idOf(p)]?.always||((p.seed%997)*.137+no*.618034)%1<.6
}
const picksBelow=(t,n=now())=>picksOn(t,sleepNo(t.pet,n));
const sleepsBelow=(t,n=now())=>introOpen('below')&&canDig(t)&&picksBelow(t,n);
// Ready once somebody would be down there right now, so the page can show it.
const belowReady=()=>{let t=tank(),p=t?.pet;return !!p?.name&&settledIn()&&sleepAt(p,now())&&canDig(t)&&picksBelow(t)};
// The entrance is on open ground, as near as can be to where it likes to sleep.
function moundTile(t){
 let nest=t.pet.nest??35;let far=i=>Math.hypot(tileCol[i]-tileCol[nest],tileRow[i]-tileRow[nest])+(t.cells[i].o||t.cells[i].ref!=null?40:0)+(t.displays?.some(d=>d.i===i)?20:0);
 let door=t.apart&&canDig(t.host)?moundTile(t.host):-1;if(door>=0){let f=far;far=i=>f(i)+max(0,5-Math.hypot(tileCol[i]-tileCol[door],tileRow[i]-tileRow[door]))*12}
 return looseGround(t).reduce((a,i)=>far(i)<far(a)?i:a)
}
// A neighbour digs, or does not, as its own kind would.
const digHome=t=>t.apart?t:t.host||t;
// Called by motion for everyone. Pictures and games still find a sleeper on top.
function tuckIn(t,m){
 let h=digHome(t);if(!m.sleep||picturing||game||!sleepsBelow(h))return m;
 let [x,y]=residentPoint(h,moundTile(h));return {...m,x:round(x),y:round(y),lift:0,duo:null,under:true}
}
const sandyAt=(t,i)=>t.cells[i]?.g==='sand';
// ---- The mound: a heap of fresh earth with a door, and a small sign with whoever sleeps there.
function moundArt(x,y,sandy,s=1){
 let [a,b,c]=sandy?['#8a5a38','f','h']:['#3a2230','c','d'];
 oval(x,y+4,round(12*s),round(4*s),'#12232e64');oval(x,y+1,round(11*s),round(6*s),a);oval(x,y,round(10*s),round(5*s),b);oval(x-1,y-2,round(7*s),round(2*s),c);
 oval(x,y+2,round(5*s),round(3*s),'k');rect(x-round(3*s),y+3,round(6*s),1,a);
 let r=rng(97);for(let i=0;i<9*s;i++)dot(x-round(12*s)+r(round(24*s)),y+r(round(6*s))+1,i%2?b:c)
}
function underArt(t,m){
 let h=digHome(t),{x,y}=m,A=area(h);if(h!==t&&motion(h).under)return [x,y];
 moundArt(x,y,sandyAt(h,moundTile(h)));
 let u=x>A.l+A.w-34?x-19:x+19,v=y-9,p=t.pet;
 rect(u-1,v+7,2,10,'k');rect(u,v+7,1,9,'d');frame(u-10,v-9,20,17,'w','c','h',2);
 ctx.save();ctx.beginPath();ctx.rect(u-8,v-7,16,13);ctx.clip();petSprite(p,u,v,1,false,{},true);ctx.restore();
 if(h.breakfast)spr('food',x+(u>x?-16:16),y);
 if(!watching)for(let j=0;j<2;j++)txt('z',x-4+j*6,y-14-j*7+sin(T+j),'w');
 return [x,y]
}
// ---- Going down and up again. belowTank is the tank whose ground is on show.
let belowTank=null,digging=null,picturing=false;
const belowNow=t=>!!t&&belowTank===t&&!tool&&!game&&!watching&&introOpen('below')&&canDig(t);
function goBelow(t,down=true){
 let image=document.createElement('canvas');image.width=W*grain;image.height=H*grain;image.getContext('2d').drawImage(canvas,0,0);
 digging={at:T,way:down?1:-1,image};belowTank=down?t:null;finger=null;reaction=null;closeUp=false;fx(down?'leaves':'tap');dismiss()
}
// The old view slides off as the new one comes in, up or down.
function digSlide(){
 if(!digging)return;let f=clamp((T-digging.at)/.42,0,1);if(calmOn()||f>=1||f<0){digging=null;return}
 let q=(1-f)**3,z=depth(),x=X-80,y=Y-69-z,h=138+z,a=document.createElement('canvas');a.width=canvas.width;a.height=canvas.height;a.getContext('2d').drawImage(canvas,0,0);
 ctx.save();ctx.beginPath();ctx.rect(x,y,160,h);ctx.clip();ctx.drawImage(a,0,round(digging.way*q*h),W,H);ctx.drawImage(digging.image,0,round(-digging.way*(1-q)*h),W,H);ctx.restore()
}
function belowButton(t){
 if(tool||watching||game||!introOpen('below')||!canDig(t))return;
 let on=belowNow(t);btn(on?'Above':'Below',X+42,Y+39,36,18,()=>goBelow(t,!on),on?'gold':'dark');if(!on&&digWaits(t))callMark(X+76,Y+32)
}
// ---- The slice of ground, as seen through the side of the glass.
const groundCut={soil:['#6d3f38','#7f4b3d','#59332f'],coir:['#7d4a33','#925a3a','#653a2c'],sand:['#c79058','#d9a868','#a87443'],hard:['#6b554b','#7d675a','#574239']};
// What the ground is made of under each column of tiles, front to back.
function groundUnder(t){
 let n=t.cells.length>64?12:8;
 return Array.from({length:n},(_,c)=>{
  let list=t.cells.map((a,i)=>[a,i]).filter(([,i])=>tileCol[i]===c),count={};for(let [a] of list){let k=groundCut[a.g]?a.g:'hard';count[k]=(count[k]||0)+(k==='hard'?1:2.5)}
  return {g:keys(count).sort((a,b)=>count[b]-count[a])[0]||'hard',wet:list.reduce((s,[a])=>s+min(3,a.o==='pond'?0:a.w||0),0)/list.length,
   stones:list.filter(([a])=>a.g==='gravel'||a.o==='rock'||a.o==='slab').length,pond:list.some(([a])=>a.o==='pond'),full:list.some(([a])=>a.o==='pond'&&a.w>=6),
   roots:list.filter(([a])=>rooty.has(a.o)||a.turf).length}
 })
}
const rooty=new Set(['grass','flower','moss','fern','heather','reeds','clover','thyme','sage','lily','nettle','parsley','cotton','ivy','moonDaisy','wildBerry','teasel','branch','stump','hazel','honeysuckle','bluebell']);
const belowBox=()=>{let z=depth();return {l:X-80,r:X+80,top:Y-69-z,h:138+z,gy:Y-69-z+31}};
// How big the sleepers are, so that their room always fits them.
function sleepers(t){return [t.pet,t.mate,t.young].filter(Boolean).map(p=>{let s=p===t.young?1:petScale(p),q=sprites[idOf(p)];return {p,s,w:ceil2(q[0].length*s),h:ceil2(q.length*s)}})}
const ceil2=n=>Math.ceil(n/2)*2;
// Where the door, the bends and the bedroom of this tank's burrow are.
function burrowPlan(t){
 let B=belowBox(),n=t.cells.length>64?12:8,k=idOf(t.pet),folk=sleepers(t),i=moundTile(t),long=k==='Earthworm',deepest=B.gy+B.h-31;
 // Some dig more tunnels as time goes by. The rest make the one they have deeper and roomier.
 let s=denStage(t),web=long||k==='Field mouse'||k==='Ember drake',w=folk.reduce((s,a)=>s+a.w-5,5),rx=clamp(round(w/2)+7+(web?0:s),17,54),ry=clamp(round(max(...folk.map(a=>a.h))/2)+5+(web?0:s>>1),11,24);
 let door=clamp(round(B.l+(tileCol[i]+.5)*160/n),B.l+16,B.r-16),shallow=(k==='Toad'?.36:k==='Cricket'?.44:.56)+(web?0:s*.03),cy=clamp(round(B.gy+(B.h-31)*shallow),B.gy+ry+13,deepest-ry-33);
 let side=door>X?-1:1,cx=k==='Spider'?clamp(door,B.l+rx+6,B.r-rx-6):clamp(door+side*(k==='Toad'?12:30),B.l+rx+6,B.r-rx-6),path;
 if(long)path=[[door,B.gy],[door+side*7,B.gy+17],[door-side*2,B.gy+34],[cx,cy]];
 else if(k==='Spider')path=[[door,B.gy],[door,B.gy+20],[cx,cy]];
 else if(k==='Sand lizard')path=[[door,B.gy],[door-side*9,B.gy+13],[door+side*6,B.gy+24],[cx,cy]];
 else path=[[door,B.gy],[door+side*6,B.gy+14],[cx,cy]];
 let larder=k==='Field mouse'?[clamp(cx+side*(rx+18),B.l+16,B.r-16),clamp(cy-14,B.gy+18,deepest)]:null;
 let {l,r,gy}=B,wide=long?4:k==='Field mouse'?6:k==='Spider'?6:7,fit=x=>round(clamp(x,l+15,r-15)),more=[],rooms=[],doors=[];
 if(long)more.push([[cx,cy],[cx+side*4,cy+16],[cx-side*8,deepest-6]],[[door-side*2,gy+34],[clamp(door-side*24,l+8,r-8),gy+44],[clamp(door-side*34,l+8,r-8),gy+62]]);
 if(larder){let u=clamp(larder[0]+side*5,l+18,r-18);more.push([[cx,cy-2],larder],[larder,[u,gy]]);doors.push(u)}
 if(web){
  let out=long?side:-side,q=path[1],a=[fit(q[0]+out*30),q[1]+9],e=long?side:-side,c=[fit(cx+e*(rx+27)),cy+(long?-6:3)];
  if(s>0)more.push([q,[round((q[0]+a[0])/2),q[1]+8],a]);if(s>1)rooms.push([...a,10,7]);
  if(s>2)more.push([[cx+e*round(rx/2),cy+2],[round((cx+c[0])/2),cy+6],c]);if(s>3)rooms.push([...c,11,8]);
  if(s>4){let u=clamp(a[0]+out*3,l+18,r-18);if(abs(u-door)>31&&doors.every(d=>abs(d-u)>31)){more.push([a,[u,gy]]);doors.push(u)}}
 }
 let b={...B,k,s,folk,door,side,cx,cy,rx,ry,path,more,rooms,doors,larder,deepest,sandy:sandyAt(t,i),wide};if(digWaits(t))b.find=findSpot(b,t.den.find);return b
}
// Where a find lies: in the earth close to the burrow, clear of its tunnels, the caption and the button.
function findSpot(b,id){
 let cut=[],best=null;for(let a of [b.path,...b.more])for(let j=1;j<a.length;j++)for(let q=0;q<=8;q++)cut.push([a[j-1][0]+(a[j][0]-a[j-1][0])*q/8,a[j-1][1]+(a[j][1]-a[j-1][1])*q/8,b.wide]);
 let holes=[[b.cx,b.cy,b.rx,b.ry],[b.cx+13,b.cy-b.ry-9,9,9],...b.rooms,...b.larder?[[...b.larder,11,8]]:[]],gap=(x,y)=>min(...cut.map(([u,v,r])=>Math.hypot(u-x,v-y)-r),...holes.map(([u,v,p,q])=>Math.hypot(max(0,abs(u-x)-p*.8),max(0,abs(v-y)-q*.8))));
 for(let y=b.gy+20;y<=b.deepest-42;y+=4)for(let x=b.l+15;x<=b.r-15;x+=5){let g=gap(x,y),far=abs(g-14)+Math.hypot(x-b.cx,(y-b.cy)*1.4)*.12;if(g>=12&&(!best||far<best.far))best={id,x,y,far}}
 return best
}
function bore(path,r,c){for(let j=1;j<path.length;j++){let [a,b]=path[j-1],[u,v]=path[j],n=max(1,Math.ceil(Math.hypot(u-a,v-b)/2));for(let q=0;q<=n;q++)oval(round(a+(u-a)*q/n),round(b+(v-b)*q/n),r,r,c)}}
function groundArt(t,B,cols){
 let {l,r,top,h,gy}=B,cw=160/cols.length,R=rng(t.pet.seed%9973+11);
 rect(l,top,160,31,'u');for(let a=0;a<166;a+=9){oval(l+a,gy-3,11,round(11+sin(a/6)*3),'t');oval(l+a,gy+1,11,round(6+sin(a/8)*2),'a')}
 for(let y=gy;y<top+h;y+=3){
  let f=(y-gy)/(h-31),was=0,k=null;
  for(let x=0;x<=160;x+=2){let c=x>=160?null:groundCut[cols[clamp(floor((x+sin(y*.21+x*.03)*4+sin(y*.07)*3)/cw),0,cols.length-1)].g];if(c!==k){if(k)rect(l+was,y,x-was,3,k[0]);was=x;k=c}}
  if(f>.3)alpha(f>.72?.3:.15,()=>rect(l,y,160,3,'k'))
 }
 for(let j=0;j<230;j++){let x=R(158),y=gy+4+R(h-37),c=groundCut[cols[floor(x/cw)].g];rect(l+x,y,1+R(3),1,c[1+R(2)])}
 // Darker, glistening earth where it has been watered.
 cols.forEach((c,i)=>{if(c.wet>.35)for(let j=0;j<4+c.wet*5;j++){let x=l+i*cw+R(cw-2),y=gy+4+R(18+c.wet*18);alpha(.3,()=>oval(round(x),y,4,2,'k'));if(j%2)dot(round(x),y,'q')}});
 cols.forEach((c,i)=>{for(let j=0;j<min(5,1+c.stones*2);j++){let x=round(l+i*cw+3+R(cw-6)),y=gy+13+R(h-52),q=2+R(3);oval(x,y,q+1,q,'k');oval(x,y,q,q-1,'B');rect(x-q+1,y-q+1,q,1,'C')}});
 // Grass on top of earth, bare grains on top of sand.
 for(let x=0;x<160;x++){let g=cols[min(cols.length-1,floor(x/cw))].g,d=round(1.5+sin(x*.5)*1.2+R(2));rect(l+x,gy-1,1,d+1,g==='sand'?'h':g==='hard'?'t':'l');if(g!=='sand'&&x%3===0)rect(l+x,gy-3-R(3),1,3,x%2?'m':'j')}
 cols.forEach((c,i)=>{
  if(c.pond){let x=round(l+(i+.5)*cw);oval(x,gy,round(cw*.62),12,'k');oval(x,gy,round(cw*.62)-1,11,c.full?'z':'#4a4a5a');if(c.full)oval(x,gy-1,round(cw*.62)-3,7,'s')}
 });
 if(cols.some(c=>c.pond))rect(l,gy-13,160,12,'a');cols.forEach((c,i)=>{if(c.pond&&c.full)rect(round(l+(i+.5)*cw-cw*.5),gy-1,round(cw),1,'x')});
 // Roots hang below whatever is planted.
 cols.forEach((c,i)=>{for(let j=0;j<min(4,c.roots);j++){let x=l+(i+.25+j*.2)*cw,y=gy+3,n=12+R(10)+c.roots*2;for(let q=0;q<n;q++){let u=round(x+sin(q*.35+j*2+i)*2);dot(u,y+q,q>n*.6?'#a9795c':'H');if(q%5===3)for(let e=1;e<4;e++)dot(u+(q%2?e:-e),y+q+e,'#a9795c')}}})
}
// Fresh earth thrown up on both sides of a door.
function doorArt(x,gy,w,sandy){
 let [a,c,d]=sandy?['#8a5a38','f','h']:['#3a2230','c','d'];
 for(let s of [-1,1]){oval(x+s*(w+4),gy,6,4,a);oval(x+s*(w+4),gy,5,3,c);rect(x+s*(w+4)-3,gy-3,4,1,d)}
}
function burrowArt(t,b){
 let {door,side,cx,cy,rx,ry,path,gy,k,larder,l}=b,R=rng(t.pet.seed%991+5),edge=b.sandy?'#8f5f3a':'#432a30',lit=b.sandy?'#ebc084':'#9a6450',hole=b.sandy?'#4a2e36':'#271823';
 let silk=k==='Spider';
 let shapes=(e,c)=>{bore(path,b.wide+e,c);for(let a of b.more)bore(a,max(3,b.wide-1)+e,c);for(let [x,y,p,q] of b.rooms)oval(x,y,p+e,q+e,c);if(b.find)oval(b.find.x,b.find.y,10+e,9+e,c);oval(cx,cy,rx+e,ry+e,c);if(larder)oval(larder[0],larder[1],11+e,8+e,c)};
 // Nothing is dug above the ground. A paler back wall lets a dark critter stand out.
 clipTo(l,gy,160,b.h,()=>{shapes(2,edge);ctx.save();ctx.translate?.(0,1);shapes(1,silk?'D':lit);ctx.restore();shapes(0,hole);let back=b.sandy?'#6d4742':'#40293a';oval(cx,cy,rx-3,ry-3,back);for(let [x,y,p,q] of b.rooms)oval(x,y,p-3,q-3,back);if(b.find)oval(b.find.x,b.find.y,9,8,b.sandy?'#8a5f50':'#5c4152')});
 if(!silk)doorArt(door,gy,b.wide,b.sandy);for(let x of b.doors)doorArt(x,gy,b.wide-1,b.sandy);
 // The floor of the bedroom.
 let low=cy+ry-3;
 if(silk){alpha(.75,()=>{for(let j=0;j<26;j++){let q=j/26*Math.PI*2,u=round(cx+cos(q)*(rx-2)),v=round(cy+sin(q)*(ry-2));line(u,v,round(cx+cos(q+.5)*(rx-1)),round(cy+sin(q+.5)*(ry-1)),j%2?'w':'C')}});for(let q=4;q<30;q+=5)alpha(.6,()=>{rect(path[1][0]-5,gy+q,3,1,'w');rect(path[1][0]+3,gy+q+2,3,1,'w')})}
 else if(k==='Field mouse'){for(let j=0;j<rx*3;j++){let u=cx-rx+5+R(2*rx-10),v=low-4+R(6);line(u,v,u+3+R(3),v-1+R(3),['g','f','m','h'][R(4)])}for(let j=0;j<14;j++){let u=larder[0]-8+R(15),v=larder[1]+5-floor(R(9)*(1-abs(u-larder[0])/11));oval(u,v,2,1,'k');rect(u-1,v-1,2,2,j%3?'d':'f')}}
 else if(k==='Ember drake'){for(let j=0;j<rx*2;j++){let u=cx-rx+6+R(2*rx-12),v=low-R(5);rect(u,v,3,2,'d');rect(u,v,2,1,j%3?'g':'h')}for(let d of [-1,1])for(let j=0;j<3;j++){let u=cx+d*(rx-1),v=cy-8+j*7;frame(u-4,v,8,7,'B','k','C',1)}}
 else if(k!=='Earthworm')for(let j=0;j<rx;j++){let u=cx-rx+6+R(2*rx-12);rect(u,low-R(3),2,1,R(2)?edge:lit)}
 // The door: a stage for the cricket, a silk roof with trip threads for the spider, a leaf for the worm.
 if(k==='Cricket'){oval(door-side*11,gy,11,3,'c');oval(door-side*11,gy-1,10,2,'e')}
 if(silk){for(let d of [-1,1])for(let j=0;j<3;j++)line(door+d*4,gy-2,door+d*(12+j*5),gy-1-j%2,'w');oval(door,gy-4,9,3,'k');oval(door,gy-5,8,2,'D');dot(door-3,gy-6,'j');dot(door+2,gy-5,'c')}
 if(k==='Earthworm'){for(let j=0;j<5;j++)oval(door+side*(6+j*2),gy-1-j%2*2,2,1,j%2?'c':'d');leaf(door-3,gy-6,1,7,'c','e');leaf(door+1,gy-2,-1,6,'b','d')}
}
const burrowKey=(t,b)=>[b.k,b.door,b.cx,b.cy,b.rx,b.ry,b.h,b.sandy,b.s,b.find?.id,t.pet.seed,t.cells.map(a=>(a.g||'-')[0]+min(3,a.w||0)+(a.o||'')+(a.turf||'')).join()].join();
// One line that says where they are.
function belowNote(t){
 let who=tankName(t,64),many=!!t.mate,low=motion(t,false);
 return low.under?who+(many?' are':' is')+' asleep':low.sleep?'Sleeping above '+(profileOf(t.pet.kind).nocturnal?'today':'tonight'):who+(many?' are':' is')+' up above'
}
function belowView(t){
 let b=burrowPlan(t),cols=groundUnder(t),{l,r,top,h,gy,cx,cy,ry}=b,m=motion(t,false),n=cols.length;
 ctx.save();ctx.beginPath();ctx.rect(l,top,160,h);ctx.clip();
 still(t,'below',burrowKey(t,b),l,top,160,h,()=>{
  groundArt(t,b,cols);for(let i of sidePlants(t,9)){let k=t.cells[i].o,q=sprites[k],u=clamp(round(l+(tileCol[i]+.5)*160/n)+(tileRow[i]*7%5-2)*4,l+q[0].length/2,r-q[0].length/2);if(k!=='burrow'&&(abs(u-b.door)>13||b.k==='Earthworm')&&b.doors.every(d=>abs(u-d)>13))spr(k,u,gy-floor(q.length/2)+1)}
  burrowArt(t,b)
 });
 // The sky dims with the hour, as it does over the tank. Down in the earth it is always the same.
 {let q=clockPhase();if(q!=='Day')alpha(q==='Night'?.5:.2,()=>rect(l,top,160,gy-top,q==='Night'?'#101336':q==='Dawn'?'#f3a095':'#f3773b'))}
 hit('Look at the burrow',l,top,160,h,()=>show('burrow'),'glass');
 if(b.find){let {x,y,id}=b.find;spr(id,x,y);if(!calmOn())for(let j=0;j<3;j++)if(sin(T*2.2+j*2.1)>.5){let u=x+[-9,9,4][j],v=y+[-5,-2,-10][j];rect(u,v-1,1,3,'w');rect(u-1,v,3,1,'w')}hit('Something in the ground',x-13,y-13,26,26,()=>takeDig(t),'gem')}
 if(m.under){
  let w=b.folk.reduce((s,a)=>s+a.w-5,5),u=cx-w/2;
  // Curled up side by side, each breathing in its own time.
  for(let a of b.folk){
   let x=round(u+a.w/2),y=round(cy+ry-5-a.h/2+sin(T*1.6+a.p.seed%7)*.7);u+=a.w-5;fine(a.s%1?grain:1,()=>petSprite(a.p,x,y,a.s,false,{},true));
   hit(a.p.name||'Sleeper',x-15,y-15,30,30,()=>{if(a.p===t.young)return openYoung(t);if(a.p===t.mate)swapPair(t);show('pet')},'pet')
  }
  for(let j=0;j<2;j++)txt('z',cx+8+j*7,cy-ry-3-j*8+sin(T+j),'w')
 }else{
  // Whoever is awake passes by overhead.
  let A=area(t);for(let v of t.mate?[t,partnerView(t)]:[t]){let q=motion(v,false),p=v.pet,half=sprites[idOf(p)].length/2;petSprite(p,clamp(round(l+(q.x-A.l)*160/A.w),l+12,r-12),round(gy-half-min(6,(q.lift||0)/2)),1,q.flip,{},q.sleep)}
 }
 ctx.restore();
 let s=belowNote(t),w=tw(s)+12;frame(l+4,top+h-29,w,15,'w','c','h',2);txt(s,l+4+floor(w/2),top+h-25,'b')
}
// ---- The pages: one that introduces it, and one about the burrow on show.
function burrowPicture(t,x,y){
 let p=t.pet,sandy=burrowOf(t).lay==='sand';frame(x,y,170,62,'#8fc48a','j','m');rect(x+2,y+25,166,35,sandy?'#c79058':'#6d3f38');rect(x+2,y+24,166,2,sandy?'h':'l');
 let R=rng(7);for(let i=0;i<60;i++)rect(x+3+R(160),y+29+R(29),2,1,sandy?R(2)?'#d9a868':'#a87443':R(2)?'#7f4b3d':'#59332f');
 let e=sandy?'#8f5f3a':'#432a30',c=sandy?'#4a2e36':'#271823';for(let [q,k] of [[2,e],[0,c]]){bore([[x+48,y+25],[x+60,y+37],[x+86,y+45]],5+q,k);oval(x+92,y+45,23+q,12+q,k)}
 oval(x+92,y+45,20,9,sandy?'#6d4742':'#40293a');doorArt(x+48,y+25,5,sandy);petSprite(p,x+92,y+46+round(sin(T*1.6)*.6),1,false,{},true);txt('z',x+107,y+31+sin(T),'w')
}
function belowNewsView(){
 let y=modalBox(323,'Gone underground!'),x=X-85,t=tank(),p=t?.pet;if(!p||!burrowOf(t))return dismiss();
 burrowPicture(t,x,y);
 helpRows(y+68,[['moonIcon','It has a burrow',within(p.name+' can sleep under the ground now.','It can sleep under the ground now.',125)],['leaf','Look for the mound','A heap of earth and a sign show who is asleep below.'],['goto','See below','Tap the mound, or Below in the corner of the glass.']]);
 textBlock('It still comes up to eat, drink and play.',X,y+203,166,'c');
 btn('Take a look',x,y+217,170,31,()=>{let t=tank();scene='home';goBelow(t)},'green','goto');btn('Later',x,y+252,170,25,()=>dismiss(),'gold')
}
function burrowView(){
 let t=tank(),b=burrowOf(t);if(!b||!canDig(t))return dismiss();
 let y=modalBox(292,b.home),x=X-85,p=t.pet,day=profileOf(p.kind).nocturnal;burrowPicture(t,x,y);
 helpRows(y+68,[['moonIcon',b.always?'Always sleeps below':'Sleeps where it likes',b.always?'It comes up when it wakes, at '+(day?'9 pm.':'9 am.'):'Some '+(day?'days':'nights')+' down here, others up on top.'],['twigs',denNames[denStage(t)],t.den?.n?'Slept in '+t.den.n+' time'+(t.den.n>1?'s':'')+'. It grows with use.':'It grows each time '+(t.mate?'they sleep':'it sleeps')+' here.']]);
 // The fact is longer than the other rows, so its box is taller.
 frame(x,y+154,170,54,'w','d','h');spr('book',x+18,y+181);txt('In real life',x+36,y+159,'j','left');textBlock(b.fact,x+36,y+170,130,'b','left',10);
 btn('Finds',x,y+215,50,28,()=>show('dugfinds'),'gold');btn('Back to the burrow',x+53,y+215,117,28,()=>dismiss(),'green')
}
// Offered to those that could dig but have too little to dig in.
const digTip=t=>introOpen('below')&&burrowOf(t)&&t.pet.name&&!canDig(t)?[[petName(t.pet)+' could dig a burrow in three tiles of soil or sand. Tap here to add some.',()=>openShop(burrowOf(t).lay)]]:[];
