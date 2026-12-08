import { Arrow } from "@/components/site/blocks/arrow";
import { CheckMark } from "@/components/site/check-mark";
import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { SiteLink } from "@/components/site/site-link";
import type { Notice, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type NoticeBarProps = {
  lang: Lang;
  notice?: Resolved<Notice>;
  /** Kept for callers: the bar always sits on the white page now. */
  tone?: "light" | "subtle";
  /** Names the notice for screen readers: "Latest change". */
  label: string;
};

/**
 * A dated change (a rate rising on a date, a new service), 8 Dec 2026: one tint bar, radius 16; its kind
 * and date in the secondary colour, the sentence, and an arrow at the right. The whole bar is the link
 * (its words read as the link's name, then where it goes). No hairlines, no underlined link. Compact:
 * it sits close under the hero.
 */
export function NoticeBar({ lang, notice, label }: NoticeBarProps) {
  if (!notice) return null;
  const body = (
    <>
      <span className="flex shrink-0 items-center gap-8 text-caption-regular text-secondary">
        <span>{notice.kind}</span>
        <span aria-hidden="true">·</span>
        <span className="tabular-nums">{notice.date}</span>
      </span>
      <span className="min-w-0 flex-1 text-content-regular text-primary">
        {notice.text} <CheckMark lang={lang} check={notice.check} refId={notice.ref} />
        {notice.link ? <span className="sr-only"> · {notice.link.label}</span> : null}
      </span>
      {notice.link ? <Arrow className="hidden text-primary md:inline-block" /> : null}
    </>
  );
  const classes = "site-tint site-notice flex flex-col gap-4 rounded-xl px-24 py-16 md:flex-row md:items-center md:gap-24";
  return (
    <Section aria-label={label} className="pb-0 pt-40 md:pb-0 md:pt-48">
      <Container>
        {notice.link ? (
          <SiteLink lang={lang} path={notice.link.path} className={`${classes} group focus-visible:focus-ring`}>
            {body}
          </SiteLink>
        ) : (
          <p className={classes}>{body}</p>
        )}
      </Container>
    </Section>
  );
}
