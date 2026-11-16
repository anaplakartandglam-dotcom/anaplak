import { Metadata } from "next"
import ServiceDetailPage, { buildServiceMetadata } from "@/components/service-detail-page"
import GoogleReviews from "@/components/google-reviews"
import { getServiceBySlug } from "@/data/serviceData"

const slug = "hair-spa-chennai"

export const metadata: Metadata = buildServiceMetadata({
    title: "Hair Spa in Chennai, Maduravoyal",
    description: "Hair spa in Chennai from ₹3,000 at Anaplak, Maduravoyal. Deep conditioning for dry, frizzy and chemically treated hair. Book a 30-45 minute session.",
    image: "/images/services/hair-treatment-chennai.jpg",
    slug,
})

export default function Page() {
    const service = getServiceBySlug(slug)!
    return (
        <ServiceDetailPage
            data={{
                ...service,
                heroTagline: "Hair Spa in Chennai, Maduravoyal",
                heroCta: "Book a Hair Spa",
                whoItsFor: "Anyone whose hair feels dry, frizzy, dull or rough, especially after colouring, heat styling or a long stretch of Chennai humidity. It also suits you if your scalp feels tight and you want a slower, massage-led service rather than a treatment that changes the hair structure.",
                expectedResult: "Softer, smoother and easier-to-manage hair that holds its shape for two to four weeks with the right aftercare. A hair spa is maintenance, not a repair treatment, so hair that is breaking or thinning needs a separate assessment.",
                pricing: { startingAt: "₹ 3,000", duration: "30 to 45 minutes", note: "Shea and 3TENX hair spa start at ₹4,000", disclaimer: "Final price depends on the hair spa type and hair length." },
                faqs: [
                    { q: "What is included in a hair spa?", a: "The scalp is cleansed, a conditioning mask is applied, and the hair is steamed or wrapped to help absorption. A scalp massage is part of the service. It ends with a rinse and a blow-dry." },
                    { q: "How long does a hair spa take?", a: "A classic hair spa takes about 30 to 45 minutes. Shea and 3TENX hair spas take about 45 minutes to an hour." },
                    { q: "How often should I get a hair spa?", a: "Every three to four weeks if your hair is dry or damaged. Every four to six weeks if your hair is normal. Weekly sessions are unnecessary unless a stylist recommends them." },
                    { q: "Does a hair spa reduce hair fall?", a: "Not directly. It improves softness, shine and scalp comfort. Hair fall needs a proper scalp assessment before a treatment is chosen." },
                    { q: "Is a hair spa the same as keratin or hair botox?", a: "No. A hair spa is deep conditioning and maintenance. Keratin, smoothing and hair botox are treatments for specific problems such as frizz, damage or texture. If your hair is breaking, ask for a repair treatment instead." },
                    { q: "How much does a hair spa cost in Chennai?", a: "At Anaplak, a classic hair spa is ₹3,000. Shea and 3TENX hair spas start at ₹4,000. Prices are on our salon menu." },
                    { q: "Is a hair spa safe after colouring?", a: "Yes, a conditioning mask is usually helpful after colouring. Tell the stylist when you last coloured your hair so the mask and timing suit your hair." },
                ],
                testimonials: [
                    { text: "We visited Anaplak Saloon today and had a truly wonderful experience. The place itself is beautiful. My treatment transformed my hair completely. The staff are welcoming and attentive.", name: "Surya Prakash", service: "Hair Treatment" },
                    { text: "I also took a dandruff treatment, and I'm fully satisfied with the results and the way they handled everything professionally. Highly recommended for anyone looking for quality hair care.", name: "Manesh D", service: "Dandruff Treatment" },
                    { text: "Vignesh, Ranjini thanks for the Keratin treatment. Salon very beautiful, what respects! Parking available, Kalpana & Anto very good talking with me.", name: "Ruth Njoy", service: "Keratin Treatment" },
                ],
            }}
            customSection={
                <>
                <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 bg-[#0E0E0E] border-t border-white/10">
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 text-center">Hair Spa Options & Prices</h2>
                    <p className="text-gray-400 text-center mb-10 max-w-xl mx-auto">Prices are from the Anaplak salon menu. The stylist will confirm the right option after looking at your hair and scalp.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
                        {[
                            { title: "Classic Hair Spa", price: "₹3,000", duration: "30 to 45 min", text: "Deep conditioning and nourishment for dry, damaged and dull hair." },
                            { title: "Shea Hair Spa", price: "from ₹4,000", duration: "45 min to 1 hour", text: "Intensive moisture therapy for dry, frizzy and lifeless hair." },
                            { title: "3TENX Hair Spa", price: "from ₹4,000", duration: "45 min to 1 hour", text: "A conditioning treatment for dull, tired hair that needs shine and softness." },
                        ].map((item) => (
                            <div key={item.title} className="bg-[#1B1B1B] border border-[#2A2A2A] rounded-xl p-5">
                                <p className="text-[#F8C8DC] text-xs uppercase tracking-wider font-bold mb-1">{item.title}</p>
                                <p className="text-white font-bold text-lg mb-1">{item.price}</p>
                                <p className="text-gray-500 text-xs mb-3">{item.duration}</p>
                                <p className="text-gray-400 text-sm">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </section>
                <GoogleReviews
                    limit={3}
                    keywords={["hair spa", "dandruff", "scalp"]}
                    heading="Hair spa reviews from Google"
                />
                </>
            }
        />
    )
}
