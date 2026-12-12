// scene data for human.html (frames from human_src.sh @30fps)
(function(){
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),eo=x=>1-Math.pow(1-cl(x),3);
const TR=[700,330,300];
const big=(k,unit)=>`<div class="hud"><div class="k">${k}</div><div class="v"><span data-k="n">0</span><small>${unit}</small></div><div class="meter"><i></i></div></div>`;
const cnt=(to,dec,pre)=>(o,lt)=>{const p=eo((lt-.4)/2.2);o.querySelector('.hud').style.opacity=eo((lt-.2)/.3);o.querySelector('[data-k=n]').textContent=(pre||'')+(to*p).toFixed(dec);o.querySelector('.meter i').style.width=(to>50?to:to*4)*p+'%';o.querySelector('.meter i').style.background=p>.97?'#FF3B3B':'#FFD43B'};
window.SCN=[
{id:'hook',t0:0,t1:4.8,clips:[['h1',47],['h2',39],['h3',39],['h4',54]],cuts:[1.57,2.87,4.17],rect:TR},
{id:'s1',num:1,t0:4.8,t1:11.6,clips:[['a1',121],['a2',105]],chip:"WHAT'S NOW",en:"WHAT'S NOW · LABEL",title:'‘No AI’ 라벨',sub:'브랜드는 ‘AI 안 썼어요’를 광고하고,<br>美 작가조합은 ‘사람이 쓴 책’ 인증까지',pill:'Human Authored 인증',credit:'영상: DVIDS (Public domain)',short:'브랜드·인증',rect:TR},
{id:'s2',num:2,t0:11.6,t1:18.5,clips:[['b1',228]],chip:"WHAT'S NOW",en:"WHAT'S NOW · SURVEY",title:'AI 광고 거부감',sub:'‘AI 광고 쓰는 브랜드는 덜 사겠다’<br>2026 칸 라이언즈 발표 조사',pill:'해리스폴 · 美 광고협회(4A’s)',credit:'영상: Wikimedia Commons (CC BY-SA 4.0)',short:'소비자 63%',rect:TR,
 hud:big('덜 사겠다는 소비자','%'),hudFn:cnt(63,0)},
{id:'s3',num:3,t0:18.5,t1:24.3,clips:[['c1',195]],chip:"WHAT'S NOW",en:"WHAT'S NOW · ANALOG",title:'LP가 또 컸다',sub:'영국 올해 상반기 바이닐 판매,<br>1년 전보다 16.4% 증가',pill:'♪ 지금 흐르는 곡: Margie (1921)',credit:'자료: BPI · Music Week / 영상: Beachfront B-Roll (CC BY 3.0)',short:'英 LP +16.4%',rect:TR,
 hud:big('영국 LP 판매 증가율','%'),hudFn:cnt(16.4,1,'+')},
{id:'s4',num:4,t0:24.3,t1:32.8,clips:[['d1',108],['d2',106],['d3',66]],chip:'WHY IT MATTERS',en:'WHY IT MATTERS · 01',title:'희소성',sub:'AI 결과물은 무한·공짜,<br>귀해진 건 사람의 시간과 손길',pill:'흔한 건 싸지고, 드문 건 비싸진다',credit:'영상: ANU “The art of glass” (CC BY 3.0)',short:'시간과 손길',rect:TR},
{id:'s5',num:5,t0:32.8,t1:38.1,clips:[['e1',105],['e2',75]],chip:'WHY IT MATTERS',en:'WHY IT MATTERS · 02',title:'신뢰',sub:'누가 만들었는지가<br>곧 믿을 수 있는지',pill:'‘사람 인증’이 곧 브랜드',credit:'영상: “Luthierra eta biolina” (CC BY-SA 4.0)',short:'누가 만들었나',rect:TR},
{id:'s6',num:6,t0:38.1,t1:43.8,clips:[['f1',193]],chip:'WHY IT MATTERS',en:'WHY IT MATTERS · 03',title:'이야기',sub:'작은 흔적과 실수까지,<br>만든 사람의 이야기가 가격이 된다',pill:'불완전함의 가치',credit:'영상: Wikimedia Commons (CC BY 3.0)',short:'흔적과 실수',rect:TR},
{id:'end',t0:43.8,t1:52.0,clips:[['z1',246]]}
];
})();
