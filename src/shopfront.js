// The front of the shop, its colours, and how people are drawn.
// The shop floor, the counter and the tank use the same unlocked finishes.
const finishes=[
 ['Shelves','Walnut','Sea glass','Cherry','Honey oak'],
 ['Wallpaper','Timber','Herringbone','Berry leaf','Fern print'],
 ['Floor','Pine','Chequer','Rose tiles','Slate'],
 ['Lighting','Warm','Ice blue','Sunset','Fireflies'],
 ['Tank view','Natural','Lagoon','Sunrise','Starlight'],
 ['Awning','Moss','Marine','Strawberry','Marigold'],
 ['Window','Clear','Snowfall','Petal fall','Orchids']
];
const swatches=[
 ['c','d','f','b','#613738','h','g','j','l'],
 ['#265366','#307586','#8adecf','#193447','#215068','x','u','s','q'],
 ['#8a3546','#af4a56','#f29382','#52233a','#68273e','i','o','r','i'],
 ['#98572f','#c58336','#ffdb77','#5f3630','#6d4824','y','y','e','g']
];
function pick(n){return state.street?.styles[n]||0}
const finishRank=(g,k)=>k===0?1:k===1?1:k===2?2:g===6?4:3;
function timber(x,y,w,h,seed){
 let a=swatches[pick(0)],r=rng(seed);
 frame(x,y,w,h,a[0],a[3],a[2],1);
 for(let j=0;j<w/8;j++)rect(x+r(w-10)+2,y+3+r(h-5),3+r(5),1,r(2)?a[1]:a[3])
}
function paper(x,y,w,h,k=pick(1)){
 let a=swatches[k];
 rect(x,y,w,h,a[3]);
 for(let i=0;i<w-5;i+=10){
 rect(x+i,y,8,h,a[4]);rect(x+i,y,1,h,a[0]);
 if(k)for(let j=3;j<h-6;j+=11){
 let u=x+i+4,v=y+j;
 line(u-3,v,u,v+3,a[1]);line(u+3,v,u,v+3,a[1]);
 if(k>=2){rect(u-2,v,2,2,a[1]);rect(u+1,v,2,2,a[1]);dot(u,v+4,a[2])}
 }
 }
}
function tiles(x,y,w,h,k=pick(2)){
 let a=[['c','d'],['#4c746c','#b7d4ac'],['#bc6761','#d88b70'],['#373c57','#586080']][k];
 rect(x,y,w,h,'b');
 for(let j=0;j<h;j+=9)for(let i=0;i<w;i+=18){
 rect(x+i,y+j,min(17,w-i),min(8,h-j),a[(i/18+j/9)%2]);rect(x+i,y+j,min(17,w-i),1,k?'D':'e')
 }
}
function canopy(x,y,w){
 let a=swatches[pick(5)];
 for(let j=0;j<w;j+=8){let u=x+j,alt=(j/8)%2;box(u,y,8,8,alt?a[7]:'h',1);rect(u,y+1,8,3,alt?a[8]:'w');rect(u+2,y+7,4,2,alt?a[7]:'p')}
}
function tankScape(x,y,w,h){
 let k=pick(4);if(!k)return;
 let [sky,land,glow]=[[],['s','t','u'],['i','#b95f54','h'],['#27264e','#47417a','x']][k];
 rect(x,y,w,h,sky);
 oval(x+round(w*.7),y+floor(h*.45),max(3,floor(h*.24)),max(3,floor(h*.24)),glow);
 for(let i=0;i<w;i+=5){
 let z=round(h*(.16+.13*sin(i*.17)+.12*cos(i*.32)));
 rect(x+i,y+h-z,min(5,w-i),z,land);
 dot(x+i,y+2+(i*17)%max(2,h-4),glow);
 if(k===3&&sin(T+i)>.2)rect(x+i,y+2+(i*17)%max(2,h-4),2,1,'w')
 }
}
function seasonal(x,y,w,h){
 let k=pick(6);if(!k)return;
 if(k===3){for(let d of [-1,1])for(let i=0;i<3;i++){
 let u=x+w/2+d*(w/2-12-9*i);line(u,y+h,u+d*2,y+h-17-i*5,'j',2);
 bloom(u+d*2,y+h-17-i*5,i%2?'i':'#faace0',3);leaf(u,y+h-7,d,9,'j','l')
 }return}
 for(let i=0;i<34;i++){let u=x+4+(i*29+w+sin(T+i)*4)%(w-8),v=y+(i*17+T*(8+i%12))%h;
 rect(u,v,k===2?3:2,2,k===1?'w':'i');if(k===2)dot(u+2,v-1,'w')}
}
// ---- People. Each is built from a head, a body, two arms and legs, drawn facing right and mirrored to face left.
// Heads: 1 skin, 2 its shade, 3 blush, 4 to 6 hair, 7 to 9 clothes. The eyes are drawn here, so everyone can blink and look about.
const looks=[
 ['poppy','p','#dd9a7c','f','g','e','r','o','#a8372f'],['idris','#b97651','#96583c','b','c','#3a2630','t','v','a'],
 ['mina','p','#dd9a7c','A','B','#38394b','z','s','n'],['noah','#df9963','#bd7748','d','e','c','j','l','a'],
 ['ada','p','#dd9a7c','D','w','C','#99508d','#c077b4','#6f3869'],['theo','#94543c','#743f30','#30212d','A','#201620','s','q','z'],
 ['mabel','p','#dd9a7c','c','d','b','j','l','a'],['alfie','p','#dd9a7c','c','d','b','j','l','a']
].map(([id,...a])=>({id,swap:{1:a[0],2:a[1],3:['#b97651','#94543c'].includes(a[0])?a[1]:'i',4:a[2],5:a[3],6:a[4],7:a[5],8:a[6],9:a[7]}}));
// One part, with its middle column on x and its top row on y.
function part(id,x,y,flip,swap){
 let rows=sprites[id],w=rows[0].length,l=x-(w-1)/2;
 rows.forEach((row,j)=>{for(let i=0;i<w;){let c=row[i],n=i+1;while(row[n]===c)n++;if(c!=='.')rect(flip?l+w-n:l+i,y+j,n-i,1,swap[c]||c);i=n}})
}
const lookOf=id=>looks[id===6&&keeperOf().man?7:id];
// A blink every few seconds, a different moment for everyone, and now and then two in a row.
function blinking(id){let t=(T+id*1.7)%(4.3+id*.31);return t<.13||t>.32&&t<.43&&floor((T+id*1.7)/(4.3+id*.31))%3===0}
function personHead(id,x,y,flip,glance=0){
 let {id:name,swap}=lookOf(id),d=flip?-1:1;part(name+'Head',x,y,flip,swap);
 for(let e of [-3,5]){
 let u=x+d*(e+.5)-.5,v=y+23;
 if(blinking(id))rect(u-1,v+1,4,1,swap[6]==='#201620'?'k':swap[1]==='p'?'b':'k');
 else{rect(u,v-1,2,4,'k');rect(u+(glance>0?1:0),v-1,1,1,'w')}
 }
}
// stride runs from -1 to 1 through a step. Seated people hang their legs over the edge.
function customerArt(id,x,y,stride=0,dir=1,sit=false){
 let {id:name,swap}=lookOf(id),flip=dir<0,step=sit||!stride?0:stride>.45?1:stride<-.45?-1:2,d=flip?-1:1;
 x=round(x);y=round(y);oval(x,y-1,13,3,'#2d172866');
 let up=step===2?1:0,breath=!step&&sin(T*1.8+id)>.35?1:0,hip=y-(sit?9:13)-up,neck=hip-13+breath;
 part('legs'+(sit?'Sit':step===1?'A':step===-1?'B':step?'Pass':'Stand'),x,hip,flip,swap);
 let swing=step===1?0:step===-1?2:1;
 part('arm'+(2-swing),x+d*10,neck+2,flip,swap);part(name+'Body',x,neck,flip,swap);part('arm'+swing,x-d*9,neck+2,flip,swap);
 personHead(id,x,neck-31,flip,sin(T*.7+id*2)>.6?1:0)
}
let enteredAt=0,lastCaller=-1;
function aisle(y){
 let id=caller(),s=shopData(),h=H-44-y;
 tiles(X-95,y,190,h);
 if(menuShut('Counter')){
 frame(X-86,y+6,172,h-12,'D','B','h');spr('lock',X-70,y+h/2);txt('Visitors are on their way',X+9,y+h/2-10,'b');txt(menuShut('Counter'),X+9,y+h/2+3,'c');hit('Visitors',X-87,y,174,h,()=>notify(menuShut('Counter')));lastCaller=-1;return
 }
 if(id<0){
 frame(X-86,y+6,172,h-12,'h','d','w');spr('shop',X-66,y+h/2);txt(waitLabel(),X+9,y+h/2-10,'b');txt('Open my shop',X+9,y+h/2+3,'j');
 hit('Open my shop',X-87,y,174,h,door('My shop',openShopfront));lastCaller=-1;return
 }
 if(lastCaller!==id){enteredAt=T;lastCaller=id}
 let i=bestBay(id),t=state.tanks[i],d=i%2?1:-1;
 let age=max(0,T-enteredAt),cycle=age%22,walk=cycle>9&&cycle<12||cycle>16&&cycle<19;
 let u=age<1.6?105-age*26:cycle<=9?64:cycle<12?64-(cycle-9)*42:cycle<=16?-62:cycle<19?-62+(cycle-16)*42:64;
 let x=X+d*u,side=x<X?1:-1;
 customerArt(id,x,y+h-3,age<1.6||walk?sin(T*13):0,age<1.6?-d:walk?(cycle<12?-d:d):side);
 if(!walk||abs(u)>60){
 let a=X+side*21,v=y+floor((h-40)/2);
 frame(a-67,v,134,40,'w','d','g');
 txt(locals[id][0]+'   /   Tap to chat',a,v+7,'j');
 let lineText=cycle<6?remark(id,t):cycle<13?'I have a request!':s.regulars[id]?'Lovely to be back!':'What a little gem!';
 txt(lineText,a,v+22,'b');
 }else spr('heart',x+18,y+10+sin(T*4));
 hit('Talk to '+locals[id][0],X-94,y,188,h,meetCustomer)
}
function shopSign(top){
 let s=shopData(),y=top-31;
 frame(X-92,y,184,21,'a','n','t');
 txt(s.name,X-85,y+6,'w','left');
 for(let j=0;j<6;j++){let u=X-86+5*j;rect(u,y+16,4,2,j<reputation()?'g':'n')}
 // Once there are a few bays, the sign also swaps between the shelf and the large rack.
 let swap=state.rack||state.slots>2||sunRoomOpen()||state.sunny,rank='Rank '+reputation();
 if(!swap){txt(rank+(menuShut('My shop')?'':'  /  My shop'),X+84,y+6,'h','right');return hit('My shop',X-93,y-1,186,23,door('My shop',openShopfront))}
 if(tw(s.name)+tw(rank)<100)txt(rank,X+20,y+6,'h','right');hit('My shop',X-93,y-1,117,23,door('My shop',openShopfront));
 if(sunRoomOpen()||state.sunny){
 let alerts=l=>l.filter(i=>bayAlert(state.tanks[i])).length,here=rackSide?'rack':sunSide?'sunshelf':'bays';
 [['bays','bays','Tank shelf',true,smallTanks(),()=>showRack(false)],['rack','tankIcon','Large rack',!!state.rack,largeTanks(),()=>state.rack?showRack(true):show('bigrack')],['sunshelf','sun','Sun shelf',!!state.sunny,sunTanks(),()=>{if(!state.sunny)return openSun();setSide('sunshelf');rackPage=0;enteredAt=T;hover=-1;fx('tap')}]].forEach(([k,icon,label,own,list,go],j)=>{
 let x=X+26+j*22,n=k===here?0:alerts(list);btn('',x,y,21,21,go,k===here?'green':own?'gold':'off');hits.at(-1).label=label;spr(icon,x+10,y+10);
 if(own?n:state.coins>=(k==='rack'?rackReady()?RACK[0]:1/0:SUNSHELF[0]))callMark(x+17,y-5,own?n:'!')
 });return
 }
 let on=rackSide&&state.rack;btn(on?'Tank shelf':'Large rack',X+26,y,66,21,()=>state.rack?showRack(!on):show('bigrack'),state.rack?'green':'gold');
 let others=on?smallTanks():largeTanks(),n=others.filter(i=>bayAlert(state.tanks[i])).length;if(state.rack?n:rackReady()&&state.coins>=RACK[0])callMark(X+88,y-5,state.rack?n:'!')
}

function openShopfront(){show('front')}
function frontView(){
 let s=shopData(),y=hubBox(314,s.name),r=reputation(),id=caller();
 frame(X-85,y,170,59,'w','d','g');spr('ribbon',X-68,y+17,2);
 txt('Rank '+r+'  '+ranks[r-1][0],X+13,y+9,'j');
 txt(nextRank(),X+13,y+25,'b');
 let pct=r===6?1:((state.rep||0)-ranks[r-1][1])/(ranks[r][1]-ranks[r-1][1]);
 rect(X-74,y+42,148,7,'b');rect(X-73,y+43,146,5,'p');rect(X-73,y+43,146*pct,5,'l');
 txt('Today  '+s.served+'/6 helped',X-81,y+67,'c','left');txt('All tips  '+s.tips,X+81,y+67,'c','right');
 btn(id<0?waitLabel():'Talk to '+locals[id][0],X-84,y+85,168,29,meetCustomer,'green','heart');
 btn('Style shop',X-84,y+121,82,27,()=>show('style'),'gold','shop');
 btn('Rename',X+2,y+121,82,27,renameShop,'gold');
 btn('Ranks',X-84,y+154,82,27,()=>show('ranks'),'gold','ribbon');btn('Shopkeeper',X+2,y+154,82,27,openKeeper,'gold');
 btn('Scrapbook'+(s.unread?'  +'+s.unread:''),X-84,y+187,168,27,openMemories,'green','book');
 doorBtn('Floor','Shop floor',X-84,y+221,82,26,openFloor,'dark');btn('Tank bays',X+2,y+221,82,26,()=>{if(scene==='bays')dismiss();else changeView('bays')},'dark')
}
function renameShop(){
 let s=shopData();
 askName({title:'Name your shop',text:s.name,max:16,wide:81,allow:/[A-Za-z0-9 '&-]/,ideas:['Mosswood','Fern & Feather','Dewdrop','Little Leaf','The Burrow','Pond & Petal','Snail Trail','Willow House'],done:name=>{s.name=name}})
}
function rankView(){
 let y=modalBox(340,'Shop ranks'),r=reputation();
 txt((state.rep||0)+' stars  /  '+nextRank(),X,y+1,'j');
 ranks.forEach(([title,n,desc],i)=>{
 let v=y+17+i*39;
 frame(X-86,v,172,37,i+1===r?'y':i<r?'w':'h','d','w');spr(i<r?'ribbon':'lock',X-74,v+17);
 txt((i+1)+'  '+title,X-61,v+5,'b','left');txt(n+' stars',X+80,v+5,'c','right');textBlock(desc,X-61,v+16,141,'c','left',9)
 });
 btn('My shop',X-84,y+257,168,26,openShopfront)
}
function customerBook(){
 let y=hubBox(311,'Regulars'),s=shopData();
 txt(s.visits+' bay visits    '+s.tips+' in tips',X,y+1,'j');
 locals.forEach(([name,role],id)=>{
 let x=X-85+(id%2)*86,v=y+17+floor(id/2)*71,n=s.regulars[id];
 frame(x,v,84,69,'w','d','h');ctx.save();ctx.beginPath();ctx.rect(x+2,v+2,80,43);ctx.clip();customerArt(id,x+41,v+(id===1||id===3||id===4?53:60),0,id%2?-1:1);ctx.restore();
 txt(name+'  ×'+n,x+42,v+47,'b');txt(role==='Landscape gardener'?'Gardener':role,x+42,v+57,'c');
 let told=yarnCount(id);for(let i=0;i<4;i++){rect(x+75,v+6+i*8,5,5,'k');rect(x+76,v+7+i*8,3,3,i<told?'r':'D')}
 hit(name,x,v,84,69,()=>openRegular(id));if(yarnReady(id))callMark(x+15,v-2,'New')
 });
 txt(practice?'Repeat requests pay 2 extra coins.':'Tap a visitor to follow their story.',X,y+237,'c')
}
function cycleFinish(g){
 let s=shopData(),k=(s.styles[g]+1)%4;
 if(finishRank(g,k)>reputation())k=0;
 s.styles[g]=k;fx('tap');save()
}
function styleView(){
 let y=modalBox(345,'Style your shop'),s=shopData();
 frame(X-86,y,172,66,'k','b','f');roomWall(X-83,y+2,166,61);canopy(X-82,y+1,164);
 tiles(X-83,y+52,166,11);timber(X-81,y+42,162,10,41);
 glass(X-30,y+10,60,32,true);
 rect(X-27,y+13,54,25,'t');tankScape(X-27,y+13,54,25);spr('grass',X-15,y+32);spr('flower',X+18,y+30);
 if(tank()?.pet)petSprite(tank().pet,X,y+29);else spr('leaf',X,y+29);
 rim(X-30,y+10,60,32,true);bayLight(X-52,y+9,y+42,true);bayLight(X+52,y+9,y+42,true);
 seasonal(X-77,y+11,154,32);
 finishes.forEach(([title,...choices],i)=>{
 let v=y+70+i*26;
 txt(title,X-81,v+7,'b','left');
 btn(choices[s.styles[i]]+'  +',X-12,v,96,23,()=>cycleFinish(i),'gold')
 });
 txt(reputation()<4?'Tap to cycle. More at ranks 2 to 4.':'Tap to cycle through finishes.',X,y+257,'c');
 btn('My shop',X-84,y+271,82,24,openShopfront,'green');btn('See bays',X+2,y+271,82,24,()=>{if(scene==='bays')dismiss();else changeView('bays')},'gold')
}
