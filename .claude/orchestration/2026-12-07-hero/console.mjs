import { chromium } from '/Users/ariga/.claude/skills/extract-site/node_modules/playwright/index.mjs';
const b = await chromium.launch();
for (const path of ['/en', '/rw']) for (const w of [1440, 390]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 } });
  const msgs = [];
  p.on('console', m => { if (['error', 'warning'].includes(m.type())) msgs.push(m.type() + ': ' + m.text().slice(0, 160)); });
  p.on('pageerror', e => msgs.push('pageerror: ' + e.message));
  await p.goto('http://localhost:3320' + path, { waitUntil: 'networkidle' });
  await p.waitForTimeout(4000);
  await p.evaluate(() => scrollTo(0, 900)); await p.waitForTimeout(1500);
  console.log(path, w, msgs.length ? msgs : 'clean');
  await p.close();
}
await b.close();
