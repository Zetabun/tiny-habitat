// A critter's traits: rolled when caught, passed to young, checked and shown.
const statOf=(p,i)=>p?.stats?.[i]??5,average=(a,b,i)=>(statOf(a,i)+statOf(b,i))/2;
const lifeSpan=(kind,vitality)=>round(lifeDays[kind]*(.7+.06*vitality));
// Days already lived in the wild count towards the lifespan.
const lifeLeft=(p,n=now())=>p.life==null?Infinity:(p.life-(p.aged||0))*DAY-((p.held??n)-p.born);
const isElder=(p,n)=>lifeLeft(p,n)<=max(3,p.life*.15)*DAY;
const rating=p=>clamp(round([0,1,2,3,4].reduce((n,i)=>n+statOf(p,i),0)/9),1,5);
const any=list=>list[floor(Math.random()*list.length)];
// The whole critter is decided when the trap is set, so reloading cannot change a catch.
function rollCritter(kind,moonlit=MOONLIT,live=false){
 let grown=Math.random()<.45||kind==='Stag beetle',breed=rollBreed(kind,live);
 return {kind,...(breed&&{breed}),gender:any(['Male','Female']),coat:rollColour(),trait:any(keys(traits)),seed:floor(Math.random()*10000),stats:wildStats(),look:rollLook(kind),moonlit:Math.random()<moonlit,grown,aged:grown?6+floor(Math.random()*5):0,gen:0}
}
// Is somebody of this species, at home or in the carrier, still without a partner?
const single=kind=>[...state.tanks.filter(t=>!t.mate).map(t=>t.pet),...state.tanks.flatMap(t=>[...(t.shoal||[]),!t.side?.mate&&t.side?.pet]),...carried()].some(p=>p?.kind===kind&&!isElder(p,now())&&!p.farewell);
// Any trap that can bring one of the four can bring any of its kinds, once the first has been met. Kinds still to be found are likelier.
// Live bait makes those still to be found twice as likely.
function rollBreed(kind,live=false){
 if(!breeds[kind]||!state.known.includes(kind))return 0;
 // The first repeat of any species that has other kinds always brings one of them, so a new player soon learns that they exist.
 // That waits while somebody of the species is single, because only the same kind can pair.
 let w=[single(kind)||breedNames.some(k=>state.sorts?.[k])?45:0,...breeds[kind].map(k=>state.sorts?.[k]?13:live?40:20)],r=Math.random()*w.reduce((a,b)=>a+b),i=0;while(i<3&&r>=w[i])r-=w[i++];return i
}
function makePet(c,n){
 let p={kind:c.kind,name:'',born:n,food:48,drink:80,fun:65,energy:100,health:100,feeds:0,play:0,low:0,good:0,awards:[],next:n+3.5*HR,
 coat:c.coat??rollColour(),stats:[...(c.stats||[5,5,5,5,5])],aged:c.aged||0,gen:c.gen||0,look:c.look?[...c.look]:rollLook(c.kind)};
 for(let k of ['gender','trait','seed','sid'])if(c[k]!=null)p[k]=c[k];
 let fond=!c.breed&&c.seed!=null&&fonds[c.kind]?.[(c.seed>>4)&3];if(fond)p.fond=fond;
 if(c.breed)p.breed=c.breed;if(c.moonlit)p.moonlit=true;if(c.grown)p.grown=true;if(c.lift!=null)p.lift=c.lift;if(c.parents)p.parents=[...c.parents];
 p.life=lifeSpan(p.kind,p.stats[0]);initLife(p);return personality(p)
}
// Residents from before traits existed get them once, with at least two more weeks at home.
function giveStats(p,n){
 if(!p||p.stats)return;
 p.stats=wildStats();p.aged=0;p.gen=0;p.life=max(lifeSpan(p.kind,p.stats[0]),Math.ceil((n-p.born)/DAY)+14)
}
// Young take after their parents: usually the stronger trait, sometimes the weaker, with a small chance to change.
function childOf(a,b){
 let luck=.5+average(a,b,4)*.1,mix=(x,y,own)=>{let r=Math.random();return r<.42?x:r<.84?y:own()};
 return {kind:a.kind,...(a.breed&&{breed:a.breed}),look:childLook(a,b),gender:any(['Male','Female']),coat:mix(a.coat,b.coat,rollColour),trait:mix(a.trait,b.trait,()=>any(keys(traits))),seed:floor(Math.random()*10000),
 stats:statNames.map((_,i)=>{let x=statOf(a,i),y=statOf(b,i),r=Math.random();return clamp((Math.random()<.62?max(x,y):min(x,y))+(r<.28?1:r<.42?-1:0),1,10)}),
 moonlit:Math.random()<moonOdds(a,b,luck),grown:false,aged:0,gen:max(a.gen||0,b.gen||0)+1,parents:[a.name||a.kind,b.name||b.kind],folk:[a.seed,b.seed]}
}
// Chance of Moonlit young with none, one or two Moonlit parents and average luck.
const MOONKIN=[.03,.12,.35];
// A critter nobody named goes by its species, and some of those are longer than a typed name can be.
const NAMEFIT=24;
function validGenes(c,wild=false){
 const nat=x=>Number.isSafeInteger(x)&&x>=0;
 return !!c&&typeof c==='object'&&(!wild||kinds.includes(c.kind)&&['Timid','Curious','Lazy','Playful','Adventurous'].includes(c.trait)&&['Male','Female'].includes(c.gender)&&nat(c.seed)&&nat(c.coat)&&Array.isArray(c.stats))&&
 (c.coat==null||nat(c.coat)&&c.coat<6)&&(c.breed==null||[1,2,3].includes(c.breed)&&!!breeds[c.kind])&&validLook(c.look)&&(c.stats==null||Array.isArray(c.stats)&&c.stats.length===5&&c.stats.every(x=>nat(x)&&x>0&&x<=10))&&
 (c.life==null||nat(c.life)&&c.life>0&&c.life<400)&&['aged','gen','farewell','stays','held','from','raise','learnt','meant','tid','sid'].every(k=>c[k]==null||nat(c[k]))&&
 (c.lift==null||nat(c.lift)&&c.lift<5)&&(c.learnt==null||c.learnt<5)&&(c.raise==null||c.raise<=2*DAY)&&(c.taught==null||typeof c.taught==='string'&&c.taught.length<=NAMEFIT)&&(c.folk==null||Array.isArray(c.folk)&&c.folk.length===2&&c.folk.every(nat))&&['moonlit','grown','fresh','flown','yard'].every(k=>c[k]==null||typeof c[k]==='boolean')&&
 (c.parents==null||Array.isArray(c.parents)&&c.parents.length===2&&c.parents.every(a=>typeof a==='string'&&a.length<=NAMEFIT))&&
 (c.kin==null||Array.isArray(c.kin)&&c.kin.length===2&&c.kin.every(nat))&&(c.pals==null||Array.isArray(c.pals)&&c.pals.length<=4&&c.pals.every(q=>Array.isArray(q)&&q.length===2&&q.every(nat)))
}
function validCritters(s){
 const nat=x=>Number.isSafeInteger(x)&&x>=0,bag=s.wild?.carrier??[],list=s.friends??[];
 if(!Array.isArray(bag)||bag.length>CARRIER||!Array.isArray(list)||list.length>60)return false;
 if(!list.every(f=>validGenes(f)&&kinds.includes(f.kind)&&typeof f.name==='string'&&f.name.length<=NAMEFIT&&nat(f.at)&&nat(f.days)&&(f.gift==null||typeof f.gift==='string')))return false;
 // A resident fits any empty tank once its remembered places are left out.
 const alone=p=>validGenes(p)&&validCore({...s,interior:null,current:0,tanks:[{...newTank(0,LARGE),pet:p.mind?{...p,mind:{...p.mind,places:[]}}:p}]});
 const little=(b,p)=>b==null||!!p&&sameKind(b,p)&&nat(b.raise)&&b.held==null&&alone(b);
 return (s.family==null||s.family===true)&&s.tanks.every(t=>little(t.young,t.pet)&&(!t.young||!t.egg)&&(!t.gone||little(t.gone.young,t.gone.pet))&&(!t.pet||validGenes(t.pet))&&(!t.gone||validGenes(t.gone.pet))&&(!t.gone?.mate||sameKind(t.gone.mate,t.gone.pet)&&alone(t.gone.mate))&&
 validShoal(t.shoal,t.pet,alone)&&(!t.shoal||!!t.water&&!t.egg)&&(!t.gone||validShoal(t.gone.shoal,t.gone.pet,alone))&&validSide(t.side,t.pet,alone,t.water)&&(!t.side||!t.egg&&!(sideBusy(t)&&(t.mate||t.shoal)))&&(!t.gone||validSide(t.gone.side,t.gone.pet,alone,t.water))&&(t.mate==null||!!t.pet&&sameKind(t.mate,t.pet)&&!t.egg&&alone(t.mate))&&(t.court==null||nat(t.court)&&t.court<=COURT)&&(t.restAt==null||nat(t.restAt))&&(t.missed==null||nat(t.missed))&&(t.introduce==null||typeof t.introduce==='boolean')&&(t.closer==null||nat(t.closer))&&
 (t.brood==null||!t.egg&&!t.nursery&&nat(t.brood.ms)&&t.brood.ms<=BROOD&&nat(t.brood.at)&&validGenes(t.brood.child,true)))&&
 bag.every(p=>alone(p)&&nat(p.held))
}
// A resident who went exploring is checked exactly like one at home.
function validGone(s){
 if(!s.tanks.some(t=>t.gone!=null))return true;
 if(!s.tanks.every(t=>t.gone==null||t.gone&&Number.isFinite(t.gone.at)&&t.gone.at>=0&&t.gone.pet&&!t.pet&&!t.egg&&!t.nursery))return false;
 return validCore({...s,tanks:s.tanks.map(t=>t.gone?{...t,pet:t.gone.pet,plan:null}:t)})
}
function starRow(p,x,y){let n=rating(p);for(let i=0;i<5;i++)spr('star',x-18+i*9,y,1,false,i<n?{}:{g:'#cdb894'})}
function traitBars(p,y,gap=15){
 statNames.forEach((name,i)=>{
 let v=y+i*gap,n=statOf(p,i),c=n>=8?'g':n>=5?'l':'q';
 txt(name,X-80,v,'b','left');
 for(let j=0;j<10;j++){rect(X-23+j*8,v,7,8,'b');rect(X-22+j*8,v+1,5,6,j<n?c:'p');if(j<n)rect(X-22+j*8,v+1,5,1,'w')}
 txt(n,X+80,v,'b','right');hit(name,X-84,v-3,168,gap,()=>notify(statHelp[i]))
 })
}
// A gentle sign of age. The player is never told how many days are left.
function lifeLine(p,n=now()){
 let left=lifeLeft(p,n);if(left===Infinity)return '';
 let q=left/(p.life*DAY);return left<=0?'Free to go whenever you like':isElder(p,n)?'An elder, taking life slowly':q>.6?'Young at heart':'In the prime of life'
}
function familyLine(p){
 if(!p.parents)return p.gen?'Generation '+(p.gen+1):p.hatched?'Hatched from a wild egg':'Caught in the wild';
 let s='Young of '+p.parents.join(' and ');return tw(s)<=168?s:'Generation '+(p.gen+1)
}
