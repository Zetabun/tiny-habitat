// Run with node phase830.cjs. Pictures and GIFs to save: the page, what is on the card, the files, and that the game is left as it was.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
// A small reader for GIF files, written apart from the game's own writer.
function readGif(b){
 const word=i=>b[i]|b[i+1]<<8,w=word(6),h=word(8);assert.equal(Buffer.from(b.slice(0,6)).toString(),'GIF89a');assert.equal(b[10],0xf7);
 let i=13+768,frames=[],loop=null,delay=0,clear=-1,screen=new Array(w*h).fill(-1);
 for(;;){
  if(b[i]===0x3b){assert.equal(i,b.length-1,'nothing after the end');break}
  if(b[i]===0x21){if(b[i+1]===0xf9){delay=word(i+4);clear=b[i+3]&1?b[i+6]:-1;assert.equal(b[i+7],0);i+=8;continue}assert.equal(b[i+1],0xff);loop=word(i+16);i+=19;continue}
  assert.equal(b[i],0x2c,'a frame at '+i);let l=word(i+1),t=word(i+3),ww=word(i+5),hh=word(i+7);i+=10;let min=b[i++],bytes=[];while(b[i]){bytes.push(...b.slice(i+1,i+1+b[i]));i+=b[i]+1}i++;
  let table,bits,pos=0,old=null,out=[],reset=()=>{table=[];for(let k=0;k<1<<min;k++)table.push([k]);table.push(0,0);bits=min+1;old=null};reset();
  for(;;){
   let code=0;for(let k=0;k<bits;k++,pos++){assert(pos>>3<bytes.length,'data ends early');code|=(bytes[pos>>3]>>(pos&7)&1)<<k}
   if(code===1<<min){reset();continue}if(code===(1<<min)+1)break;
   let entry=table[code]||(old&&code===table.length?[...old,old[0]]:null);assert(entry,'known code '+code);for(let v of entry)out.push(v);
   if(old&&table.length<4096){table.push([...old,entry[0]]);if(table.length===1<<bits&&bits<12)bits++}old=entry
  }
  assert.equal(out.length,ww*hh,'whole frame');assert(l+ww<=w&&t+hh<=h);
  out.forEach((v,k)=>{if(v!==clear)screen[(t+floor_(k/ww))*w+l+k%ww]=v});
  frames.push({delay,l,t,ww,hh,px:screen.map(v=>v<0?null:[b[13+v*3],b[14+v*3],b[15+v*3]].join())})
 }
 return {w,h,loop,frames}
}
const floor_=Math.floor;
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const nil=()=>{},g={fillRect:nil,save:nil,restore:nil,drawImage:nil,beginPath:nil,clip:nil,rect:nil},el={getContext:()=>g,style:{},append:nil,replaceChildren:nil,getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),setPointerCapture:nil,setAttribute:nil,toDataURL:()=>'data:image/png;base64,'+Buffer.from([137,80,78,71]).toString('base64'),click(){saved.push({name:el.download,file:made.at(-1)})}};
let saved=[],made=[],paints=0,phone={};
// Every frame that is read back is a little different, as a moving tank would be.
g.getImageData=(x,y,w,h)=>{let data=new Uint8ClampedArray(w*h*4).fill(255);paints++;for(let i=0;i<400;i++){let k=(i*37+paints*w*9)%(w*h)*4;data[k]=i%9*20;data[k+1]=paints*5;data[k+2]=40}return {data}};
vm.runInNewContext(src+'\n('+run+')()',{console,assert,readGif,saved,phone,Uint8Array,Uint16Array,Uint32Array,atob,navigator:phone,Image:class{},File:class{constructor(a,name,o){this.bytes=a[0];this.name=name;this.type=o.type}},URL:{createObjectURL:f=>(made.push(f),'blob:x'),revokeObjectURL:nil},window:{},innerWidth:320,innerHeight:568,requestAnimationFrame:nil,setTimeout:nil,clearTimeout:nil,document:{querySelector:()=>el,createElement:()=>el},localStorage:{getItem:()=>null,setItem:nil}});
function run(){
 const noon=new Date(2026,6,8,13).getTime();let clock=noon;Date.now=()=>clock;
 let words=[];const ot=txt;txt=(s,...a)=>{words.push(String(s));return ot(s,...a)};
 const look=()=>{words=[];until=0;state.ribbons=[];if(state.cards)state.cards.news=[];draw();return words.join(' ')},sees=s=>look().includes(s),tap=l=>{draw();let h=hits.findLast(h=>h.label===l);assert(h,l+' missing in '+(panel||scene)+': '+hits.map(h=>h.label));h.fn();draw()};
 const layout=()=>{look();for(let h of hits)if(h.w<W-4)assert(h.x>=-1&&h.x+h.w<=W+1&&h.y>=-1&&h.y+h.h<=H+1,[panel||scene,h.label,h.x,h.y,h.w,h.h,W,H].join())};
 const every=fn=>{for(let [w,h] of [[320,568],[360,640],[375,667],[390,844],[430,932],[768,1024],[1280,720]]){innerWidth=w;innerHeight=h;resize();fn()}innerWidth=390;innerHeight=844;resize()};
 const g0=el0(),has=l=>{draw();return hits.some(h=>h.label===l)},page0=()=>shelfPage(aisleItems(tab),8,storePage).items;
 function el0(){return document.querySelector().getContext()}
 const copy=o=>JSON.parse(JSON.stringify(o)),ok=()=>assert(valid(copy(state)),'state is valid'),quiet=()=>{panel=tool='';until=0;zoom=null;scene='home';state.ribbons=[];lull=clock+59000;if(state.moon)state.moon.news=[];if(state.cards)state.cards.news=[]};
 function home(k,name){let t=newTank(clock),p=makePet({...rollCritter(k),grown:true,seed:1,moonlit:false},clock-9*DAY);p.name=name;p.feeds=4;t.pet=p;t.ever=true;t.step=8;if(isFish(k)){t.water=1;if(isSea(k))t.salt=true}routine(t,p);initLife(p);for(let i=0;i<20;i++)t.cells[i]={g:'soil'};t.chores=[];return t}
 // One tank for each kind named, all looked after, with the sets already introduced.
 function shop(...list){clock=noon;state=blank(clock);state.muted=true;state.coins=300;state.keeper={name:'Robin',man:true};state.slots=6;state.known=['Snail','Frog','Hedgehog','Cricket','Gecko','Perch','Minnow','Toad','Newt'];state.temps=2;delete state.menus;state.wild={...wildStock(),trips:9};state.homes={news:[]};shopData().regulars=[1,1,1,0,0,0];shopData().next=clock+9e5;state.intro={toys:clock,snaps:clock,fair:clock,sets:clock,survey:clock};for(let [i,k] of list.entries())state.tanks.push(home(k,['Moss','Dot','Nutmeg','Pip','Bartholomew1'][i]));game=absence=practice=null;watching=false;T=5;coinSpot=null;sliding=null;quiet();return state.tanks[0]}
 const caughtOne=(kind,o={})=>{let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);entry(p);return p};
 const all=(t,f)=>t.cells.forEach(f),bare=()=>{shop();let t=newTank(clock);t.water=1;t.bag=newSupplies(t.bag);state.tanks=[t];state.current=0;return t},put=(t,k,...at)=>{for(let i of at){t.bag[k]=(t.bag[k]||0)+1;assert(place(t,k,i,clock),k+' at '+i)}};
 const drawn=f=>{let was=[];const os=spr;spr=(n,...a)=>{was.push([n,...a]);return os(n,...a)};try{f()}finally{spr=os}return was},names=f=>drawn(f).map(a=>a[0]);

 const fresh=kind=>{cardLook=0;shop(...(kind?[kind]:['Frog','Snail']));return tank()},pens=()=>[ctx,watching,tool,grain,eye,lens,T],same=(a,b,s)=>a.forEach((v,i)=>assert(v===b[i],s+' gives back '+i));
 const finish=()=>{for(let n=0;n<200&&!gifJob.file;n++){assert(!gifJob.bad);T+=.02;draw()}assert(gifJob.file,'the GIF is ready');return gifJob.file};
 // ---- The page opens from a critter, fits every screen, and each look draws.
 for(let kind of ['Frog','Butterfly','Perch','Firefly'])every(()=>{
  let t=fresh(kind);show('pet');draw();tap('Picture to keep');assert.equal(panel,'picture');layout();
  for(let l of ['Close up','Tank','Portrait']){tap(l);let was=pens();layout();same(was,pens(),l);assert(sees('Tiny Habitat')&&sees(t.pet.name)&&sees(kindOf(t.pet)),l)}
  goBack();assert.equal(panel,'pet')
 });
 // ---- No marker, sign or tap area gets on to the card.
 {let t=fresh();t.chores=[{name:'Weed',i:20},{name:'Algae',i:4}];t.pet.food=5;for(let l of [0,1,2]){openPicture('critter',{p:t.pet,t});cardLook=l;draw();let n=hits.length,all=names(()=>withPen(ctx,1,T,paintCard));assert.equal(hits.length,n,'nothing to tap on the card');assert(!all.includes('alert')&&!all.includes('food')&&!all.includes('scoop'),all.join())}}
 // An error half way must not leave the game drawing in the wrong place.
 {fresh();let was=pens();assert.throws(()=>withPen({},9,99,()=>{throw Error('x')}));same(was,pens(),'an error')}
 // ---- Long names, Moonlit names and every kind fit on the card.
 every(()=>{for(let kind of ['Hermit crab','Three-spined stickleback','Sand lizard','Beadlet anemone'].filter(k=>species[k])){let t=fresh(kind);t.pet.name='Bartholomew1';t.pet.moonlit=true;let wide=[];const ow=txt;txt=(s,x,y,c,a='center',z=1)=>{if(z===1){let w=tw(String(s)),l=a==='left'?x:a==='right'?x-w:x-w/2;wide.push([s,l,l+w])}return ow(s,x,y,c,a,z)};
  try{openPicture('critter',{p:t.pet,t});cardLook=0;withPen(ctx,1,T,paintCard)}finally{txt=ow}for(let [s,l,r] of wide)assert(l>=7&&r<=169,s+' '+l+' '+r)}});
 // ---- Both residents of a pair, somebody in the carrier, and a critter that has left.
 {let t=fresh('Frog');t.mate=makePet({...rollCritter('Frog'),grown:true,moonlit:false},clock-9*DAY);t.mate.name='Dot';t.mate.gender=t.pet.gender==='Male'?'Female':'Male';initLife(t.mate);routine(t,t.mate);innerLife(t.mate);for(let p of [t.mate,t.pet])for(let l of [0,1,2]){openPicture('critter',{p,t});cardLook=l;delete onCard.stroll;draw();assert(look().includes(p.name))}
  openPicture('critter',{p:t.pet});draw();assert(!has('Close up'),'no tank, no tank looks');assert(has('Save picture'))}
 // ---- A picture is one PNG file, with a safe name.
 {let t=fresh();t.pet.name="Mo's Cat-1";openPicture('critter',{p:t.pet,t});let coins=state.coins,xp=state.xp;let told=[];const on=notify;notify=(...a)=>{told.push(a[0]);return on(...a)};tap('Save picture');notify=on;assert.equal(saved.at(-1).name,'tiny-habitat-mo-s-cat-1.png');assert.equal(saved.at(-1).file.type,'image/png');assert.equal(saved.at(-1).file.bytes[1],80);assert(told.includes('Saved to your downloads'));assert.equal(state.coins,coins);assert.equal(state.xp,xp);ok()}
 // ---- A GIF is made in small steps and only then offered. It loops, and every frame is whole.
 {let t=fresh();openPicture('critter',{p:t.pet,t});tap('Make a GIF');assert(!has('Make a GIF')&&!has('Save GIF'));assert(sees('Making it'));layout();let f=finish();assert.equal(f.type,'image/gif');let n=saved.length;tap('Save GIF');assert.equal(saved.length,n+1);assert.equal(saved.at(-1).name,'tiny-habitat-moss.gif');
  let got=readGif(f.bytes);assert.equal(got.w,CARD*GIFSIZE);assert.equal(got.h,CARD*GIFSIZE);assert.equal(got.loop,0);assert.equal(got.frames.length,round(GIFTIME/GIFSTEP));assert(got.frames.every(a=>a.delay===10));assert(f.bytes.length<1e6);
  tap('Tank');assert(has('Make a GIF'),'another look needs another GIF')}
 // ---- The writer: exact with few colours, close with many, tiny when nothing moves, and right when its table fills up.
 {const paint=(w,h,f)=>{let d=new Uint8ClampedArray(w*h*4);for(let i=0;i<w*h;i++){let c=f(i%w,floor(i/w));d.set([...c,255],i*4)}return d},make=(w,h,list)=>{let m=gifMaker(w,h,7);list.forEach(f=>m.add(paint(w,h,f)));let n=0;while(!m.step())assert(++n<99);return readGif(m.bytes())};
  let few=[(x,y)=>[x*9%256,y>4?200:10,30],(x,y)=>[x*9%256,y>4?200:10,x===3&&y===2?90:30],(x,y)=>[x*9%256,y>4?200:10,x===3&&y===2?90:30]],got=make(20,11,few);
  got.frames.forEach((a,i)=>a.px.forEach((c,k)=>assert.equal(c,few[i](k%20,floor(k/20)).join(),'frame '+i+' at '+k)));assert.deepEqual([got.frames[1].ww,got.frames[1].hh,got.frames[2].ww],[1,1,1],'only what changed');
  let r=rng(5),noise=Array.from({length:120*90},()=>[r(256),r(256),r(256)]),near=make(120,90,[(x,y)=>noise[y*120+x]]);near.frames[0].px.forEach((c,k)=>{let q=c.split(',');assert(q.every((v,j)=>abs(v-noise[k][j])<75),c+' for '+noise[k])});
  for(let n of [1,2,3,254,255,256,257,300,4095,4096,4097])make(n,1,[x=>[x*7%5*40,0,0],x=>[x*3%4*60,9,0]])}
 // ---- Families, months and photos.
 {fresh();let list=[1,2,3,4,5,6].map(i=>({id:i,kind:'Frog',name:'Person'+i+'long',gender:i%2?'Male':'Female',coat:0,gen:i>2?1:0,born:clock-DAY,...(i>2&&{kin:[1,2]})}));
  state.tree={n:6,best:2,paid:0,list};for(let id of [1,3])every(()=>{openPicture('family',{id});layout();assert(sees('family')&&sees('Generation'));assert(has('Make a GIF'))});
  openPicture('family',{id:99});draw();assert(panel!=='picture','a family that is gone closes the page')}
 every(()=>{fresh();openPicture('month',{key:'2026-07'});layout();assert(sees('July 2026')&&has('Save picture')&&!has('Make a GIF'))});
 {fresh();openPicture('photo',{sort:'Frog',pic:{data:'data:x',when:clock,act:-1,name:'Moss'}});draw();let n=saved.length;tap('Save picture');assert.equal(saved.length,n,'waits for a photo that is still loading');[...prints.values()].forEach(i=>{i.complete=true;i.naturalWidth=160});tap('Save picture');assert.equal(saved.length,n+1)}
 // ---- On an iPhone the share sheet opens, a change of mind does nothing, and a refusal still gives the file.
 {let t=fresh(),n=saved.length,sent=[];appleTouch=()=>true;phone.canShare=()=>true;phone.share=o=>{sent.push(o.files[0].name);return Promise.resolve()};openPicture('critter',{p:t.pet,t});tap('Save picture');assert.deepEqual([...sent],['tiny-habitat-moss.png']);assert.equal(saved.length,n);assert(sees('Choose Save Image'));phone.share=()=>Promise.reject({name:'AbortError'});tap('Save picture');assert.equal(saved.length,n);appleTouch=()=>false}
 // ---- The tip: not on the first day, gone once the page has been opened, and old saves need nothing.
 {let t=fresh();delete state.wild.kept;t.pet.born=clock-3600000;assert(!keepTip(t).length);t.pet.born=clock-2*DAY;let [s,go]=keepTip(t)[0];go();assert.equal(panel,'picture');assert(!keepTip(t).length);ok();let c=copy(state);delete c.wild.kept;assert(valid(c))}
 // ---- Furniture and the room itself look the same wherever the view has slid to, by day and by night.
 {shop('Frog','Snail');const lines=(fn,keep=()=>true)=>{let out=[],or=rect;T=9;rect=(a,b,w,h,q)=>{if(w>0&&h>0&&keep(round(a),round(b),w,h))out.push([round(a),round(b),round(w),round(h),q])};try{fn()}finally{rect=or}return out};
  for(let hour of [13,23]){clock=new Date(2026,6,8,hour).getTime();
   for(let k of [shopPieces,moonPieces,giftPieces,seasonPieces,weekPieces,plantPieces].flatMap(keys)){let at=x=>lines(()=>furnishArt({k,x:0,y:0},x,100)).map(([a,...r])=>[a-x,...r].join()).join(';'),was=at(60);assert(was.length,k);for(let x of [61,62,75])assert.equal(at(x),was,k+' changes as the view slides')}
   for(let look=0;look<7;look++){shop('Frog');clock=new Date(2026,6,8,hour).getTime();state.xp=starXP(9);scene='floor';roomID=0;let r=interiorData().rooms[0];Object.assign(r,{wide:2,paper:look,floor:look});r.items.push({k:'fern',x:7,y:5});draw();for(let f of folk)f.path=[];
    let seen=c=>{camX=c;camFree=true;return lines(interior,(x,y,w)=>y>=60&&y<floorPlan().base&&w<120&&x>X-60&&x+w<X+60).map(([a,...q])=>[a+c,...q].join())},a=seen(60),b=new Set(seen(61)),gone=a.filter(q=>!b.has(q)&&+q.split(',')[0]-60>X-55);assert(a.length>200);assert.equal(gone.length,0,'room '+look+': '+gone[0])}}}
 console.log('Phase 83 passed');
}
