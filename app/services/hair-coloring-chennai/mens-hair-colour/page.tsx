import { Metadata } from "next"
import ServiceDetailPage, { buildServiceMetadata } from "@/components/service-detail-page"
import ServicePriceGuide from "@/components/service-price-guide"
import { getServiceBySlug } from "@/data/serviceData"

const slug = "hair-coloring-chennai/mens-hair-colour"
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
                heroTagline: "Men's Hair and Beard Colour in Chennai, Maduravoyal",
                heroIntro: "Beard, moustache, roots or full head, each priced on its own. Beard colour ₹400, root touch-up ₹1,800 and global colour ₹3,500.",
                heroCta: "Book Men's Colour",
                whoItsFor: "Men who want to cover greys on the head, beard or moustache, or change their hair colour. Each area is priced separately, so you can colour only what you need.",
                expectedResult: "Hair, beard or moustache coloured as you booked, with the shade agreed at the consultation. You get maintenance recommendations for the weeks after.",
                pricing: {
                    startingAt: "₹ 250",
                    duration: "",
                    note: "Moustache ₹250, beard ₹400, both ₹600. Root touch-up ₹1,800. Global colour ₹3,500.",
                    disclaimer: "Final price depends on hair length, density and product used.",
                },
                faqs: [
                    { q: "How much does beard colour cost at Anaplak?", a: "Beard colour is ₹400, moustache colour is ₹250, and beard and moustache together are ₹600." },
                    { q: "Can I colour only my beard?", a: "Yes. Beard colour is a separate item on the men's menu, so you do not need to book hair colour with it." },
                    { q: "Should I book a root touch-up or global colour?", a: "If your hair is already coloured and only the roots show, book a root touch-up at ₹1,800. For a full change of shade or greys through all of your hair, global colour is ₹3,500." },
                    { q: "Is ammonia-free colour available for men?", a: "Yes. The ammonia-free root touch-up is ₹2,000 and ammonia-free global colour is ₹4,000. Ask whether it suits the shade you want." },
                    { q: "Do you do highlights for men?", a: "Yes. Partial highlights start at ₹3,000, full head highlights start at ₹5,000, and single streaks are ₹400 each." },
                    { q: "Do you do a strand or allergy test?", a: "When needed, our colour specialists may recommend a test before the full application. If you have ever reacted to hair or beard dye, tell us when you book." },
                    { q: "How often will I need a touch-up?", a: "Most clients book a root touch-up every 4 to 8 weeks. It depends on how fast your hair grows and how much grey shows." },
                    { q: "Can I get a haircut on the same visit?", a: "Yes. Men's haircuts are ₹900 to ₹1,300 depending on stylist level. Ask for both when you book." },
                ],
            }}
            hidePricingSummary
            customSection={
                <ServicePriceGuide
                    heading="Men's Colour Prices"
                    intro="The full men's colour menu at Anaplak. Each item is priced separately."
                    rows={[
                        { name: "Moustache Colour", price: "₹250" },
                        { name: "Beard Colour", price: "₹400" },
                        { name: "Beard & Moustache Colour", price: "₹600" },
                        { name: "Root Touch Up", price: "₹1,800" },
                        { name: "Ammonia Free (Root Touch Up)", price: "₹2,000" },
                        { name: "Global Colour", price: "₹3,500" },
                        { name: "Ammonia Free (Global Colour)", price: "₹4,000" },
                        { name: "Partial Head Highlight", price: "from ₹3,000" },
                        { name: "Full Head Highlight", price: "from ₹5,000" },
                        { name: "Per Streak", price: "₹400" },
                        { name: "Colour Refresh", price: "from ₹3,000" },
                        { name: "Fashion Colour", price: "from ₹5,000" },
                        { name: "Creative Colour", price: "from ₹5,000" },
                    ]}
                    blocks={[
                        {
                            heading: "Covering greys",
                            paragraphs: [
                                "Greys in the beard and greys on the head are booked separately. Colour one, or book both on the same visit.",
                                "Tell the stylist if you want greys fully covered or only softened. That decides the shade.",
                            ],
                        },
                        {
                            heading: "Changing your shade",
                            paragraphs: [
                                "Global colour changes all of your hair. Highlights and streaks add lighter pieces and keep most of your natural colour.",
                                "Ask about fashion and creative colour at the consultation. Those prices are starting points and depend on the look.",
                            ],
                        },
                    ]}
                    parentHref="/services/hair-coloring-chennai"
                    parentLabel="See all hair colour services"
                    bookingLabel="Book Men's Colour"
                    whatsappTopic="men's hair or beard colour"
                />
            }
        />
    )
}
