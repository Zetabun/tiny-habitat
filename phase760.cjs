// Run with node phase760.cjs. Wildlife surveys: measuring, letting go, meeting again, the guess and the graph. Comfort settings.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const nil=()=>{},g={fillRect:nil,save:nil,restore:nil,drawImage:nil,beginPath:nil,clip:nil,rect:nil},el={getContext:()=>g,style:{},append:nil,replaceChildren:nil,getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),setPointerCapture:nil,setAttribute:nil};
vm.runInNewContext(src+'\n('+run+')()',{console,assert,window:{},innerWidth:320,innerHeight:568,requestAnimationFrame:nil,setTimeout:nil,clearTimeout:nil,document:{querySelector:()=>el,createElement:()=>el},localStorage:{getItem:()=>null,setItem:nil}});
function run(){
 const noon=new Date(2026,6,8,13).getTime();let clock=noon;Date.now=()=>clock;
 // Later introductions have suites of their own.
 for(let k of ['calls', 'letgo', 'pals', 'party', 'neighbours'])intros[k][0]=()=>false;
 let words=[];const ot=txt;txt=(s,...a)=>{words.push(String(s));return ot(s,...a)};
 const look=()=>{words=[];until=0;state.ribbons=[];if(state.cards)state.cards.news=[];draw();return words.join(' ')},sees=s=>look().includes(s),tap=l=>{draw();let h=hits.findLast(h=>h.label===l);assert(h,l+' missing in '+(panel||scene)+': '+hits.map(h=>h.label));h.fn();draw()};
 const layout=()=>{look();for(let h of hits)if(h.w<W-4)assert(h.x>=-1&&h.x+h.w<=W+1&&h.y>=-1&&h.y+h.h<=H+1,[panel||scene,h.label,h.x,h.y,h.w,h.h,W,H].join())};
 const every=fn=>{for(let [w,h] of [[320,568],[360,640],[375,667],[390,844],[430,932],[768,1024],[1280,720]]){innerWidth=w;innerHeight=h;resize();fn()}innerWidth=390;innerHeight=844;resize()};
 const g0=el0(),has=l=>{draw();return hits.some(h=>h.label===l)},page0=()=>shelfPage(aisleItems(tab),8,storePage).items;
 function el0(){return document.querySelector().getContext()}
 const copy=o=>JSON.parse(JSON.stringify(o)),ok=()=>assert(valid(copy(state)),'state is valid'),quiet=()=>{panel=tool='';until=0;zoom=null;scene='home';state.ribbons=[];lull=clock+59000;if(state.moon)state.moon.news=[];if(state.cards)state.cards.news=[]};
 function home(k,name){let t=newTank(clock),p=makePet({...rollCritter(k),grown:true,seed:1,moonlit:false},clock-9*DAY);p.name=name;p.feeds=4;t.pet=p;t.ever=true;t.step=8;if(isFish(k)){t.water=1;if(isSea(k))t.salt=true}routine(t,p);initLife(p);for(let i=0;i<20;i++)t.cells[i]={g:'soil'};t.chores=[];return t}
 // One tank for each kind named, all looked after, with the sets already introduced.
 function shop(...list){clock=noon;state=blank(clock);state.muted=true;state.coins=300;state.keeper={name:'Robin',man:true};state.slots=6;state.known=['Snail','Frog','Hedgehog','Cricket','Gecko','Perch','Minnow','Toad','Newt'];state.temps=2;delete state.menus;state.wild={...wildStock(),trips:9};state.homes={news:[]};shopData().regulars=[1,1,1,0,0,0];shopData().next=clock+9e5;state.intro={toys:clock,snaps:clock,fair:clock,sets:clock,survey:clock,xp:clock};for(let [i,k] of list.entries())state.tanks.push(home(k,['Moss','Dot','Nutmeg','Pip','Bartholomew1'][i]));game=absence=practice=null;watching=false;T=5;coinSpot=null;sliding=null;quiet();return state.tanks[0]}
 const caughtOne=(kind,o={})=>{let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);entry(p);return p};
 // A wild catch of a species met before, ready to be counted.
 const wild1=(k,o={})=>{let p=caughtOne(k,{seed:77,...o});p.from=5;state.wild.tally={...state.wild.tally,[k]:3};return p};
 // ---- Every real species has a size, always inside what its page says.
 {shop('Snail');let all=realKinds.concat(keys(redList)).filter((k,i,l)=>l.indexOf(k)===i&&!mythic(k));for(let k of all){
 assert(bodySizes[k],k+' has a size');let base=baseOf(k),fact=nature[k][1],unit=fact.includes('cm')?100:10,top=k==='American eel'?12000:k==='Longfin eel'?20000:k==='Ochre star'?5000:max(...fact.match(/[\d.]+/g).map(Number))*unit;
 for(let gender of ['Male','Female'])for(let seed=0;seed<101;seed+=9){let last=0;for(let aged of [0,5,30,300]){let v=bodySize({kind:base,breed:breeds[base]?breeds[base].indexOf(k)+1:0,gender,seed,grown:true,aged,born:clock,awards:[]},clock);assert(v>0&&v>=last,k+' never shrinks');last=v;if(!(k==='Eel'&&gender==='Female'))assert(v<=top*1.12,[k,gender,v,top].join())}}
 }assert.equal(bodySizes.Eel[1],7000);console.log(all.length+' sizes passed')}
 // ---- Who can be counted.
 {shop('Snail');let p=wild1('Newt');assert(canSurvey(p));for(let o of [{hatched:true},{yard:true},{moonlit:true},{meant:4},{from:null}])assert(!canSurvey(Object.assign(Object.create(null),p,o))&&!countable({...p,...o}));
 state.wild.tally.Newt=1;assert(!canSurvey(p),'The first of a species is for keeping');state.wild.tally.Newt=2;delete state.intro.survey;assert(!canSurvey(p));openCritter(p);assert(has('Set free')&&!has('Survey'));ok()}
 // ---- Introduced once, when there is somebody to try it on.
 {shop('Snail');delete state.intro.survey;state.intro={xp:clock-9*HR};for(let k of ['toys','today','snaps','fair','sets','cam','away'])state.intro[k]=clock-3*DAY;state.menus={open:keys(menuInfo),fresh:[],news:[],at:clock-3*DAY};let was=menuInfo;assert.equal(introDue(),'');wild1('Newt');assert.equal(introDue(),'survey');panel='';lull=0;until=0;draw();assert.equal(panel,'surveynews');every(layout);tap('Try your first survey');assert.equal(panel,'survey');assert.equal(introDue(),'');ok()}
 // ---- One survey, from the critter's page to the notes.
 {shop('Snail');let p=wild1('Newt',{look:[1,0,2,1]}),coins=state.coins;openCritter(p);assert(!has('Set free'));tap('Survey');assert.equal(panel,'survey');assert(!sees('Spotted with Socks'),'The notes are written one by one');every(layout);tap('Skip the notes');assert(sees(sizeText(bodySize(p)))&&sees('Spotted with Socks')&&sees('Quiet pool'));every(layout);
 tap('Change');typing.text='Turbo';tap('Use this name');assert.equal(panel,'survey');assert(sees('Name:  Turbo'));assert(carried().includes(p)&&!state.surveys?.n,'Nothing is written yet');
 tap('Not now');assert.equal(panel,'critter');tap('Survey');assert(sees('Name:'));surveyName='Turbo';tap('Let it go');assert.equal(panel,'surveyed');assert.equal(carried().length,0);assert.equal(state.coins,coins+SURVEYPAY);let r=state.surveys.list[0];assert.equal(r.name,'Turbo');assert.equal(r.c.kind,'Newt');assert.equal((state.friends||[]).length,0);every(layout);draw();draw();assert.equal(state.coins,coins+SURVEYPAY,'Drawing pays nothing');ok();tap('Your surveys');assert(sees('Turbo'));tap('All species');assert(sees('1 counted'));every(layout)}
 // ---- Three a day at the better rate, then the usual thank you. Rewards at 5, 15, 30 and 60, once each.
 {shop('Snail');let gain=[];for(let i=0;i<5;i++){let c=state.coins,e=finishSurvey(wild1('Newt',{seed:i*50}),'A'+i,clock);gain.push(state.coins-c-e.bonus)}assert.equal(gain.join(),'12,12,12,8,8');assert.equal(state.surveys.paid,1);clock+=DAY;let c=state.coins;finishSurvey(wild1('Newt'),'B',clock);assert.equal(state.coins,c+12);
 let sum=0;for(let i=6;i<75;i++){let e=finishSurvey(wild1(i%2?'Newt':'Toad',{seed:i}),'C'+i,clock);sum+=e.bonus;ok()}assert.equal(sum,80+150+250);assert.equal(state.surveys.list.length,SURVEYMAX);assert.equal(state.surveys.paid,4);surveyEnd={r:state.surveys.list[0],pay:8,bonus:0,q:groupFor('Newt')};show('surveyed');every(layout);openSurveys();every(layout);tap('Newts surveys');every(layout);for(let i=0;i<8;i++){tap('Page '+(surveyPage+1)+'/'+hits.find(h=>h.label.startsWith('Page ')).label.split('/')[1]);layout()}}
 // ---- Meeting again: at least three days later, certain the first time, and never in place of somebody new or Moonlit.
 {shop('Snail');for(let i=0;i<3;i++)finishSurvey(wild1('Newt',{seed:i*50,gender:'Male',aged:4}),'N'+i,clock);let mk=o=>({...rollCritter('Newt',0),breed:0,...o}),z={};clock+=2*DAY;assert(!maybeKnown(mk(),clock,z).sid);clock+=1.1*DAY;let c=mk({moonlit:true});assert.equal(maybeKnown(c,clock,z),c);c=rollCritter('Toad',0);assert.equal(maybeKnown(c,clock,z),c);
 let again=maybeKnown(mk(),clock,z);assert(again.sid&&z.marks==null&&again.grown);assert.equal(again.aged,7);assert(validGenes(again,true));
 state.wild.set={spot:5,trap:0,bait:0,start:clock,due:clock+1000,kind:'Newt',ready:false,critter:again};state.wild.traps[0]=true;ok();show('forest');let words0=look();assert(!/N[012]\b/.test(words0)&&!sees('again'),'The trap keeps its secret');clock+=2000;checkTrap(clock);assert(collectTrap());let p=caught;assert(p.name.startsWith('N')&&p.sid===again.sid);revealAt=-99;show('catch');assert(sees('You met '+p.name+' again!')&&sees('3 days ago'));every(layout);ok();
 assert(!surveyedOut(clock+9*DAY).some(r=>r.id===p.sid),'Nobody can be in two places');let was=surveyRecord(p).was,coins=state.coins;openSurvey(p);surveyAt=-99;assert(sees('since you last met')||sees('same size'));every(layout);tap('Let it go');assert.equal(state.coins,coins+AGAINPAY);let r=state.surveys.list.find(r=>r.id===p.sid);assert.equal(r.n,2);assert(r.was>=was);assert.equal(state.surveys.met,1);every(layout);ok();
 // Kept instead: it stays home, and its record waits. An old one has gone for good.
 clock+=4*DAY;let r2=surveyedOut()[0],q=makePet({...r2.c,sid:r2.id,grown:true},clock);state.tanks[0].mate=null;state.tanks[0].pet=q;assert(!surveyedOut().includes(r2));clock+=300*DAY;assert.equal(surveyedOut().length,0,'Long lives end too')}
 // ---- The guess is close to the number the game uses, over many catches.
 {shop('Snail');let live=patchSize('Newt'),s=surveyBook();s.met=1;for(let i=0;i<4;i++)finishSurvey(wild1('Newt',{seed:i*50,aged:0,stats:[9,5,5,5,5]}),'N'+i,clock);clock+=4*DAY;let n=0;for(let i=0;i<4000;i++){let z={},c=maybeKnown({...rollCritter('Newt',0),breed:0},clock,z),p=makePet(c,clock);surveyArrive(p,z);n+=!!c.sid}assert(abs(n/4000-4/live)<.04,[n,live].join());assert(abs(livesNear('Newt')-live)<=1,livesNear('Newt')+' for '+live);assert.equal(livesNear('Toad'),0)}
 // ---- The graph: a small lift, once a day and eight times at most. It never ends the drift or moves the reserve's own numbers.
 {shop('Snail');state.reserve=newReserve(clock-30*DAY);let q=groupFor('Newt'),was=storyAt(q,clock),pop=populationAt(q,clock);finishSurvey(wild1('Newt'),'A',clock);finishSurvey(wild1('Newt'),'B',clock);assert.equal(state.surveys.help.length,1);let up=storyAt(q,clock+1)-was;assert(up>.01&&up<.03,up);assert.equal(populationAt(q,clock),pop);
 for(let i=0;i<20;i++){clock+=DAY;finishSurvey(wild1('Newt'),'C',clock)}assert.equal(state.surveys.help.length,SURVEYHELP);assert(storyAt(q,clock)-storyAlone(q,clock)<.4);openHistory(q);assert(sees('Survey'));every(layout);show('trends');every(layout);ok()}
 // ---- Saves: a broken book is refused, and one without it is fine.
 {shop('Snail');finishSurvey(wild1('Newt'),'A',clock);ok();for(let f of [s=>s.surveys.list=5,s=>s.surveys.n=-1,s=>s.surveys.list[0].c.kind='Dog',s=>s.surveys.list[0].spot=99,s=>s.surveys.help=[['Dog',5]],s=>s.surveys.seen={Dog:[1,1]},s=>s.comfort={calm:3},s=>s.comfort={loud:true}]){let s=copy(state);f(s);assert(!valid(s),String(f))}let s=copy(state);delete s.surveys;delete s.comfort;assert(valid(s))}
 // ---- Comfort. Each choice has a switch, is saved, and stays for a new game.
 {shop('Snail');show('settings');every(layout);tap('Comfort');every(layout);for(let [k,name] of comforts){assert(!comfy(k));tap(name+', off');assert(comfy(k));assert(has(name+', on'))}every(layout);ok();
 // Less movement: the empty scene is painted the same at any moment, and the critter still moves.
 let trace=()=>{let l=[],old=rect;rect=(...a)=>{l.push(a.join());return old(...a)};try{scenery()}finally{rect=old}return l.join(';')};T=5;let a=trace();T=11.7;assert.equal(trace(),a);state.comfort.calm=false;T=5;a=trace();T=11.7;let b=trace();state.comfort.calm=true;assert(T===11.7);
 zoom={start:T,x:0,y:0,into:true};panel='';zoomFrame();assert.equal(zoom,null);
 menuAt=T;show('menu');draw();let top1=hits.find(h=>h.label==='Counter').y;T+=3;draw();assert.equal(hits.find(h=>h.label==='Counter').y,top1,'The menu opens in place');panel='';
 // Bolder text: wider strokes, darker ink, the same place.
 let l=[],old=rect;rect=(x,y,w,h,c)=>l.push([x,w,c]);txt('I',50,50,'c');state.comfort.bold=false;let m=l;l=[];txt('I',50,50,'c');rect=old;assert.equal(m[0][2],'b');assert.equal(l[0][2],'c');assert.equal(m[0][0],l[0][0]);assert.equal(m[0][1],l[0][1]+.5);
 // Ticks on finished rows, and crosses on tiles.
 l=[];rect=(x,y,w,h,c)=>l.push(c);frame(0,0,100,20,'#e1f3bc','j','m');let ticked=l.length;state.comfort.shapes=false;l=[];frame(0,0,100,20,'#e1f3bc','j','m');assert(ticked>l.length);l=[];tileMark(5,5,true);assert.equal(l.length,0);rect=old;
 // The reading glass: a held finger shows it, lifting the finger presses nothing, and a quick tap still works.
 show('comfort');draw();let h=hits.find(h=>h.label==='Bolder text, off'),at={button:0,pointerId:1,clientX:(h.x+20)*innerWidth/W,clientY:(h.y+20)*innerHeight/H,preventDefault(){}},el=canvas;innerWidth=390;innerHeight=844;resize();at.clientX=(h.x+20)*390/W;at.clientY=(h.y+20)*844/H;
 el.onpointerdown(at);clock+=200;draw();assert(!down.glass);clock+=400;draw();assert(down.glass);el.onpointermove({...at,clientX:at.clientX+40});assert(down.gx>down.sx);draw();el.onpointerup(at);assert(!down&&!state.comfort.bold&&panel==='comfort');el.onpointerdown(at);clock+=100;el.onpointerup(at);assert(state.comfort.bold);
 el.onpointerdown({...at,clientX:195,clientY:3});clock+=600;draw();el.onpointerup(at);assert.equal(panel,'comfort','A press on nothing does nothing');
 let keep=copy(state.comfort);show('settings');tap('New game');tap('Confirm');assert.deepEqual(copy(state.comfort),keep);assert(state.tanks.length===0);ok();console.log('Comfort passed')}
 console.log('Phase 76 passed')
}
