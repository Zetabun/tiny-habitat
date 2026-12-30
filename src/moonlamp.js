// The moonlight lamp: an optional light that only helps the player see at night.
// t.moonlamp is {on} once a tank has one. It never counts as light, warmth or comfort, so it must stay out of stats().
const MOONLAMP=40;
function validLamps(s){return (s.lampSeen==null||s.lampSeen===true)&&s.tanks.every(t=>t.moonlamp==null||!!t.moonlamp&&typeof t.moonlamp==='object'&&typeof t.moonlamp.on==='boolean')}
function lampLit(t,n=now()){return !!t?.moonlamp?.on&&clockPhase(n)==='Night'}
function buyLamp(t){
 if(!t||t.moonlamp)return false;
 if(state.coins<MOONLAMP){notify('Need '+(MOONLAMP-state.coins)+' more coins');return false}
 state.coins-=MOONLAMP;t.moonlamp={on:true};historyEvent(t,now(),'moonlamp','Hung a moonlight lamp.');fx('win');notify(lampLit(t)?'The lamp is on!':'It will come on at 9 pm.');save();return true
}
function switchLamp(t,on){t.moonlamp.on=on;fx('tap');save()}
function openLamp(){state.lampSeen=true;show('moonlamp')}
// One hint, for somebody who is up at night in a tank without a lamp.
function lampHint(t){
 let p=t?.pet;if(!p||state.lampSeen||t.moonlamp||!settledIn()||!profileOf(p.kind).nocturnal||clockPhase()!=='Night'||sleepAt(p,now()))return null;
 return [petName(p)+' is up all night. Tap here to see a lamp that helps you watch.',openLamp]
}
// A soft cone from the lamp to the floor, then a faint ring of light under everyone in the tank.
function lampGlow(t,l,top,w,h){
 let mid=l+w/2;
 ctx.save();ctx.beginPath();ctx.rect(l,top,w,h);ctx.clip();
 alpha(.17,()=>rect(l,top,w,h,'#2f5fd8'));
 for(let [k,a] of [[1,.08],[.72,.09],[.44,.1]])alpha(a+.008*sin(T*.7+k*4),()=>{for(let j=0;j<h;j+=2){let q=round((14+w*.34*Math.sqrt(j/h))*k);rect(mid-q,top+j,2*q,2,'x')}});
 for(let i=0;i<9;i++){let f=(T*(.02+i%3*.006)+i*.21)%1,x=mid+round(sin(i*2.3)*w*.3+sin(T*.4+i)*4),y=top+8+round(f*(h-20));alpha(.55*sin(f*Math.PI),()=>dot(x,y,i%2?'w':'x'))}
 ctx.restore()
}
// Under anyone who is awake. A flier's light falls on the ground below it.
function lampRings(t){if(!lampLit(t)||tool&&!['play','drink','brush','food'].includes(tool))return;for(let v of [t,t.mate&&partnerView(t)])if(v?.pet){let m=motion(v);if(!m.sleep)lampRing(m.x,m.y)}}
function lampRing(x,y){alpha(.16,()=>oval(x,y+6,19,9,'x'));alpha(.17,()=>oval(x,y+6,13,6,'w'))}
function lampArt(t){
 if(!t.moonlamp)return;let y=Y-68-depth()+(signsUp(t)?12:3);
 spr('moonlamp',X,y,1,false,lampLit(t)?{}:{x:'C',w:'D',s:'B',q:'B'});
 if(!tool&&!watching&&!game)hit('Moonlight lamp',X-13,y-11,26,22,openLamp)
}
// A little night scene for the panel, with whoever lives here.
function lampScene(t,x,y,on){
 let who=t.pet||{kind:met('Hedgehog')?'Hedgehog':state.known.find(k=>profileOf(k).nocturnal)||state.known[0]||'Snail'},mid=x+85;
 frame(x,y,170,78,'n','k','a');ctx.save();ctx.beginPath();ctx.rect(x+3,y+3,164,71);ctx.clip();
 rect(x+3,y+3,164,48,'#182c46');for(let i=0;i<8;i++)grove(x+10+i*22,y+53,7,31+i);
 rect(x+3,y+52,164,24,'#4a3540');rect(x+3,y+52,164,2,'#3f7a4c');for(let i=0;i<30;i++)dot(x+6+(i*37)%158,y+57+(i*11)%15,i%2?'#3a2833':'#5f4650');
 spr('log',x+32,y+55);spr('grass',x+137,y+54);
 alpha(on?.18:.5,()=>rect(x+3,y+3,164,71,'#141a40'));
 if(on){lampGlow(t,x+3,y+12,164,62);lampRing(mid,y+58)}
 petSprite(who,mid,y+53,1.5);if(!on)alpha(.45,()=>rect(mid-24,y+36,48,34,'#141a40'));
 rect(x+3,y+3,164,3,'b');spr('moonlamp',mid,y+9,1,false,on?{}:{x:'C',w:'D',s:'B',q:'B'});ctx.restore()
}
function lampView(){
 let t=tank();if(!t)return dismiss();
 let own=t.moonlamp,y=modalBox(own?286:290,'Moonlight lamp'),x=X-85;
 lampScene(t,x,y,!own||own.on);
 textBlock('A soft blue light for '+(t.pet?.name?petName(t.pet)+'\'s tank':bayName().toLowerCase())+', so you can see who is up. It comes on by itself from 9 pm to 6 am.',X,y+86,162,'b');
 frame(x,y+122,170,56,'#e4eefb','s','w');txt('It only helps you see',X,y+128,'n');
 textBlock('Night critters will not mind it. It never changes light, heat or comfort, or makes anyone Moonlit.',X,y+140,158,'b','center',10);
 if(own){
  for(let on of [true,false]){btn(on?'On at night':'Off',on?x:X+1,y+186,84,26,()=>switchLamp(t,on),own.on===on?'green':'gold');hits.at(-1).label='Lamp '+(on?'on':'off')}
  btn('Done',x,y+217,170,24,()=>hasBack()?goBack():dismiss(),'gold');return
 }
 let short=MOONLAMP-state.coins;
 btn(short>0?'Need '+short+' more':'Buy for this tank',x,y+186,170,30,()=>buyLamp(t),short>0?'off':'green','',MOONLAMP);hits.at(-1).label='Buy moonlight lamp';
 btn('Not now',x,y+222,170,26,()=>hasBack()?goBack():dismiss(),'gold')
}
