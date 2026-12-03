import { ReviewMarker } from "@/components/site/review-mode";
import { getDictionary } from "@/lib/dictionary";
import type { Lang } from "@/lib/i18n";
import { REVIEW_ATTR } from "@/lib/review";

/**
 * Marks a piece of copy (not a figure: figures carry their own stamp) that rests on an open question.
 * Invisible until review mode (?review=1); the question id stays in the markup for the reviewer.
 */
export function CheckMark({ lang, check, refId }: { lang: Lang; check?: boolean; refId?: string }) {
  if (!check) return null;
  const ui = getDictionary(lang);
  return (
    <span className="inline-flex align-middle" data-ref={refId} {...{ [REVIEW_ATTR]: "" }}>
      <ReviewMarker text={ui.review.marker} label={refId ? `${ui.review.markerLabel} (${refId})` : ui.review.markerLabel} />
    </span>
  );
}
