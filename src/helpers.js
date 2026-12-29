// The three helpers.
function validHelpers(s){
 const nat=x=>Number.isSafeInteger(x)&&x>=0,w=s.incubator;
 if(w!=null&&(!w||typeof w!=='object'||![1,2,3].includes(w.n)||!nat(w.last)||!Array.isArray(w.eggs)||w.eggs.length!==3||!w.eggs.every((e,i)=>e===null||
 i<w.n&&!!e&&typeof e==='object'&&validGenes(e.child,true)&&nat(e.ms)&&e.ms<=INCUBATE&&nat(e.wet)&&e.wet<=MIST&&[1,2,3,4,5].includes(e.dial)&&nat(e.turns)&&e.turns<=3&&nat(e.turnMs)&&e.turnMs<=e.ms)))return false;
 if(s.drunk!=null&&typeof s.drunk!=='boolean')return false;
 return s.tanks.every(t=>(t.breakfast==null||nat(t.breakfast))&&(t.plate==null||Array.isArray(t.plate)&&t.plate.length===2&&t.plate.every(x=>nat(x)&&x<=100))&&residents(t).every(p=>[p.scrapAt,p.treatAt,p.playPaid].every(x=>x==null||nat(x)))&&(t.help==null||typeof t.help==='object'&&helperInfo.every(([k,,,,cap])=>{
 let a=t.help[k];return a==null||typeof a==='object'&&typeof a.on==='boolean'&&nat(a.level)&&a.level<=cap&&nat(a.n)&&Number.isFinite(a.work)&&a.work>=0&&a.work<=1&&nat(a.at)
 })))
}
// Helpers live in t.help and only do their own job. They earn no coins and build no trust.
const dampSoil=a=>loamy(a)&&a.w===1&&a.o!=='dish'&&a.o!=='pond';
function misting(t,c,end){
 let k=t.help?.mist;if(!k?.on||!k.level||!t.cells.some(a=>dampSoil(a)&&a.dry<=end))return;
 k.level--;k.n++;k.at=floor(end);for(let a of t.cells)if(dampSoil(a))a.dry=end+evap(c,a);
 if(!k.level)historyEvent(t,end,'drop','The auto-mister ran out of water.','mister',HR)
}
function tidyCrew(t,end,h){
 let k=t.help?.crew;if(!k?.on)return;
 let j=t.chores.findIndex(a=>a.name==='Scoop'||a.name==='Mould');if(j<0){k.work=0;return}
 k.work=min(1,k.work+h);if(k.work<.999)return;
 let job=t.chores.splice(j,1)[0];k.work=0;k.n++;k.at=floor(end);if(job.name==='Mould')t.cells[job.i].rot=0;
 t.soiling=max(0,(t.soiling||0)-8);historyEvent(t,end,t.water?'shrimp':'brush',t.water?'The shrimps tidied up.':'The clean-up crew tidied up.','crew',12*HR)
}
const helperReady=([,,,,,,,count,goal])=>count(state)>=goal;
function helperHint(t){
 if(floor(T/10)%2)return null;
 let k=t.help||{};
 if(!t.water&&k.mist?.on&&!k.mist.level)return ['The auto-mister is out of water. Tap here to fill it.',()=>show('helpers')];
 if(k.feed?.on&&!k.feed.level)return ['The feeder is empty. Tap here to fill it up.',()=>show('helpers')];
 return null
}
function buyHelper(t,q){
 let [k,name,,cost,cap]=q;if(t.help?.[k]||!helperReady(q))return false;
 if(state.coins<cost){notify('Need '+(cost-state.coins)+' more coins');return false}
 state.coins-=cost;(t.help??={})[k]={on:true,level:cap,n:0,work:0,at:0};fx('win');notify(crewName(t,q)+(k==='snail'||t.water&&k==='crew'?' moved in!':' is ready!'));save();return true
}
function moveHelper(from,t,k){
 if(!from?.help?.[k]||t.help?.[k])return false;
 (t.help??={})[k]=from.help[k];delete from.help[k];fx('tap');save();return true
}
function fillHelper(t,k){
 let a=t.help[k],need=helperInfo.find(q=>q[0]===k)[4]-a.level;if(!need)return notify('Already full');
 let n=min(need,k==='mist'?left(t,'water'):state.coins);if(!n)return notify(k==='mist'?'No free pours. One fills every 4 hours':'Need more coins');
 if(k==='feed')state.coins-=n;else for(let i=0;i<n;i++){if(t.bag.water)t.bag.water--;else state.barrel--}
 a.level+=n;fx(k==='mist'?'pour':'feed');notify(k==='mist'?'Added '+n+' pour'+(n===1?'':'s'):'Added '+n+' meal'+(n===1?'':'s'));save()
}
function fitName(s,w){while(tw(s)>w)s=s.slice(0,-1);return s}
function helperArt(t){
 let k=t.help;if(!k)return;
 let top=Y-68-depth(),tap=!tool&&!watching&&!game,open=()=>show('helpers');
 if(t.water)waterCrew(t,tap,open);
 if(k.mist&&!t.water){
 let x=X-66,y=top+6,on=k.mist.on&&k.mist.level,a=T%7;spr('mister',x,y);
 if(on&&a<2.4)for(let i=0;i<9;i++){let f=(a*.6+i/9)%1;alpha(.55*(1-f),()=>oval(x+8+f*34,y+6+f*(8+i*3),1+floor(f*4),1+floor(f*3),i%2?'w':'x'))}
 if(k.mist.on&&!k.mist.level)spr('alert',x+9,y-6);if(tap)hit('Auto-mister',x-12,y-10,26,22,open)
 }
 if(k.feed){
 let x=X+66,y=top+6,fresh=now()-k.feed.at<15000;spr('feeder',x,y);
 if(fresh)for(let i=0;i<5;i++){let f=(T*1.3+i/5)%1;rect(x-1+(i%3)*2,y+7+f*24,2,2,i%2?'f':'d')}
 if(k.feed.on&&!k.feed.level)spr('alert',x-9,y-6);if(tap)hit('Timed feeder',x-14,y-10,26,22,open)
 }
 if(k.crew&&k.crew.on&&!t.water){
 for(let i=0;i<3;i++){let u=T*(3+i)+i*61,w=52,s=floor(u/w)%2,x=X+18+(s?w-u%w:u%w),y=Y+55+i%2*2;spr('crew',x,y-(sin(T*9+i)>.6?1:0),1,!s)}
 if(tap)hit('Clean-up crew',X+18,Y+47,54,14,open)
 }
}
function helpersView(){
 let t=tank();if(!t)return dismiss();
 let y=modalBox(344,bayName()+' helpers'),x=X-85;
 txt('Just for this bay',X-83,y+2,'c','left');txt(state.coins,X+83,y+2,'b','right');spr('coin',X+76-tw(state.coins),y+5);
 helpersFor(t).forEach((q,i)=>{
 let [k,,,cost,cap,,goal,count,target]=q,name=crewName(t,q),icon=crewIcon(t,q),desc=crewAbout(t,q),v=y+15+i*83,a=t.help?.[k],open=a||helperReady(q),from=!a&&state.tanks.find(b=>b!==t&&b.help?.[k]);
 frame(x,v,170,81,a?'#e8f4c8':open||from?'w':'p',a?'j':'d',a?'m':'g');
 box(x+5,v+6,30,32,'c');box(x+6,v+7,28,30,a?'u':'D');if(open||from)spr(icon,x+20,v+21+(a?.on?round(sin(T*2+i)):0),2);else spr('lock',x+20,v+21);
 txt(name,x+41,v+6,'j','left');if(a)txt(a.on?cap&&!a.level?'Empty':'Working':'Off',x+164,v+6,a.on?cap&&!a.level?'r':'j':'c','right');
 textBlock(desc,x+41,v+18,124,'b','left',10);
 if(a){
 if(cap){for(let j=0;j<cap;j++){let w=floor(68/cap);rect(x+7+j*w,v+56,w-1,11,'b');rect(x+8+j*w,v+57,w-3,9,j<a.level?k==='mist'?'q':'f':'p')}
 let need=cap-a.level;btn('Fill',x+75,v+48,54,26,()=>fillHelper(t,k),need?'green':'off','',k==='feed'?need:0);hits.at(-1).label='Fill '+name}
 else txt('Cleared so far  ×'+a.n,x+8,v+57,'c','left');
 btn(a.on?'On':'Off',x+132,v+48,32,26,()=>{a.on=!a.on;fx('tap');save()},a.on?'green':'gold');hits.at(-1).label=name+' '+(a.on?'on':'off')
 }else if(open){
 btn('Hire',x+7,v+48,from?68:156,26,()=>buyHelper(t,q),state.coins>=cost?'green':'off','',cost);hits.at(-1).label='Hire '+name;
 if(from)btn('Move from '+bayName(state.tanks.indexOf(from)).toLowerCase(),x+78,v+48,86,26,()=>moveHelper(from,t,k),'gold'),hits.at(-1).label='Move '+name
 }else{
 let n=min(target,count(state));txt(goal,x+8,v+47,'c','left');txt(n+'/'+target,x+162,v+47,'b','right');rect(x+7,v+61,156,8,'b');rect(x+8,v+62,154,6,'D');rect(x+8,v+62,round(154*n/target),6,'l')
 }
 });
 btn('Care',x,y+269,84,30,()=>show('care'),'gold','care');btn('Done',X+1,y+269,84,30,dismiss)
}
