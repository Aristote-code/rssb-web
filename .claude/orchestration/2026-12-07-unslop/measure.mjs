// node measure.mjs <out.json>  — type and spacing metrics on every /en route at 1440 and 390.
// Text sizes used, section padding, heading-to-content gap, off-grid spacing, sibling padding, row heights.
import { chromium } from '/Users/ariga/.claude/skills/extract-site/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const BASE = process.env.BASE || 'http://localhost:3320';
const src = fs.readFileSync('/Users/ariga/Documents/rssb-web/lib/routes.ts', 'utf8');
const routes = [...src.match(/new Set\(\[([\s\S]*?)\]\)/)[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]).filter((r) => !r.startsWith('/styleguide'));
const out = process.argv[2];
const b = await chromium.launch();
const data = {};
for (const w of [1440, 390]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
  let i = 0;
  await Promise.all([0, 1, 2, 3, 4].map(async () => {
    while (i < routes.length) {
      const r = routes[i++];
      const p = await ctx.newPage();
      await p.goto(`${BASE}/en${r === '/' ? '' : r}`, { waitUntil: 'networkidle', timeout: 90000 });
      const m = await p.evaluate(() => {
        const px = (v) => parseFloat(v) || 0;
        const main = document.querySelector('main');
        const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1 && !e.closest('.sr-only,[aria-hidden="true"],[hidden]'); };
        // text sizes
        const sizes = {};
        main.querySelectorAll('*').forEach((e) => {
          if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return;
          if (!vis(e) || e.closest('[data-part="region"] svg, svg')) return;
          const s = getComputedStyle(e);
          const fam = /mono/i.test(s.fontFamily) ? 'mono' : /serif/i.test(s.fontFamily) && !/sans/i.test(s.fontFamily) ? 'serif' : 'sans';
          const k = `${fam} ${Math.round(px(s.fontSize))}/${Math.round(px(s.lineHeight)) || 'n'} ${s.fontWeight}`;
          sizes[k] = (sizes[k] || 0) + 1;
        });
        // sections
        const secs = [...main.children].filter((s) => s.tagName === 'SECTION' || s.tagName === 'DIV').map((s) => ({ pt: Math.round(px(getComputedStyle(s).paddingTop)), pb: Math.round(px(getComputedStyle(s).paddingBottom)), id: s.getAttribute('aria-labelledby') || s.getAttribute('aria-label') || s.className.toString().slice(0, 30) }));
        // heading → content gap (h2 → next block in the same container)
        const gaps = [];
        main.querySelectorAll('h2').forEach((h) => {
          if (!vis(h)) return;
          let blk = h; while (blk.parentElement && !blk.nextElementSibling && blk.parentElement !== main) blk = blk.parentElement;
          let head = blk; // climb to the header wrapper whose sibling is the content
          if (head === h && h.parentElement && h.parentElement.children.length <= 3 && h.parentElement.nextElementSibling) head = h.parentElement.closest('div') || h.parentElement;
          const nxt = head.nextElementSibling;
          if (nxt && vis(nxt)) gaps.push(Math.round(nxt.getBoundingClientRect().top - head.getBoundingClientRect().bottom));
        });
        // off-grid spacing (not a multiple of 4, ignoring 0-2 nudges and 1px borders)
        const off = {};
        main.querySelectorAll('*').forEach((e) => {
          if (!vis(e) || e.closest('svg,[data-part="region"] table')) return;
          const s = getComputedStyle(e);
          for (const prop of ['paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight', 'marginTop', 'marginBottom', 'rowGap', 'columnGap']) {
            const v = px(s[prop]); if (!v || Math.abs(v) <= 2) continue;
            if (Math.round(v) % 4 !== 0 || Math.abs(v - Math.round(v)) > 0.05) { const k = `${prop}:${+v.toFixed(1)} ${e.tagName.toLowerCase()}.${String(e.className).split(' ').slice(0, 3).join('.')}`; off[k] = (off[k] || 0) + 1; }
          }
        });
        // sibling padding: children of one list/grid with differing padding
        const sib = [];
        main.querySelectorAll('ul,ol,.grid').forEach((l) => {
          const kids = [...l.children].filter(vis); if (kids.length < 2) return;
          const pads = new Set(kids.map((k) => { const s = getComputedStyle(k); return `${s.paddingTop}/${s.paddingRight}/${s.paddingBottom}/${s.paddingLeft}`; }));
          if (pads.size > 1) sib.push(`${l.tagName.toLowerCase()}.${String(l.className).slice(0, 40)} ${[...pads].join(' | ')}`);
        });
        // single-line rows: lists whose rows are one line of text but differ in height
        const rows = [];
        main.querySelectorAll('ul,ol').forEach((l) => {
          const kids = [...l.children].filter(vis); if (kids.length < 3) return;
          const hs = kids.map((k) => Math.round(k.getBoundingClientRect().height));
          const oneLine = kids.every((k) => k.querySelectorAll('p,span,a').length <= 2 && k.getBoundingClientRect().height < 80);
          if (oneLine && new Set(hs).size > 1) rows.push(`${l.tagName.toLowerCase()}.${String(l.className).slice(0, 40)} ${[...new Set(hs)].join(',')}`);
        });
        return { sizes, secs, gaps, off, sib, rows };
      });
      (data[r] ||= {})[w] = m;
      await p.close();
    }
  }));
  await ctx.close();
}
await b.close();
fs.writeFileSync(out, JSON.stringify(data, null, 1));
// summary
const allowed = new Set(['serif 72/76 400', 'serif 48/52 400', 'serif 56/60 400', 'serif 40/44 400', 'serif 32/36 400', 'serif 28/32 400', 'serif 56/56 400', 'sans 18/28 400', 'sans 18/28 500', 'sans 16/24 400', 'sans 16/24 500', 'sans 14/20 400', 'sans 14/20 500', 'mono 12/16 400']);
for (const w of [1440, 390]) {
  const sizeUse = {}; const offAll = {}; let sibN = 0, rowN = 0; const pads = {}; const gapsAll = {};
  for (const [r, v] of Object.entries(data)) {
    const m = v[w]; if (!m) continue;
    for (const k of Object.keys(m.sizes)) (sizeUse[k] ||= new Set()).add(r);
    for (const [k, n] of Object.entries(m.off)) offAll[k] = (offAll[k] || 0) + n;
    sibN += m.sib.length; rowN += m.rows.length;
    for (const s of m.secs) { const k = `${s.pt}/${s.pb}`; pads[k] = (pads[k] || 0) + 1; }
    for (const g of m.gaps) gapsAll[g] = (gapsAll[g] || 0) + 1;
  }
  console.log(`\n=== ${w}`);
  console.log('text sizes (family size/line weight → pages):');
  for (const [k, s] of Object.entries(sizeUse).sort((a, b) => b[1].size - a[1].size)) console.log(`  ${allowed.has(k) ? '   ' : 'OFF'} ${k}  ${s.size} pages${allowed.has(k) ? '' : ' e.g. ' + [...s].slice(0, 3).join(' ')}`);
  console.log('section padding top/bottom → count:', JSON.stringify(pads));
  console.log('h2 → content gap → count:', JSON.stringify(gapsAll));
  console.log('off-grid spacing values:', Object.keys(offAll).length); for (const [k, n] of Object.entries(offAll).sort((a, b) => b[1] - a[1]).slice(0, 25)) console.log('   ', n, k);
  console.log('lists with mixed sibling padding:', sibN, ' single-line lists with mixed row heights:', rowN);
}
