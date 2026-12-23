// CDP screencast recorder: crisp 1080x1920 frames with timestamps
const {chromium}=require('playwright');const fs=require('fs');
const OUT=process.argv[2];const ONLY=process.argv[3];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function stroke(p,x1,y1,x2,y2,n=25){await p.mouse.move(x1,y1);await p.mouse.down();for(let i=1;i<=n;i++){await p.mouse.move(x1+(x2-x1)*i/n,y1+(y2-y1)*i/n);await sleep(28);}await p.mouse.up();}
async function rec(name,url,pre,fn,vp={width:1080,height:1920},dsf=1){
 if(ONLY&&ONLY!==name)return;
 const dir=OUT+'/f_'+name;fs.mkdirSync(dir,{recursive:true});for(const f of fs.readdirSync(dir))fs.unlinkSync(dir+'/'+f);
 const b=await chromium.launch();const c=await b.newContext({viewport:vp,deviceScaleFactor:dsf,locale:'ko-KR'});
 const p=await c.newPage();await p.goto(url,{timeout:40000});
 try{await pre(p);}catch(e){console.log(name,'PRE ERR',e.message.slice(0,120))}
 const s=await c.newCDPSession(p);const frames=[];
 s.on('Page.screencastFrame',async ev=>{frames.push([ev.metadata.timestamp,ev.data]);s.send('Page.screencastFrameAck',{sessionId:ev.sessionId}).catch(()=>{});});
 await s.send('Page.startScreencast',{format:'jpeg',quality:92,maxWidth:vp.width*dsf,maxHeight:vp.height*dsf,everyNthFrame:1});
 try{await fn(p);}catch(e){console.log(name,'ERR',e.message.slice(0,120))}
 await sleep(500);await s.send('Page.stopScreencast');
 // write concat list with durations
 let list='';frames.forEach(([t,d],i)=>{const fn=`${String(i).padStart(5,'0')}.jpg`;fs.writeFileSync(dir+'/'+fn,Buffer.from(d,'base64'));const nt=i+1<frames.length?frames[i+1][0]:t+0.05;list+=`file '${fn}'\nduration ${(nt-t).toFixed(4)}\n`;});
 if(frames.length)list+=`file '${String(frames.length-1).padStart(5,'0')}.jpg'\n`;
 fs.writeFileSync(dir+'/list.txt',list);
 await c.close();await b.close();console.log(name,'frames',frames.length,'dur',frames.length?(frames.at(-1)[0]-frames[0][0]).toFixed(1):0);}
(async()=>{
 await rec('cat','https://pet-the-cat.pages.dev/',async p=>{await sleep(3000);},async p=>{
  const bx=await p.evaluate(()=>{const e=[...document.querySelectorAll('canvas,img')].sort((a,b)=>b.getBoundingClientRect().width*b.getBoundingClientRect().height-a.getBoundingClientRect().width*a.getBoundingClientRect().height)[0];const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height}});
  console.log('cat box',JSON.stringify(bx));const cx=bx.x+bx.w*0.45,cy=bx.y+bx.h*0.45;
  for(let k=0;k<4;k++){await stroke(p,cx-bx.w*0.25,cy,cx+bx.w*0.2,cy-bx.h*0.05,30);}
  const sw=await p.$$('button');
  for(const i of [2,3,4]){ if(sw[i]){await sw[i].click().catch(()=>{});await sleep(500);for(let k=0;k<2;k++)await stroke(p,cx-bx.w*0.25,cy,cx+bx.w*0.2,cy,30);} }
 },{width:1080,height:1920},1);
 await rec('horse','https://pet-the-horse.pages.dev/',async p=>{await sleep(3000);},async p=>{
  for(let k=0;k<4;k++){await stroke(p,460,1120,660,1200,25);await stroke(p,660,1200,480,1280,25);}
 });
 await rec('sansa','https://sansatemple.com/',async p=>{await sleep(18000);},async p=>{
  await sleep(1200);
  for(const fx of [0.40,0.60,0.60,0.19]){await p.mouse.click(720*fx,1280*0.958);await sleep(2600);}
 },{width:720,height:1280},1);
 await rec('slop','https://youraislopbores.me/',async p=>{await sleep(3000);
  const cb=await p.$$('input[type=checkbox]');for(const c of cb){await c.check().catch(()=>{});}
  await p.getByText('enter site').click().catch(()=>console.log('no enter'));await sleep(1500);
  await p.getByRole('button',{name:/got it|ok|okay|continue/i}).first().click({timeout:4000}).catch(()=>console.log('no gotit'));await sleep(1000);
 },async p=>{
  await sleep(800);const ta=p.locator('textarea, input[type=text]').first();await ta.click().catch(()=>{});await ta.type('how many Rs in strawberry?',{delay:90}).catch(()=>console.log('no type'));await sleep(2000);
 },{width:720,height:1280},1);
})();
