/* Cover illustrations (1080x1350). Stand-ins until real photos are dropped into photos/<issue>/cover.jpg */
window.SCENES = (() => {
  const rng = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const S = (inner, defs = '') =>
    `<svg viewBox="0 0 1080 1350" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>${defs}</defs>${inner}</svg>`;
  const f = (n) => n.toFixed(1);

  /* ---------- 서울 등산: 새벽 북한산 화강암 봉우리 ---------- */
  function hiking() {
    const r = rng(7);
    let pines = '';
    for (let i = 0; i < 30; i++) {
      const x = 10 + i * 37 + r() * 18;
      const base = 772 + Math.sin(i * 0.6) * 16 + r() * 16;
      const h = 60 + r() * 80;
      pines += `<path d="M${f(x)} ${f(base - h)} L${f(x - h * 0.3)} ${f(base)} L${f(x + h * 0.3)} ${f(base)}Z"/>`;
    }
    let stars = '';
    for (let i = 0; i < 40; i++) stars += `<circle cx="${f(r() * 1080)}" cy="${f(r() * 360)}" r="${f(1 + r() * 2.2)}" opacity="${(0.3 + r() * 0.6).toFixed(2)}"/>`;
    const hiker = (x, y) => `<g transform="translate(${x} ${y})">
      <path d="M-26 -2 L-36 -92" stroke="#DDE6CF" stroke-width="6" stroke-linecap="round"/>
      <path d="M-10 -58 L-22 0 M10 -58 L24 -2" stroke="#16241A" stroke-width="15" stroke-linecap="round"/>
      <rect x="4" y="-124" width="38" height="58" rx="12" fill="#26331F"/>
      <path d="M-18 -120 h34 a10 10 0 0 1 10 10 v54 h-52 v-54 a10 10 0 0 1 8 -10z" fill="#C8F23C"/>
      <path d="M-14 -110 L-34 -84" stroke="#C8F23C" stroke-width="13" stroke-linecap="round"/>
      <circle cx="0" cy="-142" r="17" fill="#E6CDAA"/>
      <path d="M-18 -146 a18 15 0 0 1 36 0 h6 v5 h-42z" fill="#16241A"/>
    </g>`;
    return S(`
      <rect width="1080" height="1350" fill="url(#hk-sky)"/>
      <g fill="#F2F4EC">${stars}</g>
      <circle cx="790" cy="430" r="230" fill="url(#hk-glow)"/>
      <circle cx="790" cy="430" r="78" fill="#F0FFB8"/>
      <path d="M0 600 L110 548 L200 572 L320 506 L430 560 L540 528 L690 586 L820 534 L940 576 L1080 520 V1350 H0Z" fill="#2C4530"/>
      <path d="M352 780 C 360 560, 420 322, 560 286 C 700 252, 776 430, 806 572 C 820 650, 826 720, 838 780 Z" fill="url(#hk-rock)"/>
      <path d="M560 286 C 700 252, 776 430, 806 572 C 820 650, 826 720, 838 780 L 704 780 C 704 600, 660 410, 560 286Z" fill="#0A140D" opacity=".3"/>
      <path d="M366 720 C 378 540, 432 340, 560 288" fill="none" stroke="#EEF4E2" stroke-width="7" opacity=".6" stroke-linecap="round"/>
      <path d="M512 352 C 490 470, 484 620, 492 780 M604 318 C 616 450, 628 610, 646 780 M450 430 C 440 520, 436 640, 440 780" stroke="#3C473A" stroke-width="5" opacity=".38" fill="none"/>
      <path d="M0 772 C 160 712, 300 752, 420 732 C 560 712, 700 770, 860 742 C 960 724, 1030 740, 1080 732 V1350 H0Z" fill="#183020"/>
      <g fill="#0E1E14">${pines}</g>
      <path d="M0 892 C 180 830, 340 872, 520 852 C 700 832, 880 880, 1080 842 V1350 H0Z" fill="#0B150F"/>
      <path d="M1010 1350 C 990 1160, 930 1010, 880 920 C 850 860, 826 812, 806 786" fill="none" stroke="#C8F23C" stroke-width="8" stroke-dasharray="2 24" stroke-linecap="round" opacity=".85"/>
      ${hiker(880, 872)}
    `, `
      <linearGradient id="hk-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#08110C"/><stop offset=".3" stop-color="#15291C"/><stop offset=".46" stop-color="#4B6B33"/><stop offset=".56" stop-color="#9CBE45"/><stop offset=".62" stop-color="#2C4530"/></linearGradient>
      <radialGradient id="hk-glow"><stop offset="0" stop-color="#E9FF8F" stop-opacity=".75"/><stop offset="1" stop-color="#C8F23C" stop-opacity="0"/></radialGradient>
      <linearGradient id="hk-rock" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C4CDB8"/><stop offset=".55" stop-color="#8E9985"/><stop offset="1" stop-color="#5C6656"/></linearGradient>`);
  }

  /* ---------- 잠실 마켓: 시계탑·트리·텔레폰 부스가 있는 겨울밤 ---------- */
  function market() {
    const r = rng(11);
    let snow = '';
    for (let i = 0; i < 140; i++) snow += `<circle cx="${f(r() * 1080)}" cy="${f(r() * 1000)}" r="${f(1.4 + r() * 3.6)}" opacity="${(0.25 + r() * 0.6).toFixed(2)}"/>`;
    const bulbs = (x0, y0, cx, cy, x1, y1, n, off) => {
      let s = '';
      for (let i = 1; i < n; i++) {
        const t = i / n;
        const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1;
        const y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1 + 14;
        const c = ['#FFD27A', '#FF5240', '#F8F1E3'][(i + off) % 3];
        s += `<circle cx="${f(x)}" cy="${f(y)}" r="30" fill="${c}" opacity=".16"/><circle cx="${f(x)}" cy="${f(y)}" r="11" fill="${c}"/>`;
      }
      return s;
    };
    let stripes = '';
    for (let x = 318; x < 430; x += 22) stripes += `<line x1="${x}" y1="476" x2="${x}" y2="930" stroke="#7A5A22" stroke-width="4" opacity=".7"/>`;
    let wins = '';
    for (let y = 520; y < 900; y += 74) wins += `<path d="M332 ${y + 40} v-28 a10 10 0 0 1 20 0 v28z M378 ${y + 40} v-28 a10 10 0 0 1 20 0 v28z" fill="#FFD27A" opacity=".75"/>`;
    let ticks = '';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ticks += `<line x1="${f(365 + Math.sin(a) * 46)}" y1="${f(382 - Math.cos(a) * 46)}" x2="${f(365 + Math.sin(a) * 54)}" y2="${f(382 - Math.cos(a) * 54)}" stroke="#2A1E0C" stroke-width="5"/>`;
    }
    let orn = '';
    [[720, 470, '#FF5240'], [772, 530, '#FFD27A'], [668, 560, '#F8F1E3'], [790, 640, '#FF5240'], [700, 650, '#FFD27A'], [626, 740, '#FF5240'], [836, 760, '#F8F1E3'], [748, 720, '#FF5240'], [600, 690, '#FFD27A'], [690, 800, '#F8F1E3']].forEach(([x, y, c]) => (orn += `<circle cx="${x}" cy="${y}" r="15" fill="${c}"/>`));
    let aw = '';
    for (let i = 0; i < 28; i++) aw += `<rect x="${i * 40}" y="910" width="40" height="64" fill="${i % 2 ? '#F8F1E3' : '#D8322A'}"/><circle cx="${i * 40 + 20}" cy="974" r="20" fill="${i % 2 ? '#F8F1E3' : '#D8322A'}"/>`;
    let pane = '';
    for (let c = 0; c < 3; c++) for (let rr = 0; rr < 5; rr++) pane += `<rect x="${492 + c * 26}" y="${716 + rr * 34}" width="20" height="26" rx="2" fill="#FFE6A8" opacity=".85"/>`;
    return S(`
      <rect width="1080" height="1350" fill="url(#mk-sky)"/>
      <g fill="#F8F1E3">${snow}</g>
      <path d="M-20 150 Q540 330 1100 150" stroke="#3E5A45" stroke-width="3" fill="none"/>${bulbs(-20, 150, 540, 330, 1100, 150, 16, 0)}
      <path d="M-20 262 Q540 430 1100 252" stroke="#3E5A45" stroke-width="3" fill="none"/>${bulbs(-20, 262, 540, 430, 1100, 252, 14, 1)}
      <g>
        <line x1="365" y1="92" x2="365" y2="40" stroke="#E8B84A" stroke-width="6"/>
        <path d="M296 246 L365 92 L434 246Z" fill="#6B4F20"/>
        <path d="M365 92 L434 246 L365 246Z" fill="#000" opacity=".22"/>
        <rect x="300" y="244" width="130" height="58" fill="#9C7733"/>
        <path d="M318 302 v-34 a10 10 0 0 1 20 0 v34z M355 302 v-34 a10 10 0 0 1 20 0 v34z M392 302 v-34 a10 10 0 0 1 20 0 v34z" fill="#2A1E0C"/>
        <rect x="282" y="300" width="166" height="176" fill="#C9A24A"/>
        <rect x="365" y="300" width="83" height="176" fill="#000" opacity=".14"/>
        <circle cx="365" cy="382" r="64" fill="#F8F1E3" stroke="#7A5A22" stroke-width="9"/>
        ${ticks}
        <path d="M365 382 L365 340 M365 382 L398 396" stroke="#2A1E0C" stroke-width="7" stroke-linecap="round"/>
        <rect x="300" y="474" width="130" height="460" fill="#B38A3A"/>
        <rect x="365" y="474" width="65" height="460" fill="#000" opacity=".16"/>
        ${stripes}${wins}
      </g>
      <g>${aw}</g>
      <g>
        <rect x="706" y="860" width="28" height="60" fill="#3A2614"/>
        <path d="M720 340 L612 520 L828 520Z M720 430 L580 670 L860 670Z M720 560 L548 860 L892 860Z" fill="#1E5A3A"/>
        <path d="M720 340 L828 520 L720 520Z M720 430 L860 670 L720 670Z M720 560 L892 860 L720 860Z" fill="#0E3A22" opacity=".55"/>
        ${orn}
        <path d="M720 300 l10 22 24 2 -18 16 6 24 -22 -13 -22 13 6 -24 -18 -16 24 -2z" fill="#FFD27A"/>
      </g>
      <g>
        <path d="M474 690 a56 26 0 0 1 112 0 v260 h-112z" fill="#D8322A"/>
        <path d="M530 664 a56 26 0 0 1 56 26 v260 h-56z" fill="#000" opacity=".16"/>
        <rect x="480" y="694" width="100" height="16" fill="#F8F1E3"/>
        <rect x="486" y="710" width="88" height="178" fill="#7A1712"/>
        ${pane}
      </g>
      <rect y="948" width="1080" height="402" fill="#081A10"/>
    `, `<linearGradient id="mk-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05120B"/><stop offset=".7" stop-color="#0F2E1E"/><stop offset="1" stop-color="#081A10"/></linearGradient>`);
  }

  /* ---------- AI 노래: 손글씨 파형(사람) | 정확한 막대 파형(AI) ---------- */
  function aisong() {
    const r = rng(5);
    let grooves = '';
    for (let i = 0; i < 16; i++) grooves += `<circle cx="540" cy="560" r="${132 + i * 14}" fill="none" stroke="#24203D" stroke-width="2"/>`;
    let L = '', R = '';
    const n = 56;
    for (let i = 0; i < n; i++) {
      const x = 130 + i * 15;
      const env = Math.sin((i / (n - 1)) * Math.PI);
      const a = (0.25 + 0.75 * Math.abs(Math.sin(i * 0.47) * Math.cos(i * 0.21))) * env * 250 + 18;
      if (x < 540) {
        const j = () => f((r() - 0.5) * 9);
        L += `<path d="M${x} ${f(560 - a)} C ${x + +j()} ${f(560 - a / 3)}, ${x + +j()} ${f(560 + a / 3)}, ${x + +j() / 2} ${f(560 + a)}"/>`;
      } else {
        R += `<rect x="${x - 4.5}" y="${f(560 - a)}" width="9" height="${f(a * 2)}" rx="4.5"/>`;
      }
    }
    return S(`
      <rect width="1080" height="1350" fill="url(#ai-bg)"/>
      <circle cx="540" cy="560" r="372" fill="#100E1E"/>
      ${grooves}
      <circle cx="540" cy="560" r="112" fill="#9D82FF"/>
      <circle cx="540" cy="560" r="12" fill="#0B0A14"/>
      <circle cx="540" cy="560" r="372" fill="none" stroke="#2E2850" stroke-width="4"/>
      <g stroke="#F3F1FA" stroke-width="6" stroke-linecap="round" fill="none" opacity=".95">${L}</g>
      <g fill="#B9A6FF" filter="url(#ai-glow)">${R}</g>
      <line x1="540" y1="150" x2="540" y2="980" stroke="#F3F1FA" stroke-width="3" stroke-dasharray="10 12" opacity=".55"/>
      <text x="500" y="196" text-anchor="end" font-family="Pretendard, sans-serif" font-weight="850" font-size="46" fill="#F3F1FA">사람</text>
      <text x="580" y="196" font-family="Anton, sans-serif" font-size="52" fill="#B9A6FF">AI</text>
    `, `<linearGradient id="ai-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14112A"/><stop offset=".6" stop-color="#0B0A14"/></linearGradient>
       <filter id="ai-glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`);
  }

  /* ---------- 와플대학: 반 접은 와플 속 크림·블루베리·모찌시트 ---------- */
  function waffle() {
    let pk = '';
    for (let y = 548; y < 900; y += 58) for (let x = 150; x < 950; x += 58) pk += `<rect x="${x}" y="${y}" width="40" height="40" rx="8"/>`;
    let zig = 'M150 700';
    for (let x = 150, k = 0; x <= 930; x += 40, k++) zig += ` L${x} ${k % 2 ? 682 : 704}`;
    zig += ' L930 960 L150 960Z';
    let berries = '';
    [[292, 482], [350, 446], [420, 462], [490, 424], [560, 446], [628, 428], [696, 452], [764, 478], [386, 508], [606, 500], [724, 506], [500, 492]].forEach(([x, y]) => {
      berries += `<circle cx="${x}" cy="${y}" r="27" fill="#3B3790"/><circle cx="${x - 9}" cy="${y - 9}" r="7" fill="#fff" opacity=".45"/><path d="M${x - 5} ${y - 22} l5 6 5 -6" stroke="#1E1B55" stroke-width="4" fill="none"/>`;
    });
    return S(`
      <rect width="1080" height="1350" fill="url(#wf-wall)"/>
      <rect y="900" width="1080" height="450" fill="#3A2414"/>
      <rect y="900" width="1080" height="14" fill="#56351D"/>
      <ellipse cx="540" cy="912" rx="430" ry="36" fill="#000" opacity=".28"/>
      <path d="M214 548 C 250 430, 350 396, 418 430 C 470 372, 566 370, 616 414 C 676 372, 778 396, 828 448 C 858 474, 868 512, 866 548 Z" fill="#FFFDF7"/>
      <path d="M250 520 C 300 480, 380 470, 440 490 M600 470 C 680 450, 760 470, 820 510" stroke="#EFE6D6" stroke-width="5" fill="none"/>
      ${berries}
      <path d="M200 548 A 340 330 0 0 0 880 548 Z" fill="url(#wf-gold)"/>
      <clipPath id="wf-clip"><path d="M200 548 A 340 330 0 0 0 880 548 Z"/></clipPath>
      <g clip-path="url(#wf-clip)"><g fill="#9C5512" opacity=".72">${pk}</g><path d="${zig}" fill="#D7B482"/><path d="M150 760 L930 760 M150 830 L930 830" stroke="#C49E68" stroke-width="4"/></g>
      <path d="M200 548 A 340 330 0 0 0 880 548" fill="none" stroke="#8E5414" stroke-width="10"/>
      <path d="M210 552 C 320 524, 430 566, 540 538 C 640 514, 740 566, 872 540 L 874 574 C 760 600, 660 552, 572 574 C 540 584, 520 620, 522 676 C 512 620, 480 590, 420 590 C 330 590, 270 582, 208 588 Z" fill="#FFF4E0" stroke="#E6D2B0" stroke-width="3"/>
      <path d="M520 600 C 524 640, 524 668, 522 690" stroke="#FFF4E0" stroke-width="10" stroke-linecap="round"/>
      <path d="M300 566 C 360 552, 420 570, 470 560" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".9"/>
    `, `<linearGradient id="wf-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFEFC2"/><stop offset="1" stop-color="#F6CF78"/></linearGradient>
       <linearGradient id="wf-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2B24E"/><stop offset="1" stop-color="#C77F26"/></linearGradient>`);
  }

  /* ---------- 케이크: 딸기 케이크, 25일 달력, 할인 가격표 ---------- */
  function cake() {
    const r = rng(3);
    let drips = '';
    for (let x = 300; x <= 780; x += 34) {
      const y = 626 + 52 * Math.sqrt(Math.max(0, 1 - ((x - 540) / 250) ** 2));
      const len = 24 + r() * 70;
      drips += `<path d="M${x - 15} ${f(y - 6)} L${x - 15} ${f(y + len)} a15 15 0 0 0 30 0 L${x + 15} ${f(y - 6)}Z"/>`;
    }
    const berry = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -26 C 24 -28, 32 -6, 24 10 C 16 28, 4 38, 0 42 C -4 38, -16 28, -24 10 C -32 -6, -24 -28, 0 -26Z" fill="#E8364F"/><path d="M-14 -24 L0 -36 L14 -24 L6 -22 L0 -30 L-6 -22Z" fill="#2E8B4E"/><g fill="#FFE1A8"><circle cx="-8" cy="0" r="2.5"/><circle cx="8" cy="4" r="2.5"/><circle cx="0" cy="16" r="2.5"/><circle cx="-12" cy="14" r="2.5"/><circle cx="12" cy="18" r="2.5"/></g></g>`;
    return S(`
      <rect width="1080" height="1350" fill="url(#ck-wall)"/>
      <rect y="900" width="1080" height="450" fill="#4A1426"/>
      <ellipse cx="540" cy="970" rx="150" ry="20" fill="#000" opacity=".25"/>
      <rect x="500" y="900" width="80" height="62" fill="#F3C9D4"/>
      <ellipse cx="540" cy="962" rx="140" ry="18" fill="#F3C9D4"/>
      <ellipse cx="540" cy="902" rx="336" ry="36" fill="#FFE3EA"/>
      <path d="M290 626 V 878 A 250 52 0 0 0 790 878 V 626 Z" fill="url(#ck-side)"/>
      <path d="M290 760 V 800 A 250 52 0 0 0 790 800 V 760 A 250 52 0 0 1 290 760Z" fill="#FF8FA6"/>
      <g fill="#FFFFFF">${drips}</g>
      <ellipse cx="540" cy="626" rx="250" ry="52" fill="#FFFFFF"/>
      ${berry(420, 606)}${berry(490, 590, 1.05)}${berry(580, 592)}${berry(660, 608)}${berry(460, 636, 0.95)}${berry(620, 638, 0.95)}
      <rect x="528" y="478" width="24" height="132" rx="6" fill="#fff"/>
      <path d="M528 500 l24 -14 M528 530 l24 -14 M528 560 l24 -14 M528 590 l24 -14" stroke="#FF5C7C" stroke-width="8"/>
      <path d="M540 404 C 562 432, 562 458, 540 470 C 518 458, 518 432, 540 404Z" fill="#FFB547"/>
      <path d="M540 432 C 550 446, 550 458, 540 464 C 530 458, 530 446, 540 432Z" fill="#FFF3C4"/>
      <circle cx="540" cy="450" r="60" fill="#FFD27A" opacity=".25"/>
      <g transform="translate(176 300) rotate(-7)">
        <rect x="-96" y="-86" width="192" height="210" rx="14" fill="#fff"/>
        <rect x="-96" y="-86" width="192" height="58" rx="14" fill="#E8364F"/>
        <rect x="-96" y="-44" width="192" height="16" fill="#E8364F"/>
        <text x="0" y="-44" text-anchor="middle" font-family="Anton, sans-serif" font-size="34" fill="#fff">DEC</text>
        <text x="0" y="96" text-anchor="middle" font-family="Anton, sans-serif" font-size="124" fill="#2A0F18">25</text>
      </g>
      <line x1="860" y1="104" x2="850" y2="226" stroke="#2A0F18" stroke-width="4"/>
      <g transform="translate(850 300) rotate(9)">
        <path d="M-130 -74 H 120 a22 22 0 0 1 22 22 V 120 a22 22 0 0 1 -22 22 H -130 a22 22 0 0 1 -22 -22 V -52 a22 22 0 0 1 22 -22Z" fill="#fff"/>
        <circle cx="0" cy="-48" r="12" fill="#FFD6DF" stroke="#2A0F18" stroke-width="4"/>
        <text x="0" y="16" text-anchor="middle" font-family="Pretendard, sans-serif" font-weight="800" font-size="30" fill="#7D5560">최대 할인</text>
        <text x="0" y="112" text-anchor="middle" font-family="Anton, sans-serif" font-size="96" fill="#2A0F18">−23%</text>
      </g>
    `, `<linearGradient id="ck-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE4EA"/><stop offset="1" stop-color="#FFB9CA"/></linearGradient>
       <linearGradient id="ck-side" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFF7F3"/><stop offset=".65" stop-color="#FFEDE8"/><stop offset="1" stop-color="#F2D3D0"/></linearGradient>`);
  }

  /* ---------- 붕어빵: 노점 불빛 아래 김 나는 붕어빵 ---------- */
  function boong() {
    const body = 'M220 560 C 220 448, 362 378, 520 378 C 644 378, 724 430, 772 490 L 906 396 C 930 470, 930 650, 906 724 L 772 630 C 724 690, 644 742, 520 742 C 362 742, 220 672, 220 560 Z';
    let scales = '';
    for (let y = 430, k = 0; y < 740; y += 44, k++) for (let x = 400 + (k % 2) * 26; x < 790; x += 52) scales += `<path d="M${x} ${y} a26 26 0 0 0 52 0"/>`;
    let steam = '';
    [[430, 330], [540, 300], [650, 330]].forEach(([x, y], i) => (steam += `<path d="M${x} ${y} C ${x - 30} ${y - 50}, ${x + 30} ${y - 90}, ${x} ${y - 140} C ${x - 24} ${y - 180}, ${x + 20} ${y - 210}, ${x + 4} ${y - 250}" stroke="#F8EEDF" stroke-width="${10 - i * 2}" fill="none" stroke-linecap="round" opacity=".28"/>`));
    const fish = (id, tr, light) => `<g transform="${tr}">
      <clipPath id="${id}"><path d="${body}"/></clipPath>
      <path d="${body}" fill="url(#bg-gold${light ? '' : '2'})"/>
      <g clip-path="url(#${id})">
        <g stroke="#9C5418" stroke-width="5" fill="none" opacity=".45">${scales}</g>
        <ellipse cx="470" cy="450" rx="210" ry="46" fill="#FFE2A8" opacity=".28"/>
        <path d="M220 640 C 360 740, 640 760, 800 640 L 800 760 L 220 760Z" fill="#7A3A0C" opacity=".25"/>
      </g>
      <path d="M470 384 C 520 322, 610 324, 660 396" fill="#C9772C"/>
      <path d="M520 738 C 560 796, 624 796, 652 726" fill="#B8692A"/>
      <path d="M800 480 L 900 420 M800 560 L 912 560 M800 640 L 900 700" stroke="#9C5418" stroke-width="6" stroke-linecap="round" opacity=".6"/>
      <path d="M382 446 C 424 516, 424 606, 382 676" stroke="#9C5418" stroke-width="8" fill="none" stroke-linecap="round" opacity=".7"/>
      <circle cx="318" cy="514" r="24" fill="#3A1C08"/><circle cx="310" cy="506" r="7" fill="#FFE2A8"/>
      <path d="M232 580 C 246 594, 262 594, 276 584" stroke="#3A1C08" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="${body}" fill="none" stroke="#7A3A0C" stroke-width="7" opacity=".55"/>
    </g>`;
    return S(`
      <rect width="1080" height="1350" fill="url(#bg-night)"/>
      <circle cx="860" cy="170" r="380" fill="url(#bg-lamp)"/>
      <rect y="880" width="1080" height="470" fill="#140D08"/>
      <rect y="880" width="1080" height="12" fill="#2A1A0E"/>
      <ellipse cx="560" cy="900" rx="420" ry="34" fill="#000" opacity=".4"/>
      ${steam}
      ${fish('bg-c1', 'translate(0 90) rotate(-6 540 560)', true)}
    `, `<linearGradient id="bg-night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E140C"/><stop offset="1" stop-color="#140D08"/></linearGradient>
       <radialGradient id="bg-lamp"><stop offset="0" stop-color="#FF8A1F" stop-opacity=".42"/><stop offset="1" stop-color="#FF8A1F" stop-opacity="0"/></radialGradient>
       <linearGradient id="bg-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F0B45C"/><stop offset="1" stop-color="#B8692A"/></linearGradient>
       <linearGradient id="bg-gold2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B57A36"/><stop offset="1" stop-color="#7E4518"/></linearGradient>`);
  }

  /* ---------- 연말 팝업 지도: 서울 밤 지도 + 핀 ---------- */
  function popmap() {
    const r = rng(23);
    let snow = '';
    for (let i = 0; i < 110; i++) snow += `<circle cx="${f(r() * 1080)}" cy="${f(r() * 820)}" r="${f(1.2 + r() * 3.2)}" opacity="${(0.25 + r() * 0.55).toFixed(2)}"/>`;
    let blocks = '';
    for (let i = 0; i < 140; i++) {
      const x = r() * 1080, y = 120 + r() * 700, w = 18 + r() * 46, h = 12 + r() * 34;
      blocks += `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="3"/>`;
    }
    let roads = '';
    for (let i = 0; i < 9; i++) roads += `<path d="M${f(r() * 1080)} 100 Q ${f(r() * 1080)} ${f(300 + r() * 300)} ${f(r() * 1080)} 860"/>`;
    for (let i = 0; i < 7; i++) roads += `<path d="M-20 ${f(140 + r() * 680)} Q 540 ${f(140 + r() * 680)} 1100 ${f(140 + r() * 680)}"/>`;
    const pin = (x, y, name, n, dx = 30, anchor = 'start') => `<g transform="translate(${x} ${y})">
      <circle r="58" fill="url(#pm-glow)"/>
      <path d="M0 0 C-22 -26 -26 -40 -26 -52 a26 26 0 0 1 52 0 c0 12 -4 26 -26 52z" fill="#FF5A3C" stroke="#FFE9D6" stroke-width="4"/>
      <circle cy="-52" r="10" fill="#FFE9D6"/>
      <g transform="translate(${dx} -52)" text-anchor="${anchor}">
        <text y="-4" font-family="Pretendard" font-weight="850" font-size="50" letter-spacing="-2" fill="#FFF6EC">${name}</text>
        <text y="38" font-family="Plex Mono" font-weight="600" font-size="24" fill="#F6C86A">${n}</text>
      </g></g>`;
    return S(`
      <rect width="1080" height="1350" fill="url(#pm-bg)"/>
      <g fill="none" stroke="#2A3666" stroke-width="5" opacity=".7">${roads}</g>
      <g fill="#1A2550" opacity=".9">${blocks}</g>
      <path d="M-40 640 C 160 700 260 560 470 540 C 660 522 760 610 1120 500" fill="none" stroke="#0A1230" stroke-width="96" stroke-linecap="round"/>
      <path d="M-40 640 C 160 700 260 560 470 540 C 660 522 760 610 1120 500" fill="none" stroke="#24387A" stroke-width="3" stroke-dasharray="2 14" opacity=".8"/>
      <ellipse cx="200" cy="632" rx="92" ry="26" fill="#1C2A5C" transform="rotate(-14 200 632)"/>
      <path d="M318 268 L398 356 L700 404 L912 566 M398 356 L210 612" fill="none" stroke="#F6C86A" stroke-width="4" stroke-dasharray="4 16" stroke-linecap="round" opacity=".75"/>
      <g fill="#E9EEFF">${snow}</g>
      ${pin(318, 268, '광화문', '2 SPOTS')}
      ${pin(398, 356, '명동', '3 SPOTS')}
      ${pin(700, 404, '성수', '3 SPOTS')}
      ${pin(912, 566, '잠실', '1 SPOT', -30, 'end')}
      ${pin(210, 612, '여의도', '2 SPOTS')}
    `, `<linearGradient id="pm-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121B3D"/><stop offset=".62" stop-color="#0D1530"/><stop offset="1" stop-color="#090E20"/></linearGradient>
       <radialGradient id="pm-glow"><stop offset="0" stop-color="#FF5A3C" stop-opacity=".55"/><stop offset="1" stop-color="#FF5A3C" stop-opacity="0"/></radialGradient>`);
  }

  return { hiking, market, aisong, waffle, cake, boong, popmap };
})();
