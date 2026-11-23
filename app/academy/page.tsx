import type { Metadata } from "next"
import Link from "next/link"
import { Clock, GraduationCap, Award, Briefcase, Users, Monitor } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHeader from "@/components/page-header"
import JsonLd from "@/components/json-ld"
import TrackLink from "@/components/track-link"
import { businessInfo, whatsappDeepLink } from "@/data/businessInfo"
import { courseCommon, coursePages } from "@/data/courseData"

const url = `${businessInfo.url}/academy`

export const metadata: Metadata = {
  title: "Beauty Courses in Chennai | Anaplak Academy",
  description:
    "Makeup, saree draping, hairstyling and nail art courses in Chennai. Beginner to advanced, certificate, internship, weekend and online batches.",
  alternates: { canonical: url },
  openGraph: {
    title: "Beauty Courses in Chennai | Anaplak Academy",
    description:
      "Makeup, saree draping, hairstyling and nail art courses in Chennai. Beginner to advanced, certificate, internship, weekend and online batches.",
    url,
    type: "website",
    images: [{ url: "/images/brand/anaplak-art-and-glam-logo.webp", width: 1200, height: 630, alt: "Anaplak Academy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Beauty Courses in Chennai | Anaplak Academy",
    description:
      "Makeup, saree draping, hairstyling and nail art courses in Chennai. Beginner to advanced, certificate, internship, weekend and online batches.",
    images: ["/images/brand/anaplak-art-and-glam-logo.webp"],
  },
}

const facts = [
  { icon: GraduationCap, label: "Level", value: "Beginner to advanced" },
  { icon: Users, label: "Who can join", value: courseCommon.eligibility },
  { icon: Monitor, label: "Batches", value: "On-site, online and weekend" },
  { icon: Award, label: "Certificate", value: "Anaplak course certificate" },
  { icon: Briefcase, label: "Internship", value: "Provided after the course" },
  { icon: Clock, label: "Trainer", value: "Kalpana, 6+ years of experience" },
]

const whatsappHref = whatsappDeepLink(
  "Hi, I'd like details about the makeup, saree draping, hairstyling and nail art courses at Anaplak Academy."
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

      <div className="mt-10 md:mt-25">
        <PageHeader
          label="Anaplak Academy"
          title="Beauty Courses in"
          titleAccent="Chennai"
          description="Makeup, saree draping, hairstyling and nail art courses at Anaplak, Maduravoyal. Beginner to advanced, taught by Kalpana, with a certificate and internship."
        />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {coursePages.map((course) => (
              <Link
                key={course.slug}
                href={`/academy/${course.slug}`}
                className="group bg-[#0E0E0E] border border-[#1E1E1E] rounded-2xl p-8 hover:border-[#F8C8DC]/60 transition"
              >
                <p className="text-[#F8C8DC] text-xs font-bold uppercase tracking-widest mb-2">
                  {course.duration} · {course.level}
                </p>
                <h2 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-[#F8C8DC] transition">
                  {course.name}
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed mb-5">{course.metaDescription}</p>
                <p className="text-[#F8C8DC] font-semibold text-sm">View course →</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="py-16 bg-[#0A0A0A] border-y border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">What every course includes</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {facts.map((fact) => {
                const Icon = fact.icon
                return (
                  <div key={fact.label} className="bg-[#0E0E0E] border border-[#1E1E1E] rounded-2xl p-6">
                    <Icon className="text-[#F8C8DC] mb-3" size={22} />
                    <p className="text-xs uppercase tracking-wider text-[#F8C8DC] font-bold mb-1">{fact.label}</p>
                    <p className="text-gray-300 text-sm leading-relaxed">{fact.value}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <section className="py-16 bg-black">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Ask for the syllabus and fee</h2>
            <p className="text-gray-400 mb-8">
              The full syllabus, fee, instalment options and the next start date are shared on WhatsApp or
              over a call.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <TrackLink
                kind="whatsapp_click"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#F8C8DC] text-black font-semibold rounded-full hover:bg-white transition"
              >
                WhatsApp Anaplak Academy
              </TrackLink>
              <TrackLink
                kind="phone_click"
                href={businessInfo.phone.primaryHref}
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#F8C8DC] text-[#F8C8DC] font-semibold rounded-full hover:bg-[#F8C8DC] hover:text-black transition"
              >
                Call {businessInfo.phone.primaryDisplay}
              </TrackLink>
            </div>
            <p className="text-gray-500 text-xs mt-6">
              Certificates are issued by Anaplak Art And Glam Salon. We do not claim external accreditation.
            </p>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  )
}
