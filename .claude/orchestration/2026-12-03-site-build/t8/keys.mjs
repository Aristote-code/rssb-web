import { chromium } from '/Users/ariga/.claude/skills/extract-site/node_modules/playwright/index.mjs';
const B = 'http://localhost:3320/en';
const b = await chromium.launch();
const log = (ok, what) => console.log(ok ? 'PASS' : 'FAIL', what);
const focused = (p) => p.evaluate(() => { const e = document.activeElement; return `${e.tagName} ${e.id || ''} ${(e.getAttribute('aria-label') || e.textContent || '').trim().slice(0, 30)}`; });
// Desktop shell
let ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }); let p = await ctx.newPage();
await p.goto(B, { waitUntil: 'networkidle' });
await p.keyboard.press('Tab'); let f = await focused(p); log(/skip|main/i.test(f), 'skip link is first stop: ' + f);
await p.keyboard.press('Enter'); await p.waitForTimeout(200); f = await focused(p); log(/MAIN main/.test(f), 'skip link moves focus to main: ' + f);
const menuBtn = p.locator('button[aria-controls="menu-schemes"]').first();
await menuBtn.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
log((await menuBtn.getAttribute('aria-expanded')) === 'true', 'Schemes menu opens with Enter');
await p.keyboard.press('Tab'); f = await focused(p); log(/^A /.test(f), 'Tab moves into the open menu: ' + f);
await p.keyboard.press('Escape'); await p.waitForTimeout(300);
log((await menuBtn.getAttribute('aria-expanded')) === 'false', 'Escape closes the menu');
f = await focused(p); log(/Schemes/.test(f), 'focus returns to the menu button: ' + f);
for (const id of ['search', 'signin']) {
  const btn = p.locator(`button[aria-controls="menu-${id}"]`).first(); await btn.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
  const open = (await btn.getAttribute('aria-expanded')) === 'true'; f = await focused(p);
  await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  log(open && (await btn.getAttribute('aria-expanded')) === 'false', `${id}: opens with Enter (focus ${f}), closes with Escape`);
}
// Home tabs
const tab = p.locator('[role="tab"]').first(); await tab.focus(); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(200);
log((await p.locator('[role="tab"]').nth(1).getAttribute('aria-selected')) === 'true', 'audience tabs move with ArrowRight');
// Video poster
const play = p.locator('button[aria-label^="Play"]').first(); await play.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(800);
log((await p.locator('iframe').count()) > 0, 'video poster loads the player with Enter');
// Accordion (scheme FAQ)
await p.goto(B + '/schemes/pension', { waitUntil: 'networkidle' });
const acc = p.locator('button[aria-expanded]').filter({ hasText: /\?/ }).first(); await acc.focus(); const before = await acc.getAttribute('aria-expanded'); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
log(before === 'false' && (await acc.getAttribute('aria-expanded')) === 'true', 'FAQ accordion opens with Enter');
// Filter (services)
await p.goto(B + '/services', { waitUntil: 'networkidle' }); { const sf = p.locator('main button[aria-haspopup]').first(); await sf.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(300); const e1 = await sf.getAttribute('aria-expanded'); await p.keyboard.press('Escape'); await p.waitForTimeout(200); log(e1 === 'true' && (await sf.getAttribute('aria-expanded')) !== 'true', 'services filter menu opens with Enter, closes with Escape'); }
// Publications filter menu
await p.goto(B + '/publications', { waitUntil: 'networkidle' });
const fb = p.locator('main button[aria-haspopup]').first(); if (await fb.count()) { await fb.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(300); const exp = await fb.getAttribute('aria-expanded'); await p.keyboard.press('Escape'); await p.waitForTimeout(200); log(exp === 'true' && (await fb.getAttribute('aria-expanded')) !== 'true', 'publications filter menu opens with Enter, closes with Escape'); } else log(false, 'publications filter button not found');
await ctx.close();
// Mobile sheet
ctx = await b.newContext({ viewport: { width: 390, height: 844 } }); p = await ctx.newPage(); await p.goto(B, { waitUntil: 'networkidle' });
const sb = p.locator('button[aria-controls="site-sheet"]'); await sb.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(400);
log((await sb.getAttribute('aria-expanded')) === 'true', 'mobile sheet opens with Enter');
let inside = true; for (let i = 0; i < 60; i++) { await p.keyboard.press('Tab'); const ok = await p.evaluate(() => !!document.activeElement.closest('#site-sheet') || document.activeElement.getAttribute('aria-controls') === 'site-sheet'); if (!ok) { inside = false; break; } }
log(inside, 'focus stays inside the sheet over 60 Tabs');
await p.keyboard.press('Escape'); await p.waitForTimeout(400); log((await sb.getAttribute('aria-expanded')) === 'false', 'Escape closes the sheet');
f = await focused(p); log(/BUTTON/.test(f), 'focus returns to the menu button: ' + f);
await b.close();
