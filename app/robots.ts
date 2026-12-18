import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                // Never block /_next/: it serves the CSS, JS and optimised images
                // that Google needs to render pages.
                disallow: [
                    '/api/',
                    '/admin/',
                    '/*.json$',
                    '/private/',
                ],
            },
            {
                userAgent: 'Googlebot',
                allow: '/',
                disallow: ['/api/'],
            },
            {
                userAgent: 'Googlebot-Image',
                allow: '/',
            },
        ],
        sitemap: 'https://anaplakartandglamsalon.com/sitemap.xml',
    }
}
