// 사용법: node render.js  → out/ 폴더에 카드별 PNG(1080×1350) + 전체 미리보기(contact-sheet.png) 생성
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const outDir = path.join(__dirname, 'out');
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 1400 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(__dirname, 'cards.html'));
  await page.evaluate(() => document.fonts.ready);
  const ids = await page.$$eval('section.card', els => els.map(e => e.id));
  for (const id of ids) {
    const el = await page.$('#' + id);
    // 콘텐츠가 카드 밖으로 넘치는지 검사
    const overflow = await el.evaluate(e => {
      const main = e.querySelector('.main') || e;
      return { card: e.scrollHeight > e.clientHeight, main: main.scrollHeight > main.clientHeight + 1 };
    });
    if (overflow.card || overflow.main) console.warn(`⚠ ${id} overflow`, overflow);
    await el.screenshot({ path: path.join(outDir, `hyrox_${id.slice(1)}.png`) });
  }
  // 전체 미리보기 (5×2 그리드, 축소)
  const files = ids.map(id => 'file://' + path.join(outDir, `hyrox_${id.slice(1)}.png`));
  const sheetHtml = path.join(outDir, '_sheet.html');
  fs.writeFileSync(sheetHtml, `<body style="margin:0;background:#1b1b1b;padding:40px;display:grid;grid-template-columns:repeat(5,1fr);gap:24px;align-content:start">${ids.filter(id => /^c\d+$/.test(id)).map(id => `<img src="hyrox_${id.slice(1)}.png" style="width:100%;display:block">`).join('')}</body>`);
  const sheet = await browser.newPage({ viewport: { width: 2000, height: 400 }, deviceScaleFactor: 1 });
  await sheet.goto('file://' + sheetHtml);
  await sheet.waitForLoadState('load');
  await sheet.screenshot({ path: path.join(outDir, 'contact-sheet.png'), fullPage: true });
  fs.unlinkSync(sheetHtml);
  await browser.close();
  console.log('rendered', ids.length, 'cards →', outDir);
})();
