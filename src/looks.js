// Coats, shades and markings, and drawing a critter.
// Traits, partners, carried critters and eggs. Every one is checked like a resident at home.
// Pattern, marking colour, shade and detail. Critters from before 0.36.0 have none.
function validLook(l){return l==null||Array.isArray(l)&&l.length===4&&[6,5,5,4].every((m,i)=>Number.isInteger(l[i])&&l[i]>=0&&l[i]<m)}
function rollColour(r=Math.random()){
 return r<.65?0:r<.88?1:r<.97?2:r<.995?3:r<.9975?4:5
}
function palette(c){
 if(!c)return {};
 let shades=[null,['#7c372b','#b95932','#ec8844','#ffc685'],['#254695','#287bc9','#48bfdc','#95f5fa'],['#a2581e','#e79613','#ffcf36','#fff59c'],['#bd7a85','#edb8c5','#fff1e5','#fffafa'],['#19172a','#302a4a','#554665','#9389b6']][c];
 if(!shades)return {};
 let map={};['Ajd','BlerG','CmfoF','DygpE'].forEach((group,j)=>{for(let key of group)map[key]=shades[j]});return map
}
// Moonlit critters are a separate, much rarer look, drawn over whichever coat they carry.
const moonFur={};['Ajd','BlerG','CmfoF','DygpE'].forEach((group,j)=>{for(let key of group)moonFur[key]=['#474a94','#7f8fdc','#b9d2ff','#f4fbff'][j]});
// ---- Markings. p.look is [pattern, colour, shade, detail]. A critter without one keeps the plain look it always had.
// Where a species can be marked. keys are the body colours, body the boxes a pattern fills, mask the band over the eyes, star the forehead, feet the socks.
const patterns=['Plain','Spotted','Striped','Patched','Dappled','Lined'],inks=['Cream','Rust','Dusk','Rose','Teal'],shades=['Pale','Light','','Deep','Dark'],details=['','Socks','Mask','Star'];
const hide={
 Woodlouse:{keys:'DCBA',body:[[1,2,14,8]],mask:[15,4,19,5],star:[16,3],feet:[[1,8,14,9]]},
 Snail:{keys:'gfedc',body:[[1,2,10,10]],mask:[12,6,17,7],star:[14,5],feet:[[1,12,13,12]]},
 Cricket:{keys:'ymlj',body:[[3,3,13,9]],mask:[13,5,20,6],star:[15,4],feet:[[2,11,16,12]]},
 Ladybird:{keys:'pro',body:[[1,3,14,10]],mask:[15,4,19,5],star:[16,3],feet:[[2,9,13,10]]},
 Frog:{keys:'yml',body:[[6,2,12,5],[1,5,17,7],[1,8,4,12],[14,8,17,12]],mask:[2,3,16,4],star:[9,2],face:[[-1,0],[0,0],[1,0],[0,1]],feet:[[1,11,5,13],[13,11,17,13]]},
 'Sand lizard':{keys:'gfed',body:[[1,4,15,10]],mask:[11,3,19,4],star:[14,1],feet:[[2,10,20,13]]},
 Butterfly:{keys:'gfey',body:[[1,2,6,10],[12,2,17,10]],mask:[7,4,11,5],star:[9,4],face:[[-1,0],[0,0],[1,0]],feet:[[1,9,6,11],[12,9,17,11]]},
 Hedgehog:{keys:'edc',body:[[1,2,11,10]],mask:[12,6,17,7],star:[14,5],feet:[[4,12,13,12]]},
 Newt:{keys:'CBA',body:[[4,4,15,7]],mask:[15,5,21,6],star:[16,3],feet:[[4,9,17,10]]},
 Firefly:{keys:'DCBA',body:[[3,3,14,8]],mask:[15,5,19,6],star:[16,4],feet:[[9,8,15,8]]},
 'Field mouse':{keys:'fed',body:[[2,4,11,9]],mask:[13,5,19,6],star:[15,3],feet:[[4,10,13,12]]},
 Toad:{keys:'fedc',body:[[1,4,18,10]],mask:[2,3,17,4],star:[9,4],face:[[0,0],[1,0],[0,1],[1,1]],feet:[[1,10,4,11],[15,10,18,11]]},
 Spider:{keys:'iro',body:[[1,2,8,11]],mask:[10,6,16,7],star:[12,5],feet:[[10,2,19,3],[11,11,20,12]]},
 Gecko:{keys:'DCB',body:[[1,3,14,8]],mask:[11,2,20,3],star:[14,1],feet:[[3,11,19,13]]},
 'Hermit crab':{keys:'hDC',body:[[1,1,11,11]],mask:[14,6,20,7],star:[16,6],feet:[[10,10,21,13]]},
 Scorpion:{keys:'gfed',body:[[2,1,16,11]],mask:[13,8,17,10],star:[16,8],feet:[[3,12,16,13]]},
 Axolotl:{keys:'EF',body:[[1,3,9,9],[9,2,16,3]],mask:[9,4,17,5],star:[12,3],feet:[[5,9,13,10]]},
 Earthworm:{keys:'EFG',body:[[1,1,13,9],[13,5,19,9]],mask:[15,2,19,3],star:[16,1],feet:[[1,7,4,9]]},
 'Moss sprite':{keys:'ymlj',body:[[1,4,17,14]],mask:null,star:[9,6],face:[[-1,0],[0,0],[1,0],[0,1]],feet:[[5,16,14,16]]},
 'Ember drake':{keys:'oref',body:[[4,5,11,12]],mask:[12,5,20,6],star:[14,4],feet:[[4,13,13,14]]},
 Stickleback:{keys:'mlBCjA',body:[[5,3,14,6]],mask:[15,5,20,6],star:[14,4],feet:[[9,7,14,9]]},
 Minnow:{keys:'AeDh',body:[[5,3,14,6]],mask:[14,4,19,5],star:[14,3],feet:[[7,7,15,8]]},
 Bullhead:{keys:'edc',body:[[3,3,12,6]],mask:[13,3,20,4],star:[12,4],feet:[[9,7,15,10]]},
 Perch:{keys:'lmyja',body:[[5,4,15,8]],mask:[14,5,20,7],star:[14,5],feet:[[7,10,15,13]]},
 'Crucian carp':{keys:'efgd',body:[[5,3,15,9]],mask:[14,5,20,7],star:[13,4],feet:[[8,10,15,13]]},
 'Arctic char':{keys:'jloh',body:[[5,4,14,8]],mask:[13,4,19,6],star:[13,4],feet:[[8,9,15,11]]},
 Eel:{keys:'jly',body:[[1,2,17,8]],mask:[16,2,21,4],star:[15,3],feet:[[10,7,17,9]]},
 'Shore crab':{keys:'mly',body:[[5,7,16,12]],mask:null,star:[10,8],face:[[0,0],[1,0],[0,-1],[1,-1]],feet:[[0,0,6,7],[15,0,21,7]]},
 'Beadlet anemone':{keys:'ro',body:[[3,7,16,14]],mask:null,star:[9,8],feet:[[0,0,19,3]]},
 Shanny:{keys:'defg',body:[[6,2,15,7]],mask:[15,2,19,5],star:[15,2],feet:[[8,7,16,9]]},
 Starfish:{keys:'oef',body:[[7,2,14,16],[2,6,19,9]],mask:null,star:[10,3],feet:[[0,5,4,8],[18,5,21,8]]},
 Lumpsucker:{keys:'efg',body:[[5,2,15,7]],mask:[16,5,20,8],star:[13,4],feet:[[5,8,15,11]]},
 Seahorse:{keys:'efg',body:[[3,7,9,14]],mask:[6,2,12,4],star:[5,3],feet:[[6,15,11,18]]},
 'Stag beetle':{keys:'gfed',body:[[1,4,10,9]],mask:[15,8,19,9],star:[13,7],feet:[[2,11,8,12],[10,12,17,12]]},
 'Hazel dormouse':{keys:'gfed',body:[[5,3,14,10]],mask:[15,5,19,7],star:[14,4],feet:[[7,12,17,12]]},
 'Slow worm':{keys:'gfed',body:[[2,4,14,9]],mask:[14,1,19,2],star:[16,1],feet:[[8,9,16,10]]},
 'Leopard slug':{keys:'DCBA',body:[[2,5,15,8]],mask:[17,5,20,7],star:[13,6],feet:[[2,10,18,11]]},
 'Dart frog':{keys:'DCBA',body:[[3,4,14,12]],mask:[13,3,18,5],star:[14,1],feet:[[3,13,16,15]]},
 'Leaf insect':{keys:'ymlj',body:[[1,3,14,12]],mask:[15,6,18,9],star:[16,6],feet:[[2,0,13,1],[2,14,13,16]]},
 Chameleon:{keys:'ymlj',body:[[4,4,13,11]],mask:[14,5,20,8],star:[15,2],feet:[[6,13,16,15]]},
 'Giant millipede':{keys:'DCBA',body:[[0,1,15,7]],mask:[16,1,19,5],star:[17,5],feet:[[0,7,17,9]]},
 'Bearded dragon':{keys:'gfed',body:[[4,5,14,9]],mask:[12,2,20,3],star:[14,1],feet:[[5,11,9,12],[13,11,17,12]]},
 Jerboa:{keys:'gfe',body:[[5,8,14,14]],mask:[11,6,18,7],star:[13,7],feet:[[6,17,9,17],[8,18,12,18]]},
 'Desert beetle':{keys:'DCBA',body:[[1,1,13,7]],mask:[14,4,17,6],star:[15,4],feet:[[1,9,14,11]]},
 Tortoise:{keys:'gfe',body:[[1,1,15,8]],mask:[16,4,20,6],star:[18,4],feet:[[2,11,5,12],[11,11,14,12]]}
};
// Kinds are marked where the first of their group is, apart from these.
for(let b in breeds)for(let k of breeds[b])hide[k]={...hide[b]};
Object.assign(hide['Garden spider'],{keys:'rof'});Object.assign(hide['Wasp spider'],{keys:'fD'});
Object.assign(hide['Zebra spider'],{keys:'AD',body:[[1,1,9,9]],mask:[10,6,18,6],star:[14,1],feet:[[1,10,19,12]]});
for(let k of breeds.Butterfly)hide[k].keys='gfe';
for(let [k,a] of Object.entries({'Ninespine stickleback':'jlmA','Greek stickleback':'defg','Brook stickleback':'jlmy','Swamp minnow':'defg','Fathead minnow':'ABCD','Blackside dace':'degf','Alpine bullhead':'Ajlm','Mottled sculpin':'dfcb','Lez bullhead':'BCD',
 Ruffe:'cdfb','Yellow perch':'mlyj',Asprete:'BCAD',Tench:'ljmy',Goldfish:'efgd','Gengoro-buna':'BCAD','Brook trout':'jloy','Windermere charr':'BACo','Bull trout':'BCAD','American eel':'efg','Japanese eel':'ABD','Longfin eel':'ljm',
 'Edible crab':'efd','Velvet crab':'mly','Sally Lightfoot':'rog','Snakelocks anemone':'mlj','Dahlia anemone':'lmj','Starlet anemone':'DCB','Tompot blenny':'fed','Montagu\'s blenny':'lmj','Butterfly blenny':'efdg','Cushion star':'mly','Ochre star':'oeg','Sunflower star':'oge','Pacific lumpsucker':'mly','Spiny lumpsucker':'BCAD','Smooth lumpsucker':'BCAD','Knysna seahorse':'feg','White\'s seahorse':'feg','Big-belly seahorse':'feg'}))hide[k].keys=a;
hide.Asprete.body=[[4,6,16,9]];hide.Asprete.feet=[[7,9,15,12]];
hide.Swallowtail.body=[[1,2,6,11],[12,2,17,11]];
// Poses that are drawn differently from the ordinary sprite.
Object.assign(hide,{'Giant millipede curled':{keys:'DCBA',body:[[1,1,13,13]]},'Jerboa curled':{keys:'gfe',body:[[2,1,12,8]]},'Tortoise curled':{keys:'gfe',body:[[1,1,15,8]]},'Desert beetle upside down':{keys:'DCBA',body:[[1,4,13,10]]},'Curled hedgehog':{keys:'edc',body:[[1,2,17,12]]},'Hidden crab':{keys:'hDC',body:[[1,1,11,11]]},'Common lizard flat':{keys:'gfed',body:[[4,2,18,7]]},'Hazel dormouse curled':{keys:'gfed',body:[[1,1,11,10]]},'Slow worm curled':{keys:'gfed',body:[[2,1,15,11]]},'Leopard slug curled':{keys:'DCBA',body:[[2,1,14,4]]}});
// Who curls up, or draws in its feelers, to sleep.
const curlers=['Hazel dormouse','Slow worm','Leopard slug','Giant millipede','Jerboa','Tortoise'];
// Chances in the wild, out of 100, and how a critter's look reads.
const lookOdds=[[24,21,18,16,13,8],[20,20,20,20,20],[7,20,46,20,7],[48,24,10,18]];
const lookParts=['Pattern','Marking colour','Shade','Detail'];
function rollPart(j,kind){let r=Math.random()*100,list=lookOdds[j],i=0;while(i<list.length-1&&r>=list[i])r-=list[i++];return j===3&&i===2&&!hide[kind].mask?3:i}
const rollLook=kind=>[0,1,2,3].map(j=>rollPart(j,kind));
// Each part comes from one parent, now and then from neither. A parent from before markings may be hiding some.
function childLook(a,b){
 let gene=(p,j)=>p.look?p.look[j]:Math.random()<.5?[0,rollPart(1,p.kind),2,0][j]:rollPart(j,p.kind);
 return [0,1,2,3].map(j=>{let r=Math.random();return r<.42?gene(a,j):r<.84?gene(b,j):rollPart(j,a.kind)})
}
const detailWord=(p,d)=>d===1&&isFish(p.kind)?p.kind==='Shore crab'?'Claw marks':p.kind==='Beadlet anemone'||p.kind==='Starfish'?'Bright tips':p.kind==='Seahorse'?'Tail marks':'Fin marks':details[d],detailName=p=>p.look?.[3]?detailWord(p,p.look[3]):'';
// 'Spotted with Socks'. Short enough for a line beside a portrait.
function lookName(p){let l=p.look;if(!l||!l[0]&&!l[3])return 'Plain';return !l[3]?patterns[l[0]]:!l[0]?(l[3]===1?'With '+detailName(p):'With a '+detailName(p)):patterns[l[0]]+' with '+(l[3]===1?'':'a ')+detailName(p)}
// Two tones each, for shaded and lit pixels. The second pair is used where the first would not show against the coat.
const inkTones=[[['#e3c48f','#fff4d6'],['#a8743f','#cf9f63']],[['#8a3420','#c4562f'],['#54201d','#7a3022']],[['#2c2440','#4a3d66'],['#8d83ad','#b9b0d6']],[['#bd5276','#f093ab'],['#85305a','#ab4470']],[['#1f6470','#4db0ad'],['#a6e6dc','#d3faf0']]];
const rgb=c=>{c=P[c]||c;return [1,3,5].map(i=>parseInt(c.slice(i,i+2),16))},hex=a=>'#'+a.map(v=>clamp(round(v),0,255).toString(16).padStart(2,'0')).join('');
const apart=(a,b)=>{let x=rgb(a),y=rgb(b);return Math.hypot((x[0]-y[0])*.8,(x[1]-y[1])*1.2,(x[2]-y[2])*.6)};
const inBox=(i,j,[a,b,c,d])=>i>=a&&i<=c&&j>=b&&j<=d;
// Which pixels a pattern covers. Worked out once for each species, pattern and layout.
// Critters drawn from the front are marked the same on both sides.
const LAYOUTS=16,markCache={},facing=['Frog','Toad','Butterfly','Moss sprite','Shore crab','Beadlet anemone','Starfish',...breeds.Frog,...breeds.Butterfly];
function markPixels(kind,pattern,lay){
 let id=kind+pattern+'/'+lay;if(markCache[id])return markCache[id];
 let h=hide[kind],rows=sprites[kind],R=rng(lay*97+kind.length*31+pattern*7+5),out=new Set(),at=(i,j)=>rows[j]?.[i]||'.';
 let near=(i,j)=>[-1,0,1].some(a=>[-1,0,1].some(b=>at(i+a,j+b)==='w'&&!h.keys.includes('w'))),free=(i,j)=>h.keys.includes(at(i,j))&&h.body.some(b=>inBox(i,j,b))&&!near(i,j),all=[];
 rows.forEach((row,j)=>{for(let i=0;i<row.length;i++)if(free(i,j))all.push([i,j])});
 let put=(i,j)=>{if(free(i,j))out.add(i+','+j)};
 if(pattern===1){
 let pool=all.slice(),got=[];for(let i=pool.length-1;i>0;i--){let k=R(i+1);[pool[i],pool[k]]=[pool[k],pool[i]]}
 for(let [i,j] of pool){if(got.length>5||got.some(([a,b])=>max(abs(a-i),abs(b-j)*1.2)<3.6))continue;if(![[1,0],[0,1]].every(([a,b])=>free(i+a,j+b))&&got.length<3)continue;got.push([i,j]);put(i,j);put(i+1,j);if(R(3)){put(i,j+1);put(i+1,j+1)}}
 }else if(pattern===2){
 let gap=3+lay%2,lean=[0,.35,-.35,.35][floor(lay/2)%4],off=floor(lay/4);for(let [i,j] of all)if(((round(i+j*lean)+off)%(gap+1)+gap+1)%(gap+1)===0)put(i,j)
 }else if(pattern===3){
 let n=2+lay%2,got=[],pool=['Shore crab','Beadlet anemone','Starfish'].includes(kind)?all.filter(a=>a[0]<10):all;for(let t=0;t<60&&got.length<n;t++){let q=pool[R(pool.length)];if(q&&got.every(a=>Math.hypot(a[0]-q[0],(a[1]-q[1])*1.3)>5.5))got.push([...q,2.1+R(12)/10,1.6+R(9)/10])}
 for(let [i,j] of all)if(got.some(([a,b,u,v])=>((i-a)/u)**2+((j-b)/v)**2<=1))put(i,j)
 }else if(pattern===4){
 for(let [i,j] of all)if((i+lay+(j%2?2:0))%4===0&&(i*7+j*13+lay)%5)put(i,j)
 }else if(pattern===5){
 // Whole, broken into dashes, or stopping short of both ends.
 let deep=1+lay%2,cut=floor(lay/2)%4;for(let b of h.body)for(let i=b[0];i<=b[2];i++){let n=0,j=i-b[0];if(cut===1&&j%4===3||cut===2&&j%5===1||cut===3&&b[2]-b[0]>6&&(j<2||b[2]-i<2))continue;for(let j=b[1];j<=b[3]&&n<deep;j++)if(free(i,j)){put(i,j);n++}}
 }
 let list=[...out].map(a=>a.split(',').map(Number)),w=rows[0].length;
 if(facing.includes(kind)){list=list.filter(a=>a[0]<w/2);list=[...list,...list.map(([i,j])=>[w-1-i,j]).filter(([i,j])=>i>=w/2&&free(i,j))]}
 return markCache[id]=list
}
function detailPixels(kind,detail){
 let id=kind+'*'+detail;if(markCache[id])return markCache[id];
 let h=hide[kind],out=[];
 if(detail===3){let [i,j]=h.star;out=(h.face||[[0,0],[1,0],[0,1],[1,1]]).map(([a,b])=>[i+a,j+b]).filter(([i,j])=>!'k.w'.includes(sprites[kind][j]?.[i]||'.'))}
 else if(detail&&(detail===1||h.mask))sprites[kind].forEach((row,j)=>{for(let i=0;i<row.length;i++)if((detail===1?h.feet.some(b=>inBox(i,j,b)):inBox(i,j,h.mask))&&!'k.'.includes(row[i])&&(detail===1||row[i]!=='w'))out.push([i,j])});
 return markCache[id]=out
}
// A stretched worm keeps its markings: each one stays in its column, as far from the back as before.
function stretched(list,pose){
 let top=(rows,i)=>rows.findIndex(r=>r[i]&&!'k.'.includes(r[i])),A=sprites.Earthworm,B=sprites['Earthworm long'],key='long'+pose;
 return markCache[key]??=list.map(([i,j])=>[i,top(B,i)<0?-1:j-top(A,i)+top(B,i)])
}
// The coat, a little lighter or darker. Moonlit fur is always the same.
const shadeCache={},coatKeys='AjdBlerGCmfoFDygpE',shadeTo=[['#fff4de',.3],['#fff4de',.15],null,['#221630',.14],['#221630',.27]];
// Each kind has natural colours of its own under the coat. A grown male moor frog turns blue in spring.
const NONE={};
function tintId(p){let id=idOf(p);return id==='Moor frog'&&!(p.gender==='Male'&&p.born!=null&&stage(p)==='Adult'&&seasonOf(now())===0)?'Moor frog brown':id}
const tintOf=p=>tints[tintId(p)]||NONE;
function furOf(p){
 if(p.moonlit)return moonFur;
 let fur=palette(p.coat),q=shadeTo[p.look?.[2]??2];if(!q)return fur;
 let own=p.coat?NONE:tintOf(p);
 return shadeCache[(own===NONE?'':tintId(p))+((p.coat||0)*5+p.look[2])]??=Object.fromEntries([...coatKeys].map(k=>{let t=rgb(q[0]);return [k,hex(rgb(fur[k]||own[k]||k).map((v,i)=>v+(t[i]-v)*q[1]))]}))
}
const moonInk=['#d99a2b','#ffd95e'],moonMask=['#23265c','#3a3f86'];
function markArt(p,id,x,y,s,flip,swap={}){
 if(!p.look)return;
 let [pattern,ink,,detail]=p.look,rows=sprites[id];if(!pattern&&!detail)return;
 let me=idOf(p),own=hide[id]?id:me,h=hide[own],w=Math.max(...rows.map(r=>r.length)),long=id==='Earthworm long',lay=(p.seed||0)%LAYOUTS;x=round(x-w*s/2);y=round(y-rows.length*s/2);
 let real=k=>swap[k]||P[k],mid=real(h.keys[floor(h.keys.length/2)]);
 let draw=(list,tones,keys)=>{for(let [i,j] of list){let k=rows[j]?.[i];if(k&&k!=='k'&&k!=='.'&&(!keys||keys.includes(k)))rect(x+(flip?w-i-1:i)*s,y+j*s,s,s,tones['DygpEhwCmfoF'.includes(k)?1:0])}};
 if(pattern){
 let list=markPixels(own,pattern,lay),pair=inkTones[ink];if(long)list=stretched(list,pattern+'/'+lay);
 draw(list,p.moonlit?moonInk:min(apart(pair[0][0],mid),apart(pair[0][1],mid))>62?pair[0]:pair[1],h.keys);
 if(p.moonlit)alpha(.22+.22*sin(T*1.6),()=>draw(list,['#ffd95e','#fff6c9'],h.keys))
 }
 if(!detail||own!==me)return;
 // Tones that show against the part they cover, which can be a different colour from the body.
 let list=detailPixels(me,detail);if(!list.length)return;
 let base=sprites[me][list[0][1]][list[0][0]],k=real(base)||mid;if(long)list=stretched(list,'*'+detail);
 draw(list,detail===2?p.moonlit?moonMask:apart(k,'#3a2d48')>95?['#2c2440','#54456e']:['#8d83ad','#b9b0d6']:p.moonlit?moonInk:apart(k,'#fff4d6')>62?['#f1dcae','#fff4d6']:['#7a4a34','#a36a44'])
}
// ---- One critter's look, part by part.
let trueColours=false,lookAt=null;
function openLook(p){lookAt=p;trueColours=false;show('look')}
function lookView(){
 let p=lookAt;if(!p)return dismiss();
 let y=modalBox(p.moonlit?333:307,(p.name?p.name+'\'s':'Its')+' look'),x=X-85,moon=p.moonlit&&!trueColours;
 frame(x,y,170,86,moon?'#2b2f66':'t',moon?'z':'n','v');ctx.save();ctx.beginPath();ctx.rect(x+3,y+3,164,79);ctx.clip();
 if(isFish(p.kind))riverScene(x+3,y+3,164,79,moon,p.kind);else{oval(X,y+40,70,36,moon?'#4f58a8':'u');for(let j=0;j<12;j++)oval(x+5+j*15,y+78,9,9+round(sin(j*2)*4),moon?'#2f5f7a':'j');rect(x,y+72,170,14,moon?'#417f93':'l');oval(X,y+72,40,4,moon?'#2f5f7a':'j');for(let j=0;j<9;j++)fern(x+8+j*19,y+83,3,60+j)}
 petSprite({kind:p.kind,breed:p.breed,coat:p.coat,look:p.look,seed:p.seed,...(moon&&{moonlit:true})},X,y+42+round(sin(T*2)),4,false,{},false);ctx.restore();
 txt((moon?'Moonlit':coats[p.coat||0])+' '+kindOf(p),X,y+93,'j');if(moon)moonLink(X,y+89);txt(lookName(p),X,y+105,'b');
 let l=p.look||[0,0,2,0],bare=!l[0],rows=[['Coat',coats[p.coat||0],oneIn(coatOdds[p.coat||0])],['Pattern',patterns[l[0]],oneIn(lookOdds[0][l[0]])],['Markings',bare?'Hidden '+inks[l[1]].toLowerCase():inks[l[1]],oneIn(20)],['Shade',shades[l[2]]||'Usual',oneIn(lookOdds[2][l[2]])],['Detail',detailWord(p,l[3])||'None',oneIn(lookOdds[3][l[3]])]];
 if(!p.look)rows[2]=['Markings','Unknown','?'];
 rows.forEach(([a,b,c],i)=>{let v=y+118+i*18;frame(x,v,170,17,'w','d','g');txt(a,x+8,v+5,'c','left');txt(b,x+66,v+5,'b','left');txt(c,X+79,v+5,+c.slice(5)>10?'r':'j','right')});
 if(p.moonlit){
 txt('Real colours can pass to its young.',X,y+214,'c');btn(trueColours?'See by moonlight':'See its real colours',x,y+227,170,28,()=>trueColours=!trueColours,'dark','moon');btn('Done',x,y+260,170,27,dismiss,'green')
 }else{textBlock(!p.look?'It came before markings did. Its young may surprise you.':'1 in 5 means one of every five in the wild has it. Young mix both parents.',X,y+211,164,'c');btn('Done',x,y+237,170,27,dismiss,'green')}
}
// The words that open it, underlined.
function lookLink(p,s,x,y){txt(s,x,y,p.moonlit?'z':'b');rect(round(x-tw(s)/2),y+9,tw(s),1,p.moonlit?'z':'d');hit('See its look',x-54,y-4,108,16,()=>openLook(p))}
function moonDust(x,y,s,seed){
 for(let i=0;i<4;i++){
 let a=T*.7+seed+i*1.57,u=round(x+cos(a)*10*s),v=round(y+sin(a*1.3)*7*s),big=sin(T*3+i*2)>.2;
 rect(u,v,1,1,'w');if(big){rect(u-1,v,3,1,'x');rect(u,v-1,1,3,'x');dot(u,v,'w')}
 }
}
// A firefly's light. It goes out while the firefly sleeps.
function glowArt(x,y,s,power){
 if(power<=0)return;
 let dark=clockPhase()==='Day'?.6:1;
 [[15,7,'m',.1],[11,5,'y',.17],[7,3,'g',.3],[4,2,'h',.5]].forEach(([a,b,c,o])=>alpha(o*dark*(.4+.6*power),()=>oval(x,y,round((a+b*power)*s*.8),round((a+b*power)*s*.68),c)))
}
// Living residents close their eyes whenever they sleep, in every view. Album pages have no birth time and stay awake.
function petSprite(p,x,y,s=1,flip=false,swap={},asleep=p.born!=null&&sleepAt(p,now())){
 let id=idOf(p),alive=p.born!=null,beat=T+(p.seed||0)%7;
 if(p.pose!=null)id+=p.pose;else if(p.kind==='Butterfly'&&(asleep||alive&&beat%1.1<.3))id+=' rest';
 if(p.pose==null&&asleep&&curlers.includes(p.kind))id+=' curled';
 else if(p.pose==null&&alive&&isGrub(p))return grubArt(p,x,y,s,flip,swap,asleep);
 else if(p.pose==null&&(asleep||alive&&beat%5.3<.15))id+=asleep&&p.kind==='Beadlet anemone'?' closed':' eyes shut';
 if(p.kind==='Ember drake'&&alive&&!asleep)alpha((clockPhase()==='Day'?.07:.15)+.04*sin(T*5),()=>{oval(x,y,round(14*s),round(10*s),'o');oval(x,y,round(9*s),round(7*s),'g')});
 if(p.kind==='Firefly'&&alive)glowArt(x+(flip?7:-7)*s,y+3*s,s,asleep?0:.55+.45*sin(T*2.2+(p.seed||0)));
 if(p.moonlit)alpha(.3+.08*sin(T*2),()=>{oval(x,y,round(11*s),round(8*s),'#c9d4ff');oval(x,y,round(8*s),round(6*s),'#f4fbff')});
 {let fur=furOf(p);swap={...tintOf(p),...swap};spr(id,x,y,s,flip,{...swap,...fur,...(p.kind==='Firefly'&&asleep?{h:'e',w:'f'}:{})});markArt(p,id,x,y,s,flip,{...swap,...fur})}
 if(p.moonlit)moonDust(x,y,s,(p.seed||0)%7);
 else if(p.coat>=3&&sin(T*2+p.coat)>.5){rect(x+6*s,y-6*s,1,5,'w');rect(x+6*s-2,y-6*s+2,5,1,'g')}
}
// The colours of a species that the player has owned, as six beads. Those still to find are empty.
const beads=[['#77806f','#c3c9a8'],['#b95932','#ffc685'],['#287bc9','#95f5fa'],['#e79613','#fff59c'],['#edb8c5','#fffafa'],['#302a4a','#9389b6']];
// A page from before colours were kept counts as Classic.
const coloursOf=k=>state.log?.[k]?state.log[k].colours||[0]:[];
function coatBeads(k,x,y){
 let got=coloursOf(k);
 beads.forEach(([a,b],i)=>{let u=x+i*8,on=got.includes(i);rect(u+1,y,4,6,on?a:'#6d6176');rect(u,y+1,6,4,on?a:'#6d6176');rect(u+1,y+1,on?2:4,on?2:4,on?b:'#2c2440')})
}
function openColours(k){colourPage=max(0,kinds.filter(q=>state.known.includes(q)).indexOf(k));show('colours')}
function coloursView(){
 let list=kinds.filter(k=>state.known.includes(k)),k=list[colourPage]||list[0],y=modalBox(311,'Colour album');
 if(!k){textBlock('Each critter has its own colour for life. Catch your first one to start this album.',X,y+46,154);btn('Field book',X-80,y+220,160,28,()=>show('book'));return}
 let found=coloursOf(k);
 txt(k+'   '+found.length+'/6',X,y+2,'j');spr('moon',X+72,y+6,1,false,{w:state.log?.[k]?.moonlit?'z':'p'});hit('Moonlit '+(state.log?.[k]?.moonlit?'found':'not found'),X+60,y-3,24,18,()=>openAlbum('colours',k));
 coats.forEach((s,j)=>{
 let v=y+19+64*floor(j/2),u=X-84+j%2*85,seen=found.includes(j);
 frame(u,v,82,61,seen?'w':'h','d','w');
 if(seen)petSprite({kind:k,coat:j},u+41,v+19,2);
 else spr(k,u+41,v+19,2,false,Object.fromEntries(keys(P).map(c=>[c,'b'])));
 txt(seen?s:'???',u+41,v+37,'b');txt(oneIn(coatOdds[j]),u+41,v+48,'c')
 });
 btn('Next species',X-84,y+215,168,24,()=>colourPage=(colourPage+1)%list.length,'gold');
 btn('Field book',X-84,y+244,168,23,()=>show('book'))
}
