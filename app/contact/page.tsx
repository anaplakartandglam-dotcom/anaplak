"use client"

import { Phone, MapPin, Clock, Mail, Instagram, Facebook, Youtube } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHeader from "@/components/page-header"
import { businessInfo, mapsEmbedSrc } from "@/data/businessInfo"
import Link from "next/link"
import TrackLink from "@/components/track-link"


export default function ContactUs() {
    return (
        <>
            {/* Contact Page Schema Markup */}
            <script
                id="contact-page-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "ContactPage",
                        "name": `Contact ${businessInfo.name}`,
                        "description": "Contact Anaplak Salon for appointments, inquiries, and directions. Located in Chennai, Maduravoyal with convenient parking.",
                        "url": `${businessInfo.url}/contact`,
                        "mainEntity": {
                            "@type": "LocalBusiness",
                            "name": businessInfo.name,
                            "telephone": businessInfo.phone.primary,
                            "email": businessInfo.email,
                            "address": {
                                "@type": "PostalAddress",
                                "streetAddress": businessInfo.address.streetAddress,
                                "addressLocality": businessInfo.address.addressLocality,
                                "addressRegion": businessInfo.address.addressRegion,
                                "postalCode": businessInfo.address.postalCode,
                                "addressCountry": businessInfo.address.addressCountry
                            },
                            "geo": {
                                "@type": "GeoCoordinates",
                                "latitude": businessInfo.geo.latitude,
                                "longitude": businessInfo.geo.longitude
                            },
                            "openingHoursSpecification": [
                                {
                                    "@type": "OpeningHoursSpecification",
                                    "dayOfWeek": businessInfo.hours.everyDay,
                                    "opens": businessInfo.hours.opens,
                                    "closes": businessInfo.hours.closes
                                }
                            ],
                            "hasMap": businessInfo.maps.searchUrl,
                            "amenityFeature": [
                                {
                                    "@type": "LocationFeatureSpecification",
                                    "name": "Parking",
                                    "value": "Ground Floor Parking Available"
                                }
                            ]
                        },
                        "breadcrumb": {
                            "@type": "BreadcrumbList",
                            "itemListElement": [
                                {
                                    "@type": "ListItem",
                                    "position": 1,
                                    "name": "Home",
                                    "item": businessInfo.url
                                },
                                {
                                    "@type": "ListItem",
                                    "position": 2,
                                    "name": "Contact",
                                    "item": `${businessInfo.url}/contact`
                                }
                            ]
                        }
                    })
                }}
            />

            <Header />
            <div className="min-h-screen bg-black mt-10 md:mt-25">
                <PageHeader
                    label="Contact Us"
                    title="Connect"
                    titleAccent="With Us"
                    description="Call, WhatsApp or book online to visit Anaplak Art and Glam in Maduravoyal, Chennai. We're open every day from 10 AM to 9 PM. Our address, map and directions are below."
                />

                {/* Main Content Grid */}
                <section className="container mx-auto px-4 pb-20 md:pb-32">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
                        {/* Left Column: Google Map */}
                        <div className="bg-white/5 backdrop-blur-sm p-8 md:p-12 rounded-xl border border-white/10 shadow-sm">
                            <h2 className="text-2xl md:text-3xl font-serif mb-8 text-white">Find Us Here</h2>
                            {/* Map Embed */}
                            <div className="relative w-full h-[450px] md:h-[550px] rounded-lg overflow-hidden shadow-2xl mb-6">
                                <iframe
                                    src={mapsEmbedSrc()}
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Anaplak Art And Glam Salon Location"
                                />
                            </div>


                            {/* View on Google Maps Button */}
                            <TrackLink
                                kind="map_click"
                                href={businessInfo.maps.searchUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="group relative w-full inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-[#53675C] to-[#3d4d46] text-white font-semibold text-sm uppercase tracking-widest rounded-lg overflow-hidden transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98]"
                                style={{
                                    boxShadow: 'var(--button-shadow, 0 0 0 rgba(83, 103, 92, 0))',
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.setProperty('--button-shadow', '0 25px 50px -12px rgba(83, 103, 92, 0.3)');
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.setProperty('--button-shadow', '0 0 0 rgba(83, 103, 92, 0)');
                                }}
                            >
                                {/* Animated background overlay */}
                                <span className="absolute inset-0 bg-gradient-to-r from-[#3d4d46] to-[#53675C] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>

                                {/* Shimmer effect */}
                                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"></span>

                                {/* Button content */}
                                <span className="relative flex items-center gap-3">
                                    <svg
                                        className="w-5 h-5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    <span className="relative">
                                        View on Google Maps
                                        {/* Underline animation */}
                                        <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-white group-hover:w-full transition-all duration-500"></span>
                                    </span>
                                    <svg
                                        className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                    </svg>
                                </span>
                            </TrackLink>
                        </div>

                        {/* Right Column: Contact Info & Details */}
                        <div className="space-y-12">
                            {/* Why Contact Us */}
                            <div className="pl-0 lg:pl-6">
                                <h2 className="text-2xl md:text-3xl font-serif mb-6 text-white">Visit Our Premium Salon</h2>
                                <p className="text-white/70 mb-8 leading-relaxed">
                                    Anaplak Salon in Maduravoyal covers <Link href="/services/hair-treatment-chennai" className="content-link">hair care</Link>, <Link href="/services/hair-coloring-chennai" className="content-link">hair colouring</Link>, <Link href="/services/hair-treatment-chennai/keratin-treatment" className="content-link">keratin</Link>, <Link href="/services/facial-treatments-chennai" className="content-link">skincare</Link>, <Link href="/services/manicure-pedicure-chennai" className="content-link">manicures, pedicures</Link>, <Link href="/services/nail-art-extension-chennai" className="content-link">nail care</Link> and <Link href="/services/bridal-makeup-chennai" className="content-link">bridal services</Link>, and every visit starts with a consultation with our team. You’ll find us in CDN Nagar, MMDA Colony, and ground floor parking is available at the building. Wondering how a salon visit can change your mood? Come and see us at our <Link href="/salon-in-maduravoyal" className="content-link">Maduravoyal salon</Link>. We’ll show you how it’s done.
                                </p>

                                <div className="space-y-8">
                                    {/* Address */}
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 bg-[#53675C]/10 rounded-full text-[#53675C]">
                                            <MapPin size={22} />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg text-white mb-1">Anaplak Art And Glam Salon</h3>
                                            <p className="text-white/70 leading-relaxed">
                                                {businessInfo.address.displayLines.map((line, i) => (
                                                    <span key={i}>
                                                        {line}
                                                        <br />
                                                    </span>
                                                ))}
                                            </p>
                                            <TrackLink
                                                kind="map_click"
                                                href={businessInfo.maps.searchUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-block mt-2 text-[#53675C] font-semibold hover:underline text-sm uppercase tracking-wide"
                                            >
                                                View on Google Maps
                                            </TrackLink>
                                        </div>
                                    </div>

                                    {/* Working Hours */}
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 bg-[#53675C]/10 rounded-full text-[#53675C]">
                                            <Clock size={22} />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg text-white mb-1">Working Hours</h3>
                                            <ul className="text-white/70 space-y-1">
                                                <li className="flex justify-between gap-4">
                                                    <span>Mon - Sun:</span> <span className="whitespace-nowrap">{businessInfo.hours.weekdaysLabel}</span>
                                                </li>
                                                <li className="flex justify-between gap-4">
                                                    <span>Sunday:</span> <span className="whitespace-nowrap">{businessInfo.hours.sundayLabel}</span>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>

                                    {/* Contact Actions */}
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 bg-[#53675C]/10 rounded-full text-[#53675C]">
                                            <Phone size={22} />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg text-white mb-3">Quick Contact</h3>
                                            <div className="flex flex-col gap-3">
                                                <TrackLink
                                                    kind="phone_click"
                                                    href={businessInfo.phone.primaryHref}
                                                    className="flex items-center gap-2 text-white hover:text-[#53675C] transition-colors cursor-pointer"
                                                >
                                                    <span className="font-medium">{businessInfo.phone.primaryDisplay.replace(" ", "")}</span>
                                                </TrackLink>
                                                <TrackLink
                                                    kind="phone_click"
                                                    href={businessInfo.phone.secondaryHref}
                                                    className="flex items-center gap-2 text-white hover:text-[#53675C] transition-colors cursor-pointer"
                                                >
                                                    <span className="font-medium">{businessInfo.phone.secondaryDisplay.replace(" ", "")}</span>
                                                </TrackLink>
                                                <div className="flex items-center gap-2 text-white mt-1 cursor-default">
                                                    <Mail size={16} />
                                                    <span>{businessInfo.email}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Social Media */}
                            <div className="pl-0 lg:pl-6 pt-6 border-t border-white/10">
                                <h3 className="font-serif text-xl text-white mb-4">Follow Our Journey</h3>
                                <div className="flex gap-4">
                                    <a
                                        href={businessInfo.socials.instagram}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label="Follow us on Instagram"
                                        className="p-3 bg-white/5 hover:bg-[#53675C] hover:text-white transition-all duration-300 rounded-full shadow-sm text-white"
                                    >
                                        <Instagram size={20} />
                                    </a>
                                    <a
                                        href={businessInfo.socials.facebook}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label="Follow us on Facebook"
                                        className="p-3 bg-white/5 hover:bg-[#53675C] hover:text-white transition-all duration-300 rounded-full shadow-sm text-white"
                                    >
                                        <Facebook size={20} />
                                    </a>
                                    <a
                                        href={businessInfo.socials.youtube}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label="Subscribe to our YouTube channel"
                                        className="p-3 bg-white/5 hover:bg-[#53675C] hover:text-white transition-all duration-300 rounded-full shadow-sm text-white"
                                    >
                                        <Youtube size={20} />
                                    </a>
                                </div>
                                <p className="mt-4 text-sm text-white/50 italic">
                                    Get the latest bridal trends & offers on our social handles.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
            <Footer />
        </>
    )
}
