import { ReviewMarker, ReviewOnly } from "@/components/site/review-mode";
import { getDictionary } from "@/lib/dictionary";
import { isInternalSource, REVIEW_ATTR } from "@/lib/review";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type QuietStampProps = {
  lang: Lang;
  asAt: string;
  source: string;
  sourceLong?: string;
  check?: boolean;
  /** onDark: 62% white (on a photo, ink or the dark stage). ink: 70% white, so the 12px line holds 7:1
   *  on ink and the dark stage (the scheme stories, 9 Dec 2026). light: the muted text role. auto: reads
   *  its surface (muted on white and tint, 62% white inside a picture, ink, stage, hero or help band). */
  tone?: "onDark" | "ink" | "light" | "auto";
  className?: string;
};

/**
 * The source stamp gone quiet (8 Dec 2026): one 12px line, "FY2024/25 · Source", at about 60% of the
 * text colour; no icon, no border. Still under every figure, still marked in review mode.
 */
export function QuietStamp({ lang, asAt, source, sourceLong, check = false, tone = "onDark", className }: QuietStampProps) {
  const ui = getDictionary(lang);
  const stamp = (
    <p
      title={sourceLong && sourceLong !== source ? `${asAt} · ${sourceLong}` : undefined}
      className={cn("flex flex-wrap items-center gap-8 text-site-stamp", tone === "onDark" ? "site-on-dark-faint" : tone === "ink" ? "site-stamp-on-ink" : tone === "light" ? "text-muted" : "site-stamp", className)}
      {...(check || isInternalSource(source) ? { [REVIEW_ATTR]: "" } : {})}
    >
      <span>
        {asAt} · {source}
      </span>
      {check ? <ReviewMarker text={ui.review.marker} label={ui.review.markerLabel} /> : null}
    </p>
  );
  // A source that names an internal working note is the reviewer's, not the public's.
  return isInternalSource(source) ? <ReviewOnly>{stamp}</ReviewOnly> : stamp;
}
