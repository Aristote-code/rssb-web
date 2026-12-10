import { Arrow, CardName } from "@/components/site/blocks/arrow";
import { ScreenWell } from "@/components/site/blocks/screen-well";
import { CheckMark } from "@/components/site/check-mark";
import { SiteLink } from "@/components/site/site-link";
import type { Portal, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type PortalCardsProps = {
  lang: Lang;
  portals: Resolved<Portal>[];
  /** tasks: names the three tasks for screen readers. signIn: the short "Sign in". signInTo: "Sign in to". */
  labels: { tasks: string; signIn: string; signInTo: string; newTab: string };
};

/**
 * "Which portal is yours?" (rollout B, 8 Dec 2026; the homepage portal card is the model): an ink card
 * per portal, two by two from 768, 8 apart. The whole card is one link to the portal's page: its product
 * screen as a vignette in a lit well, who it is for, the name with its arrow and the three things you do
 * there as plain lines. The one second control, "Sign in →" to the portal itself (another site, so a
 * new tab that says so), sits in the card's foot above the stretched link. No buttons in the card.
 */
export function PortalCards({ lang, portals, labels }: PortalCardsProps) {
  if (portals.length === 0) return null;
  return (
    <ul className="site-portal-grid">
      {portals.map((portal) => {
        const screen = portal.page?.hero.screen ?? portal.screens?.[0];
        const tasksId = `chooser-${portal.id}-tasks`;
        return (
          <li key={portal.id} className="flex">
            <article aria-labelledby={`chooser-${portal.id}`} className="site-ink site-r-card group flex w-full flex-col p-8">
              {screen ? <ScreenWell screen={screen} sizes="(min-width: 768px) 900px, 150vw" /> : null}
              <div className="flex flex-1 flex-col gap-24 px-16 pb-16 pt-24 md:px-24 md:pb-24">
                <div className="flex flex-col gap-8">
                  <p className="text-caption-regular site-on-dark-faint">{portal.page?.hero.eyebrow ?? portal.audience}</p>
                  <h3 id={`chooser-${portal.id}`} className="text-site-h3 site-on-dark">
                    <SiteLink lang={lang} path={`/portals/${portal.slug}`} className="site-stretch">
                      <CardName>{portal.name}</CardName>
                    </SiteLink>{" "}
                    <CheckMark lang={lang} check={portal.check} />
                  </h3>
                </div>
                {portal.tasks && portal.tasks.length > 0 ? (
                  <ul aria-label={labels.tasks} className="flex flex-col gap-8">
                    {portal.tasks.map((task) => (
                      <li key={task} className="text-content-regular site-on-dark-soft">
                        {task}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {portal.url ? (
                  <div className="mt-auto flex pt-8">
                    <a
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${labels.signInTo} ${portal.name} ${labels.newTab}`}
                      className="site-lift group/sign inline-flex items-center rounded-sm text-content-regular site-on-dark focus-visible:focus-ring focus-visible:focus-ring-inverse"
                    >
                      {labels.signIn}
                      <Arrow className="group-hover/sign:opacity-100" />
                    </a>
                  </div>
                ) : null}
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
