export const publicPages = [
  { to: "/", key: "home" },
  { to: "/menu", key: "menu" },
  { to: "/timings", key: "timings" },
  { to: "/location", key: "location" },
  { to: "/contact", key: "contact" },
  { to: "/future-services", key: "future" },
  { to: "/reviews", key: "reviews" },
  { to: "/about", key: "about" },
] as const;
export function adjacentPage(path: string, direction: number) {
  const index = publicPages.findIndex((page) => page.to === path);
  if (index < 0) return undefined;
  return publicPages[index + (direction > 0 ? 1 : -1)]?.to;
}
export function canTurnPage(direction: number, top: number, height: number, viewport: number) {
  return direction > 0 ? top + viewport >= height - 3 : top <= 3;
}
