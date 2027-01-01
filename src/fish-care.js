// Gravel colours, and three gentle jobs in a water tank: dusty beds, the filter and old leaves.
// These jobs are for somebody who enjoys them. One at a time in a tank, days apart, and leaving one does no harm at all.
art('siphon','.....kkkk.. ....kmmmmk. ...kmlkklmk ...klk..klk ..kkkkk.klk .kxwxxqkklk .kxwxxqk.kk .kxwxxqk... .kxdwcqk... .kdcddbk... .kkkkkkk...')
art('filterSponge','.kkkkkkkkk. kvtvvtvvvtk kvvkvvvkvtk kvvvvtvvvvk ktvkvvvkvtk kvvvtvvvtvk kbcbbcbbcbk kcbbcbbcbbk .kkkkkkkkk.')
art('oldLeaf','.......kkk. .....kkfek. ...kkfeek.. ..kfefdk... .kfedfek... .kedfek.... kfdeek..... kdekk...... kdk........ .k.........')
// ---- Gravel colours. Each is bought once and is then free to use in every tank: name, coins, shop rank, and its four inks.
const gravelLook={
 natural:['Natural',0,1,['#8d8a93','#625f6b','#b9b4b6','#d6cfc4']],midnight:['Midnight',20,1,['#454a66','#282b42','#666c8e','#8b92b4']],pearl:['Pearl',20,1,['#d2ccc8','#9b9496','#ece7e0','#ffffff']],
 ocean:['Ocean',30,1,['#3f7fb8','#26507d','#6bb0dd','#a5dcf0']],jade:['Jade',30,1,['#4d9a6a','#2c6347','#7cc78a','#b6e6ac']],sunset:['Sunset',30,1,['#c8703f','#8a4328','#e79a5b','#f6c184']],
 rose:['Rose',40,3,['#d27f9b','#944e6a','#eeacbe','#fbd6dc']],amethyst:['Amethyst',40,5,['#7d62b3','#4e3b7b','#a78ad8','#cfb8f0']],rainbow:['Rainbow',80,8,['#8b86a0','#565170','#f0c35a','#e0708c','#5fb3dd','#77c47e','#b08ade','#f3efe6']]
},gravelOwned=k=>k==='natural'||!!state.gravels?.includes(k),gravelOf=t=>gravelLook[t?.stones]?t.stones:'natural',gravelInk=t=>gravelLook[gravelOf(t)][3];
// The colour of one pebble. Natural and plain colours have two light inks, and the rainbow takes turns through six.
const pebbleInk=(ink,n)=>ink[2+(((n*7+3)%11)+n)%(ink.length-2)];
const hasGravel=t=>t.cells.some(a=>a.g==='gravel');
let gravelPick='';
function openGravel(){gravelPick='';show('gravels')}
function useGravel(t,k){
 if(!t||!gravelLook[k])return false;let [name,price,rank]=gravelLook[k];
 if(!gravelOwned(k)){
  if(reputation()<rank){notify(name+' gravel opens at rank '+rank);return false}
  if(state.coins<price){notify('Need '+(price-state.coins)+' more coins');return false}
  state.coins-=price;(state.gravels??=[]).push(k);fanfare('fresh')
 }else fx('splash');
 if(k==='natural')delete t.stones;else t.stones=k;
 notify(name+(hasGravel(t)?' gravel looks lovely!':' it is! Lay some gravel to see it.'));save();return true
}
// A strip of bed in one colour.
function gravelStrip(k,x,y,w,h){
 let ink=gravelLook[k][3],r=rng(77);rect(x,y,w,h,ink[0]);
 for(let v=y+1,i=0;v<y+h-1;v+=2)for(let u=x+r(5);u<x+w-3;u+=4+r(4),i++){let g=u,q=v+r(2)*(v<y+h-3);rect(g,q+1,3,1,ink[1]);rect(g,q,3,1,pebbleInk(ink,i))}
}
function gravelView(){
 let t=tank();if(!t)return dismiss();
 let now0=gravelOf(t),k=gravelPick||now0,y=modalBox(326,'Gravel colours'),x=X-85,[name,price,rank]=gravelLook[k],own=gravelOwned(k),shutOut=!own&&reputation()<rank;
 frame(x,y,170,64,'k','k','D',2);clipTo(x+3,y+3,164,58,()=>{
  if(t.water){sceneOf(t).ink.slice(0,5).forEach((c,i)=>rect(x+3,y+3+i*9,164,10,c));bubble(x+120,y+40-round(T*8%34),1)}else{rect(x+3,y+3,164,42,'#a9d8c0');rect(x+3,y+34,164,11,'#64906a')}
  gravelStrip(k,x+3,y+43,164,18);for(let i=0;i<41;i++)rect(x+3+i*4,y+42+round(sin(i*.9)),4,2,gravelLook[k][3][0]);
  spr(t.water?'riverstones':'rock',x+136,y+39);let p=t.pet;if(p?.name)petSprite(p,x+70+round(sin(T*.6)*18),t.water?y+27+round(sin(T*1.7)*2):y+37,1,cos(T*.6)<0,{},sleepAt(p,now()))
 });
 keys(gravelLook).forEach((q,i)=>{
  let [s,cost,need]=gravelLook[q],u=x+i%3*57,v=y+69+floor(i/3)*43,mine=gravelOwned(q),closed=!mine&&reputation()<need,on=q===k;
  frame(u,v,56,41,on?'y':'w',on?'j':'d',on?'m':'g');gravelStrip(q,u+5,v+5,46,11);txt(s,u+28,v+19,'b');
  if(q===now0){spr('tick',u+28,v+33)}else if(mine)txt('Yours',u+28,v+29,'j');else if(closed){spr('lock',u+13,v+32);txt('Rank '+need,u+34,v+29,'r')}else{spr('coin',u+19,v+33);txt(cost,u+27,v+29,'b','left')}
  hit(s+' gravel',u,v,56,41,()=>{gravelPick=q;fx('tap')})
 });
 textBlock(shutOut?name+' opens at shop rank '+rank+'.':own?'Yours to use in every tank, for free.':'Buy it once and use it in every tank.',X,y+203,166,'c');
 btn(k===now0&&own?'In use here':own?'Use in this tank':shutOut?'Opens at rank '+rank:'Buy '+name.toLowerCase(),x,y+217,170,31,()=>{if(k===now0&&own)return notify('This tank has it already');useGravel(t,k)},k===now0&&own||shutOut||!own&&state.coins<price?'off':'green','',own||shutOut?undefined:price);
 if(hasGravel(t))btn(hasBack()?'Back':'Done',x,y+253,170,26,()=>hasBack()?goBack():dismiss(),'gold');
 else{btn(hasBack()?'Back':'Done',x,y+253,84,26,()=>hasBack()?goBack():dismiss(),'gold');btn('Get gravel',X+1,y+253,84,26,()=>openShop('gravel'),'gold')}
}
// ---- The three jobs. t.upkeep counts hours of fish life towards each. rest is a pause after one is done.
const gentleJobs=['Sift','Rinse','Prune'],SIFTAT=60,RINSEAT=132,PRUNEAT=96,CAREREST=30,leafyStems=['pondweed','crowfoot','hornwort','milfoil','kelp','wrack'],
 isGentle=j=>gentleJobs.includes(j.name),bedTiles=t=>t.cells.map((a,i)=>i).filter(i=>bedTile(i)&&['gravel','sand'].includes(t.cells[i].g)),oldStems=(t,n)=>t.cells.map((a,i)=>i).filter(i=>leafyStems.includes(t.cells[i].o)&&n-t.cells[i].at>=2*DAY);
// Jobs that are worth a nudge. The gentle ones never raise an alert, and never stand in the way of another hint.
const dueJobs=t=>t.chores.filter(j=>!isGentle(j)),gentleTip=t=>{let j=introOpen('fishcare')&&t?.chores.find(isGentle);return j?[[({Sift:'The bed is a little dusty.',Rinse:'The filter would like a rub.',Prune:'A plant has a few old leaves.'})[j.name]+' Tap here to help, or leave it for another day.',()=>{tool='brush';task=j}]]:[]};
const FILTERTILE=15;
function ageBed(t,h){
 let p=t.pet,n=t.last;if(!p?.name)return;
 let u=t.upkeep??={silt:0,grime:0,leaf:0,rest:0},bed=bedTiles(t),stems=oldStems(t,n);
 if(bed.length>1)u.silt=min(SIFTAT,u.silt+h*(1+.25*(residents(t).length-1)));if(t.filter)u.grime=min(RINSEAT,u.grime+h);if(stems.length)u.leaf=min(PRUNEAT,u.leaf+h);
 u.rest=max(0,u.rest-h);if(u.rest>0||t.chores.some(isGentle))return;
 let pick=(list,add)=>list.length?list[(floor(n/HR)*7+add)%list.length]:-1,free=list=>{let a=list.filter(i=>!t.chores.some(j=>j.i===i)),b=a.filter(i=>!t.cells[i].o&&t.cells[i].ref==null);return b.length?b:a};
 if(u.grime>=RINSEAT&&t.filter)addJob(t,'Rinse',FILTERTILE);
 else if(u.silt>=SIFTAT){let i=pick(free(bed),3);if(i>=0)addJob(t,'Sift',i)}
 else if(u.leaf>=PRUNEAT){let i=pick(free(stems),5);if(i>=0)addJob(t,'Prune',i)}
}
function gentleDone(t,id){let u=t.upkeep??={silt:0,grime:0,leaf:0,rest:0};u[{Sift:'silt',Rinse:'grime',Prune:'leaf'}[id]]=0;u.rest=CAREREST}
const gentleFits=(t,j)=>{let a=t.cells[j.i];return !!t.water&&(j.name==='Rinse'?!!t.filter:j.name==='Prune'?leafyStems.includes(a.o):['gravel','sand'].includes(a.g))};
// What each one looks like, less whatever the finger has already been over.
function gentleArt(t,j,x,y,trail){
 let r=rng(j.i*53+19);
 if(j.name==='Sift')for(let n=0;n<30;n++){let a=r(64)/10,d=r(13),u=x+round(cos(a)*d*1.15),v=y+1+round(sin(a)*d*.55),w=1+r(3),ink=['#4a3a2a','#6a563a','#7d7040'][r(3)];if(!rubbed(trail,u,v,6))rect(u,v,w,1+r(2),ink)}
 if(j.name==='Rinse')for(let n=0;n<26;n++){let u=x-2+r(10),v=y-15+r(25),ink=['#5a5a34','#6f7a3a','#4a4a2c'][r(3)];if(!rubbed(trail,u,v,6))rect(u,v,2+r(2),1+r(2),ink)}
 if(j.name==='Prune')for(let n=0;n<7;n++){let u=x-8+r(17),v=y-4-r(18),side=n%2?1:-1,q=round(sin(T*1.3+n)*1);if(!rubbed(trail,u,v,6)){rect(u+q,v,3,1,'e');rect(u+q+side,v+1,3,1,'d');dot(u+q+side*2,v+2,'c')}}
}
// Dust going up the tube while it is being worked.
function siphonArt(x,y){for(let n=0;n<5;n++){let f=(T*2.2+n*.2)%1;rect(round(x+2+f*11),round(y-3-f*11),1,1,n%2?'#6a563a':'#8b7a4a')}bubble(x-4+round(sin(T*9)*2),y-6-round(T*14%9),1)}
const gentleWords={Sift:'Cleaned the bed',Rinse:'Rinsed the filter',Prune:'Snipped some old leaves'},gentleSays={Sift:'Sparkling bed',Rinse:'Filter rinsed',Prune:'Neatly snipped'};
// ---- Explained once, when the first of them turns up.
const careSpot=()=>state.tanks.findIndex(t=>t.water&&t.pet&&t.chores.some(isGentle)),careReady=()=>settledIn()&&careSpot()>=0;
function careNewsView(){
 let y=modalBox(323,'Gentle fish care'),x=X-85,isNew=!hasBack(),at=careSpot();
 frame(x,y,170,62,'k','k','D',2);clipTo(x+3,y+3,164,56,()=>{waterInk.slice(0,5).forEach((c,i)=>rect(x+3,y+3+i*9,164,10,c));gravelStrip('natural',x+3,y+45,164,14);
  let u=x+84+round(sin(T*1.5)*30);for(let n=0;n<30;n++){let q=x+44+n*29%84;if(abs(q-u)>12)rect(q,y+48+n*5%8,2,1,'#4a3a2a')}spr('siphon',u+5,y+40);siphonArt(u,y+47);for(let [q,o] of [[18,'pondweed'],[148,'crowfoot']])wetPlant(null,q,{o,at:0},x+q,y+47)});
 helpRows(y+68,[['siphon','A dusty bed','Rub the gravel or sand to lift the dust out.'],['filterSponge','A busy filter','Give it a good rub, and it runs like new.'],['oldLeaf','Old leaves','Snip back and forth to tidy up a tall plant.']]);
 textBlock('Only now and then, and never urgent.',X,y+203,166,'c');
 btn(at>=0?'Show me':'Gravel colours',x,y+217,170,31,()=>{if(at<0)return state.tanks.length?openGravel():dismiss();changeView('home',at);let t=tank();activateJob(t,t.chores.find(isGentle))},'green',at>=0?'siphon':'gravel');
 btn(isNew?'Later':'Done',x,y+252,170,25,()=>hasBack()?goBack():dismiss(),'gold')
}
// A nudge about the colours, until one has been bought.
const gravelTip=t=>settledIn()&&t?.ever&&hasGravel(t)&&!state.gravels?.length?[['Gravel comes in bright colours. Tap here to try some.',openGravel]]:[];
function validFishCare(s){
 let n=v=>Number.isFinite(v)&&v>=0&&v<1e6,list=s.gravels;
 return (list==null||Array.isArray(list)&&list.every(k=>k!=='natural'&&Object.hasOwn(gravelLook,k))&&new Set(list).size===list.length)&&
  s.tanks.every(t=>(t.stones==null||Object.hasOwn(gravelLook,t.stones))&&(t.upkeep==null||typeof t.upkeep==='object'&&['silt','grime','leaf','rest'].every(k=>n(t.upkeep[k]))))
}
