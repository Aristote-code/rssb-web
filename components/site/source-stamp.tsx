import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import type { Lang } from "@/lib/i18n";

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

/**
 * The signature, gone quiet (BRIEF "Design language, 8 Dec 2026" rule 7): the date and source under
 * every figure as one 12px line, "FY2024/25 · Source", no mono, icon or border. It is the QuietStamp
 * reading its surface: the muted role on white and tint, 62% white on a photo, ink or the stage.
 */
export function SourceStamp({ lang, asAt, source, check = false, sourceLong, className }: SourceStampProps) {
  return <QuietStamp lang={lang} asAt={asAt} source={source} sourceLong={sourceLong} check={check} tone="auto" className={className} />;
}
