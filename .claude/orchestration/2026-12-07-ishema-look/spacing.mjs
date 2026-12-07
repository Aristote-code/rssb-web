import { chromium } from '/Users/ariga/.claude/skills/extract-site/node_modules/playwright/index.mjs';
const b = await chromium.launch();
for (const [w, h] of [[1440, 900], [1024, 768], [768, 1024], [390, 844]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  await p.goto('http://localhost:3320/en', { waitUntil: 'networkidle' });
  const r = await p.evaluate(() => {
    const vis = (els) => [...els].find((e) => e.getBoundingClientRect().height > 0);
    const nav = document.querySelector('.site-nav').getBoundingClientRect();
    const h1 = document.querySelector('#home-headline').getBoundingClientRect();
    const row = vis(document.querySelectorAll('.site-carousel-row, .site-carousel-phone')).getBoundingClientRect();
    const tile = vis(document.querySelectorAll('.site-tile')).getBoundingClientRect();
    const rows = [...document.querySelectorAll('.site-carousel-row, .site-carousel-phone')].filter((e) => e.getBoundingClientRect().height > 0);
    const lastTile = [...rows.at(-1).querySelectorAll('.site-tile')].find((t) => t.getBoundingClientRect().height > 0).getBoundingClientRect();
    const hero = document.querySelector('.site-home-hero').getBoundingClientRect();
    const proof = document.querySelector('.site-home-hero').nextElementSibling?.getBoundingClientRect();
    return { navBottom: nav.bottom, h1Top: h1.top, h1Bottom: h1.bottom, gapNavH1: h1.top - nav.bottom, firstTileTop: tile.top, gapH1Row: tile.top - h1.bottom, visibleOfFirstRow: innerHeight - tile.top, lastRowBottom: lastTile.bottom, heroBottom: hero.bottom, fadeUnderLastRow: hero.bottom - lastTile.bottom, nextSectionTop: proof?.top };
  });
  console.log(w + 'x' + h, JSON.stringify(r));
  await ctx.close();
}
await b.close();
