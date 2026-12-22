import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Clock, MapPin, Phone, ReceiptText, Sparkle } from "lucide-react"
import { businessInfo, mapsEmbedSrc, whatsappDeepLink } from "@/data/businessInfo"
import { servicePages } from "@/data/serviceData"
import TrackLink from "@/components/track-link"

const exploreLinks: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Meet Kalpana", href: "/kalpana" },
  { label: "All Services", href: "/services" },
  { label: "Beauty Academy", href: "/academy" },
  { label: "Gallery", href: "/gallery" },
  { label: "Beauty Blog", href: "/blogs" },
  { label: "Contact Us", href: "/contact" },
  { label: "Salon in Maduravoyal", href: "/salon-in-maduravoyal" },
  { label: "Best Salon in Chennai", href: "/best-salon-in-chennai" },
]

const socialLinks = [
  { label: "Follow us on Instagram", href: businessInfo.socials.instagram, icon: "/images/brand/instagram-icon.webp" },
  { label: "Follow us on Facebook", href: businessInfo.socials.facebook, icon: "/images/brand/facebook-icon.webp" },
  { label: "Subscribe to our YouTube channel", href: businessInfo.socials.youtube, icon: "/images/brand/youtube-icon.webp" },
]

const headingClass = "text-[13px] font-semibold uppercase tracking-[0.3em] text-[#F8C8DC]"
const socialClass =
  "flex size-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] transition-colors hover:border-[#F8C8DC]/50 hover:bg-[#F8C8DC]/10"

/** "Hair Spa in Chennai, Maduravoyal" reads as "Hair Spa" in the footer list. */
const shortTitle = (title: string) => title.replace(/ in Chennai.*$/, "")

export default function Footer() {
  return (
    <footer className="relative isolate border-t border-white/10 pt-14 md:pt-20">
      <Image
        src="/images/ui/footer-background.jpg"
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none -z-10 object-cover"
        aria-hidden
      />

      <div className="mx-auto max-w-[1350px] px-6 lg:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* BRAND */}
          <div className="lg:col-span-4 lg:pr-6">
            <Link href="/" aria-label="Anaplak Art And Glam Salon home" className="relative block h-[72px] w-[230px]">
              <Image
                src="/images/brand/anaplak-art-and-glam-logo.webp"
                alt="Anaplak Art And Glam Salon"
                fill
                sizes="230px"
                className="object-contain object-left"
              />
            </Link>
            <p className="mt-6 text-2xl font-semibold text-white">Always be Anaplak</p>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-gray-300">
              Our salon is in MMDA Colony, Maduravoyal, close to Koyambedu, Arumbakkam and Virugambakkam. It&apos;s also
              a short drive from Mogappair, Anna Nagar and Porur.
            </p>
            <TrackLink
              kind="booking_click"
              href={businessInfo.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#53675C] px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#F8C8DC] hover:text-black"
            >
              Book an appointment
              <ArrowUpRight size={17} aria-hidden="true" />
            </TrackLink>
            <div className="mt-7 flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={socialClass}
                >
                  <Image src={social.icon} alt="" width={20} height={20} className="size-5 object-contain" />
                </a>
              ))}
              <TrackLink
                kind="whatsapp_click"
                href={whatsappDeepLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact us on WhatsApp"
                className={socialClass}
              >
                <Image src="/images/brand/whatsapp-icon.webp" alt="" width={20} height={20} className="size-5 object-contain" />
              </TrackLink>
            </div>
          </div>

          {/* EXPLORE */}
          <nav aria-label="Footer" className="lg:col-span-3">
            <p className={headingClass}>Explore</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 md:grid-cols-1">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-2 text-[15px] leading-snug text-white/85 transition-colors hover:text-[#F8C8DC] md:py-1.5"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* VISIT US */}
          <div className="md:col-span-2 lg:col-span-5">
            <p className={headingClass}>Visit Us</p>
            <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-[#141414]">
              <iframe
                src={mapsEmbedSrc()}
                title="Map showing Anaplak Art And Glam Salon in Maduravoyal, Chennai"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="block h-[230px] w-full border-0 md:h-[250px]"
              />
              <div className="grid gap-6 p-5 sm:grid-cols-[1.35fr_1fr] md:p-6">
                <div className="flex gap-3">
                  <MapPin size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-[#F8C8DC]" />
                  <div>
                    <address className="text-[15px] not-italic leading-relaxed text-gray-300">
                      {businessInfo.address.displayLines.join(" ")}
                    </address>
                    <TrackLink
                      kind="map_click"
                      href={businessInfo.maps.searchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 py-1.5 text-[15px] font-semibold text-[#F8C8DC] transition-colors hover:text-white"
                    >
                      Get directions
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </TrackLink>
                  </div>
                </div>
                <div className="space-y-4 text-[15px] text-gray-300">
                  <div className="flex gap-3">
                    <Phone size={18} aria-hidden="true" className="mt-1.5 shrink-0 text-[#F8C8DC]" />
                    <div>
                      <TrackLink kind="phone_click" href={businessInfo.phone.primaryHref} className="block py-1 transition-colors hover:text-white">
                        {businessInfo.phone.primaryDisplay}
                      </TrackLink>
                      <TrackLink kind="phone_click" href={businessInfo.phone.secondaryHref} className="block py-1 transition-colors hover:text-white">
                        {businessInfo.phone.secondaryDisplay}
                      </TrackLink>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Clock size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-[#F8C8DC]" />
                    <p>
                      Open every day
                      <span className="block">10:00 AM to 9:00 PM</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SERVICE LINKS */}
        <div className="mt-14 border-t border-white/10 pt-10">
          <p className={headingClass}>Our Services</p>
          <ul className="mt-5 flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.06em] text-white/85 md:gap-2.5 md:text-[13px] md:tracking-[0.12em]">
            {servicePages
              .filter((service) => !service.isSubpage)
              .map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2.5 transition-colors hover:border-[#F8C8DC]/40 md:px-4 hover:bg-[#F8C8DC]/10 hover:text-white"
                  >
                    <Sparkle size={13} aria-hidden="true" className="shrink-0 fill-current text-[#F8C8DC]/80 transition-colors group-hover:text-[#F8C8DC]" />
                    <span>{shortTitle(service.title)}</span>
                  </Link>
                </li>
              ))}
            <li>
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-full border border-[#F8C8DC]/40 bg-[#F8C8DC]/10 px-3 py-2.5 text-[#F8C8DC] md:px-4 transition-colors hover:bg-[#F8C8DC] hover:text-black"
              >
                <ReceiptText size={14} aria-hidden="true" className="shrink-0" />
                <span>Full Pricing Menu</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* COPYRIGHT: extra bottom space on phones keeps it clear of the WhatsApp button */}
      <div className="mt-12 border-t border-white/10 px-6 pb-24 pt-6 md:pb-8">
        <p className="text-center text-[13px] text-gray-400 md:text-[14px]">
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Anaplak Art And Glam Salon. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
