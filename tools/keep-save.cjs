// Keeps games from this release, so that later releases can prove they still open: node tools/keep-save.cjs [built page]
// Run it once a release is finished. It writes saves/<version>.json.gz and keeps the three newest. oldsaves.cjs opens them.
// The player in balance.cjs plays them, so each is a real game: a beginner, a light player and a busy one.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),zlib=require('node:zlib');
const root=path.join(__dirname,'..'),html=fs.readFileSync(process.argv[2]||path.join(root,'dist/index.html'),'utf8'),version=/VERSION='([\d.]+)'/.exec(html)[1];
const tool=fs.readFileSync(path.join(__dirname,'balance.cjs'),'utf8');let play=tool.slice(tool.indexOf('function play(){'));play=play.slice(0,play.indexOf('\n}')+2);
play=play.slice(0,play.lastIndexOf('send(JSON.stringify('))+'state.seenAt=clock;send({at:clock,save:packed(state)})}';
const nil=()=>{},g={fillRect:nil,save:nil,restore:nil,drawImage:nil,beginPath:nil,clip:nil,rect:nil},el={getContext:()=>g,style:{},append:nil,replaceChildren:nil,getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),setPointerCapture:nil,setAttribute:nil};
const games=[['beginner',{at:[9.5,13,18.5],stay:8,games:2,days:2}],['light',{at:[18.5],stay:4,games:1,days:9}],['busy',{at:[9.25,11,13,15,17,19,20.5],stay:12,games:3,days:16}]].map(([who,opt])=>{
 let out;vm.runInNewContext(html.split('<script>')[1].split('</script>')[0]+'\n('+play+')()',{window:{},console,innerWidth:390,innerHeight:844,requestAnimationFrame:nil,document:{querySelector:()=>el,createElement:()=>el},localStorage:{getItem:()=>null,setItem:nil},opt:{...opt,who,garden:true,cuttings:true,seed:5},send:a=>out=a});
 return {who,...out}
});
const dir=path.join(root,'saves'),order=f=>f.replace('.json.gz','').split('.').reduce((n,a)=>n*1000+ +a,0);fs.mkdirSync(dir,{recursive:true});
fs.writeFileSync(path.join(dir,version+'.json.gz'),zlib.gzipSync(JSON.stringify(games),{level:9}));
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.json.gz')).sort((a,b)=>order(b)-order(a)).slice(3))fs.unlinkSync(path.join(dir,f));
console.log('Kept: '+fs.readdirSync(dir).join(', '));
