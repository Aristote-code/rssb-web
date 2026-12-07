// node shots.mjs — header screenshots: rest over the hero (1440, 390), scrolled solid (1440), each menu open (1440),
// sign-in and language menus, phone sheet. Saved to shots/.
import { chromium } from '/Users/ariga/.claude/skills/extract-site/node_modules/playwright/index.mjs';
const dir = new URL('./shots/', import.meta.url).pathname;
const B = 'http://localhost:3320';
const b = await chromium.launch();
const only = process.argv[2];
async function page(w, h, url = '/en') {
  const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: 'no-preference' });
  await p.goto(B + url, { waitUntil: 'networkidle' }); await p.waitForTimeout(600);
  return p;
}
if (!only || only === 'rest') {
  let p = await page(1440, 900); await p.screenshot({ path: dir + 'rest-1440.png' });
  await p.mouse.wheel(0, 600); await p.waitForTimeout(700); await p.screenshot({ path: dir + 'scrolled-1440.png', clip: { x: 0, y: 0, width: 1440, height: 300 } }); await p.close();
  p = await page(390, 844); await p.screenshot({ path: dir + 'rest-390.png' });
  await p.click('#site-menu-button'); await p.waitForTimeout(500); await p.screenshot({ path: dir + 'sheet-390.png', fullPage: false });
  await p.evaluate(() => document.querySelector('#site-sheet').scrollTo(0, 10000)); await p.waitForTimeout(300); await p.screenshot({ path: dir + 'sheet-390-end.png' }); await p.close();
  p = await page(1280, 800); await p.screenshot({ path: dir + 'rest-1280.png', clip: { x: 0, y: 0, width: 1280, height: 120 } }); await p.close();
  p = await page(1024, 768); await p.screenshot({ path: dir + 'rest-1024.png', clip: { x: 0, y: 0, width: 1024, height: 120 } }); await p.close();
}
if (!only || only === 'menus') {
  const p = await page(1440, 900);
  for (const id of ['schemes', 'services', 'portals', 'impact', 'resources', 'about', 'lang', 'signin']) {
    await p.click(`[aria-controls="menu-${id}"]`); await p.waitForTimeout(500);
    await p.mouse.move(5, 890);
    await p.screenshot({ path: dir + `menu-${id}-1440.png` });
    await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  }
  await p.close();
}
await b.close();
