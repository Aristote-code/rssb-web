// node hero-words.mjs — the hero at 1440x900 and 390x844: y values (bar, headline lines, subheading, first tiles),
// a screenshot with each rotating word, and layout shift / headline size across a full rotation.
import { chromium } from '/Users/ariga/.claude/skills/extract-site/node_modules/playwright/index.mjs';
const dir = new URL('./shots/', import.meta.url).pathname;
const b = await chromium.launch(); const out = {};
for (const [w, h] of [[1440, 900], [390, 844], [768, 1024], [1024, 768]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.addInitScript(() => { window.__cls = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); });
  await p.goto('http://localhost:3320/en', { waitUntil: 'networkidle' }); await p.waitForTimeout(700);
  const geo = () => p.evaluate(() => {
    const r = (e) => { const b = e.getBoundingClientRect(); return [Math.round(b.top), Math.round(b.bottom), Math.round(b.left), Math.round(b.right)]; };
    const h1 = document.querySelector('#home-headline'); const lines = [...h1.querySelectorAll(':scope > [aria-hidden]')].map(r);
    const tile = [...document.querySelectorAll('.site-home-hero a')].map((a) => a.getBoundingClientRect()).filter((x) => x.width > 0 && x.top > 0)[0];
    const word = h1.querySelector('.site-hero-word');
    return { bar: Math.round(document.querySelector('.site-bar').getBoundingClientRect().bottom), h1: r(h1), lines, sub: r(document.querySelector('.site-hero-sub')), firstTileTop: Math.round(tile.top), visibleOfFirstRow: Math.min(innerHeight, Math.round(tile.bottom)) - Math.round(tile.top), word: word.textContent, wordColour: getComputedStyle(word).color, ofColour: getComputedStyle(word.parentElement).color, name: h1.querySelector('.sr-only').textContent };
  });
  const seen = [];
  for (let i = 0; i < 4; i++) {
    const g = await geo(); seen.push(g);
    if (w === 1440 || w === 390) await p.screenshot({ path: `${dir}hero-word-${i + 1}-${w}.png` });
    await p.waitForTimeout(3100);
  }
  out[`${w}x${h}`] = { first: seen[0], words: seen.map((s) => s.word), h1Sizes: [...new Set(seen.map((s) => s.h1.join(',')))], subTops: [...new Set(seen.map((s) => s.sub[0]))], cls: await p.evaluate(() => window.__cls) };
  await p.close();
}
console.log(JSON.stringify(out, null, 1));
await b.close();
