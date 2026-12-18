import { Metadata } from "next"
import ServiceDetailPage, { buildServiceMetadata } from "@/components/service-detail-page"
import ServicePriceGuide from "@/components/service-price-guide"
import { getServiceBySlug } from "@/data/serviceData"

const slug = "hair-coloring-chennai/hair-highlights"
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
                heroTagline: "Hair Highlights in Chennai, Maduravoyal",
                heroIntro: "Lighter strands placed through your hair, planned from your reference photos. Partial highlights from ₹4,500 for women and ₹3,000 for men. Single streaks are priced one at a time.",
                heroCta: "Book a Highlights Consultation",
                whoItsFor: "Anyone who wants lighter pieces and movement without colouring the whole head. Choose partial highlights for a few sections, full head for all-over brightness, or single streaks.",
                expectedResult: "Highlights placed where you agreed at the consultation, at a level your hair can take. You leave with maintenance recommendations for the weeks after.",
                pricing: {
                    startingAt: "₹ 3,000",
                    duration: "",
                    note: "Partial from ₹4,500 (women) / ₹3,000 (men). Full head from ₹6,000 / ₹5,000. Per streak ₹500 / ₹400.",
                    disclaimer: "Final price depends on hair length, density, placement and product used.",
                },
                faqs: [
                    { q: "How much do hair highlights cost at Anaplak?", a: "Partial highlights start at ₹4,500 for women and ₹3,000 for men. Full head highlights start at ₹6,000 for women and ₹5,000 for men. Single streaks are ₹500 for women and ₹400 for men." },
                    { q: "What is the difference between highlights and global colour?", a: "Highlights colour selected strands, so most of your natural colour stays. Global colour changes all of your hair to one shade from root to tip." },
                    { q: "What is the difference between partial and full head highlights?", a: "Partial highlights colour selected sections of your hair. Full head highlights are spread through all of it, so the change is more visible." },
                    { q: "What does per streak mean on the menu?", a: "Streaks are priced one at a time: ₹500 each for women and ₹400 each for men. It suits a few bold pieces instead of a full set of highlights." },
                    { q: "Can highlights be done on dark Indian hair?", a: "Yes. Showing a lighter shade on dark hair means lifting its natural pigment first, which is a chemical step. The stylist checks your hair's condition before deciding how light to go." },
                    { q: "Can I get highlights if I have had keratin, botox or henna?", a: "Tell the stylist about every treatment and any henna before you book. Past treatments change how colour takes, and the stylist will check suitability first." },
                    { q: "Do you do a strand or allergy test?", a: "When needed, our colour specialists may recommend a test before the full application. If you have ever reacted to hair dye, tell us when you book." },
                    { q: "How do I keep highlights looking fresh?", a: "Colour-safe products and regular touch-ups help. The stylist gives you maintenance recommendations after the service." },
                ],
            }}
            hidePricingSummary
            customSection={
                <ServicePriceGuide
                    heading="Highlights Prices"
                    intro="Menu prices for highlights at Anaplak. Placement and how light to go are agreed at the consultation."
                    rows={[
                        { name: "Partial Head Highlight", women: "from ₹4,500", men: "from ₹3,000" },
                        { name: "Full Head Highlight", women: "from ₹6,000", men: "from ₹5,000" },
                        { name: "Per Streak", women: "₹500", men: "₹400" },
                    ]}
                    blocks={[
                        {
                            heading: "Partial, full head or streaks?",
                            paragraphs: [
                                "Streaks suit a few bold pieces. Partial highlights brighten chosen sections. Full head highlights change the overall look most.",
                                "If you are unsure, bring two or three photos you like. The stylist will tell you which option gets closest on your hair.",
                            ],
                        },
                        {
                            heading: "Tell us your hair history",
                            paragraphs: [
                                "Lifting dark hair is a chemical process. Earlier colour, henna, keratin or botox all affect how it goes.",
                                "A full list of what your hair has had lets the stylist plan safe placement and a realistic shade.",
                            ],
                        },
                    ]}
                    parentHref="/services/hair-coloring-chennai"
                    parentLabel="See all hair colour services"
                    bookingLabel="Book Highlights"
                    whatsappTopic="hair highlights"
                />
            }
        />
    )
}
