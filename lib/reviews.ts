import { salonReviews, type ReviewCluster, type SalonReview } from "@/data/reviews"

// Staff who must not be named in public review text. Kalpana is the founder and is allowed.
// Reviewer names are not checked: a client may share a name with staff.
const OTHER_STAFF =
  /\b(vignesh|ranjini|rajani|lavanya|pavithra|daniel|danny|divya|ilavarasan|hari|nancy|nikhil|shui|regan|raga\s*shree|ragshree)\b/i

const ANY_SERVICE =
  /\b(haircut|hair cut|trim|pedicure|manicure|saree|draping|hair spa|spa|dandruff|facial|face service|keratin|botox|smoothening|colour|color|highlights|nails?|nail art|gel|acrylic|threading|waxing|beard|shave|makeup|massage|treatment|extension)\b/i

export function mentionsOtherStaff(text: string): boolean {
  return OTHER_STAFF.test(text)
}

export function mentionsAnyService(text: string): boolean {
  return ANY_SERVICE.test(text)
}


export function isPublishableReview(review: SalonReview): boolean {
  const named = review.staffMentioned ?? []
  if (named.some((name) => name.toLowerCase() !== "kalpana")) return false
  return !mentionsOtherStaff(review.text)
}

export const publicReviews: SalonReview[] = salonReviews.filter(isPublishableReview)

// A general review that does not mention any specific service. Used as a fallback
// only when a service page has no review of its own.
export function isGeneralFallback(review: SalonReview): boolean {
  if (!review.clusters.includes("general")) return false
  return !mentionsAnyService(`${review.text} ${review.service ?? ""}`)
}

export function getReviews(cluster?: ReviewCluster, limit = 3): SalonReview[] {
  if (!cluster) return publicReviews.slice(0, limit)

  const exact = publicReviews.filter((review) => review.clusters.includes(cluster))
  if (exact.length > 0) return exact.slice(0, limit)

  return publicReviews.filter(isGeneralFallback).slice(0, limit)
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
