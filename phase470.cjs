// Run with node phase470.cjs. Colour beads on cards, the row under a species page, the profile leaf, homes in words and the quick supplies, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,Image:class{},requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
 const copy=o=>JSON.parse(JSON.stringify(o)),noon=new Date(2026,11,26,12).getTime();
 let clock=noon,words=[],inside=false;Date.now=()=>clock;
 const open=modalBox,paint=draw,print=txt,dice=Math.random;
 modalBox=(...a)=>{inside=true;return open(...a)};draw=()=>{inside=false;paint();inside=false};
 txt=(s,x,...rest)=>{words.push(String(s));let w=tw(String(s))*(rest[3]||1),l=rest[2]==='left'?x:rest[2]==='right'?x-w:x-w/2;if(inside)assert(l>=X-92&&l+w<=X+92,panel+' text too wide: '+s);return print(s,x,...rest)};
 function fresh(tankToo=true){clock=noon;state=blank(noon);state.muted=true;panel=tool='';scene='home';absence=game=zoom=reaction=null;watching=false;T=5;until=0;spotID=trapID=lureID=eggID=carryID=0;profileTab=0;trapDrop=-99;if(tankToo){startTank();tank().last=noon;state.coins=900;wildStock().trips=1}return tank()}
 function look(){words=[];draw();return words.join(' ')}
 const sees=s=>look().includes(s),has=l=>{draw();return hits.some(h=>h.label===l)};
 function tap(label){draw();let b=hits.find(h=>h.label===label);assert(b,label+' missing in '+panel+': '+hits.map(h=>h.label));b.fn();draw()}
 function layout(){draw();for(let b of hits)assert(b.x>=0&&b.y>=0&&b.x+b.w<=W&&b.y+b.h<=H,[innerWidth,innerHeight,scene,panel,b.label].join(' '))}
 function build(t,k,...at){for(let i of at){if(!left(t,k))assert(buy(t,k),k);assert(place(t,k,i,clock),k+' @ '+i)}}
 function caughtOne(kind,o={}){let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);discoverKind(p,clock);entry(p);return p}
 const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
 const ok=()=>assert(valid(copy(state)),'state is valid');
 function resident(kind,o={}){let t=fresh(),p=caughtOne(kind,{name:'Fern',...o});state.wild.carrier=[];t.pet=p;if(isFish(kind)){t.water=1;if(isSea(kind))t.salt=true}t.step=8;delete p.held;p.feeds=1;p.born=clock-6*DAY;routine(t,p);initLife(p);state.ribbons=[];return t}
 const every=f=>{for(let [w,h] of [[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]]){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const log=kind=>(state.log??={})[kind]??={first:clock-60*DAY,traits:[],seen:[],stages:[],pics:[],relics:[],awards:[]};
 // Lets grown critters go on the given days before noon, through the reserve's own rules for keepsakes.
 function gone(kind,...days){let r=state.reserve??=newReserve(noon-60*DAY);for(let d of days){log(baseOf(kind)).relics.push({name:'Fern',at:clock-d*DAY,gift:'Lily pad',...(breedOf(kind)&&{breed:breedOf(kind)})});r.homes[kind]=(r.homes[kind]||0)+1}}
 const near=(a,b,e=.01)=>assert(Math.abs(a-b)<e,a+' is not '+b);

 const ids=kinds.flatMap(k=>[k,...breeds[k]||[]]);
 const know=()=>{fresh();state.known=kinds.slice();for(let id of ids){let k=baseOf(id);entry(makePet({...rollCritter(k),breed:breeds[k]?breeds[k].indexOf(id)+1:0,coat:0},clock));(state.sorts??={})[id]??={at:clock,n:1}}};
 // ---- Beads: one for each coat, filled only for those owned.
 {know();let fills=[],old=rect;rect=(x,y,w,h,c)=>{fills.push([x,y,w,h,c]);return old(x,y,w,h,c)};
 for(let k of kinds)for(let own of [[],[0],[2,4],[0,1,2,3,4,5]]){state.log[k].colours=own.slice();fills=[];coatBeads(k,10,20);for(let c=0;c<6;c++){let on=fills.some(f=>f[0]===11+c*8&&f[1]===21&&f[4]===beads[c][1]);assert.equal(on,own.includes(c),k+' '+c)}}
 delete state.log.Frog.colours;assert.equal(coloursOf('Frog').join(),'0');delete state.log.Newt;assert.equal(coloursOf('Newt').length,0);rect=old;assert.equal(new Set(beads.flat()).size,12);for(let c=1;c<6;c++)assert(Object.values(palette(c)).includes(beads[c][0]),'Bead '+c+' matches its coat');console.log('Beads passed')}
 // ---- Every critter card counts them and opens the album at its own species.
 {know();let got=cardBook().got;for(let id of cardIds)got[id]=clock;state.cards.news=[];for(let k of kinds)state.log[k].colours=[0,3];
 for(let id of cardIds){let q=cardInfo(id);openCard(id);state.cards.news=[];let page=look();if(!q.kind||q.star){assert(!hits.some(h=>h.label.startsWith('Colours ')),id);continue}
 assert(page.includes('2/6'),id);assert(hits.some(h=>h.label==='Colours 2 of 6'),id+' '+state.log[baseOf(q.kind)].colours+' '+hits.map(h=>h.label)+page);tap('Colours 2 of 6');assert.equal(panel,'colours');assert.equal(kinds.filter(q=>state.known.includes(q))[colourPage],baseOf(q.kind),id);assert(sees(baseOf(q.kind)+'   2/6'),id)}
 openCard('Frog:0');every(layout);console.log('Cards passed')}
 // ---- One row under a species page, with the rest under More.
 {know();const extra=['Its basics','Pairs','Kinds','Colours','Field book'],apart=(row,id)=>row.forEach((a,i)=>row.slice(i+1).forEach(b=>assert(a.x+a.w<=b.x||b.x+b.w<=a.x||a.y+a.h<=b.y||b.y+b.h<=a.y,id+' '+a.label+' overlaps '+b.label)));
 for(let id of ids){let k=baseOf(id),want=extra.filter(l=>l==='Kinds'?!!breeds[k]:l==='Pairs'?!isLoner(k):true);detail=id;leafPage=0;show('detail');draw();assert(!hits.some(h=>extra.includes(h.label)),id);
 let row=hits.filter(h=>['Profile','Photos','History','Status','More pages'].includes(h.label));assert.equal(row.length,5);assert.equal(new Set(row.map(h=>h.y)).size,1);apart(row,id);for(let h of row)assert(tw(h.label==='More pages'?'More':h.label)+4<=h.w,h.label);
 tap('More pages');let list=hits.filter(h=>extra.includes(h.label));assert.deepEqual(list.map(h=>h.label).join(),want.join(),id);apart(list,id);every(()=>{layout();for(let l of want){let h=hits.find(q=>q.label===l);assert.equal(find(h.x+h.w/2,h.y+h.h/2).label,l,id+' '+l+' can be tapped')}});
 tap('Close menu');assert.equal(panel,'detail');assert(!has('Colours'));tap('More pages');tap('Colours');assert.equal(panel,'colours');assert(look().includes(k+'   '),id);goBack();assert.equal(panel,'detail');assert(!has('Colours'),'More closes behind you')}
 for(let [l,p] of [['Its basics','basics'],['Pairs','duo'],['Kinds','sorts'],['Field book','book']]){detail='Frog';show('detail');tap('More pages');tap(l);assert.equal(panel,p,l)}
 for(let f of [0,1,2,3]){detail='Frog';leafPage=f;show('detail');every(layout)}leafPage=0;console.log('Species pages passed')}
 // ---- The profile leaf: labelled, true to the log, and nothing written over anything else.
 {know();let spots=[],old=txt;txt=(s,x,y,c,a,z)=>{let w=tw(String(s))*(z||1),l=a==='left'?x:a==='right'?x-w:x-w/2;if(inside)spots.push([String(s),l,y,w]);return old(s,x,y,c,a,z)};
 for(let id of ids)for(let full of [false,true]){let k=baseOf(id),e=state.log[k],own=kinOf(id),acts=profileOf(k).acts;
 e.seen=full?acts.map((_,i)=>i):[];e.stages=full?['Baby','Young','Juvenile','Adult']:['Adult'];if(breeds[k]&&e.kin)for(let q of Object.values(e.kin)){q.name='Wwwwwwwwwwww';q.sign=full?clock:0}else{e.name='Wwwwwwwwwwww';e.sign=full?clock:0}
 e.awards=full?Array(12).fill('Best friend'):[];detail=id;leafPage=0;show('detail');spots=[];let page=look();
 for(let s of ['What it needs','Home','Favourite food','Habits to spot','Ages you have seen',isFish(k)?'Water':'Warmth',rangeText(k),species[k][3]])assert(page.includes(s),id+' '+s);
 let of=acts.length+(signatures[id]?1:0);assert(page.includes((full?of:0)+' of '+of),id+' habits');assert(page.includes((full?4:1)+' of 4'),id+' ages');assert.equal((page.match(/Not yet/g)||[]).length,full?0:of);assert.equal(page.includes('Observed'),false);
 if(signatures[id])assert(page.includes(full?signatures[id].name:'A habit all its own'),id);
 for(let i=0;i<spots.length;i++)for(let j=i+1;j<spots.length;j++){let [a,ax,ay,aw]=spots[i],[b,bx,by,bw]=spots[j];if(ax<bx+bw&&bx<ax+aw&&Math.abs(ay-by)<8)assert.fail(id+': "'+a+'" is under "'+b+'"')}}
 txt=old;console.log('Profiles passed')}
 // ---- Homes in words come from the same table as Its basics.
 {for(let k of kinds){let s=homeText(k);assert(/^[A-Z0-9]/.test(s)&&!/undefined|NaN| 0 or less/.test(s),k+' '+s);let c=stats(newTank(clock));if(isFish(k))c.water=1;for(let [n] of eggNeeds(k,c))if(n!=='Warmth')assert(s.toLowerCase().includes(n.toLowerCase()),k+' '+n);assert(wrap(s,118).length<=3,k)}
 assert.equal(homeText('Scorpion'),'Sand, 2 rocks and no moisture');console.log('Homes passed')}
 // ---- Quick supplies hold only what suits the tank.
 {let t=fresh(),quick=()=>{draw();return hits.filter(h=>/^Use /.test(h.label)).map(h=>h.label.slice(4))};innerHeight=932;innerWidth=430;resize();for(let k of keys(t.bag))t.bag[k]=0;t.bag.soil=t.bag.log=t.bag.pondweed=t.bag.gravel=3;let land=quick();assert(land.includes('soil')&&land.includes('log'),land.join());assert(!land.includes('pondweed'));
 state.coins=200;assert(fillTank(t));for(let k of keys(t.bag))t.bag[k]=0;t.bag.soil=t.bag.log=t.bag.pondweed=t.bag.gravel=3;let wet=quick();assert(wet.includes('pondweed')&&wet.includes('gravel'),wet.join());assert(!wet.includes('soil')&&!wet.includes('log'));console.log('Quick supplies passed')}
 console.log('Phase 47 clearer pages: passed');
}
