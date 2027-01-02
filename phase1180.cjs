// 1.18.0: a friend's critter visits by ticket: the code, sending, pasting and links, the day itself, the guest book and postcards. See docs/HISTORY.md.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const nil=()=>{},g={fillRect:nil,save:nil,restore:nil,drawImage:nil,beginPath:nil,clip:nil,rect:nil},png='data:image/png;base64,'+Buffer.from([137,80,78,71]).toString('base64'),el={getContext:()=>g,style:{},append:nil,replaceChildren:nil,getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),setPointerCapture:nil,setAttribute:nil,toDataURL:()=>png,click(){saved.push(el.download)}};
let saved=[],later=[],kept={},heard={},phone={},addr={protocol:'https:',origin:'https://example.test',pathname:'/shop/',search:'',hash:''};
vm.runInNewContext(src+'\n('+run+')().then(()=>done())',{console,assert,saved,later,kept,heard,phone,addr,location:addr,history:{replaceState:(a,b,u)=>{addr.hash='';addr.to=u}},done:()=>console.log('Phase 118 checks passed'),Uint8Array,atob,navigator:phone,File:class{constructor(a,name,o){this.bytes=a[0];this.name=name;this.type=o.type}},URL:{createObjectURL:()=>'blob:x',revokeObjectURL:nil},window:{addEventListener:(k,f)=>{heard[k]=f}},innerWidth:320,innerHeight:568,requestAnimationFrame:nil,setTimeout:f=>later.push(f),clearTimeout:nil,document:{querySelector:()=>el,createElement:()=>el},localStorage:{getItem:k=>kept[k]??null,setItem:(k,v)=>{kept[k]=v}}});
async function run(){
 const noon=new Date(2026,6,8,13).getTime();let clock=noon;Date.now=()=>clock;
 let words=[];const ot=txt;txt=(s,...a)=>{words.push(String(s));return ot(s,...a)};
 const look=()=>{words=[];draw();return words.join(' ')},sees=s=>look().includes(s),has=l=>{draw();return hits.some(h=>h.label===l)},tap=l=>{draw();let h=hits.findLast(h=>h.label===l);assert(h,l+' missing in '+(panel||scene)+': '+hits.map(h=>h.label));let r=h.fn();draw();return r};
 const layout=()=>{look();for(let h of hits)if(h.w<W-4)assert(h.x>=-1&&h.x+h.w<=W+1&&h.y>=-1&&h.y+h.h<=H+1,[panel,h.label,h.x,h.y,h.w,h.h,W,H].join())};
 const every=fn=>{for(let [w,h] of [[320,568],[375,667],[390,844],[430,932]]){innerWidth=w;innerHeight=h;resize();fn()}innerWidth=320;innerHeight=568;resize()};
 const quiet=()=>{panel='';trail=[];until=0;toast='';absence=null;game=null;scene='home';lull=0};
 state=blank(clock);state.slots=3;state.muted=true;state.known=['Snail','Frog'];state.keeper={name:'Robin',man:true};
 const live=(kind,name,more={})=>{let t=newTank(clock),p=makePet({...rollCritter(kind),grown:true},clock-3*DAY);delete p.moonlit;Object.assign(p,{name,feeds:4,food:90,drink:90,fun:90,health:95,gender:'Male',...more});t.pet=p;routine(t,p);t.ever=true;t.step=8;t.last=clock;state.tanks.push(t);entry(p).first=clock-9*DAY;return p};
 const good=why=>assert(valid(JSON.parse(JSON.stringify(state))),why),friend=(kind,name,more={})=>({...palLooks({...makePet(rollCritter(kind),clock),name}),note:1,from:'Mei',id:floor(Math.random()*32**4),...more});
 let pebble=live('Snail','Pebble');for(let e of Object.values(state.log))e.pics=[];quiet();good('a good start');for(let k of keys(intros))intros[k][0]=()=>false;
 // ---- The code. Everything about a critter comes back exactly, and a damaged one is never read.
 assert.equal(new Set(kinds.map(palMark)).size,kinds.length,'every species has a mark of its own');
 assert.equal(new Set(PALCODES).size,32);assert(!/[IO01]/.test(PALCODES));
 let longest=0;
 for(let i=0;i<600;i++){
  let kind=kinds[i%kinds.length],p=makePet(rollCritter(kind),clock),names=['Pip','Lily Pad','mcFLY','O\'Neil','A-b C2','Zz 99','X','Abcdefghijkl','aBcDeFgHiJkL','123456789012'],q={...palLooks({...p,name:names[i%names.length]}),note:i%palNotes.length,from:['Robin','Mei','Jo-Ann','aBcDeFgHiJ'][i%4],id:floor(Math.random()*32**4)};
  if(breeds[kind]&&i%2)q.breed=1+i%3;if(i%7===0)q.moonlit=true;if(i%5===0)delete q.look;
  let code=ticketCode(q);longest=max(longest,code.length);assert(/^[A-HJ-NP-Z2-9]+$/.test(code));assert.deepEqual(JSON.parse(JSON.stringify(palRead(code).ticket)),JSON.parse(JSON.stringify(q)));
  let j=i%code.length,other=PALCODES[(PALCODES.indexOf(code[j])+1+i%30)%32];assert.equal(palRead(code.slice(0,j)+other+code.slice(j+1)),null,'one wrong sign');assert.equal(palRead(code.slice(0,-1)),null);
 }
 assert(longest<=80,'short enough to send: '+longest);
 for(let s of ['','hello',undefined,null,'A'.repeat(60),'x'.repeat(99999),{},'#visit='])assert.equal(palRead(s),null);
 console.log('Codes passed');
 // ---- Sending. The message is plain, holds nothing but the ticket, and yours stays at home.
 let sent=[],mode='ok';phone.share=o=>{sent.push(o);return mode==='ok'?Promise.resolve():Promise.reject(Object.assign(new Error('x'),{name:mode}))};phone.clipboard={writeText:s=>{sent.push({copy:s});return Promise.resolve()},readText:()=>Promise.resolve(phone.copied)};
 live('Minnow','Fin');state.tanks[1].water=1;openPalSend();every(layout);assert(sees('Nothing else')&&sees('Robin'));
 tap('Next critter');assert(sees('Fin'));tap('Previous critter');assert(sees('Pebble'));let note=palNote;tap('Another note');assert.notEqual(palNote,note);
 for(palNote=0;palNote<palNotes.length;palNote++){assert(tw(palNotes[palNote])<160);layout()}palNote=2;
 let coins=state.coins,xp=state.xp;await tap('Send the ticket');assert.equal(sent.length,1);let text=sent[0].text;assert(text.includes('https://example.test/shop/#visit=')&&text.includes('Pebble')&&/Paste a ticket/.test(text),text);assert(!text.includes('undefined'));
 assert.equal(state.pals.sent.length,1);assert(toast.includes('Pebble'));assert.equal(state.tanks[0].pet,pebble,'it stays at home');
 await tap('Copy');assert.equal(sent[1].copy,text,'the same ticket');assert.equal(state.pals.sent.length,1);
 mode='AbortError';palDraft=null;await tap('Send the ticket');assert.equal(state.pals.sent.length,1,'nothing was sent');assert.equal(sent.length,3);
 mode='Broken';await tap('Send the ticket');assert(sent.at(-1).copy);assert.equal(state.pals.sent.length,2);good('sent');
 assert.equal(palTake(text),false);assert(/your own/.test(toast));
 for(let i=0;i<20;i++){palDraft=null;await sendTicket(true)}assert.equal(state.pals.sent.length,PALSENT);good('not too many');
 console.log('Sending passed');
 // ---- Pasting. One guest at a time, three waiting, each ticket once.
 quiet();openPals();every(layout);let clover=friend('Hedgehog','Clover'),words1=ticketWords(clover);phone.copied='From a chat:\n'+words1;let known=state.known.length,logs=keys(state.log).length;
 await tap('Paste a ticket');assert.equal(panel,'palhere');assert.equal(state.pals.here.name,'Clover');assert.equal(state.pals.here.met.name,'Pebble','it meets somebody from the same world');every(layout);assert(sees(palNotes[1])&&sees('Mei'));good('a guest');
 assert.equal(state.known.length,known);assert.equal(keys(state.log).length,logs,'a guest is no discovery');
 tap(hits.find(h=>h.label==='Say hello')?'Say hello':'Fast asleep');
 clock=new Date(2026,6,8,22).getTime();quiet();assert.equal(guide(state.tanks[0],stats(state.tanks[0])).includes===undefined,false);openGuest();tap('Say hello');assert(state.pals.here.hi);assert.equal(palTip().length,0);good('greeted');
 clock=noon;delete state.pals.here.hi;openGuest();draw();tap('Fast asleep');assert(/asleep/.test(toast));assert(!state.pals.here.hi,'nobody wakes a guest');
 quiet();assert(palTip()[0][0].includes('Clover'));
 quiet();openPals();await tap('Paste a ticket');assert(/already/.test(toast));phone.copied='nothing here';await palPaste();assert(/no ticket/.test(toast));
 let more=['Minnow','Snail','Frog'].map((k,i)=>friend(k,['Dot','Turbo','Lily'][i]));for(let q of more){phone.copied=ticketCode(q);await palPaste()}assert.equal(state.pals.next.length,PALQUEUE);
 phone.copied=ticketCode(friend('Newt','Olive'));await palPaste();assert(/Three guests/.test(toast));openPals();every(layout);assert(sees('Dot'));good('a queue');
 phone.clipboard.readText=()=>Promise.reject(new Error('no'));await palPaste();assert(/Allow pasting/.test(toast));delete phone.clipboard;await palPaste();assert(/link/.test(toast));await palGive('x',true);assert(/could not copy/.test(toast));
 // On a computer, pressing paste on the page does it too.
 quiet();heard.paste({clipboardData:{getData:()=>ticketCode(friend('Newt','Olive'))}});assert.equal(toast,'','only on that page');openPals();heard.paste({clipboardData:{getData:()=>'x'}});assert(/no ticket/.test(toast));
 console.log('Pasting passed');
 // ---- The day. It ends by itself, pays nothing, and the next guest comes in.
 quiet();coins=state.coins;xp=state.xp;assert(prizePieces.includes('pillarbox')&&!prizeMine('pillarbox'));
 clock=state.pals.here.at+DAY-1000;checkPals(clock);assert.equal(state.pals.here.name,'Clover');clock+=2000;state.tanks.forEach(t=>t.last=clock);checkPals(clock);assert.equal(state.pals.here.name,'Dot');assert.equal(state.pals.book[0].name,'Clover');assert.equal(state.pals.here.met.name,'Fin','a fish meets a fish');assert.equal(state.coins,coins);assert.equal(state.xp,xp);
 assert.equal(state.pals.news.length,2);lull=0;state.ribbons=[];state.menus=undefined;draw();assert.equal(panel,'palbye');every(layout);assert(sees('Clover')&&sees('postcard'));
 phone.clipboard={writeText:s=>{sent.push({copy:s});return Promise.resolve()}};mode='ok';sent.length=0;await tap('Send a postcard');assert(state.pals.book[0].sent);every(layout);assert(has('Send it again'));let back=palRead(sent[0].text).card;assert.equal(back.guest,'Clover');assert.equal(back.met.name,'Pebble');assert.equal(back.id,clover.id);assert.equal(back.from,'Robin');
 quiet();lull=0;draw();assert.equal(panel,'palhere');dismiss();assert(!palDue());
 checkPrizes(clock);assert(prizeMine('pillarbox'));assert.equal(state.coins,coins);state.prizes.news=[];
 for(let i=0;i<3;i++){clock+=DAY+1;checkPals(clock)}assert.equal(state.pals.here,null);assert.equal(state.pals.book.length,4);good('everybody has been');quiet();show('palbook');every(layout);tap('Next page');every(layout);tap('Open Clover');assert.equal(panel,'palbye');tap('Picture');every(layout);assert.equal(onCard.kind,'pal');withPen(ctx,1,T,paintCard);dismiss();
 // Away for weeks: everybody in the queue has had a day, one after the other, each time the game looks.
 state.pals.news=[];
 // A guest with nobody of its own world meets the keeper.
 state.tanks=state.tanks.slice(0,1);state.pals.next=[friend('Perch','Ripple')];checkPals(clock);assert.equal(state.pals.here.met,null);openGuest();every(layout);assert(sees('Robin is looking after it'));let alone=palRead(cardCode(state.pals.here)).card;assert.equal(alone.met,null);assert.equal(alone.guest,'Ripple');
 // The shop floor, by day and by night, for both worlds.
 state.interior=newInterior();for(let h of [13,23])for(let kind of ['Perch','Hedgehog','Snail']){clock=new Date(2026,6,20,h).getTime();state.pals.here={...friend(kind,'Ripple'),at:clock,day:0,met:null};quiet();openFloor();dismiss();every(layout);tap('Visit Ripple');assert.equal(panel,'palhere')}
 for(let k of keys(traits))assert(palFine(friend('Snail','Dot',{trait:k})));
 console.log('The day passed');
 // ---- A postcard back. It needs the ticket it answers, or somebody in the picture.
 quiet();state.pals.here=null;let mine=state.pals.sent[0],card={id:mine.id,day:3,name:mine.name,from:'x',met:friend('Frog','Lily')};
 assert.equal(palTake(cardCode(card,'Otis')),true);assert.equal(panel,'palmail');every(layout);assert(sees('Otis')&&sees('Lily'));assert.equal(state.pals.mail[0].mine.name,mine.name);good('a postcard');tap('Picture');every(layout);withPen(ctx,1,T,paintCard);
 assert.equal(palTake(cardCode(card,'Otis')),false);assert.equal(palTake(cardCode({...card,id:77,met:null,...palLooks(pebble)},'Otis')),false);assert(/another shop/.test(toast));
 quiet();assert.equal(palTake(cardCode({...card,...palLooks(pebble),id:mine.id,met:null},'Asha')),true);every(layout);assert(sees('lovely day with Asha'));quiet();show('palmails');every(layout);tap('Open From Asha');assert.equal(panel,'palmail');
 console.log('Postcards passed');
 // ---- A link. It opens at once, can be carried to another shop, and waits for a first resident.
 quiet();let olive=friend('Newt','Olive');addr.hash='#visit='+ticketCode(olive);heard.hashchange?.();if(!palAsk)palLink();assert.equal(addr.hash,'','gone from the address');assert.equal(addr.to,'/shop/');draw();assert.equal(panel,'palask');every(layout);assert(sees('Olive')&&sees('Home Screen'));
 sent.length=0;await tap('Copy it');assert(palRead(sent[0].copy).ticket.name==='Olive');draw();assert.equal(panel,'palask');tap('Let it in!');assert.equal(panel,'palhere');assert(!palAsk);
 addr.hash='#visit=ABCDEFGH';palLink();assert(/damaged/.test(toast));assert(!palAsk);addr.hash='#other';palLink();assert.equal(addr.hash,'#other');addr.hash='';
 palAsk={code:ticketCode(olive),ticket:olive};quiet();draw();tap('No thank you');assert(!palAsk);assert.notEqual(panel,'palask');
 // Its cross closes it for good, and a link that was used already does not ask again.
 palAsk={code:ticketCode(olive),ticket:olive};quiet();draw();tap('×');assert(!palAsk);draw();assert.notEqual(panel,'palask');addr.hash='#visit='+ticketCode(olive);quiet();palLink();assert(!palAsk);assert(/used this ticket already/.test(toast));
 let old=state;state=blank(clock);state.menus=newMenus();quiet();let first=friend('Snail','Turbo');palAsk={code:ticketCode(first),ticket:first};draw();assert.equal(panel,'palask');tap('Let it in!');assert(/once somebody lives here/.test(toast));assert.equal(state.pals.here,null);assert.equal(state.pals.next.length,1);good('a new shop with a ticket');
 state.keeper={name:'Robin',man:true};live('Frog','Hop');tick(clock);assert.equal(state.pals.here.name,'Turbo');state=old;
 console.log('Links passed');
 // ---- When it opens, and saves that were tampered with.
 quiet();delete state.intro;state.known=['Snail','Frog','Newt'];assert.equal(palsShut(),'Find 4 species first');state.known.push('Toad');shopData().regulars=[1,1,0,0,0,0];assert(!palsReady());shopData().regulars=[2,2,1,0,0,0];assert(palsReady());assert.equal(palsShut(),'Opens very soon');
 openIntro('pals');assert.equal(panel,'palsnews');every(layout);tap('See the guests page');assert.equal(panel,'pals');tap('How it works');assert.equal(panel,'palsnews');tap('Done');assert.equal(panel,'pals');
 let bad=(why,fn)=>{let s=JSON.parse(JSON.stringify(state));s.pals={here:{...friend('Snail','Dot'),at:clock,day:0,met:null},next:[],book:[],sent:[],mail:[],news:[]};assert(valid(JSON.parse(JSON.stringify(s))),'before '+why);fn(s.pals);assert(!valid(s),why)};
 bad('kind',b=>b.here.kind='Dragon');bad('name',b=>b.here.name='<b>');bad('from',b=>b.here.from='http://x');bad('note',b=>b.here.note=99);bad('no day',b=>delete b.here.day);bad('met',b=>b.here.met={});bad('book',b=>b.book=Array(99).fill(b.here));bad('news',b=>b.news=['x']);bad('mail',b=>b.mail=[{}]);bad('list',b=>b.sent={});
}
