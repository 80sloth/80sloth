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
    send: ic('<path d="M86 12 10 44l30 12 8 28 12-18 18 14z"/><path d="M40 56 86 12"/>'),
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

  /* Reality View: every real camera sits on the car body; the top-down view comes from a virtual camera */
  const RVFIG = (() => {
    const cams = [[338, 248], [560, 206], [640, 176], [736, 230], [786, 262]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#D7F64A" stroke="#0F1012" stroke-width="4"/>`).join('');
    const t = (x, y, txt, size, w, fill, anchor) => `<text x="${x}" y="${y}" text-anchor="${anchor || 'start'}" font-family="Pretendard, sans-serif" font-weight="${w}" font-size="${size}" fill="${fill}">${txt}</text>`;
    return `<svg viewBox="0 0 936 330" aria-hidden="true">
      <path d="M250 104 L330 256 L812 256 Z" fill="#D7F64A" opacity=".55"/>
      <path d="M250 104 L330 256 M250 104 L812 256" stroke="#0F1012" stroke-width="3" stroke-dasharray="10 9" opacity=".55"/>
      <line x1="40" y1="300" x2="896" y2="300" stroke="#0F1012" stroke-width="3" opacity=".25"/>
      <path d="M330 262 C330 240 342 230 370 226 L440 218 C480 178 540 160 610 160 C660 160 700 176 735 214 L770 224 C784 228 790 240 790 256 L790 266 C790 274 784 278 776 278 L344 278 C336 278 330 272 330 262 Z" fill="#0F1012"/>
      <path d="M458 214 C492 186 540 174 598 172 L598 212 Z M612 172 C652 173 684 186 708 210 L612 212 Z" fill="#F1F0EB" opacity=".28"/>
      <circle cx="424" cy="282" r="34" fill="#0F1012" stroke="#F1F0EB" stroke-width="6"/><circle cx="424" cy="282" r="12" fill="#F1F0EB"/>
      <circle cx="704" cy="282" r="34" fill="#0F1012" stroke="#F1F0EB" stroke-width="6"/><circle cx="704" cy="282" r="12" fill="#F1F0EB"/>
      ${cams}
      <rect x="170" y="70" width="84" height="56" rx="12" fill="#0F1012"/><circle cx="238" cy="98" r="15" fill="#D7F64A"/><path d="M180 62 h28 M216 62 h28" stroke="#0F1012" stroke-width="6" stroke-linecap="round"/>
      ${t(286, 70, '가상 카메라', 32, 850, '#0F1012')}${t(286, 104, '실제로는 없어요 · AI가 만든 시점', 23, 600, '#55565A')}
      <circle cx="652" cy="40" r="11" fill="#D7F64A" stroke="#0F1012" stroke-width="4"/>${t(674, 48, '실제 카메라는 모두 차에', 23, 700, '#0F1012')}
    </svg>`;
  })();

  const CAKES = [
    { b: '배스킨라빈스', p: '팡팡! 홀리데이 (아이스크림)', list: 31000, pre: 23900, c: '해피오더 예약가 · 일반 사전예약 12/15까지', img: 'photos/cake/lineup/br.jpg' },
    { b: '뚜레쥬르', p: '홀리데이 스트로베리 퀸', list: 38000, pre: 30400, c: '앱 사전예약 20% · 쿠폰 쓰면 27,400원 · 12/22까지', img: 'photos/cake/lineup/tlj.jpg' },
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

#북한산 #서울등산 #등산 #서울여행 #외국인관광객`,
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

#잠실크리스마스마켓 #크리스마스마켓 #롯데타운 #연말데이트 #잠실데이트`,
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

#AI노래 #멜론차트 #머무르 #AI음악 #음악뉴스`,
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

#와플대학 #모찌시트 #와플 #디저트추천 #요즘디저트`,
      checks: ['출처가 트렌드 뉴스레터 한 곳뿐이에요.', '모찌시트 가격은 확인하지 못했어요.', '단면은 일러스트예요. 직접 찍은 사진으로 바꾸면 더 좋아요.'],
      sources: [['Trend A Word #658 · 와플대학에 떡 추가요?', 'https://maily.so/trendaword/posts/vpzlk4kdrk9']],
    },

    /* ============ 크리스마스 케이크 예약 ============ */
    {
      id: 'cake', label: '케이크 예약', tag: 'XMAS CAKE',
      pal: { ink: '#2A0F18', paper: '#FFF0F2', accent: '#FF6B88', on: '#FFF0F2' },
      title: '25일 케이크, 왜 벌써 예약할까',
      blurb: '5개 브랜드 크리스마스 케이크 사진과 사전예약가, 마감일, 내 예산으로 고르기. 7장.',
      cards: [
        { t: 'cover', lt: 1, chip: '크리스마스 케이크', h: '25일 케이크,<br><span class="hl">왜 벌써</span> 예약할까', sub: '앱으로 미리 사면 정가보다 10~23% 싸요', labels: [{ x: 96, y: 520, t: '31,000 → 23,900원', s: '배스킨라빈스 해피오더' }, { x: 700, y: 520, t: '12.11 · 12.15', s: '스벅·배라 예약 마감' }] },
        { t: 'paper', hint: '브랜드별 케이크를 사진으로 먼저 비교해보세요', src: 'PHOTO · 배스킨라빈스 공식 홈페이지 · 파리바게뜨·CJ푸드빌·스타벅스코리아·투썸플레이스 제공', html: `${K('LINEUP', '올해 케이크 5')}${H('올해 케이크, <span class="hl">눈으로</span> 고르기')}
          <div class="lu">${CAKES.map((c) => `<div class="lu-t"><div class="lu-i"><img src="${c.img}" alt="${c.b} ${c.p}"${c.pos ? ` style="object-position:${c.pos}"` : ''}></div><div class="lu-b"><b>${c.b}</b><span>${c.p}</span></div><div class="lu-p"><span class="an">${c.pre.toLocaleString('en-US')}</span><s>${c.list.toLocaleString('en-US')}</s><em>−${Math.round((1 - c.pre / c.list) * 100)}%</em></div></div>`).join('')}<div class="lu-t lu-sum"><p>취향대로 고르면</p><div><span>아이스크림 케이크라면</span><b>배스킨라빈스</b></div><div><span>딸기 듬뿍 생크림이라면</span><b>뚜레쥬르·파바</b></div><div><span>딸기에 초코까지라면</span><b>투썸</b></div><div><span>캐릭터 케이크라면</span><b>스타벅스</b></div></div></div>` },
        { t: 'dark', hint: '정렬을 바꾸거나 브랜드를 눌러 조건을 보세요', src: 'SOURCE · ZDNet Korea, 세계일보 (2026.11)', html: `${K('PRICE', '사전예약가')}${H('예약만 해도<br><span class="hl">이만큼</span> 싸다')}
          <div data-mod="bars" class="barsw">
            <div class="seg"><button class="on" data-s="pre">예약가 낮은 순</button><button data-s="off">할인율 큰 순</button></div>
            <div class="brs"></div>
          </div>
          <p class="note push">앱·해피오더 예약가(2026.11 보도), 쿠폰 제외. 점선은 정가예요.</p>` },
        { t: 'paper', hint: '오늘 날짜 기준으로 남은 날이 계산돼요', src: 'SOURCE · 세계일보, ZDNet Korea, 블로그 정리', html: `${K('DEADLINE', '마감 일정')}${H('할인은<br><span class="hl">25일 전</span>에 끝난다')}
          <div class="cal" data-mod="cal">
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
            <div class="bud-read"><span class="an"><b class="bud-v">32,000</b><small>원</small></span><p><span>사전예약가 기준</span><b class="bud-c">5곳 중 2곳</b></p></div>
            <input class="slider" type="range" min="20000" max="40000" step="500" value="32000" aria-label="예산">
            <div class="bud-l"></div>
          </div>
          <p class="note push">쿠폰·제휴카드 적용 전 예약가 기준이에요. 스타벅스는 제휴카드 10% 청구할인 기준.</p>` },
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

✔️ 5개 브랜드 케이크 사진·사전예약가 한눈에 비교
✔️ 스타벅스 12/11, 배스킨라빈스 12/15, 파리바게뜨 12/19, 뚜레쥬르 12/22 마감
✔️ 아이스크림 케이크와 생크림 케이크는 단순 비교 금물

📌 케이크 예약 전에 저장!
* 2026년 11월 보도 기준이에요. 결제 직전 앱에서 최종가를 확인하세요.

출처: ZDNet Korea, 세계일보, 서울신문, 인사이트, CJ뉴스룸
📸 케이크 사진: 배스킨라빈스 공식 홈페이지, 파리바게뜨·CJ푸드빌·스타벅스코리아·투썸플레이스 제공

#크리스마스케이크 #케이크예약 #크리스마스 #사전예약 #케이크추천`,
      checks: ['예약가는 2026년 11월 보도 기준이에요. 결제 직전 앱에서 최종가를 확인하세요.', '스타벅스 제품명은 공식 사진 설명(헬로키티 굴뚝쿠헨) 기준으로 고쳤어요. 지디넷은 "초코 트리바움쿠헨"으로 적었는데, 이 이름은 11/30 온라인 출시된 다른 제품이에요. 가격 3만9000원은 지디넷 기준이에요.', '스타벅스 리워드 10% 할인은 11/26 예약분까지였어요. 지금은 신한·우리카드 결제 시 10% 청구할인(서울신문 보도).', '투썸 마감일(12/20)은 블로그 정리 기준이에요. 파리바게뜨 12/19·뚜레쥬르 12/22는 브랜드 발표로 확인했어요.'],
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

#붕어빵 #겨울간식 #붕어빵가격 #물가 #첫붕어빵`,
      checks: ['가격대는 2025년 11~12월 보도 기준이에요. 2026년 평균은 확인하지 못했어요.', '팥 상승률은 기사 표기("20% 넘게")와 계산값(약 18%)이 달라 계산값을 썼어요.', '5번 카드(인증 카드)는 예시 값이에요. 실제 가격으로 바꿔 쓰세요.'],
      sources: [['한국경제 · 1개 1000원 붕어빵', 'https://www.hankyung.com/article/2025112822467'], ['위키트리 · 붕어빵 가격 심상치 않다', 'https://www.wikitree.co.kr/articles/1173761'], ['파이낸셜뉴스 (2025.12)', 'https://www.fnnews.com/news/202512052229102753']],
    },

    /* ============ 연말정산 ============ */
    {
      id: 'tax', label: '연말정산', tag: 'TAX REFUND',
      pal: { ink: '#0B1E2D', paper: '#EAF2F5', accent: '#4BE3A4', on: '#EEF5F7' },
      title: '13월의 월급, 이번 달에 갈린다',
      blurb: '2026년 귀속 연말정산에서 바뀐 것과 12월 31일 전에 해둘 일. 연금계좌 환급 계산기, 카드 공제 계산기, 체크리스트. 8장.',
      cards: [
        { t: 'cover', chip: '연말정산', h: '13월의 월급,<br><span class="hl">이번 달에</span> 갈린다', sub: '공제받을 지출은 대부분 12월 31일까지 써야 인정돼요' },
        { t: 'dark', hint: '12월 31일 자정까지 남은 시간이 실시간으로 줄어요', src: 'SOURCE · 더나은미래 (2026.11)', html: `${K('WHY NOW', '왜 12월인가')}${H('정산은 1월이지만<br>결과는 <span class="hl">12월 31일</span>')}
          <div class="cd" data-mod="cd" data-at="2026-12-31T23:59:00+09:00"><span class="an cd-d">D-29</span><p>2026년 지출 마감<span class="cd-t">12.31 (목) 23:59</span></p></div>
          <div class="rows">
            <div class="row"><div class="k">~12.31</div><div class="v">공제받을 돈을 쓰고 넣는 기간<small>연금저축·IRP 납입, 기부, 카드 결제, 혼인신고</small></div></div>
            <div class="row"><div class="k">1월</div><div class="v">간소화 자료 조회·회사 제출<small>이미 쓴 돈의 영수증을 모으는 것만 가능해요</small></div></div>
            <div class="row"><div class="k">2월 무렵</div><div class="v">월급으로 환급 또는 추가 납부<small>지급 달은 회사마다 달라요</small></div></div>
          </div>` },
        { t: 'paper', src: 'SOURCE · 더나은미래 (2026.11) · 2026년 1월 1일 지출분부터', html: `${K('NEW', '올해 바뀐 것')}${H('올해부터 <span class="hl">새로</span><br>공제되는 4가지')}
          <div class="rows">
            <div class="row"><div class="k">주말부부</div><div class="v">각자 낸 월세, 각자 공제<small>다른 시·군·구에 사는 무주택 부부 · 합산 연 1,000만 원 한도, 15~17%</small></div></div>
            <div class="row"><div class="k">대학생 자녀</div><div class="v">알바해도 등록금 15% 공제<small>연 900만 원 한도 · 기본공제·카드 공제는 여전히 소득 100만 원 이하만</small></div></div>
            <div class="row"><div class="k">초등 1·2학년</div><div class="v">예체능 학원비 15% 공제<small>음악·미술·무용 학원, 태권도·수영 등 체육시설 수강료</small></div></div>
            <div class="row"><div class="k">카드 한도</div><div class="v">자녀 1명당 +50만 원<small>총급여 7,000만 원 이하 기준(초과는 +25만 원) · 최대 400만 원</small></div></div>
          </div>
          <p class="flag push">줄어든 것도 있어요. 자녀세액공제가 만 9세 이상으로 바뀌어 2017년생은 올해 빠져요.</p>` },
        { t: 'dark', hint: '막대를 밀고 연봉 구간을 골라보세요', src: 'SOURCE · 더나은미래 (2026.11) · 공제율은 지방소득세 포함', html: `${K('PENSION', '연금저축·IRP')}${H('12월에 넣으면<br><span class="hl">최대 148.5만 원</span>')}
          <div data-mod="irp">
            <div class="seg"><button class="on" data-r="0.165">총급여 5,500만 원 이하</button><button data-r="0.132">5,500만 원 초과</button></div>
            <div class="in-row"><span>올해 넣을 돈</span><span class="an"><b class="i-in">900</b><small>만 원</small></span></div>
            <input class="slider" type="range" min="0" max="900" step="50" value="900" aria-label="연금계좌 납입액 (만 원)">
            <div class="ticks"><span>0</span><span>600 · 연금저축 한도</span><span>900만 원</span></div>
            <div class="big-read"><span class="an"><b class="i-out">148.5</b><small>만 원</small></span><p><span class="i-r">세액공제율 16.5%</span>돌려받는 세금</p></div>
          </div>
          <div class="rows" style="margin-top:30px">
            <div class="row"><div class="k">연금저축</div><div class="v">600만 원까지</div></div>
            <div class="row"><div class="k">+ IRP</div><div class="v">연금저축과 합쳐 900만 원까지</div></div>
          </div>
          <p class="note push">연금저축 600만 원, IRP와 합쳐 900만 원까지예요. <b>55세 전에 해지하면</b> 공제받은 세금을 다시 내요(16.5%). 마지막 날은 이체가 몰리니 미리 넣어두세요.</p>` },
        { t: 'paper', hint: '막대를 밀어 내 총급여를 넣어보세요', src: 'SOURCE · 더나은미래 (2026.11) · 신용카드 등 소득공제 공제율', html: `${K('CARD', '카드 공제')}${H('카드는 <span class="hl">연봉의 25%</span><br>넘게 쓴 것부터')}
          <div data-mod="thr">
            <div class="in-row"><span>내 총급여</span><span class="an"><b class="t-in">4,000</b><small>만 원</small></span></div>
            <input class="slider" type="range" min="2000" max="10000" step="100" value="4000" aria-label="총급여 (만 원)">
            <div class="big-read"><span class="an"><b class="t-out">1,000</b><small>만 원</small></span><p><span>여기까지는 공제 0원</span>넘게 쓴 금액부터 공제</p></div>
          </div>
          <div class="rates">
            <div class="rate"><b>신용카드</b><i style="width:37.5%"></i><span class="an">15%</span></div>
            <div class="rate hot"><b>체크카드·<br>현금영수증</b><i style="width:75%"></i><span class="an">30%</span></div>
            <div class="rate hot"><b>전통시장·<br>대중교통</b><i style="width:100%"></i><span class="an">40%</span></div>
          </div>
          <p class="note push">1~9월 사용액은 홈택스 <b>연말정산 미리보기</b>에서 볼 수 있어요. 이미 25%를 넘겼다면 남은 12월은 체크카드·현금영수증이 유리해요.</p>` },
        { t: 'dark', src: 'SOURCE · 더나은미래 (2026.11) · 답례품은 기부액의 30% 이내', html: `${K('DONATION', '고향사랑기부')}${H('20만 원 내고<br><span class="hl">20만 4천 원</span> 받기')}
          <div class="stack">
            <div class="row2"><b>기부</b><div class="bar"><div class="give" style="width:98%"><span class="an">200,000</span>원</div></div></div>
            <div class="row2"><b>돌려받음</b><div class="bar"><div class="tx" style="width:70.6%"><span class="an">144,000</span>세액공제</div><div class="gift" style="width:29.4%"><span class="an">60,000</span>답례품</div></div></div>
          </div>
          <div class="rows">
            <div class="row"><div class="k">10만 원까지</div><div class="v">전액 세액공제<small>지방소득세 포함 10만 원</small></div></div>
            <div class="row"><div class="k">10~20만 원</div><div class="v">44% 세액공제<small>올해 기부분부터 16.5% → 44%</small></div></div>
          </div>
          <p class="note push">답례품은 지자체마다 달라요. 낸 세금이 있어야 공제받을 수 있고, 기부는 12월 31일까지예요.</p>` },
        { t: 'paper', hint: '해둔 일을 눌러 지워보세요. 이 기기에 저장돼요', src: 'SOURCE · 더나은미래 (2026.11) 정리', html: `${K('CHECKLIST', '12월 31일 전에', '눌러서 체크')}${H('올해 가기 전<br><span class="hl">8가지</span> 체크')}
          <div class="cks two" data-mod="check">
            ${['홈택스 미리보기<small>1~9월 카드 사용액 확인</small>', '25% 넘으면 체크카드<small>남은 12월은 공제율 30%</small>', '연금저축·IRP 납입<small>합쳐서 900만 원까지</small>', '고향사랑기부<small>10만 원까지 전액 공제</small>', '혼인신고는 연내에<small>결혼세액공제 12.31 신고분까지</small>', '안경·학원 영수증<small>간소화에 안 뜰 수 있어요</small>', '주말부부 주소 확인<small>부부 주민등록 분리</small>', '보육수당 비과세<small>자녀 1인당 월 20만 원</small>'].map((t) => `<div class="ck" role="button" tabindex="0"><i></i><span>${t}</span></div>`).join('')}
          </div>
          <p class="note push">캡처해두고 하나씩 지워보세요.</p>` },
        { t: 'accent', html: SUM('연말정산,<br>이것만 기억하세요', ['연금저축·IRP·기부·혼인신고는 12월 31일이 마감', '주말부부 월세, 알바하는 대학생 등록금, 초등 예체능 학원비가 새로 공제', '카드는 연봉 25%를 넘긴 뒤엔 체크카드·현금영수증'], '12월 마지막 주에 다시 꺼내보기', '맞벌이 동료나 대학생 자녀 둔 부모님께 보내주세요', '출처: 더나은미래(2026.11). 공제액은 사람마다 달라요. 홈택스 미리보기와 회사 담당자에게 최종 확인하세요.') },
      ],
      caption: `13월의 월급, 이번 달에 갈린다 💸

연말정산은 1월에 하지만, 공제받을 돈은 대부분 12월 31일까지 써야 인정돼요.
올해(2026년 귀속)부터 바뀐 것도 많아요.

✔️ 주말부부는 각자 낸 월세를 각자 공제
✔️ 알바하는 대학생 자녀도 등록금 15% 공제
✔️ 초등 1·2학년 예체능 학원비 공제
✔️ 연금저축·IRP 900만 원 넣으면 최대 148.5만 원 환급
✔️ 고향사랑기부 20만 원 → 세액공제 14만 4천 원 + 답례품

📌 12월 마지막 주에 다시 보려면 저장해두세요.
맞벌이 동료, 대학생 자녀 둔 부모님께 보내드려도 좋아요.

* 공제액은 사람마다 달라요. 홈택스 '연말정산 미리보기'와 회사 담당자에게 꼭 확인하세요.
출처: 더나은미래(2026.11)

#연말정산 #13월의월급 #연말정산꿀팁 #절세 #IRP`,
      checks: ['수치는 더나은미래(2026.11) 기사 기준이에요. 매체마다 표현이 조금씩 달라요. 고향사랑기부 44%, 자녀세액공제 만 9세 기준은 국세청 안내로 한 번 더 확인하세요.', '결혼세액공제는 기사 기준 "2026년 12월 31일 혼인신고분까지"예요. 연장 여부는 확인하지 못했어요.', '4번 카드 계산기는 세액공제율만 곱한 값이에요. 실제 환급액은 낸 세금(결정세액)을 넘을 수 없어요.', '2번 카드 D-day는 렌더링한 날 기준이에요. 다른 날 올리면 다시 뽑으세요.', '표지의 무한도전 짤은 MBC 방송 화면이에요(보내주신 캡처에서 누끼). 저작권은 MBC에 있어서 신고가 들어오면 게시물이 내려갈 수 있어요.'],
      sources: [['더나은미래 · 돌아온 연말정산의 계절, 13월의 보너스 받는 방법', 'https://futurechosun.com/archives/167251'], ['국세청 홈택스 · 연말정산 미리보기', 'https://www.hometax.go.kr']],
    },

    /* ============ GTA 6 ============ */
    {
      id: 'gta', label: 'GTA 6', tag: 'GTA VI',
      pal: { ink: '#160B22', paper: '#FBEFF5', accent: '#FF6FAE', on: '#FBEFF5' },
      title: 'GTA 6, 출시 하루 만에 5조 원',
      blurb: '13년 만의 GTA 신작이 첫날 세운 기록. 전작·영화와 비교하고, GTA 5 때 내 나이도 계산해보세요. 7장.',
      cards: [
        { t: 'cover', chip: '13년 만의 신작', h: '출시 하루 만에<br><span class="hl">5조 원</span> 팔린 게임', sub: 'GTA 6, 엔터테인먼트 역사상 가장 큰 출시' },
        { t: 'dark', src: 'SOURCE · Take-Two Interactive 보도자료 (2026.11.20)', html: `${K('DAY ONE', '숫자로 보는 첫날')}${H('GTA 6 첫날,<br><span class="hl">숫자 4개</span>')}
          <div class="stats s4">
            <div class="stat hot"><span class="an">$3.79B</span><p>첫날 소매 판매액 (회사 추정)<br>약 5조 원</p></div>
            <div class="stat"><span class="an">3,250</span><span class="u">만 장</span><p>출시 전 판매량<br>역대 최고</p></div>
            <div class="stat"><span class="an">99</span><span class="u">점</span><p>메타크리틱 평점</p></div>
            <div class="stat"><span class="an">13</span><span class="u">년 2개월</span><p>GTA 5 이후 신작까지</p></div>
          </div>
          <div class="qt sm"><span>TAKE-TWO 발표</span><b>영화·음악까지 통틀어<br>역사상 가장 큰 출시</b></div>
          <p class="note push">11월 19일 하루, 전 세계 소매 판매 기준 회사 추정치예요. 원화는 11월 중순 환율(1달러 1,330원대)로 환산했어요.</p>` },
        { t: 'paper', src: 'SOURCE · Take-Two (2026.11.20 · 2013.9.18), Box Office Mojo', html: `${K('COMPARE', '비교하면')}${H('GTA 5 첫날의<br><span class="hl">4.7배</span>')}
          <div class="vb"><div><span class="an">8<small>억 달러</small></span><i style="height:18%"></i></div><div><span class="an">12<small>억 달러</small></span><i style="height:27%"></i></div><div class="hot"><span class="an">37.9<small>억 달러</small></span><i style="height:85%"></i></div></div>
          <div class="vb-x"><div>GTA 5<span>2013 · 첫날</span></div><div>어벤져스: 엔드게임<span>2019 · 개봉 첫 주말</span></div><div>GTA 6<span>2026 · 첫날</span></div></div>
          <div class="big2"><div><span class="an">4.7<small>배</small></span><p>GTA 5 첫날보다</p></div><div><span class="an">3.1<small>배</small></span><p>엔드게임 개봉 첫 주말보다</p></div></div>
          <p class="note push">GTA 5는 Take-Two 2013년 발표, 엔드게임은 전 세계 개봉 첫 주말(5일) 흥행 수입이에요. 물가 상승은 반영하지 않았어요.</p>` },
        { t: 'dark', hint: '연도를 눌러 무슨 일이 있었는지 보세요', src: 'SOURCE · Rockstar Games 공지, Take-Two', html: `${K('TIMELINE', '13년의 기록')}${H('두 번 <span class="hl">미뤄진</span> 끝에')}
          <div class="tl tight" data-mod="rv">
            <div class="rv open" role="button" tabindex="0" aria-expanded="true"><div class="d">2013.9<small>전작</small></div><div class="bd"><div class="rv-h">GTA 5 출시</div><div class="rv-b"><div><p>첫날 8억 달러. 지금까지 약 2억 3,500만 장이 팔렸어요.</p></div></div></div></div>
            <div class="rv" role="button" tabindex="0" aria-expanded="false"><div class="d">2023.12<small>공개</small></div><div class="bd"><div class="rv-h">첫 트레일러 공개</div><div class="rv-b"><div><p>영상이 먼저 유출되자 예정보다 일찍 공개했어요.</p></div></div></div></div>
            <div class="rv" role="button" tabindex="0" aria-expanded="false"><div class="d">2025.5<small>1차 연기</small></div><div class="bd"><div class="rv-h">2025년 가을 → 2026년 5월</div><div class="rv-b"><div><p>완성도를 이유로 처음 출시를 미뤘어요.</p></div></div></div></div>
            <div class="rv" role="button" tabindex="0" aria-expanded="false"><div class="d">2025.11<small>2차 연기</small></div><div class="bd"><div class="rv-h">2026년 5월 → 11월 19일</div><div class="rv-b"><div><p>반년을 더 미루며 최종 출시일을 확정했어요.</p></div></div></div></div>
            <div class="rv" role="button" tabindex="0" aria-expanded="false"><div class="d">2026.11<small>출시</small></div><div class="bd"><div class="rv-h">PS5 · Xbox Series X|S 출시</div><div class="rv-b"><div><p>첫날 37.9억 달러, 메타크리틱 99점.</p></div></div></div></div>
          </div>` },
        { t: 'paper', src: 'SOURCE · Take-Two Interactive 보도자료 (2026.11.20)', html: `${K('WHY', '왜 이렇게 팔렸나')}${H('기다린 사람이<br><span class="hl">이만큼</span> 많았다')}
          <ol class="nl">
            <li><span class="n">1</span><div><b>13년 쌓인 팬</b><p>GTA 5만 약 <strong>2억 3,500만 장</strong>, 시리즈 전체로는 약 4억 8,000만 장이 팔렸어요.</p></div></li>
            <li><span class="n">2</span><div><b>미룰수록 커진 기대</b><p>두 번 연기되는 동안 출시 전 판매만 <strong>3,250만 장</strong>(역대 최고).</p></div></li>
            <li><span class="n">3</span><div><b>역대 최고 평점</b><p>메타크리틱 <strong>99점</strong>. Take-Two는 "역대 최고 평점 게임"이라고 발표했어요.</p></div></li>
          </ol>
          <div class="qt sm push"><span>SERIES TOTAL</span><b>GTA 시리즈 누적 약 4억 8,000만 장</b><p>Take-Two 발표 기준, 출고량(sold-in)</p></div>` },
        { t: 'dark', hint: '막대를 밀어 내 출생연도를 넣어보세요', src: 'CALCULATOR · 출생연도로 센 나이 (생일 전이면 한 살 적어요)', html: `${K('MY AGE', '그때 나는')}${H('GTA 5 나왔을 때<br>나는 <span class="hl">몇 살</span>?')}
          <div data-mod="age">
            <div class="in-row"><span>출생연도</span><span class="an"><b class="a-y">1998</b><small>년생</small></span></div>
            <input class="slider" type="range" min="1975" max="2010" step="1" value="1998" aria-label="출생연도">
            <div class="cmp age">
              <div><h3>GTA 5 · 2013.9</h3><span class="big"><b class="an a-5">15</b>살</span></div>
              <div class="on"><h3>GTA 6 · 2026.11</h3><span class="big"><b class="an a-6">28</b>살</span></div>
            </div>
          </div>
          <div class="ask">${ICON.chat}<div><b>GTA 5 나왔을 때 몇 살이었나요?</b><span>그때 기억을 댓글로 남겨주세요.</span></div></div>` },
        { t: 'accent', html: SUM('GTA 6,<br>이것만 기억하세요', ['출시 첫날 37.9억 달러(약 5조 원), 엔터테인먼트 역대 최대 출시', 'GTA 5 첫날의 약 4.7배, 출시 전에만 3,250만 장', '두 번 미뤄진 끝에 13년 2개월 만에 나온 신작'], 'GTA 이야기 나올 때 꺼내보기', '같이 기다린 친구에게 보내주세요', '출처: Take-Two Interactive(2026.11.20, 회사 추정치 · 2013.9.18), Box Office Mojo. 원화는 1달러 1,330원대로 환산.') },
      ],
      caption: `출시 하루 만에 5조 원 팔린 게임 🎮

GTA 6가 11월 19일 나왔어요. GTA 5 이후 13년 2개월 만의 신작이에요.
Take-Two 발표로는 첫날 소매 판매액이 37.9억 달러(약 5조 원). 영화·음악을 통틀어 엔터테인먼트 역사상 가장 큰 출시래요.

✔️ GTA 5 첫날(8억 달러)의 약 4.7배
✔️ 출시 전에만 3,250만 장, 메타크리틱 99점
✔️ 두 번 미뤄진 13년의 타임라인

💬 GTA 5 나왔을 때 몇 살이었나요?

* 판매액은 회사 추정치(11월 19일 하루, 전 세계 소매 판매)예요.
출처: Take-Two Interactive 보도자료(2026.11.20)

#GTA6 #GTA #게임 #락스타게임즈 #게임뉴스`,
      checks: ['37.9억 달러는 Take-Two 회사 추정치예요(11월 19일 하루, 전 세계 소매 판매). 카드에 "회사 추정"으로 적었어요.', '처음 제안했던 18.4억 달러·1,900만 장은 분석 업체(센서타워) 추정치였는데, 이후 나온 회사 공식 발표로 바꿨어요.', '원화 환산은 11월 중순 환율(1달러 1,330원대) 기준이에요.', '엔드게임 비교(첫 주말 5일, 12억 달러)와 트레일러·연기 날짜는 기존 보도 기준이에요.', '표지는 Rockstar Games 공식 커버 아트예요. 저작권은 Rockstar Games에 있어요. 총기가 보이는 부분은 헤드라인 아래로 가려져요.'],
      sources: [['Take-Two · GTA VI Shatters Entertainment Box Office Records (2026.11.20)', 'https://www.take2games.com/ir/news/grand-theft-auto-vi-shatters-entertainment-box-office-records'], ['Rockstar Games · Grand Theft Auto VI', 'https://www.rockstargames.com/VI'], ['Box Office Mojo · Avengers: Endgame', 'https://www.boxofficemojo.com/title/tt4154796/']],
    },

    /* ============ 개운 소비 ============ */
    {
      id: 'luck', label: '개운 소비', tag: 'LUCKY ITEMS',
      pal: { ink: '#2B0A08', paper: '#FFF4CC', accent: '#FF5B45', on: '#FFF4E6' },
      title: '불안하면 산다, 액막이 키링이 품절인 이유',
      blurb: '액막이 북어부터 소금단지, 행운 팔찌까지. 숫자로 보는 개운 소비와 물건별 의미, 재미로 고르는 내년의 운. 7장.',
      cards: [
        { t: 'cover', chip: '개운 소비', h: '불안하면 산다,<br>액막이 키링이<br><span class="hl">품절</span>인 이유', sub: '29CM 액막이 상품 판매량, 1년 새 29배' },
        { t: 'dark', src: 'SOURCE · 한국경제 (2026.11.26, 12.1) · 29CM·카카오 수치', html: `${K('DATA', '숫자로 보면')}${H('운을 사는 사람들,<br><span class="hl">이만큼</span> 늘었다')}
          <div class="stats s4">
            <div class="stat hot"><span class="an">29</span><span class="u">배</span><p>액막이 상품 판매량<br>29CM · 1~10월, 전년 대비</p></div>
            <div class="stat hot"><span class="an">18</span><span class="u">배</span><p>소금단지 거래액<br>29CM · 같은 기간</p></div>
            <div class="stat"><span class="an">+74</span><span class="u">%</span><p>'행운' 키워드 검색량<br>29CM</p></div>
            <div class="stat"><span class="an">+37</span><span class="u">%</span><p>행운·부적 선물 규모<br>카카오톡 선물하기</p></div>
          </div>
          <div class="qt sm"><span>KEYWORD</span><b>개운(開運) 소비</b><p>운세를 점치는 대신, 좋은 운을 스스로 만든다는 뜻을 담은 물건에 돈을 쓰는 것</p></div>
          <p class="note push">카카오톡 선물하기는 2025년 3월~2026년 2월, 전년 같은 기간 대비예요.</p>` },
        { t: 'paper', src: 'SOURCE · 한국경제 (2026.11.26, 12.1)', html: `${K('HOT ITEMS', '요즘 팔리는 것')}${H('요즘 잘 팔리는<br><span class="hl">개운템</span> 5')}
          <div class="rows">
            <div class="row"><div class="k">오늘의집</div><div class="v">액막이 북어<small>검색하면 관련 상품 1,300개 넘게 나와요</small></div></div>
            <div class="row"><div class="k">29CM</div><div class="v">소금단지<small>거래액 18배 (1~10월, 전년 대비)</small></div></div>
            <div class="row"><div class="k">조폐공사</div><div class="v">돈명태 마그넷 · 돈달력<small>4차 예약도 바로 소진 · 돈달력은 작년 4,000부 하루 완판</small></div></div>
            <div class="row"><div class="k">이디야</div><div class="v">붕어빵 액막이 키링<small>사전 공개 경쟁률 약 46대 1 (2025년 말)</small></div></div>
            <div class="row"><div class="k">명품</div><div class="v">못·T자 팔찌<small>중국 SNS에서 까르띠에·티파니 팔찌에 행운 해석</small></div></div>
          </div>` },
        { t: 'dark', hint: '물건을 눌러 담긴 뜻을 보세요', src: 'SOURCE · 한국경제 (2026.11.26, 12.1) · 전해지는 의미예요, 효과 보장 없음', html: `${K('MEANING', '무슨 뜻일까')}${H('왜 하필<br><span class="hl">북어</span>일까?')}
          <div class="rvs tight" data-mod="rv">
            ${RV('북어(명태)', '개업식·고사 때 실타래를 감아 걸던 물건이에요.', true, '나쁜 기운을 막는다')}
            ${RV('소금단지', '나쁜 기운을 막고 재물을 부른다는 뜻이에요.', false, '재물운')}
            ${RV('네잎클로버', '반클리프 아펠 알함브라(1968)도 이 모양이에요.', false, '행운')}
            ${RV('뱀', '불가리 세르펜티(1948)에 담긴 상징이에요.', false, '보호와 재생')}
          </div>` },
        { t: 'paper', src: 'SOURCE · 한국경제 (2026.11.26, 12.1)', html: `${K('WHY', '왜 지금')}${H('왜 지금<br><span class="hl">운</span>을 살까')}
          <ol class="nl">
            <li><span class="n">1</span><div><b>불안을 달래는 소비</b><p>불확실한 미래에 대한 불안을 <strong>구매로 달래려는 심리</strong>라는 분석이에요.</p></div></li>
            <li><span class="n">2</span><div><b>적은 돈, 큰 위안</b><p>비교적 적은 비용으로 심리적 만족을 얻고, 선물로 마음도 전해요.</p></div></li>
            <li><span class="n">3</span><div><b>예언보다 놀이</b><p>운세박람회엔 <strong>1만 3,000명</strong>, 29CM 체험 부스엔 나흘간 1만 4,000건.</p></div></li>
          </ol>
          <div class="qt sm"><span>CNN 분석 · 중국</span><b>"장신구로 정서적 위안을"</b><p>고용 불안과 더딘 경기 회복 속 젊은 층의 선택이라는 분석이에요.</p></div>
          <p class="flag push">새로 생긴 말 · 운테리어(운+인테리어), 럭키슈머(럭키+컨슈머)</p>` },
        { t: 'dark', hint: '필요한 운을 하나 골라보세요', src: 'SOURCE · 한국경제 (2026.12.1) · 재미로 보는 해석이에요', html: `${K('PICK', '재미로 고르기')}${H('2027년, 나한테<br>필요한 <span class="hl">운</span>은?')}
          <div class="pks luck" data-mod="pick">
            <div class="pk" role="button" tabindex="0"><span class="t">재물운</span><span class="p">소금단지</span><ul><li>돈달력·돈명태도 같은 뜻</li></ul></div>
            <div class="pk" role="button" tabindex="0"><span class="t">직장운</span><span class="p">T자 팔찌</span><ul><li>중국 SNS의 티파니 해석</li></ul></div>
            <div class="pk" role="button" tabindex="0"><span class="t">나쁜 인연 끊기</span><span class="p">못 팔찌</span><ul><li>까르띠에 저스트 앵 끌루</li></ul></div>
            <div class="pk" role="button" tabindex="0"><span class="t">무탈한 한 해</span><span class="p">액막이 북어</span><ul><li>현관에 거는 장식</li></ul></div>
          </div>
          <div class="ask">${ICON.chat}<div><b>내년에 제일 필요한 운은?</b><span>댓글로 하나만 골라주세요.</span></div></div>` },
        { t: 'accent', html: SUM('개운 소비,<br>이것만 기억하세요', ['29CM 액막이 상품 판매량 29배, 소금단지 거래액 18배', '북어 장식·소금단지·돈달력·행운 팔찌까지 번진 개운 소비', '불안한 때 적은 돈으로 얻는 위안이라는 분석'], '새해 선물 고를 때 꺼내보기', '집들이·새해 선물 고민하는 친구에게 보내주세요', '출처: 한국경제(2026.11.26, 12.1). 29CM·카카오·오늘의집·한국조폐공사·이디야커피 발표 수치.') },
      ],
      caption: `불안하면 산다, 액막이 키링이 품절인 이유 🧿

가방엔 액막이 키링, 현관엔 북어 장식, 거실엔 소금단지.
좋은 운을 스스로 만든다는 '개운(開運) 소비'가 번지고 있어요.

✔️ 29CM 액막이 상품 판매량 29배, 소금단지 거래액 18배
✔️ 조폐공사 돈명태·돈달력, 이디야 붕어빵 액막이 키링까지
✔️ 북어·소금단지·네잎클로버에 담긴 뜻

💬 2027년, 가장 필요한 운은 뭐예요?

* 재미와 의미로 보는 소비예요. 효과를 보장하는 상품은 아니에요.
출처: 한국경제(2026.11.26, 12.1)

#액막이 #개운 #행운템 #새해선물 #트렌드`,
      checks: ['29배·18배·74%는 29CM, 37%는 카카오 수치를 인용한 한국경제 보도 기준이에요(원문 확인 완료).', '이디야 붕어빵 액막이 키링은 2025년 말 출시 상품이에요. 지금 판매 중인지는 확인하지 못했어요.', '북어·소금단지 등의 의미는 전해지는 이야기예요. 카드에 "효과 보장 없음"을 적었어요.', '6번 카드의 운별 추천은 재미로 묶은 거예요.'],
      sources: [['한국경제 · 사주 보고 더 불안했는데 잘됐다, 순식간에 품절 대란 (2026.12.1)', 'https://www.hankyung.com/article/2026120125761'], ['한국경제 · 돈 들어온다길래 샀어요, 요즘 2030 푹 빠진 뜻밖의 물건 (2026.11.26)', 'https://www.hankyung.com/article/202611247863i']],
    },

    /* ============ 근본이즘 · 올드 아이폰 ============ */
    {
      id: 'retro', label: '근본이즘', tag: 'OLD IPHONE',
      pal: { ink: '#161514', paper: '#F2EFEA', accent: '#FFB59E', on: '#F5F2EE' },
      title: '10년 넘은 아이폰을 왜 지금 살까',
      blurb: '아이폰 6S 중고 등록 519%, 코닥 차메라 품절. 원조를 찾는 근본이즘과 중고 6S 사기 전 체크리스트. 7장.',
      cards: [
        { t: 'cover', chip: '근본이즘', h: '10년 넘은 아이폰을<br><span class="hl">왜 지금</span> 살까?', sub: '번개장터 아이폰 6S 등록 건수 519% 증가' },
        { t: 'dark', src: 'SOURCE · 스포츠경향 (2026.2.12), 아이뉴스24 (2026.4.11)', html: `${K('DATA', '숫자로 보면')}${H('아이폰 6S,<br>중고 시장에서 <span class="hl">다시</span>')}
          <div class="stats s4">
            <div class="stat hot"><span class="an">+519</span><span class="u">%</span><p>아이폰 6S 등록 건수<br>번개장터 · 전년 대비</p></div>
            <div class="stat"><span class="an">+28</span><span class="u">%</span><p>아이폰 6S 거래량<br>번개장터 · 전년 대비</p></div>
            <div class="stat"><span class="an">2015</span><span class="u">년</span><p>아이폰 6S 출시<br>11년 전 모델</p></div>
            <div class="stat"><span class="an">~30</span><span class="u">만 원대</span><p>올드 아이폰 시세<br>10만 원 미만부터</p></div>
          </div>
          <div class="qt sm"><span>20대 직장인 · 아이뉴스24</span><b>"올드 아이폰은<br>더 따뜻한 느낌이 있어요"</b></div>
          <p class="note push">번개장터 수치는 2026년 2월, 시세는 2026년 4월 보도 기준이에요.</p>` },
        { t: 'paper', src: 'SOURCE · 스포츠경향 (2026.2.12)', html: `${K('KEYWORD', '근본이즘')}${H('옛날 감성 말고<br><span class="hl">원조</span>를 산다')}
          <div class="qt" style="margin-top:30px"><span>DEFINITION</span><b>근본이즘</b><p>빨리 바뀌는 유행에 지친 소비자가 제품의 본질과 브랜드 고유의 헤리티지에 돈을 쓰는 현상</p></div>
          <div class="rows" style="margin-top:26px">
            <div class="row"><div class="k">카메라</div><div class="v">코닥 차메라<small>80년대 일회용 카메라 감성 키링, 출시 직후 품절</small></div></div>
            <div class="row"><div class="k">라면</div><div class="v">삼양1963<small>36년 만에 우지를 다시 쓴 라면, 한 달 700만 개</small></div></div>
            <div class="row"><div class="k">키링</div><div class="v">관절인형 키링<small>100년 넘은 테디베어 방식의 인형 (오시토이)</small></div></div>
          </div>` },
        { t: 'dark', src: 'SOURCE · 아이뉴스24 (2026.4.11), 스포츠경향 (2026.2.12)', html: `${K('WHY 6S', '왜 하필')}${H('왜 하필<br><span class="hl">6S</span>일까')}
          <ol class="nl">
            <li><span class="n">1</span><div><b>AI 보정이 덜한 사진</b><p>저채도 색감과 노이즈가 필름 같다는 평가</p></div></li>
            <li><span class="n">2</span><div><b>1200만 화소, 렌즈 하나</b><p>6S·SE 1세대 모두 조리개 f/2.2 단일 카메라</p></div></li>
            <li><span class="n">3</span><div><b>10만 원 미만부터</b><p>상태 따라 30만 원대까지, 일본에서 사 오기도</p></div></li>
            <li><span class="n">4</span><div><b>찍고 바로 에어드롭</b><p>메인 폰은 따로, 사진용 세컨폰으로 투트랙</p></div></li>
          </ol>
          <div class="ask">${ICON.chat}<div><b>여러분의 첫 아이폰은 뭐였나요?</b><span>댓글로 모델명을 남겨주세요.</span></div></div>` },
        { t: 'paper', hint: '가운데 막대를 밀어 비교해보세요', src: 'PHOTO · Joseph Gonzalez (Unsplash) / Wikimedia Commons, CC0 · 필터 연출', html: `${K('LOOK', '어떤 느낌이길래')}${H('선명함 대신<br><span class="hl">물 빠진</span> 색감')}
          <div data-mod="wipe">
            <div class="wipe ph"><img class="base" src="photos/waffle/cover.jpg" alt="카페 테이블 위 와플과 커피"><div class="top-l"><img src="photos/waffle/cover.jpg" alt=""><svg class="grain" viewBox="0 0 300 300" preserveAspectRatio="none" aria-hidden="true"><filter id="grn"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="300" height="300" filter="url(#grn)"/></svg></div><div class="div"></div><span class="lab l">요즘 폰</span><span class="lab r">올드 아이폰 느낌</span></div>
            <input class="slider vo" type="range" min="0" max="100" value="50" aria-label="비교 위치">
          </div>
          <p class="note push">아이폰 6S로 찍은 사진이 아니에요. 기사 속 특징(저채도·빛 번짐·노이즈)을 필터로 흉내 낸 예시예요.</p>` },
        { t: 'dark', hint: '확인한 항목을 눌러 지워보세요. 이 기기에 저장돼요', src: 'SOURCE · iPhone 6S 지원 iOS 버전 (Wikipedia) · 에디터 정리', html: `${K('CHECKLIST', '사기 전에', '눌러서 체크')}${H('중고 6S 사기 전<br><span class="hl">6가지</span> 체크')}
          <div class="cks two big" data-mod="check">
            ${['배터리 성능<small>설정 → 배터리 → 성능 상태</small>', '활성화 잠금 해제<small>이전 주인 Apple ID 로그아웃</small>', 'iOS 15까지만 지원<small>최신 앱은 안 깔릴 수 있어요</small>', '렌즈 흠집·먼지<small>사진용이면 가장 중요</small>', '저장 용량<small>16GB 모델은 금방 차요</small>', '이어폰 단자<small>6S·SE 1세대는 3.5mm 단자</small>'].map((t) => `<div class="ck" role="button" tabindex="0"><i></i><span>${t}</span></div>`).join('')}
          </div>
          <p class="note push">유심 없이 와이파이로만 써도 사진 찍고 에어드롭으로 옮기는 데는 문제없어요.</p>` },
        { t: 'accent', html: SUM('근본이즘,<br>이것만 기억하세요', ['번개장터 아이폰 6S 등록 519%↑, 거래량 28%↑', 'AI 보정 없는 색감을 찾아 올드 아이폰을 사진용 세컨폰으로', '사기 전 배터리·활성화 잠금·iOS 지원 범위부터 확인'], '중고 아이폰 살 때 꺼내보기', '서랍 속 옛날 폰 있는 친구에게 보내주세요', '출처: 스포츠경향(2026.2.12), 아이뉴스24(2026.4.11). 시세는 상태·시기에 따라 달라요.') },
      ],
      caption: `10년 넘은 아이폰을 왜 지금 살까? 📱

중고거래 플랫폼 번개장터에서 아이폰 6S 등록 건수가 전년보다 519% 늘었대요.
코닥 초소형 카메라 '차메라'는 출시 직후 품절됐고요.
빠르게 바뀌는 유행에 지쳐 '원조'를 찾는 소비, 근본이즘이에요.

✔️ 올드 아이폰 시세: 10만 원 미만~30만 원대
✔️ 왜 하필 6S? AI 보정 덜한 색감과 노이즈
✔️ 중고 6S 사기 전 6가지 체크리스트

💬 여러분의 첫 아이폰은 뭐였나요?

출처: 스포츠경향(2026.2.12), 아이뉴스24(2026.4.11)

#아이폰6s #올드아이폰 #근본이즘 #레트로 #세컨폰`,
      checks: ['519%·28%는 2026년 2월 보도(번개장터 수치)예요. 최신 수치가 아니라는 점을 카드에 적었어요.', '시세(10만 원 미만~30만 원대)는 2026년 4월 보도 기준이에요.', '5번 카드 비교 사진은 실제 아이폰 6S 사진이 아니라 필터 연출이라고 카드에 적었어요.', '표지는 아이폰 6S Plus 사진(CC BY 2.0)이에요. 아랫부분은 배경을 늘려 채웠어요.'],
      sources: [['스포츠경향 · 돌고 돌아 클래식, 2026년 MZ 소비 키워드 근본이즘 (2026.2.12)', 'https://sports.khan.co.kr/article/202602121512003/'], ['아이뉴스24(다음) · 10년 전 아이폰 다시 사는 2030 (2026.4.11)', 'https://v.daum.net/v/20260411074403864'], ['Wikipedia · iPhone 6S (지원 iOS 버전)', 'https://en.wikipedia.org/wiki/IPhone_6S'], ['비교 사진 · Fruit waffles and coffee (Unsplash), CC0', 'https://commons.wikimedia.org/wiki/File:Fruit_waffles_and_coffee_(Unsplash).jpg']],
    },

    /* ============ 2027 연차 설계도 ============ */
    {
      id: 'leave', label: '2027 연차', tag: 'HOLIDAY PLAN',
      pal: { ink: '#0F2342', paper: '#F2F5FA', accent: '#FFD23F', on: '#F2F5FA' },
      title: '연차 2일로 9일 쉬는 법, 2027 연차 설계도',
      blurb: '2027년 공휴일 전체, 연차 1일당 쉬는 날 순위, 내 연차로 짜보는 연휴 플래너. 7장.',
      cards: [
        { t: 'cover', chip: '2027 달력', h: '연차 2일로<br><span class="hl">9일</span> 쉬는 법', sub: '2027년 공휴일과 연차 효율 순위' },
        { t: 'dark', src: 'SOURCE · 우주항공청 2027 월력요항 (2026.6.29 발표), 위키트리 (2026.7.5)', html: `${K('2027', '숫자로 보면')}${H('2027년 쉬는 날,<br><span class="hl">숫자 4개</span>')}
          <div class="stats s4">
            <div class="stat hot"><span class="an">119</span><span class="u">일</span><p>주 5일 직장인이 쉬는 날<br>2026년보다 하루 적어요</p></div>
            <div class="stat"><span class="an">10</span><span class="u">번</span><p>3일 이상 이어지는 연휴</p></div>
            <div class="stat"><span class="an">7</span><span class="u">일</span><p>대체공휴일</p></div>
            <div class="stat"><span class="an">2</span><span class="u">개</span><p>새로 관공서 공휴일이 된 날<br>노동절 · 제헌절</p></div>
          </div>
          <div class="qt sm"><span>왜 하루 줄었나</span><b>설 연휴 첫날·노동절·제헌절·<br>한글날·성탄절이 토요일</b></div>` },
        { t: 'paper', src: 'SOURCE · 우주항공청 2027 월력요항, 위키트리 (2026.7.5) · 요일은 달력 기준', html: `${K('CALENDAR', '2027 공휴일 전체')}${H('저장해둘<br><span class="hl">2027 공휴일</span>')}
          <div class="hol">
            <div><span class="an">1.1</span><b>신정<small>금요일</small></b></div>
            <div><span class="an">2.6–9</span><b>설 연휴<small>설날 2.7(일) → 대체 2.9(화)</small></b></div>
            <div><span class="an">3.1</span><b>삼일절<small>월요일</small></b></div>
            <div class="new"><span class="an">5.1</span><b>노동절<small>토요일 → 대체 5.3(월)</small></b></div>
            <div><span class="an">5.5</span><b>어린이날<small>수요일</small></b></div>
            <div><span class="an">5.13</span><b>부처님오신날<small>목요일</small></b></div>
            <div><span class="an">6.6</span><b>현충일<small>일요일 · 대체 없음</small></b></div>
            <div class="new"><span class="an">7.17</span><b>제헌절<small>토요일 → 대체 7.19(월)</small></b></div>
            <div><span class="an">8.15</span><b>광복절<small>일요일 → 대체 8.16(월)</small></b></div>
            <div><span class="an">9.14–16</span><b>추석 연휴<small>화~목요일</small></b></div>
            <div><span class="an">10.3</span><b>개천절<small>일요일 → 대체 10.4(월)</small></b></div>
            <div><span class="an">10.9</span><b>한글날<small>토요일 → 대체 10.11(월)</small></b></div>
            <div><span class="an">12.25</span><b>성탄절<small>토요일 → 대체 12.27(월)</small></b></div>
            <div class="new"><span class="an">NEW</span><b>새 공휴일<small>노란 칸 · 노동절·제헌절</small></b></div>
          </div>` },
        { t: 'dark', src: 'CALCULATION · 2027 월력요항 기준 에디터 계산 (주 5일, 토·일 휴무)', html: `${K('RANKING', '연차 효율')}${H('연차 1일로<br><span class="hl">며칠</span> 쉴까')}
          <div class="tb loose">
            <div class="tb-r hot"><b>설 연휴<small>연차 1일(2.10) → 2.6~2.10</small></b><div class="tb-t"><i style="width:100%"></i><span>5.0<small>일</small></span></div></div>
            <div class="tb-r hot"><b>노동절~어린이날<small>연차 1일(5.4) → 5.1~5.5</small></b><div class="tb-t"><i style="width:100%"></i><span>5.0<small>일</small></span></div></div>
            <div class="tb-r hot"><b>추석<small>연차 2일(9.13·9.17) → 9.11~9.19</small></b><div class="tb-t"><i style="width:90%"></i><span>4.5<small>일</small></span></div></div>
            <div class="tb-r"><b>부처님오신날<small>연차 1일(5.14) → 5.13~5.16</small></b><div class="tb-t"><i style="width:80%"></i><span>4.0<small>일</small></span></div></div>
            <div class="tb-r"><b>개천절~한글날<small>연차 4일 → 10.2~10.11</small></b><div class="tb-t"><i style="width:50%"></i><span>2.5<small>일</small></span></div></div>
            <div class="tb-r"><b>성탄절~신정<small>연차 4일 → 12.25~1.2</small></b><div class="tb-t"><i style="width:45%"></i><span>2.3<small>일</small></span></div></div>
          </div>
          <p class="note push">연차 1일당 쉬는 날이에요. 제헌절(7.20)·광복절(8.17)도 연차 1일이면 4일 연휴예요.</p>` },
        { t: 'paper', hint: '쓰고 싶은 연휴를 눌러 연차를 계산해보세요', src: 'PLANNER · 2027 월력요항 기준 에디터 계산', html: `${K('PLANNER', '내 연휴 짜기', '눌러서 선택')}${H('내 연차로<br><span class="hl">며칠</span> 쉴 수 있나')}
          <div data-mod="leave">
            <div class="plans">
              ${[['설 연휴', '2.6~2.10', 1, 5, 1], ['노동절~어린이날', '5.1~5.5', 1, 5, 1], ['부처님오신날', '5.13~5.16', 1, 4], ['제헌절', '7.17~7.20', 1, 4], ['광복절', '8.14~8.17', 1, 4], ['추석', '9.11~9.19', 2, 9, 1], ['개천절~한글날', '10.2~10.11', 4, 10], ['성탄절~신정', '12.25~1.2', 4, 9]].map(([n, d, l, o, on]) => `<div class="plan${on ? ' on' : ''}" role="button" tabindex="0" aria-pressed="${on ? 'true' : 'false'}" data-l="${l}" data-d="${o}"><b>${n}</b><span>${d}</span><em>연차 ${l} → ${o}일</em></div>`).join('')}
            </div>
            <div class="pl-read"><span class="an"><b class="pl-l">4</b><small>일 써서</small></span><span class="an"><b class="pl-d">19</b><small>일 쉼</small></span><p><span>선택한 연휴 합계</span><b class="pl-x">연차 1일당 4.8일 쉬어요</b></p></div>
          </div>` },
        { t: 'dark', src: 'SOURCE · 위키트리 (2026.7.5), 근로기준법 (5인 이상 사업장 공휴일 유급휴일)', html: `${K('CHECK', '알아둘 것')}${H('달력만 보면<br><span class="hl">놓치는</span> 것')}
          <ol class="nl">
            <li><span class="n">1</span><div><b>노동절·제헌절도 대체공휴일</b><p>관공서 공휴일이 되면서 토요일과 겹쳐도 <strong>월요일에 쉬어요</strong>(5.3, 7.19).</p></div></li>
            <li><span class="n">2</span><div><b>현충일은 대체 없음</b><p>6.6이 일요일이지만 <strong>대체공휴일 대상이 아니에요</strong>.</p></div></li>
            <li><span class="n">3</span><div><b>5인 미만 사업장은 달라요</b><p>공휴일 유급휴일은 5인 이상 사업장 기준이에요. 회사 규정을 확인하세요.</p></div></li>
          </ol>
          <div class="ask">${ICON.chat}<div><b>2027년, 가장 기대되는 연휴는?</b><span>추석 9일? 10월 10일? 댓글로 알려주세요.</span></div></div>` },
        { t: 'accent', html: SUM('2027 연차,<br>이것만 기억하세요', ['직장인 쉬는 날 119일, 3일 이상 연휴 10번', '효율 1위는 설(2.10)·노동절~어린이날(5.4), 연차 1일로 5일', '추석은 연차 2일(9.13·9.17)이면 9일 연휴'], '연차 신청할 때 꺼내보기', '같은 팀 동료에게 보내주세요', '출처: 우주항공청 2027 월력요항(2026.6.29), 위키트리(2026.7.5). 연차 효율은 주 5일 기준 에디터 계산이에요.') },
      ],
      caption: `연차 2일로 9일 쉬는 법, 2027 연차 설계도 🗓️

2027년 공휴일이 나왔어요. 주 5일 직장인 기준 쉬는 날은 119일, 3일 이상 연휴는 10번이에요.
노동절·제헌절이 관공서 공휴일이 되면서 대체공휴일도 생겼고요.

✔️ 2027 공휴일·대체공휴일 한 장 정리
✔️ 연차 1일당 쉬는 날 순위 (1위는 연차 1일로 5일)
✔️ 추석은 연차 2일(9.13·9.17)이면 9일 연휴
✔️ 내 연차로 연휴 짜보는 플래너

📌 연차 신청할 때 다시 보려면 저장해두세요.
같은 팀 동료에게 보내면 연차 겹치기 전에 정할 수 있어요.

* 5인 미만 사업장은 공휴일 유급휴일 적용이 달라요. 회사 규정을 확인하세요.
출처: 우주항공청 2027 월력요항(2026.6.29), 위키트리(2026.7.5)

#2027공휴일 #황금연휴 #연차 #직장인 #2027달력`,
      checks: ['공휴일·대체공휴일 날짜는 월력요항을 정리한 기사(위키트리 2026.7.5) 기준이에요. 부처님오신날 5.13은 음력 계산 사이트로 확인했어요.', '연차 효율 순위와 플래너는 주 5일(토·일 휴무) 기준 에디터 계산이에요.', '임시공휴일은 아직 없어요. 지정되면 카드를 다시 뽑아야 해요.', '노동절·제헌절이 관공서 공휴일이 된 시점은 기사에 "올해부터"로만 나와 카드엔 연도를 적지 않았어요.'],
      sources: [['위키트리 · 황금연휴만 무려 10번, 2027년 달력 (2026.7.5)', 'https://www.wikitree.co.kr/articles/1143707'], ['파이낸셜뉴스 · 2027 월력요항 (2026.6.30)', 'https://www.fnnews.com/news/202606300006323866'], ['달력 · 2027년 부처님오신날 (음력 4월 8일)', 'https://dallyeok.com/holiday/buddha/2027/']],
    },

    /* ============ 최저시급 환산 ============ */
    {
      id: 'wage', label: '시급 환산', tag: 'MIN WAGE',
      pal: { ink: '#0E1328', paper: '#EEF1FA', accent: '#6E97FF', on: '#EEF1FA' },
      title: '시급 1만 700원, 김밥 한 줄은 22분',
      blurb: '2027년 최저시급으로 환산한 서울 점심값과 연말 물가. 내 시급을 넣어보는 계산기까지. 6장.',
      cards: [
        { t: 'cover', chip: '2027 최저임금', h: '시급 1만 700원,<br>김밥 한 줄은 <span class="hl">22분</span>', sub: '내년 최저시급으로 환산한 서울 점심값' },
        { t: 'dark', src: 'SOURCE · 최저임금위원회 의결(2026.7.14), 고용노동부 고시, 위키트리 (2026.11.17)', html: `${K('2027', '내년 최저임금')}${H('내년 최저시급,<br><span class="hl">1분에 178원</span>')}
          <div class="stats s4">
            <div class="stat hot"><span class="an">10,700</span><span class="u">원</span><p>2027년 시급<br>올해보다 380원(3.7%) ↑</p></div>
            <div class="stat"><span class="an">223.6</span><span class="u">만 원</span><p>월 환산액<br>주 40시간 · 월 209시간</p></div>
            <div class="stat"><span class="an">178</span><span class="u">원</span><p>1분에 버는 돈</p></div>
            <div class="stat"><span class="an">1.1</span><span class="u">부터</span><p>2027년 1월 1일 적용</p></div>
          </div>
          <div class="qt sm"><span>환산하면</span><b>최저 월급으로 서울 김밥 570줄</b><p>2,236,300원 ÷ 3,923원 (2026년 9월 서울 평균)</p></div>` },
        { t: 'paper', src: 'SOURCE · 한국소비자원 참가격 서울 평균 (2026.9) via 위키트리·뉴시스 · 시급 10,700원 기준 계산', html: `${K('LUNCH', '점심 한 끼')}${H('서울 점심,<br>몇 분 <span class="hl">일한 값</span>일까')}
          <div class="tb">
            <div class="tb-r hot"><b>김밥<small>3,923원</small></b><div class="tb-t"><i style="width:18%"></i><span>22<small>분</small></span></div></div>
            <div class="tb-r"><b>자장면<small>7,808원</small></b><div class="tb-t"><i style="width:37%"></i><span>44<small>분</small></span></div></div>
            <div class="tb-r"><b>김치찌개 백반<small>8,846원</small></b><div class="tb-t"><i style="width:42%"></i><span>50<small>분</small></span></div></div>
            <div class="tb-r"><b>칼국수<small>10,038원</small></b><div class="tb-t"><i style="width:47%"></i><span>56<small>분</small></span></div></div>
            <div class="tb-r"><b>비빔밥<small>12,000원</small></b><div class="tb-t"><i style="width:56%"></i><span>1<small>시간</small> 7<small>분</small></span></div></div>
            <div class="tb-r"><b>삼겹살 200g<small>21,321원</small></b><div class="tb-t"><i style="width:100%"></i><span>2<small>시간</small></span></div></div>
          </div>
          <p class="note push">2026년 9월 서울 평균 가격을 2027년 최저시급(1만 700원)으로 나눈 값이에요.</p>` },
        { t: 'dark', hint: '막대를 밀거나 버튼을 눌러 시급을 바꿔보세요', src: 'CALCULATOR · 가격: 참가격(2026.9), 세계일보·ZDNet(2026.11), 이디야(2025.12), 2025 보도', html: `${K('CALCULATOR', '내 시급으로')}${H('내 시급이면<br><span class="hl">몇 분</span> 일해야 할까')}
          <div data-mod="wage">
            <div class="in-row"><span>내 시급</span><span class="an"><b class="w-in">10,700</b><small>원</small></span></div>
            <input class="slider" type="range" min="10000" max="30000" step="10" value="10700" aria-label="시급 (원)">
            <div class="presets"><button data-w="10320">2026 최저 10,320</button><button class="on" data-w="10700">2027 최저 10,700</button><button data-w="15000">15,000</button><button data-w="20000">20,000</button></div>
            <div class="wl">
              ${[['붕어빵 1개', 1000, '1,000원'], ['서울 김밥', 3923, '3,923원'], ['액막이 키링', 5900, '이디야 5,900원'], ['자장면', 7808, '7,808원'], ['김치찌개 백반', 8846, '8,846원'], ['비빔밥', 12000, '12,000원'], ['삼겹살 200g', 21321, '21,321원'], ['크리스마스 케이크', 23900, '배라 예약가 23,900원']].map(([n, p, s]) => `<div data-p="${p}"><b>${n}<small>${s}</small></b><span></span></div>`).join('')}
            </div>
          </div>` },
        { t: 'paper', src: 'SOURCE · 뉴시스·파이낸셜뉴스 (2026.10.19, 참가격 서울), 최저임금위원회', html: `${K('INSIGHT', '1년 사이')}${H('김밥은 <span class="hl">8.3%</span>,<br>시급은 2.9%')}
          <div class="big2"><div><span class="an">+8.3%</span><p>서울 김밥 평균<br>2025.9 3,623원 → 2026.9 3,923원</p></div><div><span class="an">+2.9%</span><p>2026년 최저시급<br>10,030원 → 10,320원</p></div></div>
          <div class="rows">
            <div class="row"><div class="k">2025.9</div><div class="v">김밥 한 줄 = 21.7분<small>당시 최저시급 10,030원</small></div></div>
            <div class="row"><div class="k">2026.9</div><div class="v">김밥 한 줄 = 22.8분<small>올해 최저시급 10,320원</small></div></div>
            <div class="row"><div class="k">2027</div><div class="v">22.0분, 김밥값이 그대로라면<small>내년 최저시급 10,700원</small></div></div>
          </div>
          <div class="ask">${ICON.chat}<div><b>우리 동네 김밥은 얼마예요?</b><span>댓글로 동네와 가격을 남겨주세요.</span></div></div>` },
        { t: 'accent', html: SUM('최저시급 환산,<br>이것만 기억하세요', ['2027년 최저시급 1만 700원, 1분에 178원', '서울 김밥 22분, 비빔밥 1시간 7분, 삼겹살 200g 2시간', '1년 새 김밥은 8.3%, 올해 시급은 2.9% 올랐다'], '장 보러 가기 전에 꺼내보기', '첫 알바 시작하는 친구에게 보내주세요', '출처: 최저임금위원회(2026.7.14), 위키트리(2026.11.17), 뉴시스(2026.10.19), 한국소비자원 참가격(서울, 2026.9).') },
      ],
      caption: `시급 1만 700원, 김밥 한 줄은 22분 🍙

2027년 최저시급이 1만 700원으로 정해졌어요. 1분에 178원이에요.
이걸로 서울 점심값을 시간으로 바꿔봤어요.

✔️ 김밥 22분 · 자장면 44분 · 비빔밥 1시간 7분
✔️ 최저 월급(223만 6,300원)이면 서울 김밥 570줄
✔️ 1년 새 김밥은 8.3%, 올해 최저시급은 2.9% 올랐어요
✔️ 내 시급을 넣어보는 계산기

💬 우리 동네 김밥은 얼마예요?

출처: 최저임금위원회(2026.7.14), 한국소비자원 참가격 서울 평균(2026.9, 뉴시스·위키트리 보도)

#최저임금 #최저시급 #물가 #김밥 #2027최저임금`,
      checks: ['메뉴 가격은 한국소비자원 참가격 서울 평균(2026년 9월)을 보도한 기사 기준이에요. 10월 이후 값은 확인하지 못했어요.', '분 단위는 반올림했어요(김밥 3,923 ÷ 10,700 × 60 = 22.0분).', '계산기의 붕어빵(1,000원)은 2025년 보도, 케이크는 2026년 11월 예약가, 키링은 2025년 12월 판매가예요.', '김밥 +8.3%는 2025.9 → 2026.9 서울 평균, 최저시급 +2.9%는 2025 → 2026년이에요.'],
      sources: [['위키트리 · 2027년 최저임금 시급 1만 700원, 월급 223만 원대 (2026.11.17)', 'https://www.wikitree.co.kr/articles/1175291'], ['다음(뉴스1 등) · 2027년 최저임금 1만700원 확정', 'https://v.daum.net/v/20260715085108633'], ['파이낸셜뉴스(뉴시스) · 서울 비빔밥 1.2만원·김밥 4000원 목전 (2026.10.19)', 'https://www.fnnews.com/news/202610191207019169'], ['위키트리 · 올해 외식비 가장 많이 오른 음식 (2026.11.11)', 'https://www.wikitree.co.kr/articles/1173669']],
    },

    /* ============ 해외여행 입국 비용 ============ */
    {
      id: 'travel', label: '여행 입국비', tag: 'TRAVEL FEES',
      pal: { ink: '#0F2A2C', paper: '#F1F7F6', accent: '#FFB648', on: '#F1F7F6' },
      title: '항공권 말고 이 돈도 든다, 2027 여행 입국비',
      blurb: '일본 출국세 3배, 미국 ESTA 2배, 영국 ETA, 유럽 ETIAS, 발리·교토 관광세까지. 출국 전 체크리스트. 6장.',
      cards: [
        { t: 'cover', chip: '해외여행 전 필수', h: '항공권 말고<br><span class="hl">이 돈</span>도 든다', sub: '일본 출국세 3배, 미국 ESTA 2배… 나라별 입국 비용' },
        { t: 'dark', src: 'SOURCE · 일본 국토교통성·JNTO, 미국 CBP, GOV.UK, EU 집행위원회, 발리주, 교토시', html: `${K('FEES', '나라별 정리')}${H('나라별<br><span class="hl">입국 비용</span>')}
          <div class="rows">
            <div class="row"><div class="k">일본</div><div class="v">출국세 1,000 → 3,000엔<small>2026.7.1 출국분부터 · 항공권에 포함 · 2세 미만 면제</small></div></div>
            <div class="row"><div class="k">미국</div><div class="v">ESTA 21 → 40달러<small>2025.9.30부터</small></div></div>
            <div class="row"><div class="k">영국</div><div class="v">ETA 16 → 20파운드<small>2026.4.8부터</small></div></div>
            <div class="row"><div class="k">유럽</div><div class="v">ETIAS 20유로, 시행일 미정<small>2026년 4분기 목표였다가 연기 · 3년 유효</small></div></div>
            <div class="row"><div class="k">발리</div><div class="v">관광세 15만 루피아<small>2024.2.14부터 · 외국인 1회</small></div></div>
          </div>` },
        { t: 'paper', src: 'SOURCE · 교토시 공식 관광 사이트 kyoto.travel (2026.3.1 시행)', html: `${K('KYOTO', '교토 숙박세')}${H('교토는 1박에<br>최대 <span class="hl">1만 엔</span>')}
          <div class="tb">
            <div class="tb-r"><b>6,000엔 미만<small>1인 1박 요금</small></b><div class="tb-t"><i style="width:4%"></i><span>200<small>엔</small></span></div></div>
            <div class="tb-r"><b>6,000~2만 엔</b><div class="tb-t"><i style="width:6%"></i><span>400<small>엔</small></span></div></div>
            <div class="tb-r"><b>2만~5만 엔</b><div class="tb-t"><i style="width:12%"></i><span>1,000<small>엔</small></span></div></div>
            <div class="tb-r"><b>5만~10만 엔</b><div class="tb-t"><i style="width:40%"></i><span>4,000<small>엔</small></span></div></div>
            <div class="tb-r hot"><b>10만 엔 이상</b><div class="tb-t"><i style="width:82%"></i><span>10,000<small>엔</small></span></div></div>
          </div>
          <p class="note push">객실이 아니라 <b>1인 1박</b> 기준이고, 호텔·료칸·게스트하우스 모두 내요. 2018년 도입 후 첫 인상이에요(이전 최고 1,000엔).</p>` },
        { t: 'dark', hint: '준비한 항목을 눌러 지워보세요. 이 기기에 저장돼요', src: 'SOURCE · 미국 CBP, GOV.UK, EU 집행위원회, Love Bali (발리주 공식)', html: `${K('CHECKLIST', '출국 전에', '눌러서 체크')}${H('출국 전<br><span class="hl">6가지</span> 체크')}
          <div class="cks two big" data-mod="check">
            ${['ESTA는 72시간 전<small>미국 · 40달러</small>', '영국 ETA 미리<small>보통 3영업일 안에 결과</small>', 'ETIAS 시행일 확인<small>시행 전엔 필요 없어요</small>', '발리 관광세 사전 납부<small>공식 Love Bali에서</small>', '교토 숙박세 예산<small>숙소 요금과 별도일 수 있어요</small>', '대행 사이트 주의<small>공식 사이트만 이용</small>'].map((t) => `<div class="ck" role="button" tabindex="0"><i></i><span>${t}</span></div>`).join('')}
          </div>
          <p class="note push">ESTA·ETA를 대신 신청해준다는 사이트는 공식 수수료보다 훨씬 비쌀 수 있어요.</p>` },
        { t: 'paper', src: 'SOURCE · 일본 국토교통성, 교토시, 발리주 (2026)', html: `${K('WHY', '왜 다들 올릴까')}${H('관광객이 늘수록<br><span class="hl">여행세</span>도 는다')}
          <ol class="nl">
            <li><span class="n">1</span><div><b>일본: 과잉관광 대응</b><p>늘어난 세수는 <strong>오버투어리즘 대응</strong>에 써요. 2026회계연도 약 1,300억 엔 예상.</p></div></li>
            <li><span class="n">2</span><div><b>교토: 8년 만의 첫 인상</b><p>최고 세율이 <strong>1,000엔 → 10,000엔</strong>으로 올랐어요.</p></div></li>
            <li><span class="n">3</span><div><b>발리: 낸 사람은 3명 중 1명</b><p>2025년 외국인 관광객 700만 명 중 <strong>240만 명</strong>만 냈다고 발표했어요.</p></div></li>
          </ol>
          <div class="ask">${ICON.chat}<div><b>2027년 첫 해외여행, 어디로 가요?</b><span>댓글로 여행지를 남겨주세요.</span></div></div>` },
        { t: 'accent', html: SUM('여행 입국비,<br>이것만 기억하세요', ['일본 출국세 3,000엔, 미국 ESTA 40달러, 영국 ETA 20파운드', '유럽 ETIAS(20유로)는 아직 시행일 미정', '교토 숙박세는 1인 1박 최대 1만 엔, 발리는 15만 루피아'], '여행 예약할 때 꺼내보기', '같이 여행 가는 사람에게 보내주세요', '출처: 일본 국토교통성·JNTO, 미국 CBP, GOV.UK, EU 집행위원회, 교토시, 발리주. 출국 전 각 공식 사이트에서 최종 확인하세요.') },
      ],
      caption: `항공권 말고 이 돈도 든다, 2027 여행 입국비 ✈️

해외여행 비용, 항공권·숙소만 보면 안 돼요. 나라마다 입국·출국 때 내는 돈이 올랐어요.

✔️ 일본 출국세 1,000 → 3,000엔 (2026.7.1부터, 항공권에 포함)
✔️ 미국 ESTA 21 → 40달러, 영국 ETA 16 → 20파운드
✔️ 유럽 ETIAS 20유로는 아직 시행일 미정
✔️ 교토 숙박세 1인 1박 최대 1만 엔, 발리 관광세 15만 루피아
✔️ 출국 전 체크리스트 6가지

📌 여행 예약할 때 다시 보려면 저장해두세요.
같이 가는 사람에게 보내두면 예산 짤 때 편해요.

* 출국 전 각 나라 공식 사이트에서 최종 확인하세요. 대행 사이트는 수수료가 더 비쌀 수 있어요.
출처: 일본 국토교통성·JNTO, 미국 CBP, GOV.UK, EU 집행위원회, 교토시, 발리주

#해외여행 #일본여행 #출국세 #ESTA #여행꿀팁`,
      checks: ['ETIAS는 2026년 12월 현재 시행일 미정이에요(EU 연기 발표). 시행되면 카드를 바꿔야 해요.', '미국 ESTA는 2026년 10월부터 40.62달러로 물가 조정됐다는 보도가 한 곳 있어 확인이 필요해요. 카드엔 공식 발표된 40달러를 적었어요.', '일본 출국세는 2026.6.30까지 발권한 항공권엔 1,000엔 경과조치가 있어요.', '발리 납부 인원(700만 명 중 240만 명)은 발리주 발표를 인용한 자료 기준이에요.'],
      sources: [['JNTO · 2026년 7월 1일부터 국제관광여객세 인상 안내', 'https://www.japan.travel/ko/kr/topic/2026nyeon-7weol-1ilbuteo-jeogyongdoeneun-gugjegwangwangyeogaegse-insang-annae/'], ['일본 국토교통성 관광청 · 국제관광여객세 안내 (PDF)', 'https://www.mlit.go.jp/kankocho/content/001997103.pdf'], ['Business Travel News Europe · US confirms ESTA fee increase from 30 September', 'https://www.businesstravelnewseurope.com/Management/US-confirms-increase-in-ESTA-fee-from-30-September'], ['GOV.UK · Apply for an electronic travel authorisation (ETA)', 'https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta'], ['EU 집행위원회 · ETIAS will cost EUR 20', 'https://home-affairs.ec.europa.eu/news/european-travel-authorisation-etias-will-cost-eur-20-2025-07-17_en'], ['Which? · European visa waiver no longer confirmed for 2026', 'https://www.which.co.uk/news/article/etias-visa-waiver-europe-aUyAH7U3Hd2p'], ['교토시 공식 관광 · 숙박세 변경 안내', 'https://kyoto.travel/ko/news/tax-change'], ['Love Bali · 발리주 관광세 FAQ', 'https://lovebali.baliprov.go.id/faq']],
    },

    /* ============ 새해 습관 66일 ============ */
    {
      id: 'habit', label: '새해 습관', tag: 'NEW YEAR',
      pal: { ink: '#1B1530', paper: '#F4F1FB', accent: '#C3A6FF', on: '#F4F1FB' },
      title: '습관이 되려면 21일 말고 66일',
      blurb: '"21일이면 습관" 말의 진짜 출처, 실험에서 나온 66일, 새해 목표를 지키는 법과 66일 트래커. 6장.',
      cards: [
        { t: 'cover', chip: '새해 목표', h: '습관이 되려면<br>21일 말고 <span class="hl">66일</span>', sub: '새해 목표가 몸에 붙기까지 실제로 걸린 시간' },
        { t: 'dark', src: 'SOURCE · UCL 보도자료 (2009), Scientific American, James Clear', html: `${K('MYTH', '21일의 출처')}${H('"21일이면 습관",<br><span class="hl">연구가 아니었다</span>')}
          <div class="cmp">
            <div><h3>21일</h3><div class="big">한 의사의 관찰</div><p>1960년대 성형외과 의사 맥스웰 몰츠가 "환자가 새 얼굴에 익숙해지는 데 최소 21일"이라고 쓴 데서 퍼졌어요.</p></div>
            <div class="on"><h3>66일</h3><div class="big">실험 결과</div><p>영국 UCL 연구팀이 96명을 12주 동안 관찰해서 나온 평균이에요.</p></div>
          </div>
          <p class="note push">'최소 21일'이 어느새 '21일이면 된다'로 바뀌어 알려졌어요.</p>` },
        { t: 'paper', src: 'SOURCE · Lally 외 (European Journal of Social Psychology, 2010), UCL 보도자료', html: `${K('STUDY', '실험 결과')}${H('96명에게<br><span class="hl">12주</span> 동안 시켜보니')}
          <div class="stats s4">
            <div class="stat hot"><span class="an">66</span><span class="u">일</span><p>행동이 자동으로 나오기까지<br>걸린 평균</p></div>
            <div class="stat"><span class="an">18</span><span class="u">일</span><p>가장 빨랐던 사람</p></div>
            <div class="stat"><span class="an">254</span><span class="u">일</span><p>가장 느린 사람 (추정치)</p></div>
            <div class="stat"><span class="an">1</span><span class="u">일</span><p>하루 빠져도<br>결과에 큰 차이 없음</p></div>
          </div>
          <p class="note push">참가자들은 '점심에 물 한 병', '저녁 전 15분 달리기'처럼 매일 같은 상황에서 행동 하나를 반복했어요.</p>` },
        { t: 'dark', src: 'SOURCE · UCL (2009), Strava 연례 분석 (\'Quitter\'s Day\')', html: `${K('HOW', '실험에서 나온 팁')}${H('작심삼일을<br><span class="hl">넘기는</span> 법')}
          <ol class="nl">
            <li><span class="n">1</span><div><b>같은 시간, 같은 상황</b><p>'아침 먹고 나서'처럼 <strong>신호</strong>를 정해두면 자동으로 나와요.</p></div></li>
            <li><span class="n">2</span><div><b>하루 빠져도 그냥 이어가기</b><p>한 번 놓친 건 습관 형성에 <strong>큰 영향이 없었어요</strong>.</p></div></li>
            <li><span class="n">3</span><div><b>작게 시작하기</b><p>물 마시기처럼 쉬운 행동이 운동보다 <strong>빨리</strong> 습관이 됐어요.</p></div></li>
            <li><span class="n">4</span><div><b>1월 둘째 주를 조심</b><p>스트라바는 새해 운동을 가장 많이 놓는 때로 <strong>1월 둘째 주</strong>를 꼽아요.</p></div></li>
          </ol>
          <div class="ask">${ICON.chat}<div><b>2027년, 66일 동안 만들 습관은?</b><span>댓글로 남기면 66일 뒤에 다시 확인해봐요.</span></div></div>` },
        { t: 'paper', hint: '목표를 적고 한 날을 눌러 채워보세요. 이 기기에 저장돼요', src: 'TRACKER · 화면을 캡처해 잠금화면에 두고 써도 좋아요', html: `${K('TRACKER', '66일 트래커', '눌러서 체크')}${H('2027.1.1 →<br><span class="hl">3.7</span>까지 66일')}
          <div data-mod="track">
            <label class="trk-goal"><span>내 목표</span><input type="text" maxlength="18" value="매일 물 한 병 마시기" aria-label="내 목표"></label>
            <div class="trk">${Array.from({ length: 66 }, (_, i) => `<button type="button" aria-pressed="false" aria-label="${i + 1}일째"${[0, 20, 65].includes(i) ? ' class="m"' : ''}>${i + 1}</button>`).join('')}</div>
            <div class="trk-l"><span>1일 · 1월 1일</span><b><b class="trk-n">0</b> / 66일</b><span>66일 · 3월 7일</span></div>
          </div>
          <p class="note push">21일째(1월 21일)에서 멈추지 마세요. 평균은 66일이에요.</p>` },
        { t: 'accent', html: SUM('새해 습관,<br>이것만 기억하세요', ['"21일이면 습관"은 연구가 아니라 한 의사의 관찰', 'UCL 실험 평균 66일, 사람마다 18~254일', '같은 상황에서 작게, 하루 빠져도 그냥 이어가기'], '1월 1일에 다시 꺼내보기', '새해 목표 같이 지킬 친구에게 보내주세요', '출처: UCL(2009), Lally 외(2010), Scientific American, Strava. 254일은 연구 기간(84일) 밖의 추정치예요.') },
      ],
      caption: `습관이 되려면 21일 말고 66일 🗓️

"21일만 하면 습관이 된다"는 말, 연구에서 나온 게 아니래요.
영국 UCL 실험에선 새 행동이 자동으로 나오기까지 평균 66일이 걸렸어요.

✔️ 21일 법칙의 진짜 출처
✔️ 96명 실험 결과: 평균 66일, 사람마다 18~254일
✔️ 하루 빠져도 괜찮다는 연구 결과
✔️ 2027.1.1 → 3.7, 66일 트래커

📌 1월 1일에 다시 보려면 저장해두세요.
새해 목표 같이 지킬 친구에게 보내면 서로 체크하기 좋아요.

💬 2027년, 66일 동안 만들고 싶은 습관은?

출처: UCL(2009), Lally 외(2010), Scientific American, Strava

#새해목표 #습관만들기 #갓생 #작심삼일 #자기계발`,
      checks: ['254일은 연구 기간(84일)을 넘어선 추정치라 카드에 "추정치"로 적었어요.', '스트라바의 Quitter\'s Day는 보도마다 1월 둘째 금요일/둘째 화요일로 달라 "1월 둘째 주"로만 적었어요.', '트래커 카드는 2027년 1월 1일 시작 기준이에요(66일째 = 3월 7일).'],
      sources: [['UCL News · How long does it take to form a habit? (2009)', 'https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit'], ['British Psychological Society · How to form a habit', 'https://bps.org.uk/research-digest/how-form-habit'], ['Scientific American · How Long Does It Really Take to Form a Habit?', 'https://www.scientificamerican.com/article/how-long-does-it-really-take-to-form-a-habit/'], ['James Clear · How Long Does it Actually Take to Form a New Habit?', 'https://jamesclear.com/new-habit'], ['TechRadar · Strava reveals the date January gyms go quiet', 'https://www.techradar.com/health-fitness/tired-of-your-busy-january-gym-strava-reveals-the-exact-date-itll-be-quiet-again']],
    },

    /* ============ 2026 결산 퀴즈 ============ */
    {
      id: 'recap', label: '2026 결산', tag: '2026 RECAP',
      pal: { ink: '#121212', paper: '#F5F1E8', accent: '#E9C46A', on: '#F5F1E8' },
      title: '올해를 숫자 10개로, 몇 개 알아요?',
      blurb: '2026년 화제였던 숫자 10개 퀴즈. 문제 다음 장에 정답이 있어요. 6장.',
      cards: [
        { t: 'cover', chip: '2026 결산 퀴즈', h: '올해를 숫자 10개로,<br><span class="hl">몇 개</span> 알아요?', sub: '문제 다음 장에 정답이 있어요' },
        { t: 'paper', src: 'QUIZ · 정답은 다음 장에', html: `${K('Q 1–5', '이 숫자는 뭘까')}${H('이 숫자,<br><span class="hl">뭘까?</span> ①')}
          <div class="qz">
            <div><span class="n">01</span><span class="an">29<small>배</small></span><p><b>요즘 2030이 사는 것</b>1~10월, 한 패션 플랫폼에서</p></div>
            <div><span class="n">02</span><span class="an">519<small>%</small></span><p><b>다시 팔리는 10년 넘은 것</b>중고 시장 등록 건수</p></div>
            <div><span class="n">03</span><span class="an">37.9<small>억 달러</small></span><p><b>13년 만에 나온 것</b>출시 하루 만에</p></div>
            <div><span class="n">04</span><span class="an">1.9<small>만 명</small></span><p><b>러닝 다음 유행</b>11월 서울 대회에 모인 사람</p></div>
            <div><span class="n">05</span><span class="an">1<small>위</small></span><p><b>사람이 부르지 않았는데</b>11월 13일, 멜론에서</p></div>
          </div>
          <p class="flag push">넘기기 전에 먼저 맞혀보세요. 정답은 다음 장에 있어요.</p>` },
        { t: 'dark', hint: '정답을 확인해보세요', src: 'SOURCE · 한국경제, 스포츠경향, Take-Two, HYROX(주최 측), 뉴닉 외', html: `${K('A 1–5', '정답')}${H('정답 <span class="hl">①</span>')}
          <div class="qz">
            <div><span class="n">01</span><span class="an">29<small>배</small></span><p><b>액막이 상품 판매량</b>29CM, 전년 대비 (한국경제)</p></div>
            <div><span class="n">02</span><span class="an">519<small>%</small></span><p><b>아이폰 6S 등록 증가</b>번개장터 (2026.2 보도)</p></div>
            <div><span class="n">03</span><span class="an">37.9<small>억 달러</small></span><p><b>GTA 6 첫날 판매액</b>약 5조 원, 회사 추정</p></div>
            <div><span class="n">04</span><span class="an">1.9<small>만 명</small></span><p><b>하이록스 서울 참가자</b>주최 측 발표</p></div>
            <div><span class="n">05</span><span class="an">1<small>위</small></span><p><b>AI 보컬 곡, 멜론 TOP100</b>머무르 〈꿈꾸던 어른이 되었나요?〉</p></div>
          </div>` },
        { t: 'paper', src: 'QUIZ · 정답은 다음 장에', html: `${K('Q 6–10', '이 숫자는 뭘까')}${H('이 숫자,<br><span class="hl">뭘까?</span> ②')}
          <div class="qz">
            <div><span class="n">06</span><span class="an">23,900<small>원</small></span><p><b>25일에 먹을 것</b>앱으로 미리 사면 (원)</p></div>
            <div><span class="n">07</span><span class="an">46 : 1</span><p><b>겨울 간식 모양 굿즈</b>사전 공개 때 경쟁률</p></div>
            <div><span class="n">08</span><span class="an">148.5<small>만 원</small></span><p><b>12월에 넣으면 돌아오는 돈</b>최대 (원)</p></div>
            <div><span class="n">09</span><span class="an">10,700<small>원</small></span><p><b>내년 1월부터 바뀌는 것</b>1시간에 (원)</p></div>
            <div><span class="n">10</span><span class="an">119<small>일</small></span><p><b>2027년 직장인이 받는 것</b>주 5일 기준</p></div>
          </div>
          <p class="flag push">넘기기 전에 먼저 맞혀보세요. 정답은 다음 장에 있어요.</p>` },
        { t: 'dark', hint: '정답을 확인해보세요', src: 'SOURCE · 세계일보·ZDNet, 한국경제, 더나은미래, 최저임금위원회, 우주항공청', html: `${K('A 6–10', '정답')}${H('정답 <span class="hl">②</span>')}
          <div class="qz">
            <div><span class="n">06</span><span class="an">23,900<small>원</small></span><p><b>배라 크리스마스 케이크</b>해피오더 예약가 (정가 31,000원)</p></div>
            <div><span class="n">07</span><span class="an">46 : 1</span><p><b>이디야 붕어빵 액막이 키링</b>사전 공개 경쟁률</p></div>
            <div><span class="n">08</span><span class="an">148.5<small>만 원</small></span><p><b>연금저축·IRP 세액공제</b>900만 원 납입, 총급여 5,500만 이하</p></div>
            <div><span class="n">09</span><span class="an">10,700<small>원</small></span><p><b>2027년 최저시급</b>올해보다 3.7% ↑</p></div>
            <div><span class="n">10</span><span class="an">119<small>일</small></span><p><b>2027년 쉬는 날</b>3일 이상 연휴 10번</p></div>
          </div>` },
        { t: 'accent', html: `${K('SCORE', '몇 개 맞혔어요?')}${H('몇 개<br>맞혔어요?')}
          <div class="score">
            <div><span class="an">0–3</span><b>올해 정말 바빴던 사람<small>이 시리즈를 처음부터 넘겨보세요</small></b></div>
            <div><span class="an">4–7</span><b>트렌드 레이더 작동 중<small>대화에 끼는 데 문제없어요</small></b></div>
            <div><span class="an">8–10</span><b>트렌드 편집장급<small>친구에게 문제 내보세요</small></b></div>
          </div>
          <div class="save">${ICON.mark}<div><b>연말 모임에서 퀴즈로 꺼내보기</b><span>점수를 댓글로 남기고, 친구에게도 풀어보게 하세요</span></div></div>
          <p class="srcs push">출처: 한국경제, 스포츠경향, Take-Two, HYROX, 뉴닉, 세계일보, ZDNet, 더나은미래, 최저임금위원회, 우주항공청. 각 편 카드뉴스에 자세한 출처가 있어요.</p>` },
      ],
      caption: `올해를 숫자 10개로, 몇 개 알아요? 🏆

2026년에 화제였던 숫자 10개를 퀴즈로 만들었어요.
문제 다음 장에 정답이 있으니, 넘기기 전에 먼저 맞혀보세요.

✔️ 29배 · 519% · 37.9억 달러 · 1만 9천 · 1위
✔️ 23,900 · 46:1 · 148.5만 · 10,700 · 119일

💬 몇 개 맞혔는지 댓글로 남겨주세요.
연말 모임에서 퀴즈로 내기 좋아요.

출처: 한국경제, 스포츠경향, Take-Two, HYROX, 뉴닉, 세계일보, ZDNet, 더나은미래, 최저임금위원회, 우주항공청

#2026결산 #연말결산 #트렌드 #퀴즈 #올해의트렌드`,
      checks: ['모든 숫자는 이 시리즈의 각 편에서 확인한 수치예요(각 편 출처 참고).', '하이록스 서울 1만 9천 명은 주최 측 발표예요.', 'GTA 6 37.9억 달러는 회사 추정치예요.', '이 편은 다른 편을 먼저 올린 뒤 연말(12월 말)에 올리는 게 좋아요.'],
      sources: [['한국경제 · 개운 소비 (2026.12.1)', 'https://www.hankyung.com/article/2026120125761'], ['스포츠경향 · 근본이즘 (2026.2.12)', 'https://sports.khan.co.kr/article/202602121512003/'], ['Take-Two · GTA VI 첫날 판매 (2026.11.20)', 'https://www.take2games.com/ir/news/grand-theft-auto-vi-shatters-entertainment-box-office-records'], ['골든타임즈 · 하이록스 서울', 'https://www.gdtimes.kr/1243073'], ['뉴닉 · AI가 부른 노래, 멜론 톱100 첫 1위', 'https://newneek.co/@newneek/article/48675'], ['세계일보 · 앱 예약하니 2만3900원', 'https://www.segye.com/newsView/20261123502816'], ['인사이트 · 이디야 붕어빵 액막이 키링', 'https://www.insight.co.kr/news/534258'], ['더나은미래 · 연말정산 (2026.11)', 'https://futurechosun.com/archives/167251'], ['위키트리 · 2027 최저임금 (2026.11.17)', 'https://www.wikitree.co.kr/articles/1175291'], ['위키트리 · 2027 달력 (2026.7.5)', 'https://www.wikitree.co.kr/articles/1143707']],
    },

    /* ============ 스포티파이 랩드 2026 ============ */
    {
      id: 'wrap', label: '랩드 2026', tag: 'WRAPPED',
      pal: { ink: '#120F1A', paper: '#F7F1FA', accent: '#FF4FD8', on: '#F7F1FA' },
      title: '지구 반대편에 나랑 음악 취향이 같은 사람이 있다?',
      blurb: '스포티파이 랩드 2026의 새 기능 오디오 트윈, 올해 새로 생긴 것, 확인하는 법, 친구와 비교할 내 기록 카드. 7장.',
      cards: [
        { t: 'cover', chip: '스포티파이 랩드 2026', h: '지구 반대편에<br>나랑 <span class="hl">취향 같은</span><br>사람이 있다?', sub: '올해 랩드의 새 기능, 오디오 트윈' },
        { t: 'dark', src: 'SOURCE · 위키트리 (2026.12.3, CNET·9to5Mac 인용), Engadget, Tom\'s Guide', html: `${K('AUDIO TWIN', '오디오 트윈')}${H('오디오 트윈,<br><span class="hl">누구</span>랑 이어질까')}
          <div class="rows">
            <div class="row"><div class="k">누구와</div><div class="v">다른 나라의 익명 이용자<small>음악 취향이 비슷한 사람과 짝지어줘요</small></div></div>
            <div class="row"><div class="k">보이는 것</div><div class="v">이름은 비공개, 사는 지역 정도<small>상대에게 연락하는 기능은 없어요</small></div></div>
            <div class="row"><div class="k">선물</div><div class="v">상대의 인기곡 중 한 곡<small>내가 좋아할 만한 곡을 골라 보여줘요</small></div></div>
            <div class="row"><div class="k">조건</div><div class="v">만 18세 이상<small>겹치는 아티스트가 2명 이상이어야 해요</small></div></div>
          </div>
          <p class="note push">12월 2일(현지) 공개됐어요. 일부 이용자에게는 아직 안 보인다는 보도도 있어요.</p>` },
        { t: 'paper', src: 'SOURCE · 위키트리 (2026.12.3, The Verge·TechCrunch·Engadget 인용)', html: `${K('NEW', '올해 새로 생긴 것')}${H('올해 랩드에<br><span class="hl">새로</span> 생긴 것')}
          <div class="feat">
            <div class="on"><b>오디오 트윈</b><p>취향이 닮은 다른 나라 익명 이용자와 짝짓기</p></div>
            <div><b>사운드 스테이터스</b><p>듣는 방식을 '싱글'·'삼각관계' 같은 6가지 상태로</p></div>
            <div><b>리스닝 플레이스</b><p>내 음악을 심야 지하철 승강장 같은 장소와 연결</p></div>
            <div><b>타임머신</b><p>가입 이후 연도별 취향 변화를 짧게 되짚기</p></div>
            <div><b>리스닝 리시트</b><p>상위 곡·아티스트의 월별 내역, 최대 20위까지</p></div>
            <div><b>트레이딩 카드</b><p>상위 아티스트별 카드와 팬 순위</p></div>
          </div>
          <p class="note push">리스닝 에이지는 내 나이를 먼저 맞혀보는 방식으로 바뀌었고, 랩드 파티는 친구 9명까지 24시간 안에만 들어오면 돼요.</p>` },
        { t: 'dark', src: 'SOURCE · 위키트리 (2026.12.3), Music Business Worldwide (2025.12)', html: `${K('HOW TO', '확인하는 법')}${H('내 랩드<br><span class="hl">어디서</span> 보나')}
          <ol class="nl">
            <li><span class="n">1</span><div><b>앱을 최신 버전으로</b><p>iOS·안드로이드 모두 최신 버전이 필요해요.</p></div></li>
            <li><span class="n">2</span><div><b>홈 탭에서 랩드 열기</b><p>스포티파이 모바일 앱 <strong>홈 탭</strong>에서 볼 수 있어요.</p></div></li>
            <li><span class="n">3</span><div><b>무료 이용자도 가능</b><p>30초 넘게 들은 곡이 <strong>30곡 이상</strong>, 아티스트가 5명 이상이면 돼요.</p></div></li>
          </ol>
          <div class="qt sm"><span>작년 기록 · 스포티파이 발표</span><b>첫 24시간에 2억 명이 봤어요</b><p>2025년 랩드, 첫날 공유는 5억 회 넘게</p></div>` },
        { t: 'paper', hint: '내 기록을 넣고 화면을 캡처해 친구와 비교해보세요', src: 'TEMPLATE · 예시 값이에요. 웹 버전에서 내 기록으로 바꿀 수 있어요', html: `${K('MY CARD', '내 기록 카드')}${H('친구랑 비교할<br><span class="hl">내 기록</span> 카드')}
          <div data-mod="wrapcard">
            <div class="wcard">
              <label class="fld">올해 1위 가수<input class="w-a" type="text" maxlength="16" value="좋아하는 가수"></label>
              <label class="fld">올해 1위 곡<input class="w-s" type="text" maxlength="18" value="가장 많이 들은 곡"></label>
              <label class="fld">들은 시간 (분)<input class="w-m" type="number" inputmode="numeric" min="0" step="10" value="18250"></label>
              <label class="fld">오디오 트윈 지역<input class="w-t" type="text" maxlength="16" value="지구 반대편 어딘가"></label>
            </div>
            <div class="wtk"><span class="ex">예시</span><span class="h">MY 2026 · LISTENING RECORD</span><span class="a k-a">좋아하는 가수</span><span class="m"><span class="an k-m">18,250</span><small>분 들었어요</small></span><span class="s k-s">가장 많이 들은 곡</span><span class="t"><span class="k-t">오디오 트윈 · 지구 반대편 어딘가</span> · <span class="k-d">하루 평균 50분</span></span></div>
          </div>
          <p class="note push">스포티파이 공식 디자인이 아니라 비교용으로 만든 카드예요.</p>` },
        { t: 'dark', src: 'SOURCE · 위키트리 (2026.12.3, Engadget 인용) · 전 세계 기준', html: `${K('GLOBAL', '올해 전 세계 1위')}${H('올해 세계에서<br><span class="hl">제일</span> 많이 들은 것')}
          <div class="rows">
            <div class="row"><div class="k">아티스트</div><div class="v">배드 버니, 5년 연속 1위<small>2~5위 드레이크 · 테일러 스위프트 · 위켄드 · BTS</small></div></div>
            <div class="row"><div class="k">곡</div><div class="v">Djo 'End of Beginning'</div></div>
            <div class="row"><div class="k">앨범</div><div class="v">배드 버니 'DeBÍ TiRAR MáS FOToS'</div></div>
          </div>
          <div class="ask">${ICON.chat}<div><b>올해 네가 제일 많이 들은 가수 누구야?</b><span>댓글로 1위 가수를 남겨주세요.</span></div></div>` },
        { t: 'accent', html: SUM('랩드 2026,<br>이것만 기억하세요', ['새 기능 오디오 트윈, 다른 나라 취향 쌍둥이와 익명 매칭', '앱 홈 탭에서 확인, 무료 이용자도 30곡·아티스트 5명 이상이면 가능', '세계 1위는 배드 버니, 5위에 BTS'], '친구 랩드 나오면 같이 비교하기', '음악 취향 맞는 친구에게 보내주세요', '출처: 위키트리(2026.12.3), Engadget, Tom\'s Guide, Music Business Worldwide. 기능은 지역·계정에 따라 다르게 보일 수 있어요.') },
      ],
      caption: `지구 반대편에 나랑 음악 취향이 같은 사람이 있다? 🎧

스포티파이 랩드 2026이 공개됐어요(현지 12월 2일).
올해 새 기능 '오디오 트윈'은 다른 나라에서 나와 취향이 비슷한 이용자를 익명으로 연결하고, 그 사람의 인기곡 하나를 추천해줘요.

✔️ 오디오 트윈: 만 18세 이상, 겹치는 아티스트 2명 이상
✔️ 올해 새로 생긴 기능 6가지
✔️ 확인하는 법: 앱 최신 버전 → 홈 탭 (무료도 가능)
✔️ 올해 세계 1위는 배드 버니, BTS는 5위

💬 올해 제일 많이 들은 가수는 누구예요?

출처: 위키트리(2026.12.3), Engadget, Tom's Guide, Music Business Worldwide

#스포티파이 #스포티파이랩드 #SpotifyWrapped #오디오트윈 #연말결산`,
      checks: ['"작년 랩드 3억 명 이상"이라는 수치는 확인하지 못했어요. 확인된 건 "2025년 랩드 첫 24시간 2억 명, 공유 5억 회"(스포티파이 발표, Music Business Worldwide 보도)라 카드엔 그걸 적었어요.', '오디오 트윈에서 상대의 어떤 정보가 보이는지는 매체마다 달라요(지역만 / 지역·나이·별자리 등). 카드엔 "이름은 비공개, 지역 정도"로만 적었어요.', '오디오 트윈이 한국 계정에서도 똑같이 보이는지는 확인하지 못했어요. 올리기 전 앱에서 직접 확인해 주세요.', '5번 카드는 스포티파이 공식 디자인을 흉내 내지 않은 자체 템플릿이에요.'],
      sources: [['위키트리 · 스포티파이 랩트 2026, 오디오 트윈 (2026.12.3)', 'https://www.wikitree.co.kr/articles/1179876'], ['Engadget · Spotify Wrapped 2026 will reveal an Audio Twin', 'https://www.engadget.com/2333246/spotify-wrapped-2026-will-reveal-an-audio-twin-that-shares-your-musical-tastes/'], ['Tom\'s Guide · Spotify Wrapped 2026 features explained', 'https://www.tomsguide.com/entertainment/music-streaming/spotify-wrapped-2026-features-explained'], ['9to5Google · Spotify Wrapped 2026 rolls out (2026.12.2)', 'https://9to5google.com/2026/12/02/spotify-wrapped-2026/'], ['Music Business Worldwide · Wrapped 2025 hit 200M engaged users in 24 hours', 'https://www.musicbusinessworldwide.com/spotify-wrapped-campaign-hit-200m-engaged-users-in-24-hours-a-19-yoy-increase']],
    },

    /* ============ 레고 고질라 ============ */
    {
      id: 'lego', label: '레고 고질라', tag: 'LEGO IDEAS',
      pal: { ink: '#0E1A14', paper: '#EEF4F2', accent: '#3EE6FF', on: '#EEF4F2' },
      title: '집에 들였더니 키가 70cm인 레고',
      blurb: '레고 아이디어 역대 최대 5,363개 브릭 고질라. 크기 비교, 움직이는 부위, 팬 아이디어가 제품이 되기까지. 7장.',
      cards: [
        { t: 'cover', chip: '레고 아이디어', h: '집에 들였더니<br>키가 <span class="hl">70cm</span>인 레고', sub: '브릭 5,363개, 레고 아이디어 역대 최대' },
        { t: 'dark', hint: '막대를 밀어 내 키를 넣어보세요', src: 'SOURCE · 레고그룹 (싱글리스트 2026.11) · 미니피겨는 약 4cm', html: `${K('SIZE', '크기 비교')}${H('70cm면<br><span class="hl">어느 정도</span>일까')}
          <div data-mod="lego">
            <div class="hc"><div><span class="an">4<small>cm</small></span><i style="height:2%"></i></div><div class="hot"><span class="an">70<small>cm</small></span><i style="height:35%"></i></div><div><span class="an"><b class="h-me-l">170</b><small>cm</small></span><i class="h-me" style="height:85%"></i></div></div>
            <div class="hc-x"><div>미니피겨</div><div>고질라</div><div>내 키</div></div>
            <div class="in-row"><span>내 키</span><span class="an"><b class="h-in">170</b><small>cm</small></span></div>
            <input class="slider" type="range" min="100" max="200" step="1" value="170" aria-label="내 키 (cm)">
            <p class="note" style="margin-top:18px">고질라는 내 키의 <b><b class="h-pct">41</b>%</b>. 옆에 미니피겨를 세우면 발목 높이예요.</p>
          </div>` },
        { t: 'paper', src: 'SOURCE · 레고그룹, Forbes, Stonewars (2026.11) · 1개당은 미국가 기준 계산', html: `${K('NUMBERS', '숫자로 보면')}${H('숫자로 보는<br><span class="hl">레고 고질라</span>')}
          <div class="stats s4">
            <div class="stat hot"><span class="an">5,363</span><span class="u">개</span><p>브릭 수<br>레고 아이디어 역대 최대</p></div>
            <div class="stat"><span class="an">$449.99</span><p>미국 공식가<br>영국 £349.99 · 유럽 €399.99</p></div>
            <div class="stat"><span class="an">8.4</span><span class="u">센트</span><p>브릭 1개당<br>$449.99 ÷ 5,363</p></div>
            <div class="stat"><span class="an">18</span><span class="u">+</span><p>권장 연령<br>조립·전시용 어른 세트</p></div>
          </div>
          <p class="note push">국내 판매가는 레고스토어에서 확인하세요. 국내 보도는 약 60만 원(환산)으로 소개했어요. 모델 번호는 21375예요.</p>` },
        { t: 'dark', src: 'SOURCE · 레고그룹 (싱글리스트 2026.11), ZDNet Korea (2026.11.4)', html: `${K('MOVES', '움직이는 부위')}${H('세워두기만<br>하는 게 <span class="hl">아니다</span>')}
          <ol class="nl">
            <li><span class="n">1</span><div><b>관절이 움직여요</b><p>어깨·팔꿈치·손목·손가락을 움직여 <strong>전시 자세</strong>를 바꿀 수 있어요.</p></div></li>
            <li><span class="n">2</span><div><b>방사열선 장면</b><p>혀를 열선 효과 브릭으로 바꾸면 <strong>하늘로 열선을 뿜는</strong> 모습이 돼요.</p></div></li>
            <li><span class="n">3</span><div><b>비늘·등지느러미·꼬리</b><p>몸의 비늘과 톱니 모양 등지느러미, 긴 꼬리까지 브릭으로 만들었어요.</p></div></li>
          </ol>
          <p class="note push">디자인은 영화 '몬스터버스' 시리즈의 고질라가 바탕이에요. 일본 도호 원작 디자인이 아니라 아쉽다는 외신 평도 있었어요.</p>` },
        { t: 'paper', hint: '연도를 눌러 무슨 일이 있었는지 보세요', src: 'SOURCE · Forbes (2026.11.3), ZDNet Korea (2026.11.4)', html: `${K('STORY', '팬이 만든 레고')}${H('팬 한 명의<br>아이디어가 <span class="hl">제품</span>으로')}
          <div class="tl tight" data-mod="rv">
            <div class="rv open" role="button" tabindex="0" aria-expanded="true"><div class="d">2023<small>구상</small></div><div class="bd"><div class="rv-h">팬 디자이너가 첫 구상</div><div class="rv-b"><div><p>매튜 에스포지토가 레고 아이디어 플랫폼에 올렸어요.</p></div></div></div></div>
            <div class="rv" role="button" tabindex="0" aria-expanded="false"><div class="d">2년+<small>지지</small></div><div class="bd"><div class="rv-h">지지자 1만 명 달성</div><div class="rv-b"><div><p>제품 검토를 받으려면 1만 명의 지지가 필요해요.</p></div></div></div></div>
            <div class="rv" role="button" tabindex="0" aria-expanded="false"><div class="d">2025<small>승인</small></div><div class="bd"><div class="rv-h">레고 최종 승인</div><div class="rv-b"><div><p>레고 디자이너들이 제품으로 다듬었어요.</p></div></div></div></div>
            <div class="rv" role="button" tabindex="0" aria-expanded="false"><div class="d">11.27<small>출시</small></div><div class="bd"><div class="rv-h">공식 레고스토어 출시</div><div class="rv-b"><div><p>국내도 온·오프라인 공식 레고스토어에서 판매해요.</p></div></div></div></div>
          </div>
          <div class="qt sm push"><span>디자이너 매튜 에스포지토</span><b>"머리 부분이 가장 어려웠어요"</b></div>` },
        { t: 'dark', hint: '확인한 항목을 눌러 지워보세요. 이 기기에 저장돼요', src: 'CHECKLIST · 에디터 정리', html: `${K('BEFORE BUY', '들이기 전에', '눌러서 체크')}${H('들이기 전<br><span class="hl">5가지</span> 체크')}
          <div class="cks two big" data-mod="check">
            ${['높이 70cm+ 자리<small>열선 브릭을 끼우면 더 높아져요</small>', '앞뒤 공간<small>긴 꼬리까지 들어가는지</small>', '햇빛 피하기<small>브릭 색이 바래지 않게</small>', '먼지 대책<small>케이스나 정기 청소</small>', '국내 가격·재고<small>레고스토어에서 확인</small>', '조립할 시간<small>5,363개, 주말 여러 번</small>'].map((t) => `<div class="ck" role="button" tabindex="0"><i></i><span>${t}</span></div>`).join('')}
          </div>
          <div class="ask">${ICON.chat}<div><b>이거 사면 우리 집 어디에 둘까?</b><span>둘 자리를 댓글로 알려주세요.</span></div></div>` },
        { t: 'accent', html: SUM('레고 고질라,<br>이것만 기억하세요', ['브릭 5,363개, 높이 약 70cm, 레고 아이디어 역대 최대', '미국 449.99달러, 국내 가격은 레고스토어 확인', '관절을 움직이고 열선 브릭으로 자세를 바꿀 수 있다'], '선물·전시 고민할 때 꺼내보기', '레고 좋아하는 친구에게 보내주세요', '출처: 레고그룹(싱글리스트), ZDNet Korea, Forbes, Stonewars (2026.11). 국내 정가는 공식 스토어 기준으로 확인하세요.') },
      ],
      caption: `집에 들였더니 키가 70cm인 레고 🦖

11월 27일 나온 레고 아이디어 고질라(21375)는 브릭 5,363개, 열선 브릭을 끼우면 높이가 약 70cm예요.
팬이 만든 아이디어가 지지자 1만 명을 넘겨 제품이 됐어요.

✔️ 70cm면 어느 정도? 내 키와 비교
✔️ 브릭 5,363개, 미국 공식가 449.99달러 (1개당 약 8.4센트)
✔️ 어깨·팔꿈치·손목·손가락이 움직이는 전시 자세
✔️ 들이기 전 체크리스트

💬 이거 사면 우리 집 어디에 둘 수 있을까요?

* 국내 판매가는 레고스토어에서 확인하세요.
출처: 레고그룹(싱글리스트), ZDNet Korea, Forbes, Stonewars

#레고 #레고고질라 #고질라 #레고아이디어 #키덜트`,
      checks: ['국내 원화 정가는 확인하지 못했어요. 카드엔 미국가(449.99달러)와 "국내 보도 약 60만 원(환산)"만 적었어요.', '높이는 레고 발표 기준 약 70cm예요(열선 브릭 장착 기준이라는 보도가 많아요). ZDNet은 "60cm를 넘는다"로 적었어요.', '들이기 전 체크리스트(햇빛·먼지·조립 시간)는 에디터 정리예요.', '표지는 레고그룹 공식 홍보 사진이에요(원본 해상도가 낮아 확대했어요).'],
      sources: [['싱글리스트 · 레고그룹, 브릭 5363개 레고 아이디어 고질라 출시', 'https://www.slist.kr/news/articleView.html?idxno=780410'], ['ZDNet Korea · 레고로 부활한 고질라 (2026.11.4)', 'https://zdnet.co.kr/view/?no=20261104112720'], ['Forbes · Lego Godzilla Is The Biggest Ideas Set Ever (2026.11.3)', 'https://www.forbes.com/sites/mattgardner1/2026/11/03/lego-godzilla-is-the-biggest-ideas-set-yet-and-its-a-monster/'], ['Stonewars · LEGO Ideas Godzilla (21375) Revealed', 'https://stonewars.com/news/lego-21375-godzilla-revealed/']],
    },

    /* ============ 올영세일 ============ */
    {
      id: 'olive', label: '올영세일', tag: 'OLIVE YOUNG SALE',
      pal: { ink: '#13261A', paper: '#F2F7EC', accent: '#9BE15D', on: '#F2F7EC' },
      title: '올영세일, 이번 토요일까지',
      blurb: '올해 마지막 올영세일(11.29~12.5), 구매 데이터로 고른 2026 올리브영 어워즈 158개, 부문별 수상템, 마지막 날 쿠폰·카드 할인, 남은 날짜. 6장.',
      cards: [
        { t: 'cover', chip: '올해 마지막 올영세일', h: '올영세일,<br><span class="hl">이번 토요일</span>까지', sub: '구매 데이터로 고른 어워즈 158개와 남은 날짜' },
        { t: 'dark', hint: '세일 마감까지 남은 시간이 실시간으로 줄어요', src: 'SOURCE · CJ올리브영 발표 (뉴스1·디지털데일리 2026.11.28~29)', html: `${K('SALE', '세일 일정')}${H('올해 마지막 세일,<br><span class="hl">12월 5일</span>까지')}
          <div class="cd" data-mod="cd" data-at="2026-12-05T23:59:00+09:00"><span class="an cd-d">D-2</span><p>올영세일 마감<span class="cd-t">12.5 (토) 23:59</span></p></div>
          <div class="rows">
            <div class="row"><div class="k">기간</div><div class="v">11.29 ~ 12.5, 7일<small>어워즈 한정 기획세트·특가 상품</small></div></div>
            <div class="row"><div class="k">12.4</div><div class="v">온라인몰 '오늘의 특가'<small>하루만 여는 온라인 특가</small></div></div>
            <div class="row"><div class="k">특가</div><div class="v">반값 특가 · 99특가<small>보습·색조 '윈터 글로우', 웰니스 상품 포함</small></div></div>
          </div>
          <p class="note push">세일이 끝난 뒤에도 수상 상품 연계 행사는 12월 말까지 이어져요.</p>` },
        { t: 'dark', src: 'SOURCE · CJ올리브영 발표 (뉴스1·디지털데일리 2026.11.28~29)', html: `${K('AWARDS', '2026 올리브영 어워즈')}${H('구매 1억 9천만 건으로<br><span class="hl">158개</span>를 골랐다')}
          <div class="stats s4">
            <div class="stat hot"><span class="an">1.9</span><span class="u">억 건</span><p>분석한 구매 데이터<br>2025.7.1 ~ 2026.6.30</p></div>
            <div class="stat"><span class="an">38</span><span class="u">개</span><p>시상 부문</p></div>
            <div class="stat"><span class="an">158</span><span class="u">개</span><p>수상 상품</p></div>
            <div class="stat"><span class="an">12</span><span class="u">회째</span><p>올해로 12번째 어워즈</p></div>
          </div>
          <div class="qt sm"><span>올해 새로 생긴 부문</span><b>베러 웰니스 · 서바이벌 뷰티 · 어드밴스드 더마</b><p>글로벌 부문은 외국인 구매 데이터로 따로 시상해요.</p></div>` },
        { t: 'paper', src: 'PHOTO · 각 브랜드 제공 (서울신문·인사이트·스포츠경향·파이낸셜뉴스·파이낸스투데이·싱글리스트)', html: `${K('AWARDS', '어워즈 수상템')}${H('<span class="hl">어워즈 수상템</span> 모아보기')}
          <div class="aw"><div class="aw-t"><div class="aw-i"><img src="photos/olive/aw/bplain.jpg" alt="비플레인 녹두 약산성 클렌징폼"><span class="aw-b">클렌징 1위</span></div><div class="aw-x"><b>비플레인</b><span>녹두 약산성 클렌징폼</span><em>6년 연속 수상</em></div></div><div class="aw-t"><div class="aw-i"><img src="photos/olive/aw/unove.jpg" alt="어노브 딥 데미지 리페어 헤어마스크"><span class="aw-b">헤어케어 1위</span></div><div class="aw-x"><b>어노브</b><span>딥 데미지 리페어 헤어마스크</span><em>5년 연속 1위</em></div></div><div class="aw-t"><div class="aw-i"><img src="photos/olive/aw/torriden.jpg" alt="토리든 다이브인 저분자 히알루론산 세럼"><span class="aw-b">에센스·세럼 1위</span></div><div class="aw-x"><b>토리든</b><span>다이브인 저분자 히알루론산 세럼</span><em>2년 연속 1위</em></div></div><div class="aw-t"><div class="aw-i"><img src="photos/olive/aw/melaset.jpg" alt="센텔리안24 멜라셋 기미 토닝 크림"><span class="aw-b">어드밴스드 더마</span></div><div class="aw-x"><b>센텔리안24</b><span>멜라셋 기미 토닝 크림</span><em>트렌드 부문</em></div></div><div class="aw-t"><div class="aw-i"><img src="photos/olive/aw/flymeal.jpg" alt="플라이밀 마녀스프 토마토 비프"><span class="aw-b">베러 웰니스</span></div><div class="aw-x"><b>플라이밀</b><span>마녀스프 토마토 비프</span><em>올해 새로 생긴 부문</em></div></div><div class="aw-t"><div class="aw-i"><img src="photos/olive/aw/onest.jpg" alt="오니스트 트리플콜라겐 오렌지"><span class="aw-b">MD's PICK</span></div><div class="aw-x"><b>오니스트</b><span>트리플콜라겐 오렌지</span><em>건강식품 부문</em></div></div></div>
          <p class="note push">수상 내역은 각 브랜드 발표 기준이에요. 전국 25개 매장 팝업에서 직접 써볼 수 있어요.</p>` },
        { img: 'photos/olive/bonus.png', alt: '올영세일 마지막 날 5일 매장 구매 예시. 매장에서 7만 원 사면 1만 3천 원 할인. 금액별 쿠폰과 카드·네이버페이 혜택', hint: '12.5(토) 마지막 날 쿠폰과 카드 할인 예시예요' },
        { t: 'accent', src: 'SOURCE · CJ올리브영 발표 (2026.11.28~29), CJ뉴스룸, 올영세일 기획전', html: `${K('DATES', '남은 날짜')}${H('올영세일,<br><span class="hl">남은 날짜</span>')}
          <div class="cal lg" data-mod="cal">
            <div class="cl" data-d="2026-12-04"><span class="an">12.4</span><b>온라인 오늘의 특가 · 네이버페이<small>금요일 · 앱 네이버페이 적립은 이날까지</small></b><span class="dd"></span></div>
            <div class="cl" data-d="2026-12-05"><span class="an">12.5</span><b>올영세일 마지막 날<small>토요일 · 앱 쿠폰, 매장 카드 할인</small></b><span class="dd"></span></div>
            <div class="cl" data-d="2026-12-06"><span class="an">12.6</span><b>성수 트렌드파운틴 시작<small>12.28까지</small></b><span class="dd"></span></div>
            <div class="cl" data-d="2026-12-31"><span class="an ko">12월 말</span><b>수상 상품 연계 행사<small>세일 뒤에도 계속</small></b><span class="dd"></span></div>
          </div>
          <div class="qt sm push"><span>다음 세일</span><b>올영세일은 1년에 네 번, 다음은 3월</b><p>3월 · 6월 · 9월 · 12월에 열려요.</p></div>` },
      ],
      caption: `올영세일, 이번 토요일까지 🛍️

올해 마지막 올영세일이 11월 29일부터 12월 5일(토)까지 열려요.
'2026 올리브영 어워즈'는 구매 데이터 1억 9천만 건으로 38개 부문 158개 상품을 골랐어요.

✔️ 12.4(금) 온라인몰 '오늘의 특가', 12.5(토) 마지막 날
✔️ 올해 새로 생긴 부문: 베러 웰니스 · 서바이벌 뷰티 · 어드밴스드 더마
✔️ 12.5(토) 마지막 날: 앱 쿠폰 + 매장 카드 할인 (예: 7만 원 구매 시 1만 3천 원 할인)
✔️ 수상템: 클렌징 1위 비플레인, 헤어케어 1위 어노브, 에센스·세럼 1위 토리든 외
✔️ 수상템 팝업: 전국 25개 매장, 성수 트렌드팟 12.27까지
✔️ 다음 올영세일은 3월 (1년에 네 번)

📌 남은 날짜 확인할 때 다시 보려면 저장해두세요.

* 쿠폰·카드 혜택은 앱과 매장 안내에 따라 달라질 수 있어요. 결제 전 올영 앱에서 확인하세요.
* 브랜드에서 받은 것 없이 올리브영·브랜드 발표 보도로 정리했어요.
출처: CJ올리브영 발표(뉴스1·파이낸셜뉴스·디지털데일리), CJ뉴스룸, 각 브랜드 발표

#올영세일 #올리브영 #올리브영어워즈 #뷰티세일 #연말세일`,
      checks: ['2번 카드 D-2와 5번 카드 D-day는 12월 3일 기준이에요. 올리는 날 다시 뽑아야 해요.', '"12월 말"(수상 상품 연계 행사)은 정확한 마감일이 발표되지 않아 12월 31일로 계산했어요.', '"1년에 네 번(3·6·9·12월)"은 CJ뉴스룸·보도 기준이에요. 2027년 3월 정확한 날짜는 아직 발표 전이에요.', '팝업 운영 기간은 매장마다 달라요. 카드엔 발표된 성수 일정만 적었어요.', '4번 카드 수상 순위(1위·연속 수상)는 각 브랜드 보도자료 기준이에요. 올리브영 공식 수상 목록 페이지는 이 환경에서 열리지 않아 직접 대조하지 못했어요.', '4번 카드 제품 사진은 브랜드 제공 홍보 이미지예요. 협찬이 아니라고 캡션에 적었어요.', '5번 카드(마지막 날 쿠폰·카드 할인)는 직접 만들어 주신 이미지를 그대로 넣었어요. 검색으로는 KB국민 5만 원 이상 3천 원 할인, 개인 신용카드만 해당(CJ 제휴 법인·체크 등 제외), 네이버페이 적립 혜택은 확인했지만, 금액별 쿠폰(3만→3천, 5만→6천, 7만→1만, 11만→2만, 15만→3만)은 확인하지 못했어요.', '5번 카드의 "앱 네이버페이 10만 원 이상 결제 시 7천 포인트"는 검색에서 "10만 원 이상 4천 포인트"로 나와 서로 달라요. 올리기 전에 올영 앱 기획전 화면으로 꼭 대조하세요.', '5번 카드 하단 출처에 AK플라자가 있어요. 올영세일 혜택과 어떤 관련인지 확인하지 못했어요.', '정샘물 쿠션(쿠션 1위)·스킨푸드 당근패드(패드 6년 연속)도 수상했지만 제품 사진을 받을 수 없어 넣지 않았어요.'],
      sources: [['파이낸셜뉴스(뉴스1) · 1.9억 건 구매 데이터로 2026 어워즈 158개 선정 (2026.11.29)', 'https://www.fnnews.com/news/202611290601095375'], ['디지털데일리 · 올리브영, 구매 데이터 1억9000만건 분석 (2026.11.28)', 'https://www.ddaily.co.kr/page/view/2026112813140053675'], ['CJ올리브영 뉴스룸 · 2026 올리브영 어워즈 공개, 12월 올영세일', 'https://corp.oliveyoung.com/ko/newsroom/press/386'], ['CJ뉴스룸 · 올해 첫 올영세일 (연 4회 정기 세일)', 'https://cjnews.cj.net/?p=74161'], ['서울신문 · 비플레인 클렌징 부문 1위', 'https://www.seoul.co.kr/news/economy/2026/11/27/20261127500281'], ['인사이트 · 어노브 헤어케어 3관왕', 'https://www.insight.co.kr/news/583851'], ['스포츠경향 · 토리든 4개 부문 석권', 'https://sports.khan.co.kr/article/202611302209003/'], ['파이낸셜뉴스 · 동국제약 트렌드·글로벌 부문 선정', 'https://www.fnnews.com/news/202612010832424054'], ['파이낸스투데이 · 플라이밀 2개 부문 수상', 'https://www.fntoday.co.kr/news/articleView.html?idxno=400303'], ['싱글리스트 · 오니스트 트리플콜라겐 오렌지 수상', 'https://www.slist.kr/news/articleView.html?idxno=785498']],
    },

    /* ============ 젠틀몬스터 AI 안경 ============ */
    {
      id: 'glass', label: 'AI 안경', tag: 'AI EYEWEAR',
      pal: { ink: '#14161A', paper: '#F1F1EE', accent: '#B9F5FF', on: '#F1F1EE' },
      title: '65만 원 젠틀몬스터에 AI가 들어갔다',
      blurb: '삼성·구글과 만든 젠틀몬스터 인텔리전트 아이웨어. 기능, 가격·출시일, 내 폰 호환, 사기 전 체크. 7장.',
      cards: [
        { t: 'cover', chip: 'AI 안경 · 12.10 출시', h: '65만 원 젠틀몬스터에<br><span class="hl">AI</span>가 들어갔다', sub: '삼성·구글과 만든 \'인텔리전트 아이웨어\'' },
        { t: 'dark', src: 'SOURCE · 삼성전자·젠틀몬스터 발표 (인사이트·디지털데일리 2026.11.13)', html: `${K('SPEC', '숫자로 보면')}${H('숫자로 보는<br><span class="hl">AI 안경</span>')}
          <div class="stats s4">
            <div class="stat hot"><span class="an">65~70</span><span class="u">만 원</span><p>국내 가격<br>모델별, 부가세 포함</p></div>
            <div class="stat"><span class="an">41</span><span class="u">g</span><p>무게 (약)<br>도수 렌즈 넣기 전</p></div>
            <div class="stat"><span class="an">9</span><span class="u">시간</span><p>최대 사용 시간<br>충전 케이스로 72시간</p></div>
            <div class="stat"><span class="an">12</span><span class="u">MP</span><p>왼쪽 프레임 카메라<br>3K 영상 촬영</p></div>
          </div>
          <div class="cd" data-mod="cd" data-notime="1" data-at="2026-12-10T00:00:00+09:00" style="margin-top:34px"><span class="an cd-d" style="font-size:150px">D-7</span><p>12월 10일 한국·미국 동시 출시<span class="cd-t">12.10 (목)</span></p></div>` },
        { t: 'paper', src: 'SOURCE · 삼성전자 발표 (인사이트 2026.11.13), 디지털데일리 (2026.12.1)', html: `${K('FEATURES', '할 수 있는 것')}${H('화면은 없고<br><span class="hl">목소리</span>로 쓴다')}
          <div class="feat">
            <div class="on"><b>실시간 번역</b><p>다리를 두 손가락으로 터치하면 시작</p></div>
            <div><b>보이는 걸 물어보기</b><p>눈앞 건물·사물을 제미나이에게 질문</p></div>
            <div><b>길 안내</b><p>지도 앱과 연결해 음성으로 안내</p></div>
            <div><b>사진·영상</b><p>1200만 화소, 3K 영상 촬영</p></div>
            <div><b>회의 메모</b><p>화이트보드를 찍어 요약, 삼성 노트에 저장</p></div>
            <div><b>음악·통화</b><p>귀를 막지 않는 스피커 2개, 마이크 4개</p></div>
          </div>
          <p class="note push">눈앞에 화면이 뜨는 AR 안경이 아니에요. 소리와 카메라로 쓰는 오디오형이에요.</p>` },
        { t: 'dark', src: 'SOURCE · 젠틀몬스터 발표 (디지털데일리 2026.11.13, 12.1), 위키트리 (2026.11)', html: `${K('LINEUP', '국내 라인업')}${H('국내는<br>젠틀몬스터 <span class="hl">16종</span>만')}
          <div class="rows">
            <div class="row"><div class="k">구성</div><div class="v">안경 2종 + 선글라스 4종 프레임<small>색·렌즈 조합으로 16종</small></div></div>
            <div class="row"><div class="k">색</div><div class="v">블랙 · 그레이 · 핑크 · 다크 레드 · 옐로우<small>렌즈는 투명 · 블랙 · 브라운</small></div></div>
            <div class="row"><div class="k">미국</div><div class="v">워비파커 포함 30종<small>젠틀몬스터는 449~489달러부터</small></div></div>
            <div class="row"><div class="k">반응</div><div class="v">1차 사전예약 몇 시간 만에 품절<small>11.27 2차 사전예약</small></div></div>
          </div>
          <div class="ask">${ICON.chat}<div><b>65만 원 AI 안경, 살 의향 있어요?</b><span>댓글로 이유와 함께 남겨주세요.</span></div></div>` },
        { t: 'paper', hint: '내 폰 종류를 눌러보세요', src: 'SOURCE · 위키트리 (2026.11, TechTimes·CNET 인용) · 구매 전 공식 확인', html: `${K('COMPATIBILITY', '내 폰 호환')}${H('내 폰이랑<br><span class="hl">될까</span>?')}
          <div class="pks phone" data-mod="pick">
            <div class="pk" role="button" tabindex="0"><span class="t">갤럭시</span><span class="p">S · S FE · Z</span><ul><li>One UI 9.0 이상, 빅스비는 갤럭시만</li></ul></div>
            <div class="pk" role="button" tabindex="0"><span class="t">아이폰</span><span class="p">13 Pro 이후</span><ul><li>일부 기능은 출시 땐 안드로이드만</li></ul></div>
            <div class="pk" role="button" tabindex="0"><span class="t">픽셀</span><span class="p">7 이후</span><ul><li>안드로이드 17 업데이트 필요</li></ul></div>
            <div class="pk" role="button" tabindex="0"><span class="t">그 밖의 안드로이드</span><span class="p">일부만</span><ul><li>모델별 지원 여부 확인 필요</li></ul></div>
          </div>
          <p class="note push">갤럭시와 연동해 일부 연산을 폰과 나눠 처리하는 구조예요(스플릿 컴퓨팅).</p>` },
        { t: 'dark', hint: '확인한 항목을 눌러 지워보세요. 이 기기에 저장돼요', src: 'SOURCE · 삼성전자 발표 (인사이트 2026.11.13), 디지털데일리 (2026.12.1)', html: `${K('BEFORE BUY', '사기 전에', '눌러서 체크')}${H('사기 전<br><span class="hl">6가지</span> 체크')}
          <div class="cks two big" data-mod="check">
            ${['내 폰 호환<small>모델·OS 버전 확인</small>', '도수 렌즈<small>일부 제품만 옵션</small>', '배터리 9시간<small>하루 종일 쓰기엔 빠듯할 수도</small>', '만 18세 이상<small>활성화 때 연령 확인</small>', '촬영 표시등<small>찍을 땐 바깥 LED가 켜져요</small>', '구매 매장<small>공식 스토어에서 확인</small>'].map((t) => `<div class="ck" role="button" tabindex="0"><i></i><span>${t}</span></div>`).join('')}
          </div>
          <p class="note push">LED를 가리면 카메라가 꺼지고, 안경을 벗으면 카메라도 자동으로 꺼져요.</p>` },
        { t: 'accent', html: SUM('AI 안경,<br>이것만 기억하세요', ['12월 10일 출시, 국내는 젠틀몬스터 16종 65만~70만 원', '화면 없이 제미나이와 음성으로, 번역·길 안내·촬영', '사기 전 내 폰 호환·도수 렌즈·배터리 9시간 확인'], '매장 가기 전에 꺼내보기', '안경 바꿀 때 된 친구에게 보내주세요', '출처: 삼성전자·젠틀몬스터 발표(인사이트·디지털데일리, 2026.11.13·12.1), 위키트리. 사양은 출시 때 바뀔 수 있어요.') },
      ],
      caption: `65만 원 젠틀몬스터에 AI가 들어갔다 🕶️

삼성전자·구글과 젠틀몬스터가 함께 만든 AI 안경 '인텔리전트 아이웨어'가 12월 10일 한국·미국에 동시 출시돼요.
국내 가격은 모델별 65만~70만 원(부가세 포함)이에요.

✔️ 무게 약 41g, 최대 9시간 (충전 케이스로 72시간)
✔️ 화면 없이 제미나이와 대화: 실시간 번역, 길 안내, 촬영
✔️ 국내는 젠틀몬스터 16종만
✔️ 내 폰이랑 될까? 호환 정리와 사기 전 체크리스트

💬 65만 원 AI 안경, 살 의향 있어요?

출처: 삼성전자·젠틀몬스터 발표(인사이트·디지털데일리), 위키트리

#젠틀몬스터 #AI안경 #스마트안경 #삼성전자 #제미나이`,
      checks: ['국내 구매처가 보도마다 달라요(젠틀몬스터 전국 매장 / 퍼블릭 프리뷰 5개 매장). 카드엔 "공식 스토어에서 확인"으로 적었어요.', '호환 기종(아이폰 13 Pro 이후, 갤럭시 One UI 9.0 이상, 픽셀 7 이후)은 외신을 인용한 위키트리 기사 기준이에요. 출시 때 공식 안내를 확인하세요.', '2번 카드 D-7은 12월 3일 기준이에요. 올리는 날 다시 뽑아야 해요.', '표지는 젠틀몬스터 공식 이미지예요(톱스타뉴스 게재).'],
      sources: [['인사이트 · 삼성전자 AI안경, 10일 국내 출시 (2026.11.13)', 'https://www.insight.co.kr/news/581854'], ['디지털데일리 · 젠틀몬스터 스마트 아이웨어 12월 한미 동시 출시 (2026.11.13)', 'https://www.ddaily.co.kr/page/view/2026111308533364674'], ['디지털데일리 · 인텔리전트 아이웨어 국내 5개 매장 체험 예약 (2026.12.1)', 'https://www.ddaily.co.kr/page/view/2026120117311623918'], ['위키트리 · 구글 AI 안경은 화면 없는 오디오형', 'https://www.wikitree.co.kr/articles/1174636'], ['톱스타뉴스 · 젠틀몬스터 AI 안경 12월 10일 출시 (표지 사진 게재)', 'https://www.topstarnews.net/news/articleView.html?idxno=16275329']],
    },
    /* ============ 테슬라 리얼리티 뷰 (+ 한국 FSD) ============ */
    {
      id: 'tesla', label: '테슬라 리얼리티 뷰', tag: 'TESLA UPDATE',
      pal: { ink: '#0F1012', paper: '#F1F0EB', accent: '#D7F64A', on: '#F1F0EB' },
      title: '테슬라 화면이 왜 드론샷처럼 보이지?',
      blurb: 'FSD v15의 리얼리티 뷰: 위에 카메라 없이 AI가 그린 화면의 원리, GTA 6 실제 화면과 비교, 한국에선 같은 HW4여도 미국산만 FSD가 되는 이유, 앞으로 지켜볼 일정. 5장.',
      cards: [
        { t: 'cover', chip: 'FSD v15 · 리얼리티 뷰', h: '테슬라 화면이<br>왜 <span class="hl">드론샷</span>처럼 보이지?', sub: '찍은 영상이 아니라 AI가 그린 화면이에요' },
        { t: 'paper', src: 'SOURCE · 머스크 X 설명 (파이낸스투데이 2026.11.24·한국경제 11.30), Teslarati, Electrek · 모델 크기는 보도 기준', html: `${K('HOW', '원리')}${H('차 위에 카메라도 없는데<br><span class="hl">어떻게</span> 위에서 보일까?')}
          <div class="rvfig">${RVFIG}</div>
          <div class="rows tight">
            <div class="row"><div class="k">원리</div><div class="v">찍은 영상이 아니라 AI가 그린 화면<small>차 카메라가 본 도로·차·사람을 초당 36프레임으로 새로 그려요</small></div></div>
            <div class="row"><div class="k">두 AI</div><div class="v">운전하는 AI와 '눈'을 같이 써요<small>같은 시각 정보로 운전 AI(약 30억)·그림 AI(약 10억 파라미터)가 따로 일해요</small></div></div>
            <div class="row"><div class="k">받는 차</div><div class="v">FSD v15를 쓰는 HW4 차<small>11.21 미국부터, 12월 확대 예정 · 한국은 일정 없음</small></div></div>
          </div>` },
        { t: 'dark', src: 'PHOTO · 위: Rockstar Games 공식 스크린샷 (rockstargames.com) · 아래: 테슬라 공식 영상 화면 (한국경제 게재)', html: `${K('VS', 'GTA 6 vs 테슬라')}${H('머스크도 "GTA 같다"<br>나란히 <span class="hl">놓고</span> 보면')}
          <div class="duo">
            <figure><img src="photos/tesla/gta6.jpg" alt="GTA 6 공식 스크린샷. 밤의 바이스시티 주유소와 도로를 위에서 내려다본 장면"><figcaption><b>GTA 6 · 게임</b><span>사람이 만든 3D 세계를 게임 엔진이 그려요</span></figcaption></figure>
            <figure><img src="photos/tesla/reality.jpg" alt="테슬라 리얼리티 뷰 화면. 밤의 도시 도로를 달리는 내 차를 뒤쪽 위에서 본 장면"><figcaption><b>테슬라 · 실제 도로</b><span>게임 엔진 없이 AI가 카메라를 보고 그려요</span></figcaption></figure>
          </div>
          <p class="note push">V14까지는 주변 차가 회색 상자로만 보였어요. GTA 6는 11월 19일 출시된 게임이에요.</p>` },
        { t: 'paper', src: 'SOURCE · 국토교통부 설명 (ZDNet·EBN 2026.11.20~21), MBC, 테슬라코리아 공지 (보도), 블로터', html: `${K('KOREA', '한국 테슬라는?')}${H('같은 컴퓨터인데<br><span class="hl">미국산</span>만 된다')}
          <div class="uc">
            <div class="y"><span class="o">미국산</span><b class="m">모델 S·X<br>사이버트럭</b><div class="s"><span>컴퓨터</span><b>HW4</b></div><div class="s"><span>만든 곳</span><b class="ko">미국</b></div><div class="verdict">FSD 가능</div></div>
            <div class="n"><span class="o">중국산</span><b class="m">모델 3·Y<small>상하이 · 최근 출고분</small></b><div class="s"><span>컴퓨터</span><b>HW4</b></div><div class="s"><span>만든 곳</span><b class="ko">중국</b></div><div class="verdict">FSD 불가</div></div>
          </div>
          <p class="eq"><b>컴퓨터는 똑같이 HW4(AI4)</b>, 다른 건 만든 나라뿐이에요</p>
          <div class="qt sm"><span>왜 중국산은 안 돼?</span><b>FSD가 국내 기준에 안 맞아서</b><p>미국산은 한미 FTA로 미국 안전기준을 인정받아요. 중국산은 따로 특례가 필요해 10.22 신청 → 11.20 보완 요청을 받았어요(반려 아님).</p></div>
          <p class="note push">리얼리티 뷰(v15)는 미국산도 국내 일정이 없어요. 미국산 모델 3·Y(HW3)는 v14 Lite까지만 받아요.</p>` },
        { t: 'accent', src: 'SOURCE · 국토교통부 설명 (ZDNet·EBN), 블로터, 머스크 X (Tesla North 11.27·Tesla Oracle 11.21) · 2026.12.3 기준', html: `${K('NEXT', '앞으로 볼 것')}${H('이제 지켜볼<br><span class="hl">네 가지</span>')}
          <div class="tl tight">
            <div class="rv open"><div class="d ko">12월 초<small>한국</small></div><div class="bd"><div class="rv-h">중국산 FSD 특례 보완 서류</div><div class="rv-b"><div><p>15일 안에 내기로 했어요. 이후 자동차안전연구원이 정밀 검토해요.</p></div></div></div></div>
            <div class="rv open"><div class="d ko">곧<small>미국</small></div><div class="bd"><div class="rv-h">화면 속 빈자리를 누르면 그 자리로</div><div class="rv-b"><div><p>머스크가 11.27에 "1~2주 안"이라고 예고했어요.</p></div></div></div></div>
            <div class="rv open"><div class="d ko">12월<small>미국</small></div><div class="bd"><div class="rv-h">v15 와이드 릴리스</div><div class="rv-b"><div><p>홀리데이 업데이트와 함께 확대 예정이에요(머스크).</p></div></div></div></div>
            <div class="rv open"><div class="d ko">미정<small>한국</small></div><div class="bd"><div class="rv-h">리얼리티 뷰 국내 배포</div><div class="rv-b"><div><p>테슬라코리아 발표는 아직 없어요.</p></div></div></div></div>
          </div>
          <div class="save push">${ICON.mark}<div><b>국내 소식 나오면 꺼내보기</b><span>테슬라 타는 친구에게 보내주세요</span></div></div>` },
      ],
      caption: `테슬라 화면이 왜 드론샷처럼 보이지? 🚗

테슬라가 11월 21일 미국에서 FSD v15를 배포하면서 '리얼리티 뷰'를 선보였어요.
차 위에 카메라가 없는데도 위에서 내려다본 것처럼 보이는 건, 찍은 영상이 아니라 AI가 매 순간 그린 화면이라서예요.

✔️ 원리: 차 카메라가 본 걸 AI가 초당 36프레임으로 다시 그려요
✔️ GTA 6 실제 화면과 나란히 비교 (머스크도 "GTA 같다")
✔️ 받는 차: FSD v15를 쓰는 HW4 차, 미국부터 → 12월 확대 예정
✔️ 한국: 같은 HW4여도 FSD는 미국산 모델 S·X·사이버트럭만 가능, 중국산 모델 3·Y는 불가
✔️ 앞으로: 12월 초 중국산 특례 보완 서류, 곧 '화면 눌러 이동', 12월 v15 미국 확대

📌 국내 업데이트 소식 나오면 다시 보려고 저장해두세요.

* 2026년 12월 3일 기준이에요. 리얼리티 뷰(v15)는 국내 배포 일정이 아직 없어요. 감독형 FSD는 운전자가 계속 주시해야 하는 레벨 2 기능이에요.
출처: 머스크 X 설명(파이낸스투데이·한국경제), Electrek, Teslarati, 국토교통부 설명(ZDNet·EBN), Rockstar Games

#테슬라 #리얼리티뷰 #FSD #GTA6 #모델Y`,
      checks: ['표지와 3번 카드 아래 사진은 테슬라 공식 영상 화면으로 보이는 이미지예요(한국경제 기사 게재). 저작권은 테슬라에 있어요. 직접 쓰신 원본 영상 캡처가 있으면 그걸로 바꾸면 3번 카드 화질이 더 좋아져요(지금은 기사 사진을 2배 가까이 확대).', '3번 카드 위 사진은 Rockstar Games 공식 GTA 6 스크린샷(Vice City 22)이에요. 저작권은 Rockstar Games에 있어요.', '4번 카드 "중국산 HW4"는 최근 출고분 기준이에요. 예전 상하이산은 HW3예요. HW와 상관없이 중국산은 FSD가 막혀 있어요(MBC·보도).', '모델 크기(운전 AI 약 30억·그림 AI 약 10억 파라미터)와 초당 36프레임은 머스크 설명을 정리한 보도(Teslarati, 한국경제) 기준이에요. 테슬라 공식 문서는 없어요.', 'FSD 없이 리얼리티 뷰만 쓸 수 있는지는 발표가 없어요. 카드엔 "FSD v15에 들어 있다"로만 적었어요.', '12월 와이드 릴리스는 머스크 발언이고 날짜는 미정이에요.', "5번 카드 '곧'(화면 속 빈자리 누르면 이동)은 머스크 예고뿐이고 12.3 기준 배포 확인이 안 됐어요. '12월 초' 보완 서류는 15일 기한을 11.20부터 센 추정이에요.", "'2023년 이후 일부 모델 Y'는 한국경제 보도 기준이에요(HW4 탑재 시점).", "공단 보완 의견 전달일은 대부분 11월 20일, 일부 22일로 보도됐어요. 20일로 적었어요.", '국내 미국산 HW4 모델 3·Y가 있는지는 확인하지 못해 표에서 뺐어요.'],
      sources: [['Rockstar Games · GTA VI 공식 사이트 (3번 카드 스크린샷)', 'https://www.rockstargames.com/VI'], ['한국경제 · 3년 전 나온 차인데 최신 AI가 쌩쌩…테슬라의 비결은? (2026.11.30, 표지 사진 게재)', 'https://www.hankyung.com/article/202611307878i'], ['파이낸스투데이 · 테슬라, AI 기반 자율주행 신기술 공개 (2026.11.24)', 'https://www.fntoday.co.kr/news/articleView.html?idxno=399886'], ['Electrek · Tesla launches FSD v15 (2026.11.21)', 'https://electrek.co/2026/11/21/tesla-fsd-v15-rollout-25x-safety-reality-view/'], ['Teslarati · FSD v15 first-hand look at Reality View', 'https://www.teslarati.com/tesla-full-self-driving-v15-first-hand-look-at-reality-view-new-features/'], ['Teslarati · Reality View 지연 문제와 머스크 답변', 'https://www.teslarati.com/tesla-fsd-v15s-reality-drive-one-complaint-musk-solution/'], ['Tesla North · Reality View tap-to-go (2026.11.27)', 'https://teslanorth.com/2026/11/27/tesla-fsd-v15-reality-view-tap-to-go/'], ['Tesla Oracle · v15 wide release with Holiday Update', 'https://www.teslaoracle.com/2026/11/21/tesla-fsd-v15-to-go-wide-release-with-the-2026-holiday-update-and-mind-bending-reality-renders-in-december-says-musk/'], ['Not a Tesla App · FSD v15 rolls out to Model Ys', 'https://www.notateslaapp.com/news/5092/tesla-fsd-v15-rolls-out-to-model-ys-without-front-bumper-cameras'], ['MBC · 리얼리티뷰 후기, 한국 여전히 그림의 떡', 'https://imnews.imbc.com/news/2026/world/article/6867864_36925.html'], ['김한용의모카 · 리얼리티 뷰 원리', 'https://www.mocar.kr/news/articleView.html?idxno=1697'], ['ZDNet Korea · 테슬라 FSD 특례 심사 제동 (2026.11.21)', 'https://zdnet.co.kr/view/?no=20261121002210'], ['EBN · 국토부, 테슬라 FSD 서류 보완 요구', 'https://www.ebn.co.kr/news/articleView.html?idxno=1732530'], ['블로터 · 테슬라코리아, FSD 특례 서류 15일 내 보완 수용', 'https://www.bloter.net/news/articleView.html?idxno=679283'], ['네이트(뉴스) · 국내 모델3·Y에 FSD v14 Lite 배포 (2026.7.10)', 'https://news.nate.com/view/20260710n11709'], ['토픽트리 · 중국산 테슬라 FSD 이용 불가 이유', 'https://topictree.co.kr/automobiles/news/tesla-china-made-model-3-y-korea-fsd-unavailable/']],
    },
    /* ============ 듄: 파트3 vs 어벤져스: 둠스데이 (12.16 한국 동시 개봉) ============ */
    {
      id: 'dunesday', label: '듄 vs 둠', tag: 'BOX OFFICE',
      pal: { ink: '#0B0C0A', paper: '#F2EEE6', accent: '#F0B43C', on: '#F2EEE6' },
      title: '12월 16일, 듄 vs 둠 같은 날 붙는다',
      blurb: '듄: 파트3와 어벤져스: 둠스데이가 12월 16일 한국에서 같은 날 전 세계 최초 개봉. 두 영화 차이, 어벤져스가 IMAX에서 못 보는 이유와 상영관 고르는 법, 예매 현황과 예습 리스트. 4장.',
      cards: [
        { t: 'cover', chip: '듄: 파트3 vs 어벤져스: 둠스데이', h: '<span class="d">12월 16일</span><br><span class="hl">같은 날</span> 붙는다', sub: '듄 vs 둠, 한국에서 전 세계 최초 개봉' },
        { t: 'dark', src: 'SOURCE · 배급사 발표 (톱스타뉴스) · PHOTO · 워너브러더스코리아 예고편 · 디즈니코리아', html: `${K('WHAT', '뭐가 다를까')}${H('같은 날 개봉,<br><span class="hl">완전히 다른</span> 두 영화')}
          <div class="dd2">
            <div class="du"><img class="sc" src="photos/dunesday/scene_dune.jpg" alt="듄: 파트3 예고편 속 폴 아트레이데스"><span class="tg">듄: 파트3</span><b class="one">3부작 마지막 편</b><dl>
              <dt>이야기</dt><dd>사막의 구원자는 황제가 됐다.<br>그리고 연인의 칼끝이 그를 겨눈다.</dd>
              <dt>볼 포인트</dt><dd>19년 뒤의 아라키스.<br>메시아의 끝은 구원일까, 몰락일까.</dd></dl></div>
            <div class="av"><img class="sc" src="photos/dunesday/scene_doom.jpg" alt="어벤져스: 둠스데이 속 닥터 둠"><span class="tg">어벤져스: 둠스데이</span><b class="one">엔드게임 후 7년 만</b><dl>
              <dt>이야기</dt><dd>아이언맨이 떠난 지 7년.<br>그 얼굴이 가면을 쓰고 돌아왔다. 이번엔 적으로.</dd>
              <dt>볼 포인트</dt><dd>흩어진 우주의 영웅들이 다시 모인다.<br>상대는 단 한 명, 닥터 둠.</dd></dl></div>
          </div>
          </div>` },
        { t: 'paper', src: 'SOURCE · 톱스타뉴스 (2026.11.24·12.1·12.3), 할리우드 리포터 · 상영 포맷은 배급사 발표 기준', html: `${K('IMAX', '어디서 볼까')}${H('어벤져스는<br><span class="hl">IMAX</span>에서 못 본다')}
          <div class="ddx">
            <div class="on"><span class="tg">듄: 파트3</span><b class="v">IMAX 상영</b><p>IMAX · 4DX · 돌비 시네마</p></div>
            <div class="no"><span class="tg">어벤져스: 둠스데이</span><b class="v">IMAX 없음</b><p>4DX · ScreenX · 돌비 시네마 · <span class="nw">인피니티 비전</span></p></div>
          </div>
          <div class="qt sm"><span>왜 못 잡았어?</span><b>듄이 IMAX관을 먼저 잡았어요</b><p>듄이 12월 개봉을 먼저 정했고, 어벤져스는 5월에서 12월로 미루다 자리를 못 구했어요. 북미에서도 듄이 IMAX를 3주 독점해요.</p></div>` },
        { t: 'accent', src: 'SOURCE · 롯데시네마·메가박스·CGV 이벤트 안내 (톱스타뉴스 2026.11.24·11.26·12.2), 톱스타뉴스 12.4', html: `${K('CHECK', '보기 전에')}${H('예매 전<br><span class="hl">이것만</span> 챙기세요')}
          <div class="ddtl"><span class="h">개봉 전 챙길 일정</span>
            <div><b>~12.9</b><p>롯데시네마 듄3 시사회 응모<small>12.15(화) 19:30 월드타워 광음시네마 · 롯데시네마 앱</small></p></div>
            <div><b>~12.15</b><p>메가박스 듄3 얼리버드<small>15일까지 유료 예매 + 29일까지 관람하면 굿즈·포인트 추첨</small></p></div>
            <div><b>~12.15</b><p>CGV IMAX 「듄: 파트2 특별판」<small>파트3 미리보기 포함 · A3 포스터 선착순 (9일부터 용산만)</small></p></div>
          </div>
          <div class="ddprep"><span class="h">예습하면 좋은 작품</span>
            <div><span class="tg">듄</span><p>「듄」·「듄: 파트2」</p></div>
            <div><span class="tg">어벤져스</span><p>「엔드게임」·「판타스틱4: 새로운 출발」·「썬더볼츠*」·「로키」 시즌2</p></div>
          </div>
          <div class="ddvs push"><div class="q">너는 <i class="du">듄파</i>? <i class="av">둠파</i>?</div><div class="r">${ICON.send}<div><b>같이 볼 사람한테 보내서 정하기</b><span>저장해두면 예매할 때 일정 그대로 챙길 수 있어요</span></div></div></div>` },
      ],
      caption: `12월 16일, 듄 vs 둠 같은 날 붙는다 🎬

듄: 파트3와 어벤져스: 둠스데이가 한국에서 같은 날, 전 세계 최초로 개봉해요. 북미(18일)보다 이틀 빨라요.

✔ 듄: 파트3: 3부작 마지막 편, 황제가 된 폴과 그에게 맞서는 챠니
✔ 어벤져스: 둠스데이: 엔드게임 후 7년 만, 로버트 다우니 주니어가 닥터 둠으로
✔ IMAX는 듄만 상영해요. 어벤져스는 4DX·ScreenX·돌비 시네마·인피니티 비전(디즈니 인증관, 롯데시네마 광음시네마)으로
✔ 개봉 전 챙길 것: 롯데시네마 시사회 응모(~12.9), 메가박스 얼리버드(~12.15), CGV 파트2 특별판(~12.15)

너는 듄파? 둠파? 같이 볼 사람한테 보내서 정해보세요.
예매 전에 저장해두면 일정 그대로 챙길 수 있어요.

* 이벤트는 극장 사정에 따라 바뀔 수 있어요. 각 극장 앱에서 확인하세요.
📸 2장 장면: 워너브러더스코리아 예고편 · 디즈니코리아
출처: 톱스타뉴스, 할리우드 리포터

#듄파트3 #어벤져스둠스데이 #듄스데이 #IMAX #12월개봉영화`,
      checks: ['표지는 닥터 둠(디즈니코리아 공식 포스터)과 폴(보내주신 「듄: 파트3」 정면 스틸)을 얼굴 중심선에서 반반 합성한 이미지예요. 저작권은 각 배급사에 있어요. 요청대로 카드 하단 사진 출처는 빼고 캡션에만 적었어요.', '폴 정면 스틸의 원래 출처(배급사 보도자료·기사 링크)를 알려주시면 캡션 크레딧을 정확히 고칠게요.', '4번 카드 이벤트는 톱스타뉴스 보도와 극장 공지 이미지 기준이에요. 올리기 전 각 극장 앱에서 마감일을 확인하세요.', '2번 카드 장면 사진은 배급사 공식 이미지(톱스타뉴스 게재)예요.', "듄 IMAX 3주 독점은 북미 기준(할리우드 리포터 등)이에요. 국내는 '어벤져스가 IMAX 상영을 하지 않는다'까지만 확인됐어요.", '듄: 파트3 상영 시간은 국내 보도(150분)와 IMAX 미국 사이트(2시간 20분)가 달라서 카드에 넣지 않았어요. 어벤져스 상영 시간·등급도 아직 확인이 안 돼요.', '예습 리스트(어벤져스)는 톱스타뉴스 정리(12.4) 기준이에요.'],
      sources: [['톱스타뉴스 · 듄3·어벤져스 둠스데이 같은 날 개봉 (2026.11.3, 디즈니코리아 포스터 게재)', 'https://www.topstarnews.net/news/articleView.html?idxno=16266823'], ['톱스타뉴스 · 듄: 파트3 예매 오픈 1위 (2026.11.25)', 'https://www.topstarnews.net/news/articleView.html?idxno=16285235'], ['톱스타뉴스 · 듄3 내한 불발, 아이맥스 선점 (2026.12.1)', 'https://www.topstarnews.net/news/articleView.html?idxno=16290635'], ['톱스타뉴스 · 어벤져스 둠스데이 예매율 2위 출발, 특별관 전략 (2026.12.3)', 'https://www.topstarnews.net/news/articleView.html?idxno=16292609'], ['톱스타뉴스 · 어벤져스 둠스데이 예매 24만, 객단가는 듄 (2026.12.4)', 'https://topstarnews.net/news/articleView.html?idxno=16292866'], ['톱스타뉴스 · 둠스데이 예매 30만, 보기 전 알아둘 작품 (2026.12.4)', 'https://www.topstarnews.net/news/articleView.html?idxno=16293139'], ['톱스타뉴스 · 듄: 파트2 특별판 IMAX 재개봉 (2026.11.26)', 'https://www.topstarnews.net/news/articleView.html?idxno=16287362'], ['톱스타뉴스 · 듄: 파트3 예매 오픈, 상영 포맷 (2026.11.24)', 'https://www.topstarnews.net/news/articleView.html?idxno=16284972'], ['이코노믹리뷰 · 둠스데이 예매 46만명·점유율 55.8% (2026.12.6)', 'https://www.econovill.com/news/articleView.html?idxno=759728'], ['The Hollywood Reporter · Avengers: Doomsday tracking vs Dune: Part Three', 'https://www.hollywoodreporter.com/movies/movie-news/avengers-doomsday-box-office-tracking-dune-part-three-1236763223/'], ['머니투데이 · 12월 16일 한국 극장가 정면대결', 'https://www.mt.co.kr/entertainment/2026/10/29/2026102911187287538']],
    },
    /* ============ 12월 서울 연말 팝업 지도 ============ */
    {
      id: 'popmap', label: '연말 팝업 지도', tag: 'YEAR-END MAP',
      pal: { ink: '#0D1530', paper: '#F5EFE6', accent: '#FF5A3C', on: '#F5EFE6' },
      title: '12월 서울 연말 팝업 지도, 11곳 한 장에',
      blurb: '성수·여의도·잠실·명동·광화문의 연말 팝업과 크리스마스 마켓 11곳. 기간, 장소, 예약 필요 여부, 날짜별 개막·종료 일정. 6장.',
      cards: [
        { t: 'cover', foot: 'MAP · 통계청 행정구역 경계(2013) · 위치는 대략', chip: '12월 서울 · 11곳 · 예약 정보까지', h: '연말 팝업<br><span class="hl">지도</span> 한 장', sub: '성수 · 여의도 · 잠실 · 명동 · 광화문' },
        { t: 'paper', html: `${K('성수', '3 SPOTS')}${H('성수는<br><span class="hl">하루 코스</span>로')}
          <div class="pm">
            <div class="pmr"><img class="th" src="photos/popmap/hp.jpg" alt="도쿄 해리포터 스튜디오의 호그와트 특급 열차 (자료 사진)"><div><b class="d">12.17<small>~27.6.20</small></b><p class="n">해리포터 호그와트 특별전</p><p class="w">더서울라이티움 · 10:00~19:00</p><p class="k">호그와트 특급 열차·대연회장·금지된 숲 재현, 한정판 굿즈</p><div class="tg"><span class="ry">예매</span><span class="">성인 35,000원</span></div></div></div>
            <div class="pmr"><img class="th" src="photos/popmap/chanel.jpg" alt="샤넬 홀리데이 팝업 포토월의 에스파 카리나"><div><b class="d">~12.31</b><p class="n">샤넬 홀리데이 팝업</p><p class="w">성수이로7가길 9 · 11:00~20:00</p><p class="k">생모리츠 설산 산장 콘셉트, 홀리데이 한정 제품</p><div class="tg"><span class="ok">현장 등록 가능</span><span class="">카카오톡 채널 예약</span></div></div></div>
            <div class="pmr"><img class="th" src="photos/popmap/skt.jpg" alt="화이트 보물트리 공식 포스터 속 유물"><div><b class="d">~1.24</b><p class="n">SKT 화이트 보물트리</p><p class="w">T팩토리 성수 야외 마당 · 11:00~19:30</p><p class="k">국립박물관 유물로 꾸민 트리, 인증하면 한정 오너먼트</p><div class="tg"><span class="ok">바로 입장</span></div></div></div>
          </div>` },
        { t: 'dark', html: `${K('여의도', '더현대 서울 5층')}${H('더현대는<br><span class="hl">예약</span>이 먼저')}
          <div class="pm">
            <div class="pmr"><img class="th" src="photos/popmap/hvil.jpg" alt="더현대 서울 H빌리지 뉴욕 거리"><div><b class="d">~12.31</b><p class="n">크리스마스 빌리지</p><p class="w">5층 사운즈 포레스트</p><p class="k">1980년대 뉴욕 거리 재현, 노란 택시까지</p><div class="tg"><span class="ry">더현대Hi 앱 예약</span><span class="ok">현장 웨이팅</span></div></div></div>
            <div class="pmr"><img class="th" src="photos/popmap/chii.jpg" alt="치이카와 클리닉 팝업 공식 이미지"><div><b class="d">~1.10</b><p class="n">치이카와 클리닉</p><p class="w">5층 웨이브 서울 · 평일 10:30~20:00</p><p class="k">12.11~1.10 입장분 2차 예약은 12.7에 열렸어요</p><div class="tg"><span class="ry">100% 사전예약</span><span class="">팝콘D플레이</span></div></div></div>
          </div>
          <div class="pmn"><b>12.18(금)</b> 더현대 서울 휴점 · <b>1.1</b> 치이카와 휴무</div>` },
        { t: 'paper', html: `${K('잠실·명동', '4 SPOTS')}${H('밤에 가야<br><span class="hl">예쁜</span> 곳')}
          <div class="pm">
            <div class="pmr"><img class="th" src="photos/popmap/market.jpg" alt="롯데타운 크리스마스 마켓 전경"><div><b class="d">~1.3</b><p class="n">롯데타운 크리스마스 마켓</p><p class="w">잠실 월드파크 · 11:30~22:00</p><p class="k">19세기 영국 겨울 마을 콘셉트, 잠실의 대표 마켓</p><div class="tg"><span class="ok">무료 · 현장 대기</span><span class="">패스트패스 15,000원</span></div></div></div>
            <div class="pmr"><img class="th" src="photos/popmap/ssg.jpg" alt="신세계스퀘어 크리스마스 영상"><div><b class="d">~1.31</b><p class="n">신세계 본점 크리스마스</p><p class="w">외벽 영상 매일 17:00~24:00 · 홀리데이 마켓 ~12.31</p><p class="k">곰이 화면 밖으로 튀어나오는 3분 40초 3D 영상</p><div class="tg"><span class="ok">무료</span></div></div></div>
            <div class="pmr"><img class="th" src="photos/popmap/lotl.jpg" alt="롯데타운 라이트 미디어파사드"><div><b class="d">12.1~</b><p class="n">롯데타운 라이트</p><p class="w">롯데백화점 본점 영플라자 외벽</p><p class="k">가로 77m 초대형 미디어파사드, 신세계 맞은편</p><div class="tg"><span class="ok">무료</span><span class="new">올해 처음</span></div></div></div>
            </div>
          </div>` },
        { t: 'dark', html: `${K('광화문·청계천', '12.11 개막')}${H('이번 주 금요일<br><span class="hl">새로 열려요</span>')}
          <div class="pm">
            <div class="pmr"><img class="th" src="photos/popmap/gwm.jpg" alt="광화문 마켓 전경 (지난해)"><div><b class="d">12.11<small>~1.10</small></b><p class="n">광화문 마켓</p><p class="w">광화문광장 남측 · 세종로공원</p><p class="k">15m 대형 트리, 스탬프 다 모으면 루돌프 회전목마 무료</p><div class="tg"><span class="ok">무료</span><span class="new">NEW</span></div></div></div>
            <div class="pmr"><img class="th" src="photos/popmap/lantern.jpg" alt="서울빛초롱축제 등 조형물"><div><b class="d">12.11<small>~1.31</small></b><p class="n">서울빛초롱축제</p><p class="w">청계광장~삼일교</p><p class="k">100m 빛 터널을 걸어서 지나가는 겨울 빛축제</p><div class="tg"><span class="ok">무료</span><span class="new">역대 최장 52일</span></div></div></div>
          </div>
          <div class="pmn">마켓 운영 <b>일~목 17:30~22:00</b> · 금·토 22:30까지 · <b>12.31은 자정 넘어 0:30까지</b></div>` },
        { t: 'accent', html: `${K('CALENDAR', '날짜로 보기')}${H('놓치기 전에<br><span class="hl">이것만</span> 기억')}
          <div class="pmc">
            <div><b>12.11</b><p>광화문 마켓 · 서울빛초롱 개막</p></div>
            <div><b>12.17</b><p>해리포터 특별전 개막</p></div>
            <div class="x"><b>12.31</b><p>끝: 샤넬 · 더현대 빌리지 · 신세계 마켓</p></div>
            <div class="x"><b>1.3</b><p>끝: 롯데타운 크리스마스 마켓</p></div>
            <div class="x"><b>1.10</b><p>끝: 광화문 마켓 · 치이카와 클리닉</p></div>
          </div>
          <div class="ddvs push"><div class="q">이번 연말, <i class="du">누구랑</i> 갈래?</div><div class="r">${ICON.send}<div><b>같이 갈 사람한테 보내서 코스 정하기</b><span>저장해두면 갈 때 기간·예약 다시 안 찾아봐도 돼요</span></div></div></div>` },
      ],
      caption: `12월 서울 연말 팝업 지도, 11곳 한 장에 🎄

성수·여의도·잠실·명동·광화문, 지역별로 묶었어요. 기간이랑 예약 필요한지까지 같이 적었어요.

📍 성수: 해리포터 호그와트 특별전(12.17 개막), 샤넬 홀리데이 팝업(~12.31), SKT 화이트 보물트리(~1.24)
📍 여의도 더현대: 크리스마스 빌리지(~12.31), 치이카와 클리닉(~1.10, 100% 사전예약)
📍 잠실·명동: 롯데타운 크리스마스 마켓(~1.3), 신세계스퀘어 영상(~1.31), 롯데타운 라이트, 신세계 홀리데이 마켓(~12.31)
📍 광화문·청계천: 광화문 마켓(12.11~1.10), 서울빛초롱축제(12.11~1.31)

이번 연말 누구랑 갈래? 같이 갈 사람한테 보내서 코스 정해보세요.
저장해두면 갈 때 기간·예약 다시 안 찾아봐도 돼요.

* 운영 시간과 예약은 현장 사정에 따라 바뀔 수 있어요. 가기 전에 각 공식 채널에서 확인하세요.
📸 사진: 해리포터 = 도쿄 해리포터 스튜디오 자료 사진(Jeremy Thompson, CC BY 2.0) · 샤넬 = 톱스타뉴스 · 보물트리 = SKT 포스터 · H빌리지 = ZDNet Korea · 치이카와 = 대원미디어 · 롯데타운 마켓 = 롯데백화점 · 신세계스퀘어 = 신세계백화점(파이낸셜뉴스) · 롯데타운 라이트 = 롯데백화점(파이낸셜뉴스) · 광화문 마켓·빛초롱 = 서울관광재단(헤럴드경제, 지난해 모습 포함)
지도: 통계청 행정구역 경계(2013)
출처: 서울관광재단 발표(아주경제·이뉴스투데이), 신세계백화점 뉴스룸, 롯데월드타워·롯데백화점 공지, 한스경제, 넥스트데일리, 이코노미스트, ZDNet Korea

#연말팝업 #크리스마스마켓 #성수팝업 #광화문마켓 #서울데이트`,
      checks: ['표지 지도는 통계청 행정구역 경계(2013, southkorea/seoul-maps)로 실제 서울 구 모양과 한강을 그렸어요. 핀은 실제 좌표 기준이에요.', '해리포터 특별전은 12.17 개막 전이라 현장 사진이 없어요. 도쿄 해리포터 스튜디오의 호그와트 특급 열차 사진(Jeremy Thompson, CC BY 2.0)을 자료 사진으로 썼어요.', '샤넬 썸네일은 팝업 공간 사진을 못 찾아서 오픈 포토월의 카리나 사진(톱스타뉴스)을 썼어요. 보물트리는 트리 사진에 참석자 얼굴이 함께 나와서 공식 포스터 속 유물 부분을 잘라 썼어요.', '광화문 마켓·빛초롱은 12.11 개막 전이라 지난해 사진(서울관광재단 제공, 헤럴드경제)이에요. 관람객 얼굴이 안 보이는 컷으로 골랐어요.', '해리포터 특별전 가격(성인 35,000원)과 예매처(NOL 티켓·카카오 예약하기)는 블로그 정리 기준이에요. 올리기 전 공식 예매처에서 확인하세요. 얼리버드 가격은 자료마다 달라서 뺐어요.', '더현대 크리스마스 빌리지 예약 차수는 자료마다 달라서 \'더현대Hi 앱 예약 + 현장 웨이팅\'까지만 적었어요. \'오픈 30분 만에 마감\'은 작년 1차 예약 기준(ZDNet)이에요.', '롯데타운 라이트는 12.1 점등까지만 확인됐고 운영 시간은 못 찾아서 비웠어요.', '태연 팝업(12.1~7)은 이미 끝나서 뺐어요. 올리브영·UGG 성수 팝업은 블로그에만 나와서 뺐어요.', '샤넬 예약은 카카오톡 채널 사전예약 + 현장 등록 가능(복수 기사) 기준이에요.'],
      sources: [['도쿄 해리포터 스튜디오 호그와트 특급 열차 · Jeremy Thompson / Wikimedia Commons, CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Warner_Bros._Studio_Tour_Tokyo_-_The_Making_of_Harry_Potter.jpg'], ['톱스타뉴스 · 샤넬 홀리데이 포토월 (2026.11)', 'https://www.topstarnews.net/news/articleView.html?idxno=16279948'], ['ZDNet Korea · 더현대서울 H빌리지 가보니 (2026.11.9)', 'https://zdnet.co.kr/view/?no=20261109111004'], ['톱스타뉴스 · 치이카와 클리닉 팝업 (공식 이미지)', 'https://www.topstarnews.net/news/articleView.html?idxno=16274844'], ['파이낸셜뉴스 · 신세계스퀘어 크리스마스 영상 (2026.11.5)', 'https://www.fnnews.com/news/202611050955383506'], ['파이낸셜뉴스 · 롯데타운 라이트 (2026.11.26)', 'https://www.fnnews.com/news/202611261827594655'], ['헤럴드경제 · 지난해 빛초롱축제·광화문마켓 (2025.12)', 'https://biz.heraldcorp.com/article/10636369'], ['헤럴드경제 · K-보물길 보물트리 포스터', 'https://biz.heraldcorp.com/article/10943547'], ['통계청 행정구역 경계 2013 (southkorea/seoul-maps)', 'https://github.com/southkorea/seoul-maps'], ['아주경제 · 서울빛초롱축제·광화문 마켓 11일 동시 개최 (2026.12.4)', 'https://www.ajunews.com/view/20261204093918902'], ['이뉴스투데이 · 빛초롱축제·광화문 마켓 동시 개막', 'http://www.enewstoday.co.kr/news/articleView.html?idxno=2500639'], ['신세계그룹 뉴스룸 · 신세계스퀘어 크리스마스 영상 6일 공개', 'https://www.shinsegaegroupnewsroom.com/shinsegae-christmas-reveals-landmark-square/'], ['더퍼블릭 · 신세계 홀리데이 마켓 확대', 'https://www.thepublic.kr/news/articleView.html?idxno=325162'], ['롯데월드타워 이벤트', 'https://www.lwt.co.kr/ko/event/all.do?category=all'], ['ZDNet Korea · 백화점 3사 연말 볼거리 경쟁 (2026.10.26)', 'https://zdnet.co.kr/view/?no=20261026162911'], ['한스경제 · 성수동고릴라 12월 성수 팝업 (2026.11.30)', 'http://www.hansbiz.co.kr/news/articleView.html?idxno=888626'], ['넥스트데일리 · 샤넬 21일부터 성수동 홀리데이 팝업', 'https://www.nextdaily.co.kr/news/articleView.html?idxno=255175'], ['이코노미스트 · SKT T팩토리 성수 화이트 보물트리', 'https://economist.co.kr/article/view/ecn202611200029'], ['팝가 · 치이카와 클리닉 더현대 서울', 'https://popga.co.kr/content/magazine/587'], ['더현대 서울 크리스마스 빌리지', 'https://hi.thehyundai.com/contents/780956'], ['make2t · 해리포터 호그와트 특별전 예매 (블로그)', 'https://www.make2t.kr/2026/10/harry-potter-hogwarts-exhibition-booking.html']],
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
    tax: { src: 'photos/tax/bg_office.jpg', pos: '50% 50%', labels: [], overlay: '<img class="meme-cut myungsoo nat" src="photos/tax/myungsoo_nat.png" alt="무한도전 박명수 \'늦었다고 생각할 때가 진짜 너무 늦었다\' 장면">', credit: 'Bench Accounting (Unsplash) / Wikimedia Commons, CC0 · 짤: MBC 〈무한도전〉 방송 화면', page: C + 'Man_at_a_laptop_in_an_office_(Unsplash).jpg', what: '노트북으로 일하는 사람 (자료 사진) + MBC 무한도전 방송 화면' },
    leave: { src: 'photos/leave/cover.jpg', pos: '50% 50%', labels: [{ x: 640, y: 200, t: '119일', s: '2027 직장인 쉬는 날' }, { x: 64, y: 560, t: '연휴 10번', s: '3일 이상' }], credit: 'Brooke Lark (Unsplash) / Wikimedia Commons, CC0', page: C + 'Calendar_Year_(Unsplash).jpg', what: '1월 달력 (자료 사진)' },
    habit: { src: 'photos/habit/cover.jpg', pos: '50% 50%', labels: [{ x: 640, y: 210, t: '평균 66일', s: 'UCL 실험 (2009)' }, { x: 64, y: 330, t: '18~254일', s: '사람마다 달라요' }], credit: 'Hope House Press (Unsplash) / Wikimedia Commons, CC0', page: C + 'Planning_over_coffee_(Unsplash).jpg', what: '노트와 커피 (자료 사진)' },
    recap: { src: 'photos/recap/cover.jpg', pos: '50% 50%', credit: 'Vernon Raineil Cenzon (Unsplash) / Wikimedia Commons, CC0', page: C + 'A_Firework_Bouquet_(Unsplash).jpg', what: '불꽃놀이 (자료 사진)' },
    wage: { src: 'photos/wage/cover.jpg', pos: '50% 0%', labels: [{ x: 64, y: 200, t: '10,700원', s: '2027 최저시급 (+3.7%)' }, { x: 700, y: 560, t: '3,923원', s: '서울 김밥 평균 (2026.9)' }], credit: '최광모 / Wikimedia Commons, CC BY-SA 4.0, 크롭·텍스트 추가', page: C + '2015%EB%85%84_3%EC%9B%94_8%EC%9D%BC_%EB%8B%B9%EA%B7%BC%EC%9D%B4_%EB%A7%8E%EC%9D%B4_%EB%93%A4%EC%96%B4%EA%B0%84_%EA%B9%80%EB%B0%A5.jpg', what: '김밥 (자료 사진)' },
    travel: { src: 'photos/travel/cover.jpg', pos: '50% 0%', labels: [{ x: 64, y: 210, t: '¥1,000 → ¥3,000', s: '일본 출국세 (2026.7~)' }, { x: 660, y: 520, t: '$21 → $40', s: '미국 ESTA (2025.9~)' }], credit: 'Alex Robert (Unsplash) / Wikimedia Commons, CC0', page: C + 'Passport_documents_desk_(Unsplash).jpg', what: '여권과 서류 (자료 사진)' },
    wrap: { src: 'photos/wrap/cover.jpg', pos: '50% 50%', labels: [{ x: 64, y: 200, t: '12.2 공개', s: '스포티파이 랩드 2026' }, { x: 64, y: 320, t: '새 기능 9개', s: '그중 하나가 오디오 트윈' }], credit: 'freestocks.org / Wikimedia Commons, CC0', page: C + 'Spotify_App_(23745887894).jpg', what: '스포티파이 앱 (자료 사진)' },
    olive: { src: 'photos/olive/cover.jpg', pos: '50% 0%', labels: [{ x: 64, y: 300, t: '11.29 – 12.5', s: '올해 마지막 올영세일' }, { x: 640, y: 560, t: '158개', s: '2026 어워즈 수상 상품' }], credit: 'Pkccccj / Wikimedia Commons, CC BY-SA 4.0, 크롭·텍스트 추가', page: C + 'OliveYoung_Make-up_zone.jpg', what: '올리브영 매장 메이크업 코너 (자료 사진)' },
    lego: { src: 'photos/lego/cover.jpg', pos: '50% 0%', labels: [], credit: '레고그룹 제공 (ZDNet Korea 게재), 크롭', page: 'https://zdnet.co.kr/view/?no=20261104112720', what: '레고 아이디어 고질라 (21375)' },
    glass: { src: 'photos/glass/cover.jpg', pos: '50% 50%', labels: [{ x: 64, y: 200, t: '12.10 출시', s: '한국·미국 동시' }, { x: 64, y: 320, t: '약 41g', s: '프레임 무게' }], credit: '젠틀몬스터 제공 (톱스타뉴스 게재)', page: 'https://www.topstarnews.net/news/articleView.html?idxno=16275329', what: '젠틀몬스터 인텔리전트 아이웨어' },
    gta: { src: 'photos/gta/cover.jpg', pos: '50% 0%', credit: 'Rockstar Games 공식 커버 아트 (rockstargames.com)', page: 'https://www.rockstargames.com/VI', what: 'GTA VI 스탠더드 에디션 커버' },
    luck: { src: 'photos/luck/cover.jpg', pos: '50% 0%', labels: [{ x: 64, y: 560, t: '×29', s: '29CM 액막이 상품 판매량' }, { x: 730, y: 250, t: '46 : 1', s: '이디야 키링 사전 경쟁률' }], credit: '이디야커피 제공 (인사이트), 크롭', page: 'https://www.insight.co.kr/news/534258', what: '이디야커피 붕어빵 액막이 키링' },
    retro: { src: 'photos/retro/cover.jpg', pos: '50% 0%', credit: 'Brett Jordan / Wikimedia Commons, CC BY 2.0, 배경 확장·텍스트 추가', page: C + 'IPhone_6s_Plus_unboxing.jpg', what: '아이폰 6S 플러스' },
    tesla: { src: 'photos/tesla/cover.jpg', pos: '50% 0%', credit: '테슬라 공식 영상 화면 (한국경제 게재)', page: 'https://www.hankyung.com/article/202611307878i', what: '테슬라 리얼리티 뷰 화면' },
    dunesday: { src: 'photos/dunesday/cover.jpg', pos: '50% 0%', nocredit: true, credit: '「듄: 파트3」 스틸 (레전더리·워너브러더스) · 「어벤져스: 둠스데이」 포스터 (디즈니코리아, 톱스타뉴스 게재), 반반 합성', page: 'https://www.topstarnews.net/news/articleView.html?idxno=16266823', what: '닥터 둠과 폴 아트레이데스 반반 합성' },
    boong: { src: 'photos/boong/cover.jpg', pos: '34% 50%', credit: 'Chae Ji-young / Wikimedia Commons, CC BY 4.0, 크롭·텍스트 추가', page: C + '%EC%8B%9C%EC%9E%A5_2.jpg', what: '시장 붕어빵' },
  };
  issues.forEach((x) => {
    const p = PHOTOS[x.id];
    if (!p) return;
    x.photo = p;
    if (p.page) x.sources.unshift([`표지 사진 · ${p.what} · ${p.credit}`, p.page]);
    const at = x.caption.lastIndexOf('\n\n#');
    const line = `\n\n📸 표지 사진: ${p.credit}${p.page ? `\n${decodeURI(p.page)}` : ''}`;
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
