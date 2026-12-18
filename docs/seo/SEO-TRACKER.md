# Anaplak — SEO Tracker

> **ALWAYS FOLLOW THIS FILE.**
> This is the single source of truth for all SEO work on anaplakartandglamsalon.com.
> Read it before starting. Update it before finishing. If it conflicts with any other
> file in `/docs`, this file wins. Never delete history — append to the Change Log.

Last updated: 2026-12-18
Owner: Albin
Site: https://anaplakartandglamsalon.com
Stack: Next.js App Router, Vercel

---

## Open client inputs (reminders)

These facts are intentionally **not** in the code. Do not invent them; add them when the client supplies the details.

| # | Missing detail | Used on | Owner | Status |
|---|---|---|---|---|
| 1 | 3–4 nearby landmarks | `/salon-in-maduravoyal` “How to reach us” | Salon owner | ⬜ |
| 2 | Parking capacity and two-wheeler parking | `/salon-in-maduravoyal` parking FAQ and “How to reach us” | Salon owner | ⬜ |
| 3 | Final street-address format | `data/businessInfo.ts` (footer, contact, schema) | Account team | ⬜ |
| 4 | Welns `bk_src` code for website bookings (GMAPS110 is the Google Maps code) | `WEBSITE_BOOKING_SOURCE` in `data/businessInfo.ts` | Salon owner / Welns | ⬜ |

The page currently says only “Ground floor parking is available at the building.” The landmarks line was removed until real landmarks are supplied.

---

## 0. Legend

**Status**

| Symbol | Meaning |
|---|---|
| ✅ | Done + deployed + verified |
| 🟡 | Done locally, NOT committed/deployed |
| 🔵 | In progress |
| ⬜ | Pending — not started |
| ⛔ | Blocked — see Blocked/Why |
| ➖ | Won't do |

**Estimated effort**

| Symbol | Meaning |
|---|---|
| S | ≤ 1 hour |
| M | 2–4 hours |
| L | 1–3 days |
| XL | 1 week+ |
| — | Not applicable |

**Owner**

| Value | Meaning |
|---|---|
| Albin | Code / technical / content implementation |
| Client | Requires salon-side action or assets |
| Both | Coordination required |

---

## 1. Current snapshot

| Bucket | Count |
|---|---|
| Done & deployed | 1 |
| Done locally, awaiting deploy | 64 |
| In progress | 3 |
| Pending | 38 |
| Blocked | 5 |
| Won't do / cancelled | 2 |

**Top 3 next actions**
1. Deploy the local SEO fixes (T16) and validate the redirects live (T17).
2. Decide the hair-treatment URL pattern in `page-build-todo.md`, then build the keratin page (C05).
3. Convert `/services` + `/blogs` to server components (T12) and add blog→service links (T14).

---

## 2. Target services (the ranking goal)

Goal: top 5 on Google for each in Chennai. Honest status: long-tail only in the near term.

| ID | Service | Target keyword | URL | Page state | Competition |
|---|---|---|---|---|---|
| S1 | Bridal makeup | bridal makeup chennai | /services/bridal-makeup-chennai | Exists — upgrade needed | High |
| S2 | Saree draping | saree draping chennai | → /services/saree-draping-chennai | Missing | Medium |
| S3 | Curling / perming | hair perming chennai | → /services/hair-perming-chennai | Missing | Low–Med |
| S4 | Hair extension | hair extensions chennai | /services/hair-extension-chennai | Exists — upgrade needed | Medium |
| S5 | Glutathione facial | glutathione facial chennai | → /services/glutathione-facial-chennai | Missing | Medium |
| S6 | Hydra facial | hydra facial chennai | → /services/hydra-facial-chennai | Missing | High (clinics) |
| S7 | Keratin | keratin treatment chennai | → /services/keratin-treatment-chennai | Missing | Med–High |
| S8 | Hair botox | hair botox treatment chennai | → /services/hair-botox-treatment-chennai | Missing | Low–Med |
| S9 | Nail art | nail art chennai | /services/nail-art-extension-chennai | Exists — upgrade needed | Medium |

Priority order: S8 → S3 → S2 → S5 → S7 → S9 → S4 → S6 → S1.

---

## 3. Technical SEO

| ID | Task | Status | Owner | Effort | Needs | Why pending | Evidence |
|---|---|---|---|---|---|---|---|
| T01 | Homepage title + description rewritten | 🟡 | Albin | S | Deploy | Not committed/released | app/page.tsx:11-12 |
| T02 | OG/Twitter tags synced to homepage meta | 🟡 | Albin | S | Deploy | Not committed/released | app/page.tsx:18-19, 31-32 |
| T03 | `alternateName` added to WebSite schema | 🟡 | Albin | S | Deploy | Not committed/released | components/structured-data.tsx:105 |
| T04 | Brand name normalised to "Anaplak Art & Glam" | 🟡 | Albin | S | Deploy | Not committed/released | data/businessInfo.ts:2 |
| T05 | 301 redirects for 10 stale service URLs | 🟡 | Albin | S | Deploy + GSC validate | Not committed/released | next.config.mjs:92 |
| T06 | `noindex` header on `/favicon/*` | 🟡 | Albin | S | Deploy + recrawl | Not committed/released | next.config.mjs:80 |
| T07 | Sitemap `lastModified` stabilised | 🟡 | Albin | S | Deploy | Live sitemap still shows `new Date()` | app/sitemap.ts:7 |
| T08 | `/services` + `/blogs` titles shortened | 🟡 | Albin | S | Deploy | Not committed/released | app/services/layout.tsx, app/blogs/layout.tsx |
| T09 | Audit title/description length on all pages | 🟡 | Albin | M | Deploy | Not committed/released | Fixed 40 over-length titles/descriptions; audit now reports 0 over limit |
| T10 | Fix `testimonials: []` hiding review section | 🟡 | Albin | S | Deploy | Not committed/released | Nullish check fixed (service-detail-page.tsx:70); fashion-editorial given 2 real reviews |
| T11 | `AggregateRating` schema from real Google reviews | ⛔ | Albin | M | Working Places API + verified totals | `/api/reviews` returns `REQUEST_DENIED`; no verified rating/count to use | components/structured-data.tsx |
| T12 | Convert `/services` + `/blogs` to server components | ⬜ | Albin | M | Refactor | Not started | "use client" in both page.tsx |
| T13 | Add `parent`/`isSubpage`/`updatedAt` + parent breadcrumbs | 🟡 | Albin | M | Deploy | Not committed/released | Added to ServicePageData; dynamic breadcrumbs + schema; subpages hidden from /services grid + footer |
| T14 | Blog posts link to service pages (not booking URL) | ⬜ | Albin | M | Content pass | Not started | data/blogData.ts |
| T15 | Performance / Core Web Vitals pass | 🔵 | Albin | L | Preview Lighthouse + field data | Lab pass done 2026-12-18; confirm on Vercel preview | Throttled mobile LCP (4× CPU, 150 ms RTT, 1.6 Mbps, warm image cache): home 2.4–2.7 s, bridal 2.6, keratin 2.6, blog 2.1, menu 1.9; CLS 0. `/menu` is now a server component; hero slides 2–4 mount just before they show; below-fold blog card no longer preloaded. Next: defer GTM (needs analytics sign-off) |
| T16 | Deploy all local fixes | ⬜ | Albin | S | Deploy access | Not released | — |
| T17 | Verify redirects live (curl 301 check) | ⬜ | Albin | S | T16 | Depends on deploy | — |
| T18 | Resubmit sitemap in GSC | ⬜ | Both | S | T16 + GSC access | Depends on deploy | — |
| T19 | Request indexing for priority URLs | ⬜ | Both | S | T16 + GSC access | Depends on deploy | — |
| T20 | Organise + keyword-rename public images | 🟡 | Albin | M | Deploy | Not committed/released | 110 assets moved to `/images/{brand,hero,about,team,services,gallery,blog,ui}`; 111 refs verified; build + typecheck passed |
| T21 | Remove redundant images | 🟡 | Albin | S | Deploy | Not committed/released | Deleted 15 duplicates + `_archive/public/unused`; kept `raw-uploads/` and `backup-images/`; public 48 MB → 46 MB; build + typecheck + check:seo passed |
| T22 | Remove inaccurate gallery captions | 🟡 | Albin | S | Deploy | Not committed/released | Removed per-image titles/categories and bridal-only alt text; lightbox shows counter only; gallery metadata broadened to salon portfolio |
| T23 | Add AI summary bar to blog articles | 🟡 | Albin | M | Deploy | Not committed/released | ChatGPT, Perplexity, Claude, Google AI, Grok links with SVGs; prompt references each article URL |
| T24 | Add TL;DR section to all blogs | 🟡 | Albin | M | Deploy | Not committed/released | `tldr` added to all 19 posts; rendered after hero image |
| T25 | Add Google Preferred Source button | 🚫 Cancelled | Albin | S | — | Reversed by T38 | `publisher.js` removed for performance; no Preferred Source button anywhere |
| T26 | Link related blog guides + hashtags on service pages | 🟡 | Albin | M | Deploy | Not committed/released | 11 service pages show 2–3 relevant blog cards; broad service keywords and specific keywords both rendered as hashtags |
| T27 | Add consultation CTA to every blog TL;DR | 🟡 | Albin | S | Deploy | Not committed/released | “Don't have time to read?” + Get a consultation button linked to booking; rendered on all 19 posts |
| T28 | Add blog pagination (9/page) and sort control | 🟡 | Albin | M | Deploy | Not committed/released | Newest/oldest/A–Z/Z–A sort; numbered pagination with counts; resets on filter/search; 9 cards per page |
| T29 | SEO-name the five bridal blog covers | 🟡 | Albin | S | Deploy | Not committed/released | User-supplied images renamed to `*-2026.webp` to bust the Next image cache; fixed missing “s” in the South Indian filename; all five are distinct real images |
| T30 | Centralise NAP + socials in `data/businessInfo.ts` | 🟡 | Albin | S | Deploy | Not committed/released | Full legal name, street address order, Maps profile URL, areaServed, Google rating/review count and socials now read from one config; hard-coded phone/address/social strings removed; build + typecheck + check:seo pass |
| T31 | 301 `www` → non-www, one canonical host | 🟡 | Albin | S | Deploy | Not committed/released | `next.config.mjs` host-based 301 preserves path + query; nginx snippet in `docs/nginx-redirect.md`; all canonicals and internal links are already non-www; local curl returns `301` → `https://anaplakartandglamsalon.com/about` |
| T32 | Server-render all JSON-LD + enrich BeautySalon | 🟡 | Albin | M | Deploy | Not committed/released | New `components/json-ld.tsx`; all `next/script` schema replaced with plain `<script>`; BeautySalon uses legal GBP name, `#salon` @id, logo, hasMap, socials, areaServed, OfferCatalog; service schema provider → `#salon`; fake `award` removed; local raw HTML shows 4 tags on `/` and 6 on a service page; zero `aggregateRating` |
| T33 | Separate homepage and `/best-salon-in-chennai` search intent | 🟡 | Albin | S | Deploy | Not committed/released | Homepage title/description/OG/Twitter rewritten for Maduravoyal + bridal (59/141 chars); homepage H1 retained and names Maduravoyal; Chennai page title is `Best Salon in Chennai – Hair, Skin & Bridal \| Anaplak` (57 chars) and copy adds “unisex salon in Chennai” + “beauty parlour in Chennai”; no duplicate titles |
| T34 | Build `/salon-in-maduravoyal` location page | 🟡 | Albin | M | Deploy | Not committed/released | New page with 60-char title, unique H1, canonical, address + map iframe + directions, service links, nearby-area copy, 3 reviews, 4-question FAQ and FAQPage/Breadcrumb schema; linked from homepage, footer, all service pages and the Chennai page; added to sitemap; landmarks, parking and review dates still TODO |
| T35 | Build `/services/hair-spa-chennai` | 🟡 | Albin | M | Deploy | Not committed/released | New service entry + page using the existing service template; title 53 chars, H1, canonical, Service/FAQPage/Breadcrumb schema, menu prices ₹3,000 / ₹4,000, 7 FAQs, related services and blog links; auto-listed in `/services` and sitemap; hair spa blog now links back |
| T36 | Google review API fetch | ➖ | Albin | — | — | Not needed | Static reviews from `docs/Anaplak_Reviews.xlsx` are used; `lib/googleReviews.ts` and `/api/reviews` removed |
| T37 | Load the client's real review export | 🟡 | Albin | S | Deploy | Not committed/released | 16 client-filtered reviews from `docs/Anaplak_Reviews.xlsx` now drive `data/reviews.ts`; every display uses the same filtered set; static only, no API; no review schema |
| T38 | Mobile payload + LCP fixes | 🟡 | Albin | M | Deploy | Not committed/released | Removed Subscribe-with-Google `publisher.js` and its UI; GTM still loads once via `@next/third-parties`; gallery now renders 12 photos first with a “Show more photos” button, first image paints immediately with `priority`, thumbnails request grid-size images at q65, lightbox loads the full image on open; about/kalpana hero images get `priority` + `sizes`; header icon preloads removed. Local Lighthouse: gallery 75 / LCP 4.3s, about 71 / 3.8s, kalpana 67 / 3.9s (GTM network + cold local image optimisation skew TBT/LCP; re-run on preview) |
| T39 | Crawl-based SEO lint + metadata/heading cleanup | 🟡 | Albin | M | Deploy | Not committed/released | New `scripts/seo-lint.mjs` (`npm run check:titles`) reads `sitemap.xml`, then checks titles, descriptions and H1/heading order; 13 long titles and 18 long descriptions rewritten at source; heading skips fixed in TOC, service template, best-salon, menu, about and blog cards; 44 pages, 0 issues |
| T40 | Real sitemap `lastmod` + robots check | 🟡 | Albin | S | Deploy | Not committed/released | `lastmod` now comes from blog `createdAt`, service `updatedAt` or real file mtime instead of the fixed 2026-10-01; 55 URLs including academy, perming and the four new hair posts; no www URLs; robots points at the non-www sitemap |
| T41 | Final SEO QA report | 🟡 | Albin | S | Deploy | Not committed/released | `docs/seo-fixes-report.md` records build/typecheck/check:seo/check:ai/check:titles results, redirect curls, JSON-LD counts, sitemap state, Lighthouse scores (60–86) and every open placeholder/blocker |
| T42 | Move client-only facts out of the code | 🟡 | Albin | S | Deploy | Not committed/released | Removed the two visible `{{TODO}}` tokens from `/salon-in-maduravoyal`; landmarks/parking/address decisions now live in “Open client inputs” at the top of this tracker |
| T43 | Install and run ESLint | 🟡 | Albin | S | Deploy | Not committed/released | Added `eslint`, `eslint-config-next` and `eslint.config.mjs`; `npm run lint` exits 0 with 16 warnings (no errors); React compiler rules for intentional effect patterns are set to warn |
| T44 | Docs cleanup | 🟡 | Albin | S | Deploy | Not committed/released | Deleted 13 obsolete review/one-off notes; archived 18 historical SEO files under `docs/archive/`; kept the tracker, QA report, nginx snippet, review source, content guides and one keyword list |
| T45 | Page plans for priority services | 🟡 | Albin | S | — | Not started | `docs/seo/planning/priority-services-content-map.md` keeps the search evidence; every planned service/blog URL and title now lives in `page-build-todo.md` with a Deployed / Not deployed / Not created status; duplicate title lists and generated docx/pdf copies removed |
| T46 | Non-PAA page opportunities | 🟡 | Albin | S | — | Not started | `docs/seo/opportunities/` keeps the detail specs (commercial, local, trust, seasonal); every URL is listed with status in `docs/seo/planning/page-build-todo.md` and the do-not-build rules remain in the folder README |
| T47 | Founder clarification questionnaire | 🟡 | Albin | S | — | Waiting on founder | 2026-12-07: merged into `priority-services-founder-team-questions.md` (the single list now, 119 questions in 12 sections). `founder-questions.md` and the stale `founder-questions-docx.md` were removed |
| T48 | Page build to-do tracker | 🟡 | Albin | S | — | In progress | 2026-12-16: `docs/seo/planning/page-build-todo.md` rebuilt as the single site inventory for every static, service, academy, blog and opportunity page. Status values are Deployed, Not deployed and Not created; includes deployed pages, all 37 planned service URLs, academy pages, 24 deployed blogs, 102 researched blog titles, opportunity pages, blockers and definition of done |
| T49 | Review relevance and staff-name policy | 🟡 | Albin | S | Deploy | Not committed/released | All service pages draw from the 16 filtered reviews via a service→cluster map; hardcoded testimonials deleted; reviews naming any staff other than Kalpana are excluded (reviewer names ignored, Anto is a client); if a service has no exact review, three general reviews that mention no service are used; policy in `docs/seo/planning/review-policy.md` |
| T50 | Academy hub and four course pages | 🟡 | Albin | S | Deploy | Not committed/released | `/academy` plus makeup (15 days), saree draping (1 day), hairstyling (60 days) and nail art (7 days); Course, FAQPage and BreadcrumbList schema; WhatsApp syllabus CTA; fee, instalments and refund terms on request; Anaplak certificate (no external recognition claim); internship; men, online and weekend batches; linked from desktop nav, mobile nav, footer and sitemap |
| T51 | Hair perming service page | 🟡 | Albin | S | Deploy | Not committed/released | `/services/hair-treatment-chennai/hair-perming` with any curl type, partial/full, pre-care and aftercare, avoid-after-treatment warning, 2–3 hours, ₹3,500/₹7,000; Service/FAQ/Breadcrumb schema; linked from parent; in sitemap; brand, photos and a review still open |
| T52 | Hair perming blog | 🟡 | Albin | S | Deploy | Not committed/released | `Hair Perming in Chennai: Cost, Aftercare and Who It Suits` (`/blogs/hair-perming-chennai-guide`); links to the perming page, keratin guide and booking; 7 FAQs; AI score 100; in sitemap and linked from the perming page |
| T53 | Four keratin and perming blogs | 🟡 | Albin | S | Deploy | Not committed/released | Published `partial-vs-full-keratin`, `keratin-aftercare-first-72-hours`, `keratin-on-coloured-hair` and `perm-vs-curling-tong`; all 52–60 char titles, menu prices only, links to the service pages and booking; AI check 24 posts / 0 below 85; sitemap 55 URLs |
| T54 | Header images for five hair posts | 🟡 | Albin | S | Deploy | Not committed/released | Images renamed and mapped: `hair-perming-chennai-2026.webp`, `partial-vs-full-keratin-chennai-2026.webp`, `keratin-aftercare-chennai-2026.webp`, `keratin-coloured-hair-chennai-2026.webp`, `perm-vs-curling-tong-chennai-2026.webp`; all 1600×900, no text or watermark; blog image fields updated |
| T55 | Academy course content from client flyers | 🟡 | Albin | M | Deploy | Built locally; not deployed | Three pages rebuilt from the client flyer content plan (plan doc removed after build; facts now live in `data/courseData.ts`). Makeup is now a 16-day bridal masterclass, nail art 5 days; saree follows the flyer and issues a certificate of participation; products are stated as provided on makeup only. No batch dates published. Per-course FAQs, audience, sections, hashtags, internal links and `Course`/`FAQPage` schema live in `data/courseData.ts` and `components/course-detail-page.tsx`. The separate hairstyling course page was removed on client request; hairstyling stays inside the makeup masterclass and the old URL 301s there. Hub now lists three courses. `tsc`, `build`, `check:seo` pass; `check:titles` with only 4 pre-existing blog title issues |
| T56 | Academy pages visual redesign | 🟡 | Albin | M | Deploy | Not committed/released | `components/course-detail-page.tsx` and `app/academy/page.tsx` rebuilt: left-aligned split hero with breadcrumb + facts row, proportional day-split bar for the makeup masterclass (new `timeline` field), hairline module list (numbered only when `modulesSequential`), pink fees band, two-column FAQ and related links; hub lists the three courses as alternating rows. All copy, metadata, Course/FAQPage/Breadcrumb/ItemList schema unchanged. Images shown uncropped so the "Image generated by AI" tag stays visible |
| T57 | Academy SEO audit + critical fixes | 🟡 | Albin | S | Deploy + Rich Results Test | Not committed/released | Report `docs/seo/audits/academy-seo-audit-2026-12-04.md`. Fixed: `robots.txt` no longer disallows `/_next/` (was blocking CSS/JS/images for Googlebot site-wide); Course schema `courseMode` now `onsite` only (no page offers online) and gains `image`; hub OG image now a real 1200×630 card (was a 266×69 logo); academy section + links added to `public/llms.txt`. `tsc`, eslint, build, `check:seo` pass; `check:titles` 54 pages, 0 academy issues. Open: service→course links, hub "which course" + FAQs, founder facts (timings, batch size, language, fee, online/weekend/internship) |
| T58 | Site-wide SEO audit + fixes (non-academy pages) | 🟡 | Albin | M | Deploy + Sharing Debugger + GSC | Not committed/released | Report `docs/seo/audits/site-seo-audit-2026-12-04.md`; 54 URLs crawled on a local prod build. Fixed: orphaned hair botox page (parent service now lists child pages) and `/best-salon-in-chennai` (footer link); `/about` FAQ answers now in HTML; 1200×630 OG cards for 9 static pages and all 16 service pages (`public/images/og/`); `og:url` on services and blogs; descriptive text on "Learn More"/"Read More"; invalid `<button><a>` removed; contact icon links labelled and YouTube channel URL used. Open (approval): hair-treatment title cannibalising hair botox, generic hub H1s, homepage vs Maduravoyal title overlap. Open (owner): `/about` claims, "Top-rated". tsc, build, check:seo, check:titles pass |
| T59 | Planned-pages inventory + SEO docs cleanup | 🟡 | Albin | S | Deploy | Not committed/released | `docs/seo/planning/page-build-todo.md` restructured as the single planned-pages inventory with Deployed / Not deployed / Not created status; all service, academy, blog and opportunity URLs listed. Removed 10 stale/duplicate files: `founder-questions-docx.md`, `Priority-Services-Content-Plan.docx/.pdf`, `academy-course-content-plan.md`, `academy-pages.md`, `sub-service-pages.md`, `blog-posts.md`, `blog-research-prompt.md`, `blog-header-image-prompts.md` and `docs/seo/blog-content/research/`. Removed duplicate priority tables from `opportunities/README.md`, updated remaining references and trimmed stale facts in `unverified-content.md` |
| T60 | Seven hair colour and styling sub-pages from existing facts only | 🟡 | Albin | M | Deploy + founder facts for timings | Not committed/released | Built `/services/hair-coloring-chennai/{global-hair-colour,root-touch-up,hair-highlights,mens-hair-colour}` and `/services/hair-styling-chennai/{womens-haircut,mens-haircut,blow-dry}`. Only pages with a clear menu price and no blocking ⚠/(F) founder question were built. Every ₹ value script-checked against `app/menu/page.tsx` (0 mismatches). Facts limited to the menu and what live parent pages already publish (4–8 week touch-ups, 6–8 week cuts, test "when needed" wording). No durations, brands, patch-test policy or stylist-level differences stated, since those are open founder questions (5.1, 5.7, 6.1, 6.5). Template: empty `duration` now hides the duration fields. New `components/service-price-guide.tsx` price table + guide blocks. 8 FAQs each, Service/FAQPage/Breadcrumb schema, 1200×630 OG cards, blog links, `llms.txt`, sitemap (61 URLs), parent "in Detail" links. Reviews: haircut cluster on cut pages; general fallback on colour and blow-dry (no exact reviews). Spec gaps: no timings, ~1,500 rendered words incl. template, no service-specific reviews |
| T61 | SEO + visitor audit of the seven T60 sub-pages; fix conversion and claim issues | 🟡 | Albin | S | Deploy | Not committed/released | Per-page hero line (`heroIntro`) with women's and men's prices stated together; duplicate generic Pricing block hidden (`hidePricingSummary`); booking strip (book online + ask on WhatsApp) under every price table in `components/service-price-guide.tsx`; "What's Included" now lists what the visit includes instead of repeating prices; process steps render as title + detail (fixes stray " ,  " on every service page); detail pages show sibling pages first under Explore More Services; blog cards on service pages use h3; template-wide removal of unsupported "Limited slots available", "Chennai's most trusted salon", "The Best … Studio Near You" and "Transparent pricing with no hidden charges". Open: "Consultation: Free" and "6+ years, 1000+ clients" still need client confirmation; no service-specific reviews for colour/blow dry; no timings; no real work photos |
| T62 | Full site audit (Playwright, SEO, grammar, fact check) + objective fixes | 🟡 | Albin | M | Deploy + client decisions on claims | Not committed/released | Report `docs/seo/audits/full-site-audit-2026-12-17.md`. 61 URLs crawled at 1440/390 px: 0 technical SEO issues. Fixed: "Invalid Date" review cards, nested `<a><button>` CTAs, closed mobile menu tab stops (`inert`), keyboard gallery tiles, unnamed video button, 128 stray " , " fragments, `/contact` paragraph, "Saree Drapping", wrong Instagram handle on `/about`, footer/phone/grammar typos, 3 pages missing from `llms.txt`. 22 open items for the client (invented award/certification/barber stats, bridal inclusions, menu price mismatches, contradicting timings) |
| T63 | Contextual internal links site-wide + clickable per-paragraph blog sources | 🟡 | Albin | M | Deploy | Not committed/released | New `lib/internalLinks.ts` (curated phrase → page map, first mention only, one link per target, never self, max 4–6 per page) used by blog HTML (`linkifyHtml`) and plain-text copy (`components/linked-text.tsx`) on service, course, about-FAQ and location-FAQ templates; manual links on homepage intro, contact, Kalpana, best-salon. Course pages link only to courses/guides. All in-text links use `.content-link` (theme pink, always underlined; theme green on light sections). Blog sources now render as a green-bordered box under the paragraph they support, labelled "Source:", with title, publisher · domain and a "Click here" button (new tab, `noopener noreferrer`); optional `anchor` field pins a box to a specific paragraph. Inline links 113 → 194 across 62 sitemap URLs; 18 source items on 5 posts |
| T64 | Navbar dropdowns for Services, Academy, price Menu and recent Blogs (desktop mega menu + mobile accordions) | 🟡 | Albin | M | Deploy | Not committed/released | `data/navigation.ts` (22 links: 4 service groups, 3 courses with durations/hints taken from `courseData` intros), `components/nav-menus.tsx`, `components/header.tsx`; recent posts from static `/api/recent-blogs` (newest 3, built at build time) so blog bodies are not bundled into the header. Panels always in HTML (inert when closed) so service/course links stay crawlable. `npm run check:nav` fails if a dropdown link has no page |
| T64 | All-page Playwright photo audit + replacement prompts | 🟡 | Albin | M | Deploy + image generation/real shoot | Audit done; assets not replaced | Report `docs/seo/audits/photo-audit-2026-12-18.md`; prompts `docs/seo/planning/photo-replacement-prompts.md`. 62 sitemap URLs × desktop 1440 / mobile 390: 200 all, 0 broken local images, 0 overflow, 0 page errors. Found P0 watermarks/baked text/wrong subjects (12 files), P1 Western stock/AI on hero, services, menu and 14 blog covers, P2 47 disclosed-AI academy/blog images, OG duplicates, cleanup list; 94 prompts saved with filenames/alt |
| T65 | Meta descriptions + hero intro paragraphs rewritten for search intent, grammar and length | 🟡 | Albin | M | Deploy | Not committed/released | 62 sitemap URLs: every meta description now 122–155 chars (lint allows 70–160; main phrase within the first 120 for mobile), no em dashes, menu prices only. All 16 template service pages get a written `heroIntro` (service, who it suits, menu price, time); template fallback no longer prints "Typically takes Varies by project" / "Starting at Custom Quote" or repeats the price. Static intros rewritten (services, blogs, about, gallery, contact, menu, best-salon, Kalpana, homepage H1 line); unsupported "best", "Top-rated" and "1000+ customers trust" removed from these lines. Balayage dropped from the colour description (not on menu); anti-aging copy states no price (no menu item). Keratin title shortened to 49 chars |

---

## 4. Content / new pages

| ID | Task | Status | Owner | Effort | Needs | Why pending | Notes |
|---|---|---|---|---|---|---|---|
| C01 | Build S8 hair botox page | 🟡 | Albin | L | Deploy | Not committed/released | `/services/hair-botox-treatment-chennai` built with 6 FAQs, 4 PAA questions, comparison table, aftercare, 2 real reviews; in sitemap; llms.txt updated |
| C02 | Build S3 perming page | 🟡 | Albin | L | Deploy | Not committed/released | Built — see T51; `/services/hair-treatment-chennai/hair-perming` |
| C03 | Build S2 saree draping page | ⬜ | Albin | L | T13 | Not started | — |
| C04 | Build S5 glutathione facial page | ⬜ | Albin | L | T13 | Not started | — |
| C05 | Build S7 keratin page | 🟡 | Albin | L | Deploy | Not committed/released | `/services/hair-treatment-chennai/keratin-treatment`: 62-char title, H1, canonical, Service + FAQPage (10) + BreadcrumbList, menu price table (partial ₹3,500+, full ₹7,000+, Nano Plastia, Hair Botox, &Done), 2–4 hours, 72-hour aftercare, colour-history guidance, ~1,550 rendered words; no brand named (client); general reviews (no keratin review yet). Linked from the parent and all 5 keratin blogs; in sitemap and `llms.txt` |
| C06 | Build S6 hydra facial page | ⬜ | Albin | L | T13 | Not started | Long-tail only |
| C07 | Upgrade S1 bridal page | ⬜ | Albin | L | Portfolio, style spokes | Not started | — |
| C08 | Upgrade S4 hair extension page | ⬜ | Albin | M | T10 | Not started | — |
| C09 | Upgrade S9 nail art page | ⬜ | Albin | M | Photos | Not started | — |
| C10 | Real before/after photos per service | ⛔ | Client | — | Phone shoot or budget | No budget; decided stock interim | Blocks full E-E-A-T |
| C11 | Named stylist E-E-A-T box + credentials | ⬜ | Both | S | Credentials from client | Not started | — |
| C12 | Blog cluster plan (1 post/cluster/month) | ⬜ | Albin | M | — | Not started | — |
| C13 | 40–60 word answer block on every service page | ⬜ | Albin | M | — | Not started | AI/snippet extraction |
| C14 | Visible "Last updated" on service pages | 🟡 | Albin | S | Deploy | Not committed/released | `updatedAt` rendered in service hero; currently set on hair botox |
| C15 | Publish 5 bridal makeup blog posts | 🟡 | Albin | L | Deploy | Not committed/released | Trial guide, HD vs airbrush, oily skin, dusky skin tones, South Indian bridal look; rewritten in human first-person voice; branded placeholder cover; built + in sitemap |
| C16 | Enforce content standards for all future writing | 🟡 | Albin | S | Deploy | Not committed/released | Rules added to `AGENTS.md` + this file; first-person founder voice, no AI tells, search-intent titles with hooks, broad + specific hashtags |
| C17 | Audit every price against the live menu | 🟡 | Albin | M | Deploy | Not committed/released | Fixed hair botox ₹7,000→₹8,000, keratin floor ₹3,000→₹3,500, hair-treatment cards, package prices and bridal FAQ; scan now reports 0 mismatches |
| C18 | AI-content audit of all blog posts | 🟡 | Albin | M | Deploy | Not committed/released | `npm run check:ai` scans content + descriptions + TL;DRs; all 19 posts score 100 |
| C19 | Humanizer pass on all 19 blogs | 🟡 | Albin | L | Deploy | Not committed/released | Full rewrite in first-person founder voice after loading humanizer-zh; removed filler intros, promo tails, forced lists and formulaic CTAs; thin posts expanded with factual sections; facts/prices/links preserved |
| C21 | Content map for the seven priority services | 🟡 | Both | S | Founder/team answers | Planning only; waiting on answers | v2 rebuilt from real searches: 6,906 Google India autocomplete suggestions (`docs/seo/research/google-autocomplete-india-2026-12-07.json`). `priority-services-content-map.md`: 37 sub-service pages (with real "price in chennai" evidence where seen), 102 blogs each quoting the real queries it answers (278 quotes verified verbatim against the raw file), Part 3 lists real questions to add to 8 published posts, plus a "not validated" list of draft ideas with no search evidence. `priority-services-founder-team-questions.md`: single merged list, 119 F/T questions incl. 17 raised by real searches. Titles 50–65 / ≤60 checked by script |
| C20 | Research, draft and integrate the latest five hair-cluster blogs | 🟡 | Albin | L | Deploy | Not committed/released | Final rewritten founder copy from `docs/seo/blog-content/` now lives in `data/blogData.ts` for all five posts; titles (60–64 chars), metas, key takeaways and bodies updated, FAQs/CTA converted to site HTML, 25 in-article `<figure>` placeholders kept with SEO `.webp` filenames, and external claims now link inline to FDA, OSHA, AAD, Inova, Keune, Keratin Complex/Research, MDPI, Wiley and PubMed plus a per-post Sources section. All 24 blogs now have chronological image folders `public/images/blog/blog-1` to `blog-24` (oldest first); the five recent posts live in `blog-20` to `blog-24` and keep their cover plus 5 section images, with all live and doc paths repointed. Menu prices verified against `app/menu/page.tsx`; build, typecheck and `check:seo` pass; `check:ai` 24 posts, 0 below 85 |

Page spec (must all be true or the page does not ship):
exact-match H1 · answer block · price table from /menu · who it's for/not for ·
real process + timings · aftercare · 8–10 FAQs + FAQPage schema · trust box ·
3–5 reviews · 1,200–2,000 words · links to parent hub + booking.

### Content Standards (apply to every blog, service page and sales page)

1. **Load the skills first:** `copywriting`, `content-strategy`, `seo-aeo-best-practices`, `ai-seo`.
2. **Original only.** No copying or light paraphrasing of competitors. No AI output published as-is.
3. **Human-written.** Specific details, uneven sentence rhythm, contractions, a clear point of view. Read every draft aloud.
4. **Founder voice.** Blog posts use first person ("I", "my chair", "I've seen"). Never write "I'm Kalpana" inside the body; the byline carries the name.
5. **No AI tells.** No "it's not X, it's Y", negation lists, trailing pile-ons, "The result?" reveals, stock openers, or em dashes in headlines and short copy.
6. **Supportable claims only.** No invented reviews, client stories, statistics, awards or certifications.
7. **Internal tags only (D10).** Blog tags are not displayed anywhere; they only drive related-blog matching and blog search. Give each post core service tags (`bridal`, `bridal makeup`, `hair care`, `hair styling`, `skincare`, `facial`, `makeup`) plus specific topic tags (`South Indian bridal makeup`, `jadai hairstyle`, `saree draping`); never add unrelated tags. No visible hashtags on any page.
8. **No detector promises.** Never claim text will pass AI detectors. Write to this standard, run the self-check, then publish.
9. **Titles = search intent + hook.** Lead with the exact phrase people search, then add a specific hook after a colon. Keep 50 to 65 characters. No clickbait the article cannot deliver.
10. **Prices from the menu only.** Every price must match `app/menu/page.tsx`. Never take prices from Google, competitors or other websites, and never guess. If a service has no menu price, omit it or ask.

---

## 5. Local SEO (highest leverage, non-code)

| ID | Task | Status | Owner | Effort | Needs | Why pending |
|---|---|---|---|---|---|---|
| L01 | Confirm GBP ownership/access | ⬜ | Client | S | Client access | Not provided yet |
| L02 | GBP categories + all services with prices | ⬜ | Client | M | L01 | — |
| L03 | GBP photos — 10+/week | ⛔ | Client | — | Photos | No budget |
| L04 | Review engine — 15–20/month, reply to all | ⬜ | Both | M | Process | Not started |
| L05 | Free citations: Justdial, Sulekha, Bing Places, Apple Business Connect | ⬜ | Client | M | NAP | Not started |
| L06 | Free vendor profiles: WedMeGood, WeddingBazaar, ShaadiSaga | ⬜ | Client | M | Business docs | Not started |
| L07 | NAP consistency audit | ⬜ | Both | S | — | Not started |
| L08 | Weekly Google Posts | ⬜ | Client | S | L01 | — |

---

## 6. Authority / links

| ID | Task | Status | Owner | Effort | Needs | Why pending |
|---|---|---|---|---|---|---|
| A01 | Partner links (photographers, boutiques, venues) | ⬜ | Both | L | Outreach list | Not started |
| A02 | 1 short before/after reel per service (YouTube) | ⛔ | Client | — | Photos/video | No budget |
| A03 | Press / paid listings | ⛔ | Client | — | Budget | None available |
| A04 | Instagram reels per service | ⬜ | Client | M | Content | Not started |
| A05 | Stats/data page for citations | ⬜ | Albin | M | Research | Not started |

---

## 7. AI search (AEO)

| ID | Task | Status | Owner | Effort | Needs | Why pending |
|---|---|---|---|---|---|---|
| AI01 | `llms.txt` published | ✅ | Albin | — | — | Verified in public/llms.txt |
| AI02 | Add S2–S8 to llms.txt after pages ship | ⬜ | Albin | S | C01–C06 | Pages don't exist |
| AI03 | `/pricing.md` machine-readable price list | 🟡 | Albin | S | Deploy | Built 2026-12-18: static route `app/pricing.md/route.ts` generated from `data/menuData.ts` (same data as `/menu`), `text/markdown`, `noindex`; linked from `llms.txt` and `<link rel=alternate>` on `/menu` |
| AI04 | Manual AI visibility baseline (ChatGPT/Perplexity/Gemini) | ⬜ | Both | S | — | Not started |

---

## 8. Measurement

| ID | Task | Status | Owner | Effort | Needs | Why pending |
|---|---|---|---|---|---|---|
| M01 | GSC baseline export | ⬜ | Both | S | GSC access | Not started |
| M02 | Rank tracker: 9 head + 30 long-tail | ⬜ | Albin | M | — | Not started |
| M03 | Monthly review-count delta | ⬜ | Client | S | L04 | — |
| M04 | CWV monitoring (GSC + Lighthouse) | ⬜ | Albin | S | T15 | — |
| M05 | Monthly indexation review | ⬜ | Both | S | — | — |

---

## 9. Indexation log (from GSC)

| ID | URL / group | Status | Owner | Effort | Action | Why pending |
|---|---|---|---|---|---|---|
| I01 | 10 old `/services/*` URLs (404) | 🔵 | Albin | S | 301s added (T05) | Awaiting deploy |
| I02 | `/services` — discovered, not indexed | ⬜ | Both | S | Request indexing after deploy | Crawl budget/authority |
| I03 | `/services/fashion-editorial-makeup-chennai` — discovered | ⬜ | Both | S | Request indexing; add content | Thin/authority |
| I04 | `/blogs` — crawled, not indexed | ⬜ | Albin | M | Differentiate + internal links | Quality signal |
| I05 | `/services/hair-extension-chennai` — crawled | ⬜ | Albin | M | Fix T10 + upgrade C08 | Quality signal |
| I06 | 2 blog posts — crawled | ⬜ | Albin | M | Interlink + refresh | Quality signal |
| I07 | `/favicon/favicon.ico`, `/favicon/site.webmanifest` | 🔵 | Albin | S | noindex header (T06) | Awaiting deploy |

---

## 10. Decision log

| ID | Date | Decision | Reason |
|---|---|---|---|
| D01 | 2026-10-29 | "Botox" = hair botox, not injectable | Menu item is a hair treatment; avoids medical/regulatory risk |
| D02 | 2026-10-29 | Stock images interim until real photos exist | No budget; documented as a quality cap |
| D03 | 2026-10-29 | No paid SEO/ads budget | Client constraint |
| D04 | 2026-10-29 | Flat URLs `/services/{slug}-chennai` | Matches existing pattern; reuses data/sitemap/footer automatically |
| D05 | 2026-10-29 | No area pages until unique content per area exists | Avoid doorway pages |
| D06 | 2026-10-29 | Images organised under `/images/{brand,hero,about,team,services,gallery,blog,ui}` | Keyword-rich filenames; 1:1 placement preserved. Unused assets moved to `_archive/public` (outside deploy) |
| D07 | 2026-10-29 | Deleted redundant images; kept only `_archive/public/raw-uploads` + `backup-images` | Client requested cleanup; originals retained, duplicate stock removed |
| D08 | 2026-10-30 | `app/menu/page.tsx` is the only pricing source | Menu confirmed correct by client; no external, competitor or guessed prices |
| D09 | 2026-12-03 | Remove the separate hairstyling academy course | Client request; hairstyling is already taught in the 16-day makeup masterclass, so a second course page cannibalises it. `/academy/hairstyling-course-chennai` 301s to the makeup course |
| D10 | 2026-12-16 | Hide all hashtags; keep blog tags for internal use only | Client request. Blog `tags` still drive related-blog matching (`getRelatedBlogs`) and blog search; visible hashtag pills removed from service, blog and course pages; course `hashtags` field and `lib/hashtags.ts` deleted because nothing else used them |

---

## 11. Do not do

- Do not present stock images as client work or "our portfolio".
- Do not create near-duplicate area or service pages to chase keywords.
- Do not add `AggregateRating` from invented reviews — real Google reviews only.
- Do not mark a task ✅ without verification evidence.
- Do not target injectable botox / medical claims.
- Do not mass-generate AI content for the new pages.

---

## 12. Update protocol

1. Read this file before any SEO task.
2. Pick task IDs; change status to 🔵 when starting.
3. On completion, set ✅/🟡 and add the date + evidence (file:line, URL, GSC screenshot name, curl output).
4. Add a row to the Change Log for every status change.
5. If blocked, set ⛔ and write the exact unblock condition.
6. Never delete rows.

### Cadence
- Daily: deploy + verify.
- Weekly: GBP post, reviews, citations, one content task.
- Monthly: indexation review, rank check, CWV, AI visibility.

---

## 13. Related docs (reference only — this file wins)

- docs/archive/ANAPLAK_SEO_AUDIT_REPORT.md
- docs/archive/SEO_IMPLEMENTATION_SUMMARY.md
- docs/archive/COMPREHENSIVE_1500_KEYWORDS.md
- docs/archive/PAGE_METADATA_OPTIMIZATION.md
- docs/archive/seo-audit-2026/ , docs/archive/seo-implementation/
- docs/seo/planning/page-build-todo.md — status for every live and planned page
- docs/seo/planning/priority-services-content-map.md — search evidence for planned URLs and blogs
- docs/seo/planning/priority-services-founder-team-questions.md
- docs/seo/planning/unverified-content.md
- docs/seo/planning/review-policy.md
- docs/seo/opportunities/README.md
- docs/seo/opportunities/commercial-pages.md
- docs/seo/opportunities/local-pages.md
- docs/seo/opportunities/trust-and-support.md
- docs/seo/opportunities/seasonal-pages.md
- docs/seo/audits/academy-seo-audit-2026-12-04.md
- docs/seo/audits/site-seo-audit-2026-12-04.md
- docs/seo/research/google-autocomplete-india-2026-12-07.json

---

## 14. Change log

| Date | Task | From → To | Note |
|---|---|---|---|
| 2026-10-29 | — | — | Tracker created |
| 2026-10-29 | T01–T08 | ⬜ → 🟡 | Implemented locally in earlier session; build + typecheck passed; not deployed |
| 2026-10-29 | T20 | ⬜ → 🟡 | 110 images moved/renamed into keyword folders; 111 references verified; build, typecheck, check:seo passed; not deployed |
| 2026-10-29 | T21 | ⬜ → 🟡 | 15 redundant images deleted; `_archive/public/unused` removed; raw-uploads + backup-images kept; build, typecheck, check:seo passed |
| 2026-10-29 | T09 | ⬜ → 🟡 | 40 over-length titles/descriptions corrected across service pages + layouts; audit returns 0 |
| 2026-10-29 | T10 | ⬜ → 🟡 | Empty-array fallback fixed; review section restored on hair-extension, hair-colouring, fashion-editorial |
| 2026-10-29 | T13 | ⬜ → 🟡 | parent/isSubpage/updatedAt added; parent-aware breadcrumbs + schema; subpages filtered from hub grid and footer |
| 2026-10-29 | C01 | ⬜ → 🟡 | Hair botox page added; build shows the new static route; llms.txt updated |
| 2026-10-29 | T11 | ⬜ → ⛔ | Blocked: live `/api/reviews` returns `REQUEST_DENIED`; cannot emit verified AggregateRating |
| 2026-10-29 | C15 | ⬜ → 🟡 | 5 bridal blog posts added, built and sitemapped; llms.txt updated |
| 2026-10-29 | C14 | ⬜ → 🟡 | `updatedAt` support added to service pages; set on hair botox |
| 2026-10-29 | T22 | ⬜ → 🟡 | Gallery image captions/categories removed; neutral alt text; metadata broadened |
| 2026-10-29 | C15 | update | 5 bridal blogs switched to branded 1200×630 placeholder cover; 5 unused covers removed |
| 2026-10-29 | T23–T25 | ⬜ → 🟡 | AI summary bar, TL;DR for all 19 posts, and Google Preferred Source button added; build verified |
| 2026-10-29 | T26 | ⬜ → 🟡 | Related Guides + hashtags added to 11 service pages; internal links to matching blog posts; build + check:seo passed |
| 2026-10-29 | T26 | update | Hashtags now use service/blog keywords; generic tags (bridal, hair care, hair styling, facial, skincare) filtered out |
| 2026-10-29 | C15 | update | Last 5 bridal blogs rewritten in first person; self-name mentions removed; build + check:seo passed |
| 2026-10-30 | C16 | ⬜ → 🟡 | Content standards added to `AGENTS.md` and tracker; skills, originality, human voice, AI-tell bans, hashtag rules |
| 2026-10-30 | C15 | update | 5 bridal blogs humanised: founder first person, AI tells removed, specific hashtags retained; build + check:seo passed |
| 2026-10-30 | T26/C16 | update | Hashtag rules corrected: broad keywords (#bridal, #hair care, #skincare) and specific keywords both included; generic blocklist removed |
| 2026-10-30 | C16 | update | Title rule added (search intent + hook, 50–65 chars); 7 blog titles rewritten; brand suffix removed from blog metadata |
| 2026-10-30 | C16 | update | Bridal service copy aligned: saree draping ₹2,000 add-on + pre-pleating FAQ; conflicting "included" wording removed |
| 2026-10-30 | C17 | ⬜ → 🟡 | Full price audit vs menu: hair botox, keratin floor, hair-treatment cards, packages and bridal FAQ corrected; 0 mismatches remain |
| 2026-10-30 | C18 | ⬜ → 🟡 | `check:ai` added; 19 blogs cleaned of banned phrases, stock openers and 157 em dashes; all score 100 |
| 2026-10-30 | C19 | ⬜ → 🟡 | Humanizer-zh skill loaded; all 19 blogs rewritten in first-person voice with filler, promo tails and formulaic structure removed; build + checks pass |
| 2026-10-30 | T27 | ⬜ → 🟡 | Consultation CTA added inside every blog TL;DR, linked to the booking page |
| 2026-10-30 | T28 | ⬜ → 🟡 | Blogs page paginated at 9 per page with numbered controls and newest/oldest/A–Z/Z–A sort |
| 2026-10-30 | T29 | ⬜ → 🟡 | Five bridal blog covers renamed to keyword filenames; placeholder removed |
| 2026-10-30 | T29 | fix | Three covers had not been overwritten and were showing old gallery photos; all five now use the same 1200×630 branded placeholder |
| 2026-10-30 | T29 | update | User replaced all five covers; renamed to `*-2026.webp` to bust the image cache, fixed the South Indian filename typo, cleared `.next/cache/images`, rebuilt |
| 2026-10-30 | C15 | update | Dates set in order: trial 26 Oct, HD vs airbrush 27, oily skin 28, dusky skin 29, South Indian 30 |
| 2026-11-16 | T30 | ⬜ → 🟡 | NAP/socials centralised in `data/businessInfo.ts`; schema uses legal GBP name; build, `tsc --noEmit` and `check:seo` pass. Note: `npm run lint` cannot run because `eslint` is not installed in this repo |
| 2026-11-16 | T31 | ⬜ → 🟡 | Host-based 301 added for `www` (path + query preserved) plus nginx snippet; local `curl -I -H "Host: www…"` returns `301 location: https://anaplakartandglamsalon.com/about`; no `www` internal links or canonicals remain |
| 2026-11-16 | T32 | ⬜ → 🟡 | JSON-LD moved from `next/script` to server-rendered tags; BeautySalon name = "Anaplak Art And Glam Salon", @id `#salon`, hasMap, socials, areaServed; removed unsupported `award`; build + typecheck pass; raw HTML verified |
| 2026-11-16 | T33 | ⬜ → 🟡 | Homepage now targets Maduravoyal + bridal with its own title/desc/OG; hero content and structure left unchanged after review; Chennai page owns city-wide terms; `/` 59/141 chars, `/best-salon-in-chennai` 57/124, no duplicate `<title>` |
| 2026-11-16 | T34 | ⬜ → 🟡 | `/salon-in-maduravoyal` built with address, map, directions, services, nearby areas, reviews and FAQ schema; linked from homepage, footer, service pages and Chennai page; in sitemap; title 60 chars |
| 2026-11-16 | T35 | ⬜ → 🟡 | `/services/hair-spa-chennai` added from the existing service template with menu prices, 7 FAQs, Service/FAQPage/Breadcrumb schema, related services and blog links; blog post links back; in `/services` and sitemap |
| 2026-11-16 | T36 | ⬜ → 🔴 | Review fetching wired to Places API (New) with hourly revalidation and site-review fallback; Google returns `REQUEST_DENIED` / `403 PERMISSION_DENIED`, so live data is blocked until Places API (New), billing and server key access are enabled. No review schema added |
| 2026-11-16 | T37 | ⬜ → 🟡 | 15 real reviews from the client's xlsx replace the old samples; dates and services shown; homepage, Maduravoyal, bridal, engagement and hair spa pages updated; build + typecheck pass |
| 2026-11-16 | T38 | ⬜ → 🟡 | `publisher.js` and Preferred Source UI removed (T25 cancelled); gallery paginates 12 at a time, first image priority, q65 grid thumbnails; about/kalpana hero priority; header icon preloads removed; build + typecheck pass; local Lighthouse 67–75, needs a preview re-run |
| 2026-11-16 | T39 | ⬜ → 🟡 | `npm run check:titles` added (crawl sitemap → title/description/H1/heading order); all 105 issues fixed at source; rebuilt and re-crawled 44 pages with 0 issues |
| 2026-11-16 | T40 | ⬜ → 🟡 | Sitemap rebuilt with real per-page dates (blog publish dates, service `updatedAt`, file mtime); 44 URLs, 35 distinct lastmods, no www; robots sitemap confirmed |
| 2026-11-16 | T41 | ⬜ → 🟡 | Final QA report written; build, typecheck, `check:seo`, `check:ai` (0 below 85) and `check:titles` (0 issues) pass; Lighthouse 60–86 locally; live reviews blocked by Places API permission; `npm run lint` unavailable (no eslint) |
| 2026-11-16 | T36 | 🔴 → ➖ | Live review fetch cancelled per client; static reviews only, API route and `lib/googleReviews.ts` removed |
| 2026-11-16 | T42 | ⬜ → 🟡 | Visible TODO tokens removed from the Maduravoyal page; client-only facts tracked in “Open client inputs” |
| 2026-11-16 | T43 | ⬜ → 🟡 | ESLint + Next config installed; `npm run lint` exits 0 (16 warnings, 0 errors) |
| 2026-11-16 | T44 | ⬜ → 🟡 | Docs cleaned: 13 obsolete files deleted, 18 historical files moved to `docs/archive/`, tracker references updated |
| 2026-11-16 | T45 | ⬜ → 🟡 | PAA export grouped into sub-service, academy and blog title plans; 26 sub-service, 13 academy and 22 blog titles; unverified facts listed for the founder |
| 2026-11-16 | T46 | ⬜ → 🟡 | Non-PAA opportunities documented: hubs, packages, trust pages, three area pages, seasonal campaigns and off-page local work, with priority and exclusion rules |
| 2026-11-16 | T47 | ⬜ → 🟡 | Founder questionnaire created: 112 questions across 14 sections, blocking items marked, eight minimum unblockers listed |
| 2026-11-16 | T47 | update | Founder trimmed the list; file now has 71 questions in the `2.1, question → destination.` format with no headings |
| 2026-11-16 | T48 | ⬜ → 🟡 | Page build to-do created; keratin ready, perming blocked on seven answers, URL pattern undecided |
| 2026-11-16 | T49 | ⬜ → 🟡 | Review relevance policy shipped: cluster-based filtering, non-Kalpana staff names excluded, bridal now shows one relevant review, duplicates removed; build/lint pass |
| 2026-11-16 | T49 | update | Anto confirmed as a client; reviewer names no longer checked, only review text. Santhosh Anto restored on general/haircut pages, still excluded from bridal by cluster |
| 2026-11-23 | T49 | update | Replaced all hardcoded testimonials with the 16 client-filtered reviews mapped by service; unmatched sections hidden; no non-Kalpana staff text |
| 2026-11-23 | T49 | update | Added general fallback for services with no exact review; fallback reviews must not mention any service |
| 2026-11-23 | T50 | ⬜ → 🟡 | Academy hub and 4 course pages built with durations, syllabus, fee-on-request CTA, certificate, internship and Course schema; sitemap 49 URLs; check:titles 0 issues |
| 2026-11-23 | T50 | update | Academy added to the desktop and mobile navbar; nav spacing tightened at lg so seven items fit |
| 2026-11-23 | T51 | ⬜ → 🟡 | Perming page built from confirmed facts: any curl type, partial/full, pre-care/aftercare, avoid after any hair treatment; sitemap 50 URLs |
| 2026-11-26 | T52 | ⬜ → 🟡 | Perming blog published at /blogs/hair-perming-chennai-guide; AI score 100; linked from the perming page; sitemap 51 URLs |
| 2026-11-26 | T53 | ⬜ → 🟡 | Four planned blogs published; fixed the AI checker CRLF slicing bug so each post is scored on its own content; check:ai 24 posts, 0 below 85 |
| 2026-11-26 | T54 | ⬜ → 🟡 | Header image prompts written for the five hair posts; Indian casting, 16:9, no text or watermark |
| 2026-11-26 | T54 | update | Five client-supplied images renamed to SEO filenames, mapped to the five hair posts, verified 200 through the image optimiser |
| 2026-12-01 | C20 | ⬜ → 🟡 | Created five researched hair-cluster review drafts in `docs/seo/blog-content/`; each has 900–1,300 body words, title/meta checks, source list, 5 section image prompts, FAQs and internal links. Menu prices verified against `app/menu/page.tsx`; keyword-volume comparison for “perm vs curling iron/tong” could not be retrieved because the OpenSEO account has insufficient credits. Drafts need founder/client review and human editing before any site integration |
| 2026-12-01 | C20 | update | Integrated all five drafts into the live blog data at their existing slugs; stripped `[Sx]` citations and the visible `[CLIENT]` token, kept first-person voice, converted CTAs/FAQs to the site HTML pattern, and added 25 in-article `<figure>` placeholders using SEO `.webp` filenames from the image prompts. Generated neutral placeholder assets in `public/images/blog/`. Verification: `npm run build` pass, `npx tsc --noEmit` pass, `npm run check:seo` pass, `npm run check:ai` 24 posts / 0 below 85 |
| 2026-12-01 | C20 | update | Rewrote all five `docs/seo/blog-content/` drafts as final founder first-person copy after loading copywriting, content-strategy, seo-aeo-best-practices and ai-seo. Each file now holds title, meta, key takeaways, post HTML with 6 figures, 7–8 FAQs, closing CTA, broad + specific hashtags and editor notes; original research, sources and image prompts kept in `docs/seo/blog-content/research/`. Perming copy now states the confirmed "no perm after any hair treatment" rule and 3–6 month duration; unsupported "service page says 48 hours" claim removed. Check (check:ai rules run on the drafts): titles 60–64 chars, metas 132–141, 0 banned patterns, 0 em dashes, no sentence over 22 words, 860–1,030 body words, all 30 image paths exist, prices match `app/menu/page.tsx`. Not yet copied into `data/blogData.ts`; founder questions listed in each file's editor notes |
| 2026-12-01 | C20 | update | Copied the final rewritten copy into `data/blogData.ts` for all five posts and replaced the earlier draft bodies. Title, description and TL;DR now match each rewritten file; FAQ and closing CTA use the site's extractable HTML pattern. Added inline hyperlinks on external claims (FDA, OSHA, AAD, Inova, Keune, Keratin Complex/Research, MDPI, Wiley, PubMed) and a `Sources` section per post. Verification: `npm run build` pass (59/59 static pages), `npx tsc --noEmit` pass, `npm run check:seo` pass, `npm run check:ai` 24 posts / 0 below 85; built HTML confirms FAQPage schema, `Sources` and outbound links on all five |
| 2026-12-01 | C20 | update | Reorganised the five posts' images into per-blog folders: `public/images/blog/blog-1` (perming), `blog-2` (partial vs full), `blog-3` (aftercare), `blog-4` (coloured hair) and `blog-5` (perm vs tong), each with its cover plus 5 section images. Repointed the `image` field and every in-content `<figure>` in `data/blogData.ts`, plus the five `docs/seo/blog-content/` source files and the header-image prompt plan. Verified 0 stale `/images/blog/<file>` paths, 49/49 referenced blog images exist, built HTML uses the new folders, and build/typecheck/`check:seo`/`check:ai` pass |
| 2026-12-01 | C20 | fix | Corrected the folder numbering to follow the blog list from the first (oldest) post. All 24 blogs now have a folder in `public/images/blog/` numbered chronologically: `blog-1` = bridal-makeup-trends-2026 (2026-04-04) through `blog-24` = hair-perming-chennai-guide (2026-11-26). Moved every cover into its matching folder; the five recent posts (blog-20 to blog-24) also carry their 5 section images. Repointed `data/blogData.ts` image fields and figures, the five `docs/seo/blog-content/` files, the header-image prompt plan, and the two app pages that referenced the bridal cover. Verified 24 folders, 0 root-level files, 0 stale paths, all referenced images exist, built HTML matches, and build/typecheck/`check:seo`/`check:ai` pass |
| 2026-12-01 | C20 | update | Added an "Image generation prompts" section at the end of all five `docs/seo/blog-content/` files (6 prompts each, 30 total), taken from the research drafts. Section labels renamed to the new H2s and header filenames corrected to the live `*-2026.webp` names; every prompt filename matches an image used in that post |
| 2026-12-01 | C20 | update | Replaced the blog-20 (`perm-vs-curling-tong`) placeholders with the six newly supplied images: deleted the five placeholder section files, archived the previous cover to `_archive/public/backup-images/perm-vs-curling-tong-chennai-2026-old-cover.webp`, and renamed the new images into the existing cover plus five SEO section filenames (methods, cost, humidity, heat styling, event set). No code paths changed because the target filenames are the same; image cache cleared; build, typecheck and `check:seo` pass |
| 2026-12-01 | C20 | update | Replaced the blog-21 (`keratin-on-coloured-hair`) placeholders with the five newly supplied images: deleted the five placeholder section files and renamed the new images into the existing SEO filenames. Mapping: colour history = mirror reflection portrait, service order = stylist with smartphone/card, strand test = glossy hair close-up, bond care = stylist with shampoo/oil, checklist = salon portrait with helmet/scarf. Existing cover kept. Image cache cleared; build, typecheck and `check:seo` pass |
| 2026-12-01 | C20 | update | Replaced the blog-22 (`keratin-aftercare-first-72-hours`) placeholders with the supplied images and fixed the cross-folder mix-up: archived the old cover and set the new 16:9 glossy-waves image as the cover; first-wash timing = stylist checking a strand, loose hair = guest with loose waves, helmet = helmet/scarf portrait moved over from blog-21, shampoo/oil = conditioner-bottle consultation, first wash = stylist with product bottle. In blog-21, the colour-swatch image moved to the service-order slot and the smartphone/card image moved to the checklist slot, so both posts now match their sections. Image cache cleared; build, typecheck and `check:seo` pass |
| 2026-12-01 | C20 | update | Replaced the blog-23 (`partial-vs-full-keratin`) placeholders with the supplied images: deleted the five placeholders, archived the old cover, and set the new 16:9 clipboard-comparison image as the cover. Section mapping: partial coverage = stylist parting a section, comparison = stylist and guest discussing the hair, full coverage = combing through the full length, grow-out = sectioning at the roots, product questions = stylist with product bottle and notes. Image cache cleared; build, typecheck and `check:seo` pass |
| 2026-12-01 | C20 | update | Replaced the blog-24 (`hair-perming-chennai-guide`) placeholders with the supplied images: deleted the five placeholders, archived the old cover, and set the new 16:9 curl-tools consultation image as the cover. Section mapping: hair history = curl consultation, rods/process = half-rods styling scene, curl patterns = tong-shaped curl demonstration, first weeks = finished soft-curl look, colour history = guest and stylist examining a curl. All five recent posts (blog-20 to blog-24) now contain six real images each and no placeholder files. Image cache cleared; build, typecheck and `check:seo` pass |
| 2026-12-01 | C20 | update | Added a visible AI-generated disclosure tag to all 30 images across blog-20 to blog-24 (cover + 5 section images each). Tag sits bottom-right on a translucent black pill with white text, sized to the image; 30 distinct phrasings were used so no two images share the same tag text. Originals were backed up to `_archive/public/backup-images/pre-ai-tag/` before tagging. Two source files were temporarily locked by the running dev server; tagged copies were made and then renamed back to the original SEO filenames once the lock cleared. Image cache cleared; build, typecheck and `check:seo` pass. Restart the dev server or hard-refresh to see the tags if an old optimised image is cached |
| 2026-12-01 | C20 | update | Changed the AI disclosure to one uniform tag across all 30 blog-20 to blog-24 images: "Image generated by AI", bottom-right on a smaller translucent pill (about 18–20px text, reduced padding and margin). Rebuilt each image from the pre-tag originals in `_archive/public/backup-images/pre-ai-tag/` so the earlier varied tags were not stacked. Image cache cleared; build, typecheck and `check:seo` pass |
| 2026-12-01 | C20 | fix | Browser and Next image optimizer were still serving the pre-tag images because the filenames never changed. Added a `?v=2` cache-busting query to all 30 blog-20 to blog-24 image URLs in `data/blogData.ts` (5 covers + 25 in-content figures); built HTML now has 0 unversioned refs. Image cache cleared and build passes. Requires a hard refresh (Ctrl+Shift+R) or dev-server restart to load the new URLs |
| 2026-12-01 | C20 | fix | Fixed the cache-buster regression: a shell-expanded `$1` had replaced the image paths with bare `?v=2`, breaking `next/image`. Restored all 30 paths from the `docs/seo/blog-content/` Post HTML and cover fields, then re-applied `?v=2`. Added `images.localPatterns` in `next.config.mjs` to allow `?v=2` for `/images/blog/**` while keeping other local images on the default empty search. Cleared the corrupted `.next/dev` types generated by the running dev server. Build, typecheck and `check:seo` pass; built blog HTML has 23 versioned refs and 0 bare `src="?v=2"`. Restart the dev server so the new `next.config.mjs` takes effect |
| 2026-12-02 | C20 | audit (no status change) | Full audit of the five hair-cluster posts. Pass: titles 60–64, metas 132–141, all prices match `app/menu/page.tsx`, `check:ai` 100 on all five, `check:seo` pass, `tsc` pass, 0 em dashes, 7–8 FAQs each, all 30 images exist. Open: MDPI source mislabelled as "Indian Journal of Dermatology, 2015" (it is *Cosmetics*, MDPI, 2016); Draelos textbook cited via an unofficial PDF host; Keune manual link returns no PDF; FDA link not verifiable by script; FAQ H3 nested under the "Sources" H2; `dateModified` = `createdAt`; hub shows only 3 of the 9 mapped posts; hair-styling/hair-colouring pages do not list the related new posts; `llms.txt` still lists 19 posts; blog-21 16:9 image tagged 1200×800; partial-vs-full has no core hashtag. Not fixed yet |
| 2026-12-02 | C20 / T14 / AI02 | fix | Applied the audit fixes. Sources: MDPI relabelled (Alessandrini & Piraccini, *Cosmetics*, 2016, confirmed via Crossref); Draelos textbook PDF and its "1–2 days" claim removed (wash timing now given per product); broken Keune link and the "two weeks" / "manual I've read" claim removed; FDA PDF (served the wrong file) replaced by the FDA page "Hair Smoothing Products That Release Formaldehyde When Heated" (verified, says ask your salon); humidity claim re-sourced from the Wiley composites paper (off-topic) to the Breakspear 2024 bond review (DOI confirmed); unused AAD/BaByliss sources removed. Henna: perming post now says henna can react unpredictably with some perm formulas (compound henna, metallic salts), so the exact product is checked and strand-tested first; matching FAQ added. Structure: FAQ is now an H2 and Sources sits after it in all five. ~13 sentences over 20 words split; FAQ voice made first-person; partial-vs-full links `/services/hair-treatment-chennai`; `hair care` tag added to perming and partial-vs-full; blog-21 16:9 figure set to 1200×675; CTA text/WhatsApp mismatches fixed. Code: `updatedAt` field + `dateModified`/`og:modified_time` + visible "Updated" date; author schema `url` → `/kalpana`; breadcrumb step 3 = post title (visible and schema); OG image no longer hard-codes 1200×630; tables wrapped for horizontal scroll on mobile; service template shows up to 6 related guides; perm-vs-tong added to hair-styling, keratin-on-coloured-hair to hair-colouring; `llms.txt` lists all 24 posts with URLs. Verified: `tsc` pass, `check:ai` 24 / 0 below 85 (five posts 100), `check:seo` pass, `npm run build` pass; built HTML shows FAQPage on all five (perming 9 Q), dateModified 2026-12-02, FAQ→Sources order, and all five posts linked from the hair-treatment page. Still open: `bk_src=GMAPS110` on blog booking links (needs a website source code from Welns); `createdAt` dates left as planned sequence and should be set to real dates at deploy; `docs/seo/blog-content/` copies not re-synced |
| 2026-12-02 | M (booking attribution) | fix | Website booking links no longer send `bk_src=GMAPS110` (the Google Maps source), which had counted every website booking as a Maps booking in Welns. `businessInfo.bookingUrl` is now the plain Welns page, built from `WELNS_BOOKING_PAGE` + optional `WEBSITE_BOOKING_SOURCE` (empty until Welns issues a website code; open client input #4). The 23 hard-coded blog CTA links now use `${businessInfo.bookingUrl}`; `llms.txt` and the `docs/seo/blog-content/` drafts updated. Added `components/blog/BlogLinkTracker.tsx` so booking/WhatsApp links inside blog bodies fire `booking_click` / `whatsapp_click` (with `link_url`, `link_text`, `link_placement: blog_inline`, `blog_slug`, `page_path`); `TrackLink`, header and hero events now also send `link_url` + `page_path`. Verified: `tsc` pass, `check:ai` 0 below 85, `check:seo` pass, `npm run build` pass, 0 `GMAPS110` in built HTML, lint 0 errors. Keep GMAPS110 only on the Google Business Profile booking button. GTM: create triggers/variables for the new dataLayer keys if they should appear in GA4 |
| 2026-12-03 | T55 | ⬜ → 🟡 | Content plan for the four academy pages written from the three client flyers (makeup masterclass, saree draping Batch 2, nail art Batch 2). Flyers conflict with the live pages: makeup 15 → 16 days, nail art 7 → 5 days, saree certificate is "of participation", saree modules differ; makeup Dec batch (1–22 Dec) already started. No fee published (none on the menu). Title/meta lengths checked by script; 0 em dashes. Not built: waits on founder answers in section 0 of the plan |
| 2026-12-03 | T55 | removed | Deleted the separate hairstyling course route and its `courseData` entry; hub now lists three courses; 301 added from `/academy/hairstyling-course-chennai` to `/academy/makeup-course-chennai`; makeup related links now point to the hair styling service instead of the removed course. Verification: `npx tsc --noEmit` pass, `npm run build` pass, `npm run check:seo` pass, `npm run check:titles` 3 fewer academy pages and 0 academy issues |
| 2026-12-03 | T55 | built | Founder decisions applied: 16-day makeup bridal masterclass, 5-day nail art, saree flyer techniques plus certificate of participation, products on makeup only, no batch dates, no images yet. Rebuilt `data/courseData.ts`, `components/course-detail-page.tsx` and the `/academy` hub copy; per-course FAQs replace the shared set; `educationalCredentialAwarded` is now per course. Deleted the generic internship FAQ. Verification: `npx tsc --noEmit` pass, `npm run build` pass (all four routes static), `npm run check:seo` pass, `npm run lint` 0 errors, `npm run check:titles` 55 pages / 4 pre-existing blog title warnings. Images and deploy still open |
| 2026-12-03 | T55 | images | Organised the 17 supplied images into `public/images/academy/{makeup-course,nail-art-course,saree-draping-course}/` with SEO filenames, resized to 1600×900 (hero), 1200×630 (OG) and 1200×800 (content), converted to WebP q82, and baked the "Image generated by AI" tag bottom-right on every file. Wired hero, OG/Twitter, curriculum, complimentary, practice, included and gallery placements; makeup page also uses the four freed hairstyling images in an "Inside the hairstyling module" gallery. Added hub card images. Verification: `npx tsc --noEmit` pass, `npm run build` pass, 17/17 academy image refs exist and the optimizer returns 200, `check:seo` pass, `check:titles` 54 pages / 4 pre-existing blog warnings |
| 2026-12-03 | T56 | ⬜ → 🟡 | Academy hub and three course pages redesigned (frontend-design + copywriting skills loaded). No content or schema changes; hub WhatsApp message updated to the current three courses. First pass cropped hero/hub images and cut off the AI disclosure tag; fixed by rendering all images at native ratio. Verified: `tsc` pass, eslint 0 issues on changed files, `npm run build` 58/58, `check:seo` pass, `check:ai` 24 / 0 below 85; Playwright screenshots at 1440 and 390 px show no layout breaks and visible AI tags |
| 2026-12-03 | T55 | ui | Ran Playwright across 360×740, 390×844, 768×1024, 1366×768 and 1920×1080, plus 320×568, 1024×768 and 1280×800 edge checks. Fixed found issues: header phone/social/menu controls now meet 44px tap height, desktop nav links have a 44px hit area, the mobile menu gained `overflow-y-auto` so the last social row is reachable on short screens, and the floating WhatsApp button dropped from `z-[9999]` to `z-[65]` so it no longer sits on top of the open menu. No horizontal overflow, console errors or broken visible images. Content unchanged. Verification: `npx tsc --noEmit` pass, `npm run build` pass, `check:seo` pass |
| 2026-12-04 | T57 | ⬜ → 🟡 | Academy SEO audit run on a local production build. Fixed robots `/_next/` block, Course schema online claim, hub OG image size and missing academy info in llms.txt. Verified: rendered robots.txt, JSON-LD parses, one H1 per page, 301 single hop, build + check:seo + check:titles |
| 2026-12-04 | T57 | founder answers | Founder confirmed offline classes only, internship available, batches and timings on request. Hub facts, three shared course FAQs (+FAQPage schema), saree "Classes" fact and llms.txt updated; online/weekend claims removed. tsc, eslint, build, check:seo, check:titles pass |
| 2026-12-04 | T58 | ⬜ → 🟡 | Site-wide audit of the 50 non-academy pages. Fixed orphans (hair botox, best-salon-in-chennai), /about FAQ answers missing from HTML, OG images (logo and multi-MB portrait photos replaced with 1200×630 cards), missing og:url, weak link text, invalid button/link nesting, unlabelled contact icons. Verified by re-crawl: all non-blog OG 1200×630, og:url = canonical everywhere, no broken links; tsc, build, check:seo, check:titles pass |
| 2026-12-04 | T56 | captions | Gallery photos on the makeup and nail course pages now carry an HTML caption (title + one line) in the top-left, clear of the bottom-right "Image generated by AI" tag. New optional `caption` field on `CourseImage`. tsc, eslint, build pass; checked by screenshot at 1440 px and 390 px |
| 2026-12-04 | T56 | layout pass | Course pages tightened (section padding cut ~30%; page heights: makeup 8070→7076 px, nail 6154→4829, saree 5179→4539). Added one mild motif (fine pleat/strand lines) plus soft pink/sage glows. Overview now has an "Enquire now" card (WhatsApp + call) on the right. FAQs redesigned: sticky left panel with WhatsApp CTA, questions as a two-column card grid. Saree page: six numbered technique cards with short definitions (from existing FAQ copy) and a three-step "How the day runs" flow. Modules, complimentary classes and audience shown as cards. Copy, metadata and schema unchanged apart from the new saree step text. tsc, eslint, build, check:seo pass; checked at 1440 px and 390 px |
| 2026-12-03 | T55 | ui | Second Playwright pass on the three course pages at 390, 768, 1366 and 1920. Fixed: nail gallery left an empty third column with only 2 images (now 2 columns at lg), related-section heading was 24px against 30–36px elsewhere (now uses SectionHeading), saree callout image rendered above its heading on mobile (DOM reordered, image stays left on desktop), and an odd FAQ count left a dangling half-width card (last odd FAQ now spans 2 columns at md+). Rechecked 320, 768 and 1024: no horizontal overflow, no console errors. `tsc`, `build`, `check:seo` pass. Content unchanged |
| 2026-12-04 | T56 | UI fixes | "Enquire now" is now a single button beside the overview heading (card removed); decorative pleat lines and glows removed. Playwright check across makeup/nail/saree at 390/768/1024/1440 px fixed: button heights unified to 54 px, alternating section backgrounds now follow render order, odd last cards span the row (facts, audience, modules, FAQs), sticky curriculum/FAQ columns were offset 124 px and never stuck because sections had overflow-hidden (removed; now aligned and stick at 128 px), curriculum button label shortened to stop wrapping at 1024 px. No horizontal overflow, broken images or console errors. tsc, eslint, build, check:seo pass |
| 2026-12-04 | C20 | update | Replaced inline external citations and the end-of-post "Sources" list with data-driven, per-section source cards. New `lib/blogSources.ts` reads the new `sources` field on each Blog and injects a mild-green, high-contrast `aside.blog-source` after the relevant H2, so a card appears only where that section has a source. External source links were removed from prose (internal links stay as hyperlinks); source name, publisher/year and domain are plain text. Applied to the five hair-cluster posts: 14 cards (perming 3, partial-vs-full 1, aftercare 4, coloured-hair 3, perm-vs-tong 3). CTAs and business references now use "us/our" (e.g. message us, ask us, our salon, our menu) while the founder narrative stays first person. Verified: `npx tsc --noEmit` pass, `npm run build` pass, `npm run lint` 0 errors (17 pre-existing warnings), `npm run check:seo` pass, `npm run check:ai` 24 posts / 0 below 85, `check:titles` 54 pages with only the 4 known title notices; built HTML has 0 external source hrefs and the expected card counts |
| 2026-12-07 | C21 | ⬜ → 🟡 | Researched search questions for the seven priority services (web: PAA patterns, Indian beauty publishers, brand FAQs). Wrote `priority-services-content-map.md` (37 sub-service pages, 98 blog titles) and `priority-services-founder-team-questions.md` (78 questions, F/T split). Titles and cross-references checked by script. No pages built |
| 2026-12-07 | C21 | update | v1 titles were partly from `blog-posts.md` and memory, so the plan was rebuilt from real searches. `find-skills` checked first: reddit-research needs a paid reddapi key, open-seo needs OpenSEO credits (none), Reddit blocks automated access. Used Google India autocomplete instead (50 seeds × 22 patterns). Content map v2: 102 blogs with verbatim query evidence, 13 draft ideas moved to "not validated", Part 3 refresh list for published posts. 17 new founder/team questions (section 8); proof questions renumbered to 9.x. Script checks pass: titles in range, 278/278 quotes found in raw data, all ⚠ refs resolve, no duplicate question IDs |
| 2026-12-07 | T47 / C21 | merge | Merged `founder-questions.md` into `priority-services-founder-team-questions.md`. All 71 old questions accounted for: open ones placed in their service section or new sections (8 Nails, 9 Academy, 10 Packages, 11 Salon/policies, 12 Proof); overlaps combined (lashes, EPRES/&Done, pregnancy, men's services, henna, patch tests, brands, photo consent); answered ones listed and removed (perming, partial keratin, academy facts). Content-map ⚠ numbers kept. Check: 119 questions, 0 duplicate IDs, every map reference resolves. `founder-questions.md` removed with `git rm` (restorable from git) |
| 2026-12-16 | T59 | ⬜ → 🟡 | Restructured the planned-pages document into a single site inventory with Deployed / Not deployed / Not created status for static, service, academy, blog and opportunity pages; removed 10 stale/duplicate planning files and research duplicates; updated tracker references, opportunity README and unverified facts |
| 2026-12-16 | T60 | ⬜ → 🟡 | Built 7 sub-pages that need no founder answers (global colour, root touch-up, highlights, men's hair & beard colour, women's haircut, men's haircut & beard, blow dry/tongs/ironing). Verified: `npx tsc --noEmit` pass (after removing stale `.next/dev` types from 11:33; no dev server running), eslint 0 issues on changed files, `npm run build` pass (65 static pages), `check:seo` pass, `check:ai` 24 posts / 0 below 85, `check:titles` 61 pages with only the 4 known blog-title notices, menu price audit 0 mismatches. Rendered HTML: one H1 each, titles 47–59 chars, 8 FAQs in FAQPage schema, parent breadcrumbs, OG images 200, parents link all children, 7/7 in sitemap. Playwright at 390/1440 px: no horizontal overflow. Not built (need founder answers): bridal sub-pages (1.1, 1.2, 1.12, 1.13), bridal hairstyle (5.2), kids haircut (5.5), ammonia-free and balayage pages (6.1, 6.3), all facial sub-pages (7.x), nail sub-pages (8.1, 8.3, 8.5), extension sub-pages (4.x), smoothing/treatment sub-pages (2.x, 3.x), saree draping (1.7) |
| 2026-12-16 | T61 | ⬜ → 🟡 | Audited the seven T60 pages as search engine and visitor. Evidence: rendered-HTML audit on `next start` (7/7: one H1, no heading skips, titles 47–59 chars, descriptions 123–149, canonical + index/follow, Service + FAQPage (8) + BreadcrumbList schema, 0 images without alt, every ₹ value found in `app/menu/page.tsx`, all in sitemap); Playwright 390px and 1440px on the 7 pages plus `/services/hair-treatment-chennai/hair-perming` and `/services/hair-coloring-chennai`: 0 horizontal overflow, 0 page errors, 3 related cards each; `npx tsc --noEmit`, eslint, `npm run build` (65 pages), `npm run check:seo` and `npm run check:ai` (24 posts, 0 below 85) pass. Not deployed. |
| 2026-12-16 | T26/C16 | update (D10) | Removed visible hashtags from `components/service-detail-page.tsx` (Related Guides + per-blog pills), `app/blogs/[slug]/page.tsx` and `components/course-detail-page.tsx`; deleted course `hashtags` data and unused `lib/hashtags.ts`; blog `tags` kept for related posts and search. Rules in `AGENTS.md` and Content Standard 7 updated. Evidence: `npx tsc --noEmit`, eslint, `npm run build`, `check:seo`, `check:ai` pass; rendered pages contain no `#tag` pills. Not deployed. |
| 2026-12-17 | T62 | ⬜ → 🟡 | Full audit on a local prod build. Evidence: `tsc` pass, lint 0 errors, `npm run build` 65 pages, `check:seo` pass, `check:ai` 24 / 0 below 85; Playwright re-crawl of 61 URLs after fixes shows 0 issues, 0 nested interactive elements, 0 closed-menu tab stops, gallery opens by keyboard, no "Invalid Date". Claims, price mismatches and contradictions listed in the report and left unchanged pending client decisions. Not deployed |
| 2026-12-18 | T62 / C17 | update | Audit items 8–15 resolved: nail art from ₹500 (Basic Nail Art), botox table keratin from ₹3,500/₹7,000 and smoothening "not on our menu", "hair dryness spa" → Shea hair spa ₹4,000, keratin no longer shown as capped at ₹7,000; bridal trial 4 to 8 weeks everywhere (researched), men's short cuts every 3 to 5 weeks (researched), wedding-morning time 4 to 6 hours per the bridal service page. Evidence: `tsc`, `check:seo`, `check:ai` 24 / 0 below 85, build 65 pages, rendered HTML of 9 pages shows new text only and 0 non-menu ₹ values. Not deployed |
| 2026-12-18 | C05 | ⬜ → 🟡 | Keratin page built at `/services/hair-treatment-chennai/keratin-treatment` (URL and "no brand" decided by client). Session time 2–4 hours and aftercare rules (first wash per formula, usually ~72 h; no ties/clips; keep dry; helmet laid flat; no oil before first wash; sulfate- and salt-free shampoo; avoid chlorine/salt water for a week) researched and matched to the existing keratin blogs. Also: parent keratin cards 2–3 → 2–4 hours, keratin guide TL;DR 2–3 → 2–4 hours (its body already said two to four), `keratin-vs-smoothening` wash line aligned with the aftercare post, service links added from 4 keratin blogs. Evidence: `tsc`, eslint, `check:seo`, `check:ai` 24 / 0 below 85, build 66 pages; Playwright 1440/390: one H1, 0 heading skips, 10 FAQ in schema, 0 overflow, 0 errors, 0 non-menu ₹, OG 200, in sitemap. Not deployed |
| 2026-12-18 | T63 / C20 | ⬜ → 🟡 | Internal linking + source display (client request). Supersedes the 2026-12-04 C20 choice of plain-text source cards: the client now wants a clickable source under the paragraph. Built `lib/internalLinks.ts` + `components/linked-text.tsx`; applied to blogs, service template (overview, who-it's-for, expected result, FAQ answers), course template (courses/guides only), about FAQ, location FAQ; manual links added to homepage intro, contact paragraph, Kalpana bio and best-salon intro. Hover-only links (price guide, hair-treatment cards, perming back link, PAA phone, reviews links, Meet Kalpana, pricing note) now always underlined. `lib/blogSources.ts` renders each source as "Source: title" + publisher · domain + "Click here" button inside a 2px green border, placed after the section's first paragraph or the paragraph matching `anchor` (FDA/OSHA split into two boxes; coloured-hair and light-hair claims anchored). Evidence: `npx tsc --noEmit` pass, `npm run lint` 0 errors (17 pre-existing warnings), `npm run build` pass (66 pages), `npm run check:seo` pass, `npm run check:ai` 24 / 0 below 85; Playwright scan of 62 sitemap URLs: 194 inline links, all theme-coloured and underlined except intended green-on-light (Kalpana) and academy card titles/buttons; 18/18 source items sit directly under their claim paragraph with working new-tab links, 0 horizontal overflow at 1440 and 390 |
| 2026-12-18 | T64 | ⬜ → 🟡 | All-page Playwright photo audit on local prod build (`scripts/photo-page-audit.py`). 62 sitemap URLs × desktop 1440×900 and mobile 390×844: 200 all, 0 page errors, 0 overflow, 0 missing/broken local files, gallery Show more works. Verdict: replace photos. P0 (12 files): photographer watermark on bridal/home/about/blog-1/gallery-06/07 images, baked-in text on manicure-pedicure hero and unused threading image, wrong-subject gallery/home-feature photos (couple in pink, engagement bride as hair treatment, man's haircut as root touch-up). P1: 4 AI/unrelated hero slides, 18 service/menu stock/AI photos (four hair-treatment sub-services share one dark stock photo), 14 Western blog covers. P2: 17 academy + 30 blog-20–24 images carry the deliberate AI disclosure tag; prompts supplied in case client wants a clean set. Report `docs/seo/audits/photo-audit-2026-12-18.md`; 94 prompts/filenames in `docs/seo/planning/photo-replacement-prompts.md`; refresh affected OG cards after replacing. No site code or photo files changed |
| 2026-12-18 | T62 | fix | Hero buttons: "Book Appointment" requested an unloaded "Gilroy" font and rendered in a serif fallback, while "WhatsApp Now" used the system sans. Both now use the loaded DM Sans (`font-[family-name:var(--font-dm-sans)]`), semibold, same padding. Verified on a local prod build with Playwright: both compute to "DM Sans" / 600; screenshot checked. `tsc` and `npm run build` pass. Still open: hero H2 uses the same unloaded "Gilroy" (serif fallback), and the site-wide `font-dm-sans` body class has no Tailwind 4 mapping, so body text renders in the system font |
| 2026-12-18 | T64 | ⬜ → 🟡 | Navbar dropdowns built. Desktop (≥1024): Services mega menu (Makeup & Bridal, Haircuts & Colour, Hair Treatments, Skin & Nails; footer: All services, Price menu, Ask on WhatsApp, "Consultations are free"), Academy course cards with duration badges, Blogs with the 3 newest posts (image, category, date, read time). Labels still navigate; a chevron toggle opens by click/keyboard; hover opens with a 160 ms close delay; Escape returns focus to the toggle; Tab enters the panel and leaving it moves to the next nav item; outside click and route change close it; current page marked `aria-current`. Mobile drawer: accordion sections with the same content, 44px+ tap targets. Also: panel background solid, logo/CTA compacted at 1024–1279 so the row fits, drawer logo loads eagerly. Evidence: `tsc` pass, lint 0 errors (17 pre-existing warnings), `npm run build` pass (67 pages incl. static `/api/recent-blogs`), `check:seo` pass, `check:nav` 22/22, `check:ai` 24 / 0 below 85; Playwright suite 99/99 on three consecutive runs across 1024, 1280, 1440, 1920 (hover open/stay/close, panel inside viewport, nav fits between logo and CTA, 3 blog cards with loaded images), keyboard/click behaviour at 1440, and 360/390/768 mobile (expand/collapse, inert when collapsed, no drawer overflow, tap targets, link navigation closes drawer), 0 page JS errors |
| 2026-12-18 | T64 / T62 | update | Navbar round 2 (client requests). Removed every "free consultation" claim: Services dropdown footer now "Message us and we'll help you choose", the "Consultation: Free" card was dropped from the service-page pricing block (grid now 2 cards, or 1 without a duration), and the best-salon bullet now reads "Transparent pricing from our salon menu". The unused draft `data/servicePageContent.md` still says "Free Consultation Included" but is not rendered. Added a price Menu dropdown: 11 jump links to new ids on `/menu` (hair-styling, hair-colour, hair-treatments, blow-dry, packages, manicure-pedicure, nails, threading, waxing, facials, bridal-makeup) plus "See the full price menu" and "Book online"; `h2[id], h3[id]` get `scroll-margin-top: 140px` so jumps land below the fixed bar. Panels are now frosted glass (`backdrop-blur-2xl`, 72% dark tint); the header's own blur moved to a background layer so the panels can blur the page. Narrow panels open under their label. About, Gallery and Contact dropdowns were built and then removed at the client's request, so those stay plain links. Nav compacted at 1024–1535 (12–14px labels, tighter tracking) and the CTA reads "Book Now" below 1280. `check:nav` now also checks hash ids and images (33 links). Evidence: `tsc` pass, lint 0 errors in the navbar files (1 unrelated error in a separate in-progress edit to `app/services/page.tsx`: `key` sits on the inner div instead of the new `<Link>`), `npm run build` pass (67 pages), `check:seo` pass, `check:ai` 24 / 0 below 85; Playwright 179/179 on two consecutive runs: 7 desktop widths 1024–1920 (≥16px space between nav and logo/CTA, hover open/stay/close, panel in viewport, backdrop blur on all 4 panels), jump links land 140px from the top (same-page and cross-page), About/Gallery/Contact have no dropdown, keyboard/click flow, mobile 360/390/768, 0 JS errors, no "free" text in the header |
| 2026-12-18 | T65 | ⬜ → 🟡 | Rewrote meta descriptions and the paragraph under the H1 (client request: grammatical, search intent, page context, within character limits). Changed: 16 service pages (description + new `heroIntro`), `data/serviceData.ts` (hair spa, highlights), homepage meta/OG/Twitter + hero H1 line, `/services`, `/blogs` (meta + intro), `/about`, `/gallery`, `/contact`, `/menu`, `/best-salon-in-chennai` (meta/OG/Twitter + intro), `/kalpana` (meta + intro), hair-spa blog description; `components/service-detail-page.tsx` fallback hardened. Copy drafted in a script that checks 120–155 chars, em dashes and >20-word sentences (0 flags). Evidence: `npx tsc --noEmit` pass, `npm run build` pass, `npm run check:seo` pass, `npm run check:ai` 24 / 0 below 85, `npm run lint` 0 errors (17 warnings), `check:titles` on a local prod build: 62 pages, 0 description issues, only the 4 known blog titles at 61–64 chars (within the 50–65 blog rule); rendered-HTML re-crawl shows descriptions 122–155 and no broken template sentences; Playwright 1440/390 on home and fashion-editorial: no overflow. Open: anti-aging pricing card still says ₹3,000 with no menu item; homepage hero still shows "Rated 4.8" / "1000+ Happy Customers" and best-salon list still says "over 1000 happy clients" (client claims, see T62); service H1s left as is (several are long and the hair botox H1 has an em dash) |
| 2026-12-18 | — (research) | no status change | Improvement research across site, UI, SEO, content, pages and planning: `docs/seo/audits/improvement-research-2026-12-18.md`. Evidence: Playwright crawl of 62 URLs on a local prod build (word counts, inbound links, schema, H1s), mobile lab timings (LCP 2.9–5.8 s, CLS 0), autocomplete demand counts and 3 web searches. Top items: commit + deploy the 63 pending items, replace P0 photos, confirm claims, then build saree draping, glutathione facial, detan, dandruff, HD/airbrush and groom pages (all have menu prices). Not built: hydra facial, Nano Plastia, balayage, smoothening |
| 2026-12-18 | AI03 / T15 / T62 | ⬜ → 🟡 / ⬜ → 🔵 / fix | Fixes from the improvement research. **Pricing:** menu data moved to `data/menuData.ts` (single price source, AGENTS.md rule updated); `/menu` reads it and is now a server component (styled-jsx block moved to `globals.css`); new static `/pricing.md` lists all 134 menu prices plus packages; `/menu` rendered text identical before/after (diff empty). `llms.txt`: pricing.md link added, "free initial consultation" and "balayage" removed. **Fonts:** Tailwind 4 `@theme` now maps `--font-sans` (DM Sans), `--font-heading` (Reddit Sans) and `--font-script`; body uses `font-sans`, menu headings `font-heading`, hero H2 Reddit Sans instead of the unloaded Gilroy; computed fonts verified in Playwright. **Alt:** service hero image alt = service title + salon. **Speed:** see T15. Evidence: `npx tsc --noEmit` pass, `npm run lint` 0 errors (16 warnings), `npm run build` pass (`/pricing.md` static), `check:seo` pass, `check:ai` 24 / 0 below 85, `check:nav` 33 links, `check:titles` 62 pages with the 4 known blog titles; screenshots 1440/390 show no overflow |
