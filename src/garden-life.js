// Who hides in the Back Garden, and the two pots by its door.
// A find is at most one a day, saved in state.yard.find until it is taken or let go. It is chosen when the garden is first opened that day.
// It is an ordinary critter with p.yard set, and setFree pays nothing for one, so the garden can never be farmed for coins.
// Pots are state.yard.pots. What grows in them is gift only: it goes in the garden basket, and no shop buys or sells it.
const yardDwellers={lift:['Woodlouse','Snail'],pick:['Woodlouse','Snail'],cut:['Cricket','Ladybird'],rake:['Ladybird','Woodlouse']},POTPLOTS=3,POTTIME=2*DAY,POTS=2,
yardPlaces={lift:'under the log',pick:'among the twigs',cut:'in the long grass',rake:'in the fallen leaves'},
dwellerFacts={
 Woodlouse:'Woodlice shelter in the gaps of a log pile. So do snails and wood mice.',Snail:'Snails tuck themselves into damp gaps between logs and under loose bark.',
 Cricket:'Long grass is a small jungle. Grasshoppers, spiders and beetles all shelter in it.',Ladybird:'Ladybirds sleep through winter in hollow stems and fallen leaves. Leave some for them.'
},
// Icon and name come from furnishings below. A line each: what to know about the real plant.
potPlants={
 moonDaisy:'An oxeye daisy is really many tiny flowers. Even each white petal is a flower of its own.',
 wildBerry:'Wild strawberries send out runners, and new plants grow from them. Mice, slugs and birds eat the fruit.',
 teasel:'Rain collects in cups where the leaves of a teasel meet its stem. Small insects often fall in.',
 foxglove:'A foxglove grows leaves one year and flowers the next. Bumblebees love it, but it is poisonous to people.'
};
Object.assign(furnishings,{
 moonDaisy:['Daisies',0,{green:1,light:1},'Grown in your garden. 1 greenery and 1 light. Butterflies sip from it.'],
 wildBerry:['Wild fruit',0,{green:2},'Wild strawberries from your garden. 2 greenery. Snails and mice love them.'],
 teasel:['Teasel',0,{green:1,cover:1},'Grown in your garden. 1 greenery and 1 cover. Butterflies like it too.'],
 foxglove:['Foxglove',0,{green:2},'Grown in your garden. Adds 2 greenery. Spiders hunt for gnats on it.']
});
for(let k in potPlants){let [name,,,desc]=furnishings[k];stock[k]=[name,0,1,desc]}
{let list=keys(potPlants);materials.push(...list);gathered.push(...list);giftOnly.push(...list);gardenPlants.push(...list);crops.push(...list);aisles.Plants.push(...list)}
Object.assign(diets.Butterfly,{moonDaisy:'Nectar',teasel:'Nectar'});Object.assign(diets.Spider,{foxglove:'Gnats'});Object.assign(diets.Snail,{wildBerry:'Soft fruit'});Object.assign(diets['Field mouse'],{wildBerry:'Wild strawberries'});
art('moonDaisy','..kk.....kk... .kwwk.k.kwwk.. kwwgwwkkwwgwwk kwgfgwkkwgfgwk .kwgwkwkkwgwk. ..kwkwwwkkwk.. ...kkwgwk.jk.. ...jkkwkk.jk.. .kk.jkjk.jkkk. kmmkjkjkjjkmlk .kljkjjjjklljk ..kkljjjljkkk. ....kkkkkk....');
art('wildBerry','...kk....kk... ..kmmkkkkmmk.. .kmlmmkkmmlmk. .kljlmkkmljlk. ..kkljkkjlkk.. .kwkkjjjjkkkk. kwgwkkjjkkmmmk .kwkrkjjkmlljk ..kkrokjjkkjkk ..kroorkkrrk.. ..krrrdkrorrk. ...krdk.krrdk. ....kk...kkk..');
art('teasel','.....kk....... ....kIIk..kk.. ...kIeIek.kIk. ...keIeIkkIek. ...kIeIekkeIk. ...kkeIkk.kkk. ..kk.kjk...jk. .kmmkkjk..kjk. ..kljmjkkkjjk. ...kkjjmmjjk.. .kkk.kjklkk... kmmlkkjkk..... .kkjjjjjkkkk.. ...kklljjllmk. .....kkkkkkk..');
art('foxglove','.....kk..... ....kiIk.... ....kIikk... ...kiIkIik.. ..kiIIkkIk.. ..kIwIkiIIk. ...kkkkIwIk. .kiIkjkkkk.. kiIIkjkiIk.. kIwIkjkIwIk. .kkkkjkkkk.. ..kkkjjkkkk. .kmmljjjmmlk kmlljjjjlljk .kkkjjjjkkk. ....kkkk....');
art('plantPot','kkkkkkkkkkkkk kfeeeedddddck kkkkkkkkkkkkk .kfeedddddck. .kfeedddddck. .kfeddddddck. ..kfeddddck.. ..kkkkkkkkk..');
// ---- Finds. More of the wild corner left alone means a better chance, and winter halves it.
const findChance=()=>(.25+.1*wildFor(1)+meadowLuck()+(isOut('logpile')?LOGLUCK:0))*(seasonOf()===3?.5:1);
function hideCritter(n=now(),rnd=Math.random){
 let g=state.yard,day=yardDay(n);if(!g||practice||g.look===day)return;
 let first=!g.look,rough=g.plots.map((p,i)=>i).filter(i=>yardJob(i)),sure=!g.found&&g.done>0;g.look=day;g.find=null;
 // Once every plot is clear, the flowers in them are somewhere to hide as well.
 let open=toClear()?rough:[...rough,...dugPlots().filter(i=>!bedAt(i)&&i!==crowPlot())];
 // Nobody hides on the first visit, which has plenty to show already. The first find after that is certain.
 if(first||!open.length||!sure&&rnd()>=findChance())return;
 let wild=open.filter(i=>wildPlots.includes(i)),from=wild.length&&rnd()<.6?wild:open,plot=from[floor(rnd()*from.length)],at=yardJob(plot)||'cut',list=yardDwellers[at];
 g.find={plot,at,critter:rollCritter(list[floor(rnd()*list.length)],moonChance())}
}
let foundPet=null,foundFor=null;
function yardFind(){let f=state.yard?.find;if(!f)return null;if(foundFor!==f){foundFor=f;foundPet=makePet(f.critter,now())}return foundPet}
function scoopUp(){
 let g=state.yard,p=yardFind();if(!p||carrierFull())return false;
 let n=now();p.yard=true;p.born=n;g.find=foundFor=foundPet=null;g.found=(g.found||0)+1;bringHome(p,n,'I was found in the garden.');save();return p
}
function leaveBe(){let g=state.yard;if(!g?.find)return false;g.find=null;g.found=(g.found||0)+1;save();return true}
function rustle(){
 let f=state.yard.find;if(!f)return;let [x,y]=plotPoint(f.plot),a=yardArea(),t=T%4,wag=t<1.4?round(sin(T*26)*1.4):0,v=y+3;
 oval(x,v,13,7,'#1d393bcc');oval(x,v+1,10,5,'#24152f');
 if(T%3.4>.18)for(let u of [-3,3]){rect(x+u-1,v-1,2,2,'w');dot(x+u,v,'k')}
 for(let q=0;q<7;q++){let u=x-13+q*4+(q%2?wag:-wag),h=7+q*5%4;line(u,v+7,u+(q<3?-1:q>3?1:0),v+7-h,q%2?'l':'j');dot(u,v+6-h,'m')}
 if(t<1.4)for(let q=0;q<4;q++){let r=t/1.4,u=x+[-12,-4,5,12][q]*(1+r*.4);dot(round(u),round(v-6-sin(r*Math.PI)*9),q%2?'m':'l')}
 let q=1+round(abs(sin(T*4))),z=v-17;rect(x-q,z,2*q+1,1,'g');rect(x,z-q,1,2*q+1,'g');dot(x,z,'w');
 hit('See who is hiding',x-a.pw/2,y-a.ph/2,a.pw,floor(a.ph),()=>seeYard('find'))
}
function yardFindView(){
 let p=yardFind();if(!p)return dismiss();
 let f=state.yard.find,y=modalBox(290,'Look who is here!'),x=X-85,full=carrierFull(),fresh=!state.known.includes(p.kind)||!!p.breed&&!state.sorts?.[idOf(p)];
 frame(x,y,170,78,'#1d393b','j','l');ctx.save();ctx.beginPath();ctx.rect(x+2,y+2,166,74);ctx.clip();
 for(let q=0;q<40;q++){let u=x+3+q*4.2,h=26+q*7%22;line(u,y+76,u+q%5-2,y+76-h,q%3?'a':'j')}
 oval(X,y+66,52,11,'#4c7a3c');petSprite(p,X,y+44+round(sin(T*2)),3,false,{},false);
 for(let q=0;q<34;q++){let u=x+2+q*5,h=6+q*5%9;line(u,y+76,u+q%3-1,y+76-h,q%2?'l':'m')}
 ctx.restore();if(fresh){frame(x+4,y+4,28,15,'r','k','o');txt('New',x+18,y+8,'w')}if(p.moonlit)spr('moon',X+70,y+14,2);
 txt((p.moonlit?'A Moonlit ':'A ').replace(/A $/,'')+(p.moonlit?lowName(kindOf(p)):oneKind(kindOf(p)).replace(/^a/,'A'))+', '+yardPlaces[f.at],X,y+84,p.moonlit?'z':'j');
 txt(p.gender+'  /  '+stage(p)+'  /  '+p.trait,X,y+98,'b');starRow(p,X,y+113);
 frame(x,y+124,170,43,'w','d','h');textBlock(dwellerFacts[p.kind],X,y+130,160,'b');
 txt(full?'Your carrier is full. It will stay today.':'Your carrier has room for it.',X,y+173,full?'r':'c');
 btn(full?'Open the carrier':'Take it in',x,y+187,170,30,()=>{
 if(full)return show('carrier');let q=scoopUp();if(!q)return;revealAt=T-1.5;if(caughtNew||caughtKind||q.moonlit)show('catch');else openCritter(q,1)},'green','carrier');
 btn('Leave it be',x,y+221,170,26,()=>{leaveBe();dismiss();notify('It slips back out of sight')},'gold')
}
// ---- Pots. One stands on each side of the door once there is a little open ground.
const potsOpen=()=>!!state.yard&&(!!state.yard.pots||plotsClear()>=POTPLOTS&&partOpen('pots')),potAge=q=>clamp((now()-q.at)/POTTIME,0,1),potReady=i=>{let q=state.yard?.pots?.[i];return !!q&&potAge(q)>=1};
const potCalls=()=>potSpots().filter(potReady).length;
let potID=0,potPick='moonDaisy';
function potUp(i,k,n=now()){
 let g=state.yard;if(!potsOpen()||!potSpots().includes(i)||!potPlants[k]||g.pots?.[i])return false;
 if(!wildPlots.some(j=>!g.plots[j].n)){notify('Let some of the wild corner grow back first');return false}
 (g.pots??=[null,null])[i]={k,at:floor(n)};fx('leaves');save();return true
}
function liftPot(i){
 let g=state.yard;if(!potReady(i))return false;let k=g.pots[i].k;if(yardHas(k)>=basketMost()){notify('Your basket has enough of those');return false}
 g.pots[i]=null;returnGathered(k);g.grown=(g.grown||0)+1;fanfare('star');save();return k
}
// z is the drawing size: 1 beside the door, 3 on its page.
function potArt(i,x,y,z=1){
 let q=state.yard.pots?.[i],a=q?potAge(q):0,at=(u,v,w,h,c)=>rect(x+u*z,y+v*z,w*z,h*z,c);
 oval(x,y+z,9*z,2*z,'#24152f55');spr('plantPot',x,y-4*z,z);at(-4,-7,9,1,'b');if(!q)return;
 if(a<.34){at(0,-10,1,3,'j');at(-1,-11,1,1,'m');at(1,-11,1,1,'l')}
 else if(a<.7){at(0,-15,1,8,'j');for(let [u,v] of [[-2,-11],[2,-12],[-2,-14],[2,-15],[0,-16]]){at(u-1,v,3,1,'l');at(u,v-1,1,1,'m')}}
 else{let h=sprites[q.k].length;spr(q.k,x,y-(7+floor(h/2)-(a<1?2:0))*z,z);if(a>=1)for(let j=0;j<3;j++){let r=(T*1.1+j/3)%1;if(r<.7)at([-7,7,1][j],-12-round(r*10),1,1,'h')}}
}
function potScene(){
 if(!potsOpen())return;let b=yardArea().top-8;
 for(let i=0;i<POTS;i++){let x=X+(i?29:-29),q=state.yard.pots?.[i];potArt(i,x,b+1);if(!panel&&(potReady(i)||!state.yard.pots&&!i)){let z=b-(q?31:17)-round(abs(sin(T*3))*2);rect(x-2,z,5,1,'g');rect(x,z-2,1,5,'g');dot(x,z,'w')}hit(!q?'Empty pot '+(i+1):potReady(i)?furnishings[q.k][0]+' is ready':furnishings[q.k][0]+' growing',i?X+18:X-44,b-30,26,40,()=>{potID=i;seeYard('pots')})}
}
function pottingView(){
 if(!state.yard)return dismiss();let q=state.yard.pots?.[potID],x=X-85;
 if(q){
 let y=modalBox(257,potReady(potID)?'Ready!':'Growing'),a=potAge(q),left=Math.ceil((POTTIME-(now()-q.at))/HR);
 frame(x,y,170,82,'#8a5a3a','k','d');for(let j=0;j<5;j++)rect(x+2,y+8+j*16,166,1,'#6d4824');rect(x+2,y+66,166,14,'e');rect(x+2,y+66,166,1,'f');
 potArt(potID,X,y+70,3);
 txt(furnishings[q.k][0],X,y+90,'j');box(x+20,y+104,130,8,"k");rect(x+21,y+105,128,6,"p");rect(x+21,y+105,round(128*a),6,"l");rect(x+21,y+105,round(128*a),1,"m");txt(a>=1?'Ready to go in a tank':(q.rich?'With compost: ':'')+(left>24?'About '+Math.ceil(left/24)+' days to go':left>1?'About '+left+' hours to go':'Nearly there'),X,y+118,'c');
 frame(x,y+132,170,45,'w','d','h');textBlock(potPlants[q.k],X,y+138,160,'b');
 if(a>=1)btn('Lift it out',x,y+184,170,29,()=>{let k=liftPot(potID);if(k){dismiss();notify(furnishings[k][0]+' +1. It is in your garden basket')}},'green','basketTrap');
 else if(!q.rich&&heapNow().lots){btn('Add compost',x,y+184,84,29,()=>{if(feedPot(potID))notify('Ready a day sooner')},'green');btn('Done',x+86,y+184,84,29,dismiss,'gold')}else btn('Done',x,y+184,170,29,dismiss);
 return
 }
 let y=modalBox(300,'Pot something up');textBlock('Bring a little of the wild corner to the pots. It takes about 2 days to grow.',X,y+1,166,'c');
 keys(potPlants).forEach((k,i)=>{let u=x+i%2*86,v=y+28+floor(i/2)*49,on=potPick===k;frame(u,v,84,46,on?'m':'w',on?'j':'d',on?'l':'h');spr(k,u+16,v+23);txt(furnishings[k][0],u+31,v+11,'b','left');txt('Have '+yardHas(k),u+31,v+26,'c','left');hit(furnishings[k][0],u,v,84,46,()=>{potPick=k})});
 frame(x,y+129,170,45,'w','d','h');textBlock(potPlants[potPick],X,y+135,160,'b');txt('To use in your tanks, never to sell',X,y+180,'c');
 btn('Pot it up',x,y+193,170,29,()=>{if(potUp(potID,potPick))dismiss()},'green','leaf');btn('Done',x,y+226,170,26,dismiss,'gold')
}
// ---- Help. Two messages, each shown until it is answered once, then never again. A critter comes before the pots, so they never pile up.
// Someone who has already met a critter or used a pot is told nothing.
const yardNotes={find:['Something is rustling. Tap it to see who is there.','Snail'],pots:['The pots by the door are ready. Tap one to grow a plant.','plantPot'],far:['There is an old gate behind the plots. Tap to see what is there.','rakeTool'],beds:['Every plot is ready, and rare seeds have come. Tap to see.','seedPacket'],arrange:['','gem'],useful:['','leaf'],callers:['','leaf'],winter:['','leaf'],free:['','leaf'],grow:['This plot is ready. Tap to choose what grows there.','flower']};
const yardNote=()=>{let g=state.yard;return !g?'':g.find&&!g.found&&!g.told?.find?'find':barePlots().length&&partOpen('grow')&&!g.told?.grow&&!g.grow&&!plotFound?'grow':potsOpen()&&!g.pots&&!g.told?.pots?'pots':farOpen()&&!g.far?'far':bedsOpen()&&!g.beds?'beds':''};
function seeYard(k){if(k==='far')return openFar();if(k==='grow')return openGrow(barePlots()[0]);if(k==='beds')return openRarePlot(bedPlots[0]);(state.yard.told??={})[k]=true;save();if(k==='find'){let p=yardFind();if(p)revealSound(p,true,!state.known.includes(p.kind))}show(k==='find'?'yardfind':'potting')}
function noteStrip(){
 let k=panel?'':yardNote();if(!k)return;
 // Along the bottom, unless whoever is hiding is down there.
 let [s,icon]=yardNotes[k],a=yardArea(),x=X-91,y=k==='find'&&state.yard.find.plot>8?a.top+3:H-101+round(abs(sin(T*3)));
 frame(x,y,182,33,'w','d','h',3);spr(icon,x+16,y+17);textBlock(s,x+31,y+6,134,'b','left');spr('goto',x+172+round(sin(T*4)),y+17);
 hit(s,x,y,182,33,()=>{potID=0;seeYard(k)})
}
function yardHelpView(){
 let y=modalBox(334,'Garden help'),pots=potsOpen(),crows=crowsCome(),beds=bedsOpen(),x=X-85;
 helpRows(y,[['snip','Jobs','Clear plots by hand, then dig them over. See what is there.'],
 ['flower','Growing',partOpen('grow')?'Choose what each dug plot grows, then pick it by hand.':'Dig over a plot. Once the soil settles, you can plant.',!partOpen('grow')],
 ['Snail','Critters','Tap rustling grass. A wild corner brings more visitors.'],
 ['plantPot','Pots',pots?'Grow plants by the door. Each takes about 2 days.':plotsClear()>=POTPLOTS?'Two pots will be put out by the door soon.':'Clear '+POTPLOTS+' plots to use the two pots.',!pots],
 ['crowStand','Crows',crows?'Put out food once a day. They may leave you a find.':plotsClear()>=CROWPLOTS?'Something watched you work. Look again later.':'Clear '+CROWPLOTS+' plots and see who comes to look.',!crows],
 ['seedPacket','Rare plants',beds?'Grow plants that are in trouble, and share their seed.':!looseCount()&&plotsClear()>=BEDPLOTS?'Every plot is ready. The first seeds come soon.':'Clear and dig all nine plots for the first seeds.',!beds]]);
 if(canArrange()){btn('Garden style',x,y+262,84,28,()=>openYardShop(4),'gold');btn('Done',x+86,y+262,84,28,dismiss)}else btn('Done',x,y+262,170,28,dismiss)
}
const potTip=()=>!menuShut('Garden')&&potCalls()?[['A plant in the garden is ready to lift out of its pot. Tap here to go outside.',()=>{openYard();if(!potReady(0)&&!potReady(1))openFar()}]]:[];
function validGardenLife(s){
 const g=s.yard,nat=(x,most=1e6)=>Number.isSafeInteger(x)&&x>=0&&x<=most;if(g==null)return true;
 return validFar(g,nat)&&validLay(g)&&validUse(g,nat)&&validWinter(g,nat)&&(g.look==null||typeof g.look==='string')&&(g.found==null||nat(g.found))&&(g.grown==null||nat(g.grown))&&
 (g.told==null||typeof g.told==='object'&&Object.entries(g.told).every(([k,v])=>Object.hasOwn(yardNotes,k)&&v===true))&&
 (g.find==null||nat(g.find.plot,11)&&Object.hasOwn(yardDwellers,g.find.at)&&!!g.find.critter&&Object.hasOwn(dwellerFacts,g.find.critter.kind)&&validGenes(g.find.critter,true))&&
 (g.pots==null||Array.isArray(g.pots)&&[POTS,POTS+1].includes(g.pots.length)&&g.pots.every(q=>q===null||q&&Object.hasOwn(potPlants,q.k)&&nat(q.at,1e14)&&(q.rich==null||q.rich===true)))
}
