// The page, the palette and the drawing helpers: rect, oval, frame, text, buttons and panels.
'use strict';
// Pixel renderer. Colour keys are shared by all the in-file sprites.
const canvas=document.querySelector('canvas'),ui=document.querySelector('#ui'),file=document.querySelector('#file');
let ctx=canvas.getContext('2d'),W,H,X,Y,T=0,scale,back;
const P={k:'#30212d',b:'#523038',c:'#81443a',d:'#ae5f3d',e:'#da8346',f:'#f7ac59',g:'#ffd674',h:'#fff1b2',w:'#fff9dc',p:'#eeb692',r:'#dd4f3d',o:'#ff7952',i:'#ffb59a',n:'#1d393b',a:'#23554a',j:'#327446',l:'#61a43f',m:'#9ed443',y:'#ddee75',t:'#399982',v:'#72ca9b',u:'#95edcf',z:'#215878',s:'#308db2',q:'#55cadd',x:'#a1eafa',I:'#d9a0dc',J:'#9a62b0',A:'#515062',B:'#80778a',C:'#b6aba5',D:'#eddbb2',E:'#ffd3d6',F:'#f3a3b4',G:'#d2577c',H:'#dd9a7c'};
const floor=Math.floor,round=Math.round,min=Math.min,max=Math.max,abs=Math.abs,sin=Math.sin,cos=Math.cos,clamp=(x,a,b)=>max(a,min(x,b)),keys=Object.keys;
// While fineness is above 1, art snaps to that many steps per pixel instead of whole pixels.
let fineness=1,dye=-1,dyeAs='land';
function fine(n,fn){let old=fineness;fineness=n;try{return fn()}finally{fineness=old}}
function rect(x,y,w,h,c){if(w<=0||h<=0)return;c=P[c]||c;ctx.fillStyle=dye<0?c:dyeInk(c);if(fineness>1){let f=fineness,a=round(x*f)/f,b=round(y*f)/f;ctx.fillRect(a,b,max(1/f,round((x+w)*f)/f-a),max(1/f,round((y+h)*f)/f-b));return}ctx.fillRect(round(x),round(y),round(w),round(h))}
function dot(x,y,c){rect(x,y,1,1,c)}
// Neighbouring pixels of one colour are drawn as one block, which is much quicker and looks exactly the same. That only holds while every edge falls on
// a whole pixel of the screen. In a turned picture, one that is growing, or bold text, each pixel is still drawn by itself.
const plainRect=rect;
function joins(size=1){
 let n=size*fineness;if(n<1||n%1||rect!==plainRect)return false;
 let m=ctx.getTransform?.();return !m||!m.b&&!m.c&&m.a/fineness%1===0&&m.d/fineness%1===0&&m.e%1===0&&m.f%1===0
}
// The blocks of a picture, as [column, row, columns, rows, colour]. rows holds strings, or the same as lists.
function blocksOf(rows,blank='.'){
 let out=[],above=new Map;
 rows.forEach((row,j)=>{let here=new Map;for(let i=0;i<row.length;){let c=row[i],n=i+1;while(n<row.length&&row[n]===c)n++;if(c!==blank){let k=i*99+n,a=above.get(k);if(a&&a[4]===c)a[3]++;else out.push(a=[i,j,n-i,1,c]);here.set(k,a)}i=n}above=here});
 return out
}
// Scenery that never moves, such as ferns and wallpaper, is copied from a small picture of itself once it has been drawn twice. The key must name everything
// that changes how it looks, and every pixel must be opaque or lie on one that is. The box is [left, top, width, height], and may be a function.
const copyStore=new Map(),COPYMOST=150;
function copyOf(key,box,fn){
 if(fineness>1||dye>=0||!joins())return fn();
 let m=ctx.getTransform?.(),n=m?m.a:1;if(m&&(n<1||m.d!==n))return fn();
 key+='@'+n;let a=copyStore.get(key);copyStore.delete(key);
 if(!a){
 copyStore.set(key,{});if(copyStore.size>COPYMOST){let [old,b]=copyStore.entries().next().value;copyStore.delete(old);if(b.image)b.image.width=b.image.height=0}
 return fn()
 }
 copyStore.set(key,a);let [x,y,w,h]=typeof box==='function'?box():box;if(x%1||y%1||w<1||h<1)return fn();
 if(!a.image){
 let image=document.createElement('canvas'),main=ctx;image.width=w*n;image.height=h*n;
 try{ctx=image.getContext('2d');ctx.setTransform?.(n,0,0,n,-x*n,-y*n);fn();a.image=image}finally{ctx=main}
 }
 ctx.drawImage(a.image,x,y,w,h)
}
function oval(x,y,a,b,c){
 let wide=i=>round(a*Math.sqrt(1-i*i/(b+.45)**2)),join=b>1&&joins();
 for(let i=-b;i<=b;){let q=wide(i),n=1;if(join)while(i+n<=b&&wide(i+n)===q)n++;rect(x-q,y+i,2*q+1,n,c);i+=n}
}
function line(x,y,u,v,c,w=1){let m=max(1,abs(u-x),abs(v-y));for(let i=0;i<=m;i++)rect(x+(u-x)*i/m,y+(v-y)*i/m,w,w,c)}
function box(x,y,w,h,c,r=2){rect(x+r,y,w-2*r,h,c);rect(x,y+r,w,h-2*r,c);if(r>=2)rect(x+1,y+1,w-2,h-2,c)}
function frame(x,y,w,h,c='h',edge='d',top='w',r=2){box(x,y+1,w,h,'k',r);box(x,y,w,h,'k',r);box(x+1,y+1,w-2,h-2,edge,r);box(x+1,y+1,w-2,h-4,top,r);box(x+2,y+3,w-4,h-6,c,1)}
function alpha(a,fn){ctx.save();ctx.globalAlpha*=a;fn();ctx.restore()}
function rng(seed){return (limit=1)=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return floor(seed/4294967296*limit)}}
const F={};
function glyphs(str,patterns){patterns.split(' ').forEach((p,i)=>{let w=parseInt(p[0],16),rows=p.slice(1).match(/../g);F[str[i]]=[w,rows.map(a=>parseInt(a,16))]})}
glyphs("ABCDEFGHIJKLMNOPQRSTUVWXYZ","5040a11111f1111 51e12121e11111e 50e11101010110e 51c12111111121c 51f10101c10101f 51f10101c101010 50e11101711110e 51111111f111111 307020202020207 50702020212120c 511121418141211 51010101010101f 5111b1515111111 511191915131311 50e11111111110e 51e1111111e1010 50e11111115120d 51e1111111e1211 50e11100e01110e 51f040404040404 51111111111110e 51111110a0a0404 511111115151b11 511110a040a1111 511110a04040404 51f01020408101f")
glyphs("abcdefghijklmnopqrstuvwxyz","400000601070907 408080a0d09090e 400000609080906 40101050b090907 4000006090f0807 40304040e040404 4000007090907010e 408080a0d090909 101000101010101 3010001010101010502 40808090a0c0a09 202020202020201 500001a15151515 400000a0d090909 400000609090906 400000e09090e080808 4000007090907010101 300000506040404 40000070806010e 302020702020203 400000909090b05 5000011110a0a04 50000111515150a 50000110a040a11 40000090909070106 400000f0204080f")
glyphs("0123456789","50e11111111110e 302060202020207 50e11010608101f 50e11010601110e 51212121f020202 51f101e0101110e 50608101e11110e 51f010202040404 50e11110e11110e 50e11110f01020c")
glyphs(" .,!?'-+/():%&×\"","200000000000000 101000000000001 20000000000010102 101010101010001 50e110106040004 101010000000000 300000007000000 50004041f040400 501010204081010 302040404040402 302010101010102 100000100000100 519190204081313 5040a0a0c15120d 50000110a040a11 305050000000000")
glyphs('°','3020502');glyphs('©','73e415d515d413e');
F['.']=[1,[0,0,0,0,0,0,1]];
function tw(s){return [...String(s)].reduce((n,c)=>n+(F[c]||F['?'])[0]+1,-1)}
function txt(s,x,y,c='k',align='center',size=1){
 s=String(s);x=round(x-(align==='center'?tw(s)*size/2:align==='right'?tw(s)*size:0));
 let join=joins(size);
 for(let ch of s){let f=F[ch]||F['?'],[w,rows]=f;if(join)for(let [i,j,n,m] of f[2]??=blocksOf(rows.map(v=>Array.from({length:w},(_,i)=>v>>w-i-1&1)),0))rect(x+i*size,y+j*size,n*size,m*size,c);else rows.forEach((v,j)=>{for(let i=0;i<w;i++)if(v&(1<<(w-i-1)))rect(x+i*size,y+j*size,size,size,c)});x+=(w+1)*size}
}
function wrap(s,w){let lines=[''];for(let a of s.split(' ')){let last=lines.length-1,b=(lines[last]+' '+a).trim();if(tw(b)>w)lines.push(a);else lines[last]=b}return lines}
function textBlock(s,x,y,w,c='k',align='center',gap=11){let a=wrap(s,w);a.forEach((l,i)=>txt(l,x,y+i*gap,c,align));return a.length}
// Neighbouring pixels of one colour are drawn together to keep these cheap.
function drawing(id,x,y){
 let rows=sprites[id],w=rows[0].length;x=round(x-w/2);y=round(y-rows.length/2);
 rows.forEach((row,j)=>{for(let i=0;i<w;){let c=row[i],n=i+1;while(row[n]===c)n++;if(c!=='.')rect(x+i,y+j,n-i,1,c);i=n}})
}
function hit(label,x,y,w,h,fn,drag=''){let a={label,x,y,w,h,fn,drag};hits.push(eye?seen(a):a)}
function icon(id,x,y,w,fn,label=id){frame(x,y,w,w,'e','c','f',3);spr(id,x+w/2,y+w/2);hit(label,x,y,w,w,fn)}
function btn(s,x,y,w,h,fn,color='green',sym='',price=0){
 let on=down?.label===s&&down.drag==='',green=color==='green',dark=color==='dark',off=color==='off',red=color==='red';
 if(on)y++;
 frame(x,y,w,h,green?'j':dark?'c':off?'C':red?'r':'g',green?'n':off?'B':red?'b':'c',green?'m':dark?'e':red?'o':off?'D':'h',3);
 let ink=green||red||dark?'w':'k',cx=x+w/2,cy=y+h/2,ww=tw(s)+(sym?17:0)+(price?tw(price)+18:0),l=round(cx-ww/2);
 if(sym)spr(sym,l+6,cy);
 txt(s,l+(sym?17:0),cy-4,ink,'left');
 if(price){spr('coin',l+ww-tw(price)-9,cy);txt(price,l+ww,cy-4,ink,'right')}
 if(fn)hit(s,x,y,w,h,fn)
}
function titleBar(s,y){frame(X-88,y,176,25,'c','b','e');txt(s,X,y+8,'w');if(hasBack())backBtn(X-85,y+2);btn('×',X+64,y+2,21,20,dismiss,'gold')}
function modalBox(h,s){hits=[];alpha(.52,()=>rect(0,0,W,H,'k'));let y=round((H-h)/2);frame(X-92,y,184,h,'h','c','g',4);titleBar(s,y+4);return y+34}
