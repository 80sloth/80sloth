const {chromium}=require('playwright');const T=process.argv[2];
const N=t=>Math.round(t*25)+1, F=n=>'file://'+T+'/f/'+String(n).padStart(5,'0')+'.jpg';
const eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2, L=(a,b,p)=>a+(b-a)*p;
const jobs=[];
const tr=(tB,ph,hmax)=>{const tA=tB-.4,tM=tB+.04,tE=tB+.64,fz=N(tB)-1;
 const C={x:ph.x-70,y:ph.y-60,w:ph.w+150,h:ph.h+120};if(hmax)C.h=hmax;
 const sw=ph.w,sh=sw*16/9,sx=C.w-(ph.x-C.x)-ph.w,sy=ph.y-C.y+(ph.h-sh)/2,scx=sx+sw/2,scy=sy+sh/2;
 let endFlip=null;
 for(let n=N(tA);n<N(tE);n++){const t=(n-1)/25;let s,Tx,Ty,fs,front;
  if(t<tM){const q=eio((t-tA)/(tM-tA));s=L(1,1.45,q);const c=Math.cos(Math.PI*q);fs=Math.max(.02,Math.abs(c));front=c<0;
   const cx=L(C.x+C.w/2,C.x+C.w/2+.3*(540-C.x-C.w/2),q),cy=L(C.y+C.h/2,C.y+C.h/2+.3*(960-C.y-C.h/2),q);Tx=cx-s*C.w/2;Ty=cy-s*C.h/2;
   endFlip={px:Tx+s*scx,py:Ty+s*scy};}
  else{const z=eio((t-tM)/(tE-tM));s=L(1.45,1080/sw,z);fs=1;front=true;const px=L(endFlip.px,540,z),py=L(endFlip.py,960,z);Tx=px-s*scx;Ty=py-s*scy;}
  jobs.push({n,av:F(t<tB?n:fz),dim:Math.min(.55,(t-tA)/(tM-tA)*.55),C,s,Tx,Ty,fs,front,crop:F(front?fz:n),scr:F(Math.max(n,N(tB))),sx,sy,sw,sh})}};
tr(12.0,{x:757,y:787,w:163,h:325});
tr(33.12,{x:745,y:790,w:163,h:322});
tr(48.32,{x:760,y:750,w:162,h:350},335);
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1920}});await pg.goto('file://'+T+'/tr3.html');
for(const j of jobs){await pg.evaluate(async (j)=>{const $=i=>document.getElementById(i);
 const ld=(el,src)=>new Promise(r=>{if(el.src===src)return r();el.onload=r;el.src=src});
 await ld($('av'),j.av);await ld($('crop'),j.crop);await ld($('si'),j.scr);
 $('dim').style.opacity=j.dim;const B=$('box');B.style.width=j.C.w+'px';B.style.height=j.C.h+'px';
 // flip squash around box center: translate to center, scaleX, back
 B.style.transform=`translate(${j.Tx}px,${j.Ty}px) scale(${j.s}) translate(${j.C.w/2}px,0) scaleX(${j.fs}) translate(${-j.C.w/2}px,0)`;
 const cr=$('crop');Object.assign(cr.style,{width:'1080px',height:'1920px',left:(j.front? -(1080-j.C.x-j.C.w):-j.C.x)+'px',top:-j.C.y+'px',transform:j.front?'scaleX(-1)':'none'});
 const S=$('scr');S.style.display=j.front?'block':'none';Object.assign(S.style,{left:j.sx+'px',top:j.sy+'px',width:j.sw+'px',height:j.sh+'px',borderWidth:(5/Math.max(1,j.s/2))+'px'});
 const k=Math.max(j.sw/1080,j.sh/1920);Object.assign($('si').style,{width:1080*k+'px',height:1920*k+'px'});
 $('inner').style.borderRadius=(30/j.s*1.45)+'px';
},j);await pg.screenshot({path:T+'/o3/'+String(j.n).padStart(5,'0')+'.jpg',type:'jpeg',quality:92});}
await b.close();console.log(jobs.length)})();
