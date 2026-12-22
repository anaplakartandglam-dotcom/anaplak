/**
 * Contextual internal links.
 *
 * One curated list of phrases mapped to the page that best answers them. Blog
 * HTML (linkifyHtml) and plain-text service copy (components/linked-text.tsx)
 * both link the first natural mention of a phrase, once per target per page,
 * and never link a page to itself. Longer, more specific phrases are listed
 * first so "keratin aftercare" wins over "keratin".
 */

import { isBlogReleased } from "@/data/blogSchedule"

export interface InternalLinkRule {
  pattern: RegExp
  href: string
}

const rule = (phrases: string[], href: string): InternalLinkRule => ({
  pattern: new RegExp(`\\b(?:${phrases.join("|")})\\b`, "i"),
  href,
})

const ALL_RULES: InternalLinkRule[] = [
  // Blog guides (specific phrases first)
  rule(["bridal makeup trials?", "makeup trials?"], "/blogs/bridal-makeup-trial-guide"),
  rule(["HD vs airbrush", "airbrush makeup"], "/blogs/hd-vs-airbrush-bridal-makeup"),
  rule(["keratin aftercare", "aftercare after keratin"], "/blogs/keratin-aftercare-first-72-hours"),
  rule(["partial keratin", "full-head keratin", "full head keratin"], "/blogs/partial-vs-full-keratin"),
  rule(["smoothening"], "/blogs/keratin-vs-smoothening"),
  rule(["curling tongs?"], "/blogs/perm-vs-curling-tong"),
  rule(["HD makeup", "HD bridal makeup"], "/blogs/hd-vs-airbrush-bridal-makeup"),
  rule(["bridal skincare"], "/blogs/bridal-skincare-routine-3-months-plan"),
  rule(["anti-ageing routines?", "anti-aging routines?"], "/blogs/anti-aging-skincare-routine"),
  rule(["skincare routines?", "home skincare"], "/blogs/skincare-routine-facial-treatments"),
  rule(["oily skin"], "/blogs/bridal-makeup-oily-skin-chennai"),
  rule(["dusky skin", "deeper skin tones?"], "/blogs/bridal-makeup-dusky-skin-tones"),
  rule(["damaged hair"], "/blogs/best-hair-treatments-for-damaged-hair"),
  rule(["monsoon"], "/blogs/monsoon-hair-care-tips"),
  rule(["clean-?ups?"], "/blogs/cleanup-vs-facial"),
  rule(["de-?tan"], "/blogs/detan-vs-facial-vs-bleach"),
  rule(["butterfly cuts?", "step cuts?", "layer cuts?"], "/blogs/layer-cut-vs-step-cut-vs-butterfly-cut"),
  rule(["hair fall"], "/blogs/hair-spa-for-hair-fall-and-dandruff"),
  rule(["saree draping course"], "/academy/saree-draping-course-chennai"),
  rule(["makeup course", "makeup masterclass"], "/academy/makeup-course-chennai"),
  rule(["nail art course"], "/academy/nail-art-course-chennai"),

  // Service pages
  rule(["keratin treatments?", "keratin"], "/services/hair-treatment-chennai/keratin-treatment"),
  rule(["hair perming", "perming", "perms?"], "/services/hair-treatment-chennai/hair-perming"),
  rule(["hair botox"], "/services/hair-botox-treatment-chennai"),
  rule(["hair spas?"], "/services/hair-spa-chennai"),
  rule(["global hair colou?r", "global colou?r"], "/services/hair-coloring-chennai/global-hair-colour"),
  rule(["root touch-ups?", "root touch ups?"], "/services/hair-coloring-chennai/root-touch-up"),
  rule(["hair highlights"], "/services/hair-coloring-chennai/hair-highlights"),
  rule(["hair colou?ring", "hair colou?r"], "/services/hair-coloring-chennai"),
  rule(["men's haircuts?", "men's cuts?"], "/services/hair-styling-chennai/mens-haircut"),
  rule(["women's haircuts?"], "/services/hair-styling-chennai/womens-haircut"),
  rule(["blow-dry", "blow dry", "blowouts?"], "/services/hair-styling-chennai/blow-dry"),
  rule(["hair styling", "bridal hairstyles?"], "/services/hair-styling-chennai"),
  rule(["hair extensions?"], "/services/hair-extension-chennai"),
  rule(["bridal makeup", "bridal looks?", "bridesmaids?"], "/services/bridal-makeup-chennai"),
  rule(["engagement makeup"], "/services/engagement-makeup-chennai"),
  rule(["party makeup", "reception makeup"], "/services/party-makeup-chennai"),
  rule(["editorial makeup", "photoshoot makeup"], "/services/fashion-editorial-makeup-chennai"),
  rule(["anti-ageing", "anti-aging"], "/services/anti-aging-treatments-chennai"),
  rule(["facial treatments?", "facials"], "/services/facial-treatments-chennai"),
  rule(["manicures?", "pedicures?", "gel polish"], "/services/manicure-pedicure-chennai"),
  rule(["threading", "waxing", "eyebrow shaping"], "/services/threading-waxing-chennai"),
  rule(["nail art", "nail extensions?"], "/services/nail-art-extension-chennai"),
  rule(["salon menu", "price list", "full menu"], "/menu"),
]

/** Rules for live pages only: a scheduled blog gets no links until it is released. */
export const INTERNAL_LINK_RULES: InternalLinkRule[] = ALL_RULES.filter(
  (r) => !r.href.startsWith("/blogs/") || isBlogReleased(r.href.slice("/blogs/".length)),
)

export interface LinkContext {
  /** Path of the page being rendered, never linked to itself. */
  currentPath: string
  /** Targets already linked on this page. */
  used: Set<string>
  /** Most new links this page may get. */
  max: number
  count: number
}

export function createLinkContext(currentPath: string, max = 5, alreadyLinked: string[] = []): LinkContext {
  const used = new Set<string>(alreadyLinked.map(normalise))
  used.add(normalise(currentPath))
  return { currentPath, used, max, count: 0 }
}

function normalise(href: string): string {
  return href.split("#")[0].replace(/\/$/, "") || "/"
}

export interface LinkMatch {
  index: number
  text: string
  href: string
}

/** Earliest unused phrase in `text`, or null. Claims the target in ctx. */
export function nextLinkMatch(text: string, ctx: LinkContext): LinkMatch | null {
  if (ctx.count >= ctx.max) return null
  let best: LinkMatch | null = null
  for (const r of INTERNAL_LINK_RULES) {
    if (ctx.used.has(r.href)) continue
    const m = r.pattern.exec(text)
    if (m && (best === null || m.index < best.index)) {
      best = { index: m.index, text: m[0], href: r.href }
    }
  }
  if (best) {
    ctx.used.add(best.href)
    ctx.count += 1
  }
  return best
}

const LINK_CLASS = "content-link"

function linkifyTextSegment(text: string, ctx: LinkContext): string {
  let out = ""
  let rest = text
  for (;;) {
    const m = nextLinkMatch(rest, ctx)
    if (!m) break
    out += `${rest.slice(0, m.index)}<a href="${m.href}" class="${LINK_CLASS}">${m.text}</a>`
    rest = rest.slice(m.index + m.text.length)
  }
  return out + rest
}

/**
 * Adds contextual internal links to article HTML. Only text inside <p> and <li>
 * is touched; headings, existing links, bold lead-ins, CTA blocks and source
 * boxes are left alone. Targets the article already links are skipped.
 */
export function linkifyHtml(html: string, currentPath: string, max = 5): string {
  const existing = [...html.matchAll(/<a\b[^>]*href="(\/[^"]*)"/gi)].map((m) => m[1])
  const ctx = createLinkContext(currentPath, max, existing)

  const parts = html.split(/(<[^>]+>)/)
  let block = 0
  let skip = 0
  const skipStack: boolean[] = []

  return parts
    .map((part) => {
      if (part.startsWith("<")) {
        const tag = part.match(/^<\/?\s*([a-z0-9]+)/i)?.[1]?.toLowerCase()
        const closing = part.startsWith("</")
        if (!tag) return part
        if (tag === "p" || tag === "li") block += closing ? -1 : 1
        if (["a", "h1", "h2", "h3", "h4", "strong", "b", "aside", "button"].includes(tag)) {
          skip += closing ? -1 : 1
        }
        if (tag === "div") {
          if (closing) {
            if (skipStack.pop()) skip -= 1
          } else {
            const isCta = /class="[^"]*(cta|blog-source)/i.test(part)
            skipStack.push(isCta)
            if (isCta) skip += 1
          }
        }
        return part
      }
      if (block > 0 && skip === 0 && part.trim()) return linkifyTextSegment(part, ctx)
      return part
    })
    .join("")
}
