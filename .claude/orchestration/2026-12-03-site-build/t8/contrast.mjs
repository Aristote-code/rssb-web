import { chromium } from '/Users/ariga/.claude/skills/extract-site/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const src = fs.readFileSync('/Users/ariga/Documents/rssb-web/lib/routes.ts', 'utf8');
const routes = [...src.match(/new Set\(\[([\s\S]*?)\]\)/)[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]);
const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
const pairs = new Map();
for (const r of routes) {
  const p = await ctx.newPage(); await p.goto(`http://localhost:3320/en${r === '/' ? '' : r}`, { waitUntil: 'networkidle' });
  const res = await p.evaluate(() => {
    const parse = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const v = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return { r: v[0], g: v[1], b: v[2], a: v[3] ?? 1 }; };
    const lum = ({ r, g, b }) => { const f = (x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
    const blend = (fg, bg) => ({ r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a), a: 1 });
    const bgOf = (el) => { for (let e = el; e; e = e.parentElement) { const s = getComputedStyle(e); if (s.backgroundImage.includes('gradient')) { const cs = [...s.backgroundImage.matchAll(/rgba?\([^)]+\)/g)].map((m) => parse(m[0])); if (cs.length) return cs.reduce((a, c) => (lum(c) > lum(a) ? c : a)); } const c = parse(s.backgroundColor); if (c && c.a > 0.5) return c; if (s.backgroundImage.includes('url(') || e.tagName === 'IMG') return null; } return { r: 255, g: 255, b: 255, a: 1 }; };
    const out = [];
    document.querySelectorAll('body *').forEach((el) => {
      if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return;
      const s = getComputedStyle(el); if (s.visibility === 'hidden' || s.opacity === '0' || el.closest('[aria-hidden="true"],.sr-only,[hidden]')) return;
      const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return;
      if (el.closest('[aria-disabled="true"]') || el.closest('footer') && /RSSB/.test(el.textContent) && parseFloat(s.fontSize) > 90) return;
      const bg = bgOf(el); if (!bg) return; let fg = parse(s.color); if (!fg) return; fg = blend(fg, bg);
      const L1 = lum(fg), L2 = lum(bg); const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
      const large = parseFloat(s.fontSize) >= 24 || (parseFloat(s.fontSize) >= 18.66 && +s.fontWeight >= 700);
      out.push({ ratio: +ratio.toFixed(2), fg: s.color, bg: `rgb(${bg.r},${bg.g},${bg.b})`, size: s.fontSize, large, text: el.textContent.trim().slice(0, 40) });
    });
    return out;
  });
  for (const x of res) { const k = `${x.fg} on ${x.bg} ${x.size}`; if (!pairs.has(k) || pairs.get(k).ratio > x.ratio) pairs.set(k, { ...x, r }); }
  await p.close();
}
const list = [...pairs.values()].sort((a, b) => a.ratio - b.ratio);
for (const x of list.slice(0, 15)) console.log(x.ratio, x.large ? 'large' : 'normal', x.size, x.fg, 'on', x.bg, x.r, '|', x.text);
console.log('below AA:', list.filter((x) => x.ratio < (x.large ? 3 : 4.5)).length);
await b.close();
