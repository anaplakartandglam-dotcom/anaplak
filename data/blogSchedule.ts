/**
 * Day-by-day blog release.
 *
 * A post listed here stays hidden (no page, no card, no sitemap, no internal
 * links, no llms.txt line) until its date. The date is checked when the site is
 * built, so each deploy on or after a post's date releases it.
 * Keep each date equal to the post's createdAt in data/blogData.ts.
 * Preview everything locally with BLOG_PUBLISH_DATE=9999-12-31.
 */
export const BLOG_RELEASE_DATES: Record<string, string> = {
  "cleanup-vs-facial": "2026-12-22",
  "detan-vs-facial-vs-bleach": "2026-12-23",
  "layer-cut-vs-step-cut-vs-butterfly-cut": "2026-12-24",
  "hair-spa-for-hair-fall-and-dandruff": "2026-12-25",
  "root-touch-up-vs-global-colour": "2026-12-26",
}

/** Build date in Chennai time (set in next.config.mjs), as YYYY-MM-DD. */
export const BLOG_PUBLISH_DATE: string =
  process.env.BLOG_PUBLISH_DATE ||
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date())

export function isBlogReleased(slug: string): boolean {
  const date = BLOG_RELEASE_DATES[slug]
  return !date || date <= BLOG_PUBLISH_DATE
}
