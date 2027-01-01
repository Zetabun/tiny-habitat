// Ways to earn: every source of coins, with what is ready right now, for a player who is short.
// Each row is [icon, name, note, pay, ready, go]. Ready rows come first. Nothing is paid here.
const prizeLeft=t=>prizeIds.reduce((n,k)=>n+(t.won?.[k]?0:homePrizes[k][1]),0);
function earnRows(){
 let rows=[],home=t=>{state.current=state.tanks.indexOf(t);changeView('home')},s=shopData(),id=caller(),shut=menuShut('Counter');
 {let best=id>=0&&!shut?state.tanks[bestBay(id)]:null,pay=best?jobFor(id,best).price+extraPay(id):0;
 rows.push(['shop',best?'Help '+locals[id][0]:'Help visitors',shut||(!best?s.served>=6?'More visitors tomorrow':waitLabel():s.regulars[id]?'Waiting at your counter now':'First visit, so '+WELCOME+' extra coins'),pay?'+'+pay:'',!!best,shut?()=>notify(shut):visitCounter])}
 {let shut=menuShut('Goals'),day=ledger(),wk=state.weekBook,n=openGoals().filter(([k,,goal],i)=>{let b=i<3?day:wk;return (b.counts[k]||0)>=goal&&!b.paid.includes(k)}).length;
 rows.push(['goalList','Goals',shut||(n?n+(n>1?' rewards':' reward')+' ready to claim':'Small jobs with rewards'),'',!shut,shut?()=>notify(shut):()=>show('goals')])}
 {let t=[...state.tanks].sort((a,b)=>b.chores.length-a.chores.length)[0],n=t?.chores.length||0;
 rows.push(['brush','Tidy a tank',n?n+(n>1?' yellow markers':' yellow marker')+' to clean':'All clean for now',n?'+'+t.chores.reduce((a,j)=>a+chores[j.name][1],0):'',n>0,()=>{if(!n)return notify('Nothing to clean yet');home(t);task=t.chores[0];tool='brush'}])}
 {let t=[...new Set([tank(),...state.tanks])].find(t=>t?.pet?.name&&t.pet.feeds&&prizeLeft(t));
 if(t)rows.push(['ribbon','A perfect home',within('Make it right for '+t.pet.name,'Once for each tank',126),'+'+prizeLeft(t),true,()=>{home(t);show(t.won?.likes?'fit':'likes')}])}
 if(settledIn()){let n=DIGS-dugToday();rows.push(['coin','Coins in the tank',n?n+' left to spot in it today':'You spotted them all today',n?'+3 to 5':'',n>0,()=>changeView('home')])}
 {let t=tank(),p=t?.pet?.name?t.pet:null,rest=p&&playRest(p);if(p)rows.push(['heart','Play a game',rest||'With '+p.name,rest?'':'+2 to 4',!rest,()=>show('explore')])}
 if(kinds.some(k=>!met(k)&&!farHome(k))){let z=state.wild?.set,shut=menuShut('Map'),full=!z&&carrierFull();
 rows.push(['basketTrap','Find a new species',shut||(z?z.ready?z.kind?saysAt(z).told:saysAt(z).still:z.trap===FISHTRAP?saysAt(z).out:'Your trap is out in the wild':full?'Your carrier is full':'Set a trap on the map'),'+25',!shut&&!full&&(!z||z.ready),shut?()=>notify(shut):z?openForest:full?()=>show('carrier'):nextTrap])}
 return rows.filter(a=>a[4]).concat(rows.filter(a=>!a[4]))
}
function earnView(){
 let rows=earnRows(),aim=state.slots===1&&bayReady(1)?BAY2:0,top=aim?32:18,y=modalBox(top+rows.length*34+73,'Ways to earn');
 if(aim){txt('Bay 2 and a tank  '+min(state.coins,aim)+'/'+aim,X,y+1,'j');rect(X-81,y+15,162,8,'k');rect(X-80,y+16,160,6,'D');rect(X-80,y+16,round(160*min(1,state.coins/aim)),6,'y')}
 else txt('You have '+state.coins+' coins',X,y+1,'j');
 rows.forEach(([icon,name,note,pay,ready,go],i)=>{
  let v=y+top+i*34;frame(X-85,v,170,31,ready?'w':'D',ready?'j':'d','g');if(ready)spr(icon,X-71,v+15);else alpha(.5,()=>spr(icon,X-71,v+15));
  txt(name,X-55,v+5,ready?'b':'c','left');txt(within(note,ready?'Ready now':'Not ready yet',ready?126:136),X-55,v+17,'c','left');
  if(pay){txt(pay,X+68,v+5,'j','right');spr('coin',X+77,v+8)}else if(ready)spr('goto',X+77,v+15);
  hit(name,X-85,v,170,31,go)
 });
 btn('Done',X-85,y+top+rows.length*34+3,170,27,()=>hasBack()?goBack():dismiss(),'gold')
}
