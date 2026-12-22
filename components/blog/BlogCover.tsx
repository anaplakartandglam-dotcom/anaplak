import Image from "next/image"

interface BlogCoverProps {
  src?: string
  alt: string
  sizes: string
  className?: string
  priority?: boolean
}

/** Fills its parent with the post's photo, or a branded panel while the post has none. */
export default function BlogCover({ src, alt, sizes, className = "object-cover", priority = false }: BlogCoverProps) {
  if (src) {
    return <Image src={src} alt={alt} fill sizes={sizes} className={className} priority={priority} />
  }

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#2A2A2A] via-[#1B1B1B] to-[#F8C8DC]/30"
    >
      <div className="relative h-1/3 w-1/2">
        <Image src="/images/brand/anaplak-art-and-glam-logo.webp" alt="" fill sizes="200px" className="object-contain opacity-70" />
      </div>
    </div>
  )
}
