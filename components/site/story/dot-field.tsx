type Grid = { cols: number; rows: number };

/** The first `n` cells of a grid, in reading order, as one polygon (grid units). */
function firstCells(n: number, cols: number): string {
  const full = Math.floor(n / cols);
  const rest = n % cols;
  if (rest === 0) return `0,0 ${cols},0 ${cols},${full} 0,${full}`;
  if (full === 0) return `0,0 ${rest},0 ${rest},1 0,1`;
  return `0,0 ${cols},0 ${cols},${full} ${rest},${full} ${rest},${full + 1} 0,${full + 1}`;
}

/** The cells from `a` up to `b` (not included), in reading order, as one polygon (grid units). */
function cellsBetween(a: number, b: number, cols: number): string {
  const fa = Math.floor(a / cols);
  const ra = a % cols;
  const fb = Math.floor(b / cols);
  const rb = b % cols;
  if (fa === fb) return `${ra},${fa} ${rb},${fa} ${rb},${fa + 1} ${ra},${fa + 1}`;
  return `${ra},${fa} ${cols},${fa} ${cols},${fb} ${rb},${fb} ${rb},${fb + 1} 0,${fb + 1} 0,${fa + 1} ${ra},${fa + 1}`;
}

/**
 * One grid of dots (an SVG pattern seen through the regions it lights): every dot faint, the first
 * `lit` at half white, and, in a second layer that the wave reveals, the dots from `lit` to `total`
 * in the glowing line.
 */
function Field({ id, grid, total, lit, radius, className }: { id: string; grid: Grid; total: number; lit: number; radius: number; className: string }) {
  const { cols, rows } = grid;
  const defs = (suffix: string) => (
    <defs>
      <pattern id={`${id}-${suffix}-dot`} width="1" height="1" patternUnits="userSpaceOnUse">
        <circle cx="0.5" cy="0.5" r={radius} fill="#fff" />
      </pattern>
      <mask id={`${id}-${suffix}-mask`} maskUnits="userSpaceOnUse" x="0" y="0" width={cols} height={rows}>
        <rect width={cols} height={rows} fill={`url(#${id}-${suffix}-dot)`} />
      </mask>
    </defs>
  );
  return (
    <div className={`site-dots-grid ${className}`} style={{ aspectRatio: `${cols} / ${rows}` }}>
      <svg className="site-dots-layer" viewBox={`0 0 ${cols} ${rows}`} focusable="false">
        {defs("base")}
        <g mask={`url(#${id}-base-mask)`}>
          <polygon points={firstCells(total, cols)} className="site-dots-unlit" />
          <polygon points={firstCells(lit, cols)} className="site-dots-then" />
        </g>
      </svg>
      <svg className="site-dots-layer site-dots-now" viewBox={`0 0 ${cols} ${rows}`} focusable="false">
        {defs("now")}
        <linearGradient id={`${id}-now-line`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={cols} y2="0">
          <stop offset="0" style={{ stopColor: "var(--site-story-indigo)" }} />
          <stop offset="0.55" style={{ stopColor: "var(--site-story-violet)" }} />
          <stop offset="1" style={{ stopColor: "var(--site-story-cyan)" }} />
        </linearGradient>
        <g mask={`url(#${id}-now-mask)`}>
          <polygon points={cellsBetween(lit, total, cols)} fill={`url(#${id}-now-line)`} />
        </g>
      </svg>
    </div>
  );
}

type DotFieldProps = {
  /** Unique on the page: names the SVG patterns. */
  id: string;
  /** One dot per unit, in reading order: the first `lit` were there before, the rest are new. */
  total: number;
  lit: number;
  /** The accessible text: what the dots count, then and now. */
  label: string;
  /** The grid from 768 (48 × 24 for 1,152) and on phones (24 × 48). Each must hold `total`. */
  wide: Grid;
  narrow: Grid;
};

/**
 * A field of dots, one per unit counted (Framer N06's giant years, drawn as a count, 9 Dec 2026), on
 * the dark stage: those there before at half white, the new ones in the glowing line (indigo, violet,
 * cyan). As the field enters, the new ones light in one wave from left to right (1.2s); without
 * scripts and under reduced motion they are lit.
 */
export function DotField({ id, total, lit, label, wide, narrow }: DotFieldProps) {
  return (
    <div data-story-reveal role="img" aria-label={label} className="site-dots">
      <Field id={`${id}-wide`} grid={wide} total={total} lit={lit} radius={0.25} className="site-dots-wide" />
      <Field id={`${id}-narrow`} grid={narrow} total={total} lit={lit} radius={0.22} className="site-dots-narrow" />
    </div>
  );
}
