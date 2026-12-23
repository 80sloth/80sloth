const {chromium}=require('playwright');const T=process.argv[2];
const N=t=>Math.round(t*25)+1, F=n=>'file://'+T+'/f/'+String(n).padStart(5,'0')+'.jpg';
const eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2, L=(a,b,p)=>a+(b-a)*p;
const jobs=[];
// phone rect {x,y,w,h}; tB = cut time to screen recording
const flip=(tB,ph)=>{const tA=tB-.32,tE=tB+.56,D=tE-tA,fz=N(tB)-1;
 for(let n=N(tA);n<N(tE);n++){const t=(n-1)/25,u=eio((t-tA)/D);
  const cx=L(ph.x+ph.w/2,540,u),cy=L(ph.y+ph.h/2,960,u),w=L(ph.w,1080,u),h=L(ph.h,1920,u);
  const ang=L(0,180,Math.min(1,(t-tA)/(D*.62)));// flip completes at 62%
  const front=ang<90; const bgN=t<tB?n:fz;
  const z=1+.12*u;
  jobs.push({n,av:F(bgN),z,dim:.6*u,card:{x:cx-w/2,y:cy-h/2,w,h,r:L(26,0,u),rot:front?ang:ang-180,
   img:front?F(fz< n? fz : n):F(Math.max(n,N(tB))),front,ph}})}};
flip(12.0,{x:757,y:787,w:163,h:325});
flip(33.12,{x:745,y:790,w:163,h:322});
flip(48.32,{x:760,y:750,w:162,h:350});
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1920}});await pg.goto('file://'+T+'/tr2.html');
for(const j of jobs){await pg.evaluate(async (j)=>{
 const av=document.getElementById('av');await new Promise(r=>{if(av.src===j.av)return r();av.onload=r;av.src=j.av});
 av.style.transform=`translate(${540*(1-j.z)}px,${960*(1-j.z)}px) scale(${j.z})`;
 document.getElementById('dim').style.opacity=j.dim;
 const c=j.card,C=document.getElementById('card');const im=new Image();im.src=c.img;await im.decode();
 Object.assign(C.style,{left:c.x+'px',top:c.y+'px',width:c.w+'px',height:c.h+'px',borderRadius:c.r+'px',transform:`rotateY(${c.rot}deg)`,backgroundImage:`url(${c.img})`});
 if(c.front){const s=c.w/c.ph.w;C.style.backgroundSize=`${1080*s}px ${1920*s}px`;C.style.backgroundPosition=`${-c.ph.x*s}px ${-c.ph.y*s*(c.h/c.ph.h)/(s)}px`;C.style.backgroundSize=`${1080*s}px ${1920*(c.h/c.ph.h)}px`;}
 else{const s=Math.max(c.w/1080,c.h/1920);C.style.backgroundSize=`${1080*s}px ${1920*s}px`;C.style.backgroundPosition='center';}
},j);await pg.screenshot({path:T+'/o2/'+String(j.n).padStart(5,'0')+'.jpg',type:'jpeg',quality:92});}
await b.close();console.log(jobs.length)})();
