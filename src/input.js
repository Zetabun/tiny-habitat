// Resizing, the main loop, touch and keys, and starting the game. Always last.
// Pointer coordinates are transformed back to the pixel grid.
function resize(){
 let width=innerWidth,height=innerHeight,oldX=X,oldY=Y;scale=watching?min(width/178,height/198):min(width/194,height/354);
 W=round(width/scale);H=round(height/scale);X=floor(W/2);Y=watching?floor(H*.5)+8:max(168,floor(H*.47)-5);
 // A game that is under way keeps its places when the phone is turned.
 if(game&&(X!==oldX||Y!==oldY)){for(let p of [...game.points||[],...game.path||[]]){p[0]+=X-oldX;p[1]+=Y-oldY}if(game.px!=null){game.px+=X-oldX;game.py+=Y-oldY}}
 canvas.width=W;canvas.height=H;grain=1;lens=null;ctx.imageSmoothingEnabled=false;greenhouse();draw()
}
function syncUI(){
 let id=W+' '+H+hits.map(h=>h.label).join('|');if(id===lastUI){if(ui.children)hits.forEach((h,i)=>{let b=ui.children[i];if(b.dataset.xy!==h.x+','+h.y){b.style.left=h.x/W*100+'%';b.style.top=h.y/H*100+'%';b.dataset.xy=h.x+','+h.y}});return}lastUI=id;ui.replaceChildren();
 hits.forEach((h,i)=>{let b=document.createElement('button');b.textContent=h.label;b.style.cssText='left:'+h.x/W*100+'%;top:'+h.y/H*100+'%;width:'+h.w/W*100+'%;height:'+h.h/H*100+'%';b.onclick=()=>{if(!elsewhere)unlockAudio();hits[i]?.fn();save();draw()};ui.append(b)})
}
// A message too long for one line of a narrow phone gets two.
function toastArt(){if(until>now()){let w=tw(toast)+14;if(w<=min(W-4,196)){frame(X-w/2,36,w,19,'c','b','e');return txt(toast,X,41,'w')}w=min(W-4,190);frame(X-w/2,36,w,30,'c','b','e');textBlock(toast,X,41,w-14,'w','center',11)}}
function draw(){
 if(panel!=='pet'&&canvas.getAttribute?.('aria-label')!=='Tiny Habitat, a pixel art terrarium game')canvas.setAttribute?.('aria-label','Tiny Habitat, a pixel art terrarium game');
 if((tool||game)&&!panel&&!watching&&scene!=='home'){scene='home';arranging=null;zoom=null}
 if(arranging?.far&&!(scene==='yard'&&farOn)){arranging=null;layHide=null}
 setGrain(max(state.comfort?.bold?2:1,scene==='home'&&tank()?large(tank())?3:2:scene==='bays'?3:scene==='floor'?2:1));
 if(elsewhere){scenery();elsewhereView();return syncUI()}
 if(scene==='home'&&state.tanks.length&&!tank()&&!practice&&!zoom){state.current=state.tanks.length-1;scene='bays'}
 hits=[];scenery();lightWorld();if(watching)return watchScene(tank());if(scene==='lookout'||scene==='party'){(scene==='party'?partyScene:lookoutScene)();if(!panel&&!absence){toastArt();readingGlass();return syncUI()}}else if(scene!=='valley')hud();if(scene==='home')home();else if(scene==='room')room();else if(scene==='floor')interior();else if(scene==='yard')garden();else if(scene==='valley')reserveWalk();else if(scene!=='lookout'&&scene!=='party')bays();
 if(practice){hits=hits.filter(a=>a.label!=='Settings'&&!a.label.startsWith('Sound '));btn('Exit',W-55,8,48,22,endPractice,'red')}
 if(absence&&!practice&&!panel&&!game&&!down)show('away');
 if(!panel&&!game&&!down&&!tool&&state.ribbons?.length&&until<now()&&!zoom){show('celebrate');fanfare('star')}
 if(!panel&&!game&&!down&&!tool&&!arranging&&!practice&&!watching&&state.homes?.news.length&&until<now()&&!zoom){let big=state.homes.news.length>1||state.homes.news[0].ids.includes('home');show('homeprize');fanfare(big?'grand':'star')}
 if(!panel&&!game&&!down&&!tool&&!arranging&&!practice&&!watching&&state.sets?.news.length&&until<now()&&!zoom){show('setwon');fanfare('grand')}
 if(!panel&&!game&&!down&&!tool&&!arranging&&!practice&&!watching&&!absence&&prizeDue()&&until<now()&&calm()&&!zoom){show('prize');fanfare('star')}
 if(palAsk&&panel!=='palask'&&!elsewhere&&!game&&!practice)show('palask');
 if(!panel&&!game&&!down&&!tool&&!arranging&&!practice&&!watching&&!absence&&palDue()&&until<now()&&calm()&&!zoom){openPalNews();fanfare('star')}
 if(!panel&&!game&&!down&&!tool&&!arranging&&!practice&&!watching&&state.rankUp&&until<now()&&calm()&&!zoom){openRank(state.rankUp);fanfare('grand')}
 if(!panel&&!game&&!down&&!tool&&!arranging&&!watching&&!absence&&until<now()&&!zoom&&xpDue())openXP();
 if(!panel&&!game&&!down&&!tool&&!arranging&&!watching&&!absence&&until<now()&&calm()&&!zoom&&monthDue()){show('monthdone');fanfare('grand')}
 checkMenus();checkCards();if(!panel&&!game&&!down&&!tool&&!arranging&&!practice&&!watching&&(state.menus?.news.length||guestDue())&&until<now()&&calm()&&!zoom){if(guestDue())openFirstGuest();else state.menus.news.includes('Bait')?openBaitNews():show('menunews');fx('win')}
 if(!panel&&!game&&!down&&!tool&&!arranging&&!watching&&!absence&&until<now()&&calm()&&!zoom){let k=introDue();if(k){openIntro(k);fx('win')}}
 // A new player's first critter gets its home before any celebration.
 if(!panel&&!game&&!down&&!tool&&!arranging&&!practice&&state.moon?.news.length&&state.tanks.some(t=>t.ever)&&until<now()&&!zoom){giftAt=T;show('moongift');fanfare('grand')}
 cardBanner();overlay();zoomFrame();
 // Dust belongs to the scene. A page that opens on top hides it.
 particles=particles.filter(p=>T-p.start<.5);if(!panel&&!calmOn())for(let p of particles){let t=(T-p.start)*2;rect(p.x+p.u*t,p.y-p.v*t+6*t*t,2,2,p.ink||'h')}
 toastArt();
 if(spareNote&&!panel&&!game&&!down&&!absence){let s=spareNote;spareNote='';show(s)}
 let trouble=storageBad||saveFailed&&now()-saveFailed>5000;
 if(trouble&&!panel&&!game&&!down&&!absence){
 if(!savingShown){savingShown=true;show('saving')}
 else if(until<=now()){frame(X-84,36,168,20,'r','k','o');txt('!  Not saving. Tap for help',X,42,'w');hit('Saving problem',X-84,36,168,20,()=>show('saving'))}
 }
 readingGlass();syncUI()
}
let last=0;
// The next frame is booked first, so one bad frame can never stop the game.
function loop(time){
 requestAnimationFrame(loop);if(document.hidden)return;
 if(hiddenAt)foreground();
 if(elsewhere){if(time-last>40){last=time;T=time/1000;draw()}return}
 if(time-last>(watchRests()?64:40)){if(watching){let stamp=now();let gone=min(500,max(0,stamp-watchStamp));learn(tank(),tank()?.pet,gone,stamp);watchTime(gone/1000);watchStamp=stamp}
 digTime(min(.5,(time-last)/1000));reelTime(min(.1,(time-last)/1000));let gone=min(.5,(time-last)/1000);T=time/1000;last=time;callTime(gone);ambience();if(down?.job&&tank())holdJob(tank(),down);if(down?.work?.act==='fill'&&!down.spent)workDrag(down,down.px,down.py);
 let p=tank()?.pet;
 if(now()-lastSave>=1000){if(lastSave&&now()-lastSave>=60000)resumeWorld();else tick();lastSave=now();if(!absence&&!p&&tank()?.pet&&scene==='home'&&!game&&!watching){tool='';show(tank().pet.name?'back':'pet');chime(940);keepStorage()}
 checkVersion();if((moveNote||fresh!==told||backupDue())&&!practice&&!arranging&&!state.tanks.some(t=>t.gone||t.pet&&leaving(t.pet))&&!absence&&!panel&&!game&&!down&&!tool&&!watching&&!zoom&&until<now()){
 if(moveNote){moveNote=false;show('moved')}else if(fresh!==told){told=fresh;show('update')}else{state.backupAsked=now();lull=now()+60000;show('backup')}
 }if(!down&&floor(time/1000)%10===0){save();spareReady?keepSpare():findSpare()}}
 drawSafely()}
}
function point(e){let r=canvas.getBoundingClientRect();return [floor((e.clientX-r.left)*W/r.width),floor((e.clientY-r.top)*H/r.height)]}
function find(x,y){return hits.slice().reverse().find(z=>x>=z.x&&x<z.x+z.w&&y>=z.y&&y<z.y+z.h)}
// Soil and sand follow the finger. One stroke is one step to undo.
function layGround(d){
 let t=tank();if(!t||!layable(tool)||hover<0)return;
 let from=d.last??tileAt(...inTank([d.sx,d.sy])),to=hover;if(from<0)from=to;if(d.last===to)return;d.last=to;
 let a=tileCol[from],b=tileRow[from],p=tileCol[to]-a,q=tileRow[to]-b,n=max(abs(p),abs(q));
 for(let j=0;j<=n&&tool;j++){
 let i=n?tileId(a+round(p*j/n),b+round(q*j/n)):to;if(canPlace(t,tool,i)||!place(t,tool,i))continue;
 if(d.laid&&!t.ever)t.history.pop();
 d.laid=(d.laid||0)+1;fx('leaves');dust(...tileDust(i));chime(560+d.laid*20);if(!left(t,tool))tool=''
 }
}
function updateDrag(x,y){
 if(!down||down.spent)return;let d=down;gameMove(d,x,y);
 if(d.work)return workDrag(d,x,y);
 if(d.job){choreDrag(d,x,y);if(tank()&&jobRipe(d,x,y)){finishJob(tank(),d);d.spent=true;save()}return}
 if(Math.hypot(x-d.sx,y-d.sy)>4)d.moved=true;
 if(d.moved&&['watch','glass','pet'].includes(d.drag))followFinger(tank(),x,y);
 if(d.drag==='piece'&&arranging)dragPiece(d,x,y);if(d.drag==='lay'&&arranging?.far)layDrag(d,x,y);if(d.drag==='floor'&&scene==='floor')panRoom(d,x);if(d.drag==='valley')panValley(d,x);if(d.drag==='sight')panHide(d,x);
 if(d.moved&&d.drag.startsWith('item-')){tool=d.drag.slice(5);dismiss();d.drag='held'}
 if(d.drag==='reel')return camDrag(x);
 if(['tile','held','choose'].includes(d.drag))hover=tileAt(...inTank([x,y]));
 if(d.drag==='tile'&&d.moved)layGround(d)
}
canvas.onpointerdown=e=>{
 if(down||e.button>0)return;e.preventDefault();unlockAudio();let [x,y]=point(e),h=find(x,y)||state.comfort?.glass&&panel&&{label:'',x,y,w:0,h:0,fn(){},drag:''};if(!h)return;canvas.setPointerCapture(e.pointerId);down={...h,id:e.pointerId,sx:x,sy:y,at:now()};updateDrag(x,y);if(!watching)chime(400);draw()
}
canvas.onpointermove=e=>{let [x,y]=point(e);if(down?.glass&&e.pointerId===down.id){down.gx=x;down.gy=y}else if(down&&e.pointerId===down.id)updateDrag(x,y);else if(!down){canvas.style.cursor=find(x,y)?'pointer':'default';if(watching&&e.pointerType==='mouse'&&e.buttons===0)followFinger(tank(),x,y);if(!panel&&scene==='home'&&tool)hover=tileAt(...inTank([x,y]))}};
canvas.onpointerup=e=>{
 if(!down||down.id!==e.pointerId)return;
 if(down.glass){down=null;hover=-1;draw();return}
 let [x,y]=point(e);updateDrag(x,y);let d=down;down=null;
 if(d.spent){hover=-1;draw();return}
 if(d.work){workEnd(d);draw();return}
 if(d.drag==='reel'){camDrop();draw();return}
 if(flicked(d,x,y)&&(nextTank(x<d.sx?1:-1)||d.drag!=='job')){draw();return}
 if(d.moved&&['watch','glass','pet'].includes(d.drag)){hover=-1;draw();return}
 if(d.drag==='lay'&&d.moved&&arranging?.far){layDrop(d);save();draw();return}
 if(d.drag==='piece'&&d.moved){dropPiece(d);save();draw();return}
 if(d.drag==='valley'&&d.moved&&d.cam!=null&&abs(x-d.sx)>5){hover=-1;draw();return}
 if(d.drag==='sight'&&d.moved){hover=-1;draw();return}
 if(d.drag==='floor'&&d.moved&&abs(x-d.sx)>5&&camMax()&&(arranging||camX!==d.cam)){hover=-1;draw();return}
 if(d.drag==='floor'&&!arranging&&abs(x-d.sx)>34&&abs(x-d.sx)>2*abs(y-d.sy)){changeRoom(x<d.sx?1:-1);draw();return}
 if(d.laid){}else if(d.drag==='choose'){if(hover>=0)d.fn(x,y)}else if(d.drag==='snack'||d.drag==='path')gameEnd(d,x,y);else if(d.job&&tank()){finishJob(tank(),d)}else if((d.drag==='tile'||d.drag==='held')&&hover>=0&&tank()&&tool){
 if(place(tank(),tool,hover)){fx(tool==='water'?'pour':'leaves');dust(...tileDust(hover));chime(620);if(tool!=='pack'&&!left(tank(),tool))tool=''}
 }else if(!d.moved||x>=d.x&&x<d.x+d.w&&y>=d.y&&y<d.y+d.h)d.fn(x,y);
 hover=-1;save();draw()
}
canvas.onpointercancel=()=>{if(game){delete game.px;delete game.py;game.idx=0}if(arranging)arranging.at=null;layHide=null;down=null;hover=-1};
window.onkeydown=e=>{if(elsewhere)return;if(panel==='naming'&&typing){if(nameKeyed(e)){e.preventDefault?.();draw()}return}if(scene==='home'&&['ArrowLeft','ArrowRight'].includes(e.key)&&nextTank(e.key==='ArrowRight'?1:-1)){e.preventDefault?.();draw();return}if(scene==='lookout'&&!panel&&hideKey(e.key)){e.preventDefault?.();draw();return}if(scene==='floor'&&!panel&&!watching&&floorKey(e.key)){e.preventDefault?.();draw();return}if(scene==='yard'&&farOn&&!panel&&yardKey(e.key)){e.preventDefault?.();draw();return}if(e.key==='Escape'){if(watching)return watchMode(false);if(panel)dismiss();else if(game)leaveGame();else{tool='';scene='home'}draw()}};
document.onvisibilitychange=()=>document.hidden?background():foreground();
window.onpagehide=background;window.onpageshow=e=>{if(e.persisted||hiddenAt)foreground()};window.onresize=resize;
// This copy takes over before anything is saved. Otherwise the first save finds the last visit's mark and thinks another tab is open.
// A tab opened in the background waits until it is looked at.
if(WEB&&!document.hidden)claim();
loadSave();restoreWorld(state);resumeWorld();palLink();if(!absence&&tank()?.pet&&!tank().pet.name)show('pet');resize();requestAnimationFrame(loop);syncPhotos();loadCam();findSpare();if(hadSave)keepStorage();
let moveNote=hasMoved();
if(WEB){
 window.addEventListener('hashchange',()=>{palLink();draw()});
 window.addEventListener('paste',e=>{if(panel==='pals'){palTake(e.clipboardData?.getData('text')||'');draw()}});
 window.addEventListener('storage',e=>{if(e.key===TAB&&!mine()&&!document.hidden&&!elsewhere){elsewhere=true;down=null;closeSound();draw()}if(e.key===KEY)lateSave(e.newValue)});
 goOffline()
}
