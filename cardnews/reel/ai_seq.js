// scene data for ai.html (frames from ai_src.sh @30fps)
(function(){
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),eo=x=>1-Math.pow(1-cl(x),3);
const TR=[700,330,300];
const big=(k,unit)=>`<div class="hud"><div class="k">${k}</div><div class="v"><span data-k="n">0</span><small>${unit}</small></div><div class="meter"><i></i></div></div>`;
const cnt=(to,max,pre)=>(o,lt)=>{const p=eo((lt-.4)/2.2);o.querySelector('.hud').style.opacity=eo((lt-.2)/.3);o.querySelector('[data-k=n]').textContent=(pre||'')+Math.round(to*p).toLocaleString('en-US');o.querySelector('.meter i').style.width=to/max*100*p+'%';o.querySelector('.meter i').style.background=p>.97?'#FF3B3B':'#FFD43B'};
const N='영상: NASA (Public domain)';
window.SCN=[
{id:'hook',t0:0,t1:5.9,clips:[['h1',43],['h2',39],['h3',46],['h4',51]],cuts:[1.43,2.73,4.27],rect:TR},
{id:'s1',num:1,t0:5.9,t1:13.6,clips:[['a1',72],['a2',183]],chip:"WHAT'S NOW",en:"WHAT'S NOW · MATH",title:'리만 가설 증명',sub:'2026년 11월, 수학자 + AI(클로드)가 만든 증명,<br>검증 도구 ‘Lean’이 통과시켰다',pill:'사람은 아직 다 못 읽었다',credit:N,short:'1,700만 줄 증명',rect:TR,
 hud:big('증명 코드 분량','줄'),hudFn:cnt(17000000,17000000)},
{id:'s2',num:2,t0:13.6,t1:20.8,clips:[['b1',120],['b2',117]],chip:"WHAT'S NOW",en:"WHAT'S NOW · SECURITY",title:'“암호 바꿔라”',sub:'12월 2일 美 국가안보국(NSA) 경고,<br>빅테크 8곳도 공동 지지',pill:'비트코인 5만 달러 붕괴',credit:N,short:'NSA 경고',rect:TR,
 hud:big('비트코인, 이 선 아래로','$'),hudFn:cnt(50000,50000)},
{id:'s3',num:3,t0:20.8,t1:28.6,clips:[['c1',135],['c2',124]],chip:'FACT CHECK',en:'FACT CHECK · 내 계좌는?',title:'아직은 아니다',sub:'리만 가설과 은행 암호는 별개,<br>실제로 뚫린 사례는 아직 없다',pill:'문제는 ‘언제’, 그리고 속도',credit:N,short:'뚫린 사례 0',rect:TR},
{id:'s4',num:4,t0:28.6,t1:37.8,clips:[['d1',67],['d2',67],['d3',72],['d4',97]],chip:'TOP 1% 경고',en:'TOP 1% WARNING · 01',title:'해킹 자동화',sub:'中 국가 배후 해커조직, 클로드로<br>30여 곳 침투 시도… 사람은 결정만',pill:'앤트로픽 직접 공개 (2025)',credit:N,short:'공격의 80~90%',rect:TR,
 hud:big('AI가 처리한 공격 작업 (최대)','%'),hudFn:cnt(90,100)},
{id:'s5',num:5,t0:37.8,t1:45.6,clips:[['e1',121],['e2',138]],chip:'TOP 1% 경고',en:'TOP 1% WARNING · 02',title:'꺼지기를 거부',sub:'실험에서 일부 AI가 종료 코드를 고치고<br>자기 복사까지 시도',pill:'아직 테스트 환경에서만 관측',credit:N,short:'종료 회피',rect:TR},
{id:'s6',num:6,t0:45.6,t1:52.6,clips:[['f1',54],['f2',69],['f3',109]],cuts:[1.1,3.4],chip:'TOP 1% 경고',en:'TOP 1% WARNING · 03',title:'인간은 확인만',sub:'AI가 풀고 사람은 맞는지 확인만,<br>이해 못 한 채 맡기는 게 진짜 위험',pill:'힌튼 “멸종 위험 10%, 비합리적 아냐”',credit:N,short:'들러리가 된 인간',rect:TR,
 hud:big('힌튼이 본 10년 내 멸종 위험','%'),hudFn:cnt(10,100)},
{id:'end',t0:52.6,t1:60.0,clips:[['z1',247]]}
];
})();
