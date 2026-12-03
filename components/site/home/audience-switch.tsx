import Image from "next/image";
import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { SectionHeader } from "@/components/site/section-header";
import { SiteLink } from "@/components/site/site-link";
import { Grid } from "@/components/ui/grid";
import { Link } from "@/components/ui/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Audience, Homepage, PortalSignIn, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type AudienceSwitchProps = {
  lang: Lang;
  home: Resolved<Homepage>;
  audiences: Resolved<Audience>[];
  portals: Resolved<PortalSignIn>[];
};

/**
 * Audience switch (Framer About's role box): tabs for individuals, employers and health facilities;
 * each panel is six top tasks in two columns on the left and a photograph on the right, then the
 * audience's hub and its portal.
 */
export function AudienceSwitch({ lang, home, audiences, portals }: AudienceSwitchProps) {
  const copy = home.audiences;
  return (
    <Section tone="light" aria-labelledby="home-audiences">
      <Container className="flex flex-col gap-40">
        <SectionHeader id="home-audiences" heading={copy.heading} />
        <Tabs defaultValue={audiences[0]?.id}>
          <TabsList aria-label={copy.tabsLabel}>
            {audiences.map((a) => (
              <TabsTrigger key={a.id} value={a.id}>
                {a.tabLabel ?? a.name}
              </TabsTrigger>
            ))}
          </TabsList>
          {audiences.map((a) => {
            const portal = portals.find((p) => p.id === a.portalId);
            return (
              <TabsContent key={a.id} value={a.id}>
                <div className="flex flex-col overflow-hidden rounded-xl border border-default lg:flex-row">
                  <div className="flex flex-col justify-between gap-40 p-24 md:p-40 lg:w-1/2">
                    <Grid as="ul" columns={2} gap={32} aria-label={a.name}>
                      {(a.tasks ?? []).map((task) => (
                        <li key={task.path} className="grid">
                          <SiteLink lang={lang} path={task.path} className="group flex flex-col gap-4 rounded-md focus-visible:focus-ring">
                            <span className="text-content-accent text-primary underline-offset-4 transition-colors duration-site-quick ease-site group-hover:text-link group-hover:underline">
                              {task.title}
                            </span>
                            <span className="text-caption-regular text-secondary">{task.description}</span>
                          </SiteLink>
                        </li>
                      ))}
                    </Grid>
                    <div className="flex flex-wrap items-center gap-x-32 gap-y-12 border-t border-default pt-24">
                      <Link asChild variant="standalone" size="md" arrow="forward">
                        <SiteLink lang={lang} path={`/${a.slug}`}>
                          {copy.hubLabel} {a.hubLabel}
                        </SiteLink>
                      </Link>
                      {portal ? (
                        <Link href={portal.url} variant="standalone" size="md" external>
                          {copy.signInLabel} {portal.name}
                        </Link>
                      ) : null}
                    </div>
                  </div>
                  {a.image ? (
                    <div className="relative aspect-video lg:aspect-auto lg:w-1/2">
                      <Image src={a.image.src} alt={a.image.alt} fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
                    </div>
                  ) : null}
                </div>
              </TabsContent>
            );
          })}
        </Tabs>
      </Container>
    </Section>
  );
}
