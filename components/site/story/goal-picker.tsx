"use client";

import * as React from "react";

export type Goal = { id: string; tab: string; panel: React.ReactNode };

/**
 * A goal picker (Framer S31 role explorer, 9 Dec 2026): one ruled object, the goals as tabs down its
 * left from 1024, the chosen goal's panel at its right; below 1024 the tabs are one row above the
 * panel that scrolls sideways when it must, and the panel always shows in full. The tabs are buttons
 * (WAI-ARIA tabs, activated as they take focus): the arrow keys move between them, Home and End go to
 * the ends. From 1024 the panels share one grid cell, so the object keeps the height of the tallest
 * and choosing a goal never moves the page; the new panel fades in. Without scripts every panel
 * shows, one under the other with its own title, and the tabs are not drawn.
 */
export function GoalPicker({ id, goals, label }: { id: string; goals: Goal[]; label: string }) {
  const [live, setLive] = React.useState(false);
  const [active, setActive] = React.useState(0);
  const tabs = React.useRef<(HTMLButtonElement | null)[]>([]);
  React.useEffect(() => setLive(true), []);

  const choose = (index: number, focus: boolean) => {
    const next = (index + goals.length) % goals.length;
    setActive(next);
    // Below 1024 the tabs are one row that may scroll: bring the chosen one into it.
    tabs.current[next]?.scrollIntoView({ block: "nearest", inline: "nearest" });
    if (focus) tabs.current[next]?.focus();
  };
  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowDown: index + 1,
      ArrowLeft: index - 1,
      ArrowUp: index - 1,
      Home: 0,
      End: goals.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    choose(keys[event.key], true);
  };

  const tabId = (goal: Goal) => `${id}-tab-${goal.id}`;
  const panelId = (goal: Goal) => `${id}-panel-${goal.id}`;
  if (goals.length === 0) return null;
  return (
    <div className="site-goals site-r-card" data-live={live ? "" : undefined}>
      <div role="tablist" aria-label={label} className="site-goals-tabs">
        {goals.map((goal, i) => (
          <button
            key={goal.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={tabId(goal)}
            aria-selected={i === active}
            aria-controls={panelId(goal)}
            tabIndex={i === active ? 0 : -1}
            className="site-goals-tab site-title-sm"
            onClick={() => choose(i, false)}
            onKeyDown={(event) => onKeyDown(event, i)}
          >
            {goal.tab}
          </button>
        ))}
      </div>
      <div className="site-goals-panels">
        {goals.map((goal, i) => (
          <div
            key={goal.id}
            role={live ? "tabpanel" : undefined}
            id={panelId(goal)}
            aria-labelledby={live ? tabId(goal) : undefined}
            tabIndex={live && i === active ? 0 : undefined}
            inert={live && i !== active ? true : undefined}
            data-active={!live || i === active ? "" : undefined}
            className="site-goals-panel"
          >
            {/* The goal's name, shown only while the tabs are not drawn (no scripts). */}
            <h3 className="site-goals-panel-title site-title-lg text-primary">{goal.tab}</h3>
            {goal.panel}
          </div>
        ))}
      </div>
    </div>
  );
}
