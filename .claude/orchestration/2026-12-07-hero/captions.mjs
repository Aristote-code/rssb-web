// node captions.mjs — contrast of every tile caption against the lightest pixel behind its text
import { chromium } from '/Users/ariga/.claude/skills/extract-site/node_modules/playwright/index.mjs';
import sharp from '/Users/ariga/Documents/rssb-web/node_modules/sharp/dist/index.mjs';
const lum = ([r, g, b]) => { const f = c => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const b = await chromium.launch();
let worstAll = 99;
for (const w of [1440, 390]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
  await p.goto('http://localhost:3320/en', { waitUntil: 'networkidle' });
  const sel = w < 768 ? '.site-carousel-phone a.site-tile' : '.site-carousel-list:not(.site-carousel-copy) a.site-tile';
  const n = await p.$$eval(sel, a => a.length);
  for (let i = 0; i < n; i++) {
    const info = await p.evaluate(([s, i]) => {
      const a = document.querySelectorAll(s)[i];
      const t = a.querySelector('.site-tile-caption span span') || a.querySelector('span span span');
      a.scrollIntoView({ block: 'center', inline: 'center' });
      const r = t.getBoundingClientRect();
      return { kind: a.dataset.kind, text: t.textContent, color: getComputedStyle(t).color, r: [r.x, r.y, r.width, r.height] };
    }, [sel, i]);
    await p.waitForTimeout(400);
    const r = await p.evaluate(([s, i]) => { const a = document.querySelectorAll(s)[i]; const t = a.querySelector('.site-tile-caption span span') || a.querySelector('span span span'); t.style.color = 'transparent'; const r = t.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; }, [sel, i]);
    await p.waitForTimeout(100);
    const clip = { x: Math.max(0, r[0]), y: Math.max(0, r[1]), width: Math.min(r[2], w - Math.max(0, r[0])), height: r[3] };
    if (clip.width <= 2) continue;
    const buf = await p.screenshot({ clip });
    const { data, info: im } = await sharp(buf).raw().toBuffer({ resolveWithObject: true });
    let light = [0, 0, 0], lmax = -1;
    for (let k = 0; k < data.length; k += im.channels) { const px = [data[k], data[k + 1], data[k + 2]]; const L = lum(px); if (L > lmax) { lmax = L; light = px; } }
    const fg = info.color.match(/\d+/g).slice(0, 3).map(Number);
    const c = cr(fg, light);
    if (info.kind !== 'number') worstAll = Math.min(worstAll, c);
    console.log(w, info.kind.padEnd(9), c.toFixed(2).padStart(6), JSON.stringify(info.text), 'lightest bg', light.join(','));
    await p.evaluate(([s, i]) => { const a = document.querySelectorAll(s)[i]; const t = a.querySelector('.site-tile-caption span span') || a.querySelector('span span span'); t.style.color = ''; }, [sel, i]);
  }
  await p.close();
}
console.log('LOWEST caption contrast (scrimmed tiles):', worstAll.toFixed(2));
await b.close();
