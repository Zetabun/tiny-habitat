// Run with node phase900.cjs. The pictures and letters redrawn in 0.90.0: none of the first ones is back, sizes and colour keys hold, and the letters can be told apart.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),{createHash}=require('node:crypto');
const src=fs.readFileSync(__dirname+'/dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const nil=()=>{},g={fillRect:nil,save:nil,restore:nil,drawImage:nil,beginPath:nil,clip:nil,rect:nil},el={getContext:()=>g,style:{},append:nil,replaceChildren:nil,getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),setPointerCapture:nil,setAttribute:nil};
// Fingerprints of the 72 pictures in version 0.5.1.
const first='023c2f12a7 02ad51ff21 02d3b026a6 03c2ca4c64 04d2ee30bd 0b41c0d4fb 0decb1f992 18fd9d8765 1a324f84e9 256df142bf 26a55910d1 26ca00f3b0 2bbd3b0081 352ca06762 35b92c3595 385baec1ed 395aa3def4 397b1af53b 39a5032e3b 426d6a0536 47294a34eb 49f43cf38c 4f3017919e 4f94ec4e75 5186c03f99 520cd792f0 5a2bf729f1 5d7e14d763 5da642795c 5f7eb0d8fa 63bce0c022 6bda1aef6f 7196276fdf 7348bc54ea 76da02ef2b 7c7f0e59d4 8044de9039 8516e5944d 87ec64df0b 8865b6e5a8 8c4ff3e1df 8d44414d1f 913bd98987 999d073f26 9bfb01289a a4d66457ea aa6aa52234 af42531faf afbed625fe b4f2057681 ba7818ffdf c5c3939063 c772c0f631 ce2dc92449 d57f443c2e d8ecd96eee d94fe7d915 e01973eaef e07cce81bb e206b45628 e4eb7bc0e5 e9a4f9c0da eb35a5902b ed385b218d f0baa7c347 f231b3e1f5 f43a4c97d8 f461d79173 f51ac18125 f52c70a58b f71d875388 fa36600da0'.split(' ');
const print=rows=>createHash('sha1').update(rows.join(' ')).digest('hex').slice(0,10);
vm.runInNewContext(src+'\n('+run+')()',{console,assert,first,print,window:{},navigator:{},innerWidth:320,innerHeight:568,requestAnimationFrame:nil,setTimeout:nil,clearTimeout:nil,document:{querySelector:()=>el,createElement:()=>({...el}),addEventListener:nil},addEventListener:nil,localStorage:{getItem:()=>null,setItem:nil}});
function run(){
 // No early picture is still here under any name.
 assert.equal(first.length,72);
 for(let k in sprites)assert(!first.includes(print(sprites[k])),k+' is a picture from 0.5.1');
 // Every redrawn picture keeps its size, so that nothing around it moves, and uses only the shared colours.
 const size={coin:[11,11],gear:[11,13],sound:[11,11],heart:[11,8],drop:[11,11],leaf:[11,11],book:[12,14],shop:[14,13],crate:[14,12],care:[13,12],bays:[13,11],lock:[11,12],soil:[12,12],water:[12,11],grass:[13,9],flower:[12,12],log:[13,9],pond:[13,8],sand:[12,12],sun:[11,11],temp:[9,10],brush:[12,11],bridge:[15,10],lantern:[11,12],hut:[15,14],cave:[15,10],nest:[15,9],acorn:[13,13],tent:[14,11],pot:[15,10],stump:[14,11],caphouse:[15,13],frond:[14,12],berry:[13,11],reeds:[12,12],cactus:[12,13],clover:[11,10],shroom:[13,11],arch:[14,11],prism:[13,11],shellEgg:[11,11],basketTrap:[13,10],meshTrap:[13,10],boxTrap:[13,10],worm:[13,7],aphid:[9,8],blueFly:[11,10],larva:[11,7],softBrush:[12,12],dipNet:[13,11],sponge:[10,8],rake:[10,10],weed:[11,10],scoop:[10,10],ribbon:[10,11],lily:[11,11],feedplant:[12,11],bug:[11,7],tuft:[12,7],sprig:[12,10]};
 assert.equal(keys(size).length,60);
 for(let k in size){let a=sprites[k],[w,h]=size[k];assert.equal(a.length,h,k+' height');for(let r of a){assert.equal(r.length,w,k+' width');for(let c of r)assert(c==='.'||P[c],k+' uses '+c)}}
 // The game recolours these, so their own colours must stay in them.
 for(let [k,cs] of [['heart','roi'],['shellEgg','ghwf'],['log','dc']])for(let c of cs)assert(sprites[k].join('').includes(c),k+' needs '+c);
 // Letters keep their widths.
 const wide={5:'ABCDEFGHJKLMNOPQRSTUVWXYZmvwx023456789?&%',4:'abcdefghknopqsuyz',3:'Ijrt1',2:'l',1:'i.'};
 for(let n in wide)for(let c of wide[n])assert.equal(tw(c),+n,c+' width');
 // No two letters or numbers look the same, apart from O and 0.
 const seen={};for(let c of 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz123456789?&%'){let k=F[c].join('|');assert(!seen[k],c+' looks like '+seen[k]);seen[k]=c}
 // The small f has a crossbar below its top, unlike a capital F, and it starts away from the left edge.
 let rows=F.f[1];assert(!(rows[0]&8)&&rows[0]&&rows[3]>rows[1],'the small f reads as one');
 for(let c of 'gjpqy')assert(F[c][1].length>7,c+' hangs below the line');
 console.log('Phase 90 passed: fresh pictures, sizes, colours and letters')
}
