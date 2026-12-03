import { Figure } from "@/components/site/figure";
import { ScreenTile } from "@/components/site/media/screen-crop";
import { SiteLink } from "@/components/site/site-link";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/ui/link";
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
 * "Your portal" on an audience hub (PATTERNS T4 §5): one feature row, the product screen on its tile
 * across seven twelfths, and beside it what the portal does, one stamped figure, and the sign-in.
 */
export function PortalRow({ lang, id, heading, body, screen, figure, signIn, about, newTabLabel }: PortalRowProps) {
  return (
    <div className="flex flex-col gap-40 lg:flex-row lg:items-center lg:gap-64">
      <ScreenTile screen={screen} className="site-shot-tile rounded-xl lg:w-7/12" />
      <div className="flex flex-col gap-32 lg:w-5/12">
        <div className="flex flex-col gap-16">
          <h2 id={`${id}-heading`} className="font-serif text-site-h2 text-primary">
            {heading}
          </h2>
          <p className="text-site-lead text-secondary">{body}</p>
        </div>
        {figure ? <Figure lang={lang} figure={figure} className="border-t border-default pt-24" /> : null}
        <div className="flex flex-wrap items-center gap-x-24 gap-y-12">
          <Button asChild variant="primary" size="lg" trailingIcon="export">
            <a href={signIn.url} target="_blank" rel="noopener noreferrer">
              {signIn.label}
              <span className="sr-only"> {newTabLabel}</span>
            </a>
          </Button>
          <Link asChild variant="standalone" size="md" arrow="forward">
            <SiteLink lang={lang} path={about.path}>
              {about.label}
            </SiteLink>
          </Link>
        </div>
      </div>
    </div>
  );
}
