// Telling the makers about a problem or an idea, notes of errors, and carrying on after a page that fails.
// Nothing is ever sent by itself. The player picks what goes in, and the phone's own share menu asks who it goes to.
// Error notes are kept on this device in a place of their own, never in the save: {list:[{v,text,at,where,n,first,last,told}],asked}.
// REPORTFORM: an address that ends where the words go, such as a private form with its answer filled in. While it is empty, the share menu is used.
const TROUBLES='tinyHabitat.troubles',TROUBLEMAX=5,REPORTFORM='';
art('letterIcon','kkkkkkkkkkk kwwwwwwwwwk kgwwwwwwwgk kwgwwwwwgwk kwwgwwwgwwk kwwwgggwwwk kwwwwwwwwwk kwwwwwwwwwk kkkkkkkkkkk');
let troubleBook=null,reportKind='bug',reportShot=true,reportSave=false,screenShot='',placesSeen=[],drawCost={},badFrames=0;
function troubles(){
 if(troubleBook)return troubleBook;
 let a=null;try{a=JSON.parse(localStorage.getItem(TROUBLES))}catch{}
 let fine=q=>q&&['v','text','at','where'].every(k=>typeof q[k]==='string'&&q[k].length<200)&&['n','first','last'].every(k=>Number.isFinite(q[k]));
 return troubleBook={list:Array.isArray(a?.list)?a.list.filter(fine).slice(0,TROUBLEMAX):[],asked:a?.asked===true}
}
function keepTroubles(){try{localStorage.setItem(TROUBLES,JSON.stringify(troubles()))}catch{}}
// True for an error that was not noted yet in this version. The same one again only counts up, and is written down once a minute.
function noteTrouble(e,where=panel||scene){
 let text=String(e?.message||e||'Unknown').slice(0,120),at=String(e?.stack||'').match(/:(\d+:\d+)/)?.[1]||'',n=Date.now(),list=troubles().list,q=list.find(a=>a.text===text&&a.v===VERSION);
 if(q){q.n++;if(n-q.last>60000){q.last=n;keepTroubles()}return false}
 list.unshift({v:VERSION,text,at,where:String(where),n:1,first:n,last:n});list.length=min(list.length,TROUBLEMAX);keepTroubles();return true
}
if(typeof window.addEventListener==='function'){
 window.addEventListener('error',e=>{if(e.error||e.message)noteTrouble(e.error||e.message)});
 window.addEventListener('unhandledrejection',e=>noteTrouble(e.reason))
}
// ---- Every frame goes through here. A page that fails three times in a row is closed, and the next step is back to the tank.
const clockMs=()=>typeof performance==='object'&&performance.now?performance.now():Date.now();
function drawSafely(){
 let at=panel||(watching?'watch':scene),from=clockMs();
 if(placesSeen.at(-1)!==at){placesSeen.push(at);if(placesSeen.length>8)placesSeen.shift()}
 try{draw();badFrames=0;let ms=min(999,clockMs()-from);drawCost[at]=drawCost[at]==null?ms:drawCost[at]*.95+ms*.05}
 catch(e){
  nowIs=0;if(noteTrouble(e,at))setTimeout(()=>{throw e},0);
  badFrames++;if(badFrames===3)backFrom(false);else if(badFrames===6)backFrom(true)
 }
}
// Changing the grain sets the canvas up again, in case the drawing stopped halfway.
function backFrom(all){
 panel='';trail=[];arranging=null;zoom=null;game=null;tool='';down=null;grain=0;
 if(all){watching=false;absence=null;scene='home'}
 notify('That page had a problem. Sorry!')
}
// ---- What is in a report
const reportKinds={bug:['mark','A problem','What happened, and what did you tap just before?'],idea:['star','An idea','What would you love to see?'],stuck:['paw','I am stuck','What are you trying to do?'],love:['heart','I love it','What do you like best?']};
function deviceWords(){
 let u='';try{u=navigator.userAgent||''}catch{}
 let ios=u.match(/OS (\d+)[_\d]* like Mac/)?.[1],os=/iPhone/.test(u)?'iPhone':/iPad/.test(u)||appleTouch()?'iPad':/Android/.test(u)?'Android '+(u.match(/Android (\d+)/)?.[1]||''):/Windows/.test(u)?'Windows':/Mac/.test(u)?'Mac':/CrOS/.test(u)?'Chromebook':/Linux/.test(u)?'Linux':'Unknown device';
 let [name,find]=[['Edge',/Edg\w*\/(\d+)/],['Samsung Internet',/SamsungBrowser\/(\d+)/],['Firefox',/(?:Firefox|FxiOS)\/(\d+)/],['Chrome',/(?:Chrome|CriOS)\/(\d+)/],['Safari',/Version\/(\d+)/]].find(a=>a[1].test(u))||['an app',/$^/];
 return os.trim()+(ios?' with iOS '+ios:'')+', '+name+(u.match(find)?.[1]?' '+u.match(find)[1]:'')+', screen '+innerWidth+' x '+innerHeight+(typeof devicePixelRatio==='number'?' at '+round(devicePixelRatio*10)/10:'')
}
function speedWords(){
 let list=Object.entries(drawCost).filter(a=>a[1]>=1).sort((a,b)=>b[1]-a[1]).slice(0,3);
 return list.length?list.map(([k,ms])=>k+' '+round(ms)+' ms').join(', '):'quick everywhere'
}
function reportText(kind=reportKind){
 let s=practice?cameFrom?.state||state:state,first=min(...Object.values(s.log||{}).map(e=>e.first)),days=Number.isFinite(first)?max(1,round((now()-first)/DAY)+1):1,on=comforts.filter(a=>comfy(a[0])).map(a=>a[1].toLowerCase()),n=new Date(now());
 return ['Tiny Habitat: '+reportKinds[kind][1].toLowerCase(),reportKinds[kind][2],'','','---- For the makers ----',
  'Version '+VERSION+(installed()?', Home Screen app':', browser')+', '+n.toLocaleDateString('en-GB',{day:'numeric',month:'short'})+' '+n.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}),
  deviceWords(),
  'Day '+days+', '+s.known.length+' species, '+s.tanks.length+' tanks, '+s.coins+' coins',
  'Been to: '+(placesSeen.filter(k=>!['tellus','tellwords'].includes(k)).slice(-6).join(', ')||'nowhere yet'),
  'Slowest to draw: '+speedWords(),
  'Choices: '+(on.join(', ')||'none')+(s.muted?', sound off':''),
  ...(storageBad||saveFailed?['Saving: not working']:[]),
  ...(troubles().list.length?troubles().list.map(a=>'Error in '+a.v+', '+a.where+' ('+a.n+'): '+a.text+(a.at?' at '+a.at:'')):['Errors: none'])].join('\n')
}
// Photos stay behind. The names of critters and of the keeper are in it, which the page says.
function reportGame(s=state){return JSON.stringify(s,(k,v)=>k==='pics'&&Array.isArray(v)?[]:k==='photo'&&v?.when?undefined:v)}
function reportFiles(){
 let out=[];
 try{
  if(reportShot&&screenShot)out.push(fileOf(Uint8Array.from(atob(screenShot.split(',')[1]),c=>c.charCodeAt(0)),'tiny-habitat-screen.png','image/png'));
  // Plain text, because some phones refuse to share a JSON file. Import save reads it all the same.
  if(reportSave)out.push(fileOf(reportGame(),'tiny-habitat-game.txt','text/plain'))
 }catch{}
 return out
}
// The screen as it was when the player went to Settings.
function takeScreen(){try{screenShot=canvas.toDataURL('image/png')}catch{screenShot=''}}
// ---- Sending it
const canSend=()=>{try{return !!REPORTFORM||typeof navigator.share==='function'}catch{return false}};
function toldThem(){troubles().list.forEach(a=>a.told=true);keepTroubles();dismiss();notify('Thank you! That helps a lot.')}
function copyReport(){
 let text=reportText(),given=()=>{reportFiles().forEach(f=>downloadFile(f));toldThem();notify('Copied. Paste it in a message.')},kept=()=>{downloadFile(fileOf(text,'tiny-habitat-report.txt','text/plain'));reportFiles().forEach(f=>downloadFile(f));toldThem();notify('Saved to your downloads')};
 try{return navigator.clipboard.writeText(text).then(given,kept)}catch{try{kept()}catch{notify('This device could not save it')}return Promise.resolve()}
}
function sendReport(){
 if(!canSend())return copyReport();
 let text=reportText(),files=reportFiles();
 if(REPORTFORM){window.open(REPORTFORM+encodeURIComponent(text));files.forEach(f=>downloadFile(f));toldThem();return Promise.resolve()}
 try{
  let all=files.length&&navigator.canShare?.({files,text});
  return navigator.share({title:'Tiny Habitat',text,...(all?{files}:{})}).then(()=>{if(!all)files.forEach(f=>downloadFile(f));toldThem()},e=>e?.name==='AbortError'?undefined:copyReport())
 }catch{return copyReport()}
}
// ---- The pages
function openTell(kind='bug'){reportKind=kind;troubles().asked=true;troubles().list.forEach(a=>a.told=true);keepTroubles();show('tellus')}
function tellView(){
 let y=modalBox(312,'Tell us'),x=X-85;
 textBlock('Found a problem, or have an idea? You choose who gets it, and nothing is ever sent by itself.',X,y,166,'b');
 keys(reportKinds).forEach((k,i)=>{
  let [pic,name]=reportKinds[k],u=x+i%2*86,v=y+40+(i>>1)*31,on=reportKind===k;
  frame(u,v,84,28,on?'j':'w',on?'n':'d',on?'m':'h');pic==='mark'?callMark(u+14,v+8,'!'):spr(pic,u+14,v+14);txt(name,u+27,v+10,on?'w':'b','left');hit(name+(on?', chosen':''),u,v,84,28,()=>{reportKind=k;fx('tap')})
 });
 [['A picture of the screen',screenShot?'As it was before Settings.':'Not on this device.',reportShot&&!!screenShot,()=>{if(screenShot)reportShot=!reportShot}],['A copy of my game','With names, but no photos.',reportSave,()=>{reportSave=!reportSave}]].forEach(([name,about,on,go],i)=>{
  let v=y+106+i*37;frame(x,v,170,34,'w','d','h');txt(name,x+8,v+6,'j','left');txt(about,x+8,v+18,'b','left');
  frame(x+147,v+8,17,17,on?'j':'h',on?'n':'d','w',2);if(on){line(x+151,v+16,x+154,v+19,'w',2);line(x+154,v+19,x+160,v+12,'w',2)}
  hit(name+(on?', on':', off'),x,v,170,34,()=>{go();fx('tap')})
 });
 btn(canSend()?'Send it':'Copy it',x,y+184,170,31,sendReport,'green','letterIcon');
 if(canSend())btn('Copy it',x,y+220,84,26,copyReport,'gold');
 btn('Read it first',canSend()?X+1:x,y+220,canSend()?84:170,26,()=>show('tellwords'),'gold');
 txt('Add your own words as you send it.',X,y+252,'c')
}
function tellWordsView(){
 let list=reportText().split('\n').flatMap(s=>s?wrap(s,166):['']).slice(0,26),y=modalBox(74+list.length*10,'Your report');
 list.forEach((s,i)=>txt(s,X-85,y+i*10,s.startsWith('----')?'j':'b','left'));
 btn('Back',X-85,y+list.length*10+6,170,26,()=>hasBack()?goBack():show('tellus'),'gold')
}
// The keeper asks once after an error, and once in the first days whether anything is worth telling.
function tellTip(){
 if(practice)return [];
 let a=troubles(),first=min(...Object.values(state.log||{}).map(e=>e.first));
 if(a.list.some(q=>!q.told&&now()-q.last<DAY))return [['Something went wrong in the game. Tap here to tell us about it.',()=>openTell('bug')]];
 return !a.asked&&now()-first>DAY&&now()-first<4*DAY?[['How do you like it here? Tap here to send an idea, or to tell us about a problem.',()=>openTell('idea')]]:[]
}
