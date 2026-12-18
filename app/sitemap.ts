import { MetadataRoute } from 'next'
import { statSync } from 'node:fs'
import { join } from 'node:path'
import { blogData } from '@/data/blogData'
import { servicePages } from '@/data/serviceData'
import { coursePages } from '@/data/courseData'

const baseUrl = 'https://anaplakartandglamsalon.com'

function modifiedAt(...paths: string[]): Date {
    let latest = 0
    for (const path of paths) {
        try {
            const time = statSync(join(process.cwd(), path)).mtime.getTime()
            if (time > latest) latest = time
        } catch {
            // Missing file: ignore and fall back to the remaining paths.
        }
    }
    return latest > 0 ? new Date(latest) : new Date()
}

function parseDate(value?: string): Date | null {
    if (!value) return null
    const parsed = new Date(value)
    return Number.isNaN(parsed.getTime()) ? null : parsed
}

export default function sitemap(): MetadataRoute.Sitemap {
    const staticPages: MetadataRoute.Sitemap = [
        {
            url: baseUrl,
            lastModified: modifiedAt('app/page.tsx'),
            changeFrequency: 'weekly',
            priority: 1.0,
        },
        {
            url: `${baseUrl}/services`,
            lastModified: modifiedAt('app/services/page.tsx'),
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/blogs`,
            lastModified: modifiedAt('app/blogs/page.tsx'),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/about`,
            lastModified: modifiedAt('app/about/page.tsx', 'app/about/layout.tsx'),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/gallery`,
            lastModified: modifiedAt('app/gallery/page.tsx', 'components/gallery-showcase.tsx'),
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/contact`,
            lastModified: modifiedAt('app/contact/page.tsx', 'app/contact/layout.tsx'),
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/menu`,
            lastModified: modifiedAt('app/menu/page.tsx', 'app/menu/layout.tsx', 'data/menuData.ts'),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/best-salon-in-chennai`,
            lastModified: modifiedAt('app/best-salon-in-chennai/page.tsx', 'app/best-salon-in-chennai/layout.tsx'),
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/salon-in-maduravoyal`,
            lastModified: modifiedAt('app/salon-in-maduravoyal/page.tsx'),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/kalpana`,
            lastModified: modifiedAt('app/kalpana/page.tsx', 'app/kalpana/layout.tsx'),
            changeFrequency: 'monthly',
            priority: 0.6,
        },
        {
            url: `${baseUrl}/academy`,
            lastModified: modifiedAt('app/academy/page.tsx', 'data/courseData.ts'),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
    ]

    const blogPages: MetadataRoute.Sitemap = blogData.map((blog) => ({
        url: `${baseUrl}/blogs/${blog.id}`,
        lastModified: parseDate(blog.createdAt) ?? modifiedAt('data/blogData.ts'),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
    }))

    const serviceDetailPages: MetadataRoute.Sitemap = servicePages.map((service) => ({
        url: `${baseUrl}/services/${service.slug}`,
        lastModified:
            parseDate(service.updatedAt) ??
            modifiedAt(`app/services/${service.slug}/page.tsx`, 'data/serviceData.ts'),
        changeFrequency: 'monthly' as const,
        priority: 0.85,
    }))

    const courseDetailPages: MetadataRoute.Sitemap = coursePages.map((course) => ({
        url: `${baseUrl}/academy/${course.slug}`,
        lastModified: modifiedAt(`app/academy/${course.slug}/page.tsx`, 'data/courseData.ts'),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
    }))

    return [...staticPages, ...blogPages, ...serviceDetailPages, ...courseDetailPages]
}
