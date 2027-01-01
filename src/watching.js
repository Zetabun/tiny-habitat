// Special behaviours, Watch, and what the player learns by watching.
// A web grows ring by ring. The lines sag a little between the spokes.
function webArt(x,y,a,f){
 alpha(.9,()=>{
 for(let j=0;j<8;j++)line(x,y,x+cos(j*.785)*a,y+sin(j*.785)*a*.8,'w');
 for(let i=1;i<=4;i++)for(let j=0;j<8;j++)if((i-1+j/8)/4<f){let b=a*i/4,g=j+1;line(x+cos(j*.785)*b,y+sin(j*.785)*b*.8,x+cos(g*.785)*b,y+sin(g*.785)*b*.8,'D')}
 })
}
function specialArt(t,m,x,z,s){
 let p=t.pet,k=p.kind,d=m.flip?-1:1;
 if(m.action>=0&&scene==='home'&&!panel&&!tool&&!zoom&&p.name)observe(p,m.action);
 if(m.action===2){signArt(t,m,x,z,s);return true}
 if(isFish(k))return fishMoves(t,m,x,z,s);
 if(woodActs[k]&&m.action>=0)return woodActs[k](t,m,x,z,s,d);
 if(k==='Newt'&&m.action===0){for(let j=0;j<3;j++){let h=round(3+2*sin(T*7+j));rect(x+d*(j*3-3)*s-1,z-5*s-h,2,h,j%2?'v':'t');rect(x+d*(j*3-3)*s-1,z-5*s-h-1,2,1,'u')}for(let j=0;j<2;j++)oval(x-d*(14+j*5+floor(T*4)%3)*s*.7,z+5*s,3,1,'#91fcff50')}
 if(k==='Newt'&&m.action===1){
 petSprite(p,x,z+sin(T*3),s,m.flip);
 rect(x-11*s,z+2*s,22*s,3*s,'#308db2b0');for(let j=0;j<3;j++){let q=(T*.6+j/3)%1;rect(x-(6+q*5)*s,z+3*s+j,(12+q*10)*s,1,j%2?'q':'x')}
 return true
 }
 if(k==='Axolotl'){
 let gulp=m.action===1?max(0,sin(T*2)):0,up=z+round(sin(T*1.6))-round(gulp*3);
 petSprite(p,x,up,s,m.flip,{},m.sleep);if(!m.wet)return true;
 rect(x-9*s,up+4*s,17*s,2*s,'#308db2a8');for(let j=0;j<2;j++){let q=(T*.4+j/2)%1;rect(x-(5+q*4)*s,up+5*s+j,(10+q*8)*s,1,j?'q':'x')}
 if(m.action===0)for(let j=0;j<4;j++){let q=(T*1.1+j/4)%1,e=j%2?-1:1;alpha(1-q,()=>rect(x+d*4*s+e*(8+q*5)*s,up-(3+j)*s+round(sin(T*5+j)),2,1,j<2?'G':'F'))}
 if(m.action===1)for(let j=0;j<3;j++){let q=(T*.8+j/3)%1;oval(x+d*(5+j*2)*s,up-(6+q*9)*s,j%2?1:2,j%2?1:2,'x')}
 return true
 }
 if(k==='Field mouse'&&m.action===0)for(let j=0;j<3;j++){let q=(T*1.4+j/3)%1;rect(x+d*(6+j*2)*s-1,z+5*s-round(sin(q*Math.PI)*9),2,2,j%2?'g':'f')}
 if(k==='Field mouse'&&m.action===1){let up=round(abs(sin(T*9))*2);petSprite(p,x,z-up,s,m.flip);oval(x+d*8*s,z-up+1,1,1,'i');for(let j=0;j<2;j++)if((T*2+j)%2<1)rect(x+d*(10+j*2)*s,z-6*s-j*2,1,1,'w');return true}
 if(k==='Toad'&&m.action===0){petSprite(p,x,z+sin(T*1.5),s,m.flip);rect(x-10*s,z+3*s,20*s,3*s,'#308db2b0');for(let j=0;j<2;j++){let q=(T*.3+j/2)%1;rect(x-(7+q*5)*s,z+3*s+j*2,(14+q*10)*s,1,j%2?'q':'x')}return true}
 if(k==='Toad'&&m.action===1){let q=max(0,sin(T*3));oval(x,z+s,round((8+q*3)*s),round((5+q*2.4)*s),'k');oval(x,z+s,round((8+q*3)*s)-1,round((5+q*2.4)*s)-1,'d');petSprite(p,x,z-round(q*2),s,m.flip);return true}
 if(k==='Spider'&&m.action===0)webArt(x-d*2*s,z-4*s,17*s,.35+.65*((T*.18)%1));
 if(k==='Spider'&&m.action===1){let a=sin(T*5);petSprite(p,x+round(a*3)*s,z-round(abs(a)*2),s,m.flip);for(let j=0;j<3;j++){let q=(T*.7+j/3)%1;alpha(1-q,()=>rect(x+(j-1)*9*s,z-(8+q*9)*s,2,2,j%2?'g':'h'))}return true}
 if(k==='Gecko'&&m.action===0){alpha(.5,()=>{for(let j=0;j<4;j++)oval(x+(j<2?-6:7)*s+(j%2?3:-2)*s,z+6*s,2*s,1*s,'x')});petSprite(p,x,z-round(abs(sin(T*4))),s,m.flip);return true}
 if(k==='Gecko'&&m.action===1){petSprite(p,x,z,s,m.flip);let q=max(0,sin(T*3.4)),a=x+d*11*s,b=z-s;if(q>.15){line(a,b,a+d*2*s,b-3*s*q,'r',2);line(a+d*2*s,b-3*s*q,a+d*(2-7*q)*s,b-(3+3*q)*s,'i',2)}return true}
 if(k==='Hermit crab'&&m.action===0){let q=(T*.45)%1,a=x+d*(17-3*sin(q*Math.PI))*s,up=round(abs(sin(T*4))*3)*s;oval(a,z+7*s,6*s,1,'#30212d55');spr('shell',a,z+s-up,s,m.flip);for(let j=0;j<2;j++)if((T*2+j)%2<1)rect(x+d*(6+j*3)*s,z-(9+j*2)*s,1,2,'w')}
 if(k==='Hermit crab'&&m.action===1){let peek=sin(T*1.3)>.6?1:0;{let u=x+(sin(T*23)>.9&&!peek?1:0);spr('Hidden crab',u,z+s,s,m.flip,furOf(p));markArt(p,'Hidden crab',u,z+s,s,m.flip,furOf(p))}if(peek)for(let j=0;j<2;j++)rect(x+d*(9+j*3)*s,z-(4+j*3)*s,1,1,'w');return true}
 // Real scorpions shine blue green under ultraviolet light.
 if(k==='Scorpion'&&m.action===0){let q=.5+.5*sin(T*2.4);alpha(.14+.12*q,()=>{oval(x,z,17*s,12*s,'q');oval(x,z,12*s,8*s,'u')});spr('Scorpion',x,z,s,m.flip,{c:'#1c7f8c',d:'#27a9b0',e:'#47d6cb',f:'#8ff3df',g:'#d9fff1'});for(let j=0;j<4;j++){let b=(T*.6+j/4)%1;alpha(1-b,()=>rect(x+(j-1.5)*8*s,z+(3-b*13)*s,1,1,j%2?'u':'w'))}return true}
 if(k==='Scorpion'&&m.action===1){let a=round(sin(T*7));petSprite(p,x+a,z-round(abs(sin(T*7))*2),s,m.flip);for(let j=0;j<3;j++)rect(x-d*(1-j*4)*s+a,z-(11+j%2*2)*s,1,2,j%2?'g':'h');return true}
 if(k==='Earthworm'&&m.action===0){for(let j=0;j<5;j++){let q=min(1,((T*.35)%1.6)*2-j*.2);if(q>0){oval(x-d*13*s+(j%2?1:-1)*s,z+(5-j*1.6)*s,(4-j*.6)*s,1.2*s,'b');oval(x-d*13*s+(j%2?1:-1)*s,z+(4.6-j*1.6)*s,(3-j*.5)*s,.8*s,'c')}}}
 if(k==='Earthworm'&&m.action===1){let up=round((.55+.45*sin(T*1.7))*7),h=11*s;ctx.save();ctx.beginPath();ctx.rect(x-20*s,z-40*s,40*s,44*s);ctx.clip();spr('Worm head',x,z+(7-up)*s,s,m.flip,furOf(p));if(p.moonlit)moonDust(x,z-2*s,s,(p.seed||0)%7);ctx.restore();oval(x,z+5*s,9*s,2*s,'b');oval(x,z+5*s,7*s,1*s,'k');for(let j=0;j<4;j++)rect(x+(j*5-9)*s,z+(6+j%2)*s,2*s,s,'d');return true}
 if(k==='Earthworm'&&!m.sleep&&m.action<0&&T%1.4>.7){if(p.moonlit)petSprite(p,x,z,s,m.flip);else{spr('Earthworm long',x,z,s,m.flip,furOf(p));markArt(p,'Earthworm long',x,z,s,m.flip,furOf(p))}return true}
 if(k==='Moss sprite'&&m.action===0){for(let j=0;j<5;j++){let q=min(1,max(0,((T*.4+j*.13)%1.5)*1.6)),u=x+(j-2)*8*s,v=z+(9+j%2*2)*s;rect(u,v-q*5*s,s,q*5*s,'l');if(q>.6)bloom(u,v-q*5*s,['w','F','g','I','x'][j],s)}petSprite(p,x,z-round(abs(sin(T*3))*2)*s,s,m.flip);return true}
 if(k==='Moss sprite'&&m.action===1){petSprite(p,x+round(sin(T*4))*s,z,s,m.flip);for(let j=0;j<3;j++){let q=(T*.45+j/3)%1;alpha(1-q,()=>spr('note',x+d*(10+j*3)*s+sin(T*3+j)*3,z-(6+q*15)*s,s))}return true}
 if(k==='Ember drake'&&m.action===0){let q=max(0,sin(T*2.3));petSprite(p,x-d*round(q*2)*s,z,s,m.flip);if(q>.15)for(let j=0;j<6;j++){let a=j/5,u=x+d*(12+a*13*q)*s,w=(1+a*3*q)*s;oval(u,z-s+sin(T*17+j)*s,w,w,j<2?'h':j<4?'g':'o')}else rect(x+d*12*s,z-(3+floor(T*5)%4)*s,s,s,'C');return true}
 if(k==='Ember drake'&&m.action===1){let q=.5+.5*sin(T*1.8);alpha(.13+.12*q,()=>{oval(x,z+2*s,17*s,11*s,'o');oval(x,z+2*s,11*s,7*s,'g')});petSprite(p,x,z+round(q),s,m.flip,{},true);for(let j=0;j<3;j++){let b=(T*.35+j/3)%1;alpha(.6*(1-b),()=>oval(x+d*9*s+sin(b*7+j)*3*s,z-(4+b*15)*s,(1+b*2)*s,(1+b*2)*s,'w'))}return true}
 if(m.action===1&&k==='Hedgehog'){spr('Curled hedgehog',x,z,s,false,furOf(p));markArt(p,'Curled hedgehog',x,z,s,false,furOf(p));return true}
 if(m.action===0&&k==='Hedgehog')for(let j=0;j<3;j++){let u=(T*1.5+j/3)%1;alpha(.8-u*.6,()=>rect(x+d*(9*s+2+u*7),z+s+(j-1)*3-u*3,2,1,'w'))}
 if(m.action===0&&k==='Firefly')for(let j=0;j<3;j++){let q=(T*.8+j/3)%1,a=(6+q*13)*s;alpha((1-q)*.8,()=>{for(let b=0;b<26;b++)dot(x-d*7*s+cos(b*.242)*a,z+3*s+sin(b*.242)*a*.8,'y')})}
 if(m.action===0&&k==='Butterfly')for(let j=0;j<4;j++){let u=(T*.9+j/4)%1;rect(x+(j-1.5)*6+sin(T*3+j)*2,z+7*s-u*14,2,2,j%2?'g':'h')}
 if(m.action===1&&(k==='Woodlouse'||k==='Snail')){
 let r=4*s;oval(x,z,r,r,'k');oval(x,z,r-1,r-1,k==='Snail'?'e':'B');
 for(let j=0;j<38;j++)dot(x+cos(j*.32)*(r-1)*j/39,z+sin(j*.32)*(r-1)*j/39,k==='Snail'?'c':'A');
 rect(x-r/2,z-r+2,3,1,'h');return true
 }
 if(m.action===0&&k==='Frog'){
 let f=(m.u-.57)/.43,dist=18+3*sin(f*6);if(x>X+45)d=-1;if(x<X-45)d=1;
 let a=x+d*dist,b=z-7-sin(f*3)*5;
 if(f<.7)spr('bug',a,b);
 if(f>.34&&f<.92){let q=max(0,1-abs(f-.65)*3.4);line(x,z+s,x+(a-x)*q,z+(b-z)*q,'i',2)}
 }
 if(m.action===1&&k==='Frog')for(let j=0;j<5;j++){let u=(m.u-.29)/.28;rect(x+u*(j-2)*9,z+4-sin(u*3.14)*(6+j*2),2,2,'x')}
 if(m.action===0&&k==='Sand lizard')alpha(.22,()=>oval(x,z+4,16,5,'g'));
 if(m.action===0&&k==='Cricket')for(let j=0;j<2;j++){let a=x+9+j*6,b=z-8+sin(T*8+j)*3;oval(a,b,1,1,'h');rect(a+1,b-5,1,5,'h');rect(a+1,b-5,3,1,'h')}
 if(m.action===0&&k==='Woodlouse'){spr('leaves',x,z+1,s);return true}
 if(m.responding&&(p.trait==='Playful'||p.bond>=32))spr('heart',x,z-13);
 return false
}
function observe(p,a){
 if(a===2){
 let q=signPage(p),name=signatureOf(p).name;if(q.sign)return;
 q.sign=floor(now());gain('habit');thought(p,now(),'Spotted! '+name+'.','book');if(!watching)notify('A '+lowName(kindOf(p))+' habit - '+name);fx('win');save();return
 }
 let page=entry(p);if(!page.seen.includes(a)){page.seen.push(a);thought(p,now(),'Spotted! '+profileOf(p.kind).acts[a]+'.','book');if(!watching)notify('Field book - '+profileOf(p.kind).acts[a]);save()}
}
// Watch fills the viewport with the same tank. Keep simulation, sound and observation running.
let watching=false;
function watchMode(on,then=''){
 watchStamp=now();watching=on;watchTouch=tourAt=wakeTry=T;moment=null;if(on){watchSecs=0;watchFound=[];stayAwake()}else letSleep();down=null;finger=reaction=zoom=null;tool='';actionUntil=0;particles=[];hover=-1;until=0;
 if(on){leaveGame();dismiss();scene='home'}
 else if(tank()?.pet&&!tank().pet.name)show('pet');
 else if(then)show(then); // before the screen is drawn again, or a page that was waiting would take its place
 resize()
}
function watchScene(t){
 if(!t){watchMode(false);return}
 let [dx,dy]=restShift();X+=dx;Y+=dy;try{watchStill(t)}finally{X-=dx;Y-=dy}
 let coin=hits.find(h=>h.label==='Pick up the coin');hits=[];
 watchRests()?hit('Show the buttons',0,0,W,H,()=>{watchTouch=T},'watch'):hit('Exit watch mode',0,0,W,H,leaveWatch,'watch');if(coin)hits.push(coin);toastArt();syncUI()
}
function watchStill(t){
 let night=clockPhase()==='Night',rain=raining(),sand=stats(t).sand>=4;
 if(rain){
 alpha(.18,()=>rect(0,0,W,Y+55,'#243250'));
 for(let i=0;i<W/3;i++){
 let h=Y+62,v=(i*31+T*(86+i%5*11))%h,u=(i*79+W-v*.15)%W;
 alpha(.6,()=>line(u,v,u-1,v+5,'x'))
 }
 }else if(weatherAt()==='wind')blownLeaves(0,20,W,Y+40,12);
 else if(!night&&weatherAt()==='sun'){
 for(let j=0;j<10;j++)alpha(.035,()=>line(X-28+j*5+sin(T*.3)*5,0,X-87+j*5,Y,'w',3))
 }
 for(let d of [-1,1]){
 let u=X+d*63;
 if(Y>147){
 hanging(u,14);vine(X+d*73,5,Y-110,151+d);
 alpha(.12+.05*sin(T*1.4),()=>oval(u,32,17,17,'g'))
 }
 if(Y>175)vine(X+d*42,3,30,82+d)
 }
 board(t);
 // A close foreground of potted plants and cuttings, below the glass.
 let room=H-Y-74,base=Y+74;
 if(room>19){
 plank(0,base+5,W,10,773);
 for(let d of [-1,1]){
 let x=X+d*77;
 pot(x,base+30,11);fern(x,base+12,6,669+d);
 for(let j=0;j<3;j++)bloom(x+8*j*d-d*10,base+3-j*4,j%2?'w':'i')
 }
 }
 if(room>55){
 let y=base+min(72,round(room*.6));
 oval(X,y+6,52,6,'#3421335c');
 // An open sketchbook and the resident's portrait.
 for(let d of [-1,1]){
 let x=d<0?X-38:X;
 frame(x-1,y-34,40,40,'d','b','e');box(x,y-34,37,36,'g');box(x+1,y-35,36,35,'h');
 for(let j=0;j<3;j++)rect(x+5,y-8+2*j,19+(j%2)*10,1,'p')
 }
 line(X-1,y-34,X-1,y,'e');if(t.pet)petSprite(t.pet,X-19,y-21);else spr('leaf',X-19,y-21);
 spr(sand?'rock':'flower',X+17,y-20,2);leaf(X+24,y-13,-1,8,'l','m');
 line(X+42,y+6,X+55,y-22,'k',4);line(X+43,y+5,X+56,y-21,'g',2);
 rect(X+55,y-22,4,4,'r')
 }
 if(room>37){
 for(let i=0;i<W;i+=12){
 let d=abs(i-X),y=H+16+sin(i)*5;
 grove(i,y,16,42+i,night?['k','z','n','a','t']:['n','a','j','l','m']);
 if(d>48&&room>66){fern(i,H-4,7,i+230);if(i%3===0)bloom(i,H-21+sin(i)*5,i%5?'g':'i')}
 }
 }
 if(night)alpha(.22,()=>rect(0,base+3,W,H,'#142049'));
 for(let i=0;i<13;i++){
 let x=(i*92+7*sin(T*.45+i)+W)%W,v=(i%2?Y+85+max(0,room-24)*(i/14):6+i/15*max(1,Y-110))+sin(T+i)*6;
 alpha(.52+.34*sin(T*2+i),()=>{oval(x,v,1,1,night?'y':'h');dot(x,v,'w')})
 }
 if(!watchRests()){timeStrip(t,true);observation(t)}restCover()
}
// The cabinet is drawn as a continuous wooden fixture. Each shelf has a pair of lights.
const bayCosts=[0,150,300,700,1100,1600];
// What a kind says when the words of its group would not be true of it. Sources are in docs/HISTORY.md, Phase 108.
const kindSays={
 Ruffe:['The two fins on my back are joined into one, with sharp spines.','I look for insects along the bottom.'],
 'Yellow perch':['I like to swim in a school, where there are plants.','My mother laid her eggs in one long strand of jelly.'],
 Asprete:['I live in a fast, clear river, and hide under the stones.','I eat young mayflies. I come back to the same few stones.'],
 Tench:['I have a tiny feeler at each corner of my mouth.','I like still, weedy water, and I crunch up little snails.'],
 Goldfish:['My wild family is olive grey. People chose the golden ones.','I eat all sorts: insects, snails, eggs and plants.'],
 'Gengoro-buna':['My kind comes from Lake Biwa in Japan.','I sift tiny floating plants out of the water.'],
 'Brook trout':['People call me a trout, but I am really a char.','I need cold, clean streams. Warm water is too much for me.'],
 'Windermere charr':['My kind lives in one lake in England, and nowhere else.','I eat water fleas, away from the shore.'],
 'Bull trout':['I need some of the coldest, cleanest water there is.','Some of us stay in one stream. Others travel to a lake and back.'],
 'American eel':['I can breathe through my skin, and wriggle over wet grass.','One day I will swim all the way to the Sargasso Sea.'],
 'Japanese eel':['I hide by day and come out as it gets dark.','One day I will swim far out into the warm Pacific Ocean.'],
 'Longfin eel':['I can live for up to 100 years.','One day I will swim far into the Pacific. Nobody knows quite where.'],
 'Edible crab':['My shell has a wavy edge, just like a pie.','At night I dig in the sand for shellfish.'],
 'Velvet crab':['My back legs are paddles. Off I go!','My eyes are red, and my shell is soft and furry.'],
 'Sally Lightfoot':['I was nearly black when I was small. Look at me now!','I scrape tiny green plants off the rocks.'],
 'Snakelocks anemone':['I love a sunny pool. Tiny algae inside me feed on light.','I hardly ever pull my tentacles in.'],
 'Dahlia anemone':['Gravel sticks to me. I think it suits me.','When I close up, you might take me for a heap of stones.'],
 'Starlet anemone':['I keep my feet in the mud and my tentacles out.','I am tiny. Please do not lose me!'],
 'Tompot blenny':['These are not horns. They are two little branching tentacles.','Nobody else has a face with marks like mine.'],
 'Montagu\'s blenny':['I am small, and a shallow pool is plenty for me.','When a barnacle puts its feet out, I am ready.'],
 'Butterfly blenny':['The big eye on my back is only a spot.','An empty shell makes a fine roof for a nest.'],
 'Cushion star':['I am plump, with five very short arms.','I tidy up. I eat what is left behind.'],
 'Ochre star':['Some of my family are purple, and some are orange.','I can hold on while big waves go over me.'],
 'Sunflower star':['I began with five arms. I did not stop there.','For a starfish, I am really quick.'],
 'Pacific lumpsucker':['I am about as big as a golf ball, and just as round.','Under my belly is a sucker. I hold on and wait.'],
 'Spiny lumpsucker':['I like very cold water.','My bumps are hard, like little cones.'],
 'Smooth lumpsucker':['I have no bumps at all. Feel how smooth!','Jellyfish are my favourite. They wobble.'],
 'Knysna seahorse':['My whole family lives in three river mouths.','I hold on with my tail and watch my food float past.'],
 'White\'s seahorse':['I like to start the day with a dance.','Somebody built my family a hotel. It was very kind.'],
 'Big-belly seahorse':['I am one of the biggest seahorses there is.','Dads of my kind carry the eggs in a pouch.']
};
const speciesFacts={
 Woodlouse:['I tuck myself under leaf litter and old logs.','Damp leaves break down faster. I eat the soft bits.'],
 Snail:['I like sleeping amongst damp moss and leaves.','I graze on shoots and petals. I leave a trail on glass.'],
 Cricket:['Tall grass and twigs are my hiding places.','I nibble grass tips. Trim overgrown tufts.'],
 Ladybird:['Flowers and tall grass make cosy beds.','I hunt aphids on blooms and grass. I leave the petals alone.'],
 Frog:['I settle by a pond, moss or a shady log.','Flowers near a clean pond bring more flies for me to catch.'],
 'Sand lizard':['A warm rock near a heat lamp suits me.','Warm stones attract small insects for me to hunt.'],
 Butterfly:['I fold my wings and rest among the flowers.','I sip nectar and leave the petals alone. More blooms mean more meals.'],
 Hedgehog:['I curl up under leaves or beside an old log.','I root through leaf litter for beetles after dark.'],
 Newt:['I keep cool in the pond and rest under wet moss.','I raise my crest to say hello. Too much heat makes me grumpy.'],
 Firefly:['I sleep in the reeds all day and light up after nine.','I flash to send messages. Damp reeds give me dew to sip.'],
 'Field mouse':['I curl up in long grass or under a log.','I nibble seeds and bury the spares for later.'],
 Toad:['I spend the day tucked away under a log or leaves.','I eat slugs after dark. I puff up if you startle me.'],
 Spider:['I hang my web between a branch and some twigs.','I wait by my web after dark. I dance when I am happy.'],
 Gecko:['I warm up by day, then tuck into my burrow.','My toes stick to anything. I lick my eyes to clean them!'],
 'Hermit crab':['I borrow my home. When I grow, I look for a bigger shell.','I tuck right inside if you tap the glass. I nibble seaweed and scraps.'],
 Scorpion:['I hide under a hot rock by day and glow after dark.','I get my water from the beetles I catch, so keep my sand dry.'],
 Axolotl:['I never leave the water. Two ponds side by side make my lake.','I wave my gills to say hello. Keep my water cool and clean.'],
 Earthworm:['I spend the day underground and come up after dark.','I pull old leaves into my burrow and turn them into rich soil.'],
 'Moss sprite':['I nap in deep moss and sing when I think nobody can hear.','Flowers come up where I dance. Please keep the floor tidy.'],
 'Ember drake':['I sleep on hot stones by day and glow after dark.','I toast my supper with one small puff. I am always careful.'],
 Stickleback:['Count the spines on my back. Most of us have three.','In spring a male turns red and builds a nest of weed. Then he guards the eggs.'],
 Minnow:['I love cool, clear water with plenty of bubbles in it.','In the wild I swim in a crowd. If one of us is hurt, the rest can smell the danger.'],
 Bullhead:['I hide under a stone by day and come out as it gets dark.','I cannot float like other fish, so I rest on the river bed.'],
 Perch:['My dark stripes hide me among the stems.','The fin on my back has sharp spines. I raise it when I feel bold.'],
 'Crucian carp':['I can last for months in a frozen pond with no air at all.','I love thick weed and a soft bed to sift through.'],
 'Arctic char':['My family has lived in deep, cold lakes since the Ice Age.','When I am ready for a family, my belly turns bright red.'],
 Eel:['I hide by day and come out as it gets dark.','One day I will swim thousands of kilometres to the Sargasso Sea.'],
 'Shore crab':['I walk sideways, and I can be green, orange or red.','When I grow, I climb out of my old shell. The new one is soft at first.'],
 'Beadlet anemone':['I am an animal, not a flower. My tentacles catch my supper.','When the tide goes out I close up tight and look like a blob of jelly.'],
 Shanny:['When the tide goes out I can wait under damp weed, breathing air.','I have no scales. I am smooth, and very good at squeezing under ledges.'],
 Starfish:['I walk on hundreds of tiny tube feet, very slowly.','If I lose an arm, I can grow a new one.'],
 Lumpsucker:['I am not much of a swimmer. I would rather hold on.','A father of my kind guards the eggs for weeks on end.'],
 Seahorse:['I hold on with my tail, so the sea cannot carry me off.','Dads of my kind carry the eggs. It is a very good system.'],
 'Stag beetle':['I rest in rotting wood by day and march about after dark.','I drink sap. My young are grubs, and they eat the wood.'],
 'Hazel dormouse':['I curl up tight all day, with my tail around me.','I eat flowers, then berries, then nuts. I love to climb.'],
 'Slow worm':['I am a lizard, not a worm. I like to lie under something warm.','I hunt in the compost for grubs and little snails.'],
 'Leopard slug':['I rest in a crack by day and glide about after dark.','I eat old leaves and fungi. I am good for a garden.'],
 'Dart frog':['My blue skin tells everybody that I taste horrible.','I hunt all day, one tiny ant at a time.'],
 'Leaf insect':['I keep still all day. After dark I have a walk and a meal.','I even have brown spots and a ragged edge, like a real leaf.'],
 Chameleon:['I drink the drops that run down the leaves.','My eyes can look at two different things at once.'],
 'Giant millipede':['I eat fallen leaves, and turn them into good earth.','My legs move in waves, from the back to the front.'],
 'Bearded dragon':['I go darker to warm up, and paler to cool down.','My beard can turn almost black when I want to look big.'],
 Jerboa:['I never need to drink. All my water comes from my food.','By day I stay in my burrow. It winds down like a spiral stair.'],
 'Desert beetle':['My blue coat is a kind of wax. It keeps my water in.','If I get wet, the blue washes off and I am black underneath.'],
 Tortoise:['I am one of the smallest tortoises in the world.','There are only about 7,500 of us left in the wild.']
};
function lessons(t,p){
 let pr=profileOf(p.kind),f=kindSays[idOf(p)]||speciesFacts[p.kind];
 let pref=preferences(p);
 return ['My favourite bed is '+shortItem(pref.bed).toLowerCase()+'. '+f[0],
 'I love '+favouriteFood(p).toLowerCase()+'. I check '+shortItem(pref.food).toLowerCase()+' first.',
 f[1],pr.nocturnal?'I explore at night and sleep from 9 am to 9 pm.':'I rest from 9 pm to 9 am. I eat and drink while awake.',
 'My favourite game is '+pr.game+'. Play helps us bond.',
 ({Timid:'I used to shy away from taps. Gentle care builds trust.',Curious:'Slide your finger across the glass and I will follow it.',Lazy:'I like a long rest near my shelter.',Playful:'Tap the glass to see me bounce over.',Adventurous:'I like exploring beyond my shelter.'})[p.trait],
 'I drink from clean dishes and ponds. Algae spoils the water.',
 'Feed me at the same spot a few times and I will remember it.']
}
let watchStamp=0,logPage=0,logTab=0;
const studyTime=45000,studyBreak=120000;
function learn(t,p,dt,n){
 if(!p?.name||document.hidden||!watching||dt<=0)return;
 let list=lessons(t,p);if(p.knowledge.length>=list.length||p.readyAt>n)return;
 p.studied=min(studyTime,p.studied+min(dt,max(0,n-p.readyAt)));
 if(p.studied<studyTime)return;
 let s=list[p.knowledge.length];p.knowledge.push({n,s,icon:'book'});p.readyAt=n+studyBreak;p.studied=0;
 thought(p,n,'Learned - '+s,'book');countEvent(t,'tips');fx('win');save()
}
function observation(t){
 let p=t.pet;if(!p?.name)return;
 let n=now(),remaining=max(0,p.readyAt-n),all=p.knowledge.length>=lessons(t,p).length;
 let recent=p.knowledge.at(-1),showTip=recent&&n-recent.n<12000;
 let y=H-34,pct=all||remaining?100:floor(p.studied/studyTime*100);
 if(showTip){
 let lines=wrap(recent.s,149),h=lines.length*10+24;
 frame(X-82,y-h-3,164,h,'w','d','g');txt('New field note',X,y-h+3,'j');textBlock(recent.s,X,y-h+16,149,'b','center',10)
 }
 frame(X-82,y,164,29,'a','n','t');spr('book',X-70,y+13);
 let secs=Math.ceil(remaining/1000);
 let title=all?'All notes learned':remaining?'Next note in '+floor(secs/60)+':'+String(secs%60).padStart(2,'0'):'Watching  '+p.knowledge.length+'/'+lessons(t,p).length;
 txt(title,X-57,y+5,'w','left');txt(pct+'%',X+75,y+5,'g','right');
 rect(X-57,y+17,131,6,'n');rect(X-56,y+18,floor(129*pct/100),4,remaining?'g':'m')
}
function logView(p){
 if(!p)return dismiss();
 let y=modalBox(340,p.name),list=logTab?[...p.knowledge].reverse():p.events,per=logTab?3:4,limit=max(1,Math.ceil(list.length/per));
 logPage=min(logPage,limit-1);
 ;['Activity','Watch notes'].forEach((s,i)=>btn(s,X-85+86*i,y,84,24,()=>{logTab=i;logPage=0},i===logTab?'green':'gold'));
 if(!list.length){spr('book',X,y+81,3);textBlock(logTab?'Watch for 45 seconds to learn a new fact. Your progress carries over.':'Meals, play, sleep and little thoughts will appear here.',X,y+112,147)}
 list.slice(logPage*per,logPage*per+per).forEach(({n,s,icon},j)=>{
 let date=new Date(n),v=y+31+j*(logTab?67:51);
 frame(X-85,v,170,logTab?64:49,'w','d','h');
 spr(icon,X-74,v+10);
 txt(date.toLocaleDateString('en-GB')+'   '+date.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}),X-62,v+6,'c','left');
 let lines=wrap(s,154);if(!logTab&&lines.length>2)lines=icon==='book'?['New note saved. See Watch notes.']:lines.slice(0,2);
 lines.forEach((line,i)=>txt(line,X-77,v+20+11*i,'b','left'))
 });
 btn('Newer',X-83,y+239,57,23,()=>logPage=max(0,logPage-1),logPage?'gold':'off');txt((logPage+1)+'/'+limit,X,y+247);
 btn('Older',X+26,y+239,57,23,()=>logPage=min(limit-1,logPage+1),logPage+1<limit?'gold':'off');
 btn('Profile',X-83,y+269,48,25,()=>show('pet'));btn('In Watch',X-33,y+269,54,25,()=>{seenPage=0;show('seenbook')},'green');hits.at(-1).label='Seen while watching';btn('Scrapbook',X+23,y+269,60,25,openMemories,'gold')
}
