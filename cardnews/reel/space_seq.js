// scene data for space.html (frame counts from space_src.sh @30fps)
(function(){
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),eo=x=>1-Math.pow(1-cl(x),3);
const fmt=n=>Math.round(n).toLocaleString('en-US');
const pad=n=>String(Math.floor(n)).padStart(2,'0');
const R=[620,1180,330],TR=[700,330,300];
window.SCN=[
{id:'hook',t0:0,t1:5.0,clips:[['h1',39],['h2',36],['h3',36],['h4',39]],cuts:[1.3,2.5,3.7],rect:[375,640,330]},
{id:'s1',num:1,t0:5.0,t1:12.3,clips:[['a1',108],['a2',132]],en:'ARTEMIS II · APR 1',title:'다시 달로',sub:'53년 만에 사람을 태우고<br>달로 향한 로켓',pill:'1972년 이후 첫 유인 달 비행',credit:'NASA',short:'4월 1일',rect:TR,
 hud:'<div class="hud"><div class="k">MISSION ELAPSED</div><div class="v" data-k="met">T+00:00</div></div>',
 hudFn:(o,lt)=>{const e=o.querySelector('[data-k=met]');const s=lt*1.0;o.querySelector('.hud').style.opacity=eo((lt-.3)/.3);e.textContent='T+'+pad(s/60)+':'+pad(s%60)}},
{id:'s2',num:2,t0:12.3,t1:18.15,clips:[['b1',60],['b2',78],['b3',60]],en:'GOODBYE EARTH',title:'잘 있어, 지구',sub:'우주비행사가 창밖으로<br>직접 찍은 지구',pill:'우주비행사 직접 촬영',credit:'NASA',short:'4월',rect:TR},
{id:'s3',num:3,t0:18.15,t1:26.25,clips:[['c1',264]],en:'FARTHEST HUMANS · APR 6',title:'역대 최장거리',sub:'달 뒤편, 지구가 달 너머로 사라지는 순간',pill:'아폴로 13호 기록 경신',credit:'NASA',short:'4월 6일',rect:TR,
 hud:'<div class="hud"><div class="k">지구로부터 거리</div><div class="v"><span data-k="km">0</span><small>km</small></div><div class="meter"><i></i><u style="left:98.4%"></u><em style="left:80%">아폴로 13 · 400,171</em></div><div class="k" data-k="los" style="margin-top:70px;color:#FF6B6B">● 교신 두절 00:00</div></div>',
 hudFn:(o,lt)=>{const p=eo((lt-.3)/3.6);o.querySelector('.hud').style.opacity=eo((lt-.2)/.3);o.querySelector('[data-k=km]').textContent=fmt(406771*p);o.querySelector('.meter i').style.width=(p*100)+'%';
  const l=o.querySelector('[data-k=los]');const s=Math.max(0,lt-4)*9.5;l.style.opacity=lt>4?(Math.floor(lt*2.5)%2?1:.55):0;l.textContent='● 교신 두절 '+pad(s/60)+':'+pad(s%60);}},
{id:'s4',num:4,t0:26.25,t1:32.25,clips:[['d1',39],['d2',40],['d3',122]],en:'ECLIPSE FROM ORION',title:'달 뒤의 일식',sub:'달 뒤편에서만 볼 수 있었던 개기일식',pill:'개기일식 54분',credit:'NASA',short:'4월 6일',rect:TR,
 hud:'<div class="hud"><div class="k">TOTALITY</div><div class="v" data-k="tt">00:00</div></div><svg class="ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="6"/><circle data-k="rg" cx="50" cy="50" r="44" fill="none" stroke="#FFD43B" stroke-width="6" stroke-linecap="round" stroke-dasharray="276.5" stroke-dashoffset="276.5" transform="rotate(-90 50 50)"/><text x="50" y="57" text-anchor="middle" fill="#fff" font-size="20" font-family="Anton" data-k="pc">0%</text></svg>',
 hudFn:(o,lt)=>{const p=eo((lt-2.3)/3.2);o.querySelector('.hud').style.opacity=o.querySelector('.ring').style.opacity=eo((lt-2.1)/.3);const m=54*p;o.querySelector('[data-k=tt]').textContent=pad(m)+':'+pad((m*60)%60);o.querySelector('[data-k=rg]').setAttribute('stroke-dashoffset',276.5*(1-p));o.querySelector('[data-k=pc]').textContent=Math.round(p*100)+'%'}},
{id:'s5',num:5,t0:32.25,t1:38.9,clips:[['e1',72],['e2',67],['e3',83]],en:'SPLASHDOWN · APR 10',title:'무사 귀환',sub:'불덩이 재진입 → 낙하산 → 태평양 착수',pill:'10일간의 여정 끝',credit:'NASA',short:'4월 10일',rect:TR,
 hud:'<div class="hud"><div class="k">속도 (약)</div><div class="v"><span data-k="sp">39,000</span><small>km/h</small></div></div>',
 hudFn:(o,lt)=>{const p=eo((lt-.3)/5.2);o.querySelector('.hud').style.opacity=eo((lt-.2)/.3);o.querySelector('[data-k=sp]').textContent=fmt(39000*Math.pow(1-p,2.2)+30*p)}},
{id:'s6',num:6,t0:38.9,t1:46.7,clips:[['f1',105],['f2',150]],en:'WB-57 · AUG 12',title:'구름 위 일식',sub:'유럽 개기일식을 비행기로 쫓아간 NASA',pill:'고도 15km 추격',credit:'NASA',short:'8월 12일',rect:TR,
 hud:'<div class="hud"><div class="k">ALTITUDE</div><div class="v"><span data-k="al">0</span><small>m</small></div></div>',
 hudFn:(o,lt)=>{const p=eo((lt-.3)/2.5);o.querySelector('.hud').style.opacity=eo((lt-.2)/.3);o.querySelector('[data-k=al]').textContent=fmt(15240*p)}},
{id:'s7',num:7,t0:46.7,t1:51.9,clips:[['g1',179]],en:'NOAA JPSS · AUG 12',title:'달 그림자',sub:'위성에서 내려다본 그날,<br>지구 위를 지나가는 달 그림자',pill:'마지막 장면',credit:'NOAA / CIRA',short:'8월 12일',rect:TR},
{id:'end',t0:51.9,t1:59.4,clips:[['z1',228]]}
];
})();
