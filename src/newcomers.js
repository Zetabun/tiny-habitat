art('otisHead','..................................... ..................................... ..................................... ..................................... ..................................... ..................................... ............kkkkkkkkkkkkk............ .........kk788888887777799kk......... .......k788888888877777779999k....... ......k78888888888777777779999k...... ......k77888888887777777779999k...... ......k77777777777777777799999k...... .......k999999999999999999999k....... ......k99999999999ggy99999999k....... ......k99999999999ggg99999999k....... ......k999999999999g999999999k....... .......k44444kkkkkkkkkkkkkkkkkkkkk... .......k444441kbbbbbbbbbbbbbbbbbk.... ......k44444111kkkkkkkkkkkkkkkk...... .......k444441111111111111444k....... ......k44444411111111111114444k...... .......k444441111111111111444k....... .......k111111111111111111114k....... ......k1121111111111111111111k....... ......k1221111111111111111112k....... .......k11111111111111111112k........ ........kk111333111111113332k........ .........k111366666666113332k........ ..........k1166666666661112k......... ...........k11111111bb1122k.......... ............kk1111111222kk........... ..............kkkkkkkkkk............. ..................................... ..................................... ..................................... .....................................')
art('otisBody','..........k222222k......... ........kkk222222kk........ ......kk7wwwwwwww77kk...... .....k7887wwwrrww9999k..... ....k788779wwooDD99999k.... ....k788779wwrrDD99999k.... ....k788779wwrrDD9ggg9k.... ....k788779wwrrDD99999k.... ....k788779wwrrDD99999k.... ....k788779wwrrDD99999k.... ...k7887779wwwgDD979999k... ...k7887779wwwwDD979999k... ...k7887779wwwwDD979999k... ...k7887779wwwwDD979999k... ....k999979wwwwDD99999k.... .....kkkkkkkkkkkkkkkkk..... ........................... ...........................')
art('piaHead','..................................... ..................................... ..................................... ..................................... ..................................... ..............kkkkkkkkk.............. ...........kkk777777777kkk........... ........kk7788888777777999kk......... .......k788888888877777779999k....... ......k78888888888777777779999k...... .....k7788888888777777777999999k..... .....k7777777777777wwww77999999k..... .....k7777777777777wggw77999999k..... .....k7777777777777wwww77999999k..... .....k9999999999999999999999999k..... .....k44444999999999999999999999kkk.. .....k4444444477777777777777777779k.. .....k44444444kkkkkkkkkkkkkkkkkkkkk.. .....k4454444411111111111111444k..... .....k4544444111111111111111454k..... .....k4445441111111111111111144k..... .....k4454444111111111111111154k..... .....k4444544111111111111111146k..... .....k4544441111111111111111144k..... .....k4444541111111111111111126k..... .....k4454444111111111111111266k..... ......k4441113331111111133326k....... ......k4441113331111111133326k....... ......k44441111111bwwwwb11266k....... ......k44466111111111bb122666k....... ......k44666kk1111111222kk666k....... .......kkkkkkkkkkkkkkkkkkkkkk........ ..................................... ..................................... ..................................... .....................................')
art('piaBody','..........k222222k......... ........kkk222222kk........ ......kk77777777777kk...... .....k788777777779999k..... ....k78cc7777777779999k.... ....k78ddcc77977779999k.... ....k7887ddcc977779999k.... ....k788777ddcc7779999k.... ....k78877797ddcc79999k.... ....k7887777797deeeeeek.... ...k788777777977eeeeee9k... ...k7887777g7977dddgdd9k... ...k788777777977dddddd9k... ...k788777777977dddddd9k... ....k99999999999999999k.... .....kkkkkkkkkkkkkkkkk..... ........................... ...........................')
art('nellHead','..................................... ..................................... ..................................... ..................................... ..................................... ............kkkkkkkkkkkkk............ ..........kkADDDDDDDDDAAAkk.......... ........kkAAAkkkkkkkkkkkAAAkk........ ........kAAkk54444444444kkAAk........ .......kAAkk4444444444444kkAAk....... .....kAAk544444444444444444kAAk...... ......kAAk55444444444444444kAAk...... .....kAkk554444444444444444kkAk...... ........kAk44444444444444444k........ .......kAAk444444444444444444k....... .......kAAk444444444444444444k....... ......kkAAk4444444444444444444k...... ......kkAAkk444444444444444444k...... .....kkAAAAkk4441111111114444k....... .....kACCCCAk41111111111111446k...... .....kACDDCAAk1111111111111166k...... .....kACDDCAAk1111111111111166k...... .....kACDDCAAk111111111111116k....... .....kACDDCAAk111111111111111k....... .....kACCCCAAk1111111111111126k...... .....kkAAAAkk11111111111111266k...... .....4kkkkkk433311111111333266k...... .....k444411133311111111333266k...... .....k4444411111111b11b1112666k...... .....k44444411111111bb11226666k...... .....k444466kk1111111222kk666k....... ......kkkkkkkkkkkkkkkkkkkkkkk........ ..................................... ..................................... ..................................... .....................................')
art('nellBody','..........k222222k......... ........kkk222222kk........ ......kkssssssssssskk...... .....k788sssstssss999k..... ....k78877sssttss79999k.... ....k7887777777stt9999k.... ....k7887777777stt9999k.... ....k7887777777stt9999k.... ....k7887777777stt9999k.... ....k7887777777stt9999k.... ...k788777777777tt79999k... ...k7887777777777779999k... ...k7887777777777779999k... ...k7888888888888888889k... ....k99999999999999999k.... .....kkkkkkkkkkkkkkkkk..... ........................... ...........................')// Three more regulars, who come once the first stories have been told, one at a time.
// ---- state.street.regulars holds one count for everybody who calls, so its length says who has found the shop. The stories
// keep the same length (see widen). Each newcomer needs this many finished stories, and has to hear from the one before first.
const FIRSTFACES=6,FACESAT=[3,4,5];
const facesMet=()=>state.street?.regulars?.length||FIRSTFACES,talesTold=()=>{let n=0;for(let i=0;i<facesMet();i++)n+=yarnCount(i)===4;return n};
const faceReady=(i=facesMet()-FIRSTFACES)=>!practice&&i<FACESAT.length&&talesTold()>=FACESAT[i]&&(!i||yarnCount(FIRSTFACES+i-1)>0);
// What a later newcomer is waiting for, in words.
function faceWait(id){
 let i=id-FIRSTFACES;if(facesMet()<id)return 'Meet '+locals[id-1][0]+' first';
 let left=FACESAT[i]-talesTold();if(left>0)return 'Finish '+left+(left>1?' more stories':' more story');
 return i&&!yarnCount(id-1)?'Hear chapter 1 from '+locals[id-1][0]:'On the way'
}
function widen(s,n){for(let y of [s.regulars,s.yarn?.n,s.yarn?.at])while(y&&y.length<n)y.push(0);while(s.yarn&&s.yarn.r.length<n)s.yarn.r.push([])}
// The newcomer is the next to call. turn only ever goes up, as the questions are chosen from it.
function welcomeFace(){
 if(!faceReady())return -1;let s=shopData(),id=s.regulars.length;widen(s,id+1);while(s.turn%s.regulars.length!==id)s.turn++;
 visitResult=null;save();return id
}
// The first of them has a page. The others are mentioned when they come.
function laterFace(){if(facesMet()===FIRSTFACES||!faceReady())return;let id=welcomeFace();notify(locals[id][0]+' has heard about your shop!');fanfare('fresh')}
locals.push(
 ['Otis','Bus driver','heater','#3f5f9a','A','#94543c','My bus stops right outside!'],
 ['Pia','Postie','leaf','r','k','#b97651','I have the whole lane to do by noon.'],
 ['Nell','Radio host','moon','g','s','p','What lovely quiet you have in here.']
);
looks.splice(FIRSTFACES,0,...[
 ['otis','#94543c','#743f30','C','D','B','#4a6ba8','#6d8fca','#2e477c'],['pia','#b97651','#96583c','#30212d','#5b4350','#201620','r','o','#a8372f'],
 ['nell','p','#dd9a7c','s','q','z','g','h','e']
].map(([id,...a])=>({id,swap:{1:a[0],2:a[1],3:a[0]==='p'?'i':a[1],4:a[2],5:a[3],6:a[4],7:a[5],8:a[6],9:a[7]}})));
yarns.push(
 {title:'The last bus',gift:'toadpail',
 favour:['Let 3 critters go to the reserve','Where do yours go when they leave you? Could you let three critters go to your reserve?',3,()=>Object.values(state.reserve?.homes||{}).reduce((a,b)=>a+b,0)],
 now:['A wet night tonight. Bucket at the ready!','A newt rode in the front seat.','They are reading my numbers.','The bus waits for toads. Officially!'],
 parts:[
 ['The last bus','I drive the last bus, out past the old mill. One wet night in March the road ahead was moving. I stopped and got out. It was toads! Hundreds of them.',['What were they doing?','Did you wait for them?'],['Walking back to the pond where they hatched, I found out.','I did. Nine passengers, and nobody minded. Well, one.']],
 ['Buckets','Now I keep a bucket and a torch on the bus. On mild, wet nights we stop at the mill and carry the toads over. My passengers bring their own gloves!',['Which way do you take them?','Do you count them?'],["To the pond side. That's where they want to be.",'Every one. Forty on Tuesday, and a newt.']],
 ['The timetable','The company says my bus is always late in March. I told them why. Now they want to know if it really helps, so I have to show them my numbers.',['Show them the count','Take them along'],["Three hundred and twelve toads. I'll write it in big letters.","My manager, in the rain, with a bucket? I'd pay to see that!"]],
 ['The sign',r=>(r[2]?'My manager carried eleven toads and would not go home!':'They read my numbers twice, and then rang to say sorry.')+" Now the March bus waits ten minutes at the mill, and it has a sign. This is our very first bucket. It's yours.",['I will look after it','How are the toads?'],['Keep it handy in March. You never know!','The pond is full of spawn. Long strings of it, like beads!']]
 ]},
 {title:'A gap in the fence',gift:'hogdoor',
 favour:['Meet a hedgehog','I have never met one properly. Could you meet a hedgehog, and tell me what it is like?',1,()=>+state.known.includes('Hedgehog')],
 now:['I knocked on the first door today.','Nine gaps, and two cups of tea.','Number nine waved at me!','The lane is open all night.'],
 parts:[
 ['A small customer',"I take letters to Fern Lane before it gets light. This morning a hedgehog was walking up and down beside a long fence. It couldn't get through!",['Where was it going?','Did you help it?'],['Anywhere with supper. They can walk a mile in one night!','I opened the gate. It walked in as if it owned the place.']],
 ['Thirteen centimetres',"A gap of 13 centimetres is all a hedgehog needs. That's a small parcel! There are 26 gardens in the lane, and 26 fences. I only have to ask.",['Start with one door','Ask them all'],['Number one, then. They always say good morning.','A note with every letter. I like it!']],
 ['Number nine','Twenty-five gaps! Only number nine says no. Mr Crane says a fence is a fence. And his garden is right in the middle of the lane.',['Bring him a photo','Ask about his fence'],['One hedgehog photo, coming up with the gas bill.','Nobody ever asks about it. We talked for an hour!']],
 ['The open lane',r=>'Mr Crane '+(r[2]?'made the last gap himself, with a little oak door!':'put the photo over the fireplace. Then he cut the last gap himself!')+' Last night three hedgehogs walked the whole lane. We made this one for your shop.',['It is perfect','Did you see them go?'],['Just one rule. Never lock it!',"I did. Everybody's letters were late, and nobody minded."]]
 ]},
 {title:'The quiet hour',gift:'oldradio',
 favour:['Look after a night critter','Who else is up so late? Could you look after somebody who is awake at night?',1,()=>+state.tanks.some(t=>residents(t).some(p=>p.name&&profileOf(p.kind).nocturnal))],
 now:['Shh, I am recording. Only joking!','The owls were on again last night.','I answered forty letters today.','Two hours of quiet. Every night!'],
 parts:[
 ['The quiet hour','I have a show on the radio, very late, when hardly anybody listens. My boss says nobody wants quiet any more. I have one month to prove it.',['I like quiet','What do you play?'],['Then I have one listener for certain. Hello!','Rain, mostly. And once, an hour of a kettle.']],
 ['Two owls',"I took my microphone to the wood and got an owl. Twit, twoo! Then I played it back slowly. It isn't one owl at all. It is two, talking to each other.",['What do they say?','Play it on the show'],["One calls and the other answers. I think it means, I'm here.",'I did. Somebody rang in, just to hear it again!']],
 ['The letters','Your night critter was on the show. Tiny feet on leaves, for ten minutes! Now I have letters from nurses, bakers and a lighthouse. They were there all along.',['Read them out','Ask them for sounds'],['One every night. The baker made me cry.',"A night train, a lift, a baby asleep. It's wonderful."]],
 ['On the air',r=>'The Quiet Hour is staying! It is two hours now. '+(r[2]?'Half of it is sounds that listeners sent in.':'It always starts with a letter.')+' This was my very first radio. I learnt to listen on it, and I want you to have it.',['Does it still work?','I will listen tonight'],['Of course. It only plays quiet things, mind.',"Then say goodnight. I'll say it back."]]
 ]}
);
// ---- The pictures above their chapters.
function busArt(x,g,lit){
 box(x-38,g-36,77,31,'k',3);box(x-37,g-35,75,29,'#c8473a',3);rect(x-36,g-35,73,2,'#e8796a');rect(x-37,g-13,75,3,'h');
 for(let i=0;i<5;i++){rect(x-33+i*13,g-30,11,11,'k');rect(x-32+i*13,g-29,9,9,lit?'g':'q');rect(x-32+i*13,g-29,9,2,lit?'h':'x');if(i%2===0){oval(x-28+i*13,g-22,2,3,lit?'#8a5a3c':'#3f6f86')}}
 rect(x+32,g-30,6,17,'k');rect(x+33,g-29,4,15,lit?'h':'x');rect(x+34,g-9,4,3,'g');rect(x-20,g-41,36,7,'k');rect(x-19,g-40,34,5,'#2e2a3a');txt('Mill',x-2,g-42,'g');
 for(let q of [-22,20]){oval(x+q,g-5,6,6,'k');oval(x+q,g-5,3,3,'C')}
}
function owlArt(x,y,d=1){let s=round(sin(T*1.1+x)*.6);oval(x,y+4,6,8,'k');oval(x,y+4,5,7,'#8a5f3d');oval(x+d,y+6,3,4,'#d9b98a');oval(x,y-3+s,6,5,'k');oval(x,y-3+s,5,4,'#a9774c');for(let q of [-2,2]){oval(x+q+d,y-3+s,2,2,'#f0dcb4');if(sin(T*.9+x)>-.93)rect(x+q+d,y-3+s,1,1,'k')}rect(x+d,y-1+s,1,2,'e');for(let i=0;i<3;i++)rect(x-3*d,y+2+i*3,2,1,'#5f3f2a')}
function fenceRun(x,w,g,gaps,c=['#8a5a3c','#b37a4c','#d39a64']){
 for(let i=0;i<w;i+=8){let u=x+i,open=gaps.some(a=>abs(a-u-3)<6),h=open?17:28;rect(u,g-28,8,h,'k');rect(u+1,g-27,6,h-1,c[1]);rect(u+1,g-27,1,h-1,c[2]);rect(u+6,g-27,1,h-1,c[0]);rect(u+2,g-29,4,1,'k')}
 rect(x,g-23,w,2,c[0]);rect(x,g-15,w,2,c[0]);for(let a of gaps){rect(a-7,g-12,16,1,'k');rect(a-8,g-12,2,12,'k');rect(a+8,g-12,2,12,'k');rect(a-7,g-11,1,11,c[2]);rect(a+9,g-11,1,11,c[2])}
}
function newScene(id,n,x,y){
 let w=170,g=y+66;
 if(id===6){
 let dark=n!==2;rect(x,y,w,71,dark?'#26335c':'q');if(dark){oval(x+150,y+12,6,6,'h');oval(x+153,y+10,5,5,'#26335c');for(let i=0;i<8;i++)dot(x+50+i*15,y+6+i*7%15,'w')}
 hills(x,y+32,w,40,6,19,1,dark?'#23485a':'l',dark?'#2f5f68':'m');rect(x,g-15,w,24,dark?'#3a3a4c':'#77738c');rect(x,g-15,w,1,dark?'#5b5b72':'C');for(let i=0;i<7;i++)rect(x+i*26-4,g-3,13,1,'D');
 busArt(x+118,g-11,dark);
 if(dark)alpha(.18,()=>{for(let i=0;i<36;i++)rect(x+80-i,g-20-round(i*.16)+2,1,5+round(i*.4),'g')});
 if(n===0)for(let i=0;i<5;i++){let f=(T*.06+i*.23)%1,u=x+58+i*22,v=g-9+i*5%5;spr('Toad',u+f*9,v-round(abs(sin(T*3+i*2))*2),.5+i%2*.5,false)}
 if(n===1){for(let i=0;i<12;i++){let f=(T*1.7+i*.31)%1;line(x+i*16,y+f*62,x-2+i*16,y+f*62+4,'#7fa6cc')}box(x+58,g-12,15,13,'k',2);box(x+59,g-11,13,11,'s',2);rect(x+57,g-13,17,3,'k');rect(x+58,g-12,15,1,'q');spr('Toad',x+65,g-17);line(x+58,g-13,x+65,g-23,'C');line(x+65,g-23,x+73,g-13,'C');spr('Newt',x+96,g-6)}
 if(n===2){frame(x+56,y+9,34,42,'h','c','w');rect(x+66,y+7,14,5,'B');for(let i=0;i<5;i++){rect(x+61,y+17+i*6,10+i*3%7,2,'C');for(let j=0;j<=i%3;j++)rect(x+78+j*3,y+15+i*6,1,5,'j')}}
 if(n===3){toadSign(x+72,g-1);for(let i=0;i<3;i++)spr('Toad',x+98+i*24+round(sin(T*.5)*3),g-6-round(abs(sin(T*3+i*2))*2),1,false)}
 }else if(id===7){
 let sky=['#54608f','x','x','#3a4677'][n],night=n===3;rect(x,y,w,71,sky);if(n===0)rect(x,y+20,w,14,'#8a7f9f');if(night){oval(x+148,y+12,6,6,'h');for(let i=0;i<8;i++)dot(x+54+i*12,y+6+i*7%15,'w')}
 for(let i=0;i<2;i++){let u=x+(i?138:84)+4;rect(u-15,y+19,30,30,'k');rect(u-14,y+20,28,28,i?'#c9a184':'#d8c39c');for(let j=0;j<11;j++)rect(u-18+j,y+19-j,36-j*2,1,j%3?'#8a4a3c':'#6b3a31');rect(u-4,y+26,9,9,'k');rect(u-3,y+27,7,7,night||n===0?'g':'q')}
 rect(x,g-8,w,16,night?'#2e6350':n?'l':'#4f8a5a');fenceRun(x+50,120,g-2,[[],[x+107],[],[x+75,x+107,x+139]][n],n===2?['#4c5a6b','#6f8196','#93a6ba']:undefined);
 if(n===0){let q=sin(T*.7)*24;spr('Hedgehog',x+112+q,g-7,1,cos(T*.7)<0)}
 if(n===1)spr('Hedgehog',x+107+round(sin(T*.8)*7),g-8,1,cos(T*.8)<0);
 if(n===2){box(x+98,g-26,20,13,'k');rect(x+99,g-25,18,11,'w');txt('9',x+108,g-24,'b');spr('Hedgehog',x+142,g-7,1,true);let b=sin(T*2)>.3;if(b)txt('?',x+142,g-25,'w')}
 if(night)for(let i=0;i<3;i++)spr('Hedgehog',x+58+(i*36+T*5)%118,g-5-i%2*3,1,false)
 }else{
 if(n===1){rect(x,y,w,71,'#1d2b4c');oval(x+140,y+14,8,8,'h');for(let i=0;i<9;i++)dot(x+50+i*14,y+5+i*7%17,'w');hills(x,y+40,w,40,5,15,2,'#1f4a4c','#2b6058');for(let u of [x+74,x+150]){rect(u-3,y+20,6,50,'#3a2830');oval(u,y+15,17,11,'#1f4a44');oval(u-2,y+12,13,8,'#2b6058')}line(x+74,y+38,x+98,y+35,'#3a2830',3);line(x+150,y+41,x+126,y+38,'#3a2830',3);owlArt(x+92,y+26,1);owlArt(x+131,y+29,-1);
 let who=floor(T/1.6)%2,f=(T/1.6)%1;alpha(min(1,(1-f)*2),()=>txt(who?'Twoo':'Twit',x+(who?128:94),y+10-round(f*4),'h'));return}
 rect(x,y,w,71,'#4a3f5f');for(let i=0;i<w;i+=12)for(let j=0;j<5;j++){rect(x+i+j%2*6,y+j*12,10,10,'#544869');rect(x+i+j%2*6,y+j*12,10,1,'#62557a')}
 frame(x+120,y+7,40,24,'#1b2547','k','B');for(let i=0;i<6;i++)dot(x+125+i*6,y+11+i*5%14,'w');oval(x+150,y+15,3,3,'h');
 let on=n===3;box(x+64,y+7,45,13,'k',2);box(x+65,y+8,43,11,on?'r':'#5b3a44',2);txt('On air',x+87,y+10,on?'w':'#a98a92');if(on)alpha(.14+sin(T*2)*.04,()=>oval(x+87,y+14,34,14,'o'));
 rect(x+56,g-17,110,4,'k');rect(x+57,g-16,108,2,'e');rect(x+62,g-13,4,14,'c');rect(x+156,g-13,4,14,'c');
 box(x+120,g-33,34,16,'k',2);box(x+121,g-32,32,14,'#6b6a80',2);for(let i=0;i<4;i++){rect(x+125+i*7,g-29,2,9,'k');rect(x+124+i*7,g-26+round(sin(T*.8+i*2)*2),4,2,'h')}
 rect(x+78,g-31,2,14,'k');line(x+79,g-31,x+72,g-38,'k',2);oval(x+70,g-40,4,5,'k');oval(x+70,g-40,3,4,'C');rect(x+68,g-41,5,1,'A');rect(x+75,g-18,8,2,'k');
 if(n===0){box(x+98,g-23,8,7,'k',1);rect(x+99,g-22,6,5,'w');for(let i=0;i<2;i++)alpha(.5,()=>dot(x+101+i*2,g-26-floor(T*3+i*3)%5,'w'))}
 if(n>1)for(let i=0;i<(n===2?7:4);i++){let u=x+92+i%3*9,v=g-22-floor(i/3)*4-i%3;box(u-4,v-2,13,8,'k');rect(u-3,v-1,11,6,i%2?'w':'h');line(u-3,v-1,u+2,v+2,'C');line(u+7,v-1,u+2,v+2,'C');rect(u+5,v+2,2,2,'r')}
 if(on)for(let i=0;i<3;i++){let f=(T*.35+i/3)%1;alpha(1-f,()=>oval(x+62-f*16,g-40-f*8,1+round(f*2),1+round(f*2),'x'))}
 }
}
// ---- Their gifts.
function toadSign(x,y){
 oval(x,y,7,2,'#24152f55');rect(x-2,y-30,4,30,'k');rect(x-1,y-29,2,28,'C');for(let j=0;j<20;j++)rect(x-1-round(j*.62),y-38+j,round(j*1.24)+3,1,'k');
 for(let j=3;j<19;j++)rect(x-round((j-1)*.62)+(j>17?0:0),y-38+j,max(1,round((j-1)*1.24)),1,'r');for(let j=7;j<17;j++)rect(x-round((j-5)*.6),y-38+j,max(1,round((j-5)*1.2)),1,'w');
 oval(x,y-25,3,2,'k');rect(x-3,y-28,2,2,'k');rect(x+2,y-28,2,2,'k');rect(x-5,y-24,2,2,'k');rect(x+4,y-24,2,2,'k');box(x-10,y-17,21,8,'k');rect(x-9,y-16,19,6,'h');for(let i=0;i<4;i++)rect(x-7+i*4,y-14,3,2,'b')
}
function newGift(k,x,y,dir){
 if(k==='toadpail'){oval(x,y-1,11,3,'#24152f55');for(let j=0;j<15;j++){let w=8+floor(j/5);rect(x-w,y-2-j,w*2+1,1,'k');rect(x-w+1,y-2-j,w*2-1,1,j%6===4?'z':'s');rect(x-w+2,y-2-j,2,1,'q')}rect(x-7,y-1,15,1,'k');let up=round(abs(sin(T*1.1))*2);spr('Toad',x,y-20-up,1,dir<0);rect(x-11,y-18,23,3,'k');rect(x-10,y-17,21,1,'q');rect(x+10,y-5,9,5,'k');rect(x+11,y-4,7,3,'g');rect(x+18,y-6,4,7,'k');rect(x+19,y-5,2,5,'h')}
 else if(k==='hogdoor'){oval(x,y,17,2,'#24152f55');fenceRun(x-16,32,y,[x]);let out=max(0,sin(T*.5))*6;clipTo(x-6,y-11,14,11,()=>{rect(x-6,y-11,14,11,'#3b2a3a');spr('Hedgehog',x+13*dir-round(out)*dir,y-5,1,dir>0)});rect(x+9,y-12,6,12,'k');rect(x+10,y-11,4,10,'e');dot(x+11,y-6,'g')}
 else{legs(x,y,8,9);rect(x-10,y-12,21,3,'k');rect(x-9,y-11,19,1,'e');box(x-9,y-28,19,16,'k',3);box(x-8,y-27,17,14,'#9a5a3a',3);rect(x-7,y-26,15,1,'#c98355');rect(x-6,y-24,8,9,'#e8cfa0');for(let i=0;i<4;i++)rect(x-6,y-23+i*2,8,1,'#b98d5c');oval(x+5,y-21,2,2,'g');dot(x+5,y-22,'r');dot(x+4,y-15,'h');dot(x+7,y-15,'h');line(x+6,y-28,x+11,y-37,'C');
 if(!calmOn())for(let i=0;i<2;i++){let f=(T*.3+i*.5)%1;alpha(1-f,()=>{let u=x-6-round(f*6)+i*2,v=y-30-round(f*10);rect(u,v-4,1,5,'h');rect(u-1,v,2,2,'h');rect(u+1,v-4,2,1,'h')})}}
}
// ---- The page about the first of them.
function facesView(){
 let id=FIRSTFACES;if(facesMet()===FIRSTFACES)welcomeFace();if(facesMet()===FIRSTFACES)return dismiss();
 let y=modalBox(303,'Somebody new!'),[name,role]=locals[id],who=[0,1,2,3,4,5].filter(i=>yarnCount(i)===4).sort((a,b)=>yarnBook().at[b]-yarnBook().at[a])[0]??0;
 frame(X-85,y,170,58,'w','d','h');clipTo(X-83,y+2,166,53,()=>customerArt(id,X-60,y+bust(id),0,1));
 txt(name,X+17,y+7,'j');txt(role,X+17,y+20,'b');textBlock(locals[who][0]+' told me about your shop!',X+17,y+33,112,'c','center',10);
 helpRows(y+64,[['caller','A new regular','Otis calls like the others do, and pays just as well.'],['heart','A new story','Four chapters and a favour, with a gift at the end.'],['book','More to come','Finish more stories, and other people will hear of you.']]);
 btn('Meet '+name,X-85,y+196,170,31,()=>{visitCounter();meetCustomer()},'green','heart');btn('Later',X-85,y+231,170,25,()=>{lull=now()+60000;dismiss()},'gold')
}
