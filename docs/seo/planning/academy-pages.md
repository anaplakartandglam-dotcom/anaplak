# Academy pages — titles and URLs

**Status:** planning only. Do not publish until the founder confirms the syllabus, duration, fees and certificate. No course price is on `app/menu/page.tsx`, so none is written here.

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
- Until details are confirmed, keep the pages out of the sitemap or set them `noindex`.

## Titles

| Type | URL | Title (≤60) | Target query | Blocked on |
|---|---|---|---|---|
| Hub | `/academy` | "Makeup & Beauty Courses in Chennai \| Anaplak" | makeup academy in Chennai | Course list + fees |
| Makeup | `/academy/makeup-course-chennai` | "Makeup Course in Chennai \| Anaplak Academy" | makeup course in Chennai | Syllabus, duration, fees |
| Makeup | `/academy/makeup-course-chennai/beginner-makeup-course` | "Beginner Makeup Course in Chennai \| Anaplak" | beginner makeup class | Level content, kit |
| Makeup | `/academy/makeup-course-chennai/bridal-makeup-course` | "Bridal Makeup Course in Chennai \| Anaplak" | bridal makeup course | Bridal module outline |
| Makeup | `/academy/makeup-course-chennai/personal-makeup-class` | "Personal Makeup Class in Chennai \| Anaplak" | personal makeup class | Class format, hours |
| Hairstyling | `/academy/hairstyling-course-chennai` | "Hairstyling Course in Chennai \| Anaplak Academy" | hairstyling course | Syllabus, duration, fees |
| Hairstyling | `/academy/hairstyling-course-chennai/beginner-hairstyling-course` | "Beginner Hairstyling Course in Chennai \| Anaplak" | beginner hair styling class | Level content |
| Hairstyling | `/academy/hairstyling-course-chennai/bridal-hairstyling-course` | "Bridal Hairstyling Course in Chennai \| Anaplak" | bridal hairstyling course | Bridal module |
| Hairstyling | `/academy/hairstyling-course-chennai/advanced-hairstyling-course` | "Advanced Hairstyling Course in Chennai \| Anaplak" | advanced hair styling course | Prerequisites |
| Nail art | `/academy/nail-art-course-chennai` | "Nail Art Course in Chennai \| Anaplak Academy" | nail art course in Chennai | Syllabus, duration, fees |
| Nail art | `/academy/nail-art-course-chennai/beginner-nail-art-course` | "Beginner Nail Art Course in Chennai \| Anaplak" | nail art class for beginners | Kit, hours |
| Nail art | `/academy/nail-art-course-chennai/gel-extension-course` | "Gel Extension Course in Chennai \| Anaplak" | gel nail extension course | Product kit, level |
| Saree draping | `/academy/saree-draping-course-chennai` | "Saree Draping Course in Chennai \| Anaplak" | saree draping class | Confirm the course exists |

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
