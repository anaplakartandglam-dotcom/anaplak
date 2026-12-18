# Academy SEO Audit (2026-12-04)

Scope: `/academy` and the three course pages. Audited against a local production build (`next build` + `next start`), the source in `app/academy/`, `components/course-detail-page.tsx`, `data/courseData.ts`, `app/robots.ts`, `app/sitemap.ts`, `next.config.mjs` and `public/llms.txt`.

Not measured: live Google SERP positions, Search Console data, field Core Web Vitals, search volumes. Nothing below is a ranking or traffic estimate.

---

## A. Overall

| Area | Status |
|---|---|
| Indexability | All four pages return 200, `index, follow`, self-canonical, in the sitemap. No `X-Robots-Tag`. |
| Crawl blocking | **Fixed.** `robots.txt` blocked `/_next/` for every bot, including Googlebot. That folder serves all CSS, JS and `/_next/image` files, so Google could not fully render any page on the site. |
| Redirects | `/academy/hairstyling-course-chennai` returns a single 301 to the makeup course. No chains. No internal link points at it. |
| Metadata | Unique titles (43 to 57 chars) and descriptions (136 to 147 chars). OG and Twitter set on every page. Hub OG image was wrong (fixed). |
| Headings | Exactly one H1 per page. Logical H2/H3 order. |
| Structured data | Valid JSON-LD on all pages. Course schema claimed online classes that no page mentions (fixed). |
| Content | Accurate to the client flyers. Thin on decision facts students compare: fee, class timings, batch size, language of teaching. These need founder input. |
| Internal links | Academy is in the header and footer. Course pages link out to services and blogs, but **no service page or blog links back to a course.** |
| AI search | `llms.txt` did not mention the academy at all (fixed). |

## B. Page-wise report

| Page URL | Search intent | Primary keyword | Title | Meta description | Content | Technical issues | Priority |
|---|---|---|---|---|---|---|---|
| `/academy` | Commercial investigation | beauty courses in chennai | OK (43 chars). Could be more specific | OK (147) | Thinnest page (~460 words incl. header/footer). No help choosing a course. "What every course includes" lists online batches, weekend batches and internship, which no flyer confirms | OG image was the 266×69 logo declared as 1200×630 (fixed). Course images `alt=""` inside `aria-hidden` duplicate links (acceptable). No BreadcrumbList (low) | Medium |
| `/academy/makeup-course-chennai` | Commercial / transactional | makeup course in chennai | Good (51) | Good (136) | Strong structure: day split, curriculum, extras, practice, portfolio shoot, FAQs. Missing fee, daily timings, batch size, language | Schema `courseMode: online` with no visible support (fixed) | High (fixed) |
| `/academy/nail-art-course-chennai` | Commercial / transactional | nail art course in chennai | Good (57) | Good (137) | Six modules match the flyer. No overview paragraph before curriculum. Advance amount unknown | Same schema issue (fixed) | High (fixed) |
| `/academy/saree-draping-course-chennai` | Commercial / transactional | saree draping course in chennai | Good (52) | Good (138) | Accurate but short (~650 words incl. chrome). No class length in hours, what to bring, or which drapes beyond the technique list | Same schema issue (fixed) | High (fixed) |

Keyword cannibalisation: none found. Course pages target "course/class" queries. The service pages (`/services/bridal-makeup-chennai`, `/services/nail-art-extension-chennai`) target booking intent. The hairstyling course overlap was already removed with a 301 (D09). The saree course must keep "course"/"class" in its title once the planned saree draping *service* page (C03) is built.

## C. Recommended metadata

Only the hub has a worthwhile change. The three course titles and descriptions are already aligned with intent; leave them.

| | Existing | Recommended |
|---|---|---|
| Title | Beauty Courses in Chennai \| Anaplak Academy (43) | Beauty Courses in Chennai: Makeup, Nail Art and Saree Draping (61) |
| Description | Makeup, nail art and saree draping courses in Chennai. A 16-day bridal masterclass with hairstyling, a 5-day nail course and a one-day saree class. (147) | Keep. |
| Primary keyword | beauty courses in chennai | |
| Intent | Commercial investigation | |

Not applied. The current title is valid; the change trades the brand name for the three course types, so it needs your approval.

## D. Content improvement plan

**Hub `/academy`**
- Issue: lists courses but does not help someone choose.
- Add a short "Which course should I choose?" section after the course list. One line each: makeup masterclass for anyone taking bridal bookings; nail course for people adding nail services; saree class for makeup artists or boutique staff who drape.
- Add 4 to 5 FAQs: Do I need experience? Is a certificate given? How do I get the fee? Where are classes held? Can I take two courses?
- Done 2026-12-04: online and weekend claims removed; classes stated as offline; internship kept as "available". "Beginner to advanced" is still unconfirmed.

Suggested structure:
```
H1 Beauty Courses in Chennai
  H2 [each course] (existing)
  H2 Which course should I choose?
  H2 What every course includes (existing)
  H2 Questions about Anaplak Academy
  H2 Ask for the syllabus and fee (existing)
```

**All three course pages** (needs founder answers; do not invent):
- Class timings: founder says these are shared by the team on request. Done as an FAQ on every course page.
- Batch size ("limited seats" is stated; a number is stronger).
- Language of teaching (Tamil, English or both). Several Chennai saree tutors state this in their listings.
- What to bring on day one.
- Next batch month, once confirmed.
- Real student work photos to replace or sit beside the AI images (D02).
- Fee or a starting fee, if the founder is willing to publish one. Every Chennai listing seen either shows a fee or says "enquire"; ours says "enquire".

**Nail page:** add a 2 to 3 sentence overview before the curriculum (what you can do after five days). Can reuse the intro facts.

**Saree page:** add how long the day runs and which drape styles (Nivi, bridal etc.) are practised, once confirmed.

**Internal linking (no founder input needed):**
- `/services/bridal-makeup-chennai` → makeup course ("Learn bridal makeup").
- `/services/hair-styling-chennai` → makeup course (hairstyling is taught there).
- `/services/nail-art-extension-chennai` → nail art course.
- Saree-related blogs and the future saree service page → saree course.
- Bridal makeup blogs → makeup course, one contextual link each.

## E. Prioritised fix list

| Priority | Issue | Status |
|---|---|---|
| Critical | `robots.txt` disallowed `/_next/` for Googlebot and all bots, blocking CSS, JS and optimised images needed for rendering | Fixed |
| High | Course schema `courseMode: ["onsite","online"]` while no page or flyer offers online | Fixed (now `onsite`) |
| High | Hub states online/weekend batches and internship that no flyer confirms | Fixed after founder answer: offline only, internship available, batches and timings on request |
| Medium | Hub OG image was a 266×69 logo declared as 1200×630 | Fixed |
| Medium | `llms.txt` had no academy information | Fixed |
| Medium | No service page or blog links to a course | Recommended (D) |
| Medium | Hub has no "which course" guidance or FAQs | Recommended (D) |
| Medium | Decision facts missing: timings, batch size, language, fee | Needs founder |
| Low | Course schema had no `image` | Fixed (hero image) |
| Low | Course schema `inLanguage: en-IN` is unverified | Needs founder |
| Low | Hub has no visible breadcrumb or BreadcrumbList | Optional |
| Low | Footer heading "ALWAYS BE ANAPLAK" is an H3 in all caps (site-wide) | Optional |
| Low | `llms.txt` still says reviews load from `/api/reviews`, removed in T36 (site-wide) | Separate task |

Structured data note: Google retired Course Info rich results in 2025 (Search Central blog, 12 June 2025), and FAQ rich results are limited to government and health sites. Course and FAQPage markup is kept because it matches visible content and describes the entities, not for rich results. Do not add `offers` until a real fee is published.

## F. Implementation summary

Files modified:
- `app/robots.ts`: removed `/_next/` from both disallow lists.
- `components/course-detail-page.tsx`: Course schema `courseMode` set to `onsite`; added `image`.
- `app/academy/page.tsx`: OG/Twitter image now the 1200×630 makeup course card with a descriptive alt.
- `public/llms.txt`: new "ACADEMY (BEAUTY COURSES)" section and four links.

Verified on a fresh local build: `tsc` clean, eslint clean on changed files, `next build` succeeds, `check:seo` passes, `check:titles` 54 pages with only the 4 existing blog title-length notices (0 academy issues). Rendered `robots.txt` no longer lists `/_next/`. All JSON-LD parses. All four pages 200 with one H1.

Needs approval or founder input: hub title change; batch size, language, fee; real student photos.

### Update (founder answers, 2026-12-04)

Founder confirmed: offline classes only, internship available, batch dates and class timings shared by the team on request.

- `data/courseData.ts`: shared `classFaqs` (online or offline, internship, batches and timings) added to all three course FAQs, so FAQPage schema matches; saree page gains a "Classes: Offline" fact; `common.modes` and `common.internship` updated.
- `app/academy/page.tsx`: "Batches: On-site, online and weekend" replaced with "Classes: Offline at the Maduravoyal salon. Ask the team for batch dates and timings"; internship reads "Available. Ask the team for details".
- `public/llms.txt`: academy section states offline only, internship available, timings on request.
- Verified: tsc, eslint, build (58 pages), check:seo, check:titles (0 academy issues). Rendered hub has no online/weekend text; every course page shows the three FAQs and `courseMode: onsite`.

Needs external tools: Rich Results Test and URL Inspection after deploy; GSC indexing requests for the four URLs; Lighthouse/PageSpeed on the deployed pages (no lab or field CWV measured in this audit; code shows the hero image preloaded and WebP images of 26 to 113 KB).

SERP note: research used a web search tool, not a Google India results page. Results for all three queries were mostly listing sites (Coursetakers, Collegedunia, UrbanPro) and large academies (VLCC, Lakme, Naturals, Orane) offering 1 to 6 month programmes. Short, fixed-length courses with a stated day plan are a real point of difference, so keep the duration in titles.
