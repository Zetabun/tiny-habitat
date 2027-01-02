// Pages that introduce a new part of the game once, in new games and in old ones. They come one at a time, some hours apart.
// state.intro holds when each page was shown. From then on that part is open for good.
// To add one: when it is ready, and the panel that explains it. Ready must be cheap, as it is asked often.
// rod is for games from before there was a fishing rod, and never waits. xp opens by itself, from input.js, as soon as the first visitor has been helped.
const intros={party:[()=>valleyHealed()&&!practice,'partynews'],neighbours:[()=>goodReady(),'goodnews'],xp:[()=>false,'xpnews'],rod:[()=>false,'rodnews'],today:[()=>todayReady(),'todaynews'],faces:[()=>facesMet()===FIRSTFACES&&faceReady(),'facesnews'],toys:[()=>toysReady()&&landHome()>=0,'toysnews'],special:[()=>piecesReady(),'specialnews'],away:[()=>awayReady(),'awaynews'],livebait:[()=>liveBaitReady(),'livebaitnews'],longwatch:[()=>watchReady(),'watchnews'],calls:[()=>callsReady(),'callsnews'],pals:[()=>palsReady(),'palsnews'],letgo:[()=>goReady(),'readynews'],snaps:[()=>snapsReady(),'snapsnews'],fair:[()=>fairReady(),'fairnews'],sets:[()=>setsReady(),'setsnews'],below:[()=>belowReady(),'belownews'],wish:[()=>wishReady(),'wishnews'],post:[()=>newsReady(),'postnews'],survey:[()=>surveysReady(),'surveynews'],sea:[()=>seaReady(),'seanews'],trips:[()=>tripsReady(),'tripnews'],hide:[()=>lookoutReady(),'hidenews'],desert:[()=>desertReady(),'desertnews'],year:[()=>yearReady(),'yearnews'],cam:[()=>camReady(),'cam'],fishcare:[()=>careReady(),'carenews']};
// About something on the screen just now, so these go before the rest. The others keep the order above.
const INTROFIRST=['letgo','below','fishcare','survey','livebait','wish','calls','post','sea'],CATCHUP=180000,
introReady=k=>!!intros[k]?.[0](),introQueue=()=>{let list=keys(intros).filter(k=>!introOpen(k)&&introReady(k));return [...INTROFIRST.filter(k=>list.includes(k)),...list.filter(k=>!INTROFIRST.includes(k))]};
const introOpen=k=>!!state.intro?.[k];
function introDue(n=now()){
 if(practice||storageBad||scene!=='home'&&scene!=='bays')return '';
 if(rodDue())return 'rod';
 let past=Object.entries(state.intro||{}).filter(q=>!['xp','rod'].includes(q[0])).map(q=>q[1]),near=[...past,state.menus?.at||0].filter(at=>at>n-PACE),list=introQueue();
 // One every two hours. Once three are waiting, and the first day is over, a second may follow a few minutes later. Somebody who plays once a day would wait for weeks otherwise.
 if(past.length&&near.length&&n>=max(...near)&&!(near.length<2&&list.length>2&&n-near[0]>=CATCHUP&&n-min(...past)>=DAY))return '';
 return list[0]||''
}
function openIntro(k){(state.intro??={})[k]=floor(now());if(k==='rod')rodNewsFor=true;if(k==='year')yearBook().told=monthKey();lull=now()+60000;show(intros[k][1]);save()}
const validIntro=(s,num)=>s.intro==null||typeof s.intro==='object'&&!Array.isArray(s.intro)&&Object.entries(s.intro).every(([k,v])=>Object.hasOwn(intros,k)&&num(v)&&v>0);
