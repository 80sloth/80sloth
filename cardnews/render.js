// 사용법: node render.js [issueId ...]
// out/<issue>/NN.png (1080x1350, 인스타 업로드용) + out/<issue>/caption.txt + out/sheets/<issue>.png (미리보기)
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const ROOT = __dirname;
const NOW = process.env.NOW || '2026-12-02';
const ALL = ['hiking', 'market', 'aisong', 'waffle', 'cake', 'boong', 'tax', 'gta', 'luck', 'retro', 'leave', 'wage', 'travel', 'habit', 'recap', 'wrap', 'lego', 'olive', 'glass', 'tesla', 'dunesday', 'popmap'];

(async () => {
  const ids = process.argv.slice(2).length ? process.argv.slice(2) : ALL;
  // index.html is written as page content only (the artifact host adds the skeleton), so wrap it for local rendering
  const wrapper = path.join(ROOT, '_export.html');
  fs.writeFileSync(wrapper, '<!doctype html><html lang="ko"><head><meta charset="utf-8"></head><body>' + fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8') + '</body></html>');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 1500 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  fs.mkdirSync(path.join(ROOT, 'out', 'sheets'), { recursive: true });

  for (const id of ids) {
    await page.goto('file://' + wrapper + `?export=${id}&now=${NOW}`);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(150);
    const dir = path.join(ROOT, 'out', id);
    fs.mkdirSync(dir, { recursive: true });
    for (const f of fs.readdirSync(dir)) if (f.endsWith('.png')) fs.unlinkSync(path.join(dir, f));
    const cards = await page.$$('.card');
    const report = await page.$$eval('.card', (els) => els.map((card, i) => {
      const cb = card.getBoundingClientRect();
      const main = card.querySelector('.main');
      const issues = [];
      if (main && main.scrollHeight > main.clientHeight + 1) issues.push(`main overflow ${main.scrollHeight - main.clientHeight}px`);
      card.querySelectorAll('.main *, .cv-body *, .foot *').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.width && (r.right > cb.right - 60 + 1 || r.left < cb.left + 60 - 1) && !el.closest('.scene')) issues.push(`x-bleed <${el.tagName.toLowerCase()} class="${el.className}"> ${Math.round(r.left - cb.left)}..${Math.round(r.right - cb.left)}`);
      });
      return { i: i + 1, issues: [...new Set(issues)].slice(0, 6) };
    }));
    report.filter((r) => r.issues.length).forEach((r) => console.warn(`⚠ ${id} #${r.i}`, r.issues.join(' | ')));
    for (let i = 0; i < cards.length; i++) await cards[i].screenshot({ path: path.join(dir, `${String(i + 1).padStart(2, '0')}.png`) });
    const caption = await page.evaluate((id) => window.TB.issues.find((x) => x.id === id).caption, id);
    fs.writeFileSync(path.join(dir, 'caption.txt'), caption + '\n');

    const sheet = path.join(dir, '_sheet.html');
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.png')).sort();
    fs.writeFileSync(sheet, `<body style="margin:0;background:#1b1b1b;padding:30px;display:grid;grid-template-columns:repeat(${Math.min(files.length, 4)},1fr);gap:20px;align-content:start">${files.map((f) => `<img src="${f}" style="width:100%;display:block">`).join('')}</body>`);
    const sp = await browser.newPage({ viewport: { width: 2000, height: 400 }, deviceScaleFactor: 1 });
    await sp.goto('file://' + sheet);
    await sp.waitForLoadState('load');
    await sp.screenshot({ path: path.join(ROOT, 'out', 'sheets', `${id}.png`), fullPage: true });
    await sp.close();
    fs.unlinkSync(sheet);
    console.log(`✓ ${id}: ${files.length} cards`);
  }
  if (errors.length) console.warn('page errors:', [...new Set(errors)].join('\n'));
  await browser.close();
  fs.unlinkSync(wrapper);
})();
