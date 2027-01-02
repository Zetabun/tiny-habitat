// Year in the wild: an album with a page for every month, which fills itself in.
// state.year.m holds a month under a key such as '2026-07'. n counts what happened, list holds its moments, and photo is its main photo.
// The Book drops older photos, so the album keeps a copy of its own. own is true once the player has chosen the photo.
// told is the last month whose end has been marked. Nothing here pays coins.
const MOMENTS=60,YEARWAIT=7,PAGEROWS=5;
const monthTint=['m','g','f','x'],monthShort='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
// Moments with a critter on them: what is counted, and what the line under its name says.
const critterMoments={met:['met','First of its species'],sort:['met','First of its kind'],moon:['moon','First Moonlit'],baby:['baby','Hatched here'],free:['free','Back to the wild']};
// The rest come from things that earn XP, by the same names: [icon, words].
const thingMoments={party:['heart','The valley party'],set:['ribbon','Tank set finished'],stamp:['leaf','Nature Week stamp'],flower:['lens','Rare flower grown'],fair:['ribbon','Open day held'],treasure:['gem','Crow treasure'],buried:['gem','Buried find'],bloom:['leaf','Garden in bloom'],
 season:['leaf','Season find'],notice:['leaf','Reserve notice done'],home:['heart','Perfect home'],guest:['paw','New garden guest'],build:['leaf','Garden project done'],brood:['blueTit','Blue tits flew the nest'],bay:['bays','New bay'],line:['familyTree','Long family line'],rank:['xpStar','Shop rank']};
const monthKey=(n=now())=>{let d=new Date(n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')},monthDate=k=>new Date(+k.slice(0,4),+k.slice(5)-1,1);
const monthName=(k,year=true)=>monthDate(k).toLocaleDateString('en-GB',year?{month:'long',year:'numeric'}:{month:'long'}),dayName=n=>new Date(n).toLocaleDateString('en-GB',{day:'numeric',month:'long'});
const yearBook=(s=state)=>s.year??={m:{}},monthPage=(k,s=state)=>s.year?.m[k];
const makeMonth=(k,s=state)=>yearBook(s).m[k]??={n:{},list:[]};
function yearMark(s,at,t,p,more={}){
 let q=makeMonth(monthKey(at),s),c=critterMoments[t]?.[0],a={t,at:floor(at),...more};
 if(c)q.n[c]=(q.n[c]||0)+1;
 if(p){a.kind=p.kind;if(p.breed)a.breed=p.breed;a.coat=p.coat||0;if(p.seed)a.seed=floor(p.seed);if(p.look)a.look=[...p.look];if(p.moonlit)a.moonlit=true;if(p.name)a.name=p.name;if(p.tid!=null)a.tid=p.tid}
 q.list.push(a);
 // A very full month lets go of things before critters.
 if(q.list.length>MOMENTS){let i=q.list.findIndex(b=>!critterMoments[b.t]);q.list.splice(max(0,i),1)}
}
// Called by gain, so whatever earns XP can be a moment. p is the critter it is about, if there is one.
const gainMoments={species:'met',kind:'sort',moon:'moon',baby:'baby',release:'free'};
function yearGain(id,p){let t=gainMoments[id];if(t?p:thingMoments[id])yearMark(state,now(),t||id,t&&p)}
// ---- Photos. The best of the month is kept until the player picks one.
const photoRate=q=>q.duo!=null?3:q.act===2?2:q.act>=0?1:0,inMonth=(q,k)=>monthKey(q.when)===k;
function bookPhotos(k,s=state){return Object.entries(s.log||{}).flatMap(([kind,e])=>e.pics.filter(q=>inMonth(q,k)).map(q=>({q,kind}))).sort((a,b)=>a.q.when-b.q.when)}
function keepPhoto(k,q,kind,own=false,s=state){
 let m=makeMonth(k,s);if(own)m.own=true;
 // Without its own storage a photo is in the main save, so it is not written there twice.
 if(photoOff){delete m.photo;return}
 if(q.data)q.id??=newPhotoId();m.photo={...q,kind}
}
function yearPhoto(q,kind){
 if(practice)return;
 let k=monthKey(q.when),m=makeMonth(k);m.n.pics=(m.n.pics||0)+1;
 if(!m.own&&(!m.photo||photoRate(q)>photoRate(m.photo)))keepPhoto(k,q,kind)
}
const bestPhoto=list=>list.reduce((a,b)=>!a||photoRate(b.q)>photoRate(a.q)?b:a,null);
const monthPhoto=k=>monthPage(k)?.photo||bestPhoto(bookPhotos(k))?.q||null;
// ---- An older save fills in what it has a date for. from is when the album began, so earlier pages can say so.
function fillYear(s,n=now()){
 if(s.year)return;
 let old=Object.keys(s.log||{}).length>0;s.year={m:{}};if(!old)return;s.year.from=floor(n);
 let got=[],add=(at,...a)=>{if(Number.isFinite(at)&&at>0&&at<=n)got.push([at,...a])};
 for(let [k,e] of Object.entries(s.log)){
  add(e.first,'met',{kind:k,coat:0});
  for(let q of e.pics){let m=makeMonth(monthKey(min(q.when,n)),s);m.n.pics=(m.n.pics||0)+1}
 }
 for(let [id,q] of Object.entries(s.sorts||{}))if(!breeds[id])add(q.at,'sort',{kind:baseOf(id),breed:breedOf(id),coat:0});
 for(let f of s.friends||[])add(f.at,'free',f);
 for(let r of s.tree?.list||[])if(r.kin&&!r.faint)add(r.at,'baby',{...r,tid:r.id});
 for(let q of Object.values(s.sets?.done||{}))add(q,'set');
 for(let q of Object.values(s.crows?.got||{}))add(q,'treasure');
 for(let q of Object.values(s.yard?.seen||{}))add(q,'guest');
 for(let q of Object.values(s.weeks?.stamps||{}))add(q.at,'stamp');
 got.sort((a,b)=>a[0]-b[0]);for(let [at,t,p] of got)yearMark(s,at,t,p);
 for(let k in s.year.m){let b=bestPhoto(bookPhotos(k,s));if(b)keepPhoto(k,b.q,b.kind,false,s)}
}
function validYear(s,num){
 let y=s.year,obj=x=>!!x&&typeof x==='object'&&!Array.isArray(x),who=a=>Object.hasOwn(species,a.kind)&&(a.breed==null||Number.isInteger(a.breed)&&a.breed>0&&!!breeds[a.kind]?.[a.breed-1]),name=a=>a==null||typeof a==='string'&&a.length<=60,key=k=>/^\d{4}-(0[1-9]|1[0-2])$/.test(k),whole=x=>Number.isSafeInteger(x)&&x>=0;
 return y==null||obj(y)&&obj(y.m)&&(y.from==null||num(y.from))&&(y.told==null||typeof y.told==='string'&&key(y.told))&&Object.entries(y.m).every(([k,m])=>key(k)&&obj(m)&&(m.own==null||m.own===true)&&
 obj(m.n)&&Object.values(m.n).every(whole)&&Array.isArray(m.list)&&m.list.length<=MOMENTS&&m.list.every(a=>obj(a)&&whole(a.at)&&name(a.name)&&(a.n==null||whole(a.n))&&(a.tid==null||whole(a.tid))&&(a.moonlit==null||a.moonlit===true)&&
 (Object.hasOwn(critterMoments,a.t)?who(a)&&Number.isInteger(a.coat)&&a.coat>=0&&a.coat<coats.length&&(a.seed==null||whole(a.seed))&&(a.look==null||Array.isArray(a.look)&&a.look.length===4&&a.look.every(whole)):Object.hasOwn(thingMoments,a.t)))&&
 (m.photo==null||obj(m.photo)&&num(m.photo.when)&&name(m.photo.name)&&m.photo.name!=null&&Number.isInteger(m.photo.act)&&Object.hasOwn(species,m.photo.kind)&&(m.photo.sort==null||m.photo.sort===m.photo.kind||!!breeds[m.photo.kind]?.includes(m.photo.sort))&&(m.photo.duo==null||Number.isInteger(m.photo.duo)&&m.photo.duo>=0&&m.photo.duo<5)&&(m.photo.id==null||photoId(m.photo.id))&&(m.photo.data==null?photoId(m.photo.id):goodPhoto(m.photo.data))))
}
// ---- Opening it. It is introduced after a week, when there is something in it.
const yearPages=()=>keys(state.year?.m||{}).filter(k=>state.year.m[k].list.length||state.year.m[k].n.pics).sort();
function yearReady(n=now()){let k=yearPages()[0],m=k&&state.year.m[k];return settledIn()&&!!m?.list.length&&n-m.list[0].at>=YEARWAIT*DAY}
let yearShown=0,monthShown='',momentPage=0,photoPick=0;
function openYear(k=''){
 if(!introOpen('year'))return;
 monthShown=k||monthShown||monthKey();yearShown=+(k||monthKey()).slice(0,4);show('year')
}
function openMonth(k){monthShown=k;momentPage=photoPick=0;show('month')}
const momentWho=a=>a.name||a.tid!=null&&recordOf(a.tid)?.name||'';
// What a moment says: a title, and a line under it.
function momentWords(a){
 let c=critterMoments[a.t];if(!c)return [a.t==='rank'?'Reached shop rank '+a.n:thingMoments[a.t][1],''];
 let kind=(a.moonlit||a.t==='moon'?'Moonlit ':'')+kindOf(a),who=momentWho(a);return a.t==='baby'||a.t==='free'?[who||kind,c[1]]:[kind,c[1]]
}
function momentPicture(a,x,y,s=1){if(critterMoments[a.t])petSprite({...a,name:'',...(a.t==='moon'&&{moonlit:true})},x,y,s);else spr(thingMoments[a.t][0],x,y,s)}
// The ones worth showing first.
const momentRate=a=>['moon','free','baby','met','sort'].indexOf(a.t)+1||9,topMoments=(k,n)=>[...monthPage(k)?.list||[]].sort((a,b)=>momentRate(a)-momentRate(b)||a.at-b.at).slice(0,n);
function turnBtn(d,x,y,fn){btn('',x,y,26,22,fn,'gold');hits.at(-1).label=d<0?'Previous':'Next';for(let j=0;j<5;j++)rect(x+12-d*(j-2),y+10-j,2,1+2*j,'b')}
const countKinds=[['met','paw','New'],['baby','shellEgg','Babies'],['free','leaf','Freed'],['pics','camera','Photos']];
function countRow(x,y,sum){countKinds.forEach(([k,icon,s],i)=>{let u=x+i*43;frame(u,y,41,33,'w','d','h');spr(icon,u+12,y+11);txt('×'+sum(k),u+27,y+8,'j');txt(s,u+20,y+21,'c')})}
function yearView(){
 let first=+(yearPages()[0]||monthKey()).slice(0,4),last=+monthKey().slice(0,4);yearShown=clamp(yearShown||last,first,last);
 let y=modalBox(338,'Year in the wild'),x=X-85,here=monthKey(),all=k=>keys(state.year?.m||{}).filter(q=>q.startsWith(yearShown+'-')).reduce((a,q)=>a+(state.year.m[q].n[k]||0),0);
 frame(x+30,y-1,110,22,'g','c','y',2);txt(yearShown,X,y+3,'b','center',2);
 if(yearShown>first)turnBtn(-1,x,y-1,()=>yearShown--);if(yearShown<last)turnBtn(1,x+144,y-1,()=>yearShown++);
 monthShort.forEach((s,i)=>{
  let k=yearShown+'-'+String(i+1).padStart(2,'0'),m=monthPage(k),n=m?.list.length||0,some=n||m?.n.pics,u=x+i%3*57,v=y+25+floor(i/3)*50,ahead=k>here,on=k===here;
  frame(u,v,56,48,some?'w':'p',on?'j':some?'d':'e',on?'m':some?'h':'p');box(u+3,v+3,50,11,some||on?monthTint[seasonOf(monthDate(k))]:'#e3a585',1);txt(s,u+28,v+5,some||on?'b':'c');
  if(some){let a=topMoments(k,1)[0];if(a)momentPicture(a,u+28,v+29);else spr('camera',u+28,v+29);if(monthPhoto(k))spr('camera',u+9,v+39);if(n)txt(n,u+52,v+38,'c','right')}
  else if(ahead)spr('lock',u+28,v+30,1,false,{});else txt('-',u+28,v+27,'d');
  hit(monthName(k),u,v,56,48,()=>some||on?openMonth(k):notify(ahead?monthName(k,false)+' is still to come':'Nothing from '+monthName(k)))
 });
 countRow(x,y+227,all);btn('Done',x,y+265,170,26,()=>hasBack()?goBack():dismiss(),'gold')
}
// A photo with tape on its corners. The page behind it is tinted with the season.
function tapedPhoto(q,x,y,k){
 frame(x,y,148,120,'w','c','h');
 if(q)printPic(q,x+4,y+4);else{rect(x+4,y+4,140,112,'p');spr('camera',x+74,y+44,3);textBlock(k===monthKey()?'Take a photo and it will be kept here.':'No photo from this month.',x+74,y+74,120,'c')}
 for(let [u,v] of [[-7,-4],[133,-4],[-7,113],[133,113]])alpha(.8,()=>{rect(x+u,y+v,22,10,'f');rect(x+u+1,y+v+1,20,3,'g')})
}
const photoLine=q=>within(q.name+', '+dayName(q.when),dayName(q.when),160);
function monthView(){
 let k=monthShown||monthKey(),m=monthPage(k),pages=[...new Set([...yearPages(),monthKey()])].sort(),i=pages.indexOf(k),q=monthPhoto(k),y=modalBox(343,'Year in the wild'),x=X-85,go=d=>()=>openMonth(pages[i+d]);
 frame(x+28,y-1,114,22,monthTint[seasonOf(monthDate(k))],'c','w',2);txt(monthName(k),X,y+6,'b');
 if(i>0)turnBtn(-1,x,y-1,go(-1));if(i>=0&&i<pages.length-1)turnBtn(1,x+144,y-1,go(1));
 tapedPhoto(q,X-74,y+27,k);txt(q?photoLine(q):'',X,y+151,'j');
 countRow(x,y+163,c=>m?.n[c]||0);
 let top=topMoments(k,4);
 if(top.length)top.forEach((a,j)=>{let u=x+j*43;frame(u,y+199,41,38,'w','d','g');momentPicture(a,u+20,y+216);hit(momentWords(a)[0],u,y+199,41,38,()=>{momentPage=floor(momentList(k).indexOf(a)/PAGEROWS);show('moments')})});
 else textBlock('This page fills itself in as you play.',X,y+212,150,'c');
 btn('Moments',x,y+242,84,26,()=>{momentPage=0;show('moments')},m?.list.length?'green':'off','book');btn('Photo',X+1,y+242,84,26,()=>openPick(k),bookPhotos(k).length?'gold':'off','camera');
 btn('Whole year',x,y+271,70,25,()=>openYear(k),'gold');btn('Keep',x+72,y+271,53,25,()=>openPicture('month',{key:k}),'gold','leaf');hits.at(-1).label='Picture to keep';btn('Done',x+127,y+271,43,25,()=>hasBack()?goBack():dismiss(),'gold')
}
const momentList=k=>[...monthPage(k)?.list||[]].sort((a,b)=>b.at-a.at);
function momentsView(){
 let k=monthShown,list=momentList(k),pages=max(1,Math.ceil(list.length/PAGEROWS)),y=modalBox(318,monthName(k)),x=X-85;momentPage=clamp(momentPage,0,pages-1);
 txt(list.length?list.length+(list.length===1?' moment':' moments')+', newest first':'Nothing yet this month',X,y+1,'c');
 list.slice(momentPage*PAGEROWS,(momentPage+1)*PAGEROWS).forEach((a,i)=>{
  let v=y+14+i*41,[s,line]=momentWords(a);frame(x,v,170,39,a.moonlit||a.t==='moon'?'#dfe6ff':'w','d','g');momentPicture(a,x+22,v+19);
  txt(within(s,kindOf(a.kind?a:{kind:''})||s,124),x+42,v+7,'j','left');txt((line?line+', ':'')+new Date(a.at).toLocaleDateString('en-GB',{day:'numeric',month:'short'}),x+42,v+21,'c','left')
 });
 if(pages>1)btn('Page '+(momentPage+1)+'/'+pages,x,y+222,84,26,()=>momentPage=(momentPage+1)%pages,'green');btn('Done',pages>1?X+1:x,y+222,pages>1?84:170,26,()=>hasBack()?goBack():dismiss(),'gold');
 if(state.year?.from&&k<=monthKey(state.year.from))textBlock('Earlier moments were pieced together from your Book.',X,y+253,166,'c','center',10)
}
// ---- Choosing the photo.
function openPick(k){let list=bookPhotos(k),q=monthPhoto(k);if(!list.length)return notify(k===monthKey()?'Take a photo first':'No other photos from '+monthName(k,false));photoPick=max(0,list.findIndex(a=>a.q.when===q?.when));show('monthphoto')}
function monthPhotoView(){
 let k=monthShown,list=bookPhotos(k);if(!list.length)return goBack();
 photoPick%=list.length;let {q,kind}=list[photoPick],now0=monthPhoto(k),on=now0?.when===q.when,lone=now0&&!list.some(a=>a.q.when===now0.when),y=modalBox(279,'Pick a photo'),x=X-85;
 tapedPhoto(q,X-74,y+6,k);txt(photoLine(q),X,y+131,'j');
 let use=()=>{keepPhoto(k,q,kind,true);save();syncPhotos();fx('win')},done=()=>notify('On the '+monthName(k,false)+' page');
 turnBtn(-1,x,y+145,()=>photoPick=(photoPick+list.length-1)%list.length);txt((photoPick+1)+' of '+list.length,X,y+152,'c');turnBtn(1,x+144,y+145,()=>photoPick=(photoPick+1)%list.length);
 btn(on?'On the page now':'Use this photo',x,y+173,170,29,()=>{
  if(on)return;if(!lone){use();goBack();return done()}
  ask('The photo there now is no longer in your Book, so it will be lost.',()=>{use();monthShown=k;show('month');done()})
 },on?'off':'green',on?'tick':'camera');
 btn('Back',x,y+206,170,26,()=>goBack(),'gold')
}
// ---- The end of a month. The latest finished one with something in it is marked once, however long the player was away.
function monthDue(n=now()){
 let b=state.year,here=monthKey(n);if(!b?.told||b.told>=here||practice||!introOpen('year'))return '';
 return yearPages().filter(k=>k>=b.told&&k<here&&b.m[k].list.length).at(-1)||''
}
// However the page is closed, the month is marked and its XP is paid once.
function closeMonth(){if(!monthDue())return;yearBook().told=monthKey();gain('month');save()}
function monthDoneView(){
 let k=monthDue();if(!k)return dismiss();
 let m=monthPage(k),q=monthPhoto(k),y=modalBox(346,'Goodbye, '+monthName(k,false)+'!'),x=X-85;
 for(let i=0;i<16;i++)rect(x+4+i*37%160,y+2+(i*13+(calmOn()?0:T*12))%128,2,3,['e','l','r','q'][i%4]);
 tapedPhoto(q,X-74,y+4,k);txt(q?photoLine(q):'',X,y+129,'j');
 countRow(x,y+141,c=>m.n[c]||0);
 let a=topMoments(k,1)[0],[s,line]=momentWords(a);frame(x,y+178,170,39,'w','d','g');momentPicture(a,x+22,y+197);txt(within(s,kindOf(a.kind?a:{kind:''})||s,124),x+42,y+185,'j','left');txt(line||'A moment to remember',x+42,y+199,'c','left');
 textBlock('The page is safe in your Book.',X,y+223,166,'c');
 btn('Lovely!   +'+xpFor.month[0]+' XP',x,y+246,170,30,dismiss,'green','xpStar');btn('See the page',x,y+279,170,23,()=>{dismiss();openMonth(k)},'gold')
}
function yearNewsView(){
 let y=modalBox(323,'Year in the wild!'),x=X-85,isNew=!hasBack(),list=topMoments(yearPages().at(-1)||monthKey(),3);
 frame(x,y,170,62,'#8fc48a','j','m');rect(x+2,y+43,166,17,'l');
 for(let i=0;i<3;i++){let u=X-76+i*52;frame(u,y+7,48,48,'w','c','h');box(u+4,y+11,40,9,monthTint[(seasonOf()+i+2)%4],1);if(list[i])momentPicture(list[i],u+24,y+36);else spr(['paw','heart','camera'][i],u+24,y+36);alpha(.8,()=>rect(u+16,y+4,16,6,'h'))}
 helpRows(y+68,[['book','A page for each month','Finds, babies and goodbyes are written in for you.'],['camera','One big photo','It keeps your best one. Pick another any time.'],['xpStar','A look back','When a month ends, see all you did. +'+xpFor.month[0]+' XP.']]);
 textBlock('Find it in the Book, under My year.',X,y+203,166,'c');
 btn('Open the album',x,y+217,170,31,()=>openYear(),'green','book');btn(isNew?'Later':'Done',x,y+252,170,25,()=>hasBack()?goBack():dismiss(),'gold')
}
