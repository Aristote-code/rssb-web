/** The attribute that marks a rendered item needing a check; review mode (?review=1) counts these. */
export const REVIEW_ATTR = "data-review-check";

/**
 * A source that names an internal working note rather than a public source: the content library's own
 * files ("schemes/pension.md › Documents"), the team's Notion, or a reminder to confirm. The public view
 * does not print these; review mode (?review=1) still shows them, so the owner can confirm the fact
 * and name its public source (rollout D, 8 Dec 2026).
 */
export const isInternalSource = (source?: string) => Boolean(source && /\bNotion\b|\.md\b|confirm still current/i.test(source));
