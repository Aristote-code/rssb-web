import type * as React from "react";
import { Icon, type IconName } from "@/components/ui/icon";

/* The placeholder amounts' widths, in turn: a bill's lines are never the same length. Drawing only. */
const AMOUNT_WIDTHS = [0.64, 0.44, 0.8, 0.56, 0.72, 0.48];

type BillSplitProps = {
  /** The header ("Bill") and its line icon. */
  title: string;
  icon?: IconName;
  /** The bill's lines, drawn without amounts: a grey bar stands for each. */
  items: { id: string; label: string }[];
  /** The foot's label ("Total"). */
  total: string;
  /** The payers the total splits into, in order; `percent` sizes each piece (they add up to 100). */
  payers: { id: string; percent: number; key: string }[];
  className?: string;
};

/**
 * A bill drawn in the page (Framer S23 + UI04, 9 Dec 2026): a white card tilted on a tint well, its
 * header, its lines with grey bars for amounts, and at its foot the total as one bar. As it enters, the
 * total splits into its payers' pieces and they slide apart (700ms); the first is filled with the
 * indigo gradient, the others with pale violet, each payer named under its piece. Without scripts and under reduced motion it is drawn
 * split. Decorative: the figures beside it say who pays what.
 */
export function BillSplit({ title, icon, items, total, payers, className }: BillSplitProps) {
  return (
    <div
      data-story-reveal
      className={className ? `site-bill-well site-tint site-r-card ${className}` : "site-bill-well site-tint site-r-card"}
      aria-hidden="true"
    >
      <div className="site-bill">
        <p className="site-bill-head site-title-sm text-primary">
          {icon ? <Icon name={icon} variant="linear" size={20} className="site-cell-icon" /> : null}
          {title}
        </p>
        <ul className="site-bill-lines">
          {items.map((item, i) => (
            <li key={item.id} className="site-bill-line">
              <span className="text-content-regular text-secondary">{item.label}</span>
              <span className="site-bill-amount" style={{ "--w": AMOUNT_WIDTHS[i % AMOUNT_WIDTHS.length] } as React.CSSProperties} />
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-12">
          <p className="text-content-accent text-primary">{total}</p>
          <p className="site-bill-total">
            {payers.map((payer, i) => (
              <span key={payer.id} className="site-bill-piece" data-first={i === 0 ? "" : undefined} style={{ flexGrow: payer.percent }}>
                <span className="site-bill-fill" />
                <span className="site-bill-key text-content-accent">{payer.key}</span>
              </span>
            ))}
          </p>
        </div>
      </div>
    </div>
  );
}
