# Sub-service pages — titles and URLs

**Status:** planning only. No pages built.
**Source:** `People also ask queries.docx` + `app/menu/page.tsx`.
**Minimum before build:** unique photos, 500+ words of first-hand detail, a real menu price, and links to/from the parent service page.

## Will `/services/service/sub-service` work?

Yes. The App Router supports nested folders:

```
app/services/bridal-makeup-chennai/page.tsx
app/services/bridal-makeup-chennai/hd-bridal-makeup/page.tsx
```

That renders `/services/bridal-makeup-chennai/hd-bridal-makeup`. The parent page is a normal static route, so there is no dynamic-route conflict.

Rules for these pages:

- Only build a sub-service page when it has **its own menu item or price**, **its own photos**, and **its own search intent**.
- Do not create one page per People Also Ask question. Group queries into one page.
- Every sub-service page needs a self-canonical, `Service` + `BreadcrumbList` schema, and links to the parent service and the booking page.
- Do not publish a blog and a service page targeting the same phrase with the same content. The service page sells; the blog explains.
- Add each new URL to `app/sitemap.ts` and the parent service page.

## Titles

| Parent service | New URL | Title (≤60) | Primary PAA query | Menu anchor |
|---|---|---|---|---|
| Bridal makeup | `/services/bridal-makeup-chennai/hd-bridal-makeup` | "HD Bridal Makeup in Chennai \| Anaplak" | Which makeup is best, 3D or HD? | HD Makeup ₹18,000 |
| Bridal makeup | `/services/bridal-makeup-chennai/airbrush-bridal-makeup` | "Airbrush Bridal Makeup in Chennai \| Anaplak" | Which makeup is costly, HD or airbrush? | Air Brush ₹30,000 |
| Bridal makeup | `/services/bridal-makeup-chennai/bridal-makeup-trial` | "Bridal Makeup Trial in Chennai \| Anaplak" | How long does bridal makeup take? | Trial Makeup ₹3,000 |
| Bridal makeup | `/services/bridal-makeup-chennai/south-indian-bridal-makeup` | "South Indian Bridal Makeup in Chennai \| Anaplak" | Which type of bridal makeup is best? | Bridal Classic Makeup ₹15,000 |
| Saree draping | `/services/saree-draping-chennai` (new parent) | "Saree Draping in Chennai \| Anaplak" | How much does saree draping cost? | Saree Drapping ₹2,000 |
| Saree draping | `/services/saree-draping-chennai/kanchipuram-saree-draping` | "Kanchipuram Saree Draping in Chennai \| Anaplak" | How do I drape a Kanchipuram silk saree? | Saree Drapping ₹2,000 |
| Saree draping | `/services/saree-draping-chennai/pre-pleated-saree` | "Pre-Pleated Saree Draping in Chennai \| Anaplak" | Is pre-pleating better than draping? | Saree Drapping ₹2,000 (confirm pre-pleating) |
| Saree draping | `/services/saree-draping-chennai/lehenga-draping` | "Lehenga Draping in Chennai \| Anaplak" | How should a lehenga be draped? | Not on menu — unverified |
| Curling / perming | `/services/hair-perming-chennai` (new parent) | "Hair Perming in Chennai \| Anaplak" | Does a perm damage your hair? | Perming ₹7,000 onwards |
| Curling / perming | `/services/hair-perming-chennai/partial-hair-perming` | "Partial Hair Perming in Chennai \| Anaplak" | What is partial perming? | Perming (Partial) ₹3,500 onwards |
| Curling / perming | `/services/hair-perming-chennai/body-wave-perm` | "Body Wave Perm in Chennai \| Anaplak" | Which perm gives loose waves? | Perming ₹7,000 onwards |
| Hair extension | `/services/hair-extension-chennai/tape-in-hair-extensions` | "Tape-In Hair Extensions in Chennai \| Anaplak" | How much do hair extensions cost in Chennai? | Tape Hair Extension ₹30,000 (100g onwards) |
| Hair extension | `/services/hair-extension-chennai/nano-ring-hair-extensions` | "Nano Ring Hair Extensions in Chennai \| Anaplak" | Which hair extension looks most natural? | Nano Hair Extension ₹30,000 (100g onwards) |
| Hair extension | `/services/hair-extension-chennai/clip-in-hair-extensions` | "Clip-In Hair Extensions in Chennai \| Anaplak" | Are clip-in extensions damaging? | Clip & Go ₹20,000 (100g onwards) |
| Hair extension | `/services/hair-extension-chennai/mens-hair-patch` | "Men's Hair Patch in Chennai \| Anaplak" | What is a non-surgical hair patch? | Mens Patch ₹25,000 (100g onwards) |
| Facials | `/services/facial-treatments-chennai/glutathione-facial` | "Glutathione Facial in Chennai \| Anaplak" | Which facial gives instant glow in parlour? | Glutathione Facial ₹5,000 |
| Facials | `/services/facial-treatments-chennai/bridal-facial` | "Bridal Facial in Chennai \| Anaplak" | Which facial is good for glowing skin for bride? | Bride & Groom Spl ₹6,000 |
| Facials | `/services/facial-treatments-chennai/hydrafacial` | "HydraFacial in Chennai \| Anaplak" | Which is better, facial or HydraFacial? | **Not on menu — do not build yet** |
| Keratin | `/services/hair-treatment-chennai/keratin-treatment` | "Keratin Treatment in Chennai \| Anaplak" | How much does a keratin treatment cost in Chennai? | Keratin ₹7,000 onwards |
| Keratin | `/services/hair-treatment-chennai/partial-keratin` | "Partial Keratin Treatment in Chennai \| Anaplak" | What is partial keratin? | Keratin (Partial) ₹3,500 onwards |
| Keratin | `/services/hair-treatment-chennai/keratin-smoothening` | "Keratin Smoothening in Chennai \| Anaplak" | Is keratin better than smoothening? | Keratin ₹7,000 onwards |
| Hair botox | `/services/hair-botox-treatment-chennai/botoplex` | "Botoplex Treatment in Chennai \| Anaplak" | Is botoplex better than hair botox? | Botoplex ₹8,000 (customised) |
| Nail art | `/services/nail-art-extension-chennai/gel-nail-extensions` | "Gel Nail Extensions in Chennai \| Anaplak" | Is gel or acrylic better? | Gel Extension ₹2,500 |
| Nail art | `/services/nail-art-extension-chennai/acrylic-nail-extensions` | "Acrylic Nail Extensions in Chennai \| Anaplak" | Which nail extension is costly? | Acrylic Extensions ₹2,700 |
| Nail art | `/services/nail-art-extension-chennai/soft-gel-nails` | "Soft Gel Nails in Chennai \| Anaplak" | What is the healthiest nail extension? | Soft Gel Extension ₹2,500 |
| Nail art | `/services/nail-art-extension-chennai/bridal-nail-art` | "Bridal Nail Art in Chennai \| Anaplak" | What is the price of nail art in Chennai? | Bridal Customised Nail Art ₹1,500 onwards |

## Build order

1. Bridal sub-services (highest commercial intent, prices already on the menu).
2. Keratin and hair extensions (menu prices exist, PAA volume is high).
3. Saree draping parent + 3 sub-services.
4. Facials (skip HydraFacial until confirmed).
5. Nail art and perming.
6. Botoplex last.

## Not sub-services

- **Makeup class**, **hairstyling class**, **nail art class** → `/academy/...`, see `academy-pages.md`.
- **Curling with a tong or iron** is styling, not a perm. Do not create a separate page until the founder confirms the service and price.
