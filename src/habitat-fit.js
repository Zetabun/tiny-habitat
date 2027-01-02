// How well a home suits a critter, what it needs, and advice.
// Walks through the habitat of the critter waiting in the carrier, one step at a time.
function homeStep(t,c,p,get){
 let k=p.kind,own=p.name||'your '+lowName(k),who=own[0].toUpperCase()+own.slice(1),floorTiles=t.cells.filter(a=>loamy(a)&&!a.w&&a.ref==null).length,plot=t.cells.some(a=>loamy(a)&&!a.o&&a.ref==null);
 if(eggFits(t,k))return ['This home is ready for '+own+'! Tap here to move it in.',()=>openCritter(p,1)];
 if(isFish(k)!==!!t.water)return [t.water?who+' needs a dry tank. Tap here to drain this one.':who+' lives under water. Tap here to turn this into a water tank.',openWaterTank];
 if(t.water&&isSea(k)!==!!t.salt)return [who+(t.salt?' needs fresh water. Tap here to change this tank back.':' needs seawater. Tap here to make some.'),openSeaTank];
 if(state.coins<6&&!t.ever)return ['Short of coins? Tap Refund build under Buy to try again for free.',()=>openShop(t.water?'gravel':'soil')];
 let ground=['Sand lizard','Gecko','Hermit crab','Scorpion','Ember drake','Bearded dragon','Jerboa','Desert beetle','Tortoise'].includes(k)?'sand':'soil';
 if(!c.soil&&!c.sand&&k!=='Axolotl'&&!t.water)return left(t,ground)?['Tap here, then drag '+ground+' onto the floor.',get(ground)]:['Tap Buy and pick '+ground+' for '+own+'. Each bag covers six tiles.',get(ground)];
 let list=eggNeeds(k,c).filter(([,n,goal,low])=>low?n>goal:n<goal),[label,n,goal,low]=list[0],more=goal-n,add=(item,text)=>[n||['Cover','Greenery'].includes(label)?text:text.replace(/(\d) more /,'$1 '),get(item)];
 if(low)return [label==='Light'?who+' likes it dim. Pack up a lamp or a lantern.':label==='Warmth'?heatTip(t,c,1,k).tip:who+' likes it dry. Pack wet items or wait for the soil to dry.',label==='Warmth'&&({gravel:get('gravel'),climate:openTemp,sunshelf:openSun})[heatTip(t,c,1,k).item]||(()=>{tool='pack'})];
 if(label==='Warmth'&&t.cool?.lv)return [heatTip(t,c,-1,k).tip,openTemp];
 if(label==='Warmth'&&heatTip(t,c,-1,k).item==='sunshelf')return [who+' needs '+goal+'°C. The Sun shelf is 6°C warmer. Tap here to move this tank.',openSun];
 if(label==='Moisture'){
 let bed=t.cells.some(a=>a.o==='leaves'&&loamy(a)),wetBed=t.cells.some(a=>a.o==='leaves'&&loamy(a)&&a.w),tiles=max(1,2*(goal-c.moist-(bed&&!wetBed?1:0))-c.damp%2);
 if(c.pond&&!c.pool)return add('water','Fill the pond with six pours of water.');
 if(bed&&!wetBed)return add('water',c.damp?'Good, it is getting damp! Now pour on the leaves themselves.':who+' likes it damp. Pour water on the leaves, then on the soil around them.');
 if(floorTiles<tiles)return add('soil','Lay more soil for '+own+', then water it.');
 return add('water','Nearly there! Water '+tiles+' more soil tile'+(tiles===1?'':'s')+' for '+own+'.')
 }
 return {
 Pondweed:()=>add('pondweed',who+' wants weed to hide in. Plant '+more+' more pondweed on the bed.'),'Water plants':()=>add('crowfoot',who+' likes plants that sway. Plant '+more+' more.'),Gravel:()=>add('gravel',who+' likes a stony bed. Lay '+more+' more gravel.'),
 Driftwood:()=>add('driftwood',who+' likes to wait beside sunken wood. Add some driftwood.'),'Floating plant':()=>add('duckweed',who+' likes some shade. Float duckweed on the water.'),Cobbles:()=>add('cobbles',who+' swims among cobbles. Add '+(more>1?'two.':'one more.')),
 'Den stones':()=>add('riverstones',who+' hides under stones. Add '+more+' more den stone'+(more===1?'':'s')+'.'),'Clean water':()=>['The water is too cloudy for '+own+'. Tap here to change some.',openWaterTank],
 Soil:()=>add('soil',k==='Stag beetle'?who+' needs deep soil. Lay '+more+' more tile'+(more===1?'':'s')+'.':who+' needs a patch of soil.'),Sand:()=>add('sand',t.water?who+' likes a sandy bed. Lay '+more+' more sand.':who+' needs dry sand to lie on.'),
 'Leaf litter':()=>add('leaves',who+' hides under leaf litter. Add '+(goal>1?more+' more pile'+(more===1?'':'s'):'some on the soil')+'.'),
 Cover:()=>add(more===1?'twigs':'log',who+' wants '+more+' more cover. '+(more===1?'Twigs will do.':'Try a log.')),
 'Grass tufts':()=>add(plot?'grass':'soil',plot?who+' lives in tall grass. Plant '+more+' more tuft'+(more===1?'':'s')+'.':'Grass needs bare soil. Lay some more first.'),
 Flower:()=>add('flower',who+' looks for flowers. Plant a primrose.'),Flowers:()=>add('flower',who+' sips from flowers. Plant '+more+' more primrose'+(more>1?'s':'')+'.'),
 'Wet tiles':()=>add('water',who+' needs a drink nearby. Water some soil.'),
 Greenery:()=>add(plot?'grass':'soil',who+' wants '+more+' more greenery. '+(plot?'Try grass on soil.':'Lay more soil for grass.')),
 'Large tank':()=>[who+' needs a large tank. '+(rackFree()>0?'Tap here to enlarge this one.':'Tap to see the rack.'),()=>show(rackFree()>0?'enlarge':'bigrack')],
 'Large pond':()=>c.pond<2?add('pond',c.pond?'Put the second pond right beside the first, so they touch.':who+' needs a large pond. Put two ponds side by side.'):touching(t,false).length?add('water','Now fill both ponds. '+t.cells.reduce((n,a)=>n+(a.o==='pond'?6-(a.w||0):0),0)+' more pours to go.'):['Move the two ponds side by side, so they touch.',()=>{dismiss();tool='inspect'}],
 'Full pond':()=>c.pond?add('water','Fill the pond with six pours of water.'):add('pond',who+' needs a pond to splash in.'),
 Warmth:()=>c.sand<4?add('sand','Spread four sand tiles to add 2°C.'):add(more>4?'lamp':'rock',who+' needs '+goal+'°C and it is '+n+'°C. Add '+(more>4?'a heat lamp.':'a rock.')),
 Light:()=>add('lantern',who+' needs more light. Add a lantern.'),Log:()=>add('log',who+(k==='Hedgehog'?' looks for beetles under a log.':' likes to hide under a log.')+' Add one.'),'Seed pile':()=>add('seeds',who+' nibbles seeds all day. Put down a seed pile.'),
 Branch:()=>add('branch',who+(k==='Spider'?' hangs its web from a branch.':' loves to climb.')+' Add a branch.'),Burrow:()=>add('burrow',who+' hides in a dry den. Add a burrow.'),Twigs:()=>add('twigs',who+' ties its web to twigs. Add some.'),
 Reeds:()=>add('reeds',who+' feels safe among reeds. Plant some.'),Moss:()=>add('moss',goal>1?who+' lives in deep moss. Add '+more+' more patch'+(more===1?'':'es')+'.':who+' rests on moss. Add some.'),
 'Rotting logs':()=>add('rotlog',who+' loves old, soft wood. Add '+(more>1?'two rotting logs.':'one more rotting log.')),'Rotting log':()=>add('rotlog',who+' rests in old, soft wood. Add a rotting log.'),'Tin sheet':()=>add('tinsheet',who+' warms up under flat things. Add a tin sheet.'),Compost:()=>add('compostheap',who+' hunts in compost. Add a heap.'),'Shelf fungi':()=>add('shelffungi',who+' nibbles fungi. Add some shelf fungi.'),
 Hazel:()=>add('hazel',who+' climbs about in hazel. Plant '+(more>1?'two.':'one more.')),Honeysuckle:()=>add('honeysuckle',who+' builds its nest with honeysuckle. Plant some.'),
 'Desert lamp':()=>add('dunesun',who+' comes from a desert. Add a desert lamp.'),'Stone ledge':()=>add('sandledge',who+' needs shade from the heat. Add a stone ledge.'),Saltbushes:()=>add('saltbush',who+(k==='Jerboa'?' hides under saltbushes. Plant '+(more>1?'two.':'one more.'):' rests under a saltbush. Plant one.')),Marigolds:()=>add('marigold',who+' loves desert marigolds. Plant '+(more>1?'two.':'one more.')),
 'Mist machine':()=>add('mistbar',who+' comes from a rainforest. Add a mist machine.'),Bromeliads:()=>add('bromeliad',who+' bathes in bromeliads. Plant '+(more>1?'two.':'one more.')),Guavas:()=>add('guava',who+' eats guava leaves. Plant '+(more>1?'two.':'one more.')),Lianas:()=>add('liana',who+' climbs all day. Hang up '+(more>1?'two lianas.':'one more liana.')),
 Shell:()=>add('shell',who+' likes a spare shell to try on. Add one.'),'Hot stones':()=>add('rock',who+' sleeps on hot stones. Add '+(more>1?'two rocks.':'one more rock.')),'Rock shelves':()=>add('seashelf',who+' hides under a ledge. Add '+(more>1?'two rock shelves.':'one more rock shelf.')),Barnacles:()=>add('barnacles',who+' nibbles barnacles. Add a barnacle rock.'),'Mussel bed':()=>add('mussels',k==='Starfish'?who+' eats mussels. Add '+(more>1?'two beds.':'one more bed.'):'Tiny shrimps for '+own+' gather by mussels. Add a mussel bed.'),Kelp:()=>add('kelp',who+' rests by kelp. Plant '+(more>1?'two.':'one more.')),'Mooring rope':()=>add('rope',who+' holds on with its tail. Add a mooring rope.'),Seaweed:()=>add('wrack',who+' hides under seaweed. Plant '+(more>1?'two.':'one more.')),
 Rocks:()=>add('rock',who+(isSea(k)?' holds on to':' squeezes under')+' rocks. Add '+(more>1?'two.':'one more.')),Water:()=>c.dish?add('water','Fill the dish for '+own+' with one pour of water.'):add('dish',who+' needs a drink. Put down a dish.')
 }[label]()
}
function wanted(t,p){
 let next=nextSupply(t),list=eggNeeds(p.kind,stats(t)).filter(a=>!needMet(a)&&!a[3]).map(a=>needInfo[a[0]][3]);
 return [...new Set([next,...list])].filter(k=>k&&!left(t,k))
}
// The bar is narrow, so a long name is cut to its last word.
const barName=k=>({'Beadlet anemone':'Anemone','Hazel dormouse':'Dormouse','Bearded dragon':'Dragon'})[k]||k;
// While a home is being built, the status bar lists what its new resident needs.
function needsBar(t,c,p){
 let {x,y,w,h,slim,top}=tankPanel(),list=eggNeeds(p.kind,c),next=list.findIndex(a=>!needMet(a)),fits=next<0,wide=floor(170/list.length),open=()=>fits?openCritter(p,1):openBasics();
 frame(x,y,w,h+2,'n','k','t',2);
 if(slim)slimBar(barName(p.kind)+(fits?' is ready!':' needs'),fits?'m':'y','',fits?'':'Help',open);else txt(barName(p.kind)+(fits?' is ready to move in!':' needs'),x+6,y+4,fits?'m':'y','left');
 if(!fits&&!slim){txt('Help',x+w-7,y+4,'h','right');rect(x+w-7-tw('Help'),y+12,tw('Help'),1,'f')}
 rect(x+2,top,170,37,'w');
 list.forEach((a,i)=>{
 let [label,n,goal,low]=a,[icon,short,,item]=needInfo[label],ok=needMet(a),l=x+2+i*wide,u=l+floor(wide/2),on=i===next&&sin(T*5)>-.3||tool&&tool===item;
 let width=i===list.length-1?170-i*wide:wide;
 rect(l,top,width,37,ok?'#d3efa4':on?'y':'w');if(i)rect(l,top+2,1,33,'p');
 spr(icon,u,top+8);txt(short,u,y+h-21,ok?'j':'c');
 if(ok)spr('tick',u,y+h-7);else txt(low?label==='Warmth'?'Too hot':'Too high':n+' / '+goal,u,y+h-11,i===next?'r':'n')
 });
 if(fits&&firstShop()&&!panel)ringMark(x-1,y-1,w+2,h+4);
 hit(p.kind+' needs. '+list.map(a=>a[0]+' '+(needMet(a)?'done':a[3]?'too high':a[1]+' of '+a[2])).join(', ')+'. Help',x,y,w,h,open)
}
function openBasics(k=''){basicsKind=k;show('basics')}
// What those first two rows say when there is no tank in front of the player.
const bookHow={'Water tank':'Fill an empty tank with water',Seawater:'Turn an empty tank to seawater'};
// Read in the Field book, with no tank in mind, the list is the whole of it: for a fish, what to fill a tank with and then all that goes in.
function bookNeeds(k){
 let c=stats(newTank(now()));if(!isFish(k))return eggNeeds(k,c);
 return [[isSea(k)?'Seawater':'Water tank',0,1],...eggNeeds(k,{...c,water:1,sea:isSea(k)})]
}
function basicsView(){
 let t=tank(),guest=moving(t),k=basicsKind||guest?.kind;if(!k)return dismiss();
 let here=guest?.kind===k,list=here?eggNeeds(k,stats(t)):bookNeeds(k),fits=here&&list.every(needMet),rows=list.length*28,brief=here&&beginner(),y=modalBox(rows+(brief?178:here?224:196),k+' basics'),v=y+61;
 frame(X-85,y,170,57,'n','a','t');frame(X-81,y+6,45,45,'u','g','w');if(here)petSprite(guest,X-58,y+28,2,false,{},false);else spr(k,X-58,y+28,2,false,palette(state.log?.[k]&&kinOf(k).coat));
 textBlock('Every species needs certain basics before it can move in. These are for '+oneKind(k)+'.',X-31,y+7,112,'w','left');
 let next=list.findIndex(a=>!needMet(a));
 list.forEach((a,i)=>{
 let [label,n,goal,low]=a,[icon,,how,,limit]=needInfo[label],ok=here&&needMet(a),u=v+i*28,on=here&&i===next;
 frame(X-85,u,170,27,ok?'#e1f3bc':on?'y':'w',ok?'j':on?'r':'d',ok?'m':'g');spr(icon,X-72,u+13);
 txt(label,X-58,u+4,ok?'j':'k','left');txt(low?limit:here?how:bookHow[label]||how,X-58,u+15,'c','left');
 if(ok)spr('tick',X+74,u+13);else txt((here?low?'Too high':n+' / '+goal:low?'max '+goal:goal)+(here&&low?'':needUnit(label)),X+80,u+4,on?'r':'b','right')
 });
 v+=rows+3;if(brief){textBlock('Tap the bar above the tank to see this again.',X,v+4,160,'j');v+=30}else{frame(X-85,v,170,49,'#dff0f2','s','w');
 // Somebody already met has a dislike to tell of instead.
 let dis=!here&&met(k)&&keepAway[k];if(dis){spr(dis[1],X-68,v+24,2);txt('It dislikes:  '+dis[0].toLowerCase().replace('uv ','UV '),X-50,v+6,'z','left');textBlock(dis[2],X-50,v+18,130,'b','left',10)}else{txt('How to find this again',X,v+6,'z');
 textBlock(here?'Tap the needs bar above the tank. Its Field book page has them too.':'Catch one, then the bar above an empty tank shows how close you are.',X,v+18,160,'b')}v+=53}
 if(!here)return btn('Done',X-85,v,170,28,dismiss);
 let grow=list[next]?.[0]==='Large tank',cool=t.water&&list[next]?.[0]==='Warmth';btn(fits?'Move in':cool?'Set the temperature':grow?rackFree()>0?'Enlarge the tank':'See the large rack':'Start building',X-85,v,170,30,()=>{if(fits)openCritter(guest,1);else if(cool)openTemp();else if(grow)show(rackFree()>0?'enlarge':'bigrack');else{scene='home';dismiss()}},'green',fits?'leaf':cool?'temp':'shop');if(fits&&firstShop())ringMark(X-86,v-1,172,32);
 if(!brief)btn('Tank status',X-85,v+33,170,22,()=>show('stats'),'gold')
}

// Personal tastes stay with the individual through name changes, imports and moves.
// Pairs are available in the starter shop. The last pair gives two possible heat ranges.
const tastes={
 Woodlouse:[['leaves','log'],['leaves','twigs'],['moss','flower'],[2,3]],
 Snail:[['moss','flower'],['log','moss'],['rock','leaves'],[2,3]],
 Cricket:[['grass','flower'],['twigs','grass'],['log','rock'],[3,4]],
 Ladybird:[['flower','grass'],['grass','leaves'],['moss','twigs'],[2,4]],
 Frog:[['pond','log'],['moss','log'],['flower','rock'],[2,3]],
 'Sand lizard':[['rock','twigs'],['rock','log'],['twigs','lamp'],[7,8]],
 Butterfly:[['flower','clover'],['flower','grass'],['moss','log'],[2,4]],
 Hedgehog:[['leaves','log'],['log','leaves'],['twigs','moss'],[2,3]],
 Newt:[['pond','moss'],['moss','reeds'],['log','flower'],[0,1]],
 Firefly:[['reeds','moss'],['reeds','moss'],['flower','log'],[2,3]],
 'Field mouse':[['seeds','grass'],['grass','log'],['twigs','leaves'],[2,3]],
 Toad:[['log','leaves'],['log','leaves'],['moss','rock'],[1,2]],
 Spider:[['branch','heather'],['twigs','heather'],['log','leaves'],[2,3]],
 Gecko:[['branch','heather'],['burrow','slab'],['rock','twigs'],[7,8]],
 'Hermit crab':[['kelp','driftwood'],['shell','driftwood'],['thrift','coral'],[5,6]],
 Scorpion:[['rock','driftwood'],['rock','slab'],['driftwood','seaglass'],[8,9]],
 Axolotl:[['pond','reeds'],['pond','pond'],['moss','flower'],[0,1]],
 Earthworm:[['leaves','moss'],['leaves','moss'],['log','grass'],[2,3]],
 'Moss sprite':[['moss','log'],['moss','log'],['flower','rock'],[2,3]],
 'Ember drake':[['rock','twigs'],['rock','log'],['lamp','twigs'],[10,11]],
 Stickleback:[['pondweed','crowfoot'],['pondweed','crowfoot'],['driftwood','shell'],[1,1]],
 Minnow:[['crowfoot','pondweed'],['crowfoot','pondweed'],['rock','duckweed'],[1,1]],
 Bullhead:[['riverstones','cobbles'],['riverstones','cobbles'],['driftwood','slab'],[1,1]],
 Perch:[['driftwood','pondweed'],['driftwood','pondweed'],['rock','crowfoot'],[1,1]],
 'Crucian carp':[['duckweed','pondweed'],['pondweed','duckweed'],['driftwood','crowfoot'],[1,1]],
 'Arctic char':[['cobbles','rock'],['cobbles','rock'],['slab','crowfoot'],[-2,-2]],
 Eel:[['riverstones','driftwood'],['riverstones','driftwood'],['shell','cobbles'],[1,1]],
 'Shore crab':[['mussels','wrack'],['seashelf','wrack'],['sealettuce','barnacles'],[1,1]],
 'Beadlet anemone':[['mussels','barnacles'],['rock','seashelf'],['wrack','sealettuce'],[1,1]],
 Shanny:[['barnacles','mussels'],['seashelf','rock'],['wrack','sealettuce'],[1,1]],
 Starfish:[['mussels','barnacles'],['mussels','rock'],['sealettuce','coralweed'],[1,1]],
 Lumpsucker:[['kelp','mussels'],['rock','seashelf'],['dulse','coral'],[1,1]],
 Seahorse:[['wrack','dulse'],['rope','kelp'],['coralweed','coral'],[1,1]],
 'Stag beetle':[['rotlog','log'],['rotlog','leaves'],['stump','shroom'],[2,3]],
 'Hazel dormouse':[['hazel','berry'],['honeysuckle','hazel'],['branch','bluebell'],[2,3]],
 'Slow worm':[['compostheap','leaves'],['tinsheet','leaves'],['compostheap','nettle'],[3,4]],
 'Leopard slug':[['shelffungi','leaves'],['rotlog','leaves'],['shroom','stump'],[2,3]],
 'Dart frog':[['bromeliad','leaves'],['moss','bromeliad'],['orchid','frond'],[3,4]],
 'Leaf insect':[['guava','berry'],['guava','frond'],['liana','orchid'],[3,4]],
 Chameleon:[['liana','windfall'],['liana','branch'],['orchid','guava'],[4,5]],
 'Giant millipede':[['leaves','rotlog'],['leaves','rotlog'],['moss','log'],[3,4]],
 'Bearded dragon':[['marigold','saltbush'],['sandledge','rock'],['aloe','cactus'],[7,8]],
 Jerboa:[['saltbush','marigold'],['saltbush','sandledge'],['aloe','cactus'],[6,7]],
 'Desert beetle':[['sandledge','rock'],['sandledge','rock'],['aloe','cactus'],[6,7]],
 Tortoise:[['marigold','saltbush'],['sandledge','saltbush'],['aloe','rock'],[5,6]]
};
function preferences(p){
 let [food,bed,decor,heat]=tastes[p.kind],s=p.seed||0;
 let [cold,warm]=rangeOf(p.kind,p).map((d,i)=>i?floor((d-16)/2):Math.ceil((d-16)/2)),lo=heat[(s>>3)&1],hi=min(lo+2,warm);lo=max(cold,min(lo,hi-2));
 return {food:food[s&1],bed:bed[(s>>1)&1],decor:p.breed&&kindLikes[idOf(p)]||p.fond||decor[(s>>2)&1],lo,hi}
}
function favouriteFood(p){return diets[p.kind][preferences(p).food]}
function foodTile(t,p){
 let favourite=preferences(p).food,first=-1;
 for(let [i,a] of t.cells.entries())if(forageOK(t,a,i)){
 if(a.o===favourite)return i;
 if(first<0)first=i
 }
 return first
}
function typeTile(t,k){return t.cells.findIndex(a=>a.o===k)}
function shortItem(k){return ({leaves:'Leaves',dish:'Dish',lamp:'Heat lamp',pond:'Pond',sand:'Sand',soil:'Soil',grass:'Grass'})[k]||stock[k][0]}
function bayFit(t,c=stats(t),n=now()){
 let p=t.pet;if(!p)return null;
 let k=p.kind,f=preferences(p),rows=[],likes=[],needs=[];
 function requirement(ok,tip,item,index=-1){if(!ok)needs.push({tip,item,index})}
 let pool=t.cells.findIndex(a=>a.o==='pond'&&a.w!==6);
 const misty=()=>requirement(c.mistbar,'Add a mist machine. I come from a rainforest.','mistbar');
 const sunny=()=>requirement(c.dunesun,'Add a desert lamp. I come from a desert.','dunesun');
 function cover(count){requirement(c.cover>=count,'Add cover with a log. Need '+count+', have '+c.cover+'.','log')}
 function moisture(count){requirement(c.moist>=count,'Add moss or water pairs of soil tiles. Need '+count+' moisture, have '+c.moist+'.','moss')}
 let off=tempOff(k,c,p),told=false;
 function warmth(){if(off&&!told){told=true;let a=heatTip(t,c,off,k,p);requirement(false,a.tip,a.item)}}
 function flowers(){requirement(c.flower,'Plant a primrose for nectar and shelter.','flower')}
 function litter(){requirement(c.soil,'Lay a patch of soil.','soil');requirement(c.leaves,'Put down leaf litter.','leaves')}
 function grass(){requirement(c.grass>=2,'Plant two grass tufts on soil. You have '+c.grass+'.',c.soil>c.grass?'grass':'soil')}
 function cloudy(){requirement(c.clean>=CLOUDY,'The water is cloudy. Change some of it in Care.','water tank')}
 switch(k){
 case 'Woodlouse':litter();cover(3);requirement(c.soil>=6,'Spread soil over six tiles for burrowing.','soil');break;
 case 'Snail':litter();moisture(3);requirement(c.damp>=2,'Water two soil tiles once each. Add more soil if needed.',c.soil<2?'soil':'water');break;
 case 'Cricket':grass();cover(1);requirement(c.grass>=4,'Plant four grass tufts for longer jumps.',c.soil>c.grass?'grass':'soil');requirement(c.twigs,'Add twigs for shelter between jumps.','twigs');break;
 case 'Ladybird':flowers();requirement(c.wet,'Fill a dish or water soil.',c.dish||c.soil?'water':'dish');requirement(c.green>=5,'Grow at least five greenery. You have '+c.green+'.','flower');requirement(c.flower>=3,'Plant three flowers for a pollination route.','flower');break;
 case 'Frog':requirement(c.pool,pool>=0?'Fill the pond with six pours.':'Add a pond, then fill it.','pond',pool);moisture(5);cover(3);requirement(c.moss,'Add moss for a soft resting spot.','moss');break;
 case 'Sand lizard':
 if(!c.sand)requirement(false,'Lay some dry sand for basking.','sand');
 warmth();
 requirement(c.moist<=2,'Reduce moisture to two or less. Pack wet items or let soil dry.','pack');cover(2);
 if(c.sand)requirement(c.sand>=8,'Extend the sand to eight tiles. You have '+c.sand+'.','sand');
 break;
 case 'Butterfly':
 requirement(c.flower>=3,'Plant three flowers for nectar. You have '+c.flower+'.','flower');
 requirement(c.light>=4,'Add a lantern for four light. You have '+c.light+'.','lantern');
 requirement(c.green>=6,'Grow at least six greenery. You have '+c.green+'.','grass');
 requirement(c.wet,'Fill a dish or water soil for a cool sip.',c.dish||c.soil?'water':'dish');break;
 case 'Hedgehog':
 requirement(c.leaves>=3,'Put down three leaf piles. You have '+c.leaves+'.','leaves');
 requirement(c.log,'Add a log to shelter beetles.','log');cover(8);
 requirement(c.soil>=4,'Lay soil on four tiles for rooting about.','soil');break;
 case 'Newt':
 requirement(c.pool,pool>=0?'Fill the pond with six pours.':'Add a pond, then fill it.','pond',pool);
 requirement(c.reeds,'Plant reeds to hide in.','reeds');requirement(c.moss,'Add moss for a cool resting spot.','moss');
 warmth();break;
 case 'Axolotl':
 requirement(c.big,'I need more room. Large tanks stand on the large rack.','big');
 requirement(c.lake,touching(t,false).length?'Fill both ponds with six pours each.':c.pond>1?'Move the two ponds side by side so they touch.':'Set two ponds side by side, then fill both.',c.pond>1?'water':'pond');
 warmth();break;
 case 'Firefly':
 requirement(c.reeds,'Plant reeds to land on.','reeds');requirement(c.moss,'Add moss to hold the damp.','moss');moisture(6);
 requirement(c.light<=3,'Too bright to see my glow. Pack a lamp or lantern.','pack');break;
 case 'Field mouse':
 requirement(c.log,'Add a log to nest under.','log');requirement(c.seeds,'Put down a seed pile.','seeds');
 requirement(c.grass>=3,'Plant three grass tufts on soil. You have '+c.grass+'.',c.soil>c.grass?'grass':'soil');requirement(c.soil>=4,'Lay soil on four tiles for burying seeds.','soil');break;
 case 'Toad':
 requirement(c.pool,pool>=0?'Fill the pond with six pours.':'Add a pond, then fill it.','pond',pool);
 requirement(c.log,'Add a log to hide under by day.','log');requirement(c.light<=2,'Too bright for me. Pack a lamp or lantern.','pack');cover(3);break;
 case 'Spider':
 requirement(c.branch,'Add a branch to hang a web on.','branch');requirement(c.twigs,'Add twigs to tie the web to.','twigs');cover(5);
 requirement(c.moist<=4,'Too damp for a web. Pack wet items or let soil dry.','pack');break;
 case 'Gecko':
 requirement(c.branch,'Add a branch to climb.','branch');requirement(c.burrow,'Add a burrow to hide in.','burrow');
 warmth();
 requirement(c.moist<=3,'Keep it dry. Pack wet items or let soil dry.','pack');break;
 case 'Hermit crab':
 requirement(c.sand>=4,'Lay sand on four tiles for digging. You have '+c.sand+'.','sand');requirement(c.shell,'Add a spare shell to try on.','shell');
 requirement(c.wet,'Fill a dish with water for a drink.',c.dish?'water':'dish');warmth();break;
 case 'Scorpion':
 requirement(c.sand>=4,'Lay sand on four tiles. You have '+c.sand+'.','sand');requirement(c.rock>=2,'Add two rocks to hide under. You have '+c.rock+'.','rock');
 warmth();
 requirement(c.moist<=1,'Too damp for me. Pack moss, or let the soil dry.','pack');break;
 case 'Earthworm':
 requirement(c.soil>=3,'Lay soil on three tiles. You have '+c.soil+'.','soil');moisture(6);requirement(c.leaves,'Put down leaf litter to pull underground.','leaves');
 requirement(c.light<=3,'Too bright for me. Pack a lamp or lantern.','pack');break;
 case 'Moss sprite':
 requirement(c.moss>=6,'Lay six patches of moss. You have '+c.moss+'.','moss');requirement(c.log,'Add an old log.','log');
 requirement(c.light<=4,'Too bright for me. Pack a lamp or lantern.','pack');warmth();break;
 case 'Ember drake':
 requirement(c.rock+c.slab>=2,'Add two rocks or slabs. You have '+(c.rock+c.slab)+'.','rock');warmth();
 requirement(c.sand>=4,'Lay sand on four tiles. You have '+c.sand+'.','sand');requirement(c.moist<=3,'Too damp for my fire. Pack wet items or let soil dry.','pack');break;
 case 'Stickleback':
 cloudy();requirement(c.pondweed>=2,'Plant two pondweed to hide in. You have '+c.pondweed+'.','pondweed');requirement(c.sand>=3,'Lay sand on three tiles of the bed. You have '+c.sand+'.','sand');warmth();
 requirement(weeds(c)>=3,'Plant a third water plant to weave between.','crowfoot');break;
 case 'Minnow':
 cloudy();requirement(c.gravel>=4,'Lay gravel on four tiles of the bed. You have '+c.gravel+'.','gravel');requirement(weeds(c)>=2,'Plant two water plants. You have '+weeds(c)+'.','crowfoot');warmth();
 requirement(c.gravel>=6,'Lay gravel on six tiles for a clean, stony bed.','gravel');break;
 case 'Bullhead':
 cloudy();requirement(c.riverstones>=2,'Add two den stones to hide under. You have '+c.riverstones+'.','riverstones');requirement(c.gravel>=4,'Lay gravel on four tiles of the bed. You have '+c.gravel+'.','gravel');warmth();
 requirement(c.gravel>=6,'Lay gravel on six tiles so I can settle into it.','gravel');break;
 case 'Perch':
 cloudy();requirement(c.driftwood,'Sink a piece of driftwood to wait beside.','driftwood');requirement(weeds(c)>=2,'Plant two water plants to hide in. You have '+weeds(c)+'.','pondweed');requirement(c.gravel>=3,'Lay gravel on three tiles of the bed. You have '+c.gravel+'.','gravel');warmth();
 requirement(weeds(c)>=3,'Plant a third water plant to hide my stripes.','crowfoot');break;
 case 'Crucian carp':
 cloudy();requirement(weeds(c)>=3,'Plant three water plants. You have '+weeds(c)+'.','pondweed');requirement(floatPlants(c),'Float a plant on top for shade.','duckweed');requirement(c.sand>=4,'Lay sand on four tiles of the bed. You have '+c.sand+'.','sand');warmth();
 requirement(c.sand>=6,'Lay sand on six tiles so I can sift for food.','sand');break;
 case 'Arctic char':
 cloudy();requirement(c.gravel>=6,'Lay gravel on six tiles of the bed. You have '+c.gravel+'.','gravel');requirement(c.cobbles>=2,'Add two cobbles. You have '+c.cobbles+'.','cobbles');warmth();
 requirement(c.gravel>=8,'Lay gravel on eight tiles, like the shore of a cold lake.','gravel');break;
 case 'Eel':
 cloudy();requirement(c.riverstones>=2,'Add two den stones to hide under. You have '+c.riverstones+'.','riverstones');requirement(c.sand>=4,'Lay sand on four tiles to burrow in. You have '+c.sand+'.','sand');warmth();
 requirement(c.light<=3,'Too bright for me. Pack a lamp or lantern.','pack');requirement(c.sand>=6,'Lay sand on six tiles so I can bury myself.','sand');break;
 case 'Shore crab':
 cloudy();requirement(seaweeds(c)>=2,'Plant two seaweeds to hide under. You have '+seaweeds(c)+'.','wrack');requirement(c.sand>=4,'Lay sand on four tiles of the bed. You have '+c.sand+'.','sand');warmth();
 requirement(c.sand>=6,'Lay sand on six tiles so I have room to scuttle.','sand');break;
 case 'Beadlet anemone':
 cloudy();requirement(c.rock>=2,'Add two rocks to hold on to. You have '+c.rock+'.','rock');requirement(c.mussels,'Add a mussel bed. Tiny shrimps gather there.','mussels');warmth();
 requirement(c.rock+c.seashelf>=3,'Add a third rock, or a rock shelf, so I can choose a spot.','rock');break;
 case 'Shanny':
 cloudy();requirement(c.seashelf>=2,'Add two rock shelves to hide under. You have '+c.seashelf+'.','seashelf');requirement(c.barnacles,'Add a barnacle rock to nibble at.','barnacles');warmth();
 requirement(seaweeds(c),'Plant a seaweed for shade.','wrack');break;
 case 'Starfish':
 cloudy();requirement(c.mussels>=2,'Add two mussel beds for my supper. You have '+c.mussels+'.','mussels');requirement(c.sand>=3,'Lay sand on three tiles of the bed. You have '+c.sand+'.','sand');warmth();
 requirement(c.rock+c.barnacles,'Add a rock or a barnacle rock to climb over.','rock');break;
 case 'Lumpsucker':
 cloudy();requirement(c.rock>=2,'Add two rocks to hold on to. You have '+c.rock+'.','rock');requirement(c.kelp>=2,'Plant two kelp. You have '+c.kelp+'.','kelp');warmth();
 requirement(c.rock+c.seashelf>=3,'Add a third rock, or a rock shelf, so I can choose a spot.','rock');break;
 case 'Seahorse':
 cloudy();requirement(seaweeds(c)>=3,'Plant three seaweeds to hide among. You have '+seaweeds(c)+'.','wrack');requirement(c.rope,'Add a mooring rope for my tail to hold.','rope');warmth();
 requirement(seaweeds(c)>=4,'Plant a fourth seaweed, so there is always one nearby.','dulse');break;
 case 'Stag beetle':
 requirement(c.rotlog>=2,'Add two rotting logs. You have '+c.rotlog+'.','rotlog');requirement(c.soil>=4,'Lay soil on four tiles. You have '+c.soil+'.','soil');cover(4);
 requirement(c.light<=3,'Too bright for me. Pack a lamp or lantern.','pack');break;
 case 'Hazel dormouse':
 requirement(c.hazel>=2,'Plant two hazels to climb. You have '+c.hazel+'.','hazel');requirement(c.honeysuckle,'Plant honeysuckle. I weave its bark into my nest.','honeysuckle');
 requirement(c.cover>=4,'Add a branch for more cover. Need 4, have '+c.cover+'.','branch');requirement(c.light<=3,'Too bright for me. Pack a lamp or lantern.','pack');break;
 case 'Slow worm':
 requirement(c.tinsheet,'Add a tin sheet. I warm up underneath.','tinsheet');requirement(c.compostheap,'Add a compost heap for me to hunt in.','compostheap');
 requirement(c.soil>=4,'Lay soil on four tiles. You have '+c.soil+'.','soil');requirement(c.cover>=3,'Add twigs or leaves for a little more cover.','twigs');break;
 case 'Leopard slug':
 requirement(c.shelffungi,'Add shelf fungi. I nibble them after dark.','shelffungi');requirement(c.rotlog,'Add a rotting log for me to rest in.','rotlog');
 requirement(c.moist>=4,'Too dry for me. Water some soil, or add moss.','water');requirement(c.light<=3,'Too bright for me. Pack a lamp or lantern.','pack');break
 case 'Dart frog':
 misty();requirement(c.bromeliad>=2,'Plant two bromeliads. I bathe in the middle. You have '+c.bromeliad+'.','bromeliad');requirement(c.moist>=5,'Too dry for me. Water some soil, or add moss.','water');
 requirement(c.cover>=1,'Add leaves, so I have somewhere to hide.','leaves');break;
 case 'Leaf insect':
 misty();requirement(c.guava>=2,'Plant two guavas to eat and hide in. You have '+c.guava+'.','guava');requirement(c.green>=6,'Add more leaves around me. Need 6 greenery, have '+c.green+'.','liana');
 requirement(c.light<=4,'Too bright for me. Pack a lamp or lantern.','pack');break;
 case 'Chameleon':
 misty();requirement(c.liana>=2,'Hang two lianas to climb. You have '+c.liana+'.','liana');requirement(c.light>=4,'Add a lantern or a lamp. I bask in the light. Need 4, have '+c.light+'.','lantern');
 requirement(c.green>=5,'Add one more plant to hide behind.','orchid');break;
 case 'Giant millipede':
 misty();requirement(c.leaves>=3,'Add three piles of leaves. You have '+c.leaves+'.','leaves');requirement(c.rotlog,'Add a rotting log. I eat the soft wood.','rotlog');
 requirement(c.soil>=4,'Lay soil on four tiles, so I can dig. You have '+c.soil+'.','soil');break;
 case 'Bearded dragon':
 sunny();requirement(c.rock>=2,'Add two rocks to warm up on. You have '+c.rock+'.','rock');requirement(c.sandledge,'Add a stone ledge, so I can get out of the heat.','sandledge');
 requirement(c.moist<=3,'Too damp for me. Pack moss, or let the soil dry.','pack');break;
 case 'Jerboa':
 sunny();requirement(c.sand>=4,'Lay sand on four tiles, so I can dig. You have '+c.sand+'.','sand');requirement(c.saltbush>=2,'Plant two saltbushes to hide under. You have '+c.saltbush+'.','saltbush');
 requirement(c.moist<=2,'Too damp for me. Pack moss, or let the soil dry.','pack');break;
 case 'Desert beetle':
 sunny();requirement(c.sandledge,'Add a stone ledge, so I can rest in the shade.','sandledge');
 requirement(c.moist<=1,'Too damp for me. Pack moss, or let the soil dry.','pack');break;
 case 'Tortoise':
 sunny();requirement(c.marigold>=2,'Plant two desert marigolds to eat. You have '+c.marigold+'.','marigold');requirement(c.saltbush,'Plant a saltbush. I like to rest under it.','saltbush');
 requirement(c.moist<=3,'Too damp for me. Pack moss, or let the soil dry.','pack');break
 }
 function row(group,title,icon,points,cap,tip,item='',index=-1){
 let a={title,icon,points,cap,tip,item,index,done:points===cap};group.push(a);return a
 }
 warmth();let need=needs[0],native=homeFits(k,c,p);
 row(rows,'Terrain','soil',28-7*needs.length,28,need?.tip||'The terrain and shelter suit this species.',need?.item,need?.index);
 let wi=workSite(t,n),task={Woodlouse:'leaves',Snail:'moss',Cricket:'twigs',Ladybird:'flower',Frog:'pond','Sand lizard':'rock',Butterfly:'flower',Hedgehog:'leaves',Newt:'pond',Firefly:'reeds','Field mouse':'seeds',Toad:'log',Spider:'branch',Gecko:'branch','Hermit crab':'shell',Scorpion:'rock',Axolotl:'pond',Earthworm:'leaves','Moss sprite':'moss','Ember drake':'rock',Stickleback:'pondweed',Minnow:'crowfoot',Bullhead:'riverstones',Perch:'driftwood','Crucian carp':'duckweed','Arctic char':'cobbles',Eel:'riverstones','Shore crab':'wrack','Beadlet anemone':'mussels',Shanny:'barnacles',Starfish:'mussels',Lumpsucker:'kelp',Seahorse:'rope','Stag beetle':'rotlog','Hazel dormouse':'hazel','Slow worm':'compostheap','Leopard slug':'shelffungi','Dart frog':'bromeliad','Leaf insect':'guava',Chameleon:'liana','Giant millipede':'rotlog','Bearded dragon':'rock',Jerboa:'saltbush','Desert beetle':'sandledge',Tortoise:'marigold'}[k];
 let inspect=typeTile(t,task),workHint='Set up '+work[k][1].toLowerCase()+'.';
 if(['Ladybird','Butterfly'].includes(k)&&inspect<0)inspect=typeTile(t,'lily');
 if(wi<0&&inspect>=0){
 if(k==='Cricket'){workHint='Set twigs beside grass. Move these twigs or plant grass next to them.'}
 else if(k==='Sand lizard'){workHint='Add a lamp or a heater to reach 28°C.';task='lamp';inspect=-1}
 else if(k==='Butterfly'&&c.light<4){workHint='Add a lantern for four light.';task='lantern';inspect=-1}
 else if(k==='Hedgehog'&&inspect>=0&&!hasJob(t,'Mould',inspect)){workHint='Set a log beside the leaves. Move one next to the other.'}
 else if(k==='Field mouse')workHint='Set grass beside the seed pile. Move one next to the other.';
 else if(k==='Toad')workHint='Add clean water. A full pond will do.';
 else if(k==='Spider')workHint='Set twigs beside the branch. Move one next to the other.';
 else if(k==='Gecko'){workHint='Add a slab or a heater to reach 28°C.';task='slab';inspect=-1}
 else if(k==='Hermit crab')workHint='Set sand beside the shell. Move one next to the other.';
 else if(k==='Axolotl')workHint=c.lake?'Clear the algae from this pond.':'Fill two ponds that touch, side by side.';
 else if(k==='Scorpion'){workHint='Add a lamp or a heater to reach 24°C.';task='lamp';inspect=-1}
 else if(k==='Ember drake'){workHint='Add a lamp or a heater to reach 36°C.';task='lamp';inspect=-1}
 else if(k==='Bullhead')workHint='Lay gravel beside the den stones.';
 else if(k==='Eel')workHint='Lay sand beside the den stones.';
 else if(k==='Shore crab')workHint='Lay sand beside the wrack.';
 else if(k==='Beadlet anemone')workHint='Set a rock beside the mussels. Move one next to the other.';
 else if(k==='Shanny')workHint='Set a rock shelf beside the barnacles. Move one next to the other.';
 else if(k==='Starfish')workHint='Lay sand beside the mussels.';
 else if(k==='Lumpsucker')workHint='Set a rock beside the kelp. Move one next to the other.';
 else if(k==='Seahorse')workHint='Plant a seaweed beside the rope. Move one next to the other.';
 else if(k==='Stag beetle')workHint='Set a rotting log on soil.';
 else if(k==='Hazel dormouse')workHint='Plant honeysuckle beside the hazel. Move one next to the other.';
 else if(k==='Slow worm')workHint='Set a compost heap on soil.';
 else if(k==='Dart frog')workHint='Set moss beside a bromeliad. Move one next to the other.';
 else if(k==='Leaf insect')workHint='Hang a liana beside the guava. Move one next to the other.';
 else if(k==='Chameleon'){workHint='Add a lantern or a lamp for four light.';task='lantern';inspect=-1}
 else if(k==='Giant millipede')workHint='Set a rotting log beside the leaves. Move one next to the other.';
 else if(k==='Bearded dragon')workHint='Set a rock beside a saltbush or a marigold.';
 else if(k==='Jerboa')workHint='Put sand under a saltbush, so I can dig there.';
 else if(k==='Desert beetle')workHint='Put sand under the stone ledge.';
 else if(k==='Tortoise')workHint='Set a marigold beside a saltbush. Move one next to the other.';
 else if(k==='Leopard slug')workHint='Set shelf fungi beside a rotting log. Move one next to the other.';
 else workHint=k==='Frog'||k==='Newt'?'Clear algae and fill this pond.':['Ladybird','Butterfly'].includes(k)?'Let muddy flower beds dry out.':'Clear mould and keep this spot damp.'
 }
 row(rows,'Habitat task','leaf',wi<0?0:12,12,wi<0?workHint:work[k][2],task,wi<0?inspect:wi);
 let food=t.cells.findIndex((a,i)=>source(t,a)&&bedRate(t,c,a,i,n)>0);
 let stuck=t.cells.findIndex(a=>source(t,a));
 row(rows,'Natural food','food',food<0?0:12,12,food>=0?tileName(t,food)+' feeds me at 100% growth.':stuck>=0?'Check this food source for mud, mould, water or poor health.':'Add '+shortItem(f.food).toLowerCase()+' for renewable meals.',f.food,food>=0?food:stuck);
 let dry=dryLife(k),drink=dry?juicy(t):t.cells.findIndex((_,i)=>waterSource(t,i)),bowl=t.cells.findIndex(a=>a.o==='dish'||a.o==='pond');
 if(t.water)row(rows,'Clean water','drop',c.clean>=75?12:c.clean>=CLOUDY?8:0,12,c.clean>=75?'The water is lovely and clear.':t.filter?'Clean the yellow markers, or change some water.':'Change some water in Care. A filter helps too.','water tank');
 else row(rows,'Drinking water','drop',drink<0?0:12,12,dry?k!=='Scorpion'?drink>=0?'I get all my water from my food.':'Add '+(k==='Jerboa'?'a saltbush':'a stone ledge')+'. I get my water from my food.':drink>=0?'I get all my water from the beetles I eat.':'Add a rock. I get my water from the beetles under it.':drink>=0?'I can drink from '+tileName(t,drink)+'.':bowl<0?'Add a dish and fill it with water.':'Fill or clean this water source.',dry?'rock':'dish',drink>=0?drink:dry?-1:bowl);
 let mess=t.chores.find(j=>['Algae','Scoop','Mould','Weed'].includes(j.name)),dirty=!t.water&&(t.soiling||0)>=25;
 row(rows,'Cleanliness','brush',mess||dirty?0:12,12,mess?'Clean the yellow marker at '+tileName(t,mess.i)+'.':dirty?'The air clears over time after chores are done.':'Fresh air keeps food growing.',mess?'clean':'',mess?.i);
 for(let [id,title] of [['food','Forage'],['bed','Bed'],['decor','Decor']]){
 let item=f[id],i=typeTile(t,item);
 let tip=id==='food'?'I look here first for '+diets[k][item].toLowerCase()+'.':id==='bed'?'I like sleeping here.':'I like to visit this as I explore.';
 row(likes,title+' / '+shortItem(item),item,i>=0?6:0,6,tip,item,i)
 }
 let warm=c.warm>=f.lo&&c.warm<=f.hi;
 row(likes,'Warmth / '+degrees(f.lo)+'-'+degrees(f.hi)+'°C','temp',warm?6:0,6,'Now '+c.deg+'°C. '+(warm?'Just right for me.':t.water?'Use a tank heater or cooler.':c.warm<f.lo?'A rock adds 2°C, a lamp adds 6°C and a heater adds up to 12°C.':'Pack spare lamps or rocks, or use a cooler.'),warm?'':t.water?'climate':c.warm>f.hi?'pack':f.lo-c.warm>=3?'lamp':'rock');
 let personal=likes.reduce((s,a)=>s+a.points,0);
 row(rows,'Personal likes','heart',personal,24,'My favourite food, bed, decor and warmth.','likes');
 let score=rows.reduce((s,a)=>s+a.points,0);
 return {score,native,hot:needs.length===1&&!!off,rows,likes,thriving:native&&score>=80}
}
function bayAlert(t){
 let p=t.pet&&needy(t);
 if(t.egg)return ['shellEgg',eggFits(t,t.egg.kind)?'Egg':'Paused'];
 if(t.gone&&!t.plan)return ['leaf','Away'];
 if(t.note||p&&!p.name)return ['leaf','New'];
 if(p){
 if(leaving(p))return ['alert','Leaving'];
 if(p.health<40)return ['heart','Health'];
 if(!napping(p)&&min(p.drink,p.food)<25)return p.drink<=p.food?['drop','Thirsty']:['food','Hungry'];
 if(sulking(p))return ['sulk','Sulking'];
 if(residents(t).some(freeToGo))return ['leaf','Goodbye'];
 if(p.fun<25)return ['heart','Bored'];
 if(t.young?.fresh)return ['heart','Baby'];
 if(t.brood)return ['shellEgg','Egg']
 }
 {let n=dueJobs(t).length;if(n)return ['brush',n+' job'+(n>1?'s':'')]}
 if(p){let c=stats(t),off=tempOff(p.kind,c,p);if(off&&bayFit(t,c).hot)return ['temp',off>0?'Too warm':'Too cold'];if(t.water&&c.clean<CLOUDY)return ['drop','Cloudy'];if(!homeFits(p.kind,c,p))return ['leaf','Habitat']}
 if(t.plan)return ['leaf','Tracks']
}

// Short visits between existing routines. Keep the actual destination tied to a live tile.
function localVisit(t,m,f){
 let A=area(t);
 let p=t.pet,likes=preferences(p),c=stats(t),fit=bayFit(t,c),i=-1,act='';
 let phase=floor((T+p.seed%23)/28)%4;
 let shelter=t.cells.findIndex(a=>dens.includes(a.o));
 if(shelter<0)shelter=t.cells.findIndex(a=>['log','leaves','grass','twigs','moss','driftwood','slab'].includes(a.o));
 let lamp=typeTile(t,'lamp'),shade=typeTile(t,likes.bed);
 function choose(index,action){if(i<0&&index>=0){i=index;act=action}}
 if(p.drink<45)choose(t.cells.findIndex((a,j)=>waterSource(t,j)),'At the water');
 if(p.food<55)choose(foodTile(t,p),'Checking food');
 if(c.warm>likes.hi)choose(shelter,'Cooling off');
 if(c.warm<likes.lo)choose(lamp,'Warming up');
 if(t.soiling>=50||p.trait==='Timid'&&p.mind.trust<50&&phase%2===0)choose(shelter,'Hiding');
 if(phase===0||p.trait==='Lazy'&&phase===3)choose(shade,'Nestling');
 if(phase===1||p.kind==='Sand lizard'&&phase===3)choose(lamp,'Basking');
 if(phase===2||fit.thriving)choose(typeTile(t,likes.decor),fit.thriving?'Showing off':'Exploring');
 if(phase===3)choose(typeTile(t,likes.food),'Checking food');
 choose(shelter,'Hiding');
 if(i<0)return m;
 let [x,y]=residentPoint(t,i),r=clamp(min(f,9-f)/2,0,1);
 if(act==='Showing off'){
 let w=sin(f*3),h=abs(sin(f*3));
 x+=w*9;y-=h*(['Snail','Woodlouse','Hedgehog','Newt','Axolotl','Toad','Field mouse','Spider','Gecko','Hermit crab','Scorpion','Earthworm','Moss sprite','Ember drake','Stag beetle','Hazel dormouse','Slow worm','Leopard slug','Leaf insect','Chameleon','Giant millipede','Bearded dragon','Desert beetle','Tortoise',...fishKinds].includes(p.kind)?3:10)
 }
 if(act==='Nestling'||act==='Hiding'||act==='Cooling off')y-=4;
 if(act==='Basking'||act==='Warming up')y+=3;
 m.x=round(m.x+(clamp(x,A.l+11,A.l+A.w-11)-m.x)*r);m.y=round(m.y+(clamp(y,A.top+12,A.top+A.h-9)-m.y)*r);
 m.lift*=1-r;m.action=-1;m.visit={act,i,r};return m
}
function visitArt(t,m,x,z,s){
 let {act,i,r}=m.visit,k=t.cells[i].o;
 if(r<.65)return;
 if(['Nestling','Hiding','Cooling off'].includes(act)){
 let [u,v]=residentPoint(t,i);
 if(t.water){let [a,b]=tilePoint(i);if(k&&leafy(t.cells[i])&&!surfaceTile(i))wetPlant(t,i,t.cells[i],a,b);else if(k&&!surfaceTile(i)&&!hideouts[k])newPieces[k]?pieceArt(k,a,b,i,t):spr(k,a,b-2,1,i%2);return}
 ctx.save();ctx.beginPath();ctx.rect(u-15,z+1,30,18);ctx.clip();
 if(k==='grass'||k==='moss')plant(t,i,t.cells[i],u,v);
 else if(newPieces[k])pieceArt(k,u,v,i,t);else if(dens.includes(k))propArt(k,u,v,i);else if(k)spr(k,u,v,s);
 ctx.restore()
 }else if(act==='Showing off'){
 for(let d of [-1,1]){let u=x+11*d,v=z-7+sin(T*4+d)*3;rect(u-2,v,5,1,'g');rect(u,v-2,1,5,'w')}
 }else if(act==='Basking'||act==='Warming up'){
 alpha(.25,()=>oval(x,z+5,13,5,'g'));for(let d of [-1,1])rect(x+d*9+sin(T*4),z-10,1,4,'g')
 }else if(act==='At the water')alpha(.5,()=>oval(x,z+6,6+round(sin(T*5)*3),2,'x'))
}
// The player can follow a recommendation directly to a placed object or a supply.
let historyPage=0,adviceIndex=0,personalAdvice=false;
function openTimeline(){historyPage=0;show('timeline')}
function fitHeader(t,y,fit){
 let p=t.pet;
 frame(X-84,y,168,48,'w','d','g');
 petSprite(p,X-62,y+24,2);
 let name=p.name||p.kind;
 txt(tw(name)>64?name.slice(0,9)+'...':name,X-37,y+7,'n','left');
 txt(fit.score+'%',X+76,y+5,'j','right',2);
 rect(X-37,y+24,112,6,'b');rect(X-36,y+25,round(1.1*fit.score),4,'l');
 txt(!fit.native?'Needs habitat care':fit.thriving?'Feels at home':'Room to grow',X-37,y+34,'c','left')
}
function openAdvice(i,personal){adviceIndex=i;personalAdvice=personal;show('advice')}
function fitView(t,personal){
 let p=t?.pet;if(!p)return show('stats');
 let fit=bayFit(t),y=modalBox(349,personal?'Personal likes':'Habitat fit');
 fitHeader(t,y,fit);
 let rows=personal?fit.likes:fit.rows;
 txt(personal?'Each favourite adds six points.':'Tap a row for a tip or a shortcut.',X,y+54,'c');
 rows.forEach((r,i)=>{
 let v=y+68+i*(personal?43:29),h=personal?40:26;
 frame(X-84,v,168,h,r.done?'#ddf2ba':'w',r.done?'j':'d',r.done?'m':'g');
 spr(r.icon,X-71,v+13);txt(r.title,X-59,v+9,'b','left');
 txt(r.points+'/'+r.cap,X+75,v+9,r.done?'j':'c','right');
 if(personal)txt(r.done?'Just right':r.item==='pack'?'Too warm':r.icon==='temp'?'Too cool':'Still missing',X-59,v+24,r.done?'j':'c','left');
 hit(r.title,X-84,v,168,h,()=>r.item==='likes'?show('likes'):openAdvice(i,personal))
 });
 txt(personal?'I choose these for myself.':'80% + species needs for confidence',X,y+243,'c');prizeLine(t,personal?'likes':'home',y+255);
 btn(personal?'Habitat fit':'Tank status',X-84,y+267,82,27,()=>show(personal?'fit':'stats'),'gold');
 btn(personal?'Profile':'History',X+2,y+267,82,27,personal?()=>show('pet'):openTimeline,'green','book')
}
function adviceView(t){
 if(!t?.pet)return show('stats');
 let fit=bayFit(t),a=(personalAdvice?fit.likes:fit.rows)[adviceIndex];if(!a)return show('fit');
 let y=modalBox(290,a.title);
 frame(X-83,y,166,74,'w','d','h');
 spr(a.icon,X-56,y+32,3);
 txt(a.points+' / '+a.cap,X+21,y+17,'j','center',2);
 txt(a.done?'All set':'Can improve',X+21,y+44,'b');
 textBlock(a.tip,X,y+87,153,'b','center',12);
 let item=a.item,loc=isTile(a.index),has=item in stock&&left(t,item)>0;
 let label=item==='clean'?'Show chores':loc?'Inspect '+tileName(t,a.index):item==='pack'?'Pack an item':item==='climate'?'Open the thermometer':item==='sunshelf'?'See the Sun shelf':has?'Place '+shortItem(item):item in stock?'Buy '+shortItem(item):'Back to tank';
 if(item in stock&&!loc)txt(has?left(t,item)+' in your supplies':stock[item][1]+' coins to buy',X,y+151,'j');
 btn(label,X-83,y+174,166,28,()=>{
 scene='home';tool='';dismiss();
 if(item==='clean'){tool='brush';task=t.chores.find(j=>j.i===a.index);return}
 if(loc)return examine(t,a.index);
 if(item==='climate')return openTemp();if(item==='sunshelf')return openSun();
 if(item==='pack'||has){tool=item;return}
 if(item in stock)openShop(item)
 });
 btn('Back',X-83,y+209,80,26,()=>show(personalAdvice?'likes':'fit'),'gold');
 btn('Done',X+3,y+209,80,26,dismiss,'gold')
}
function timelineView(t){
 if(!t)return dismiss();
 let a=t.garden||{hours:0,events:[]},id=gardenStage(t),y=modalBox(348,'Habitat history');
 let count=max(1,Math.ceil(a.events.length/4));historyPage=min(count-1,historyPage);
 frame(X-84,y,168,57,'n','a','t');
 txt(bayName()+'  /  '+gardenStages[id],X,y+7,'h');
 let limit=gardenHours[id+1]||72;
 rect(X-74,y+23,148,6,'k');rect(X-73,y+24,round(146*a.hours/limit),4,'m');
 txt(floor(a.hours)+'/'+limit+' h    Growth +'+id*5+'%',X,y+37,'w');
 hit('Habitat stages',X-84,y,168,57,()=>show('stages'));
 if(!a.events.length)textBlock('New changes will appear here as your habitat grows.',X,y+110,144);
 a.events.slice(4*historyPage,4*historyPage+4).forEach((e,j)=>{
 let v=y+63+46*j;
 frame(X-84,v,168,44,'w','d','h');
 spr(e.icon,X-72,v+11);txt(new Date(e.at).toLocaleDateString('en-GB')+'   '+clockText(e.at),X-59,v+6,'c','left');
 textBlock(e.text,X-76,v+19,153,'b','left',10)
 });
 btn('Newer',X-84,y+249,59,21,()=>historyPage=max(0,historyPage-1),historyPage?'gold':'off');
 txt((historyPage+1)+'/'+count,X,y+256);
 btn('Older',X+25,y+249,59,21,()=>historyPage=min(count-1,historyPage+1),historyPage<count-1?'gold':'off');
 btn('Tank status',X-84,y+275,82,24,()=>show('stats'),'gold');
 btn('Stages',X+2,y+275,82,24,()=>show('stages'),'green','leaf')
}
function stagesView(t){
 let y=modalBox(336,'Habitat stages'),g=gardenStage(t),p=t.pet,fit=bayFit(t);
 gardenStages.forEach((s,i)=>{
 let v=y+i*29;
 frame(X-84,v,168,26,i<=g?'#ddf2ba':'w',i===g?'j':'d','h');
 txt(s,X-76,v+9,'n','left');txt(gardenHours[i]+'h  +'+i*5+'%',X+76,v+9,'b','right')
 });
 txt('Earn hours even while away',X,y+123,'j');
 textBlock('Each stage adds 5% to food growth. Hours stay with this bay.',X,y+139,156,'b','center',10);
 let tests=[[p?.name,'Named resident'],[fit?.native,'Species needs met'],[fit?.score>=60,'Habitat fit at least 60%'],[(t.soiling||0)<25,'Dirt below 25%'],[p?.health>=50,'Health at least 50%']];
 tests.forEach(([ok,label],i)=>{txt(ok?'+':'-',X-75,y+174+i*14,ok?'j':'r');txt(label,X-64,y+174+i*14,'b','left')});
 btn('History',X-84,y+251,82,26,()=>show('timeline'),'gold');
 btn(p?'Habitat fit':'Tank status',X+2,y+251,82,26,()=>show(p?'fit':'stats'))
}
function eggNeeds(k,c){
 let list=needRows(k,c),off=tempOff(k,c),i=list.findIndex(a=>a[0]==='Warmth'),[lo,hi]=tempRange[k];
 // Everyone minds a tank that is too hot or cold, but it is only listed while it matters.
 if(off){let a=['Warmth',c.deg,...off>0?[hi,true]:[lo]];if(i<0)list.push(a);else list[i]=a}
 return list
}
const needUnit=label=>label==='Warmth'?'°C':label==='Clean water'?'%':'';
function needRows(k,c){
 if(isFish(k)!==!!c.water)return [[c.water?'Dry tank':'Water tank',0,1]];
 if(c.water&&isSea(k)!==!!c.sea)return [[c.sea?'Fresh water':'Seawater',0,1]];
 return ({
 Woodlouse:[['Soil',c.soil,1],['Leaf litter',c.leaves,1],['Cover',c.cover,3]],
 Snail:[['Soil',c.soil,1],['Leaf litter',c.leaves,1],['Moisture',c.moist,3]],
 Cricket:[['Grass tufts',c.grass,2],['Cover',c.cover,1]],
 Ladybird:[['Flower',c.flower,1],['Wet tiles',c.wet,1],['Greenery',c.green,5]],
 Frog:[['Full pond',c.pool,1],['Moisture',c.moist,5],['Cover',c.cover,3]],
 'Sand lizard':[['Sand',c.sand,1],['Warmth',c.deg,28],['Cover',c.cover,2],['Moisture',c.moist,2,true]],
 Butterfly:[['Flowers',c.flower,3],['Light',c.light,4],['Greenery',c.green,6]],
 Hedgehog:[['Leaf litter',c.leaves,3],['Log',c.log,1],['Cover',c.cover,8]],
 Newt:[['Full pond',c.pool,1],['Reeds',c.reeds,1],['Moss',c.moss,1],['Warmth',c.deg,20,true]],
 Firefly:[['Reeds',c.reeds,1],['Moss',c.moss,1],['Moisture',c.moist,6]],
 'Field mouse':[['Grass tufts',c.grass,3],['Log',c.log,1],['Seed pile',c.seeds,1]],
 Toad:[['Full pond',c.pool,1],['Log',c.log,1],['Light',c.light,2,true]],
 Spider:[['Branch',c.branch,1],['Twigs',c.twigs,1],['Cover',c.cover,5]],
 Gecko:[['Branch',c.branch,1],['Burrow',c.burrow,1],['Warmth',c.deg,28]],
 'Hermit crab':[['Sand',c.sand,1],['Shell',c.shell,1],['Water',c.wet,1],['Warmth',c.deg,22]],
 Scorpion:[['Sand',c.sand,1],['Rocks',c.rock,2],['Warmth',c.deg,24],['Moisture',c.moist,0,true]],
 Axolotl:[['Large tank',c.big,1],['Large pond',c.lake,1],['Warmth',c.deg,18,true]],
 Earthworm:[['Soil',c.soil,3],['Moisture',c.moist,6],['Light',c.light,3,true]],
 'Moss sprite':[['Moss',c.moss,6],['Log',c.log,1]],
 'Ember drake':[['Hot stones',c.rock+c.slab,2],['Warmth',c.deg,36]],
 Stickleback:[['Pondweed',c.pondweed,2],['Sand',c.sand,3],['Clean water',c.clean,CLOUDY]],
 Minnow:[['Gravel',c.gravel,4],['Water plants',weeds(c),2],['Clean water',c.clean,CLOUDY]],
 Bullhead:[['Den stones',c.riverstones,2],['Gravel',c.gravel,4],['Clean water',c.clean,CLOUDY]],
 Perch:[['Driftwood',c.driftwood,1],['Water plants',weeds(c),2],['Gravel',c.gravel,3],['Clean water',c.clean,CLOUDY]],
 'Crucian carp':[['Water plants',weeds(c),3],['Floating plant',floatPlants(c),1],['Sand',c.sand,4],['Clean water',c.clean,CLOUDY]],
 'Arctic char':[['Gravel',c.gravel,6],['Cobbles',c.cobbles,2],['Warmth',c.deg,14,true],['Clean water',c.clean,CLOUDY]],
 Eel:[['Den stones',c.riverstones,2],['Sand',c.sand,4],['Light',c.light,3,true],['Clean water',c.clean,CLOUDY]],
 'Shore crab':[['Seaweed',seaweeds(c),2],['Sand',c.sand,4],['Clean water',c.clean,CLOUDY]],
 'Beadlet anemone':[['Rocks',c.rock,2],['Mussel bed',c.mussels,1],['Clean water',c.clean,CLOUDY]],
 Shanny:[['Rock shelves',c.seashelf,2],['Barnacles',c.barnacles,1],['Clean water',c.clean,CLOUDY]],
 Starfish:[['Mussel bed',c.mussels,2],['Sand',c.sand,3],['Clean water',c.clean,CLOUDY]],
 Lumpsucker:[['Rocks',c.rock,2],['Kelp',c.kelp,2],['Clean water',c.clean,CLOUDY]],
 Seahorse:[['Seaweed',seaweeds(c),3],['Mooring rope',c.rope,1],['Clean water',c.clean,CLOUDY]],
 'Stag beetle':[['Rotting logs',c.rotlog,2],['Soil',c.soil,4],['Light',c.light,3,true]],
 'Hazel dormouse':[['Hazel',c.hazel,2],['Honeysuckle',c.honeysuckle,1],['Cover',c.cover,4]],
 'Slow worm':[['Tin sheet',c.tinsheet,1],['Compost',c.compostheap,1],['Soil',c.soil,4]],
 'Leopard slug':[['Shelf fungi',c.shelffungi,1],['Rotting log',c.rotlog,1],['Moisture',c.moist,4]],
 'Dart frog':[['Mist machine',c.mistbar,1],['Bromeliads',c.bromeliad,2],['Moisture',c.moist,4],['Warmth',c.deg,22]],
 'Leaf insect':[['Mist machine',c.mistbar,1],['Guavas',c.guava,2],['Warmth',c.deg,22]],
 Chameleon:[['Mist machine',c.mistbar,1],['Lianas',c.liana,2],['Light',c.light,4],['Warmth',c.deg,24]],
 'Giant millipede':[['Mist machine',c.mistbar,1],['Leaf litter',c.leaves,3],['Rotting log',c.rotlog,1]],
 'Bearded dragon':[['Desert lamp',c.dunesun,1],['Rocks',c.rock,2],['Stone ledge',c.sandledge,1],['Warmth',c.deg,30]],
 Jerboa:[['Desert lamp',c.dunesun,1],['Sand',c.sand,4],['Saltbushes',c.saltbush,2],['Warmth',c.deg,24]],
 'Desert beetle':[['Desert lamp',c.dunesun,1],['Stone ledge',c.sandledge,1],['Moisture',c.moist,1,true]],
 Tortoise:[['Desert lamp',c.dunesun,1],['Marigolds',c.marigold,2],['Saltbushes',c.saltbush,1],['Warmth',c.deg,24]]
 })[k]
}
