// T8 site script. node site.mjs <mode> [opts]
//   shots <outdir> [widths=1440,390] [lang=en]   full-page PNGs of every built route
//   measure <out.json> [lang=en]                  consistency metrics at 1440 and 390
//   qa <out.json> [langs=en,rw] [widths=390,768,1024,1440]  per-route checks
import { chromium } from '/Users/ariga/.claude/skills/extract-site/node_modules/playwright/index.mjs';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.BASE || 'http://localhost:3320';
const root = '/Users/ariga/Documents/rssb-web';
const src = fs.readFileSync(path.join(root, 'lib/routes.ts'), 'utf8');
const routes = [...src.match(/new Set\(\[([\s\S]*?)\]\)/)[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]);
const ONLY = process.env.ONLY ? process.env.ONLY.split(',') : null;
const list = ONLY ? routes.filter((r) => ONLY.some((o) => r === o || r.startsWith(o + '/'))) : routes;
const [mode, out, a3, a4] = process.argv.slice(2);
const slug = (r) => (r === '/' ? 'home' : r.slice(1).replace(/\//g, '-'));

async function pool(items, n, fn) {
  const res = []; let i = 0;
  await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; res[k] = await fn(items[k], k); } }));
  return res;
}

const browser = await chromium.launch();

async function open(ctx, url) {
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error' || (m.type() === 'warning' && /hydrat/i.test(m.text()))) errors.push(m.text().slice(0, 300)); });
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message.slice(0, 300)));
  const resp = await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 }).catch((e) => null);
  return { page, errors, status: resp ? resp.status() : 0 };
}

async function settle(page) {
  // load lazy images
  await page.evaluate(async () => {
    const h = document.documentElement.scrollHeight;
    for (let y = 0; y < h; y += 800) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(300);
}

if (mode === 'shots') {
  const widths = (a3 || '1440,390').split(',').map(Number);
  const lang = a4 || 'en';
  fs.mkdirSync(out, { recursive: true });
  for (const w of widths) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce', deviceScaleFactor: 1 });
    await pool(list, 4, async (r) => {
      const { page } = await open(ctx, `${BASE}/${lang}${r === '/' ? '' : r}`);
      await settle(page);
      await page.screenshot({ path: path.join(out, `${slug(r)}-${w}.png`), fullPage: true });
      await page.close();
    });
    await ctx.close();
  }
  console.log('shots', list.length * widths.length);
}

if (mode === 'measure') {
  const lang = a3 || 'en';
  const data = {};
  for (const w of [1440, 390]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
    await pool(list, 4, async (r) => {
      const { page } = await open(ctx, `${BASE}/${lang}${r === '/' ? '' : r}`);
      await settle(page);
      const m = await page.evaluate(() => {
        const px = (v) => Math.round(parseFloat(v));
        const cs = (e) => getComputedStyle(e);
        const main = document.querySelector('main') || document.body;
        const sections = [...main.querySelectorAll('section')].filter((s) => !s.parentElement.closest('section'));
        const sec = sections.map((s) => ({ pt: px(cs(s).paddingTop), pb: px(cs(s).paddingBottom), h: Math.round(s.getBoundingClientRect().height), cls: s.className.slice(0, 80), id: s.getAttribute('aria-labelledby') || '' }));
        const cont = [...document.querySelectorAll('.site-container')].map((c) => Math.round(c.getBoundingClientRect().width - parseFloat(cs(c).paddingLeft) - parseFloat(cs(c).paddingRight)));
        const heads = ['h1', 'h2', 'h3'].map((t) => [...main.querySelectorAll(t)].map((h) => `${px(cs(h).fontSize)}/${px(cs(h).lineHeight)} ${cs(h).fontFamily.includes('serif') && !cs(h).fontFamily.includes('sans') ? 'serif' : 'sans'} ${cs(h).fontWeight}`));
        // heading → content gap: SectionHeader wrappers (h2 inside a flex col with md:justify-between) → next sibling
        const gaps = [];
        main.querySelectorAll('h2').forEach((h) => {
          let blk = h.closest('div.md\\:justify-between') || h.parentElement;
          let nxt = blk.nextElementSibling;
          if (!nxt) { blk = blk.parentElement; nxt = blk && blk.nextElementSibling; }
          if (nxt && blk) gaps.push({ h: h.textContent.trim().slice(0, 40), gap: Math.round(nxt.getBoundingClientRect().top - blk.getBoundingClientRect().bottom) });
        });
        // cards: elements with radius >= 12 and (border or bg)
        const cards = {};
        main.querySelectorAll('div,article,li,a,figure').forEach((e) => {
          const s = cs(e); const r = px(s.borderTopLeftRadius);
          if (r < 12) return;
          const hasBox = s.borderTopWidth !== '0px' || (s.backgroundColor !== 'rgba(0, 0, 0, 0)');
          if (!hasBox) return;
          const k = `r${r} p${px(s.paddingTop)}/${px(s.paddingLeft)}`;
          cards[k] = (cards[k] || 0) + 1;
        });
        const buttons = {};
        main.querySelectorAll('a,button').forEach((b) => {
          const s = cs(b); if (px(s.borderTopLeftRadius) < 4 || (s.backgroundColor === 'rgba(0, 0, 0, 0)' && s.borderTopWidth === '0px')) return;
          const rect = b.getBoundingClientRect(); if (rect.height > 64 || rect.height < 20) return;
          const k = `${Math.round(rect.height)}h ${px(s.fontSize)}px`; buttons[k] = (buttons[k] || 0) + 1;
        });
        const stamps = [...document.querySelectorAll('.text-site-stamp')].map((e) => e.textContent.trim()).filter(Boolean);
        const figures = [...document.querySelectorAll('.text-site-figure, [class*="text-site-figure"]')].map((e) => e.textContent.trim());
        const crumbs = !!document.querySelector('nav[aria-label*="readcrumb"], nav[aria-label*="Inzira"], [data-slot="breadcrumbs"]');
        const hero = sections[0] ? Math.round(sections[0].getBoundingClientRect().height) : 0;
        const imgs = [...main.querySelectorAll('img')].map((i) => { const r = i.getBoundingClientRect(); return { src: (i.currentSrc || i.src).replace(/.*url=/, '').replace(/&.*/, '').slice(0, 80), w: Math.round(r.width), h: Math.round(r.height), ar: r.height ? +(r.width / r.height).toFixed(2) : 0, nat: i.naturalWidth, alt: i.getAttribute('alt') }; });
        const hscroll = document.documentElement.scrollWidth - document.documentElement.clientWidth;
        return { sec, cont: [...new Set(cont)], heads, gaps, cards, buttons, stamps, figures, crumbs, hero, imgs, hscroll };
      });
      (data[r] ||= {})[w] = m;
      await page.close();
    });
    await ctx.close();
  }
  fs.writeFileSync(out, JSON.stringify(data, null, 1));
  console.log('measured', Object.keys(data).length);
}

if (mode === 'qa') {
  const langs = (a3 || 'en,rw').split(',');
  const widths = (a4 || '390,768,1024,1440').split(',').map(Number);
  const results = [];
  const linkSet = new Set();
  for (const lang of langs) for (const w of widths) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
    await pool(list, 5, async (r) => {
      const url = `${BASE}/${lang}${r === '/' ? '' : r}`;
      const { page, errors, status } = await open(ctx, url);
      const q = await page.evaluate(() => {
        const out = {};
        out.hscroll = document.documentElement.scrollWidth - document.documentElement.clientWidth;
        out.h1 = document.querySelectorAll('h1').length;
        const hs = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter((h) => !h.closest('[hidden],[aria-hidden="true"]')).map((h) => +h.tagName[1]);
        out.skips = []; let prev = 0;
        hs.forEach((l, i) => { if (prev && l > prev + 1) out.skips.push(`${prev}->${l} "${document.querySelectorAll('h1,h2,h3,h4,h5,h6')[i]?.textContent.trim().slice(0, 40)}"`); prev = l; });
        out.noAlt = [...document.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt')).map((i) => i.src.slice(0, 80));
        out.hash = [...document.querySelectorAll('a[href="#"]')].length;
        out.links = [...new Set([...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')).filter((h) => h.startsWith('/')))];
        out.disabled = [...new Set([...document.querySelectorAll('[data-unbuilt]')].map((a) => a.getAttribute('data-unbuilt').split(/[?#]/)[0]))];
        out.unbuiltNotDisabled = [...document.querySelectorAll('[data-unbuilt]:not([aria-disabled="true"])')].length;
        // language switch keeps the path
        const here = location.pathname.replace(/^\/[a-z]{2}(?=\/|$)/, '');
        out.langSwitch = [...document.querySelectorAll('a[href^="/en"],a[href^="/rw"]')].filter((a) => /^(English|Kinyarwanda|EN|RW)$/.test(a.textContent.trim())).map((a) => a.getAttribute('href'));
        out.langSwitchOk = out.langSwitch.length > 0 && out.langSwitch.every((h) => h.replace(/^\/[a-z]{2}(?=\/|$)/, '') === here);
        // text elements with lang="en" (marked fallbacks on /rw)
        out.enMarked = document.querySelectorAll('main [lang="en"]').length;
        // clipped text: elements whose scrollWidth exceeds clientWidth with overflow hidden
        out.clipped = [...document.querySelectorAll('main *')].filter((e) => { const s = getComputedStyle(e); return (s.overflowX === 'hidden' || s.overflow === 'hidden') && e.scrollWidth > e.clientWidth + 2 && s.textOverflow !== 'ellipsis' && e.children.length < 3 && e.textContent.trim().length > 0 && !e.closest('[aria-hidden="true"]') && !e.className.toString().match(/sr-only/) && getComputedStyle(e).clip !== 'rect(0px, 0px, 0px, 0px)' && e.getBoundingClientRect().width > 2; }).map((e) => e.tagName + '.' + String(e.className).slice(0, 50) + ' ' + e.textContent.trim().slice(0, 30)).slice(0, 5);
        // overflow beyond viewport
        const vw = document.documentElement.clientWidth;
        out.offscreen = [...document.querySelectorAll('main *')].filter((e) => { const r = e.getBoundingClientRect(); if (r.width === 0) return false; let p = e.parentElement; while (p && p !== document.body) { const s = getComputedStyle(p); if (/(auto|scroll|hidden)/.test(s.overflowX)) return false; p = p.parentElement; } return r.right > vw + 1; }).map((e) => e.tagName + ' ' + e.textContent.trim().slice(0, 30)).slice(0, 3);
        out.lang = document.documentElement.lang;
        return out;
      });
      q.links.forEach((l) => linkSet.add(l));
      if (lang === 'rw') await page.waitForTimeout(700), (q.enMarked = await page.evaluate(() => document.querySelectorAll('main [lang="en"]').length));
      results.push({ lang, w, r, status, errors, ...q, links: undefined, linkCount: q.links.length });
      await page.close();
    });
    await ctx.close();
  }
  // internal link check
  const broken = [];
  await pool([...linkSet], 8, async (l) => {
    const u = l.split('#')[0];
    const res = await fetch(BASE + u, { redirect: 'manual' }).catch(() => null);
    if (!res || res.status >= 400) broken.push(`${l} ${res ? res.status : 'ERR'}`);
  });
  const unbuiltDoc = fs.readFileSync(path.join(root, 'docs/UNBUILT.md'), 'utf8');
  const disabledAll = [...new Set(results.flatMap((x) => x.disabled))].sort();
  const notInDoc = disabledAll.filter((p) => !unbuiltDoc.includes('`' + p + '`'));
  const langBad = results.filter((x) => !x.langSwitchOk).map((x) => `${x.lang} ${x.w} ${x.r} ${JSON.stringify(x.langSwitch)}`);
  console.log('unbuilt targets', disabledAll.length, 'not in UNBUILT.md', JSON.stringify(notInDoc), 'unbuilt without aria-disabled', results.reduce((a, x) => a + x.unbuiltNotDisabled, 0));
  console.log('language switch failures', langBad.length, langBad.slice(0, 5).join(' | '));
  const rwPages = results.filter((x) => x.lang === 'rw' && x.w === 1440);
  console.log('rw pages with lang=en marks', rwPages.filter((x) => x.enMarked > 0).length, '/', rwPages.length);
  fs.writeFileSync(out, JSON.stringify({ results, broken, linkCount: linkSet.size, disabledAll, notInDoc, langBad }, null, 1));
  const bad = results.filter((x) => x.status !== 200 || x.errors.length || x.hscroll > 0 || x.h1 !== 1 || x.skips.length || x.noAlt.length || x.hash || x.clipped.length || x.offscreen.length);
  console.log('pages', results.length, 'bad', bad.length, 'links', linkSet.size, 'broken', broken.length);
  for (const b of bad.slice(0, 80)) console.log(b.lang, b.w, b.r, b.status, JSON.stringify({ e: b.errors.slice(0, 2), hs: b.hscroll, h1: b.h1, sk: b.skips, na: b.noAlt.length, hash: b.hash, cl: b.clipped, off: b.offscreen }));
  broken.forEach((b) => console.log('BROKEN', b));
}

await browser.close();
