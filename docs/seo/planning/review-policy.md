# Review publication policy

## Rules

1. **Relevance first.** A review appears on a page only if it matches that page's service cluster. Bridal pages get bridal and saree reviews, not pedicure or haircut reviews.
2. **Never edit a review.** Do not rewrite, shorten or redact a client's words. If a review breaks a rule, leave it out.
3. **Only Kalpana may be named in the review text.** Reviews whose text mentions any other staff member are excluded everywhere. Reviewer names are not checked; a client may share a name with staff. Anto is a client name, not staff.
4. **Show fewer, never pad.** If a page has one relevant review, show one. If it has none, fall back to general reviews that do not mention any service. If there is still nothing, hide the section.
5. **No review schema.** Reviews are content, not `Review` or `aggregateRating` markup.
6. **No fake reviews.** Every review must exist in `docs/Anaplak_Reviews.xlsx` or be confirmed by the client.
7. **No invented dates.** Use the exact date, `dateLabel` for an approximate month such as “Feb 2026”, or leave the date out.

## How it is enforced

| Layer | File | Behaviour |
|---|---|---|
| Data | `data/reviews.ts` | 16 client-filtered reviews, each with `clusters` and optional `staffMentioned` |
| Policy | `lib/reviews.ts` | `publicReviews` excludes non-Kalpana names in review text; reviewer names are ignored; `getReviews(cluster, limit)` filters by cluster |
| Google sections | `components/google-reviews.tsx` | Takes `cluster`, renders 1–3 cards; hides itself when empty |
| Homepage carousel | `components/testimonials.tsx` | Uses `publicReviews` |
| Service pages | `components/service-detail-page.tsx` | Maps each service slug to a cluster and uses `getReviews`; no hardcoded testimonials |

## Service → cluster map

| Service page | Cluster |
|---|---|
| `/services/bridal-makeup-chennai` | `bridal` |
| `/services/engagement-makeup-chennai` | `engagement` |
| `/services/party-makeup-chennai`, `/services/fashion-editorial-makeup-chennai` | `party` |
| `/services/hair-styling-chennai` | `haircut` |
| `/services/hair-treatment-chennai` | `hair-treatment` |
| `/services/hair-botox-treatment-chennai` | `botox` — no exact review, general fallback |
| `/services/hair-spa-chennai` | `hair-spa` |
| `/services/hair-treatment-chennai/hair-perming` | `hair-perming` — no exact review, general fallback |
| `/services/hair-coloring-chennai` | `hair-colour` |
| `/services/hair-extension-chennai` | `extensions` |
| `/services/manicure-pedicure-chennai` | `manicure` |
| `/services/threading-waxing-chennai` | `threading` |
| `/services/nail-art-extension-chennai` | `nail-art` |
| `/services/facial-treatments-chennai` | `facials` |
| `/services/anti-aging-treatments-chennai` | `anti-aging` — no exact review, general fallback |

Bridal, engagement and hair spa use the Google review block, so their standard testimonial block is hidden to avoid duplicates.

## Adding a review

1. Copy the text, author, rating and date from the Google profile. Do not paraphrase.
2. Add the clusters: `bridal`, `engagement`, `party`, `saree`, `haircut`, `hair-treatment`, `hair-spa`, `hair-perming`, `keratin`, `botox`, `hair-colour`, `extensions`, `facials`, `anti-aging`, `detan`, `nails`, `nail-art`, `manicure`, `massage`, `threading`, `grooming`, `kids`, `general`.
3. If the text names staff, add `staffMentioned`. If any named person is not Kalpana, the review will not publish.
4. Run `npm run lint`, `npx tsc --noEmit` and `npm run build`. Check the rendered page.

## Current published set (16)

- Bridal: Anisha Kamal, Sam Sam (2)
- Engagement: Anisha Kamal (1)
- Party: Anisha Kamal (1)
- Hair spa: MANESH D, Aneef vlogs (2)
- Hair treatment: MANESH D, Aneef vlogs, Surya Prakash (3)
- Haircut: Aravindhan V, Aneef vlogs, Santhosh Anto, Satish Kumar, Lokesh R, Kelvin, Ranjani (7)
- Manicure and pedicure: Sam Sam, Santhosh Anto (2)
- Saree draping: Sam Sam (1)
- Facials: Raghul (1)
- Kids: Satish Kumar (1)
- General: Santhosh Anto, Elavarasan, Mathew, Kelvin, BALA MURUGAN, Maran (6)
- No exact review, so the section uses general reviews (Elavarasan, Mathew, BALA MURUGAN): keratin, hair botox, hair colour, extensions, perming, threading, nail art, anti-aging. General reviews that mention a service are excluded from this fallback.

## Removed

All old hardcoded testimonials were deleted from the service pages. Reviews that named Vignesh, Ranjini, Lavanya, Pavithra, Daniel/Danny, Divya, Ilavarasan, Hari, Nancy, Nikhil, Shui, Regan or Ragshree are not published, even if they were real.

## What not to do

- Do not put a bridal heading above general salon reviews.
- Do not add a review to “make up the numbers”.
- Do not claim a review is “verified” unless it is confirmed on the profile.
- Do not publish staff names, photos or roles without consent.
