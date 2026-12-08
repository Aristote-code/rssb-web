"use client";

import * as React from "react";
import { CardName } from "@/components/site/blocks/arrow";
import { QuietLink } from "@/components/site/blocks/quiet-button";
import { EmptyNote } from "@/components/site/sections/empty-note";
import { SiteLink } from "@/components/site/site-link";
import type { SearchEntry, SearchGroup } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { groupHits, search } from "@/lib/search";

export type SearchResultsLabels = {
  countOne: string;
  countOther: string;
  emptyTitle: string;
  emptyBody: string;
  startTitle: string;
  startBody: string;
  popularLabel: string;
};

type SearchResultsProps = {
  lang: Lang;
  /** The built-time index of every page, in the reader's language. */
  entries: SearchEntry[];
  groups: { id: SearchGroup; name: string }[];
  labels: SearchResultsLabels;
  popular: { label: string; path: string }[];
  help: { label: string; path: string };
  /** The id of the search field above the results (a GET form to this page): typing in it searches. */
  inputId: string;
};

const readQuery = () => (typeof window === "undefined" ? "" : (new URLSearchParams(window.location.search).get("q") ?? ""));

/**
 * The results for the header, hero and page search (SITEMAP T12): the index of every built page searched
 * on this device as the reader types (no outside service), grouped as Tasks, Schemes, Portals and Pages,
 * each result its title as a link, one line and the section it is in. `?q=` is read on load and kept in
 * the address as the query changes, so a search can be shared and the back button works. With nothing
 * typed it offers popular tasks; with no match, an honest empty state and the help centre.
 */
export function SearchResults({ lang, entries, groups, labels, popular, help, inputId }: SearchResultsProps) {
  const [query, setQuery] = React.useState("");
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    const input = document.getElementById(inputId) as HTMLInputElement | null;
    const initial = readQuery();
    setQuery(initial);
    setReady(true);
    if (!input) return;
    input.value = initial;
    const onInput = () => {
      setQuery(input.value);
      const url = new URL(window.location.href);
      if (input.value) url.searchParams.set("q", input.value);
      else url.searchParams.delete("q");
      window.history.replaceState(null, "", url);
    };
    const onSubmit = (event: Event) => {
      event.preventDefault();
      onInput();
      document.getElementById("search-results-heading")?.focus();
    };
    input.addEventListener("input", onInput);
    input.form?.addEventListener("submit", onSubmit);
    return () => {
      input.removeEventListener("input", onInput);
      input.form?.removeEventListener("submit", onSubmit);
    };
  }, [inputId]);

  const hits = React.useMemo(() => search(entries, query), [entries, query]);
  const grouped = groupHits(
    hits,
    groups.map((g) => g.id),
  );
  const trimmed = query.trim();
  const countText = (hits.length === 1 ? labels.countOne : labels.countOther.replace("{count}", String(hits.length))).replace("{query}", trimmed);

  return (
    <div className="site-results flex flex-col gap-40">
      <h2 id="search-results-heading" tabIndex={-1} aria-live="polite" className="rounded-sm text-site-h2 text-primary focus-visible:focus-ring">
        {!ready ? "" : trimmed ? (hits.length > 0 ? countText : labels.emptyTitle.replace("{query}", trimmed)) : labels.startTitle}
      </h2>

      {ready && trimmed && hits.length === 0 ? (
        <EmptyNote
          lang={lang}
          variant="no-results"
          title={labels.emptyTitle.replace("{query}", trimmed)}
          body={labels.emptyBody}
          action={
            <QuietLink lang={lang} path={help.path}>
              {help.label}
            </QuietLink>
          }
        />
      ) : null}

      {ready && trimmed
        ? grouped.map(({ group, hits: list }) => (
            <section key={group} aria-labelledby={`search-${group}`} className="flex flex-col gap-16">
              <h3 id={`search-${group}`} className="flex items-baseline gap-12 text-highlight-medium text-primary">
                {groups.find((g) => g.id === group)?.name}
                <span className="font-sans text-caption-regular tabular-nums text-secondary">{list.length}</span>
              </h3>
              <ul className="site-tint-grid site-r-card">
                {list.map((hit) => (
                  <li key={hit.path} className="flex">
                    <SiteLink lang={lang} path={hit.path} className="site-tint site-row-cell site-focus-inset group flex w-full flex-col gap-4">
                      <span className="text-content-accent text-primary">
                        <CardName>{hit.title}</CardName>
                      </span>
                      <span className="text-content-regular text-secondary">{hit.description}</span>
                      <span className="text-caption-regular text-secondary">{hit.section}</span>
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </section>
          ))
        : null}

      {ready && !trimmed ? (
        <div className="flex flex-col gap-16">
          <p className="text-content-regular text-secondary">{labels.startBody}</p>
          <p className="text-caption-medium text-secondary">{labels.popularLabel}</p>
          <ul className="flex flex-wrap gap-8">
            {popular.map((p) => (
              <li key={p.path}>
                <SiteLink lang={lang} path={p.path} className="site-chip-quiet text-content-regular">
                  {p.label}
                </SiteLink>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
