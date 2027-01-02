// Pictures to keep: a critter, a family, a month or a photo on one square card, saved as a picture or a short moving GIF.
// Everything is drawn and encoded here. Nothing is sent anywhere and nothing is saved with the game.
const CARD=176,PNGSIZE=6,GIFSIZE=3,GIFTIME=3,GIFSTEP=.1;
// What is on the card: kind is critter, family, month or photo. Its look is one of cardLooks for a critter.
let onCard=null,cardLook=0,gifJob=null;
const cardLooks=['Portrait','Close up','Tank'];
function openPicture(kind,more={}){onCard={kind,...more};cardLook=kind==='critter'?cardLook:0;gifJob=null;wildStock().kept=true;show('picture')}
// Offered until the page has been opened once, and not before the player knows the critter a little.
const keepTip=t=>!wildStock().kept&&t.pet?.name&&now()-t.pet.born>DAY?[['You can keep a picture of '+t.pet.name+', or a moving one. Tap here to make it.',()=>openPicture('critter',{p:t.pet,t})]]:[];
// Draws with another pen, as Watch mode shows it: no markers, tools or tap areas.
function withPen(pen,size,at,fn){
 let was=[ctx,watching,tool,grain,eye,lens,T,picturing];
 try{ctx=pen;watching=true;tool='';grain=size;eye=lens=null;T=at;picturing=true;return fn()}finally{[ctx,watching,tool,grain,eye,lens,T,picturing]=was}
}
function clipTo(x,y,w,h,fn){ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();try{fn()}finally{ctx.restore()}}
// ---- The scenes, each in the window from 8,8 to 168,136.
const cardFolk=()=>onCard.kind==='critter'?onCard.p:null;
function meadow(wet,seed=3){
 if(wet){for(let i=0;i<8;i++)rect(8,8+i*16,160,16,['x','q','q','q','s','s','s','s'][i]);for(let i=0;i<5;i++)alpha(.13,()=>line(24+i*30,8,8+i*30,112,'w',5));oval(50,140,70,17,'E');oval(130,142,70,18,'D');for(let i=0;i<9;i++){let x=14+i*19;for(let j=0;j<3;j++)line(x+j*3,134,x+j*3+round(sin(T*1.4+i+j)*2),116-i*7%9-j*3,i%2?'j':'t')}for(let i=0;i<6;i++){let f=(T*.16+i*.17)%1;alpha(.7,()=>oval(20+i*27,132-f*118,1+i%2,1+i%2,'x'))}return}
 rect(8,8,160,128,'x');rect(8,8,160,22,'q');alpha(.5,()=>rect(8,24,160,8,'q'));oval(144,28,11,11,'h');oval(144,28,8,8,'w');
 for(let [x,y,w] of [[40,26,1],[96,38,.8]])cloud(x+round(sin(T*.3+x)*2),y,w,'w','u');
 for(let i=0;i<6;i++)oval(12+i*34,96+i%2*6,30,24,'v');for(let i=0;i<6;i++)oval(i*38,112+i*5%9,30,22,'t');
 rect(8,104,160,32,'l');for(let i=0;i<11;i++)oval(8+i*16,104+i%2*2,10,4,'m');let r=rng(seed);for(let i=0;i<34;i++){let x=10+r(156),y=108+r(26);rect(x,y,1,3,r(2)?'j':'m');rect(x+1,y+1,1,2,'j')}
 for(let i=0;i<7;i++)bloom(16+i*24,130-i*5%7,['w','i','g'][i%3])
}
function nightMeadow(wet){alpha(.5,()=>rect(8,8,160,128,'#1b2152'));if(!wet)for(let i=0;i<26;i++)alpha(.5+.4*sin(T*2+i),()=>dot(10+i*37%156,11+i*23%66,'w'));for(let i=0;i<9;i++)alpha(.45+.4*sin(T*1.7+i*2),()=>dot(20+i*31%136,96+i*17%34,'h'))}
const spriteSize=p=>{let rows=sprites[idOf(p)];return [rows[0].length,rows.length]};
function portraitScene(p){
 let wet=isFish(p.kind),[w,h]=spriteSize(p),s=max(2,min(5,floor(min(112/w,76/h)))),beat=sin(T*2*Math.PI/1.5),y=wet?74+round(beat*2):132-14-round(h*s/2);
 meadow(wet);if(p.moonlit)nightMeadow(wet);if(!wet&&!floats(p))oval(88,118,round(w*s*.42),5,'#1a2b2c70');
 petSprite(p,88,y-(wet?0:round(max(0,beat)*2)),s,false,{},false)
}
// Where a critter goes in the next few seconds, so the close view holds still and it stays in the picture.
function strollOf(t,p,from){
 let list=[],me=viewFor(t,p);if(!me)return null;
 for(let i=0;i<=GIFTIME/GIFSTEP;i+=3)withPen(ctx,1,from+i*GIFSTEP,()=>{let m=motion(me,false);list.push([m.x,m.y-(m.lift||0)])});
 let xs=list.map(a=>a[0]),ys=list.map(a=>a[1]),wide=max(...xs)-min(...xs),tall=max(...ys)-min(...ys);
 return {x:(max(...xs)+min(...xs))/2,y:(max(...ys)+min(...ys))/2,near:wide<48&&tall<34}
}
function tankScene(t){
 let c=stats(t);paintHabitat(t,c,false,false);frontage(t,c,false);
 let folk=t.pet?[[motion(t).y,()=>animal(t),motion(t).sleep]]:[];
 for(let o of viewsOf(t).slice(1))folk.push([motion(o).y,()=>animal(o),motion(o).sleep]);
 if(t.young){let k=youngAt(t);folk.push([k.y,()=>youngArt({...t,young:{...t.young,fresh:false}},k)])}
 if(t===tank())for(let q of [...shoalAt(t),...(t.side?.shoal?shoalAt(sideView(t)):[])])folk.push([q.y,()=>shoalArt(q)]);
 for(let [,draw_,nap] of folk.sort((a,b)=>a[0]-b[0])){let at=draw_();if(nap&&at)for(let j=0;j<2;j++)txt('z',at[0]+6+j*7,at[1]-17-j*7+sin(T+j),'w')}
 underGlass(t,c,false);if(!t.water)lampRings(t)
}
function tankWindowOn(t,s,cx,cy){ctx.save();ctx.translate?.(88-cx*s,72-cy*s);ctx.scale?.(s,s);tankScene(t);ctx.restore()}
function critterScene(){
 let {p,t}=onCard;if(!cardLook||!t)return portraitScene(p);
 let A=area(t);if(cardLook===2)return tankWindowOn(t,160/A.w,A.l+A.w/2,A.top+A.h/2);
 // Somebody on the move is followed.
 let at=onCard.stroll??=strollOf(t,p,onCard.from??=T),me=viewFor(t,p)||t,s=at?2:1,u=80/s,v=64/s;if(!at)at={x:X,y:Y};else if(!at.near){let m=motion(me);at={x:m.x,y:m.y-(m.lift||0)*.5}}
 tankWindowOn(t,s,round(clamp(at.x,A.l+u,A.l+A.w-u)),round(clamp(at.y-4,A.top-A.z+v,A.top+A.h-v)))
}
function familyScene(){
 let r=recordOf(onCard.id);if(!r)return;let wet=isFish(r.kind),old=parentsOf(r).filter(Boolean),young=youngOf(r.id).slice(-4),bob=i=>round(sin(T*2*Math.PI/1.5+i*1.7));
 let tag=(q,x,y)=>{let s=cut(recordName(q),66),w=tw(s)+8;box(round(x-w/2),y,w,12,'b');box(round(x-w/2)+1,y+1,w-2,10,'h');txt(s,x,y+3,'b')},size=(q,w)=>max(1,min(3,floor(w/spriteSize(q)[0])));
 let stand=(q,x,foot,s,i)=>{let h=spriteSize(q)[1]*s;if(!wet&&!floats(q))oval(x,foot,round(spriteSize(q)[0]*s*.42),3,'#1a2b2c70');recordArt(q,x,foot-round(h/2)+(wet?bob(i):-max(0,bob(i))),s,x>88)};
 meadow(wet,r.id+3);
 old.forEach((q,i)=>{let x=old.length>1?47+i*82:47;stand(q,x,young.length?62:74,size(q,56),i);tag(q,x,young.length?66:79)});
 let x=old.length===1?122:88,foot=old.length>1?young.length?100:122:young.length?88:110;stand(r,x,foot,size(r,old.length>1?66:84),2);if(young.length||old.length)tag(r,x,foot+(young.length?2:3));
 young.forEach((q,i)=>stand(q,88+(i-(young.length-1)/2)*36,133,1,i+3))
}
function monthScene(){let k=onCard.key,q=onCard.pic||monthPhoto(k);rect(8,8,160,128,monthTint[seasonOf(onCard.pic?new Date(q.when):monthDate(k))]);for(let i=0;i<40;i++)alpha(.25,()=>rect(12+i*37%152,12+i*29%120,2,2,'w'));tapedPhoto(q,14,12,k)}
// The words below the window: a name, the game's own name, then what and when.
function cardWords(){
 let day=n=>new Date(n).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}),{kind,p,key,pic}=onCard;
 if(kind==='cam')return camWords();
 if(kind==='critter')return [p.name||kindOf(p),(p.moonlit?'Moonlit ':'')+kindOf(p),day(now())];
 if(kind==='family'){let r=recordOf(onCard.id);return [recordName(r)+"'s family",kindOf(r),'Generation '+((r.gen||0)+1)]}
 if(kind==='news')return [onCard.q.f.name,newsTitle(onCard.q),day(onCard.q.at)];
 if(kind==='wild')return [wildGuests[onCard.id].name,wildGuests[onCard.id][onCard.k][0],day(onCard.q.at)];
 if(kind==='party')return ['The valley party',keeperName()+' and friends',day(onCard.at)];
 if(kind==='pal'){let q=onCard.q;return [q.guest||q.name,q.met?'With '+q.met.name:'With '+(q.guest?q.from:keeperName()),day(q.at)]}
 if(kind==='moment')return [onCard.q.f.name,oddMoments[onCard.q.id][0],day(onCard.q.at)];
 if(kind==='photo')return [pic.name,callKind(onCard.sort),day(pic.when)];
 let n=monthPage(key)?.n||{},list=[['met','new'],['baby','born'],['free','freed'],['pics','photo']].filter(([k])=>n[k]).map(([k,s])=>n[k]+' '+s+(s==='photo'&&n[k]!==1?'s':''));
 return [monthName(key),list.slice(0,4).join(', ')||'A quiet month','']
}
function paintCard(){
 rect(0,0,CARD,CARD,'b');rect(1,1,CARD-2,CARD-2,'e');rect(2,2,CARD-4,CARD-4,'w');rect(7,7,162,130,'b');
 clipTo(8,8,160,128,onCard.kind==='critter'?critterScene:onCard.kind==='cam'?camCard:onCard.kind==='family'?familyScene:onCard.kind==='news'?()=>newsArt(onCard.q,8,8,160,128):onCard.kind==='party'?partyPrint:onCard.kind==='pal'?()=>palPair(onCard.q.guest?onCard.q.mine||null:onCard.q,onCard.q.met||null):onCard.kind==='wild'?()=>wildPrint(onCard.id,onCard.k==='b',onCard.q,8,8,160,128):onCard.kind==='moment'?()=>momentArt(onCard.q,8,8,160,128):monthScene);
 let [name,line,when]=cardWords();txt(cut(name,94),9,143,'j','left');spr('leaf',105,147);txt('Tiny Habitat',167,143,'t','right');
 rect(9,154,158,1,'p');txt(when,167,159,'c','right');txt(cut(line,when?152-tw(when):158),9,159,'c','left')
}
const cardReady=()=>['party','pal','critter','cam','news','moment','wild'].includes(onCard.kind)||onCard.kind==='family'||(()=>{let q=onCard.pic||monthPhoto(onCard.key);if(!q)return onCard.kind==='month';let img=q.data&&prints.get(q.data);return !!img&&img.complete&&!!img.naturalWidth})();
// ---- Making the files.
function cardCanvas(size,at){
 let a=document.createElement('canvas');a.width=a.height=CARD*size;let pen=a.getContext('2d',{willReadFrequently:size===GIFSIZE});pen.imageSmoothingEnabled=false;pen.save();pen.scale?.(size,size);
 withPen(pen,size,at,paintCard);pen.restore();return a
}
const cardName=ext=>'tiny-habitat-'+(cardWords()[0].toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'picture')+'.'+ext;
function fileOf(bytes,name,type){return new File([bytes],name,{type})}
// On an iPhone or iPad the share sheet has Save Image. Everywhere else it is a download.
function giveFile(file){
 let can=false;try{can=appleTouch()&&!!navigator.canShare?.({files:[file]})}catch{}
 if(!can){downloadFile(file);notify('Saved to your downloads');return Promise.resolve()}
 return navigator.share({files:[file]}).then(()=>notify('All done!'),e=>{if(e?.name==='AbortError')return;downloadFile(file);notify('Saved to your downloads')})
}
function savePicture(){
 if(!cardReady())return notify('One moment. Your photo is still loading.');
 try{let raw=atob(cardCanvas(PNGSIZE,T).toDataURL('image/png').split(',')[1]),bytes=Uint8Array.from(raw,c=>c.charCodeAt(0));fx('shutter');return giveFile(fileOf(bytes,cardName('png'),'image/png'))}
 catch{notify('This device could not make the picture')}
}
// A GIF takes a second or two, so each frame of the game does a small part of it.
function startGif(){let n=round((onCard.len||GIFTIME)/GIFSTEP);onCard.from??=T;gifJob={n,i:0,from:onCard.from,maker:gifMaker(CARD*GIFSIZE,CARD*GIFSIZE,round(GIFSTEP*100)),file:null}}
function workGif(){
 let g=gifJob;if(!g||g.file||g.bad)return;
 try{
 if(g.i<g.n){let a=cardCanvas(GIFSIZE,g.from+g.i*GIFSTEP);g.maker.add(a.getContext('2d').getImageData(0,0,a.width,a.height).data);g.i++;return}
 if(g.maker.step()){g.file=fileOf(g.maker.bytes(),cardName('gif'),'image/gif');g.maker=null;fx('win')}
 }catch{g.bad=true;notify('This device could not make the GIF')}
}
const gifPart=g=>g.file?1:(g.i+(g.maker?.done()||0))/(g.n*2);
// A small GIF writer. add() takes one frame of pixels, step() encodes one frame and is true after the last, bytes() is the file.
// Colours are gathered first, and close ones are merged until 255 are left. The last place means "same as the frame before".
function gifMaker(w,h,delay){
 let ids=new Map(),count=[],inks=[],frames=[],out=[],map=null,palette=null,k=0;
 const word=n=>out.push(n&255,n>>8&255);
 function choose(){
 let order=count.map((n,i)=>i).sort((a,b)=>count[b]-count[a]);
 for(let gap=0;;gap=gap?gap*1.7:12){
 palette=[];for(let i of order){let [r,g,b]=inks[i];if(palette.every(q=>(q[0]-r)**2+(q[1]-g)**2+(q[2]-b)**2>gap))palette.push(inks[i]);if(palette.length>255)break}
 if(palette.length<=255)break
 }
 map=new Uint8Array(inks.length);inks.forEach(([r,g,b],i)=>{let best=1e9;palette.forEach((q,j)=>{let d=(q[0]-r)**2+(q[1]-g)**2+(q[2]-b)**2;if(d<best){best=d;map[i]=j}})});
 for(let c of 'GIF89a')out.push(c.charCodeAt(0));word(w);word(h);out.push(0xf7,0,0);for(let i=0;i<256;i++)out.push(...(palette[i]||[0,0,0]));
 out.push(0x21,0xff,11);for(let c of 'NETSCAPE2.0')out.push(c.charCodeAt(0));out.push(3,1,0,0,0)
 }
 function lzw(px){
 let table=new Uint16Array(1<<20),next=258,bits=9,hold=0,have=0,block=[],code=px[0];
 const put=c=>{hold|=c<<have;have+=bits;while(have>=8){block.push(hold&255);hold>>>=8;have-=8;if(block.length===255){out.push(255);for(let b of block)out.push(b);block=[]}}};
 out.push(8);put(256);
 for(let i=1;i<px.length;i++){
 let c=px[i],at=code<<8|c,seen=table[at];if(seen){code=seen;continue}
 put(code);if(next<4096){table[at]=next++;if(next>1<<bits&&bits<12)bits++}else{put(256);table.fill(0);next=258;bits=9}
 code=c
 }
 put(code);if(next===1<<bits&&bits<12)bits++;put(257);if(have)block.push(hold&255);if(block.length){out.push(block.length);for(let b of block)out.push(b)}out.push(0)
 }
 return {
 add(data){
 let px=new Uint32Array(data.buffer,data.byteOffset,data.length/4),f=new Uint16Array(px.length),last=-1,id=0;
 for(let i=0;i<px.length;i++){let c=px[i];if(c!==last){last=c;id=ids.get(c);if(id===undefined){id=ids.size;if(id>65535)id=65535;else{ids.set(c,id);count.push(0);inks.push([data[i*4],data[i*4+1],data[i*4+2]])}}}f[i]=id;count[id]++}
 frames.push(f)
 },
 done:()=>k,
 step(){
 if(!map){choose();for(let f of frames)for(let i=0;i<f.length;i++)f[i]=map[f[i]];return false}
 let f=frames[k],p=frames[k-1],l=0,t=0,r=w-1,b=h-1;
 if(p){l=w;t=h;r=b=-1;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(f[y*w+x]!==p[y*w+x]){if(x<l)l=x;if(x>r)r=x;if(y<t)t=y;if(y>b)b=y}if(r<0)l=t=r=b=0}
 let ww=r-l+1,hh=b-t+1,px=new Uint8Array(ww*hh);for(let y=0;y<hh;y++)for(let x=0;x<ww;x++){let i=(y+t)*w+x+l;px[y*ww+x]=p&&f[i]===p[i]?255:f[i]}
 out.push(0x21,0xf9,4,5);word(delay);out.push(255,0,0x2c);word(l);word(t);word(ww);word(hh);out.push(0);lzw(px);k++;
 if(k<frames.length)return false;out.push(0x3b);return true
 },
 bytes:()=>new Uint8Array(out)
 }
}
// ---- The page.
const canMove=()=>['pal','critter','family','cam','moment','wild'].includes(onCard.kind);
function pictureView(){
 if(!onCard||onCard.kind==='family'&&!recordOf(onCard.id)||onCard.kind==='photo'&&!onCard.pic)return hasBack()?goBack():dismiss();
 let looks=onCard.kind==='critter'&&onCard.t,cam=onCard.kind==='cam',y=modalBox(cam?322:looks?303:275,'Picture to keep'),x=X-85;workGif();
 let still_=calmOn(),from=onCard.from??=T,at=still_?from:from+(T-from)%(onCard.len||GIFTIME);
 ctx.save();ctx.translate?.(X-88,y-2);let g=grain;
 try{withPen(ctx,g,at,paintCard)}catch(e){if(!cam)throw e;if(camRolls)camRolls[onCard.c.j]=null;onCard=null;notify('This recap could not be shown');return camShut()}finally{ctx.restore()}
 y+=179;
 if(looks){cardLooks.forEach((s,i)=>btn(s,x+[0,58,117][i],y,[57,58,53][i],25,()=>{if(cardLook===i)return;cardLook=i;gifJob=null;delete onCard.stroll;onCard.from=T},cardLook===i?'green':'gold'));y+=28}
 if(cam){camCut(y);y+=47}
 btn('Picture',x,y,84,28,savePicture,cardReady()?'green':'off','camera');hits.at(-1).label='Save picture';
 let j=gifJob;
 if(!canMove())btn('Done',X+1,y,84,28,()=>hasBack()?goBack():dismiss(),'gold');
 else if(!j||j.bad){btn('Make a GIF',X+1,y,84,28,startGif,'gold')}
 else if(j.file){btn('Save GIF',X+1,y,84,28,()=>giveFile(j.file),'green')}
 else{frame(X+1,y,84,28,'p','d','h');rect(X+7,y+18,72,4,'b');rect(X+8,y+19,round(70*gifPart(j)),2,'m');txt('Making it...',X+43,y+6,'b')}
 textBlock(appleTouch()?'Choose Save Image to put it in your photos.':'It is saved as a file on this device.',X,y+36,166,'c')
}
