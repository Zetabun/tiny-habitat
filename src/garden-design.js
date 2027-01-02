// Making the Back Garden your own: moving projects and pieces about the far end, the garden shop, three looks, and the keeper out for a walk.
// Saved in state.yard.lay, absent until something is changed: at {project: [x, v]}, items [{k, x, v, f}], own {piece: how many}, on [edging, fence, lawn], has [looks bought].
// x is counted from the middle and v is thousandths of the way down, so a garden keeps its shape on any screen. farSpot asks here first.
// Pieces and looks cost coins and are never sold back. Nothing here pays coins, and nothing here is needed by any guest or project.
const LAYMOST=30,movable=['bath','pond','hotel','house'],
// Name, price, shop rank, half its width on the ground, depth, height, page, a line about it, and whether it can be turned.
yardPieces={
 bench:['Garden bench',40,1,21,7,24,0,'Tap it for a sit down in the sun.'],
 logseat:['Log seat',18,1,13,6,13,0,'A good thick log. Tap it to sit.'],
 deckchair:['Deckchair',28,2,12,6,26,0,'So hard to get out of that nobody sits in it.',true],
 swing:['Swing seat',160,4,26,8,66,0,'Tap it for a gentle swing.'],
 pot:['Flower pot',15,1,8,5,24,1,'Small enough to go anywhere.'],
 lavender:['Lavender',24,1,13,6,19,1,'It flowers in summer. Bees and butterflies adore it.'],
 roses:['Rose bush',38,2,14,6,25,1,'Pink and red, from spring to autumn.'],
 sunrow:['Sunflowers',45,2,14,5,45,1,'Sown in spring, and tall by summer.'],
 tree:['Apple tree',120,3,11,6,58,1,'Blossom in spring, apples in autumn, and birds in winter.'],
 picket:['Picket fence',20,1,16,4,17,2,'Put a few side by side to fence off a corner.'],
 hedge:['Low hedge',26,2,16,6,16,2,'Clipped box, green all year. Sparrows like to sit on it.'],
 wall:['Stone wall',34,3,16,5,14,2,'Laid by hand, with no mortar at all.'],
 arch:['Rose arch',130,3,23,4,64,2,'It stands over the path, so that you walk under it.'],
 toadstools:['Toadstools',22,1,11,6,17,3,'Only pretend ones, and quite safe.',true],
 chimes:['Wind chimes',48,2,9,4,42,3,'Tap to hear them.'],
 hare:['Stone hare',60,2,9,6,27,3,'It is listening to something.',true],
 sundial:['Sundial',75,3,9,6,20,3,'Tap it to tell the time.'],
 windmill:['Windmill',90,3,10,6,46,3,'It turns faster on windy days.']
},pieceIds=keys(yardPieces),yardTabs=['Seats','Plants','Edges','Extras','Style'],outSeats=['bench','logseat','swing'],
// The three looks. Each has a name, a price and a shop rank.
trims=[['Edging',[['Stone',0,1],['Open lawn',0,1],['Timber',30,1],['Brick',45,2],['Shells',60,3],['Box hedge',80,4]]],['Fence',[['Old wood',0,1],['White',40,1],['Green',40,2],['Stone wall',90,4]]],['Lawn',[['Simple',0,1],['Striped',30,1],['Chequered',50,2],['Daisies',60,3]]]];
art('stoneHare','..kk.....kk.. .kDCk...kDCk. .kDCBk..kDCk. .kDCBk.kDCBk. ..kDCk.kDCk.. ..kDCBkkCBk.. ...kDCCCCk... ..kDCCCCCBk.. ..kDkCCCkBk.. ..kDCCCCCBk.. ..kCCkkCCBk.. ...kCCCCBk... ...kDCCCBkk.. ..kDCCCCCBBk. .kDCCDCCCCBBk .kDCDCCCCCBBk .kDCDCCBCCBBk .kCCDCCBCCBAk .kCCDCCBCBBAk ..kCDCkBCBAk. .kkCCCkCCBkk. kBCCCCkCCCBAk kBBBBBBBBBAAk kkkkkkkkkkkkk');
art('fairyCaps','......kkkkk....... ....kkrrorrkk..... ...krrwwrrrwrk.... ..krrrwwrrrrrrk... ..krwrrrrwwrrdk... .kkrrrrrrwwrrdkk.. ..kkkkkkkkkkkkk... ....kkkwDCkkkkkk.. ..kkrrkwDCkkrorrk. .krwrrrkDCkrwrrwrk .krrrwrkDCkrrrrrdk ..kkkkkkDCkkkkkkk. ...kwDkkDCk.kwDk.. ...kwDkwDCk.kwDk.. ...kwDkwDCCkkwDk.. ..kjjlkjjljlkjljk. ...kkkkkkkkkkkkk..');
art('sunDial','.......kk....... ......kgk....... .....kgfk....... .kkkkgffkkkkkk.. kDDDkkkkkDDDDDk. kDwCCCCCCCCCwCBk .kBCCwCCCCwCCBk. ..kkBBBBBBBBkk.. ....kkCCCBkk.... .....kDCBBk..... .....kDCBBk..... .....kDCBBk..... .....kDCBBk..... .....kDCBBk..... ....kDCCCBBk.... ...kDDCCCBBBk... ...kCBBBBBBAk... ...kkkkkkkkkk...');
// ---- What is kept.
const layBook=()=>yard().lay??={at:{},items:[],own:{},on:[0,0,0],has:[]},layItems=()=>state.yard?.lay?.items||[],
canArrange=()=>farOpen()&&!!state.yard.far&&buildsDone()>0,designNew=()=>canArrange()&&!state.yard.told?.arrange,
putOut=k=>layItems().filter(a=>a.k===k).length,inShed=k=>(state.yard?.lay?.own[k]||0)-putOut(k),
trimCode=(g,k)=>g*10+k,ownsTrim=(g,k)=>!trims[g][1][k][1]||!!state.yard?.lay?.has.includes(trimCode(g,k));
let tryTrim=null,layHide=null,yardTab=0,yardPick='bench',trimPick=[0,0];
const trimNow=g=>tryTrim?.[0]===g?tryTrim[1]:state.yard?.lay?.on[g]||0;
function validLay(g){
 const d=g.lay,int=(x,a,b)=>Number.isSafeInteger(x)&&x>=a&&x<=b,spot=(x,v)=>int(x,-92,92)&&int(v,0,1000);if(d==null)return true;
 if(typeof d!=='object'||!d.at||typeof d.at!=='object'||!Array.isArray(d.items)||d.items.length>LAYMOST||!d.own||typeof d.own!=='object'||!Array.isArray(d.on)||d.on.length!==3||!Array.isArray(d.has))return false;
 return Object.entries(d.at).every(([k,a])=>movable.includes(k)&&Array.isArray(a)&&a.length===2&&spot(...a))&&Object.entries(d.own).every(([k,n])=>Object.hasOwn(yardPieces,k)&&int(n,0,99))&&
 d.items.every(a=>a&&Object.hasOwn(yardPieces,a.k)&&spot(a.x,a.v)&&(a.f==null||a.f===true))&&d.items.every(a=>d.items.filter(b=>b.k===a.k).length<=(d.own[a.k]||0))&&
 new Set(d.has).size===d.has.length&&d.has.every(n=>int(n,1,29)&&!!trims[floor(n/10)][1][n%10])&&d.on.every((k,i)=>int(k,0,trims[i][1].length-1)&&(!trims[i][1][k][1]||d.has.includes(trimCode(i,k))))
}
// ---- The pieces. Each is drawn from the middle of its front edge. Parts that move are drawn apart, on top of the painted garden.
function pieceOut(k,x,y,f=false,seed=1){
 let s=seasonOf(),r=rng(seed*37+11),[,,,w,d]=yardPieces[k],legs=(...a)=>{for(let u of a){rect(x+u-1,y-9,4,10,'k');rect(x+u,y-9,2,9,'d')}};
 oval(x+1,y,w,max(2,d-3),'#24152f55');
 if(k==='bench'){
 legs(-18,16);for(let u of [-18,16]){rect(x+u-1,y-24,4,16,'k');rect(x+u,y-23,2,15,'d')}
 for(let v of [23,17]){rect(x-21,y-v,42,5,'k');rect(x-20,y-v+1,40,3,'e');rect(x-20,y-v+1,40,1,'f')}
 rect(x-22,y-12,44,6,'k');rect(x-21,y-11,42,4,'e');rect(x-21,y-11,42,1,'g');rect(x-21,y-9,42,1,'d')}
 if(k==='logseat'){rect(x-12,y-11,20,12,'k');rect(x-12,y-10,20,10,'c');rect(x-12,y-10,20,2,'e');for(let q=0;q<7;q++)rect(x-11+r(16),y-8+r(7),3,1,q%2?'d':'b');oval(x+8,y-5,5,6,'k');oval(x+8,y-5,4,5,'f');oval(x+8,y-5,2,3,'d');dot(x+8,y-5,'h');oval(x-12,y-5,3,6,'k');oval(x-12,y-5,2,5,'c');for(let q=0;q<5;q++)rect(x-10+q*3,y-11+q%2,3,1,q%2?'l':'m')}
 if(k==='deckchair'){let m=f?-1:1;for(let e of [-6,6]){line(x-10*m,y-25,x+9*m+0,y,'k',3);line(x-10*m,y-25,x+9*m,y,'e',1)}line(x+7*m,y-12,x-8*m,y,'k',3);line(x+7*m,y-12,x-8*m,y,'d',1);
 for(let j=0;j<17;j++){let u=x-9*m+round(m*(j<11?j*.75:8+(j-11)*1.1)),v=y-24+(j<11?j*1.25:13+(j-11)*.5);rect(u-5,v,11,2,'k')}for(let j=0;j<16;j++){let u=x-9*m+round(m*(j<11?j*.75:8+(j-11)*1.1)),v=y-23+(j<11?j*1.25:12+(j-11)*.5);for(let q=0;q<9;q++)rect(u-4+q,v,1,2,floor(q/2)%2?'w':'s')}}
 if(k==='swing'){for(let u of [-23,21]){rect(x+u-1,y-60,5,61,'k');rect(x+u,y-60,3,60,'e');rect(x+u,y-60,1,60,'f')}rect(x-27,y-66,54,9,'k');for(let q=0;q<9;q++){rect(x-26+q*6,y-65,q<8?6:4,5,q%2?'w':'l');rect(x-26+q*6,y-65,q<8?6:4,1,q%2?'h':'m');rect(x-25+q*6,y-60,4-(q===8),2,q%2?'w':'l')}}
 if(k==='pot'){spr('plantPot',x,y-4);let tall=s===3?0:1;for(let [u,v] of [[-4,-10],[4,-10],[0,-13]])oval(x+u,y+v,4,3,'j');for(let [u,v] of [[-3,-12],[4,-12],[0,-15]])oval(x+u,y+v,2,2,'l');if(tall)for(let [u,v,c] of [[-5,-12,'w'],[5,-13,'i'],[0,-17,'r'],[-1,-11,'g']])bloom(x+u,y+v,c)}
 if(k==='lavender'){for(let q=0;q<9;q++)oval(x-10+q*2.5,y-3-q%2,3,3,q%2?'j':'a');for(let q=0;q<13;q++){let u=x-11+q*1.8,h=9+r(5);line(u,y-3,u+(q-6)*.35,y-h,s===3?'B':'l');if(s<3){let v=u+(q-6)*.35;rect(v-1,y-h-4,3,5,s===1?'J':'j');rect(v-1,y-h-4+q%2,2,s===1?4:2,s===1?'I':'l')}}}
 if(k==='roses'){oval(x,y-9,14,10,'k');oval(x,y-9,13,9,'a');oval(x-1,y-11,11,7,'j');for(let q=0;q<40;q++){let a=r(63)/10,e=r(100)/100;rect(x+cos(a)*11*e-1,y-10+sin(a)*7*e,3,2,s===3?['j','a','j','l'][r(4)]:['l','l','j','m'][r(4)])}if(s<3)for(let [u,v,c] of [[-8,-12,'r'],[6,-14,'G'],[0,-8,'r'],[-3,-16,'F'],[9,-7,'F'],[-10,-5,'G']]){oval(x+u,y+v,3,3,'k');oval(x+u,y+v,2,2,c);dot(x+u,y+v-1,'i')}}
 if(k==='sunrow')for(let [u,h] of [[-9,30],[8,34],[-1,40]]){
 let z=[10,h,h-3,0][s];if(!z){rect(x+u,y-7,2,8,'k');rect(x+u,y-7,1,7,'d');continue}
 rect(x+u,y-z,3,z,'k');rect(x+u,y-z,2,z,s===2?'#8a9a3f':'l');for(let v=5+r(4),m=r(2)?1:-1;v<z-9;v+=5+r(4),m=-m){let c=s===2?['#6b5a2c','#8a9a3f']:['j','m'];line(x+u+1,y-v,x+u+1+m*4,y-v-3,c[0]);oval(x+u+1+m*4,y-v-2,2,2,c[0]);rect(x+u+m*4,y-v-3,3,1,c[1])}
 if(!s){for(let [a,b] of [[-3,1],[2,0],[-3,5],[2,5]])rect(x+u+a,y-z+b,3,2,b>2?'l':'m');continue}let c=x+u+1,v=y-z;oval(c,v,7,7,'k');for(let q=0;q<10;q++){let a=q*.628;rect(c+cos(a)*5-1,v+sin(a)*5-1,3,3,s===2?'f':q%2?'g':'h')}oval(c,v,4,4,'c');oval(c,v,3,3,'b');dot(c-1,v-1,'d')}
 if(k==='tree'){
 rect(x-3,y-26,7,27,'k');rect(x-2,y-26,5,26,'c');rect(x-2,y-26,2,26,'d');rect(x-5,y-1,11,2,'k');rect(x-4,y-1,9,1,'c');
 for(let [a,b,c,e] of [[0,-22,-12,-40],[0,-24,12,-42],[1,-26,2,-50]]){line(x+a,y+b,x+c,y+e,'k',4);line(x+a,y+b,x+c,y+e,'c',2)}
 if(s===3){for(let [a,b,c,e] of [[-8,-34,-17,-38],[-10,-38,-8,-50],[8,-36,18,-36],[10,-40,9,-53],[2,-44,-3,-55]]){line(x+a,y+b,x+c,y+e,'k',2);line(x+a,y+b,x+c,y+e,'d')}for(let [u,v] of [[-14,-39],[13,-38],[-7,-48],[7,-50]])rect(x+u,y+v,4,1,'w')}
 else{let shade=[['a','j','l','m','y'],['a','j','l','m','y'],['c','d','e','f','g']][s];for(let [u,v,q] of [[-11,-34,10],[11,-35,10],[0,-44,13]])grove(x+u,y+v,q,seed*7+u,shade);
 if(!s)for(let q=0;q<16;q++)bloom(x-18+r(37),y-52+r(26),q%3?'w':'E');if(s===2)for(let [u,v] of [[-14,-31],[-4,-37],[8,-32],[15,-37],[2,-49],[-9,-44]]){oval(x+u,y+v,3,3,'k');oval(x+u,y+v,2,2,'r');dot(x+u-1,y+v-1,'i')}}}
 if(k==='picket'){for(let v of [12,5]){rect(x-16,y-v,32,4,'k');rect(x-16,y-v+1,32,2,'D')}for(let q=0;q<5;q++){let u=x-15+q*6.4;rect(u,y-15,5,16,'k');rect(u+1,y-16,3,1,'k');rect(u+1,y-15,3,15,'w');rect(u+3,y-14,1,14,'D');rect(u+2,y-17,1,1,'k')}}
 if(k==='hedge'){rect(x-16,y-12,32,13,'k');rect(x-15,y-11,30,11,'j');rect(x-15,y-4,30,4,'a');for(let q=0;q<5;q++){oval(x-13+q*6.5,y-12,4,3,'k');oval(x-13+q*6.5,y-11,4,3,s===3?'#8fae84':'l')}for(let q=0;q<22;q++)rect(x-14+r(27),y-12+r(11),2,1,['m','l','a','n'][r(4)])}
 if(k==='wall'){rect(x-16,y-13,32,14,'k');for(let j=0;j<3;j++)for(let u=j%2?-15:-11,q=0;u<15;q++){let w=min(15-u,q===0&&!(j%2)?7:8);rect(x+u,y-12+j*4,w-1,3,['C','B','D','C'][r(4)]);rect(x+u,y-12+j*4,w-1,1,'D');u+=w}for(let q=0;q<5;q++)rect(x-14+r(26),y-13,3,1,'l')}
 if(k==='arch'){
 let half=v=>v<18?19:round(19*Math.sqrt(max(0,1-((v-18)/17)**2)));
 for(let m of [-1,1]){rect(x+m*20-2,y-45,5,46,'k');rect(x+m*20-1,y-45,3,45,'w');rect(x+m*20+1,y-45,1,45,'D');for(let v=6;v<44;v+=8)rect(x+m*20-1,y-v,3,1,'C')}
 for(let a=0;a<=30;a++){let e=Math.PI*a/30,u=round(cos(e)*20),v=round(sin(e)*17);rect(x+u-2,y-46-v,5,5,'k')}for(let a=0;a<=30;a++){let e=Math.PI*a/30,u=round(cos(e)*20),v=round(sin(e)*17);rect(x+u-1,y-45-v,3,3,'w')}
 let vines=[];for(let q=0;q<78;q++){let e=Math.PI*(q%39)/38,over=q<39,u=over?round(cos(e)*20):q%2?20:-20,v=over?46+round(sin(e)*17):floor((q-39)*1.2);vines.push([u+r(5)-2,v+r(3)-1])}
 for(let [u,v] of vines)if(s<3)oval(x+u,y-v+1,4,3,'a');for(let [u,v] of vines)if(s<3)oval(x+u,y-v,3,2,r(3)?'j':'l');else line(x+u-2,y-v+2,x+u+2,y-v-2,'c');
 if(s<3)vines.forEach(([u,v],q)=>{if(q%5===2){oval(x+u,y-v,3,3,'k');oval(x+u,y-v,2,2,['F','G','w'][q%3]);dot(x+u,y-v-1,q%3===2?'h':'i')}else if(q%3===0)rect(x+u-1,y-v-2,3,1,'m')})}
 if(onlyOne(k))(yardPieces[k][6]===WINTER?winterArt:usefulArt)(k,x,y,r);if(k==='toadstools')spr('fairyCaps',x,y-8,1,f);if(k==='hare')spr('stoneHare',x,y-12,1,f);if(k==='sundial')spr('sunDial',x,y-9);
 if(k==='chimes'){rect(x-8,y-41,3,42,'k');rect(x-7,y-40,1,40,'e');rect(x-8,y-42,15,3,'k');rect(x-7,y-41,13,1,'f');line(x-6,y-32,x,y-40,'k')}
 if(k==='windmill'){for(let j=0;j<27;j++){let w=3+floor(j/6);rect(x-w-1,y-27+j,2*w+3,1,'k');rect(x-w,y-27+j,2*w+1,1,j%9===8?'D':'w');rect(x+w-1,y-27+j,2,1,'D')}oval(x,y-28,6,5,'k');oval(x,y-28,5,4,'r');rect(x-3,y-31,5,1,'i');rect(x-2,y-7,5,8,'k');rect(x-1,y-6,3,7,'c');rect(x-1,y-19,3,3,'k');dot(x,y-18,'q')}
}
const movingPieces=['swing','chimes','windmill'];
function pieceMoves(k,x,y,sat=false){
 let still=calmOn(),wind=weatherAt()==='wind';
 if(k==='swing'){let q=swayOf(sat);line(x-18,y-57,x-17+q,y-19,'k');line(x+18,y-57,x+17+q,y-19,'k');rect(x-18+q,y-23,37,9,'k');rect(x-17+q,y-22,35,7,'j');for(let i=0;i<5;i++)rect(x-15+q+i*7,y-22,3,7,'l');rect(x-19+q,y-13,39,5,'k');rect(x-18+q,y-12,37,3,'m');rect(x-18+q,y-10,37,1,'l')}
 if(onlyOne(k))(yardPieces[k][6]===WINTER?winterMoves:usefulMoves)(k,x,y);if(k==='chimes'){rect(x-3,y-38,9,2,'k');for(let i=0;i<4;i++){let q=still?0:round(sin(T*(wind?3.4:1.4)+i*.8)*(wind?2:1)),h=[11,15,13,9][i],u=x-3+i*3;line(u,y-36,u+q,y-34,'k');rect(u+q-1,y-34,3,h,'k');rect(u+q,y-34,1,h-1,['x','h','q','w'][i])}}
 if(k==='windmill'){let a=still?.5:T*(wind?3.2:.9),v=y-28;for(let i=0;i<4;i++){let e=a+i*Math.PI/2,c=cos(e),z=sin(e);line(x,v,x+round(c*17),v+round(z*17),'k',3);for(let q=6;q<17;q+=2)rect(x+round(c*q-z*3)-1,v+round(z*q+c*3)-1,3,3,q%4?'w':'x');line(x,v,x+round(c*17),v+round(z*17),'d')}oval(x,v,3,3,'k');oval(x,v,2,2,'g')}
}
const swayOf=sat=>calmOn()?0:round(sin(T*1.5)*(sat?4:1.4));
// ---- Everything standing at the far end, back to front.
const layPoint=a=>[a.k==='arch'?pathX(a.v/1000):X+a.x,farY(a.v/1000)],layV=y=>clamp(round((y-farTop())/(farBase()-farTop())*1000),0,1000);
const projectFeet={bath:[27,8,13,34],pond:[39,15,24,2],hotel:[23,6,8,54],house:[25,6,10,32]};
function thingArt(k,x,y,f,seed){
 if(!projects[k])return pieceOut(k,x,y,f,seed);let n=project(k).n,look=farLook(k);
 if(k==='bath'){bathArt(n,look,x,y);if(!n)yardGrass(x,y-1,62,34,301,false)}if(k==='pond'){pondArt(n,look,x,y);if(!n)yardGrass(x,y+2,78,36,407,true)}
 if(k==='hotel'){hotelArt(n,look,x,y);if(!n)yardGrass(x,y+2,52,34,501,false)}if(k==='house'){houseArt(n,look,x,y);if(!n)yardGrass(x,y+2,54,30,607,true)}
}
function farThings(){
 let list=movable.map(k=>{let [x,y]=farSpot(k);return {id:k,k,x,y,draw:()=>thingArt(k,x,y)}});
 layItems().forEach((a,i)=>{let [x,y]=layPoint(a.k==='gnome'&&gnomeAt&&!arranging?gnomeAt:a);list.push({id:i,k:a.k,x,y,f:a.f,draw:()=>pieceOut(a.k,x,y,a.f,i+1)})});
 if(project('lights').n)lampSpots().forEach(([x,y],i)=>list.push({id:'lamp'+i,k:'lamp',x,y,draw:()=>oneLight(i)}));
 // Water lies flat, so it goes under all the rest.
 return list.filter(a=>a.id!==layHide).sort((a,b)=>(b.k==='pond')-(a.k==='pond')||a.y-b.y)
}
// The ground each thing takes up. An arch only stands on its two feet.
function footOf(k,x,y){
 if(k==='lamp')return [[x-4,y-2,x+4,y+2]];if(k==='arch')return [-20,20].map(u=>[x+u-3,y-3,x+u+3,y+1]);
 let q=projectFeet[k];if(q)return [[x-q[0],y-q[1],x+q[0],y+q[2]]];let [,,,w,d]=yardPieces[k];return [[x-w,y-d,x+w,y+2]]
}
function thingBox(a){let q=projectFeet[a.k],p=yardPieces[a.k];return q?[a.x-q[0]-3,a.y-q[3],2*q[0]+6,q[3]+q[2]]:p?[a.x-p[3]-1,a.y-p[5],2*p[3]+2,p[5]+3]:[a.x-7,a.y-23,14,25]}
const crosses=(a,b)=>a[0]<b[2]&&b[0]<a[2]&&a[1]<b[3]&&b[1]<a[3];
function layFits(k,x,y,skip=null){
 let feet=footOf(k,x,y),top=farTop(),base=farBase();
 if(feet.some(([l,t,r,b])=>l<X-95||r>X+95||t<top+3||b>base))return false;
 if(k!=='arch')for(let [l,t,r,b] of feet)for(let v=t;v<=b;v+=3){let p=pathX((v-top)/(base-top));if(r>p-11&&l<p+11)return false}
 let others=farThings().filter(a=>a.id!==skip&&a.k!=='lamp').flatMap(a=>footOf(a.k,a.x,a.y)).concat(lampSpots().flatMap(([u,v])=>footOf('lamp',u,v)));
 return !feet.some(a=>others.some(b=>crosses(a,b)))
}
// ---- Arranging. It shares the shop's flag, so that no news page opens in the middle of it.
const layKept=()=>JSON.stringify([layBook().at,layBook().items]),layThing=id=>farThings().find(a=>a.id===id);
function rememberLay(){let u=arranging?.undo;if(!u)return;u.push(layKept());if(u.length>12)u.shift()}
function openDesign(){
 if(!canArrange())return notify('Finish a project first');
 if(designNew()){(state.yard.told??={}).arrange=true;save();return show('newlay')}startLay()
}
function startLay(){farOn=true;scene='yard';dismiss();walker=null;yardPops=[];workLeft=null;arranging={far:true,pick:null,at:null,undo:[]};layHide=null;fx('tap')}
function endLay(){arranging=null;layHide=null;walker=null;fx('tap')}
function moveThing(id,x,y){
 let a=layThing(id);if(!a)return false;if(stuckHere(a.k)){notify(stuckHere(a.k));return false}if(a.k==='arch')x=pathX((y-farTop())/(farBase()-farTop()));if(!layFits(a.k,x,y,id)){notify('No room there');return false}
 rememberLay();let d=layBook(),at=[clamp(round(x-X),-92,92),layV(y)];if(typeof id==='string')d.at[id]=at;else{d.items[id].x=at[0];d.items[id].v=at[1]}
 chime(560);save();return true
}
function layDrag(d,x,y){
 if(!d.moved)return;arranging.pick=d.thing;let a=d.from;if(!a)return;
 layHide=d.thing;arranging.at=[clamp(a.x+x-d.sx,X-92,X+92),clamp(a.y+y-d.sy,farTop(),farBase())];if(a.k==='arch')arranging.at[0]=pathX((arranging.at[1]-farTop())/(farBase()-farTop()))
}
function layDrop(d){let at=arranging?.at;layHide=null;if(!at)return;arranging.at=null;moveThing(d.thing,...at)}
function layTurn(){let a=layItems()[arranging.pick];if(!a)return;if(!yardPieces[a.k][8])return notify('It looks the same turned');rememberLay();if(a.f)delete a.f;else a.f=true;chime(620);save()}
function layStore(){let a=layItems()[arranging.pick];if(!a)return;if(stuckOut(a.k))return notify(stuckOut(a.k));rememberLay();layBook().items.splice(arranging.pick,1);arranging.pick=null;fx('tap');notify(yardPieces[a.k][0]+' put in the shed');save()}
function layUndo(){let u=arranging.undo.pop();if(!u)return;[layBook().at,layBook().items]=JSON.parse(u);arranging.pick=null;chime(440);save()}
// Tapping the lawn sends the chosen thing there.
function layTap(x,y){if(x==null||arranging.pick==null)return arranging.pick=null;moveThing(arranging.pick,x,y)}
function yardKey(k){
 if(k==='Escape'){if(!arranging)return false;if(arranging.pick!=null)arranging.pick=null;else endLay();return true}
 let q={ArrowLeft:[-4,0],ArrowRight:[4,0],ArrowUp:[0,-4],ArrowDown:[0,4]}[k];if(!q)return false;
 if(arranging){let a=layThing(arranging.pick);if(!a)return false;moveThing(a.id,a.x+q[0],a.y+q[1]);return true}
 if(!walker)return false;sendKeeper(X+walker.x+q[0]*4,walker.y+q[1]*4);return true
}
// The free place nearest the middle.
function openGround(k){
 let list=[],mid=farY(.55);for(let v=.04;v<1;v+=.03){let y=farY(v);if(k==='arch')list.push([abs(y-farY(.36)),pathX(v),y]);else for(let u=-90;u<=90;u+=5)list.push([abs(u)+abs(y-mid),X+u,y])}
 let at=list.sort((a,b)=>a[0]-b[0]).find(([,x,y])=>layFits(k,x,y));return at&&at.slice(1)
}
function placeOut(k){
 if(inShed(k)<1)return false;let d=layBook();if(d.items.length>=LAYMOST){notify('That is plenty for one garden');return false}
 if(!arranging?.far)startLay();let at=openGround(k);if(!at){notify('No room for it here');return false}
 rememberLay();d.items.push({k,x:clamp(round(at[0]-X),-92,92),v:layV(at[1])});arranging.pick=d.items.length-1;dismiss();chime(830);notify('Drag it into place');save();return true
}
function buyOut(k){
 let [name,cost,rank]=yardPieces[k],d=layBook();
 if(reputation()<rank)return notify('Opens at shop rank '+rank);if(state.coins<cost)return notify('Save '+(cost-state.coins)+' more coins');if((d.own[k]||0)>=(onlyOne(k)?1:99))return;
 state.coins-=cost;d.own[k]=(d.own[k]||0)+1;fx('win');if(!placeOut(k))notify(name+' is in the shed');save();return true
}
function takeTrim(g,k){
 let [name,cost,rank]=trims[g][1][k],d=layBook();
 if(!ownsTrim(g,k)){if(reputation()<rank)return notify('Opens at shop rank '+rank);if(state.coins<cost)return notify('Save '+(cost-state.coins)+' more coins');state.coins-=cost;d.has.push(trimCode(g,k));fx('win')}else fx('tap');
 d.on[g]=k;notify(g?name+' is up':farOn?name+' is down. See it by the shop':name+' is down');save();return true
}
function layScene(){
 hit('Lawn',X-95,farTop(),190,farBase()-farTop(),layTap);let list=farThings().filter(a=>a.k!=='lamp'),at=arranging.at,pick=arranging.pick;
 for(let a of list){if(movingPieces.includes(a.k))pieceMoves(a.k,a.x,a.y);hit(projects[a.k]?.name||yardPieces[a.k][0],...thingBox(a),()=>{arranging.pick=arranging.pick===a.id?null:a.id;fx('tap')},'lay');Object.assign(hits.at(-1),{thing:a.id,from:a})}
 let ring=(k,x,y,c)=>{for(let [l,t,r,b] of footOf(k,x,y)){l-=2;t-=2;r+=2;b+=2;rect(l,t,r-l,1,c);rect(l,b,r-l,1,c);rect(l,t,1,b-t,c);rect(r,t,1,b-t+1,c)}};
 if(at){let k=typeof pick==='string'?pick:layItems()[pick]?.k,[x,y]=at.map(round),ok=layFits(k,x,y,pick);alpha(.35,()=>{for(let [l,t,r,b] of footOf(k,x,y))rect(l,t,r-l,b-t,ok?'y':'r')});ring(k,x,y,ok?'y':'r');alpha(.85,()=>{thingArt(k,x,y,layItems()[pick]?.f,pick+1);if(movingPieces.includes(k))pieceMoves(k,x,y)})}
 else{let a=list.find(a=>a.id===pick);if(a)ring(a.k,a.x,a.y,floor(T*2)%2?'w':'g')}
 yardSky(36);lampGlows();layBar()
}
function layBar(){
 let pick=arranging.pick,own=typeof pick==='number',house=typeof pick==='string',y=H-40,v=H-65;frame(X-93,v,186,21,'c','b','e');
 txt(pick==null?'Drag things about, or tap to choose':house?projects[pick].name:layItems()[pick]?yardPieces[layItems()[pick].k][0]:'',X,v+7,'w');frame(X-95,y-3,190,41,'d','b','e',3);
 if(house){btn('Change look',X-92,y,92,32,()=>openProject(pick),built(pick)?'green':'off')}
 else if(own){btn('Turn',X-92,y,45,32,layTurn,yardPieces[layItems()[pick]?.k]?.[8]?'gold':'off');btn('Store',X-46,y,46,32,layStore,'gold')}
 else{btn('Add',X-92,y,45,32,()=>openYardShop(usefulNew()?USEFUL:winterNew()?WINTER:yardTab===4?0:yardTab),'green','trolley');if(usefulNew()||winterNew())callMark(X-55,y-6,'New');btn('Style',X-46,y,46,32,()=>openYardShop(4),'gold')}
 btn('Undo',X+1,y,45,32,layUndo,arranging.undo.length?'gold':'off');btn('Done',X+47,y,45,32,endLay,'green')
}
// ---- The three looks.
const trimLine=(style,x,y,w,q0=0)=>{
 if(style===2){rect(x-2,y-2,w+4,6,'k');rect(x-1,y-1,w+2,4,'e');rect(x-1,y-1,w+2,1,'f');for(let u=9;u<w;u+=15)rect(x+u,y-1,1,4,'c');return}
 for(let q=0,step=style===3?7:style===5?6:style===4?7:6;q<=w;q+=step)trimBit(style,x+q,y,round(q/step)+q0)
},trimSide=(style,x,y,h)=>{
 if(style===2){rect(x-2,y-2,5,h+4,'k');rect(x-1,y-1,3,h+2,'e');rect(x-1,y-1,1,h+2,'f');return}
 for(let q=0,step=style===3?5:style===5?5:6;q<=h;q+=step)trimBit(style,x,y+q,round(q/step),true)
};
function trimBit(style,u,v,q,side=false){
 if(style===3){let w=side?5:7;rect(u-3,v-2,w+1,5,'k');rect(u-2,v-1,w-1,3,['o','r','d'][q%3]);rect(u-2,v-1,w-1,1,'i');return}
 if(style===4){oval(u,v+1,3,3,'k');oval(u,v,2,2,['w','F','h'][q%3]);dot(u,v+1,'p');dot(u-1,v-1,'w');return}
 if(style===5){oval(u,v+1,4,3,'k');oval(u,v,3,3,'j');rect(u-2,v-2,3,1,seasonOf()===3?'D':'m');dot(u+1,v,'l');return}
 oval(u,v+1,3,2,'k');oval(u,v,2,1,q%3?'C':'D');dot(u-1,v-1,'w')
}
// Open lawn only goes round the outside, so plots that touch become one lawn.
function plotEdge(i,plots){
 if(plots[i].n<3)return;let a=yardArea(),col=i%3,row=floor(i/3),x=round(a.l+a.pw*col),y=round(a.top+a.ph*row),w=a.pw,h=round(a.ph),k=trimNow(0),clear=(c,r)=>c>=0&&c<3&&r>=0&&r<4&&plots[r*3+c].n>2,open=k===1;
 if(!open||!clear(col,row-1))trimLine(k,x,y,w);if(!open||!clear(col-1,row))trimSide(k,x,y,h);if(!open||!clear(col+1,row))trimSide(k,x+w,y,h);if(!open||!clear(col,row+1))trimLine(k,x,y+h,w,1)
}
// Mown patterns, for the plots and for the far end.
function mowLawn(style,x,y,w,h,light){
 if(style===2){for(let v=0;v<h;v+=12)for(let u=0;u<w;u+=12)if((round((x+u)/12)+round((y+v)/12))%2)rect(x+u,y+v,min(12,w-u),min(12,h-v),light);return}
 let wide=style===1?10:6;for(let u=0;u<w;u+=2*wide)rect(x+u,y,min(wide,w-u),h,light)
}
// The clumps along the sides give way to whatever is put there.
const layTaken=(x,y,h)=>farThings().some(a=>(typeof a.id==='number'||state.yard.lay?.at[a.id])&&footOf(a.k,a.x,a.y).some(b=>crosses(b,[x-15,y-h/2,x+15,y+h/2])));
function plotMown(x,y,w,h,light){let k=trimNow(2);if(k===2)mowLawn(2,x,y,w,h,light);else{let a=yardArea(),wide=k===1?10:6;for(let u=0;u<w;u++)if(floor((x+u-a.l)/wide)%2===0)rect(x+u,y,1,h,k===1?(seasonOf()<2?'#80c456':light):light)}}
function farLawn(top){
 let k=trimNow(2),s=seasonOf();if(!k)return;let [base,light]=[['#5a9440','#6aa84c'],['#5a9440','#6aa84c'],['#7f9c45','#92b152'],['#7d9a74','#8fae84']][s];
 rect(0,top-4,W,H-top+4,base);if(k<3)mowLawn(k,X%12-12,top-4,W+24,H-top+4,light);else for(let q=0,r=rng(91);q<W*.5;q++){let u=r(W),v=top+4+r(H-top-80);if(s<3)bloom(u,v,'w');else rect(u,v,2,1,'w')}
}
const fenceInks=[['e','f','d'],['w','w','D'],['l','m','j']];
function paintFence(top,gate){
 let k=trimNow(1),[a,b,c]=fenceInks[k]||fenceInks[0];
 if(k===3){let r=rng(17);for(let [l,e] of [[0,gate-18],[gate+20,W]]){rect(l,top-21,e-l,18,'k');for(let j=0;j<4;j++)for(let u=l-(j%2)*6;u<e;){let w=8+r(7),z=min(u+w-1,e-1),q=max(u,l);if(z>q){rect(q,top-20+j*4,z-q,3,['C','B','D','C','B'][r(5)]);rect(q,top-20+j*4,z-q,1,j?'C':'D')}u+=w}}}
 else{for(let u=(gate-24)%9-9;u<W+9;u+=9){if(abs(u-gate)<19)continue;rect(u,top-20,6,16,'k');rect(u+1,top-19,4,14,a);rect(u+1,top-19,1,14,b);rect(u+4,top-19,1,14,c)}for(let v of [top-16,top-9]){rect(0,v,gate-18,3,'k');rect(0,v,gate-18,2,c);rect(gate+18,v,W,3,'k');rect(gate+18,v,W,2,c)}}
 for(let u of [gate-18,gate+15]){rect(u,top-27,6,24,'k');rect(u+1,top-26,4,22,k===3?'d':c);rect(u+1,top-26,1,22,b);rect(u-1,top-28,8,3,'k');rect(u,top-28,6,2,a)}
 for(let q=0;q<5;q++){let u=gate-11+q*5;rect(u,top-21,4,16,'k');rect(u+1,top-20,2,14,a);rect(u+1,top-20,1,14,b)}for(let v of [top-17,top-10]){rect(gate-12,v,26,3,'k');rect(gate-12,v,26,2,c)}
}
// ---- The keeper, out for a walk. x is counted from the middle. They come in by the gate, go where you tap, and wander a little by themselves.
let walker=null;
const paces=()=>[19,floor((farBase()-farTop()-12)/10)+1],pacePoint=(i,j)=>[X-90+i*10,farTop()+9+j*10];
function wayTo(x,y,fx0,fy0){
 let [n,m]=paces(),feet=farThings().filter(a=>a.k!=='lamp').flatMap(a=>footOf(a.k,a.x,a.y)),shut=[];
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){let [u,v]=pacePoint(i,j);shut.push(feet.some(([l,t,r,b])=>u>l-8&&u<r+8&&v>t-2&&v<b+3))}
 let near=(a,b,free)=>{let best=-1,s=1e9;for(let k=0;k<n*m;k++)if(!free||!shut[k]){let [u,v]=pacePoint(k%n,floor(k/n)),q=(u-a)**2+(v-b)**2;if(q<s){s=q;best=k}}return best};
 let from=near(fx0,fy0,true),was=new Map([[from,-1]]),queue=[from],best=from,gap=k=>{let [u,v]=pacePoint(k%n,floor(k/n));return (u-x)**2+(v-y)**2};if(from<0)return [];
 for(let q=0;q<queue.length;q++){let k=queue[q],i=k%n,j=floor(k/n);if(gap(k)<gap(best))best=k;for(let [a,b] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){let u=i+a,v=j+b,z=v*n+u;if(u<0||v<0||u>=n||v>=m||shut[z]||was.has(z)||a&&b&&(shut[j*n+u]||shut[v*n+i]))continue;was.set(z,k);queue.push(z)}}
 let path=[];for(let k=best;k>=0;k=was.get(k)){let [u,v]=pacePoint(k%n,floor(k/n));path.unshift([u-X,v])}return path
}
function sendKeeper(x,y,seat=null){
 let w=walker;if(!w||x==null)return;if(w.sit){w.sit=false;w.y=w.seat.y+8}w.seat=seat;w.path=wayTo(x,y,X+w.x,w.y);w.wait=T+16;if(!w.path.length&&seat){w.sit=true;w.x=seat.x-X;w.y=seat.y}
}
function stepKeeper(){
 let size=W+','+H;if(!walker||walker.size!==size){let v=calmOn()||walker?.45:.02;walker={size,x:pathX(v)-X,y:farY(v),path:[],dir:1,sit:false,seat:null,wait:T+16,stamp:T};if(v<.1)sendKeeper(pathX(.45),farY(.45))}
 let w=walker,go=clamp(T-w.stamp,0,.2)*46;w.stamp=T;
 if(w.seat&&!farThings().some(a=>a.k===w.seat.k&&a.x===w.seat.x&&a.y===w.seat.y)){w.seat=null;w.sit=false;w.path=[]}
 while(go>0&&w.path.length){let [x,y]=w.path[0],dx=x-w.x,dy=y-w.y,l=Math.hypot(dx,dy);if(abs(dx)>1)w.dir=dx>0?1:-1;if(l<=go){w.x=x;w.y=y;go-=l;w.path.shift();if(!w.path.length&&w.seat){w.sit=true;w.x=w.seat.x-X;w.y=w.seat.y;w.wait=T+45}}else{w.x+=dx/l*go;w.y+=dy/l*go;go=0}}
 if(!w.path.length&&T>w.wait&&!panel&&!calmOn()){let r=rng(floor(T)*7+3),seats=farThings().filter(a=>outSeats.includes(a.k)),s=seats[r(seats.length||1)];if(s&&!w.sit&&r(2))sendKeeper(s.x,s.y+8,s);else sendKeeper(X-80+r(160),farY(.1+r(85)/100))}
}
const outsideSays=()=>{let p=projectIds.filter(k=>built(k)),l=[buildsDone()<projectIds.length?'What shall we build next?':'Look at it now!',['I can smell the blossom','What a lovely warm day','Look at all the colours','Brr! I like the quiet though'][seasonOf()],layItems().length?'I like the '+yardPieces[layItems()[floor(T/7)%layItems().length].k][0].toLowerCase():'There is room for more here',p.length?'The '+projects[p[floor(T/9)%p.length]].name.toLowerCase()+' looks good':'It needs a bit of work'];return l[floor(T/5)%4]};
// Redraws whatever stands in front of someone, so that they can walk behind it.
function inFront(y,[l,t,w,h]){for(let a of farThings())if(a.k!=='pond'&&a.y>y){let [u,v,b,c]=thingBox(a);if(u<l+w&&l<u+b&&v<t+h&&t<v+c)a.draw()}}
function outsideLife(){
 let w=walker,list=farThings().filter(a=>movingPieces.includes(a.k)).map(a=>({y:a.y,box:thingBox(a),draw:()=>pieceMoves(a.k,a.x,a.y,!!w?.sit&&w.seat.k===a.k&&w.seat.x===a.x&&w.seat.y===a.y)}));
 if(w){let x=round(X+w.x)+(w.sit&&w.seat.k==='swing'?swayOf(true):0),y=round(w.y)-(w.sit?{swing:4,logseat:0}[w.seat.k]??1:0),busy=workNow()?.work,hide=busy&&!(busy.box[0]>x+15||busy.box[0]+busy.box[2]<x-15||busy.box[1]>y||busy.box[1]+busy.box[3]<y-60);
 list.push({y:w.y+(w.sit?.5:0),box:[x-15,y-62,30,64],draw:()=>{let on=()=>customerArt(KEEPER,x,y,w.path.length?sin(T*11):0,w.dir,w.sit);hide?alpha(.3,on):on()}})}
 for(let a of list.sort((a,b)=>a.y-b.y)){a.draw();inFront(a.y,a.box)}
}
function usePieceOut(a){
 if(onlyOne(a.k))return useThing(a.k);fx('tap');if(outSeats.includes(a.k))return sendKeeper(a.x,a.y+8,a);
 if(a.k==='sundial')return notify(clockPhase()==='Day'?'The shadow says '+clockText():'No sun on it now. It is '+clockText());
 if(a.k==='chimes'){if(!state.muted&&audio?.state==='running')[0,7,4,12].forEach((n,i)=>blip(784*2**(n/12),784*2**(n/12),1.1,.03,i*.13,'sine'));return}
 if(yardPieces[a.k][6]===1||a.k==='hedge'||a.k==='arch'){fx('leaves');for(let i=0;i<3;i++)dust(a.x-6+i*6,a.y-12);return}
 notify({deckchair:'Not falling for that again',hare:'Its ears are still up',toadstools:'Nobody home',windmill:weatherAt()==='wind'?'Round it goes!':'Turning gently',picket:'Neat and tidy',wall:'Good and solid'}[a.k])
}
// ---- The rain barrel by the door. It is the very same one that stands by the counter.
function barrelOutside(){
 let b=yardArea().top-8,x=X+(state.bigBarrel?73:76),none=state.noBarrel,s=state.barrel+'/'+capacity(),w=tw(s)+17,raining=weatherAt()==='rain'&&!calmOn();
 if(none)alpha(.35,()=>rainBarrel(x,b+3,0));else rainBarrel(x,b+3);
 if(raining&&!none)for(let i=0;i<3;i++){let f=(T*1.6+i/3)%1;rect(x-7+i*6,b-46+round(f*13),1,3,i%2?'x':'w')}
 frame(x-round(w/2),b-24,w,13,'h','c','w');if(none)txt('?',x,b-21,'b');else{spr('drop',x-round(w/2)+8,b-18,1);txt(s,x+6,b-21,'b')}
 hit('Rain barrel, '+(none?'not yours yet':state.barrel+' of '+capacity()),x-20,b-42,40,48,()=>show('barrel'))
}
// ---- Pages.
function openYardShop(i=yardTab){
 yardTab=i;if(i===USEFUL&&usefulNew()){(state.yard.told??={}).useful=true;save();return show('newuse')}if(i===WINTER&&winterNew()){(state.yard.told??={}).winter=true;save();return show('newwinter')}if(i!==4&&yardPieces[yardPick][6]!==i)yardPick=pieceIds.find(k=>yardPieces[k][6]===i);if(i===4)trimPick=[trimPick[0],trimNow(trimPick[0])];show('yardshop')}
function pieceTile(k,x,y,on){
 let [name,cost,rank,,,h]=yardPieces[k],own=state.yard?.lay?.own[k]||0,shut=!own&&reputation()<rank;frame(x,y,55,71,on?'y':'w',on?'j':'d',on?'m':'g');rect(x+3,y+3,49,53,'k');
 ctx.save();ctx.beginPath();ctx.rect(x+4,y+4,47,51);ctx.clip();rect(x+4,y+4,47,51,'#5a9440');for(let i=0,r=rng(k.length*9);i<26;i++)rect(x+4+r(47),y+4+r(51),1,2,r(2)?'#6aa84c':'j');
 let v=y+(k==='swing'?68:h>46?h+7:round(29+h/2));alpha(shut?.45:1,()=>{pieceOut(k,x+27,v,false,3);if(movingPieces.includes(k))pieceMoves(k,x+27,v)});ctx.restore();
 if(shut)txt('Rank '+rank,x+27,y+59,'r');else if(inShed(k)>0)txt('Shed '+inShed(k),x+27,y+59,'j');else{spr('coin',x+16,y+63);txt(cost,x+24,y+59,'b','left')}
 hit(name,x,y,55,71,()=>{yardPick=k;fx('tap')})
}
function trimPicture(g,k,x,y,w,h){
 ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();let was=tryTrim;tryTrim=[g,k];
 try{
 if(g===1){rect(x,y,w,h,'n');for(let u=0;u<w;u+=9)grove(x+u,y+2,9,u+4,['n','n','a','j','j']);ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();paintFence(y+h-2,x+w+60);ctx.restore();rect(x,y+h-5,w,5,'#4c7a3c')}
 else{let light=g===2&&k?'#6aa84c':'#6fb047',base=g===2&&!k?'#4c7a3c':'#5a9440';rect(x,y,w,h,base);if(g===2&&k&&k<3)mowLawn(k,x,y,w,h,light);if(g===2&&k===3)for(let q=0,r=rng(4);q<w*h/70;q++)bloom(x+r(w),y+r(h),'w');if(g===2&&!k)for(let q=0,r=rng(4);q<w*h/40;q++)rect(x+r(w),y+r(h),1,2,'j');
 if(!g){mowLawn(0,x,y,w,h,light);let u=x+floor(w/2),v=y+floor(h/2);trimLine(k,x-3,y+4,w+6);trimLine(k,x-3,y+h-5,w+6);if(k!==1)trimSide(k,u,y+4,h-9)}}
 }finally{tryTrim=was}ctx.restore()
}
function yardShopView(){
 let y=modalBox(336,'For the garden')+21,x=X-85;
 [USEFUL,0,1,2,WINTER,3,4].forEach((i,j)=>{let four=j<4,w=four?41:56,u=four?x+j*43:x+(j-4)*57;btn(yardTabs[i],u,y-21+(four?0:21),w,20,()=>openYardShop(i),yardTab===i?'green':'gold');if(i===USEFUL&&usefulNew()||i===WINTER&&winterNew())callMark(u+w-8,y-24+(four?0:21),'New')});
 if(yardTab===4){
 let [g,k]=trimPick,[name,cost,rank]=trims[g][1][k],own=ownsTrim(g,k),on=(state.yard?.lay?.on[g]||0)===k,shut=!own&&reputation()<rank;
 trims.forEach(([title,list],i)=>{
 let v=y+25+i*56;txt(title,x+1,v,'j','left');if(i===g)txt(name,x+169,v,'c','right');
 list.forEach(([label,,need],j)=>{let u=x+round(j*28.6),up=(state.yard?.lay?.on[i]||0)===j,sel=i===g&&j===k,late=!ownsTrim(i,j)&&reputation()<need;frame(u,v+11,27,40,sel?'y':'w',sel?'j':'d',sel?'m':'g');rect(u+3,v+14,21,26,'k');alpha(late?.45:1,()=>trimPicture(i,j,u+4,v+15,19,24));if(up)spr('tick',u+13,v+45);else if(late)spr('lock',u+13,v+45);else if(!ownsTrim(i,j))spr('coin',u+13,v+45);hit(title+': '+label,u,v+11,27,40,()=>{trimPick=[i,j];fx('tap')})})});
 txt(g===0?'Edging goes round your cleared plots':g===1?'For the fence at the far end':'For the plots and the far end',X,y+197,'c');
 btn(on?'In use':shut?'Opens at rank '+rank:own?'Use '+name.toLowerCase():'Buy '+name.toLowerCase(),x,y+211,170,28,()=>{if(!on)takeTrim(g,k)},on||shut||!own&&state.coins<cost?'off':'green','',own||shut?0:cost)
 }else{
 pieceIds.filter(k=>yardPieces[k][6]===yardTab).forEach((k,i)=>pieceTile(k,x+round(i%3*57.5),y+24+floor(i/3)*73,k===yardPick));
 let [name,cost,rank,,,,,about]=yardPieces[yardPick],shed=inShed(yardPick),out=putOut(yardPick),one=onlyOne(yardPick)&&shed+out>0,shut=!(state.yard?.lay?.own[yardPick])&&reputation()<rank;
 txt(name+(out?one?'  (out)':'  ('+out+' out)':''),X,y+173,'j');textBlock(about,X,y+186,166,'b');
 let buy=(u,w,s)=>{btn(shut?'Opens at rank '+rank:s,u,y+211,w,28,()=>buyOut(yardPick),shut||state.coins<cost?'off':'green','',shut?0:cost);hits.at(-1).label='Buy the '+name.toLowerCase()};
 if(one)btn(out?'One is enough':'Put it out',x,y+211,170,28,()=>{if(!out)placeOut(yardPick)},out?'off':'green');
 else if(shed>0){btn('Put it out',x,y+211,84,28,()=>placeOut(yardPick),'green');buy(x+86,84,'Buy')}else buy(x,170,'Buy')
 }
 btn('Done',x,y+243,170,26,()=>hasBack()?goBack():dismiss(),'gold')
}
function newLayView(){
 let y=modalBox(292,'Make it yours'),x=X-85;
 helpRows(y,[['Snail','Move things','Tap Arrange, then drag the projects and pieces about.'],['trolley','Add pieces','Seats, flowers, fences and more, all for your coins.'],['gem','Change the style','Pick the edging, the fence and the lawn.'],['armchair','Go for a walk','Tap the lawn and '+keeperName()+' walks there. Tap a seat to sit.'],['heart','Just for fun','No guest or project needs any of it, so do as you like.']]);
 btn('Start arranging',x,y+220,170,28,startLay,'green')
}
