export interface CourseModule {
  title: string
  items: string[]
}

export interface CourseFaq {
  q: string
  a: string
}

export interface CourseLink {
  label: string
  href: string
}

export interface CourseFact {
  label: string
  value: string
}

/** A titled step or technique, shown as a numbered card. */
export interface CourseStep {
  title: string
  text: string
}

export interface CourseTimelineStep {
  label: string
  days: string
  weight: number
  note: string
}

export interface CourseImage {
  src: string
  alt: string
  width: number
  height: number
  /** Short on-image caption for gallery photos: what the picture shows. */
  caption?: { title: string; text: string }
}

export interface CourseData {
  slug: string
  name: string
  h1Title: string
  h1Accent: string
  metaTitle: string
  metaDescription: string
  intro: string
  duration: string
  durationIso: string
  level: string
  teaches: string[]
  facts: CourseFact[]
  heroImage: CourseImage
  ogImage: CourseImage
  overview?: { title: string; body: string; bullets?: string[]; steps?: CourseStep[]; image?: CourseImage }
  timeline?: CourseTimelineStep[]
  callout?: { title: string; body: string; steps?: CourseStep[]; image?: CourseImage }
  modulesTitle?: string
  modulesIntro?: string
  modulesImage?: CourseImage
  modules: CourseModule[]
  /** True when modules are taught in order, so they get step numbers. */
  modulesSequential?: boolean
  complimentary?: { title: string; note?: string; items: string[]; image?: CourseImage }
  practice?: { title: string; paragraphs: string[]; images?: CourseImage[] }
  included?: { title: string; items: string[]; image?: CourseImage }
  gallery?: { title: string; note?: string; images: CourseImage[] }
  audience: { title: string; for: string[]; notFor?: string }
  feesTitle: string
  feesNote: string
  certificate: string
  credentialAwarded: string
  faqs: CourseFaq[]
  related: CourseLink[]
  finalCta: { heading: string; body: string }
  whatsappMessage: string
}

const common = {
  eligibility: "No minimum age or prior experience required",
  modes: "Offline classes at the salon in Maduravoyal. Batch dates and class timings are shared by the team on request.",
  internship: "An internship is available. Ask the team for details.",
  trainer: "Kalpana, founder of Anaplak Art And Glam Salon, with 6+ years of experience.",
}

/* Confirmed by the founder on 2026-12-04. Shown on every course page. */
const classFaqs: CourseFaq[] = [
  {
    q: "Are the classes online or offline?",
    a: "Offline only. All classes are held at the salon in Maduravoyal, Chennai.",
  },
  {
    q: "Is an internship available?",
    a: "Yes. An internship is available. Ask the team for details.",
  },
  {
    q: "When is the next batch, and what are the class timings?",
    a: "The team shares batch dates and class timings. Message us on WhatsApp or call +91 98400 88867.",
  },
]

export const coursePages: CourseData[] = [
  {
    slug: "makeup-course-chennai",
    name: "Bridal Makeup and Hairstyling Masterclass in Chennai",
    h1Title: "Makeup Course in Chennai:",
    h1Accent: "Bridal Makeup and Hairstyling Masterclass",
    metaTitle: "Makeup Course in Chennai: 16-Day Bridal Masterclass",
    metaDescription:
      "16-day bridal makeup and hairstyling masterclass in Chennai. Saree draping, practice days, a portfolio shoot and an Anaplak certificate.",
    intro:
      "A 16-day bridal makeup and hairstyling masterclass at Anaplak Art And Glam Salon, Maduravoyal. You learn four makeup looks, four hairstyles and three saree drapes. Then you practise for four to five days. On the last day you shoot your own portfolio. Training products are provided.",
    duration: "16 days",
    durationIso: "P16D",
    level: "Beginner friendly",
    teaches: [
      "Bridal makeup",
      "Professional makeup looks",
      "Bridal hairstyling",
      "Saree draping",
      "Portfolio shoot",
    ],
    heroImage: {
      src: "/images/academy/makeup-course/makeup-course-chennai-hero.webp",
      alt: "Makeup trainer guiding a student applying bridal makeup in a Chennai salon",
      width: 1600,
      height: 900,
    },
    ogImage: {
      src: "/images/academy/makeup-course/makeup-course-chennai-og.webp",
      alt: "Bridal makeup course at Anaplak Academy, Chennai",
      width: 1200,
      height: 630,
    },
    facts: [
      { label: "Duration", value: "16 days" },
      { label: "Level", value: "Beginner friendly" },
      { label: "Products", value: "Training products provided" },
      { label: "Finish", value: "Portfolio shoot on the last day" },
      { label: "Certificate", value: "Anaplak course certificate" },
    ],
    overview: {
      title: "What the 16 days cover",
      body: "The course has four parts. Six days of core training. Three complimentary class days. Four to five days of supervised practice. One portfolio shoot day to finish.",
    },
    timeline: [
      { label: "Core training", days: "6 days", weight: 6, note: "Four makeup looks, four hairstyles and three saree drapes." },
      { label: "Complimentary classes", days: "3 days", weight: 3, note: "Flower making, mehndi and basic nail art. Plus a groom makeover demo." },
      { label: "Practice", days: "4 to 5 days", weight: 4.5, note: "Your own looks, with guidance, to build speed and finish." },
      { label: "Portfolio shoot", days: "1 day", weight: 1, note: "Day 16. Full looks, photographed for your portfolio." },
    ],
    modulesImage: {
      src: "/images/academy/makeup-course/makeup-course-bridal-hairstyling.webp",
      alt: "Student pinning a South Indian bridal hairstyle on a model",
      width: 1200,
      height: 800,
    },
    modulesTitle: "Main curriculum: 6 days",
    modulesIntro:
      "The core training is split across makeup, hairstyling and saree draping. Each look is demonstrated first, then you practise it yourself.",
    modules: [
      {
        title: "Professional makeup",
        items: [
          "Four different professional makeup looks",
          "Bridal makeup techniques, step by step",
          "Hands-on practice for every look",
        ],
      },
      {
        title: "Hairstyling",
        items: [
          "Four professional hairstyles",
          "Front and back hairstyle variations",
          "Live demonstrations, then hands-on sessions",
        ],
      },
      {
        title: "Saree draping",
        items: ["Three saree draping styles", "Hands-on draping practice"],
      },
    ],
    complimentary: {
      title: "Complimentary classes",
      note: "These are included at no extra cost.",
      items: [
        "Flower making, 1 day: techniques and hands-on practice",
        "Mehndi, 1 day: basic techniques and traditional designs",
        "Basic nail art, 1 day: nail basics and simple designs",
        "Groom makeover: a look-and-learn demonstration",
      ],
      image: {
        src: "/images/academy/makeup-course/makeup-course-complimentary-classes.webp",
        alt: "Fresh flower strands, mehndi cones and nail tools laid out on a training table",
        width: 1200,
        height: 800,
      },
    },
    practice: {
      title: "Practice days and portfolio shoot",
      paragraphs: [
        "Four to five days are set aside for practice. You work on your own, with guidance. The aim is speed, cleaner finishing and confidence.",
        "On day 16 you create full looks for a portfolio shoot. You keep the photos to show future clients.",
      ],
      images: [
        {
          src: "/images/academy/makeup-course/makeup-course-portfolio-shoot.webp",
          alt: "Model in finished bridal makeup posing for a portfolio photo",
          width: 1200,
          height: 800,
        },
      ],
    },
    included: {
      title: "What's included",
      items: [
        "All training products for the course",
        "Practical, hands-on sessions",
        "Demonstrations and one-to-one guidance",
        "Course completion certificate from Anaplak Art And Glam Salon",
      ],
      image: {
        src: "/images/academy/makeup-course/makeup-course-styling-tools.webp",
        alt: "Hairstyling and makeup tools arranged on a salon counter",
        width: 1200,
        height: 800,
      },
    },
    gallery: {
      title: "Inside the hairstyling module",
      note: "Bridal hair is taught alongside makeup, with practice on models.",
      images: [
        {
          src: "/images/academy/makeup-course/makeup-course-hairstyling-practice.webp",
          alt: "Jasmine bun hairstyling practice on a model",
          width: 1200,
          height: 800,
          caption: { title: "Jasmine bun", text: "The trainer guides a student as she pins fresh jasmine into a bridal bun." },
        },
        {
          src: "/images/academy/makeup-course/makeup-course-bridal-hairstyle.webp",
          alt: "Elegant half-up bridal hairstyle with a gold accessory",
          width: 1200,
          height: 800,
          caption: { title: "Half-up bridal style", text: "Soft curls finished with a gold hair accessory." },
        },
        {
          src: "/images/academy/makeup-course/makeup-course-salon-training.webp",
          alt: "Hairstyling lesson in a warm Chennai salon",
          width: 1200,
          height: 800,
          caption: { title: "Curling technique", text: "The trainer corrects how a student holds the curling tong on a model." },
        },
      ],
    },
    audience: {
      title: "Who this course suits",
      for: [
        "Beginners with no makeup training",
        "Self-taught artists who want a bridal structure",
        "Anyone planning to take bridal bookings",
      ],
      notFor:
        "If you only want to do your own everyday makeup, this bridal masterclass is not the right fit.",
    },
    feesTitle: "Fees and booking",
    feesNote:
      "The fee and payment options are shared on WhatsApp or over a call. Seats are limited per batch. Call +91 98400 88867 to register.",
    certificate:
      "Anaplak Art And Glam Salon issues a course completion certificate. We do not claim external accreditation.",
    credentialAwarded: "Course completion certificate from Anaplak Art And Glam Salon",
    faqs: [
      {
        q: "How long is the makeup course?",
        a: "Sixteen days. That includes six core training days, three complimentary classes, four to five practice days and a portfolio shoot day.",
      },
      {
        q: "Do I need any experience?",
        a: "No. The course starts from the basics and builds to bridal looks.",
      },
      {
        q: "Do I need to buy a makeup kit?",
        a: "No. All products needed during training are provided.",
      },
      {
        q: "Is hairstyling part of the course?",
        a: "Yes. You learn four hairstyles with front and back variations.",
      },
      {
        q: "Will I learn saree draping?",
        a: "Yes. Three draping styles are taught, with hands-on practice.",
      },
      {
        q: "What are the free classes?",
        a: "Flower making, mehndi and basic nail art, one day each. Groom makeover is a demonstration.",
      },
      {
        q: "What happens on the last day?",
        a: "A portfolio shoot. You do full looks and keep the photos for client presentations.",
      },
      {
        q: "Do I get a certificate?",
        a: "Yes. Anaplak Art And Glam Salon issues a course completion certificate. We do not claim external accreditation.",
      },
      ...classFaqs,
      {
        q: "What is the fee?",
        a: "The fee and payment options are shared on request. Call +91 98400 88867 or message us on WhatsApp.",
      },
    ],
    related: [
      { label: "All academy courses", href: "/academy" },
      { label: "Hair styling service", href: "/services/hair-styling-chennai" },
      { label: "Saree draping course", href: "/academy/saree-draping-course-chennai" },
      { label: "Nail art course", href: "/academy/nail-art-course-chennai" },
      { label: "Bridal makeup service", href: "/services/bridal-makeup-chennai" },
      { label: "South Indian bridal makeup guide", href: "/blogs/south-indian-bridal-makeup-guide" },
      { label: "Bridal makeup trial guide", href: "/blogs/bridal-makeup-trial-guide" },
      { label: "HD vs airbrush bridal makeup", href: "/blogs/hd-vs-airbrush-bridal-makeup" },
    ],
    finalCta: {
      heading: "Ask for the next batch date",
      body: "Send us a message and we'll share the syllabus, fee and start date.",
    },
    whatsappMessage: "Hi, I'd like the bridal makeup and hairstyling masterclass syllabus and fee details at Anaplak Academy.",
  },
  {
    slug: "nail-art-course-chennai",
    name: "Nail Art and Nail Extension Course in Chennai",
    h1Title: "Nail Art and Nail Extension Course in",
    h1Accent: "Chennai",
    metaTitle: "Nail Art Course in Chennai: 5-Day Gel and Extension Class",
    metaDescription:
      "5-day nail art and nail extension course in Chennai. Gel polish, chrome, 3D art, gel and acrylic extensions, refills and business basics.",
    intro:
      "A 5-day nail art and nail extension course at Anaplak Art And Glam Salon, Maduravoyal. You learn nail prep, gel polish and advanced nail art. You also learn five types of extensions, refills and removal. The last module covers pricing and handling clients.",
    duration: "5 days",
    durationIso: "P5D",
    level: "Beginner friendly",
    teaches: [
      "Nail art",
      "Gel polish",
      "Nail extensions",
      "Acrylic extensions",
      "Nail refill and removal",
      "Bridal nail art",
    ],
    heroImage: {
      src: "/images/academy/nail-art-course/nail-art-course-chennai-hero.webp",
      alt: "Student applying gel polish under a trainer's guidance at a Chennai nail station",
      width: 1600,
      height: 900,
    },
    ogImage: {
      src: "/images/academy/nail-art-course/nail-art-course-chennai-og.webp",
      alt: "Nail art course at Anaplak Academy, Chennai",
      width: 1200,
      height: 630,
    },
    facts: [
      { label: "Duration", value: "5 days" },
      { label: "Level", value: "Beginner friendly" },
      { label: "Extensions", value: "Five extension types" },
      { label: "Business", value: "Pricing and client guidance" },
      { label: "Certificate", value: "Anaplak course certificate" },
    ],
    modulesTitle: "Course curriculum",
    modulesIntro:
      "The five days move from nail basics to advanced art and extensions. Each module ends with hands-on practice.",
    modulesSequential: true,
    modules: [
      {
        title: "Nail fundamentals",
        items: [
          "The nail industry and a short history of nail art",
          "Nail anatomy, theory and hygiene",
          "Nail care and preparation",
        ],
      },
      {
        title: "Basic nail art and preparation",
        items: [
          "Professional nail prep",
          "Gel polish application",
          "French, ombre and marble nail art",
          "Hands-on practice",
        ],
      },
      {
        title: "Advanced nail art",
        items: [
          "Chrome and cat-eye nails",
          "Glitter designs and foil art",
          "3D and 5D nail art",
          "Stone placement",
          "Customised bridal nail art",
          "Advanced practice session",
        ],
      },
      {
        title: "Nail extensions",
        items: [
          "Builder gel extensions",
          "Acrylic extensions",
          "Soft gel extensions",
          "Temporary extensions",
          "Press-on nails",
        ],
      },
      {
        title: "Nail maintenance",
        items: ["Refill techniques", "Safe extension removal", "Aftercare advice for clients"],
      },
      {
        title: "Business guidance and certificate",
        items: [
          "Tips for starting a nail business",
          "Client handling and consultation",
          "Pricing your services",
          "Course completion certificate",
        ],
      },
    ],
    gallery: {
      title: "Designs and extensions you practise",
      note: "From chrome and cat-eye art to builder gel shaping.",
      images: [
        {
          src: "/images/academy/nail-art-course/nail-art-course-advanced-designs.webp",
          alt: "Chrome, cat-eye and 3D nail designs on practice tips",
          width: 1200,
          height: 800,
          caption: { title: "Advanced nail art", text: "Chrome, cat-eye, glitter, marble and floral designs on practice tips." },
        },
        {
          src: "/images/academy/nail-art-course/nail-art-course-extensions.webp",
          alt: "Student shaping a builder gel extension",
          width: 1200,
          height: 800,
          caption: { title: "Shaping an extension", text: "A student files a nail extension, with nail forms ready on the table." },
        },
      ],
    },
    audience: {
      title: "Who this course suits",
      for: [
        "Beginners with no nail training",
        "Home-based artists who want to add extensions",
        "Anyone planning to start a nail business",
      ],
    },
    feesTitle: "Fees and advance booking",
    feesNote:
      "Seats are confirmed with an advance payment. After paying, share the payment screenshot on WhatsApp. We'll confirm your seat. The fee and advance amount are shared on request.",
    certificate:
      "Anaplak Art And Glam Salon issues a course completion certificate. We do not claim external accreditation.",
    credentialAwarded: "Course completion certificate from Anaplak Art And Glam Salon",
    faqs: [
      {
        q: "How long is the nail art course?",
        a: "Five days. Day one starts with nail anatomy and hygiene.",
      },
      { q: "Do I need experience?", a: "No. The course starts from the basics." },
      {
        q: "Which extensions will I learn?",
        a: "Builder gel, acrylic, soft gel, temporary extensions and press-on nails.",
      },
      {
        q: "Is bridal nail art covered?",
        a: "Yes. Customised bridal nail art is part of the advanced module.",
      },
      {
        q: "Will I learn refills and removal?",
        a: "Yes. Refills, safe removal and aftercare are a full module.",
      },
      {
        q: "Does the course help me start a business?",
        a: "It covers business tips, client consultation and pricing your services. It does not promise income or bookings.",
      },
      {
        q: "How do I book a seat?",
        a: "Pay the advance, then send the screenshot on WhatsApp to confirm.",
      },
      {
        q: "Do I get a certificate?",
        a: "Yes. Anaplak Art And Glam Salon issues a course completion certificate.",
      },
      ...classFaqs,
      {
        q: "What is the fee?",
        a: "Shared on request. Call +91 98400 88867 or message us on WhatsApp.",
      },
    ],
    related: [
      { label: "All academy courses", href: "/academy" },
      { label: "Makeup masterclass", href: "/academy/makeup-course-chennai" },
      { label: "Nail art and extension service", href: "/services/nail-art-extension-chennai" },
      { label: "Manicure and pedicure service", href: "/services/manicure-pedicure-chennai" },
    ],
    finalCta: {
      heading: "Ask about the next nail art batch",
      body: "Send us a message and we'll share the syllabus, fee and advance booking details.",
    },
    whatsappMessage: "Hi, I'd like the nail art course syllabus and fee details at Anaplak Academy.",
  },
  {
    slug: "saree-draping-course-chennai",
    name: "Saree Draping Course in Chennai",
    h1Title: "Saree Draping Course in",
    h1Accent: "Chennai",
    metaTitle: "Saree Draping Course in Chennai: One-Day Masterclass",
    metaDescription:
      "One-day saree draping masterclass in Chennai. Pre-pleating, on-the-spot draping, fluffy and hanging pleats, box folding and a certificate.",
    intro:
      "A one-day saree draping masterclass at Anaplak Art And Glam Salon, Maduravoyal. You learn pre-pleating, on-the-spot draping, fluffy and hanging pleats, and box folding. Each technique is shown first, then you practise it yourself. You leave with a certificate of participation.",
    duration: "1 day",
    durationIso: "P1D",
    level: "Beginner friendly",
    teaches: [
      "Saree draping",
      "Saree pre-pleating",
      "Box folding",
      "Fluffy pleats",
      "Hanging pleats",
    ],
    heroImage: {
      src: "/images/academy/saree-draping-course/saree-draping-course-chennai-hero.webp",
      alt: "Trainer adjusting saree pleats on a model during a draping class",
      width: 1600,
      height: 900,
    },
    ogImage: {
      src: "/images/academy/saree-draping-course/saree-draping-course-chennai-og.webp",
      alt: "Saree draping course at Anaplak Academy, Chennai",
      width: 1200,
      height: 630,
    },
    facts: [
      { label: "Duration", value: "1 day" },
      { label: "Level", value: "Beginner friendly" },
      { label: "Format", value: "Demo plus hands-on practice" },
      { label: "Certificate", value: "Certificate of participation" },
      { label: "Classes", value: "Offline, at the Maduravoyal salon" },
    ],
    overview: {
      title: "What you will learn",
      body: "The day covers the techniques used for bridal and event draping, starting with pre-pleating and finishing with box folding.",
      steps: [
        { title: "Pre-pleating", text: "Set and fold the pleats before the saree is worn, so draping on the day is faster." },
        { title: "On-the-spot draping", text: "Drape the saree directly on the person, from start to finish." },
        { title: "Fluffy pleats", text: "Soft, airy pleats with more volume." },
        { title: "Hanging pleats", text: "Pleats set to fall straight and even." },
        { title: "Box folding", text: "Fold a pre-pleated saree so the pleats hold until it is worn." },
        { title: "Professional draping tips", text: "Finishing tips the trainer uses on bridal and event drapes." },
      ],
      image: {
        src: "/images/academy/saree-draping-course/saree-draping-course-pre-pleating.webp",
        alt: "Hands setting even pleats on a silk saree laid flat",
        width: 1200,
        height: 800,
      },
    },
    callout: {
      title: "How the day runs",
      body: "Each technique is demonstrated first. Then you drape it yourself, with corrections as you go. By the end of the day you have practised every style on the list.",
      steps: [
        { title: "Watch the demo", text: "The trainer shows each technique first." },
        { title: "Drape it yourself", text: "You practise the same drape, with corrections as you go." },
        { title: "Practise every style", text: "By the end of the day you have tried every style on the list." },
      ],
      image: {
        src: "/images/academy/saree-draping-course/saree-draping-course-box-folding.webp",
        alt: "Pre-pleated saree folded in a box with pleats held in place",
        width: 1200,
        height: 800,
      },
    },
    modules: [],
    audience: {
      title: "Who this course suits",
      for: [
        "Makeup artists who want to add draping to bridal bookings",
        "Boutique and saree shop staff who pre-pleat for customers",
        "Anyone who wants to drape sarees neatly for family events",
      ],
    },
    feesTitle: "Fees and booking",
    feesNote:
      "The fee and payment options are shared on request. Call +91 98400 88867 or message us on WhatsApp.",
    certificate:
      "Anaplak Art And Glam Salon issues a certificate of participation. We do not claim external accreditation.",
    credentialAwarded: "Certificate of participation from Anaplak Art And Glam Salon",
    faqs: [
      { q: "How long is the saree draping course?", a: "One day." },
      {
        q: "What is pre-pleating?",
        a: "Setting and folding the pleats before the saree is worn. It makes draping on the day much faster.",
      },
      {
        q: "What is box folding?",
        a: "A way of folding a pre-pleated saree so the pleats hold until it is worn.",
      },
      {
        q: "Will I practise or only watch?",
        a: "Both. Each technique is demonstrated, then practised hands-on.",
      },
      { q: "Do I need any experience?", a: "No." },
      {
        q: "Do I get a certificate?",
        a: "Yes. A certificate of participation from Anaplak Art And Glam Salon.",
      },
      {
        q: "Is saree draping also taught in the makeup course?",
        a: "Yes. The 16-day makeup masterclass includes three draping styles.",
      },
      ...classFaqs,
      {
        q: "What is the fee?",
        a: "Shared on request. Call +91 98400 88867 or message us on WhatsApp.",
      },
    ],
    related: [
      { label: "All academy courses", href: "/academy" },
      { label: "Makeup masterclass", href: "/academy/makeup-course-chennai" },
      { label: "Bridal makeup service", href: "/services/bridal-makeup-chennai" },
      { label: "South Indian bridal makeup guide", href: "/blogs/south-indian-bridal-makeup-guide" },
    ],
    finalCta: {
      heading: "Reserve a seat in the next class",
      body: "Send us a message and we'll share the date, fee and what to bring.",
    },
    whatsappMessage: "Hi, I'd like the saree draping course syllabus and fee details at Anaplak Academy.",
  },
]

export const courseCommon = common

export function getCourseBySlug(slug: string): CourseData | undefined {
  return coursePages.find((course) => course.slug === slug)
}
