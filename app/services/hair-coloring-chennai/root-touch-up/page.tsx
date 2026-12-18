import { Metadata } from "next"
import ServiceDetailPage, { buildServiceMetadata } from "@/components/service-detail-page"
import ServicePriceGuide from "@/components/service-price-guide"
import { getServiceBySlug } from "@/data/serviceData"

const slug = "hair-coloring-chennai/root-touch-up"
const service = getServiceBySlug(slug)!

export const metadata: Metadata = buildServiceMetadata({
    title: "Root Touch-Up & Grey Coverage, Chennai",
    description: service.description,
    image: service.image,
    slug,
})

export default function Page() {
    return (
        <ServiceDetailPage
            data={{
                ...service,
                heroTagline: "Root Touch-Up and Grey Coverage in Chennai, Maduravoyal",
                heroIntro: "Colour on the new growth only, matched to the colour already on your lengths. Women ₹2,000, men ₹1,800. Ammonia-free root touch-up is also on the menu.",
                heroCta: "Book a Root Touch-Up",
                whoItsFor: "Anyone with greys at the parting or a visible line where new growth meets coloured hair. It suits hair that is already coloured on the lengths and only needs the roots matched.",
                expectedResult: "Roots and greys coloured to match the rest of your hair. You also get advice on when to book the next touch-up, which for most clients is every 4 to 8 weeks.",
                pricing: {
                    startingAt: "₹ 1,800",
                    duration: "",
                    note: "Women ₹2,000, men ₹1,800. Ammonia-free: women ₹2,200, men ₹2,000.",
                    disclaimer: "Final price depends on hair length, density and product used.",
                },
                faqs: [
                    { q: "How much is a root touch-up at Anaplak?", a: "A root touch-up is ₹2,000 for women and ₹1,800 for men. The ammonia-free root touch-up is ₹2,200 for women and ₹2,000 for men." },
                    { q: "How often should I get a root touch-up?", a: "Most clients book every 4 to 8 weeks. It depends on how fast your hair grows and how much the roots contrast with the rest of your colour." },
                    { q: "What is the difference between a root touch-up and global colour?", a: "A root touch-up colours only the new growth near the scalp. Global colour covers all of your hair from root to tip, so it suits a full change of shade." },
                    { q: "Will the root colour match the rest of my hair?", a: "The stylist matches the shade to the colour already on your lengths. If your lengths have faded a lot, ask whether global colour would give a more even result." },
                    { q: "Is there an ammonia-free root touch-up?", a: "Yes. It is on the menu at ₹2,200 for women and ₹2,000 for men. Ask at the consultation whether it suits your shade." },
                    { q: "Do you do a strand or allergy test?", a: "When needed, our colour specialists may recommend a test before the full application. If you have ever reacted to hair dye, tell us when you book." },
                    { q: "I have used henna on my roots. Is that a problem?", a: "Tell the stylist before you book. Henna can affect how chemical colour takes, so the stylist needs to know what you used and when." },
                    { q: "Can men book a root touch-up?", a: "Yes. The men's root touch-up is ₹1,800, or ₹2,000 ammonia-free. Beard and moustache colour are on the men's colour page." },
                ],
            }}
            hidePricingSummary
            customSection={
                <ServicePriceGuide
                    heading="Root Touch-Up Prices"
                    intro="Menu prices for root touch-ups at Anaplak. The stylist matches the shade to the colour already on your hair."
                    rows={[
                        { name: "Root Touch Up", women: "₹2,000", men: "₹1,800" },
                        { name: "Ammonia Free (Root Touch Up)", women: "₹2,200", men: "₹2,000" },
                        { name: "Global Colour", women: "₹4,500", men: "₹3,500", note: "Colour from root to tip" },
                    ]}
                    blocks={[
                        {
                            heading: "When a touch-up is enough",
                            paragraphs: [
                                "If the colour on your lengths still looks right and only the roots show, a touch-up is all you need.",
                                "If the lengths have faded or you want a different shade, global colour is the better booking. The stylist can tell you which one fits at the consultation.",
                            ],
                        },
                        {
                            heading: "Planning your next visit",
                            paragraphs: [
                                "Greys show sooner on dark hair, so some clients come back nearer 4 weeks and others closer to 8.",
                                "Booking your next touch-up before you leave keeps the line from showing between visits.",
                            ],
                        },
                    ]}
                    parentHref="/services/hair-coloring-chennai"
                    parentLabel="See all hair colour services"
                    bookingLabel="Book a Root Touch-Up"
                    whatsappTopic="a root touch-up"
                />
            }
        />
    )
}
