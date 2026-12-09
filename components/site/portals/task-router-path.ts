/** A task router line: out of the task's port flat, into the place's bus flat (both ends horizontal). */
export function routerPath(width: number, from: number, to: number) {
  const mid = width / 2;
  return `M0 ${from.toFixed(1)} C${mid.toFixed(1)} ${from.toFixed(1)} ${mid.toFixed(1)} ${to.toFixed(1)} ${width.toFixed(1)} ${to.toFixed(1)}`;
}
