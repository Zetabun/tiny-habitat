// Run with node phase720.cjs. The one shop: tank, counter and floor, looks bought once and used anywhere, and what older saves keep.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const nil=()=>{},g={fillRect:nil,save:nil,restore:nil,drawImage:nil,beginPath:nil,clip:nil,rect:nil},el={getContext:()=>g,style:{},append:nil,replaceChildren:nil,getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),setPointerCapture:nil,setAttribute:nil};
vm.runInNewContext(src+'\n('+run+')()',{console,assert,window:{},innerWidth:320,innerHeight:568,requestAnimationFrame:nil,setTimeout:nil,clearTimeout:nil,document:{querySelector:()=>el,createElement:()=>el},localStorage:{getItem:()=>null,setItem:nil}});
function run(){
 const noon=new Date(2026,6,8,13).getTime();let clock=noon;Date.now=()=>clock;
 let words=[];const ot=txt;txt=(s,...a)=>{words.push(String(s));return ot(s,...a)};
 const look=()=>{words=[];until=0;state.ribbons=[];if(state.cards)state.cards.news=[];draw();return words.join(' ')},sees=s=>look().includes(s),tap=l=>{draw();let h=hits.findLast(h=>h.label===l);assert(h,l+' missing in '+(panel||scene)+': '+hits.map(h=>h.label));h.fn();draw()};
 const layout=()=>{look();for(let h of hits)if(h.w<W-4)assert(h.x>=-1&&h.x+h.w<=W+1&&h.y>=-1&&h.y+h.h<=H+1,[panel||scene,h.label,h.x,h.y,h.w,h.h,W,H].join())};
 const every=fn=>{for(let [w,h] of [[320,568],[360,640],[375,667],[390,844],[430,932],[768,1024],[1280,720]]){innerWidth=w;innerHeight=h;resize();fn()}innerWidth=390;innerHeight=844;resize()};
 const g0=el0(),has=l=>{draw();return hits.some(h=>h.label===l)},page0=()=>shelfPage(aisleItems(tab),8,storePage).items;
 function el0(){return document.querySelector().getContext()}
 const copy=o=>JSON.parse(JSON.stringify(o)),quiet=()=>{panel=tool='';until=0;zoom=null;scene='home';state.ribbons=[];lull=clock+59000;if(state.moon)state.moon.news=[];if(state.cards)state.cards.news=[]};
 function home(k,name){let t=newTank(clock),p=makePet({...rollCritter(k),grown:true,seed:1,moonlit:false},clock-9*DAY);p.name=name;p.feeds=4;t.pet=p;t.ever=true;t.step=8;routine(t,p);initLife(p);for(let i=0;i<20;i++)t.cells[i]={g:'soil'};t.chores=[];return t}
 function player(n=1){clock=noon;state=blank(clock);state.muted=true;state.coins=96;state.keeper={name:'Robin',man:true};state.slots=n;state.known=['Snail','Frog'];state.temps=2;delete state.menus;state.wild={...wildStock(),trips:3};state.homes={news:[]};for(let i=0;i<n;i++)state.tanks.push(home('Snail',i?'Pip'+i:'Marmaduke1'));game=null;absence=null;practice=null;watching=false;T=5;coinSpot=null;quiet();return state.tanks[0]}
 const shopful=(n=4)=>{player(3);state.tanks=['Frog','Snail','Hedgehog','Cricket'].slice(0,n).map((k,i)=>{let t=newTank(clock,64),p=home(k,['Moss','Dot','Nutmeg','Pip'][i]).pet;t.pet=p;t.ever=true;t.step=8;t.last=clock;p.coat=0;p.moonlit=undefined;Object.assign(p,{food:90,drink:90,fun:90,health:95,energy:90});for(let j=0;j<20;j++)t.cells[j]={g:'soil'};return t});state.slots=4;state.current=0;state.known=['Frog','Snail','Hedgehog','Cricket'];shopData().regulars=[1,1,1,0,0,0];state.intro={toys:clock,snaps:clock,fair:clock,sets:clock};delete state.fair;fairShow=null;quiet()};
 const shopper=(rep=0,coins=500)=>{shopful();state.xp=starXP(rep);state.coins=coins;state.looks=[];state.interior=null;delete state.interior;interiorData();return shopData()};
 // ---- A new shop starts with the plain look of everything and buys the rest.
 {assert.deepEqual([...blank(clock).looks],[]);shopper();for(let g=0;g<7;g++){assert(ownsLook(g,0));assert.equal(lookPrice(g,0),0);assert.equal(lookNames(g).length,sharedLook(g)?7:4);lookNames(g).forEach((q,k)=>{if(nightLook(g,k)){assert.equal(lookPrice(g,k),0);assert(!ownsLook(g,k));return}if(k)assert.equal(lookPrice(g,k),[0,20,40,60,80][lookRank(g,k)]);assert(tw(q)<=150,q)})}
 state.xp=starXP(0);let c=state.coins;assert(!takeLook(0,2));assert.equal(toast,'Opens at shop rank 2');assert.equal(state.coins,c);state.coins=19;assert(!takeLook(0,1));assert.equal(toast,'Save 1 more coins');assert.equal(state.coins,19);
 state.coins=100;assert(takeLook(0,1));assert.equal(state.coins,80);assert.equal(shopData().styles[0],1);assert(takeLook(0,0));assert(takeLook(0,1));assert.equal(state.coins,80,'Bought once');assert(valid(copy(state)));
 // Wallpaper and floors are one purchase for the counter and every room.
 assert(takeLook(1,1,roomNow()));assert.equal(roomNow().paper,1);assert.equal(shopData().styles[1],0,'Each place is dressed on its own');assert.equal(state.coins,60);assert(takeLook(1,1));assert.equal(shopData().styles[1],1);assert.equal(state.coins,60)}
 console.log('Prices, ranks and buying once passed');
 // ---- Older saves keep every look they could use, and anything already up. Each earlier rank keeps its own.
 {for(let [rep,rank] of [[0,1],[3,2],[6,3],[9,4],[18,6]]){let s=shopper(rep);s.styles[5]=3;let old=copy(state);delete old.looks;delete old.xp;old.rep=rep;assert(valid(old));state=restoreWorld(old);assert.equal(reputation(),rank);
 for(let g=0;g<7;g++)lookNames(g).forEach((q,k)=>{if(!nightLook(g,k))assert.equal(ownsLook(g,k),lookRank(g,k)<=rank||g===5&&k===3||!k,[rep,g,k].join())});let c=state.coins;assert(takeLook(5,3));assert.equal(state.coins,c);assert(valid(copy(state)));assert.deepEqual([...restoreWorld(copy(state)).looks],[...state.looks],'Only worked out once')}
 for(let bad of [[1,1],[0],[70],[4.5],[14],[16],[5],'x',[null]].slice(0,9)){shopper();let s=copy(state);s.looks=bad;let g=Array.isArray(bad)?bad[0]:0;if(g===14)assert(valid(s),'Sky stripe');else assert(!valid(s),JSON.stringify(bad))}
 shopper();let s=copy(state);s.street={...copy(shopData()),styles:[0,5,4,0,0,0,0]};assert(valid(s));for(let styles of [[4,0,0,0,0,0,0],[0,7,0,0,0,0,0],[0,0,0,0,5,0,0]]){s.street.styles=styles;assert(!valid(s))}
 // A room brings its own look with it.
 shopper();assert(!ownsLook(1,interiorRooms[1][3])||!interiorRooms[1][3]);state.interior.rooms.push({...copy(state.interior.rooms[0]),paper:interiorRooms[1][3],floor:interiorRooms[1][4],items:[]});assert(ownsLook(1,interiorRooms[1][3])&&ownsLook(2,interiorRooms[1][4]))}
 console.log('Older saves keep their looks passed');
 // ---- Three parts, one row of buttons, the same place on every page.
 {shopper(4);openShop('soil');draw();for(let [l,p] of [['For the counter','decor'],['For the shop floor','furnish'],['For the tank','shop'],['For the shop floor','furnish'],['For the counter','decor'],['For the tank','shop']]){let a=hits.filter(h=>h.label.startsWith('For the')).map(h=>[h.x,h.y].join());tap(l);assert.equal(panel,p);assert.deepEqual([...hits.filter(h=>h.label.startsWith('For the')).map(h=>[h.x,h.y].join())],[...a],p);assert(!has('Go back'),'Moving between the parts is not a step back')}
 openCounterShop();tap('My supplies');assert.equal(panel,'crate');tap('Buy supplies');assert.equal(panel,'shop');openFloor();dismiss();openFloorShop(0);tap('My supplies');assert.equal(panel,'crate');assert.equal(scene,'home','Supplies are for a tank');
 // Nothing opens before its menu does, and a first build sees only the tank.
 shopData().regulars=[0,0,0,0,0,0];state.menus={open:Object.keys(menuInfo).filter(k=>k!=='Decor'&&k!=='Floor'),fresh:[],news:[],at:clock};openShop('soil');for(let l of ['For the counter','For the shop floor']){toast='';tap(l);assert.equal(panel,'shop');assert(toast.length>4)}delete state.menus;
 state.menus={open:Object.keys(menuInfo),fresh:['Decor'],news:[],at:clock};panel='';openShop('soil');assert(sees('New'));tap('For the counter');assert(!isFresh('Decor'));delete state.menus;
 let t=tank();t.ever=false;t.pet=null;t.step=1;openShop('soil');assert(!has('For the counter')||!firstBuild(t));dismiss()}
 console.log('Three parts of one shop passed');
 // ---- Every page and every look, at every size. Looking never buys, saves or changes anything.
 {shopper(4,400);design();const had=()=>JSON.stringify([state.coins,state.looks,state.decor,shopData().styles,state.interior]),keep=had();every(()=>{for(let i=0;i<5;i++){openCounterShop();counterTab=i;let gs=counterTabs[i].slice(1);if(!gs.length)for(let k of keys(decor)){openCounterShop(k);layout()}for(let g of gs)lookNames(g).forEach((q,k)=>{lookPick=[g,k];layout()})}
 for(let i=0;i<8;i++){openFloorShop(i);layout();if(has('More items')){tap('More items');layout();tap('More items')}}openShop('toadstools');tap('Views');for(let k=0;k<4;k++){lookPick=[4,k];layout()}});
 assert.equal(tryLook,null);assert.equal(tryDecor,'');assert.equal(had(),keep,'Trying on is free');counterTab=0}
 // ---- Buying from each page, and Undo is never needed: a look can always be put back.
 {let s=shopper(4,300);openCounterShop();tap('Trim');tap('Marine');tap('Buy look');let k=s.styles[5];assert.equal(k,1);assert.equal(state.coins,280);assert(has('In use'));tap('Moss');assert(has('Use look'));tap('Use look');assert.equal(s.styles[5],0);assert.equal(state.coins,280);
 openShop('toadstools');tap('Views');tap(lookNames(4)[2]);tap('Buy look');assert.equal(s.styles[4],2);assert.equal(state.coins,240);
 openFloorShop(6);tap(wallpapers[4]);tap('Buy look');assert.equal(roomNow().paper,4);assert.equal(state.coins,200);openCounterShop();tap('Walls');tap(wallpapers[4]);tap('Use look');assert.equal(s.styles[1],4);assert.equal(state.coins,200);every(()=>{panel='';scene='room';layout();scene='home';layout();scene='bays';layout()});scene='room';
 openCounterShop('bunting');tap('Buy');assert(fitted('bunting'));tap('Store');assert(!fitted('bunting'));tap('Place');assert(fitted('bunting'));assert(valid(copy(state)));
 // A water tank has its own backdrops.
 tank().water=1;openShop('fishsign');tap('Backdrops');assert.equal(panel,'scenes');dismiss();delete tank().water;
 // Furniture bought here is placed on the shop floor.
 openShop('soil');tap('For the shop floor');tap('More kinds');tap('Seats');tap('Stool');tap('Buy');assert.equal(scene,'floor');assert(arranging);assert(valid(copy(state)));
 openCounterShop();tap('For the tank');assert.equal(scene,'home');assert.equal(arranging,null)}
 console.log('Pages, trying on, buying and placing passed');
 // ---- My shop is for the shop itself now.
 {shopper(4);openShopfront();every(layout);assert(!has('Style shop')&&!has('Decor tab'));for(let l of ['Rename','Ranks','Shopkeeper','Shop floor','Tank bays'])assert(has(l),l);dismiss()}
 console.log('One shop passed');
}
