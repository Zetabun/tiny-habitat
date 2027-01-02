// Each species' habits, where it goes, and how it answers a tap.
// Profiles drive navigation, temperament, observations, play and sound. Future residents inherit the same controller.
const profiles={
 Woodlouse:{home:['leaves','twigs','log'],pace:5,mode:'walk',acts:['Under cover','Rolled up'],game:'Leaf shuffle',style:'memory',token:'leaf'},
 Snail:{nocturnal:true,home:['leaves','moss'],pace:9,mode:'slide',acts:['Glass climb','In its shell'],game:'Snail trail',style:'path',token:'drop'},
 Cricket:{home:['grass'],pace:3.5,mode:'hop',acts:['Chirping','Quick escape'],game:'Grass hops',style:'jump',token:'grass'},
 Ladybird:{home:['flower','lily','grass'],pace:4,mode:'fly',acts:['Flower stop','Wings open'],game:'Flower flight',style:'sequence',token:'flower'},
 Frog:{home:['pond','moss','rock','log'],pace:4,mode:'hop',acts:['Fly catch','Pond splash'],game:'Fly catcher',style:'catch',token:'bug'},
 'Sand lizard':{home:['rock','sand','lamp'],pace:5.5,mode:'dash',acts:['Basking','Investigating'],game:'Sun seeker',style:'sun',token:'sun'},
 Butterfly:{home:['flower','lily','clover'],pace:4.5,mode:'fly',acts:['Sipping nectar','Fluttering'],game:'Nectar trail',style:'sequence',token:'flower'},
 Hedgehog:{nocturnal:true,home:['leaves','log','stump'],pace:5,mode:'walk',acts:['Sniffing about','Curled up'],game:'Beetle hunt',style:'memory',token:'leaf'},
 Newt:{home:['pond','reeds','moss'],haunt:'pond',pace:6.5,mode:'walk',acts:['Crest display','Pond paddle'],game:'Ripple trail',style:'path',token:'drop'},
 Firefly:{nocturnal:true,home:['reeds','moss','lily'],pace:5,mode:'fly',acts:['Signal flash','Night flight'],game:'Light signals',style:'sequence',token:'glow'},
 'Field mouse':{home:['seeds','grass','log'],haunt:'seeds',pace:3.5,mode:'dash',acts:['Stashing seeds','Washing whiskers'],game:'Seed stash',style:'memory',token:'seeds'},
 Toad:{nocturnal:true,home:['log','pond','leaves','moss'],haunt:'pond',pace:7,mode:'walk',acts:['Evening soak','Puffing up'],game:'Toad crossing',style:'jump',token:'drop'},
 Spider:{nocturnal:true,home:['branch','twigs','heather'],haunt:'branch',pace:6,mode:'walk',acts:['Spinning a web','Dancing'],game:'Web weaver',style:'path',token:'web'},
 Gecko:{home:['slab','branch','burrow'],haunt:'branch',pace:4.5,mode:'dash',acts:['Climbing glass','Licking its eye'],game:'Moth snap',style:'catch',token:'moth'},
 'Hermit crab':{home:['shell','driftwood','sand'],haunt:'shell',pace:6,mode:'walk',acts:['Trying a shell','Tucked in'],game:'Shell shuffle',style:'memory',token:'shell'},
 Scorpion:{nocturnal:true,home:['rock','driftwood','slab'],haunt:'rock',pace:5.5,mode:'dash',acts:['Glowing','Tail up'],game:'Moon watch',style:'sun',token:'moon'},
 Axolotl:{nocturnal:true,home:['pond'],haunt:'pond',pace:7,mode:'slide',acts:['Gill wave','Gulp of air'],game:'Worm wriggle',style:'catch',token:'worm'},
 Earthworm:{nocturnal:true,home:['leaves','moss','soil'],haunt:'leaves',pace:9,mode:'slide',acts:['Making a cast','Down its burrow'],game:'Worm charming',style:'sequence',token:'drop'},
 'Moss sprite':{home:['moss','log','shroom'],haunt:'moss',pace:5,mode:'walk',acts:['Growing flowers','Singing'],game:'Hide and seek',style:'memory',token:'leaf'},
 'Ember drake':{nocturnal:true,home:['rock','slab','sand'],haunt:'rock',pace:6,mode:'dash',acts:['Breathing fire','Curled up warm'],game:'Spark chase',style:'catch',token:'flame'},
 Stickleback:{home:['pondweed','crowfoot'],haunt:'pondweed',pace:5.5,mode:'swim',acts:['Zigzag dance','Watching you'],game:'Weed weave',style:'path',token:'drop'},
 Minnow:{home:['crowfoot','pondweed','duckweed'],haunt:'crowfoot',pace:3.6,mode:'swim',acts:['Flashing its side','Tasting the water'],game:'Fly snap',style:'catch',token:'blueFly'},
 Bullhead:{nocturnal:true,home:['riverstones','cobbles','rock'],haunt:'riverstones',pace:7.5,mode:'rest',acts:['Big yawn','Settling into the gravel'],game:'Stone turn',style:'memory',token:'riverstones'},
 Perch:{home:['driftwood','pondweed','crowfoot'],haunt:'driftwood',pace:4.8,mode:'swim',acts:['Raising its spiny fin','Hiding behind its stripes'],game:'Shrimp dash',style:'catch',token:'larva'},
 'Crucian carp':{home:['pondweed','duckweed','crowfoot'],haunt:'pondweed',pace:7,mode:'swim',acts:['Sifting the sand','Resting in the weed'],game:'Lily steps',style:'sequence',token:'lily'},
 'Arctic char':{home:['cobbles','rock','slab'],haunt:'cobbles',pace:4.4,mode:'swim',acts:['Gliding over the stones','Showing its red belly'],game:'Cold current',style:'path',token:'drop'},
 Eel:{nocturnal:true,home:['riverstones','driftwood','cave','pot'],haunt:'riverstones',pace:7,mode:'rest',acts:['Peeping out','Rippling along'],game:'Moon tide',style:'sun',token:'moon'},
 // The rock pool. A crab scuttles, an anemone hardly ever moves, and a shanny darts from ledge to ledge.
 'Shore crab':{home:['wrack','sealettuce','seashelf','rock'],haunt:'wrack',pace:6.5,mode:'rest',acts:['Raising its claws','Blowing bubbles'],game:'Claw snap',style:'catch',token:'mussels'},
 'Beadlet anemone':{home:['rock','seashelf','barnacles'],haunt:'rock',pace:9,mode:'rest',acts:['Waving its tentacles','Closing up tight'],game:'Drift dinner',style:'catch',token:'shrimp'},
 Shanny:{home:['seashelf','rock','barnacles'],haunt:'seashelf',pace:7,mode:'rest',acts:['Propped on its fins','Looking about'],game:'Ledge dash',style:'path',token:'seashelf'},
 Starfish:{home:['mussels','barnacles','rock'],haunt:'mussels',pace:13,mode:'rest',acts:['Curling an arm','Feeling its way'],game:'Star steps',style:'memory',token:'mussels'},
 Lumpsucker:{home:['rock','kelp','seashelf'],haunt:'rock',pace:8,mode:'rest',acts:['Holding on tight','Puffing its cheeks'],game:'Hold tight',style:'sequence',token:'rock'},
 Seahorse:{home:['rope','wrack','kelp','dulse','sealettuce'],haunt:'rope',pace:9,mode:'swim',acts:['Bowing its head','Swaying with the weed'],game:'Shrimp sip',style:'catch',token:'shrimp'},
 'Stag beetle':{nocturnal:true,home:['rotlog','leaves','log'],haunt:'rotlog',pace:7,mode:'walk',acts:['Jaws up','Taking off'],game:'Sap hunt',style:'memory',token:'rotlog'},
 'Hazel dormouse':{nocturnal:true,home:['hazel','honeysuckle','branch'],haunt:'hazel',pace:4.5,mode:'dash',acts:['Climbing the hazel','Sniffing a flower'],game:'Nut run',style:'path',token:'hazelnut'},
 'Slow worm':{home:['tinsheet','compostheap','leaves'],haunt:'tinsheet',pace:7,mode:'slide',acts:['Nosing into the earth','Tasting the air'],game:'Warm spell',style:'sun',token:'tinsheet'},
 'Leopard slug':{nocturnal:true,home:['shelffungi','rotlog','leaves'],haunt:'shelffungi',pace:9,mode:'slide',acts:['Stretching out','Nibbling fungi'],game:'Silver trail',style:'path',token:'drop'},
 'Dart frog':{home:['bromeliad','moss','leaves'],haunt:'bromeliad',pace:4.5,mode:'hop',acts:['Showing its colours','Sitting in a pool'],game:'Tadpole taxi',style:'path',token:'drop'},
 'Leaf insect':{nocturnal:true,home:['guava','berry','frond'],haunt:'guava',pace:9,mode:'walk',acts:['Being a leaf','Nibbling an edge'],game:'Spot the leaf',style:'memory',token:'leaf'},
 Chameleon:{home:['liana','orchid','branch'],haunt:'liana',pace:8,mode:'walk',acts:['Changing colour','Looking two ways'],game:'Quick tongue',style:'catch',token:'bug'},
 'Giant millipede':{nocturnal:true,home:['leaves','rotlog','log'],haunt:'leaves',pace:8.5,mode:'slide',acts:['A wave of legs','Nosing about'],game:'Left right left',style:'sequence',token:'leaf'},
 'Bearded dragon':{home:['rock','sandledge','aloe'],haunt:'rock',pace:7.5,mode:'dash',acts:['Puffing its beard','Soaking up warmth'],game:'Warm-up time',style:'sun',token:'rock'},
 Jerboa:{nocturnal:true,home:['saltbush','sandledge','marigold'],haunt:'saltbush',pace:4,mode:'hop',acts:['Washing its ears','A giant leap'],game:'Moonlit hops',style:'path',token:'saltbush'},
 'Desert beetle':{home:['sandledge','rock','saltbush'],haunt:'sandledge',pace:8,mode:'walk',acts:['Polishing its coat','Feeling the way'],game:'Under which rock',style:'memory',token:'rock'},
 Tortoise:{home:['marigold','saltbush','sandledge'],haunt:'marigold',pace:9.5,mode:'walk',acts:['Munching a flower','Stretching its neck'],game:'Flower by flower',style:'sequence',token:'marigold'}
};
const traits={
 Timid:[.84,'Hides when the glass is tapped.'],
 Curious:[1.12,'Investigates taps on the glass.'],
 Lazy:[.65,'Takes long rests near shelter.'],
 Playful:[1.24,'Bounces over to say hello.'],
 Adventurous:[1.08,'Roams further from shelter.']
};
const profileOf=k=>profiles[k]||{home:['log','moss'],pace:5,mode:'walk',acts:['Resting','Exploring'],game:'Trail',style:'path',token:'leaf'};
function personality(p){
 if(!Object.prototype.hasOwnProperty.call(traits,p.trait))p.trait=keys(traits)[floor(Math.random()*keys(traits).length)];
 p.bond??=min(60,(p.daysPlayed||0)*6+floor((p.feeds||0)/2));p.seed??=floor(Math.random()*10000);
 p.gender??=(p.seed>>4)&1?'Female':'Male';
 return p
}
let reaction=null;
function tapGlass(t,x,y){
 let A=area(t);
 let p=t.pet;if(!p||sleepAt(p,now()))return;
 finger=null;let m=motion(t,false),trusted=p.mind?.trust>=50||p.bond>=12||(p.trait==='Timid'&&p.bond>=8),away=!trusted&&(p.trait==='Timid'||(p.kind==='Cricket'&&p.trait==='Adventurous')),lazy=p.trait==='Lazy'&&!trusted;
 let trust=p.trait==='Timid'&&!trusted?min(1,max(p.bond/8,((p.mind?.trust||0)-8)/42)):0;
 if(trust){x=m.x+(x-m.x)*(1-trust*1.4);y=m.y+(y-m.y)*(1-trust*1.4)}
 reaction={p,x:m.x,y:m.y,at:T,u:clamp(lazy?m.x:away?2*m.x-x:x,A.l+12,A.l+A.w-12),v:clamp(lazy?m.y:away?2*m.y-y:y,A.top+26,A.top+A.h-17)};
 if(!away&&!lazy&&p.bond>=8)memory(t,0,now(),'You tapped the glass and I came closer. I recognise that friendly tap now.',p.nest);
 thought(p,now(),away?'That tap made me jump!':lazy?'I would rather rest a bit longer.':'Was that you at the glass?','heart',HR);dust(...onScreen([x,y]));fx('tap')
}
// A partner uses the same movement code through a view of its tank, and steps aside when both pick one spot.
function partnerView(t){return {...t,pet:t.mate,mate:null,host:t,apart:false}}
// The real tank behind any view of it.
const rootOf=t=>t.host?rootOf(t.host):t;
function beside(t,close){
 let A=area(t);
 let m=motion({...t,host:null},close);
 // A sleeper stays where it is. Whoever is up walks round it.
 if(t.mixed&&!isFish(t.pet.kind)&&sleepAt(t.pet,now())&&!sleepAt(t.host.pet,now()))return m;
 let a=motion({...t.host,mate:null},close);
 if(isFish(t.pet.kind)){
  // Two fish that pick one spot swim one above the other. On the bed they lie side by side.
  let low=!floats(t.pet),near=clamp(1.2-abs(m.x-a.x)/30,0,1)*clamp(1.3-abs(m.y-a.y)/20,0,1);
  if(low)m.x=round(clamp(m.x+near*26*(a.x>X?-1:1),A.l+14,A.l+A.w-14));else m.y=round(clamp(m.y+near*17*(a.y>Y-20?-1:1),poolRoof(t)+11,A.top+A.h-9));return m
 }
 let near=clamp(1.25-abs(m.x-a.x)/24,0,1)*clamp(1.4-abs(m.y-a.y)/14,0,1),down=a.y<A.top+A.h-30?1:-1;
 m.x=round(clamp(m.x+near*24*(a.x>X?-1:1),A.l+12,A.l+A.w-12));m.y=round(clamp(m.y+near*13*down,A.top+11,A.top+A.h-9));return m
}
function roam(t,close=true){
 if(t.host)return beside(t,close);
 if(isFish(t.pet.kind))return swim(t,close);
 let A=area(t),p=personality(t.pet),k=p.kind,pr=profileOf(k),seed=p.seed,phase=(T*traits[p.trait][0]*paceBias(p)+seed)/pr.pace,s=floor(phase),u=phase-s;
 let apart=!!(t.side||t.mixed),sleep=sleepAt(p,now())&&(!(actionUntil>now()&&t===tank())||apart&&napping(p)),roll=['Snail','Woodlouse','Hedgehog','Hermit crab'].includes(k),hops=pr.mode==='hop',flying=pr.mode==='fly';
 let responding=reaction?.p===p&&T-reaction.at<2.7&&!sleep;
 let prefs=sleep?['log','leaves','grass','moss','rock']:p.drink<25?['dish','pond']:pr.home;
 let goals=[];
 t.cells.forEach((a,i)=>{let rank=prefs.indexOf(a.o);if(rank<0)rank=prefs.indexOf(a.g);if(rank!==-1)goals.push({rank,i})});
 goals.sort((a,b)=>a.rank-b.rank);
 let pool=swimmer(p)&&poolOf(t);
 function dest(n){
 let sign=!sleep&&signPoint(t,p,n);if(sign)return sign;
 if(pool)return [pool.x+round(pool.u*sin(n*2.4+seed)),pool.y+round(pool.v*cos(n*3.8+seed)),'pond'];
 let water=!sleep&&p.drink<25?t.cells.findIndex((a,i)=>waterSource(t,i)):-1;
 // Some critters always return to one place, whatever their habits.
 let swim=pr.haunt&&!sleep&&p.food>=35&&n%3===0?t.cells.findIndex(a=>a.o===pr.haunt):-1;
 let stop=sleep?p.nest:water>=0?water:swim>=0?swim:memoryStop(t,p,n);
 if(isTile(stop))return residentPoint(t,stop);
 let range=p.trait==='Adventurous'||habitNo(p)===4?2:p.trait==='Lazy'?6:3;
 if(goals.length&&(sleep||n%range!==1)){
 let i=goals[sleep||n%2===0?0:(n+seed)%goals.length].i,[x,y]=tilePoint(i);
 if(t.cells[i].o==='pond'){x+=10;y+=7}
 return [x,y+1,t.cells[i].o]
 }
 return [X+round((A.w/2-25)*sin(n*2.4+seed)),Y+round((A.h/2-24)*cos(n*3.8+seed)),'']
 }
 let [x,y,from]=dest(sleep?0:s),[a,b,to]=dest(s+1);
 let q=sleep?0:min(1,u/(pr.mode==='slide'?.77:hops?.29:pr.mode==='dash'?.37:.56)),smooth=q*q*(3-2*q),
 lift=sleep?0:hops?sin(Math.PI*q)*16:flying?sin(Math.PI*q)*10:q<1?abs(sin(T*8)):0;
 x=clamp(x+(a-x)*smooth,A.l+12,A.l+A.w-12);y=clamp(y+(b-y)*smooth,A.top+11,A.top+A.h-9);
 let action=-1,sign=null;
 if(!sleep){
 if(['Snail','Gecko'].includes(k)&&s%3===1&&p.food>=35&&!(signTurn(s+1,p)&&(to==='sign'||signAnywhere(p)))){let f=sin(Math.PI*u);x+=((seed%2?A.l+11:A.l+A.w-11)-x)*f;y+=(A.top+24-y)*f;if(f>.78)action=0}
 else if(idOf(p)==='Tree frog'&&signTurn(s+1,p)&&canSign(p)){let f=min(1,sin(Math.PI*u)*1.25);x+=((seed%2?A.l+16:A.l+A.w-16)-x)*f;y+=(A.top+17-y)*f;if(f===1){action=2;sign=clamp((u-.3)/.4,0,1)}}
 else if(k==='Frog'&&to==='pond'&&u>.29&&u<.57)action=1;
 else if(flying&&q>0&&q<1)action=1;
 else if(q===1&&(!flying||(k==='Firefly'?['reeds','moss','lily']:['flower','lily']).includes(to))&&(k!=='Woodlouse'||['log','twigs','leaves'].includes(to))&&(k!=='Sand lizard'||['lamp','sand','rock'].includes(to))&&(!['Field mouse','Toad','Spider','Hermit crab','Scorpion','Moss sprite','Ember drake','Stag beetle','Hazel dormouse','Slow worm','Leopard slug','Dart frog','Leaf insect','Chameleon','Giant millipede','Bearded dragon','Jerboa','Desert beetle','Tortoise'].includes(k)||to===pr.haunt||k==='Ember drake'&&to==='slab')&&k!=='Gecko')action=0;
 if(k==='Hedgehog'&&q===1&&s%4===3)action=1;
 if(['Field mouse','Toad','Spider','Hermit crab','Scorpion','Earthworm','Moss sprite','Ember drake','Stag beetle','Hazel dormouse','Slow worm','Leopard slug','Dart frog','Leaf insect','Chameleon','Giant millipede','Bearded dragon','Jerboa','Desert beetle','Tortoise'].includes(k)&&q===1&&(s%4===3||action<0&&s%2))action=1;
 if(k==='Gecko'&&q===1&&(s%3!==1||p.food<35)&&(to===pr.haunt||s%4===3))action=1;
 if(k==='Newt'&&q===1&&to==='pond')action=1;
 if(k==='Axolotl')action=q===1?s%3===2?1:0:-1;
 if(q===1&&(to==='sign'||signTurn(s+1,p)&&signAnywhere(p))){let e=pr.mode==='slide'?.77:hops?.29:pr.mode==='dash'?.37:.56;action=2;sign=(u-e)/(1-e)}
 if(responding){
 sign=null;let f=T-reaction.at,m=min(1,f*2),r=min(1,(2.7-f)*2);
 let curled=roll&&f<({Timid:2.2-min(1,p.bond/8),Lazy:1.9,Playful:.38,Curious:.46,Adventurous:.8}[p.trait]??1)*(p.bond>=12?.5:1);
 if(roll)m=curled?0:clamp((f-.28)*.9,0,1);
 x=x*(1-r)+(reaction.x+(reaction.u-reaction.x)*m)*r;
 y=y*(1-r)+(reaction.y+(reaction.v-reaction.y)*m)*r;
 lift=curled?0:hops||p.trait==='Playful'?abs(sin(f*6))*8*r:0;
 if(k!=='Frog')action=roll&&!curled?-1:1;else action=-1;
 if(!curled&&p.bond>=32&&f>.8){lift+=abs(sin((f-.8)*5))*10*r}
 }
 }
 if(close&&!(apart&&sleep)&&(game?.mode==='feed'||actionUntil>now()||tool==='drink')){
 let [mx,my]=game?.mode!=='feed'&&actionUntil>now()&&petAction==='food'&&isTile(p.meals?.at(-1))?residentPoint(t,p.meals.at(-1)):[X,Y+12];
 return {x:mx,y:my,lift:0,flip:false,sleep:false,action:-1}
 }
 let meal=dining(t,p);
 if(meal&&!sleep&&!responding&&!tool&&!game){
 let [u,v]=residentPoint(t,meal.i),q=min(1,meal.dt/650,(5200-meal.dt)/850);
 return {x:round(x+(u-x)*q),y:round(y+(v-y)*q),lift:abs(sin(T*6))*2,sleep:false,flip:x>u,action:-1,dining:meal}
 }
 return roleMotion(t,attention(t,{x:round(x),y:round(y),lift,sleep,flip:a<x,action,u,responding,...(sign!=null&&{sign})}))
}
// Per-resident memories use tile indices, independent of window size and tank position.
const isTile=i=>Number.isInteger(i)&&i>=0&&i<LARGE;
function den(t,p){
 let pr=profileOf(p.kind),choices=[...dens.filter(k=>!homeList.includes(k)),'log','leaves','twigs','grass','moss','rock',...pr.home];
 let spots=[],bed=preferences(p).bed;
 for(let [i,a] of t.cells.entries()){
 let k=a.o||a.g;
 // Castles and the like come last. A longer list here would change where critters already sleep.
 if(!choices.includes(k)&&!homeList.includes(k)||a.ref!=null)continue;
 let score=(k===bed?200:dens.includes(k)?18:0)+(choices.includes(k)?choices.length-choices.indexOf(k):1)+(pr.home.includes(k)?7:0)+((i+11)*(p.seed+9)%17)*.35;
 spots.push({i,score})
 }
 if(spots.some(s=>s.i===p.nest)&&(t.cells[p.nest]?.o===bed||!spots.some(s=>s.score>=50)))return p.nest;
 spots.sort((a,b)=>b.score-a.score);
 let i=spots[0]?.i??(18+p.seed%28);
 if(i!==p.nest){p.nest=i;p.restHours=0}
 return i
}
function routine(t,p){
 personality(p);innerLife(p);p.meals??=[];p.restHours??=0;p.visits??=0;den(t,p)
}
function favourite(p){
 let counts=new Map(),best=-1,n=0;
 for(let i of p.meals||[]){let prev=counts.get(i)||0;counts.delete(i);counts.set(i,prev+1)}
 for(let [i,count] of counts)if(count>=n){n=count;best=i}
 return best
}
function mealAt(t,p,i,n=now()){
 p.meals??=[];if(!isTile(i)){let a=motion(t,false);i=tileAt(a.x,a.y)}
 if(!isTile(i))i=p.nest??35;
 teachTime(p,n);placeMemory(t,p,i,n,'sharing meals');
 p.meals.push(i);p.meals=p.meals.slice(-8);p.lastMeal=n;
 if(p.meals.filter(j=>j===i).length>=3)memory(t,1,n,'Three meals at '+tileName(t,i)+'. I always look here first when I smell food.',i)
}
function tileName(t,i){
 if(!t.cells[i])return 'Still learning';
 let a=cell(t,i),k=a.o||a.g,what=({soil:'Soil',sand:'Sand',pond:'Pond',dish:'Dish',grass:'Grass',leaves:'Leaves',lamp:'Lamp',lily:'Lily'})[k]||stock[k]?.[0]||(t.water?bedTile(i)?'River bed':'Water':'Floor');
 return what+' '+tileRef(t,i)
}
function paceBias(p){
 let d=new Date(now()),early=profileOf(p.kind).nocturnal?d.getHours()>=21:d.getHours()>=9&&d.getHours()<12;
 return habitNo(p)===0&&early?1.25:habitNo(p)===1?.88:1
}
// A habit comes from the seed, unless a parent taught it another.
function habitNo(p){return p.learnt??p.seed%5}
function habitOf(p){
 return ['Early explorer','Long rests','Patrols the edges','Visits the plants','Wanders widely'][habitNo(p)]
}
function residentPoint(t,i){
 let A=area(t);
 let [x,y]=tilePoint(i);if(t.cells[i]?.o==='pond'){x+=10;y+=7}
 return [clamp(x,A.l+12,A.l+A.w-12),clamp(y+1,A.top+11,A.top+A.h-9),t.cells[i]?.o||t.cells[i]?.g||'']
}
function memoryStop(t,p,n,stamp=now()){
 let i=p.nest,spot=favourite(p);
 if(p.food<35){
 let ripe=foodTile(t,p);if(ripe>=0)return ripe;
 if(isTile(spot)&&n%3!==1)return spot;
 let food=t.cells.flatMap((c,j)=>source(t,c)?[j]:[]);
 return food.length?food[(p.seed+n)%food.length]:(p.seed+13*n)%t.cells.length
 }
 if(isTile(spot)&&usualHour(p)===new Date(stamp).getHours()&&n%2===0)return spot;
 let a=attached(p);
 if(a&&t.cells[a.i]?.o===a.k&&n%(p.trait==='Lazy'?3:p.trait==='Adventurous'?7:5)===1)return a.i;
 if(n%6===0||p.restHours>8&&n%5===2)return i;
 if(isTile(spot)&&(p.meals.length>=3?n%4===1:n%7===1))return spot;
 let habit=habitNo(p);
 if(habit===1&&n%3!==2)return i;
 if(habit===2&&n%3===1)return (large(t)?[tileId(-2,3),tileId(3,-1),tileId(9,1),tileId(6,8),tileId(-1,7),tileId(9,6),tileId(1,8),tileId(-2,0)]:[8,4,23,61,48,39,59,16])[(n+p.seed)%8];
 if(habit===3&&n%3===2){
 let plants=t.cells.flatMap((c,j)=>['lily','flower','grass','moss'].includes(c.o)?[j]:[]);
 if(plants.length)return plants[(p.seed+n)%plants.length]
 }
 return -1
}
let finger=null,investigation=null;
function followFinger(t,x,y){
 if(!t?.pet)return;
 [x,y]=inTank([x,y]);let A=area(t),p=t.pet;
 if(!p||rooted(p)||p.trait!=='Curious'||sleepAt(p,now())||game||tool||panel||scene!=='home'||tileAt(x,y)<0)return;
 let a=finger?.p===p&&finger.at===T?finger:motion(t,false);
 finger={p,x:a.x,y:a.y,at:T,u:clamp(x,A.l+14,A.l+A.w-14),v:clamp(y,A.top+15,A.top+A.h-12)};
 reaction=null
}
function inspectNew(t,i){
 let p=t.pet;if(!p)return;
 den(t,p);if(!t.cells[i]?.o||sleepAt(p,now()))return;
 investigation={p,i,obj:t.cells[i].o,at:null}
}
function attention(t,m){
 let p=t.pet,look=finger?.p===p&&T-finger.at<2?finger:null;
 let j=investigation?.p===p?investigation:null;
 if(m.sleep||m.responding||tool||game)return m;
 if(j&&t.cells[j.i]&&j.obj===t.cells[j.i].o&&!look){
 if(j.at==null&&!panel&&scene==='home'&&t===tank()){j.at=T;thought(p,now(),'I went to look at '+tileName(t,j.i)+'.','leaf',300000)}
 if(j.at!=null&&T-j.at<6){
 let [x,y]=residentPoint(t,j.i),f=T-j.at,r=min(1,f/(p.trait==='Timid'?2.1:.95),(6-f)/1.1);
 m.x=round(m.x*(1-r)+(x+sin(f*3)*4)*r);m.y=round(m.y*(1-r)+(y+4+cos(f*3)*2)*r);
 m.action=-1;m.inspect=true;m.lift=0;return m
 }
 }
 if(look){
 let dt=T-look.at,q=1-Math.exp(-dt*6.5),r=min(1,(2-dt)*1.8);
 m.x=round(m.x*(1-r)+(look.x+(look.u-look.x)*q)*r);
 m.y=round(m.y*(1-r)+(look.y+(look.v-look.y)*q)*r);
 m.lift*=1-r;m.flip=look.u<m.x;m.action=-1;m.following=true;return m
 }
 let loop=(T+p.seed)%53;
 if(loop<3.2&&min(p.food,p.drink,p.fun,p.health)>=70&&comfort(t)>=70){
 m.joy=loop;m.lift+=abs(sin(loop*Math.PI/3.2*3))*9;m.action=-1
 }
 return m
}
function happyDisplay(m,x,z,k){
 if(m.joy==null)return;
 let a=m.joy/3.2;
 for(let j=0;j<5;j++){
 let b=j*1.257+a*4,d=sin(a*Math.PI)*24,u=x+d*cos(b),v=z+d*sin(b)*.69;
 if(j===0||j===3)spr('heart',u,v);
 else{rect(u-2,v,5,1,'w');rect(u,v-2,1,5,'g')}
 }
 if(k==='Ladybird'||k==='Cricket')for(let d of [-1,1])alpha(.7,()=>oval(x+d*9,z-5,4,2+round(abs(sin(a*60))*4),'x'))
}
function ageText(p,n=now()){
 let days=max(0,floor(((p.held??n)-p.born)/DAY))+(p.aged||0);return days+(days===1?' day old':' days old')
}
function elapsedText(ms){
 let m=max(0,floor(ms/60000));return m<1?'Just now':m<60?m+' min':m<1440?floor(m/60)+'h '+m%60+'m':floor(m/1440)+'d '+floor(m/60)%24+'h'
}
function doing(t,p){
 let m=motion(t,false);
 if(m.sleep)return m.under?'Asleep below':'Sleeping';if(m.dining)return m.dining.drink?'Drinking':'Foraging';
 if(m.following)return 'Following you';
 if(m.inspect)return 'Investigating';
 if(m.responding)return 'At the glass';
 if(m.greeting)return 'Together';
 if(m.visit)return m.visit.act;
 if(m.role!=null)return periods(p)[m.role];
 if(m.joy!=null)return 'Celebrating';
 if(m.inside!=null)return 'Hiding in the '+hideouts[t.cells[m.inside].o].say;
 if(m.toy!=null)return 'Playing with '+toys[t.cells[m.toy].o];
 if(p.food<35)return 'Seeking food';
 if(p.drink<25)return 'Seeking water';
 if(m.action>=0)return actName(p,m.action);
 return m.wet&&isFish(p.kind)?'Swimming':m.lift>2?'On the move':'Exploring'
}
let marker=null;
function spotMarker(t){
 if(!marker||marker.p!==t.pet||T-marker.start>5)return;
 let [x,y]=tilePoint(marker.index),r=11+round(2*sin(T*5));
 for(let dx of [-1,1])for(let dy of [-1,1]){
 let u=x+dx*r,v=y+dy*(r-2);
 for(let s of [3,1]){
 let ink=s===3?'k':'g',d=s===3?-1:0;
 line(u+d,v+d,u+d-6*dx,v+d,ink,s);line(u+d,v+d,u+d,v+d-5*dy,ink,s)
 }}
 spr(marker.key==='Food spot'?'food':'leaf',x,y-16+sin(T*5)*2)
}
