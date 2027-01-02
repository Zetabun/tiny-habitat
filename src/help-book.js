// The help book: every part of the game in a few plain words, to look up at any time. It opens from the Guide tab of the Field book, Settings and the Today board.
// A row is [picture, title, words of up to two lines, why it is still shut (or ''), a page with more (or nothing)].
// Something new in the game needs a row here. Never give away who is in a trap, or a secret the player has not met.
const SOON='Opens very soon',introShut=(k,why)=>introOpen(k)?'':introReady(k)?soonSay(SOON):why,
 withPet=fn=>tank()?.pet?.name?fn:null;
const helpBook=[
 ['First steps','paw',()=>[
  ['basketTrap','Catching','Open the Map, set a trap and see who comes along.'],
  ['carrier','Moving in','A new catch waits in the carrier. Open it to pick a home.'],
  ['soil','A new home','The bar above a new tank lists what its critter needs.'],
  ['care','Looking after it','Feed, water, play and tidy. One good visit a day is plenty.'],
  ['goalList','What to do next','Tap your keeper, above the bar at the bottom, for ideas.',todayShut()],
  ['bays','More tanks','Open a bay to add one. Swipe over the glass to switch.',menuShut('Bays')]]],
 ['Daily care','food',()=>[
  ['food','Food','Grown plants, live bait or a bought meal. Scraps are free.'],
  ['drop','Water','From a dish, a pond, a jug or the barrel. A sip is free.'],
  ['heart','Play','Games cure a sulk. The first few each day pay coins.'],
  ['brush','Tidying','Marks show each job. Pull, rub or scoop to do it.'],
  ['clockIcon','Sleep','Most sleep 9 pm to 9 am. You can leave breakfast out.','',menuShut('Routine')?null:()=>show('clock')],
  ['crew','Helpers','They mist, tidy and feed for you. Top them up when empty.',menuShut('Helpers')]]],
 ['Health','heart',()=>[
  ['heart','Staying well','Food, water and fun keep it well. Health heals by itself.'],
  ['food','A missed meal','No harm for a day. After that, health slowly drops.'],
  ['paw','Gone exploring','3 hungry days and it leaves. Fix its home to call it back.'],
  ['brush','A dirty tank','Slows growing up. A very dirty one harms health after a day.'],
  ['temp','Too hot or cold','Nobody gets ill, but growing up waits until it is right.'],
  ['moonIcon','While you are away','Time goes on. Grown plants and a full dish will help.']]],
 ['Tanks','tankIcon',()=>[
  ['leaf','Habitat fit','How well it suits its critter. 100% earns '+homePrizes.home[1]+' coins.','',withPet(()=>show('fit'))],
  ['heart','Personal likes','Each one has favourites too. Meet them all for '+homePrizes.likes[1]+' coins.'],
  ['temp','Temperature','Every kind has its range. A heater or cooler can help.'],
  ['lamp','The Sun shelf','It is warmer by the glass. Good for lizards and geckos.',sunRoomOpen()?'':'Open the Sun room first',()=>show('sunshelf')],
  ['tankIcon','A large tank','More room for a pair or a pond. Look under Tank status.'],
  ['moss','A living tank','Plants spread, wood ages and tiny life moves in.','',withPet(openLiving)],
  ['burrow','Underground','Some critters dig a burrow. Tap its door to look inside.',introShut('below','Opens when a digger first beds down')],
  ['dgChina','Buried finds','A burrow that is used a lot may turn up something old.',introShut('below','Opens when a digger first beds down')],
  ['ribbon','Decorations','All for fun. Some open by rank, and some you earn.',prizesOpen()?'':'Settle your first critter in first',()=>{prizePage=0;show('rewards')}],
  ['gravel','Gravel colours','Nine colours. Buy one once and use it in every tank.',settledIn()?'':'Settle your first critter in first',()=>state.tanks.length?openGravel():notify('You need a tank first')],
  ['moonlamp','Moonlight lamp','See who is up at night. Nobody minds the soft blue light.']]],
 ['Catching','basketTrap',()=>[
  ['paw','Spot, trap and bait','Every kind has its own. Tap the odds to see who is there.'],
  ['sun','First trap of the day','It takes two minutes, and it always works.'],
  ['basketTrap','Other traps','They can work at any moment. Longer is luckier.'],
  ['berry','Nobody came?','You keep the trap. Put in fresh bait and try once more.'],
  ['map','New areas','Find species to open more. The sign turns the map over.'],
  ['leaf','Season and weather','They change who comes. Look for the arrows on the map.','',menuShut('Map')||!weatherOpen()?null:openWeather],
  ['moonIcon','Night critters','Up from 9 pm to 9 am. You can catch them at any hour.','',menuShut('Map')?null:openNight],
  ['fishingRod','Fishing','Cast a rod at any spot that has a fish sign.',fishOpen()?'':fishWait(),openRodHelp],
  ['kaGarlic','Keep somebody away','Everybody dislikes something. Put it by your trap.',awayOpen()?'':AWAYLOCK+'.',()=>show('awaynews')],
  ['worm','Bait for fishing','Use bugs from your jars. They bring new kinds more often.',menuShut('Bait')||(fishOpen()?'':fishWait()),()=>show('livebaitnews')],
  ['blueFly','Live bait','Catch bugs, raise them, and serve them as full meals.',menuShut('Bait'),()=>show('baitnews')],
  ['goldmoon','Moonlit critters','A rare and shining look that any kind can have.',menuShut('Moonlit'),()=>openMoon()]]],
 ['Critters','Frog',()=>[
  ['xpStar','Five traits','They are in its profile. Tap a trait to see what it does.'],
  ['leaves','Growing up','A baby needs good days, with food, fun and a nice home.'],
  ['heart','Friendship','Care and greetings build trust. Look under Mind in its profile.','',withPet(()=>show('memories'))],
  ['book','Watching','See what each kind can do. You can leave it on for hours.','',()=>show('watchnews')],
  ['paw','Colours and kinds','No two look the same. Some come in four real kinds.'],
  ['leaf','Growing old','It can stay for good, or go to the wild when you say so.'],
  ['note','Calls','Tap the note when a critter calls, and collect real sounds.',introShut('calls','Opens once you have met a few that call'),()=>show('callsnews')],
  ['heart','Little wishes','Tap a thought bubble, and see if you can guess.',introShut('wish','Opens once your shop settles in'),()=>wishNow()?openWish():show(tank()?.pet?'wished':'helpbook')]]],
 ['Families','shellEgg',()=>[
  ['heart','Pairs','A male and a female of the same kind can share a tank.','',()=>openBreeding('helpbook')],
  ['leaf','Good neighbours','Some species can share a tank. See which ones.',introShut('neighbours',goodShut()),()=>show('goodlist')],
  ['shellEgg','Eggs','The next egg waits until the last baby has moved out.'],
  ['incubator','The incubator','Keep eggs warm and damp, and turn them now and then.',menuShut('Eggs')],
  ['paw','Babies','36 hours with their parents, then they need a home.'],
  ['xpStar','What they inherit','Young take after both of their parents.'],
  ['book','Family trees','Each new generation you reach pays a few coins.']]],
 ['Fish','fishingRod',()=>{let why=pondSeen()?'':'Fill a water tank first';return [
  ['waterTank','Water tanks','Fill an empty tank with water, then add weed and stones.',fishOpen()?'':fishWait(),()=>show('fishnews')],
  ['siphon','Gentle fish care','Clean the bed, rinse the filter and snip old leaves.',introShut('fishcare','Opens when the first of these jobs turns up'),()=>show('carenews')],
  ['Minnow','How fish live','Food, clean water, company and the right temperature.',why,()=>openHelp('fish')],
  ['filterBox','Clean water','Change some when it clouds, or fit a filter to keep it clear.',why],
  ['Minnow','Shoals','Minnows are happiest in a small group in one tank.',why],
  ['pondweed','Pond plants','They need no watering, and you can take cuttings.',why,()=>{tab=3;bookPond=true;show('book')}],
  ['seaTank','Rock pools','Salt water for shore animals. Look for them at low tide.',state.known.some(isSea)||state.tanks.some(t=>t.salt!=null)?'':introShut('sea','Reach the Rocky shore, and catch a fish'),()=>openHelp('sea')]]}],
 ['Plants','leaf',()=>[
  ['grass','Growing','Land plants like damp soil. Tap one to see how it is doing.','',()=>openHelp('plants')],
  ['food','Food that regrows','A grown plant feeds critters that like it, then grows again.'],
  ['moss','Spreading','Grass, moss, clover and ferns creep over damp soil.'],
  ['feedplant','Compost','Three scraps make plant food in four hours. Find it in Care.'],
  ['snip','Cuttings','Take one from a grown pond plant, and plant it for free.',pondSeen()?'':'Fill a water tank first'],
  ['seedPacket','Rare plants','Grow wild plants in trouble, and share their seed.',bedsOpen()?'':state.yard?'Clear and dig all nine plots first':'Opens later, in your garden',()=>show('rareplants')]]],
 ['Coins','coin',()=>[
  ['caller','Visitors','Help them for coins. Regulars have a story to follow too.',menuShut('Counter')],
  ['heart','New faces','Finish some stories, and more people will hear of your shop.',facesMet()>FIRSTFACES?'':'Finish 3 stories first',()=>{facePage=1;show('regulars')}],
  ['coin','Tips','Happy critters earn tips. High Charm earns more.',menuShut('Counter')],
  ['coin','Coins in the tank','Your critter may dig one up while you look. Tap it in time.',settledIn()?'':notYet()],
  ['xpStar','XP and ranks','Almost anything earns XP. Each rank opens new things.',introShut('xp','Help a visitor first'),()=>show('xphelp')],
  ['shop','Your shop floor','Tap to walk about. Tap Arrange to furnish or widen it.',menuShut('Floor')],
  ['gem','Your counter','Choose its colours, and put decorations on show.',menuShut('Decor'),()=>openCounterShop()],
  ['heart','A cosy shop','Different pieces on show earn you bigger thank-yous.',menuShut('Floor'),()=>show('cosy')]]],
 ['Reserve','badgeIcon',()=>[
  ['leaf','Letting go','You decide when, from its profile. Tap to see how.','',()=>show('readynews')],
  ['heart','A walk round','Visit old friends and see how each corner recovers.',state.reserve?'':'Release an adult first',()=>show('walknews')],
  ['ribbon','The valley party','What happens when every corner is green again.',partyShut(),()=>show(partyHeld()?'partydone':'partynews')],
  ['camera','The hide','Sit quietly by the river, and photograph wild animals.',hideShut(),()=>show('hidenews')],
  ['wildPic','News from the wild','Old friends send a picture of their new life now and then.',state.friends?.length?'':'Release an adult first',()=>newsAlbum()],
  ['notepad','Notices','Each asks for a species and a good home before you release.',state.reserve?'':'Release an adult first'],
  ['graphIcon','Your story','Graphs show how each species might do with your help.',menuShut('Graphs')||(state.reserve?'':'Release an adult first'),()=>openLift()],
  ['tripPlane','Trips to far places','Juniper brings home critters born in rescue centres.',introShut('trips','Find '+TRIPNEED+' species first'),()=>show('tripnews')],
  ['tripCactus','The desert','Hot by day and cool at night. A second place for Juniper.',introShut('desert','After '+DESERTNEED+' rainforest trips'),()=>show('desertnews')],
  ['badgeIcon','Real life','How each species is really doing, and what helps it.',menuShut('Status'),()=>show('status')],
  ['notepad','Surveys','Measure a wild catch, then let it go for coins.',menuShut('Surveys')],
  ['ribbon','Nature Weeks','A new theme every Monday, with three small steps.',state.weeks?.intro?'':state.known.length>4?SOON:'Find 5 species first']]],
 ['Garden','snip',()=>{let shut=menuShut('Garden'),yard=shut||(state.yard?'':'Visit your garden first');return [
  ['snip','Clearing it up','Cut, rake and pull by hand. Then dig for what is under it.',yard,()=>show('yardhelp')],
  ['trolley','What you gather','Free to use in your tanks, but never to sell.',yard],
  ['posy','Growing things','Dug plots grow flowers, veg, herbs or a meadow.',yard||(!dugPlots().length?'Dig over a clear plot first':partOpen('grow')?'':'Opens soon')],
  ['drop','The rain barrel','The one outside and the one by your counter are the same.',yard],
  ['crowStand','Crows','Feed them once a day. Good friends bring you gifts.',yard||(plotsClear()<CROWPLOTS?'Clear some plots first':crowsCome()?'':'Opens soon')],
  ['log','The far end','Build a pond, a bug hotel and more, step by step.',yard||(farOpen()?'':plotsClear()<FARPLOTS?'Clear more plots first':'Opens soon'),()=>show('farhelp')],
  ['flower','Make it yours','Arrange the pieces, and pick a fence, an edging and a lawn.',yard||(farOpen()?'':plotsClear()<FARPLOTS?'Clear more plots first':'Opens soon')],
  ['blueTit','Things that help','A log pile, a nest box and more, each with a use.',yard||(canArrange()?'':'Finish a project at the far end first'),()=>show('newuse')],
  ['snowPrint','Winter','Feeders, tracks in the snow, and a shelter for sleepers.',yard||(canArrange()?'':'Finish a project at the far end first'),()=>show('newwinter')]]}],
 ['Collecting','cardIcon',()=>[
  ['cardIcon','Cards','You earn them by finding, raising and watching critters.',menuShut('Cards')],
  ['jarIcon','Finds','Little treasures to forage for. Some belong to a season.',menuShut('Finds')],
  ['camera','Pictures to keep','Save a photo or a moving picture from a profile.'],
  ['critterCam','The Critter Cam','Films every bay while you are away. Buy it under Extras.',introShut('cam','Opens with a few critters and two tanks'),()=>show('cam')],
  ['camera','Photo challenges','Moments to look out for. The camera says when one counts.',menuShut('Photos')],
  ['ribbon','Open days','Show off three tanks to win coins and rosettes.',menuShut('Events')],
  ['palCase','Guests from friends',"Send a friend a ticket, and your critter visits their shop.",introShut('pals',palsReady()?SOON:palsShut()),()=>openPals()],
  ['ribbon','Tank sets','Matching pieces earn a plaque and coins. Extras do no harm.',menuShut('Sets')],
  ['ball','Toys','Every kind has a favourite. Look in Buy, under Extras.',introShut('toys',toysReady()?SOON:'Find 4 species first')],
  ['gem','Special pieces','Grand things for your tanks that open by rank.',introShut('special',piecesReady()?SOON:'Reach shop rank 2 first')],
  ['camera','Year in the wild','An album that fills itself in, a page for each month.',introShut('year','Opens after your first few days')]]],
 ['Saving','phone',()=>[
  ['book','It saves by itself','Your game is kept on this device only.'],
  ['jarIcon','Backups','Export save, in Settings, makes a file you can keep.'],
  ['phone','No internet?','You can still play. Updates come once you are online.','',()=>show('offline')],
  ['heart','Comfort','Less movement, bolder text and other choices, in Settings.','',()=>show('comfort')],
  ['sound','Sound','Set music, nature and taps with the speaker button.','',()=>show('sound')],
  ['letterIcon','Tell us','Send an idea or a problem. You choose who gets it.','',()=>openTell()],
  ['goldmoon','Practice tank','Replay the tutorial there. Your real game stays safe.']]]
 ];
const HELPROWS=6;
let helpChapter=0,helpPage=0;
// Chapters are marked shut only when nothing in them is open yet.
const chapterShut=i=>{let rows=helpBook[i][2]();return rows.every(r=>r[3])?rows[0][3]:''};
function openChapter(i,page=0){helpChapter=i;helpPage=page;(pondBook().told??={}).book=true;save();show('helpbook')}
// The list of chapters. The Guide tab and the page from Settings both use it.
function chapterList(y){
 helpBook.forEach(([name,icon],i)=>{
  let x=X-85+i%2*86,v=y+floor(i/2)*26,why=chapterShut(i);frame(x,v,84,24,why?'p':'w','d','h');
  if(why)menuLock(icon,x+13,v+12);else{ctx.save();ctx.beginPath();ctx.rect(x+2,v+2,22,20);ctx.clip();spr(icon,x+13,v+12);ctx.restore()}
  txt(name,x+26,v+9,why?'c':'b','left');hit(name+' help',x,v,84,24,()=>why?notify(why):openChapter(i))
 })
}
function helpIndexView(){
 let y=modalBox(275,'Help book');txt('What would you like to know?',X,y+2,'c');chapterList(y+16);
 btn('Done',X-85,y+203,170,28,()=>hasBack()?goBack():dismiss(),'gold')
}
function helpBookView(){
 let [name,,list]=helpBook[helpChapter],rows=list(),pages=Math.ceil(rows.length/HELPROWS);helpPage=clamp(helpPage,0,pages-1);
 let deep=min(rows.length,HELPROWS)*43,y=modalBox(deep+75,name),x=X-85,shown=rows.slice(helpPage*HELPROWS,(helpPage+1)*HELPROWS);
 helpRows(y,shown.map(([icon,title,s,why])=>[icon,title,why||s,!!why]));
 shown.forEach(([,title,,why,go],i)=>{if(go&&!why){spr('goto',X+79,y+i*43+10);hit('More about '+title.toLowerCase(),x,y+i*43,170,41,go)}});
 // A tip opens a chapter with nothing behind it. The list then takes its place.
 let all=()=>{if(hasBack())return goBack();dismiss();show('help')};
 btn('Chapters',x,y+deep+3,pages>1?84:170,28,all,'gold','book');
 if(pages>1)btn('Page '+(helpPage+1)+'/'+pages,X+1,y+deep+3,84,28,()=>helpPage=(helpPage+1)%pages,'green')
}
// Rules worth knowing at the moment they start to matter. Each is offered until its page has been read.
const ruleTold=k=>!!state.pond?.told?.[k],ruleRead=(k,i)=>()=>{(pondBook().told??={})[k]=true;openChapter(i)};
// Somebody unwell comes before other tips. The rest take a turn among them, so they never crowd the others out.
const healthHint=t=>!ruleTold('health')&&residents(t).some(p=>p.health<80||(p.low||0)>=8)?['Not feeling its best. Tap here to see how health works.',ruleRead('health',2)]:null;
function bookTips(t){
 let old=!ruleTold('age')&&residents(t).find(p=>isElder(p,now()));
 return [...(old?[[petName(old)+' is an elder now. Tap here to see what that means.',ruleRead('age',5)]]:[]),
  ...(!ruleTold('book')&&settledIn()&&state.known.length>1?[['Wondering how something works? Tap here for the help book.',()=>{(pondBook().told??={}).book=true;save();show('help')}]]:[])]
}
