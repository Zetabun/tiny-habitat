// What is on the screen: panels, Back, messages, the top bar and the keeper's hint.
let scene='home',panel='',tool='',toast='',until=0,selected='soil',tab=0,detail='',hits=[],down=null,hover=-1,particles=[],audio,petAction='',actionUntil=0,confirmation=null,returnTo='',lastUI='',lastSave=0;
// The Critter Cam sets nowIs while it draws an earlier moment, and always clears it again.
let nowIs=0;const now=()=>nowIs||Date.now();
function notify(s){toast=s;until=now()+2100}
const tileDust=i=>onScreen(tilePoint(i));
function dust(x,y,ink='h'){for(let i=0;i<7;i++)particles.push({x,y,ink,u:Math.random()*16-8,v:5+Math.random()*11,start:T})}
// Panels remember the one they came from, with its page, so every one of them can offer a way back.
let trail=[];
const needsPet=['neighbours','wished','burrow','shoal','feed','young','family','pet','fit','likes','log','diary','advice','pair'],needsTank=['gravels','seatank','living','lookback','watertank','watercare','scenes','moonlamp','supplyWater','enlarge','shop','crate','care','stats','helpers','incubator','basics','bin','stages','timeline','impact','explore','memories'],
 noTank=['goodlist','goodhelp','goodnews','partynews','partydone','lifted','readynews','voice','calls','callsnews','pals','palhere','palbye','palmail','palbook','palmails','palsend','palask','palsnews','tellus','tellwords','wildbook','wildone','hidenews','fartrip','tripneeds','postcards','tripnews','desertnews','keepaway','awaynews','watched','momentpage','seenbook','watchnews','reel','rodnews','livebaitnews','carenews','prize','rewards','firststart','facesnews','walknews','news','newsbook','wish','cam','recap','growpick','plotpage','plotfind','plotfinds','gardenbar','gardenup','gardennews','help','helpbook','today','todaynews','yardshop','heap','vane','nest','newuse','callers','feeders','den','track','tracks','newwinter','newlay','project','projects','newfar','farhelp','belownews','digfind','dugfinds','whohere','picture','yearnews','year','month','moments','monthphoto','xpnews','xphelp','rankpage','specialnews','seahelp','survey','surveys','surveynews','comfort','roomsize','furnish','setsnews','sets','tankset','toysnews','snapsnews','fairnews','fair','fairshow','fairbest','snaps','firstguest','earn','homeprize','baitnews','pondplant','fishhelp','plantshelp','plantstory','seedgift','seednews','town','newbeds','rareplot','rareplants','rareplant','yardhelp','yardfind','potting','crows','crowgift','treasures','newyard','gathered','guests','guest','natureweek','weekstory','stamps','about','credits','fishnews','families','tree','passed','sound','sorts','better','seasonwhy','look','offline','newtank','season','sunshelf','naming','weather','night','tales','trail','cards','card','cardhint','needframe','holder','bigrack','keeper','book','detail','settings','changes','goals','front','regulars','decor','wild','forest','outfit','odds','carrier','critter','reserve','notice','redcard','status','trends','history','friends','clock','journal','finds','colours','scrap','ranks','menu','barrel','regular','moonlit','moonalbum','breeding','jars','baitShop','rack'],
 oneWay=['partydone','palask','triphome','prize','firststart','facesnews','postnews','wishnews','plotfind','gardenup','gardennews','todaynews','belownews','digfind','yearnews','monthdone','xpnews','specialnews','seanews','surveynews','surveyed','setsnews','setwon','toysnews','snapsnews','fairnews','fairshow','firstguest','homeprize','spare','older','trip','newweeks','sighted','stamped','update','moved','seasonfound','confirm','catch','released','restored','paired','next','backup','saving','away','celebrate','moongift','menunews','hunt','back','menu'];
const viewNow=()=>[tab,detail,leafPage,bookPage,profileTab,critterTab,carryID,redID,noticeID,selected,treeID,leafWho];
function canReturn(v){return v.p==='visitor'?!visitResult&&caller()>=0:v.p==='critter'?!!carried()[v.at[6]]:noTank.includes(v.p)||!!tank()&&(needsTank.includes(v.p)||needsPet.includes(v.p)&&!!tank().pet)}
const twins=(a,b)=>a===b||[a,b].every(k=>['shop','crate','decor','furnish'].includes(k))||[a,b].every(k=>k==='fit'||k==='likes')||[a,b].every(k=>['weather','season','night'].includes(k))||!!hubOf(a)&&hubOf(a)===hubOf(b);
function show(s){
 if(!s||!panel)trail=[];
 else if(!twins(s,panel)){let i=trail.findIndex(v=>twins(v.p,s));if(i>=0)trail.length=i;else if(canReturn({p:panel,at:viewNow()}))trail.push({p:panel,at:viewNow()})}
 if(s==='pet')profileTab=0;leafWho=null;leafMore='';if(s!==panel)mapPeek=null;panel=s;hover=-1;until=0;if(s==='visitor')backToVisitor()
}
function hasBack(){if(oneWay.includes(panel))return false;while(trail.length&&!canReturn(trail.at(-1)))trail.pop();return trail.length>0}
function goBack(){
 if(!hasBack())return dismiss();
 let v=trail.pop();[tab,detail,leafPage,bookPage,profileTab,critterTab,carryID,redID,noticeID,selected,treeID,leafWho]=v.at;panel=v.p;hover=-1;until=0;if(v.p==='visitor')backToVisitor();if(v.p==='menu')menuAt=T
}
function backBtn(x,y){btn('',x,y,21,20,goBack,'gold');hits.at(-1).label='Go back';for(let j=0;j<4;j++)rect(x+6+j,y+9-j,2,1+2*j,'k');rect(x+9,y+8,6,3,'k')}
const restAfter=['prize','rankpage','menunews','homeprize','setwon','moongift','celebrate','gardenup'];
function dismiss(){
 if(panel==='palask')palAsk=null;
 if(panel==='menunews'&&backupDue())lull=now()+60000;
 if(panel==='catch'&&homeless())return firstHome();
 if(panel==='away'){
 lull=now()+60000;
 let prior=absence?.prior,t=tank(),p=t?.pet;absence=null;
 show(p&&!p.name?'pet':prior||'');
 if(!panel&&scene==='home'&&!tool&&p?.mind?.welcome&&now()-p.mind.welcome<120000&&!sleepAt(p,now())){
 let a=motion(t,false);greeting={p,x:a.x,y:a.y,at:T}
 }
 return
 }
 // A minute to look around after a page that came by itself, before the next one that can wait. The first steps of a new game follow straight on.
 if(helped()>0&&restAfter.includes(panel))lull=now()+60000;
 if(panel==='celebrate')state.ribbons.shift();if(panel==='moongift')state.moon.news.shift();if(panel==='menunews')state.menus.news.splice(0,NEWS);if(panel==='baitnews')baitMet();if(panel==='homeprize')homePrizeMet();if(panel==='prize'&&state.prizes)state.prizes.news=[];if(panel==='rankpage')state.rankUp=null;if(panel==='setwon')setNewsMet();if(panel==='monthdone')closeMonth();if(panel==='gardenup'||panel==='gardennews')gardenMet();show('')}
function ask(s,action){returnTo=panel;confirmation={s,action};show('confirm')}
function hud(){
 let l=4,r=W-4,off=scene==='home'&&tank()&&!game?4:0;
 frame(l,8-off,22+tw(state.coins),22,'c','b','e',3);
 spr('coin',l+9,19-off);txt(state.coins,l+18,15-off,'w','left');
 icon('sound',r-48,8-off,22,()=>show('sound'),'Sound '+(state.muted?'off':'on'));if(state.muted)line(r-44,26-off,r-31,12-off,'r',2);
 icon('gear',r-22,8-off,22,()=>{takeScreen();show('settings')},'Settings');if(unread()||fresh){oval(r-2,11-off,4,4,'k');oval(r-2,11-off,3,3,'r')}
}
function dialogue(s,y,h=50,more=false,face=''){
 frame(X-91,y,182,h,'w','d','h',3);let v=y+floor(h/2);
 box(X-86,v-18,35,36,'c');box(X-85,v-17,33,34,'f');box(X-84,v-16,31,32,'g');
 face?spr(face,X-68,v+2):keeperArt(X-68,v+17);
 let lines=wrap(s,127);lines.forEach((l,i)=>txt(l,X-45,v-floor(lines.length*5.5)+i*11+1,'k','left'));
 if(more)spr('goto',X+84+round(sin(T*4)*.8),y+h-11)
}
