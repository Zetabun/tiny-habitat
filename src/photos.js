// Photos in IndexedDB, and backups.
// Photo pixels live in IndexedDB. The main save keeps the date, name and behaviour with an id.
// photoIds holds only photos read back from IndexedDB. Any other photo keeps its pixels in the main save.
const photoIds=new Set(),lostPhotos=new Set();
let photoLink=null,photoBusy=null,photoAgain=false,photoOff=false,photosTidied=false;
function packed(s){return JSON.stringify(s,function(k,v){return k==='data'&&photoIds.has(this.id)?undefined:v})}
function photoList(s=practice||state){return [...Object.values(s.log||{}).flatMap(e=>e.pics),...Object.values(s.year?.m||{}).map(m=>m.photo).filter(Boolean)]}
const newPhotoId=()=>now().toString(36)+'-'+Math.random().toString(36).slice(2,12);
function openPhotos(){
 return photoLink??=new Promise((ok,no)=>{
 let q=indexedDB.open('tinyHabitat',1);setTimeout(()=>no(Error('No reply')),8000);
 q.onupgradeneeded=()=>q.result.createObjectStore('photos');
 q.onerror=()=>no(q.error);
 q.onsuccess=()=>{let db=q.result;db.onversionchange=()=>{db.close();photoLink=null};db.onclose=()=>photoLink=null;ok(db)}
 })
}
// Resolves only once the whole transaction is complete, and gives up if the browser never answers.
function photoWork(mode,fn){
 return openPhotos().then(db=>new Promise((ok,no)=>{
 setTimeout(()=>no(Error('No reply')),8000);
 let tx=db.transaction('photos',mode,{durability:'strict'}),out=[];
 tx.oncomplete=()=>ok(out);tx.onabort=tx.onerror=()=>no(tx.error);fn(tx.objectStore('photos'),out)
 }))
}
function readPhotos(ids){return photoWork('readonly',(store,out)=>ids.forEach((id,i)=>{store.get(id).onsuccess=e=>out[i]=e.target.result?.data}))}
async function movePhotos(){
 let pics=photoList(),fresh=pics.filter(p=>p.data&&!photoIds.has(p.id)),away=pics.filter(p=>!p.data);
 if(fresh.length){
 for(let p of fresh)p.id??=newPhotoId();
 let copies=fresh.map(p=>[p.id,p.data]);
 await photoWork('readwrite',store=>copies.forEach(([id,data])=>store.put({data,at:now()},id)));
 let back=await readPhotos(copies.map(a=>a[0]));
 copies.forEach(([id,data],i)=>{if(back[i]===data)photoIds.add(id)});save()
 }
 if(away.length){
 let found=await readPhotos(away.map(p=>p.id));
 away.forEach((p,i)=>{if(goodPhoto(found[i])){p.data=found[i];photoIds.add(p.id);lostPhotos.delete(p.id)}else lostPhotos.add(p.id)})
 }
 if(!photosTidied&&hadSave&&!storageBad&&!saveFailed){photosTidied=true;await tidyPhotos()}
 return true
}
// Remove photos that no save mentions, counting the spare and any save put aside. A day's grace protects one being taken in another tab.
async function tidyPhotos(){
 let used=new Set(photoList().map(p=>p.id)),raw=[localStorage.getItem(KEY),...(await readSpares()).map(v=>v?.text)].join();
 await photoWork('readwrite',store=>{store.openCursor().onsuccess=e=>{
 let c=e.target.result;if(!c)return;
 if(!used.has(c.key)&&!raw.includes('"'+c.key+'"')&&now()-c.value.at>DAY)c.delete();
 c.continue()
 }})
}
function syncPhotos(){
 if(typeof indexedDB==='undefined'){photoOff=true;return Promise.resolve(false)}
 if(photoBusy){photoAgain=true;return photoBusy}
 return photoBusy=movePhotos().catch(()=>{photoLink=null;return false}).then(ok=>{
 photoOff=!ok;photoBusy=null;let again=photoAgain;photoAgain=false;
 return ok&&again?syncPhotos():ok
 })
}
// A backup is complete by itself, so it always carries the pixels.
function backupText(s=state){return JSON.stringify(s,function(k,v){return k==='pics'&&Array.isArray(v)?v.filter(p=>p.data).map(({id,...p})=>p):k==='photo'&&v?.when?v.data?{...v,id:undefined}:undefined:v})}
function download(text,name){downloadFile(new Blob([text],{type:'application/json'}),name)}
function downloadFile(file,name=file.name){
 let el=document.createElement('a'),url=URL.createObjectURL(file);
 el.href=url;el.download=name;el.click();setTimeout(()=>URL.revokeObjectURL(url),5000)
}
