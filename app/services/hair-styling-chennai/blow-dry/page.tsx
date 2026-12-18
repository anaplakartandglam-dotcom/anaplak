import { Metadata } from "next"
import ServiceDetailPage, { buildServiceMetadata } from "@/components/service-detail-page"
import ServicePriceGuide from "@/components/service-price-guide"
import { getServiceBySlug } from "@/data/serviceData"

const slug = "hair-styling-chennai/blow-dry"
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
                heroTagline: "Blow Dry, Tongs and Hair Ironing in Chennai, Maduravoyal",
                heroIntro: "A smooth blow dry, curls with tongs or a sleek ironed finish for your day or event. Blow dry ₹1,500, tongs ₹1,700, ironing ₹1,800.",
                heroCta: "Book a Blow Dry",
                whoItsFor: "Anyone who wants smooth, curled or sleek hair for a function, a photoshoot, a party or a day that matters. The style lasts until your next wash.",
                expectedResult: "A blow-dried, curled or straight style that suits your event and outfit. You leave with tips to help it hold through the day.",
                pricing: {
                    startingAt: "₹ 1,500",
                    duration: "",
                    note: "Blow dry ₹1,500, tongs ₹1,700, ironing ₹1,800.",
                    disclaimer: "Final price depends on hair length and density.",
                },
                faqs: [
                    { q: "How much is a blow dry at Anaplak?", a: "A blow dry is ₹1,500, tongs are ₹1,700 and ironing is ₹1,800." },
                    { q: "What is the difference between a blow dry, tongs and ironing?", a: "A blow dry uses a dryer and brush for smooth, bouncy hair. Tongs create curls or waves. Ironing uses a flat iron for a straight, sleek finish." },
                    { q: "How long does a blow dry or ironed style last?", a: "Heat styles last until your next wash. Humidity, sweat and rain can loosen them sooner, so tell the stylist about your venue and timing." },
                    { q: "Is a hair wash included?", a: "Ask when you book. Hair wash and conditioning is a separate item on the women's menu at ₹1,000." },
                    { q: "Tongs or a perm: which should I choose for curls?", a: "Tongs give curls for the day and wash out. A perm is a chemical treatment that holds curls for months. See our hair perming page for details." },
                    { q: "Can I book a blow dry for a wedding or party?", a: "Yes. We style hair for parties, receptions and other occasions. For a bridal hairstyle, the bridal menu lists hair style at ₹3,000." },
                    { q: "Is heat styling bad for my hair?", a: "Frequent high heat can dry hair out over time. Tell the stylist about any recent colour, smoothing or other treatment so they can plan the styling for your hair." },
                    { q: "What should I tell the stylist?", a: "Share the event, your outfit, the look you want and how long you need it to last. A photo of the style helps." },
                ],
            }}
            hidePricingSummary
            customSection={
                <ServicePriceGuide
                    heading="Blow Dry and Heat Styling Prices"
                    intro="Menu prices for heat styling at Anaplak. The stylist helps you pick the option that suits your hair and event."
                    rows={[
                        { name: "Blow Dry", price: "₹1,500", note: "Smooth, bouncy hair" },
                        { name: "Tongs", price: "₹1,700", note: "Curls or waves" },
                        { name: "Ironing", price: "₹1,800", note: "Straight, sleek finish" },
                    ]}
                    blocks={[
                        {
                            heading: "Which one for your event?",
                            paragraphs: [
                                "Choose a blow dry for soft volume and movement, tongs for curls or waves, and ironing for a sleek, straight look.",
                                "Think about the venue too. An outdoor function on a humid Chennai afternoon is harder on curls and volume than an air-conditioned hall.",
                            ],
                        },
                        {
                            heading: "Want curls that last longer?",
                            paragraphs: [
                                "Tongs are for one day. If you want curls that stay for months, read about hair perming and whether it suits your hair.",
                            ],
                            link: { href: "/services/hair-treatment-chennai/hair-perming", label: "Hair perming in Chennai" },
                        },
                    ]}
                    parentHref="/services/hair-styling-chennai"
                    parentLabel="See all hair styling services"
                    bookingLabel="Book a Blow Dry"
                    whatsappTopic="a blow dry, tongs or ironing"
                />
            }
        />
    )
}
