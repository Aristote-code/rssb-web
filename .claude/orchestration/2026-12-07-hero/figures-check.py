# python3 figures-check.py — every hero caption figure and number tile against content/seed/figures.ts
import re
F = open('content/seed/figures.ts').read()
vals = dict(re.findall(r'id: "([^"]+)",\s*value: \{ en: "([^"]+)"', F))
H = open('content/seed/homepage.ts').read()
block = H[H.index('heroTiles:'):H.index('hero: {')]
ok = True
for t in re.split(r'\n      \{\n', block)[1:]:
    tid = re.search(r'id: (\d+)', t).group(1)
    cap = re.search(r'caption: \{ en: "([^"]+)"', t).group(1)
    fid = re.search(r'figureId: "([^"]+)"', t); cfid = re.search(r'captionFigureId: "([^"]+)"', t)
    nums_cap = re.findall(r'\d+(?:\.\d+)?', cap)
    if fid:
        print(f'tile {tid:>2} number   shows {vals[fid.group(1)]!r} from {fid.group(1)} | label {cap!r}')
    elif cfid:
        v = vals[cfid.group(1)]; nums_v = re.findall(r'\d+(?:\.\d+)?', v)
        good = all(n in nums_v for n in nums_cap)
        ok &= good
        print(f'tile {tid:>2} caption {cap!r} <- {cfid.group(1)} {v!r} {"OK" if good else "MISMATCH"}')
    else:
        print(f'tile {tid:>2} caption {cap!r} (figures in caption: {nums_cap or "none"})')
print('ALL CAPTION FIGURES MATCH' if ok else 'MISMATCH FOUND')
