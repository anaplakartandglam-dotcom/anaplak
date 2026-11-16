import { NextResponse } from 'next/server'
import { getGoogleReviews } from '@/lib/googleReviews'

export const revalidate = 3600

export async function GET() {
    const { reviews, rating, total, live } = await getGoogleReviews()

    if (!live || reviews.length === 0) {
        return NextResponse.json({ error: 'Failed to fetch reviews from Google' }, { status: 500 })
    }

    return NextResponse.json({
        reviews: reviews.map((review) => ({
            name: review.author,
            role: 'Google Review',
            text: review.text,
            rating: review.rating,
            time: review.publishedAt ? Math.floor(new Date(review.publishedAt).getTime() / 1000) : undefined,
            relativeTime: review.relativeTime,
            photoUrl: review.photoUrl,
        })),
        totalRating: rating,
        totalReviews: total,
    })
}
