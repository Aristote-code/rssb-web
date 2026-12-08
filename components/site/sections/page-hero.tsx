import Image from "next/image";
import type * as React from "react";
import { HeroCrumbs } from "@/components/site/blocks/hero-crumbs";
import { Container } from "@/components/site/container";
import { PhoneFrame } from "@/components/site/media/screen-frame";
import { Pictogram } from "@/components/site/pictogram";
import { SiteLink } from "@/components/site/site-link";
import { Button } from "@/components/ui/button";
import type { ImageRef, LinkRef, PictogramName, ProductScreen, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type PageHeroProps = {
  lang: Lang;
  /** dark (default): the stage the header runs into. light: the page background, under the solid bar. */
  tone?: "light" | "dark";
  /** The parents of this page, from Home down (the trail ends at the parent, or at `eyebrow`). */
  breadcrumbs?: Resolved<LinkRef>[];
  breadcrumbLabel?: string;
  /** The page's pictogram, bare above the title (a scheme's or hub's own hero). */
  pictogram?: PictogramName;
  /** The page's short name ("Pension"): closes the breadcrumb as the current page. */
  eyebrow?: string;
  /** A set of pictograms (a section overview): a row of bare pictograms as the hero's visual. */
  pictograms?: PictogramName[];
  title: string;
  lead?: string;
  /** The main task (a white filled button), then at most one more (a quiet button). */
  actions?: Resolved<LinkRef>[];
  /** A real photo as the hero's visual: radius 24, full container width, across the stage's foot. */
  image?: Resolved<ImageRef>;
  /** CSS object-position for the photo, to keep a face in the crop. */
  imagePosition?: string;
  /** Instead of a photo, a product screen as a vignette in a lit well. */
  screen?: Resolved<ProductScreen>;
  /** Read after an action that opens another site in a new tab: "(opens in a new tab)". */
  newTabLabel?: string;
  id?: string;
  /** The title's element: h1 on a page; h2 where the hero is shown as a sample (the styleguide). */
  titleAs?: "h1" | "h2";
  /** A dark hero at the top of a page runs up under the fixed bar (default); elsewhere it is a plain band. */
  underNav?: boolean;
  /** More of the hero under the actions: the Impact overview's key figure. */
  children?: React.ReactNode;
};

/**
 * The page hero (BRIEF "Design language, 8 Dec 2026" › inner pages): the stage (Ishema navy with the
 * purple glow) joined to the header bar. The breadcrumb small at 62% white; the H1 at the left and the
 * lead directly under it at 76%; at most one white filled button (the page's main task) and one quiet
 * button; then the page's visual across the container: a photo as a radius-24 picture or a product
 * screen as a vignette in a lit well, both sitting across the stage's foot, or a row of bare pictograms.
 * With no visual the hero is shorter. Phones: the same order, stacked. An action to another site
 * (a portal's sign-in) opens in a new tab and says so.
 */
export function PageHero({
  lang,
  tone = "dark",
  breadcrumbs,
  breadcrumbLabel,
  pictogram,
  eyebrow,
  pictograms,
  title,
  lead,
  actions,
  image,
  imagePosition,
  screen,
  newTabLabel = "(opens in a new tab)",
  id = "page-title",
  titleAs: Title = "h1",
  underNav = true,
  children,
}: PageHeroProps) {
  const [main, second] = actions ?? [];
  const dark = tone === "dark";
  const newTab = (path: string) => /^https?:/.test(path);
  const actionLink = (action: Resolved<LinkRef>, className: string) =>
    newTab(action.path) ? (
      <SiteLink lang={lang} path={action.path} target="_blank" rel="noopener noreferrer" className={className}>
        {action.label}
        <span className="sr-only"> {newTabLabel}</span>
        <svg aria-hidden="true" viewBox="0 0 20 20" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 4H4.5A.5.5 0 0 0 4 4.5v11a.5.5 0 0 0 .5.5h11a.5.5 0 0 0 .5-.5V12M11 4h5v5M16 4l-7 7" />
        </svg>
      </SiteLink>
    ) : (
      <SiteLink lang={lang} path={action.path} className={className}>
        {action.label}
      </SiteLink>
    );

  const ring = dark ? "focus-visible:focus-ring focus-visible:focus-ring-inverse" : "focus-visible:focus-ring";
  const actionsNode = main ? (
    <div className="flex flex-wrap gap-12 pt-8">
      {dark ? (
        actionLink(main, cn("site-solid-button text-content-regular", ring))
      ) : (
        <Button asChild variant="primary" size="lg">
          {actionLink(main, "")}
        </Button>
      )}
      {second ? actionLink(second, cn("site-quiet-button site-button-lg text-content-regular", ring)) : null}
    </div>
  ) : null;

  const visual = Boolean(image || screen);

  const photo = image ? (
    <div className="site-hero-photo site-r-card relative overflow-hidden bg-muted">
      <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1248px) 1200px, 100vw" className="object-cover" style={imagePosition ? { objectPosition: imagePosition } : undefined} />
    </div>
  ) : null;

  const shot = screen ? (
    <div className="site-well site-hero-well site-r-card">
      <div className="site-vignette-fade">
        {screen.frame === "phone" ? (
          <div className="site-vignette-phone site-vignette-phone-alone">
            <PhoneFrame screen={screen} sizes="(min-width: 768px) 320px, 60vw" />
          </div>
        ) : (
          <div className="site-vignette">
            <Image src={screen.image.src} alt={screen.image.alt} width={screen.image.width} height={screen.image.height} priority sizes="(min-width: 1248px) 1400px, 150vw" className="block h-auto w-full" />
          </div>
        )}
      </div>
    </div>
  ) : null;

  return (
    <section
      data-theme={dark ? "dark" : "light"}
      aria-labelledby={id}
      className={cn(
        dark ? (underNav ? "site-hero" : "site-section") : "site-section",
        dark ? "site-page-hero" : "bg-page",
        visual && "pb-0 md:pb-0",
        "text-primary",
      )}
    >
      <Container className="site-enter flex flex-col gap-24">
        <HeroCrumbs lang={lang} trail={breadcrumbs ?? []} current={eyebrow} label={breadcrumbLabel} tone={dark ? "dark" : "light"} />
        {pictogram && !pictograms ? <Pictogram name={pictogram} size="fill" className="site-hero-art -my-8 -ml-8" /> : null}
        <div className="flex flex-col gap-16 md:gap-24">
          <Title id={id} className={cn("site-measure-hero text-site-h1", dark ? "site-on-dark" : "text-primary")}>
            {title}
          </Title>
          {lead ? <p className={cn("site-measure text-site-lead", dark ? "site-on-dark-soft" : "text-secondary")}>{lead}</p> : null}
        </div>
        {actionsNode}
        {pictograms && pictograms.length > 0 ? (
          <ul className="-ml-8 flex flex-wrap gap-4 pt-16 md:gap-16 md:pt-24" aria-hidden="true">
            {pictograms.map((name) => (
              <li key={name}>
                <Pictogram name={name} size="fill" className="site-hero-art" />
              </li>
            ))}
          </ul>
        ) : null}
        {children ? <div className="pt-24 md:pt-32">{children}</div> : null}
      </Container>
      {visual ? (
        <div className={cn("pt-48 md:pt-64", dark && "site-hero-foot")}>
          <Container>{shot ?? photo}</Container>
        </div>
      ) : null}
    </section>
  );
}
