const {chromium}=require('playwright');const fs=require('fs');const OUT=process.argv[2];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function stroke(p,x1,y1,x2,y2,n=30){await p.mouse.move(x1,y1);await p.mouse.down();for(let i=1;i<=n;i++){await p.mouse.move(x1+(x2-x1)*i/n,y1+(y2-y1)*i/n);await sleep(28);}await p.mouse.up();}
(async()=>{const dir=OUT+'/f_catbig';fs.mkdirSync(dir,{recursive:true});for(const f of fs.readdirSync(dir))fs.unlinkSync(dir+'/'+f);
const b=await chromium.launch();const c=await b.newContext({viewport:{width:3000,height:2000},locale:'ko-KR'});const p=await c.newPage();
await p.goto('https://pet-the-cat.pages.dev/');await sleep(3500);
const bx=await p.evaluate(()=>{const e=[...document.querySelectorAll('canvas,img')].sort((a,b)=>b.getBoundingClientRect().width*b.getBoundingClientRect().height-a.getBoundingClientRect().width*a.getBoundingClientRect().height)[0];const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height}});console.log(JSON.stringify(bx));
const s=await c.newCDPSession(p);const fr=[];s.on('Page.screencastFrame',ev=>{fr.push([ev.metadata.timestamp,ev.data]);s.send('Page.screencastFrameAck',{sessionId:ev.sessionId}).catch(()=>{});});
await s.send('Page.startScreencast',{format:'jpeg',quality:92,maxWidth:3000,maxHeight:2000});
const cx=bx.x+bx.w*0.5,cy=bx.y+bx.h*0.45;
for(let k=0;k<4;k++)await stroke(p,cx-300,cy,cx+250,cy-40);
const sw=await p.$$('button');for(const i of [2,3,4]){if(sw[i]){await sw[i].click().catch(()=>{});await sleep(400);for(let k=0;k<2;k++)await stroke(p,cx-300,cy,cx+250,cy);}}
await sleep(400);await s.send('Page.stopScreencast');
let list='';fr.forEach(([t,d],i)=>{const fn=String(i).padStart(5,'0')+'.jpg';fs.writeFileSync(dir+'/'+fn,Buffer.from(d,'base64'));const nt=i+1<fr.length?fr[i+1][0]:t+0.05;list+=`file '${fn}'\nduration ${(nt-t).toFixed(4)}\n`;});
fs.writeFileSync(dir+'/list.txt',list);console.log('frames',fr.length);await b.close();})();
