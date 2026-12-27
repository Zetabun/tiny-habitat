// Run with node phase45.cjs. Use the same simulation and controls shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
 let n=now();
 function loadPet(kind){
 state=blank(n);state.muted=true;startTank();let t=tank();
 t.cells[13]={o:'rock',at:n};t.cells[9]={o:'log',at:n};t.cells[24]={o:'flower',at:n};
 t.plan={kind};arrive(t,n);t.pet.name='Twig';return t
 }
 function tap(label){draw();let h=hits.find(b=>b.label===label);assert.ok(h,label+' in '+hits.map(b=>b.label));h.fn();draw()}
 let t=loadPet('Frog'),saveV4=JSON.parse(JSON.stringify(state));
 delete saveV4.log;for(let a of ['trait','seed','bond'])delete saveV4.tanks[0].pet[a];
 assert.ok(valid(saveV4));reset(saveV4);let temp=tank().pet.trait;assert.ok(traits[temp]);assert.equal(tank().pet.name,'Twig');assert.equal(state.coins,105);
 reset(JSON.parse(JSON.stringify(state)));assert.equal(tank().pet.trait,temp);
 let bad=JSON.parse(JSON.stringify(state));bad.log.Frog.pics=[{act:1,name:'Twig',when:n,data:'https://example.invalid'}];
 assert.ok(!valid(bad));bad.log.Frog.pics=[];bad.tanks[0].scraps=1e25;assert.ok(!valid(bad));
 let snail={kind:'Snail',born:0};assert.ok(sleepAt(snail,+new Date(2026,11,26,14)));assert.ok(!sleepAt(snail,+new Date(2026,11,26,23)));
 for(let k of kinds){
 assert.ok(profiles[k],k+' needs a behaviour profile');assert.ok(relics[k]);assert.equal(profiles[k].acts.length,2);
 assert.ok(profiles[k].home.length&&profiles[k].pace>0&&profiles[k].game&&profiles[k].style);t=loadPet(k);
 let stableSeed=t.pet.seed;
 t.pet.trait='Timid';T=20;let side=motion(t).x<=X?1:-1;tapGlass(t,X+side*60,Y);let shy=reaction.u;
 t.pet.trait='Curious';tapGlass(t,X+side*60,Y);assert.ok((reaction.u-shy)*side>0);
 assert.equal(t.pet.seed,stableSeed);
 for(let type of keys(traits)){
 t.pet.trait=type;T=100;tapGlass(t,X+23,Y-22);T+=.56;let m=motion(t);assert.ok(m.responding);assert.ok(Number.isFinite(m.x));T+=4;draw()
 }
 startGame('sport');let g=game;
 for(let i=0;i<3;i++){
 T+=2;draw();
 if(g.mode==='path'){
 let d={drag:'path'};for(let pt of g.path)gameMove(d,...pt);gameEnd(d,...g.path[4])
 }else if(g.mode==='sequence'){
 for(let j of [g.pick,(g.pick+1+g.seed%2)%4,(g.pick+3)%4])tap('Choose '+j)
 }else if(g.mode==='memory')tap('Choose '+g.pick);
 else if(g.mode==='catch')tap('Catch 0');
 else {for(let a=0;a<200;a++){if(abs(sin((T-g.step)*2.6+g.seed)*55-(g.pick-1.5)*23)<10)break;T+=.04}tap('Time the jump')}
 }
 assert.ok(g.done,k+' minigame');assert.equal(t.pet.fun,100);leaveGame();
 console.log(k,profiles[k].game,'passed')
 }
 // Simulate the canvas encoder. Verify retention and bonuses even after older shots roll off.
 t=loadPet('Cricket');let photoCoins=state.coins;
 document.querySelector('canvas').toDataURL=()=> 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';
 T=100;tapGlass(t,X,Y);T+=.1;
 for(let i=0;i<6;i++){startGame('photo');capture(t,game);capture(t,game);leaveGame()}
 assert.equal(state.log.Cricket.pics.length,4);assert.equal(state.coins,photoCoins+5);assert.ok(valid(JSON.parse(JSON.stringify(state))));
 console.log('Photo retention and one-time behaviour bonus passed');
 t=loadPet('Cricket');startGame('bugs');for(let i=0;i<3;i++)tap('Catch 0');
 assert.equal(t.snacks,2);leaveGame();startGame('feed');gameEnd({drag:'snack'},X,Y+12);assert.equal(t.snacks,1);assert.equal(t.pet.food,83);leaveGame();
 startGame('dew');for(let i=0;i<5;i++)tap('Catch 0');assert.equal(left(t,'water'),1);leaveGame();
 for(let i=0;i<4;i++){startGame('search');tap('Search 13');leaveGame()}
 assert.ok(fitted('crystal'));assert.equal(ledger().digs,3);
 visitCounter();tap('Goals');let coins=state.coins;tap('Claim');assert.equal(state.coins,coins+6);tap('Paid');assert.equal(state.coins,coins+6);
 dismiss();scene='home';show('diary');tap('Release locked');assert.ok(t.pet);
 t.pet.born=n-6*DAY;t.pet.awards.push('Growing up');coins=state.coins;
 tap('Release into the wild');tap('Not yet');assert.ok(t.pet);show('diary');tap('Release into the wild');tap('Release anyway');assert.equal(panel,'released');assert.ok(state.reserve);dismiss();
 assert.equal(state.coins,coins+60);assert.ok(!t.pet);assert.equal(state.log.Cricket.relics.length,1);assert.ok(valid(state));
 t=loadPet('Snail');t.pet.bond=99;bondGain(t.pet,3);assert.equal(t.pet.bond,100);assert.ok(state.heart);
 t.pet.bondAt=0;bondGain(t.pet,3);assert.equal(state.log.Snail.relics.length,1);assert.ok(valid(state));
 let oldT=t;t=loadPet('Frog');assert.ok(!state.heart);assert.equal(oldT.pet.bond,100);
 t=loadPet('Snail');for(let [w,h] of [[375,667],[393,852],[1363,936],[320,568]]){
 innerWidth=w;innerHeight=h;resize();for(let a of ['home','room','bays']){scene=a;for(let b of ['','diary','goals','decor','barrel','explore','pet','detail']){
 panel=b;detail='Snail';draw();for(let hit of hits)assert.ok(hit.x>=0&&hit.y>=0&&hit.x+hit.w<=W&&hit.y+hit.h<=H,hit.label+' in '+b)
 }}}
 console.log('Migration, traits, activities, decor, goals, release protections, keepsakes and layouts passed')
}
