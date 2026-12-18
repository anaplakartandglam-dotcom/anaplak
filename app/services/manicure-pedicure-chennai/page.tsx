import { Metadata } from "next"
import ServiceDetailPage, { buildServiceMetadata } from "@/components/service-detail-page"
import { getServiceBySlug } from "@/data/serviceData"

const slug = "manicure-pedicure-chennai"

export const metadata: Metadata = buildServiceMetadata({
    title: "Manicure & Pedicure in Chennai",
    description: "Manicure and pedicure in Chennai at Anaplak, Maduravoyal. Classic manicure ₹800 and classic pedicure ₹1,000, with spa, signature and gel polish options.",
    image: "/images/services/manicure-pedicure-chennai.webp",
    slug,
})

export default function Page() {
    const service = getServiceBySlug(slug)!
    return (
        <ServiceDetailPage
            data={{
                ...service,
                heroTagline: "Manicure & Pedicure in Chennai, Maduravoyal, Pamper Yourself with Professional Nail Care",
                heroIntro: "Nail shaping, cuticle care, exfoliation and massage for your hands and feet. A classic manicure is ₹800 and a classic pedicure is ₹1,000. Spa, signature and heel peel options are also on the menu.",
                heroCta: "Book Manicure & Pedicure",
                whoItsFor: "Anyone looking for professional nail care, from routine maintenance and grooming to luxurious spa experiences that leave hands and feet feeling refreshed, smooth, and polished.",
                expectedResult: "Perfectly groomed, healthy nails with smooth skin, proper cuticle care, and your choice of classic or gel polish finish, all in a relaxing salon environment with hygiene-focused sterilized tools.",
                pricing: { startingAt: "₹ 800", duration: "30 to 60 min", note: "Gel polish from ₹1,000", disclaimer: "Final price depends on the treatment and polish selected." },
                faqs: [
                    { q: "How often should I get a manicure or pedicure?", a: "Most clients benefit from professional nail care every 3 to 4 weeks to maintain healthy nails, smooth skin, and a polished appearance." },
                    { q: "How long does gel polish last?", a: "Gel polish typically lasts 2 to 3 weeks without chipping when properly applied and maintained. It's ideal for clients who want longer-lasting results." },
                    { q: "Do you use sterilized tools?", a: "Yes, all tools are thoroughly sanitized between clients. Hygiene is our priority and we follow strict cleaning protocols." },
                    { q: "What's the difference between classic and spa manicure?", a: "The spa manicure includes extended massage, deeper exfoliation, and additional nourishing treatments compared to the classic version, providing a more luxurious and relaxing experience." },
                ],
            }}
        />
    )
}
