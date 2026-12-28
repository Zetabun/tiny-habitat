// Run with node check.cjs. Use the same simulation and controls shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
 const n=new Date(2026,11,26,9,0).getTime();let clock=n;Date.now=()=>clock;
 function fresh(){state=blank(n);state.muted=true;startTank();let t=tank();t.last=n;return t}
 function grow(t,i,k,g='soil',water=0){t.cells[i]={o:k,g,w:water,dry:n+DAY*5,at:n,placed:n}}
 function resident(t,kind){t.plan={kind,critter:{...rollCritter(kind),breed:0,stats:[5,5,5,5,5],grown:false,aged:0}};arrive(t,n);t.pet.name='Test';t.pet.food=t.pet.drink=t.pet.fun=100;t.pet.feeds=2;return t.pet}
 function button(label){draw();let h=hits.find(a=>a.label===label);assert.ok(h,label);h.fn();draw()}
 let t=fresh(),old=JSON.parse(JSON.stringify(state));delete old.tanks[0].bag.lily;delete old.tanks[0].bin;
 assert.ok(valid(old));reset(old);assert.equal(tank().bag.lily,0);
 t=fresh();grow(t,9,'grass');grow(t,5,'grass');grow(t,27,'twigs');let p=resident(t,'Cricket');
 grow(t,13,'dish','soil',1);
 state.slots=2;let b=newTank(n);state.tanks.push(b);
 grow(b,27,'rock','sand');grow(b,12,'lamp','sand');grow(b,38,'rock','sand');grow(b,5,null,'sand');let l=resident(b,'Sand lizard');
 advance(t,n+DAY);advance(b,n+DAY);
 assert.ok(hasJob(t,'Trim'));assert.ok(hasJob(b,'Rake'));assert.ok(!hasJob(t,'Rake'));assert.ok(!hasJob(b,'Trim'));
 console.log('Independent grass and desert chores passed');
 function gesture(t,name,points){
 let j=t.chores.find(a=>a.name===name);assert.ok(j,name);
 let [x,y]=tilePoint(j.i),d={job:j,sx:x,sy:y};choreDrag(d,x,y);for(let [u,v] of points)choreDrag(d,x+u,y+v);
 let coins=state.coins;finishJob(t,d);assert.equal(state.coins,coins+chores[name][1]);assert.ok(!t.chores.includes(j));finishJob(t,d);assert.equal(state.coins,coins+chores[name][1])
 }
 gesture(t,'Trim',[[18,0]]);gesture(b,'Rake',[[22,1]]);gesture(t,'Scoop',[]);
 grow(t,45,null);addJob(t,'Weed',45);gesture(t,'Weed',[[0,-18]]);
 assert.equal(t.bin.length,1);compost(t,t.bin[0]+1);assert.equal(t.fertiliser,1);assert.ok(place(t,'feedplant',9,n+DAY+1));assert.equal(t.fertiliser,0);assert.equal(stats(t).green,5);
 t=fresh();grow(t,9,'pond','soil',6);grow(t,22,'lamp');grow(t,21,'log');
 advance(t,n+DAY);assert.ok(hasJob(t,'Algae'));assert.ok(!hasJob(t,'Mould'));
 gesture(t,'Algae',[[17,1],[0,0]]);t.cells[9].dry=t.last+400;advance(t,t.last+500);assert.ok(hasJob(t,'Refill'));
 t.bag.water=1;let d={job:t.chores.find(j=>j.name==='Refill'),sx:0,sy:0,px:0,py:0,startTime:now()-500};holdJob(t,d);assert.equal(t.cells[9].w,6);assert.equal(t.bag.water,0);assert.ok(!hasJob(t,'Refill'));
 t=fresh();grow(t,0,'leaves','soil',1);for(let i=1;i<8;i++)grow(t,i,'moss','soil',1);resident(t,'Snail');
 advance(t,n+DAY);assert.ok(hasJob(t,'Mould'));assert.ok(hasJob(t,'Wipe'));assert.ok(hasJob(t,'Trail'));
 gesture(t,'Mould',[]);gesture(t,'Wipe',[[0,20],[0,-10]]);gesture(t,'Trail',[[0,20],[0,-10]]);
 console.log('All nine chore gestures, payouts and compost passed');
 t=fresh();grow(t,0,'leaves');grow(t,2,'twigs');p=resident(t,'Woodlouse');
 assert.equal(stage(p,n),'Baby');assert.equal(stage(p,n+HR),'Young');
 for(let i=1;i<=81;i++){
 let at=n+3*i*HR;clock=at;advance(t,at);assert.ok(t.pet);
 while(t.chores.length)clean(t,0,at);
 care(t,'food');care(t,'play');care(t,'drink');
 if(i%8===0)p.playDay=null;
 if(i===8)assert.equal(stage(p,at),'Juvenile')
 }
 clock=n;assert.equal(stage(p,t.last),'Adult');assert.ok(keys(rewards).every(id=>p.awards.includes(id)));assert.equal(state.ribbons.length,5);
 assert.ok(buy(t,'lily'));assert.ok(place(t,'lily',3,t.last));assert.equal(stats(t).green,2);
 state.ribbons=[];state.coins=200;scene='bays';panel='';button('Bay 2');button('Unlock bay');assert.equal(state.coins,50);assert.equal(state.slots,2);
 assert.equal(panel,'newtank');button('Buy tank');assert.equal(state.coins,30);assert.equal(state.tanks.length,2);assert.ok(valid(state));
 beginPractice();startTank();endPractice();assert.equal(state.tanks.length,2);assert.ok(state.coins>=30);
 for(let h of [3,7,11,19]){let dt=new Date(2026,11,26,h);assert.equal(clockPhase(+dt),({3:'Night',7:'Dawn',11:'Day',19:'Dusk'})[h])}
 console.log('Growth, five milestones, rewards, second bay, tutorial isolation and day cycle passed');
 t=fresh();let i=0;function add(k,j){if(!left(t,k))assert.ok(buy(t,k));assert.ok(place(t,k,j,n))}
 for(i=0;i<6;i++)add('soil',i);add('water',0);add('leaves',0);add('twigs',1);let c=makePet(rollCritter('Woodlouse'),n);c.held=n;wildStock().carrier=[c];assert.ok(settle(t,c,n+41000));assert.ok(t.pet);t.pet.name='Fern';care(t,'food');gesture(t,'Scoop',[]);button('Bays');assert.equal(t.step,8);assert.equal(scene,'bays');console.log('Tutorial build, moving in, first feeding, first clean and shelf passed')
}
