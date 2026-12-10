import type * as React from "react";
import { CardName } from "@/components/site/blocks/arrow";
import { SiteLink } from "@/components/site/site-link";
import type { Lang } from "@/lib/i18n";

type Way = "ejoheza" | "voluntary";

export type GlassColumn = { id: Way; name: string; lines: string[]; link: { label: string; path: string } };

/* Each column's rhythm, as fractions of the glass's height: when each drop lands (ms after the column
   enters) and how much it adds. EjoHeza: five drops of three sizes at uneven moments, any amount any
   time. The voluntary pension: an even beat every 400ms, six beats, the fourth one empty (a skipped
   month), which still takes its place in the column as a hollow slice. Both end at the same level, the
   empty slice counted in: the columns compare rhythms, not amounts. */
type Drop = { at: number; add: number; size: "s" | "m" | "l" } | { at: number; add: number; skip: true };
const RHYTHM: Record<Way, Drop[]> = {
  ejoheza: [
    { at: 400, add: 0.1, size: "m" },
    { at: 700, add: 0.22, size: "l" },
    { at: 1300, add: 0.08, size: "s" },
    { at: 1600, add: 0.18, size: "l" },
    { at: 2200, add: 0.14, size: "m" },
  ],
  voluntary: [
    { at: 400, add: 0.12, size: "m" },
    { at: 800, add: 0.12, size: "m" },
    { at: 1200, add: 0.12, size: "m" },
    { at: 1600, add: 0.12, skip: true },
    { at: 2000, add: 0.12, size: "m" },
    { at: 2400, add: 0.12, size: "m" },
  ],
};
const FULL = 0.72;

/**
 * Two ways to save on your own (9 Dec 2026, plan-A.md › Saving on your own, drawn as the coordinator
 * asked): two tall glass columns on one tint stage, each centred in its half from 1024 and filling with
 * the brand's indigo as drops land. EjoHeza's drops come at uneven moments in three sizes; the
 * voluntary pension's on an even monthly beat, with one beat empty: a hollow slice with a dashed indigo
 * edge between the third and fourth, its label level with it ("A month skipped is allowed; it lowers
 * your pension"). Each landing adds a slice, so the finished columns still show their rhythm. No
 * amounts, no axis. Under each column its name and three lines; the whole block links to its scheme.
 * Without scripts and under reduced motion both stand filled, the empty slice and its label shown.
 */
export function GlassColumns({ lang, items, skipped, label }: { lang: Lang; items: GlassColumn[]; skipped: string; label: string }) {
  return (
    <div className="site-tint site-r-card site-cell">
      <ul data-story-reveal aria-label={label} className="site-glass-pair">
        {items.map((item) => {
          let level = 0;
          const drops = RHYTHM[item.id].map((drop, i) => {
            const before = level;
            level += drop.add;
            return { ...drop, i, before };
          });
          const skip = drops.find((d) => "skip" in d);
          return (
            <li key={item.id} className="site-glass-item">
              <div className="site-glass" aria-hidden="true">
                <span className="site-glass-inner">
                  {drops.map((d) => (
                    <span
                      key={`slice-${d.i}`}
                      className="site-glass-slice"
                      data-empty={"skip" in d ? "" : undefined}
                      style={{ "--b": d.before, "--h": d.add, "--full": FULL, "--land": `${d.at}ms` } as React.CSSProperties}
                    />
                  ))}
                  {drops.map((d) => (
                    <span
                      key={`drop-${d.i}`}
                      className="site-glass-drop"
                      data-size={"skip" in d ? "m" : d.size}
                      data-hollow={"skip" in d ? "" : undefined}
                      style={{ "--lb": d.before, "--t": `${d.at - 400}ms` } as React.CSSProperties}
                    />
                  ))}
                </span>
                <span className="site-glass-shine" />
              </div>
              {skip ? (
                <span aria-hidden="true" className="site-glass-skip" style={{ "--lb": skip.before, "--h": skip.add, "--land": `${skip.at}ms` } as React.CSSProperties}>
                  <span className="site-glass-skip-mark" />
                  <span className="text-content-regular text-secondary">{skipped}</span>
                </span>
              ) : null}
              <SiteLink lang={lang} path={item.link.path} className="site-glass-text site-focus-inset group">
                <span className="site-title-sm text-primary">
                  <CardName>{item.name}</CardName>
                </span>
                {item.lines.map((line) => (
                  <span key={line} className="text-site-lead text-secondary">
                    {line}
                  </span>
                ))}
                <span className="sr-only">{item.link.label}</span>
              </SiteLink>
              {skip ? <p className="sr-only">{skipped}</p> : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
