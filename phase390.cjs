// Run with node phase390.cjs. Music and its volumes, a page and a card for each kind, and notices that count every kind, using the script shipped in index.html.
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
 // The garden behind the tank is painted once for each size and season. Painting it again for every page is most of the work.
 {const paint=greenhouse,seen={};greenhouse=()=>{let k=[W,H,seasonOf()].join();if(seen[k])return;seen[k]=1;paint()}}
 const every=f=>{for(let [w,h] of [[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]]){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const log=kind=>(state.log??={})[kind]??={first:clock-60*DAY,traits:[],seen:[],stages:[],pics:[],relics:[],awards:[]};
 // Lets grown critters go on the given days before noon, through the reserve's own rules for keepsakes.
 function gone(kind,...days){let r=state.reserve??=newReserve(noon-60*DAY);for(let d of days){log(baseOf(kind)).relics.push({name:'Fern',at:clock-d*DAY,gift:'Lily pad',...(breedOf(kind)&&{breed:breedOf(kind)})});r.homes[kind]=(r.homes[kind]||0)+1}}
 const near=(a,b,e=.01)=>assert(Math.abs(a-b)<e,a+' is not '+b);
 const fill=(t,k,n,from=0)=>{for(let i=from;i<from+n;i++){if(!left(t,k))assert(buy(t,k),k);assert(place(t,k,i,clock),k+' @ '+i)}},rich=()=>{let t=fresh();state.coins=9000;return t};
 const kindsOf=k=>[k,...breeds[k]],meet=(id,o={})=>{let k=baseOf(id);discover(k);let p=caughtOne(k,{breed:breedOf(id),...o});Object.assign(p,o);entry(p);return p};
 // A small stand-in for Web Audio that remembers what was asked of it.
 let made=[];
 class Node{constructor(kind){this.kind=kind;this.to=[];this.gain=this.param(1);this.frequency=this.param(0);this.Q=this.param(1);this.delayTime=this.param(0);made.push(this)}
 param(v){return {value:v,setValueAtTime(){},linearRampToValueAtTime(a){this.peak=a},exponentialRampToValueAtTime(){},setTargetAtTime(a){this.value=a}}}connect(n){this.to.push(n)}start(at){this.at=at}stop(at){this.end=at}}
 class Context{constructor(){this.state='running';this.currentTime=0;this.sampleRate=100;this.destination={}}resume(){}suspend(){}close(){}createOscillator(){return new Node('osc')}createGain(){return new Node('gain')}createBiquadFilter(){return new Node('filter')}createDelay(){return new Node('delay')}createBufferSource(){return new Node('noise')}createBuffer(){return {getChannelData:()=>new Float32Array(9)}}}
 const reaches=(n,goal,seen=new Set)=>n===goal||!!n?.to&&!seen.has(n)&&(seen.add(n),n.to.some(a=>reaches(a,goal,seen))),oscs=()=>made.filter(a=>a.kind==='osc'),rng=n=>()=>{n=n*16807%2147483647;return n/2147483647};
 // ---- Every piece is slow, soft and in key.
 {let seen=new Set;for(let name in moods)for(let i=1;i<=40;i++)for(let shift of [2,0,-2,-3]){
 let p=compose(name,shift,rng(i*7919+shift+5)),lead=p.notes.filter(a=>!['pad','bass'].includes(a[4])),root=moods[name].root+shift;seen.add(lead.map(a=>a[2]).join());
 assert(p.length>60&&p.length<135,name+' lasts '+p.length);assert(p.notes.every((a,j)=>a[0]>=0&&a[1]>0&&a[3]>0&&a[3]<1&&(!j||a[0]>=p.notes[j-1][0])&&a[0]+a[1]<p.length+8));
 assert(lead.every(a=>a[2]>=root&&a[2]<=root+31&&a[2]<=86),name+' stays in a comfortable range '+Math.max(...lead.map(a=>a[2]-root)));assert(p.notes.every(a=>[0,2,4,5,7,9,11].includes(((a[2]-root)%12+12)%12)),name+' stays in key');
 assert(lead.length/p.length<2.1,name+' is not busy '+lead.length/p.length)}
 for(let i=0;i<9;i++){assert(quietTime(i,0)>=35);assert(quietTime(i,1)<=190);assert(i===0||quietTime(i,.5)>=quietTime(i-1,.5))}console.log('Pieces passed')}
 // ---- Three volumes, each on its own path, and the piece plays, rests and starts again.
 {fresh();window.AudioContext=Context;state.muted=false;assert.deepEqual(channels.map(volumeOf),[2,3,3]);unlockAudio();let run=s=>{for(let i=0;i<s*4;i++){audio.currentTime+=.25;T+=.25;playMusic()}};
 made=[];chime();assert(reaches(oscs()[0],buses.fx)&&!reaches(oscs()[0],buses.nature));made=[];nextAmbience=nextCall=0;state.rain=clock;ambience();let sounds=made.filter(a=>a.kind==='noise'||a.kind==='osc');assert(sounds.length?sounds.every(a=>reaches(a,buses.nature)&&!reaches(a,buses.fx)):true);assert.equal(lane,null);
 made=[];run(1);assert.equal(oscs().length,0,'A quiet moment first');run(4);assert(band.piece);assert(oscs().length&&oscs().every(a=>reaches(a,buses.music)&&!reaches(a,buses.fx)));assert(oscs().every(a=>a.end>a.at&&a.end-a.at<14));
 assert(oscs().every(a=>a.at<=audio.currentTime+1),'Notes are only booked just ahead');run(130);assert(!band.piece||band.played>0);let now1=oscs().length;band.piece=null;band.wait=audio.currentTime+40;run(30);assert.equal(oscs().length,now1,'Silence between pieces');run(16);assert(oscs().length>now1);
 tuneUntil=T+7;run(1);assert(!band.piece,'It makes way for the music box');let hold=band.wait;assert(hold>audio.currentTime+15);tuneUntil=0;
 setVolume('music',0);run(1);let n=oscs().length;run(60);assert.equal(oscs().length,n);assert.equal(buses.music.gain.value,0);assert.deepEqual(copy(state.sound),{music:0,nature:3,fx:3});ok();setVolume('music',1);run(3);assert(oscs().length>n,'It comes straight back');assert.equal(buses.music.gain.value,levels[1]);
 setVolume('nature',0);made=[];nextAmbience=nextCall=0;ambience();assert(!made.some(a=>a.kind==='noise'));toggleAudio();assert(!audio&&!band&&!lane);playMusic();toggleAudio();assert.equal(buses.nature.gain.value,0,'Volumes last through a mute');
 // Asleep, hidden or suspended, nothing plays.
 made=[];audio.state='suspended';run(9);assert.equal(oscs().length,0);audio.state='running';closeSound();delete window.AudioContext;
 for(let bad of [{music:4,nature:3,fx:3},{music:1.5,nature:1,fx:1},{music:1},{music:-1,nature:1,fx:1},[],'x'])assert(!valid({...copy(state),sound:bad}),JSON.stringify(bad));delete state.sound;ok();
 let part=h=>new Date(2026,6,14,h).getTime();clock=part(12);assert(['day','rain'].includes(moodNow()));scene='floor';assert.equal(moodNow(),'shop');scene='home';clock=part(23);assert(['night','rain'].includes(moodNow()));console.log('Volumes passed')}
 // ---- The speaker opens the panel, the same place mutes everything, and it works before there is a tank.
 {for(let none of [true,false]){fresh(!none);if(none)state.keeper={name:'Mabel'};state.muted=false;draw();let s=hits.find(h=>h.label==='Sound on');s.fn();assert.equal(panel,'sound');every(layout);draw();let m=hits.findLast(h=>h.x===s.x&&h.y===s.y&&h.w===s.w);assert.equal(m.label,'Mute everything');m.fn();assert(state.muted);draw();assert(has('Turn sound on'));
 tap('Music quiet');assert(!state.muted&&volumeOf('music')===1,'Choosing a volume turns sound on');tap('Nature off');tap('Taps medium');assert.deepEqual(copy(state.sound),{music:1,nature:0,fx:2});tap('Close sound');assert.equal(panel,'')}
 show('settings');tap('Sound and music');assert.equal(panel,'sound');tap('Close sound');assert.equal(panel,'settings','It goes back to where it was opened');every(layout);dismiss();console.log('Sound panel passed')}
 // ---- Each kind has its own page, with its own name, look, first day and photos.
 {fresh();for(let k in breeds){let i=0;for(let id of kindsOf(k)){let p=meet(id,{name:'N'+k[0]+i,coat:i,bond:i*20});entry(p);i++}state.wild.carrier=[];
 for(let id of kindsOf(k)){let q=kinOf(id),j=kindsOf(k).indexOf(id);assert.equal(q.name,'N'+k[0]+j);assert.equal(q.coat,j);detail=id;for(leafPage=0;leafPage<4;leafPage++){show('detail');every(layout);assert(sees(realName(id)))}leafPage=0;show('detail');assert(sees('N'+k[0]+j)&&!sees('N'+k[0]+(j+1)%4),id)}
 detail=k;leafPage=0;show('detail');tap(realName(breeds[k][1])+' page');assert.equal(detail,breeds[k][1]);if(!isLoner(k)){tap('More pages');tap('Pairs');assert.equal(panel,'duo');every(layout);tap('Go back');assert.equal(detail,breeds[k][1],'Back returns to the same kind')}tap('More pages');tap('Kinds');assert.equal(sortKind,k);dismiss()}ok();
 fresh();meet('Frog',{name:'Fern'});meet('Pool frog',{name:'Bob'});state.wild.carrier=[];detail='Frog';leafPage=0;show('detail');assert(sees('Fern')&&!sees('Bob'));tap('Kind 3 not found');assert.equal(detail,'Frog');detail='Tree frog';assert(sees('Common frog'),'An unknown kind falls back to the first');
 tab=0;bookPage=0;show('book');draw();dismiss()}
 // ---- Four photos for each kind, and the oldest makes way.
 {let t=resident('Frog'),old=document.createElement;t.pet.name='Fern';document.createElement=()=>({getContext:()=>graphics2,toDataURL:()=>'data:image/png;base64,iVBORw0KGgo'+(++shots)});let shots=0,graphics2={drawImage(){}},snap=()=>capture(t,{done:false});
 for(let i=0;i<5;i++){clock+=1000;snap()}discoverKind({kind:'Frog',breed:1},clock);t.pet=meet('Pool frog',{name:'Bob'});state.wild.carrier=[];t.pet.feeds=1;routine(t,t.pet);for(let i=0;i<6;i++){clock+=1000;snap()}
 assert.equal(picsOf('Frog').length,4);assert.equal(picsOf('Pool frog').length,4);assert(picsOf('Pool frog').every(a=>a.name==='Bob'));assert(picsOf('Frog').every(a=>a.name==='Fern'));assert(picsOf('Frog')[0].when>picsOf('Frog')[3].when);ok();
 let bad=copy(state);bad.log.Frog.pics.push({...bad.log.Frog.pics[0]});assert(!valid(bad),'Five of one kind');bad=copy(state);bad.log.Frog.pics[0].sort='Newt';assert(!valid(bad));bad=copy(state);bad.log.Frog.kin.Newt={first:1,coat:0};assert(!valid(bad));bad=copy(state);bad.log.Frog.kin.Frog.coat=9;assert(!valid(bad));
 document.createElement=old;detail='Pool frog';leafPage=1;photoIndex=0;show('detail');every(layout);assert(sees('Bob')&&has('Photo 1/4'));for(let i=2;i<5;i++)tap('Photo '+(i-1)+'/4');dismiss()}
 // ---- A save from 0.38.1 is sorted out: Bob the pool frog gives the common frog its page back.
 {fresh();let a=meet('Frog',{name:'Fern',coat:2});let t=tank();t.pet=a;t.step=8;delete a.held;a.feeds=1;routine(t,a);let b=meet('Pool frog',{name:'Bob',coat:4});state.sorts['Pool frog'].at=clock-DAY;state.wild.carrier=[b];b.held=clock;
 let e=state.log.Frog;e.name='Bob';e.coat=4;delete e.kin;let png='data:image/png;base64,iVBORw0KGgoAAAA';e.pics=[{data:png,when:clock,act:0,name:'Bob'},{data:png,when:clock,act:0,name:'Sam'},{data:png,when:clock-2*DAY,act:0,name:'Old'},{data:png,when:clock,act:0,name:'Fern'}];
 ok();state=restoreWorld(copy(state));ok();assert.equal(kinOf('Pool frog').name,'Bob');assert.equal(kinOf('Pool frog').coat,4);assert.equal(kinOf('Frog').name,'Fern');assert.equal(kinOf('Frog').coat,2);
 assert.deepEqual([...picsOf('Pool frog').map(q=>q.name)],['Bob']);assert.deepEqual([...picsOf('Frog').map(q=>q.name)],['Sam','Old','Fern']);assert(!state.log.Frog.pics.find(q=>q.name==='Sam').sort,'Not guessed');
 // The first frog has gone and nothing recorded it, so its page has no name rather than the wrong one.
 state.tanks[0].pet=null;state.friends=[];delete state.log.Frog.kin;state.log.Frog.name='Bob';state=restoreWorld(copy(state));assert.equal(kinOf('Frog').name,undefined);detail='Frog';leafPage=0;show('detail');assert(sees('Not named yet'));dismiss();
 // A retired one is found among old friends, and a save with no other kinds keeps everything.
 fresh();let p=meet('Frog',{name:'Ivy',coat:3});state.wild.carrier=[];state.log.Frog.bond=70;delete state.log.Frog.kin;state=restoreWorld(copy(state));assert.equal(kinOf('Frog').name,'Ivy');assert.equal(kinOf('Frog').coat,3);assert.equal(kinOf('Frog').bond,70);
 let once=JSON.stringify(state.log);state=restoreWorld(copy(state));assert.equal(JSON.stringify(state.log),once,'Only once');ok();console.log('Book passed')}
 // ---- Twelve kind cards and four sets, at the end so older numbers stay the same.
 {assert.equal(cardIds.length,266);assert.equal(cardIds.indexOf('star:winter'),179);assert.equal(cardPages(),20);fresh();state.muted=true;cardBook();
 for(let k in breeds)for(let id of breeds[k]){let q=cardInfo(id+':0');assert(!q.known&&q.title==='Mystery card'&&q.how.startsWith('Find the first'));cardID=id+':0';show('cardhint');every(layout);assert(!sees(id))}
 meet('Frog');assert(cardInfo('Pool frog:0').how.startsWith('Catch more frogs'));cardID='Pool frog:0';show('cardhint');tap('Field book');assert.equal(detail,'Frog');dismiss();
 for(let id of breeds.Frog){meet(id);cardsAt=-99;state.known.push(...kinds.filter(k=>!state.known.includes(k)).slice(0,1));check1(id)}
 function check1(id){delete state.menus;T+=9;checkCards();assert(hasCard(id+':0'),id);assert.equal(hasCard('star:all frog'),id==='Moor frog')}
 for(let id of cardIds.slice(180,208)){state.cards.got[id]=1;openCard(id);every(layout);let q=cardInfo(id);assert(sees(q.title)&&sees(cardNo(id)));assert.equal(pageOf(id),kindPages()+(id.startsWith('star:')?cardIds.indexOf(id)>195:isFish(id.split(':')[0])))}cardPage=kindPages();show('cards');every(layout);assert(sees('Kinds'));assert.equal(hits.filter(h=>/card|Every/.test(h.label)).length>=16,true);ok();
 state.cards.news=[];tap('Achievements');assert.equal(cardPage,starPage());assert(sees('First home'));tap('Next page');assert(sees('Seasons'));dismiss();console.log('Cards passed')}
 // ---- A Moonlit kind stands for its species everywhere, and still counts once.
 {fresh();state.muted=true;meet('Spider');let p=meet('Wasp spider',{moonlit:true});p.moonlit=true;entry(p);moonRewards();assert.equal(moonFace('Spider'),'Wasp spider');assert.equal(moonCount(),1);assert.equal(moonFace('Frog'),'Frog');assert.equal(moonFace('Newt'),'Newt');
 show('moongift');every(layout);assert(sees('Moonlit Wasp spider'));dismiss();state.moon.news=[];for(let id of Object.values(breeds).flat()){assert(tw(moonName(id))<=82&&moonName(id).includes(id.split(' ')[0]),id)};openAlbum('','Spider');every(layout);assert(sees('Wasp spider'));cardBook().got['Spider:3']=1;openCard('Spider:3');every(layout);assert(sees('Wasp spider'));
 let q=meet('Spider',{moonlit:true});q.moonlit=true;entry(q);moonRewards();assert.equal(moonCount(),1);assert.equal(moonFace('Spider'),'Wasp spider','The first one keeps its place');ok();let bad=copy(state);bad.moon.face={Spider:'Newt'};assert(!valid(bad));bad.moon.face=[];ok();
 // Found before 0.39.0, with nothing written down.
 delete state.moon.face;state.sorts.Spider&&delete state.sorts.Spider.moon;assert.equal(moonFace('Spider'),'Wasp spider');dismiss()}
 // ---- Any kind fills a notice, while each graph follows only its own kind.
 {for(let q of notices.filter(q=>breeds[q.kind])){fresh();state.known=kinds.slice();let order=[...breeds[q.kind],q.kind,breeds[q.kind][0]].slice(0,q.need);
 order.forEach((id,i)=>{let t=tank();t.pet=meet(id,{name:'Fern'});state.wild.carrier=[];delete t.pet.held;routine(t,t.pet);t.pet.born=clock-9*DAY;t.pet.health=90;t.step=8;t.ever=true;let was=q.rows;q.rows=()=>[['Ready',1,1]];
 assert.equal(countsFor(t,t.pet),q,id);if(state.reserve){openNotice(q);every(layout);assert(sees('of any kind'))}show('letgo');every(layout);assert(sees('This one counts'));let coins=state.coins;releaseResident(t,t.pet);assert.equal(popOf(q),i+1);assert.equal(panel,'released');draw();q.rows=was;ok();clock+=HR});
 assert(noticeDone(q));let own=storyEvents(q).length;assert.equal(own,order.filter(id=>id===q.kind).length,'The first kind keeps its own graph');for(let id of breeds[q.kind])assert.equal(storyEvents(groupFor(id)).length,order.filter(a=>a===id).length,id);
 doneID=q.id;show('restored');every(layout);openHistory(q);every(layout);
 let t=tank();t.pet=meet(breeds[q.kind][0],{name:'Moss'});state.wild.carrier=[];delete t.pet.held;routine(t,t.pet);t.pet.born=clock-9*DAY;t.pet.health=90;let coins=state.coins;show('letgo');every(layout);assert(sees(rescueOpen(t.pet)?'It counts for':'One more is always welcome'));releaseResident(t,t.pet);assert.equal(popOf(q),q.need);assert.equal(state.coins,coins+60);ok()}
 console.log('Notices passed')}
 console.log('Phase 39 passed');
}
