// The desert critters in action, and the desert that Juniper visits. What each critter needs, eats and likes is in the data files.
// A patch of warm sand to stand on.
function sandPatch(x,y,w,s){oval(x,y,w*s,4*s,'e');oval(x,y-s*.6,(w-1)*s,3*s,'g');for(let i=-2;i<3;i++)rect(x+i*w*.34*s,y-s*(i%2?.2:1.2),2*s,max(1,s*.5),'f')}
Object.assign(woodActs,{
 'Bearded dragon'(t,m,x,z,s,d){
  let p=t.pet;
  if(m.action===0){
   // The beard fills up, turns dark, and goes down again.
   let q=.5-.5*cos(T*1.5),bx=x+d*6*s,by=z-round(.5*s);petSprite(p,x,z-round(q)*s,s,d<0);if(q>.15){oval(bx,by,round((2+q*3)*s),round((1+q*2)*s),'k');oval(bx,by,round((1.3+q*2.7)*s),round((.5+q*1.7)*s),'#3b2c38');for(let i=-1;i<2;i++)rect(bx+i*2*s,by+round(q*2)*s,s,s,'e')}return true
  }
  // Flat and wide on a warm stone.
  oval(x,z+8*s,17*s,4*s,'B');oval(x,z+7*s,16*s,3*s,'D');sunGlow(x,z,s);petSprite(p,x,z+s,s,d<0);for(let i=0;i<4;i++){let q=(T*.35+i/4)%1;alpha(.7*sin(q*3.14),()=>rect(x+(i*9-14)*s+round(sin(q*8+i)*1.5)*s,z-(6+q*13)*s,s,3*s,'f'))}return true
 },
 Jerboa(t,m,x,z,s,d){
  let p=t.pet;sandPatch(x,z+10*s,14,s);
  if(m.action===0){
   // One paw over one ear, and then the other.
   let q=sin(T*6);petSprite(p,x+round(sin(T*.8))*s,z,s,d<0);let u=x+d*(3+q)*s,v=z-(5+abs(q)*2)*s;oval(u,v,1.6*s,1.4*s,'#e3b878');oval(u,v,s,.8*s,'#fff6e2');for(let j=0;j<2;j++){let w=(T*.8+j/2)%1;alpha(1-w,()=>rect(u+d*(2+w*4)*s,v-(2+w*6+j)*s,s,s,'w'))}return true
  }
  // Straight up, far higher than it is tall.
  let q=(T*.55)%1,a=q<.3?0:sin((q-.3)/.7*3.14),h=round(a*15)*s;petSprite(p,x+d*round((q<.3?0:(q-.3)/.7*6-3))*s,z-h+(q>.2&&q<.3?s:0),s,d<0);if(a>.1)alpha(.5,()=>oval(x,z+10*s,round((8-a*4)*s),2*s,'d'));if(q>.3&&q<.5)for(let j=-1;j<2;j+=2)puff(x+j*(6+(q-.3)*30)*s,z+8*s,s,'h');return true
 },
 'Desert beetle'(t,m,x,z,s,d){
  let p=t.pet;sandPatch(x,z+7*s,14,s);
  if(m.action===0){
   // A back leg polishes the blue wax until it shines.
   petSprite(p,x,z,s,d<0);let q=(T*.45)%1,u=x-d*(6-q*12)*s;rect(u,z-(6+sin(q*3.14)*1.5)*s,s,3*s,'#25304e');alpha(sin(q*3.14),()=>{rect(u-2*s,z-8*s,5*s,s,'w');rect(u,z-10*s,s,5*s,'w')});return true
  }
  // Both feelers tap the ground ahead.
  let q=round(sin(T*.9)*3)*s;petSprite(p,x+q,z,s,d<0);for(let e of [0,1]){let v=sin(T*8+e*2);for(let j=0;j<5;j++)rect(x+q+d*(9+j)*s,z+(-1+j*(.5+v*.5))*s+e*s,s,s,'#25304e');if(v>.8)rect(x+q+d*13*s,z+4*s,2*s,s,'h')}return true
 },
 Tortoise(t,m,x,z,s,d){
  let p=t.pet;
  if(m.action===0){
   // A marigold goes, one petal at a time.
   let n=floor(T*.7)%5,bite=sin(T*6)>.2,u=x+d*14*s;petSprite(p,x-(bite?0:d*s),z,s,d<0);rect(u,z+s,s,7*s,'j');leaf(u,z+6*s,d,round(4*s),'j','l');if(n<4)for(let [a,b,i] of [[0,-2,0],[2,0,1],[0,2,2],[-2,0,3]])if(i>=n)oval(u+a*s,z-(1-b)*s,1.3*s,1.3*s,'g');oval(u,z-s,s,s,'o');for(let j=0;j<2;j++){let w=(T*.8+j/2)%1;alpha(1-w,()=>rect(u-d*(1+j*2)*s,z+w*8*s,s,s,'g'))}return true
  }
  // Its neck is longer than anybody expects.
  let q=round((.5-.5*cos(T*1.1))*4),c=x+d*5*s;
  // The head goes out on its own, with the neck drawn in behind it.
  let l=d>0?c-s:c-(q+1)*s,w=(q+2)*s,v=z+s;if(q){rect(l,v-s,w,5*s,'k');rect(l,v,w,3*s,'#e6cf9a');rect(l,v+2*s,w,s,'#b99a66')}
  clipTo(d>0?c+q*s:c-q*s-60*s,z-60*s,60*s,120*s,()=>petSprite(p,x+d*q*s,z,s,d<0));clipTo(d>0?c-60*s:c,z-60*s,60*s,120*s,()=>petSprite(p,x,z,s,d<0));return true
 }
});
Object.assign(habitArt,{
 'Bearded dragon'(p,x,z,s,d,v){
  // A big shadow goes past. It lifts one arm and waves, slowly, until all is well.
  oval(x,z+8*s,16*s,4*s,'B');oval(x,z+7*s,15*s,3*s,'D');petSprite(p,x,z,s,d<0);
  if(v>.14&&v<.9){let a=-1.2+sin(T*3.2)*.75,u=x+d*8*s,w=z+2*s;for(let c of ['k','#dea35a']){let b=c==='k'?s:0;rect(u-s-b,w+s-b,3*s+2*b,4*s+2*b,c);for(let j=0;j<8;j++)rect(u+d*round(cos(a)*j)*s-b,w+round(sin(a)*j)*s-b,2*s+2*b,2*s+2*b,c==='k'?c:j>4?'#f4d08c':c)}let e=u+d*round(cos(a)*8)*s,f=w+round(sin(a)*8)*s;for(let j=-1;j<2;j++)rect(e+j*s*1.5,f-s+abs(j)*s,s,2*s,'#7d4a2b');for(let j=0;j<2;j++)alpha(.5+.5*sin(T*3.2+j),()=>rect(e+d*(3+j*2)*s,f-(1+j)*s,s,3*s,'w'))}
 },
 Jerboa(p,x,z,s,d,v){
  // Off it goes on two feet, this way and that, with its tail out behind.
  sandPatch(x,z+10*s,20,s);let u=ease(v,.06,.94),q=u*6,a=abs(sin(q*3.14)),side=sin(u*6.28)*13,f=cos(u*6.28)>=0?1:-1;for(let i=1;i<4;i++){let b=u-i*.05;if(b>0)oval(x+d*sin(b*6.28)*13*s,z+9*s,1.4*s,.7*s,'d')}alpha(.4,()=>oval(x+d*side*s,z+10*s,(7-a*3)*s,1.5*s,'d'));petSprite(p,x+d*side*s,z-round(a*8)*s,s,d*f<0)
 },
 'Desert beetle'(p,x,z,s,d,v){
  // Over it goes, with its legs in the air. It lies quite still, then tips itself back up.
  sandPatch(x,z+7*s,14,s);let down=v>.14&&v<.84,tip=v>.1&&v<.14||v>=.84&&v<.88;petSprite(down?{...p,pose:' upside down'}:p,x+(tip?d*s:0),z-(tip?3*s:down?-s:0),s,d<0);
  if(down&&v>.24&&v<.74){let q=(v*3)%1;alpha(1-q,()=>txtDots(x+(8+q*3)*s,z-(5+q*7)*s,s))}if(v>.14&&v<.2)for(let j=-1;j<2;j+=2)puff(x+j*12*s,z+5*s,s,'h');if(v>.66&&v<.84&&sin(T*16)>0)rect(x-d*2*s,z-8*s,s,2*s,'#25304e')
 },
 Tortoise(p,x,z,s,d,v){
  // In goes the head, and the front legs shut the gap. After a while, one eye looks out.
  let shut=v>.12&&v<.86,peep=v>.7&&shut;sandPatch(x,z+9*s,15,s);petSprite(shut?{...p,pose:' curled'}:p,x,z+(shut?s:0),s,d<0);if(peep){let u=x+d*7*s;oval(u,z+4*s,2*s,1.5*s,'#e6cf9a');rect(u+(d>0?0:-s),z+3.4*s,s,s,'k')}else if(shut&&v>.2)for(let j=0;j<3;j++){let w=(T*.5+j/3)%1;alpha(1-w,()=>txtDots(x+d*(11+w*4)*s,z-(2+w*9)*s,s))}
 }
});
// One dune: a long gentle slope the wind climbs, and a short steep one in the shade, with a winding edge between them.
function dune(x,y,w,h,c,foot,tall,wide,[lit,shade]){for(let j=x;j<x+w;j++){let u=(j-c)/wide,q=u<0?min(1,-u/1.25):min(1,u/.8);if(q>=1)continue;let top=round(foot-tall*(.5+.5*cos(q*3.1416))**(u<0?1:1.25));rect(j,top,1,max(1,min(y+h,foot+2)-top),lit);if(u>-.35){let a=top+round(max(0,-u)*tall*2.2+(u<0?sin(u*9)*1.5:0));if(a<foot)rect(j,a,1,foot+2-a,shade)}}}
art('fennec','..........khk......khk.. ..........kfpk....kfpk.. ..........kfppk...kfppk. ...........kfpfk.kfpkpfk ...........kfppfkkfppkfk ...........kfppfkkfppfk. ............kfppffppfk.. ............kfppgfppfk.. ............kgggggggk... .kkk.......kgggggwgggk.. kddfk...kkkkgggggkghhk.. fffffkkkgggggfggggghhhk. fffffkhhhhhhhfhhhhhhkk.. ffffgfggggggggggggkk.... fffffffgggggggggkk...... kffggfggggggggggk....... .kfffkgggfgfgggk........ ..kkkkgggfgfgggk........ .....kggkfkfkggk........ .....khhkk.kkhhk........ ......kk.....kk.........');
art('saguaro','.......kwwwwk...... .......kmlgjk...... .......kmlljk...... .......kmyljk...... .......kmlyjk..kkk. .......kmlljk.kwgwk .......kmyljk.klljk .......kmlyjk.klljk .......kmlljk.klyjk .kkk...kmyljk.klljk kwgwk..kmlyjk.klljk kmllk..kmlljk.klyjk kmllk..kmyljkkklljk kmylk..kmlylllllllk kmllk..kmllllyllllk kmllk..kmyljjjjjjjk kmylk..kmlyjkkkkkk. kmllkkkkmlljk...... kllllllllyljk...... kllllyllllyjk...... kjjjjjjjjlljk...... .kkkkkkkmyljk...... .......kmlyjk...... .......kmlljk...... .......kmyljk...... .......kmlyjk...... .......kmlljk...... .......kmyljk...... .......kmlyjk...... ........kkkk.......');
// ---- The desert on the trip page and on the cards. mood: 0 day, 1 after the rain, 2 night.
tripScenes.desert=(x,y,w,h,mood=0)=>{
 let t=calmOn()?0:T,night=mood===2,g=y+round(h*.6),sky=night?['#1d2150','#2b2f68','#434282','#6a5593']:['#7cc4e6','#a6d9e6','#d9e6cf','#ffe3ad'],r=rng(41);
 for(let i=0;i<4;i++)rect(x,y+round(h*.15*i),w,h,sky[i]);
 if(night){for(let i=0;i<w*.28;i++){let u=x+r(w),v=y+r(round(h*.5));if(sin(t*1.5+i*2)>-.6)rect(u,v,1,1,i%5?'#cfd6ff':'w')}oval(x+round(w*.8),y+round(h*.2),8,8,'#fff3c9');oval(x+round(w*.8)-3,y+round(h*.2)-1,7,7,sky[1])}
 else{alpha(.35,()=>oval(x+round(w*.78),y+round(h*.2),15,15,'#fff6cf'));oval(x+round(w*.78),y+round(h*.2),9,9,'#fff3b8')}
 // Dunes, each with a bright side and a side in the shade.
 let tone=night?[['#4b4377','#3a356a'],['#5b4a78','#453b6b'],['#6e5678','#524468']]:[['#eebf7c','#d99a63'],['#f4cd86','#dfa567'],['#fbdc98','#e6b06c']];
 for(let [i,a,b,k,m] of [[0,.2,.3,.36,0],[1,.74,.36,.42,0],[2,.42,.12,.5,.05]])dune(x,y,w,h,x+w*a,g+h*(.14+m),h*b,w*k,tone[i]);
 let base=g+round(h*.14);rect(x,base,w,y+h-base,tone[2][0]);for(let i=0;i<w*.2;i++){let u=x+r(w),v=base+3+r(max(1,y+h-base-3));rect(u,v,4+r(7),1,tone[2][1])}
 if(!night)for(let i=0;i<3;i++)alpha(.25,()=>rect(x+round(w*(.1+i*.3)),g-3+i*4+round(sin(t*1.7+i)*1),round(w*.2),1,'w'));
 for(let [a,b,c] of [[.08,.72,1],[.93,.8,1]])spr('saltbush',x+round(w*a),y+round(h*b),c,false,night?{m:'#5a7d86',l:'#3f6273',j:'#2c4863',w:'#8fb0b0',d:'#3a2f52'}:{});
 if(mood===1)for(let i=0;i<w*.55;i++){let u=x+r(w),v=base-4+r(y+h-base+2);rect(u,v,1,3,'#6fae5c');rect(u-1,v-1,3,2,['#ffe06a','#ffb0c8','#d9a5f2','#fff4d6'][i%4])}
};
cardScenes.desert=[
 // Sand runs down the slope in streaks, and the whole dune hums.
 (x,y,w,h)=>{tripScenes.desert(x,y,w,h);let t=calmOn()?.4:T,c=x+w*.46,top=y+h*.34,k=w*.5;dune(x,y,w,h,c,y+h,h*.66,k,['#fbdc98','#e0a561']);for(let i=0;i<16;i++){let q=(t*.3+i*.137)%1,u=.1+q*.52,v=y+h-h*.66*(.5+.5*cos(u/.8*3.1416))**1.25+2+i%4*5;rect(c+u*k,v,5,1,i%2?'#fff0c0':'#b97f48')}for(let j=0;j<3;j++){let q=(t*.3+j/3)%1;alpha(1-q,()=>{for(let a=-5;a<6;a++)rect(c+cos(a*.16-1.57)*(14+q*34),top+4+sin(a*.16-1.57)*(10+q*26),2,1,'w')})}},
 (x,y,w,h)=>{tripScenes.desert(x,y,w,h,2);oval(x+w*.44,y+h*.68+18,20,4,'#2b2a5a');spr('fennec',x+w*.44,y+h*.68,2);let q=sin((calmOn()?0:T)*2);for(let j=0;j<2;j++)alpha(.6+.3*q,()=>rect(x+w*(.72+j*.05),y+h*.84-j*2,4,1,'#d9c08a'))},
 (x,y,w,h)=>{tripScenes.desert(x,y,w,h);let t=calmOn()?0:T;for(let i=0;i<2;i++){let u=x+w*(.3+i*.4)+round(sin(t*.4)*3),v=y+h*(.66+i*.1);oval(u,v+15,17,3,'#c98f55');spr('claycamel',u,v,2,true,{r:'e',a:'f',j:'f'})}},
 (x,y,w,h)=>{tripScenes.desert(x,y,w,h);oval(x+w*.62,y+h*.56+29,11,3,'#c98f55');spr('saguaro',x+w*.62,y+h*.56,2);spr('cactus',x+w*.9,y+h*.86,1);juniperArt(x+w*.27,y+h-2)},
 (x,y,w,h)=>{tripScenes.desert(x,y,w,h,1);let t=calmOn()?0:T;for(let i=0;i<9;i++)spr('marigold',x+w*(.05+i*.115),y+h-7-i*7%3*6,1);for(let i=0;i<3;i++){let u=x+w*(.3+i*.2)+sin(t*.8+i*2)*8,v=y+h*(.5-i%2*.12)+cos(t*1.3+i)*4;rect(u,v,1,3,'k');rect(u-2,v-(sin(t*9+i)>0?1:0),2,3,'w');rect(u+1,v-(sin(t*9+i)>0?1:0),2,3,'w')}},
 // A tent, a small fire, and two jumpers.
 (x,y,w,h)=>{tripScenes.desert(x,y,w,h,2);let t=calmOn()?0:T,u=x+w*.72,v=y+h-10;for(let j=0;j<30;j++)rect(u-round(j*.75),v-30+j,round(j*1.5)+1,1,j%6<3?'#c9694e':'#b4543f');for(let j=0;j<20;j++)rect(u-round(j*.3),v-20+j,round(j*.6)+1,1,'#3a2440');let f=x+w*.42;for(let j=0;j<4;j++)alpha(.1,()=>oval(f,v,34-j*7,18-j*4,'#ffb45c'));rect(f-7,v+2,14,3,'c');rect(f-5,v+1,10,2,'d');for(let i=0;i<3;i++){let b=5+round(abs(sin(t*6+i*2))*5);rect(f-5+i*4,v-b,3,b+1,i===1?'y':'o')}juniperArt(x+w*.2,y+h-2)}
];
// ---- Somewhere new to go, once the rainforest is well known. It opens even while Juniper is away, or a keeper who always
// sends the next trip at once would never hear of it.
const DESERTNEED=2,desertReady=()=>tripsOpen()&&tripsTo('rain')>=DESERTNEED;
function desertNewsView(){
 let y=modalBox(349,'A new place to visit'),x=X-85,away=tripOut();frame(x,y,170,82,'a','n','j');clipTo(x+3,y+3,164,76,()=>{tripScenes.desert(x+3,y+3,164,76);juniperArt(X-58,y+78)});frame(X-28,y+10,108,46,'#fff3cfee','d','w');textBlock(away?'Rescue centres look after desert critters too. I could go next!':'Rescue centres look after desert critters too. Shall I go?',X+26,y+17,98,'b','center',10);
 helpRows(y+88,[['tripCactus','Pick a place','Tap a sign on the trip page to choose where I go.'],['dunesun','Hot days, cool nights','A desert lamp goes out at night. They are used to it.'],['aloe','Dry plants','Desert plants never need watering.'],['travelCrate','Four to meet','All of them were born in care.']]);
 textBlock('12 hours and '+TRIPPAY+' coins for each trip.',X,y+263,164,'j');if(away)btn('Lovely!',x,y+278,170,28,dismiss,'green','tripCactus');else btn('Plan a trip',x,y+278,170,28,()=>{tripTo='desert';show('fartrip')},'green','tripCactus');hits.at(-1).label=away?'Lovely!':'Plan a trip'
}
