import { Metadata } from "next"
import Link from "next/link"
import ServiceDetailPage, { buildServiceMetadata } from "@/components/service-detail-page"
import { getServiceBySlug } from "@/data/serviceData"

const slug = "hair-treatment-chennai/hair-perming"

export const metadata: Metadata = buildServiceMetadata({
    title: "Hair Perming in Chennai, Maduravoyal",
    description: "Hair perming in Chennai at Anaplak, Maduravoyal. Partial perm from ₹3,500 and full head from ₹7,000. Any curl type, done in 2 to 3 hours, with aftercare.",
    image: "/images/services/hair-treatment-chennai.jpg",
    slug,
})

export default function Page() {
    const service = getServiceBySlug(slug)!
    return (
        <ServiceDetailPage
            data={{
                ...service,
                heroTagline: "Hair Perming in Chennai, Maduravoyal",
                heroIntro: "Permanent curls or waves for part or all of your hair, in the curl type you choose. A partial perm starts at ₹3,500 and a full head at ₹7,000. Plan for 2 to 3 hours in the salon.",
                heroCta: "Book a Perm Consultation",
                whoItsFor: "Anyone who wants curls, waves or volume and is willing to have a consultation first. It suits partial or full-head perming, and you can ask for the curl type you want. It is not suitable if you have had another hair treatment.",
                expectedResult: "Curls or waves shaped to the look you asked for, with pre-care and aftercare included. The stylist confirms the curl type and aftercare plan before the service.",
                pricing: { startingAt: "₹ 3,500", duration: "2 to 3 hours", note: "Partial from ₹3,500; full head from ₹7,000", disclaimer: "Final price depends on hair length and density." },
                faqs: [
                    { q: "What curl types can you do?", a: "You can ask for the curl type you have in mind. The stylist confirms at the consultation what your hair can hold and how to achieve it." },
                    { q: "Is partial perming available?", a: "Yes. Partial perming is available for selected sections, and full-head perming is also offered." },
                    { q: "Do you provide pre-care and aftercare?", a: "Yes. Both are included. The stylist prepares the hair before the service and explains the wash, product and styling routine afterwards." },
                    { q: "Who should avoid perming?", a: "If you have had any hair treatment, perming is not suitable. Tell the stylist about colour, keratin, botox, smoothening or any other treatment before you book." },
                    { q: "How long does perming take?", a: "Plan for about 2 to 3 hours, depending on hair length, density and whether it is partial or full-head." },
                    { q: "How much does hair perming cost in Chennai?", a: "At Anaplak, partial perming starts at ₹3,500 and full-head perming starts at ₹7,000. The final price depends on hair length and density." },
                    { q: "How long do the curls last?", a: "Results typically last around 3 to 6 months with the recommended aftercare, depending on hair growth and how you maintain the curls." },
                    { q: "Can I book a consultation before the perm?", a: "Yes. A consultation is part of the service so the stylist can check your hair history and confirm the curl type before starting." },
                ],
            }}
            customSection={
                <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 bg-[#0E0E0E] border-t border-white/10">
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 text-center">Perming Options & Prices</h2>
                    <p className="text-gray-400 text-center mb-10 max-w-xl mx-auto">Prices are from the Anaplak salon menu. The stylist confirms the curl type and suitability at the consultation.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
                        {[
                            { title: "Perming (Partial)", price: "from ₹3,500", duration: "2 to 3 hours", text: "Curls or waves on selected sections." },
                            { title: "Perming (Full Head)", price: "from ₹7,000", duration: "2 to 3 hours", text: "All-over curls and volume." },
                        ].map((item) => (
                            <div key={item.title} className="bg-[#1B1B1B] border border-[#2A2A2A] rounded-xl p-5">
                                <p className="text-[#F8C8DC] text-xs uppercase tracking-wider font-bold mb-1">{item.title}</p>
                                <p className="text-white font-bold text-lg mb-1">{item.price}</p>
                                <p className="text-gray-500 text-xs mb-3">{item.duration}</p>
                                <p className="text-gray-400 text-sm">{item.text}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-gray-500 text-sm text-center mt-8 max-w-xl mx-auto">
                        Tell the stylist about any previous hair treatment before booking. Perming is not suitable after another hair treatment.
                    </p>
                    <p className="text-center mt-6">
                        <Link href="/services/hair-treatment-chennai" className="content-link font-semibold">
                            See all hair treatments
                        </Link>
                    </p>
                </section>
            }
        />
    )
}
