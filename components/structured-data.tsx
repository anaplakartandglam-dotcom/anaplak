import JsonLd from "@/components/json-ld"
import { businessInfo } from "@/data/businessInfo"

export default function StructuredData() {
    const logoUrl = `${businessInfo.url}/images/brand/anaplak-art-and-glam-logo.webp`

    const localBusinessSchema = {
        "@context": "https://schema.org",
        "@type": "BeautySalon",
        "@id": `${businessInfo.url}/#salon`,
        "name": businessInfo.legalName,
        "alternateName": businessInfo.name,
        "description": businessInfo.description,
        "image": logoUrl,
        "logo": logoUrl,
        "url": businessInfo.url,
        "telephone": businessInfo.phone.primary,
        "priceRange": "$$",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": businessInfo.address.streetAddress,
            "addressLocality": businessInfo.address.addressLocality,
            "addressRegion": businessInfo.address.addressRegion,
            "postalCode": businessInfo.address.postalCode,
            "addressCountry": businessInfo.address.addressCountry
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": businessInfo.geo.latitude,
            "longitude": businessInfo.geo.longitude
        },
        "openingHoursSpecification": [
            {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": businessInfo.hours.everyDay,
                "opens": businessInfo.hours.opens,
                "closes": businessInfo.hours.closes
            }
        ],
        "hasMap": businessInfo.maps.profileUrl,
        "sameAs": [businessInfo.maps.profileUrl, ...businessInfo.sameAs],
        "areaServed": businessInfo.areaServed.map((name) => ({
            "@type": "Place",
            "name": name
        })),
        "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Beauty Services",
            "itemListElement": [
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Bridal Makeup",
                        "description": "Complete bridal makeup package with trial session and day-of services"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Hair Styling & Treatments",
                        "description": "Professional hair styling, cuts, and treatments"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Hair Coloring",
                        "description": "Expert hair coloring with premium products"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Facial Treatments",
                        "description": "Rejuvenating facial treatments customized to your skin type"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Manicure & Pedicure",
                        "description": "Relaxing nail care services with premium products"
                    }
                }
            ]
        }
    }

    const organizationSchema = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": `${businessInfo.url}/#organization`,
        "name": businessInfo.legalName,
        "alternateName": businessInfo.name,
        "url": businessInfo.url,
        "logo": logoUrl,
        "description": businessInfo.description,
        "email": businessInfo.email,
        "contactPoint": {
            "@type": "ContactPoint",
            "telephone": businessInfo.phone.primary,
            "contactType": "customer service",
            "areaServed": "IN",
            "availableLanguage": ["English", "Tamil", "Hindi"]
        },
        "sameAs": [businessInfo.maps.profileUrl, ...businessInfo.sameAs]
    }

    const websiteSchema = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${businessInfo.url}/#website`,
        "name": businessInfo.legalName,
        "alternateName": businessInfo.name,
        "url": businessInfo.url
    }

    return (
        <>
            <JsonLd id="local-business-schema" data={localBusinessSchema} />
            <JsonLd id="organization-schema" data={organizationSchema} />
            <JsonLd id="website-schema" data={websiteSchema} />
        </>
    )
}
