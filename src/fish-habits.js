// How each fish shows the habit that is all its own. The rules and words are in signatures.js, and where it stops is in swimSpot.
// x and z are the middle of the fish, s its size, d is 1 when it faces right, and v runs from 0 to 1 while the habit lasts.
const silt='#c4b596',siltDark='#8d7a5f',
swish=(p,x,z,s,d,quick)=>fishArt(p,x,z,s,d<0,false,quick),
// Belly up, still facing the same way.
bellyUp=(p,x,z,s,d)=>{ctx.save();ctx.translate?.(x,z);ctx.scale?.(1,-1);petSprite(p,0,0,s,d<0);ctx.restore()},
// Three stems of water weed that sway. They are drawn behind a fish, in front of it, or both.
weedArt=(x,z,s,h,list)=>{for(let [dx,n] of list)for(let i=0;i<h*s;i+=2){let u=x+dx*s+round(sin(i*.13+T*1.4+n)*2);rect(u,z+9*s-i,Math.ceil(1.4*s),2,n%2?'j':'l');if(i%8===4)rect(u+(i%16===4?s:-4*s),z+9*s-i,4*s,Math.ceil(1.4*s),n%2?'l':'m')}},
// A flat stone overhead, for a nest with a roof.
roofArt=(x,z,s)=>{for(let e of [-1,1]){oval(x+e*15*s,z+3*s,5*s,7*s,'k');oval(x+e*15*s,z+3*s,4*s,6*s,'A');oval(x+e*15*s-s,z+s,2*s,2*s,'B')}oval(x,z-11*s,19*s,5*s,'k');oval(x,z-11*s,18*s,4*s,'B');oval(x-3*s,z-13*s,11*s,s,'C');rect(x-13*s,z-8*s,26*s,s,'A')},
specks=(x,z,s,d,n,c)=>{for(let j=0;j<n;j++){let f=(T*1.1+j/n)%1;alpha(.8*(1-f),()=>rect(x+d*(f*13+j%3*2)*s,z-(sin(f*3)*(4+j%3*2))*s,s,s,c))}};
Object.assign(habitArt,{
 Stickleback(p,x,z,s,d,v){
  // The nest grows a leaf at a time, and he dabs each one with glue.
  let u=x+d*17*s,n=3+floor(v*9),dab=max(0,sin(T*4.5));
  oval(u,z+6*s,8*s,2*s,siltDark);for(let i=0;i<n;i++){let a=i*2.4;rect(u+round(cos(a)*(6-i%3))*s-2*s,z+(3+round(sin(a)*3))*s,4*s,s,i%3?'l':'j')}
  if(n>6)oval(u-d*2*s,z+4*s,2*s,2*s,'n');swish(p,x+round(dab*3)*d*s,z+(dab>.5?s:0),s,d,true);
  if(dab>.4)line(x+d*9*s,z+3*s,u-d*3*s,z+4*s,'w',max(1,s*.5))
 },
 Minnow(p,x,z,s,d,v){
  // Something large and dark waits further off. It goes up, looks, and darts back.
  d=x>X?-1:1;let far=ease(v,.05,.4)-ease(v,.62,.72),u=x+d*26*s;
  alpha(.32*min(1,v*6,(1-v)*6),()=>spr('Perch',u+round(sin(T*.8)*2),z-3*s,s,d>0,Object.fromEntries(keys(P).map(k=>[k,'#123f52']))));
  let home=v>.62;swish(p,x+d*round(far*9)*s,z+round(sin(T*9)*(far===1?.6:0))*s,s,home?-d:d,true);
  if(v>.42&&v<.62)txt('!',x+d*9*s,z-14*s,'w')
 },
 Bullhead(p,x,z,s,d,v){
  // His stone, with the eggs hanging under it. He comes forward to see off anybody who looks in.
  let out=max(0,sin((v-.15)*Math.PI*2.4))*(v<.9),u=x-d*2*s;
  oval(u,z-3*s,17*s,11*s,'k');oval(u,z-3*s,16*s,10*s,'A');oval(u-3*s,z-8*s,9*s,4*s,'B');oval(u,z+s,13*s,8*s,'n');rect(u-15*s,z+7*s,31*s,3*s,siltDark);
  for(let i=0;i<9;i++)rect(u+(i-4)*2*s,z-(6-abs(i-4)*.6)*s,s,(1+i%2)*s,i%3?'g':'f');
  petSprite(p,x+d*round(out*5)*s,z+2*s,s,d<0);if(out>.5)for(let e of [0,1])bubble(x+d*(15+e*4)*s,z-(1+e*3+T*5%4)*s,1+e)
 },
 Perch(p,x,z,s,d,v){
  // One lacy ribbon, longer and longer, that waves as it goes.
  let n=floor(ease(v,.08,.8)*26);for(let i=0;i<n;i++){let u=x-d*(9+i*.9)*s,w=z+(sin(i*.55+T*2)*2.4+i*.28)*s;rect(u,w,2*s,2*s,i%2?'w':'#dff3ea');if(i%3===1)rect(u,w+s*.5,s,s,'#9fc9c4')}
  swish(p,x+d*round(v*4)*s,z,s,d,v>.08&&v<.8)
 },
 'Crucian carp'(p,x,z,s,d,v){
  // Perfectly still in the cold, with frost drifting by and hardly a bubble.
  let cold=min(1,v*5,(1-v)*5);alpha(.2*cold,()=>oval(x,z,20*s,14*s,'x'));petSprite(p,x,z,s,d<0,{},v>.18&&v<.86);
  for(let j=0;j<7;j++){let f=(T*.12+j/7)%1;alpha(.8*cold*sin(f*Math.PI),()=>puff(x+(j*37%34-17)*s,z+(f*26-15)*s,1,'w'))}
  if(v>.88)bubble(x+d*13*s,z-(v-.88)*90*s,2)
 },
 'Arctic char'(p,x,z,s,d,v){
  // A hollow, then orange eggs, then gravel swept back over them.
  let deep=ease(v,.05,.4),lay=v>.45,cover=ease(v,.68,.92),dig=v<.42||v>.66,g=z+9*s;
  oval(x,g,round((4+deep*10)*s),round((1+deep*2)*s),siltDark);if(lay)for(let i=0;i<8;i++)if(i/8<ease(v,.45,.62)+.01)rect(x+(i-4)*2.2*s,g+(i%2-.5)*s,s,s,'o');
  if(cover>0)for(let i=0;i<cover*22;i++)rect(x+(i*7%25-12)*s,g+(i%3-1)*s,2*s,s,i%2?silt:'#a99b84');
  swish(p,x+(dig?round(sin(T*15)):0)*s,z+(dig?round(abs(sin(T*7))):1)*s,s,d,dig);if(dig)specks(x-d*6*s,g,s,-d,6,silt)
 },
 Eel(p,x,z,s,d,v){
  // A thread of scent winds its way to the nose.
  d=x>X?-1:1;for(let j=0;j<16;j++){let f=(j/16+T*.22)%1,u=x+d*(12+(1-f)*34)*s;alpha(.75*sin(f*Math.PI),()=>rect(u,z+(sin(f*9+T)*4-5)*s,2*s,s,j%3?'E':'F'))}
  swish(p,x+d*round(sin(T*1.8)*1.5+ease(v,.5,.9)*4)*s,z,s,d,false);if(sin(T*5)>.2)rect(x+d*12*s,z-7*s,s,2*s,'w')
 },
 'Shore crab'(p,x,z,s,d,v){
  // A small moon climbs over it, a wave follows, and it steps up and down with them.
  let q=v*Math.PI*2,rise=min(1,v*6,(1-v)*6);alpha(.9*rise,()=>{let u=x+cos(q-2)*17*s,w=z-(15+sin(q-2)*5)*s;oval(u,w,3*s,3*s,'h');oval(u+s,w-s,2*s,2*s,'w');for(let j=0;j<11;j++)rect(x+(j-5)*4*s,z+(8-sin(q)*2+sin(j*.8+T*2))*s,3*s,s,j%2?'x':'w')});
  poolArt(p,x+round(sin(T*5)*2)*s,z-round((1+sin(q))*2)*s,s,d<0,false,true)
 },
 'Beadlet anemone'(p,x,z,s,d,v){
  // Somebody comes too near. The blue beads swell up under its tentacles until they go away.
  let near=min(1,v*3,(1-v)*4),big=v>.28&&v<.85;alpha(.55*near,()=>spr('Beadlet anemone',x+d*(34-near*8)*s,z+s,s,d>0,{r:'j',o:'l',i:'m',q:'u',b:'n'}));
  poolArt(p,x-d*(big?1:0)*s,z,s,d<0,false,true);for(let j=0;j<7;j++){let u=x+(j-3)*2.6*s,w=z-(1.5-abs(j-3)*.35)*s;if(big){oval(u,w,1.5*s,1.5*s,'k');rect(u-s*.5,w-s*.5,s,s,'q');dot(u-s*.5,w-s*.5,'w')}else rect(u,w,s,s,'q')}
  if(big&&sin(T*6)>0)txt('!',x+d*21*s,z-14*s,'w')
 },
 Shanny(p,x,z,s,d,v){
  // Off it goes, a look around, and straight back to its own hole.
  let out=ease(v,.05,.35)-ease(v,.6,.85),u=x+d*26*s*out,home=v>.6;spr('seashelf',x-d*4*s,z-2*s,s);
  if(out>.9){txt('?',u,z-14*s,'w')}for(let j=0;j<4;j++)if(home&&out>.1)rect(x+d*(6+j*6)*s,z+7*s,2*s,s,'#fff3c4');
  swish(p,u,z-round(abs(sin(out*Math.PI))*4)*s,s,home?-d:d,out>.05&&out<.95);if(v>.88)spr('heart',x,z-15*s)
 },
 Starfish(p,x,z,s,d,v){
  // It hunches over a mussel and pulls. Slowly the two halves come apart.
  let on=min(1,v*4,(1-v)*5),open=ease(v,.35,.8),g=z+7*s;
  for(let e of [-1,1]){oval(x+e*(2+open*2)*s,g+2*s,3*s,4*s,'k');oval(x+e*(2+open*2)*s,g+2*s,2*s,3*s,e<0?'z':'s')}if(open>.2)oval(x,g+2*s,round((1+open)*s),2*s,'f');
  poolArt(p,x,z-round(on*4-abs(sin(T*2.2))*on)*s,s,false,false,true);if(open>.1&&open<1)for(let e of [-1,1])rect(x+e*(13+sin(T*8))*s,z-2*s,s,4*s,'w')
 },
 Lumpsucker(p,x,z,s,d,v){
  // Wave after wave rushes over it, and it does not budge.
  let push=max(0,sin(v*Math.PI*6)),g=z+7*s;oval(x,g+2*s,17*s,4*s,'k');oval(x,g+2*s,16*s,3*s,'A');oval(x-3*s,g+s,9*s,s,'B');
  for(let j=0;j<8;j++){let f=(T*.9+j/8)%1;alpha(push*.8*sin(f*Math.PI),()=>rect(x-d*(24-f*48)*s,z+(j*7%19-11)*s,7*s,s,j%2?'x':'w'))}
  petSprite(p,x+d*round(push*1.6)*s,z,s,d<0,{},push>.75);if(push<.1&&v>.2)for(let j=0;j<2;j++)bubble(x+d*(12+j*3)*s,z-(4+T*9%9+j*4)*s,1+j)
 },
 Seahorse(p,x,z,s,d,v){
  // It takes hold of a stem and slowly turns the colour of the weed.
  let mix=min(1,v*3.4,(1-v)*4);weedArt(x-d*3*s,z+4*s,s,26,[[-7,1],[0,2],[8,3]]);
  petSprite(p,x,z+round(sin(T*1.5))*s,s,d<0,{e:'j',f:'l',g:'m',y:'y',m:'y'});alpha(1-mix,()=>petSprite(p,x,z+round(sin(T*1.5))*s,s,d<0));
  weedArt(x-d*3*s,z+4*s,s,14,[[3,5]]);if(mix===1)for(let j=0;j<4;j++)if(sin(T*3+j*1.7)>.4)puff(x+[-11,10,-8,12][j]*s,z+[-9,-4,6,8][j]*s,1,'h')
 },
 'Ninespine stickleback'(p,x,z,s,d,v){
  let u=x+d*18*s;weedArt(u,z,s,16,[[0,1]]);oval(u,z,5*s,4*s,'j');oval(u-d*s,z,3*s,3*s,'l');for(let i=0;i<5;i++)rect(u+(i%3-1)*2*s,z+(i%2*2-1)*s,s,s,'g');
  swish(p,x,z+round(sin(T*8)*.7)*s,s,d,true);
  for(let j=0;j<5;j++){let f=(T*1.4+j/5)%1;alpha(.7*(1-f),()=>rect(x+d*(9+f*8)*s,z+(j-2)*2*s,3*s,max(1,s*.5),'w'))}
 },
 'Greek stickleback'(p,x,z,s,d,v){
  // It backs in among the leaves until only its eye shows.
  let hid=min(1,v*3.5,(1-v)*5);weedArt(x-d*4*s,z,s,24,[[-9,1],[1,2],[9,3]]);
  swish(p,x+d*round((1-hid)*9)*s,z,s,d,false);weedArt(x-d*4*s,z,s,20+round(hid*4),[[-6,4],[-1,5],[4,6]])
 },
 'Brook stickleback'(p,x,z,s,d,v){
  // Head first into the soft bed, a rest, and up again. Only its eye and a few spines stay in sight.
  let down=ease(v,.12,.3)-ease(v,.82,.95),floorY=z+8*s;oval(x,floorY+s,round((8+down*7)*s),round((1+down)*s),siltDark);
  ctx.save();ctx.beginPath();ctx.rect(x-30*s,z-30*s,60*s,38*s);ctx.clip();petSprite(p,x,z+round(down*9)*s,s,d<0);ctx.restore();
  if(down>0)for(let i=0;i<9;i++)rect(x+(i*5-21)*s*down,floorY-(i%3===1?2:1)*s,4*s,2*s,i%2?silt:'#d9cba8');
  if(down>.05&&down<.98)specks(x,floorY,s,d,7,silt);if(down===1&&T%2<1)bubble(x+d*8*s,floorY-(4+T%2*9)*s,1)
 },
 'Swamp minnow'(p,x,z,s,d,v){
  // In front of one stem and behind the next.
  let a=v*Math.PI*3,u=x+round(sin(a)*11)*s,way=cos(a)<0?-1:1;weedArt(x,z,s,22,[[-9,1],[5,2]]);swish(p,u,z+round(sin(a*2)*2)*s,s,way,true);weedArt(x,z,s,18,[[-2,3],[12,4]])
 },
 'Fathead minnow'(p,x,z,s,d,v){
  // Back and forth along the roof, and the dirt comes down.
  roofArt(x,z-s,s);let go=round(sin(v*Math.PI*6)*6);swish(p,x+go*s,z-(1+max(0,sin(T*11)))*s,s,cos(v*Math.PI*6)<0?-1:1,true);
  for(let j=0;j<6;j++){let f=(T*.8+j/6)%1;alpha(.8*(1-f),()=>rect(x+(go+j*3-8)*s,z+(f*15-7)*s,s,s,j%2?'l':siltDark))}
  if(v>.55)for(let j=0;j<2;j++)if(sin(T*4+j*2)>0)puff(x+(j?9:-9)*s,z-10*s,max(1,s*.5),'w')
 },
 'Blackside dace'(p,x,z,s,d,v){
  // Bite by bite, the green comes off a stone.
  let u=x+d*15*s,peck=max(0,sin(T*6)),left=round((1-v)*9);oval(u,z+6*s,8*s,5*s,'k');oval(u,z+6*s,7*s,4*s,'B');oval(u-2*s,z+4*s,3*s,s,'C');
  for(let i=0;i<9;i++)if(i<left){rect(u+d*(4-i)*1.5*s,z+(2+abs(4-i)*.5)*s,2*s,s,i%2?'l':'m')}
  swish(p,x+d*round(peck*2)*s,z+round(peck)*s,s,d,true);if(peck>.5)rect(x+d*11*s,z+(4+T*6%3)*s,s,s,'m')
 },
 'Alpine bullhead'(p,x,z,s,d,v){
  // Three small hops along the bed, a pause, and a snap.
  d=x>X?-1:1;let step=min(3,floor(v/.17)),u=step*4,lunge=ease(v,.6,.66)*9,gone=v>.65,bite=x+d*31*s;
  if(!gone)spr('shrimp',bite+round(sin(T*3)*1.4)*s,z+2*s,s,d<0);else for(let j=0;j<4;j++){let f=(v-.65)/.35;alpha(1-f,()=>bubble(bite+(j-2)*3*s,z-(f*18+j*2)*s,1+j%2))}
  petSprite(p,x+d*round(u+lunge)*s,z+(v<.51&&v%.17<.05?-s:0),s,d<0);if(v<.51&&v%.17<.06)for(let e of [-1,1])alpha(.6,()=>oval(x+d*(u+e*6)*s,z+6*s,3*s,s,silt))
 },
 'Mottled sculpin'(p,x,z,s,d,v){
  let over=v>.16&&v<.88,n=floor(ease(v,.24,.8)*8);roofArt(x,z-2*s,s);for(let i=0;i<n;i++)rect(x+(i*2-8)*s,z-(8-i%2)*s,s,2*s,i%2?'f':'g');
  if(over)bellyUp(p,x+round(n*1.2-5)*s,z-s,s,d);else petSprite(p,x,z+2*s,s,d<0);if(abs(v-.16)<.04||abs(v-.88)<.04)specks(x,z+6*s,s,d,6,'w')
 },
 'Lez bullhead'(p,x,z,s,d,v){
  // Another one comes too close, and is sent off.
  d=x>X?-1:1;let near=ease(v,.05,.42),run=ease(v,.5,.68),rush=run-ease(v,.74,.92),u=x+d*(46-near*18+run*26)*s;
  alpha(.75*min(1,(1-run)*2,v*8),()=>spr('Alpine bullhead',u,z+s,s,run?d<0:d>0,Object.fromEntries([...'AjlmhbDC'].map(k=>[k,'#5d6a63']))));
  for(let i=0;i<10;i++)rect(x+round(cos(i*.63)*17)*s,z+(7+round(sin(i*.63)*3))*s,2*s,s,i%2?'B':'C');
  petSprite(p,x+d*round(rush*10)*s,z+(near===1&&!run?round(sin(T*20)*.6):0)*s,s,d<0);if(rush>.1&&run<1)specks(x-d*4*s,z+6*s,s,-d,6,silt)
 },
 Ruffe(p,x,z,s,d,v){
  // Something brushes past. It goes stiff, and up come the spines.
  let up=ease(v,.24,.34)-ease(v,.84,.95),g=x+d*(40-ease(v,.02,.3)*18+ease(v,.38,.6)*34)*s;
  alpha(.4*min(1,v*8)*(1-ease(v,.5,.62)),()=>spr('Perch',g,z-s,s,v<.36?d>0:d<0,Object.fromEntries(keys(P).map(k=>[k,'#123f52']))));
  for(let i=0;i<5;i++){let h=round(up*(6-abs(i-1.5)))*s;if(h>0){rect(x-d*(3-i*1.6)*s*1.3,z-5*s-h,s,h,'k');rect(x-d*(3-i*1.6)*s*1.3,z-5*s-h,s,max(1,h-s),'#fff1c9')}}
  petSprite(p,x+(up===1?round(sin(T*22)*.5):0)*s,z,s,d<0);if(up>.5&&v<.6)txt('!',x+d*12*s,z-15*s,'w')
 },
 'Yellow perch'(p,x,z,s,d,v){
  // The rest of the school drifts in around it, and they swim on together.
  let on=min(1,v*3,(1-v)*4);for(let [a,b,n] of [[-17,-9,0],[-20,7,2],[8,-13,4],[11,11,1]])alpha(on*.8,()=>spr('Yellow perch',x+d*(a-(1-on)*16+sin(T*1.6+n)*2)*s,z+(b+sin(T*2+n))*s,max(1,floor(s*.6)),d<0,tints['Yellow perch']));
  swish(p,x+d*round(sin(T*1.6)*2)*s,z,s,d,true)
 },
 Asprete(p,x,z,s,d,v){
  // The night pales, and it slides back in under its own stone.
  let home=ease(v,.15,.6),u=x-d*3*s;alpha(.22*home,()=>oval(x,z-6*s,24*s,16*s,'h'));
  petSprite(p,u+d*round((1-home)*26)*s,z+(home<1&&home>0?round(abs(sin(T*9)))*-1:0)*s,s,d>0,{},v>.78);
  oval(u-d*2*s,z-5*s,17*s,7*s,'k');oval(u-d*2*s,z-5*s,16*s,6*s,'A');oval(u-d*5*s,z-8*s,10*s,3*s,'B');for(let e of [-1,1])oval(u-d*2*s+e*14*s,z+4*s,4*s,4*s,'A');
  if(home>0&&home<1)specks(u+d*(1-home)*20*s,z+5*s,s,d,5,silt)
 },
 Tench(p,x,z,s,d,v){
  // Nose down, tail up, and a string of bubbles out of the mud.
  let down=min(1,v*5,(1-v)*6),g=z+10*s;oval(x+d*9*s,g,round((5+down*7)*s),2*s,siltDark);
  ctx.save();ctx.translate?.(x,z);ctx.rotate?.(d*down*.42);petSprite(p,round(sin(T*7)*down)*s,0,s,d<0);ctx.restore();
  if(down===1){specks(x+d*10*s,g-s,s,d,8,silt);for(let j=0;j<4;j++){let f=(T*.5+j/4)%1;alpha(1-f,()=>bubble(x+d*(11+j%2*4)*s,g-f*26*s,1+j%2))}if(T%3<1)rect(x+d*14*s,g-2*s,2*s,s,'r')}
 },
 Goldfish(p,x,z,s,d,v){
  // The gold fades to olive, the colour of its wild family, and comes back.
  let wild=min(1,v*3,(1-v)*3.4);if(!p.shiny)petSprite(p,x,z,s,d<0,{d:'#3d4526',e:'#5f6b35',f:'#87914a',g:'#b3b06a',h:'#dcd7a6'});
  alpha(p.shiny?1:1-wild,()=>petSprite(p,x,z,s,d<0));weedArt(x-d*5*s,z+2*s,s,round(14*wild),[[-8,1],[13,4]]);
  for(let j=0;j<4;j++)if(wild>.1&&wild<1&&sin(T*5+j*1.9)>.2)puff(x+[-12,9,-5,13][j]*s,z+[-8,-9,8,5][j]*s,max(1,s*.5),j%2?'g':'m')
 },
 'Gengoro-buna'(p,x,z,s,d,v){
  // A green cloud drifts in at the mouth, and clear water comes out at the gills.
  let on=min(1,v*5,(1-v)*5);for(let j=0;j<16;j++){let f=(T*.55+j/16)%1,w=(j*7%19-9)*(1-f)*1.2;alpha(on*min(1,f*4),()=>rect(x+d*(12+(1-f)*26)*s,z+(w+1)*s,s,s,j%3?'m':'l'))}
  for(let j=0;j<4;j++){let f=(T*.8+j/4)%1;alpha(on*.7*(1-f),()=>rect(x+d*(4-f*12)*s,z+(3+f*5+j%2)*s,2*s,max(1,s*.5),'w'))}
  swish(p,x,z+round(sin(T*1.5))*s,s,d,false);if(on===1)oval(x+d*11*s,z+s,s,round((1.4+sin(T*4)*.6)*s),'n')
 },
 'Brook trout'(p,x,z,s,d,v){
  // A mayfly dips too low. Up it goes, and the fly is gone.
  let up=ease(v,.4,.5)-ease(v,.56,.72),got=v>.49,u=x+d*(13+round(sin(T*2)*3)*!got)*s,w=z-(21-abs(sin(T*3))*3)*s;
  if(!got){rect(u-s,w,3*s,s,'k');for(let e of [-1,1])alpha(.8,()=>rect(u+e*s,w-(sin(T*26)>0?2:1)*s,s,2*s,'w'))}
  swish(p,x+d*round(up*3)*s,z-round(up*15)*s,s,d,up>0);if(got&&v<.75){let f=(v-.49)/.26;alpha(1-f,()=>{for(let e of [-1,1])rect(x+d*13*s+e*(3+f*14)*s,z-18*s,4*s,max(1,s*.5),'w')})}
  if(v>.78)spr('heart',x,z-15*s)
 },
 'Windermere charr'(p,x,z,s,d,v){
  // Water fleas hop about in the open lake, and it picks them off.
  let n=7,left=n-floor(ease(v,.15,.9)*n);for(let j=0;j<left;j++){let u=x+d*(14+j*4.2)*s-d*ease(v,.15,.9)*4*s,w=z+(sin(T*3+j*2)*3-abs(sin(T*5+j))*3+j%3*3-3)*s;rect(u,w,s,s,'h');rect(u-d*s,w-s*.5,max(1,s*.5),max(1,s*.5),'o')}
  swish(p,x+d*round(max(0,sin(v*Math.PI*14))*3)*s,z+round(sin(T*2))*s,s,d,true)
 },
 'Bull trout'(p,x,z,s,d,v){
  // The current pours past. It leans in and holds its place, then gains a little.
  let on=min(1,v*5,(1-v)*5);for(let j=0;j<12;j++){let f=(T*1.3+j/12)%1;alpha(on*.75*sin(f*Math.PI),()=>rect(x+d*(28-f*56)*s,z+(j*11%27-13)*s,(5+j%3*2)*s,max(1,s*.5),j%3?'x':'w'))}
  swish(p,x+d*round(ease(v,.2,.8)*10-4+sin(T*6)*.8)*s,z+round(sin(T*3)*.7)*s,s,d,true)
 },
 'American eel'(p,x,z,s,d,v){
  // Up a wet wall it goes, a wriggle at a time, with water running down beside it.
  d=x>X?-1:1;let up=ease(v,.15,.75),u=x+d*5*s;for(let j=0;j<5;j++){rect(u+(j%2?0:d*s)-(d<0?8*s:0),z+(9-j*7)*s-6*s,9*s,7*s,j%2?'A':'B');rect(u+(j%2?0:d*s)-(d<0?8*s:0),z+(9-j*7)*s-6*s,9*s,s,'C')}
  for(let j=0;j<5;j++)alpha(.8,()=>rect(u-d*s,z+((T*16+j*7)%35-25)*s,s,3*s,j%2?'u':'w'));
  ctx.save();ctx.translate?.(x+d*round((1-up)*-6+up*3)*s,z-round(up*13-4)*s);ctx.rotate?.(-d*min(1,up*4)*.95);petSprite(p,0,round(sin(T*8))*(up<1)*s,s,d<0);ctx.restore()
 },
 'Japanese eel'(p,x,z,s,d,v){
  // A big sleepy fish has it. First a tail, then the rest, and away.
  d=x>X?-1:1;let out=ease(v,.12,.72),gone=ease(v,.8,1),bx=x-d*13*s,dark=Object.fromEntries(keys(P).map(k=>[k,'#1d4a5c']));
  alpha(.85*(1-gone),()=>spr('Perch',bx-d*12*s,z-s,s+1,d<0,dark));
  ctx.save();ctx.beginPath();d>0?ctx.rect(bx+9*s,z-30*s,90*s,60*s):ctx.rect(bx-99*s,z-30*s,90*s,60*s);ctx.clip();
  swish(p,x+d*round(out*17-17+gone*6)*s,z+round(sin(T*10)*(out<1))*s,s,out<1?-d:d,true);ctx.restore();
  if(out>.05&&out<1)for(let j=0;j<2;j++)bubble(bx+d*(12+j*4)*s,z-(8+T*9%9+j*3)*s,1+j);if(gone>.3)txt('!',bx,z-15*s,'w')
 },
 'Longfin eel'(p,x,z,s,d,v){
  // A slow wave runs all the way down the fin on its back.
  let on=min(1,v*5,(1-v)*5),rows=sprites['Longfin eel'];
  for(let i=2;i<17;i++){let top=rows.findIndex(r=>r[i]!=='.'),h=(1.2+(1+sin(i*.8-T*5))*1.5)*on;rect(x+d*(i-10.5)*s-s/2,z+(top-5.5-h)*s,s,(h+1)*s,i%2?'#8a7058':'#b39a78')}
  petSprite(p,x,z,s,d<0);if(on===1)for(let j=0;j<3;j++){let f=(T*.7+j/3)%1;alpha(.5*(1-f),()=>rect(x-d*(11+f*10)*s,z-(4-j*3)*s,3*s,max(1,s*.5),'w'))}
 },
 // ---- The rock pool kinds.
 'Edible crab'(p,x,z,s,d,v){
  // Sand flies out behind it, the pit gets deeper, and a shell turns up at the bottom.
  let dig=min(1,v*2.2),up=ease(v,.5,.75),g=z+8*s,u=x+d*15*s;oval(u,g+s,round(4+dig*7)*s,round(1+dig*2)*s,'#8a7350');oval(u,g+s,round(2+dig*6)*s,round(1+dig)*s,'#6b5638');
  for(let j=0;j<3;j++)oval(x-d*(13+j*3)*s,g-(dig*(3-j))*s,4*s,round(1+dig*(2-j*.5))*s,j%2?'#d8c294':'#e6d3a8');
  if(up>0){oval(u,g-round(up*5)*s,4*s,2*s,'k');oval(u,g-round(up*5)*s,3*s,s,'#e8c9b4');rect(u-2*s,g-round(up*5)*s,4*s,s*.5,'#a9745a')}
  poolArt(p,x+d*round(abs(sin(T*6))*(v<.5))*s,z+s,s,d<0,false,v<.5);
  if(v<.5)for(let j=0;j<6;j++){let f=(T*1.7+j/6)%1;alpha(1-f,()=>rect(u-d*(4+f*26)*s,g-(sin(f*Math.PI)*(9+j))*s,2*s,s,j%2?'#f1e0b8':'#c9ae7c'))}
 },
 'Velvet crab'(p,x,z,s,d,v){
  // The flat back legs beat, and it lifts off and glides sideways.
  let on=sin(min(1,v)*Math.PI),u=x+d*round(sin(v*Math.PI*2)*9)*s,w=z-round(on*12)*s,b=sin(T*15)*on;alpha(.35,()=>oval(x+d*round(sin(v*Math.PI*2)*9)*s,z+9*s,round(10-on*3)*s,2*s,'k'));
  poolArt(p,u,w,s,d<0,false,false);
  for(let e of [-1,1]){let a=u+e*11*s,c=w+(4+b*3*e)*s;oval(a,c,3*s,2*s,'k');oval(a,c,2*s,s,'#5fc0e6');if(on>.3)for(let j=0;j<2;j++){let f=(T*2.2+j/2)%1;alpha(.7*(1-f),()=>rect(a+e*(2+f*7)*s,c+(1+f*4)*s,2*s,max(1,s*.5),'w'))}}
 },
 'Sally Lightfoot'(p,x,z,s,d,v){
  // Dark at first. With each new shell the red spreads, until it shines.
  let f=ease(v,.15,.75),step=floor(f*3)/3+max(0,f*3%1-.7)*1.1,bright=min(1,step);
  poolArt(p,x,z,s,d<0,false,v>.8);alpha(1-bright,()=>petSprite({...p,coat:0,look:[0,0,2,0]},x,z,s,d<0,{r:'#2c2a38',o:'#47435a',g:'#7a3b40',q:'#33566a'}));
  if(bright<1)alpha(1-bright,()=>{for(let j=0;j<7;j++)rect(x+((j*7)%13-6)*s,z+((j*5)%7-1)*s,s,s,'#d8402c')});
  if(f>0&&f<1&&f*3%1>.7)for(let j=0;j<6;j++){let a=j*Math.PI/3+T;rect(x+cos(a)*16*s,z+sin(a)*11*s,2*s,s*.5,'w')}if(v>.8)for(let j=0;j<4;j++)if(sin(T*5+j*2)>0)puff(x+[-13,12,-6,8][j]*s,z+[-8,-9,-12,6][j]*s,1,'h')
 },
 'Snakelocks anemone'(p,x,z,s,d,v){
  // Sunlight falls through the water. It leans into it, and the tiny algae inside it twinkle.
  let on=min(1,v*4,(1-v)*4);for(let j=0;j<4;j++)alpha(.22*on*(1+.3*sin(T*1.5+j)),()=>{for(let i=0;i<34;i+=2)rect(x+d*(20-j*9-i*.45)*s,z+(-26+i)*s,4*s,2*s,'#fff4b0')});
  poolArt(p,x+d*round(on*(1+sin(T*1.4))*.7)*s,z,s,d<0,false,true);
  for(let j=0;j<9;j++)if(sin(T*3.2+j*2.3)>.2)rect(x+((j*7)%17-8)*s,z+((j*5)%13-7)*s,s,s,j%3?'#e6ff9a':'w');
  for(let j=0;j<3;j++){let f=(T*.45+j/3)%1;alpha(on*sin(f*Math.PI),()=>bubble(x+(j*8-8)*s,z-(9+f*14)*s,1+j%2))}
 },
 'Dahlia anemone'(p,x,z,s,d,v){
  // It folds away among the stones. A prawn wanders over the top, and never knows.
  let shut=v>.2&&v<.84,g=z+8*s;for(let j=0;j<7;j++){let u=x+(j*9-27)*s;if(abs(u-x)>9*s){oval(u,g-s*(j%2),3*s,2*s,'#566340');oval(u,g-s*(j%2)-s*.5,2*s,s,j%3?'#8d8794':'#a8b47a')}}
  petSprite({...p,pose:shut?' closed':v%.1>.05?' beat':''},x,z,s,d<0,{},false);
  if(shut){let f=(v-.2)/.64,u=x+d*(26-f*52)*s,w=z-(3+sin(min(1,max(0,f*1.6-.3))*Math.PI)*8+abs(sin(T*8)))*s;spr('shrimp',u,w,s,d<0);if(f>.35&&f<.65)txt('?',u,w-14*s,'w')}
 },
 'Starlet anemone'(p,x,z,s,d,v){
  // Wriggling, it sinks until only the ring of tentacles shows, and a water flea drifts too near.
  let down=ease(v,.1,.5)-ease(v,.88,1),g=z+5*s;ctx.save();ctx.beginPath();ctx.rect(x-30*s,z-30*s,60*s,(30+5)*s);ctx.clip();
  petSprite({...p,pose:sin(T*3)>0?' beat':''},x+round(sin(T*9)*(v>.1&&v<.5))*s*.5,z+round(down*7)*s,s,d<0,{t:'#00000000',H:'#00000000'},false);ctx.restore();
  rect(x-24*s,g,48*s,5*s,'#8f7350');rect(x-24*s,g,48*s,s,'#c9a46b');for(let j=0;j<9;j++)rect(x+(j*5-21)*s,g+(1+j*2%3)*s,2*s,s,j%2?'#a27d4e':'#7a6142');
  for(let e of [-1,1])oval(x+e*8*s,g,3*s,s,'#b58f5b');
  if(v>.5&&v<.9){let f=(v-.5)/.3,u=x+d*(22-min(1,f)*18)*s,w=z-(13-min(1,f)*8-sin(T*6)*1.5)*s;if(f<1){oval(u,w,2*s,s,'#e8a27a');dot(u+d*s,w,'k')}else if(sin(T*8)>0)puff(x,z-9*s,1,'h')}
 },
 'Tompot blenny'(p,x,z,s,d,v){
  // He sits in his doorway over a patch of eggs, and sees off a shrimp that comes to look.
  let g=z+9*s,rush=v>.5&&v<.78?sin((v-.5)/.28*Math.PI):0,off=ease(v,.58,.8);
  oval(x-d*6*s,z-s,21*s,13*s,'k');oval(x-d*6*s,z-s,20*s,12*s,'#6e6a78');oval(x-d*9*s,z-6*s,12*s,4*s,'#8d8794');oval(x-d*3*s,z+2*s,17*s,9*s,'#2a2632');rect(x-30*s,g,60*s,4*s,'#c4b596');
  for(let j=0;j<12;j++)oval(x-d*(15-j%6*2.4)*s,z+(-4+floor(j/6)*3)*s,s,s,j%2?'#ffd3a0':'#f2a86c');
  spr('shrimp',x+d*(17+off*26-min(1,v*2.4)*2)*s,z+(3-off*4)*s,s,d<0);poolArt(p,x+d*round(rush*9)*s,z+(2+round(sin(T*3)*.4))*s,s,d<0,false,v<.5||rush>0);
  if(rush>.3)txt('!',x+d*23*s,z-12*s,'w');if(v>.82)spr('heart',x-d*10*s,z-15*s)
 },
 "Montagu's blenny"(p,x,z,s,d,v){
  // The barnacles comb the water with their feet. It waits, darts in, and they all snap shut.
  let g=z+8*s,n=v*3%1,dart=n>.5&&n<.72?sin((n-.5)/.22*Math.PI):0,shut=n>.58;
  rect(x+d*(d>0?12:22)*s*(d>0?1:1)-(d>0?0:0),z-4*s,10*s,13*s,'#6e6a78');rect(x+d*(d>0?12:22)*s,z-4*s,10*s,s,'#9a95a2');
  for(let j=0;j<4;j++){let u=x+d*(14+j*2.4)*s,w=z-(5-(j%2))*s;rect(u-s,w,3*s,2*s,'k');rect(u-s*.5,w,2*s,s,'#efe6d8');if(!shut)for(let e of [-1,0,1])rect(u+(e+sin(T*7+j))*s*.8,w-(3-abs(e))*s,max(1,s*.5),(3-abs(e))*s,'#ffe3c2')}
  poolArt(p,x-d*(6-round(dart*8))*s,z+(1-round(dart*3))*s,s,d<0,false,dart>0);if(shut&&n<.9)puff(x+d*13*s,z-8*s,2,'h')
 },
 'Butterfly blenny'(p,x,z,s,d,v){
  // Something big drifts up. Up goes the fin with the ringed spot, and the shape thinks again.
  let up=ease(v,.25,.4)-ease(v,.85,.97),away=ease(v,.55,.8),u=x-d*2*s;
  alpha(.5*min(1,v*5)*(1-away),()=>spr('Perch',x+d*(30+away*26-min(1,v*4)*5)*s,z-4*s,s+.5,d>0,{m:'#24505e',y:'#2f6272',l:'#1f4653',j:'#1a3a46',o:'#2f6272',h:'#3f7686',w:'#cfe6ea'}));
  if(up>0){let h=round(7*up);oval(u,z-(7+h*.6)*s,6*s,(h+1)*s,'k');oval(u,z-(7+h*.6)*s,5*s,h*s,'#a27b5e');for(let j=-2;j<3;j++)rect(u+j*2*s,z-(6+h*1.3-abs(j))*s,s*.5,h*s,'#6d4a3c');if(up>.6){oval(u,z-(8+h*.6)*s,3*s,3*s,'#fff1b2');oval(u,z-(8+h*.6)*s,2*s,2*s,'#1f3f6e');rect(u-s*.5,z-(9+h*.6)*s,s,s,'w')}}
  poolArt(p,x,z+s,s,d<0,false,false);if(away>.1&&away<1)txt('!',x+d*25*s,z-17*s,'w')
 },
 'Cushion star'(p,x,z,s,d,v){
  // It settles on a scrap of weed, a pale frill slides out from under it, and the scrap is gone.
  let out=ease(v,.15,.45)-ease(v,.75,.95),left=1-ease(v,.4,.75),g=z+8*s;if(left>.05)for(let j=0;j<4;j++){let w=round(5*left);rect(x+(j*6-11)*s,g+(j%2)*s,w*s,2*s,'#7d3a3e');rect(x+(j*6-11)*s,g+(j%2)*s,w*s,s,'#b0524e')}
  if(out>0)for(let j=0;j<9;j++){let u=x+(j-4)*3.4*s*(.5+out*.6),w=g+(1+sin(T*2.4+j)*.6)*s;oval(u,w,3*s,round(1+out*2)*s,'#f3b9a8');rect(u-s,w-s,2*s,s,'#ffe0d2')}
  poolArt(p,x,z-round(out*3)*s,s,false,false,true);if(v>.78&&sin(T*5)>0)puff(x+8*s,z-9*s,1,'h')
 },
 'Ochre star'(p,x,z,s,d,v){
  // One mussel goes, then another, and little neighbours move into the gaps.
  let g=z+9*s,n=min(4,floor(v*6));rect(x-27*s,g+s,54*s,4*s,'#6e6a78');rect(x-27*s,g+s,54*s,s,'#9a95a2');
  for(let j=0;j<8;j++){let u=x+(j*7-24.5)*s,gone=[3,4,2,5].indexOf(j),f=gone<0||n<=gone?0:min(1,(v*6-gone-1)*1.4);if(f<=0){oval(u,g-s,3*s,4*s,'k');oval(u,g-s,2*s,3*s,j%2?'z':'s');rect(u-s*.5,g-3*s,s*.5,3*s,'x')}
   else if(gone%2){rect(u-s,g+s-round(f*3)*s,3*s,round(f*3)*s,'#c8394a');for(let e of [-1,0,1])rect(u+e*s*1.2,g-round(f*4)*s,s*.6,s*1.5,'i')}else{oval(u,g+s,round(1+f*2)*s,round(f*3)*s,'#e6dccb');rect(u-s*.5,g+s-round(f*3)*s,s,s,'#b59f86')}}
  let at=[3,4,2,5][min(3,max(0,floor(v*6-.2)))],u=x+(at*7-24.5)*s;poolArt(p,x+(u-x)*.6,z-(6+abs(sin(T*2)))*s,s,false,false,true)
 },
 'Sunflower star'(p,x,z,s,d,v){
  // All those feet at once. An ordinary starfish is left behind.
  let u=x+d*round(-16+v*32)*s,g=z+10*s;for(let j=0;j<8;j++)rect(x+(((j*9-v*d*40)%62+62)%62-31)*s,g+(j%2)*s,3*s,s,'#a8946c');
  spr('Starfish',x+d*round(-17+v*5)*s,z+3*s,s*.6,false,tints.Starfish);poolArt(p,u,z-abs(sin(T*6))*s,s,false,false,true);
  for(let j=0;j<9;j++)if(sin(T*13+j*2.1)>0)rect(u+(j*2.2-9)*s,z+(9+j%2)*s,s,s,'#ffe1b8');for(let j=0;j<4;j++){let f=(T*1.5+j/4)%1;alpha(.7*(1-f),()=>rect(u-d*(12+f*13)*s,z+(j*5-8)*s,5*s,max(1,s*.5),'w'))}
 },
 'Pacific lumpsucker'(p,x,z,s,d,v){
  // The blue lamp comes on. He holds on to the glass, and the sucker shines green.
  let on=min(1,v*5,(1-v)*5);alpha(.62*on,()=>rect(x-34*s,z-24*s,68*s,44*s,'#10204a'));for(let j=0;j<12;j++)alpha(on*.07,()=>oval(x,z,(30-j*2)*s,(20-j)*s,'#3f78ff'));
  petSprite(p,x,z,s,d<0);if(p.gender==='Male')alpha(.5*on,()=>petSprite({...p,coat:0,look:[0,0,2,0]},x,z,s,d<0,{m:'#e8364a',l:'#a81f38',y:'#ff7a70',f:'#c42a40',g:'#ffb0a0'}));
  let a=on*(.75+.25*sin(T*4)),c=x-d*s,w=z+5*s;alpha(a*.35,()=>oval(c,w,9*s,5*s,'#5dff8a'));alpha(a,()=>{oval(c,w,6*s,3*s,'#2fbf62');oval(c,w,5*s,2*s,'#8dffab');oval(c,w,2*s,s,'#1c6e3c');for(let j=0;j<8;j++)rect(c+cos(j*.785)*5*s-s*.5,w+sin(j*.785)*2.4*s-s*.5,s,s,'#d8ffe2')})
 },
 'Spiny lumpsucker'(p,x,z,s,d,v){
  // It turns in the cold light, and a gleam runs over the cones from nose to tail.
  let f=v*2.4%1.2,b=round(sin(T*2));for(let j=0;j<7;j++){let q=(T*.18+j/7)%1;alpha(.8*sin(q*Math.PI),()=>{let u=x+((j*17)%50-25+sin(T+j)*2)*s,w=z+(-20+q*34)*s;rect(u-s,w,3*s,s,'#e8f8ff');rect(u,w-s,s,3*s,'#e8f8ff')})}
  petSprite(p,x,z+b*s*.5,s,d<0);for(let j=0;j<5;j++)for(let i=0;i<3;i++){if(j===0&&i<2||j===1&&!i)continue;let u=x+d*(7-j*3.6-(i%2)*1.6)*s,w=z+(-4+i*3.4+b*.5)*s,near=max(0,1-abs(f-(j*.2+i*.03))*6);rect(u-s,w,2*s,s,'#4b5160');rect(u-s*.5,w-s,s,s,near>.3?'w':'#dfdfd8');if(near>.6){rect(u-2*s,w-s,4*s,s*.5,'w');rect(u,w-3*s,s*.5,4*s,'w')}}
 },
 'Smooth lumpsucker'(p,x,z,s,d,v){
  // A jellyfish pulses by. It paddles after it, mouth open, and gets a taste of the frill.
  let bite=v>.62&&v<.72,jx=x+d*(10+sin(v*5)*9)*s,pu=abs(sin(T*2.6)),jz=z-(9+sin(T*1.3)*3)*s;
  alpha(.8,()=>{oval(jx,jz,round(6+pu)*s,round(5-pu)*s,'#f0c6e4');oval(jx,jz-s,round(4+pu)*s,round(3-pu)*s,'#ffe9f8');for(let j=0;j<5;j++)for(let i=0;i<(v>.66&&j>2?3:7);i++)rect(jx+(j*2.4-5+sin(T*3+i*.7+j))*s,jz+(4-pu+i*1.4)*s,s,s*1.4,i%2?'#e3a6d4':'#ffd9f2')});
  petSprite(p,jx-d*(16-bite*4)*s,z+(3-sin(v*7)*2)*s,s,jx<x===d>0?d<0:d<0);if(bite)puff(jx-d*4*s,jz+9*s,2,'h');for(let j=0;j<2;j++){let f=(T*1.3+j/2)%1;alpha(.6*(1-f),()=>rect(jx-d*(27+f*8)*s,z+(j*5)*s,4*s,max(1,s*.5),'w'))}
 },
 'Knysna seahorse'(p,x,z,s,d,v){
  // Grass on one side, a wire basket of stones on the other. It makes up its mind.
  let f=ease(v,.15,.5),bx=x+d*16*s,g=z+10*s;for(let j=0;j<5;j++)for(let i=0;i<18;i++)rect(x-d*(22-j*3)*s+sin(T*1.2+i*.2+j)*i*.12*s,g-i*s,s,s,j%2?'#5f9a4a':'#7fb65a');
  rect(bx-9*s,g-10*s,19*s,11*s,'#4b4a55');for(let j=0;j<9;j++)oval(bx+(j%3*6-6)*s,g+(floor(j/3)*3.4-8)*s,3*s,2*s,['#8d8794','#a7a1ac','#77717f'][j%3]);for(let j=0;j<4;j++){rect(bx+(j*6-9)*s,g-10*s,max(1,s*.5),11*s,'#d8dfe2')}for(let j=0;j<3;j++)rect(bx-9*s,g+(j*5-10)*s,19*s,max(1,s*.5),'#d8dfe2');
  poolArt(p,x-d*(14-f*26)*s,z-round(4+sin(f*Math.PI)*7+(f===1?3:0)+sin(T*1.6))*s,s,d<0,false,f>0&&f<1);if(f===1&&v>.55&&v<.8)spr('heart',bx-d*4*s,z-21*s)
 },
 "White's seahorse"(p,x,z,s,d,v){
  // Side by side, tails linked, they rise and turn, and both of them brighten.
  let on=min(1,v*4,(1-v)*4),t=T*1.5,r=cos(t)*8,up=sin(T*1.1)*3,mate={...p,coat:(p.coat+1)%6,gender:p.gender==='Male'?'Female':'Male'},a=()=>poolArt(p,x-r*s-d*3*s,z-round(up)*s,s,sin(t)>0,false,true),b=()=>alpha(on,()=>poolArt(mate,x+r*s+d*3*s,z-round(up)*s,s,sin(t)<0,false,true));
  alpha(.25*on,()=>oval(x,z-2*s,20*s,15*s,'#fff4c0'));if(sin(t)>0){b();a()}else{a();b()}
  for(let j=0;j<5;j++){let f=(T*.5+j/5)%1;alpha(sin(f*Math.PI)*on,()=>puff(x+((j*13)%36-18)*s,z+(8-f*24)*s,1,j%2?'h':'E'))}if(v>.45&&v<.8)spr('heart',x,z-19*s)
 },
 'Big-belly seahorse'(p,x,z,s,d,v){
  // Pump, pump, pump. The pouch fills, turns pale, and he stands up very straight.
  let big=ease(v,.1,.6)-ease(v,.85,1),pu=v<.6?sin(T*7)*.6:sin(T*2)*.3,r=2+big*1.9+pu*big*.6,px=x+d*(1+big*2)*s,pz=z+4*s;
  poolArt(p,x,z-round(big*2)*s,s,d<0,false,v<.6);if(big>.05){oval(px,pz,round(r+1)*s,round(r+2)*s,'k');oval(px,pz,round(r)*s,round(r+1)*s,big>.6?'#fff6d0':'#f6d98a');oval(px-d*s,pz-round(r*.4)*s,round(r*.45)*s,round(r*.4)*s,'#ffffff')}
  if(v<.6)for(let j=0;j<3;j++){let f=(T*1.6+j/3)%1;alpha(1-f,()=>rect(px+d*(16-f*10)*s,pz+(j*4-4)*s,3*s,max(1,s*.5),'w'))}else if(big>.8)for(let e of [-1,1])for(let j=0;j<2;j++)rect(px+e*(r+4+j*2)*s,pz+(j*4-3)*s,s,2*s,'h')
 }
});
