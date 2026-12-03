import { CheckMark } from "@/components/site/check-mark";
import { ScreenTile } from "@/components/site/media/screen-crop";
import { Reveal } from "@/components/site/reveal";
import { SiteLink } from "@/components/site/site-link";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Link } from "@/components/ui/link";
import type { Portal, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type PortalCardsProps = {
  lang: Lang;
  portals: Resolved<Portal>[];
  labels: { tasks: string; signIn: string; about: string; newTab: string };
};

/**
 * "Which portal is yours?" (SITEMAP T16): a card per portal, two by two from 768. Each leads with a
 * legible crop of its product screen, then who it is for, its name, three things you can do there, the
 * sign-in (another site, so a new tab that says so) and the link to its page.
 */
export function PortalCards({ lang, portals, labels }: PortalCardsProps) {
  if (portals.length === 0) return null;
  return (
    <Reveal as="ul" className="grid gap-24 md:grid-cols-2">
      {portals.map((portal) => {
        const screen = portal.page?.hero.screen ?? portal.screens?.[0];
        const tasksId = `chooser-${portal.id}-tasks`;
        return (
          <li key={portal.id} className="flex">
            <article aria-labelledby={`chooser-${portal.id}`} className="site-card flex w-full flex-col overflow-hidden rounded-xl border border-default bg-surface">
              {screen ? <ScreenTile screen={screen} className="site-shot-card" sizes="1080px" /> : null}
              <div className="flex flex-1 flex-col gap-24 p-24 md:p-32">
                <div className="flex flex-col gap-8">
                  <p className="font-mono text-site-stamp text-muted">{portal.page?.hero.eyebrow ?? portal.audience}</p>
                  <h3 id={`chooser-${portal.id}`} className="font-serif text-site-h3 text-primary">
                    {portal.name} <CheckMark lang={lang} check={portal.check} />
                  </h3>
                </div>
                {portal.tasks && portal.tasks.length > 0 ? (
                  <div className="flex flex-col gap-8">
                    <p id={tasksId} className="sr-only">
                      {labels.tasks}
                    </p>
                    <ul aria-labelledby={tasksId} className="flex flex-col">
                      {portal.tasks.map((task) => (
                        <li key={task} className="flex items-center gap-12 border-t border-default py-12 text-content-regular text-primary">
                          <Icon name="tick-circle" size={20} className="shrink-0 text-icon-brand" />
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                <div className="mt-auto flex flex-wrap items-center gap-x-24 gap-y-12">
                  {portal.url ? (
                    <Button asChild variant="primary" size="md" trailingIcon="export">
                      <a href={portal.url} target="_blank" rel="noopener noreferrer">
                        {labels.signIn} {portal.name}
                        <span className="sr-only"> {labels.newTab}</span>
                      </a>
                    </Button>
                  ) : null}
                  <Link asChild variant="standalone" size="md" arrow="forward">
                    <SiteLink lang={lang} path={`/portals/${portal.slug}`}>
                      {labels.about} {portal.name}
                    </SiteLink>
                  </Link>
                </div>
              </div>
            </article>
          </li>
        );
      })}
    </Reveal>
  );
}
