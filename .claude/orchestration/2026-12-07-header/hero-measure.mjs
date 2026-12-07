// node hero-measure.mjs — hero geometry at 1440x900 and 390x844: bar bottom, headline, first row, last row, credits, hero end
import { chromium } from '/Users/ariga/.claude/skills/extract-site/node_modules/playwright/index.mjs';
const b = await chromium.launch();
const res = {};
for (const [w, h] of [[1440, 900], [390, 844], [1024, 768], [768, 1024]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
  await p.goto('http://localhost:3320/en', { waitUntil: 'networkidle' });
  res[`${w}x${h}`] = await p.evaluate(() => {
    const r = (s) => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return [Math.round(b.top), Math.round(b.bottom)]; };
    const rows = [...document.querySelectorAll('.site-carousel-row')].filter(e => e.offsetParent).map(e => { const b = e.getBoundingClientRect(); return [Math.round(b.top), Math.round(b.bottom)]; });
    const nav = document.querySelector('.site-bar') || document.querySelector('.site-nav');
    return { barBottom: Math.round(nav.getBoundingClientRect().bottom), h1: r('main h1'), rows, credits: r('.site-hero-credits'), hero: r('.site-home-hero') };
  });
  await p.close();
}
console.log(JSON.stringify(res, null, 1));
await b.close();
