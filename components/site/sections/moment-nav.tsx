import { CardName } from "@/components/site/blocks/arrow";
import { PictureCard } from "@/components/site/blocks/picture-card";
import { SiteLink } from "@/components/site/site-link";
import { Icon, type IconName } from "@/components/ui/icon";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

export type MomentNavItem = { id: string; slug: string; title: string; icon: string; /** The stage's hero photo: its door becomes a picture card. */ image?: { src: string } };

export type MomentNavLabels = {
  /** Names the navigation: "Stages of life". */
  moments: string;
  /** "Before this". */
  previous: string;
  /** "After this". */
  next: string;
  /** Read on the current stage: "You are here". */
  current: string;
};

type MomentNavProps = {
  lang: Lang;
  moments: MomentNavItem[];
  currentId: string;
  labels: MomentNavLabels;
  /**
   * line: the homepage lifeline carried into a life-moment hero: six nodes on one line, this moment's
   * node filled, the stage before and after linked at the ends. cards: the stage before and after as
   * two large links, at the foot of the page.
   */
  variant?: "line" | "cards";
  /** On an indigo band: the inverse focus ring. */
  inverse?: boolean;
  className?: string;
};

const path = (m: MomentNavItem) => `/life/${m.slug}`;

/** The 40 ring with the stage's icon, as on the homepage lifeline; filled for the current stage. */
function Node({ icon, current }: { icon: string; current?: boolean }) {
  return (
    <span aria-hidden="true" className={cn("site-lifeline-node relative flex shrink-0 items-center justify-center", current && "site-moment-current")}>
      <Icon name={icon as IconName} variant="bulk" size={20} className="text-icon-brand" />
    </span>
  );
}

/**
 * Moves between the six stages of life (services/individuals.md › Life moments). Every stage is a
 * link; the current one is marked aria-current="page". The cards variant is two tint cells in one
 * clipped object (8 Dec 2026). Renders nothing when the current stage is unknown.
 */
export function MomentNav({ lang, moments, currentId, labels, variant = "line", inverse, className }: MomentNavProps) {
  const index = moments.findIndex((m) => m.id === currentId);
  if (index < 0) return null;
  const prev = moments[index - 1];
  const next = moments[index + 1];
  const ring = inverse ? "focus-visible:focus-ring focus-visible:focus-ring-inverse" : "focus-visible:focus-ring";

  if (variant === "cards") {
    const cards = [prev ? { m: prev, label: labels.previous, back: true } : null, next ? { m: next, label: labels.next, back: false } : null].filter(
      (c): c is { m: MomentNavItem; label: string; back: boolean } => c !== null,
    );
    if (cards.length === 0) return null;
    /* Picture doors when every stage shown has its photo (rollout B, 8 Dec 2026); tint cells otherwise. */
    if (cards.every((c) => c.m.image)) {
      return (
        <nav aria-label={labels.moments} className={className}>
          <ul className={cn("grid gap-8", cards.length === 2 && "md:grid-cols-2")}>
            {cards.map(({ m, label, back }) => (
              <li key={m.id} className="flex">
                <PictureCard lang={lang} path={path(m)} image={{ src: m.image!.src }} sizes="(min-width: 768px) 600px, 100vw" className="site-door-card w-full gap-8">
                  <span className="text-caption-regular site-on-dark-soft">{label}</span>
                  <span className="site-title-md site-on-dark">
                    {back ? (
                      <span className="inline-flex items-center gap-8">
                        <Icon name="arrow-left" size={20} className="shrink-0" />
                        {m.title}
                      </span>
                    ) : (
                      <CardName>{m.title}</CardName>
                    )}
                  </span>
                </PictureCard>
              </li>
            ))}
          </ul>
        </nav>
      );
    }
    return (
      <nav aria-label={labels.moments} className={className}>
        <ul className={cn("site-tint-grid site-r-card", cards.length === 2 && "md:grid-cols-2")}>
          {cards.map(({ m, label, back }) => (
            <li key={m.id} className="flex">
              <SiteLink
                lang={lang}
                path={path(m)}
                className={cn("site-tint site-cell site-focus-inset group flex w-full items-center gap-24", !back && "md:flex-row-reverse md:text-end")}
              >
                <Node icon={m.icon} />
                <span className="flex min-w-0 flex-1 flex-col gap-4">
                  <span className="text-caption-regular text-secondary">{label}</span>
                  <span className="site-title-md text-primary">
                    {back ? (
                      <span className="inline-flex items-center gap-8">
                        <Icon name="arrow-left" size={20} className="shrink-0 text-icon-default transition-colors duration-site-quick ease-site group-hover:text-icon-strong" />
                        {m.title}
                      </span>
                    ) : (
                      <CardName>{m.title}</CardName>
                    )}
                  </span>
                </span>
              </SiteLink>
            </li>
          ))}
        </ul>
      </nav>
    );
  }

  const endLink = (m: MomentNavItem, label: string, back: boolean) => (
    <SiteLink
      lang={lang}
      path={path(m)}
      className={cn(
        "inline-flex items-center gap-8 rounded-sm text-caption-medium text-secondary transition-colors duration-site-quick ease-site hover:text-primary",
        ring,
        back ? "order-2 md:order-1" : "order-3 ml-auto md:ml-0",
      )}
    >
      {back ? <Icon name="arrow-left" size={16} /> : null}
      <span>
        <span className="sr-only">{label}: </span>
        {m.title}
      </span>
      {back ? null : <Icon name="arrow-right" size={16} />}
    </SiteLink>
  );

  return (
    <nav aria-label={labels.moments} className={cn("flex flex-wrap items-center gap-x-24 gap-y-16", className)}>
      <ol className="site-moments order-1 flex w-full md:order-2 md:w-auto md:flex-1">
        {moments.map((m) => {
          const current = m.id === currentId;
          return (
            <li key={m.id} className="site-moments-item relative flex">
              <span aria-hidden="true" className="site-lifeline-line absolute block" />
              <SiteLink lang={lang} path={path(m)} aria-current={current ? "page" : undefined} className={cn("rounded-full transition-colors duration-site-quick ease-site", ring)}>
                <Node icon={m.icon} current={current} />
                <span className="sr-only">
                  {m.title}
                  {current ? ` (${labels.current})` : ""}
                </span>
              </SiteLink>
            </li>
          );
        })}
      </ol>
      {prev ? endLink(prev, labels.previous, true) : null}
      {next ? endLink(next, labels.next, false) : null}
    </nav>
  );
}
