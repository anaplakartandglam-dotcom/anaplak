import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Best Salon in Chennai – Hair, Skin & Bridal | Anaplak",
    description: "Top-rated salon in Chennai for haircuts, colour, keratin, bridal makeup, facials and nails. Rated 4.8 on Google. Book today.",
    openGraph: {
        title: "Best Salon in Chennai – Hair, Skin & Bridal | Anaplak",
        description: "Top-rated salon in Chennai for haircuts, colour, keratin, bridal makeup, facials and nails. Rated 4.8 on Google. Book today.",
        url: "https://anaplakartandglamsalon.com/best-salon-in-chennai",
        type: "website",
        images: [{ url: "/images/brand/anaplak-art-and-glam-logo.webp", width: 1200, height: 630, alt: "Best Salon in Chennai - Anaplak Art & Glam" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Best Salon in Chennai – Hair, Skin & Bridal | Anaplak",
        description: "Top-rated salon in Chennai for haircuts, colour, keratin, bridal makeup, facials and nails. Rated 4.8 on Google. Book today.",
        images: ["/images/brand/anaplak-art-and-glam-logo.webp"],
    },
    alternates: { canonical: "https://anaplakartandglamsalon.com/best-salon-in-chennai" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
    return children
}
