// What a tank measures (stats), its temperature, thermometer, heater and cooler.
// ---- Temperature. Warmth is counted in points of 2 degrees, and an ordinary tank has two of them: 20 degrees.
// Each species has the range it lives in. Figures follow care guides where there are any, and careful guesses elsewhere (see AGENTS.md).
const tempRange={Woodlouse:[14,24],Snail:[14,24],Cricket:[18,32],Ladybird:[15,28],Frog:[12,24],'Sand lizard':[28,34],Butterfly:[16,32],Hedgehog:[16,26],Newt:[12,20],Firefly:[12,24],'Field mouse':[15,26],Toad:[12,24],Spider:[16,30],Gecko:[28,34],'Hermit crab':[22,32],Scorpion:[24,36],Axolotl:[14,18],Earthworm:[10,22],'Moss sprite':[12,24],'Ember drake':[36,99],Stickleback:[4,20],Minnow:[6,20],Bullhead:[6,18],Perch:[10,22],'Crucian carp':[10,26],'Arctic char':[4,14],Eel:[10,26],'Shore crab':[6,20],'Beadlet anemone':[8,22],Shanny:[6,20],Starfish:[5,20],Lumpsucker:[4,18],Seahorse:[10,22],'Stag beetle':[14,28],'Hazel dormouse':[14,26],'Slow worm':[16,30],'Leopard slug':[10,22],'Dart frog':[22,28],'Leaf insect':[22,30],Chameleon:[24,32],'Giant millipede':[20,30],'Bearded dragon':[30,40],Jerboa:[24,34],'Desert beetle':[20,38],Tortoise:[24,34]};
// The Sun shelf stands by the glass, where the room is three points (6 degrees) warmer.
const SUNPOINTS=3,degrees=warm=>16+2*warm;
// A critter that was already at home when ranges arrived keeps the temperature it is used to.
function rangeOf(k,p){let [lo,hi]=tempRange[k],u=p?.used;return u==null?[lo,hi]:[min(lo,u),max(hi,u)]}
const tempOff=(k,c,p)=>{let [lo,hi]=rangeOf(k,p);return c.deg<lo?-1:c.deg>hi?1:0};
const homeFits=(k,c,p)=>!!c.water===isFish(k)&&!!c.sea===isSea(k)&&!!species[k][4](c)&&!tempOff(k,c,p);
const rangeText=(k,p)=>{let [lo,hi]=rangeOf(k,p);return hi>90?lo+'°C or more':lo+'-'+hi+'°C'};
// One heater or cooler per tank, stored as t.heat or t.cool with a setting from 0 (off) to 3.
const climateInfo={
 heat:['Tank heater','heater',90,'Warms the whole tank without adding light.',2],
 cool:['Tank cooler','cooler',110,'Chills the whole tank. Good for cool-water critters.',-1]
};
const climateStep=(k,lv)=>(lv*climateInfo[k][4]*2>0?'+':'')+lv*climateInfo[k][4]*2+'°';
function validClimate(s){return (s.temps==null||s.temps===1||s.temps===2)&&s.tanks.every(t=>['heat','cool'].every(k=>t[k]==null||!!t[k]&&typeof t[k]==='object'&&[0,1,2,3].includes(t[k].lv))&&!(t.heat?.lv&&t.cool?.lv)&&
 [...residents(t),...residents(t.gone),t.egg].every(p=>p?.used==null||Number.isInteger(p.used)&&abs(p.used)<999))}
// Runs a change that makes a tank warmer or cooler, then settles its water.
function shiftWarm(t,change){
 let at=now();advance(t,at);let before=stats(t);
 change();let c=stats(t);
 // Water keeps the share of its time it had left.
 if(c.warm!==before.warm)for(let q of t.cells)if(q.w&&q.dry>at)q.dry=round(at+(q.dry-at)*evap(c,q)/evap(before,q));
 if(!t.note)recheck(t);save()
}
function setClimate(t,k,lv){shiftWarm(t,()=>{t[k].lv=lv;let other=t[k==='heat'?'cool':'heat'];if(lv&&other)other.lv=0})}
// The gentlest setting that suits whoever lives here, or is about to.
function bestLevel(t,k){
 let p=t.pet||moving(t),was=[t.heat?.lv,t.cool?.lv],best=0;if(!p)return 0;
 let other=k==='heat'?'cool':'heat';if(t[other])t[other].lv=0;
 for(let lv=0;lv<4;lv++){t[k].lv=lv;if(!tempOff(p.kind,stats(t),p)){best=lv;break}}
 if(t.heat)t.heat.lv=was[0];if(t.cool)t.cool.lv=was[1];return best
}
function buyClimate(t,k){
 let [name,icon,cost]=climateInfo[k];if(t[k])return false;
 if(state.coins<cost){notify('Need '+(cost-state.coins)+' more coins');return false}
 state.coins-=cost;t[k]={lv:0};setClimate(t,k,bestLevel(t,k));historyEvent(t,now(),icon,'Fitted a '+name.toLowerCase()+'.');fx('win');notify(name+' fitted!');save();return true
}
function moveClimate(from,t,k){
 if(!from?.[k]||t[k])return false;
 setClimate(from,k,0);t[k]=from[k];delete from[k];setClimate(t,k,bestLevel(t,k));fx('tap');save();return true
}
// What makes a tank warmer or cooler, in degrees.
function heatParts(t,c=stats(t)){
 if(t.water)return [[t.sun?'Sun room':'Room',t.sun?degrees(2+SUNPOINTS):20,1],['Water',-2,1],['Heater',4*(t.heat?.lv||0),1],['Cooler',-2*(t.cool?.lv||0),1]].filter(a=>a[1]);
 return [[t.sun?'Sun room':'Room',t.sun?degrees(2+SUNPOINTS):20,1],['Sand',c.sand>=4?2:0,1],['Gravel',c.gravel>=4?-2:0,1],['Rock',2*c.rock,c.rock],['Slab',4*c.slab,c.slab],['Heat lamp',6*c.lamp,c.lamp],['Cave',2*c.cave,c.cave],['Clay pot',2*c.pot,c.pot],['Desert lamp',6*c.dunesun,c.dunesun],['Cactus',2*c.cactus,c.cactus],['Burrow',2*c.burrow,c.burrow],['Tin sheet',2*c.tinsheet,c.tinsheet],['Compost',2*c.compostheap,c.compostheap],['Large pond',-2*c.lake,1],['Heater',4*(t.heat?.lv||0),1],['Cooler',-2*(t.cool?.lv||0),1]].filter(a=>a[1])
}
// Why the temperature is wrong, what to do about it, and where to do it: a supply, the packing tool or the thermometer itself.
function heatTip(t,c,off,k,p){
 let [lo,hi]=rangeOf(k,p),at=c.deg+'°C',spare=c.rock||c.lamp||c.dunesun||c.slab||c.cave||c.pot||c.cactus||c.burrow||c.tinsheet||c.compostheap;
 if(off>0&&t.sun&&!t.heat?.lv&&smallTanks().length<state.slots&&suitsMove(t,k,p))return {tip:'Too warm at '+at+'. The tank shelf is 6°C cooler. Move this tank back there.',item:'sunshelf'};
 if(off<0&&!t.sun&&!t.cool?.lv&&sunFree()>0&&suitsMove(t,k,p))return {tip:'Too cool at '+at+'. The Sun shelf is 6°C warmer. Move this tank there.',item:'sunshelf'};
 if(t.water)return off>0?{tip:'Too warm at '+at+'. '+(t.heat?.lv?'Turn the heater down':'A tank cooler will bring it down')+' to '+hi+'°C.',item:'climate'}:{tip:'Too cold at '+at+'. '+(t.cool?.lv?'Turn the cooler down':'A tank heater will bring it up')+' to '+lo+'°C.',item:'climate'};
 if(off>0)return t.heat?.lv?{tip:'Too warm at '+at+'. Turn the heater down to reach '+hi+'°C.',item:'climate'}:spare?{tip:'Too warm at '+at+'. Pack a rock or a lamp, or use a cooler, to reach '+hi+'°C.',item:'pack'}:c.deg-hi<=2&&c.gravel<4&&openAreas()>1?{tip:'Too warm at '+at+'. Spread four tiles of gravel to take off 2°C.',item:'gravel'}:{tip:'Too warm at '+at+'. A tank cooler will bring it down to '+hi+'°C.',item:'climate'};
 if(t.cool?.lv)return {tip:'Too cold at '+at+'. Turn the cooler down to reach '+lo+'°C.',item:'climate'};
 return {tip:'Too cool at '+at+'. Add rocks, a lamp or a tank heater to reach '+lo+'°C.',item:lo-c.deg>4?'lamp':'rock'}
}
const needsHeat=k=>tempRange[k][0]>20,needsCool=k=>tempRange[k][1]<=20;
// The thermometer arrives with the fourth species, or sooner if somebody already needs it.
function thermoOpen(t=tank()){
 if(state.temps===2||state.known.length>3||t?.heat||t?.cool)return true;
 let p=t&&(t.pet||moving(t));return !!p&&(needsHeat(p.kind)||needsCool(p.kind)||tempOff(p.kind,stats(t),p)>0)
}
// A desert lamp goes out at night, and the tank cools down just as a real desert does. It is only to look at: everybody under one is used to it, so nothing else counts it.
const NIGHTCOOL=8,nightCool=t=>!t.water&&!dunesunLit()&&t.cells.some(a=>a.o==='dunesun')?NIGHTCOOL:0,feltDeg=(t,c=stats(t))=>c.deg-nightCool(t);
function openTemp(){if(!tank())return;state.temps=2;show('climate');save()}
// Asked many times for every picture, so the row of zeros is made only once.
let noItems=null;
function stats(t){
 if(noItems?.n!==materials.length)noItems={n:materials.length,row:Object.fromEntries(materials.map(k=>[k,0]))};
 let c={moist:0,warm:t.sun?2+SUNPOINTS:2,light:2,green:0,cover:0,wet:0,pool:0,damp:0,mud:0,humus:0,...noItems.row};
 for(let a of t.cells){
 if(a.fed>t.last)c.green++;if(a.o)c[a.o]++;if(a.o==='lily')c.flower++;if(a.g)c[a.g]++;
 if(furnishings[a.o])for(let [stat,n] of Object.entries(furnishings[a.o][2]))c[stat]+=n;
 if(a.w){c.wet++;if(a.o==='pond'){if(a.w>=6)c.pool++}else if(a.o==='dish')c.moist++;else if(loamy(a)){c.damp++;if(a.w>1)c.mud++;else if(a.o==='leaves')c.humus++}}
 }
 c.soil+=c.coir;c.moist+=floor(c.damp/2)+c.pool*3+c.moss+c.humus;c.cover+=floor(c.bark/3)+c.leaves*2+c.log*3+c.twigs+c.rock;c.green+=c.grass*2+c.flower+c.lily+c.moss;c.warm+=c.lamp*3+c.rock+(c.sand>=4?1:0)-(c.gravel>=4?1:0);c.light+=2*c.lamp;c.big=large(t)?1:0;c.lake=touching(t).length?1:0;c.warm-=c.lake;c.warm+=2*(t.heat?.lv||0)-(t.cool?.lv||0);
 // Water takes its warmth from the room and the machines, never from a rock or a lamp in it.
 c.water=t.water?1:0;c.sea=t.water&&t.salt?1:0;if(c.water)Object.assign(c,{wet:1,moist:0,pool:0,lake:0,damp:0,mud:0,light:max(0,c.light),clean:100-round(t.soiling||0),warm:(t.sun?2+SUNPOINTS:2)-1+2*(t.heat?.lv||0)-(t.cool?.lv||0)});
 c.deg=degrees(c.warm);if(t.life)c.ease=easing(t);return c
}
// How warm a tank is, small enough for the shelf: blue when too cold for its critter, red when too warm.
function tempTag(t,x,y){
 if(!thermoOpen(t))return;
 let c=stats(t),p=t.pet||moving(t),off=p?tempOff(p.kind,c,p):0,s=feltDeg(t,c)+'°',w=tw(s)+12;
 frame(x,y,w,12,off<0?'#dff0f2':off?'#ffe1d2':'w',off<0?'s':off?'r':'d','w',2);
 let v=y+2,ink=off<0?'s':off?'r':'j';rect(x+4,v,3,5,'c');rect(x+5,v+1,1,2,'w');rect(x+5,v+3,1,3,ink);rect(x+3,v+4,5,4,'c');rect(x+4,v+5,3,2,ink);txt(s,x+10,y+3,off>0?'r':off?'z':'b','left')
}
// Helpers sit on the glass, clear of every tile. The crew patrols the front edge.
// Scale, tube and bulb, with a green band beside the tube for the range somebody lives in.
function thermometer(x,y,h,deg,range,u=1){
 let top=y+4*u,tall=h-12*u,at=d=>round(top+tall*(1-clamp((d-6)/36,0,1))),off=range?deg<range[0]?-1:deg>range[1]?1:0:0,ink=off<0?'s':off>0&&sin(T*6)>0?'o':'r';
 frame(x-5*u,y,10*u+1,h,'w','d','w',2);
 if(range){let a=at(range[1]),b=at(range[0]);rect(x-3*u,a,u,b-a+1,'l')}
 for(let d=6;d<=42;d+=6)rect(x+2*u,at(d),d%12?u:2*u,1,'B');
 rect(x-u,top-1,2*u+1,tall+2,'k');rect(x-u+1,top,2*u-1,tall+2,'D');
 let v=at(deg);rect(x-u+1,v,2*u-1,top+tall-v+2,ink);oval(x,y+h-6*u,2*u,2*u,'k');oval(x,y+h-6*u,2*u-1,2*u-1,ink);dot(x-1,y+h-6*u-1,'w')
}
function climateArt(t,c){
 if(game||watching)return;
 let tap=!tool,p=t.pet||moving(t);
 if(thermoOpen(t)){
 let x=X+86,y=Y-48,off=p&&tempOff(p.kind,c,p);{let q=nightCool(t);thermometer(x,y,58,c.deg-q,p&&rangeOf(p.kind,p).map(d=>d-q))}
 if(tap){if(state.temps===1)callMark(x-3,y-13,'New');else if(off&&t.pet)callMark(x,y-13);hit('Thermometer',x-11,y-8,22,70,openTemp);hits.at(-1).label='Thermometer. '+feltDeg(t,c)+'°C'}
 }
 let k=t.heat&&(t.heat.lv||!t.cool?.lv)?'heat':t.cool?'cool':'';if(!k)return;
 let x=X-91,y=Y-48,lv=t[k].lv,heat=k==='heat';
 frame(x,y,11,40,heat?'A':'w','k',heat?'B':'x',2);
 for(let i=0;i<4;i++){let v=y+5+i*5;rect(x+3,v,5,3,lv?heat?sin(T*3+i)>-.2?'o':'r':sin(T*3+i)>-.2?'q':'s':heat?'k':'D')}
 for(let i=0;i<3;i++)rect(x+3+i*2,y+32,1,3,i<lv?heat?'g':'z':heat?'b':'C');
 if(lv&&!tool)for(let i=0;i<3+lv*2;i++){let f=(T*(.18+i%3*.05)+i*.31)%1,u=X-76+i*13%28;alpha(.5*(1-f),()=>heat?rect(u+round(sin(T*3+i+f*5)*2),Y+18-f*52,1,4,'g'):rect(u+f*16,Y-34+f*46,2,2,'w'))}
 if(tap)hit(climateInfo[k][0],x-2,y-3,17,46,openTemp)
}
function climateView(){
 let t=tank();if(!t)return dismiss();
 let c=stats(t),cold=nightCool(t),y=modalBox(337,bayName()+' temperature'),x=X-85,p=t.pet||moving(t),off=p?tempOff(p.kind,c,p):0,who=p&&(p.name||(t.pet?p.kind:'Your '+lowName(p.kind)));
 frame(x,y,170,130,'w','d','g');thermometer(x+24,y+7,116,c.deg-cold,p&&rangeOf(p.kind,p).map(d=>d-cold),2);
 txt(c.deg-cold+'°C',x+52,y+8,off<0?'s':off?'r':'j','left',2);
 txt(!p?'Nobody lives here yet':(p.name?fitName(who,60):off?'':'It')+(!p.name&&off?off<0?'Needs more heat':'Needs it cooler':!t.pet?off<0?' needs heat':off?' needs it cooler':' will like this':off<0?' is too cold':off?' is too warm':' feels fine'),x+52,y+27,off?'r':'j','left');
 if(p)txt(cold?'Used to cool nights':p.kind+'  '+rangeText(p.kind,p).replace(' or more','+'),x+52,y+39,'c','left');
 let parts=heatParts(t,c),room=off?4:6;if(cold)parts.push(['Night, lamp off',-cold,1]);
 if(parts.length>room){parts=[parts[0],...parts.slice(1).sort((a,b)=>abs(b[1])-abs(a[1]))];parts=[...parts.slice(0,room-1),['Other items',parts.slice(room-1).reduce((n,a)=>n+a[1],0),1]]}
rect(x+52,y+50,110,1,'p');
 parts.forEach(([name,d,n],i)=>{txt(name+(n>1?'  ×'+n:''),x+52,y+54+i*10,'b','left');txt((i&&d>0?'+':'')+d+'°',x+162,y+54+i*10,d<0?'s':'c','right')});
 if(off)textBlock(heatTip(t,c,off,p.kind,p).tip.replace(/^[^.]*\. /,''),x+52,y+96,113,'b','left',9);
 else if(c.dunesun)txt(cold?'Warm again in the morning':NIGHTCOOL+'°C cooler at night',x+52,y+118,'s','left');
 else if(p?.mind||p?.feeds){let q=preferences(p);txt('Likes '+degrees(q.lo)+'-'+degrees(q.hi)+'°C best',x+52,y+118,c.warm>=q.lo&&c.warm<=q.hi?'j':'c','left')}
 keys(climateInfo).forEach((k,i)=>{
 let [name,icon,cost,desc]=climateInfo[k],a=t[k],v=y+133+i*65,from=!a&&state.tanks.find(b=>b!==t&&b[k]);
 frame(x,v,170,63,a?'#e8f4c8':'w',a?'j':'d',a?'m':'g');box(x+5,v+5,26,26,'c');box(x+6,v+6,24,24,'u');spr(icon,x+18,v+18);
 txt(name,x+37,v+5,'j','left');if(a)txt(a.lv?'On':'Off',x+164,v+5,a.lv?'j':'c','right');textBlock(desc,x+37,v+15,128,'b','left',9);
 if(a)for(let lv=0;lv<4;lv++){btn(lv?climateStep(k,lv):'Off',x+5+lv*40,v+35,39,24,()=>{setClimate(t,k,lv);fx('tap')},a.lv===lv?'green':'gold');hits.at(-1).label=name+' '+(lv?climateStep(k,lv):'off')}
 else{
 btn('Buy',x+5,v+35,from?74:160,24,()=>buyClimate(t,k),state.coins>=cost?'green':'off','',cost);hits.at(-1).label='Buy '+name;
 if(from){btn('Move from '+bayName(state.tanks.indexOf(from)).toLowerCase(),x+80,v+35,85,24,()=>moveClimate(from,t,k),'gold');hits.at(-1).label='Move '+name}
 }
 });
  if(!large(t)&&(t.sun||state.sunny||sunRoomOpen()||p&&needsHeat(p.kind))){btn('Status',x,y+265,54,27,()=>show('stats'),'gold');hits.at(-1).label='Tank status';btn('Sun shelf',x+57,y+265,58,27,openSun,'gold');btn('Done',x+118,y+265,52,27,dismiss)}
 else{btn('Tank status',x,y+265,84,27,()=>show('stats'),'gold');btn('Done',X+1,y+265,84,27,dismiss)}
}
