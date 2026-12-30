// Run with node phase391.cjs. Words that stay inside their boxes, and the redrawn rain barrel, using the script shipped in index.html.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const graphics={fillRect(){},save(){},restore(){},drawImage(){},beginPath(){},clip(){},rect(){}};
let data;const elem={getContext:()=>graphics,style:{},append(){},replaceChildren(){},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},setPointerCapture(){}};
const sandbox={assert,console,window:{},innerWidth:390,innerHeight:844,requestAnimationFrame(){},document:{querySelector:()=>elem,createElement:()=>elem},localStorage:{getItem:()=>data,setItem:(k,v)=>{data=v}}};
vm.runInNewContext(src+'\n('+run.toString()+')()',sandbox);
function run(){
 const copy=o=>JSON.parse(JSON.stringify(o)),noon=new Date(2026,11,26,12).getTime();
 let clock=noon,words=[],inside=false;Date.now=()=>clock;
 const open=modalBox,paint=draw,print=txt,dice=Math.random;
 modalBox=(...a)=>{inside=true;return open(...a)};draw=()=>{inside=false;paint();inside=false};
 txt=(s,x,...rest)=>{words.push(String(s));let w=tw(String(s))*(rest[3]||1),l=rest[2]==='left'?x:rest[2]==='right'?x-w:x-w/2;if(inside)assert(l>=X-92&&l+w<=X+92,panel+' text too wide: '+s);return print(s,x,...rest)};
 function fresh(tankToo=true){clock=noon;state=blank(noon);state.muted=true;panel=tool='';scene='home';absence=game=zoom=reaction=null;watching=false;T=5;until=0;spotID=trapID=lureID=eggID=carryID=0;profileTab=0;trapDrop=-99;if(tankToo){startTank();tank().last=noon;state.coins=900;wildStock().trips=1}return tank()}
 function look(){words=[];draw();return words.join(' ')}
 const sees=s=>look().includes(s),has=l=>{draw();return hits.some(h=>h.label===l)};
 function tap(label){draw();let b=hits.find(h=>h.label===label);assert(b,label+' missing in '+panel+': '+hits.map(h=>h.label));b.fn();draw()}
 function layout(){draw();for(let b of hits)assert(b.x>=0&&b.y>=0&&b.x+b.w<=W&&b.y+b.h<=H,[innerWidth,innerHeight,scene,panel,b.label].join(' '))}
 function build(t,k,...at){for(let i of at){if(!left(t,k))assert(buy(t,k),k);assert(place(t,k,i,clock),k+' @ '+i)}}
 function caughtOne(kind,o={}){let p=makePet({...rollCritter(kind),breed:0,stats:[5,5,5,5,5],moonlit:false,coat:0,grown:true,aged:0,...o},clock);p.held=clock;(wildStock().carrier??=[]).push(p);discover(kind);discoverKind(p,clock);entry(p);return p}
 const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
 const ok=()=>assert(valid(copy(state)),'state is valid');
 function resident(kind,o={}){let t=fresh(),p=caughtOne(kind,{name:'Fern',...o});state.wild.carrier=[];t.pet=p;if(isFish(kind)){t.water=1;if(isSea(kind))t.salt=true}t.step=8;delete p.held;p.feeds=1;p.born=clock-6*DAY;routine(t,p);initLife(p);state.ribbons=[];return t}
 const every=f=>{for(let [w,h] of [[320,568],[375,667],[390,664],[390,844],[430,932],[844,390],[1363,936]]){innerWidth=w;innerHeight=h;resize();f()}innerWidth=390;innerHeight=844;resize()};
 const log=kind=>(state.log??={})[kind]??={first:clock-60*DAY,traits:[],seen:[],stages:[],pics:[],relics:[],awards:[]};
 // Lets grown critters go on the given days before noon, through the reserve's own rules for keepsakes.
 function gone(kind,...days){let r=state.reserve??=newReserve(noon-60*DAY);for(let d of days){log(baseOf(kind)).relics.push({name:'Fern',at:clock-d*DAY,gift:'Lily pad',...(breedOf(kind)&&{breed:breedOf(kind)})});r.homes[kind]=(r.homes[kind]||0)+1}}
 const near=(a,b,e=.01)=>assert(Math.abs(a-b)<e,a+' is not '+b);
 const fill=(t,k,n,from=0)=>{for(let i=from;i<from+n;i++){if(!left(t,k))assert(buy(t,k),k);assert(place(t,k,i,clock),k+' @ '+i)}},rich=()=>{let t=fresh();state.coins=9000;return t};
 // Watches each text block and the box it starts in. tools/spill.cjs does the same for every other suite.
 let boxes=[],watch=false,tight=0;const box0=frame,block0=textBlock,modal0=modalBox;
 frame=(x,y,w,h,...r)=>{boxes.push([x,y,w,h]);return box0(x,y,w,h,...r)};modalBox=(...a)=>{boxes=[];return modal0(...a)};
 textBlock=(s,x,y,w,c,align,gap=11)=>{let n=block0(s,x,y,w,c,align,gap),b=boxes.findLast(b=>x>=b[0]&&x<b[0]+b[2]&&y>=b[1]&&y<b[1]+b[3]);if(watch&&b){tight++;assert(y+(n-1)*gap+7<=b[1]+b[3]-1,panel+' runs over: '+s)}return n};
 // ---- Everything the shop sells, in both tabs.
 {let t=rich();for(let a of areas)if(a.key)wildStock()[a.key]=true;state.known=kinds.slice();watch=true;for(let k of keys(stock)){assert(wrap(stock[k][3],157).length<=3,k+' has too much to say');if(!forSale(k))continue;openShop(k);draw();t.bag[k]=1;selected=k;show('crate');draw()}every(()=>{openShop('pond');layout()});ok();dismiss();console.log('Shop passed')}
 // ---- Pages about families, and every screen that opens by itself.
 {resident('Frog');openBreeding('book');every(layout);assert(sees('Tap an adult to begin.')&&sees('Moonlit parents have more')&&sees('about 5 good days'));tap('Back');assert.equal(panel,'book');dismiss();
 let opened=0;for(let k of keys(wildViews)){resident('Frog');state.known=kinds.slice();for(let a of areas)if(a.key)wildStock()[a.key]=true;state.log.Frog.moonlit=true;try{show(k);draw()}catch(e){if(/runs over/.test(e.message))throw e;continue}opened++}assert(opened>50,opened+' screens');assert(tight>200,tight+' blocks');console.log(opened+' screens passed')}
 watch=false;
 // ---- The barrel: every row bends down in the middle, stays in its space, and shows what is in it.
 {let paint=rect,cells=new Map,ink=()=>{cells=new Map;rect=(x,y,w,h,c)=>{for(let i=0;i<w;i++)for(let j=0;j<h;j++)cells.set((round(x)+i)+','+(round(y)+j),c)}},done=()=>{rect=paint};
 for(let big of [false,true]){fresh();if(big)state.bigBarrel=true;
 for(let pours of [0,1,capacity()]){ink();rainBarrel(100,100,pours);done();let wide=big?20:17,at=(x,y)=>cells.get(x+','+y),low=x=>{let y=112;while(y>60&&(at(x,y)==null||at(x,y)==='#24152f77'))y--;return y};
 let base=[];for(let d=0;d<=wide;d++){assert.equal(low(100+d),low(100-d),'Both sides match');base.push(low(100+d))}assert(base.every((y,i)=>!i||y<=base[i-1]),'The base curves up to the sides');assert(base[0]-base.at(-1)>=2);assert(base[0]<=100);
 for(let x=100-wide;x<=100+wide;x++)for(let y=74;y<low(x);y++)assert(at(x,y)!=null&&at(x,y)!=='#24152f77','No gap at '+x+','+y);
 for(let key of cells.keys()){let [x,y]=key.split(',').map(Number);assert(x>=76&&x<=124&&y>=46&&y<=104,key)}assert.equal([...cells.values()].includes('z'),pours>0,'Water shows when there is some')}}
 state.noBarrel=true;show('barrel');every(layout);tap('Buy barrel');delete state.noBarrel;show('barrel');every(layout);ok();console.log('Barrel passed')}
 console.log('Phase 39.1 passed');
}
