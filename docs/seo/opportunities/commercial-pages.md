# Commercial and conversion pages

These pages support booking intent without competing with `/menu` or the existing service pages. Status for every page: `../planning/page-build-todo.md`.

## 1. Bridal hub — `/bridal`

**Why:** one page for the whole bridal journey; it targets "bridal makeup Chennai", "bridal package" and "saree draping for bride" together and sends link equity to every bridal page.

**Sections:**

- H1: "Bridal Makeup & Styling in Chennai"
- What is included in a bridal booking
- Links to `/services/bridal-makeup-chennai`, the trial, HD, airbrush, South Indian, saree draping and bridal hair pages
- Real bridal photos (consent required)
- Bridal reviews from `data/reviews.ts`
- Menu-based prices: Classic ₹15,000, HD ₹18,000, Glossy ₹22,000, Airbrush ₹30,000, trial ₹3,000, saree ₹2,000, hair ₹3,000
- Timeline: trial → skin prep → wedding day
- FAQ: trial, travel, group bookings, deposits
- Booking and WhatsApp CTAs

**Schema:** `CollectionPage` + `ItemList` of the bridal services. No review schema.

**Do not** invent a "bridal package" price. Use the menu items or ask the founder for a package definition.

## 2. Men's grooming hub — `/mens-grooming`

**Why:** men's searches are separate from the unisex page, and the menu already has the services.

**Sections:**

- H1: "Men's Grooming in Chennai"
- Haircut, beard trim/design, executive shave, men's colour, men's facial, hair patch
- Prices from the menu (Premier ₹900, Top ₹1,100, Director ₹1,300, beard trim ₹200, patch ₹25,000)
- Groom package section, linking to the bridal hub
- Booking CTA

**Schema:** `CollectionPage` + `ItemList`.

## 3. Kids salon — `/kids-salon`

**Why:** parents search separately, and the menu already has kids cut and kids makeup.

**Sections:**

- H1: "Kids Salon in Chennai"
- Kids cut (below 7) ₹650 / ₹750
- Kids makeup (below 15) ₹3,000
- First-haircut guidance and what to expect
- Photos only with parent consent
- Booking CTA

**Confirm** that kids services are currently offered and whether a child-friendly stylist is available. Do not claim "child-safe products" without proof.

## 4. Packages and offers — `/packages`

**Why:** "salon package Chennai" and "bridal package" are commercial searches. `/menu` lists the packages but is not built around them.

**Sections:**

- The four existing packages: Classic Men ₹4,999, Classic Women ₹5,999, Premium Men ₹7,999, Premium Women ₹8,999
- What each includes and who it suits
- Validity and booking terms
- Link to `/menu` for the full price list

**Rules:** confirm the offer prices and validity with the founder before publishing. If the offers are temporary, use a dated page or remove it after the campaign.

## 5. Gift vouchers — `/gift-cards`

**Why:** seasonal and corporate gifting searches; low competition.

**Needed before build:** denominations, expiry, whether transferable, how redeemed, online or in-salon only. No page until the terms exist.

## 6. Comparison pages

These are blogs, not service pages. Some are already planned.

| Comparison | Status | URL |
|---|---|---|
| HD vs airbrush bridal makeup | ✅ Deployed | `/blogs/hd-vs-airbrush-bridal-makeup` |
| Keratin vs smoothening | ✅ Deployed | `/blogs/keratin-vs-smoothening` |
| Partial vs full keratin | ✅ Deployed | `/blogs/partial-vs-full-keratin` |
| Perm vs curling tong | ✅ Deployed | `/blogs/perm-vs-curling-tong` |
| Hair botox vs keratin | ⬜ Not created | Planned in `../planning/page-build-todo.md` |
| Tape-in vs nano ring | ⬜ Not created | Planned in `../planning/page-build-todo.md` |
| Gel vs acrylic vs polygel | ⬜ Not created | Planned in `../planning/page-build-todo.md` |
| HydraFacial vs regular facial | ⬜ Not created | Blocked: HydraFacial is not on the menu |

Do not create a comparison page and a blog on the same comparison.

## 7. Cost guides

Cost searches are high intent. Keep them as blogs that link to `/menu`, not as a second pricing page.

| Guide | Status |
|---|---|
| Bridal makeup cost in Chennai | ⬜ Not created — planned in `../planning/page-build-todo.md` |
| Hair extension cost in Chennai | ⬜ Not created — planned in `../planning/page-build-todo.md` |
| Perming cost and aftercare | ✅ Deployed — `/blogs/hair-perming-chennai-guide` |
| Hair spa cost | `hair-spa-chennai` service page already shows ₹3,000 / ₹4,000 |
| Keratin cost | `keratin-treatment-guide` blog + keratin service pages |

Every price must match `app/menu/page.tsx`. No competitor price tables.
