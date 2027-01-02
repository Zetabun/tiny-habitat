// XP and shop ranks: what earns it, the bar under the tank, and the pages that explain it.
// state.xp is all the XP ever earned, and never falls. The ranks and what each needs are in visitors.js.
// Each row is [XP, what the bar says, small]. Small ones share SMALLCAP a day, so caring is always worth something and never a chore.
// Nothing else is limited, because everything else can only happen once or takes days of play.
const xpFor={
 species:[60,'New species'],kind:[30,'New kind'],moon:[80,'First Moonlit'],baby:[25,'A baby hatched'],
 release:[60,'Back to the wild'],notice:[120,'Reserve notice'],work:[60,'Habitat work'],thrive:[40,'Doing better'],
 home:[60,'Perfect home'],likes:[30,'Favourite things'],set:[50,'Tank set'],wish:[15,'A wish came true'],news:[20,'A family in the wild'],card:[40,'Achievement'],bay:[40,'New bay'],
 ribbon:[15,'Ribbon'],step:[25,'Nature Week'],stamp:[50,'Nature Week stamp'],trip:[40,'Trip home'],visitor:[30,'Visitor helped'],goal:[15,'Goal'],
 survey:[15,'Survey'],snap:[20,'Photo challenge'],wild:[15,'Wild photo'],fair:[25,'Open day'],season:[25,'Season find'],treasure:[25,'Crow treasure'],buried:[25,'Buried find'],
 flower:[40,'Rare flower'],pond:[20,'Pond plant'],line:[50,'Family line'],habit:[15,'New habit'],guest:[15,'Garden guest'],track:[15,'Tracks solved'],sleeper:[15,'Winter sleeper'],under:[15,'Garden find'],bloom:[30,'Garden in bloom'],build:[40,'Garden project'],brood:[25,'Chicks flown'],month:[40,'A month in the wild'],
 party:[150,'The valley party'],neighbour:[25,'Good neighbours'],
 grown:[15,'First harvest'],picks:[3,'Fresh from the garden',1],finds:[8,'New find',1],'catch':[6,'Good catch',1],care:[2,'Good care',1],jobs:[3,'All tidy',1],games:[4,'Good game',1],photos:[3,'Nice photo',1]
};
const SMALLCAP=40;
art('xpStar','.....k..... ....kgk.... ....kgk.... kkkkghgkkkk kfgghwhggfk .kfghhhgfk. ..kfgggfk.. ..kfgfgfk.. .kffkkkffk. .kfk...kfk. ..k.....k..');
// Ranks used to be counted in stars, from visitors and goals alone. Stars turn into XP at the same place between the same two ranks,
// so nobody loses a rank. state.rep still holds them in older saves.
const STARS_AT=[0,3,6,9,12,18,30,50,80,120,170,230];
function starXP(n){
 let i=STARS_AT.findLastIndex(q=>n>=q),a=STARS_AT[i],b=STARS_AT[i+1],x=ranks[i][1];
 return b==null?x+(n-a)*10:x+floor((n-a)/(b-a)*(ranks[i+1][1]-x))
}
const xpNow=()=>state.xp??starXP(state.rep||0);
// What an older save has already done, at today's amounts. Whichever is more, this or its stars, is where it starts.
function xpDone(s=state){
 let n=(k,c)=>xpFor[k][0]*(c||0),size=o=>keys(o||{}).length,log=Object.values(s.log||{});
 return n('species',s.known.length)+n('kind',size(s.sorts))+n('moon',s.moon?.got.length)+n('baby',s.cards?.hatched)+n('release',Object.values(s.reserve?.homes||{}).reduce((a,b)=>a+b,0))+
 n('notice',notices.filter(noticeDone).length+(s.reserve?.rescued?.length||0))+n('home',s.tanks.filter(t=>t.won?.home).length)+n('likes',s.tanks.filter(t=>t.won?.likes).length)+n('set',size(s.sets?.done))+
 n('card',keys(s.cards?.got||{}).filter(k=>k.startsWith('star:')).length)+n('bay',s.slots-1)+n('ribbon',log.reduce((a,q)=>a+q.awards.length,0))+n('stamp',Object.values(s.weeks?.stamps||{}).reduce((a,q)=>a+q.n,0)*2.5)+
 n('visitor',helped())+n('survey',s.surveys?.n)+n('snap',size(s.snaps))+n('season',[0,1,2,3].reduce((a,i)=>a+seasonGot(i,s),0))+n('treasure',size(s.crows?.got))+n('pond',size(s.pond?.got))+n('habit',log.filter(q=>q.sign).length)+n('guest',size(s.yard?.seen))
}
// An older save changes over once, with the clock and never while drawing. xpFrom keeps its stars until the page has told the player.
function settleXP(){if(state.xp!=null||practice||storageBad)return;let n=max(starXP(state.rep||0),floor(xpDone()));if(state.rep)state.xpFrom=state.rep;state.xp=n}
let xpWhy='';
// The only way to earn XP. Returns how much it came to. Several of one thing at once go in n. p is the critter it is about, for the album.
function gain(id,n=1,p=null){
 if(practice||storageBad||n<1)return 0;
 let [v,why,small]=xpFor[id];v*=n;settleXP();yearGain(id,p);
 if(small){let d=ledger();v=min(v,SMALLCAP-(d.xp||0));if(v<1)return 0;d.xp=(d.xp||0)+v}
 let was=reputation();state.xp+=v;xpWhy=why;
 if(reputation()>was){yearMark(state,now(),'rank',null,{n:reputation()});if(introOpen('xp'))state.rankUp=reputation()}
 return v
}
const validXP=(s,num)=>['xp','xpFrom'].every(k=>s[k]==null||Number.isSafeInteger(s[k])&&s[k]>=0&&s[k]<1e9)&&(s.dayBook?.xp==null||num(s.dayBook.xp));
// ---- The bar. Between ranks: how far, and out of how much.
function xpPart(v=xpNow()){let r=ranks.filter(q=>v>=q[1]).length,a=ranks[r-1][1],b=ranks[r]?.[1];return b==null?{r,n:1,of:1,top:true}:{r,n:v-a,of:b-a}}
const xpLeft=(r,v=xpNow())=>ranks[r-1][1]-v;
// What the bar shows runs a little behind what is saved, so that XP earned on another page is seen to arrive. It is never saved.
let xpSeen={s:null,from:0,to:0,add:0,at:-9,why:''};
const POP=2.6;
function xpShown(){
 let q=xpSeen,v=xpNow();if(q.s!==state||v<q.to)q=xpSeen={s:state,from:v,to:v,add:0,at:-9,why:''};
 let on=min(1,(T-q.at)/.8),shown=calmOn()?q.to:floor(q.from+(q.to-q.from)*on);
 if(v>q.to&&!panel&&!absence&&!zoom){let more=T-q.at<POP?q.add:0;Object.assign(q,{from:shown,add:more+v-q.to,to:v,at:T,why:more&&q.why!==xpWhy?'':xpWhy})}
 return shown
}
function xpStrip(x,y,w,v,label=true,part=xpPart(v)){
 let {r,n,of,top}=part,name='Rank '+r,right=top?'Top rank':n+'/'+of+' XP',a=x+9+tw(name)+(label?5:0),b=x+w-9-tw(right)-5;
 frame(x,y,w,13,'n','a','t',1);txt(name,x+7,y+3,'g','left');txt(right,x+w-7,y+3,'w','right');
 rect(a,y+3,b-a,7,'k');rect(a+1,y+4,b-a-2,5,'z');let f=round((b-a-2)*n/of);if(f>0){rect(a+1,y+4,f,5,'l');rect(a+1,y+4,f,2,'y')}
}
const xpOn=()=>introOpen('xp')&&!practice;
function xpBar(y){
 let v=xpShown(),q=xpSeen,on=T-q.at<POP;xpStrip(X-91,y,182,v);hit('Shop rank and XP',X-91,y-2,182,15,()=>show('ranks'));
 if(!on)return;
 let s='+'+q.add+' XP'+(q.why?'  '+q.why:''),w=tw(s)+29,up=calmOn()?0:round(max(0,1-(T-q.at)*5)*6);frame(X-w/2,y-18+up,w,17,'y','j','w',2);spr('xpStar',X-w/2+11,y-10+up);txt(s,X+8,y-13+up,'a')
}
// ---- Pages.
function rankMet(){delete state.xpFrom}
// Shown once: to a new player a minute after the live bait page that follows their first visitor, and to an older save as soon as it is opened.
const xpDue=()=>!introOpen('xp')&&!practice&&!storageBad&&(scene==='home'||scene==='bays')&&state.tanks.some(t=>t.ever)&&(!!state.xpFrom||helped()>0&&calm()&&!menuShut('Bait')&&!state.menus?.news.includes('Bait'));
function xpNewsView(){
 let old=state.xpFrom,v=xpNow(),q=xpPart(v),y=modalBox(old?333:321,old?'Shop ranks have changed':'You are earning XP!'),x=X-85,k=calmOn()?1:min(1,max(0,(T-xpAt-.3)/1.1));
 frame(x,y,170,53,'n','a','t');rect(x+3,y+3,164,47,'#3c6a76');for(let i=0;i<12;i++)rect(x+8+i*37%156,y+6+i*13%26,2,2,'t');
 for(let d of [-1,1])spr('ribbon',X+d*60,y+17,2);txt('Rank '+q.r,X,y+8,'g','center',2);
 {let a=ranks[q.r-1][1];xpStrip(x+5,y+34,160,a+floor((v-a)*k))}
 helpRows(y+59,[['xpStar','Almost anything helps','New species, happy homes, visitors, goals and good care.'],['ribbon','Each rank opens more','New things for your tanks and your shop.'],['tankIcon','Look under your tank','Your bar is there. Tap it to see what comes next.']]);
 if(old)textBlock('Your '+old+' stars are now '+v+' XP. You keep every rank you had.',X,y+192,160,'j');
 let b=y+(old?217:195);btn('Lovely!',x,b,170,30,()=>{rankMet();dismiss()},'green','ribbon');btn('See the ranks',x,b+34,170,25,()=>{rankMet();dismiss();show('ranks')},'gold')
}
let xpAt=-9;
function openXP(){openIntro('xp');xpAt=T;fanfare('star')}
// Ways to earn it. A row waits until the player has met that part of the game.
const xpRows=[
 ['species'],['kind',()=>!menuShut('Kinds')],['moon',()=>!menuShut('Moonlit')],['home'],['likes'],['baby',()=>!menuShut('Eggs')],['release',()=>!menuShut('Reserve')],
 ['notice',()=>!menuShut('Reserve')],['set',()=>introOpen('sets')],['wish',()=>introOpen('wish')],['news',()=>introOpen('post')],['card',()=>!menuShut('Cards')],['stamp',()=>!!weekOn()],['visitor'],['goal'],['survey',()=>introOpen('survey')],['snap',()=>introOpen('snaps')],['wild',()=>lookoutOpen()],['month',()=>introOpen('year')]
];
const xpNames={month:'Finish a month in the album',species:'Find a new species',kind:'Find a new kind',moon:'First Moonlit of a species',home:'Make a perfect home',likes:'Place all its favourites',baby:'Hatch a baby',release:'Release a grown critter',notice:'Finish a reserve notice',set:'Finish a tank set',wish:'Make a wish come true',news:'See an old friend\'s family',card:'Earn an achievement card',stamp:'Earn a Nature Week stamp',visitor:'Help a visitor',goal:'Finish a goal',survey:'Survey a critter',snap:'Do a photo challenge',wild:'Take a new photo from the hide'};
// The list grows with the player, and a whole one is taller than a phone, so a long one turns over.
const XPROWS=12;
let xpPage=0;
function xpHelpView(){
 let all=xpRows.filter(q=>!q[1]||q[1]()),pages=all.length>XPROWS+2?2:1,each=Math.ceil(all.length/pages),rows=all.slice(xpPage%pages*each,(xpPage%pages+1)*each),h=each*15,y=modalBox(h+105,'Ways to earn XP'),x=X-85;
 frame(x,y,170,h+7,'w','d','h');rows.forEach(([id],i)=>{let v=y+4+i*15;if(i%2)rect(x+3,v-1,164,15,'h');txt(xpNames[id],x+8,v+3,'b','left');txt('+'+xpFor[id][0],x+162,v+3,'j','right')});
 textBlock('Feeding, tidying, catching and games add a little too, up to '+SMALLCAP+' a day.',X,y+h+11,164,'c');
 btn('Done',x,y+h+37,pages>1?84:170,25,()=>hasBack()?goBack():dismiss(),'gold');
 if(pages>1)btn('More ways',X+1,y+h+37,84,25,()=>xpPage++,'green')
}
