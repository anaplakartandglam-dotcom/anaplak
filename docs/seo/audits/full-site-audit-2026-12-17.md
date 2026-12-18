# Full site audit — 2026-12-17

Scope: all 61 sitemap URLs on a local production build (`next start`), desktop 1440 px and mobile 390 px, using Playwright. The audit covered technical SEO, accessibility, interactions, links, performance, grammar and fact checks (prices against `app/menu/page.tsx`, claims against `docs/seo/planning/unverified-content.md`).

## Automated checks

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Pass |
| `npm run lint` | 0 errors, 17 pre-existing warnings |
| `npm run build` | Pass, 65 static pages |
| `npm run check:seo` | Pass |
| `npm run check:ai` | 24 posts, 0 below 85 |

## Technical SEO crawl (61 pages)

All pass: HTTP 200, exactly one H1, no heading skips, title 30–65 chars, description 110–160, canonical = page URL, og:url = canonical, og:image present, valid JSON-LD, no duplicate titles or descriptions, no images without alt, no broken images, no horizontal overflow at 390 px, no JS errors.
Redirects: `www` → non-www 301 (path + query kept); `/academy/hairstyling-course-chennai` 301 → makeup course. 404 page returns 404. `robots.txt` has the sitemap and no `/_next` block. Security headers present (HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy).
External links: all 200, apart from Claude/Perplexity (bot protection; they work in a browser) and Facebook (returns 400 to scripts, so check by hand).
Weakly linked (≤2 inbound pages): `/blogs/bridal-beauty-checklist-before-wedding`, `/services/hair-botox-treatment-chennai`, `/academy/nail-art-course-chennai`, `/academy/saree-draping-course-chennai`.

## Interactions (Playwright)

Pass: mobile menu open/navigate/close; blog search, empty state, pagination, sort; gallery "Show more" (12→24), lightbox open/close on Escape; FAQ details; tel link format; WhatsApp float; map iframe has a title and loads lazily.

## Fixed in this session

| Issue | Fix |
|---|---|
| Review card showed "Invalid Date" on `/`, `/about`, `/best-salon-in-chennai` (review without `date`; `dateLabel` ignored) | `components/testimonials.tsx` falls back to `dateLabel`, else shows no date |
| `<a><button>` nesting on the header CTA (desktop and mobile menu) and homepage hero: invalid HTML, two tab stops per CTA | Inner `<button>` → styled `<span>`; added `rel="noopener noreferrer"` |
| Closed mobile menu still received keyboard focus (12 off-screen tab stops on every page) | `inert={!open}` on `#mobile-menu` |
| Gallery tiles not reachable by keyboard | `role="button"`, `tabIndex`, label, Enter/Space, focus ring |
| `/about` video play button had no accessible name | `aria-label` added |
| 128 stray " , " fragments (old em-dash replacement) across 11 service pages, `serviceData.ts`, homepage about block | List items now "Title: detail" (template splits on the first colon); prose uses commas/parentheses |
| `/contact` paragraph: grammar errors, stray `"`, and "dedicated Ground Floor parking garages" (beyond the confirmed "ground floor parking is available") | Rewritten with the same services and the confirmed parking fact only |
| Menu typo "Saree Drapping" | "Saree Draping" |
| `/about` Instagram handle shown as `@anaplakartandglam` | `@anaplak_art_and_glam_salon` (matches `businessInfo`) |
| Footer "Contacts +", homepage "strong healthy", phone shown as "+9198400 88867" | Corrected |
| `llms.txt` missing `/salon-in-maduravoyal`, hair perming and hair spa | Added, menu prices only |

Verified after the fix: rebuild, full re-crawl (0 issues), 0 nested interactive elements, 0 closed-menu tab stops, gallery opens via keyboard, no "Invalid Date" anywhere, process steps render as title + detail.

## Open: needs client decision (not changed)

### Unsupported claims (break the AGENTS.md / "Claims to avoid" rules)
1. Homepage "Why choose" (`components/why-choose-us.tsx`): "Award-winning salon", "23 certified beauty specialists trained … from around the world", "We exclusively use internationally recognized luxury brands".
2. `/about` stats: "20 BARBER AWARDS", "100+ HAIRCUTS PER MONTH", and barbershop template cards ("Razor Shaving", "Beard Trim") whose text does not match the heading. FAQ (and its FAQPage schema) repeats "internationally recognized premium brands".
3. `/about` FAQ says bridal packages *include* the trial and on-location service; the menu prices Trial Makeup ₹3,000 and Outdoor Charges ₹3,000 separately.
4. Bridal service: "touch-up kit" and "complimentary anniversary makeup session"; engagement: "complimentary hairstyling" (menu lists Hair Style ₹3,000). Bridal inclusions are still open question #3.
5. "Best"/"top-rated" self-claims: homepage hero "Best bridal makeup…", `/best-salon-in-chennai` ("We are the best beauty salon in Chennai, a top rated parlour", "Top-rated salon" meta description, "no hidden charges", "free consultations").
6. `/kalpana`: "trust of thousands of clients" (elsewhere 1000+), "premier salon", and an "isn't X — it's Y" construction with em dashes.
7. Homepage service card lists "Balayage"; it is not on the menu (open founder question 6.3).

### Prices that do not match the menu
8. Nail art page: "Nail art or polish alone starts from ₹1,000" and "Starting at ₹1,000"; the menu has Basic Nail Art ₹500.
9. Hair botox comparison table: "Smoothening ₹7,000"; smoothening is not a menu item.
10. Hair treatment page: "hair dryness spa from ₹4,000"; not a menu item (Shea Hair Spa is ₹4,000+).
11. Homepage FAQ and hair treatment page: "keratin ₹3,500 to ₹7,000" reads as a cap; the menu says ₹7,000 onwards.
12. `llms.txt` lists anti-aging "from ₹3,000, 45–60 min"; the page states Gensly/Casmara from ₹5,000.

### Contradictions between pages
13. Bridal trial timing: bridal page "2–3 weeks before", trial guide and checklist "4 to 8 weeks", trends blog "3 to 6 months ahead".
14. Men's trims: men's trends blog "every 3 to 5 weeks"; men's haircut page "every 6 to 8 weeks".
15. Wedding-morning time: bridal page "4 to 6 hours"; South Indian guide "2 to 3 hours".
16. Washing after keratin: `keratin-vs-smoothening` "wait at least 72 hours" for both; aftercare post says it depends on the formula.

### Other
17. Spelling: site mixes "color/coloring" (homepage card, menu copy, hair-colouring FAQ, `hair-color-trends`) with "colour". The `/services/hair-coloring-chennai` URL stays as is.
18. No `<main>` landmark on `/menu`, `/about`, `/contact`, `/kalpana`.
19. Hero "Book Appointment" sets `fontFamily: "Gilroy"` inline, but Gilroy is not loaded, so it renders in a serif fallback (pre-existing).
20. ~320 KB of JS on every page; Lighthouse on a Vercel preview is still needed (T15).
21. Dead code with fake data: `components/team.tsx` (placeholder Italian stylist names) and `components/WhyChooseUs.tsx` are not imported anywhere and can be deleted.
22. Source images over 1 MB in `public/images/services` and `gallery` (served via next/image, so only build/optimiser cost).

## Follow-up 2026-12-18: prices and timings resolved

Decisions: prices come only from `app/menu/page.tsx`; bridal duration = the bridal service page (4 to 6 hours); trial timing and men's cut interval set from research.

| Item | Change |
|---|---|
| 8 Nail art | Starting price ₹500 (Basic Nail Art); "basic nail art ₹500, gel polish ₹1,000" on the page, meta and homepage FAQ data |
| 9 Smoothening ₹7,000 | Botox comparison table: keratin "From ₹3,500 (partial), ₹7,000 (full head)"; smoothening "Not on our menu; ask us" |
| 10 Hair dryness spa | Now "Shea hair spa from ₹4,000" |
| 11 Keratin range | "starts at ₹3,500 for a partial head and ₹7,000 for a full head" (homepage FAQ + hair treatment FAQ) |
| 12 Anti-aging in llms.txt | No change needed: matches the page's own starting price |
| 13 Bridal trial | 4 to 8 weeks before the wedding everywhere (bridal FAQ, trends blog TL;DR + FAQ, South Indian guide, llms.txt). Research: most bridal sources put the trial 4 to 8 weeks out ([WeddingWire](https://www.weddingwire.com/wedding-ideas/wedding-hair-and-makeup-trial), [Easy Weddings](https://easyweddings.com.au/WeddingHair/advice/whens-the-best-time-to-have-a-hair-and-makeup-trial), [The Knot](https://www.theknot.com/content/working-with-a-wedding-hairstylist)). Peak-season advice to book the *artist* 3 to 6 months ahead kept |
| 14 Men's cuts | Short men's cuts every 3 to 5 weeks, fades sooner, longer styles about 6 weeks (men's haircut FAQ, hair-styling FAQ, 3:2:1 answer); women stay 6 to 8 weeks. Research: short cuts 2 to 4 weeks, growing out 4 to 6 ([Wahl](https://wahlusa.com/expert-advice/haircutting/how-often-do-men-get-haircuts), [Davines](https://us.davines.com/blogs/news/how-often-should-you-get-a-haircut), [Sharpologist](https://sharpologist.com/how-often-should-men-get-haircuts/)) |
| 15 Wedding-morning time | South Indian guide now 4 to 6 hours, matching the bridal service page |

Verified: `tsc`, `check:seo`, `check:ai` (24 / 0 below 85), `npm run build` (65 pages); rendered HTML of the 9 changed pages contains the new text, none of the old text, and every ₹ value exists in the menu. Items 1–7 and 16–22 remain open.
