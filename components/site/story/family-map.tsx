import type * as React from "react";
import { GlowPictogram } from "@/components/site/story/glow-pictogram";
import { Numeral } from "@/components/site/story/numeral";
import type { PictogramName } from "@/content/types";

type Share = { id: string; value: string; text: string };

/**
 * Who receives a share, as a family diagram on white (9 Dec 2026): the 3D object at the centre (180,
 * with its glow), a hairline branch out to each side, and a tint cell per share, its figure a numeral on
 * white at 72 over whom it is for; half the shares at the left, half at the right. Below 1024 the object
 * stands on top and the cells are two a row.
 */
export function FamilyMap({ pictogram, shares, label }: { pictogram: PictogramName; shares: Share[]; label: string }) {
  if (shares.length === 0) return null;
  const half = Math.ceil(shares.length / 2);
  return (
    <div className="site-family" style={{ "--rows": half } as React.CSSProperties}>
      <GlowPictogram name={pictogram} sizes="(min-width: 1024px) 180px, 120px" surface="white" className="site-family-art" />
      <span className="site-family-branch" data-side="start" aria-hidden="true" />
      <span className="site-family-branch" data-side="end" aria-hidden="true" />
      <ul className="site-family-shares" aria-label={label}>
        {shares.map((share, i) => (
          <li
            key={share.id}
            className="site-family-share site-tint site-r-card"
            style={{ "--side": i < half ? 1 : 5, "--row": (i % half) + 1 } as React.CSSProperties}
          >
            <Numeral value={share.value} tone="white" size={72} />
            <p className="text-content-regular text-secondary">{share.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
