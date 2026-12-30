// What grows and what turns up under the ground: burrows get longer with use, and old things come to light.
// Saved as t.den, the burrow of one tank, and state.under, the finds that are kept. Both are optional.
// A find waits for good, is never found twice and pays no coins. (state.dug belongs to the coins in home-rewards.js.)
const denSteps=[2,5,9,14,21],MOREFINDS=7,denNames=['A fresh burrow','A little longer','Well used','Long and deep','A grand burrow','A home for years'],
// Icon, name, the ground it lies in (none: either), a line about it. Sources are in docs/HISTORY.md, Phase 87.
digFinds=[
 ['dgChina','Blue china','soil','A bit of somebody\'s best plate.'],['dgSoldier','Toy soldier','','Lost at play, a very long time ago.'],
 ['dgGlass','Sea glass','sand','Broken glass, worn smooth by waves and sand.'],['dgShoe','Horseshoe','soil','From the days when horses pulled the plough.'],
 ['dgTooth','Shark tooth','sand','Sharks lose teeth and grow new ones all their lives.'],['dgRoman','Roman coin','soil','Roman rule in Britain ended about 1,600 years ago.'],
 ['dgFlint','Flint arrowhead','','Chipped into shape by somebody in the Stone Age.'],['dgBelem','Belemnite','sand','Part of a sea animal like a squid, from the time of the dinosaurs.']
];
art('dgChina','..kkkkkk.. .kwwwswwk. kwswwswswk kwwsssswwk .kwwswwwk. ..kwssswk. ...kwwwk.. ....kkk...');
art('dgSoldier','..kkkk.. ..kAAk.. ..kppk.. .kkrrkk. krrwwrrk kprrrrpk .krrrrk. .kzzzzk. .kzkkzk. .kzkkzk. kkkkkkkk kmllllak kkkkkkkk');
art('dgGlass','..kkkkk.. .kxvvvtk. kxvvvtttk kxvvvttak kvvvtttak .kvvtttak ..kkttak. ....kkk..');
art('dgShoe','..kkkkkk.. .kDCCCCBk. kDCkkkkCBk kCk....kBk kCk....kBk kCk....kAk kDBk..kBAk .kCk..kBk. .kkk..kkk.');
art('dgTooth','.kkkkkkk. kDDwDDDBk kCDDDDCBk .kwwwCCk. .kwwwCCk. ..kwwCk.. ..kwCk... ...kCk... ....k....');
art('dgRoman','..kkkkk.. .khggfek. khgkkgfek kggkwkfek kggkkkfek kgfgkffek .kffffek. ..kkkkk..');
art('dgFlint','....kk.... ...kCCk... ...kCBk... ..kDCBAk.. ..kCCBAk.. .kDCCBBAk. .kCCBBAAk. kCCBkkBAAk kkkk..kkkk');
art('dgBelem','........kk ......kkdk ....kkedck ..kkfeedck .kffeedck. kggfedck.. kkkkkkk...');
const dugCount=(s=state)=>digFinds.filter(([id])=>s.under?.got[id]).length;
// The number of the last sleep that has ended: it moves on at waking time.
function lastSleep(p,n){let d=new Date(n-(profileOf(p.kind).nocturnal?21:33)*HR);return round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DAY)}
const denStage=t=>t.den&&t.pet&&t.den.k===idOf(t.pet)?denSteps.filter(q=>t.den.n>=q).length:0;
const findsDue=n=>denSteps.filter(q=>n>=q).length+max(0,floor((n-denSteps.at(-1))/MOREFINDS));
// The next thing in this ground: near the top of the list first, though not always the very first.
function nextFind(t){
 let sandy=sandyAt(t,moundTile(t))?'sand':'soil',out=new Set(state.tanks.map(q=>q.den?.find)),list=digFinds.filter(([id,,g])=>!state.under?.got[id]&&!out.has(id)&&(!g||g===sandy));
 return list[(t.pet.seed+t.den.given)%min(2,list.length)]?.[0]
}
// Called as time passes, home or away. Each sleep below makes the burrow a little longer.
function digOn(t,n){
 let p=t.pet;if(!p?.name||t.water||practice||!burrowOf(t)||!introOpen('below'))return;
 let k=idOf(p),no=lastSleep(p,n),d=t.den;
 // Another kind digs its own. The same kind moves into what is there, and anything found still waits.
 if(!d||d.k!==k){t.den={k,n:0,at:no,given:0,...d?.find?{find:d.find}:{}};return}
 if(no<=d.at)return;
 d.at=no;if(!canDig(t)||!picksOn(t,no))return;
 d.n=min(d.n+1,99999);turnUp(t)
}
function turnUp(t){
 let d=t.den;if(d.find||d.given>=findsDue(d.n)||!canDig(t))return;
 let id=nextFind(t);d.given++;if(id)d.find=id;else d.given=findsDue(d.n)
}
const digWaits=t=>!!t&&!!t.den?.find&&introOpen('below')&&canDig(t);
let dugNow=null,dugPick=0;
function takeDig(t=tank()){
 let id=t?.den?.find;if(!id)return;delete t.den.find;(state.under??={got:{}}).got[id]=floor(now());gain('buried');
 let all=dugCount()===digFinds.length;fanfare(all?'grand':'treasure');turnUp(t);dugNow={id,all,n:dugCount()};show('digfind');save()
}
function validDug(s){
 let time=x=>Number.isSafeInteger(x)&&x>=0&&x<=1e14,has=id=>digFinds.some(a=>a[0]===id),obj=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
 return (s.under==null||obj(s.under)&&obj(s.under.got)&&Object.entries(s.under.got).every(([k,n])=>has(k)&&time(n)))&&
 s.tanks.every(t=>{let d=t.den;return d==null||obj(d)&&Object.hasOwn(burrowers,d.k)&&[d.n,d.at,d.given].every(time)&&(d.find==null||has(d.find))})
}
// ---- The display case for all eight, for a wall of the shop.
const digPieces={digcase:['Finds case',0,1,2,0,5,'All eight, from under the ground.']};
function caseArt(x,y){
 frame(x-19,y-16,38,32,'d','c','f');rect(x-15,y-12,30,24,'z');rect(x-15,y-12,30,2,'n');rect(x-15,y-1,30,2,'c');rect(x-15,y+10,30,2,'c');
 [['w','s'],['r','z'],['v','t'],['C','B'],['w','C'],['g','f'],['C','A'],['f','e']].forEach(([a,b],i)=>{let u=x-12+i%4*7,v=y-6+floor(i/4)*11;rect(u-1,v+3,5,1,'n');rect(u,v,3,3,a);dot(u+2,v+2,b);dot(u+1,v-1,i%2?a:b);dot(u+1,v+1,b)});
 alpha(.3,()=>{line(x-13,y+8,x-4,y-11,'w');line(x+3,y+8,x+12,y-11,'w')})
}
// ---- Pages.
function digFindView(){
 let g=dugNow;if(!g)return dismiss();let [icon,name,,about]=digFinds.find(a=>a[0]===g.id),first=g.n<2,y=modalBox(first?240:216,'Found in the ground!'),x=X-85;
 frame(x,y,170,60,'c','k','d');let R=rng(31);for(let i=0;i<50;i++)rect(x+3+R(160),y+3+R(53),2,1,i%2?'b':'d');oval(X,y+31,31,24,'k');oval(X,y+31,29,22,'#40293a');
 for(let i=0;i<8;i++){let a=(calmOn()?0:T*.6)+i*.785;rect(X+round(cos(a)*24),y+30+round(sin(a)*17),2,2,'h')}spr(icon,X,y+31,3);
 txt(name,X,y+68,'j');let v0=y+90+textBlock(about,X,y+83,164,'b')*11;
 textBlock(g.all?'That is all eight! A display case is ready for your shop wall.':first?'Burrows grow longer as your critters sleep in them. Now and then something old turns up. It is yours to keep.':g.n+' of '+digFinds.length+' found.',X,v0,164,'c');
 let v=y+(first?170:146);btn(g.all?'Hang the case':'All finds',x,v,84,27,()=>g.all?placeMoon('digcase'):show('dugfinds'),'gold');btn('Lovely!',X+1,v,84,27,dismiss)
}
function dugView(){
 let n=dugCount(),all=n===digFinds.length,y=modalBox(263,'Found in the ground'),x=X-85;
 digFinds.forEach(([id,name],i)=>{let u=x+i%4*43,v=y+floor(i/4)*43,got=state.under?.got[id];frame(u,v,41,40,got?dugPick===i?'m':'w':'p','d','h');if(got)spr(id,u+20,v+20,2);else txt('?',u+20,v+16,'c');hit(got?name:'Not found yet '+(i+1),u,v,41,40,()=>{dugPick=i})});
 let [id,name,g,about]=digFinds[dugPick],got=state.under?.got[id];frame(x,y+88,170,51,'w','d','h');txt(got?name:'Not found yet',X,y+94,got?'j':'c');
 textBlock(got?about:g?'It lies in '+g+'. '+(g==='sand'?'A spider or a sand lizard might reach it.':'A worm, cricket, mouse or toad might reach it.'):'It could be in soil or in sand.',X,y+108,160,'b');
 txt(all?'All eight found!':n+' of 8 found',X,y+145,'c');
 textBlock('Found something very old in real life? A local museum can tell you more.',X,y+160,166,'j');
 btn(all?onShow('digcase')?'Finds case':'Hang the case':'Rare finds',x,y+190,84,28,()=>all?placeMoon('digcase'):show('finds'),'gold');btn('Done',X+1,y+190,84,28,()=>hasBack()?goBack():dismiss(),'green')
}
const buriedTip=t=>digWaits(t)?[[petName(t.pet)+' has dug up something old. Tap here to see.',()=>goBelow(t)]]:[];
