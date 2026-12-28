// Runs the suites side by side and lists the ones that fail.
//   node tools/test.cjs                 every suite
//   node tools/test.cjs phase81 phase9  only these
//   node tools/test.cjs --twice         every suite, then again in another time zone. Do this before a release.
const {spawn}=require('node:child_process'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const root=path.join(__dirname,'..'),args=process.argv.slice(2),wanted=args.filter(a=>!a.startsWith('--')).map(a=>a.replace(/\.cjs$/,'')+'.cjs');
const all=fs.readdirSync(root).filter(f=>f.endsWith('.cjs')),unknown=wanted.filter(f=>!all.includes(f));
if(unknown.length){console.error('No such suite: '+unknown.join(', '));process.exit(1)}
// The slowest go first, so the last few do not keep the others waiting.
const slow=['phase310','phase330','phase320','phase6','phase8'].map(a=>a+'.cjs'),rank=f=>slow.includes(f)?slow.indexOf(f):slow.length;
const suites=(wanted.length?wanted:all).sort((a,b)=>rank(a)-rank(b)||a.localeCompare(b));
const LIMIT=6*60e3,failed=[];
function run(suite,zone){return new Promise(done=>{
 let out='',at=Date.now(),child=spawn(process.execPath,['-r',path.join(__dirname,'spill.cjs'),path.join(root,suite)],{cwd:root,env:{...process.env,...(zone&&{TZ:zone})}});
 let timer=setTimeout(()=>{out+='\nStopped after '+LIMIT/60e3+' minutes';child.kill('SIGKILL')},LIMIT);
 for(let s of [child.stdout,child.stderr])s.on('data',d=>{out+=d});
 child.on('close',code=>{clearTimeout(timer);let ok=code===0,took=((Date.now()-at)/1000).toFixed(1)+'s';
  console.log((ok?'PASS ':'FAIL ')+suite+' '+took+(zone?' '+zone:''));if(!ok){failed.push(suite);console.log(out.trim().split('\n').slice(-30).map(l=>'  '+l.slice(0,400)).join('\n'))}done()})
})}
(async()=>{
 for(let zone of args.includes('--twice')?['UTC','America/Los_Angeles']:['']){
  let queue=[...suites],at=Date.now(),before=failed.length;
  await Promise.all(Array.from({length:Math.max(1,os.availableParallelism())},async()=>{while(queue.length)await run(queue.shift(),zone)}));
  console.log((suites.length-(failed.length-before))+' of '+suites.length+' passed'+(zone?' in '+zone:'')+' in '+Math.round((Date.now()-at)/1000)+'s')
 }
 if(failed.length){console.log('Failed: '+[...new Set(failed)].join(', '));process.exitCode=1}
})();
