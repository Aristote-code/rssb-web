import type { Audience, HelpTopic, Investment, Leader, NewsItem, Portal, Publication, Scheme, Service, Story } from "@/content/types";

/* Typed and empty until the task named in each TODO fills them from content/topics/**. */

// TODO(T3): the six schemes from topics/schemes/*.md.
export const schemes: Scheme[] = [];

// TODO(T4): Imisanzu, Ishema, Kwivuza, EjoHeza, Phone and USSD from topics/digital/*.md.
export const portals: Portal[] = [];

// TODO(T5): the audience hubs from topics/services/*.md.
export const audiences: Audience[] = [];

// TODO(T5): every P1 service page in sitemap.json, from topics/services/*.md.
export const services: Service[] = [];

// TODO(T6): the public stories from topics/stories.md.
export const stories: Story[] = [];

// TODO(T6): allocation and portfolio companies from topics/investment.md.
export const investment: Investment = { allocation: [], companies: [] };

// TODO(T7): board and senior management from topics/about.md.
export const leadership: Leader[] = [];

// TODO(T7): dated items from topics/news-timeline.md.
export const news: NewsItem[] = [];

// TODO(T7): reports, statements and laws from topics/laws-and-publications.md.
export const publications: Publication[] = [];

// TODO(T7): answers by scheme from topics/faq.md.
export const helpTopics: HelpTopic[] = [];
