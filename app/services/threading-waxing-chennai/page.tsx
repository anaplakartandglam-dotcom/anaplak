import { Metadata } from "next"
import ServiceDetailPage, { buildServiceMetadata } from "@/components/service-detail-page"
import { getServiceBySlug } from "@/data/serviceData"

const slug = "threading-waxing-chennai"

export const metadata: Metadata = buildServiceMetadata({
    title: "Threading & Waxing in Chennai",
    description: "Threading and waxing in Chennai at Anaplak, Maduravoyal. Eyebrow threading ₹130, full-face threading ₹700, underarm waxing ₹300 and full-body wax ₹4,500.",
    image: "/images/services/eyebrow-threading-waxing-chennai.webp",
    slug,
})

export default function Page() {
    const service = getServiceBySlug(slug)!
    return (
        <ServiceDetailPage
            data={{
                ...service,
                heroTagline: "Threading & Waxing in Chennai, Maduravoyal, Smooth, Hair-Free Skin with Professional Care",
                heroIntro: "Eyebrow and facial threading, plus waxing for the arms, legs, back and full body. Eyebrow threading is ₹130 and upper lip threading is ₹100. Full-body waxing is ₹4,500.",
                heroCta: "Book Your Appointment",
                whoItsFor: "Anyone seeking professional hair removal, from quick eyebrow shaping and facial threading to full body waxing, for cleaner, more precise results than at-home methods.",
                expectedResult: "Smooth, well-groomed skin with professional precision. Threading for facial areas, waxing for larger body areas, with aftercare guidance for long-lasting smoothness.",
                pricing: { startingAt: "₹ 100", duration: "15 to 60 min", note: "Varies by service area", disclaimer: "Final price depends on the treatment area selected." },
                faqs: [
                    { q: "How long should hair be before waxing?", a: "Hair should generally be long enough for the wax to grip effectively, typically about a quarter inch. Our team can advise you during consultation. Avoid shaving for 2 to 3 weeks before your appointment." },
                    { q: "Is threading better than waxing?", a: "Both methods have different advantages. Threading is commonly preferred for precise facial hair removal like eyebrow shaping, while waxing is typically used for larger body areas such as arms, legs, and back. The best choice depends on the treatment area and personal preference." },
                    { q: "How long do waxing results last?", a: "Results vary based on individual hair growth cycles and treatment area. Most clients experience smooth skin for 2 to 4 weeks before regrowth becomes noticeable." },
                    { q: "Does threading help shape eyebrows?", a: "Yes. Threading is one of the most popular and precise methods for eyebrow shaping and definition, allowing for clean, well-defined arches." },
                    { q: "Can I book multiple services together?", a: "Yes. Many clients combine threading and waxing services in a single appointment for complete grooming. Contact us to discuss your requirements." },
                ],
            }}
        />
    )
}
