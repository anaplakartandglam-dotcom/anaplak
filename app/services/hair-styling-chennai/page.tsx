import { Metadata } from "next"
import ServiceDetailPage, { buildServiceMetadata } from "@/components/service-detail-page"
import { getServiceBySlug } from "@/data/serviceData"

const slug = "hair-styling-chennai"

export const metadata: Metadata = buildServiceMetadata({
    title: "Hair Styling & Haircuts in Chennai",
    description: "Haircuts and hair styling in Chennai for men and women at Anaplak, Maduravoyal. Men's cuts from ₹900, women's from ₹1,200 and a blow dry for ₹1,500.",
    image: "/images/gallery/salon-hair-transformation-chennai-01.webp",
    slug,
})

export default function Page() {
    const service = getServiceBySlug(slug)!
    return (
        <ServiceDetailPage
            data={{
                ...service,
                heroTagline: "Hair Styling in Chennai, Maduravoyal, Professional Styles for Every Occasion",
                heroIntro: "Haircuts, trims, blow dries and occasion styling for men, women and kids. Men's haircuts start at ₹900 and women's at ₹1,200, depending on the stylist level you choose. A blow dry is ₹1,500.",
                heroCta: "Book Your Styling",
                whoItsFor: "Men and women seeking professional haircuts, blowouts, party styling, or bridal updos, whether it's an everyday refresh or a special celebration at Anaplak Art and Glam.",
                expectedResult: "A perfectly styled look with expert consultation, premium products, and maintenance tips to recreate the style at home, customized to your face shape and hair texture.",
                pricing: { startingAt: "₹ 900", duration: "30 to 60 min", note: "Women's styling starts at ₹1,200", disclaimer: "Final price depends on hair length and density." },
                faqs: [
                    { q: "Do I need to wash my hair before the appointment?", a: "Not necessarily. Your stylist will advise whether a wash is recommended based on the selected service and your hair condition." },
                    { q: "How long does a bridal updo take?", a: "Most bridal updos take between 45 minutes and 90 minutes depending on complexity and hair length." },
                    { q: "Can you work with short hair?", a: "Yes. Our hairstylists create customized looks for both short and long hair, working with all hair textures and lengths." },
                    { q: "Which hairstyle suits my face shape?", a: "During your consultation, our stylists recommend styles that complement your facial structure and features; no two clients receive identical recommendations." },
                    { q: "How often should I get a haircut?", a: "Women's cuts usually go 6 to 8 weeks between trims. Short men's cuts need one every 3 to 5 weeks, and fades sooner. Your hair type and style also make a difference." },
                    { q: "Do you provide styling for special events?", a: "Yes. We offer party styling, bridal styling, reception hairstyles, and occasion-specific hair services including updos and blow dries." },
                ],
            }}
        />
    )
}
