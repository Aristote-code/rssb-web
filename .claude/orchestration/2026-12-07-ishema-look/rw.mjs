import { chromium } from '/Users/ariga/.claude/skills/extract-site/node_modules/playwright/index.mjs';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const errs = []; p.on('console', (m) => { if (['error', 'warning'].includes(m.type())) errs.push(m.text().slice(0, 150)); });
await p.goto('http://localhost:3320/rw', { waitUntil: 'networkidle' }); await p.waitForTimeout(3500);
console.log(await p.locator('#home-headline').innerText(), '| rotating word present:', await p.locator('.site-hero-word').count(), '| console:', errs);
await p.screenshot({ path: new URL('./shots/hero-rw-1440.png', import.meta.url).pathname }); await b.close();
