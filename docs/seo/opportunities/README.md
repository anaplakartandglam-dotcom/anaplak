# Additional SEO page opportunities (outside PAA)

**Status:** all pages in this folder are ⬜ Not created. Live/planned status and URLs for every page: `../planning/page-build-todo.md`.
**PAA-driven pages:** see `../planning/priority-services-content-map.md`.
**Facts:** anything not in the repo, menu or review export must be confirmed first — see `../planning/unverified-content.md`.

## Detail files

- `commercial-pages.md` — bridal, men's, kids, packages, gift cards, comparison and cost pages.
- `local-pages.md` — area pages and the off-page local checklist.
- `trust-and-support.md` — reviews, FAQ, guides, gallery, team, hygiene, brands, policies, press.
- `seasonal-pages.md` — festival and campaign ideas.

## How to choose

Build a page only if it has a **different search intent**, **real information the salon can prove**, and **at least one internal link from an existing page**. Do not create a page for every service + area combination.

## Rules

- One page, one intent. Do not publish a service page and a blog with the same target phrase and the same content.
- No programmatic area pages. Two or three real area pages maximum; everything else stays a section on `/salon-in-maduravoyal`.
- No "best salon in X" pages without evidence. The existing `/best-salon-in-chennai` page already carries that claim; do not multiply it.
- No fake offers, countdowns, awards, certifications or staff names.
- Prices only from `app/menu/page.tsx`. Anything else goes in the unverified file.
- Reviews stay static and unmarked by schema.
- Every new page needs: unique title ≤60, description 70–160, one H1, self-canonical, internal links in and out, and an entry in `app/sitemap.ts`.

## What not to build

- A page for every "People also ask" question (already handled by grouping).
- A page for every Chennai neighbourhood.
- Separate pages for "salon near me" — Google uses the profile and proximity, not a page.
- Duplicate city pages (Chennai, Madras, Tamil Nadu) with the same content.
- Medical or skin-whitening claims.
- A second pricing page that competes with `/menu`.
