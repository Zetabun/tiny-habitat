// Joins the files in src into the one page players open, dist/index.html.
//   node tools/build.cjs                  build it
//   node tools/build.cjs --check          say if dist is out of date, and change nothing
//   node tools/build.cjs --where NAME     which file has a function or constant, or the line NUMBER from a test error
const fs=require('node:fs'),path=require('node:path'),root=path.join(__dirname,'..'),src=path.join(root,'src'),page=path.join(root,'dist/index.html');
// Files join in this order. Functions work from anywhere, but a value used while the page is loading must come first.
const ORDER=`
draw sprites scenery supplies-data hideouts critters-data real-life-data collections-data shop-data weeks-data traits menus-open version
saves photos pictures spare offline temperature moonlamp reserve pairs helpers time building incubator screen keeper menus hints shelves
camera pond care underground buried tank-view water-tank sea-tank water-plants seasons tank-floor behaviour signatures habits fish-habits shoal water-life land-toys pairs-together watching bays play job-feel fish-care nature-weeks week-trips weather counter fieldbook
sound fanfares store water settings meals growing terrarium looks family-tree moonlit visitors stories shopfront shop-floor shop-styles back-garden yard-work crows decorations special-pieces experience garden-life far-garden garden-design garden-use garden-callers winter-garden plot-finds grow-plots rare-plants plant-life pond-book cards mind habitat-fit home-rewards tank-sets earning photo-challenges open-days surveys wild-year critter-cam wishes wild-news long-watch calls pals party neighbours today introductions help-book
trapping fishing keep-away first-start map old-wood old-stories rainforest carrier conservation newcomers reserve-land reserve-walk wild-guests lookout expedition desert panels bait comfort report input
`.trim().split(/\s+/);
const MARK='/* game */\n';
function build(){
 const found=fs.readdirSync(src).filter(f=>f.endsWith('.js')).map(f=>f.slice(0,-3)),lost=found.filter(f=>!ORDER.includes(f)),gone=ORDER.filter(f=>!found.includes(f));
 if(lost.length)throw Error('Add these to ORDER in tools/build.cjs: '+lost.join(', '));
 if(gone.length)throw Error('Missing from src: '+gone.join(', '));
 const shell=fs.readFileSync(path.join(src,'page.html'),'utf8'),at=[];if(shell.split(MARK).length!==2)throw Error('src/page.html needs one line that says '+MARK.trim());
 // Line numbers count from the script tag, as test errors do.
 let line=2,code='';for(const f of ORDER){const text=fs.readFileSync(path.join(src,f+'.js'),'utf8');if(!text.endsWith('\n'))throw Error(f+'.js must end with a new line');at.push([f,line]);line+=text.split('\n').length-1;code+=text}
 // Every file shares one scope, so a second function of the same name would quietly replace the first.
 const names=[...code.matchAll(/^(?:async )?function (\w+)/gm)].map(m=>m[1]),twice=names.filter((n,i)=>names.indexOf(n)!==i);
 if(twice.length)throw Error('Two functions share a name: '+twice.join(', '));
 return {html:shell.replace(MARK,()=>code),at}
}
module.exports={build,ORDER};
if(require.main===module){
 const {html,at}=build(),args=process.argv.slice(2);
 if(args[0]==='--check'){const ok=fs.readFileSync(page,'utf8')===html;console.log(ok?'dist/index.html is up to date':'dist/index.html is out of date. Run node tools/build.cjs');process.exitCode=ok?0:1}
 else if(args[0]==='--where'){
  for(const what of args.slice(1)){
   if(/^\d+$/.test(what)){const hit=at.findLast(a=>a[1]<=+what);console.log(hit?'src/'+hit[0]+'.js:'+(what-hit[1]+1):'That line is in src/page.html');continue}
   const name=new RegExp('function '+what+'\\b|(?:^|[ ,;])'+what+'=|\\bart\\(.'+what+'.,');let any=false;
   for(const f of ORDER)fs.readFileSync(path.join(src,f+'.js'),'utf8').split('\n').forEach((l,i)=>{if(/^(async function|function|const|let|art|for|Object| |$)/.test(l)&&!l.startsWith(' ')&&name.test(l)){any=true;console.log('src/'+f+'.js:'+(i+1)+'  '+l.slice(0,110))}});
   if(!any)console.log('Nothing called '+what)
  }
 }
 else{fs.writeFileSync(page,html);console.log('Built dist/index.html, '+Math.round(html.length/1024)+' KB from '+ORDER.length+' files')}
}
