// node record.cjs <base> <outdir> : scroll recordings (webm -> mp4 via ffmpeg) home + portfolio at 1440 (chromium) and 390 (webkit)
const { chromium, webkit } = require('playwright-core');
const fs = require('fs'); const path = require('path');
const base = process.argv[2]; const out = path.resolve(process.argv[3]); fs.mkdirSync(out, { recursive: true });
(async () => {
  for (const [W, H, eng] of [[1440, 900, chromium], [390, 844, webkit]]) {
    for (const r of ['', 'portfolio/']) {
      const br = await eng.launch();
      const ctx = await br.newContext({ viewport: { width: W, height: H }, recordVideo: { dir: out, size: { width: W, height: H } } });
      const pg = await ctx.newPage();
      await pg.goto(base + r, { waitUntil: 'load' });
      await pg.waitForTimeout(r ? 1500 : 6000);
      const total = await pg.evaluate(() => document.documentElement.scrollHeight);
      const steps = Math.ceil(total / 60);
      for (let i = 0; i < steps; i++) { await pg.mouse.wheel(0, 60); await pg.waitForTimeout(W < 500 ? 40 : 45); }
      await pg.waitForTimeout(1200);
      const v = pg.video(); await ctx.close(); await br.close();
      const src = await v.path(); const name = `${r ? 'portfolio' : 'home'}-${W}`;
      fs.renameSync(src, `${out}/${name}.webm`); console.log(name, total);
    }
  }
})();
