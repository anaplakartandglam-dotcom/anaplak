"use client"

import { useEffect } from "react"
import { pushEvent } from "@/lib/gtm"

/**
 * Blog bodies are raw HTML, so their links can't use <TrackLink>.
 * This sends the same GTM events for booking, WhatsApp and phone links clicked inside `.blog-article`.
 */
export default function BlogLinkTracker({ slug }: { slug: string }) {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.(".blog-article a[href]")
      if (!(link instanceof HTMLAnchorElement)) return

      const href = link.href
      const kind = href.includes("welns.io")
        ? "booking_click"
        : href.includes("wa.me")
          ? "whatsapp_click"
          : href.startsWith("tel:")
            ? "phone_click"
            : null
      if (!kind) return

      pushEvent(kind, {
        link_url: href,
        link_text: link.textContent?.trim().slice(0, 100),
        link_placement: "blog_inline",
        blog_slug: slug,
        page_path: window.location.pathname,
      })
    }

    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [slug])

  return null
}
