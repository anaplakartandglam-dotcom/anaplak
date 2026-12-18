import Image from "next/image"
import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHeader from "@/components/page-header"
import TrackLink from "@/components/track-link"
import { businessInfo, whatsappDeepLink } from "@/data/businessInfo"
import { MENU_CATEGORIES, SALON_PACKAGES } from "@/data/menuData"

function MenuActions({ slug }: { slug: string }) {
    return (
        <div className="flex flex-wrap items-center gap-3 pt-6">
            <TrackLink
                kind="booking_click"
                href={businessInfo.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 bg-[#F8C8DC] text-black text-xs font-bold tracking-widest uppercase hover:brightness-95 transition-all"
            >
                Book Now
            </TrackLink>
            <Link
                href={`/services/${slug}`}
                className="px-5 py-2.5 border border-white/25 text-gray-200 text-xs font-bold tracking-widest uppercase hover:border-[#F8C8DC] hover:text-white transition-all"
            >
                Read More
                {/* Gives each link a unique, descriptive name for search engines and screen readers. */}
                <span className="sr-only"> about {slug.replace(/-chennai$/, "").replace(/-/g, " ")}</span>
            </Link>
        </div>
    )
}

export default function PricingPage() {
    const categories = MENU_CATEGORIES

    const hairStylingMen = categories[0]
    const hairStylingWomen = categories[1]
    const hairColour = categories[3]
    const textureSmoothing = categories[4]
    const hairTreatment = categories[5]
    const hairExtension = categories[6]
    const nailExtension = categories[9]
    const nailArt = categories[10]
    const threading = categories[11]
    const waxing = categories[12]
    const facials = categories[13]
    const detan = categories[14]
    const bridalMakeup = categories[15]
    const blowDry = categories[2]
    const pedicure = categories[7]
    const manicure = categories[8]

    const salonPackages = SALON_PACKAGES

    const accent = "#F8C8DC"
    const gold = "#D4AF37"
    const yellow = "#d4af37"

    return (
        <>
            <script
                id="pricing-page-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "WebPage",
                        "name": "Pricing | Salon Services & Packages | Anaplak Art And Glam",
                        "description": "Complete pricing guide for all salon services including hair styling, colour, treatments, bridal makeup, nail art, facials, waxing & more at Anaplak Art And Glam Salon, Chennai.",
                        "url": "https://anaplakartandglamsalon.com/menu",
                        "breadcrumb": {
                            "@type": "BreadcrumbList",
                            "itemListElement": [
                                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://anaplakartandglamsalon.com" },
                                { "@type": "ListItem", "position": 2, "name": "Menu", "item": "https://anaplakartandglamsalon.com/menu" },
                            ],
                        },
                    }),
                }}
            />

            <Header />
            <div className="min-h-screen bg-[#000] mt-10 md:mt-25">
                <PageHeader
                    label="Our Menu & Pricing"
                    title="Salon"
                    titleAccent="Menu"
                    description="Prices for every service at our Maduravoyal salon, including haircuts, colour, keratin, hair spa, nails, facials, waxing and bridal makeup. Book a service straight from the menu or read about it first."
                />


                {/* Hair Styling */}
                <section className="bg-[#0c0c0c] px-4 sm:px-6 lg:px-8 py-12 md:py-20">
                    <div className="max-w-6xl mx-auto space-y-16 md:space-y-24">
                        {/* Men — price left, image right */}
                        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
                            <div className="w-full md:w-1/2">
                                <h2 id="hair-styling"
                                    className="text-lg md:text-xl font-heading font-bold mb-10 flex items-center"
                                    style={{ color: accent }}
                                >
                                    <span className="w-10 h-px mr-4" style={{ backgroundColor: accent }}></span>
                                    HAIR STYLING — MEN
                                </h2>
                                <div className="space-y-4">
                                    {hairStylingMen.items.map((item, idx) => (
                                        <div key={idx} className="service-row flex items-baseline">
                                            <span className="text-gray-300 text-sm">{item.name}</span>
                                            <div className="price-leader"></div>
                                            <span className="text-white text-sm font-medium whitespace-nowrap">
                                                ₹{item.price as string}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                                <MenuActions slug="hair-styling-chennai" />
                            </div>
                            <div className="w-full md:w-1/2">
                                <div className="relative w-full aspect-[4/3] overflow-hidden border border-white/10">
                                    <Image
                                        src="/images/services/mens-hair-styling-chennai.jpg"
                                        alt="Men hair styling"
                                        fill
                                        sizes="(max-width: 768px) 100vw, 40vw"
                                        className="object-cover"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Women — image left, price right */}
                        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
                            <div className="w-full md:w-1/2 md:order-2">
                                <h2
                                    className="text-lg md:text-xl font-heading font-bold mb-10 flex items-center"
                                    style={{ color: accent }}
                                >
                                    <span className="w-10 h-px mr-4" style={{ backgroundColor: accent }}></span>
                                    HAIR STYLING — WOMEN
                                </h2>
                                <div className="space-y-4">
                                    {hairStylingWomen.items.map((item, idx) => (
                                        <div key={idx} className="service-row flex items-baseline">
                                            <span className="text-gray-300 text-sm">{item.name}</span>
                                            <div className="price-leader"></div>
                                            <span className="text-white text-sm font-medium whitespace-nowrap">
                                                ₹{item.price as string}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                                <MenuActions slug="hair-styling-chennai" />
                            </div>
                            <div className="w-full md:w-1/2 md:order-1">
                                <div className="relative w-full aspect-[4/3] overflow-hidden border border-white/10">
                                    <Image
                                        src="/images/services/womens-hair-styling-chennai.jpg"
                                        alt="Women hair styling"
                                        fill
                                        sizes="(max-width: 768px) 100vw, 40vw"
                                        className="object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Hair Colour Section */}
                <section className="bg-[#0c0c0c] py-16 md:py-24">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
                            {/* Left Text */}
                            <div className="w-full md:w-1/3">
                                <h2 id="hair-colour" className="text-4xl md:text-5xl font-heading font-bold text-white mb-6 leading-tight">
                                    Hair <br /><span className="italic" style={{ color: accent }}>Colour</span>
                                </h2>
                                <p className="text-gray-400 text-base md:text-lg mb-8 leading-relaxed">
                                    Transform your look with our professional color specialists. We use premium pigments for lasting radiance and hair health.
                                </p>
                                <div className="p-5 border border-[#F8C8DC]/20 bg-[#F8C8DC]/5">
                                    <span
                                        className="text-xs font-bold tracking-widest uppercase"
                                        style={{ color: accent }}
                                    >
                                        Consultation
                                    </span>
                                    <p className="text-gray-500 text-sm mt-2">
                                        Personalized shade matching included with all color services.
                                    </p>
                                    <MenuActions slug="hair-coloring-chennai" />
                                </div>
                            </div>

                            {/* Right Table + Image */}
                            <div className="w-full md:w-2/3 space-y-6">
                                <div className="overflow-hidden border border-white/10">
                                    <table className="w-full text-left">
                                        <thead className="bg-[#53675C]">
                                            <tr>
                                                <th className="px-5 py-4 text-xs font-bold tracking-widest uppercase text-white">
                                                    Service
                                                </th>
                                                <th className="px-5 py-4 text-xs font-bold tracking-widest uppercase text-white">
                                                    Men
                                                </th>
                                                <th className="px-5 py-4 text-xs font-bold tracking-widest uppercase text-white">
                                                    Women
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-white/10">
                                            {hairColour.items.map((item, idx) => {
                                                const p = item.price as { men: string; women: string }
                                                return (
                                                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                                                        <td className="px-5 py-4 text-gray-300 text-sm">
                                                            {item.name}
                                                            {item.note && (
                                                                <span className="text-gray-600 text-xs ml-2">({item.note})</span>
                                                            )}
                                                        </td>
                                                        <td className="px-5 py-4 text-white text-sm font-medium">₹{p.men}</td>
                                                        <td className="px-5 py-4 text-white text-sm font-medium">₹{p.women}</td>
                                                    </tr>
                                                )
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Texture & Smoothing + Hair Treatment + Hair Extension */}
                <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-16">
                        {/* Texture & Smoothing */}
                        <div>
                            <h3 id="hair-treatments"
                                className="text-lg md:text-xl font-heading font-bold mb-10 flex items-center"
                                style={{ color: accent }}
                            >
                                <span className="w-10 h-px mr-4" style={{ backgroundColor: accent }}></span>
                                TEXTURE & SMOOTHING
                            </h3>
                            <div className="space-y-4">
                                {textureSmoothing.items.map((item, idx) => (
                                    <div key={idx} className="service-row flex items-baseline">
                                        <span className="text-gray-300 text-sm">
                                            {item.name}
                                            {item.note && (
                                                <span className="text-gray-600 text-xs ml-1">({item.note})</span>
                                            )}
                                        </span>
                                        <div className="price-leader"></div>
                                        <span className="text-white text-sm font-medium whitespace-nowrap">
                                            ₹{item.price as string}
                                        </span>
                                    </div>
))}
                                </div>
                                <MenuActions slug="hair-treatment-chennai" />
                            </div>

                        {/* Hair Treatment & Extension Stack */}
                        <div className="space-y-16">
                            {/* Hair Treatment */}
                            <div>
                                <h3
                                    className="text-lg md:text-xl font-heading font-bold mb-10 flex items-center"
                                    style={{ color: accent }}
                                >
                                    <span className="w-10 h-px mr-4" style={{ backgroundColor: accent }}></span>
                                    HAIR TREATMENT
                                </h3>
                                <div className="space-y-4">
                                    {hairTreatment.items.map((item, idx) => (
                                        <div key={idx} className="service-row flex items-baseline">
                                            <span className="text-gray-300 text-sm">
                                                {item.name}
                                                {item.note && (
                                                    <span className="text-gray-600 text-xs ml-1">({item.note})</span>
                                                )}
                                            </span>
                                            <div className="price-leader"></div>
                                            <span className="text-white text-sm font-medium whitespace-nowrap">
                                                ₹{item.price as string}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                                <MenuActions slug="hair-treatment-chennai" />
                            </div>

                            {/* Hair Extension */}
                            <div>
                                <h3
                                    className="text-lg md:text-xl font-heading font-bold mb-10 flex items-center"
                                    style={{ color: accent }}
                                >
                                    <span className="w-10 h-px mr-4" style={{ backgroundColor: accent }}></span>
                                    HAIR EXTENSION
                                </h3>
                                <div className="space-y-4">
                                    {hairExtension.items.map((item, idx) => (
                                        <div key={idx} className="service-row flex items-baseline">
                                            <span className="text-gray-300 text-sm">
                                                {item.name}
                                                {item.note && (
                                                    <span className="text-gray-600 text-xs ml-1">({item.note})</span>
                                                )}
                                            </span>
                                            <div className="price-leader"></div>
                                            <span className="text-white text-sm font-medium whitespace-nowrap">
                                                ₹{item.price as string}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                                <MenuActions slug="hair-extension-chennai" />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Bridal Packages */}
                <section
                    className="relative border-y border-white/10 overflow-hidden"
                    style={{ backgroundColor: "#0c0c0c" }}
                >
                    <div className="absolute inset-0 z-0 opacity-15">
                        <Image
                            src="/images/hero/bridal-makeup-menu-banner.png"
                            alt=""
                            fill
                            sizes="100vw"
                            className="object-cover"
                        />
                        {/* <div className="absolute inset-0 bg-[#0c0c0c]/70"></div> */}
                    </div>
                    <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
                        <div className="text-center mb-14">
                            <p
                                className="uppercase tracking-[0.3em] text-xs mb-4 font-bold"
                                style={{ color: yellow }}
                            >
                                Exclusive Offers
                            </p>
                            <h2 id="packages" className="text-3xl md:text-5xl font-heading font-bold mb-4">
                                <span style={{ color: yellow }}>Salon</span>{" "}
                                <span className="italic text-white">Packages</span>
                            </h2>
                            <div
                                className="w-20 h-0.5 mx-auto mt-6"
                                style={{ backgroundColor: yellow }}
                            ></div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                            {salonPackages.map((pkg, idx) => (
                                <div
                                    key={idx}
                                    className={`group relative backdrop-blur-md p-7 transition-all duration-500 ${
                                        pkg.featured
                                            ? "bg-[#0e0e0e]/90 border-2 scale-[1.02] z-10"
                                            : "bg-[#0e0e0e]/60 border border-white/10 hover:border-[#d4af37]/50"
                                    }`}
                                    style={pkg.featured ? { borderColor: yellow } : {}}
                                >
                                    {pkg.featured && (
                                        <div
                                            className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 text-[10px] font-bold tracking-widest uppercase text-black"
                                            style={{ backgroundColor: yellow }}
                                        >
                                            Most Popular
                                        </div>
                                    )}
                                    <h3 className="text-base font-heading font-bold text-white mb-5 leading-snug">
                                        {pkg.title}
                                    </h3>
                                    <ul className="space-y-2.5 mb-7">
                                        {pkg.services.map((svc, i) => (
                                            <li key={i} className="flex items-start gap-2 text-gray-400 text-sm leading-snug">
                                                <svg
                                                    className="w-4 h-4 mt-0.5 flex-shrink-0"
                                                    fill="none"
                                                    stroke={yellow}
                                                    strokeWidth="2"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75" />
                                                </svg>
                                                {svc}
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="pt-5 border-t border-white/10">
                                        <p className="text-gray-500 line-through text-xs">₹{pkg.originalPrice}</p>
                                        <p
                                            className="text-3xl font-heading font-bold mt-1"
                                            style={{ color: yellow }}
                                        >
                                            ₹{pkg.offerPrice}
                                        </p>
                                        <span
                                            className="inline-block bg-[#d4af37]/10 mt-2 px-3 py-1 text-[10px] font-bold tracking-widest uppercase"
                                            style={{ color: yellow }}
                                        >
                                            Offer Price
                                        </span>
                                        <TrackLink
                                            kind="whatsapp_click"
                                            href={whatsappDeepLink(`Hi, I'm interested in the ${pkg.title} Bridal Package. Please share more details.`)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mt-4 w-full py-3 border text-xs font-bold tracking-widest uppercase transition-all duration-300 hover:brightness-110 inline-block text-center"
                                            style={{
                                                borderColor: yellow,
                                                color: pkg.featured ? "#000" : yellow,
                                                backgroundColor: pkg.featured ? yellow : "transparent",
                                            }}
                                        >
                                            Choose Plan
                                        </TrackLink>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Detailed Price List — Blow Dry, Pedicure, Manicure, Threading */}
                <section className="bg-[#0c0c0c] py-16 md:py-24 border-t border-white/10">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-16">
                            <div>
                                <h3 id="blow-dry"
                                    className="text-lg md:text-xl font-heading font-bold mb-10 flex items-center"
                                    style={{ color: accent }}
                                >
                                    <span className="w-10 h-px mr-4" style={{ backgroundColor: accent }}></span>
                                    BLOW DRY
                                </h3>
                                <div className="space-y-4">
                                    {blowDry.items.map((item, idx) => (
                                        <div key={idx} className="service-row flex items-baseline">
                                            <span className="text-gray-300 text-sm">{item.name}</span>
                                            <div className="price-leader"></div>
                                            <span className="text-white text-sm font-medium whitespace-nowrap">
                                                ₹{item.price as string}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                                <MenuActions slug="hair-styling-chennai" />

                                <h3 id="manicure-pedicure"
                                    className="text-lg md:text-xl font-heading font-bold mt-16 mb-10 flex items-center"
                                    style={{ color: accent }}
                                >
                                    <span className="w-10 h-px mr-4" style={{ backgroundColor: accent }}></span>
                                    PEDICURE
                                </h3>
                                <div className="space-y-4">
                                    {pedicure.items.map((item, idx) => (
                                        <div key={idx} className="service-row flex items-baseline">
                                            <span className="text-gray-300 text-sm">{item.name}</span>
                                            <div className="price-leader"></div>
                                            <span className="text-white text-sm font-medium whitespace-nowrap">
                                                ₹{item.price as string}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                                <MenuActions slug="manicure-pedicure-chennai" />

                                <h3
                                    className="text-lg md:text-xl font-heading font-bold mt-16 mb-10 flex items-center"
                                    style={{ color: accent }}
                                >
                                    <span className="w-10 h-px mr-4" style={{ backgroundColor: accent }}></span>
                                    MANICURE
                                </h3>
                                <div className="space-y-4">
                                    {manicure.items.map((item, idx) => (
                                        <div key={idx} className="service-row flex items-baseline">
                                            <span className="text-gray-300 text-sm">{item.name}</span>
                                            <div className="price-leader"></div>
                                            <span className="text-white text-sm font-medium whitespace-nowrap">
                                                ₹{item.price as string}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                                <MenuActions slug="manicure-pedicure-chennai" />
                            </div>

                            <div>
                                <h3 id="threading"
                                    className="text-lg md:text-xl font-heading font-bold mb-10 flex items-center"
                                    style={{ color: accent }}
                                >
                                    <span className="w-10 h-px mr-4" style={{ backgroundColor: accent }}></span>
                                    THREADING
                                </h3>
                                <div className="space-y-4">
                                    {threading.items.map((item, idx) => (
                                        <div key={idx} className="service-row flex items-baseline">
                                            <span className="text-gray-300 text-sm">{item.name}</span>
                                            <div className="price-leader"></div>
                                            <span className="text-white text-sm font-medium whitespace-nowrap">
                                                ₹{item.price as string}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                                <MenuActions slug="threading-waxing-chennai" />

                                <h3 id="facials"
                                    className="text-lg md:text-xl font-heading font-bold mt-16 mb-10 flex items-center"
                                    style={{ color: accent }}
                                >
                                    <span className="w-10 h-px mr-4" style={{ backgroundColor: accent }}></span>
                                    FACIALS
                                </h3>
                                <div className="space-y-4">
                                    {facials.items.map((item, idx) => (
                                        <div key={idx} className="service-row flex items-baseline">
                                            <span className="text-gray-300 text-sm">
                                                {item.name}
                                                {item.note && (
                                                    <span className="text-gray-600 text-xs ml-1">({item.note})</span>
                                                )}
                                            </span>
                                            <div className="price-leader"></div>
                                            <span className="text-white text-sm font-medium whitespace-nowrap">
                                                ₹{item.price as string}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                                <MenuActions slug="facial-treatments-chennai" />

                                <h3
                                    className="text-lg md:text-xl font-heading font-bold mt-16 mb-10 flex items-center"
                                    style={{ color: accent }}
                                >
                                    <span className="w-10 h-px mr-4" style={{ backgroundColor: accent }}></span>
                                    DETAN
                                </h3>
                                <div className="space-y-4">
                                    {detan.items.map((item, idx) => (
                                        <div key={idx} className="service-row flex items-baseline">
                                            <span className="text-gray-300 text-sm">{item.name}</span>
                                            <div className="price-leader"></div>
                                            <span className="text-white text-sm font-medium whitespace-nowrap">
                                                ₹{item.price as string}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                                <MenuActions slug="facial-treatments-chennai" />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Nail Extension & Art */}
                <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
                    <div className="relative w-full h-52 md:h-64 overflow-hidden border border-white/10 mb-12">
                        <Image
                            src="/images/services/nail-styling-chennai.jpg"
                            alt="Nail styling"
                            fill
                            sizes="(max-width: 768px) 100vw, 80vw"
                            className="object-cover"
                        />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-16">
                        <div>
                            <h3 id="nails"
                                className="text-lg md:text-xl font-heading font-bold mb-10 flex items-center"
                                style={{ color: accent }}
                            >
                                <span className="w-10 h-px mr-4" style={{ backgroundColor: accent }}></span>
                                NAIL EXTENSION
                            </h3>
                            <div className="space-y-4">
{nailExtension.items.map((item, idx) => (
                                        <div key={idx} className="service-row flex items-baseline">
                                            <span className="text-gray-300 text-sm">{item.name}</span>
                                            <div className="price-leader"></div>
                                            <span className="text-white text-sm font-medium whitespace-nowrap">
                                                ₹{item.price as string}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                                <MenuActions slug="nail-art-extension-chennai" />
                            </div>
                        <div>
                            <h3
                                className="text-lg md:text-xl font-heading font-bold mb-10 flex items-center"
                                style={{ color: accent }}
                            >
                                <span className="w-10 h-px mr-4" style={{ backgroundColor: accent }}></span>
                                NAIL ART
                            </h3>
                            <div className="space-y-4">
                                {nailArt.items.map((item, idx) => (
                                    <div key={idx} className="service-row flex items-baseline">
                                        <span className="text-gray-300 text-sm">
                                            {item.name}
                                            {item.note && (
                                                <span className="text-gray-600 text-xs ml-1">({item.note})</span>
                                            )}
                                        </span>
                                        <div className="price-leader"></div>
                                        <span className="text-white text-sm font-medium whitespace-nowrap">
                                            ₹{item.price as string}
                                        </span>
                                    </div>
))}
                                </div>
                                <MenuActions slug="nail-art-extension-chennai" />
                            </div>
                        </div>
                </section>

                {/* Waxing & Bridal Makeup */}
                <section className="bg-[#0c0c0c] py-16 md:py-24 border-t border-white/10">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-16">
                            <div>
                                <h3 id="waxing"
                                    className="text-lg md:text-xl font-heading font-bold mb-10 flex items-center"
                                    style={{ color: accent }}
                                >
                                    <span className="w-10 h-px mr-4" style={{ backgroundColor: accent }}></span>
                                    WAXING
                                </h3>
                                <div className="space-y-4">
                                    {waxing.items.map((item, idx) => (
                                        <div key={idx} className="service-row flex items-baseline">
                                            <span className="text-gray-300 text-sm">{item.name}</span>
                                            <div className="price-leader"></div>
                                            <span className="text-white text-sm font-medium whitespace-nowrap">
                                                ₹{item.price as string}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                                <MenuActions slug="threading-waxing-chennai" />
                            </div>
                            <div>
                                <h3 id="bridal-makeup"
                                    className="text-lg md:text-xl font-heading font-bold mb-10 flex items-center"
                                    style={{ color: accent }}
                                >
                                    <span className="w-10 h-px mr-4" style={{ backgroundColor: accent }}></span>
                                    BRIDAL MAKEUP
                                </h3>
                                <div className="space-y-4">
                                    {bridalMakeup.items.map((item, idx) => (
                                        <div key={idx} className="service-row flex items-baseline">
                                            <span className="text-gray-300 text-sm">{item.name}</span>
                                            <div className="price-leader"></div>
                                            <span className="text-white text-sm font-medium whitespace-nowrap">
                                                ₹{item.price as string}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Philosophy Quote */}
                <section className="bg-[#0e0e0e] py-12 md:py-16 px-4 border-t border-white/10">
                    <div className="max-w-4xl mx-auto text-center">
                        <p
                            className="uppercase tracking-[0.3em] text-xs mb-6 font-bold"
                            style={{ color: accent }}
                        >
                            The Anaplak Philosophy
                        </p>
                        <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-6">
                            It is this profound understanding, coupled with our expert skill, that transforms every visit
                            into the creation of your perfect look. Step in and experience the art of transformation, where
                            every detail is orchestrated to ensure you leave feeling nothing less than absolutely radiant.
                        </p>
                        <p
                            className="text-sm font-semibold tracking-widest uppercase"
                            style={{ color: accent }}
                        >
                            — Anaplak Team & Kalpana
                        </p>
                    </div>
                </section>

                {/* Tax Disclaimer */}
                {/* <section className="bg-[#0e0e0e] py-8 px-4 border-t border-white/10">
                    <div className="max-w-4xl mx-auto text-center">
                        <p className="text-gray-500 text-sm">
                            <span className="font-semibold text-gray-400">*</span> All prices are subject to applicable taxes. Prices may vary based on hair length, density, and product usage. Contact us for personalised consultation and accurate quotes.
                        </p>
                    </div>
                </section> */}
            </div>

            <Footer />
        </>
    )
}
