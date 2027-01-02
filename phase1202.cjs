// 1.20.2: joined pixels and copied scenery look exactly like drawing every pixel by itself. Sprites, letters, ovals, still scenery and the copy store. See docs/HISTORY.md.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const nil=()=>{};
// A small canvas that really has pixels. It crops like a real one, keeps whole device pixels, and throws when an edge falls between two of them.
function screen(){
 const el={width:390,height:844,style:{},append:nil,replaceChildren:nil,setAttribute:nil,setPointerCapture:nil,getBoundingClientRect:()=>({width:390,height:844,left:0,top:0})};
 let at=new Map(),m={a:1,b:0,c:0,d:1,e:0,f:0},saved=[],path=null;const put=(i,j,c)=>{let q=m.clip;if(!q||i>=q[0]&&j>=q[1]&&i<q[2]&&j<q[3])at.set(i+','+j,c)};el.pixels=at;el.fills=0;el.copies=0;
 const whole=n=>{let r=Math.round(n);if(Math.abs(n-r)>1e-6)throw Error('between two pixels '+n);return r};
 const g={save(){saved.push({...m})},restore(){m=saved.pop()||m},getTransform:()=>({...m}),setTransform(a,b,c,d,e,f){m={...m,a,b,c,d,e,f}},translate(x,y){m.e+=x*m.a;m.f+=y*m.d},scale(x,y){m.a*=x;m.d*=y},rotate(r){m.b=r},beginPath(){path=null},rect(x,y,w,h){path=[x*m.a+m.e,y*m.d+m.f,(x+w)*m.a+m.e,(y+h)*m.d+m.f]},clip(){let c=m.clip,p=path;if(p)m.clip=c?[Math.max(c[0],p[0]),Math.max(c[1],p[1]),Math.min(c[2],p[2]),Math.min(c[3],p[3])]:p},globalAlpha:1,
  fillRect(x,y,w,h){el.fills++;if(el.off)return;let l=whole(x*m.a+m.e),t=whole(y*m.d+m.f),r=whole((x+w)*m.a+m.e),b=whole((y+h)*m.d+m.f);for(let j=t;j<b;j++)for(let i=l;i<r;i++)put(i,j,g.fillStyle)},
  drawImage(image,x,y,w=image.width,h=image.height){el.copies++;if(el.off||!image.pixels)return;let l=whole(x*m.a+m.e),t=whole(y*m.d+m.f);assert.equal(image.width,whole(w*m.a));assert.equal(image.height,whole(h*m.d));for(let [k,c] of image.pixels){let [i,j]=k.split(',').map(Number);if(i>=0&&j>=0&&i<image.width&&j<image.height)put(l+i,t+j,c)}}};
 el.getContext=()=>g;return el
}
const main=screen();main.off=true;
function run(){
 const show=()=>[...main.pixels].sort((a,b)=>a[0]<b[0]?-1:1).join(';'),own=rect;
 // The same drawing twice: as the game does it, and with joining switched off.
 const shot=fn=>{main.pixels.clear();main.fills=main.copies=0;main.off=false;try{fn()}finally{main.off=true}return show()};
 const alone=fn=>{let j=joins;joins=()=>false;try{return shot(fn)}finally{joins=j}};
 let many=0,few=0;const same=(fn,why)=>{let b=alone(fn);many+=main.fills;let a=shot(fn);few+=main.fills;assert(a.length>0,why+' draws nothing');assert(a===b,why+' looks different')};
 const at=(n,fn)=>{let c=main.getContext();c.save();c.setTransform(n,0,0,n,0,0);try{fn()}finally{c.restore()}};
 // ---- Sprites: every one, both ways round, and at every size the game uses on a finer canvas.
 let ids=keys(sprites).filter(id=>sprites[id].some(r=>/[^.]/.test(r)));assert(ids.length>400);
 for(let id of ids){
  same(()=>spr(id,60,60),id);same(()=>spr(id,61,60,1,true),id+' turned round');
  at(3,()=>fine(3,()=>{same(()=>spr(id,60.4,60.7,2/3),id+' at two thirds');same(()=>spr(id,60.1,60,1/3,true),id+' at a third')}));
  at(2,()=>fine(2,()=>same(()=>spr(id,60.3,60.2,.5),id+' at half')))
 }
 for(let id of ['Snail','Frog','coin','heart'])for(let n of [2,3,4])same(()=>spr(id,90,90,n,n%2,{k:'w',j:'r'}),id+' times '+n);
 assert(few<many*.6,'joining saves work: '+few+' of '+many);
 // Uneven rows and gaps.
 sprites.odd=['a','..aa','aaaab','.b.ab','','a.a.a'];for(let f of [false,true])same(()=>spr('odd',20,20,1,f),'odd');delete sprites.odd;
 assert.equal(blocksOf(['aa','aa','ab']).map(String).join(' '),'0,0,2,2,a 0,2,1,1,a 1,2,1,1,b');assert.equal(blocksOf([[0,1],[0,1]],0).map(String).join(' '),'1,0,1,2,1');
 console.log('Sprites passed');
 // ---- Every letter at every size.
 let all=keys(F).join('')+'\u00e9';for(let n of [1,2,3,4]){same(()=>txt(all,0,40,'k','left',n),'letters '+n);same(()=>txt('Tiny 123',100,40,'w','right',n),'right '+n);same(()=>txt('Tiny 123',101,40,'w','center',n),'centre '+n)}
 // ---- Ovals, lines of text in bold, and the keeper's plates.
 for(let a=0;a<24;a++)for(let b=0;b<20;b++)same(()=>oval(50,50,a,b,'k'),'oval '+a+' '+b);
 for(let b of [1.5,4.5,7.25])same(()=>oval(50,50,9,b,'k'),'oval of height '+b);
 let plates=ids.filter(id=>/^keeper.*(Body|Arm|Wave)/.test(id));assert(plates.length>2);for(let id of plates)for(let f of [false,true])same(()=>plate(id,40,40,f),id);
 (state.comfort??={}).bold=true;same(()=>at(2,()=>txt('Bold words',90,40)),'bold');delete state.comfort.bold;
 console.log('Letters and shapes passed');
 // ---- Turned or growing pictures draw each pixel by itself, and so does anything that listens to rect.
 let c=main.getContext();assert(joins());assert(joins(2));assert(!joins(.5));assert(!fine(2,()=>joins(1/2)));at(2,()=>{assert(joins());assert(fine(2,()=>joins(1/2)));assert(!fine(2,()=>joins(1/3)))});at(3,()=>assert(fine(3,()=>joins(2/3))));
 c.save();c.rotate(.3);assert(!joins());c.restore();c.save();c.scale(1.5,1.5);assert(!joins());c.restore();c.save();c.translate(.5,0);assert(!joins());c.restore();c.save();c.scale(1,-1);assert(joins());c.restore();assert(joins());
 rect=()=>{};assert(!joins());rect=own;assert(joins());
 // ---- Still scenery is drawn twice and copied after that.
 const scenes={fern:()=>fern(60,60,7,5),vine:()=>vine(60,20,50,5),paper:()=>paper(20,20,180,60,2),tiles:()=>tiles(20,20,180,40,1),moonvine:()=>moonVine(60,20,1)};
 for(let [k,fn] of Object.entries(scenes)){
  copyStore.clear();let first=alone(fn);assert.equal(shot(fn),first,k+' first');assert.equal(main.copies,0);assert.equal(shot(fn),first,k+' second');assert.equal(main.copies,1);let n=main.fills;
  assert.equal(shot(fn),first,k+' third');assert.equal(main.copies,1);assert(main.fills<=n)
 }
 copyStore.clear();for(let i=0;i<3;i++)at(3,()=>{let a=alone(()=>fern(20,40,7,9));assert.equal(shot(()=>fern(20,40,7,9)),a)});for(let i=0;i<3;i++){let a=alone(()=>fern(20,40,7,9));assert.equal(shot(()=>fern(20,40,7,9)),a)}
 assert.equal(copyStore.size,2,'one picture for each canvas size');
 // The wrong moment for a copy: between two pixels, upside down, in autumn colours.
 copyStore.clear();c.save();c.scale(1,-1);copyOf('x',[0,0,5,5],()=>rect(0,0,5,5,'k'));c.restore();assert.equal(copyStore.size,0);let was=dye;dye=2;copyOf('x',[0,0,5,5],()=>rect(0,0,5,5,'k'));dye=was;assert.equal(copyStore.size,0);
 let drew=0;for(let i=0;i<3;i++)copyOf('x',[.5,0,5,5],()=>drew++);assert.equal(drew,3);
 // The store never grows without end, and lets the oldest go first.
 copyStore.clear();for(let i=0;i<COPYMOST+40;i++)for(let j=0;j<2;j++)copyOf('n'+i,[0,0,4,4],()=>rect(0,0,4,4,'k'));assert.equal(copyStore.size,COPYMOST);assert(!copyStore.has('n0@1'));assert(copyStore.has('n'+(COPYMOST+39)+'@1'));
 // Everything fits its box.
 let box=null,real=copyOf;copyOf=(k,b,fn)=>{let [x,y,w,h]=typeof b==='function'?b():b;rect=(u,v,p,q)=>{if(p>0&&q>0)assert(round(u)>=x&&round(v)>=y&&round(u)+max(1,round(p))<=x+w&&round(v)+max(1,round(q))<=y+h,k+' leaves its box')};try{fn()}finally{rect=own}};
 for(let s=0;s<400;s++){fern(60,60,2+s%9,s);vine(60,20,4+s%90,s)}for(let k=0;k<4;k++)for(let w=12;w<230;w+=11){paper(9,9,w,5+w%90,k);tiles(9,9,w,5+w%90,k)}moonVine(60,20,1);moonVine(60,20,-1);copyOf=real;
 console.log('Copied scenery passed');
 // ---- A tank on the shop floor shows a change at once.
 let n=new Date(2026,6,8,13).getTime(),t=newTank(n);state.tanks=[t];state.current=0;for(let i=0;i<20;i++)t.cells[i]={g:'soil',at:n};t.cells[10].o='moss';t.cells[10].at=n;grain=2;
 const side=()=>at(2,()=>sideTank(t,20,20,29,30)),check=why=>{for(let i=0;i<3;i++){let a=alone(side);assert(shot(side)===a,why)}return alone(side)};
 let one=check('moss');t.cells[14]={g:'soil',at:n,o:'rock'};let two=check('a rock');assert(one!==two);t.cells[10]={g:'soil',at:n};let three=check('moss taken out');assert(two!==three);t.water=1;check('water');T+=1;check('moving water');delete t.water;grain=1;
 console.log('Small tanks passed')
}
vm.runInNewContext(src+'\n('+run+')();done()',{console,assert,main,screen,done:()=>console.log('Phase 120.2 checks passed'),window:{},innerWidth:390,innerHeight:844,requestAnimationFrame:nil,document:{querySelector:()=>main,createElement:()=>screen()},localStorage:{getItem:()=>null,setItem:nil},setTimeout:nil,Math,Date});
