// node harvey.mjs — reference shots of harvey.ai/solutions/technology at 1510 (rest and one menu open)
import { chromium } from '/Users/ariga/.claude/skills/extract-site/node_modules/playwright/index.mjs';
const dir = new URL('./shots/', import.meta.url).pathname;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1510, height: 900 } });
await p.goto('https://www.harvey.ai/solutions/technology', { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
await p.waitForTimeout(2000);
await p.screenshot({ path: dir + 'harvey-rest.png' });
const nav = await p.evaluate(() => [...document.querySelectorAll('header button, header a')].slice(0, 20).map(e => { const r = e.getBoundingClientRect(); return [e.textContent.trim().slice(0, 20), Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]; }));
console.log(JSON.stringify(nav));
await p.mouse.move(490, 36); await p.waitForTimeout(900); await p.screenshot({ path: dir + 'harvey-menu.png' }); const btn = null;
if (btn) { await btn.hover(); await p.waitForTimeout(800); await p.screenshot({ path: dir + 'harvey-menu.png' }); }
await b.close();
