import { CheckMark } from "@/components/site/check-mark";
import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { SiteLink } from "@/components/site/site-link";
import { Badge } from "@/components/ui/badge";
import { Link } from "@/components/ui/link";
import type { Notice, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type NoticeBarProps = {
  lang: Lang;
  notice?: Resolved<Notice>;
  /** The band it sits in; it is compact and runs into the next band's top padding. */
  tone?: "light" | "subtle";
  /** Names the notice for screen readers: "Latest change". */
  label: string;
};

/**
 * A dated change (a rate rising on a date, a new service): one ruled line with its kind, its date in
 * the stamp's mono, what changes, and where to read more. Compact: it closes the gap under the hero.
 */
export function NoticeBar({ lang, notice, tone = "light", label }: NoticeBarProps) {
  if (!notice) return null;
  return (
    <Section tone={tone} aria-label={label} className="pb-0 pt-40 md:pb-0 md:pt-48">
      <Container>
        <div className="flex flex-col gap-12 rounded-xl border border-default px-24 py-16 md:flex-row md:items-center md:gap-16">
          <p className="flex shrink-0 items-center gap-12">
            <Badge variant="primary" size="md">
              {notice.kind}
            </Badge>
            <span className="font-mono text-site-stamp text-secondary">{notice.date}</span>
          </p>
          <p className="min-w-0 flex-1 text-content-regular text-primary">
            {notice.text} <CheckMark lang={lang} check={notice.check} refId={notice.ref} />
          </p>
          {notice.link ? (
            <Link asChild variant="standalone" size="sm" arrow="forward" className="shrink-0">
              <SiteLink lang={lang} path={notice.link.path}>
                {notice.link.label}
              </SiteLink>
            </Link>
          ) : null}
        </div>
      </Container>
    </Section>
  );
}
