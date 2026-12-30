// The far end of the Back Garden, through the old gate. Things to build, one step a day each, and the wild guests that come for them.
// Saved in state.yard.far: one entry for each project, {n steps done, day of the last step, paid for the next step, look}.
// A step is one of the day's garden jobs, done by hand as in yard-work.js. Projects cost coins and basket things. They never pay coins. Keep it that way.
// Nothing here falls apart while the player is away. At most one small thing waits to be tidied, and leaving it costs nothing.
const FARPLOTS=5,projects={
 // Name, icon, what it brings, a tip for a real garden, looks, then the steps: what to do, how, coins, basket things.
 path:{name:'Garden path',icon:'rock',brings:'A bird that likes to run',done:'The path is finished!',tip:'A path lets you walk through a garden without treading on what grows there.',looks:['Stone','Brick','Logs'],
 steps:[['Pull out the weeds','weed'],['Rake the soil flat','level'],['Lay the first half','lay',15],['Lay the rest, with moss in the gaps','lay',10,{moss:2}]]},
 bath:{name:'Bird bath',icon:'drop',brings:'A bird that needs a wash',done:'The bird bath is finished!',tip:'Keep the water shallow, and change it often so that it stays clean.',looks:['Stone','Clay','Blue'],
 steps:[['Pull out the weeds','weed'],['Dig a level bed for it','dig'],['Set the bath on its stand','lay',30,{grass:1}],['Fill it with water','fill']]},
 pond:{name:'Small pond',icon:'waterlily',brings:'Three guests, at different times of year',done:'The pond is finished!',tip:'Give a pond a slope or a ramp, so that a hedgehog can climb out if it falls in.',looks:['Stones','Logs','Grassy'],
 steps:[['Cut back the tangle','weed'],['Dig the pond','dig'],['Edge it, and add a ramp','lay',45,{twigs:3}],['Fill it with water','fill'],['Plant the edges','dig',0,{grass:2,leaves:2}]]},
 hotel:{name:'Bug hotel',icon:'bugHotel',brings:'Two guests, in spring and in winter',done:'The bug hotel is open!',tip:'Stems and holes of different sizes suit different kinds of bee.',looks:['Red','Green','Slate'],
 steps:[['Pull out the weeds','weed'],['Put up the frame','lay',20,{twigs:2}],['Fill it with stems and leaves','lay',0,{twigs:2,leaves:2}]]},
 house:{name:'Hedgehog house',icon:'hogHouse',brings:'A prickly guest after sunset',done:'The hedgehog house is ready!',tip:'Choose a quiet, shady place, and turn the door away from the wind.',looks:['Leafy','Mossy','Heather'],
 steps:[['Pull out the weeds','weed'],['Set the box in the shade','lay',30,{twigs:1}],['Rake dry leaves over it','heap',0,{leaves:3}]]},
 lights:{name:'Garden lights',icon:'lantern',needs:'path',brings:'A pink moth, when they are off',done:'The lights are ready!',tip:'Keep garden lights low and warm, and turn them off when nobody needs them. Moths like the dark.',looks:['Lantern','Globe','Toadstool'],
 steps:[['Dig holes beside the path','dig'],['Set the first two lamps','lay',20],['Set the last two lamps','lay',20]]}
},projectIds=keys(projects);
art('wagtailBird','....kkkk..... ...kkwwkk.... ...kwkwwkk... ..kkwwwkkk... ....kkkBBkk.. ....kwwkBBkkk ....kwwwkkkwk .....kwwwkk.. ......k.k.... ......k.k....');
art('blackBird','...kkkk.... ..knnnnk... .kknggnnk.. kfgnkgnnnk. .kknnnnnnk. ..knnnnnnkk ..knnnnAnnk ...knnnnkkk ....kkkk... ....c.c....');
art('hawkerFly','...kk.......kk... ..kxwk.....kwxk.. ..kxxwk...kwxxk.. ...kkxxkkkxxkk... .kkkkkxkskxkkkkk. kxwwxxkkqkkxxwwxk .kkkkk.kkk.kkkkk. .......kmk....... .......ksk....... .......kmk....... .......ksk....... ........k........');
art('heronBird','....kkkk....... .kkkwwnnk...... kgggwkwnnnk.... .kkkwwwkkk..... ....kwwk....... .....kwwk...... .....kwwk...... ....kwwk....... ...kwwkkkkk.... ...kwwBBCCBkk.. ...kwwCBBCBBBk. ....kwwCCBBCnnk .....kwwwCBnnk. ......kkkkkkk.. ........e.e.... ........e.e.... ........e.e.... .......ee.ee...');
art('masonBee','.....xx..xx.... ....xwwxxwwx... ....xwwxxwwx... ..kkkxxkxxkkk.. .knnkfffkeeeekk .knwkffekedededk .knnkffekeeeeek ..kkkkkkkkkkkk. ....k..k..k....');
art('sevenSpot','.....kkkkk.... ...kkoorookk.. ..koookrkooork ..korkorokorkk .korroorrorrok .kkkrkrrrkrkwk ..krrrrrrrrkkk ...kkkkkkkkkk. ....k..k..k...');
art('hawkMoth','.kk..........kk. kGGkk......kkGGk kFGGGkk..kkGGGFk kmFFGGGkkGGGFFmk .kmmFFGkGGkFFmk. ..kkmmkGFGkmkk.. ....kkkmGmkk.... ...kFFkGFGkFFk.. ...kkkkmGmkkkk.. ......kGFGk..... .......kGk...... ........k.......');
art('bugHotel','......kkk...... ....kkrorkk.... ..kkrroorrrkk.. .krroorrrorrrk. kkkkkkkkkkkkkkk .kbhbhkeedekpk. .khbhbkdeedkpk. .kbhbhkeeedkpk. .kkkkkkkkkkkkk. .kpdpkbhbhkeek. .kdkdkhbhbkdek. .kpdpkbhbhkedk. .kkkkkkkkkkkkk. ..kdk.....kdk.. ..kkk.....kkk..');
art('hogHouse','.....kkkkkk..... ...kkefeedekk... ..kfeedefeefek.. .kedfeefedeedfk. .kfeedeefeefdek. kedkkkkkkkkkkdfk keekppppppppkeek kfdkpkkkkppdkfek keekdkbbkddpkedk kdekpkbbkppdkefk kkkkkkkkkkkkkkkk');
Object.assign(yardGuests,{
 'Pied wagtail':['wagtailBird',()=>built('path')&&clockPhase()==='Day','Finish the path. It comes by day.','Pied wagtails dash about on open ground after insects, and wag their long tails as they go.','far'],
 Blackbird:['blackBird',()=>built('bath'),'Finish the bird bath.','Bathing loosens dirt, so that a bird can tidy its feathers. Clean feathers keep it warm and dry.','far'],
 'Common frog':['Frog',()=>built('pond')&&seasonOf()<3,'Finish the pond. It comes in spring, summer and autumn.','Some male frogs spend the winter in the mud at the bottom of a pond. They take in oxygen through their skin.','far'],
 'Southern hawker':['hawkerFly',()=>built('pond')&&[1,2].includes(seasonOf())&&clockPhase()==='Day','Finish the pond. It comes on summer and autumn days.','This dragonfly starts life in a pond, where it lives for two or three years before it can fly.','far'],
 'Grey heron':['heronBird',()=>built('pond')&&[2,3].includes(seasonOf())&&clockPhase()!=='Night','Finish the pond. It comes in autumn and winter.','A heron stands very still beside the water, then strikes. It eats fish, frogs and even small mammals.','far'],
 'Red mason bee':['masonBee',()=>built('hotel')&&seasonOf()===0&&clockPhase()==='Day','Finish the bug hotel. It comes on spring days.','She lays her eggs one behind another in a hollow stem, and walls each one off with mud.','far'],
 'Seven-spot ladybird':['sevenSpot',()=>built('hotel')&&seasonOf()>1,'Finish the bug hotel. It comes in autumn and winter.','Grown ladybirds spend the winter in dry places such as hollow stems, sometimes in a big group.','far'],
 Hedgehog:['Hedgehog',()=>built('house')&&seasonOf()<3&&clockPhase()!=='Day','Finish the hedgehog house. It comes after sunset.','A hedgehog makes a nest of dry leaves, and sleeps there through the cold months.','far'],
 'Elephant hawk-moth':['hawkMoth',()=>built('lights')&&!lightsOn()&&clockPhase()==='Night'&&[5,6].includes(new Date(now()).getMonth()),'Turn the garden lights off on an early summer night.','It sips nectar from flowers such as honeysuckle, and can see their colours even in the dark.','far']
});
const thingNames={grass:'Grass',leaves:'Leaves',twigs:'Twigs',moss:'Moss'};
const farOpen=()=>!!state.yard&&(!!state.yard.far||plotsClear()>=FARPLOTS),farBook=()=>state.yard.far??={},
project=k=>state.yard?.far?.[k]||{n:0},built=k=>project(k).n>=projects[k].steps.length,buildsDone=()=>projectIds.filter(built).length,
guestsHere=(far=farOn)=>keys(yardGuests).filter(k=>!!yardGuests[k][4]===far),guestsMet=far=>guestsHere(far).filter(k=>state.yard?.seen[k]).length,
stepNow=k=>projects[k].steps[project(k).n],stepCost=k=>{let [,,coins=0,things={}]=stepNow(k)||[];return {coins,things,free:!coins&&!keys(things).length}},
builtToday=(k,n=now())=>project(k).day===jobDay(n),stepPaid=k=>stepCost(k).free||!!project(k).paid,
canPay=k=>{let c=stepCost(k);return state.coins>=c.coins&&keys(c.things).every(t=>yardHas(t)>=c.things[t])},
// Something to do here right now: not already worked on today, with a job to spare.
farShut=k=>!!projects[k].needs&&!built(projects[k].needs),firstLay=k=>projects[k].steps.findIndex(a=>a[1]==='lay'),
canWork=k=>!built(k)&&!farShut(k)&&!builtToday(k)&&yardLeft()>0;
let farOn=false,farImg=null,projectID='path';
function payStep(k){
 if(built(k)||farShut(k)||stepPaid(k)||!canPay(k))return false;
 let c=stepCost(k),q=farBook()[k]??={n:0};state.coins-=c.coins;for(let t in c.things)yard().basket[t]-=c.things[t];q.paid=true;save();return true
}
function buildStep(k,n=now()){
 if(built(k)||farShut(k)||builtToday(k,n)||!stepPaid(k)||!yardLeft())return false;
 let q=farBook()[k]??={n:0},[,act]=stepNow(k),[x,y]=farSpot(k);useJob(n);q.n++;q.day=jobDay(n);delete q.paid;
 if(act==='fill')q.look??=0;yardPop(act,x,y+(k==='path'||k==='lights'?-20:0),q.n*7);
 if(built(k)){gain('build');fanfare('grand');notify(projects[k].done)}else notify('Good work. More here from 5 am');
 save();return true
}
function openFar(){
 if(!farOpen())return notify('Clear '+FARPLOTS+' plots to reach the old gate');
 let first=!state.yard.far;farOn=true;farBook();yardPops=[];workLeft=null;dismiss();if(first){(state.yard.told??={}).far=true;fanfare('fresh');show('newfar')}save()
}
// ---- Where things are. Everything is measured from the middle, so wide screens only show more hedge and lawn.
const farTop=()=>76,farBase=()=>H-67,farY=v=>round(farTop()+(farBase()-farTop())*v),
pathX=v=>round(X+sin(v*5+.4)*17),farSpot=k=>({path:[pathX(.8),farY(.8)],bath:[X-55,farY(.3)],pond:[X+48,farY(.63)],hotel:[X+60,farY(.25)],house:[X-63,farY(.82)],lights:[pathX(.5),farY(.5)]})[k];
const farBox=k=>{let [x,y]=farSpot(k);return k==='path'||k==='lights'?[X-36,farTop()-4,72,farBase()-farTop()+4]:k==='bath'?[x-36,y-44,72,66]:k==='pond'?[x-48,y-34,96,66]:k==='hotel'?[x-29,y-48,58,58]:[x-30,y-32,60,46]};
// ---- Drawing. n is how many steps are done. The same art is used in the garden and on the project's page.
const slabInks=[['C','D','B'],['e','f','d'],['d','p','c']];
function pathArt(n,look,from,to,mid,seed=5){
 let r=rng(seed),len=to-from;
 for(let v=from;v<to;v++){let x=mid(v),w=13+round(sin(v*.7)*1.2);rect(x-w-1,v,2*w+2,1,n>1?'#6b4a2a':'j')}
 for(let v=from;v<to;v++){let x=mid(v),w=12+round(sin(v*.7)*1.2);rect(x-w,v,2*w,1,n>1?'c':'#5a4a34')}
 for(let v=from+2;v<to-1;v+=n>1?4:5){let x=mid(v);if(n>1){for(let u=-10;u<10;u+=5)rect(x+u,v,3,1,'d')}else{oval(x-6+r(13),v,2+r(3),1,r(2)?'b':'c');rect(x-9+r(18),v+1,2,1,'d')}}
 // Before it is mended a few old slabs lie about at odd angles.
 if(n<2)for(let v=from+9;v<to-6;v+=23){let x=mid(v)-5+r(11);oval(x,v+1,7,4,'k');oval(x,v,6,3,'B');rect(x-4,v-2,6,1,'C');line(x-1,v-2,x+2,v+2,'A')}
 if(n>2){let start=n>3?from:from+len*.5,[a,b,c]=slabInks[look],row=0;
 for(let v=start+5;v<to-1;v+=look===1?6:look===2?11:10){row++;let x=mid(v);
 if(look===1){for(let q=-2;q<3;q++){let u=x+q*8-4+(row%2?0:3),w=q===2&&!(row%2)?4:7;if(q===-2&&!(row%2)){rect(x-12,v-2,6,5,'b');rect(x-12,v-2,6,4,a);rect(x-12,v-2,6,1,b)}rect(u,v-2,w,5,'b');rect(u,v-2,w,4,r(4)?a:c);rect(u,v-2,w,1,b)}}
 else if(look===2){for(let q of [-1,1]){let u=x+q*6+r(3)-1,s=q<0===row%2>0?5:4;oval(u,v+1,s+1,s,'b');oval(u,v,s,s-1,'d');oval(u,v,s-1,s-2,'p');oval(u,v,s-3,1,'e');dot(u,v,'c')}}
 else{let s=row%2?7:5;for(let [u,w] of [[x-12,s*2-1],[x-12+s*2,23-s*2]]){rect(u,v-3,w,8,'A');rect(u,v-3,w,7,r(3)?a:c);rect(u,v-3,w,1,b);rect(u,v-3,1,7,b);if(!r(3))line(u+3,v,u+5,v+2,'B')}}}}
 if(n>3)for(let v=from+4;v<to-2;v+=5){let x=mid(v),u=x+(r(2)?-13:12)+r(3)-1;oval(u,v,2,1,'j');rect(u-1,v-1,2,1,'m');if(!r(3)){rect(x-10+r(20),v+2,3,1,'l')}if(!r(6)&&seasonOf()<3)bloom(u,v-3,['w','h','i'][r(3)])}
}
function bathStand(x,y,look,wet){
 // Outline, shade, body and light for each look.
 let [d,b,l]=[['B','C','D'],['c','e','f'],['s','q','x']][look];
 oval(x,y+3,17,5,'#24152f55');oval(x,y+1,10,4,'k');oval(x,y,9,3,b);oval(x,y-1,8,2,l);
 rect(x-5,y-19,10,18,'k');rect(x-4,y-19,8,18,b);rect(x-4,y-19,2,18,l);rect(x+2,y-19,2,18,d);rect(x-6,y-11,12,4,'k');rect(x-5,y-10,10,2,b);rect(x-5,y-10,4,1,l);
 oval(x,y-21,20,8,'k');oval(x,y-22,19,7,d);oval(x,y-23,19,6,b);oval(x-2,y-24,16,5,l);oval(x,y-24,16,4,d);
 if(wet){oval(x,y-23,15,3,'s');oval(x-1,y-24,13,2,'q');rect(x-9,y-25,7,1,'w');rect(x+3,y-23,4,1,'x')}
}
function bathArt(n,look,x,y){
 if(n<2){if(n)for(let q=0,r=rng(8);q<18;q++)rect(x-26+r(50),y-8+r(20),3,1,r(2)?'#5a4a34':'j');
 // Tipped over, and left for years.
 oval(x+3,y+7,24,5,'#24152f55');rect(x+2,y-4,20,10,'k');rect(x+3,y-3,18,8,'B');rect(x+3,y-3,18,2,'C');rect(x+18,y-6,5,14,'k');rect(x+19,y-5,3,12,'B');oval(x-9,y-1,9,13,'k');oval(x-9,y-1,8,12,'B');oval(x-11,y-1,6,10,'A');line(x-13,y-8,x-10,y-2,'k');rect(x-16,y+3,5,3,'j');rect(x+6,y-4,7,2,'l');return}
 oval(x,y+3,28,12,'j');oval(x,y+2,26,11,'k');oval(x,y+2,25,10,'c');oval(x,y+1,23,8,'b');for(let q=0,r=rng(12);q<22;q++)rect(x-17+r(32),y-4+r(11),2,1,r(3)?'c':'d');
 if(n>2)bathStand(x,y+1,look,n>3);
 if(n>3)for(let q=0,r=rng(4);q<9;q++){let a=q*.7+.2,u=x+round(cos(a)*21),v=y+3+round(sin(a)*8);if(v<y+1)continue;oval(u,v,4,2,'j');rect(u-2,v-2,4,1,'l');if(seasonOf()<3)bloom(u,v-3,['w','I','h'][r(3)])}
}
function rushes(x,y,seed,tall=1){let r=rng(seed);for(let q=0;q<7;q++){let u=x-7+q*2+r(2),h=(11+r(10))*tall;line(u,y,u+r(5)-2,y-h,r(2)?'j':'l');if(!r(3)&&seasonOf()>0)rect(u-1,y-h-3,2,5,'c')}}
function pondArt(n,look,x,y){
 let r=rng(23);
 if(!n){oval(x,y+4,34,15,'#3a4a2c');oval(x+2,y+4,25,9,'b');oval(x+2,y+5,21,7,'n');rect(x-8,y+5,12,1,'t');return}
 if(n<2){oval(x,y+3,37,18,'j');oval(x,y+3,34,16,'#6b5a34');oval(x,y+4,30,13,'c');for(let q=0;q<26;q++)rect(x-24+r(46),y-5+r(18),2+r(2),1,r(3)?'b':'d');return}
 // Dug in steps, so that there are shallow shelves at the edge.
 oval(x,y+4,40,21,'j');oval(x,y+3,38,20,'k');oval(x,y+3,37,19,'c');oval(x,y+4,33,16,'b');oval(x,y+5,26,12,'#3a2430');for(let q=0;q<30;q++){let a=r(63)/10,d=.82+r(12)/100;rect(x+cos(a)*36*d,y+3+sin(a)*18*d,2,1,'d')}
 if(n>3){oval(x,y+4,34,17,'z');oval(x,y+5,33,16,'s');oval(x-3,y+3,26,11,'q');oval(x-5,y+2,18,6,'x');oval(x-5,y+3,18,5,'q');for(let q=0;q<7;q++)rect(x-24+r(42),y-5+r(18),4+r(5),1,r(2)?'x':'w')}
 if(n>2){
 for(let q=0;q<26;q++){let a=q/26*Math.PI*2-1.4,u=round(x+cos(a)*37),v=round(y+3+sin(a)*19);if(a>.35&&a<1.05)continue;
 if(look===0){oval(u,v+1,5+q%2,4,'k');oval(u,v,4+q%2,3,q%3?'C':'B');rect(u-2,v-2,4,1,'D')}
 else if(look===1){if(q%2)continue;oval(u,v+1,6,4,'k');oval(u,v,5,3,'d');oval(u,v,4,2,'p');oval(u,v,2,1,'e');dot(u,v,'c')}
 else{oval(u,v+1,5,3,'j');for(let e=-3;e<4;e+=2)line(u+e,v+1,u+e+(e>0?1:-1),v-5-(q+e+9)%3,(q+e+8)%2?'l':'m')}}
 // The ramp: planks from the bank down into the water.
 for(let q=0;q<4;q++){let u=x+20+q*4,v=y+13+q*3;line(u-6,v+1,u+5,v-5,'k',3);line(u-6,v,u+5,v-6,'e',2);line(u-6,v-1,u+5,v-7,'f')}}
 if(n>4){rushes(x-28,y-3,3);rushes(x-19,y-10,9,.8);rushes(x+31,y-4,14,.9);for(let [u,v,s] of [[-12,9,7],[2,12,6],[11,2,5]]){oval(x+u,y+v+1,s,3,'a');oval(x+u,y+v,s,3,'l');rect(x+u-s+2,y+v-2,s,1,'m');line(x+u,y+v,x+u+s,y+v-1,'q')}if(seasonOf()<3){bloom(x-13,y+7,'w',1);bloom(x+3,y+10,'i',1)}}
}
const roofInks=[['r','o','e'],['j','l','m'],['A','B','C']],barePatch=(x,y,w,h,seed)=>{let r=rng(seed);oval(x,y+1,w+2,h+2,'j');oval(x,y+1,w,h,'c');for(let q=0;q<w;q++)rect(x-w*.7+r(floor(w*1.4)),y-h*.6+r(floor(h*1.3)),2,1,r(3)?'b':'d')};
function hotelArt(n,look,x,y){
 if(!n)return barePatch(x,y+1,20,6,31);barePatch(x,y+1,23,7,31);if(n<2)return;
 let [a,b,c]=roofInks[look],r=rng(77);oval(x+2,y+3,21,4,'#24152f55');for(let u of [x-15,x+11]){rect(u,y-9,5,12,'k');rect(u+1,y-9,3,11,'d')}
 rect(x-19,y-38,38,32,'k');rect(x-18,y-37,36,30,'d');rect(x-18,y-37,36,1,'e');rect(x-18,y-37,1,30,'e');
 // Six rooms, each filled with something else.
 for(let j=0;j<2;j++)for(let i=0;i<3;i++){
 let u=x-16+i*11,v=y-35+j*14;rect(u,v,10,12,'#3a2430');rect(u,v,10,1,'k');if(n<3)continue;let kind=(i+j*2)%4;
 for(let p=0;p<4;p++)for(let q=0;q<3;q++){let s=u+q*3+(p%2),t=v+1+p*3;if(kind===0){rect(s,t,2,2,q+p&1?'h':'g');dot(s+1,t+1,'b')}if(kind===1){rect(s,t,3,2,['e','f','d'][r(3)]);dot(s+r(3),t+1,'c')}if(kind===3&&p<3){rect(u+q*3,v+1+p*4,3,3,q%2?'B':'C');dot(u+q*3,v+3+p*4,'A')}}
 if(kind===2){rect(u,v+1,10,11,'p');for(let [p,q] of [[1,2],[5,1],[8,4],[3,5],[6,7],[1,9],[8,9]]){rect(u+p,v+1+q,p%2+1,2,'b')}rect(u,v+1,10,1,'h')}}
 for(let q=0;q<13;q++){let w=23-floor(q*1.7);rect(x-w,y-39-q,2*w,1,'k');if(q&&q<12)rect(x-w+1,y-39-q,2*w-2,1,q%4===3?c:q%4===1?a:b)}rect(x-24,y-40,48,3,'k');rect(x-23,y-40,46,1,b)
}
function houseArt(n,look,x,y){
 if(!n)return barePatch(x,y+1,20,6,41);barePatch(x,y+2,25,8,41);if(n<2)return;
 oval(x+2,y+5,24,5,'#24152f55');rect(x-20,y-17,40,21,'k');rect(x-19,y-16,38,19,'e');for(let q=0;q<4;q++)rect(x-19,y-12+q*5,38,1,'d');rect(x-19,y-16,1,19,'f');rect(x-23,y-21,46,6,'k');rect(x-22,y-20,44,4,'d');rect(x-22,y-20,44,1,'f');
 // The door, just big enough for a hedgehog.
 for(let q=0;q<13;q++){let w=q<3?4+q:7;rect(x-8-w,y+4-13+q,2*w,1,'k')}for(let q=1;q<12;q++){let w=q<3?3+q:6;rect(x-8-w,y+4-13+q,2*w,1,'#24152f')}
 if(n<3)return;let r=rng(19),inks=[['e','f','d','c'],['l','m','j','j'],['I','J','j','G']][look];
 for(let q=0;q<150;q++){let a=r(101)/100*2-1,u=x+a*26,top=y-25-Math.sqrt(1-a*a)*7,v=top+r(abs(a)>.72?31:11);if(v>y+5||u<x+1&&u>x-17&&v>y-13)continue;rect(u-2,v+1,4,2,'c');rect(u-2,v,4,2,inks[r(4)]);dot(u-1,v,inks[1])}
}
const lampSpots=()=>[.14,.4,.68,.93].map((v,i)=>[pathX(v)+(i%2?20:-20),farY(v)]),lightsOn=()=>built('lights')&&!project('lights').off;
function postArt(look,x,y){
 let glass=lightsOn()?'h':'x';oval(x+1,y+1,5,2,'#24152f55');
 if(look===2){rect(x-2,y-8,5,9,'k');rect(x-1,y-8,3,8,'w');rect(x+1,y-8,1,8,'D');oval(x,y-9,8,5,'k');oval(x,y-10,7,4,'r');rect(x-6,y-8,13,1,glass);for(let [u,v] of [[-4,-11],[1,-13],[4,-10]])rect(x+u,y+v,2,2,'w');return}
 rect(x-1,y-10,3,11,'k');rect(x,y-10,1,10,'B');
 if(look===1){oval(x,y-14,6,6,'k');oval(x,y-14,5,5,glass);rect(x-3,y-17,2,2,'w');rect(x-3,y-9,7,2,'k');return}
 rect(x-5,y-20,11,12,'k');rect(x-4,y-18,9,9,glass);rect(x-4,y-19,9,1,'A');rect(x,y-18,1,9,'k');rect(x-3,y-17,2,3,'w');rect(x-3,y-22,7,2,'k');dot(x,y-23,'k')
}
function lightsArt(n,look){lampSpots().forEach(([x,y],i)=>{if(!n)return;if(n===1||n===2&&i%4>1){oval(x,y,5,3,'k');oval(x,y,4,2,'b');oval(x+7,y+1,3,1,'c')}else postArt(look,x,y)})}
// ---- One small thing to tidy each day, once something is built. It costs no job, waits its turn, and is never more than one. Leaving it does no harm.
const tidyKinds={leaves:['path','rake','Rake the leaves off the path','leaves'],water:['bath','fill','Top up the bird bath',''],twigs:['house','rake','Rake up the fallen twigs','twigs'],grass:['pond','weed','Tidy the grass by the pond','grass']};
let tidyHide=false;
function tidyNow(n=now()){
 if(!state.yard?.far||state.yard.tidy===jobDay(n))return '';let list=keys(tidyKinds).filter(k=>built(tidyKinds[k][0]));if(!list.length)return '';
 if(seasonOf(n)===2&&list.includes('leaves'))list.push('leaves','leaves');return list[rng([...jobDay(n)].reduce((a,c)=>a*7+c.charCodeAt()&65535,11))(list.length)]
}
const tidySpot=k=>k==='water'?[farSpot('bath')[0],farSpot('bath')[1]-23]:({leaves:[pathX(.52),farY(.52)],twigs:[X-66,farY(.55)],grass:[X+40,farY(.93)]})[k];
function paintTidy(k){
 let [x,y]=tidySpot(k),r=rng(63);
 if(k==='leaves')for(let q=0;q<34;q++){let a=r(63)/10,d=r(100)/100,u=x+cos(a)*24*d,v=y+sin(a)*13*d;rect(u,v+1,4,2,'b');rect(u,v,4,2,(seasonOf()===2?['r','f','g','e']:['l','m','e','j'])[r(4)])}
 if(k==='twigs')for(let q=0;q<9;q++){let u=x-15+r(28),v=y-7+r(16),a=r(9)-4;line(u-6,v+1,u+6,v+a+1,'k',2);line(u-6,v,u+6,v+a,r(2)?'d':'e')}
 if(k==='grass')yardGrass(x,y,40,24,88,false);
 if(k==='water'){oval(x,y,15,3,'B');oval(x,y+1,9,2,'s');rect(x-5,y+1,6,1,'q');for(let [u,v,c] of [[-9,-1,'e'],[6,0,'l'],[1,2,'f']])rect(x+u,y+v,4,2,c)}
}
function finishTidy(k){
 let [,act,,gives]=tidyKinds[k],g=yard(),[x,y]=tidySpot(k),room=gives&&yardHas(gives)<BASKET;if(tidyNow()!==k)return false;
 g.tidy=jobDay();if(room)g.basket[gives]=yardHas(gives)+1;gain('jobs');yardPop(act,x,y,9);notify(room?'All tidy. '+thingNames[gives]+' +1':'All tidy');save();return true
}
function tidyWork(k){
 let [,act]=tidyKinds[k],[x,y]=tidySpot(k);
 return {key:'tidy '+k,act,box:k==='water'?[x-20,y-9,40,18]:[x-26,y-17,52,34],ready:()=>true,done:()=>finishTidy(k),paint(){tidyHide=true;try{paintFar()}finally{tidyHide=false}}}
}
const farLook=k=>project(k).look||0;
function paintFar(){
 let s=seasonOf(),top=farTop(),r=rng(51),snowy=s===3,lawn=snowy?'#6b8a63':'#4c7a3c';
 for(let x=-6;x<W+16;x+=19)grove(x,top-23,17,x+88,['n','n','a','j','j']);for(let x=4;x<W+16;x+=17)grove(x,top-10,12,x+31);
 rect(0,top-7,W,H-top+7,lawn);
 // The old fence, with a gap where the gate stands at the end of the path.
 let gate=pathX(0);for(let u=(gate-24)%9-9;u<W+9;u+=9){if(abs(u-gate)<19)continue;rect(u,top-20,6,16,'k');rect(u+1,top-19,4,14,'e');rect(u+1,top-19,1,14,'f');rect(u+4,top-19,1,14,'d')}for(let v of [top-16,top-9]){rect(0,v,gate-18,3,'k');rect(0,v,gate-18,2,'d');rect(gate+18,v,W,3,'k');rect(gate+18,v,W,2,'d')}
 for(let u of [gate-18,gate+15]){rect(u,top-27,6,24,'k');rect(u+1,top-26,4,22,'d');rect(u+1,top-26,1,22,'f');rect(u-1,top-28,8,3,'k');rect(u,top-28,6,2,'e')}
 for(let q=0;q<5;q++){let u=gate-11+q*5;rect(u,top-21,4,16,'k');rect(u+1,top-20,2,14,'e');rect(u+1,top-20,1,14,'f')}rect(gate-12,top-17,26,3,'k');rect(gate-12,top-17,26,2,'d');rect(gate-12,top-10,26,3,'k');rect(gate-12,top-10,26,2,'d');
 // Lawn, with longer grass and wild flowers along the sides.
 for(let q=0;q<W*2.4;q++){let u=r(W),v=top-4+r(H-top);rect(u,v,1,2+r(2),r(3)?'j':snowy?'#8aa67e':'l')}
 for(let q=0;q<W/5;q++){let u=r(W),v=top+8+r(farBase()-top-10);rect(u,v,2,1,'m');if(s<3&&!r(3))bloom(u,v-2,['w','g','I','i'][r(4)])}
 if(s===2)for(let q=0;q<W/5;q++)rect(r(W),top+r(farBase()-top),3,2,['r','f','g'][r(3)]);
 let P1=project('path').n,mid=v=>pathX((v-top)/(farBase()-top));pathArt(P1,farLook('path'),top-4,farBase()+3,mid);
 if(!P1)for(let v=.08;v<1;v+=.135)yardGrass(pathX(v),farY(v),40,24,round(v*900),v*100%3>1);
 let [bx,by]=farSpot('bath'),[px,py]=farSpot('pond'),nb=project('bath').n,np=project('pond').n;
 bathArt(nb,farLook('bath'),bx,by);if(!nb)yardGrass(bx,by-1,62,34,301,false);
 pondArt(np,farLook('pond'),px,py);if(!np)yardGrass(px,py+2,78,36,407,true);
 let [tx,ty]=farSpot('hotel'),[ux,uy]=farSpot('house'),nt=project('hotel').n,nu=project('house').n;
 hotelArt(nt,farLook('hotel'),tx,ty);if(!nt)yardGrass(tx,ty+2,52,34,501,false);houseArt(nu,farLook('house'),ux,uy);if(!nu)yardGrass(ux,uy+2,54,30,607,true);lightsArt(project('lights').n,farLook('lights'));
 let tidy=tidyHide?'':tidyNow();if(tidy)paintTidy(tidy);
 for(let [x,v,h] of [[X-90,.56,50],[X+92,.42,40],[X+86,.96,24]])yardGrass(x,farY(v),30,h,round(v*700)+x%7,true);
 if(W>230)for(let x of [X-108,X+108])for(let v=.1;v<1;v+=.16)yardGrass(x+(x<X?-1:1)*(W/2-118)/2,farY(v),W/2-96,36,round(v*500)+x,true)
}
function farWork(k){
 let q=project(k),[,act]=stepNow(k);
 return {key:'far '+k+q.n,act,need:act==='fill'?0:k==='path'||k==='lights'?170:k==='pond'?150:120,box:act==='fill'?(([x,y])=>k==='bath'?[x-20,y-33,40,18]:[x-38,y-17,76,42])(farSpot(k)):farBox(k),
 ready(){
 if(builtToday(k)){notify('More to do here from 5 am');return false}if(!jobsReady())return false;
 if(!stepPaid(k)){projectID=k;show('project');return false}return true
 },done:()=>buildStep(k),
 paint(){let g=farBook(),was=g[k];g[k]={...q,n:q.n+1};try{paintFar()}finally{if(was)g[k]=was;else delete g[k]}}}
}
const stepIcon=k=>({weed:'weed',level:'rakeTool',dig:'trowel',fill:'drop',heap:'leaves',lay:projects[k].icon})[stepNow(k)[1]];
// Ripples, light on the water, and whoever has come.
function farLife(){
 let still=calmOn();
 if(project('pond').n>3){let [x,y]=farSpot('pond');if(!still)for(let q=0;q<3;q++){let f=(T*.35+q/3)%1;alpha((1-f)*.5,()=>{let w=round(3+f*11);rect(x-16+q*14-w,y+2+q*4,2*w,1,'w')})}}
 if(project('bath').n>3&&!still){let [x,y]=farSpot('bath'),f=(T*.4)%1;rect(x-8+round(f*12),y-23,3,1,'w')}
 if(built('house')&&seasonOf()===3&&!still){let [x,y]=farSpot('house');for(let q=0;q<2;q++){let f=(T*.25+q/2)%1;alpha(sin(f*Math.PI),()=>txt('z',x-6+round(f*7)+q*3,y-14-round(f*13),'w'))}}
 let k=yardGuest(true);if(!k)return;let t=still?0:T,x,y,flip=false,z=1;
 if(k==='Pied wagtail'){let f=(t*.09)%2,a=f<1?f:2-f,run=sin(t*1.7)>-.3;x=pathX(.52+a*.36)+2;y=farY(.52+a*.36)-3-(run?floor(t*9)%2:0);flip=sin(t*.6)>0;if(!run&&floor(t*7)%2)y--}
 if(k==='Blackbird'){[x,y]=farSpot('bath');y-=29;let wash=!still&&sin(t*1.1)>.1;if(wash){x+=round(sin(t*25));for(let q=0;q<7;q++){let f=(t*1.8+q/7)%1;rect(x+round((q-3)*5*f),y+4-round(sin(f*Math.PI)*11),1,2,q%2?'x':'w')}}flip=sin(t*.35)>0}
 if(k==='Common frog'){[x,y]=farSpot('pond');x-=12;y+=3;if(!still&&sin(t*2)>.96)y--}
 if(k==='Southern hawker'){[x,y]=farSpot('pond');let dart=floor(t/1.6)+min(1,(t/1.6%1)*3),p=i=>[sin(i*2.4)*31,cos(i*3.7)*13-17],a=p(floor(dart)),b=p(floor(dart)+1),f=dart%1;x+=round(a[0]+(b[0]-a[0])*f);y+=round(a[1]+(b[1]-a[1])*f)}
 if(k==='Grey heron'){[x,y]=farSpot('pond');x-=31;y-=5;z=2;flip=true}
 if(k==='Red mason bee'){let f=t*.35%1,[u,v]=farSpot('hotel'),busy=f>.62;x=busy?u-11:u-11-round(sin(f/.62*Math.PI)*26);y=busy?v-29:v-29-round(sin(f/.62*Math.PI*2)*11);flip=!busy&&f>.31;if(busy&&floor(t*8)%2)x++}
 if(k==='Seven-spot ladybird'){let [u,v]=farSpot('hotel'),f=(t*.05)%2,a=f<1?f:2-f;x=u-15+round(a*30);y=v-14-(floor(t*5)%2?0:0);flip=f>1}
 if(k==='Hedgehog'){let [u,v]=farSpot('house'),f=(t*.06)%2,a=f<1?f:2-f;x=u+2+round(a*24);y=v+12-(floor(t*7)%2);flip=f>1}
 if(k==='Elephant hawk-moth'){let [u,v]=lampSpots()[1];x=u+12+round(sin(t*.8)*9);y=v-12+round(sin(t*1.9)*6)}
 let g=state.yard,[icon]=yardGuests[k];if(z>1){oval(x,y+16,10,3,'#24152f55')}else if(!['Southern hawker','Blackbird','Red mason bee','Seven-spot ladybird','Elephant hawk-moth'].includes(k))oval(x,y+6,6,2,'#24152f55');
 spr(icon,x,y-(z>1?3:0),z,flip);if(k==='Southern hawker'&&!still&&floor(T*20)%2)alpha(.5,()=>{rect(x-8,y-3,5,1,'w');rect(x+4,y-3,5,1,'w')});
 if(!g.seen[k]){let q=1+round(abs(sin(T*4))),v=y-(z>1?25:14);rect(x-q,v,2*q+1,1,'g');rect(x,v-q,1,2*q+1,'g');dot(x,v,'w')}
 hit('Look at the '+k.toLowerCase(),x-13*z,y-13*z,26*z,26*z,()=>meetGuest(k))
}
function yardSky(from){
 weatherOver(0,from,W,H-43-from,weatherAt(),H-60);let phase=clockPhase();
 if(phase!=='Day')alpha(phase==='Night'?.42:.16,()=>rect(0,from,W,H-43-from,phase==='Night'?'#101336':phase==='Dawn'?'#f3a095':'#f3773b'))
}
// The lamps come on by themselves after sunset, unless they have been turned off.
function lampGlows(){
 if(!lightsOn()||clockPhase()==='Day')return;let dark=clockPhase()==='Night'?1:.5,look=farLook('lights');
 for(let [x,y] of lampSpots()){let v=y-(look===2?9:14);alpha(.13*dark,()=>oval(x,y,26,11,'g'));alpha(.2*dark,()=>{oval(x,y+1,15,6,'h');oval(x,v,10,9,'g')});alpha(.85,()=>rect(x-2,v-1,5,look===2?2:4,'h'))}
}
function flipLights(){let q=project('lights');if(!built('lights'))return;if(q.off)delete q.off;else q.off=true;chime(q.off?330:620);save();notify(q.off?'Lights off':clockPhase()==='Day'?'Lights on after sunset':'Lights on')}
// The sign between the two ends of the garden. It says what is missing while the gate is shut.
function yardSign(){
 let x=W-138,open=farOpen();frame(x,8,56,22,open?'e':'c','c',open?'f':'d',3);
 if(farOn){spr('goto',x+8,19,1,true);txt('Garden',x+14,15,'w','left')}else if(open){txt('Far end',x+5,15,'w','left');spr('goto',x+49,19)}else{txt('Far end',x+5,15,'D','left');spr('lock',x+49,18)}
 hit(farOn?'Back to the garden':open?'The far end':'The far end is shut',x,8,56,22,()=>{if(farOn){farOn=false;yardPops=[];workLeft=null;dismiss()}else openFar()});
 if(open&&!state.yard.far&&!panel)callMark(x+53,9)
}
function farEnd(){
 yard();growYard();let key=[W,H,seasonOf(),JSON.stringify(projectIds.map(k=>[project(k).n,farLook(k),project(k).off]).concat(tidyNow()))].join();
 if(farImg?.key!==key){let image=farImg?.image||document.createElement('canvas'),main=ctx;image.width=W;image.height=H;try{ctx=image.getContext('2d');paintFar()}finally{ctx=main}farImg={image,key}}
 ctx.drawImage(farImg.image,0,0);let tidy=tidyNow(),works=projectIds.filter(k=>!built(k)&&!farShut(k)).map(farWork);if(tidy)works.push(tidyWork(tidy));showWork(works);
 if(built('path')||project('path').n>2)hit('Garden path',X-24,farTop(),48,farBase()-farTop(),()=>openProject('path'));
 for(let k of projectIds){if(farShut(k)||k==='lights'&&built(k))continue;let [l,v,w,h]=farBox(k);if(built(k)){if(k!=='path')hit(projects[k].name,l,v,w,h,()=>openProject(k))}else workHit(projects[k].name+': '+stepNow(k)[0],l,v,w,h,works.find(a=>a.key==='far '+k+project(k).n))}
 if(built('lights'))for(let [x,y] of lampSpots())hit('Garden lights',x-11,y-24,22,28,flipLights);
 // A guest nobody has met yet is touched first. After that the tidying is, or a bird in the bath would be in the way.
 let who=yardGuest(true),shy=who&&!state.yard.seen[who],tidyHit=()=>{if(tidy){let w=works.at(-1);workHit(tidyKinds[tidy][2],...w.box,w)}};
 if(shy)tidyHit();farLife();if(!shy)tidyHit();yardSky(36);lampGlows();
 if(tidy&&!panel&&workNow()?.work.key!=='tidy '+tidy){let [x,y]=tidySpot(tidy),v=y+(tidy==='water'?-19:-20)+round(sin(T*3+x));box(x-7,v-7,14,14,'k');box(x-6,v-6,12,12,'m');spr(tidy==='water'?'drop':'rakeTool',x,v)}
 for(let k of projectIds){
 if(built(k)||farShut(k)||panel||workNow()?.work.key==='far '+k+project(k).n)continue;
 let [x,y]=farSpot(k),ready=canWork(k),u=k==='path'?pathX(.9):k==='lights'?pathX(.28):x,v=k==='path'?farY(.9):k==='lights'?farY(.28):y+(k==='pond'?26:k==='bath'?20:14);
 if(!ready){if(builtToday(k)){box(u-8,v-8,16,16,'k');box(u-7,v-7,14,14,'p');spr('clockIcon',u,v)}continue}
 v+=round(sin(T*3+x));box(u-9,v-9,18,18,'k');box(u-8,v-8,16,16,stepPaid(k)?'h':'g');spr(stepPaid(k)?stepIcon(k):'basketTrap',u,v)
 }
 let left=yardLeft(),v=H-65;frame(X-93,v,186,21,'c','b','e');btn('Basket',X-91,v+1,42,18,()=>show('gathered'),'gold');btn('Projects',X-48,v+1,48,18,()=>show('projects'),'gold');txt(left?left+(left===1?' job':' jobs'):'Rest',X+15,v+7,'w');
 btn('Guests '+guestsMet(true)+'/'+guestsHere(true).length,X+31,v+1,60,18,()=>{guestSide=null;show('guests')},'gold');
 gardenHelp('farhelp');yardSign();showPops();showTool();nav()
}
// ---- Pages.
function openProject(k){projectID=k;show('project')}
function projectPic(k,x,y,w,h){
 let q=project(k),n=q.n,look=farLook(k);frame(x,y,w,h,'#4c7a3c','j','l');ctx.save();ctx.beginPath();ctx.rect(x+2,y+2,w-4,h-4);ctx.clip();
 for(let i=0,r=rng(9);i<w;i++)rect(x+r(w),y+r(h),1,3,r(3)?'j':'l');let u=x+w/2,v=y+h/2;
 if(k==='path'){pathArt(n,look,y-4,y+h+4,a=>round(u+sin((a-y)/h*3)*9),11);if(!n)yardGrass(u,v,70,h,66,true)}
 if(k==='bath'){bathArt(n,look,u,v+16);if(!n)yardGrass(u,v+12,70,34,301,false)}if(k==='pond'){pondArt(n,look,u,v-1);if(!n)yardGrass(u,v+3,84,40,407,true)}
 if(k==='hotel'){hotelArt(n,look,u,v+22);if(!n)yardGrass(u,v+24,58,40,501,false)}if(k==='house'){houseArt(n,look,u,v+14);if(!n)yardGrass(u,v+16,60,34,607,true)}
 if(k==='lights'){pathArt(4,farLook('path'),y-4,y+h+4,a=>round(u+sin((a-y)/h*3)*9),11);for(let [a,b] of [[-32,-6],[32,4],[-28,27],[30,30]])if(n===1||n===2&&b>20){oval(u+a,v+b,5,3,'k');oval(u+a,v+b,4,2,'b')}else if(n)postArt(look,u+a,v+b)}
 ctx.restore()
}
function projectView(){
 if(!farOpen())return dismiss();
 let k=projectID,p=projects[k],q=project(k),x=X-85,over=built(k),c=stepCost(k),step=stepNow(k),shut=farShut(k),lamps=over&&k==='lights',picks=over||!shut&&q.n===firstLay(k),need=keys(c.things).length+(c.coins?1:0),
 h=over?lamps?277:243:shut?208:148+(picks?40:0)+(c.free?20:38)+55,y=modalBox(h,p.name);
 projectPic(k,x,y,170,70);
 if(over){textBlock(p.tip,X,y+78,164,'b');txt(k==='pond'?'It brings: three guests':k==='hotel'?'It brings: two guests':p.brings,X,y+(lamps?112:109),'j')}
 else{txt('Step '+(q.n+1)+' of '+p.steps.length,X,y+77,'c');txt(step[0],X,y+90,'j')}
 let v=y+(over?125:104);
 if(shut){textBlock('Finish the '+projects[p.needs].name.toLowerCase()+' first. These go along both sides of it.',X,v+4,160,'c');return btn('Done',x,y+137,170,27,dismiss)}
 if(picks){txt(over?'Change how it looks':'Choose a look',X,v,'c');p.looks.forEach((s,i)=>btn(s,x+i*57,v+11,56,22,()=>{(farBook()[k]??={n:0}).look=i;save()},farLook(k)===i?'green':'gold'));v+=40}
 if(lamps){btn(lightsOn()?'Lights are on':'Lights are off',x,v+4,170,25,flipLights,lightsOn()?'gold':'dark','lantern');hits.at(-1).label='Garden lights switch';v+=31}
 if(over)return btn('Done',x,v+7,170,27,dismiss);
 if(c.free)txt('This step is free. Do it by hand.',X,v+3,'b'),v+=20;
 else{let a=c.coins?[['coin',state.coins,c.coins]]:[];for(let t in c.things)a.push([t,yardHas(t),c.things[t]]);let w=floor((170-(need-1)*2)/need);
 a.forEach(([icon,have,want],i)=>{let u=x+i*(w+2),ok=have>=want||q.paid;frame(u,v,w,30,ok?'w':'p','d','h');spr(icon,u+15,v+15);txt(icon==='coin'?want+' coins':thingNames[icon]+' x'+want,u+29,v+5,'b','left');txt(q.paid?'Ready':'Have '+have,u+29,v+17,ok?'j':'r','left')});v+=38}
 let today=builtToday(k),jobs=yardLeft(),pay=!stepPaid(k);
 if(pay&&!today&&jobs&&canPay(k))btn('Get it ready',x,v,170,27,()=>{if(payStep(k)){farOn=true;dismiss();notify(workActs[step[1]][1])}},'green',p.icon);
 else if(!pay&&!today&&jobs)btn('Do it by hand',x,v,170,27,()=>{farOn=true;scene='yard';dismiss();notify(workActs[step[1]][1])},'green',stepIcon(k));
 else textBlock(today?'That was enough here for one day. Come back from 5 am.':!jobs?'All of today\'s garden jobs are done. Come back from 5 am.':c.coins>state.coins?'You need a few more coins for this.':'Clear plots in the garden to fill your basket.',X,v+4,160,'c');
 btn('Done',x,v+31,170,24,dismiss,'gold')
}
function projectsView(){
 let y=modalBox(327,'Garden projects'),x=X-85;textBlock('Build them in any order. Each takes one garden job a day.',X,y,166,'c');
 projectIds.forEach((k,i)=>{
 let p=projects[k],n=project(k).n,all=p.steps.length,v=y+25+i*38,over=built(k),shut=farShut(k);frame(x,v,170,36,over?'#e4efbf':shut?'p':'w','d','h');spr(shut?'lock':p.icon,x+15,v+18);txt(p.name,x+30,v+6,shut?'c':'j','left');
 if(!shut)for(let q=0;q<all;q++){let u=x+164-(all-q)*9;rect(u,v+7,8,6,'k');rect(u+1,v+8,6,4,q<n?'m':'p')}
 txt(shut?'Finish the '+projects[p.needs].name.toLowerCase()+' first':over?'Finished. Tap to change its look':(builtToday(k)?'From 5 am: ':'Next: ')+stepNow(k)[0].toLowerCase(),x+30,v+21,'b','left');
 hit(p.name,x,v,170,36,()=>openProject(k))});
 btn('Done',x,y+257,170,27,dismiss)
}
function newFarView(){
 let y=modalBox(312,'The far end'),x=X-85;frame(x,y,170,60,'#4c7a3c','j','l');yardGrass(X-56,y+36,54,36,44,true);yardGrass(X+58,y+36,50,36,45,true);spr('blackBird',X-12,y+26,2);spr('hawkerFly',X+24,y+30,1);
 [['rakeTool','Beyond the plots is a corner that nobody has looked after. There is room here to build.'],['rock','Pick a project, such as a path, a pond or a bug hotel. Do a step a day on each, by hand.'],['basketTrap','Some steps use coins and things from your garden basket.'],['blackBird','Each one you finish brings new wild guests.']].forEach(([k,s],i)=>{let v=y+66+i*42;frame(x,v,170,39,'w','d','h');spr(k,x+16,v+19);textBlock(s,x+32,v+4,134,'b','left',10)});
 btn('Take a look',x,y+239,170,29,dismiss,'green','leaf')
}
function farHelpView(){
 let y=modalBox(292,'Far end help');
 helpRows(y,[['rakeTool','Working','Rub, swipe or hold on a marked place to do its step.'],['clockIcon','One step a day','Each project can be worked on again from 5 am.'],['basketTrap','What you need','A basket marker means that a step needs coins or things.'],['robinBird','Guests','Finish a project and look out for who comes.'],['heart','No hurry','There may be one small thing to tidy. It can always wait.']]);
 btn('Done',X-85,y+220,170,27,dismiss)
}
// Once each day a project can go on, while there is something ready to do it with.
const farCalls=()=>farOpen()&&state.yard.far?projectIds.filter(k=>canWork(k)&&project(k).n&&(stepPaid(k)||canPay(k))).length:0;
function validFar(g,nat){
 return (g.tidy==null||typeof g.tidy==='string')&&(g.far==null||typeof g.far==='object'&&Object.entries(g.far).every(([k,q])=>Object.hasOwn(projects,k)&&q&&nat(q.n,projects[k].steps.length)&&(q.day==null||typeof q.day==='string')&&(q.paid==null||q.paid===true)&&(q.off==null||q.off===true&&k==='lights')&&(q.look==null||nat(q.look,projects[k].looks.length-1))))
}
