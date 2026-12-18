import { Metadata } from "next"
import ServiceDetailPage, { buildServiceMetadata } from "@/components/service-detail-page"
import ServicePriceGuide from "@/components/service-price-guide"
import { getServiceBySlug } from "@/data/serviceData"

const slug = "hair-coloring-chennai/global-hair-colour"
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
                heroTagline: "Global Hair Colour in Chennai, Maduravoyal",
                heroIntro: "One shade from root to tip, planned with you at a colour consultation. Women ₹4,500, men ₹3,500. Ammonia-free global colour is also on the menu.",
                heroCta: "Book a Colour Consultation",
                whoItsFor: "Anyone who wants to change the colour of all their hair, go richer or darker, or colour greys across the whole head. If you only have a few weeks of regrowth on coloured hair, a root touch-up may suit you better.",
                expectedResult: "One even shade from root to tip, chosen with you at the consultation. You leave with recommendations on keeping the colour fresh and when to book your next root touch-up.",
                pricing: {
                    startingAt: "₹ 3,500",
                    duration: "",
                    note: "Women ₹4,500, men ₹3,500. Ammonia-free: women ₹5,000, men ₹4,000.",
                    disclaimer: "Final price depends on hair length, density and product used.",
                },
                faqs: [
                    { q: "How much does global hair colour cost at Anaplak?", a: "Global colour is ₹4,500 for women and ₹3,500 for men on our menu. Ammonia-free global colour is ₹5,000 for women and ₹4,000 for men. The final price can vary with hair length, density and the product used." },
                    { q: "What is the difference between global colour and a root touch-up?", a: "Global colour covers all of your hair from root to tip. A root touch-up colours only the new growth near the scalp so it matches the colour already on your lengths." },
                    { q: "Can global colour cover grey hair?", a: "Global colour is one of the options for covering greys across the whole head. If your greys show only at the roots on coloured hair, a root touch-up is usually enough." },
                    { q: "Is ammonia-free global colour available?", a: "Yes. Ammonia-free global colour is on the menu at ₹5,000 for women and ₹4,000 for men. Ask at the consultation whether it suits the shade you want." },
                    { q: "Do you do a strand or allergy test before colouring?", a: "When needed, our colour specialists may recommend a test before the full application. If you have ever reacted to hair dye, tell us when you book so the stylist can plan for it." },
                    { q: "I have used henna. Can I still book global colour?", a: "Tell the stylist before you book. Henna can affect how chemical colour takes, especially products with added metallic salts. The stylist needs to know what you used and when." },
                    { q: "How long will my global colour last?", a: "It depends on the shade, your hair and your aftercare. Colour-safe products help, and as your roots grow most clients book a root touch-up every 4 to 8 weeks." },
                    { q: "What should I bring to the appointment?", a: "Bring a photo of the shade you like and a list of any colour, henna or hair treatments you have had. Both help the stylist plan the colour with you." },
                ],
            }}
            hidePricingSummary
            customSection={
                <ServicePriceGuide
                    heading="Global Colour Prices"
                    intro="Menu prices for global colour at Anaplak. The stylist confirms the shade and suitability at the consultation."
                    rows={[
                        { name: "Global Colour", women: "₹4,500", men: "₹3,500" },
                        { name: "Ammonia Free (Global Colour)", women: "₹5,000", men: "₹4,000" },
                        { name: "Root Touch Up", women: "₹2,000", men: "₹1,800", note: "Colour on new growth only" },
                    ]}
                    blocks={[
                        {
                            heading: "Global colour or root touch-up?",
                            paragraphs: [
                                "Pick global colour when the whole length needs to change. That covers a new shade, a richer tone, or greys spread through all of your hair.",
                                "Pick a root touch-up when your lengths are already coloured and only the regrowth shows. It costs less and keeps the colour on your lengths as it is.",
                            ],
                        },
                        {
                            heading: "Before you book",
                            paragraphs: [
                                "Tell us about any colour, henna, keratin, botox or other treatment you have had. Past treatments change how new colour takes.",
                                "If you have ever reacted to hair dye, say so when you book. The stylist will advise on testing before the full application.",
                            ],
                        },
                    ]}
                    parentHref="/services/hair-coloring-chennai"
                    parentLabel="See all hair colour services"
                    bookingLabel="Book Global Colour"
                    whatsappTopic="global hair colour"
                />
            }
        />
    )
}
