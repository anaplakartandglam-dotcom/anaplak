import Link from "next/link"
import TrackLink from "@/components/track-link"
import { businessInfo, whatsappDeepLink } from "@/data/businessInfo"

// Price table + short guide blocks for service sub-pages.
// Every price passed in here must match app/menu/page.tsx exactly.

export interface PriceRow {
    name: string
    /** Single price (services with one price for everyone). */
    price?: string
    /** Separate menu prices for women and men. */
    women?: string
    men?: string
    note?: string
}

export interface GuideBlock {
    heading: string
    paragraphs: string[]
    link?: { href: string; label: string }
}

export default function ServicePriceGuide({
    heading,
    intro,
    rows,
    footnote,
    blocks = [],
    parentHref,
    parentLabel,
    bookingLabel,
    whatsappTopic,
}: {
    heading: string
    intro: string
    rows: PriceRow[]
    footnote?: string
    blocks?: GuideBlock[]
    parentHref: string
    parentLabel: string
    /** Button text for the booking link, e.g. "Book Global Colour". */
    bookingLabel: string
    /** Service name used in the pre-filled WhatsApp message. */
    whatsappTopic: string
}) {
    const split = rows.some((r) => r.women || r.men)

    return (
        <section className="bg-[#0E0E0E] border-t border-white/10 py-16 md:py-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 text-center">{heading}</h2>
                <p className="text-gray-400 text-center mb-10 max-w-xl mx-auto">{intro}</p>

                <div className="overflow-x-auto bg-[#1B1B1B] border border-[#2A2A2A] rounded-xl">
                    <table className="w-full text-sm text-left">
                        <thead>
                            <tr className="border-b border-[#2A2A2A]">
                                <th scope="col" className="p-4 text-[#F8C8DC] text-xs uppercase tracking-wider font-bold">Service</th>
                                {split ? (
                                    <>
                                        <th scope="col" className="p-4 text-[#F8C8DC] text-xs uppercase tracking-wider font-bold text-right">Women</th>
                                        <th scope="col" className="p-4 text-[#F8C8DC] text-xs uppercase tracking-wider font-bold text-right">Men</th>
                                    </>
                                ) : (
                                    <th scope="col" className="p-4 text-[#F8C8DC] text-xs uppercase tracking-wider font-bold text-right">Price</th>
                                )}
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row) => (
                                <tr key={row.name} className="border-b border-white/5 last:border-b-0">
                                    <th scope="row" className="p-4 font-medium text-gray-200">
                                        {row.name}
                                        {row.note && <span className="block text-xs font-normal text-gray-500 mt-0.5">{row.note}</span>}
                                    </th>
                                    {split ? (
                                        <>
                                            <td className="p-4 text-right text-white font-semibold whitespace-nowrap tabular-nums">{row.women ?? "—"}</td>
                                            <td className="p-4 text-right text-white font-semibold whitespace-nowrap tabular-nums">{row.men ?? "—"}</td>
                                        </>
                                    ) : (
                                        <td className="p-4 text-right text-white font-semibold whitespace-nowrap tabular-nums">{row.price}</td>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="text-gray-500 text-xs text-center mt-4 max-w-xl mx-auto">
                    {footnote ?? "Prices are from the Anaplak salon menu and are subject to applicable taxes. They may vary with hair length, density and product used."}{" "}
                    <Link href="/menu" className="content-link">See the full menu</Link>
                </p>

                {blocks.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
                        {blocks.map((block, i) => (
                            <div
                                key={block.heading}
                                className={`bg-[#1B1B1B] border border-[#2A2A2A] rounded-xl p-6 ${blocks.length % 2 === 1 && i === blocks.length - 1 ? "md:col-span-2" : ""}`}
                            >
                                <h3 className="text-white font-bold text-lg mb-3">{block.heading}</h3>
                                {block.paragraphs.map((text, j) => (
                                    <p key={j} className="text-gray-400 text-sm leading-relaxed mb-3 last:mb-0">{text}</p>
                                ))}
                                {block.link && (
                                    <Link href={block.link.href} className="content-link inline-block mt-1 text-sm font-semibold">
                                        {block.link.label}
                                    </Link>
                                )}
                            </div>
                        ))}
                    </div>
                )}

                <div className="mt-10 bg-[#1B1B1B] border border-[#F8C8DC]/30 rounded-xl p-6 text-center">
                    <p className="text-white font-semibold">Know what you want?</p>
                    <p className="text-gray-400 text-sm mt-1 max-w-lg mx-auto">
                        Book online and pick your time. Not sure which option suits your hair? Send us a photo on WhatsApp and ask first.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center mt-5">
                        <TrackLink kind="booking_click" href={businessInfo.bookingUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-6 py-3 bg-[#F8C8DC] text-black font-semibold rounded-full hover:bg-white transition-colors">
                            {bookingLabel}
                        </TrackLink>
                        <TrackLink kind="whatsapp_click" href={whatsappDeepLink(`Hi, I have a question about ${whatsappTopic} at Anaplak.`)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-6 py-3 border-2 border-[#F8C8DC] text-[#F8C8DC] font-semibold rounded-full hover:bg-[#F8C8DC] hover:text-black transition-colors">
                            Ask on WhatsApp
                        </TrackLink>
                    </div>
                </div>

                <p className="text-center mt-8">
                    <Link href={parentHref} className="content-link font-semibold">{parentLabel}</Link>
                </p>
            </div>
        </section>
    )
}
