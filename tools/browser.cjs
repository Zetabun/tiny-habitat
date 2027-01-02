// Opens the built game in a real browser and uses it as a phone does: node tools/browser.cjs chromium webkit
// Webkit is the engine inside Safari. This needs Playwright, which GitHub installs for itself (pages.yml).
// Each check gets an empty browser and its own web server, which can go offline or hand out another version.
// Add  --only spare  to run the checks with that word in their name.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),http=require('node:http'),assert=require('node:assert/strict'),vm=require('node:vm');
const playwright=require('playwright'),root=path.join(__dirname,'..'),dist=path.join(root,'dist'),KEY='tinyHabitat.v1';
const args=process.argv.slice(2),only=args.includes('--only')?args.splice(args.indexOf('--only'),2)[1]:'',engines=args.length?args:['chromium'];
const html=fs.readFileSync(path.join(dist,'index.html'),'utf8'),VERSION=/VERSION='([\d.]+)'/.exec(html)[1];
const types={'.html':'text/html; charset=utf-8','.js':'application/javascript','.json':'application/json','.png':'image/png','.webmanifest':'application/manifest+json'};

// Two weeks of a real game, from the player in tools/balance.cjs, with its dates moved up to today.
function playedSave(){
 const tool=fs.readFileSync(path.join(__dirname,'balance.cjs'),'utf8');let play=tool.slice(tool.indexOf('function play(){'));play=play.slice(0,play.indexOf('\n}')+2);
 const last=play.lastIndexOf('send(JSON.stringify(');assert(last>0);play=play.slice(0,last)+'state.seenAt=clock;send([JSON.stringify(state),clock])}';
 const nil=()=>{},g={fillRect:nil,save:nil,restore:nil,drawImage:nil,beginPath:nil,clip:nil,rect:nil},el={getContext:()=>g,style:{},append:nil,replaceChildren:nil,getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),setPointerCapture:nil,setAttribute:nil};
 let out;vm.runInNewContext(html.split('<script>')[1].split('</script>')[0]+'\n('+play+')()',{window:{},console,assert,innerWidth:390,innerHeight:844,requestAnimationFrame:nil,document:{querySelector:()=>el,createElement:()=>el},localStorage:{getItem:()=>null,setItem:nil},opt:{at:[9.5,13,18.5],stay:8,games:2,who:'browser',days:9,seed:3},send:a=>out=a});
 // A customer's tip comes every half hour. One that lands during a check would change the coins it counts, so here they are two hours away.
 const shift=Date.now()-60000-out[1];return JSON.stringify(JSON.parse(out[0]),(k,v)=>k==='tipDue'?Date.now()+7200000:typeof v==='number'&&v>1e12&&v<2e12?v+shift:v)
}
// The address stays the same while the server is down, as it does on a phone that loses its signal.
async function serve(){
 const site={version:VERSION,down:false};
 const server=http.createServer((q,r)=>{
  if(site.down)return q.socket.destroy();
  let f=new URL(q.url,'http://x').pathname.replace(/^\/tiny-habitat\//,'')||'index.html',file=path.join(dist,path.basename(f));
  if(!fs.existsSync(file)){r.writeHead(404);return r.end()}
  let body=fs.readFileSync(file);
  if(f==='index.html')body=html.replace("VERSION='"+VERSION+"'","VERSION='"+site.version+"'");
  if(f==='version.json')body=JSON.stringify({version:site.version});
  r.writeHead(200,{'content-type':types[path.extname(file)]||'text/plain','cache-control':'max-age=600'});r.end(body)
 });
 await new Promise(ok=>server.listen(0,'localhost',ok));site.url='http://localhost:'+server.address().port+'/tiny-habitat/';site.close=()=>{server.closeAllConnections();server.close()};return site
}
const info=p=>p.evaluate(()=>({bad:storageBad,failed:!!saveFailed,paused:elsewhere,panel,coins:state.coins,known:state.known.length,tanks:state.tanks.length,version:VERSION,ready:spareReady}));
const until=(p,f,arg,what,wait=12000)=>p.waitForFunction(f,arg,{timeout:wait,polling:50}).catch(async()=>{throw Error('Never happened: '+what+' '+JSON.stringify(await info(p)))});
const labels=p=>p.evaluate(()=>{draw();return hits.map(h=>h.label)});
// Touches the canvas where a button is drawn, so a button that is covered or out of reach fails.
async function tap(p,label){
 await until(p,l=>{draw();return hits.some(h=>h.label===l||h.label.startsWith(l+' '))},label,'a button called '+label);
 const at=await p.evaluate(l=>{let h=hits.find(h=>h.label===l)||hits.find(h=>h.label.startsWith(l+' ')),r=canvas.getBoundingClientRect(),x=h.x+h.w/2,y=h.y+h.h/2;if(find(x,y)!==h)throw Error(l+' is covered');return [r.left+x*r.width/W,r.top+y*r.height/H]},label);
 await p.touchscreen.tap(...at)
}
const toEnd=async p=>{for(let i=0;i<12;i++){let q=await p.evaluate(()=>panel);if(!q)return;await p.evaluate(()=>dismiss())}};
const stored=p=>p.evaluate(k=>localStorage.getItem(k),KEY);
// Puts a save in the browser before the game opens, once.
async function start(site,ctx,text){
 const p=await open(site,ctx);await p.evaluate(([k,t])=>{storageBad=true;localStorage.setItem(k,t)},[KEY,text]);await again(p);return p
}
// Safari's engine says "Context is stopped" when a page closes while it is still working. That is not a fault in the game.
async function open(site,ctx){const p=await ctx.newPage();p.on('pageerror',e=>/^Context is stopped\s*$/.test(e.message)||ctx.errors.push(e.message));await load(()=>p.goto(site.url));await ready(p);return p}
// Long enough for the game to give up on a database that never answers and try again.
const ready=p=>until(p,()=>typeof spareReady!=='undefined'&&spareReady&&!photoBusy,null,'the game opened',30000);
// Safari's engine now and then fails to load any page just after its storage restarts, with this one message. A person would
// open the game again, so this does too, and says so. Whatever happened, the game must then be complete.
async function load(go){for(let n=0;;n++)try{return await go()}catch(e){if(n>1||!/WebKit encountered an internal error/.test(e.message))throw e;console.log('NOTE webkit could not load a page, so it was opened again')}}
const again=async p=>{await load(()=>p.reload());await ready(p)};
const spareSaved=(p,coins)=>until(p,n=>readSpares().then(([a])=>!!a&&JSON.parse(a.text).coins===n),coins,'the spare was kept');
const addPhotos=p=>p.evaluate(async()=>{
 let t=state.tanks.find(t=>t.pet);state.current=state.tanks.indexOf(t);scene='home';panel='';absence=null;startGame('photo');capture(t,game);leaveGame();dismiss();save();await syncPhotos();return photoList().at(-1).id
});
const photoBack=(p,id)=>until(p,id=>{let a=photoList().find(a=>a.id===id);if(!a?.data)return false;let i=new Image();i.src=a.data;return i.decode().then(()=>i.naturalWidth>0)},id,'the photo came back');

const checks={
 async 'a page that fails is closed, and the error is noted'({site,ctx,game}){
  const p=await start(site,ctx,game);await toEnd(p);await p.evaluate(()=>{wildViews.comfort=()=>{ctx.save();ctx.scale(3,3);throw Error('Broken on purpose')};show('comfort')});
  await until(p,()=>panel!=='comfort'&&troubles().list.length===1,null,'the page closed');await until(p,()=>badFrames===0,null,'drawing goes on');
  assert.equal(await p.evaluate(()=>ctx.getTransform().a===grain),true,'the canvas is straight again');
  await again(p);const q=await p.evaluate(()=>({list:troubles().list,text:reportText()}));assert.equal(q.list[0].text,'Broken on purpose');assert(/comfort \(\d+\): Broken on purpose at \d+:\d+/.test(q.text),q.text);
  await p.evaluate(()=>{takeScreen();reportShot=reportSave=true});const files=await p.evaluate(()=>Promise.all(reportFiles().map(async f=>[f.name,f.type,f.size,(await f.text()).slice(0,1)])));
  assert.deepEqual(files.map(f=>f.slice(0,2)),[['tiny-habitat-screen.png','image/png'],['tiny-habitat-game.txt','text/plain']]);assert(files.every(f=>f[2]>2000));assert.equal(files[1][3],'{');
  assert(ctx.errors.length>0&&ctx.errors.every(e=>/Broken on purpose/.test(e)),ctx.errors.join());ctx.errors.length=0
 },
 async 'a new game, tapped through and opened again'({site,ctx}){
  const p=await open(site,ctx);let i=await info(p);assert(!i.bad&&!i.known&&i.coins===100);assert.equal(i.panel,'');
  assert((await labels(p)).length>1);const pixels=await p.evaluate(()=>{let d=ctx.getImageData(0,0,W,H).data,s=new Set;for(let i=0;i<d.length;i+=4)s.add(d[i]*65536+d[i+1]*256+d[i+2]);return s.size});assert(pixels>30,'the title screen is drawn');
  await p.touchscreen.tap(...await p.evaluate(()=>{let h=hits.find(h=>h.label==='Settings'),r=canvas.getBoundingClientRect();return [r.left+(h.x+h.w/2)*r.width/W,r.top+(h.y+h.h/2)*r.height/H]}));
  await until(p,()=>panel==='settings',null,'Settings opened');await tap(p,'Resume');
  await p.evaluate(()=>{state.keeper={name:'Mabel',man:false};state.coins=123;startTank();save()});const had=(await info(p)).coins;
  for(let n=0;n<3;n++){await again(p);i=await info(p);assert(!i.bad&&!i.paused&&i.tanks===1);assert.equal(i.coins,had)}
 },
 async 'a long game, opened again and fully closed'({site,ctx,relaunch,game}){
  let p=await start(site,ctx,game);const was=JSON.parse(game);let i=await info(p);
  for(let n=0;n<3;n++){assert(!i.bad&&!i.paused&&!i.failed);assert.equal(i.known,was.known.length);assert.equal(i.tanks,was.tanks.length);await again(p);i=await info(p)}
  const id=await addPhotos(p);await again(p);await photoBack(p,id);await p.evaluate(()=>{state.coins=4321;save()});
  ctx=await relaunch();p=await open(site,ctx);i=await info(p);assert(!i.bad&&!i.paused);assert.equal(i.coins,4321,'the last thing saved is there after quitting');await photoBack(p,id)
 },
 async 'an update keeps the game'({site,ctx,game}){
  site.version='0.1.0';let p=await start(site,ctx,game);assert.equal((await info(p)).version,'0.1.0');const id=await addPhotos(p);
  site.version=VERSION;await p.evaluate(()=>{state.coins=2345;save();checkedAt=0;return checkVersion()});await toEnd(p);await p.evaluate(()=>show('update'));
  await tap(p,'Update now');await until(p,v=>typeof VERSION!=='undefined'&&VERSION===v&&spareReady,VERSION,'the new version opened');
  const i=await info(p);assert(!i.bad&&!i.paused);assert.equal(i.coins,2345);await photoBack(p,id)
 },
 async 'no connection, then online again'({site,ctx,game}){
  let p=await start(site,ctx,game);await until(p,()=>offline==='ready',null,'ready to open offline');
  site.down=true;await again(p);assert(!(await info(p)).bad);await p.evaluate(()=>{state.coins=777;save()});
  await p.close();p=await open(site,ctx);assert.equal((await info(p)).coins,777,'opened offline');await p.evaluate(()=>{state.coins=888;save()});
  site.down=false;await again(p);assert.equal((await info(p)).coins,888,'progress made offline stays');
  await p.evaluate(()=>{checkedAt=0;return checkVersion()});assert(!(await info(p)).bad)
 },
 async 'two tabs never overwrite each other'({site,ctx,game}){
  const a=await start(site,ctx,game),b=await open(site,ctx);await until(a,()=>elsewhere,null,'the first tab paused');
  await b.evaluate(()=>{state.coins=700;save()});await a.evaluate(()=>{state.coins=1;save()});assert.equal(JSON.parse(await stored(b)).coins,700);
  await tap(a,'Play here');await until(a,()=>!elsewhere&&state.coins===700,null,'the first tab carried on from the newest save')
 },
 async 'storage that slips back is not another tab'({site,ctx,game}){
  const p=await start(site,ctx,game),old=await p.evaluate(()=>[localStorage.getItem(TAB),localStorage.getItem(KEY)]);await again(p);
  await p.evaluate(()=>{state.coins=818;save()});await p.evaluate(([t,s])=>{localStorage.setItem(TAB,t);localStorage.setItem(KEY,s);draw();save()},old);
  const i=await info(p);assert(!i.paused);assert.equal(JSON.parse(await stored(p)).coins,818);await again(p);assert.equal((await info(p)).coins,818)
 },
 async 'a backup goes out and comes back whole'({site,ctx,game}){
  const p=await start(site,ctx,game);await addPhotos(p);await toEnd(p);await p.evaluate(()=>{state.coins=606;show('settings')});
  const [file]=await Promise.all([p.waitForEvent('download'),tap(p,'Export save')]),at=await file.path(),was=JSON.parse(fs.readFileSync(at,'utf8'));
  assert.equal(was.coins,606);assert(Object.values(was.log).flatMap(e=>e.pics).every(a=>a.data));
  await p.evaluate(()=>{reset(blank(now()));dismiss()});assert.equal((await info(p)).known,0);await p.evaluate(()=>show('settings'));
  const [pick]=await Promise.all([p.waitForEvent('filechooser'),tap(p,'Import save')]);await pick.setFiles({name:'Tiny-Habitat.json',mimeType:'application/json',buffer:fs.readFileSync(at)});
  await tap(p,'Confirm');await until(p,()=>state.coins===606,null,'the backup opened');await p.evaluate(()=>syncPhotos());const n=was.known.length;await again(p);
  const i=await info(p);assert.equal(i.known,n);const id=await p.evaluate(()=>photoList().at(-1).id);await photoBack(p,id)
 },
 async 'a damaged save opens from the spare'({site,ctx,relaunch,game}){
  let p=await start(site,ctx,game);const id=await addPhotos(p);await p.evaluate(()=>{state.coins=505;save();return keepSpare(true)});await spareSaved(p,505);
  const broken=game.slice(0,game.length/2);await p.evaluate(([k,t])=>{storageBad=true;localStorage.setItem(k,t)},[KEY,broken]);
  ctx=await relaunch();p=await open(site,ctx);assert((await info(p)).bad);await until(p,()=>panel==='saving'&&spareGame,null,'the spare was offered');assert.equal(await stored(p),broken,'nothing is written over it');
  await tap(p,'Open the spare copy');await until(p,()=>state.coins===505&&!storageBad,null,'the spare opened');await photoBack(p,id);
  assert.equal(await p.evaluate(()=>readSpares().then(a=>a[1].text)),broken,'the damaged one is put aside');
  await again(p);const i=await info(p);assert(!i.bad);assert.equal(i.coins,505);await photoBack(p,id)
 },
 async 'a missing save opens from the spare'({site,ctx,game}){
  const p=await start(site,ctx,game);await p.evaluate(()=>{state.coins=404;save();return keepSpare(true)});await spareSaved(p,404);
  await p.evaluate(()=>{storageBad=true;localStorage.clear()});await again(p);await until(p,()=>panel==='spare',null,'the spare was offered');
  await again(p);await until(p,()=>panel==='spare',null,'it is offered again until the player chooses');
  await tap(p,'Open my game');await until(p,()=>state.coins===404,null,'the spare opened');await again(p);const i=await info(p);assert.equal(i.coins,404);assert.notEqual(i.panel,'spare')
 },
 async 'a picture and a GIF can be saved'({site,ctx,game}){
  const p=await start(site,ctx,game);await toEnd(p);await p.evaluate(()=>{Object.defineProperty(navigator,'canShare',{value:()=>false,configurable:true});let i=state.tanks.findIndex(t=>t.pet?.name);state.current=i;cardLook=1;openPicture('critter',{p:tank().pet,t:tank()})});
  const get=async label=>{const [f]=await Promise.all([p.waitForEvent('download'),tap(p,label)]);return {name:f.suggestedFilename(),data:fs.readFileSync(await f.path())}},opens=(d,type)=>p.evaluate(([b,type])=>new Promise(r=>{let i=new Image();i.onload=()=>r([i.naturalWidth,i.naturalHeight]);i.onerror=()=>r('broken');i.src='data:'+type+';base64,'+b}),[d.toString('base64'),type]);
  const pic=await get('Save picture');assert(pic.name.endsWith('.png'));assert.deepEqual(await opens(pic.data,'image/png'),[1056,1056]);
  await tap(p,'Make a GIF');await until(p,()=>gifJob?.file,null,'the GIF was made');const gif=await get('Save GIF');assert(gif.name.endsWith('.gif'));assert.deepEqual(await opens(gif.data,'image/gif'),[528,528]);assert(gif.data.length>8000&&gif.data.length<2e6,gif.data.length+' bytes');
  assert.equal(await p.evaluate(()=>ctx===canvas.getContext('2d')&&!watching),true)
 },
 async 'a full device says so and recovers'({site,ctx,game}){
  const p=await start(site,ctx,game);
  await p.evaluate(()=>{let s='x'.repeat(1<<20),i=0;for(;s.length>1;)try{localStorage.setItem('fill'+i++,s)}catch{s=s.slice(s.length/2)}state.notes=[];state.pad='y'.repeat(90000);save()});
  assert((await info(p)).failed,'it noticed');await p.evaluate(()=>{delete state.pad;for(let k of Object.keys(localStorage))if(k.startsWith('fill'))localStorage.removeItem(k);state.coins=909;save()});
  assert(!(await info(p)).failed);await again(p);assert.equal((await info(p)).coins,909)
 }
};
async function run(engine,name,game){
 const site=await serve(),home=fs.mkdtempSync(path.join(os.tmpdir(),'habitat-')),phone={viewport:{width:393,height:852},hasTouch:true,acceptDownloads:true},errors=[];let ctx;
 const launch=async()=>{ctx=await playwright[engine].launchPersistentContext(home,phone);ctx.errors=errors;return ctx};
 try{
  await launch();const relaunch=async()=>{await ctx.close();return launch()};
  await Promise.race([checks[name]({site,ctx,relaunch,game}),new Promise((_,no)=>setTimeout(()=>no(Error('Took over 60 seconds')),60000).unref())]);
  assert.deepEqual(errors,[],'errors on the page')
 }finally{await ctx?.close().catch(()=>{});site.close();fs.rmSync(home,{recursive:true,force:true})}
}
(async()=>{
 const game=playedSave(),jobs=engines.flatMap(e=>Object.keys(checks).filter(n=>n.includes(only)).map(n=>[e,n])),t0=Date.now();let bad=0,total=jobs.length;
 if(!total)throw Error('No check is called '+only);
 await Promise.all(Array.from({length:3},async()=>{for(let job;job=jobs.shift();){const t=Date.now();try{await run(...job,game);console.log('PASS '+job.join(': ')+'  '+((Date.now()-t)/1000).toFixed(1)+'s')}catch(e){bad++;console.log('FAIL '+job.join(': ')+'\n'+(e.stack||e).split('\n').slice(0,16).join('\n'))}}}));
 console.log((total-bad)+' of '+total+' passed in '+Math.round((Date.now()-t0)/1000)+'s');process.exit(bad?1:0)
})().catch(e=>{console.error(e);process.exit(1)});
