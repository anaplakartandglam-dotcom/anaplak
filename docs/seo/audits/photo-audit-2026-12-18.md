# Photo audit — 2026-12-18

Scope: all 62 sitemap URLs on a local production build (`next start`, port 3100), desktop 1440×900 and mobile 390×844 (`scripts/photo-page-audit.py`), plus the gallery “Show more photos” interaction and all 187 files in `public/images`.

Automated result: 62/62 routes returned 200 on both viewports; 0 broken local images (every referenced file exists and loaded image requests returned 200); 0 page exceptions; 0 horizontal overflow; gallery “Show more” works (12 → 24 shown, 28 defined). Console errors in the harness came only from blocked third-party Google Maps embeds, not from site images.

Verdict: **Yes — photos need replacing.** The site is not short of images, but several are visibly watermarked, contain baked-in text, show the wrong subject, or use Western stock / obvious AI that does not match an Indian salon in Chennai. Full prompts and filenames are saved in `docs/seo/planning/photo-replacement-prompts.md`.

## What is wrong (priorities)

### P0 — Visible defects and wrong photos (fix first)

| File | Where | Problem |
|---|---|---|
| `images/services/bridal-makeup-chennai.jpg` | `/services`, bridal hero/cards, OG | Photographer watermark “RD PHOTOGRAPHER” top-left; stylised blue backdrop |
| `images/services/bridal-makeup-hairstyling-chennai.webp` | Home “Bridal Makeup” card | Same watermarked shoot |
| `images/about/bridal-makeup-artist-at-work.webp` | Home about block | Same watermarked shoot; alt says “artist at work”, photo is a posed bride |
| `images/blog/blog-1/bridal-makeup-hairstyling-chennai.jpg` | Blog cover `bridal-makeup-trends-2026` | Large “RD PHOTO” watermark top-left |
| `images/gallery/bridal-makeup-chennai-06.webp` | Gallery | Watermark corner; AI/stock studio look |
| `images/gallery/bridal-makeup-chennai-07.webp` | Gallery | Watermark corner; AI/stock studio look |
| `images/services/manicure-pedicure-chennai.webp` | Manicure & Pedicure hero, cards | Baked-in slogan “Care from heel, Comfort your feet” |
| `images/gallery/bridal-makeup-chennai-01.webp` | First gallery tile | Couple in pink studio, not salon work (exact duplicate of unused `fashion-editorial-makeup-studio-chennai.webp`) |
| `images/gallery/bridal-makeup-chennai-02.webp` | Second gallery tile | Same couple lying on floor, not makeup/hair work |
| `images/gallery/bridal-makeup-transformation-chennai-02.webp` | Home feature “Bridal makeup and hair styling service” | Casual floral-outfit hair photo, not bridal makeup |
| `images/gallery/hair-treatment-transformation-chennai-05.webp` | Home feature “Premium hair treatment results” | Exact duplicate of `services/engagement-makeup-chennai.webp` (bride in red) |
| `images/gallery/hair-coloring-transformation-chennai-04.webp` | Root Touch-Up hero/cards, home “Hair coloring and highlights transformation” | Man with sunglasses and high fade — wrong subject for root touch-up / colouring |

Also delete unused `images/services/eyebrow-threading-waxing-chennai.webp` (baked-in “THREADING / WAXING” text) and `images/services/party-makeup-chennai.jpg` (unused heavily AI face; old OG source).

### P1 — Unrelatable stock / obvious AI / reused photo

| File or set | Where | Problem |
|---|---|---|
| `images/services/hair-styling-chennai.jpg` | Hair Styling hero, `/services`, Blow Dry, many related cards | 1990s blonde Western updo |
| `images/services/hair-treatment-chennai.jpg` | Hair perming, keratin, hair spa, hair botox (all 4), home cards | Dark stock salon photo of a stylist blow-drying a Western client; one generic photo reused for four different treatments |
| `images/services/hair-coloring-balayage-chennai.jpg` | Home Hair Coloring card, Hair Highlights page, related cards | Before/after split of a blonde Western woman |
| `images/services/mens-hair-styling-chennai.jpg` | `/menu` Men’s Hair Styling, related cards | White barber cutting a white client; also used for Men’s Hair Colour |
| `images/services/womens-hair-styling-chennai.jpg` | `/menu` Women’s Hair Styling, Women’s Haircut page | Dated Western salon-dryer stock |
| `images/services/mens-salon-barbershop-chennai.jpg` | `/best-salon-in-chennai` background, Men’s Haircut page | Empty Western barbershop interior; no Indian staff/clients |
| `images/services/party-makeup-salon-chennai.jpg` | Party Makeup hero, `/services` card | Heavy AI/over-retouched model, exaggerated hair |
| `images/services/fashion-editorial-makeup-chennai.jpg` | Fashion & Editorial hero, `/services` card | Red latex gloves/hat Western stock; costume feel |
| `images/services/facial-treatments-chennai.jpg` | Facial Treatments hero, `/services` card | Generic light-skinned green-mask stock |
| `images/services/facial-treatment-spa-chennai.webp` | Home Facial Treatments card (duplicate of old blog-3 image) | Light-haired Western woman facial |
| `images/services/anti-aging-treatment-chennai.webp` | Anti-Aging hero, `/services` card | Fair Western model massage stock |
| `images/services/manicure-pedicure-chennai.jpg` | Home Nail & Beauty card | Western manicurist/client stock |
| `images/services/threading-waxing-chennai.jpg` | Threading & Waxing hero, `/services` card | Western stock, reads as cream facial rather than threading |
| `images/hero/premium-salon-beauty-experts-chennai.webp` | Home hero slide 1 | AI-style geometric-bob model; no salon context |
| `images/hero/bridal-makeup-glam-studio-chennai.webp` | Home hero slide 2 | Shows flat iron straightening hair, but headline is “BRIDAL MAKEUP GLAM STUDIO” |
| `images/hero/hair-styling-artists-chennai.webp` | Home hero slide 3 | Heavily contoured AI-style close-up; does not show styling |
| `images/hero/skin-care-beauty-bar-chennai.webp` | Home hero slide 4 | Two AI-looking Western women; no skin treatment |
| `images/about/anaplak-salon-interior.webp` | `/about` | Filename says interior; photo is a black-and-white portrait |
| 14 blog covers | `images/blog/blog-{2,3,4,5,6,7,8,9,10,11,12,13,14,17}/` | Western stock models (blonde hair, white barber, white faces), split-screen before/after, unrelated nurses; details in prompt file section D |

Blog-1 is counted in P0 (watermark). Two exact duplicates to resolve while replacing: `blog-3/skincare-routine-facial-treatments-chennai.webp` == `services/facial-treatment-spa-chennai.webp`; `blog-4/hair-color-trends-chennai.jpg` == `services/hair-coloring-balayage-chennai.jpg`.

### P2 — Deliberate AI-disclosure sets (replace only if client wants clean photorealistic set)

- **Academy: 17 files** in `images/academy/{makeup-course,nail-art-course,saree-draping-course}/`. All carry the visible “Image generated by AI” tag added deliberately (SEO tracker T55/T56). Content is on-topic and cast is Indian; prompts for 14 unique images + 3 derived OG crops are in prompt file section E.
- **Blog 20–24: 30 files** (5 covers + 25 inline). All carry the visible “Image generated by AI” tag added deliberately (tracker C20). Content is consistent and relatable; prompts for all 30 are in prompt file section F. Bump `?v=2` to `?v=3` or clear `.next/cache/images` after replacing.
- **Note:** do not remove the AI disclosure tag without client approval. For gallery/portfolio images, prefer real salon photos; generated placeholders must not be shown as real client results.

### OG cards and cleanup

- OG cards in `public/images/og/services/` are derived from service photos. Regenerate every affected card from its new source (table in prompt file section H). Currently `hair-botox`, `hair-spa` and `hair-perming` OG cards are identical, and `hair-treatment` and `keratin` cards are identical.
- Unused / dead: `components/team.tsx` (unused Italian stylist names) and `images/team/anaplak-stylist-02..08.jpg` can be deleted. Unreferenced files worth cleaning: `services/party-makeup-chennai.jpg`, `services/fashion-editorial-makeup-studio-chennai.webp`, `services/eyebrow-threading-waxing-chennai.webp`, `services/hair-extension-chennai.webp`, `services/hair-coloring-chennai.webp`, `services/hair-treatment-chennai.webp`, `hero/anaplak-salon-brand-poster.jpg` (408×544, used as blurred parallax; replace with a real higher-res photo if available).
- `hero/bridal-makeup-menu-banner.png` is fine but 1.2 MB PNG with empty alt; convert to WebP and add alt.
- Gallery filenames 26/27/28 show nail art under “bridal-hairstyling/makeup” names; visually acceptable in the portfolio, but rename/re-alt them and replace the generic “portfolio image 01” alts with descriptive alt text.

## Photos that look acceptable (no replacement required)

- Real/portfolio bridal, haircut, hairstyling and nail photos in `images/gallery/` and `images/about/hairstylist-haircut-salon.webp` (except the wrong/watermarked items above). Gallery alt text is generic and should be improved.
- `services/engagement-makeup-chennai.webp` (real-looking Indian bride), `services/hair-extension-chennai.jpg`, `services/hair-coloring-chennai.jpg` (colouring in progress), `services/hair-treatment-salon-chennai.jpg` (glossy hair close-up), `services/nail-art-extension-chennai.webp`, `services/nail-styling-chennai.jpg`.
- Blog covers `blog-15` (bridal trial), `blog-16` (HD vs airbrush flatlay), `blog-18` (dusky-skin bride with brush, low file size but on-topic), `blog-19` (South Indian bride in temple setting).
- `about/anaplak-salon-team.webp` and `team/kalpana-bridal-makeup-artist-chennai.jpg` are usable founder/team portraits (confirm they are both Kalpana).
- `images/og/anaplak-salon-chennai.jpg` (real salon sign) is fine.

## Suggested order

1. Replace P0 watermark/text/wrong-subject photos (12 files + delete the two bad unused files).
2. Replace hero slides (4) and the service/menu P1 set (18 prompts; 4 new filenames for hair treatment sub-services + 1 for men’s hair colour).
3. Replace the 14 Western blog covers.
4. Decide whether to regenerate the 47 disclosed-AI academy/blog images; if yes, use prompts E/F and keep disclosure rules.
5. Update alt text, regenerate OG cards, clear the image cache, then run `npm run build`, `npx tsc --noEmit`, `npm run check:seo`.
