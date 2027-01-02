// Winter in the garden: hanging feeders, tracks in the snow, and a shelter somebody sleeps in until spring.
// Nothing here pays coins, runs out, needs a visit, or is lost by being away. Saved in state.yard: feed, track, tracks, den and slept.
// The feeders hang on purpose. Flat bird tables spread illness, so the RSPB no longer sells them. It also asks for seed and peanuts
// to be put away from May to October, so those two rest then and come back by themselves. Sources are in docs/HISTORY.md, Phase 122.
const WINTER=6,
// Food: name, short name, who it brings, whether it rests from May to October, and a line about it.
feedFoods={
 hearts:['Sunflower hearts','Hearts',['Coal tit','Siskin'],true,'Seeds with the shells taken off. Small beaks can eat them quickly.'],
 nuts:['Peanuts','Peanuts',['Nuthatch','Great spotted woodpecker'],true,'Plain ones, never salted. The mesh means that no bird can choke on a whole one.'],
 suet:['Suet balls','Suet',['Long-tailed tit'],false,'Fat keeps a small bird warm. Take the net off first, as feet can get caught in it.'],
 worms:['Mealworms','Worms',['Starling'],false,'Small beetle grubs. Soak dried ones in water before you put them out.']
},feedBirds=Object.fromEntries(keys(feedFoods).flatMap(f=>feedFoods[f][2].map(b=>[b,f]))),
// Who sleeps in which filling, in the order they come, and on which day of winter.
denFills={leaves:['Dry leaves',{leaves:3,twigs:1},['Ladybirds','Queen bumblebee','Hedgehog']],logs:['Old logs',{twigs:3,moss:1},['Smooth newt','Common toad','Common frog']]},DENDAYS=[1,4,9],
denGuests={
 Ladybirds:'Ladybirds crowd together under dead leaves. In spring they fly off to look for greenfly.',
 'Queen bumblebee':'Only young queen bumblebees live through the winter. In spring each one starts her own nest.',
 Hedgehog:'A hedgehog\'s heart slows right down, and its body grows cold. That way its fat can last all winter.',
 'Smooth newt':'Newts leave the pond and spend the winter on land, under logs and stones.',
 'Common toad':'Toads creep under logs and into old burrows. In early spring they walk back to their pond.',
 'Common frog':'Frogs hardly move in the cold. They may wake for a while on a mild day.'
},
// Whose tracks: what to look for, and a true thing about them.
trackKinds={
 Fox:['Four toes and small claw marks, in a neat, narrow shape. The prints run in one straight line.','A fox is easy to follow. It walks in a straight line, as if it knows just where it is going.'],
 Cat:['Four toes and a small, neat pad. There are no claw marks at all.','Cats pull their claws in when they walk, so they never show in a print.'],
 Badger:['Five toes in a row, on a very wide pad. The marks of long claws are well in front.','Badgers doze a lot in winter, but they do not hibernate. Those long claws are for digging.'],
 Rabbit:['Two long marks side by side, with two small ones behind them.','The long marks are its back feet. They land in front of the small front feet at every hop.'],
 'Grey squirrel':['Small prints in groups of four, with thin, sharp toes. They stop at the bottom of a tree.','Squirrels do not hibernate. They come out in the snow to dig up the nuts they hid.'],
 Blackbird:['Thin as twigs. Three toes point forwards, and one points back.','Birds leave light, thin marks like little arrows. A blackbird turns over leaves and snow to find food.']
};
Object.assign(yardPieces,{
 feeders:['Bird feeders',40,1,11,5,55,WINTER,'Hang up one kind of food, and see who it brings.'],
 den:['Winter shelter',35,1,19,8,27,WINTER,'Fill it up, and somebody may sleep there until spring.']
});
pieceIds.push('feeders','den');yardTabs[WINTER]='Winter';movingPieces.push('feeders','den');
Object.assign(callers,Object.fromEntries(keys(feedBirds).map(b=>[b,['feeders']])));
const foodRests=(f,m=monthNow())=>!!feedFoods[f]?.[3]&&m>3&&m<10,feedOn=()=>isOut('feeders')&&state.yard.feed||'',feedOut=()=>{let f=feedOn();return f&&!foodRests(f)?f:''},
feedMet=f=>feedFoods[f][2].filter(b=>state.yard?.seen[b]),comesTo=f=>()=>feedOut()===f&&clockPhase()!=='Night';
Object.assign(yardGuests,{
 'Coal tit':['coalTit',comesTo('hearts'),'Hang up sunflower hearts, from November to April.','The smallest of our tits. It takes one seed after another and hides them in the bark to eat later.','far'],
 Siskin:['siskinBird',comesTo('hearts'),'Hang up sunflower hearts, from November to April.','Siskins live in pine and alder woods. In a hard winter many more of them come to gardens.','far'],
 Nuthatch:['nuthatchBird',comesTo('nuts'),'Hang up peanuts, from November to April.','The only British bird that climbs down a tree head first. It lives close to big old trees.','far'],
 'Great spotted woodpecker':['woodpecker',comesTo('nuts'),'Hang up peanuts, from November to April.','It props itself up on its stiff tail. In early spring it drums on dead wood to say that this is its home.','far'],
 'Long-tailed tit':['longTailTit',comesTo('suet'),'Hang up suet balls, at any time of year.','A whole family comes at once, and soon moves on. Each bird weighs less than ten grams.','far'],
 Starling:['starlingBird',comesTo('worms'),'Hang up mealworms, at any time of year.','Many starlings fly here from colder countries each winter. They copy other birds, and even phones.','far']
});
art('coalTit','...kkkk.... ..knnnnk... .knknnwnk.. kknwwwnwk.. .knnwwnnBk. ..kppwnBBk. ..khppBBwkk ..khpppBBBk ...kpppkkBk ....kkkk.kk ....k.k....');
art('siskinBird','...kkkk.... ..knnnlk... .kmnkmllk.. kkgggmmlk.. .kggggllkk. ..kggmlnlk. ..kwgggnnnk ..kwwngglgk ...kwwwkknk ....kkkk.kk ....k.k....');
art('nuthatchBird','....kkk.. ...kBsk.. ...kssk.. ..kessBk. .kffessBk .kffesssk .khffessk .khhffssk .kwhhsssk ..kwwssk. ..knnnnk. ..kwwssk. ...kknk.. ....kk...');
art('woodpecker','...kkkkk... ..knnnnrk.. kkkwknnrk.. kAAwwwnnk.. .kkknnwnnk. ..kDDwwnnk. ..kDDwwwnnk ..kDDnwwnnk ..kDDDnwwnk ..kDDDwnwnk ...krrnwnnk ...krrrnnk. ....kkrnnk. ......knnk. .......kk..');
art('longTailTit','...kkkk........ ..kwwnnk....... .kwwwwnwk...... kkwkwwnnFk..... .kwwwwnFFnkkkk. ..kwwFFnnwnnnnk ..khFFFnwnkkkk. ...kFFFkkk..... ....kkk........ ....k.k........');
art('starlingBird','...kkkk.... ..knJnnk... .kknkntnk.. kggnJnhnk.. .kkntnnnJk. ..knhnJnntk ..knnnhnnnk ..kntnnnhkk ...knnnkk.. ....kkk.... ....e.e....');
art('wildRabbit','..kk.kk...... .kdFkdFk..... .kdFkdFk..... .kddkddkk.... ..kdddddekk.. .kdkddddeeek. .kdddddeddeek kpddddeeeddkk .kkwwdddeekwk ..kwwddddekwk ..kdddwddekk. ...kdkkkdddk. ...kk...kkkk.');
art('gardenCat','.kk..kk....... .kBkkBk....... .kBABABk...... kBkBBkBk...... kBBGGBBk...kk. .kwwwwkk..kBBk ..kBBBBBk..kBk ..kwBABABk.kAk ..kwwBBBBBkkBk ..kwwBABABkBk. ..kwBBBBBBBk.. ..kwkwkBABk... ..kkkkkkkk....');
art('gardenBadger','.kk........kk. kwwkkkkkkkkwwk kkwAAAwwAAAwkk .kwAAAwwAAAwk. .kwAAAwwAAAwk. .kwAkAwwAkAwk. .kwAAAwwAAAwk. ..kwAAwwAAwk.. ..kwwAwwAwwk.. ...kwwwwwwk... ...kwwkkwwk... ....kkkkkk....');
art('greySquirrel','.....kk..kkk. ....kBk.kCCCk ...kBBBkCCBCk ..kBkBBkCBBCk .kBBBBBkCBBCk .kkwwBBkkCBCk ..kwdkBBkCBk. ..kdfkBBBkCk. ...kwwBBBkCk. ...kwwBBBkBk. ..kwwkBBBBk.. ..kkkkkkkkk..');
art('toadNap','....kkk....... ...kdkkkkk.... ..kkkdddddkk.. .kdddddddcddk. kcdddcdddddddk kkkccddddcdddk .kDDDccddddddk ..kkkDDDkkkddk ..kddk.kkdddkk ...kk...kkkkk.');
art('feedHearts','.....k..... ...kkkkk... ..kllllmk.. ...khghk... ...kghgk... ...khghk... ...kghgk... ..kklkkkk.. ...kgghk... .kkkkkkkkk. .kjlllllmk. ..kkkkkkk..');
art('feedNuts','.....k..... ...kkkkk... ..krrrrok.. ...kfkek... ...kkekk... ...kekfk... ...kkfkk... ...kfkek... ...kkekk... ..krrrrok.. ...kkkkk... ...........');
art('feedSuet','.....k..... ....kkk.... ...kkDkk... ..kkDCDkk.. ..kDhDfDk.. ..kkCDDkk.. ...kkkkk... ..kkDfDkk.. ..kDDChDk.. ..kkDDCkk.. ...kkkkk... ...........');
art('feedWorms','.....k..... ....k.k.... ...k...k... ..k.....k.. .k..f..f.k. .kffkffkfk. kkfefgffekk kssssssssqk .kzsssssqk. ..kkkkkkk.. ........... ...........');
art('snowPrint','....kk.... .kk.kk.kk. kBBkBBkBBk kBBkBBkBBk .kk.kk.kk. ..kBBBBk.. .kBBBBBBk. .kBBBBBBk. ..kkkkkk..');
const feedIcon=f=>'feed'+f[0].toUpperCase()+f.slice(1),
// Prints, drawn straight on to the snow: #, for a mark pressed into it.
printRows=Object.fromEntries(Object.entries({
 Fox:'..#.#.. .##.##. .##.##. #.....# ##...## ##.#.## ..###.. ..###.. .##.##.',
 Cat:'..##.##.. ..##.##.. ##.....## ##.###.## ..#####.. .#######. .##.#.##.',
 Badger:'#..#..#..#..#. #..#..#..#..#. .............. ##.##.##.##.## ##.##.##.##.## .............. ..##########.. .############. .############. ..##########..',
 Rabbit:'.##...##. .##...##. .##...##. .##...##. .##...##. .##...##. ......... ...##.... ...##.... ......... .....##.. .....##..',
 'Grey squirrel':'#.#.#.#.#.# ###.....### ###.....### .##.....##. .##.....##. ........... ..#.#.#.#.. ..###.###.. ...#...#...',
 Blackbird:'....#.... ....#.... #...#...# .#..#..#. ..#.#.#.. ...###... ....#.... ....#.... ....#....'
}).map(([k,s])=>[k,s.split(' ')])),
trackFaces={Fox:'wFox',Cat:'gardenCat',Badger:'gardenBadger',Rabbit:'wildRabbit','Grey squirrel':'greySquirrel',Blackbird:'blackBird'},
denFaces={Ladybirds:'sevenSpot','Queen bumblebee':'bumbleBee',Hedgehog:'Hedgehog','Smooth newt':'Newt','Common toad':'toadNap','Common frog':'Frog'};
function printArt(k,x,y,z=1){let a=printRows[k],w=a[0].length,l=round(x-w*z/2),t=round(y-a.length*z/2);a.forEach((s,j)=>{for(let i=0;i<w;i++)if(s[i]==='#'){rect(l+i*z,t+j*z,z,z,'#86a3bb');if(z>1&&a[j-1]?.[i]!=='#')rect(l+i*z,t+j*z,z,1,'#5f7f9c')}})}
// How each one walks: a step every so many dots, and how far each foot is from the middle.
const gaits={Fox:[13,0],Cat:[11,2],Badger:[14,9],Rabbit:[23,0],'Grey squirrel':[20,0],Blackbird:[12,4]};
// ---- Tracks. New ones may be there each winter day, and they wait until somebody has looked. A kind not solved yet always comes first.
const isCold=()=>seasonOf()===3,solved=()=>state.yard?.tracks||[],trackNow=()=>isCold()&&state.yard?.track||null,toSolve=()=>keys(trackKinds).filter(k=>!solved().includes(k)),
trackDue=()=>isCold()&&canArrange()&&!!state.yard.told?.winter&&(state.yard.track?!state.yard.track.done||state.yard.track.day!==yardDay()&&!!toSolve().length:true);
function layTracks(n=now(),rnd=Math.random){
 let g=state.yard,day=yardDay(n);if(practice||!canArrange()||!g.told?.winter||seasonOf(n)!==3||g.track&&(!g.track.done||g.track.day===day))return;
 let list=toSolve().length?toSolve():keys(trackKinds);g.track={k:list[floor(rnd()*list.length)],day,s:floor(rnd()*997)}
}
let trackNo=[];
function trackChoices(q=trackNow()){let list=keys(trackKinds).filter(k=>k!==q.k),r=rng(q.s+3),a=list.splice(r(list.length),1)[0],b=list[r(list.length)],out=[a,b];out.splice(r(3),0,q.k);return out}
function openTracks(){if(!trackNow())return;trackNo=[];fx('tap');show('track')}
function nameTrack(k){
 let q=trackNow(),g=state.yard;if(!q||q.done||trackNo.includes(k))return false;
 if(k!==q.k){trackNo.push(k);fx('tap');notify('Not quite. Look again');return false}
 let first=!solved().includes(k);q.done=true;if(first){(g.tracks??=[]).push(k);gain('track');fanfare('star')}else fx('win');save();return true
}
// ---- The shelter. It may be filled at any time of year. The first guest comes a day into winter.
const marchOf=n=>{let d=new Date(n);return new Date(d.getFullYear()+(d.getMonth()>1?1:0),2,1).getTime()},decemberOf=n=>{let d=new Date(n);return new Date(d.getFullYear(),11,1).getTime()};
function denTimes(at){
 let end=marchOf(at),from=seasonOf(at)===3?at:decemberOf(at);if(end-from<DENDAYS[0]*DAY){from=decemberOf(end);end=marchOf(from)}return [from,end]
}
function denNow(n=now()){
 let d=state.yard?.den;if(!d)return {stage:'empty',who:[]};let [from,end]=denTimes(d.at),past=(min(n,end)-from)/DAY,who=denFills[d.k][2].filter((k,i)=>past>=DENDAYS[i]);
 return {stage:n<from?'ready':n<end?'asleep':'woke',who}
}
const denAsleep=()=>{let d=denNow();return d.stage==='asleep'&&d.who.length>0},denFresh=()=>{let d=denNow();return isOut('den')&&(d.stage==='woke'||d.who.length>(state.yard.den?.seen||0))};
let denShown=null;
function fillDen(k){
 let g=state.yard,need=denFills[k]?.[1];if(!need||!isOut('den')||g.den||keys(need).some(t=>yardHas(t)<need[t]))return false;
 for(let t in need)g.basket[t]-=need[t];g.den={k,at:floor(now())};denShown=denNow();fx('leaves');save();return true
}
// Looking is what ends the story, so nobody leaves unseen.
function openDen(){
 let g=state.yard,d=denNow(),k=g.den?.k,fresh=d.who.filter(a=>!(g.slept||[]).includes(a));denShown={...d,k};
 if(fresh.length){(g.slept??=[]).push(...fresh);for(let a of fresh)gain('sleeper');fanfare('star')}else fx('tap');
 if(d.stage==='woke')delete g.den;else if(g.den)g.den.seen=d.who.length;if(k)save();show('den')
}
// ---- Drawing.
function snowAt(x,y,w,h,r){oval(x+1,y+2,w,h,'#bcd2de');oval(x,y,w,h,'#e6f1f5');oval(x-round(w*.25),y-1,max(1,round(w*.5)),max(1,h-2),'w');if(r&&!r(3))dot(x+r(w),y+r(h),'#cfe3ec')}
// Snow over the lawn and part of the path, with the prints going up it.
function paintTracks(){
 let q=trackNow();if(!q||arranging?.far)return;let r=rng(307),top=farTop(),deep=farBase()-top;
 for(let i=0;i<W/8;i++)snowAt(r(W),top+4+r(deep-4),5+r(11),2+r(3),r);for(let u=0;u<W;u+=13)oval(u,top-3,9,3,'#e6f1f5');
 for(let v=.24;v<.66;v+=.035)snowAt(pathX(v)+r(5)-2,farY(v),15+r(5),max(4,round(deep*.03)),r);
 let [gap,off]=gaits[q.k],ink='#5f7f9c',i=0,y0=farY(.63),y1=farY(.3);gap=max(7,round(gap*.62));
 for(let y=y0;y>y1;y-=gap,i++){let x=round(pathX((y-top)/deep))+(i%2?1:-1)*round(off*.5);y=round(y);
 if(q.k==='Rabbit'||q.k==='Grey squirrel'){let w=q.k==='Rabbit'?1:2;rect(x-w-1,y-4,2,4,ink);rect(x+w,y-4,2,4,ink);if(w<2){dot(x-1,y+2,ink);dot(x+1,y+4,ink)}else{dot(x-1,y+2,ink);dot(x+1,y+2,ink)}}
 else if(q.k==='Blackbird'){rect(x,y-2,1,5,ink);dot(x-1,y-1,ink);dot(x+1,y-1,ink);dot(x-2,y-2,ink);dot(x+2,y-2,ink)}
 else{let b=q.k==='Badger'?2:1;rect(x-b,y,2*b+1,2,ink);rect(x-b,y-2,1,1,ink);rect(x+b,y-2,1,1,ink);if(b>1){dot(x,y-2,ink);dot(x-b,y-4,ink);dot(x+b,y-4,ink)}else dot(x,y-3,ink)}}
}
function trackScene(){
 let q=trackNow();if(!q)return;let y0=farY(.3),y1=farY(.6),x=round(pathX(.45)),y=farY(.45);
 if(!q.done&&!panel){let u=x+13,v=y+round(sin(T*3));box(u-9,v-9,18,18,'k');box(u-8,v-8,16,16,'x');spr('snowPrint',u,v)}
 hit('Tracks in the snow',x-15,y0,38,y1-y0,openTracks)
}
function feederArt(f,x,y){
 if(!f){line(x,y-5,x,y-3,'k');rect(x-3,y-3,7,2,'B');rect(x-3,y+5,7,2,'B');rect(x-3,y-1,1,6,'C');rect(x+3,y-1,1,6,'C');return}spr(feedIcon(f),x,y)
}
function winterArt(k,x,y,r){
 if(k==='feeders'){rect(x-1,y-52,3,53,'k');rect(x,y-52,1,53,'B');rect(x-11,y-50,23,3,'k');rect(x-10,y-49,21,1,'C');for(let u of [-11,10]){rect(x+u,y-53,2,4,'k')}oval(x,y-54,2,2,'k');dot(x,y-54,'D');rect(x-4,y-1,9,2,'k')}
 if(k==='den'){
 rect(x-18,y-3,37,4,'k');for(let j=0;j<19;j++){let w=18-max(0,j-6)*.95;rect(round(x-w),y-3-j,round(2*w),1,'k');rect(round(x-w)+1,y-3-j,round(2*w)-2,1,j%5===4?'b':j%2?'d':'c')}
 for(let q=0;q<26;q++){let j=r(17),w=16-max(0,j-6)*.95;rect(round(x-w+r(round(2*w)-3)),y-4-j,3,1,['e','f','b'][r(3)])}
 rect(x-13,y-24,27,4,'k');rect(x-12,y-23,25,2,isCold()?'w':'l');rect(x-16,y-21,33,3,'k');rect(x-15,y-20,31,1,isCold()?'#e6f1f5':'j')}
}
function winterMoves(k,x,y){
 let still=calmOn(),glint=v=>{if(!panel){let b=still?0:round(abs(sin(T*3))*2);rect(x-2,v-b,5,1,'g');rect(x,v-2-b,1,5,'g');dot(x,v-b,'w')}};
 if(k==='feeders'){let q=still?0:round(sin(T*(weatherAt()==='wind'?3:1.1))*(weatherAt()==='wind'?1.4:.6)),f=feedOut();feederArt(f,x-10+q,y-41);feederArt(f,x+11-q,y-41);if(!feedOn())glint(y-62)}
 if(k==='den'){let d=denNow(),n=d.stage==='asleep'?d.who.length:0,full=!!state.yard?.den,leaf=state.yard?.den?.k!=='logs';oval(x,y-7,8,6,'k');rect(x-8,y-7,17,7,'k');
 if(full){for(let i=0,r=rng(19);i<24;i++){let u=r(13)-6,v=r(9);rect(x+u-1,y-2-v*(1-abs(u)/12),3,1,leaf?['e','f','d','c'][r(4)]:['c','d','l','b'][r(4)])}if(!leaf)for(let u of [-4,3]){oval(x+u,y-3,3,2,'d');oval(x+u,y-3,1,1,'f')}}
 if(n&&!still)for(let i=0;i<2;i++){let f=(T*.25+i/2)%1;alpha(sin(f*Math.PI),()=>txt('z',x+9+round(f*6)+i*3,y-14-round(f*13),'w'))}if(denFresh()||!full&&!isCold()&&!state.yard.slept)glint(y-34)}
}
// Where a bird is on the feeders just now.
function feedSpot(k,x,y,t){
 let side=x<34?1:x>W-34?-1:floor(t/5)%2?1:-1,u=x+(side>0?11:-10),peck=!calmOn()&&sin(t*2.6)>.2&&floor(t*6)%2;
 if(k==='Nuthatch')return [u+side*6,y-42+(peck?1:0),side<0,false];
 if(k==='Great spotted woodpecker')return [u+side*8,y-40+(peck?1:0),side<0,false];
 if(k==='Long-tailed tit'){for(let [a,b,f] of [[-side*21+4,-3,side>0],[0,-16,side<0]])spr('longTailTit',u+a,y-41+b-(!calmOn()&&sin(t*3+a)>.9?2:0),1,f);return [u+side*9,y-38,side<0,false]}
 return [u+side*9,y-38-(peck?1:0),side<0,false]
}
function useWinter(k){if(k==='den')openDen();else{fx('tap');show('feeders')}}
// ---- Pages.
const coldScene=(x,y,h,ink='#a9cfe0')=>{frame(x,y,170,h,ink,'j','w');ctx.save();ctx.beginPath();ctx.rect(x+2,y+2,166,h-4);ctx.clip()};
function feedersView(){
 if(!isOut('feeders'))return dismiss();
 let y=modalBox(327,'Bird feeders'),x=X-85,on=feedOn(),rests=on&&foodRests(on),cold=isCold();
 coldScene(x,y,84,clockPhase()==='Night'?'#2b3a70':'#a9cfe0');for(let i=0;i<9;i++)grove(x+8+i*20,y+69,11,i+4,cold?['#7c8f92','#a3b5b9','#c6d5d9','#e9f1f3','#ffffff']:['n','a','j','l','m']);rect(x+2,y+70,166,14,cold?'#e6f1f5':'#5a9440');rect(X-2,y+12,5,64,'k');rect(X-1,y+12,2,63,'B');rect(X-1,y+12,1,63,'C');rect(X-46,y+10,93,6,'k');rect(X-45,y+11,91,3,'B');rect(X-45,y+11,91,1,'C');oval(X,y+9,4,4,'k');oval(X,y+9,3,3,'D');
 for(let m of [-1,1]){let u=X+m*40;if(on&&!rests)spr(feedIcon(on),u,y+34,3);else{rect(u-1,y+15,2,7,'k');rect(u-8,y+21,17,5,'B');rect(u-8,y+46,17,5,'B');rect(u-7,y+26,2,20,'C');rect(u+6,y+26,2,20,'C')}}
 if(on&&!rests&&clockPhase()!=='Night')feedMet(on).forEach((b,i)=>{let m=i?-1:1;spr(yardGuests[b][0],X+m*16,y+38-(!calmOn()&&sin(T*3+i*2)>.85?2:0),2,m<0)});ctx.restore();
 keys(feedFoods).forEach((f,i)=>{let [name,short]=feedFoods[f],u=x+i*43,rest=foodRests(f),sel=on===f;frame(u,y+89,41,46,sel?'y':rest?'p':'w',sel?'j':'d',sel?'m':'h');alpha(rest?.45:1,()=>spr(feedIcon(f),u+20,y+106));txt(short,u+21,y+120,rest?'c':'b');hit(name,u,y+89,41,46,()=>{if(rest)return notify('Put away until November');if(!sel){state.yard.feed=f;fx('leaves');save()}})});
 let birds=on?feedFoods[on][2]:[],met=on?feedMet(on):[],left=birds.length-met.length;
 txt(!on?'Choose what to hang up':feedFoods[on][0]+(rests?' (put away)':''),X,y+142,'j');
 frame(x,y+155,170,46,'w','d','h');textBlock(!on?'Each food brings different birds. Change it as often as you like. It never runs out.':rests?'Seed and peanuts rest from May to October, to keep finches well. Suet and worms can stay out.':feedFoods[on][4],X,y+161,162,'b');
 txt(!on?'':rests?'It goes back up by itself in November.':left?(met.length?'One more bird to meet':birds.length>1?'Two birds to meet':'One bird to meet')+'. Look by day.':birds.length>1?'You have met both of its birds':'You have met its bird',X,y+207,left?'c':'j');
 textBlock('Wash real feeders every week. Flat tables can spread illness.',X,y+219,166,'c');
 btn('Done',x,y+246,170,26,dismiss)
}
function trackView(){
 let q=trackNow();if(!q)return dismiss();let y=modalBox(q.done?252:317,q.done?'It was a '+q.k.toLowerCase()+'!':'Who was here?'),x=X-85,[look,fact]=trackKinds[q.k],[gap,off]=gaits[q.k];
 coldScene(x,y,90,'#e6f1f5');for(let i=0,r=rng(q.s);i<26;i++)rect(x+r(168),y+r(88),3+r(5),1,r(2)?'w':'#cfe3ec');printArt(q.k,x+47,y+46,q.k==='Badger'?5:6);rect(x+92,y+2,1,88,'#cfe3ec');
 if(q.done)spr(trackFaces[q.k],x+131,y+47,3);else for(let v=84,i=0;v>-4;v-=gap,i++)printArt(q.k,x+131+(i%2?1:-1)*off,y+v,1);ctx.restore();
 frame(x,y+96,170,47,'w','d','h');textBlock(q.done?fact:look,X,y+102,160,'b');
 if(q.done){txt(toSolve().length?'Tracks solved: '+solved().length+' of '+keys(trackKinds).length:'You know them all',X,y+153,'j');btn('All tracks',x,y+169,84,28,()=>show('tracks'),'gold');return btn('Done',x+86,y+169,84,28,dismiss)}
 trackChoices(q).forEach((k,i)=>btn(k,x,y+149+i*29,170,27,()=>nameTrack(k),trackNo.includes(k)?'off':'gold'));btn('Look again later',x,y+238,170,24,dismiss,'dark')
}
function tracksView(){
 let y=modalBox(318,'Tracks'),x=X-85,done=solved();textBlock('New tracks may be there on any winter day. They wait until you have looked.',X,y,166,'c');
 keys(trackKinds).forEach((k,i)=>{let u=x+i%2*86,v=y+26+floor(i/2)*67,on=done.includes(k);frame(u,v,84,64,on?'#e6f1f5':'p','d','w');if(on){printArt(k,u+27,v+27,k==='Badger'?2:3);spr(trackFaces[k],u+63,v+28,1)}else txt('?',u+42,v+22,'c','center',2);txt(on?k:'Not solved yet',u+42,v+51,on?'j':'c')});
 btn('Done',x,y+236,170,27,()=>hasBack()?goBack():dismiss())
}
function denSleeper(k,x,y){
 let b=calmOn()?0:round(sin(T*1.1+x)*.6);if(k==='Ladybirds'){for(let [u,v] of [[-15,4],[1,7],[-7,-4],[13,-1],[4,-8],[-1,-15]])spr('sevenSpot',x+u,y+v,1,u>0);return}
 if(['Hedgehog','Newt','Frog'].includes(denFaces[k]))petSprite({kind:denFaces[k]},x,y+b,2,false,{},true);else spr(denFaces[k],x,y+b,2)
}
function denView(){
 if(!isOut('den')||!denShown)return dismiss();
 let s=denShown,g=state.yard,y=modalBox(s.stage==='empty'?320:281,'Winter shelter'),x=X-85,who=s.who,k=s.k||g.den?.k,woke=s.stage==='woke',leaf=k!=='logs';
 coldScene(x,y,88,isCold()?'#5a6a8a':'#8fc4dc');rect(x+2,y+66,166,22,isCold()?'#e6f1f5':'#5a9440');
 // The front is taken off, for a look inside.
 rect(X-77,y+14,154,64,'k');rect(X-76,y+15,152,62,'b');for(let j=0;j<4;j++)rect(X-76,y+27+j*13,152,1,'k');rect(X-82,y+6,164,10,'k');rect(X-81,y+7,162,8,isCold()?'w':'j');rect(X-81,y+12,162,3,isCold()?'#bcd2de':'a');
 if(k&&!woke){let r=rng(29);if(!leaf)for(let j=0;j<2;j++)for(let i=0;i<9-j;i++){let u=X-65+i*16+j*8,v=y+70-j*11;oval(u,v,8,6,'k');oval(u,v,7,5,'c');oval(u,v,5,3,'e');oval(u,v,2,1,'c')}for(let i=0;i<(leaf?280:80);i++){let u=r(148)-74,v=r(leaf?27:12);rect(X+u,y+75-v,4,2,leaf?['e','f','d','c','H'][r(5)]:['j','l','a','d'][r(4)])}
 who.forEach((a,i)=>{let u=X+[0,-50,50][i],v=y+(leaf?52:44);oval(u,v+10,24,8,leaf?'d':'a');denSleeper(a,u,v);if(!calmOn()){let f=(T*.22+i/3)%1;alpha(sin(f*Math.PI),()=>txt('z',u+13+round(f*5),v-19-round(f*10),'w'))}});
 for(let i=0;i<(leaf?60:20);i++)rect(X+r(146)-73,y+62+r(12),4,2,leaf?['e','f','d','H'][r(4)]:['j','l'][r(2)])}
 if(woke){for(let i=0,r=rng(8);i<22;i++)rect(X-72+r(140),y+72+r(4),4,1,leaf?'d':'l');who.forEach((a,i)=>spr(a==='Common toad'?'gardenToad':denFaces[a],X+[0,-50,50][i],y+62-(calmOn()?0:round(abs(sin(T*4+i))*3)),2,i===2))}ctx.restore();
 let last=who.at(-1),n=who.length,[head,say]=s.stage==='empty'?['Nothing inside yet','Fill it with one or the other. Each one suits different sleepers, and they stay until spring.']:
 s.stage==='ready'?[denFills[k][0]+' inside','Snug and dry. Once winter begins in December, somebody may move in.']:woke?[n?'They have woken up!':'Empty again',(n>1?'All '+(n>2?'three':'two')+' slept':'It slept')+' safely until spring, and went off into the garden. You can fill it again for next winter.']:
 n?[n>1?n+' asleep in here':last+(last==='Ladybirds'?' are':' is')+' asleep',denGuests[who[floor(T/8)%n]]]:['Nobody just yet','It is ready. It can take a day or so for somebody to find it.'];
 txt(head,X,y+95,'j');frame(x,y+108,170,48,'w','d','h');textBlock(say,X,y+114,160,'b');
 let met=(g.slept||[]).length,all=keys(denGuests).length;
 if(s.stage==='empty'){
 keys(denFills).forEach((f,i)=>{let [name,need]=denFills[f],u=x+i*86,ok=keys(need).every(t=>yardHas(t)>=need[t]),past=denFills[f][2].filter(a=>(g.slept||[]).includes(a)).length;frame(u,y+161,84,44,ok?'w':'p','d','h');keys(need).forEach((t,j)=>txt(thingNames[t]+' '+min(yardHas(t),99)+'/'+need[t],u+42,y+166+j*12,yardHas(t)>=need[t]?'j':'r'));txt('Met '+past+' of 3',u+42,y+191,'c');
 btn(name,u,y+208,84,27,()=>{fillDen(f)||notify('Gather more in the garden first')},ok?'green':'off')});
 return btn('Done',x,y+240,170,25,dismiss,'gold')
 }
 txt(n&&!woke?'Please do not wake them':s.stage==='ready'?'It can wait as long as you like':'',X,y+164,'c');txt('Winter sleepers met: '+met+' of '+all,X,y+178,'j');
 btn('Done',x,y+196,170,30,dismiss)
}
// ---- Shown once, on a visit to the far end in the colder half of the year, or when the Winter page of the garden shop is opened.
const winterNew=()=>canArrange()&&!designNew()&&!usefulNew()&&!state.yard.told?.winter,winterTime=()=>{let m=monthNow();return m>7||m<4};
function newWinterView(){
 let y=modalBox(326,'Winter in the garden'),x=X-85;coldScene(x,y,62,'#a9cfe0');rect(x+2,y+48,166,14,'#e6f1f5');for(let i=0;i<9;i++)grove(x+8+i*20,y+47,9,i+4,['#7c8f92','#a3b5b9','#c6d5d9','#e9f1f3','#ffffff']);rect(x+2,y+49,166,13,'#e6f1f5');
 winterArt('feeders',x+36,y+58,rng(3));feederArt('hearts',x+26,y+17);feederArt('suet',x+47,y+17);spr('coalTit',x+57,y+20,1,true);winterArt('den',x+132,y+58,rng(3));winterMoves('den',x+132,y+58);for(let i=0;i<4;i++)printArt('Blackbird',x+78+i%2*9,y+57-i*5,1);ctx.restore();
 helpRows(y+66,[['feedHearts','Bird feeders','Hang up a food and see who comes. New birds to meet.'],['snowPrint','Tracks in the snow','Somebody walked here in the night. Work out who it was.'],['leaves','Winter shelter','Fill it up. Somebody may sleep in it until spring.'],['heart','No hurry','None of it runs out, and it all waits for you.']]);
 btn('See the winter pieces',x,y+244,170,28,()=>openYardShop(WINTER),'green')
}
function validWinter(g,nat){
 let list=(a,o)=>a==null||Array.isArray(a)&&new Set(a).size===a.length&&a.every(k=>Object.hasOwn(o,k)),q=g.track,d=g.den;
 return (g.feed==null||Object.hasOwn(feedFoods,g.feed))&&list(g.tracks,trackKinds)&&list(g.slept,denGuests)&&
 (q==null||typeof q==='object'&&Object.hasOwn(trackKinds,q.k)&&typeof q.day==='string'&&q.day.length<20&&nat(q.s,999)&&(q.done==null||q.done===true))&&
 (d==null||typeof d==='object'&&Object.hasOwn(denFills,d.k)&&nat(d.at,1e14)&&(d.seen==null||nat(d.seen,3)))
}
