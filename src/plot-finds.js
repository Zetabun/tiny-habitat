// What lies under each cleared plot, and the bar that fills as the Back Garden comes back to life.
// Saved in state.yard, all optional: dug is the plots that have been dug over, in order, so the place in that list says what was found.
// tier is the last stage of the garden that has given its gift, and tierSeen the last one shown on its page.
// None of it pays coins, needs a visit or can be lost. A gift is given once, by settleGarden, and never while drawing.
const plotFinds=[
 // Icon, name, what sort of thing it is, a line about it. bulbs flower in the plot they were found in, every year, in the season after the name.
 ['gfMarble','Bottle marble','keep','Fizzy drinks once had a marble in the neck of the bottle to keep the bubbles in. People broke bottles to get one.'],
 ['gfDaffodil','Daffodil bulbs','bulb','After the flowers fade, the leaves feed the bulb for next year. Leave them until they turn yellow.',0],
 ['gfMole','A mole','animal','A mole can dig 20 metres of tunnel in a day, with paws like spades. It is after worms.'],
 ['gfPipe','Clay pipe','keep','Pipes like this were cheap and snapped easily, so people threw the bits away. Old gardens are full of them.'],
 ['gfCyclamen','Cyclamen','bulb','It flowers in autumn, before most of its leaves come up. The leaves look a little like ivy.',2],
 ['gardenToad','A sleepy toad','animal','Toads hide by day, sometimes in a hole that they have dug. At dusk they come out to hunt.'],
 ['gfTrowel','Old trowel','keep','Two letters are cut into the handle: R.B. Somebody used this for years.'],
 ['gfSnowdrop','Snowdrop bulbs','bulb','Their sap has its own kind of antifreeze, so that ice does not form inside them.',3],
 ['gfTin','A tin box','keep','In it is a drawing of this garden, full of flowers. On the back: "I hope someone will love it as I did. R.B."']
],
digPlots=yardPlan.map((_,i)=>i).filter(i=>!wildPlots.includes(i)),
// Points needed, name, icon, gift in a few words, and what giving it does.
gardenTiers=[
 [0,'Overgrown'],
 [8,'Waking up','basketTrap','A basket that holds 10 of each',()=>{}],
 [24,'Taking shape','moonDaisy','2 daisies and 2 wild fruit',()=>{returnGathered('moonDaisy',2);returnGathered('wildBerry',2)}],
 [45,'In bloom','gfBench','A bench for the far end',()=>givePiece('bench')],
 [66,'Full of life','sunDial','A sundial for the far end',()=>givePiece('sundial')],
 [83,'Loved again','gfSwing','A swing seat for the far end',()=>givePiece('swing')]
];
art('gfMarble','...kkkkk... ..kqxxxxk.. .kqwwxxxqk. kqwwxxqqqsk kqxxqmmqqsk kqxqmmqqqsk kqqqmqqqssk .kqqqqqssk. ..kssssskk. ...kkkkk...');
art('gfDaffodil','.....kkk....... ..kkkgggkkk.... .kgggffgggk.... .kggfeefggk.... .kggfeefggk.... ..kggffggk..... ..kggkkggkk.kk. ...kk.jk.kkkmk. .kk...jk..kmlk. kmlk..jk.kmlk.. .kmlk.jkkmlk... ..kkkkkkkkk.... ...kddeedek.... ..kdeeffeddk... ..kdeffeeddk... ...kdeeeddk.... ....kkkkkk.....');
art('gfMole','.....kkkkkkk.... ...kkAAAAAAAkk.. ..kAABBAAAAAAAk. .kAABAAAAAAAAAk. kFAAkAAAAAAAAAAk FFAAAAAAAAAAAAAk kFFAAAAAAAAAAAk. .kkkAAAAAAAAAk.. ..kFFFkkkkFFFk.. .kFkFkFkkFkFkFk. ..k.k.k..k.k.k..');
art('gfPipe','.kkkkk.......... kwwwwDk......... kbbbbDk......... kwwwDDk......... kwwwDCk......... kwwwDCk......... .kwwDCkkkk...... .kwwDDwwwwkkkk.. ..kkwwwwwwwwwwkk ....kkkkDDDDDDDk ........kkkkkkk.');
art('gfCyclamen','...kk....kk.... ..kFGk..kFGk... ..kFFGkkFFGk... .kFGFFkFFGFk... .kFkFGkkGFkFk.. ..kkGGkkGGkkk.. ...kJkk.kJk.... ....jk..jk..... ....jk.jk.kkk.. .kkkkjkjkkmmlk. kmDmlkjkkmDDmlk kDllDmkkmlllDlk .kmmlljjllmmkk. ..kkkkkkkkkk...');
art('gfTrowel','............kkk ...........keek ..........kedek .........kedek. ........kdek... .......kkkk.... ....kkkCk...... ...kCdCBk...... ..kCDCdBk...... .kCDCCBBk...... kCdCCBdk....... kCCBBBk........ kBBdkk......... .kkk...........');
art('gfSnowdrop','.....kkkk...... ....kjk.kjk.... ....jk...kwk... ...kjk..kwwwk.. .kkwkj..kwmwk.. .kwwwkjk.kwk... .kwmwkjk.jk.... ..kwk.jk.jk.kk. ...k.kjk.jkkmk. .kkk..jkkjkmlk. kmmlk.jkjkmlk.. .kmllkjjjklk... ..kkkljjjlkk... ...kdeefeddk... ....kkkkkkk....');
art('gfTin','.kkkkkkkkkkkkkk. kCDDDDDDDDDDDDCk kCrrrrrrrrrrrrBk kCroooooooooorBk kkkkkkkkkkkkkkkk .kwwwwwwwwwwwwk. .kwFwmwgwmwFwwk. .kwmmlmmlmmlmwk. kkkkkkkkkkkkkkkk kBrroorrrrrrrrAk kBrrrrrrghrrrrAk kBrrrrrrrrrrrrAk kBdrrrrrrrrrrdAk kABBBBBBBBBBBAAk .kkkkkkkkkkkkkk.');
art('gfBench','kkkkkkkkkkkkkkk kffffffffffffek kkkkkkkkkkkkkkk .kd.........dk. kkkkkkkkkkkkkkk kffffffffffffek kkkkkkkkkkkkkkk .kd.........dk. kkkkkkkkkkkkkkk kggggggggggggfk keeeeeeeeeeeedk kkkkkkkkkkkkkkk .kdk.......kdk. .kdk.......kdk. .kkk.......kkk.');
art('gfSwing','kkkkkkkkkkkkkkkkk klmwwlmwwlmwwlmwk klmwwlmwwlmwwlmwk kkkkkkkkkkkkkkkkk .kek.k.....k.kek. .kek.k.....k.kek. .kek.k.....k.kek. .kekkkkkkkkkkkek. .kekkffffffekkek. .kekkkkkkkkkkkek. .kekkggggggfkkek. .kekkkkkkkkkkkek. .kek.........kek. .kek.........kek. .kkk.........kkk.');
const dugPlots=()=>state.yard?.dug||[],dugOver=i=>dugPlots().includes(i),looseSoil=i=>!!state.yard&&state.yard.plots[i].n>2&&digPlots.includes(i)&&!dugOver(i),looseCount=()=>digPlots.filter(looseSoil).length,
bulbSeason=i=>{let n=dugPlots().indexOf(i);return n<0?null:plotFinds[n][4]??null},
// Every garden job counts one, digging a plot over two, a step of a project one, and a rare plant that is safe two.
// The wild corner is left out, because it grows back.
gardenPoints=()=>!state.yard?0:digPlots.reduce((n,i)=>n+state.yard.plots[i].n,0)+2*dugPlots().length+projectIds.reduce((n,k)=>n+project(k).n,0)+2*rareSafe(),
gardenTier=(v=gardenPoints())=>gardenTiers.findLastIndex(a=>v>=a[0]),basketMost=()=>BASKET+((state.yard?.tier||0)>0?4:0),
toClear=()=>digPlots.filter(i=>state.yard.plots[i].n<3).length;
function givePiece(k){let own=layBook().own;own[k]=min(99,(own[k]||0)+1)}
// Gives whatever the garden has reached. An older garden gets everything it has earned at once.
function settleGarden(){
 let g=state.yard;if(!g||practice)return;let to=gardenTier();
 while((g.tier||0)<to){g.tier=(g.tier||0)+1;gardenTiers[g.tier][4]();gain('bloom')}
}
// The crows and the first rare seeds come the morning after the work that brings them, so that one long day does not bring everything at once.
const byMorning=()=>!!state.yard?.eve&&state.yard.eve===jobDay();
// A garden begun since 0.99.0 brings in one big part at a time, in this order. Each waits until the garden is ready for it, the last one has been
// looked at, and PARTGAP has gone by. The work itself never waits. state.yard.pace holds when the last one opened, and which are open.
// Older gardens have no pace, and keep everything they had.
const PARTGAP=3*HR,partRules={
 grow:[()=>dugPlots().length>0,()=>!!state.yard.grow||!!state.yard.told?.grow],far:[()=>plotsClear()>=FARPLOTS,()=>!!state.yard.far],
 crows:[()=>plotsClear()>=CROWPLOTS,()=>!!state.crows],pots:[()=>plotsClear()>=POTPLOTS,()=>!!state.yard.pots||!!state.yard.told?.pots],
 beds:[()=>plotsClear()>=BEDPLOTS&&!looseCount(),()=>!!state.yard.beds]
},partOpen=k=>!state.yard?.pace||state.yard.pace.open.includes(k);
function settlePace(n=now()){
 let q=state.yard?.pace;if(!q||practice)return '';if(q.at>n)q.at=floor(n);
 if(n-q.at<PARTGAP||q.open.some(k=>!partRules[k][1]()))return '';
 let k=keys(partRules).find(k=>!q.open.includes(k)&&partRules[k][0]());if(k){q.open.push(k);q.at=floor(n)}return k||''
}
let plotFound=null;
function digUnder(i){
 if(!looseSoil(i))return false;let g=state.yard,n=(g.dug??=[]).length,[x,y]=patchAt(i);
 g.dug.push(i);useJob();yardPop('dig',x,y,i*5+2);gain('under');fanfare(n===digPlots.length-1?'grand':'treasure');
 plotFound={i,n,at:T};if(n===digPlots.length-1&&!g.beds)g.eve=g.day;settleGarden();settlePace();save();return true
}
// ---- In the garden. Loose soil sits in the middle of a plot, or at one side of it once a rare bed or the crows are there.
const patchSide=i=>!!bedAt(i)||packetSpot(i)||crowsCome()&&crowPlot()===i;
function patchAt(i){let [x,y]=plotPoint(i),h=floor(yardArea().ph);return patchSide(i)?[x-19,y+floor(h/2)-9]:[x,y+3]}
function patchArt(i){
 let [x,y]=patchAt(i),w=patchSide(i)?10:17,h=patchSide(i)?5:8,r=rng(i*41+3);
 oval(x,y+2,w+1,h,'#24152f55');oval(x,y+1,w,h,'k');oval(x,y,w-1,h-1,'c');oval(x,y-1,w-3,h-2,'d');
 for(let q=0;q<w;q++){let a=r(63)/10,e=r(80)/100;rect(x+cos(a)*(w-4)*e,y-1+sin(a)*(h-3)*e,2,1,q%3?'b':'e')}
}
// Once a plot is dug over it comes back to life: clumps round its edge that change with the season, and thicker ones where bulbs were found.
const clumpSpots=[[-25,-1],[-24,.72],[-9,-1],[8,.98],[24,-.9],[25,.5],[-13,.96],[14,-1.02]];
function clumpArt(i,j,grow=1){
 let [x,y]=plotPoint(i),h=yardArea().ph/2-7,s=seasonOf(),bulb=bulbSeason(i),on=bulb===s,[u,v]=clumpSpots[j],a=round(x+u),b=round(y+v*h),z=round((on?8:5+j%2*2)*grow);if(z<1)return;
 oval(a,b+1,4,1,'#24152f44');for(let q=-2;q<3;q++)line(a+q,b,a+round(q*1.6),b-z+abs(q),s===3&&!on?(q%2?'#5f8a5f':'a'):q%2?'j':'l');
 if(grow<.7)return;
 if(on){if(s===0){bloom(a,b-z,'g');dot(a,b-z,'e')}else if(s===2){rect(a-1,b-z-2,3,3,'F');dot(a,b-z+1,'G');rect(a+2,b-z,2,2,'G')}else{rect(a-1,b-z,3,3,'w');dot(a,b-z+2,'m');rect(a+3,b-z+2,2,2,'w')}}
 else if(s<2&&j%2===0)bloom(a,b-z,[['w','F','I'],['r','g','I']][s][(i+j)%3]);else if(s===2&&j%3===0)bloom(a,b-z,['f','o'][j%2])
}
function plotClumps(i){if(!dugOver(i)||plotFound?.i===i)return;for(let j=0;j<clumpSpots.length;j++)if((!plantedAt(i)||bulbSeason(i)===seasonOf()&&[0,1,5].includes(j))&&!(patchSide(i)&&crowsCome()&&crowPlot()===i&&j%3===2))clumpArt(i,j)}
function underWork(i){
 let [x,y]=patchAt(i),a=yardArea(),side=patchSide(i),w=side?30:44,h=side?22:30;
 return {key:'under'+i,act:'dig',need:side?70:90,box:[x-w/2,y-h/2,w,h],ready:()=>true,done:()=>digUnder(i),paint(){let g=state.yard,was=plotFound;(g.dug??=[]).push(i);plotFound=null;try{paintYard()}finally{g.dug.pop();if(!g.dug.length)delete g.dug;plotFound=was}}}
}
function looseScene(){
 for(let i of digPlots){
 if(!looseSoil(i))continue;let [x,y]=patchAt(i),a=yardArea(),side=patchSide(i),w=underWork(i);
 if(!panel&&workNow()?.work.key!==w.key){let k=(T*.8+i*.37)%1.6;if(k<.8&&!calmOn())gleam(x+[-5,4,0][floor(T*.5+i)%3],y-2,round(3*sin(k/.8*Math.PI)));let v=y-(side?11:16)+round(sin(T*3+i));box(x-8,v-8,16,16,'k');box(x-7,v-7,14,14,'g');spr('trowel',x,v)}
 let l=side?x-14:x-a.pw/2,t=side?y-22:y-a.ph/2;workHit('Dig the loose soil, plot '+(i+1),l,t,side?30:a.pw,side?32:floor(a.ph),w)
 }
 // The moment it comes up: clumps spring up one after another, and petals and butterflies fly.
 let f=plotFound;if(!f)return;let u=T-f.at;
 if(dugOver(f.i)){
 for(let j=0;j<clumpSpots.length;j++)clumpArt(f.i,j,calmOn()?1:clamp((u-.12*j)*4,0,1));
 let [x,y]=plotPoint(f.i);if(!calmOn()&&u<1.4)for(let j=0;j<5;j++){let k=clamp(u*1.2-j*.08,0,1);if(k>0&&k<1)butterflyArt(x+(j-2)*(6+k*16)+round(sin(T*7+j)*3),y-k*46,['i','g','w','x','I'][j],j)}
 }
 if(u>1.15&&!panel&&!down){underShown=f.n;plotFound=null;show('plotfind')}
}
function butterflyArt(x,y,c,j=0){x=round(x);y=round(y);let w=floor(T*9+j)%2?3:1;for(let d of [-1,1]){rect(d<0?x-w:x+1,y-2,w,3,c);rect(d<0?x-max(1,w-1):x+1,y+1,max(1,w-1),2,c);if(w>1)dot(x+d*3,y-2,'k')}rect(x,y-2,1,5,'k')}
// The better the garden, the more goes on in it: butterflies by day, small birds in winter, and glow-worms on summer nights.
function gardenLife(){
 let n=min(5,state.yard.tier||0),s=seasonOf(),part=clockPhase(),a=yardArea(),t=calmOn()?4:T;if(!n)return;
 if(part==='Night'){if(s===1)for(let j=0;j<n+1;j++){let k=sin(t*1.3+j*2);if(k>0)alpha(k*.8,()=>{rect(a.l+12+j*61%164,a.top+18+j*47%(a.h-40),2,2,'y')})}return}
 for(let j=0;j<n;j++){
 let p=t*.12+j*1.9,x=X+sin(p*1.7+j)*82,y=a.top+a.h*(.18+.13*j)+sin(p*3.1)*14;
 if(s<3)butterflyArt(x,y,['w','g','i','x','o'][j],j);
 else if(j<3){let hop=sin(t*3+j*2)>.8?-2:0,u=round(X+[-70,8,66][j]+sin(p)*9),v=round(a.top+a.h*[.24,.52,.73][j]);oval(u,v+5,4,1,'#24152f55');rect(u-3,v+hop,6,4,'k');rect(u-2,v+hop,4,3,['d','B','e'][j]);rect(u+(sin(p)>0?2:-4),v-2+hop,3,3,'k');dot(u+(sin(p)>0?5:-5),v-1+hop,'g')}
 }
}
// The bar at the foot of both ends of the garden. It says how far it is to the next gift.
function tierPart(v=gardenPoints()){let i=gardenTier(v),a=gardenTiers[i][0],b=gardenTiers[i+1]?.[0];return b==null?{i,n:1,of:1,top:true}:{i,n:v-a,of:b-a}}
let barWas=null,barAt=-9;
function gardenBar(x0,x1,v){
 let q=tierPart(),key=q.i+':'+q.n,w=x1-x0,m=round(x0+w/2);if(barWas!==null&&barWas!==key)barAt=T;barWas=key;let hot=T-barAt<1.2&&!calmOn();
 spr('leaf',x0+4,v+7);txt(w>40?gardenTiers[q.i][1]:(q.i+1)+'/'+gardenTiers.length,x0+(w>30?11:9),v+3,hot?'y':'w','left');
 rect(x0,v+13,w,5,'k');rect(x0+1,v+14,w-2,3,'b');let f=round((w-2)*q.n/q.of);if(f>0){rect(x0+1,v+14,f,3,hot&&floor(T*8)%2?'w':'m');rect(x0+1,v+14,f,1,'y')}
 hit('How the garden is doing',x0-1,v,w+2,20,()=>show('gardenbar'))
}
const tierNews=()=>!!state.yard&&(state.yard.tier||0)>(state.yard.tierSeen||0);
// Opens the page for a new stage, once anything that was just dug up has been looked at.
function tierCheck(){if(tierNews()&&!panel&&!down&&!plotFound&&!workNow()&&!yardPops.some(a=>T-a.at<1&&T>=a.at)&&until<now()&&!arranging){show('gardenup');fanfare('grand')}}
// ---- Pages.
let underShown=0,underPick=0;
function findPic(n,x,y,w,h){
 let [icon,,sort]=plotFinds[n],z=min(3,floor((h-14)/sprites[icon].length));frame(x,y,w,h,'#4c7a3c','j','l');ctx.save();ctx.beginPath();ctx.rect(x+2,y+2,w-4,h-4);ctx.clip();
 for(let i=0,r=rng(9);i<w;i++)rect(x+r(w),y+r(h),1,3,r(3)?'j':'l');let u=x+round(w/2),v=y+round(h/2)+3;
 oval(u,v+14,46,17,'k');oval(u,v+13,45,16,'c');oval(u,v+12,42,14,'b');let r=rng(n+4);for(let i=0;i<34;i++){let a=r(63)/10;rect(u+cos(a)*r(40),v+12+sin(a)*r(13),2,1,i%2?'d':'c')}
 if(!calmOn())for(let i=0;i<8;i++){let a=T*.6+i*.785;rect(u+round(cos(a)*34),v+round(sin(a)*20),2,2,'h')}
 spr(icon,u,v+(sort==='animal'&&!calmOn()?round(sin(T*3)):0),z);ctx.restore()
}
const sortSays={keep:'Yours to keep',bulb:'Planted back, to flower every year',animal:'It has gone on its way'};
function plotFindView(){
 let [,name,sort,about,season]=plotFinds[underShown],n=dugPlots().length,all=n===plotFinds.length,y=modalBox(248,all?'The last one!':'Found in the garden!'),x=X-85;
 findPic(underShown,x,y,170,78);txt(name,X,y+86,'j');frame(x,y+100,170,57,'w','d','h');textBlock(about,X,y+107,160,'b');
 txt(sort==='bulb'?'They will flower every '+['spring','summer','autumn','winter'][season]:sortSays[sort],X,y+164,'c');
 btn('All finds '+n+'/'+plotFinds.length,x,y+177,84,28,()=>{underPick=underShown;show('plotfinds')},'gold');btn('Lovely!',X+1,y+177,84,28,dismiss)
}
function plotFindsView(){
 let n=dugPlots().length,y=modalBox(300,'Under the plots'),x=X-85;
 plotFinds.forEach(([id,name],i)=>{let u=x+i%3*57,v=y+floor(i/3)*45,got=i<n;frame(u,v,56,42,got?underPick===i?'m':'w':'p','d','h');if(got)spr(id,u+28,v+21,2>38/sprites[id].length?1:2);else txt('?',u+28,v+17,'c');hit(got?name:'Not found yet '+(i+1),u,v,56,42,()=>{underPick=i})});
 let got=underPick<n,[,name,sort,about]=plotFinds[underPick];frame(x,y+138,170,68,'w','d','h');txt(got?name:'Not found yet',X,y+144,got?'j':'c');
 textBlock(got?about:'Clear a plot, then dig over its loose soil. Something is waiting under every one.',X,y+158,160,'b');
 txt(n===plotFinds.length?'All nine found!':n+' of 9 found',X,y+213,'c');btn('Your garden',x,y+228,84,28,()=>show('gardenbar'),'gold');btn('Done',X+1,y+228,84,28,()=>hasBack()?goBack():dismiss(),'green')
}
function gardenStrip(x,y,w,q){box(x,y,w,9,'k');rect(x+1,y+1,w-2,7,'p');let f=round((w-2)*q.n/q.of);if(f>0){rect(x+1,y+1,f,7,'l');rect(x+1,y+1,f,2,'m')}}
function giftRow(i,x,y,got,h=33){
 let [need,name,icon,gift]=gardenTiers[i];frame(x,y,170,h,got?'#e4efbf':'w','d','h');spr(icon,x+16,y+floor(h/2));
 txt(name,x+31,y+(h>30?6:4),'j','left');txt(gift,x+31,y+(h>30?19:15),'b','left');if(got)spr('tick',x+160,y+9)
}
function gardenBarView(){
 let q=tierPart(),y=modalBox(328,'Your garden'),x=X-85;
 txt(gardenTiers[q.i][1],X,y+1,'j');gardenStrip(x+10,y+14,150,q);txt(q.top?'Every plot, project and rare plant is done!':q.n+' of '+q.of+' to the next gift',X,y+28,'c');
 textBlock('Clear plots, dig them over, build at the far end and save rare plants.',X,y+42,166,'b');
 for(let i=1;i<gardenTiers.length;i++)giftRow(i,x,y+68+(i-1)*36,q.i>=i);
 btn('Finds '+dugPlots().length+'/'+plotFinds.length,x,y+256,84,28,()=>{underPick=max(0,dugPlots().length-1);show('plotfinds')},'gold');btn('Done',X+1,y+256,84,28,()=>hasBack()?goBack():dismiss(),'green')
}
function gardenUpView(){
 let g=state.yard;if(!g)return dismiss();let to=g.tier||0,from=min(g.tierSeen||0,to-1),list=gardenTiers.map((_,i)=>i).filter(i=>i>from&&i<=to),far=to>2&&!canArrange(),gap=list.length>3?30:36,y=modalBox(173+list.length*gap+(far?26:0),'The garden is changing!'),x=X-85;
 frame(x,y,170,62,'#4c7a3c','j','l');let r=rng(12);for(let i=0;i<120;i++)rect(x+3+r(163),y+3+r(55),1,3,r(3)?'j':'l');
 for(let j=0;j<4+to*3;j++)bloom(x+9+r(152),y+30+r(26),['w','g','F','I','r'][j%5]);for(let j=0;j<=to;j++)butterflyArt(x+18+j*28+(calmOn()?0:sin(T*1.6+j)*6),y+14+(calmOn()?0:cos(T*2+j)*5),['w','g','i','x','o','I'][j],j);
 txt(gardenTiers[to][1],X,y+70,'j','center');txt(list.length>1?'Gifts for all that you have done:':to<2?'The bar shows how far the next gift is.':'A gift for all that you have done:',X,y+83,'c');
 list.forEach((i,j)=>giftRow(i,x,y+97+j*gap,false,gap-3));let v=y+97+list.length*gap;if(far){textBlock('Finish a project there, and you can put things out where you like.',X,v+2,164,'c');v+=26}
 btn('Lovely!',x,v+3,170,29,dismiss,'green','heart')
}
// Shown once to somebody whose garden was started before 0.96.0.
// However either page is closed, it has been seen.
function gardenMet(){let g=state.yard;if(!g)return;if(panel==='gardenup')g.tierSeen=g.tier||0;else (g.told??={}).free=true;save()}
const gardenNews=()=>!!state.yard&&!!state.yard.done&&!state.yard.told?.free;
function gardenNewsView(){
 let y=modalBox(274,'More to do outside'),x=X-85;frame(x,y,170,50,'#4c7a3c','j','l');let r=rng(6);for(let i=0;i<90;i++)rect(x+3+r(163),y+3+r(43),1,3,r(3)?'j':'l');oval(X,y+32,30,11,'k');oval(X,y+31,29,10,'c');oval(X,y+30,25,7,'d');spr('trowel',X+4,y+22,2);
 [['snip','No more daily limit. Work out here for as long as you like.'],['trowel','There is loose soil under each clear plot. Dig it over and see what comes up.'],['leaf','The bar below fills as the garden comes back to life. Each stage brings a gift.']].forEach(([k,s],i)=>{let v=y+55+i*46;frame(x,v,170,43,'w','d','h');spr(k,x+15,v+21);textBlock(s,x+31,v+6,136,'b','left')});
 btn('Get digging',x,y+200,170,30,dismiss,'green','leaf')
}
function validPlotFinds(g,nat){
 const q=g.pace;if(q!=null&&!(typeof q==='object'&&nat(q.at,1e14)&&Array.isArray(q.open)&&new Set(q.open).size===q.open.length&&q.open.every(k=>Object.hasOwn(partRules,k))))return false;
 return (g.eve==null||typeof g.eve==='string')&&(g.dug==null||Array.isArray(g.dug)&&g.dug.length<=digPlots.length&&new Set(g.dug).size===g.dug.length&&g.dug.every(i=>digPlots.includes(i)))&&['tier','tierSeen'].every(k=>g[k]==null||nat(g[k],gardenTiers.length-1))
}
