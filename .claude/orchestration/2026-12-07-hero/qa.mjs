// node qa.mjs — motion, pause, reduced motion, videos, network, layout shift, keyboard, figures
import { chromium } from '/Users/ariga/.claude/skills/extract-site/node_modules/playwright/index.mjs';
const BASE = process.env.BASE || 'http://localhost:3320';
const b = await chromium.launch();
const out = {};
const tileX = (p, sel) => p.evaluate(s => document.querySelector(s).getBoundingClientRect().x, sel);
const R1 = '.site-carousel-row:nth-of-type(1) .site-carousel-list:not(.site-carousel-copy) li:first-child a';
const R2 = '.site-carousel-row:nth-of-type(2) .site-carousel-list:not(.site-carousel-copy) li:first-child a';
async function speed(p, sel, secs = 5) {
  const t0 = await p.evaluate(() => performance.now()); const x0 = await tileX(p, sel);
  await p.waitForTimeout(secs * 1000);
  const t1 = await p.evaluate(() => performance.now()); const x1 = await tileX(p, sel);
  return +((x1 - x0) / ((t1 - t0) / 1000)).toFixed(2);
}
// ---- 1440: network at first load, CLS, speed, pause
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  const reqs = []; const errs = [];
  p.on('console', m => { if (['error', 'warning'].includes(m.type())) errs.push(m.text().slice(0, 200)); });
  p.on('pageerror', e => errs.push('pageerror ' + e.message));
  p.on('requestfinished', async r => { const u = r.url(); if (!/\/(hero|_next\/image)|\.(webp|mp4|webm|jpg|png|avif)/.test(u)) return; const s = await r.sizes().catch(() => null); reqs.push({ url: decodeURIComponent(u.replace(BASE, '')).slice(0, 110), type: r.resourceType(), bytes: s ? s.responseBodySize + s.responseHeadersSize : null }); });
  await p.addInitScript(() => { window.__cls = 0; new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); });
  await p.goto(BASE + '/en', { waitUntil: 'networkidle' });
  await p.waitForTimeout(3000);
  out.firstLoad1440 = reqs.slice();
  out.firstLoad1440Total = reqs.reduce((a, r) => a + (r.bytes || 0), 0);
  out.cls1440 = await p.evaluate(() => window.__cls);
  await p.evaluate(() => window.scrollTo(0, 450)); await p.waitForTimeout(500);
  out.speedRow1 = await speed(p, R1); out.speedRow2 = await speed(p, R2);
  // hover pause
  const row1 = await p.$('.site-carousel-row:nth-of-type(1)'); const bb = await row1.boundingBox();
  await p.mouse.move(700, bb.y + 100); await p.waitForTimeout(600);
  out.speedRow1Hover = await speed(p, R1, 2); out.speedRow2WhileRow1Hover = await speed(p, R2, 2);
  await p.mouse.move(700, 150); await p.waitForTimeout(800);
  out.speedRow1AfterHover = await speed(p, R1, 2);
  // ease: sample during the 300ms after hover
  await p.waitForTimeout(500); await p.mouse.move(700, bb.y + 100);
  const ease = []; let last = await tileX(p, R1);
  for (let i = 0; i < 8; i++) { await p.waitForTimeout(60); const x = await tileX(p, R1); ease.push(+((x - last) / 0.06).toFixed(1)); last = x; }
  out.easeToStopSamples = ease;
  await p.mouse.move(700, 150); await p.waitForTimeout(800);
  // focus pause: tab to first tile
  await p.focus(R1); await p.waitForTimeout(600);
  out.speedRow1Focus = await speed(p, R1, 2);
  out.focusedRect = await p.evaluate(s => { const r = document.querySelector(s).getBoundingClientRect(); return [Math.round(r.left), Math.round(r.right), innerWidth, document.activeElement === document.querySelector(s)]; }, R1);
  await p.evaluate(() => document.activeElement.blur()); await p.waitForTimeout(800);
  out.speedRow1AfterBlur = await speed(p, R1, 2);
  // focus an off-screen tile (last of row 1)
  const last1 = '.site-carousel-row:nth-of-type(1) .site-carousel-list:not(.site-carousel-copy) li:last-child a';
  await p.focus(last1); await p.waitForTimeout(400);
  out.offscreenFocusBroughtIntoView = await p.evaluate(s => { const r = document.querySelector(s).getBoundingClientRect(); return [Math.round(r.left), Math.round(r.right), innerWidth]; }, last1);
  await p.evaluate(() => document.activeElement.blur());
  out.playingInHero = await p.evaluate(() => [...document.querySelectorAll('video')].filter(v => !v.paused).length);
  out.videosMounted = await p.evaluate(() => document.querySelectorAll('video').length);
  await p.evaluate(() => window.scrollTo(0, document.querySelector('.site-home-hero').offsetHeight + 400)); await p.waitForTimeout(1000);
  out.playingScrolledPast = await p.evaluate(() => [...document.querySelectorAll('video')].filter(v => !v.paused).length);
  out.consoleErrors1440 = errs;
  // keyboard: tiles reachable once
  out.tileLinks = await p.evaluate(() => { const all = [...document.querySelectorAll('.site-carousel a.site-tile')]; const vis = all.filter(a => a.offsetParent !== null); const tabbable = vis.filter(a => !a.closest('[inert]')); return { total: all.length, visible: vis.length, tabbable: tabbable.length, uniqueHref: new Set(tabbable.map(a => a.getAttribute('href'))).size, names: tabbable.map(a => a.getAttribute('aria-label')) }; });
  out.h1Count = await p.evaluate(() => document.querySelectorAll('h1').length);
  out.numberTiles = await p.evaluate(() => [...document.querySelectorAll('.site-carousel-list:not(.site-carousel-copy) a[data-kind="number"]')].map(a => [a.getAttribute('aria-label'), a.textContent]));
  await ctx.close();
}
// ---- reduced motion
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  await p.goto(BASE + '/en', { waitUntil: 'networkidle' }); await p.waitForTimeout(1000);
  out.reducedSpeedRow1 = await speed(p, R1, 3); out.reducedSpeedRow2 = await speed(p, R2, 3);
  out.reducedVideos = await p.evaluate(() => document.querySelectorAll('video').length);
  out.reducedZoomAnim = await p.evaluate(() => getComputedStyle(document.querySelector('.site-tile-zoom')).animationName);
  const before = await tileX(p, R1);
  await p.evaluate(() => { document.querySelector('.site-carousel-row').scrollBy({ left: 500 }); }); await p.waitForTimeout(800);
  out.reducedManualScroll = [before, await tileX(p, R1), await p.evaluate(() => getComputedStyle(document.querySelector('.site-carousel-row')).overflowX)];
  await ctx.close();
}
// ---- 390: no videos
{
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  const p = await ctx.newPage(); const reqs = [];
  p.on('requestfinished', async r => { const u = r.url(); if (!/\/(hero|_next\/image)|\.(webp|mp4|webm)/.test(u)) return; const s = await r.sizes().catch(() => null); reqs.push({ url: decodeURIComponent(u.replace(BASE, '')).slice(0, 110), bytes: s ? s.responseBodySize + s.responseHeadersSize : null }); });
  await p.addInitScript(() => { window.__cls = 0; new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); });
  await p.goto(BASE + '/en', { waitUntil: 'networkidle' }); await p.waitForTimeout(2000);
  await p.evaluate(() => document.querySelector('.site-carousel-phone').scrollBy({ left: 3000 })); await p.waitForTimeout(1500);
  out.mobileRequests = reqs; out.mobileVideoRequests = reqs.filter(r => /\.(mp4|webm)/.test(r.url)).length;
  out.mobileVideoEls = await p.evaluate(() => document.querySelectorAll('video').length);
  out.cls390 = await p.evaluate(() => window.__cls);
  await ctx.close();
}
await b.close();
console.log(JSON.stringify(out, null, 1));
