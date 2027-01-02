// The Sun shelf and the large tank rack.
// ---- The large tank rack. Small tanks stand on the tank shelf and large ones on their own rack, bought once and grown space by space.
// state.tanks stays one list. A tank's size says where it stands, so its place on either shelf is its position among tanks of that size.
const RACK=[300,500,800],RACKROWS=3;
// ---- The Sun shelf holds up to three ordinary tanks (t.sun) in the Sun room. state.sunny is absent until it is bought, then {n} spaces.
const SUNSHELF=[200,350,500],sunRoomOpen=()=>(state.interior?.rooms.length||0)>1;
const smallTanks=()=>state.tanks.flatMap((t,i)=>large(t)||t.sun?[]:[i]),sunTanks=()=>state.tanks.flatMap((t,i)=>t.sun?[i]:[]),largeTanks=()=>state.tanks.flatMap((t,i)=>large(t)?[i]:[]);
const sunFree=()=>(state.sunny?.n||0)-sunTanks().length;
// The same tank on the other shelf. If that would be wrong for whoever lives there, its heater or cooler is set again to suit.
function afterMove(t){
 let m={...t,sun:!t.sun},p=t.pet||moving(t);for(let k of ['heat','cool'])if(t[k])m[k]={...t[k]};
 if(p&&tempOff(p.kind,stats(m),p))for(let k of ['heat','cool'])if(m[k]){
 let was=[m.heat?.lv,m.cool?.lv],lv=bestLevel(m,k);if(m.heat)m.heat.lv=0;if(m.cool)m.cool.lv=0;m[k].lv=lv;
 if(!tempOff(p.kind,stats(m),p))break;if(m.heat)m.heat.lv=was[0];if(m.cool)m.cool.lv=was[1]
 }
 return m
}
const movedDeg=t=>stats(afterMove(t)).deg;
const suitsMove=(t,k,p)=>!large(t)&&!tempOff(k,{deg:movedDeg(t)},p);
function moveSun(t,on){
 if(!t||large(t)||!!t.sun===on||(on?sunFree()<1:smallTanks().length>=state.slots))return false;
 swapShelf(t);
 if(t.ever)historyEvent(t,now(),on?'sun':'leaf',on?'The tank moved to the Sun shelf.':'The tank moved back to the tank shelf.');save();return true
}
function buySun(){
 let n=state.sunny?.n||0;if(!sunRoomOpen()||n>=SUNSHELF.length||state.coins<SUNSHELF[n])return false;
 state.coins-=SUNSHELF[n];state.sunny={n:n+1};settleSun();return true
}
function newSunTank(){
 if(sunFree()<1||state.coins<20)return false;
 state.coins-=20;state.tanks.push({...newTank(now()),sun:true});state.current=state.tanks.length-1;return true
}
const rackFree=()=>(state.rack?.n||0)-largeTanks().length;
const rackGoals=()=>[['Open bay 3',min(3,state.slots),3],['Find 8 species',min(8,state.known.length),8]];
const rackReady=()=>rackGoals().every(([,n,goal])=>n>=goal);
function bayName(i=state.current){
 let j=largeTanks().indexOf(i),k=sunTanks().indexOf(i);
 return j>=0?'Rack '+(j+1):k>=0?'Sun '+(k+1):'Bay '+(smallTanks().filter(q=>q<i).length+1+max(0,i-state.tanks.length))
}
// Everybody who lives in a tank, for its label: one name, 'Fern & Moss' for two, or 'Fern +3' for a shoal.
// A name that is too long loses its end, and never pushes the other one off.
function tankName(t,w=70){
 let list=residents(t).map(p=>p.name||kindOf(p)),n=list.length,[a,b]=list;if(!n)return '';
 if(n===1)return cut(a,w);
 if(n>2){let more=' +'+(n-1);return cut(a,w-tw(more)-1)+more}
 if(tw(a+' & '+b)<=w)return a+' & '+b;
 let room=w-tw(' & ')-2,half=floor(room/2),q=tw(a)<=half?room-tw(a):tw(b)<=half?tw(b):half;return cut(a,room-min(q,tw(b)))+' & '+cut(b,q)
}
// A label for two or more opens this list, with every name in full. Tapping somebody goes to their page.
let whoTank=null;
const shared=t=>residents(t).length+(t?.young?1:0)>1;
function openWho(t){whoTank=t;show('whohere');fx('tap')}
function whoMark(x,y,c='c'){for(let j=0;j<3;j++)rect(x-2+j,y+j,5-2*j,1,c)}
function whoView(){
 let t=whoTank,i=state.tanks.indexOf(t),list=i<0?[]:[...residents(t),t.young].filter(Boolean);if(!list.length)return dismiss();
 let x=X-85,y=modalBox(list.length*36+90,'Who lives here');txt(bayName(i)+'  /  '+(list.length===1?'1 critter':list.length+' critters'),X,y+1,'c');y+=15;
 list.forEach((p,j)=>{
 let v=y+j*36,baby=p===t.young;frame(x,v,170,34,'w','d','g');fine(2,()=>petSprite(p,x+19,v+17,1,false,{},false));
 txt(cut(p.name||'Not named yet',116),x+38,v+7,'j','left');txt(within((p.moonlit?'Moonlit ':'')+kindOf(p),kindOf(p),84),x+38,v+20,p.moonlit?'z':'b','left');
 spr(p.gender==='Male'?'male':'female',x+160,v+11);txt(baby?'Baby':stage(p),x+165,v+20,'c','right');
 hit('See '+(p.name||kindOf(p)),x,v,170,34,()=>{if(baby){changeView('home',i);return openYoung(t)}if(!leadShoal(t,p)){changeView('home',i);if(!family(t).includes(p))return openNeighbours(t);openShoal();shoalPick=residents(t).indexOf(p);return}changeView('home',i);show('pet')})
 });
 let v=y+list.length*36+4;btn('Go to tank',x,v,84,28,()=>{changeView('home',i)},'green','tankIcon');btn('Done',X+1,v,84,28,dismiss,'gold')
}
// Which shelf the Bays screen shows: rackSide, sunSide or neither for the tank shelf.
let rackSide=false,sunSide=false,rackPage=0,movePick=0,sunPage=0;
function setSide(k){rackSide=k==='rack'&&!!state.rack;sunSide=k==='sunshelf'&&!!state.sunny}
function openSun(){sunPage=0;show('sunshelf')}
function showRack(on){setSide(on?'rack':'');enteredAt=T;hover=-1;fx('tap')}
function buyRack(){
 if(state.rack||!rackReady()||state.coins<RACK[0])return false;
 state.coins-=RACK[0];state.rack={n:1};if(state.interior)settleRack();return true
}
function buyRackSpace(){
 let n=state.rack?.n;if(!n||n>=RACK.length||state.coins<RACK[n])return false;
 state.coins-=RACK[n];state.rack.n++;return true
}
function newLargeTank(){
 if(rackFree()<1||state.coins<ENLARGE+20)return false;
 state.coins-=ENLARGE+20;state.tanks.push(newTank(now(),LARGE));state.current=state.tanks.length-1;return true
}
