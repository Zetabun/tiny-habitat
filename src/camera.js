// Tank sizes, zooming and moving around a large tank.
function enlarge(t){
 if(!t||t.water||large(t)||state.coins<ENLARGE||rackFree()<1)return false;
 if(t.sun)swapShelf(t);
 state.coins-=ENLARGE;for(let i=64;i<LARGE;i++)t.cells.push({});t.history=[];
 if(t.ever)historyEvent(t,now(),'leaf','The tank grew to 12 by 10 tiles.');
 lens={t,s:1,x:X,y:Y-4,at:T};return true
}
// ---- The camera. A large tank is shown whole at two thirds size on a finer canvas, or up close behind its critter.
// eye is set only while something is drawn inside the glass: hit areas follow it to the screen, and taps follow it back.
let lens=null,eye=null,closeUp=false,grain=1;
function setGrain(n){if(grain===n)return;grain=n;canvas.width=W*n;canvas.height=H*n;ctx.setTransform?.(n,0,0,n,0,0);ctx.imageSmoothingEnabled=false}
function lensGoal(t,build){
 let whole={s:2/3,x:X,y:Y-20},m=(closeUp&&!build&&!game||game?.mode==='photo')&&t.pet&&motion(t,false);
 if(m)return {s:1,x:clamp(m.x,X-40,X+40),y:clamp(m.y-6,Y-20,Y+12)};
 return game?{s:1,x:X,y:Y-4}:whole
}
function moveLens(t,build){
 if(!large(t))return lens=null;
 let to=lensGoal(t,build);
 if(!lens||lens.t!==t||T-lens.at>1||T<lens.at||calmOn())return lens={t,...to,at:T};
 let q=1-Math.exp(-(T-lens.at)*7);
 for(let k of ['s','x','y']){lens[k]+=(to[k]-lens[k])*q;if(abs(to[k]-lens[k])<(k==='s'?.004:.3))lens[k]=to[k]}
 lens.at=T;return lens
}
const snap=v=>round(v*grain)/grain;
function onScreen([x,y]){let a=lens&&lens.t===tank()?lens:null;return a?[X+(x-a.x)*a.s,Y-4+(y-a.y)*a.s]:[x,y]}
function inTank([x,y]){let a=lens&&lens.t===tank()?lens:null;return a?[a.x+(x-X)/a.s,a.y+(y-Y+4)/a.s]:[x,y]}
function inside(fn){
 if(!lens)return fn();
 let z=depth();ctx.save();ctx.beginPath();ctx.rect(X-80,Y-69-z,160,z+138);ctx.clip();
 ctx.translate?.(snap(X-lens.x*lens.s),snap(Y-4-lens.y*lens.s));ctx.scale?.(lens.s,lens.s);eye=lens;
 try{return fn()}finally{eye=null;ctx.restore()}
}
// A tap area drawn inside the glass keeps a size a finger can hit and never reaches past the glass.
function seen(a){
 let [x,y]=onScreen([a.x,a.y]),w=a.w*eye.s,h=a.h*eye.s,grow=['pet','job'].includes(a.drag)?22:14,top=Y-68-depth(),fn=a.fn;
 if(w<grow){x-=(grow-w)/2;w=grow}if(h<grow){y-=(grow-h)/2;h=grow}
 let l=clamp(x,X-80,X+80),u=clamp(y,top,Y+60);
 a.w=max(0,min(x+w,X+80)-l);a.h=max(0,min(y+h,Y+60)-u);a.x=l;a.y=u;
 a.fn=(p,q)=>p==null?fn():fn(...inTank([p,q]));return a
}
function lensButton(t){
 if(!large(t)||!t.pet||tool||watching||game)return;
 let x=X-77,y=Y+38;frame(x,y,20,19,'h','d','w',2);
 line(x+11,y+11,x+15,y+15,'k',2);oval(x+8,y+8,5,5,'k');oval(x+8,y+8,4,4,'x');rect(x+6,y+8,5,1,'n');if(!closeUp)rect(x+8,y+6,1,5,'n');
 hit(closeUp?'See the whole tank':'Look closer',x-2,y-2,24,23,()=>{closeUp=!closeUp;fx('tap')})
}
// ---- Making a tank larger. Nothing inside moves, and it can be done with a critter at home.
function enlargeView(){
 let t=tank(),big=large(t),ok=state.coins>=ENLARGE,y=modalBox(312,'Tank size');
 let plan=(x,v,c,r,on)=>{let s=7,w=c*s,h=r*6;frame(x-w/2-4,v-h/2-4,w+8,h+9,on?'u':'x','a','t',2);
 for(let i=0;i<c;i++)for(let j=0;j<r;j++)rect(x-w/2+i*s,v-h/2+j*6,s-1,5,on&&(i<2||i>9||!j||j>8)?'g':'l')};
 frame(X-85,y,170,104,'w','d','g');
 plan(X-49,y+45,8,8,false);plan(X+34,y+45,12,10,true);if(t.pet){petSprite(t.pet,X-49,y+45,1,false);petSprite(t.pet,X+34,y+45,1,false)}
 txt('8 by 8',X-49,y+89,big?'b':'j');txt('12 by 10',X+34,y+89,big?'j':'b');
 frame(X-85,y+109,170,76,'#dff0f2','s','w');
 [['tick','56 more tiles to build on'],['tick','Nothing inside it changes'],['tick','Room for a pair, or a large pond'],['tick',t?.sun?'It moves to the rack, at '+movedDeg(t)+'°C':'It moves to the large rack']].forEach(([s,a],i)=>{spr(s,X-74,y+121+i*17);txt(a,X-63,y+117+i*17,'n','left')});
 if(big){textBlock(bayName()+' is a large tank. It has a place on the rack.',X,y+196,150,'j');btn('Done',X-76,y+222,152,30,dismiss);return}
 txt('For '+bayName().toLowerCase()+'. You have '+state.coins+' coins.',X,y+194,'c');
 if(rackFree()<1)return btn(state.rack?'The rack needs a space':'See the large rack',X-76,y+211,152,32,()=>show('bigrack'),'green','bays');
 btn(ok?'Enlarge':'Need '+(ENLARGE-state.coins)+' more',X-76,y+211,152,32,()=>{if(enlarge(t)){dismiss();scene='home';fanfare('star');notify('Room to roam!');save()}else notify('Earn '+(ENLARGE-state.coins)+' more coins first')},ok?'green':'off','bays',ENLARGE)
}
// ---- Large ponds. In a large tank, two full ponds that touch side by side join into one, which keeps the tank 2°C cooler.
function touching(t,full=true){
 let list=[];if(!large(t))return list;
 for(let i=0;i<t.cells.length;i++){
  let a=t.cells[i];if(a.o!=='pond'||full&&a.w!==6)continue;
  for(let [dc,dr] of [[2,0],[0,2]]){let j=tileId(tileCol[i]+dc,tileRow[i]+dr),b=t.cells[j];if(b?.o==='pond'&&(!full||b.w===6))list.push([i,j,dc>0])}
 }
 return list
}
