import { Container } from "@/components/site/container";
import { LanguageLinks } from "@/components/site/shell/language-links";
import { Flag } from "@/components/ui/flag";
import { Icon } from "@/components/ui/icon";
import type { Resolved, SiteSettings } from "@/content/types";
import type { UiDictionary } from "@/content/ui/en";
import type { Lang } from "@/lib/i18n";

type TopBarProps = { lang: Lang; site: Resolved<SiteSettings>; ui: UiDictionary };

/** The government bar, 36 tall, above the nav: who runs the site, the free line, the languages. */
export function TopBar({ lang, site, ui }: TopBarProps) {
  const { topBar } = site;
  return (
    <div data-theme="dark" className="site-topbar site-shell-surface border-b border-default bg-page bg-gradient-guide text-secondary">
      <Container className="flex h-full items-center justify-between gap-16">
        <p className="flex min-w-0 items-center gap-8 text-caption-regular">
          <Flag code="RW" size={16} />
          <span className="hidden md:inline">{topBar.official}</span>
          <span className="md:hidden">{topBar.officialShort}</span>
        </p>
        <div className="flex items-center gap-24">
          <a
            href={`tel:${topBar.helpNumber}`}
            className="hidden items-center gap-8 rounded-sm text-caption-medium text-secondary transition-colors duration-site-quick ease-site hover:text-primary focus-visible:focus-ring focus-visible:focus-ring-inverse md:inline-flex"
          >
            <Icon name="call" size={16} />
            <span>
              {topBar.helpLabel} <span className="tabular-nums text-primary">{topBar.helpNumber}</span>
            </span>
          </a>
          <LanguageLinks lang={lang} label={ui.languageLabel} />
        </div>
      </Container>
    </div>
  );
}
