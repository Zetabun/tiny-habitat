// Loaded before each suite by tools/test.cjs. It makes the game stop if a block of text runs out of the bottom of the
// box it was written in, so every screen the suites open is checked. It changes nothing in dist.
const fs=require('node:fs'),read=fs.readFileSync;
const watch=`
;{let boxes=[],oldFrame=frame,oldBlock=textBlock,oldDraw=draw,oldModal=modalBox;
 frame=(x,y,w,h,...a)=>{boxes.push([x,y,w,h]);return oldFrame(x,y,w,h,...a)};
 draw=(...a)=>{boxes=[];return oldDraw(...a)};
 modalBox=(...a)=>{boxes=[];return oldModal(...a)};
 textBlock=(s,x,y,w,c,align,gap=11)=>{
  // The box is the one its middle is in, so text that starts above its box is found as well.
  let lines=oldBlock(s,x,y,w,c,align,gap),mid=y+((lines-1)*gap+7)/2,b=boxes.findLast(b=>x>=b[0]&&x<b[0]+b[2]&&mid>=b[1]&&mid<b[1]+b[3]);
  if(b&&(y+(lines-1)*gap+7>b[1]+b[3]-1||y<b[1]+1&&y>b[1]-gap*lines))throw Error('Text runs out of its box on '+(panel||scene)+': '+s);
  return lines
 }}
`;
fs.readFileSync=(file,...a)=>{let s=read(file,...a);return typeof s==='string'&&/dist[\\/]index\.html$/.test(String(file))?s.replace(/<\/script>(?![\s\S]*<\/script>)/,()=>watch+'</script>'):s};
