// 1.19.0: the valley party: when it opens, who comes, what is said, the closing credits, the keepsake, and play going on. See docs/HISTORY.md.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const nil=()=>{},g={fillRect:nil,save:nil,restore:nil,drawImage:nil,beginPath:nil,clip:nil,rect:nil},png='data:image/png;base64,'+Buffer.from([137,80,78,71]).toString('base64'),el={getContext:()=>g,style:{},append:nil,replaceChildren:nil,getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),setPointerCapture:nil,setAttribute:nil,toDataURL:()=>png,click(){saved.push(el.download)}};
let saved=[],later=[],kept={},heard={},phone={},addr={protocol:'https:',origin:'https://example.test',pathname:'/shop/',search:'',hash:''};
vm.runInNewContext(src+'\n('+run+')().then(()=>done())',{console,assert,saved,later,kept,heard,phone,addr,location:addr,history:{replaceState:(a,b,u)=>{addr.hash='';addr.to=u}},done:()=>console.log('Phase 119 checks passed'),Uint8Array,atob,navigator:phone,File:class{constructor(a,name,o){this.bytes=a[0];this.name=name;this.type=o.type}},URL:{createObjectURL:()=>'blob:x',revokeObjectURL:nil},window:{addEventListener:(k,f)=>{heard[k]=f}},innerWidth:320,innerHeight:568,requestAnimationFrame:nil,setTimeout:f=>later.push(f),clearTimeout:nil,document:{querySelector:()=>el,createElement:()=>el},localStorage:{getItem:k=>kept[k]??null,setItem:(k,v)=>{kept[k]=v}}});
async function run(){
 const noon=new Date(2026,6,8,13).getTime();let clock=noon;Date.now=()=>clock;
 let words=[];const ot=txt;txt=(s,...a)=>{words.push(String(s));return ot(s,...a)};
 const look=()=>{words=[];draw();return words.join(' ')},sees=s=>look().includes(s),has=l=>{draw();return hits.some(h=>h.label===l)},tap=l=>{draw();let h=hits.findLast(h=>h.label===l);assert(h,l+' missing in '+(panel||scene)+': '+hits.map(h=>h.label));let r=h.fn();draw();return r};
 const layout=()=>{look();for(let h of hits)if(h.w<W-4)assert(h.x>=-1&&h.x+h.w<=W+1&&h.y>=-1&&h.y+h.h<=H+1,[panel,h.label,h.x,h.y,h.w,h.h,W,H].join())};
 const every=fn=>{for(let [w,h] of [[320,568],[375,667],[390,844],[430,932]]){innerWidth=w;innerHeight=h;resize();fn()}innerWidth=320;innerHeight=568;resize()};
 const quiet=()=>{panel='';trail=[];until=0;toast='';absence=null;game=null;scene='home';lull=0};

 for(let k of keys(intros))if(k!=='party')intros[k][0]=()=>false;
 const friend=(kind,name,days)=>({...palLooks({...makePet(rollCritter(kind),clock),name,breed:0}),at:clock-days*DAY,days:9});
 // A shop that has done everything: all seven corners, or all but one.
 function valley(left=0,names=12){
  state=blank(clock);state.slots=3;state.muted=true;state.keeper={name:'Robin',man:true};state.known=['Snail','Frog','Hedgehog','Minnow'];let t=newTank(clock),p=makePet({...rollCritter('Snail'),grown:true},clock-3*DAY);delete p.moonlit;Object.assign(p,{name:'Pebble',feeds:4,food:90,drink:90,fun:90,health:95});t.pet=p;t.ever=true;t.step=8;t.last=clock;state.tanks=[t];entry(p).first=clock-30*DAY;for(let e of Object.values(state.log))e.pics=[];
  state.reserve=newReserve(clock-30*DAY);state.reserve.walk=clock-9*DAY;notices.forEach((q,i)=>{let n=i<notices.length-left?q.need:q.need-1;state.reserve.pop[q.id]=n;if(n)state.reserve.homes[q.kind]=n});
  state.friends=['Hedgehog','Frog','Minnow','Newt','Snail','Butterfly','Sand lizard','Perch','Cricket','Toad','Field mouse','Ladybird'].slice(0,names).map((k,i)=>friend(k,['Bramble','Clover','Fin','Olive','Turbo','Poppy','Basil','Ripple','Chirp','Hop','Acorn','Dot'][i],i*3+1));
  shopData().regulars=[3,2,2,4,1,2];shopData().next=clock+9e9;state.intro={xp:clock-9*DAY};partyNow=null;landMan=null;quiet()
 }
 const good=why=>assert(valid(JSON.parse(JSON.stringify(state))),why);
 assert.equal(lowName('Eurasian minnow'),'Eurasian minnow');
 // ---- When it opens.
 valley(1);good('one corner to go');assert(!valleyHealed());assert.equal(introDue(),'');assert.equal(partyShut(),'6 of 7 corners thrive');openParty();assert.equal(scene,'home');assert(/6 of 7/.test(toast));assert.deepEqual([...partyTip()],[]);
 assert(wardenLines().some(a=>/we should have a party/.test(a[0])),'there is something to look forward to');assert(!wardenLines().some(a=>/Will you come/.test(a[0])));
 quiet();show('reserve');draw();assert(!has('Go to the valley party'));
 // The two rare notices are not needed for it.
 valley();good('healed');assert(valleyHealed()&&!noticeDone(rescues[0]));assert.equal(partyShut(),'Opens very soon');assert.equal(introDue(),'party');lull=0;draw();assert.equal(panel,'partynews','an older save is told as well');every(layout);tap('Later');assert.equal(panel,'');
 assert(partyOpen()&&!partyHeld());assert(partyTip()[0][0].includes('Ellis'));assert(wardenLines()[0][0].includes('ready for the party')||wardenLines()[1][0].includes('ready for the party'));
 state.reserve.rescued=[];visitReserve();scene='valley';dismiss();for(let x of [60,150,300,700]){landMan={x,v:.5,path:[],dir:1,stamp:T};landSnap=true;every(look)}
 show('reserve');every(layout);tap('Go to the valley party');assert.equal(scene,'party');assert.equal(panel,'');
 console.log('Opening passed');
 // ---- The evening, from the first guest to the last light.
 const q=()=>partyNow,step=s=>{T+=s};every(layout);assert.equal(q().guests.town.length,6);assert.equal(q().guests.dry.length,9);assert.equal(q().guests.wet.length,2);
 assert(q().guests.dry.some(f=>f.name==='Dot'),'the very first comes');assert(q().guests.dry.some(f=>f.name==='Bramble'),'and so does the newest');
 for(let i=0;i<30;i++){step(.4);every(()=>draw())}
 let said=[];for(let i=0;i<9&&!q().cheer;i++){let s=look();assert(s.includes('Ellis'));assert(wrap(q().lines[q().line],134).length<=3,q().lines[q().line]);every(layout);said.push(q().lines[q().line]);step(1);tap('Next');step(.7);every(()=>draw())}
 assert(q().cheer);let talk=said.join(' ');assert(talk.includes('Dot the ladybird')&&talk.includes('Robin')&&talk.includes('6 people')&&talk.includes('snail')&&/No fireworks/.test(talk),talk);
 assert.equal(q().line,q().lines.length-1);assert(sees('Hooray!'));every(layout);
 // It counts from the cheer on: XP once, the keepsake once, and no coins.
 assert.equal(state.reserve.party,clock);assert(prizeMine('valleyoak'));good('held');
 let had=state.coins;tap('Carry on');assert(q().roll);every(layout);assert.equal(state.coins,had);
 let seen='';while(partyNow){step(.6);seen+=' '+look();assert(T<1e5)}for(let s of ['Tiny Habitat','Robin of Mosswood','Dot the ladybird','Bramble the hedgehog','Fin the minnow','Poppy, nature writer','Ellis, the warden','species met','Settings, Credits','Thank you for looking after small things','opens as usual'])assert(seen.replace(/ +/g,' ').includes(s)||seen.includes(s.split(', ')[0]),s);
 draw();assert.equal(scene,'valley');assert.equal(panel,'partydone');every(layout);
 tap('Picture');every(layout);assert.equal(onCard.kind,'party');withPen(ctx,1,T,paintCard);dismiss();draw();
 console.log('The evening passed');
 // ---- Again, as often as anybody likes, with nothing paid twice.
 clock+=DAY;state.tanks.forEach(t=>t.last=clock);quiet();draw();checkCards();let xp=state.xp,when=state.reserve.party;show('partydone');tap('Hold it again');assert.equal(scene,'party');for(let i=0;i<20&&!q().cheer;i++){step(1);tap('Next')}assert.equal(state.reserve.party,when);assert.equal(state.xp-xp,0,xpWhy);tap('Carry on');tap('Skip');assert.equal(panel,'partydone');tap('Carry on');assert.equal(panel,'prize','the keepsake is shown afterwards');state.prizes.news=[];quiet();scene='valley';
 assert(wardenLines().at(-1)[0].includes('another party'));assert.deepEqual([...partyTip()],[]);assert.equal(introDue(),'');
 // Leaving early is fine, and it waits.
 valley();openIntro('party');tap('Go to the party');step(1);tap('Next');tap('Leave');assert.equal(scene,'valley');assert.equal(panel,'');assert(!partyHeld());assert(partyTip().length);good('left early');
 // No page opens over the party by itself.
 openParty();state.ribbons=['Settled in'];state.prizes={got:{},own:{},news:['stonefrog']};until=0;draw();assert.equal(panel,'');assert.equal(scene,'party');state.ribbons=[];state.prizes.news=[];
 // With less movement on, everything stands still and the credits come page by page.
 state.comfort={calm:true};assert(calmOn());valley();state.comfort={calm:true};openIntro('party');openParty();every(layout);for(let i=0;i<20&&!q().cheer;i++){step(1);tap('Next')}tap('Carry on');every(layout);seen='';for(let i=0;i<20&&partyNow;i++){seen+=' '+look();assert(words.length>2,'no empty page');tap(has('Finish')?'Finish':'Next page')}assert(seen.includes('Tiny Habitat')&&seen.includes('small things.')&&seen.includes('tomorrow'));assert.equal(panel,'partydone');
 // A player who named nobody, helped nobody, and one with very many friends.
 valley(0,0);shopData().regulars=[0,0,0,0,0,0];openIntro('party');openParty();assert.equal(q().guests.town.length,0);assert(q().guests.dry.length>=5,'those without a name come too');assert(!q().lines.join().includes('undefined'));every(()=>draw());partyNow.cheer=T;startRoll();assert(!rollLines().map(a=>a[0]).join().includes('undefined'));partyNow.roll=null;leaveParty();draw();
 valley();state.friends=Array.from({length:90},(_,i)=>friend('Snail','Dot',i));openIntro('party');openParty();assert(rollLines().some(a=>a[0]==='and 30 more'));assert(rollLines().every(a=>tw(a[0])<=184));
 state.pals={here:{...friend('Toad','Guest',0),id:5,note:1,from:'Mei',day:0,met:null},next:[],book:[],sent:[],mail:[],news:[]};openParty();assert(q().guests.dry.some(f=>f.name==='Guest'),'a guest of the day comes along');every(()=>draw());
 // In every season, and at any hour.
 for(let [m,h] of [[0,3],[3,9],[6,13],[9,23]]){clock=new Date(2026,m,8,h).getTime();let was=nowIs;every(()=>draw());assert.equal(nowIs,was,'the clock is put back')}
 leaveParty();valley();state.reserve.party='soon';assert(!valid(JSON.parse(JSON.stringify(state))));state.reserve.party=clock;good('a good date');
 // The help page says how far it is.
 valley(3);assert.equal(partyShut(),'4 of 7 corners thrive');
}
