// Short tunes for big moments: opening a find, a Moonlit find, a hatching, a new pair, a goodbye, a gift and a reward.
// They play in the key of the music, which dips to make room. Everyday taps, tools and purchases stay in fx, so that these feel special.
// A tune is a list of notes: start in seconds, length, notes above the key note, loudness, voice. A bigger moment is never cut short by a smaller one.
const fanfares={
 // Taps on the lid, quicker and quicker. The same for every find, so it never gives away who is inside.
 lid:{rank:0,notes:[[0,.07,0,.5,'knock'],[.34,.07,0,.55,'knock'],[.64,.07,2,.6,'knock'],[.88,.07,2,.65,'knock'],[1.07,.07,4,.7,'knock'],[1.22,.07,4,.75,'knock'],[1.34,.07,7,.8,'knock'],[1.43,.07,7,.85,'knock']]},
 treasure:{rank:1,notes:[[0,.5,24,.5,'bell'],[.09,.5,28,.5,'bell'],[.18,.9,31,.55,'bell'],[.42,.8,36,.25,'bell']]},
 star:{rank:1,notes:[[0,.3,12,.6,'pluck'],[.1,.3,16,.6,'pluck'],[.2,.9,19,.7,'pluck'],[.2,1,24,.6,'bell'],[.22,.8,16,.35,'warm']]},
 pair:{rank:2,notes:[[0,.6,12,.6,'warm'],[.26,.6,16,.6,'bell'],[.52,.6,19,.6,'warm'],[.78,.5,16,.55,'bell'],[1.04,1.5,24,.65,'bell'],[1.04,1.5,19,.5,'warm'],[1.06,1.4,12,.45,'warm']]},
 // The start of the main theme, slower, as somebody goes home.
 goodbye:{rank:2,notes:[[0,.9,16,.6,'bell'],[.42,.9,19,.6,'bell'],[.84,1.2,24,.65,'bell'],[1.5,1.7,19,.55,'bell'],[0,1.4,0,.5,'warm'],[1.5,1.7,0,.5,'warm'],[1.52,1.7,4,.4,'warm'],[1.54,1.7,7,.4,'warm']]},
 hatch:{rank:2,notes:[[0,.3,24,.45,'bell'],[.13,.3,28,.45,'bell'],[.34,.4,19,.55,'pluck'],[.5,1.3,24,.6,'bell'],[.5,1.3,16,.45,'warm'],[.52,1.3,12,.4,'warm'],[.95,.6,31,.25,'bell']]},
 // Ta-da!
 find:{rank:2,notes:[[0,.16,7,.6,'warm'],[0,.16,11,.55,'pluck'],[0,.16,14,.6,'pluck'],[.19,1.3,0,.7,'warm'],[.19,1.2,12,.6,'warm'],[.2,1.2,16,.65,'pluck'],[.215,1.2,19,.65,'pluck'],[.23,1.4,24,.75,'bell']]},
 // Ta-ta-ta-daa!
 fresh:{rank:3,notes:[[0,.14,7,.6,'pluck'],[.13,.14,12,.6,'pluck'],[.26,.16,16,.65,'pluck'],[.42,1.8,0,.7,'warm'],[.42,1.7,12,.6,'warm'],[.43,1.7,16,.6,'warm'],[.44,1.7,19,.7,'pluck'],[.455,1.9,24,.75,'bell'],[.47,1.6,28,.55,'bell'],[.8,.7,31,.35,'bell'],[.92,.7,36,.3,'bell'],[1.04,1,40,.22,'bell']]},
 // Home by way of the fourth chord, like the end of a hymn.
 grand:{rank:4,notes:[[0,.5,5,.55,'warm'],[0,.5,12,.6,'pluck'],[.01,.5,17,.6,'pluck'],[.02,.6,21,.6,'bell'],[.42,.45,7,.55,'warm'],[.42,.45,14,.6,'pluck'],[.43,.45,19,.6,'pluck'],[.44,.6,23,.6,'bell'],[.84,2,0,.7,'warm'],[.84,2,12,.6,'warm'],[.85,2,16,.55,'warm'],[.86,2,19,.65,'pluck'],[.875,2.2,24,.75,'bell'],[.89,2,28,.5,'bell'],[1.3,1,31,.3,'bell'],[1.45,1.2,36,.25,'bell']]},
 // XP filling the bar on the page for a new rank: a run up the scale, then a bright chord as the bar fills. Its times match rankClimb.
 climb:{rank:4,notes:[...[0,2,4,7,9,12,14,16,19,21,24,26].map((n,i)=>[i*.1,.16,n,.42+i*.02,'pluck']),[1.2,1.5,12,.6,'warm'],[1.2,1.4,24,.7,'bell'],[1.23,1.4,28,.6,'bell'],[1.26,1.4,31,.55,'bell'],[1.5,1.1,36,.35,'bell']]},
 // Moonlight: a deep soft chord, a long climb of bells, one held star, then glints that fade. Nothing else in the game sounds like it.
 moonlit:{rank:5,notes:[[0,3.6,0,.75,'glow'],[.1,3.5,7,.55,'glow'],[.2,3.4,11,.45,'glow'],[.3,3.3,16,.4,'glow'],
 [.15,1.1,12,.5,'bell'],[.32,1.1,19,.52,'bell'],[.49,1.1,23,.54,'bell'],[.66,1.1,26,.56,'bell'],[.83,1.1,28,.58,'bell'],[1,1.2,31,.6,'bell'],[1.17,1.2,35,.6,'bell'],[1.42,2.6,36,.75,'bell'],[1.44,2.4,28,.5,'bell'],[1.46,2.4,24,.45,'warm'],
 [2.05,.9,43,.24,'bell'],[2.28,.9,38,.22,'bell'],[2.56,1,40,.2,'bell'],[2.9,1,47,.14,'bell'],[3.2,1.2,43,.12,'bell']]}
};
const fanLength=name=>max(...fanfares[name].notes.map(a=>a[0]+a[1]));
let onNow=null;
// The key note of the piece being played, or of the one that would come next, brought up near middle C.
const keyNote=()=>54+((band?.piece?.root??moods[moodNow()].root+musicShift())%12+6)%12;
function strike([,len,note,vol,voice],root,at,out){
 let f=440*2**((root+note-69)/12),wave=(type,freq,gain,rise,life,end=freq)=>{
 let o=audio.createOscillator(),g=audio.createGain();o.type=type;o.frequency.setValueAtTime(freq,at);if(end!==freq)o.frequency.exponentialRampToValueAtTime(end,at+life);
 g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(gain*vol,at+rise);g.gain.exponentialRampToValueAtTime(.0001,at+life);o.connect(g);g.connect(out);o.start(at);o.stop(at+life+.03)
 };
 if(voice==='bell'){wave('sine',f,.07,.006,len+.35);wave('sine',f*2,.016,.005,len*.6);wave('sine',f*4,.005,.004,.16)}
 else if(voice==='warm'){wave('triangle',f,.05,.018,len+.2);wave('sine',f*2,.012,.02,len*.7)}
 else if(voice==='glow'){wave('sine',f,.05,.6,len+.4);wave('triangle',f*1.003,.018,.8,len+.2)}
 else if(voice==='knock')wave('triangle',f*.5,.11,.004,len,f*.34);
 else{wave('triangle',f,.062,.006,len+.15);wave('square',f,.007,.005,.12)}
}
function fanfare(name){
 if(!audio||state.muted||document.hidden||audio.state!=='running')return false;
 try{
 let q=fanfares[name],n=audio.currentTime;if(onNow&&n<onNow.until&&onNow.rank>q.rank)return false;
 // Whatever was playing fades at once, so tapping past the lid never leaves its taps behind.
 onNow?.out.gain.setTargetAtTime(.0001,n,.03);
 let out=audio.createGain(),root=keyNote();out.connect(buses.fx||output||audio.destination);for(let a of q.notes)strike(a,root,n+.02+a[0],out);
 let len=fanLength(name);onNow={out,rank:q.rank,until:n+len*.7};if(q.rank)dip(len);return true
 }catch{return false}
}
// The music steps back under a tune, then returns slowly. The music box on the shop floor has it silent already.
function dip(len){let g=band?.out.gain,n=audio.currentTime;if(!g||tuneUntil>T)return;g.cancelScheduledValues?.(n);g.setTargetAtTime(.3,n,.08);g.setTargetAtTime(1,n+len*.8,.7)}
// Opening a find. Each part is heard once for each critter, however often its page is drawn or opened again.
let lidOf=null,shownOf=null;
function revealSound(p,open,isNew=caughtNew||caughtKind){
 if(!open){if(lidOf!==p){lidOf=p;fanfare('lid')}return}
 if(shownOf===p)return;shownOf=p;fanfare(p.moonlit?'moonlit':p.hatched?'hatch':isNew?'fresh':'find')
}
