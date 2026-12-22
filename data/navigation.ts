/**
 * Navbar dropdown content. Kept small and free of page copy so the header
 * (a client component on every page) stays light. Every href must match a
 * page in app/ (hash links must also match an id on that page);
 * scripts/check-nav.mjs fails the check if one does not.
 */

export interface NavLink {
  label: string
  href: string
  hint?: string
}

export interface NavGroup {
  title: string
  description: string
  icon: "makeup" | "scissors" | "drop" | "hand"
  links: NavLink[]
}

export const SERVICE_GROUPS: NavGroup[] = [
  {
    title: "Makeup & Bridal",
    description: "Weddings, functions and shoots",
    icon: "makeup",
    links: [
      { label: "Bridal Makeup", href: "/services/bridal-makeup-chennai" },
      { label: "Engagement Makeup", href: "/services/engagement-makeup-chennai" },
      { label: "Party Makeup", href: "/services/party-makeup-chennai" },
      { label: "Fashion & Editorial Makeup", href: "/services/fashion-editorial-makeup-chennai" },
    ],
  },
  {
    title: "Haircuts & Colour",
    description: "Cuts, styling and colour",
    icon: "scissors",
    links: [
      { label: "Hair Styling", href: "/services/hair-styling-chennai" },
      { label: "Women's Haircut", href: "/services/hair-styling-chennai/womens-haircut" },
      { label: "Men's Haircut & Beard", href: "/services/hair-styling-chennai/mens-haircut" },
      { label: "Hair Colouring", href: "/services/hair-coloring-chennai" },
      { label: "Hair Highlights", href: "/services/hair-coloring-chennai/hair-highlights" },
    ],
  },
  {
    title: "Hair Treatments",
    description: "Smoothing, repair and texture",
    icon: "drop",
    links: [
      { label: "Keratin Treatment", href: "/services/hair-treatment-chennai/keratin-treatment" },
      { label: "Hair Perming", href: "/services/hair-treatment-chennai/hair-perming" },
      { label: "Hair Spa", href: "/services/hair-spa-chennai" },
      { label: "Hair Botox", href: "/services/hair-botox-treatment-chennai" },
      { label: "Hair Extensions", href: "/services/hair-extension-chennai" },
    ],
  },
  {
    title: "Skin & Nails",
    description: "Facials, hands, feet and brows",
    icon: "hand",
    links: [
      { label: "Facial Treatments", href: "/services/facial-treatments-chennai" },
      { label: "Anti-Aging Treatments", href: "/services/anti-aging-treatments-chennai" },
      { label: "Manicure & Pedicure", href: "/services/manicure-pedicure-chennai" },
      { label: "Nail Art & Extensions", href: "/services/nail-art-extension-chennai" },
      { label: "Threading & Waxing", href: "/services/threading-waxing-chennai" },
    ],
  },
]

export interface NavCourse {
  label: string
  href: string
  duration: string
  hint: string
}

export const ACADEMY_COURSES: NavCourse[] = [
  {
    label: "Bridal Makeup & Hairstyling Masterclass",
    href: "/academy/makeup-course-chennai",
    duration: "16 days",
    hint: "Four looks, four hairstyles, three drapes and a portfolio shoot",
  },
  {
    label: "Nail Art & Nail Extension Course",
    href: "/academy/nail-art-course-chennai",
    duration: "5 days",
    hint: "Gel polish, nail art, five extension types, refills and removal",
  },
  {
    label: "Saree Draping Course",
    href: "/academy/saree-draping-course-chennai",
    duration: "1 day",
    hint: "Pre-pleating, on-the-spot draping, pleats and box folding",
  },
]

/** Shape served by /api/recent-blogs and shown in the Blogs dropdown. */
export interface NavBlog {
  title: string
  href: string
  image?: string
  category: string
  date: string
  readTime: string
}

/** Jump links into the price menu. Each hash matches an id on app/menu/page.tsx (prices live in data/menuData.ts). */
export const MENU_SECTIONS: NavLink[] = [
  { label: "Hair Styling", href: "/menu#hair-styling" },
  { label: "Hair Colour", href: "/menu#hair-colour" },
  { label: "Texture & Treatments", href: "/menu#hair-treatments" },
  { label: "Blow Dry", href: "/menu#blow-dry" },
  { label: "Salon Packages", href: "/menu#packages" },
  { label: "Manicure & Pedicure", href: "/menu#manicure-pedicure" },
  { label: "Nail Extensions & Art", href: "/menu#nails" },
  { label: "Threading", href: "/menu#threading" },
  { label: "Waxing", href: "/menu#waxing" },
  { label: "Facials & Detan", href: "/menu#facials" },
  { label: "Bridal Makeup", href: "/menu#bridal-makeup" },
]
