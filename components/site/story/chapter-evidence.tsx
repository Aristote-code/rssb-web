import type * as React from "react";
import { Icon } from "@/components/ui/icon";
import type { ChapterEvidence as Evidence, Resolved } from "@/content/types";
import { storyIcon } from "@/lib/story-art";

const CARD = "site-evidence site-tint site-r-card text-caption-medium";

/**
 * A chapter's evidence (Framer S20, review of 8 Dec 2026): a small flat picture of the chapter's point
 * under its words, on a tint card, in flat site fills (the stage beside it carries the gradients).
 * Every word restates the chapter's body, so the picture is hidden from screen readers like the stage.
 *
 * - share: the gross salary as a bar, its 12% at the end opened out into "6% you" and "6% your
 *   employer", and the 14% to come as a dashed edge;
 * - merge: jobs along one time axis, each dropping into one RSSB number;
 * - count: one cell a year up to 15, what holds before it under a bracket, what the 15th brings;
 * - calendar: a month with the 1st lit, then months with a bracket over the first six;
 * - rows: a document or the people covered, each on white with its line icon.
 */
export function ChapterEvidence({ evidence }: { evidence: Resolved<Evidence> }) {
  switch (evidence.kind) {
    case "share":
      return (
        <div className={CARD} aria-hidden="true" style={{ "--share": evidence.share.percent, "--next": evidence.next.percent } as React.CSSProperties}>
          <div className="site-evidence-row">
            <span>{evidence.whole}</span>
            <span className="site-evidence-next-label">{evidence.next.label}</span>
          </div>
          <div className="site-evidence-bar">
            <span className="site-evidence-next" />
            <span className="site-evidence-share">{evidence.share.label}</span>
          </div>
          <div className="-my-8">
            <div className="site-evidence-fan" />
          </div>
          <div className="site-evidence-split">
            {evidence.parts.map((part) => (
              <span key={part}>{part}</span>
            ))}
          </div>
        </div>
      );
    case "merge": {
      const count = evidence.rows.length;
      return (
        <div className={CARD} aria-hidden="true">
          <div className="site-evidence-merge">
            {evidence.rows.map((row, i) => (
              <div key={row} className="contents">
                <span>{row}</span>
                <div className="site-evidence-track">
                  <span
                    className="site-evidence-job"
                    style={{ "--from": (i * 100) / count + 2, "--span": 100 / count - 8, "--drop": count - 1 - i } as React.CSSProperties}
                  />
                </div>
              </div>
            ))}
            <span className="site-evidence-into">{evidence.into}</span>
          </div>
        </div>
      );
    }
    case "count":
      return (
        <div className={CARD} aria-hidden="true" style={{ "--cells": evidence.cells } as React.CSSProperties} data-story-reveal>
          <p className="site-evidence-pin">{evidence.at}</p>
          <div className="site-evidence-cells">
            {Array.from({ length: evidence.cells }, (_, i) => (
              <span key={i} className="site-evidence-cell" data-lit={i === evidence.cells - 1 ? "" : undefined} style={{ "--i": i } as React.CSSProperties}>
                {i + 1}
              </span>
            ))}
          </div>
          <div className="flex flex-col gap-4">
            <span className="site-evidence-bracket" />
            <span>{evidence.before}</span>
          </div>
        </div>
      );
    case "calendar":
      return (
        <div className={CARD} aria-hidden="true">
          <span className="site-evidence-day-label">{evidence.day.label}</span>
          <div className="site-evidence-days" style={{ "--cells": evidence.days } as React.CSSProperties}>
            {Array.from({ length: evidence.days }, (_, i) => (
              <span key={i} data-lit={i + 1 === evidence.day.number ? "" : undefined} />
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-4" style={{ "--cells": evidence.months, "--window": evidence.window.months } as React.CSSProperties}>
            <span className="site-evidence-window">{evidence.window.label}</span>
            <span className="site-evidence-bracket site-evidence-bracket-over site-evidence-window" />
            <div className="site-evidence-months">
              {Array.from({ length: evidence.months }, (_, i) => (
                <span key={i} data-lit={i === 0 ? "" : undefined} data-in={i > 0 && i < evidence.window.months ? "" : undefined} />
              ))}
            </div>
          </div>
        </div>
      );
    case "rows":
      return (
        <ul className={CARD} aria-hidden="true">
          {evidence.items.map((item) => {
            const icon = storyIcon("evidence", item.id);
            return (
              <li key={item.id} className="site-evidence-item text-content-regular">
                {icon ? <Icon name={icon} variant="linear" size={20} /> : null}
                <span>
                  <strong>{item.title}</strong>
                  {item.body ? ` ${item.body}` : null}
                </span>
              </li>
            );
          })}
        </ul>
      );
  }
}
