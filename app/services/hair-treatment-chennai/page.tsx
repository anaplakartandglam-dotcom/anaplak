import { Metadata } from "next"
import Link from "next/link"
import ServiceDetailPage, { buildServiceMetadata } from "@/components/service-detail-page"
import { getServiceBySlug } from "@/data/serviceData"

const slug = "hair-treatment-chennai"

export const metadata: Metadata = buildServiceMetadata({
    title: "Hair Botox, Keratin & Smoothing Chennai",
    description: "Hair treatments in Chennai at Anaplak, Maduravoyal: keratin, hair botox, Nano Plastia, perming and hair spa. Hair spa from ₹3,000, keratin from ₹3,500.",
    image: "/images/services/hair-treatment-chennai.webp",
    slug,
})

export default function Page() {
    const service = getServiceBySlug(slug)!
    return (
        <ServiceDetailPage
            data={{
                ...service,
                heroTagline: "Hair Treatments in Chennai, Maduravoyal",
                heroIntro: "Treatments for frizz, dryness, damage and texture, compared on one page. Choose from keratin, hair botox, Nano Plastia, perming, hair spa and &Done bond strengthening. Prices start at ₹3,000 for a classic hair spa.",
                heroCta: "Book Your Hair Treatment",
                whoItsFor: "Anyone struggling with frizz, dryness, or unmanageable hair who wants a long-lasting solution, from partial treatments for specific areas to full-head transformations customized to your hair type.",
                expectedResult: "Silky, smooth, and manageable hair with detailed aftercare instructions so results last 3 to 6 months. Reduces daily styling time and improves overall hair appearance.",
                pricing: { startingAt: "₹ 3,000", duration: "45 min to 4 hours", note: "Depends on treatment type, hair length and density", disclaimer: "Final price depends on treatment type, hair length and density." },
                faqs: [
                    { q: "Which treatment is best for frizzy hair?", a: "For frizzy and difficult-to-manage hair, keratin treatment and smoothing treatment are among the most popular options. Keratin strengthens and smooths the hair while reducing frizz, whereas smoothing helps create a sleeker appearance." },
                    { q: "How long do results last?", a: "Most texture treatments last approximately 3 to 6 months with proper maintenance. Longevity depends on hair type, home care routine, product usage, and environmental factors." },
                    { q: "Is there any downtime after treatment?", a: "Most clients can resume normal activities immediately after their appointment. Your stylist will provide specific aftercare instructions." },
                    { q: "What is the difference between keratin, smoothing, and botox?", a: "Keratin treatment uses keratin protein to smooth and strengthen hair. Smoothing creates a sleeker texture with longer-lasting straightening effects. Hair Botox is a deep conditioning treatment that repairs and nourishes damaged hair without changing the hair structure." },
                    { q: "Can damaged hair undergo these treatments?", a: "Yes. Treatments such as Hair Botox and Botoplex are specifically designed to repair and improve damaged hair. Bond strengthening treatment also helps restore internal hair structure." },
                    { q: "What is nano plastia and botoplex?", a: "Nano Plastia is an advanced smoothing treatment that provides long-lasting results with a formaldehyde-free formula. Botoplex is a professional treatment that repairs and strengthens damaged hair using nano-molecular technology." },
                    { q: "Do you offer hair spa and dandruff treatments?", a: "Yes. We offer hair spa from ₹3,000 for deep nourishment, dandruff treatment from ₹4,000 for scalp health, and Shea hair spa from ₹4,000 for dry, frizzy hair." },
                    { q: "Will my hair become permanently straight?", a: "No. Most texture treatments gradually fade over time as new hair growth occurs. They improve manageability rather than permanently altering hair structure." },
                ],
            }}
            customSection={
                <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 bg-[#0E0E0E] border-t border-white/10">
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 text-center">All Hair Treatments</h2>
                    <p className="text-gray-400 text-center mb-10 max-w-xl mx-auto">Choose from our complete range of professional hair treatments. Prices vary based on hair length, density, and specific requirements.</p>
                    
                    <div className="mb-10">
                        <h3 className="text-lg font-bold text-[#F8C8DC] mb-4 text-center">Texture & Smoothing Treatments</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
                            {[
                                { title: "Keratin (Partial)", price: "from ₹3,500", duration: "2 to 4 hours", text: "Reduces frizz and improves shine." },
                                { title: "Keratin (Full Head)", price: "from ₹7,000", duration: "2 to 4 hours", text: "Longer-lasting smoothness for the full head." },
                                { title: "Perming (Partial)", price: "from ₹3,500", duration: "2 to 3 hours", text: "Adds curls and texture to part of the hair." },
                                { title: "Perming (Full Head)", price: "from ₹7,000", duration: "2 to 3 hours", text: "Fuller curls and volume." },
                                { title: "Hair Botox", price: "₹8,000", duration: "2 to 3 hours", text: "Deep conditioning repair for damaged hair." },
                                { title: "Botoplex", price: "₹8,000", duration: "2 to 3 hours", text: "Repairs and strengthens damaged hair." },
                                { title: "Nano Plastia", price: "from ₹9,000", duration: "3 to 4 hours", text: "Advanced smoothing with long-lasting results." },
                            ].map((item, i) => (
                                <div key={i} className="bg-[#1B1B1B] border border-[#2A2A2A] rounded-xl p-5">
                                    <p className="text-[#F8C8DC] text-xs uppercase tracking-wider font-bold mb-1">{item.title}</p>
                                    <p className="text-white font-bold text-lg mb-1">{item.price}</p>
                                    <p className="text-gray-500 text-xs mb-3">{item.duration}</p>
                                    <p className="text-gray-400 text-sm">{item.text}</p>
                                </div>
                            ))}
                        </div>
                        <p className="text-center mt-6 flex flex-wrap justify-center gap-x-8 gap-y-2">
                            <Link href="/services/hair-treatment-chennai/keratin-treatment" className="content-link font-semibold">
                                Keratin treatment in Chennai →
                            </Link>
                            <Link href="/services/hair-treatment-chennai/hair-perming" className="content-link font-semibold">
                                Hair perming in Chennai →
                            </Link>
                        </p>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold text-[#F8C8DC] mb-4 text-center">Hair Care & Spa Treatments</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
                            {[
                                { title: "Classic Hair Spa", price: "₹3,000", duration: "30 to 45 min", text: "Deep conditioning and nourishment for dry, damaged, and dull hair." },
                                { title: "Dandruff Treatment", price: "from ₹4,000", duration: "45 min to 1 hour", text: "Soothes the scalp, controls flaking, and restores scalp health." },
                                { title: "Bond Strengthening", price: "from ₹5,000", duration: "Varies", text: "Repairs internal hair bonds to restore strength and reduce breakage." },
                                { title: "Shea / 3TENX Hair Spa", price: "from ₹4,000", duration: "45 min to 1 hour", text: "Intensive moisture therapy for dry, frizzy, and lifeless hair." },
                            ].map((item, i) => (
                                <div key={i} className="bg-[#1B1B1B] border border-[#2A2A2A] rounded-xl p-5">
                                    <p className="text-[#F8C8DC] text-xs uppercase tracking-wider font-bold mb-1">{item.title}</p>
                                    <p className="text-white font-bold text-lg mb-1">{item.price}</p>
                                    <p className="text-gray-500 text-xs mb-3">{item.duration}</p>
                                    <p className="text-gray-400 text-sm">{item.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            }
        />
    )
}
