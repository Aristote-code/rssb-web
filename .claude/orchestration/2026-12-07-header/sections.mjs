// node sections.mjs — homepage sections below the hero: offset from the first one and height, at 1440 and 390
import { chromium } from '/Users/ariga/.claude/skills/extract-site/node_modules/playwright/index.mjs';
const b = await chromium.launch(); const out = {};
for (const w of [1440, 390]) { const p = await b.newPage({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' }); await p.goto('http://localhost:3320/en', { waitUntil: 'networkidle' });
  out[w] = await p.evaluate(() => { const s = [...document.querySelectorAll('main > section')]; const t0 = s[1].getBoundingClientRect().top; return s.slice(1).map((x) => { const kids = [...x.querySelectorAll('figcaption, figure, img')].length; return [x.getAttribute('aria-labelledby'), Math.round(x.getBoundingClientRect().top - t0), Math.round(x.getBoundingClientRect().height)]; }); }); }
console.log(JSON.stringify(out)); await b.close();
