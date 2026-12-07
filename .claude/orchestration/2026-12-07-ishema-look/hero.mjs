// node hero.mjs fade|words|rotate|fonts
import { chromium } from '/Users/ariga/.claude/skills/extract-site/node_modules/playwright/index.mjs';
import path from 'node:path';
const BASE = process.env.BASE || 'http://localhost:3320';
const dir = path.dirname(new URL(import.meta.url).pathname);
const shots = path.join(dir, 'shots');
const mode = process.argv[2];
const browser = await chromium.launch();

if (mode === 'fade') {
  for (const w of (process.argv[3] || '1440,390').split(',').map(Number)) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto(`${BASE}/en`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    const box = await page.locator('.site-home-hero').boundingBox();
    await page.screenshot({ path: path.join(shots, `hero-full-${w}.png`), fullPage: true, clip: { x: 0, y: 0, width: w, height: box.height + 200 } });
    await page.screenshot({ path: path.join(shots, `hero-first-screen-${w}.png`) });
    console.log(w, 'hero height', box.height);
    await ctx.close();
  }
}

if (mode === 'words') {
  for (const w of (process.argv[3] || '1440,390').split(',').map(Number)) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(`${BASE}/en`, { waitUntil: 'networkidle' });
    const seen = new Set();
    const t0 = Date.now();
    while (seen.size < 4 && Date.now() - t0 < 15000) {
      const word = (await page.locator('.site-hero-word').textContent()).replace(/\u00a0/g, ' ');
      if (!seen.has(word)) {
        await page.waitForTimeout(700); // let the rise settle
        seen.add(word);
        await page.screenshot({ path: path.join(shots, `hero-word-${word.replace(/ /g, '-')}-${w}.png`) });
      }
      await page.waitForTimeout(100);
    }
    console.log(w, [...seen]);
    await ctx.close();
  }
}

if (mode === 'rotate') {
  for (const w of [1440, 1024, 768, 390]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
    const page = await ctx.newPage();
    const errors = [];
    page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.text().slice(0, 200)); });
    await page.goto(`${BASE}/en`, { waitUntil: 'networkidle' });
    const r = await page.evaluate(async () => {
      const h1 = document.querySelector('#home-headline');
      const carousel = document.querySelector('.site-carousel');
      let cls = 0;
      new PerformanceObserver((l) => { for (const e of l.getEntries()) cls += e.value; }).observe({ type: 'layout-shift', buffered: false });
      const log = [];
      let last = null;
      const rects = new Set();
      const t0 = performance.now();
      while (performance.now() - t0 < 15000) {
        const word = document.querySelector('.site-hero-word').textContent.replace(/\u00a0/g, ' ');
        const b = h1.getBoundingClientRect();
        const lead = h1.children[1].getBoundingClientRect();
        rects.add(`${Math.round(b.height)}|${Math.round(lead.left)}|${Math.round(lead.width)}|${Math.round(carousel.getBoundingClientRect().top + scrollY)}`);
        if (word !== last) { log.push([Math.round(performance.now() - t0), word]); last = word; }
        await new Promise((res) => setTimeout(res, 50));
      }
      const lines = Math.round(h1.getBoundingClientRect().height / parseFloat(getComputedStyle(h1).lineHeight));
      return { log, rects: [...rects], cls, lines, h1Text: h1.innerText.replace(/\n/g, ' / ') };
    });
    const snap = await page.locator('#home-headline').ariaSnapshot();
    console.log(JSON.stringify({ w, ...r, aria: snap, errors }));
    await ctx.close();
  }
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/en`, { waitUntil: 'networkidle' });
  const words = new Set();
  for (let i = 0; i < 80; i++) { words.add(await page.locator('.site-hero-word').textContent()); await page.waitForTimeout(100); }
  console.log('reduced motion letter animations:', await page.evaluate(() => document.getAnimations().filter((a) => a.animationName === 'site-letter-in').length));
  console.log('reduced motion words over 8s:', [...words]);
  await ctx.close();
  const ctx2 = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
  const p2 = await ctx2.newPage();
  await p2.goto(`${BASE}/en`);
  console.log('no-JS word:', await p2.locator('.site-hero-word').textContent());
  await ctx2.close();
}

if (mode === 'fonts') {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  for (const route of ['/en', '/en/schemes/pension', '/en/portals/ishema']) {
    const page = await ctx.newPage();
    const fonts = [];
    page.on('request', (q) => { if (q.resourceType() === 'font' || /fonts\.(googleapis|gstatic)/.test(q.url())) fonts.push(q.url().replace(BASE, '')); });
    await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle' });
    await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 900) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 50)); } });
    await page.waitForTimeout(500);
    const ff = await page.evaluate(() => {
      const f = (el) => el ? getComputedStyle(el).fontFamily.split(',')[0] + ' / ' + getComputedStyle(el).fontWeight : 'none';
      const fam = getComputedStyle(document.body).fontFamily.split(',')[0];
      return {
        h1: f(document.querySelector('h1')),
        body: f(document.querySelector('main p')),
        button: f(document.querySelector('[data-part="label"]') || document.querySelector('header button, main a[class*="button"], button')),
        navLink: f(document.querySelector('header nav a, header nav button')),
        stamp: f(document.querySelector('.font-mono')),
        bodyFamilyResolved: fam,
        loaded: [...document.fonts].filter((x) => x.status === 'loaded').map((x) => `${x.family} ${x.weight}`),
      };
    });
    console.log(route, JSON.stringify(ff), '\n  font requests:', JSON.stringify(fonts));
    await page.close();
  }
}

if (mode === 'contrast') {
  const lum = ([r, g, b]) => { const f = (x) => { x /= 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  for (const w of [1440, 1024, 768, 390]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto(`${BASE}/en`, { waitUntil: 'networkidle' });
    const targets = await page.evaluate(() => {
      const rgb = (s) => s.match(/[\d.]+/g).slice(0, 3).map(Number);
      const out = [];
      const add = (name, el) => { const b = el.getBoundingClientRect(); out.push({ name, fg: rgb(getComputedStyle(el).color), x: b.left + scrollX, y: b.top + scrollY, w: b.width, h: b.height }); };
      const h1 = document.querySelector('#home-headline');
      add('headline lead (white)', h1.children[1]);
      add('gold word', document.querySelector('.site-hero-word'));
      add('photo credits', document.querySelector('.site-hero-credits'));
      document.querySelector('.site-home-hero').querySelectorAll('h1, .site-hero-credits').forEach((e) => (e.style.color = 'transparent'));
      document.querySelector('.site-hero-word').style.color = 'transparent';
      return out;
    });
    const buf = await page.screenshot({ fullPage: true });
    const { default: zlib } = await import('node:zlib');
    // decode via a canvas in the page instead of a PNG lib
    const b64 = buf.toString('base64');
    const res = await page.evaluate(async ({ b64, targets }) => {
      const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
      const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const g = c.getContext('2d'); g.drawImage(img, 0, 0);
      return targets.map((t) => {
        const d = g.getImageData(Math.round(t.x), Math.round(t.y), Math.max(1, Math.round(t.w)), Math.max(1, Math.round(t.h))).data;
        let best = null, bl = -1, worst = null, wl = 1e9;
        for (let i = 0; i < d.length; i += 16) { const p = [d[i], d[i + 1], d[i + 2]]; const l = p[0] * 0.2126 + p[1] * 0.7152 + p[2] * 0.0722; if (l > bl) { bl = l; best = p; } if (l < wl) { wl = l; worst = p; } }
        return { ...t, lightest: best, darkest: worst };
      });
    }, { b64, targets });
    for (const t of res) { if (!t.lightest) { console.log(w, t.name, "no pixels", t.x, t.y, t.w, t.h); continue; }
      const r1 = ratio(t.fg, t.lightest), r2 = ratio(t.fg, t.darkest);
      console.log(w, t.name, 'fg', t.fg.join(','), 'bg range', t.darkest.join(','), '→', t.lightest.join(','), 'min ratio', Math.min(r1, r2).toFixed(2));
    }
    await ctx.close();
  }
}

if (mode === 'frames') {
  for (const w of [1440, 390]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 2 });
    const page = await ctx.newPage();
    await page.goto(`${BASE}/en`, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => document.querySelector('.site-hero-word[data-moved]'), null, { timeout: 10000 });
    await page.evaluate(() => document.getAnimations().forEach((a) => a.pause()));
    const word = (await page.locator('.site-hero-word').textContent()).replace(/\u00a0/g, '-');
    const box = await page.locator('#home-headline').boundingBox();
    for (const t of [0, 150, 300, 600]) {
      await page.evaluate((t) => document.getAnimations().filter((a) => a.animationName === 'site-letter-in').forEach((a) => (a.currentTime = t)), t);
      const first = await page.evaluate(() => { const l = document.querySelector('.site-hero-letter'); const s = getComputedStyle(l); return `${s.opacity} ${s.transform} ${s.filter}`; });
      await page.screenshot({ path: path.join(shots, `switch-${word}-${w}-${t}ms.png`), clip: { x: 0, y: box.y - 16, width: w, height: box.height + 40 } });
      console.log(w, word, t + 'ms', 'first letter:', first);
    }
    await ctx.close();
  }
}

await browser.close();
