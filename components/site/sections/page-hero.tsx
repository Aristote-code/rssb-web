import Image from "next/image";
import type * as React from "react";
import { Container } from "@/components/site/container";
import { BrowserWindow } from "@/components/site/media/screen-crop";
import { Pictogram } from "@/components/site/pictogram";
import { SiteLink } from "@/components/site/site-link";
import { BreadcrumbItem, Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Button } from "@/components/ui/button";
import type { ImageRef, LinkRef, PictogramName, ProductScreen, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type PageHeroProps = {
  lang: Lang;
  /** dark (default): the indigo band the nav runs into. light: the page background, under a solid nav. */
  tone?: "light" | "dark";
  /** The parents of this page, from Home down (the trail ends at the parent: the title follows). */
  breadcrumbs?: Resolved<LinkRef>[];
  breadcrumbLabel?: string;
  /** The page's pictogram on its indigo tile, with the page's name beside it as the eyebrow. */
  pictogram?: PictogramName;
  eyebrow?: string;
  /** A set of pictograms (a section overview): a row of tiles on the right. */
  pictograms?: PictogramName[];
  title: string;
  lead?: string;
  /** The main task, then at most one more. */
  actions?: Resolved<LinkRef>[];
  /** A large real photo under the copy: 16:9 (4:3 on phones). */
  image?: Resolved<ImageRef>;
  /** Instead of a photo, a product screen in a browser window rising from the foot of the band (T4). */
  screen?: Resolved<ProductScreen>;
  /** Read after an action that opens another site in a new tab: "(opens in a new tab)". */
  newTabLabel?: string;
  id?: string;
  /** The title's element: h1 on a page; h2 where the hero is shown as a sample (the styleguide). */
  titleAs?: "h1" | "h2";
  /** A dark hero at the top of a page runs up under the fixed nav (default); elsewhere it is a plain band. */
  underNav?: boolean;
  /** More of the hero under the copy (and under the photo or screen): the Impact overview's big number. */
  children?: React.ReactNode;
};

/**
 * The page hero (PATTERNS T2 and T16): breadcrumbs, the pictogram tile and name, the serif H1 on the
 * left; the lead and up to two actions on the right half (Harvey Vault); then the photo across the
 * container, or a product screen in a browser window rising from the band's foot (the portal pages).
 * Dark by default: the nav sits over it, transparent, until the page scrolls. An action to another site
 * (a portal's sign-in) opens in a new tab, with an icon and words that say so.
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
  screen,
  newTabLabel = "(opens in a new tab)",
  id = "page-title",
  titleAs: Title = "h1",
  underNav = true,
  children,
}: PageHeroProps) {
  const [main, second] = actions ?? [];
  const dark = tone === "dark";
  /* An action to another site (a portal's sign-in) opens in a new tab and says so. */
  const newTab = (path: string) => /^https?:/.test(path);
  const actionLink = (action: Resolved<LinkRef>) =>
    newTab(action.path) ? (
      <SiteLink lang={lang} path={action.path} target="_blank" rel="noopener noreferrer">
        {action.label}
        <span className="sr-only"> {newTabLabel}</span>
      </SiteLink>
    ) : (
      <SiteLink lang={lang} path={action.path}>
        {action.label}
      </SiteLink>
    );

  const trail =
    breadcrumbs && breadcrumbs.length > 0 ? (
      <Breadcrumbs parentsOnly label={breadcrumbLabel}>
        {breadcrumbs.map((crumb) => (
          <BreadcrumbItem key={crumb.path} asChild>
            <SiteLink lang={lang} path={crumb.path}>
              {crumb.label}
            </SiteLink>
          </BreadcrumbItem>
        ))}
      </Breadcrumbs>
    ) : null;

  const copy = (actionsNode: React.ReactNode) => (
    <div className="flex flex-col gap-24 lg:flex-row lg:items-end lg:justify-between lg:gap-64">
      <div className="flex min-w-0 flex-col gap-24 lg:w-7/12">
        {trail}
        {pictogram || eyebrow ? (
          <p className="flex items-center gap-16">
            {pictogram ? <Pictogram name={pictogram} size={64} onDark={dark} /> : null}
            {eyebrow ? <span className="text-highlight-medium text-primary">{eyebrow}</span> : null}
          </p>
        ) : null}
        <Title id={id} className="font-serif text-site-h1 text-primary">
          {title}
        </Title>
      </div>
      {lead || actionsNode || pictograms ? (
        <div className="flex flex-col gap-24 lg:w-5/12 lg:pb-8">
          {pictograms && pictograms.length > 0 ? (
            <ul className="flex flex-wrap gap-8 md:gap-12" aria-hidden="true">
              {pictograms.map((name) => (
                <li key={name}>
                  <Pictogram name={name} size={48} onDark={dark} className="md:hidden" />
                  <Pictogram name={name} size={64} onDark={dark} className="hidden md:inline-flex" />
                </li>
              ))}
            </ul>
          ) : null}
          {lead ? <p className="text-site-lead text-secondary">{lead}</p> : null}
          {actionsNode}
        </div>
      ) : null}
    </div>
  );

  const shot = screen ? (
    <BrowserWindow screen={screen} cut="bottom" priority sizes="(min-width: 1248px) 1200px, 1080px" viewClassName="site-shot-hero" />
  ) : null;

  const photo = image ? (
    <figure className="flex flex-col gap-8">
      <div className="site-media-hero relative overflow-hidden rounded-xl">
        <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1248px) 1200px, 100vw" className="object-cover" />
      </div>
      {image.credit ? <figcaption className="text-caption-regular text-muted">{image.credit}</figcaption> : null}
    </figure>
  ) : null;

  if (dark) {
    return (
      <section
        data-theme="dark"
        aria-labelledby={id}
        className={cn(underNav ? "site-hero" : "site-section", shot && "pb-0 md:pb-0", "bg-site-dark text-primary")}
      >
        <Container className="site-enter site-hero-gap flex flex-col">
          {copy(
            main ? (
              <div className="flex flex-wrap gap-12">
                <Button asChild variant="on-brand" size="lg" trailingIcon={newTab(main.path) ? "export" : undefined}>
                  {actionLink(main)}
                </Button>
                {second ? (
                  <Button asChild variant="on-brand-ghost" size="lg" trailingIcon={second.path.includes("#") ? "arrow-down" : "arrow-right"}>
                    {actionLink(second)}
                  </Button>
                ) : null}
              </div>
            ) : null,
          )}
          {shot ?? photo}
          {children}
        </Container>
      </section>
    );
  }
  return (
    <section data-theme="light" aria-labelledby={id} className="site-section bg-page text-primary">
      <Container className="site-enter site-hero-gap flex flex-col">
        {copy(
          main ? (
            <div className="flex flex-wrap gap-12">
              <Button asChild variant="primary" size="lg">
                <SiteLink lang={lang} path={main.path}>
                  {main.label}
                </SiteLink>
              </Button>
              {second ? (
                <Button asChild variant="outline" size="lg" trailingIcon={second.path.includes("#") ? "arrow-down" : "arrow-right"}>
                  <SiteLink lang={lang} path={second.path}>
                    {second.label}
                  </SiteLink>
                </Button>
              ) : null}
            </div>
          ) : null,
        )}
        {photo}
        {children}
      </Container>
    </section>
  );
}
