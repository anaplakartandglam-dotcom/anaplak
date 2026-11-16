import { MetadataRoute } from 'next'
import { blogData } from '@/data/blogData'
import { servicePages } from '@/data/serviceData'

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://anaplakartandglamsalon.com'
    const lastUpdated = new Date('2026-10-01')
    const currentDate = lastUpdated

    const staticPages: MetadataRoute.Sitemap = [
        {
            url: baseUrl,
            lastModified: currentDate,
            changeFrequency: 'weekly',
            priority: 1.0,
        },
        {
            url: `${baseUrl}/services`,
            lastModified: currentDate,
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/blogs`,
            lastModified: currentDate,
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/about`,
            lastModified: currentDate,
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/gallery`,
            lastModified: currentDate,
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/contact`,
            lastModified: currentDate,
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/menu`,
            lastModified: currentDate,
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/best-salon-in-chennai`,
            lastModified: currentDate,
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/salon-in-maduravoyal`,
            lastModified: currentDate,
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/kalpana`,
            lastModified: currentDate,
            changeFrequency: 'monthly',
            priority: 0.6,
        },
    ]

    const blogPages: MetadataRoute.Sitemap = blogData.map((blog) => {
        const [year, month, day] = blog.createdAt.split("-").map(Number)
        return {
            url: `${baseUrl}/blogs/${blog.id}`,
            lastModified: new Date(year, month - 1, day),
            changeFrequency: 'monthly' as const,
            priority: 0.8,
        }
    })

    const serviceDetailPages: MetadataRoute.Sitemap = servicePages.map((service) => ({
        url: `${baseUrl}/services/${service.slug}`,
        lastModified: currentDate,
        changeFrequency: 'monthly' as const,
        priority: 0.85,
    }))

    return [...staticPages, ...blogPages, ...serviceDetailPages]
}
