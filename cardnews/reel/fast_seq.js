// scene data for exp.html (frames from exp_src.sh @30fps)
(function(){
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),eo=x=>1-Math.pow(1-cl(x),3),eb=x=>{x=cl(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const TR=[700,330,300];
const won=e=>Math.round(e).toLocaleString('en-US');
// price HUD: target in 억원, x = ratio vs previous rank
const P=(target,x,lab)=>({
 hud:`<div class="hud"><div class="k">${lab||'최고 속도 (시속)'}</div><div class="v"><span data-k="p">0</span><small>km/h</small></div>${x?`<div class="pill" data-k="x" style="background:#FFD43B;color:#111;margin-top:14px;font-family:Pretendard">${x}</div>`:''}</div>`,
 hudFn:(o,lt)=>{const p=eo((lt-.35)/2.1);o.querySelector('.hud').style.opacity=eo((lt-.2)/.3);
  const v=target*Math.pow(p,1.6);o.querySelector('[data-k=p]').textContent=won(Math.max(v,target*0.001));
  const xe=o.querySelector('[data-k=x]');if(xe){const q=eb((lt-2.5)/.35);xe.style.opacity=cl((lt-2.5)/.1);xe.style.transform=`scale(${.5+.5*q})`;xe.style.transformOrigin='0 50%'}
  const pe=o.querySelector('.hud .v');const pop=lt>2.45&&lt<2.75?1+.08*Math.sin((lt-2.45)/.3*Math.PI):1;pe.style.transform=`scale(${pop})`;pe.style.transformOrigin='0 50%';}});
window.SCN=[
{id:'hook',t0:0,t1:5.3,clips:[['h2',30],['h3',30],['h4',30],['h1',30],['h5',39]],cuts:[1.0,2.0,3.0,4.0],rect:[375,640,330]},
{id:'s1',num:1,rank:7,t0:5.3,t1:11.05,clips:[['a1',194]],en:'CHEETAH',title:'치타',sub:'땅 위에서 가장 빠른 동물<br>100m를 약 6초에',pill:'지상 최강 스프린터',credit:'Cheetahs on the Edge / Wikimedia Commons',short:'약 100',rect:TR,...P(100)},
{id:'s2',num:2,rank:6,t0:11.05,t1:17.9,clips:[['b1',114],['b2',113]],en:'SR-71 BLACKBIRD',title:'블랙버드',sub:'역대 가장 빠른 제트기<br>(1976년 세계 기록)',pill:'음속의 3배 이상',credit:'U.S. Air Force / NASA',short:'3,530',rect:TR,...P(3530,'7위의 35배')},
{id:'s3',num:3,rank:5,t0:17.9,t1:24.05,clips:[['c1',69],['c2',69],['c3',68]],en:'NORTH AMERICAN X-15',title:'X-15',sub:'사람이 탄 가장 빠른 비행기<br>(1967년, 마하 6.7)',pill:'유인 비행기 최고 기록',credit:'NASA',short:'7,274',rect:TR,...P(7274,'6위의 2배')},
{id:'s4',num:4,rank:4,t0:24.05,t1:30.65,clips:[['d1',129],['d2',90]],en:'INTERNATIONAL SPACE STATION',title:'우주정거장',sub:'90분마다 지구 한 바퀴<br>하루에 해돋이 16번',pill:'초속 7.7km',credit:'NASA',short:'약 28,000',rect:TR,...P(28000,'5위의 4배')},
{id:'s5',num:5,rank:3,t0:30.65,t1:36.8,clips:[['e1',60],['e2',72],['e3',74]],en:'APOLLO 10 · 1969',title:'아폴로 10호',sub:'달에서 돌아오던 우주선<br>인간이 가장 빠르게 이동한 기록',pill:'인간 최고 속도',credit:'NASA',short:'39,897',rect:TR,...P(39897,'4위의 1.4배')},
{id:'s6',num:6,rank:2,t0:36.8,t1:43.15,clips:[['f1',60],['f2',78],['f3',74]],en:'PLANET EARTH',title:'지구',sub:'지금 이 순간에도<br>우리는 태양 주위를 돌고 있어요',pill:'당신도 지금 이 속도',credit:'NASA',short:'약 107,000',rect:TR,...P(107000,'3위의 2.7배','공전 속도 (시속)')},
{id:'s7',num:7,rank:1,t0:43.15,t1:50.45,clips:[['g1',75],['g2',90],['g3',75]],en:'PARKER SOLAR PROBE',title:'파커 탐사선',sub:'태양에 가장 가까이 간 탐사선<br>서울→부산 약 2초',pill:'인류가 만든 가장 빠른 물체',credit:'NASA (animation)',short:'692,000',rect:TR,...P(692000,'2위의 6.5배')},
{id:'end',t0:50.45,t1:57.05,clips:[['z1',198]]}
];
})();
