// The fishing rod, the rock pool net and reeling in.
// Both are one thing to buy, and both are trap FISHTRAP in a save. Which one is used depends on the spot, so an old save needs no change.
// All timing and odds are the trap's own, in trapping.js. Nothing here may hint at who is on the line: every pull comes from the time of the cast.
art('fishingRod','...........kkk ..........kgdk .........kgk.k ........kgk..k .......kdk...k ......kdk....k .....kdk.....k ....kdk......k ...kbk......ok .kkbk......kwk kxkk.......kkk kkk..........');
art('poolNet','......kkk...... ......kok...... ......kkk...... .....k.k.k..... ....k..k..k.... ...k...k...k... ..k....k....k.. .kkkkkkkkkkkkk. kffggggggggggfk .kkkkkkkkkkkkk. .kqxqxqxqxqxqk. .kxqxqxqxqxqxk. ..kqxqxqxqxqk.. ...kkqxqxqkk... .....kkkkk.....');
art('fishPail','....kkkkk.... ..kk.....kk.. .k.........k. kkkkkkkkkkkkk kxxqqqqqqqxxk kuxxqqqqqxxuk kDuuuuuuuuuDk .kDuvvvvvuDk. .kDuvvvvvuDk. .kDuvvvvvuDk. ..kDuvvvuDk.. ..kkkkkkkkk..');
art('floatTop','.kkk. koobk koook kwwwk kwxwk .kkk. ..k..');
art('rodMini','......k .....kk ....k.k ...k..k ..k...o .k..... k......');
// Salt water has a net on a rope. Fresh water has the rod.
const shoreSpot=s=>fishPool(s).some(i=>isSea(kinds[i]));
const kitAt=(j,s)=>j!==FISHTRAP?trapTypes[j]:shoreSpot(s)?['Rock pool net','poolNet']:trapTypes[FISHTRAP];
const kitOf=z=>kitAt(z.trap,z.spot);
// What each of them is called while it is out. `yes` and `no` are for when it is ready, with and without a catch.
const kitSays={
 trap:{set:'Trap set!',sign:'Trap set',yes:'Trap ready!',no:'Trap ready!',at:'Trap set at ',out:'Your trap is out',ready:'Your trap is ready!',short:'Trap out ',check:'Check your trap',watch:'Watch your trap',told:'Something is in your trap!',still:'Your trap is ready to check',keeps:'Your trap keeps working',day:'The first trap each day is a quick one.'},
 rod:{set:'Line cast!',sign:'Line out',yes:'A bite!',no:'No bite',at:'Fishing at ',out:'Your line is in the water',ready:'There is a bite on your rod!',short:'Line out ',check:'Go to your rod',watch:'Watch your line',told:'There\'s a bite on your rod!',still:'Your line has been very quiet',keeps:'Your line stays out',day:'The first catch each day is a quick one.'},
 net:{set:'Net down!',sign:'Net down',yes:'In the net!',no:'Net is empty',at:'Net down at ',out:'Your net is in the pool',ready:'Something is in your net!',short:'Net down ',check:'Go to your net',watch:'Watch your net',told:'Something is in your net!',still:'Your net has been very quiet',keeps:'Your net stays down',day:'The first catch each day is a quick one.'}
};
const kitName=(j,s)=>j!==FISHTRAP?'trap':shoreSpot(s)?'net':'rod',saysAt=z=>kitSays[kitName(z.trap,z.spot)],saysReady=z=>!z.kind&&z.trap===FISHTRAP?saysAt(z).still+'.':saysAt(z).ready;
// ---- The rod on its rest, or the net on its rope, in the picture of a spot. y is the top of the picture.
function rodBend(x,y,tx,ty){
 for(let edge of [1,0])for(let i=0;i<=80;i++){let q=i/80,u=round(x+(tx-x)*q),v=round(y+(ty-y)*(2*q-q*q)),w=q<.3?2:1;edge?rect(u-1,v-1,w+2,w+2,'k'):rect(u,v,w,w,q<.16?'b':q<.3?'e':q<.7?'d':'f')}
}
// Where the float sits in each picture, from the middle and from the top, so that it always lands on water.
const floatAt={2:[0,63],5:[22,56],15:[20,54],16:[20,54],17:[20,55],18:[22,56],19:[20,55],20:[22,58]};
function drawRod(y,z){
 let a=z.ready||calmOn()?99:T-trapDrop,bite=z.ready&&z.kind,tug=bite&&!calmOn()&&T%1.5<.55?1:0,sea=shoreSpot(z.spot),fly=clamp(a/.55,0,1);
 if(sea){
 let down=round((1-fly)*-40),shake=tug?round(sin(T*26)*1.5):0,v=y+62+down+round(sin(T*1.5));
 rect(X-31,y+28,5,48,'k');rect(X-30,y+29,3,46,'d');rect(X-30,y+29,1,46,'e');line(X-28,y+30,X+6,y+22,'k',3);line(X-28,y+30,X+6,y+22,'d');
 line(X+6,y+23,X+6+shake,v-17,'w');
 oval(X+6,y+71,25,7,'#6f6a68');oval(X+6,y+71,23,6,'#3b93a8');oval(X+6,y+70,19,4,'#4fb3bd');
 spr('poolNet',X+6+shake,v-3,2);if(fly===1){alpha(.6,()=>oval(X+6,y+73,19,4,'#4fb3bd'));waterRing(X+6,y+68,bite?1:.5)}
 if(bite)spr('bang',X+27,y+38+round(sin(T*5)*2));
 return
 }
 let [at,low]=floatAt[z.spot]||[22,56],tx=X+at-32,ty=y+24+(bite?6+tug*5:round(sin(T*1.3))),fx0=X+at,fy=y+low,dip=bite?tug?7:2:round(sin(T*1.8)*1.4),u=round(tx+(fx0-tx)*fly),v=round(ty+(fy-ty)*fly-sin(fly*Math.PI)*22)+(fly===1?dip:0);
 let rx=tx-37;rect(rx,y+56,4,21,'k');rect(rx+1,y+57,2,19,'c');rect(rx-2,y+53,3,5,'k');rect(rx+3,y+53,3,5,'k');
 rodBend(tx-55,y+74,tx,ty);line(tx,ty,u,v-4,'w');
 if(fly===1)waterRing(u,fy+3,bite?1:.5);
 if(dip<5)spr('floatTop',u,v);else for(let j=0;j<4;j++){let q=(T*2+j/4)%1;rect(u+(j-1.5)*6*q,fy-q*9*(1-q)*3,2,2,'w')}
 if(bite)spr('bang',u+1,y+40+round(sin(T*5)*2))
}
art('bang','kkkkk kgggk kgggk kgggk kgggk kkgkk kkkkk kgggk kgggk kkkkk');
function waterRing(x,y,f=1){for(let j=0;j<2;j++){let q=(T*.45*f+j/2)%1,w=round(5+q*13);alpha(.8*(1-q),()=>{rect(x-w,y,round(w*.7),1,'w');rect(x+w-round(w*.7),y,round(w*.7),1,'w');rect(x-round(w*.5),y+2,w,1,'x')})}}
// ---- Live bait from the jars. Only the rod and the net take it. In the list of baits it follows the three from the shop, so lureID 3 is worms.
// A save keeps it in `live` on what is set, 0 to 2 as in baitKinds, beside an ordinary `bait`. One is used for each cast.
// It is as good as the best bait for the spot, draws those who like it, and brings somebody new more often. It never changes the Moonlit chance.
const LIVEFOND=3,LIVENEW=2.5,liveFans=[baitKinds[0].eats,['Minnow','Stickleback'],baitKinds[2].eats];
const isLive=b=>b>=lures.length,liveOpen=()=>!menuShut('Bait'),lureCount=j=>j===FISHTRAP&&liveOpen()?lures.length+baitKinds.length:lures.length;
const lureOf=b=>isLive(b)?['Live '+baitKinds[b-3].name.toLowerCase(),baitKinds[b-3].icon]:lures[b],lureLeft=b=>isLive(b)?state.insects?.jar[b-3]||0:wildStock().bait[b];
const baitOf=z=>lureOf(z.live!=null?z.live+3:z.bait);
const liveWeight=(k,b)=>!isLive(b)?1:(liveFans[b-3].includes(k)?LIVEFOND:1)*(met(k)?1:LIVENEW);
// Live bait stays on the rod. A trap goes back to what the shop sells.
function fitLure(){if(isLive(lureID)&&trapID!==FISHTRAP)lureID=max(0,wildStock().bait.findIndex(Boolean))}
const jarFull=()=>state.insects?.jar.some(Boolean),liveBaitReady=()=>liveOpen()&&!!state.wild?.traps[FISHTRAP]&&state.known.some(isFish)&&jarFull()&&!state.wild.set;
function liveBaitView(){
 let y=modalBox(306,'Live bait for fishing'),x=X-85;
 textBlock('Your rod and your net can use the bugs you catch and raise.',X,y,164,'b','center',10);
 [['worm','Worms','Perch, carp, eels and most shore animals love them.'],['aphid','Aphids','A tasty snack for small fish, such as minnows.'],['blueFly','Flies','Char, bullheads and sticklebacks go for these.'],['book','Somebody new','Kinds you have not found yet come more often.']].forEach(([k,t,s],i)=>{let v=y+25+i*43,n=i<3?state.insects?.jar[i]||0:null;frame(x,v,170,41,'w','d','h');spr(k,x+18,v+20,i<3?2:1);txt(t,x+37,v+5,'j','left');if(n!=null)txt('×'+n,X+79,v+5,'b','right');textBlock(s,x+37,v+16,129,'b','left',10)});
 textBlock('Pick it in place of bait before you cast. One is used each time.',X,y+201,164,'b','center',10);
 btn('Go fishing',x,y+229,84,30,()=>{if(state.wild?.set)return show('wild');let k=state.insects?.jar.findIndex(Boolean)??-1;mapSide=0;toFish();if(k>=0)lureID=k+3},'green','fishingRod');btn('Got it',X+1,y+229,84,30,()=>hasBack()?goBack():dismiss(),'gold')
}
// A rod or a net that is ready, on the page of its spot.
function biteCard(y,z){
 let s=z.spot,says=saysAt(z),net=shoreSpot(s),who=z.pair!=null&&seekFor(z),full=z.kind&&carrierFull();
 txt(sites[s][0]+'   /   '+kitOf(z)[0],X,y+93,'c');frame(X-83,y+114,166,81,'w','d','g');
 spr(net?'poolNet':'fishingRod',X+(z.kind&&!calmOn()?round(sin(T*26)*(T%1.6<.5?2:0)):0),y+142,3);
 txt(z.kind?says.told:says.still,X,y+176,'j');
 textBlock(full?'Your carrier is full. Find a home for someone or set one free first. It will wait.':z.kind?who?'Could this be a partner for '+petName(who)+'?':'It will wait for you. Take as long as you like.':z.pair!=null?'Nobody came this time. Let\'s try again. Water costs nothing.':'Nobody came this time. Try fresh bait, or another spot.',X,y+209,153);
 btn(!z.kind?net?'Lift the net':'Wind in the line':full?'Open carrier':net?'Lift the net':'Reel it in',X-85,y+268,170,29,openReel,'green',full?'carrier':kitOf(z)[1])
}
// ---- Reeling in. `far` runs from 1 to 0 and `strain` from 0 to 1. Whoever it is can never get away: a slip only takes longer, and holding the button all the way still works.
let reel=null;
const HOLD='Hold to reel',LIFT='Hold to lift';
function openReel(){
 let z=state.wild?.set;if(!z?.ready||z.trap!==FISHTRAP)return openForest();
 if(!z.kind){collectTrap();return show('forest')}
 if(carrierFull())return show('carrier');
 reel={z,r:rng(floor(z.start/1000)%2147483+7),far:1,strain:0,pull:false,wait:2,auto:false,tick:0,slip:0,end:0};show('reel')
}
const reelHeld=()=>!!down&&[HOLD,LIFT].includes(down.label)&&panel==='reel';
// Called by the main loop with the seconds since the last frame.
function reelTime(dt){
 let q=reel;if(!q)return;if(panel!=='reel'||state.wild?.set!==q.z){reel=null;return}
 if(q.end){q.end+=dt;if(q.end>.8){reel=null;down=null;if(collectTrap())show('catch');else show('forest')}return}
 let on=q.auto||reelHeld();q.slip=max(0,q.slip-dt);q.wait-=dt;
 if(q.wait<=0){q.pull=!q.pull&&!q.auto;q.wait=q.pull?.9+q.r(8)/10:1.9+q.r(12)/10;if(q.pull)fx('tug')}
 if(q.auto)q.pull=false;
 if(on&&q.pull){
 q.strain+=dt*1.15;if(q.strain>=1){q.strain=.25;q.far=min(1,q.far+.06);q.slip=.9;q.pull=false;q.wait=1.9+q.r(12)/10;fx('slip')}
 }else{
 q.strain=max(0,q.strain-dt*1.3);
 if(on&&!q.slip){q.far-=dt*(q.auto?.3:.13);q.tick-=dt;if(q.tick<=0){q.tick=q.auto?.09:.13;fx('reel')}}
 }
 if(q.far<=0){q.far=0;q.end=.001;fx('splash')}
}
// The picture: deep water, a line, and only ever the same dark shape, whoever it is.
function reelScene(x,y,w,h,q,net){
 let top=y+38,by=round(sin(T*1.6)),on=q.auto||reelHeld(),live=q.pull&&!q.end;
 clipTo(x,y,w,h,()=>{
 rect(x,y,w,38,'#bfe7ef');rect(x,y+22,w,16,'#dcf1e4');if(!net)for(let i=0;i<14;i++)oval(x+i*14,y+37,10,7+i*5%6,i%2?'#7fb49a':'#8fc3a5');else{rect(x,y+30,w,8,'#4fa3b8');rect(x,y+30,w,1,'#d9f3ea')}
 (net?['#7fd6d3','#4fb3bd','#3b93a8','#2f7690','#285f7a']:['#8ed2cb','#5fb0ae','#478f97','#37727f','#2c5b6a']).forEach((c,i)=>rect(x,top+i*floor((h-38)/5),w,h,c));
 rect(x,top,w,2,'w');for(let i=0;i<9;i++)rect(x+(i*23+T*5)%w,top+5+i*13%40,9,1,'#ffffff66');
 rect(x,y+h-9,w,9,net?'#d9c48f':'#8a7d6c');for(let i=0;i<30;i++)rect(x+i*37%w,y+h-7+i*5%6,2,1,net?'#bfa670':'#a99b84');
 let sway=calmOn()?0:sin(T*(live?9:1.7))*(live?7:3);
 if(net){
 let u=x+w/2+round(sway/2),v=round(top+4+q.far*(h-66))+by;line(x+w/2,y-2,u,v-28,'w');spr('poolNet',u,v,4);
 alpha(.75,()=>{oval(u,v+15,13,6,'#123a4c');rect(u+10+round(sway/3),v+12,7,3,'#123a4c')});bubble(u+14,v-8-round(T*9%24),2)
 }else{
 let tx=x+70,ty=y+15+round((on?4:0)+q.strain*9+(live?3:0)),u=round(x+60+q.far*62+sway),v=round(top+13+q.far*(h-76)+by);
 rodBend(x-4,y+60,tx,ty);let sag=on||live?0:5;for(let i=0;i<=90;i++){let a=i/90;rect(tx+(u-tx)*a,ty+(v-ty)*a+sin(a*Math.PI)*sag,1,1,'w')}
 let e=live?u-14:u+14;
 // It faces away while it pulls, and comes along when it is calm.
 alpha(.7,()=>{oval(e,v,15,6,'#16323f');for(let j=0;j<7;j++)rect(e+(live?-15-j:14+j),v-j+round(sin(T*(live?16:6))*1.5),2,2*j+1,'#16323f')});
 if(live)for(let j=0;j<5;j++){let a=(T*1.8+j/5)%1;alpha(1-a,()=>oval(e-10+j*7,v-4-a*16,2,2,'x'))}
 }
 if(q.end){let a=min(1,q.end/.6);for(let j=0;j<16;j++){let b=j/16*Math.PI;rect(x+(net?w/2:64)+cos(b)*46*a,top+4-sin(b)*40*a+22*a*a,3,3,j%2?'w':'x')}}
 })
}
function reelView(){
 let q=reel;if(!q)return openForest();
 let net=shoreSpot(q.z.spot),y=modalBox(344,net?'Something is in your net!':'There\'s a bite!'),x=X-85,live=q.pull&&!q.end,label=net?LIFT:HOLD;
 frame(x,y,170,150,'k','k','D',2);reelScene(x+3,y+3,164,144,q,net);
 let say=q.end?'Here it comes!':q.slip?net?'Oops, it slid back. No harm done!':'The line slipped. No harm done!':q.auto?'Slowly does it...':live?net?'It\'s wriggling! Let go.':'It\'s pulling! Let go.':q.far>.99?net?'Hold the button to lift the net.':'Hold the button to reel it in.':q.far<.25?'Nearly there!':net?'All calm. Lift gently.':'It\'s calm. Reel it in!';
 frame(x,y+154,170,21,live?'r':'j',live?'b':'n',live?'o':'m');txt(say,X,y+160,'w');
 txt(net?'Rope':'Line',x,y+182,'b','left');frame(x+36,y+180,134,12,'a','n','t');rect(x+38,y+182,round(130*min(1,q.strain)),8,q.strain>.65?'r':q.strain>.3?'g':'m');
 txt('Close',x,y+197,'b','left');frame(x+36,y+195,134,12,'a','n','t');rect(x+38,y+197,round(130*(1-q.far)),8,'u');
 btn(label,x,y+212,170,44,()=>{},q.end||q.auto?'off':live?'red':'green',net?'poolNet':'fishingRod');
 txt('Take your time. It can\'t get away.',X,y+260,'c');
 btn(net?'Lift it for me':'Reel it in for me',x,y+273,112,27,()=>{q.auto=true;q.pull=false;q.wait=99},q.auto||q.end?'off':'gold');btn('Later',x+114,y+273,56,27,()=>{reel=null;show('wild')},'gold')
}
// ---- Shown once to anybody who had the fish trap, and kept in the help book. New players get the rod itself instead.
const rodDue=()=>!!state.wild?.traps[FISHTRAP]&&!introOpen('rod')&&!practice;
const rodKnown=()=>{(state.intro??={}).rod??=floor(now())};
function rodNewsView(){
 let old=rodNewsFor,y=modalBox(341,old?'Your new fishing rod':'How to fish'),x=X-85,z=state.wild?.set,out=z?.trap===FISHTRAP;
 frame(x,y,170,66,'k','k','D',2);clipTo(x+3,y+3,164,60,()=>{riverScene(x+3,y+27,164,38);rect(x+3,y+3,164,25,'#cdeef2');rodBend(x+4,y+58,x+74,y+14);line(x+74,y+14,x+108,y+31,'w');spr('floatTop',x+108,y+34+round(sin(T*2)));waterRing(x+108,y+37,.5)});
 [['fishingRod','Cast a line',old?'Your fish trap is now a rod. Use it at any fish sign.':'Cast your rod at any spot on the map that has a fish sign.'],
 ['floatTop','Wait for a bite','A bite waits for you, even if you close the game.'],
 ['fishPail','Reel it in','Hold to reel. Let go when it pulls. It can never get away.'],
 ['poolNet','At the seaside','You get a net as well, for pools by the sea.']].forEach(([k,t,s],i)=>{let v=y+70+i*42;frame(x,v,170,40,'w','d','g');spr(k,x+18,v+20);txt(t,x+37,v+5,'j','left');textBlock(s,x+37,v+16,129,'b','left',10)});
 txt(out&&old?'The one you left out is a '+(shoreSpot(z.spot)?'net':'line')+' now.':'The hook has no barb, so it slips out.',X,y+242,'c');
 btn('To the map',x,y+256,84,30,()=>{mapSide=0;if(state.wild?.set)return show('wild');toFish()},'green','fishingRod');btn('Got it',X+1,y+256,84,30,()=>old?dismiss():goBack(),'gold')
}
let rodNewsFor=false;
function openRodHelp(){rodNewsFor=false;show('rodnews')}
