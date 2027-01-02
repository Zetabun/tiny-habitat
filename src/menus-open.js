// When each menu opens in a new game, and its short introduction.
// Fertility decides most of it. Each step of friendship adds 4 points.
const eggOdds=(a,b)=>.1+.06*average(a,b,1)+.04*palLevel(a,b);
// Menus open one at a time in a new game. Each has an icon, what it is for, when it opens and what to do until then.
const homeDone=()=>state.slots>1||state.known.length>1||state.tanks.some(t=>t.step>=8);
// Somebody still on the way to their first finished home. Their pages leave out whatever they cannot use yet.
const beginner=()=>!!state.menus&&!practice&&!homeDone();
const helped=()=>state.street?.regulars?.reduce((a,b)=>a+b,0)||0,VISITS=3;
const adultHere=()=>state.tanks.some(t=>residents(t).some(p=>grown(p,now())));
const firstCare=()=>state.tanks.some(t=>t.step===7)?'Tap Bays first':'Care for your first critter first';
// After the first home there are two short steps: a second trap, then a game. They keep a new player from meeting everything at once.
const settledIn=()=>homeDone()&&((state.wild?.trips||0)>1||state.known.length>1||state.slots>1);
const madeFriends=()=>settledIn()&&(state.dayBook?.plays>0||state.slots>1||state.known.length>1||state.awards.includes('Settled in')||state.tanks.some(t=>t.pet&&sleepAt(t.pet,now())));
const notYet=()=>!homeDone()?firstCare():!settledIn()?'Set another trap first':'Play with your critter first';
// What a place is called on screen, where that is not its key. Keys are kept in saved games, so they never change.
const menuNames={Shop:'Buy',Floor:'Shop','My shop':'Rank'},menuName=k=>menuNames[k]||k;
const menuInfo={
 Shop:['trolley','',()=>state.tanks.length>0,'Buy a tank first'],
 Care:['care','',()=>state.tanks.some(t=>t.ever),'Move your critter in first'],
 Bays:['bays','',()=>homeDone()||state.tanks.some(t=>t.step>=7),'Feed your critter and tidy up first'],
 Map:['map','Catch more critters. Two more forest spots are open!',()=>homeDone()||state.known.length>0&&state.tanks.length>0&&!carried().length&&!state.tanks.some(t=>t.pet||t.gone||t.plan||t.egg),firstCare],
 Book:['book','Every species you meet gets a page, with clues to finding more.',settledIn,notYet],
 More:['','Daily goals, and places to visit. The locked ones open as you play.',madeFriends,notYet],
 Tank:['tankIcon','',homeDone,firstCare],Goals:['goalList','',madeFriends,notYet],Guide:['book','',madeFriends,notYet],Routine:['clockIcon','',madeFriends,notYet],
 Counter:['till','Visitors stop by here. Help them to earn coins.',madeFriends,notYet],
 // The first guest leaves a trowel, so bait comes before the rest of the shop. Anyone with a tool already has it open.
 Bait:['blueFly','Catch live bugs and raise them as full meals.',()=>helped()>0||state.known.length>2||!!state.insects?.gear.some(Boolean),'Help a visitor first'],
 Visitors:['caller','Get to know your regulars and what they like.',()=>helped()>0,'Help a visitor first'],
 'My shop':['xpStar','Name your shop and raise its rank.',()=>helped()>0,'Help a visitor first'],
 Garden:['snip','A back door leads to an overgrown garden. Gather free basics for your tanks.',()=>!!state.yard||madeFriends()&&(state.slots>1||state.known.length>2),'Open your second bay first'],
 Floor:['shop','Walk around inside your shop and arrange the furniture.',()=>helped()>=VISITS,'Help '+VISITS+' visitors first'],
 Carrier:['carrier','New catches wait here safely until they have a home.',()=>homeDone()&&(carried().length>0||state.known.length>1),'Catch another critter first'],
 Helpers:['crew','A mister, a clean-up crew and a feeder can share your chores.',()=>state.known.length>2,'Find 3 species first'],
 Eggs:['shellEgg','Keep eggs warm and damp here until they hatch.',()=>!!state.incubator||state.tanks.some(t=>t.mate||t.brood),'Pair two critters first'],
 Reserve:['leaf','Release healthy adults here to help their species recover.',()=>!!state.reserve||state.known.length>1&&adultHere(),()=>adultHere()?'Find 2 species first':'Raise a critter to adult first'],
 Graphs:['graphIcon','See how each species does over time, with your help.',()=>!!state.reserve,'Release an adult to start the graphs'],
 Decor:['gem','Decorate your counter, and choose its colours.',()=>helped()>0,'Help a visitor first'],
 Cards:['cardIcon','',()=>cardsHeld()>0,notYet],
 Moonlit:['moonIcon','',()=>state.known.length>2,'Find 3 species first'],
 Finds:['jarIcon','',()=>(state.finds||[]).length>0,'Forage in Explore first'],
 Status:['badgeIcon','',()=>state.known.length>1,'Find 2 species first'],
 Kinds:['paw','Some critters come in four kinds, each a real species. See who you have met.',()=>state.known.length>3&&keys(breeds).some(met),()=>state.known.length>3?'Keep catching critters first':'Find 4 species first'],
 Events:['ribbon','',()=>introOpen('fair'),()=>fairShut()||'Open days start very soon'],
 Photos:['camera','',()=>introOpen('snaps'),()=>snapsShut()||'Photo challenges open very soon'],
 Sets:['ribbon','',()=>introOpen('sets'),()=>setsShut()||'Tank sets open very soon'],
 Guests:['palCase','',()=>introOpen('pals'),()=>palsShut()||'Opens very soon'],
 Surveys:['notepad','',()=>introOpen('survey'),()=>surveysShut()||'Surveys start very soon'],
 Today:['goalList','',()=>introOpen('today'),()=>todayShut()||'The board opens very soon'],
 Friends:['heart','Old friends who went back to the wild are remembered here.',()=>state.friends?.length>0,'Opens after your first goodbye']
};
const barMenus=['Shop','Care','Floor','Map','Book','Bays','More'],newMenus=()=>({open:[],fresh:[],news:[]});
// Why a menu is still closed, or nothing if it is open.
// Places under More open one at a time. The next waits until the last has been visited, or for two hours.
const PACE=2*HR,paced=k=>(!barMenus.includes(k)||k==='Floor')&&!!menuInfo[k][1]&&!['Counter','Carrier','Eggs'].includes(k);
const isFresh=k=>!!state.menus?.fresh.includes(k);
// Once open, a menu never closes again.
const menuPanels={growpick:'Garden',plotpage:'Garden',plotfind:'Garden',plotfinds:'Garden',gardenbar:'Garden',gardenup:'Garden',gardennews:'Garden',today:'Today',yardshop:'Garden',heap:'Garden',vane:'Garden',nest:'Garden',newuse:'Garden',callers:'Garden',feeders:'Garden',den:'Garden',track:'Garden',tracks:'Garden',newwinter:'Garden',newlay:'Garden',project:'Garden',projects:'Garden',newfar:'Garden',farhelp:'Garden',plantstory:'Garden',town:'Garden',seedgift:'Counter',seednews:'Counter',newbeds:'Garden',rareplot:'Garden',rareplants:'Garden',rareplant:'Garden',yardhelp:'Garden',yardfind:'Garden',potting:'Garden',crows:'Garden',crowgift:'Garden',treasures:'Garden',newyard:'Garden',gathered:'Garden',guests:'Garden',guest:'Garden',shop:'Shop',crate:'Shop',care:'Care',feed:'Care',wild:'Map',menu:'More',goals:'Goals',clock:'Routine',regulars:'Visitors',roomsize:'Floor',sets:'Sets',pals:'Guests',palsend:'Guests',palbook:'Guests',palmails:'Guests',tankset:'Sets',front:'My shop',decor:'Decor',furnish:'Floor',carrier:'Carrier',jars:'Bait',hunt:'Bait',rack:'Bait',bed:'Bait',baitShop:'Bait',helpers:'Helpers',incubator:'Eggs',reserve:'Reserve',better:'Reserve',trends:'Graphs',friends:'Friends',cards:'Cards',card:'Cards',cardhint:'Cards',moonalbum:'Moonlit',night:'Map',seasonwhy:'Map',tales:'Map',trail:'Map',finds:'Finds',status:'Status',sorts:'Kinds'},menuScenes={room:'Counter',floor:'Floor',bays:'Bays'};
// A closed door says what opens it.
const door=(k,fn)=>()=>{let why=menuShut(k);if(why)return notify(why);menuSeen(k);fn()};
