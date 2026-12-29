// Playing offline, new versions, and moving a game to the Home Screen app.
const BACKUP='Tiny-Habitat.json';
// The Home Screen app on iPhone and iPad has no downloads list, so it offers the share sheet and Save to Files instead.
function shareable(text){
 if(!appleTouch()||!installed())return null;
 try{let f=new File([text],BACKUP,{type:'application/json'});return navigator.canShare({files:[f]})?f:null}catch{return null}
}
function exportSave(){
 let s=state,was=s.backupAt;s.backupAt=now();save();
 let waiting=()=>photoList(s).filter(p=>!p.data).length,finish=()=>{
 let text=backupText(s),f=shareable(text),n=waiting(),done=()=>notify(n?'Saved without '+n+' missing photo'+(n===1?'':'s'):'Backup saved with your photos');
 if(!f){download(text,BACKUP);return done()}
 return navigator.share({files:[f]}).then(done,e=>{
 if(e?.name!=='AbortError'){download(text,BACKUP);return done()}
 if(was)s.backupAt=was;else delete s.backupAt;save();notify('Backup not saved')
 })
 };
 return waiting()?syncPhotos().then(finish):finish()
}
// Ask the browser not to clear this site when space runs low. It may refuse.
function keepStorage(){try{navigator.storage.persisted().then(ok=>ok||navigator.storage.persist()).catch(()=>{})}catch{}}
// Offer a backup after the first day, then a week after the last backup or reminder.
function backupDue(n=now()){
 if(practice||storageBad||saveFailed||!state.known.length)return false;
 let first=min(...Object.values(state.log||{}).map(e=>e.first));
 return calm(n)&&n-first>=DAY&&n-max(state.backupAt||0,state.backupAsked||0)>=7*DAY
}
function backupView(){
 let y=modalBox(230,'Keep your habitat safe');
 spr('book',X-62,y+24,2);txt(state.backupAt?'Last backup':'No backup yet',X+14,y+14,'c');
 if(state.backupAt)txt(elapsedText(now()-state.backupAt)+' ago',X+14,y+27,'j');
 textBlock('Your game is stored only in this browser. Some browsers clear it if you stay away for a week or more. A backup file brings everything back, photos included.',X,y+53,158,'b');
 btn('Download backup',X-82,y+124,164,29,()=>{dismiss();exportSave()},'green');
 btn('Later',X-82,y+158,164,25,dismiss,'gold')
}
// ---- Playing offline. sw.js keeps a copy of the page. The save has always lived on the device and is not part of it.
const SHELF='tiny-habitat-1',MOVED='tinyHabitat.moved';
let offline='',fresh='',told='',updating=false,checkedAt=0;
function installed(){try{return navigator.standalone===true||matchMedia('(display-mode: standalone)').matches}catch{return false}}
// iPad browsers call themselves a Mac, but no Mac has a touch screen.
function appleTouch(){try{return /iPhone|iPad|iPod/.test(navigator.userAgent)||/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1}catch{return false}}
const hasMoved=()=>{try{return WEB&&!installed()&&!!localStorage.getItem(MOVED)}catch{return false}};
function setMoved(on){try{on?localStorage.setItem(MOVED,now()):localStorage.removeItem(MOVED)}catch{}}
async function goOffline(){
 if(!WEB)return;
 try{
 await navigator.serviceWorker.register('sw.js');await navigator.serviceWorker.ready;
 offline=await caches.match(new URL('./',location).href,{cacheName:SHELF})?'ready':'none'
 }catch{offline='none'}
}
const newer=(a,b)=>{let x=a.split('.'),y=b.split('.');for(let i=0;i<4;i++){let d=(+x[i]||0)-(+y[i]||0);if(d)return d>0}return false};
// Looks for a newer version once an hour, or five minutes after a try that got no reply.
async function checkVersion(){
 if(!WEB||fresh||now()<checkedAt+HR&&now()>=checkedAt)return;
 checkedAt=now();
 try{let a=await fetch('version.json',{cache:'no-store'}),v=(await a.json()).version;if(/^\d+(\.\d+){1,3}$/.test(v)&&newer(v,VERSION))fresh=v}
 catch{checkedAt=now()-HR+300000}
}
// Saves, fetches the whole new page, and only then opens it. If any step fails, the game carries on as it was.
async function getUpdate(){
 if(updating)return;
 save();if(storageBad||saveFailed)return show('saving');
 updating=true;
 try{
 let home=new URL('./',location).href,a=await fetch(home,{cache:'reload'}),text=a.ok?await a.clone().text():'';
 if(!text.includes("VERSION='"+fresh+"'"))throw Error();
 try{await (await caches.open(SHELF)).put(home,a)}catch{}
 save();location.reload()
 }catch{updating=false;notify('Not ready yet. Try again soon')}
}
function updateView(){
 let y=modalBox(199,'New version');
 spr('book',X-62,y+24,2);txt('Version '+fresh,X+14,y+14,'j');txt('You have '+VERSION,X+14,y+28,'c');
 textBlock('Your game is saved first, and nothing is lost. It takes a few seconds.',X,y+54,158,'b');
 btn(updating?'Getting it...':'Update now',X-82,y+92,164,29,getUpdate,updating?'off':'green');
 btn('Later',X-82,y+126,164,25,dismiss,'gold')
}
function step(n,s,y,done){oval(X-75,y+5,7,7,'j');txt(n,X-75,y+1,'w');return y+max(1,textBlock(s,X-62,y+1,146,'b','left'))*11+7}
const bringGame=()=>{file.value='';file.click()};
function offlineView(){
 let app=installed(),apple=appleTouch(),y=modalBox(apple&&!app?262:app?236:226,'Play offline'),ready=offline==='ready';
 frame(X-85,y,170,26,ready?'#e1f3bc':'w',ready?'j':'d',ready?'m':'g');if(ready)spr('tick',X-74,y+13);
 txt(ready?'Ready to open offline':offline?'Not available in this browser':'Getting ready. Stay online...',X+(ready?6:0),y+9,ready?'j':'c');
 y+=34;
 if(app){
 spr('phone',X-70,y+17,2);textBlock('You are in the Home Screen app. Your game is saved on this device, online or offline.',X-50,y,134,'b','left');
 btn('Bring my game',X-85,y+55,170,28,bringGame,'green');btn('Save a copy',X-85,y+88,170,25,exportSave,'gold');
 txt('A copy also keeps your game safe.',X,y+122,'c');btn('Done',X-85,y+138,170,25,dismiss,'gold')
 }else if(apple){
 y+=11*textBlock('The Home Screen app is the safest place to play, but it keeps its own save. Move your game across once:',X,y,164,'b')+7;
 y=step(1,'Save a copy of your game.',y);
 btn('Save a copy',X-62,y-3,146,25,exportSave,'green');y+=30;
 y=step(2,'In your browser, tap Share, then Add to Home Screen.',y);
 y=step(3,'Open the new app, tap Bring my game and pick the Tiny-Habitat file.',y);
 btn('I have moved my game',X-85,y+2,170,26,()=>show('moved'),'gold')
 }else{
 spr('phone',X-70,y+17,2);textBlock('Your game is saved on this device, online or offline. Nothing is lost if your connection drops.',X-50,y,134,'b','left');
 textBlock('You can also install it from your browser menu. An installed copy normally shares this save.',X,y+55,164,'c');
 btn('Done',X-85,y+111,170,25,dismiss,'gold')
 }
}
// Shown when the player says they have moved, and each time this browser's copy is opened after that.
function movedView(){
 let on=hasMoved(),y=modalBox(208,on?'You moved your game':'Move finished?');
 spr('phone',X,y+16,2);
 textBlock(on?'You play in the Home Screen app now. Anything you do here stays here, and will not appear there.':'Check that your critters are in the Home Screen app first. This copy stays here, with a reminder when you open it.',X,y+38,160,'b');
 btn(on?'Look around here':'Yes, it is all there',X-85,y+99,170,28,()=>{setMoved(true);dismiss()},'green');
 btn(on?'I still play here':'Not yet',X-85,y+132,170,26,()=>{setMoved(false);on?dismiss():show('offline')},'gold')
}
function elsewhereView(){
 let h=164,y=round((H-h)/2);hits=[];alpha(.6,()=>rect(0,0,W,H,'k'));frame(X-92,y,184,h,'h','c','g',4);frame(X-88,y+4,176,25,'c','b','e');txt('Open in another tab',X,y+12,'w');
 spr('phone',X,y+50,2);textBlock('This copy is paused, so it cannot save over your newer progress.',X,y+72,160,'b');
 btn('Play here',X-85,y+h-49,170,30,takeOver,'green')
}
