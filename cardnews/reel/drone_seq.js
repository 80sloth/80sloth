// scene data for drone.html (frames from drone_src.sh @30fps)
(function(){
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),eo=x=>1-Math.pow(1-cl(x),3);
const TR=[700,330,300];
const big=(k,unit)=>`<div class="hud"><div class="k">${k}</div><div class="v"><span data-k="n">0</span><small>${unit}</small></div><div class="meter"><i></i></div></div>`;
const cnt=(to,max,dec)=>(o,lt)=>{const p=eo((lt-.4)/2.2);o.querySelector('.hud').style.opacity=eo((lt-.2)/.3);o.querySelector('[data-k=n]').textContent=(to*p).toLocaleString('en-US',{maximumFractionDigits:dec||0,minimumFractionDigits:dec||0});o.querySelector('.meter i').style.width=to/max*100*p+'%';o.querySelector('.meter i').style.background=p>.97?'#FF3B3B':'#FFD43B'};
const CR='영상: “Valdosta USA 250 Celebration, Drone show” (CC BY 4.0)';
window.SCN=[
{id:'hook',t0:0,t1:5.0,clips:[['h1',49],['h2',36],['h3',36],['h4',44]],cuts:[1.63,2.83,4.03],rect:TR},
{id:'s1',num:1,t0:5.0,t1:11.3,clips:[['a1',120],['a2',90]],chip:"WHAT'S NOW",en:"WHAT'S NOW · CITIES",title:'불꽃 대신 드론',sub:'美 투손 ‘올해가 마지막 불꽃놀이’,<br>LA 로즈볼·시카고 교외도 드론으로',pill:'건국 250주년 밤하늘도 드론',credit:CR,short:'도시들이 갈아탄다',rect:TR},
{id:'s2',num:2,t0:11.3,t1:17.7,clips:[['b1',105],['b2',109]],chip:"WHAT'S NOW",en:"WHAT'S NOW · RECORD",title:'세계 기록',sub:'2026년 5월 중국 쓰촨 두장옌,<br>한 번에 띄운 드론 수 기네스 경신',pill:'영상은 美 조지아 소도시 쇼',credit:CR,short:'3만 3,615대',rect:TR,
 hud:big('한 번에 띄운 드론','대'),hudFn:cnt(33615,33615)},
{id:'s3',num:3,t0:17.7,t1:25.4,clips:[['c1',109],['c2',145]],chip:'WHY IT MATTERS',en:'WHY IT MATTERS · 01',title:'불이 안 난다',sub:'불티·연기·잔해가 없어<br>산불 위험 지역도 쇼를 열 수 있다',pill:'캘리포니아·콜로라도가 먼저 바꿨다',credit:'영상: 불꽃 JaydenChao / 드론 Valdosta USA 250 (CC BY 4.0)',short:'산불·연기 0',rect:TR},
{id:'s4',num:4,t0:25.4,t1:32.2,clips:[['d1',111],['d2',115]],chip:'WHY IT MATTERS',en:'WHY IT MATTERS · 02',title:'조용하다',sub:'불꽃놀이는 최대 170dB,<br>반려동물·참전용사에겐 공포',pill:'드론쇼는 음악만 있으면 끝',credit:CR,short:'소음 걱정 끝',rect:TR,
 hud:big('불꽃놀이 소음 (최대)','dB'),hudFn:cnt(170,170)},
{id:'s5',num:5,t0:32.2,t1:37.7,clips:[['e1',80],['e2',109]],chip:'WHY IT MATTERS',en:'WHY IT MATTERS · 03',title:'하늘 = 광고판',sub:'로고도 글자도 원하는 대로,<br>밤하늘이 통째로 브랜드 무대',pill:'한 번 짠 쇼는 재사용도 가능',credit:CR,short:'로고·글자 그대로',rect:TR},
{id:'s6',num:6,t0:37.7,t1:47.7,clips:[['f1',39],['f2',39],['f3',39],['f4',39],['f5',39],['f6',39],['f7',39],['f8',51]],cuts:[.6,1.9,3.2,4.5,5.8,7.1,8.4],chip:'HIGHLIGHT',en:'HIGHLIGHT · USA 250',title:'실제 쇼 하이라이트',sub:'독수리·성조기·우주왕복선·자유의 여신상,<br>전부 드론 수백 대가 그린 그림',pill:'♪ The Stars and Stripes Forever',credit:CR,short:'하이라이트',rect:TR},
{id:'end',t0:47.7,t1:55.0,clips:[['z1',240]]}
];
})();
