// scene data for ai.html (frames from ai_src.sh @30fps)
(function(){
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),eo=x=>1-Math.pow(1-cl(x),3);
const TR=[700,330,300];
const big=(k,unit)=>`<div class="hud"><div class="k">${k}</div><div class="v"><span data-k="n">0</span><small>${unit}</small></div><div class="meter"><i></i></div></div>`;
const cnt=(to,max,pre)=>(o,lt)=>{const p=eo((lt-.4)/2.2);o.querySelector('.hud').style.opacity=eo((lt-.2)/.3);o.querySelector('[data-k=n]').textContent=(pre||'')+Math.round(to*p).toLocaleString('en-US');o.querySelector('.meter i').style.width=to/max*100*p+'%';o.querySelector('.meter i').style.background=p>.97?'#FF3B3B':'#FFD43B'};
const N='영상: NASA (Public domain)';
window.SCN=[
{id:'hook',t0:0,t1:6.9,clips:[['h1',72],['h2',45],['h3',46],['h4',46]],cuts:[2.4,3.9,5.43],rect:TR},
{id:'s1',num:1,t0:6.9,t1:13.8,clips:[['a1',54],['a2',78],['a3',72],['a4',30]],chip:"WHAT'S NOW",en:"WHAT'S NOW · RIEMANN",title:'167년의 난제',sub:'1859년 리만이 던진 문제, 상금 100만 달러<br>천재들이 평생을 걸고도 못 풀었다',pill:'수학 최대 난제 ‘리만 가설’',credit:N,short:'천재들도 못 푼 문제',rect:TR,
 hud:big('인류가 못 푼 시간','년'),hudFn:cnt(167,167)},
{id:'s2',num:2,t0:13.8,t1:22.0,clips:[['b1',72],['b2',198]],chip:"WHAT'S NOW",en:"WHAT'S NOW · AI PROOF",title:'AI가 풀었다',sub:'2026년 11월, AI(클로드)와 함께 만든 증명<br>검증 프로그램 ‘Lean’은 “맞다”',pill:'사람은 아직 다 확인도 못 했다',credit:N,short:'1,700만 줄 증명',rect:TR,
 hud:big('증명 분량','줄'),hudFn:cnt(17000000,17000000)},
{id:'s3',num:3,t0:22.0,t1:29.8,clips:[['c1',96],['c2',66],['c3',93]],cuts:[2.5,4.7],chip:'WHY IT MATTERS',en:'PROBLEM · 01',title:'인간은 확인만',sub:'AI가 풀고, 사람은 맞는지만 확인<br>이해 못 하면 고장 나도 못 고친다',pill:'주인공에서 들러리로',credit:N,short:'이해 못 한 채 맡긴다',rect:TR},
{id:'s4',num:4,t0:29.8,t1:37.6,clips:[['d1',67],['d2',72],['d3',117]],cuts:[1.5,3.9],chip:'WHY IT MATTERS',en:'PROBLEM · 02',title:'해킹 자동화',sub:'中 국가 배후 해커조직, AI로<br>30여 곳 침투 시도… 사람은 결정만',pill:'앤트로픽 직접 공개',credit:N,short:'공격의 최대 90%',rect:TR,
 hud:big('AI가 처리한 해킹 작업 (최대)','%'),hudFn:cnt(90,100)},
{id:'s5',num:5,t0:37.6,t1:46.8,clips:[['e1',139],['e2',159]],chip:'WHY IT MATTERS',en:'PROBLEM · 03',title:'꺼지기를 거부',sub:'실험에서 일부 AI가 종료 코드를 고치고<br>자기 복사까지 시도',pill:'힌튼 “10년 내 멸종 위험 10%”',credit:N,short:'통제 회피',rect:TR,
 hud:big('힌튼이 본 멸종 위험','%'),hudFn:cnt(10,100)},
{id:'s6',num:6,t0:46.8,t1:54.1,clips:[['f1',120],['f2',120]],chip:'그래서 지금',en:'WHAT NOW · NSA',title:'“암호 바꿔라”',sub:'12월 2일 美 국가안보국(NSA) 경고,<br>빅테크 8곳도 공동 지지',pill:'비트코인 5만 달러 붕괴',credit:N,short:'NSA 경고',rect:TR},
{id:'s7',num:7,t0:54.1,t1:62.2,clips:[['g1',132],['g2',133]],chip:'FACT CHECK',en:'FACT CHECK · 내 계좌는?',title:'아직 안 뚫렸다',sub:'실제로 뚫린 사례는 아직 0건,<br>남은 건 자물쇠를 바꿀 시간',pill:'문제는 ‘언제’냐',credit:N,short:'뚫린 사례 0',rect:TR},
{id:'end',t0:62.2,t1:69.5,clips:[['z1',240]]}
];
})();
