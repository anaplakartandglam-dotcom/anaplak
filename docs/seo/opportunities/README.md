# Additional SEO page opportunities (outside PAA)

**Status:** planning only. None of these pages are built.
**PAA-driven pages:** see `docs/seo/planning/`.
**Facts:** anything not in the repo, menu or review export must be confirmed first — see `docs/seo/planning/unverified-content.md`.

## How to choose

Build a page only if it has a **different search intent**, **real information the salon can prove**, and **at least one internal link from an existing page**. Do not create a page for every service + area combination.

| Priority | Page | Suggested URL | Why it helps | Dependency |
|---|---|---|---|---|
| P0 | Bridal hub | `/bridal` | Connects bridal makeup, trial, saree, hair, groom and reviews for one high-value journey | None, all child pages already exist or are planned |
| P0 | Men's grooming hub | `/mens-grooming` | Menu already has men's cuts, beard, colour, patch and packages | None |
| P0 | Kids salon | `/kids-salon` | Menu has kids cut (₹650/₹750) and kids makeup (₹3,000) | Confirm current kids services |
| P0 | Packages & offers | `/packages` | Four packages already exist on the menu; packages get their own searches | Confirm offer validity and dates |
| P0 | Reviews hub | `/reviews` | 16 filtered reviews are already in the repo; supports trust and brand searches | Confirm reviews are current |
| P0 | FAQ hub | `/faqs` | Collects real questions in one place; supports AEO and internal links | Answers must be verified |
| P0 | Guides hub | `/guides` | Gives the 19+ blog posts a topical home and stronger internal linking | None |
| P1 | Gallery categories | `/gallery/bridal`, `/gallery/hair`, `/gallery/nails` | Category intent and more image-search entry points | Enough unique photos per category |
| P1 | Gift vouchers | `/gift-cards` | Seasonal and corporate gifting searches | Terms, expiry, denominations |
| P1 | Hygiene & safety | `/hygiene` | Trust page for bridal and first-time clients | Real cleaning and patch-test process |
| P1 | Team & stylists | `/team` | E-E-A-T and branded searches | Staff consent, names, roles |
| P1 | Nearby-area pages | see `local-pages.md` | Captures "salon near Vanagaram/Mogappair/Porur" | Real directions, travel time, landmarks |
| P1 | Academy hub | `/academy` | Already planned; separates course intent from salon intent | Course details from founder |
| P2 | Glossary | `/learn` | Explains keratin, botox, HD, airbrush, gel, polygel | None, but low commercial intent |
| P2 | Products & brands | `/brands` | Only if the salon discloses the real product lines | Brand confirmation |
| P2 | Press & awards | `/press` | E-E-A-T, only with proof | Real coverage or awards |
| P2 | Careers | `/careers` | Brand trust and hiring, not a ranking priority | Real vacancies |
| P2 | Policies | `/policies` | Booking, cancellation, privacy; supports trust | Salon policy text |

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
