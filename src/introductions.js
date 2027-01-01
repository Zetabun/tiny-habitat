// Pages that introduce a new part of the game once, in new games and in old ones. They come one at a time, some hours apart.
// state.intro holds when each page was shown. From then on that part is open for good.
// To add one: when it is ready, and the panel that explains it. Ready must be cheap, as it is asked often.
// rod is for games from before there was a fishing rod, and never waits. xp opens by itself, from input.js, as soon as the first visitor has been helped.
const intros={xp:[()=>false,'xpnews'],rod:[()=>false,'rodnews'],today:[()=>todayReady(),'todaynews'],faces:[()=>facesMet()===FIRSTFACES&&faceReady(),'facesnews'],toys:[()=>toysReady()&&landHome()>=0,'toysnews'],special:[()=>piecesReady(),'specialnews'],away:[()=>awayReady(),'awaynews'],livebait:[()=>liveBaitReady(),'livebaitnews'],longwatch:[()=>watchReady(),'watchnews'],snaps:[()=>snapsReady(),'snapsnews'],fair:[()=>fairReady(),'fairnews'],sets:[()=>setsReady(),'setsnews'],below:[()=>belowReady(),'belownews'],wish:[()=>wishReady(),'wishnews'],post:[()=>newsReady(),'postnews'],survey:[()=>surveysReady(),'surveynews'],sea:[()=>seaReady(),'seanews'],trips:[()=>tripsReady(),'tripnews'],hide:[()=>lookoutReady(),'hidenews'],desert:[()=>desertReady(),'desertnews'],year:[()=>yearReady(),'yearnews'],cam:[()=>camReady(),'cam'],fishcare:[()=>careReady(),'carenews']};
const introOpen=k=>!!state.intro?.[k];
function introDue(n=now()){
 if(practice||storageBad||scene!=='home'&&scene!=='bays')return '';
 if(rodDue())return 'rod';
 let past=Object.entries(state.intro||{}).filter(q=>!['xp','rod'].includes(q[0])).map(q=>q[1]),when=max(0,...past,state.menus?.at||0);
 if(past.length&&n-when<PACE&&n>=when)return '';
 return keys(intros).find(k=>!introOpen(k)&&intros[k][0]())||''
}
function openIntro(k){(state.intro??={})[k]=floor(now());if(k==='rod')rodNewsFor=true;if(k==='year')yearBook().told=monthKey();lull=now()+60000;show(intros[k][1]);save()}
const validIntro=(s,num)=>s.intro==null||typeof s.intro==='object'&&!Array.isArray(s.intro)&&Object.entries(s.intro).every(([k,v])=>Object.hasOwn(intros,k)&&num(v)&&v>0);
