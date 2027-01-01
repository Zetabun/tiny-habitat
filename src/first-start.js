// Where a new game begins. Before the first trap, the shopkeeper asks who the player would love to meet first.
// The answer picks the first spot, the trap on loan, the first tank and the first few hints. Everything else opens as usual, in the same order.
// state.start holds the answer. A game without it began before there was a choice, and works like 'wood'.
// To add a start, give it a spot in the first area, a trap, and two or more critters in `finds` that are cheap to house (see chances in trapping.js).
const firstStarts={
 wood:{name:'Woodland floor',icon:'leaves',spot:0,trap:0,finds:['Woodlouse','Snail','Cricket'],faces:['Snail','Woodlouse','Hedgehog'],about:'Snails, woodlice and other shy leaf dwellers.',note:'Good for beginners',go:'Start with the leaf litter',look:'Look in the leaf litter',hush:'Look, tiny paw prints!'},
 meadow:{name:'Sunny meadow',icon:'flower',spot:1,trap:1,finds:['Cricket','Ladybird'],faces:['Ladybird','Cricket','Butterfly'],about:'Crickets, ladybirds and, later, butterflies.',note:'Flowers and sunshine',go:'Start at the clearing',look:'Look in the clearing',hush:'Look, the grass moved!'},
 stream:{name:'Clear stream',icon:'pondweed',spot:2,trap:3,finds:['Stickleback','Minnow'],faces:['Minnow','Stickleback','Minnow'],about:'Little river fish, in a tank full of water.',note:'Calm to watch',go:'Start at the brook',look:'Look in the brook',hush:'Look, tiny ripples!'}
};
const startOf=(s=state)=>firstStarts[s.start]?s.start:'wood',startPlan=()=>firstStarts[startOf()];
// The choice can be changed until the first trap is set.
const canStart=()=>firstTrip()&&!state.known.length&&!state.tanks.length;
function openStart(){show(canStart()?'firststart':'wild')}
// The shopkeeper lends the trap and two lots of bait. The old basket always comes too, so the rest of the forest can be tried later.
function startTrip(k){
 let w=wildStock();
 if(firstTrip()){
 // Changing the answer hands back what was lent for the last one.
 if(k&&canStart()){if(state.start&&state.start!==k){w.traps=[false,false,false];delete w.fish}state.start=k}
 let q=startPlan();w.traps[0]=w.traps[q.trap]=true;if(q.trap===FISHTRAP){w.fish=true;rodKnown()}
 w.bait[0]=max(2,w.bait[0]);spotID=q.spot;trapID=q.trap;lureID=0;mapPeek=null;mapSide=0;mapFish=q.trap===FISHTRAP;save()
 }
 show('wild')
}
// Chances for the very first catch: only those who are easy to house, and who live where the trap is.
function firstWeights(pool,weights){
 for(let list of [startPlan().finds,starters]){let a=weights.map((v,i)=>list.includes(kinds[pool[i]])?v:0);if(a.some(Boolean))return a}
 return weights
}
// The first tank is on the house. For a fish it is already full of water.
function firstTank(){
 let t=newTank(now()),p=carriedOne();if(!state.tanks.length&&startOf()==='stream'&&p&&isFish(p.kind))t.water=1;
 return t
}
// Until three species are home, the next trap goes back to the spot the player chose, while somebody easy to house is still to be met there.
// Any longer and the rest of the map waits: a game that stayed in the meadow took twice as long to open the Wetland.
function leanTrip(){
 let q=startPlan();if(startOf()==='wood'||state.known.length>2||!state.wild?.traps[q.trap]||spotShut(q.spot))return null;
 return q.finds.some(k=>!met(k))?{spot:q.spot,trap:q.trap}:null
}
// Somebody who began with fish hears about life on land as well, once two kinds of fish are home.
function landTip(){
 if(!state.guide||startOf()!=='stream'||state.known.length<2||state.known.some(k=>!isFish(k))||state.wild?.set||carrierFull()||menuShut('Map'))return [];
 return [['There is plenty to meet on land too. Your old basket will do. Tap here to set it in the leaf litter.',()=>{mapFish=false;spotID=0;landTrap();openMap()}]]
}
// One picture for each card: the same woods as on the next page, or a look under the water.
function startPicture(k,x,y,w,h){
 clipTo(x,y,w,h,()=>{
 if(k==='stream')riverScene(x,y,w,h);else{let mid=X;X=x+83;try{inSeason(()=>woodland(y-20,firstStarts[k].spot,null))}finally{X=mid}}
 firstStarts[k].faces.forEach((a,i)=>{
 let wet=k==='stream',u=x+[30,w/2+4,w-28][i]+(wet?round(sin(T*.6+i*2)*9):round(sin(T*.5+i*2)*3)),v=y+h-(wet?[30,20,34][i]:a==='Butterfly'?28:a==='Hedgehog'?15:13)+(wet||a==='Butterfly'?round(sin(T*1.7+i)*2):0),p={kind:a,coat:0,seed:i*3};
 if(wet)fishArt(p,u,v,1,cos(T*.6+i*2)<0,false,false);else petSprite(p,u,v,1,i===2,{},false)
 })
 })
}
function startView(){
 let y=modalBox(340,'Choose your start'),x=X-85;
 textBlock('Who would you love to meet first?',X,y,170,'b');
 keys(firstStarts).forEach((k,i)=>{
 let q=firstStarts[k],v=y+15+i*89,now=state.start===k;
 frame(x,v,170,86,now?'#e1f3bc':'w',now?'j':'d',now?'m':'g');startPicture(k,x+3,v+3,164,45);rect(x+3,v+48,164,1,now?'j':'d');
 txt(q.name,x+7,v+52,'j','left');spr('goto',X+79,v+66);textBlock(q.about,x+7,v+63,148,'b','left',10);
 {let w=tw(q.note)+8;box(x+5,v+5,w,11,'k',2);txt(q.note,x+5+w/2,v+7,'h')}
 hit(q.name,x,v,170,86,()=>{chime(740);startTrip(k)})
 });
 txt('You can meet all the others later.',X,y+284,'c')
}
