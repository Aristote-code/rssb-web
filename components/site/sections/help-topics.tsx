"use client";

import * as React from "react";

export type HelpTopic = {
  id: string;
  name: string;
  /** One line: the group's first question. */
  line: string;
  /** "4 questions". */
  count: string;
  /** The group's questions, rendered on the server: its heading row (name and quiet button) and the answers. */
  panel: React.ReactNode;
};

type HelpTopicsProps = {
  /** Names the set of category cells: "Choose a topic". */
  label: string;
  topics: HelpTopic[];
};

/**
 * The help centre's categories (Framer's S55 help category cells, 8 Dec 2026): tint cells in one clipped
 * radius-24 object, three a row from 1024; each its name at 18–20, one line and "N questions" at the
 * foot. Each cell is a link to its group's questions; once scripts run it shows that group alone under
 * the cells (the chosen cell in ink) instead of jumping. Without scripts every group stays visible,
 * stacked, and the cells are plain in-page links.
 */
export function HelpTopics({ label, topics }: HelpTopicsProps) {
  const [ready, setReady] = React.useState(false);
  const [selected, setSelected] = React.useState(topics[0]?.id ?? "");

  React.useEffect(() => {
    const fromHash = window.location.hash.replace(/^#asked-/, "");
    if (topics.some((t) => t.id === fromHash)) setSelected(fromHash);
    setReady(true);
  }, [topics]);

  const choose = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    setSelected(id);
    window.history.replaceState(null, "", `#asked-${id}`);
    // On a phone the questions sit below every cell: bring them into view.
    const panel = document.getElementById(`asked-${id}`);
    requestAnimationFrame(() => {
      const top = panel?.getBoundingClientRect().top ?? 0;
      if (panel && top > window.innerHeight * 0.75) {
        panel.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      }
    });
  };

  return (
    <div className="flex flex-col gap-64">
      <nav aria-label={label}>
        <ul className="site-tint-grid site-r-card site-help-topics">
          {topics.map((topic) => (
            <li key={topic.id} className="flex">
              <a
                href={`#asked-${topic.id}`}
                aria-current={ready && selected === topic.id ? "true" : undefined}
                onClick={(event) => choose(event, topic.id)}
                className="site-tint site-cell site-help-topic site-focus-inset group flex w-full flex-col justify-between gap-24"
              >
                <span className="flex flex-col gap-8">
                  <span className="site-title-md text-primary">{topic.name}</span>
                  <span className="site-clamp-2 text-content-regular text-secondary">{topic.line}</span>
                </span>
                <span className="text-caption-regular text-secondary">{topic.count}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="flex flex-col gap-64">
        {topics.map((topic) => (
          <div key={topic.id} hidden={ready && selected !== topic.id}>
            {topic.panel}
          </div>
        ))}
      </div>
    </div>
  );
}
