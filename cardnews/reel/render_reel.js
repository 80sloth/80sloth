// node reel/render_reel.js popmap [--stills t1,t2,...]  → out/reel/popmap.mp4 (1080x1920, 30fps)
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path'); const fs = require('fs');
(async () => {
  const id = process.argv[2] || 'popmap';
  const stills = (process.argv.indexOf('--stills') > 0) ? process.argv[process.argv.indexOf('--stills') + 1].split(',').map(Number) : null;
  const outDir = path.join(__dirname, '..', 'out', 'reel'); fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(__dirname, id + '.html'));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  const dur = await page.evaluate(() => window.DURATION);
  if (stills) {
    for (const t of stills) { await page.evaluate((t) => window.render(t), t); await page.waitForTimeout(60); await page.screenshot({ path: path.join(outDir, `${id}_${t}.jpg`), type: 'jpeg', quality: 85 }); }
    console.log('duration', dur.toFixed(2)); await browser.close(); return;
  }
  const blur = process.argv.includes('--blur'); const fps = blur ? 60 : 30, n = Math.ceil(dur * fps);
  const out = path.join(outDir, id + '.mp4');
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', ...(blur ? ['-vf', 'tmix=frames=2,fps=30'] : []), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'medium', '-crf', '18', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let f = 0; f < n; f++) {
    await page.evaluate((t) => window.render(t), f / fps);
    const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    if (f % 150 === 0) console.log(`frame ${f}/${n}`);
  }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
  await browser.close(); console.log('✓', out, dur.toFixed(2) + 's');
})();
