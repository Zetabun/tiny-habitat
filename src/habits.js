// How the first twenty species show the habit that is all their own. The rules and words for each are in signatures.js.
// x and z are the middle of the critter, s its size, d is 1 when it faces right, and v runs from 0 to 1 while the habit lasts.
const ease=(v,a,b)=>clamp((v-a)/(b-a),0,1),puff=(u,w,s,c='w')=>{rect(u-s,w,3*s,s,c);rect(u,w-s,s,3*s,c)};
// One tall stem with a few leaves, for anybody who climbs.
function stemArt(x,base,h,s){for(let i=0;i<h;i++)rect(x+round(sin(i/9+T*.9)*i/18),base-i,max(1,s),1,i%6?'j':'l');for(let j=0;j<3;j++)leaf(x,base-round(h*(.18+j*.24)),j%2?-1:1,round(6*s),j%2?'j':'l','m')}
const habitArt={
 Woodlouse(p,x,z,s,d,v){
 // Its tail end is over the dish, and drops climb up it.
 petSprite(p,x,z-(sin(T*5)>.4?1:0),s,d<0);for(let e of [0,2])rect(x-d*(12+e*1.5)*s-(d<0?0:s),z+(3+e*.5)*s,3*s,s,'k');
 if(v>.12)for(let j=0;j<3;j++){let q=(T*.8+j/3)%1;alpha(1-q*.7,()=>oval(x-d*(19-q*9)*s,z+(6-q*4)*s,s,s,j%2?'x':'q'))}
 },
 Snail(p,x,z,s,d,v){
 // Bites come out of the near edge of the leaf, one after another.
 let bites=floor(min(1,v*1.15)*8),bob=round(max(0,sin(T*6)))*s,u=x+d*17*s;
 for(let i=bites;i<13;i++){let h=round(4.6*sin((i+1.2)*Math.PI/15)**.8),cut=i===bites?1:i===bites+1&&bites?0:-1;rect(u+d*(i-6)*s-(d<0?s:0),z+(4-h+(cut===1?2:0))*s,s,(h*2-(cut===1?3:0))*s,i%4===2?'j':'l');if(i>1&&i<11)rect(u+d*(i-6)*s-(d<0?s:0),z+4*s,s,s,'m')}
 rect(u+d*7*s,z+3*s,3*s,s,'j');let near=x+d*(bob+bites*.9*s);petSprite(p,near,z,s,d<0);if(v<.9)for(let j=0;j<2;j++){let q=(T*1.7+j/2)%1;rect(near+d*(10+q*3)*s,z+(1+q*6)*s,s,s,'m')}
 },
 Cricket(p,x,z,s,d,v){
 petSprite(p,x,z,s,d<0);
 // One feeler at a time comes down to its mouth, with a front leg to hold it.
 let q=.5+.5*sin(T*3.4),tip=[x+d*(17-q*5)*s,z-(9-q*10)*s];line(x+d*8*s,z-5*s,x+d*(14+q)*s,z-(8-q*3)*s,'k',max(1,s));line(x+d*(14+q)*s,z-(8-q*3)*s,...tip,'k',max(1,s));if(q>.35)line(x+d*7*s,z+4*s,x+d*12*s,z+(3-q*2)*s,'j',max(1,s));
 if(v>.35)for(let j=0;j<2;j++){let w=(T*.7+j/2)%1;alpha(1-w,()=>puff(x+d*(13+j*5)*s,z-(8+w*7)*s,1,'h'))}
 },
 Ladybird(p,x,z,s,d,v){
 let h=26*s,base=z+8*s,up=ease(v,0,.62),off=ease(v,.8,1);stemArt(x,base,h,s);
 let y=base-(2*s+up*(h-1*s))-sin(off*1.57)*5*s;if(off>0)for(let e of [-1,1])alpha(.75,()=>oval(x+e*8*s,y,round((3+abs(sin(T*14))*3)*s),4*s,'w'));
 off>0?petSprite(p,x,y-round(abs(sin(T*9))),s,d<0):turned(p,x,y+(up<1?round(sin(T*9)*.6):0),s,-1);if(up===1&&!off)for(let e of [-1,1])rect(x+e*7*s,y-(11+floor(T*4)%2)*s,1,3,'w')
 },
 Frog(p,x,z,s,d,v){
 // Each blink pushes its supper further down.
 let gulp=v>.12&&v<.86?max(0,sin((v-.12)*4*Math.PI*2/.74-1.2)):0,down=gulp>.35;shade(x,z,s);petSprite(p,x,z+(down?s:0),s,false,{},down);
 let left=ease(v,.86,.1);if(left>0){let l=round(4*left);for(let e of [-1,1]){line(x+e*s,z+(down?1:0)*s,x+e*(2+l)*s,z+(2+(down?1:0))*s,'k',max(1,s));line(x+e*(2+l)*s,z+(2+(down?1:0))*s,x+e*(3+l)*s,z+4*s,'k',max(1,s))}}
 if(down){oval(x,z+6*s,5*s,2*s,'h');oval(x,z+6*s,3*s,s,'w')}else if(v>.86)for(let j=0;j<2;j++){let w=(T*.8+j/2)%1;alpha(1-w,()=>puff(x+(j?9:-9)*s,z-(6+w*8)*s,1,'h'))}
 },
 'Sand lizard'(p,x,z,s,d,v){
 let dig=v>.08&&v<.88,deep=ease(v,.08,.8);oval(x+d*13*s,z+6*s,round((2+deep*6)*s),round((1+deep*2)*s),'d');oval(x+d*13*s,z+6.4*s,round((1+deep*4.6)*s),round((.6+deep*1.4)*s),'b');
 oval(x-d*15*s,z+6*s,round((1+deep*7)*s),round((1+deep*3)*s),'e');oval(x-d*15*s,z+5.4*s,round((1+deep*5)*s),round((1+deep*2)*s),'g');
 petSprite(p,x+(dig?round(sin(T*16)):0)*s,z+(dig?s+round(abs(sin(T*8)))*s:0),s,d<0);
 if(dig)for(let j=0;j<7;j++){let q=(T*1.5+j/7)%1;rect(x+d*(8-q*24)*s,z+(6-sin(q*Math.PI)*(9+j%3*3))*s,s*(1+j%2),s,j%3?'g':'f')}
 },
 Butterfly(p,x,z,s,d,v){
 // Shut and dull like a dead leaf, then four eyes at once.
 let beat=(v*3)%1,open=beat>.36,flare=open?1-ease(beat,.36,.9):0;petSprite({...p,pose:open?'':' rest'},x,z-(open&&beat<.45?s:0),s,d<0);if(!open)return;
 // Each eye has a pale rim, a dark ring, a blue middle and a glint.
 for(let e of [-1,1])for(let [a,b,r] of [[7,-3,3],[6,5,2]]){let u=x+e*a*s,w=z+b*s,g=r+(flare>.7?1:0);oval(u,w,g*s,g*s,'g');oval(u,w,(g-1)*s,(g-1)*s,'k');if(g>2)oval(u,w,(g-2)*s,(g-2)*s,'q');rect(u-e*s*.5-s*.5,w-s,s,s,g>2?'w':'q')}
 for(let j=0;j<8;j++){let a=j*Math.PI/4,r=(13+(1-flare)*9)*s;alpha(flare,()=>line(x+cos(a)*r,z+sin(a)*r*.8,x+cos(a)*(r+4*s),z+sin(a)*(r+4*s)*.8,'h',max(1,s)))}
 },
 Hedgehog(p,x,z,s,d,v){
 // It sniffs something new, froths, then twists round to lick its spines on one side and the other.
 let froth=ease(v,.22,.45),lick=v>.45&&v<.94,side=lick&&floor(v*11)%2?-d:d,n=floor(ease(v,.45,.92)*7);
 oval(x+d*17*s,z+6*s,3*s,2*s,'k');oval(x+d*17*s,z+5.6*s,2*s,s,'F');petSprite(p,x+(lick?side*s:0),z-(lick?round(abs(sin(T*11)))*s:sin(T*12)>0?s:0),s,side<0);
 for(let j=0;j<4;j++)if(froth>j/4)oval(x+side*(10+j%2*2)*s,z+(3+j-floor(T*5+j)%2)*s,(j%2?1:2)*s,(j%2?1:2)*s,j%3?'w':'x');
 for(let j=0;j<n;j++){let a=x+[-6,3,-1,-8,1,-4,5][j]*s*d,b=z+[-3,-5,-7,1,-2,-6,-3][j]*s;oval(a,b,s*2,s,'x');rect(a-s,b-s,2*s,s,'w')}
 if(v<.22)for(let j=0;j<2;j++){let q=(T*1.3+j/2)%1;alpha(1-q,()=>rect(x+d*(16-q*4)*s,z+(2-q*5+j*2)*s,s,s,'F'))}
 },
 Newt(p,x,z,s,d,v){
 // Behind her, a leaf closes over one white egg.
 let u=x-d*13*s,fold=ease(v,.3,.75);for(let i=0;i<24*s;i++)rect(u+round(sin(i/7+T)*1.4),z+9*s-i,max(1,s),1,i%5?'j':'l');
 oval(u-d*2*s,z+3*s,6*s,3*s,'j');oval(u-d*2*s,z+2.6*s,5*s,2*s,'l');if(v>.18&&fold<1){oval(u-d*3*s,z+s,3*s,3*s,'j');oval(u-d*3*s,z+s,2*s,2*s,'w');rect(u-d*3*s,z+s,s,s,'k')}
 if(fold>0){let w=round(5*fold);oval(u-d*2*s,z+(3-fold)*s,6*s,max(1,round(3*fold))*s,'j');oval(u-d*2*s,z+(2.6-fold)*s,w*s,max(1,round(2*fold))*s,'m')}
 let push=fold>0&&fold<1?round(abs(sin(T*7)))*s:0;petSprite(p,x-d*push,z,s,d<0);line(x-d*6*s,z+4*s,x-d*(10+push/s)*s,z+(3-fold)*s,'k',max(1,s))
 },
 Firefly(p,x,z,s,d,v){
 // A steady light, held high. It is not a flash.
 let h=24*s,base=z+8*s,up=ease(v,0,.4),y=base-2*s-up*(h-7*s),lit=ease(v,.4,.55);stemArt(x,base,h,s);
 glowArt(x+2*s,y+8*s,s*1.25,.35+lit*(.6+.08*sin(T*2)));turned({...p,born:null},x,y,s,-1);if(lit){oval(x+3*s,y+8*s,2*s,3*s,'m');oval(x+3*s,y+8*s,s,2*s,'h')}
 if(lit===1)for(let j=0;j<3;j++){let q=(T*.35+j/3)%1;alpha((1-q)*.7,()=>{for(let b=0;b<26;b++)dot(x+2*s+cos(b*.242)*(7+q*13)*s,y+8*s+sin(b*.242)*(6+q*10)*s,'y')})}
 },
 'Field mouse'(p,x,z,s,d,v){
 // Two leaves and a twig make one signpost.
 let u=x+d*17*s,n=floor(min(.99,v*1.25)*4),carry=v<.72&&(v*1.25*4)%1<.62;
 if(n>0){oval(u,z+7*s,6*s,s,'b');line(u,z+7*s,u,z-6*s,'c',max(1,s));line(u,z-2*s,u+d*4*s,z-6*s,'c',max(1,s))}if(n>1)leaf(u,z-1*s,-d,round(7*s),'o','g');if(n>2)leaf(u,z-5*s,d,round(7*s),'l','m');
 let hop=round(abs(sin(T*8))*(carry?2:0))*s;petSprite(p,x+(carry?-d*2*s:0),z-hop,s,d<0);if(carry){let a=x+d*8*s,b=z+2*s-hop;n<1?line(a-d*2*s,b,a+d*6*s,b-3*s,'c',max(1,s)):leaf(a,b,d,round(7*s),n>1?'l':'o',n>1?'m':'g')}
 else if(v>.72)for(let j=0;j<2;j++){let w=(T*.7+j/2)%1;alpha(1-w,()=>puff(u+(j?5:-5)*s,z-(8+w*7)*s,1,'h'))}
 },
 Toad(p,x,z,s,d,v){
 // The old skin wrinkles, comes away in rags and goes in at the corners of its mouth.
 let off=ease(v,.15,.85),gulp=max(0,sin(T*6))>.5&&off<1;shade(x,z,s);petSprite(p,x,z+(gulp?s:0),s,false,{},gulp);
 for(let e of [-1,1])for(let j=0;j<5;j++){let q=clamp(off*1.5-j*.1,0,1);if(q>=1)continue;let a=x+e*((9-j%2*3)*(1-q)+4*q)*s,b=z+((j*3-7)*(1-q)+2*q)*s;alpha(.85,()=>{rect(a-s*1.5,b,3*s,s,'h');rect(a-s*.5+round(sin(T*9+j))*s*.5,b+s,2*s,s,'w');if(q>.1)line(a,b,x+e*4*s,z+2*s,'w')})}
 if(off===1)for(let j=0;j<2;j++){let w=(T*.7+j/2)%1;alpha(1-w,()=>puff(x+(j?10:-10)*s,z-(4+w*8)*s,1,'h'))}
 },
 Spider(p,x,z,s,d,v){
 // A silk-lined door with threads all round it. Something trips one, and out it comes.
 let out=v<.5?.25+(v>.4?0:.05*sin(T*2)):v<.6?.25+.75*ease(v,.5,.58):v<.8?1:1-.75*ease(v,.8,.95),trip=v>.34&&v<.55,far=x+d*23*s;
 for(let j=0;j<9;j++){let a=j*.7,r=(j%2?17:23)*s;line(x+cos(a)*8*s,z+7*s+sin(a)*3*s,x+cos(a)*r+(trip&&j===0?round(sin(T*40)):0),z+7*s+sin(a)*r*.4,'w')}
 oval(x,z+7*s,11*s,4*s,'x');oval(x,z+7*s,9*s,3*s,'b');oval(x,z+7*s,8*s,2*s,'k');
 if(v<.62)spr('bug',v<.34?far+d*(1-v/.34)*9*s:far-d*(v>.5?6:0)*s,z+4*s+(trip?round(sin(T*30)):0),s,d>0);
 ctx.save();ctx.beginPath();ctx.rect(x-40*s,z-40*s,80*s,48*s);ctx.clip();petSprite(p,x+d*max(0,out-.6)*14*s,z+round((1-out)*13)*s,s,d<0);ctx.restore();for(let j=0;j<5;j++)rect(x+(j*4-9)*s,z+(8+j%2)*s,3*s,s,j%2?'w':'x')
 },
 Gecko(p,x,z,s,d,v,t){
 // Paler on sand and stone, darker on soil and moss, and back again.
 let q=min(ease(v,.1,.4),1-ease(v,.8,1)),i=nearTile(t,x,z),pale=['sand','slab','rock','cobbles'].includes(t.cells[i]?.g)||['sand','slab','rock','cobbles'].includes(t.cells[i]?.o),to=pale?['#e9d9a4','#fff3cf','#d2bb80']:['#5c4a45','#7a6358','#413238'];
 oval(x,z+5*s,13*s,4*s,to[2]);petSprite(p,x,z,s,d<0);
 if(q>0)alpha(q*.85,()=>spr('Gecko',x,z,s,d<0,Object.fromEntries([...new Set(sprites.Gecko.join(''))].filter(c=>!'.kbcwi'.includes(c)).map((c,j)=>[c,to[j%3]]))));
 for(let j=0;j<5;j++){let w=(T*.6+j/5)%1;alpha(q*(1-w),()=>rect(x+(j*5-10)*s,z-(6+w*8)*s,s,s,to[1]))}
 },
 'Hermit crab'(p,x,z,s,d,v){
 let u=x+d*14*s,a=sin(T*5),n=max(0,6-floor(v*6));
 // Its two small claws take turns, and the weed gets shorter.
 for(let j=0;j<6;j++)if(j<=n)for(let i=0;i<4+j%3;i++)rect(u+d*(j*2-4)*s+round(sin(i*.8+T*2+j))*s,z+(8-i)*s,s,s,i>2?'m':j%2?'l':'F');
 petSprite(p,x,z+(abs(a)>.8?s:0),s,d<0);for(let j=0;j<2;j++){let q=j?max(0,a):max(0,-a),c=x+d*(8+q*4)*s,b=z+(2+j*3+q*2)*s;oval(c,b,2*s,2*s,'k');rect(c-s*.5,b-s*.5,2*s,s,'o');if(q<.5&&v<.95)rect(x+d*(8+q*3)*s,z+(1+q*4)*s,s,s,'m')}
 },
 Scorpion(p,x,z,s,d,v){
 // Two combs brush the ground and light up a trail that only it can follow.
 let q=sin(T*6);for(let j=0;j<7;j++){let on=v*8>j;alpha(on?.95:.35,()=>oval(x+d*(4+j*4)*s,z+(9+sin(j*1.1)*2)*s,s,s,on?'q':'d'));if(on&&sin(T*4+j)>.5)rect(x+d*(4+j*4)*s,z+(6+sin(j*1.1)*2)*s,1,1,'u')}
 petSprite(p,x,z-s,s,d<0);for(let e of [-1,1]){let a=x+e*2*s,b=z+5*s,c=a+(e*4+q*2)*s;line(a,b,c,b+3*s,'k',max(1,s));for(let j=0;j<4;j++)rect(a+(c-a)*j/3-(e<0?s:0),b+(1+j)*s,s,2*s,j%2?'h':'g')}
 },
 Axolotl(p,x,z,s,d,v){
 let gape=v<.42?0:v<.5?ease(v,.42,.5):v<.62?1:1-ease(v,.62,.7),pull=ease(v,.46,.6),u=x+d*(24-(v<.42?v*8:3.4)-pull*17)*s,up=z+round(sin(T*1.6));
 petSprite(p,x+(v<.42?0:round(gape*2)*d*s),up,s,d<0);rect(x-9*s,up+4*s,17*s,2*s,'#308db2a8');
 if(gape>0){let a=x+d*4*s+d*round(gape*2)*s;oval(a,up+s,round((1+gape*1.4)*s),round((1+gape*2)*s),'k');oval(a,up+s,round(gape*1.4*s),round(gape*1.6*s),'r');for(let j=0;j<7;j++){let q=(T*3+j/7)%1;alpha(.85*q,()=>rect(a+d*(4+(1-q)*17)*s,up+s+(j-3)*(1-q)*3*s,2*s,s,j%2?'x':'w'))}}
 if(pull<1)for(let j=0;j<5;j++)rect(u+d*(j-2)*s,up+s+round(sin(T*8+j*1.3))*s,s,s*2,j%2?'F':'r');
 if(v>.66)for(let j=0;j<3;j++){let q=(T*.8+j/3)%1;oval(x+d*(5+j*2)*s,up-(6+q*10)*s,j%2?1:2,j%2?1:2,'x')}
 },
 Earthworm(p,x,z,s,d,v){
 // It leans out of its burrow, takes a leaf by the tip and backs down with it.
 let tug=ease(v,.3,.85),jerk=v>.3&&v<.85?round(max(0,sin(T*7)))*s:0,far=(19-tug*15)*s-jerk,u=x+d*(6*s+far);
 oval(x,z+6*s,9*s,3*s,'b');oval(x,z+6*s,7*s,2*s,'k');
 if(v<.86){for(let i=0;i<14;i++){let h=round(3.6*sin((i+.4)*Math.PI/15));rect(u+d*(i-5)*s-(d<0?s:0),z+(5-h)*s,s,(h*2+1)*s,i%4===3?'d':'o')}for(let i=0;i<13;i++)rect(u+d*(i-5)*s-(d<0?s:0),z+5*s,s,s,'f')}
 else for(let i=0;i<11;i++){let h=round(3.6*sin((i+3)*Math.PI/15));rect(x-h*s,z+(5-i)*s,(h*2+1)*s,s,i%4===3?'d':'o');rect(x,z+(5-i)*s,s,s,'f')}
 ctx.save();ctx.beginPath();ctx.rect(x-30*s,z-40*s,60*s,46*s);ctx.clip();if(v<.86)spr('Worm head',x+d*(v>.2?2:0)*s-d*jerk*.5,z+(v<.2?6-v*25:1+tug*5)*s,s,d<0,furOf(p));ctx.restore();if(v>.2&&v<.86)rect(min(x+d*3*s,u-d*5*s),z+4*s,abs(u-d*5*s-x-d*3*s),s,'F');
 for(let j=0;j<4;j++)rect(x+(j*5-9)*s,z+(7+j%2)*s,2*s,s,'d')
 },
 'Moss sprite'(p,x,z,s,d,v){
 petSprite(p,x,z-round(abs(sin(T*2.4)))*s,s,d<0);
 for(let j=0;j<5;j++){let a=(j-2)*8*s,b=z-(17-(j-2)**2*1.6)*s;if(j<4){let e=(j-1)*8*s,f=z-(17-(j-1)**2*1.6)*s;line(x+a,b,x+e,f,'l')}let lit=v>.12+j*.13,q=.6+.4*sin(T*3+j);oval(x+a,b+4*s,2*s,3*s,lit?'q':'n');oval(x+a,b+4.4*s,s,2*s,lit?'x':'t');if(lit)alpha(.22*q,()=>{oval(x+a,b+4*s,7*s,7*s,'h');oval(x+a,b+4*s,4*s,4*s,'w')})}
 },
 'Ember drake'(p,x,z,s,d,v){
 let u=x+d*18*s,hot=ease(v,.1,.7),puffing=v<.7&&sin(T*4)>-.2;alpha(.1+hot*.25,()=>{oval(u,z+4*s,10*s,8*s,'o');oval(u,z+4*s,7*s,5*s,'g')});
 oval(u,z+4*s,5*s,4*s,'k');oval(u,z+4*s,4*s,3*s,hot>.66?'o':hot>.33?'r':'A');oval(u-s,z+3*s,2*s,s,hot>.66?'g':hot>.33?'o':'B');
 petSprite(p,x,z+(puffing?round(abs(sin(T*4)))*s:0),s,d<0);if(puffing)for(let j=0;j<4;j++){let q=(T*1.8+j/4)%1;alpha(1-q*.6,()=>oval(x+d*(9+q*5)*s,z+(1+q*2+sin(T*9+j))*s,s,s,j%2?'g':'o'))}
 if(v>.72)spr('heart',u,z-(5+(v-.72)*22)*s,s)
 }
};
// The tile under a point in the tank.
function nearTile(t,x,y){let best=-1,far=1e9;t.cells.forEach((a,i)=>{let [u,w]=tilePoint(i),q=(u-x)**2+(w-y)**2;if(q<far){far=q;best=i}});return best}
