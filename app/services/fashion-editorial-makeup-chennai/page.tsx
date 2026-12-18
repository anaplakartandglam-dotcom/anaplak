import { Metadata } from "next"
import ServiceDetailPage, { buildServiceMetadata } from "@/components/service-detail-page"
import { getServiceBySlug } from "@/data/serviceData"

const slug = "fashion-editorial-makeup-chennai"

export const metadata: Metadata = buildServiceMetadata({
    title: "Fashion & Editorial Makeup Chennai",
    description: "Fashion and editorial makeup in Chennai for photoshoots, brand campaigns and runway shows at Anaplak, Maduravoyal. Each project is quoted from your brief.",
    image: "/images/services/fashion-editorial-makeup-studio-chennai.webp",
    slug,
})

export default function Page() {
    const service = getServiceBySlug(slug)!
    return (
        <ServiceDetailPage
            data={{
                ...service,
                heroTagline: "Fashion & Editorial Makeup in Chennai, Maduravoyal, Creative Looks for the Camera",
                heroIntro: "Camera-ready makeup for photoshoots, brand campaigns, runway shows and creative projects. Send us your brief, references and shoot hours. We quote each project separately because no two briefs are the same.",
                heroCta: "Book Creative Consultation",
                whoItsFor: "Fashion designers, professional photographers, models, creative agencies, clothing and jewellery brands, magazine shoots, runway events, influencers, and content creators seeking professional beauty for creative projects.",
                expectedResult: "High-fashion, camera-optimized makeup that performs under studio lighting, professional photography, and artistic direction, customized to your project's creative vision.",
                pricing: { startingAt: "Custom Quote", duration: "Varies by project", note: "Free initial consultation", disclaimer: "Pricing is based on project requirements and scope." },
                faqs: [
                    { q: "Do you work on location?", a: "Yes. Location-based services can be arranged depending on project requirements and production needs." },
                    { q: "Can I share a mood board?", a: "Absolutely. Mood boards, references, and creative direction are encouraged during consultation to ensure the final look aligns with your vision." },
                    { q: "Do you provide makeup for fashion shoots?", a: "Yes. We work with photographers, designers, brands, and creative teams on fashion projects and editorial productions." },
                    { q: "Can you create artistic or avant-garde looks?", a: "Yes. Editorial makeup can range from clean beauty looks to highly creative artistic concepts depending on the project requirements." },
                    { q: "Do you provide runway makeup?", a: "Yes. Runway makeup services can be customized according to the designer's vision and event requirements." },
                    { q: "How early should I book?", a: "For commercial shoots and fashion projects, advance booking is recommended to ensure availability and allow time for creative planning." },
                ],
            }}
        />
    )
}
