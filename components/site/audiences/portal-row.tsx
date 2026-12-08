import { Arrow, CardName } from "@/components/site/blocks/arrow";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { ScreenWell } from "@/components/site/blocks/screen-well";
import { SiteLink } from "@/components/site/site-link";
import type { Figure as FigureData, ProductScreen, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type PortalRowProps = {
  lang: Lang;
  /** The portal's id, for the section's anchor. */
  id: string;
  heading: string;
  body: string;
  screen: Resolved<ProductScreen>;
  figure?: Resolved<FigureData>;
  /** label: read by screen readers ("Sign in to Imisanzu"); short: shown ("Sign in"). */
  signIn: { label: string; short: string; url: string };
  about: { label: string; path: string };
  newTabLabel: string;
};

/**
 * "Your portal" on an audience hub (PATTERNS T4 §5; 8 Dec 2026): one ink card, the product screen as
 * a vignette in a lit well across seven twelfths, and beside it on the ink what the portal does and one
 * stamped figure. Rollout B: the whole card is the link to the portal's page (the heading carries it,
 * with its arrow); "Sign in →" to the portal itself sits in the foot above it. No buttons in the card.
 */
export function PortalRow({ lang, id, heading, body, screen, figure, signIn, about, newTabLabel }: PortalRowProps) {
  return (
    <div className="site-ink site-r-card group grid gap-24 p-8 lg:grid-cols-12 lg:items-center lg:gap-0">
      <ScreenWell screen={screen} className="lg:col-span-7" />
      <div className="flex flex-col gap-32 px-16 pb-24 md:px-32 lg:col-span-5 lg:p-48">
        <div className="flex flex-col gap-16">
          <h2 id={`${id}-heading`} className="text-site-h2 site-on-dark">
            <SiteLink lang={lang} path={about.path} className="site-stretch">
              <CardName>{heading}</CardName>
            </SiteLink>
          </h2>
          <p className="text-site-lead site-on-dark-soft">{body}</p>
        </div>
        {figure ? (
          <div className="flex flex-col gap-8">
            <p className="site-card-value site-on-dark">{figure.value}</p>
            <p className="text-content-regular site-on-dark-soft">{figure.label}</p>
            <QuietStamp lang={lang} asAt={figure.asAt} source={figure.source} sourceLong={figure.sourceLong} check={figure.check} />
          </div>
        ) : null}
        <div className="flex">
          <a
            href={signIn.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${signIn.label} ${newTabLabel}`}
            className="site-lift group/sign inline-flex items-center rounded-sm text-content-regular site-on-dark focus-visible:focus-ring focus-visible:focus-ring-inverse"
          >
            {signIn.short}
            <Arrow className="group-hover/sign:opacity-100" />
          </a>
        </div>
      </div>
    </div>
  );
}
