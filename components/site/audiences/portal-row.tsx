import { QuietLink } from "@/components/site/blocks/quiet-button";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { ScreenWell } from "@/components/site/blocks/screen-well";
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
  signIn: { label: string; url: string };
  about: { label: string; path: string };
  newTabLabel: string;
};

/**
 * "Your portal" on an audience hub (PATTERNS T4 §5; 8 Dec 2026): one ink card, the product screen as
 * a vignette in a lit well across seven twelfths, and beside it on the ink what the portal does, one
 * stamped figure, the white sign-in button and one quiet button to the portal's page.
 */
export function PortalRow({ lang, id, heading, body, screen, figure, signIn, about, newTabLabel }: PortalRowProps) {
  return (
    <div className="site-ink site-r-card grid gap-24 p-8 lg:grid-cols-12 lg:items-center lg:gap-0">
      <ScreenWell screen={screen} className="lg:col-span-7" />
      <div className="flex flex-col gap-32 px-16 pb-24 md:px-32 lg:col-span-5 lg:p-48">
        <div className="flex flex-col gap-16">
          <h2 id={`${id}-heading`} className="text-site-h2 site-on-dark">
            {heading}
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
        <div className="flex flex-wrap items-center gap-8">
          <a href={signIn.url} target="_blank" rel="noopener noreferrer" className="site-solid-button text-content-regular focus-visible:focus-ring focus-visible:focus-ring-inverse">
            {signIn.label}
            <span className="sr-only"> {newTabLabel}</span>
            <svg aria-hidden="true" viewBox="0 0 20 20" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 4H4.5A.5.5 0 0 0 4 4.5v11a.5.5 0 0 0 .5.5h11a.5.5 0 0 0 .5-.5V12M11 4h5v5M16 4l-7 7" />
            </svg>
          </a>
          <QuietLink lang={lang} path={about.path} className="site-button-lg">
            {about.label}
          </QuietLink>
        </div>
      </div>
    </div>
  );
}
