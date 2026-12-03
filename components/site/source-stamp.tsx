import { ReviewMarker } from "@/components/site/review-mode";
import { REVIEW_ATTR } from "@/lib/review";
import { getDictionary } from "@/lib/dictionary";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type SourceStampProps = {
  lang: Lang;
  /** The date or period: "30 Jun 2026", "FY2025/26". */
  asAt: string;
  source: string;
  /** Marks the item for review mode (?review=1). */
  check?: boolean;
  /** The full source, when the stamp shows a short one: shown as the stamp's title. */
  sourceLong?: string;
  className?: string;
};

/** The signature: the date and source under every figure, in small mono text. */
export function SourceStamp({ lang, asAt, source, check = false, sourceLong, className }: SourceStampProps) {
  const ui = getDictionary(lang);
  return (
    <p
      title={sourceLong && sourceLong !== source ? `${asAt} · ${sourceLong}` : undefined}
      className={cn("flex flex-wrap items-center gap-8 font-mono text-site-stamp text-muted", className)}
      {...(check ? { [REVIEW_ATTR]: "" } : {})}
    >
      <span>
        {asAt} · {source}
      </span>
      {check ? <ReviewMarker text={ui.review.marker} label={ui.review.markerLabel} /> : null}
    </p>
  );
}
