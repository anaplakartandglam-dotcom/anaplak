import type { Metadata } from "next"
import Link from "next/link"
import { MapPin, Clock, Phone, Star, Navigation } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHeader from "@/components/page-header"
import JsonLd from "@/components/json-ld"
import TrackLink from "@/components/track-link"
import { businessInfo, mapsEmbedSrc, whatsappDeepLink } from "@/data/businessInfo"
import { servicePages } from "@/data/serviceData"
import { salonReviews } from "@/data/reviews"

const pageUrl = `${businessInfo.url}/salon-in-maduravoyal`

export const metadata: Metadata = {
    title: "Salon in Maduravoyal, Chennai – Hair, Skin, Bridal | Anaplak",
    description: "Visit Anaplak Art And Glam Salon in Maduravoyal, Chennai for hair, skin, nails and bridal makeup. See the map, timings, services and book your visit.",
    openGraph: {
        title: "Salon in Maduravoyal, Chennai – Hair, Skin, Bridal | Anaplak",
        description: "Visit Anaplak Art And Glam Salon in Maduravoyal, Chennai for hair, skin, nails and bridal makeup. See the map, timings, services and book your visit.",
        url: pageUrl,
        type: "website",
        images: [{ url: "/images/brand/anaplak-art-and-glam-logo.webp", width: 1200, height: 630, alt: "Anaplak Art And Glam Salon in Maduravoyal, Chennai" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Salon in Maduravoyal, Chennai – Hair, Skin, Bridal | Anaplak",
        description: "Visit Anaplak Art And Glam Salon in Maduravoyal, Chennai for hair, skin, nails and bridal makeup. See the map, timings, services and book your visit.",
        images: ["/images/brand/anaplak-art-and-glam-logo.webp"],
    },
    alternates: { canonical: pageUrl },
}

const faqs = [
    {
        q: "What are the salon timings?",
        a: "We are open Monday to Sunday, 10:00 AM to 9:00 PM.",
    },
    {
        q: "Do you take walk-ins?",
        a: `Walk-ins are welcome when the schedule allows, but booking ahead is safer at weekends and during wedding season. Call ${businessInfo.phone.primaryDisplay} or message us on WhatsApp to check availability.`,
    },
    {
        q: "Can I book a bridal trial before the wedding?",
        a: "Yes. Bridal trials are booked in advance so we can plan the makeup and hairstyle around your outfit, jewellery and wedding schedule. Call or WhatsApp us to choose a trial date.",
    },
    {
        q: "Is parking available?",
        a: "Ground floor parking is available at the building. {{TODO: confirm parking capacity and two-wheeler parking with the client}}",
    },
]

export default function SalonInMaduravoyalPage() {
    const services = servicePages.filter((service) => !service.isSubpage)
    const reviews = salonReviews.slice(0, 3)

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
            { "@type": "ListItem", position: 2, name: "Salon in Maduravoyal", item: pageUrl },
        ],
    }

    return (
        <main className="min-h-screen bg-black">
            <JsonLd id="maduravoyal-faq-schema" data={faqSchema} />
            <JsonLd id="maduravoyal-breadcrumb-schema" data={breadcrumbSchema} />
            <Header />
            <div className="mt-10 md:mt-25">
                <PageHeader
                    label="Maduravoyal, Chennai"
                    title="Salon & Beauty Parlour in"
                    titleAccent="Maduravoyal, Chennai"
                    description="Hair, skin, nails and bridal makeup at Anaplak Art And Glam Salon. Find us on the second floor, check the map and book your visit."
                />

                {/* Address + map */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                        <div className="bg-[#0E0E0E] border border-[#1E1E1E] rounded-2xl p-8">
                            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Visit the salon</h2>
                            <div className="flex items-start gap-4 mb-6">
                                <div className="p-3 bg-[#F8C8DC]/10 rounded-full text-[#F8C8DC]">
                                    <MapPin size={22} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-white mb-1">{businessInfo.legalName}</h3>
                                    <p className="text-gray-400 leading-relaxed">
                                        {businessInfo.address.displayLines.map((line, i) => (
                                            <span key={i}>
                                                {line}
                                                <br />
                                            </span>
                                        ))}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 mb-6">
                                <div className="p-3 bg-[#F8C8DC]/10 rounded-full text-[#F8C8DC]">
                                    <Clock size={22} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-white mb-1">Timings</h3>
                                    <p className="text-gray-400">Monday to Sunday, 10:00 AM to 9:00 PM</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 mb-8">
                                <div className="p-3 bg-[#F8C8DC]/10 rounded-full text-[#F8C8DC]">
                                    <Phone size={22} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-white mb-1">Call or WhatsApp</h3>
                                    <TrackLink kind="phone_click" href={businessInfo.phone.primaryHref} className="block text-gray-300 hover:text-white transition">
                                        {businessInfo.phone.primaryDisplay}
                                    </TrackLink>
                                    <TrackLink kind="phone_click" href={businessInfo.phone.secondaryHref} className="block text-gray-300 hover:text-white transition">
                                        {businessInfo.phone.secondaryDisplay}
                                    </TrackLink>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                <TrackLink
                                    kind="map_click"
                                    href={businessInfo.maps.profileUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#53675C] text-white font-semibold text-sm rounded-full hover:brightness-110 transition"
                                >
                                    <Navigation size={16} /> Get directions
                                </TrackLink>
                                <TrackLink
                                    kind="booking_click"
                                    href={businessInfo.bookingUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#F8C8DC] text-black font-semibold text-sm rounded-full hover:bg-white transition"
                                >
                                    Book an appointment
                                </TrackLink>
                            </div>
                        </div>

                        <div className="w-full h-[380px] md:h-full min-h-[380px] rounded-2xl overflow-hidden border border-[#1E1E1E]">
                            <iframe
                                src={mapsEmbedSrc()}
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Anaplak Art And Glam Salon in Maduravoyal, Chennai"
                            />
                        </div>
                    </div>
                </section>

                {/* How to reach */}
                <section className="py-16 bg-[#0A0A0A] border-y border-white/10">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">How to reach us</h2>
                        <p className="text-gray-400 leading-relaxed mb-4">
                            The salon is on the second floor of the building in CDN Nagar, 4th Block, MMDA Colony,
                            Maduravoyal. Use the map above for turn-by-turn directions, or open the listing in Google
                            Maps on your phone.
                        </p>
                        <p className="text-gray-400 leading-relaxed mb-2">
                            <strong className="text-white">Landmarks:</strong> {"{{TODO: 3-4 nearby landmarks from the client}}"}
                        </p>
                        <p className="text-gray-400 leading-relaxed">
                            <strong className="text-white">Parking:</strong> {"{{TODO: confirm parking capacity and two-wheeler parking with the client}}"}
                        </p>
                    </div>
                </section>

                {/* Services */}
                <section className="py-16 bg-black">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">Services at this salon</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {services.map((service) => (
                                <Link
                                    key={service.slug}
                                    href={`/services/${service.slug}`}
                                    className="group bg-[#0E0E0E] border border-[#1E1E1E] rounded-xl p-5 hover:border-[#F8C8DC]/40 transition"
                                >
                                    <h3 className="text-white font-bold group-hover:text-[#F8C8DC] transition">{service.title}</h3>
                                    <p className="text-gray-500 text-sm mt-1">{service.category}</p>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Nearby areas */}
                <section className="py-16 bg-[#0A0A0A] border-y border-white/10">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Clients from nearby areas</h2>
                        <p className="text-gray-400 leading-relaxed">
                            Clients travel to us from Vanagaram, Mogappair, Porur, Alapakkam, Nerkundram,
                            Valasaravakkam and Koyambedu. If you are coming from one of these neighbourhoods, the
                            Maduravoyal junction is the easiest landmark to route through. Call us if you need help
                            finding the building.
                        </p>
                    </div>
                </section>

                {/* Reviews */}
                <section className="py-16 bg-black">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                            <h2 className="text-2xl md:text-3xl font-bold text-white">What clients say</h2>
                            <TrackLink
                                kind="map_click"
                                href={businessInfo.maps.profileUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#F8C8DC] font-semibold hover:underline"
                            >
                                Read all reviews on Google
                            </TrackLink>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {reviews.map((review) => (
                                <article key={review.author} className="bg-[#0E0E0E] border border-[#1E1E1E] rounded-2xl p-6">
                                    <div className="flex gap-0.5 text-[#FBBC04] mb-3" aria-label={`${review.rating} out of 5 stars`}>
                                        {[...Array(review.rating)].map((_, i) => (
                                            <Star key={i} size={16} fill="currentColor" />
                                        ))}
                                    </div>
                                    <p className="text-gray-300 text-sm leading-relaxed mb-4">{review.text}</p>
                                    <p className="text-white font-semibold">{review.author}</p>
                                    {review.service && <p className="text-gray-500 text-xs mt-1">{review.service}</p>}
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FAQ + CTA */}
                <section className="py-16 bg-[#0A0A0A] border-t border-white/10">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">Salon in Maduravoyal: FAQs</h2>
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

                        <div className="flex flex-wrap gap-4 mt-10">
                            <TrackLink
                                kind="booking_click"
                                href={businessInfo.bookingUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-8 py-4 bg-[#F8C8DC] text-black font-semibold rounded-full hover:bg-white transition"
                            >
                                Book an appointment
                            </TrackLink>
                            <TrackLink
                                kind="whatsapp_click"
                                href={whatsappDeepLink("Hi, I'd like to book an appointment at your Maduravoyal salon.")}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#F8C8DC] text-[#F8C8DC] font-semibold rounded-full hover:bg-[#F8C8DC] hover:text-black transition"
                            >
                                WhatsApp us
                            </TrackLink>
                        </div>
                    </div>
                </section>
            </div>
            <Footer />
        </main>
    )
}
