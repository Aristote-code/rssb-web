// node behaviour.mjs — header behaviour at 1440: hover intent, click, swap, Escape + focus return, arrow keys,
// language switch keeps the path, Sign in lists four portals, no layout shift when the bar turns solid, console.
import { chromium } from '/Users/ariga/.claude/skills/extract-site/node_modules/playwright/index.mjs';
const B = 'http://localhost:3320';
const b = await chromium.launch();
const out = {};
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
p.on('console', (m) => { if (m.type() === 'error' || (m.type() === 'warning' && /hydrat/i.test(m.text()))) errors.push(m.text().slice(0, 200)); });
p.on('pageerror', (e) => errors.push('pageerror ' + e.message));
await p.addInitScript(() => { window.__shifts = []; new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__shifts.push({ v: e.value, t: Math.round(e.startTime), src: e.sources?.map(s => s.node?.className?.toString().slice(0, 40)) }); }).observe({ type: 'layout-shift', buffered: true }); });
await p.goto(B + '/en', { waitUntil: 'networkidle' });
const exp = (id) => p.getAttribute(`[aria-controls="menu-${id}"]`, 'aria-expanded');
const box = async (id) => { const r = await p.locator(`[aria-controls="menu-${id}"]`).boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2]; };

// 1. hover intent
let [x, y] = await box('schemes');
await p.mouse.move(x, y);
await p.waitForTimeout(40); out.hoverAt40ms = await exp('schemes');
await p.waitForTimeout(160); out.hoverAt200ms = await exp('schemes');
// 2. move to the next trigger: swap without flash
[x, y] = await box('services');
await p.mouse.move(x, y);
const samples = [];
for (let i = 0; i < 10; i++) { samples.push(await p.evaluate(() => ({ schemes: document.querySelector('#menu-schemes').dataset.open, services: document.querySelector('#menu-services').dataset.open, servicesOpacity: getComputedStyle(document.querySelector('#menu-services')).opacity, dim: getComputedStyle(document.querySelector('.site-dim')).opacity, swap: document.querySelector('.site-header').dataset.swap }))); await p.waitForTimeout(25); }
out.swapSamples = samples.filter((s, i) => i === 0 || JSON.stringify(s) !== JSON.stringify(samples[i - 1]));
out.dimNeverDropped = samples.every((s, i) => i === 0 || +s.dim >= +samples[i - 1].dim);
// leave the header: closes
await p.mouse.move(700, 800); await p.waitForTimeout(500);
out.closedAfterLeave = await exp('services');
// 3. click opens, Escape closes, focus returns
await p.click('[aria-controls="menu-impact"]'); await p.waitForTimeout(250);
out.clickOpens = await exp('impact');
await p.focus('#menu-impact [data-menu-item]');
await p.keyboard.press('Escape'); await p.waitForTimeout(250);
out.escapeCloses = (await exp('impact')) === 'false';
out.focusAfterEscape = await p.evaluate(() => document.activeElement?.getAttribute('aria-controls'));
// 4. arrows
await p.focus('[aria-controls="menu-schemes"]');
await p.keyboard.press('ArrowRight'); out.arrowRightTo = await p.evaluate(() => document.activeElement?.getAttribute('aria-controls'));
await p.keyboard.press('ArrowDown'); await p.waitForTimeout(250);
out.arrowDownOpens = await exp('services');
const active = () => p.evaluate(() => document.activeElement?.textContent?.trim().slice(0, 40));
out.firstItem = await active();
await p.keyboard.press('ArrowDown'); out.secondItem = await active();
await p.keyboard.press('ArrowRight'); out.nextColumnFirst = await active();
await p.keyboard.press('End'); out.end = await active();
await p.keyboard.press('Escape'); await p.waitForTimeout(250);
// one open at a time
await p.click('[aria-controls="menu-schemes"]'); await p.waitForTimeout(150);
await p.click('[aria-controls="menu-signin"]'); await p.waitForTimeout(250);
out.oneOpen = await p.evaluate(() => [...document.querySelectorAll('[aria-controls^="menu-"][aria-expanded="true"]')].map((e) => e.getAttribute('aria-controls')));
// 6. sign in: four portals
out.signinPortals = await p.$$eval('#menu-signin [data-menu-item]', (els) => els.map((e) => [e.querySelector('span span')?.textContent, e.getAttribute('href')]));
await p.keyboard.press('Escape'); await p.waitForTimeout(250);
// 7. no layout shift when the bar turns solid
const before = await p.evaluate(() => { const r = document.querySelector('.site-bar').getBoundingClientRect(); return { h: r.height, solid: document.querySelector('.site-bar').dataset.solid, logo: document.querySelector('.site-bar a').getBoundingClientRect().x, nav: document.querySelector('[aria-controls="menu-schemes"]').getBoundingClientRect().x, shifts: window.__shifts.length }; });
await p.mouse.wheel(0, 300); await p.waitForTimeout(600);
const after = await p.evaluate(() => { const r = document.querySelector('.site-bar').getBoundingClientRect(); return { h: r.height, solid: document.querySelector('.site-bar').dataset.solid, logo: document.querySelector('.site-bar a').getBoundingClientRect().x, nav: document.querySelector('[aria-controls="menu-schemes"]').getBoundingClientRect().x, shifts: window.__shifts.length }; });
out.solidSwitch = { before, after, newShiftEntries: after.shifts - before.shifts };
// 5. language keeps the path
await p.goto(B + '/en/schemes/pension', { waitUntil: 'networkidle' });
await p.click('[aria-controls="menu-lang"]'); await p.waitForTimeout(250);
out.langLinks = await p.$$eval('#menu-lang a', (els) => els.map((e) => [e.textContent.trim(), e.getAttribute('href'), e.getAttribute('aria-current')]));
await p.click('#menu-lang a[hreflang="rw"]'); await p.waitForURL('**/rw/schemes/pension'); out.afterSwitch = new URL(p.url()).pathname;
out.langButtonAfter = await p.$eval('[aria-controls="menu-lang"]', (e) => e.textContent.trim());
out.errors = errors;
console.log(JSON.stringify(out, null, 1));
await b.close();
