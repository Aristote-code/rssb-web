// node shots16.mjs <outdir>  — full-page shots of the 16 unslop pages at 1440 and 390
import { chromium } from '/Users/ariga/.claude/skills/extract-site/node_modules/playwright/index.mjs';
import fs from 'node:fs';
import path from 'node:path';
const BASE = process.env.BASE || 'http://localhost:3320';
export const PAGES = ['/en', '/en/schemes', '/en/schemes/pension', '/en/portals', '/en/portals/ishema', '/en/portals/phone-and-ussd', '/en/services', '/en/services/individuals/apply-old-age-pension', '/en/employers', '/en/life/retiring', '/en/impact', '/en/impact/investment', '/en/impact/key-figures', '/en/about', '/en/about/leadership', '/en/news'];
const out = process.argv[2];
const only = process.env.ONLY ? process.env.ONLY.split(',') : null;
const widths = (process.env.W || '1440,390').split(',').map(Number);
fs.mkdirSync(out, { recursive: true });
const slug = (p, i) => String(i + 1).padStart(2, '0') + '-' + (p === '/en' ? 'home' : p.slice(4).replace(/\//g, '-'));
const browser = await chromium.launch();
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce', deviceScaleFactor: 1 });
  await Promise.all([0, 1, 2, 3].map(async (lane) => {
    for (let i = lane; i < PAGES.length; i += 4) {
      const p = PAGES[i];
      if (only && !only.includes(p)) continue;
      const page = await ctx.newPage();
      await page.goto(BASE + p, { waitUntil: 'networkidle', timeout: 90000 });
      await page.evaluate(async () => { const h = document.documentElement.scrollHeight; for (let y = 0; y < h; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); } window.scrollTo(0, 0); });
      await page.waitForTimeout(500);
      await page.screenshot({ path: path.join(out, `${slug(p, i)}-${w}.png`), fullPage: true });
      await page.close();
    }
  }));
  await ctx.close();
}
await browser.close();
console.log('done');
