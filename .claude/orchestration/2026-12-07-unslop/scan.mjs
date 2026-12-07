// node scan.mjs <out.json> — DOM scan of the 16 unslop pages at 1440: gradients inside dark surfaces,
// pill-shaped non-controls, pictogram count, mono text outside stamps and codes, decorative icons.
import { chromium } from '/Users/ariga/.claude/skills/extract-site/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const BASE = process.env.BASE || 'http://localhost:3320';
const PAGES = ['/en', '/en/schemes', '/en/schemes/pension', '/en/portals', '/en/portals/ishema', '/en/portals/phone-and-ussd', '/en/services', '/en/services/individuals/apply-old-age-pension', '/en/employers', '/en/life/retiring', '/en/impact', '/en/impact/investment', '/en/impact/key-figures', '/en/about', '/en/about/leadership', '/en/news'];
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
const res = {};
for (const u of PAGES) {
  const p = await ctx.newPage();
  await p.goto(BASE + u, { waitUntil: 'networkidle' });
  res[u] = await p.evaluate(() => {
    const all = [...document.querySelectorAll('body *')];
    const dark = (e) => e.closest('[data-theme="dark"]');
    const isDsButton = (e) => e.closest('[data-slot="button"], button, a[class*="inline-flex"][class*="justify-center"]');
    const gradDark = all.filter((e) => /linear-gradient|radial-gradient/.test(getComputedStyle(e).backgroundImage) && dark(e) && !isDsButton(e)).map((e) => e.tagName + '.' + String(e.className).slice(0, 60));
    const gradAll = all.filter((e) => /linear-gradient|radial-gradient/.test(getComputedStyle(e).backgroundImage) && !isDsButton(e)).length;
    const controls = 'button, input, select, textarea, [role="tab"], [role="switch"], [role="checkbox"], [role="radio"], [role="option"], [role="menuitemcheckbox"], [aria-pressed]';
    const pills = all.filter((e) => {
      const s = getComputedStyle(e); const r = e.getBoundingClientRect();
      if (r.width < 24 || r.height < 16 || r.height > 64) return false;
      const rad = parseFloat(s.borderTopLeftRadius);
      if (rad < r.height / 2 - 1) return false; // not fully rounded
      if (Math.abs(r.width - r.height) < 4) return false; // a circle (node, avatar, dot), not a pill
      const boxed = s.borderTopWidth !== '0px' || (s.backgroundColor !== 'rgba(0, 0, 0, 0)' && s.backgroundColor !== 'transparent');
      if (!boxed) return false;
      return !e.matches(controls) && !e.closest(controls) && !e.closest('[data-review-check], [data-review-marker]');
    }).map((e) => e.tagName + '.' + String(e.className).slice(0, 50) + ' "' + e.textContent.trim().slice(0, 20) + '"');
    const picto = document.querySelectorAll('img[src*="pictograms"], img[srcset*="pictograms"]').length;
    const mono = [...new Set(all.filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && /mono/i.test(getComputedStyle(e).fontFamily) && e.getBoundingClientRect().width > 0).map((e) => {
      const stamp = e.closest('p.text-site-stamp'); return (stamp ? 'stamp' : 'other') + ': ' + e.textContent.trim().slice(0, 18);
    }))];
    const monoOther = mono.filter((m) => m.startsWith('other'));
    const icons = document.querySelectorAll('main svg[data-icon], main [data-slot="icon"], main svg').length;
    const reveal = document.querySelectorAll('[data-reveal]').length;
    const hasBrowserBar = [...document.querySelectorAll('main *')].filter((e) => /\.rssb\.rw$/.test(e.textContent.trim()) && e.children.length <= 2 && e.getBoundingClientRect().height <= 32).length;
    return { gradDark, gradAll, pills, picto, monoOther, monoStamp: mono.length - monoOther.length, icons, reveal, hasBrowserBar };
  });
  await p.close();
}
await b.close();
fs.writeFileSync(process.argv[2], JSON.stringify(res, null, 1));
console.log('| Page | gradient bg inside dark (non-Button) | gradient bg anywhere (non-Button) | pill-shaped non-controls | pictograms | mono text outside stamps/codes | scroll-reveal blocks | address bars | svg icons in main |');
console.log('|---|---|---|---|---|---|---|---|---|');
for (const [u, r] of Object.entries(res)) console.log(`| ${u} | ${r.gradDark.length} | ${r.gradAll} | ${r.pills.length} | ${r.picto} | ${r.monoOther.length}${r.monoOther.length ? ' (' + r.monoOther.slice(0, 3).join('; ') + ')' : ''} | ${r.reveal} | ${r.hasBrowserBar} | ${r.icons} |`);
