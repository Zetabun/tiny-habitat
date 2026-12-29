// The shop counter, its window and decor.
// What drifts through the air outside: petals, dandelion seeds, leaves or snow.
function drift(x,y,w,h,n=12,s=seasonOf()){
 if(w<4||h<4)return;
 for(let i=0;i<n;i++){
 let f=i*.618%1,v=y+(i*37+T*[7,3,9,8+i%3*4][s])%h,u=x+((f*w+sin(T*[.9,.6,1.3,.7][s]+i*2)*[7,9,10,4][s]+T*[3,5,4,1.5][s])%w+w)%w;
 if(s===3){rect(u,v,i%4?1:2,i%4?1:2,'w')}
 else if(s===1){alpha(.7,()=>{rect(u-1,v,3,1,'w');dot(u,v-1,'w');dot(u,v+1,'c')})}
 else if(s===0){rect(u,v,2,1,i%3?'#ffc3d2':'w');if(sin(T*3+i)>0)dot(u+1,v+1,'#e795b4')}
 else{let c=['#df7f32','#d25f42','#f3cf55','#b54f2b'][i%4];rect(u,v,sin(T*3+i)>0?3:2,2,c);dot(u+(sin(T*3+i)>0?3:-1),v+1,'#85502b')}
 }
}
function bunting(y,n=11){for(let i=0;i<n;i++){let x=X-7*(n-1)+i*14,v=y+3+round(8*sin(i*Math.PI/(n-1)));line(x-7,v,x+7,v,'k');for(let j=0;j<9;j++)rect(x-6+j*.65,v+j,13-j*1.4,1,['r','g','t','w'][i%4])}}
// ---- The counter. Everything here is drawn at one pixel per pixel, back to front.
// Bands of sky meet in a checkerboard, so the colours blend without soft edges.
const skies={Day:['#45b4d8','#5cc8e2','#83dcec','#aeeaf0','#dcf6e6'],Dusk:['#5b4a86','#a75a80','#e57f6d','#f7ac59','#ffdc8c'],Night:['#12183f','#1a2452','#243564','#314a77','#416389'],Rain:['#566c80','#657d8f','#768f9d','#8aa3ab','#a3b9b9']};
skies.Cloud=['#6f93a8','#88a9b8','#a1bfc8','#b9d1d3','#d3e1dc'];
skies.Dawn=['#7b76ad','#c0849f','#f2a08f','#ffc48f','#ffe7ad'];
function skyBands(x,y,w,h,name){
 let a=skies[name],b=h/a.length;
 a.forEach((c,i)=>{rect(x,y+floor(i*b),w,Math.ceil(b)+1,c)});
 for(let i=1;i<a.length;i++)for(let j=0;j<3;j++)for(let u=j%2;u<w;u+=j===1?2:4)rect(x+u,y+floor(i*b)+[-2,-1,1][j],1,1,j===2?a[i-1]:a[i])
}
function cloud(x,y,s,lit,shade){
 oval(x,y,9*s,3*s,shade);oval(x-4*s,y-2*s,5*s,3*s,shade);oval(x+3*s,y-3*s,6*s,4*s,shade);
 oval(x,y-1,8*s,2*s,lit);oval(x-4*s,y-3*s,4*s,2*s,lit);oval(x+3*s,y-4*s,5*s,3*s,lit)
}
function hills(x,y,w,h,amp,step,off,c,edge){for(let i=0;i<w;i++){let v=round(amp*(sin((i+off)/step)*.6+sin((i+off)/step*2.3+1)*.25));rect(x+i,y-v,1,h+v,c);rect(x+i,y-v,1,1,edge)}}
function fir(x,y,s,c,hi){if(dye>=0&&dyeAs==='land')return foliage('fir',()=>fir(x,y,s,c,hi));for(let i=0;i<3;i++)for(let j=0;j<s;j++){let q=floor(j*(.55+i*.16));rect(x-q,y-s*2.2+i*s*.6+j,2*q+1,1,c);rect(x-q,y-s*2.2+i*s*.6+j,max(1,q),1,hi)}rect(x,y-1,1,2,'b')}
function gardenView(l,y,w,h,kind=weatherAt(),phase=clockPhase(),season=seasonOf()){
 if(dye<0&&season!==1)return inSeason(()=>gardenView(l,y,w,h,kind,phase,season),season);
 let night=phase==='Night',rain=kind==='rain',windy=kind==='wind',grey=rain||kind==='cloud',dim=night||rain;
 skyBands(l,y,w,h*.78,grey&&!night?rain?'Rain':'Cloud':phase);
 if(night&&!grey)for(let i=0;i<22;i++)if(sin(T*1.5+i*2)>-.6)dot(l+(i*37+9)%w,y+4+i*23%round(h*.5),i%4?'#c9d4ff':'w');
 if(!grey){let u=l+w-30,v=y+(phase==='Day'?26:34);alpha(.22,()=>oval(u,v,15,15,night?'#c9d4ff':'h'));oval(u,v,10,10,night?'#dfe6ff':'g');oval(u-1,v-1,8,8,night?'w':'h');if(night){oval(u+4,v-3,8,8,skies.Night[1]);}}
 for(let j=0;j<(grey?6:3);j++){let u=l+(T*(windy?9+j*3:1.2+j*.6)+(grey?37:61)*j+20)%(w+50)-25;cloud(u,y+(grey?11:17)+j%3*12,grey?1.6:j===1?1:1.25,night?'#46548a':rain?'#b9c8c8':grey?'#e6eeec':phase==='Day'?'w':'#ffe3c4',night?'#333f6e':rain?'#8fa3a8':grey?'#b7cacd':phase==='Day'?'#cdeef0':'#f0a58c')}
 if(phase==='Day'&&!grey)for(let i=0;i<3;i++){let u=l+(T*5+i*13)%(w+90)-20,v=y+46+i*5+round(sin(T+i)*2),f=sin(T*7+i)>0?1:0;for(let d of [-1,1]){rect(u+d*2-(d<0?1:0),v-f,2,1,'z');dot(u+d,v-f+1,'z');dot(u+d*4,v+f-1,'z')}dot(u,v+1,'z')}
 let g=y+h;
 hills(l,g-h*.34,w,h*.34,9,19,10,dim?'#4d7f8a':'#86c9b4',dim?'#628f97':'#a9dcc0');
 hills(l,g-h*.25,w,h*.25,7,13,70,dim?'#35686a':'#57a882',dim?'#447a78':'#7cc392');
 for(let i=0;i<9;i++){let u=l+6+i*15+i*i%5;fir(u,g-round(h*.24)-round(4*sin((u-l+70)/13)),3+i%2,dim?'#24504f':'#2f7d63',dim?'#2f605c':'#4b9a70')}
 // The garden: a path to the door, beds in rows and a fence.
 let m=g-round(h*.18);rect(l,m,w,g-m,dim?'#2f6048':'#5fa04a');for(let i=0;i<w;i+=2)rect(l+i,m-(i*7%3),1,2,dim?'#3d7355':'#86c653');
 for(let j=0;j<g-m;j++){let q=3+floor(j*.7);rect(l+w/2-q+round(4*sin(j/5)),m+j,2*q,1,j%4?dim?'#7d6a55':'#dcb77c':dim?'#6b5a4a':'#c79f66')}
 for(let d of [-1,1])for(let i=0;i<4;i++){let u=l+w/2+d*(19+i*12);for(let j=0;j<2;j++){oval(u+j*3*d,m+5+j*6,4,2,dim?'#224a3a':'#2f7d46');if(season===3)rect(u+j*3*d,m+3+j*6,2,2,'r');else bloom(u+j*3*d,m+3+j*6,[[['i','w','g'],['r','h','i']],[['i','w','g'],['r','h','i']],[['o','g','r'],['e','r','g']]][season][j][i%3])}}
 for(let i=2;i<w;i+=9)if(abs(i-w/2)>12){rect(l+i,g-9,3,9,dim?'C':'w');rect(l+i+2,g-9,1,9,dim?'B':'D');dot(l+i+1,g-10,dim?'C':'w')}
 for(let d of [0,1])rect(l+d*(w/2+13),g-6,w/2-13,1,dim?'B':'D');
 if(night){alpha(.32,()=>rect(l,y+h*.5,w,h*.5,'#1b1d4d'));if(!rain&&!windy&&season<2)for(let i=0;i<6;i++)if(sin(T*2+i*1.7)>.1){let u=l+(i*29+round(6*sin(T*.6+i)))%w,v=g-12-i*5%17;alpha(.35,()=>oval(u,v,2,2,'y'));dot(u,v,'w')}}
 else if(phase==='Day'&&kind==='sun'&&season<2){let u=l+w*.3+round(24*sin(T*.45)),v=g-20+round(5*sin(T*1.3)),f=sin(T*11)>0;rect(u-(f?3:1),v,f?3:1,3,'o');rect(u+1,v,f?3:1,3,'o');rect(u,v,1,4,'k')}
 if(rain)for(let j=0;j<w*h/190;j++){let u=l+(j*j*3+j*47)%w,v=y+(j*29+T*(84+j%5*7))%h;line(u,v,u-2,v+5,night?'#6f8fc0':'x')}
 if(windy){gusts(l,y,w,h*.7);blownLeaves(l,y+h*.25,w,round(h*.7),10,season)}
 if(!rain&&season!==1)drift(l,y,w,h-3,season===3?kind==='cloud'?34:windy?20:0:windy?0:5,season)
}
function roomWindow(y,h){
 let a=swatches[pick(0)],l=X-58,w=116;
 rect(l-6,y-2,w+12,h+4,'k');rect(l-5,y-1,w+10,h+2,a[1]);rect(l-5,y-1,w+10,1,a[2]);rect(l-5,y-1,1,h+2,a[2]);rect(l+w+2,y,3,h+1,a[0]);rect(l-1,y+3,w+2,h-3,'k');
 ctx.save();ctx.beginPath();ctx.rect(l,y+4,w,h-5);ctx.clip();
 gardenView(l,y+4,w,h-5);
 alpha(.14,()=>{for(let j=0;j<h;j++){rect(l+14+floor(j*.5),y+j,9,1,'w');rect(l+28+floor(j*.5),y+j,3,1,'w');rect(l+82+floor(j*.5),y+j,6,1,'w')}});
 let bar=(x,v,p,q)=>{rect(x-1,v-1,p+2,q+2,'k');rect(x,v,p,q,a[1]);rect(x,v,p>q?p:1,p>q?1:q,a[2])};
 for(let d of [-1,1])bar(X+d*31-1,y,3,h);bar(l,y+31,w,3);
 ctx.restore();
 // A deep sill, with the awning above.
 rect(l-10,y+h-1,w+20,8,'k');rect(l-9,y+h,w+18,5,a[1]);rect(l-9,y+h,w+18,2,a[2]);rect(l-9,y+h+4,w+18,1,a[0]);alpha(.25,()=>rect(l-6,y+h+7,w+12,3,'k'));
 if(fitted('ivy'))for(let d of [-1,1]){vine(X+60*d,y+6,50,5);vine(X+54*d,y+6,36,6)}
 if(fitted('bunting'))bunting(y+9,9);
 if(fitted('lamp'))for(let d of [-1,1]){let x=X+44*d,v=y+29;rect(x,y+8,1,14,'k');alpha(.19,()=>oval(x,v,17,18,'f'));oval(x,v,9,12,'b');oval(x,v,8,10,'o');oval(x,v,6,9,'g');for(let j=-2;j<3;j++)rect(x-7,v+4*j,15,1,'e')}
 if(fitted('lily'))for(let j=0;j<3;j++){let u=X+34+j*10;rect(u-3,y+h-6,7,7,'k');rect(u-2,y+h-5,5,5,'d');spr('lily',u,y+h-11+round(sin(T+j)))}
 if(fitted('goldmoon'))goldenMoon(X-15,y+round(h*.42));
 awning(l-8,y-6,w+16)
}
function goldenMoon(x,y){
 let q=round(sin(T*.9)*1.5);line(x,y-38,x+q,y-9,'k');x+=q;
 alpha(.2+.05*sin(T*1.8),()=>{oval(x,y,19,18,'g');oval(x,y,14,13,'h')});
 for(let j=-11;j<12;j++){let w=round(Math.sqrt(121-j*j)),c=Math.sqrt(max(0,72-(j+1)**2)),e=c?round(4-c):99;
 // A crescent open to the right, with a dark edge all round.
 let to=c?min(w,e):w;rect(x-w-1,y+j,to+w+3,1,'k');rect(x-w,y+j,to+w+1,1,j>5?'f':'g');if(j<4)rect(x-w+1,y+j,max(1,min(3,to+w-1)),1,'h')}
 rect(x-1,y-12,3,1,'k');rect(x-2,y+12,5,1,'k');
 let v=y+1+round(sin(T*1.4)),u=x+5;line(u,y-8,u,v-4,'e');spr('star',u,v);for(let i=0;i<3;i++)if(sin(T*2+i*2)>.4)dot(x+[13,-15,9][i],y+[-9,4,12][i],'w')
}
function awning(x,y,w){
 let a=swatches[pick(5)],n=round(w/12),s=w/n;
 rect(x-1,y-1,w+2,4,'k');
 for(let i=0;i<n;i++){let u=round(x+i*s),q=round(x+(i+1)*s)-u,c=i%2?'h':a[7],hi=i%2?'w':a[8],lo=i%2?'D':a[7];
 rect(u-1,y+2,q+2,10,'k');rect(u+1,y+11,q-2,3,'k');rect(u,y,q,10,c);rect(u,y,q,3,hi);rect(u+1,y+10,q-2,2,lo);rect(u+q-1,y+3,1,7,i%2?'D':'a')}
 alpha(.22,()=>rect(x+2,y+14,w-4,3,'k'))
}
function potPlant(x,y,k){
 rect(x-5,y-8,11,8,'k');rect(x-4,y-7,9,6,'d');rect(x-4,y-7,3,6,'e');rect(x+3,y-7,2,6,'c');rect(x-6,y-10,13,4,'k');rect(x-5,y-9,11,2,'e');rect(x-5,y-9,11,1,'f');
 if(k){for(let [u,v] of [[-4,-12],[4,-12],[0,-14],[-2,-10],[3,-10]]){oval(x+u,y+v,3,2,'a');oval(x+u,y+v-1,2,1,'l');dot(x+u-1,y+v-1,'m')}bloom(x-3,y-15,'i');bloom(x+4,y-14,'w')}
 else{rect(x-2,y-13,5,4,'a');rect(x-1,y-13,3,3,'j');for(let [d,n] of [[-1,8],[1,8],[-1,4],[1,4]]){for(let i=0;i<n;i++){let v=y-11-round(sin((i+1)/n*2.2)*n*.8);rect(x+d*i,v,2,2,'a');rect(x+d*i,v-1,2,1,i%2?'l':'j');if(i%3===1)dot(x+d*i,v-2,'m')}}}
}
// Little shelves either side of the window. The goods change from shelf to shelf.
function wallShelf(x,y,n){
 let a=swatches[pick(0)];
 [()=>{jar(x-7,y,'l',16);jar(x+8,y,'f',14)},
 ()=>{potPlant(x-7,y);rect(x+3,y-15,4,15,'k');rect(x+4,y-14,2,13,'r');rect(x+7,y-13,4,13,'k');rect(x+8,y-12,2,11,'s');rect(x+11,y-16,4,16,'k');rect(x+12,y-15,2,14,'g')},
 ()=>{jar(x+8,y,'i',15);oval(x-6,y-4,6,4,'k');oval(x-6,y-5,5,3,'B');rect(x-9,y-6,3,1,'C');bloom(x-6,y-9,'w');rect(x-6,y-8,1,2,'j')},
 ()=>{for(let i=0;i<3;i++){let u=x-13+i*9;rect(u,y-13,8,13,'k');rect(u+1,y-12,6,11,['g','u','i'][i]);rect(u+1,y-12,6,2,'w');spr('leaf',u+4,y-6)}},
 ()=>{jar(x-7,y,'q',15);potPlant(x+7,y,1)},
 ()=>{rect(x-13,y-9,12,9,'k');rect(x-12,y-8,10,7,'d');rect(x-12,y-8,10,1,'f');rect(x-12,y-5,10,1,'c');oval(x-9,y-9,2,2,'r');oval(x-5,y-9,2,2,'m');jar(x+8,y,'y',17)}][n%6]();
 rect(x-16,y,32,5,'k');rect(x-15,y,30,3,a[1]);rect(x-15,y,30,1,a[2]);for(let d of [-1,1]){rect(x+d*10-1,y+4,3,4,'k');rect(x+d*10,y+4,1,3,a[0])}
}
function coinJar(x,y){
 oval(x,y,18,3,'#24152f66');
 box(x-16,y-37,32,38,'k',5);box(x-15,y-36,30,36,'u',4);box(x-14,y-35,28,34,'t',4);rect(x-12,y-34,24,5,'#2c7a73');
 for(let i=0;i<min(12,Math.ceil(state.coins/16));i++){let u=x-8+i%3*8,v=y-5-floor(i/3)*7;spr('coin',u,v)}
 rect(x-13,y-31,2,20,'w');rect(x-13,y-9,2,3,'w');rect(x+12,y-28,1,22,'u');alpha(.35,()=>rect(x-9,y-33,3,30,'w'));
 box(x-14,y-42,28,8,'k',2);rect(x-13,y-41,26,5,'d');rect(x-13,y-41,26,2,'f');rect(x-13,y-37,26,1,'c');for(let i=0;i<6;i++)rect(x-11+i*4,y-39,1,2,'c')
}
// The shopkeeper behind a worktop, from the hat down. Whatever they lean on is drawn next, then keeperArms on top of it.
// waveAt is when they last waved. They wave when you arrive, when you pick them and after you help someone.
let waveAt=-99,cheered=false;
const waving=()=>T-waveAt<1.5;
function plate(id,l,y,flip=false){
 let rows=sprites[id],w=rows[0].length;l=round(l);y=round(y);
 rows.forEach((row,j)=>{for(let i=0;i<w;){let c=row[i],n=i+1;while(row[n]===c)n++;if(c!=='.')rect(flip?l+w-n:l+i,y+j,n-i,1,c);i=n}})
}
function keeperBust(x,y,man,wave=waving()){
 let id=man?'bigKeeperMan':'bigMabel',nod=sin(T*1.7)>.2?1:0,breath=sin(T*1.7-.6)>.2?1:0,v=y+nod,at=T%4.6,shut=at<.16||at>.36&&at<.48&&floor(T/4.6)%3===1,half=!shut&&at<.22;
 plate(id+'Body',x-28,y+44+breath);drawing(id,x,v+27);
 for(let u of man?[19,32]:[20,32]){
 let l=x-28+u,t=v+(man?33:31);
 // Lids are skin, exactly over the eyes, with a lash line where they close.
 if(wave){rect(l,t,5,7,'p');rect(l+1,t+1,3,1,'k');rect(l,t+2,1,2,'k');rect(l+4,t+2,1,2,'k')}
 else if(shut){rect(l,t,5,7,'p');rect(l,t+4,1,1,'k');rect(l+4,t+4,1,1,'k');rect(l+1,t+5,3,1,'k')}
 else if(half){rect(l,t,5,3,'p');rect(l,t+3,5,1,'k')}
 else if(sin(T*.55)>.72){rect(l+1,t+1,2,2,'k');rect(l+2,t+1,2,1,'w');rect(l+3,t+2,1,1,'w')}
 }
}
function keeperArms(x,y,wave=waving()){
 plate('keeperArm',x-25,y+63);
 if(wave)plate('keeperWave'+floor((T-waveAt)*6)%2,x+13,y+31);else plate('keeperArm',x,y+63,true)
}
// Seen from the front: a sunlit worktop, a thick edge and a painted front with panels.
function counterTop(y){
 let a=swatches[pick(0)],r=rng(753);
 rect(X-95,y-1,190,24,'k');rect(X-94,y,188,14,'e');rect(X-94,y,188,2,'f');rect(X-94,y+13,188,1,'d');
 for(let i=0;i<26;i++){let u=X-92+r(170),v=y+3+r(9);rect(u,v,6+r(16),1,r(3)?'d':'f')}
 for(let u of [X-52,X+7,X+61])rect(u,y+2,1,11,'d');
 rect(X-95,y+14,190,7,a[1]);rect(X-95,y+14,190,1,a[2]);rect(X-95,y+19,190,2,a[0]);
}
function counterFront(y,bottom){
 let a=swatches[pick(5)];rect(X-93,y,186,bottom-y,'k');rect(X-92,y,184,bottom-y-1,a[7]);alpha(.42,()=>rect(X-92,y,184,bottom-y-1,'#1c2440'));
 for(let i=0;i<184;i+=8){alpha(.35,()=>rect(X-92+i,y,1,bottom-y,'k'));alpha(.16,()=>rect(X-91+i,y,1,bottom-y,'w'))}
 alpha(.4,()=>rect(X-92,y,184,4,'k'));rect(X-93,bottom-6,186,6,'k');rect(X-92,bottom-5,184,4,swatches[pick(0)][0]);rect(X-92,bottom-5,184,1,swatches[pick(0)][2])
}
// Tall screens have room for an open shelf below the drawers.
function cubby(x,y,w,h){
 let a=swatches[pick(0)],b=y+h-3;rect(x-1,y-1,w+2,h+2,'k');rect(x,y,w,h,'#2b1a26');rect(x,y,w,2,'#1d111b');rect(x,b,w,3,a[1]);rect(x,b,w,1,a[2]);
 for(let i=1;i<3;i++){let u=x+round(i*w/3);rect(u-2,y,5,h,'k');rect(u-1,y,3,h,a[1]);rect(u-1,y,1,h,a[2])}
 let t=min(14,h-5),m=i=>x+round((i+.5)*w/3);
 for(let i=0;i<4;i++){let u=m(0)-21+i*11,q=t-2;rect(u-1,b-q,10,q,'k');for(let j=0;j<2;j++){rect(u+j,b-q+1+j*floor(q/2),8-2*j,floor(q/2),'d');rect(u+j,b-q+1+j*floor(q/2),8-2*j,1,'f');rect(u+j,b-q+1+j*floor(q/2),2,floor(q/2),'e')}}
 let u=m(1);box(u-17,b-t+3,35,t-3,'k',2);box(u-16,b-t+4,33,t-4,'#c98f4e',2);for(let i=0;i<8;i++)for(let j=0;j<t-5;j+=3)rect(u-15+i*4+(j%2),b-t+5+j,2,1,'#8d5c33');rect(u-17,b-t+3,35,2,'g');for(let i=0;i<4;i++){oval(u-11+i*7,b-t+1,3,2,'k');oval(u-11+i*7,b-t+1,2,1,['r','m','g','i'][i])}
 for(let i=0;i<3;i++){let v=b-4*(i+1),c=['s','i','m'][i];if(v<y+2)break;rect(m(2)-19,v,20,4,'k');rect(m(2)-18,v+(i?1:0),18,3,c);rect(m(2)-18,v+(i?1:0),18,1,'w')}
 let p=m(2)+12;rect(p-6,b-t+3,13,t-3,'k');rect(p-5,b-t+4,10,t-5,'t');rect(p-5,b-t+4,3,t-5,'u');rect(p+6,b-t+4,5,2,'B');rect(p+10,b-t+2,2,4,'B');rect(p-4,b-t+1,7,2,'B')
}
// A drawer left a little open, with some of what is inside.
function drawer(x,y,w,label,goods,fn,shut){
 let brass=fitted('gold');
 rect(x-1,y-1,w+2,39,'k');rect(x,y,w,9,'#2b1a26');goods(x+w/2,y+8);
 rect(x-1,y+7,w+2,31,'k');rect(x,y+8,w,28,'d');rect(x,y+8,w,2,'f');rect(x,y+8,1,28,'e');rect(x+w-1,y+9,1,27,'c');rect(x,y+34,w,2,'c');
 let r=rng(x+500);for(let i=0;i<9;i++)rect(x+3+r(w-20),y+12+r(21),5+r(9),1,r(2)?'c':'e');
 for(let u of [x+3,x+w-6])for(let v of [y+12,y+30]){rect(u,v,3,3,brass?'g':'e');dot(u+1,v+1,'k')}
 frame(x+10,y+13,w-20,18,shut?'D':'h',brass?'e':'c','w');txt(label,x+w/2+(shut?6:0),y+18,'b');if(shut)spr('lock',x+w/2-tw(label)/2-4,y+21);hit(label,x,y-1,w,39,fn)
}
function seedSack(x,y,w,h,cloth,shade,seed){
 let q=w/2;for(let j=0;j<h;j++){let f=j/h,p=round(q*(.8+.2*sin(Math.PI*min(1,f*1.15))));rect(x-p-1,y-h+j,2*p+3,1,'k');rect(x-p,y-h+j,2*p+1,1,cloth);rect(x+p-3,y-h+j,4,1,shade);if(j%3===1)for(let i=-p+2;i<p-3;i+=4)dot(x+i+j%2,y-h+j,shade)}
 rect(x-q,y,w,1,'k');let v=y-h;box(x-q-1,v-3,w+3,7,'k',2);box(x-q,v-2,w+1,5,cloth,2);oval(x,v-1,floor(q)-2,2,'b');for(let i=0;i<9;i++)dot(x-q+4+i*37%(w-6),v-2+i%3,seed);spr('leaf',x-1,y-floor(h/2)+1)
}
// Whoever is waiting leans in at the counter window.
function windowGuest(id,y,h){
 let x=X-39,name=locals[id][0],w=max(tw(name),tw('Tap to help'))+13,u=X-19,v=y+min(24,h-52);
 ctx.save();ctx.beginPath();ctx.rect(X-58,y+4,116,h-5);ctx.clip();customerArt(id,x,y+h+13,0,1);ctx.restore();
 frame(u,v,w,28,'w','d','h');rect(u-3,v+13,4,5,'k');rect(u-2,v+14,4,3,'w');txt(name,u+w/2,v+5,'j');txt('Tap to help',u+w/2,v+16,'b');
 callMark(u+w-3,v-4);hit('Talk to '+name,X-58,y,116,h,meetCustomer)
}
// Nobody is waiting, so a card in the window says when somebody will be.
function nextGuest(y,h){let s=waitLabel(),w=tw(s)+16,v=y+min(24,h-52);frame(X-w/2,v,w,19,'w','d','h');txt(s,X,v+6,'j')}
function room(){
 let h=H-46,windowH=clamp(H-269,82,136),top=42,desk=top+windowH+53;
 // On tall screens the shop's own sign hangs in the extra space.
 let sign=windowH>=112,winY=top+(sign?30:8),winH=windowH-(sign?32:10);
 btn('Tank',X-46,8,39,22,()=>changeView('home'),'gold');hits.at(-1).label='Habitat';doorBtn('Floor','Floor',X-5,8,47,22,openFloor,'green');hits.at(-1).label='Shop floor';
 frame(X-95,top-9,190,h-top+9,'c','k','e');
 paper(X-92,top-6,184,desk-top);
 let a=swatches[pick(0)];rect(X-93,top-7,186,6,'k');rect(X-92,top-7,184,4,a[1]);rect(X-92,top-7,184,1,a[2]);
 if(sign){let name=shopData().name,w=min(150,max(84,tw(name)+42));for(let d of [-1,1])for(let j=0;j<4;j++)rect(X+d*(w/2-9)-1,top-2+j*2,2,1,'D');frame(X-w/2,top+4,w,17,a[0],a[3],a[2]);txt(name,X,top+9,'h');if(tw(name)<112){spr('leaf',X-w/2+11,top+12);spr('leaf',X+w/2-11,top+12,1,true)}hit('My shop',X-w/2,top,w,24,door('My shop',openShopfront))}
 roomWindow(winY,winH);seasonal(X-58,winY+10,116,winH-16);let guest=menuShut('Counter')?-1:caller();if(guest>=0)windowGuest(guest,winY,winH);else if(!menuShut('Counter')&&!panel)nextGuest(winY,winH);
 let rows=floor((windowH+8)/33);for(let d of [-1,1])for(let j=0;j<rows;j++)wallShelf(X+78*d,top+27+j*33+(sign?3:0),j*2+(d>0?1:0));
 // Panelling behind the counter.
 let rail=top+windowH+9;rect(X-93,rail,186,desk-rail,'k');rect(X-92,rail+1,184,desk-rail,a[0]);for(let i=0;i<184;i+=12){rect(X-92+i,rail+4,1,desk-rail,a[3]);rect(X-91+i,rail+4,1,desk-rail,a[1])}rect(X-92,rail+1,184,3,a[1]);rect(X-92,rail+1,184,1,a[2]);
 if(cheered&&!panel){cheered=false;waveAt=T}
 keeperBust(X-1,desk-81,keeperOf().man);
 let face=desk+28,floorY=h-24,ground=floorY-24;
 counterFront(desk+5,ground);counterTop(desk-15);
 keeperArms(X-1,desk-81);
 coinJar(X-55,desk-3);if(state.heart)spr('heart',X-83,desk-10,2,false,{r:'g',o:'f',i:'h'});
 oval(X+53,desk-3,20,3,'#24152f66');drawing('bigBook',X+53,desk-22);if(fitted('crystal'))spr('gem',X+81,desk-9,2);
 function label(s,x,v,w,fn,height=19){
 frame(x-w/2,v,w,height,'h','c','w');txt(s,x,v+floor(height/2)-4,'b');hit(s,x-w/2,v-21,w,height+22,fn)
 }
 label('Goals',X-55,desk+4,52,()=>show('goals'));label('Book',X+53,desk+4,52,()=>{tab=0;show('book')});
 {let name=keeperName(),w=max(38,tw(name)+10);w+=w%2;frame(X-w/2,desk-3,w,15,a[0],a[3],a[2]);txt(name,X,desk+1,'h')}
 drawer(X-88,face,84,'Supplies',(x,y)=>{for(let [k,d] of [['twigs',-27],['moss',-9],['flower',9],['rock',27]])spr(k,x+d,y-4)},()=>{if(!tank())return notify('Buy a tank first');scene='home';openSupplies()});
 drawer(X+4,face,84,'Decor',(x,y)=>{for(let i=0;i<5;i++){let u=x-32+i*8;for(let j=0;j<5;j++)rect(u-3+j*.6,y-6+j,7-j*1.2,1,['r','g','t','w','o'][i])}spr('gem',x+15,y-4);spr('heart',x+30,y-4)},door('Decor',()=>show('decor')),menuShut('Decor'));
 if(ground-face>=60)cubby(X-88,face+41,176,ground-face-45);
 tiles(X-93,ground,186,h-ground-2);alpha(.3,()=>rect(X-93,ground,186,4,'k'));alpha(.15,()=>rect(X-93,ground+4,186,3,'k'));
 if(state.noBarrel){alpha(.35,()=>rainBarrel(X-60,floorY+3,0));callMark(X-44,floorY-34)}else rainBarrel(X-60,floorY+3);
 oval(X+1,floorY+2,24,4,'#24152f77');seedSack(X+10,floorY,19,20,'#d9b98a','#b98f63','g');seedSack(X-10,floorY+3,21,24,'D','C','o');
 oval(X+59,floorY+2,23,4,'#24152f77');drawing('bigCompost',X+59,floorY-15);
 label(state.noBarrel?'Get barrel':'Water '+state.barrel+'/'+capacity(),X-60,floorY,63,()=>show('barrel'));
 label('Compost',X+59,floorY,61,()=>tank()?show('bin'):notify('Buy a tank first'));
 label('Shop',X,floorY,44,()=>{if(!tank())return notify('Buy a tank first');scene='home';openShop(tank().water?'gravel':'soil')});
 hit('Talk to '+keeperName(),X-26,desk-78,52,74,()=>show('goals'));
 nav();
 if(!state.interior&&!menuShut('Floor'))callMark(X+31,2,'New')
}
function decorView(){
 let y=hubBox(333,'Decor'),s=design(),rank=reputation();
 txt('Shop rank '+rank+'/6',X-80,y+2,'j','left');spr('coin',X+37,y+6);txt(state.coins,X+48,y+2,'b','left');
 keys(decor).slice(decorPage*6,decorPage*6+6).forEach((k,i)=>{
 let [name,cost,icon,level,from]=decor[k],v=y+20+i*37,owned=s.owned.includes(k),active=fitted(k),locked=rank<level;
 frame(X-86,v,172,35,'w','d','g');spr(icon,X-72,v+16);
 txt(name,X-60,v+8,'b','left');txt(owned?active?'On display':'Stored':k==='crystal'?'Forage 3 times':typeof from==='number'?from+' Moonlit species':from?noticeTitle(notices.find(q=>q.id===from)):locked?'Rank '+level:cost+' coins',X-60,v+20,'c','left');
 btn(owned?active?'Store':'Place':from||k==='crystal'?'Find':locked?'Locked':'Buy',X+31,v+5,50,24,()=>{
 if(owned){s.placed=active?s.placed.filter(a=>a!==k):[...s.placed,k]}
 else{if(typeof from==='number')return openAlbum('decor',k);if(from)return openNotice(notices.find(q=>q.id===from));if(k==='crystal')return notify('Explore - Forage three times');if(locked)return notify('Complete goals to rank up');if(!state.tanks.length)return notify('Start with a tank');if(cost>state.coins)return notify('Save a few more coins');state.coins-=cost;unlockDecor(k)}
 dismiss();fx('win')
 },locked?'off':active?'gold':'green')
 });
 {let n=Math.ceil(keys(decor).length/6);btn('Page '+(decorPage+1)+'/'+n,X-85,y+244,84,23,()=>decorPage=(decorPage+1)%n,'green')};btn('Done',X+1,y+244,84,23,dismiss,'gold')
}
