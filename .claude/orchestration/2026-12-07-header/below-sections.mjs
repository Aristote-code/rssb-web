// node below-sections.mjs — below the hero, header vs main, section by section (main's geometry in
// sections-main.json). The investment section lost its photo credit caption (32 at 1440, 52 at 390, two
// lines), so sections after it are compared shifted by that much; the footer is not compared (it changes).
import sharp from '/Users/ariga/Documents/rssb-web/node_modules/sharp/dist/index.mjs';
import fs from 'node:fs';
const d = new URL('./shots/', import.meta.url).pathname;
const ma = JSON.parse(fs.readFileSync(d + 'below-main.json')), ha = JSON.parse(fs.readFileSync(d + 'below-header.json'));
const S = JSON.parse(fs.readFileSync(new URL('./sections-main.json', import.meta.url)));
for (const [w, shift] of [[1440, 32], [390, 52]]) {
  const A = await sharp(d + `below-header-${w}.png`).raw().toBuffer({ resolveWithObject: true });
  const M = await sharp(d + `below-main-${w}.png`).raw().toBuffer({ resolveWithObject: true });
  const ch = A.info.channels;
  const cmp = (mt, ht, h) => { let n = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = ((Math.round(ha[w]) + ht + y) * w + x) * ch, j = ((Math.round(ma[w]) + mt + y) * w + x) * ch; if (Math.abs(A.data[i] - M.data[j]) + Math.abs(A.data[i + 1] - M.data[j + 1]) + Math.abs(A.data[i + 2] - M.data[j + 2]) > 30) n++; } return n; };
  let past = false;
  for (const [id, top, h] of S[w]) {
    if (id === 'home-investment') { let first = -1; for (let y = 0; y < h; y++) if (cmp(top + y, top + y, 1)) { first = y; break; } console.log(w, id, 'identical down to row', first, '(the removed caption), then shifted', shift); past = true; continue; }
    console.log(w, id, past ? `shifted ${shift}:` : 'same place:', cmp(top, past ? top - shift : top, h), 'px differ');
  }
}
