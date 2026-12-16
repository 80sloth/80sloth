const {chromium}=require('playwright');const T=process.argv[2];const fs=require('fs');
const N=t=>Math.round(t*25)+1, F=n=>'file://'+T+'/f/'+String(n).padStart(5,'0')+'.jpg';
const eo=x=>1-Math.pow(1-x,3), ei=x=>x*x*x, eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2, L=(a,b,p)=>a+(b-a)*p;
const jobs=[];
const grow=(t0,d,fr,bgT)=>{for(let n=N(t0);n<N(t0+d);n++){const p=eo(((n-1)/25-t0)/d);jobs.push({n,bg:N(bgT),dim:.55*p,box:{x:L(fr.x,0,p),y:L(fr.y,0,p),w:L(fr.w,1080,p),h:L(fr.h,1920,p),r:L(40,0,p),sx:1,src:n}})}};
const flip=(tA,tB,tE,cx,cy)=>{const S=2.6;
 const tf=p=>{const s=1+(S-1)*p;return {s,tx:cx+(540-cx)*p-s*cx,ty:cy+(960-cy)*p-s*cy}};
 for(let n=N(tA);n<N(tB);n++){const p=ei(((n-1)/25-tA)/(tB-tA));jobs.push({n,av:n,tf:tf(p)})}
 const w0=165*S,h0=325*S,fz=N(tB)-1;
 for(let n=N(tB);n<N(tE);n++){const q=((n-1)/25-tB)/(tE-tB);let w=w0,h=h0,r=48,sx=1;
  if(q<.35){sx=eo(q/.35)}else{const e=eio((q-.35)/.65);w=L(w0,1080,e);h=L(h0,1920,e);r=L(48,0,e)}
  jobs.push({n,av:fz,tf:tf(1),dim:.35,box:{x:540-w/2,y:960-h/2,w,h,r,sx,src:n}})}};
grow(5.36,.48,{x:12,y:1325,w:463,h:550},5.32);
flip(11.6,12.0,12.5,838,950);
flip(32.72,33.12,33.6,826,951);
grow(40.88,.48,{x:340,y:1150,w:400,h:560},40.84);
flip(47.92,48.32,48.8,841,925);
grow(52.2,.48,{x:340,y:1150,w:400,h:560},52.16);
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1920}});await pg.goto('file://'+T+'/tr.html');
for(const j of jobs){await pg.evaluate(async ({j,bg,av,bi})=>{
 const $=id=>document.getElementById(id);const ld=(el,src)=>new Promise(r=>{if(!src){el.style.display='none';return r()}el.style.display='block';if(el.src===src)return r();el.onload=r;el.src=src});
 await ld($('bg'),bg);await ld($('av'),av);
 $('av').style.transform=j.tf?`translate(${j.tf.tx}px,${j.tf.ty}px) scale(${j.tf.s})`:'none';
 $('dim').style.opacity=j.dim||0;const B=$('box');
 if(j.box){const x=j.box;B.style.display='block';Object.assign(B.style,{left:x.x+'px',top:x.y+'px',width:x.w+'px',height:x.h+'px',borderRadius:x.r+'px',transform:`scaleX(${x.sx})`});
  await ld($('bi'),bi);const s=Math.max(x.w/1080,x.h/1920);Object.assign($('bi').style,{width:1080*s+'px',height:1920*s+'px'});}else B.style.display='none';
},{j,bg:j.bg?F(j.bg):null,av:j.av?F(j.av):null,bi:j.box?F(j.box.src):null});
 await pg.screenshot({path:T+'/o/'+String(j.n).padStart(5,'0')+'.jpg',type:'jpeg',quality:92});}
await b.close();console.log(jobs.length)})();
