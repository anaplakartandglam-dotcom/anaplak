export interface CourseModule {
  title: string
  items: string[]
}

export interface CourseData {
  slug: string
  name: string
  metaTitle: string
  metaDescription: string
  intro: string
  duration: string
  durationIso: string
  level: string
  modules: CourseModule[]
  teaches: string[]
  whatsappMessage: string
}

const common = {
  level: "Beginner to advanced",
  eligibility: "No minimum age or prior experience required",
  modes: "On-site and online. Weekend batches available. Open to men and women.",
  certificate:
    "Anaplak Art And Glam Salon issues a course completion certificate. We do not claim external accreditation or recognition.",
  internship: "An internship is provided as part of the course pathway.",
  trainer: "Kalpana, founder of Anaplak Art And Glam Salon, with 6+ years of experience.",
}

export const coursePages: CourseData[] = [
  {
    slug: "makeup-course-chennai",
    name: "Makeup Course in Chennai",
    metaTitle: "Makeup Course in Chennai | Anaplak Academy",
    metaDescription:
      "15-day beginner to advanced makeup course in Chennai with Kalpana (6+ years). Certificate, internship, weekend and online batches available.",
    intro:
      "A 15-day beginner-to-advanced makeup course at Anaplak Art And Glam Salon, Maduravoyal. Learn skin prep, base, eyes, contour and bridal looks, practise on models, and leave with a certificate and internship.",
    duration: "15 days",
    durationIso: "P15D",
    level: common.level,
    modules: [
      { title: "Hygiene, tools and products", items: ["Sanitising tools and work area", "Brush care and product types", "Building a starter kit"] },
      { title: "Skin prep and colour theory", items: ["Skin types and primer", "Undertones and shade matching", "Prep for long-wear makeup"] },
      { title: "Base, concealer and powder", items: ["Foundation application", "Concealing and colour correction", "Setting for photos and humidity"] },
      { title: "Eyes and brows", items: ["Eyeshadow blending", "Liner, lashes and brows", "Looks for different eye shapes"] },
      { title: "Contour, blush and lips", items: ["Face shaping", "Blush placement", "Lip shapes and finishes"] },
      { title: "Day, party and bridal looks", items: ["Natural and party makeup", "HD and bridal looks", "Working with outfits and jewellery"] },
      { title: "Practice and assessment", items: ["Practice on models", "Timed assessments", "Portfolio photos and feedback"] },
    ],
    teaches: ["Makeup application", "Skin prep", "Bridal makeup", "HD makeup", "Colour matching"],
    whatsappMessage: "Hi, I'd like the makeup course syllabus and fee details at Anaplak Academy.",
  },
  {
    slug: "saree-draping-course-chennai",
    name: "Saree Draping Course in Chennai",
    metaTitle: "Saree Draping Course in Chennai | Anaplak",
    metaDescription:
      "One-day beginner to advanced saree draping course in Chennai with Kalpana (6+ years). Certificate, internship and weekend batches. Get the syllabus.",
    intro:
      "A one-day beginner-to-advanced saree draping course at Anaplak Art And Glam Salon, Maduravoyal. Learn pleating, pinning, classic and party drapes, practise on live models, and leave with a certificate and internship.",
    duration: "1 day",
    durationIso: "P1D",
    level: common.level,
    modules: [
      { title: "Saree types and fabrics", items: ["Cotton, silk, chiffon and net", "How fabric weight changes the drape", "What to check before you start"] },
      { title: "Pleating and pinning", items: ["Measuring and marking", "Pleat sets and alignment", "Pinning without damaging the fabric"] },
      { title: "Classic and bridal drape", items: ["Base drape and pallu", "Pleats and finishing", "Bridal fit and comfort"] },
      { title: "Party and lehenga variations", items: ["Contemporary drapes", "Belt and pleat styles", "Lehenga dupatta setting"] },
      { title: "Practice and assessment", items: ["Timed practice", "Fit checks on models", "Photos and feedback"] },
    ],
    teaches: ["Saree draping", "Saree pre-pleating", "Bridal saree setting", "Lehenga draping"],
    whatsappMessage: "Hi, I'd like the saree draping course syllabus and fee details at Anaplak Academy.",
  },
  {
    slug: "hairstyling-course-chennai",
    name: "Hairstyling Course in Chennai",
    metaTitle: "Hairstyling Course in Chennai | Anaplak Academy",
    metaDescription:
      "60-day beginner to advanced hairstyling course in Chennai with Kalpana (6+ years). Certificate, internship, men's, weekend and online batches.",
    intro:
      "A 60-day beginner-to-advanced hairstyling course at Anaplak Art And Glam Salon, Maduravoyal. Learn blow-dry, curls, braids, updos and bridal styling, practise on models, and leave with a certificate and internship.",
    duration: "60 days",
    durationIso: "P60D",
    level: common.level,
    modules: [
      { title: "Hair basics, tools and hygiene", items: ["Hair types and sectioning", "Tool safety and sanitation", "Client consultation"] },
      { title: "Blow-dry and ironing", items: ["Smooth finishes", "Volume and root lift", "Ironing and heat protection"] },
      { title: "Curls, tongs and waves", items: ["Curl direction and tong sizes", "Soft waves and defined curls", "Long-wear finishing"] },
      { title: "Braids and updos", items: ["Braids and ponytails", "Buns and updos", "Securing and finishing"] },
      { title: "Bridal and occasion styling", items: ["Bridal hairstyles", "Veils and accessories", "Working with outfits and jewellery"] },
      { title: "Extensions and accessories", items: ["Placement and blending", "Accessory setting", "Quick changeovers"] },
      { title: "Practice and assessment", items: ["Model work", "Timed assessments", "Portfolio photos and feedback"] },
    ],
    teaches: ["Hairstyling", "Blow-dry", "Curls and waves", "Bridal hairstyles", "Updos"],
    whatsappMessage: "Hi, I'd like the hairstyling course syllabus and fee details at Anaplak Academy.",
  },
  {
    slug: "nail-art-course-chennai",
    name: "Nail Art Course in Chennai",
    metaTitle: "Nail Art Course in Chennai | Anaplak Academy",
    metaDescription:
      "7-day beginner to advanced nail art course in Chennai with Kalpana (6+ years). Certificate, internship, weekend and online batches available.",
    intro:
      "A 7-day beginner-to-advanced nail art course at Anaplak Art And Glam Salon, Maduravoyal. Learn prep, gel polish, extensions and nail art, practise on models, and leave with a certificate and internship.",
    duration: "7 days",
    durationIso: "P7D",
    level: common.level,
    modules: [
      { title: "Nail anatomy, hygiene and tools", items: ["Nail structure", "Sanitation and tool care", "Product and kit basics"] },
      { title: "Prep, shaping and cuticle care", items: ["Filing and shaping", "Buffing and cuticle work", "Preparing the natural nail"] },
      { title: "Gel polish", items: ["Base, colour and curing", "Long-lasting finish", "Common mistakes"] },
      { title: "Extensions", items: ["Gel and acrylic application", "Shaping and blending", "Strength and structure"] },
      { title: "Nail art techniques", items: ["French, chrome and ombre", "3D art and bridal designs", "Finishing and sealing"] },
      { title: "Removal, refill and aftercare", items: ["Safe removal", "Refills and repairs", "Client aftercare"] },
      { title: "Practice and assessment", items: ["Full sets on models", "Timed assessments", "Photos and feedback"] },
    ],
    teaches: ["Nail art", "Gel polish", "Nail extensions", "Nail aftercare", "Bridal nail art"],
    whatsappMessage: "Hi, I'd like the nail art course syllabus and fee details at Anaplak Academy.",
  },
]

export const courseCommon = common

export function getCourseBySlug(slug: string): CourseData | undefined {
  return coursePages.find((course) => course.slug === slug)
}
