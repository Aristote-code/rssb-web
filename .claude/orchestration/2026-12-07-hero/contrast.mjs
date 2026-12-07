// node contrast.mjs — contrast of every hero text line against the fade behind it (text and tiles hidden, bg sampled)
import { chromium } from '/Users/ariga/.claude/skills/extract-site/node_modules/playwright/index.mjs';
import sharp from '/Users/ariga/Documents/rssb-web/node_modules/sharp/dist/index.mjs';
const BASE = process.env.BASE || 'http://localhost:3320';
const lum = ([r, g, b]) => { const f = c => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const parse = s => s.match(/[\d.]+/g).map(Number);
const b = await chromium.launch();
for (const w of (process.env.W || '1440,1024,768,390').split(',').map(Number)) {
  const p = await b.newPage({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
  await p.goto(BASE + '/en', { waitUntil: 'networkidle' });
  const items = await p.evaluate(() => {
    const hero = document.querySelector('.site-home-hero');
    const els = [...hero.querySelectorAll('h1, p, a, label, span')].filter(e => !e.closest('.site-carousel') && e.childElementCount === 0 && e.textContent.trim());
    return els.map(e => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return { text: e.textContent.trim().slice(0, 40), x: r.x + scrollX, y: r.y + scrollY, w: r.width, h: r.height, color: cs.color, fs: parseFloat(cs.fontSize) }; });
  });
  await p.addStyleTag({ content: '.site-home-hero *{color:transparent!important;border-color:transparent!important;background:transparent!important;box-shadow:none!important;text-decoration-color:transparent!important} .site-home-hero svg{opacity:0!important} .site-carousel{visibility:hidden!important} header{visibility:hidden!important}' });
  const h = await p.evaluate(() => document.querySelector('.site-home-hero').getBoundingClientRect().height);
  await p.setViewportSize({ width: w, height: Math.ceil(h) });
  const buf = await p.screenshot();
  const { data, info } = await sharp(buf).raw().toBuffer({ resolveWithObject: true });
  const px = (x, y) => { x = Math.max(0, Math.min(info.width - 1, Math.round(x))); y = Math.max(0, Math.min(info.height - 1, Math.round(y))); const i = (y * info.width + x) * info.channels; return [data[i], data[i + 1], data[i + 2]]; };
  let low = 99;
  for (const it of items) {
    const c = parse(it.color); let a = c[3] ?? 1;
    let worst = 99;
    for (const yy of [it.y + 1, it.y + it.h / 2, it.y + it.h - 1]) {
      const bg = px(it.x + it.w / 2, yy);
      const fg = [0, 1, 2].map(k => c[k] * a + bg[k] * (1 - a));
      worst = Math.min(worst, cr(fg, bg));
    }
    low = Math.min(low, worst);
    console.log(w, worst.toFixed(2).padStart(6), it.fs + 'px', JSON.stringify(it.text), it.color);
  }
  console.log(w, 'LOWEST', low.toFixed(2));
  await p.close();
}
await b.close();
