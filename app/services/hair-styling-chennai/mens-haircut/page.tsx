import { Metadata } from "next"
import ServiceDetailPage, { buildServiceMetadata } from "@/components/service-detail-page"
import ServicePriceGuide from "@/components/service-price-guide"
import { getServiceBySlug } from "@/data/serviceData"

const slug = "hair-styling-chennai/mens-haircut"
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
                heroTagline: "Men's Haircut and Beard Grooming in Chennai, Maduravoyal",
                heroIntro: "Haircuts, beard trims, beard design and executive shaves. Haircuts are ₹900 to ₹1,300 by stylist level. A beard trim is ₹200.",
                heroCta: "Book a Men's Haircut",
                whoItsFor: "Men who want a regular cut, a new style, or beard work done properly. Book the haircut, the beard service, or both on the same visit.",
                expectedResult: "A haircut and any beard work agreed with you at the start. You leave with tips to keep the shape between visits.",
                pricing: {
                    startingAt: "₹ 900",
                    duration: "",
                    note: "Haircut ₹900, ₹1,100 or ₹1,300 by stylist level. Beard trim ₹200, beard design ₹400, executive shave ₹400.",
                    disclaimer: "Final price depends on the stylist level and services you book.",
                },
                faqs: [
                    { q: "How much is a men's haircut at Anaplak?", a: "A haircut is ₹900 with a Premier Stylist, ₹1,100 with a Top Stylist and ₹1,300 with the Salon Director." },
                    { q: "What are Premier Stylist, Top Stylist and Salon Director?", a: "They are the stylist levels on our menu, and each has its own price. Message us on WhatsApp with the cut you want and we will help you pick a level." },
                    { q: "What do beard services cost?", a: "Beard trim is ₹200, beard design is ₹400 and an executive shave is ₹400." },
                    { q: "Should I book a beard trim or a beard design?", a: "They are priced separately at ₹200 and ₹400. Tell the stylist the shape you want and they will confirm which service it is." },
                    { q: "Which haircut suits my face shape?", a: "The stylist looks at your face shape, hair texture and how you wear your hair, then suggests cuts that suit you. Bring a photo if you have a style in mind." },
                    { q: "How often should I get a haircut?", a: "Most short men's cuts need a trim every 3 to 5 weeks. Fades and very short sides lose their shape sooner, while longer styles can go about 6 weeks." },
                    { q: "Do you cut children's hair?", a: "Yes. The men's menu lists a kids cut (below 7 years) at ₹650." },
                    { q: "Can I colour my beard on the same visit?", a: "Yes. Beard colour is ₹400, moustache colour ₹250, and both together ₹600. See the men's hair and beard colour page for the full list." },
                ],
            }}
            hidePricingSummary
            customSection={
                <ServicePriceGuide
                    heading="Men's Haircut and Beard Prices"
                    intro="Menu prices for men's cuts and beard work at Anaplak. Haircut prices depend on the stylist level you book."
                    rows={[
                        { name: "Haircut: Premier Stylist", price: "₹900" },
                        { name: "Haircut: Top Stylist", price: "₹1,100" },
                        { name: "Haircut: Salon Director", price: "₹1,300" },
                        { name: "Beard Trim", price: "₹200" },
                        { name: "Beard Design", price: "₹400" },
                        { name: "Executive Shave", price: "₹400" },
                        { name: "Kids Cut (Below 7 Years)", price: "₹650" },
                    ]}
                    footnote="Prices are from the Anaplak salon menu and are subject to applicable taxes."
                    blocks={[
                        {
                            heading: "Tell the stylist how you wear it",
                            paragraphs: [
                                "Say whether you use wax or gel, how you part your hair and how often you plan to come back.",
                                "Those answers decide how short the sides go and how much length stays on top.",
                            ],
                        },
                        {
                            heading: "Haircut and beard together",
                            paragraphs: [
                                "A beard that suits your cut makes the whole look sharper. Book both on one visit so the stylist can shape them together.",
                                "If you colour your beard, ask for it on the same day. Beard colour is ₹400.",
                            ],
                        },
                    ]}
                    parentHref="/services/hair-styling-chennai"
                    parentLabel="See all hair styling services"
                    bookingLabel="Book a Haircut"
                    whatsappTopic="a men's haircut or beard service"
                />
            }
        />
    )
}
