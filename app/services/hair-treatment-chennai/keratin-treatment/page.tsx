import { Metadata } from "next"
import ServiceDetailPage, { buildServiceMetadata } from "@/components/service-detail-page"
import ServicePriceGuide from "@/components/service-price-guide"
import { getServiceBySlug } from "@/data/serviceData"

const slug = "hair-treatment-chennai/keratin-treatment"
const service = getServiceBySlug(slug)!

export const metadata: Metadata = buildServiceMetadata({
    title: "Keratin Treatment in Chennai",
    description: service.description,
    image: service.image,
    slug,
})

export default function Page() {
    return (
        <ServiceDetailPage
            data={{
                ...service,
                heroTagline: "Keratin Treatment in Chennai, Maduravoyal",
                heroIntro: "Less frizz, more shine and faster blow-drying, without pin-straight hair. Partial keratin from ₹3,500, full head from ₹7,000. Plan for about 2 to 4 hours.",
                heroCta: "Book a Keratin Consultation",
                whoItsFor: "Frizzy, puffy or hard-to-manage hair, especially hair that swells in Chennai humidity or takes a long time to blow-dry. It isn't the right choice if you want volume or a poker-straight finish. If your hair is breaking, repair comes first. If you are pregnant, ask your doctor about the formula before you book.",
                expectedResult: "Smoother, shinier hair that still moves. You leave knowing your first-wash time and how to keep the hair loose and dry until then. With sulfate-free care, results usually last around 3 to 6 months.",
                pricing: {
                    startingAt: "₹ 3,500",
                    duration: "2 to 4 hours",
                    note: "Partial from ₹3,500; full head from ₹7,000",
                    disclaimer: "Final price depends on hair length and density.",
                },
                faqs: [
                    { q: "How much is a keratin treatment in Chennai at Anaplak?", a: "Partial keratin starts at ₹3,500 and full-head keratin starts at ₹7,000. The final price depends on your hair length and density, and we confirm it at the consultation." },
                    { q: "How long does a keratin treatment take?", a: "Plan for about 2 to 4 hours. Short or partial work sits at the lower end. Long, thick or very curly hair takes longer, because each section is treated and then sealed with a flat iron." },
                    { q: "When can I wash my hair after keratin?", a: "It depends on the formula. Many keratin treatments ask you to wait about 72 hours, and a few allow an earlier wash. We tell you your first-wash time before you leave, so note it down." },
                    { q: "Can I tie my hair or use clips after keratin?", a: "Not until your first wash. A tie, clip or headband can press a crease into the hair while the treatment sets. Keep it loose, and don't tuck it behind your ears." },
                    { q: "Can I ride a two-wheeler with a helmet after keratin?", a: "Yes, always wear your helmet. Lay your hair flat and smooth underneath it, avoid a bun, and take the helmet off as soon as you arrive." },
                    { q: "Which shampoo should I use after keratin?", a: "Use a sulfate-free shampoo once your first-wash time has passed. Avoid clarifying shampoos, and check the label for added salt (sodium chloride), which can wear the treatment down faster." },
                    { q: "Can I oil my hair after keratin?", a: "Wait until after your first wash at the very least. Then ask us which oil suits your treatment and whether to keep it to the lengths." },
                    { q: "Does keratin make hair straight?", a: "It makes hair smoother and less frizzy, but it keeps some movement. If you want a sleeker finish, ask us about Nano Plastia at the consultation." },
                    { q: "Can I get keratin on coloured hair?", a: "Often, yes, if the hair is in good condition. The usual order is colour first and keratin second, because the flat-iron step can shift a fresh tone. Bleached or highlighted hair needs a strand test first." },
                    { q: "How long does keratin last?", a: "Usually around 3 to 6 months. New growth comes in with your natural texture. How long the smoothness holds depends on your hair, how often you wash and how well you follow the aftercare." },
                ],
            }}
            hidePricingSummary
            customSection={
                <ServicePriceGuide
                    heading="Keratin Prices"
                    intro="Menu prices for keratin and related smoothing and repair treatments at Anaplak. The stylist confirms which one suits your hair at the consultation."
                    rows={[
                        { name: "Keratin (Partial)", price: "from ₹3,500", note: "Chosen sections, such as the front or the lengths" },
                        { name: "Keratin (Full Head)", price: "from ₹7,000", note: "The whole head" },
                        { name: "Nano Plastia", price: "from ₹9,000", note: "Smoothing option, customised" },
                        { name: "Hair Botox", price: "₹8,000", note: "Deep conditioning; does not straighten" },
                        { name: "&Done Bond Strengthening", price: "from ₹5,000", note: "For hair that is weak or breaking" },
                    ]}
                    blocks={[
                        {
                            heading: "Partial or full keratin?",
                            paragraphs: [
                                "Partial keratin suits hair where only some sections frizz, often the front or the lengths. Untreated hair keeps its natural texture, so you may see where the treated section ends.",
                                "Full keratin gives an even finish across the whole head. Either way, new growth comes in natural.",
                            ],
                            link: { href: "/blogs/partial-vs-full-keratin", label: "Partial vs full keratin, explained" },
                        },
                        {
                            heading: "Aftercare for the first 72 hours",
                            paragraphs: [
                                "Until your first wash, keep your hair loose and dry. Skip ties, clips, headbands and tucking it behind your ears. Stay out of rain, steam and heavy sweat where you can.",
                                "If your hair gets damp, let it dry and leave it alone. Don't run a straightener or curler over damp hair to fix it. Hold off on oil until after the first wash.",
                            ],
                            link: { href: "/blogs/keratin-aftercare-first-72-hours", label: "Full keratin aftercare guide" },
                        },
                        {
                            heading: "After your first wash",
                            paragraphs: [
                                "Wash with a sulfate-free shampoo and condition the lengths. Avoid clarifying shampoos and formulas with added salt.",
                                "Keep away from chlorine and salt water for at least the first week, and rinse your hair soon after any later swim. Use a heat protectant when you style.",
                            ],
                        },
                        {
                            heading: "Tell us your colour history",
                            paragraphs: [
                                "Share the date of your last colour, whether it was salon or home dye, and any bleach, highlights or henna. Colour usually goes first and keratin second.",
                                "You can also ask us what the formula contains before you book. It is a fair question for any smoothing service.",
                            ],
                            link: { href: "/blogs/keratin-on-coloured-hair", label: "Keratin on coloured hair" },
                        },
                    ]}
                    parentHref="/services/hair-treatment-chennai"
                    parentLabel="See all hair treatments"
                    bookingLabel="Book a Keratin Treatment"
                    whatsappTopic="a keratin treatment"
                />
            }
        />
    )
}
