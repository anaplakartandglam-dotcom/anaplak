import { businessInfo } from "@/data/businessInfo"
import { salonReviews } from "@/data/reviews"

export interface GoogleReview {
  author: string
  rating: number
  text: string
  service?: string
  relativeTime?: string
  publishedAt?: string
  photoUrl?: string
}

export interface GoogleReviewsResult {
  reviews: GoogleReview[]
  rating: number
  total: number
  live: boolean
}

interface PlacesApiReview {
  rating?: number
  text?: { text?: string }
  originalText?: { text?: string }
  relativePublishTimeDescription?: string
  publishTime?: string
  authorAttribution?: {
    displayName?: string
    photoUri?: string
  }
}

interface PlacesApiResponse {
  reviews?: PlacesApiReview[]
  rating?: number
  userRatingCount?: number
}

function formatReviewDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })
}

const FALLBACK: GoogleReviewsResult = {
  reviews: salonReviews.map((review) => ({
    author: review.author,
    rating: review.rating,
    text: review.text,
    service: review.service,
    relativeTime: formatReviewDate(review.date),
  })),
  rating: businessInfo.google.rating,
  total: businessInfo.google.reviewCount,
  live: false,
}

export async function getGoogleReviews(): Promise<GoogleReviewsResult> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY
  const placeId = process.env.GOOGLE_PLACE_ID || businessInfo.placeId

  if (!apiKey || !placeId) return FALLBACK

  try {
    const response = await fetch(`https://places.googleapis.com/v1/places/${placeId}`, {
      headers: {
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": "reviews,rating,userRatingCount",
      },
      next: { revalidate: 3600 },
    })

    if (!response.ok) return FALLBACK

    const data: PlacesApiResponse = await response.json()
    const reviews = (data.reviews ?? [])
      .map((review) => ({
        author: review.authorAttribution?.displayName?.trim() || "Google user",
        rating: review.rating ?? 5,
        text: (review.text?.text || review.originalText?.text || "").trim(),
        relativeTime: review.relativePublishTimeDescription,
        publishedAt: review.publishTime,
        photoUrl: review.authorAttribution?.photoUri,
      }))
      .filter((review) => review.text.length > 0)

    if (reviews.length === 0) return FALLBACK

    return {
      reviews,
      rating: data.rating ?? businessInfo.google.rating,
      total: data.userRatingCount ?? businessInfo.google.reviewCount,
      live: true,
    }
  } catch {
    return FALLBACK
  }
}

export function pickReviews(
  reviews: GoogleReview[],
  options: { limit?: number; keywords?: string[] } = {}
): GoogleReview[] {
  const { limit = 3, keywords = [] } = options
  if (keywords.length === 0) return reviews.slice(0, limit)

  const scored = reviews.map((review) => {
    const haystack = `${review.text} ${review.service ?? ""}`.toLowerCase()
    const score = keywords.reduce((sum, keyword) => (haystack.includes(keyword.toLowerCase()) ? sum + 1 : sum), 0)
    return { review, score }
  })

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.review)
}
