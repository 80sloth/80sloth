const {chromium}=require('playwright');const fs=require('fs');const F=process.argv[2];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
const sc=JSON.parse(fs.readFileSync(F+'/sc.json'));
for(let i=0;i<sc.length;i++){const [t,h,u]=sc[i];await p.goto('file://'+F+'/ov.html?t='+encodeURIComponent(t)+'&h='+encodeURIComponent(h)+'&u='+encodeURIComponent(u));await p.waitForTimeout(400);await p.screenshot({path:F+'/png/s'+i+'.png',omitBackground:true});}
await p.goto('file://'+F+'/end.html');await p.waitForTimeout(400);await p.screenshot({path:F+'/png/end.png'});await b.close();})();
