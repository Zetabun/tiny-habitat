// The Old Wood: its banner for the trap page, and its three tiles on the far side of the map.
// A hazel is many stems from one foot. It is cut low every few years and grows straight back.
function hazelClump(x,y,h,n=7){
 for(let i=0;i<n;i++){let e=(i-(n-1)/2)*h/(n*1.9),lean=round(e*.9);line(x+round(e*.25),y,x+round(e*.25)+lean,y-h,i%2?'#81443a':'#a8704a',h>24?2:1)}
 foliage(x*3+y,()=>{for(let i=0;i<n+2;i++){let a=(i-(n+1)/2)*h/(n*.95),b=h+abs(a)*-.35+(i*5)%4,q=max(2,round(h/7));oval(x+a,y-b+1,q+1,q,'#2d6d47');oval(x+a,y-b,q,q-1,i%2?'#4b9658':'#61a43f');rect(x+a-q+1,y-b-1,max(1,q-1),1,'#9ed443')}});
 rect(x-3,y-1,7,2,'#523038')
}
function bluebells(x,y,w,h,n,r){
 oval(x,y+h/2,w/2,h/2,'#4f7d55');
 for(let k=0;k<n;k++){let a=r(round(w))-w/2,b=r(round(h)),f=(a*2/w)**2+((b-h/2)*2/h)**2;if(f>1)continue;rect(x+a,y+b,1,3,'#327446');if(dye<2){rect(x+a,y+b-1,2,2,k%3?'#8f7ad6':'#6c5bb8');dot(x+a,y+b-2,'#bfb2f2')}else if(dye===2&&k%3===0)rect(x+a,y+b-1,2,1,'#c9672f')}
}
function oldwood(y,s=-1,z=null){
 let x=X-83,r=rng(881),oak=s===21||s<0,copse=s===22,dell=s===23;
 ctx.save();ctx.beginPath();ctx.rect(x,y,166,78);ctx.clip();
 undyed(()=>{for(let i=0;i<50;i++)rect(x,y+i,166,1,i<10?'#cfe6a6':i<22?'#dcebad':i<34?'#ecefb9':'#f6efc0')});
 // Trunk behind trunk, paler the further off they stand.
 for(let i=0;i<13;i++){let u=x+4+i*13+r(5);rect(u,y,3+i%2,50,'#a9bf8c');foliage(i,()=>oval(u+1,y+r(8),12,8,'#b5d184'))}
 for(let i=0;i<8;i++){let u=x+6+i*23+r(6);rect(u,y,5,54,'#7f9468');rect(u,y,2,54,'#93a878');foliage(i+4,()=>{oval(u+2,y+3+r(6),16,9,'#7fae5f');oval(u+2,y+1,13,7,'#98c46b')})}
 for(let j=0;j<4;j++)alpha(.16+.05*sin(T*.5+j*2),()=>{for(let i=0;i<56;i++)rect(x+26+j*36-round(i*.55),y+i,8,1,'#fff9dc')});
 rect(x,y+50,166,30,'#5d8a45');for(let k=0;k<70;k++){let v=y+51+r(27);rect(x+r(166),v,2+r(4),1,k%3?'#77a552':'#4b7440')}
 if(oak){
  // A thousand-year oak, wide as a shed, with a door of its own at the foot.
  let o=x+118;for(let j=0;j<62;j++){let w=17+round((j/62)**4*15)+round(max(0,12-j)*.5);rect(o-w,y+j,2*w,1,'k');rect(o-w+1,y+j,2*w-2,1,'#81443a');rect(o-w+2,y+j,5,1,'#a8704a');rect(o+w-7,y+j,5,1,'#523038')}
  for(let j=0;j<9;j++){let a=o-13+j*3.3,b=y+8+(j*13)%22;rect(a,b,1,13,'#523038');rect(a+1,b+3,1,8,'#a8704a')}
  oval(o-1,y+48,8,12,'#523038');oval(o-1,y+49,7,11,'#30213d');if(clockPhase()==='Night'||floor(T/3)%3===1){rect(o-4,y+46,2,2,'g');rect(o+1,y+46,2,2,'g')}
  line(o-16,y+15,o-52,y+3,'#523038',6);line(o-16,y+14,o-52,y+2,'#81443a',4);line(o+15,y+17,o+50,y+1,'#523038',6);line(o+15,y+16,o+50,y,'#81443a',4);
  foliage(2,()=>{for(let i=0;i<24;i++){let a=o-64+i*5.4,b=y+1+(i*7)%9;oval(a,b+3,9,6,'#24573f');oval(a,b+1,8,5,'#327446');oval(a-1,b-1,5,3,i%3?'#61a43f':'#9ed443')}});
  // The trunk that fell beside it, soft enough for a grub to chew.
  let l=x+40,v=y+56;for(let j=0;j<13;j++){let e=round(sqrtish(j));rect(l-32+e,v-5+j,60-e,1,j===0||j===12?'k':j<4?'#ae8a52':j<9?'#81443a':'#523038')}
  oval(l+27,v+1,5,7,'k');oval(l+27,v+1,4,6,'#da8346');oval(l+27,v+1,3,4,'#ffd674');oval(l+27,v+1,1,2,'#81443a');
  for(let j=0;j<6;j++){let a=l-26+j*9;rect(a,v-7,5,2,j%2?'#61a43f':'#9ed443');rect(a+1,v-4+j%3*3,4,1,'#523038')}for(let j=0;j<3;j++){let a=l-18+j*13;rect(a,v-1+j%2*3,6,1,'#f7ac59');rect(a,v+j%2*3,6,1,'#da8346')}
 }
 if(copse){
  for(let [a,b,h] of [[22,55,30],[70,52,24],[104,53,26],[146,56,34]])hazelClump(x+a,y+b,h);
  // A hurdle woven from the cut stems.
  for(let i=0;i<5;i++)rect(x+38+i*7,y+50,2,15,'#523038');for(let j=0;j<5;j++)for(let i=0;i<30;i++)rect(x+37+i,y+52+j*2+(floor((i+j*7)/7)%2),1,1,j%2?'#c58a55':'#a8704a');
  for(let j=0;j<4;j++){rect(x+116,y+60+j*2,22-j%2*2,2,j%2?'#a8704a':'#c58a55');oval(x+138-j%2*2,y+61+j*2,1,1,'#ffd674')}
  if(dye>1)for(let j=0;j<7;j++)oval(x+12+j*21,y+66+j%3*3,2,2,'#da8346');
 }
 if(dell){
  for(let [a,w] of [[14,9],[148,11],[56,5],[112,6]]){rect(x+a-w/2-1,y,w+2,58+w,'#3e4a3c');rect(x+a-w/2,y,w,58+w,'#6f6f5c');rect(x+a-w/2,y,max(1,w>>2),58+w,'#a9a58c');for(let j=0;j<6;j++)rect(x+a-w/4+j%2*2,y+6+j*9,max(2,w>>1),1,'#4f5245')}
  foliage(1,()=>{for(let i=0;i<20;i++){let a=x-4+i*9,b=y+(i*5)%8;oval(a,b+2,11,6,'#3d8a48');oval(a,b,9,4,i%2?'#9ed443':'#7fc24f')}});
  bluebells(x+83,y+50,190,17,240,r);bluebells(x+26,y+62,60,14,80,r);bluebells(x+142,y+62,60,14,80,r);
  for(let j=0;j<16;j++){let w=7+j*1.1;rect(X-w+sin(j/4)*3,y+62+j,w*2,1,'#c9b071')}
 }
 for(let d of [-1,1]){fern(X+d*74,y+80,4,d>0?91:55);fern(X+d*54,y+82,3,72)}
 if(!dell){for(let j=0;j<14;j++){let w=9+j*1.6;rect(X-w+round(sin(j/3)*3),y+65+j,w*2,1,j%5?'#a98a5b':'#c9b071')}if(dye<2)for(let j=0;j<7;j++)if(abs(j-3)>1)bloom(x+12+j*23,y+70+j%3*2,j%2?'w':'#8f7ad6')}
 for(let i=0;i<8;i++){let u=x+r(160)+sin(T*.7+i)*4,v=y+10+r(42)+sin(T+i)*3;rect(u,v,1,1,'#fff9dc')}
 undyed(()=>trapProp(y,z,s));ctx.restore()
}
// How far in the end of a round log curves, row by row.
function sqrtish(j){return j<6?(6-j)**2/9:(j-6)**2/9}
Object.assign(ground,{oldoak:['#6f9a4c','#88b25a','#5a8040'],copse:['#86ad52','#a0c662','#6d9344'],dell:['#5f8f50','#77a85c','#4c7743']});
Object.assign(terrain,{
 oldoak(u,v,r){
  for(let k=0;k<12;k++)rect(u+r(30)-15,v+6+r(10),2,1,k%2?'#c29a58':'#8b653e');
  for(let j=0;j<16;j++){let w=4+round((j/15)**3*4);rect(u-w,v-5+j,2*w,1,'#523038');rect(u-w+1,v-5+j,2*w-2,1,'#81443a');rect(u-w+1,v-5+j,2,1,'#a8704a')}oval(u,v+6,2,4,'#30213d');
  foliage(2,()=>{for(let [a,b,q] of [[-9,-3,6],[9,-4,6],[-5,-10,6],[5,-10,6],[0,-6,7]]){oval(u+a,v+b+1,q,q-1,'#24573f');oval(u+a,v+b,q-1,q-2,'#327446');oval(u+a-1,v+b-2,q-3,q-4,'#61a43f');dot(u+a-2,v+b-3,'#9ed443')}});
  rect(u-14,v+11,10,4,'#523038');rect(u-14,v+11,9,3,'#ae5f3d');rect(u-13,v+11,7,1,'#61a43f');oval(u-5,v+12,1,2,'#ffd674')},
 copse(u,v,r){
  for(let k=0;k<18;k++)rect(u+r(30)-15,v+r(32)-15,1,2,k%2?'#a0c662':'#6d9344');
  for(let [a,b,h] of [[-8,-2,10],[7,-3,11],[-1,9,10],[12,11,9],[-12,13,8]])hazelClump(u+a,v+b,h,5);
  for(let j=0;j<3;j++)rect(u+3,v+2+j*2,7,1,j%2?'#a8704a':'#c58a55')},
 dell(u,v,r){
  bluebells(u,v-8,32,24,150,r);for(let j=-16;j<17;j++)rect(u-1+round(sin(j/5)*3),v+j,3,1,'#c9b071');
  for(let [a,b,q] of [[-10,-6,4],[10,-7,5],[-11,10,4],[11,8,4]])roundTree(u+a,v+b,q,leafy1)}
});
art('oakleaf','......kkk. ...kkkmyyk ..kmykylmk .kmylmlljk kmyllylmkk .klmyllmyk kmylmlljlk kllylkkjk. .kkjkk.k.. kdk....... kk........');
// ---- How those that came with the Old Wood behave. Actions 0 and 1 are in profiles, and the habit of its own is in signatures.js.
// A young stag beetle is a fat white grub for its first two stages.
function grubArt(p,x,y,s,flip,swap,asleep){
 let fur=furOf(p),z=y+(asleep?0:round(sin(T*2.2+(p.seed||0)%7)*.6));if(p.moonlit)alpha(.3,()=>oval(x,y,round(10*s),round(7*s),'#f4fbff'));
 spr('Stag beetle grub'+(asleep?' eyes shut':''),x,z,s,flip,{...swap,...(p.coat||p.moonlit?{h:fur.g,w:fur.h||fur.g,D:fur.f}:{})});if(p.moonlit)moonDust(x,y,s,(p.seed||0)%7)
}
const isGrub=p=>p.kind==='Stag beetle'&&p.born!=null&&!!p.awards&&!p.grown&&ageFactor(p,now())<2,
woodActs={
 'Stag beetle'(t,m,x,z,s,d){
  let p=t.pet;if(isGrub(p)){petSprite(p,x+round(sin(T*3))*s,z,s,d<0);return true}
  if(m.action===0){
   // It rears up and shows its jaws, then drops again.
   let q=abs(sin(T*1.7)),up=round(q*3)*s;petSprite(p,x-d*round(q*2)*s,z-up,s,d<0);for(let j=0;j<3;j++)rect(x+d*(13+j*2+round(q*2))*s,z-(9-j*4)*s-up,2*s,s,'w');if(q<.3)for(let j=0;j<4;j++)rect(x+(j*6-9)*s,z+8*s,2*s,s,'D');return true
  }
  // The wing cases swing out and two thin wings blur underneath.
  let lift=(7+3*sin(T*2.4))*s,f=floor(T*22)%2;oval(x,z+8*s,9*s,2*s,'#22213760');for(let e of [0,1])alpha(e?.5:.75,()=>{let rise=(f?[0,2,4,6,7,8]:[0,1,1,1,2,2]),a=x+d*(3-e*5)*s,b=z-lift-(4-e)*s;rise.forEach((q,j)=>{let u=a-d*(j*2+2)*s,h=(j<1?2:j<5?4:2)*s;rect(min(u,u+d*2*s),b-q*s-h,2*s,h,'x');rect(min(u,u+d*2*s),b-q*s-h,2*s,s,'w')})});
  petSprite(p,x,z-lift,s,d<0);for(let j=0;j<3;j++)rect(x-d*(14+j*4)*s,z-lift+(j*3-2)*s,3*s,s,'C');return true
 },
 'Hazel dormouse'(t,m,x,z,s,d){
  let p=t.pet;
  if(m.action===0){let h=round((.5-.5*cos(T*1.1))*15)*s;stemArt(x+d*9*s,z+9*s,round(34*s),s);petSprite(p,x,z-h+round(abs(sin(T*7)))*s,s,d<0);return true}
  let q=sin(T*5)>.3,u=x+d*16*s;for(let j=0;j<12;j++)rect(u+round(sin(T+j*.3)),z+(9-j)*s,max(1,s),s,'j');bloom(u,z-4*s,'h',2);bloom(u-d*2*s,z-6*s,'F');petSprite(p,x+(q?d*s:0),z-(q?s:0),s,d<0);
  for(let j=0;j<4;j++){let w=(T*.6+j/4)%1;alpha(1-w,()=>rect(u-d*w*9*s,z-(4+sin(w*4+j)*3)*s,s,s,'g'))}return true
 },
 'Slow worm'(t,m,x,z,s,d){
  let p=t.pet;
  if(m.action===0){
   // It noses into loose earth, and only the back of it shows.
   let q=(.5-.5*cos(T*1.3)),in0=round(q*9)*s,u=x+d*13*s;clipTo(d>0?u+4*s-400:u-4*s,z-200,400,400,()=>petSprite(p,x+d*in0,z+round(q*2)*s,s,d<0));
   oval(u,z+6*s,8*s,4*s,'b');oval(u,z+5*s,7*s,3*s,'c');for(let j=0;j<5;j++){let w=(T*1.1+j/5)%1;if(q>.15)rect(u+(j-2)*(1+w*4)*s,z+(2-sin(w*3.1)*7)*s,2*s,s,j%2?'d':'c')}return true
  }
  // The tongue has a small notch at its tip.
  let out=max(0,sin(T*4.5)),n=round(out*5),up=floor(T*9)%2,u=x+d*11*s,v=z-s;petSprite(p,x,z,s,d<0);if(n){rect(min(u,u+d*n*s),v,n*s,s,'G');if(n>2){rect(u+d*n*s,v-(up?s:0),s,s,'G');rect(u+d*n*s,v+(up?0:s),s,s,'G')}}return true
 },
 'Leopard slug'(t,m,x,z,s,d){
  let p=t.pet;
  if(m.action===0){let q=round((.5-.5*cos(T*.9))*4)*s;let cut=x-d*4*s;clipTo(d>0?cut-400:cut,z-200,400,400,()=>petSprite(p,x-d*q,z,s,d<0));clipTo(d>0?cut:cut-400,z-200,400,400,()=>petSprite(p,x+d*q,z,s,d<0));return true}
  let u=x+d*15*s,q=sin(T*3)>0;spr('shelffungi',u,z-s,s,d>0);petSprite(p,x-(q?0:d*s),z,s,d<0);for(let j=0;j<3;j++){let w=(T*.8+j/3)%1;alpha(1-w,()=>rect(u-d*(6+j)*s,z+(w*7-2)*s,s,s,j%2?'h':'f'))}return true
 }
};
Object.assign(habitArt,{
 'Stag beetle'(p,x,z,s,d,v){
  // Sap wells out of a crack, and a small feathery tongue goes back and forth.
  let u=x+d*13*s,lap=round(abs(sin(T*4))*3),q0=min(u-d*s,u+d*8*s);rect(q0,z-7*s,9*s,16*s,'k');rect(q0+s,z-6*s,7*s,14*s,'c');for(let j=0;j<4;j++)rect(q0+(1+j%3*2)*s,z+(j*4-6)*s,s,3*s,'d');oval(u+d*2*s,z+2*s,2*s,5*s,'b');for(let j=0;j<3;j++){let q=(T*.5+j/3)%1;rect(u+d*(1+j%2*2)*s,z+(q*9-3)*s,2*s,2*s,j%2?'g':'f')}
  petSprite(p,x-d*2*s,z+round(sin(T*2)*.6),s,d<0);if(v>.08&&v<.94){rect(min(x+d*8*s,x+d*(8+lap)*s),z+4*s,(lap+1)*s,s,'o');rect(x+d*(8+lap)*s,z+(3+floor(T*6)%2)*s,s,2*s,'f')}
 },
 'Hazel dormouse'(p,x,z,s,d,v){
  // The nut turns in its paws while crumbs fly, and the hole grows.
  let u=x+d*13*s,turn=round(sin(T*7)),hole=ease(v,.15,.75),gnaw=v>.1&&v<.78;petSprite(p,x,z+(gnaw?round(abs(sin(T*9)))*s:0),s,d<0);spr('hazelnut',u+turn*s*.5,z+3*s,s,d>0);
  if(hole>.1){oval(u-d*2*s,z+4*s,round((1+hole*1.6)*s),round((1+hole*1.6)*s),'b');if(hole>.7)oval(u-d*2*s,z+4*s,s,s,'k')}
  if(gnaw)for(let j=0;j<5;j++){let q=(T*1.6+j/5)%1;rect(u-d*(3+q*6)*s,z+(4+q*q*7-sin(q*3)*4)*s,s,s,j%2?'h':'e')}else if(v>=.78)spr('heart',x+d*3*s,z-(11+(v-.78)*26)*s,s)
 },
 'Slow worm'(p,x,z,s,d,v){
  // Three slow blinks, each a little longer than the last. Nothing else that looks like a snake can do it.
  let shut=v>.16&&v<.24||v>.36&&v<.47||v>.58&&v<.74;petSprite(shut?{...p,pose:' eyes shut'}:p,x,z,s,d<0,{},false);if(v>.76)spr('heart',x+d*6*s,z-(11+(v-.76)*26)*s,s)
 },
 'Leopard slug'(p,x,z,s,d,v){
  // A scent drifts from its own log, and it glides along to it over a fresh silver trail.
  let go=ease(v,.15,.75),u=x+d*(go*12-8)*s,home=x+d*20*s;spr('rotlog',home,z-s,s,d<0);for(let j=0;j<9;j++){let w=x-d*(16-j*3)*s;if(d*(u-w)>6*s)alpha(.5+.4*sin(T*3+j),()=>rect(w,z+6*s,2*s,s,j%2?'x':'w'))}
  if(v<.7)for(let j=0;j<4;j++){let q=(T*.5+j/4)%1;alpha(1-q,()=>rect(home-d*(6+q*12)*s,z-(6+j%2*3+sin(q*6)*2)*s,2*s,s,'h'))}petSprite(p,u,z,s,d<0);if(v>.8)spr('heart',u+d*5*s,z-(11+(v-.8)*26)*s,s)
 }
});
