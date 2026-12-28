// Ponds that join up.
const inLake=(t,i)=>touching(t).some(a=>a[0]===i||a[1]===i);
// The part of the rim between two joined ponds becomes open water.
function joinPonds(t,i){
 for(let [a,,side] of touching(t).filter(q=>q[1]===i)){
  let [x,y]=tilePoint(i),dirty=hasJob(t,'Algae',i)||hasJob(t,'Algae',a),c=dirty?'l':'s';
  if(side){rect(x-14,y-8,10,1,'n');rect(x-14,y-7,10,2,'C');rect(x-14,y-5,10,1,'z');rect(x-16,y-4,14,22,c);rect(x-14,y+18,10,2,'z');rect(x-14,y+20,10,2,'C');rect(x-14,y+22,10,1,'B');rect(x-14,y+23,10,1,'n');for(let j=0;j<3;j++)rect(x-15+(j*5)%7+round(sin(T+j)*2),y+1+j*6,6,1,dirty?'m':j%2?'q':'x')}
  else{rect(x-10,y-11,1,7,'n');rect(x-9,y-11,3,7,'C');rect(x-6,y-11,1,7,'z');rect(x-5,y-15,30,13,c);rect(x+25,y-11,1,7,'z');rect(x+26,y-11,3,7,'C');rect(x+29,y-11,1,7,'n');for(let j=0;j<3;j++)rect(x+(j*9)%19+round(sin(T+j)*2),y-12+j*4,6,1,dirty?'m':j%2?'q':'x')}
 }
}
// ---- Swimmers never leave the water. Their pool is the large pond, or any pond until that is ready.
const swimmer=p=>p?.kind==='Axolotl';
function poolOf(t){
 let [a,b,side]=touching(t)[0]||[t.cells.findIndex(a=>a.o==='pond'&&a.w>0)];if(!(a>=0))return null;
 let [x,y]=tilePoint(a),w=30+(b!=null&&side?40:0),h=22+(b!=null&&!side?32:0);return {x:x+10+(w-30)/2,y:y+6+(h-22)/2,u:max(3,w/2-20),v:max(3,h/2-8)}
}
// A baby walks in a parent's footsteps, a moment behind, and copies each hop. Every forty seconds it follows the other one.
// Only where it was in the last second is remembered, so nothing here is saved. It never jumps: it hurries to catch up.
const footsteps=new WeakMap();
