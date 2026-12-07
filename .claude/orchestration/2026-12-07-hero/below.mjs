// node below.mjs <outdir> — full page below the hero on hero (3320) and main (3321), pixel diff
import { chromium } from '/Users/ariga/.claude/skills/extract-site/node_modules/playwright/index.mjs';
import sharp from '/Users/ariga/Documents/rssb-web/node_modules/sharp/dist/index.mjs';
const out = process.argv[2];
const b = await chromium.launch();
async function shot(base, w, name) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce', deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  await p.goto(base + '/en', { waitUntil: 'networkidle', timeout: 180000 });
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } scrollTo(0, 0); });
  await p.waitForTimeout(1500);
  const top = await p.evaluate(() => { const s = document.querySelector('main > section:nth-of-type(2)'); return s.getBoundingClientRect().top + scrollY; });
  const file = `${out}/below-${name}-${w}.png`;
  await p.screenshot({ path: file, fullPage: true });
  await ctx.close();
  return { file, top };
}
for (const w of [1440, 390]) {
  const a = await shot('http://localhost:3320', w, 'hero');
  const m = await shot('http://localhost:3321', w, 'main');
  const ma = await sharp(a.file).metadata(), mm = await sharp(m.file).metadata();
  const hA = ma.height - a.top, hM = mm.height - m.top;
  const h = Math.min(hA, hM);
  const ca = await sharp(a.file).extract({ left: 0, top: Math.round(a.top), width: w, height: Math.floor(h) }).raw().toBuffer();
  const cm = await sharp(m.file).extract({ left: 0, top: Math.round(m.top), width: w, height: Math.floor(h) }).raw().toBuffer();
  let diff = 0; const ch = ca.length / (w * Math.floor(h));
  const rows = new Set();
  for (let i = 0; i < ca.length; i += ch) { if (Math.abs(ca[i] - cm[i]) + Math.abs(ca[i + 1] - cm[i + 1]) + Math.abs(ca[i + 2] - cm[i + 2]) > 30) { diff++; rows.add(Math.floor(i / ch / w)); } }
  await sharp(a.file).extract({ left: 0, top: Math.round(a.top), width: w, height: Math.floor(h) }).toFile(`${out}/below-hero-${w}-crop.png`);
  await sharp(m.file).extract({ left: 0, top: Math.round(m.top), width: w, height: Math.floor(h) }).toFile(`${out}/below-main-${w}-crop.png`);
  const rr = [...rows].sort((x, y) => x - y);
  console.log(w, { heroBelowHeight: hA, mainBelowHeight: hM, diffPixels: diff, diffRowsFirstLast: [rr[0], rr[rr.length - 1]], diffRowCount: rr.length });
}
await b.close();
