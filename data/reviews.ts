export type ReviewCluster =
  | "bridal"
  | "engagement"
  | "party"
  | "saree"
  | "haircut"
  | "hair-treatment"
  | "hair-spa"
  | "hair-perming"
  | "keratin"
  | "botox"
  | "hair-colour"
  | "blow-dry"
  | "extensions"
  | "facials"
  | "anti-aging"
  | "detan"
  | "nails"
  | "nail-art"
  | "manicure"
  | "massage"
  | "threading"
  | "grooming"
  | "kids"
  | "general"

export interface SalonReview {
  author: string
  rating: number
  text: string
  service?: string
  date?: string
  dateLabel?: string
  clusters: ReviewCluster[]
  staffMentioned?: string[]
}

// Filtered reviews supplied by the client. Do not edit the wording or names.
// Every review here mentions only Kalpana, or no staff member at all.
export const salonReviews: SalonReview[] = [
  {
    author: "Anisha Kamal",
    rating: 5,
    date: "2026-06-13",
    service: "Bridal / Occasion Makeup",
    clusters: ["bridal", "engagement", "party"],
    text: "I absolutely loved all three looks she created for me! Each look was exactly what I had envisioned and suited every occasion perfectly. She paid attention to every detail and made sure I felt confident and beautiful throughout. Thank you for bringing my ideas to life so flawlessly. Highly recommended!",
  },
  {
    author: "Aravindhan V",
    rating: 5,
    service: "Haircut & Styling",
    clusters: ["haircut"],
    text: "Stylist Kalpana did an excellent job with my haircut. She understood exactly what I wanted and delivered it perfectly. Very professional and friendly service.",
  },
  {
    author: "Sam Sam",
    rating: 5,
    service: "Saree Draping, Manicure & Pedicure",
    clusters: ["bridal", "saree", "manicure"],
    text: "I came here to do my Saree Pre Pleating and Saree Draping, it was a wonderful experience. I also had a Signature pedicure and got classic manicure free! Thanks Anaplak and thank you Kalpana. Calm salon, well behaved staff and ambience was great. I will surely suggest for Premium Salon Services.",
  },
  {
    author: "MANESH D",
    rating: 5,
    date: "2026-05-23",
    service: "Hair Spa & Dandruff Treatment",
    clusters: ["hair-spa", "hair-treatment"],
    text: "Today I visited this salon and had a really great experience. The ambiance was very relaxing and premium, and the service was excellent from start to finish. I also took a dandruff treatment, and I'm fully satisfied with the results and the way they handled everything professionally. The staff were friendly, caring, and made me feel comfortable throughout the session. Highly recommended for anyone looking for quality hair care and a great salon experience.",
  },
  {
    author: "Aneef vlogs",
    rating: 5,
    date: "2026-08-17",
    service: "Haircut & Dandruff Treatment",
    clusters: ["haircut", "hair-treatment", "hair-spa"],
    text: "I recently visited Anaplak Art and Glam Salon for a haircut and a dandruff treatment, and I am beyond impressed with the results! The haircut is wonderful, and the dandruff treatment has worked wonders for my scalp. What made the experience even better is that they have ample car parking space, which is such a huge convenience. Above all, the staff is exceptionally friendly, professional, and welcoming. If you are looking for top-notch hair care and a great salon experience, I highly recommend checking out Anaplak Art and Glam Salon!",
  },
  {
    author: "Santhosh Anto",
    rating: 5,
    date: "2025-12-09",
    service: "Haircut, Pedicure & Massage",
    clusters: ["haircut", "manicure", "massage", "general"],
    text: "One of the best Salon in Maduravoyal. Wonderful Experience I had my pedicure done here! Very Friendly People out there. Had a great Care and the Massage Chair was amazing during pedicure session. Highly recommended for Haircut and Styling. Awesome Work Anaplak Keep it up.",
  },
  {
    author: "Surya Prakash",
    rating: 5,
    service: "Hair Treatment",
    clusters: ["hair-treatment"],
    text: "We visited Anaplak Saloon today and had a truly wonderful experience. The place itself is beautiful. My treatment transformed my hair completely. The staff are welcoming and attentive.",
  },
  {
    author: "Raghul",
    rating: 5,
    service: "Facial Treatment",
    clusters: ["facials"],
    text: "The face service was relaxing and left my skin feeling fresh and glowing. Clean place, great customer care and excellent results.",
  },
  {
    author: "Satish Kumar",
    rating: 5,
    service: "Kids / Family Haircut",
    clusters: ["kids", "haircut"],
    text: "We had a wonderful experience at this salon today! From the moment we walked in, the hospitality was top-notch and the ambience was so relaxing and stylish. The haircuts turned out perfectly for my daughters.",
  },
  {
    author: "Lokesh R",
    rating: 5,
    service: "Haircut",
    clusters: ["haircut"],
    text: "Just got an amazing haircut at Anaplak Art And Glam Salon and I'm loving it! The stylist was super skilled and listened to exactly what I wanted. The vibe was chill, and I felt totally at ease.",
  },
  {
    author: "Elavarasan",
    rating: 5,
    dateLabel: "Feb 2026",
    service: "General Salon Experience",
    clusters: ["general"],
    text: "Relaxing ambience. Luxurious vibe. This salon is a total hidden gem. From the moment I walked in, the atmosphere was so calming and professional.",
  },
  {
    author: "Mathew",
    rating: 5,
    dateLabel: "Feb 2026",
    service: "General Salon Experience",
    clusters: ["general"],
    text: "Experienced staff. Left feeling rejuvenated. Salon services are the best and Anaplak Art and Glam Salon is the best in Maduravoyal, great ambience and cosy feel and lite on pocket.",
  },
  {
    author: "Kelvin",
    rating: 5,
    dateLabel: "Feb 2026",
    service: "Haircut & Trim",
    clusters: ["haircut", "general"],
    text: "Polite staff. Reliable service. Felt very comfortable, luxury space, kind staffs, ambiance was the best ever I felt, had my haircut and trim. Very reasonable price and best salon.",
  },
  {
    author: "BALA MURUGAN",
    rating: 5,
    dateLabel: "Feb 2026",
    service: "Customer Support / Inquiry",
    clusters: ["general"],
    text: "I reached out to Anaplak art and glam salon with question about their service. They replied very fast and all messages were clear and professional.",
  },
  {
    author: "Ranjani",
    rating: 5,
    dateLabel: "Feb 2026",
    service: "Haircut",
    clusters: ["haircut"],
    text: "I had an amazing haircut experience at Anaplak Art & Glam Salon. The stylist understood exactly what I wanted and suggested what suits my face shape.",
  },
  {
    author: "Maran",
    rating: 5,
    date: "2026-02-24",
    service: "Customer Support / Hair Spa Inquiry",
    clusters: ["general"],
    text: "I reached out to Anaplak art and glam salon with question about their service. They replied very fast and all messages were clear and professional. Every time I had a concern, they explained in detail and helped me understand my options. Communication made the whole experience smooth - highly recommend!",
  },
]
