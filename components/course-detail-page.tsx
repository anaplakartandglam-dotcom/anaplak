import type { Metadata } from "next"
import Link from "next/link"
import { Clock, GraduationCap, Users, Award, Briefcase, Monitor } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHeader from "@/components/page-header"
import JsonLd from "@/components/json-ld"
import TrackLink from "@/components/track-link"
import { businessInfo, whatsappDeepLink } from "@/data/businessInfo"
import { courseCommon, type CourseData } from "@/data/courseData"

const ACADEMY = "Anaplak Academy"

export function buildCourseMetadata(course: CourseData): Metadata {
  const url = `${businessInfo.url}/academy/${course.slug}`

  return {
    title: course.metaTitle,
    description: course.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: course.metaTitle,
      description: course.metaDescription,
      url,
      type: "website",
      images: [{ url: "/images/brand/anaplak-art-and-glam-logo.webp", width: 1200, height: 630, alt: course.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: course.metaTitle,
      description: course.metaDescription,
      images: ["/images/brand/anaplak-art-and-glam-logo.webp"],
    },
  }
}

function buildFaqs(course: CourseData) {
  return [
    { q: "How long is the course?", a: `The ${course.name.replace(" in Chennai", "")} runs for ${course.duration}.` },
    { q: "Do I need prior experience?", a: courseCommon.eligibility + "." },
    { q: "Can men join the course?", a: "Yes. The course is open to men and women." },
    { q: "Are online or weekend batches available?", a: "Yes. On-site, online and weekend batches are available. Tell us which mode suits you when you enquire." },
    { q: "Do I get a certificate?", a: `${courseCommon.certificate}` },
    { q: "Is an internship included?", a: `${courseCommon.internship}` },
    { q: "What is the fee, and can I pay in instalments?", a: `The fee and instalment options are shared on request. Call ${businessInfo.phone.primaryDisplay} or message us on WhatsApp.` },
    { q: "What is the refund and cancellation policy?", a: "The refund and cancellation terms are shared with the fee details so you can review them before you pay." },
  ]
}

export default function CourseDetailPage({ course }: { course: CourseData }) {
  const url = `${businessInfo.url}/academy/${course.slug}`
  const courseName = course.name.replace(" Chennai", "")
  const titleLead = course.name.replace(/ Chennai$/, "")
  const faqs = buildFaqs(course)
  const whatsappHref = whatsappDeepLink(course.whatsappMessage)

  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.name,
    description: course.metaDescription,
    url,
    provider: {
      "@type": "Organization",
      "@id": `${businessInfo.url}/#organization`,
      name: businessInfo.legalName,
      url: businessInfo.url,
    },
    instructor: {
      "@type": "Person",
      name: "Kalpana",
      jobTitle: "Founder and Trainer",
      worksFor: { "@id": `${businessInfo.url}/#organization` },
    },
    educationalLevel: course.level,
    coursePrerequisites: "None",
    educationalCredentialAwarded: "Certificate of completion from Anaplak Art And Glam Salon",
    teaches: course.teaches,
    inLanguage: "en-IN",
    hasCourseInstance: [
      {
        "@type": "CourseInstance",
        courseMode: ["onsite", "online"],
        courseWorkload: course.durationIso,
        location: {
          "@type": "Place",
          name: businessInfo.legalName,
          address: {
            "@type": "PostalAddress",
            streetAddress: businessInfo.address.streetAddress,
            addressLocality: businessInfo.address.addressLocality,
            addressRegion: businessInfo.address.addressRegion,
            postalCode: businessInfo.address.postalCode,
            addressCountry: businessInfo.address.addressCountry,
          },
        },
      },
    ],
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: businessInfo.url },
      { "@type": "ListItem", position: 2, name: ACADEMY, item: `${businessInfo.url}/academy` },
      { "@type": "ListItem", position: 3, name: courseName, item: url },
    ],
  }

  const facts = [
    { icon: Clock, label: "Duration", value: course.duration },
    { icon: GraduationCap, label: "Level", value: course.level },
    { icon: Users, label: "Eligibility", value: courseCommon.eligibility },
    { icon: Monitor, label: "Batches", value: "On-site, online and weekend" },
    { icon: Award, label: "Certificate", value: "Anaplak course certificate" },
    { icon: Briefcase, label: "Internship", value: "Provided after the course" },
  ]

  return (
    <main className="min-h-screen bg-black">
      <JsonLd id={`course-schema-${course.slug}`} data={courseSchema} />
      <JsonLd id={`course-faq-${course.slug}`} data={faqSchema} />
      <JsonLd id={`course-breadcrumb-${course.slug}`} data={breadcrumbSchema} />
      <Header />

      <div className="mt-10 md:mt-25">
        <PageHeader
          label={ACADEMY}
          title={titleLead}
          titleAccent="Chennai"
          description={course.intro}
        />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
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
        </section>

        <section className="py-16 bg-[#0A0A0A] border-y border-white/10">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Your trainer</h2>
            <div className="bg-[#0E0E0E] border border-[#1E1E1E] rounded-2xl p-8">
              <p className="text-white font-bold text-lg mb-2">Kalpana</p>
              <p className="text-[#F8C8DC] text-sm mb-4">Founder, Anaplak Art And Glam Salon</p>
              <p className="text-gray-400 leading-relaxed">
                Kalpana has 6+ years of experience in bridal makeup, hair and beauty services. She trains
                each batch personally, with practice on models and feedback on real work.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-white">Course modules</h2>
              <TrackLink
                kind="whatsapp_click"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#53675C] text-white font-semibold text-sm rounded-full hover:brightness-110 transition"
              >
                Get the full syllabus on WhatsApp
              </TrackLink>
            </div>
            <p className="text-gray-400 mb-8 max-w-2xl">
              These are the core modules. The full day-wise syllabus is shared on WhatsApp so you can see
              exactly what each day covers.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {course.modules.map((module, index) => (
                <div key={module.title} className="bg-[#0E0E0E] border border-[#1E1E1E] rounded-2xl p-6">
                  <p className="text-[#F8C8DC] text-xs font-bold tracking-widest uppercase mb-2">
                    Module {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="text-white font-bold text-lg mb-3">{module.title}</h3>
                  <ul className="space-y-2">
                    {module.items.map((item) => (
                      <li key={item} className="text-gray-400 text-sm leading-relaxed flex gap-2">
                        <span className="text-[#F8C8DC]">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-[#0A0A0A] border-y border-white/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Fees, instalments and refunds</h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              The course fee, instalment options, and the refund and cancellation terms are shared on
              request so we can confirm the current batch and mode. Message us on WhatsApp or call the
              salon.
            </p>
            <div className="flex flex-wrap gap-4">
              <TrackLink
                kind="whatsapp_click"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#F8C8DC] text-black font-semibold rounded-full hover:bg-white transition"
              >
                Ask for the fee on WhatsApp
              </TrackLink>
              <TrackLink
                kind="phone_click"
                href={businessInfo.phone.primaryHref}
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#F8C8DC] text-[#F8C8DC] font-semibold rounded-full hover:bg-[#F8C8DC] hover:text-black transition"
              >
                Call {businessInfo.phone.primaryDisplay}
              </TrackLink>
            </div>
          </div>
        </section>

        <section className="py-16 bg-black">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">Course FAQs</h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <details key={faq.q} className="group rounded-2xl border border-[#2A2A2A] bg-[#1B1B1B] p-6 open:border-[#F8C8DC]/60 transition-colors">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base md:text-lg font-semibold text-white [&::-webkit-details-marker]:hidden">
                    <span>{faq.q}</span>
                    <span className="shrink-0 text-[#F8C8DC] transition-transform duration-300 group-open:rotate-45">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </summary>
                  <p className="mt-4 text-gray-300 leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-[#0A0A0A] border-t border-white/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Ready to join the next batch?</h2>
            <p className="text-gray-400 mb-8">
              Message us for the syllabus, fee, instalment options and the next start date.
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
              <Link
                href="/academy"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#F8C8DC] text-[#F8C8DC] font-semibold rounded-full hover:bg-[#F8C8DC] hover:text-black transition"
              >
                All courses
              </Link>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  )
}
