// Every species, and each of its extra kinds, has one habit of its own, true to life. Seeing it fills in its page.
// The first twenty are drawn in habits.js, every fish in fish-habits.js and the other extra kinds at the end of this file. only: the gender that does it.
// at: things in the tank where it happens, best first. Without a list it can happen anywhere. up: how far above the ground each one is.
// Every fact needs a source, listed in Phase 41 and Phase 45 of docs/HISTORY.md.
const signatures={
 Woodlouse:{name:'Drinks with its tail',at:['dish'],hint:'Give it a dish with water in it.',fact:'It can sip up water with two little spikes at its back end.'},
 Snail:{name:'Rasps a leaf',at:['leaves','clover'],hint:'Give it leaf litter or clover to eat.',fact:'Its tongue is covered in tiny teeth and works like a file.'},
 Cricket:{name:'Cleans its feelers',hint:'It needs nothing special. Watch its feelers.',fact:'It bends each feeler down to its mouth to keep it clean.'},
 Ladybird:{name:'Climbs to the top',at:['grass','reeds','clover'],hint:'Give it a grass tuft, reeds or clover to climb.',fact:'It walks up a stem to the very top, then flies away.'},
 Frog:{name:'Swallows with its eyes',hint:'It needs nothing special. Watch its eyes after a meal.',fact:'It pulls its eyes down to help push food to its throat.'},
 'Sand lizard':{name:'Digs in the sand',at:['sand'],hint:'Give it sand to dig in.',fact:'It digs its own burrows. Females dig a few to test before laying.'},
 Butterfly:{name:'Flashes its eyes',at:['flower','nettle','thrift','lily'],hint:'Give it a flower or nettles to rest on.',fact:'Snapping open four big eye marks startles hungry birds.'},
 Hedgehog:{name:'Froths over its spines',hint:'It needs nothing special. Watch it meet a new smell.',fact:'A new smell can make it froth and lick its spines. Why is a puzzle.'},
 Newt:{name:'Wraps an egg',only:'Female',at:['reeds','lily','cotton'],hint:'Only females do this. Give her reeds or a star lily.',fact:'She folds a leaf over every egg with her back feet.'},
 Firefly:{name:'Lights up a stem',only:'Female',at:['reeds','grass','branch'],hint:'Only females do this. Give her reeds or a grass tuft.',fact:'A female glow-worm climbs a stem and holds up her light.'},
 'Field mouse':{name:'Builds a signpost',hint:'It needs nothing special. Watch it carry things about.',fact:'It piles up leaves and twigs to mark a place to come back to.'},
 Toad:{name:'Eats its old skin',hint:'It needs nothing special. Watch it when it is awake.',fact:'Its old skin comes away in rags, and it eats them.'},
 Spider:{name:'Waits at its door',at:['heather','twigs','branch'],hint:'Give it heather, twigs or a branch to dig beside.',fact:'It hides in a burrow lined with silk, with trip threads outside.'},
 Gecko:{name:'Changes its shade',hint:'It needs nothing special. Watch its skin.',fact:'It turns paler or darker to match the ground beneath it.'},
 'Hermit crab':{name:'Grazes on seaweed',at:['rock','driftwood','cobbles','shell'],hint:'Give it a rock or driftwood where weed can grow.',fact:'It likes to graze where fine, hairy seaweed grows.'},
 Scorpion:{name:'Combs the ground',hint:'It needs nothing special. Watch beneath its body.',fact:'Two combs under its body taste and feel the ground.'},
 Axolotl:{name:'Gulps down its food',at:['pond'],hint:'Keep its pond full of water.',fact:'It opens its mouth so fast that food rushes in with the water.'},
 Earthworm:{name:'Pulls in a leaf',at:['leaves'],hint:'Give it leaf litter.',fact:'It pulls leaves into its burrow, mostly by the tip.'},
 'Moss sprite':{name:'Hangs dew lanterns',at:['moss','shroom','log'],hint:'Give it moss, a mushroom or a log.',fact:'They say it hangs up drops of dew to light the way home.'},
 'Ember drake':{name:'Warms a stone',at:['rock','slab'],hint:'Give it a rock or a flat slab.',fact:'They say it keeps one stone warm for each of its friends.'},
 'Garden spider':{name:'Waits in its web',at:['sage','heather','branch','twigs'],hint:'Give it sage, heather, a branch or twigs to hang a web on.',fact:'It waits head down in the middle and feels for a tremble.'},
 'Wasp spider':{name:'Weaves a zigzag',at:['grass','reeds','heather'],hint:'Give it a grass tuft, reeds or heather for its web.',fact:'It weaves a thick white zigzag down its web, low in long grass.'},
 'Zebra spider':{name:'Pounces',hint:'It spins no web, so it needs nothing special. Watch it hunt.',fact:'It creeps up, then leaps on its prey with a safety thread.'},
 'Common lizard':{name:'Flattens in the sun',at:['cork','log','driftwood','stump'],hint:'Give it cork bark or a log to lie on.',fact:'It spreads itself flat on a log to soak up more sun.'},
 'Wall lizard':{name:'Basks on the stones',at:['cobbles','rock','slab'],hint:'Give it cobbles, a rock or a flat slab.',fact:'It basks on sunny walls and rocks, never far from a crack.'},
 'Green lizard':{name:'Climbs the plants',at:['ivy','heather','branch','berry'],hint:'Give it ivy, heather, a branch or a berry bush.',fact:'It climbs up into bushes to bask among the leaves.'},
 'Small tortoiseshell':{name:'Opens to the sun',at:['nettle','flower','thrift','clover'],hint:'Give it nettles or a flower to settle on.',fact:'It holds its wings wide open to warm up in the sun.'},
 'Large blue':{name:'Lays on wild thyme',at:['thyme'],hint:'Plant wild thyme. It is the plant it needs most.',fact:'It lays on thyme buds. Later, red ants carry its caterpillars home.'},
 Swallowtail:{name:'Flutters as it feeds',at:['flower','parsley','thrift','clover','thyme'],hint:'Give it a flower or milk-parsley.',fact:'It keeps beating its wings while it drinks from a flower.'},
 'Pool frog':{name:'Suns by the water',at:['pond'],hint:'Give it a pond with water in it.',fact:'It loves to bask beside the water, even on the hottest days.'},
 'Tree frog':{name:'Climbs the glass',hint:'It needs nothing special. Watch the glass near the back.',fact:'Sticky pads on its toes help it climb high up into trees.'},
 'Moor frog':{name:'Turns blue',at:['pond','cotton','moss','reeds'],hint:'Only grown males do this, and only in spring. Give him a pond or moss.',fact:'Males turn blue for just a few days, when it is time to pair up.'},
 Stickleback:{name:'Glues a nest',only:'Male',at:weedBed,hint:'Only males do this. Give him a water plant to build with.',fact:'He sticks bits of plant together with a glue his own body makes.'},
 Minnow:{name:'Goes to take a look',hint:'It needs nothing special. Watch it when it is awake.',fact:'When a pike comes near, a few swim up, look, and turn back.'},
 Bullhead:{name:'Guards the doorway',only:'Male',at:['riverstones'],hint:'Only males do this. Give him den stones.',fact:'Eggs hang under his stone, and he stays with them until they hatch.'},
 Perch:{name:'Drapes an egg ribbon',only:'Female',at:['driftwood',...weedBed],hint:'Only females do this. Give her driftwood or a water plant.',fact:'Her eggs come out in one long, lacy ribbon.'},
 'Crucian carp':{name:'Saves its breath',hint:'It needs nothing special. Watch for it to go very still.',fact:'Under winter ice it can live for months with no oxygen at all.'},
 'Arctic char':{name:'Digs in the gravel',only:'Female',at:['gravel'],hint:'Only females do this. Leave some gravel clear for her.',fact:'She scoops a hollow, lays her eggs, then fans gravel over them.'},
 Eel:{name:'Follows a scent',hint:'It needs nothing special. Watch its nose at night.',fact:'It has one of the best noses of any fish.'},
 'Shore crab':{name:'Keeps time with the tide',hint:'It needs nothing special. Watch it when it is awake.',fact:'Its body follows the tides, even in a tank that has none.'},
 'Beadlet anemone':{name:'Shows its blue beads',hint:'It needs nothing special. Watch it when it is open.',fact:'A ring of blue beads can sting. It uses them to push rivals away.'},
 Shanny:{name:'Finds its way home',at:['seashelf'],hint:'Give it a rock shelf to come home to.',fact:'It learns the shore around it, and can find its own hole again.'},
 Starfish:{name:'Opens a mussel',at:['mussels'],hint:'Give it a mussel bed for its supper.',fact:'Hundreds of tiny tube feet pull the shell apart, bit by bit.'},
 Lumpsucker:{name:'Holds on in a storm',at:['rock'],hint:'Give it a rock to hold on to.',fact:'Its belly fins make a sucker, so waves cannot wash it away.'},
 Seahorse:{name:'Changes colour',at:['wrack','kelp','dulse','sealettuce'],hint:'Give it seaweed to hide in.',fact:'It can match the weed around it, so it is very hard to spot.'},
 'Stag beetle':{name:'Laps up tree sap',at:['rotlog','log','stump'],hint:'Give it a rotting log, a log or a stump.',fact:'A grown one cannot chew. It drinks with a feathery orange tongue.'},
 'Hazel dormouse':{name:'Opens a hazelnut',at:['hazel','branch'],hint:'Give it a hazel or a branch.',fact:'It turns the nut as it gnaws, and leaves a smooth round hole.'},
 'Slow worm':{name:'Blinks at you',at:['tinsheet','leaves'],hint:'Give it a tin sheet or leaf litter.',fact:'A snake has no eyelids, so it can never blink. This lizard can.'},
 'Leopard slug':{name:'Follows its nose home',at:['rotlog','log','stump'],hint:'Give it a log or a stump.',fact:'It can find its way back to its hideaway by smell alone.'},
 'Dart frog':{name:'Gives a tadpole a ride',at:['bromeliad','dish','pond'],hint:'Give it a bromeliad or a dish.',fact:'The father carries each tadpole on his back to a tiny pool.'},
 'Leaf insect':{name:'Rocks like a leaf',at:['guava','berry','liana'],hint:'Give it a guava or a liana.',fact:'It sways from side to side, so it looks like a leaf in the wind.'},
 Chameleon:{name:'Shoots its tongue',at:['liana','branch','orchid'],hint:'Give it a liana or a branch.',fact:'Its tongue can reach about twice as far as its body is long.'},
 'Giant millipede':{name:'Curls in a coil',at:['leaves','rotlog','log'],hint:'Give it leaves or a log.',fact:'Its hard back is on the outside, and all its legs are safe inside.'},
 'Bearded dragon':{name:'Waves an arm',at:['rock','sandledge'],hint:'Give it a rock or a stone ledge.',fact:'A slow wave tells a bigger dragon that it does not want to quarrel.'},
 Jerboa:{name:'Hops on two feet',at:['saltbush','sand'],hint:'Give it a saltbush or sand.',fact:'It hops on its long back feet, and its tail keeps it steady.'},
 'Desert beetle':{name:'Plays dead',at:['sandledge','rock','sand'],hint:'Give it a stone ledge or sand.',fact:'When something scares it, it rolls over and lies still, legs in the air.'},
 Tortoise:{name:'Shuts its front door',at:['marigold','saltbush'],hint:'Give it a marigold or a saltbush.',fact:'It pulls in its head, then its front legs close the gap like a door.'},
 'Ninespine stickleback':{name:'Fans the eggs',only:'Male',at:weedBed,hint:'Only males do this. Give him a water plant.',fact:'He beats his fins to send fresh water over the eggs.'},
 'Greek stickleback':{name:'Melts into the weed',at:weedBed,hint:'Give it a water plant to hide in.',fact:'It stays among the plants and is hardly ever seen in the open.'},
 'Brook stickleback':{name:'Dives into the bed',at:['sand'],hint:'Leave some sand clear for it.',fact:'It can wriggle into soft mud and stay there for half an hour.'},
 'Swamp minnow':{name:'Weaves through stems',at:weedBed,hint:'Give it a water plant to swim through.',fact:'It lives in small ponds that are thick with plants.'},
 'Fathead minnow':{name:'Scrubs the ceiling',only:'Male',at:['riverstones','driftwood','slab'],hint:'Only males do this. Give him den stones, a slab or driftwood.',fact:'He cleans the roof of his nest with a soft pad on his head.'},
 'Blackside dace':{name:'Grazes on a stone',at:['cobbles','rock','slab','riverstones'],hint:'Give it cobbles, a rock or a flat slab.',fact:'It eats mostly algae, the green film that grows on stones.'},
 'Alpine bullhead':{name:'Hunts along the bed',hint:'It needs nothing special. Watch it at night.',fact:'It hunts at night, but by day in the dark Arctic winter.'},
 'Mottled sculpin':{name:'Turns upside down',only:'Female',at:['riverstones','slab','driftwood'],hint:'Only females do this. Give her den stones or a slab.',fact:'She flips over to stick her eggs to the roof of the nest.'},
 'Lez bullhead':{name:'Stands its ground',hint:'It needs nothing special. Watch it when it is awake.',fact:'It guards a small patch of river and chases others away.'},
 Ruffe:{name:'Puts its spines up',hint:'It needs nothing special. Watch it when it is awake.',fact:'When something grabs it, it goes stiff and lifts every sharp spine.'},
 'Yellow perch':{name:'Joins the school',hint:'It needs nothing special. Watch it when it is awake.',fact:'Yellow perch swim in schools, and look for food together.'},
 Asprete:{name:'Home under its stone',at:['riverstones','slab','cobbles'],hint:'Give it den stones, a slab or cobbles.',fact:'It hunts at night, and is back under the same stone by morning.'},
 Tench:{name:'Feels about in the mud',at:['sand','gravel'],hint:'Leave some sand or gravel clear for it.',fact:'A short feeler at each corner of its mouth helps it find food.'},
 Goldfish:{name:'Turns wild again',hint:'It needs nothing special. Watch its colour.',fact:'When pet goldfish breed in the wild, later ones can turn olive again.'},
 'Gengoro-buna':{name:'Sieves the water',hint:'It needs nothing special. Watch for a wide open mouth.',fact:'Its gills hold around 100 fine combs that catch tiny floating plants.'},
 'Brook trout':{name:'Snaps up an insect',hint:'It needs nothing special. Watch it when it is awake.',fact:'It eats water insects of every age, from grub to grown fly.'},
 'Windermere charr':{name:'Hunts water fleas',hint:'It needs nothing special. Watch it when it is awake.',fact:'It feeds far from the shore, where the other fish seldom go.'},
 'Bull trout':{name:'Swims upstream',hint:'It needs nothing special. Watch it when it is awake.',fact:'Some live in big rivers, then swim up small streams to breed.'},
 'American eel':{name:'Climbs a wet wall',at:['rock','driftwood','slab'],hint:'Give it a rock, a slab or driftwood to climb.',fact:'Young ones can climb a wall with just a trickle of water on it.'},
 'Japanese eel':{name:'Escapes tail first',hint:'It needs nothing special. Watch it at night.',fact:'A young one that is swallowed can slip out through the gills, tail first.'},
 'Longfin eel':{name:'Ripples its long fin',hint:'It needs nothing special. Watch it at night.',fact:'The fin on its back starts much further forward than the one below.'},
 'Edible crab':{name:'Digs for its supper',hint:'It needs nothing special. Watch it when it is awake.',fact:'It digs a wide pit in the sand to reach shells hidden below.'},
 'Velvet crab':{name:'Paddles off the bottom',hint:'It needs nothing special. Watch it when it is awake.',fact:'Its flat back legs work as paddles, so it can really swim.'},
 'Sally Lightfoot':{name:'Grows its bright spots',hint:'It needs nothing special. Watch its colour.',fact:'Young ones are dark. The red spots spread with each new shell.'},
 'Snakelocks anemone':{name:'Turns to the sun',hint:'It needs nothing special. Watch it when it is open.',fact:'Algae inside it use sunlight to make food, and share it.'},
 'Dahlia anemone':{name:'Hides as a heap',hint:'It needs nothing special. Watch it when it is open.',fact:'With gravel stuck all over it, a closed one is very hard to see.'},
 'Starlet anemone':{name:'Sinks into the mud',hint:'It needs nothing special. Watch it when it is open.',fact:'It lives in the mud, with a ring of tentacles on top.'},
 'Tompot blenny':{name:'Guards his front door',only:'Male',at:['seashelf','cave','rock'],hint:'Only males do this. Give him a rock shelf, a cave or a rock.',fact:'He may look after the eggs of several females at once.'},
 'Montagu\'s blenny':{name:'Nips barnacle feet',at:['barnacles'],hint:'Give it barnacles to nibble.',fact:'A barnacle waves its feet to feed. This fish is quicker.'},
 'Butterfly blenny':{name:'Raises a false eye',hint:'It needs nothing special. Watch it when it is awake.',fact:'The ringed spot on its back fin looks just like a big eye.'},
 'Cushion star':{name:'Eats inside out',hint:'It needs nothing special. Watch it when it is awake.',fact:'It slides its stomach out over its food, then pulls it back in.'},
 'Ochre star':{name:'Makes room on the rock',at:['mussels'],hint:'Give it a mussel bed for its supper.',fact:'It eats so many mussels that other animals find a space.'},
 'Sunflower star':{name:'Hurries along',hint:'It needs nothing special. Watch it when it is awake.',fact:'It can cross a metre in a minute. That is fast for a starfish.'},
 'Pacific lumpsucker':{name:'Glows in blue light',hint:'It needs nothing special. Watch it when it is awake.',fact:'In blue light its sucker glows green. Nobody is sure why.'},
 'Spiny lumpsucker':{name:'Shows off its cones',hint:'It needs nothing special. Watch it when it is awake.',fact:'Rows of hard, bony cones cover it from nose to tail.'},
 'Smooth lumpsucker':{name:'Follows a jellyfish',hint:'It needs nothing special. Watch it when it is awake.',fact:'Jellyfish and comb jellies are what it likes best.'},
 'Knysna seahorse':{name:'Picks a stone basket',hint:'It needs nothing special. Watch it when it is awake.',fact:'In one marina, many choose wire baskets of stones over grass.'},
 'White\'s seahorse':{name:'Dances good morning',hint:'It needs nothing special. Watch it when it is awake.',fact:'A pair greets every morning, and the dance lasts about six minutes.'},
 'Big-belly seahorse':{name:'Blows up his pouch',only:'Male',hint:'Only males do this. Watch him when he is awake.',fact:'He pumps his pouch full of water to show her how big it is.'}
};
const signatureOf=p=>p&&signatures[idOf(p)]||null,signUp={cork:16,log:18,driftwood:13,stump:14,cobbles:15,rock:20,slab:12,ivy:4,berry:4,heather:4,branch:4,nettle:14,flower:12,thrift:12,clover:12,thyme:13,parsley:13,rotlog:13,hazel:12,tinsheet:11};
// A habit's own name, or one of the two that every kind shares.
const actName=(p,a)=>a===2?signatureOf(p)?.name:profileOf(p.kind).acts[a];
const canSign=p=>!!signatureOf(p)&&[undefined,p.gender].includes(signatureOf(p).only)&&p.food>=35&&p.drink>=25&&(idOf(p)!=='Moor frog'||!p.moonlit&&tintId(p)==='Moor frog');
// A species with several kinds keeps this for each kind. The others keep it on the species page.
const signPage=p=>breeds[p.kind]?entry(p).kin[idOf(p)]:entry(p),seenSign=id=>{let e=state.log?.[baseOf(id)];return breeds[baseOf(id)]?e?.kin?.[id]?.sign:e?.sign};
// With no place of its own, a habit happens wherever it stops. The tree frog has its own path up the glass.
const signAnywhere=p=>!!signatureOf(p)&&!signatureOf(p).at&&idOf(p)!=='Tree frog'&&canSign(p);
// Some stops are for its own habit, when the tank has somewhere to do it: every fourth for the extra kinds.
// For the first twenty it is every eighth, or it could take the only stop where somebody does one of the ordinary two.
// The seventh of the eight was measured as the one that delays those the least.
const signTurn=(n,p)=>p.breed?((n%4)+4)%4===2:((n%8)+8)%8===7;
function signTile(t,p,n=2){
 for(let o of signatureOf(p)?.at||[]){let spots=t.cells.flatMap((a,i)=>(grounds.includes(o)?a.g===o&&!a.o:a.o===o)&&(!['pond','dish'].includes(o)||a.w>0)?[i]:[]);if(spots.length)return spots[(floor(n/4)+p.seed)%spots.length]}
 return -1
}
// Where it stands for its habit, or null when this stop is an ordinary one.
function signPoint(t,p,n){
 if(!signTurn(n,p)||!signatureOf(p)?.at||!canSign(p))return null;
 let i=signTile(t,p,n);if(i<0)return null;
 let A=area(t),[x,y,o]=residentPoint(t,i),id=idOf(p);
 if(id==='Axolotl')return [x,y,'sign'];
 if(id==='Woodlouse')return [x+(x>A.l+A.w-36?-21:21),y-2,'sign'];
 if(o==='pond'){let low=y+18<A.top+A.h-9;return [x+(p.seed%2?6:-6),low?y+18:y-20,'sign']}
 if(id==='Garden spider')y-=15;else if(id==='Wasp spider')y-=8;else if(p.breed||['Butterfly','Hermit crab','Ember drake'].includes(id))y-=signUp[o]||0;
 return [clamp(x,A.l+20,A.l+A.w-20),max(A.top+16,y),'sign']
}
// A whole sprite turned a quarter, so that every pixel stays square. 1 points its head down, -1 up.
function turned(p,x,y,s,way){ctx.save();ctx.translate?.(x,y);ctx.rotate?.(way*Math.PI/2);petSprite(p,0,0,s,false);ctx.restore()}
const shade=(x,y,s)=>oval(x,y+5*s,6*s,2*s,'#12232e64');
function sunGlow(x,y,s){let q=.5+.5*sin(T*1.6);alpha(.1+.07*q,()=>{oval(x,y+3*s,18*s,8*s,'g');oval(x,y+3*s,12*s,5*s,'h')});for(let j=0;j<3;j++){let b=(T*.35+j/3)%1;alpha(.7*(1-b),()=>rect(x+(j-1)*8*s+sin(b*6+j)*2,y-(7+b*8)*s,1,2,'g'))}}
// Draws the habit and the critter. m.sign runs from 0 to 1 while it lasts.
function signArt(t,m,x,z,s){
 let p=t.pet,id=idOf(p),d=m.flip?-1:1,v=m.sign??.5;
 if(habitArt[id]){
 // Room for whatever is in front of it. A woodlouse always turns its back to the dish.
 let A=area(t);if(id==='Woodlouse'){let i=signTile(t,p,2);if(i>=0)d=residentPoint(t,i)[0]<x?1:-1}else if(x>A.l+A.w-30)d=-1;else if(x<A.l+30)d=1;
 return habitArt[id](p,x,z,s,d,v,t)
 }
 if(id==='Garden spider'||id==='Wasp spider'){
 let wasp=id==='Wasp spider',shake=v>.55&&v<.8?round(sin(T*30)):0,r=(wasp?13:16)*s;x+=shake;
 // Two threads hold the web to the plant.
 for(let e of [-1,1])line(x+e*r*.7,z+r*.57,x+e*r*.45,z+r*.95,'w');webArt(x,z,r,1);
 if(wasp)for(let e of [-1,1])for(let j=0;j<6*min(1,v*2.5);j++){let a=x+(j%2?-2:2)*s;line(a,z+e*(7+j)*s,x+(j%2?2:-2)*s,z+e*(8+j)*s,'w',max(1,s))}
 else if(v>.45){let u=x+10*s,w=z+7*s;rect(u-1,w-1,3,2,'k');dot(u-1+floor(T*20)%3,w-2,'x')}
 return turned(p,x,z,s,1)
 }
 if(id==='Zebra spider'){
 if(x>X+20)d=-1;else if(x<X-20)d=1;
 // Creep, crouch, leap, then climb back along the thread.
 let far=22*s,hop=v<.3?v/.3*.15:v<.48?.15:v<.62?.15+.85*(v-.48)/.14:v<.78?1:max(0,1-(v-.78)/.2),up=v>=.48&&v<.62?sin((v-.48)/.14*Math.PI)*11*s:0,low=v<.48?s:0;
 let a=x+d*far*hop+(v>.32&&v<.48?round(sin(T*28)*.7):0),b=z+low-up;
 shade(a,z,s);if(v>.48)line(x-d*4*s,z+3*s,a-d*8*s,b,'w');
 if(v<.6)spr('bug',x+d*(far+7*s),z+s+round(sin(T*9)),s,d>0);else if(v<.72)for(let j=0;j<4;j++)rect(a+d*8*s+(j-1.5)*4*s,z-(3+(v-.6)*40+j%2*2)*s,s,s,j%2?'g':'h');
 return petSprite(p,a,b,s,d<0)
 }
 if(id==='Common lizard'){
 sunGlow(x,z,s);let name='Common lizard flat',fur={...tintOf(p),...furOf(p)};
 if(p.moonlit)alpha(.3,()=>oval(x,z+s,12*s,5*s,'#c9d4ff'));spr(name,x,z+2*s,s,m.flip,fur);markArt(p,name,x,z+2*s,s,m.flip,fur);if(p.moonlit)moonDust(x,z,s,(p.seed||0)%7);return
 }
 if(id==='Wall lizard'){sunGlow(x,z,s);return petSprite(p,x,z-(sin(T*2.2)>.5?s:0),s,m.flip)}
 if(id==='Green lizard'){
 // A long stem bends under its weight. Some leaves are behind it, and some in front, so that it looks out from among them.
 let up=round(13*min(1,v*3,(1-v)*5))*s,sway=round(sin(T*1.7)),bend=h=>x+round(sway*h/34+sin(h/8)*2),part=front=>{for(let j=0;j<9;j++)if((j%3===1)===front){let h=(j*4-2)*s,e=j%2?-1:1;leaf(bend(h)+e*(front?4*s:0),z+8*s-h+round(sin(T*1.4+j)*.6),e,round((front?6:8)*s),j%2?'j':'l','m')}};
 for(let h=0;h<34*s;h++)rect(bend(h),z+8*s-h,2,1,h%5?'j':'l');part(false);turned(p,x+sway,z-up,s,-1);part(true);
 return
 }
 if(id==='Small tortoiseshell'){sunGlow(x,z,s);let shut=v<.12||v>.93;return petSprite({...p,pose:shut?' rest':''},x,z-(shut?0:round(abs(sin(T*1.2))))*s,s,m.flip)}
 if(id==='Large blue'){
 let dip=max(0,sin(T*3));petSprite({...p,pose:' rest'},x,z-3*s+round(dip*2)*s,s,m.flip);
 // One tiny white egg at a time, and red ants keeping watch below.
 for(let j=0;j<3;j++)if(v>.2+j*.22){rect(x+(j-1)*5*s-1,z+(6+j%2*2)*s-1,2+s,2+s,'k');rect(x+(j-1)*5*s,z+(6+j%2*2)*s,s,s,'w')}
 for(let j=0;j<3;j++){let q=(T*.16+j/3)%1,u=x+(q*44-22)*s,w=z+(15+j%2*2)*s;alpha(min(1,q*6,(1-q)*6),()=>{rect(u,w,2*s,s,'r');rect(u+2.6*s,w-s*.4,s*1.2,s*1.2,'o');rect(u+floor(T*8+j)%2,w+s,1,1,'k');rect(u+2*s,w+s,1,1,'k')})}
 return
 }
 if(id==='Swallowtail'){
 let open=floor(T*13)%2;line(x,z-2*s,x,z+7*s,'k');
 petSprite({...p,pose:open?'':' rest'},x,z-(5+(open?1:0))*s+round(sin(T*6)),s,m.flip);
 for(let j=0;j<3;j++){let q=(T*.9+j/3)%1;alpha(1-q,()=>rect(x+(j-1)*7*s+sin(T*3+j)*2,z+(7-q*8)*s,2,2,j%2?'g':'h'))}return
 }
 if(id==='Pool frog'){sunGlow(x,z,s);shade(x,z,s);petSprite(p,x,z+(sin(T*1.6)>0?1:0),s,m.flip,{},sin(T*.8)>.2);for(let j=0;j<2;j++){let q=(T*.5+j/2)%1;alpha(1-q,()=>rect(x+(j?6:-7)*s,z+(1+q*5)*s,1,2,'x'))}return}
 if(id==='Tree frog'){
 let step=floor(T*3)%2;
 // The prints its toes leave on the glass, and a shine beside it.
 for(let j=1;j<4;j++)alpha(.5-j*.12,()=>{for(let e of [-1,1])oval(x+e*(7+j%2*2)*s,z+(8+j*6)*s,s,s,'x')});for(let j=0;j<2;j++)alpha(.3,()=>line(x+(13+j*4)*s,z+4*s,x+(18+j*4)*s,z-5*s,'w'));
 alpha(.6,()=>{for(let e of [-1,1])for(let j=0;j<2;j++)oval(x+e*(j?9:8)*s,z+(j?7:-2)*s+(j^step?s:0),2*s,s,'x')});
 return petSprite(p,x,z-step*s,s,m.flip)
 }
 if(id==='Moor frog'){
 let q=max(0,sin(T*3.2));shade(x,z,s);alpha(.14+.08*q,()=>{oval(x,z,16*s,11*s,'q');oval(x,z,11*s,8*s,'x')});
 for(let j=0;j<2;j++){let w=(T*.4+j/2)%1;alpha(1-w,()=>{for(let b=0;b<30;b++)dot(x+cos(b*.21)*(9+w*10)*s,z+5*s+sin(b*.21)*(3+w*4)*s,'x')})}
 for(let e of [-1,1])oval(x+e*9*s,z+2*s,round((1+q*2)*s),round((1+q*2)*s),'x');petSprite(p,x,z-round(q)*s,s,m.flip);
 for(let j=0;j<3;j++){let w=(T*.7+j/3)%1;alpha(1-w,()=>oval(x+(j-1)*6*s,z-(8+w*11)*s,1+j%2,1+j%2,'w'))}
 }
}
// A nudge towards a habit nobody has seen yet, for anyone at home in this tank.
function signTip(t){
 let p=[t.pet,t.mate].find(a=>a?.name&&signatureOf(a)&&!seenSign(idOf(a))&&(a.breed||state.known.length>2));if(!p)return [];
 return [['A '+lowName(kindOf(p))+' has a habit all its own. Tap here for a clue.',()=>{detail=idOf(p);leafPage=photoIndex=0;show('detail')}]]
}
