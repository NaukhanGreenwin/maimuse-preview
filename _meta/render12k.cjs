// Render brand SVGs to PNG (alpha from Chrome) -> exact colours rebuilt in python. Tiles for 12K.
const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');
const B = path.resolve(__dirname, '../brand');
(async () => {
  const br = await chromium.launch();
  const pg = await br.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 });
  for (const v of ['dark', 'white']) {
    const svg = fs.readFileSync(`${B}/mai-muse-logo-${v}.svg`, 'utf8');
    const uri = 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
    // 12K: 12288px square via 4x4 tiles of 3072 at DPR 1 (img 12288 css px, shifted)
    const T = 3072, N = 4;
    await pg.setViewportSize({ width: T, height: T });
    await pg.setContent(`<html><body style="margin:0;background:transparent;overflow:hidden"><img id=i src="${uri}" style="position:absolute;left:0;top:0;width:${T * N}px;height:${T * N}px"></body></html>`);
    await pg.waitForFunction(() => document.getElementById('i').complete);
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
      await pg.evaluate(([x, y]) => { const i = document.getElementById('i'); i.style.left = x + 'px'; i.style.top = y + 'px'; }, [-c * T, -r * T]);
      await pg.screenshot({ path: `${B}/_tile-${v}-${r}-${c}.png`, omitBackground: true });
    }
  }
  await br.close();
})();
