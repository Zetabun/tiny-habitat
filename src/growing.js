// How a garden matures, and its history.
// A bay remembers its own story, including residents who moved out.
const gardenStages=['New','Taking root','Established','Flourishing'],gardenHours=[0,6,24,72];
function gardenStage(t){let h=t.garden?.hours||0;return h>=72?3:h>=24?2:h>=6?1:0}
// A save is refused for any other icon, so historyEvent writes a leaf instead of one that is not here.
const historyIcons=['leaf','heart','brush','gem','grass','food','drop','rock','flower','lamp','book','shellEgg','heater','filterBox','cooler','sun','moonlamp','shrimp','pondSnail','ribbon'];
function historyEvent(t,at,icon,text,key='',gap=0){
 if(camTape)camHear(t,at,icon,text,key);
 let book=t.garden??={hours:0,events:[]},list=book.events;
 if(key&&gap&&list.some(a=>a.key===key&&at-a.at<gap))return;
 list.unshift({at:floor(at),icon:historyIcons.includes(icon)?icon:'leaf',text:text.slice(0,92),key});list.length=min(list.length,48)
}
function validGardenBook(s){
 return s.tanks.every(t=>{
 let a=t.garden;if(a==null)return true;
 return Number.isFinite(a.hours)&&a.hours>=0&&a.hours<=72&&Array.isArray(a.events)&&a.events.length<=48&&
 a.events.every(e=>e&&Number.isSafeInteger(e.at)&&e.at>=0&&typeof e.text==='string'&&e.text.length<=92&&typeof e.key==='string'&&e.key.length<=32&&historyIcons.includes(e.icon))&&
 (a.confident==null||typeof a.confident==='string'&&a.confident.length<40)
 })
}
function growGarden(t,fit,growing,at,end,h){
 if(!fit)return;
 let p=t.pet,a=t.garden??={hours:0,events:[]};
 if(growing&&a.hours<72){
 let old=gardenStage(t);
 a.hours=min(72,a.hours+h);if(abs(a.hours-round(a.hours))<1e-8)a.hours=round(a.hours);
 if(gardenStage(t)>old)historyEvent(t,end,'grass','Reached '+gardenStages[gardenStage(t)]+'. Growth bonus now '+gardenStage(t)*5+'%.')
 }
 if(floor(at/HR)!==floor(end/HR)&&fit.thriving&&!sleepAt(p,end-1)&&a.confident!==dateKey(end)&&p.health>=50&&min(p.food,p.drink)>=25){
 a.confident=dateKey(end);let m=innerLife(p);m.trust=min(100,m.trust+2);
 thought(p,end,'This home suits me. I feel brave enough to explore!','heart',DAY);
 historyEvent(t,end,'heart',p.name+' felt at home with '+fit.score+'% suitability.')
 }
}
