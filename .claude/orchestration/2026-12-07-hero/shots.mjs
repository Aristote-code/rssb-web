// node shots.mjs <outdir> [prefix] — hero screenshots: 1440x900 first screen, full hero at 1440/1024/768/390
import { chromium } from '/Users/ariga/.claude/skills/extract-site/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const BASE = process.env.BASE || 'http://localhost:3320';
const out = process.argv[2]; const pre = process.argv[3] || '';
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch();
const widths = (process.env.W || '1440,1024,768,390').split(',').map(Number);
for (const w of widths) {
  const ctx = await b.newContext({ viewport: { width: w, height: w < 768 ? 844 : 900 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ': ' + m.text().slice(0, 300)); });
  await p.goto(BASE + (process.env.PATH_ || '/en'), { waitUntil: 'networkidle', timeout: 120000 });
  await p.waitForTimeout(1500);
  if (w === 1440) await p.screenshot({ path: `${out}/${pre}hero-1440x900.png` });
  const h = await p.evaluate(() => { const s = document.querySelector('.site-home-hero'); return s ? s.getBoundingClientRect().height + 200 : 1800; });
  await p.setViewportSize({ width: w, height: Math.ceil(h) });
  await p.waitForTimeout(800);
  await p.screenshot({ path: `${out}/${pre}hero-full-${w}.png` });
  console.log(w, 'hero height', h - 200, errs.join('\n'));
  await ctx.close();
}
await b.close();
