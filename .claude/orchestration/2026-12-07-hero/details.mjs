import { chromium } from '/Users/ariga/.claude/skills/extract-site/node_modules/playwright/index.mjs';
const BASE = 'http://localhost:3320'; const out = process.argv[2];
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto(BASE + '/en', { waitUntil: 'networkidle' });
await p.evaluate(() => window.scrollTo(0, 600)); 
const n = '.site-carousel-row:nth-of-type(1) .site-carousel-list:not(.site-carousel-copy) a[data-kind="number"]';
const samples = [];
for (let i = 0; i < 16; i++) { await p.waitForTimeout(500); samples.push(await p.$eval(n, a => [Math.round(a.getBoundingClientRect().x), a.querySelector('span span, span').textContent])); }
console.log(JSON.stringify(samples));
await p.waitForTimeout(1500);
await p.screenshot({ path: out + '/number-tile-1440.png', clip: { x: 0, y: 0, width: 1440, height: 900 } });
// hover a tile to show arrow, and keyboard focus on another
const t3 = '.site-carousel-row:nth-of-type(1) .site-carousel-list:not(.site-carousel-copy) a[data-kind="place"]';
{ const bb = await (await p.$(t3)).boundingBox(); await p.mouse.move(bb.x + bb.width / 2, Math.min(bb.y + 200, 880)); } await p.waitForTimeout(600);
await p.screenshot({ path: out + '/hover-1440.png' });
await p.mouse.move(700, 50);
await p.keyboard.press('Tab'); // ensure keyboard modality
await p.focus('.site-carousel-row:nth-of-type(2) .site-carousel-list:not(.site-carousel-copy) a[data-kind="product"]');
await p.keyboard.press('Shift+Tab'); await p.keyboard.press('Tab');
await p.waitForTimeout(700);
await p.screenshot({ path: out + '/focus-row2-1440.png' });
await b.close();
