// scene data for exp.html (frames from exp_src.sh @30fps)
(function(){
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),eo=x=>1-Math.pow(1-cl(x),3),eb=x=>{x=cl(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const TR=[700,330,300];
const won=e=>e>=10000?(Math.floor(e/10000)).toLocaleString('en-US')+'조':Math.round(e).toLocaleString('en-US')+'억';
// price HUD: target in 억원, x = ratio vs previous rank
const P=(target,x,lab)=>({
 hud:`<div class="hud"><div class="k">${lab||'가격 (원화 환산)'}</div><div class="v"><span data-k="p">0</span><small>원</small></div>${x?`<div class="pill" data-k="x" style="background:#FFD43B;color:#111;margin-top:14px;font-family:Pretendard">${x}</div>`:''}</div>`,
 hudFn:(o,lt)=>{const p=eo((lt-.35)/2.1);o.querySelector('.hud').style.opacity=eo((lt-.2)/.3);
  const v=target*Math.pow(p,2.2);o.querySelector('[data-k=p]').textContent=won(Math.max(v,target*0.001));
  const xe=o.querySelector('[data-k=x]');if(xe){const q=eb((lt-2.5)/.35);xe.style.opacity=cl((lt-2.5)/.1);xe.style.transform=`scale(${.5+.5*q})`;xe.style.transformOrigin='0 50%'}
  const pe=o.querySelector('.hud .v');const pop=lt>2.45&&lt<2.75?1+.08*Math.sin((lt-2.45)/.3*Math.PI):1;pe.style.transform=`scale(${pop})`;pe.style.transformOrigin='0 50%';}});
window.SCN=[
{id:'hook',t0:0,t1:4.9,clips:[['h3',30],['h2',30],['h4',30],['h1',27],['h5',27]],cuts:[1.0,2.0,3.0,3.9],rect:[375,640,330]},
{id:'s1',num:1,rank:7,t0:4.9,t1:11.9,clips:[['a1',90],['a2',75],['a3',66]],en:'1955 MERCEDES-BENZ 300 SLR',title:'자동차',sub:'경매 역사상 가장 비싸게 팔린 차<br>(2022, 1억 3,500만 유로)',pill:'세계에 단 2대',credit:'Photo: Wikimedia Commons',short:'약 2,000억',rect:TR,...P(2000)},
{id:'s2',num:2,rank:6,t0:11.9,t1:18.2,clips:[['b1',135],['b2',75]],en:'SALVATOR MUNDI · DA VINCI',title:'그림',sub:'다빈치의 「살바토르 문디」<br>(2017, 4억 5,030만 달러)',pill:'경매 최고가 그림',credit:'Leonardo da Vinci (Public domain)',short:'약 6,300억',rect:TR,...P(6300,'7위의 3배')},
{id:'s3',num:3,rank:5,t0:18.2,t1:24.5,clips:[['c1',210]],en:'B-2 SPIRIT',title:'폭격기',sub:'미국 B-2 스텔스 폭격기<br>개발비 포함 대당 21억 달러',pill:'역대 가장 비싼 비행기',credit:'U.S. Air Force',short:'약 3조',rect:TR,...P(30000,'6위의 5배','대당 가격')},
{id:'s4',num:4,rank:4,t0:24.5,t1:30.0,clips:[['d1',90],['d2',96]],en:'NASA SLS ROCKET',title:'로켓 발사',sub:'나사 SLS 로켓, 1회 발사 비용<br>(NASA 감사관 추산 41억 달러)',pill:'한 번 쏘면 끝',credit:'NASA',short:'약 6조',rect:TR,...P(60000,'5위의 2배','1회 발사 비용')},
{id:'s5',num:5,rank:3,t0:30.0,t1:35.8,clips:[['e1',90],['e2',105]],en:'JAMES WEBB SPACE TELESCOPE',title:'우주망원경',sub:'금으로 코팅한 거울 18장<br>개발비 약 100억 달러',pill:'역대 가장 비싼 망원경',credit:'NASA',short:'약 14조',rect:TR,...P(140000,'4위의 2.4배')},
{id:'s6',num:6,rank:2,t0:35.8,t1:41.3,clips:[['f1',90],['f2',96]],en:'USS GERALD R. FORD',title:'항공모함',sub:'미국 최신 항공모함 1척<br>건조비 약 133억 달러',pill:'역대 가장 비싼 군함',credit:'U.S. Navy',short:'약 18조',rect:TR,...P(180000,'3위의 1.3배')},
{id:'s7',num:7,rank:1,t0:41.3,t1:48.7,clips:[['g1',165],['g2',78]],en:'INTERNATIONAL SPACE STATION',title:'우주정거장',sub:'지금도 머리 위 400km를 도는 집<br>총비용 최대 1,500억 달러 추정',pill:'인류가 만든 가장 비싼 물건',credit:'NASA',short:'최대 200조',rect:TR,...P(2000000,'2위의 11배','총 비용 (추정)')},
{id:'end',t0:48.7,t1:55.3,clips:[['z1',198]]}
];
})();
