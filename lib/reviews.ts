import { salonReviews, type ReviewCluster, type SalonReview } from "@/data/reviews"

// Staff who must not be named in public review text. Kalpana is the founder and is allowed.
const OTHER_STAFF = /\b(vignesh|ranjini|rajani|lavanya|pavithra|daniel|divya|ilavarasan|hari|anto|nancy)\b/i

export function mentionsOtherStaff(text: string): boolean {
  return OTHER_STAFF.test(text)
}

export function isPublishableReview(review: SalonReview): boolean {
  const named = review.staffMentioned ?? []
  if (named.some((name) => name.toLowerCase() !== "kalpana")) return false
  return !mentionsOtherStaff(review.text) && !mentionsOtherStaff(review.author)
}

export const publicReviews: SalonReview[] = salonReviews.filter(isPublishableReview)

export function getReviews(cluster?: ReviewCluster, limit = 3): SalonReview[] {
  const pool = cluster
    ? publicReviews.filter((review) => review.clusters.includes(cluster))
    : publicReviews

  return pool.slice(0, limit)
}

export function formatReviewDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })
}
