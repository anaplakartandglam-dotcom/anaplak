import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"
import JsonLd from "@/components/json-ld"
import TrackLink from "@/components/track-link"
import { businessInfo, whatsappDeepLink } from "@/data/businessInfo"
import { courseCommon, coursePages } from "@/data/courseData"

const url = `${businessInfo.url}/academy`
/* A real 1200x630 social card. The logo is 266x69 and renders badly in link previews. */
const ogImage = "/images/academy/makeup-course/makeup-course-chennai-og.webp"

export const metadata: Metadata = {
  title: "Beauty Courses in Chennai | Anaplak Academy",
  description:
    "Makeup, nail art and saree draping courses in Chennai. A 16-day bridal masterclass with hairstyling, a 5-day nail course and a one-day saree class.",
  alternates: { canonical: url },
  openGraph: {
    title: "Beauty Courses in Chennai | Anaplak Academy",
    description:
      "Makeup, nail art and saree draping courses in Chennai. A 16-day bridal masterclass with hairstyling, a 5-day nail course and a one-day saree class.",
    url,
    type: "website",
    images: [{ url: ogImage, width: 1200, height: 630, alt: "Beauty courses at Anaplak Academy, Chennai" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Beauty Courses in Chennai | Anaplak Academy",
    description:
      "Makeup, nail art and saree draping courses in Chennai. A 16-day bridal masterclass with hairstyling, a 5-day nail course and a one-day saree class.",
    images: [ogImage],
  },
}


const facts = [
  { label: "Level", value: "Beginner to advanced" },
  { label: "Who can join", value: courseCommon.eligibility },
  { label: "Classes", value: "Offline at the Maduravoyal salon. Ask the team for batch dates and timings" },
  { label: "Certificate", value: "Anaplak certificate" },
  { label: "Internship", value: "Available. Ask the team for details" },
  { label: "Trainer", value: "Kalpana, 6+ years of experience" },
]

const btnPrimary =
  "inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#F8C8DC] text-black font-semibold hover:bg-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8C8DC]"


/* Short names for link text, so each link says which course it opens. */
const shortNames: Record<string, string> = {
  "makeup-course-chennai": "makeup masterclass",
  "nail-art-course-chennai": "nail art course",
  "saree-draping-course-chennai": "saree draping course",
}

const whatsappHref = whatsappDeepLink(
  "Hi, I'd like details about the bridal makeup masterclass, nail art and saree draping courses at Anaplak Academy."
)

export default function AcademyPage() {
  const listSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Anaplak Academy Courses",
    itemListElement: coursePages.map((course, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: course.name,
      url: `${businessInfo.url}/academy/${course.slug}`,
    })),
  }


  return (
    <main className="min-h-screen bg-black">
      <JsonLd id="academy-list-schema" data={listSchema} />
      <Header />

      {/* Hero */}
      <section className="pt-32 md:pt-40 pb-14 md:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="text-[#F8C8DC] font-medium">Anaplak Academy, Maduravoyal</p>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.05] tracking-tight text-balance">
              Beauty Courses in Chennai
            </h1>
            <p className="mt-6 text-lg text-gray-300 leading-relaxed max-w-[62ch]">
              Makeup, nail art and saree draping courses at Anaplak, Maduravoyal. A 16-day bridal masterclass
              with hairstyling, a 5-day nail course and a one-day saree class.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
            <TrackLink kind="whatsapp_click" href={whatsappHref} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
              Ask about the next batch
            </TrackLink>
          </div>
        </div>
      </section>

      {/* Courses: one row each, image side alternates */}
      <section className="px-4 sm:px-6 lg:px-8 pb-16 md:pb-24">
        <ol className="max-w-7xl mx-auto border-t border-white/15">
          {coursePages.map((course, index) => {
            const flip = index % 2 === 1
            const shortName = shortNames[course.slug] ?? "course"
            return (
              <li key={course.slug} className="py-12 md:py-16 border-b border-white/15">
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                  <Link
                    href={`/academy/${course.slug}`}
                    tabIndex={-1}
                    aria-hidden="true"
                    className={`lg:col-span-6 block overflow-hidden rounded-[2rem] ${flip ? "lg:order-2" : ""}`}
                  >
                    <Image
                      src={course.heroImage.src}
                      alt=""
                      width={course.heroImage.width}
                      height={course.heroImage.height}
                      sizes="(max-width: 1024px) 100vw, 640px"
                      className="w-full h-auto"
                    />
                  </Link>
                  <div className="lg:col-span-6">
                    <dl className="flex flex-wrap gap-x-8 gap-y-1 text-sm">
                      <div>
                        <dt className="sr-only">Duration</dt>
                        <dd className="text-[#F8C8DC] font-semibold">{course.duration}</dd>
                      </div>
                      <div>
                        <dt className="sr-only">Level</dt>
                        <dd className="text-gray-400">{course.level}</dd>
                      </div>
                    </dl>
                    <h2 className="mt-3 text-3xl md:text-4xl font-bold text-white leading-tight text-balance">
                      <Link href={`/academy/${course.slug}`} className="hover:text-[#F8C8DC] transition-colors">
                        {course.name}
                      </Link>
                    </h2>
                    <p className="mt-4 text-gray-300 leading-relaxed max-w-[58ch]">{course.metaDescription}</p>
                    <p className="mt-5 text-sm text-gray-400">
                      <span className="text-gray-200 font-semibold">You learn: </span>
                      {course.teaches.join(", ")}
                    </p>
                    <Link
                      href={`/academy/${course.slug}`}
                      className="mt-7 inline-flex items-center px-6 py-3 rounded-full border border-[#F8C8DC]/60 text-[#F8C8DC] font-semibold text-sm hover:bg-[#F8C8DC] hover:text-black transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8C8DC]"
                    >
                      See the {shortName}
                    </Link>
                  </div>
                </article>
              </li>
            )
          })}
        </ol>
      </section>

      {/* What every course includes */}
      <section className="py-16 md:py-24 bg-[#0E0E0E] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <h2 className="lg:col-span-4 text-3xl md:text-4xl font-bold text-white leading-tight">
            What every course includes
          </h2>
          <dl className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 border-t border-white/15">
            {facts.map((fact) => (
              <div key={fact.label} className="py-5 border-b border-white/15">
                <dt className="text-sm text-[#F8C8DC]">{fact.label}</dt>
                <dd className="mt-1 text-white font-semibold leading-snug">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Fees and booking */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto rounded-[2rem] bg-[#F8C8DC] text-black px-6 py-12 sm:px-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">Ask for the syllabus and fee</h2>
            <p className="mt-4 text-lg leading-relaxed text-black/80 max-w-[55ch]">
              The full syllabus, fee, instalment options and the next start date are shared on WhatsApp or over
              a call.
            </p>
            <p className="mt-6 text-sm text-black/65">
              Certificates are issued by Anaplak Art And Glam Salon. We do not claim external accreditation.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
            <TrackLink
              kind="whatsapp_click"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-black text-white font-semibold hover:bg-[#53675C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              WhatsApp Anaplak Academy
            </TrackLink>
            <TrackLink
              kind="phone_click"
              href={businessInfo.phone.primaryHref}
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-black/40 font-semibold hover:border-black transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              Call {businessInfo.phone.primaryDisplay}
            </TrackLink>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
