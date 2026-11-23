import { salonReviews, type ReviewCluster, type SalonReview } from "@/data/reviews"

// Staff who must not be named in public review text. Kalpana is the founder and is allowed.
// Reviewer names are not checked: a client may share a name with staff.
const OTHER_STAFF =
  /\b(vignesh|ranjini|rajani|lavanya|pavithra|daniel|danny|divya|ilavarasan|hari|nancy|nikhil|shui|regan|raga\s*shree|ragshree)\b/i

export function mentionsOtherStaff(text: string): boolean {
  return OTHER_STAFF.test(text)
}

export function isPublishableReview(review: SalonReview): boolean {
  const named = review.staffMentioned ?? []
  if (named.some((name) => name.toLowerCase() !== "kalpana")) return false
  return !mentionsOtherStaff(review.text)
}

export const publicReviews: SalonReview[] = salonReviews.filter(isPublishableReview)

export function getReviews(cluster?: ReviewCluster, limit = 3): SalonReview[] {
  const pool = cluster
    ? publicReviews.filter((review) => review.clusters.includes(cluster))
    : publicReviews

  return pool.slice(0, limit)
}

export function formatReviewDate(review: Pick<SalonReview, "date" | "dateLabel">): string | null {
  if (review.dateLabel) return review.dateLabel
  if (!review.date) return null

  return new Date(`${review.date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })
}
