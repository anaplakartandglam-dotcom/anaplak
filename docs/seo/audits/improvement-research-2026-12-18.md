# Improvement research — 2026-12-18

Scope: site, UI, SEO, content, pages, planning. Evidence comes from a local production build crawl of the 62 sitemap URLs (Playwright), mobile lab timings (390 px, 4× CPU, ~1.6 Mbps, local server), the repo's Google India autocomplete export (`docs/seo/research/google-autocomplete-india-2026-12-07.json`), `app/menu/page.tsx`, the tracker, earlier audits and three web searches. Prices below are from the menu only.

## P0 — do first

| # | Finding | Evidence | Action |
|---|---|---|---|
| 1 | Almost nothing is live. 63 tracker items are 🟡 "awaiting deploy" | 122 uncommitted files; last commit 2026-12-02 | Commit in logical chunks (nav, linking, service pages, copy, docs), deploy (T16), then T17–T19 |
| 2 | Uncommitted work is at risk | Same | Commit today, even before deploy |
| 3 | Watermarked / wrong-subject photos | 12 P0 files in `photo-audit-2026-12-18.md` | Replace before promoting pages |
| 4 | Unverified claims still visible | "Rated 4.8", "1000+ Happy Customers" (home hero), "over 1000 happy clients" (best-salon), ₹3,000 anti-aging card with no menu item | Client confirms or remove |
| 5 | GBP access not confirmed (L01) | Tracker §5 | Highest-leverage local task; get access |

## P1 — SEO and pages

**New pages with menu prices and real search demand** (autocomplete suggestion counts):

| Page | Menu price | Suggestions | Note |
|---|---|---|---|
| Saree draping (S2 / C03) | ₹2,000 | 114 + pre-pleating queries | Weak competition: results are directories and tailors with no clear salon price |
| Glutathione facial (S5 / C04) | ₹5,000 | 86 | Results are clinics selling IV injections; page should state it is a facial, not an injection (same approach as hair botox) |
| Detan | from ₹400; face/neck ₹1,300 | 221 | Can sit with facials or as its own page |
| Dandruff treatment | ₹4,000+ | 181 | Child of hair treatment |
| HD / airbrush bridal makeup | ₹18,000 / ₹30,000 | 106 / 133 | Bridal child pages; blog already exists to link from |
| Groom makeup | ₹6,000 | 73 | Bridal child page |
| Men's hair patch | ₹25,000+ | "hair patch near me" seen | Child of hair extension |

**Do not build yet:** hydra facial (not on menu, ~13 suggestions; reconsider S6), Nano Plastia page (0 suggestions), balayage (233) and smoothening (159) until the founder confirms the salon offers them and adds them to the menu.

**On-page / technical:**
- Hub H1s are generic: "Our Services", "Beauty Insights", "About Us", "Our Gallery", "Connect With Us", "Salon Menu". Use the search phrase (e.g. "Salon Services in Chennai", "Salon Menu and Prices").
- Template service H1s run 70–90 chars with comma tails ("…, Look Stunning on Your Wedding Day"); hair botox H1 has an em dash. Shorten to the exact-match phrase.
- Blog posts get few in-body links: 2–13 inbound for most posts. Link each new post from its service page and 2 older posts.
- `/best-salon-in-chennai` has 0 in-body inbound links (footer only); link from home and `/about`.
- Thin pages: `/gallery` 37 words, `/contact` 173, `/academy` 249, `/kalpana` 321. Add a short intro, FAQs and a "how to reach us" block where useful.
- "Updated" date shows only on newer pages; add `updatedAt` everywhere (C14).
- `/services` and `/blogs` are client components (T12).
- Add `/pricing.md` from the menu (AI03) and keep `llms.txt` in step with new pages.
- Blog `createdAt` dates are a planned sequence; set real dates at deploy.

## P1 — performance and UI

| Page | LCP (lab) | JS transferred |
|---|---|---|
| `/` | 5.8 s | 252 KB |
| keratin page | 4.6 s | 267 KB |
| bridal page | 4.3 s | 166 KB |
| blog post | 4.1 s | 167 KB |
| `/menu` | 3.7 s | 173 KB |
| `/about` | 3.3 s | 181 KB |
| `/gallery` | 2.9 s | 208 KB |

CLS is 0 everywhere. Target LCP ≤ 2.5 s. Actions: render the first hero slide on the server and load the slider after; trim client components (29 in `components/`); re-measure on a Vercel preview with Lighthouse.

UI:
- Body text renders in the system font: `font-dm-sans` on `<body>` has no Tailwind 4 mapping. Use `font-[family-name:var(--font-dm-sans)]`.
- Hero H2 requests unloaded "Gilroy" and falls back to a serif.
- 7–8 images per page have empty alt (service hero photo, footer background). Fine if decorative; give the service hero a real alt.
- Source images up to 2 MB in `public/` (next/image compresses delivery, but repo/build weight is 53 MB). Recompress originals.

## P2 — authority, local and measurement

- Bridal searches are dominated by WeddingWire, WeddingBazaar and LBB lists. Free vendor profiles (L06) are the fastest way to appear there.
- Citations: Justdial, Sulekha, Bing Places, Apple Business Connect (L05) with identical NAP.
- Review engine (L04); only 16 static reviews on site.
- Measurement: GSC baseline (M01), rank tracker (M02), AI visibility baseline (AI04), Welns website `bk_src` code (open input #4) so website bookings are counted.
- Tamil: 33 "in tamil" suggestions (mostly informational, e.g. "keratin meaning in tamil"). Low priority; consider Tamil FAQ lines later.

## Sources (web)

- https://www.weddingwire.in/wedding-tips/bridal-makeup-in-chennai--c5151
- https://www.weddingbazaar.com/bridal-makeup-artists/chennai
- https://lbb.in/chennai/best-makeup-artist-chennai
- https://m.indiamart.com/impcat/saree-draping.html
- https://www.bodycraft.co.in/blogs/skin/beauty-care/skin-brightening-cost-in-chennai
- https://www.kosmoderma.com/?p=13306
