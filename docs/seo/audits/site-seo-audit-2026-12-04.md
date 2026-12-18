# Site SEO Audit: all non-academy pages (2026-12-04)

Academy pages are covered in `academy-seo-audit-2026-12-04.md`.

Method: crawled all 54 sitemap URLs on a local production build (`next build` + `next start`), parsed the rendered HTML, checked every internal link's status, compared FAQPage schema with page text, measured every OG image file, and read the templates (`components/service-detail-page.tsx`, `app/blogs/[slug]/page.tsx`, static pages and layouts).

Not measured: live rankings, Search Console data, search volumes, field Core Web Vitals. Nothing here predicts rankings or traffic.

Page inventory: 10 static pages, 16 service pages (15 + 1 nested perming page), 24 blog posts, plus `/academy` and 3 courses. 404 page returns a real 404. Old URLs return single-hop 308 redirects (Next.js `permanent: true`; Google treats 308 like 301).

---

## A. Overall

| Area | Status |
|---|---|
| Crawl and index | All 54 URLs return 200, `index, follow`, correct self-canonical, `lang="en"`. No broken internal links. No duplicate titles, descriptions or H1s. Exactly one H1 per page, no heading-level skips. |
| robots.txt | **Fixed in T57**: `/_next/` was blocked for Googlebot, which blocked CSS, JS and optimised images site-wide. |
| Orphans | **Fixed.** `/best-salon-in-chennai` and `/services/hair-botox-treatment-chennai` had zero internal links. |
| Schema | All JSON-LD parses. `/about` FAQPage answers were not in the HTML (fixed). Article `dateModified` equals `datePublished` on posts that were rewritten later. |
| Social previews | **Fixed.** 9 static pages used the 266×69 logo declared as 1200×630. Service pages used 0.7 to 2 MB photos, many portrait, declared as 1200×630. Blog and service pages had no `og:url`. |
| Content | Service pages and newer blogs are substantial (1,000 to 2,000 words). Weak spots: `/gallery` (~70 words), `/contact`, `/kalpana`, `/about`; generic H1s on hub pages; unverified claims on `/about`. |
| Cannibalisation | `/services/hair-treatment-chennai` title leads with "Hair Botox", competing with the dedicated hair botox page. Homepage and `/salon-in-maduravoyal` both target "salon in Maduravoyal". |
| Performance (code-level only) | Hero images preloaded; next/image used site-wide; in-article images have width/height and lazy loading. Every file in `/public` is served `immutable` for one year, so a replaced image keeps its old cached version (the `?v=2` workaround shows this already happened). |

## B. Page-wise report

| Page URL | Intent | Primary keyword | Title | Meta description | Content | Technical issues | Priority |
|---|---|---|---|---|---|---|---|
| `/` | Navigational / local commercial | salon Maduravoyal, bridal makeup Chennai | OK (55) | OK (137) | Strong (~1,100 words), FAQs | OG image wrong (fixed). Overlaps with `/salon-in-maduravoyal` | Medium |
| `/services` | Commercial hub | salon services Chennai | OK (46) | OK (141) | Lists services | H1 "Our Services" is generic. 16 "Learn More" links (fixed with hidden service names). OG (fixed) | Medium |
| `/blogs` | Informational hub | beauty blog Chennai | OK (55) | OK (146) | Only 9 posts in HTML; older posts depend on client pagination | H1 "Beauty Insights" generic. Older posts get 1 to 3 internal links | Medium |
| `/about` | Navigational / trust | Anaplak salon | OK (52) | OK (138) | ~430 words. Unverified claims: "1000+ customers", "exclusively use internationally recognized premium brands", bridal package contents | FAQ answers missing from HTML (fixed). H1 "About Us". Stat numbers ("1000+", "7") used as H2s | High (fixed) / Medium |
| `/gallery` | Visual / navigational | salon makeup hair gallery Chennai | OK (48) | OK (132) | Thin (~70 words) | H1 "Our Gallery". OG title differs from title | Medium |
| `/contact` | Navigational | book salon Chennai | OK (45) | OK (128) | ~240 words | H1 "Connect With Us". Icon links had no names; YouTube icon pointed at one Short instead of the channel (fixed) | Low (fixed) |
| `/menu` | Transactional (prices) | salon price list Chennai | OK (51) | OK (143) | Full price list | 15 "Read More" links (fixed). OG (fixed) | Low (fixed) |
| `/best-salon-in-chennai` | Commercial | best salon in Chennai | OK (53) | OK (124) | ~1,150 words | **Orphan** (fixed via footer link). Description says "Top-rated" | High (fixed) |
| `/salon-in-maduravoyal` | Local commercial | salon in Maduravoyal | OK (60) | OK (149) | Landmarks and parking still pending from client | Overlaps homepage title | Medium |
| `/kalpana` | Navigational / E-E-A-T | Kalpana bridal makeup artist | OK (51) | OK (143) | ~360 words; no credentials list | H1 is only "Kalpana" | Medium |
| 15 `/services/*` | Commercial / transactional | `<service> chennai` | OK (47 to 60) | OK; anti-aging 160 chars | Strong; FAQs, prices from menu | OG images (fixed), no `og:url` (fixed). Invalid `<button><a>` "More" link (fixed). H1s read as comma chains ("Bridal Makeup in Chennai, Maduravoyal, Look Stunning…"); botox H1 has an em dash | Medium |
| `/services/hair-treatment-chennai` | Commercial | keratin treatment Chennai | **Leads with "Hair Botox"** | OK | Strong | Did not link to its botox/perming subpages (fixed) | High |
| `/services/hair-botox-treatment-chennai` | Commercial | hair botox treatment Chennai | OK (52) | OK | Strong | **Orphan** (fixed) | High (fixed) |
| 24 `/blogs/*` | Informational | per post | OK (46 to 64; 4 recent posts over 60) | OK | Good; recent posts 1,500+ words with sources | No `og:url` (fixed). `dateModified` never updated after rewrites. 7 cover images over 300 KB | Low |

## C. Recommended metadata (needs approval; not applied)

| Page | Existing title | Recommended title | Why |
|---|---|---|---|
| `/services/hair-treatment-chennai` | Hair Botox, Keratin & Smoothing Chennai \| Anaplak Art & Glam | Keratin & Hair Smoothing in Chennai \| Anaplak Art & Glam (55) | Stops the parent page competing with the hair botox page (S8, priority 1). Also remove "hair botox chennai" from its `keywords`. |
| `/` | Salon & Bridal Makeup in Maduravoyal, Chennai \| Anaplak | Anaplak Art & Glam: Bridal Makeup & Salon in Chennai (52) | Leaves "salon in Maduravoyal" to the location page. Only change if GSC shows the two pages swapping for that query. |
| `/services/anti-aging-treatments-chennai` | (description 160 chars) | Trim to ~145 | Avoids truncation. |

Recommended H1s (visible text, so not changed without approval):

| Page | Existing H1 | Recommended H1 |
|---|---|---|
| `/services` | Our Services | Salon Services in Chennai |
| `/blogs` | Beauty Insights | Beauty, Hair and Bridal Guides |
| `/gallery` | Our Gallery | Makeup and Hair Gallery |
| `/contact` | Connect With Us | Book a Salon Appointment in Maduravoyal |
| `/menu` | Salon Menu | Salon Menu and Prices |
| `/about` | About Us | About Anaplak Art & Glam Salon |
| `/kalpana` | Kalpana | Kalpana, Bridal Makeup Artist and Founder |
| Service pages | "X in Chennai, Maduravoyal, Look Stunning…" | "X in Chennai, Maduravoyal" with the tagline moved to a subheading |

## D. Content improvement plan

- **`/about`**: replace the "1000+ / 7 / 100+ / 20" stat H2s with plain text, and only keep numbers the owner can back up. Rewrite "Absolutely! We exclusively use internationally recognized premium brands" to name the actual brands used (e.g. the hair spa brands already on the menu) or remove it. Confirm "touch-up kit" and what a bridal package includes against the menu.
- **`/gallery`**: add a 60 to 100 word intro (what the photos show, that they are salon work, links to bridal, hair colour and nail services). Keep D02: do not label stock images as client work.
- **`/kalpana`**: add experience, training and specialisms once supplied (C11).
- **`/blogs`**: render links to all posts in the HTML (or a server-rendered archive list) so older posts are not only reachable through client-side pagination. T12 (server components) covers this.
- **Blog `dateModified`**: set `updatedAt` for posts rewritten in C19/C20, using the real rewrite dates from git history. Do not guess dates.
- **`/services/hair-treatment-chennai`**: the "Hair Texture Treatments in Detail" section now links to the perming and botox pages; also add one contextual sentence in the overview linking to each.
- **Service → academy links**: see the academy audit (bridal makeup, hair styling and nail art services → courses).

## E. Prioritised fix list

| Priority | Issue | Status |
|---|---|---|
| Critical | robots.txt blocked `/_next/` for Googlebot (site-wide rendering) | Fixed (T57) |
| High | `/services/hair-botox-treatment-chennai` had no internal links | Fixed: parent page now lists its subpages |
| High | `/best-salon-in-chennai` had no internal links | Fixed: footer link "Chennai Salon" |
| High | `/about` FAQPage answers not in HTML (rendered only when opened) | Fixed: all answers rendered, closed ones use `hidden` |
| High | Hair treatment parent title targets "Hair Botox" (cannibalisation) | Needs approval (C) |
| Medium | OG images: logo 266×69 on 9 pages; 0.7 to 2 MB portrait photos on service pages | Fixed: new 1200×630 JPEG cards (45 to 164 KB) in `public/images/og/` |
| Medium | No `og:url` on services and blogs | Fixed |
| Medium | Generic H1s on hub pages; comma-chain service H1s | Needs approval (C) |
| Medium | Unverified claims on `/about` and "Top-rated" on `/best-salon-in-chennai` | Needs owner |
| Medium | `/gallery` thin | Recommended (D) |
| Medium | Older blogs weakly linked; `/blogs` client pagination | Recommended (D, T12) |
| Medium | One-year `immutable` cache on non-hashed `/public` files | Recommended: use `max-age=2592000` (30 days) without `immutable` for `/images/*`, keep immutable for `/_next/static` |
| Low | "Learn More" / "Read More" / "More" link text | Fixed (hidden descriptive text; "See all services") |
| Low | Invalid `<button><a>` nesting on service pages | Fixed |
| Low | Contact icon links unnamed; YouTube icon linked to a single Short | Fixed (labels + channel URL) |
| Low | Blog `dateModified` stale | Recommended (D) |
| Low | 7 blog covers over 300 KB used as OG images | Recommended: compress |
| Low | Related-guide cards on service pages use H2 for each post title | Optional: H3 inside that section |
| Low | Google Maps embed key visible in HTML | Normal for Maps Embed; confirm it is restricted to the site's referrer in Google Cloud |
| Low | `llms.txt` still describes `/api/reviews` and an on-site "1000+ customers" rating (removed in T36) | Separate cleanup |

## F. Implementation summary

Files modified:
- `components/service-detail-page.tsx`: OG image now `/images/og/services/<slug>.jpg` at real 1200×630; `og:url` added; new "<Service> in Detail" section linking child pages (`parent === slug`); "More" link fixed.
- `components/footer.tsx`: "Chennai Salon +" link to `/best-salon-in-chennai`.
- `app/about/page.tsx`: FAQ answers always rendered, toggled with `hidden`.
- `app/blogs/[slug]/page.tsx`: `og:url` added.
- `app/services/page.tsx`, `app/menu/page.tsx`: hidden descriptive text on "Learn More" / "Read More".
- `app/contact/page.tsx`: `aria-label` on icon links; YouTube icon uses the channel URL from `businessInfo`.
- OG image swapped to `/images/og/anaplak-salon-chennai.jpg` in `app/page.tsx` and the about, best-salon, blogs, contact, kalpana, menu, services layouts, `app/gallery/page.tsx`, `app/salon-in-maduravoyal/page.tsx`.
- New images: `public/images/og/anaplak-salon-chennai.jpg` (real salon signage on a blurred extension of the same photo) and 16 files in `public/images/og/services/`, cropped from each service's existing photo and checked by eye.

Verified on a fresh build: `tsc` clean; eslint 0 errors (2 existing warnings in `footer.tsx`, T43); `next build` 58/58; `check:seo` passes; `check:titles` 54 pages, only the 4 known blog title-length notices. Re-crawl: every non-blog OG image is 1200×630, every page has `og:url` equal to its canonical, botox page and Chennai page now linked, no non-200 internal links.

Needs approval: titles and H1s in section C. Needs owner: `/about` claims, "Top-rated", Kalpana credentials, landmarks/parking (already in the tracker). Needs external tools after deploy: Rich Results Test, URL Inspection, GSC indexing requests for the botox and Chennai pages, Facebook Sharing Debugger / WhatsApp preview check, PageSpeed on the deployed site.

Note for later: if a service photo changes, regenerate its card in `public/images/og/services/` (1200×630 JPEG, under 200 KB).
