import { chromium } from '/Users/ariga/.claude/skills/extract-site/node_modules/playwright/index.mjs';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://localhost:3320/en', { waitUntil: 'networkidle' });
await p.fill('#hero-search', 'pension'); await p.press('#hero-search', 'Enter');
await p.waitForURL(/search/); console.log(p.url());
await b.close();
