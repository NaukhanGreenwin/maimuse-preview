const { chromium } = require('playwright-core'); const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1024,height:512}});
const T=process.env.TMPDIR;const s=t=>'data:image/svg+xml;base64,'+fs.readFileSync(`${T}/lg${t}/mai-muse-logo-white.svg`).toString('base64');
const o='data:image/png;base64,'+fs.readFileSync('../harvest/img/2024_06_cropped-logo.png').toString('base64');
await p.setContent(`<body style="margin:0;background:#2b2724;display:flex"><img src="${o}" width=512><img src="${s(60)}" width=256 style="align-self:start"><img src="${s(85)}" width=256 style="align-self:start"></body>`);
await p.waitForTimeout(300);await p.screenshot({path:'/Users/jessica/.hermes/cache/scratch/mm_lg.png'});await b.close();})();
