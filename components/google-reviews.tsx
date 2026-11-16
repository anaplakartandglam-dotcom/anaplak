import Link from "next/link"
import { Star } from "lucide-react"
import { getGoogleReviews, pickReviews } from "@/lib/googleReviews"
import { businessInfo } from "@/data/businessInfo"

interface GoogleReviewsProps {
  limit?: number
  keywords?: string[]
  heading?: string
  description?: string
}

export default async function GoogleReviews({
  limit = 3,
  keywords = [],
  heading = "What clients say",
  description,
}: GoogleReviewsProps) {
  const { reviews, rating, total } = await getGoogleReviews()
  const selected = pickReviews(reviews, { limit, keywords })

  return (
    <section className="py-16 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-3">
          <h2 className="text-2xl md:text-3xl font-bold text-white">{heading}</h2>
          <a
            href={businessInfo.maps.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F8C8DC] font-semibold hover:underline"
          >
            Read all reviews on Google
          </a>
        </div>
        <p className="text-gray-400 mb-8">
          {rating.toFixed(1)} from {total} Google reviews
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {selected.map((review, index) => (
            <article key={`${review.author}-${index}`} className="bg-[#0E0E0E] border border-[#1E1E1E] rounded-2xl p-6">
              <div className="flex gap-0.5 text-[#FBBC04] mb-3" aria-label={`${review.rating} out of 5 stars`}>
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">{review.text}</p>
              <p className="text-white font-semibold">{review.author}</p>
              <p className="text-gray-500 text-xs mt-1">
                {review.service ? `${review.service} · ` : ""}
                {review.relativeTime}
              </p>
            </article>
          ))}
        </div>

        <p className="text-gray-500 text-xs mt-6">
          Reviews are shown from the salon&apos;s Google listing. See the{" "}
          <Link href="/salon-in-maduravoyal" className="text-[#F8C8DC] underline">
            Maduravoyal salon page
          </Link>{" "}
          for directions and timings.
        </p>
      </div>
    </section>
  )
}
