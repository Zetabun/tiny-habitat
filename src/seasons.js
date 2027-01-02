// Season finds, prizes and pages.
function seasonOpen(){return !practice&&state.known.length>4}
function seasonBook(){return state.season??={got:[],at:0,seen:'',told:''}}
function inPrime(k,n=now()){return seasonOpen()&&seasonLikes[k]===seasonOf(n)}
const dayCount=n=>{let d=new Date(n);return round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DAY)};
// The find lying on the map now, if there is one, and how many days until the next.
function findWait(n=now()){let b=state.season;return !b?.at||b.at>n?0:max(0,FINDDAYS-(dayCount(n)-dayCount(b.at)))}
function seasonFind(n=now()){
 if(!seasonOpen())return null;
 let s=seasonOf(n),id=[0,1,2,3].map(i=>s*4+i).find(i=>!state.season?.got.includes(i));if(id==null||findWait(n))return null;
 let open=openAreas(),spots=sites.map((_,i)=>i).filter(i=>!farSide(i)&&!spotShut(i,open)),r=rng((new Date(n).getFullYear()*16+id)*7919);r(9);return {id,spot:spots[r(spots.length)]}
}
function takeFind(){
 let q=seasonFind();if(!q)return;let b=seasonBook();
 b.got.push(q.id);b.at=floor(now());state.coins+=FINDPAY;gain('season');justFound=q.id;fanfare('star');show('seasonfound');save()
}
function openSeason(s=seasonOf()){if(!seasonOpen())return;seasonTab=s;findPick=-1;seasonBook().seen=seasonKey();show('season');save()}
// Says so once when a new season begins, as soon as nothing else is on the screen.
function announceSeason(){
 if(!seasonOpen()||panel||game||watching||zoom||tool||document.hidden||until>now()||state.season?.told===seasonKey())return;
 seasonBook().told=seasonKey();notify(seasonNames[seasonOf()]+' is here! Look at the map');save()
}
const dateWords=n=>new Date(n).toLocaleDateString('en-GB',{day:'numeric',month:'long'});
function seasonStarts(s){let n=now();for(let i=0;i<4&&(i===0||seasonOf(n)!==s);i++)n=seasonEnds(n);return n}
function mapFind(q,u,v){
 let a=u-9,b=v+8-round(abs(sin(T*3))*3);oval(a,v+15,6,2,'#24152f66');alpha(.45+.25*sin(T*4),()=>oval(a,b,9,9,'h'));spr(seasonFinds[q.id][1],a,b);
 for(let i=0;i<3;i++)if(sin(T*4+i*2.1)>.2)dot(a+[-9,8,3][i],b+[-5,-7,-10][i],'w');hit('Pick up the find',a-12,v-4,24,24,takeFind)
}
function seasonPicture(s,x,y,w,h){
 frame(x-2,y-2,w+4,h+5,'n','a','j');ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();gardenView(x,y,w,h,s===3?'cloud':'sun',s===seasonOf()?clockPhase():'Day',s);ctx.restore()
}
// The season, on the map itself: snow with no reason given looks like a fault.
function seasonLine(y,eggs){
 let s=seasonOf(),words=seasonNames[s]+(eggs?'':' until '+dateWords(seasonEnds()-1)),x=eggs?X-7:X-79;spr('smS'+s,x,y+4);txt(words,x+9,y,'j','left');rect(x+9,y+9,tw(words),1,'m');
 txt(state.known.length+'/'+kinds.length,X+84,y,'c','right');
 hit('About the season',x-7,y-4,X+48-x+7,16,()=>show('seasonwhy'));hit('Species found',X+50,y-4,36,16,()=>notify(state.known.length+' of '+kinds.length+' species found'))
}
const seasonLand=['Blossom opens and the grass turns fresh and green.','The trees are in full leaf and everything is green.','Leaves turn red and gold, then blow away in the wind.','Snow covers the land, and cloudy days bring more of it.'];
function seasonWhyView(){
 let s=seasonOf(),next=(s+1)%4,open=seasonOpen(),y=modalBox(293,seasonNames[s]+' on the map'),x=X-85;
 seasonPicture(s,x+2,y+2,166,52);
 [['smS'+s,'The map follows the calendar in Britain. '+seasonNames[next]+' starts on '+dateWords(seasonEnds())+'.'],['leaf',seasonLand[s]],
 ['paw',open?'Some critters come more often in '+seasonNames[s].toLowerCase()+'. A green arrow marks them.':'Find 5 species and the season will change who comes to your traps too.'],
 ['temp','The season does not change how warm your tanks are.']].forEach(([icon,line],i)=>{let v=y+62+i*38;frame(x,v,170,36,'w','d','g');spr(icon,x+16,v+17);let n=wrap(line,132).length;textBlock(line,x+32,v+18-n*5,132,'b','left',10)});
 if(open){btn('Seasons',x,y+219,84,29,()=>openSeason(),'green','leaf');btn('Wildlife map',X+1,y+219,84,29,()=>show('wild'),'gold')}else btn('Wildlife map',x,y+219,170,29,()=>show('wild'),'green','map')
}
const inkAll=()=>Object.fromEntries(keys(P).map(c=>[c,'c']));
function seasonView(){
 let y=modalBox(346,'Seasons'),x=X-85,s=seasonTab,on=s===seasonOf(),n=seasonGot(s),k=seasonKeys[s],piece=seasonPieces[k],done=n===4,wait=findWait();
 seasonNames.forEach((a,i)=>btn(a,x+i*43,y-3,41,21,()=>{seasonTab=i;findPick=-1},i===s?'green':'gold'));
 seasonPicture(s,x+2,y+23,166,47);
 txt(on?seasonNames[s]+' ends on '+dateWords(seasonEnds()-1):'Starts on '+dateWords(seasonStarts(s)),X,y+77,'b');
 for(let i=0;i<4;i++){
 let id=s*4+i,has=state.season?.got.includes(id),u=x+i*43,a=y+88,pick=has&&findPick===id;
 frame(u,a,41,34,pick?'y':has?'w':'D',pick?'j':has?'d':'B',pick?'m':has?'g':'C');
 if(has)spr(seasonFinds[id][1],u+20,a+16);else{spr(seasonFinds[id][1],u+20,a+16,1,false,Object.fromEntries(keys(P).map(c=>[c,'C'])));txt('?',u+20,a+13,'b')}
 hit(has?seasonFinds[id][0]:'Missing find '+(i+1),u,a,41,34,()=>{if(has){findPick=findPick===id?-1:id;chime(520)}else notify(on?'It will turn up on the map':'Look for it in '+seasonNames[s].toLowerCase())})
 }
 if(findPick>=0){txt(seasonFinds[findPick][0],X,y+126,'j');textBlock(seasonFinds[findPick][2],X,y+138,168,'b','center',10)}
 else if(!done&&on&&seasonFind()){txt('Something is lying on the map!',X,y+127,'j');btn('Go and look',X-50,y+139,100,23,()=>show('wild'),'green','map')}
 else textBlock(done?'You have found all four!':on?n?'The next find turns up in '+(wait===1?'1 day':wait+' days')+'.':'Finds turn up on the Wildlife map, one at a time.':'Any you miss come back every '+seasonNames[s].toLowerCase()+'.',X,y+134,164,done?'j':'b','center',10);
 let v=y+169;frame(x,v,170,50,done?'#e8f4c8':'w',done?'j':'d','g');ctx.save();ctx.beginPath();ctx.rect(x+3,v+3,46,44);ctx.clip();if(done)seasonArt(k,x+25,v+47,1);else alpha(.35,()=>seasonArt(k,x+25,v+47,1));ctx.restore();
 txt(piece[0],x+56,v+7,'j','left');if(done){textBlock(piece[6],x+56,v+19,64,'b','left',9);btn(onShow(k)?'See it':'Place',x+123,v+13,43,24,()=>placeMoon(k),'green')}
 else{textBlock('Find all four to earn it, and a card.',x+56,v+19,108,'b','left',9);for(let i=0;i<4;i++){rect(x+130+i*9,v+8,7,7,'k');rect(x+131+i*9,v+9,5,5,i<n?'l':'D')}}
 let list=kinds.filter(a=>seasonLikes[a]===s),step=170/list.length;v=y+222;frame(x,v,170,47,'w','d','g');txt(on?'Easier to catch now':'Easier to catch in '+seasonNames[s].toLowerCase(),X,v+5,'j');
 list.forEach((a,i)=>{let u=round(x+step*(i+.5)),known=met(a);spr(a,u,v+27,1,false,known?{}:inkAll());if(!known)txt('?',u,v+37,'c')});
 almanacTabs(x,y+274)
}
function seasonFoundView(){
 let q=seasonFinds[justFound];if(!q)return dismiss();
 let s=floor(justFound/4),n=seasonGot(s),done=n===4,k=seasonKeys[s],y=modalBox(done?310:264,(s===2?'An ':'A ')+seasonNames[s].toLowerCase()+' find!'),x=X-85,close=()=>show('wild');
 hits.at(-1).fn=close;
 seasonPicture(s,x+2,y+2,166,72);alpha(.55,()=>oval(X,y+38,30,30,'h'));spr(q[1],X,y+38+round(sin(T*2)),3);for(let i=0;i<7;i++)if(sin(T*3+i*1.7)>0)dot(X+round(cos(i*.9)*36),y+38+round(sin(i*.9)*28),'w');
 txt(q[0],X,y+83,'j','center',2);textBlock(q[2],X,y+106,160,'b');
 txt('+'+FINDPAY+' coins',X-4,y+148,'c','right');for(let i=0;i<4;i++){let u=X+8+i*12;rect(u,y+146,10,10,'k');rect(u+1,y+147,8,8,i<n?'l':'D');if(i<n)rect(u+1,y+147,8,2,'m')}
 let v=y+164;
 if(done){frame(x,v,170,56,'#e8f4c8','j','w');ctx.save();ctx.beginPath();ctx.rect(x+3,v+3,50,50);ctx.clip();seasonArt(k,x+27,v+53,1);ctx.restore();txt('You found all four!',x+110,v+7,'j');textBlock('The '+seasonPieces[k][0].toLowerCase()+' is yours, for your shop floor.',x+110,v+20,108,'b','center',10);v+=60}
 else {txt(4-n===1?'One more to find this season':(4-n)+' more to find this season',X,v+2,'c');v+=6}
 v=y+(done?308:262)-68;
 if(done)btn('Place it',x,v,84,27,()=>placeMoon(k),'gold');else btn('Seasons',x,v,84,27,()=>openSeason(s),'gold');btn('Lovely!',X+1,v,84,27,close)
}
// Fills the seasons page of the card folder with what the four sets earn.
function seasonShelf(x,y){
 frame(x,y,166,72,'w','d','g');rect(x+4,y+60,158,3,'c');rect(x+4,y+60,158,1,'e');
 seasonKeys.forEach((k,i)=>{let u=x+22+i*41,has=seasonGot(i)===4;if(has)seasonArt(k,u,y+60,1);else alpha(.28,()=>seasonArt(k,u,y+60,1))});
 textBlock('Each season has four finds. Find them all for a card and a piece for your shop.',X,y+83,160,'b');
 if(seasonOpen())hit('Seasons',x,y,166,72,()=>openSeason())
}
// The four pieces for the shop floor. Laid out like shopPieces, never bought or sold, and they count towards cosy hearts.
function seasonArt(k,x,y,dir=1){
 const sway=round(sin(T*1.1)*.8);
 if(k==='blossomtree'){
 seasonPot(x,y,'s','q','z');for(let j=0;j<17;j++){let a=x-1+round(sin(j/6)*2);rect(a-1,y-10-j,5,1,'k');rect(a,y-10-j,3,1,'c');dot(a,y-10-j,'d')}line(x+1,y-19,x+9,y-26,'k',3);line(x+1,y-20,x+9,y-26,'c');line(x,y-17,x-9,y-23,'k',3);line(x,y-18,x-9,y-23,'c');
 let blobs=[[-10,-27,7],[10,-29,7],[0,-34,9],[-5,-25,6],[6,-24,5]];for(let [a,b,r] of blobs)oval(x+a+sway,y+b,r+1,r,'#7d3f68');for(let [a,b,r] of blobs)oval(x+a+sway,y+b,r,r-1,'#e795b4');for(let [a,b,r] of blobs)oval(x+a-1+sway,y+b-2,r-2,r-3,'#ffc3d2');
 for(let i=0;i<11;i++){let a=x-13+(i*17)%27+sway,b=y-38+(i*11)%17;rect(a,b,2,2,i%3?'#fff0f0':'#bd6790')}
 for(let i=0;i<3;i++){let q=(T*.22+i*.33)%1;rect(x-12+i*11+sin(q*8+i)*3,y-22+q*20,2,1,'#ffc3d2')}
 }else if(k==='sunflowers'){
 frame(x-12,y-13,25,12,'d','b','f');for(let i=0;i<3;i++)rect(x-6+i*6,y-10,1,8,'c');rect(x-12,y-9,25,2,'B');rect(x-10,y-15,21,3,'b');
 for(let [a,h,q] of [[-7,22,0],[7,24,2],[0,33,1]]){let m=round(sin(T*1.1+q)*1.2),u=x+a+m,v=y-h-7;line(x+a,y-14,u,v,'k',3);line(x+a+1,y-14,u+1,v,'l');leaf(x+a+1,y-14-h*.4,q%2?1:-1,6,'j','m');
 for(let i=0;i<10;i++){let c=i*.628;oval(u+1+cos(c)*6.6,v+sin(c)*6.6,2,2,'k')}for(let i=0;i<10;i++){let c=i*.628;rect(u+1+round(cos(c)*5.6)-1,v+round(sin(c)*5.6)-1,3,3,i%2?'g':'f')}oval(u+1,v,4,4,'g');oval(u+1,v,3,3,'c');oval(u+1,v,1,1,'b');dot(u,v-2,'d');dot(u+2,v+1,'d')}
 let u=x+4+sin(T*1.7)*11,v=y-40+sin(T*3.1)*3;rect(u,v,3,2,'g');dot(u+1,v,'k');rect(u,v-1-floor(T*12)%2,2,1,'w')
 }else if(k==='pumpkins'){
 rect(x-15,y-6,31,6,'k');rect(x-14,y-5,29,4,'d');rect(x-14,y-5,29,1,'f');for(let i=0;i<9;i++)rect(x-13+i*3,y-8+i%2,4,2,i%3?'g':'e');
 let one=(u,v,a,b)=>{oval(u,v,a+1,b+1,'k');oval(u,v,a,b,'#c65a24');oval(u-1,v-1,a-1,b-1,'#ec8433');for(let d of [-1,0,1])rect(u+d*round(a*.55),v-b+2,1,b*2-4,'#b24d22');rect(u-round(a*.75),v-round(b*.45),1,round(b*.7),'#ffc261');rect(u-1,v-b-4,3,4,'k');rect(u,v-b-3,1,4,'#61a43f');leaf(u+2,v-b-1,1,5,'j','l')};
 one(x-7,y-13,8,6);one(x+8,y-12,7,5);one(x+1,y-26,9,7);
 // The one on top is hollow, with a candle inside.
 let c=sin(T*7)>.3?'h':'g';rect(x-4,y-28,3,3,'b');rect(x+3,y-28,3,3,'b');rect(x-4,y-27,2,2,c);rect(x+4,y-27,2,2,c);rect(x-4,y-23,10,2,'b');rect(x-3,y-23,8,1,c);dot(x-1,y-22,c);dot(x+3,y-22,c)
 }else if(k==='starfir'){
 seasonPot(x,y,'r','o','b');rect(x-2,y-13,5,5,'k');rect(x-1,y-13,3,5,'c');
 for(let i=0;i<3;i++)for(let j=0;j<12;j++){let w=3+i*2+floor(j*.75),v=y-39+i*9+j;rect(x-w-1,v,2*w+3,1,'k');rect(x-w,v,2*w+1,1,j>9?'#1b4640':'#2a6a4d');rect(x-w,v,max(1,floor(w*.8)),1,j>9?'#2a6a4d':'#4b9658');if(j===11)rect(x-w-1,v+1,2*w+3,1,'k')}
 for(let i=0;i<11;i++){let v=y-35+i*2.4,w=2+i*.8,u=x+round(sin(i*2.3)*w),lit=sin(T*2.4+i*1.9)>-.2,c=['r','g','q','I'][i%4];if(lit)alpha(.3,()=>oval(u,v,2,2,c));rect(u,v,2,2,lit?c:'B')}
 for(let i=0;i<5;i++)rect(x-9+i*4+(i%2),y-32+i*5%21,3,1,'w');
 let g=.25+.12*sin(T*2);alpha(g,()=>oval(x,y-41,7,7,'h'));rect(x-1,y-45,3,8,'k');rect(x-4,y-43,9,4,'k');rect(x,y-44,1,6,'g');rect(x-3,y-42,7,2,'g');rect(x-1,y-41,3,2,'h')
 }
}
function seasonPot(x,y,c,hi,lo){for(let j=0;j<9;j++){let w=9-floor(j/3);rect(x-w-1,y-9+j,2*w+3,1,'k');rect(x-w,y-9+j,2*w+1,1,c);rect(x-w,y-9+j,3,1,hi);rect(x+w-2,y-9+j,3,1,lo)}rect(x-8,y,17,1,'k');rect(x-11,y-12,23,4,'k');rect(x-10,y-11,21,2,c);rect(x-10,y-11,21,1,hi)}
function moonVine(x,y,d){
 let night=clockPhase()==='Night'||T<bloomUntil&&T>bloomUntil-20;
 copyOf('moonvine'+d,[x-10,y-6,20,76],()=>{for(let i=0;i<64;i++){let u=x+round(sin(i/7+d)*1.6);rect(u,y+i,1,1,i%5<3?'j':'a');if(i%11===4)leaf(u,y+i+2,i%2?d:-d,5,'a','l')}});
 [[7,5],[27,7],[48,5]].forEach(([v,q],i)=>{
 let u=x+d*q+round(sin((v+3)/7+d)),b=y+v+round(sin(T*.9+i+d)*.6);line(x,b+3,u,b+1,'j');
 if(!night){rect(u-1,b-3,3,5,'k');rect(u-1,b-3,2,4,'D');rect(u-1,b-3,1,3,'w');dot(u,b+1,'l');return}
 alpha(.2+.06*sin(T*1.7+i),()=>{oval(u,b,8,7,'x');oval(u,b,5,5,'w')});
 for(let a=0;a<5;a++)oval(u+round(cos(a*1.257-1.57)*2.4),b+round(sin(a*1.257-1.57)*2.4),2,2,'#b9d2ff');
 for(let a=0;a<5;a++)dot(u+round(cos(a*1.257-1.57)*3),b+round(sin(a*1.257-1.57)*3),'w');rect(u-1,b-1,3,3,'w');dot(u,b,'g')
 })
}
function moonPool(x,y,i){
 for(let a=0;a<16;a++){let q=a*Math.PI/8;rect(x+round(cos(q)*18)-1,y+round(sin(q)*13)-1,2,2,a%3?'#c3d4fb':'w')}
 if(clockPhase()!=='Night')return;
 let b=round(sin(T*.8+i)),u=x-4,v=y-1;
 alpha(.28,()=>{oval(u,v,11,8,'#9db8ff');oval(u,v,8,6,'#d8e4ff')});
 for(let j=-4;j<5;j++){let w=round(Math.sqrt(18-j*j)),c=j*j<10?round(2-Math.sqrt(10-j*j)):2;rect(u-w+(j>1?b:0),v+j,max(1,min(w,c)+w),1,j>1?'#d8e4ff':'w')}
 for(let j=0;j<4;j++)if(sin(T*2.4+j*1.7+i)>0)rect(x+[7,-12,10,2][j],y+[-5,5,4,8][j],[4,3,2,4][j],1,'x')
}
// Each discovery is a permanent collectible with one movable display copy.
const treasures=[
 ['River opal','Uncommon','A smooth stone that flashes blue in the light.'],
 ['Amber fern','Uncommon','A tiny leaf trapped inside a drop of amber.'],
 ['Spiral fossil','Rare','A curled shell left by a long vanished sea.'],
 ['Twisted driftwood','Rare','A weathered arch for a quiet corner.'],
 ['Mooncap','Rare','A blue mushroom that glows after dusk.'],
 ['Sunken arch','Exceptional','A mossy relic from a tiny garden.'],
 ['Prism rose','Exceptional','This flower changes colour as you watch.'],
 ['Star geode','Legendary','A glimmering pocket of violet crystals.']
];
function findIcon(id,x,y){
 oval(x,y+5,8,2,'#23152d55');
 if(id===0){oval(x,y,7,5,'z');oval(x,y-1,6,4,'q');oval(x-1,y-2,4,3,'u');rect(x-3,y-4,4,1,'w')}
 if(id===1){oval(x,y,6,7,'c');oval(x,y-1,5,6,'f');leaf(x-3,y+2,1,8,'d','g');rect(x-2,y-5,3,1,'w')}
 if(id===2){oval(x,y,8,6,'c');oval(x,y-1,7,5,'h');for(let j=0;j<40;j++)dot(x+j*.14*cos(j*.36),y-1+j*.11*sin(j*.36),'d')}
 if(id===3){spr('twigs',x-3,y);spr('log',x+2,y-1);leaf(x,y-3,1,8,'j','m')}
 if(id===4){if(clockPhase()!=='Day')alpha(.25,()=>oval(x,y,13,10,'u'));rect(x-1,y-2,3,8,'w');oval(x,y-3,7,4,'z');oval(x,y-4,6,3,'q');dot(x,y-5,'w');rect(x-4,y-6,2,2,'x')}
 if(id===5){for(let d of [-1,1])for(let j=0;j<3;j++)frame(x+d*6-3,y-j*4,6,6,'C','B','D',1);frame(x-8,y-10,16,5,'C','B','D');leaf(x+6,y-8,-1,8,'j','m')}
 if(id===6){spr('flower',x,y);bloom(x,y-5,['i','u','y','#db9bea'][floor(T)%4],2)}
 if(id===7){spr('rock',x,y+2);spr('gem',x,y-3,1,false,{q:'#c689ff',s:'#7548ac',u:'#f3caff'})}
 if(sin(T*2+id)>.3){rect(x+7,y-10,1,5,'w');rect(x+5,y-8,5,1,'w')}
}
function searchFind(t,n,via){
 let bag=state.finds??=[];
 if(bag.length===treasures.length)return '';
 let day=dateKey(n);
 if(via!=='forage'){
 if(t.findDay===day)return '';
 t.findDay=day;if(Math.random()>(via==='gift'?.36:.18)*(.5+.1*statOf(t.pet,4)))return ''
 }
 if(bag.length&&Math.random()>.47)return '';
 let pool=treasures.map((_,i)=>i).filter(i=>!bag.includes(i)),weight=[35,25,15,10,8,4,2,1],r=Math.random()*100;
 let id=pool.find(i=>(r-=weight[i])<0);
 if(id==null){
 if(via!=='forage'||(state.misses=(state.misses||0)+1)<5)return '';
 id=pool[0]
 }
 historyEvent(t,n,'gem','Found '+treasures[id][0]+'.');state.misses=0;bag.push(id);countEvent(t,'found');
 if(t.pet)thought(t.pet,n,'We found a '+treasures[id][0]+'!','gem');
 if(via!=='forage'&&!watching)notify('Found '+treasures[id][0]);
 return treasures[id][0]
}
function findArt(t){
 for(let d of t.displays||[]){let [x,y]=tilePoint(d.i);findIcon(d.id,x,y-2);
}
}
function findsView(){
 let y=hubBox(seasonOpen()||introOpen('below')?341:306,'Rare finds'),bag=state.finds||[];
 txt(bag.length+'/8  collected',X,y+1,'j');
 treasures.forEach(([s,rank],i)=>{
 let u=X-85+i%2*86,v=y+16+49*floor(i/2),owned=bag.includes(i);
 frame(u,v,83,47,owned?'w':'h','d','w');
 if(owned)findIcon(i,u+41,v+14);else spr('lock',u+41,v+14);
 txt(owned?s:'???',u+41,v+25,'b');txt(rank,u+41,v+36,'c');
 hit(owned?s:'Mystery find '+i,u,v,83,47,()=>{if(!owned)return notify('Try Explore - Forage');findID=i;show('find')})
 });
 textBlock('Forage, tidy the tank or look for a gift from your resident.',X,y+215,164);
 let both=seasonOpen()&&introOpen('below');
 if(seasonOpen())btn('Seasons',X-82,y+244,both?80:164,28,()=>openSeason(),'green');if(introOpen('below'))btn(both?'In the ground':'Found in the ground',both?X+2:X-82,y+244,both?80:164,28,()=>show('dugfinds'),'green')
}
function storedAt(id){return state.tanks.findIndex(t=>t.displays?.some(d=>d.id===id))}
function storeFind(id){for(let t of state.tanks)if(t.displays)t.displays=t.displays.filter(d=>d.id!==id)}
function placeFind(t,i){
 if(!isTile(i)||!state.finds?.includes(findID))return;
 let a=t.cells[i];if(a.o||a.ref!=null||t.displays?.some(d=>d.i===i))return notify('Choose a clear tile');
 storeFind(findID);(t.displays??=[]).push({id:findID,i});tool='';notify('On display');save()
}
function findView(){
 let [s,rank,story]=treasures[findID],y=modalBox(245,s),bay=storedAt(findID);
 findIcon(findID,X,y+17);txt(rank,X,y+37,'j');textBlock(story,X,y+56,145);
 txt(bay<0?'Stored in your book':'On display in '+bayName(bay).toLowerCase(),X,y+93,'c');
 btn(bay<0?'Place in tank':'Move to this tank',X-79,y+111,158,27,()=>{if(!tank())return notify('Select a tank first');scene='home';dismiss();tool='display'});
 if(bay>=0)btn('Store in book',X-79,y+143,158,25,()=>{storeFind(findID);save()},'gold');
 btn('All finds',X-79,y+174,158,25,()=>show('finds'),'gold')
}
