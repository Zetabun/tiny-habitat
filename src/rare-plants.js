// Rare plants in the Back Garden. Eight beds for eight real wild plants that are disappearing from Britain.
// Opens when all nine plots are clear. The ninth belongs to the crows. Saved in state.yard.beds: at is when the last packet was sown, plants is one entry for each plant.
// A plant is {plot, s, at, fed, met, sent}. s is 0 seed, 1 seedling, 2 leaves, 3 flowering. Each step needs one right job, then time.
// Since 0.63.0 it may also have f (first flowered), sends (the date of each patch) and glow (its Moonlit bloom has been seen). See plant-life.js.
// There is nothing to buy, sell or take away, and nothing here pays coins. Keep it that way.
const BEDPLOTS=9,PACKET=2*DAY,RIPEN=3*DAY,PATCHES=3,bedPlots=yardPlan.map((_,i)=>i).filter(i=>i<11&&!wildPlots.includes(i)),
bedJobs={water:['Keep it wet','drop'],bare:['Clear soil','trowel'],trim:['Trim grass','snip'],wait:['Leave it be','clockIcon']},
// Name, Latin name, category in Britain in 2025, days for each step, when it flowers, a true thing about it, how to help, then three jobs with a clue for each.
rarePlants={
 marshMarigold:['Marsh marigold','Caltha palustris','VU',2,'March to May','The area it grows in has shrunk by 36%. Many of its wet meadows have been drained.','Plant one at the edge of a pond. Its early flowers feed insects.',
 [['water','It comes from wet meadows. Its soil must never dry out.'],['water','The seedlings like to stand in mud.'],['wait','Buds are coming. Insects need these early flowers, so cut nothing.']]],
 scabious:["Devil's-bit scabious",'Succisa pratensis','VU',2,'July to September','The area it grows in has shrunk by 37%. Caterpillars of the marsh fritillary, a rare butterfly, eat its leaves.','Leave a patch of long grass uncut until autumn.',
 [['bare','Its seeds get lost in thick grass. They need soil that they can reach.'],['trim','Tall grass has put the small leaves in the shade.'],['wait','Flower stems are rising. A cut now would take the flowers too.']]],
 basilThyme:['Basil thyme','Clinopodium acinos','VU',2,'May to September','The area it grows in has shrunk by 43%. Weed control has cleared it from most farmland.','Try doing without weedkiller. Some rare plants look like weeds.',
 [['bare','It grows on open, stony ground, where the soil has just been turned.'],['bare','Weeds are closing in. It wants open ground around it again.'],['wait','It is no taller than your hand, and ready to flower by itself.']]],
 globeflower:['Globeflower','Trollius europaeus','VU',2,'May to July','The area it grows in has shrunk by 43%. Small flies breed inside its closed flowers, and carry its pollen.','Keep to the paths in hay meadows, so that flowers can set seed.',
 [['water','It grows in damp northern meadows. Dry soil will not do.'],['trim','Tall grass is crowding the young leaves.'],['wait','Farmers who look after it stay off the meadow until it has set seed.']]],
 birdsEye:["Bird's-eye primrose",'Primula farinosa','VU',2,'May and June','The area it grows in has shrunk by 55%. Nearly all of it in Britain is in northern England.','Keep to the paths near springs and wet ground on limestone hills.',
 [['water','It grows beside springs on limestone hills.'],['trim','It is tiny. Sheep and cattle keep the grass around it short.'],['wait','Sheep like to eat the flower heads in spring, so they are kept away.']]],
 pasqueflower:['Pasqueflower','Pulsatilla vulgaris','EN',3,'April','It has gone from 16 of the 33 places it grew in. Without enough grazing, taller plants take over.','Keep dogs on leads near sheep. Grazing keeps its chalk hills open.',
 [['bare','A seed needs a gap in the turf to take hold.'],['trim','On its chalk hills, sheep eat the turf short in winter.'],['wait','The sheep leave in spring, so that it can flower and set seed.']]],
 springGentian:['Spring gentian','Gentiana verna','EN',3,'May and June','In Britain it grows only in Upper Teesdale. On one hill there, numbers are down by 54%.','If you visit Teesdale, keep to the path. It is easy to step on.',
 [['bare','A gap in the mountain turf gives a seed its chance.'],['trim','It is small and loves light. Tall grass hides the sun.'],['trim','The grass has caught up with it, and the buds need sun.']]],
 ladysSlipper:["Lady's-slipper",'Cypripedium calceolus','CR',4,'May and June','From 1930, only one wild plant was known in Britain. Now about 100 grow at 13 sites, nearly all of them planted.','A few are planted where people can visit. Enjoy them, and leave them there.',
 [['wait','It was raised in a laboratory. Now it needs time to settle in.'],['wait','It can take ten years to flower in real life. Do not rush it.'],['wait','Still nothing to do but watch. It will be worth it.']]]
},rareIds=keys(rarePlants),bedSteps=['Just sown','Seedling','Growing leaves','In flower'];
art('marshMarigold','.....kkk........ ....kgggk..kkk.. .kkkkgfgk.kgggk. kgggkgggk.kgfgk. kgfgkkkkjkkgggk. kgggkjkkjjkkkkk. .kkkjjkljkjjkk.. ..kmmkkjkkmmmmk. .kmllmkjkmllllmk kmljllkjkmljjllk klljjlkkkklljjlk .kkllkkmmkkkkkk. ...kkkmlllkk.... .....kljjlk..... ......kkkk......');
art('scabious','....kkkk....... ...kIIJJk..kkk. ..kIwIJJJkkIIJk ..kIIJJJJkIwJJk ..kJJJJJJkIJJJk ...kJJJJk.kJJk. ....kkjk...kj.. .kk...jk..kjk.. kIIk..kj..jk... kIJJk..jkkj.... kJJk...kjjk.... .kjk..k.jj...kk ..kjkkmkjk.kkmk ...kjjlkjkkmllk .kkkkjlljjlljk. kmmmllkjjklkk.. .kkllkkkkkkk... ...kk..........');
art('basilThyme','...kk......kk.. ..kIJkk...kIJk. ..kJwJk.kkkJwk. ...kkkjkIJkkk.. ..kmlkjkJwkjk.. .kIJkkjjkkjkmk. .kJwJkkjkjkmlk. ..kkkmkjjjkkk.. .kmlkljjjlkIJk. ..kllkjjkkkJwJk kkIJkkkjjkmkkk. kIJwJkljjjllmk. .kkkkmlkjkllk.. ...kmllkkkkk... ....kkk........');
art('globeflower','...kkkk........ ..khyggk..kkkk. .khyyggfkkhyggk .kyyggffkhyyggf .kyggfffkyyggff ..kgfffkkyggffk ...kkkk..kgffk. ....kj....kjk.. .kk..jk...jk... kmmk.kj..kjkkk. .kmlkkjk.jkmmmk kmkllkjkkjllkk. .kkkljjjkjlkmmk ..kmllkjjjlllk. ...kkkkjjkkkk.. .kmmllljjllmmk. ..kkkkkkkkkkk..');
art('birdsEye','....kkkkk..... ..kkFEkEFkk... .kFEFkFkFEFk.. .kEgEFgFEgEk.. .kFEkFEFkEFk.. ..kkFEgEFkk... ....kFEFk..... .....kjk...... ......jk...... ......jk...... ......jk...... .kkk..jk.kkk.. kDmmk.jkkmmDk. .kmllkjkllmk.. kkkllljllkkkkk kDmmlljjllmmDk .kkkkkkkkkkkk.');
art('pasqueflower','.....k...k..... ....kIk.kIk.... .kkkIIJkJIIkk.. .kIIIJJkJJIIIk. ..kIJJgggJJIk.. .kkJJgfgfgJJkk. kIIJJgfkfgJJIIk kIIIJJgggJJIIIk .kkkIJJJJJIkkk. ...kIIJkJIIk... ....kkkjkkk.... .kk..Dkjk..kk.. ..kjk.jjk.kjk.. .kkmjkkjkkjmkk. ..kkmjjjjjmkk.. .kmkkljjjlkkmk. ..kk.kkkkk.kk..');
art('springGentian','......kk....... .....ksqk...... .kkkkkssk.kkk.. .kqsskszkksqk.. ..ksszwwzsssk.. ...kkwhhwkkk... ..kszzwwzszkkk. .ksssksskksqsk. .kqskksqskksssk ..kk..kkk.kwwhk ..kkk.kjk.ksszk .kmmmkkjkkkkkk. kmllllkjklmmmk. .kklljjjjjllllk ...kkkkkkkkkkk.');
art('ladysSlipper','.....kkk....... ....kbrbk...... ....kbrrk...... .kk.kbrbk.kk... kbrkkkrkkkrbk.. .kbrrkgkrrbk... ..kkbkggkbkk... .kbkkyggfkkbk.. .kkkyyggffkkk.. ...khyggffk.... ...kyygrffk.... ....kgggfk..... .....kkkk...... ......jk..kk... .kkk..jkkkmmk.. kmmmkkjkmmllk.. .kmlllkjllllk.. ..kkllljjlkk... ....kkkkkkk....');
art('rareLeaves','......kk....... .....kmlk...... .kkk.kmljk.kkk. kmmlkkmlkkkmmlk .kmmlkmjkkmmljk ..kmljjjjjmljk. .kkkkjjjjjkkkk. kmmmlljjjllmmlk .kllljkkkjllljk ..kkkk...kkkk..');
art('trowel','..........kk. .........kdek .........kedk ........kdek. .......kCkk.. ....kkkCk.... ...kDCCk..... ..kDCCBk..... .kDCCBBk..... kDCCBBk...... kCCBBk....... kCBkk........ .kk..........');
art('seedPacket','.kkkkkkkkk. .kwwwwwwwk. .kkkkkkkkk. .khhhhhhhk. .khhFFhhhk. .khFgFhhhk. .khhFFhhhk. .khhhjhhhk. .khljjlhhk. .khhljhhhk. .khhhhhhhk. .kddddddDk. .kkkkkkkkk.');
const bedsOpen=()=>!!state.yard&&(!!state.yard.beds||plotsClear()>=BEDPLOTS),bedBook=()=>state.yard.beds??={at:0,plants:{}},
bedPlants=()=>state.yard?.beds?.plants||{},nextRare=()=>rareIds.find(k=>!bedPlants()[k]),bedAt=i=>keys(bedPlants()).find(k=>bedPlants()[k].plot===i),
bedTime=k=>rarePlants[k][3]*DAY,packetIn=()=>bedsOpen()&&!!nextRare()&&(!keys(bedPlants()).length||now()-state.yard.beds.at>=PACKET),
seedRipe=k=>{let q=bedPlants()[k];return !!q&&q.s>2&&q.sent<PATCHES&&now()-q.at>=RIPEN},bedNeeds=k=>{let q=bedPlants()[k];return !!q&&q.s<3&&!q.fed},rareSafe=()=>keys(bedPlants()).filter(k=>bedPlants()[k].sent>=PATCHES).length;
// What wants doing: a packet to sow, a plant that needs a job, a first flower to see, or ripe seed.
const bedCalls=()=>(packetIn()?1:0)+keys(bedPlants()).filter(k=>bedNeeds(k)||seedRipe(k)||freshGlow(k)||bedPlants()[k].s>2&&!bedPlants()[k].met).length;
function growBeds(n=now()){
 let g=state.yard?.beds;if(!g)return;if(g.at>n)g.at=floor(n);
 for(let k in g.plants){let q=g.plants[k];if(q.at>n)q.at=floor(n);if(q.fed&&n-q.at>=bedTime(k)){q.s++;q.fed=false;q.at=floor(q.at+bedTime(k));if(q.s>2)q.f=q.at}if(q.s>2)q.f=min(q.f??max(0,q.at-q.sent*RIPEN),floor(n))}
}
function sowRare(i,n=now()){
 let k=nextRare();if(!packetIn()||!bedPlots.includes(i)||bedAt(i))return false;
 let g=bedBook();g.plants[k]={plot:i,s:0,at:floor(n),fed:false,met:false,sent:0};g.at=floor(n);fx('leaves');save();return k
}
// A wrong choice costs nothing. The right one is one of the day's garden jobs.
function tendRare(k,job,n=now()){
 if(!bedNeeds(k))return false;let q=bedPlants()[k],g=state.yard;
 if(rarePlants[k][7][q.s][0]!==job){notify('Not quite. Try the clue again');return false}
 if(!yardLeft()){notify('Enough for today. It will wait for you');return false}
 if(g.day!==dateKey(n)){g.day=dateKey(n);g.used=0}g.used++;q.fed=true;q.at=floor(n);fx({water:'drink',trim:'snip',bare:'leaves'}[job]||'tap');save();return true
}
function sendRare(k,n=now()){
 if(!seedRipe(k))return false;let q=bedPlants()[k];q.sends=[...plantSends(k),floor(n)];q.sent++;q.at=floor(n);fanfare(q.sent<PATCHES?'goodbye':'grand');save();return true
}
// ---- Drawing. z is the size: 1 in the garden, more on a page. y is the ground.
function rareArt(k,s,x,y,z=1,moon=false){
 let at=(u,v,w,h,c)=>rect(x+u*z,y+v*z,w*z,h*z,c);
 if(s>2)return spr(k,x,y-floor(sprites[k].length/2)*z+z,z,false,moon?moonPlant(k):{});
 if(!s){at(-3,-1,7,2,'b');at(-2,-2,5,1,'c');at(0,-3,1,1,'m');return}
 if(s<2){at(0,-4,1,4,'j');at(-3,-5,3,2,'l');at(1,-6,3,2,'l');at(-3,-5,2,1,'m');at(2,-6,2,1,'m');return}
 spr('rareLeaves',x,y-4*z+z,z)
}
const bedSpots=[[-15,-4],[3,-8],[18,-1],[0,3],[-11,10],[9,12]];
function bedScene(){
 if(!bedsOpen())return;growBeds();let a=yardArea(),spare=packetIn()?bedPlots.find(i=>!bedAt(i)):-1,day=clockPhase()==='Day',dark=clockPhase()==='Night';
 for(let i of bedPlots){
 let [x,y]=plotPoint(i),k=bedAt(i),q=bedPlants()[k],moon=k&&!!moonBloom(k),w=24,h=min(18,floor(a.ph/2)-6);
 oval(x,y+4,w+1,h+1,'#24152f66');oval(x,y+3,w,h,'k');oval(x,y+2,w-1,h-1,'c');oval(x,y+1,w-3,h-3,'b');let r=rng(i*31+7);for(let j=0;j<16;j++)rect(x-w+7+r(2*w-14),y-h+7+r(2*h-12),2,1,j%3?'c':'d');
 if(moon&&dark)moonGlow(x,y-4,20,12);
 if(q){for(let [u,v] of [...bedSpots].sort((p,s)=>p[1]-s[1]))rareArt(k,q.s,x+u,y+round(v*h/18)+5,1,moon);
 if(q.s>2&&day&&i%3!==1)for(let j=0;j<2;j++){let t=T*1.1+i*2+j*3,u=x+round(sin(t)*19),v=y-9+round(cos(t*1.7)*9);rect(u-1,v,3,2,'g');dot(u,v,'k');dot(u,v+1,'k');rect(u-1,v-1-floor(T*12+j)%2,2,1,'w')}
 for(let j=0;j<q.sent;j++){let u=x-8+j*8;rect(u-1,y+h-1,5,5,'k');rect(u,y+h,3,3,'m')}}
 let call=k?bedNeeds(k)||seedRipe(k)||freshGlow(k)||q.s>2&&!q.met:i===spare;
 if(i===spare)spr('seedPacket',x,y+round(sin(T*3)*2));
 if(call&&!panel){let z=y-h-3-round(abs(sin(T*3))*2);rect(x-2,z,5,1,'g');rect(x,z-2,1,5,'g');dot(x,z,'w')}
 hit(k?rarePlants[k][0]:'Empty bed '+(i+1),x-a.pw/2,y-a.ph/2,a.pw,floor(a.ph),()=>openRarePlot(i))
 }
}
// ---- Pages.
let rarePlotID=0,rareID='marshMarigold';
function openRarePlot(i){
 growBeds();let k=bedAt(i);rarePlotID=i;if(state.yard&&!state.yard.beds){bedBook();save();return show('newbeds')}
 if(!k&&!packetIn())return notify('More seeds come in '+waitWords(PACKET-(now()-bedBook().at)));
 if(k){let q=bedPlants()[k];rareID=k;if(q.s>2&&!q.met){q.met=true;gain('flower');fanfare('fresh');save()}if(freshGlow(k)){q.glow=true;fanfare('moonlit');save()}}show('rareplot')
}
const waitWords=t=>{let h=Math.ceil(t/HR);return h>24?'about '+Math.ceil(h/24)+' days':h>1?'about '+h+' hours':'less than an hour'};
function rareBadge(k,x,y){let [,,code]=rarePlants[k];frame(x,y,17,15,redLevels[code][1],'b','w',1);txt(code,x+8,y+4,'k')}
function rareChip(k,y){let s=redLevels[rarePlants[k][2]][0]+' in Britain',w=tw(s)+26,x=X-round(w/2);frame(x,y,w,16,'w','d','h');rect(x+5,y+4,7,6,'b');rect(x+6,y+5,5,4,redLevels[rarePlants[k][2]][1]);txt(s,x+17,y+4,'b','left')}
function bedPicture(k,s,y,h=66){
 let moon=s>2&&!!moonBloom(k);frame(X-85,y,170,h,moon?'#1c1f4d':'#cfe6a8','j',moon?'z':'w');for(let q=0;q<27;q++)line(X-81+q*6,y+h-4,X-80+q*6+q%3-1,y+h-13-q*5%8,moon?q%2?'#2f5a62':'#46738c':q%2?'l':'m');if(moon){for(let i=0;i<14;i++)if(sin(T*2+i)>-.5)dot(X-78+i*47%156,y+5+i*13%26,i%3?'x':'w');moonGlow(X,y+floor(h/2)-4,24,20);spr('moon',X+70,y+14)}
 oval(X,y+h-9,42,6,'k');oval(X,y+h-10,41,5,'c');oval(X,y+h-11,36,3,'b');rareArt(k,s,X,y+h-10,s>2?floor((h-10)/sprites[k].length):3,moon)
}
function newBedsView(){
 let y=modalBox(286,'The rare beds');frame(X-85,y,170,52,'#4c7a3c','j','l');['marshMarigold','pasqueflower','ladysSlipper','springGentian','birdsEye'].forEach((k,i)=>{oval(X-64+i*32,y+42,13,4,'b');spr(k,X-64+i*32,y+32)});
 [['leaf','A seed bank has sent you seeds. These wild plants are in trouble in Britain.'],['snip','Each plant wants its own care. Read the clue, then choose. A wrong guess does no harm.'],['seedPacket','When one flowers, send its seed to wild places. This is for them, not for coins.']].forEach(([k,s],i)=>{let v=y+57+i*47;frame(X-85,v,170,44,'w','d','h');spr(k,X-71,v+22);textBlock(s,X-56,v+6,136,'b','left')});
 btn('See the seeds',X-85,y+204,170,30,()=>show('rareplot'),'green','seedPacket')
}
function rarePlotView(){
 if(!state.yard?.beds)return dismiss();growBeds();let k=bedAt(rarePlotID),x=X-85;
 if(!k){
 k=nextRare();if(!packetIn())return dismiss();let p=rarePlants[k],y=modalBox(289,'Seeds to sow');bedPicture(k,3,y,72);txt(p[0],X,y+80,'j');txt(p[1],X,y+92,'c');rareChip(k,y+105);
 frame(x,y+126,170,56,'w','d','h');textBlock(p[5],X,y+133,160,'b');btn('Sow them here',x,y+189,170,30,()=>{if(sowRare(rarePlotID)){rareID=k}},'green','seedPacket');btn('Not now',x,y+222,170,24,dismiss,'gold');return
 }
 let q=bedPlants()[k],p=rarePlants[k];
 if(q.s>2){
 let y=modalBox(316,p[0]),ripe=seedRipe(k),safe=q.sent>=PATCHES,moon=!!moonBloom(k);bedPicture(k,3,y,84);txt('Listed 2025. Flowers '+(/^(April|May and)/.test(p[4])?'in ':'')+p[4],X,y+92,'c');rareChip(k,y+105);
 frame(x,y+126,170,58,'w','d','h');txt('Your wild patches',X,y+131,'j');
 for(let j=0;j<PATCHES;j++){let u=X-42+j*42,on=j<q.sent;oval(u,y+171,17,5,on?'j':'p');if(on)spr(k,u,y+161,1,false,moon?moonPlant(k):{});else txt('?',u,y+159,'C')}
 txt(safe?moon?'A Moonlit bloom! It glows at night':'Growing in three places in your story':ripe?'Its seed is ripe':'Seed is ripe in '+waitWords(RIPEN-(now()-q.at)),X,y+191,safe?'j':'c');
 if(ripe)btn('Send seed to a new patch',x,y+206,170,30,()=>{if(sendRare(k)){notify(bedPlants()[k].sent<PATCHES?'A new wild patch!':'Three patches! See its graph')}},'green','seedPacket');
 else btn('About this plant',x,y+206,170,30,()=>show('rareplant'),'green','book');
 btn('All plants',x,y+242,62,27,()=>show('rareplants'),'gold');btn('Graph',X-22,y+242,52,27,()=>openPlantStory(k),'gold');btn('Done',X+31,y+242,54,27,dismiss,'gold');return
 }
 if(q.fed){
 let y=modalBox(262,p[0]),t=bedTime(k)-(now()-q.at),a=clamp(1-t/bedTime(k),0,1);bedPicture(k,q.s,y,72);txt(bedSteps[q.s],X,y+80,'j');
 box(x+20,y+94,130,8,'k');rect(x+21,y+95,128,6,'p');rect(x+21,y+95,round(128*a),6,'l');rect(x+21,y+95,round(128*a),1,'m');txt('Grows on in '+waitWords(t),X,y+108,'c');
 frame(x,y+122,170,56,'w','d','h');textBlock(p[5],X,y+129,160,'b');btn('All plants',x,y+188,84,30,()=>show('rareplants'),'gold');btn('Done',X+1,y+188,84,30,dismiss);return
 }
 let y=modalBox(300,p[0]),clue=p[7][q.s][1];bedPicture(k,q.s,y,66);txt(bedSteps[q.s]+'. What does it need?',X,y+74,'j');frame(x,y+87,170,46,'w','d','h');textBlock(clue,X,y+(wrap(clue,158).length>2?93:99),158,'b');
 keys(bedJobs).forEach((job,i)=>{let [s,icon]=bedJobs[job];btn(s,x+i%2*86,y+139+floor(i/2)*37,84,34,()=>{if(tendRare(k,job))notify('Just right!')},'gold',icon)});
 let left=yardLeft();txt(left?'Uses one job. '+left+(left===1?' job':' jobs')+' left today':'No garden jobs left today',X,y+217,'c');btn('Done',x,y+231,170,26,dismiss,'gold')
}
function rarePlantsView(){
 let y=modalBox(336,'Rare plants');growBeds();
 rareIds.forEach((k,i)=>{let v=y+i*28,q=bedPlants()[k];frame(X-85,v,170,26,q?'w':'p','d','h');
 if(!q){txt('Not sent yet',X-54,v+9,'c','left');txt('?',X-70,v+9,'c');return}
 ctx.save();ctx.beginPath();ctx.rect(X-83,v+2,28,21);ctx.clip();rareArt(k,q.s,X-69,v+(q.s>2?22:18),1,!!moonBloom(k));ctx.restore();
 txt(rarePlants[k][0],X-54,v+4,'j','left');txt(q.s<3?bedNeeds(k)?'Needs a job':bedSteps[q.s]:q.sent+' of '+PATCHES+' wild patches',X-54,v+15,bedNeeds(k)?'r':'c','left');rareBadge(k,X+64,v+5);if(moonBloom(k))spr('moon',X+54,v+12,1,false,darkMoon);hit('About '+rarePlants[k][0],X-85,v,170,26,()=>{rareID=k;plantTab=0;show('rareplant')})});
 textBlock('Never dig up a wild plant. It is against the law unless the landowner agrees.',X,y+229,166,'c');let all=plantsMet()===plantIds.length;if(all)btn(onShow('pressed')?'Pressed flowers':'Hang the flowers',X-85,y+258,112,28,()=>placeMoon('pressed'),'gold');btn('Done',all?X+29:X-85,y+258,all?56:170,28,dismiss)
}
let plantTab=0;
function rarePlantView(){
 let k=rareID,q=bedPlants()[k];if(!q)return dismiss();growBeds();let p=rarePlants[k],y=modalBox(330,p[0]),x=X-85,moon=moonBloom(k),card='plant:'+k,date=t=>new Date(t).toLocaleDateString('en-GB');bedPicture(k,q.s,y,72);txt(p[1],X,y+79,'c');rareChip(k,y+91);
 ['Real life','Your plant'].forEach((s,i)=>btn(s,x+i*86,y+111,84,21,()=>{plantTab=i},plantTab===i?'green':'gold'));
 if(!plantTab){
 txt('Listed 2025. Flowers '+(/^(April|May and)/.test(p[4])?'in ':'')+p[4],X,y+138,'c');frame(x,y+149,170,49,'w','d','h');textBlock(p[5],X,y+153,162,'b','center',10);frame(x,y+200,170,52,'#dff0c0','j','w');txt('You can help',X,y+204,'j');textBlock(p[6],X,y+216,162,'b','center',10)
 }else[['flower','First flower',q.s>2?date(q.f):'Not yet'],['leaf','Wild patches',q.sent+' of '+PATCHES],['goalList','In your story',q.s>2?storyNames[plantBand(k)]:'After it flowers'],['moon','Moonlit',moon?'Since '+date(moon):'Not yet']].forEach(([icon,a,b],i)=>{
 let v=y+136+i*25;frame(x,v,170,23,i===3&&moon?'#dfe6ff':'w',i===3&&moon?'z':'d','h');spr(icon,x+13,v+12,1,false,icon==='moon'?darkMoon:{});txt(a,x+26,v+8,'c','left');txt(b,X+79,v+8,'b','right')});
 if(plantTab)txt(moon?'It shines at night. It is only for show.':'Each new flower has a 1 in '+MOONPLANT+' chance.',X,y+240,'c');
 btn('All plants',x,y+256,62,28,()=>show('rareplants'),'gold');btn('Graph',X-22,y+256,52,28,()=>openPlantStory(k),q.s>2?'gold':'off');btn('Card',X+31,y+256,54,28,()=>{if(hasCard(card))openCard(card);else{cardID=card;show('cardhint')}},'gold')
}
// At most one message at a time, and only when there is something to do.
function rareTip(){
 if(menuShut('Garden')||!bedsOpen())return [];growBeds();if(!state.yard.beds)return [['All nine garden plots are clear, and a packet of seeds has come. Tap here to see.',openYard]];
 return keys(bedPlants()).some(freshGlow)?[['Something is glowing in the rare beds! Tap here to see.',openYard]]:packetIn()?[['A packet of rare seeds has come. Tap here to sow it in the garden.',openYard]]:keys(bedPlants()).some(seedRipe)?[['A rare plant has ripe seed. Tap here to send it to a wild place.',openYard]]:keys(bedPlants()).some(bedNeeds)&&yardLeft()?[['A rare plant in the garden needs a little care. Tap here to help it.',openYard]]:[]
}
function validBeds(s){
 const g=s.yard?.beds,time=x=>Number.isSafeInteger(x)&&x>=0&&x<=1e14;if(g==null)return validTown(s);if(typeof g!=='object'||!time(g.at)||!g.plants||typeof g.plants!=='object')return false;
 let list=Object.entries(g.plants);return new Set(list.map(([,q])=>q?.plot)).size===list.length&&list.every(([k,q])=>Object.hasOwn(rarePlants,k)&&q&&bedPlots.includes(q.plot)&&[0,1,2,3].includes(q.s)&&time(q.at)&&typeof q.fed==='boolean'&&typeof q.met==='boolean'&&!(q.fed&&q.s>2)&&Number.isInteger(q.sent)&&q.sent>=0&&q.sent<=PATCHES&&(!q.sent||q.s>2)&&(q.f==null||q.s>2&&time(q.f))&&(q.glow==null||q.glow===true)&&(q.sends==null||Array.isArray(q.sends)&&q.sends.length===q.sent&&q.sends.every(time)))&&validTown(s)
}
