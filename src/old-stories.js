// The Deep wood and its trails.
function validTales(s){
 const nat=x=>Number.isSafeInteger(x)&&x>=0,obj=a=>a==null||typeof a==='object'&&!Array.isArray(a),known=k=>kinds.includes(k)&&redList[k][0]==='FT';
 return (s.far==null||nat(s.far)&&s.far<6)&&obj(s.tales)&&Object.entries(s.tales||{}).every(([k,a])=>known(k)&&a&&nat(a.out)&&nat(a.n)&&(a.last==null||['Male','Female'].includes(a.last)))&&
  s.tanks.every(t=>obj(t.tale)&&Object.entries(t.tale||{}).every(([k,n])=>known(k)&&nat(n)&&n<=3*DAY))
}
function taleTime(t,c,at,end){
 if(practice||!talesOpen())return;
 for(let k in tales){
  let q=tales[k];if(state.tales?.[k]?.out||!q.rows(c,t).every(taleMet))continue;
  let a=t.tale??={};a[k]=min(q.span,floor((a[k]||0)+end-at));
  if(a[k]<q.span)continue;
  let b=(state.tales??={})[k]??={out:0,n:0};b.out=end;for(let o of state.tanks)if(o.tale)delete o.tale[k];
  historyEvent(t,end,'leaf','Something came to look, then slipped away to the Deep wood.')
 }
}
// The home that is closest to a story, so its checklist always shows the best one.
function taleTank(k){
 let best=null;state.tanks.forEach((t,i)=>{let rows=tales[k].rows(stats(t),t),n=rows.filter(taleMet).length*10+9*(t.tale?.[k]||0)/tales[k].span+(i===state.current?.1:0);if(!best||n>best.n)best={t,i,rows,n}});return best
}
function openTales(k=trailOut()){if(menuShut('Map'))return notify(menuShut('Map'));if(!talesOpen())return notify('Find '+TALES+' species first');state.tales??={};if(tales[k])taleKind=k;show('tales');save()}
function holdTime(ms){let h=floor(ms/HR);return h>=24?floor(h/24)+'d '+h%24+'h':h+'h '+floor(ms%HR/60000)+'m'}
// Tall trunks, mist and the lights of whoever is out there. Each step of a trail goes deeper in.
function deepWood(x,y,w,h,k,step=0){
 let r=rng(41+step*97+(k==='Moss sprite'?0:13)),fire=k==='Ember drake',tone=fire?['#2a1c33','#46273c','#6b3341']:['#14303a','#1d4a48','#2b6a55'];
 ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
 rect(x,y,w,h,tone[0]);oval(x+w/2,y+h*.7,w*.52,h*.52,tone[1]);oval(x+w/2,y+h*.76,w*.34,h*.36,tone[2]);
 for(let i=0;i<11;i++){let u=x+i*w/10+r(9)-4,a=2+r(3);rect(u,y,a,h*.8,tone[1]);rect(u,y,1,h*.8,tone[2])}
 for(let i=0;i<7;i++){let u=x+i*w/6+r(13)-6,a=5+r(5);if(abs(u-x-w/2)<24)continue;rect(u,y,a,h,'k');rect(u+1,y,a-2,h,'#4a3040');rect(u+1,y,1,h,'#7a4c4e');for(let j=0;j<h;j+=9)rect(u+2,y+j+r(5),2,3,'#352433');if(!fire){rect(u+a-2,y+h*.5+r(9),2,14,'j');rect(u+a-2,y+h*.5+r(9),1,9,'l')}}
 oval(x+w/2,y+h+5,w*.62,17,'k');oval(x+w/2,y+h+7,w*.62,17,fire?'#6b3f3a':'a');for(let i=0;i<13;i++)fern(x+6+i*w/12,y+h,2+i%2,40+i+step);
 for(let i=0;i<4;i++){let u=x+((i*53+T*(4+i))%(w+50))-25;alpha(.13,()=>oval(u,y+h*.62+i*7,27,5,fire?'i':'w'))}
 for(let i=0;i<12+step*4;i++){let a=(T*.13+r(97)/97)%1,u=x+r(w),v=fire?y+h-a*h:y+12+r(max(1,h-28))+sin(T+i)*4;if(sin(T*2+i)>-.4)rect(u+sin(T*1.4+i)*3,v,fire&&i%3===0?2:1,fire&&i%3===0?2:1,tales[k].light[i%2])}
 ctx.restore()
}
function wisp(x,y,k,s=1){let [a,b]=tales[k].light,q=1+.12*sin(T*4);alpha(.16,()=>oval(x,y,13*s*q,13*s*q,a));alpha(.3,()=>oval(x,y,8*s*q,8*s*q,a));oval(x,y,4*s,4*s,b);oval(x,y-1,2*s,2*s,'w')}
function talesView(){
 if(!talesOpen())return show('wild');
 let k=taleKind,q=tales[k],known=met(k),book=state.tales?.[k],out=!!book?.out,y=modalBox(344,'Old stories'),x=X-85;
 keys(tales).forEach((a,i)=>{btn(tales[a].title,x+i*86,y,84,22,()=>taleKind=a,a===k?'green':'gold');if(state.tales?.[a]?.out)callMark(x+i*86+81,y-6,'!')});
 frame(x,y+27,170,72,'k','n','t');deepWood(x+3,y+30,164,66,k);
 if(out)wisp(X-48+sin(T*.9)*7,y+66+sin(T*1.7)*5,k);
 petSprite({kind:k,coat:0},X+(out?30:0),y+69,2,false,known?{}:Object.fromEntries(keys(P).map(c=>[c,'k'])),false);if(!known)txt('?',X+(out?30:0),y+62,q.light[1],'center',2);
 let tag=known?k+(book?.n?'   ×'+book.n:''):'Never seen',w=tw(tag)+12;box(x+4,y+31,w,13,'k');txt(tag,x+4+w/2,y+34,'w');
 textBlock(q.story,X,y+106,162,'b');
 if(out){
  frame(x,y+146,170,83,known?'#e1f3bc':'y','j','w');wisp(X,y+166,k);textBlock(q.sign+'!',X,y+183,150,'b');
  txt(known?'It has come back to see you.':'Somebody is out there.',X,y+212,'j');
  btn('Follow the lights',x,y+235,170,32,()=>followTrail(k),'green','leaf')
 }else{
  let best=taleTank(k),all=best?.rows.every(taleMet),ms=best?.t.tale?.[k]||0;
  if(best){
   txt(all?'All is ready in '+bayName(best.i).toLowerCase():'Closest home:  '+bayName(best.i),X,y+145,all?'j':'c');
   best.rows.forEach((row,i)=>{let [label,n,goal,icon]=row,ok=taleMet(row),v=y+157+i*21;frame(x,v,170,20,ok?'#e1f3bc':'w',ok?'j':'d',ok?'m':'g');spr(icon,x+13,v+10);txt(label,x+26,v+6,'b','left');txt(typeof goal==='boolean'?n:n+' / '+goal,X+(ok?64:78),v+6,ok?'j':'r','right');if(ok)spr('tick',X+75,v+10)});
   rect(x,y+221,170,14,'b');rect(x+1,y+222,168,12,'p');rect(x+1,y+222,round(168*ms/q.span),12,'m');txt(ms||all?'Kept for '+holdTime(ms)+' of '+holdTime(q.span).replace(' 0h',''):'Waiting for a home like this',X,y+225,'k');
   btn(best.i===state.current&&scene==='home'?'Back to the tank':'Go to '+bayName(best.i).toLowerCase(),x,y+238,170,28,()=>{state.current=best.i;scene='home';dismiss();save()},'green','leaf')
  }
 }
 btn('Wildlife map',x,y+272,84,26,()=>show('wild'),'gold');btn('Field book',X+1,y+272,84,26,()=>{tab=0;show('book')},'gold','book')
}
function followTrail(k){
 if(!state.tales?.[k]?.out)return openTales(k);
 if(carrierFull())return notify('Make room in your carrier first');
 taleKind=k;trailStep=0;trailAt=T;show('trail');chime(620)
}
// Three lights lead the way. There is no wrong turn and no hurry.
function trailView(){
 let k=taleKind;if(!state.tales?.[k]?.out)return openTales(k);
 let y=modalBox(283,'The Deep wood'),x=X-85,s=trailStep,a=min(1,(T-trailAt)/.7);
 frame(x,y,170,166,'k','n','t');deepWood(x+3,y+3,164,160,k,s+1);
 let [u,v]=[[X-44,y+66],[X+46,y+92],[X-6,y+48]][s],[p,q]=s?[[X-44,y+66],[X+46,y+92]][s-1]:[X,y+176],e=a*a*(3-2*a),bx=p+(u-p)*e+sin(T*1.7)*3,by=q+(v-q)*e+sin(T*2.6)*3;
 for(let j=1;j<5;j++)alpha(.5-j*.1,()=>oval(p+(u-p)*max(0,e-j*.09),q+(v-q)*max(0,e-j*.09),2,2,tales[k].light[0]));
 if(s===2)alpha(.5*a,()=>spr(k,X,y+112,3,false,Object.fromEntries(keys(P).map(c=>[c,'k']))));
 wisp(bx,by,k,1+s*.15);
 for(let j=0;j<3;j++)box(X-17+j*12,y+150,9,7,j<s?tales[k].light[1]:'#6d5a72','k');
 textBlock(['A light bobs between the trees. Tap it to follow.','It stopped to wait for you. Keep going.','Something is right behind it. One more step.'][s],X,y+177,150,'b');
 // Buttons below are a second way to take each step.
 let go=()=>{if(T-trailAt<.45)return;if(trailStep<2){trailStep++;trailAt=T;chime(620+trailStep*140)}else meetTale(k)};
 hit('Follow the light',x,y,170,166,go);
 btn(s<2?'Follow it':'Say hello',x,y+212,112,28,go,'green','leaf');btn('Later',X+31,y+212,54,28,()=>openTales(k),'gold')
}
function meetTale(k){
 let b=state.tales?.[k],n=now();if(!b?.out||carrierFull())return false;
 let c=rollCritter(k,moonChance());
 // The next one to visit can always pair with the last.
 if(b.last)c.gender=b.last==='Male'?'Female':'Male';
 b.out=0;b.n++;b.last=c.gender;bringHome(makePet(c,n),n,'I came to see if the stories about you were true.');
 revealAt=T-1.5;show('catch');fx(k);save();return true
}
