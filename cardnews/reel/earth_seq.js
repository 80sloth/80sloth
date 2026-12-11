// scene data for earth.html (frames from earth_src.sh @30fps)
(function(){
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),eo=x=>1-Math.pow(1-cl(x),3);
const TR=[700,330,300];
const bar=(lab,ticks)=>`<div class="hud"><div class="k">${lab}</div><div class="v" data-k="v"></div><div class="meter"><i></i>${ticks}</div></div>`;
window.SCN=[
{id:'hook',t0:0,t1:6.0,clips:[['h1',30],['h2',30],['h3',30],['h4',45],['s1',45]],cuts:[1.0,2.0,3.0,4.5],rect:[375,640,330]},
{id:'s1',num:1,t0:6.0,t1:13.05,clips:[['s1',233]],en:'SUPER TYPHOON SINLAKU · APR',title:'태풍 위 일출',sub:'마리아나 제도에 닿기 몇 시간 전,<br>슈퍼태풍 위로 뜬 해',pill:'슈퍼태풍 신라쿠',credit:'NOAA / CIRA',short:'4월',rect:TR},
{id:'s2',num:2,t0:13.05,t1:19.55,clips:[['s2',216]],en:'HURRICANE POLO · SEP',title:'괴물 허리케인',sub:'5등급 허리케인의 눈,<br>둘레로 번쩍이는 번개',pill:'최고 등급 카테고리 5',credit:'NOAA / CIRA',short:'9월',rect:TR,
 hud:bar('CATEGORY','<u style="left:20%"></u><u style="left:40%"></u><u style="left:60%"></u><u style="left:80%"></u>'),
 hudFn:(o,lt)=>{const p=eo((lt-.4)/2.2);o.querySelector('.hud').style.opacity=eo((lt-.2)/.3);o.querySelector('[data-k=v]').textContent='CAT '+Math.max(1,Math.ceil(p*5));o.querySelector('.meter i').style.width=p*100+'%';o.querySelector('.meter i').style.background=p>.95?'#FF3B3B':'#FFD43B'}},
{id:'s3',num:3,t0:19.55,t1:25.55,clips:[['s3',201]],en:'HURRICANE LALA · AUG',title:'번개 폭격',sub:'허리케인이 하와이를 덮친 밤,<br>섬 위로 쏟아진 번개',pill:'하와이 빅아일랜드',credit:'NOAA / CIRA',short:'8월',rect:TR},
{id:'s4',num:4,t0:25.55,t1:33.5,clips:[['s4',260]],en:'KĪLAUEA · HAWAI‘I',title:'용암 분수',sub:'한 번의 분화로는 역대 최다,<br>48번째 용암 분수',pill:'역대 최다 기록',credit:'NOAA / CIRA',short:'6월',rect:TR,
 hud:'<div class="hud"><div class="k">용암 분수 에피소드</div><div class="v"><span data-k="n">1</span><small>번째</small></div></div>',
 hudFn:(o,lt)=>{const p=eo((lt-.4)/3.2);o.querySelector('.hud').style.opacity=eo((lt-.2)/.3);o.querySelector('[data-k=n]').textContent=Math.max(1,Math.round(48*p))}},
{id:'s5',num:5,t0:33.5,t1:39.5,clips:[['s5',201]],en:'SAHARAN DUST · JUL',title:'사하라 먼지',sub:'아프리카에서 대서양을 건너<br>아메리카 하늘까지',pill:'대서양 횡단',credit:'NOAA / CIRA',short:'7월',rect:TR,
 hud:'<div class="hud"><div class="k">아프리카 → 아메리카</div><div class="meter"><i></i><em style="left:0%;transform:none">🌍</em><em style="left:100%;transform:translateX(-100%)">🌎</em></div></div>',
 hudFn:(o,lt)=>{const p=eo((lt-.4)/4);o.querySelector('.hud').style.opacity=eo((lt-.2)/.3);o.querySelector('.meter i').style.width=p*100+'%'}},
{id:'s6',num:6,t0:39.5,t1:47.15,clips:[['s6',251]],en:'WILDFIRE SMOKE · JUL',title:'산불 연기',sub:'캐나다 산불 연기가 미국까지,<br>한때 지구에서 공기가 가장 나쁜 곳',pill:'공기질 세계 최악',credit:'NOAA / CIRA',short:'7월',rect:TR,
 hud:'<div class="hud"><div class="k">공기질 순위 (나쁜 순)</div><div class="v" data-k="r">#50</div></div>',
 hudFn:(o,lt)=>{const p=eo((lt-.4)/2.6);o.querySelector('.hud').style.opacity=eo((lt-.2)/.3);const r=Math.max(1,Math.round(50-49*p));const e=o.querySelector('[data-k=r]');e.textContent='#'+r;e.style.color=r==1?'#FF3B3B':'#fff'}},
{id:'s7',num:7,t0:47.15,t1:53.15,clips:[['s7',201]],en:'TOTAL ECLIPSE · AUG 12',title:'달 그림자',sub:'정지궤도 위성이 본 개기일식,<br>지구 위를 지나가는 달 그림자',pill:'마지막 장면',credit:'NOAA / CIRA',short:'8월 12일',rect:TR},
{id:'end',t0:53.15,t1:60.15,clips:[['z1',210]]}
];
})();
