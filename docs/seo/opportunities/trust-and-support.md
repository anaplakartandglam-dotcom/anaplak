# Trust, support and content-hub pages

Status for every page: `../planning/page-build-todo.md`.

These pages rarely rank alone, but they improve E-E-A-T, internal linking and AI answers. They also give every service page a place to link.

## 1. Reviews hub — `/reviews`

- Show all 16 filtered reviews from `data/reviews.ts` (author, stars, date, service).
- Summary: 4.8 from 154 Google reviews.
- "Read all reviews on Google" link to the profile.
- Filter by bridal, hair, nails and facials.
- No `aggregateRating` or `review` schema.
- Only add a review after it is confirmed on the profile.

## 2. FAQ hub — `/faqs`

- Group real questions by service: booking, bridal trial, parking, timings, hair treatments, nails, academy.
- Use the existing visible FAQs; do not invent answers.
- `FAQPage` schema only if every Q&A is visible on the page.
- Link each answer to the relevant service page.
- This is also the source for GBP Q&A and AI answers.

## 3. Guides hub — `/guides`

- A single index for the 19+ existing posts and the new plan.
- Group: Bridal, Hair, Skin, Nails, Academy.
- Each card links to the post and its money page.
- Link the hub from the header or footer once it has 20+ posts.
- Do not create category pages until each category has at least five posts.

## 4. Gallery categories

| Page | URL | Requirement |
|---|---|---|
| Bridal work | `/gallery/bridal` | Real bridal photos, client consent |
| Hair transformations | `/gallery/hair` | Before/after with consent |
| Nail art | `/gallery/nails` | Real sets made in the salon |
| Salon interior | `/gallery/salon` | Already have interior photos |

Rules:

- Do not split the existing gallery into thin pages until each has at least 12 images.
- Keep the current lazy-loading and "Show more" behaviour.
- Alt text describes the service, not keyword stuffing.
- No stock photos presented as salon work.

## 5. Team and stylists — `/team`

**Why:** branded searches, trust, and reviews that name staff.

**Needed:** staff consent, correct names, roles, specialities and photos. Reviews mention Vignesh, Kalpana, Ranjini, Divya, Lavanya, Pavithra and Daniel, but do not publish a staff page from review mentions alone.

**Schema:** `Person` entries on the page; link each to `worksFor` the salon `@id`. Do not invent qualifications.

## 6. Hygiene and safety — `/hygiene`

**Why:** bridal clients and first-time clients check this. It also supports E-E-A-T.

**Needed:** real cleaning routine, tool sterilisation, patch tests, single-use items, ventilation. No generic "100% safe" claims. If the salon cannot document it, do not build the page.

## 7. Brands and products — `/brands`

Only if the salon discloses the real product lines. Do not list L'Oréal, Olaplex, Casmara, etc. unless they are actually used. A wrong brand list is a false claim.

## 8. Policies — `/policies`

One page with booking, cancellation, late arrival, deposit, travel and privacy terms. Useful for bridal bookings and ads. Not a ranking priority.

## 9. Press and awards — `/press`

Only with real coverage, real awards or real certifications. Do not create a page for an award that cannot be produced.

## 10. `/llms.txt` and `/pricing.md`

- `public/llms.txt` already exists.
- `/pricing.md` is planned in the tracker (AI03). It should mirror `/menu` exactly and be regenerated when prices change.
- Keep both non-indexed or clearly linked; they are for AI and agent consumption, not users.

## Internal-linking rule

Every trust page links to at least two money pages. Every money page links to at least one trust page (reviews, FAQ, gallery or team). No orphan pages.
