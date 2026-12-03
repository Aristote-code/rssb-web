import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { Section } from "@/components/site/section";
import { SectionHeader } from "@/components/site/section-header";
import { SiteLink } from "@/components/site/site-link";
import { Link } from "@/components/ui/link";
import type { Homepage, NewsItem, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { newsPath } from "@/lib/news";

/** News: the three most recent dated items, each under a rule: date, headline, one line, source. */
export function News({ lang, home, items, sourceLabel }: { lang: Lang; home: Resolved<Homepage>; items: Resolved<NewsItem>[]; sourceLabel: string }) {
  const copy = home.news;
  return (
    <Section tone="light" aria-labelledby="home-news">
      <Container className="flex flex-col gap-40">
        <SectionHeader
          id="home-news"
          heading={copy.heading}
          action={
            <Link asChild variant="standalone" size="md" arrow="forward">
              <SiteLink lang={lang} path={copy.link.path}>
                {copy.link.label}
              </SiteLink>
            </Link>
          }
        />
        <Reveal as="ul" className="grid gap-40 md:grid-cols-3 md:gap-24">
          {items.slice(0, copy.count).map((item) => (
            <li key={item.id} className="flex flex-col gap-12 border-t border-strong pt-24">
              <p className="font-mono text-site-stamp text-muted">
                <time>{item.date}</time>
              </p>
              <h3 className="text-highlight-medium text-primary">
                <SiteLink
                  lang={lang}
                  path={newsPath(item)}
                  className="rounded-sm underline-offset-4 transition-colors duration-site-quick ease-site hover:text-link hover:underline focus-visible:focus-ring"
                >
                  {item.title}
                </SiteLink>
              </h3>
              <p className="text-content-regular text-secondary">{item.summary}</p>
              <p className="mt-auto font-mono text-site-stamp text-muted">
                {sourceLabel}: {item.source}
              </p>
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
