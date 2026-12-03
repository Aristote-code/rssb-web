import { chromium } from '/Users/ariga/.claude/skills/extract-site/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const src = fs.readFileSync('/Users/ariga/Documents/rssb-web/lib/routes.ts', 'utf8');
const routes = [...src.match(/new Set\(\[([\s\S]*?)\]\)/)[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]);
const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const found = new Map();
for (const r of routes) {
  const p = await ctx.newPage(); await p.goto(`http://localhost:3320/rw${r === '/' ? '' : r}`, { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  const hits = await p.evaluate(() => {
    const EN = /\b(the|and|for|your|of|to|with|is|are|from|on|in)\b/i;
    const out = [];
    document.querySelectorAll('h1,h2,h3,h4,p,li,a,span,td,th,dd,dt,label,button,figcaption').forEach((el) => {
      if (el.closest('[lang]') !== document.documentElement) return;
      let t = ''; el.childNodes.forEach((n) => { if (n.nodeType === 3) t += n.textContent; }); t = t.replace(/\s+/g, ' ').trim();
      if (t.split(' ').length >= 3 && EN.test(t)) out.push(t.slice(0, 120));
      // composed: an rw element with English child or vice versa in one sentence
      const kids = [...el.children].filter((c) => c.getAttribute('lang') === 'en' && /[a-z]{3}/i.test(c.textContent));
      if (t.length > 3 && /[a-z]{3}/i.test(t) && kids.length && el.tagName !== 'UL' && el.tagName !== 'NAV') out.push('MIX: ' + el.textContent.replace(/\s+/g, ' ').trim().slice(0, 120));
    });
    return out;
  });
  hits.forEach((h) => { if (!found.has(h)) found.set(h, r); });
  await p.close();
}
for (const [h, r] of found) console.log(r, '|', h);
console.log('total', found.size);
await b.close();
