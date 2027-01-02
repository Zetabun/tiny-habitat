// Little wishes: now and then one critter would like something small, and the player works out what from its thought bubble and how it behaves.
// There is one wish at a time in the whole shop. It never runs out, and leaving it alone does no harm. It pays no coins.
// A critter that is asleep only finds out when it wakes, so a wish can also come true while nobody is looking.
// p.wish is what it wants now, p.wished what it has had, and p.dream the kind of thing it goes back to afterwards. state.wishes holds when the next one may come.
// To add one: a row in wishes. A wish needs either true(t,p), a tile that makes it come true, or act, which some other file calls with wishAct.
const WISHGAP=8*HR,WISHBOND=5,WISHSHOW=8,WISHKEEP=12,SITTIME=25,
 wetKinds=['Frog','Toad','Newt','Snail','Axolotl','Hermit crab','Leopard slug','Dart frog'],leafKinds=['Hedgehog','Woodlouse','Toad','Earthworm','Field mouse','Stag beetle','Slow worm','Leopard slug','Giant millipede'],flowerKinds=['Butterfly','Ladybird','Firefly','Moss sprite','Hazel dormouse','Tortoise'],mossKinds=['Snail','Newt','Frog','Firefly','Moss sprite'],climbKinds=['Spider','Gecko','Cricket','Field mouse','Hazel dormouse','Leaf insect','Chameleon'],weedKinds=['Stickleback','Minnow','Perch','Crucian carp','Seahorse'],bedKinds=['Bullhead','Eel','Arctic char','Shore crab','Shanny','Lumpsucker'],
 wishHides=['rotlog','tinsheet','hut','cave','nest','acorn','tent','pot','stump','caphouse','log','applebox','burrow','shell','castle','cork','cobbles','driftwood','riverstones','seashelf','sandledge',...bigHomes],wishBlooms=['flower','lily','clover','thrift','heather','thyme','honeysuckle','bluebell','orchid','marigold'],wishLeafy=['frond','saltbush','guava','bromeliad','hazel','ivy','reeds','berry','parsley','kelp','sage','nettle'],wishWeeds=['pondweed','crowfoot','hornwort','milfoil','starwort','wrack','sealettuce','kelp','dulse'],wishClimbs=['liana','hazel','honeysuckle','branch','ivy','arch','driftwood','cork'],
 toyDreams={ball:'Something round, to chase from wall to wall...',leafpile:'Something soft, to dive right into...',pinwheel:'Something that spins and spins, to race around...',swing:'Something to ride on. Up, and back, and up...',runwheel:'Something to run in, and never get to the end...',fountain:'Something that splashes, for a good long shower...',airstone:'Something that tickles, all the way up...',hoop:'Something to swim through, round and back...',claypipe:'Something to slip into, and pop out of...',paddle:'Something that turns when I swim by...',chest:'Something with a lid, and a surprise inside...'};
art('wonder','..kkkkkkk.. .kqqxxxqqk. kqqxkkkqqqk kqqk...kqqk .kk....kqqk .....kkqqk. ....kqqqk.. ....kqqk... ....kqqk... .....kk.... ....kkkk... ....kqxk... ....kqqk... .....kk....');
const wishAt=(t,i)=>t.cells[i]?.ref!=null?t.cells[t.cells[i].ref]?.o:t.cells[i]?.o,
 nextTiles=(t,i)=>t.cells.flatMap((_,j)=>j!==i&&abs(tileCol[i]-tileCol[j])<2&&abs(tileRow[i]-tileRow[j])<2?[j]:[]);
// The first tile of a group of at least n that touch each other, or -1.
function heapOf(t,list,n){
 let seen=new Set;
 for(let i=0;i<t.cells.length;i++)if(!seen.has(i)&&list.includes(t.cells[i].o)){
  let group=[i];seen.add(i);for(let j of group)for(let q of nextTiles(t,j))if(!seen.has(q)&&list.includes(t.cells[q].o)){seen.add(q);group.push(q)}
  if(group.length>=n)return group[floor(group.length/2)]
 }
 return -1
}
const besideOf=(t,a,b)=>t.cells.findIndex((c,i)=>a.includes(c.o)&&nextTiles(t,i).some(j=>b.includes(wishAt(t,j)))),
 edgeOf=(t,list)=>{let cols=[...t.cells.keys()].map(i=>tileCol[i]),lo=min(...cols),hi=max(...cols);return t.cells.findIndex((c,i)=>list.includes(c.o)&&[lo,hi].includes(tileCol[i]))};
// who: kinds, traits or both. wet is true for a tank of water, false for dry land, and left out for either. Each says what it thinks, the plain answer,
// two pictures for the bubble, what it goes and looks at, what it says afterwards, the thing to buy, and its page in the scrapbook.
const wishes={
 shade:{kinds:wetKinds,wet:false,true:t=>besideOf(t,[...wishHides,...wishLeafy],['pond','dish']),says:'It is lovely by the water. But everyone can see me there!',answer:'Put a leafy plant or a hiding place right next to its water.',pics:['drop','frond'],looks:['pond','dish'],item:()=>'frond',thanks:'Cool, green and close to the water. Just right!',page:'I wished for a shady spot by the water, and one day it was there.',can:t=>t.cells.some(a=>['pond','dish'].includes(a.o))},
 heap:{kinds:leafKinds,wet:false,true:t=>heapOf(t,['leaves','leafpile'],3),says:'Rustle, rustle. One leaf is nice. A great big crunchy heap is nicer!',answer:'Put three tiles of leaves next to each other.',pics:['leaves','heart'],looks:['leaves'],item:()=>'leaves',thanks:'So many leaves! I will never find my way out.',page:'I wished for a heap of leaves. I went in one side and came out of the other.'},
 blooms:{kinds:flowerKinds,wet:false,true:t=>heapOf(t,wishBlooms,3),says:'Flower to flower to flower. If only they were closer together!',answer:'Put three flowering plants next to each other.',pics:['flower','heart'],looks:wishBlooms,item:()=>'flower',thanks:'A whole flower bed! Where do I start?',page:'I wished for flowers side by side, and got a flower bed of my own.'},
 carpet:{kinds:mossKinds,wet:false,true:t=>heapOf(t,['moss'],3),says:'My favourite floor is soft, green and a little bit damp...',answer:'Put three tiles of moss next to each other.',pics:['moss','drop'],looks:['moss','leaves'],item:()=>'moss',thanks:'It is like walking on a cushion.',page:'I wished for a soft green carpet. I have hardly put a foot off it since.'},
 perch:{kinds:climbKinds,wet:false,true:t=>besideOf(t,wishClimbs,wishHides.filter(k=>!wishClimbs.includes(k))),says:'First I want to climb up high. Then I want to vanish!',answer:'Put something to climb, like a branch, next to a hiding place.',pics:['branch','log'],looks:[...wishClimbs,...wishHides],item:()=>'branch',thanks:'Up, look around, and gone. Did you see me?',page:'I wished for somewhere to climb and somewhere to hide, and got both at once.'},
 weeds:{kinds:weedKinds,wet:true,true:t=>heapOf(t,wishWeeds,3),says:'Weed here, weed there. I would love to get properly lost in it!',answer:'Put three underwater plants next to each other.',pics:['pondweed','heart'],looks:wishWeeds,item:t=>t.salt?'sealettuce':'pondweed',thanks:'You cannot see me now! Can you?',page:'I wished for a forest of weed, and got lost in it on purpose.'},
 dens:{kinds:bedKinds,wet:true,true:t=>{let at=t.cells.flatMap((c,i)=>wishHides.includes(c.o)?[i]:[]);return at.find(i=>nextTiles(t,i).some(j=>wishAt(t,j)&&(t.cells[j].ref??j)!==i&&wishHides.includes(wishAt(t,j))))??-1},says:'One front door is good. A front door and a back door is better!',answer:'Put two hiding places next to each other.',pics:['riverstones','seashelf'],looks:wishHides,item:t=>t.salt?'seashelf':'riverstones',thanks:'In here, out there. Nobody will ever catch me!',page:'I wished for a second den next to my first. Now I have a front door and a back door.'},
 corner:{traits:['Timid'],true:t=>edgeOf(t,wishHides),says:'It is so open here. I feel best with a wall behind me.',answer:'Put a hiding place right up against the left or right side.',pics:['log','heart'],looks:wishHides,item:t=>t.salt?'seashelf':t.water?'riverstones':'log',thanks:'Safe and snug. I might even peek out now.',page:'I wished for a hideaway with a wall behind it, and I felt brave enough to peek out.'},
 fresh:{traits:['Curious','Adventurous'],true:(t,p)=>t.cells.findIndex(c=>c.o&&!p.wish.had.includes(c.o)),says:'I know every corner of my home. What else is out there?',answer:'Put in anything that was not in this tank before.',pics:['wonder','xpStar'],looks:[],thanks:'What is it? Can I climb on it? It is perfect!',page:'I wished for something new to explore, and I looked at it from every side.',keep:t=>({had:[...new Set(t.cells.map(c=>c.o).filter(Boolean))]})},
 toy:{true:(t,p)=>typeTile(t,favToys[p.kind]),says:(t,p)=>toyDreams[favToys[p.kind]],answer:(t,p)=>'It dreams of '+toys[favToys[p.kind]]+'. You can find one in Buy.',pics:['moonIcon','heart'],looks:[],item:(t,p)=>favToys[p.kind],thanks:'It is real! I am not even dreaming!',page:'I dreamed about a toy, night after night. Then I woke up, and it was there.',can:(t,p)=>!!toyDreams[favToys[p.kind]]&&(t.water||introOpen('toys'))&&forSale(favToys[p.kind],t)},
 play:{traits:['Playful','Curious'],act:true,says:'Ready... steady... Is anybody else going to join in?',answer:'Play its game together, all the way to the end.',pics:['ball','heart'],looks:[],go:['Play now',()=>startGame('sport')],thanks:'Again! Again! Well, maybe after a nap.',page:'I wished for someone to play with, and it was you.'},
 meal:{traits:['Lazy','Timid'],act:true,says:'Dinner is nicest when somebody brings it to you.',answer:'Feed it by hand. Tap Explore, then Hand feed, when it is a little hungry.',pics:['food','heart'],looks:['dish'],go:['Explore',()=>show('explore')],thanks:'Room service! I could get used to this.',page:'I wished for dinner to come to me, and it did.'},
 photo:{traits:['Adventurous','Playful'],act:true,says:'This is my good side. So is this. Is anybody looking?',answer:'Take its photo. Tap Explore, then Photo.',pics:['camera','xpStar'],looks:[],go:['Take a photo',()=>startGame('photo')],thanks:'Did you get my good side? They are all good.',page:'I wished somebody would take my picture. I held very still.'},
 glass:{traits:['Curious'],act:true,says:'There is something outside the glass. If it moved, I would follow it!',answer:'Drag a finger slowly across the glass, and let it follow.',pics:['wonder','paw'],looks:[],thanks:'I nearly had it! What was it?',page:'I wished that the thing outside the glass would move. It did, and I followed it.',can:(t,p)=>!rooted(p)},
 sit:{traits:['Lazy','Timid'],act:true,says:'You are always so busy. Will you just sit with me for a bit?',answer:'Tap Watch, and sit with it for half a minute.',pics:['clockIcon','heart'],looks:[],go:['Sit and watch',()=>watchMode(true)],thanks:'That was nice. We did not need to do anything.',page:'I wished that you would sit with me for a while. We did nothing at all, together.'}
};
const wishKinds=keys(wishes),wishWord=(v,t,p)=>typeof v==='function'?v(t,p):v,wishReady=()=>settledIn()&&state.slots>1&&state.known.length>2&&!!wishable(tank(),tank()?.pet,now()).length,
 // Who has the wish now, as [tank, critter, bay], or nothing.
 wishNow=()=>{for(let [j,t] of state.tanks.entries())for(let p of [t.pet,t.mate,...sideFolk(t)])if(p?.wish)return [t,p,j];return null};
// What this critter could wish for: something it cares about, that can be done here, and that is not already so.
function wishable(t,p,n){
 if(!t||!p?.name||t.egg||sleepAt(p,n)||p.farewell||leaving(p)||min(p.food,p.drink)<30)return [];
 let list=wishKinds.filter(k=>{let w=wishes[k];
  if(w.kinds&&!w.kinds.includes(p.kind)||w.traits&&!w.traits.includes(p.trait)||w.wet!=null&&w.wet!==!!t.water||w.can&&!w.can(t,p))return false;
  if(k==='fresh')return t.cells.some(c=>c.o);let item=w.item?.(t,p);if(item&&!forSale(item,t))return false;return w.act||w.true(t,p)<0
 }),last=state.wishes?.last||[],new1=list.filter(k=>!last.includes(k));
 return new1.length?new1:list
}
function wishFor(t,p,k,n){(state.wishes??={next:0,last:[]});p.wish={k,at:floor(n),...wishes[k].keep?.(t,p)};save()}
// Picks the next one. Only while the player is here, so that a new wish is never a surprise that has been waiting for days.
function nextWish(n){
 let w=state.wishes;if(practice||absence||!introOpen('wish')||wishNow())return;
 if(w&&w.next-n>WISHGAP)w.next=floor(n)+WISHGAP;if(w&&n<w.next)return;
 let all=state.tanks.flatMap(t=>[t.pet,t.mate,t.side?.pet].filter(Boolean).map(p=>[t,p,wishable(t,p,n)])).filter(q=>q[2].length);if(!all.length)return;
 let [t,p,list]=any(all),own=list.filter(k=>wishes[k].kinds);wishFor(t,p,any(own.length&&Math.random()<.5?own:list),n)
}
// Putting one off is always fine. Somebody else will have one later.
function putOffWish(){let q=wishNow();if(!q)return;let w=state.wishes??={next:0,last:[]};w.last=[q[1].wish.k,...w.last].slice(0,4);w.next=floor(now())+WISHGAP;delete q[1].wish;save()}
let wishGlad=null,wishSat=0,wishTold=null;
function wishTrue(t,p,i,n){
 let k=p.wish.k,w=wishes[k],s=state.wishes??={next:0,last:[]},here=n>=now()-1500&&!absence;delete p.wish;
 n=floor(n);(p.wished??=[]).unshift([k,n]);p.wished.length=min(p.wished.length,WISHKEEP);s.last=[k,...s.last].slice(0,4);s.next=n+WISHGAP;s.n=(s.n||0)+1;
 if(isTile(i)&&t.cells[i]?.o)p.dream=t.cells[i].o;
 gain('wish');bondUp(p,WISHBOND);thought(p,n,w.thanks,'heart');historyEvent(t,n,'heart',petName(p)+'\'s wish came true!','wish');
 // The first time for each wish makes a page in the scrapbook.
 if(!(s.seen??=[]).includes(k)){s.seen.push(k);wishPage(p,n,w.page,wishAt(t,i))}
 wishSat=0;wishTold=null;if(here)wishGlad={t,p,i:isTile(i)?i:-1,k,at:null};save()
}
// Something the player did. Other files call this, and it does nothing unless it is what p wishes for.
function wishAct(k,p,t=state.tanks.find(t=>[t.pet,t.mate,...sideFolk(t)].includes(p))){if(p?.wish?.k===k&&t&&!practice)wishTrue(t,p,p.nest,now())}
// Called as time moves on, awake or away. It has to be up and about to see what has changed.
function wishSee(t,p,n){let w=wishes[p.wish.k];if(!w.true||sleepAt(p,n))return;let i=w.true(t,p);if(i>=0)wishTrue(t,p,i,n)}
// Once a second, while the game is open.
function wishTick(n){
 if(practice||absence)return;nextWish(n);let q=wishNow(),t=tank();
 if(q&&q[0]===t&&scene==='home'){
  let [,p]=q,k=p.wish.k,w=wishes[k];
  if(k==='sit'){if(watching&&!sleepAt(p,n)){if(++wishSat>=SITTIME)wishAct('sit',p,t)}else wishSat=0}
  else if(k==='glass'){if(finger?.p===p&&T-finger.at<1.5){if(++wishSat>=3)wishAct('glass',p,t)}else wishSat=0}
  else if(w.true&&sleepAt(p,n)&&!panel&&!tool&&wishTold!==p.wish&&until<n&&w.true(t,p)>=0){wishTold=p.wish;notify('It will find this when it wakes up')}
 }
 let g=wishGlad;if(!g)return;if(g.at!=null){if(T-g.at>WISHSHOW)wishGlad=null;return}
 // The happy moment waits until the player can see it.
 if(g.t===t&&scene==='home'&&!panel&&!game&&!tool&&!down){g.at=T;fanfare('treasure');notify(within(petName(g.p)+'\'s wish came true!','A wish came true!',150))}
}
// ---- How it moves. It goes to look at what it is thinking of, and when its wish comes true it goes straight there. Later it likes to go back.
function wishMotion(t,m){
 let p=t.pet,g=wishGlad;if(!p||m.sleep||m.under||rooted(p))return m;
 let glad=g?.p===p&&g.at!=null&&T-g.at<WISHSHOW;if(!glad&&(m.joy!=null||m.inspect||m.following||m.responding||m.dining||m.greeting||m.toy!=null||game||tool))return m;
 let A=area(t),f=glad?T-g.at:(T+p.seed%23)%28-1,len=glad?WISHSHOW:6;if(f<0||f>len||!glad&&!p.wish&&(!p.dream||floor((T+p.seed%23)/28)%3))return m;
 let w=p.wish&&wishes[p.wish.k],i=glad?g.i:w?t.cells.findIndex(c=>w.looks.includes(c.o)):typeTile(t,p.dream);if(!glad&&!w&&i<0)return m;
 let [x,y]=i>=0?residentPoint(t,i):[X+(p.seed%2?26:-26),A.top+A.h-24],r=min(1,f/1.3,(len-f)/1.3);r=r*r*(3-2*r);if(t.water&&floats(p))y-=20;
 let hop=glad?abs(sin(f*4))*9:w&&['play','photo','glass'].includes(p.wish.k)?abs(sin(f*3))*5:0;x+=i>=0?9:0;
 m.x=round(clamp(m.x*(1-r)+x*r,A.l+12,A.l+A.w-12));m.y=round(clamp(m.y*(1-r)+(y+2)*r,A.top+11,A.top+A.h-9));m.lift=m.lift*(1-r)+hop*r;m.action=-1;delete m.sign;if(r>.7)m.flip=w&&!glad?sin(f*2.2)<0:i>=0;return m
}
// ---- Drawing. The bubble takes turns with its two pictures. It sits beside the critter, inside the glass.
function thoughtBubble(x,y,pics,s=1){
 let w=s>1?46:25,h=s>1?36:21,d=x>X?-1:1,u=round(x+d*(s>1?34:19)-w/2),v=round(y-h-(s>1?10:12));
 frame(u,v,w,h,'w','b','C',s>1?3:2);for(let [a,b,r] of [[.2,h+2,3],[.4,h+7,2]]){let c=round(x+d*(s>1?34:19)-d*w*a),q=v+b;oval(c,q,r+1,r,'b');oval(c,q,r,r-1,'w')}
 let k=pics[calmOn()?0:floor(T/1.8)%2],big=s>1?2:1;spr(k,u+floor(w/2),v+floor(h/2),big*(s>1&&(sprites[k]?.[0].length||0)>18?.5:1));return [u,v,w,h]
}
function wishMark(t,p,x,y,m){
 let g=wishGlad;
 if(g?.p===p&&g.at!=null&&T-g.at<WISHSHOW){let f=T-g.at,A=area(t),c=clamp(y-4,A.top+20,A.top+A.h-20),fade=min(1,(WISHSHOW-f)*1.5);clipTo(A.l,A.top-6,A.w,A.h+6,()=>alpha(fade,()=>{for(let j=0;j<8;j++){let a=j*Math.PI/4+(calmOn()?0:f*.9),d=20+sin(f*2+j)*3,u=round(x+cos(a)*d*1.25),v=round(c+sin(a)*d*.75);if(j%2)spr('heart',u,v);else{rect(u-2,v,5,1,'w');rect(u,v-2,1,5,'g')}}}));return}
 // A real need has its own bubble in the same place, and comes first.
 if(!p?.wish||m.sleep||m.under||tool||game||leaving(p)||sulking(p)||p.food<25||p.drink<25||p.health<40)return;
 let A=area(t),[u,v,w,h]=thoughtBubble(x,max(y-8,A.top+30),wishes[p.wish.k].pics);if(!watching)hit('What does '+petName(p)+' want?',u-2,v-2,w+4,h+6,openWish,'pet')
}
// ---- The pages.
function openWish(){if(!wishNow())return notify('Nobody has a wish just now');show('wish')}
function wishScene(x,y,p,pics,h=62){
 frame(x,y,170,h,'t','a','v');ctx.save();ctx.beginPath();ctx.rect(x+3,y+3,164,h-6);ctx.clip();rect(x,y+h-16,170,16,isFish(p.kind)?'z':'j');rect(x,y+h-16,170,1,isFish(p.kind)?'q':'m');if(isFish(p.kind))rect(x,y,170,h-16,'s');
 for(let i=0;i<4;i++)spr(isFish(p.kind)?'pondweed':'grass',x+12+i*50,y+h-17+i%2*4);oval(X-34,y+h-10,17,4,'n');petSprite(p,X-34,y+h-24-abs(sin(T*2.4))*3,2);ctx.restore();if(pics)thoughtBubble(X-22,y+h-16,pics,2)
}
function wishView(){
 let q=wishNow();if(!q)return dismiss();
 let [t,p,j]=q,w=wishes[p.wish.k],x=X-85,y=modalBox(275,within(petName(p)+'\'s little wish','A little wish',140)),asleep=sleepAt(p,now()),told=p.wish.hint,done=asleep&&w.true&&w.true(t,p)>=0;
 wishScene(x,y,p,asleep?['moonIcon','moonIcon']:w.pics);
 frame(x,y+66,170,46,'w','d','h');textBlock(wishWord(w.says,t,p),X,y+73,156,'b');
 frame(x,y+116,170,46,done||told?'#e1f3bc':'D','d','h');if(done)textBlock('You did it! It will find out when it wakes up, at '+wakeHour(p)+'.',X,y+123,156,'j');else textBlock(told?wishWord(w.answer,t,p):'Look at its bubble, and watch where it goes. There is no hurry.',X,y+123,156,told?'j':'c');
 let item=w.item?.(t,p),at=()=>{state.current=j;changeView('home',j);if(t.pet!==p)leadShoal(t,p)};
 if(done||told&&!w.go&&!item)btn('Go to the tank',x,y+169,170,29,at,'green');
 else if(!told)btn('Give me a hint',x,y+169,170,29,()=>{p.wish.hint=true;fx('tap');save()},'green','book');
 else if(w.go)btn(asleep&&p.wish.k!=='photo'?'Asleep just now':w.go[0],x,y+169,170,29,()=>{at();w.go[1]()},asleep&&p.wish.k!=='photo'?'off':'green','goto');
 else btn(left(t,item)>0?'Use what you have':'Find it in Buy',x,y+169,170,29,()=>{at();if(left(t,item)>0)tool=item;else openShop(item)},'green','shop');
 btn('Another day',x,y+203,84,27,()=>{putOffWish();dismiss();notify('That is fine. It does not mind')},'gold');btn('Think it over',X+1,y+203,84,27,dismiss,'gold')
}
// Shown once, when the first critter in the shop is ready to have a wish.
function wishNewsView(){
 let t=tank(),p=t?.pet;if(!p?.name)return dismiss();
 let y=modalBox(310,'A little wish'),x=X-85;wishScene(x,y,p,['heart','wonder']);
 helpRows(y+68,[['heart','It is thinking of something',petName(p)+' would love one small thing.'],['book','Can you guess what?','Tap the bubble to ask. You can have a hint at any time.'],['clockIcon','No hurry at all','A wish never runs out, and nobody minds if you leave it.']]);
 btn('Ask what it is',x,y+203,170,31,()=>{if(!wishNow()){let list=wishable(t,p,now());if(list.length)wishFor(t,p,any(list.filter(k=>k!=='toy').length?list.filter(k=>k!=='toy'):list),now())}openWish()},'green','heart');btn('Later',x,y+240,170,25,dismiss,'gold')
}
// Everything one critter has wished for and got. It opens from its profile.
function wishedView(){
 let p=tank()?.pet;if(!p)return dismiss();let list=p.wished||[],rows=list.slice(0,5),y=modalBox(rows.length?rows.length*39+81:150,within(petName(p)+'\'s wishes','Wishes come true',140)),x=X-85;
 if(!rows.length)textBlock(introOpen('wish')?'No wish has come true yet. Look out for a thought bubble!':'Critters start to have little wishes once your shop has settled in.',X,y+22,156,'b');
 rows.forEach(([k,at],i)=>{let v=y+i*39;frame(x,v,170,37,'w','d','h');spr(wishes[k].pics[0],x+18,v+18);txt(new Date(at).toLocaleDateString('en-GB'),x+36,v+4,'j','left');textBlock(wishes[k].thanks,x+36,v+14,130,'b','left',10)});
 btn('Done',x,y+(rows.length?rows.length*39+8:76),170,26,()=>hasBack()?goBack():dismiss(),'gold')
}
const wishTip=()=>{let q=wishNow();return q&&!sleepAt(q[1],now())?[[petName(q[1])+(q[0]===tank()?'':' in '+bayName(q[2]))+' has a little wish. Tap here to find out more.',openWish]]:[]};
const validWish=(s,num)=>{
 const when=n=>Number.isSafeInteger(n)&&n>=0&&n<1e14,known=k=>typeof k==='string'&&Object.hasOwn(wishes,k),w=s.wishes;
 if(w!=null&&!(typeof w==='object'&&when(w.next)&&Array.isArray(w.last)&&w.last.length<5&&w.last.every(known)&&(w.n==null||when(w.n))&&(w.seen==null||Array.isArray(w.seen)&&w.seen.every(known))))return false;
 return s.tanks.flatMap(t=>[...residents(t),t.young,...residents(t.gone)]).concat(s.wild?.carrier||[]).filter(Boolean).every(p=>(p.wish==null||typeof p.wish==='object'&&known(p.wish.k)&&when(p.wish.at)&&(p.wish.k==='fresh'?Array.isArray(p.wish.had)&&p.wish.had.every(k=>typeof k==='string'):true))&&(p.wished==null||Array.isArray(p.wished)&&p.wished.length<=WISHKEEP&&p.wished.every(q=>Array.isArray(q)&&known(q[0])&&when(q[1])))&&(p.dream==null||typeof p.dream==='string'))
};
