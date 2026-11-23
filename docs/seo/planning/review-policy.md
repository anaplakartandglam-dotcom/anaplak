# Review publication policy

## Rules

1. **Relevance first.** A review appears on a page only if it matches that page's service cluster. Bridal pages get bridal and occasion reviews, not pedicure reviews.
2. **Never edit a review.** Do not rewrite, shorten or redact a client's words. If a review breaks a rule, leave it out.
3. **Only Kalpana may be named in the review text.** Reviews whose text mentions any other staff member are excluded everywhere. Reviewer names are not checked; a client may share a name with staff. Anto is a client name, not staff.
4. **Show fewer, never pad.** If a page has one relevant review, show one. Do not fill the row with unrelated reviews.
5. **No review schema.** Reviews are content, not `Review` or `aggregateRating` markup.
6. **No fake reviews.** Every review must exist in `docs/Anaplak_Reviews.xlsx` or be confirmed by the client.

## How it is enforced

| Layer | File | Behaviour |
|---|---|---|
| Data | `data/reviews.ts` | Each review has `clusters` and optional `staffMentioned` |
| Policy | `lib/reviews.ts` | `publicReviews` excludes non-Kalpana names in review text; reviewer names are ignored; `getReviews(cluster, limit)` filters by cluster |
| Google sections | `components/google-reviews.tsx` | Takes `cluster`, renders 0 cards or 1–3; hides itself when empty |
| Homepage carousel | `components/testimonials.tsx` | Uses `publicReviews` |
| Service pages | `components/service-detail-page.tsx` | Filters hardcoded testimonials by text; hides the section when empty |

## Adding a review

1. Copy the text, author, rating and date from the Google profile. Do not paraphrase.
2. Add the service clusters: `bridal`, `engagement`, `party`, `haircut`, `hair-treatment`, `hair-spa`, `keratin`, `extensions`, `facials`, `nails`, `threading`, `grooming`, `kids`, `general`.
3. If the text names staff, add `staffMentioned`. If any named person is not Kalpana, the review will not publish.
4. Run `npm run lint`, `npx tsc --noEmit` and `npm run build`. Check the rendered page.

## Current published set

- Bridal: Anisha Kamal (1)
- Engagement: Anisha Kamal (1)
- Hair spa: Manesh D (1)
- Haircut: Santhosh Anto, Sunil Kumar, Riya Nazeer, Jai Namu, Aravindhan V, Aneef vlogs
- Hair treatment: Manesh D, Bhuvanesh, Aneef vlogs
- General / nails / grooming: Santhosh Anto, Sunil Kumar
- Facials: Bhuvanesh (1)
- Excluded because the text names other staff: Sasikumar S, Renuka Jayaraman, Shashikala M, Ruth Njoy, Rajkumar R, Ram Kumar

## What not to do

- Do not put a bridal heading above general salon reviews.
- Do not add a review to “make up the numbers”.
- Do not claim a review is “verified” unless it is confirmed on the profile.
- Do not publish staff names, photos or roles without consent.
