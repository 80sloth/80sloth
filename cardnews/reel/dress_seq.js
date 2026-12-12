// scene data for dress.html (frames from dress_src.py @30fps)
(function(){
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),eo=x=>1-Math.pow(1-cl(x),3);
const TR=[700,330,300];
const big=(k,unit)=>`<div class="hud"><div class="k">${k}</div><div class="v"><span data-k="n">0</span><small>${unit}</small></div><div class="meter"><i></i></div></div>`;
const cnt=(to,fmt,pct)=>(o,lt)=>{const p=eo((lt-.4)/2.2);o.querySelector('.hud').style.opacity=eo((lt-.2)/.3);o.querySelector('[data-k=n]').textContent=fmt(to*p);o.querySelector('.meter i').style.width=pct*p+'%';o.querySelector('.meter i').style.background=p>.97?'#FF3B3B':'#FFD43B'};
const PD='자료사진: 1985 백악관 · 리벤지 드레스 아님 (Public domain)';
window.SCN=[
{id:'hook',t0:0,t1:4.2,clips:[['h1',64],['h2',84]],cuts:[2.13],rect:TR},
{id:'s1',num:1,t0:4.2,t1:12.0,clips:[['a1',255]],chip:'WHAT HAPPENED',en:"SOTHEBY'S NEW YORK · 12.9",title:'95억 낙찰',sub:'다이애나비 ‘리벤지 드레스’<br>수수료 포함 719만 6천 달러',pill:'패션 의류 경매 세계 최고가',credit:'사진: 소더비 뉴욕 본사 (CC BY 4.0)',short:'약 95억 원',rect:TR,
 hud:big('최종 낙찰가 (수수료 포함)','$'),hudFn:cnt(7196000,x=>Math.round(x/1000)*1000>0?Math.round(x/1000).toLocaleString('en-US')+',000':'0',100)},
{id:'s2',num:2,t0:12.0,t1:16.9,clips:[['b1',168]],chip:'WHAT HAPPENED',en:'ESTIMATE ×24',title:'예상가 24배',sub:'예상가 15만~30만 달러,<br>15분간의 경합 끝에',pill:'구매자는 비공개',credit:PD,short:'15분 경합',rect:TR,
 hud:big('예상가 대비','배'),hudFn:cnt(24,x=>'×'+Math.round(x),100)},
{id:'s3',num:3,t0:16.9,t1:26.3,clips:[['c1',303]],chip:'THE STORY',en:'JUNE 29, 1994',title:'그날 밤',sub:'찰스 왕세자가 TV에서 불륜을 인정한 날,<br>어깨를 드러낸 검은 실크 드레스로 등장',pill:'디자이너 크리스티나 스탬볼리안',credit:'자료사진: 1985 백악관 찰스·다이애나 (Public domain)',short:'1994.6.29',rect:TR},
{id:'s4',num:4,t0:26.3,t1:32.5,clips:[['d1',207]],chip:'RECORD',en:'WORLD RECORD',title:'먼로도 넘었다',sub:'마릴린 먼로 드레스(2016, 481만 달러)<br>기록을 10년 만에 경신',pill:'다이애나 물품 중에서도 최고가',credit:PD,short:'먼로 기록 경신',rect:TR},
{id:'s5',num:5,t0:32.5,t1:40.3,clips:[['e1',255]],chip:'RECORD',en:'1997 TO 2026',title:'29년 만에 97배',sub:'1997년 다이애나가 직접 내놓은 자선 경매<br>당시 약 7만 4천 달러',pill:'크리스티 자선 경매',credit:'자료사진: 1985 백악관 (Public domain)',short:'7.4만→720만$',rect:TR,
 hud:big('1997년 대비','배'),hudFn:cnt(97,x=>'×'+Math.round(x),100)},
{id:'s6',num:6,t0:40.3,t1:43.9,clips:[['f1',129]],chip:'WHY IT MATTERS',en:'WHY IT MATTERS',title:'옷이 아니라 이야기',sub:'사람들이 산 건 드레스가 아니라<br>‘그날의 이야기’',pill:'스토리가 곧 가격',credit:'자료사진: 1985 백악관 (Public domain)',short:'이야기의 값',rect:TR},
{id:'end',t0:43.9,t1:51.5,clips:[['z1',240]]}
];
})();
