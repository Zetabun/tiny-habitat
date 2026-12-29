// What rare plants lead to: a graph for each, Moonlit blooms, pressed flowers for the shop, and common seed for the town.
// Like the garden, none of this pays coins or adds luck. Keep it that way.
// ---- Moonlit blooms. A new flower opens every BLOOMS while a plant stands in flower, and one in MOONPLANT is Moonlit. Then it stays.
// Which one is fixed by the moment the plant first flowered (f), so nothing is rolled while drawing and reloading changes nothing.
const BLOOMS=3*DAY,MOONPLANT=20,silver={y:'w',g:'#e3e9ff',f:'#b7c4f4',h:'w',F:'#eef1ff',E:'#b7c4f4',I:'w',J:'#b7c4f4',i:'#e3e9ff',s:'#c5d0fa',q:'w',z:'#8f9fe0',r:'#7f8ce0',b:'#5a64b8',c:'#46508f',m:'#a5d6cf',l:'#6fa7ad',j:'#46738c',D:'#8f9fd0'},
// The heart of these flowers stays gold.
goldHearts={pasqueflower:'gf',birdsEye:'g',springGentian:'h'},moonPlants={},moonKnown={};
const moonPlant=k=>moonPlants[k]??=Object.fromEntries(Object.entries(silver).filter(([c])=>!(goldHearts[k]||'').includes(c)));
function moonBloom(k,n=now()){
 let q=bedPlants()[k];if(!(q?.s>2)||!q.f)return 0;
 let id=k+q.f,known=moonKnown[id]??={n:0,at:0},last=min(999,floor((n-q.f)/BLOOMS));
 for(;!known.at&&known.n<=last;known.n++){let v=Math.imul(floor(q.f/1000)+rareIds.indexOf(k)*7919+known.n*104729,0x5bd1e995);let r=rng(Math.imul(v^v>>>15,0x2c1b3c6d)^v>>>9);r();r();if(r(MOONPLANT)===0)known.at=q.f+known.n*BLOOMS}
 return known.at&&known.at<=n?known.at:0
}
const freshGlow=k=>!!moonBloom(k)&&!bedPlants()[k].glow,moonPlantCount=()=>rareIds.filter(k=>moonBloom(k)).length;
function moonGlow(x,y,w,h){for(let i=3;i>0;i--)alpha(.1+.03*sin(T*1.6),()=>oval(x,y,w+i*3,h+i*3,'#cfd8ff'));for(let i=0;i<5;i++)if(sin(T*2.3+i*2)>.1)dot(x-w+i*47%(w*2),y-h+i*29%(h*2),i%2?'w':'#cfd8ff')}
// ---- The graph. Each plant starts at its real status in Britain and goes the way it is really going. Every wild patch ends that, lifts it a little, and lifts it more as it spreads.
const plantDrift={ladysSlipper:0},
// Plants from before 0.63.0 have no dates, so their patches are spaced as closely as seed can ripen.
plantSends=k=>{let q=bedPlants()[k],n=q?.sent||0;return q?.sends?.length===n?q.sends:Array.from({length:n},(_,i)=>max(0,q.at-(n-1-i)*RIPEN))};
function plantStory(k){
 let q=bedPlants()[k],start=q.f||q.at,list=plantSends(k).map((at,i)=>({at,go:i+1})),base=storyStart[rarePlants[k][2]],drift=plantDrift[k]??storyDrift.down;
 let lone=t=>clamp(base+drift*(1-Math.exp(-max(0,t-start)/(60*DAY))),.08,5.95),line=t=>{let v=lone(min(t,list[0]?.at??t));for(let e of list){if(e.at>t)break;v+=.25+.75*(1-Math.exp(-(t-e.at)/(14*DAY)))}return min(v,5.95)};
 return {start,list,line,lone}
}
const plantBand=(k,t=now())=>storyBand(plantStory(k).line(t));
let plantWhen=null;
function openPlantStory(k=rareID){if(!(bedPlants()[k]?.s>2))return notify('Its graph starts with its first flower');rareID=k;plantWhen=null;show('plantstory')}
function plantStoryView(){
 let k=rareID,q=bedPlants()[k];if(!(q?.s>2))return show('rareplants');
 let n=now(),s=plantStory(k),p=rarePlants[k],y=modalBox(309,p[0]),from=min(s.start-4*DAY,n-10*DAY),moon=!!moonBloom(k),band=storyBand(s.line(n)),gx=X-84,gy=y+26,w=168,h=96;
 spr(k,X-72,y+10,1,false,moon?moonPlant(k):{});txt('In your story:',X-57,y+1,'c','left');txt(storyNames[band],X-57,y+12,storyInks[band],'left');
 frame(gx-1,gy-1,w+2,h+3,'w','d','g',1);let {px,up,list,line,lone}=popGraph(null,gx,gy,w,h,[from,n],true,s),when=plantWhen==null?n:clamp(plantWhen,from,n),u=px(when),v=up(line(when));
 for(let i=0;i<h;i+=4)rect(u,gy+i,1,2,'b');box(u-3,v-3,7,7,'k',2);box(u-2,v-2,5,5,'y',1);
 hit('Plant graph. Tap to read a day',gx,gy,w,h,a=>{if(a==null)return;let near=list.slice().sort((b,c)=>abs(px(b.at)-a)-abs(px(c.at)-a))[0];plantWhen=near&&abs(px(near.at)-a)<6?near.at:from+(n-from)*clamp((a-gx)/(w-1),0,1);if(plantWhen>n-HR&&!list.some(e=>e.at===plantWhen))plantWhen=null});
 let day=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short'});txt(day(from),X-84,y+127,'c','left');txt('Today',X+84,y+127,'c','right');popMark(X-24,y+130,false);txt('New patch',X-17,y+127,'b','left');
 rect(X-61,y+143,10,2,'j');txt('With you',X-48,y+140,'b','left');for(let i=0;i<3;i++)rect(X+9+i*4,y+143,3,1,'A');txt('Without you',X+23,y+140,'b','left');
 let e=plantWhen==null?null:list.find(a=>a.at===plantWhen),b=storyBand(line(when)),c=storyBand(lone(when));
 frame(X-62,y+152,124,55,'w','d','g');txt(plantWhen==null?'Today':new Date(when).toLocaleDateString('en-GB'),X,y+157,'c');
 let spread=list.filter(a=>a.at<=when).length;txt(e?'Wild patch '+e.go+' of '+PATCHES:spread?spread+(spread===1?' patch is':' patches are')+' spreading':'In your garden only',X,y+169,'j');
 txt('With you:  '+(b?storyNames[b]:'Critical'),X,y+181,storyInks[b]);txt('Without:  '+(c?storyNames[c]:'Critical'),X,y+193,storyInks[c]);
 for(let d of [-1,1]){let z=d<0?X-85:X+64;btn('',z,y+152,21,55,()=>{let stops=[...list.map(a=>a.at),n],to=d<0?stops.filter(a=>a<when-1).at(-1):stops.find(a=>a>when+1);if(to==null)return notify(d<0?'Nothing earlier on this graph':'This is today');plantWhen=to===n?null:to},'gold');hits.at(-1).label=d<0?'Earlier':'Later';for(let j=0;j<5;j++)rect(z+(d<0?8+j:12-j),y+179-j,1,1+2*j,'b')}
 txt('Britain now:  '+redLevels[p[2]][0],X,y+212,'b');txt('After that it is a story, not real counts.',X,y+224,'c');
 btn('All plants',X-85,y+238,84,27,()=>show('rareplants'),'gold');btn('About it',X+1,y+238,84,27,()=>{show('rareplant')},'gold','book')
}
// ---- The Field book has a page of plants once the beds open.
const darkMoon={w:'#5a64b8'},cardPlant={scabious:"Devil's- bit",birdsEye:"Bird's- eye",globeflower:'Globe- flower',pasqueflower:'Pasque- flower',ladysSlipper:"Lady's- slipper"},shortPlant={scabious:"Devil's-bit",birdsEye:"Bird's-eye"},bookTabs=()=>[['Critters',0],...(bedsOpen()||pondSeen()?[['Plants',3]]:[]),['Notes',1],['Guide',2]];
function plantLeaf(y){
 if(!bedsOpen()||bookPond&&pondSeen())return pondLeaf(y);
 growBeds();let met=rareIds.filter(k=>bedPlants()[k]?.s>2).length,moons=moonPlantCount();txt(met+' of '+rareIds.length+' in flower'+(moons?'   '+moons+' Moonlit':''),X,y+30,'c');
 rareIds.forEach((k,i)=>{
 let x=X-85+86*(i%2),v=y+41+floor(i/2)*52,q=bedPlants()[k],full=q?.s>2,moon=moonBloom(k);frame(x,v,84,50,q?moon?'#dfe6ff':'w':'p',moon?'z':'d',moon?'w':'g');
 spr(k,x+42,v+19,2,false,full?moon?moonPlant(k):{}:Object.fromEntries(keys(P).map(c=>[c,q?'c':'b'])));
 txt(q?shortPlant[k]||rarePlants[k][0]:'???',x+42,v+38,full?'b':'c');if(q)rareBadge(k,x+64,v+3);if(moon)spr('moon',x+10,v+10,1,false,darkMoon);
 hit(q?rarePlants[k][0]+' page':'Mystery plant '+(i+1),x,v,84,50,()=>{if(!q)return notify('Its seed will come to your garden');rareID=k;plantTab=0;show('rareplant')})
 });
 let t=townOpen();btn('In the garden',X-85,y+252,t?84:170,24,()=>show('rareplants'),'green',t?'':'seedPacket');if(t)btn('Town flowers',X+1,y+252,84,24,()=>show('town'),'gold');
 if(pondSeen())btn('Pond plants',X-85,y+280,170,24,()=>{bookPond=true},'gold','pondweed')
}
// ---- Pressed flowers hang in the shop once all eight have flowered.
const plantPieces={pressed:['Pressed flowers',0,1,2,0,5,'All eight, from your garden.']},plantsMet=(s=state)=>plantIds.filter(k=>s.yard?.beds?.plants?.[k]?.met).length;
function plantArt(k,x,y){
 frame(x-17,y-16,34,32,'f','c','g');rect(x-13,y-12,26,23,'w');rect(x-13,y+10,26,1,'D');
 [['g','y',0],['I','J',1],['J','I',0],['y','g',1],['F','E',0],['J','g',1],['s','q',0],['r','y',1]].forEach(([a,b,d],i)=>{let u=x-10+i%4*7,v=y-7+floor(i/4)*12;rect(u,v,1,6,'j');dot(u+(d?1:-1),v+3,'l');dot(u+(d?-1:1),v+4,'l');rect(u-1,v-2,3,3,a);dot(u,v-3,a);dot(u-2,v-1,a);dot(u+2,v-1,a);dot(u,v-1,b)})
}
// ---- Seed for the town. Common wildflowers from the garden, given away for nothing. Every visitor has two places to fill, and the second waits for news of the first.
// One gift a day. It counts as one visit towards that visitor's story. Saved in state.yard.town: at is when each was given (0 for not yet), told is what has been heard.
art('townPoppy','..kkkkkkk.. .krookrrrk. krorrkrrrrk krrrBkBrrrk .krrrBrrrk. ..kkrrrkk.. ....kjk.... .kk.kj..... kmlkkjkkk.. .kllkjkmlk. ..kkljjlk.. ....kkkk...');
art('oxeye','...kkkkk... ..kwwkwwk.. .kwwwwwwwk. kwwkggfkwwk kwwwgffwwwk .kwwwwwwwk. ..kwwkwwk.. ...kkjkk... .kk.kjk.... kmlkkj.kk.. .kllkjkmlk. ..kkljllk.. ....kkkk...');
art('cowslip','...kkkkk... ..kmmmmmk.. .kkmkmkmkk. kyfkkyfkyfk kyffkyffyfk .kkk.kkkkk. ....kjk.... ....kjk.... .kkkkjkkk.. kmmlkjkmmlk kmllljjlllk .kkllkkllk. ...kk..kk..');
art('campion','..kkk.kkk.. .kFEFkFEFk. ..kFEFEFk.. .kkEwFwEkk. kFEFwgwFEFk .kkEFwFEkk. ..kFEkEFk.. ...kkbkk... .kk.kjk.kk. kmlkkjkkmlk .kmlljjllk. ..kkkjjkk.. .....kk....');
art('meadowsweet','...kkk.kkk. ..khwhkhwhk .khwhwhwhhk khwhhwhhwhk khhwhhwhhhk .kkhkjhkkk. ...kkjk.... .kkkkjkkk.. kmmlkjkmmlk .kkkkjkkkk. .kmmljjmmlk ..kkkjjkkk. .....kk....');
art('trefoil','...kk..kk.. ..kyykkyok. .kygfyyfgok .kffokkfook ..kkk.kkkk. .kk.kjk.kk. kyokkjkkyok kgfokjkgfok .kkjkjkjkk. .kmljjjllk. kmmlkjkmllk .kkkkkkkkk.');
const TOWNGROW=5*DAY,townFlowers={
 townPoppy:['Common poppy','Bare soil in the sun','Its seeds can sleep in the soil for years.'],oxeye:['Oxeye daisy','Long, sunny grass','Look for it on road verges and in old hay meadows.'],
 cowslip:['Cowslip','Open grass, for April','It grows in meadows, woods and hedgerows.'],campion:['Red campion','Dappled shade','Male and female flowers grow on separate plants.'],
 meadowsweet:['Meadowsweet','Damp ground','It grows by rivers and ditches, and smells sweet.'],trefoil:["Bird's-foot trefoil",'Short, sunny lawns','Common blue caterpillars eat its leaves.']
},townSpots=[
 [0,'townPoppy','I have dug over a sunny bed by my front door. The soil is bare. What could I sow?','Poppies by the door! With a name like mine, how could they fail?'],
 [1,'meadowsweet','I look after a garden with one corner that is always damp. What would like it there?','That damp corner smells lovely now. I may have sat in it for an hour.'],
 [2,'oxeye','I would love tall white flowers to draw. There is long, sunny grass by my studio.','Daisies everywhere! I have filled a whole sketchbook already.'],
 [3,'trefoil','The class wants to help common blue butterflies. Our lawn is short and sunny.','We found a tiny green caterpillar on the leaves. It was our quietest lesson yet.'],
 [4,'campion','My back yard is in the shade of a hedge. Could something pink grow there?','Pink flowers all along the hedge, and I have not picked a single one!'],
 [5,'cowslip','There is open grass beside my pond path. I would like some yellow in April.','Yellow all along the path. The frogs seem to approve.'],
 [0,'campion','There is dappled shade under the hedge behind my house. Would anything flower there?','The hedge is full of pink flowers. They have a page in my book.'],
 [1,'trefoil','A friend wants flowers in a short, sunny lawn, and less mowing. Any ideas?','The lawn is dotted with yellow, and the mower stays in the shed.'],
 [2,'cowslip','The open grass under my apple tree looks plain in April. What would brighten it?','They nod in the wind. I drew them eleven times before I got it right.'],
 [3,'townPoppy','The class has just dug a sunny bed. There is nothing in it but soil.','Red poppies outside our window! We count them every morning.'],
 [4,'oxeye','I would like big daisies in the long, sunny grass beside my shop.','People stop to look at the daisies, and then they come in. How kind of you!'],
 [5,'meadowsweet','The bank of my pond stays damp all year. What would suit it?','Creamy flowers all along the bank. The whole pond smells of summer.']
];
const townOpen=()=>!!state.yard&&potsOpen(),townBook=()=>state.yard.town??={at:Array(12).fill(0),told:Array(12).fill(false),day:''},townAt=i=>state.yard?.town?.at[i]||0,townGrown=(i,n=now())=>!!townAt(i)&&n-townAt(i)>=TOWNGROW,
townCount=()=>townSpots.filter((_,i)=>townGrown(i)).length,townTold=i=>!!state.yard?.town?.told[i];
// What this visitor wants to say, if anything: news of flowers first, then the next place that needs some.
function townCall(id,n=now()){
 if(practice||!townOpen()||!(id>=0))return null;let mine=townSpots.map((a,i)=>i).filter(i=>townSpots[i][0]===id),news=mine.find(i=>townGrown(i,n)&&!townTold(i));if(news!=null)return {i:news,news:true};
 let next=mine.find(i=>!townTold(i));return next!=null&&!townAt(next)&&state.yard.town?.day!==dateKey(n)?{i:next,news:false}:null
}
let townSpot=0,townWrong=[],townGiven=false;
function openTownCall(id){let a=townCall(id);if(!a)return;townSpot=a.i;townWrong=[];townGiven=false;if(a.news){townBook().told[a.i]=true;fanfare(townBook().told.every(Boolean)?'grand':'star');save();return show('seednews')}show('seedgift')}
function townChoices(i){let list=keys(townFlowers),want=townSpots[i][1],r=rng(i*977+13),rest=list.filter(k=>k!==want),out=[want];while(out.length<3)out.push(rest.splice(r(rest.length),1)[0]);return list.filter(k=>out.includes(k))}
function giveSeed(k,n=now()){
 let i=townSpot,b=townBook();if(townAt(i)||b.day===dateKey(n)||!townChoices(i).includes(k))return false;
 if(townSpots[i][1]!==k){if(!townWrong.includes(k))townWrong.push(k);notify('That likes a different place');return false}
 b.at[i]=floor(n);b.day=dateKey(n);shopData().regulars[townSpots[i][0]]++;townGiven=true;fanfare('treasure');save();return true
}
function townFolk(id,y,s){frame(X-85,y,170,58,'w','d','h');ctx.save();ctx.beginPath();ctx.rect(X-83,y+2,166,53);ctx.clip();customerArt(id,X-60,y+(id===1||id===3||id===4?56:62),0,1);ctx.restore();return textBlock(s,X-32,y+floor((58-wrap(s,112).length*10)/2),112,'b','left',10)}
function seedGiftView(){
 let i=townSpot,[id,want,ask]=townSpots[i],name=locals[id][0];
 if(townGiven||townAt(i)){
 let y=modalBox(262,'Thank you!'),q=townFlowers[want];frame(X-85,y,170,66,'#cfe6a8','j','w');for(let j=0;j<27;j++)line(X-81+j*6,y+62,X-80+j*6+j%3-1,y+53-j*5%8,j%2?'l':'m');spr(want,X-46,y+36,2);spr(want,X,y+34,3);spr(want,X+46,y+36,2,true);
 txt(q[0],X,y+74,'j');textBlock(q[2],X,y+88,156,'b');frame(X-85,y+116,170,46,'w','d','h');textBlock(name+' will sow them today. Expect news in about 5 days.',X,y+(wrap(name+' will sow them today. Expect news in about 5 days.',156).length>2?121:127),156,'b');
 txt('This counts as a visit from '+name,X,y+169,'c');btn('Town flowers',X-85,y+186,84,30,()=>show('town'),'gold');btn('Done',X+1,y+186,84,30,dismiss);return
 }
 let y=modalBox(294,name+' asks');townFolk(id,y,ask);txt('Which seed would you share? It is free.',X,y+66,'j');
 townChoices(i).forEach((k,j)=>{let v=y+80+j*43,out=townWrong.includes(k);frame(X-85,v,170,40,out?'D':'w',out?'B':'d',out?'C':'h');alpha(out?.4:1,()=>spr(k,X-68,v+20,2));txt(townFlowers[k][0],X-48,v+9,out?'A':'j','left');txt('Likes: '+townFlowers[k][1].toLowerCase(),X-48,v+22,out?'A':'b','left');hit('Give '+townFlowers[k][0],X-85,v,170,40,()=>giveSeed(k))});
 btn('Not now',X-85,y+214,170,28,dismiss,'gold')
}
function seedNewsView(){
 let [id,k,,news]=townSpots[townSpot],all=state.yard?.town?.told.every(Boolean),y=modalBox(all?250:224,'News from '+locals[id][0]);
 frame(X-85,y,170,62,'#cfe6a8','j','w');for(let j=0;j<27;j++)line(X-81+j*6,y+58,X-80+j*6+j%3-1,y+49-j*5%8,j%2?'l':'m');for(let j=0;j<5;j++)spr(k,X-64+j*32,y+(j%2?30:35)+round(sin(T*1.4+j)*.7),2,j%2>0);let u=X+sin(T)*60,v=y+13+sin(T*2.3)*5;rect(u-1,v,3,2,'g');dot(u,v,'k');rect(u-1,v-1-floor(T*12)%2,2,1,'w');
 townFolk(id,y+66,news);txt(townFlowers[k][0]+'  /  '+townCount()+' of 12 places',X,y+132,'c');if(all)textBlock('Every visitor has wild flowers now. You did that!',X,y+146,160,'j');
 let b=y+(all?176:150);btn('Town flowers',X-85,b,84,30,()=>show('town'),'gold');btn('Lovely!',X+1,b,84,30,dismiss)
}
function townView(){
 let y=modalBox(324,'Town flowers');txt(townCount()+' of 12 places in flower',X,y+1,'j');
 locals.forEach(([name],id)=>{
 let v=y+14+id*36;frame(X-85,v,170,34,'w','d','h');txt(name,X-77,v+8,'j','left');let mine=townSpots.map((a,i)=>i).filter(i=>townSpots[i][0]===id),wait=mine.find(i=>townAt(i)&&!townGrown(i));
 txt(wait!=null?'Growing':mine.every(i=>townGrown(i))?'In flower':townOpen()?'May ask you':'',X-77,v+20,'c','left');
 mine.forEach((i,j)=>{let u=X+14+j*42,k=townSpots[i][1],at=townAt(i);frame(u-19,v+3,38,28,at?'#cfe6a8':'p','j','w',1);if(!at)txt('?',u,v+13,'c');else if(townGrown(i))for(let d of [-10,10,0])spr(k,u+d,v+(d?15:18));else for(let d of [-9,0,9])rareArt('marshMarigold',1,u+d,v+25)})
 });
 textBlock('When you help visitors, some ask for seed. At home, pick seed from British plants, for gardens only.',X,y+233,168,'c','center',10);btn('Done',X-85,y+266,170,28,()=>hasBack()?goBack():dismiss())
}
function validTown(s){
 const g=s.yard?.town;return g==null||typeof g==='object'&&Array.isArray(g.at)&&g.at.length===12&&g.at.every(x=>Number.isSafeInteger(x)&&x>=0&&x<=1e14)&&Array.isArray(g.told)&&g.told.length===12&&g.told.every((x,i)=>typeof x==='boolean'&&(!x||g.at[i]>0))&&typeof g.day==='string'&&g.day.length<40
}
