// 1.16.0: the Tell us page, what a report holds, where it can go, error notes, and carrying on after a page that fails. See docs/HISTORY.md.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const nil=()=>{},g={fillRect:nil,save:nil,restore:nil,drawImage:nil,beginPath:nil,clip:nil,rect:nil},png='data:image/png;base64,'+Buffer.from([137,80,78,71]).toString('base64'),el={getContext:()=>g,style:{},append:nil,replaceChildren:nil,getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),setPointerCapture:nil,setAttribute:nil,toDataURL:()=>png,click(){saved.push(el.download)}};
let saved=[],later=[],kept={},heard={},phone={};
vm.runInNewContext(src+'\n('+run+')().then(()=>done())',{console,assert,saved,later,kept,heard,phone,done:()=>console.log('Phase 116 checks passed'),Uint8Array,atob,navigator:phone,File:class{constructor(a,name,o){this.bytes=a[0];this.name=name;this.type=o.type}},URL:{createObjectURL:()=>'blob:x',revokeObjectURL:nil},window:{addEventListener:(k,f)=>{heard[k]=f}},innerWidth:320,innerHeight:568,requestAnimationFrame:nil,setTimeout:f=>later.push(f),clearTimeout:nil,document:{querySelector:()=>el,createElement:()=>el},localStorage:{getItem:k=>kept[k]??null,setItem:(k,v)=>{kept[k]=v}}});
async function run(){
 const noon=new Date(2026,6,8,13).getTime();let clock=noon;Date.now=()=>clock;
 // Later introductions have suites of their own.
 for(let k of ['calls', 'letgo', 'pals', 'party', 'neighbours'])intros[k][0]=()=>false;
 let words=[];const ot=txt;txt=(s,...a)=>{words.push(String(s));return ot(s,...a)};
 const look=()=>{words=[];draw();return words.join(' ')},sees=s=>look().includes(s),has=l=>{draw();return hits.some(h=>h.label===l)},tap=l=>{draw();let h=hits.findLast(h=>h.label===l);assert(h,l+' missing in '+(panel||scene)+': '+hits.map(h=>h.label));let r=h.fn();draw();return r};
 const layout=()=>{look();for(let h of hits)if(h.w<W-4)assert(h.x>=-1&&h.x+h.w<=W+1&&h.y>=-1&&h.y+h.h<=H+1,[panel,h.label,h.x,h.y,h.w,h.h,W,H].join())};
 const every=fn=>{for(let [w,h] of [[320,568],[375,667],[390,844],[430,932]]){innerWidth=w;innerHeight=h;resize();fn()}innerWidth=320;innerHeight=568;resize()};
 const quiet=()=>{panel='';trail=[];until=0;toast='';absence=null;game=null;scene='home';lull=0};
 state=blank(clock);state.muted=true;state.known=['Snail','Frog'];state.coins=77;state.keeper={name:'Robin',man:true};let t=newTank(clock),p=makePet({...rollCritter('Snail'),grown:true},clock-9*DAY);p.name='Pebble';p.feeds=4;t.pet=p;t.ever=true;t.step=8;routine(t,p);initLife(p);state.tanks=[t];entry(p).first=clock-9*DAY;entry(p).pics.push({id:'abc-1',at:clock,data:'data:image/png;base64,secret'});quiet();
 const wipe=()=>{troubleBook=null;delete kept[TROUBLES];drawCost={};placesSeen.length=0;badFrames=0};
 // From Settings, at every size, with the picture of the screen that was there before.
 {
  wipe();tap('Settings');assert.equal(panel,'settings');assert(screenShot);every(layout);assert(has('About')&&has('New game')&&has("What's new"));tap('Tell us');assert.equal(panel,'tellus');every(layout);assert(sees('nothing is ever sent')||sees('ever sent by'));
  for(let k in reportKinds){let l=reportKinds[k][1];if(reportKind!==k)tap(l);assert(has(l+', chosen'));tap('Read it first');assert.equal(panel,'tellwords');assert(sees(reportKinds[k][2].slice(0,20)));every(layout);tap('Back');assert.equal(panel,'tellus')}
  tap('I love it, chosen');tap('A problem');console.log('Pages passed')
 }
 // What is in it: how the game is doing, and no names, until the player adds the game itself.
 {
  let s=reportText('bug');for(let w of ['Version '+VERSION,'Day 10, 2 species, 1 tanks, 77 coins','Errors: none','sound off'])assert(s.includes(w),w+' in '+s);assert(!/Pebble|Robin|undefined|NaN/.test(s),s);assert(s.length<1500);
  reportShot=reportSave=false;assert.equal(reportFiles().length,0);tap('A copy of my game, off');tap('A picture of the screen, off');let [a,b]=reportFiles();assert.equal(a.type,'image/png');assert.equal(b.type,'text/plain');
  assert(!b.bytes.includes('secret'),'photos stay behind');let back=JSON.parse(b.bytes);assert(valid(back),'Import save can open it');assert.equal(restoreWorld(back).tanks[0].pet.name,'Pebble');
  screenShot='';assert.equal(reportFiles().length,1);tap('A picture of the screen, off');assert(has('A picture of the screen, off'));takeScreen();
  for(let [u,w] of [['Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 Version/18.2 Mobile/15E148 Safari/604.1','iPhone with iOS 18, Safari 18'],['Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/131.0.0.0 Mobile Safari/537.36','Android 14, Chrome 131'],['Mozilla/5.0 (Windows NT 10.0) Chrome/131.0 Safari/537.36 Edg/131.0','Windows, Edge 131'],['','Unknown device, an app']]){phone.userAgent=u;assert(deviceWords().startsWith(w),deviceWords())}
  practice=null;console.log('Contents passed')
 }
 // Sending: the share menu, with or without files. Changing your mind is fine. Without a share menu it is copied, or saved.
 {
  let sent=[],copied=[];reportShot=reportSave=true;phone.share=q=>(sent.push(q),Promise.resolve());phone.canShare=()=>true;show('tellus');every(layout);await tap('Send it');assert.equal(sent.length,1);assert.equal(sent[0].files.length,2);assert(sent[0].text.startsWith('Tiny Habitat: '));assert.equal(panel,'');assert(/Thank you/.test(toast));assert.equal(saved.length,0);
  phone.canShare=()=>false;show('tellus');await tap('Send it');assert(!sent[1].files);assert.deepEqual([...saved],['tiny-habitat-screen.png','tiny-habitat-game.txt']);saved.length=0;
  phone.share=()=>Promise.reject({name:'AbortError'});show('tellus');await tap('Send it');assert.equal(panel,'tellus','still there');assert.equal(saved.length,0);
  phone.clipboard={writeText:s=>(copied.push(s),Promise.resolve())};reportShot=reportSave=false;phone.share=()=>Promise.reject({name:'NotAllowedError'});await tap('Send it');assert.equal(copied.length,1);assert(/Copied/.test(toast));
  delete phone.share;show('tellus');assert(!has('Send it'));every(layout);await tap('Copy it');assert.equal(copied.length,2);
  phone.clipboard={writeText:()=>Promise.reject()};show('tellus');await tap('Copy it');assert.deepEqual([...saved],['tiny-habitat-report.txt']);delete phone.clipboard;show('tellus');await tap('Copy it');assert.equal(saved.length,2);console.log('Sending passed')
 }
 // Errors are noted once each, five at most, outside the save, and the keeper asks about them once.
 {
  wipe();quiet();let was=JSON.stringify(state);assert(noteTrouble(Error('One'),'map'));assert(!noteTrouble(Error('One'),'map'));assert.equal(troubles().list[0].n,2);assert(/^\d+:\d+$/.test(troubles().list[0].at));for(let i=0;i<9;i++)noteTrouble(Error('No '+i),'map');assert.equal(troubles().list.length,TROUBLEMAX);assert.equal(JSON.stringify(state),was,'never in the save');
  troubleBook=null;assert.equal(troubles().list.length,TROUBLEMAX,'kept for next time');assert(reportText().includes('map (1): No 8'));assert.equal(tellTip().length,1);tellTip()[0][1]();assert.equal(panel,'tellus');assert.equal(reportKind,'bug');assert(!tellTip().length);every(()=>{show('tellwords');layout()});
  for(let bad of ['{','null','{"list":5}','{"list":[{"v":1}]}']){kept[TROUBLES]=bad;troubleBook=null;assert.equal(troubles().list.length,0,bad)}
  wipe();heard.error({error:Error('Tap failed')});heard.unhandledrejection({reason:'gone'});assert.deepEqual(troubles().list.map(a=>a.text),['gone','Tap failed']);
  // In the first days the keeper asks for ideas, and only until the page has been opened.
  wipe();for(let [days,n] of [[.5,0],[2,1],[3.5,1],[6,0]]){state.log.Snail.first=clock-days*DAY;assert.equal(tellTip().length,n,days+' days')}state.log.Snail.first=clock-2*DAY;openTell('idea');assert(!tellTip().length);quiet();console.log('Errors passed')
 }
 // A bait tank says what grown bait is for at every step.
 {
  quiet();let a=insectary(),b=a.beds[0];a.gear=[true,true,true];openBed(0);assert(sees('Grown ones feed your critters'));every(layout);
  for(let k of [0,1,2])for(let [ages,say] of [[[1,2],'Once grown, move them to your bait'],[[9e9],'add one more'],[[9e9,1],'wait for a second'],[[9e9,9e9,1],'Store the rest in your jar']]){Object.assign(b,{kind:k,base:true,food:true,wet:clock+6*HR,ages:ages.map(n=>min(n,growTime({kind:k}))),cycle:0});const all=look().replace(/\s+/g,' ');assert(all.includes(say)||all.includes(say.slice(0,18)),say+' in '+all);every(layout)}
  b.ages=[1,2];state.intro={};assert(sees('feed your critters'));state.intro.livebait=clock;assert(sees('fishing'));openBaitRack();assert(sees('Grown ones are food'));every(layout);quiet();console.log('Bait passed')
 }
 // A page that cannot be drawn is closed after three frames. If the scene itself fails, the tank comes back.
 {
  wipe();quiet();const comfort=wildViews.comfort;wildViews.comfort=()=>{throw Error('Broken page')};show('comfort');later.length=0;drawSafely();drawSafely();assert.equal(panel,'comfort');drawSafely();assert.equal(panel,'');drawSafely();assert.equal(badFrames,0);assert.equal(troubles().list[0].n,3);assert.equal(troubles().list[0].where,'comfort');assert.equal(later.length,1,'browsers hear of it once');assert.throws(later[0],/Broken page/);wildViews.comfort=comfort;
  quiet();scene='bays';const rack=scenery;scenery=()=>{if(scene==='bays')throw Error('Broken place');rack()};for(let i=0;i<7;i++)drawSafely();assert.equal(scene,'home');assert.equal(badFrames,0);scenery=rack;
  quiet();placesSeen.length=0;for(let k of ['settings','comfort','']){panel=k;drawSafely()}assert(reportText().includes('Been to: settings, comfort, home'),reportText());assert(!/tellus/.test(reportText()));console.log('Carrying on passed')
 }
}
