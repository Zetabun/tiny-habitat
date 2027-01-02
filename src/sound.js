// Music, sound effects and nature sounds.
// Rain, calls and taps are made on the spot. The audio context starts on a gesture, including after iOS interruption.
let noiseBuffer=null,nextAmbience=0,nextCall=0;
function whiteNoise(){
 if(!noiseBuffer){noiseBuffer=audio.createBuffer(1,audio.sampleRate*7,audio.sampleRate);let s=noiseBuffer.getChannelData(0);for(let i=0;i<s.length;i++)s[i]=Math.random()*2-1}
 return noiseBuffer
}
// One short burst, for taps and tools. Weather must never be made of these. Repeated, they sound like a broom.
function hiss(freq,life,gain,delay=0){
 let src=audio.createBufferSource(),f=audio.createBiquadFilter(),g=audio.createGain(),at=audio.currentTime+delay;
 src.buffer=whiteNoise();f.type='bandpass';f.frequency.value=freq;f.Q.value=.68;
 g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(gain,at+min(.2,life*.15));g.gain.exponentialRampToValueAtTime(.0001,at+life);
 src.connect(f);f.connect(g);g.connect(lane||buses.fx||output||audio.destination);src.start(at);src.stop(at+life)
}
function blip(start,end,time,vol,delay=0,type='sine'){
 let o=audio.createOscillator(),g=audio.createGain(),at=audio.currentTime+delay;
 o.type=type;o.frequency.setValueAtTime(start,at);o.frequency.exponentialRampToValueAtTime(end,at+time);
 g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(vol,at+.01);g.gain.exponentialRampToValueAtTime(.0001,at+time);
 o.connect(g);g.connect(lane||buses.fx||output||audio.destination);o.start(at);o.stop(at+time)
}
function fx(key){
 if(!audio||state.muted||document.hidden||audio.state!=='running')return;
 try{
 if(['pour','Refill','bubble'].includes(key)){
 if(key!=='bubble')hiss(1350,.49,.07);
 for(let i=0;i<4;i++)blip(280+Math.random()*320,1100+i*146,.083,.026,.065*i)
 }else if(key==='Cricket'){for(let i=0;i<5;i++)blip(3500,4210,.066,.009,.078*i)}
 else if(key==='Frog'){for(let i=0;i<8;i++)blip(200+i*18,93,.11,.027,i*.044,'triangle')}
 else if(key==='Hedgehog'){for(let i=0;i<4;i++)hiss(620+i%2*180,.08,.055,i*.12)}
 else if(key==='Newt'){for(let i=0;i<3;i++)blip(240+i*70,620+i*90,.12,.03,i*.11)}
 else if(key==='Firefly'){for(let i=0;i<4;i++)blip(1500+i%2*620,1520+i%2*630,.09,.018,i*.13)}
 else if(key==='Field mouse'){for(let i=0;i<3;i++)blip(2700+i*260,3300+i*200,.05,.012,i*.09)}
 else if(key==='Toad'){for(let i=0;i<3;i++)blip(420,390,.13,.03,i*.24,'triangle')}
 else if(key==='Spider'){for(let i=0;i<5;i++)blip(980+i%2*120,900+i%2*120,.03,.014,i*.07)}
 else if(key==='Gecko'){for(let i=0;i<4;i++)blip(1250,760,.05,.024,i*.15,'triangle')}
 else if(key==='Hermit crab'){for(let i=0;i<4;i++)blip(1900-i%2*500,1300,.03,.02,i*.1,'triangle')}
 else if(key==='Scorpion'){for(let i=0;i<5;i++)hiss(3400,.04,.04,i*.08)}
 else if(key==='Axolotl'){for(let i=0;i<4;i++)blip(420+i*60,900+i*160,.09,.028,i*.13)}
 else if(key==='Earthworm'){for(let i=0;i<3;i++)hiss(380+i*90,.12,.05,i*.16)}
 else if(key==='Moss sprite'){for(let i=0;i<5;i++)blip([660,880,990,1320,1100][i],[660,880,990,1320,1100][i]*1.01,.16,.02,i*.11)}
 else if(key==='Ember drake'){hiss(900,.35,.06);blip(150,95,.3,.03,.05,'triangle')}
 else if(key==='Stag beetle'){for(let i=0;i<6;i++)blip(118+i%2*14,104+i%2*14,.1,.022,i*.07,'sawtooth')}
 else if(key==='Hazel dormouse'){hiss(520,.34,.03);blip(1500,1180,.16,.012,.1);hiss(700,.3,.025,.46)}
 else if(key==='Slow worm'){hiss(1300,.3,.03);hiss(900,.35,.025,.3)}
 else if(key==='Leopard slug'){for(let i=0;i<3;i++)blip(260+i*40,210+i*30,.22,.018,i*.2,'sine')}
 else if(key==='Dart frog'){for(let i=0;i<5;i++)blip(1900+i%2*90,1750,.05,.02,i*.07,'triangle')}
 else if(key==='Leaf insect'){hiss(2200,.25,.02);hiss(2600,.2,.018,.3)}
 else if(key==='Chameleon'){hiss(1500,.3,.03);blip(300,900,.07,.02,.34)}
 else if(key==='Giant millipede'){for(let i=0;i<9;i++)hiss(3000-i*120,.03,.022,i*.055)}
 else if(key==='Bearded dragon'){hiss(900,.35,.035);hiss(700,.25,.025,.35)}
 else if(key==='Jerboa'){for(let i=0;i<3;i++){hiss(1700,.04,.03,i*.16);blip(900+i*120,700,.04,.014,i*.16,'triangle')}}
 else if(key==='Desert beetle'){hiss(3400,.03,.03);hiss(2800,.03,.03,.09);hiss(1600,.07,.03,.3)}
 else if(key==='Tortoise'){blip(260,210,.14,.03);hiss(600,.2,.022,.2)}
 else if(isFish(key)){for(let i=0;i<4;i++)blip([360,520,440,640][i],[620,860,700,1020][i],.07,.022,i*.11)}
 else if(key==='crow'){for(let i=0;i<3;i++){blip(620,430,.13,.03,i*.24,'sawtooth');hiss(1500,.11,.03,i*.24)}}
 else if(key==='splash'){hiss(760,.34,.1);for(let i=0;i<5;i++)blip(300+i*70,620+i*110,.08,.024,.08+i*.07)}
 else if(key==='Butterfly'){for(let i=0;i<3;i++)hiss(5200,.05,.016,i*.09)}
 else if(key.startsWith('tug')){let n=+key.slice(4);hiss(420+n*60,.07,.05);blip(120+n*34,150+n*46,.07,.05,0,'triangle')}
 else if(key==='done Weed'){blip(210,1080,.1,.11);hiss(620,.2,.1,.05);for(let i=0;i<3;i++)hiss(1500,.03,.05,.22+i*.07)}
 else if(key==='done Scoop'){hiss(1700,.1,.08);blip(380,820,.11,.06,.2)}
 else if(key==='done Mould'){for(let i=0;i<3;i++)hiss(1300,.07,.07,i*.1);blip(520,980,.1,.045,.3)}
 else if(key==='done Trim'){hiss(4100,.07,.16);hiss(3300,.08,.14,.1);blip(700,1150,.09,.04,.2)}
 else if(key==='done Prune'){hiss(4100,.07,.13);hiss(3300,.08,.11,.1);blip(640,1080,.1,.04,.2)}
 else if(key==='done Sift'||key==='done Rinse'){for(let i=0;i<4;i++)blip(420+i*170,760+i*240,.08,.035,i*.07);hiss(900,.18,.05)}
 else if(key==='done Rake'){hiss(1900,.12,.08);hiss(1500,.14,.07,.13);blip(560,900,.09,.04,.25)}
 else if(['done Algae','done Trail','done Wipe'].includes(key)){blip(1150,1850,.09,.035);blip(1500,2350,.12,.035,.12)}
 else if(key==='Trim'||key==='Prune'||key==='shutter'){hiss(4100,.1,.17);hiss(1880,.1,.12,.09)}
 else if(key==='Sift'){hiss(420,.22,.07);blip(230+Math.random()*120,420,.07,.025,.05)}
 else if(['Algae','Trail','Wipe','Rinse'].includes(key))hiss(730,.24,.085);
 else if(key==='cast'){hiss(2200,.28,.07);blip(520,1250,.22,.02);hiss(820,.22,.09,.5);for(let i=0;i<3;i++)blip(320+i*90,640+i*100,.07,.02,.52+i*.07)}
 else if(key==='reel'){blip(1500,1180,.022,.016,0,'triangle');hiss(3200,.02,.02)}
 else if(key==='tug'){hiss(560,.24,.08);blip(230,120,.2,.05,0,'triangle');for(let i=0;i<2;i++)blip(360+i*120,720,.07,.02,.1+i*.09)}
 else if(key==='slip'){blip(900,300,.3,.035,0,'triangle');hiss(1100,.25,.05,.1)}
 else if(key==='trap'){hiss(900,.16,.16,.3);blip(190,85,.16,.12,.3,'triangle');blip(660,665,.12,.06,.5);blip(990,995,.24,.06,.62)}
 else if(key==='win'){blip(910,2110,.28,.07);blip(1270,2800,.18,.09,.1)}
 else if(key==='feed'||key==='pet')blip(490,710,.23,.06);
 else if(key==='tap')blip(1470,970,.13,.045);
 else hiss(2280,.34,.069)
 }catch{}
}
// Rain and wind are each one unbroken sound that rises and falls slowly, but never to nothing.
// Low and high are the ends of the range of pitches kept. Calm is the quietest it gets, as a share of its gain.
const airs={rain:{low:900,high:4600,gain:.021,calm:.82},wind:{low:120,high:520,gain:.075,calm:.5}};
let blowing={};
function weatherAir(){
 let n=audio.currentTime,kind=raining()?'rain':weatherAt()==='wind'?'wind':'';
 if(kind&&!blowing[kind]){
 let src=audio.createBufferSource(),low=audio.createBiquadFilter(),high=audio.createBiquadFilter(),g=audio.createGain(),a=airs[kind];
 src.buffer=whiteNoise();src.loop=true;low.type='highpass';low.frequency.value=a.low;high.type='lowpass';high.frequency.value=a.high;low.Q.value=high.Q.value=.5;
 g.gain.setValueAtTime(.0001,n);src.connect(low);low.connect(high);high.connect(g);g.connect(buses.nature);src.start(n);blowing[kind]={src,high,g,next:0,end:0}
 }
 for(let k in blowing){
 let b=blowing[k],a=airs[k];
 if(k!==kind){
 if(!b.end){b.end=n+12;b.g.gain.setTargetAtTime(.0001,n,2)}
 else if(n>b.end){b.src.stop(n);delete blowing[k]}
 }else if(b.end||n>=b.next){
 let q=Math.random();b.end=0;b.next=n+3+Math.random()*4;b.g.gain.setTargetAtTime(a.gain*(a.calm+(1-a.calm)*q),n,2.2);if(k==='wind')b.high.frequency.setTargetAtTime(a.high*(.75+.5*q),n,2.2)
 }
 }
}
function ambience(){
 playMusic();
 if(!audio||state.muted||document.hidden||audio.state!=='running'||!volumeOf('nature'))return;
 lane=buses.nature;try{outdoors()}finally{lane=null}
}
function outdoors(){
 let t=tank(),k=t?.pet?.kind;weatherAir();
 if(T>=nextAmbience){
 nextAmbience=T+1.7;
 if(raining())for(let i=0;i<4;i++)blip(1500+Math.random()*1300,1100,.035,.003+Math.random()*.004,Math.random()*1.7);
 if(t&&stats(t).pool&&Math.random()<.44)fx('bubble');
 if(clockPhase()==='Night'&&Math.random()<.33)fx('Cricket')
 }
 if(T>=nextCall){
 nextCall=T+7+Math.random()*13;
 if(k&&!singing&&!sleepAt(t.pet,now())&&!(callsOpen()&&voices[idOf(t.pet)]))fx(k)
 }
}

// ---- Music. One theme, made to be remembered, which every mood plays in its own way.
// Each piece lasts a minute or two, then the room is quiet for a while. The quiet grows with every piece in one sitting.
// Three volumes, each from 0 to 3: music, the sounds of nature and the taps and rewards.
const channels=['music','nature','fx'],levels=[0,.34,.66,1],volumeOf=k=>state.sound?.[k]??(k==='music'?2:3);
let buses={},lane=null,band=null;
// A mood is seconds for each beat, beats in a bar, the root note, the lead voice and the order of its parts.
// Part A is the theme. A small a is the theme with a second tune under it. B is a bridge, so that A is good to come back to.
const moods={
 day:{beat:.8,bar:4,root:53,lead:'pluck',form:'AaBA'},
 evening:{beat:.96,bar:4,root:50,lead:'soft',form:'ABa'},
 night:{beat:1.12,bar:4,root:48,lead:'bell',form:'ABA'},
 rain:{beat:1.02,bar:4,root:51,lead:'soft',form:'aBA'},
 shop:{beat:.58,bar:3,root:55,lead:'pluck',form:'AaBA'}
};
// Each chord is its bass note, then three notes to hold.
const harmony={I:[0,4,7,14],ii:[2,5,9,12],iii:[4,7,11,14],IV:[5,9,12,16],V:[7,12,14,19],vi:[9,12,16,19]};
// The tunes, bar by bar: beat, then how far the note is above the root. The hook is the first two bars. Change it with care.
const theme={
 4:{chords:['I','vi','IV','V','I','vi','V','I'],bars:[[0,4,1,7,2,12,3.5,14],[0,12,1,9],[0,9,1,12,2,9,3.5,7],[0,4,1,2],[0,4,1,7,2,12,3.5,14],[0,16,1,12],[0,14,1,12,2,9,3,7],[0,12]]},
 3:{chords:['I','vi','IV','V','I','vi','V','I'],bars:[[0,4,1,7,2,12],[0,14,.5,12,1,9],[0,9,1,12,2,9],[0,7,.5,4,1,2],[0,4,1,7,2,12],[0,16,1,12],[0,14,1,9,2,7],[0,12]]}
},bridges={
 4:[{chords:['IV','I','IV','V','IV','iii','ii','V'],bars:[[0,9,1.5,12,2,9,3,7],[0,4,1,7],[0,9,1.5,12,2,14,3,12],[0,14],[0,9,1.5,12,2,9,3,7],[0,7,1,4],[0,2,1,4,2,7,3,9],[0,7]]},
 {chords:['vi','iii','IV','I','vi','iii','ii','V'],bars:[[0,12,1,9,2,12],[0,14,1,11,2,7],[0,9,1,7,2,9],[0,4],[0,12,1,9,2,12],[0,14,1,16,2,14],[0,12,1,9,2,5],[0,7]]}],
 3:[{chords:['IV','I','IV','V','IV','iii','ii','V'],bars:[[0,9,1,12,2,9],[0,7,2,4],[0,9,1,12,2,14],[0,14],[0,9,1,12,2,9],[0,7,2,4],[0,2,1,4,2,9],[0,7]]},
 {chords:['vi','iii','IV','I','vi','iii','ii','V'],bars:[[0,12,2,9],[0,14,2,7],[0,9,2,7],[0,4],[0,12,2,9],[0,14,2,16],[0,12,1,9,2,5],[0,7]]}]
};
function moodNow(){
 let part=clockPhase();if(['room','floor'].includes(scene))return 'shop';if(scene==='party')return 'evening';
 return raining()?'rain':part==='Night'?'night':part==='Dusk'?'evening':'day'
}
// Writes one piece as a list of notes: start in seconds, length, note number, loudness, voice.
// The theme is always the same. Only the bridge, the touch and the notes underneath change from piece to piece.
function compose(name,shift=0,rnd=Math.random){
 let m=moods[name],bar=m.beat*m.bar,root=m.root+shift,out=[],add=(at,len,note,vol,voice)=>out.push([max(0,at),len,note,vol,voice]),touch=()=>(rnd()-.5)*.02;
 let bridge=bridges[m.bar][floor(rnd()*2)],at=0;
 function bed(k,fade=1){
 let [bass,...held]=harmony[k];
 held.forEach((n,j)=>add(at+j*.05,bar*1.12*fade,root+n+(n>14?-12:0),.6-j*.07,'pad'));add(at,bar*.95,root+bass-(bass>6?24:12),.8,'bass');return held
 }
 // Two bars of chords, with the first two notes of the hook as a way in.
 bed('IV');at+=bar;bed('V');add(at+bar-m.beat*2,m.beat*1.6,root+16,.34,m.lead);add(at+bar-m.beat,m.beat*1.6,root+19,.4,m.lead);at+=bar;
 for(let part of m.form){
 let {chords,bars}=part==='B'?bridge:theme[m.bar];
 bars.forEach((tune,i)=>{
 let held=bed(chords[i]);
 for(let j=0;j<tune.length;j+=2){
 let beat=tune[j],n=tune[j+1],next=tune[j+2]??m.bar;
 add(at+beat*m.beat+touch(),max(.5,(next-beat)*m.beat*1.15),root+12+n,(beat%m.bar?.66:.8)+(rnd()-.5)*.1,m.lead)
 }
 // A quiet broken chord. It fills the bars where the tune holds still, and runs all through a small a.
 let still=tune.length<5;
 for(let j=1;j<m.bar;j++)if(part==='a'||still&&j>1&&rnd()<.75){let n=held[(j+i)%3];add(at+(j+.5)*m.beat,m.beat*1.5,root+(n>14?n-12:n)+(part==='a'?0:12),.2,m.lead==='bell'?'soft':'pluck')}
 at+=bar
 })
 }
 // The hook once more, slower and softer, as a goodbye.
 bed('IV');[4,7].forEach((n,i)=>add(at+(i*1.5)*m.beat,m.beat*2,root+12+n,.44-i*.04,m.lead));at+=bar;bed('I',1.5);add(at+.04,bar*1.5,root+24,.42,m.lead);
 return {name,root,notes:out.sort((p,q)=>p[0]-q[0]),length:at+bar+3}
}
const musicShift=()=>[2,0,-2,-3][seasonOf()];
function openBand(){
 let g=audio.createGain(),low=audio.createBiquadFilter(),echo=audio.createDelay(1),back=audio.createGain(),dull=audio.createBiquadFilter(),wet=audio.createGain();
 low.type=dull.type='lowpass';low.frequency.value=2100;dull.frequency.value=1500;echo.delayTime.value=.42;back.gain.value=.3;wet.gain.value=.3;
 g.connect(low);low.connect(buses.music);low.connect(echo);echo.connect(dull);dull.connect(back);back.connect(echo);dull.connect(wet);wet.connect(buses.music);
 return {out:g,piece:null,next:0,from:0,played:0}
}
// One note. Every voice is built from plain waves with slow edges, so nothing clicks or stabs.
function sing([,len,note,vol,voice],at){
 let f=440*2**((note-69)/12),wave=(type,freq,gain,rise,life,flat)=>{
 let o=audio.createOscillator(),g=audio.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(gain,at+rise);
 if(flat)g.gain.setValueAtTime(gain,at+max(rise,life-1.3));g.gain.exponentialRampToValueAtTime(.0001,at+life);o.connect(g);g.connect(band.out);o.start(at);o.stop(at+life+.05)
 };
 if(voice==='pad'){wave('triangle',f*1.002,.021*vol,min(1.1,len*.4),len+.9,true);wave('sine',f*.998,.024*vol,min(1.3,len*.4),len+.9,true)}
 else if(voice==='bass')wave('sine',f,.07*vol,.06,len+.6);
 else if(voice==='bell'){wave('sine',f,.062*vol,.012,len+1.6);wave('sine',f*3,.007*vol,.008,.7)}
 else if(voice==='soft'){wave('triangle',f,.052*vol,.05,len+1);wave('sine',f*2,.008*vol,.05,len*.6)}
 else{wave('triangle',f,.058*vol,.012,len+.7);wave('square',f,.007*vol,.01,.32)}
}
// Runs every frame, but only starts notes that are about to be heard. Time stands still while the game is out of sight.
function playMusic(){
 if(!audio||state.muted||document.hidden||audio.state!=='running'||!buses.music)return;
 try{
 let n=audio.currentTime;if(!volumeOf('music')){if(band)band.piece=null;return}
 band??=openBand();band.wait??=n+1.5;
 if(tuneUntil>T){if(band.piece){hush(true);band.piece=null}band.wait=n+(tuneUntil-T)+20;return}
 if(!band.piece){
 if(n<band.wait)return;hush(false);
 band.piece=compose(moodNow(),musicShift());band.next=0;band.from=n+.15
 }
 let p=band.piece;
 while(band.next<p.notes.length&&band.from+p.notes[band.next][0]<n+.9){let a=p.notes[band.next++],at=band.from+a[0];if(at>n-.25)sing(a,max(n,at))}
 if(n>band.from+p.length){band.piece=null;band.wait=n+quietTime(band.played++)}
 }catch{band=null}
}
const quietTime=(played,r=Math.random())=>35+25*min(5,played)+r*30;
// Fades the music under something else, such as the music box on the shop floor.
function hush(on){let g=band?.out.gain;g?.setTargetAtTime?.(on?0:1,audio.currentTime,on?.25:.05)}
function setVolume(k,n){
 (state.sound??={music:2,nature:3,fx:3})[k]=n;if(state.muted){state.muted=false}unlockAudio();
 let g=buses[k]?.gain;if(g)g.setTargetAtTime?.(levels[n],audio.currentTime,.08);
 // Turning the music up during a quiet spell brings it back at once.
 if(k==='music'&&n&&band&&!band.piece)band.wait=min(band.wait??0,(audio?.currentTime||0)+.6);
 if(k==='fx')chime(720);save()
}

// Single output bus. Ignore stale async results when the user mutes or leaves.
let output=null,probe=null,soundState='',checkSerial=0;
function closeSound(){
 let old=audio;audio=null;output=probe=noiseBuffer=null;buses={};blowing={};band=lane=onNow=null;checkSerial++;soundState='';
 try{old?.close?.()?.catch?.(()=>{})}catch{}
}
function unlockAudio(gesture=true){
 if(state.muted||document.hidden||!gesture&&!audio)return;
 try{
 if(audio?.state==='closed')closeSound();
 if(!audio){
 // Ambient sound mixes with other apps and obeys the silent switch.
 try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch{}
 audio=new (window.AudioContext||window.webkitAudioContext)();
 if(audio.createAnalyser){
 probe=audio.createAnalyser();probe.fftSize=512;probe.connect(audio.destination)
 }
 output=probe||audio.destination;for(let k of channels){let g=buses[k]=audio.createGain();g.gain.value=levels[volumeOf(k)];g.connect(output)}
 nextAmbience=nextCall=T+.25
 }
 if(audio.state!=='running')audio.resume()?.catch?.(()=>{});
 return audio
 }catch{closeSound()}
}
function toggleAudio(){
 state.muted=!state.muted;
 if(state.muted)closeSound();else{unlockAudio();chime(720)}
 save()
}
function chime(f=550){
 if(state.muted||document.hidden||!audio||audio.state==='closed')return;
 try{blip(f,f,.1,.075,0,'triangle')}catch{}
}
function soundTest(){
 if(document.hidden)return;
 if(audio&&audio.state!=='running')closeSound();
 state.muted=false;let a=unlockAudio();save();
 if(!a){soundState='Audio unavailable';return}
 soundState='Testing sound...';let id=++checkSerial;
 try{
 lane=output;try{blip(480,740,.32,.12);blip(820,610,.31,.1,.34)}finally{lane=null}
 let wave=new Uint8Array(probe?.fftSize||512),i=0;
 function measure(){
 if(id!==checkSerial||a!==audio)return;
 if(probe){probe.getByteTimeDomainData(wave);
 if(wave.some(x=>abs(x-128)>2)){soundState='Audio signal detected';return}}
 if(i++<15)setTimeout(measure,60);
 else soundState='No signal. Tap to retry'
 }
 setTimeout(measure,65)
 }catch{soundState='Tap to retry'}
}
