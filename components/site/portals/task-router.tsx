import type * as React from "react";
import { CardName } from "@/components/site/blocks/arrow";
import { CheckMark } from "@/components/site/check-mark";
import { RouterFit } from "@/components/site/portals/router-fit";
import { routerPath } from "@/components/site/portals/task-router-path";
import { SiteLink } from "@/components/site/site-link";
import type { Lang } from "@/lib/i18n";

export type RouterPlace = { id: string; name: string; line: string; path: string };
export type RouterTask = { id: string; label: string; path: string; to: string[]; also?: string; check?: boolean; ref?: string };

type TaskRouterProps = {
  lang: Lang;
  /** Names the drawing's gradient (one router per page). */
  id: string;
  label: string;
  places: RouterPlace[];
  tasks: RouterTask[];
  doneIn: string;
  open: string;
};

/* The drawing's geometry before the script measures it (1440, no label wrapping): a task row 48 tall,
   16 between groups; the five places share the list's height, 2 apart; the lines land on a short bus
   at each place, 10 apart, in the order their tasks are listed, so no two lines cross. */
const ROW = 48;
const GROUP_GAP = 16;
const PLACE_GAP = 2;
const SLOT = 10;
const WIDTH = 264;

/**
 * The task router (9 Dec 2026, plan-B.md › Portals overview): what you need to do at the left, the five
 * places it is done at the right, and between them a glowing line from each task to its place (two for
 * a task done in two places). The tasks are sorted by place and a task with two places sits on the
 * border between them, so each bundle fans into its own place without crossing another. Hovering or
 * focusing a task or a place lights its lines and dims the rest (CSS). As it enters the lines draw,
 * one place's bundle at a time, and each place's bus lights as its bundle arrives.
 * Below 1024 each place comes first with its tasks under it on a comb; a task with two places is listed
 * once, with "Also in …". The tasks are one list of links, each naming its place for screen readers;
 * the drawing is decorative. Drawn and still without scripts and under reduced motion.
 */
export function TaskRouter({ lang, id, label, places, tasks, doneIn, open }: TaskRouterProps) {
  const placeIndex = (placeId: string) => places.findIndex((p) => p.id === placeId);
  const nameOf = (placeId: string) => places.find((p) => p.id === placeId)?.name ?? placeId;

  // Groups: a task belongs to its first place; a new group starts when that changes.
  let group = 0;
  const rows = tasks.map((task, i) => {
    if (i > 0 && task.to[0] !== tasks[i - 1].to[0]) group += 1;
    return { task, i, group, first: i === 0 || task.to[0] !== tasks[i - 1].to[0] };
  });
  const height = tasks.length * ROW + group * GROUP_GAP;
  const placeHeight = (height - PLACE_GAP * (places.length - 1)) / places.length;
  const taskY = (i: number, g: number) => ROW / 2 + i * ROW + g * GROUP_GAP;
  const placeY = (p: number) => p * (placeHeight + PLACE_GAP) + placeHeight / 2;

  // Every line, in list order; each place numbers its incoming lines in that order (its bus slots).
  const lines = rows.flatMap(({ task, i, group: g }) => task.to.map((to) => ({ key: `${task.id}-${to}`, t: i, g, to, p: placeIndex(to) })));
  const slots = new Map<string, number>();
  const counts = new Map<string, number>();
  for (const line of lines) counts.set(line.to, (counts.get(line.to) ?? 0) + 1);
  const drawn = lines.map((line) => {
    const k = slots.get(line.to) ?? 0;
    slots.set(line.to, k + 1);
    const n = counts.get(line.to) ?? 1;
    const end = placeY(line.p) + (k - (n - 1) / 2) * SLOT;
    return { ...line, k, n, d: routerPath(WIDTH, taskY(line.t, line.g), end) };
  });
  const buses = places.map((place, p) => {
    const n = counts.get(place.id) ?? 1;
    const half = ((n - 1) / 2) * SLOT + 5;
    return { id: place.id, p, n, d: `M${WIDTH} ${(placeY(p) - half).toFixed(1)} V${(placeY(p) + half).toFixed(1)}` };
  });

  // The highlight, in CSS: a hovered or focused task lights its lines and its places; a place, its lines.
  const scope = `#${id}`;
  const lit = "stroke-width:2.5;opacity:1";
  const rules = [
    ...tasks.map((task, i) => {
      const on = `${scope}:has([data-task="t${i}"]:is(:hover,:focus-visible))`;
      return `${on} .site-router-line[data-task="t${i}"]{${lit}}${task.to.map((to) => `${on} .site-router-place[data-place="${to}"]{background-color:var(--rssb-bg-muted-hover)}${on} .site-router-bus[data-bus="${to}"]{opacity:1}`).join("")}`;
    }),
    ...places.map((place) => {
      const on = `${scope}:has(.site-router-place[data-place="${place.id}"]:is(:hover,:focus-visible))`;
      return `${on} .site-router-line[data-to="${place.id}"]{${lit}}${on} .site-router-bus[data-bus="${place.id}"]{opacity:1}`;
    }),
  ].join("");

  const named = (task: RouterTask) => ` · ${doneIn} ${task.to.map(nameOf).join(", ")}`;

  return (
    <div id={id} data-story-reveal className="site-router site-tint">
      <style>{rules}</style>
      {/* From 1024: the tasks, the lines, the places. */}
      <div className="site-router-wide" data-router-wide>
        <ul aria-label={label} className="site-router-tasks">
          {rows.map(({ task, i, first }) => (
            <li key={task.id} className="site-router-task-item" data-first={first && i > 0 ? "" : undefined}>
              <SiteLink lang={lang} path={task.path} data-task={`t${i}`} className="site-router-task site-focus-inset">
                <span>
                  {task.label} <CheckMark lang={lang} check={task.check} refId={task.ref} />
                </span>
                <span className="sr-only">{named(task)}</span>
                <span className="site-router-port" data-port-task aria-hidden="true" />
              </SiteLink>
            </li>
          ))}
        </ul>
        <div className="site-router-lines-cell">
        <svg className="site-router-lines" aria-hidden="true" focusable="false" viewBox={`0 0 ${WIDTH} ${height}`} preserveAspectRatio="none" data-router-svg>
          <defs>
            <linearGradient id={`${id}-line`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={WIDTH} y2="0" data-router-gradient>
              <stop offset="0" style={{ stopColor: "var(--site-story-indigo)" }} />
              <stop offset="0.6" style={{ stopColor: "var(--site-story-violet-ink)" }} />
              <stop offset="1" style={{ stopColor: "var(--site-story-violet)" }} />
            </linearGradient>
          </defs>
          {drawn.map((line) => (
            <path
              key={line.key}
              d={line.d}
              pathLength={1}
              className="site-router-line"
              data-task={`t${line.t}`}
              data-to={line.to}
              data-slot={line.k}
              data-slots={line.n}
              stroke={`url(#${id}-line)`}
              style={{ "--b": line.p } as React.CSSProperties}
            />
          ))}
          {buses.map((bus) => (
            <path key={bus.id} d={bus.d} className="site-router-bus" data-bus={bus.id} data-slots={bus.n} style={{ "--b": bus.p } as React.CSSProperties} />
          ))}
        </svg>
        </div>
        <ul className="site-router-places" aria-label={label}>
          {places.map((place) => (
            <li key={place.id} className="flex">
              <SiteLink lang={lang} path={place.path} data-place={place.id} className="site-router-place group site-focus-inset" data-port-place>
                <span className="site-title-sm text-primary">{place.name}</span>
                <span className="text-content-regular text-secondary">{place.line}</span>
                <span className="text-content-regular text-primary">
                  <CardName>{open}</CardName>
                </span>
              </SiteLink>
            </li>
          ))}
        </ul>
        <RouterFit slot={SLOT} />
      </div>
      {/* Below 1024: each place, then its tasks on a comb. */}
      <ol className="site-router-narrow" aria-label={label}>
        {places.map((place) => {
          const own = tasks.filter((task) => task.to[0] === place.id);
          return (
            <li key={place.id} className="site-router-group">
              <SiteLink lang={lang} path={place.path} className="site-router-place site-router-place-narrow group site-focus-inset">
                <span className="site-title-sm text-primary">{place.name}</span>
                <span className="text-content-regular text-secondary">{place.line}</span>
                <span className="text-content-regular text-primary">
                  <CardName>{open}</CardName>
                </span>
              </SiteLink>
              {own.length > 0 ? (
                <ul className="site-router-comb">
                  {own.map((task) => (
                    <li key={task.id}>
                      <SiteLink lang={lang} path={task.path} className="site-router-comb-task site-focus-inset">
                        <span className="text-content-regular text-primary">
                          {task.label} <CheckMark lang={lang} check={task.check} refId={task.ref} />
                        </span>
                        {task.also ? <span className="text-caption-regular text-secondary">{task.also}</span> : null}
                      </SiteLink>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
