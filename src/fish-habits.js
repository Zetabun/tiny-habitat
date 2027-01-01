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
 }
});
