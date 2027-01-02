// Settings, volumes, the change log page and Statistics.
function settings(){
 let y=modalBox(345,'Settings');
 btn('Sound',X-76,y,75,24,()=>show('sound'),'gold',state.muted?'':'sound');hits.at(-1).label='Sound and music';btn('Test sound',X+1,y,75,24,soundTest,'gold');
 btn('Export save',X-76,y+30,75,24,exportSave,'gold');btn('Import save',X+1,y+30,75,24,()=>{file.value='';file.click()},'gold');
 btn('Shopkeeper',X-76,y+60,75,24,openKeeper,'gold');btn('Comfort',X+1,y+60,75,24,()=>show('comfort'),'gold','heart');
 btn('New game',X-76,y+90,75,24,()=>ask(storageBad?'Start again with 100 coins? The save that could not be read is put aside, and offered again if a later version can open it.':'Clear this game and start again with 100 coins? Export a backup first to keep this save.',()=>reset({...blank(now()),...(state.comfort&&{comfort:state.comfort})})),'red');btn('About',X+1,y+90,75,24,()=>show('about'),'gold','leaf');
 textBlock(storageBad||saveFailed?'New progress is not being saved. Export a backup before you leave.':'Autosaves on this device. '+(state.backupAt?'Last backup '+elapsedText(now()-state.backupAt).toLowerCase()+(now()-state.backupAt<60000?'.':' ago.'):'No backup yet. Tap Export save.'),X,y+126,150,'b');
 btn(fresh?'Get version '+fresh:'Play offline',X-76,y+165,152,24,()=>show(fresh?'update':'offline'),'green',fresh?'book':'phone');
 txt(state.muted?'Testing will turn sound on':soundState||(!audio?'Tap to start audio':audio.state==='running'?'Sound active':'Tap to resume sound'),X,y+198,'j');
 txt('Tiny Habitat  v'+VERSION,X,y+221,'c');btn("What's new",X-76,y+235,90,24,openChanges,'gold','book');btn('Tell us',X+16,y+235,60,24,()=>openTell(reportKind),'gold');if(unread())callMark(X+4,y+229,'New');btn('Help book',X-76,y+264,90,25,()=>show('help'),'green','book');btn('Resume',X+16,y+264,60,25,dismiss)
}
// Opens under the speaker. A second tap in the same place mutes everything.
function soundView(){
 let r=W-4,off=scene==='home'&&tank()&&!game?4:0,x=r-150,y=34-off,shut=()=>hasBack()?goBack():dismiss(),mute=()=>{toggleAudio();if(!state.muted)fx('tap')};
 hits=[];alpha(.45,()=>rect(0,0,W,H,'k'));hit('Close sound',0,0,W,H,shut);
 icon('sound',r-48,8-off,22,mute,state.muted?'Turn sound on':'Mute everything');if(state.muted)line(r-44,26-off,r-31,12-off,'r',2);
 frame(x,y,150,158,'h','c','g',4);hit('Sound settings',x,y,150,158,()=>{});
 btn(state.muted?'Turn sound on':'Mute everything',x+6,y+6,138,26,mute,state.muted?'green':'red');
 [['music','note','Music'],['nature','leaf','Nature'],['fx','heart','Taps']].forEach(([k,pic,name],i)=>{
 let v=y+37+i*30,n=volumeOf(k),dull=state.muted||!n;frame(x+6,v,138,27,'w','d','g');spr(pic,x+17,v+13,1,false,dull?Object.fromEntries(keys(P).map(c=>[c,'C'])):{});txt(name,x+28,v+10,dull?'B':'b','left');
 ['off','quiet','medium','loud'].forEach((word,j)=>{
 let u=x+65+j*19,on=j===n&&!state.muted;box(u,v+3,18,21,on?'j':'#efe0b4');
 if(j)for(let q=0;q<j;q++)rect(u+4+q*4,v+18-q*4,3,3+q*4,on?'w':j<=n&&!state.muted?'m':'C');else{line(u+6,v+10,u+12,v+16,on?'w':'c',2);line(u+12,v+10,u+6,v+16,on?'w':'c',2)}
 hit(name+' '+word,u,v+1,19,25,()=>setVolume(k,j))
 })
 });
 textBlock('Short tunes come and go, with quiet in between.',x+75,y+132,134,'b')
}
let changePage=0;
const unread=()=>!practice&&state.read!==VERSION&&(state.tanks.length||state.known.length)>0;
function openChanges(){changePage=0;state.read=VERSION;show('changes');save()}
// One release per page, newest first.
function changesView(){
 let [v,title,lines]=CHANGES[changePage],y=modalBox(330,"What's new"),n=CHANGES.length;
 frame(X-85,y,170,33,'n','a','t');txt('Version '+v,X,y+7,'y');txt(title,X,y+19,'w');
 frame(X-85,y+37,170,196,'w','d','g');let u=y+47;
 for(let a of lines){oval(X-76,u+3,2,2,'m');u+=11*textBlock(a,X-69,u,148,'b','left')+6}
 txt((changePage+1)+' of '+n,X,y+239,'c');
 btn('Newer',X-85,y+252,84,27,()=>{if(changePage)changePage--},changePage?'gold':'off');btn('Older',X+1,y+252,84,27,()=>{if(changePage<n-1)changePage++},changePage<n-1?'gold':'off')
}
function reset(s){let refused=storageBad?localStorage.getItem(KEY):'';cameFrom=null;arranging=null;roomID=0;folk=[];absence=null;camRolls=camPlay=null;leaveGame();prints.clear();zoom=null;reaction=null;state=restoreWorld(s);task=null;storageBad=false;hadSave=true;scene='home';tool='';actionUntil=0;dismiss();if(state.muted)closeSound();resumeWorld();for(let p of photoList())if(p.data)delete p.id;save();changeSpare(refused);syncPhotos()}
file.onchange=async()=>{try{if(!file.files.length)return;let data=mended(JSON.parse(await file.files[0].text()));if(!valid(data))throw Error();ask('Replace your current game with this saved habitat?',()=>reset(data))}catch{notify('Invalid save file')}}
function statsView(){
 let t=tank(),c=stats(t),y=modalBox(350,'Tank status');
 let who=tankName(t,102)||t.title;
 frame(X-83,y,166,18,'n','a','t');
 let many=shared(t);txt(bayName()+(who?'  /  '+who:''),X-(many?4:0),y+5,'w');if(many){whoMark(X+76,y+7,'u');hit('Who lives here',X-83,y-2,166,22,()=>openWho(t))}
 y+=22;
 readings(c).forEach(({icon,name,n,word},i)=>{
 let v=y+i*26;spr(icon,X-75,v+11);txt(name,X-62,v+7,'k','left');
 txt(word,X+13,v+7,'j','right');rect(X+18,v+7,41,7,'b');
 let heat=icon==='temp';rect(X+19,v+8,heat?round(39*clamp((n-8)/36,0,1)):name==='Water'?round(.39*n):min(39,4*n),5,i===0?'q':i<3?'l':'f');txt(heat?n+'°C':name==='Water'?n+'%':n,X+(heat||name==='Water'?83:80),v+7,'k','right');
 if(heat)hit('Temperature',X-84,v,168,24,openTemp)
 });
 if(t.water){txt('Filter',X-79,y+137,'b','left');txt(t.filter?'Keeping the water clear':'None fitted',X+79,y+137,t.filter?'j':'c','right')}else barLine('Dirt',t.soiling||0,X-79,y+137,t.soiling>=50?'r':'f');
 textBlock(t.water&&t.soiling>=50?'Cloudy water slows growth. Change some, and clean the marked spots.':t.soiling>=50?'Stale air slows growth. Clean the marked spots.':t.pet?influences[t.pet.kind]:'Tidying up keeps the air fresh.',X,y+154,162,'j');
 let fit=bayFit(t,c);
 if(fit)btn('Habitat fit   '+fit.score+'%',X-84,y+194,168,29,()=>show('fit'),'green','heart');
 else txt(gardenStages[gardenStage(t)]+' habitat',X,y+204,'j');
 btn('History',X-84,y+231,50,26,openTimeline,'gold');
 let wet=!t.water&&!large(t)&&fishOpen();btn(wet?'Night lamp':t.moonlamp?'Moonlight lamp   '+(t.moonlamp.on?'On':'Off'):'Moonlight lamp',X-84,y+260,wet?83:168,24,openLamp,'gold','moonlamp');hits.at(-1).label='Moonlight lamp';
 if(wet)btn('Water tank',X+1,y+260,83,24,openWaterTank,'gold','drop');
 if(t.water)btn('Water',X-32,y+231,58,26,openWaterTank,'green');else btn('Tank size',X-32,y+231,58,26,()=>show('enlarge'),large(t)?'gold':'green');
 btn('Living',X+28,y+231,56,26,openLiving,'gold');hits.at(-1).label='Living tank'
}
