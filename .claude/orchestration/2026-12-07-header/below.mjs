// node below.mjs <tag> — full page at 1440 and 390 (reduced motion), saved as shots/below-<tag>-<w>.png with the
// top of the section after the hero; `node below.mjs diff` compares tag "main" with tag "header".
import { chromium } from '/Users/ariga/.claude/skills/extract-site/node_modules/playwright/index.mjs';
import sharp from '/Users/ariga/Documents/rssb-web/node_modules/sharp/dist/index.mjs';
import fs from 'node:fs';
const dir = new URL('./shots/', import.meta.url).pathname;
const tag = process.argv[2];
if (tag !== 'diff') {
  const b = await chromium.launch();
  const meta = {};
  for (const w of [1440, 390]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce', deviceScaleFactor: 1 });
    const p = await ctx.newPage();
    await p.goto('http://localhost:3320/en', { waitUntil: 'networkidle', timeout: 180000 });
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } scrollTo(0, 0); });
    await p.waitForTimeout(1500);
    meta[w] = await p.evaluate(() => { const s = document.querySelector('main > section:nth-of-type(2)'); return s.getBoundingClientRect().top + scrollY; });
    await p.screenshot({ path: `${dir}/below-${tag}-${w}.png`, fullPage: true });
    await ctx.close();
  }
  fs.writeFileSync(`${dir}/below-${tag}.json`, JSON.stringify(meta));
  await b.close();
} else {
  const ma = JSON.parse(fs.readFileSync(`${dir}/below-main.json`)), ha = JSON.parse(fs.readFileSync(`${dir}/below-header.json`));
  for (const w of [1440, 390]) {
    const A = `${dir}/below-header-${w}.png`, M = `${dir}/below-main-${w}.png`;
    const mA = await sharp(A).metadata(), mM = await sharp(M).metadata();
    const hA = mA.height - ha[w], hM = mM.height - ma[w];
    // ignore the footer's bottom bar (it changes by design): compare up to 400 above the page end
    const h = Math.floor(Math.min(hA, hM)) - 400;
    const ca = await sharp(A).extract({ left: 0, top: Math.round(ha[w]), width: w, height: h }).raw().toBuffer();
    const cm = await sharp(M).extract({ left: 0, top: Math.round(ma[w]), width: w, height: h }).raw().toBuffer();
    let diff = 0; const ch = ca.length / (w * h); const rows = new Set();
    for (let i = 0; i < ca.length; i += ch) if (Math.abs(ca[i] - cm[i]) + Math.abs(ca[i + 1] - cm[i + 1]) + Math.abs(ca[i + 2] - cm[i + 2]) > 30) { diff++; rows.add(Math.floor(i / ch / w)); }
    const rr = [...rows].sort((x, y) => x - y);
    console.log(w, { headerBelowHeight: hA, mainBelowHeight: hM, compared: h, diffPixels: diff, diffRows: rr.length, firstLast: [rr[0], rr[rr.length - 1]] });
  }
}
