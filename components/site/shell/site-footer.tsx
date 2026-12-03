import { Container } from "@/components/site/container";
import { Logo } from "@/components/site/shell/logo";
import { LanguageLinks } from "@/components/site/shell/language-links";
import { SiteLink } from "@/components/site/site-link";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Icon, type IconName } from "@/components/ui/icon";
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

function HelpCellText({ cell }: { cell: HelpCell }) {
  return (
    <>
      <Icon name={cell.icon as IconName} variant="bulk" size={24} className="text-icon-brand" />
      <div className="flex flex-1 flex-col gap-4">
        <h3 className="text-highlight-medium text-primary">{cell.title}</h3>
        <p className="text-content-regular text-secondary">{cell.body}</p>
      </div>
    </>
  );
}

/**
 * The footer (dark, the indigo gradient): the closing help band, the whole site map in six
 * columns (accordions on phones), the giant serif wordmark and the bottom bar.
 */
export function SiteFooter({ lang, site, ui }: SiteFooterProps) {
  const byId = new Map(site.footer.map((c) => [c.id, c]));
  const columns = LAYOUT.map((ids) => ids.map((id) => byId.get(id)).filter((c): c is Resolved<FooterColumn> => Boolean(c)));
  const [call, visit, questions] = site.helpBand.cells;

  return (
    <footer data-theme="dark" className="bg-page bg-gradient-guide text-primary">
      {/* The closing help band flows into the footer. */}
      <section aria-labelledby="help-band" className="site-section">
        <Container className="flex flex-col items-center gap-40">
          <h2 id="help-band" className="site-measure-wide text-center font-serif text-site-h1 text-primary">
            {site.helpBand.heading}
          </h2>
          {/* The three cells are written out (not mapped) so the on-brand Buttons sit directly in this
              JSX under the gradient footer, where the design-system lint can see their surface. */}
          <ul className="grid w-full overflow-hidden rounded-xl border border-default md:grid-cols-3">
            <li className="flex flex-col gap-16 p-32">
              <HelpCellText cell={call} />
              <div className="flex">
                <Button asChild variant="on-brand" size="md" leadingIcon="call">
                  <a href={call.link.path}>{call.link.label}</a>
                </Button>
              </div>
            </li>
            <li className="flex flex-col gap-16 border-t border-default p-32 md:border-l md:border-t-0">
              <HelpCellText cell={visit} />
              <div className="flex">
                <Button asChild variant="on-brand-ghost" size="md" trailingIcon="arrow-right">
                  <SiteLink lang={lang} path={visit.link.path}>
                    {visit.link.label}
                  </SiteLink>
                </Button>
              </div>
            </li>
            <li className="flex flex-col gap-16 border-t border-default p-32 md:border-l md:border-t-0">
              <HelpCellText cell={questions} />
              <div className="flex">
                <Button asChild variant="on-brand-ghost" size="md" trailingIcon="arrow-right">
                  <SiteLink lang={lang} path={questions.link.path}>
                    {questions.link.label}
                  </SiteLink>
                </Button>
              </div>
            </li>
          </ul>
        </Container>
      </section>

      <Container className="flex flex-col">
        <nav aria-labelledby="footer-sitemap" className="border-t border-default pb-40 pt-64">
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

        <p aria-hidden="true" className="site-wordmark whitespace-nowrap font-serif text-site-wordmark">
          {site.shortName}
        </p>

        <div className="flex flex-col gap-16 border-t border-default py-24">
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
              <Icon name="call" size={16} />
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
