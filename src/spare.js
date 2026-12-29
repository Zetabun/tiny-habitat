// The spare save: a second, slightly older copy of the game, offered when the main one is missing or cannot be read.
// It has a database of its own, away from the main save in localStorage and the photos, so damage to one leaves the others.
// 'spare' is the last copy that passed every check. 'refused' is a save that could not be read when the player moved on
// from it. It is tried again each time the game opens, because a later version may be able to read it.
const SPARE_MS=600000;
let spareLink=null,spareAt=0,spareReady=false,spareBusy=false,spareTries=0,spareGame=null,olderGame=null,spareNote='';
const played=s=>s.known.length+s.tanks.length>0;
// Reads a save the way loadSave does. Gives nothing if it would be refused.
function readable(text){try{let s=mended(JSON.parse(text));return valid(s)?s:null}catch{return null}}
function openSpares(){
 return spareLink??=new Promise((ok,no)=>{
 let q=indexedDB.open('tinyHabitat.spare',1);setTimeout(()=>no(Error('No reply')),8000);
 q.onupgradeneeded=()=>q.result.createObjectStore('saves');
 q.onerror=()=>no(q.error);
 q.onsuccess=()=>{let db=q.result;db.onversionchange=()=>{db.close();spareLink=null};db.onclose=()=>spareLink=null;ok(db)}
 }).catch(e=>{spareLink=null;throw e})
}
// Resolves only once the whole transaction is complete. A request can go unanswered for ever if the browser restarts its
// storage, so after eight seconds the next try starts with a new connection.
function spareWork(mode,fn){
 return openSpares().then(db=>new Promise((ok,no)=>{
 setTimeout(()=>no(Error('No reply')),8000);
 let tx=db.transaction('saves',mode,{durability:'strict'}),out=[];
 tx.oncomplete=()=>ok(out);tx.onabort=tx.onerror=()=>no(tx.error);fn(tx.objectStore('saves'),out)
 })).catch(e=>{spareLink=null;throw e})
}
const readSpares=()=>spareWork('readonly',(store,out)=>['spare','refused'].forEach((k,i)=>{store.get(k).onsuccess=e=>out[i]=e.target.result}));
// Looks as the game opens, and a few more times if there is no answer. Nothing is written over the spare before then.
async function findSpare(){
 if(typeof indexedDB==='undefined'||spareReady||spareBusy||spareTries>5)return;
 spareBusy=true;spareTries++;
 try{
 let [a,b]=await readSpares();if(spareReady)return;
 let as=v=>{let s=v&&typeof v.text==='string'&&readable(v.text);return s&&played(s)?{s,at:v.at}:null};
 spareGame=as(a);olderGame=as(b);spareReady=true;
 if(!storageBad&&!saveFailed)spareNote=spareGame&&!played(state)?'spare':olderGame?'older':''
 }catch{}finally{spareBusy=false}
}
// Every ten minutes of play, copies what is really in storage, and only if it would open again.
function keepSpare(soon=false){
 if(typeof indexedDB==='undefined'||practice||storageBad||saveFailed||elsewhere||!spareReady||!mine()||!played(state))return;
 let n=now();if(!soon&&n>=spareAt&&n<spareAt+SPARE_MS)return;
 let text=localStorage.getItem(KEY);spareAt=n;
 if(text&&readable(text))return spareWork('readwrite',store=>store.put({text,at:n},'spare')).catch(()=>{})
}
const setAside=text=>spareWork('readwrite',store=>store.put({text,at:now()},'refused'));
const forget=k=>spareWork('readwrite',store=>store.delete(k)).catch(()=>{});
// A different game has been opened. A save that could not be read is put aside first, and the spare follows the new game.
function changeSpare(refused){
 if(typeof indexedDB==='undefined')return;
 if(refused)setAside(refused).catch(()=>{});
 spareGame=null;spareNote='';spareReady=true;played(state)?keepSpare(true):forget('spare')
}
async function openSpare(){
 let game=spareGame,bad=storageBad?localStorage.getItem(KEY):'';if(!game)return;
 if(bad)try{await setAside(bad)}catch{return notify('Download the old save first')}
 if(spareGame!==game)return;
 reset(game.s);notify('Your game is back')
}
function openOlder(){
 let game=olderGame;if(!game)return;
 olderGame=null;forget('refused');reset(game.s);notify('Your older game is back')
}
function gameCard(game,y,title){
 let {s,at}=game,n=s.known.length;
 frame(X-83,y,166,46,'w','d','g');txt(title+' '+(now()-at<60000?'just now':elapsedText(now()-at)+' ago'),X,y+7,'c');
 spr('coin',X-70,y+30);txt(s.coins,X-60,y+27,'b','left');txt(n+' species',X+76,y+27,'j','right');return y+46
}
function saveRefused(){try{download(localStorage.getItem(KEY)||'','Tiny-Habitat-old-save.json')}catch{notify('The old save is locked')}}
// The main save is there but cannot be read.
function refusedView(){
 let y=modalBox(258,'Save not readable');
 textBlock('Your latest save could not be read, but there is a spare copy. You only lose what you did after the time below. The latest save is put aside, not deleted.',X,y+4,160,'b');
 gameCard(spareGame,y+67,'Spare from');
 btn('Open the spare copy',X-83,y+123,166,30,openSpare,'green');
 btn('Download latest save',X-83,y+158,166,25,saveRefused,'gold');
 btn('Settings',X-83,y+188,82,25,()=>show('settings'),'gold');btn('Keep playing',X+1,y+188,82,25,dismiss,'gold')
}
// The main save has gone, but the spare is still here.
function spareView(){
 let y=modalBox(242,'Your game is safe');
 textBlock('Your latest save is missing from this device, but there is a spare copy. You only lose what you did after the time below.',X,y+4,160,'b');
 gameCard(spareGame,y+56,'Saved');
 btn('Open my game',X-83,y+112,166,30,openSpare,'green');
 btn('Start a new game',X-83,y+147,166,25,()=>ask('Start again with 100 coins? The spare copy of your old game is deleted.',()=>{forget('spare');spareGame=null;dismiss()}),'gold');
 btn('Decide later',X-83,y+176,166,24,dismiss,'gold')
}
// A save that an earlier version refused can be read now.
function olderView(){
 let y=modalBox(246,'Older game found');
 textBlock('A game that could not be opened before can be opened now. It would replace the one you are playing. Save a copy first to keep both.',X,y+4,160,'b');
 gameCard(olderGame,y+56,'Put aside');
 btn('Open the older game',X-83,y+111,166,28,()=>ask('Replace the game you are playing with the older one?',openOlder),'green');
 btn('Save a copy first',X-83,y+143,166,24,exportSave,'gold');
 btn('Keep this one',X-83,y+171,82,25,()=>ask('Keep this game and delete the older one?',()=>{forget('refused');olderGame=null;dismiss()}),'gold');
 btn('Decide later',X+1,y+171,82,25,dismiss,'gold')
}
