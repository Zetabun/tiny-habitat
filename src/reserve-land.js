// The ground of the nature reserve: a valley four screens wide, and how each corner of it recovers.
// Everything here is measured in the valley's own pixels, from the gate on the left to the shore on the right.
const LANDW=800,landTop=()=>round(H*.31),landBase=()=>H-68,landY=v=>round(landTop()+(landBase()-landTop())*v),
landPath=x=>.58+sin(x/74)*.045+sin(x/31)*.012,
// Each corner: across, down, half its width, half its depth, and its name on the signpost. The ids are those of the notices.
corners={
 butterfly:[250,.24,46,.09,'Pollinator patch'],cricket:[228,.87,48,.08,'Long grass'],
 hedgehog:[378,.25,50,.1,'Hedgehog haven'],frog:[392,.87,64,.1,'Frog pond'],
 spider:[526,.24,46,.09,'The heath'],glow:[540,.88,44,.08,'Glow marsh'],
 lizard:[652,.27,46,.1,'Sandy bank'],shore:[732,.84,34,.1,'The shore']
},cornerIds=keys(corners),cornerOf=k=>notices.find(q=>q.id===k),cornerLevel=k=>k==='shore'?3:popLevel(cornerOf(k));
const turfInks=[[['#a9ad5e','#bdbf73','#8f9450'],['#8fbe54','#aad76b','#72a044'],['#84c758','#a9e077','#64a645']],
 [['#b0a75c','#c4ba70','#938a4c'],['#93b551','#aecb66','#779a43'],['#78ba50','#9dd569','#5b9a41']],
 [['#b39c58','#c7b06c','#957f48'],['#b3a550','#ccbf68','#92843f'],['#a8a74c','#c6c566','#868739']],
 [['#c9cfc9','#e4e9ea','#a9b2b2'],['#d6e0e4','#f3f8fa','#b4c3cb'],['#dbe7ea','#ffffff','#b8cad2']]];
const healthNow=()=>{let n=notices.reduce((a,q)=>a+popLevel(q),0);return n<4?0:n<12?1:2};
// Trees suit the season. In winter they stand bare.
function landTree(x,y,r,seed=0){let s=seasonOf();if(s===3)return bareTree(x,y,round(r*2.5),true);roundTree(x,y,r,s===2?[autumn,redleaf,leafy1][seed%3]:s===0&&seed%3===1?blossom:leafy1)}
function landTuft(x,y,h,ink,lean=0){for(let q=-2;q<3;q++)line(x+q,y,round(x+q*1.9+lean),y-h+abs(q)*2,ink)}
function bareGround(x,y,a,b,seed){let r=rng(seed);oval(x,y,a,b,'#7d5a3c');oval(x,y-1,a-1,b-1,'#a57f52');for(let i=0;i<a*.8;i++){let u=r(a*2)-a,v=r(b*2)-b;if((u/a)**2+(v/b)**2<.8)rect(x+u,y+v,2+r(3),1,r(2)?'#8c6743':'#c09a68')}}
// Behind everything: the far hills and the near ones. They move more slowly than the ground does.
function paintFarLand(w){
 let s=seasonOf(),y=landTop(),far=[['#a7d3b0','#bfe3bf'],['#93c7a4','#aedbb2'],['#cdb083','#e0c89b'],['#c3d3df','#e4edf3']][s],near=[['#7fb58a','#98c99a'],['#6aa878','#85bd88'],['#b98f52','#d1a967'],['#a9bccb','#d3dfe8']][s];
 hills(0,y-18,w,40,round(H*.05),46,0,far[0],far[1]);hills(0,y-6,w,30,round(H*.035),29,70,near[0],near[1]);
 for(let i=0;i<w/23;i++){let x=i*23+(i*7)%11;s===3?bareTree(x,y-3,13,true):s===2?roundTree(x,y-2,4+i%3,i%2?autumn:redleaf):i%3?roundTree(x,y-2,4+i%3,leafy1):pineTree(x,y-1,13+i%4)}
}
function paintLand(){
 let s=seasonOf(),top=landTop(),base=H-43,health=healthNow(),[g,lit,dim]=turfInks[s][health],r=rng(77),L=Object.fromEntries(cornerIds.map(k=>[k,cornerLevel(k)])),snow=s===3;
 rect(0,top,LANDW,base-top,g);for(let x=0;x<LANDW;x+=7)oval(x+r(5),top+1,5,2+r(3),g);
 for(let i=0;i<LANDW*2.6;i++)rect(r(LANDW),top+2+r(base-top),1+r(4),1,r(2)?lit:dim);
 // A hedge at the back that thickens as the whole place recovers.
 for(let i=0;i<LANDW/19;i++){let x=i*19+r(8);if(x<150&&x>50||x>690||r(6)>health*2+1)continue;landTree(x,top+5+r(5),6+r(4)+health,i)}
 // The path, with worn edges.
 for(let x=0;x<LANDW-52;x++){let v=landY(landPath(x));rect(x,v-6,1,13,snow?'#b7a98c':'#b9994f');rect(x,v-5,1,11,snow?'#d8cdb4':'#dcc27e');if(r(5)===0)rect(x,v-4+r(9),2,1,r(2)?'#c4a763':'#ecd79b');if(r(7)===0)rect(x,v-7+r(2)*13,2,2,g)}
 for(let k of cornerIds)paintCorner(k,L[k],s);
 for(let i=0;i<LANDW/(health===2?13:health?22:44);i++){let x=r(LANDW-90),v=.14+r(84)/100,y=landY(v);if(abs(v-landPath(x))<.09||cornerIds.some(k=>{let [a,b,w,h]=corners[k];return abs(a-x)<w+6&&(v<b?b-v<h+(b<.5?.16:.06):v-b<h+.06)}))continue;if(r(3))landTuft(x,y,5+r(5),snow?'#a8946a':['#4f8f42','#6aa84b','#3f7a45'][r(3)]);else if(s<2)bloom(x,y-2,['w','g','I','i'][r(4)]);else if(!snow)spr('leaves',x,y)}
 paintGate();paintHut()
}
function paintCorner(k,n,s){
 let [x,v,a,b]=corners[k],y=landY(v),d=round((landBase()-landTop())*b),r=rng(x),snow=s===3;
 if(!n){bareGround(x,y,a-4,d,x);for(let i=0;i<3;i++)spr('twigs',x-a+18+i*round(a*.8),y-2+i%2*5);return}
 if(k==='butterfly'){
  oval(x,y,a,d+2,snow?'#cdd9d6':'#5d9a45');let list=[];for(let i=0;i<n*19;i++){let u=r(a*2)-a,w=r(d*2)-d;if((u/a)**2+(w/d)**2<1)list.push([x+u,y+w,r(5)])}
  for(let [u,w,c] of list.sort((p,q)=>p[1]-q[1])){rect(u,w-5,1,6,s>1?'#8a7b52':'j');if(s===3)dot(u,w-6,'#6b5a2c');else if(s===2&&c%2)rect(u-1,w-7,2,2,'#9c7b3f');else bloom(u,w-6,['w','#ff9fb0','#ffd674','#d9a6ee','#8fb7f0'][c])}
  if(n>2)for(let u of [x-a+4,x+a-5])for(let j=0;j<3;j++){line(u,y+2,u-5+j*5,y-15-j%2*4,s>1?'#8a7b52':'j');if(s<3)for(let q=0;q<4;q++)rect(u-6+j*5,y-20-j%2*4+q*2,3,1,q%2?'I':'J')}}
 if(k==='cricket'){
  let tones=[['#3f7a45','#5f9f47','#9ccc5a'],['#4b8a42','#7eb84e','#c6d465'],['#8a7a35','#b9a04a','#e3c968'],['#9a8a63','#b9aa80','#e8e2cc']][s];
  for(let i=0;i<n*26;i++){let u=r(a*2)-a,w=round((i/(n*26)*2-1)*d);if((u/a)**2+(w/(d+2))**2<1.1){let h=9+r(6+n*3);line(x+u,y+w,x+u+r(7)-3,y+w-h,tones[r(3)]);if(s===1&&!r(4))rect(x+u-1,y+w-h-1,2,3,'#d9c06a')}}}
 if(k==='hedgehog'){
  let list=[[-42,-3,10],[40,-4,11],[-14,-8,9],[18,-9,10],[2,-4,8]].slice(0,n+2);for(let [u,w,z] of list)landTree(x+u,y+w-d+6,z+n,u+60);
  for(let i=0;i<14+n*16;i++)rect(x+r(a*2)-a,y-3+r(d+8),3,2,snow?['#e4ecef','#8a4a30','#ffffff'][i%3]:['#c9672f','#eb9a3e','#8a4a30'][i%3]);spr('log',x+14,y+5,2);
  if(n>1)grove(x-26,y+7,9,90,snow?['#7c8f92','#a3b5b9','#c6d5d9','#e9f1f3','#ffffff']:undefined);if(n>2){grove(x+44,y+9,10,91,snow?['#7c8f92','#a3b5b9','#c6d5d9','#e9f1f3','#ffffff']:undefined);if(s===2)spr('shroom',x-6,y+10)}}
 if(k==='frog'){
  let rx=a-14+n*5,ry=d-3+n;oval(x,y+1,rx+4,ry+3,snow?'#a8b6b4':'#b59b5f');oval(x,y,rx+1,ry+1,'#235f80');oval(x,y,rx-1,ry-1,'#2d7c9f');oval(x-4,y-2,rx-9,ry-5,'#48a7c6');oval(x-8,y-3,rx-26,max(2,ry-10),'#62bdd6');
  if(n>1)for(let u of [-rx+1,-rx+9,rx-6,rx+1])rushes(x+u,y+(abs(u)>rx-4?2:-ry+6),x+u,.9);if(snow){for(let [u,w,z] of [[-rx+15,-4,14],[rx-20,5,17],[4,ry-5,15]]){oval(x+u,y+w,z,4,'#cfe3ec');oval(x+u-1,y+w-1,z-2,2,'w')}}
  else if(n>1)for(let [u,w] of [[-22,5],[20,-4],[34,5]].slice(0,n)){oval(x+u,y+w,6,2,'#2f7040');oval(x+u,y+w-1,5,2,'#4f9f4a');if(n>2&&s<2)bloom(x+u+1,y+w-3,u<0?'E':'w')}}
 if(k==='spider'){
  oval(x,y,a,d,snow?'#c3cdd0':'#5d7443');let bell=s===2||s===1?['#9a62b0','#d9a0dc','#b47ec6']:snow?['#7c6a72','#9a868c','#eef3f5']:['#6d7f4b','#86985a','#9a7fa5'];
  for(let i=0;i<22+n*26;i++){let u=r(a*2)-a,w=r(d*2)-d;if((u/a)**2+(w/d)**2<1){rect(x+u,y+w-3,3,2,bell[i%3]);rect(x+u+1,y+w-1,1,2,'#4b5b3a')}}
  for(let i=0;i<n;i++)pineTree(x-36+i*36,y-d+2,20+i%2*6,snow?['#3b5a5c','#5f8482','#dfeaee']:undefined);if(n>1)spr('branch',x+30,y+1,2)}
 if(k==='glow'){
  oval(x,y,a,d,snow?'#b9c6c6':'#3f6b4b');for(let i=0;i<4+n*2;i++){let u=r(a*2-16)-a+8,w=r(d*2-6)-d+3;oval(x+u,y+w,8,3,'#2d6c7f');oval(x+u,y+w-1,6,2,snow?'#d3e6ec':'#4a98a6')}
  for(let i=0;i<n*6;i++)landTuft(x+r(a*2)-a,y+r(d*2)-d,9+r(9),snow?'#a8946a':['#327446','#4f8f42','#8fae4e'][i%3]);if(n>1)for(let i=0;i<n;i++)spr('shroom',x-30+i*28,y+3-i%2*6)}
 if(k==='lizard'){
  oval(x,y+3,a,d+1,'#b9994f');oval(x,y,a-1,d,'#ecd08c');oval(x-6,y-3,a-14,d-6,'#f7e3a9');for(let i=0;i<30;i++)rect(x+r(a*2-16)-a+8,y+r(d*2-8)-d+4,2,1,'#d9b96f');
  for(let i=0;i<n*2;i++){let u=-a+14+i*16,w=i%2?d-6:-d+6;oval(x+u,y+w+1,7,5,'#55516a');oval(x+u-1,y+w,6,4,'#8d879c');oval(x+u-2,y+w-1,4,2,snow?'w':'#b5b1c0')}
  if(n>1)for(let i=0;i<12;i++)rect(x-a+4+i*7,y-d-1-i%3,4,3,snow?'#9a868c':['#b99ad0','#8a6fa8','#d9b6e2'][i%3])}
 if(k==='shore'){
  let bot=H-43,sand=['#e3c98a','#f4e1b0','#c9a867'];for(let q=landY(.44);q<bot;q++){let f=(q-landY(.44))/(bot-landY(.44)),l=round(LANDW-64-Math.sqrt(f)*62+sin(q/9)*3);rect(l,q,LANDW-l,1,sand[0]);rect(l,q,2,1,sand[2])}
  for(let i=0;i<110;i++){let w=landY(.5)+r(bot-landY(.5));rect(LANDW-90+r(90),w,2,1,i%2?sand[1]:sand[2])}
  for(let q=landY(.2);q<bot;q++)rect(seaEdge(q),q,LANDW-seaEdge(q),1,q%7<3?'#3f9cba':'#4aa9c6');for(let q=landY(.2);q<bot;q++){rect(seaEdge(q)-3,q,3,1,sand[2]);rect(seaEdge(q),q,3,1,'#bfeaf0')}
  oval(x,y+1,a-4,d+1,'#55516a');oval(x,y,a-6,d-1,'#2d7c9f');oval(x-2,y-1,a-11,d-4,'#4fb0c9');for(let [u,w] of [[-a+4,0],[-a+12,-d+1],[-4,-d-1],[a-14,-d+2],[a-5,1],[6,d]]){oval(x+u,y+w+1,7,5,'#55516a');oval(x+u-1,y+w,6,4,'#8d879c');oval(x+u-2,y+w-1,3,2,'#b5b1c0')}}
}
// Where the sea meets the sand, further along towards the front.
const seaEdge=y=>LANDW-round(14+clamp((y-landY(.2))/(H-43-landY(.2)),0,1)*17+sin(y/13)*3);
function paintGate(){
 // A clipped hedge runs along this side, with the way in where the path goes through it.
 let y=landY(landPath(20)),s=seasonOf(),[dark,mid,light]=[['#2c6a48','#3f8a55','#6db163'],['#25603f','#37804c','#5da35a'],['#5b6a3a','#8a7a3c','#c08a45'],['#5d6b70','#dfe9ee','#ffffff']][s];
 // The whole edge first and then the leaves, so it is one hedge and not a pile of bushes.
 let hedge=(a,b)=>{let all=[];for(let v=a;v<b;v+=8)all.push([v,11+v*7%4]);for(let [v,w] of all)oval(5,v,w+1,8,'k');for(let [v,w] of all)oval(5,v,w,7,dark);for(let [v,w] of all){oval(4,v-2,w-3,4,mid);rect(2+v%4,v-5,4,1,light);rect(8+v%3,v-3,2,1,light);rect(3+v*3%7,v+1,3,1,dark);if(s<2&&v%3===0)rect(9+v%4,v-1,2,2,s?'w':'E')}};
 hedge(landTop()+6,y-16);
 let post=v=>{oval(19,v+1,7,2,'#24152f44');rect(15,v-25,8,26,'k');rect(16,v-24,6,24,'d');rect(16,v-24,2,24,'e');rect(21,v-24,1,24,'c');rect(13,v-28,12,4,'k');rect(14,v-27,10,2,s===3?'w':'e')};
 post(y-13);
 // A small sign hangs from the far post.
 rect(23,y-34,24,3,'k');rect(23,y-33,23,1,'e');for(let q of [28,41])rect(q,y-31,1,3,'k');box(25,y-28,20,15,'k');rect(26,y-27,18,13,'f');rect(26,y-15,18,1,'e');spr('leaf',35,y-26,1);
 hedge(y+19,H-38);post(y+17)
}
// The warden's hut, with a board for the notices beside it.
function paintHut(){
 let x=96,y=landY(.34),s=seasonOf();oval(x,y+1,31,5,'#24152f44');
 box(x-25,y-29,50,30,'k');rect(x-24,y-28,48,28,'#6b8f5a');for(let i=0;i<8;i++)rect(x-24+i*6,y-28,1,28,'#557548');rect(x-24,y-28,48,2,'#88ad72');
 for(let j=0;j<14;j++){let w=33-round(j*1.35);rect(x-w,y-30-j,w*2,1,j%4===3?'#5f332d':s===3&&j>3?j%2?'#e9f1f5':'w':'c')}rect(x-33,y-30,66,2,'k');
 box(x-19,y-22,15,12,'k');rect(x-18,y-21,13,10,'h');rect(x-12,y-21,1,10,'c');rect(x-18,y-16,13,1,'c');rect(x-20,y-10,17,2,'d');
 rect(x+4,y-21,13,21,'k');rect(x+5,y-20,11,20,'d');rect(x+5,y-20,2,20,'e');dot(x+14,y-10,'g');
 rect(x+12,y-52,7,10,'k');rect(x+13,y-51,5,9,'C');
 let b=x+48,v=y+4;for(let u of [b-15,b+13]){rect(u,v-26,4,28,'k');rect(u+1,v-25,2,26,'d')}box(b-19,v-32,38,22,'k');rect(b-18,v-31,36,20,'e');rect(b-16,v-29,32,16,'f');
 for(let [q,w,c] of [[-14,-27,'w'],[-4,-28,'h'],[6,-26,'w'],[-12,-19,'h'],[1,-19,'E']]){rect(b+q,v+w,7,6,c);rect(b+q+3,v+w,1,1,'r');rect(b+q+1,v+w+3,5,1,'C')}rect(b-21,v-35,42,4,'k');rect(b-20,v-34,40,2,s===3?'w':'c')
}
