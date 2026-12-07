import { notFound } from "next/navigation";
import { AudienceSwitch } from "@/components/site/home/audience-switch";
import { Hero } from "@/components/site/home/hero";
import { Investment } from "@/components/site/home/investment";
import { Lifeline } from "@/components/site/home/lifeline";
import { News } from "@/components/site/home/news";
import { Portals } from "@/components/site/home/portals";
import { ProofStrip } from "@/components/site/home/proof-strip";
import { Schemes } from "@/components/site/home/schemes";
import { Stories } from "@/components/site/home/stories";
import { Trust } from "@/components/site/home/trust";
import {
  getAudiences,
  getCeoMessage,
  getFigures,
  getHomepage,
  getInvestment,
  getLifeMoments,
  getNews,
  getPortals,
  getSchemeGroups,
  getSchemes,
  getSiteSettings,
  getStories,
} from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import { isLang } from "@/lib/i18n";

/**
 * The homepage (SITEMAP T1, PATTERNS §4 T1): hero, proof strip, audience switch, schemes,
 * lifeline, portals, stories, investment, trust, news. The help band closes the page at the top of
 * the footer. Every word and fact comes from the content layer.
 */
export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const ui = getDictionary(lang);
  const [home, site, figures, audiences, schemes, groups, moments, portals, stories, investment, ceo, news] = await Promise.all([
    getHomepage(lang),
    getSiteSettings(lang),
    getFigures(lang),
    getAudiences(lang),
    getSchemes(lang),
    getSchemeGroups(lang),
    getLifeMoments(lang),
    getPortals(lang),
    getStories(lang),
    getInvestment(lang),
    getCeoMessage(lang),
    getNews(lang),
  ]);
  const pick = (ids: string[]) => ids.map((id) => figures.find((f) => f.id === id)).filter((f): f is (typeof figures)[number] => Boolean(f));
  const companies = home.investment.companyIds
    .map((id) => investment.companies.find((c) => c.id === id))
    .filter((c): c is (typeof investment.companies)[number] => Boolean(c));

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <Hero lang={lang} home={home} figures={figures} />
      <ProofStrip lang={lang} heading={home.proof.heading} figures={pick(home.proofFigureIds)} />
      <AudienceSwitch lang={lang} home={home} audiences={audiences} portals={site.portalSignIn} />
      <Schemes lang={lang} home={home} schemes={schemes} groups={groups} />
      <Lifeline lang={lang} home={home} moments={moments} />
      <Portals lang={lang} home={home} portals={portals} figures={figures} />
      <Stories lang={lang} home={home} stories={stories} figures={figures} />
      <Investment lang={lang} home={home} figures={pick([home.investment.mainFigureId, ...home.investment.figureIds])} companies={companies} />
      <Trust lang={lang} home={home} ceo={ceo} audit={pick([home.trust.auditFigureId])[0]} />
      <News lang={lang} home={home} items={news.filter((n) => !n.upcoming)} sourceLabel={ui.sourceLabel} />
    </main>
  );
}
