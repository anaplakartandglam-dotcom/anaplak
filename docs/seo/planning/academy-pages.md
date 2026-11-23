# Academy pages — titles and URLs

**Status:** the hub and four core course pages are built. Fees are shared on request; no price is published. Sub-level pages remain planned.

## URL structure

Use a separate `/academy` section. Course seekers and salon clients are different audiences, and `Course` schema should not be mixed into the salon's `Service` markup.

```
app/academy/page.tsx
app/academy/makeup-course-chennai/page.tsx
app/academy/makeup-course-chennai/beginner-makeup-course/page.tsx
```

Rules:

- One `Course` schema per course page. Never invent accreditation, placement or certification.
- Each page needs: who it is for, what is covered, duration, batch size, what to bring, fees, and an enquiry CTA.
- Link every course page to the matching salon service page and to the academy hub.
- Until details are confirmed, keep the pages out of the sitemap or set them `noindex`. The built pages have confirmed durations, certificate and eligibility.

## Titles

| Type | URL | Title (≤60) | Target query | Status |
|---|---|---|---|---|
| Hub | `/academy` | "Beauty Courses in Chennai \| Anaplak Academy" | beauty courses in Chennai | ✅ live |
| Makeup | `/academy/makeup-course-chennai` | "Makeup Course in Chennai \| Anaplak Academy" | makeup course in Chennai | ✅ live, 15 days |
| Hairstyling | `/academy/hairstyling-course-chennai` | "Hairstyling Course in Chennai \| Anaplak Academy" | hairstyling course | ✅ live, 60 days |
| Nail art | `/academy/nail-art-course-chennai` | "Nail Art Course in Chennai \| Anaplak Academy" | nail art course in Chennai | ✅ live, 7 days |
| Saree draping | `/academy/saree-draping-course-chennai` | "Saree Draping Course in Chennai \| Anaplak" | saree draping class | ✅ live, 1 day |
| Makeup | `/academy/makeup-course-chennai/beginner-makeup-course` | "Beginner Makeup Course in Chennai \| Anaplak" | beginner makeup class | ⬜ planned |
| Makeup | `/academy/makeup-course-chennai/bridal-makeup-course` | "Bridal Makeup Course in Chennai \| Anaplak" | bridal makeup course | ⬜ planned |
| Makeup | `/academy/makeup-course-chennai/personal-makeup-class` | "Personal Makeup Class in Chennai \| Anaplak" | personal makeup class | ⬜ planned |
| Hairstyling | `/academy/hairstyling-course-chennai/beginner-hairstyling-course` | "Beginner Hairstyling Course in Chennai \| Anaplak" | beginner hair styling class | ⬜ planned |
| Hairstyling | `/academy/hairstyling-course-chennai/bridal-hairstyling-course` | "Bridal Hairstyling Course in Chennai \| Anaplak" | bridal hairstyling course | ⬜ planned |
| Hairstyling | `/academy/hairstyling-course-chennai/advanced-hairstyling-course` | "Advanced Hairstyling Course in Chennai \| Anaplak" | advanced hair styling course | ⬜ planned |
| Nail art | `/academy/nail-art-course-chennai/beginner-nail-art-course` | "Beginner Nail Art Course in Chennai \| Anaplak" | nail art class for beginners | ⬜ planned |
| Nail art | `/academy/nail-art-course-chennai/gel-extension-course` | "Gel Extension Course in Chennai \| Anaplak" | gel nail extension course | ⬜ planned |

## Questions the academy pages must answer

These are the relevant PAA themes, rewritten as course questions:

- How long is the course, and how many classes per week?
- Do I need prior experience?
- What is included in the kit, and what do I buy?
- Will I get a certificate, and who issues it?
- Can I take the class if I only want to learn for myself?
- What is the fee, and can it be paid in instalments?
- Do you help with bridal bookings or placement after the course?

Every answer is unverified until the founder confirms it. See `unverified-content.md`.

## Do not copy from PAA

The PAA file has no course-specific queries. Do not stretch salon questions such as "Which salon brand is best?" into academy pages.
