// The cleaning jobs in a tank: how each looks, how it answers the finger, and the moment it is done.
// A job holds j.name and j.i. While a finger is down the drag is `down`, with its path in d.trail, in tank coordinates.
art('weedTop','..j....j... .jmj..jmj.. .jmj.jmj... ..jljlj.... ...jlj..... ....j......')
const tapJobs=['Scoop','Mould'],rubJobs=['Algae','Wipe','Trail','Sift','Rinse'],RUB=34;
// Rubbing adds up over several strokes. This is never saved.
let jobPops=[],rubs=new WeakMap();
function activeJob(t){return task&&t.chores.includes(task)?task:null}
const dragOf=j=>down?.job===j&&!down.spent?down:null;
// The path a finger has taken over a job, now and in earlier strokes.
const trailOf=j=>dragOf(j)?.trail||rubs.get(j)?.trail||[];
const rubbed=(trail,x,y,r=7)=>trail.some(([u,v])=>(u-x)*(u-x)+(v-y)*(v-y)<r*r);
function weedHeld(j){
 let d=dragOf(j),s=jobPops.find(a=>a.id==='spring'&&a.j===j);
 if(d?.trail)return {pull:d.pull||0,lean:clamp((d.trail.at(-1)[0]-d.trail[0][0])*.35,-6,6),f:d.progress||0};
 // Let go too soon and it springs back.
 if(s&&!calmOn()){let u=(T-s.at)/.45,w=(1-u)*Math.cos(u*15);if(u<1)return {pull:max(-1,s.pull*w),lean:s.lean*w,f:0}}
 return {pull:0,lean:sin(T*1.7+j.i)*.7,f:0}
}
function tuggedWeed(j,x,y){
 let {pull,lean,f}=weedHeld(j),up=pull*.75,shake=f>.35&&!calmOn()?round(sin(T*46)*f):0,u=x+round(lean)+shake,v=y-3-round(up);
 // The soil bulges, then cracks open around the roots.
 oval(x,y+3,5+round(f*3),2+round(f),'b');oval(x,y+2,4+round(f*2),1+round(f*1.6),'c');
 if(f>.3)for(let k=0;k<4;k++)rect(x-7+k*4+(k>1?2:0),y+3-round(f*(1+k%2)),2,1,k%2?'d':'b');
 if(up>1){line(x,y+1,u,v+1,'j',3);line(x,y+1,u,v+1,'l')}
 if(f>.55){line(x-3,y+1,x-1,y-2,'d');line(x+3,y+1,x+1,y-2,'d');line(x,y+1,x,y-3,'e')}
 spr('weedTop',u,v)
}
function jobArt(t,j,x,y){
 let id=j.name,trail=trailOf(j);
 if(id==='Weed')tuggedWeed(j,x,y);
 if(id==='Mould')for(let u=-1;u<=1;u++){oval(x+u*4,y+2*sin(u*5),3,3,'B');oval(x+u*4,y-1+2*sin(u*5),2,2,'D')}
 if(id==='Trail')for(let u=-9;u<10;u++){let v=y+sin(u*.5)*3;if(!rubbed(trail,x+u,v,5))rect(x+u,v,1,2,'x')}
 if(id==='Algae'&&t.water){let r=rng(j.i*31+5);for(let u=0;u<26;u++){let a=r(64)/10,d=r(12),v=y+round(sin(a)*d*.8),q=x+round(cos(a)*d),w=2+r(4),o=.5+r(4)*.12,h=1+r(2),ink=['#4c7d3a','#6d9b3c','#8fb84a'][r(3)];if(!rubbed(trail,q+w/2,v,6))alpha(o,()=>rect(q,v,w,h,ink))}}
 if(gentleJobs.includes(id))gentleArt(t,j,x,y,trail);
 if(id==='Scoop')spr('dropping',x,y-1);
 if(id==='Rake')for(let u=-6;u<=6;u+=4)if(!rubbed(trail,x+u+2,y,5))line(x+u,y+2,x+u+4,y-2,'c')
}
// Blades already passed by the snips stand short.
function snipped(t,i,x,j){
 let d=down?.job?.name==='Trim'&&down.job.i===i&&t===tank()?dragOf(down.job):null;if(!d?.trail)return false;
 let all=d.trail.map(a=>a[0]);return x>=min(...all)-2&&x<=max(...all)+2&&d.trail.length>1||j*7%13<(d.progress||0)*13
}
function suds(trail){trail.slice(-9).forEach(([x,y],i)=>{let r=1+(i*5+floor(T*8))%3;oval(x+(i*7)%9-4,y+(i*5)%7-3,r,r,'w');dot(x+(i*7)%9-4,y+(i*5)%7-3,'x')})}
function mess(t,build){
 if(hasJob(t,'Wipe')){let q=area(t),trail=trailOf(t.chores.find(j=>j.name==='Wipe'));for(let i=0;i<round(q.w*q.h/731);i++){let u=q.l+12+i*29%(q.w-24),v=q.top+14+i*43%(q.h-26);if(!rubbed(trail,u,v,13))alpha(.18,()=>oval(u,v,10,9,'x'))}};
 let shown=new Set(),at=build?null:down?.job&&!down.spent&&t===tank()?down:null;
 for(let j of t.chores){
 let [x,y]=tilePoint(j.i),id=j.name;jobArt(t,j,x,y);
 if(build||shown.has(j.i))continue;shown.add(j.i);
 // The marker floats above the mess, so both can be seen. In the top row it stays inside the glass.
 let top=max(Y-57,y-(id==='Weed'||id==='Trim'?19:15)),v=top+round(sin(T*3+j.i)),focus=activeJob(t)===j||down?.job===j;
 // It steps aside while a finger is at work.
 if(!at?.progress||at.job!==j){rect(x-2,v+8,5,2,'k');rect(x-1,v+9,3,2,'k');frame(x-8,v-8,17,17,focus?'m':'g','d','h');spr(chores[id][4],x,v)}
 hit(id+' - '+chores[id][0],x-10,top-9,20,y+18-top,()=>activateJob(t,j),'job');
 hits[hits.length-1].job=j
 }
 if(build)return;
 popArt(t);
 if(at&&!tapJobs.includes(at.job.name)){
 let {job:j,progress=0,trail=[]}=at,[x,y]=trail.at(-1)||tilePoint(j.i);
 if(j.name==='Sift'&&!calmOn())siphonArt(x,y);else if(rubJobs.includes(j.name)&&!calmOn())suds(trail);
 if(j.name!=='Weed')spr(chores[j.name][2],x+8,y-9);
 let u=clamp(x,X-66,X+66),v=max(Y-60,y-(j.name==='Weed'?25:21));rect(u-11,v,22,4,'k');rect(u-10,v+1,round(progress*20),2,progress<1?'m':'g')
 }
}
// ---- The moment a job is done. Only drawn: the job itself is over in clean().
function jobPop(t,j){
 let [x,y]=tilePoint(j.i),d=j.name==='Weed'&&down?.job===j?down:null,h=j.name==='Weed'?weedHeld(j):{pull:0,lean:0};
 jobPops=jobPops.filter(a=>T-a.at<1&&T>=a.at&&a.j!==j).slice(-5);
 jobPops.push({t,j,id:j.name,x,y,at:T,pull:d?h.pull:0,lean:h.lean,seed:j.i*7+3})
}
const jobSound=id=>id==='Refill'?id:'done '+id;
const thrown=(u,rise,fall)=>rise*u-fall*u*u;
function bits(a,u,n,inks,wide,high,w=2,h=2){
 let r=rng(a.seed);for(let i=0;i<n;i++){let s=(r(100)/50-1)*wide,k=high*(.6+r(50)/100),ink=inks[r(inks.length)];rect(round(a.x+s*u),round(a.y-thrown(u,k,k*1.5)),w,h,ink)}
}
function gleam(x,y,r){if(r<1)return;rect(x-r,y,2*r+1,1,'w');rect(x,y-r,1,2*r+1,'w')}
function popArt(t){
 for(let a of jobPops){
 let u=T-a.at;if(a.t!==t||u<0||u>=1||a.id==='spring')continue;let {x,y,id}=a,fade=min(1,(1-u)*2.5);
 // With calm motion on, one quiet gleam says it is done.
 if(calmOn()){alpha(fade*.8,()=>gleam(x,y-4,4));continue}
 alpha(fade,()=>{
 if(id==='Weed'){
 oval(x,y+3,6,2,'b');oval(x,y+3,4,1,'k');bits(a,u,11,['b','c','d'],30,62);
 let v=y-4-a.pull*.75-thrown(u,96,130),q=x+a.lean+(a.lean<0?-1:1)*u*17;spr('weed',round(q),round(v),1,floor(u*9)%2>0);
 }
 if(id==='Scoop'){let go=clamp(u/.22,0,1),up=clamp((u-.22)/.5,0,1),q=x+round((1-go)*18+up*13),v=y+3-round(up*(2-up)*27);if(up<1){spr('dropping',q-4,v-7);spr('scoop',q+2,v)}if(!up)bits(a,u,5,['c','d'],12,20,1,1)}
 if(id==='Mould'){let r=round(3*(1-u*2.6));if(r>0)for(let i=-1;i<2;i++)oval(x+i*4,y+2*sin(i*5),r,r,'D');bits(a,u,12,['D','C','B'],26,30);if(u<.45)spr('brush',x+round(sin(u*28)*8)+4,y-5)}
 if(id==='Trim')bits(a,u,14,['m','l','y','j'],38,50,1,3);
 if(id==='Prune')bits(a,u,10,['e','d','f','l'],26,30,3,1);
 if(id==='Sift'||id==='Rinse'){for(let i=0;i<9;i++)bubble(x-13+i*29%27+round(sin(T*4+i)*2),y-round(u*(26+i*7%19)),i%3?1:2);bits(a,u,7,['#6a563a','#8b7a4a'],18,34,1,1)}
 if(id==='Rake')bits(a,u,9,['d','e','D'],30,34,3,2);
 if(id==='Refill')bits(a,u,9,['x','q','w'],24,42);
 if(rubJobs.includes(id)&&!gentleJobs.includes(id)){
 bits(a,u,8,['w','x'],24,26);
 if(id==='Wipe'||t.water){let q=area(t),l=q.l+u*1.5*(q.w+40)-40;ctx.save();ctx.beginPath();ctx.rect(q.l,q.top,q.w,q.h);ctx.clip();alpha(.4,()=>{for(let k=0;k<q.h;k+=2){rect(l+22-k*.25,q.top+k,7,2,'w');rect(l+12-k*.25,q.top+k,3,2,'w')}});ctx.restore()}
 }
 if(id!=='Weed'&&u>.15)[[-8,-6,0],[8,-10,.12],[1,-15,.24]].forEach(([p,q,w])=>gleam(x+p,y+q,round(3.4*sin(clamp((u-.15-w)/.5,0,1)*Math.PI))));
 })
 }
}
// ---- What the finger does.
const howTo=j=>notify(chores[j.name][0]);
function finishClean(t,j){clean(t,t.chores.indexOf(j));tool='';task=null}
function activateJob(t,j){
 if(!t.chores.includes(j))return;
 if(tapJobs.includes(j.name))return finishClean(t,j);
 if(j.name==='Refill'&&!left(t,'water')){if(state.coins>=6)openShop('water');else notify('Wait for a free barrel pour');return}
 tool='brush';task=j;howTo(j)
}
function choreDrag(d,x,y){
 let id=d.job.name,rub=rubJobs.includes(id),old=rub&&!d.startTime?rubs.get(d.job):null;
 if(old){d.dist=old.dist;d.back=true;d.trail=old.trail.slice()}
 let dx=x-(d.px??x),dy=y-(d.py??y);d.px=x;d.py=y;d.dist=(d.dist||0)+Math.hypot(dx,dy);
 if(!d.startTime)d.startTime=now();
 let at=inTank([x,y]),last=(d.trail||=[]).at(-1);if(!last||Math.hypot(at[0]-last[0],at[1]-last[1])>=2)d.trail.push(at);if(d.trail.length>90)d.trail.shift();
 if(!d.dir&&abs(dx)+abs(dy)>0){d.axis=abs(dx)>abs(dy)?0:1;d.dir=Math.sign(d.axis?dy:dx);d.first=[x,y][d.axis]}
 if(d.dir&&d.dir*([x,y][d.axis]-d.first)<-4)d.back=true;
 if(d.dir&&d.dir*([x,y][d.axis]-d.first)>0)d.first=[x,y][d.axis];
 let was=d.progress||0;d.pull=max(0,d.sy-y);
 d.progress=min(1,id==='Refill'?(now()-d.startTime)/400:id==='Weed'?d.pull/18:['Trim','Prune','Rake'].includes(id)?d.back?d.dist/24:Math.hypot(x-d.sx,y-d.sy)/17:tapJobs.includes(id)?1:min(d.dist/RUB,d.back?1:.65));
 // A weed creaks at each step of the pull. Everything else sounds and scatters as it is worked.
 if(id==='Weed'){if(floor(d.progress*5)>floor(was*5)&&d.progress<1)fx('tug '+floor(d.progress*5))}
 else if(!tapJobs.includes(id)&&d.dist>1&&T-(d.lastFx||-1)>.2){d.lastFx=T;if(!rub)dust(x,y,id==='Trim'?'m':'e');fx(id)}
}
// A quick, level stroke that starts on a marker may be a swipe to the next tank, so nothing is finished until the finger lifts.
const maybeSwipe=(d,x,y)=>!d.back&&tool!=='brush'&&state.tanks.length>1&&now()-d.at<600&&abs(x-d.sx)>2*abs(y-d.sy);
// The rest are done the moment they give way, with the finger still down.
const jobRipe=(d,x,y)=>d.progress>=1&&!tapJobs.includes(d.job.name)&&d.job.name!=='Refill'&&!maybeSwipe(d,x,y);
function holdJob(t,d){
 if(!d.job||d.job.name!=='Refill'||!t.chores.includes(d.job))return;
 d.progress=min(1,(now()-d.startTime)/400);
 if(d.progress>=1&&left(t,'water')&&abs(d.px-d.sx)<15&&abs(d.py-d.sy)<15){
 place(t,'water',d.job.i);d.startTime=now();d.progress=0;chime(740);dust(...tileDust(d.job.i));save()
 }
}
function finishJob(t,d){
 let j=d.job,far=Math.hypot((d.px??d.sx)-d.sx,(d.py??d.sy)-d.sy);if(!t.chores.includes(j)){tool='';task=null;return}
 if(j.name==='Refill'){holdJob(t,d);if(!t.chores.includes(j)){tool='';task=null;return}}
 // A finger that wandered off was not a tap.
 else if(tapJobs.includes(j.name)&&far>24)return;
 else if(d.progress>=1)return finishClean(t,j);
 if(rubJobs.includes(j.name)&&d.dist>6)rubs.set(j,{trail:d.trail,dist:min(d.dist,RUB*.8),back:true});
 if(j.name==='Weed'&&d.pull>1)jobPops.push({t,j,id:'spring',at:T,pull:d.pull,lean:clamp((d.px-d.sx)*.35,-6,6)});
 // An unfinished try says how. Only a tap picks the job up.
 if(far>8)return howTo(j);
 activateJob(t,j)
}
