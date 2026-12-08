import { CheckMark } from "@/components/site/check-mark";
import { QuietLink } from "@/components/site/blocks/quiet-button";
import { ScreenWell } from "@/components/site/blocks/screen-well";
import type { Portal, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type PortalCardsProps = {
  lang: Lang;
  portals: Resolved<Portal>[];
  labels: { tasks: string; signIn: string; about: string; newTab: string };
};

/**
 * "Which portal is yours?" (SITEMAP T16; 8 Dec 2026): an ink card per portal, two by two from 768, 8
 * apart. Each leads with its product screen as a vignette in a lit well, then who it is for, its name, three things you can do there, the
 * sign-in (another site, so a new tab that says so) and the link to its page.
 */
export function PortalCards({ lang, portals, labels }: PortalCardsProps) {
  if (portals.length === 0) return null;
  return (
    <ul className="grid gap-8 md:grid-cols-2">
      {portals.map((portal) => {
        const screen = portal.page?.hero.screen ?? portal.screens?.[0];
        const tasksId = `chooser-${portal.id}-tasks`;
        return (
          <li key={portal.id} className="flex">
            <article aria-labelledby={`chooser-${portal.id}`} className="site-ink site-r-card flex w-full flex-col p-8">
              {screen ? <ScreenWell screen={screen} sizes="(min-width: 768px) 900px, 150vw" /> : null}
              <div className="flex flex-1 flex-col gap-24 p-16 md:p-24">
                <div className="flex flex-col gap-8">
                  <p className="text-caption-regular site-on-dark-faint">{portal.page?.hero.eyebrow ?? portal.audience}</p>
                  <h3 id={`chooser-${portal.id}`} className="text-site-h3 site-on-dark">
                    {portal.name} <CheckMark lang={lang} check={portal.check} />
                  </h3>
                </div>
                {portal.tasks && portal.tasks.length > 0 ? (
                  <div className="flex flex-col gap-8">
                    <p id={tasksId} className="sr-only">
                      {labels.tasks}
                    </p>
                    <ul aria-labelledby={tasksId} className="flex flex-col gap-8">
                      {portal.tasks.map((task) => (
                        <li key={task} className="text-content-regular site-on-dark-soft">
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                <div className="mt-auto flex flex-wrap items-center gap-8">
                  {portal.url ? (
                    <a href={portal.url} target="_blank" rel="noopener noreferrer" className="site-solid-button text-content-regular focus-visible:focus-ring focus-visible:focus-ring-inverse">
                      {labels.signIn} {portal.name}
                      <span className="sr-only"> {labels.newTab}</span>
                      <svg aria-hidden="true" viewBox="0 0 20 20" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M8 4H4.5A.5.5 0 0 0 4 4.5v11a.5.5 0 0 0 .5.5h11a.5.5 0 0 0 .5-.5V12M11 4h5v5M16 4l-7 7" />
                      </svg>
                    </a>
                  ) : null}
                  <QuietLink lang={lang} path={`/portals/${portal.slug}`} className="site-button-lg">
                    {labels.about} {portal.name}
                  </QuietLink>
                </div>
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
