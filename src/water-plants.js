// The five water plants of 0.64.0, and the Facts page of a plant.
// Prices and jobs are in supplies-data.js: weedBed grows on the bed, afloat floats, fonds is what newer fish like best.
// Name, months in flower, a true thing. All were Least Concern in the GB Red List of 2025 (JNCC data, June 2026). Sources: docs/HISTORY.md, Phase 64.
// Frogbit is Vulnerable in Britain, so the shop does not sell it. Nothing that is disappearing is ever for sale.
const plantFacts={
 hornwort:['Ceratophyllum demersum','It has no roots at all. Even its flowers stay under water, and the water carries their pollen.'],
 milfoil:['Myriophyllum spicatum','Its leaves grow in rings of four, like feathers. In summer, small red flowers stand up out of the water.'],
 waterlily:['Nuphar lutea','Its flowers smell like old wine, so some people call it brandy bottle. It flowers from June to September.'],
 starwort:['Callitriche stagnalis','Newts lay their eggs among its soft leaves, and fold a leaf around each one to hide it.'],
 bistort:['Persicaria amphibia','It can live two ways: floating on a pond, or standing up on dry land beside it.'],
 crowfoot:['Ranunculus aquatilis','A buttercup that lives in water. Its leaves are fine threads below, and small and flat on top.'],
 pondweed:['Potamogeton crispus','Its narrow leaves have wavy edges. It also makes hard winter buds, which sink and grow into new plants.'],
 duckweed:['Lemna minor','Each tiny leaf is a whole plant with one root. It splits in two, and can soon cover a pond.'],
 flower:['Primula vulgaris','One of the first flowers of spring. Brimstone butterflies drink from it when they wake from winter.']
};
function plantFactView(){
 let t=tank(),k=t?.cells[focusTile]?.o,p=plantFacts[k];if(!p)return dismiss();
 let y=modalBox(272,stock[k][0]),x=X-85,[label,colour]=redLevels.LC;
 frame(x,y,170,50,'w','d','g');spr(k,X,y+25,3);txt(p[0],X,y+56,'c');
 let s=label+' in Britain, 2025',w=tw(s)+22,u=X-round(w/2);frame(u,y+68,w,16,'w','d','h');rect(u+5,y+72,7,6,'b');rect(u+6,y+73,5,4,colour);txt(s,u+15,y+72,'b','left');
 frame(x,y+90,170,56,'w','d','h');txt('In real life',X,y+94,'c');textBlock(p[1],X,y+106,162);
 frame(x,y+150,170,46,'#dff0c0','j','w');txt('In your tank',X,y+154,'j');textBlock(stock[k][3],X,y+166,162);
 btn('Back',x,y+204,170,27,()=>show('object'),'gold')
}
// ---- Drawing.
// A bright green star, seen from a little above, on a short stem.
function starTuft(x,y,h,j){
 let u=x+(sin(T*1.1+j*1.7)>.3?1:0),v=y-h;for(let n=0;n<h;n++)dot(x,y-n,n%3?'j':'l');
 rect(u-3,v,7,1,'j');rect(u-1,v+1,3,1,'j');rect(u-2,v-1,5,1,j%3?'l':'m');rect(u-1,v-2,3,1,'m');dot(u-3,v-1,'l');dot(u+3,v-1,'l');rect(u,v-1,1,1,'y')
}
// Hornwort is a soft plume without roots, milfoil a tall feather, starwort a low cushion. A water-lily sends its stalks up to the surface.
function bedWeedArt(k,i,old,x,y,surface){
 let tall=old>DAY?1:old>HR?.8:.6,sway=(u,o)=>sin(T*1.1+i*.9+o*1.3+u*.08)*(1+u*.06);
 if(k==='starwort'){for(let j=0;j<8;j++){let back=j<4,o=back?j*5+1:(j-4)*5;starTuft(x-8+o+(i+j)%2,y+(back?2:5),round((back?4+(j*3+i)%3:2+(j*3+i)%2)*tall),j)}return}
 if(k==='waterlily'){
  // Thin, wavy leaves stay under water. The stalks reach the pads.
  for(let j=0;j<5;j++){let b=x-8+j*4,h=round((7+(j*5+i)%5)*tall);for(let u=0;u<h;u++){let q=round(sway(u,j));rect(b+q-(u%4<2?1:0),y+5-u,u>h-3?2:3,1,u%3?'j':'l')}}
  if(old>HR)padSpots(i).forEach(([o],j)=>{let n=y+3-surface;for(let u=0;u<n;u++){let f=u/n;dot(x+(j-1)*2+o*f*f+sin(T*.8+i+f*3)*4*f*(1-f),y+3-u,u%6<4?'j':'a')}});
  return
 }
 if(k==='hornwort'){
  // Whorls of fine leaves curl upwards, close together at the tip.
  for(let j=0;j<4;j++){
   let o=[1,2,0,3][j],back=j<2,h=round((back?26+(i*5+o*7)%7:15+(i*7+o*9)%8)*tall),b=x-7+o*5+(i+o)%2,lean=(o-1.5)*.1,at=u=>b+round(sway(u,o)+lean*u);
   for(let u=0;u<h;u++)dot(at(u),y+3-u,back?'n':'a');
   for(let u=1+j%3;u<h;u+=h-u<8?2:3){
    let v=at(u),q=y+3-u,r=h-u<4?2:h-u<9?3:4;
    for(let e of [-1,1])for(let z=1;z<=r;z++)dot(v+e*z,q-(z*z>>2)+(z===4?1:0),back?z<r?'a':'j':z===1?'a':z<r?'j':(u+o)%2?'l':'m')
   }
   rect(at(h)-1,y+3-h,3,2,back?'j':'l');dot(at(h),y+2-h,back?'l':'m')
  }
  return
 }
 for(let j=0;j<5;j++){
  let o=[4,0,3,1,2][j],back=j<2,h=round((34+(i*5+o*11)%13)*tall),b=x-8+o*4+(i+o)%2,at=u=>b+round(sway(u,o));
  for(let u=0;u<h;u++)dot(at(u),y+5-u,back?'b':'c');
  for(let u=4;u<h;u+=3){let v=at(u),q=y+5-u,r=min(5,1+(h-u>>2));for(let e of [-1,1])for(let z=1;z<=r;z++)dot(v+e*z,q-(z>>1),back?z%2?'a':'j':z>r-2?'v':'l')}
  rect(at(h)-1,y+5-h,3,1,back?'j':'m');dot(at(h),y+4-h,back?'l':'y')
 }
}
// Where the pads of a lily float, as steps from the middle of its tile. The first one after the flower is the widest.
const padSpots=i=>[[-13+i%4,8],[3-i%3,9],[16-i%5,7]];
function lilyPads(i,old,x,l,y,w){
 let lift=u=>round(sin((u-l)/9+T*1.3));
 padSpots(i).forEach(([o,r],j)=>{
  if(j===2&&old<DAY)return;let u=clamp(x+o,l+r+1,l+w-r-2),v=y+lift(u);
  rect(u-r+1,v+1,2*r-1,1,'n');rect(u-r,v,2*r+1,1,'a');rect(u-r+1,v-1,2*r-1,1,'j');rect(u-r+3,v-2,2*r-6,1,'l');rect(u-r+2,v-1,r-2,1,'l');dot(u+2,v-1,'a');dot(u+3,v-2,'a')
 });
 if(old<DAY)return;let u=clamp(x+padSpots(i)[1][0]-6,l+4,l+w-5),v=y+lift(u)-2;
 rect(u,v-1,1,3,'j');rect(u-2,v-4,5,3,'k');rect(u-1,v-6,3,5,'k');rect(u-2,v-4,5,2,'g');rect(u-1,v-5,3,4,'g');rect(u-1,v-5,1,3,'h');rect(u+2,v-4,1,2,'f');rect(u-1,v-2,3,1,'f')
}
function bistortArt(i,old,x,y){
 let v=y+round(sin(x/9+T*1.3)*.8),more=old>HR;
 for(let j=0;j<3;j++){let u=x-5+j*5;for(let n=0;n<7+(j*3+i)%5;n++)dot(u+round(sin(T+n*.4+j)*.8),v+2+n,n%4?'c':'j')}
 for(let [o,r] of more?[[-7,5],[6,5],[0,4]]:[[0,4]]){rect(x+o-r,v,2*r+1,1,'a');rect(x+o-r+1,v-1,2*r-1,1,'j');rect(x+o-r+2,v-2,2*r-4,1,'l');dot(x+o,v-1,'y')}
 if(old>DAY)for(let [o,h] of [[-3,6],[5,5]]){let u=x+o;rect(u,v-3,1,2,'j');for(let n=0;n<h-2;n++)rect(u-1,v-3-n,3,1,['G','F'][(n+o)&1]);dot(u-1,v-4,'E');dot(u,v-h,'F');dot(u,v-1-h,'E')}
}
