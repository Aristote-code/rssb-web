import { CardName } from "@/components/site/blocks/arrow";
import { Container } from "@/components/site/container";
import { Logo } from "@/components/site/shell/logo";
import { LanguageLinks } from "@/components/site/shell/language-links";
import { SiteLink } from "@/components/site/site-link";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Flag } from "@/components/ui/flag";
import type { FooterColumn, Resolved, SiteSettings } from "@/content/types";
import type { UiDictionary } from "@/content/ui/en";
import type { Lang } from "@/lib/i18n";

type SiteFooterProps = { lang: Lang; site: Resolved<SiteSettings>; ui: UiDictionary };

/** Six columns from the nine footer groups: the four audiences each get one; the rest share. */
const LAYOUT: string[][] = [["schemes"], ["for-individuals"], ["for-employers"], ["for-health-facilities"], ["portals", "impact"], ["resources", "about"]];

function LinkList({ lang, column }: { lang: Lang; column: Resolved<FooterColumn> }) {
  return (
    <ul className="flex flex-col gap-8">
      {column.links.map((link) => (
        <li key={link.path}>
          <SiteLink
            lang={lang}
            path={link.path}
            className="rounded-sm text-caption-regular text-secondary transition-colors duration-site-quick ease-site hover:text-primary focus-visible:focus-ring focus-visible:focus-ring-inverse"
          >
            {link.title}
          </SiteLink>
        </li>
      ))}
    </ul>
  );
}

type HelpCell = Resolved<SiteSettings>["helpBand"]["cells"][number];

/** A help band card: one soft card on the stage, the whole card the link; the action in white with its arrow. */
function HelpCard({ lang, cell }: { lang: Lang; cell: HelpCell }) {
  return (
    <SiteLink
      lang={lang}
      path={cell.link.path}
      className="site-soft site-r-card group flex h-full flex-col justify-between gap-32 p-24 focus-visible:focus-ring focus-visible:focus-ring-inverse lg:p-32"
    >
      <span className="flex flex-col gap-8">
        <span className="text-highlight-medium site-on-dark">{cell.title}</span>
        <span className="text-content-regular site-on-dark-faint">{cell.body}</span>
      </span>
      <span className="text-content-regular site-on-dark">
        <CardName>{cell.link.label}</CardName>
      </span>
    </SiteLink>
  );
}

/**
 * The footer, in the header's Ishema navy (8 Dec 2026): the closing help band on the stage, the whole
 * site map in six columns (accordions on phones), the giant wordmark and the bottom bar (logo, social,
 * languages; the government line, copyright, legal links with the image credits, and the free line),
 * with one rule at white 8% above that bar and none elsewhere.
 */
export function SiteFooter({ lang, site, ui }: SiteFooterProps) {
  const byId = new Map(site.footer.map((c) => [c.id, c]));
  const columns = LAYOUT.map((ids) => ids.map((id) => byId.get(id)).filter((c): c is Resolved<FooterColumn> => Boolean(c)));
  const [call, visit, questions] = site.helpBand.cells;

  return (
    <footer data-theme="dark" className="site-footer text-primary">
      {/* The closing help band: the stage, three soft cards, each one link. */}
      <section aria-labelledby="help-band" className="site-section site-help">
        <Container className="flex flex-col items-center gap-40">
          <h2 id="help-band" className="site-measure text-center text-site-h2 site-on-dark">
            {site.helpBand.heading}
          </h2>
          <ul className="grid w-full gap-8 md:grid-cols-3">
            {[call, visit, questions].map((cell) => (
              <li key={cell.id}>
                <HelpCard lang={lang} cell={cell} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Container className="flex flex-col">
        <nav aria-labelledby="footer-sitemap" className="pb-40 pt-64">
          <h2 id="footer-sitemap" className="sr-only">
            {ui.footerNav}
          </h2>
          <div className="site-footer-grid hidden md:grid">
            {columns.map((stack, i) => (
              <div key={i} className="flex flex-col gap-40">
                {stack.map((column) => (
                  <div key={column.id} className="flex flex-col gap-12">
                    <h3 className="text-caption-medium text-primary">{column.title}</h3>
                    <LinkList lang={lang} column={column} />
                  </div>
                ))}
              </div>
            ))}
          </div>
          <Accordion variant="flush" type="multiple" toggleAll={false} className="md:hidden">
            {columns.flat().map((column) => (
              <AccordionItem key={column.id} value={column.id} headingLevel={3}>
                <AccordionTrigger>{column.title}</AccordionTrigger>
                <AccordionContent>
                  <LinkList lang={lang} column={column} />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </nav>

        <p aria-hidden="true" className="site-wordmark whitespace-nowrap text-site-wordmark">
          {site.shortName}
        </p>

        <div className="site-footer-legal flex flex-col gap-16 py-24">
          <div className="flex flex-wrap items-center justify-between gap-16">
            <Logo lang={lang} label={ui.home} />
            <div className="flex flex-wrap items-center gap-x-24 gap-y-12">
              <nav aria-label={ui.social}>
                <ul className="flex flex-wrap items-center gap-x-16 gap-y-8">
                  {site.social.map((s) => (
                    <li key={s.network}>
                      {/* RSSB-GAP: icon · social network marks (LinkedIn, X, YouTube, Facebook, Instagram) · components/site/shell/site-footer.tsx · the network's name as text · the icon set has no brand marks */}
                      <a
                        href={s.url}
                        className="rounded-sm text-caption-medium text-secondary transition-colors duration-site-quick ease-site hover:text-primary focus-visible:focus-ring focus-visible:focus-ring-inverse"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <LanguageLinks lang={lang} label={ui.languageLabelFooter} />
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-16">
            <div className="flex flex-wrap items-center gap-x-24 gap-y-8">
              <p className="flex items-center gap-8 text-caption-regular text-muted">
                <Flag code="RW" size={16} />
                {site.topBar.official}
              </p>
              <p className="text-caption-regular text-muted">{site.legal.copyright}</p>
              <nav aria-label={ui.legalNav}>
                <ul className="flex flex-wrap items-center gap-x-24 gap-y-8">
                  {site.legal.links.map((l) => (
                    <li key={l.path}>
                      <SiteLink
                        lang={lang}
                        path={l.path}
                        className="rounded-sm text-caption-regular text-secondary transition-colors duration-site-quick ease-site hover:text-primary focus-visible:focus-ring focus-visible:focus-ring-inverse"
                      >
                        {l.title}
                      </SiteLink>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
            <a
              href={`tel:${site.topBar.helpNumber}`}
              className="flex items-center gap-8 rounded-sm text-caption-medium text-secondary transition-colors duration-site-quick ease-site hover:text-primary focus-visible:focus-ring focus-visible:focus-ring-inverse"
            >
              <span>
                {site.topBar.helpLabel} <span className="tabular-nums text-primary">{site.topBar.helpNumber}</span>
              </span>
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
