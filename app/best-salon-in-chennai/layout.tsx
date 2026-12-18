import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Best Salon in Chennai – Hair, Skin & Bridal | Anaplak",
    description: "Choosing the best salon in Chennai? Compare Anaplak's services, menu prices, reviews and Maduravoyal location for hair, skin, nails and bridal makeup.",
    openGraph: {
        title: "Best Salon in Chennai – Hair, Skin & Bridal | Anaplak",
        description: "Choosing the best salon in Chennai? Compare Anaplak's services, menu prices, reviews and Maduravoyal location for hair, skin, nails and bridal makeup.",
        url: "https://anaplakartandglamsalon.com/best-salon-in-chennai",
        type: "website",
        images: [{ url: "/images/og/anaplak-salon-chennai.jpg", width: 1200, height: 630, alt: "Best Salon in Chennai - Anaplak Art & Glam" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Best Salon in Chennai – Hair, Skin & Bridal | Anaplak",
        description: "Choosing the best salon in Chennai? Compare Anaplak's services, menu prices, reviews and Maduravoyal location for hair, skin, nails and bridal makeup.",
        images: ["/images/og/anaplak-salon-chennai.jpg"],
    },
    alternates: { canonical: "https://anaplakartandglamsalon.com/best-salon-in-chennai" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
    return children
}
