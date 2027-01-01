// The rain barrel, and water going down in dishes and ponds.
function waterLevel(t,a,n=now()){return a.w?a.w-1+clamp((a.dry-n)/evap(stats(t),a),0,1):0}
function drinkSome(t,i,n,times=1){let a=t.cells[i];if(a?.w&&waterSource(t,i))a.dry=max(floor(n),a.dry-DRINK*times)}
// Everyone drinks from the first dish or pond with water, about six times a day each.
function waterLasts(t,i,n=now()){
 let a=t.cells[i],each=evap(stats(t),a),sips=t.cells.findIndex((_,j)=>waterSource(t,j))===i?both(t).length*6:0;
 return a.w?(max(0,a.dry-n)+(a.w-1)*each)/(1+sips*DRINK/DAY):0
}
function dishLook(t,a){let f=a.w?waterLevel(t,a):1;return f>TOPUP?'dish':f>.4?'dishHalf':'dishLow'}
function lastsFor(ms){let h=max(1,round(ms/HR));return h<2?'about an hour':h<36?'about '+h+' hours':'about '+(round(h/12)/2+'').replace('.5','½')+' days'}
function evap(c,a){return round(HR*(a.o==='pond'?12:a.g==='coir'&&a.o!=='dish'?48:24)/max(1,1+(c.warm-2)*.22)*(1+(c.ease||0)))}
// Each spell of rain fills the barrel once, even if nobody was there to see it.
function rainFill(n){
 let id=weatherPart(n),was=state.wet;state.wet=id;
 if(!weatherOpen()||was==null||was>=id)return;
 for(let i=id;i>max(was,id-8);i--)if(weatherOf(i)==='rain'){if(state.barrel<capacity()){state.barrel=capacity();if(!panel&&!game&&!watching&&!document.hidden)notify('Rain has filled your barrel!')}return}
}
function rainBarrel(x,y,pours=state.barrel){
 oval(x,y,22,4,'#24152f77');let full=pours/(capacity()||3),big=!!state.bigBarrel,wide=big?20:17,metal=big?['f','h','e']:['B','D','A'],half=j=>wide+round(3.4*sin(Math.PI*j/34));
 // The bigger one has painted staves, brass hoops and a pipe from the roof.
 if(big){rect(x+wide-6,y-52,6,20,'k');rect(x+wide-5,y-52,4,19,'f');rect(x+wide-5,y-52,1,19,'h');rect(x+wide-7,y-40,8,3,'k');rect(x+wide-6,y-39,6,1,'e')}
 // Seen from a little above, so the boards, hoops and base bend down in the middle, like the open top.
 let tall=30,boards=big?['n','t','u','t','t','a','n']:['c','d','e','d','d','c','b'];
 for(let j=0;j<tall;j++){
  let q=half(j*34/tall),hoop=[2,14,26].find(h=>j>=h-1&&j<=h+3),drop=i=>round(4*Math.sqrt(max(0,1-(i/(wide+3))**2)));
  let ink=i=>{
   if(abs(i)>q||j===tall-1)return 'k';
   if(hoop!=null){let m=j-hoop;return m<0||m>2?'k':i>q*.4?metal[2]:m===0&&i>2-q&&i<-q*.1?metal[1]:metal[0]}
   let board=i=>floor((i+q)*7/(2*q+1));return i<q&&board(i+1)!==board(i)?big?'n':'b':boards[board(i)]
  };
  // Neighbours with the same height and colour are drawn together.
  for(let d=-q-1,e;d<=q+1;d=e){for(e=d+1;e<=q+1&&ink(e)===ink(d)&&drop(e)===drop(d);)e++;rect(x+d,y-34+j+drop(d),e-d,1,ink(d))}
 }
 oval(x,y-34,wide+2,5,'k');oval(x,y-34,wide,4,big?'t':'d');oval(x,y-34,wide-2,3,'#2b1a26');
 if(full){let v=y-34+round((1-full)*2);ctx.save();ctx.beginPath();ctx.rect(x-wide+2,y-37,2*wide-3,6);ctx.clip();oval(x,v,wide-2,3,'z');oval(x,v,wide-3,2,'s');rect(x-8+round(sin(T)*3),v-1,9,1,'x');rect(x+3-round(sin(T)*2),v+1,5,1,'q');ctx.restore()}
 rect(x-3,y-12,6,4,'k');rect(x-2,y-11,4,2,'g');rect(x+1,y-9,3,4,'k');rect(x+2,y-8,1,2,'f');if(full&&T%2.4<.5)rect(x+2,y-5+floor(T%2.4*12),1,2,'q')
}
function barrelLesson(){
 let y=modalBox(301,'Your rain barrel'),x=X-85,cost=firstBarrel();
 frame(x,y,170,62,'#dff1fb','s','w');ctx.save();ctx.beginPath();ctx.rect(x+2,y+2,166,57);ctx.clip();keeperArt(X-66,y+60);ctx.restore();rainBarrel(X+59,y+54,3);
 textBlock('Every home needs water, and rain is free! Let\'s get a barrel.',X-47,y+8,84,'b','left',12);
 [['drop','It fills by itself','One free pour every four hours, up to three.'],tank()?.water?['waterTank','Keep a tank clear','Pour some in when the water turns cloudy.']:['soil','Pour it in the tank','Tap soil, a plant, a dish or a pond to water it.'],['water','If you run out','A jug costs 6 coins for 8 pours.']].forEach(([k,a,b],i)=>{
 let v=y+67+i*45;frame(x,v,170,43,'w','d','g');frame(x+4,v+5,28,31,'u','g','w');spr(k,x+18,v+21);txt(a,x+38,v+6,'j','left');textBlock(b,x+38,v+18,128,'b','left',10)
 });
 btn('Buy barrel',x,y+207,170,32,()=>{if(!buyFirstBarrel())return;fx('pour');chime(880);let build=moving(tank());dismiss();if(build)openBasics();notify('Your barrel came with '+state.barrel+' free pours!');save()},'green','drop',cost);
 txt('It stands beside your shop counter.',X,y+247,'c')
}
function barrelView(){
 if(state.noBarrel)return barrelLesson();
 let y=modalBox(276,'Rain barrel'),x=X-85,big=state.bigBarrel,ok=state.slots>1,rich=state.coins>=BARREL;
 frame(x,y,170,58,'#dff1fb','s','w');rainBarrel(X-56,y+51);txt(state.barrel+' of '+capacity(),X+25,y+12,'n','center',2);txt('free pours',X+25,y+34,'b');
 textBlock((big?'Two pours':'One pour')+' every four hours, and full after rain. Use them from My supplies, under Buy.',X,y+66,160,'b');
 frame(x,y+104,170,88,big?'#e8f4c8':'w',big?'j':'d',big?'m':'g');txt('Bigger rain barrel',X,y+111,'j');
 textBlock(big?'Yours holds seven more pours and fills twice as fast.':'Holds seven more pours and fills twice as fast.',X,y+125,156,'b');
 if(big){oval(X,y+168,9,9,'j');spr('tick',X,y+168)}
 else{btn(!ok?'Open bay 2 first':rich?'Buy':'Need '+(BARREL-state.coins)+' more',x+8,y+157,154,27,()=>{if(!ok)return notify('Open bay 2 first');if(buyBarrel()){fx('pour');chime(880);notify('Your bigger barrel is here!');save()}else notify('Save '+(BARREL-state.coins)+' more coins')},ok&&rich?'green':'off','drop',BARREL);hits.at(-1).label='Buy bigger barrel'}
 btn('Back',x,y+203,170,26,()=>hasBack()?goBack():dismiss(),'gold')
}
function quickWater(t,i){
 let a=t.cells[i],need=a.o==='dish'?+(waterLevel(t,a)<=TOPUP):(a.o==='pond'?6:1)-(a.w||0);
 if(need<=0)return;
 if(!left(t,'water'))return show('supplyWater');
 let n=min(need,left(t,'water'));
 for(let j=0;j<n;j++)if(!place(t,'water',i))return;
 fx('pour');dust(...tileDust(i));save()
}
function supplyWater(t){
 let y=modalBox(236,'Get water');
 spr('water',X,y+17,2);txt(state.coins+' coins',X,y+37,'c');
 textBlock('A jug holds 8 pours. Your barrel gathers '+(state.bigBarrel?'two':'one')+' for free every four hours.',X,y+54,154);
 btn('Buy jug and water',X-83,y+99,166,27,()=>{
 if(buy(t,'water')){quickWater(t,focusTile);show('object')}
 },state.coins>=6?'green':'off','',6);
 btn('Rain barrel  '+state.barrel+'/'+capacity(),X-83,y+132,166,27,()=>show('barrel'),'gold','drop');hits.at(-1).label='Rain barrel';
 btn('Back',X-83,y+165,166,25,()=>show('object'),'gold')
}
function buyFirstBarrel(){if(!state.noBarrel)return false;state.coins-=firstBarrel();delete state.noBarrel;state.rain=now();state.barrel=capacity();return true}
function capacity(){return state.noBarrel?0:(reputation()>=3?5:3)+(state.bigBarrel?7:0)}
function buyBarrel(){if(state.bigBarrel||state.noBarrel||state.slots<2||state.coins<BARREL)return false;state.coins-=BARREL;state.bigBarrel=true;return true}
// ---- Where a pour comes from. The barrel is shared by the whole shop and refills for free. A jug is bought, and belongs to one tank.
// state.pour is the player's choice, 'barrel' or 'jug'. Without one it is the barrel. When the chosen one is empty, the other steps in.
const pourPick=()=>state.pour==='jug'?'jug':'barrel';
function pourFrom(t){let jug=t.bag.water||0,free=state.barrel;return !jug&&!free?'':pourPick()==='jug'?jug?'jug':'barrel':free?'barrel':'jug'}
function spendWater(t){let from=pourFrom(t);if(!from)return false;if(from==='jug')t.bag.water--;else state.barrel--;return true}
const twoWaters=t=>(t.bag.water||0)>0&&state.barrel>0;
// Two halves side by side, only while there really is a choice.
function waterPick(t,x,y,w,h=17){
 if(!twoWaters(t))return false;
 let half=floor((w-2)/2),from=pourFrom(t);
 [['barrel','Barrel',state.barrel],['jug','Jug',t.bag.water]].forEach(([id,name,n],i)=>{
  let u=x+i*(w-half),on=from===id,s=name+' '+n;frame(u,y,half,h,on?'j':'p',on?'n':'d',on?'m':'w',2);txt(tw(s)>half-6?name[0]+' '+n:s,u+half/2,y+floor((h-8)/2)+1,on?'w':'b');
  hit('Use the '+(id==='jug'?'jug':'rain barrel'),u,y-3,half,h+6,()=>{state.pour=id;fx('tap');save()})
 });
 return true
}
