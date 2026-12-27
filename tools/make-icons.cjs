// Redraws the app icons from the game's own frog. Needs Playwright: node tools/make-icons.cjs
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path'),dist=path.join(__dirname,'..','dist');
(async()=>{
 const b=await chromium.launch(),p=await b.newPage();
 await p.goto('file://'+path.join(dist,'index.html'));
 await p.evaluate(()=>{requestAnimationFrame=()=>0});
 // File size, then the pixel grid it is drawn on. Each is a whole number of times larger, so edges stay crisp.
 for(const [size,n] of [[180,90],[192,96],[512,128]]){
 const url=await p.evaluate(([size,n])=>{
 const small=document.createElement('canvas');small.width=small.height=n;const main=ctx,c=n/2;let out;
 try{
 ctx=small.getContext('2d');T=0;
 // A bright greenhouse glow, then deep leaves around the edge and a pond below.
 rect(0,0,n,n,'#2f8f6e');for(let [a,k] of [[46,'#46a878'],[37,'#6cc48a'],[28,'#a3dca0'],[19,'#dcf0b4']])oval(c,c-8,a,a,k);
 for(let i=0;i<12;i++){let q=i*Math.PI/6+.26;for(let r=20;r<n*.75;r+=1)alpha(.16,()=>rect(c+cos(q)*r-1-r/22,c-8+sin(q)*r-1-r/22,2+r/11,2+r/11,'h'))}
 for(let i=0;i<9;i++){let u=(i+.5)*n/9;grove(u,-2+abs(i-4)*1.6,10,i+30)}
 for(let d of [-1,1]){grove(c+d*(c+1),c-14,10,60+d);grove(c+d*(c+3),c+6,10,70+d)}
 let water=c+20;rect(0,water,n,n-water,'z');rect(0,water,n,2,'x');rect(0,water+2,n,5,'q');rect(0,water+7,n,8,'s');
 let ran=rng(11);for(let v=water+5;v<n;v+=3)for(let i=0;i<2;i++)rect(ran(n),v+i,5+ran(6),1,ran(3)?'q':'x');
 oval(c,c+29,41,9,'n');oval(c,c+27,40,8,'j');oval(c-2,c+26,36,6,'l');oval(c-6,c+25,25,3,'m');
 drawing('bigFrog',c,c+2);
 for(let [u,k] of [[c-35,'w'],[c+35,'i']]){bloom(u,c+25,k,3)}
 const big=document.createElement('canvas');big.width=big.height=size;const g=big.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#2f8f6e';g.fillRect(0,0,size,size);g.drawImage(small,0,0,size,size);out=big.toDataURL('image/png')
 }finally{ctx=main}
 return out},[size,n]);
 // A page screenshot is saved without an alpha channel, which is what iOS expects.
 const q=await b.newPage({viewport:{width:size,height:size}});await q.setContent('<style>body{margin:0}img{display:block}</style><img src="'+url+'">');
 await q.screenshot({path:path.join(dist,size===180?'apple-touch-icon.png':'icon-'+size+'.png')});await q.close()
 }
 await b.close()
})();
