// Comfort settings: less movement, bolder text, a reading glass, and shapes as well as colours. state.comfort holds the choices.
// Until the player chooses, less movement follows the setting of the phone. A new game keeps them all.
let deviceCalm=null;
const calmOn=()=>state.comfort?.calm??(deviceCalm??=(()=>{try{return !!matchMedia('(prefers-reduced-motion: reduce)').matches}catch{return false}})());
const comfy=k=>k==='calm'?calmOn():!!state.comfort?.[k];
// The moment that held scenery shows: signs that blink are lit, and leaves hang straight.
const HELD=1.3,stillT=()=>calmOn()?HELD:T;
const held=f=>(...a)=>{if(!calmOn())return f(...a);let t=T;T=HELD;try{return f(...a)}finally{T=t}};
// Scenery, weather, plants and party lights. Critters, water care and anything that times itself from a tap keep moving.
scenery=held(scenery);lightWorld=held(lightWorld);weatherOver=held(weatherOver);blownLeaves=held(blownLeaves);plant=held(plant);objectArt=held(objectArt);floorArt=held(floorArt);groundEdges=held(groundEdges);naturalArt=held(naturalArt);
bedWeedArt=held(bedWeedArt);seaPlantArt=held(seaPlantArt);seaScene=held(seaScene);bistortArt=held(bistortArt);lilyPads=held(lilyPads);starTuft=held(starTuft);wetPlant=held(wetPlant);riverScene=held(riverScene);shootArt=held(shootArt);agedArt=held(agedArt);glassMist=held(glassMist);lampGlow=held(lampGlow);
woodland=held(woodland);marsh=held(marsh);orchard=held(orchard);moor=held(moor);shoreline=held(shoreline);riverside=held(riverside);lakeside=held(lakeside);oldwood=held(oldwood);skyOver=held(skyOver);mapLand=held(mapLand);sideSign=held(sideSign);
drift=held(drift);pieceArt=held(pieceArt);roomWindow=held(roomWindow);gardenArt=held(gardenArt);potArt=held(potArt);reserveScene=held(reserveScene);sunbeams=held(sunbeams);tankScape=held(tankScape);celebration=held(celebration);ringMark=held(ringMark);moonDust=held(moonDust);printString=held(printString);
// ---- Bolder text. Each stroke is half a pixel wider, and pale inks are a step darker.
const boldInks={c:'b',B:'b',d:'c',j:'#1d5231',m:'l',z:'n',r:'#b3301f'};
const plainText=txt;
txt=(s,x,y,c='k',align='center',size=1)=>{
 if(!state.comfort?.bold)return plainText(s,x,y,c,align,size);
 let old=rect,ink=boldInks[c]||c;fine(max(2,grain),()=>{rect=(u,v,w,h,q)=>old(u,v,w+.5,h,q);try{plainText(s,x,y,ink,align,size)}finally{rect=old}})
};
// ---- The reading glass. Hold a finger still on a page or a button, and the words around it show twice as big. Lifting the finger presses nothing.
const GLASSWAIT=450;
function glassReady(d=down){return !!d&&!!state.comfort?.glass&&!d.job&&!d.moved&&!watching&&d.drag===''&&(!!panel||!!d.label)&&!(game&&!panel)&&now()-d.at>=GLASSWAIT}
function readingGlass(){
 if(down&&!down.glass&&glassReady()){down.glass=true;down.gx=down.sx;down.gy=down.sy;fx('tap')}
 if(!down?.glass)return;
 let w=min(184,W-4),h=66,sw=(w-6)/2,sh=(h-6)/2,sx=clamp(down.gx-sw/2,0,W-sw),sy=clamp(down.gy-sh/2,0,H-sh),x=round(X-w/2),y=down.gy>h+26?round(down.gy-h-20):round(down.gy+22),g=grain,copy=glassCopy??=document.createElement('canvas');
 copy.width=round(sw*g);copy.height=round(sh*g);let c=copy.getContext('2d');c.drawImage(canvas,round(sx*g),round(sy*g),copy.width,copy.height,0,0,copy.width,copy.height);
 frame(x,y,w,h,'w','c','g');ctx.imageSmoothingEnabled=false;ctx.drawImage(copy,x+3,y+3,w-6,h-6)
}
let glassCopy=null;
// ---- Shapes with colours. A finished row is green, and has a tick on its corner as well.
const DONEROWS=['#e1f3bc','#ddf2ba'],plainFrame=frame;
frame=(x,y,w,h,c,...a)=>{plainFrame(x,y,w,h,c,...a);if(h<50&&DONEROWS.includes(c)&&state.comfort?.shapes)doneMark(x+w-8,y-1)};
function doneMark(x,y){rect(x-1,y,9,8,'k');rect(x,y+1,7,6,'j');for(let [a,b] of [[1,3],[2,4],[3,3],[4,2],[5,1]])rect(x+a,y+b+1,1,1,'w')}
// Over a tile that is about to be filled: a tick if it fits there, a cross if not.
function tileMark(x,y,bad){
 if(!state.comfort?.shapes)return;
 for(let [ink,g] of [['k',3],['w',1]])if(bad){line(x-4,y-4,x+4,y+4,ink,g);line(x+4,y-4,x-4,y+4,ink,g)}else{line(x-5,y,x-2,y+3,ink,g);line(x-2,y+3,x+5,y-4,ink,g)}
}
// ---- The page
const comforts=[['calm','Less movement','Scenery, weather and page changes keep still. Critters still move.'],['bold','Bolder text','Thicker letters in darker colours.'],['glass','Reading glass','Hold a finger on any words to see them twice as big.'],['shapes','Shapes with colours','Ticks and crosses where the game uses green and red.']];
function setComfort(k){(state.comfort??={})[k]=!comfy(k);fx('tap');save()}
function comfortView(){
 let y=modalBox(312,'Comfort'),x=X-85;
 comforts.forEach(([k,name,about],i)=>{
  let v=y+i*58,on=comfy(k);frame(x,v,170,56,'w','d','g');txt(name,x+8,v+7,'j','left');textBlock(about,x+8,v+21,116,'b','left');
  let u=x+130,b=v+15;frame(u,b,34,26,on?'j':'C',on?'n':'B',on?'m':'D',3);let q=on?u+19:u+4;frame(q,b+5,11,15,'w','c','h');if(on){line(u+6,b+12,u+9,b+15,'w',2);line(u+9,b+15,u+14,b+9,'w',2)}
  hit(name+(on?', on':', off'),x,v,170,56,()=>setComfort(k))
 });
 btn('Done',x,y+237,170,30,()=>hasBack()?goBack():dismiss(),'green')
}
const validComfort=s=>s.comfort==null||typeof s.comfort==='object'&&!Array.isArray(s.comfort)&&Object.entries(s.comfort).every(([k,v])=>['calm','bold','glass','shapes'].includes(k)&&typeof v==='boolean');
