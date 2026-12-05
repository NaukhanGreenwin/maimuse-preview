// QA: node qa.cjs <base> <outdir> [routes]  -> per-route: console errors, failed requests, overflow, broken imgs, viewport shots while scrolling
const { chromium, webkit } = require('playwright-core');
const fs = require('fs');
const base = process.argv[2]; const out = process.argv[3]; fs.mkdirSync(out, { recursive: true });
const routes = (process.argv[4] || ',portfolio/,portfolio/crown-dental/,portfolio/kit-kat-powder-bath/,services/,about/,contact/').split(',');
const widths = (process.env.W || '1440:chromium,390:webkit,768:chromium,1920:chromium').split(',').map((s) => s.split(':'));
const SHOTS = process.env.SHOTS !== '0';
(async () => {
  const report = [];
  for (const [w, eng] of widths) {
    const br = await (eng === 'webkit' ? webkit : chromium).launch();
    const W = +w; const H = W <= 430 ? 844 : W <= 800 ? 1024 : W >= 1900 ? 1080 : 900;
    const ctx = await br.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: W <= 430 ? 2 : 1, isMobile: false, hasTouch: W <= 800 });
    for (const r of routes) {
      const pg = await ctx.newPage();
      const errs = []; const fails = [];
      pg.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
      pg.on('pageerror', (e) => errs.push('PAGEERR ' + e.message));
      pg.on('requestfailed', (q) => fails.push(q.url() + ' ' + (q.failure() || {}).errorText));
      pg.on('response', (q) => { if (q.status() >= 400) fails.push(q.status() + ' ' + q.url()); });
      await pg.goto(base + r, { waitUntil: 'load' });
      await pg.waitForTimeout(2600);
      const total = await pg.evaluate(() => document.documentElement.scrollHeight);
      const tag = `${W}-${(r || 'home').replace(/\//g, '_') || 'home'}`;
      let i = 0;
      for (let y = 0; y < total; y += Math.round(H * 0.9)) {
        await pg.mouse.wheel(0, i === 0 ? 0 : Math.round(H * 0.9));
        await pg.evaluate((yy) => { if (!window.__lenis) window.scrollTo(0, yy); }, y);
        await pg.waitForTimeout(900);
        if (SHOTS && i < 40) await pg.screenshot({ path: `${out}/${tag}-${String(i).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 60 });
        i++;
      }
      await pg.waitForTimeout(800);
      const chk = await pg.evaluate(() => {
        const vw = document.documentElement.clientWidth; const off = [];
        document.querySelectorAll('body *').forEach((el) => {
          const r = el.getBoundingClientRect(); if (!r.width) return;
          if (r.right > vw + 1 && !el.closest('.hgal,.marquee,.lb,.film,.cursor,.grain,.preloader,.sr-only,.skip')) {
            let p = el.parentElement, clipped = false; while (p) { const s = getComputedStyle(p); if (s.overflowX !== 'visible' || s.overflow === 'hidden' || s.overflowX === 'clip') { const pr = p.getBoundingClientRect(); if (pr.right <= vw + 1) { clipped = true; break; } } p = p.parentElement; }
            if (!clipped) off.push((el.className && el.className.baseVal === undefined ? el.className : el.tagName) + ' ' + Math.round(r.right));
          }
        });
        const broken = [...document.images].filter((im) => im.complete && im.naturalWidth === 0 && im.loading !== 'lazy').map((im) => im.src);
        const imgs = [...document.images].filter((im) => im.naturalWidth > 0).map((im) => [im.currentSrc.split('/').pop(), Math.round(im.getBoundingClientRect().width), im.naturalWidth]);
        return { sw: document.documentElement.scrollWidth, vw, off: [...new Set(off)].slice(0, 12), broken, imgs: imgs.slice(0, 6), h1: document.querySelector('h1')?.textContent?.trim().slice(0, 60) };
      });
      report.push({ w: W, eng, r, errs, fails: [...new Set(fails)].slice(0, 10), ...chk });
      console.log(W, eng, r || 'home', 'errs', errs.length, 'fails', fails.length, 'sw', chk.sw, chk.vw, 'off', chk.off.length, 'broken', chk.broken.length);
      await pg.close();
    }
    await br.close();
  }
  fs.writeFileSync(`${out}/report.json`, JSON.stringify(report, null, 1));
})();
