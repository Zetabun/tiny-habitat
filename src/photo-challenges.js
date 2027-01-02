// Photo challenges: three rolls of four things to photograph. Each is kept as a small print and pays once.
// state.snaps holds the prints, by challenge: who was in the picture, how it looked and when. The pixels stay with the Field book.
// Each has a name, an icon, how to do it, and a test on what the camera sees: the critter, its pose and its tank.
const snaps={
 smile:['Say cheese','camera','Photograph any critter while it is awake.',(p,m)=>!m.sleep],
 act:['In the act','paw','Critters hop, climb, dig and more. Catch one doing something special.',(p,m)=>m.action>=0],
 nap:['Sweet dreams','moon','Photograph a critter fast asleep. Some sleep at night, some by day.',(p,m)=>!!m.sleep],
 colour:['True colours','flower','Photograph a critter in any colour but Classic.',p=>p.coat>0],
 toy:['Playtime','ball','Put a toy in a tank, then photograph a critter playing with it.',(p,m)=>m.toy!=null],
 rain:['Rainy day','drop','Take any photo while it rains outside.',()=>weatherAt()==='rain'],
 night:['Night shift','telescope','Photograph a critter that is wide awake after 9 pm.',(p,m)=>!m.sleep&&clockPhase()==='Night'],
 sign:['Its own way','leaf','Every kind has a habit of its own. Its page in the Field book gives a clue.',(p,m)=>m.action===2],
 baby:['Little one','shellEgg','Photograph a baby, or a young one with its parents.',(p,m,t)=>!!t.young||!p.grown&&ageFactor(p,t.last)<2],
 pair:['Together','heart','Pair two critters and wait for them to do something side by side.',(p,m)=>m.duo?.f>.6],
 fish:['Under water','Minnow','Photograph any fish in a water tank.',p=>isFish(p.kind)],
 rare:['One to protect','badgeIcon','Photograph a species at risk in real life, such as a hedgehog or an eel.',p=>['VU','EN','CR'].includes(redList[idOf(p)][0])]
};
const SNAPCOINS=8,ROLL=4,ROLLNEXT=3,snapIds=keys(snaps);
let snapPick='',snapRoll=0;
const snapOf=k=>state.snaps?.[k],rollIds=r=>snapIds.slice(r*ROLL,r*ROLL+ROLL),rollCount=r=>rollIds(r).filter(snapOf).length,snapCount=()=>snapIds.filter(snapOf).length;
// The next roll opens once three of the last one are done, so one hard picture never holds anybody up.
const rollOpen=r=>r===0||rollOpen(r-1)&&rollCount(r-1)>=ROLLNEXT;
const namedHere=()=>state.tanks.reduce((n,t)=>n+residents(t).filter(p=>p.name).length,0);
const snapsReady=()=>settledIn()&&namedHere()>1;
function snapsShut(){return introOpen('snaps')?'':namedHere()>1?soonSay('Photo challenges open very soon'):'Name two critters first'}
// Everything still to do that this moment would count for.
function snapNow(t,m=motion(t)){
 let p=t.pet;if(!p||!introOpen('snaps'))return [];
 return snapIds.filter((k,i)=>!snapOf(k)&&rollOpen(floor(i/ROLL))&&snaps[k][3](p,m,t))
}
// Called once by capture. Returns the coins earned.
function snapPhoto(t,m){
 let got=snapNow(t,m),p=t.pet,was=rollCount(0)===ROLL;if(!got.length)return 0;
 for(let k of got)(state.snaps??={})[k]={kind:idOf(p),coat:p.coat||0,seed:floor(p.seed||0),at:floor(now()),name:p.name||'',...(p.moonlit&&{moon:true})};
 if(!was&&rollCount(0)===ROLL)unlockDecor('prints');
 snapPick=got[0];snapRoll=floor(snapIds.indexOf(got[0])/ROLL);state.coins+=got.length*SNAPCOINS;gain('snap',got.length);return got.length*SNAPCOINS
}
const snapSay=got=>got.length>1?got.length+' challenges done!':snaps[got[0]][0]+'!';
function openSnaps(k=''){if(k){snapPick=k;snapRoll=floor(snapIds.indexOf(k)/ROLL)}show('snaps')}
// A little print with a white edge. The sky behind says when it was taken.
const snapSky={nap:['#243564','#416389'],night:['#1a2452','#314a77'],rain:['#768f9d','#a3b9b9'],fish:['#2f8fb0','#59b9cf'],toy:['#f7c169','#ffdf9a'],pair:['#f0a9b4','#ffd3d6'],baby:['#f3cf8c','#ffe9bd'],rare:['#86c052','#b7de86']};
function snapPrint(k,x,y,w,h,big){
 let a=snapOf(k),[c,d]=snapSky[k]||['#5cc8e2','#aeeaf0'],b=big?3:1,u=x+b,v=y+b,iw=w-2*b,ih=h-b*(big?2:3);
 rect(x-1,y-1,w+2,h+2,'k');rect(x,y,w,h,'w');rect(u,v,iw,ih,c);rect(u,v+round(ih*.45),iw,ih-round(ih*.45),d);
 if(big){let g=round(ih*.3);rect(u,v+ih-g,iw,g,k==='fish'?'#d9b878':'#6fae4e');for(let i=0;i<iw;i+=3)rect(u+i,v+ih-g-(i*7%3),1,3,k==='fish'?'#e8cd96':'#86c653')}
 let q=a&&{kind:a.kind,coat:a.coat,seed:a.seed,...(a.moon&&{moonlit:true})};
 if(!a)return;
 if(big)petSprite(q,x+floor(w/2),y+floor(h/2)+3,2,false,{},k==='nap');else{ctx.save();ctx.beginPath();ctx.rect(u,v,iw,ih);ctx.clip();petSprite(q,x+floor(w/2),y+floor(h/2),1,false,{},k==='nap');ctx.restore()}
}
function snapsView(){
 if(snapsShut())return show('menu');
 let y=hubBox(334,'Photo challenges'),x=X-85,ids=rollIds(snapRoll);if(!ids.includes(snapPick))snapPick=ids.find(k=>!snapOf(k))||ids[0];
 txt(snapCount()+' of '+snapIds.length+' done',x+2,y+1,'j','left');txt(SNAPCOINS+' coins each',X+83,y+1,'c','right');
 ids.forEach((k,i)=>{
  let a=snapOf(k),u=x+i%2*86,v=y+13+floor(i/2)*71,on=k===snapPick;frame(u,v,84,69,a?'w':on?'y':'p',on?'g':'d',on?'h':'g');
  if(a){snapPrint(k,u+15,v+5,54,46,true);spr('tick',u+73,v+11)}else{rect(u+15,v+5,54,46,'d');rect(u+16,v+6,52,44,'e');spr(snaps[k][1],u+42,v+28,2,false,Object.fromEntries(keys(P).map(c=>[c,'c'])))}
  txt(snaps[k][0],u+42,v+56,a?'j':'b');hit(snaps[k][0],u,v,84,69,()=>snapPick=k)
 });
 let a=snapOf(snapPick),v=y+157;frame(x,v,170,49,'w','d','h');
 if(a){txt(a.name||callKind(a.kind),X,v+7,'j');txt(a.name?callKind(a.kind):'',X,v+20,'b');txt(new Date(a.at).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}),X,v+33,'c')}
 else textBlock(snaps[snapPick][2],X,v+8,156,'b','center',11);
 [0,1,2].forEach(r=>{let shut=!rollOpen(r),n=rollCount(r);btn('Roll '+(r+1)+(shut?'':' '+n+'/'+ROLL),x+r*57,y+210,56,24,()=>{if(shut)return notify('Take '+ROLLNEXT+' photos from roll '+r+' first');snapRoll=r;snapPick=''},r===snapRoll?'green':shut?'off':'gold',shut?'lock':'');hits.at(-1).label='Roll '+(r+1)});
 btn('Take a photo',x,y+238,112,29,()=>snapCamera(),'green','camera');btn('Done',X+29,y+238,56,29,()=>hasBack()?goBack():dismiss(),'gold')
}
// Straight to the camera, at the tank in view or the first with a critter in it.
function snapCamera(){
 let i=tank()?.pet?.name?state.current:state.tanks.findIndex(t=>t.pet?.name);if(i<0)return notify('Name a critter first');
 if(scene!=='home'||i!==state.current)changeView('home',i);startGame('photo')
}
function snapsNewsView(){
 let y=modalBox(323,'Photo challenges!'),x=X-85,isNew=!hasBack(),p=state.tanks.find(t=>t.pet?.name)?.pet;
 frame(x,y,170,62,'#5cc8e2','j','x');rect(x+2,y+41,166,19,'l');for(let j=0;j<16;j++)rect(x+5+j*41%160,y+43+j*7%15,3,1,'m');
 if(p)petSprite(p,X,y+36,2);for(let d of [-1,1])for(let e of [-1,1]){let u=X+34*d,v=y+31+22*e;rect(u-(d>0?9:0),v,10,2,'w');rect(u,v-(e>0?9:0),2,11,'w')}
 spr('camera',X-62,y+31,2);spr('camera',X+62,y+31,2,true);
 helpRows(y+68,[['camera','Four to a roll','Twelve moments to find, a few at a time. No rush!'],['coin',SNAPCOINS+' coins each','Each one pays once. Fill roll 1 for a decoration.'],['tick','It tells you when','The camera says so when a moment counts.']]);
 textBlock('Find them under More, in Collection.',X,y+203,166,'c');
 btn(isNew?'See the challenges':'Go to the challenges',x,y+217,170,31,()=>openSnaps(),'green','camera');btn(isNew?'Later':'Done',x,y+252,170,25,()=>hasBack()?goBack():dismiss(),'gold')
}
// While the first roll is new, one hint about a picture that can be taken right now.
function snapTip(t){
 if(!introOpen('snaps')||snapCount()>=ROLL||!t.pet?.name)return [];
 let k=snapNow(t).find(k=>k!=='act'&&k!=='toy');return k?[[petName(t.pet)+' would make a good photo for "'+snaps[k][0]+'". Tap here for the camera.',()=>startGame('photo')]]:[]
}
// The decoration: prints pegged to a string, newest first.
function printString(y,n=5){
 let ids=snapIds.filter(snapOf).sort((a,b)=>snapOf(b).at-snapOf(a).at).slice(0,n),at=i=>[X+round((i-(n-1)/2)*23),y+round(4*sin((i+.5)/n*Math.PI))];
 for(let i=-1;i<n;i++){let [a,b]=i<0?[at(0)[0]-12,y-1]:at(i),[c,d]=i===n-1?[at(n-1)[0]+12,y-1]:at(i+1);line(a,b,c,d,'c')}
 ids.forEach((k,i)=>{let [u,v]=at(i),s=round(sin(T*.8+i));snapPrint(k,u-10+s,v+2,20,20);rect(u-1+s,v-1,2,4,'e')})
}
const validSnaps=(s,num)=>s.snaps==null||typeof s.snaps==='object'&&!Array.isArray(s.snaps)&&Object.entries(s.snaps).every(([k,a])=>Object.hasOwn(snaps,k)&&!!a&&typeof a==='object'&&Object.hasOwn(redList,a.kind)&&num(a.at)&&Number.isInteger(a.coat)&&a.coat>=0&&a.coat<coats.length&&num(a.seed)&&typeof a.name==='string'&&a.name.length<=40&&(a.moon==null||a.moon===true));
