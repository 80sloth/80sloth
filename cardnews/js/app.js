/* TREND BRIEF viewer: renders cards, runs their interactive parts, and the ?export= mode used for PNGs */
{
  const { issues, CAKES } = window.TB;
  const SC = window.SCENES;
  const Q = new URLSearchParams(location.search);
  const EXPORT = Q.get('export');
  const NOW = Q.get('now') ? new Date(Q.get('now') + 'T12:00:00+09:00') : new Date();
  const kst = (d) => new Date(d.getTime() + 9 * 3600e3);
  const TODAY = Math.floor(kst(NOW).getTime() / 864e5);
  const di = (iso) => Math.floor(Date.parse(iso + 'T00:00:00Z') / 864e5);
  const WD = '일월화수목금토';
  const md = (i) => { const d = new Date(i * 864e5); return `${d.getUTCMonth() + 1}.${d.getUTCDate()} (${WD[d.getUTCDay()]})`; };
  const ymd = (i) => { const d = new Date(i * 864e5); return `${d.getUTCFullYear()}.${String(d.getUTCMonth() + 1).padStart(2, '0')}.${String(d.getUTCDate()).padStart(2, '0')}`; };
  const num = (n) => Math.round(n).toLocaleString('en-US');
  const pad = (n) => String(n).padStart(2, '0');
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  const ARROW = '<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><circle cx="22" cy="22" r="20.5"/><path d="M14 22h16M24 15l7 7-7 7"/></svg>';
  let timers = [];

  /* ---------- card markup ---------- */
  function card(iss, c, i, n) {
    const top = `<header class="top"><div class="brand"><i></i>TREND BRIEF</div><div class="meta"><span>${iss.tag}</span><b>${pad(i + 1)} / ${pad(n)}</b></div></header><div class="rule"></div>`;
    const last = i === n - 1;
    const right = last ? '<span class="swipe">SAVE ✓</span>' : `<span class="swipe">${i === 0 ? 'SWIPE' : 'NEXT'} ${ARROW}</span>`;
    if (c.img) return `<section class="card imgcard" data-t="${iss.id}"><img src="${c.img}" alt="${c.alt || ''}" width="1080" height="1350"></section>`;
    if (c.t === 'cover') {
      const ph = iss.photo;
      const scene = !ph ? SC[iss.id]()
        : ph.cutout ? `<div class="cut-bg"></div><div class="cut-floor"></div><img class="cut" src="${ph.src}" alt="">`
        : `<img src="${ph.src}" alt="" style="object-position:${ph.pos || '50% 50%'}${ph.zoom ? `;transform:scale(${ph.zoom});transform-origin:${ph.pos || '50% 50%'}` : ''}">`;
      const labels = ((ph && ph.labels) || c.labels || []).map((l) => `<span class="dchip" style="left:${l.x}px;top:${l.y}px">${l.t}${l.s ? `<small>${l.s}</small>` : ''}</span>`).join('');
      return `<section class="card cover${(c.lt && !ph) || (ph && ph.cutout) ? ' lt' : ''}${ph ? ' photo' : ''}${ph && ph.cutout ? ' cutout' : ''}" data-t="${iss.id}"><div class="scene">${scene}</div><div class="scrim"></div>${labels}${ph && ph.overlay ? ph.overlay : ''}
        <div class="inner">${top}<div class="cv-body"><span class="cv-chip">${c.chip}</span><h2 class="cv-h">${c.h}</h2><p class="cv-sub">${c.sub}</p></div>
        <footer class="foot"><span class="src">${c.foot || (ph ? (ph.nocredit ? '' : 'PHOTO · ' + ph.credit) : 'ILLUSTRATION · TREND BRIEF')}</span>${right}</footer></div></section>`;
    }
    return `<section class="card ${c.t}" data-t="${iss.id}">${top}<div class="main">${c.html}</div><footer class="foot"><span class="src">${c.src || ''}</span>${right}</footer></section>`;
  }

  /* ---------- interactive parts ---------- */
  const MODS = {
    rv(el) {
      const single = el.dataset.single;
      const rows = [...el.children].filter((x) => x.classList.contains('rv'));
      rows.forEach((r) => r.addEventListener('click', () => {
        const open = !r.classList.contains('open');
        if (single) rows.forEach((o) => { o.classList.remove('open'); o.setAttribute('aria-expanded', 'false'); });
        r.classList.toggle('open', open);
        r.setAttribute('aria-expanded', String(open));
      }));
    },
    basket(el) {
      const items = [...el.querySelectorAll('.bk-item')];
      const upd = () => {
        const on = items.filter((b) => b.classList.contains('on'));
        el.querySelector('.bk-sum').textContent = num(on.reduce((s, b) => s + +b.dataset.p, 0)) + '원';
        el.querySelector('.bk-count').textContent = on.length ? `${on.length}개 담음` : '아직 없음';
      };
      items.forEach((b) => b.addEventListener('click', () => { b.classList.toggle('on'); b.setAttribute('aria-pressed', String(b.classList.contains('on'))); upd(); }));
      upd();
    },
    check(el, ctx) {
      const key = `tb:${ctx.iss.id}:${ctx.i}`;
      const saved = (!EXPORT && store.get(key) || '').split(',');
      [...el.querySelectorAll('.ck')].forEach((c, k) => {
        if (saved.includes(String(k))) c.classList.add('on');
        c.setAttribute('aria-pressed', String(c.classList.contains('on')));
        c.addEventListener('click', () => {
          c.classList.toggle('on');
          c.setAttribute('aria-pressed', String(c.classList.contains('on')));
          store.set(key, [...el.querySelectorAll('.ck')].map((x, j) => (x.classList.contains('on') ? j : '')).filter((x) => x !== '').join(','));
        });
      });
    },
    pick(el) {
      const ps = [...el.querySelectorAll('.pk')];
      ps.forEach((p) => p.addEventListener('click', () => {
        const was = p.classList.contains('sel');
        ps.forEach((o) => { o.classList.toggle('sel', o === p && !was); o.setAttribute('aria-pressed', String(o.classList.contains('sel'))); });
      }));
    },
    range(el) {
      const a = di(el.dataset.start), b = di(el.dataset.end), t = TODAY;
      const pos = Math.min(Math.max((t - a) / (b - a), 0), 1);
      el.querySelector('.rg-fill').style.width = pos * 100 + '%';
      el.querySelector('.rg-now').style.left = Math.min(Math.max(pos * 100, 6), 94) + '%';
      el.querySelector('.rg-now span').textContent = `오늘 ${md(t)}`;
      el.querySelector('.rg-s').textContent = `${md(a)} 개장`;
      el.querySelector('.rg-e').textContent = `${md(b)} 종료`;
      const A = el.querySelector('.rg-a'), AU = el.querySelector('.rg-au'), AL = el.querySelector('.rg-al'), B = el.querySelector('.rg-b'), BL = el.querySelector('.rg-bl');
      if (t < a) { A.textContent = a - t; AU.textContent = '일'; AL.textContent = '개장까지'; B.textContent = b - a + 1; BL.textContent = '운영 기간'; }
      else if (t > b) { A.textContent = b - a + 1; AU.textContent = '일'; AL.textContent = '운영했어요'; B.textContent = 0; BL.textContent = '종료됐어요'; }
      else { A.textContent = t - a + 1; AU.textContent = '일째'; AL.textContent = '개장 후'; B.textContent = b - t; BL.textContent = b - t ? '종료까지 남음' : '오늘이 마지막 날'; }
    },
    cd(el) {
      const at = Date.parse(el.dataset.at);
      const tday = Math.floor(kst(new Date(at)).getTime() / 864e5);
      const D = el.querySelector('.cd-d'), T = el.querySelector('.cd-t');
      const dd = tday - TODAY;
      D.textContent = dd > 0 ? `D-${dd}` : dd === 0 ? 'D-DAY' : '오픈됨';
      const base = el.dataset.notime ? md(tday) : `${md(tday)} ${new Date(at + 9 * 3600e3).toISOString().slice(11, 16)}`;
      T.textContent = base;
      if (EXPORT) return;
      const tick = () => {
        const left = at - Date.now();
        if (left <= 0) { T.textContent = base + ' · 오픈됨'; return; }
        const s = Math.floor(left / 1000), h = Math.floor(s / 3600) % 24, d = Math.floor(s / 86400), m = Math.floor(s / 60) % 60;
        T.textContent = `${base} · ${d}일 ${pad(h)}:${pad(m)}:${pad(s % 60)} 남음`;
      };
      tick();
      timers.push(setInterval(tick, 1000));
    },
    cal(el) {
      let marked = false;
      [...el.querySelectorAll('.cl')].forEach((c) => {
        const dd = di(c.dataset.d) - TODAY;
        const tag = c.querySelector('.dd');
        if (dd < 0) { c.classList.add('past'); tag.textContent = '마감'; }
        else { tag.textContent = dd === 0 ? '오늘' : `D-${dd}`; if (dd <= 10 && !c.classList.contains('xmas')) c.classList.add('soon'); }
        if (!marked && dd >= 0) { const m = document.createElement('div'); m.className = 'cl-today'; m.textContent = `오늘 ${md(TODAY)}`; c.before(m); marked = true; }
      });
    },
    bars(el) {
      const list = el.querySelector('.brs'), btns = [...el.querySelectorAll('.seg button')];
      const MAX = 50000;
      let mode = 'pre', sel = 0;
      const draw = () => {
        const rows = CAKES.map((c, i) => ({ ...c, i, off: 1 - c.pre / c.list })).sort((a, b) => (mode === 'pre' ? a.pre - b.pre : b.off - a.off));
        list.innerHTML = rows.map((c, k) => `<div class="br${k === sel ? ' sel' : ''}" role="button" tabindex="0" data-k="${k}">
          <div class="br-t"><b>${c.b}</b><span>${k === sel ? c.c : c.p}</span><em>−${Math.round(c.off * 100)}%</em></div>
          <div class="br-tr"><i class="g" style="width:${(c.list / MAX) * 100}%"></i><i class="s" style="width:${(c.pre / MAX) * 100}%"></i><span class="v" style="left:${(c.pre / MAX) * 100}%">${num(c.pre)}</span><span class="lp" style="left:${(c.list / MAX) * 100}%">${num(c.list)}</span></div></div>`).join('');
        list.querySelectorAll('.br').forEach((r) => r.addEventListener('click', () => { sel = +r.dataset.k; draw(); }));
      };
      btns.forEach((b) => b.addEventListener('click', () => { mode = b.dataset.s; sel = 0; btns.forEach((o) => o.classList.toggle('on', o === b)); draw(); }));
      draw();
    },
    budget(el) {
      const inp = el.querySelector('input'), L = el.querySelector('.bud-l');
      const upd = () => {
        const v = +inp.value;
        inp.style.setProperty('--v', ((v - inp.min) / (inp.max - inp.min)) * 100 + '%');
        el.querySelector('.bud-v').textContent = num(v);
        const ok = CAKES.filter((c) => c.pre <= v).length;
        el.querySelector('.bud-c').textContent = `${CAKES.length}곳 중 ${ok}곳`;
        L.innerHTML = [...CAKES].sort((a, b) => a.pre - b.pre).map((c) => `<div class="${c.pre <= v ? 'ok' : ''}">${c.b}<span>${num(c.pre)}</span></div>`).join('');
      };
      inp.addEventListener('input', upd);
      upd();
    },
    calc(el) {
      let p = 2000, q = 3;
      const upd = () => {
        el.querySelector('.c-p').textContent = num(p);
        el.querySelector('.c-q').textContent = q;
        const u = p / q;
        el.querySelector('.c-r').textContent = num(u);
        const diff = Math.round(u - 1000);
        el.querySelector('.c-m').textContent = diff === 0 ? '딱 기본 가격(1,000원)이에요' : diff < 0 ? `기본 1,000원보다 ${num(-diff)}원 싸요` : `기본 1,000원보다 ${num(diff)}원 비싸요`;
        el.querySelector('.mk').style.left = Math.min(u / 3000, 1) * 100 + '%';
        el.querySelectorAll('.pre button').forEach((b) => b.classList.toggle('on', +b.dataset.p === p && +b.dataset.q === q));
      };
      el.querySelectorAll('.stp button').forEach((b) => b.addEventListener('click', () => {
        if (b.dataset.k === 'p') p = Math.min(Math.max(p + +b.dataset.d, 500), 20000);
        else q = Math.min(Math.max(q + +b.dataset.d, 1), 20);
        upd();
      }));
      el.querySelectorAll('.pre button').forEach((b) => b.addEventListener('click', () => { p = +b.dataset.p; q = +b.dataset.q; upd(); }));
      upd();
    },
    build(el) {
      const T = el.querySelector('.b-town'), P = el.querySelector('.b-p'), N = el.querySelector('.b-q'), ex = el.querySelector('.ex');
      const fl = [...el.querySelectorAll('.fl button')];
      el.querySelector('.t-date').textContent = `${ymd(TODAY)} (${WD[new Date(TODAY * 864e5).getUTCDay()]})`;
      const upd = (user) => {
        const p = Math.max(+P.value || 0, 0), n = Math.max(+N.value || 1, 1);
        el.querySelector('.t-town').textContent = T.value.trim() || '우리 동네';
        el.querySelector('.t-pq').textContent = `${n}개 ${num(p)}원`;
        el.querySelector('.t-u').textContent = `${num(p / n)}원`;
        const on = fl.filter((b) => b.classList.contains('on')).map((b) => b.dataset.f);
        el.querySelector('.t-f').innerHTML = (on.length ? on : ['맛 고르기']).map((f) => `<span>${f}</span>`).join('');
        if (user && ex) ex.hidden = true;
      };
      [T, P, N].forEach((i) => i.addEventListener('input', () => upd(true)));
      fl.forEach((b) => b.addEventListener('click', () => { b.classList.toggle('on'); upd(true); }));
      upd(false);
    },
    /* pension savings tax credit: amount slider x rate toggle */
    irp(el) {
      const inp = el.querySelector('input'), btns = [...el.querySelectorAll('.seg button')];
      let rate = 0.165;
      const upd = () => {
        const v = +inp.value;
        inp.style.setProperty('--v', ((v - inp.min) / (inp.max - inp.min)) * 100 + '%');
        el.querySelector('.i-in').textContent = num(v);
        const back = v * rate;
        el.querySelector('.i-out').textContent = back % 1 ? back.toFixed(1) : num(back);
        el.querySelector('.i-r').textContent = `세액공제율 ${(rate * 100).toFixed(1)}%`;
      };
      btns.forEach((b) => b.addEventListener('click', () => { rate = +b.dataset.r; btns.forEach((o) => o.classList.toggle('on', o === b)); upd(); }));
      inp.addEventListener('input', upd);
      upd();
    },
    /* card deduction starts above 25% of gross pay */
    thr(el) {
      const inp = el.querySelector('input');
      const upd = () => {
        const v = +inp.value;
        inp.style.setProperty('--v', ((v - inp.min) / (inp.max - inp.min)) * 100 + '%');
        el.querySelector('.t-in').textContent = num(v);
        el.querySelector('.t-out').textContent = num(v * 0.25);
      };
      inp.addEventListener('input', upd);
      upd();
    },
    /* how old were you when GTA V came out */
    age(el) {
      const inp = el.querySelector('input');
      const upd = () => {
        const y = +inp.value;
        inp.style.setProperty('--v', ((y - inp.min) / (inp.max - inp.min)) * 100 + '%');
        el.querySelector('.a-y').textContent = y;
        el.querySelector('.a-5').textContent = 2013 - y;
        el.querySelector('.a-6').textContent = 2026 - y;
      };
      inp.addEventListener('input', upd);
      upd();
    },
    /* 2027 leave planner: toggle bridge plans, sum leave days and days off */
    leave(el) {
      const ps = [...el.querySelectorAll('.plan')];
      const upd = () => {
        const on = ps.filter((p) => p.classList.contains('on'));
        const used = on.reduce((s, p) => s + +p.dataset.l, 0), off = on.reduce((s, p) => s + +p.dataset.d, 0);
        el.querySelector('.pl-l').textContent = used;
        el.querySelector('.pl-d').textContent = off;
        el.querySelector('.pl-x').textContent = used ? `연차 1일당 ${(off / used).toFixed(1)}일 쉬어요` : '연휴를 골라보세요';
      };
      ps.forEach((p) => p.addEventListener('click', () => { p.classList.toggle('on'); p.setAttribute('aria-pressed', String(p.classList.contains('on'))); upd(); }));
      upd();
    },
    /* minutes of work at a given hourly wage */
    wage(el) {
      const inp = el.querySelector('input'), btns = [...el.querySelectorAll('.presets button')];
      const fmt = (x) => { const m = Math.max(1, Math.round(x)); return m < 60 ? `${m}분` : `${Math.floor(m / 60)}시간${m % 60 ? ` ${m % 60}분` : ''}`; };
      const upd = () => {
        const w = +inp.value;
        inp.style.setProperty('--v', ((w - inp.min) / (inp.max - inp.min)) * 100 + '%');
        el.querySelector('.w-in').textContent = num(w);
        el.querySelectorAll('.wl div').forEach((d) => { d.querySelector('span').textContent = fmt((+d.dataset.p / w) * 60); });
        btns.forEach((b) => b.classList.toggle('on', +b.dataset.w === w));
      };
      btns.forEach((b) => b.addEventListener('click', () => { inp.value = b.dataset.w; upd(); }));
      inp.addEventListener('input', upd);
      upd();
    },
    /* 66-day habit tracker, saved on this device */
    track(el, ctx) {
      const key = `tb:${ctx.iss.id}:trk`, gk = `tb:${ctx.iss.id}:goal`;
      const dots = [...el.querySelectorAll('.trk button')], goal = el.querySelector('input');
      const saved = (!EXPORT && store.get(key) || '').split(',');
      if (!EXPORT && store.get(gk)) goal.value = store.get(gk);
      const upd = () => { el.querySelector('.trk-n').textContent = dots.filter((d) => d.classList.contains('on')).length; };
      dots.forEach((d, k) => {
        if (saved.includes(String(k))) d.classList.add('on');
        d.addEventListener('click', () => {
          d.classList.toggle('on');
          d.setAttribute('aria-pressed', String(d.classList.contains('on')));
          store.set(key, dots.map((x, j) => (x.classList.contains('on') ? j : '')).filter((x) => x !== '').join(','));
          upd();
        });
      });
      goal.addEventListener('input', () => store.set(gk, goal.value));
      upd();
    },
    /* my Wrapped record card */
    wrapcard(el) {
      const f = (c) => el.querySelector(c), ex = f('.ex');
      const upd = (user) => {
        const min = Math.max(+f('.w-m').value || 0, 0);
        f('.k-a').textContent = f('.w-a').value.trim() || '1위 가수';
        f('.k-s').textContent = f('.w-s').value.trim() || '1위 곡';
        f('.k-m').textContent = num(min);
        f('.k-d').textContent = `하루 평균 ${num(min / 365)}분`;
        f('.k-t').textContent = `오디오 트윈 · ${f('.w-t').value.trim() || '어딘가'}`;
        if (user && ex) ex.hidden = true;
      };
      el.querySelectorAll('input').forEach((i) => i.addEventListener('input', () => upd(true)));
      upd(false);
    },
    /* my height vs a 70cm build */
    lego(el) {
      const inp = el.querySelector('input');
      const upd = () => {
        const h = +inp.value;
        inp.style.setProperty('--v', ((h - inp.min) / (inp.max - inp.min)) * 100 + '%');
        el.querySelector('.h-in').textContent = h;
        el.querySelector('.h-me').style.height = Math.min(h / 200, 1) * 100 + '%';
        el.querySelector('.h-me-l').textContent = h;
        el.querySelector('.h-pct').textContent = Math.round((70 / h) * 100);
      };
      inp.addEventListener('input', upd);
      upd();
    },
    /* price per 100 mL, two items */
    unit(el) {
      const boxes = [...el.querySelectorAll('.up>div')];
      const upd = () => {
        const v = boxes.map((b) => {
          const p = +b.querySelector('.u-p').value || 0, ml = (+b.querySelector('.u-v').value || 0) + (+b.querySelector('.u-g').value || 0);
          const per = ml ? (p / ml) * 100 : 0;
          b.querySelector('.u-r').textContent = num(per);
          b.querySelector('.u-t').textContent = `총 ${num(ml)}mL 기준`;
          return per;
        });
        boxes.forEach((b, i) => b.classList.toggle('win', v[i] > 0 && v[i] <= Math.min(...v.filter((x) => x > 0)) && v[0] !== v[1]));
        const [a, b] = v, m = el.querySelector('.up-m');
        if (!a || !b) m.textContent = '가격과 용량을 넣어보세요';
        else if (a === b) m.textContent = '100mL당 가격이 같아요';
        else m.textContent = `${a < b ? 'A' : 'B'}가 100mL당 ${num(Math.abs(a - b))}원 싸요 (${Math.round((1 - Math.min(a, b) / Math.max(a, b)) * 100)}%)`;
      };
      el.querySelectorAll('input').forEach((i) => i.addEventListener('input', upd));
      upd();
    },
    wipe(el) {
      const inp = el.querySelector('input'), top = el.querySelector('.top-l'), div = el.querySelector('.div');
      const upd = () => { const v = inp ? inp.value : 50; top.style.clipPath = `inset(0 0 0 ${v}%)`; div.style.left = v + '%'; if (inp) inp.style.setProperty('--v', v + '%'); };
      if (inp) inp.addEventListener('input', upd);
      upd();
    },
  };

  function mount(root, iss) {
    root.querySelectorAll('.card').forEach((cardEl, i) => {
      cardEl.querySelectorAll('[data-mod]').forEach((m) => { try { MODS[m.dataset.mod](m, { iss, i }); } catch (e) { console.error(e); } });
    });
  }

  /* role=button keyboard support */
  document.addEventListener('keydown', (e) => {
    const t = e.target;
    if ((e.key === 'Enter' || e.key === ' ') && t.getAttribute && t.getAttribute('role') === 'button') { e.preventDefault(); t.click(); }
  });

  /* ---------- export mode: every card at native size ---------- */
  if (EXPORT) {
    const iss = issues.find((x) => x.id === EXPORT);
    document.body.classList.add('export');
    document.querySelectorAll('body > header, body > main').forEach((e) => e.remove());
    const xp = document.createElement('div');
    xp.id = 'xp';
    xp.innerHTML = iss.cards.map((c, i) => card(iss, c, i, iss.cards.length)).join('');
    document.body.appendChild(xp);
    mount(xp, iss);
  } else {
    viewer();
  }

  /* ---------- viewer ---------- */
  function viewer() {
    const $ = (s) => document.querySelector(s);
    const track = $('#track'), tabs = $('#tabs'), dots = $('#dots'), count = $('#count'), hint = $('#hint');
    const prev = $('#prev'), next = $('#next');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cur = null, idx = 0, io = null;

    tabs.innerHTML = issues.map((x) => `<a class="tab" href="#${x.id}" style="--d:${x.pal.accent}"><i></i>${x.label}</a>`).join('');

    const fit = () => track.style.setProperty('--s', track.clientWidth / 1080);
    const sizer = new ResizeObserver(fit);
    sizer.observe(track);

    function setActive(i) {
      idx = i;
      const n = cur.cards.length;
      count.textContent = `${i + 1} / ${n}`;
      [...dots.children].forEach((d, k) => d.classList.toggle('on', k === i));
      prev.disabled = i === 0;
      next.disabled = i === n - 1;
      hint.textContent = cur.cards[i].hint || (i === 0 ? '옆으로 넘겨보세요. 눌러볼 수 있는 카드가 섞여 있어요.' : '');
    }
    function go(i) {
      const s = track.children[Math.max(0, Math.min(i, cur.cards.length - 1))];
      if (s) track.scrollTo({ left: s.offsetLeft - track.offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
    }
    function open(id) {
      const iss = issues.find((x) => x.id === id) || issues[0];
      cur = iss;
      timers.forEach(clearInterval); timers = [];
      const r = document.documentElement.style;
      r.setProperty('--i-ink', iss.pal.ink); r.setProperty('--i-paper', iss.pal.paper); r.setProperty('--i-accent', iss.pal.accent); r.setProperty('--i-on', iss.pal.on);
      [...tabs.children].forEach((a) => (a.getAttribute('href') === '#' + iss.id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
      const n = iss.cards.length;
      track.innerHTML = iss.cards.map((c, i) => `<div class="slide" role="group" aria-roledescription="slide" aria-label="${i + 1} / ${n}"><div class="cbox">${card(iss, c, i, n)}</div></div>`).join('');
      dots.innerHTML = iss.cards.map(() => '<span></span>').join('');
      mount(track, iss);
      fit();
      track.scrollLeft = 0;
      if (io) io.disconnect();
      io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive([...track.children].indexOf(e.target)); }), { root: track, threshold: 0.6 });
      [...track.children].forEach((s) => io.observe(s));
      setActive(0);
      $('#iss-title').textContent = iss.title;
      $('#iss-blurb').textContent = iss.blurb;
      $('#cap').textContent = iss.caption;
      $('#copy').textContent = '캡션 복사';
      $('#checks').innerHTML = iss.checks.map((c) => `<li>${c}</li>`).join('');
      $('#srcs').innerHTML = iss.sources.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join('');
    }

    prev.addEventListener('click', () => go(idx - 1));
    next.addEventListener('click', () => go(idx + 1));
    document.addEventListener('keydown', (e) => {
      if (/INPUT|TEXTAREA/.test(e.target.tagName)) return;
      if (e.key === 'ArrowLeft') go(idx - 1);
      if (e.key === 'ArrowRight') go(idx + 1);
    });
    $('#copy').addEventListener('click', async () => {
      const b = $('#copy');
      try { await navigator.clipboard.writeText(cur.caption); b.textContent = '복사됨'; }
      catch (e) { const rg = document.createRange(); rg.selectNodeContents($('#cap')); const s = getSelection(); s.removeAllRanges(); s.addRange(rg); b.textContent = '선택됨 · 직접 복사하세요'; }
    });
    const route = () => open(location.hash.slice(1));
    addEventListener('hashchange', route);
    route();
  }
}
