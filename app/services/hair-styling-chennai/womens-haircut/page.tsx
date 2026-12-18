import { Metadata } from "next"
import ServiceDetailPage, { buildServiceMetadata } from "@/components/service-detail-page"
import ServicePriceGuide from "@/components/service-price-guide"
import { getServiceBySlug } from "@/data/serviceData"

const slug = "hair-styling-chennai/womens-haircut"
const service = getServiceBySlug(slug)!

export const metadata: Metadata = buildServiceMetadata({
    title: service.title,
    description: service.description,
    image: service.image,
    slug,
})

export default function Page() {
    return (
        <ServiceDetailPage
            data={{
                ...service,
                heroTagline: "Women's Haircut in Chennai, Maduravoyal",
                heroIntro: "Trims and haircuts shaped to your hair texture and routine. A trim is ₹1,000. Haircuts are ₹1,200 to ₹1,800, depending on the stylist level you pick.",
                heroCta: "Book a Haircut",
                whoItsFor: "Women who want a new cut, a change of shape, or a trim to keep their current style. It works for short and long hair and all hair textures.",
                expectedResult: "A cut or trim agreed with you before the scissors come out, shaped to your hair type and routine. You leave with tips to style it at home.",
                pricing: {
                    startingAt: "₹ 1,000",
                    duration: "",
                    note: "Hair trim ₹1,000. Haircut ₹1,200, ₹1,500 or ₹1,800 by stylist level. Kids below 7: ₹750.",
                    disclaimer: "Final price depends on the stylist level you book.",
                },
                faqs: [
                    { q: "How much is a women's haircut at Anaplak?", a: "A haircut is ₹1,200 with a Premier Stylist, ₹1,500 with a Top Stylist and ₹1,800 with the Salon Director. A hair trim is ₹1,000." },
                    { q: "What are Premier Stylist, Top Stylist and Salon Director?", a: "They are the stylist levels on our menu, and each has its own price. Message us on WhatsApp with the cut you want and we will help you pick a level." },
                    { q: "Should I book a trim or a haircut?", a: "A trim tidies the ends and keeps the shape you have. Book a haircut when you want a new shape, new layers or a different length." },
                    { q: "Do I need to wash my hair before the appointment?", a: "Not necessarily. Your stylist will advise whether a wash is needed for your cut. Hair wash and conditioning is on the menu at ₹1,000." },
                    { q: "Which haircut suits my face shape?", a: "The stylist looks at your face shape, hair texture and how you style your hair, then suggests cuts that suit you. Bring photos of cuts you like." },
                    { q: "How often should I get a haircut?", a: "Most people benefit from a cut every 6 to 8 weeks. It depends on your hair type and how closely you want to keep the shape." },
                    { q: "Can you cut short hair?", a: "Yes. Our stylists cut both short and long hair, in all textures." },
                    { q: "Do you cut children's hair?", a: "Yes. The women's menu lists a kids haircut (below 7 years) at ₹750." },
                ],
            }}
            hidePricingSummary
            customSection={
                <ServicePriceGuide
                    heading="Women's Haircut Prices"
                    intro="Menu prices for women's cuts at Anaplak. Haircut prices depend on the stylist level you book."
                    rows={[
                        { name: "Hair Trim", price: "₹1,000" },
                        { name: "Haircut: Premier Stylist", price: "₹1,200" },
                        { name: "Haircut: Top Stylist", price: "₹1,500" },
                        { name: "Haircut: Salon Director", price: "₹1,800" },
                        { name: "Kids (Below 7 Years)", price: "₹750" },
                        { name: "Hair Wash & Conditioning", price: "₹1,000" },
                    ]}
                    footnote="Prices are from the Anaplak salon menu and are subject to applicable taxes."
                    blocks={[
                        {
                            heading: "Getting the cut you want",
                            paragraphs: [
                                "Bring two or three photos and say what you like about each one, such as the length, the layers or the fringe.",
                                "Tell the stylist how long you spend on your hair each morning. A cut that needs daily blow-drying will not suit a five-minute routine.",
                            ],
                        },
                        {
                            heading: "Keeping the shape",
                            paragraphs: [
                                "Shorter and layered cuts lose their shape faster, so they need a visit sooner. Longer, one-length hair can go a little longer.",
                                "If you are growing your hair out, a trim keeps the ends tidy without taking much length.",
                            ],
                        },
                    ]}
                    parentHref="/services/hair-styling-chennai"
                    parentLabel="See all hair styling services"
                    bookingLabel="Book a Haircut"
                    whatsappTopic="a women's haircut"
                />
            }
        />
    )
}
