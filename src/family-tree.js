// Family trees. Every critter that has young, or is born to a pair, has a permanent record in state.tree, so nobody is lost from
// a family when they return to the wild. A critter holds only the number of its record, `tid`. A record holds how it looked, its traits
// and `kin`, the numbers of its parents. Parents always have lower numbers than their young, so a tree can never go round in a circle.
art('familyTree',`
...kkkkk...
..kwwwwwk..
..kwrwrwk..
..kwwwwwk..
...kkjkk...
.jjjjjjjjj.
.j...j...j.
kkk.kkk.kkk
kwk.kwk.kwk
kkk.kkk.kkk`);
const TREEMAX=400,lineSteps=[[3,40],[5,80],[8,150],[12,250],[20,400]];
let treeID=0,treePage=0,youngPage=0,newLine=null;
const treeList=(s=state)=>s.tree?.list||[],recordOf=(id,s=state)=>id==null?null:treeList(s).find(r=>r.id===id)||null;
// Everybody alive, with the bay they are in, or -1 for the carrier.
function household(s=state){
 return [...s.tanks.flatMap((t,i)=>[[t.pet,i],[t.mate,i],...(t.shoal||[]).map(p=>[p,i]),[t.young,i],[t.gone?.pet,i,true],[t.gone?.mate,i,true],[t.gone?.young,i,true],...(t.gone?.shoal||[]).map(p=>[p,i,true])]),...(s.wild?.carrier||[]).map(p=>[p,-1])].filter(a=>a[0]).map(([p,i,out])=>({p,i,out:!!out}))
}
const livingRecord=id=>household().find(a=>a.p.tid===id);
const youngOf=id=>treeList().filter(r=>r.kin?.includes(id));
function addRecord(s,r){
 let w=s.tree??={n:0,best:1,paid:0,list:[]};r.id=++w.n;w.list.push(r);w.best=max(w.best,(r.gen||0)+1);
 // The oldest who have gone make room first. Their young stay, with a gap where they stood.
 if(w.list.length>TREEMAX){let live=new Set(household(s).map(a=>a.p.tid)),i=w.list.findIndex(a=>!live.has(a.id)&&a!==r);if(i>=0)w.list.splice(i,1)}
 return r.id
}
// The record of a critter, made when it first needs one.
function treeFor(p,n,s=state,from=null){
 if(p.tid!=null&&recordOf(p.tid,s))return p.tid;
 let r={kind:p.kind,name:p.name||'',gender:p.gender,coat:p.coat||0,seed:p.seed||0,trait:p.trait,stats:[...(p.stats||[5,5,5,5,5])],gen:p.gen||0,at:floor(n)};
 if(p.breed)r.breed=p.breed;if(p.moonlit)r.moonlit=true;if(p.look)r.look=[...p.look];if(from)r.kin=[...from];
 return p.tid=addRecord(s,r)
}
// Called when an egg is laid, so that both parents are known even if they leave before it hatches.
const kinFor=(a,b,n)=>[treeFor(a,n),treeFor(b,n)];
// Called when it hatches.
function joinTree(p,child,n){
 if(!child.kin)return;
 treeFor(p,n,state,child.kin);let coins=claimLine();if(coins)newLine={tid:p.tid,gen:(p.gen||0)+1,coins}
}
function nameRecord(p,s=state){let r=p.tid!=null&&recordOf(p.tid,s);if(r&&p.name)r.name=p.name}
function leaveTree(p,n){nameRecord(p);let r=p.tid!=null&&recordOf(p.tid);if(r)r.went=floor(n)}
// Long lines earn coins once each. Older saves are paid when the player opens Families.
function claimLine(){
 let w=state.tree,sum=0;if(!w)return 0;
 while(w.paid<lineSteps.length&&w.best>=lineSteps[w.paid][0]){sum+=lineSteps[w.paid++][1];gain('line')}
 state.coins+=sum;return sum
}
// Families from before trees were kept. Young knew their parents' seeds and names, so those still here, or remembered as old friends,
// can be matched. Anybody else is known only by name.
function growTree(s){
 if(s.tree)return;
 let all=household(s).map(a=>a.p),eggs=[...(s.incubator?.eggs||[]).map(e=>e?.child),...s.tanks.map(t=>t.brood?.child)].filter(Boolean),busy=new Set,n=floor(s.seenAt||s.tanks[0]?.last||0);
 if(![...all,...eggs].some(p=>p.parents))return;
 let lost=new Map,parent=(c,i)=>{
 let name=c.parents[i],seed=c.folk?.[i],like=p=>p.kind===c.kind&&(p.breed||0)===(c.breed||0),same=p=>like(p)&&(p.name||p.kind)===name&&(seed==null||p.seed==null||p.seed===seed);
 let here=all.find(p=>p!==c&&same(p));if(here&&!busy.has(here))return add(here);
 let key=c.kind+'/'+(c.breed||0)+'/'+name+'/'+(seed??'');if(lost.has(key))return lost.get(key);
 let f=(s.friends||[]).find(same),id=f?treeFor({...f,tid:undefined},f.at-f.days*DAY,s):addRecord(s,{kind:c.kind,...(c.breed&&{breed:c.breed}),name:name===c.kind?'':name,faint:true,gen:0,at:n});
 if(f)recordOf(id,s).went=floor(f.at);lost.set(key,id);return id
 },both=c=>c.parents?[0,1].map(i=>parent(c,i)):null;
 function add(p){if(p.tid!=null)return p.tid;busy.add(p);let from=both(p),id=treeFor(p,p.born||n,s,from);busy.delete(p);return id}
 for(let p of all)if(p.parents)add(p);
 for(let c of eggs)if(c.parents)c.kin=both(c)
}
function validTree(s){
 let w=s.tree,nat=x=>Number.isSafeInteger(x)&&x>=0;if(w==null)return true;
 if(typeof w!=='object'||!nat(w.n)||!nat(w.best)||!nat(w.paid)||w.paid>lineSteps.length||w.seen!=null&&w.seen!==true||!Array.isArray(w.list)||w.list.length>TREEMAX+1)return false;
 let last=0;return w.list.every(r=>{
 if(!r||!nat(r.id)||r.id<=last||r.id>w.n)return false;last=r.id;
 return kinds.includes(r.kind)&&typeof r.name==='string'&&r.name.length<=12&&nat(r.at)&&nat(r.gen)&&(r.went==null||nat(r.went))&&(r.faint==null||r.faint===true)&&
 (r.kin==null||Array.isArray(r.kin)&&r.kin.length===2&&r.kin.every(i=>nat(i)&&i<r.id))&&
 (r.faint?r.breed==null||[1,2,3].includes(r.breed)&&!!breeds[r.kind]:validGenes(r)&&['Male','Female'].includes(r.gender)&&typeof r.trait==='string'&&nat(r.coat)&&nat(r.seed)&&Array.isArray(r.stats))
 })
}
// ---- The pages.
function treeTip(){let w=state.tree;return w&&!w.seen&&w.list.length>2?[['Your critters have a family tree now! Tap here to see it.',()=>openFamilies()]]:[]}
function openFamilies(){if(state.tree){state.tree.seen=true;let c=claimLine();show('families');if(c)notify('Longest line!  +'+c+' coins');save()}else show('families');treePage=0}
function openTree(id){let r=recordOf(id);if(!r)return openFamilies();treeID=id;youngPage=0;if(state.tree)state.tree.seen=true;show('tree')}
const cut=(s,w)=>{s=String(s);if(tw(s)<=w)return s;while(s&&tw(s+'.')>w)s=s.slice(0,-1);return s.trimEnd()+'.'};
const recordName=r=>r.name||(r.faint?'Unknown':livingRecord(r.id)?'Not named':kindOf(r));
const shadow=()=>Object.fromEntries(keys(P).map(k=>[k,'C']));
function recordArt(r,x,y,s=1,flip=false){if(r.faint)spr(idOf(r),x,y,s,flip,shadow());else petSprite(r,x,y,s,flip,{},false)}
// Parents with the mother first, and null for anybody the tree no longer remembers.
function parentsOf(r){let list=(r?.kin||[]).map(i=>recordOf(i));if(list[0]?.gender==='Male'||list[1]?.gender==='Female')list.reverse();return r?.kin?list:[]}
function whereIs(r){
 let a=livingRecord(r.id);if(a)return a.out?'Out exploring':a.i<0?'In your carrier':'Lives in '+bayName(a.i).toLowerCase();
 return r.faint?'From before trees were kept':r.went?'Back in the wild since '+new Date(r.went).toLocaleDateString('en-GB',{day:'numeric',month:'short'}):'Back in the wild'
}
// Tapping someone in the tree moves the tree to them. Tapping the one in the middle goes to where they are now.
function visitRecord(r){
 let a=livingRecord(r.id);if(!a)return notify(r.faint?'Only the name is known':recordName(r)+' is back in the wild');
 if(a.out)return notify(petName(a.p)+' is out exploring');if(a.i<0)return openCritter(a.p);
 let t=state.tanks[a.i];if(a.p===t.young)return openYoung(t);if(a.p!==t.pet&&!leadShoal(t,a.p)){changeView('home',a.i);openShoal();shoalPick=residents(t).indexOf(a.p);return}
 changeView('home',a.i);show('pet')
}
function kinCard(r,x,y,w,h,label){
 let home=r&&livingRecord(r.id),moon=r?.moonlit;
 frame(x,y,w,h,!r?'e':moon?'#dfe6ff':home?'#e1f3bc':'w',!r?'c':moon?'z':home?'j':'d',!r?'f':home?'m':'g');
 if(!r){txt('?',x+w/2,y+floor(h/2)-4,'c');return}
 let big=w>60;
 if(big){recordArt(r,x+17,y+20);if(r.gender)spr(r.gender==='Male'?'male':'female',x+37,y+13);txt(cut(recordName(r),w-48),x+45,y+9,'b','left');txt(r.faint?'Long ago':'Gen. '+((r.gen||0)+1),x+34,y+23,'c','left')}
 else{recordArt(r,x+w/2,y+14);txt(cut(recordName(r),w-5),x+w/2,y+h-11,'b')}
 hit((label||'See')+' '+recordName(r)+' '+r.id,x,y,w,h,()=>{treeID=r.id;youngPage=0;fx('tap')})
}
const stem=(x,y,w,h)=>rect(x,y,max(1,w),max(1,h),'c');
function treeView(){
 let r=recordOf(treeID);if(!r)return hasBack()?goBack():dismiss();
 let who=recordName(r),y=modalBox(311,within(r.name?r.name+"'s family":'Family tree','Family tree',110)),x=X-85,folk=parentsOf(r),young=youngOf(r.id).reverse(),up=folk.map(parentsOf);
 // Grandparents, then parents, joined by branches.
 for(let i=0;i<2;i++){
 let c=x+42+i*86,old=up[i]||[];if(folk.length)stem(c,y+80,1,7);
 if(old.length){stem(c,y+40,1,5);stem(c-22,y+40,45,1);for(let j=0;j<2;j++){stem(c-22+j*44,y+34,1,6);kinCard(old[j],c-42+j*43,y,41,36,'Grandparent')}}
 else if(folk[i])txt(folk[i].faint?'':'Caught in the wild',c,y+16,'c');
 if(folk.length)kinCard(folk[i],x+i*86,y+44,84,36,'Parent')
 }
 if(folk.length){stem(x+42,y+86,87,1);stem(X,y+86,1,8)}
 else{frame(x,y,170,80,'w','d','g');spr('basketTrap',X,y+22,2);textBlock(r.faint?'This one was here before family trees were kept. Only the name is known.':who+' came in from the wild, so this family starts here.',X,y+45,150,'b','center',10)}
 // The one in the middle.
 let v=y+92,moon=r.moonlit;frame(x,v,170,58,moon?'#dfe6ff':'#fff1b2',moon?'z':'e','w');box(x+5,v+5,50,47,moon?'#4f58a8':'u');for(let j=0;j<4;j++)oval(x+11+j*13,v+48,7,4+j%2,'l');recordArt(r,x+30,v+30+(livingRecord(r.id)?round(sin(T*2)):0),2);
 let cx=x+112;txt(who,cx+(r.gender?6:0),v+7,'j');if(r.gender)spr(r.gender==='Male'?'male':'female',cx-tw(who)/2-4,v+11);
 txt(within((moon?'Moonlit ':'')+kindOf(r),kindOf(r),108),cx,v+19,moon?'z':'b');txt('Generation '+((r.gen||0)+1),cx,v+31,'c');
 let at=whereIs(r);txt(within(at,r.faint?'Long ago':'Back in the wild',108),cx,v+43,livingRecord(r.id)?'j':'c');hit('Find '+who,x,v,170,58,()=>visitRecord(r));
 // Young, newest first.
 let k=v+64,pages=max(1,Math.ceil(young.length/4));youngPage%=pages;
 txt(young.length?'Young  ×'+young.length:'No young yet',pages>1?x+4:X,k+2,'j',pages>1?'left':'center');if(pages>1){btn('More '+(youngPage+1)+'/'+pages,x+112,k-4,58,17,()=>youngPage=(youngPage+1)%pages,'gold')}
 let list=young.slice(youngPage*4,youngPage*4+4),l=X-(list.length*43-2)/2;
 if(list.length)list.forEach((a,i)=>kinCard(a,round(l+i*43),k+15,41,36,'Young'));
 else textBlock(livingRecord(r.id)?'Give it a partner of the same kind to carry the family on.':'This branch ends here.',X,k+22,150,'c');
 let has=folk.some(a=>a&&!a.faint);btn('Families',x,y+216,has?66:84,28,openFamilies,'gold','familyTree');
 if(has)btn('Passed down',x+68,y+216,102,28,()=>show('passed'),'green','heart');else btn('Done',X+1,y+216,84,28,dismiss,'green');
 btn('Keep a picture',x+36,y+247,98,22,()=>openPicture('family',{id:r.id}),'gold','camera')
}
// ---- What came from whom. The game never kept that, so it is worked out: a part that only one parent has came from that one.
function passedRows(r,a,b){
 let l=p=>p?.look,part=(p,f)=>p&&!p.faint?f(p):null,look=(j,name)=>p=>l(p)?name(l(p)):null;
 let rows=[['Coat',p=>coats[p.coat]],['Pattern',look(0,q=>patterns[q[0]])],['Markings',look(1,q=>inks[q[1]])],['Shade',look(2,q=>shades[q[2]]||'Usual')],['Detail',look(3,q=>details[q[3]]||'None')],['Nature',p=>p.trait]]
 .map(([name,f])=>{let v=f(r),x=part(a,f),y=part(b,f);return {name,v:v??'Unknown',a:v!=null&&x===v,b:v!=null&&y===v,fresh:v!=null&&x!=null&&y!=null&&x!==v&&y!==v}});
 return [...rows,...statNames.map((name,i)=>{
 let v=r.stats[i],x=part(a,p=>p.stats[i]),y=part(b,p=>p.stats[i]),near=[x,y].map(n=>n==null?99:abs(n-v)),m=min(...near);
 return {name,v,stat:true,x,y,a:m<99&&near[0]===m,b:m<99&&near[1]===m,up:x!=null&&y!=null&&v>max(x,y)}
 })]
}
function passedView(){
 let r=recordOf(treeID),[a,b]=parentsOf(r);if(!r||!a&&!b)return hasBack()?goBack():dismiss();
 let y=modalBox(332,'Passed down'),x=X-85;
 [[a,x,55],[r,x+57,56],[b,x+115,55]].forEach(([p,u,w],i)=>{frame(u,y,w,42,i===1?'#fff1b2':'w',i===1?'e':'d','g');if(!p)return txt('?',u+w/2,y+16,'c');recordArt(p,u+w/2,y+16);txt(cut(recordName(p),w-6),u+w/2,y+30,i===1?'j':'b')});
 let rows=passedRows(r,a,b),fresh=0;
 // The two columns have the signs of the mother and the father.
 [a,b].forEach((p,j)=>{let g=p?.gender||(j?'Male':'Female');spr(g==='Male'?'male':'female',x+126+j*20,y+49)});txt('From',x+112,y+46,'c','right');
 rows.forEach((q,i)=>{
 let v=y+56+i*14;box(x,v,170,13,i%2?'w':'#fff6d8');txt(q.name,x+4,v+3,'c','left');txt(q.v,x+54,v+3,q.fresh||q.up?'r':'j','left');
 if(q.stat){[[q.x,q.a],[q.y,q.b]].forEach(([n,on],j)=>txt(n??'?',x+126+j*20,v+3,on?'j':'C'));if(q.up)spr('star',x+162,v+6)}
 else{if(q.fresh)txt('New!',x+136,v+3,'r');else [q.a,q.b].forEach((on,j)=>{if(on)spr('heart',x+126+j*20,v+6)});if(q.fresh)spr('star',x+162,v+6)}
 if(q.fresh||q.up)fresh++
 });
 txt(fresh?'Stars are new, or beat both parents.':'Everything came from its parents.',X,y+213,fresh?'r':'j');
 btn('Family tree',x,y+226,84,27,()=>openTree(r.id),'gold','familyTree');btn('Done',X+1,y+226,84,27,dismiss,'green');
 textBlock('Young mostly take the better trait. Looks can come from either side.',X,y+260,160,'c','center',10)
}
function familiesView(){
 let w=state.tree,y=modalBox(332,'Families'),x=X-85;
 if(!w?.list.length){
 frame(x,y,170,76,'t','n','v');box(x+3,y+4,164,68,'u');for(let i=0;i<12;i++)oval(x+13+i*13,y+66,9,6+i%3*2,'l');spr('familyTree',X,y+34,4);
 textBlock('When a pair has a baby, their family tree starts here. You will see parents, grandparents and what each one passed down.',X,y+92,156,'b');
 textBlock('Pair two grown critters of the same kind to begin.',X,y+156,156,'j');btn('How pairs work',x,y+196,170,30,()=>show('breeding'),'green','heart');btn('Done',x,y+232,170,26,dismiss,'gold');return
 }
 let next=lineSteps[w.paid];
 frame(x,y,170,50,'n','a','t');spr('familyTree',x+22,y+25,2);txt('Longest line',x+102,y+7,'u');txt(w.best+' generations',x+102,y+19,'w');txt(next?'Reach '+next[0]+' for '+next[1]+' coins':'Every line reward earned!',x+102,y+34,'y');
 // Those at home come first, then the longest lines, then the newest.
 let live=new Set(household().map(a=>a.p.tid)),list=w.list.filter(r=>!r.faint).sort((a,b)=>live.has(b.id)-live.has(a.id)||b.gen-a.gen||b.id-a.id),pages=max(1,Math.ceil(list.length/4));treePage%=pages;
 list.slice(treePage*4,treePage*4+4).forEach((r,i)=>{
 let v=y+55+i*39,home=live.has(r.id),n=youngOf(r.id).length;frame(x,v,170,37,r.moonlit?'#dfe6ff':home?'#e1f3bc':'w',r.moonlit?'z':home?'j':'d',home?'m':'g');recordArt(r,x+22,v+18);
 txt(cut(recordName(r),74),x+42,v+6,'j','left');txt('Generation '+(r.gen+1),x+42,v+21,'b','left');txt(n?n+' young':'No young',x+164,v+6,'c','right');txt(home?'At home':'In the wild',x+164,v+21,home?'j':'c','right');
 hit('Tree of '+recordName(r)+' '+r.id,x,v,170,37,()=>openTree(r.id))
 });
 if(pages>1)btn('Page '+(treePage+1)+'/'+pages,x,y+217,84,27,()=>treePage=(treePage+1)%pages,'gold');btn('Done',pages>1?X+1:x,y+217,pages>1?84:170,27,dismiss,'green');
 txt('Tap anyone to see their tree.',X,y+254,'c')
}
// The line under a critter's traits, which opens its tree once it has one.
function familyLink(p,y){
 let s=familyLine(p);txt(s,X,y,'c');if(p.tid==null||!recordOf(p.tid))return;
 rect(round(X-tw(s)/2),y+9,tw(s),1,'d');hit('Family tree',X-85,y-3,170,14,()=>openTree(p.tid))
}
