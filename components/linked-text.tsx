import Link from "next/link"
import type { ReactNode } from "react"
import { nextLinkMatch, type LinkContext } from "@/lib/internalLinks"

/**
 * Turns the first natural mention of a service or guide in plain text into an
 * internal link. Share one LinkContext across a page so each target is linked
 * once and the page never links to itself.
 */
export function linkifyText(text: string, ctx: LinkContext): ReactNode {
  const nodes: ReactNode[] = []
  let rest = text
  let key = 0
  for (;;) {
    const m = nextLinkMatch(rest, ctx)
    if (!m) break
    if (m.index > 0) nodes.push(rest.slice(0, m.index))
    nodes.push(
      <Link key={key++} href={m.href} className="content-link">
        {m.text}
      </Link>,
    )
    rest = rest.slice(m.index + m.text.length)
  }
  if (!nodes.length) return text
  if (rest) nodes.push(rest)
  return nodes
}
