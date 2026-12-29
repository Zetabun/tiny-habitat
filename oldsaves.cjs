// Run with node oldsaves.cjs. Games saved by earlier releases (saves/, written by tools/keep-save.cjs) still open, keep everything, and play on.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),zlib=require('node:zlib'),assert=require('node:assert/strict');
const src=fs.readFileSync(path.join(__dirname,'dist/index.html'),'utf8').split('<script>')[1].split('</script>')[0],dir=path.join(__dirname,'saves');
const nil=()=>{},g={fillRect:nil,save:nil,restore:nil,drawImage:nil,beginPath:nil,clip:nil,rect:nil},el={getContext:()=>g,style:{},append:nil,replaceChildren:nil,getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),setPointerCapture:nil,setAttribute:nil};
const page=(disk,at,run,arg)=>{class Day extends Date{constructor(...a){a.length?super(...a):super(at)}static now(){return at}}let out;
 vm.runInNewContext(src+'\n('+run+')()',{assert,console,Date:Day,arg,send:a=>out=a,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame:nil,setTimeout:nil,clearTimeout:nil,document:{querySelector:()=>el,createElement:()=>el},localStorage:{getItem:k=>disk[k]??null,setItem:(k,v)=>disk[k]=String(v),removeItem:k=>delete disk[k]}});return out};
const files=fs.readdirSync(dir).filter(f=>f.endsWith('.json.gz'));assert(files.length>1,'Games from earlier releases are missing');
for(const f of files)for(const {who,at,save} of JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(dir,f))))){
 const disk={'tinyHabitat.v1':save},name=f.replace('.json.gz','')+' '+who;
 try{
  // Ten minutes later, so nothing has hatched or left on its own.
  page(disk,at+6e5,function(){
   const a=mended(JSON.parse(arg)),all=s=>s.tanks.flatMap(t=>[t.pet,t.mate,t.young,...(t.shoal||[])]).filter(Boolean).concat(s.wild?.carrier||[]),who=s=>all(s).map(p=>[p.name,p.kind,p.breed,p.coat,!!p.moonlit,p.seed]);
   assert(!storageBad,'The save was refused');const same=(x,y,m)=>assert.equal(JSON.stringify(y),JSON.stringify(x),m);
   for(const p of who(a))assert(who(state).some(q=>JSON.stringify(q)===JSON.stringify(p)),'Somebody is missing: '+p);
   assert(a.known.every(k=>state.known.includes(k)),'Species');same(a.slots,state.slots,'Bays');same(a.tanks.length,state.tanks.length,'Tanks');assert(a.awards.every(k=>state.awards.includes(k)),'Ribbons');assert(state.coins>=a.coins,'Coins');
   // Nothing that is collected may lose a part.
   const lost=[],walk=(x,y,at)=>{if(x&&typeof x==='object')for(const k in x)if(y==null||!(k in Object(y)))lost.push(at+k);else walk(x[k],y[k],at+k+'.')};
   for(const k of ['log','cards','sorts','moon','pond','friends','insects','keeper','interior','tree','yard','crows','rack','sunny'])if(a[k]!=null)walk(a[k],state[k],k+'.');same([],lost.slice(0,5),'Lost');
   for(const k of ['shop','care','wild','book','goals','jars','hunt','rack','carrier','helpers','reserve','decor','front','regulars','stats','settings','changes']){until=0;show(k);draw()}
   state.tanks.forEach((_,i)=>{panel='';state.current=i;changeView('home');draw()});
   panel='';save();assert(!saveFailed)
  },save);
  // A day later it opens again.
  page(disk,at+864e5,function(){assert(!storageBad,'Refused the next day');assert.equal(state.tanks.length,arg);draw();assert(valid(JSON.parse(packed(state))))},JSON.parse(save).tanks.length)
 }catch(e){e.message=name+': '+e.message;throw e}
 console.log(name+' opens')
}
