// Garden jobs done by hand. A finger cuts, rakes, pulls, lifts, digs, lays and fills, and the job is done the moment it gives way.
// A place to work is a hit with .work: {key, act, box, ready, done, paint, loose}. paint draws the garden as it will be once the job is
// done, and that picture shows through wherever the finger has been. Nothing here is saved until done() runs.
art('rakeTool','k.k.k.k.... kBkBkBk.... kBBBBBk.... .kkCkk..... ...kek..... ....kek.... .....kek... ......kek.. .......kek. ........kek .........k.');
const workActs={
 // How far the finger must go, what to do, the tool, the sound of working and the sound of finishing.
 cut:[64,'Swipe across the grass to cut it','snip','Trim','done Trim'],rake:[64,'Swipe over the leaves to rake them up','rakeTool','Rake','done Rake'],
 pull:[22,'Hold the twigs and pull them free','','tug','done Weed'],lift:[24,'Hold the log and push it up','','tug','done Weed'],
 weed:[120,'Rub over the weeds to pull them out','sprig','Rake','done Weed'],level:[120,'Swipe over the soil to rake it flat','rakeTool','Rake','done Rake'],
 dig:[110,'Rub over the ground to dig','trowel','leaves','done Weed'],lay:[110,'Rub along to lay each piece','rock','tap','done Scoop'],
 heap:[110,'Rub to rake leaves over the top','leaves','Rake','done Rake'],
 fill:[1200,'Hold your finger down to pour','can','pour','splash']
};
let workLeft=null,workImg=null,yardPops=[];
const RUBR={cut:9,rake:9,weed:11,level:12,dig:10,lay:10,heap:10},workNow=()=>down?.work&&!down.spent&&down.trail?down:null;
function workHit(label,x,y,w,h,work){hit(label,x,y,w,h,()=>{if(work.ready())work.done()},'work');hits[hits.length-1].work=work}
const workKey=w=>[w.key,W,H,seasonOf()].join();
function beginWork(w){
 if(workLeft&&workLeft.key!==w.key)workLeft=null;let key=workKey(w);if(workImg?.key===key||!w.paint)return;
 let image=workImg?.image||document.createElement('canvas'),main=ctx;image.width=W;image.height=H;
 try{ctx=image.getContext('2d');w.paint()}finally{ctx=main}workImg={key,image}
}
function workDrag(d,x,y){
 let w=d.work,[need,,,sound]=workActs[w.act];
 if(!d.trail){if(!w.ready()){d.spent=true;return}beginWork(w);d.trail=workLeft?workLeft.trail.slice():[];d.dist=workLeft?.dist||0;d.startTime=now();d.went=0}
 let step=Math.hypot(x-(d.px??x),y-(d.py??y)),was=d.progress||0;d.px=x;d.py=y;d.went+=step;d.dist+=step;
 let last=d.trail.at(-1);if(RUBR[w.act]&&d.trail.length<220&&(!last||Math.hypot(x-last[0],y-last[1])>=4))d.trail.push([x,y]);
 d.progress=min(1,w.act==='fill'?(now()-d.startTime)/need:w.act==='pull'?Math.hypot(x-d.sx,y-d.sy)/need:w.act==='lift'?max(0,d.sy-y)/need:d.dist/(w.need||need));
 if(sound==='tug'){if(floor(d.progress*5)>floor(was*5)&&d.progress<1)fx('tug '+floor(d.progress*5))}
 else if((step>1||w.act==='fill')&&T-(d.lastFx??-1)>(w.act==='fill'?.5:.18)){d.lastFx=T;fx(sound)}
 if(d.progress>=1){d.spent=true;workLeft=null;w.done()}
}
// Let go too soon: rubbing is remembered, pulling and lifting are not. A tap says how.
function workEnd(d){
 let w=d.work,[need,say]=workActs[w.act];if(!d.trail)return;
 if(RUBR[w.act]&&d.went>5)workLeft={key:w.key,trail:d.trail,dist:min(d.dist,(w.need||need)*.85)};
 if(d.went<8||!RUBR[w.act])notify(say)
}
function yardPop(act,x,y,seed=3){fx(workActs[act][4]);yardPops=yardPops.filter(a=>T-a.at<1&&T>=a.at).slice(-4);yardPops.push({act,x,y,at:T,seed})}
// ---- Drawing. The part already worked, straight over the garden.
function peek(x,y,w,h){x=max(0,round(x));y=max(0,round(y));w=min(W-x,round(w));h=min(H-y,round(h));if(w>0&&h>0)ctx.drawImage(workImg.image,x,y,w,h,x,y,w,h)}
function showWork(works){
 let d=workNow(),key=d?.work.key||workLeft?.key,w=works.find(a=>a.key===key);if(!w||!workImg||workImg.key!==workKey(w))return;
 let [l,v,b,h]=w.box,trail=d?.trail||workLeft?.trail||[];
 if(w.loose){if(d){peek(l,v,b,h);w.loose(d)}return}
 if(w.act==='fill'){if(!d)return;let f=d.progress||0,p=b/2*f,q=h/2*f;for(let j=-q;j<q;j+=2){let u=p*Math.sqrt(max(0,1-j*j/(q*q)));peek(l+b/2-u,v+h/2+j,2*u,2)}return}
 let r=RUBR[w.act];for(let [x,y] of trail){peek(x-r,y-r*.45,2*r,r*.9);peek(x-r*.8,y-r*.75,1.6*r,1.5*r);peek(x-r*.45,y-r,r*.9,2*r)}
}
function showTool(){
 let d=workNow();if(!d)return;let w=d.work,f=d.progress||0,x=d.px,y=d.py,tool=workActs[w.act][2],wag=calmOn()?0:round(sin(T*22)*2);
 if(w.act==='rake'){let r=rng(5),n=round(6+f*20);for(let i=0;i<n;i++){let a=r(63)/10,q=r(100)/100*(5+f*7);rect(x+cos(a)*q,y+3+sin(a)*q*.45-(1-q/13)*4,3,2,['d','e','f','j'][i%4])}}
 if(w.act==='fill'){if(!calmOn())for(let i=0;i<5;i++)rect(x-6+i%3,y-14+(T*60+i*7)%18,1,3,i%2?'x':'w');spr(sprites.can?'can':'drop',x+4,y-20)}
 else if(tool)spr(tool,x+7+wag,y-9);
 let u=clamp(x,14,W-14),v=max(44,y-26);rect(u-11,v,22,4,'k');rect(u-10,v+1,round(f*20),2,f<1?'m':'g')
}
function showPops(){
 for(let a of yardPops){
 let u=T-a.at,{x,y}=a,fade=min(1,(1-u)*2.5);if(u<0||u>=1)continue;
 if(calmOn()){alpha(fade*.8,()=>gleam(x,y-4,4));continue}
 alpha(fade,()=>{
 let [inks,n,wide,high]={cut:[['m','l','y','j'],26,46,54],rake:[['d','e','f','j'],22,44,46],pull:[['c','d','l'],14,40,56],lift:[['b','c','l','m'],16,38,40],weed:[['m','l','c','b'],22,44,54],level:[['c','d','D'],18,50,26],dig:[['b','c','d'],24,40,60],lay:[['C','D','w'],14,42,30],heap:[['e','f','d','l'],24,44,46],fill:[['x','q','w'],20,36,46],reap:[['m','l','r','g','I'],26,48,54],pluck:[['b','c','m','l'],20,40,56]}[a.act];
 bits(a,u,n,inks,wide,high,a.act==='cut'||a.act==='reap'?1:2,a.act==='cut'||a.act==='reap'?4:2);
 if(a.act==='pull')spr('twigs',x+round(u*22),round(y-thrown(u,96,130)),1,floor(u*9)%2>0);
 if(u>.12)[[-12,-8,0],[13,-12,.12],[1,-19,.24]].forEach(([p,q,w])=>gleam(x+p,y+q,round(4*sin(clamp((u-.12-w)/.5,0,1)*Math.PI))))
 })
 }
}
// ---- The twelve plots.
const plotActs={cut:'cut',rake:'rake',pick:'pull',lift:'lift'};
function plotWork(i){
 let a=yardArea(),[x,y]=plotPoint(i),p=state.yard.plots[i],job=yardJob(i),act=plotActs[job];
 return {key:'plot'+i+':'+p.n,act,box:[x-a.pw/2-5,y-a.ph/2-26,a.pw+10,a.ph+32],ready:()=>true,done:()=>workPlot(i),
 paint(){p.n++;try{paintYard()}finally{p.n--}},
 loose:act==='pull'?d=>{let f=d.progress||0,s=f>.3&&!calmOn()?round(sin(T*46)*f):0;yardTwigs(x+round((d.px-d.sx)*.7)+s,y+round((d.py-d.sy)*.7),a.pw,floor(a.ph),i*131+(yardPlan[i].length-p.n-1)*17+3)}:
 act==='lift'?d=>{
 let f=d.progress||0,u=x+(i%2?5:-5),v=y+4,up=round(f*17),s=f>.3&&!calmOn()?round(sin(T*46)*f):0;
 oval(u,v+7,21,6,'#24152f');oval(u,v+7,19,4,'b');for(let q=0;q<9;q++)rect(u-15+q*4,v+5+q*5%5,2,1,q%3?'c':'l');
 if(up>4)for(let q=0;q<4;q++){let t=u-10+q*7+round(sin(T*3+q*2)*2);oval(t,v+6+q%2*3,2,1,'A');dot(t,v+5+q%2*3,'C')}
 yardLog(u+s,v-up)}:null}
}
