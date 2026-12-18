import { Metadata } from 'next'

export const metadata: Metadata = {
    title: "Kalpana — Bridal Makeup Artist in Chennai | Anaplak",
    description: "Meet Kalpana, bridal makeup artist and founder of Anaplak Art & Glam in Maduravoyal, Chennai. Learn how she plans bridal looks, hair and skincare.",
    openGraph: {
        title: 'Kalpana — Bridal Makeup Artist in Chennai | Anaplak',
        description: 'Discover the artistry of Kalpana – the creative force behind Anaplak Salon. Expert bridal makeup artist and hair stylist based in Chennai, Maduravoyal.',
        url: 'https://anaplakartandglamsalon.com/kalpana',
        siteName: 'Anaplak Art And Glam Salon',
        type: 'profile',
        locale: 'en_IN',
        firstName: 'Kalpana',
        images: [
            {
                url: '/images/og/anaplak-salon-chennai.jpg',
                width: 1200,
                height: 630,
                alt: 'Kalpana - Founder of Anaplak Art And Glam Salon',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Kalpana — Bridal Makeup Artist in Chennai | Anaplak',
        description: 'Meet Kalpana – the visionary makeup artist and founder behind Anaplak Art And Glam. Expert bridal makeup & hair styling in Chennai, Maduravoyal.',
        images: ['/images/og/anaplak-salon-chennai.jpg'],
    },
    alternates: {
        canonical: 'https://anaplakartandglamsalon.com/kalpana',
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
}

export default function KalpanaLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return children
}
