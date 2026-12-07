// node credits.mjs — (1) no element with "Photo:", "Photo credits" or "CC BY" on any /en route but /image-credits;
// (2) every credited image (CREDITS.md free-licence rows and hero crops of them) that a page shows is listed on
// /image-credits under that page; (3) the page's count equals the credited images found in the seeds.
import { chromium } from '/Users/ariga/.claude/skills/extract-site/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const root = '/Users/ariga/Documents/rssb-web';
const B = 'http://localhost:3320';
const routes = [...fs.readFileSync(`${root}/lib/routes.ts`, 'utf8').match(/new Set\(\[([\s\S]*?)\]\)/)[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]);
const md = fs.readFileSync(`${root}/public/images/CREDITS.md`, 'utf8');
const free = new Set(); let sec = '';
for (const l of md.split('\n')) { if (l.startsWith('## ')) sec = l; const m = l.match(/^\| `([^`]+)`/); if (!m) continue; if (sec.includes('Free-licence')) free.add('/' + m[1]); }
for (const l of md.split('\n')) { const m = l.match(/^\| `(hero\/[^`]+)` .*`(images\/[^`]+)`/); if (m && free.has('/' + m[2])) free.add('/' + m[1]); }
// credited images in the seeds: a credited file used in a seed, or any image with a credit field
const seedSrc = new Set(); const seedCredit = new Set();
for (const f of fs.readdirSync(`${root}/content/seed`)) {
  const t = fs.readFileSync(`${root}/content/seed/${f}`, 'utf8');
  for (const m of t.matchAll(/["'`](\/(?:images|hero)\/[^"'`]+\.webp)/g)) seedSrc.add(m[1]);
}
const credited = [...seedSrc].filter((s) => free.has(s));
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
const res = { textHits: [], shown: {} };
let i = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  while (i < routes.length) {
    const r = routes[i++]; const p = await ctx.newPage();
    await p.goto(`${B}/en${r === '/' ? '' : r}`, { waitUntil: 'networkidle', timeout: 60000 });
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 800) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 50)); } });
    const d = await p.evaluate(() => {
      const hits = [...document.querySelectorAll('body *')].filter((e) => !['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE'].includes(e.tagName) && [...e.childNodes].some((n) => n.nodeType === 3 && /Photo:|Photo credits|CC BY/.test(n.textContent))).map((e) => e.tagName + ': ' + e.textContent.trim().slice(0, 80));
      const srcs = [...document.querySelectorAll('img, source')].flatMap((e) => [e.getAttribute('src'), ...(e.getAttribute('srcset') || '').split(',').map((s) => s.trim().split(' ')[0])]).filter(Boolean).map((s) => { try { const u = new URL(s, location.href); return u.pathname === '/_next/image' ? u.searchParams.get('url') : u.pathname; } catch { return s; } });
      return { hits, srcs: [...new Set(srcs)] };
    });
    if (r !== '/image-credits' && d.hits.length) res.textHits.push([r, d.hits]);
    // images inside the open-able header menus are not page images
    res.shown[r] = d.srcs.filter((s) => free.has(s));
    await p.close();
  }
}));
// the credits page: its groups
const p = await ctx.newPage();
await p.goto(`${B}/en/image-credits`, { waitUntil: 'networkidle' });
const groups = await p.evaluate(() => [...document.querySelectorAll('main section[aria-labelledby^="credits-"]')].map((s) => ({ path: new URL(s.querySelector('h2 a')?.href || location.href).pathname.replace(/^\/en/, '') || '/', srcs: [...s.querySelectorAll('img')].map((i) => new URL(i.getAttribute('src'), location.href).searchParams.get('url')) })));
const listed = new Map(groups.map((g) => [g.path, new Set(g.srcs)]));
const allListed = new Set(groups.flatMap((g) => g.srcs));
const missing = [];
for (const [r, srcs] of Object.entries(res.shown)) for (const s of srcs) if (r !== '/image-credits' && r !== '/styleguide' && !listed.get(r)?.has(s)) missing.push(`${r} ${s}`);
const footerLink = await p.$$eval('footer a', (as) => as.filter((a) => a.getAttribute('href') === '/en/image-credits').map((a) => a.textContent.trim()));
console.log(JSON.stringify({
  routes: routes.length,
  textHitsOutsideCredits: res.textHits,
  creditedInSeeds: credited.length,
  listedOnCreditsPage: allListed.size,
  inSeedsNotListed: credited.filter((s) => !allListed.has(s)),
  listedNotInSeeds: [...allListed].filter((s) => !credited.includes(s)),
  shownButNotListedUnderThatPage: missing,
  groups: groups.map((g) => `${g.path} (${g.srcs.length})`),
  footerLink,
}, null, 1));
await b.close();
