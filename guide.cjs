// Run with node guide.cjs. The page is built from src, and the routing table in AGENTS.md is right: every name, history section and suite in it must exist, and every suite must be listed.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const guide=read('AGENTS.md'),game=read('dist/index.html'),history=read('docs/HISTORY.md'),readme=read('README.md'),version=game.match(/const VERSION='([^']+)'/)[1];
const missing=[],rows=guide.split('\n').filter(l=>l.startsWith('| ')).slice(1).filter(l=>!l.startsWith('| ---')).map(l=>l.split('|').slice(1,-1).map(c=>c.trim()));
assert(rows.length>20,'The table is there');
const exists=(n,code)=>new RegExp('^(async )?function '+n+'\\b|^(const|let)\\b(.*?,)?\\s*'+n+'\\s*=','m').test(code),sections=history.split('\n').filter(l=>l.startsWith('## ')).map(l=>l.slice(3)),listed=new Set;
for(const [task,files,start,notes,suites] of rows){
 const code=files.split(/\s+/).filter(f=>f!=='-').map(f=>{const at=path.join(__dirname,'src',f+'.js');if(!fs.existsSync(at)){missing.push(task+': src/'+f+'.js');return ''}return fs.readFileSync(at,'utf8')}).join('\n');
 for(const [,name] of start.matchAll(/`([^`]+)`/g))if(name.includes('/')?!fs.existsSync(path.join(__dirname,name)):!exists(name,code))missing.push(task+': '+name+' is not in '+files);
 for(const note of notes.split(',').map(a=>a.trim()))if(note.startsWith('docs/')?!fs.existsSync(path.join(__dirname,note)):!sections.some(s=>s.startsWith(note+' ·')||s===note||/^changes/.test(s.slice(note.length+1))&&s.startsWith(note)))missing.push(task+': '+note);
 for(const suite of suites.split(/\s+/)){listed.add(suite);if(!fs.existsSync(path.join(__dirname,suite+'.cjs')))missing.push(task+': '+suite)}
}
for(const f of fs.readdirSync(__dirname).filter(f=>f.endsWith('.cjs')&&f!=='guide.cjs'))if(!listed.has(f.slice(0,-4)))missing.push('Not in the table: '+f);
for(const [,file] of guide.matchAll(/`(docs\/[^`]+|tools\/[^`]+?\.cjs|dist\/[^`]+)`/g))if(!fs.existsSync(path.join(__dirname,file)))missing.push('No such file: '+file);
assert.deepEqual(missing,[],'AGENTS.md is out of date');
// Read as bytes, because tools/spill.cjs adds its check to the text version.
assert.equal(Buffer.from(require('./tools/build.cjs').build().html).equals(fs.readFileSync(path.join(__dirname,'dist/index.html'))),true,'dist/index.html was not built from src. Run node tools/build.cjs');
assert(guide.split('\n').length<=130&&guide.length<16000,'AGENTS.md must stay short. Put details in docs/HISTORY.md.');
assert(guide.includes('Game version '+version+' ·'));assert(readme.startsWith('# Tiny Habitat '+version+'\n'));assert.equal(JSON.parse(read('dist/version.json')).version,version);
assert(sections.some(s=>s.startsWith('Phase '+(+version.split('.')[0]*100+ +version.split('.')[1])+(version.endsWith('.0')?'':'.'+version.split('.')[2])+' ·')),'docs/HISTORY.md needs a section for '+version);
console.log('Guide passed: '+rows.length+' tasks, '+listed.size+' suites');
