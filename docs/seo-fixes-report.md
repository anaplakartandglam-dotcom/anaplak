# SEO fixes QA report — Anaplak Art And Glam Salon

Date: 16 November 2026
Branch: `seo-fixes` (not pushed, not deployed)
Base: `https://anaplakartandglamsalon.com` (non-www)

## 1. Build and checks

| Check | Command | Result |
| --- | --- | --- |
| Production build | `npm run build` | Pass |
| TypeScript | `npx tsc --noEmit` | Pass |
| Structured-data / SEO rules | `npm run check:seo` | `SEO check passed.` |
| Blog AI-tell check | `npm run check:ai` | `19 posts checked, 0 below 85` |
| Titles / descriptions / H1 / heading order | `npm run check:titles` | `Checked 44 pages. 0 issue(s).` |
| ESLint | `npm run lint` | **Cannot run** — `eslint` is not installed in this repo |

`npm run check:titles` reads `sitemap.xml`, so the site must be running
(`npm run build && npm start`) or `SEO_BASE_URL` must point at a preview.

## 2. Canonical host redirects

Tested against a local `next start` with a spoofed `Host` header:

```
curl -sI -H "Host: www.anaplakartandglamsalon.com" http://localhost:3000/about
HTTP/1.1 301 Moved Permanently
location: https://anaplakartandglamsalon.com/about

curl -sI -H "Host: www.anaplakartandglamsalon.com" \
  "http://localhost:3000/about?utm_source=qa"
HTTP/1.1 301 Moved Permanently
location: https://anaplakartandglamsalon.com/about?utm_source=qa

curl -sI -H "Host: anaplakartandglamsalon.com" http://localhost:3000/about
HTTP/1.1 200 OK
```

Path and query are preserved. The same rule is documented for nginx in
`docs/nginx-redirect.md`, including a one-hop `http://` → `https://` redirect for
both hosts. The HTTP step can only be verified on the server, not locally.

```
curl -sI https://www.anaplakartandglamsalon.com/about | grep -Ei "^(HTTP|location)"
curl -sI http://anaplakartandglamsalon.com/ | grep -Ei "^(HTTP|location)"
```

## 3. Server-rendered JSON-LD

Counted in the raw HTML from local `next start`:

| Page | `application/ld+json` tags | Types |
| --- | --- | --- |
| `/` | 4 | BeautySalon, Organization, WebSite, FAQPage |
| `/salon-in-maduravoyal` | 5 | BeautySalon, Organization, WebSite, FAQPage, BreadcrumbList |
| `/services/hair-spa-chennai` | 6 | BeautySalon, Organization, WebSite, Service, FAQPage, BreadcrumbList |
| `/services/bridal-makeup-chennai` | 6 | BeautySalon, Organization, WebSite, Service, FAQPage, BreadcrumbList |

- `BeautySalon.name` = `Anaplak Art And Glam Salon` (matches the Google profile).
- `@id` = `https://anaplakartandglamsalon.com/#salon`.
- Zero `aggregateRating` or `review` properties in the salon schema on `/` and
  `/salon-in-maduravoyal`.
- Rich Results Test still needs a deployed URL:
  `https://search.google.com/test/rich-results`.

## 4. Sitemap and robots

- 44 URLs, 35 distinct `lastmod` values. No fixed `2026-10-01`.
- `lastmod` sources: blog `createdAt`, service `updatedAt`, otherwise real file mtime.
- `/salon-in-maduravoyal` and `/services/hair-spa-chennai` are both listed.
- 0 `www` URLs. No redirected or noindex URLs are listed.
- `robots.txt` unchanged and points at
  `https://anaplakartandglamsalon.com/sitemap.xml`.

## 5. Mobile Lighthouse (local `next start`)

Command used, one run per page:

```
npx lighthouse <url> --form-factor=mobile --only-categories=performance
```

| Page | Performance | LCP | FCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- |
| `/` | 69 | 3.5 s | 1.4 s | 1,010 ms | 0 |
| `/gallery` | 70 | 4.0 s | 1.2 s | 680 ms | 0 |
| `/about` | 77 | 3.6 s | 1.4 s | 520 ms | 0 |
| `/services/bridal-makeup-chennai` | 60 | 4.0 s | 1.4 s | 1,840 ms | 0 |
| `/kalpana` | 86 | 2.9 s | 1.4 s | 370 ms | 0 |
| `/salon-in-maduravoyal` | 81 | 3.4 s | 1.4 s | 410 ms | 0 |

Target was ≥ 80 with LCP < 2.5 s. Two of six pages clear 80; none clears 2.5 s
locally. TBT is the dominant loss and swings between runs (160 ms to 1,840 ms),
tracking the external GTM request plus local image optimisation. Code-level
wins already shipped:

- Subscribe-with-Google `publisher.js` removed.
- GTM loads once via `@next/third-parties`; no duplicate gtag.
- Gallery renders 12 photos first with “Show more photos”; first image is
  `priority` and skips the fade-in; grid thumbnails use breakpoint `sizes` at q65.
- About/Kalpana hero images get `priority` + `sizes`; 18px header icon preloads removed.

Re-run Lighthouse on the deployed preview before treating the scores as final.

## 6. Open `{{TODO}}` placeholders

| Placeholder | Location | Owner |
| --- | --- | --- |
| `{{TODO: 3-4 nearby landmarks from the client}}` | `app/salon-in-maduravoyal/page.tsx` (“How to reach us”) | Client (salon owner) |
| `{{TODO: confirm parking capacity and two-wheeler parking with the client}}` | `app/salon-in-maduravoyal/page.tsx` (“How to reach us” and the parking FAQ answer) | Client (salon owner) |
| Final street-address format (2nd Floor / No. 4B/9 3 order) | `data/businessInfo.ts` — no visible token | Account team |

## 7. Other open items

| Item | Detail | Owner |
| --- | --- | --- |
| Live Google reviews | Places API (New) returns `403 PERMISSION_DENIED`; pages use the 15 reviews supplied in `docs/Anaplak_Reviews.xlsx` as fallback | Client Google Cloud admin |
| ESLint | `eslint` is not installed, so `npm run lint` cannot run | Dev |
| Rich Results Test | Run on `/` and a service page after deploy | Deployer |
| Lighthouse preview | Re-run the six pages on the deployed URL | Dev |
| Pre-existing claims | “Founded 2020” and “1000+ happy clients” were already in the copy and were not independently verified | Client |

## 8. Commits on `seo-fixes`

```
0eaeb417 seo(task-1): centralise NAP and social links
8c048cc8 seo(task-2): enforce non-www canonical host
74048cf0 seo(task-3): server-render JSON-LD and enrich local schema
386e9abd seo(task-4): split homepage and Chennai page targeting
e2f0efaf seo(task-5): add Maduravoyal location page
fb4cbb8c seo(task-6): add hair spa service page
eb93ea3b seo(task-7): show Google reviews on key pages with live fetch
297ed38b seo(task-7): load real Google reviews from client export
61c64fbe seo(task-8): cut mobile payload and lazy-load the gallery
3eb13572 seo(task-9): add crawl SEO lint and fix metadata/headings
5618052e seo(task-10): use real lastmod dates in sitemap
```
