// Visitor stories, told in chapters.
// ---- Visitor stories. Every regular has four chapters. They tell the next one after you help them, and the third needs a favour first.
// shopData().yarn holds n (chapters heard), r (which reply was picked for each), at (visits when the last was told) and ok (favours done).
const YARNAT=[2,3,5,7];
const bestTank=f=>state.tanks.reduce((n,t)=>max(n,f(t,stats(t))),0);
const yarns=[
 {title:'A book of small things',gift:'poppybook',
 favour:['Find eight species','Now I need more of them to meet. Could you find eight species?',8,()=>state.known.length],
 now:['Page two is going well, thank you!',"I met a beetle today and didn't even run.",'The woodlice are staying in my book.','People are reading about woodlice!'],
 parts:[
 ['Page one',"I've written about birds for years. Now I want to write a book about the little ones at our feet. There's just one problem. I can't get past page one!",['Start with one small one','Start with a question'],["Just one? Yes! I'll begin with a woodlouse under a stone.","Who lives under this stone? Ooh, I'd read on for that!"]],
 ['A secret','Chapter one is done! Can I tell you a secret? I used to be scared of anything with more than four legs. Writing about them is how I got brave.',['That is very brave','I was nervous too'],["Thank you. I've never told anybody that.","Really? Then there's hope for everyone!"]],
 ['The publisher','Eight species! I filled three notebooks. The publisher likes my book, but says nobody wants to read about woodlice. They want rabbits.',['Keep the woodlice','Put them both in'],["You're right. No woodlice, no book!",'A rabbit and a woodlouse, friends at last. I love it!']],
 ['The first copy',r=>"It's printed! Listen to how it begins. "+(r[0]?'Who lives under this stone?':'One small woodlouse was having a very big day.')+' The very first copy is for you.',["I'll keep it on show",'Will you sign it?'],['Then everyone will see it. I might cry.','I already have. Look inside the cover!']]
 ]},
 {title:'The forgotten corner',gift:'idristub',
 favour:['Grow 8 greenery in one tank','Show me how thick it could get. Could you grow 8 greenery in one tank?',8,()=>bestTank((t,c)=>c.green)],
 now:['I start on the rubble tomorrow.','The bees have found my corner.','Friday is coming. Wish me luck!','My corner is buzzing. Do come and see!'],
 parts:[
 ['A patch of rubble',"There's a corner of the park that everyone forgot. It's all rubble and crisp packets. I walk past every day and think, that could be a garden.",['Start with wildflowers','Start with a hedge'],["Wildflowers it is. They don't mind poor soil at all.",'A hedge! Shelter first, then everything else follows.']],
 ['First shoots','I cleared it all by hand, and the first shoots are up! A neighbour says it looks messy. I said, wait until the bees hear about it.',['Messy is good','Put up a little sign'],['Just what I said! Tidy gardens are quiet gardens.',"Clever. I'll write, please excuse the wildlife."]],
 ['The mower','Your tank gave me plenty of ideas. But the council sent a mower! I stood in front of it with a flowerpot. I have until Friday to prove the corner matters.',['Invite the neighbours','Count the wildlife'],["Tea and cake in the tall grass. They'll love it.",'Good thinking. Nobody argues with a list.']],
 ['Open day',r=>(r[2]?'We counted 31 species in one afternoon':'Sixty people came for tea in the tall grass')+', and the council gave in. The corner is safe! I planted this tub with its very own seeds. It is yours.',["I'll look after it",'What is the corner called?'],['I know you will. Think of me when you water it.',()=>shopData().name+' Patch, after your shop. Who else?']]
 ]},
 {title:'One empty wall',gift:'minaart',
 favour:['Photograph three species','I need fresh faces. Could you take photos of three different species?',3,()=>Object.values(state.log||{}).filter(e=>e.pics?.length).length],
 now:['I bought ten new canvases.','Snail number ten is drying.','The big one is nearly finished.','They want me back next year!'],
 parts:[
 ['One empty wall',"The gallery in town has offered me a wall. A whole wall! I said yes straight away, and I haven't slept since. What if nobody looks at it?",['Paint what you love',"I'll come and look"],["Then it'll be tiny faces, all the way across.","You would? Then there'll be one person at least."]],
 ['Something serious',"I've painted the same snail nine times. A tutor once told me to stop painting creatures and do something serious. I still hear it when I pick up a brush.",['Snails are serious','Paint the tenth'],["Ha! I'm writing that on my studio wall.",'You are right. The tenth might be the one.']],
 ['Colour','Your photos are all over my studio! I stopped trying to be serious, and the colours came back. Now I must choose the big one for the middle.',['The shy one','The bold one'],['Half hidden behind a leaf. People will have to lean in.','Looking straight at you. Perfect.']],
 ['Opening night',r=>'There was a queue down the street! '+(r[2]?'Everyone smiled back at the bold one.':'Everyone leaned in to find the shy one.')+' My old tutor stayed for an hour. I painted this for your shop.',['Is that who I think it is?',"It's beautiful"],['The first critter you ever found. I had to.','So is your shop. I only copied it down.']]
 ]},
 {title:'The quiet desk',gift:'classart',
 favour:['Raise a critter to adult',"Sam's newest note asks, what happens when they grow up? Could you raise a critter to adult?",1,()=>+(state.awards.includes('Growing up')||state.tanks.some(t=>residents(t).some(p=>p.name&&p.grown)))],
 now:['We talked about snails all morning.','Another note today. Two pages long!','Sam has joined the school choir.','Sam is already planning the next trip.'],
 parts:[
 ['The quiet desk',"There's a child in my class called Sam who hasn't said one word since September. But Sam draws, all day long. Yesterday it was a snail.",['Talk about snails','Give Sam some time'],["No questions, just snails. I'll try it tomorrow.",'You are right. Nobody likes to be rushed. Least of all a snail.']],
 ['A note','I found a note on my desk in tiny writing. It said, do snails sleep? I wrote back, yes, and some can sleep for years! Now I get a note every day.',['Keep writing back','Ask Sam something'],["I will. I'm learning a great deal, actually.",'I asked what snails dream about. Sam wrote, lettuce.']],
 ['The big question','I told the class about your grown-up critter. Somebody at the back asked how long it took. Everyone turned round. It was Sam! Out loud!',['What did you do?','What did Sam say next?'],['I answered as if it happened every day. Then I cried in the cupboard.','That it should have a party. So we held one.']],
 ['The class picture','The whole class made this for your shop. Sam stood up and told us about every single creature. It took forty minutes. Nobody wanted it to stop.',['Tell Sam thank you','Sam can visit any time'],["Sam says you're welcome. Out loud, of course.","Careful. There's already a list of questions."]]
 ]},
 {title:'Forty years of flowers',gift:'adawreath',
 favour:['Grow 3 flowers in one tank',"I'd like to show Wren your flowers. Could you grow three in one tank?",3,()=>bestTank((t,c)=>c.flower)],
 now:['My knees send their regards.','Wren wants to know every flower.','We are nearly out of moss again.','Ada and Wren. It has a ring to it.'],
 parts:[
 ['Forty years',"I've sold flowers on the corner for forty years. My knees say it's time to stop. My heart says don't be silly. What do you do when they disagree?",['Listen to your heart','Give your knees a chair'],['It has always been the louder of the two.','A chair behind the counter! Why did I never think of that?']],
 ['The sign in the window','I put a closing sign in the window, just to see how it felt. My grandchild Wren walked in and took it straight down again. Not a word!',['Wren sounds wise','Does Wren like flowers?'],["Stubborn, I'd call it. Wren gets that from me.",'Wren knows every name, even the Latin ones.']],
 ['The first wreath','Wren saw your tank and went very quiet, then made a wreath. The first one ever! It was wonky and full of moss, and it sold in an hour.',['Let Wren make more','Wonky is lovely'],["There are eleven on the counter. I can't find the till.","That's what the customer said! Wonky, but alive."]],
 ['A new sign',r=>"There's a new sign over the door. It says Ada and Wren. I'll carry on"+(r[0]?' from my chair':'')+', and Wren helps every Saturday. We made this for you together.',["It's perfect",'Which bits are by Wren?'],["It's wonky. That's how you know it's ours.",'The wonky bits. They are the best ones.']]
 ]},
 {title:'The pond that went away',gift:'theoboat',
 favour:['Home a pond critter','I want to see how they live. Could you give a frog, newt, toad or axolotl a home?',1,()=>+state.tanks.some(t=>residents(t).some(p=>['Frog','Newt','Toad','Axolotl',...fishKinds].includes(p.kind)))],
 now:['My spade and I are ready.','The puddle is still there!','No frogs yet. I can wait.','Four frogs now. I can hardly sleep!'],
 parts:[
 ['The dry pond',"When I was small, the village pond was full of frogs. I could hear them from my bed. It dried up years ago, and now it's so quiet. I want it back.",['Start digging','Ask the village'],["I've got a spade and two good arms. Saturday, then.","I'll knock on doors. Somebody must remember the frogs."]],
 ['Clay and rain',"We dug for three weekends and lined it with clay. Then it rained all night. This morning there's a puddle! A proper one, with the sky in it.",['Let it fill slowly','Go and splash in it'],["Rainwater's best anyway. Ponds like to take their time.",'I already have. My socks are still wet.']],
 ['No frogs yet','Your pond critter taught me plenty. Mine has reeds and beetles now, but no frogs. Should I bring some in from another pond?',['Wait for them','Make them a damp path'],["They'll come when it's ready. Moving them can spread illness.",'Logs and long grass, all the way to the wood. Clever!']],
 ['The sound','Last night I opened my window, and there it was. One frog. Then another! I sat and listened until two in the morning. This boat is from the old pond.',['What a lovely sound','Was the boat yours?'],['The best sound in the world. Come and hear it.','I sailed it when I was six. It is ready for a new captain.']]
 ]}
];
function yarnBook(){return shopData().yarn??={n:shopData().regulars.map(()=>0),r:shopData().regulars.map(()=>[]),at:shopData().regulars.map(()=>0),ok:[]}}
const yarnCount=id=>state.street?.yarn?.n[id]||0;
const favourDone=id=>!!state.street?.yarn?.ok.includes(id);
function yarnReady(id){
 if(practice||id<0||id>=facesMet())return false;
 let n=yarnCount(id),v=state.street?.regulars[id]||0;
 return n<4&&v>=YARNAT[n]&&v>(state.street.yarn?.at[id]||0)&&(n!==2||favourDone(id))
}
const yarnsReady=()=>[...locals.keys()].filter(yarnReady);
// Once a favour is done it stays done, even if the plants are moved later.
function checkFavours(){
 if(practice||!state.street?.yarn)return;let y=state.street.yarn;
 y.n.forEach((n,id)=>{
 if(n!==2||y.ok.includes(id)||yarns[id].favour[3]()<yarns[id].favour[2])return;
 y.ok.push(id);if(!watching&&!game&&!document.hidden){notify(locals[id][0]+' will love this!');fanfare('treasure')}
 })
}
const openFavour=()=>practice?-1:[...locals.keys()].find(id=>yarnCount(id)===2&&!favourDone(id))??-1;
const yarnHello=id=>practice?'':yarns[id].now[yarnCount(id)-1]||'';
// What stands between the player and the next chapter, in words.
function yarnWait(id){
 let n=yarnCount(id),v=shopData().regulars[id],q=yarns[id].favour,name=locals[id][0];
 if(n===2&&!favourDone(id))return q[0];
 let more=max(YARNAT[n]-v,yarnBook().at[id]+1-v);return 'Help '+name+(more>1?' '+more+' more times':n||v?' once more':' once')
}
let yarnID=0,yarnPart=0;
function openYarn(id,part=yarnCount(id)){if(part>3||part>yarnCount(id)||part===yarnCount(id)&&!yarnReady(id))return;yarnID=id;yarnPart=part;show('yarn')}
function openRegular(id){yarnID=id;show('regular')}
function yarnReply(i){
 let y=yarnBook(),id=yarnID;if(yarnPart!==y.n[id]||!yarnReady(id))return;
 y.n[id]++;y.r[id].push(i);y.at[id]=shopData().regulars[id];
 fx(y.n[id]===4?'win':'tap');chime(y.n[id]===4?1046:784);checkFavours();laterFace();save()
}
const yarnText=(v,r)=>typeof v==='function'?v(r):v;
function yarnView(){
 let id=yarnID,y0=yarnBook(),q=yarns[id],part=q.parts[yarnPart],heard=y0.n[id]>yarnPart,r=y0.r[id],name=locals[id][0];
 let y=modalBox(345,name),x=X-85;
 yarnScene(id,yarnPart,x,y,heard);
 txt('Chapter '+(yarnPart+1)+'   '+part[0],X,y+77,'j');
 let v=y+91+11*textBlock(yarnText(part[1],r),X,y+91,164,'b');
 if(!heard){part[2].forEach((s,i)=>btn(s,x,y+236+i*31,170,28,()=>yarnReply(i)));return v}
 let i=r[yarnPart]||0,say=yarnText(part[3][i],r),lines=wrap(say,156).length;
 v+=6;txt('You said:  '+part[2][i],X,v,'c');v+=12;frame(x,v,170,9+lines*11,'#dff1fb','s','w');textBlock(say,X,v+5,156,'n');v+=13+lines*11;
 let close=()=>hasBack()?goBack():dismiss();
 if(yarnPart===1){
 let ok=favourDone(id),n=wrap(q.favour[1],136).length;frame(x,v,170,9+n*11,ok?'#e8f4c8':'y',ok?'j':'f','w');spr(ok?'tick':'heart',x+13,v+4+n*5);textBlock(q.favour[1],x+26,v+5,138,'b','left');v+=9+n*11
 }
 if(yarnPart===3){
 let g=giftPieces[q.gift];frame(x,v,170,46,'#e8f4c8','j','w');furnishArt({k:q.gift,x:0,y:g[4]?0:-1},x+30,g[4]?v+42:v+23,true);txt(g[0],x+111,v+9,'j');textBlock(onShow(q.gift)?'On show in your shop':g[6],x+111,v+21,108,'b','center',10);v+=46;
 btn(onShow(q.gift)?'See it':'Place it',x,y+276,83,26,()=>placeMoon(q.gift),'gold');btn('Lovely!',X+2,y+276,83,26,close);return v
 }
 btn(yarnPart===1&&!favourDone(id)?"I'll do my best":'See you soon',x,y+276,170,26,close);return v
}
function regularView(){
 let id=yarnID,q=yarns[id],y=modalBox(323,locals[id][0]),x=X-85,n=yarnCount(id),v=shopData().regulars[id],ready=yarnReady(id);
 frame(x,y,170,58,'w','d','h');ctx.save();ctx.beginPath();ctx.rect(x+2,y+2,166,53);ctx.clip();customerArt(id,x+25,y+bust(id),0,1);ctx.restore();
 txt(locals[id][1],X+20,y+8,'j');txt(v===1?'Helped once':v?'Helped '+v+' times':'Not met yet',X+20,y+22,'b');for(let i=0;i<4;i++)spr('heart',X+2+i*12,y+43,1,false,i<n?{}:{r:'C',o:'D',i:'D',b:'B'});
 txt(q.title,X,y+66,'c');
 q.parts.forEach(([s],i)=>{
 let a=y+79+i*38,done=i<n,now=i===n,open=now&&ready;
 frame(x,a,170,35,open?'y':done?'w':'D',open?'j':done?'d':'B',open?'m':done?'h':'C');
 spr(done?'tick':open?'heart':'lock',x+14,a+17);
 if(done||open){txt(s,x+28,a+8,open?'j':'b','left');txt(done?'Tap to hear it again':'Tap to listen',x+28,a+20,'c','left');hit(s,x,a,170,35,()=>openYarn(id,i));if(open)callMark(x+158,a-3,'New')}
 else{txt('Chapter '+(i+1),x+28,a+8,'A','left');if(i===2&&now&&!favourDone(id)&&!practice)txt(min(q.favour[2],q.favour[3]())+'/'+q.favour[2],x+162,a+8,'r','right');txt(practice?'Not told in practice':now?yarnWait(id):'After chapter '+i,x+28,a+20,'A','left')}
 });
 let done=n===4;if(done)btn(onShow(q.gift)?'See the gift':'Place the gift',x,y+237,170,20,()=>placeMoon(q.gift),'green');
 btn('Back',x,y+(done?260:246),170,done?20:26,()=>hasBack()?goBack():show('regulars'),'gold')
}
// ---- The picture above each chapter. It moves on with the story.
function kid(x,y,hair,top,up=0,sad=false){
 let b=sin(T*2+x)>.4?1:0,v=y-22+b;
 rect(x-3,y-6,3,6,'k');rect(x+1,y-6,3,6,'k');box(x-6,v+10,13,10,'k',2);box(x-5,v+11,11,8,top,2);
 if(up){let q=sin(T*6)>0?1:0;rect(x+6,v+3-q,3,10,'k');rect(x+6,v+5-q,2,7,top);rect(x+6,v+1-q,3,4,'p')}
 box(x-7,v-2,15,14,'k',4);box(x-6,v-1,13,12,'p',4);box(x-7,v-4,15,7,'k',3);box(x-6,v-3,13,5,hair,3);rect(x-6,v+1,2,4,hair);rect(x+5,v+1,2,4,hair);
 if(blinking(x&7)){rect(x-3,v+6,2,1,'k');rect(x+2,v+6,2,1,'k')}else{rect(x-3,v+4,2,3,'k');rect(x+2,v+4,2,3,'k')}
 dot(x-4,v+8,'i');dot(x+4,v+8,'i');if(sad)rect(x-1,v+9,3,1,'c');else{rect(x-1,v+9,3,1,'b');dot(x-2,v+8,'b');dot(x+2,v+8,'b')}
}
function yarnScene(id,n,x,y,heard){
 let w=170,h=71,g=y+66,r=x+w;
 frame(x,y,w,h,'x','b','e');ctx.save();ctx.beginPath();ctx.rect(x+3,y+3,w-6,h-7);ctx.clip();
 if(id>5){newScene(id,n,x,y);if(id===8&&n===1)rect(x,g-3,w,12,'#1f4a4c');customerArt(id,x+29,g+1,0,1);ctx.restore();return}
 const wall=(a,b,f)=>{rect(x,y,w,h,a);for(let i=0;i<w;i+=14)rect(x+i,y,1,h,b);rect(x,g-6,w,14,f);rect(x,g-7,w,1,'b')},paperStack=(u,v,k,c)=>{for(let i=0;i<k;i++){rect(u-9+i%2,v-2-i*2,18,2,i%3?'w':'D');rect(u-9+i%2,v-1-i*2,18,1,c)}};
 if(id===0){
 wall('#8a5a3c','#7a4d34','d');frame(x+62,y+8,34,28,'q','k','e');rect(x+65,y+25,28,7,'l');for(let i=0;i<28;i++)rect(x+65+i,y+25-round(3*sin(i/9)),1,4,'l');oval(x+87,y+15,2,2,'g');rect(x+78,y+10,2,22,'e');
 rect(x+92,g-20,66,4,'k');rect(x+93,g-19,64,2,'e');rect(x+96,g-16,4,16,'c');rect(x+150,g-16,4,16,'c');
 if(n<3){paperStack(x+108,g-20,[1,4,9][n],'C');rect(x+126,g-28,3,8,'k');rect(x+123,g-24,9,4,'k');rect(x+124,g-23,7,3,'z');line(x+128,g-26,x+133,g-36,'w');line(x+129,g-26,x+134,g-35,'D')}
 if(n===0)for(let i=0;i<4;i++){let a=[140,148,158,144][i],b=[0,3,1,4][i];oval(x+a,g-1-b,4,3,'k');oval(x+a,g-2-b,3,2,'w')}
 if(n===1){let q=sin(T*1.3)*4;spr('Woodlouse',x+146+q,g-26,1,cos(T*1.3)<0)}
 if(n===2){frame(x+134,g-46,24,22,'w','C','h');for(let i=0;i<4;i++)rect(x+138,g-42+i*4,i===3?9:16,1,'C');line(x+138,g-38,x+153,g-30,'r',2);spr('Woodlouse',x+138,g-6)}
 if(n===3){for(let i=0;i<5;i++){let u=x+99+[0,2,-1,1,0][i],v=g-25-i*5;rect(u-1,v-1,24,6,'k');rect(u,v,22,4,['j','r','t','f','#8d79b8'][i]);rect(u+17,v+1,5,2,'w');rect(u,v,17,1,['l','o','v','g','#b5a3dd'][i])}frame(x+130,g-42,20,23,'j','k','l');rect(x+132,g-40,2,19,'n');spr('Woodlouse',x+142,g-30);for(let i=0;i<3;i++)if(sin(T*3+i*2)>.2)rect(x+128+i*12,g-46+i%2*4,2,2,'g')}
 }else if(id===1){
 rect(x,y,w,h,'q');rect(x,y+20,w,h,'x');oval(x+150,y+12,6,6,'g');hills(x,y+38,w,40,5,17,3,'l','m');
 for(let i=0;i<w;i+=9){rect(x+i,y+30,6,22,'k');rect(x+i+1,y+31,4,21,'e');rect(x+i+1,y+31,1,21,'f')}rect(x,y+36,w,2,'d');rect(x,y+46,w,2,'d');
 rect(x,g-14,w,24,n?'c':'B');rect(x,g-14,w,1,n?'d':'C');
 if(n===0)for(let i=0;i<13;i++){let u=x+46+i*9+i%3*2,v=g-9+i*5%10,q=8+i%3*2;box(u,v,q,7,'k',1);rect(u+1,v+1,q-2,5,i%4===1?'e':i%3?'A':'C');rect(u+1,v+1,q-3,2,i%4===1?'f':i%3?'C':'D')}
 if(n===0){box(x+118,g-18,9,7,'r',1);rect(x+119,g-16,7,2,'g')}
 if(n>1){rect(x+44,g-12,w,20,'j');for(let i=0;i<34;i++){let u=x+44+i*4,b=round(sin(T*1.3+i)*.6);rect(u+b,g-16-i*7%5,1,8,i%2?'j':'l');rect(u+1,g-13-i*5%4,1,6,'n')}}let k=[0,12,16,28][n],rr=rng(7);for(let i=0;i<k;i++){let u=x+46+rr(120),v=g-9+rr(12),s=n===1?4:7+rr(6),b=round(sin(T*1.4+i)*.8);rect(u,v-s,1,s,'n');leaf(u,v-floor(s/2),i%2?1:-1,n===1?3:5,'j','l');if(n>1&&i%2===0)bloom(u+b,v-s-1,['r','w','g','I','i'][i%5])}
 if(n===2){let u=x+128+sin(T*8)*.6,v=g-4;box(u-13,v-13,28,12,'k',3);box(u-12,v-12,26,10,'r',3);rect(u-9,v-10,12,2,'o');oval(u-8,v-1,4,4,'k');oval(u+9,v-1,4,4,'k');oval(u-8,v-1,1,1,'C');oval(u+9,v-1,1,1,'C');line(u+13,v-11,u+22,v-26,'k',2);for(let i=0;i<3;i++)alpha(.5-i*.12,()=>oval(u-14-i*5-T*4%4,v-15-i*4,2+i,2,'D'))}
 if(n===3){kid(x+92,g+1,'b','s',1);kid(x+124,g+2,'f','r');for(let i=0;i<9;i++){let u=x+60+i*12;line(u,y+7+i%2,u+12,y+8-i%2,'c');for(let j=0;j<5;j++)rect(u+2+j,y+9+j,7-j*2>0?7-j*2:1,1,['r','g','s','l'][i%4])}}
 if(n)for(let i=0;i<n;i++){let u=x+80+i*26+sin(T*1.7+i)*13,v=y+36+sin(T*3+i*2)*6;rect(u,v,3,2,'g');dot(u+1,v,'k');rect(u,v-1-(sin(T*30)>0?1:0),2,1,'w')}
 }else if(id===2){
 wall('#d9d3c4','#cfc8b6','e');
 if(n<3){
 line(x+118,y+10,x+106,g,'c',2);line(x+126,y+10,x+138,g,'c',2);frame(x+98,y+12,48,34,'h','b','w');
 if(n===1){spr('Snail',x+122,y+29,1,false,Object.fromEntries(keys(P).filter(c=>!'kwDh'.includes(c)).map(c=>[c,'C'])))}
 if(n===2){rect(x+101,y+16,42,24,'q');rect(x+101,y+32,42,9,'l');spr('Frog',x+120,y+28);bloom(x+136,y+34,'r');bloom(x+107,y+35,'w')}
 for(let i=0;i<(n?6:2);i++){let u=x+64+i%2*13,v=y+10+floor(i/2)*15;frame(u,v,11,12,'w','C','w',1);if(n===2)spr(['Snail','Ladybird','Newt','Frog','Cricket','Woodlouse'][i],u+5,v+6,.5);else if(n===1)oval(u+5,v+6,3,2,'C')}
 for(let i=0;i<5;i++)oval(x+66+i*9,g-1+i%2*2,3,1,n===2?['r','g','s','l','I'][i]:n?'C':'D')
 }else{
 frame(x+92,y+9,42,32,'x','f','g');rect(x+96,y+13,34,14,'q');rect(x+96,y+27,34,10,'l');spr(state.known[0]||'Snail',x+113,y+27);for(let [u,k] of [[62,'Ladybird'],[142,'Newt']]){frame(x+u,y+14,23,21,'h','c','e');spr(k,x+u+11,y+24)}
 for(let i of [73,113,153])alpha(.13,()=>{for(let j=0;j<44;j++)rect(x+i-4-j*.4,y+3+j,9+j*.8,1,'g')});kid(x+84,g+2,'c','v');kid(x+140,g+1,'A','E',1)
 }
 }else if(id===3){
 wall('#cfe0c4','#c2d6b6','e');frame(x+60,y+7,100,32,'a','d','n');
 if(n===0)for(let i=0;i<3;i++)rect(x+68,y+14+i*7,30-i*6,1,'D');
 if(n>0){oval(x+140,y+22,8,7,'D');oval(x+140,y+22,6,5,'a');oval(x+140,y+22,3,3,'D');rect(x+126,y+27,22,2,'D');line(x+127,y+27,x+124,y+20,'D')}
 if(n===1){txt('Zz',x+110,y+12,'D');frame(x+70,y+13,30,20,'w','C','h');for(let i=0;i<4;i++)rect(x+74,y+17+i*4,i===3?10:20,1,'z')}
 if(n===2){txt('?',x+92,y+13,'w','center',2);txt('?',x+112,y+17,'g')}
 if(n===3)for(let i=0;i<4;i++){frame(x+65+i*15,y+15,14,14,'w',['r','s','g','l'][i],'w',1);spr(['Frog','Snail','Ladybird','Newt'][i],x+72+i*15,y+22,.5)}
 const desk=(u,v)=>{rect(u-13,v-12,27,5,'k');rect(u-12,v-11,25,3,'f');rect(u-11,v-7,3,8,'c');rect(u+9,v-7,3,8,'c')};
 if(n<2){kid(x+78,g-4,'f','r');kid(x+106,g-4,'k','s');desk(x+78,g);desk(x+106,g);kid(x+142,g-(n?2:-5),'c','m',0,!n);desk(x+142,g+1);if(n){rect(x+137,g-13,9,3,'w')}else rect(x+135,g-11,14,2,'w')}
 else{kid(x+142,g+1,'c','m',1);kid(x+82,g,'f','r',n===3?1:0);kid(x+110,g+1,'k','s',n===3?1:0)}
 }else if(id===4){
 wall('#e8d7c0','#dcc8ae','d');frame(x+58,y+5,104,15,'n','k','j');txt(n===3?'Ada and Wren':"Ada's Flowers",x+110,y+9,n===3?'g':'h');
 rect(x+58,g-17,104,4,'k');rect(x+59,g-16,102,2,'e');
 let k=[3,2,5,6][n];for(let i=0;i<6;i++){let u=x+68+i*17;box(u-5,g-27,11,10,'k',1);box(u-4,g-26,9,8,i%2?'B':'t',1);if(i<k)for(let j=0;j<3;j++){let b=round(sin(T*1.2+i+j)*.7);line(u-3+j*3,g-27,u-4+j*4+b,g-33-j%2*3,'j');bloom(u-4+j*4+b,g-34-j%2*3,['r','w','I','g','i','o'][(i+j)%6])}}
 if(yarnBook().r[4][0]===1&&(n===3||n===0&&heard))furnishArt({k:'armchair',x:0,y:0},x+80,g+3)
 if(n===1&&!heard){frame(x+94,y+24,44,14,'w','r','w');txt('Closing',x+116,y+27,'r')}
 if(n===2){let a=x+110,b=g-6;for(let i=0;i<14;i++){let q=i*.449;oval(a+cos(q)*9+(i===3?2:0),b+sin(q)*8,2,2,i%3?'j':'l')}bloom(a-6,b+5,'r');bloom(a+7,b-4,'w')}
 if(n){kid(x+(n===1?148:136),g+3,'d','I',n>1?1:0)}
 }else{
 rect(x,y,w,h,n===3?'z':'q');if(n===3){oval(x+142,y+13,6,6,'w');oval(x+145,y+11,5,5,'z');for(let i=0;i<9;i++)if(sin(T*2+i)>-.6)dot(x+50+i*13,y+7+i*7%14,'w')}else{oval(x+80,y+11,12,4,'w');oval(x+90,y+13,12,4,'w')}
 hills(x,y+34,w,40,6,19,1,n===3?'a':'l',n===3?'n':'m');rect(x,y+42,w,40,n===3?'n':n?'j':'f');
 if(n===3){frame(x+60,y+22,20,17,'d','k','e');for(let j=0;j<7;j++)rect(x+58+j,y+22-j,24-j*2,1,'c');rect(x+67,y+27,6,6,'g')}
 let u=x+112,v=g-8;oval(u,v,46,12,n===3?'k':'c');oval(u,v+1,43,10,n?'d':'#c99a63');
 if(n===0){for(let [a,b,c,d] of [[-30,-2,-12,4],[-12,4,4,-3],[4,-3,22,5],[-6,1,-14,-6],[22,5,34,-1],[8,-2,12,8]])line(u+a,v+b,u+c,v+d,'c');line(x+150,g-34,x+146,g-8,'e',2);box(x+142,g-12,8,9,'k');box(x+143,g-11,6,7,'C')}
 else{let a=[0,17,38,43][n],b=[0,4,8,10][n];oval(u,v+1,a,b,n===3?'t':'s');oval(u-3,v,round(a*.75),max(1,b-3),n===3?'v':'q');for(let i=0;i<2;i++)alpha(.6,()=>oval(u-10+i*20,v+1,2+floor((T*3+i*4)%8),1,'w'))}
 if(n>1)for(let i=0;i<7;i++){let q=u-40+i*4+(i>3?52:0),b=round(sin(T+i));line(q,v+4,q+b,v-15-i%3*4,'j');rect(q+b-1,v-20-i%3*4,3,6,'c')}
 if(n===1)for(let i=0;i<8;i++){let f=(T*1.6+i*.31)%1;line(x+60+i*14,y+f*56,x+58+i*14,y+f*56+4,'x')}
 if(n===3){spr('Frog',u-14,v-4);spr('Frog',u+20,v+1,1,true);for(let j=0;j<2;j++){let f=(T*.5+j*.5)%1;alpha(1-f,()=>txt('Ribbit',u+[-14,18][j],v-20-f*8+j*3,'w'))}}
 }
 let tall=id===1||id===3||id===4;customerArt(id,x+29,g+(tall?1:4),0,1);ctx.restore()
}
// ---- The gifts. They are laid out like shopPieces, never bought or sold, and count towards cosy hearts.
function giftArt(k,x,y,dir=1){
 if(k==='toadpail'||k==='hogdoor'||k==='oldradio')return newGift(k,x,y,dir);
 const bob=round(sin(T*1.3)*.7);
 if(k==='poppybook'){legs(x,y,6,9);rect(x-7,y-12,15,3,'k');rect(x-6,y-12,13,2,'e');rect(x-1,y-20,3,9,'c');for(let d of [-1,1]){let l=d<0?x-9:x+1;box(l-1,y-30,11,14,'k',1);box(l,y-29,9,12,'w',1);rect(l,y-18,9,1,'D')}rect(x,y-29,1,12,'C');spr('Woodlouse',x-5*dir,y-24,.5);for(let i=0;i<4;i++)rect(x+(dir>0?3:-7),y-26+i*2,i===3?3:6,1,'C');rect(x+4,y-17,2,6,'r')}
 else if(k==='idristub'){frame(x-17,y-13,34,12,'d','b','e');for(let i=0;i<4;i++)rect(x-13+i*8,y-9,1,7,'c');rect(x-17,y-6,34,2,'B');for(let i=0;i<13;i++)leaf(x-15+i*2.5,y-13-i%3*3,i%2?1:-1,7,'j','l');['r','w','I','g','r','w','i'].forEach((c,i)=>{let u=x-14+i*5+round(sin(T+i)*.7),v=y-20-(i%3)*4;line(x-14+i*5,y-13,u,v,'j');bloom(u,v,c)});let u=x+sin(T*1.5)*12,v=y-33+sin(T*2.6)*3;rect(u,v,3,2,'g');dot(u+1,v,'k');rect(u,v-1-(sin(T*28)>0?1:0),2,1,'w')}
 else if(k==='minaart'){frame(x-17,y-15,34,30,'f','c','g');rect(x-13,y-11,26,12,'q');rect(x-13,y+1,26,9,'l');oval(x+8,y-7,2,2,'g');spr(state.known[0]||'Snail',x,y);rect(x+6,y+8,6,1,'k')}
 else if(k==='classart'){rect(x-25,y-15,51,31,'k');rect(x-24,y-14,49,29,'x');rect(x-24,y+4,49,11,'m');for(let i=0;i<12;i++)rect(x-24+i*4,y+3-i%2,2,3,'l');oval(x+19,y-9,3,3,'g');for(let i=0;i<5;i++)line(x+19,y-9,x+19+cos(i*1.26)*6,y-9+sin(i*1.26)*6,'g');['Snail','Frog','Ladybird'].forEach((q,i)=>spr(q,x-16+i*14,y+4+i%2*3));for(let [a,b] of [[-25,-16],[22,-16],[-25,12],[22,12]])rect(x+a,y+b,4,4,'r');txt('Sam',x-14,y-13,'r')}
 else if(k==='adawreath'){for(let i=0;i<18;i++){let q=i*.349,u=x+cos(q)*8+(i===4?1:0),v=y+sin(q)*8;oval(u,v,3,3,'k')}for(let i=0;i<18;i++){let q=i*.349;oval(x+cos(q)*8+(i===4?1:0),y+sin(q)*8,2,2,i%3?'j':'l')}for(let [a,c] of [[.4,'r'],[1.5,'w'],[2.7,'I'],[4,'g'],[5.2,'i']])bloom(x+cos(a)*8,y+sin(a)*8,c);rect(x-2,y+10,2,6,'r');rect(x+1,y+10,2,5,'o')}
 else if(k==='theoboat'){legs(x,y,7,10);rect(x-9,y-13,19,4,'k');rect(x-8,y-12,17,2,'e');oval(x,y-13,8,2,'s');let v=y-14+bob;for(let j=0;j<5;j++)rect(x-8+j,v-5+j,17-j*2,1,j?'r':'k');rect(x-7,v-4,15,1,'o');rect(x,v-20,1,15,'c');for(let j=0;j<12;j++){rect(x+(dir>0?1:-1-floor(j*.6)),v-19+j,1+floor(j*.6),1,j%4===3?'D':'w')}rect(x-(dir>0?3:0),v-22,4,2,'g')}
}

// Scrapbook entries are snapshots. They survive renaming and releasing an individual.
const memoryTitles=['A familiar face','A favourite table','A little gardener','A bed of my own','The first harvest','An unexpected bloom','A trusted friend','A regular admirer','My first sketch','A twilight visitor','My favourite place','Our little greeting','A wish come true'];
const memoryIcons=['heart','food','grass','leaf','bug','flower','heart','coin','book','lily','leaf','heart','heart'];
let scrapbookIndex=0;
