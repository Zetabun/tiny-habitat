// phase542.cjs. A saved game opens again. Every other suite looks at a save once the whole game has loaded.
// This one plays real games, then opens the page with each save already in storage, as a phone does.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'dist/index.html'),'utf8').split('<script>')[1].split('</script>')[0];
// The player of tools/balance.cjs, asked for the saved game at the end instead of a report.
const tool=fs.readFileSync(path.join(__dirname,'tools/balance.cjs'),'utf8');let play=tool.slice(tool.indexOf('function play(){'));play=play.slice(0,play.indexOf('\n}')+2);
const last=play.lastIndexOf('send(JSON.stringify(');assert(last>0);play=play.slice(0,last)+'state.seenAt=clock;localStorage.setItem(KEY,packed(state));send(clock)}';
const nil=()=>{},g={fillRect:nil,save:nil,restore:nil,drawImage:nil,beginPath:nil,clip:nil,rect:nil},el={getContext:()=>g,style:{},append:nil,replaceChildren:nil,getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),setPointerCapture:nil,setAttribute:nil};
const page=(store,extra)=>({window:{},console,assert,innerWidth:390,innerHeight:844,requestAnimationFrame:nil,document:{querySelector:()=>el,createElement:()=>el},localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=String(v)},...extra});
const KEY='tinyHabitat.v1';
// Opens the page at a time with what is in storage, and runs a line of code there.
const open=(store,at,code)=>vm.runInNewContext('Date.now=()=>'+at+';\n'+src+'\n;('+code+')',page(store));
const look="{bad:storageBad,fail:saveFailed,panel,had:hadSave,known:state.known.length,coins:state.coins,tree:state.tree?.list.length||0,mates:state.tanks.filter(t=>t.mate||t.young).length,short:!!state.wild?.set?.short,weeks:!!state.weeks?.theme,fine:valid(JSON.parse(JSON.stringify(state)))}";

const HR=3600000,seen={mates:0,tree:0,short:0,weeks:0};
const players=[[{at:[9.25,11,13,15,17,19,20.5],stay:12,games:3},1],[{at:[9.25,11,13,15,17,19,20.5],stay:12,games:3},6],[{at:[9.5,13,18.5],stay:8,games:2},2],[{at:[9.5,13,18.5],stay:8,games:2},9],[{at:[18.5],stay:4,games:1},4]];
for(const [who,days] of players){
 let store={},end;vm.runInNewContext(src+'\n('+play+')()',page(store,{opt:{...who,who:'test',days,seed:3},send:n=>end=n}));
 const before=JSON.parse(store[KEY]),text=store[KEY];assert(before.known.length>1);
 // Straight away, an hour later, the next day and after two weeks, saving and opening again each time.
 let at=end;for(const wait of [1000,HR,24*HR,14*24*HR]){
  at+=wait;const a=open(store,at,look);
  assert.equal(a.bad,false,'a good save was refused after '+days+' days');assert.equal(a.fail,0);assert.notEqual(a.panel,'saving');assert(a.had&&a.fine);
  assert.equal(a.known,before.known.length,'the same game');assert(a.coins>=before.coins-1);for(const k in seen)seen[k]+=+!!a[k];
  open(store,at+500,'save()')
 }
 assert(text.length>1000)
}
for(const k in seen)assert(seen[k],'no save had '+k+', so this test is not looking at enough');

// Halfway through a quick first trap, which is where it could first go wrong.
{let store={};vm.runInNewContext('Date.now=()=>1790000000000;\n'+src+"\n;state.keeper={man:false,name:'Kit'};state.known=['Snail'];Object.assign(wildStock(),{trips:1});state.wild.traps[0]=true;state.wild.set={trap:0,bait:0,spot:0,start:now(),due:now()+SOON_MS,ready:false,kind:kinds[dwellers(0,0)[0]],short:true};assert(valid(state));save()",page(store));
 assert(JSON.parse(store[KEY]).wild.set.short);assert.equal(open(store,1790000005000,look).bad,false)}

// On the web, coming back is not a second tab. A page that is really in the background still waits its turn.
{let store={[KEY]:JSON.stringify({v:1})},end;store={};vm.runInNewContext(src+'\n('+play+')()',page(store,{opt:{at:[9.5,18.5],stay:8,games:2,who:'test',days:2,seed:4},send:n=>end=n}));
 const web=(hidden,code)=>{let box=page(store,{setTimeout:nil,clearTimeout:nil,navigator:{},location:{protocol:'https:',href:'https://game.test/',reload:nil,search:'',hash:'',pathname:'/',host:'game.test',hostname:'game.test',origin:'https://game.test'},fetch:()=>Promise.reject(Error('none'))});box.window.addEventListener=nil;box.document.hidden=hidden;return vm.runInNewContext('Date.now=()=>'+(end+=5000)+';\n'+src+'\n;('+code+')',box)};
 for(let i=0;i<3;i++){let was=store[KEY],a=web(false,'(state.coins++,save(),{web:WEB,elsewhere,bad:storageBad,mine:mine()})');assert(a.web&&a.mine&&!a.elsewhere&&!a.bad,'thinks another tab is open');assert.notEqual(store[KEY],was,'nothing was saved')}
 let was=store[KEY],id=store['tinyHabitat.tab'],a=web(true,'(state.coins++,save(),{elsewhere,mine:mine()})');assert(!a.mine&&!a.elsewhere);assert.equal(store[KEY],was);assert.equal(store['tinyHabitat.tab'],id)}

// A save that really is broken is still refused, said so and left exactly as it was.
for(const text of ['{oops','null','{"v":1}','{"v":2,"coins":5}']){let store={[KEY]:text},a=open(store,1790000000000,"(save(),{bad:storageBad,known:state.known.length})");assert(a.bad);assert.equal(store[KEY],text)}
// An empty phone starts a new game, and a game with nothing in it opens again too.
{let store={};assert.equal(open(store,1790000000000,"(save(),storageBad||hadSave)"),false);assert.equal(open(store,1790000009000,"storageBad"),false)}
// The save is read once, after every file has run.
assert.equal(src.split('loadSave()').length-1,2);assert(src.indexOf('\nloadSave();')>src.lastIndexOf('\nfunction ')&&src.indexOf('\nloadSave();')>src.lastIndexOf('\nconst '));
console.log('Phase 54.2 passed');
