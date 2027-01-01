// What a plot of the Back Garden becomes once it has been dug over: flowers, vegetables, herbs or a mini meadow. Free to choose and to change.
// Saved in state.yard.grow, one entry for each planted plot: {k, at, rich}. at is when it was planted or last picked, rich when compost was used.
// It grows while the player is away, waits as long as it likes once it is ready, and is picked by hand. Nothing here pays coins or can be sold.
// A rare plant or the crows may live in the same plot. Then it keeps to the two sides. state.yard.veg counts the vegetables, which are only for meals.
const growPlans={
 // Name, days to grow, icon, what it gives, the way it is picked, and a word for what is there.
 flowers:['Flower bed',2,'posy','Pick a pot of flowers for a tank. Red admirals visit.','reap','flowers'],
 veg:['Veg patch',2,'gvPumpkin','Two meals for critters that eat plants. Wood pigeons visit.','pluck','veg'],
 herbs:['Herb corner',2,'herbpot','Cut a pot of herbs for a tank. Hoverflies visit.','reap','herbs'],
 meadow:['Mini meadow',2,'gvMeadow','Critters hide in it, so you find more. Cut it for grass.','reap','the meadow']
},growIds=keys(growPlans),VEGMOST=12,MEADOWLUCK=.05,
// Who eats what the veg patch grows.
vegFor={Snail:1,Woodlouse:1,Cricket:1,Earthworm:1,'Field mouse':1,'Hazel dormouse':1,'Leopard slug':1,'Dart frog':0,'Leaf insect':0,Chameleon:0,'Giant millipede':1,'Bearded dragon':1,Jerboa:1,'Desert beetle':1,Tortoise:1};
art('posy','....kk..kk.... ...krrkkggk.kk .kkkrgkkgfkkIk kIIkkkjkkkkIgk kIgkjkjkjkkkkk .kkkkjjjjkkwwk kmmkjjljjkkgwk kmlljjjjllkkk. .kkkkkkkkkkkk. ..kfeeeeeedk.. ..kkkkkkkkkk.. ...kfeeeedk... ...kfeeedck... ....kkkkkk....');
art('herbpot','.....kkk.kk... .kk.kmmkkmmk.. kmmkkmljkmljk. kmljkkjjkkjkkk .kjjkmmkjjkmmk .kkjkmljjjkmlk kmmkjjjjljjjjk kmljljjljjlkk. .kkkkkkkkkkkk. ..kfeeeeeedk.. ..kkkkkkkkkk.. ...kfeeeedk... ...kfeeedck... ....kkkkkk....');
art('gvLettuce','...kkkkk... .kkmyymmkk. kmmyyyymmlk kmlmyymlmlk kllmmmmmllk kmlllmllllk .kjlllllljk ..kjjjjjkk. ...kkkkk...');
art('gvRadish','.kk...kk. kmmk.kmmk kmlmkmllk .kljkjlk. ..kkjkk.. ..koook.. .koorrrk. .korrrrk. .kkrrrkk. ...kwk... ....k....');
art('gvPumpkin','.....kk.... ....kjjk... .kkkkjkkkk. kgfekfgekek kgfekgfekdk kffekgfekdk kffekffekdk keedkeedkck .kkkkkkkkk.');
art('gvLeek','kk..kk..kk kjk.kjkkjk .kjkkjkjk. .kkjjjjkk. ..kjljjk.. ..kkllkk.. ...kmmk... ...kwwk... ...kwwk... ...kwDk... ...kwwk... ....kk....');
art('gvHerb','...kk..kk... ..kmmkkmmk.. .kkmlkkmlkk. kmmkjkkjkmmk kmljjmmjjmlk .kkjmmljjkk. kmmkjmljkmmk kmljjjjjjmlk .kkkkkkkkkk.');
art('gvMeadow','...kk.....k... ..krrk...kgk.. ..krrk..kgfgk. ...kk.kk.kgk.. .m.jkwwwk.k.m. .ml.jwgwk.j.ml ..l.jkwkjkkkl. m.jljjkj.ksqk. lmjlj.jj.kqsk. .ljljmjj.ljk.m .ljjjmjljlj.ml jljjjlljlljjl. .jjjjjjjjjjjj.');
art('admiralFly','.kk.......kk. kwkkk...kkkwk kkAokk.kkoAkk .kAAokkkoAAk. .kkAAokoAAkk. ..kkkkkkkkk.. .kAAokkkoAAk. .kAookkkooAk. ..kkk.k.kkk..');
art('hoverFly','.kk...kk. kxwk.kwxk .kxwkwxk. ..kkkkk.. ..krbrk.. ..kgggk.. ..kbbbk.. ..kgggk.. ..kkbkk.. ...kgk... ....k....');
art('woodPigeon','....kkkk....... ...kBBBBk...... .kkBBkBBk...... kfeBBBBBk...... .kkFzwzzkkk.... ..kFFwBBBBAkk.. ..kFFFBBCBBAAk. ..kFFFBBBCBBAAk ...kEFFBBBBwAAk ....kEEEBBBkkkk .....kkkkkkk... ......kr.kr.... ......kk.kk....');
{let list={posy:['Flower pot',0,{green:1,light:1},'Picked from your own flower bed. 1 greenery and 1 light. Butterflies sip from it.'],herbpot:['Herb pot',0,{green:1,cover:1},'Cut from your own herb corner. 1 greenery and 1 cover. Butterflies like it too.']};
 Object.assign(furnishings,list);for(let k in list)stock[k]=[list[k][0],0,1,list[k][3]];let ks=keys(list);materials.push(...ks);gathered.push(...ks);giftOnly.push(...ks);gardenPlants.push(...ks);crops.push(...ks);aisles.Plants.push(...ks);
 Object.assign(diets.Butterfly,{posy:'Nectar',herbpot:'Nectar'});Object.assign(diets.Snail,{posy:'Petals'})}
Object.assign(workActs,{
 reap:[64,'Swipe across the plot to cut it','snip','Trim','done Trim'],
 pluck:[22,'Hold the veg and pull it up','','tug','done Weed']
});RUBR.reap=9;
// ---- Rules.
const growBook=()=>state.yard?.grow||{},plantedAt=i=>growBook()[i]||null,plotTime=q=>growPlans[q.k][1]*DAY,
growAge=(i,n=now())=>{let q=plantedAt(i);return q?clamp((n-q.at)/plotTime(q),0,1):0},
// 0 just planted, 1 growing, 2 ready to pick.
growStage=(i,n)=>{let a=growAge(i,n);return a>=1?2:a>=.35?1:0},growReady=i=>!!plantedAt(i)&&growAge(i)>=1,
growSide=i=>!!bedAt(i)||packetSpot(i)||crowsCome()&&crowPlot()===i,growOf=k=>digPlots.filter(i=>plantedAt(i)?.k===k),
// Grown enough for a guest to notice.
growShows=k=>growOf(k).find(i=>growStage(i)>0)??-1,barePlots=()=>dugPlots().filter(i=>!plantedAt(i)),
meadowLuck=()=>MEADOWLUCK*min(3,growOf('meadow').filter(i=>growStage(i)>0).length),
vegLeft=()=>state.yard?.veg||0;
// What stops a plot from being picked just now. Nothing is lost by leaving it.
function growFull(i){
 let k=plantedAt(i)?.k;return k==='veg'?vegLeft()>=VEGMOST?'You have plenty of veg. It will keep here':'':k==='flowers'||k==='herbs'?yardHas(growPlans[k][2])>=basketMost()?'Your basket has enough of those. It will keep here':'':''
}
// A meadow is better left long, so nobody is asked to cut it.
const growCalls=()=>digPlots.filter(i=>growReady(i)&&!growFull(i)&&plantedAt(i).k!=='meadow').length;
function plantPlot(i,k,n=now()){
 if(!dugOver(i)||!growPlans[k]||plantedAt(i)?.k===k||!partOpen('grow'))return false;let g=state.yard;if(growReady(i)&&!growFull(i))pickPlot(i,n);
 (g.grow??={})[i]={k,at:floor(n)};(g.told??={}).grow=true;growNew={i,at:T};fanfare('fresh');save();return true
}
function pickPlot(i,n=now()){
 if(!growReady(i))return false;let no=growFull(i);if(no){notify(no);return false}
 let g=state.yard,q=plantedAt(i),[x,y]=plotPoint(i),[,,icon,,act]=growPlans[q.k],say='';
 if(q.k==='veg'){let add=min(2,VEGMOST-vegLeft());g.veg=vegLeft()+add;say='Garden veg +'+add}
 else if(q.k==='meadow'){let add=clamp(basketMost()-yardHas('grass'),0,2);if(add)returnGathered('grass',add);say=add?'Grass +'+add:'All cut. Your basket has enough grass'}
 else{returnGathered(icon);say=furnishings[icon][0]+' +1'}
 useJob(n);q.at=floor(n);delete q.rich;yardPop(act,x,y,i*7+5);yardFly={k:q.k==='meadow'?'grass':q.k==='veg'?cropOf():icon,x,y,at:T};
 let p=g.picked??={},first=!p[q.k];p[q.k]=min(1e6,(p[q.k]||0)+1);if(first){gain('grown');fanfare('star')}else gain('picks');notify(say);save();return true
}
function feedPlot(i){
 let q=plantedAt(i),h=heapNow();if(!q||q.rich||growReady(i)||h.lots<1)return false;h.lots--;q.at=max(0,q.at-DAY);q.rich=true;fx('leaves');save();return true
}
// A clock put back does not leave a plot waiting for longer than it should.
function settlePlots(n=now()){for(let q of Object.values(growBook()))if(q.at>n)q.at=floor(n)}
const growKey=()=>digPlots.map(i=>plantedAt(i)?plantedAt(i).k[0]+growStage(i)+(growSide(i)?'s':''):'').join('.');
function validGrow(g,nat){
 return (g.veg==null||nat(g.veg,VEGMOST))&&(g.picked==null||typeof g.picked==='object'&&Object.entries(g.picked).every(([k,n])=>growIds.includes(k)&&nat(n)))&&
 (g.grow==null||typeof g.grow==='object'&&!Array.isArray(g.grow)&&Object.entries(g.grow).every(([i,q])=>digPlots.includes(+i)&&(g.dug||[]).includes(+i)&&q&&growIds.includes(q.k)&&nat(q.at,1e14)&&(q.rich==null||q.rich===true)))
}
// ---- Drawing. Everything stands on (x,y). s is the stage and j says which of its neighbours it is.
const cropOf=()=>['gvRadish','gvLettuce','gvPumpkin','gvLeek'][seasonOf()];
function sproutArt(x,y){rect(x,y-3,1,3,'j');rect(x-2,y-4,2,1,'m');rect(x+1,y-5,2,1,'l')}
function flowerArt(x,y,s,j){
 if(!s)return sproutArt(x,y);let h=s>1?10+j%3*2:7,c=[['r','g','F'],['r','g','I'],['J','o','F'],['w','I','F']][seasonOf()][j%3];
 if(s>1){rect(x-5,y-3,11,4,'a');rect(x-4,y-6,4,4,'j');rect(x+1,y-5,4,4,'j');rect(x-4,y-6,2,2,'m');rect(x+3,y-5,2,2,'l')}line(x,y,x,y-h,'j');rect(x-3,y-4,3,2,'l');rect(x+1,y-5,3,2,'m');rect(x-2,y-2,5,2,'j');
 if(s<2){rect(x-1,y-h-2,3,3,'l');dot(x,y-h-2,c);return}
 let b=y-h-1;rect(x-3,b-3,7,7,'k');rect(x-4,b-2,9,5,'k');rect(x-2,b-3,5,7,c);rect(x-3,b-2,7,5,c);rect(x-1,b-1,3,3,c==='g'||c==='f'?'d':'g');rect(x-2,b-3,2,1,'w');let c2=[['w','F','r'],['w','r','g'],['F','g','J'],['F','w','w']][seasonOf()][j%3];if(j%2){rect(x+3,b+3,5,5,'k');rect(x+4,b+3,3,4,c2);dot(x+5,b+5,'g')}else{rect(x-7,b+4,5,5,'k');rect(x-6,b+4,3,4,c2);dot(x-5,b+6,'g')}
}
function vegArt(x,y,s,j){if(!s)return sproutArt(x,y);if(s<2){rect(x-3,y-3,7,3,'j');rect(x-4,y-5,3,3,'l');rect(x+2,y-5,3,3,'l');rect(x-1,y-6,3,4,'m');return}let k=cropOf();spr(k,x,y-floor(sprites[k].length/2)+1,1,j%2>0)}
function herbArt(x,y,s,j){
 if(!s)return sproutArt(x,y);if(s<2){rect(x-3,y-4,7,4,'j');rect(x-3,y-5,3,2,'l');rect(x+1,y-6,3,2,'m');return}
 spr('gvHerb',x,y-4,1,j%2>0,j%3===1?{m:'v',l:'t',j:'a'}:{});if(j%3===1&&seasonOf()<3)for(let q=-4;q<5;q+=4){rect(x+q,y-13+abs(q)%3,1,4,'j');rect(x+q-1,y-15+abs(q)%3,2,4,'I');dot(x+q,y-15+abs(q)%3,'J')}
}
function meadowArt(x,y,s,j,seed){
 let r=rng(seed+j*13),z=[4,9,14][s],cs=seasonOf()===3?['D','C','D']:seasonOf()===2?['h','e','w']:['r','w','s'];
 for(let q=0;q<9;q++){let u=x-7+r(15),h=z-r(4),lean=r(3)-1;line(u,y+r(3),u+lean,y-h,seasonOf()>1?['#97803c','#c8a552','j'][q%3]:['j','l','m'][q%3])}
 if(s>1)for(let q=0;q<2;q++){let u=x-6+r(13),v=y-z-r(4),c=cs[(j+q)%3];line(u,y,u,v,'j');rect(u-1,v-1,3,3,c);dot(u,v,c==='w'?'g':'k')}
}
const growArts={flowers:flowerArt,veg:vegArt,herbs:herbArt,meadow:meadowArt};
// Where things stand in a plot w by h, as offsets from its middle. Beside a rare plant or the crows only the two sides are used.
function growSpots(k,w,h,side){
 let rows=clamp(floor((h-8)/(k==='veg'?14:13)),2,5),list=[],us=side?[-25,25]:k==='veg'?[-20,-7,7,20]:k==='meadow'?[-23,-12,0,12,23]:[-21,-7,8,21];
 for(let q=0;q<rows;q++){let v=round(-h/2+h*(q+.88)/rows);us.forEach((u,j)=>list.push([u+(k==='veg'||side?0:(q%2?4:-3)),v-2,q*us.length+j]))}return list
}
// The ground first, then every plant from the back to the front. show is how far each has popped up, for the moment of planting.
function growGround(i,x,y,w,h,k,side){
 if(k==='meadow'){let r=rng(i*7+2);for(let q=0;q<(side?40:110);q++){let u=side?(q%2?-1:1)*(18+r(12)):r(w-4)-w/2+2,v=r(h-4)-h/2+3;rect(x+u,y+v,1,2,q%3?'j':'#4c7a3c')}return}
 let spots=growSpots(k,w,h,side);if(side){for(let [u,v] of spots){oval(x+u,y+v,7,3,'k');oval(x+u,y+v,6,2,'b')}return}
 let vs=[...new Set(spots.map(a=>a[1]))];
 {box(x-w/2+3,y-h/2+4,w-6,h-7,'k');rect(x-w/2+4,y-h/2+5,w-8,h-9,'b');let r=rng(i*5+9);for(let q=0;q<w*h/40;q++)rect(x-w/2+5+r(w-12),y-h/2+6+r(h-12),2,1,q%3?'c':'d');
 if(k==='veg')for(let v of vs){rect(x-w/2+5,y+v-3,w-10,6,'c');rect(x-w/2+5,y+v-3,w-10,1,'d');rect(x-w/2+5,y+v+3,w-10,1,'k');for(let q=0;q<8;q++)rect(x-w/2+7+q*6,y+v+q%2*2,2,1,'d')}
 if(k==='herbs')for(let q=0;q<5;q++){let t=(q+.5)/5,u=x-w/2+8+t*(w-16),v=y+h/2-6-t*(h-12);oval(u,v,5,3,'k');oval(u,v-1,4,2,'C');rect(u-2,v-2,3,1,'D')}}
}
function growArt(i,x,y,w,h,k,s,side,show=()=>1){
 for(let [u,v,j] of growSpots(k,w,h,side)){let f=show(j);if(f<=0)continue;growArts[k](x+u,y+v,f<.5?0:min(s,f<1?1:2),j+i,i*17+5)}
}
let growNew=null;
// Called twice as the garden is painted: the soil goes under the clumps at the edge, and what grows in it goes over them.
function paintGrow(soil){
 let a=yardArea(),w=a.pw,h=floor(a.ph);
 for(let i of digPlots){let q=plantedAt(i);if(!q)continue;let [x,y]=plotPoint(i),side=growSide(i);if(soil)growGround(i,x,y,w,h,q.k,side);else if(growNew?.i!==i)growArt(i,x,y,w,h,q.k,growStage(i),side)}
}
function growWork(i){
 let a=yardArea(),[x,y]=plotPoint(i),q=plantedAt(i),w=a.pw,h=floor(a.ph),side=growSide(i),act=growPlans[q.k][4];
 return {key:'grow'+i,act,box:[x-w/2-4,y-h/2-16,w+8,h+20],ready:()=>{let no=growFull(i);if(no)notify(no);return !no},done:()=>pickPlot(i),
 paint(){let was=q.at;q.at=now();try{paintYard()}finally{q.at=was}},
 loose:act==='pluck'?d=>{let f=d.progress||0,s=f>.3&&!calmOn()?round(sin(T*46)*f):0,dx=round((d.px-d.sx)*.7)+s,dy=round((d.py-d.sy)*.7);growArt(i,x+dx,y+dy,w,h,q.k,2,side)}:null}
}
function growScene(){
 let a=yardArea(),w=a.pw,h=floor(a.ph);
 if(growNew){let u=T-growNew.at,i=growNew.i,q=plantedAt(i);if(!q||u>1.3||u<0)growNew=null;else{let [x,y]=plotPoint(i);growArt(i,x,y,w,h,q.k,growStage(i),growSide(i),j=>calmOn()?1:clamp((u-j*.05)*3,0,1))}}
 // A rare plant, a packet of its seed or the crows have the middle of the plot. The left edge then belongs to what grows beside them.
 for(let i of dugPlots()){
 let [x,y]=plotPoint(i),q=plantedAt(i),side=growSide(i),ripe=growReady(i),l=x-w/2,t=y-a.ph/2,wide=side?27:w;
 hit(q?growPlans[q.k][0]+', plot '+(i+1):(partOpen('grow')?'Plant plot ':'Dug plot ')+(i+1),l,t,wide,h,()=>openPlot(i));if(panel||state.yard.find?.plot===i||plotFound?.i===i)continue;
 if(!q){if(!partOpen('grow'))continue;let u=side?l+11:x,v=side?y+floor(h/2)-12:y;box(u-6,v-6,12,12,'#24152f88');rect(u-3,v-1,6,2,'h');rect(u-1,v-3,2,6,'h')}
 else if(ripe&&!growFull(i)){
 workHit((growPlans[q.k][4]==='pluck'?'Pull up ':'Cut ')+growPlans[q.k][5]+', plot '+(i+1),l,t,wide,h,growWork(i));
 if(workNow()?.work.key!=='grow'+i){let u=side?l+10:x,v=round(y-h/2+9)+(calmOn()?0:round(sin(T*3+i)));box(u-8,v-8,16,16,'k');box(u-7,v-7,14,14,'m');spr(q.k==='veg'?cropOf():'snip',u,v)}
 }}
}
// ---- Pages.
let plotID=0,growPick='flowers';
const soilRests='The soil is settling. Plant here later';
function openPlot(i){plotID=i;if(!partOpen('grow'))return notify(soilRests);if(plantedAt(i))return show('plotpage');openGrow(i)}
function openGrow(i){plotID=i;growPick=plantedAt(i)?.k||growIds.find(k=>!growOf(k).length)||'flowers';show('growpick')}
function growPickView(){
 let q=plantedAt(plotID);if(!dugOver(plotID))return dismiss();let y=modalBox(276,q?'Grow something else?':'What shall grow here?'),x=X-85;
 textBlock(q?'Changing is free. The new plants start from the beginning.':'Choose for this plot. It grows while you are away, and you can change it.',X,y,168,'c');
 growIds.forEach((k,j)=>{let [name,days,icon,gives]=growPlans[k],v=y+25+j*43,on=growPick===k,n=growOf(k).length;frame(x,v,170,40,on?'#dff0c0':'w',on?'j':'d',on?'m':'h');spr(icon,x+15,v+(n?14:20));if(n)txt('x'+n,x+15,v+27,'c');txt(name,x+30,v+4,on?'j':'b','left');txt(days+' days',x+165,v+4,'c','right');textBlock(gives,x+30,v+15,138,'b','left',10);hit(name,x,v,170,40,()=>{growPick=k;fx('tap')})});
 let same=q?.k===growPick;btn(same?'Growing here now':'Plant it',x,y+200,112,30,()=>{if(same)return dismiss();if(plantPlot(plotID,growPick)){let k=growPick;dismiss();notify(growPlans[k][0]+' planted!')}},same?'off':'green','leaf');btn(q?'Back':'Later',X+29,y+200,56,30,()=>{(state.yard.told??={}).grow=true;save();if(q&&hasBack())goBack();else dismiss()},'gold')
}
function plotPageView(){
 let i=plotID,q=plantedAt(i);if(!q)return dismiss();
 let k=bedAt(i),sow=!k&&packetIn()&&bedPlots.includes(i),y=modalBox(k||sow?291:258,growPlans[q.k][0]),x=X-85,v=y+86;
 frame(x,y,170,78,'l','j','w');ctx.save();ctx.beginPath();ctx.rect(x+2,y+2,166,74);ctx.clip();
 for(let u of [-56,0,56])growGround(i,X+u,y+40,60,70,q.k,!!k&&!u);for(let u of [-56,0,56])growArt(i,X+u,y+40,60,70,q.k,growStage(i),!!k&&!u);if(k){oval(X,y+58,20,9,'k');oval(X,y+57,19,8,'b');rareArt(k,bedPlants()[k].s,X,y+58,2,!!moonBloom(k))}ctx.restore();
 let a=growAge(i),t=plotTime(q)-(now()-q.at),no=growFull(i);box(x+20,v,130,8,'k');rect(x+21,v+1,128,6,'p');rect(x+21,v+1,round(128*a),6,'l');rect(x+21,v+1,round(128*a),1,'m');
 txt(a<1?(q.rich?'With compost: ':'Ready in ')+waitWords(t):no?'Ready, but you have plenty for now':'Ready to pick outside, by hand',X,v+13,a<1?'c':'j');frame(x,v+27,170,36,'w','d','h');textBlock(growPlans[q.k][3],X,v+33,160,'b');v+=70;
 let feed=a<1&&!q.rich&&heapNow().lots;btn(feed?'Add compost':'Garden basket',x,v,84,28,()=>{if(!feed)return show('gathered');if(feedPlot(i))notify('Ready a day sooner')},feed?'green':'gold');btn('Change it',X+1,v,84,28,()=>openGrow(i),'gold');v+=33;
 if(k||sow){btn(k?rarePlants[k][0]:'Sow the rare seeds here',x,v,170,28,()=>openRarePlot(i),'gold','seedPacket');v+=33}
 btn('Done',x,v,170,26,dismiss)
}
// Only for the first time something is ready, so that nobody misses how it works.
const growTip=()=>!menuShut('Garden')&&growCalls()&&!state.yard.picked?[['Something you planted is ready to pick. Tap here to go outside.',openYard]]:[];
// ---- Guests that come for what is grown.
const growGuests={'Red admiral':'flowers','Wood pigeon':'veg','Marmalade hoverfly':'herbs','Slow worm':'meadow'};
Object.assign(yardGuests,{
 'Red admiral':['admiralFly',()=>growShows('flowers')>=0&&[1,2].includes(seasonOf())&&clockPhase()==='Day','Grow a flower bed. It comes by day in summer and autumn.','Many red admirals fly here from Europe and North Africa in spring. Their young are the ones that we see in autumn.'],
 'Wood pigeon':['woodPigeon',()=>growShows('veg')>=0&&clockPhase()==='Day','Grow a veg patch. It comes by day, all year round.','Wood pigeons love cabbage leaves. They feed their chicks on a rich milk that they make in the throat.'],
 'Marmalade hoverfly':['hoverFly',()=>growShows('herbs')>=0&&seasonOf()<2&&clockPhase()==='Day','Grow a herb corner. It comes by day in spring and summer.','It looks like a small wasp, but it is a fly. Many cross the sea to get here. Their young eat greenfly.'],
 'Slow worm':['wSlow',()=>growShows('meadow')>=0&&seasonOf()<3&&clockPhase()!=='Night','Grow a mini meadow. Look for it from spring to autumn.','It looks like a snake, but it is a lizard with no legs. It hunts slugs in long grass.']
});
const growGuestAt=k=>max(0,growShows(growGuests[k]));
