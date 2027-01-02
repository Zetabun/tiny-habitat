// Run with node shelf.cjs. Record drawing operations from the shipped renderer.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
function element(){
 const pen={globalAlpha:1,stack:[],save(){this.stack.push(this.globalAlpha)},restore(){this.globalAlpha=this.stack.pop()},
 fillRect(...args){this.record?.push([this.fillStyle,this.globalAlpha,...args])},
 translate(x,y){this.offset=[x,y]},drawImage(){},beginPath(){},clip(){},rect(){}};
 return {getContext:()=>pen,style:{},append(){},replaceChildren(){}}
}
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:element,createElement:element},localStorage:{getItem(){},setItem(){}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
 let n=new Date(2026,11,26,21,36).getTime();Date.now=()=>n;T=11;state=blank(n);
 state.slots=2;state.muted=true;state.current=1;
 let [pond,sunny]=state.tanks=[newTank(n),newTank(n)];
 for(let i of [17,18,25,26])sunny.cells[i]={g:'sand',placed:n};
 sunny.cells[9].o='lamp';sunny.cells[18].o='rock';
 pond.cells[36]={o:'pond',w:6,at:n,dry:n+DAY};
 for(let i of [37,44,45])pond.cells[i]={ref:36};
 for(let i of [0,1,8,9,12,17,33,48,56])pond.cells[i]={g:'soil',placed:n,w:1,dry:n+DAY};
 for(let [i,k] of [[0,'grass'],[1,'moss'],[8,'lily'],[12,'flower'],[48,'rock']])Object.assign(pond.cells[i],{o:k,at:n,bud:24,mossAge:17,growth:5});
 pond.cells[56].wild=32;pond.displays=[{i:40,id:1}];state.finds=[1];pond.soiling=30;
 for(let [t,k,name] of [[sunny,'Sand lizard','Sunny'],[pond,'Frog','Basil']]){
 t.plan={kind:k};arrive(t,n-60000);t.pet.name=name;t.pet.seed=123;t.step=8
 }
 assert.equal(readings(stats(sunny)).map(q=>q.word).join('/'),'Dry/Cosy/Sparse/Warm/Lit');
 assert.equal(readings(stats(pond))[0].word,'Wet');
 // Backgrounds are normally drawn once and copied. Here every layer is drawn, so the two views can be compared.
 still=(t,name,key,x,y,w,h,fn)=>fn();copyOf=(key,box,fn)=>fn();
 let front=ctx,full=[],mini=[],paint=paintHabitat;
 paintHabitat=function(t,c,build,small){
 let log=[];ctx.record=log;
 paint(t,c,build,small);
 ctx.record=null;(small?mini:full).push({t,log})
 };
 function compare(){
 full=[];mini=[];let oldState=state.current;
 for(let t of [pond,sunny]){
 state.current=state.tanks.indexOf(t);scene='home';hits=[];board(t);
 }
 state.current=oldState;changeView('bays');hits=[];
 let save=JSON.stringify(state);cabinetRow(70,86,0);
 assert.equal(ctx,front);assert.equal(JSON.stringify(state),save);
 assert.equal(mini.length,2);assert.equal(full.length,2);
 assert.ok(hits.every(b=>b.label.startsWith('Bay ')));
 assert.notEqual(shelfSurface(pond),shelfSurface(sunny));
 for(let i=0;i<2;i++){
 let t=state.tanks[i];assert.equal(mini[i].t,t);assert.equal(full[i].t,t);
 let pen=shelfSurface(t).getContext('2d');assert.equal(pen.stack.length,0);
 assert.equal(pen.offset[0],80-X);assert.equal(pen.offset[1],68+depth()-Y);
 assert.ok(full[i].log.length>1000);assert.deepEqual(mini[i].log,full[i].log);
 }
 assert.equal(mini.length,2,'Cache must be per bay');
 let base=mini[1].log.find(a=>a[4]===160&&a[5]===128);
 assert.equal(base[0],stats(sunny).sand>=4?'#af8760':'#64906a');
 assert.ok(mini[0].log.some(a=>a[0]==='#397963'&&a[4]===160&&a[5]===128));
 }
 compare();let old=mini[1].log;
 sunny.cells[26]={};compare();assert.notDeepEqual(old,mini[1].log);
 sunny.cells[26]={g:'sand'};shopData().styles[4]=3;n+=12*HR;
 addJob(pond,'Algae',36);compare();
 console.log('Both bays match the full terrain, objects, pond, night lighting, scenery and growth. Switching and cache separation passed');
 paintHabitat=paint;
 let empty=newTank(n);hits=[];miniTank(empty,X,145,86);assert.equal(hits.length,0);
 for(let [w,h] of [[320,568],[375,667],[393,852],[430,932],[360,880],[768,1024],[844,390],[1363,936]]){
 innerWidth=w;innerHeight=h;resize();
 for(let i of [0,1]){
 openBay(i);T+=1;draw();
 let card=hits.filter(b=>b.label.includes('tank status')),clock=hits.find(b=>b.label==='Daily routine');
 assert.equal(card.length,1);let a=card[0];assert.ok(a.label.startsWith('Bay '+(i+1)));
 assert.ok(a.label.includes(i?'Dry':'Wet'));assert.ok(clock.y+clock.h<=a.y);
 assert.equal(a.y+a.h,Y-78-depth());assert.ok(a.x>=0&&a.x+a.w<=W);
 for(let j=0;j<5;j++){
 let b=find(a.x+16+34*j,a.y+a.h-6);assert.equal(b,a);
 let row=readings(stats(tank()))[j];assert.ok(max(tw(row.short),tw(row.word))<=meterWidths[j]-3)
 }
 a.fn();draw();assert.equal(panel,'stats');assert.equal(tank(),state.tanks[i]);
 for(let b of hits)assert.ok(b.y>=0&&b.y+b.h<=H);
 dismiss();changeView('bays');T+=1;draw();
 let {pitch}=cabinetLayout();assert.ok(miniHeight(pitch)+18<=pitch);
 assert.equal(hits.filter(b=>/^Bay [1-6]$/.test(b.label)).length,6)
 }
 }
 console.log('One labelled panel per bay, thresholds, clock clearance, detail taps and shelf layout passed at eight sizes')
}
