/**
 * Arrow keys inside an open menu panel: up and down move through the items in reading order, left
 * and right jump to the first item of the previous or next column, Home and End to the ends.
 * Items carry data-menu-item; columns carry data-menu-col. Returns true when it moved focus.
 */
export function moveInMenu(panel: HTMLElement, key: string): boolean {
  const items = Array.from(panel.querySelectorAll<HTMLElement>("[data-menu-item]"));
  if (items.length === 0) return false;
  const current = items.indexOf(document.activeElement as HTMLElement);
  let next = -1;
  if (key === "ArrowDown") next = current < 0 ? 0 : Math.min(items.length - 1, current + 1);
  else if (key === "ArrowUp") next = current < 0 ? items.length - 1 : Math.max(0, current - 1);
  else if (key === "Home") next = 0;
  else if (key === "End") next = items.length - 1;
  else if (key === "ArrowRight" || key === "ArrowLeft") {
    const cols = Array.from(panel.querySelectorAll<HTMLElement>("[data-menu-col]"));
    if (cols.length < 2) return false;
    const col = cols.findIndex((c) => c.contains(document.activeElement));
    const target = cols[(col + (key === "ArrowRight" ? 1 : -1) + cols.length) % cols.length];
    const first = target.querySelector<HTMLElement>("[data-menu-item]");
    if (first) next = items.indexOf(first);
  }
  if (next < 0) return false;
  items[next].focus();
  return true;
}
