// The rainforest critters in action: what each does to be watched, and the one habit that is all its own. Their facts are in the data files.
// A green leaf with a stalk, for the leaf insect and the chameleon to hold on to. base is its foot, h how tall it stands.
function rainStem(x,base,h,s,d=1){for(let i=0;i<h;i++)rect(x+round(sin(i/11+T*.6)*i/26),base-i,max(1,2*s),1,i%7<5?'e':'d');for(let j=0;j<3;j++)leaf(x,base-round(h*(.3+j*.28)),j%2?-d:d,round(8*s),j%2?'j':'l','m')}
Object.assign(woodActs,{
 'Dart frog'(t,m,x,z,s,d){
  let p=t.pet,hop=abs(sin(T*3));
  if(m.action===0){
   // Small hops in the open, with its colours on show.
   oval(x,z+8*s,7*s,2*s,'#22213760');petSprite(p,x+d*round(sin(T*1.5)*3)*s,z-round(hop*3)*s,s,d<0);for(let j=0;j<4;j++){let q=(T*.5+j/4)%1;alpha(sin(q*3.14),()=>puff(x+cos(j*1.6+1)*(13+q*3)*s,z-(3+sin(j*1.6+1)*8)*s,s,j%2?'h':'x'))}return true
  }
  // A bromeliad holds a pool of its own. It sits in it up to the chin.
  for(let [a,h] of [[-10,12],[10,12],[-14,7],[14,7]])leaf(x+a*.3*s,z+9*s,a<0?-1:1,round(h*s),'j','m');petSprite(p,x,z+round(sin(T*1.2)*.6),s,d<0);oval(x,z+8*s,12*s,4*s,'j');oval(x,z+7*s,10*s,3*s,'q');oval(x-3*s,z+6.4*s,4*s,s,'x');for(let i=-3;i<4;i++)leaf(x+i*3*s,z+12*s,i<0?-1:1,round(5*s),'j','l');
  {let w=(T*.7)%1;alpha(1-w,()=>{rect(x-(4+w*6)*s,z+7*s,(8+w*12)*s,max(1,s*.5),'w')})}return true
 },
 'Leaf insect'(t,m,x,z,s,d){
  let p=t.pet,u=x+d*14*s;
  if(m.action===0){rainStem(x-d*9*s,z+10*s,round(26*s),s,-d);for(let e of [0,1])leaf(x-d*9*s,z-(4+e*9)*s,e?-d:d,round(9*s),'l','m');petSprite(p,x+round(sin(T*.8)*.8),z,s,d<0);return true}
  // Bites come out of the edge of a guava leaf.
  let n=floor(T*.8)%5,q=sin(T*6)>0;oval(u+d*3*s,z+s,8*s,5*s,'j');oval(u+d*3*s,z+s,7*s,4*s,'l');rect(min(u-d*3*s,u+d*9*s),z+s,12*s,max(1,s*.5),'m');for(let i=0;i<n;i++)oval(u-d*(4-i%2)*s,z+(i*2-3)*s,2*s,s,'w');
  petSprite(p,x-(q?0:d*s),z,s,d<0);for(let j=0;j<2;j++){let w=(T*.9+j/2)%1;alpha(1-w,()=>rect(u-d*(5+j)*s,z+(w*8)*s,s,s,'m'))}return true
 },
 Chameleon(t,m,x,z,s,d){
  let p=t.pet,b=z+8*s;rect(x-17*s,b,34*s,3*s,'c');rect(x-17*s,b,34*s,s,'e');for(let j=0;j<3;j++)leaf(x+(j*15-16)*s,b,j%2?1:-1,round(6*s),'j','m');
  if(m.action===0){
   // One band of colour after another runs along its side.
   petSprite(p,x,z,s,d<0);let bands=['#3fd0c4','#ffd45c','#ff7f6a','#8fe06a'],i=floor(T*.7)%4,f=(T*.7)%1;if(!calmOn())clipTo(x-8*s,z-4*s,15*s,7*s,()=>alpha(.5*sin(f*3.14),()=>{for(let j=0;j<5;j++)rect(x+(-7+j*3)*s,z+(-3+abs(j-2)*.7)*s,2*s,5*s,bands[(i+j%2)%4])}));
   for(let j=0;j<3;j++){let w=(T*.5+j/3)%1;alpha(1-w,()=>puff(x+(j*9-9)*s,z-(8+w*7)*s,s,bands[(i+j)%4]))}return true
  }
  // Each eye looks its own way, at two different things.
  petSprite(p,x,z,s,d<0);for(let [e,k] of [[-1,'#ffb35c'],[1,'#7fc8ff']]){let a=x+e*(13+sin(T*1.6+e)*5)*s,c=z-(15+cos(T*1.3+e*2)*4)*s;rect(a-s,c,s,s,'w');rect(a+s,c,s,s,'w');rect(a,c,s,2*s,k);for(let j=1;j<4;j++)alpha(.5,()=>rect(x+d*8*s+(a-x-d*8*s)*j/4,z-4*s+(c-z+4*s)*j/4,max(1,s*.5),max(1,s*.5),'b'))}return true
 },
 'Giant millipede'(t,m,x,z,s,d){
  let p=t.pet;
  if(m.action===0){
   // The legs move one after the other, so a wave runs along.
   petSprite(p,x+round(sin(T*.7)*3)*s,z,s,d<0);let o=x+round(sin(T*.7)*3)*s;for(let i=0;i<9;i++){let q=sin(T*7-i*.9);rect(o+d*(i*2-8)*s,z+(4+(q>0?0:1))*s,s,(q>0?1:2)*s,q>0?'o':'c')}return true
  }
  let u=x+d*12*s,q=.5-.5*cos(T*1.4);clipTo(d>0?u-400+2*s:u-2*s,z-200,400,400,()=>petSprite(p,x+d*round(q*7)*s,z+round(q)*s,s,d<0));
  for(let j=0;j<7;j++)leaf(u+(j*3-8)*s,z+(7-j%3*2)*s-(q>.5&&j%2?s:0),j%2?1:-1,round(6*s),j%3?'d':'c',j%3?'f':'e');for(let j=0;j<3;j++){let w=(T*.9+j/3)%1;if(q>.2)rect(u+(j*4-4)*(1+w)*s,z+(2-sin(w*3.1)*7)*s,2*s,s,'e')}return true
 }
});
Object.assign(habitArt,{
 'Dart frog'(p,x,z,s,d,v){
  // A tadpole rides on his back to the pool, and slips in.
  let go=ease(v,.1,.62),off=ease(v,.66,.8),u=x+d*16*s,a=x-d*(1-go)*12*s+d*2*s,hop=go>0&&go<1?abs(sin(v*26))*4*s:0;
  for(let i=-2;i<3;i++)leaf(u+i*2*s,z+9*s,i<0?-1:1,round(9*s),'j','m');oval(u,z+6*s,8*s,3*s,'j');oval(u,z+5.4*s,7*s,2*s,'q');
  petSprite(p,a,z-hop,s,d<0);let tx=off?a+(u-a)*off:a-d*3*s,ty=off?z-(8-off*13+sin(off*3.14)*6)*s:z-7*s-hop;
  if(off<1){oval(tx,ty,2*s,1.6*s,'k');rect(tx-d*4*s,ty+round(sin(T*9)*.6),3*s,s,'k');rect(tx+d*s,ty-s*.5,max(1,s*.5),max(1,s*.5),'w')}
  else{let w=ease(v,.8,1);alpha(1-w,()=>rect(u-(2+w*5)*s,z+5*s,(4+w*10)*s,s,'w'));oval(u+sin(T*3)*3*s,z+5.6*s,2*s,s,'n')}
 },
 'Leaf insect'(p,x,z,s,d,v){
  // The whole branch sways in the wind, and it sways along.
  let q=sin(T*2.6)*(v<.9?1:.3),o=round(q*3)*s;for(let i=0;i<34*s;i++)rect(x-16*s+i+0,z+9*s+round(sin(i/(6*s))*.8),1,2*s,'d');for(let j=0;j<4;j++)leaf(x+(j*10-15)*s+o*.6,z+8*s-(j%2)*3*s,j%2?1:-1,round((8+j%2*2)*s),'j','m');
  petSprite(p,x+o,z-abs(q)*.6*s,s,d<0);for(let j=0;j<3;j++){let w=(T*.6+j/3)%1;alpha(.7*sin(w*3.14),()=>rect(x+(-22+w*44)*s,z-(14-j*7)*s+sin(w*6)*2*s,7*s,max(1,s*.5),'w'))}
 },
 Chameleon(p,x,z,s,d,v){
  // It takes aim at a fly, and the tongue is out and back at once.
  let q=(v*2.6)%1,far=q>.5&&q<.72?sin((q-.5)/.22*3.14):0,mx=x+d*10*s,my=z-2*s,fx=x+d*31*s,got=q>.61,n=round(21*far*s);rect(x-16*s,z+8*s,30*s,3*s,'c');rect(x-16*s,z+8*s,30*s,s,'e');leaf(x-d*12*s,z+8*s,-d,round(6*s),'j','m');
  petSprite(p,x+(q>.3&&q<.5?d*s:0),z,s,d<0);
  if(n){rect(min(mx,mx+d*n),my,n,max(1,s),'o');oval(mx+d*n,my+s*.4,1.6*s,1.4*s,'G')}
  if(!got||far){let a=got?mx+d*n:fx+sin(T*5)*2*s,b=got?my:my+cos(T*7)*2*s;rect(a-s,b,2*s,s,'k');alpha(.8,()=>{rect(a-2*s,b-s-(floor(T*16)%2)*s,s,s,'w');rect(a+s,b-s-(floor(T*16)%2)*s,s,s,'w')})}
  else for(let j=0;j<2;j++){let w=(T+j/2)%1;alpha(1-w,()=>puff(x+d*(8+j*4)*s,z-(8+w*6)*s,s,'h'))}
 },
 'Giant millipede'(p,x,z,s,d,v){
  let shut=v>.16&&v<.9;for(let j=0;j<6;j++)leaf(x+(j*6-15)*s,z+10*s,j%2?1:-1,round(6*s),j%3?'d':'c',j%3?'f':'e');
  petSprite(shut?{...p,pose:' curled'}:p,x,z-(shut&&v<.24?s:0),s,d<0);if(shut&&v>.3)for(let j=0;j<3;j++){let w=(T*.5+j/3)%1;alpha(1-w,()=>txtDots(x+(9+w*5)*s,z-(6+w*9)*s,s))}
 }
});
// A tiny ring of calm, for anybody tucked up safe.
function txtDots(x,y,s){oval(x,y,1.4*s,1.4*s,'w');oval(x,y,.7*s,.7*s,'u')}
