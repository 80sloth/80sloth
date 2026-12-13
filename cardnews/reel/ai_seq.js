// scene data for ai.html (frames from ai_src.sh @30fps)
(function(){
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),eo=x=>1-Math.pow(1-cl(x),3);
const TR=[700,330,300];
const big=(k,unit)=>`<div class="hud"><div class="k">${k}</div><div class="v"><span data-k="n">0</span><small>${unit}</small></div><div class="meter"><i></i></div></div>`;
const cnt=(to,max,pre)=>(o,lt)=>{const p=eo((lt-.4)/2.2);o.querySelector('.hud').style.opacity=eo((lt-.2)/.3);o.querySelector('[data-k=n]').textContent=(pre||'')+Math.round(to*p).toLocaleString('en-US');o.querySelector('.meter i').style.width=to/max*100*p+'%';o.querySelector('.meter i').style.background=p>.97?'#FF3B3B':'#FFD43B'};
const N='영상: NASA (Public domain)';
window.SCN=[
{id:'hook',t0:0,t1:6.9,clips:[['h1',72],['h2',45],['h3',45],['h4',46]],cuts:[2.4,3.9,5.4],rect:TR},
{id:'s1',num:1,t0:6.9,t1:16.2,clips:[['a1',78],['a2',54],['a3',72],['a4',96]],cuts:[1.9,3.7,6.1],chip:"WHAT'S NOW",en:"WHAT'S NOW · RIEMANN",title:'AI가 풀었다',sub:'상금 100만 달러 수학 최대 난제 ‘리만 가설’<br>2026년 11월, AI(클로드)와 함께 만든 증명',pill:'검증은 통과, 사람은 아직 확인 중',credit:N,short:'167년 난제 해결',rect:TR,
 hud:big('인류가 못 푼 시간','년'),hudFn:cnt(167,167)},
{id:'s2',num:2,t0:16.2,t1:30.9,clips:[['b1',78],['b6',141],['b2',96],['b4',81],['b5',69]],cuts:[1.9,6.6,9.8,12.4],chip:'WHY IT MATTERS',en:'PROBLEM · 01',title:'암호가 흔들린다',sub:'은행 앱은 ‘아무도 못 푸는 수학 문제’로 잠겨 있다,<br>그런데 AI가 못 풀던 문제를 풀어버렸다',pill:'은행 자물쇠라고 못 풀까?',credit:N,short:'수학 자물쇠 위기',rect:TR,
 hud:`<div class="hud mine"><div class="k">다음 문제가 은행 자물쇠라면?</div><div class="mt">내 계좌 암호도<br><em>위험해진다</em></div></div>`,hudFn:(o,lt)=>{const h=o.querySelector('.hud');const k=o.querySelector('.hud .k'),m=o.querySelector('.mt');const a=eo((lt-10.1)/.25),q=eo((lt-12.75)/.3);h.style.opacity=1;k.style.opacity=a;m.style.opacity=cl((lt-12.75)/.1);m.style.transform=`scale(${1.6-.6*q})`;m.style.transformOrigin='0 50%'}},
{id:'s3',num:3,t0:30.9,t1:38.0,clips:[['d1',66],['d2',90],['d3',78]],cuts:[1.5,4.5],chip:'WHY IT MATTERS',en:'PROBLEM · 02',title:'해킹 자동화',sub:'中 국가 배후 해커조직, AI로<br>30여 곳 침투 시도 (앤트로픽 공개)',pill:'사람은 결정만, 나머진 AI',credit:N,short:'해킹의 최대 90%',rect:TR,
 hud:big('AI가 처리한 해킹 작업 (최대)','%'),hudFn:cnt(90,100)},
{id:'s4',num:4,t0:38.0,t1:47.2,clips:[['e1',132],['e2',165]],chip:'WHY IT MATTERS',en:'PROBLEM · 03',title:'꺼지기를 거부',sub:'실험에서 일부 AI가 종료 코드를 고치고<br>자기 복사까지 시도',pill:'힌튼 “10년 내 멸종 위험 10%”',credit:N,short:'통제 회피',rect:TR,
 hud:big('힌튼이 본 멸종 위험','%'),hudFn:cnt(10,100)},
{id:'s5',num:5,t0:47.2,t1:58.7,clips:[['f1',156],['f2',132],['f3',78]],cuts:[4.5,8.9],chip:'그래서 지금',en:'WHAT NOW · NSA',title:'“암호 바꿔라”',sub:'12월 2일 美 국가안보국(NSA) 경고,<br>더 센 공격에도 안 뚫리는 새 암호로',pill:'AI가 와도 버틸 자물쇠로',credit:N,short:'NSA 경고',rect:TR},
{id:'s6',num:6,t0:58.7,t1:69.7,clips:[['g1',174],['g2',84],['g3',93]],cuts:[5.1,7.9],chip:'FACT CHECK',en:'FACT CHECK · 내 계좌는?',title:'아직 안 뚫렸다',sub:'실제로 뚫린 사례는 아직 0건,<br>언제까지 안전할진 아무도 모른다',pill:'AI보다 먼저 바꿔야 산다',credit:N,short:'뚫린 사례 0',rect:TR},
{id:'end',t0:69.7,t1:78.2,clips:[['z1',279]]}
];
})();
