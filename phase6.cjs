// Run with node phase6.cjs. Use the same simulation and controls shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){},fillText(){},measureText(){return {width:9}}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
introDue=()=>''; const copy=o=>JSON.parse(JSON.stringify(o)),noon=new Date(2026,11,26,12).getTime(),night=noon+11*HR;
 const sizes=[[320,568],[375,667],[390,844],[393,852],[430,932],[844,390],[852,393],[1363,936]];
 let clock=noon,used=[];Date.now=()=>clock;
 function caughtOne(kind,o={}){let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,grown:false,aged:0,...o},now());p.held=now();(wildStock().carrier??=[]).push(p);return p}
 const stamp=spr;spr=(id,...a)=>{assert(sprites[id],'No sprite '+id);used.push(id);return stamp(id,...a)};
 function fresh(){clock=noon;state=blank(noon);state.muted=true;panel=tool='';scene='home';absence=game=zoom=null;watching=false;T=0;startTank();let t=tank();t.last=noon;state.coins=900;return t}
 function look(){used=[];draw();return used}
 function tap(label){draw();let b=hits.find(h=>h.label===label);assert(b,label+' missing in '+hits.map(h=>h.label));b.fn();draw()}
 function layout(){draw();for(let b of hits)assert(b.x>=0&&b.y>=0&&b.x+b.w<=W&&b.y+b.h<=H,[innerWidth,innerHeight,scene,panel,b.label].join(' '))}
 function size([w,h]){innerWidth=w;innerHeight=h;resize()}
 function build(t,k,...at){for(let i of at){if(!left(t,k))assert(buy(t,k),k);assert(place(t,k,i,clock),k+' @ '+i)}}
 function live(kind,trait='Curious'){
 let t=fresh();t.pet=animal0(kind);t.pet.trait=trait;state.known=[kind];return t
 }
 function animal0(kind){let p=newPet(kind);p.name='Fern';return p}
 function newPet(kind){let t=tank();t.nursery=true;t.egg={kind,ms:0};hatchEgg(t,clock);let p=t.pet;p.born=noon-3*DAY;return p}
 // Every resident and large drawing is rectangular and uses real colours.
 for(let id of keys(sprites).filter(a=>a.startsWith('big')||kinds.some(k=>a.startsWith(k)))){let r=sprites[id];assert(r.every(a=>a.length===r[0].length),id);assert(r.every(a=>[...a].every(c=>c==='.'||P[c])),id)}
 // Lids change only the eyes, and stay visible in every coat.
 for(let id of [...kinds,'Butterfly rest']){
 let a=sprites[id],b=sprites[id+' eyes shut'];assert(b,id+' needs closed eyes');
 assert.equal(a.length,b.length);let changed=0;
 a.forEach((row,y)=>{assert.equal(row.length,b[y].length);for(let x=0;x<row.length;x++)if(row[x]!==b[y][x]){changed++;assert(row[x]!=='.'&&b[y][x]!=='.')}});
 assert(changed>=2&&changed<=18,id+' '+changed);
 assert(lids[id].some(([y,x,s])=>s.includes('kk'))||id==='Leaf insect'&&lids[id].length===2,id+' needs a lid line');
 }
 console.log('Sprite shapes, colours and closed eyes for every species passed');
 for(let kind of kinds)for(let [coat,age] of [[0,0],[1,1],[2,4],[3,30]]){
 let t=live(kind),p=t.pet;p.coat=coat;p.born=noon-age*DAY-HR;
 let bed=profileOf(kind).nocturnal?noon:night,wake=profileOf(kind).nocturnal?night:noon;
 for(let at of [bed,wake]){
 clock=at;let asleep=at===bed;assert.equal(sleepAt(p,at),asleep);
 for(let view of ['home','shelf','watch','pet','food']){
 panel='';watching=false;scene=view==='shelf'?'bays':'home';
 if(view==='watch')watching=true;if(view==='pet'||view==='food')show(view);
 let shut=0,open=0;for(T=0;T<11;T+=1.13)for(let id of look()){if(id.startsWith(kind)){id.endsWith('eyes shut')||id.endsWith(' closed')||id.endsWith(' curled')?shut++:open++}}
 if(asleep)assert(shut&&!open,kind+' has open eyes asleep in '+view);
 else assert(open||['Snail','Woodlouse','Hedgehog'].includes(kind),kind+' awake in '+view);
 }
 watching=false;panel=''
 }
 }
 used=[];petSprite({kind:'Frog',coat:0},X,Y);assert.deepEqual(copy(used),['Frog']);
 console.log('Every species asleep and awake, four coats, four ages and five views passed');
 // Both new species arrive in habitats made from shop supplies.
 for(let [kind,name,parts] of [
 ['Butterfly','Petal',[['soil',0,1,2,3,4],['flower',0,1,2],['grass',3,4],['lantern',5]]],
 ['Hedgehog','Bramble',[['leaves',0,1,2,8],['log',3],['twigs',4]]]
 ]){
 let t=fresh(),before=state.coins;for(let [k,...at] of parts)build(t,k,...at);
 console.log(kind,'habitat',before-state.coins,'coins');
 advance(t,noon+41000);assert(!t.pet&&!t.plan);assert(settle(t,caughtOne(kind),noon+41000));assert.equal(t.pet.kind,kind);assert.equal(species[kind][2],name);
 assert(['Male','Female'].includes(t.pet.gender));assert(valid(copy(state)));
 for(let set of [species,profiles,diets,influences,speciesFacts,tastes,relics])assert(set[kind],kind)
 }
 for(let [kind,style] of [['Butterfly','sequence'],['Hedgehog','memory']]){
 assert.equal(profileOf(kind).style,style);let t=live(kind);
 if(kind==='Hedgehog')clock=night;
 let seen=new Set;build(t,'soil',0,1);build(t,'flower',0);build(t,'leaves',9);build(t,'log',10);
 for(T=0;T<900;T+=.4){let m=motion(t);seen.add(m.action);if(floor(T*5)%60===0)draw()}
 assert(seen.has(0)&&seen.has(1),kind+' behaviours '+[...seen])
 }
 for(let edge of [-1,1]){
 let t=live('Butterfly','Timid'),m;t.pet.bond=0;t.pet.mind={trust:8,hours:[],places:[],lastCare:0,lastHello:0};
 for(T=0;T<300;T+=.3){m=motion(t);let from=m.x;tapGlass(t,X+edge*70,Y);assert((reaction.u-from)*edge<=0,'Timid residents move away');reaction=null}
 }
 console.log('Arrivals, behaviours, personalities and timid retreats passed');
 // Bay three needs bay two, five species and 400 coins. Each unlock charges once.
 let t=fresh();assert(!bayReady(2));state.known=kinds.slice(0,5);assert(!bayReady(2));
 state.awards=['Settled in'];assert(bayReady(1)&&!bayReady(2));scene='bays';
 state.coins=149;bayID=1;show('bay');draw();assert(!hits.some(b=>b.label==='Unlock bay'));dismiss();
 state.coins=620;openBay(1);tap('Unlock bay');assert.equal(state.slots,2);assert.equal(state.coins,470);
 state.known=kinds.slice(0,4);assert(!bayReady(2));openBay(2);draw();assert(!hits.some(b=>b.label==='Unlock bay'));dismiss();
 state.known.push(kinds[4]);assert(bayReady(2));openBay(2);draw();let unlock=hits.find(b=>b.label==='Unlock bay').fn;
 unlock();unlock();assert.equal(state.slots,3);assert.equal(state.coins,170);assert(!bayReady(3));assert(valid(copy(state)));
 // Tapping bay three before bay two has a tank leads to bay two.
 scene='bays';openBay(2);assert.equal(panel,'newtank');assert.equal(bayID,1);zoom=null;draw();tap('Buy tank');assert.equal(state.current,1);assert.equal(state.tanks.length,2);
 state.current=2;scene='home';startTank();assert.equal(state.tanks.length,3);assert.equal(state.coins,130);assert(valid(copy(state)));
 state.tanks.forEach((a,i)=>{a.egg={kind:['Frog','Butterfly','Hedgehog'][i],ms:0};a.nursery=true;hatchEgg(a,clock);a.pet.name=['Basil','Petal','Bramble'][i]});
 let cells=state.tanks.map(a=>copy(a.cells));state.current=2;build(tank(),'soil',7);
 assert.deepEqual(copy(state.tanks[0].cells),cells[0]);assert.deepEqual(copy(state.tanks[1].cells),cells[1]);
 for(let s of sizes){
 size(s);
 for(let slots of [1,2,3]){
 let all=state.tanks;state.slots=slots;state.tanks=all.slice(0,slots);state.current=0;scene='bays';layout();
 for(let i=0;i<6;i++)assert(hits.some(h=>h.label==='Bay '+(i+1)),s+' bay '+(i+1));
 let {rows,baitH,pitch,top,height}=cabinetLayout();assert.equal(rows[0].y+pitch+baitH,rows[1].y);assert.equal(rows[1].y+rows[1].h,rows[2].y);assert.equal(rows[2].y+rows[2].h,top+height);
 for(let i=0;i<slots;i++)assert(rows[floor(i/2)].h>=59);
 state.tanks=all
 }
 state.slots=3;state.current=2;scene='home';layout();for(let p of ['pet','stats','fit','book','basket','odds']){show(p);if(p==='book')for(tab=0;tab<3;tab++)layout();tab=0;layout()}dismiss()
 }
 size([390,844]);
 // Customers can be shown every resident.
 browsingBay=0;let seen=new Set;for(let i=0;i<3;i++){seen.add(browsingBay);let k=browsingBay,n=3;do k=(k+1)%n;while(!state.tanks[k].pet?.name);browsingBay=k}
 assert.equal(seen.size,3);
 console.log('Bay three unlock, single charge, tank order, isolation and eight sizes passed');
 // Field book pages cover every species once.
 show('book');tab=0;draw();let found=new Set;
 for(let i=0;i<Math.ceil(kinds.length/6);i++){for(let b of hits)if(b.label.endsWith(' hint'))found.add(b.label);tap('More species')}
 assert.equal(found.size,kinds.length);draw();assert(hits.some(b=>b.label===kinds[0]+' hint'));dismiss();
 // Older saves have six known species, no new egg counts and at most two bays.
 let old=copy(state);old.slots=2;old.tanks=old.tanks.slice(0,2);old.tanks[1].pet.kind='Snail';old.known=['Frog','Snail'];old.current=0;
 if(old.wild)for(let k of ['Butterfly','Hedgehog'])delete old.wild.eggs[k];
 assert(valid(copy(old)));let back=restoreWorld(copy(old));assert(back&&valid(copy(back)));state=back;draw();show('basket');draw();dismiss();
 old.slots=7;assert(!valid(old));old.slots=0;assert(!valid(old));
 console.log('Field book pages, old saves and invalid saves passed')
}
