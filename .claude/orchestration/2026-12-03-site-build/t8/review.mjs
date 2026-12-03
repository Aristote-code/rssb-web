import { chromium } from '/Users/ariga/.claude/skills/extract-site/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const src = fs.readFileSync('/Users/ariga/Documents/rssb-web/lib/routes.ts', 'utf8');
const routes = [...src.match(/new Set\(\[([\s\S]*?)\]\)/)[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]);
const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
let bad = 0, total = 0, withMarks = 0;
for (const r of routes) {
  const p = await ctx.newPage(); await p.goto(`http://localhost:3320/en${r === '/' ? '' : r}?review=1`, { waitUntil: 'networkidle' }); await p.waitForTimeout(300);
  const x = await p.evaluate(() => ({ attrs: document.querySelectorAll('[data-review-check]').length, visible: [...document.querySelectorAll('[data-review-check]')].filter((e) => e.textContent.includes('Check')).length, badge: document.querySelector('[role="status"][aria-label="Review mode is on"]')?.textContent.trim() || null, notes: document.querySelector('a[href*="styleguide?review=1#review"]') ? 1 : 0 }));
  total += x.attrs; if (x.attrs) withMarks++;
  const ok = x.badge && x.notes && x.visible === x.attrs && x.badge.includes(String(x.attrs === 1 ? '1 item' : x.attrs));
  if (!ok) { bad++; console.log('BAD', r, JSON.stringify(x)); }
  await p.close();
}
console.log('routes', routes.length, 'bad', bad, 'markers', total, 'pages with markers', withMarks);
await b.close();
