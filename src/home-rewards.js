// Rewards for a home that suits its critter, and coins that turn up while the player looks at a tank.
// t.won holds likes and home: when this tank earned each reward. A tank earns each once, whoever lives in it later.
// state.homes.news lists the rewards the player has not been shown yet. They are already paid.
const homePrizes={likes:['Favourite things',40],home:['Perfect home',75]},prizeIds=['likes','home'];
const prizeSum=a=>a.ids.reduce((n,k)=>n+homePrizes[k][1],0);
// Runs with the clock, never while drawing. The first time an older save is opened, homes that already qualify are paid.
function checkHomes(n=now()){
 if(practice||storageBad)return;
 let first=!state.homes;state.homes??={news:[]};
 for(let t of state.tanks){
  let p=t.pet;if(!p?.name||!p.feeds||t.won?.likes&&t.won.home)continue;
  let fit=bayFit(t,stats(t),n),ids=prizeIds.filter(k=>!t.won?.[k]&&(k==='home'?fit.score>=100:fit.likes.every(a=>a.done)));
  if(!ids.length)continue;
  t.won??={};for(let k of ids){t.won[k]=floor(n);state.coins+=homePrizes[k][1];historyEvent(t,n,k==='home'?'ribbon':'heart',k==='home'?'A perfect home for '+p.name+'!':p.name+' has all its favourite things.')}
  state.homes.news.push({who:p.name,kind:p.kind,look:idOf(p),ids,...(first&&{old:true})})
 }
}
function validHomes(s){
 let whole=x=>Number.isSafeInteger(x)&&x>=0;
 return s.tanks.every(t=>t.won==null||typeof t.won==='object'&&prizeIds.every(k=>t.won[k]==null||whole(t.won[k])))&&
 (s.homes==null||Array.isArray(s.homes.news)&&s.homes.news.length<100&&s.homes.news.every(a=>a&&typeof a.who==='string'&&kinds.includes(a.kind)&&Object.hasOwn(sprites,a.look)&&Array.isArray(a.ids)&&a.ids.length>0&&a.ids.every(k=>prizeIds.includes(k))))&&
 (s.dug==null||typeof s.dug.day==='string'&&whole(s.dug.n)&&s.dug.n<=DIGS)
}
const ROWS=5;
function homePrizeView(){
 let news=state.homes?.news||[],a=news[0];if(!a)return dismiss();
 let gems=(y,h)=>{for(let i=0;i<24;i++)rect(X-79+i*41%158,y+(i*7+T*16)%h,2,3,['e','l','r','q'][i%4])};
 if(news.length===1&&!a.old){
  let home=a.ids.includes('home'),said=home?'Everything in this tank is just right. Habitat fit is 100%!':'Food, bed, decor and warmth are all just how '+a.who+' likes them.',n=wrap(said,156).length,b=home?112+n*11:133+n*11,y=modalBox(b+73,home?'Perfect home!':'Favourite things!');gems(y,55);
  spr(a.look,X,y+30,3);spr(home?'ribbon':'heart',X+27,y+42,2);txt(a.who,X,y+64,'b');txt('+'+prizeSum(a)+' coins',X,y+79,'j','center',2);
  textBlock(said,X,y+102,156,'b');
  if(!home)textBlock('Reach 100% fit to earn '+homePrizes.home[1]+' more.',X,y+107+n*11,156,'j');
  btn('Lovely!',X-67,y+b,134,29,dismiss);return
 }
 let rows=news.slice(0,ROWS),more=news.length-rows.length,said=news.some(q=>q.old)?'Well done! These homes had already earned a new reward.':'Well done! These homes are just how their critters like them.',n=wrap(said,164).length,y=modalBox(103+n*11+rows.length*31+(more?13:0),'Rewards for your homes');
 textBlock(said,X,y+2,164,'b');let v=y+8+n*11;
 rows.forEach((q,i)=>{
  let u=v+i*31;frame(X-85,u,170,28,'w','d','h');spr(q.look,X-71,u+14);
  txt(tw(q.who)>84?q.who.slice(0,11)+'...':q.who,X-56,u+5,'b','left');txt(q.ids.includes('home')?'Perfect home':'Favourite things',X-56,u+16,'j','left');txt('+'+prizeSum(q),X+66,u+11,'b','right');spr('coin',X+75,u+14)
 });
 v+=rows.length*31;if(more){txt('and '+more+' more',X,v+2,'c');v+=13}
 txt('+'+news.reduce((s,q)=>s+prizeSum(q),0)+' coins in all',X,v+6,'j','center',1);
 btn('Lovely!',X-67,v+22,134,29,dismiss)
}
function homePrizeMet(){if(state.homes)state.homes.news=[]}
// The line under Habitat fit and Personal likes: what the tank can still earn.
function prizeLine(t,k,y){
 let [name,pay]=homePrizes[k],won=!!t.won?.[k];
 txt(won?name+' reward earned':k==='home'?'Reach 100% to earn '+pay+' coins':'Find all four to earn '+pay+' coins',X+(won?6:0),y,won?'j':'b');
 if(won)spr('tick',X-floor(tw(name+' reward earned')/2)-5,y+3)
}
function homeTip(t){
 let p=t.pet;if(!settledIn()||t.won?.home&&t.won.likes)return [];
 let fit=bayFit(t),have=fit.likes.filter(a=>a.done).length;
 if(!fit.native)return [];
 if(!t.won?.likes)return [[p.name+' has '+have+' of 4 favourites. Find them all for '+homePrizes.likes[1]+' coins. Tap here to see them.',()=>show('likes')]];
 return fit.score>=80?[['This home is '+fit.score+'% right. Make it 100% for '+homePrizes.home[1]+' coins! Tap here to see how.',()=>show('fit')]]:[]
}
// A home that is nearly perfect is worth finishing. Its goal takes turns with nextGoal, so neither hides the other.
const NEARLY=80;
function homeGoal(){
 let best=null;if(!settledIn())return null;
 state.tanks.forEach((t,i)=>{if(!t.pet?.name||!t.pet.feeds||t.won?.home)return;let n=bayFit(t).score;if(n>=NEARLY&&n<100&&n>(best?.n||0))best={t,i,n}});if(!best)return null;
 return {s:'Give '+best.t.pet.name+' a perfect home for '+homePrizes.home[1]+' coins.',n:best.n,of:100,unit:'%',icon:'ribbon',go:()=>{state.current=best.i;changeView('home');show('fit')}}
}
// ---- Coins in the tank. While the player looks at a tank, its critter digs one up now and then. It sinks back in after
// a while, at no cost. Time only counts with nothing open on top, so reading a page never loses a coin.
// state.dug holds the day and how many were picked up on it.
const DIGS=5,DIGSTAY=20,digGap=()=>60+Math.random()*60;
let coinSpot=null,coinWait=digGap();
const dugToday=()=>state.dug?.day===dateKey(now())?state.dug.n:0;
function digReady(t){return !!t?.pet?.name&&!!t.pet.feeds&&scene==='home'&&!panel&&!game&&!tool&&!practice&&!watching&&!absence&&!zoom&&!storageBad&&settledIn()&&dugToday()<DIGS}
// A bare tile near the critter, or any tile with nothing to clean when the tank is full.
function digSpot(t){
 let m=motion(t),near=i=>{let [x,y]=tilePoint(i);return Math.hypot(x-m.x,y-m.y)},ok=t.cells.map((a,i)=>i).filter(i=>(!t.water||bedTile(i))&&!t.chores.some(j=>j.i===i)&&t.cells[i].o!=='pond'&&near(i)>16);
 let bare=ok.filter(i=>!t.cells[i].o&&t.cells[i].ref==null);if(bare.length)ok=bare;ok.sort((a,b)=>near(a)-near(b));
 return ok.length?ok[floor(Math.random()*min(8,ok.length))]:-1
}
// Called by the main loop with the seconds since the last frame.
function digTime(dt){
 let t=tank();if(coinSpot&&(coinSpot.t!==t||!state.tanks.includes(t))){coinSpot=null;coinWait=digGap()}
 if(down||!digReady(t))return;
 if(!coinSpot){
  coinWait-=dt;if(coinWait>0)return;
  let i=digSpot(t);if(i<0){coinWait=15;return}
  coinSpot={t,i,left:DIGSTAY,at:T,n:3+floor(Math.random()*3)};chime(1320);return
 }
 if(t.chores.some(j=>j.i===coinSpot.i)){let i=digSpot(t);if(i>=0)coinSpot.i=i}
 coinSpot.left-=dt;if(coinSpot.left<=0){coinSpot=null;coinWait=digGap()}
}
function takeCoin(){
 let c=coinSpot;if(!c)return;coinSpot=null;coinWait=digGap();
 let n=dugToday()+1;if(n>DIGS)return;
 state.dug={day:dateKey(now()),n};state.coins+=c.n;dust(...tileDust(c.i));chime(1180);
 notify('+'+c.n+' coins!'+(n===DIGS?' That was the last for today.':''));save()
}
function digArt(t){
 let c=coinSpot;if(!c||c.t!==t||!digReady(t))return;
 let [x,y]=tilePoint(c.i),age=T-c.at,up=min(1,age*3),go=min(1,c.left/1.5),z=round((1-min(up,go))*7),r=large(t)?17:13;
 oval(x,y+5,9,3,'#22213770');
 if(t.water)for(let j=0;j<3;j++){let q=(T*9+j*7)%22;alpha(.7*(1-q/22),()=>rect(x-6+j*6+round(sin(T*3+j)),y-4-q,2,2,'x'))}
 // It blinks for its last few seconds.
 if(c.left>5||floor(T*5)%3){let v=y-3+z-round(abs(sin(T*3))*2);spr('coin',x,v,2);let s=floor(T*2.5)%6;if(s<3){let [a,b]=[[7,-7],[-7,-4],[5,4]][s];rect(x+a-2,v+b,5,1,'w');rect(x+a,v+b-2,1,5,'w')}}
 for(let j=0;j<5;j++)rect(x-8+j*4,y+4+j%2,3,2,t.water?'g':j%2?'d':'e');
 hit('Pick up the coin',x-r,y-r-3,2*r,2*r+4,takeCoin)
}
function coinHint(t){return coinSpot?.t===t&&!state.dug&&digReady(t)?['Look, a coin! Tap it before it sinks back in. You may spot a few each day.',takeCoin]:null}
