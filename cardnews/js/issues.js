/* TREND BRIEF issues: content of every card. Facts and sources: see RESEARCH.md */
window.TB = (() => {
  const ic = (d) => `<svg class="ico" viewBox="0 0 96 96" aria-hidden="true">${d}</svg>`;
  const ICON = {
    boot: ic('<path d="M30 12h22v34l22 11a10 10 0 0 1 6 9v8H22z"/><path d="M22 74h58M36 24h16M36 34h16"/>'),
    pants: ic('<path d="M28 12h40l6 72H56l-8-46-8 46H22z"/><path d="M28 24h40"/>'),
    tee: ic('<path d="M34 14 14 26l8 16 10-6v46h32V36l10 6 8-16-20-12c-4 8-10 10-14 10s-10-2-14-10z"/>'),
    locker: ic('<path d="M20 12h56v72H20zM48 12v72M38 42v10M58 42v10M28 24h12M56 24h12"/>'),
    sign: ic('<path d="M48 10v78M48 20h28l8 9-8 9H48M48 46H20l-8 9 8 9h28M34 88h28"/>'),
    mtn: ic('<path d="M6 80 34 34l14 20 12-14 30 40z"/><path d="M28 44l6 6 6-6"/>'),
    tower: ic('<path d="M36 40h24v48H36zM48 8l13 20v12H35V28z"/><circle cx="48" cy="56" r="7"/><path d="M48 56v-4M40 74h16"/>'),
    booth: ic('<path d="M28 22a20 10 0 0 1 40 0v66H28zM28 30h40M36 40h24v36H36zM48 40v36M36 52h24M36 64h24"/>'),
    tree: ic('<path d="M48 8l18 26H56l16 22H60l18 24H18l18-24H24l16-22H30zM48 80v10"/>'),
    mug: ic('<path d="M20 34h46v36a12 12 0 0 1-12 12H32a12 12 0 0 1-12-12zM66 42h6a10 10 0 0 1 0 20h-6M34 12c-4 6 4 10 0 16M50 10c-4 6 4 10 0 16"/>'),
    chat: ic('<path d="M14 18h68v46H40L22 80V64h-8z"/><path d="M30 36h36M30 48h22"/>'),
    mark: ic('<path d="M26 10h44v76L48 70 26 86z"/>'),
  };
  const K = (b, t, em) => `<div class="kick"><b>${b}</b><span class="kt">${t}</span>${em ? `<em>${em}</em>` : ''}</div>`;
  const H = (h) => `<h2 class="h1">${h}</h2>`;
  const SUM = (title, items, save, sub, src) => `${K('SUMMARY', '3줄 요약')}${H(title)}
    <ol class="sum">${items.map((t, i) => `<li data-n="${i + 1}">${t}</li>`).join('')}</ol>
    <div class="save">${ICON.mark}<div><b>${save}</b><span>${sub}</span></div></div>
    <p class="srcs push">${src}</p>`;
  const RV = (head, body, open, small) => `<div class="rv${open ? ' open' : ''}" role="button" tabindex="0" aria-expanded="${open ? 'true' : 'false'}"><div class="rv-h"><span>${head}${small ? `<small>${small}</small>` : ''}</span><span class="plus" aria-hidden="true">+</span></div><div class="rv-b"><div><p>${body}</p></div></div></div>`;

  /* cross-section of a folded waffle, with or without the mochi sheet */
  const XS = (mochi) => {
    let pk = '';
    for (let x = 112; x < 830; x += 46) pk += `<rect x="${x}" y="116" width="30" height="24" rx="5"/><rect x="${x}" y="150" width="30" height="24" rx="5"/><rect x="${x}" y="396" width="30" height="24" rx="5"/><rect x="${x}" y="430" width="30" height="24" rx="5"/>`;
    const bb = [[330, 300], [420, 318], [500, 296], [580, 320], [330, 250], [560, 258], [440, 262], [620, 296]].map(([x, y]) => `<path d="M${x - 24} ${y} a24 24 0 0 1 48 0z" fill="#3B3790"/><path d="M${x - 14} ${y} a14 12 0 0 1 28 0z" fill="#8C86D8"/>`).join('');
    const lab = (t, y, right) => `<text x="${right ? 828 : 108}" y="${y}" text-anchor="${right ? 'end' : 'start'}" font-family="Pretendard, sans-serif" font-weight="850" font-size="26" fill="#2B1A10">${t}</text>`;
    return `<svg viewBox="0 0 936 560" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <rect width="936" height="560" fill="${mochi ? '#FFE7B0' : '#F4E2BC'}"/>
      <rect x="88" y="96" width="760" height="98" rx="40" fill="#E9A23F"/>
      <rect x="88" y="380" width="760" height="94" rx="40" fill="#E9A23F"/>
      <g fill="#B8701E" opacity=".55">${pk}</g>
      <rect x="88" y="190" width="760" height="${mochi ? 150 : 194}" fill="#FFFDF7"/>
      ${bb}
      ${mochi ? `<rect x="88" y="336" width="760" height="48" fill="#FFF1DA" stroke="#E2C9A0" stroke-width="3"/>
        <path d="M150 340 C 160 360, 150 372, 156 384 M330 340 C 340 356, 330 370, 338 384 M520 340 C 530 360, 520 372, 526 384 M710 340 C 720 356, 712 370, 718 384" stroke="#E2C9A0" stroke-width="3" fill="none"/>
        <path d="M120 350 H 360" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` : ''}
      ${mochi ? lab('와플', 152, 1) + lab('크림·블루베리', 228, 1) + lab('모찌시트', 368, 1) + lab('와플', 436, 1) : lab('와플', 152) + lab('크림·블루베리', 228) + lab('와플', 436)}
    </svg>`;
  };

  const CAKES = [
    { b: '배스킨라빈스', p: '팡팡! 홀리데이 (아이스크림)', list: 31000, pre: 23900, c: '해피오더 예약가 · 일반 사전예약 12/15까지', img: 'photos/cake/lineup/br.jpg' },
    { b: '뚜레쥬르', p: '홀리데이 스트로베리 퀸', list: 38000, pre: 30400, c: '앱 사전예약 20% · 쿠폰 쓰면 27,400원 · 12/22까지', img: 'photos/cake/lineup/tlj.jpg' },
    { b: '팀홀튼', p: '베리 포레스트 생크림', list: 37000, pre: 31450, c: '15% 할인 · 1차 예약은 11/30 마감' },
    { b: '파리바게뜨', p: '베리밤 케이크', list: 42000, pre: 33600, c: '해피오더 20% · 파바앱 최대 30% · 12/19까지', img: 'photos/cake/lineup/pb.jpg' },
    { b: '스타벅스', p: '헬로키티 굴뚝쿠헨', list: 39000, pre: 35100, c: '리워드 10%는 11/26 종료 · 제휴카드 10% 청구할인 · 12/11까지', img: 'photos/cake/lineup/sb.jpg', pos: '50% 0%' },
    { b: '투썸플레이스', p: '크림탑 스초생', list: 42000, pre: 37800, c: '투썸하트 앱 10%', img: 'photos/cake/lineup/ts.jpg' },
  ];

  const issues = [
    /* ============ 서울 등산 ============ */
    {
      id: 'hiking', label: '서울 등산', tag: 'K-HIKING',
      pal: { ink: '#0E1210', paper: '#EDF0E4', accent: '#C8F23C', on: '#F2F4EC' },
      title: '서울까지 와서 왜 북한산?',
      blurb: '외국인 여행자가 장비를 빌려 산에 오르는 서울도심등산관광센터 이야기. 7장.',
      cards: [
        { t: 'cover', chip: '외국인 K-등산', h: '서울까지 와서<br><span class="hl">왜 북한산?</span>', sub: '등산화 없이 와도 산 입구에서 빌려 오른다', labels: [{ x: 600, y: 196, t: '북한산센터', s: '우이동 등산로 초입' }, { x: 96, y: 470, t: '대여 품목 3가지', s: '2024년 서울시 안내' }] },
        { t: 'paper', src: 'SOURCE · 서울시 미디어허브 (2022–2024 보도)', html: `${K('WHERE', '센터는 세 곳')}${H('등산이<br><span class="hl">관광 코스</span>가 됐다')}
          <p class="lede">서울관광재단과 블랙야크가 외국인 여행자를 위해 연 <b>서울도심등산관광센터</b>. 산 입구에서 장비를 빌려 바로 올라요.</p>
          <div class="route"><div class="rt-line"></div>
            <div class="rt-st on"><i>${ICON.mtn}</i><b>북한산</b><span>우이동 · 2022년 1호</span></div>
            <div class="rt-st"><i>${ICON.mtn}</i><b>북악산</b><span>삼청동</span></div>
            <div class="rt-st"><i>${ICON.mtn}</i><b>관악산</b><span>센터 운영</span></div></div>
          <div class="stats push"><div class="stat"><span class="an">4,140</span><span class="u">명</span><p>이용자 · 2022년 말 기준</p></div><div class="stat"><span class="an">1,424</span><span class="u">건</span><p>용품 대여 · 2022년 말 기준</p></div></div>` },
        { t: 'dark', src: 'SOURCE · 서울시 미디어허브', html: `${K('WHAT', '센터에서 되는 것')}${H('빈손 여행자를 위한<br><span class="hl">3가지</span>')}
          <p class="lede">가방 하나만 들고 와도 산 입구에서 <b>빌리고, 맡기고, 안내받고</b> 출발해요.</p>
          <div class="push">
            <div class="svc"><div class="ic">${ICON.boot}</div><div><b>장비 대여</b><p>등산화·등산 바지·티셔츠를 당일 현장에서 빌려요.</p></div></div>
            <div class="svc"><div class="ic">${ICON.locker}</div><div><b>짐 보관 · 탈의 · 샤워</b><p>캐리어를 맡기고 갈아입고 출발. 북한산센터엔 샤워실도 있어요.</p></div></div>
            <div class="svc"><div class="ic">${ICON.sign}</div><div><b>코스 안내 · 체험</b><p>초보도 오를 수 있는 코스 추천과 체험 프로그램.</p></div></div>
          </div>` },
        { t: 'paper', hint: '빌릴 물건을 눌러 담고 빼보세요', src: 'SOURCE · 서울시 미디어허브 (2023 요금 보도)', html: `${K('RENTAL', '대여 요금', '확인 필요')}${H('얼마면<br><span class="hl">풀세트</span>?')}
          <div data-mod="basket">
            <div class="bk">
              <button class="bk-item on" data-p="2200" aria-pressed="true"><span class="tick">✓</span>${ICON.boot}<b>등산화</b><span class="an">2,200원</span></button>
              <button class="bk-item on" data-p="1100" aria-pressed="true"><span class="tick">✓</span>${ICON.pants}<b>등산 바지</b><span class="an">1,100원</span></button>
              <button class="bk-item on" data-p="1100" aria-pressed="true"><span class="tick">✓</span>${ICON.tee}<b>티셔츠</b><span class="an">1,100원</span></button>
            </div>
            <div class="bk-total"><div class="l">합계<span class="bk-count">3개 담음</span></div><span class="an bk-sum">4,400원</span></div>
          </div>
          <p class="note push">2023년 기사에 나온 요금이에요. 다른 기사는 2,000~5,000원이라 방문 전 <b>1533-2608</b>로 확인하세요.</p>` },
        { t: 'dark', hint: '내 상황을 눌러 답을 확인하세요', src: 'SOURCE · 서울시 미디어허브', html: `${K('WHO', '이용 대상')}${H('나도<br><span class="hl">빌릴 수</span> 있을까?')}
          <div class="rvs big" data-mod="rv" data-single="1">
            ${RV('외국인 관광객', '<span class="verdict ok">가능</span>여권이나 외국인등록증을 꼭 챙겨요.')}
            ${RV('한국인 + 외국인 친구', '<span class="verdict ok">가능</span>2024년 말부터 외국인과 함께 오면 <b>내국인도 이용</b>할 수 있어요.')}
            ${RV('한국인 혼자', '<span class="verdict no">어려워요</span>외국인 관광객 대상이라 신분 확인 뒤 이용이 막힐 수 있어요.')}
          </div>
          <p class="note push">서울시 보도 기준이에요. 운영 기준은 바뀔 수 있어요.</p>` },
        { t: 'paper', hint: '체크리스트를 눌러 하나씩 지워보세요', src: 'SOURCE · 서울시 미디어허브 (2024.3)', html: `${K('BEFORE YOU GO', '가기 전 체크')}${H('가기 전에<br><span class="hl">이것만</span> 체크')}
          <div class="rows">
            <div class="row"><div class="k">위치</div><div class="v">우이동 북한산 등산로 초입<small>강북구 삼양로173길 52, 블랙야크 BAC빌딩 5층</small></div></div>
            <div class="row"><div class="k">운영</div><div class="v">화~일 09:00~18:00<small>매주 월요일 휴관</small></div></div>
            <div class="row"><div class="k">문의</div><div class="v">1533-2608</div></div>
          </div>
          <div class="cks" data-mod="check">
            <div class="ck" role="button" tabindex="0"><i></i><span>여권 챙기기</span></div>
            <div class="ck" role="button" tabindex="0"><i></i><span>월요일 피하기</span></div>
            <div class="ck" role="button" tabindex="0"><i></i><span>외국인 친구 섭외</span></div>
            <div class="ck" role="button" tabindex="0"><i></i><span>요금 전화 확인</span></div>
          </div>
          <p class="note push">2024년 3월 서울시 보도 기준이에요.</p>` },
        { t: 'accent', html: SUM('서울 등산,<br>이것만 기억하세요', ['외국인 여행자가 장비를 빌리는 센터가 북한산·북악산·관악산에 있다', '등산화·바지·티셔츠 대여에 짐 보관·샤워까지', '외국인 친구와 함께라면 한국인도 이용 가능, 요금은 미리 전화로'], '외국인 친구 오면 꺼내볼 코스', '저장해두고 같이 갈 친구에게 공유하세요', '출처: 서울시 미디어허브(2022–2024 보도). 요금·운영 시간은 바뀔 수 있어요.') },
      ],
      caption: `서울까지 와서 왜 북한산? ⛰️

여행 가방엔 등산화가 없는데도 외국인들이 북한산에 오르는 이유가 있어요.
서울관광재단과 블랙야크가 만든 '서울도심등산관광센터'에서 등산화·등산 바지·티셔츠를 빌리고, 짐을 맡기고, 코스 안내까지 받을 수 있거든요.

✔️ 센터는 북한산(우이동)·북악산(삼청동)·관악산 3곳
✔️ 외국인 친구와 함께 가면 한국인도 이용 가능
✔️ 북한산센터 화~일 09:00~18:00, 월요일 휴관

📌 외국인 친구가 놀러 오면 꺼내볼 수 있게 저장!
* 요금·운영 정보는 바뀔 수 있어요. 방문 전 1533-2608로 확인하세요.

출처: 서울시 미디어허브

#북한산 #서울등산 #K등산 #서울도심등산관광센터 #외국인관광객 #서울여행 #등산 #카드뉴스`,
      checks: ['대여 요금은 2023년 기사 기준이에요. 1533-2608로 현재 요금을 확인하세요.', '대여 품목은 2024년 안내 기준 3가지예요. 아이젠·스틱 대여는 확인되지 않았어요.', '이용자 수(4,140명)는 2022년 말 수치예요.'],
      sources: [['서울시 미디어허브 · 물품대여·짐보관', 'https://mediahub.seoul.go.kr/archives/2012761'], ['서울시 미디어허브 · 북한산 오르기 전 들를 곳', 'https://mediahub.seoul.go.kr/archives/2013268'], ['서울시 미디어허브 · 외국인 친구에게 추천하는 센터', 'https://mediahub.seoul.go.kr/archives/2010490'], ['서울시 미디어허브 · 도심 등산관광센터', 'https://mediahub.seoul.go.kr/archives/2005617']],
    },

    /* ============ 잠실 크리스마스 마켓 ============ */
    {
      id: 'market', label: '잠실 마켓', tag: 'XMAS MARKET',
      pal: { ink: '#0C2418', paper: '#F5EDDD', accent: '#FF5240', on: '#F8F1E3' },
      title: '백화점 앞 잔디광장이 런던이 된 이유',
      blurb: '잠실 롯데타운 크리스마스 마켓의 기간·볼거리·입장 방법, 그리고 왜 만들었는지. 7장.',
      cards: [
        { t: 'cover', chip: '크리스마스 마켓', h: '백화점 앞 잔디광장이<br><span class="hl">런던</span>이 된 이유', sub: '잠실 롯데타운 크리스마스 마켓, 가기 전에 알아둘 것', labels: [{ x: 640, y: 450, t: '11.19 – 1.3', s: '46일 운영' }, { x: 96, y: 610, t: '19세기 영국 콘셉트', s: '잠실 월드파크 잔디광장' }] },
        { t: 'paper', hint: '오늘 날짜에 맞춰 남은 기간이 바뀌어요', src: 'SOURCE · 비즈워치, 머니투데이 (2026.11.19)', html: `${K('WHEN', '운영 기간')}${H('<span class="hl">46일</span>짜리 런던')}
          <div class="rg" data-mod="range" data-start="2026-11-19" data-end="2027-01-03">
            <div class="rg-head"><div><span class="an rg-a">14</span><span class="u rg-au">일째</span><p class="rg-al">개장 후</p></div><div class="r"><span class="an rg-b">32</span><span class="u">일</span><p class="rg-bl">종료까지 남음</p></div></div>
            <div class="rg-bar"><div class="rg-fill"></div><div class="rg-now"><span>오늘</span></div></div>
            <div class="rg-ends"><span class="rg-s">11.19 개장</span><span class="rg-e">1.3 종료</span></div>
          </div>
          <div class="rows push">
            <div class="row"><div class="k">장소</div><div class="v">잠실 월드파크 야외 잔디광장</div></div>
            <div class="row"><div class="k">콘셉트</div><div class="v">19세기 영국 크리스마스 마켓</div></div>
            <div class="row"><div class="k">시간</div><div class="v">매일 11:30~22:00<small>블로그 정리 기준이라 공식 확인이 필요해요</small></div></div>
          </div>` },
        { t: 'dark', src: 'SOURCE · 머니투데이, 비즈워치 (2026.11.19)', html: `${K('WHAT', '볼거리')}${H('런던 거리에서<br><span class="hl">가져온 것</span>들')}
          <div class="tiles">
            <div class="tile">${ICON.tower}<b>시계탑</b><p>빅벤을 닮은 시계탑</p></div>
            <div class="tile">${ICON.booth}<b>텔레폰 부스</b><p>영국식 빨간 공중전화 부스 포토존</p></div>
            <div class="tile">${ICON.tree}<b>대형 트리</b><p>마켓의 크리스마스 트리</p></div>
            <div class="tile">${ICON.mug}<b>먹거리 부스 21개</b><p>뱅쇼 향 가득한 겨울 먹거리</p></div>
          </div>
          <p class="note push">보도 기준이에요. 부스 구성은 현장에서 바뀔 수 있어요.</p>` },
        { t: 'paper', hint: '나에게 맞는 입장 방법을 눌러보세요', src: 'SOURCE · 블로그 정리 (trvlogue 외)', html: `${K('TICKET', '입장 방법', '확인 필요')}${H('줄 설래,<br><span class="hl">돈 낼래?</span>')}
          <div class="pks" data-mod="pick">
            <div class="pk" role="button" tabindex="0"><span class="t">일반 입장</span><span class="p">무료</span><ul><li>현장에서 줄 서서 입장</li><li>시간 여유가 있다면</li></ul></div>
            <div class="pk" role="button" tabindex="0"><span class="t">패스트패스</span><span class="p an">15,000원</span><ul><li>우선 입장</li><li>5,000원 할인쿠폰 2장</li></ul></div>
          </div>
          <p class="flag push">블로그 정리 기준이에요. 일부 기사는 "오후 4시 전 무료 입장"으로 달라요. 롯데백화점 공식 안내를 먼저 확인하세요.</p>` },
        { t: 'dark', hint: '예약 오픈까지 남은 시간이 실시간으로 줄어요', src: 'SOURCE · 블로그 정리 (trvlogue 외)', html: `${K('BOOKING', '예약 일정', '확인 필요')}${H('이브·당일 예약은<br><span class="hl">12월 7일</span> 오후 2시?')}
          <div class="cd" data-mod="cd" data-at="2026-12-07T14:00:00+09:00"><span class="an cd-d">D-5</span><p>3차 예약 오픈<span class="cd-t">12.7 (월) 14:00</span></p></div>
          <div class="rows">
            <div class="row"><div class="k">예약</div><div class="v">1차 11.9 · 2차 11.20 · 3차 12.7<small>크리스마스이브·당일 방문은 3차 예약</small></div></div>
            <div class="row"><div class="k">회전목마</div><div class="v">2층 회전목마는 영수증이 있어야 예약<small>마켓 상점에서 합산 2만 원 이상 구매</small></div></div>
          </div>
          <p class="flag push">모두 블로그 정리 기준이에요. 다른 자료는 "예약 미정"이라고 해요.</p>` },
        { t: 'paper', src: 'SOURCE · 코리안센터뉴스, 비즈워치 보도 바탕 해석', html: `${K('WHY', '왜 만들었을까', '에디터 해석')}${H('왜 <span class="hl">잔디광장</span>에<br>마을을 지었을까')}
          <ol class="nl">
            <li><span class="n">1</span><div><b>찍고 싶은 장면</b><p>시계탑과 텔레폰 부스는 그 자체로 <strong>포토존</strong>이에요.</p></div></li>
            <li><span class="n">2</span><div><b>머물 이유</b><p>먹거리 부스와 취식 공간이 <strong>머무는 시간</strong>을 늘려요.</p></div></li>
            <li><span class="n">3</span><div><b>살 이유</b><p>한정판 협업 상품과 예약제 라운지가 <strong>방문 목적</strong>을 하나 더 만들어요.</p></div></li>
          </ol>
          <p class="note push">롯데 측 설명이 아니라 보도된 구성을 바탕으로 한 해석이에요.</p>` },
        { t: 'accent', html: SUM('잠실 마켓,<br>이것만 기억하세요', ['11/19~1/3, 잠실 월드파크 잔디광장에 19세기 영국 마켓', '시계탑·텔레폰 부스 포토존과 먹거리 부스 21개', '입장료·예약 일정은 자료마다 달라요, 공식 안내 먼저'], '크리스마스 데이트 코스 후보', '저장해두고 같이 갈 사람에게 보내세요', '출처: 비즈워치·머니투데이(2026.11.19), 블로그 정리. 운영 정보는 롯데백화점 공식 페이지 기준으로 확인하세요.') },
      ],
      caption: `백화점 앞 잔디광장이 런던이 된 이유 🎄

잠실 월드파크 야외 잔디광장에 19세기 영국 크리스마스 마켓이 열렸어요.
빅벤을 닮은 시계탑, 빨간 텔레폰 부스, 먹거리 부스 21개까지.

✔️ 기간: 11/19 ~ 1/3
✔️ 입장: 일반 입장 무료 / 패스트패스 유료 (블로그 기준)
✔️ 이브·당일 예약은 12/7 오픈이라는 정리가 있어요 (공식 확인 필요)

📌 크리스마스 데이트 코스로 저장!
* 입장료·예약 일정은 자료마다 달라요. 롯데백화점 공식 안내를 꼭 확인하세요.

출처: 비즈워치, 머니투데이, 블로그 정리

#잠실크리스마스마켓 #롯데타운 #크리스마스마켓 #잠실데이트 #연말데이트 #서울크리스마스 #카드뉴스`,
      checks: ['운영 시간·입장료·패스트패스·예약 일정은 블로그 정리 기준이고 자료끼리 달라요. 공식 페이지 확인이 필수예요.', '회전목마 영수증 조건도 블로그 기준이에요.', '6번 카드(왜 만들었을까)는 에디터 해석이라고 표시돼 있어요.'],
      sources: [['비즈워치 (2026.11.19)', 'https://news.bizwatch.co.kr/article/consumer/2026/11/19/0021'], ['머니투데이 · 빅벤 닮은 시계탑, 뱅쇼 향까지', 'https://www.mt.co.kr/article/2026111915222866980'], ['코리안센터뉴스 · 트리·회전목마·시계탑', 'https://www.koreancenter.or.kr/news/articleView.html?idxno=1436227'], ['롯데백화점 크리스마스 마켓 안내', 'https://www.lotteshopping.com/contents/christmas-market'], ['trvlogue · 2026 롯데월드 크리스마스 마켓 정리', 'https://www.trvlogue.com/ko/lotte-world-christmas-market-2026']],
    },

    /* ============ 멜론 1위 AI 노래 ============ */
    {
      id: 'aisong', label: 'AI 노래', tag: 'AI MUSIC',
      pal: { ink: '#0B0A14', paper: '#EEEBF7', accent: '#9D82FF', on: '#F3F1FA' },
      title: '가사는 사람이 쓰고 목소리는 AI',
      blurb: '머무르 〈꿈꾸던 어른이 되었나요?〉가 멜론 1위까지 간 길과 저작권 문제. 7장.',
      cards: [
        { t: 'cover', chip: '멜론 TOP100 1위', h: '가사는 사람이 쓰고<br><span class="hl">목소리는 AI</span>', sub: '머무르 〈꿈꾸던 어른이 되었나요?〉가 1위까지 간 길', labels: [{ x: 96, y: 300, t: '11.13 멜론 TOP100 1위', s: 'AI 활용곡 첫 1위 (보도)' }, { x: 690, y: 690, t: '보컬 · SUNO', s: '생성형 음악 AI' }] },
        { t: 'paper', hint: '날짜를 눌러 그때 무슨 일이 있었는지 보세요', src: 'SOURCE · 뉴닉, 위키트리, 경향 위클리', html: `${K('ROAD TO NO.1', '1위까지')}${H('발매 <span class="hl">5개월</span> 만에<br>멜론 1위')}
          <div class="tl" data-mod="rv">
            <div class="rv open" role="button" tabindex="0" aria-expanded="true"><div class="d">6.23<small>발매</small></div><div class="bd"><div class="rv-h">가상 가수 ‘머무르’로 공개</div><div class="rv-b"><div><p>작사·작곡팀 글로리웨이브가 만든 프로젝트예요.</p></div></div></div></div>
            <div class="rv" role="button" tabindex="0" aria-expanded="false"><div class="d">발매 후<small>확산</small></div><div class="bd"><div class="rv-h">숏폼에서 먼저 퍼짐</div><div class="rv-b"><div><p>SNS와 유튜브의 짧은 영상 배경음악으로 알려졌어요.</p></div></div></div></div>
            <div class="rv" role="button" tabindex="0" aria-expanded="false"><div class="d">10월<small>차트</small></div><div class="bd"><div class="rv-h">멜론 3위권 진입</div><div class="rv-b"><div><p>상위권에 오른 뒤 AI 보컬이라는 사실이 알려지며 화제가 됐어요.</p></div></div></div></div>
            <div class="rv" role="button" tabindex="0" aria-expanded="false"><div class="d">11.13<small>1위</small></div><div class="bd"><div class="rv-h">멜론 TOP100 1위</div><div class="rv-b"><div><p>AI로 작곡·가창을 구현한 곡의 첫 1위로 보도됐어요.</p></div></div></div></div>
          </div>` },
        { t: 'dark', hint: '항목을 눌러 근거를 확인하세요', src: 'SOURCE · 위키트리, 뉴닉, 코리아데일리', html: `${K('CREDIT', '누가 뭘 했나')}${H('사람이 한 일,<br><span class="hl">AI가 한 일</span>')}
          <div class="cr" data-mod="rv">
            <div class="rv" role="button" tabindex="0" aria-expanded="false"><div class="rv-h"><span>기획</span><span class="who h">사람</span></div><div class="rv-b"><div><p>작사·작곡팀 글로리웨이브가 이끄는 가상 가수 프로젝트예요.</p></div></div></div>
            <div class="rv" role="button" tabindex="0" aria-expanded="false"><div class="rv-h"><span>가사</span><span class="who h">사람</span></div><div class="rv-b"><div><p>가사는 직접 쓴다고 밝혔어요.</p></div></div></div>
            <div class="rv" role="button" tabindex="0" aria-expanded="false"><div class="rv-h"><span>멜로디</span><span class="who a">AI 툴</span></div><div class="rv-b"><div><p>AI 툴로 멜로디를 만든다고 밝혔어요.</p></div></div></div>
            <div class="rv" role="button" tabindex="0" aria-expanded="false"><div class="rv-h"><span>목소리</span><span class="who a">AI · 수노</span></div><div class="rv-b"><div><p>생성형 음악 AI 수노(SUNO)로 구현한 것으로 알려졌어요.</p></div></div></div>
          </div>
          <p class="note push">보도마다 설명이 조금씩 달라요. 일부는 "작곡·가창 모두 AI"로 전했어요.</p>` },
        { t: 'paper', src: 'SOURCE · 뉴닉, 위키트리, 경향 위클리', html: `${K('WHY IT WORKED', '왜 통했나')}${H('왜<br><span class="hl">통했을까</span>')}
          <ol class="nl">
            <li><span class="n">1</span><div><b>제목이 곧 질문</b><p>어릴 때 꿈꾼 어른과 지금의 나 사이 간극을 노래해 <strong>30·40대의 공감</strong>을 얻었다는 평가예요.</p></div></li>
            <li><span class="n">2</span><div><b>차트보다 숏폼이 먼저</b><p>짧은 영상 배경음악으로 퍼진 뒤 <strong>차트가 따라왔어요.</strong></p></div></li>
            <li><span class="n">3</span><div><b>정체는 나중에</b><p>AI라는 사실보다 <strong>노래가 먼저</strong> 알려졌어요.</p></div></li>
          </ol>
          <div class="qt push"><span>TITLE</span><b>〈꿈꾸던 어른이<br>되었나요?〉</b></div>` },
        { t: 'dark', hint: '항목을 눌러 펼쳐보세요', src: 'SOURCE · 코리아데일리, 경향 위클리 등', html: `${K('COPYRIGHT', '저작권')}${H('1위 곡인데<br><span class="hl">저작권료</span>는?')}
          <div class="rvs" data-mod="rv">
            ${RV('원칙', 'AI만으로 만든 결과물은 저작물이 아니고, <b>사람이 창작한 부분만</b> 인정한다는 입장이에요.', true, '한국저작권위원회 · 2026.4 보도')}
            ${RV('기준 발표 → 철회', 'AI 활용곡의 사람 기여를 인정하는 신탁 기준을 냈다가 <b>철회</b>했어요.', false, '한국음악저작권협회 · 8월')}
            ${RV('그래서 지금은', 'AI를 쓴 곡은 등록이 막힌 상태라, 이 곡도 <b>작사·작곡 저작권료를 못 받는 것</b>으로 알려졌어요.', false, '보도 기준')}
          </div>
          <p class="note push">기준은 아직 논의 중이에요.</p>` },
        { t: 'paper', src: 'SOURCE · 위키트리, 데일리안', html: `${K('LABEL', 'AI 표기')}${H('듣는 사람은<br><span class="hl">알 수</span> 있을까?')}
          <div class="cmp">
            <div><h3>국내 음원 플랫폼</h3><div class="big">표기 없음</div><p>AI 활용 여부를 확인하기 어려워요. 멜론 3위 때도 표기가 없어 논란이 됐어요.</p></div>
            <div class="on"><h3>유튜브 뮤직</h3><div class="big">AI 라벨 도입</div><p>AI 음악에 라벨을 붙이겠다고 밝혔어요.</p></div>
          </div>
          <div class="ask">${ICON.chat}<div><b>AI가 부른 노래, 표기가 필요할까요?</b><span>댓글로 의견을 남겨주세요.</span></div></div>` },
        { t: 'accent', html: SUM('AI 노래 1위,<br>이것만 기억하세요', ['머무르 〈꿈꾸던 어른이 되었나요?〉, 11/13 멜론 TOP100 1위', '가사는 사람, 목소리는 AI(수노). 역할 설명은 보도마다 조금씩 달라요', 'AI 곡은 저작권 등록이 막혀 저작권료 문제는 아직 숙제'], 'AI 음악 이야기 나올 때 꺼내보기', '음악 좋아하는 친구에게 공유하세요', '출처: 뉴닉, 경향 위클리, 위키트리, 코리아데일리 (2026.10–11 보도)') },
      ],
      caption: `가사는 사람이 쓰고, 목소리는 AI 🎧

머무르의 〈꿈꾸던 어른이 되었나요?〉가 11월 13일 멜론 TOP100 1위에 올랐어요.
AI로 작곡·가창을 구현한 곡의 첫 1위로 보도됐죠.

✔️ 6/23 발매 → 숏폼에서 먼저 확산 → 11/13 1위
✔️ 가사는 사람이 쓰고, 보컬은 생성형 AI '수노'로 구현
✔️ 그런데 AI를 쓴 곡은 저작권 등록이 막혀 저작권료 문제가 남아 있어요

💬 AI가 부른 노래, 표기가 필요할까요? 댓글로 알려주세요.

출처: 뉴닉, 경향 위클리, 위키트리, 코리아데일리

#AI음악 #멜론차트 #머무르 #꿈꾸던어른이되었나요 #수노 #AI노래 #음악뉴스 #카드뉴스`,
      checks: ['사람·AI 역할 설명은 보도마다 달라요. 일부는 "작곡·가창 모두 AI"로 전했어요.', '저작권료를 받지 못한다는 내용은 보도 기준이에요.', '가사 원문은 저작권 때문에 싣지 않았어요.'],
      sources: [['뉴닉 · AI가 부른 노래, 멜론 톱100 첫 1위', 'https://newneek.co/@newneek/article/48675'], ['경향 위클리 · AI 작곡·노래 멜론 톱100 첫 1위', 'https://weekly.khan.co.kr/article/202611132235001'], ['코리아데일리', 'https://www.koreadaily.com/article/20261114203402273'], ['위키트리 · 멜론 3위인데 AI 표기는 없다', 'https://www.wikitree.co.kr/articles/1166610'], ['뉴닉 · 수노가 만든 보컬부터 저작권 논란까지', 'https://newneek.co/@newneek/article/47762']],
    },

    /* ============ 와플대학 모찌시트 ============ */
    {
      id: 'waffle', label: '모찌시트', tag: 'WAFFLE',
      pal: { ink: '#2B1A10', paper: '#FBF0D9', accent: '#FFB41F', on: '#FBF0D9' },
      title: '와플에 떡을? 모찌시트의 정체',
      blurb: '와플대학 모찌시트가 무엇이고 왜 11월에 화제가 됐는지. 출처가 한 곳이라 5장으로 짧게.',
      cards: [
        { t: 'cover', lt: 1, chip: '와플대학', h: '와플에 떡을?<br><span class="hl">모찌시트</span>의 정체', sub: '신메뉴가 아니라 원래 있던 토핑이 뜬 이유', labels: [{ x: 96, y: 300, t: '얇게 편 찹쌀떡 1장', s: '와플 사이에 넣는 토핑' }, { x: 700, y: 640, t: '추가 토핑', s: '매장마다 다를 수 있음' }] },
        { t: 'dark', src: 'SOURCE · Trend A Word (2026.11.17)', html: `${K('WHAT', '모찌시트')}${H('<span class="hl">찹쌀떡 한 장</span>을<br>와플 사이에')}
          <p class="lede">모찌시트는 얇게 편 찹쌀떡을 와플 사이에 끼워 넣는 <b>추가 토핑</b>이에요. 바삭한 와플에 쫀득한 식감이 더해져요.</p>
          <div class="steps"><div class="step"><span class="an">1</span><b>와플 고르기</b></div><div class="arr">→</div><div class="step"><span class="an">2</span><b>추가 토핑</b></div><div class="arr">→</div><div class="step on"><span class="an">3</span><b>모찌시트 선택</b></div></div>
          <p class="note" style="margin-top:22px">매장마다 추가할 수 있는 메뉴와 가격이 다를 수 있어요.</p>
          <div class="feel push"><div><span class="an">CRISPY</span><b>바삭</b><p>와플</p></div><div class="on"><span class="an">CHEWY</span><b>쫀득</b><p>모찌시트</p></div></div>` },
        { t: 'paper', hint: '아래 막대를 좌우로 밀어 단면을 비교하세요', src: 'ILLUSTRATION · TREND BRIEF', html: `${K('CROSS SECTION', '단면 비교')}${H('반으로 자르면<br><span class="hl">이렇게</span> 달라요')}
          <div data-mod="wipe">
            <div class="wipe">${XS(false).replace('<svg ', '<svg class="base" ')}${XS(true).replace('<svg ', '<svg class="top-l" ')}<div class="div"></div><span class="lab l">기본</span><span class="lab r">+ 모찌시트</span></div>
            <input class="slider vo" type="range" min="0" max="100" value="50" aria-label="단면 비교 위치">
          </div>
          <div class="leg"><div><b>기본</b><span>바삭한 와플 + 크림·블루베리</span></div><div class="on"><b>+ 모찌시트</b><span>크림 아래 쫀득한 찹쌀떡 한 겹</span></div></div>
          <p class="note push">일러스트예요. 직접 찍은 단면 사진으로 바꿀 수 있어요.</p>` },
        { t: 'dark', src: 'SOURCE · Trend A Word (2026.11.17)', html: `${K('NOT NEW', '알고 보니', '출처 1곳')}${H('신메뉴가 아니라<br><span class="hl">원래 있던</span> 토핑')}
          <div class="rows">
            <div class="row"><div class="k">원래</div><div class="v">이전부터 모찌시트를 넣은 메뉴를 팔고 있었어요</div></div>
            <div class="row"><div class="k">11월</div><div class="v">SNS에서 나만의 조합이 공유되며 화제</div></div>
          </div>
          <div class="combo"><span>화제의 조합</span><b>블루베리범벅<br>젤라또와플</b><i>+</i><b>모찌시트</b><p>와플대학 공식 인스타그램에 소개된 고객 조합</p></div>
          <p class="note push">트렌드 뉴스레터(2026.11.17) 한 곳의 내용이에요. 모찌시트 가격은 확인하지 못했어요.</p>` },
        { t: 'accent', html: SUM('모찌시트,<br>이것만 기억하세요', ['모찌시트 = 얇은 찹쌀떡을 와플 사이에 넣는 추가 토핑', '신메뉴가 아니라 11월 SNS 조합으로 다시 뜬 토핑', '가격과 추가 가능한 메뉴는 매장마다 달라요'], '쫀득 와플 먹으러 갈 때 꺼내보기', '같이 먹을 친구에게 공유하세요', '출처: Trend A Word(2026.11.17). 단면 그림은 일러스트예요.') },
      ],
      caption: `와플에 떡을? 모찌시트의 정체 🧇

와플대학의 '모찌시트'는 얇게 편 찹쌀떡을 와플 사이에 넣는 추가 토핑이에요.
알고 보니 신메뉴가 아니라 원래 있던 토핑인데, 11월 SNS에서 나만의 조합이 공유되며 다시 떴어요.

✔️ 화제 조합: 블루베리범벅 젤라또와플 + 모찌시트
✔️ 주문: 와플 고르기 → 추가 토핑 → 모찌시트
✔️ 가격·가능 메뉴는 매장마다 달라요

📌 쫀득 와플 먹으러 갈 때 저장!

출처: Trend A Word

#와플대학 #모찌시트 #와플 #디저트추천 #간식추천 #요즘디저트 #카드뉴스`,
      checks: ['출처가 트렌드 뉴스레터 한 곳뿐이에요.', '모찌시트 가격은 확인하지 못했어요.', '단면은 일러스트예요. 직접 찍은 사진으로 바꾸면 더 좋아요.'],
      sources: [['Trend A Word #658 · 와플대학에 떡 추가요?', 'https://maily.so/trendaword/posts/vpzlk4kdrk9']],
    },

    /* ============ 크리스마스 케이크 예약 ============ */
    {
      id: 'cake', label: '케이크 예약', tag: 'XMAS CAKE',
      pal: { ink: '#2A0F18', paper: '#FFF0F2', accent: '#FF6B88', on: '#FFF0F2' },
      title: '25일 케이크, 왜 벌써 예약할까',
      blurb: '6개 브랜드 크리스마스 케이크 사전예약가와 마감일, 내 예산으로 고르기. 6장.',
      cards: [
        { t: 'cover', lt: 1, chip: '크리스마스 케이크', h: '25일 케이크,<br><span class="hl">왜 벌써</span> 예약할까', sub: '앱으로 미리 사면 정가보다 10~23% 싸요', labels: [{ x: 96, y: 520, t: '31,000 → 23,900원', s: '배스킨라빈스 해피오더' }, { x: 700, y: 520, t: '12.11 · 12.15', s: '스벅·배라 예약 마감' }] },
        { t: 'paper', hint: '브랜드별 케이크를 사진으로 먼저 비교해보세요', src: 'PHOTO · 배스킨라빈스 공식 홈페이지 · 파리바게뜨·CJ푸드빌·스타벅스코리아·투썸플레이스 제공', html: `${K('LINEUP', '올해 케이크 6')}${H('올해 케이크, <span class="hl">눈으로</span> 고르기')}
          <div class="lu">${CAKES.map((c) => `<div class="lu-t">${c.img ? `<div class="lu-i"><img src="${c.img}" alt="${c.b} ${c.p}"${c.pos ? ` style="object-position:${c.pos}"` : ''}></div>` : `<div class="lu-i none"><span>1차 예약 마감<small>11/30 · 공식 사진 없음</small></span></div>`}<div class="lu-b"><b>${c.b}</b><span>${c.p}</span></div><div class="lu-p"><span class="an">${c.pre.toLocaleString('en-US')}</span><s>${c.list.toLocaleString('en-US')}</s><em>−${Math.round((1 - c.pre / c.list) * 100)}%</em></div></div>`).join('')}</div>` },
        { t: 'dark', hint: '정렬을 바꾸거나 브랜드를 눌러 조건을 보세요', src: 'SOURCE · ZDNet Korea, 세계일보 (2026.11)', html: `${K('PRICE', '사전예약가')}${H('예약만 해도<br><span class="hl">이만큼</span> 싸다')}
          <div data-mod="bars" class="barsw">
            <div class="seg"><button class="on" data-s="pre">예약가 낮은 순</button><button data-s="off">할인율 큰 순</button></div>
            <div class="brs"></div>
          </div>
          <p class="note push">앱·해피오더 예약가(2026.11 보도), 쿠폰 제외. 점선은 정가예요.</p>` },
        { t: 'paper', hint: '오늘 날짜 기준으로 남은 날이 계산돼요', src: 'SOURCE · 세계일보, ZDNet Korea, 블로그 정리', html: `${K('DEADLINE', '마감 일정')}${H('할인은<br><span class="hl">25일 전</span>에 끝난다')}
          <div class="cal" data-mod="cal">
            <div class="cl" data-d="2026-11-30"><span class="an">11.30</span><b>팀홀튼<small>1차 예약</small></b><span class="dd"></span></div>
            <div class="cl" data-d="2026-12-11"><span class="an">12.11</span><b>스타벅스<small>사전예약</small></b><span class="dd"></span></div>
            <div class="cl" data-d="2026-12-15"><span class="an">12.15</span><b>배스킨라빈스<small>일반 사전예약</small></b><span class="dd"></span></div>
            <div class="cl" data-d="2026-12-19"><span class="an">12.19</span><b>파리바게뜨<small>사전예약</small></b><span class="dd"></span></div>
            <div class="cl" data-d="2026-12-20"><span class="an">12.20</span><b>투썸플레이스*<small>예약 혜택</small></b><span class="dd"></span></div>
            <div class="cl" data-d="2026-12-22"><span class="an">12.22</span><b>뚜레쥬르<small>사전예약</small></b><span class="dd"></span></div>
            <div class="cl xmas" data-d="2026-12-25"><span class="an">12.25</span><b>크리스마스</b><span class="dd"></span></div>
          </div>
          <p class="note push">* 투썸은 블로그 정리 기준이에요. 나머지는 브랜드 발표 기준. 일부 케이크는 벌써 품절됐다는 보도도 있어요(11.28).</p>` },
        { t: 'dark', hint: '막대를 밀어 예산을 바꿔보세요', src: 'SOURCE · ZDNet Korea, 세계일보 (2026.11)', html: `${K('BUDGET', '예산 맞추기')}${H('내 예산이면<br><span class="hl">어디까지</span>?')}
          <div data-mod="budget">
            <div class="bud-read"><span class="an"><b class="bud-v">32,000</b><small>원</small></span><p><span>사전예약가 기준</span><b class="bud-c">6곳 중 3곳</b></p></div>
            <input class="slider" type="range" min="20000" max="40000" step="500" value="32000" aria-label="예산">
            <div class="bud-l"></div>
          </div>
          <p class="note push">팀홀튼 1차 예약은 11/30에 마감됐어요.</p>` },
        { t: 'paper', src: 'SOURCE · ZDNet Korea, 세계일보 (2026.11)', html: `${K('CHECK', '비교 전에')}${H('가격표만 보고<br><span class="hl">고르면</span> 안 되는 이유')}
          <ol class="nl">
            <li><span class="n">1</span><div><b>종류가 달라요</b><p>배스킨라빈스는 <strong>아이스크림 케이크</strong>라 다른 케이크와 단순 비교가 어려워요.</p></div></li>
            <li><span class="n">2</span><div><b>크기·구성이 달라요</b><p>같은 3만 원대라도 크기와 구성은 브랜드마다 달라요.</p></div></li>
            <li><span class="n">3</span><div><b>최종가는 앱에서</b><p>쿠폰·멤버십·제휴 혜택에 따라 <strong>결제 금액</strong>이 달라져요.</p></div></li>
            <li><span class="n">4</span><div><b>품절이 먼저 올 수도</b><p>마감일 전에 <strong>품절</strong>됐다는 보도도 있어요(세계일보 11.28).</p></div></li>
          </ol>` },
        { t: 'accent', html: SUM('케이크 예약,<br>이것만 기억하세요', ['앱 사전예약하면 정가보다 10~23% 싸다', '스벅 12/11, 배라 12/15 등 마감은 25일보다 훨씬 빠르다', '종류·크기가 달라 가격만으로 비교하면 안 된다'], '케이크 예약 전에 꺼내보기', '연말 모임 총무에게 공유하세요', '출처: ZDNet Korea(11.20), 세계일보(11.23, 11.28), 블로그 정리. 결제 전 앱에서 최종가를 확인하세요.') },
      ],
      caption: `25일 케이크, 왜 벌써 예약할까? 🎂

크리스마스 케이크는 앱으로 미리 예약하면 정가보다 10~23% 싸요.
배스킨라빈스는 31,000원짜리가 해피오더 예약으로 23,900원.

✔️ 6개 브랜드 케이크 사진·사전예약가 한눈에 비교
✔️ 스타벅스 12/11, 배스킨라빈스 12/15, 파리바게뜨 12/19, 뚜레쥬르 12/22 마감
✔️ 아이스크림 케이크와 생크림 케이크는 단순 비교 금물

📌 케이크 예약 전에 저장!
* 2026년 11월 보도 기준이에요. 결제 직전 앱에서 최종가를 확인하세요.

출처: ZDNet Korea, 세계일보, 서울신문, 인사이트, CJ뉴스룸
📸 케이크 사진: 배스킨라빈스 공식 홈페이지, 파리바게뜨·CJ푸드빌·스타벅스코리아·투썸플레이스 제공

#크리스마스케이크 #케이크예약 #크리스마스 #사전예약 #배스킨라빈스 #파리바게뜨 #뚜레쥬르 #카드뉴스`,
      checks: ['예약가는 2026년 11월 보도 기준이에요. 결제 직전 앱에서 최종가를 확인하세요.', '스타벅스 제품명은 공식 사진 설명(헬로키티 굴뚝쿠헨) 기준으로 고쳤어요. 지디넷은 "초코 트리바움쿠헨"으로 적었는데, 이 이름은 11/30 온라인 출시된 다른 제품이에요. 가격 3만9000원은 지디넷 기준이에요.', '스타벅스 리워드 10% 할인은 11/26 예약분까지였어요. 지금은 신한·우리카드 결제 시 10% 청구할인(서울신문 보도).', '팀홀튼은 공식 사진을 찾지 못해 사진 없이 표시했어요.', '투썸 마감일(12/20)은 블로그 정리 기준이에요. 파리바게뜨 12/19·뚜레쥬르 12/22는 브랜드 발표로 확인했어요.', '팀홀튼 1차 예약은 11/30 마감이고, 2차 예약 여부는 확인하지 못했어요.'],
      sources: [['ZDNet Korea · 크리스마스 케이크 가격 줄세워보니', 'https://zdnet.co.kr/view/?no=20261120165250'], ['세계일보 · 앱 예약하니 2만3900원', 'https://www.segye.com/newsView/20261123502816'], ['세계일보 · 크리스마스 케이크 벌써 품절 대란', 'https://www.segye.com/newsView/20261128502009'], ['케이크 사진 · 배스킨라빈스 공식 홈페이지 케이크 메뉴', 'https://www.baskinrobbins.co.kr/menu/list.php?category=B'], ['케이크 사진 · 파리바게뜨 제공 (인사이트)', 'https://www.insight.co.kr/news/581370'], ['케이크 사진 · CJ푸드빌 뉴스룸 (뚜레쥬르)', 'https://cjnews.cj.net/?p=82414'], ['케이크 사진 · 스타벅스코리아 제공 (서울신문)', 'https://m.seoul.co.kr/news/newsView.php?id=20261115500032'], ['케이크 사진 · 투썸플레이스 제공 (ZDNet Korea)', 'https://zdnet.co.kr/view/?no=20261120165250']],
      cakes: CAKES,
    },

    /* ============ 붕어빵 ============ */
    {
      id: 'boong', label: '붕어빵', tag: 'BUNGEOPPANG',
      pal: { ink: '#17110C', paper: '#F8EEDF', accent: '#FF8A1F', on: '#F8EEDF' },
      title: '붕어빵 1,000원 시대, 팥값은 2배',
      blurb: '붕어빵 시세와 팥값, 개당 가격 계산기, 내 첫 붕어빵 인증 카드. 6장.',
      cards: [
        { t: 'cover', chip: '겨울 간식', h: '붕어빵 1,000원 시대<br><span class="hl">팥값은 2배</span>', sub: '올겨울 첫 붕어빵, 얼마 주고 샀나요?', labels: [{ x: 96, y: 210, t: '국산 팥 40kg 72만6,600원', s: '2025.11 도매가' }, { x: 700, y: 330, t: '기본 1개 1,000원', s: '2025년 보도' }] },
        { t: 'paper', src: 'SOURCE · 한국경제, 위키트리, 파이낸셜뉴스 (2025.11–12)', html: `${K('PRICE', '붕어빵 시세')}${H('요즘 붕어빵<br><span class="hl">1개에 얼마?</span>')}
          <div class="pr">
            <div class="pr-r"><b>노점 평균<small>비등록 포함</small></b><div class="pr-t"><span style="left:24.4%">약 733</span><i style="left:24.4%"></i></div></div>
            <div class="pr-r"><b>기본</b><div class="pr-t"><span style="left:33.3%">1,000</span><i class="hot" style="left:33.3%"></i></div></div>
            <div class="pr-r"><b>도심<small>강남·종로</small></b><div class="pr-t"><span style="left:41.7%">1,000~1,500</span><i style="left:33.3%;width:16.7%;margin-left:0"></i></div></div>
            <div class="pr-r"><b>프리미엄</b><div class="pr-t"><span style="left:auto;right:0;transform:none">3,000</span><i style="left:100%"></i></div></div>
            <div class="pr-ax"><div></div><div><span style="left:0;transform:none">0원</span><span style="left:33.3%">1,000</span><span style="left:66.7%">2,000</span><span style="left:auto;right:0;transform:none">3,000원</span></div></div>
          </div>
          <p class="note push">2025년 11~12월 보도 기준이에요. 2026년 전국 평균은 아직 확인하지 못했어요.</p>` },
        { t: 'dark', src: 'SOURCE · 2025.11 언론 보도 (국산 붉은 팥 40kg 도매가)', html: `${K('WHY', '가격이 오른 이유')}${H('2년 새<br><span class="hl">팥값이 2배</span>')}
          <div class="vb"><div><span class="an">36.5<small>만 원</small></span><i style="height:40%"></i></div><div><span class="an">61.7<small>만 원</small></span><i style="height:68%"></i></div><div class="hot"><span class="an">72.7<small>만 원</small></span><i style="height:80%"></i></div></div>
          <div class="vb-x"><div>2년 전</div><div>1년 전</div><div>2025.11</div></div>
          <div class="big2"><div><span class="an">2<small style="font-family:Pretendard;font-size:44px;font-weight:850;margin-left:4px">배</small></span><p>2년 전보다</p></div><div><span class="an">+18%</span><p>1년 전보다</p></div></div>
          <p class="note push">국산 붉은 팥 40kg 도매가. 기사는 1년 새 "20% 넘게"라고 썼지만, 기사 속 금액으로 계산하면 약 18%예요.</p>` },
        { t: 'paper', hint: '버튼으로 가격과 개수를 바꿔보세요', src: 'CALCULATOR · 기준 1,000원은 2025년 보도', html: `${K('CALCULATOR', '개당 가격')}${H('내 붕어빵은<br><span class="hl">개당 얼마</span>?')}
          <div data-mod="calc">
            <div class="calc">
              <div class="stp"><div class="l">낸 돈</div><div class="r"><button data-k="p" data-d="-500" aria-label="가격 내리기">−</button><span class="an"><b class="c-p">2,000</b><small>원</small></span><button data-k="p" data-d="500" aria-label="가격 올리기">+</button></div></div>
              <div class="stp"><div class="l">받은 개수</div><div class="r"><button data-k="q" data-d="-1" aria-label="개수 줄이기">−</button><span class="an"><b class="c-q">3</b><small>개</small></span><button data-k="q" data-d="1" aria-label="개수 늘리기">+</button></div></div>
            </div>
            <div class="pre"><button class="on" data-p="2000" data-q="3">3개 2,000원</button><button data-p="1000" data-q="1">1개 1,000원</button><button data-p="3000" data-q="2">2개 3,000원</button><button data-p="5000" data-q="5">5개 5,000원</button></div>
            <div class="res"><div class="l">개당</div><span class="an"><b class="c-r">667</b><small>원</small></span><p class="c-m">기본 1,000원보다 333원 싸요</p><div class="gauge"><div class="ref"></div><div class="mk"></div></div><div class="gauge-l"><span>0</span><span class="m">기본 1,000</span><span class="e">3,000</span></div></div>
          </div>` },
        { t: 'dark', hint: '내 붕어빵 정보로 바꾸고 화면을 캡처해 스토리에 올려보세요', src: 'TEMPLATE · 예시 값이에요', html: `${K('MY FIRST', '첫 붕어빵 인증')}${H('올겨울 <span class="hl">첫 붕어빵</span><br>인증 카드')}
          <div data-mod="build">
            <div class="bld">
              <label class="fld" style="grid-column:1/-1">어디서 샀나요<input class="b-town" type="text" maxlength="14" value="OO동 시장 앞"></label>
              <label class="fld">낸 돈 (원)<input class="b-p" type="number" inputmode="numeric" min="0" step="100" value="2000"></label>
              <label class="fld">개수<input class="b-q" type="number" inputmode="numeric" min="1" max="30" value="3"></label>
              <div class="fl"><button class="on" data-f="팥">팥</button><button data-f="슈크림">슈크림</button><button data-f="피자">피자</button><button data-f="고구마">고구마</button></div>
            </div>
            <div class="tkt"><span class="ex">예시</span><div><div class="d t-date">2026.12.02</div><div class="t t-town">OO동 시장 앞</div><div class="p"><span class="t-pq">3개 2,000원</span> · 개당 <b class="t-u">667원</b></div><div class="f t-f"><span>팥</span></div></div><div class="stamp"><div>올겨울<span>FIRST</span>붕어빵</div></div></div>
          </div>
          <p class="note push">웹 버전에서 내 가격으로 바꿔 만들 수 있어요.</p>` },
        { t: 'accent', html: SUM('붕어빵,<br>이것만 기억하세요', ['기본은 1개 1,000원, 도심은 1,500원·프리미엄 3,000원도', '국산 팥 도매가가 2년 새 약 2배', '내 첫 붕어빵은 개당 가격으로 계산해서 인증'], '붕어빵 가격 비교할 때 꺼내보기', '붕어빵 좋아하는 친구에게 공유하세요', '출처: 한국경제, 위키트리, 파이낸셜뉴스(2025.11–12 보도). 2026년 평균 가격은 미확인이에요.') },
      ],
      caption: `붕어빵 1,000원 시대, 팥값은 2배 🐟

요즘 붕어빵은 1개 1,000원이 기본이에요. 도심에선 1,500원, 프리미엄은 3,000원짜리도 있어요.
국산 붉은 팥 도매가가 2년 새 약 2배가 됐거든요.

✔️ 붕어빵 시세 한눈에 보기
✔️ 내 붕어빵 개당 가격 계산
✔️ 올겨울 첫 붕어빵 인증 카드 템플릿

💬 올겨울 첫 붕어빵, 얼마 주고 샀나요? 댓글로 알려주세요.

출처: 한국경제, 위키트리, 파이낸셜뉴스 (2025년 보도)

#붕어빵 #겨울간식 #붕어빵가격 #물가 #팥 #첫붕어빵 #카드뉴스`,
      checks: ['가격대는 2025년 11~12월 보도 기준이에요. 2026년 평균은 확인하지 못했어요.', '팥 상승률은 기사 표기("20% 넘게")와 계산값(약 18%)이 달라 계산값을 썼어요.', '5번 카드(인증 카드)는 예시 값이에요. 실제 가격으로 바꿔 쓰세요.'],
      sources: [['한국경제 · 1개 1000원 붕어빵', 'https://www.hankyung.com/article/2025112822467'], ['위키트리 · 붕어빵 가격 심상치 않다', 'https://www.wikitree.co.kr/articles/1173761'], ['파이낸셜뉴스 (2025.12)', 'https://www.fnnews.com/news/202512052229102753']],
    },
  ];

  /* cover photos: official brand/label images (market, AI song, cake) and CC0 / CC BY photos (hiking, waffle, boong). See photos/CREDITS.md */
  const C = 'https://commons.wikimedia.org/wiki/File:';
  const PHOTOS = {
    hiking: { src: 'photos/hiking/cover.jpg', pos: '36% 50%', labels: [{ x: 640, y: 196, t: '북한산센터', s: '우이동 등산로 초입' }, { x: 640, y: 560, t: '대여 품목 3가지', s: '2024년 서울시 안내' }], credit: 'Jo Hanshin / Wikimedia Commons, CC0', page: C + 'Insubong_Peak_of_Bukhansan_in_winter_in_Korea.jpg', what: '북한산 인수봉의 겨울' },
    market: { src: 'photos/market/cover.jpg', pos: '50% 50%', labels: [{ x: 96, y: 250, t: '11.19 – 1.3', s: '46일 운영' }, { x: 96, y: 520, t: '19세기 영국 콘셉트', s: '잠실 월드파크 잔디광장' }], credit: '롯데백화점 · 롯데타운 크리스마스 마켓 공식 페이지', page: 'https://www.lotteshopping.com/contents/christmas-market', what: '롯데타운 크리스마스 마켓 전경' },
    aisong: { src: 'photos/aisong/cover.jpg', pos: '56% 14%', zoom: 1.34, labels: [{ x: 96, y: 250, t: '11.13 멜론 TOP100 1위', s: 'AI 활용곡 첫 1위 (보도)' }, { x: 96, y: 520, t: '보컬 · SUNO', s: '생성형 음악 AI' }], credit: '머무르 〈꿈꾸던 어른이 되었나요?〉 앨범 커버 · 멜론', page: 'https://www.melon.com/album/detail.htm?albumId=13744621', what: '앨범 커버' },
    waffle: { src: 'photos/waffle/cover.jpg', pos: '46% 50%', credit: '자료 사진 · Joseph Gonzalez (Unsplash) / Wikimedia Commons, CC0', page: C + 'Fruit_waffles_and_coffee_(Unsplash).jpg', what: '블루베리·크림 와플 (와플대학 제품 아님)' },
    cake: { src: 'photos/cake/cover.png', cutout: true, labels: [{ x: 96, y: 200, t: '31,000 → 23,900원', s: '해피오더 사전예약가' }, { x: 700, y: 200, t: '팡팡! 홀리데이', s: '배스킨라빈스' }], credit: '배스킨라빈스 공식 홈페이지 제품 사진', page: 'https://www.baskinrobbins.co.kr/menu/list.php?category=B', what: '배스킨라빈스 팡팡! 홀리데이' },
    boong: { src: 'photos/boong/cover.jpg', pos: '34% 50%', credit: 'Chae Ji-young / Wikimedia Commons, CC BY 4.0, 크롭·텍스트 추가', page: C + '%EC%8B%9C%EC%9E%A5_2.jpg', what: '시장 붕어빵' },
  };
  issues.forEach((x) => {
    const p = PHOTOS[x.id];
    if (!p) return;
    x.photo = p;
    x.sources.unshift([`표지 사진 · ${p.what} · ${p.credit}`, p.page]);
    const at = x.caption.lastIndexOf('\n\n#');
    const line = `\n\n📸 표지 사진: ${p.credit}\n${decodeURI(p.page)}`;
    x.caption = at > 0 ? x.caption.slice(0, at) + line + x.caption.slice(at) : x.caption + line;
  });

  /* summary cards tease the next issue */
  issues.forEach((x, i) => {
    const nx = issues[i + 1];
    const html = nx ? `<div class="nx"><span class="l">NEXT ISSUE →</span><b>${nx.title}</b></div>` : '<div class="nx"><span class="l">TREND BRIEF</span><b>12월 시리즈 7편 끝, 다음 주제도 기대해 주세요</b></div>';
    x.cards.forEach((c) => { if (c.html) c.html = c.html.replace('{{NEXT}}', html); });
  });

  /* the HYROX issue (image cards, built by build_hyrox.js) leads the series in the viewer */
  if (window.HYROX_ISSUE) issues.unshift(window.HYROX_ISSUE);

  return { issues, CAKES };
})();
