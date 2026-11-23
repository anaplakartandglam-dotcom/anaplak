# Page build to-do — site inventory

Track every page we plan to build, its URL, whether the content is ready, and what it is waiting on.
Related plans: `sub-service-pages.md`, `academy-pages.md`, `blog-posts.md`, `../opportunities/README.md`.

**Legend:** ✅ live · 🟡 ready to build · ⛔ blocked · ⬜ planned

## Hair treatment cluster

| Page | URL | Status | Data ready | Waiting on | Owner |
|---|---|---|---|---|---|
| Hair treatments (parent) | `/services/hair-treatment-chennai` | ✅ live, needs hub rewrite | Yes | Reposition as an overview that links to sub-pages | Dev |
| Keratin treatment | `/services/hair-treatment-chennai/keratin-treatment` | 🟡 ready | Yes | Build page; brand name not needed | Dev |
| Partial keratin | `/services/hair-treatment-chennai/partial-keratin` | ⬜ planned | Yes | Build after the main keratin page | Dev |
| Hair perming | `/services/hair-treatment-chennai/hair-perming` | ⛔ blocked | No | Seven owner answers below | Founder |
| Partial perming | `/services/hair-treatment-chennai/partial-perming` | ⛔ blocked | No | Same as perming | Founder |
| Hair spa | `/services/hair-spa-chennai` | ✅ live | Yes | Decide whether it stays top-level or moves under hair treatment | Dev |
| Hair botox | `/services/hair-botox-treatment-chennai` | ✅ live | Yes | Same URL-pattern decision | Dev |

### Keratin page — build checklist

- [ ] Create `app/services/hair-treatment-chennai/keratin-treatment/page.tsx`
- [ ] Use the existing service template (`ServiceDetailPage`)
- [ ] Title: `Keratin Treatment in Chennai | Anaplak` (39 chars)
- [ ] Description 70–160 chars, using only repo facts
- [ ] H1: keratin treatment in Chennai, Maduravoyal
- [ ] Sections: what is included, partial vs full, who it suits, who should avoid, 2–3 hour process, 72-hour aftercare, 3–6 month results, cost
- [ ] Prices: partial from ₹3,500, full from ₹7,000 (menu)
- [ ] Service + FAQPage + BreadcrumbList schema via the template
- [ ] Parent page links down to this page
- [ ] Link up to the parent and across to `/services/hair-botox-treatment-chennai`
- [ ] Link from `/blogs/keratin-treatment-guide` and `/blogs/keratin-vs-smoothening`
- [ ] Add to `app/sitemap.ts`
- [ ] Real photos (optional; use existing hair-treatment image until supplied)
- [ ] No brand name, no “permanent”, no medical claims

### Perming page — owner answers required

- [ ] Is “curling” a perm or tong/iron styling? (Menu has both Perming and Tongs ₹1,700 / Ironing ₹1,800)
- [ ] Which curl types are offered: body wave, spiral, root perm, other?
- [ ] Perm process and product/brand used
- [ ] Aftercare: when to wash, which products, how to sleep on it
- [ ] Who should avoid it: recent colour/bleach, damaged hair, scalp issues, pregnancy
- [ ] How long a perm lasts at Anaplak, and whether partial perming is still offered
- [ ] Real perming photos and one client review

### URL-pattern decision

Hair botox and hair spa are top-level service pages. Keratin and perming would be nested.
Pick one of these before building more:

1. **Keep nested** for keratin/perming only, and leave botox and spa where they are. Simple, but inconsistent.
2. **Flatten everything** to `/services/keratin-treatment-chennai` and `/services/hair-perming-chennai`. Consistent, but creates new top-level pages.
3. **Nest all hair treatments** under `/services/hair-treatment-chennai/...` and 301 the botox and spa pages. Cleanest long term, but needs redirects and sitemap updates.

Decision: ⬜ not made.

## Other clusters

| Cluster | Tracker | Status |
|---|---|---|
| Bridal sub-services | `sub-service-pages.md` | ⬜ planned |
| Saree draping | `sub-service-pages.md` | ⬜ planned |
| Hair extensions | `sub-service-pages.md` | ⬜ planned |
| Facials | `sub-service-pages.md` | ⛔ HydraFacial blocked |
| Nails | `sub-service-pages.md` | ⬜ planned |
| Academy | `academy-pages.md` | ✅ hub + 4 core courses live; sub-pages planned |
| Blog posts | `blog-posts.md` | ⬜ planned |
| Hubs and trust pages | `../opportunities/README.md` | ⬜ planned |

## Definition of done for any new page

- [ ] Unique title ≤60 and description 70–160
- [ ] One H1
- [ ] Self-canonical
- [ ] Schema valid and server-rendered
- [ ] Linked from at least one existing page
- [ ] Links out to parent, booking and one related page
- [ ] Added to `app/sitemap.ts`
- [ ] `npm run build`, `npx tsc --noEmit`, `npm run lint`, `npm run check:titles` pass
- [ ] No invented facts or prices
