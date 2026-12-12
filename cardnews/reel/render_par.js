// node reel/render_par.js popmap2 [workers=4] [fps=60]  → 60fps frames rendered in parallel, tmix motion blur → out/reel/<id>.mp4
const { chromium } = require('playwright');
const { spawnSync } = require('child_process');
const path = require('path'); const fs = require('fs');
(async () => {
  const id = process.argv[2] || 'popmap2', N = +(process.argv[3] || 4), fps = +(process.argv[4] || 60);
  const outDir = path.join(__dirname, '..', 'out', 'reel'), fr = path.join(outDir, id + '_frames');
  fs.mkdirSync(fr, { recursive: true });
  const browser = await chromium.launch();
  const open = async () => { const p = await browser.newPage({ viewport: { width: 1080, height: 1920 } }); await p.goto('file://' + path.join(__dirname, id + '.html')); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400); return p; };
  const p0 = await open(); const dur = await p0.evaluate(() => window.DURATION); await p0.close();
  const n = Math.ceil(dur * fps); let done = 0;
  await Promise.all([...Array(N)].map(async (_, w) => {
    const p = await open();
    for (let f = w; f < n; f += N) {
      const file = path.join(fr, String(f).padStart(5, '0') + '.jpg');
      if (fs.existsSync(file)) { done++; continue; }
      await p.evaluate((t) => window.render(t), f / fps);
      await p.screenshot({ path: file, type: 'jpeg', quality: 92 });
      if (++done % 300 === 0) console.log(`frame ${done}/${n}`);
    }
  }));
  await browser.close();
  const out = path.join(outDir, id + '.mp4');
  const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(fps), '-i', path.join(fr, '%05d.jpg'), ...(fps > 30 ? ['-vf', 'tmix=frames=2,fps=30'] : []), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'medium', '-crf', '20', '-movflags', '+faststart', out], { stdio: 'inherit' });
  if (r.status === 0) { fs.rmSync(fr, { recursive: true }); console.log('✓', out, dur.toFixed(2) + 's'); } else console.log('ffmpeg failed');
})();
