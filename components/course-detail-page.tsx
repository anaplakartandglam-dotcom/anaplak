import type { Metadata } from "next"
import type { ReactNode } from "react"
import Image from "next/image"
import { createLinkContext, INTERNAL_LINK_RULES } from "@/lib/internalLinks"
import { linkifyText } from "@/components/linked-text"
import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"
import JsonLd from "@/components/json-ld"
import TrackLink from "@/components/track-link"
import { businessInfo, whatsappDeepLink } from "@/data/businessInfo"
import type { CourseData, CourseImage } from "@/data/courseData"

const ACADEMY = "Anaplak Academy"

/* One colour per part of the course, in the order the parts run. */
const TIMELINE_COLOURS = ["#F8C8DC", "#F2D2BD", "#53675C", "#FFFFFF"]

const btnPrimary =
  "inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-transparent bg-[#F8C8DC] text-black font-semibold hover:bg-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8C8DC]"
const btnSecondary =
  "inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-white/30 text-white font-semibold hover:border-[#F8C8DC] hover:text-[#F8C8DC] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8C8DC]"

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
      images: [
        {
          url: course.ogImage.src,
          width: course.ogImage.width,
          height: course.ogImage.height,
          alt: course.ogImage.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: course.metaTitle,
      description: course.metaDescription,
      images: [course.ogImage.src],
    },
  }
}

/* Section rhythm: one value so every section breathes the same amount. */
/* No overflow-hidden here: it would break the sticky columns inside these sections. */
const section = "py-12 md:py-16 px-4 sm:px-6 lg:px-8"

/* One card style everywhere, so every boxed element matches. */
const cardClass = "rounded-2xl border border-white/10 bg-white/[0.03]"

function StepNumber({ n, dark = false }: { n: number; dark?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-bold tabular-nums ${
        dark ? "bg-black text-[#F8C8DC]" : "bg-[#F8C8DC]/12 text-[#F8C8DC] ring-1 ring-[#F8C8DC]/30"
      }`}
    >
      {n}
    </span>
  )
}

function ContentImage({
  image,
  className = "",
  sizes = "(max-width: 1024px) 100vw, 600px",
}: {
  image: CourseImage
  className?: string
  sizes?: string
}) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      className={`w-full h-auto rounded-3xl ${className}`}
    />
  )
}

function PlainList({ items }: { items: string[] }) {
  return (
    <ul className="divide-y divide-white/10 border-y border-white/10">
      {items.map((item) => (
        <li key={item} className="py-3.5 text-gray-200 leading-relaxed">
          {item}
        </li>
      ))}
    </ul>
  )
}

function SectionHeading({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h2 id={id} className="text-3xl md:text-4xl font-bold text-white leading-tight text-balance">
      {children}
    </h2>
  )
}

export default function CourseDetailPage({ course }: { course: CourseData }) {
  const url = `${businessInfo.url}/academy/${course.slug}`
  const courseName = course.name.replace(/ in Chennai$/, "")
  const whatsappHref = whatsappDeepLink(course.whatsappMessage)
  // Contextual internal links in the course copy, in reading order, one per target.
  // Course copy links only to other courses and guides; "bridal makeup" here means the
  // skill being taught, so it must not send students to the salon service pages.
  const linkCtx = createLinkContext(`/academy/${course.slug}`, 4)
  INTERNAL_LINK_RULES.filter((r) => r.href.startsWith("/services/")).forEach((r) => linkCtx.used.add(r.href))
  const linkedIntro = linkifyText(course.intro, linkCtx)
  const linkedOverview = course.overview ? linkifyText(course.overview.body, linkCtx) : null
  const linkedCallout = course.callout ? linkifyText(course.callout.body, linkCtx) : null
  const linkedFaqAnswers = course.faqs.map((faq) => linkifyText(faq.a, linkCtx))

  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.name,
    description: course.metaDescription,
    url,
    image: `${businessInfo.url}${course.heroImage.src}`,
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
    educationalCredentialAwarded: course.credentialAwarded,
    teaches: course.teaches,
    inLanguage: "en-IN",
    hasCourseInstance: [
      {
        "@type": "CourseInstance",
        // Online is not offered on any course page or flyer. Add it back only
        // when the page itself says the course can be taken online.
        courseMode: "onsite",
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
    mainEntity: course.faqs.map((faq) => ({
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


  const hasPracticeAndIncluded = Boolean(course.practice && course.included)

  /* Sections alternate tone in the order they render, whichever optional sections a course has. */
  let toneIndex = 0
  const tone = () => (toneIndex++ % 2 === 0 ? "bg-[#0E0E0E]" : "bg-black")
  const hasTwoGalleryImages = course.gallery?.images.length === 2

  return (
    <main className="min-h-screen bg-black">
      <JsonLd id={`course-schema-${course.slug}`} data={courseSchema} />
      <JsonLd id={`course-faq-${course.slug}`} data={faqSchema} />
      <JsonLd id={`course-breadcrumb-${course.slug}`} data={breadcrumbSchema} />
      <Header />

      {/* Hero: what the course is, the facts that decide it, and how to ask */}
      <section className="pt-32 md:pt-40 pb-10 md:pb-14 px-4 sm:px-6 lg:px-8">
        <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-400">
              <ol className="flex flex-wrap gap-x-2">
                <li>
                  <Link href="/" className="hover:text-[#F8C8DC] transition-colors">Home</Link>
                  <span aria-hidden="true" className="ml-2 text-gray-600">/</span>
                </li>
                <li>
                  <Link href="/academy" className="hover:text-[#F8C8DC] transition-colors">{ACADEMY}</Link>
                  <span aria-hidden="true" className="ml-2 text-gray-600">/</span>
                </li>
                <li aria-current="page" className="text-gray-300">{courseName}</li>
              </ol>
            </nav>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-bold text-white leading-[1.08] tracking-tight text-balance">
              {course.h1Title} {course.h1Accent}
            </h1>
            <p className="mt-5 text-lg text-gray-300 leading-relaxed max-w-[60ch]">{linkedIntro}</p>

            <div className="mt-7 flex flex-wrap gap-3">
              <TrackLink
                kind="whatsapp_click"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={btnPrimary}
              >
                Get the syllabus on WhatsApp
              </TrackLink>
              <TrackLink kind="phone_click" href={businessInfo.phone.primaryHref} className={btnSecondary}>
                Call {businessInfo.phone.primaryDisplay}
              </TrackLink>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <Image
              src={course.heroImage.src}
              alt={course.heroImage.alt}
              width={course.heroImage.width}
              height={course.heroImage.height}
              priority
              sizes="(max-width: 1024px) 100vw, 640px"
              className="relative w-full h-auto rounded-[2rem]"
            />
          </div>
        </div>

        <dl className="relative max-w-7xl mx-auto mt-10 grid grid-cols-2 lg:grid-cols-5 gap-3">
          {course.facts.map((fact) => (
            <div key={fact.label} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 max-lg:[&:nth-child(odd):last-child]:col-span-2">
              <dt className="text-sm text-[#F8C8DC]">{fact.label}</dt>
              <dd className="mt-1 text-white font-semibold leading-snug">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Overview: the shape of the course. Enquire button sits beside the heading. */}
      {course.overview && (
        <section className={`${section} ${tone()}`}>
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between md:gap-10">
              <div>
                <SectionHeading>{course.overview.title}</SectionHeading>
                <p className="mt-4 text-gray-300 leading-relaxed max-w-[62ch]">{linkedOverview}</p>
              </div>
              <TrackLink
                kind="whatsapp_click"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btnPrimary} shrink-0 self-start`}
              >
                Enquire now
              </TrackLink>
            </div>

            {course.overview.bullets && !course.overview.steps && (
              <div className="mt-8">
                <PlainList items={course.overview.bullets} />
              </div>
            )}

            {course.overview.steps && (
              <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <ol className={`grid grid-cols-1 sm:grid-cols-2 gap-3 ${course.overview.image ? "lg:col-span-8" : "lg:col-span-12 lg:grid-cols-3"}`}>
                  {course.overview.steps.map((step, index) => (
                    <li key={step.title} className={`flex gap-4 ${cardClass} p-5`}>
                      <StepNumber n={index + 1} />
                      <div>
                        <h3 className="font-semibold text-white">{step.title}</h3>
                        <p className="mt-1 text-sm text-gray-400 leading-relaxed">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                {course.overview.image && (
                  <div className="lg:col-span-4">
                    <ContentImage image={course.overview.image} />
                  </div>
                )}
              </div>
            )}

            {course.timeline && (
              <div className="mt-10">
                <div className="flex h-4 md:h-5 gap-1.5" aria-hidden="true">
                  {course.timeline.map((step, index) => (
                    <span
                      key={step.label}
                      className="course-seg block h-full rounded-full"
                      style={{
                        flexGrow: step.weight,
                        flexBasis: 0,
                        backgroundColor: TIMELINE_COLOURS[index % TIMELINE_COLOURS.length],
                        animationDelay: `${index * 140}ms`,
                      }}
                    />
                  ))}
                </div>
                <ol className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {course.timeline.map((step, index) => (
                    <li key={step.label} className={`flex gap-4 ${cardClass} p-5`}>
                      <span
                        aria-hidden="true"
                        className="mt-2 size-3 shrink-0 rounded-full"
                        style={{ backgroundColor: TIMELINE_COLOURS[index % TIMELINE_COLOURS.length] }}
                      />
                      <div>
                        <p className="text-2xl font-bold text-white">{step.days}</p>
                        <p className="mt-0.5 font-semibold text-gray-200">{step.label}</p>
                        <p className="mt-2 text-sm text-gray-400 leading-relaxed">{step.note}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="sr-only">
                  How the course is split: {course.timeline.map((s) => `${s.label}, ${s.days}`).join("; ")}.
                </p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* How the day runs: a short numbered flow beside a photo */}
      {course.callout && (
        <section className={`${section} ${tone()}`}>
          <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className={course.callout.image ? "lg:col-span-7 lg:order-2" : "lg:col-span-12"}>
              <SectionHeading>{course.callout.title}</SectionHeading>
              <p className="mt-4 text-gray-300 leading-relaxed max-w-[60ch]">{linkedCallout}</p>
              {course.callout.steps && (
                <ol className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {course.callout.steps.map((step, index) => (
                    <li key={step.title} className="relative rounded-2xl bg-[#F8C8DC] p-5 text-black">
                      <StepNumber n={index + 1} dark />
                      <h3 className="mt-4 font-bold">{step.title}</h3>
                      <p className="mt-1 text-sm text-black/75 leading-relaxed">{step.text}</p>
                    </li>
                  ))}
                </ol>
              )}
            </div>
            {course.callout.image && (
              <div className="lg:col-span-5 lg:order-1">
                <ContentImage image={course.callout.image} />
              </div>
            )}
          </div>
        </section>
      )}

      {/* Curriculum */}
      {course.modules.length > 0 && (
        <section className={`${section} ${tone()}`}>
          <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-4 lg:sticky lg:top-32 self-start">
              <SectionHeading>{course.modulesTitle ?? "Course modules"}</SectionHeading>
              {course.modulesIntro && (
                <p className="mt-4 text-gray-300 leading-relaxed">{course.modulesIntro}</p>
              )}
              <TrackLink
                kind="whatsapp_click"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-transparent bg-[#53675C] text-white font-semibold hover:brightness-110 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8C8DC]"
              >
                Get the full syllabus
              </TrackLink>
              {/* {course.modulesImage && <ContentImage image={course.modulesImage} className="mt-8" />} */}
            </div>

            <ol className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-3 self-start">
              {course.modules.map((module, index) => (
                <li
                  key={module.title}
                  className={`rounded-2xl border border-white/10 bg-white/[0.03] p-6 ${
                    course.modules.length % 2 === 1 && index === course.modules.length - 1 ? "md:col-span-2" : ""
                  }`}
                >
                  <div className="flex gap-3 items-center">
                    {course.modulesSequential && <StepNumber n={index + 1} />}
                    <h3 className="text-xl font-bold text-white leading-snug">{module.title}</h3>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {module.items.map((item) => (
                      <li key={item} className="flex gap-3 text-gray-300 leading-relaxed">
                        <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#F8C8DC]/70" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Complimentary classes */}
      {course.complimentary && (
        <section className={`${section} ${tone()}`}>
          <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div>
              <SectionHeading>{course.complimentary.title}</SectionHeading>
              {course.complimentary.note && (
                <p className="mt-3 text-gray-300">{course.complimentary.note}</p>
              )}
              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {course.complimentary.items.map((item) => (
                  <li key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-gray-200 leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            {course.complimentary.image && <ContentImage image={course.complimentary.image} />}
          </div>
        </section>
      )}

      {/* Practice and what's included */}
      {(course.practice || course.included) && (
        <section className={`${section} ${tone()}`}>
          <div
            className={`relative max-w-7xl mx-auto grid grid-cols-1 gap-10 lg:gap-12 ${hasPracticeAndIncluded ? "lg:grid-cols-2" : ""}`}
          >
            {course.practice && (
              <div>
                <SectionHeading>{course.practice.title}</SectionHeading>
                <div className="mt-4 space-y-3 max-w-[60ch]">
                  {course.practice.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-gray-300 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
                {course.practice.images?.map((image) => (
                  <ContentImage key={image.src} image={image} className="mt-6" />
                ))}
              </div>
            )}
            {course.included && (
              <div>
                <SectionHeading>{course.included.title}</SectionHeading>
                <div className="mt-5">
                  <PlainList items={course.included.items} />
                </div>
                {course.included.image && <ContentImage image={course.included.image} className="mt-6" />}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Gallery: first image leads, the rest sit beside it. Images are never cropped, so the AI label stays visible. */}
      {course.gallery && (
        <section className={`${section} ${tone()}`}>
          <div className="relative max-w-7xl mx-auto">
            <div className="max-w-2xl">
              <SectionHeading>{course.gallery.title}</SectionHeading>
              {course.gallery.note && <p className="mt-3 text-gray-300">{course.gallery.note}</p>}
            </div>
            <div
              className={`mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 ${
                hasTwoGalleryImages ? "lg:grid-cols-2" : "lg:grid-cols-3"
              }`}
            >
              {course.gallery.images.map((image, index) => (
                <figure
                  key={image.src}
                  className={`relative overflow-hidden rounded-3xl ${
                    index === 0 && course.gallery!.images.length > 2 ? "sm:col-span-2 lg:row-span-2" : ""
                  }`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes={
                      hasTwoGalleryImages
                        ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
                        : index === 0
                          ? "(max-width: 1024px) 100vw, 800px"
                          : "(max-width: 640px) 100vw, 400px"
                    }
                    className="w-full h-auto"
                  />
                  {/* Caption sits top-left so it never covers the AI label in the bottom-right corner. */}
                  {image.caption && (
                    <figcaption className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/80 via-black/45 to-transparent px-5 pt-4 pb-10 sm:px-6 sm:pt-5">
                      <span className="block font-semibold text-white leading-snug">{image.caption.title}</span>
                      <span className="mt-1 block max-w-[46ch] text-sm text-gray-200 leading-snug">{image.caption.text}</span>
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Who it suits, and who teaches it */}
      <section className={`${section} ${tone()}`}>
        <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <SectionHeading>{course.audience.title}</SectionHeading>
            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:[&>li:last-child:nth-child(odd)]:col-span-2">
              {course.audience.for.map((item) => (
                <li key={item} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-gray-200 leading-relaxed">
                  <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-1 size-4 shrink-0 text-[#F8C8DC]" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 10.5l4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            {course.audience.notFor && (
              <p className="mt-5 text-gray-400 leading-relaxed max-w-[60ch]">{course.audience.notFor}</p>
            )}
          </div>
          <aside className="lg:col-span-5 relative overflow-hidden rounded-3xl border border-white/10 bg-[#141414] p-7 md:p-8">
            <h2 className="relative text-2xl font-bold text-white">Your trainer</h2>
            <p className="relative mt-4 text-xl font-semibold text-white">Kalpana</p>
            <p className="relative text-[#F8C8DC]">Founder, Anaplak Art And Glam Salon</p>
            <p className="relative mt-3 text-gray-300 leading-relaxed">
              Kalpana has 6+ years of experience in bridal makeup, hair and beauty services. She trains each
              batch personally, with practice on models and feedback on real work.
            </p>
            <Link
              href="/kalpana"
              className="relative mt-4 inline-block text-[#F8C8DC] underline underline-offset-4 decoration-[#F8C8DC]/40 hover:decoration-[#F8C8DC]"
            >
              Read Kalpana&apos;s story
            </Link>
          </aside>
        </div>
      </section>

      {/* Fees and booking: the one high-contrast band on the page */}
      <section className={`${section} ${tone()}`}>
        <div className="relative overflow-hidden max-w-7xl mx-auto rounded-[2rem] bg-[#F8C8DC] text-black px-6 py-10 sm:px-12 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="relative lg:col-span-7">
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">{course.feesTitle}</h2>
            <p className="mt-3 text-lg leading-relaxed text-black/80 max-w-[55ch]">{course.feesNote}</p>
            <p className="mt-5 text-sm text-black/65">{course.certificate}</p>
          </div>
          <div className="relative lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
            <TrackLink
              kind="whatsapp_click"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-black bg-black text-white font-semibold hover:bg-[#53675C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              Ask for the fee on WhatsApp
            </TrackLink>
            <TrackLink
              kind="phone_click"
              href={businessInfo.phone.primaryHref}
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-black/40 bg-[#F8C8DC] font-semibold hover:border-black transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              Call {businessInfo.phone.primaryDisplay}
            </TrackLink>
          </div>
        </div>
      </section>

      {/* FAQs: sticky question panel on the left, two columns of answers on the right */}
      <section className={`${section} ${tone()}`}>
        <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4 lg:sticky lg:top-32 self-start">
            <SectionHeading>Course FAQs</SectionHeading>
            <p className="mt-3 text-gray-400 leading-relaxed">
              {course.faqs.length} quick answers about the course. Tap a question to open it.
            </p>
            <div className="relative mt-6 overflow-hidden rounded-3xl border border-white/10 bg-[#141414] p-6">
              <p className="relative font-semibold text-white">Still have a question?</p>
              <p className="relative mt-1 text-sm text-gray-300 leading-relaxed">
                Ask on WhatsApp and we&apos;ll reply with the details.
              </p>
              <TrackLink
                kind="whatsapp_click"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`relative mt-5 ${btnPrimary}`}
              >
                Ask on WhatsApp
              </TrackLink>
            </div>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-3 items-start md:[&>details:last-child:nth-child(odd)]:col-span-2">
            {course.faqs.map((faq, index) => (
              <details
                key={faq.q}
                className={`group rounded-2xl border border-white/10 bg-white/[0.03] open:border-[#F8C8DC]/40 open:bg-[#F8C8DC]/[0.06] transition-colors ${
                  course.faqs.length % 2 === 1 && index === course.faqs.length - 1 ? "md:col-span-2" : ""
                }`}
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 font-semibold text-white hover:text-[#F8C8DC] transition-colors rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8C8DC] [&::-webkit-details-marker]:hidden">
                  <span>{faq.q}</span>
                  <span
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-[#F8C8DC] transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </summary>
                <p className="px-5 pb-5 -mt-1 text-sm text-gray-300 leading-relaxed">{linkedFaqAnswers[index]}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related pages */}
      <section className={`${section} ${tone()}`}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <SectionHeading>Related courses and services</SectionHeading>
          </div>
          <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 border-t border-white/15">
            {course.related.map((item) => (
              <li key={item.href} className="border-b border-white/15">
                <Link
                  href={item.href}
                  className="block py-4 text-gray-200 hover:text-[#F8C8DC] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8C8DC]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Final CTA */}
      <section className={`${section} ${tone()}`}>
        <div className="relative max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-balance">{course.finalCta.heading}</h2>
          <p className="mt-4 text-gray-300">{course.finalCta.body}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <TrackLink
              kind="whatsapp_click"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={btnPrimary}
            >
              WhatsApp Anaplak Academy
            </TrackLink>
            <Link href="/academy" className={btnSecondary}>
              See all courses
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
