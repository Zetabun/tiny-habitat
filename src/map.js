// The Wildlife map, trap spots, weather and night pages.
// Layered pixel forest, showing the selected terrain and actual trap.
function woodland(y,s=-1,z=null){
 let x=X-83,r=rng(127),wet=s===2,bright=s===1;
 ctx.save();ctx.beginPath();ctx.rect(x,y,166,78);ctx.clip();
 undyed(()=>rect(x,y,166,78,[bright?'#ffdf8e':'#a3e6c4',0,'#ffdf9e','#cfe4ee'][seasonOf()]||(bright?'#ffdf8e':'#a3e6c4')));
 oval(x+103,y+16,11,11,'w');
 for(let i=0;i<20;i++){
 let u=x+i*9,v=y+12+r(18);
 rect(u,v,3,39,'#62af8c');foliage(i,()=>oval(u,v,10,11,bright?'#bfc962':'#6ac498'))
 }
 for(let i=0;i<16;i++){let u=x+i*12;oval(u,y+46+r(6),17,14,i%2?'j':'t')}
 rect(x,y+53,166,30,wet?'t':bright?'m':'#97b452');
 for(let i=0;i<32;i++){
 let w=4+floor(i*.75),u=X+16-i+sin(i/6)*8;
 rect(u-w,y+47+i,w*2,1,wet?'s':s===0?'d':'f');
 rect(u-w+r(w),y+47+i,2+r(w),1,wet?'q':'g')
 }
 for(let sign of [-1,1])for(let i=0;i<3;i++){
 let u=X+sign*(77-i*17),v=y+59-i*7;
 rect(u-7,y,13,v-y,'b');rect(u-5,y,9,v-y,'c');rect(u-4,y,3,v-y,'d');
 line(u,y+29,u+sign*22,y+5,'b',4);
 for(let j=0;j<13;j++){let a=u+r(34)-17,b=y+r(17)-i*4;
 foliage(i+j%2+(sign>0?1:0),()=>{oval(a,b+4,13,8,'a');oval(a,b,14,9,'j');oval(a,b-3,11,7,j%3?'l':'m')})}
 for(let j=0;j<4;j++)oval(u+r(18)-9,v+2,12,6,j%2?'a':'j');
 fern(u,v+4,3,i+94)
 }
 for(let j=0;j<65;j++){let u=x+r(166),v=y+51+r(26);if(abs(u-X)>24)rect(u,v,1+r(4),1,j%3?'l':'y')}
 for(let d of [-1,1]){
 fern(X+d*71,y+79,4,234);fern(X+d*48,y+82,4,61);
 for(let j=0;j<4;j++)bloom(X+d*(40+j*10),y+63+r(12),j%2?'i':'g')
 }
 if(s===0){spr('log',X-31,y+54,2);spr('shroom',X-23,y+60)}
 if(s===1&&dye!==3)for(let i=0;i<5;i++)spr('flower',X-48+i*6,y+52+r(9));
 if(wet){spr('reeds',X-21,y+61);spr('reeds',X+26,y+56)}
 for(let i=0;i<11;i++){let u=x+r(160)+sin(T+i)*3,v=y+12+r(44)+sin(T*1.4+i)*3;rect(u,v,2,2,'h')}
 undyed(()=>trapProp(y,z,s));ctx.restore()
}
// The set trap, its flag and any egg. Mabel waits with the basket on the map.
function trapProp(y,z,s){
 if(z?.trap===FISHTRAP)return drawRod(y,z);
 if(z){
 let a=z.ready||calmOn()?99:T-trapDrop,fall=a<.3?round(78*(1-(a/.3)**2)):a<.5?round(7*sin((a-.3)/.2*Math.PI)):0;
 oval(X,y+69,fall>20?10:18,fall>20?2:4,'n');
 if(!z.ready&&a>=.5){
 let up=round(26*min(1,(a-.5)/.2));
 rect(X+17,y+70-up,4,up+1,'k');rect(X+18,y+71-up,2,up-1,'g');
 for(let j=0;j<12;j++){
 let len=max(2,17-round(abs(j-5.5)*1.6)+round(sin(T*5+j*.6)));
 rect(X+21,y+70-up+j,len+1,1,'k');if(j&&j<11)rect(X+21,y+70-up+j,len,1,j<5?'o':'r')
 }
 }
 let near=z.quick&&!z.ready?clamp((now()-z.start)/(z.due-z.start),0,1):0,jolt=z.ready&&z.kind?round(sin(T*26)*(T%1.6<.5?2:0)):near>.86?round(sin(T*30)):0;
 spr(trapTypes[z.trap][1],X+jolt,y+59-fall,2);
 if(z.ready&&z.kind){trapEyes(X+jolt,y+59,2);}
 else if(!z.ready)spr(lures[z.bait][1],X,y+60-fall);
 // Leaves stir, one after another, as a new player's first critter comes to the trap. In the meadow it is the grass.
 if(near)for(let k=0;k<6;k++)if(near>.12+k*.13){let last=k===5||near<=.25+k*.13;spr('stirLeaf',X-71+k*10,y+(k%2?66:72)-(last&&!calmOn()?abs(round(sin(T*9)*2)):0),1,k%2>0,s===1?{o:'l',y:'m'}:{})}
 if(a>=.3&&a<.8)for(let j=0;j<12;j++){let q=(a-.3)*2,d=j%2?1:-1;rect(X+d*(12+(5+j*2)*q),y+69-(j%4)*5*q+5*q*q,3,3,j%3?'h':'d')}
 }else if(s<0){keeperArt(X-10,y+72);spr('basketTrap',X+8,y+64,2)}
}
// The Wetland banner. Bog, reed bed and quiet pool share the light and water but not the foreground.
function marsh(y,s=-1,z=null){
 let x=X-83,r=rng(341),bog=s===3,bed=s===4,pool=s===5;
 ctx.save();ctx.beginPath();ctx.rect(x,y,166,78);ctx.clip();
 undyed(()=>{for(let i=0;i<40;i++)rect(x,y+i,166,1,i<9?'#8fc9d6':i<18?'#b5dccf':i<27?'#e3e6bd':'#f6dca0')});
 oval(x+44,y+17,9,9,'h');oval(x+44,y+17,7,7,'w');
 for(let i=0;i<22;i++){let u=x+i*8;oval(u,y+36+r(4),10,7+r(5),i%2?'#7fb9a0':'#8cc5a4')}
 for(let i=0;i<15;i++){let u=x+i*12+r(6);oval(u,y+43,11,7+r(4),i%2?'t':'#4a9b76')}
 rect(x,y+44,166,40,'s');
 for(let i=0;i<34;i++){let v=y+45+i;rect(x,v,166,1,i<5?'q':i<16?'s':'z')}
 for(let i=0;i<13;i++)alpha(.5,()=>rect(x+38+r(13)-6,y+45+i*2,14-i,1,'h'));
 for(let i=0;i<44;i++){let v=y+46+r(32);rect(x+(r(176)+T*(2+i%3))%176-8,v,4+r(9),1,v<y+58?'x':'q')}
 // A willow trails over the water.
 for(let j=0;j<66;j++)rect(x+143+round(sin(j/9)*3)-floor(j/15),y+j+3,9+floor(j/9),1,'b');
 for(let j=0;j<66;j++)rect(x+145+round(sin(j/9)*3)-floor(j/15),y+j+3,3,1,'d');
 for(let j=0;j<9;j++)foliage(2,()=>oval(x+118+r(48),y+r(9),15,8,['a','j','l'][j%3]));
 for(let j=0;j<17;j++){let u=x+102+j*4,len=14+r(23);foliage(2,()=>{for(let q=0;q<len;q++){let w=u+round(sin(q/6+j+T*.7)*q/14);rect(w,y+4+q,1,1,q%3?'j':'m');if(q%3===0)rect(w+(j%2?1:-1),y+4+q,1,2,'l')}})}
 function blade(u,v,h,lean){for(let q=0;q<h;q++)rect(u+round(lean*q*q/h/9+sin(T+u)*q/h),v-q,q<h-5?2:1,1,q<4?'a':q%4?'j':'l')}
 function rush(u,v,h){let w=round(sin(T+u)*1.2);line(u,v,u+w,v-h,'j',1);rect(u+w-2,v-h-9,5,10,'k');rect(u+w-1,v-h-8,3,8,'c');rect(u+w-1,v-h-8,1,8,'e');rect(u+w,v-h-12,1,3,'f')}
 function clump(u,v,n,h){for(let q=0;q<n;q++)blade(u+r(n*2)-n,v+r(3),h-5+r(10),r(9)-4)}
 function pad(u,v,a,flower){oval(u,v+1,a,3,'z');oval(u,v,a,3,'j');oval(u-1,v-1,a-2,2,'l');rect(u,v-1,a,1,'s');if(flower){oval(u-3,v-4,4,2,'k');oval(u-3,v-4,3,2,'i');rect(u-5,v-6,1,3,'w');rect(u-1,v-6,1,3,'w');oval(u-3,v-5,1,1,'g')}}
 // Two banks frame the trap and leave the middle clear.
 for(let i=0;i<166;i++){let d=abs(i-83),h=d<36?0:round((d-34)*.42+sin(i/5)*2);if(h>0){rect(x+i,y+78-h,1,h,'c');rect(x+i,y+78-h,1,min(h,4),'j');rect(x+i,y+78-h,1,min(h,2),(i*7)%5?'l':'m')}}
 for(let i=0;i<3;i++)pad(x+[52,113,34][i],y+[56,54,49][i],[11,9,7][i],pool&&i<2);
 if(bog||s<0){for(let i=0;i<9;i++){let u=x+12+r(38)+(i%2?100:0),v=y+63+r(9);oval(u,v+1,10,5,'a');oval(u,v,9,4,'j');oval(u-1,v-1,7,3,'l');oval(u-2,v-2,4,1,'m')}}
 if(bog){spr('log',x+36,y+58,2);spr('shroom',x+45,y+66);for(let i=0;i<5;i++){let u=x+122+i*8;rect(u,y+56+i%2*3,1,8,'l');dot(u,y+55+i%2*3,'r');dot(u+1,y+55+i%2*3,'o')}}
 for(let d of [-1,1]){clump(X+d*74,y+76,bed?15:9,bed?44:27);for(let i=0;i<(bed?4:2);i++)rush(X+d*(77-i*9),y+72,(bed?37:21)-i*5)}
 if(bed)for(let d of [-1,1]){clump(X+d*49,y+70,6,28);rush(X+d*47,y+69,23)}
 if(pool)for(let i=0;i<3;i++){let q=(T*.35+i/3)%1;alpha(1-q,()=>{let a=4+q*22;for(let j=0;j<40;j++)dot(X+cos(j*.157)*a,y+68+sin(j*.157)*a*.22,'x')})}
 for(let i=0;i<9;i++){let v=y+65+floor(i*1.5),w=23+i;if(i%2===0){rect(X-w,v,2*w+1,3,'b');rect(X-w,v,2*w+1,2,i%4?'d':'e');rect(X-w+((i*17)%w),v,1,2,'c');rect(X+((i*11)%w),v,1,2,'c')}}
 for(let d of [-1,1]){rect(X+d*28-2,y+61,5,17,'k');rect(X+d*28-1,y+62,3,16,'c');rect(X+d*28-1,y+62,1,16,'e')}
 // Dragonfly, and drifting mist that sits behind the trap.
 let u=X-30+sin(T*.6)*24,v=y+27+sin(T*1.7)*5;rect(u-4,v,9,1,'z');rect(u+4,v-1,2,3,'s');for(let d of [-1,1])alpha(.75,()=>rect(u-1,v+d*(2+floor(T*14)%2),5,1,'w'));
 for(let i=0;i<4;i++)alpha(.17,()=>oval(x+(i*53+T*3)%220-26,y+47+i%2*7,25,3,'w'));
 undyed(()=>trapProp(y,z,s));ctx.restore()
}
// The Orchard banner: fallen apples, a hay meadow or the old well, under the same rows of trees.
function orchard(y,s=-1,z=null){
 let x=X-83,r=rng(613),fallen=s===6,hay=s===7,well=s===8;
 ctx.save();ctx.beginPath();ctx.rect(x,y,166,78);ctx.clip();
 undyed(()=>{for(let i=0;i<44;i++)rect(x,y+i,166,1,i<10?'#8ecbe0':i<20?'#b9e0dc':i<30?'#f3e7bd':'#ffd9a0')});
 for(let i=0;i<3;i++){let u=x+(i*71+T*1.5)%200-20,v=y+7+i*6;oval(u,v,12,3,'w');oval(u+4,v-3,7,3,'w')}
 for(let i=0;i<9;i++)oval(x+i*22,y+42,18,9+r(5),i%2?'#8fbf86':'#a3cc8c');
 let turf=hay?['#c9b75c','#e0d07a','#a89945']:['#86b851','#a5d062','#6a9c45'];
 rect(x,y+42,166,40,turf[0]);for(let i=0;i<120;i++)rect(x+r(166),y+43+r(34),1+r(3),1,r(2)?turf[1]:turf[2]);
 // Two rows of trees run to a gap in the hedge.
 function tree(u,v,h,c,fruit){
 if(dye>=0&&dyeAs==='land')return foliage(dye===0||c===blossom?0:round(u+h),()=>tree(u,v,h,leafy1,dye%3?fruit:0));
 let w=max(2,round(h/7));rect(u-w/2-1,v-h*.45,w+2,h*.45,'k');rect(u-w/2,v-h*.45,w,h*.45,'c');rect(u-w/2,v-h*.45,1,h*.45,'e');
 let a=round(h*.42);oval(u,v-h*.66,a+1,round(a*.8)+1,'k');oval(u,v-h*.66,a,round(a*.8),c[0]);oval(u-1,v-h*.69,a-2,round(a*.8)-2,c[1]);oval(u-round(a*.25),v-h*.76,round(a*.6),round(a*.42),c[2]);
 for(let j=0;j<fruit;j++){let q=j*2.4+u,g=a*(.35+.5*((j*7)%5)/5),m=round(u+cos(q)*g),n=round(v-h*.66+sin(q)*g*.75);oval(m,n,h>40?2:1,h>40?2:1,'#8a2f33');rect(m-1,n-1,2,2,'r');if(h>40)dot(m-1,n-1,'i')}
 }
 for(let [d,h,v] of [[24,16,48],[36,24,52],[54,36,58]])for(let q of [-1,1])tree(X+q*d,y+v,h,q<0&&h===24?blossom:leafy1,h>20?6:3);
 // The path to the trap.
 for(let i=0;i<33;i++){let w=4+floor(i*.72),u=X+round(sin(i/7)*3);rect(u-w,y+46+i,w*2,1,'#c69a5c');rect(u-w+r(w*2-2),y+46+i,2+r(4),1,r(2)?'#dab679':'#a97c47')}
 for(let q of [-1,1])tree(X+q*78,y+78,62,leafy1,9);
 function blade(u,v,h,c){for(let j=0;j<h;j++)rect(u+round(sin(T*1.2+u/6)*j*j/h/7),v-j,1,1,j>h-5?'#fff1b2':c)}
 if(hay||s<0)for(let i=0;i<(hay?90:26);i++){let u=x+(i*37)%166,v=y+64+(i*13)%16;if(abs(u-X)>22)blade(u,v,(hay?17:9)+i%8,['#b79f45','#8f9c48','#d4c063'][i%3])}
 if(hay)for(let i=0;i<14;i++){let u=x+4+(i*47)%158,v=y+53+(i*11)%20;if(abs(u-X)<24)continue;let c=['r','w','g'][i%3];rect(u,v+2,1,7,'j');rect(u-1,v,4,2,c);rect(u,v-1,2,4,c);dot(u,v,i%3?'f':'k')}
 if(fallen||s<0){for(let i=0;i<(fallen?11:4);i++){let u=x+14+(i*53)%138,v=y+62+(i*17)%13;if(abs(u-X)<20)continue;oval(u,v+2,4,1,turf[2]);oval(u,v,3,3,'k');oval(u,v,2,2,i%4?'r':'l');dot(u-1,v-1,'i');dot(u+1,v-3,'c')}}
 if(fallen){for(let j=0;j<34;j++)for(let q of [0,9])rect(X-52+q+floor(j/6),y+66-j,2,1,q?'d':'e');for(let j=0;j<6;j++)rect(X-51+floor(j*.8),y+63-j*5,10,1,'f');spr('applebox',X+42,y+66);for(let j=0;j<4;j++)oval(X+36+j*4,y+58-j%2,2,2,j%2?'o':'r')}
 if(well){
 let u=X-46,v=y+66;oval(u,v+8,20,4,turf[2]);rect(u-15,v-10,31,18,'k');rect(u-14,v-9,29,16,'#77738c');for(let j=0;j<4;j++)for(let i=0;i<5;i++)rect(u-14+max(0,i*6-j%2*3),v-9+j*4,5,3,(i+j)%3?'#a9a5b5':'#c9c5d2');rect(u-16,v-13,33,4,'k');rect(u-15,v-12,31,2,'#c9c5d2');rect(u-11,v-11,23,2,'#2f2a3c');
 for(let i=0;i<9;i++)rect(u-14+i*3,v-9+(i*5)%4,2,2+i%3,i%2?'j':'l');for(let q of [-1,1]){rect(u+q*13-1,v-33,3,22,'k');rect(u+q*13,v-33,1,22,'d')}
 for(let j=0;j<12;j++)rect(u-19+j,v-31-j,39-2*j,1,j%3===2?'b':j%3?'#a8433c':'#cf6149');rect(u-12,v-26,25,2,'c');rect(u,v-24,1,8,'g');rect(u-3,v-17,7,5,'k');rect(u-2,v-16,5,3,'d');
 oval(X+44,y+70,21,6,'#6b5a3c');oval(X+44,y+70,19,5,'#2d7c9f');oval(X+43,y+69,16,3,'#48b0cc');for(let j=0;j<3;j++)ripple(X+33+j*8,y+68+j%2*3,4,j);spr('oldwall',X+66,y+60);spr('reeds',X+27,y+63)}
 // A leaf drifts down, and a butterfly works along the row.
 let q=(T*.16)%1;rect(X+22+sin(q*11)*7,y+18+q*52,3,2,'#f7ac59');
 if(dye<2){let u=X-8+sin(T*.7)*34,v=y+30+sin(T*2.1)*5,f=floor(T*8)%2;rect(u,v,1,3,'k');rect(u-2-f,v-1,2+f,2,'#ffb59a');rect(u+1,v-1,2+f,2,'#ffd674')}
 undyed(()=>trapProp(y,z,s));ctx.restore()
}
// The Heather hill banner: banks of heather, a dry stone wall or the lone pine, with far hills behind.
function moor(y,s=-1,z=null){
 let x=X-83,r=rng(947),bank=s===9,wall=s===10,pine=s===11;
 ctx.save();ctx.beginPath();ctx.rect(x,y,166,78);ctx.clip();
 for(let i=0;i<46;i++)rect(x,y+i,166,1,i<9?'#7fb6dc':i<18?'#a6cfe2':i<27?'#d8dfe6':i<35?'#f4dcc8':'#f8cfa6');
 for(let i=0;i<4;i++){let u=x+(i*59+T*2.4)%210-22,v=y+6+i*5;oval(u,v,15,2,'w');oval(u+5,v-2,8,2,'w')}
 for(let [a,h,w] of [[30,27,1.25],[62,20,1.4],[128,24,1.3]])for(let j=0;j<h;j++){let q=round(j*w);rect(x+a-q,y+42-h+j,2*q+1,1,j<h*.3?'#f4f1f4':'#9c98b4');rect(x+a-q,y+42-h+j,q,1,j<h*.3-abs(j*3%5-2)?'#fffdf4':'#b4b0c6')}
 for(let i=0;i<8;i++)oval(x+i*25,y+46,24,9+r(5),i%2?'#8d7fb0':'#a08fc0');
 rect(x,y+45,166,36,'#80864f');for(let i=0;i<190;i++)rect(x+r(166),y+45+r(33),1+r(3),1,['#9ba35c','#666c41','#a983bd','#7c5f9c'][r(4)]);
 // A path climbs to the trap.
 for(let i=0;i<34;i++){let w=3+floor(i*.72),u=X+round(sin(i/6)*4);rect(u-w,y+45+i,w*2,1,'#c3a06c');rect(u-w+r(w*2),y+45+i,2+r(4),1,r(2)?'#d8b985':'#a48250')}
 function tuft(u,v,h){oval(u,v,h,round(h*.42),'#3f5236');for(let j=0;j<h*2;j++){let q=j-h+1,l=round(h*(1.05-(q/h)**2*.6))+j%3,b=round(sin(T*1.1+u/9+j)*.7);rect(u+q,v-l+3,1,l-2,j%3?'#5d7443':'#48603a');rect(u+q+b,v-l,1,4,['#9a62b0','#d9a0dc','#b47ec6','#efc4ea'][j%4]);if(j%4===1)dot(u+q+b,v-l-1,'#f6dcf0')}}
 function stone(u,v,a,b){oval(u,v+1,a+1,b+1,'k');oval(u,v,a,b,'#77738c');oval(u-1,v-1,a-1,b-1,'#a9a5b5');oval(u-round(a*.3),v-round(b*.45),max(1,round(a*.45)),max(1,round(b*.3)),'#d3cfda')}
 for(let i=0;i<(bank?14:7);i++){let u=x+6+(i*43)%156,v=y+51+(i*7)%9;if(abs(u-X)>12)tuft(u,v,5)}
 if(wall||s<0)for(let q of [-1,1]){
 let from=22,to=84,high=wall?20:9;
 for(let a=from;a<to;a++){let top=y+66-high-(a%11<6?1:0);rect(X+q*a,top,1,y+67-top,'#4a4757')}
 for(let j=0;j<(wall?5:2);j++)for(let a=from+j%2*4;a<to-2;a+=9){let c=['#a9a5b5','#c3bfcc','#8f8b9e','#b7b2c0'][(a+j*5)%4],v=y+63-j*4;rect(q>0?X+a:X-a-7,v,8,3,c);rect(q>0?X+a:X-a-7,v,6,1,'#dedae4')}
 for(let a=from;a<to;a+=13)rect(X+q*a-2,y+65-high,5+a%3,2,a%2?'#61a43f':'#8bbf55')
 }
 if(wall){for(let q of [-1,1])for(let i=0;i<6;i++)dot(X+q*(28+i*9),y+52+i*5%13,i%2?'#61a43f':'#ddee75');spr('slab',X+52,y+70);tuft(X-66,y+76,8);tuft(X+75,y+77,7)}
 if(pine){
 let u=X+50;oval(u-2,y+72,26,4,'#5b6039');
 for(let j=0;j<62;j++){let w=j<8?7:j<30?5:3,a=u-round((j/22)**2*1.6);rect(a-w/2-1,y+71-j,w+2,1,'k');rect(a-w/2,y+71-j,w,1,j%6===3?'#6b3a31':'#a2563b');rect(a-w/2,y+71-j,1,1,'#d98a5b')}
 // Needles hang in ragged shelves, longest on the side away from the wind.
 foliage('fir',()=>{for(let [a,b,w] of [[-9,44,19],[8,37,15],[-13,29,21],[5,21,16],[-12,14,16],[-7,7,10]]){let g=round(sin(T*.9+b)*1.4),m=u+a+g;
 for(let q=-w;q<=w;q++){let up=round((1-(q/w)**2)*8),down=2+(q*q*7+b)%4;rect(m+q,y+b-up-1,1,up+down+2,'k');if(abs(q)<w){rect(m+q,y+b-up,1,up+down,'#1b4f45');rect(m+q,y+b-up,1,max(1,round(up*.6)),'#2f7a52');if((q+w)%3===0)rect(m+q,y+b-up,1,2,'#6fb35a')}}}});
 for(let i=0;i<4;i++){rect(u-10+i*7,y+72+i%2*3,3,2,'#81443a');dot(u-10+i*7,y+72+i%2*3,'e')}stone(X-50,y+69,9,5);tuft(X-68,y+74,9);tuft(X-34,y+77,6)
 }
 if(bank||s<0){for(let [a,b,h] of [[-72,72,10],[-54,76,9],[-36,78,7],[72,73,10],[55,77,9],[38,78,7]])tuft(X+a,y+b,bank?h+2:h-2);if(bank){stone(X-60,y+62,8,5);stone(X+50,y+63,10,6);let a=X+50,b=y+42;webArt(a,b,9,1);line(a-9,y+56,a-9,b-9,'#81443a',2);line(a+10,y+56,a+9,b-8,'#81443a',2)}}
 if(dye<2){let u=X+18+sin(T*.7)*30,v=y+32+sin(T*2)*5,f=floor(T*8)%2;rect(u,v,1,3,'k');rect(u-2-f,v-1,2+f,2,'#8fb9f0');rect(u+1,v-1,2+f,2,'#c4dcfa')}
 undyed(()=>trapProp(y,z,s));ctx.restore()
}
// The Rocky shore banner: rock pools, a sandy cove or a sunny cliff. The sea stands where the real tide would be.
function shoreline(y,s=-1,z=null){
 let x=X-83,r=rng(1213),{level,low}=seaAt(),pool=s===12,cove=s===13,cliff=s===14,edge=y+(pool?56:53)+round(level*(pool?9:6));
 ctx.save();ctx.beginPath();ctx.rect(x,y,166,78);ctx.clip();
 for(let i=0;i<36;i++)rect(x,y+i,166,1,i<9?'#6fc3e4':i<17?'#95d8ea':i<25?'#c2ebee':'#f5efcd');
 oval(x+30,y+14,10,10,'h');oval(x+30,y+14,8,8,'w');
 for(let i=0;i<4;i++){let u=x+(i*61+T*2.2)%214-24,v=y+7+i*5;oval(u,v,15,2,'w');oval(u+5,v-2,8,2,'w')}
 // The open sea, with a lighthouse on its own rock.
 for(let i=0;i<46;i++)rect(x,y+34+i,166,1,i<4?'#2d7c9f':i<10?'#308db2':i<18?'#41aac7':'#5fc8d6');
 for(let i=0;i<34;i++){let v=y+35+(i*7)%22;rect(x+((i*53)%176+T*(2+i%3))%176-8,v,3+i%6,1,i%3?'#8fe0ea':'w')}
 {let u=x+123,v=y+43;oval(u,v+1,13,3,'#4a4757');oval(u-1,v,11,2,'#77738c');for(let j=0;j<12;j++){let w=j<8?3:4;rect(u-w,v-12+j,2*w,1,'k');rect(u-w+1,v-12+j,2*w-2,1,floor(j/3)%2?'r':'w');rect(u+w-2,v-12+j,1,1,floor(j/3)%2?'#a93a35':'#d3cfda')}rect(u-4,v-13,8,1,'k');rect(u-2,v-17,4,4,'g');rect(u-3,v-18,6,1,'k');rect(u-1,v-19,2,1,'r');alpha(.3+.2*sin(T*2),()=>oval(u,v-15,6,3,'h'))}
 {let u=x+((T*3)%230)-30,v=y+38;rect(u-7,v,15,3,'k');rect(u-6,v,13,2,'#ae5f3d');rect(u,v-13,1,13,'k');for(let j=0;j<11;j++){rect(u+1,v-12+j,1+j*.7,1,'w');rect(u-1-j*.4,v-12+j,j*.4,1,'i')}}
 // Wet sand below, dry sand above, and a line of foam that breathes.
 for(let i=0;i<166;i++){let v=edge+round(sin(i/13)*2+sin(T*1.1+i/19)*1.6);rect(x+i,v,1,80,'#efd595');rect(x+i,v,1,5,'#d2ac6c');rect(x+i,v-1,1,2,'w');if((i*7)%11<4)rect(x+i,v-4-i%3,1,1,'#d5f6f2')}
 for(let i=0;i<90;i++){let v=edge+7+r(30);rect(x+r(166),v,1+r(2),1,i%2?'#fbe9b8':'#d9b877')}
 function rock(u,v,a,b,weed){oval(u,v+1,a+1,b+1,'k');oval(u,v,a,b,'#6b677c');oval(u-1,v-1,a-1,b-1,'#94909f');oval(u-round(a*.3),v-round(b*.4),max(1,round(a*.5)),max(1,round(b*.35)),'#c3bfcc');if(weed)for(let j=0;j<a;j+=2)rect(u-a+2+j*2,v+round(b*.5)-j%4,1,3+j%3,j%4?'#61a43f':'#3d8a48')}
 function basin(u,v,a,b){oval(u,v+1,a+2,b+2,'k');oval(u,v,a+1,b+1,'#94909f');oval(u,v,a,b,'#215878');oval(u,v+1,a-1,b-1,'#308db2');oval(u-2,v,round(a*.6),max(1,b-2),'#55cadd');rect(u-round(a*.4)+round(sin(T+u)*2),v-1,5,1,'w')}
 function star(u,v,c){rect(u-3,v,7,1,'k');rect(u-2,v-1,5,3,'k');rect(u,v-3,1,6,'k');rect(u-2,v,5,1,c);rect(u-1,v-1,3,3,c);rect(u,v-2,1,4,c);dot(u,v,'h')}
 function grass(u,v,n,h){for(let j=0;j<n;j++){let a=u+j*2-n,q=h-3+(j*5)%7,w=round(sin(T*1.2+a/7)*1.5+(j-n/2)*.3);line(a,v,a+w,v-q,['#6f8a3f','#a9b95a','#8bbf55'][j%3])}}
 if(pool||s<0){
 for(let [a,b,w,h] of [[-74,60,12,8],[72,62,13,9],[-50,66,9,5],[48,68,9,5]])rock(X+a,y+b,w,h,true);
 if(low||s<0){basin(X-46,y+71,14,4);basin(X+50,y+72,15,4);star(X-55,y+68,'o');star(X+60,y+70,'I');for(let j=0;j<3;j++){rect(X+40+j*3,y+69,1,3,'i');dot(X+40+j*3,y+68,'w')}spr('Hermit crab',X-68+round(sin(T*.6)*5),y+70,1,cos(T*.6)<0);if(sin(T*3)>.3)rect(X+31,y+64-floor(T*6)%4,1,1,'w')}
 else if(pool){alpha(.75,()=>{for(let d of [-1,1])for(let i=0;i<62;i++){let v=y+(level>.1?61:68)+round(20*max(0,1-i/20)**2+sin(T*1.3+i/6)*1.4);rect(X+d*(22+i),v,1,30,'#5fc8d6');rect(X+d*(22+i),v,1,1,'w')}});for(let d of [-1,1]){let q=(T*.5+(d>0?.4:0))%1;for(let j=0;j<6;j++)rect(X+d*(64+j*3),y+56-round(sin(q*Math.PI)*(7+j%3*3)),1,2,'w')}}
 }
 if(cove){spr('castle',X-57,y+66,2);spr('driftwood',X+56,y+70,2);spr('shell',X+34,y+72);spr('bucket',X-31,y+71);grass(X-80,y+77,12,20);grass(X+79,y+77,10,17);star(X+72,y+59,'o')}
 if(cliff){
 for(let i=0;i<166;i++){let d=abs(i-83),left=i<83;if(d<33)continue;let h=round(min(1,(d-32)/11)**.6*(left?46:36)+sin(i/6)*2),t=y+78-h;
 rect(x+i,t,1,h,'#d9b26c');for(let q=5;q<h;q+=7)rect(x+i,t+q+round(sin(i/9+q)*1.5),1,2,q%2?'#b98a4c':'#f0d596');if((i*13)%17<2)rect(x+i,t+8,1,h-12,'#a87d46');rect(x+i,t,1,4+i%3,'#61a43f');rect(x+i,t,1,2,i%4?'#8bbf55':'#c3e673')}
 for(let [a,b] of [[-73,31],[-58,33],[-48,37],[72,41],[57,43],[48,48]])spr('thrift',X+a,y+b);spr('slab',X-48,y+72);spr('slab',X+51,y+73)}
 // A gull rides the wind.
 let u=X+8+sin(T*.5)*46,v=y+22+sin(T*1.3)*5,f=floor(T*3)%3-1;rect(u-6,v-f,5,1,'w');rect(u-6,v-f+1,3,1,'#a9a5b5');rect(u-1,v,4,2,'w');dot(u+3,v,'f');rect(u+3,v-f,5,1,'w');rect(u+5,v-f+1,3,1,'#a9a5b5');
 undyed(()=>trapProp(y,z,s));ctx.restore()
}
// Water with the light of the sky on it, for the river and the lake.
function openWater(x,y,h,inks,speed){for(let i=0;i<h;i++)rect(x,y+i,166,1,inks[min(inks.length-1,floor(i*inks.length/h))]);for(let i=0;i<h*1.1;i++){let v=y+2+(i*7)%max(1,h-3);rect(x+((i*53)%178+T*speed*(1+i%3*.4))%178-10,v,3+i%7,1,i%3?'#8fdbe4':'#d5f6f2')}}
function skyOver(x,y){undyed(()=>{let top=[['#a3dcef','#c4eaf0','#e9f5e2'],0,['#f3c892','#f8dcae','#fdeccb'],['#bcd3e2','#d3e2ea','#e8eff0']][seasonOf()]||['#86cfe9','#b0e1ee','#dbf1e6'];for(let i=0;i<34;i++)rect(x,y+i,166,1,top[min(2,floor(i/11))])});oval(x+128,y+12,8,8,'h');oval(x+128,y+12,6,6,'w');for(let i=0;i<3;i++){let u=x+(i*71+T*2)%206-20,v=y+8+i*5;oval(u,v,14,2,'w');oval(u+4,v-2,8,2,'w')}}
function bankGrass(x,y,from,to,step=5){for(let u=from;u<to;u+=step){let h=5+(u*7)%7,w=round(sin(T*1.2+u/9)*1.4);line(x+u,y,x+u+w,y-h,['j','l','m'][floor(u/step)%3])}}
function riverside(y,s=-1,z=null){
 let x=X-83,weir=s===15,bend=s===16,willow=s===17;
 ctx.save();ctx.beginPath();ctx.rect(x,y,166,78);ctx.clip();skyOver(x,y);
 for(let i=0;i<11;i++)foliage(i,()=>oval(x+i*17,y+33,15,9+i*5%7,i%2?'#7dbb8a':'#94c998'));
 rect(x,y+34,166,10,'l');for(let i=0;i<40;i++)rect(x+(i*41)%166,y+35+(i*5)%8,3,1,i%2?'m':'j');
 for(let [u,r] of [[14,8],[34,6],[62,7],[118,7],[146,9],[160,7]])if(willow?u<110:!weir||u<110)roundTree(x+u,y+38,r,leafy1);
 openWater(x,y+43,24,['#2b7796','#2f86a8','#3f9fbd','#55b6cd'],bend?5:9);
 rect(x,y+42,166,2,'#3f7f45');
 if(weir){
  // The mill, its turning wheel and the water falling over the weir.
  let u=x+139,v=y+15;rect(u-17,v+6,34,28,'k');rect(u-16,v+7,32,26,'#c9bfae');for(let j=0;j<5;j++)for(let i=0;i<5;i++)rect(u-15+i*6+j%2*3,v+9+j*5,4,1,'#a79c8d');for(let j=0;j<9;j++)rect(u-20+j,v+6-j,40-2*j,1,j%2?'#8a3f2c':'#c65a45');rect(u-10,v+14,7,8,'k');rect(u-9,v+15,5,6,'g');rect(u-7,v+15,1,6,'c');
  let a=u-24,b=v+26;oval(a,b,12,12,'k');oval(a,b,11,11,'#81443a');oval(a,b,8,8,'#2f6a86');for(let j=0;j<8;j++){let q=T*.7+j*Math.PI/4;line(a,b,a+cos(q)*11,b+sin(q)*11,'#ae5f3d',2);rect(a+cos(q)*11-2,b+sin(q)*11-1,4,3,'#c58a55')}oval(a,b,2,2,'k');
  for(let i=0;i<100;i++){let k=y+45+round(sin(i/9)*1.4);rect(x+i,k-2,1,3,'#77738c');rect(x+i,k-2,1,1,'#b5b1c0');rect(x+i,k+1,1,12,['#9adbe6','#7ccbdc','#b9e9ef','#8bd3e1'][(i*7+floor(i/5))%4]);if(i%3===0)rect(x+i,k+1+(T*11+i*5)%10,1,3,'w')}
  for(let i=0;i<30;i++){let f=(T*.7+i*.13)%1;alpha(1-f,()=>oval(x+3+i*3.2,y+59-f*3,2,1,'w'))}
 }
 if(bend){
  // A fallen willow trunk lies in the slow water, where perch like to wait.
  for(let i=0;i<44;i++){let a=x+6+i,b=y+46+round(i*.22);rect(a,b,1,7,'k');rect(a,b+1,1,5,i%9<6?'#8b5a3c':'#a9714a');rect(a,b+1,1,1,'#c99a68')}for(let [a,b,c,d] of [[18,47,13,38],[31,50,37,41],[25,49,22,42]])line(x+a,y+b,x+c,y+d,'#81443a',2);
  for(let j=0;j<9;j++){let u=x+128+j*4,h=17+(j*5)%8,w=round(sin(T+j)*1);line(u,y+59,u+w,y+59-h,j%2?'#4f9a4a':'#8bbf55');if(j%2===0){rect(u+w-1,y+56-h,3,6,'#6d3f2c');dot(u+w,y+55-h,'g')}}
  let q=(T*.09)%1.3;if(q<.5){let u=x+70+q*60;for(let j=0;j<3;j++)rect(u-j*3,y+55-round(sin(q*2*Math.PI)*0),2,1,'w');alpha(.7,()=>spr('Perch',u,y+58,1))}
 }
 if(willow){
  // The old willow trails its branches in the water.
  rect(x+118+14,y+10,13,40,'k');rect(x+118+15,y+10,11,39,'#6d4a35');rect(x+118+16,y+10,3,39,'#94683f');for(let j=0;j<5;j++)rect(x+118+15+j*2,y+14+j*7,3,1,'#523038');oval(x+118+20,y+50,12,3,'#523038');
  foliage(3,()=>{for(let [a,b,r] of [[20,6,22],[42,8,15],[4,10,13]]){oval(x+118+a,y+b+2,r,9,'#2d6d47');oval(x+118+a,y+b,r-1,8,'#4b9658');oval(x+118+a-3,y+b-3,r-6,5,'#8cc665')}for(let i=0;i<23;i++){let a=x+105+i*3,h=22+(i*11)%25,w=sin(T*.9+i*.5)*2;for(let j=0;j<h;j+=2)rect(a+w*j/h,y+10+j,i%3?1:2,2,j%6<3?'#4b9658':i%2?'#8cc665':'#2d6d47')}});
  for(let i=0;i<4;i++)ripple(x+118+10+i*14,y+55+i%2*3,6,i);
 }
 // The near bank, where the trap goes in.
 for(let i=0;i<166;i++){let v=y+64+round(sin(i/17)*2+abs(i-83)/-26);rect(x+i,v,1,20,'#6f9f48');rect(x+i,v,1,2,'#c9b071');rect(x+i,v+2,1,2,i%4?'l':'m')}
 bankGrass(x,y+78,0,52);bankGrass(x,y+78,116,166);for(let [a,b] of [[18,72],[37,75],[131,73],[152,71]])if(dye<2)bloom(x+a,y+b,a%2?'i':'g',1);
 if(!weir)for(let j=0;j<2;j++){let u=x+60+sin(T*.8+j*3)*32+j*22,v=y+48+sin(T*2+j)*5;rect(u-3,v,7,1,'#55cadd');rect(u+3,v,2,1,'k');if(floor(T*14+j)%2){rect(u-2,v-2,2,2,'w');rect(u+1,v-2,2,2,'w')}else{rect(u-2,v+1,2,1,'w');rect(u+1,v+1,2,1,'w')}}
 undyed(()=>trapProp(y,z,s));ctx.restore()
}
function lakeside(y,s=-1,z=null){
 let x=X-83,bay=s===18,stony=s===19,deep=s===20;
 ctx.save();ctx.beginPath();ctx.rect(x,y,166,78);ctx.clip();skyOver(x,y);
 // Mountains stand behind the lake, and the water carries their reflection.
 for(let [a,h,w] of [[22,20,34],[62,27,40],[108,22,38],[150,29,42]])for(let j=0;j<h;j++){let k=round(j*w/h/2);rect(x+a-k,y+38-h+j,2*k+1,1,j<h*.3?'w':'#6f7f97');rect(x+a-k,y+38-h+j,k,1,j<h*.3-abs(j*3%5-2)?'w':'#93a3b5')}
 for(let i=0;i<24;i++)pineTree(x+i*7.3,y+39,6+(i*5)%6);
 openWater(x,y+38,40,deep?['#3d8fb0','#2b7796','#215878','#1b4866']:['#79c3d6','#55b0ca','#3f9fbd','#3a93b3'],2);
 for(let [a,h] of [[22,10],[62,14],[108,11],[150,14]])alpha(.25,()=>{for(let j=0;j<h;j++){let k=round((h-j)*1.1);rect(x+a-k+round(sin(T*1.4+j)*1.2),y+40+j,2*k+1,1,'#4d5f7c')}});
 if(bay){
  for(let [a,b,w] of [[16,52,9],[39,57,8],[8,63,8],[126,53,9],[150,59,10],[112,60,7],[60,49,6]]){oval(x+a,y+b+1,w,2,'#1f5b56');oval(x+a,y+b,w,2,'#3d8a48');rect(x+a-w+2,y+b-1,w,1,'#8bcf5a');rect(x+a+1,y+b,w-2,1,'#2d6d47')}
  if(dye<2)for(let [a,b] of [[16,49],[150,56],[39,54]]){oval(x+a,y+b,4,2,'#ff9fb0');oval(x+a,y+b-1,2,2,'w');dot(x+a,y+b-1,'g')}
  for(let j=0;j<8;j++){let u=x+2+j*3,h=15+(j*7)%11,w=round(sin(T+j)*1);line(u,y+70,u+w,y+70-h,j%2?'#4f9a4a':'#8bbf55')}
 }
 if(deep){
  // A wooden jetty with a rowing boat tied to it, over the deepest water.
  for(let i=0;i<58;i++){let b=y+58+round(i*.1);rect(x+108+i,b,1,6,'k');rect(x+108+i,b+1,1,4,i%7?'#c58a55':'#81443a');rect(x+108+i,b+1,1,1,'#e5b27a')}for(let a of [112,133,154]){rect(x+a,y+53,4,20,'k');rect(x+a+1,y+54,2,18,'#81443a')}
  let b=y+58+round(sin(T*1.2)*1.2);for(let j=0;j<8;j++)rect(x+16+j,b+j,44-2*j,1,j<2?'#e5b27a':j%3?'#ae5f3d':'#81443a');rect(x+15,b-1,46,1,'k');rect(x+27,b+1,4,2,'#523038');rect(x+44,b+1,4,2,'#523038');line(x+60,b,x+111,y+60,'#d9bf7a');line(x+34,b-2,x+17,b+10,'#c58a55',2);
 }
 for(let i=0;i<166;i++){let v=y+(deep?71:66)+round(sin(i/15)*1.6+abs(i-83)/-(deep?60:30));rect(x+i,v,1,20,stony||deep?'#b8ab95':'#7fae4f');rect(x+i,v+round(sin(T+i/8)),1,1,'w');rect(x+i,v+1,1,2,stony||deep?'#8f8474':'#c9b071')}
 if(stony){for(let i=0;i<46;i++){let u=x+(i*37)%166,v=y+63+(i*11)%14-abs(u-X)*.02,w=2+i%4;oval(u,v+1,w+1,max(2,w-1),'k');oval(u,v,w,max(1,w-1),['#8d8a93','#b9b4b6','#a08f86','#77738c'][i%4]);rect(u-w+1,v-1,w,1,'#ded8d0')}}
 else if(!deep)bankGrass(x,y+78,100,166);
 undyed(()=>trapProp(y,z,s));ctx.restore()
}
function forestBanner(y,s,z,area=max(0,areaOf(s))){
 frame(X-85,y,170,82,'a','n','j');inSeason(()=>[woodland,marsh,orchard,moor,shoreline,riverside,lakeside,oldwood][area](y+2,s,z));weatherOver(X-83,y+2,166,78);
 if(area===4){let q=seaAt(),label=tideNote(true),w=tw(label)+22;frame(X+82-w,y+4,w,19,q.low?'y':'z',q.low?'j':'k',q.low?'w':'s');spr('drop',X+92-w,y+13);txt(label,X+99-w,y+10,q.low?'b':'w','left');hit('Tide times',X+82-w,y+2,w,23,openTides)}
}
// ---------- The wildlife map. Each hex is a drawn tile: column, row, terrain, then a trap spot or a locked area.
const hexes=[
 [0,0,'peak',10],[1,0,'heather',9],[2,0,'pines',11],[3,0,'cliff',14],[4,0,'rockpool',12],
 [0,1,'leaves',0],[1,1,'wood','tales'],[2,1,'pool',5],[3,1,'reeds',4],
 [0,2,'clearing',1],[1,2,'brook',2],[2,2,'camp','camp'],[3,2,'bog',3],[4,2,'cove',13],
 [0,3,'reserve','reserve'],[1,3,'orchard',6],[2,3,'longgrass',7],[3,3,'well',8]
];
// The other side of the map follows a river from the hills to a lake, and on to the Old Wood. Tiles without a place are only scenery.
const wetHexes=[
 [0,0,'peak'],[1,0,'pines'],[2,0,'deep',20],[3,0,'stony',19],[4,0,'fell'],
 [0,1,'weir',15],[1,1,'wood'],[2,1,'lilybay',18],[3,1,'reeds'],
 [0,2,'meadow'],[1,2,'bend',16],[2,2,'inlet'],[3,2,'copse',22],[4,2,'oldoak',21],
 [0,3,'longgrass'],[1,3,'willows',17],[2,3,'inlet2'],[3,3,'dell',23]
];
let mapSide=0;
// The first place on the far side that can be visited.
const farFirst=(open=openAreas())=>sites.map((_,i)=>i).find(i=>farSide(i)&&!spotShut(i,open));
const hexAt=([a,b])=>[19+a*32+b%2*16,21+b*27];
const hexHalf=j=>15-max(0,round((abs(j)-9)*1.75));
function hexClip(u,v){ctx.beginPath();for(let j=-16;j<=16;j++){let w=hexHalf(j)-1;if(w>=0)ctx.rect(u-w,v+j,2*w+1,1)}ctx.clip()}
const ground={deep:['#2b7796','#3a8dab','#215f7c'],stony:['#58aec6','#79c3d6','#3f94b0'],lilybay:['#4aa3bb','#63b7ca','#3a8ba5'],weir:['#86b85a','#a0cc68','#6c9d4a'],bend:['#8dc05a','#a7d46a','#73a64c'],willows:['#7fb457','#9bca65','#659a48'],inlet:['#86b85a','#a0cc68','#6c9d4a'],inlet2:['#8dc05a','#a7d46a','#73a64c'],fields:['#c9bb62','#ddd07c','#a99b4a'],fell:['#93995f','#adb16f','#777c4c'],peak:['#8a8f5f','#a3a86c','#6f754c'],heather:['#8a6fa8','#a98ac0','#6c568c'],pines:['#8d8a5c','#a7a56b','#6f6f49'],cliff:['#8dc05a','#a9d76d','#6f9f48'],rockpool:['#ecd08c','#f7e3a9','#d3ae6d'],cove:['#ecd08c','#f7e3a9','#d3ae6d'],
 leaves:['#a9804a','#c29a58','#8b653e'],wood:['#4f8f4d','#63a452','#3f7746'],pool:['#64a95a','#7bbd62','#4f9150'],reeds:['#6fa65c','#89ba66','#568d52'],clearing:['#8dc653','#a9d862','#73ad4b'],brook:['#79b955','#92cb60','#61a04d'],
 camp:['#a5c667','#bcd878','#8bad58'],bog:['#5d8a55','#72a05c','#4a7450'],reserve:['#93c957','#b2de6d','#78b04c'],meadow:['#9ccc5a','#b5dc6b','#82b34e'],orchard:['#8cc05a','#a5d26a','#72a64f'],longgrass:['#c2b95a','#d9cf74','#a39c47'],well:['#7fae5a','#98c46b','#648f4a']};
function pineTree(x,y,h,c=['#1b4640','#2a6a4d','#4b9658']){
 if(dye>=0&&dyeAs==='land')return foliage('fir',()=>pineTree(x,y,h,c));
 rect(x,y-1,1,3,'b');for(let j=0;j<h;j++){let w=floor((j%4)*.9+j*.33);rect(x-w,y-h+j,2*w+1,1,j%4===3?c[0]:c[1]);rect(x-w,y-h+j,max(1,w),1,j%4===3?c[1]:c[2])}
}
function roundTree(x,y,r,c){
 if(dye>=0&&dyeAs==='land')return foliage(c===blossom?0:x*7+y*3,()=>roundTree(x,y,r,[blossom,autumn,redleaf].includes(c)?c=dye===2?c:leafy1:c));
 rect(x-1,y-2,2,4,'b');oval(x,y-r-1,r,r,c[0]);oval(x,y-r-2,r-1,r-1,c[1]);oval(x-1,y-r-3,max(1,r-2),max(1,r-3),c[2]);dot(x-1,y-2*r,c[3]||c[2])
}
const leafy1=['#24573f','#3d8a48','#6db04f','#a9d862'],autumn=['#8a3f2c','#c9672f','#eb9a3e','#ffd06b'],redleaf=['#7c2f35','#b5473a','#e06f44','#ffab6b'],blossom=['#9c4f72','#e289a6','#ffc3cf','#fff1ee'];
const k2=a=>a%2?'#ffb0c4':'#d9a0dc';
function ripple(x,y,w,i){rect(x+round(sin(T*1.3+i)*2),y,w,1,'#bff0ef')}
// A stretch of river across one tile, from one edge to another: where it enters, where it leaves, and how much it swings.
function stream(u,v,a,b,swing=3){for(let j=-17;j<=17;j++){let c=u+round(a+(b-a)*(j+17)/34+sin(j/5)*swing);rect(c-6,v+j,13,1,'#c9b071');rect(c-5,v+j,11,1,'#2d7c9f');rect(c-4,v+j,9,1,'#48b0cc');if((j+40+floor(T*7))%8<2)rect(c-2+(j&1)*2,v+j,3,1,'#c8f3f2')}}
const terrain={
 deep(u,v){for(let j=0;j<10;j++)ripple(u-14+(j*11)%24,v-14+j*3,4,j);oval(u,v+3,11,8,'#215878');oval(u,v+3,8,5,'#1b4866');let b=v+2+round(sin(T*1.3)*1);for(let j=0;j<4;j++)rect(u-7+j,b+j,14-2*j,1,j?'#ae5f3d':'#e5b27a');rect(u-3,b+1,2,1,'k');rect(u+2,b+1,2,1,'k');line(u-2,b,u-9,b+4,'#c58a55');ripple(u-8,b+7,7,1)},
 stony(u,v,r){for(let j=0;j<6;j++)ripple(u-13+(j*9)%20,v+1+j*3,4,j);for(let j=-17;j<2;j++)rect(u-17,v+j,35-round(4+sin(j/3)*3)-(j+17),1,'#b8ab95');for(let k=0;k<17;k++){let a=u-13+r(20),b=v-14+r(13);oval(a,b+1,2,1,'#77738c');rect(a-1,b-1,3,2,k%2?'#ded8d0':'#a9a5b5')}pineTree(u-10,v-6,9);pineTree(u-3,v-9,8)},
 lilybay(u,v){for(let j=0;j<6;j++)ripple(u-13+(j*9)%22,v-13+j*5,4,j);for(let [a,b,w] of [[-7,-7,4],[5,-3,4],[-3,3,4],[8,7,3],[-8,10,4],[2,12,3]]){oval(u+a,v+b+1,w,1,'#1f5b56');oval(u+a,v+b,w,1,'#3d8a48');rect(u+a-w+1,v+b-1,w,1,'#8bcf5a')}if(dye<2)for(let [a,b] of [[-7,-9],[-3,1],[8,5]]){rect(u+a-1,v+b,3,2,'#ffb0c4');dot(u+a,v+b-1,'w')}for(let k=0;k<6;k++)line(u+9+k,v-3,u+9+k+round(sin(T+k)*.7),v-10-k%3*2,k%2?'#4f9a4a':'#8bbf55')},
 weir(u,v){stream(u,v,-2,7,2);rect(u-7,v+2,17,2,'#77738c');rect(u-7,v+2,17,1,'#b5b1c0');for(let j=0;j<14;j++)rect(u-6+j,v+4,1,4,(j+floor(T*8))%4?'#c8f3f2':'w');rect(u-13,v-7,11,11,'k');rect(u-12,v-6,9,9,'#c9bfae');for(let j=0;j<5;j++)rect(u-14+j,v-7-j,13-2*j,1,j%2?'#8a3f2c':'#c65a45');rect(u-10,v-3,3,3,'g');oval(u-1,v,4,4,'#523038');for(let j=0;j<6;j++){let q=T*.9+j*Math.PI/3;rect(u-1+cos(q)*4-1,v+sin(q)*4,2,1,'#c58a55')}roundTree(u+12,v-6,4,leafy1);roundTree(u-10,v+12,4,leafy1)},
 bend(u,v){stream(u,v,-7,7,5);for(let j=0;j<11;j++){rect(u-12+j,v+4+floor(j/4),1,3,'#523038');rect(u-12+j,v+4+floor(j/4),1,1,'#c99a68')}line(u-7,v+4,u-9,v,'#81443a');roundTree(u+11,v-7,4,leafy1);roundTree(u-12,v-7,3,leafy1);for(let k=0;k<5;k++){line(u+9+k*2,v+12,u+9+k*2,v+5-k%2*2,'#4f9a4a');if(k%2)rect(u+8+k*2,v+3,2,3,'#6d3f2c')}},
 willows(u,v){stream(u,v,-7,9,2);rect(u-10,v-1,3,9,'#6d4a35');foliage(3,()=>{oval(u-8,v-6,9,6,'#2d6d47');oval(u-8,v-7,8,5,'#4b9658');oval(u-10,v-9,5,3,'#8cc665');for(let i=0;i<9;i++)for(let j=0;j<7+i%3*3;j++)rect(u-16+i*2+round(sin(T+i)*j/9),v-4+j,1,1,j%3?'#4b9658':'#8cc665')});roundTree(u+13,v+8,3,leafy1)},
 inlet(u,v){stream(u,v,-3,-9,2);roundTree(u+7,v-6,4,leafy1);roundTree(u+11,v+5,4,leafy1);for(let k=0;k<5;k++){rect(u+2+k*2,v+11+k%2,2,1,'w');dot(u+3+k*2,v+10,'g')}},
 inlet2(u,v){for(let j=0;j<33;j++)rect(u-2+round(sin(j/6)*2),v-16+j,4,1,'#d9bf7a');roundTree(u-9,v-4,4,leafy1);roundTree(u+9,v-7,4,leafy1);rect(u+4,v+2,9,8,'k');rect(u+5,v+3,7,6,'#fff1b2');for(let j=0;j<5;j++)rect(u+3+j,v+2-j,11-2*j,1,j%2?'#8a3f2c':'#c65a45');rect(u+7,v+6,2,3,'#81443a')},
 fields(u,v){for(let j=-16;j<17;j+=3)rect(u-16,v+j,33,1,j%2?'#e8dc86':'#a99b4a');rect(u-1,v-16,2,33,'#6f9f48');for(let [a,b] of [[-8,-4],[8,5],[-7,9]]){oval(u+a,v+b,3,3,'#c9a24a');oval(u+a,v+b-1,2,2,'#ffe49a')}},
 fell(u,v,r){for(let k=0;k<20;k++)rect(u-15+r(30),v-15+r(30),2,1,k%2?'#777c4c':'#c3c67f');oval(u+4,v-5,8,5,'#77738c');oval(u+3,v-6,7,4,'#a9a5b5');rect(u-1,v-9,5,1,'#ded8d0');oval(u-8,v+7,4,3,'#77738c');rect(u-10,v+5,4,1,'#ded8d0');pineTree(u+9,v+12,9);for(let k=0;k<2;k++){let a=u-7+k*9,b=v+k*4;rect(a,b,4,3,'w');rect(a+4,b,1,2,'k')}},
 // A dry stone wall runs below the mountains.
 peak(u,v,r){for(let [a,b,h] of [[-6,3,18],[7,4,13]])for(let j=0;j<h;j++){let w=round(j*.62);rect(u+a-w,v+b-h+j,2*w+1,1,j<h*.33?'w':'#77738c');rect(u+a-w,v+b-h+j,w,1,j<h*.33-abs((j*3)%5-2)?'w':'#a9a5b5');if(j<h*.4)rect(u+a+1,v+b-h+j,w-1,1,'#cfd8e8')}
  rect(u-16,v+3,33,15,'#8a8f5f');for(let k=0;k<26;k++)rect(u+r(32)-16,v+4+r(13),2,1,['#b99ad0','#8a6fa8','#a3a86c','#6f754c'][r(4)]);
  for(let k=-16;k<=16;k+=4){let b=v+8+round(sin(k/6)*2);rect(u+k,b-3,4,7,'#4a4757');rect(u+k,b-3,3,2,'#c3bfcc');rect(u+k+1,b,3,2,'#a9a5b5');rect(u+k,b+2,3,1,'#77738c')}
  let a=u+5+round(sin(T*.5)*2);rect(a-2,v+4,4,1,'#eddbb2');dot(a+2,v+4,'k');dot(a-3,v+3,'#eddbb2')},
 heather(u,v,r){for(let k=0;k<44;k++){let a=u+r(30)-15,b=v+r(32)-14;rect(a,b,2,1,['#b99ad0','#d9b6e2','#6c568c','#7d9a5a'][r(4)])}oval(u+5,v+3,5,3,'#5f5a70');oval(u+4,v+2,4,2,'#a9a5b5');oval(u-7,v-6,3,2,'#5f5a70');oval(u-7,v-7,2,1,'#c3bfcc');
  if(dye>1)return;let a=u-4+sin(T*.8)*7,b=v+9+sin(T*2.3)*2,f=abs(sin(T*8))>.5;rect(a,b,1,2,'k');rect(a-(f?2:1),b-1,f?2:1,2,'w');rect(a+1,b-1,f?2:1,2,'w')},
 // One old pine, bent by the wind.
 pines(u,v,r){for(let k=0;k<34;k++)rect(u+r(32)-16,v+r(30)-13,2,1,['#b99ad0','#8a6fa8','#a7a56b','#6f6f49'][r(4)]);oval(u-1,v+12,9,2,'#5f6142');
  foliage('fir',()=>{for(let j=0;j<20;j++)rect(u-3+round(j*j/90),v+11-j,j<7?3:2,1,j%5===2?'#523038':'#81443a');for(let [a,b,w] of [[-5,0,5],[7,-3,6],[-1,-8,6],[8,-10,6],[3,-13,5]]){let g=round(sin(T*1.1+a)*.7);oval(u+a+g,v+b+1,w,2,'#1b4640');oval(u+a+g,v+b,w-1,2,'#2a6a4d');rect(u+a+g-w+2,v+b-1,w,1,'#4b9658')}});
  oval(u-10,v+8,3,2,'#5f5a70');oval(u-10,v+7,2,1,'#c3bfcc')},
 wood(u,v){for(let [a,b,r] of [[-7,-5,5],[5,-7,5],[11,1,4],[-1,3,6],[-11,6,4],[7,11,5],[-6,14,5]])roundTree(u+a,v+b,r,leafy1);pineTree(u+12,v+11,9)},
 leaves(u,v,r){for(let k=0;k<62;k++){let a=u+r(30)-15,b=v+r(32)-15;rect(a,b,1+r(2),1,['#e2853a','#ffc261','#8b4a30','#c65a35','#6d8a45'][r(5)])}
  roundTree(u-8,v-3,5,autumn);roundTree(u+8,v-5,5,redleaf);roundTree(u+1,v-8,4,autumn);rect(u-4,v+7,13,4,'#4b2f34');rect(u-4,v+6,12,4,'#8b5a3c');rect(u-3,v+6,10,1,'#c58a55');oval(u+8,v+8,2,2,'#e8b777');dot(u+8,v+8,'#8b5a3c');
  let q=(T*.22)%1;rect(u-3+sin(q*9)*4,v-8+q*20,2,1,'#ffc261');oval(u-9,v+10,1,1,'r');rect(u-9,v+11,1,2,'w')},
 clearing(u,v,r){for(let k=0;k<30;k++)rect(u+r(30)-15,v+r(32)-15,1,2,k%2?'#a9d862':'#73ad4b');oval(u,v+3,10,6,'#c3e673');if(dye!==3)for(let k=0;k<17;k++){let a=u+r(26)-13,b=v+r(22)-8,c=['#fff9dc','#ffb59a','#ffd674','#d9b6e2'][r(4)];rect(a-1,b,3,1,c);rect(a,b-1,1,3,c);dot(a,b,'#f7ac59')}
  roundTree(u-10,v-6,4,leafy1);roundTree(u+11,v-7,4,leafy1);if(dye>1)return;let a=u+sin(T*.9)*8,b=v-3+sin(T*2.1)*4,f=abs(sin(T*9))>.5;rect(a,b,1,2,'k');rect(a-(f?2:1),b-1,f?2:1,2,'#ff9a52');rect(a+1,b-1,f?2:1,2,'#ffd674')},
 brook(u,v,r){for(let j=-16;j<=16;j++){let a=u+round(sin(j/5)*6+j*.2);rect(a-5,v+j,11,1,'#c9b071');rect(a-4,v+j,9,1,'#2d7c9f');rect(a-3,v+j,7,1,'#48b0cc')}
  for(let k=0;k<7;k++){let j=round((T*7+k*5)%33)-16,a=u+round(sin(j/5)*6+j*.2);rect(a-2+k%3,v+j,3,1,'#c8f3f2')}
  for(let [a,b] of [[-3,-3],[4,5],[-2,10]]){oval(u+a+2,v+b,2,1,'#6f6a7c');rect(u+a+1,v+b-1,2,1,'#c3bfcc')}roundTree(u-10,v-3,4,leafy1);roundTree(u+11,v-1,4,leafy1);roundTree(u+10,v+12,4,leafy1);for(let k=0;k<6;k++)rect(u-13+r(6),v+3+r(8),1,2,'#a9d862')},
 pool(u,v,r){oval(u,v+3,13,9,'#c9b071');oval(u,v+3,12,8,'#2d7c9f');oval(u,v+4,11,7,'#3a9ebd');oval(u-2,v+2,8,4,'#5cc0d2');for(let k=0;k<3;k++)ripple(u-6+k*3,v+1+k*3,4,k);
  for(let [a,b,w] of [[-6,6,3],[5,1,3],[2,8,2]]){oval(u+a,v+b,w,1,'#3d8a48');rect(u+a-w+1,v+b-1,w,1,'#8bcf5a')}rect(u+4,v-1,3,2,'#ffb0c4');dot(u+5,v-1,'w');roundTree(u-8,v-7,4,leafy1);roundTree(u+7,v-8,4,leafy1);pineTree(u,v-6,8)},
 reeds(u,v,r){oval(u,v+4,16,10,'#2d7c9f');oval(u,v+5,15,8,'#46a6bb');for(let k=0;k<4;k++)ripple(u-10+k*5,v+4+k*2,3,k);
  for(let k=0;k<20;k++){let a=u-13+k*27/19,b=v+2+(k*7)%13,h=7+(k*5)%6,w=round(sin(T*1.2+k)*.8);line(a,b,a+w,b-h,k%3?'#4f9a4a':'#8bbf55');if(k%3===0){rect(a+w-1,b-h-3,2,4,'#6d3f2c');dot(a+w-1,b-h-3,'#b9774a')}}},
 bog(u,v,r){for(let [a,b,w] of [[-6,-3,6],[7,4,6],[-5,10,5]]){oval(u+a,v+b,w,3,'#2f5548');oval(u+a,v+b,w-1,2,'#3f7a72');rect(u+a-2,v+b-1,3,1,'#7dc0a8')}
  for(let [a,b,w] of [[4,-8,5],[-9,3,4],[2,1,4],[9,12,5],[-1,14,4]]){oval(u+a,v+b,w,3,'#3b6b3f');oval(u+a,v+b-1,w-1,2,'#6aa84a');rect(u+a-w+2,v+b-3,w,1,'#a9d862')}
  for(let [a,b] of [[5,-11],[-9,0],[10,8]]){rect(u+a,v+b,1,3,'w');rect(u+a-1,v+b-1,3,2,'#dd4f3d');dot(u+a-1,v+b-1,'w')}rect(u-1,v-12,2,9,'#523038');line(u,v-9,u+4,v-13,'#523038');line(u,v-10,u-4,v-14,'#523038');alpha(.28,()=>oval(u+sin(T*.4)*5,v+6,10,2,'w'))},
 // The sea climbs these beaches and leaves them again with the real tide.
 cliff(u,v,r){let e=round(seaAt().level*2);for(let k=0;k<20;k++)rect(u+r(28)-15,v+r(16)-15,1,2,k%2?'#a9d76d':'#6f9f48');
  for(let a=-16;a<=16;a++){let t=v+1+round(sin(a/4)*2)+(a>8?a-8:0);rect(u+a,t,1,17,'#c9a25f');rect(u+a,t,1,2,'#fff1b2');for(let q=4;q<14;q+=4)rect(u+a,t+q+(a*3&1),1,1,'#a87d46');rect(u+a,v+12-e+round(sin(T+a/3)*.6),1,7,'#48b0cc');rect(u+a,v+11-e+round(sin(T+a/3)*.6),1,1,'w')}
  for(let [a,b] of [[-10,-4],[-3,-7],[5,-3],[9,-9]]){rect(u+a,v+b,1,3,'#3d8a48');rect(u+a-1,v+b-2,3,2,k2(a));dot(u+a,v+b-2,'w')}
  let a=u+sin(T*.6)*9,b=v-9+sin(T*1.7)*2,f=floor(T*4)%2;rect(a-3,b-f,3,1,'w');rect(a,b,1,1,'#77738c');rect(a+1,b-f,3,1,'w')},
 rockpool(u,v,r){let l=seaAt().level;for(let j=-16;j<17;j++){let e=u+3-round(l*6)+round(sin(j/4)*2+sin(T+j/6));rect(e,v+j,20,1,'#48b0cc');rect(e-1,v+j,2,1,'w');rect(e+8,v+j,12,1,'#2d7c9f')}
  for(let [a,b,w] of [[-7,-6,5],[2,-1,5],[-6,7,6],[8,-9,4],[7,9,4]]){oval(u+a,v+b+1,w,3,'#4a4757');oval(u+a,v+b,w,3,'#77738c');oval(u+a-1,v+b-1,w-2,2,'#a9a5b5');rect(u+a-w+2,v+b+2,w,1,'#61a43f')}
  if(l<.2)for(let [a,b,w] of [[-6,7,3],[2,-1,3],[-7,-6,2]]){oval(u+a,v+b,w,1,'#2d7c9f');rect(u+a-1,v+b,2,1,'#a1eafa')}
  if(l<-.3){let a=u-9+round(sin(T*.8)*4);rect(a-1,v+1,4,3,'k');rect(a,v+1,2,2,'o');dot(a+(floor(T*6)%2?-1:2),v+4,'r')}},
 cove(u,v,r){let l=seaAt().level;for(let j=-16;j<17;j++){let e=u+4-round(l*3)+round(j*j/34+sin(T+j/5));rect(e,v+j,20,1,'#48b0cc');rect(e-1,v+j,2,1,'w');rect(e+7,v+j,14,1,'#2d7c9f')}
  for(let k=0;k<9;k++)line(u-15+k*2,v-11+k%3*2,u-15+k*2+round(sin(T+k)),v-16+k%3*2,k%2?'#8bbf55':'#61a43f');
  oval(u-5,v+1,6,3,'#d3ae6d');rect(u-5,v-5,1,8,'#81443a');for(let j=0;j<4;j++)for(let a=-j*2;a<=j*2;a++)rect(u-5+a,v-8+j,1,1,(a+8)%4<2?'r':'w');
  rect(u-13,v+9,6,3,'#ae5f3d');rect(u-13,v+9,6,1,'e');for(let [a,b] of [[-3,8],[-9,5],[0,-9]]){rect(u+a,v+b,2,1,'w');dot(u+a+1,v+b+1,'i')}},
 orchard(u,v){for(let b=0;b<3;b++)for(let a=0;a<3;a++){let x=u-9+a*9,z=v-5+b*10;roundTree(x,z,4,(a+b)%3===2||dye===0?blossom:leafy1);if((a+b)%3!==2)for(let [q,w] of dye===0||dye===3?[]:[[-2,-4],[1,-6],[2,-3]])dot(x+q,z+w,'r');if(dye!==0&&dye!==3)rect(x+3,z,2,1,'r')}},
 longgrass(u,v,r){for(let k=0;k<46;k++){let a=u+r(31)-15,b=v+r(32)-12,h=5+k%5,w=round(sin(T*1.1+a/5)*1.4);line(a,b,a+w,b-h,['#e8dc86','#8d9a45','#c9b95a','#6f8a3f'][k%4]);if(k%5===0)rect(a+w-1,b-h-1,2,2,k%2?'#dd4f3d':'#fff9dc')}
  let q=(T*.12)%1,a=u-10+q*20;alpha(.8,()=>{for(let j=0;j<5;j++)dot(a-j*3,v+6+j%2,'#8d7a3c')})},
 well(u,v,r){for(let k=0;k<16;k++)rect(u+r(30)-15,v+r(32)-15,1,2,k%2?'#a9d862':'#5a8445');oval(u-8,v+9,5,3,'#2d7c9f');oval(u-8,v+9,4,2,'#48b0cc');ripple(u-10,v+9,3,1);
  rect(u-5,v-1,13,9,'k');rect(u-4,v,11,7,'#77738c');for(let j=0;j<3;j++)for(let i=0;i<4;i++)rect(u-4+i*3-j%2,v+j*3-0,2,1,'#b5b1c0');rect(u-4,v-1,11,2,'#2f2a3c');rect(u-4,v+6,4,1,'#61a43f');rect(u-5,v-9,2,9,'#81443a');rect(u+6,v-9,2,9,'#81443a');for(let j=0;j<6;j++)rect(u-7+j,v-9-j,17-2*j,1,j%2?'#8a3f2c':'#c65a45');rect(u+1,v-7,1,4,'#d9bf7a');rect(u,v-4,3,2,'#ae5f3d');roundTree(u+11,v-4,4,leafy1);roundTree(u-11,v-5,4,leafy1)},
 meadow(u,v,r){for(let k=0;k<34;k++)rect(u+r(30)-15,v+r(32)-15,1,2,k%2?'#c3e673':'#82b34e');for(let k=0;k<8;k++)rect(u+r(24)-12,v+r(26)-12,2,1,k%2?'w':'g');roundTree(u-7,v-4,5,leafy1);roundTree(u+9,v+9,4,leafy1)},
 reserve(u,v,r){for(let k=0;k<30;k++)rect(u+r(30)-15,v+r(32)-15,1,2,k%2?'#c3e673':'#78b04c');
  let n=notices.reduce((a,q)=>a+popLevel(q),0);oval(u+5,v+7,7,4,'#c9b071');oval(u+5,v+7,6,3,n?'#3a9ebd':'#a98a5b');if(n)ripple(u+2,v+7,4,1);
  roundTree(u-10,v-4,4,leafy1);if(n>2)roundTree(u+11,v-5,4,leafy1);if(n>8)roundTree(u+4,v-9,4,blossom);
  for(let k=0;k<min(14,n);k++){let a=u+r(24)-12,b=v+r(20)-6;rect(a-1,b,3,1,['w','#ffb59a','#ffd674'][k%3]);rect(a,b-1,1,3,['w','#ffb59a','#ffd674'][k%3])}
  rect(u-13,v+11,20,1,'#81443a');rect(u-13,v+14,20,1,'#81443a');for(let k=0;k<5;k++)rect(u-13+k*5,v+9,2,7,'#c58a55');
  rect(u-4,v-4,1,8,'#523038');rect(u-9,v-10,12,8,'#523038');rect(u-8,v-9,10,6,'#fff1b2');spr('leaf',u-3,v-6)},
 camp(u,v){for(let j=0;j<33;j++)rect(u-2+round(sin(j/6)*2),v-16+j,4,1,'#d9bf7a');for(let j=0;j<13;j++){let w=round(j*.75);rect(u-5-w,v-9+j,2*w+1,1,j%4<2?'#ff7952':'#fff1b2');rect(u-5+w,v-9+j,1,1,'k');rect(u-5-w,v-9+j,1,1,'k')}for(let j=0;j<7;j++)rect(u-5-floor(j/2),v-3+j,floor(j/2)*2+1,1,'#523038');
  rect(u+6,v+8,7,2,'#523038');let f=round(sin(T*9));rect(u+8,v+4-f,3,4+f,'#ff7952');rect(u+9,v+5,1,3,'#ffd674');for(let k=0;k<3;k++){let q=(T*.35+k/3)%1;alpha(.55*(1-q),()=>oval(u+9+sin(q*6)*2,v+1-q*14,1+q*2,1+q*2,'w'))}
  rect(u+7,v-9,1,9,'#523038');rect(u+4,v-10,8,5,'#ae5f3d');rect(u+5,v-9,6,3,'#fff1b2')}
};
// The side of each tile gives the land its thickness. Mist rolls over areas that are still closed.
function hexTile(u,v,kind,shut,lift=0,glow=false){
 let [base,light,dark]=ground[kind],r=rng(kind.charCodeAt(0)*131+kind.length*17+kind.charCodeAt(1));
 for(let j=0;j<=17;j++){let w=hexHalf(j);if(w>=0){rect(u-w,v+j,2*w+1,5,'k');rect(u-w+1,v+j,2*w-1,4,'#5a3b3c');rect(u-w+1,v+j,2*w-1,2,'#7d5443')}}
 v-=lift;
 for(let j=-17;j<=17;j++){let w=hexHalf(j);if(w>=0)rect(u-w,v+j,2*w+1,1,glow?'w':'k')}
 let was=dye;dye=seasonOf()===1?-1:seasonOf();dyeAs='land';ctx.save();hexClip(u,v);rect(u-16,v-17,33,35,base);
 for(let k=0;k<26;k++)rect(u+r(31)-15,v+r(33)-16,1+r(3),1,r(2)?light:dark);
 terrain[kind](u,v,r);seasonTouch(kind,u,v);ctx.restore();
 for(let j=-16;j<=16;j++){let w=hexHalf(j)-1;if(w<0)continue;alpha(.42,()=>{rect(u-w,v+j,1,1,j<4?'w':'k');rect(u+w,v+j,1,1,j<-9?'w':'k');if(j>9)rect(u-w,v+j,2,1,'k')});if(j<-9)alpha(.35,()=>rect(u-w,v+j,2,1,'w'))}
 dye=was;
 if(shut){
 ctx.save();hexClip(u,v);alpha(.34,()=>rect(u-16,v-17,33,35,'#dfeaf0'));
 for(let k=0;k<7;k++){let a=u-20+((k*13+T*(2+k%3))%40),b=v-13+k*4.6;alpha(.72,()=>{oval(a,b+1,8,3,'#b9cbd8');oval(a,b,7,3,'#eef5f5')})}
 ctx.restore();if(shut===true)spr('lock',u,v+1);else spr('lock',u,v-3)
 }
}
// The land moves slowly, so it is redrawn eight times a second and reused in between.
let mapImage=null,mapKey='';
// A few things that only one season brings to a tile.
function seasonTouch(kind,u,v){
 let s=dye<0?1:dye;
 if(s===3){
 if(kind==='pool'){oval(u,v+4,9,5,'#a9dcec');oval(u-1,v+3,7,3,'#d8f1f8');line(u-5,v+5,u+3,v+3,'w');line(u+1,v+7,u+5,v+5,'w')}
 if(kind==='clearing'){oval(u,v+7,4,3,'#83a5c6');oval(u,v+6,4,3,'w');oval(u,v+1,3,2,'w');rect(u-3,v+3,7,1,'r');rect(u+2,v+4,1,3,'r');dot(u-1,v,'k');dot(u+1,v,'k');rect(u,v+1,2,1,'o');rect(u-2,v-3,5,2,'k');rect(u-3,v-2,7,1,'k');line(u-4,v+5,u-7,v+3,'c');line(u+4,v+5,u+7,v+3,'c')}
 if(kind==='well')for(let j=0;j<3;j++)rect(u-4+j-1,v-12-j+1,11-2*j,1,'w');
 if(kind==='camp')for(let j=0;j<5;j++){let w=round(j*.75);rect(u-5-w,v-10+j,2*w+1,1,j<4?'w':'#b9d3e6')}
 }
 if(s===2&&(kind==='camp'||kind==='reserve'))for(let [a,b,q] of kind==='camp'?[[-11,9,3],[-6,12,2]]:[[11,12,3],[7,14,2]]){oval(u+a,v+b,q,q-1,'#a4502a');oval(u+a,v+b-1,q,q-1,'e');rect(u+a,v+b-q,1,q*2-2,'#c26a2c');rect(u+a,v+b-q-1,1,2,'#5d7443')}
 if(s===0&&kind==='camp')for(let k=0;k<6;k++){let a=u-13+k*3,b=v+10+k%2*3;rect(a,b,1,4,'#479a4b');rect(a-1,b-1,3,2,'g');dot(a,b-1,'o')}
 if(s===1&&kind==='camp')for(let k=0;k<3;k++){let a=u-13+k*4,b=v+6+k%2*2;rect(a,b,1,8,'j');oval(a,b-1,2,2,'g');dot(a,b-1,'c')}
}
function mapLand(){
 let list=mapSide?wetHexes:hexes,open=openAreas(),key=[mapSide,areas.filter((_,i)=>areaOpen(i,open)).length,floor(T*8),spotID,open,oneSpot()&&startPlan().spot+1,clockPhase(),weatherAt(),seasonOf(),round(seaAt().level*6),...notices.map(popOf),talesOpen()].join();
 mapImage??=document.createElement('canvas');
 if(key===mapKey)return mapImage;
 mapKey=key;mapImage.width=166;mapImage.height=130;let main=ctx;
 try{
 ctx=mapImage.getContext('2d');rect(0,0,166,130,'#2f86a8');
 for(let i=0;i<60;i++){let a=(i*37)%166,b=(i*53)%130;rect(a+round(sin(T+i)*2),b,3+i%4,1,i%3?'#3d9ab8':'#6cc4d3')}
 for(let a of list){let [u,v]=hexAt(a);oval(u,v+5,18,18,'#5fb9c9')}
 for(let a of list){let [u,v]=hexAt(a);oval(u,v+4,17,17,'#a8e0dd')}
 {let a=157+round(sin(T*.3)*2),v=46;rect(a-5,v+4,11,1,'k');rect(a-4,v+5,9,2,'#81443a');rect(a,v-7,1,11,'k');for(let j=0;j<8;j++)rect(a+1,v-6+j,1+j*.6,1,'w');ripple(a-6,v+8,5,1)}
 for(let a of list){let [u,v]=hexAt(a),s=a[3],spot=s>=0&&s!=='camp',shut=spot&&spotShut(s,open)&&(areaOpen(areaOf(s),open)?true:areas[areaOf(s)].need)||s==='tales'&&!talesOpen()&&TALES;hexTile(u,v,a[2],shut,spot&&s===spotID?3:0,spot&&s===spotID)}
 let phase=clockPhase();if(phase!=='Day')alpha(phase==='Night'?.38:.14,()=>rect(0,0,166,130,phase==='Night'?'#141b4d':'#f3834b'));
 weatherOver(0,0,166,130)
 }finally{ctx=main}
 return mapImage
}
// The sign at the edge of the map that turns it over. It shows a boat on the near side and a tree on the far side.
function sideSign(x,y){
 let fresh=newArea(),z=state.wild?.set,call=z?.ready&&farSide(z.spot)!==!!mapSide||fresh&&(fresh>=LANDS)!==!!mapSide,u=x+9,v=y+9;
 rect(u-1,y+17,3,9,'k');rect(u,y+17,1,8,'d');frame(x,y,19,19,mapSide?'#cfe8a5':'#bfeaf5','k','w',2);
 if(mapSide){rect(u-1,v+1,3,5,'c');oval(u,v-1,5,4,'j');oval(u-1,v-2,3,2,'m')}else{for(let j=0;j<3;j++)rect(u-5+j,v+2+j,11-2*j,1,j?'#ae5f3d':'#e5b27a');rect(u,v-6,1,8,'k');for(let j=0;j<6;j++)rect(u+1,v-5+j,1+j*.7,1,'w');rect(u-6+round(sin(T*2)),v+6,12,1,'s')}
 if(call)callMark(x+10,y-8,z?.ready?'!':'New');
 hit(mapSide?'Back to the land':'River and lake',x-2,y-5,25,32,()=>{mapSide=mapSide?0:1;mapPeek=null;chime(620);if(farSide(spotID)!==!!mapSide){let s=mapSide?farFirst():0;if(s!=null)spotID=s}})
}
art('fishBadge','......kkkk... k...kqqqqkk. qk.kqxxxqqqk .qkqxxxqkqqk ..kqqxxqqqqk .qkqqqqqqqk. qk.kssssskk.. k...kkkkk....');
// Which tab of a spot with both land critters and fish is open. Fish live at five land spots and all of the River and Lake.
let mapFish=false;
const bothAt=s=>!wetSpot(s)&&fishPool(s).length>0,fishTab=(s=spotID)=>bothAt(s)&&(firstTrip()?startOf()==='stream':mapFish),noFishYet=()=>!state.known.some(isFish);
function mapPin(s,u,v){
 let z=state.wild?.set,track=freshTracks(),bob=round(sin(T*4)*1.5);
 if((!firstTrip()||fishTab(s))&&bothAt(s))spr('fishBadge',u,v+9+(noFishYet()&&fishOpen()?round(sin(T*3+s)):0));
 if(z?.spot===s){
 if(z.ready){frame(u-7,v-19+bob,15,15,'r','k','o');txt('!',u,v-16+bob,'w')}
 else{frame(u-9,v-18,19,16,'g','d','h');spr(kitOf(z)[1],u,v-10)}
 return
 }
 if(firstTrip()&&s===spotID){let b=v-19+bob;rect(u-1,b,3,5,'k');for(let j=0;j<6;j++)rect(u-5+j,b+4+j,11-2*j,1,'k');rect(u,b+1,1,5,'g');for(let j=0;j<4;j++)rect(u-3+j,b+5+j,7-2*j,1,'g');return}
 if(track.spot===s&&!z){frame(u+3,v-17,13,13,'h','d','w');spr('signLens',u+9,v-11)}
}
// What a misty tile hides, and what opens it. Everyone found only there is shown as a shadow.
function lockedCard(v){
 let id=mapPeek,park=id==='reserve',old=id==='tales',a=park||old?0:areaOf(id),wet=!park&&!old&&a>=LANDS&&a<OLDAREA,far=old||!park&&!areaOpen(a),have=state.known.length;
 let who=park?[]:kinds.map((k,i)=>i).filter(i=>old?mythic(kinds[i]):wet?sites.some((_,s)=>areaOf(s)===a&&fishPool(s).includes(i))&&!met(kinds[i])&&!fishPool(2).includes(i):far?areas[a]&&!mythic(kinds[i])&&areaOf(sites.findIndex(q=>q[3].includes(i)))===a:sites[id][3].includes(i)&&!sites[startPlan().spot][3].includes(i)).slice(0,2);
 txt(park?'Nature reserve':old?'Deep wood':far?areas[a].name:sites[id][0],X-78,v+6,'j','left');spr('lock',X+36,v+9);txt('Locked',X+78,v+6,'c','right');
 if(park){frame(X-80,v+18,39,43,'p','d','h');spr('leaf',X-61,v+39,2)}
 who.forEach((i,k)=>{let u=X-80+k*40;frame(u,v+18,39,43,'p','d','h');spr(kinds[i],u+19,v+33,1,false,Object.fromEntries(keys(P).map(c=>[c,'c'])));txt('???',u+19,v+47,'b')});
 let l=X-80+40*max(1,who.length)+4,w=X+80-l;
 if(!far)return textBlock(park?menuShut('Reserve')+'.':'Opens after your first catch.',l,v+24,w,'b','left');
 let need=old?TALES:areas[a].need,n=textBlock('Find '+need+' species to '+(old?'hear its stories.':'open it.'),l,v+20,w,'b','left');
 let n2=have+'/'+need,long=w-5-tw(n2);rect(l,v+51,long,8,'b');rect(l+1,v+52,long-2,6,'p');rect(l+1,v+52,round((long-2)*min(1,have/need)),6,'l');txt(n2,X+79,v+51,'j','right')
}
function mapView(){
 let w=wildStock(),eggs=Object.values(w.eggs).reduce((a,b)=>a+b,0),y=modalBox(eggs||firstTrip()?349:337,seasonNames[seasonOf()]+' wildlife map'),z=w.set,fresh=newArea(),found=seasonFind(),out=visitorsOut(),first=firstTrip(),calm=first&&!!state.menus,open=openAreas(),s=spotID,x=X-83,top=y+13;
 if(farSide(s)&&!spotShut(s,open))mapSide=1;
 if(!mapSide&&(farSide(s)||spotShut(s,open)))s=spotID=oneSpot()?startPlan().spot:0;
 let side=mapSide?wetHexes:hexes,sheet=calm?0:fishOpen()||areaOpen(OLDAREA,open);if(mapSide&&!sheet){mapSide=0;s=spotID=0;side=hexes}
 if(mapSide&&(!farSide(s)||spotShut(s,open))){s=farFirst(open)??null;if(s!=null)spotID=s;else mapPeek??=15}
 let both=!first&&bothAt(s),wish=fishTab(s);
 txt(z?z.ready?saysReady(z):saysAt(z).out:first?calm?startPlan().go:'Pick a spot for your first trap':trailOut()?'Lights in the Deep wood!':fresh?placeName(fresh).replace(/^t/,'T')+' is open!':mapSide&&!areaOpen(5)?'The River opens at '+areas[5].need+' species  /  '+state.known.length+' found':both&&freshTracks().spot===s?'Fresh signs here today!':both&&s===ROCKPOOL?tideNote():out.length&&floor(T/5)%4===1?'A wild visitor is waiting to be spotted':!mapSide&&fishOpen()&&noFishYet()&&(floor(T/5)%4===3||!found&&floor(T/5)%2===0)?'Fish live where you see this sign':found&&floor(T/5)%2===0?'Something to pick up at '+sites[found.spot][0]:weatherOpen()&&floor(T/5)%3===2?weatherLine():talesOpen()&&!state.tales?'The Deep wood has old stories to tell':mapSide&&!areaOpen(6)&&floor(T/5)%2?'The Lake opens at '+areas[6].need+' species  /  '+state.known.length+' found':mapSide&&!areaOpen(OLDAREA)&&floor(T/5)%3===1?'The Old Wood opens at '+areas[OLDAREA].need+' species  /  '+state.known.length+' found':mapSide?'River, lake and wood':open<LANDS?areas[open].name+(open>2?' at ':' opens at ')+areas[open].need+' species  /  '+state.known.length+' found':'Fresh tracks today at '+sites[freshTracks().spot][0],X,y,z?.ready?'r':(fresh||trailOut())&&!z?'j':'c');
 frame(X-85,top-2,170,135,'n','a','j');ctx.drawImage(mapLand(),x,top);
 for(let a of side){
 let [u,v]=hexAt(a),id=a[3];if(id==null)continue;
 u+=x;v+=top;
 if(id==='camp')hit('Wildlife supplies',u-14,v-13,29,27,()=>calm?notify(keeperName()+' lent you all you need'):show('outfit'));
 else if(id==='tales'){
 if(talesOpen()){let k=trailOut();hit('Deep wood',u-14,v-13,29,27,()=>openTales());if(k){let b=round(sin(T*4)*1.5);for(let j=0;j<4;j++)if(sin(T*3+j*1.6)>-.2)dot(u+sin(T*.9+j*1.7)*11,v-2+cos(T*1.1+j*2.1)*8,tales[k].light[j%2]);frame(u-7,v-19+b,15,15,tales[k].light[0],'k','w');txt('!',u,v-16+b,'k')}else if(!state.tales)callMark(u+9,v-15,'New')}
 else{let w=tw(TALES)+7;box(u-floor(w/2),v+4,w,11,'k',2);txt(TALES,u,v+6,'g');if(mapPeek===id)for(let j=-17;j<=17;j++){let w=hexHalf(j);if(w>=0){rect(u-w,v+j,2,1,'g');rect(u+w-1,v+j,2,1,'g')}}hit('Locked Deep wood',u-14,v-13,29,27,()=>{mapPeek=id;chime(330)})}
 }
 else if(id==='reserve'){hit('Nature reserve',u-14,v-13,29,27,()=>menuShut('Reserve')?mapPeek=id:door('Reserve',visitReserve)());if(state.reserve?.news.length||state.reserve?.ups?.length){let b=round(sin(T*4)*1.5);frame(u-7,v-19+b,15,15,'l','k','m');txt('!',u,v-16+b,'w')}}
 else{
 let shut=spotShut(id,open);if(!shut)mapPin(id,u,v);else if(!areaOpen(areaOf(id),open)){let q=areas[areaOf(id)].need,w=tw(q)+7;box(u-floor(w/2),v+4,w,11,'k',2);txt(q,u,v+6,'g')}if(mapPeek===id)for(let j=-17;j<=17;j++){let w=hexHalf(j);if(w>=0){rect(u-w,v+j,2,1,'g');rect(u+w-1,v+j,2,1,'g')}}
 hit((shut?'Locked ':'')+sites[id][0],u-14,v-13,29,27,()=>{if(shut){mapPeek=id;return chime(330)}mapPeek=null;spotID=id;chime(520)})
 }
 }
 if(!calm)almanacSign(x+140,top+107);
 if(sheet){sideSign(x+1,top+103);if(!firstTrip())tripSign(x+1,top+45)}
 if(found&&!mapSide){let [u,v]=hexAt(hexes.find(a=>a[3]===found.spot));mapFind(found,x+u,top+v)}
 if(!mapSide)for(let q of out){let [u,v]=hexAt(hexes.find(a=>a[3]===q.spot));mapVisitor(q,x+u,top+v)}
 let v=y+149;frame(X-85,v,170,66,'w','d','g');
 let shutCard=mapPeek!=null&&(mapPeek==='reserve'||(mapPeek==='tales'?!talesOpen():spotShut(mapPeek,open)));if(shutCard)lockedCard(v);
 else if(z){
 spr(kitOf(z)[1],X-65,v+33,2);if(z.ready&&z.kind&&z.trap!==FISHTRAP)trapEyes(X-65,v+33,2);txt(z.ready?saysAt(z).check:saysAt(z).at+sites[z.spot][0],X-45,v+10,'j','left');
 if(z.ready)textBlock(z.trap===FISHTRAP?saysAt(z)[z.kind?'told':'still']:'Something happened at '+sites[z.spot][0]+'!',X-45,v+27,122,'b','left');
 else if(z.quick)textBlock('Something is coming. Go and watch!',X-45,v+27,122,'b','left');
 else{txt('Out for  '+trapClock(z),X-45,v+25,'b','left');trapBar(z,X-45,v+40,122,16)}
 hit('Open trap screen',X-85,v,170,66,openForest)
 }else{
 let wet=wetSpot(s),[name,icon]=sites[s],land=wet||wish&&first?fishPool(s):sites[s][3],pool=!wet&&fishOpen()&&fishPool(s).length?land.concat(fishPool(s)):land,shown=wish?fishPool(s):land,gap=shown.length>4?33:40,track=freshTracks(),seen=land.filter(i=>state.known.includes(kinds[i])).length;
 txt(name,X-78,v+6,'j','left');if(!both){let now=track.spot===s&&!wish;txt(now?'Fresh signs!':areas[areaOf(s)].name+'  '+seen+'/'+land.length,X+78,v+6,now?'r':'c','right')};
 shown.forEach((i,k)=>{
 let u=X-80+k*gap,known=state.known.includes(kinds[i]),n=w.tally?.[kinds[i]]||0;
 frame(u,v+18,gap-1,43,known?wish?'#cdeef2':'#e1f3bc':'p',track.spot===s&&track.kind===kinds[i]?'r':'d','h');
 spr(kinds[i],u+floor(gap/2)-1,v+33,1,false,known?tints[kinds[i]]||{}:Object.fromEntries(keys(P).map(c=>[c,'c'])));
 if(!calm&&easyNow(kinds[i]))goodMark(u+gap-13,v+19);
 if(!calm)daySign(kinds[i],u+gap-13,v+47);txt(known?n?'×'+n:'Seen':'???',u+(calm?20:gap>39?14:10),v+49,'b')
 });
 hit('Critters at '+name,X-85,v,170,66,()=>{if(wish&&!sheet&&!first)return notify(fishWait());if(wish)trapID=FISHTRAP;else if(both&&trapID===FISHTRAP)landTrap();show('odds')});
 if(both){let fish=fishPool(s),got=fish.filter(i=>met(kinds[i])).length;[['Land '+seen+'/'+land.length,'Land critters at '+name,false,47],[sheet?'Fish '+got+'/'+fish.length:'Fish','Fish at '+name,true,47]].forEach(([t,label,f,w],i)=>{let u=i?X+36:X-13,on=wish===f;frame(u,v,w,18,on?f?'#8fdce8':'#b9de7c':'p',on?f?'z':'j':'d','w');txt(t,u+w/2-(f&&!sheet?6:0),v+5,on?'k':'c');if(f&&!sheet)spr('lock',u+w-9,v+8);else if(f&&!wish&&noFishYet()&&!state.wild.fish)callMark(u+w-1,v-10);hit(label,u,v-6,w,24,()=>{mapFish=f;chime(560)})})}
 }
 if(!z&&wish&&!first&&!shutCard){if(!sheet)btn('Fish open at '+FISHNEED+' species',X-85,y+219,170,31,()=>notify(fishWait()),'off','lock');else btn(w.traps[FISHTRAP]?shoreSpot(s)?'Lower your net here':'Cast your rod here':'How to catch fish',X-85,y+219,170,31,()=>{if(!w.traps[FISHTRAP])return openFishNews();trapID=FISHTRAP;openForest()},'green',shoreSpot(s)?'poolNet':'fishingRod')}
 else btn(z?z.ready?saysAt(z).check:saysAt(z).watch:first?startPlan().look:wetSpot(s)?'Cast your rod here':'Set a trap here',X-85,y+219,170,31,()=>{if(!z&&both&&trapID===FISHTRAP)landTrap();openForest();if(calm&&!z)layTrap()},'green',z?kitOf(z)[1]:first&&wish||wetSpot(s)?'fishingRod':'basketTrap');
 // The first trip has one thing to do.
 if(calm)textBlock('Numbers show how many species to find. Tap a misty tile to see more.',X,y+255,166,'j');
 else{
 // Only what is open. The three share the width.
 let bait=!menuShut('Bait'),box=!menuShut('Carrier'),pair=bait||box;btn('Supplies',X-85,y+254,bait&&box?50:pair?84:170,27,()=>show('outfit'),'gold');
 if(bait){doorBtn('Bait','Catch bait',box?X-34:X+1,y+254,box?64:84,27,()=>openHunt(spotID%3));hits.at(-1).label='Catch bait'}
 if(box){doorBtn('Carrier','Carrier'+(carried().length?' '+carried().length:''),bait?X+31:X+1,y+254,bait?54:84,27,()=>show('carrier'));hits.at(-1).label='Carrier'}
 }
 if(eggs){btn('Eggs ×'+eggs,X-85,y+284,68,22,openBasket,'dark','shellEgg');hits.at(-1).label='Egg basket   ×'+eggs;seasonLine(y+291,true)}
 else if(calm&&!w.trips){if(canStart())btn('Choose again',X-85,y+281,170,24,openStart,'gold')}
 else seasonLine(y+(first?290:286))
}
// Opens the trap screen of the current area.
// The first trap has nothing to choose, so the map sets it straight away.
function layTrap(){if(setTrap(spotID,trapID,lureID)){trapDrop=T;fx(trapID===FISHTRAP?'cast':'trap');show('forest')}}
function openForest(){
 let w=wildStock();
 if(!w.set){
 if(!w.traps[trapID]&&w.traps.some(Boolean))trapID=w.traps.findIndex(Boolean);
 if(!lureLeft(lureID)&&w.bait.some(Boolean))lureID=w.bait.findIndex(Boolean)
 }
 // The first trip uses the trap on loan for it, even if the game was closed in between.
 if(!w.set&&canStart()&&state.start&&spotID===startPlan().spot&&w.traps[startPlan().trap])trapID=startPlan().trap;
 let place=areas[areaOf(w.set?.spot??spotID)];if(place.key)w[place.key]=true;
 fitTrap(w.set?.spot??spotID);show('forest')
}
function outfitView(){
 let four0=fishOpen(),y=modalBox(349,'Wildlife supplies'),w=wildStock(),area=areaOf(w.set?.spot??spotID),place=areas[area].name;
 txt(four0?'Traps and rod':'Reusable traps',X-81,y+3,'j','left');spr('coin',X+42,y+6);txt(state.coins,X+81,y+3,'b','right');
 // The fishing rod joins the others once fish can be kept, and the rows close up to make room.
 let four=fishOpen(),step=four?33:36,up=four?1:0;
 function product(i,b){
 let [label,icon,cost,spot]=(b?lures:trapTypes)[i],owned=!b&&w.traps[i],v=y+(b?four?162:151:four?15:19)+i*step;
 frame(X-85,v,170,step-2,owned?'#e2f0bc':'w','d','g');spr(icon,X-72,v+16-up);
 txt(label,X-60,v+6-up,'b','left');
 let where=i<3&&area&&(area<LANDS||area===OLDAREA)?sites[area*3+i][0]:spot;
 // The Buy button starts at X+25, so a long name gets a shorter word in front.
 txt(b?'In bag  ×'+w.bait[i]:i===FISHTRAP?'With a pool net':(owned||tw('Best in '+where)<82?'Best in ':'Suits ')+where,X-60,v+19-2*up,'c','left');
 if(owned)txt(w.set?.trap===i?'Out now':'Owned',X+79,v+13-up,w.set?.trap===i?'r':'j','right');
 else{btn('Buy',X+25,v+3-up,57,27,()=>buyGear(i,b),state.coins>=cost?'green':'off','',cost);hits.at(-1).label='Buy '+label}
 }
 for(let i=0;i<(four?4:3);i++)product(i,false);
 txt('Bait   /   One per attempt',X,y+(four?150:133),'j');
 for(let i=0;i<3;i++)product(i,true);
 doorBtn('Bait','Tools',X-85,y+269,53,29,showBaitShop,'dark');
 btn('Map',X-30,y+269,36,29,()=>show('wild'),'gold');
 btn('To '+place.toLowerCase(),X+8,y+269,77,29,openForest,'green')
}
// Two eyes blinking in the dark of a full trap.
function trapEyes(x,y,s){
 box(x-5*s,y-3*s,10*s,4*s,'n');let shut=T%3<.15;
 for(let d of [-1,1]){rect(x+d*2*s-floor(s/2)-1,y-2*s+(shut?s:0),s+1,shut?1:s+1,'g');if(!shut)rect(x+d*2*s,y-2*s+1,1,s,'k')}
}
function forestView(){
 let w=wildStock(),z=w.set,first=firstTrip(),calm=first&&!!state.menus,s=z?.spot??spotID,area=areaOf(s),y=modalBox(350,areas[area].name);mapSide=+farSide(s);
 forestBanner(y,s,z);trapSign(y,z);
 if(!area&&!menuShut('Bait')&&!(state.menus&&(first||z?.quick)))btn('Catch bait',X+12,y+3,70,21,()=>openHunt(s),'dark','bug');
 if(z){
 if(z.quick&&!z.ready){
 frame(X-85,y+87,170,51,'j','n','m');spr('tick',X-62,y+101,2);txt(saysAt(z).set,X+9,y+94,'w','center',2);txt(kitOf(z)[0]+' at '+sites[s][0],X,y+113,'y');txt(baitOf(z)[0]+' used as bait',X,y+125,'w');
 let step=floor((now()-z.start)/2200);
 frame(X-85,y+144,170,78,'n','a','t');ctx.save();ctx.beginPath();ctx.rect(X-83,y+147,166,71);ctx.clip();keeperArt(X-52,y+226,2);ctx.restore();textBlock(['Shh! Stay very quiet...',(z.spot===startPlan().spot?startPlan():firstStarts.wood).hush,'It smells the '+baitOf(z)[0].toLowerCase()+'!','Nearly there...'][min(3,step)],X+33,y+180,94,'w');
 textBlock('Somebody is already close by! Later catches can take a while longer.',X,y+234,160,'b');btn('Back to map',X-85,y+268,170,29,()=>show('wild'),'gold');return
 }
 if(!z.ready){
 let fresh=T-trapDrop<1.4&&floor((T-trapDrop)*7)%2===0;
 frame(X-85,y+87,170,51,fresh?'l':'j','n',fresh?'y':'m');
 spr('tick',X-62,y+101,2);let up=z.away?5:0;txt(saysAt(z).set,X+9,y+94-up,'w','center',2);
 txt(kitOf(z)[0]+' at '+sites[s][0],X,y+113-up,'y');if(z.away)txt(z.away+' kept away',X,y+126,'u');
 let whose=seekFor(z);txt(z.pair!=null?whose?(z.trap===FISHTRAP?'With water from ':'With bedding from ')+petName(whose):'Looking for a partner':baitOf(z)[0]+' used as bait',X,y+125-(up&&8),'w');
 frame(X-85,y+142,170,72,'n','a','t');txt('Out for',X,y+147,'u');
 txt(trapClock(z),X,y+158,'w','center',2);
 trapBar(z,X-73,y+178,146,18);txt(trapMood(z),X,y+201,'y');
 textBlock('You can leave now. '+saysAt(z).keeps+' while the game is closed.',X,y+220,160);
 txt(z.short?'Later catches can take a while longer.':z.dawn?saysAt(z).day:'The odds climb as you wait.',X,y+250,'j');
 btn('Back to map',X-85,y+268,83,29,()=>show('wild'),'gold');
 btn('Done',X+2,y+268,83,29,dismiss)
 }else{
 if(z.trap===FISHTRAP)return biteCard(y,z);
 txt(sites[s][0]+'   /   '+trapTypes[z.trap][0],X,y+93,'c');
 frame(X-83,y+114,166,81,'w','d','g');
 if(z.kind){spr(trapTypes[z.trap][1],X+round(sin(T*26)*(T%1.6<.5?2:0)),y+140,3);trapEyes(X+round(sin(T*26)*(T%1.6<.5?2:0)),y+141,3)}else spr('leaves',X,y+140,2);
 txt(z.kind?'Something is inside!':'The trap is empty',X,y+176,'j');
 textBlock(z.kind?carrierFull()?'Your carrier is full. Find a home for someone or set one free first.':z.pair!=null&&seekFor(z)?'Could this be a partner for '+petName(seekFor(z))+'?':'Two bright eyes are looking back at you.':z.pair!=null?'Nobody came this time. Let\'s try again. Bedding costs nothing.':'Nobody came this time. Keep the trap and try fresh bait in another spot.',X,y+209,153);
 btn(!z.kind?'Reset trap':carrierFull()?'Open carrier':'Open the trap',X-85,y+268,170,29,()=>{if(z.kind&&carrierFull())return show('carrier');if(collectTrap())show(z.kind?'catch':'forest')},'green',z.kind&&carrierFull()?'carrier':'basketTrap')
 }
 return
 }
 // The rod needs water, so other spots go back to an ordinary trap.
 let wet=wetSpot(s),kits=fishOpen()&&fishPool(s).length?4:3;fitTrap(s);fitLure();
 let soon=soonTrip(),four=!calm&&awayOpen(),off=four?awayFor(s,trapID):'',{rate,pool,weights}=oddsAt(s,trapID,lureID,now(),off),best=kinds[pool[weights.indexOf(max(...weights))]];
 // With something to keep away there are four rows, a little lower than the usual three.
 function choice(row,title,icon,label,step,ok=true,go=()=>step(1)){
 let v=four?y+85+row*27:y+88+row*34,h=four?26:32,d=four?3:0;
 frame(X-85,v,170,h,'w','d','g');
 if(calm){spr(icon,X-64,v+15);txt(title.split(' ')[0],X-45,v+11,'c','left');txt(label,X+77,v+11,'b','right');return}
 btn('-',X-83,v+2,25,h-5,()=>step(2),'gold');hits.at(-1).label='Previous '+title.split(' ')[0];
 btn('+',X+58,v+2,25,h-5,()=>step(1),'gold');hits.at(-1).label='Next '+title.split(' ')[0];
 spr(icon,X-44,v+15-d);
 txt(title,X+10,v+4-(d&&1),ok?'c':'r');txt(label,X+10,v+16-d,'b');
 hit(title,X-58,v,116,h,go)
 }
 choice(0,'Spot',sites[s][1],sites[s][0],d=>spotID=area*3+(s%3+d)%3);
 let kit=kitAt(trapID,s),fishy=trapID===FISHTRAP;
 choice(1,(fishy?shoreSpot(s)?'Net':'Rod':'Trap')+(w.traps[trapID]?' / owned':' / buy first'),kit[1],kit[0],d=>{if(wet)return notify('Only a rod works in deep water');trapID=(trapID+(d===2?kits-1:1))%kits},w.traps[trapID]);if(kits===4&&trapID!==FISHTRAP&&!w.traps[3])callMark(X+79,four?y+111:y+122);
 let bugs=isLive(lureID),held=lureLeft(lureID),baits=lureCount(trapID),lure=lureOf(lureID);
 choice(2,'Bait / '+(bugs&&!held?'jar empty':held+(bugs?' in the jar':' left')),lure[1],lure[0],d=>lureID=(lureID+(d===2?baits-1:1))%baits,held>0);if(bugs)hits.filter(h=>h.label.startsWith('Bait /')).at(-1).label='Live bait';
 if(four){choice(3,off?'Keep away / '+(tw('Keep away / '+off)>108?off.split(' ').at(-1).replace(/^./,c=>c.toUpperCase()):off):'Keep away',off?keepAway[off][1]:'paw',off?keepAway[off][0]:'Nobody',d=>awayStep(s,trapID,d),true,()=>openAway(true));hits.filter(h=>h.label.startsWith('Keep away')).at(-1).label='Keep away'}
 frame(X-85,y+195,170,48,'a','n','t');
 let known=state.known.includes(best);
 txt(first?'First catch guaranteed':soon?'A new species, guaranteed':dawnTrip()?'First today: sure catch in 2 min':rate+'% catch chance in 3 hours',X,y+203,'w');
 txt(first?'In less than ten seconds!':soon?'In about ten minutes':'Likely find   '+(known?best:'someone new'),X,y+219,'y');
 if(calm)txt('Who will it be?',X,y+232,'u');
 else{hit('See catch odds',X-85,y+195,170,48,()=>show('odds'));txt('Tap to see who lives here',X,y+232,'u')}
 let ready=w.traps[trapID]&&held>0,hunt=bugs&&!held&&w.traps[trapID],need=[!w.traps[trapID]&&kit[0],!held&&(bugs?lure[0].toLowerCase():lure[0])].filter(Boolean);
 txt(ready?fishy?'Ready! Tap '+(shoreSpot(s)?'Lower net':'Cast')+' to begin':'Ready! Tap Set trap to begin':(hunt?'Catch first / ':'Buy first / ')+need.join(', '),X,y+250,ready?'j':'r');
 if(first&&state.menus)btn('Map',X-85,y+266,74,32,()=>show('wild'),'gold');else{
 let lone=seekers(),w=lone.length?30:38;btn('Buy',X-85,y+266,w,32,()=>show('outfit'),'gold');btn('Map',X-83+w,y+266,lone.length?28:34,32,()=>show('wild'),'gold');
 if(lone.length){btn('',X-23,y+266,26,32,()=>openSeek(lone.includes(tank())?tank():lone[0]),'gold');spr('heart',X-10,y+282);hits.at(-1).label='Find a partner'}
 }
 let wide=!(first&&state.menus)&&seekers().length?80:94;btn(ready?fishy?shoreSpot(s)?'Lower net':'Cast':'Set trap':hunt?'Catch some':'Get supplies',X+85-wide,y+266,wide,32,()=>{
 if(hunt)return openHunt(lureID-3);if(!ready)return show('outfit');
 layTrap()
 },'green',ready?kit[1]:'basketTrap')
}
let tideFrom='forest';
// ---- Night critters: who they are, and the best way to find each one from the places that are open.
const nightOwls=()=>kinds.filter(k=>profileOf(k).nocturnal),wakeHour=p=>profileOf(p.kind).nocturnal?'9 pm':'9 am';
// ---- The weather sign on the map, and its forecast.
let spellPick=0;
const weatherLine=()=>skyName(weatherPart())+' until '+clockText(partStart(weatherPart()+1));
// The sign on the map leads to three pages with tabs between them: the weather, the season and night critters.
function almanac(){
 let w=wildStock(),list=[];if(menuShut('Map')||firstTrip()&&state.menus)return list;
 if(weatherOpen())list.push(['Weather','weather',openWeather,!w.sky]);if(seasonOpen())list.push(['Seasons','season',()=>openSeason(),state.season?.seen!==seasonKey()]);
 list.push(['Night','night',openNight,!w.owls]);return list
}
function openAlmanac(){let list=almanac();(list.find(a=>a[3])||list[0])?.[2]()}
function almanacTabs(x,y){
 let list=almanac(),n=list.length;if(n<2)return btn('Wildlife map',x,y,170,27,()=>show('wild'),'gold','map');
 let w=floor((172-n*2)/n);list.forEach(([s,k,go,fresh],i)=>{let u=x+i*(w+2),on=panel===k;btn(s,u,y,w,27,()=>{if(!on)go()},on?'green':'gold');if(fresh&&!on)callMark(u+w-9,y-5,'New')})
}
// A green arrow for a critter that is easier to catch now, because of the weather, the season or the Nature Week. The odds page says why.
const easyNow=k=>suits(k)||inPrime(k)||weekBoost(k)>1;
function goodMark(x,y){box(x,y,11,11,'k',1);rect(x+1,y+1,9,9,'l');rect(x+1,y+1,9,1,'m');for(let j=0;j<3;j++)rect(x+5-j,y+3+j,1+j*2,1,'w');rect(x+4,y+6,3,2,'w')}
function almanacSign(x,y){
 let open=weatherOpen(),kind=open?weatherAt():'sun',night=!open||!!(weatherPart()%2);
 rect(x+11,y+18,3,6,'k');rect(x+12,y+18,1,5,'d');frame(x,y,25,20,night?'#2b2f66':'#bfeaf5','k',night?'#7f8fdc':'w',2);weatherIcon(kind,x+12,y+10,night);
 if(almanac().some(a=>a[3]))callMark(x+12,y-9,'New');hit('Almanac',x-3,y-4,30,28,openAlmanac)
}
function openWeather(){if(menuShut('Map'))return notify(menuShut('Map'));wildStock().sky=true;spellPick=0;show('weather');save()}
function partName(id,i){
 if(!i)return 'Now';
 let at=new Date(partStart(id)),d=new Date(now()),days=round((Date.UTC(at.getFullYear(),at.getMonth(),at.getDate())-Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()))/DAY);
 return days===0?id%2?'Tonight':'Today':days===1?id%2?'Tomorrow night':'Tomorrow':at.toLocaleDateString('en-GB',{weekday:'long'})
}
function weatherView(){
 let y=modalBox(337,'Weather'),x=X-85,first=weatherPart(),id=first+spellPick,kind=weatherOf(id),night=!!(id%2);
 frame(x,y,170,72,'a','n','j');ctx.save();ctx.beginPath();ctx.rect(x+3,y+3,164,66);ctx.clip();gardenView(x+3,y+3,164,66,kind,spellPick?night?'Night':'Day':clockPhase(),seasonOf(partStart(id)+1));ctx.restore();
 txt(spellPick?skyName(id)+' from '+clockText(partStart(id))+' to '+clockText(partStart(id+1)):weatherLine(),X,y+77,'b');
 for(let i=0;i<4;i++){
 let u=x+i%2*86,v=y+90+floor(i/2)*36,j=first+i,on=i===spellPick;
 frame(u,v,84,34,on?'#e1f3bc':'w',on?'j':'d',on?'m':'g');txt(partName(j,i),u+42,v+5,on?'j':'c');
 let s=skyName(j),wide=tw(s)+18;weatherIcon(weatherOf(j),u+42-round(wide/2)+6,v+22,!!(j%2));txt(s,u+42-round(wide/2)+17,v+18,'b','left');
 hit(partName(j,i),u,v,84,34,()=>{spellPick=i;chime(520)})
 }
 let list=kinds.filter(k=>skyLikes[k]===kind),step=170/list.length;
 frame(x,y+165,170,55,'w','d','g');txt('Easier to catch in this weather',X,y+171,'j');
 list.forEach((k,i)=>{let u=round(x+step*(i+.5)),known=met(k);spr(k,u,y+194,1,false,known?tints[k]||{}:Object.fromEntries(keys(P).map(c=>[c,'c'])));if(!known)txt('?',u,y+207,'c')});
 textBlock('Your trap counts the weather when you set it. Each spell of rain also fills your barrel.',X,y+226,162,'b','center',10);
 almanacTabs(x,y+262)
}
let nightTab=0,nightPage=0,tripMemo={};
function openNight(){if(menuShut('Map'))return notify(menuShut('Map'));wildStock().owls=true;show('night');save()}
// A small moon or sun, so each card says when its critter is awake.
function daySign(k,x,y){
 let dark=profileOf(k).nocturnal;box(x,y,11,11,'k',1);rect(x+1,y+1,9,9,dark?'#2b2f66':'#7fd0ea');
 if(dark){oval(x+5,y+5,3,3,'h');oval(x+7,y+4,3,3,'#2b2f66')}else{oval(x+5,y+5,2,2,'g');for(let [a,b] of [[5,1],[5,9],[1,5],[9,5],[2,2],[8,2],[2,8],[8,8]])rect(x+a,y+b,1,1,'g')}
}
// The open spot, trap and bait with the best odds for one species. Fresh signs and tides count, so it is worked out again each minute.
function bestTrip(k){
 let open=openAreas(),id=kinds.indexOf(k),key=[k,open,fishOpen(),weatherOpen(),floor(now()/60000)].join();if(tripMemo[k]?.key===key)return tripMemo[k].best;
 let best=null,spots=0;sites.forEach((q,s)=>{let nets=[0,1,2,3].filter(j=>dwellers(s,j).includes(id)&&(j!==FISHTRAP||fishOpen()));if(!nets.length||spotShut(s,open))return;spots++;
 for(let j of nets)for(let b=0;b<3;b++){let {pool,weights,rate,sum}=chances(s,j,b),odds=rate*weights[pool.indexOf(id)]/sum;if(!best||odds>best.odds)best={s,j,b,odds}}});
 if(best)best.more=spots-1;tripMemo[k]={key,best};return best
}
function goTrip(k){
 if(mythic(k))return openTales(k);if(farHome(k))return openTrips();
 let q=bestTrip(k);if(!q)return;
 if(state.wild?.set)return show('wild');
 spotID=q.s;trapID=q.j;lureID=q.b;let place=areas[areaOf(q.s)];if(place.key)wildStock()[place.key]=true;show('forest')
}
function nightView(){
 let y=modalBox(347,'Night critters'),x=X-85,owls=nightOwls();
 ['How it works','Where to look'].forEach((s,i)=>btn(s,x+i*86,y,84,22,()=>nightTab=i,nightTab===i?'green':'gold'));
 if(!nightTab){
  let k=owls.find(met)||owls[0],shade=met(k)?{}:Object.fromEntries(keys(P).map(c=>[c,'k'])),h=new Date(now()).getHours(),dark=h>=21||h<9;
  frame(x,y+27,170,62,'k','n','t');rect(x+3,y+30,82,56,'#7fd0ea');rect(x+85,y+30,82,56,'#232a5c');rect(x+3,y+70,82,16,'l');rect(x+85,y+70,82,16,'n');rect(x+3,y+70,82,2,'m');rect(x+85,y+70,82,2,'a');
  oval(x+16,y+42,6,6,'g');oval(x+15,y+41,4,4,'h');oval(x+154,y+43,6,6,'h');oval(x+158,y+41,6,6,'#232a5c');for(let i=0;i<7;i++)if(sin(T*2+i*2)>-.5)dot(x+92+i*8,y+34+i*7%19,'w');
  petSprite({kind:k,coat:0},x+44,y+66,1,false,shade,true);txt('z',x+58,y+50+sin(T*2),'w');txt('z',x+64,y+43+sin(T*2),'w');
  petSprite({kind:k,coat:0},x+126+round(sin(T*.8)*9),y+66-round(abs(sin(T*3))*2),1,cos(T*.8)<0,shade,false);
  txt('Asleep by day',x+44,y+76,'k');txt('Awake at night',x+126,y+76,'w');
  txt('Now '+clockText()+'.  '+(dark?'Night':'Day')+' critters are awake.',X,y+94,'j');
  [[v=>daySign('Snail',x+8,v),'Night critters wake at 9 pm and sleep from 9 am. The word for this is nocturnal.'],
   [v=>daySign('Frog',x+8,v),'On the map, a moon marks a night critter. A sun marks one that is up by day.'],
   [v=>spr('basketTrap',x+14,v+6),'You can catch either kind at any hour. The spot, trap and bait are what matter.'],
   [v=>spr('food',x+14,v+6),'Sleeping critters cannot be fed. Leave breakfast out and they eat it when they wake.']].forEach(([art,s],i)=>{
   let v=y+107+i*41;frame(x,v,170,39,'w','d','g');art(v+14);textBlock(s,x+28,v+5,138,'b','left',10)});
 }else{
  let list=owls.slice(nightPage*5,nightPage*5+5),found=owls.filter(met).length;txt(found+' of '+owls.length+' found',X,y+28,'c');
  list.forEach((k,i)=>{
   let v=y+40+i*39,known=met(k),old=mythic(k),away=farHome(k),q=old||away?null:bestTrip(k),ready=old?talesOpen():away?tripsOpen():!!q,name=known?k:'Mystery critter';
   frame(x,v,170,37,known?'#e1f3bc':'w',known?'j':'d',known?'m':'g');spr(k,x+17,v+19,1,false,known?tints[k]||{}:Object.fromEntries(keys(P).map(c=>[c,'c'])));txt(name,x+34,v+4,'b','left');
   if(ready){
    txt(away?tripPlaces[away].name:old?'Deep wood':sites[q.s][0]+(q.more?'  +'+q.more+' more':''),x+34,v+15,'j','left');
    txt(away?'Comes with Juniper':old?'Follow its story':(q.j===FISHTRAP?shoreSpot(q.s)?'Net':'Rod':trapTypes[q.j][0].split(' ')[1].replace(/^./,c=>c.toUpperCase()))+' and '+lures[q.b][0].toLowerCase(),x+34,v+26,'c','left');
    btn('Go',x+136,v+6,31,25,()=>goTrip(k),'green');hits.at(-1).label='Find '+name+(known?'':' '+(nightPage*5+i+1))
   }else{
    let home=old?-1:areaOf(spotsFor(kinds.indexOf(k))[0]),brook=isFish(k)&&!isSea(k)&&home<LANDS,need=old?TALES:brook?6:areas[home].need;
    txt(old?'Deep wood':brook?'Brook':areas[home].name,x+34,v+15,'c','left');txt('Opens at '+need+' species',x+34,v+26,'c','left');spr('lock',x+151,v+18)
   }
  });
  textBlock('The best choices right now. Tap Go to set them up.',x+2,y+241,116,'b','left',10);btn('Page '+(nightPage+1)+'/'+Math.ceil(owls.length/5),X+35,y+239,50,24,()=>nightPage=(nightPage+1)%Math.ceil(owls.length/5),'green');hits.at(-1).label='More night critters'
 }
 almanacTabs(x,y+277)
}
function openTides(){if(panel!=='tides')tideFrom=panel||'wild';show('tides')}
// Today's tide as a picture: a day of sea from left to right, with the dry spells marked.
function tidesView(){
 let y=modalBox(334,'Tides'),q=seaAt(),x=X-80,wide=160,top=y+22,tall=92,n=now(),turns=tideTurns(n,5),age=moonAge(),at=h=>top+tall/2-6-h*30;
 txt(tideNote(),X,y+3,q.low?'j':'b');
 frame(X-83,top-3,166,tall+6,'a','n','z');rect(x,top,wide,tall,'#a6dcec');
 for(let i=0;i<wide;i++){
 let t=n+i/wide*DAY,s=seaAt(t),v=round(at(s.level)+sin(T*1.6+i/5)*.8),hour=new Date(t).getHours(),dark=hour<6||hour>=21;
 if(dark)rect(x+i,top,1,tall,'#2b2f66');else if(hour<8||hour>=19)rect(x+i,top,1,tall,'#f2c8a4');
 if(s.low)rect(x+i,top+tall-20,1,20,i%2?'#efd595':'#e3c37f');
 rect(x+i,v,1,s.low?max(0,top+tall-19-v):top+tall-v,'#308db2');rect(x+i,v,1,3,'#55cadd');rect(x+i,v,1,1,'w')
 if(s.low)rect(x+i,top+tall-19,1,1,'#fbe9b8')
 }
 for(let i=0;i<9;i++)if(sin(T*2+i)>0){let t=new Date(n+(i*17+4)/wide*DAY).getHours();if(t>=21||t<6)dot(x+i*17+4,top+4+(i*5)%16,'w')}
 // Each dry spell carries its own start and end times.
 let from=q.low?n:null;for(let a of [...turns,{at:n+DAY,low:false,end:true}]){if(a.low)from??=a.at;else if(from!=null){let u=x+(from-n)/DAY*wide,e=x+min(1,(a.at-n)/DAY)*wide;if(e-u>16){spr('shell',clamp((u+e)/2,x+8,x+wide-8),top+tall-9)}from=null}}
 {let v=round(at(q.level));rect(x,top,1,tall,'r');rect(x+1,v-4,5,5,'k');rect(x+2,v-3,3,3,'g');txt('Now',x+4,top+3,new Date(n).getHours()>=21||new Date(n).getHours()<6?'w':'r','left')}
 for(let h of [6,12,18]){let u=x+round(h/24*wide);rect(u,top+tall-3,1,3,'k');txt(clockText(n+h*HR),u,top+tall+6,'c')}
 let list=[];from=q.low?n:null;for(let a of turns){if(a.low)from=a.at;else if(from!=null){list.push([from,a.at]);from=null}}
 let v=top+tall+19;list.slice(0,2).forEach(([a,b],i)=>{let u=X-85+i*86,on=a<=n;frame(u,v,84,31,on?'#e1f3bc':'w',on?'j':'d','h');txt(on?'Low tide now':i&&!q.low||i===1?'Then':'Next low tide',u+42,v+5,on?'j':'c');txt((on?'until ':clockText(a)+' to ')+clockText(b),u+42,v+17,'b')});
 frame(X-85,v+35,170,50,'#2b2f66','z','#7f8fdc');moonDisc(X-64,v+60,13,age);
 txt(moonNames[round(age*8)%8],X-43,v+41,'g','left');textBlock(q.spring?'A strong pull. The sea goes out further, so beach finds are more likely.':'The sea goes out furthest at a new or full moon.',X-43,v+53,122,'w','left',10);
 textBlock('Set a trap at the Rock pool while the tide is low. '+(tideKinds.filter(met).length>1?'Several shore animals are':met('Hermit crab')?'Hermit crabs are':'A shy beach critter is')+' at least 3 times as likely then.',X,v+91,164,'b','center',10);
 btn('Back',X-85,y+264,84,27,()=>show(tideFrom),'gold');btn('Rock pool',X+1,y+264,84,27,()=>{if(state.wild?.set)return show('wild');spotID=ROCKPOOL;openForest()},'green','shell')
}
function oddsView(){
 fitTrap(spotID);fitLure();
 let y=modalBox(330,sites[spotID][0]),soon=soonTrip(),{rate,pool,weights,sum}=oddsAt(spotID,trapID,lureID,now(),awayFor(spotID,trapID)),last=weights.findLastIndex(Boolean),first=firstTrip(),track=freshTracks();
 txt(kitAt(trapID,spotID)[0]+'  /  '+lureOf(lureID)[0],X,y+3,'c');
 let used=0;
 pool.forEach((id,i)=>{
 let step=pool.length>4?30:pool.length>3?36:42,v=y+18+step*i,k=kinds[id],known=state.known.includes(k),night=profileOf(k).nocturnal;
 let pct=i===last?rate-used:round(rate*weights[i]/sum);used+=pct;
 frame(X-85,v,170,step-2,known?'#e1f3bc':'w',track.spot===spotID&&track.kind===k?'r':'d','g');spr(k,X-65,v+step/2-1,1,false,known?tints[k]||{}:Object.fromEntries(keys(P).map(c=>[c,'c'])));
 txt(known?k:'Not found yet',X-44,v+step/2-11,'b','left');txt(!weights[i]&&!soon?'Kept away this time':track.spot===spotID&&track.kind===k?'Fresh signs!':suits(k)&&inPrime(k)?'Just the time for it!':suits(k)?likesLine():inPrime(k)?'Loves '+seasonNames[seasonOf()].toLowerCase():weekBoost(k)>1?'Its Nature Week is on!':night?'Night explorer':isSea(k)?'Needs a seawater tank':isFish(k)?'Needs a water tank':'Day explorer',X-44,v+step/2+1,track.spot===spotID&&track.kind===k?'r':'c','left');
 if(inPrime(k))spr('smS'+seasonOf(),X+(suits(k)?36:49),v+step/2-5);if(suits(k)&&(weights[i]||soon))weatherIcon(weatherAt(),X+49,v+step/2-1,!!(weatherPart()%2));
 txt(first?'?':pct+'%',X+76,v+step/2-5,'j','right')
 });
 txt(first?'Your first catch is guaranteed':soon?'This catch is always someone new':dawnTrip()?'The first '+(trapID===FISHTRAP?'try':'trap')+' today always works':'Nobody comes   '+(100-rate)+'%',X,y+170,'c');
 if(spotID===ROCKPOOL){let q=seaAt();frame(X-85,y+180,170,32,q.low?'y':'w',q.low?'j':'d','h');spr('drop',X-74,y+195);txt(tideNote(),X-64,y+185,'b','left');txt(q.low?(trapID===FISHTRAP?'Two are ':met('Hermit crab')?'Hermit crabs are ':'One visitor is ')+crabLuck()+' times as likely':'The pool is under water for now',X-64,y+198,q.low?'j':'c','left');hit('Tide times',X-85,y+180,170,32,openTides)}
 else textBlock(seasonOpen()?'Traps, bait, signs, weather and the season change who comes.':weatherOpen()?'Traps, bait, signs and the weather change who comes.':'Approximate odds. Traps, bait and fresh signs change who comes.',X,y+186,156);
 frame(X-85,y+214,170,29,'#2b2f66','z','#7f8fdc');spr('moon',X-72,y+228);txt(moonChance()>MOONLIT?'Moonlit chance is up to '+round(moonChance()*100)+'%':'1 catch in '+round(1/MOONLIT)+' is Moonlit',X-3,y+224,'w');frame(X+68,y+221,13,15,'w','k','w',1);txt('?',X+75,y+225,'z');hit('About Moonlit',X-85,y+214,170,29,()=>openMoon());
 btn('Map',X-85,y+250,56,31,()=>show('wild'),'gold');btn('To '+placeName(areaOf(spotID)).toLowerCase(),X-27,y+250,112,31,openForest,'green',kitAt(trapID,spotID)[1])
}
function openBasket(){
 let w=wildStock(),first=kinds.findIndex(k=>w.eggs[k]);
 if(first>=0&&!w.eggs[kinds[eggID]])eggID=first;
 show('basket')
}
